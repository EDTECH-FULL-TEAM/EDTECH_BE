'use strict';

/**
 * Reasoning: Mathematical Operations (WBP / KP Constable, WBPSC Clerkship).
 *
 * Seven question types, one per pattern in db/patterns/reasoning/mathematical_operations.js:
 *   symbol_substitution     "'+' means '×', '−' means '÷' ..." then BODMAS                    (d1-3)
 *   letter_operators        "P means '+', Q means '−' ..." then BODMAS                         (d2-3)
 *   defined_operation       "a # b = a² − b": single, nested, two defined operations          (d2-4)
 *   missing_operators       replace the * signs to balance the equation                        (d3-4)
 *   interchange_signs       which two signs must be interchanged to make it correct            (d3-4)
 *   interchange_numbers     which two numbers must be interchanged to make it correct          (d4)
 *   which_equation_correct  after interchanging given signs, which equation is correct         (d4-5)
 *
 * All arithmetic is exact (integer fractions, BODMAS); the correct expression never divides
 * unevenly. Every answer is computed here, and for the "which one works" types every option
 * is brute-forced: a question is kept only when exactly one option is correct (else null,
 * and the runner retries).
 */

const { ri, pick, shuffle, T, build } = require('../common');

const TOPIC = 'mathematical_operations';
const OPS = ['+', '−', '×', '÷'];
const OP_NAME = {
  '+': ['addition', 'যোগ'], '−': ['subtraction', 'বিয়োগ'], '×': ['multiplication', 'গুণ'], '÷': ['division', 'ভাগ'],
};
const TIME = { 1: 30, 2: 45, 3: 60, 4: 75, 5: 90 };

// ───────────────────────── exact arithmetic ─────────────────────────
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
/** Fraction [n, d] in lowest terms with d > 0; null when d = 0. */
function fr(n, d = 1) {
  if (d === 0) return null;
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(Math.abs(n), d) || 1;
  return [n / g, d / g];
}
function apply(a, op, b) {
  if (!a || !b) return null;
  switch (op) {
    case '+': return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
    case '−': return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
    case '×': return fr(a[0] * b[0], a[1] * b[1]);
    case '÷': return b[0] === 0 ? null : fr(a[0] * b[1], a[1] * b[0]);
    default: throw new Error(`unknown sign ${op}`);
  }
}

/**
 * BODMAS value of nums[0] ops[0] nums[1] ... as a fraction (null on ÷ 0).
 * strict: also null when any × / ÷ step is not a whole number (clean exam arithmetic).
 */
function evaluate(nums, ops, { strict = false } = {}) {
  const terms = [fr(nums[0])];
  const addOps = [];
  for (let i = 0; i < ops.length; i++) {
    const b = fr(nums[i + 1]);
    if (ops[i] === '×' || ops[i] === '÷') {
      const v = apply(terms[terms.length - 1], ops[i], b);
      if (!v || (strict && v[1] !== 1)) return null;
      terms[terms.length - 1] = v;
    } else {
      addOps.push(ops[i]);
      terms.push(b);
    }
  }
  let acc = terms[0];
  for (let i = 0; i < addOps.length; i++) acc = apply(acc, addOps[i], terms[i + 1]);
  return acc;
}
/** Strict left-to-right value (the "no BODMAS" mistake). */
function leftToRight(nums, ops) {
  let acc = fr(nums[0]);
  for (let i = 0; i < ops.length; i++) acc = apply(acc, ops[i], fr(nums[i + 1]));
  return acc;
}
const intOf = (f) => (f && f[1] === 1 ? f[0] : null);
const sameVal = (f, n) => !!f && f[1] === 1 && f[0] === n;
/** A value for a trap note: "16", or "a fraction (142/11)"; null on ÷ 0. */
const signed = (n) => String(n).replace('-', '−');
const valText = (f) => (!f ? null : f[1] === 1 ? T(signed(f[0]), signed(f[0])) : T(`a fraction (${signed(f[0])}/${f[1]})`, `ভগ্নাংশ (${signed(f[0])}/${f[1]})`));

/** The × / ÷ part done, + / − part left: "24 + 6 − 2". */
function afterMulDiv(nums, ops) {
  const terms = [fr(nums[0])];
  const addOps = [];
  for (let i = 0; i < ops.length; i++) {
    if (ops[i] === '×' || ops[i] === '÷') terms[terms.length - 1] = apply(terms[terms.length - 1], ops[i], fr(nums[i + 1]));
    else { addOps.push(ops[i]); terms.push(fr(nums[i + 1])); }
  }
  return terms.map((t, i) => (i ? `${addOps[i - 1]} ` : '') + t[0]).join(' ');
}
const show = (nums, ops) => nums.map((n, i) => (i ? `${ops[i - 1]} ${n}` : `${n}`)).join(' ');
/** "18 ÷ 3 × 4 + 6 − 2 = 24 + 6 − 2 = 28" — the BODMAS working of an expression. */
function working(nums, ops) {
  const v = intOf(evaluate(nums, ops));
  const mid = afterMulDiv(nums, ops);
  const left = show(nums, ops);
  return mid === left || mid === String(v) ? `${left} = ${v}` : `${left} = ${mid} = ${v}`;
}
const hasMulDiv = (ops) => ops.some((o) => o === '×' || o === '÷');
/** After the × / ÷ part, the running + / − total never drops below 0 (no negatives mid-way). */
function noNegativeSteps(nums, ops) {
  const parts = afterMulDiv(nums, ops).split(' ');
  let acc = Number(parts[0]);
  for (let i = 1; i < parts.length; i += 2) {
    acc += parts[i] === '+' ? Number(parts[i + 1]) : -Number(parts[i + 1]);
    if (acc < 0) return false;
  }
  return true;
}

/**
 * Random integers for the given signs with every × / ÷ step whole and the value in
 * [lo, hi]. Divisors are 2..9 and the dividend is made a multiple of the divisor.
 */
