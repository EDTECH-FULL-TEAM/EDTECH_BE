'use strict';

/**
 * Reasoning: Ranking & Order (WBP / KP Constable, WBPSC Clerkship).
 *
 * Five question types, one per pattern in db/patterns/reasoning/ranking_order.js:
 *   row_position        position from the other end, total = L + R − 1, same rank from
 *                       both ends, position after moving                              (d1-2)
 *   class_rank          rank from the top / bottom in a class, total students, and
 *                       total when some students failed or were absent                 (d1-3)
 *   persons_between     persons between two people counted from opposite ends (with
 *                       and without overlap); total from the number between            (d2-4)
 *   swap_positions      two people interchange places: total, new position, between    (d3-4)
 *   comparison_ranking  "A is taller than B but shorter than C ..." who is the tallest /
 *                       second tallest / in the middle / how many are taller than X    (d2-5)
 *
 * Every answer is computed by the solver functions below (exported for the tests):
 * the row types are solved by trying every possible row length, the comparison
 * type by trying every possible order of the people. A question whose answer is
 * not unique is rejected (null) and the runner retries.
 */

const { ri, pick, shuffle, sample, T, build, NAMES_M, NAMES_F, NAMES_ALL } = require('../common');

const TOPIC = 'ranking_order';
const MAX_N = 200;

// ───────────────────────────── language helpers ─────────────────────────────
function ordEn(n) {
  const s = n % 100;
  if (s >= 11 && s <= 13) return `${n}th`;
  return `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'}`;
}
const ORD_BN = { 1: 'ম', 2: 'য়', 3: 'য়', 4: 'র্থ', 5: 'ম', 6: 'ষ্ঠ', 7: 'ম', 8: 'ম', 9: 'ম', 10: 'ম' };
const ordBn = (n) => `${n}${ORD_BN[n] || 'তম'}`;
/** Bengali possessive of a name: রাহুল → রাহুলের, প্রিয়া → প্রিয়ার, বিশ্বজিৎ → বিশ্বজিতের. */
function genBn(s) {
  if (/ৎ$/.test(s)) return `${s.slice(0, -1)}তের`;
  if (/[ািীুূৃেৈোৌ]$/.test(s)) return `${s}র`;
  if (/^[A-Z]$/.test(s)) return `${s}-এর`;
  return `${s}ের`;
}
const WORD_EN = { 2: 'second', 3: 'third', 4: 'fourth' };
const WORD_BN = { 2: 'দ্বিতীয়', 3: 'তৃতীয়', 4: 'চতুর্থ' };
const COUNT_EN = { 4: 'Four', 5: 'Five', 6: 'Six' };
const COUNT_BN = { 4: 'চার', 5: 'পাঁচ', 6: 'ছয়' };

const fmtNum = (v) => T(String(v), String(v));
const fmtOrd = (v) => T(ordEn(v), ordBn(v));

/**
 * Options from values. hints = [[value, trapEn, trapBn]] (realistic mistakes) come
 * first, then `fill`. Values below `min` are skipped. Returns null if < 3 wrong.
 */
function mkOpts(ans, fmt, hints = [], fill = [], min = 1) {
  const seen = new Set([String(ans)]);
  const wrong = [];
  const add = (v, trap) => {
    if (v === null || v === undefined || wrong.length === 3) return;
    if (typeof v === 'number' && (!Number.isInteger(v) || v < min)) return;
    const s = String(v);
    if (seen.has(s)) return;
    seen.add(s);
    wrong.push(trap ? { ...fmt(v), trap } : fmt(v));
  };
  for (const [v, en, bn] of hints) add(v, en ? { en, bn } : null);
  for (const v of fill) add(v);
  if (wrong.length < 3) return null;
  return { correct: fmt(ans), wrong };
}
const near = (a) => [a + 1, a - 1, a + 2, a - 2, a + 3, a - 3, a + 4];

// ───────────────────────────── solvers (exported) ─────────────────────────────
/**
 * Row facts as constraints on positions counted from the left (1-based).
 * fact = { who, from: 'left' | 'right', k }.  Returns every row length N (1..MAX_N)
 * for which the facts fit, together with each person's left-position.
 */
function rowLayouts(facts, extra = () => true) {
  const out = [];
  for (let N = 1; N <= MAX_N; N++) {
    const pos = {};
    let ok = true;
    for (const f of facts) {
      if (f.k < 1 || f.k > N) { ok = false; break; }
      const p = f.from === 'left' ? f.k : N - f.k + 1;
      if (pos[f.who] !== undefined && pos[f.who] !== p) { ok = false; break; }
      pos[f.who] = p;
    }
    if (!ok) continue;
    const ps = Object.values(pos);
    if (new Set(ps).size !== ps.length) continue; // two people cannot share a place
    if (extra(N, pos)) out.push({ N, pos });
  }
  return out;
}
/** Position from the other end in a line of N. */
const otherEnd = (N, k) => N - k + 1;
/** Persons strictly between two left-positions. */
const between = (p, q) => Math.abs(p - q) - 1;

/** The unique value of f over all layouts, or null when none / several. */
function uniqueValue(layouts, f) {
  const vals = new Set(layouts.map(f));
  return vals.size === 1 ? [...vals][0] : null;
}

// ── comparison ranking ──
function permutations(arr) {
  if (arr.length <= 1) return [arr.slice()];
  const out = [];
  arr.forEach((x, i) => {
    for (const rest of permutations([...arr.slice(0, i), ...arr.slice(i + 1)])) out.push([x, ...rest]);
  });
  return out;
}
/** order = people from the top (tallest / oldest / highest marks) down. */
function satisfies(order, c) {
  const at = (x) => order.indexOf(x);
  switch (c.type) {
    case 'gt': return at(c.a) < at(c.b);
    case 'between': return at(c.hi) < at(c.a) && at(c.a) < at(c.lo);
    case 'top': return at(c.a) === 0;
    case 'bottom': return at(c.a) === order.length - 1;
    default: throw new Error(`unknown clue ${c.type}`);
  }
}
const consistentOrders = (people, clues) => permutations(people).filter((o) => clues.every((c) => satisfies(o, c)));

/** ask = { kind: 'top' | 'bottom' | 'kth_top' | 'kth_bottom' | 'middle' | 'count_above', k?, x? } */
function askAnswer(order, ask) {
  const n = order.length;
  switch (ask.kind) {
    case 'top': return order[0];
    case 'bottom': return order[n - 1];
    case 'kth_top': return order[ask.k - 1];
    case 'kth_bottom': return order[n - ask.k];
    case 'middle': return order[(n - 1) / 2];
    case 'count_above': return order.indexOf(ask.x);
    default: throw new Error(`unknown ask ${ask.kind}`);
  }
}
const answerOver = (orders, ask) => uniqueValue(orders, (o) => askAnswer(o, ask));

// ───────────────────────────── contexts ─────────────────────────────
const ROW_CTX = [
  { pool: NAMES_ALL, unitEn: 'students', unitBn: 'ছাত্রছাত্রী', rowEn: 'a row of students', rowBn: 'ছাত্রছাত্রীদের একটি সারিতে', rowN: (N) => T(`In a row of ${N} students`, `${N} জন ছাত্রছাত্রীর একটি সারিতে`) },
  { pool: NAMES_M, unitEn: 'boys', unitBn: 'ছেলে', rowEn: 'a row of boys', rowBn: 'ছেলেদের একটি সারিতে', rowN: (N) => T(`In a row of ${N} boys`, `${N} জন ছেলের একটি সারিতে`) },
  { pool: NAMES_F, unitEn: 'girls', unitBn: 'মেয়ে', rowEn: 'a row of girls', rowBn: 'মেয়েদের একটি সারিতে', rowN: (N) => T(`In a row of ${N} girls`, `${N} জন মেয়ের একটি সারিতে`) },
  { pool: NAMES_ALL, unitEn: 'persons', unitBn: 'জন', rowEn: 'a row of persons', rowBn: 'একটি সারিতে', rowN: (N) => T(`In a row of ${N} persons`, `${N} জনের একটি সারিতে`) },
];
// End names: [left-like end, right-like end]
const ENDS = {
  row: { left: T('the left end', 'বাঁ দিক'), right: T('the right end', 'ডান দিক') },
  queue: { left: T('the front', 'সামনে'), right: T('the back', 'পিছন') },
};
const at = (ends, side, k) => T(`${ordEn(k)} from ${ends[side].en}`, `${ends[side].bn} থেকে ${ordBn(k)}`);

