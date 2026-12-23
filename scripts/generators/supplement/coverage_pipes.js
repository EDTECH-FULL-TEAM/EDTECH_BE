'use strict';

/**
 * Pipes & Cistern: question types for the learning patterns that had no questions
 * (db/patterns/quant/pipes_cistern.js): rate from a filled fraction (beginner), one pipe
 * k times as fast, the second pipe opened later, one inlet with two outlets, and three
 * pipes on an hour-by-hour schedule. Times come out in whole minutes and are shown as
 * "h hours m minutes". See coverage_util.js for `given`.
 */

const { ri, pick, T, build, gcd } = require('../common');
const { retry, choices, unit, hint, isInt, hm, fracChoices, frac, withGiven } = require('./coverage_util');
const { ex } = require('../hard/framework');

const q = (pattern, difficulty, time, tags, body) => build({ topic: 'pipes_cistern', subtopic: pattern, pattern, tags, difficulty, time, ...body });
const lcm = (a, b) => (a / gcd(a, b)) * b;
const TANK = [T('tank', 'ট্যাংক'), T('cistern', 'চৌবাচ্চা'), T('reservoir', 'জলাধার')];
const OUTLET_HOURS = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 30, 36, 40, 45, 48, 60, 72, 80, 90];
const MINUTES = unit('minutes', 'মিনিট');
const HOURS = unit('hours', 'ঘণ্টা');
/** Hours (as minutes) -> option text; keeps whole minutes only. */
const minuteHints = (list) => list.filter(([v]) => isInt(v) && v > 0);