function randomNums(ops, { lo = 1, hi = 150, max = 20 } = {}) {
  for (let k = 0; k < 120; k++) {
    const nums = Array.from({ length: ops.length + 1 }, () => ri(2, max));
    for (let i = 0; i < ops.length; i++) {
      if (ops[i] === '÷') {
        const d = ri(2, 9);
        nums[i + 1] = d;
        if (ops[i - 1] !== '÷') nums[i] = d * ri(2, ops[i - 1] === '×' ? 5 : 9);
      }
    }
    const v = intOf(evaluate(nums, ops, { strict: true }));
    if (v !== null && v >= lo && v <= hi && noNegativeSteps(nums, ops)) return { nums, value: v };
  }
  return null;
}

// ─────────────────────────── option helpers ───────────────────────────
const numOpt = (n) => T(String(n), String(n));
/**
 * Numeric options: the answer plus up to three wrong values from `slips`
 * ([value, enNote, bnNote]), topped up with near misses. Wrong values must be
 * whole, non-negative and different from the answer and each other.
 */
function numberOptions(ans, slips) {
  const seen = new Set([ans]);
  const wrong = [];
  const add = (v, trap) => {
    if (!Number.isInteger(v) || v < 0 || seen.has(v) || wrong.length >= 3) return;
    seen.add(v);
    wrong.push({ ...numOpt(v), ...(trap && { trap }) });
  };
  for (const [v, en, bn] of slips) add(v, T(en, bn));
  for (const d of shuffle([1, 2, 3, 4, 5, 6, 10, -1, -2, -3, -4, -5, -6, -10])) add(ans + d);
  return wrong.length === 3 ? { correct: numOpt(ans), wrong } : null;
}

/**
 * Retry a generator so the runner rarely sees null. The framing is picked once per
 * call from `choices`, so framings rejected more often are not crowded out.
 */
const retry = (fn, choices, n = 300) => (arg = pick(choices)) => {
  for (let k = 0; k < n; k++) {
    const q = fn(arg);
    if (q) return q;
  }
  return null;
};

function permutations(arr) {
  if (arr.length <= 1) return [arr];
  return arr.flatMap((x, i) => permutations([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p]));
}
const DERANGEMENTS = permutations(OPS).filter((p) => p.every((o, i) => o !== OPS[i]));

// =====================================================================
// symbol_substitution  (d1: 3 numbers, d2: 4 numbers, d3: 5 numbers)
// =====================================================================
/** Value after replacing each shown sign by its meaning. meaning: { shown: actual }. */
function solveSubstitution(nums, shownOps, meaning) {
  return evaluate(nums, shownOps.map((o) => meaning[o]));
}

function symbolSubstitution(difficulty) {
  const perm = pick(DERANGEMENTS);
  const meaning = Object.fromEntries(OPS.map((o, i) => [o, perm[i]])); // shown -> actual
  const inverse = Object.fromEntries(OPS.map((o, i) => [perm[i], o])); // actual -> shown
  const k = difficulty + 1; // number of signs
  // actual signs: at least one × or ÷ so BODMAS matters (except the easiest level)
  let actual;
  for (let t = 0; t < 30; t++) {
    actual = k <= 3 ? shuffle(OPS).slice(0, k) : shuffle([...OPS, ...shuffle(OPS).slice(0, k - 4)]);
    if (difficulty === 1 || (hasMulDiv(actual) && actual.some((o) => o === '+' || o === '−'))) break;
  }
  const r = randomNums(actual, { lo: 1, hi: difficulty === 1 ? 60 : 150, max: difficulty === 1 ? 12 : 20 });
  if (!r) return null;
  const { nums, value } = r;
  const shown = actual.map((o) => inverse[o]);
  if (intOf(solveSubstitution(nums, shown, meaning)) !== value) return null;

  const pairsEn = OPS.map((o) => `'${o}' means '${meaning[o]}'`);
  const pairsBn = OPS.map((o) => `'${o}' মানে '${meaning[o]}'`);
  const expr = show(nums, shown);
  const stem = pick([
    () => T(
      `If ${pairsEn.slice(0, 3).join(', ')} and ${pairsEn[3]}, then what is the value of ${expr}?`,
      `যদি ${pairsBn.slice(0, 3).join(', ')} এবং ${pairsBn[3]} হয়, তাহলে ${expr}-এর মান কত?`,
    ),
    () => T(
      `In a certain code, ${pairsEn.slice(0, 3).join(', ')} and ${pairsEn[3]}. Find the value of: ${expr} = ?`,
      `কোনো এক সংকেতে ${pairsBn.slice(0, 3).join(', ')} এবং ${pairsBn[3]}। মান নির্ণয় করো: ${expr} = ?`,
    ),
  ])();

  const slips = [];
  const ltr = intOf(leftToRight(nums, actual));
  if (ltr !== null) slips.push([ltr, 'The signs were replaced correctly but the sum was worked from left to right; use BODMAS (÷ and × first).', 'চিহ্নগুলো ঠিকই বদলানো হয়েছে, কিন্তু বাঁ থেকে ডানে কষা হয়েছে; BODMAS মেনে আগে ÷ ও × করো।']);
  const asShown = intOf(evaluate(nums, shown));
  if (asShown !== null) slips.push([asShown, 'This is the value with the printed signs; the signs must be replaced first.', 'এটা ছাপা চিহ্নগুলো দিয়েই কষা মান; আগে চিহ্নগুলো বদলাতে হবে।']);
  const backwards = intOf(evaluate(nums, shown.map((o) => inverse[o])));
  if (backwards !== null) slips.push([backwards, "The code was read backwards ('×' means '+' is not the same as '+' means '×').", "সংকেত উল্টো পড়া হয়েছে ('×' মানে '+' আর '+' মানে '×' এক কথা নয়)।"]);
  const opts = numberOptions(value, slips);
  if (!opts) return null;

  return build({
    topic: TOPIC, subtopic: 'symbol_substitution', pattern: 'symbol_substitution',
    tags: ['mathematical_operations', 'substitution', 'bodmas'],
    difficulty, time: TIME[difficulty], stem, ...opts,
    steps: [
      T(`Replace every sign by its meaning: ${expr} becomes ${show(nums, actual)}.`, `প্রতিটি চিহ্নের জায়গায় তার মানে বসাও: ${expr} হয়ে যায় ${show(nums, actual)}।`),
      hasMulDiv(actual)
        ? T(`Now BODMAS: ÷ and × first, then + and −: ${working(nums, actual)}.`, `এবার BODMAS: আগে ÷ ও ×, তারপর + ও −: ${working(nums, actual)}।`)
        : T(`Only + and − are left, so work from left to right: ${working(nums, actual)}.`, `শুধু + আর − আছে, তাই বাঁ থেকে ডানে কষো: ${working(nums, actual)}।`),
      T(`So the value is ${value}.`, `অতএব মান ${value}।`),
    ],
    shortcut: T('First write the whole new expression on paper, then solve it. Do not replace and calculate at the same time.', 'আগে পুরো নতুন রাশিটা খাতায় লিখে নাও, তারপর কষো। বদলানো আর হিসাব একসঙ্গে করতে যেও না।'),
  });
}

