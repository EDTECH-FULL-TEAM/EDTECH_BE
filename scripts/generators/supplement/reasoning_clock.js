'use strict';

/**
 * Reasoning: Clock.
 *
 * Seven question types, one per pattern in db/patterns/reasoning/clock.js:
 *   read_face     read a drawn clock; the time a while later or earlier               (d1-2)
 *   hand_angle    angle between the hands, from a time or from a drawn face           (d2-4)
 *   hand_turn     how far a hand turns; how often the hands meet, oppose, make 90°    (d1, d3)
 *   hand_moment   the exact time between h and h+1 when the hands reach an angle      (d3-5)
 *   mirror_time   the clock seen in a mirror                                          (d1-3)
 *   gain_loss     a clock that runs fast or slow                                      (d3-5)
 *   striking      a clock that strikes                                                (d2-3)
 *
 * Times are minutes after 12 o'clock, angles are degrees, and every value is an exact
 * fraction [numerator, denominator]; nothing is rounded.
 *
 * Water images are left out on purpose: turned upside down, the two hands of a clock do
 * not make a real time (the hour hand lands 15° away from where it would have to be).
 */

const { ri, pick, shuffle, T, build, gcd } = require('../common');

const TOPIC = 'clock';

// ───────────────────────────── exact fractions ─────────────────────────────
function F(n, d = 1) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1;
  return [n / g, d / g];
}
const add = (a, b) => F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const sub = (a, b) => F(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const value = (a) => a[0] / a[1];
/** 240/11 → "$21\frac{9}{11}$", whole numbers stay plain. */
function mixed(f) {
  const [n, d] = f;
  if (d === 1) return String(n);
  const q = Math.floor(n / d);
  return `$${q || ''}\\frac{${n - q * d}}{${d}}$`;
}
/** Degrees: whole or half degrees as decimals (exact), elevenths as fractions. */
const deg = (f) => `${f[1] === 2 ? String(value(f)) : mixed(f)}°`;

// ───────────────────────────── clock arithmetic ─────────────────────────────
const wrap = (m) => ((m % 720) + 720) % 720;
const clock = (m) => { const x = wrap(m); return `${Math.floor(x / 60) || 12}:${String(x % 60).padStart(2, '0')}`; };
const at = (h, m) => (h % 12) * 60 + m;
/** Angle of each hand, clockwise from 12, for a whole number of minutes. */
const hourAngle = (m) => F(wrap(m), 2);
const minuteAngle = (m) => F((wrap(m) % 60) * 6);
/** Smaller angle between the hands. */
function angleAt(m) {
  const d = Math.abs(value(hourAngle(m)) - value(minuteAngle(m)));
  return F(Math.round(Math.min(d, 360 - d) * 2), 2);
}
const mirrorOf = (m) => wrap(-m);

/**
 * Minutes after h o'clock (0 < t < 60) at which the hands are `angle` degrees apart, in order.
 * The minute hand is ahead of the hour hand by 11t/2 − 30h degrees.
 */
function momentsIn(h, angle) {
  const out = [];
  for (const target of new Set([angle % 360, (360 - angle) % 360])) {
    const lead = (30 * (h % 12) + target) % 360;
    for (const turn of [0, 360]) {
      const t = F(2 * (lead + turn), 11);
      if (value(t) >= 0 && value(t) <= 60) out.push(t);
    }
  }
  return out.sort((a, b) => value(a) - value(b));
}
/** How many times the hands are one of `angles` apart strictly inside (from, to) hours after 12; `from` counts. */
function countBetween(fromHour, toHour, angles) {
  let n = 0;
  const targets = new Set(angles.flatMap((a) => [a % 360, (360 - a) % 360]));
  for (const a of targets) {
    for (let k = 0; ; k++) {
      const t = (2 * (a + 360 * k)) / 11; // minutes after 12
      if (t >= toHour * 60) break;
      if (t >= fromHour * 60) n += 1;
    }
  }
  return n;
}

// ───────────────────────────── drawing ─────────────────────────────
const r1 = (x) => Math.round(x * 10) / 10;
const polar = (angle, radius) => {
  const a = (angle * Math.PI) / 180;
  return [r1(50 + radius * Math.sin(a)), r1(50 - radius * Math.cos(a))];
};
const hand = (angle, length, half) => ({ k: 'p', pts: [polar(angle, length), polar(angle + 90, half), polar(angle + 180, 6), polar(angle - 90, half)], f: 1 });
/**
 * A drawn clock showing `m` minutes after 12. numbers: print 1-12; otherwise only twelve ticks.
 * mirror: the whole face as a mirror standing beside the clock shows it.
 */
function face(m, { numbers = true, mirror = false } = {}) {
  const side = mirror ? -1 : 1;
  const shapes = [{ k: 'c', x: 50, y: 50, r: 48 }];
  for (let i = 0; i < 12; i++) shapes.push({ k: 'l', pts: [polar(30 * i, 48), polar(30 * i, numbers ? 44 : 40)] });
  if (numbers) {
    for (let i = 1; i <= 12; i++) {
      const [x, y] = polar(side * 30 * i, 36.5);
      shapes.push({ k: 't', x, y, s: String(i), z: 9, ...(mirror && { flip: 'x' }) });
    }
  }
  shapes.push(hand(side * value(hourAngle(m)), numbers ? 20 : 24, 3));
  shapes.push(hand(side * value(minuteAngle(m)), numbers ? 31 : 39, 1.4));
  shapes.push({ k: 'c', x: 50, y: 50, r: 3, f: 1 });
  return `\`\`\`figure\n${JSON.stringify({ panels: [{ shapes }] })}\n\`\`\``;
}
const withFace = (stem, m, how) => { const f = face(m, how); return T(`${stem.en}\n${f}`, `${stem.bn}\n${f}`); };
/** A time whose two hands are well apart, so the picture can be read without doubt. */
function drawable(step = 5) {
  for (;;) {
    const m = ri(0, 720 / step - 1) * step;
    if (value(angleAt(m)) >= 25) return m;
  }
}

// ───────────────────────────── options ─────────────────────────────
/** hints: [value, trapEn, trapBn] from real mistakes; then fill. fmt(value) → {en,bn}. */
function mk(correct, fmt, hints = [], fill = []) {
  const first = fmt(correct);
  const seen = new Set([first.en]);
  const wrong = [];
  const push = (v, trap) => {
    if (v === null || v === undefined || wrong.length === 3) return;
    const o = fmt(v);
    if (!o || seen.has(o.en)) return;
    seen.add(o.en);
    wrong.push(trap ? { ...o, trap } : o);
  };
  for (const [v, en, bn] of hints) push(v, en ? T(en, bn) : null);
  for (const v of fill) push(v);
  return wrong.length === 3 ? { correct: first, wrong } : null;
}
const fmtClock = (m) => T(clock(m), clock(m));
const fmtDeg = (f) => (value(f) >= 0 && value(f) <= 360 ? T(deg(f), deg(f)) : null);
const fmtCount = (v) => (Number.isInteger(v) && v >= 0 ? T(String(v), String(v)) : null);
const fmtMinutes = (f) => (value(f) > 0 ? T(`${mixed(f)} minutes`, `${mixed(f)} মিনিট`) : null);
const fmtPast = (h) => (f) => (value(f) > 0 && value(f) < 60
  ? T(`${mixed(f)} minutes past ${h}`, `${h}টা বেজে ${mixed(f)} মিনিটে`) : null);

const TIME = { 1: 30, 2: 45, 3: 60, 4: 75, 5: 90 };
function make(pattern, tag, difficulty, stem, opts, steps, shortcut) {
  if (!opts) return null;
  return build({ topic: TOPIC, subtopic: pattern, pattern, tags: ['clock', tag], difficulty, time: TIME[difficulty], stem, ...opts, steps, shortcut });
}

const READ_STEP = T('The short hand is the hour hand and the long hand is the minute hand. Each number is 5 minutes for the long hand.',
  'ছোটো কাঁটা ঘণ্টার, বড়ো কাঁটা মিনিটের। বড়ো কাঁটার জন্য প্রতিটি সংখ্যা মানে 5 মিনিট।');
const readLine = (m) => {
  const mm = m % 60;
  const h = Math.floor(m / 60) || 12;
  return T(
    mm === 0 ? `The long hand is on 12 and the short hand is on ${h}: the time is ${clock(m)}.`
      : `The long hand is on ${mm / 5 || 12}, which means ${mm} minutes. The short hand has passed ${h} but not reached ${(h % 12) + 1}: the time is ${clock(m)}.`,
    mm === 0 ? `বড়ো কাঁটা 12-তে আর ছোটো কাঁটা ${h}-এ: সময় ${clock(m)}।`
      : `বড়ো কাঁটা ${mm / 5 || 12}-এ, মানে ${mm} মিনিট। ছোটো কাঁটা ${h} পেরিয়েছে কিন্তু ${(h % 12) + 1}-এ পৌঁছোয়নি: সময় ${clock(m)}।`,
  );
};

// ───────────────────────────── 1. read_face ─────────────────────────────
function readTime() {
  const m = drawable();
  const numbers = pick([true, true, false]);
  const stem = withFace(pick([
    T('What time does this clock show?', 'এই ঘড়িতে কটা বাজে?'),
    T('Read the clock in the figure and choose the correct time.', 'ছবির ঘড়িটি দেখে ঠিক সময়টি বেছে নাও।'),
  ]), m, { numbers });
  const mm = m % 60;
  const swapped = Math.round(value(minuteAngle(m)) / 30) * 60 + (Math.round(value(hourAngle(m)) / 6) % 60);
  const opts = mk(m, fmtClock, [
    [swapped, 'The two hands were read the wrong way round.', 'দুটি কাঁটা উল্টে পড়া হয়েছে।'],
    [m + 60, 'The short hand has not reached that next number yet.', 'ছোটো কাঁটা এখনও পরের সংখ্যায় পৌঁছোয়নি।'],
    mm ? [m - mm + mm / 5, `The number under the long hand is not the minutes: multiply it by 5.`, 'বড়ো কাঁটার সংখ্যাটাই মিনিট নয়: 5 দিয়ে গুণ করতে হবে।'] : [m + 30],
  ], shuffle([m - 60, m + 5, m - 5, m + 30]));
  return make('read_face', 'read', 1, stem, opts, [READ_STEP, readLine(m)]);
}

const span = (d) => {
  const h = Math.floor(d / 60);
  const m = d % 60;
  if (!h) return T(`${m} minutes`, `${m} মিনিট`);
  return T(`${h} ${h === 1 ? 'hour' : 'hours'} ${m} minutes`, `${h} ঘণ্টা ${m} মিনিট`);
};
function readShift() {
  const m = drawable();
  const later = pick([true, false]);
  const d = ri(1, 3) * 60 * pick([0, 1, 1]) + ri(3, 11) * 5;
  const ans = m + (later ? d : -d);
  const s = span(d);
  const stem = withFace(later
    ? T(`This clock shows the time now. What time will it be after ${s.en}?`, `ঘড়িটিতে এখনকার সময় দেখানো হয়েছে। ${s.bn} পরে কটা বাজবে?`)
    : T(`This clock shows the time at which Ravi reached the office. He had left home ${s.en} earlier. At what time did he leave home?`,
      `রবি যখন অফিসে পৌঁছোল, তখনকার সময় এই ঘড়িতে দেখানো হয়েছে। সে ${s.bn} আগে বাড়ি থেকে বেরিয়েছিল। সে কটায় বেরিয়েছিল?`), m, { numbers: pick([true, false]) });
  const opts = mk(ans, fmtClock, [
    [m + (later ? -d : d), later ? 'The time was subtracted instead of added.' : 'The time was added instead of subtracted.', later ? 'যোগের বদলে বিয়োগ করা হয়েছে।' : 'বিয়োগের বদলে যোগ করা হয়েছে।'],
    [ans + 60, 'The hour is off by one.', 'ঘণ্টায় এক বেশি ধরা হয়েছে।'],
    [ans - 60, 'The hour is off by one.', 'ঘণ্টায় এক কম ধরা হয়েছে।'],
  ], shuffle([ans + 5, ans - 5, ans + 10, ans - 10]));
  return make('read_face', later ? 'later' : 'earlier', 2, stem, opts, [
    readLine(m),
    T(`${later ? 'Add' : 'Subtract'} ${s.en}: the time is ${clock(ans)}.`, `${s.bn} ${later ? 'যোগ' : 'বিয়োগ'} করো: সময় ${clock(ans)}।`),
  ]);
}

// ───────────────────────────── 2. hand_angle ─────────────────────────────
function angleSteps(m, reflex = false) {
  const h = Math.floor(m / 60) || 12;
  const mm = m % 60;
  const ha = hourAngle(m);
  const ma = minuteAngle(m);
  const diff = F(Math.round(Math.abs(value(ha) - value(ma)) * 2), 2);
  const small = angleAt(m);
  const steps = [
    T(`Measure from 12. Minute hand: ${mm} × 6 = ${deg(ma)}. Hour hand: ${h % 12} × 30 + ${mm} ÷ 2 = ${deg(ha)}.`,
      `12 থেকে মাপো। মিনিটের কাঁটা: ${mm} × 6 = ${deg(ma)}। ঘণ্টার কাঁটা: ${h % 12} × 30 + ${mm} ÷ 2 = ${deg(ha)}।`),
    value(diff) > 180
      ? T(`Difference = ${deg(diff)}. That is more than 180°, so the smaller angle = 360° − ${deg(diff)} = ${deg(small)}.`,
        `পার্থক্য = ${deg(diff)}। এটি 180°-এর বেশি, তাই ছোটো কোণ = 360° − ${deg(diff)} = ${deg(small)}।`)
      : T(`Difference = ${deg(diff)}, which is the smaller angle.`, `পার্থক্য = ${deg(diff)}, এটিই ছোটো কোণ।`),
  ];
  if (reflex) steps.push(T(`Reflex angle = 360° − ${deg(small)} = ${deg(sub(F(360), small))}.`, `প্রবৃদ্ধ কোণ = 360° − ${deg(small)} = ${deg(sub(F(360), small))}।`));
  return steps;
}
const ANGLE_SHORT = T('Smaller angle: find |30 × H − 5.5 × M|; if it is more than 180°, take it away from 360°.',
  'ছোটো কোণ: |30 × H − 5.5 × M| বের করো; 180°-এর বেশি হলে 360° থেকে বাদ দাও।');

/** Options for an angle question about time m; `want` is the right answer. */
function angleOptions(m, want, reflex) {
  const mm = m % 60;
  const h = Math.floor(m / 60);
  const still = Math.abs(30 * h - 6 * mm); // hour hand left on its number
  const small = angleAt(m);
  const stillSmall = Math.min(still, 360 - still);
  const hints = [
    [F(reflex ? 360 - stillSmall : stillSmall), 'The hour hand was left exactly on the hour number; it moves on by half a degree every minute.', 'ঘণ্টার কাঁটাকে ঠিক ঘণ্টার সংখ্যার ওপরে ধরা হয়েছে; প্রতি মিনিটে এটি আধ ডিগ্রি করে এগোয়।'],
    reflex
      ? [small, 'That is the smaller angle; the reflex angle is the bigger one.', 'এটি ছোটো কোণ; প্রবৃদ্ধ কোণ হল বড়োটি।']
      : [sub(F(360), small), 'That is the reflex (bigger) angle.', 'এটি প্রবৃদ্ধ (বড়ো) কোণ।'],
  ];
  return mk(want, fmtDeg, hints, shuffle([add(want, F(15, 2)), sub(want, F(15, 2)), add(want, F(15)), sub(want, F(15)), add(want, F(30)), sub(want, F(30))]));
}
const angleQuestion = (m) => pick([
  T(`What is the smaller angle between the hour hand and the minute hand of a clock at ${clock(m)}?`, `ঘড়িতে যখন ${clock(m)} বাজে, তখন ঘণ্টার কাঁটা ও মিনিটের কাঁটার মধ্যে ছোটো কোণটি কত?`),
  T(`A clock shows ${clock(m)}. Find the smaller angle between its two hands.`, `একটি ঘড়িতে ${clock(m)} বাজে। দুটি কাঁটার মধ্যে ছোটো কোণটি বের করো।`),
  T(`Ritu looks at the clock at exactly ${clock(m)}. What smaller angle do the hands make?`, `রিতু ঠিক ${clock(m)}-এর সময় ঘড়ি দেখল। কাঁটা দুটি ছোটো কোণ কত তৈরি করেছে?`),
]);

function angleEasy() {
  const m = at(ri(1, 12), ri(1, 5) * 10);
  if (!value(angleAt(m))) return null;
  return make('hand_angle', 'angle', 2, angleQuestion(m), angleOptions(m, angleAt(m), false), angleSteps(m), ANGLE_SHORT);
}

function angleHard(kind = pick(['odd', 'reflex', 'reflex', 'which'])) {
  if (kind === 'which') {
    const m = at(ri(1, 12), ri(1, 11) * 5);
    const a = angleAt(m);
    if (value(a) < 10 || value(a) > 170) return null;
    const others = shuffle([mirrorOf(m), m + 60, m - 60, m + 5, m - 5, at(Math.floor(m / 60), 60 - (m % 60)), m + 30])
      .filter((x) => value(angleAt(x)) !== value(a));
    const opts = mk(m, fmtClock, others.slice(0, 2).map((x) => [x]), others.slice(2));
    const stem = T(`At which of these times is the smaller angle between the hands of a clock exactly ${deg(a)}?`, `নিচের কোন সময়ে ঘড়ির দুই কাঁটার মধ্যে ছোটো কোণ ঠিক ${deg(a)} হয়?`);
    return make('hand_angle', 'which_time', 3, stem, opts, [
      T('Work out the angle for each option with |30 × H − 5.5 × M|.', '|30 × H − 5.5 × M| দিয়ে প্রতিটি বিকল্পের কোণ বের করো।'),
      ...angleSteps(m),
    ], ANGLE_SHORT);
  }
  let m = ri(0, 719);
  while (m % 5 === 0) m = ri(0, 719);
  const reflex = kind === 'reflex';
  if (reflex) m = at(ri(1, 12), ri(1, 29) * 2);
  if (value(angleAt(m)) === 0 || value(angleAt(m)) === 180) return null;
  const want = reflex ? sub(F(360), angleAt(m)) : angleAt(m);
  const stem = reflex
    ? pick([
      T(`What is the reflex angle between the hands of a clock at ${clock(m)}?`, `ঘড়িতে ${clock(m)} বাজলে দুই কাঁটার মধ্যে প্রবৃদ্ধ কোণ (reflex angle) কত?`),
      T(`A clock shows ${clock(m)}. Find the reflex angle, that is the bigger angle, between the two hands.`, `একটি ঘড়িতে ${clock(m)} বাজে। দুই কাঁটার মধ্যে প্রবৃদ্ধ কোণ, অর্থাৎ বড়ো কোণটি বের করো।`),
    ])
    : angleQuestion(m);
  return make('hand_angle', reflex ? 'reflex' : 'odd_minute', 3, stem, angleOptions(m, want, reflex), angleSteps(m, reflex), ANGLE_SHORT);
}

function angleFigure() {
  const m = drawable();
  const a = angleAt(m);
  if (value(a) >= 180) return null;
  const stem = withFace(pick([
    T('What is the smaller angle between the two hands of this clock?', 'এই ঘড়ির দুই কাঁটার মধ্যে ছোটো কোণটি কত?'),
    T('Look at the clock. Find the smaller angle that its hands make.', 'ঘড়িটি দেখো। কাঁটা দুটি যে ছোটো কোণ তৈরি করেছে, তা বের করো।'),
  ]), m, { numbers: pick([true, false]) });
  return make('hand_angle', 'figure', 2, stem, angleOptions(m, a, false), [readLine(m), ...angleSteps(m)], ANGLE_SHORT);
}

function angleLater() {
  const m = drawable();
  const d = ri(2, 29) * 2 + pick([0, 60]);
  const end = wrap(m + d);
  const a = angleAt(end);
  if (value(a) === 0 || value(a) === 180 || d % 5 === 0) return null;
  const s = span(d);
  const stem = withFace(T(`The clock in the figure shows the time now. What will be the smaller angle between its hands after ${s.en}?`,
    `ছবির ঘড়িতে এখনকার সময় দেখানো হয়েছে। ${s.bn} পরে দুই কাঁটার মধ্যে ছোটো কোণ কত হবে?`), m, { numbers: pick([true, false]) });
  return make('hand_angle', 'figure_later', 4, stem, angleOptions(end, a, false), [
    readLine(m),
    T(`After ${s.en} the time is ${clock(end)}.`, `${s.bn} পরে সময় হবে ${clock(end)}।`),
    ...angleSteps(end),
  ], ANGLE_SHORT);
}

// ───────────────────────────── 3. hand_turn ─────────────────────────────
const TURN_SHORT = T('In one minute: minute hand 6°, hour hand 0.5°. In one second: second hand 6°.', 'এক মিনিটে: মিনিটের কাঁটা 6°, ঘণ্টার কাঁটা 0.5°। এক সেকেন্ডে: সেকেন্ডের কাঁটা 6°।');
const HANDS = {
  minute: { rate: F(6), name: T('minute hand', 'মিনিটের কাঁটা') },
  hour: { rate: F(1, 2), name: T('hour hand', 'ঘণ্টার কাঁটা') },
};
function turn(kind = pick(['forward', 'forward', 'reverse', 'between_times', 'gain'])) {
  const which = pick(['minute', 'hour']);
  const hd = HANDS[which];
  const other = HANDS[which === 'hour' ? 'minute' : 'hour'];
  const t = which === 'minute' ? ri(2, 59) : ri(4, 150) * 2;
  const turned = F(t * hd.rate[0], hd.rate[1]);
  const rateStep = T(`The ${hd.name.en} turns ${deg(hd.rate)} in one minute.`, `${hd.name.bn} এক মিনিটে ${deg(hd.rate)} ঘোরে।`);
  if (kind === 'forward') {
    const stem = pick([
      T(`Through how many degrees does the ${hd.name.en} of a clock turn in ${t} minutes?`, `${t} মিনিটে ঘড়ির ${hd.name.bn} কত ডিগ্রি ঘোরে?`),
      T(`A meeting lasted ${t} minutes. By what angle did the ${hd.name.en} of the wall clock move in that time?`, `একটি সভা ${t} মিনিট চলল। ওই সময়ে দেওয়াল ঘড়ির ${hd.name.bn} কত কোণ ঘুরল?`),
    ]);
    const opts = mk(turned, fmtDeg, [
      [F(t * other.rate[0], other.rate[1]), `That is how far the ${other.name.en} turns.`, `এটি ${other.name.bn} যতটা ঘোরে।`],
      [F(t), 'Minutes and degrees are not the same thing.', 'মিনিট আর ডিগ্রি এক জিনিস নয়।'],
    ], shuffle([add(turned, F(6)), sub(turned, F(6)), add(turned, F(30)), sub(turned, F(15)), add(turned, F(15))]));
    return make('hand_turn', 'degrees', 1, stem, opts, [rateStep, T(`In ${t} minutes: ${t} × ${deg(hd.rate)} = ${deg(turned)}.`, `${t} মিনিটে: ${t} × ${deg(hd.rate)} = ${deg(turned)}।`)], TURN_SHORT);
  }
  if (kind === 'reverse') {
    const stem = pick([
      T(`In how many minutes does the ${hd.name.en} of a clock turn through ${deg(turned)}?`, `ঘড়ির ${hd.name.bn} ${deg(turned)} ঘুরতে কত মিনিট সময় নেয়?`),
      T(`The ${hd.name.en} of a clock has turned through ${deg(turned)}. How much time has passed?`, `ঘড়ির ${hd.name.bn} ${deg(turned)} ঘুরেছে। কতটা সময় কেটেছে?`),
    ]);
    const opts = mk(F(t), fmtMinutes, [
      [F(turned[0] * other.rate[1], turned[1] * other.rate[0]), `That uses the speed of the ${other.name.en}.`, `এতে ${other.name.bn}-র গতি ধরা হয়েছে।`],
    ], shuffle([F(t + 5), F(t - 5), F(t * 2), F(t + 10), F(t + 2)]));
    return make('hand_turn', 'minutes', 1, stem, opts, [rateStep, T(`Time = ${deg(turned)} ÷ ${deg(hd.rate)} = ${t} minutes.`, `সময় = ${deg(turned)} ÷ ${deg(hd.rate)} = ${t} মিনিট।`)], TURN_SHORT);
  }
  if (kind === 'between_times') {
    const h1 = ri(1, 12);
    const gap = ri(1, 11);
    const h2 = ((h1 + gap - 1) % 12) + 1;
    const a = F(gap * 30);
    const stem = T(`Through what angle does the hour hand of a clock turn from ${h1} o'clock to the next ${h2} o'clock?`, `${h1}টা থেকে পরের ${h2}টা পর্যন্ত ঘড়ির ঘণ্টার কাঁটা কত কোণ ঘোরে?`);
    const opts = mk(a, fmtDeg, [
      [F(360 - gap * 30), 'That is the angle the other way round the face.', 'এটি ডায়ালের উল্টো দিক দিয়ে কোণ।'],
      [F(gap * 6), 'One hour space on the dial is 30°, not 6°.', 'ডায়ালে এক ঘণ্টার ঘর 30°, 6° নয়।'],
    ], shuffle([F(gap * 30 + 30), F(gap * 30 - 30), F(gap * 15), F(gap * 60)]));
    return make('hand_turn', 'hours', 1, stem, opts, [
      T('The hour hand turns 30° in one hour.', 'ঘণ্টার কাঁটা এক ঘণ্টায় 30° ঘোরে।'),
      T(`${h1} o'clock to ${h2} o'clock is ${gap} ${gap === 1 ? 'hour' : 'hours'}: ${gap} × 30° = ${deg(a)}.`, `${h1}টা থেকে ${h2}টা হল ${gap} ঘণ্টা: ${gap} × 30° = ${deg(a)}।`),
    ], TURN_SHORT);
  }
  const g = ri(5, 59);
  const gain = F(11 * g, 2);
  if (value(gain) > 360) return null;
  const stem = T(`In ${g} minutes, how many degrees more does the minute hand of a clock turn than the hour hand?`, `${g} মিনিটে ঘড়ির মিনিটের কাঁটা ঘণ্টার কাঁটার চেয়ে কত ডিগ্রি বেশি ঘোরে?`);
  const opts = mk(gain, fmtDeg, [
    [F(6 * g), 'That is only the minute hand; subtract what the hour hand turns.', 'এটি শুধু মিনিটের কাঁটার ঘোরা; ঘণ্টার কাঁটার অংশ বাদ দাও।'],
    [F(13 * g, 2), 'The two turns were added instead of subtracted.', 'বিয়োগের বদলে দুটি যোগ করা হয়েছে।'],
  ], shuffle([add(gain, F(11, 2)), sub(gain, F(11, 2)), add(gain, F(30)), F(5 * g)]));
  return make('hand_turn', 'gain', 1, stem, opts, [
    T(`Minute hand: ${g} × 6° = ${deg(F(6 * g))}. Hour hand: ${g} × 0.5° = ${deg(F(g, 2))}.`, `মিনিটের কাঁটা: ${g} × 6° = ${deg(F(6 * g))}। ঘণ্টার কাঁটা: ${g} × 0.5° = ${deg(F(g, 2))}।`),
    T(`Difference = ${deg(gain)}.`, `পার্থক্য = ${deg(gain)}।`),
  ], T('The minute hand gains 5.5° on the hour hand every minute.', 'মিনিটের কাঁটা প্রতি মিনিটে ঘণ্টার কাঁটার চেয়ে 5.5° এগিয়ে যায়।'));
}

const EVENTS = {
  together: { angles: [0], per12: 11, en: 'coincide (lie one over the other)', bn: 'একটার ওপর আর একটা মিলে যায়' },
  opposite: { angles: [180], per12: 11, en: 'point in exactly opposite directions', bn: 'ঠিক বিপরীত দিকে থাকে' },
  right: { angles: [90], per12: 22, en: 'make a right angle', bn: 'সমকোণ তৈরি করে' },
  straight: { angles: [0, 180], per12: 22, en: 'lie in one straight line (together or opposite)', bn: 'এক সরলরেখায় থাকে (মিলে গিয়ে বা বিপরীতে)' },
};
function count(kind = pick(['period', 'window', 'window', 'window'])) {
  const key = pick(Object.keys(EVENTS));
  const ev = EVENTS[key];
  if (kind === 'period') {
    const [hours, pEn, pBn] = pick([[12, 'in 12 hours', '12 ঘণ্টায়'], [24, 'in a day of 24 hours', '24 ঘণ্টার একটি দিনে'], [48, 'in 2 days', '2 দিনে'], [72, 'in 3 days', '3 দিনে']]);
    const ans = countBetween(0, hours, ev.angles);
    const stem = T(`How many times ${pEn} do the hands of a clock ${ev.en}?`, `${pBn} ঘড়ির দুই কাঁটা কতবার ${ev.bn}?`);
    const usual = (ev.per12 === 11 ? 12 : 24) * (hours / 12);
    const opts = mk(ans, fmtCount, [
      [usual, 'It is not once (or twice) in every hour: some of these moments fall exactly on the hour and are shared by two hours.', 'প্রতি ঘণ্টায় একবার (বা দুবার) করে নয়: কিছু মুহূর্ত ঠিক ঘণ্টার মাথায় পড়ে এবং দুটি ঘণ্টার ভাগে পড়ে।'],
      [ans / 2, 'That is for half of the time asked.', 'এটি চাওয়া সময়ের অর্ধেকের হিসাব।'],
    ], shuffle([ans * 2, ans - 1, ans + 1, ans - 2, ans + 4]));
    return make('hand_turn', `count_${key}`, 3, stem, opts, [
      T(`In 12 hours the hands ${ev.en} ${ev.per12} times.`, `12 ঘণ্টায় দুই কাঁটা ${ev.per12} বার ${ev.bn}।`),
      T(`${hours} hours are ${hours / 12} blocks of 12 hours: ${ev.per12} × ${hours / 12} = ${ans}.`, `${hours} ঘণ্টায় 12 ঘণ্টার ভাগ ${hours / 12}টি: ${ev.per12} × ${hours / 12} = ${ans}।`),
    ]);
  }
  const from = ri(1, 9);
  const to = from + ri(2, 8);
  if (to > 11) return null;
  // the two ends must not themselves be such moments, or "between" is doubtful
  const bad = (h) => ev.angles.some((a) => (30 * h) % 360 === a || (30 * h) % 360 === (360 - a) % 360);
  if (bad(from) || bad(to)) return null;
  const ans = countBetween(from, to, ev.angles);
  const stem = T(`How many times do the hands of a clock ${ev.en} between ${from} o'clock and ${to} o'clock?`, `${from}টা থেকে ${to}টার মধ্যে ঘড়ির দুই কাঁটা কতবার ${ev.bn}?`);
  const n = to - from;
  const opts = mk(ans, fmtCount, [
    [ev.per12 === 11 ? n : 2 * n, 'Counted one (or two) for every hour without checking the hours that share a moment.', 'যে ঘণ্টাগুলি একটি মুহূর্ত ভাগ করে নেয় তা না দেখে প্রতি ঘণ্টায় এক (বা দুই) ধরা হয়েছে।'],
  ], shuffle([ans + 1, ans - 1, ans + 2, ans - 2]));
  const list = [];
  for (let h = from; h < to; h++) list.push(countBetween(h, h + 1, ev.angles));
  return make('hand_turn', `window_${key}`, 3, stem, opts, [
    T('Count hour by hour, and count a moment that falls exactly on an hour only once.', 'ঘণ্টা ধরে ধরে গোনো; ঠিক ঘণ্টার মাথায় পড়া মুহূর্ত একবারই গোনো।'),
    T(`From ${from} to ${to} o'clock the hour-wise counts are ${list.join(', ')}.`, `${from}টা থেকে ${to}টা পর্যন্ত ঘণ্টা ধরে সংখ্যাগুলি হল ${list.join(', ')}।`),
    T(`Total = ${ans}.`, `মোট = ${ans}।`),
  ]);
}

// ───────────────────────────── 4. hand_moment ─────────────────────────────
const MOMENT_SHORT = T('The minute hand gains 5.5° on the hour hand every minute, so time = degrees to be gained × 2/11.',
  'মিনিটের কাঁটা প্রতি মিনিটে 5.5° এগোয়, তাই সময় = যত ডিগ্রি এগোতে হবে × 2/11।');
const next = (h) => (h % 12) + 1;
const startStep = (h) => T(`At ${h} o'clock the hour hand is ${30 * (h % 12)}° ahead of the minute hand.`, `${h}টায় ঘণ্টার কাঁটা মিনিটের কাঁটার চেয়ে ${30 * (h % 12)}° এগিয়ে।`);
const gainStep = (need, t) => T(`The minute hand has to gain ${need}°, at 5.5° a minute: ${need} × 2/11 = ${mixed(t)} minutes.`,
  `মিনিটের কাঁটাকে ${need}° এগোতে হবে, মিনিটে 5.5° করে: ${need} × 2/11 = ${mixed(t)} মিনিট।`);
const plus = (t, k) => add(t, F(k, 11));
const around = (t) => shuffle([plus(t, 60), plus(t, -60), plus(t, 120), plus(t, -120), F(Math.round(value(t))), add(t, F(5)), sub(t, F(5))]);

function coincide(kind = pick(['coincide', 'coincide', 'gain_spaces', 'gain_degrees'])) {
  if (kind === 'coincide') {
    const h = ri(1, 10);
    const t = momentsIn(h, 0)[0];
    const stem = pick([
      T(`At what time between ${h} and ${next(h)} o'clock do the two hands of a clock coincide?`, `${h}টা ও ${next(h)}টার মধ্যে কখন ঘড়ির দুই কাঁটা একটার ওপর আর একটা মিলে যায়?`),
      T(`Between ${h} and ${next(h)} o'clock, when will the minute hand be exactly over the hour hand?`, `${h}টা ও ${next(h)}টার মধ্যে মিনিটের কাঁটা কখন ঠিক ঘণ্টার কাঁটার ওপরে আসবে?`),
    ]);
    const opts = mk(t, fmtPast(h), [
      [F(5 * h), `The hour hand does not stay on ${h}; it moves on while the minute hand comes.`, `ঘণ্টার কাঁটা ${h}-এ বসে থাকে না; মিনিটের কাঁটা আসতে আসতে সেটিও এগোয়।`],
      [F(11 * 5 * h, 12), 'The fraction 12/11 was turned upside down.', '12/11 ভগ্নাংশটি উল্টে ধরা হয়েছে।'],
    ], around(t));
    return make('hand_moment', 'coincide', 3, stem, opts, [startStep(h), gainStep(30 * h, t)], MOMENT_SHORT);
  }
  if (kind === 'gain_spaces') {
    const k = ri(6, 50);
    const t = F(12 * k, 11);
    const stem = pick([
      T(`In how many minutes does the minute hand gain ${k} minute spaces on the hour hand?`, `মিনিটের কাঁটা ঘণ্টার কাঁটার চেয়ে ${k} মিনিট-ঘর এগিয়ে যেতে কত মিনিট সময় নেয়?`),
      T(`The minute hand has to get ${k} minute spaces more than the hour hand covers. How much time does this take?`, `ঘণ্টার কাঁটা যত ঘর যায়, মিনিটের কাঁটাকে তার চেয়ে ${k} মিনিট-ঘর বেশি যেতে হবে। এতে কত সময় লাগবে?`),
    ]);
    const opts = mk(t, fmtMinutes, [
      [F(11 * k, 12), 'The fraction 12/11 was turned upside down.', '12/11 ভগ্নাংশটি উল্টে ধরা হয়েছে।'],
      [F(k), 'The hour hand also moves, so it takes longer than this.', 'ঘণ্টার কাঁটাও চলে, তাই এর চেয়ে বেশি সময় লাগে।'],
    ], around(t));
    return make('hand_moment', 'gain_spaces', 3, stem, opts, [
      T('In 60 minutes the minute hand covers 60 spaces and the hour hand 5 spaces: it gains 55 spaces.', '60 মিনিটে মিনিটের কাঁটা 60 ঘর আর ঘণ্টার কাঁটা 5 ঘর যায়: 55 ঘর এগোয়।'),
      T(`Time for ${k} spaces = ${k} × 60/55 = ${mixed(t)} minutes.`, `${k} ঘরের জন্য সময় = ${k} × 60/55 = ${mixed(t)} মিনিট।`),
    ], T('Time = spaces to be gained × 12/11.', 'সময় = যত ঘর এগোতে হবে × 12/11।'));
  }
  const a = ri(4, 30) * 10 + pick([0, 5]);
  const t = F(2 * a, 11);
  if (a % 11 === 0) return null;
  const stem = T(`In how many minutes does the minute hand of a clock move ${a}° more than the hour hand?`, `কত মিনিটে ঘড়ির মিনিটের কাঁটা ঘণ্টার কাঁটার চেয়ে ${a}° বেশি ঘোরে?`);
  const opts = mk(t, fmtMinutes, [
    [F(a, 6), 'That is the time the minute hand alone takes; the hour hand also moves.', 'এটি শুধু মিনিটের কাঁটার সময়; ঘণ্টার কাঁটাও চলে।'],
    [F(2 * a, 13), 'The two speeds were added instead of subtracted.', 'দুই গতি বিয়োগের বদলে যোগ করা হয়েছে।'],
  ], around(t));
  return make('hand_moment', 'gain_degrees', 3, stem, opts, [
    T('In one minute the minute hand gains 6° − 0.5° = 5.5° on the hour hand.', 'এক মিনিটে মিনিটের কাঁটা 6° − 0.5° = 5.5° এগোয়।'),
    T(`Time = ${a} ÷ 5.5 = ${mixed(t)} minutes.`, `সময় = ${a} ÷ 5.5 = ${mixed(t)} মিনিট।`),
  ], MOMENT_SHORT);
}

/** Degrees the minute hand must gain after h o'clock to reach the moment t. */
const needed = (t) => (11 * t[0]) / (2 * t[1]);

function rightAngle() {
  const h = pick([1, 4, 5, 6, 7, 10]);
  const both = momentsIn(h, 90);
  if (both.length !== 2) return null;
  const i = pick([0, 1]);
  const t = both[i];
  const which = [T('first', 'প্রথমবার'), T('second', 'দ্বিতীয়বার')][i];
  const stem = pick([
    T(`Between ${h} and ${next(h)} o'clock, at what time do the hands of a clock make a right angle for the ${which.en} time?`, `${h}টা ও ${next(h)}টার মধ্যে ঘড়ির দুই কাঁটা ${which.bn} কখন সমকোণ তৈরি করে?`),
    T(`Find the ${which.en} time after ${h} o'clock, and before ${next(h)} o'clock, when the two hands are at 90° to each other.`, `${h}টার পরে ও ${next(h)}টার আগে ${which.bn} কখন দুই কাঁটার মধ্যে কোণ 90° হয়, বের করো।`),
  ]);
  const opts = mk(t, fmtPast(h), [
    [both[1 - i], `That is the ${i ? 'first' : 'second'} right angle in this hour.`, `এটি এই ঘণ্টার ${i ? 'প্রথম' : 'দ্বিতীয়'} সমকোণ।`],
    [F((30 * h + (i ? 90 : -90) + 360) % 360, 6), 'The hour hand was taken as standing still.', 'ঘণ্টার কাঁটাকে স্থির ধরা হয়েছে।'],
  ], around(t));
  return make('hand_moment', 'right_angle', 4, stem, opts, [
    startStep(h),
    T(`Right angles come when the minute hand is 90° behind (first) or 90° ahead of the hour hand.`, `মিনিটের কাঁটা ঘণ্টার কাঁটার 90° পিছনে (প্রথমবার) বা 90° সামনে থাকলে সমকোণ হয়।`),
    gainStep(needed(t), t),
  ], MOMENT_SHORT);
}

function opposite() {
  const h = pick([1, 2, 3, 4, 7, 8, 9, 10, 11]);
  const t = momentsIn(h, 180)[0];
  const stem = pick([
    T(`At what time between ${h} and ${next(h)} o'clock will the hands of a clock point in exactly opposite directions?`, `${h}টা ও ${next(h)}টার মধ্যে কখন ঘড়ির দুই কাঁটা ঠিক বিপরীত দিকে থাকবে?`),
    T(`Between ${h} and ${next(h)} o'clock, when are the two hands in one straight line but not together?`, `${h}টা ও ${next(h)}টার মধ্যে কখন দুই কাঁটা একসঙ্গে না মিলে এক সরলরেখায় থাকে?`),
  ]);
  const opts = mk(t, fmtPast(h), [
    [momentsIn(h, 0).find((x) => value(x) > 0 && value(x) < 60), 'At that moment the hands are together, not opposite.', 'ওই মুহূর্তে কাঁটা দুটি মিলে থাকে, বিপরীতে নয়।'],
    [F((30 * h + 180) % 360, 6), 'The hour hand was taken as standing still.', 'ঘণ্টার কাঁটাকে স্থির ধরা হয়েছে।'],
  ], around(t));
  return make('hand_moment', 'opposite', 4, stem, opts, [
    startStep(h),
    T('Opposite hands mean the minute hand is 180° ahead of the hour hand.', 'বিপরীত দিকে থাকা মানে মিনিটের কাঁটা ঘণ্টার কাঁটার চেয়ে 180° সামনে।'),
    gainStep(needed(t), t),
  ], MOMENT_SHORT);
}

function anyAngle() {
  const h = ri(1, 11);
  const angle = pick([30, 40, 45, 50, 60, 70, 75, 80, 100, 110, 120, 135, 150]);
  const both = momentsIn(h, angle);
  if (both.length !== 2 || both.some((t) => value(t) <= 0 || value(t) >= 60)) return null;
  const i = pick([0, 1]);
  const t = both[i];
  const which = [T('first', 'প্রথমবার'), T('second', 'দ্বিতীয়বার')][i];
  const stem = T(`Between ${h} and ${next(h)} o'clock the hands of a clock are ${angle}° apart twice. When does this happen for the ${which.en} time?`,
    `${h}টা ও ${next(h)}টার মধ্যে ঘড়ির দুই কাঁটার কোণ দুবার ${angle}° হয়। ${which.bn} কখন হয়?`);
  const opts = mk(t, fmtPast(h), [
    [both[1 - i], `That is the ${i ? 'first' : 'second'} time.`, `এটি ${i ? 'প্রথমবার' : 'দ্বিতীয়বার'}।`],
    [F((30 * h + (i ? angle : 360 - angle)) % 360, 6), 'The hour hand was taken as standing still.', 'ঘণ্টার কাঁটাকে স্থির ধরা হয়েছে।'],
  ], around(t));
  return make('hand_moment', 'any_angle', 5, stem, opts, [
    startStep(h),
    T(`The hands are ${angle}° apart when the minute hand is ${angle}° behind or ${angle}° ahead of the hour hand.`, `মিনিটের কাঁটা ঘণ্টার কাঁটার ${angle}° পিছনে বা ${angle}° সামনে থাকলে কোণ ${angle}° হয়।`),
    gainStep(needed(t), t),
  ], MOMENT_SHORT);
}

// ───────────────────────────── 5. mirror_time ─────────────────────────────
const MIRROR_SHORT = T('Mirror time = 11:60 − the time (for times after 12:00 and before 1:00, use 23:60 − the time).',
  'আয়নার সময় = 11:60 − দেওয়া সময় (12:00-র পর থেকে 1:00-র আগে হলে 23:60 − সময়)।');
function mirrorSteps(shown) {
  const real = mirrorOf(shown);
  const h = Math.floor(shown / 60) || 12;
  const mm = shown % 60;
  const base = h === 12 ? '23:60' : '11:60';
  const zero = Math.floor(real / 60) === 0 ? String(real % 60).padStart(2, '0') : null; // 0:mm is written 12:mm
  return [
    T('A mirror swaps left and right, so the two times together make 12 hours.', 'আয়নায় ডান-বাঁ উল্টে যায়, তাই দুটি সময় যোগ করলে 12 ঘণ্টা হয়।'),
    zero
      ? T(`Take ${clock(shown)} away from ${base}: you get 0:${zero}, that is ${clock(real)}.`, `${base} থেকে ${clock(shown)} বাদ দাও: পাওয়া যায় 0:${zero}, অর্থাৎ ${clock(real)}।`)
      : T(`Take ${clock(shown)} away from ${base}: the result is ${clock(real)}.`, `${base} থেকে ${clock(shown)} বাদ দাও: পাওয়া যায় ${clock(real)}।`),
  ];
}
function mirrorOptions(shown) {
  const real = mirrorOf(shown);
  return mk(real, fmtClock, [
    [real + 60, 'Subtracted from 12:60 instead of 11:60.', '11:60-এর বদলে 12:60 থেকে বাদ দেওয়া হয়েছে।'],
    [shown + 360, 'That is a turn by half a day, not a mirror.', 'এটি আধ দিন পরের অবস্থা, আয়নার ছবি নয়।'],
    [Math.floor(real / 60) * 60 + (shown % 60), 'The minutes also change in a mirror.', 'আয়নায় মিনিটও বদলায়।'],
  ], shuffle([real - 60, shown, real + 30, real + 10, real - 10]));
}
function mirrorText(easy, way = pick(['seen', 'shows'])) {
  const shown = easy ? at(ri(1, 12), pick([0, 15, 30, 45])) : at(ri(1, 12), ri(1, 59));
  if (mirrorOf(shown) === shown) return null;
  const stem = way === 'seen'
    ? pick([
      T(`A clock seen in a mirror shows ${clock(shown)}. What is the actual time?`, `আয়নায় দেখলে একটি ঘড়িতে ${clock(shown)} দেখায়। আসল সময় কত?`),
      T(`Sima sees the wall clock in a mirror and reads ${clock(shown)}. What is the correct time?`, `সীমা আয়নার ভিতরে দেওয়াল ঘড়ি দেখে পড়ল ${clock(shown)}। ঠিক সময় কত?`),
    ])
    : pick([
      T(`A clock shows ${clock(shown)}. What time will its image in a mirror show?`, `একটি ঘড়িতে ${clock(shown)} বাজে। আয়নায় তার ছবিতে কটা দেখাবে?`),
      T(`The time is ${clock(shown)}. A mirror faces the clock. What time appears to be shown in the mirror?`, `এখন সময় ${clock(shown)}। ঘড়ির সামনে একটি আয়না আছে। আয়নার ভিতরে কটা বাজছে বলে মনে হবে?`),
    ]);
  return make('mirror_time', way, easy ? 1 : 2, stem, mirrorOptions(shown), mirrorSteps(shown), MIRROR_SHORT);
}
function mirrorFigure(way = pick(['inside', 'inside', 'outside'])) {
  const real = drawable();
  if (mirrorOf(real) === real) return null;
  if (way === 'inside') {
    // the picture is what the mirror shows; asked for the real clock
    const stem = withFace(T('The figure shows a clock as it looks in a mirror. What is the actual time?', 'আয়নায় একটি ঘড়িকে যেমন দেখায়, ছবিতে তা-ই আছে। আসল সময় কত?'), real, { numbers: pick([true, false]), mirror: true });
    const shown = mirrorOf(real);
    return make('mirror_time', 'figure_inside', 3, stem, mirrorOptions(shown), [
      T(`Read the picture like an ordinary clock, taking the positions on the dial as usual: it reads ${clock(shown)}.`, `ছবিটিকে সাধারণ ঘড়ির মতো, ডায়ালের স্বাভাবিক জায়গা ধরে পড়ো: পাওয়া যায় ${clock(shown)}।`),
      ...mirrorSteps(shown),
    ], MIRROR_SHORT);
  }
  const stem = withFace(T('The figure shows a clock. What time will it appear to show in a mirror?', 'ছবিতে একটি ঘড়ি আছে। আয়নায় এতে কটা বাজছে বলে মনে হবে?'), real, { numbers: pick([true, false]) });
  return make('mirror_time', 'figure_outside', 3, stem, mirrorOptions(real), [readLine(real), ...mirrorSteps(real)], MIRROR_SHORT);
}

// ───────────────────────────── 6. gain_loss ─────────────────────────────
const DAYS = [['Monday', 'সোমবার'], ['Tuesday', 'মঙ্গলবার'], ['Wednesday', 'বুধবার'], ['Thursday', 'বৃহস্পতিবার']];
const HOUR_BN = { 0: '12টা', 720: '12টা' };
/** 24-hour minutes → "8:00 am" / "সকাল 8:00". */
function dayTime(m) {
  const x = ((m % 1440) + 1440) % 1440;
  const h = Math.floor(x / 60);
  const mm = String(x % 60).padStart(2, '0');
  const txt = `${h % 12 || 12}:${mm}`;
  const part = h < 4 ? 'রাত' : h < 12 ? 'সকাল' : h < 15 ? 'দুপুর' : h < 18 ? 'বিকেল' : h < 20 ? 'সন্ধ্যা' : 'রাত';
  return T(`${txt} ${h < 12 ? 'am' : 'pm'}`, `${part} ${txt}`);
}
const fmtDayTime = (m) => dayTime(m);
const word = (gains) => (gains ? T('gains', 'এগিয়ে যায়') : T('loses', 'পিছিয়ে পড়ে'));

function gainNow() {
  const gains = pick([true, false]);
  const per = pick([1, 1, 2, 3]);
  const g = ri(1, 6);
  const blocks = ri(3, 8);
  const hours = per * blocks;
  if (hours > 15) return null;
  const start = ri(5, 9) * 60 + pick([0, 0, 30]);
  const err = g * blocks * (gains ? 1 : -1);
  const ans = start + hours * 60 + err;
  const s = dayTime(start);
  const e = dayTime(start + hours * 60);
  const w = word(gains);
  const every = per === 1 ? T('every hour', 'প্রতি ঘণ্টায়') : T(`every ${per} hours`, `প্রতি ${per} ঘণ্টায়`);
  const stem = T(`A clock ${w.en} ${g} ${g === 1 ? 'minute' : 'minutes'} ${every.en}. It was set right at ${s.en}. What time will it show when the correct time is ${e.en} on the same day?`,
    `একটি ঘড়ি ${every.bn} ${g} মিনিট ${w.bn}। ${s.bn}-এর সময় ঘড়িটি ঠিক করা হল। একই দিনে ঠিক সময় যখন ${e.bn}, তখন ঘড়িটিতে কটা দেখাবে?`);
  const opts = mk(ans, fmtDayTime, [
    [start + hours * 60 - err, gains ? 'A clock that gains shows more than the correct time.' : 'A clock that loses shows less than the correct time.', gains ? 'যে ঘড়ি এগিয়ে যায়, সেটি ঠিক সময়ের চেয়ে বেশি দেখায়।' : 'যে ঘড়ি পিছিয়ে পড়ে, সেটি ঠিক সময়ের চেয়ে কম দেখায়।'],
    [start + hours * 60, 'The gain or loss was ignored.', 'এগোনো বা পিছোনো ধরা হয়নি।'],
    per > 1 ? [start + hours * 60 + g * hours * (gains ? 1 : -1), `The change is once every ${per} hours, not every hour.`, `বদলটি প্রতি ${per} ঘণ্টায় একবার, প্রতি ঘণ্টায় নয়।`] : [ans + 60],
  ], shuffle([ans + g, ans - g, ans + 60, ans - 60]));
  return make('gain_loss', 'shown_time', 3, stem, opts, [
    T(`From ${s.en} to ${e.en} is ${hours} hours.`, `${s.bn} থেকে ${e.bn} পর্যন্ত ${hours} ঘণ্টা।`),
    T(`Total ${gains ? 'gain' : 'loss'} = ${blocks} × ${g} = ${blocks * g} minutes.`, `মোট ${gains ? 'এগোনো' : 'পিছোনো'} = ${blocks} × ${g} = ${blocks * g} মিনিট।`),
    T(`The clock shows ${dayTime(ans).en}.`, `ঘড়িতে দেখাবে ${dayTime(ans).bn}।`),
  ]);
}

function gainHard(kind = pick(['next_right', 'true_time', 'true_time', 'apart'])) {
  if (kind === 'next_right') {
    const gains = pick([true, false]);
    const g = pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24]);
    const unit = pick(['day', 'hour']);
    const ans = 720 / g;
    const w = word(gains);
    const u = unit === 'day' ? T('a day', 'দিনে') : T('an hour', 'ঘণ্টায়');
    const many = unit === 'day' ? T('days', 'দিন') : T('hours', 'ঘণ্টা');
    const stem = T(`A clock with a 12-hour dial ${w.en} ${g} minutes ${u.en}. It shows the correct time now. After how many ${many.en} will it next show the correct time?`,
      `12 ঘণ্টার ডায়ালওয়ালা একটি ঘড়ি ${unit === 'day' ? 'দিনে' : 'ঘণ্টায়'} ${g} মিনিট করে ${w.bn}। ঘড়িটি এখন ঠিক সময় দেখাচ্ছে। কত ${many.bn} পরে সেটি আবার প্রথম ঠিক সময় দেখাবে?`);
    const fmt = (v) => (v > 0 && Number.isInteger(v) ? T(`${v} ${many.en}`, `${v} ${many.bn}`) : null);
    const opts = mk(ans, fmt, [
      [1440 / g, 'A 12-hour dial looks right again after an error of 12 hours; 24 hours is not needed.', '12 ঘণ্টার ডায়ালে 12 ঘণ্টা ভুল হলেই আবার ঠিক দেখায়; 24 ঘণ্টা লাগে না।'],
      [360 / g, 'The error has to be 12 hours, not 6.', 'ভুলটা 12 ঘণ্টা হতে হবে, 6 ঘণ্টা নয়।'],
    ], shuffle([ans + 12, ans - 12, ans * 3, ans + 6]));
    return make('gain_loss', 'next_right', 4, stem, opts, [
      T(`It looks right again only when it is wrong by a full 12 hours = 720 minutes.`, `ভুল পুরো 12 ঘণ্টা = 720 মিনিট হলে তবেই আবার ঠিক দেখাবে।`),
      T(`720 ÷ ${g} = ${ans} ${many.en}.`, `720 ÷ ${g} = ${ans} ${many.bn}।`),
    ]);
  }
  if (kind === 'apart') {
    const a = ri(1, 6);
    const b = ri(1, 6);
    const hours = ri(3, 12);
    const d = (a + b) * hours;
    const stem = T(`Two clocks are set right at the same moment. One gains ${a} ${a === 1 ? 'minute' : 'minutes'} an hour and the other loses ${b} ${b === 1 ? 'minute' : 'minutes'} an hour. After how many hours will they differ by ${d} minutes?`,
      `দুটি ঘড়ি একই সময়ে ঠিক করা হল। একটি ঘণ্টায় ${a} মিনিট এগিয়ে যায়, অন্যটি ঘণ্টায় ${b} মিনিট পিছিয়ে পড়ে। কত ঘণ্টা পরে ঘড়ি দুটির সময়ের তফাত ${d} মিনিট হবে?`);
    const fmt = (v) => (Number.isInteger(v) && v > 0 ? T(`${v} hours`, `${v} ঘণ্টা`) : null);
    const opts = mk(hours, fmt, [
      [a !== b ? d / Math.abs(a - b) : null, 'One gains and the other loses, so the two changes are added.', 'একটি এগোয়, অন্যটি পিছোয়, তাই দুটি বদল যোগ হবে।'],
      [d / a, 'Only the first clock was counted.', 'শুধু প্রথম ঘড়িটি ধরা হয়েছে।'],
    ], shuffle([hours + 1, hours - 1, hours + 2, hours * 2, hours + 3]));
    return make('gain_loss', 'apart', 4, stem, opts, [
      T(`In one hour the gap grows by ${a} + ${b} = ${a + b} minutes.`, `এক ঘণ্টায় তফাত বাড়ে ${a} + ${b} = ${a + b} মিনিট।`),
      T(`Hours = ${d} ÷ ${a + b} = ${hours}.`, `ঘণ্টা = ${d} ÷ ${a + b} = ${hours}।`),
    ]);
  }
  const gains = pick([true, false]);
  const g = ri(2, 6) * (gains ? 1 : -1);
  const per = pick([1, 1, 3, 4]);
  const blocks = ri(3, 8);
  const hours = per * blocks;
  if (hours > 16) return null;
  const start = ri(5, 8) * 60;
  const shown = start + hours * 60 + g * blocks;
  const truth = start + hours * 60;
  const w = word(gains);
  const s = dayTime(start);
  const c = dayTime(shown);
  const every = per === 1 ? T('every hour', 'প্রতি ঘণ্টায়') : T(`in every ${per} hours of correct time`, `ঠিক সময়ের প্রতি ${per} ঘণ্টায়`);
  const stem = T(`A clock ${w.en} ${Math.abs(g)} minutes ${every.en}. It was set right at ${s.en}. The clock now shows ${c.en} on the same day. What is the correct time?`,
    `একটি ঘড়ি ${every.bn} ${Math.abs(g)} মিনিট ${w.bn}। ${s.bn}-এর সময় ঘড়িটি ঠিক করা হয়েছিল। একই দিনে ঘড়িটি এখন দেখাচ্ছে ${c.bn}। ঠিক সময় কত?`);
  const opts = mk(truth, fmtDayTime, [
    [shown - g * blocks - g, 'One more or one fewer block of hours was counted.', 'ঘণ্টার ভাগ একটি বেশি বা কম ধরা হয়েছে।'],
    [shown, 'That is the reading of the faulty clock.', 'এটি খারাপ ঘড়ির দেখানো সময়।'],
    [shown + g * blocks, 'The error was applied the wrong way.', 'ভুলটা উল্টো দিকে ধরা হয়েছে।'],
  ], shuffle([truth + 60, truth - 60, truth + Math.abs(g), truth + 30]));
  return make('gain_loss', 'true_time', 4, stem, opts, [
    T(`${per} correct ${per === 1 ? 'hour' : 'hours'} = ${60 * per + g} minutes on this clock.`, `ঠিক ${per} ঘণ্টা = এই ঘড়ির ${60 * per + g} মিনিট।`),
    T(`The clock has moved ${shown - start} minutes since ${s.en}: ${shown - start} ÷ ${60 * per + g} = ${blocks} such blocks.`, `${s.bn} থেকে ঘড়িটি ${shown - start} মিনিট এগিয়েছে: ${shown - start} ÷ ${60 * per + g} = ${blocks}টি ভাগ।`),
    T(`Correct time passed = ${blocks} × ${per} = ${hours} hours, so the time is ${dayTime(truth).en}.`, `ঠিক সময় কেটেছে = ${blocks} × ${per} = ${hours} ঘণ্টা, তাই সময় ${dayTime(truth).bn}।`),
  ]);
}

