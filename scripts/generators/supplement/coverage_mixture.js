'use strict';

/**
 * Mixture & Alligation: question types for the learning patterns that had few or no
 * questions (db/patterns/quant/mixture_alligation.js): the quantity of one ingredient
 * (with a one-step beginner form), three ingredients, equal volumes exchanged between two
 * vessels, mixing for a target profit, and two vessels poured together. Ratios in the
 * answers are always in lowest terms. See coverage_util.js for `given`.
 */

const { ri, pick, T, build, gcd, n2 } = require('../common');
const { retry, choices, unit, rupee, hint, clean, isInt, ratioChoices, withGiven } = require('./coverage_util');
const { ex } = require('../hard/framework');

const q = (pattern, difficulty, time, tags, body) => build({ topic: 'mixture_alligation', subtopic: pattern, pattern, tags, difficulty, time, ...body });

/** Goods sold by weight (kg) or volume (litres). */
const GOODS = [
  { en: 'rice', bn: 'চাল', u: 'kg' }, { en: 'tea', bn: 'চা', u: 'kg' }, { en: 'sugar', bn: 'চিনি', u: 'kg' },
  { en: 'pulses', bn: 'ডাল', u: 'kg' }, { en: 'wheat', bn: 'গম', u: 'kg' }, { en: 'mustard oil', bn: 'সরষের তেল', u: 'litres' },
];
const UNIT = { kg: T('kg', 'কেজি'), litres: T('litres', 'লিটার') };
const qty = (u) => unit(UNIT[u].en, UNIT[u].bn);
const per = (u) => (u === 'kg' ? T('per kg', 'প্রতি কেজি') : T('per litre', 'প্রতি লিটার'));
const LIQUIDS = [
  { a: T('milk', 'দুধ'), b: T('water', 'জল') }, { a: T('alcohol', 'অ্যালকোহল'), b: T('water', 'জল') },
  { a: T('juice', 'রস'), b: T('water', 'জল') }, { a: T('acid', 'অ্যাসিড'), b: T('water', 'জল') },
];

