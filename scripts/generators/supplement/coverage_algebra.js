'use strict';

/**
 * Algebra: question types for the learning patterns that had few or no questions
 * (db/patterns/quant/algebra.js): factorise and evaluate, a² + b² from a + b and a − b,
 * the value of an expression from a ratio, the x − 1/x family, dividing an equation by x,
 * and the remainder / factor theorem. See coverage_util.js for `given`.
 */

const { ri, pick, T, build, gcd } = require('../common');
const { retry, choices, plain, hint, textChoices, fracChoices, frac, withGiven } = require('./coverage_util');

const q = (pattern, difficulty, time, tags, body) => build({ topic: 'algebra', subtopic: pattern, pattern, tags, difficulty, time, ...body });
const SUP = { 1: '', 2: '²', 3: '³', 4: '⁴' };
const minus = (n) => (n < 0 ? `−${-n}` : String(n));
/** Answer format with a typographic minus sign: −3, not -3. */
const signed = (v) => T(minus(v), minus(v));

/** Polynomial in `v` from coefficients, highest power first: [1, -2, 3, -5] -> "x³ − 2x² + 3x − 5". */
function poly(coeffs, v = 'x') {
  const deg = coeffs.length - 1;
  const out = [];
  coeffs.forEach((c, i) => {
    const p = deg - i;
    if (!c) return;
    const abs = Math.abs(c);
    const body = p === 0 ? String(abs) : `${abs === 1 ? '' : abs}${v}${SUP[p]}`;
    if (!out.length) out.push(c < 0 ? `−${body}` : body);
    else out.push(`${c < 0 ? '−' : '+'} ${body}`);
  });
  return out.join(' ') || '0';
}
const evalPoly = (coeffs, x) => coeffs.reduce((acc, c) => acc * x + c, 0);
/** (x − p) for a root p; (x + 3) for the root −3. */
const factorOf = (p, v = 'x') => (p >= 0 ? `(${v} − ${p})` : `(${v} + ${-p})`);
const VARS = [['a', 'b'], ['x', 'y'], ['p', 'q'], ['m', 'n']];