const SHORT_ROW = T('Total = (position from one end) + (position from the other end) − 1.', 'মোট = (এক প্রান্ত থেকে স্থান) + (অন্য প্রান্ত থেকে স্থান) − 1।');

// ───────────────────────────── 1. row_position ─────────────────────────────
const ROW_FRAMINGS = ['other_end', 'other_end_queue', 'total', 'total_queue', 'same_both', 'move'];

function rowPosition(framing = pick(ROW_FRAMINGS)) {
  const queue = framing.endsWith('_queue');
  const kind = framing.replace('_queue', '');
  const ctx = pick(ROW_CTX);
  const [p] = sample(ctx.pool, 1);
  const ends = queue ? ENDS.queue : ENDS.row;
  const [s1, s2] = pick([['left', 'right'], ['right', 'left']]);
  let stem; let opts; let steps; let difficulty = 1; let ans;

  if (kind === 'other_end') {
    const N = ri(15, 60);
    const k = ri(3, N - 3);
    const lay = rowLayouts([{ who: 'P', from: s1, k }], (n) => n === N);
    ans = uniqueValue(lay, (l) => (s2 === 'left' ? l.pos.P : otherEnd(l.N, l.pos.P)));
    if (ans === null) return null;
    stem = queue
      ? T(`In a queue of ${N} people at a ticket counter, ${p.en} is ${at(ends, s1, k).en}. What is ${p.en}'s position from ${ends[s2].en}?`,
        `টিকিট কাউন্টারে ${N} জনের একটি লাইনে ${p.bn} ${at(ends, s1, k).bn} স্থানে আছে। ${ends[s2].bn} থেকে ${genBn(p.bn)} স্থান কততম?`)
      : T(`${ctx.rowN(N).en}, ${p.en} is ${at(ends, s1, k).en}. What is ${p.en}'s position from ${ends[s2].en}?`,
        `${ctx.rowN(N).bn} ${p.bn} ${at(ends, s1, k).bn} স্থানে আছে। ${ends[s2].bn} থেকে ${genBn(p.bn)} স্থান কততম?`);
    opts = mkOpts(ans, fmtOrd, [
      [N - k, 'Forgot to add 1: position from the other end = N − k + 1.', '1 যোগ করতে ভুলে গেছ: অন্য প্রান্ত থেকে স্থান = N − k + 1।'],
      [N - k + 2, 'Added 2 instead of 1.', '1-এর বদলে 2 যোগ করা হয়েছে।'],
      [k, `${k} is the position from ${ends[s1].en}, the end already given.`, `${k} হল ${ends[s1].bn} থেকে স্থান, যা প্রশ্নেই দেওয়া আছে।`],
    ], near(ans));
    steps = [
      T(`Persons before ${p.en} from ${ends[s1].en}: ${k - 1}. So the persons behind ${p.en} on the other side = ${N} − ${k} = ${N - k}.`,
        `${ends[s1].bn} থেকে ${genBn(p.bn)} আগে ${k - 1} জন। তাই অন্য দিকে ${genBn(p.bn)} পরে আছে ${N} − ${k} = ${N - k} জন।`),
      T(`Position from ${ends[s2].en} = ${N} − ${k} + 1 = ${ans}.`, `${ends[s2].bn} থেকে স্থান = ${N} − ${k} + 1 = ${ans}।`),
    ];
  } else if (kind === 'total') {
    const a = ri(3, 30);
    const b = ri(3, 30);
    const lay = rowLayouts([{ who: 'P', from: 'left', k: a }, { who: 'P', from: 'right', k: b }]);
    ans = uniqueValue(lay, (l) => l.N);
    if (ans === null) return null;
    const unitEn = queue ? 'people' : ctx.unitEn;
    stem = queue
      ? T(`In a queue at a ration shop, ${p.en} is ${at(ends, s1, s1 === 'left' ? a : b).en} and ${at(ends, s2, s2 === 'left' ? a : b).en}. How many people are there in the queue?`,
        `রেশন দোকানের একটি লাইনে ${p.bn} ${at(ends, s1, s1 === 'left' ? a : b).bn} এবং ${at(ends, s2, s2 === 'left' ? a : b).bn}। লাইনে মোট কতজন আছে?`)
      : T(`In ${ctx.rowEn}, ${p.en} is ${at(ends, s1, s1 === 'left' ? a : b).en} and ${at(ends, s2, s2 === 'left' ? a : b).en}. How many ${unitEn} are there in the row?`,
        `${ctx.rowBn} ${p.bn} ${at(ends, s1, s1 === 'left' ? a : b).bn} এবং ${at(ends, s2, s2 === 'left' ? a : b).bn}। সারিতে মোট কতজন${ctx.unitBn === 'জন' ? '' : ` ${ctx.unitBn}`} আছে?`);
    opts = mkOpts(ans, fmtNum, [
      [a + b, `${p.en} was counted twice: subtract 1.`, `${p.bn}কে দুবার গোনা হয়েছে: 1 বাদ দাও।`],
      [a + b - 2, 'Subtracted 2; only the one person counted twice is removed, so subtract 1.', '2 বাদ দেওয়া হয়েছে; দুবার গোনা হয়েছে শুধু একজনকে, তাই 1 বাদ দিতে হবে।'],
      [a + b + 1, 'Added 1 instead of subtracting it.', '1 বিয়োগের বদলে যোগ করা হয়েছে।'],
    ], near(ans));
    steps = [
      T(`Counting from one end reaches ${p.en} at ${a}; counting from the other end reaches ${p.en} at ${b}.`, `এক প্রান্ত থেকে গুনলে ${p.bn} ${a}-এ, অন্য প্রান্ত থেকে গুনলে ${b}-এ।`),
      T(`Adding them counts ${p.en} twice, so total = ${a} + ${b} − 1 = ${ans}.`, `যোগ করলে ${p.bn} দুবার গোনা হয়, তাই মোট = ${a} + ${b} − 1 = ${ans}।`),
    ];
  } else if (kind === 'same_both') {
    const k = ri(4, 30);
    const lay = rowLayouts([{ who: 'P', from: 'left', k }, { who: 'P', from: 'right', k }]);
    ans = uniqueValue(lay, (l) => l.N);
    if (ans === null) return null;
    stem = T(`In ${ctx.rowEn}, ${p.en} is ${ordEn(k)} from either end. How many ${ctx.unitEn} are there in the row?`,
      `${ctx.rowBn} ${p.bn} দুই প্রান্ত থেকেই ${ordBn(k)}। সারিতে মোট কতজন${ctx.unitBn === 'জন' ? '' : ` ${ctx.unitBn}`} আছে?`);
    opts = mkOpts(ans, fmtNum, [
      [2 * k, `${p.en} is counted in both halves: subtract 1.`, `${p.bn} দুই দিকের গোনাতেই আছে: 1 বাদ দাও।`],
      [2 * k + 1, 'Added 1 instead of subtracting it.', '1 বিয়োগের বদলে যোগ করা হয়েছে।'],
      [2 * k - 2, 'Subtracted 2 instead of 1.', '1-এর বদলে 2 বাদ দেওয়া হয়েছে।'],
    ], near(ans));
    steps = [
      T(`${p.en} has ${k - 1} persons on each side.`, `${genBn(p.bn)} দুই পাশে ${k - 1} জন করে আছে।`),
      T(`Total = ${k} + ${k} − 1 = ${ans} (or ${k - 1} + ${k - 1} + 1).`, `মোট = ${k} + ${k} − 1 = ${ans} (অথবা ${k - 1} + ${k - 1} + 1)।`),
    ];
  } else {
    difficulty = 2;
    const N = ri(20, 60);
    const k = ri(3, N - 12);
    const m = ri(2, 9);
    const newLeft = k + m;
    const lay = rowLayouts([{ who: 'P', from: 'left', k: newLeft }], (n) => n === N);
    ans = uniqueValue(lay, (l) => otherEnd(l.N, l.pos.P));
    if (ans === null) return null;
    stem = T(`${ctx.rowN(N).en}, ${p.en} is ${ordEn(k)} from the left end. If ${p.en} moves ${m} places towards the right, what will be ${p.en}'s position from the right end?`,
      `${ctx.rowN(N).bn} ${p.bn} বাঁ দিক থেকে ${ordBn(k)} স্থানে আছে। ${p.bn} যদি ডান দিকে ${m} স্থান সরে যায়, তাহলে ডান দিক থেকে ${genBn(p.bn)} স্থান কততম হবে?`);
    opts = mkOpts(ans, fmtOrd, [
      [otherEnd(N, k), `That is the position before moving; the ${m}-place move was ignored.`, `এটি সরে যাওয়ার আগের স্থান; ${m} স্থান সরাটা ধরা হয়নি।`],
      [otherEnd(N, k - m), `That moves ${p.en} to the left instead of the right.`, `এতে ${p.bn}কে ডানের বদলে বাঁ দিকে সরানো হয়েছে।`],
      [N - newLeft, 'Forgot the +1 in N − k + 1.', 'N − k + 1-এর +1 ভুলে গেছ।'],
    ], near(ans));
    steps = [
      T(`New position from the left = ${k} + ${m} = ${newLeft}.`, `বাঁ দিক থেকে নতুন স্থান = ${k} + ${m} = ${newLeft}।`),
      T(`Position from the right = ${N} − ${newLeft} + 1 = ${ans}.`, `ডান দিক থেকে স্থান = ${N} − ${newLeft} + 1 = ${ans}।`),
    ];
  }
  if (!opts) return null;
  return build({
    topic: TOPIC, subtopic: 'row_position', pattern: 'row_position', tags: ['ranking', 'row', framing],
    difficulty, time: difficulty === 1 ? 25 : 35, stem, ...opts, steps,
    shortcut: T('Total = L + R − 1. Position from the other end = Total − position + 1.', 'মোট = L + R − 1। অন্য প্রান্ত থেকে স্থান = মোট − স্থান + 1।'),
  });
}

