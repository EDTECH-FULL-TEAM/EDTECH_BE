'use strict';

/**
 * Reasoning — Classification (odd one out), for WBP / KP Constable and WBPSC Clerkship.
 *
 * Question types (pattern keys match db/patterns/reasoning/classification.js):
 *   odd_number_property  even/odd, multiples, prime, composite, perfect square, perfect cube   (d1-2)
 *   digit_rule_odd       palindromes, equal digit sum, middle digit = sum of outer digits      (d2-4)
 *   number_pair_odd      pairs (a, b) linked by one rule: a², a³, k·a, a² ± 1, a(a + 1), ...    (d3-5)
 *   letter_gap_odd       letter groups with equal / mixed / backward / growing gaps            (d2-4)
 *   letter_position_odd  single letters by position (vowels, EJOTY, squares) and opposite pairs (d2-4)
 *   word_category_odd    words by category from the hand-checked fact bank below               (d1-4)
 *   word_pair_odd        state–capital, country–currency, musician–instrument pairs            (d3-4)
 *
 * The answer is never planted blindly: every number / letter question is re-checked
 * against a bank of properties a student could notice (parity, prime, square,
 * divisibility, digit sum, gaps, vowels, ...). The question is kept only when exactly
 * ONE of the four items is odd under every property that splits them 3 + 1, and that
 * item is the planted one; otherwise the generator draws again (or returns null).
 */

const { ri, pick, shuffle, sample, T, build } = require('../common');

const TOPIC = 'classification';

// ─────────────────────────── helpers ───────────────────────────
const pos = (ch) => ch.charCodeAt(0) - 64;
const chr = (p) => String.fromCharCode(64 + p);
const VOWELS = 'AEIOU';
const isVowel = (ch) => VOWELS.includes(ch);
function isPrime(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}
const isSquare = (n) => n >= 0 && Math.round(Math.sqrt(n)) ** 2 === n;
const isCube = (n) => n >= 0 && Math.round(Math.cbrt(n)) ** 3 === n;
const digits = (n) => String(n).split('').map(Number);
const digitSum = (n) => digits(n).reduce((a, b) => a + b, 0);
const smallestFactor = (n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; };
const listEn = (xs) => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
const listBn = (xs) => `${xs.slice(0, -1).join(', ')} ও ${xs[xs.length - 1]}`;
/** Bengali possessive: বিহার -> বিহারের, ওড়িশা -> ওড়িশার, সানাই -> সানাইয়ের. */
function poss(bn) {
  if (/[অ-ঔ]$/.test(bn)) return `${bn}য়ের`;
  return /[া-ৌ]$/.test(bn) ? `${bn}র` : `${bn}ের`;
}
/** Bengali "also": আম -> আমও, 37 -> 37-ও. */
const alsoBn = (s) => (/[ঀ-৿]$/.test(s) ? `${s}ও` : `${s}-ও`);

/**
 * Indices that are "odd" under some key: the other three share one value and this
 * item has a different one. Returns Map(index -> [key names]).
 */
function oddIndices(items, keys) {
  const out = new Map();
  for (const [name, f] of keys) {
    const v = items.map((x) => String(f(x)));
    for (let i = 0; i < v.length; i++) {
      const others = v.filter((_, j) => j !== i);
      if (others.every((x) => x === others[0]) && v[i] !== others[0]) {
        if (!out.has(i)) out.set(i, []);
        out.get(i).push(name);
      }
    }
  }
  return out;
}
/** The single odd index, or -1 when no item / more than one item can be called odd. */
function soleOdd(items, keys) {
  const m = oddIndices(items, keys);
  return m.size === 1 ? [...m.keys()][0] : -1;
}

// Properties a student might reasonably notice. Used only to reject ambiguous questions:
// a question is kept only if no other item is singled out by any of these.
const NUMBER_KEYS = [
  ['even', (n) => n % 2 === 0],
  ['prime', isPrime],
  ['square', isSquare],
  ['cube', isCube],
  ...[3, 4, 5, 7, 9, 10, 11].map((k) => [`multiple_of_${k}`, (n) => n % k === 0]),
  ['digit_sum', digitSum],
  ['digit_count', (n) => String(n).length],
  ['palindrome', (n) => String(n) === String(n).split('').reverse().join('')],
];
// Rules a question may be built on that are too specific to check on every question.
const EXTRA_NUMBER_RULES = [
  ...[6, 8, 12, 13].map((k) => [`multiple_of_${k}`, (n) => n % k === 0]),
  ['middle_is_sum', (n) => { const d = digits(n); return d.length === 3 && d[1] === d[0] + d[2]; }],
];
/** The check list for one question: the common keys plus the question's own rule. */
const numberKeysFor = (rule) => (NUMBER_KEYS.some(([k]) => k === rule) ? NUMBER_KEYS : [...NUMBER_KEYS, ...EXTRA_NUMBER_RULES.filter(([k]) => k === rule)]);

const gapsOf = (g) => g.split('').slice(1).map((c, i) => pos(c) - pos(g[i]));
const vowelCount = (g) => g.split('').filter(isVowel).length;
const LETTER_GROUP_KEYS = [
  ['gaps', (g) => gapsOf(g).join(',')],
  ['vowel_count', vowelCount],
  ['has_vowel', (g) => vowelCount(g) > 0],
  ['starts_with_vowel', (g) => isVowel(g[0])],
  ['position_sum', (g) => g.split('').reduce((s, c) => s + pos(c), 0)],
  ['length', (g) => g.length],
];
const SINGLE_LETTER_KEYS = [
  ['vowel', isVowel],
  ['even_position', (c) => pos(c) % 2 === 0],
  ['multiple_of_3', (c) => pos(c) % 3 === 0],
  ['multiple_of_5', (c) => pos(c) % 5 === 0],
  ['square_position', (c) => isSquare(pos(c))],
];

const STEMS = [
  (en, bn) => T(`Find the odd one out: ${en}`, `বেমানানটি খুঁজে বের করো: ${bn}`),
  (en, bn) => T(
    `Three of the following four are alike in a certain way and one is different. Find the one that is different: ${en}`,
    `নিচের চারটির মধ্যে তিনটি কোনো একটি দিক থেকে একরকম, একটি আলাদা। আলাদাটি খুঁজে বের করো: ${bn}`,
  ),
  (en, bn) => T(`Which one does not belong to the group? ${en}`, `কোনটি দলের সঙ্গে খাপ খায় না? ${bn}`),
];
const TIME = { 1: 30, 2: 40, 3: 45, 4: 60, 5: 75 };

/**
 * Shared assembly. `list` is the four items in display order, `shown(x)` their {en, bn}
 * text, `answer` the computed odd index, `trap(x)` an optional note for a wrong option.
 */
function assemble({ pattern, difficulty, tags, list, shown, answer, steps, shortcut, trap, sep = ', ' }) {
  const texts = list.map(shown);
  const stem = pick(STEMS)(texts.map((x) => x.en).join(sep), texts.map((x) => x.bn).join(sep));
  const wrong = texts.filter((_, i) => i !== answer).map((x, k) => {
    const item = list.filter((_, i) => i !== answer)[k];
    const note = trap ? trap(item, x) : null;
    return note ? { ...x, trap: note } : { ...x };
  });
  return build({
    topic: TOPIC,
    subtopic: pattern,
    pattern,
    tags: ['classification', 'odd_one_out', ...tags],
    difficulty,
    time: TIME[difficulty],
    stem,
    correct: texts[answer],
    wrong,
    steps,
    shortcut,
  });
}

/**
 * Retry a generator a few times so the runner rarely sees null. The framing is chosen
 * once per call (from `choices`), so framings that are rejected more often are not
 * crowded out by easier ones.
 */
const retry = (fn, choices, n = 400) => (arg = pick(choices)) => {
  for (let k = 0; k < n; k++) {
    const q = fn(arg);
    if (q) return q;
  }
  return null;
};