// ------------------------------------------------------------------ factorise and evaluate
function factoriseAndEvaluate() {
  const variant = pick(['evaluate', 'evaluate', 'which_factor']);
  const p = ri(-9, 9);
  const r = ri(-9, 9);
  if (!p || !r || p === r || p + r === 0) return null;
  const B = -(p + r);
  const C = p * r;
  const P = 'factorise_and_evaluate';
  const expr = poly([1, B, C]);
  if (variant === 'evaluate') {
    const v = ri(2, 15);
    if (v === p || v === r) return null;
    const ans = (v - p) * (v - r);
    const bracket = (root) => `(${v} ${root >= 0 ? '−' : '+'} ${Math.abs(root)})`;
    return withGiven(q(P, 2, 45, ['factorisation', 'substitution'], {
      stem: T(`If x = ${v}, find the value of ${expr}.`, `x = ${v} হলে ${expr}-এর মান কত?`),
      ...choices(ans, signed, [
        hint(v * v + B * v - C, 'The sign of the constant term slipped.', 'ধ্রুবক পদের চিহ্ন ভুল হয়েছে।'),
        hint(v * v - B * v + C, 'The sign of the middle term slipped.', 'মাঝের পদের চিহ্ন ভুল হয়েছে।'),
      ], { neg: true }),
      steps: [
        T(`Two numbers with product ${C} and sum ${B}: ${minus(-p)} and ${minus(-r)}.`, `দুটি সংখ্যা, যাদের গুণফল ${C} এবং যোগফল ${B}: ${minus(-p)} ও ${minus(-r)}।`),
        T(`So ${expr} = ${factorOf(p)}${factorOf(r)}.`, `তাই ${expr} = ${factorOf(p)}${factorOf(r)}।`),
        T(`Put x = ${v}: ${bracket(p)}${bracket(r)} = ${minus(v - p)} × ${minus(v - r)} = ${minus(ans)}.`, `x = ${v} বসিয়ে: ${bracket(p)}${bracket(r)} = ${minus(v - p)} × ${minus(v - r)} = ${minus(ans)}।`),
      ],
      shortcut: T('Factorise first: two small brackets are easier than squaring the value.', 'আগে উৎপাদকে ভাঙো: মান বর্গ করার চেয়ে দুটি ছোট বন্ধনী সহজ।'),
    }), { variant, B, C, v });
  }
  const opts = textChoices(factorOf(p), [
    [factorOf(-p), 'The sign is reversed: a root p gives the factor (x − p).', 'চিহ্ন উল্টো: মূল p হলে উৎপাদক (x − p)।'],
    [factorOf(-r), 'The sign is reversed.', 'চিহ্ন উল্টো।'],
    [factorOf(p + r), 'The sum of the roots is not a root.', 'মূলদ্বয়ের যোগফল কোনো মূল নয়।'],
    [factorOf(-C), 'The constant term is not a root.', 'ধ্রুবক পদ কোনো মূল নয়।'],
  ].filter(([text]) => text !== factorOf(r))); // the other bracket is also a factor, never a wrong option
  if (!opts) return null;
  return withGiven(q(P, 2, 45, ['factorisation'], {
    stem: T(`Which of the following is a factor of ${expr}?`, `নিচের কোনটি ${expr}-এর একটি উৎপাদক?`),
    ...opts,
    steps: [
      T(`Split the middle term: numbers with product ${C} and sum ${B} are ${minus(-p)} and ${minus(-r)}.`, `মাঝের পদ ভাঙো: গুণফল ${C} ও যোগফল ${B} এমন সংখ্যা ${minus(-p)} ও ${minus(-r)}।`),
      T(`${expr} = ${factorOf(p)}${factorOf(r)}.`, `${expr} = ${factorOf(p)}${factorOf(r)}।`),
      T(`Of the options, ${factorOf(p)} is a factor (put x = ${minus(p)}: the value is 0).`, `বিকল্পগুলির মধ্যে ${factorOf(p)} একটি উৎপাদক (x = ${minus(p)} বসালে মান 0)।`),
    ],
    shortcut: T('(x − k) is a factor exactly when putting x = k gives 0.', 'x = k বসালে মান 0 হলে তবেই (x − k) উৎপাদক।'),
  }), { variant, B, C });
}