// =====================================================================
// letter_operators  (d2: 4 numbers, d3: 5 numbers)
// =====================================================================
const LETTER_SETS = [['P', 'Q', 'R', 'S'], ['A', 'B', 'C', 'D'], ['J', 'K', 'L', 'M'], ['W', 'X', 'Y', 'Z']];

/** Value of an expression written with letters; code: { letter: sign }. */
function solveLetters(nums, letters, code) {
  return evaluate(nums, letters.map((l) => code[l]));
}

function letterOperators(difficulty) {
  const letters = pick(LETTER_SETS);
  const signs = shuffle(OPS);
  const code = Object.fromEntries(letters.map((l, i) => [l, signs[i]]));
  const letterOf = Object.fromEntries(letters.map((l, i) => [signs[i], l]));
  const k = difficulty + 1;
  const actual = shuffle([...OPS, ...shuffle(OPS)]).slice(0, k);
  if (!hasMulDiv(actual) || !actual.some((o) => o === '+' || o === '−')) return null;
  const r = randomNums(actual, { lo: 1, hi: 150 });
  if (!r) return null;
  const { nums, value } = r;
  const shownL = actual.map((o) => letterOf[o]);
  if (intOf(solveLetters(nums, shownL, code)) !== value) return null;
  const expr = show(nums, shownL);
  const defsEn = letters.map((l) => `'${l}' means '${code[l]}'`);
  const defsBn = letters.map((l) => `'${l}' মানে '${code[l]}'`);
  const stem = T(
    `If ${defsEn.slice(0, 3).join(', ')} and ${defsEn[3]}, then what is the value of ${expr}?`,
    `যদি ${defsBn.slice(0, 3).join(', ')} এবং ${defsBn[3]} হয়, তাহলে ${expr}-এর মান কত?`,
  );
  const slips = [];
  const ltr = intOf(leftToRight(nums, actual));
  if (ltr !== null) slips.push([ltr, 'Worked from left to right; BODMAS needs ÷ and × before + and −.', 'বাঁ থেকে ডানে কষা হয়েছে; BODMAS মেনে + ও −-এর আগে ÷ ও × করতে হয়।']);
  // careless reading: the meanings of two letters mixed up
  const [x, y] = shuffle(letters.filter((l) => shownL.includes(l))).slice(0, 2);
  if (x && y) {
    const mixed = { ...code, [x]: code[y], [y]: code[x] };
    const v = intOf(solveLetters(nums, shownL, mixed));
    if (v !== null) slips.push([v, `The meanings of ${x} and ${y} were mixed up; check each letter against the code.`, `${x} আর ${y}-এর মানে গুলিয়ে ফেলা হয়েছে; প্রতিটি অক্ষর সংকেতের সঙ্গে মিলিয়ে নাও।`]);
  }
  const opts = numberOptions(value, slips);
  if (!opts) return null;
  return build({
    topic: TOPIC, subtopic: 'letter_operators', pattern: 'letter_operators',
    tags: ['mathematical_operations', 'letter_code', 'bodmas'],
    difficulty, time: TIME[difficulty], stem, ...opts,
    steps: [
      T(`Put the sign for each letter: ${expr} becomes ${show(nums, actual)}.`, `প্রতিটি অক্ষরের জায়গায় তার চিহ্ন বসাও: ${expr} হয়ে যায় ${show(nums, actual)}।`),
      T(`BODMAS: ÷ and × first, then + and −: ${working(nums, actual)}.`, `BODMAS: আগে ÷ ও ×, তারপর + ও −: ${working(nums, actual)}।`),
      T(`So the value is ${value}.`, `অতএব মান ${value}।`),
    ],
    shortcut: T('Write the four letters with their signs in a small box above the question before you start.', 'শুরু করার আগে প্রশ্নের ওপরে একটা ছোটো ঘরে চারটি অক্ষর আর তাদের চিহ্ন লিখে রাখো।'),
  });
}