/** Puts the three alike items and the odd item in random order; -1 when ambiguous. */
function arrange(group, odd, keys, rule) {
  const list = shuffle([...group, odd]);
  const planted = list.indexOf(odd);
  const answer = soleOdd(list, keys);
  if (answer < 0 || answer !== planted) return null;
  // The taught rule must itself be one of the properties that single the item out.
  return oddIndices(list, keys).get(answer).includes(rule) ? { list, answer } : null;
}

// ═════════════════════ 1. odd_number_property ═════════════════════
const distinct = (n, make) => {
  const s = new Set();
  for (let k = 0; s.size < n && k < 200; k++) s.add(make());
  return s.size === n ? [...s] : null;
};
const PRIMES = []; for (let n = 11; n < 100; n++) if (isPrime(n)) PRIMES.push(n);
// Odd composites that "look" prime (no factor 2 or 5).
const LOOKALIKE = []; for (let n = 21; n < 100; n += 2) if (!isPrime(n) && n % 5 !== 0) LOOKALIKE.push(n);

/** [c1, c2, c3, x]: three cubes and a near miss (r³ ± 1, r³ ± r or a square) where only "cube" makes x odd. */
let cubeSets = null;
function CUBE_SETS() {
  if (cubeSets) return cubeSets;
  const cubes = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((r) => r ** 3);
  const near = new Set();
  for (let r = 2; r <= 11; r++) [r ** 3 + 1, r ** 3 - 1, r ** 3 + r, r ** 3 - r].forEach((x) => near.add(x));
  for (let r = 3; r <= 36; r++) near.add(r * r);
  cubeSets = [];
  for (let a = 0; a < cubes.length; a++) for (let b = a + 1; b < cubes.length; b++) for (let c = b + 1; c < cubes.length; c++) {
    for (const x of near) {
      if (isCube(x) || x > 1400) continue;
      const list = [cubes[a], cubes[b], cubes[c], x];
      const m = oddIndices(list, numberKeysFor('cube'));
      if (m.size === 1 && m.has(3) && m.get(3).includes('cube')) cubeSets.push(list);
    }
  }
  return cubeSets;
}

const NUMBER_VARIANTS = {
  even: { d: 1 },
  odd: { d: 1 },
  mult_easy: { d: 1 },
  mult: { d: 2 },
  prime: { d: 2 },
  composite: { d: 2 },
  square: { d: 2 },
  cube: { d: 2 },
};

function oddNumberProperty(variant = pick(Object.keys(NUMBER_VARIANTS))) {
  const d = NUMBER_VARIANTS[variant].d;
  let group;
  let odd;
  let k = 0;
  let commonEn;
  let commonBn;
  let whyOdd; // (x) -> T
  let trapProp; // T for "x is also ..."
  if (variant === 'even' || variant === 'odd') {
    const par = variant === 'even' ? 0 : 1;
    group = distinct(3, () => 2 * ri(6, 49) + par);
    odd = 2 * ri(6, 49) + (1 - par);
    commonEn = variant === 'even' ? 'even numbers (divisible by 2)' : 'odd numbers (not divisible by 2)';
    commonBn = variant === 'even' ? 'জোড় সংখ্যা (2 দিয়ে বিভাজ্য)' : 'বিজোড় সংখ্যা (2 দিয়ে বিভাজ্য নয়)';
    whyOdd = (x) => (variant === 'even'
      ? T(`${x} is an odd number.`, `${x} একটি বিজোড় সংখ্যা।`)
      : T(`${x} is an even number (${x} = 2 × ${x / 2}).`, `${x} একটি জোড় সংখ্যা (${x} = 2 × ${x / 2})।`));
    trapProp = variant === 'even' ? T('even', 'জোড় সংখ্যা') : T('odd', 'বিজোড় সংখ্যা');
  } else if (variant === 'mult_easy' || variant === 'mult') {
    k = variant === 'mult_easy' ? pick([5, 10]) : pick([6, 7, 8, 9, 11, 12, 13]);
    // Two-digit numbers only, so "number of digits" cannot split the four.
    group = distinct(3, () => k * ri(Math.ceil(10 / k), Math.floor(99 / k)));
    if (!group) return null;
    const base = k * ri(Math.ceil(12 / k), Math.floor(97 / k));
    odd = base + pick(k === 10 ? [5, -5, 2, -2] : [1, -1, 2, -2]);
    commonEn = `multiples of ${k}`;
    commonBn = `${k}-এর গুণিতক`;
    whyOdd = (x) => T(`${x} = ${k} × ${Math.floor(x / k)} + ${x % k}, so ${x} is not divisible by ${k}.`, `${x} = ${k} × ${Math.floor(x / k)} + ${x % k}, তাই ${x}, ${k} দিয়ে বিভাজ্য নয়।`);
    trapProp = T(`a multiple of ${k}`, `${k}-এর গুণিতক`);
  } else if (variant === 'prime') {
    group = sample(PRIMES, 3);
    odd = pick(LOOKALIKE);
    commonEn = 'prime numbers (only two factors: 1 and the number itself)';
    commonBn = 'মৌলিক সংখ্যা (উৎপাদক কেবল 1 আর সংখ্যাটি নিজে)';
    whyOdd = (x) => T(`${x} = ${smallestFactor(x)} × ${x / smallestFactor(x)}, so ${x} is not prime (it is composite).`, `${x} = ${smallestFactor(x)} × ${x / smallestFactor(x)}, তাই ${x} মৌলিক নয় (যৌগিক)।`);
    trapProp = T('a prime number', 'মৌলিক সংখ্যা');
  } else if (variant === 'composite') {
    group = sample(LOOKALIKE, 3);
    odd = pick(PRIMES);
    commonEn = `composite numbers (${group.map((n) => `${n} = ${smallestFactor(n)} × ${n / smallestFactor(n)}`).join(', ')})`;
    commonBn = `যৌগিক সংখ্যা (${group.map((n) => `${n} = ${smallestFactor(n)} × ${n / smallestFactor(n)}`).join(', ')})`;
    whyOdd = (x) => T(`${x} has no factor other than 1 and ${x}, so it is a prime number.`, `1 আর ${x} ছাড়া ${x}-এর কোনো উৎপাদক নেই, তাই এটি মৌলিক সংখ্যা।`);
    trapProp = T('a composite number', 'যৌগিক সংখ্যা');
  } else if (variant === 'square') {
    // One band per question (two-digit or three-digit squares), so digit count cannot split them.
    const band = pick([[4, 9], [10, 20]]);
    const roots = sample([...Array(band[1] - band[0] + 1).keys()].map((i) => i + band[0]), 3);
    group = roots.map((r) => r * r);
    const r = ri(band[0], band[1]);
    odd = r * r + pick([1, -1, 2, -2, r]);
    commonEn = `perfect squares (${roots.map((x) => `${x * x} = ${x}²`).join(', ')})`;
    commonBn = `পূর্ণবর্গ সংখ্যা (${roots.map((x) => `${x * x} = ${x}²`).join(', ')})`;
    whyOdd = (x) => { const s = Math.floor(Math.sqrt(x)); return T(`${x} lies between ${s}² = ${s * s} and ${s + 1}² = ${(s + 1) ** 2}, so it is not a perfect square.`, `${x} সংখ্যাটি ${s}² = ${s * s} আর ${s + 1}² = ${(s + 1) ** 2}-এর মাঝে, তাই এটি পূর্ণবর্গ নয়।`); };
    trapProp = T('a perfect square', 'পূর্ণবর্গ');
  } else {
    // Cubes differ a lot (odd/even, multiple of 5, ...), so random draws are almost always
    // ambiguous: use the precomputed sets where only "perfect cube" splits the four.
    const set = pick(CUBE_SETS());
    group = set.slice(0, 3);
    odd = set[3];
    const roots = group.map((n) => Math.round(Math.cbrt(n)));
    commonEn = `perfect cubes (${roots.map((x) => `${x ** 3} = ${x}³`).join(', ')})`;
    commonBn = `পূর্ণঘন সংখ্যা (${roots.map((x) => `${x ** 3} = ${x}³`).join(', ')})`;
    whyOdd = (x) => { const c = Math.floor(Math.cbrt(x + 0.5)); return T(`${x} lies between ${c}³ = ${c ** 3} and ${c + 1}³ = ${(c + 1) ** 3}, so it is not a perfect cube.`, `${x} সংখ্যাটি ${c}³ = ${c ** 3} আর ${c + 1}³ = ${(c + 1) ** 3}-এর মাঝে, তাই এটি পূর্ণঘন নয়।`); };
    trapProp = T('a perfect cube', 'পূর্ণঘন');
  }
  if (!group || group.includes(odd) || odd < 2) return null;
  const rule = { even: 'even', odd: 'even', mult_easy: `multiple_of_${k}`, mult: `multiple_of_${k}`, prime: 'prime', composite: 'prime', square: 'square', cube: 'cube' }[variant];
  const a = arrange(group, odd, numberKeysFor(rule), rule);
  if (!a) return null;
  const x = a.list[a.answer];
  const g = a.list.filter((_, i) => i !== a.answer);
  return assemble({
    pattern: 'odd_number_property', difficulty: d, tags: ['numbers', variant],
    list: a.list, answer: a.answer, shown: (n) => T(String(n), String(n)),
    steps: [
      T(`${listEn(g)} are all ${commonEn}.`, `${listBn(g)} — তিনটিই ${commonBn}।`),
      whyOdd(x),
      T(`So ${x} is the odd one out.`, `তাই ${x} হল বেমানান।`),
    ],
    shortcut: T('Test the quick properties in order: even/odd → multiple of 5 or 10 → prime → square/cube → other divisibility. Stop when one property splits the four as 3 + 1.', 'দ্রুত দেখার মতো ধর্মগুলি এই ক্রমে যাচাই করো: জোড়/বিজোড় → 5 বা 10-এর গুণিতক → মৌলিক → বর্গ/ঘন → অন্য বিভাজ্যতা। যে ধর্মে চারটি 3 + 1 ভাগে ভাগ হয়, সেখানেই থামো।'),
    trap: (n) => T(`${n} is also ${trapProp.en}, like the others.`, `${alsoBn(String(n))} ${trapProp.bn}, বাকিগুলির মতোই।`),
  });
}

