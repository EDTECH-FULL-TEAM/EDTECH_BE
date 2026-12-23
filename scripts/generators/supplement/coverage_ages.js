'use strict';

/**
 * Problems on Ages: question types for the learning patterns that had no questions
 * (db/patterns/quant/ages.js): age when a child was born, marriage timelines, a chain of
 * multiples, years needed to reach a ratio, a family's average over time, a past and a
 * future condition together, ratios at two times (constant difference), and the father–son
 * reverse form. Every question is built from whole present ages, so each answer is a whole
 * number of years and unique. See coverage_util.js for `given`.
 */

const { ri, pick, T, build, gcd, NAMES_M, NAMES_F, names } = require('../common');
const { retry, choices, unit, hint, isInt, withGiven, ratioText } = require('./coverage_util');
const { bnOf } = require('../hard/framework');

const YEARS = unit('years', 'বছর');
const q = (pattern, difficulty, time, tags, body) => build({ topic: 'ages', subtopic: pattern, pattern, tags, difficulty, time, ...body });
const TIMES = { 2: T('twice', 'দ্বিগুণ'), 3: T('three times', 'তিন গুণ'), 4: T('four times', 'চার গুণ'), 5: T('five times', 'পাঁচ গুণ'), 6: T('six times', 'ছয় গুণ'), 7: T('seven times', 'সাত গুণ'), 8: T('eight times', 'আট গুণ') };
const PARENT = [
  { p: T('a father', 'একজন বাবা'), P: T('The father', 'বাবা'), c: T('his son', 'তাঁর ছেলে'), C: T('the son', 'ছেলে') },
  { p: T('a mother', 'একজন মা'), P: T('The mother', 'মা'), c: T('her daughter', 'তাঁর মেয়ে'), C: T('the daughter', 'মেয়ে') },
];
const cap = (s) => s[0].toUpperCase() + s.slice(1);

// ------------------------------------------------------------------ age when the child was born
function ageAtBirthGap() {
  const variant = pick(['parent_now', 'parent_now', 'times_now', 'sum_now']);
  const r = pick(PARENT);
  const P = 'age_at_birth_gap';
  const F = ri(20, 40); // parent's age when the child was born
  if (variant === 'parent_now') {
    const s = ri(2, 30);
    return withGiven(q(P, 1, 30, ['ages', 'age_gap'], {
      stem: T(`${r.P.en} was ${F} years old when ${r.c.en} was born. ${cap(r.C.en)} is now ${s} years old. How old is ${r.P.en.toLowerCase()} now?`,
        `${r.C.bn}র জন্মের সময় ${r.P.bn}র বয়স ছিল ${F} বছর। ${r.C.bn}র বয়স এখন ${s} বছর। ${r.P.bn}র বয়স এখন কত?`),
      ...choices(F + s, YEARS, [
        hint(F, 'That was the age at the birth; both have grown older since.', 'এটি জন্মের সময়ের বয়স; তারপর দুজনেরই বয়স বেড়েছে।'),
        hint(F - s, 'The years since the birth must be added, not subtracted.', 'জন্মের পর কেটে যাওয়া বছর যোগ হবে, বিয়োগ নয়।'),
      ]),
      steps: [
        T(`The age gap never changes: ${F} years.`, `বয়সের ব্যবধান কখনও বদলায় না: ${F} বছর।`),
        T(`${cap(r.C.en)} is ${s} now.`, `${r.C.bn}র বয়স এখন ${s}।`),
        T(`So ${r.P.en.toLowerCase()} is ${s} + ${F} = ${F + s} years old.`, `তাই ${r.P.bn}র বয়স ${s} + ${F} = ${F + s} বছর।`),
      ],
      shortcut: T('Parent’s age at the birth = the age gap, for ever.', 'জন্মের সময় অভিভাবকের বয়স = চিরকালের বয়সের ব্যবধান।'),
    }), { variant, F, s });
  }
  if (variant === 'times_now') {
    const k = ri(2, 5);
    const s = F / (k - 1);
    if (!isInt(s)) return null;
    const askChild = pick([true, false]);
    const ans = askChild ? s : k * s;
    return withGiven(q(P, 2, 45, ['ages', 'age_gap', 'multiple'], {
      stem: T(`${r.P.en} was ${F} years old when ${r.c.en} was born. Now ${r.P.en.toLowerCase()} is ${TIMES[k].en} as old as ${r.C.en}. How old is ${askChild ? r.C.en : r.P.en.toLowerCase()} now?`,
        `${r.C.bn}র জন্মের সময় ${r.P.bn}র বয়স ছিল ${F} বছর। এখন ${r.P.bn}র বয়স ${r.C.bn}র বয়সের ${TIMES[k].bn}। ${askChild ? r.C.bn : r.P.bn}র বয়স এখন কত?`),
      ...choices(ans, YEARS, [
        hint(askChild ? F / k : F, askChild ? 'Divided by k; the gap is (k − 1) times the child’s age.' : 'That was the age at the birth.', askChild ? 'k দিয়ে ভাগ করা হয়েছে; ব্যবধান হল সন্তানের বয়সের (k − 1) গুণ।' : 'এটি জন্মের সময়ের বয়স।'),
        hint(askChild ? k * s : s, askChild ? 'That is the parent’s age.' : 'That is the child’s age.', askChild ? 'এটি অভিভাবকের বয়স।' : 'এটি সন্তানের বয়স।'),
      ]),
      steps: [
        T(`Let ${r.C.en} be x now; ${r.P.en.toLowerCase()} is ${k}x.`, `ধরি ${r.C.bn}র বয়স এখন x; ${r.P.bn}র বয়স ${k}x।`),
        T(`The gap ${k}x − x = ${k - 1}x equals ${F}, so x = ${s}.`, `ব্যবধান ${k}x − x = ${k - 1}x = ${F}, তাই x = ${s}।`),
        T(`${askChild ? cap(r.C.en) : r.P.en} is ${ans} years old.`, `${askChild ? r.C.bn : r.P.bn}র বয়স ${ans} বছর।`),
      ],
      shortcut: T('Gap = (k − 1) × child’s age.', 'ব্যবধান = (k − 1) × সন্তানের বয়স।'),
    }), { variant, F, k, askChild });
  }
  const s = ri(2, 30);
  const S = F + 2 * s;
  return withGiven(q(P, 2, 45, ['ages', 'age_gap', 'sum'], {
    stem: T(`${r.P.en} was ${F} years old when ${r.c.en} was born. The sum of their present ages is ${S} years. How old is ${r.C.en} now?`,
      `${r.C.bn}র জন্মের সময় ${r.P.bn}র বয়স ছিল ${F} বছর। এখন তাদের বয়সের যোগফল ${S} বছর। ${r.C.bn}র বয়স এখন কত?`),
    ...choices(s, YEARS, [
      hint(S - F, 'Forgot to halve: sum − gap = 2 × child’s age.', 'অর্ধেক করা হয়নি: যোগফল − ব্যবধান = 2 × সন্তানের বয়স।'),
      hint(F + s, 'That is the parent’s age.', 'এটি অভিভাবকের বয়স।'),
    ]),
    steps: [
      T(`Let ${r.C.en} be x; ${r.P.en.toLowerCase()} is x + ${F}.`, `ধরি ${r.C.bn}র বয়স x; ${r.P.bn}র বয়স x + ${F}।`),
      T(`x + (x + ${F}) = ${S}, so 2x = ${S - F}.`, `x + (x + ${F}) = ${S}, তাই 2x = ${S - F}।`),
      T(`x = ${s} years.`, `x = ${s} বছর।`),
    ],
    shortcut: T('Child = (sum − gap) ÷ 2.', 'সন্তান = (যোগফল − ব্যবধান) ÷ 2।'),
  }), { variant, F, S });
}