// =====================================================================
// defined_operation  (d2: a # b, d3: (a # b) # c, d4: two operations)
// =====================================================================
// Each rule: text (same in both languages), f(a, b), and slips [f, enNote, bnNote].
const RULES = [
  { text: 'a² − b', f: (a, b) => a * a - b, slips: [[(a, b) => (a - b) ** 2, 'Only a is squared, not (a − b).', 'শুধু a-এর বর্গ হবে, (a − b)-এর নয়।'], [(a, b) => 2 * a - b, 'a² means a × a, not 2 × a.', 'a² মানে a × a, 2 × a নয়।']] },
  { text: 'a² + b', f: (a, b) => a * a + b, slips: [[(a, b) => 2 * a + b, 'a² means a × a, not 2 × a.', 'a² মানে a × a, 2 × a নয়।'], [(a, b) => a + b * b, 'The square is on a (the first number), not on b.', 'বর্গ হবে a-এর (প্রথম সংখ্যার), b-এর নয়।']] },
  { text: 'a² + b²', f: (a, b) => a * a + b * b, slips: [[(a, b) => (a + b) ** 2, '(a + b)² is not a² + b²; it also has 2ab.', '(a + b)² আর a² + b² এক নয়; তাতে 2ab-ও থাকে।'], [(a, b) => 2 * a + 2 * b, 'a² means a × a, not 2 × a.', 'a² মানে a × a, 2 × a নয়।']] },
  { text: 'a² − b²', f: (a, b) => a * a - b * b, slips: [[(a, b) => (a - b) ** 2, '(a − b)² is not a² − b².', '(a − b)² আর a² − b² এক নয়।'], [(a, b) => a * a + b * b, 'The rule has − between the squares, not +.', 'নিয়মে বর্গ দুটির মাঝে − আছে, + নয়।']] },
  { text: '2a + 3b', f: (a, b) => 2 * a + 3 * b, slips: [[(a, b) => 3 * a + 2 * b, 'The 2 goes with a and the 3 with b.', '2 যায় a-এর সঙ্গে, 3 যায় b-এর সঙ্গে।'], [(a, b) => 5 * (a + b), '2a + 3b is not 5(a + b).', '2a + 3b আর 5(a + b) এক নয়।']] },
  { text: '3a − 2b', f: (a, b) => 3 * a - 2 * b, slips: [[(a, b) => 3 * b - 2 * a, 'a is the first number and b the second; they were swapped.', 'a প্রথম সংখ্যা আর b দ্বিতীয়; দুটি জায়গা বদল হয়ে গেছে।'], [(a, b) => 3 * a + 2 * b, 'The rule has − 2b, not + 2b.', 'নিয়মে − 2b আছে, + 2b নয়।']] },
  { text: 'a × b + a', f: (a, b) => a * b + a, slips: [[(a, b) => a * b + b, 'The rule adds a (the first number), not b.', 'নিয়মে a (প্রথম সংখ্যা) যোগ হয়, b নয়।'], [(a, b) => a * (b + a), 'a × b + a means (a × b) + a, not a × (b + a); multiply first.', 'a × b + a মানে (a × b) + a, a × (b + a) নয়; আগে গুণ।']] },
  { text: 'a × b − b', f: (a, b) => a * b - b, slips: [[(a, b) => a * b - a, 'The rule subtracts b (the second number), not a.', 'নিয়মে b (দ্বিতীয় সংখ্যা) বিয়োগ হয়, a নয়।'], [(a, b) => a * b + b, 'The rule has − b, not + b.', 'নিয়মে − b আছে, + b নয়।']] },
  { text: 'a × b − (a + b)', f: (a, b) => a * b - (a + b), slips: [[(a, b) => a * b - a + b, 'The bracket makes both a and b subtracted.', 'বন্ধনী থাকায় a ও b দুটোই বিয়োগ হবে।'], [(a, b) => a * b + a + b, 'The bracket is subtracted, not added.', 'বন্ধনীর মানটি বিয়োগ হবে, যোগ নয়।']] },
  { text: 'a + b + a × b', f: (a, b) => a + b + a * b, slips: [[(a, b) => (a + b) * a * b, 'Only a × b is multiplied; then a and b are added to it.', 'শুধু a × b গুণ হবে; তার সঙ্গে a আর b যোগ হবে।'], [(a, b) => (a + b + a) * b, 'Multiply a × b first (BODMAS), not the whole sum.', 'BODMAS মেনে আগে a × b, পুরো যোগফল নয়।']] },
  { text: '(a − b)²', f: (a, b) => (a - b) ** 2, slips: [[(a, b) => a * a - b * b, '(a − b)² is not a² − b².', '(a − b)² আর a² − b² এক নয়।'], [(a, b) => a * a - b, 'The whole bracket (a − b) is squared.', 'পুরো বন্ধনী (a − b)-এর বর্গ হবে।']] },
];
const SYMBOLS = ['#', '@', '★', '⊕', '◆', '∆'];

/** Defined-operation value: rule applied to (a, b), or to (rule1(a, b), c) etc. */
const applyRule = (rule, a, b) => rule.f(a, b);

