'use strict';

/**
 * Reasoning: Calendar.
 *
 * Seven question types, one per pattern in db/patterns/reasoning/calendar.js:
 *   days_later        days after / before today, yesterday, tomorrow              (d1-4)
 *   day_from_date     weekday of a date from another date whose day is given       (d1-5)
 *   date_to_day       weekday of a date with nothing given (odd days)              (d3-5)
 *   leap_odd_days     leap years, counting leap years, odd days                    (d1-4)
 *   same_calendar     which year has the same calendar                             (d3-5)
 *   month_weekdays    dates and weekdays inside one month or one year              (d1-5)
 *   date_puzzle       two or three people remember a date; one day fits            (d1-5)
 *
 * All dates are Gregorian. The weekday is computed with odd days (days since
 * 1 January of year 1, which was a Monday, modulo 7). Puzzles and month
 * questions are solved by trying every date / every first day.
 */

const { ri, pick, shuffle, sample, T, build, NAMES_M, NAMES_F } = require('../common');
const { genBn, ordBn, ordEn } = require('./reasoning_ranking_order')._internal;

const TOPIC = 'calendar';

// ───────────────────────────── calendar arithmetic ─────────────────────────────
const DAYS = [
  T('Sunday', 'রবিবার'), T('Monday', 'সোমবার'), T('Tuesday', 'মঙ্গলবার'), T('Wednesday', 'বুধবার'),
  T('Thursday', 'বৃহস্পতিবার'), T('Friday', 'শুক্রবার'), T('Saturday', 'শনিবার'),
];
const MONTHS = [
  T('January', 'জানুয়ারি'), T('February', 'ফেব্রুয়ারি'), T('March', 'মার্চ'), T('April', 'এপ্রিল'), T('May', 'মে'), T('June', 'জুন'),
  T('July', 'জুলাই'), T('August', 'আগস্ট'), T('September', 'সেপ্টেম্বর'), T('October', 'অক্টোবর'), T('November', 'নভেম্বর'), T('December', 'ডিসেম্বর'),
];
const mod = (n) => ((n % 7) + 7) % 7;
const isLeap = (y) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
const monthLen = (y, m) => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
const yearLen = (y) => (isLeap(y) ? 366 : 365);
/** Day of the year, 1 January = 1. */
const ordinal = (y, m, d) => { let n = d; for (let i = 1; i < m; i++) n += monthLen(y, i); return n; };
const leapsUpTo = (y) => Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400);
/** 0 = Sunday. 1 January of year 1 (a Monday) is day number 1. */
const weekday = (y, m, d) => mod((y - 1) * 365 + leapsUpTo(y - 1) + ordinal(y, m, d));
const leapYears = (a, b) => { const out = []; for (let y = a; y <= b; y++) if (isLeap(y)) out.push(y); return out; };
const sameCalendar = (a, b) => isLeap(a) === isLeap(b) && weekday(a, 1, 1) === weekday(b, 1, 1);

const dateT = (y, m, d) => T(`${d} ${MONTHS[m - 1].en} ${y}`, `${d} ${MONTHS[m - 1].bn} ${y}`);
const dm = (m, d) => T(`${d} ${MONTHS[m - 1].en}`, `${d} ${MONTHS[m - 1].bn}`);
const num = (v) => T(String(v), String(v));
const WEEKS = (n) => T(`${n} = ${Math.floor(n / 7)} × 7 + ${n % 7}`, `${n} = ${Math.floor(n / 7)} × 7 + ${n % 7}`);

/** Four weekday options. hints = [[index, trapEn, trapBn]]. */
function dayOpts(ans, hints = []) {
  const seen = new Set([ans]);
  const wrong = [];
  const add = (i, trap) => {
    i = mod(i);
    if (seen.has(i) || wrong.length === 3) return;
    seen.add(i);
    wrong.push(trap ? { ...DAYS[i], trap } : { ...DAYS[i] });
  };
  for (const [i, en, bn] of hints) add(i, en ? T(en, bn) : null);
  for (const k of shuffle([1, -1, 2, -2, 3, -3])) add(ans + k);
  return { correct: DAYS[ans], wrong };
}
/** Four other options from values; returns null if fewer than 3 wrong ones. */
function valOpts(ans, fmt, hints = [], fill = [], min = 0) {
  const seen = new Set([String(ans)]);
  const wrong = [];
  const add = (v, trap) => {
    if (wrong.length === 3 || v === null || v === undefined || v < min || seen.has(String(v))) return;
    seen.add(String(v));
    wrong.push(trap ? { ...fmt(v), trap } : fmt(v));
  };
  for (const [v, en, bn] of hints) add(v, en ? T(en, bn) : null);
  for (const v of fill) add(v);
  return wrong.length === 3 ? { correct: fmt(ans), wrong } : null;
}
const OFF_ONE = ['One day too many was counted (or one too few).', 'একটি দিন বেশি বা কম গোনা হয়েছে।'];
const WRONG_WAY = ['Counted in the wrong direction.', 'উল্টো দিকে গোনা হয়েছে।'];

// ───────────────────────────── 1. days_later ─────────────────────────────
const SHORT_WEEK = T('Every 7 days the same day comes back. Divide by 7 and move only by the remainder.', 'প্রতি 7 দিন পরে একই বার ফিরে আসে। 7 দিয়ে ভাগ করে শুধু ভাগশেষ পরিমাণ এগোও।');

/** "Today is X" style clue: offset of the named day from today. */
const ANCHORS = {
  today: { off: 0, en: (d) => `Today is ${d}.`, bn: (d) => `আজ ${d}।` },
  yesterday: { off: -1, en: (d) => `Yesterday was ${d}.`, bn: (d) => `গতকাল ছিল ${d}।` },
  tomorrow: { off: 1, en: (d) => `Tomorrow is ${d}.`, bn: (d) => `আগামীকাল ${d}।` },
  dby: { off: -2, en: (d) => `The day before yesterday was ${d}.`, bn: (d) => `গত পরশু ছিল ${d}।` },
  dat: { off: 2, en: (d) => `The day after tomorrow is ${d}.`, bn: (d) => `আগামী পরশু ${d}।` },
};