// ------------------------------------------------------------------ marriage and birth timeline
function marriedYearsEvent() {
  const variant = pick(['child_now', 'age_at_birth', 'wife_now', 'years_since_marriage']);
  const X = pick(NAMES_M);
  const P = 'married_years_event';
  const a = ri(21, 35); // age at marriage
  const m = ri(1, 6); // child born m years after the marriage
  if (variant === 'years_since_marriage') {
    const k = ri(3, 6);
    const s = (a + m) / (k - 1); // child's present age
    if (!isInt(s)) return null;
    const n = m + s;
    return withGiven(q(P, 3, 60, ['ages', 'timeline', 'multiple'], {
      stem: T(`${X.en} married at the age of ${a}. His son was born ${m} years after the marriage. Today ${X.en} is ${TIMES[k].en} as old as his son. How many years ago did ${X.en} marry?`,
        `${X.bn} ${a} বছর বয়সে বিয়ে করেন। বিয়ের ${m} বছর পরে তাঁর ছেলের জন্ম হয়। আজ ${bnOf(X)} বয়স ছেলের বয়সের ${TIMES[k].bn}। কত বছর আগে ${X.bn} বিয়ে করেছিলেন?`),
      ...choices(n, YEARS, [
        hint(s, 'That is the son’s age; the marriage was m years earlier still.', 'এটি ছেলের বয়স; বিয়ে তারও m বছর আগে।'),
        hint(k * s, `That is ${X.en}'s present age.`, `এটি ${bnOf(X)} বর্তমান বয়স।`),
      ]),
      steps: [
        T(`At the son's birth ${X.en} was ${a} + ${m} = ${a + m}; that is the age gap.`, `ছেলের জন্মের সময় ${bnOf(X)} বয়স ${a} + ${m} = ${a + m}; এটাই বয়সের ব্যবধান।`),
        T(`Gap = (${k} − 1) × son's age, so the son is ${a + m} ÷ ${k - 1} = ${s}.`, `ব্যবধান = (${k} − 1) × ছেলের বয়স, তাই ছেলের বয়স ${a + m} ÷ ${k - 1} = ${s}।`),
        T(`Marriage was ${m} + ${s} = ${n} years ago.`, `বিয়ে হয়েছিল ${m} + ${s} = ${n} বছর আগে।`),
      ],
      shortcut: T('Put the events on one time-line: marriage → birth → today.', 'ঘটনাগুলি এক সময়রেখায় সাজাও: বিয়ে → জন্ম → আজ।'),
    }), { variant, a, m, k });
  }
  const n = ri(m + 1, 25); // married n years ago
  if (variant === 'child_now') {
    return withGiven(q(P, 1, 35, ['ages', 'timeline'], {
      stem: T(`${X.en} married ${n} years ago at the age of ${a}. His son was born ${m} year${m === 1 ? '' : 's'} after the marriage. How old is the son now?`,
        `${X.bn} ${n} বছর আগে ${a} বছর বয়সে বিয়ে করেন। বিয়ের ${m} বছর পরে তাঁর ছেলের জন্ম হয়। ছেলের বয়স এখন কত?`),
      ...choices(n - m, YEARS, [
        hint(n + m, 'The son was born after the marriage, so subtract.', 'ছেলের জন্ম বিয়ের পরে, তাই বিয়োগ করতে হবে।'),
        hint(n, 'That is the time since the marriage.', 'এটি বিয়ের পর কেটে যাওয়া সময়।'),
      ]),
      steps: [
        T(`Marriage: ${n} years ago.`, `বিয়ে: ${n} বছর আগে।`),
        T(`Birth: ${m} year${m === 1 ? '' : 's'} after that, i.e. ${n} − ${m} = ${n - m} years ago.`, `জন্ম: তার ${m} বছর পরে, অর্থাৎ ${n} − ${m} = ${n - m} বছর আগে।`),
        T(`So the son is ${n - m} years old (${X.en}'s age ${a} is not needed).`, `তাই ছেলের বয়স ${n - m} বছর (${bnOf(X)} বয়স ${a} লাগেনি)।`),
      ],
      shortcut: T('Child’s age = years since marriage − years till the birth.', 'সন্তানের বয়স = বিয়ের পর কেটে যাওয়া বছর − জন্ম পর্যন্ত বছর।'),
    }), { variant, n, m, a });
  }
  if (variant === 'age_at_birth') {
    return withGiven(q(P, 1, 35, ['ages', 'timeline'], {
      stem: T(`${X.en} married ${n} years ago at the age of ${a}. His son was born ${m} year${m === 1 ? '' : 's'} after the marriage. How old was ${X.en} when his son was born?`,
        `${X.bn} ${n} বছর আগে ${a} বছর বয়সে বিয়ে করেন। বিয়ের ${m} বছর পরে তাঁর ছেলের জন্ম হয়। ছেলের জন্মের সময় ${bnOf(X)} বয়স কত ছিল?`),
      ...choices(a + m, YEARS, [
        hint(a + n, `That is ${X.en}'s age today.`, `এটি ${bnOf(X)} আজকের বয়স।`),
        hint(a, 'That was his age at the marriage.', 'এটি বিয়ের সময়ের বয়স।'),
      ]),
      steps: [
        T(`At the marriage ${X.en} was ${a}.`, `বিয়ের সময় ${bnOf(X)} বয়স ${a}।`),
        T(`The son came ${m} year${m === 1 ? '' : 's'} later.`, `ছেলে এল ${m} বছর পরে।`),
        T(`${X.en} was then ${a} + ${m} = ${a + m} years old.`, `তখন ${bnOf(X)} বয়স ${a} + ${m} = ${a + m} বছর।`),
      ],
      shortcut: T('Move along the time-line from the event whose age is known.', 'যে ঘটনায় বয়স জানা, সেখান থেকে সময়রেখা ধরে এগোও।'),
    }), { variant, n, m, a });
  }
  // wife_now
  const w = ri(1, 8);
  const Y = pick(NAMES_F);
  return withGiven(q(P, 2, 40, ['ages', 'timeline'], {
    stem: T(`${X.en} married ${Y.en} ${n} years ago, when he was ${a} years old and she was ${w} year${w === 1 ? '' : 's'} younger than him. How old is ${Y.en} now?`,
      `${n} বছর আগে ${X.bn} ${Y.bn}কে বিয়ে করেন; তখন ${bnOf(X)} বয়স ছিল ${a} বছর এবং ${Y.bn} তাঁর চেয়ে ${w} বছরের ছোট ছিলেন। ${bnOf(Y)} বয়স এখন কত?`),
    ...choices(a - w + n, YEARS, [
      hint(a - w, 'That was her age at the marriage.', 'এটি বিয়ের সময়ে তাঁর বয়স।'),
      hint(a + w + n, 'She was younger, so subtract the gap.', 'তিনি ছোট ছিলেন, তাই ব্যবধান বিয়োগ করতে হবে।'),
    ]),
    steps: [
      T(`At the marriage ${Y.en} was ${a} − ${w} = ${a - w}.`, `বিয়ের সময় ${bnOf(Y)} বয়স ${a} − ${w} = ${a - w}।`),
      T(`${n} years have passed since.`, `তারপর ${n} বছর কেটে গেছে।`),
      T(`${Y.en} is now ${a - w} + ${n} = ${a - w + n} years old.`, `${bnOf(Y)} বয়স এখন ${a - w} + ${n} = ${a - w + n} বছর।`),
    ],
    shortcut: T('Both partners age by the same number of years.', 'দুজনেরই বয়স সমান সংখ্যক বছর বাড়ে।'),
  }), { variant, n, a, w });
}