// ───────────────────────────── 2. class_rank ─────────────────────────────
const CLASS_FRAMINGS = ['from_bottom', 'total', 'with_failed', 'with_failed'];
const RANK_ENDS = { left: T('the top', 'ওপর'), right: T('the bottom', 'নিচ') };

function classRank(framing = pick(CLASS_FRAMINGS)) {
  const [p] = sample(NAMES_ALL, 1);
  let stem; let opts; let steps; let difficulty = 1; let ans;
  if (framing === 'from_bottom') {
    const N = pick([30, 35, 40, 42, 45, 48, 50, 52, 55, 60, 64, 72, 80]);
    const k = ri(3, N - 3);
    const [s1, s2] = pick([['left', 'right'], ['right', 'left']]);
    const lay = rowLayouts([{ who: 'P', from: s1, k }], (n) => n === N);
    ans = uniqueValue(lay, (l) => (s2 === 'left' ? l.pos.P : otherEnd(l.N, l.pos.P)));
    if (ans === null) return null;
    stem = T(`In a class of ${N} students, ${p.en} ranks ${ordEn(k)} from ${RANK_ENDS[s1].en}. What is ${p.en}'s rank from ${RANK_ENDS[s2].en}?`,
      `${N} জন ছাত্রছাত্রীর একটি ক্লাসের মেধা তালিকায় ${p.bn} ${RANK_ENDS[s1].bn} থেকে ${ordBn(k)}। ${RANK_ENDS[s2].bn} থেকে ${genBn(p.bn)} স্থান কততম?`);
    opts = mkOpts(ans, fmtOrd, [
      [N - k, 'Forgot to add 1: rank from the other end = N − k + 1.', '1 যোগ করতে ভুলে গেছ: অন্য দিক থেকে স্থান = N − k + 1।'],
      [N - k + 2, 'Added 2 instead of 1.', '1-এর বদলে 2 যোগ করা হয়েছে।'],
      [k, `${k} is the rank from ${RANK_ENDS[s1].en}, already given.`, `${k} হল ${RANK_ENDS[s1].bn} থেকে স্থান, যা প্রশ্নেই আছে।`],
    ], near(ans));
    steps = [
      T(`A rank list is a row standing on its end: top = one end, bottom = the other.`, 'মেধা তালিকা হল খাড়া করে রাখা একটি সারি: ওপর এক প্রান্ত, নিচ অন্য প্রান্ত।'),
      T(`Rank from ${RANK_ENDS[s2].en} = ${N} − ${k} + 1 = ${ans}.`, `${RANK_ENDS[s2].bn} থেকে স্থান = ${N} − ${k} + 1 = ${ans}।`),
    ];
  } else if (framing === 'total') {
    const a = ri(3, 40);
    const b = ri(3, 40);
    const lay = rowLayouts([{ who: 'P', from: 'left', k: a }, { who: 'P', from: 'right', k: b }]);
    ans = uniqueValue(lay, (l) => l.N);
    if (ans === null) return null;
    stem = T(`In a class, ${p.en} ranks ${ordEn(a)} from the top and ${ordEn(b)} from the bottom. How many students are there in the class?`,
      `একটি ক্লাসের মেধা তালিকায় ${p.bn} ওপর থেকে ${ordBn(a)} এবং নিচ থেকে ${ordBn(b)}। ক্লাসে মোট কতজন ছাত্রছাত্রী আছে?`);
    opts = mkOpts(ans, fmtNum, [
      [a + b, `${p.en} was counted twice: subtract 1.`, `${p.bn} দুবার গোনা হয়েছে: 1 বাদ দাও।`],
      [a + b - 2, 'Subtracted 2 instead of 1.', '1-এর বদলে 2 বাদ দেওয়া হয়েছে।'],
      [a + b + 1, 'Added 1 instead of subtracting it.', '1 বিয়োগের বদলে যোগ করা হয়েছে।'],
    ], near(ans));
    steps = [
      T(`From the top, ${p.en} is at ${a}; from the bottom, at ${b}. ${p.en} is in both counts.`, `ওপর থেকে ${p.bn} ${a}-এ, নিচ থেকে ${b}-এ। দুটি গোনাতেই ${p.bn} আছে।`),
      T(`Students = ${a} + ${b} − 1 = ${ans}.`, `ছাত্রছাত্রী = ${a} + ${b} − 1 = ${ans}।`),
    ];
  } else {
    difficulty = 3;
    const a = ri(5, 30);
    const b = ri(5, 30);
    const f = ri(2, 9);
    const abs = ri(1, 6);
    if (f === abs) return null;
    const lay = rowLayouts([{ who: 'P', from: 'left', k: a }, { who: 'P', from: 'right', k: b }]);
    const passed = uniqueValue(lay, (l) => l.N);
    if (passed === null) return null;
    ans = passed + f + abs;
    stem = T(`In a class, ${p.en} ranks ${ordEn(a)} from the top and ${ordEn(b)} from the bottom among the students who passed. ${f} students failed and ${abs} ${abs === 1 ? 'student was' : 'students were'} absent from the examination. How many students are there in the class?`,
      `একটি ক্লাসে পাস করা ছাত্রছাত্রীদের মধ্যে ${p.bn} ওপর থেকে ${ordBn(a)} এবং নিচ থেকে ${ordBn(b)}। ${f} জন ফেল করেছে এবং ${abs} জন পরীক্ষায় অনুপস্থিত ছিল। ক্লাসে মোট কতজন ছাত্রছাত্রী আছে?`);
    opts = mkOpts(ans, fmtNum, [
      [passed + f, `Only the students who passed and failed were added; the ${abs} absent student${abs === 1 ? ' is' : 's are'} also in the class.`, `শুধু পাস ও ফেল করা ছাত্রছাত্রী যোগ করা হয়েছে; অনুপস্থিত ${abs} জনও ক্লাসের ছাত্রছাত্রী।`],
      [passed, `${passed} is only the number who passed.`, `${passed} হল শুধু পাস করা ছাত্রছাত্রীর সংখ্যা।`],
      [a + b + f + abs, `${p.en} was counted twice in ${a} + ${b}: subtract 1.`, `${a} + ${b}-এ ${p.bn} দুবার গোনা হয়েছে: 1 বাদ দাও।`],
      [passed + abs, 'The failed students were left out.', 'ফেল করা ছাত্রছাত্রীদের বাদ দেওয়া হয়েছে।'],
    ], near(ans));
    steps = [
      T(`The ranks are only among those who passed: passed = ${a} + ${b} − 1 = ${passed}.`, `স্থানগুলি শুধু পাস করাদের মধ্যে: পাস করেছে = ${a} + ${b} − 1 = ${passed} জন।`),
      T(`Add those who failed and those who were absent: ${passed} + ${f} + ${abs} = ${ans}.`, `ফেল করা ও অনুপস্থিতদের যোগ করো: ${passed} + ${f} + ${abs} = ${ans}।`),
    ];
  }
  if (!opts) return null;
  return build({
    topic: TOPIC, subtopic: 'class_rank', pattern: 'class_rank', tags: ['ranking', 'class_rank', framing],
    difficulty, time: difficulty === 1 ? 25 : 45, stem, ...opts, steps,
    shortcut: T('Rank from top + rank from bottom − 1 = students ranked. Then add those failed / absent.', 'ওপর থেকে স্থান + নিচ থেকে স্থান − 1 = যাদের স্থান আছে। তারপর ফেল / অনুপস্থিতদের যোগ করো।'),
  });
}