function daysLater(framing) {
  const given = ri(0, 6);
  let anchor = 'today'; let target; let stem; let difficulty; let extra = [];

  if (framing === 'plain') {
    const n = ri(20, 200);
    const back = pick([false, true]);
    if (n % 7 === 0) return null;
    target = back ? -n : n;
    difficulty = 1;
    stem = back
      ? T(`Today is ${DAYS[given].en}. What day of the week was it ${n} days ago?`, `আজ ${DAYS[given].bn}। আজ থেকে ${n} দিন আগে কী বার ছিল?`)
      : T(`Today is ${DAYS[given].en}. What day of the week will it be ${n} days from today?`, `আজ ${DAYS[given].bn}। আজ থেকে ${n} দিন পরে কী বার হবে?`);
  } else if (framing === 'shifted') {
    anchor = pick(['yesterday', 'tomorrow']);
    const n = ri(10, 150);
    const back = pick([false, true]);
    target = back ? -n : n;
    difficulty = 2;
    const q = back ? T(`What day of the week was it ${n} days ago, counted from today?`, `আজ থেকে ${n} দিন আগে কী বার ছিল?`)
      : T(`What day of the week will it be ${n} days from today?`, `আজ থেকে ${n} দিন পরে কী বার হবে?`);
    stem = T(`${ANCHORS[anchor].en(DAYS[given].en)} ${q.en}`, `${ANCHORS[anchor].bn(DAYS[given].bn)} ${q.bn}`);
  } else if (framing === 'parsu') {
    anchor = pick(['dby', 'dat', 'yesterday', 'tomorrow']);
    const asks = {
      dby: ['dat', 'tomorrow'], dat: ['dby', 'yesterday'], yesterday: ['dat'], tomorrow: ['dby'],
    };
    const ask = pick(asks[anchor]);
    target = ANCHORS[ask].off;
    difficulty = 2;
    const q = {
      dat: T('What day will it be the day after tomorrow?', 'আগামী পরশু কী বার?'),
      dby: T('What day was it the day before yesterday?', 'গত পরশু কী বার ছিল?'),
      tomorrow: T('What day will it be tomorrow?', 'আগামীকাল কী বার?'),
      yesterday: T('What day was it yesterday?', 'গতকাল কী বার ছিল?'),
    }[ask];
    stem = T(`${ANCHORS[anchor].en(DAYS[given].en)} ${q.en}`, `${ANCHORS[anchor].bn(DAYS[given].bn)} ${q.bn}`);
  } else if (framing === 'nth_day') {
    const n = ri(10, 120);
    const [ctxEn, ctxBn] = pick([
      ['a training course', 'একটি প্রশিক্ষণ কোর্সের'], ['a medicine course', 'একটি ওষুধের কোর্সের'], ['a road repair work', 'রাস্তা মেরামতির একটি কাজের'],
      ['a village fair', 'একটি গ্রামীণ মেলার'], ['a reading plan', 'পড়ার একটি রুটিনের'], ['a survey', 'একটি সমীক্ষার'],
    ]);
    target = n - 1;
    difficulty = 3;
    stem = T(`The first day of ${ctxEn} is a ${DAYS[given].en}. It runs every day without a break. On which day of the week is its ${ordEn(n)} day?`,
      `${ctxBn} প্রথম দিন ${DAYS[given].bn}। কোনো ছুটি ছাড়া রোজ চলে। এর ${ordBn(n)} দিনটি কী বার?`);
    extra = [[given + n, `${ordEn(n)} day is only ${n - 1} days after the first day.`, `${ordBn(n)} দিন প্রথম দিনের মাত্র ${n - 1} দিন পরে।`]];
  } else if (framing === 'far') {
    anchor = pick(['dby', 'dat', 'yesterday', 'tomorrow']);
    const n = ri(8, 90);
    const [from, back] = pick([['tomorrow', false], ['yesterday', true], ['dat', false], ['dby', true]]);
    target = ANCHORS[from].off + (back ? -n : n);
    difficulty = from.length === 3 ? 4 : 3;
    const fromT = { tomorrow: T('tomorrow', 'আগামীকালের'), yesterday: T('yesterday', 'গতকালের'), dat: T('the day after tomorrow', 'আগামী পরশুর'), dby: T('the day before yesterday', 'গত পরশুর') }[from];
    const q = back ? T(`What day was it ${n} days before ${fromT.en}?`, `${fromT.bn} ${n} দিন আগে কী বার ছিল?`)
      : T(`What day will it be ${n} days after ${fromT.en}?`, `${fromT.bn} ${n} দিন পরে কী বার হবে?`);
    stem = T(`${ANCHORS[anchor].en(DAYS[given].en)} ${q.en}`, `${ANCHORS[anchor].bn(DAYS[given].bn)} ${q.bn}`);
  } else { // chain
    const a = ri(2, 12);
    const b = ri(2, 12);
    const todayIdx = mod(given - 1 - a);
    target = -1 - b;
    difficulty = 4;
    stem = T(`It will be ${DAYS[given].en} ${a} days after tomorrow. What day was it ${b} days before yesterday?`,
      `আগামীকালের ${a} দিন পরে ${DAYS[given].bn} হবে। গতকালের ${b} দিন আগে কী বার ছিল?`);
    const ans = mod(todayIdx + target);
    return build({
      topic: TOPIC, subtopic: 'days_later', pattern: 'days_later', tags: ['calendar', 'days'], difficulty, time: 75, stem,
      ...dayOpts(ans, [[given - a - b, ...OFF_ONE], [todayIdx, 'That is today, not the day asked.', 'এটা আজকের বার, চাওয়া দিনের নয়।']]),
      steps: [
        T(`"${a} days after tomorrow" is ${a + 1} days after today. So today + ${a + 1} = ${DAYS[given].en}.`, `"আগামীকালের ${a} দিন পরে" মানে আজ থেকে ${a + 1} দিন পরে। তাই আজ + ${a + 1} = ${DAYS[given].bn}।`),
        T(`Going back ${a + 1} days from ${DAYS[given].en}, today is ${DAYS[todayIdx].en}.`, `${DAYS[given].bn} থেকে ${a + 1} দিন পিছোলে আজ ${DAYS[todayIdx].bn}।`),
        T(`"${b} days before yesterday" is ${b + 1} days ago: ${b + 1} days before ${DAYS[todayIdx].en} is ${DAYS[ans].en}.`, `"গতকালের ${b} দিন আগে" মানে আজ থেকে ${b + 1} দিন আগে: ${DAYS[todayIdx].bn}ের ${b + 1} দিন আগে ${DAYS[ans].bn}।`),
      ],
      shortcut: SHORT_WEEK,
    });
  }

  const todayIdx = mod(given - ANCHORS[anchor].off);
  const ans = mod(todayIdx + target);
  const dist = Math.abs(target);
  const steps = [];
  if (anchor !== 'today') {
    steps.push(T(`First find today: ${ANCHORS[anchor].en(DAYS[given].en)} So today is ${DAYS[todayIdx].en}.`, `আগে আজকের বার বের করো: ${ANCHORS[anchor].bn(DAYS[given].bn)} তাই আজ ${DAYS[todayIdx].bn}।`));
  }
  if (framing === 'nth_day') {
    steps.push(T(`From day 1 to day ${dist + 1} there are ${dist} steps.`, `1ম দিন থেকে ${ordBn(dist + 1)} দিনে যেতে ${dist}টি দিন পার হয়।`));
  } else {
    steps.push(T(`The day asked is ${dist} day(s) ${target < 0 ? 'before' : 'after'} today.`, `চাওয়া দিনটি আজ থেকে ${dist} দিন ${target < 0 ? 'আগে' : 'পরে'}।`));
  }
  steps.push(dist >= 7
    ? T(`${WEEKS(dist).en}, so move only ${dist % 7} day(s) ${target < 0 ? 'back' : 'forward'}: ${DAYS[ans].en}.`, `${WEEKS(dist).bn}, তাই শুধু ${dist % 7} দিন ${target < 0 ? 'পিছোও' : 'এগোও'}: ${DAYS[ans].bn}।`)
    : T(`Count ${dist} day(s) ${target < 0 ? 'back' : 'forward'} from ${DAYS[todayIdx].en}: ${DAYS[ans].en}.`, `${DAYS[todayIdx].bn} থেকে ${dist} দিন ${target < 0 ? 'পিছনে' : 'সামনে'} গোনো: ${DAYS[ans].bn}।`));
  const hints = [...extra, [todayIdx - target, ...WRONG_WAY]];
  if (anchor !== 'today') hints.push([given + target, 'The day given in the question was taken as today.', 'প্রশ্নে দেওয়া বারটিকে আজ ধরা হয়েছে।']);
  hints.push([ans + pick([1, -1]), ...OFF_ONE]);
  return build({
    topic: TOPIC, subtopic: 'days_later', pattern: 'days_later', tags: ['calendar', 'days'], difficulty,
    time: { 1: 30, 2: 45, 3: 60, 4: 75 }[difficulty], stem, ...dayOpts(ans, hints), steps, shortcut: SHORT_WEEK,
  });
}

// ───────────────────────────── 2. day_from_date ─────────────────────────────
const SHORT_ODD = T('Only the extra days beyond full weeks matter. An ordinary year moves a date 1 day ahead; if 29 February lies in between, it moves 2 days.', 'পুরো সপ্তাহের বাইরের বাড়তি দিনই আসল। সাধারণ বছরে তারিখের বার 1 দিন এগোয়; মাঝে 29 ফেব্রুয়ারি পড়লে 2 দিন।');

/** Steps from (m1,d1) to (m2,d2) inside one year, as text parts. */
function inYear(y, a, b) {
  const [early, late] = ordinal(y, ...a) <= ordinal(y, ...b) ? [a, b] : [b, a];
  const gap = ordinal(y, ...late) - ordinal(y, ...early);
  if (early[0] === late[0]) return { gap, en: `${late[1]} − ${early[1]} = ${gap}`, bn: `${late[1]} − ${early[1]} = ${gap}` };
  const parts = [monthLen(y, early[0]) - early[1]];
  const en = [`${parts[0]} (rest of ${MONTHS[early[0] - 1].en})`];
  const bn = [`${parts[0]} (${MONTHS[early[0] - 1].bn} মাসের বাকি)`];
  for (let m = early[0] + 1; m < late[0]; m++) { en.push(`${monthLen(y, m)} (${MONTHS[m - 1].en})`); bn.push(`${monthLen(y, m)} (${MONTHS[m - 1].bn})`); }
  en.push(`${late[1]} (${MONTHS[late[0] - 1].en})`); bn.push(`${late[1]} (${MONTHS[late[0] - 1].bn})`);
  return { gap, en: `${en.join(' + ')} = ${gap}`, bn: `${bn.join(' + ')} = ${gap}` };
}