// ------------------------------------------------------------------ chain of multiples
function chainMultipleAges() {
  const variant = pick(['direct', 'direct', 'sum']);
  const [A, B, C] = names(3);
  const k1 = ri(2, 4);
  const k2 = ri(2, 4);
  const P = 'chain_multiple_ages';
  if (variant === 'direct') {
    const c = ri(2, 12);
    const ans = k1 * k2 * c;
    if (ans > 90) return null;
    return withGiven(q(P, 1, 35, ['ages', 'multiple'], {
      stem: T(`${A.en} is ${TIMES[k1].en} as old as ${B.en}, and ${B.en} is ${TIMES[k2].en} as old as ${C.en}. If ${C.en} is ${c} years old, how old is ${A.en}?`,
        `${bnOf(A)} বয়স ${bnOf(B)} বয়সের ${TIMES[k1].bn}, এবং ${bnOf(B)} বয়স ${bnOf(C)} বয়সের ${TIMES[k2].bn}। ${bnOf(C)} বয়স ${c} বছর হলে ${bnOf(A)} বয়স কত?`),
      ...choices(ans, YEARS, [
        hint(k2 * c, `That is ${B.en}'s age.`, `এটি ${bnOf(B)} বয়স।`),
        hint((k1 + k2) * c, 'The multiples were added; they multiply along a chain.', 'গুণিতকগুলি যোগ করা হয়েছে; শৃঙ্খলে এগুলি গুণ হয়।'),
      ]),
      steps: [
        T(`${C.en} = ${c}.`, `${C.bn} = ${c}।`),
        T(`${B.en} = ${k2} × ${c} = ${k2 * c}.`, `${B.bn} = ${k2} × ${c} = ${k2 * c}।`),
        T(`${A.en} = ${k1} × ${k2 * c} = ${ans}.`, `${A.bn} = ${k1} × ${k2 * c} = ${ans}।`),
      ],
      shortcut: T('Along a chain the multiples multiply: A = k₁ × k₂ × C.', 'শৃঙ্খলে গুণিতকগুলি গুণ হয়: A = k₁ × k₂ × C।'),
    }), { variant, k1, k2, c });
  }
  const c = ri(2, 10);
  const S = c * (k1 * k2 + k2 + 1);
  const askA = pick([true, false]);
  const ans = askA ? k1 * k2 * c : k2 * c;
  if (k1 * k2 * c > 90) return null;
  return withGiven(q(P, 2, 50, ['ages', 'multiple', 'sum'], {
    stem: T(`${A.en} is ${TIMES[k1].en} as old as ${B.en}, and ${B.en} is ${TIMES[k2].en} as old as ${C.en}. The sum of their ages is ${S} years. How old is ${askA ? A.en : B.en}?`,
      `${bnOf(A)} বয়স ${bnOf(B)} বয়সের ${TIMES[k1].bn}, এবং ${bnOf(B)} বয়স ${bnOf(C)} বয়সের ${TIMES[k2].bn}। তিনজনের বয়সের যোগফল ${S} বছর। ${bnOf(askA ? A : B)} বয়স কত?`),
    ...choices(ans, YEARS, [
      hint(c, `That is ${C.en}'s age.`, `এটি ${bnOf(C)} বয়স।`),
      hint(askA ? k2 * c : k1 * k2 * c, askA ? `That is ${B.en}'s age.` : `That is ${A.en}'s age.`, askA ? `এটি ${bnOf(B)} বয়স।` : `এটি ${bnOf(A)} বয়স।`),
    ]),
    steps: [
      T(`Let ${C.en} = x; ${B.en} = ${k2}x; ${A.en} = ${k1 * k2}x.`, `ধরি ${C.bn} = x; ${B.bn} = ${k2}x; ${A.bn} = ${k1 * k2}x।`),
      T(`x + ${k2}x + ${k1 * k2}x = ${k1 * k2 + k2 + 1}x = ${S}, so x = ${c}.`, `x + ${k2}x + ${k1 * k2}x = ${k1 * k2 + k2 + 1}x = ${S}, তাই x = ${c}।`),
      T(`${askA ? A.en : B.en} = ${askA ? k1 * k2 : k2} × ${c} = ${ans}.`, `${askA ? A.bn : B.bn} = ${askA ? k1 * k2 : k2} × ${c} = ${ans}।`),
    ],
    shortcut: T('Write everyone in terms of the youngest, then use the sum.', 'সবাইকে সবচেয়ে ছোটজনের হিসাবে লেখো, তারপর যোগফল ব্যবহার করো।'),
  }), { variant, k1, k2, S, askA });
}