// ───────────────────────────── 3. persons_between ─────────────────────────────
const BETWEEN_FRAMINGS = ['no_overlap', 'no_overlap', 'overlap', 'total_from_between', 'total_from_between'];

function personsBetween(framing = pick(BETWEEN_FRAMINGS)) {
  const ctx = pick(ROW_CTX);
  const [A, B] = sample(ctx.pool, 2);
  const unitBn = ctx.unitBn === 'জন' ? '' : ` ${ctx.unitBn}`;
  let stem; let opts; let steps; let difficulty = 2; let ans;
  if (framing === 'no_overlap' || framing === 'overlap') {
    const N = ri(20, 70);
    const L = ri(3, N - 8);
    const R = framing === 'no_overlap' ? ri(3, Math.max(3, N - L - 3)) : ri(Math.min(N - 2, N - L + 4), N - 2);
    const bLeft = otherEnd(N, R);
    if (framing === 'no_overlap' && bLeft - L < 3) return null;
    if (framing === 'overlap' && L - bLeft < 3) return null;
    difficulty = framing === 'overlap' ? 3 : 2;
    const lay = rowLayouts([{ who: 'A', from: 'left', k: L }, { who: 'B', from: 'right', k: R }], (n) => n === N);
    ans = uniqueValue(lay, (l) => between(l.pos.A, l.pos.B));
    if (ans === null) return null;
    stem = T(`${ctx.rowN(N).en}, ${A.en} is ${ordEn(L)} from the left end and ${B.en} is ${ordEn(R)} from the right end. How many ${ctx.unitEn} are there between ${A.en} and ${B.en}?`,
      `${ctx.rowN(N).bn} ${A.bn} বাঁ দিক থেকে ${ordBn(L)} এবং ${B.bn} ডান দিক থেকে ${ordBn(R)}। ${A.bn} ও ${genBn(B.bn)} মাঝে কতজন${unitBn} আছে?`);
    const hints = framing === 'no_overlap'
      ? [
        [ans + 1, `Counted one of ${A.en} and ${B.en} as well.`, `${A.bn} ও ${B.bn}, এই দুজনের একজনকেও গোনা হয়েছে।`],
        [ans + 2, `Counted both ${A.en} and ${B.en}; they are not "between".`, `${A.bn} ও ${B.bn} দুজনকেই গোনা হয়েছে; তারা "মাঝে" নয়।`],
        [ans - 1, 'Subtracted one too many.', 'একজন বেশি বাদ দেওয়া হয়েছে।'],
      ]
      : [
        [L + R - N, `${L} + ${R} − ${N} counts ${A.en} and ${B.en} too.`, `${L} + ${R} − ${N}-এ ${A.bn} ও ${B.bn} দুজনকেও গোনা হয়েছে।`],
        [ans + 1, 'Counted one of the two persons as well.', 'দুজনের একজনকেও গোনা হয়েছে।'],
      ];
    opts = mkOpts(ans, fmtNum, hints, near(ans), 0);
    steps = [
      T(`Write both positions from the left: ${A.en} = ${L}; ${B.en} = ${N} − ${R} + 1 = ${bLeft}.`, `দুজনের স্থানই বাঁ দিক থেকে লেখো: ${A.bn} = ${L}; ${B.bn} = ${N} − ${R} + 1 = ${bLeft}।`),
      framing === 'no_overlap'
        ? T(`${B.en} is to the right of ${A.en}. Persons between = ${bLeft} − ${L} − 1 = ${ans}.`, `${B.bn} আছে ${genBn(A.bn)} ডান দিকে। মাঝে আছে ${bLeft} − ${L} − 1 = ${ans} জন।`)
        : T(`${B.en} is to the LEFT of ${A.en} (the counts cross). Persons between = ${L} − ${bLeft} − 1 = ${ans}.`, `${B.bn} আছে ${genBn(A.bn)} বাঁ দিকে (দুটি গোনা একে অন্যকে পেরিয়ে গেছে)। মাঝে আছে ${L} − ${bLeft} − 1 = ${ans} জন।`),
      T(framing === 'no_overlap' ? `Shortcut: ${N} − (${L} + ${R}) = ${ans}.` : `Shortcut: (${L} + ${R}) − ${N} − 2 = ${ans}.`,
        framing === 'no_overlap' ? `সংক্ষেপে: ${N} − (${L} + ${R}) = ${ans}।` : `সংক্ষেপে: (${L} + ${R}) − ${N} − 2 = ${ans}।`),
    ];
  } else {
    // total from the number between, with the order of the two given (otherwise two answers are possible)
    const aLeftOfB = pick([true, true, false]);
    difficulty = 4;
    const L = ri(4, 25);
    const R = ri(4, 25);
    const k = aLeftOfB ? ri(2, 20) : ri(1, Math.min(L, R) - 3); // crossed: keep both people off the row ends
    if (k < 1) return null;
    const lay = rowLayouts([{ who: 'A', from: 'left', k: L }, { who: 'B', from: 'right', k: R }],
      (n, pos) => between(pos.A, pos.B) === k && (aLeftOfB ? pos.A < pos.B : pos.B < pos.A));
    ans = uniqueValue(lay, (l) => l.N);
    if (ans === null) return null;
    // the other arrangement (if any) is the classic trap
    const other = uniqueValue(rowLayouts([{ who: 'A', from: 'left', k: L }, { who: 'B', from: 'right', k: R }],
      (n, pos) => between(pos.A, pos.B) === k && (aLeftOfB ? pos.B < pos.A : pos.A < pos.B)), (l) => l.N);
    const side = aLeftOfB ? T('left', 'বাঁ') : T('right', 'ডান');
    stem = T(`In ${ctx.rowEn}, ${A.en} is ${ordEn(L)} from the left end and ${B.en} is ${ordEn(R)} from the right end. ${A.en} is to the ${side.en} of ${B.en}, and there ${k === 1 ? 'is 1 person' : `are ${k} persons`} between them. How many ${ctx.unitEn} are there in the row?`,
      `${ctx.rowBn} ${A.bn} বাঁ দিক থেকে ${ordBn(L)} এবং ${B.bn} ডান দিক থেকে ${ordBn(R)}। ${A.bn} আছে ${genBn(B.bn)} ${side.bn} দিকে, আর এদের দুজনের মাঝে ${k} জন আছে। সারিতে মোট কতজন${unitBn} আছে?`);
    opts = mkOpts(ans, fmtNum, [
      [other, aLeftOfB ? `That is the answer if ${B.en} were to the left of ${A.en} (the counts crossing).` : `That is the answer if ${A.en} were to the left of ${B.en}.`,
        aLeftOfB ? `${B.bn} ${genBn(A.bn)} বাঁ দিকে থাকলে (দুটি গোনা পেরিয়ে গেলে) এই উত্তর হত।` : `${A.bn} ${genBn(B.bn)} বাঁ দিকে থাকলে এই উত্তর হত।`],
      [ans - 1, 'Subtracted 1 as in L + R − 1; but here no one is counted twice.', 'L + R − 1-এর মতো 1 বাদ দেওয়া হয়েছে; কিন্তু এখানে কেউ দুবার গোনা হয়নি।'],
      [ans + 1, 'Added one extra person.', 'একজন বেশি যোগ করা হয়েছে।'],
      [ans + 2, 'Counted the two persons again.', 'দুজনকে আবার গোনা হয়েছে।'],
    ], near(ans));
    steps = aLeftOfB
      ? [
        T(`From the left: ${L} persons up to ${A.en}, then ${k} between, then ${B.en} and everyone to the right of ${B.en}: ${R}.`, `বাঁ দিক থেকে: ${A.bn} পর্যন্ত ${L} জন, তারপর মাঝে ${k} জন, তারপর ${B.bn} ও তার ডান দিকের সবাই মিলে ${R} জন।`),
        T(`No one is counted twice, so total = ${L} + ${k} + ${R} = ${ans}.`, `কেউ দুবার গোনা হয়নি, তাই মোট = ${L} + ${k} + ${R} = ${ans}।`),
      ]
      : [
        T(`${B.en} is to the left of ${A.en}, so the two counts overlap. ${A.en} is at ${L} from the left, so ${B.en} is at ${L} − ${k} − 1 = ${L - k - 1} from the left.`, `${B.bn} আছে ${genBn(A.bn)} বাঁ দিকে, তাই দুটি গোনা একে অন্যের ওপর পড়ে। ${A.bn} বাঁ দিক থেকে ${L}, তাই ${B.bn} বাঁ দিক থেকে ${L} − ${k} − 1 = ${L - k - 1}।`),
        T(`${B.en} is ${ordEn(L - k - 1)} from the left and ${ordEn(R)} from the right, so total = ${L - k - 1} + ${R} − 1 = ${ans}.`, `${B.bn} বাঁ দিক থেকে ${ordBn(L - k - 1)} এবং ডান দিক থেকে ${ordBn(R)}, তাই মোট = ${L - k - 1} + ${R} − 1 = ${ans}।`),
      ];
  }
  if (!opts) return null;
  return build({
    topic: TOPIC, subtopic: 'persons_between', pattern: 'persons_between', tags: ['ranking', 'between', framing],
    difficulty, time: difficulty === 2 ? 40 : difficulty === 3 ? 50 : 60, stem, ...opts, steps,
    shortcut: T('Convert both positions to "from the left", then between = difference − 1. No overlap: between = N − (L + R).', 'দুজনের স্থানই "বাঁ দিক থেকে" করে নাও, তারপর মাঝে = পার্থক্য − 1। পেরিয়ে না গেলে: মাঝে = N − (L + R)।'),
  });
}