// ═════════════════════ 2. digit_rule_odd ═════════════════════
const DIGIT_VARIANTS = { palindrome: 2, digit_sum: 3, middle_sum: 4 };

function digitRuleOdd(variant = pick(Object.keys(DIGIT_VARIANTS))) {
  const d = DIGIT_VARIANTS[variant];
  let group;
  let odd;
  let steps;
  if (variant === 'palindrome') {
    const pal = () => { const a = ri(1, 9); const b = ri(0, 9); return 101 * a + 10 * b; };
    group = distinct(3, pal);
    if (!group) return null;
    const a = ri(1, 9);
    const b = ri(0, 9);
    const c = (a + pick([1, -1, 2])) % 10;
    if (c === a) return null;
    odd = 100 * a + 10 * b + c;
    steps = (g, x) => [
      T(`${listEn(g)} read the same from both ends: the first and last digits are equal.`, `${listBn(g)} — তিনটিই সামনে থেকে আর পেছন থেকে একই পড়া যায়: প্রথম আর শেষ অঙ্ক সমান।`),
      T(`${x} reversed is ${String(x).split('').reverse().join('')}; its first and last digits differ.`, `${x} উল্টালে হয় ${String(x).split('').reverse().join('')}; এর প্রথম আর শেষ অঙ্ক আলাদা।`),
    ];
  } else if (variant === 'digit_sum') {
    const S = ri(9, 20);
    const withSum = (s) => { for (let k = 0; k < 400; k++) { const n = ri(102, 987); if (digitSum(n) === s) return n; } return null; };
    group = distinct(3, () => withSum(S));
    odd = withSum(S + pick([1, -1, 2, -2]));
    if (!group || !odd) return null;
    steps = (g, x) => [
      T(`Digit sums: ${g.map((n) => `${digits(n).join(' + ')} = ${digitSum(n)}`).join('; ')}.`, `অঙ্কের যোগফল: ${g.map((n) => `${digits(n).join(' + ')} = ${digitSum(n)}`).join('; ')}।`),
      T(`But ${x}: ${digits(x).join(' + ')} = ${digitSum(x)}, not ${S}.`, `কিন্তু ${x}: ${digits(x).join(' + ')} = ${digitSum(x)}, ${S} নয়।`),
    ];
  } else {
    const make = (off) => { const a = ri(1, 8); const c = ri(0, 9 - a); const b = a + c + off; return b >= 0 && b <= 9 ? 100 * a + 10 * b + c : null; };
    group = distinct(3, () => make(0));
    odd = make(pick([1, -1]));
    if (!group || !odd || group.includes(null)) return null;
    steps = (g, x) => [
      T(`In ${listEn(g)} the middle digit = first digit + last digit (${g.map((n) => { const [p, q, r] = digits(n); return `${p} + ${r} = ${q}`; }).join(', ')}).`, `${listBn(g)} — প্রতিটিতে মাঝের অঙ্ক = প্রথম অঙ্ক + শেষ অঙ্ক (${g.map((n) => { const [p, q, r] = digits(n); return `${p} + ${r} = ${q}`; }).join(', ')})।`),
      T(`In ${x}: ${digits(x)[0]} + ${digits(x)[2]} = ${digits(x)[0] + digits(x)[2]}, but the middle digit is ${digits(x)[1]}.`, `${x}-এ: ${digits(x)[0]} + ${digits(x)[2]} = ${digits(x)[0] + digits(x)[2]}, কিন্তু মাঝের অঙ্ক ${digits(x)[1]}।`),
    ];
  }
  if (group.includes(odd)) return null;
  const rule = { palindrome: 'palindrome', digit_sum: 'digit_sum', middle_sum: 'middle_is_sum' }[variant];
  const a = arrange(group, odd, numberKeysFor(rule), rule);
  if (!a) return null;
  const x = a.list[a.answer];
  const g = a.list.filter((_, i) => i !== a.answer);
  return assemble({
    pattern: 'digit_rule_odd', difficulty: d, tags: ['numbers', 'digits', variant],
    list: a.list, answer: a.answer, shown: (n) => T(String(n), String(n)),
    steps: [...steps(g, x), T(`So ${x} is the odd one out.`, `তাই ${x} হল বেমানান।`)],
    shortcut: T('When the numbers share no simple property, look inside them: reverse them, add their digits, or compare the middle digit with the outer two.', 'সংখ্যাগুলির মধ্যে সহজ কোনো মিল না পেলে অঙ্কগুলির ভেতরে দেখো: উল্টে দেখো, অঙ্কগুলি যোগ করো, বা মাঝের অঙ্ককে দুপাশের অঙ্কের সঙ্গে মেলাও।'),
  });
}