// ------------------------------------------------------------------ years to reach a ratio
function ratioTermsAddYears() {
  const variant = pick(['after', 'after', 'ago']);
  const [A, B] = names(2);
  const a = ri(4, 50);
  const b = ri(a + 2, 70);
  const n = ri(2, 20);
  const P = 'ratio_terms_add_years';
  const after = variant === 'after';
  if (!after && n >= a) return null;
  const [x, y] = after ? [a + n, b + n] : [a - n, b - n];
  const g = gcd(x, y);
  const [p, r] = [x / g, y / g];
  if (p > 12 || r > 12 || p === 1 && r === 1) return null;
  return withGiven(q(P, 3, 60, ['ages', 'ratio'], {
    stem: after
      ? T(`${A.en} is ${a} years old and ${B.en} is ${b}. After how many years will the ratio of their ages be ${p} : ${r}?`, `${bnOf(A)} বয়স ${a} বছর এবং ${bnOf(B)} বয়স ${b} বছর। কত বছর পরে তাদের বয়সের অনুপাত ${p} : ${r} হবে?`)
      : T(`${A.en} is ${a} years old and ${B.en} is ${b}. How many years ago was the ratio of their ages ${p} : ${r}?`, `${bnOf(A)} বয়স ${a} বছর এবং ${bnOf(B)} বয়স ${b} বছর। কত বছর আগে তাদের বয়সের অনুপাত ${p} : ${r} ছিল?`),
    ...choices(n, YEARS, [
      hint(b - a, 'That is the age difference.', 'এটি বয়সের ব্যবধান।'),
      hint(Math.abs(r - p), 'The difference of the ratio terms is not a number of years.', 'অনুপাতের পদের পার্থক্য বছরের সংখ্যা নয়।'),
    ]),
    steps: [
      T(`The difference ${b} − ${a} = ${b - a} never changes; in the ratio it is ${r} − ${p} = ${r - p} parts.`, `ব্যবধান ${b} − ${a} = ${b - a} কখনও বদলায় না; অনুপাতে তা ${r} − ${p} = ${r - p} অংশ।`),
      T(`One part = ${b - a} ÷ ${r - p} = ${g} years, so ${A.en} will be ${p} × ${g} = ${x}.`, `এক অংশ = ${b - a} ÷ ${r - p} = ${g} বছর, তাই ${bnOf(A)} বয়স হবে ${p} × ${g} = ${x}।`),
      after
        ? T(`Years needed = ${x} − ${a} = ${n}.`, `প্রয়োজনীয় সময় = ${x} − ${a} = ${n} বছর।`)
        : T(`Years ago = ${a} − ${x} = ${n}.`, `কত বছর আগে = ${a} − ${x} = ${n}।`),
    ],
    shortcut: T('Use the constant difference: one ratio part = age difference ÷ difference of the terms.', 'ব্যবধান স্থির: এক অংশ = বয়সের ব্যবধান ÷ অনুপাতের পদের পার্থক্য।'),
  }), { variant, a, b, p, r });
}