// ------------------------------------------------------------------ rate from a filled fraction
function fractionRate() {
  const variant = pick(['whole_time', 'whole_time', 'part_in_time', 'rest_time']);
  const tank = pick(TANK);
  const P = 'fraction_rate';
  if (variant === 'part_in_time') {
    const Th = ri(2, 24);
    const t = ri(1, Th - 1);
    return withGiven(q(P, 1, 35, ['pipes', 'rate'], {
      stem: T(`A pipe can fill a ${tank.en} in ${Th} hours. What part of the ${tank.en} will it fill in ${t} hour${t === 1 ? '' : 's'}?`, `একটি পাইপ ${Th} ঘণ্টায় একটি ${tank.bn} ভরতে পারে। ${t} ঘণ্টায় এটি ${tank.bn}টির কত অংশ ভরবে?`),
      ...fracChoices([t, Th], [
        [[Th - t, Th], 'That is the part still empty.', 'এটি খালি থাকা অংশ।'],
        [[1, Th], 'That is the part filled in one hour only.', 'এটি শুধু এক ঘণ্টায় ভরা অংশ।'],
      ]),
      steps: [
        T(`In 1 hour the pipe fills 1/${Th} of the ${tank.en}.`, `1 ঘণ্টায় পাইপটি ${tank.bn}টির 1/${Th} অংশ ভরে।`),
        T(`In ${t} hours it fills ${t} × 1/${Th} = ${t}/${Th}.`, `${t} ঘণ্টায় ভরে ${t} × 1/${Th} = ${t}/${Th}।`),
        T(`= ${frac(t, Th)} of the ${tank.en}.`, `= ${tank.bn}টির ${frac(t, Th)} অংশ।`),
      ],
      shortcut: T('Part filled = time taken ÷ time for the whole tank.', 'ভরা অংশ = সময় ÷ পুরো ট্যাংক ভরার সময়।'),
    }), { variant, Th, t });
  }
  const n = ri(2, 9);
  const m = ri(1, n - 1);
  if (gcd(m, n) !== 1) return null;
  const j = ri(1, 15);
  const t = m * j; // minutes for m/n of the tank
  const whole = n * j;
  if (variant === 'whole_time') {
    return withGiven(q(P, 1, 35, ['pipes', 'rate'], {
      stem: T(`A pipe fills ${m}/${n} of a ${tank.en} in ${t} minutes. How long will it take to fill the whole ${tank.en}?`, `একটি পাইপ ${t} মিনিটে একটি ${tank.bn}-এর ${m}/${n} অংশ ভরে। পুরো ${tank.bn} ভরতে কত সময় লাগবে?`),
      ...choices(whole, MINUTES, [
        hint(t * n, 'Multiplied by the denominator but did not divide by the numerator.', 'হর দিয়ে গুণ করা হয়েছে, কিন্তু লব দিয়ে ভাগ করা হয়নি।'),
        hint(whole - t, 'That is only the time for the part still empty.', 'এটি শুধু বাকি অংশ ভরার সময়।'),
      ]),
      steps: [
        T(`${m}/${n} of the ${tank.en} takes ${t} minutes.`, `${tank.bn}-এর ${m}/${n} অংশ ভরতে ${t} মিনিট লাগে।`),
        T(`1/${n} takes ${t} ÷ ${m} = ${j} minutes.`, `1/${n} অংশ ভরতে ${t} ÷ ${m} = ${j} মিনিট লাগে।`),
        T(`Whole (${n}/${n}) takes ${n} × ${j} = ${whole} minutes.`, `পুরোটা (${n}/${n}) ভরতে ${n} × ${j} = ${whole} মিনিট।`),
      ],
      shortcut: T('Whole time = time ÷ fraction filled.', 'পুরো সময় = সময় ÷ ভরা অংশ।'),
    }), { variant, m, n, t });
  }
  const rest = (t * (n - m)) / m;
  return withGiven(q(P, 2, 45, ['pipes', 'rate'], {
    stem: T(`A pipe fills ${m}/${n} of an empty ${tank.en} in ${t} minutes. How many more minutes will it take to fill the rest?`, `একটি পাইপ ${t} মিনিটে একটি খালি ${tank.bn}-এর ${m}/${n} অংশ ভরে। বাকি অংশ ভরতে আর কত মিনিট লাগবে?`),
    ...choices(rest, MINUTES, [
      hint(whole, 'That is the time for the whole tank; part of it is already full.', 'এটি পুরো ট্যাংক ভরার সময়; কিছুটা আগেই ভরা হয়ে গেছে।'),
      hint(t, 'The part left is not the same size as the part filled.', 'বাকি অংশ আর ভরা অংশ সমান নয়।'),
    ]),
    steps: [
      T(`Part left = 1 − ${m}/${n} = ${n - m}/${n}.`, `বাকি অংশ = 1 − ${m}/${n} = ${n - m}/${n}।`),
      T(`1/${n} takes ${t} ÷ ${m} = ${j} minutes.`, `1/${n} অংশে লাগে ${t} ÷ ${m} = ${j} মিনিট।`),
      T(`${n - m}/${n} takes ${n - m} × ${j} = ${rest} minutes.`, `${n - m}/${n} অংশে লাগে ${n - m} × ${j} = ${rest} মিনিট।`),
    ],
    shortcut: T('Time for the rest = time so far × (part left ÷ part filled).', 'বাকির সময় = এ পর্যন্ত সময় × (বাকি অংশ ÷ ভরা অংশ)।'),
  }), { variant, m, n, t });
}

// ------------------------------------------------------------------ one pipe k times as fast
const FASTER = [
  { k: 2, en: 'twice as fast as', bn: 'দ্বিগুণ দ্রুত' },
  { k: 3, en: 'three times as fast as', bn: 'তিন গুণ দ্রুত' },
  { k: 4, en: 'four times as fast as', bn: 'চার গুণ দ্রুত' },
  { k: 1.5, en: '50% more efficient than', bn: '50% বেশি দক্ষ' },
];