function gainBetween() {
  const [d1, d2] = [DAYS[0], pick(DAYS.slice(1, 4))];
  const days = DAYS.indexOf(d2);
  const startHour = pick([6, 8, 9, 10]);
  const slow = ri(2, 10);
  const fast = ri(2, 10);
  const total = days * 24;
  if ((total * slow) % (slow + fast)) return null;
  const after = (total * slow) / (slow + fast); // whole hours
  const abs = startHour + after; // hours after Monday 0:00
  const fmt = (x) => {
    if (x < 0 || x % 12 === 0) return null; // "12:00 am / pm" is easily misread
    const day = DAYS[Math.floor(x / 24)];
    if (!day) return null;
    const t = dayTime((x % 24) * 60);
    return T(`${t.en} on ${day[0]}`, `${day[1]} ${t.bn}`);
  };
  const s = dayTime(startHour * 60);
  const stem = T(`A watch is ${slow} minutes slow at ${s.en} on ${d1[0]}. It gains uniformly and is ${fast} minutes fast at ${s.en} on ${d2[0]}. When did it show the correct time?`,
    `${d1[1]} ${s.bn}-এর সময় একটি হাতঘড়ি ${slow} মিনিট পিছিয়ে ছিল। ঘড়িটি সমান হারে এগোতে থাকে এবং ${d2[1]} ${s.bn}-এর সময় ${fast} মিনিট এগিয়ে যায়। কখন ঘড়িটি ঠিক সময় দেখিয়েছিল?`);
  if (!fmt(abs)) return null;
  const opts = mk(abs, fmt, [
    [(total * fast) % (slow + fast) ? null : startHour + (total * fast) / (slow + fast), `The time was divided in the ratio ${fast} : ${slow} from the start instead of ${slow} : ${fast}.`, `শুরু থেকে ${slow} : ${fast}-এর বদলে ${fast} : ${slow} অনুপাতে সময় ভাগ করা হয়েছে।`],
    [startHour + total / 2, 'The halfway point is right only when both errors are equal.', 'দুই ভুল সমান হলেই কেবল মাঝামাঝি সময় ঠিক হয়।'],
  ], shuffle([abs + 6, abs - 6, abs + 4, abs - 4, abs + 12, abs - 12]));
  return make('gain_loss', 'was_right', 5, stem, opts, [
    T(`From ${slow} minutes slow to ${fast} minutes fast the watch gains ${slow} + ${fast} = ${slow + fast} minutes in ${total} hours.`, `${slow} মিনিট পিছিয়ে থাকা থেকে ${fast} মিনিট এগিয়ে যাওয়া: ${total} ঘণ্টায় মোট এগোনো ${slow} + ${fast} = ${slow + fast} মিনিট।`),
    T(`It is right after gaining ${slow} minutes: ${total} × ${slow}/${slow + fast} = ${after} hours.`, `${slow} মিনিট এগোলেই সময় ঠিক হয়: ${total} × ${slow}/${slow + fast} = ${after} ঘণ্টা।`),
    T(`${after} hours after ${s.en} on ${d1[0]} is ${fmt(abs).en}.`, `${d1[1]} ${s.bn} থেকে ${after} ঘণ্টা পরে হল ${fmt(abs).bn}।`),
  ]);
}