function dayFromDate(framing) {
  const y1 = ri(1996, 2040);
  let a; let b; let difficulty;
  const rd = (y, m) => ri(1, m === 2 ? 28 : monthLen(y, m));
  let y2 = y1;
  if (framing === 'same_month') {
    const m = ri(1, 12);
    const d1 = ri(1, 8); const d2 = ri(d1 + 8, monthLen(y1, m));
    [a, b] = pick([[[m, d1], [m, d2]], [[m, d1], [m, d2]], [[m, d2], [m, d1]]]);
    difficulty = 1;
  } else if (framing === 'same_year') {
    const [m1, m2] = sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 2);
    a = [m1, rd(y1, m1)]; b = [m2, rd(y1, m2)];
    difficulty = m2 > m1 ? 2 : 3;
  } else if (framing === 'other_year') {
    y2 = y1 + pick([-1, 1]) * ri(1, 6);
    const m = ri(1, 12);
    a = [m, rd(2001, m)]; b = a.slice();
    difficulty = 3;
  } else if (framing === 'other_both') {
    y2 = y1 + pick([-1, 1]) * ri(1, 3);
    const m = ri(1, 12);
    const m2 = pick([m - 1, m + 1, m + 2].filter((x) => x >= 1 && x <= 12));
    a = [m, rd(2001, m)]; b = [m2, rd(2001, m2)];
    difficulty = 4;
  } else { // long
    y2 = y1 + pick([-1, 1]) * ri(11, 45);
    const m = ri(1, 12);
    a = [m, rd(2001, m)]; b = a.slice();
    difficulty = 5;
  }
  const w1 = weekday(y1, ...a);
  const ans = weekday(y2, ...b);
  const t1 = dateT(y1, ...a);
  const t2 = dateT(y2, ...b);
  const [who] = sample([...NAMES_M, ...NAMES_F], 1);
  const ctx = pick([
    [T(`${t1.en} is a ${DAYS[w1].en}. What day of the week is ${t2.en}?`, `${t1.bn} ${DAYS[w1].bn}। ${t2.bn} কী বার?`)],
    [T(`If ${t1.en} is a ${DAYS[w1].en}, on which day of the week does ${t2.en} fall?`, `${t1.bn} যদি ${DAYS[w1].bn} হয়, তাহলে ${t2.bn} কী বার পড়বে?`)],
    [T(`${who.en} knows that ${t1.en} is a ${DAYS[w1].en}. Which day of the week will ${who.en} find for ${t2.en}?`, `${who.bn} জানে ${t1.bn} ${DAYS[w1].bn}। ${t2.bn} তারিখের জন্য ${who.bn} কোন বার পাবে?`)],
  ])[0];

  let steps; const hints = [];
  if (y1 === y2) {
    const g = inYear(y1, a, b);
    const fwd = ordinal(y1, ...b) > ordinal(y1, ...a);
    steps = [
      T(`Days between the two dates: ${g.en}.`, `দুই তারিখের মাঝের ব্যবধান: ${g.bn} দিন।`),
      T(`${WEEKS(g.gap).en}, so the odd days are ${g.gap % 7}.`, `${WEEKS(g.gap).bn}, তাই অতিরিক্ত দিন (odd days) ${g.gap % 7}।`),
      T(`${fwd ? 'Go forward' : 'The second date is earlier, so go back'} ${g.gap % 7} day(s) from ${DAYS[w1].en}: ${DAYS[ans].en}.`, `${fwd ? `${DAYS[w1].bn} থেকে ${g.gap % 7} দিন এগোও` : `দ্বিতীয় তারিখটি আগের, তাই ${DAYS[w1].bn} থেকে ${g.gap % 7} দিন পিছোও`}: ${DAYS[ans].bn}।`),
    ];
    hints.push([w1 - (fwd ? 1 : -1) * g.gap, ...WRONG_WAY]);
    hints.push([ans + pick([1, -1]), ...OFF_ONE]);
  } else {
    const [lo, hi] = [Math.min(y1, y2), Math.max(y1, y2)];
    const leaps = a[0] <= 2 ? leapYears(lo, hi - 1) : leapYears(lo + 1, hi);
    const shift = hi - lo + leaps.length;
    const dir = y2 > y1 ? 1 : -1;
    const mid = mod(w1 + dir * shift);
    const midDate = dateT(y2, ...a);
    const leapText = leaps.length ? leaps.join(', ') : '';
    steps = [
      T(`From ${t1.en} to ${midDate.en} there are ${hi - lo} year(s)${leaps.length ? ` with ${leaps.length} date(s) 29 February in between (${leapText})` : ' with no 29 February in between'}.`,
        `${t1.bn} থেকে ${midDate.bn}: ${hi - lo} বছর, ${leaps.length ? `মাঝে ${leaps.length}টি 29 ফেব্রুয়ারি (${leapText})` : 'মাঝে কোনো 29 ফেব্রুয়ারি নেই'}।`),
      T(`Odd days = ${hi - lo} + ${leaps.length} = ${shift}, which leaves ${shift % 7}. ${dir > 0 ? 'Go forward' : 'Go back'} from ${DAYS[w1].en}: ${midDate.en} is ${DAYS[mid].en}.`,
        `অতিরিক্ত দিন = ${hi - lo} + ${leaps.length} = ${shift}, ভাগশেষ ${shift % 7}। ${DAYS[w1].bn} থেকে ${dir > 0 ? 'এগোও' : 'পিছোও'}: ${midDate.bn} ${DAYS[mid].bn}।`),
    ];
    if (a[0] !== b[0] || a[1] !== b[1]) {
      const g = inYear(y2, a, b);
      const fwd = ordinal(y2, ...b) > ordinal(y2, ...a);
      steps.push(T(`Inside ${y2}: ${g.en} day(s); ${fwd ? 'move forward' : 'move back'} ${g.gap % 7} from ${DAYS[mid].en}: ${DAYS[ans].en}.`,
        `${y2} সালের ভিতরে: ${g.bn} দিন; ${DAYS[mid].bn} থেকে ${g.gap % 7} দিন ${fwd ? 'এগোও' : 'পিছোও'}: ${DAYS[ans].bn}।`));
    } else {
      steps.push(T(`So ${t2.en} is ${DAYS[ans].en}.`, `তাই ${t2.bn} ${DAYS[ans].bn}।`));
    }
    if (leaps.length) hints.push([ans - dir * leaps.length, 'The extra day of the leap years (29 February) was forgotten.', 'লিপ ইয়ারের বাড়তি দিন (29 ফেব্রুয়ারি) ভুলে যাওয়া হয়েছে।']);
    hints.push([w1 - dir * shift, ...WRONG_WAY]);
    hints.push([ans + pick([1, -1]), ...OFF_ONE]);
  }
  return build({
    topic: TOPIC, subtopic: 'day_from_date', pattern: 'day_from_date', tags: ['calendar', 'weekday'], difficulty,
    time: { 1: 40, 2: 50, 3: 60, 4: 80, 5: 90 }[difficulty], stem: ctx, ...dayOpts(ans, hints), steps, shortcut: SHORT_ODD,
  });
}

// ───────────────────────────── 3. date_to_day ─────────────────────────────
const SHORT_CODE = T('400 years have 0 odd days, 100 years have 5. Then add years + leap years, the months gone, and the date. 0 = Sunday, 1 = Monday, ..., 6 = Saturday.', '400 বছরে অতিরিক্ত দিন 0, 100 বছরে 5। তারপর বছর + লিপ ইয়ার, পার হওয়া মাস আর তারিখ যোগ করো। 0 = রবিবার, 1 = সোমবার, ..., 6 = শনিবার।');

function dateToDay(framing) {
  const [y, difficulty] = framing === 'recent' ? [ri(2001, 2045), 3] : framing === 'century' ? [ri(1901, 2000), 4] : [pick([ri(1601, 1900), ri(2101, 2400)]), 5];
  const m = ri(1, 12);
  const d = ri(1, monthLen(y, m));
  const ans = weekday(y, m, d);
  const t = dateT(y, m, d);
  const [p] = sample([...NAMES_M, ...NAMES_F], 1);
  const stem = pick([
    T(`What day of the week is ${t.en}?`, `${t.bn} কী বার?`),
    T(`On which day of the week does ${t.en} fall?`, `${t.bn} তারিখটি সপ্তাহের কোন দিনে পড়ে?`),
    T(`A document is dated ${t.en}. Which day of the week was that date?`, `একটি নথিতে তারিখ লেখা ${t.bn}। ওই তারিখটি কী বার?`),
    T(`${p.en} writes the date ${t.en} in a notebook. What is the day of the week on that date?`, `${p.bn} খাতায় ${t.bn} তারিখটি লিখল। ওই তারিখে কী বার?`),
  ]);
  const gone = y - 1;
  const rest = gone % 100;
  const hundreds = Math.floor((gone % 400) / 100);
  const yearOdd = mod(hundreds * 5 + rest + Math.floor(rest / 4));
  const days = ordinal(y, m, d);
  const total = yearOdd + days;
  const monthSum = days - d;
  const base = gone - rest - hundreds * 100;
  const leapNote = m > 2 ? (isLeap(y) ? T(' (February has 29 days)', ' (ফেব্রুয়ারি 29 দিনের)') : T(' (February has 28 days)', ' (ফেব্রুয়ারি 28 দিনের)')) : T('', '');
  const split = [[base, 0], [hundreds * 100, mod(hundreds * 5)]].filter(([v]) => v > 0);
  const parts = [...split.map(([v]) => v), rest].filter((v) => v > 0).join(' + ');
  const giveEn = split.length ? split.map(([v, o]) => `${v} years give ${o} odd days`).join(' and ') : 'No full block of 100 years is to be removed';
  const giveBn = split.length ? split.map(([v, o]) => `${v} বছরে অতিরিক্ত দিন ${o}`).join(', আর ') : '100 বছরের কোনো পুরো ভাগ আলাদা করার নেই';
  const steps = [
    T(`Completed years = ${gone}${parts === String(gone) ? '' : ` = ${parts}`}. ${giveEn}.`, `পূর্ণ বছর = ${gone}${parts === String(gone) ? '' : ` = ${parts}`}। ${giveBn}।`),
    T(`${rest} years have ${Math.floor(rest / 4)} leap years: ${rest} + ${Math.floor(rest / 4)} = ${rest + Math.floor(rest / 4)}. All years together leave ${yearOdd} odd days.`,
      `${rest} বছরে লিপ ইয়ার ${Math.floor(rest / 4)}টি: ${rest} + ${Math.floor(rest / 4)} = ${rest + Math.floor(rest / 4)}। সব বছর মিলিয়ে অতিরিক্ত দিন ${yearOdd}।`),
    T(`Days of ${y} up to the date: ${monthSum} (earlier months) + ${d} = ${days}${leapNote.en}.`, `${y} সালে ওই তারিখ পর্যন্ত দিন: আগের মাসগুলির ${monthSum} + ${d} = ${days}${leapNote.bn}।`),
    T(`${yearOdd} + ${days} = ${total}; remainder on dividing by 7 is ${total % 7}, which means ${DAYS[ans].en}.`, `${yearOdd} + ${days} = ${total}; 7 দিয়ে ভাগশেষ ${total % 7}, অর্থাৎ ${DAYS[ans].bn}।`),
  ];
  const hints = [];
  if (isLeap(y) && m > 2) hints.push([ans - 1, '29 February of this leap year was not counted.', 'এই লিপ ইয়ারের 29 ফেব্রুয়ারি গোনা হয়নি।']);
  if (isLeap(y) && m <= 2) hints.push([ans + 1, '29 February was added although the date comes before it.', 'তারিখটি আগের হওয়া সত্ত্বেও 29 ফেব্রুয়ারি যোগ করা হয়েছে।']);
  hints.push([ans + 1, ...OFF_ONE], [ans - 1, ...OFF_ONE]);
  return build({
    topic: TOPIC, subtopic: 'date_to_day', pattern: 'date_to_day', tags: ['calendar', 'weekday', 'odd_days'], difficulty,
    time: { 3: 75, 4: 90, 5: 90 }[difficulty], stem, ...dayOpts(ans, hints), steps, shortcut: SHORT_CODE,
  });
}