function efficiencyRatioPipes() {
  const variant = pick(['slower_alone', 'faster_alone']);
  const f = pick(FASTER);
  const Tt = ri(2, 30);
  const tank = pick(TANK);
  const slow = Tt * (f.k + 1); // hours for B alone
  const fast = slow / f.k;
  if (!isInt(slow) || !isInt(fast)) return null;
  const P = 'efficiency_ratio_pipes';
  const askSlow = variant === 'slower_alone';
  const ans = askSlow ? slow : fast;
  return withGiven(q(P, 2, 50, ['pipes', 'efficiency'], {
    stem: T(`Pipe A is ${f.en} pipe B. Together they fill a ${tank.en} in ${Tt} hours. How long would pipe ${askSlow ? 'B' : 'A'} alone take to fill it?`,
      `পাইপ A, পাইপ B-এর চেয়ে ${f.bn}। দুটি একসঙ্গে ${Tt} ঘণ্টায় একটি ${tank.bn} ভরে। শুধু পাইপ ${askSlow ? 'B' : 'A'} একা ${tank.bn}টি ভরতে কত সময় নেবে?`),
    ...choices(ans, HOURS, [
      hint(2 * Tt, 'Assumed the two pipes are equally fast.', 'দুটি পাইপকে সমান দ্রুত ধরা হয়েছে।'),
      hint(askSlow ? fast : slow, `That is pipe ${askSlow ? 'A' : 'B'}.`, `এটি পাইপ ${askSlow ? 'A' : 'B'}-এর সময়।`),
    ]),
    steps: [
      T(`Let B fill 1 unit an hour; A fills ${f.k} units. Together: ${f.k + 1} units an hour.`, `ধরি B ঘণ্টায় 1 একক ভরে; A ভরে ${f.k} একক। একসঙ্গে ঘণ্টায় ${f.k + 1} একক।`),
      T(`Tank = ${f.k + 1} × ${Tt} = ${slow} units.`, `ট্যাংক = ${f.k + 1} × ${Tt} = ${slow} একক।`),
      askSlow
        ? T(`B alone: ${slow} ÷ 1 = ${slow} hours.`, `B একা: ${slow} ÷ 1 = ${slow} ঘণ্টা।`)
        : T(`A alone: ${slow} ÷ ${f.k} = ${fast} hours.`, `A একা: ${slow} ÷ ${f.k} = ${fast} ঘণ্টা।`),
    ],
    shortcut: T('Efficiency ratio = units per hour; tank = (sum of units) × time together.', 'দক্ষতার অনুপাত = ঘণ্টায় একক; ট্যাংক = (এককের যোগফল) × একসঙ্গে সময়।'),
  }), { variant, k: f.k, Tt });
}

// ------------------------------------------------------------------ second pipe opened later
function delayedOpening() {
  const variant = pick(['total', 'total', 'after_second']);
  const a = ri(3, 30);
  const b = ri(3, 30);
  const x = ri(1, a - 1);
  const tank = pick(TANK);
  const together = (a * b) / (a + b); // hours for both from empty
  const rest = (1 - x / a) * together; // hours after B opens
  const total = x + rest;
  if (!isInt(rest * 60) || a === b) return null;
  const P = 'delayed_opening';
  const after = variant === 'after_second';
  const ans = (after ? rest : total) * 60;
  return withGiven(q(P, 3, 75, ['pipes', 'delayed_start'], {
    stem: T(`Pipes A and B can fill a ${tank.en} in ${a} hours and ${b} hours respectively. Pipe A is opened first, and pipe B is also opened ${x} hour${x === 1 ? '' : 's'} later. ${after ? 'How long after pipe B is opened will the ' + tank.en + ' be full?' : 'How long does it take in all to fill the ' + tank.en + '?'}`,
      `পাইপ A ও পাইপ B যথাক্রমে ${a} ঘণ্টা ও ${b} ঘণ্টায় একটি ${tank.bn} ভরতে পারে। প্রথমে পাইপ A খোলা হল, এবং ${x} ঘণ্টা পরে পাইপ B-ও খোলা হল। ${after ? `পাইপ B খোলার কত সময় পরে ${tank.bn} ভরে যাবে?` : `মোট কত সময়ে ${tank.bn} ভরবে?`}`),
    ...choices(ans, hm, minuteHints(after
      ? [[total * 60, 'That counts from when A was opened.', 'এটি A খোলার সময় থেকে গোনা।'], [together * 60, 'A had already filled part of the tank before B came.', 'B খোলার আগেই A ট্যাংকের কিছুটা ভরে ফেলেছিল।']]
      : [[(x + together) * 60, 'The part A filled alone was ignored.', 'A একা যতটা ভরেছে তা বাদ পড়েছে।'], [together * 60, 'Assumed both pipes ran from the start.', 'দুটি পাইপ শুরু থেকেই চলছে ধরা হয়েছে।']])),
    steps: [
      T(`In ${x} hour${x === 1 ? '' : 's'} A alone fills ${x}/${a}; left = ${frac(a - x, a)}.`, `${x} ঘণ্টায় A একা ভরে ${x}/${a}; বাকি = ${frac(a - x, a)}।`),
      T(`Together they fill 1/${a} + 1/${b} = ${frac(a + b, a * b)} per hour, so the rest takes ${frac(a - x, a)} ÷ ${frac(a + b, a * b)} = ${hm(rest * 60).en}.`, `একসঙ্গে ঘণ্টায় ভরে 1/${a} + 1/${b} = ${frac(a + b, a * b)}, তাই বাকি অংশে লাগে ${frac(a - x, a)} ÷ ${frac(a + b, a * b)} = ${hm(rest * 60).bn}।`),
      after
        ? T(`So the ${tank.en} is full ${hm(rest * 60).en} after B is opened.`, `তাই B খোলার ${hm(rest * 60).bn} পরে ${tank.bn} ভরে যাবে।`)
        : T(`Total = ${x} hour${x === 1 ? '' : 's'} + ${hm(rest * 60).en} = ${hm(total * 60).en}.`, `মোট = ${x} ঘণ্টা + ${hm(rest * 60).bn} = ${hm(total * 60).bn}।`),
    ],
    shortcut: T('First take away what A filled alone; the rest is filled at the combined rate.', 'আগে A একা যা ভরেছে তা বাদ দাও; বাকিটা মিলিত হারে ভরে।'),
  }), { variant, a, b, x });
}

