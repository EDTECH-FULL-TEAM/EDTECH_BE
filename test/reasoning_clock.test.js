'use strict';

/**
 * Reasoning: Clock. Every answer is found again from the English question (and, for a drawn
 * clock, from the shapes in its figure) by moving the hands step by step, not by the
 * generator's formulas. One step ("tick") is 1/11 of a minute and angles are counted in
 * 1/22 of a degree, so the minute hand moves 12 units a tick, the hour hand 1 unit, a full
 * circle is 7920 units, and every value stays a whole number.
 */

const test = require('node:test');
const assert = require('node:assert/strict');
const { seed } = require('../scripts/generators/common');
const gen = require('../scripts/generators/supplement/reasoning_clock');
const { toQuestion, checkSet } = require('../scripts/seedQuestionSets');
const set = require('../db/question_sets/reasoning/clock.json');
const patternsDoc = require('../db/patterns/reasoning/clock');
const lesson = require('../db/lessons/reasoning/clock');

const BN = /[ঀ-৿]/;
const CIRCLE = 7920;
const TICKS_PER_HOUR = 660;
const hourPos = (k) => k % CIRCLE;
const minutePos = (k) => (12 * k) % CIRCLE;
/** How far the minute hand is ahead of the hour hand at tick k. */
const lead = (k) => (((minutePos(k) - hourPos(k)) % CIRCLE) + CIRCLE) % CIRCLE;
const smaller = (k) => Math.min(lead(k), CIRCLE - lead(k));

const num = Number;
const tickOf = (h, m) => (num(h) % 12) * TICKS_PER_HOUR + num(m) * 11;
const timeTick = (s) => { const [h, m] = s.split(':'); return tickOf(h, m); };
const show = (mins) => { const x = ((mins % 720) + 720) % 720; return `${Math.floor(x / 60) || 12}:${String(x % 60).padStart(2, '0')}`; };

/** "7", "7.5", "$\frac{3}{11}$", "$21\frac{9}{11}$" → [n, d] */
function fraction(s) {
  let m;
  if ((m = /^\$(\d*)\\frac\{(\d+)\}\{(\d+)\}\$$/.exec(s))) return [num(m[1] || 0) * num(m[3]) + num(m[2]), num(m[3])];
  if ((m = /^(\d+)(\.5)?$/.exec(s))) return m[2] ? [num(m[1]) * 2 + 1, 2] : [num(m[1]), 1];
  throw new Error(`not a number: ${s}`);
}
const sameValue = (a, b) => a[0] * b[1] === b[0] * a[1];

// ───────────────────────────── the drawn clock ─────────────────────────────
const PIC = /```figure[ \t]*\n([\s\S]*?)\n```/; // the site adds two spaces at line ends
/** Clockwise from 12, in degrees. */
const bearing = ([x, y]) => ((Math.atan2(x - 50, 50 - y) * 180) / Math.PI + 360) % 360;
const apart = (a, b) => Math.min(Math.abs(a - b) % 360, 360 - (Math.abs(a - b) % 360));
const reach = ([x, y]) => Math.hypot(x - 50, y - 50);

/** The time (minutes after 12) a drawn face shows; `mirrored` = the picture is the mirror view. */
function readFigure(stem, mirrored) {
  const d = JSON.parse(PIC.exec(stem)[1]);
  assert.equal(d.panels.length, 1);
  assert.ok(!d.options);
  const { shapes } = d.panels[0];
  const side = mirrored ? -1 : 1;
  const numbers = shapes.filter((s) => s.k === 't');
  assert.ok(numbers.length === 0 || numbers.length === 12, 'all twelve numbers or none');
  for (const t of numbers) {
    assert.ok(apart(bearing([t.x, t.y]), side * 30 * num(t.s)) < 0.5, `number ${t.s} is in its place`);
    assert.equal(t.flip, mirrored ? 'x' : undefined);
  }
  assert.equal(shapes.filter((s) => s.k === 'l').length, 12, 'twelve hour marks');
  const hands = shapes.filter((s) => s.k === 'p').map((s) => s.pts.reduce((a, b) => (reach(b) > reach(a) ? b : a)));
  assert.equal(hands.length, 2);
  hands.sort((a, b) => reach(a) - reach(b));
  assert.ok(reach(hands[1]) - reach(hands[0]) > 8, 'the minute hand is clearly longer');
  const [h, m] = hands.map((p) => (side * bearing(p) + 360) % 360); // as on the real clock
  const fits = [];
  for (let t = 0; t < 720; t++) {
    if (apart(hourPos(t * 11) / 22, h) < 0.45 && apart(minutePos(t * 11) / 22, m) < 1.5) fits.push(t);
  }
  assert.equal(fits.length, 1, `the hands show exactly one true time (${h}, ${m})`);
  return fits[0];
}