// ───────────────────────────── 4. leap_odd_days ─────────────────────────────
const LEAP_RULE = T('Leap year: divisible by 4. A century year (ending in 00) must be divisible by 400.', 'লিপ ইয়ার: 4 দিয়ে ভাগ যায়। শতাব্দীর বছর (শেষে 00) হলে 400 দিয়ে ভাগ যেতে হবে।');
const why = (y) => {
  if (y % 100 === 0) return T(`${y} ${isLeap(y) ? 'divides' : 'does not divide'} by 400`, `${y} 400 দিয়ে ভাগ ${isLeap(y) ? 'যায়' : 'যায় না'}`);
  return T(`${y} ${y % 4 === 0 ? 'divides' : 'does not divide'} by 4`, `${y} 4 দিয়ে ভাগ ${y % 4 === 0 ? 'যায়' : 'যায় না'}`);
};
const yearOpt = (y) => num(y);

function leapOddDays(framing) {
  const base = { topic: TOPIC, subtopic: 'leap_odd_days', pattern: 'leap_odd_days', tags: ['calendar', 'leap_year'] };
  if (framing === 'which') {
    const wantLeap = pick([true, false]);
    const centuries = [1700, 1800, 1900, 2100, 2200, 2300];
    const normal = () => ri(1801, 2199);
    const pool = [];
    while (pool.length < 40) pool.push(normal());
    const leaps = [...pool.filter((y) => isLeap(y) && y % 100), 1600, 2000, 2400];
    let correct; let wrong;
    if (wantLeap) {
      correct = pick(leaps);
      wrong = [pick(centuries), ...shuffle(pool.filter((y) => !isLeap(y))).slice(0, 2)];
    } else {
      correct = pick(centuries);
      wrong = shuffle([...new Set(leaps)]).slice(0, 3);
    }
    if (new Set([correct, ...wrong]).size !== 4) return null;
    const years = shuffle([correct, ...wrong]);
    const list = years.join(', ');
    const stem = wantLeap
      ? T(`Among the years ${list}, which one is a leap year?`, `${list} সালগুলির মধ্যে কোনটি লিপ ইয়ার (অধিবর্ষ)?`)
      : T(`Among the years ${list}, which one is NOT a leap year?`, `${list} সালগুলির মধ্যে কোনটি লিপ ইয়ার (অধিবর্ষ) নয়?`);
    return build({
      ...base, difficulty: wantLeap ? 1 : 2, time: 30, stem,
      correct: num(correct), wrong: wrong.map(yearOpt),
      steps: [
        LEAP_RULE,
        T(`Check each: ${years.map((y) => why(y).en).join('; ')}.`, `প্রতিটি যাচাই করো: ${years.map((y) => why(y).bn).join('; ')}।`),
        T(`So the answer is ${correct}.`, `তাই উত্তর ${correct}।`),
      ],
      shortcut: LEAP_RULE,
    });
  }
  if (framing === 'next' || framing === 'previous') {
    const next = framing === 'next';
    const y = pick([ri(1885, 1899), ri(2085, 2099), ri(1901, 2090), ri(1901, 2090)]) + (next ? 0 : 5);
    let ans = y + (next ? 1 : -1);
    while (!isLeap(ans)) ans += next ? 1 : -1;
    const stem = next ? T(`Which is the first leap year after ${y}?`, `${y} সালের পরে প্রথম লিপ ইয়ার কোনটি?`)
      : T(`Which was the last leap year before ${y}?`, `${y} সালের আগে শেষ লিপ ইয়ার কোনটি?`);
    let naive = y + (next ? 1 : -1);
    while (naive % 4) naive += next ? 1 : -1;
    const opts = valOpts(ans, yearOpt, [[naive, `${naive} is a century year that does not divide by 400, so it is not a leap year.`, `${naive} শতাব্দীর বছর, 400 দিয়ে ভাগ যায় না, তাই লিপ ইয়ার নয়।`]], [ans + 4, ans - 4, y + (next ? 4 : -4), ans + 2, ans - 2]);
    if (!opts) return null;
    return build({
      ...base, difficulty: 2, time: 30, stem, ...opts,
      steps: [
        LEAP_RULE,
        T(`Check the years ${next ? 'after' : 'before'} ${y} that divide by 4: the first one is ${naive}; ${why(naive).en}.`, `${y}-এর ${next ? 'পরের' : 'আগের'} 4 দিয়ে বিভাজ্য বছর দেখো: প্রথমটি ${naive}; ${why(naive).bn}।`),
        T(`The answer is ${ans}.`, `উত্তর ${ans}।`),
      ],
      shortcut: LEAP_RULE,
    });
  }
  if (framing === 'count') {
    const a = pick([ri(1880, 1899), ri(2080, 2099), ri(1901, 2040)]);
    const b = a + ri(15, 70);
    const list = leapYears(a, b);
    const all4 = Math.floor(b / 4) - Math.floor((a - 1) / 4);
    const stem = T(`How many leap years are there from ${a} to ${b}, counting both ${a} and ${b}?`, `${a} থেকে ${b} সাল পর্যন্ত (${a} ও ${b} দুটিই ধরে) কতগুলি লিপ ইয়ার আছে?`);
    const opts = valOpts(list.length, num, [[all4, 'A century year not divisible by 400 was counted.', '400 দিয়ে অবিভাজ্য শতাব্দীর বছরকেও গোনা হয়েছে।'], [list.length - 1, 'One end year was left out.', 'একটি প্রান্তের বছর বাদ পড়েছে।']], [list.length + 1, list.length + 2, list.length - 2], 1);
    if (!opts) return null;
    const cent = [];
    for (let y = Math.ceil(a / 100) * 100; y <= b; y += 100) if (!isLeap(y)) cent.push(y);
    return build({
      ...base, difficulty: 3, time: 60, stem, ...opts,
      steps: [
        T(`The first year divisible by 4 is ${Math.ceil(a / 4) * 4} and the last is ${Math.floor(b / 4) * 4}.`, `4 দিয়ে বিভাজ্য প্রথম বছর ${Math.ceil(a / 4) * 4} আর শেষ বছর ${Math.floor(b / 4) * 4}।`),
        T(`Such years: (${Math.floor(b / 4) * 4} − ${Math.ceil(a / 4) * 4}) ÷ 4 + 1 = ${all4}.`, `এমন বছর: (${Math.floor(b / 4) * 4} − ${Math.ceil(a / 4) * 4}) ÷ 4 + 1 = ${all4}টি।`),
        cent.length ? T(`Remove ${cent.join(', ')} (century, not divisible by 400): ${all4} − ${cent.length} = ${list.length}.`, `${cent.join(', ')} বাদ দাও (শতাব্দী, 400 দিয়ে ভাগ যায় না): ${all4} − ${cent.length} = ${list.length}।`)
          : T(`No century year has to be removed, so the answer is ${list.length}.`, `কোনো শতাব্দীর বছর বাদ দিতে হবে না, তাই উত্তর ${list.length}।`),
      ],
      shortcut: LEAP_RULE,
    });
  }
  if (framing === 'span_odd') {
    const y = ri(2001, 2040);
    const m1 = ri(1, 8); const m2 = ri(m1 + 1, Math.min(12, m1 + 6));
    const d1 = ri(1, 20); const d2 = ri(1, 28);
    const days = ordinal(y, m2, d2) - ordinal(y, m1, d1) + 1;
    const ans = days % 7;
    const g = inYear(y, [m1, d1], [m2, d2]);
    const stem = T(`How many odd days are there from ${d1} ${MONTHS[m1 - 1].en} ${y} to ${d2} ${MONTHS[m2 - 1].en} ${y}, counting both days?`,
      `${d1} ${MONTHS[m1 - 1].bn} ${y} থেকে ${d2} ${MONTHS[m2 - 1].bn} ${y} পর্যন্ত (দুটি দিনই ধরে) কতগুলি অতিরিক্ত দিন (odd days) আছে?`);
    const opts = valOpts(ans, num, [[mod(days - 1), 'Only one of the two end days was counted.', 'দুই প্রান্তের একটি দিন মাত্র গোনা হয়েছে।']], [mod(ans + 1), mod(ans + 2), mod(ans + 3), mod(ans - 2)]);
    if (!opts) return null;
    return build({
      ...base, difficulty: 3, time: 60, stem, ...opts,
      steps: [
        T(`Difference of the dates: ${g.en}.`, `দুই তারিখের ব্যবধান: ${g.bn}।`),
        T(`Counting both days adds 1: ${g.gap} + 1 = ${days}.`, `দুটি দিনই ধরলে 1 যোগ হবে: ${g.gap} + 1 = ${days}।`),
        T(`${WEEKS(days).en}, so there are ${ans} odd days.`, `${WEEKS(days).bn}, তাই অতিরিক্ত দিন ${ans}টি।`),
      ],
      shortcut: T('Odd days = remainder after dividing the number of days by 7.', 'অতিরিক্ত দিন = মোট দিনকে 7 দিয়ে ভাগ করলে যে ভাগশেষ থাকে।'),
    });
  }
  if (framing === 'years_odd') {
    const a = pick([ri(1897, 1899), ri(1901, 2040), ri(1901, 2040)]);
    const b = a + ri(3, 12);
    const n = b - a + 1;
    const l = leapYears(a, b).length;
    const ans = (n + l) % 7;
    const stem = T(`How many odd days are there in the whole years from ${a} to ${b}, counting both years completely?`, `${a} থেকে ${b} সাল পর্যন্ত (দুটি বছরই পুরো ধরে) মোট কতগুলি অতিরিক্ত দিন (odd days) হয়?`);
    const opts = valOpts(ans, num, [[n % 7, 'The extra day of each leap year was forgotten.', 'লিপ ইয়ারের বাড়তি দিন ভুলে যাওয়া হয়েছে।']], [mod(ans - 1), mod(ans + 1), mod(ans + 2), mod(ans + 3)]);
    if (!opts) return null;
    return build({
      ...base, difficulty: 4, time: 60, stem, ...opts,
      steps: [
        T(`Number of years = ${b} − ${a} + 1 = ${n}.`, `বছরের সংখ্যা = ${b} − ${a} + 1 = ${n}।`),
        T(`Leap years among them: ${l ? leapYears(a, b).join(', ') : 'none'} (${l}).`, `এর মধ্যে লিপ ইয়ার: ${l ? leapYears(a, b).join(', ') : 'একটিও নেই'} (${l}টি)।`),
        T(`Odd days = ${n} + ${l} = ${n + l}; remainder by 7 = ${ans}.`, `অতিরিক্ত দিন = ${n} + ${l} = ${n + l}; 7 দিয়ে ভাগশেষ = ${ans}।`),
      ],
      shortcut: T('An ordinary year has 1 odd day, a leap year has 2.', 'সাধারণ বছরে অতিরিক্ত দিন 1, লিপ ইয়ারে 2।'),
    });
  }
  // birthdays on 29 February
  const born = pick(leapYears(1872, 2072));
  const end = born + ri(21, 70);
  const list = leapYears(born + 1, end);
  const all4 = Math.floor(end / 4) - Math.floor(born / 4);
  const [p] = sample([...NAMES_M, ...NAMES_F], 1);
  const stem = T(`${p.en} was born on 29 February ${born}. After the day of birth, how many times does the date 29 February come up to the end of ${end}?`,
    `${genBn(p.bn)} জন্ম 29 ফেব্রুয়ারি ${born}। জন্মদিনের পর থেকে ${end} সালের শেষ পর্যন্ত 29 ফেব্রুয়ারি তারিখটি কতবার আসে?`);
  const opts = valOpts(list.length, num, [[all4, 'A century year without 29 February was counted.', '29 ফেব্রুয়ারি নেই এমন শতাব্দীর বছরকেও গোনা হয়েছে।'], [list.length + 1, 'The day of birth itself was also counted.', 'জন্মের দিনটিকেও গোনা হয়েছে।']], [list.length - 1, list.length + 2, list.length - 2, end - born], 0);
  if (!opts) return null;
  return build({
    ...base, difficulty: 4, time: 75, stem, ...opts,
    steps: [
      T(`29 February exists only in leap years. Look at the years after ${born} up to ${end}.`, `29 ফেব্রুয়ারি শুধু লিপ ইয়ারে থাকে। ${born}-এর পর থেকে ${end} পর্যন্ত বছরগুলি দেখো।`),
      T(`Leap years there: ${list.join(', ')}.`, `সেখানে লিপ ইয়ার: ${list.join(', ')}।`),
      T(`That is ${list.length} time(s).`, `অর্থাৎ ${list.length} বার।`),
    ],
    shortcut: LEAP_RULE,
  });
}