// ───────────────────────────── 7. striking ─────────────────────────────
const GAP_STEP = (n, s, gap) => T(`${n} strokes have only ${n - 1} gaps, so one gap = ${s} ÷ ${n - 1} = ${mixed(gap)} seconds.`,
  `${n}টি ঘণ্টাধ্বনির মাঝে ফাঁক ${n - 1}টি, তাই একটি ফাঁক = ${s} ÷ ${n - 1} = ${mixed(gap)} সেকেন্ড।`);
const STRIKE_SHORT = T('Always count gaps (strokes − 1), never strokes.', 'সবসময় ফাঁক গোনো (ধ্বনি − 1), ধ্বনি নয়।');
const fmtSec = (f) => (value(f) > 0 ? T(`${mixed(f)} seconds`, `${mixed(f)} সেকেন্ড`) : null);

function strikeBasic() {
  const n = ri(3, 9);
  let m = ri(3, 12);
  if (m === n) m = n + 1;
  const s = ri(2, 6) * (n - 1) / pick([1, 1, 2]);
  if (!Number.isInteger(s)) return null;
  const gap = F(s, n - 1);
  const ans = F(s * (m - 1), n - 1);
  const stem = pick([
    T(`A clock takes ${s} seconds to strike ${n} o'clock. How long will it take to strike ${m} o'clock? The gaps between strokes are equal.`, `একটি ঘড়ি ${n}টার ঘণ্টা বাজাতে ${s} সেকেন্ড সময় নেয়। ${m}টার ঘণ্টা বাজাতে কত সময় লাগবে? দুটি ধ্বনির মাঝের ফাঁক সমান।`),
    T(`A wall clock strikes ${n} times in ${s} seconds, at equal gaps. In how many seconds will it strike ${m} times?`, `একটি দেওয়াল ঘড়ি সমান ফাঁকে ${s} সেকেন্ডে ${n} বার বাজে। ${m} বার বাজতে কত সেকেন্ড লাগবে?`),
  ]);
  const opts = mk(ans, fmtSec, [
    [F(s * m, n), 'Strokes were used in place of gaps.', 'ফাঁকের বদলে ধ্বনির সংখ্যা ধরা হয়েছে।'],
    [F(s * m, n - 1), `${m} strokes have only ${m - 1} gaps.`, `${m}টি ধ্বনির মাঝে ফাঁক ${m - 1}টি।`],
  ], shuffle([add(ans, gap), sub(ans, gap), add(ans, F(1)), add(ans, F(2)), sub(ans, F(1))]));
  return make('striking', 'time_for', 2, stem, opts, [
    GAP_STEP(n, s, gap),
    T(`${m} strokes have ${m - 1} gaps: ${m - 1} × ${mixed(gap)} = ${mixed(ans)} seconds.`, `${m}টি ধ্বনিতে ফাঁক ${m - 1}টি: ${m - 1} × ${mixed(gap)} = ${mixed(ans)} সেকেন্ড।`),
  ], STRIKE_SHORT);
}