// ------------------------------------------------------------------ one inlet, two outlets
function inletWithTwoOutlets() {
  const variant = pick(['fill', 'fill', 'empty']);
  const tank = pick(TANK);
  const P = 'inlet_with_two_outlets';
  // Exam-style hours (divisors of 360/720), so the net time is a whole number of minutes more often.
  const a = pick(OUTLET_HOURS.filter((h) => h <= 30));
  const b = pick(OUTLET_HOURS.filter((h) => h > a));
  const c = pick(OUTLET_HOURS.filter((h) => h > a));
  if (b >= c) return null; // the slower outlet second, so (b, c) and (c, b) are not two questions
  const net = 1 / a - 1 / b - 1 / c; // per hour, filling
  const netText = frac(b * c - a * c - a * b, a * b * c);
  const outText = frac(a * c + a * b - b * c, a * b * c);
  if (variant === 'fill') {
    if (net <= 0) return null;
    const hours = 1 / net;
    if (!isInt(hours * 60) || hours > 72) return null;
    const allAdded = 60 / (1 / a + 1 / b + 1 / c);
    const oneOutlet = 60 / (1 / a - 1 / b);
    return withGiven(q(P, 3, 70, ['pipes', 'inlet_outlet'], {
      stem: T(`An inlet pipe can fill a ${tank.en} in ${a} hours. Two outlet pipes can empty the full ${tank.en} in ${b} hours and ${c} hours respectively. If all three are opened together on the empty ${tank.en}, in how much time will it be full?`,
        `একটি প্রবেশ-পাইপ ${a} ঘণ্টায় একটি ${tank.bn} ভরতে পারে। দুটি নির্গম-পাইপ পূর্ণ ${tank.bn}টি যথাক্রমে ${b} ঘণ্টা ও ${c} ঘণ্টায় খালি করতে পারে। খালি ${tank.bn}-এ তিনটি পাইপ একসঙ্গে খুললে কত সময়ে তা ভরবে?`),
      ...choices(hours * 60, hm, minuteHints([
        [allAdded, 'The outlets were added as if they also filled the tank.', 'নির্গম-পাইপগুলিকেও ভরার পাইপ ধরে যোগ করা হয়েছে।'],
        [oneOutlet, 'One outlet was left out.', 'একটি নির্গম-পাইপ বাদ পড়েছে।'],
      ])),
      steps: [
        T(`Net part filled per hour = 1/${a} − 1/${b} − 1/${c}.`, `ঘণ্টায় নিট ভরা অংশ = 1/${a} − 1/${b} − 1/${c}।`),
        T(`= ${netText} of the ${tank.en}.`, `= ${tank.bn}-এর ${netText} অংশ।`),
        T(`Time = 1 ÷ ${netText} = ${hm(hours * 60).en}.`, `সময় = 1 ÷ ${netText} = ${hm(hours * 60).bn}।`),
      ],
      shortcut: T('Inlets add, outlets subtract; time = 1 ÷ net rate.', 'প্রবেশ-পাইপ যোগ, নির্গম-পাইপ বিয়োগ; সময় = 1 ÷ নিট হার।'),
    }), { variant, a, b, c });
  }
  if (net >= 0) return null;
  const hours = -1 / net;
  if (!isInt(hours * 60) || hours > 72) return null;
  return withGiven(q(P, 4, 75, ['pipes', 'inlet_outlet'], {
    stem: T(`A ${tank.en} is full. An inlet pipe can fill it in ${a} hours, and two outlet pipes can empty it in ${b} hours and ${c} hours respectively. If all three pipes are opened together, in how much time will the ${tank.en} be empty?`,
      `একটি ${tank.bn} পূর্ণ আছে। একটি প্রবেশ-পাইপ এটি ${a} ঘণ্টায় ভরতে পারে, এবং দুটি নির্গম-পাইপ এটি যথাক্রমে ${b} ঘণ্টা ও ${c} ঘণ্টায় খালি করতে পারে। তিনটি পাইপ একসঙ্গে খুললে কত সময়ে ${tank.bn}টি খালি হবে?`),
    ...choices(hours * 60, hm, minuteHints([
      [60 / (1 / b + 1 / c), 'The inlet was ignored; it keeps adding water.', 'প্রবেশ-পাইপটি বাদ পড়েছে; এটি জল ঢালতেই থাকে।'],
      [60 / (1 / a + 1 / b + 1 / c), 'All three were added.', 'তিনটি পাইপের হার যোগ করা হয়েছে।'],
    ])),
    steps: [
      T(`Net part emptied per hour = 1/${b} + 1/${c} − 1/${a}.`, `ঘণ্টায় নিট খালি হওয়া অংশ = 1/${b} + 1/${c} − 1/${a}।`),
      T(`= ${outText} of the ${tank.en}.`, `= ${tank.bn}-এর ${outText} অংশ।`),
      T(`Time = 1 ÷ ${outText} = ${hm(hours * 60).en}.`, `সময় = 1 ÷ ${outText} = ${hm(hours * 60).bn}।`),
    ],
    shortcut: T('When the outlets together beat the inlet, the tank empties at (outlets − inlet).', 'নির্গম-পাইপগুলি মিলে প্রবেশ-পাইপকে ছাড়িয়ে গেলে ট্যাংক খালি হয় (নির্গম − প্রবেশ) হারে।'),
  }), { variant, a, b, c });
}