function definedOperation(difficulty) {
  if (difficulty === 2) {
    const rule = pick(RULES);
    const s = pick(SYMBOLS);
    const a = ri(2, 12);
    const b = ri(2, 12);
    if (a === b) return null;
    const ans = applyRule(rule, a, b);
    if (ans <= 0 || ans > 400) return null;
    const slips = rule.slips.map(([f, en, bn]) => [f(a, b), en, bn]);
    slips.unshift([applyRule(rule, b, a), `That is ${b} ${s} ${a}: a is the first number (${a}) and b the second (${b}).`, `এটা ${b} ${s} ${a}-এর মান: a হল প্রথম সংখ্যা (${a}), b দ্বিতীয় (${b})।`]);
    const opts = numberOptions(ans, slips);
    if (!opts) return null;
    return build({
      topic: TOPIC, subtopic: 'defined_operation', pattern: 'defined_operation',
      tags: ['mathematical_operations', 'defined_operation'],
      difficulty, time: TIME[2],
      stem: T(`If a ${s} b = ${rule.text}, then what is the value of ${a} ${s} ${b}?`, `যদি a ${s} b = ${rule.text} হয়, তাহলে ${a} ${s} ${b}-এর মান কত?`),
      ...opts,
      steps: [
        T(`Here a = ${a} (the first number) and b = ${b} (the second number).`, `এখানে a = ${a} (প্রথম সংখ্যা) এবং b = ${b} (দ্বিতীয় সংখ্যা)।`),
        T(`${a} ${s} ${b} = ${rule.text.replace(/a/g, `(${a})`).replace(/b/g, `(${b})`)} = ${ans}.`, `${a} ${s} ${b} = ${rule.text.replace(/a/g, `(${a})`).replace(/b/g, `(${b})`)} = ${ans}।`),
      ],
      shortcut: T('Write a = first number, b = second number above the rule, then substitute.', 'নিয়মের ওপরে লিখে নাও a = প্রথম সংখ্যা, b = দ্বিতীয় সংখ্যা, তারপর বসাও।'),
    });
  }
  if (difficulty === 3) {
    const rule = pick(RULES);
    const s = pick(SYMBOLS);
    const [a, b, c] = [ri(2, 9), ri(2, 9), ri(2, 9)];
    const inner = applyRule(rule, a, b);
    if (inner <= 0 || inner > 30) return null;
    const ans = applyRule(rule, inner, c);
    if (ans <= 0 || ans > 999) return null;
    const innerRight = applyRule(rule, b, c);
    const wrongGroup = innerRight > 0 ? applyRule(rule, a, innerRight) : null;
    const opts = numberOptions(ans, [
      [wrongGroup, `That works out ${a} ${s} (${b} ${s} ${c}); the bracket (${a} ${s} ${b}) must be done first.`, `এটা ${a} ${s} (${b} ${s} ${c})-এর মান; আগে বন্ধনীর (${a} ${s} ${b}) কাজ করতে হবে।`],
      [inner, `${inner} is only the bracket; it must then be used with ${c}.`, `${inner} শুধু বন্ধনীর মান; এরপর সেটাকে ${c}-এর সঙ্গে কাজে লাগাতে হবে।`],
      [applyRule(rule, c, inner), `In the second step a = ${inner} and b = ${c}; they were used the other way round.`, `দ্বিতীয় ধাপে a = ${inner} এবং b = ${c}; উল্টোভাবে বসানো হয়েছে।`],
    ]);
    if (!opts) return null;
    return build({
      topic: TOPIC, subtopic: 'defined_operation', pattern: 'defined_operation',
      tags: ['mathematical_operations', 'defined_operation', 'nested'],
      difficulty, time: TIME[3],
      stem: T(`If a ${s} b = ${rule.text}, find the value of (${a} ${s} ${b}) ${s} ${c}.`, `যদি a ${s} b = ${rule.text} হয়, তাহলে (${a} ${s} ${b}) ${s} ${c}-এর মান নির্ণয় করো।`),
      ...opts,
      steps: [
        T(`Bracket first: ${a} ${s} ${b} = ${rule.text.replace(/a/g, `(${a})`).replace(/b/g, `(${b})`)} = ${inner}.`, `আগে বন্ধনী: ${a} ${s} ${b} = ${rule.text.replace(/a/g, `(${a})`).replace(/b/g, `(${b})`)} = ${inner}।`),
        T(`Then ${inner} ${s} ${c} = ${rule.text.replace(/a/g, `(${inner})`).replace(/b/g, `(${c})`)} = ${ans}.`, `তারপর ${inner} ${s} ${c} = ${rule.text.replace(/a/g, `(${inner})`).replace(/b/g, `(${c})`)} = ${ans}।`),
      ],
      shortcut: T('Solve the bracket, write its value, and only then apply the rule again with the new a.', 'বন্ধনীর মান বের করে লিখে রাখো, তারপর সেটাকে নতুন a ধরে আবার নিয়ম লাগাও।'),
    });
  }
  // difficulty 4: two different operations
  const [r1, r2] = shuffle(RULES).slice(0, 2);
  const [s1, s2] = shuffle(SYMBOLS).slice(0, 2);
  const [a, b, c] = [ri(2, 9), ri(2, 9), ri(2, 9)];
  const inner = applyRule(r1, a, b);
  if (inner <= 0 || inner > 30) return null;
  const ans = applyRule(r2, inner, c);
  if (ans <= 0 || ans > 999) return null;
  const sub = (rule, x, y) => rule.text.replace(/a/g, `(${x})`).replace(/b/g, `(${y})`);
  const swappedInner = applyRule(r2, a, b);
  const opts = numberOptions(ans, [
    [swappedInner > 0 ? applyRule(r1, swappedInner, c) : null, `The two rules were swapped: ${s1} is used inside the bracket and ${s2} outside.`, `দুটি নিয়ম গুলিয়ে গেছে: বন্ধনীর ভেতরে ${s1}, বাইরে ${s2}।`],
    [applyRule(r1, inner, c), `The outer sign is ${s2}, so the second step uses ${r2.text}, not ${r1.text}.`, `বাইরের চিহ্ন ${s2}, তাই দ্বিতীয় ধাপে ${r2.text} লাগবে, ${r1.text} নয়।`],
    [applyRule(r2, c, inner), `In the second step a = ${inner} and b = ${c}; they were used the other way round.`, `দ্বিতীয় ধাপে a = ${inner} এবং b = ${c}; উল্টোভাবে বসানো হয়েছে।`],
    [inner, `${inner} is only the bracket.`, `${inner} শুধু বন্ধনীর মান।`],
  ]);
  if (!opts) return null;
  return build({
    topic: TOPIC, subtopic: 'defined_operation', pattern: 'defined_operation',
    tags: ['mathematical_operations', 'defined_operation', 'two_rules'],
    difficulty: 4, time: TIME[4],
    stem: T(
      `If a ${s1} b = ${r1.text} and a ${s2} b = ${r2.text}, then what is the value of (${a} ${s1} ${b}) ${s2} ${c}?`,
      `যদি a ${s1} b = ${r1.text} এবং a ${s2} b = ${r2.text} হয়, তাহলে (${a} ${s1} ${b}) ${s2} ${c}-এর মান কত?`,
    ),
    ...opts,
    steps: [
      T(`Bracket first, with rule ${s1}: ${a} ${s1} ${b} = ${sub(r1, a, b)} = ${inner}.`, `আগে বন্ধনী, ${s1}-এর নিয়মে: ${a} ${s1} ${b} = ${sub(r1, a, b)} = ${inner}।`),
      T(`Then rule ${s2}: ${inner} ${s2} ${c} = ${sub(r2, inner, c)} = ${ans}.`, `তারপর ${s2}-এর নিয়মে: ${inner} ${s2} ${c} = ${sub(r2, inner, c)} = ${ans}।`),
    ],
    shortcut: T('Tick each symbol with its own rule before substituting; most mistakes come from using the wrong rule.', 'বসানোর আগে প্রতিটি চিহ্নের পাশে তার নিজের নিয়মটি চিহ্নিত করো; বেশিরভাগ ভুল হয় ভুল নিয়ম লাগানো থেকে।'),
  });
}