// ------------------------------------------------------------------ a family's average over time
function averageAgeFamilyFuture() {
  const variant = pick(['average_now', 'average_now', 'total_after', 'husband_now']);
  const P = 'average_age_family_future';
  if (variant === 'average_now' || variant === 'total_after') {
    const n = ri(3, 8);
    const A = ri(15, 45);
    const t = ri(2, 10);
    if (variant === 'average_now') {
      return withGiven(q(P, 1, 30, ['ages', 'average'], {
        stem: T(`${t} years ago the average age of a family of ${n} members was ${A} years. No one has joined or left since. What is the average age of the family now?`,
          `${t} বছর আগে ${n} সদস্যের একটি পরিবারের গড় বয়স ছিল ${A} বছর। তারপর কেউ আসেনি বা যায়নি। পরিবারের এখনকার গড় বয়স কত?`),
        ...choices(A + t, YEARS, [
          hint(A + n * t, 'The average goes up by t, not by n × t (that is the total).', 'গড় বাড়ে t, n × t নয় (সেটি মোট)।'),
          hint(A, 'Everyone is older now.', 'এখন সবাই বড় হয়েছে।'),
        ]),
        steps: [
          T(`Each member is ${t} years older.`, `প্রত্যেক সদস্যের বয়স ${t} বছর বেড়েছে।`),
          T(`So every age, and the average, rise by ${t}.`, `তাই প্রতিটি বয়স, এবং গড়ও, ${t} বাড়ে।`),
          T(`Average now = ${A} + ${t} = ${A + t} years.`, `এখনকার গড় = ${A} + ${t} = ${A + t} বছর।`),
        ],
        shortcut: T('Same members: average after t years = average + t.', 'একই সদস্য: t বছর পরে গড় = গড় + t।'),
      }), { variant, n, A, t });
    }
    const ans = n * (A + t);
    return withGiven(q(P, 2, 40, ['ages', 'average', 'total'], {
      stem: T(`The average age of a family of ${n} members is ${A} years. What will be the total of their ages after ${t} years?`, `${n} সদস্যের একটি পরিবারের গড় বয়স ${A} বছর। ${t} বছর পরে তাদের বয়সের সমষ্টি কত হবে?`),
      ...choices(ans, YEARS, [
        hint(n * A + t, 'Every member ages, so add n × t, not t.', 'প্রত্যেক সদস্যের বয়স বাড়ে, তাই t নয়, n × t যোগ করতে হবে।'),
        hint(n * A, 'That is the total today.', 'এটি আজকের মোট।'),
      ]),
      steps: [
        T(`Total today = ${n} × ${A} = ${n * A}.`, `আজকের মোট = ${n} × ${A} = ${n * A}।`),
        T(`In ${t} years each of the ${n} members gains ${t}: + ${n * t}.`, `${t} বছরে ${n} জনের প্রত্যেকের বয়স বাড়ে ${t}: + ${n * t}।`),
        T(`Total = ${n * A} + ${n * t} = ${ans} years.`, `মোট = ${n * A} + ${n * t} = ${ans} বছর।`),
      ],
      shortcut: T('Total after t years = n × (average + t).', 't বছর পরে মোট = n × (গড় + t)।'),
    }), { variant, n, A, t });
  }
  // husband_now: H, W, C present ages
  const C = ri(4, 15);
  const W = C + ri(20, 32);
  const H = W + ri(1, 8);
  const t1 = ri(2, Math.min(5, C - 1));
  const t2 = ri(2, Math.min(8, C - 1));
  if (t1 === t2) return null;
  const A1 = (H + W + C - 3 * t1) / 3;
  const A2 = (W + C - 2 * t2) / 2;
  if (!isInt(A1) || !isInt(A2)) return null;
  return withGiven(q(P, 3, 75, ['ages', 'average', 'time_shift'], {
    stem: T(`${t1} years ago the average age of a husband, his wife and their child was ${A1} years. ${t2} years ago the average age of the wife and the child was ${A2} years. What is the husband's present age?`,
      `${t1} বছর আগে স্বামী, স্ত্রী ও তাদের সন্তানের গড় বয়স ছিল ${A1} বছর। ${t2} বছর আগে স্ত্রী ও সন্তানের গড় বয়স ছিল ${A2} বছর। স্বামীর বর্তমান বয়স কত?`),
    ...choices(H, YEARS, [
      hint(3 * A1 - 2 * A2, 'The years that have passed were not added to the totals.', 'কেটে যাওয়া বছরগুলি মোট বয়সে যোগ করা হয়নি।'),
      hint(3 * (A1 + t1) - 2 * A2, 'The second total was not brought up to today.', 'দ্বিতীয় মোটটি আজকের হিসাবে আনা হয়নি।'),
    ]),
    steps: [
      T(`Total of all three today = 3 × ${A1} + 3 × ${t1} = ${3 * A1 + 3 * t1}.`, `তিনজনের আজকের মোট = 3 × ${A1} + 3 × ${t1} = ${3 * A1 + 3 * t1}।`),
      T(`Wife + child today = 2 × ${A2} + 2 × ${t2} = ${2 * A2 + 2 * t2}.`, `স্ত্রী + সন্তানের আজকের মোট = 2 × ${A2} + 2 × ${t2} = ${2 * A2 + 2 * t2}।`),
      T(`Husband = ${3 * A1 + 3 * t1} − ${2 * A2 + 2 * t2} = ${H} years.`, `স্বামী = ${3 * A1 + 3 * t1} − ${2 * A2 + 2 * t2} = ${H} বছর।`),
    ],
    shortcut: T('Bring every total to today (add members × years), then subtract.', 'প্রতিটি মোটকে আজকের হিসাবে আনো (সদস্য × বছর যোগ), তারপর বিয়োগ।'),
  }), { variant, t1, A1, t2, A2 });
}