// ───────────────────────────── 5. same_calendar ─────────────────────────────
const SHORT_SAME = T('Between 1901 and 2099: a leap year repeats after 28 years. A year one more than a leap year repeats after 6 years; the other two ordinary years repeat after 11 years.', '1901 থেকে 2099-এর মধ্যে: লিপ ইয়ারের ক্যালেন্ডার 28 বছর পরে ফেরে। লিপ ইয়ারের ঠিক পরের বছরেরটি 6 বছর পরে, বাকি দুটি সাধারণ বছরেরটি 11 বছর পরে ফেরে।');

function sameSteps(a, b, nearest) {
  const [lo, hi] = [Math.min(a, b), Math.max(a, b)];
  const l = leapYears(lo, hi - 1).length;
  return [
    T(`Two years share a calendar when both start on the same day and both are ${isLeap(a) ? 'leap' : 'ordinary'} years like ${a}.`,
      `দুটি বছরের ক্যালেন্ডার এক হয় যখন দুটিই একই বারে শুরু হয় আর দুটিই ${a}-এর মতো ${isLeap(a) ? 'লিপ ইয়ার' : 'সাধারণ বছর'}।`),
    T(`Odd days from 1 January ${lo} to 1 January ${hi}: ${hi - lo} years + ${l} leap days = ${hi - lo + l} = ${(hi - lo + l) / 7} × 7, so the start day is the same.`,
      `1 জানুয়ারি ${lo} থেকে 1 জানুয়ারি ${hi}: ${hi - lo} বছর + ${l}টি লিপ দিন = ${hi - lo + l} = ${(hi - lo + l) / 7} × 7, তাই শুরুর বার একই।`),
    nearest
      ? T(`${b} is also ${isLeap(b) ? 'a leap year' : 'an ordinary year'}, and no nearer year on that side passes both tests. Answer: ${b}.`,
        `${b}-ও ${isLeap(b) ? 'লিপ ইয়ার' : 'সাধারণ বছর'}, আর ওই দিকে এর চেয়ে কাছের কোনো বছর দুটি শর্ত মানে না। উত্তর: ${b}।`)
      : T(`${b} is also ${isLeap(b) ? 'a leap year' : 'an ordinary year'}, so both tests are passed. Answer: ${b}.`,
        `${b}-ও ${isLeap(b) ? 'লিপ ইয়ার' : 'সাধারণ বছর'}, তাই দুটি শর্তই মেলে। উত্তর: ${b}।`),
  ];
}

function sameCal(framing) {
  const leapWanted = framing === 'next_leap';
  const back = framing === 'previous';
  let y = ri(1929, 2064);
  if (leapWanted) y = pick(leapYears(1904, 2068));
  else if (framing !== 'listed') while (isLeap(y)) y += 1;
  if (framing === 'listed' && pick([true, false])) while (isLeap(y)) y += 1;
  let ans = y + (back ? -1 : 1);
  while (!sameCalendar(y, ans)) ans += back ? -1 : 1;
  const [p] = sample([...NAMES_M, ...NAMES_F], 1);
  let stem; let opts; let difficulty;
  const startOnly = (cand) => weekday(y, 1, 1) === weekday(cand, 1, 1);
  if (framing === 'listed') {
    difficulty = 4;
    const match = [];
    for (let c = y - 40; c <= y + 40; c++) if (c !== y && c >= 1901 && c <= 2099 && sameCalendar(y, c)) match.push(c);
    ans = pick(match);
    stem = T(`Which of these years has exactly the same calendar as ${y}?`, `নিচের কোন সালের ক্যালেন্ডার হুবহু ${y} সালের মতো?`);
    const trapYears = [];
    for (let c = y - 30; c <= y + 30; c++) if (c !== y && !sameCalendar(y, c) && startOnly(c)) trapYears.push(c);
    const others = shuffle([ans - 1, ans + 1, ans + 2, ans - 2, ans + 4, ans - 4, y + 7, y + 4].filter((c) => !sameCalendar(y, c) && c !== y));
    opts = valOpts(ans, yearOpt, trapYears.length ? [[pick(trapYears), 'It starts on the same day, but one is a leap year and the other is not.', 'শুরুর বার একই, কিন্তু একটি লিপ ইয়ার, অন্যটি নয়।']] : [], others);
  } else {
    difficulty = leapWanted ? 4 : back ? 5 : 3;
    stem = back
      ? pick([
        T(`Which was the last year before ${y} that had the same calendar as ${y}?`, `${y} সালের আগে শেষ কোন সালের ক্যালেন্ডার ${y}-এর মতো ছিল?`),
        T(`Before ${y}, which year most recently had exactly the same calendar as ${y}?`, `${y}-এর আগে সবচেয়ে কাছের কোন সালে হুবহু ${y}-এর ক্যালেন্ডার ছিল?`),
      ])
      : pick([
        T(`Which is the first year after ${y} that has the same calendar as ${y}?`, `${y} সালের পরে প্রথম কোন সালের ক্যালেন্ডার ${y}-এর মতো হবে?`),
        T(`${p.en} has kept a wall calendar of ${y}. In which year after ${y} can it be used again for the first time?`, `${p.bn} ${y} সালের একটি দেওয়াল ক্যালেন্ডার রেখে দিয়েছে। ${y}-এর পরে প্রথম কোন সালে সেটি আবার ব্যবহার করা যাবে?`),
      ]);
    const s = back ? -1 : 1;
    let near = y + s;
    while (!startOnly(near)) near += s;
    const hints = [];
    if (near !== ans) hints.push([near, 'It starts on the same day, but one of the two is a leap year and the other is not.', 'শুরুর বার একই, কিন্তু দুটির একটি লিপ ইয়ার, অন্যটি নয়।']);
    const rule = [6, 11, 28, 5, 7, 12].map((g) => y + s * g).filter((c) => !sameCalendar(y, c));
    opts = valOpts(ans, yearOpt, hints, shuffle(rule));
  }
  if (!opts) return null;
  return build({
    topic: TOPIC, subtopic: 'same_calendar', pattern: 'same_calendar', tags: ['calendar', 'same_calendar'], difficulty,
    time: { 3: 60, 4: 75, 5: 90 }[difficulty], stem, ...opts, steps: sameSteps(y, ans, framing !== 'listed'), shortcut: SHORT_SAME,
  });
}