// ------------------------------------------------------------------ a² + b² from a + b and a − b
function sumOfSquaresFromPair() {
  const variant = pick(['squares', 'squares', 'product', 'difference_of_squares']);
  const a = ri(3, 30);
  const b = ri(1, a - 1);
  const S = a + b;
  const D = a - b;
  const [u, v] = pick(VARS);
  const P = 'sum_of_squares_from_pair';
  const given = T(`If ${u} + ${v} = ${S} and ${u} − ${v} = ${D}`, `${u} + ${v} = ${S} এবং ${u} − ${v} = ${D} হলে`);
  if (variant === 'squares') {
    return withGiven(q(P, 2, 45, ['identities', 'sum_of_squares'], {
      stem: T(`${given.en}, find ${u}² + ${v}².`, `${given.bn} ${u}² + ${v}²-এর মান কত?`),
      ...choices(a * a + b * b, plain, [
        hint(S * S + D * D, 'Forgot to halve: (a + b)² + (a − b)² = 2(a² + b²).', 'অর্ধেক করা হয়নি: (a + b)² + (a − b)² = 2(a² + b²)।'),
        hint(S * D, `That is ${u}² − ${v}².`, `এটি ${u}² − ${v}²।`),
      ]),
      steps: [
        T(`Use the identity (${u} + ${v})² + (${u} − ${v})² = 2(${u}² + ${v}²).`, `সূত্র: (${u} + ${v})² + (${u} − ${v})² = 2(${u}² + ${v}²)।`),
        T(`${S}² + ${D}² = ${S * S} + ${D * D} = ${S * S + D * D}.`, `${S}² + ${D}² = ${S * S} + ${D * D} = ${S * S + D * D}।`),
        T(`${u}² + ${v}² = ${S * S + D * D} ÷ 2 = ${a * a + b * b}.`, `${u}² + ${v}² = ${S * S + D * D} ÷ 2 = ${a * a + b * b}।`),
      ],
      shortcut: T('a² + b² = [(a + b)² + (a − b)²] ÷ 2.', 'a² + b² = [(a + b)² + (a − b)²] ÷ 2।'),
    }), { variant, S, D });
  }
  if (variant === 'product') {
    return withGiven(q(P, 3, 50, ['identities'], {
      stem: T(`${given.en}, find ${u}${v}.`, `${given.bn} ${u}${v}-এর মান কত?`),
      ...choices(a * b, plain, [
        hint((S * S - D * D) / 2, 'Divide by 4: (a + b)² − (a − b)² = 4ab.', '4 দিয়ে ভাগ করতে হবে: (a + b)² − (a − b)² = 4ab।'),
        hint(S * D, `That is ${u}² − ${v}².`, `এটি ${u}² − ${v}²।`),
      ]),
      steps: [
        T(`Use the identity (${u} + ${v})² − (${u} − ${v})² = 4${u}${v}.`, `সূত্র: (${u} + ${v})² − (${u} − ${v})² = 4${u}${v}।`),
        T(`${S * S} − ${D * D} = ${S * S - D * D}.`, `${S * S} − ${D * D} = ${S * S - D * D}।`),
        T(`${u}${v} = ${S * S - D * D} ÷ 4 = ${a * b}.`, `${u}${v} = ${S * S - D * D} ÷ 4 = ${a * b}।`),
      ],
      shortcut: T('ab = [(a + b)² − (a − b)²] ÷ 4.', 'ab = [(a + b)² − (a − b)²] ÷ 4।'),
    }), { variant, S, D });
  }
  return withGiven(q(P, 2, 35, ['identities'], {
    stem: T(`${given.en}, find ${u}² − ${v}².`, `${given.bn} ${u}² − ${v}²-এর মান কত?`),
    ...choices(S * D, plain, [
      hint(S * S - D * D, 'Squared the given sums; a² − b² is simply (a + b)(a − b).', 'দেওয়া মানগুলির বর্গ নেওয়া হয়েছে; a² − b² = (a + b)(a − b)।'),
      hint(a * a + b * b, `That is ${u}² + ${v}².`, `এটি ${u}² + ${v}²।`),
    ]),
    steps: [
      T(`Use the identity ${u}² − ${v}² = (${u} + ${v})(${u} − ${v}).`, `সূত্র: ${u}² − ${v}² = (${u} + ${v})(${u} − ${v})।`),
      T(`= ${S} × ${D}`, `= ${S} × ${D}`),
      T(`= ${S * D}`, `= ${S * D}`),
    ],
    shortcut: T('a² − b² = (a + b)(a − b): no need to find a and b.', 'a² − b² = (a + b)(a − b): a ও b আলাদা করে বের করার দরকার নেই।'),
  }), { variant, S, D });
}

// ------------------------------------------------------------------ value of an expression from a ratio
const term = (c, v) => `${c === 1 ? '' : c}${v}`;