// ------------------------------------------------------------------ quantity of one ingredient
function findQuantityOneIngredient() {
  const variant = pick(['ratio_given', 'ratio_given', 'alligation', 'alligation', 'dearer_from_cheaper']);
  const g = pick(GOODS);
  const u = UNIT[g.u];
  const P = 'find_quantity_one_ingredient';
  if (variant === 'ratio_given') {
    const a = ri(1, 9);
    const b = ri(1, 9);
    if (a === b || gcd(a, b) !== 1) return null;
    const k = ri(2, 20);
    const total = (a + b) * k;
    const first = a * k;
    return withGiven(q(P, 1, 35, ['mixture', 'ratio_share'], {
      stem: T(`Two varieties of ${g.en} are mixed in the ratio ${a} : ${b} to make ${total} ${u.en} of mixture. How many ${u.en} of the first variety are used?`,
        `দুই রকমের ${g.bn} ${a} : ${b} অনুপাতে মিশিয়ে ${total} ${u.bn} মিশ্রণ তৈরি করা হল। প্রথম রকমের ${g.bn} কত ${u.bn} লেগেছে?`),
      ...choices(first, qty(g.u), [
        hint(b * k, 'That is the second variety.', 'এটি দ্বিতীয় রকমের পরিমাণ।'),
        hint(total / 2, 'Assumed equal amounts.', 'সমান পরিমাণ ধরে নেওয়া হয়েছে।'),
      ]),
      steps: [
        T(`Total parts = ${a} + ${b} = ${a + b}.`, `মোট অংশ = ${a} + ${b} = ${a + b}।`),
        T(`One part = ${total} ÷ ${a + b} = ${k} ${u.en}.`, `এক অংশ = ${total} ÷ ${a + b} = ${k} ${u.bn}।`),
        T(`First variety = ${a} × ${k} = ${first} ${u.en}.`, `প্রথম রকম = ${a} × ${k} = ${first} ${u.bn}।`),
      ],
      shortcut: T('Share of one kind = total × its ratio term ÷ sum of the terms.', 'একটি রকমের পরিমাণ = মোট × তার অনুপাত-পদ ÷ পদগুলির যোগফল।'),
    }), { variant, a, b, total });
  }
  const c1 = ri(10, 80);
  const c2 = c1 + ri(4, 40);
  const m = ri(c1 + 1, c2 - 1);
  const p1 = c2 - m; // parts of the cheaper
  const p2 = m - c1; // parts of the dearer
  const gg = gcd(p1, p2);
  const [x, y] = [p1 / gg, p2 / gg];
  if (x + y > 20) return null;
  if (variant === 'alligation') {
    const k = ri(2, 15);
    const total = (x + y) * k;
    const cheap = x * k;
    return withGiven(q(P, 2, 60, ['mixture', 'alligation'], {
      stem: T(`${g.en[0].toUpperCase() + g.en.slice(1)} at ₹${c1} ${per(g.u).en} is mixed with ${g.en} at ₹${c2} ${per(g.u).en} to make ${total} ${u.en} of a mixture worth ₹${m} ${per(g.u).en}. How many ${u.en} of the cheaper ${g.en} are used?`,
        `${per(g.u).bn} ₹${c1} দামের ${g.bn} এবং ${per(g.u).bn} ₹${c2} দামের ${g.bn} মিশিয়ে ${per(g.u).bn} ₹${m} দামের ${total} ${u.bn} মিশ্রণ তৈরি করা হল। সস্তা ${g.bn} কত ${u.bn} লেগেছে?`),
      ...choices(cheap, qty(g.u), [
        hint(y * k, 'That is the dearer kind; the cheaper one gets the share (dearer − mean).', 'এটি দামি রকমের পরিমাণ; সস্তার ভাগ (দামি − গড়)।'),
        hint(total / 2, 'Assumed equal amounts.', 'সমান পরিমাণ ধরে নেওয়া হয়েছে।'),
      ]),
      steps: [
        T(`Alligation: cheaper : dearer = (${c2} − ${m}) : (${m} − ${c1}) = ${p1} : ${p2} = ${x} : ${y}.`, `অ্যালিগেশন: সস্তা : দামি = (${c2} − ${m}) : (${m} − ${c1}) = ${p1} : ${p2} = ${x} : ${y}।`),
        T(`One part = ${total} ÷ ${x + y} = ${k} ${u.en}.`, `এক অংশ = ${total} ÷ ${x + y} = ${k} ${u.bn}।`),
        T(`Cheaper = ${x} × ${k} = ${cheap} ${u.en}.`, `সস্তা = ${x} × ${k} = ${cheap} ${u.bn}।`),
      ],
      shortcut: T('First the ratio by alligation, then share the total quantity in that ratio.', 'আগে অ্যালিগেশনে অনুপাত, তারপর মোট পরিমাণ ওই অনুপাতে ভাগ।'),
    }), { variant, c1, c2, m, total });
  }
  // dearer_from_cheaper: a known amount of the cheaper kind
  const k = ri(2, 15);
  const cheap = x * k;
  const dear = y * k;
  return withGiven(q(P, 3, 60, ['mixture', 'alligation'], {
    stem: T(`How many ${u.en} of ${g.en} at ₹${c2} ${per(g.u).en} must be mixed with ${cheap} ${u.en} of ${g.en} at ₹${c1} ${per(g.u).en} so that the mixture is worth ₹${m} ${per(g.u).en}?`,
      `${per(g.u).bn} ₹${c1} দামের ${cheap} ${u.bn} ${g.bn}-এর সঙ্গে ${per(g.u).bn} ₹${c2} দামের কত ${u.bn} ${g.bn} মেশালে মিশ্রণের দাম ${per(g.u).bn} ₹${m} হবে?`),
    ...choices(dear, qty(g.u), [
      hint((cheap * x) / y, 'The alligation ratio was used the wrong way round.', 'অ্যালিগেশনের অনুপাত উল্টো করে ব্যবহার করা হয়েছে।'),
      hint(cheap, 'Assumed equal amounts.', 'সমান পরিমাণ ধরে নেওয়া হয়েছে।'),
    ]),
    steps: [
      T(`Cheaper : dearer = (${c2} − ${m}) : (${m} − ${c1}) = ${x} : ${y}.`, `সস্তা : দামি = (${c2} − ${m}) : (${m} − ${c1}) = ${x} : ${y}।`),
      T(`${cheap} ${u.en} of the cheaper is ${x} parts, so one part = ${k} ${u.en}.`, `সস্তার ${cheap} ${u.bn} = ${x} অংশ, তাই এক অংশ = ${k} ${u.bn}।`),
      T(`Dearer = ${y} × ${k} = ${dear} ${u.en}.`, `দামি = ${y} × ${k} = ${dear} ${u.bn}।`),
    ],
    shortcut: T('Check: total cost of both kinds = (sum of quantities) × mean price.', 'যাচাই: দুই রকমের মোট দাম = (মোট পরিমাণ) × গড় দাম।'),
  }), { variant, c1, c2, m, cheap });
}