// ------------------------------------------------------------------ one past and one future condition
function twoConditionsPastFuture() {
  const S = ri(6, 30); // son today
  const n = ri(2, S - 1);
  const k1 = ri(3, 8);
  const F = k1 * (S - n) + n;
  if (F > 80 || F - S < 18) return null;
  const options = [];
  for (let m = 2; m <= 20; m++) {
    const k2 = (F + m) / (S + m);
    if (isInt(k2) && k2 >= 2 && k2 < k1) options.push([m, k2]);
  }
  if (!options.length) return null;
  const [m, k2] = pick(options);
  const askFather = pick([true, false]);
  const r = pick(PARENT);
  const P = 'two_conditions_past_future';
  const ans = askFather ? F : S;
  return withGiven(q(P, 4, 90, ['ages', 'linear_equations', 'time_shift'], {
    stem: T(`${n} years ago, ${r.p.en} was ${TIMES[k1].en} as old as ${r.c.en}. ${m} years from now, ${r.P.en.toLowerCase()} will be ${TIMES[k2].en} as old as ${r.C.en}. What is the present age of ${askFather ? r.P.en.toLowerCase() : r.C.en}?`,
      `${n} বছর আগে ${r.p.bn}র বয়স ছিল ${r.c.bn}র বয়সের ${TIMES[k1].bn}। ${m} বছর পরে ${r.P.bn}র বয়স হবে ${r.C.bn}র বয়সের ${TIMES[k2].bn}। ${askFather ? r.P.bn : r.C.bn}র বর্তমান বয়স কত?`),
    ...choices(ans, YEARS, [
      hint(askFather ? S : F, askFather ? 'That is the child’s age.' : 'That is the parent’s age.', askFather ? 'এটি সন্তানের বয়স।' : 'এটি অভিভাবকের বয়স।'),
      hint(askFather ? F - n : S - n, `That was the age ${n} years ago.`, `এটি ${n} বছর আগের বয়স।`),
    ]),
    steps: [
      T(`Let the child be x now. Then: parent − ${n} = ${k1}(x − ${n}) and parent + ${m} = ${k2}(x + ${m}).`, `ধরি সন্তানের বয়স এখন x। তাহলে: অভিভাবক − ${n} = ${k1}(x − ${n}) এবং অভিভাবক + ${m} = ${k2}(x + ${m})।`),
      T(`So ${k1}x − ${k1 * n} + ${n} = ${k2}x + ${k2 * m} − ${m}, giving ${k1 - k2}x = ${k2 * m - m + k1 * n - n} and x = ${S}.`, `তাই ${k1}x − ${k1 * n} + ${n} = ${k2}x + ${k2 * m} − ${m}, অর্থাৎ ${k1 - k2}x = ${k2 * m - m + k1 * n - n} এবং x = ${S}।`),
      T(`Parent = ${k1}(${S} − ${n}) + ${n} = ${F}.`, `অভিভাবক = ${k1}(${S} − ${n}) + ${n} = ${F}।`),
    ],
    shortcut: T('Write the parent’s present age twice (from the past and from the future) and equate.', 'অভিভাবকের বর্তমান বয়স দুবার লেখো (অতীত ও ভবিষ্যৎ থেকে), তারপর সমান করো।'),
  }), { n, k1, m, k2, askFather });
}