// ───────────────────────────── 6. month_weekdays ─────────────────────────────
const NTH = { 1: T('first', 'প্রথম'), 2: T('second', 'দ্বিতীয়'), 3: T('third', 'তৃতীয়'), 4: T('fourth', 'চতুর্থ'), 5: T('fifth', 'পঞ্চম') };
/** Dates of a month (length len, 1st = first) that fall on weekday w. */
const datesOf = (len, first, w) => { const out = []; for (let d = 1; d <= len; d++) if (mod(first + d - 1) === w) out.push(d); return out; };
const dayNo = (d) => T(ordEn(d), `${d} তারিখ`);
const SHORT_MONTH = T('Dates that differ by 7 fall on the same day. Find one date of that day, then add or subtract 7.', '7-এর ব্যবধানের তারিখগুলি একই বারে পড়ে। ওই বারের একটি তারিখ বের করে 7 যোগ বা বিয়োগ করো।');

function monthWeekdays(framing) {
  const base = { topic: TOPIC, subtopic: 'month_weekdays', pattern: 'month_weekdays', tags: ['calendar', 'month'], shortcut: SHORT_MONTH };
  if (framing === 'same_day') {
    const d = ri(1, 14);
    const w = ri(0, 6);
    const k = d + 14 <= 28 ? pick([2, 3]) : 2;
    const ans = d + 7 * k;
    if (ans > 28) return null;
    const stem = T(`The ${ordEn(d)} of a month is a ${DAYS[w].en}. Which of these dates of the same month is also a ${DAYS[w].en}?`,
      `একটি মাসের ${d} তারিখ ${DAYS[w].bn}। ওই মাসের নিচের কোন তারিখটিও ${DAYS[w].bn}?`);
    const opts = valOpts(ans, dayNo, [[ans + 1, ...OFF_ONE], [ans - 1, ...OFF_ONE]], shuffle([ans - 2, ans + 2, ans + 3, ans - 4]).filter((x) => mod(x - d) !== 0), 1);
    if (!opts) return null;
    return build({
      ...base, difficulty: 1, time: 30, stem, ...opts,
      steps: [
        T(`${DAYS[w].en} comes again every 7 days.`, `প্রতি 7 দিন পরে আবার ${DAYS[w].bn} আসে।`),
        T(`So the dates are ${datesOf(31, mod(w - d + 1), w).filter((x) => x <= ans).join(', ')}: the answer is ${ans}.`, `তাই তারিখগুলি ${datesOf(31, mod(w - d + 1), w).filter((x) => x <= ans).join(', ')}: উত্তর ${ans} তারিখ।`),
      ],
    });
  }
  if (framing === 'nth_date') {
    const first = ri(0, 6);
    const w = pick([0, 1, 2, 3, 4, 5, 6].filter((x) => x !== first));
    const n = pick([2, 3, 4]);
    const list = datesOf(28, first, w);
    const ans = list[n - 1];
    const stem = T(`The 1st of a month is a ${DAYS[first].en}. What is the date of the ${NTH[n].en} ${DAYS[w].en} of that month?`,
      `একটি মাসের 1 তারিখ ${DAYS[first].bn}। ওই মাসের ${NTH[n].bn} ${DAYS[w].bn} কত তারিখে?`);
    const opts = valOpts(ans, dayNo, [[ans + 7, 'That is one week later.', 'এটি এক সপ্তাহ পরের তারিখ।'], [ans - 1, ...OFF_ONE], [ans + 1, ...OFF_ONE]], [ans - 7, ans + 2], 1);
    if (!opts) return null;
    return build({
      ...base, difficulty: 2, time: 45, stem, ...opts,
      steps: [
        T(`Counting from ${DAYS[first].en} on the 1st, the first ${DAYS[w].en} is on the ${ordEn(list[0])}.`, `1 তারিখ ${DAYS[first].bn} থেকে গুনলে প্রথম ${DAYS[w].bn} পড়ে ${list[0]} তারিখে।`),
        T(`Add 7 again and again: ${list.slice(0, n).join(', ')}. The ${NTH[n].en} one is ${ans}.`, `বারবার 7 যোগ করো: ${list.slice(0, n).join(', ')}। ${NTH[n].bn}টি ${ans} তারিখে।`),
      ],
    });
  }
  if (framing === 'year_end') {
    const leap = pick([false, true]);
    const w = ri(0, 6);
    const reverse = pick([false, true]);
    const shift = leap ? 1 : 0;
    const ans = mod(w + (reverse ? -shift : shift));
    const kind = leap ? T('a leap year', 'একটি লিপ ইয়ারের') : T('an ordinary (non-leap) year', 'একটি সাধারণ বছরের (লিপ ইয়ার নয়)');
    const stem = reverse
      ? T(`31 December of ${kind.en} is a ${DAYS[w].en}. What day was 1 January of the same year?`, `${kind.bn} 31 ডিসেম্বর ${DAYS[w].bn}। ওই বছরের 1 জানুয়ারি কী বার ছিল?`)
      : T(`1 January of ${kind.en} is a ${DAYS[w].en}. What day is 31 December of the same year?`, `${kind.bn} 1 জানুয়ারি ${DAYS[w].bn}। ওই বছরের 31 ডিসেম্বর কী বার?`);
    return build({
      ...base, difficulty: leap ? 3 : 2, time: 45, stem,
      ...dayOpts(ans, [[w + (reverse ? -1 : 1) * (leap ? 2 : 1), 'That is the day of 1 January of the next year or 31 December of the last year.', 'এটি পরের বছরের 1 জানুয়ারি বা আগের বছরের 31 ডিসেম্বরের বার।']]),
      steps: [
        T(`From 1 January to 31 December is ${leap ? 365 : 364} days.`, `1 জানুয়ারি থেকে 31 ডিসেম্বর পর্যন্ত ব্যবধান ${leap ? 365 : 364} দিন।`),
        T(`${leap ? 365 : 364} leaves ${shift} on dividing by 7.`, `${leap ? 365 : 364}-কে 7 দিয়ে ভাগ করলে ভাগশেষ ${shift}।`),
        T(`So the answer is ${DAYS[ans].en}.`, `তাই উত্তর ${DAYS[ans].bn}।`),
      ],
    });
  }
  if (framing === 'count') {
    const len = pick([28, 29, 30, 31]);
    const first = ri(0, 6);
    const w = ri(0, 6);
    const list = datesOf(len, first, w);
    const ans = list.length;
    const stem = T(`A month has ${len} days and its 1st is a ${DAYS[first].en}. How many ${DAYS[w].en}s are there in that month?`,
      `একটি মাসে ${len} দিন, আর তার 1 তারিখ ${DAYS[first].bn}। ওই মাসে কতগুলি ${DAYS[w].bn} আছে?`);
    return build({
      ...base, difficulty: 3, time: 45, stem, correct: num(ans), wrong: [3, 4, 5, 6].filter((x) => x !== ans).map(num),
      steps: [
        T(`The first ${DAYS[w].en} is on the ${ordEn(list[0])}.`, `প্রথম ${DAYS[w].bn} পড়ে ${list[0]} তারিখে।`),
        T(`Adding 7 each time: ${list.join(', ')}.`, `প্রতিবার 7 যোগ করলে: ${list.join(', ')}।`),
        T(`That makes ${ans}.`, `মোট ${ans}টি।`),
      ],
    });
  }
  if (framing === 'nth_to_nth') {
    const first = ri(0, 6);
    const w1 = ri(0, 6);
    const w2 = pick([0, 1, 2, 3, 4, 5, 6].filter((x) => x !== w1));
    const n1 = pick([1, 2, 3]);
    const n2 = pick([3, 4].filter((x) => x !== n1));
    const d1 = datesOf(28, first, w1)[n1 - 1];
    const ans = datesOf(28, first, w2)[n2 - 1];
    const stem = T(`The ${NTH[n1].en} ${DAYS[w1].en} of a month is the ${ordEn(d1)}. What is the date of the ${NTH[n2].en} ${DAYS[w2].en} of the same month?`,
      `একটি মাসের ${NTH[n1].bn} ${DAYS[w1].bn} পড়ে ${d1} তারিখে। ওই মাসের ${NTH[n2].bn} ${DAYS[w2].bn} কত তারিখে?`);
    const opts = valOpts(ans, dayNo, [[ans + 7, 'That is one week later.', 'এটি এক সপ্তাহ পরের তারিখ।'], [ans - 7, 'That is one week earlier.', 'এটি এক সপ্তাহ আগের তারিখ।']], [ans + 1, ans - 1, ans + 2], 1);
    if (!opts) return null;
    return build({
      ...base, difficulty: 3, time: 60, stem, ...opts,
      steps: [
        T(`The first ${DAYS[w1].en} is ${d1} − ${7 * (n1 - 1)} = ${d1 - 7 * (n1 - 1)}, so the 1st of the month is a ${DAYS[first].en}.`, `প্রথম ${DAYS[w1].bn} ${d1} − ${7 * (n1 - 1)} = ${d1 - 7 * (n1 - 1)} তারিখে, তাই মাসের 1 তারিখ ${DAYS[first].bn}।`),
        T(`The first ${DAYS[w2].en} is on the ${ordEn(datesOf(28, first, w2)[0])}.`, `প্রথম ${DAYS[w2].bn} পড়ে ${datesOf(28, first, w2)[0]} তারিখে।`),
        T(`The ${NTH[n2].en} one is ${datesOf(28, first, w2)[0]} + ${7 * (n2 - 1)} = ${ans}.`, `${NTH[n2].bn}টি ${datesOf(28, first, w2)[0]} + ${7 * (n2 - 1)} = ${ans} তারিখে।`),
      ],
    });
  }
  if (framing === 'five') {
    const len = pick([29, 30, 31]);
    const k = len - 28;
    const first = ri(0, 6);
    const fives = [];
    for (let i = 0; i < k; i++) fives.push(mod(first + i));
    const askDate = pick([1, 1, ri(8, len)]);
    const ans = mod(first + askDate - 1);
    const en = fives.map((w) => `five ${DAYS[w].en}s`).join(k === 3 ? ', ' : ' and ').replace(/, (five \w+)$/, ' and $1');
    const bn = fives.map((w) => `পাঁচটি ${DAYS[w].bn}`).join(', ').replace(/, ([^,]+)$/, ' ও $1');
    const stem = T(`A month of ${len} days has ${en}. What day of the week is the ${ordEn(askDate)} of that month?`,
      `${len} দিনের একটি মাসে ${bn} আছে। ওই মাসের ${askDate} তারিখ কী বার?`);
    return build({
      ...base, difficulty: 4, time: 60, stem,
      ...dayOpts(ans, [[ans + k, 'The extra days were placed at the wrong start.', 'বাড়তি দিনগুলির শুরু ভুল ধরা হয়েছে।'], [ans - 1, ...OFF_ONE]]),
      steps: [
        T(`${len} days = 4 weeks + ${k} day(s). ${k === 1 ? 'Only the weekday of the 1st comes' : `Only the weekdays of the dates 1 to ${k} come`} five times.`, `${len} দিন = 4 সপ্তাহ + ${k} দিন। ${k === 1 ? 'শুধু 1 তারিখের বারটি পাঁচবার আসে' : `শুধু 1 থেকে ${k} তারিখের বারগুলি পাঁচবার আসে`}।`),
        T(`So the 1st of the month is ${DAYS[first].en}.`, `তাই মাসের 1 তারিখ ${DAYS[first].bn}।`),
        ...(askDate === 1 ? [] : [T(`The ${ordEn(askDate)} is ${askDate - 1} days later: ${DAYS[ans].en}.`, `${askDate} তারিখ তার ${askDate - 1} দিন পরে: ${DAYS[ans].bn}।`)]),
      ],
    });
  }
  // a real month: the last weekday, or the number of a weekday
  const y = ri(2001, 2045);
  const m = ri(1, 12);
  const w = ri(0, 6);
  const len = monthLen(y, m);
  const first = weekday(y, m, 1);
  const list = datesOf(len, first, w);
  const ans = list[list.length - 1];
  const stem = T(`What is the date of the last ${DAYS[w].en} of ${MONTHS[m - 1].en} ${y}?`, `${y} সালের ${MONTHS[m - 1].bn} মাসের শেষ ${DAYS[w].bn} কত তারিখে?`);
  const opts = valOpts(ans, dayNo, [[ans - 7, 'That is the one before the last.', 'এটি শেষেরটির আগেরটি।'], [ans - 1, ...OFF_ONE], [ans + 1 > len ? ans - 2 : ans + 1, ...OFF_ONE]], [ans - 2, ans - 3], 1);
  if (!opts) return null;
  return build({
    ...base, difficulty: 5, time: 90, stem, ...opts,
    steps: [
      T(`First find the day of 1 ${MONTHS[m - 1].en} ${y} with odd days: it is ${DAYS[first].en}.`, `অতিরিক্ত দিনের নিয়মে আগে 1 ${MONTHS[m - 1].bn} ${y}-এর বার বের করো: ${DAYS[first].bn}।`),
      T(`The first ${DAYS[w].en} is on the ${ordEn(list[0])}; the month has ${len} days.`, `প্রথম ${DAYS[w].bn} পড়ে ${list[0]} তারিখে; মাসে ${len} দিন।`),
      T(`Adding 7: ${list.join(', ')}. The last one is ${ans}.`, `7 যোগ করে পাই ${list.join(', ')}। শেষেরটি ${ans} তারিখে।`),
    ],
  });
}