// ------------------------------------------------------------------ three ingredients
function threeIngredientMix() {
  const variant = pick(['mean_price', 'mean_price', 'third_quantity']);
  const g = pick(GOODS);
  const u = UNIT[g.u];
  const P = 'three_ingredient_mix';
  const a = ri(20, 60);
  const b = a + ri(3, 20);
  const c = b + ri(3, 20);
  if (variant === 'mean_price') {
    const [p, r, s] = [ri(1, 6), ri(1, 6), ri(1, 6)];
    const mean = (p * a + r * b + s * c) / (p + r + s);
    if (!clean(mean) || new Set([p, r, s]).size === 1) return null;
    return withGiven(q(P, 3, 70, ['mixture', 'weighted_average'], {
      stem: T(`Three kinds of ${g.en} costing ₹${a}, ₹${b} and ₹${c} ${per(g.u).en} are mixed in the ratio ${p} : ${r} : ${s}. What is the price of the mixture ${per(g.u).en}?`,
        `${per(g.u).bn} ₹${a}, ₹${b} ও ₹${c} দামের তিন রকমের ${g.bn} ${p} : ${r} : ${s} অনুপাতে মেশানো হল। মিশ্রণের দাম ${per(g.u).bn} কত?`),
      ...choices(mean, rupee, [
        hint((a + b + c) / 3, 'Took the simple average; the prices must be weighted by the ratio.', 'সাধারণ গড় নেওয়া হয়েছে; দামগুলিকে অনুপাত অনুযায়ী গুরুত্ব দিতে হবে।'),
        hint((s * a + r * b + p * c) / (p + r + s), 'The ratio terms were matched to the wrong prices.', 'অনুপাতের পদগুলি ভুল দামের সঙ্গে মেলানো হয়েছে।'),
      ]),
      steps: [
        T(`Take ${p}, ${r} and ${s} ${u.en}: cost = ${p} × ${a} + ${r} × ${b} + ${s} × ${c} = ₹${p * a + r * b + s * c}.`, `${p}, ${r} ও ${s} ${u.bn} নিই: দাম = ${p} × ${a} + ${r} × ${b} + ${s} × ${c} = ₹${p * a + r * b + s * c}।`),
        T(`Quantity = ${p} + ${r} + ${s} = ${p + r + s} ${u.en}.`, `পরিমাণ = ${p} + ${r} + ${s} = ${p + r + s} ${u.bn}।`),
        T(`Price = ${p * a + r * b + s * c} ÷ ${p + r + s} = ₹${mean} ${per(g.u).en}.`, `দাম = ${p * a + r * b + s * c} ÷ ${p + r + s} = ${per(g.u).bn} ₹${mean}।`),
      ],
      shortcut: T('Mean price = total cost ÷ total quantity (a weighted average).', 'গড় দাম = মোট দাম ÷ মোট পরিমাণ (ভারযুক্ত গড়)।'),
    }), { variant, a, b, c, p, r, s });
  }
  const x = ri(2, 30);
  const y = ri(2, 30);
  const m = ri(b + 1, c - 1);
  const z = (x * (m - a) + y * (m - b)) / (c - m);
  if (!isInt(z) || z <= 0 || z > 80) return null;
  return withGiven(q(P, 4, 90, ['mixture', 'weighted_average', 'reverse'], {
    stem: T(`${x} ${u.en} of ${g.en} at ₹${a} ${per(g.u).en} and ${y} ${u.en} at ₹${b} ${per(g.u).en} are mixed with some ${g.en} at ₹${c} ${per(g.u).en}. The mixture is worth ₹${m} ${per(g.u).en}. How many ${u.en} of the ₹${c} ${g.en} were used?`,
      `${per(g.u).bn} ₹${a} দামের ${x} ${u.bn} এবং ₹${b} দামের ${y} ${u.bn} ${g.bn}-এর সঙ্গে ${per(g.u).bn} ₹${c} দামের কিছু ${g.bn} মেশানো হল। মিশ্রণের দাম ${per(g.u).bn} ₹${m}। ₹${c} দামের ${g.bn} কত ${u.bn} মেশানো হয়েছিল?`),
    ...choices(z, qty(g.u), [
      hint((x + y) / 2, 'Guessed from the other quantities; balance the gains and losses against the mean.', 'অন্য পরিমাণগুলি থেকে আন্দাজ করা হয়েছে; গড়ের তুলনায় লাভ-ক্ষতি মেলাতে হবে।'),
      hint((x * (m - a)) / (c - m), 'Only the first kind was balanced.', 'শুধু প্রথম রকমটি মেলানো হয়েছে।'),
    ]),
    steps: [
      T(`Below the mean: ${x} × (${m} − ${a}) + ${y} × (${m} − ${b}) = ₹${x * (m - a) + y * (m - b)} short.`, `গড়ের চেয়ে কম: ${x} × (${m} − ${a}) + ${y} × (${m} − ${b}) = ₹${x * (m - a) + y * (m - b)} ঘাটতি।`),
      T(`Each ${u.en} at ₹${c} is ₹${c - m} above the mean.`, `₹${c} দামের প্রতি ${u.bn} গড়ের চেয়ে ₹${c - m} বেশি।`),
      T(`Quantity = ${x * (m - a) + y * (m - b)} ÷ ${c - m} = ${z} ${u.en}.`, `পরিমাণ = ${x * (m - a) + y * (m - b)} ÷ ${c - m} = ${z} ${u.bn}।`),
    ],
    shortcut: T('Total “below the mean” = total “above the mean”.', 'গড়ের চেয়ে মোট কম = গড়ের চেয়ে মোট বেশি।'),
  }), { variant, a, b, c, x, y, m });
}