// ───────────────────────────── 4. swap_positions ─────────────────────────────
const SWAP_FRAMINGS = ['total', 'total', 'b_new_from_right', 'between'];

function swapPositions(framing = pick(SWAP_FRAMINGS)) {
  const ctx = pick(ROW_CTX);
  const [A, B] = sample(ctx.pool, 2);
  const unitBn = ctx.unitBn === 'জন' ? '' : ` ${ctx.unitBn}`;
  const La = ri(3, 25);
  const Rb = ri(3, 25);
  const X = ri(3, 35); // A's new position from the left = B's old position from the left
  if (Math.abs(X - La) < 2) return null;
  // Every row length where B's old place is X from the left (that is where A lands after the swap).
  const lay = rowLayouts([{ who: 'A', from: 'left', k: La }, { who: 'B', from: 'right', k: Rb }], (n, pos) => pos.B === X);
  const N = uniqueValue(lay, (l) => l.N);
  if (N === null) return null;
  let ans; let opts; let q; let steps; let difficulty = 3;
  const intro = T(`In ${ctx.rowEn}, ${A.en} is ${ordEn(La)} from the left end and ${B.en} is ${ordEn(Rb)} from the right end. They interchange their positions, and now ${A.en} is ${ordEn(X)} from the left end.`,
    `${ctx.rowBn} ${A.bn} বাঁ দিক থেকে ${ordBn(La)} এবং ${B.bn} ডান দিক থেকে ${ordBn(Rb)}। দুজনে জায়গা বদল করার পর ${A.bn} এখন বাঁ দিক থেকে ${ordBn(X)}।`);
  const s1 = T(`After the swap ${A.en} stands where ${B.en} stood, so ${B.en}'s old place is ${ordEn(X)} from the left and ${ordEn(Rb)} from the right.`,
    `জায়গা বদলের পর ${A.bn} দাঁড়িয়েছে ${genBn(B.bn)} পুরোনো জায়গায়, তাই সেই জায়গাটি বাঁ দিক থেকে ${ordBn(X)} এবং ডান দিক থেকে ${ordBn(Rb)}।`);
  const s2 = T(`Total = ${X} + ${Rb} − 1 = ${N}.`, `মোট = ${X} + ${Rb} − 1 = ${N}।`);
  if (framing === 'total') {
    ans = N;
    q = T(`How many ${ctx.unitEn} are there in the row?`, `সারিতে মোট কতজন${unitBn} আছে?`);
    opts = mkOpts(ans, fmtNum, [
      [La + Rb - 1, `${La} is ${A.en}'s OLD position; use the new one (${X}), which is where ${B.en} stood.`, `${La} হল ${genBn(A.bn)} পুরোনো স্থান; নতুন স্থান (${X}) নাও, যেখানে ${B.bn} ছিল।`],
      [X + Rb, `${B.en}'s old place was counted twice: subtract 1.`, `${genBn(B.bn)} পুরোনো জায়গা দুবার গোনা হয়েছে: 1 বাদ দাও।`],
      [X + Rb - 2, 'Subtracted 2 instead of 1.', '1-এর বদলে 2 বাদ দেওয়া হয়েছে।'],
    ], near(ans));
    steps = [s1, s2];
  } else if (framing === 'b_new_from_right') {
    difficulty = 4;
    ans = uniqueValue(lay, (l) => otherEnd(l.N, l.pos.A)); // B now stands at A's old place
    q = T(`What is ${B.en}'s new position from the right end?`, `ডান দিক থেকে ${genBn(B.bn)} নতুন স্থান কততম?`);
    opts = mkOpts(ans, fmtOrd, [
      [La, `${La} is ${B.en}'s new position from the LEFT.`, `${La} হল বাঁ দিক থেকে ${genBn(B.bn)} নতুন স্থান।`],
      [Rb, `${Rb} was ${B.en}'s old position from the right.`, `${Rb} ছিল ডান দিক থেকে ${genBn(B.bn)} পুরোনো স্থান।`],
      [N - La, 'Forgot the +1 in N − k + 1.', 'N − k + 1-এর +1 ভুলে গেছ।'],
    ], near(ans));
    steps = [s1, s2, T(`${B.en} now stands at ${A.en}'s old place, ${ordEn(La)} from the left, so from the right: ${N} − ${La} + 1 = ${ans}.`,
      `${B.bn} এখন ${genBn(A.bn)} পুরোনো জায়গায়, বাঁ দিক থেকে ${ordBn(La)}; তাই ডান দিক থেকে: ${N} − ${La} + 1 = ${ans}।`)];
  } else {
    difficulty = 4;
    ans = uniqueValue(lay, (l) => between(l.pos.A, l.pos.B));
    q = T(`How many ${ctx.unitEn} are there between ${A.en} and ${B.en}?`, `${A.bn} ও ${genBn(B.bn)} মাঝে কতজন${unitBn} আছে?`);
    opts = mkOpts(ans, fmtNum, [
      [Math.abs(X - La), `Counted one of ${A.en} and ${B.en} as well.`, `${A.bn} ও ${B.bn}, এই দুজনের একজনকেও গোনা হয়েছে।`],
      [Math.abs(X - La) + 1, 'Counted both of them; they are not "between".', 'দুজনকেই গোনা হয়েছে; তারা "মাঝে" নয়।'],
      [N - La - Rb, `${N} − ${La} − ${Rb} uses ${B.en}'s count from the right without checking where ${B.en} stands.`, `${N} − ${La} − ${Rb}-এ ${genBn(B.bn)} আসল জায়গা না দেখেই সূত্র বসানো হয়েছে।`],
    ], near(ans), 0);
    steps = [
      s1,
      T(`The two places are ${ordEn(La)} and ${ordEn(X)} from the left; swapping does not change the gap.`, `জায়গা দুটি বাঁ দিক থেকে ${ordBn(La)} ও ${ordBn(X)}; জায়গা বদলে ব্যবধান বদলায় না।`),
      T(`Persons between = ${Math.max(X, La)} − ${Math.min(X, La)} − 1 = ${ans}.`, `মাঝে আছে ${Math.max(X, La)} − ${Math.min(X, La)} − 1 = ${ans} জন।`),
    ];
  }
  if (ans === null || !opts) return null;
  return build({
    topic: TOPIC, subtopic: 'swap_positions', pattern: 'swap_positions', tags: ['ranking', 'swap', framing],
    difficulty, time: difficulty === 3 ? 50 : 60, stem: T(`${intro.en} ${q.en}`, `${intro.bn} ${q.bn}`), ...opts, steps,
    shortcut: T('After a swap, the new position of one person is the OLD position of the other. Join it with the other person\'s count from the far end: total = new + other − 1.', 'জায়গা বদলের পর একজনের নতুন স্থান = অন্যজনের পুরোনো স্থান। সেটিকে অন্যজনের অপর প্রান্তের গোনার সঙ্গে জুড়ে দাও: মোট = নতুন + অন্যটি − 1।'),
  });
}