// ═════════════════════ 3. number_pair_odd ═════════════════════
const RELS = [
  { key: 'square', d: 3, f: (a) => a * a, a: [3, 15], en: (a) => `${a}² = ${a * a}`, ruleEn: 'second number = (first number)²', ruleBn: 'দ্বিতীয় সংখ্যা = (প্রথম সংখ্যা)²' },
  { key: 'cube', d: 3, f: (a) => a ** 3, a: [2, 9], en: (a) => `${a}³ = ${a ** 3}`, ruleEn: 'second number = (first number)³', ruleBn: 'দ্বিতীয় সংখ্যা = (প্রথম সংখ্যা)³' },
  { key: 'square_plus_1', d: 4, f: (a) => a * a + 1, a: [3, 15], en: (a) => `${a}² + 1 = ${a * a + 1}`, ruleEn: 'second number = (first number)² + 1', ruleBn: 'দ্বিতীয় সংখ্যা = (প্রথম সংখ্যা)² + 1' },
  { key: 'square_minus_1', d: 4, f: (a) => a * a - 1, a: [3, 15], en: (a) => `${a}² − 1 = ${a * a - 1}`, ruleEn: 'second number = (first number)² − 1', ruleBn: 'দ্বিতীয় সংখ্যা = (প্রথম সংখ্যা)² − 1' },
  { key: 'cube_plus_1', d: 4, f: (a) => a ** 3 + 1, a: [2, 9], en: (a) => `${a}³ + 1 = ${a ** 3 + 1}`, ruleEn: 'second number = (first number)³ + 1', ruleBn: 'দ্বিতীয় সংখ্যা = (প্রথম সংখ্যা)³ + 1' },
  { key: 'cube_minus_1', d: 4, f: (a) => a ** 3 - 1, a: [2, 9], en: (a) => `${a}³ − 1 = ${a ** 3 - 1}`, ruleEn: 'second number = (first number)³ − 1', ruleBn: 'দ্বিতীয় সংখ্যা = (প্রথম সংখ্যা)³ − 1' },
  { key: 'n_times_next', d: 4, f: (a) => a * (a + 1), a: [3, 15], en: (a) => `${a} × ${a + 1} = ${a * (a + 1)}`, ruleEn: 'second number = first number × (first number + 1)', ruleBn: 'দ্বিতীয় সংখ্যা = প্রথম সংখ্যা × (প্রথম সংখ্যা + 1)' },
  { key: 'cube_plus_n', d: 5, f: (a) => a ** 3 + a, a: [2, 9], en: (a) => `${a}³ + ${a} = ${a ** 3 + a}`, ruleEn: 'second number = (first number)³ + first number', ruleBn: 'দ্বিতীয় সংখ্যা = (প্রথম সংখ্যা)³ + প্রথম সংখ্যা' },
  { key: 'cube_minus_n', d: 5, f: (a) => a ** 3 - a, a: [3, 9], en: (a) => `${a}³ − ${a} = ${a ** 3 - a}`, ruleEn: 'second number = (first number)³ − first number', ruleBn: 'দ্বিতীয় সংখ্যা = (প্রথম সংখ্যা)³ − প্রথম সংখ্যা' },
  { key: 'twice_square', d: 5, f: (a) => 2 * a * a, a: [3, 12], en: (a) => `2 × ${a}² = ${2 * a * a}`, ruleEn: 'second number = 2 × (first number)²', ruleBn: 'দ্বিতীয় সংখ্যা = 2 × (প্রথম সংখ্যা)²' },
];
const timesRel = (k) => ({ key: 'ratio', name: `times_${k}`, d: 3, f: (a) => k * a, a: [3, 19], en: (a) => `${a} × ${k} = ${k * a}`, ruleEn: `second number = first number × ${k}`, ruleBn: `দ্বিতীয় সংখ্যা = প্রথম সংখ্যা × ${k}` });
const PAIR_KEYS = [
  ...RELS.map((r) => [r.key, ([a, b]) => b === r.f(a)]),
  ['ratio', ([a, b]) => b / a],
  ['divisible', ([a, b]) => b % a === 0],
  ['difference', ([a, b]) => b - a],
  ['sum', ([a, b]) => a + b],
];

function numberPairOdd(level = pick([3, 3, 4, 4, 5])) {
  const rel = level === 3 && pick([true, false]) ? timesRel(ri(3, 9)) : pick(RELS.filter((r) => r.d === level));
  if (!rel) return null;
  const as = sample([...Array(rel.a[1] - rel.a[0] + 1).keys()].map((i) => i + rel.a[0]), 4);
  if (as.length < 4) return null;
  const group = as.slice(0, 3).map((a) => [a, rel.f(a)]);
  const oa = as[3];
  const sib = pick(RELS.filter((r) => r.key !== rel.key));
  const ob = pick([rel.f(oa) + 1, rel.f(oa) - 1, rel.f(oa) + 2, sib.f(oa)]);
  if (ob <= 0 || ob === rel.f(oa)) return null;
  const odd = [oa, ob];
  const a = arrange(group, odd, PAIR_KEYS, rel.key);
  if (!a) return null;
  const [x, y] = a.list[a.answer];
  const g = a.list.filter((_, i) => i !== a.answer);
  const show = ([p, q]) => `(${p}, ${q})`;
  return assemble({
    pattern: 'number_pair_odd', difficulty: level, tags: ['numbers', 'pairs', rel.name ?? rel.key],
    list: a.list, answer: a.answer, shown: (p) => T(show(p), show(p)),
    steps: [
      T(`Find the rule from the pairs: ${g.map(([p]) => rel.en(p)).join(', ')}. Rule: ${rel.ruleEn}.`, `জোড়গুলি থেকে নিয়ম বের করো: ${g.map(([p]) => rel.en(p)).join(', ')}। নিয়ম: ${rel.ruleBn}।`),
      T(`For ${show([x, y])} the rule gives ${rel.en(x)}, but the pair has ${y}.`, `${show([x, y])} জোড়ায় নিয়ম অনুযায়ী ${rel.en(x)} হওয়ার কথা, কিন্তু আছে ${y}।`),
      T(`So ${show([x, y])} is the odd one out.`, `তাই ${show([x, y])} হল বেমানান।`),
    ],
    shortcut: T('Try the common links in order: × k, square, cube, then square or cube ± 1 (or ± the number). Check the rule on all four pairs.', 'চেনা সম্পর্কগুলি এই ক্রমে চেষ্টা করো: × k, বর্গ, ঘন, তারপর বর্গ বা ঘন ± 1 (বা ± সংখ্যাটি)। নিয়মটি চারটি জোড়াতেই মিলিয়ে দেখো।'),
    trap: ([p, q]) => T(`${show([p, q])} fits the rule: ${rel.en(p)}.`, `${show([p, q])} নিয়ম মানে: ${rel.en(p)}।`),
  });
}

// ═════════════════════ 4. letter_gap_odd ═════════════════════
function groupFrom(start, gaps) {
  if (start == null) return null;
  let p = start;
  const out = [chr(p)];
  for (const g of gaps) {
    p += g;
    if (p < 1 || p > 26) return null;
    out.push(chr(p));
  }
  return out.join('');
}
const sgn = (g) => (g > 0 ? `+${g}` : `−${-g}`);
const LETTER_GAP_VARIANTS = { equal_forward: 2, equal_backward: 3, mixed: 3, growing: 4 };