// ------------------------------------------------------------------ equal volumes exchanged
function vesselsExchange() {
  const variant = pick(['pure_ratio', 'mixture_ratio', 'mixture_ratio', 'water_in_a']);
  const L = pick(LIQUIDS);
  const P = 'vessels_exchange';
  if (variant === 'pure_ratio' || variant === 'water_in_a') {
    const V = pick([10, 12, 15, 16, 18, 20, 24, 25, 30, 36, 40, 45, 48, 50, 60]);
    const x = ri(2, V - 2);
    const waterInA = (x * V) / (V + x);
    if (variant === 'water_in_a' && !clean(waterInA)) return null;
    const stem = T(`Vessel A has ${V} litres of pure ${L.a.en} and vessel B has ${V} litres of ${L.b.en}. ${x} litres are taken from A and poured into B; then ${x} litres of the mixture in B are poured back into A.`,
      `পাত্র A-তে ${V} লিটার খাঁটি ${L.a.bn} এবং পাত্র B-তে ${V} লিটার ${L.b.bn} আছে। A থেকে ${x} লিটার নিয়ে B-তে ঢালা হল; তারপর B-এর মিশ্রণ থেকে ${x} লিটার আবার A-তে ঢালা হল।`);
    const steps = [
      T(`After the first pour, B has ${V + x} litres with ${x} litres of ${L.a.en}.`, `প্রথমবার ঢালার পর B-তে ${V + x} লিটার, যার ${x} লিটার ${L.a.bn}।`),
      T(`The ${x} litres poured back carry ${L.b.en} = ${x} × ${V}/${V + x} = ${x * V}/${V + x} litres.`, `ফেরত ঢালা ${x} লিটারে ${L.b.bn} = ${x} × ${V}/${V + x} = ${x * V}/${V + x} লিটার।`),
    ];
    if (variant === 'pure_ratio') {
      steps.push(T(`A now holds ${V} litres with ${x * V}/${V + x} litres of ${L.b.en}; so ${L.a.en} : ${L.b.en} = (${V} − ${x * V}/${V + x}) : ${x * V}/${V + x} = ${V} : ${x}.`,
        `A-তে এখন ${V} লিটার, যার ${x * V}/${V + x} লিটার ${L.b.bn}; তাই ${L.a.bn} : ${L.b.bn} = (${V} − ${x * V}/${V + x}) : ${x * V}/${V + x} = ${V} : ${x}।`));
      return withGiven(q(P, 4, 90, ['mixture', 'exchange'], {
        stem: T(`${stem.en} What is the ratio of ${L.a.en} to ${L.b.en} in A now?`, `${stem.bn} এখন A-তে ${L.a.bn} ও ${L.b.bn}-এর অনুপাত কত?`),
        ...ratioChoices([V, x], [
          [[V - x, x], `The ${L.a.en} that came back with the mixture was forgotten.`, `মিশ্রণের সঙ্গে ফিরে আসা ${L.a.bn} ধরা হয়নি।`],
          [[V - x, V], 'Compared the wrong amounts.', 'ভুল পরিমাণের তুলনা করা হয়েছে।'],
        ]),
        steps,
        shortcut: T('Pure liquids, equal volumes, same x each way: ratio in A = V : x.', 'খাঁটি তরল, সমান আয়তন, দুবারই x লিটার: A-তে অনুপাত = V : x।'),
      }), { variant, V, x });
    }
    steps.push(T(`= ${waterInA} litres of ${L.b.en} in A.`, `= A-তে ${waterInA} লিটার ${L.b.bn}।`));
    return withGiven(q(P, 5, 90, ['mixture', 'exchange'], {
      stem: T(`${stem.en} How many litres of ${L.b.en} are there in A now?`, `${stem.bn} এখন A-তে কত লিটার ${L.b.bn} আছে?`),
      ...choices(waterInA, unit('litres', 'লিটার'), [
        hint(x, `Not all of the ${x} litres poured back is ${L.b.en}; part of it is ${L.a.en}.`, `ফেরত ঢালা ${x} লিটারের সবটা ${L.b.bn} নয়; কিছুটা ${L.a.bn}।`),
        hint((x * x) / (V + x), `That is the ${L.a.en} that came back.`, `এটি ফিরে আসা ${L.a.bn}।`),
      ]),
      steps,
      shortcut: T(`The ${L.b.en} that ends in A equals the ${L.a.en} left in B.`, `A-তে যাওয়া ${L.b.bn} = B-তে থেকে যাওয়া ${L.a.bn}।`),
    }), { variant, V, x });
  }
  // two mixtures, same volume V; x litres each way
  const V = pick([12, 16, 20, 24, 30, 36, 40, 48, 60]);
  const [a, b] = pick([[3, 1], [1, 1], [2, 1], [3, 2], [4, 1], [5, 1], [5, 3], [7, 5], [1, 2], [1, 3], [2, 3]]);
  const [c, d] = pick([[1, 1], [1, 2], [1, 3], [2, 3], [1, 4], [3, 5], [2, 1], [3, 1]]);
  if (a * d === b * c || V % (a + b) || V % (c + d)) return null;
  const x = ri(2, Math.floor(V / 2));
  // Exact arithmetic in units of 1/((a + b)(V + x)) litre.
  const D = (a + b) * (V + x);
  const milkA = V * a * (V + x); // V·a/(a+b) litres, scaled by D
  const takenMilk = x * a * (V + x);
  const milkB = (V * c * D) / (c + d) + takenMilk;
  const back = (x * milkB) / (V + x);
  const mA = milkA - takenMilk + back;
  const wA = V * D - mA;
  if (!isInt(back) || !isInt(mA) || mA <= 0 || wA <= 0) return null;
  const gg = gcd(mA, wA);
  const [p, r] = [mA / gg, wA / gg];
  if (p > 60 || r > 60) return null;
  return withGiven(q(P, 5, 120, ['mixture', 'exchange', 'multi_step'], {
    stem: T(`Vessel A has ${V} litres of ${L.a.en} and ${L.b.en} in the ratio ${a} : ${b}, and vessel B has ${V} litres in the ratio ${c} : ${d}. ${x} litres are taken from A and poured into B; then ${x} litres of B's mixture are poured back into A. Find the ratio of ${L.a.en} to ${L.b.en} in A now.`,
      `পাত্র A-তে ${a} : ${b} অনুপাতে ${L.a.bn} ও ${L.b.bn}-এর ${V} লিটার মিশ্রণ এবং পাত্র B-তে ${c} : ${d} অনুপাতে ${V} লিটার মিশ্রণ আছে। A থেকে ${x} লিটার নিয়ে B-তে ঢালা হল; তারপর B-এর মিশ্রণ থেকে ${x} লিটার আবার A-তে ঢালা হল। এখন A-তে ${L.a.bn} ও ${L.b.bn}-এর অনুপাত কত?`),
    ...ratioChoices([p, r], [
      [[a, b], 'The exchange does change A’s ratio.', 'আদানপ্রদানে A-এর অনুপাত বদলায়।'],
      [[a * (c + d) + c * (a + b), b * (c + d) + d * (a + b)], 'That mixes the two vessels completely.', 'এতে দুটি পাত্র পুরোপুরি মিশিয়ে ফেলা হয়েছে।'],
    ]),
    steps: [
      T(`A: ${L.a.en} ${(V * a) / (a + b)} L, ${L.b.en} ${(V * b) / (a + b)} L. Taking out ${x} L removes ${ex((x * a) / (a + b))} L of ${L.a.en}.`, `A: ${L.a.bn} ${(V * a) / (a + b)} লি, ${L.b.bn} ${(V * b) / (a + b)} লি। ${x} লি বের করলে ${L.a.bn} কমে ${ex((x * a) / (a + b))} লি।`),
      T(`B then has ${V + x} L with ${L.a.en} = ${(V * c) / (c + d)} + ${ex((x * a) / (a + b))} = ${ex(milkB / D)} L.`, `B-তে তখন ${V + x} লি, যার ${L.a.bn} = ${(V * c) / (c + d)} + ${ex((x * a) / (a + b))} = ${ex(milkB / D)} লি।`),
      T(`${x} L back to A carries ${L.a.en} = ${x} × ${ex(milkB / D)} ÷ ${V + x} = ${ex(back / D)} L; A ends with ${L.a.en} ${ex(mA / D)} L and ${L.b.en} ${ex(wA / D)} L, i.e. ${p} : ${r}.`,
        `A-তে ফেরা ${x} লি-তে ${L.a.bn} = ${x} × ${ex(milkB / D)} ÷ ${V + x} = ${ex(back / D)} লি; শেষে A-তে ${L.a.bn} ${ex(mA / D)} লি ও ${L.b.bn} ${ex(wA / D)} লি, অর্থাৎ ${p} : ${r}।`),
    ],
    shortcut: T('Track one liquid only, step by step; the volume of A is back to V at the end.', 'শুধু একটি তরলের হিসাব রাখো, ধাপে ধাপে; শেষে A-এর আয়তন আবার V।'),
  }), { variant, V, a, b, c, d, x });
}