// ───────────────────────────── 5. comparison_ranking ─────────────────────────────
const ATTRS = {
  height: {
    intro: (n, list) => T(`${COUNT_EN[n]} friends ${list.en} are of different heights.`, `${COUNT_BN[n]} বন্ধু ${list.bn}-এর উচ্চতা আলাদা আলাদা।`),
    gt: (a, b) => T(`${a} is taller than ${b}.`, `${a}, ${b}-এর চেয়ে লম্বা।`),
    lt: (a, b) => T(`${a} is shorter than ${b}.`, `${a}, ${b}-এর চেয়ে বেঁটে।`),
    between: (a, lo, hi) => T(`${a} is taller than ${lo} but shorter than ${hi}.`, `${a}, ${lo}-এর চেয়ে লম্বা কিন্তু ${hi}-এর চেয়ে বেঁটে।`),
    top: (a) => T(`${a} is the tallest.`, `${a} সবচেয়ে লম্বা।`),
    bottom: (a) => T(`${a} is the shortest.`, `${a} সবচেয়ে বেঁটে।`),
    sym: T('"taller than"', '"বেশি লম্বা"'),
    q: {
      top: () => T('Who is the tallest?', 'সবচেয়ে লম্বা কে?'),
      bottom: () => T('Who is the shortest?', 'সবচেয়ে বেঁটে কে?'),
      kth_top: (k) => T(`Who is the ${WORD_EN[k]} tallest?`, `লম্বার দিক থেকে ${WORD_BN[k]} কে?`),
      kth_bottom: (k) => T(`Who is the ${WORD_EN[k]} shortest?`, `বেঁটের দিক থেকে ${WORD_BN[k]} কে?`),
      middle: () => T('Who is in the middle by height?', 'উচ্চতার দিক থেকে ঠিক মাঝখানে কে?'),
      count_above: (x) => T(`How many of them are taller than ${x}?`, `এদের মধ্যে কতজন ${x}-এর চেয়ে লম্বা?`),
    },
    topWord: T('tallest', 'সবচেয়ে লম্বা'), bottomWord: T('shortest', 'সবচেয়ে বেঁটে'),
  },
  age: {
    intro: (n, list) => T(`${COUNT_EN[n]} cousins ${list.en} are of different ages.`, `${COUNT_BN[n]} ভাইবোন ${list.bn}-এর বয়স আলাদা আলাদা।`),
    gt: (a, b) => T(`${a} is older than ${b}.`, `${a}, ${b}-এর চেয়ে বয়সে বড়ো।`),
    lt: (a, b) => T(`${a} is younger than ${b}.`, `${a}, ${b}-এর চেয়ে বয়সে ছোটো।`),
    between: (a, lo, hi) => T(`${a} is older than ${lo} but younger than ${hi}.`, `${a}, ${lo}-এর চেয়ে বয়সে বড়ো কিন্তু ${hi}-এর চেয়ে ছোটো।`),
    top: (a) => T(`${a} is the oldest.`, `${a} বয়সে সবার বড়ো।`),
    bottom: (a) => T(`${a} is the youngest.`, `${a} বয়সে সবার ছোটো।`),
    sym: T('"older than"', '"বয়সে বড়ো"'),
    q: {
      top: () => T('Who is the oldest?', 'বয়সে সবার বড়ো কে?'),
      bottom: () => T('Who is the youngest?', 'বয়সে সবার ছোটো কে?'),
      kth_top: (k) => T(`Who is the ${WORD_EN[k]} oldest?`, `বয়সে বড়োর দিক থেকে ${WORD_BN[k]} কে?`),
      kth_bottom: (k) => T(`Who is the ${WORD_EN[k]} youngest?`, `বয়সে ছোটোর দিক থেকে ${WORD_BN[k]} কে?`),
      middle: () => T('Whose age is exactly in the middle?', 'বয়সের দিক থেকে ঠিক মাঝখানে কে?'),
      count_above: (x) => T(`How many of them are older than ${x}?`, `এদের মধ্যে কতজন ${x}-এর চেয়ে বয়সে বড়ো?`),
    },
    topWord: T('oldest', 'বয়সে সবার বড়ো'), bottomWord: T('youngest', 'বয়সে সবার ছোটো'),
  },
  marks: {
    intro: (n, list) => T(`${COUNT_EN[n]} students ${list.en} got different marks in a test.`, `${COUNT_BN[n]}জন ছাত্রছাত্রী ${list.bn} একটি পরীক্ষায় আলাদা আলাদা নম্বর পেয়েছে।`),
    gt: (a, b) => T(`${a} scored more marks than ${b}.`, `${a}, ${b}-এর চেয়ে বেশি নম্বর পেয়েছে।`),
    lt: (a, b) => T(`${a} scored fewer marks than ${b}.`, `${a}, ${b}-এর চেয়ে কম নম্বর পেয়েছে।`),
    between: (a, lo, hi) => T(`${a} scored more marks than ${lo} but fewer than ${hi}.`, `${a}, ${lo}-এর চেয়ে বেশি কিন্তু ${hi}-এর চেয়ে কম নম্বর পেয়েছে।`),
    top: (a) => T(`${a} scored the highest marks.`, `${a} সবচেয়ে বেশি নম্বর পেয়েছে।`),
    bottom: (a) => T(`${a} scored the lowest marks.`, `${a} সবচেয়ে কম নম্বর পেয়েছে।`),
    sym: T('"scored more than"', '"বেশি নম্বর পেয়েছে"'),
    q: {
      top: () => T('Who scored the highest marks?', 'সবচেয়ে বেশি নম্বর কে পেয়েছে?'),
      bottom: () => T('Who scored the lowest marks?', 'সবচেয়ে কম নম্বর কে পেয়েছে?'),
      kth_top: (k) => T(`Who scored the ${WORD_EN[k]} highest marks?`, `${WORD_BN[k]} সর্বোচ্চ নম্বর কে পেয়েছে?`),
      kth_bottom: (k) => T(`Who scored the ${WORD_EN[k]} lowest marks?`, `${WORD_BN[k]} সর্বনিম্ন নম্বর কে পেয়েছে?`),
      middle: () => T('Whose marks are exactly in the middle?', 'নম্বরের দিক থেকে ঠিক মাঝখানে কে?'),
      count_above: (x) => T(`How many of them scored more marks than ${x}?`, `এদের মধ্যে কতজন ${x}-এর চেয়ে বেশি নম্বর পেয়েছে?`),
    },
    topWord: T('highest scorer', 'সবচেয়ে বেশি নম্বর'), bottomWord: T('lowest scorer', 'সবচেয়ে কম নম্বর'),
  },
  weight: {
    intro: (n, list) => T(`${COUNT_EN[n]} boxes ${list.en} have different weights.`, `${COUNT_BN[n]}টি বাক্স ${list.bn}-এর ওজন আলাদা আলাদা।`),
    gt: (a, b) => T(`${a} is heavier than ${b}.`, `${a}, ${b}-এর চেয়ে ভারী।`),
    lt: (a, b) => T(`${a} is lighter than ${b}.`, `${a}, ${b}-এর চেয়ে হালকা।`),
    between: (a, lo, hi) => T(`${a} is heavier than ${lo} but lighter than ${hi}.`, `${a}, ${lo}-এর চেয়ে ভারী কিন্তু ${hi}-এর চেয়ে হালকা।`),
    top: (a) => T(`${a} is the heaviest.`, `${a} সবচেয়ে ভারী।`),
    bottom: (a) => T(`${a} is the lightest.`, `${a} সবচেয়ে হালকা।`),
    sym: T('"heavier than"', '"বেশি ভারী"'),
    q: {
      top: () => T('Which box is the heaviest?', 'কোন বাক্সটি সবচেয়ে ভারী?'),
      bottom: () => T('Which box is the lightest?', 'কোন বাক্সটি সবচেয়ে হালকা?'),
      kth_top: (k) => T(`Which box is the ${WORD_EN[k]} heaviest?`, `ভারীর দিক থেকে ${WORD_BN[k]} কোন বাক্সটি?`),
      kth_bottom: (k) => T(`Which box is the ${WORD_EN[k]} lightest?`, `হালকার দিক থেকে ${WORD_BN[k]} কোন বাক্সটি?`),
      middle: () => T('Which box is exactly in the middle by weight?', 'ওজনের দিক থেকে ঠিক মাঝখানে কোন বাক্সটি?'),
      count_above: (x) => T(`How many boxes are heavier than ${x}?`, `কতগুলি বাক্স ${x}-এর চেয়ে ভারী?`),
    },
    topWord: T('heaviest', 'সবচেয়ে ভারী'), bottomWord: T('lightest', 'সবচেয়ে হালকা'),
  },
};
const LETTER_SETS = [['A', 'B', 'C', 'D', 'E', 'F'], ['P', 'Q', 'R', 'S', 'T', 'U'], ['K', 'L', 'M', 'N', 'O', 'P'], ['J', 'K', 'L', 'M', 'N', 'O']];
const COMPARE_LEVELS = { n4: { n: 4, d: 2, asks: ['top', 'bottom'] }, n5: { n: 5, d: 3, asks: ['top', 'bottom', 'middle'] }, n5hard: { n: 5, d: 4, asks: ['kth_top', 'kth_bottom', 'count_above'] }, n6: { n: 6, d: 5, asks: ['kth_top', 'kth_bottom', 'count_above', 'kth_top'] } };
const COMPARE_FRAMINGS = ['n4', 'n5', 'n5hard', 'n6'];