// ───────────────────────────── 7. date_puzzle ─────────────────────────────
const SPEAKERS = [
  [T('her brother', 'তার ভাইয়ের'), T('Her mother', 'তার মায়ের'), NAMES_F],
  [T('his sister', 'তার বোনের'), T('His father', 'তার বাবার'), NAMES_M],
  [T('a friend', 'এক বন্ধুর'), T('A neighbour', 'এক প্রতিবেশীর'), NAMES_F],
  [T('his grandfather', 'তার দাদুর'), T('His cousin', 'তার এক তুতো ভাইয়ের'), NAMES_M],
];
const PRIME = new Set([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]);

/** A clue: test on the date plus its wording (without the speaker). */
function clueRange(kind, lo, hi, M) {
  if (kind === 'strict') return { ok: (d) => d > lo && d < hi, en: `after the ${ordEn(lo)} but before the ${ordEn(hi)} of ${M.en}`, bn: `${M.bn} মাসের ${lo} তারিখের পরে কিন্তু ${hi} তারিখের আগে`, list: [lo + 1, hi - 1] };
  if (kind === 'incl') return { ok: (d) => d >= lo && d <= hi, en: `on or after the ${ordEn(lo)} and on or before the ${ordEn(hi)} of ${M.en}`, bn: `${M.bn} মাসের ${lo} তারিখে বা তার পরে এবং ${hi} তারিখে বা তার আগে`, list: [lo, hi] };
  if (kind === 'after') return { ok: (d) => d > lo, en: `after the ${ordEn(lo)} of ${M.en}`, bn: `${M.bn} মাসের ${lo} তারিখের পরে`, list: [lo + 1, 31] };
  return { ok: (d) => d < hi, en: `before the ${ordEn(hi)} of ${M.en}`, bn: `${M.bn} মাসের ${hi} তারিখের আগে`, list: [1, hi - 1] };
}