// ------------------------------------------------------------------ mix for a target profit
function mixingForProfitPercent() {
  const variant = pick(['ratio', 'ratio', 'profit_percent']);
  const g = pick(GOODS);
  const P = 'mixing_for_profit_percent';
  const c1 = ri(12, 80);
  const c2 = c1 + ri(4, 40);
  if (variant === 'ratio') {
    const m = ri(c1 + 1, c2 - 1);
    const pc = pick([10, 20, 25, 30, 40, 50]);
    const s = (m * (100 + pc)) / 100;
    if (!clean(s)) return null;
    const [x, y] = [c2 - m, m - c1];
    const gg = gcd(x, y);
    if (x / gg + y / gg > 25) return null;
    return withGiven(q(P, 4, 90, ['alligation', 'profit_loss'], {
      stem: T(`In what ratio must ${g.en} at ₹${c1} ${per(g.u).en} be mixed with ${g.en} at ₹${c2} ${per(g.u).en} so that by selling the mixture at ₹${s} ${per(g.u).en} a profit of ${pc}% is made?`,
        `${per(g.u).bn} ₹${c1} দামের ${g.bn} এবং ${per(g.u).bn} ₹${c2} দামের ${g.bn} কোন অনুপাতে মেশালে মিশ্রণ ${per(g.u).bn} ₹${s} দরে বিক্রি করে ${pc}% লাভ হবে?`),
      ...ratioChoices([x, y], [
        [[y, x], 'The alligation ratio is reversed: the cheaper kind gets (dearer − mean).', 'অ্যালিগেশনের অনুপাত উল্টো: সস্তার ভাগ (দামি − গড়)।'],
        s < c2 && s > c1 ? [[c2 - s, s - c1], 'The selling price was used as the mean; first remove the profit.', 'বিক্রয়মূল্যকেই গড় ধরা হয়েছে; আগে লাভ বাদ দিতে হবে।'] : [[0, 0]],
      ]),
      steps: [
        T(`Cost price of the mixture = ${s} × 100 ÷ ${100 + pc} = ₹${m} ${per(g.u).en}.`, `মিশ্রণের ক্রয়মূল্য = ${s} × 100 ÷ ${100 + pc} = ${per(g.u).bn} ₹${m}।`),
        T(`Alligation: cheaper : dearer = (${c2} − ${m}) : (${m} − ${c1}) = ${x} : ${y}.`, `অ্যালিগেশন: সস্তা : দামি = (${c2} − ${m}) : (${m} − ${c1}) = ${x} : ${y}।`),
        T(`In lowest terms: ${x / gg} : ${y / gg}.`, `লঘিষ্ঠ আকারে: ${x / gg} : ${y / gg}।`),
      ],
      shortcut: T('Turn the selling price into the cost of the mixture first; alligation works on cost prices.', 'আগে বিক্রয়মূল্যকে মিশ্রণের ক্রয়মূল্যে বদলাও; অ্যালিগেশন ক্রয়মূল্যে চলে।'),
    }), { variant, c1, c2, s, pc });
  }
  const [x, y] = [ri(1, 6), ri(1, 6)];
  if (x === y || gcd(x, y) !== 1) return null;
  const mean = (x * c1 + y * c2) / (x + y);
  const pc = pick([5, 10, 12.5, 15, 20, 25, 30, 40, 50]);
  const s = (mean * (100 + pc)) / 100;
  if (!isInt(mean) || !clean(s)) return null;
  return withGiven(q(P, 3, 75, ['mixture', 'profit_loss'], {
    stem: T(`${g.en[0].toUpperCase() + g.en.slice(1)} at ₹${c1} and ₹${c2} ${per(g.u).en} are mixed in the ratio ${x} : ${y}, and the mixture is sold at ₹${s} ${per(g.u).en}. Find the profit per cent.`,
      `${per(g.u).bn} ₹${c1} ও ₹${c2} দামের ${g.bn} ${x} : ${y} অনুপাতে মিশিয়ে মিশ্রণ ${per(g.u).bn} ₹${s} দরে বিক্রি করা হল। শতকরা লাভ কত?`),
    ...choices(pc, unit('%', '%'), [
      hint(((s - mean) / s) * 100, 'Profit % is on the cost price, not on the selling price.', 'লাভ % ক্রয়মূল্যের উপর, বিক্রয়মূল্যের উপর নয়।'),
      hint(((s - (c1 + c2) / 2) / ((c1 + c2) / 2)) * 100, 'Used the simple average of the two prices.', 'দুই দামের সাধারণ গড় নেওয়া হয়েছে।'),
    ]),
    steps: [
      T(`Cost of the mixture = (${x} × ${c1} + ${y} × ${c2}) ÷ ${x + y} = ₹${mean} ${per(g.u).en}.`, `মিশ্রণের ক্রয়মূল্য = (${x} × ${c1} + ${y} × ${c2}) ÷ ${x + y} = ${per(g.u).bn} ₹${mean}।`),
      T(`Profit = ${s} − ${mean} = ₹${n2(s - mean)} ${per(g.u).en}.`, `লাভ = ${s} − ${mean} = ${per(g.u).bn} ₹${n2(s - mean)}।`),
      T(`Profit % = ${n2(s - mean)} × 100 ÷ ${mean} = ${pc}%.`, `লাভ % = ${n2(s - mean)} × 100 ÷ ${mean} = ${pc}%।`),
    ],
    shortcut: T('Weighted cost first, then profit % on that cost.', 'আগে ভারযুক্ত ক্রয়মূল্য, তারপর তার উপর লাভ %।'),
  }), { variant, c1, c2, x, y, s });
}