function letterGapOdd(variant = pick(Object.keys(LETTER_GAP_VARIANTS))) {
  const d = LETTER_GAP_VARIANTS[variant];
  let sig;
  let oddSig;
  if (variant === 'equal_forward') {
    const k = ri(1, 5);
    sig = [k, k];
    oddSig = pick([[k, k + 1], [k + 1, k], ...(k > 1 ? [[k, k - 1], [k - 1, k]] : [])]);
  } else if (variant === 'equal_backward') {
    const k = ri(1, 4);
    sig = [-k, -k];
    oddSig = pick([[-k, -k - 1], [-k - 1, -k], [k, k]]);
  } else if (variant === 'mixed') {
    const [k1, k2] = sample([1, 2, 3, 4], 2);
    sig = [k1, k2];
    oddSig = pick([[k2, k1], [k1, k1], [k2, k2]]);
  } else {
    const k = ri(1, 2);
    sig = [k, k + 1, k + 2];
    oddSig = pick([[k, k + 2, k + 3], [k, k + 1, k + 1], [k + 1, k + 1, k + 2], [k, k, k]]);
  }
  const span = (s) => s.reduce((a, b) => a + b, 0);
  const startFor = (s) => { const lo = 1 + Math.max(0, -Math.min(0, ...s.map((_, i) => span(s.slice(0, i + 1))))); const hi = 26 - Math.max(0, ...s.map((_, i) => span(s.slice(0, i + 1)))); return hi >= lo ? ri(lo, hi) : null; };
  const group = distinct(3, () => groupFrom(startFor(sig), sig));
  const odd = groupFrom(startFor(oddSig), oddSig);
  if (!group || group.includes(null) || !odd || group.includes(odd)) return null;
  const a = arrange(group, odd, LETTER_GROUP_KEYS, 'gaps');
  if (!a) return null;
  const x = a.list[a.answer];
  const g = a.list.filter((_, i) => i !== a.answer);
  const walk = (w) => w.split('').map((c) => `${c}(${pos(c)})`).join(' → ');
  const gapText = (w) => gapsOf(w).map(sgn).join(', ');
  return assemble({
    pattern: 'letter_gap_odd', difficulty: d, tags: ['letters', 'gaps', variant],
    list: a.list, answer: a.answer, shown: (w) => T(w, w),
    steps: [
      T(`Write the position of each letter: ${g.map((w) => `${w}: ${walk(w)}`).join('; ')}.`, `প্রতিটি বর্ণের ক্রমিক স্থান লেখো: ${g.map((w) => `${w}: ${walk(w)}`).join('; ')}।`),
      T(`These three move by ${gapText(g[0])} each time.`, `এই তিনটিতে প্রতিবার সরণ ${gapText(g[0])}।`),
      T(`${x}: ${walk(x)} moves by ${gapText(x)}, so ${x} is the odd one out.`, `${x}: ${walk(x)} — এখানে সরণ ${gapText(x)}, তাই ${x} হল বেমানান।`),
    ],
    shortcut: T('Remember E = 5, J = 10, O = 15, T = 20, Y = 25 (EJOTY). From these anchors you can count any gap in a second.', 'মনে রাখো E = 5, J = 10, O = 15, T = 20, Y = 25 (EJOTY)। এই খুঁটিগুলি থেকে যেকোনো ফাঁক মুহূর্তে গোনা যায়।'),
    trap: (w) => T(`${w} has the same gaps (${gapText(w)}) as the others.`, `${w}-এর ফাঁকও (${gapText(w)}) বাকিগুলির মতোই।`),
  });
}

// ═════════════════════ 5. letter_position_odd ═════════════════════
const LETTER_POS_VARIANTS = { vowel: 2, opposite_pair: 3, multiple_of_5: 4, square_position: 4, multiple_of_3: 4 };
const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const PAIR_LETTER_KEYS = [
  ['position_sum', (w) => pos(w[0]) + pos(w[1])],
  ['gap', (w) => pos(w[1]) - pos(w[0])],
  ['vowel_count', vowelCount],
  ['starts_with_vowel', (w) => isVowel(w[0])],
];

function letterPositionOdd(variant = pick(Object.keys(LETTER_POS_VARIANTS))) {
  const d = LETTER_POS_VARIANTS[variant];
  if (variant === 'opposite_pair') {
    const firsts = sample([...Array(12).keys()].map((i) => i + 1), 4); // A..L
    const group = firsts.slice(0, 3).map((p) => chr(p) + chr(27 - p));
    const p = firsts[3];
    const q = 27 - p + pick([1, -1, 2, -2]);
    if (q <= p || q > 26) return null;
    const odd = chr(p) + chr(q);
    const a = arrange(group, odd, PAIR_LETTER_KEYS, 'position_sum');
    if (!a) return null;
    const x = a.list[a.answer];
    const g = a.list.filter((_, i) => i !== a.answer);
    const sumText = (w) => `${w[0]}(${pos(w[0])}) + ${w[1]}(${pos(w[1])}) = ${pos(w[0]) + pos(w[1])}`;
    return assemble({
      pattern: 'letter_position_odd', difficulty: d, tags: ['letters', 'opposite_letters'],
      list: a.list, answer: a.answer, shown: (w) => T(w, w),
      steps: [
        T(`Add the positions in each pair: ${g.map(sumText).join('; ')}.`, `প্রতিটি জোড়ার বর্ণের ক্রমিক স্থান যোগ করো: ${g.map(sumText).join('; ')}।`),
        T(`A sum of 27 means the two letters are opposites (A–Z, B–Y, C–X ...). But ${sumText(x)}, not 27.`, `যোগফল 27 মানে বর্ণ দুটি পরস্পরের বিপরীত (A–Z, B–Y, C–X ...)। কিন্তু ${sumText(x)}, 27 নয়।`),
        T(`So ${x} is the odd one out.`, `তাই ${x} হল বেমানান।`),
      ],
      shortcut: T('Opposite letters always add up to 27: if you know one letter’s position p, its opposite is at 27 − p.', 'বিপরীত বর্ণের ক্রমিক স্থানের যোগফল সবসময় 27: একটি বর্ণের স্থান p হলে তার বিপরীতটি 27 − p স্থানে।'),
      trap: (w) => T(`${w} is a pair of opposite letters (sum 27).`, `${w} বিপরীত বর্ণের জোড়া (যোগফল 27)।`),
    });
  }
  const test = {
    vowel: isVowel,
    multiple_of_5: (c) => pos(c) % 5 === 0,
    square_position: (c) => isSquare(pos(c)),
    multiple_of_3: (c) => pos(c) % 3 === 0,
  }[variant];
  const yes = ALPHA.filter(test);
  const no = ALPHA.filter((c) => !test(c));
  const group = sample(yes, 3);
  const odd = pick(no);
  const a = arrange(group, odd, SINGLE_LETTER_KEYS, variant === 'vowel' ? 'vowel' : variant);
  if (!a) return null;
  const x = a.list[a.answer];
  const g = a.list.filter((_, i) => i !== a.answer);
  const at = (c) => `${c} = ${pos(c)}`;
  const facts = {
    vowel: [T(`${listEn(g)} are vowels (A, E, I, O, U).`, `${listBn(g)} — তিনটিই স্বরবর্ণ (A, E, I, O, U)।`), T(`${x} is a consonant.`, `${x} একটি ব্যঞ্জনবর্ণ।`)],
    multiple_of_5: [T(`Positions: ${g.map(at).join(', ')}: all multiples of 5 (E J O T Y).`, `ক্রমিক স্থান: ${g.map(at).join(', ')} — সবই 5-এর গুণিতক (E J O T Y)।`), T(`${at(x)}, which is not a multiple of 5.`, `${at(x)}, যা 5-এর গুণিতক নয়।`)],
    square_position: [T(`Positions: ${g.map(at).join(', ')}: all perfect squares (A = 1, D = 4, I = 9, P = 16, Y = 25).`, `ক্রমিক স্থান: ${g.map(at).join(', ')} — সবই পূর্ণবর্গ (A = 1, D = 4, I = 9, P = 16, Y = 25)।`), T(`${at(x)}, which is not a perfect square.`, `${at(x)}, যা পূর্ণবর্গ নয়।`)],
    multiple_of_3: [T(`Positions: ${g.map(at).join(', ')}: all multiples of 3 (C F I L O R U X).`, `ক্রমিক স্থান: ${g.map(at).join(', ')} — সবই 3-এর গুণিতক (C F I L O R U X)।`), T(`${at(x)}, which is not a multiple of 3.`, `${at(x)}, যা 3-এর গুণিতক নয়।`)],
  }[variant];
  return assemble({
    pattern: 'letter_position_odd', difficulty: d, tags: ['letters', 'letter_position', variant],
    list: a.list, answer: a.answer, shown: (c) => T(c, c),
    steps: [...facts, T(`So ${x} is the odd one out.`, `তাই ${x} হল বেমানান।`)],
    shortcut: T('For single letters, first check vowel / consonant, then write the positions and look for multiples of 5 (EJOTY), multiples of 3 or perfect squares.', 'একক বর্ণে আগে স্বর/ব্যঞ্জন দেখো, তারপর ক্রমিক স্থান লিখে 5-এর গুণিতক (EJOTY), 3-এর গুণিতক বা পূর্ণবর্গ খোঁজো।'),
  });
}