// =====================================================================
// missing_operators  (d3: three *, d4: four *)
// =====================================================================
/** Every sign sequence (repeats allowed) that makes nums balance to rhs. */
function solveMissing(nums, rhs) {
  const k = nums.length - 1;
  const out = [];
  const rec = (seq) => {
    if (seq.length === k) {
      if (sameVal(evaluate(nums, seq), rhs)) out.push(seq);
      return;
    }
    for (const o of OPS) rec([...seq, o]);
  };
  rec([]);
  return out;
}

function missingOperators(difficulty) {
  const k = difficulty === 3 ? 3 : 4;
  const actual = shuffle(OPS).slice(0, k); // distinct signs, as in the exam
  if (!hasMulDiv(actual)) return null;
  const r = randomNums(actual, { lo: 1, hi: 100 });
  if (!r) return null;
  const { nums, value } = r;
  const sols = solveMissing(nums, value);
  if (sols.length !== 1 || sols[0].join() !== actual.join()) return null;
  // wrong options: other orders of the same signs (all checked false above)
  const others = shuffle(permutations(actual).filter((p) => p.join() !== actual.join())).slice(0, 3);
  if (others.length < 3) return null;
  const txt = (seq) => T(seq.join(', '), seq.join(', '));
  const wrong = others.map((seq) => {
    const vs = valText(evaluate(nums, seq));
    return { ...txt(seq), ...(vs && { trap: T(`With these signs the left side is ${vs.en}, not ${value}.`, `এই চিহ্নগুলো বসালে বাঁ দিক হয় ${vs.bn}, ${value} নয়।`) }) };
  });
  const starred = `${nums.join(' * ')} = ${value}`;
  return build({
    topic: TOPIC, subtopic: 'missing_operators', pattern: 'missing_operators',
    tags: ['mathematical_operations', 'missing_signs', 'bodmas'],
    difficulty, time: TIME[difficulty],
    stem: pick([
      () => T(
        `Select the correct combination of mathematical signs to replace the * signs (in order) and balance the equation:\n${starred}`,
        `* চিহ্নগুলোর জায়গায় (ক্রম অনুযায়ী) কোন চিহ্নগুলো বসালে সমীকরণটি মিলবে?\n${starred}`,
      ),
      () => T(
        `Which set of signs, put in place of the * signs from left to right, makes the equation correct?\n${starred}`,
        `বাঁ থেকে ডানে * চিহ্নগুলোর জায়গায় কোন চিহ্নের সারি বসালে সমীকরণটি সঠিক হবে?\n${starred}`,
      ),
    ])(),
    correct: txt(actual), wrong,
    steps: [
      T(`Try each option with BODMAS. With ${actual.join(', ')}: ${working(nums, actual)}.`, `প্রতিটি বিকল্প BODMAS মেনে বসিয়ে দেখো। ${actual.join(', ')} বসালে: ${working(nums, actual)}।`),
      T(`This equals the right side (${value}); every other option gives a different value.`, `এটা ডান দিকের (${value}) সমান; বাকি প্রতিটি বিকল্পে অন্য মান আসে।`),
    ],
    shortcut: T('Start with the option that makes a ÷ come out whole; options that leave a fraction can be dropped at once.', 'যে বিকল্পে ÷ করলে পূর্ণ সংখ্যা আসে, সেটি আগে দেখো; যেখানে ভগ্নাংশ আসে সেগুলো সঙ্গে সঙ্গে বাদ দাও।'),
  });
}

// =====================================================================
// interchange_signs  (d3: three signs, d4: four signs)
// =====================================================================
const SIGN_PAIRS = [['+', '−'], ['+', '×'], ['+', '÷'], ['−', '×'], ['−', '÷'], ['×', '÷']];
const swapSigns = (ops, [p, q]) => ops.map((o) => (o === p ? q : o === q ? p : o));
/** Sign pairs (from all six) whose interchange makes the equation true. */
function solveInterchangeSigns(nums, ops, rhs) {
  return SIGN_PAIRS.filter((pair) => sameVal(evaluate(nums, swapSigns(ops, pair)), rhs));
}
const pairText = ([p, q]) => T(`${p} and ${q}`, `${p} ও ${q}`);