// ------------------------------------------------------------------ two vessels poured together
function twoVesselsFinalRatio() {
  const variant = pick(['unequal', 'unequal', 'equal', 'litres_of_first']);
  const L = pick(LIQUIDS);
  const P = 'two_vessels_final_ratio';
  const [a, b] = pick([[1, 1], [2, 1], [3, 1], [3, 2], [4, 1], [5, 2], [5, 3], [7, 3], [1, 2], [2, 3]]);
  const [c, d] = pick([[1, 1], [1, 2], [1, 3], [2, 3], [3, 4], [2, 1], [3, 2], [4, 3], [5, 1]]);
  if (a * d === b * c) return null;
  const V1 = (a + b) * ri(2, 12);
  const V2 = variant === 'equal' ? V1 : (c + d) * ri(2, 12);
  if (V2 % (c + d)) return null;
  const m = (V1 * a) / (a + b) + (V2 * c) / (c + d);
  const w = V1 + V2 - m;
  const gg = gcd(m, w);
  const stem = T(`Vessel A has ${V1} litres of ${L.a.en} and ${L.b.en} in the ratio ${a} : ${b}, and vessel B has ${V2} litres in the ratio ${c} : ${d}. Both are poured into a larger vessel.`,
    `পাত্র A-তে ${a} : ${b} অনুপাতে ${L.a.bn} ও ${L.b.bn}-এর ${V1} লিটার এবং পাত্র B-তে ${c} : ${d} অনুপাতে ${V2} লিটার মিশ্রণ আছে। দুটিই একটি বড় পাত্রে ঢালা হল।`);
  const steps = [
    T(`${L.a.en[0].toUpperCase() + L.a.en.slice(1)} from A = ${V1} × ${a}/${a + b} = ${(V1 * a) / (a + b)} L; from B = ${V2} × ${c}/${c + d} = ${(V2 * c) / (c + d)} L.`, `A থেকে ${L.a.bn} = ${V1} × ${a}/${a + b} = ${(V1 * a) / (a + b)} লি; B থেকে = ${V2} × ${c}/${c + d} = ${(V2 * c) / (c + d)} লি।`),
    T(`Total ${L.a.en} = ${m} L; total ${L.b.en} = ${V1 + V2} − ${m} = ${w} L.`, `মোট ${L.a.bn} = ${m} লি; মোট ${L.b.bn} = ${V1 + V2} − ${m} = ${w} লি।`),
  ];
  if (variant === 'litres_of_first') {
    steps.push(T(`So the mixture has ${m} litres of ${L.a.en}.`, `তাই মিশ্রণে ${m} লিটার ${L.a.bn} আছে।`));
    return withGiven(q(P, 2, 55, ['mixture', 'ratio'], {
      stem: T(`${stem.en} How many litres of ${L.a.en} does the new mixture contain?`, `${stem.bn} নতুন মিশ্রণে কত লিটার ${L.a.bn} আছে?`),
      ...choices(m, unit('litres', 'লিটার'), [
        hint(w, `That is the ${L.b.en}.`, `এটি ${L.b.bn}-এর পরিমাণ।`),
        hint(((V1 + V2) * (a + c)) / (a + b + c + d), 'The ratio terms of the two vessels cannot be added.', 'দুই পাত্রের অনুপাতের পদ যোগ করা যায় না।'),
      ]),
      steps,
      shortcut: T('Find each liquid separately in each vessel, then add.', 'প্রতিটি পাত্রে প্রতিটি তরল আলাদা করে বের করে যোগ করো।'),
    }), { variant, V1, a, b, V2, c, d });
  }
  steps.push(T(`${L.a.en} : ${L.b.en} = ${m} : ${w} = ${m / gg} : ${w / gg}.`, `${L.a.bn} : ${L.b.bn} = ${m} : ${w} = ${m / gg} : ${w / gg}।`));
  return withGiven(q(P, variant === 'equal' ? 3 : 4, 70, ['mixture', 'ratio'], {
    stem: T(`${stem.en} Find the ratio of ${L.a.en} to ${L.b.en} in the new mixture.`, `${stem.bn} নতুন মিশ্রণে ${L.a.bn} ও ${L.b.bn}-এর অনুপাত কত?`),
    ...ratioChoices([m, w], [
      [[a + c, b + d], 'The ratio terms were added; work in litres instead.', 'অনুপাতের পদ যোগ করা হয়েছে; লিটারে হিসাব করতে হবে।'],
      [[w, m], 'The ratio is reversed.', 'অনুপাত উল্টো।'],
    ]),
    steps,
    shortcut: T('Never add ratio terms of different vessels: add the actual litres.', 'আলাদা পাত্রের অনুপাতের পদ যোগ নয়: আসল লিটার যোগ করো।'),
  }), { variant, V1, a, b, V2, c, d });
}

const MAKERS = {
  find_quantity_one_ingredient: findQuantityOneIngredient,
  three_ingredient_mix: threeIngredientMix,
  vessels_exchange: vesselsExchange,
  mixing_for_profit_percent: mixingForProfitPercent,
  two_vessels_final_ratio: twoVesselsFinalRatio,
};

module.exports = {
  subject: 'quant',
  topics: [{ topic: 'mixture_alligation', weight: 1, gens: Object.values(MAKERS).map((m) => retry(m)) }],
  MAKERS,
};