// ═════════════════════ 6. word_category_odd ═════════════════════
// Hand-checked fact bank. Each word sits in exactly ONE category, and only words whose
// category is beyond doubt are listed (no tomato, brinjal, papaya, raw banana, bat,
// whale, Pluto, harmonium ...). Categories with fewer than 3 words only supply odd ones.
const W = (en, bn) => ({ en, bn });
const WORD_DOMAINS = [
  {
    key: 'fruit_vegetable', d: 1,
    cats: [
      { key: 'fruit', en: 'fruits', bn: 'ফল', one: W('a fruit', 'একটি ফল'), words: [W('Mango', 'আম'), W('Apple', 'আপেল'), W('Guava', 'পেয়ারা'), W('Orange', 'কমলালেবু'), W('Grapes', 'আঙুর'), W('Pineapple', 'আনারস'), W('Litchi', 'লিচু')] },
      { key: 'vegetable', en: 'vegetables', bn: 'সবজি', one: W('a vegetable', 'একটি সবজি'), words: [W('Potato', 'আলু'), W('Cabbage', 'বাঁধাকপি'), W('Cauliflower', 'ফুলকপি'), W('Spinach', 'পালংশাক'), W('Radish', 'মুলো'), W('Carrot', 'গাজর'), W('Onion', 'পেঁয়াজ')] },
    ],
  },
  {
    key: 'animals', d: 1,
    cats: [
      { key: 'mammal', en: 'mammals', bn: 'স্তন্যপায়ী প্রাণী', one: W('a mammal', 'একটি স্তন্যপায়ী প্রাণী'), words: [W('Cow', 'গরু'), W('Goat', 'ছাগল'), W('Horse', 'ঘোড়া'), W('Dog', 'কুকুর'), W('Buffalo', 'মোষ'), W('Sheep', 'ভেড়া'), W('Cat', 'বিড়াল')] },
      { key: 'bird', en: 'birds', bn: 'পাখি', one: W('a bird', 'একটি পাখি'), words: [W('Sparrow', 'চড়ুই'), W('Crow', 'কাক'), W('Parrot', 'টিয়া'), W('Pigeon', 'পায়রা'), W('Eagle', 'ঈগল'), W('Peacock', 'ময়ূর'), W('Kingfisher', 'মাছরাঙা')] },
      { key: 'insect', en: 'insects', bn: 'পতঙ্গ', one: W('an insect', 'একটি পতঙ্গ'), words: [W('Ant', 'পিঁপড়ে'), W('Bee', 'মৌমাছি'), W('Butterfly', 'প্রজাপতি'), W('Mosquito', 'মশা'), W('Housefly', 'মাছি'), W('Grasshopper', 'ফড়িং')] },
      { key: 'reptile', en: 'reptiles', bn: 'সরীসৃপ', one: W('a reptile', 'একটি সরীসৃপ'), words: [W('Snake', 'সাপ'), W('Lizard', 'টিকটিকি'), W('Crocodile', 'কুমির'), W('Tortoise', 'কচ্ছপ')] },
    ],
  },
  {
    key: 'state_or_capital', d: 2,
    cats: [
      { key: 'state', en: 'states of India', bn: 'ভারতের রাজ্য', one: W('a state', 'একটি রাজ্য'), words: [W('Bihar', 'বিহার'), W('Assam', 'অসম'), W('Odisha', 'ওড়িশা'), W('Kerala', 'কেরালা'), W('Gujarat', 'গুজরাট'), W('Rajasthan', 'রাজস্থান'), W('Tripura', 'ত্রিপুরা'), W('Jharkhand', 'ঝাড়খণ্ড')] },
      { key: 'capital', en: 'state capitals', bn: 'রাজ্যের রাজধানী', one: W('a state capital', 'একটি রাজ্যের রাজধানী'), words: [W('Patna', 'পাটনা'), W('Dispur', 'দিসপুর'), W('Bhubaneswar', 'ভুবনেশ্বর'), W('Jaipur', 'জয়পুর'), W('Bhopal', 'ভোপাল'), W('Lucknow', 'লখনউ'), W('Ranchi', 'রাঁচি'), W('Agartala', 'আগরতলা')] },
    ],
  },
  {
    key: 'measure_units', d: 2,
    cats: [
      { key: 'length', en: 'units of length', bn: 'দৈর্ঘ্যের একক', one: W('a unit of length', 'দৈর্ঘ্যের একক'), words: [W('Metre', 'মিটার'), W('Kilometre', 'কিলোমিটার'), W('Centimetre', 'সেন্টিমিটার'), W('Inch', 'ইঞ্চি'), W('Mile', 'মাইল'), W('Yard', 'গজ')] },
      { key: 'mass', en: 'units of mass', bn: 'ভরের একক', one: W('a unit of mass', 'ভরের একক'), words: [W('Kilogram', 'কিলোগ্রাম'), W('Gram', 'গ্রাম'), W('Tonne', 'টন'), W('Quintal', 'কুইন্টাল'), W('Milligram', 'মিলিগ্রাম')] },
      { key: 'time', en: 'units of time', bn: 'সময়ের একক', one: W('a unit of time', 'সময়ের একক'), words: [W('Second', 'সেকেন্ড'), W('Minute', 'মিনিট'), W('Hour', 'ঘণ্টা')] },
      { key: 'volume', en: 'units of volume', bn: 'আয়তনের একক', one: W('a unit of volume', 'আয়তনের একক'), words: [W('Litre', 'লিটার'), W('Millilitre', 'মিলিলিটার'), W('Gallon', 'গ্যালন')] },
    ],
  },
  {
    key: 'rivers_mountains', d: 2,
    cats: [
      { key: 'river', en: 'rivers', bn: 'নদী', one: W('a river', 'একটি নদী'), words: [W('Ganga', 'গঙ্গা'), W('Yamuna', 'যমুনা'), W('Brahmaputra', 'ব্রহ্মপুত্র'), W('Damodar', 'দামোদর'), W('Teesta', 'তিস্তা'), W('Ajay', 'অজয়')] },
      { key: 'mountain', en: 'mountain ranges', bn: 'পর্বতশ্রেণি', one: W('a mountain range', 'একটি পর্বতশ্রেণি'), words: [W('Himalaya', 'হিমালয়'), W('Aravalli', 'আরাবল্লি'), W('Vindhya', 'বিন্ধ্য'), W('Satpura', 'সাতপুরা')] },
    ],
  },
  {
    key: 'instruments', d: 3,
    cats: [
      { key: 'string', en: 'string instruments', bn: 'তারের বাদ্যযন্ত্র', one: W('a string instrument', 'তারের বাদ্যযন্ত্র'), words: [W('Sitar', 'সেতার'), W('Violin', 'বেহালা'), W('Guitar', 'গিটার'), W('Sarod', 'সরোদ'), W('Veena', 'বীণা')] },
      { key: 'wind', en: 'wind instruments (played by blowing)', bn: 'ফুঁ দিয়ে বাজানো বাদ্যযন্ত্র', one: W('a wind instrument', 'ফুঁ দিয়ে বাজানো বাদ্যযন্ত্র'), words: [W('Flute', 'বাঁশি'), W('Shehnai', 'সানাই'), W('Trumpet', 'ট্রাম্পেট'), W('Saxophone', 'স্যাক্সোফোন'), W('Clarinet', 'ক্ল্যারিনেট')] },
      { key: 'percussion', en: 'percussion instruments (played by striking)', bn: 'আঘাত করে বাজানো তালবাদ্য', one: W('a percussion instrument', 'আঘাত করে বাজানো তালবাদ্য'), words: [W('Tabla', 'তবলা'), W('Drum', 'ড্রাম'), W('Dhol', 'ঢোল'), W('Mridangam', 'মৃদঙ্গম')] },
    ],
  },
  {
    key: 'sky', d: 3,
    cats: [
      { key: 'inner_planet', en: 'inner (rocky) planets', bn: 'অভ্যন্তরীণ (পাথুরে) গ্রহ', one: W('an inner planet', 'অভ্যন্তরীণ গ্রহ'), words: [W('Mercury', 'বুধ'), W('Venus', 'শুক্র'), W('Earth', 'পৃথিবী'), W('Mars', 'মঙ্গল')] },
      { key: 'outer_planet', en: 'outer planets', bn: 'বহিঃস্থ গ্রহ', one: W('an outer planet', 'বহিঃস্থ গ্রহ'), words: [W('Jupiter', 'বৃহস্পতি'), W('Saturn', 'শনি'), W('Uranus', 'ইউরেনাস'), W('Neptune', 'নেপচুন')] },
      { key: 'moon', en: 'moons (natural satellites)', bn: 'উপগ্রহ (প্রাকৃতিক উপগ্রহ)', one: W('a natural satellite, not a planet', 'উপগ্রহ, গ্রহ নয়'), words: [W('Moon', 'চাঁদ'), W('Titan', 'টাইটান'), W('Ganymede', 'গ্যানিমিড'), W('Europa', 'ইউরোপা'), W('Phobos', 'ফোবোস')] },
    ],
  },
  {
    key: 'physics_units', d: 4,
    cats: [
      { key: 'energy', en: 'units of energy (work)', bn: 'শক্তির (কার্যের) একক', one: W('a unit of energy', 'শক্তির একক'), words: [W('Joule', 'জুল'), W('Erg', 'আর্গ'), W('Calorie', 'ক্যালোরি'), W('Kilowatt-hour', 'কিলোওয়াট-ঘণ্টা'), W('Electron volt', 'ইলেকট্রন ভোল্ট')] },
      { key: 'power', en: 'units of power', bn: 'ক্ষমতার একক', one: W('a unit of power', 'ক্ষমতার একক'), words: [W('Watt', 'ওয়াট'), W('Kilowatt', 'কিলোওয়াট'), W('Horsepower', 'অশ্বক্ষমতা')] },
      { key: 'force', en: 'units of force', bn: 'বলের একক', one: W('a unit of force', 'বলের একক'), words: [W('Newton', 'নিউটন'), W('Dyne', 'ডাইন')] },
      { key: 'pressure', en: 'units of pressure', bn: 'চাপের একক', one: W('a unit of pressure', 'চাপের একক'), words: [W('Pascal', 'প্যাসকাল'), W('Bar', 'বার')] },
    ],
  },
  {
    key: 'peninsular_rivers', d: 4,
    cats: [
      { key: 'east_flowing', en: 'east-flowing rivers (fall into the Bay of Bengal)', bn: 'পূর্ববাহিনী নদী (বঙ্গোপসাগরে পড়ে)', one: W('an east-flowing river (it falls into the Bay of Bengal)', 'পূর্ববাহিনী নদী (বঙ্গোপসাগরে পড়ে)'), words: [W('Godavari', 'গোদাবরী'), W('Krishna', 'কৃষ্ণা'), W('Kaveri', 'কাবেরী'), W('Mahanadi', 'মহানদী')] },
      { key: 'west_flowing', en: 'west-flowing rivers (fall into the Arabian Sea)', bn: 'পশ্চিমবাহিনী নদী (আরব সাগরে পড়ে)', one: W('a west-flowing river (it falls into the Arabian Sea)', 'পশ্চিমবাহিনী নদী (আরব সাগরে পড়ে)'), words: [W('Narmada', 'নর্মদা'), W('Tapi', 'তাপ্তি'), W('Mahi', 'মাহী')] },
    ],
  },
];