function ratioValueOfExpression() {
  const variant = pick(['linear', 'linear', 'quadratic']);
  const p = ri(1, 9);
  const r = ri(1, 9);
  if (p === r || gcd(p, r) !== 1) return null;
  const P = 'ratio_value_of_expression';
  const ratio = T(`If x : y = ${p} : ${r}`, `x : y = ${p} : ${r} হলে`);
  if (variant === 'linear') {
    const [al, be, ga, de] = [ri(1, 7), ri(1, 7), ri(1, 7), ri(1, 7)];
    if (al * de === be * ga) return null;
    const num = al * p + be * r;
    const den = ga * p + de * r;
    const expr = `(${term(al, 'x')} + ${term(be, 'y')})/(${term(ga, 'x')} + ${term(de, 'y')})`;
    const opts = fracChoices([num, den], [
      [[al * r + be * p, ga * r + de * p], 'The ratio was turned round: x : y, not y : x.', 'অনুপাত উল্টে নেওয়া হয়েছে: x : y, y : x নয়।'],
      [[al + be, ga + de], 'x and y were both taken as 1; use the ratio.', 'x ও y দুটোকেই 1 ধরা হয়েছে; অনুপাতটি ব্যবহার করতে হবে।'],
    ]);
    if (!opts || frac(num, den) === frac(al * r + be * p, ga * r + de * p)) return null;
    return withGiven(q(P, 3, 50, ['ratio', 'substitution'], {
      stem: T(`${ratio.en}, find the value of ${expr}.`, `${ratio.bn} ${expr}-এর মান কত?`),
      ...opts,
      steps: [
        T(`Let x = ${p}k and y = ${r}k.`, `ধরি x = ${p}k এবং y = ${r}k।`),
        T(`Numerator = ${al} × ${p}k + ${be} × ${r}k = ${num}k; denominator = ${ga} × ${p}k + ${de} × ${r}k = ${den}k.`, `লব = ${al} × ${p}k + ${be} × ${r}k = ${num}k; হর = ${ga} × ${p}k + ${de} × ${r}k = ${den}k।`),
        T(`k cancels: value = ${num}/${den} = ${frac(num, den)}.`, `k কেটে যায়: মান = ${num}/${den} = ${frac(num, den)}।`),
      ],
      shortcut: T('Put x = p and y = q directly: every term has the same degree, so k cancels.', 'সরাসরি x = p ও y = q বসাও: সব পদের ঘাত সমান, তাই k কেটে যায়।'),
    }), { variant, p, r, al, be, ga, de });
  }
  const forms = [
    { en: '(x² + y²)/(x² − y²)', n: (x, y) => x * x + y * y, d: (x, y) => x * x - y * y },
    { en: '(x² + xy)/(y²)', n: (x, y) => x * x + x * y, d: (x, y) => y * y },
    { en: '(x² − y²)/(xy)', n: (x, y) => x * x - y * y, d: (x, y) => x * y },
    { en: '(2x² + y²)/(x² + 2y²)', n: (x, y) => 2 * x * x + y * y, d: (x, y) => x * x + 2 * y * y },
  ];
  const f = pick(forms);
  const num = f.n(p, r);
  const den = f.d(p, r);
  if (!num || !den) return null;
  const opts = fracChoices([num, den], [
    [[f.n(r, p), f.d(r, p)], 'The ratio was turned round: x : y, not y : x.', 'অনুপাত উল্টে নেওয়া হয়েছে: x : y, y : x নয়।'],
    [[f.n(1, 1) || 1, f.d(1, 1) || 1], 'x and y were both taken as 1; use the ratio.', 'x ও y দুটোকেই 1 ধরা হয়েছে; অনুপাতটি ব্যবহার করতে হবে।'],
  ]);
  if (!opts || frac(num, den) === frac(f.n(r, p), f.d(r, p))) return null;
  return withGiven(q(P, 4, 60, ['ratio', 'substitution'], {
    stem: T(`${ratio.en}, find the value of ${f.en}.`, `${ratio.bn} ${f.en}-এর মান কত?`),
    ...opts,
    steps: [
      T(`Let x = ${p}k and y = ${r}k; every term has degree 2, so k² cancels.`, `ধরি x = ${p}k, y = ${r}k; প্রতিটি পদের ঘাত 2, তাই k² কেটে যায়।`),
      T(`Numerator with x = ${p}, y = ${r}: ${num}; denominator: ${den}.`, `x = ${p}, y = ${r} বসিয়ে লব: ${num}; হর: ${den}।`),
      T(`Value = ${num}/${den} = ${frac(num, den)}.`, `মান = ${num}/${den} = ${frac(num, den)}।`),
    ],
    shortcut: T('Homogeneous expression: substitute the ratio terms themselves.', 'সমঘাত রাশি: অনুপাতের পদগুলিই সরাসরি বসাও।'),
  }), { variant, p, r, form: f.en });
}