const listText = (people) => T(`${people.slice(0, -1).join(', ')} and ${people.at(-1)}`, `${people.slice(0, -1).join(', ')} ও ${people.at(-1)}`);
/** Clue sentence in the attribute's words. */
function clueText(attr, c) {
  if (c.type === 'gt') return c.flip ? attr.lt(c.b, c.a) : attr.gt(c.a, c.b);
  if (c.type === 'between') return attr.between(c.a, c.lo, c.hi);
  return attr[c.type](c.a);
}
/** Clue as a chain with ">" (top side on the left). */
function clueChain(c) {
  if (c.type === 'gt') return T(`${c.a} > ${c.b}`, `${c.a} > ${c.b}`);
  if (c.type === 'between') return T(`${c.hi} > ${c.a} > ${c.lo}`, `${c.hi} > ${c.a} > ${c.lo}`);
  if (c.type === 'top') return T(`${c.a} > all others`, `${c.a} > বাকি সবাই`);
  return T(`all others > ${c.a}`, `বাকি সবাই > ${c.a}`);
}

/** Build the clue set for a hidden order so that `ask` has exactly one answer. Returns clues or null. */
function makeClues(truth, ask) {
  const n = truth.length;
  const cands = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) cands.push({ type: 'gt', a: truth[i], b: truth[j], flip: pick([true, false]) });
  }
  for (let m = 1; m < n - 1; m++) {
    for (let i = 0; i < m; i++) for (let j = m + 1; j < n; j++) cands.push({ type: 'between', a: truth[m], hi: truth[i], lo: truth[j] }, { type: 'between', a: truth[m], hi: truth[i], lo: truth[j] });
  }
  if (ask.kind !== 'top') cands.push({ type: 'top', a: truth[0] });
  if (ask.kind !== 'bottom') cands.push({ type: 'bottom', a: truth[n - 1] });
  const clues = [];
  const stated = new Set(); // pairs already compared in a clue: no sentence repeats a comparison
  const pairsOf = (c) => (c.type === 'gt' ? [`${c.a}>${c.b}`] : c.type === 'between' ? [`${c.hi}>${c.a}`, `${c.a}>${c.lo}`] : [`${c.type}:${c.a}`]);
  let orders = permutations(truth);
  for (const c of shuffle(cands)) {
    if (answerOver(orders, ask) !== null) break;
    if (pairsOf(c).some((p) => stated.has(p))) continue;
    const next = orders.filter((o) => satisfies(o, c));
    if (next.length === orders.length) continue; // adds nothing
    pairsOf(c).forEach((p) => stated.add(p));
    clues.push(c);
    orders = next;
  }
  if (answerOver(orders, ask) === null) return null;
  // Drop clues that are not needed, so every clue matters.
  let kept = clues.slice();
  for (const c of shuffle(clues)) {
    const without = kept.filter((x) => x !== c);
    if (answerOver(consistentOrders(truth, without), ask) !== null) kept = without;
  }
  if (kept.length < 2 || kept.length > n + 1) return null;
  // Keep each person mentioned at least once (exam style: every person appears in a clue).
  const named = new Set(kept.flatMap((c) => [c.a, c.b, c.lo, c.hi].filter(Boolean)));
  if (named.size < n) return null;
  return clues.filter((c) => kept.includes(c)); // in the order they were drawn
}