/** Category of a word in the bank (by English text), or undefined. */
const WORD_INDEX = new Map();
for (const dom of WORD_DOMAINS) for (const c of dom.cats) for (const w of c.words) WORD_INDEX.set(w.en, { domain: dom.key, cat: c.key });

function wordCategoryOdd(domain = pick(WORD_DOMAINS)) {
  const dom = typeof domain === 'string' ? WORD_DOMAINS.find((x) => x.key === domain) : domain;
  const main = pick(dom.cats.filter((c) => c.words.length >= 3));
  const other = pick(dom.cats.filter((c) => c !== main));
  const group = sample(main.words, 3);
  const odd = pick(other.words);
  const list = shuffle([...group, odd]);
  // The answer is computed from the bank: the one word whose category differs from the other three.
  const answer = soleOdd(list, [['category', (w) => WORD_INDEX.get(w.en).cat]]);
  if (answer < 0 || list[answer] !== odd) return null;
  const g = list.filter((_, i) => i !== answer);
  return assemble({
    pattern: 'word_category_odd', difficulty: dom.d, tags: ['words', dom.key],
    list, answer, shown: (w) => T(w.en, w.bn),
    steps: [
      T(`${listEn(g.map((w) => w.en))} are all ${main.en}.`, `${listBn(g.map((w) => w.bn))} — তিনটিই ${main.bn}।`),
      T(`${odd.en} is ${other.one.en}, so ${odd.en} is the odd one out.`, `${odd.bn} হল ${other.one.bn}, তাই ${odd.bn} বেমানান।`),
    ],
    shortcut: T('Name the group in two or three words ("units of energy", "string instruments"). The word that does not fit the name is the answer.', 'দলটির একটা নাম দাও দু-তিন শব্দে ("শক্তির একক", "তারের বাদ্যযন্ত্র")। যে শব্দটি সেই নামে খাপ খায় না, সেটিই উত্তর।'),
    trap: (w) => T(`${w.en} is also one of the ${main.en}.`, `${alsoBn(w.bn)} ${main.bn}।`),
  });
}