// ------------------------------------------------------------------ x − 1/x family
function xMinusOneOverX() {
  const variant = pick(['square', 'square', 'fourth', 'cube']);
  const k = ri(1, 12);
  const v = pick(['x', 'a', 'p', 'm']);
  const P = 'x_minus_one_over_x';
  const sq = k * k + 2;
  const head = T(`If ${v} − 1/${v} = ${k}`, `${v} − 1/${v} = ${k} হলে`);
  if (variant === 'square') {
    return withGiven(q(P, 3, 40, ['identities', 'reciprocal'], {
      stem: T(`${head.en}, find the value of ${v}² + 1/${v}².`, `${head.bn} ${v}² + 1/${v}²-এর মান কত?`),
      ...choices(sq, plain, [
        hint(k * k - 2, 'That is the formula for x + 1/x; with a minus sign you add 2.', 'এটি x + 1/x-এর সূত্র; বিয়োগ চিহ্ন থাকলে 2 যোগ হয়।'),
        hint(k * k, 'The cross term 2 × x × 1/x = 2 was forgotten.', 'মাঝের পদ 2 × x × 1/x = 2 বাদ পড়েছে।'),
      ]),
      steps: [
        T(`Square both sides: (${v} − 1/${v})² = ${v}² − 2 + 1/${v}².`, `দুই দিক বর্গ করে: (${v} − 1/${v})² = ${v}² − 2 + 1/${v}²।`),
        T(`${k}² = ${v}² + 1/${v}² − 2.`, `${k}² = ${v}² + 1/${v}² − 2।`),
        T(`${v}² + 1/${v}² = ${k * k} + 2 = ${sq}.`, `${v}² + 1/${v}² = ${k * k} + 2 = ${sq}।`),
      ],
      shortcut: T('x − 1/x = k  ⇒  x² + 1/x² = k² + 2.', 'x − 1/x = k  ⇒  x² + 1/x² = k² + 2।'),
    }), { variant, k });
  }
  if (variant === 'fourth') {
    const ans = sq * sq - 2;
    return withGiven(q(P, 4, 60, ['identities', 'reciprocal'], {
      stem: T(`${head.en}, find the value of ${v}⁴ + 1/${v}⁴.`, `${head.bn} ${v}⁴ + 1/${v}⁴-এর মান কত?`),
      ...choices(ans, plain, [
        hint((k * k - 2) ** 2 - 2, 'Used k² − 2 in the first step; for x − 1/x it is k² + 2.', 'প্রথম ধাপে k² − 2 নেওয়া হয়েছে; x − 1/x হলে তা k² + 2।'),
        hint(sq * sq, 'The second “− 2” was forgotten.', 'দ্বিতীয়বারের “− 2” বাদ পড়েছে।'),
      ]),
      steps: [
        T(`${v}² + 1/${v}² = ${k}² + 2 = ${sq}.`, `${v}² + 1/${v}² = ${k}² + 2 = ${sq}।`),
        T(`Square again: ${v}⁴ + 1/${v}⁴ = (${v}² + 1/${v}²)² − 2.`, `আবার বর্গ করো: ${v}⁴ + 1/${v}⁴ = (${v}² + 1/${v}²)² − 2।`),
        T(`= ${sq}² − 2 = ${ans}.`, `= ${sq}² − 2 = ${ans}।`),
      ],
      shortcut: T('Climb in two steps: k² + 2, then square and subtract 2.', 'দুই ধাপে ওঠো: k² + 2, তারপর বর্গ করে 2 বিয়োগ।'),
    }), { variant, k });
  }
  const ans = k ** 3 + 3 * k;
  return withGiven(q(P, 4, 55, ['identities', 'reciprocal', 'cubes'], {
    stem: T(`${head.en}, find the value of ${v}³ − 1/${v}³.`, `${head.bn} ${v}³ − 1/${v}³-এর মান কত?`),
    ...choices(ans, plain, [
      hint(k ** 3 - 3 * k, 'For a − b the identity is a³ − b³ = (a − b)³ + 3ab(a − b); here ab = 1.', 'a − b হলে a³ − b³ = (a − b)³ + 3ab(a − b); এখানে ab = 1।'),
      hint(k ** 3, 'The 3k term was forgotten.', '3k পদটি বাদ পড়েছে।'),
    ]),
    steps: [
      T(`Use the identity ${v}³ − 1/${v}³ = (${v} − 1/${v})³ + 3 × ${v} × (1/${v}) × (${v} − 1/${v}).`, `সূত্র: ${v}³ − 1/${v}³ = (${v} − 1/${v})³ + 3 × ${v} × (1/${v}) × (${v} − 1/${v})।`),
      T(`= ${k}³ + 3 × ${k} = ${k ** 3} + ${3 * k}`, `= ${k}³ + 3 × ${k} = ${k ** 3} + ${3 * k}`),
      T(`= ${ans}`, `= ${ans}`),
    ],
    shortcut: T('x − 1/x = k  ⇒  x³ − 1/x³ = k³ + 3k.', 'x − 1/x = k  ⇒  x³ − 1/x³ = k³ + 3k।'),
  }), { variant, k });
}