function interchangeSigns(difficulty) {
  const k = difficulty === 3 ? 3 : 4;
  const truth = shuffle(OPS).slice(0, k);
  if (!hasMulDiv(truth)) return null;
  const r = randomNums(truth, { lo: 1, hi: 120 });
  if (!r) return null;
  const { nums, value } = r;
  const pair = pick(SIGN_PAIRS.filter(([p, q]) => truth.includes(p) && truth.includes(q)));
  const shown = swapSigns(truth, pair);
  if (sameVal(evaluate(nums, shown), value)) return null; // already true as printed
  const sols = solveInterchangeSigns(nums, shown, value);
  if (sols.length !== 1 || sols[0] !== pair) return null;
  const wrong = shuffle(SIGN_PAIRS.filter((p) => p !== pair)).slice(0, 3).map((p) => {
    const vs = valText(evaluate(nums, swapSigns(shown, p)));
    return { ...pairText(p), ...(vs && { trap: T(`Interchanging ${p[0]} and ${p[1]} gives ${vs.en}, not ${value}.`, `${p[0]} ও ${p[1]} বদলালে আসে ${vs.bn}, ${value} নয়।`) }) };
  });
  const eq = `${show(nums, shown)} = ${value}`;
  return build({
    topic: TOPIC, subtopic: 'interchange_signs', pattern: 'interchange_signs',
    tags: ['mathematical_operations', 'interchange', 'bodmas'],
    difficulty, time: TIME[difficulty],
    stem: T(
      `Which two signs should be interchanged to make the following equation correct?\n${eq}`,
      `নিচের সমীকরণটি সঠিক করতে কোন দুটি চিহ্ন পরস্পর বদল করতে হবে?\n${eq}`,
    ),
    correct: pairText(pair), wrong,
    steps: [
      T(`Interchange ${pair[0]} and ${pair[1]}: the left side becomes ${show(nums, truth)}.`, `${pair[0]} ও ${pair[1]} পরস্পর বদল করলে বাঁ দিক হয় ${show(nums, truth)}।`),
      T(`BODMAS: ${working(nums, truth)}, which matches the right side.`, `BODMAS মেনে: ${working(nums, truth)}, যা ডান দিকের সঙ্গে মেলে।`),
      T('Each of the other pairs gives a different value, so this is the only answer.', 'অন্য প্রতিটি জোড়া বদলালে অন্য মান আসে, তাই এটিই একমাত্র উত্তর।'),
    ],
    shortcut: T('When the right side is small and the left side has big numbers, a × probably has to become ÷ (or a + become −), and the other way round.', 'ডান দিক ছোটো আর বাঁ দিকে বড়ো সংখ্যা থাকলে সম্ভবত একটা × কে ÷ (বা + কে −) করতে হবে, আর উল্টোটাও।'),
  });
}

// =====================================================================
// interchange_numbers  (d4)
// =====================================================================
/** Pairs of positions [i, j] whose numbers, interchanged, make the equation true. */
function solveInterchangeNumbers(nums, ops, rhs) {
  const out = [];
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      const x = nums.slice();
      [x[i], x[j]] = [x[j], x[i]];
      if (sameVal(evaluate(x, ops), rhs)) out.push([i, j]);
    }
  }
  return out;
}

function interchangeNumbers() {
  const ops = shuffle(OPS);
  const r = randomNums(ops, { lo: 1, hi: 120 });
  if (!r) return null;
  const { nums: truth, value } = r;
  if (new Set(truth).size !== truth.length) return null;
  const [i, j] = shuffle([...truth.keys()]).slice(0, 2).sort((a, b) => a - b);
  const shown = truth.slice();
  [shown[i], shown[j]] = [shown[j], shown[i]];
  if (sameVal(evaluate(shown, ops), value)) return null;
  const sols = solveInterchangeNumbers(shown, ops, value);
  if (sols.length !== 1 || sols[0][0] !== i || sols[0][1] !== j) return null;
  const pairs = [];
  for (let a = 0; a < shown.length; a++) for (let b = a + 1; b < shown.length; b++) if (!(a === i && b === j)) pairs.push([a, b]);
  const nt = ([a, b]) => T(`${shown[a]} and ${shown[b]}`, `${shown[a]} ও ${shown[b]}`);
  const wrong = shuffle(pairs).slice(0, 3).map(([a, b]) => {
    const x = shown.slice();
    [x[a], x[b]] = [x[b], x[a]];
    const vs = valText(evaluate(x, ops));
    return { ...nt([a, b]), ...(vs && { trap: T(`Interchanging ${shown[a]} and ${shown[b]} gives ${vs.en}, not ${value}.`, `${shown[a]} ও ${shown[b]} বদলালে আসে ${vs.bn}, ${value} নয়।`) }) };
  });
  const eq = `${show(shown, ops)} = ${value}`;
  return build({
    topic: TOPIC, subtopic: 'interchange_numbers', pattern: 'interchange_numbers',
    tags: ['mathematical_operations', 'interchange', 'bodmas'],
    difficulty: 4, time: TIME[4],
    stem: T(
      `Which two numbers should be interchanged to make the following equation correct?\n${eq}`,
      `নিচের সমীকরণটি সঠিক করতে কোন দুটি সংখ্যা পরস্পর বদল করতে হবে?\n${eq}`,
    ),
    correct: nt([i, j]), wrong,
    steps: [
      T(`Interchange ${shown[i]} and ${shown[j]}: the left side becomes ${show(truth, ops)}.`, `${shown[i]} ও ${shown[j]} পরস্পর বদল করলে বাঁ দিক হয় ${show(truth, ops)}।`),
      T(`BODMAS: ${working(truth, ops)}, which matches the right side.`, `BODMAS মেনে: ${working(truth, ops)}, যা ডান দিকের সঙ্গে মেলে।`),
      T('No other pair of numbers gives the right side, so this is the only answer.', 'অন্য কোনো জোড়া সংখ্যা বদলালে ডান দিকের মান আসে না, তাই এটিই একমাত্র উত্তর।'),
    ],
    shortcut: T('Look at the ÷ first: a pair is worth checking only if, after the swap, the division comes out whole.', 'আগে ÷ দেখো: বদলের পরে ভাগটা পূর্ণ সংখ্যায় মিললে তবেই সেই জোড়া যাচাই করার মতো।'),
  });
}