// ------------------------------------------------------------------ ratios at two times
function constantDifferenceRatio() {
  const [A, B] = names(2);
  const x = ri(10, 60);
  const y = ri(x + 2, 80);
  const n = ri(2, Math.min(15, x - 2));
  const [p1, q1] = [x - n, y - n].map((v, _, arr) => v / gcd(arr[0], arr[1]));
  const [p2, q2] = [x + n, y + n].map((v, _, arr) => v / gcd(arr[0], arr[1]));
  if (Math.max(p1, q1, p2, q2) > 15 || ratioText(p1, q1) === ratioText(p2, q2)) return null;
  const ask = pick(['older', 'younger', 'sum']);
  const ans = { older: y, younger: x, sum: x + y }[ask];
  const askText = {
    older: T(`What is ${B.en}'s present age?`, `${bnOf(B)} বর্তমান বয়স কত?`),
    younger: T(`What is ${A.en}'s present age?`, `${bnOf(A)} বর্তমান বয়স কত?`),
    sum: T('What is the sum of their present ages?', 'তাদের বর্তমান বয়সের যোগফল কত?'),
  }[ask];
  const P = 'constant_difference_ratio';
  return withGiven(q(P, 4, 90, ['ages', 'ratio', 'constant_difference'], {
    stem: T(`${n} years ago the ages of ${A.en} and ${B.en} were in the ratio ${p1} : ${q1}. ${n} years from now they will be in the ratio ${p2} : ${q2}. ${askText.en}`,
      `${n} বছর আগে ${A.bn} ও ${bnOf(B)} বয়সের অনুপাত ছিল ${p1} : ${q1}। ${n} বছর পরে অনুপাত হবে ${p2} : ${q2}। ${askText.bn}`),
    ...choices(ans, YEARS, [
      hint(ask === 'sum' ? x + y - 2 * n : ask === 'older' ? y - n : x - n, `That was ${n} years ago.`, `এটি ${n} বছর আগের হিসাব।`),
      hint(ask === 'older' ? x : ask === 'younger' ? y : y - x, ask === 'sum' ? 'That is the difference, not the sum.' : 'That is the other person.', ask === 'sum' ? 'এটি ব্যবধান, যোগফল নয়।' : 'এটি অন্যজনের বয়স।'),
    ]),
    steps: [
      T(`Let the ages ${n} years ago be ${p1}k and ${q1}k; ${n} years hence they are ${p1}k + ${2 * n} and ${q1}k + ${2 * n}.`, `ধরি ${n} বছর আগে বয়স ছিল ${p1}k ও ${q1}k; ${n} বছর পরে ${p1}k + ${2 * n} ও ${q1}k + ${2 * n}।`),
      T(`(${p1}k + ${2 * n}) : (${q1}k + ${2 * n}) = ${p2} : ${q2} gives k = ${(x - n) / p1}.`, `(${p1}k + ${2 * n}) : (${q1}k + ${2 * n}) = ${p2} : ${q2} থেকে k = ${(x - n) / p1}।`),
      T(`Present ages: ${x - n} + ${n} = ${x} and ${y - n} + ${n} = ${y}.`, `বর্তমান বয়স: ${x - n} + ${n} = ${x} এবং ${y - n} + ${n} = ${y}।`),
    ],
    shortcut: T('The age difference is the same in both ratios: scale them so that the differences match.', 'দুই অনুপাতে বয়সের ব্যবধান একই: পার্থক্য মেলে এমনভাবে অনুপাত দুটি বাড়াও।'),
  }), { n, p1, q1, p2, q2, ask });
}