// ═════════════════════ 7. word_pair_odd ═════════════════════
const P = (aEn, aBn, bEn, bBn) => ({ a: W(aEn, aBn), b: W(bEn, bBn) });
const PAIR_BANKS = [
  {
    key: 'state_capital', d: 3,
    relEn: 'state – its capital', relBn: 'রাজ্য – তার রাজধানী',
    wrongEn: (p, b) => `the capital of ${p.a.en} is ${p.b.en}, not ${b.en}`, wrongBn: (p, b) => `${poss(p.a.bn)} রাজধানী ${p.b.bn}, ${b.bn} নয়`,
    pairs: [
      P('Bihar', 'বিহার', 'Patna', 'পাটনা'), P('Odisha', 'ওড়িশা', 'Bhubaneswar', 'ভুবনেশ্বর'), P('Assam', 'অসম', 'Dispur', 'দিসপুর'),
      P('West Bengal', 'পশ্চিমবঙ্গ', 'Kolkata', 'কলকাতা'), P('Kerala', 'কেরালা', 'Thiruvananthapuram', 'তিরুবনন্তপুরম'), P('Tamil Nadu', 'তামিলনাড়ু', 'Chennai', 'চেন্নাই'),
      P('Karnataka', 'কর্ণাটক', 'Bengaluru', 'বেঙ্গালুরু'), P('Maharashtra', 'মহারাষ্ট্র', 'Mumbai', 'মুম্বই'), P('Gujarat', 'গুজরাট', 'Gandhinagar', 'গান্ধীনগর'),
      P('Rajasthan', 'রাজস্থান', 'Jaipur', 'জয়পুর'), P('Madhya Pradesh', 'মধ্যপ্রদেশ', 'Bhopal', 'ভোপাল'), P('Uttar Pradesh', 'উত্তরপ্রদেশ', 'Lucknow', 'লখনউ'),
      P('Jharkhand', 'ঝাড়খণ্ড', 'Ranchi', 'রাঁচি'), P('Tripura', 'ত্রিপুরা', 'Agartala', 'আগরতলা'), P('Meghalaya', 'মেঘালয়', 'Shillong', 'শিলং'),
      P('Manipur', 'মণিপুর', 'Imphal', 'ইম্ফল'), P('Sikkim', 'সিকিম', 'Gangtok', 'গ্যাংটক'), P('Telangana', 'তেলেঙ্গানা', 'Hyderabad', 'হায়দরাবাদ'),
      P('Chhattisgarh', 'ছত্তিশগড়', 'Raipur', 'রায়পুর'), P('Goa', 'গোয়া', 'Panaji', 'পানাজি'), P('Nagaland', 'নাগাল্যান্ড', 'Kohima', 'কোহিমা'),
      P('Mizoram', 'মিজোরাম', 'Aizawl', 'আইজল'), P('Arunachal Pradesh', 'অরুণাচল প্রদেশ', 'Itanagar', 'ইটানগর'),
    ],
  },
  {
    key: 'country_currency', d: 3,
    relEn: 'country – its currency', relBn: 'দেশ – তার মুদ্রা',
    wrongEn: (p, b) => `the currency of ${/^(USA|United)/.test(p.a.en) ? 'the ' : ''}${p.a.en} is the ${p.b.en}, not the ${b.en}`, wrongBn: (p, b) => `${poss(p.a.bn)} মুদ্রা ${p.b.bn}, ${b.bn} নয়`,
    pairs: [
      P('India', 'ভারত', 'Rupee', 'রুপি'), P('Japan', 'জাপান', 'Yen', 'ইয়েন'), P('China', 'চিন', 'Yuan', 'ইউয়ান'),
      P('USA', 'মার্কিন যুক্তরাষ্ট্র', 'Dollar', 'ডলার'), P('United Kingdom', 'যুক্তরাজ্য', 'Pound', 'পাউন্ড'), P('Russia', 'রাশিয়া', 'Rouble', 'রুবল'),
      P('Bangladesh', 'বাংলাদেশ', 'Taka', 'টাকা'), P('Thailand', 'থাইল্যান্ড', 'Baht', 'বাত'), P('South Korea', 'দক্ষিণ কোরিয়া', 'Won', 'ওন'),
      P('Bhutan', 'ভুটান', 'Ngultrum', 'এনগুলট্রাম'), P('Saudi Arabia', 'সৌদি আরব', 'Riyal', 'রিয়াল'), P('France', 'ফ্রান্স', 'Euro', 'ইউরো'),
      P('Germany', 'জার্মানি', 'Euro', 'ইউরো'),
    ],
  },
  {
    key: 'musician_instrument', d: 4,
    relEn: 'musician – the instrument he is famous for', relBn: 'শিল্পী – যে বাদ্যযন্ত্রের জন্য তিনি বিখ্যাত',
    wrongEn: (p, b) => `${p.a.en} is famous for the ${p.b.en}, not the ${b.en}`, wrongBn: (p, b) => `${p.a.bn} বিখ্যাত ${poss(p.b.bn)} জন্য, ${poss(b.bn)} জন্য নয়`,
    pairs: [
      P('Ravi Shankar', 'রবিশঙ্কর', 'Sitar', 'সেতার'), P('Nikhil Banerjee', 'নিখিল বন্দ্যোপাধ্যায়', 'Sitar', 'সেতার'), P('Zakir Hussain', 'জাকির হুসেন', 'Tabla', 'তবলা'),
      P('Bismillah Khan', 'বিসমিল্লা খান', 'Shehnai', 'সানাই'), P('Hariprasad Chaurasia', 'হরিপ্রসাদ চৌরাসিয়া', 'Flute', 'বাঁশি'), P('Amjad Ali Khan', 'আমজাদ আলি খান', 'Sarod', 'সরোদ'),
      P('Ali Akbar Khan', 'আলি আকবর খান', 'Sarod', 'সরোদ'), P('Shivkumar Sharma', 'শিবকুমার শর্মা', 'Santoor', 'সন্তুর'),
    ],
  },
];

function wordPairOdd(bank = pick(PAIR_BANKS)) {
  const B = typeof bank === 'string' ? PAIR_BANKS.find((x) => x.key === bank) : bank;
  const four = sample(B.pairs, 4);
  const [p1, p2, p3, p4] = four;
  // The fourth left-hand item gets a right-hand item that belongs to someone else.
  const wrongB = pick(B.pairs.filter((p) => !four.some((f) => f.b.en === p.b.en))).b;
  const items = shuffle([{ a: p1.a, b: p1.b }, { a: p2.a, b: p2.b }, { a: p3.a, b: p3.b }, { a: p4.a, b: wrongB }]);
  // Compute the answer from the bank: the only pair that is not a true fact.
  const truth = (it) => B.pairs.some((p) => p.a.en === it.a.en && p.b.en === it.b.en);
  const falseIdx = items.map((it, i) => (truth(it) ? -1 : i)).filter((i) => i >= 0);
  if (falseIdx.length !== 1) return null;
  const answer = falseIdx[0];
  const x = items[answer];
  const realX = B.pairs.find((p) => p.a.en === x.a.en);
  const g = items.filter((_, i) => i !== answer);
  const show = (it) => T(`${it.a.en} – ${it.b.en}`, `${it.a.bn} – ${it.b.bn}`);
  return assemble({
    pattern: 'word_pair_odd', difficulty: B.d, tags: ['words', 'pairs', B.key],
    list: items, answer, shown: show, sep: '; ',
    steps: [
      T(`Each pair should be ${B.relEn}. ${g.map((it) => show(it).en).join(', ')} are correct.`, `প্রতিটি জোড়া হওয়ার কথা ${B.relBn}। ${g.map((it) => show(it).bn).join(', ')} — এগুলি ঠিক।`),
      T(`But ${B.wrongEn(realX, x.b)}.`, `কিন্তু ${B.wrongBn(realX, x.b)}।`),
      T(`So ${show(x).en} is the odd one out.`, `তাই ${show(x).bn} হল বেমানান।`),
    ],
    shortcut: T('First name the link in one line using the pair you are surest of, then test every pair with that same line.', 'যে জোড়াটি সম্পর্কে তুমি সবচেয়ে নিশ্চিত, তা দিয়ে সম্পর্কটি এক লাইনে বলো; তারপর সেই একই লাইনে প্রতিটি জোড়া যাচাই করো।'),
  });
}

// ───────────────────────────── export ─────────────────────────────
const GENERATORS = {
  oddNumberProperty: retry(oddNumberProperty, Object.keys(NUMBER_VARIANTS)),
  digitRuleOdd: retry(digitRuleOdd, Object.keys(DIGIT_VARIANTS)),
  numberPairOdd: retry(numberPairOdd, [3, 3, 4, 4, 5]),
  letterGapOdd: retry(letterGapOdd, Object.keys(LETTER_GAP_VARIANTS)),
  letterPositionOdd: retry(letterPositionOdd, Object.keys(LETTER_POS_VARIANTS)),
  wordCategoryOdd: retry(wordCategoryOdd, WORD_DOMAINS.map((d) => d.key)),
  wordPairOdd: retry(wordPairOdd, PAIR_BANKS.map((b) => b.key)),
};

module.exports = {
  subject: 'reasoning',
  topics: [{ topic: TOPIC, weight: 1, gens: [...Object.values(GENERATORS), GENERATORS.wordCategoryOdd, GENERATORS.oddNumberProperty] }],
  ...GENERATORS,
  // exported for tests
  _internal: {
    isPrime, isSquare, isCube, digitSum, pos, chr, oddIndices, soleOdd, poss,
    NUMBER_KEYS, EXTRA_NUMBER_RULES, numberKeysFor, LETTER_GROUP_KEYS, SINGLE_LETTER_KEYS, PAIR_LETTER_KEYS, PAIR_KEYS, RELS,
    WORD_DOMAINS, WORD_INDEX, PAIR_BANKS,
    NUMBER_VARIANTS, DIGIT_VARIANTS, LETTER_GAP_VARIANTS, LETTER_POS_VARIANTS,
  },
};