function comparisonRanking(framing = pick(COMPARE_FRAMINGS)) {
  const lv = COMPARE_LEVELS[framing];
  const attrKey = pick(Object.keys(ATTRS));
  const attr = ATTRS[attrKey];
  const people = pick(LETTER_SETS).slice(0, lv.n);
  const truth = shuffle(people);
  const kind = pick(lv.asks);
  const ask = { kind };
  if (kind === 'kth_top') ask.k = lv.n === 6 ? pick([2, 3]) : 2;
  if (kind === 'kth_bottom') ask.k = 2;
  if (kind === 'count_above') ask.x = pick(truth.slice(1, -1));
  const clues = makeClues(truth, ask);
  if (!clues) return null;

  const orders = consistentOrders(people, clues);
  const ans = answerOver(orders, ask);
  if (ans === null) return null;
  const qText = kind === 'top' || kind === 'bottom' || kind === 'middle' ? attr.q[kind]() : kind === 'count_above' ? attr.q.count_above(ask.x) : attr.q[kind](ask.k);
  const clueSentences = clues.map((c) => clueText(attr, c));
  const stem = T(
    `${attr.intro(lv.n, listText(people)).en} ${clueSentences.map((s) => s.en).join(' ')} ${qText.en}`,
    `${attr.intro(lv.n, listText(people)).bn} ${clueSentences.map((s) => s.bn).join(' ')} ${qText.bn}`,
  );

  let opts;
  if (kind === 'count_above') {
    const below = lv.n - 1 - ans;
    opts = mkOpts(ans, fmtNum, [
      [below, `That counts the ones below ${ask.x}, not above.`, `এতে ${ask.x}-এর নিচের জনদের গোনা হয়েছে, ওপরের নয়।`],
      [ans + 1, `Counted ${ask.x} as well.`, `${ask.x}-কেও গোনা হয়েছে।`],
      [ans - 1, 'Missed one person.', 'একজনকে বাদ দেওয়া হয়েছে।'],
    ], near(ans), 0);
  } else {
    // The mirror answer (e.g. the shortest when the tallest is asked) is the classic slip.
    const mirrorAsk = { top: { kind: 'bottom' }, bottom: { kind: 'top' }, kth_top: { kind: 'kth_bottom', k: ask.k }, kth_bottom: { kind: 'kth_top', k: ask.k }, middle: null }[kind];
    const mirror = mirrorAsk ? answerOver(orders, mirrorAsk) : null;
    const hints = [];
    if (mirror) hints.push([mirror, `${mirror} is in that place when counted from the OTHER end of the order.`, `ক্রমের উল্টো প্রান্ত থেকে গুনলে ${mirror} ওই স্থানে আছে।`]);
    // A person who is "above" the answer in one clue but not the top overall.
    const others = shuffle(people.filter((p) => p !== ans && p !== mirror));
    opts = mkOpts(ans, (v) => T(v, v), hints, others);
  }
  if (!opts) return null;

  const chains = clues.map(clueChain);
  const steps = [
    T(`Write each clue with ">" meaning ${attr.sym.en}: ${chains.map((c) => c.en).join(';  ')}.`, `">" মানে ${attr.sym.bn} ধরে প্রতিটি তথ্য লেখো: ${chains.map((c) => c.bn).join(';  ')}।`),
  ];
  if (orders.length === 1) {
    steps.push(T(`Joining the chains gives the full order: ${orders[0].join(' > ')}.`, `শৃঙ্খলগুলি জুড়লে পুরো ক্রম: ${orders[0].join(' > ')}।`));
  } else {
    const ex = orders.slice(0, 2).map((o) => o.join(' > '));
    steps.push(T(`The clues fit ${orders.length} possible orders, for example ${ex[0]} and ${ex[1]}, but the answer is the same in all of them.`,
      `তথ্যগুলির সঙ্গে ${orders.length}টি ক্রম মেলে, যেমন ${ex[0]} এবং ${ex[1]}, কিন্তু সবগুলিতেই উত্তর একই।`));
  }
  if (kind === 'count_above') {
    steps.push(T(`In every possible order, exactly ${ans} ${ans === 1 ? 'person stands' : 'persons stand'} before ${ask.x} on the ">" side, so the answer is ${ans}.`,
      `সম্ভাব্য প্রতিটি ক্রমে ">"-এর দিকে ${ask.x}-এর আগে ঠিক ${ans} জন আছে, তাই উত্তর ${ans}।`));
  } else {
    const pos = { top: T('first', 'প্রথমে'), bottom: T('last', 'শেষে'), kth_top: T(`in place ${ask.k} from the left of the chain`, `শৃঙ্খলের বাঁ দিক থেকে ${ask.k} নম্বর স্থানে`), kth_bottom: T(`in place ${ask.k} from the right of the chain`, `শৃঙ্খলের ডান দিক থেকে ${ask.k} নম্বর স্থানে`), middle: T('exactly in the middle', 'ঠিক মাঝখানে') }[kind];
    steps.push(T(`${ans} is ${pos.en}, so the answer is ${ans}.`, `${ans} আছে ${pos.bn}, তাই উত্তর ${ans}।`));
  }
  return build({
    topic: TOPIC, subtopic: 'comparison_ranking', pattern: 'comparison_ranking', tags: ['ranking', 'comparison', attrKey, kind],
    difficulty: lv.d, time: { 2: 40, 3: 60, 4: 75, 5: 90 }[lv.d], stem, ...opts, steps,
    shortcut: T('Turn every clue into a chain with ">" and join the chains on the common person. "but" sentences give a 3-person chain at once.', 'প্রতিটি তথ্যকে ">" দিয়ে শৃঙ্খল বানাও, তারপর সাধারণ ব্যক্তির জায়গায় শৃঙ্খলগুলি জুড়ে দাও। "কিন্তু"-ওয়ালা বাক্য থেকে একসঙ্গে 3 জনের শৃঙ্খল পাওয়া যায়।'),
  });
}

// ───────────────────────────── export ─────────────────────────────
const GENERATORS = { rowPosition, classRank, personsBetween, swapPositions, comparisonRanking };
/** Retry a generator a few times so one call nearly always returns a question. */
const retry = (fn) => () => { for (let i = 0; i < 40; i++) { const q = fn(); if (q) return q; } return null; };

module.exports = {
  subject: 'reasoning',
  topics: [{ topic: TOPIC, weight: 1, gens: [rowPosition, classRank, personsBetween, swapPositions, comparisonRanking, comparisonRanking].map(retry) }],
  GENERATORS,
  FRAMINGS: { rowPosition: ROW_FRAMINGS, classRank: CLASS_FRAMINGS, personsBetween: BETWEEN_FRAMINGS, swapPositions: SWAP_FRAMINGS, comparisonRanking: COMPARE_FRAMINGS },
  _internal: { ordEn, ordBn, genBn, rowLayouts, otherEnd, between, uniqueValue, permutations, satisfies, consistentOrders, askAnswer, answerOver, makeClues, ATTRS },
};