// ------------------------------------------------------------------ divide the equation by x
function divideEquationTrick() {
  const variant = pick(['square', 'square', 'cube', 'fourth']);
  const k = ri(3, 15);
  const v = pick(['x', 'a', 'p', 'm']);
  const P = 'divide_equation_trick';
  const eq = `${v}² − ${k}${v} + 1 = 0`;
  const sq = k * k - 2;
  const first = T(`Divide by ${v}: ${v} − ${k} + 1/${v} = 0, so ${v} + 1/${v} = ${k}.`, `${v} দিয়ে ভাগ করো: ${v} − ${k} + 1/${v} = 0, তাই ${v} + 1/${v} = ${k}।`);
  if (variant === 'square') {
    return withGiven(q(P, 3, 50, ['identities', 'reciprocal', 'quadratic'], {
      stem: T(`If ${eq}, find the value of ${v}² + 1/${v}².`, `${eq} হলে ${v}² + 1/${v}²-এর মান কত?`),
      ...choices(sq, plain, [
        hint(k * k + 2, 'For x + 1/x = k, subtract 2 (the + 2 is for x − 1/x).', 'x + 1/x = k হলে 2 বিয়োগ হয় (+ 2 হয় x − 1/x-এ)।'),
        hint(k * k, 'The − 2 was forgotten.', '− 2 বাদ পড়েছে।'),
      ]),
      steps: [
        first,
        T(`${v}² + 1/${v}² = (${v} + 1/${v})² − 2.`, `${v}² + 1/${v}² = (${v} + 1/${v})² − 2।`),
        T(`= ${k}² − 2 = ${sq}.`, `= ${k}² − 2 = ${sq}।`),
      ],
      shortcut: T('x² − kx + 1 = 0  ⇒  x + 1/x = k (the middle coefficient).', 'x² − kx + 1 = 0  ⇒  x + 1/x = k (মাঝের সহগ)।'),
    }), { variant, k });
  }
  if (variant === 'cube') {
    const ans = k ** 3 - 3 * k;
    return withGiven(q(P, 4, 60, ['identities', 'reciprocal', 'quadratic', 'cubes'], {
      stem: T(`If ${eq}, find the value of ${v}³ + 1/${v}³.`, `${eq} হলে ${v}³ + 1/${v}³-এর মান কত?`),
      ...choices(ans, plain, [
        hint(k ** 3 + 3 * k, 'For a + b: a³ + b³ = (a + b)³ − 3ab(a + b); the 3k is subtracted.', 'a + b হলে a³ + b³ = (a + b)³ − 3ab(a + b); 3k বিয়োগ হয়।'),
        hint(k ** 3, 'The 3k term was forgotten.', '3k পদটি বাদ পড়েছে।'),
      ]),
      steps: [
        first,
        T(`${v}³ + 1/${v}³ = (${v} + 1/${v})³ − 3(${v} + 1/${v}).`, `${v}³ + 1/${v}³ = (${v} + 1/${v})³ − 3(${v} + 1/${v})।`),
        T(`= ${k ** 3} − ${3 * k} = ${ans}.`, `= ${k ** 3} − ${3 * k} = ${ans}।`),
      ],
      shortcut: T('x + 1/x = k  ⇒  x³ + 1/x³ = k³ − 3k.', 'x + 1/x = k  ⇒  x³ + 1/x³ = k³ − 3k।'),
    }), { variant, k });
  }
  const ans = sq * sq - 2;
  return withGiven(q(P, 4, 60, ['identities', 'reciprocal', 'quadratic'], {
    stem: T(`If ${eq}, find the value of ${v}⁴ + 1/${v}⁴.`, `${eq} হলে ${v}⁴ + 1/${v}⁴-এর মান কত?`),
    ...choices(ans, plain, [
      hint((k * k + 2) ** 2 - 2, 'Used k² + 2 in the first step; for x + 1/x it is k² − 2.', 'প্রথম ধাপে k² + 2 নেওয়া হয়েছে; x + 1/x হলে তা k² − 2।'),
      hint(sq * sq, 'The second “− 2” was forgotten.', 'দ্বিতীয়বারের “− 2” বাদ পড়েছে।'),
    ]),
    steps: [
      first,
      T(`${v}² + 1/${v}² = ${k}² − 2 = ${sq}.`, `${v}² + 1/${v}² = ${k}² − 2 = ${sq}।`),
      T(`${v}⁴ + 1/${v}⁴ = ${sq}² − 2 = ${ans}.`, `${v}⁴ + 1/${v}⁴ = ${sq}² − 2 = ${ans}।`),
    ],
    shortcut: T('Each squaring step subtracts 2.', 'প্রতিবার বর্গ করলে 2 বিয়োগ হয়।'),
  }), { variant, k });
}