// =====================================================================
// which_equation_correct  (d4: one pair of signs interchanged, d5: two pairs)
// =====================================================================
/** Indices of equations [{ nums, ops, rhs }] that are true after the given interchanges. */
function solveWhichCorrect(equations, swaps) {
  const tr = (ops) => swaps.reduce((o, p) => swapSigns(o, p), ops);
  return equations.map((e, i) => (sameVal(evaluate(e.nums, tr(e.ops)), e.rhs) ? i : -1)).filter((i) => i >= 0);
}

function whichEquationCorrect(difficulty) {
  const swaps = difficulty === 5
    ? pick([[['+', '×'], ['−', '÷']], [['+', '÷'], ['−', '×']], [['+', '−'], ['×', '÷']]])
    : [pick(SIGN_PAIRS)];
  const tr = (ops) => swaps.reduce((o, p) => swapSigns(o, p), ops); // an involution
  const k = difficulty === 5 ? 4 : 3;
  const makeExpr = () => {
    const truth = shuffle(OPS).slice(0, k);
    if (!hasMulDiv(truth)) return null;
    if (tr(truth).join() === truth.join()) return null; // the interchange must change something
    const r = randomNums(truth, { lo: 1, hi: 100 });
    return r && { nums: r.nums, ops: tr(truth), truth, value: r.value };
  };
  const good = makeExpr();
  if (!good) return null;
  const equations = [{ nums: good.nums, ops: good.ops, rhs: good.value }];
  const notes = [];
  for (let t = 0; equations.length < 4 && t < 40; t++) {
    const e = makeExpr();
    if (!e) continue;
    const asPrinted = intOf(evaluate(e.nums, e.ops));
    // one trap: true as printed (forgot to interchange); others: near the real value
    const rhs = notes.length === 0 && asPrinted !== null && asPrinted > 0 && asPrinted !== e.value ? asPrinted : e.value + pick([-3, -2, -1, 1, 2, 3, 4, 5]);
    if (rhs <= 0 || rhs === e.value) continue;
    equations.push({ nums: e.nums, ops: e.ops, rhs });
    notes.push(rhs === asPrinted
      ? T(`This one is true only if the signs are NOT interchanged (${show(e.nums, e.ops)} = ${rhs}).`, `এটা কেবল চিহ্ন না বদলালে সত্য (${show(e.nums, e.ops)} = ${rhs})।`)
      : T(`After interchanging, the left side is ${working(e.nums, e.truth)}, not ${rhs}.`, `বদলানোর পরে বাঁ দিক ${working(e.nums, e.truth)}, ${rhs} নয়।`));
  }
  if (equations.length < 4) return null;
  const sols = solveWhichCorrect(equations, swaps);
  if (sols.length !== 1 || sols[0] !== 0) return null;
  const eqText = (e) => { const s = `${show(e.nums, e.ops)} = ${e.rhs}`; return T(s, s); };
  const swapEn = swaps.map(([p, q]) => `'${p}' and '${q}' are interchanged`).join(' and ');
  const swapBn = swaps.map(([p, q]) => `'${p}' ও '${q}' পরস্পর বদল করা হয়`).join(' এবং ');
  return build({
    topic: TOPIC, subtopic: 'which_equation_correct', pattern: 'which_equation_correct',
    tags: ['mathematical_operations', 'interchange', 'bodmas'],
    difficulty, time: TIME[difficulty],
    stem: T(
      `If ${swapEn}, which of the following equations becomes correct?`,
      `যদি ${swapBn}, তাহলে নিচের কোন সমীকরণটি সঠিক হবে?`,
    ),
    correct: eqText(equations[0]),
    wrong: equations.slice(1).map((e, i) => ({ ...eqText(e), trap: notes[i] })),
    steps: [
      T(`Interchange the signs in each option. In ${show(good.nums, good.ops)} = ${good.value} the left side becomes ${show(good.nums, good.truth)}.`, `প্রতিটি বিকল্পে চিহ্নগুলো বদলাও। ${show(good.nums, good.ops)} = ${good.value}-এ বাঁ দিক হয় ${show(good.nums, good.truth)}।`),
      T(`BODMAS: ${working(good.nums, good.truth)}, equal to the right side.`, `BODMAS মেনে: ${working(good.nums, good.truth)}, যা ডান দিকের সমান।`),
      T('In the other three options the left side does not equal the right side after the interchange.', 'বাকি তিনটি বিকল্পে বদলের পরে বাঁ দিক আর ডান দিক সমান হয় না।'),
    ],
    shortcut: T('Rewrite only the signs of each option in a line above it; then check the option whose numbers divide evenly first.', 'প্রতিটি বিকল্পের ওপরে শুধু বদলানো চিহ্নগুলো লিখে নাও; যে বিকল্পে ভাগ মিলে যায়, সেটি আগে যাচাই করো।'),
  });
}

// ───────────────────────────── export ─────────────────────────────
const GENERATORS = {
  symbolSubstitution: retry(symbolSubstitution, [1, 2, 2, 3]),
  letterOperators: retry(letterOperators, [2, 3]),
  definedOperation: retry(definedOperation, [2, 3, 4]),
  missingOperators: retry(missingOperators, [3, 4]),
  interchangeSigns: retry(interchangeSigns, [3, 4]),
  interchangeNumbers: retry(interchangeNumbers, [4]),
  whichEquationCorrect: retry(whichEquationCorrect, [4, 5, 5]),
};

module.exports = {
  subject: 'reasoning',
  topics: [{ topic: TOPIC, weight: 1, gens: [...Object.values(GENERATORS), GENERATORS.symbolSubstitution, GENERATORS.definedOperation] }],
  ...GENERATORS,
  // exported for tests
  _internal: {
    OPS, RULES, SIGN_PAIRS, fr, evaluate, leftToRight, swapSigns,
    solveSubstitution, solveLetters, solveMissing, solveInterchangeSigns, solveInterchangeNumbers, solveWhichCorrect,
  },
};