// ------------------------------------------------------------------ father–son reverse
function fatherSonReverse() {
  const S = ri(8, 30);
  const n = ri(2, S - 2);
  const k = ri(3, 8);
  const F = k * (S - n) + n;
  if (F > 85 || F - S < 18) return null;
  const g = gcd(F + n, S + n);
  const [p, r] = [(F + n) / g, (S + n) / g];
  if (p > 15 || r > 15) return null;
  const askFather = pick([true, false]);
  const P = 'father_son_reverse';
  const ans = askFather ? F : S;
  return withGiven(q(P, 4, 90, ['ages', 'ratio', 'multiple'], {
    stem: T(`${n} years from now, the ages of a father and his son will be in the ratio ${p} : ${r}. ${n} years ago, the father was ${TIMES[k].en} as old as his son. What is the present age of the ${askFather ? 'father' : 'son'}?`,
      `${n} বছর পরে বাবা ও ছেলের বয়সের অনুপাত হবে ${p} : ${r}। ${n} বছর আগে বাবার বয়স ছিল ছেলের বয়সের ${TIMES[k].bn}। ${askFather ? 'বাবার' : 'ছেলের'} বর্তমান বয়স কত?`),
    ...choices(ans, YEARS, [
      hint(askFather ? F + n : S + n, `That is the age ${n} years from now.`, `এটি ${n} বছর পরের বয়স।`),
      hint(askFather ? S : F, askFather ? 'That is the son’s age.' : 'That is the father’s age.', askFather ? 'এটি ছেলের বয়স।' : 'এটি বাবার বয়স।'),
    ]),
    steps: [
      T(`Let the son be x and the father y now: y − ${n} = ${k}(x − ${n}).`, `ধরি এখন ছেলের বয়স x, বাবার y: y − ${n} = ${k}(x − ${n})।`),
      T(`${r}(y + ${n}) = ${p}(x + ${n}). Put y = ${k}x − ${k * n - n}: ${r}(${k}x − ${k * n - 2 * n}) = ${p}x + ${p * n}.`, `${r}(y + ${n}) = ${p}(x + ${n})। y = ${k}x − ${k * n - n} বসিয়ে: ${r}(${k}x − ${k * n - 2 * n}) = ${p}x + ${p * n}।`),
      T(`So x = ${S} and y = ${F}.`, `তাই x = ${S} এবং y = ${F}।`),
    ],
    shortcut: T('Nothing is given about today: write both ages from one clue, then use the other.', 'আজকের কিছু দেওয়া নেই: একটি তথ্য দিয়ে দুজনের বয়স লেখো, তারপর অন্যটি ব্যবহার করো।'),
  }), { n, p, r, k, askFather });
}

const MAKERS = {
  age_at_birth_gap: ageAtBirthGap,
  married_years_event: marriedYearsEvent,
  chain_multiple_ages: chainMultipleAges,
  ratio_terms_add_years: ratioTermsAddYears,
  average_age_family_future: averageAgeFamilyFuture,
  two_conditions_past_future: twoConditionsPastFuture,
  constant_difference_ratio: constantDifferenceRatio,
  father_son_reverse: fatherSonReverse,
};

module.exports = {
  subject: 'quant',
  topics: [{ topic: 'ages', weight: 1, gens: Object.values(MAKERS).map((m) => retry(m)) }],
  MAKERS,
};