// ------------------------------------------------------------------ three pipes on a schedule
function scheduleAllThree() {
  const variant = pick(['odd', 'odd', 'even']);
  const a = ri(4, 30);
  const b = ri(4, 30);
  const c = ri(3, 60);
  if (a === b) return null;
  const L = lcm(lcm(a, b), c);
  if (L > 600) return null;
  const [uA, uB, uC] = [L / a, L / b, L / c];
  const fill = uA + uB;
  const withC = fill - uC;
  if (withC <= 0 || uC >= fill) return null;
  const per = variant === 'odd' ? [withC, fill] : [fill, withC]; // net units in the 1st and 2nd hour of each 2-hour cycle
  const cycle = per[0] + per[1];
  const full = Math.floor(L / cycle);
  const left = L - full * cycle;
  let hours;
  if (left === 0) hours = 2 * full;
  else if (left <= per[0]) hours = 2 * full + left / per[0];
  else hours = 2 * full + 1 + (left - per[0]) / per[1];
  if (!isInt(hours * 60) || hours > 60) return null;
  const tank = pick(TANK);
  const P = 'schedule_all_three';
  const hoursText = variant === 'odd'
    ? T('C is open only in the 1st, 3rd, 5th … hours (closed in the 2nd, 4th … hours)', 'C শুধু 1ম, 3য়, 5ম … ঘণ্টায় খোলা থাকে (2য়, 4র্থ … ঘণ্টায় বন্ধ)')
    : T('C is open only in the 2nd, 4th, 6th … hours (closed in the 1st, 3rd … hours)', 'C শুধু 2য়, 4র্থ, 6ষ্ঠ … ঘণ্টায় খোলা থাকে (1ম, 3য় … ঘণ্টায় বন্ধ)');
  return withGiven(q(P, variant === 'odd' ? 4 : 5, 120, ['pipes', 'schedule', 'lcm'], {
    stem: T(`Pipes A and B can fill a ${tank.en} in ${a} hours and ${b} hours, and outlet C can empty it in ${c} hours. A and B run all the time, but ${hoursText.en}. Starting with an empty ${tank.en}, in how much time will it be full?`,
      `পাইপ A ও B যথাক্রমে ${a} ঘণ্টা ও ${b} ঘণ্টায় একটি ${tank.bn} ভরতে পারে, এবং নির্গম-পাইপ C এটি ${c} ঘণ্টায় খালি করতে পারে। A ও B সারাক্ষণ চলে, কিন্তু ${hoursText.bn}। খালি ${tank.bn} থেকে শুরু করলে কত সময়ে তা ভরবে?`),
    ...choices(hours * 60, hm, minuteHints([
      [(60 * L) / withC, 'As if C were open all the time.', 'যেন C সারাক্ষণ খোলা।'],
      [(60 * L) / fill, 'As if C never opened.', 'যেন C কখনও খোলেনি।'],
      [(120 * L) / cycle, 'Whole cycles were assumed; the last cycle may end part-way.', 'পুরো চক্র ধরা হয়েছে; শেষ চক্র মাঝপথে শেষ হতে পারে।'],
    ])),
    steps: [
      T(`Capacity = LCM of ${a}, ${b}, ${c} = ${L} units; A: +${uA}, B: +${uB}, C: −${uC} units per hour.`, `ধারণক্ষমতা = ${a}, ${b}, ${c}-এর ল.সা.গু. = ${L} একক; A: +${uA}, B: +${uB}, C: −${uC} একক প্রতি ঘণ্টা।`),
      T(`Hour with C open: ${withC} units; hour with C closed: ${fill} units; one 2-hour cycle adds ${cycle} units.`, `C খোলা ঘণ্টায়: ${withC} একক; C বন্ধ ঘণ্টায়: ${fill} একক; প্রতি 2 ঘণ্টার চক্রে ${cycle} একক।`),
      T(`${full} cycle${full === 1 ? '' : 's'} (${2 * full} hours) fill ${full * cycle} units; the remaining ${left} units take ${hm((hours - 2 * full) * 60).en}.`, `${full}টি চক্রে (${2 * full} ঘণ্টা) ভরে ${full * cycle} একক; বাকি ${left} একক ভরতে লাগে ${hm((hours - 2 * full) * 60).bn}।`),
      T(`Total = ${hm(hours * 60).en}.`, `মোট = ${hm(hours * 60).bn}।`),
    ],
    shortcut: T('Units = LCM; add whole cycles, then walk the last hours one by one.', 'একক = ল.সা.গু.; পুরো চক্রগুলি যোগ করো, তারপর শেষ ঘণ্টাগুলি একটি একটি করে দেখো।'),
  }), { variant, a, b, c });
}

const MAKERS = {
  fraction_rate: fractionRate,
  efficiency_ratio_pipes: efficiencyRatioPipes,
  delayed_opening: delayedOpening,
  inlet_with_two_outlets: inletWithTwoOutlets,
  schedule_all_three: scheduleAllThree,
};

module.exports = {
  subject: 'quant',
  topics: [{ topic: 'pipes_cistern', weight: 1, gens: Object.values(MAKERS).map((m) => retry(m)) }],
  MAKERS,
};