function strikeHard(kind = pick(['count_in', 'count_in', 'total', 'extra'])) {
  if (kind === 'count_in') {
    const gap = ri(2, 6);
    const n = ri(3, 8);
    let m = ri(5, 14);
    if (m === n) m += 2;
    const s = gap * (n - 1);
    const t = gap * (m - 1);
    const stem = T(`A clock strikes ${n} times in ${s} seconds at equal gaps. Starting with a stroke, how many times will it strike in ${t} seconds?`,
      `একটি ঘড়ি সমান ফাঁকে ${s} সেকেন্ডে ${n} বার বাজে। একটি ধ্বনি দিয়ে শুরু করলে ${t} সেকেন্ডে সেটি কতবার বাজবে?`);
    const opts = mk(m, fmtCount, [
      [m - 1, 'That is the number of gaps; add the first stroke.', 'এটি ফাঁকের সংখ্যা; প্রথম ধ্বনিটি যোগ করো।'],
      [Math.floor((t * n) / s), 'Strokes were treated as if they were gaps.', 'ধ্বনিকে ফাঁক ধরে নেওয়া হয়েছে।'],
    ], shuffle([m + 1, m - 2, m + 2, m + 3]));
    return make('striking', 'count_in', 3, stem, opts, [
      GAP_STEP(n, s, F(gap)),
      T(`In ${t} seconds there are ${t} ÷ ${gap} = ${m - 1} gaps, that is ${m - 1} + 1 = ${m} strokes.`, `${t} সেকেন্ডে ফাঁক ${t} ÷ ${gap} = ${m - 1}টি, অর্থাৎ ধ্বনি ${m - 1} + 1 = ${m}টি।`),
    ], STRIKE_SHORT);
  }
  if (kind === 'total') {
    const half = pick([true, false]);
    const from = ri(1, 7);
    const to = from + ri(3, 12 - from > 3 ? 12 - from : 3);
    if (to > 12) return null;
    const hours = ((from + to) * (to - from + 1)) / 2;
    const extra = half ? to - from : 0;
    const ans = hours + extra;
    const stem = half
      ? T(`A clock strikes the hour as many times as the hour, and strikes once at every half hour. How many strokes does it give from ${from} o'clock to ${to} o'clock, counting both of these hours?`,
        `একটি ঘড়ি যত ঘণ্টা তত বার বাজে, আর প্রতি আধ ঘণ্টায় একবার বাজে। ${from}টা থেকে ${to}টা পর্যন্ত, দুটি ঘণ্টাই ধরে, সেটি মোট কতবার বাজে?`)
      : T(`A clock strikes each hour as many times as the hour. How many strokes does it give in all from ${from} o'clock to ${to} o'clock, counting both of these hours?`,
        `একটি ঘড়ি প্রতি ঘণ্টায় যত ঘণ্টা তত বার বাজে। ${from}টা থেকে ${to}টা পর্যন্ত, দুটি ঘণ্টাই ধরে, সেটি মোট কতবার বাজে?`);
    const opts = mk(ans, fmtCount, [
      [half ? hours : ans - from, half ? 'The half-hour strokes were left out.' : `The strokes at ${from} o'clock were left out.`, half ? 'আধ ঘণ্টার ধ্বনিগুলি বাদ পড়েছে।' : `${from}টার ধ্বনিগুলি বাদ পড়েছে।`],
      [half ? hours + extra + 1 : ans - to, half ? 'There is one half hour fewer than the number of hours.' : `The strokes at ${to} o'clock were left out.`, half ? 'ঘণ্টার সংখ্যার চেয়ে আধ ঘণ্টা একটি কম।' : `${to}টার ধ্বনিগুলি বাদ পড়েছে।`],
    ], shuffle([ans + 2, ans - 2, ans + 5, ans + 1]));
    const list = [];
    for (let h = from; h <= to; h++) list.push(h);
    const steps = [T(`Hour strokes = ${list.join(' + ')} = ${hours}.`, `ঘণ্টার ধ্বনি = ${list.join(' + ')} = ${hours}।`)];
    steps.push(half
      ? T(`There are ${extra} half hours in between: ${hours} + ${extra} = ${ans}.`, `মাঝে আধ ঘণ্টা আছে ${extra}টি: ${hours} + ${extra} = ${ans}।`)
      : T(`So the total is ${ans}.`, `তাই মোট ${ans}।`));
    return make('striking', half ? 'total_half' : 'total', 3, stem, opts, steps);
  }
  // time of one stroke count from the difference of two
  const gap = ri(2, 5);
  const n = ri(3, 7);
  const m = ri(8, 12);
  const diff = gap * (m - n);
  const s = gap * (n - 1);
  const ans = F(gap * (m - 1));
  const stem = T(`A clock takes ${s} seconds to strike ${n}. How many seconds more will it take to strike ${m} than to strike ${n}? The gaps are equal.`,
    `একটি ঘড়ির ${n} বার বাজতে ${s} সেকেন্ড লাগে। ${n} বার বাজার তুলনায় ${m} বার বাজতে কত সেকেন্ড বেশি লাগবে? ফাঁকগুলি সমান।`);
  const opts = mk(F(diff), fmtSec, [
    [ans, `That is the whole time for ${m} strokes, not the extra time.`, `এটি ${m} বার বাজার মোট সময়, বাড়তি সময় নয়।`],
    [F(s * (m - n), n), 'Strokes were used in place of gaps.', 'ফাঁকের বদলে ধ্বনির সংখ্যা ধরা হয়েছে।'],
  ], shuffle([F(diff + gap), F(diff - gap), F(diff + 1), F(diff + 2)]));
  return make('striking', 'extra_time', 3, stem, opts, [
    GAP_STEP(n, s, F(gap)),
    T(`${m} strokes have ${m - n} more gaps than ${n} strokes: ${m - n} × ${gap} = ${diff} seconds.`, `${n}টি ধ্বনির চেয়ে ${m}টি ধ্বনিতে ফাঁক ${m - n}টি বেশি: ${m - n} × ${gap} = ${diff} সেকেন্ড।`),
  ], STRIKE_SHORT);
}