// ------------------------------------------------------------------ remainder and factor theorem
function remainderFactorTheorem() {
  const variant = pick(['remainder_cubic', 'remainder_cubic', 'remainder_quadratic', 'factor_k']);
  const P = 'remainder_factor_theorem';
  const root = ri(-4, 4);
  if (!root) return null;
  const divisor = factorOf(root);
  if (variant === 'factor_k') {
    const [a, b] = [ri(-9, 9), ri(-9, 9)];
    const k = -(root ** 3 + a * root * root + b * root);
    if (!k || !a || !b) return null;
    const expr = `${poly([1, a, b, 0])} + k`;
    return withGiven(q(P, 4, 60, ['polynomials', 'factor_theorem'], {
      stem: T(`For what value of k is ${divisor} a factor of ${expr}?`, `k-এর কোন মানের জন্য ${divisor}, ${expr}-এর একটি উৎপাদক হবে?`),
      ...choices(k, signed, [
        hint(-k, 'The sign of k is wrong: p(a) + k = 0 gives k = −p(a).', 'k-এর চিহ্ন ভুল: p(a) + k = 0 থেকে k = −p(a)।'),
        hint(-(-(root ** 3) + a * root * root - b * root), `Substituted x = ${minus(-root)}; for ${divisor} put x = ${minus(root)}.`, `x = ${minus(-root)} বসানো হয়েছে; ${divisor}-এর জন্য x = ${minus(root)} বসাতে হবে।`),
      ], { neg: true }),
      steps: [
        T(`${divisor} is a factor when the value at x = ${minus(root)} is 0.`, `x = ${minus(root)} বসালে মান 0 হলে ${divisor} উৎপাদক।`),
        T(`${minus(root)}³ + (${minus(a)})(${minus(root)})² + (${minus(b)})(${minus(root)}) + k = ${minus(-k)} + k = 0.`, `${minus(root)}³ + (${minus(a)})(${minus(root)})² + (${minus(b)})(${minus(root)}) + k = ${minus(-k)} + k = 0।`),
        T(`k = ${minus(k)}.`, `k = ${minus(k)}।`),
      ],
      shortcut: T('Factor theorem: (x − a) is a factor ⇔ p(a) = 0.', 'উৎপাদক উপপাদ্য: (x − a) উৎপাদক ⇔ p(a) = 0।'),
    }), { variant, root, a, b });
  }
  const coeffs = variant === 'remainder_cubic' ? [1, ri(-9, 9), ri(-9, 9), ri(-9, 9)] : [1, ri(-9, 9), ri(-12, 12)];
  const rem = evalPoly(coeffs, root);
  const wrongRoot = evalPoly(coeffs, -root);
  if (rem === 0 || rem === wrongRoot) return null;
  const expr = poly(coeffs);
  const subs = coeffs.map((c, i) => {
    const p = coeffs.length - 1 - i;
    if (!c) return null;
    if (p === 0) return c < 0 ? `(${minus(c)})` : String(c);
    return `${c === 1 ? '' : `(${minus(c)})`}(${minus(root)})${SUP[p]}`;
  }).filter(Boolean).join(' + ');
  return withGiven(q(P, variant === 'remainder_cubic' ? 4 : 3, 55, ['polynomials', 'remainder_theorem'], {
    stem: T(`Find the remainder when ${expr} is divided by ${divisor}.`, `${expr}-কে ${divisor} দিয়ে ভাগ করলে ভাগশেষ কত?`),
    ...choices(rem, signed, [
      hint(wrongRoot, `Substituted x = ${minus(-root)}; for ${divisor} put x = ${minus(root)}.`, `x = ${minus(-root)} বসানো হয়েছে; ${divisor}-এর জন্য x = ${minus(root)} বসাতে হবে।`),
      hint(coeffs[coeffs.length - 1], 'The constant term alone is the remainder only for division by x.', 'শুধু x দিয়ে ভাগ করলে ধ্রুবক পদই ভাগশেষ।'),
    ], { neg: true }),
    steps: [
      T(`Remainder theorem: the remainder on dividing by ${divisor} is p(${minus(root)}).`, `ভাগশেষ উপপাদ্য: ${divisor} দিয়ে ভাগ করলে ভাগশেষ = p(${minus(root)})।`),
      T(`p(${minus(root)}) = ${subs}.`, `p(${minus(root)}) = ${subs}।`),
      T(`= ${minus(rem)}`, `= ${minus(rem)}`),
    ],
    shortcut: T('Set the divisor to 0 to get the value to substitute: x − a = 0 ⇒ x = a.', 'ভাজককে 0 ধরে বসানোর মান পাও: x − a = 0 ⇒ x = a।'),
  }), { variant, coeffs, root });
}

const MAKERS = {
  factorise_and_evaluate: factoriseAndEvaluate,
  sum_of_squares_from_pair: sumOfSquaresFromPair,
  ratio_value_of_expression: ratioValueOfExpression,
  x_minus_one_over_x: xMinusOneOverX,
  divide_equation_trick: divideEquationTrick,
  remainder_factor_theorem: remainderFactorTheorem,
};

module.exports = {
  subject: 'quant',
  topics: [{ topic: 'algebra', weight: 1, gens: Object.values(MAKERS).map((m) => retry(m)) }],
  MAKERS,
  poly,
  minus,
};