// ───────────────────────────── solvers ─────────────────────────────
const span = (s) => { const m = /^(?:(\d+) hours? )?(\d+) minutes$/.exec(s); return num(m[1] || 0) * 60 + num(m[2]); };
/** The minutes-after-12 the mirror shows for a real time: both hands reflected. */
function mirrored(mins) {
  const k = mins * 11;
  for (let t = 0; t < 720; t++) {
    if (hourPos(t * 11) === (CIRCLE - hourPos(k)) % CIRCLE && minutePos(t * 11) === (CIRCLE - minutePos(k)) % CIRCLE) return t;
  }
  throw new Error('no mirror time');
}
const EVENT = [
  [/coincide \(lie one over the other\)/, [0]],
  [/point in exactly opposite directions/, [3960]],
  [/make a right angle/, [1980, 5940]],
  [/lie in one straight line \(together or opposite\)/, [0, 3960]],
];
function eventCount(fromTick, toTick, leads) {
  let n = 0;
  for (let k = fromTick; k < toTick; k++) if (leads.includes(lead(k))) n += 1;
  return n;
}
/** Ticks after h o'clock, strictly inside the hour, at which the lead is one of `leads`. */
function inHour(h, leads) {
  const out = [];
  for (let k = 1; k < TICKS_PER_HOUR; k++) if (leads.includes(lead(num(h) * TICKS_PER_HOUR + k))) out.push(k);
  return out;
}
const firstTick = (ok) => { for (let k = 1; k < 1e6; k++) if (ok(k)) return k; throw new Error('never'); };

const DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday'];
/** "8:30 am" → minutes after midnight */
const ofDay = (s) => { const m = /^(\d+):(\d+) (am|pm)$/.exec(s); return ((num(m[1]) % 12) + (m[3] === 'pm' ? 12 : 0)) * 60 + num(m[2]); };
const dayShow = (x) => { const h = Math.floor(x / 60) % 24; return `${h % 12 || 12}:${String(x % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };

/**
 * → { is: fraction, unit: RegExp with the number as group 1 } or { text } or { pick: (optionText) => boolean }
 */
function solve(stemEn) {
  const s = stemEn.replace(PIC, '').trim();
  const drawn = PIC.test(stemEn);
  const value = (n, d, unit) => ({ is: [n, d], unit });
  const DEG = /^(.+)°$/;
  const PLAIN = /^(.+)$/;
  const MIN = /^(.+) minutes$/;
  const SEC = /^(.+) seconds$/;
  let m;

  if (drawn) {
    if (/as it looks in a mirror/.test(s)) return { text: show(readFigure(stemEn, true)) };
    const t = readFigure(stemEn, false);
    if (/appear to show in a mirror/.test(s)) return { text: show(mirrored(t)) };
    if (/^What time does this clock show\?|^Read the clock in the figure/.test(s)) return { text: show(t) };
    if ((m = /What time will it be after (.+)\?$/.exec(s))) return { text: show(t + span(m[1])) };
    if ((m = /He had left home (.+) earlier\./.exec(s))) return { text: show(t - span(m[1])) };
    if ((m = /smaller angle between its hands after (.+)\?$/.exec(s))) return value(smaller((t + span(m[1])) % 720 * 11), 22, DEG);
    if (/smaller angle/.test(s)) return value(smaller(t * 11), 22, DEG);
    throw new Error(`unparsed figure question: ${s}`);
  }

  if ((m = /At which of these times is the smaller angle .* exactly ([\d.]+)°\?/.exec(s))) {
    const [n, d] = fraction(m[1]);
    return { pick: (o) => smaller(timeTick(o)) * d === n * 22 };
  }
  if ((m = /reflex angle.*?(\d+:\d\d)|(\d+:\d\d).*reflex angle/.exec(s))) return value(CIRCLE - smaller(timeTick(m[1] || m[2])), 22, DEG);
  if ((m = /(\d+:\d\d)/.exec(s)) && /smaller angle/.test(s)) return value(smaller(timeTick(m[1])), 22, DEG);

  // how far a hand turns
  if ((m = /^Through how many degrees does the (minute|hour) hand of a clock turn in (\d+) minutes\?/.exec(s))
    || (m = /^A meeting lasted (\d+) minutes\. By what angle did the (minute|hour) hand/.exec(s))) {
    const [which, mins] = /^\d/.test(m[1]) ? [m[2], num(m[1])] : [m[1], num(m[2])];
    const at = which === 'hour' ? hourPos : minutePos;
    let turned = 0;
    for (let i = 0; i < mins; i++) turned += (at((i + 1) * 11) - at(i * 11) + CIRCLE) % CIRCLE;
    return value(turned, 22, DEG);
  }
  if ((m = /(minute|hour) hand of a clock (?:turn through|has turned through) ([\d.]+)°/.exec(s))) {
    const [n, d] = fraction(m[2]);
    const per = m[1] === 'hour' ? 11 : 132; // units in one minute
    return value(firstTick((mins) => mins * per * d === n * 22), 1, MIN);
  }
  if ((m = /hour hand of a clock turn from (\d+) o'clock to the next (\d+) o'clock/.exec(s))) {
    let h = num(m[1]) % 12;
    let turned = 0;
    do { h = (h + 1) % 12; turned += 30; } while (h !== num(m[2]) % 12);
    return value(turned, 1, DEG);
  }
  if ((m = /^In (\d+) minutes, how many degrees more/.exec(s))) return value((minutePos(1) - hourPos(1)) * 11 * num(m[1]), 22, DEG);

  // how often
  const event = EVENT.find(([re]) => re.test(s));
  if (event && /^How many times/.test(s)) {
    if ((m = /between (\d+) o'clock and (\d+) o'clock\?$/.exec(s))) {
      const [from, to] = [num(m[1]) * TICKS_PER_HOUR, num(m[2]) * TICKS_PER_HOUR];
      assert.ok(!event[1].includes(lead(from)) && !event[1].includes(lead(to)), `no event on an end: ${s}`);
      return value(eventCount(from, to, event[1]), 1, PLAIN);
    }
    const hours = (m = /in (\d+) days\b/.exec(s)) ? 24 * num(m[1]) : num(/(\d+) hours/.exec(s)[1]);
    return value(eventCount(0, hours * TICKS_PER_HOUR, event[1]), 1, PLAIN);
  }

  // moments
  if ((m = /^In how many minutes does the minute hand gain (\d+) minute spaces/.exec(s))
    || (m = /^The minute hand has to get (\d+) minute spaces more/.exec(s))) {
    const units = num(m[1]) * 132; // a minute space is 6 degrees
    return value(firstTick((k) => 11 * k === units), 11, MIN);
  }
  if ((m = /minute hand of a clock move (\d+)° more than the hour hand/.exec(s))) return value(firstTick((k) => 11 * k === num(m[1]) * 22), 11, MIN);
  if ((m = /etween (\d+) and (\d+) o'clock|after (\d+) o'clock, and before (\d+) o'clock/.exec(s))) {
    const h = num(m[1] || m[3]);
    assert.equal(num(m[2] || m[4]), (h % 12) + 1);
    const past = new RegExp(`^(.+) minutes past ${h}$`);
    let leads;
    let index = 0;
    let expected = 1;
    let g;
    if (/coincide|exactly over/.test(s)) leads = [0];
    else if (/opposite|straight line but not together/.test(s)) leads = [3960];
    else if (/right angle|at 90°/.test(s)) { leads = [1980, 5940]; expected = 2; } else if ((g = /(\d+)° apart twice/.exec(s))) {
      leads = [num(g[1]) * 22, CIRCLE - num(g[1]) * 22]; expected = 2;
    } else throw new Error(`unparsed moment: ${s}`);
    if (expected === 2) index = /first/.test(s) ? 0 : (assert.match(s, /second/), 1);
    const found = inHour(h % 12, leads);
    assert.equal(found.length, expected, `${s}: moments inside the hour`);
    assert.ok(!leads.includes(lead((h % 12) * TICKS_PER_HOUR)) || expected === 1 && leads[0] !== 0, `not on the hour: ${s}`);
    return value(found[index], 11, past);
  }

  // mirror
  if ((m = /(?:seen in a mirror shows|in a mirror and reads) (\d+:\d\d)\./.exec(s))) {
    const shown = timeTick(m[1]) / 11;
    const real = [...Array(720).keys()].filter((t) => mirrored(t) === shown);
    assert.equal(real.length, 1);
    return { text: show(real[0]) };
  }
  if ((m = /(?:clock shows|The time is) (\d+:\d\d)\..*mirror/.exec(s))) return { text: show(mirrored(timeTick(m[1]) / 11)) };

  // fast and slow clocks
  if ((m = /^A clock (gains|loses) (\d+) minutes? every (?:(\d+) )?hours?\. It was set right at (\d+:\d\d \wm)\. What time will it show when the correct time is (\d+:\d\d \wm)/.exec(s))) {
    const [, way, g, per = '1', from, to] = m;
    let real = ofDay(from);
    let shown = real;
    while (real < ofDay(to)) { real += 60 * num(per); shown += 60 * num(per) + (way === 'gains' ? num(g) : -num(g)); }
    assert.equal(real, ofDay(to));
    return { text: dayShow(shown) };
  }
  if ((m = /^A clock (gains|loses) (\d+) minutes (?:every hour|in every (\d+) hours of correct time)\. It was set right at (\d+:\d\d \wm)\. The clock now shows (\d+:\d\d \wm)/.exec(s))) {
    const [, way, g, per = '1', from, now] = m;
    let real = ofDay(from);
    let shown = real;
    while (shown < ofDay(now)) { real += 60 * num(per); shown += 60 * num(per) + (way === 'gains' ? num(g) : -num(g)); }
    assert.equal(shown, ofDay(now));
    return { text: dayShow(real) };
  }
  if ((m = /12-hour dial (?:gains|loses) (\d+) minutes (a day|an hour)\./.exec(s))) {
    const n = firstTick((k) => (k * num(m[1])) % 720 === 0);
    return value(n, 1, m[2] === 'a day' ? /^(.+) days$/ : /^(.+) hours$/);
  }
  if ((m = /One gains (\d+) minutes? an hour and the other loses (\d+) minutes? an hour\. After how many hours will they differ by (\d+) minutes/.exec(s))) {
    return value(firstTick((h) => h * (60 + num(m[1])) - h * (60 - num(m[2])) === num(m[3])), 1, /^(.+) hours$/);
  }
  if ((m = /A watch is (\d+) minutes slow at (\d+:\d\d \wm) on (\w+)\. It gains uniformly and is (\d+) minutes fast at \2 on (\w+)\./.exec(s))) {
    const [, slow, time, d1, fast, d2] = m;
    const start = DAY.indexOf(d1) * 1440 + ofDay(time);
    const whole = (DAY.indexOf(d2) - DAY.indexOf(d1)) * 1440;
    // error in minutes × whole: starts at −slow × whole and grows by slow + fast every minute
    let error = -num(slow) * whole;
    let t = 0;
    while (error < 0) { error += num(slow) + num(fast); t += 1; }
    assert.equal(error, 0, 'right at a whole minute');
    const x = start + t;
    return { text: `${dayShow(x % 1440)} on ${DAY[Math.floor(x / 1440)]}` };
  }

  // striking: stroke i sounds i gaps after the first
  if ((m = /takes (\d+) seconds to strike (\d+) o'clock\. How long will it take to strike (\d+) o'clock/.exec(s))) {
    const [, sec, n, k] = m.map(num);
    return value([...Array(k).keys()].at(-1) * sec, n - 1, SEC);
  }
  if ((m = /strikes (\d+) times in (\d+) seconds, at equal gaps\. In how many seconds will it strike (\d+) times/.exec(s))) {
    const [, n, sec, k] = m.map(num);
    return value([...Array(k).keys()].at(-1) * sec, n - 1, SEC);
  }
  if ((m = /strikes (\d+) times in (\d+) seconds at equal gaps\. Starting with a stroke, how many times will it strike in (\d+) seconds/.exec(s))) {
    const [, n, sec, t] = m.map(num);
    let strokes = 0;
    while (strokes * sec <= t * (n - 1)) strokes += 1;
    return value(strokes, 1, PLAIN);
  }
  if ((m = /How many strokes does it give(?: in all)? from (\d+) o'clock to (\d+) o'clock, counting both/.exec(s))) {
    const half = /once at every half hour/.test(s);
    let total = 0;
    for (let x = num(m[1]) * 2; x <= num(m[2]) * 2; x++) total += x % 2 === 0 ? x / 2 : half ? 1 : 0;
    return value(total, 1, PLAIN);
  }
  if ((m = /takes (\d+) seconds to strike (\d+)\. How many seconds more will it take to strike (\d+) than to strike (\d+)/.exec(s))) {
    const [, sec, n, k, again] = m.map(num);
    assert.equal(n, again);
    return value((k - 1) * sec - (n - 1) * sec, n - 1, SEC);
  }
  throw new Error(`unparsed question: ${s}`);
}

function matches(sol, option) {
  if (sol.pick) return sol.pick(option);
  if (sol.text) return option === sol.text;
  const m = sol.unit.exec(option);
  return !!m && sameValue(fraction(m[1]), sol.is);
}
function checkKey(stem, options, key, label) {
  const sol = solve(stem);
  const right = options.filter((o) => matches(sol, o));
  assert.deepEqual(right, [key], `${label}: ${stem.replace(PIC, '[clock]')} | ${options.join(' | ')}`);
}

// ───────────────────────────── the questions ─────────────────────────────
function draw() {
  seed(424242);
  const out = [];
  for (let i = 0; i < 300; i++) {
    const q = gen.topics[0].gens[i % gen.topics[0].gens.length]();
    if (q) out.push(q);
  }
  for (const [name, arg] of gen.FRAMINGS) {
    for (let i = 0; i < 4; i++) {
      let q = null;
      for (let t = 0; t < 80 && !q; t++) q = gen.GENERATORS[name](arg);
      assert.ok(q, `${name}/${arg} produces questions`);
      out.push(q);
    }
  }
  return out;
}
const fresh = draw().map((q) => ({ ...q, label: 'generated' }));
const seeded = set.questions.map((q) => ({ ...toQuestion(set, q), label: q.k }));
const ALL = [...seeded, ...fresh];
const keyed = (q) => q.options.find((o) => o.oid === q.correct_option_id);

test('enough questions, the set file is sound, every pattern both ways', () => {
  assert.equal(set.questions.length, 180);
  assert.ok(fresh.length >= 400, `got ${fresh.length}`);
  assert.deepEqual(checkSet(set, 'clock'), []);
  const keys = new Set(patternsDoc.patterns.map((p) => p.key));
  for (const q of ALL) assert.ok(keys.has(q.pattern), q.pattern);
  for (const k of keys) assert.ok(set.questions.some((q) => q.pattern === k), `pattern ${k} has questions`);
  const share = set.questions.filter((q) => PIC.test(q.q.en)).length / set.questions.length;
  assert.ok(share > 0.2 && share < 0.3, `drawn clocks: ${share}`);
  for (const d of [1, 2, 3, 4, 5]) assert.ok(set.questions.some((q) => q.d === d), `difficulty ${d}`);
});

test('every keyed answer is found again and is the only right option', () => {
  for (const q of ALL) checkKey(q.stem.en, q.options.map((o) => o.text.en), keyed(q).text.en, q.label);
});

const numbers = (s) => (s.replace(PIC, '').match(/\d+/g) || []).sort().join();

test('two languages: same picture, same numbers, different options, clean text', () => {
  for (const q of ALL) {
    assert.equal(q.options.length, 4);
    for (const l of ['en', 'bn']) assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.stem.en);
    assert.ok(BN.test(q.stem.bn) && !BN.test(q.stem.en), q.stem.en);
    assert.equal(PIC.exec(q.stem.en)?.[1], PIC.exec(q.stem.bn)?.[1]);
    assert.equal(numbers(q.stem.bn), numbers(q.stem.en), `${q.stem.en}\n${q.stem.bn}`);
    for (const o of q.options) assert.equal(numbers(o.text.bn), numbers(o.text.en), `${o.text.en} / ${o.text.bn}`);
    assert.ok(q.solution.steps.length >= 2 && q.solution.steps.length <= 5, q.stem.en);
    for (const st of q.solution.steps) assert.ok(!BN.test(st.en) && BN.test(st.bn), st.en);
    for (const st of q.solution.steps) assert.ok(!/undefined|NaN|null/.test(st.en + st.bn), st.en);
    assert.ok(!/undefined|NaN|null/.test(q.stem.en + q.stem.bn));
    assert.ok(!/(করুন|দেখুন|নিন|দিন করে|আপনি)/.test(q.stem.bn), q.stem.bn);
    assert.ok(q.expected_time_sec >= 30 && q.expected_time_sec <= 90);
  }
});

test('the key is not always in the same place', () => {
  for (const list of [seeded, fresh]) {
    const at = [0, 0, 0, 0];
    for (const q of list) at[q.options.findIndex((o) => o.oid === q.correct_option_id)] += 1;
    for (const n of at) assert.ok(n > list.length * 0.15, at.join());
  }
});

test('every worked example, "try it" and practice question of the lesson and patterns', () => {
  let n = 0;
  const one = (ex, label) => {
    const sol = solve(ex.question.en);
    assert.ok(matches(sol, ex.answer.en), `${label}: ${ex.question.en.replace(PIC, '[clock]')} → ${ex.answer.en}`);
    assert.equal(numbers(ex.question.bn), numbers(ex.question.en), ex.question.bn);
    assert.equal(numbers(ex.answer.bn), numbers(ex.answer.en), ex.answer.bn);
    n += 1;
  };
  for (const level of lesson.levels) level.examples.forEach((e, i) => one(e, `lesson ${level.level} ${i + 1}`));
  one(lesson.practice, 'lesson practice');
  for (const p of patternsDoc.patterns) {
    for (const e of p.examples ?? [p.example]) one(e, `pattern ${p.key}`);
    const t = p.tryIt;
    checkKey(t.question.en, t.options.map((o) => o.en), t.options[t.correct].en, `pattern ${p.key} try it`);
    n += 1;
  }
  assert.ok(n >= 30, `checked ${n}`);
});

test('the step-by-step solvers agree with hand-checked values', () => {
  const ok = (q, a) => assert.ok(matches(solve(q), a), `${q} → ${a}`);
  ok('What is the smaller angle between the hour hand and the minute hand of a clock at 3:00?', '90°');
  ok('A clock shows 3:30. Find the smaller angle between its two hands.', '75°');
  ok('At what time between 4 and 5 o\'clock do the two hands of a clock coincide?', '$21\\frac{9}{11}$ minutes past 4');
  ok('How many times in 12 hours do the hands of a clock coincide (lie one over the other)?', '11');
  ok('How many times in a day of 24 hours do the hands of a clock make a right angle?', '44');
  ok('A clock seen in a mirror shows 4:35. What is the actual time?', '7:25');
  ok('A wall clock strikes 6 times in 5 seconds, at equal gaps. In how many seconds will it strike 12 times?', '11 seconds');
});