// ───────────────────────────── export ─────────────────────────────
const retry = (fn) => () => { for (let i = 0; i < 60; i++) { const q = fn(); if (q) return q; } return null; };
/**
 * 20 slots, taken in turn: difficulty 1:2:3:4:5 = 3:5:6:4:2 and 5 of the 20 have a drawn clock.
 */
const SLOTS = [
  readTime, angleEasy, angleHard, rightAngle, anyAngle,
  () => turn(), angleFigure, coincide, angleLater, strikeBasic,
  mirrorFigure, gainNow, opposite, () => mirrorText(true), readShift,
  () => count(), () => mirrorText(false), strikeHard, () => gainHard(), gainBetween,
];
const GENERATORS = { readTime, readShift, angleEasy, angleHard, angleFigure, angleLater, turn, count, coincide, rightAngle, opposite, anyAngle, mirrorText, mirrorFigure, gainNow, gainHard, gainBetween, strikeBasic, strikeHard };

module.exports = {
  subject: 'reasoning',
  topics: [{ topic: TOPIC, weight: 1, gens: SLOTS.map(retry) }],
  GENERATORS,
  /** [generator, argument] for every framing, so a test can reach the rare ones. */
  FRAMINGS: [
    ['readTime'], ['readShift'], ['angleEasy'], ['angleHard', 'odd'], ['angleHard', 'reflex'], ['angleHard', 'which'], ['angleFigure'], ['angleLater'],
    ['turn', 'forward'], ['turn', 'reverse'], ['turn', 'between_times'], ['turn', 'gain'], ['count', 'period'], ['count', 'window'],
    ['coincide', 'coincide'], ['coincide', 'gain_spaces'], ['coincide', 'gain_degrees'], ['rightAngle'], ['opposite'], ['anyAngle'],
    ['mirrorText', true], ['mirrorText', false], ['mirrorFigure', 'inside'], ['mirrorFigure', 'outside'],
    ['gainNow'], ['gainHard', 'next_right'], ['gainHard', 'true_time'], ['gainHard', 'apart'], ['gainBetween'],
    ['strikeBasic'], ['strikeHard', 'count_in'], ['strikeHard', 'total'], ['strikeHard', 'extra'],
  ],
  face,
  _internal: { F, mixed, clock, angleAt, momentsIn, countBetween, mirrorOf },
};