function datePuzzle(framing) {
  const m = ri(1, 12);
  const M = MONTHS[m - 1];
  const len = m === 2 ? 28 : monthLen(2001, m);
  const month = Array.from({ length: len }, (_, i) => i + 1);
  const ans = ri(6, len - 6);
  const [rel, other, pool] = pick(SPEAKERS);
  const [p] = sample(pool, 1);
  const [q] = sample(NAMES_M.filter((x) => x.en !== p.en), 1);
  let clues; let difficulty; let lead = null; let first = null;

  if (framing === 'strict') {
    clues = [clueRange('strict', ans - ri(1, 3), ans + 1, M), clueRange('strict', ans - 1, ans + ri(2, 4), M)];
    if (pick([true, false])) clues.reverse();
    difficulty = 1;
  } else if (framing === 'incl') {
    clues = [clueRange('incl', ans - ri(1, 4), ans, M), pick([true, false]) ? clueRange('incl', ans, ans + ri(2, 4), M) : clueRange('strict', ans - 1, ans + ri(2, 4), M)];
    if (pick([true, false])) clues.reverse();
    difficulty = 2;
  } else if (framing === 'parity') {
    clues = [clueRange('strict', ans - ri(2, 3), ans + ri(2, 3), M)];
    const even = ans % 2 === 0;
    clues.push(pick([true, false])
      ? { ok: (d) => d % 2 === ans % 2, en: `an ${even ? 'even' : 'odd'}-numbered date of ${M.en}`, bn: `${M.bn} মাসের একটি ${even ? 'জোড়' : 'বিজোড়'} সংখ্যার তারিখ` }
      : { ok: (d) => PRIME.has(d) === PRIME.has(ans), en: `a date of ${M.en} that is ${PRIME.has(ans) ? '' : 'not '}a prime number`, bn: `${M.bn} মাসের এমন তারিখ যা মৌলিক সংখ্যা ${PRIME.has(ans) ? '' : 'নয়'}`.trim() });
    difficulty = 3;
  } else if (framing === 'three') {
    clues = [clueRange('after', ans - ri(2, 5), 0, M), clueRange('before', 0, ans + ri(2, 5), M)];
    const w = ri(2, 3);
    clues.push({ ok: (d) => d % w === ans % w, en: ans % w === 0 ? `a date of ${M.en} that is divisible by ${w}` : `a date of ${M.en} that is not divisible by ${w}`, bn: `${M.bn} মাসের এমন তারিখ যা ${w} দিয়ে ${ans % w === 0 ? 'ভাগ যায়' : 'ভাগ যায় না'}` });
    if (ans % w !== 0) clues[2].ok = (d) => d % w !== 0;
    difficulty = 3;
  } else { // weekday clue
    const firstDay = ri(0, 6);
    const w = mod(firstDay + ans - 1);
    first = firstDay;
    lead = T(`The 1st of ${M.en} that year was a ${DAYS[firstDay].en}.`, `সেই বছর 1 ${M.bn} ছিল ${DAYS[firstDay].bn}।`);
    const dayClue = { ok: (d) => mod(firstDay + d - 1) === w, en: `a ${DAYS[w].en} in ${M.en}`, bn: `${M.bn} মাসের কোনো এক ${DAYS[w].bn}` };
    if (framing === 'weekday') {
      clues = [dayClue, clueRange('strict', ans - ri(2, 4), ans + ri(2, 4), M)];
      difficulty = 4;
    } else {
      clues = [dayClue, clueRange('after', ans - ri(6, 10), 0, M), clueRange('before', 0, ans + ri(6, 10), M)];
      const even = ans % 2 === 0;
      clues.push({ ok: (d) => d % 2 === ans % 2, en: `an ${even ? 'even' : 'odd'}-numbered date of ${M.en}`, bn: `${M.bn} মাসের একটি ${even ? 'জোড়' : 'বিজোড়'} সংখ্যার তারিখ` });
      difficulty = 5;
    }
  }
  const fits = month.filter((d) => clues.every((c) => c.ok(d)));
  if (fits.length !== 1 || fits[0] !== ans) return null;
  // Every clue must be needed.
  if (clues.some((_, i) => month.filter((d) => clues.every((c, j) => j === i || c.ok(d))).length === 1)) return null;

  const says = clues.map((c, i) => {
    if (i === 0) return T(`${p.en} remembers that the birthday of ${rel.en} is ${c.en}.`, `${genBn(p.bn)} মনে আছে, ${rel.bn} জন্মদিন ${c.bn}।`);
    if (i === 1) return T(`${other.en} remembers that it is ${c.en}.`, `${other.bn} মনে আছে, সেটি ${c.bn}।`);
    if (i === 2) return T(`${q.en} remembers that it is ${c.en}.`, `${genBn(q.bn)} মনে আছে, সেটি ${c.bn}।`);
    return T(`It is also known that the birthday is ${c.en}.`, `আরও জানা আছে, জন্মদিনটি ${c.bn}।`);
  });
  const all = clues.length > 2 ? T('If all of this is correct', 'সব কথা ঠিক হলে') : T('If both are correct', 'দুজনের কথাই ঠিক হলে');
  const stem = T(
    `${lead ? `${lead.en} ` : ''}${says.map((s) => s.en).join(' ')} ${all.en}, on which date is the birthday?`,
    `${lead ? `${lead.bn} ` : ''}${says.map((s) => s.bn).join(' ')} ${all.bn}, জন্মদিনটি কোন তারিখে?`,
  );
  const only = (i) => month.filter((d) => clues[i].ok(d));
  const nearMiss = shuffle(month.filter((d) => d !== ans && Math.abs(d - ans) <= 8 && clues.some((c) => c.ok(d))));
  const opts = valOpts(ans, (d) => dm(m, d), nearMiss.slice(0, 2).map((d) => [d, 'This date fits only some of the statements.', 'এই তারিখটি সব কথার সঙ্গে মেলে না।']), shuffle([ans - 1, ans + 1, ans - 2, ans + 2, ans + 3, ans - 3, ans + 7]), 1);
  if (!opts) return null;
  const show = (i) => { const l = only(i); return l.length > 10 && l.every((v, k) => k < 2 || v - l[k - 1] === l[1] - l[0]) ? `${l[0]}, ${l[1]}, ..., ${l[l.length - 1]}` : l.join(', '); };
  const steps = [
    ...(lead ? [T(`With the 1st on ${DAYS[first].en}, work out which dates fall on the named day.`, `1 তারিখ ${DAYS[first].bn} ধরে বলা বারটি কোন কোন তারিখে পড়ে তা লেখো।`)] : []),
    T(`Dates allowed by each statement: ${clues.map((_, i) => `(${i + 1}) ${show(i)}`).join('; ')}.`, `প্রতিটি কথায় যে তারিখগুলি সম্ভব: ${clues.map((_, i) => `(${i + 1}) ${show(i)}`).join('; ')}।`),
    T(`Only one date is in every list: ${ans} ${M.en}.`, `সব তালিকায় আছে একটিই তারিখ: ${ans} ${M.bn}।`),
  ];
  return build({
    topic: TOPIC, subtopic: 'date_puzzle', pattern: 'date_puzzle', tags: ['calendar', 'puzzle'], difficulty,
    time: { 1: 30, 2: 45, 3: 60, 4: 75, 5: 90 }[difficulty], stem, ...opts, steps,
    shortcut: T('Write the possible dates for each statement and pick the common one. "After the 15th" does not include the 15th; "on or after" does.', 'প্রতিটি কথার সম্ভাব্য তারিখ লিখে সাধারণ তারিখটি নাও। "15 তারিখের পরে" বললে 15 ধরা হয় না; "15 তারিখে বা তার পরে" বললে ধরা হয়।'),
  });
}

// ───────────────────────────── export ─────────────────────────────
const GENERATORS = { daysLater, dayFromDate, dateToDay, leapOddDays, sameCal, monthWeekdays, datePuzzle };
const FRAMINGS = {
  daysLater: ['plain', 'shifted', 'parsu', 'nth_day', 'far', 'chain'],
  dayFromDate: ['same_month', 'same_year', 'other_year', 'other_both', 'long'],
  dateToDay: ['recent', 'century', 'old'],
  leapOddDays: ['which', 'next', 'previous', 'count', 'span_odd', 'years_odd', 'feb29'],
  sameCal: ['next', 'next_leap', 'previous', 'listed'],
  monthWeekdays: ['same_day', 'nth_date', 'year_end', 'count', 'nth_to_nth', 'five', 'last_real'],
  datePuzzle: ['strict', 'incl', 'parity', 'three', 'weekday', 'weekday_hard'],
};

/** A slot asks for one difficulty and takes its framings in turn. */
function slot(d, choices) {
  let turn = 0;
  return () => {
    const [name, framing] = choices[turn++ % choices.length];
    for (let i = 0; i < 300; i++) {
      const q = GENERATORS[name](framing);
      if (q && q.difficulty === d) return q;
    }
    return null;
  };
}
// Twenty slots: 3 of difficulty 1, 5 of 2, 6 of 3, 4 of 4, 2 of 5.
const SLOTS = [
  slot(1, [['daysLater', 'plain']]),
  slot(1, [['monthWeekdays', 'same_day'], ['dayFromDate', 'same_month'], ['dayFromDate', 'same_month']]),
  slot(1, [['datePuzzle', 'strict'], ['datePuzzle', 'strict'], ['leapOddDays', 'which']]),
  slot(2, [['daysLater', 'shifted'], ['daysLater', 'parsu']]),
  slot(2, [['leapOddDays', 'next'], ['leapOddDays', 'previous'], ['leapOddDays', 'which']]),
  slot(2, [['monthWeekdays', 'nth_date'], ['monthWeekdays', 'year_end'], ['monthWeekdays', 'nth_date']]),
  slot(2, [['datePuzzle', 'incl']]),
  slot(2, [['dayFromDate', 'same_year']]),
  slot(3, [['daysLater', 'nth_day'], ['daysLater', 'far']]),
  slot(3, [['dayFromDate', 'other_year'], ['dayFromDate', 'same_year']]),
  slot(3, [['dateToDay', 'recent']]),
  slot(3, [['leapOddDays', 'count'], ['leapOddDays', 'span_odd']]),
  slot(3, [['monthWeekdays', 'count'], ['monthWeekdays', 'nth_to_nth'], ['monthWeekdays', 'year_end'], ['datePuzzle', 'parity'], ['datePuzzle', 'three']]),
  slot(3, [['sameCal', 'next']]),
  slot(4, [['sameCal', 'next_leap'], ['sameCal', 'listed']]),
  slot(4, [['dateToDay', 'century'], ['dayFromDate', 'other_both']]),
  slot(4, [['monthWeekdays', 'five'], ['daysLater', 'chain'], ['daysLater', 'far']]),
  slot(4, [['leapOddDays', 'years_odd'], ['datePuzzle', 'weekday'], ['leapOddDays', 'feb29']]),
  slot(5, [['dayFromDate', 'long'], ['datePuzzle', 'weekday_hard'], ['sameCal', 'previous']]),
  slot(5, [['dateToDay', 'old'], ['monthWeekdays', 'last_real']]),
];

module.exports = {
  subject: 'reasoning',
  topics: [{ topic: TOPIC, weight: 1, gens: SLOTS }],
  GENERATORS,
  FRAMINGS,
  _internal: { weekday, isLeap, sameCalendar },
};
