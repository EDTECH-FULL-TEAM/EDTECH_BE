'use strict';

/**
 * Time, Speed & Distance: question types for the learning patterns that had no questions
 * (db/patterns/quant/time_speed_distance.js): stoppage time per hour, and races ("A beats
 * B by …"), including the three-runner and "by x metres or t seconds" forms at the
 * challenge level. See coverage_util.js for `given`.
 */

const { ri, pick, T, build, names, n2 } = require('../common');
const { retry, choices, unit, hint, clean, isInt, ratioChoices, withGiven } = require('./coverage_util');

const KMPH = unit('km/h', 'কিমি/ঘণ্টা');
const MIN = unit('minutes', 'মিনিট');
const METRES = unit('m', 'মিটার');
const SECONDS = unit('seconds', 'সেকেন্ড');
const MPS = unit('m/s', 'মিটার/সেকেন্ড');

const q = (pattern, difficulty, time, tags, body) => build({ topic: 'time_speed_distance', subtopic: pattern, pattern, tags, difficulty, time, ...body });

// ------------------------------------------------------------------ stoppage time
const FULL = [30, 36, 40, 45, 48, 50, 54, 60, 64, 72, 75, 80, 84, 90, 96, 100, 108, 120];
const VEHICLE = [T('A train', 'একটি ট্রেন'), T('A bus', 'একটি বাস'), T('A car', 'একটি গাড়ি')];

function stoppageTime() {
  const variant = pick(['minutes_per_hour', 'minutes_per_hour', 'speed_with', 'speed_without']);
  const S = pick(FULL);
  const m = ri(2, 30);
  const s = (S * (60 - m)) / 60;
  if (!isInt(s)) return null;
  const v = pick(VEHICLE);
  const P = 'stoppage_time';
  if (variant === 'minutes_per_hour') {
    return withGiven(q(P, 3, 50, ['speed_distance', 'stoppage'], {
      stem: T(`${v.en} runs at ${S} km/h without stoppages and at ${s} km/h including stoppages. For how many minutes per hour does it stop?`,
        `${v.bn} বিরতি ছাড়া ঘণ্টায় ${S} কিমি এবং বিরতি সহ ঘণ্টায় ${s} কিমি বেগে চলে। প্রতি ঘণ্টায় এটি কত মিনিট থামে?`),
      ...choices(m, MIN, [
        hint(S - s, 'The difference in speed is km, not minutes: divide it by the full speed.', 'বেগের পার্থক্য কিমি, মিনিট নয়: পূর্ণ বেগ দিয়ে ভাগ করতে হবে।'),
        hint((60 * (S - s)) / s, 'Divided by the slower speed; the lost distance is covered at the full speed.', 'কম বেগ দিয়ে ভাগ করা হয়েছে; হারানো দূরত্ব পূর্ণ বেগেই অতিক্রম হত।'),
      ]),
      steps: [
        T(`Because of stoppages it covers ${S} − ${s} = ${S - s} km less in each hour.`, `বিরতির জন্য প্রতি ঘণ্টায় ${S} − ${s} = ${S - s} কিমি কম যায়।`),
        T(`At ${S} km/h, ${S - s} km takes ${S - s} ÷ ${S} hour.`, `ঘণ্টায় ${S} কিমি বেগে ${S - s} কিমি যেতে ${S - s} ÷ ${S} ঘণ্টা লাগে।`),
        T(`= ${S - s} × 60 ÷ ${S} = ${m} minutes per hour.`, `= ${S - s} × 60 ÷ ${S} = প্রতি ঘণ্টায় ${m} মিনিট।`),
      ],
      shortcut: T('Stoppage per hour = (difference of speeds ÷ speed without stoppages) × 60 minutes.', 'প্রতি ঘণ্টায় বিরতি = (বেগের পার্থক্য ÷ বিরতি ছাড়া বেগ) × 60 মিনিট।'),
    }), { variant, S, s });
  }
  if (variant === 'speed_with') {
    return withGiven(q(P, 3, 50, ['speed_distance', 'stoppage'], {
      stem: T(`Without stoppages ${v.en.toLowerCase()} runs at ${S} km/h. It stops for ${m} minutes in every hour. What is its average speed including stoppages?`,
        `বিরতি ছাড়া ${v.bn} ঘণ্টায় ${S} কিমি বেগে চলে। প্রতি ঘণ্টায় এটি ${m} মিনিট থামে। বিরতি সহ এর গড় বেগ কত?`),
      ...choices(s, KMPH, [
        hint(S - m, 'Minutes were subtracted from km/h.', 'কিমি/ঘণ্টা থেকে মিনিট বিয়োগ করা হয়েছে।'),
        hint((S * m) / 60, 'That is the distance lost each hour, not the speed.', 'এটি প্রতি ঘণ্টায় হারানো দূরত্ব, বেগ নয়।'),
      ]),
      steps: [
        T(`In each hour it moves for 60 − ${m} = ${60 - m} minutes.`, `প্রতি ঘণ্টায় এটি 60 − ${m} = ${60 - m} মিনিট চলে।`),
        T(`Distance in that hour = ${S} × ${60 - m}/60 km.`, `ওই ঘণ্টায় দূরত্ব = ${S} × ${60 - m}/60 কিমি।`),
        T(`= ${s} km, so the average speed is ${s} km/h.`, `= ${s} কিমি, তাই গড় বেগ ঘণ্টায় ${s} কিমি।`),
      ],
      shortcut: T('Speed with stoppages = speed without × (60 − stop minutes) ÷ 60.', 'বিরতি সহ বেগ = বিরতি ছাড়া বেগ × (60 − থামার মিনিট) ÷ 60।'),
    }), { variant, S, m });
  }
  return withGiven(q(P, 4, 60, ['speed_distance', 'stoppage', 'reverse'], {
    stem: T(`Including stoppages, ${v.en.toLowerCase()} averages ${s} km/h. It stops for ${m} minutes in every hour. What is its speed without stoppages?`,
      `বিরতি সহ ${v.bn} গড়ে ঘণ্টায় ${s} কিমি যায়। প্রতি ঘণ্টায় এটি ${m} মিনিট থামে। বিরতি ছাড়া এর বেগ কত?`),
    ...choices(S, KMPH, [
      hint(s + m, 'Minutes were added to km/h.', 'কিমি/ঘণ্টার সঙ্গে মিনিট যোগ করা হয়েছে।'),
      hint((s * (60 + m)) / 60, 'Scaled up by (60 + m)/60; the moving time is (60 − m) minutes, so divide by it.', '(60 + m)/60 দিয়ে বাড়ানো হয়েছে; চলার সময় (60 − m) মিনিট, তাই তা দিয়ে ভাগ করতে হবে।'),
    ]),
    steps: [
      T(`In each hour it moves for 60 − ${m} = ${60 - m} minutes and covers ${s} km.`, `প্রতি ঘণ্টায় এটি 60 − ${m} = ${60 - m} মিনিট চলে এবং ${s} কিমি যায়।`),
      T(`So ${s} km take ${60 - m}/60 hour of actual running.`, `অর্থাৎ ${s} কিমি যেতে আসলে ${60 - m}/60 ঘণ্টা চলতে হয়।`),
      T(`Speed without stoppages = ${s} × 60 ÷ ${60 - m} = ${S} km/h.`, `বিরতি ছাড়া বেগ = ${s} × 60 ÷ ${60 - m} = ঘণ্টায় ${S} কিমি।`),
    ],
    shortcut: T('Speed without = speed with × 60 ÷ (60 − stop minutes).', 'বিরতি ছাড়া বেগ = বিরতি সহ বেগ × 60 ÷ (60 − থামার মিনিট)।'),
  }), { variant, s, m });
}

// ------------------------------------------------------------------ races
const RACES = [100, 200, 400, 500, 800, 1000, 1500, 2000];

function racesBeats() {
  const variant = pick(['speed_ratio', 'b_speed', 'b_time', 'three_runners', 'three_runners', 'beats_by_time', 'start_chain']);
  const L = pick(RACES);
  const P = 'races_beats';
  const [A, B, C] = names(3);
  const race = T(`In a ${L} m race`, `${L} মিটার দৌড়ে`);
  if (variant === 'speed_ratio') {
    const d = pick([5, 10, 20, 25, 40, 50, 60, 75, 80, 100, 120, 125, 150, 200, 250]);
    if (d >= L / 2) return null;
    return withGiven(q(P, 3, 50, ['race', 'speed_ratio'], {
      stem: T(`${race.en}, ${A.en} beats ${B.en} by ${d} m. What is the ratio of ${A.en}'s speed to ${B.en}'s speed?`, `${race.bn} ${A.bn} ${B.bn}-কে ${d} মিটারে হারায়। ${A.bn} ও ${B.bn}-এর বেগের অনুপাত কত?`),
      ...ratioChoices([L, L - d], [
        [[L - d, L], 'The ratio is reversed: the winner is faster.', 'অনুপাত উল্টো: বিজয়ী বেশি দ্রুত।'],
        [[L, d], 'Compared with the margin, not with the distance the loser ran.', 'পরাজিতের দৌড়ানো দূরত্বের বদলে ব্যবধানের সঙ্গে তুলনা করা হয়েছে।'],
      ]),
      steps: [
        T(`When ${A.en} finishes ${L} m, ${B.en} has run ${L} − ${d} = ${L - d} m.`, `${A.bn} যখন ${L} মিটার শেষ করে, ${B.bn} তখন ${L} − ${d} = ${L - d} মিটার দৌড়েছে।`),
        T('In the same time, speeds are in the ratio of distances.', 'একই সময়ে বেগের অনুপাত = দূরত্বের অনুপাত।'),
        T(`Ratio = ${L} : ${L - d}, in lowest terms.`, `অনুপাত = ${L} : ${L - d}, লঘিষ্ঠ আকারে।`),
      ],
      shortcut: T('A beats B by d in a race of L: speed ratio = L : (L − d).', 'L দৌড়ে A, B-কে d-তে হারালে: বেগের অনুপাত = L : (L − d)।'),
    }), { variant, L, d });
  }
  if (variant === 'b_speed' || variant === 'b_time') {
    const d = pick([10, 20, 25, 40, 50, 60, 80, 100, 125, 150, 200, 250]);
    if (d >= L / 2) return null;
    if (variant === 'b_speed') {
      const vA = pick([4, 5, 6, 7.5, 8, 9, 10, 12.5]);
      const vB = (vA * (L - d)) / L;
      if (!clean(vB) || !clean(L / vA)) return null;
      return withGiven(q(P, 3, 55, ['race', 'speed'], {
        stem: T(`${race.en}, ${A.en} beats ${B.en} by ${d} m. If ${A.en} runs at ${vA} m/s, what is ${B.en}'s speed?`, `${race.bn} ${A.bn} ${B.bn}-কে ${d} মিটারে হারায়। ${A.bn}-এর বেগ সেকেন্ডে ${vA} মিটার হলে ${B.bn}-এর বেগ কত?`),
        ...choices(vB, MPS, [
          hint((vA * L) / (L - d), 'The ratio was turned upside down: the loser is slower.', 'অনুপাত উল্টে গেছে: পরাজিত ধীরগতির।'),
          hint((vA * d) / L, 'Used the margin instead of the distance the loser ran.', 'পরাজিতের দৌড়ানো দূরত্বের বদলে ব্যবধান নেওয়া হয়েছে।'),
        ]),
        steps: [
          T(`${A.en} takes ${L} ÷ ${vA} = ${L / vA} s to finish.`, `${A.bn}-এর শেষ করতে লাগে ${L} ÷ ${vA} = ${L / vA} সেকেন্ড।`),
          T(`In that time ${B.en} runs ${L - d} m.`, `ওই সময়ে ${B.bn} দৌড়ায় ${L - d} মিটার।`),
          T(`${B.en}'s speed = ${L - d} ÷ ${L / vA} = ${vB} m/s.`, `${B.bn}-এর বেগ = ${L - d} ÷ ${L / vA} = সেকেন্ডে ${vB} মিটার।`),
        ],
        shortcut: T('Loser’s speed = winner’s speed × (L − d)/L.', 'পরাজিতের বেগ = বিজয়ীর বেগ × (L − d)/L।'),
      }), { variant, L, d, vA });
    }
    const tA = ri(10, 400);
    const tB = (tA * L) / (L - d);
    if (!isInt(tB)) return null;
    return withGiven(q(P, 4, 60, ['race', 'time'], {
      stem: T(`${race.en}, ${A.en} beats ${B.en} by ${d} m. ${A.en} finishes in ${tA} seconds. In how many seconds does ${B.en} finish the race?`, `${race.bn} ${A.bn} ${B.bn}-কে ${d} মিটারে হারায়। ${A.bn} ${tA} সেকেন্ডে দৌড় শেষ করে। ${B.bn} কত সেকেন্ডে দৌড় শেষ করে?`),
      ...choices(tB, SECONDS, [
        hint(tA + d, 'Metres were added to seconds.', 'সেকেন্ডের সঙ্গে মিটার যোগ করা হয়েছে।'),
        hint((tA * (L - d)) / L, 'The loser takes longer, not less time.', 'পরাজিতের বেশি সময় লাগে, কম নয়।'),
      ]),
      steps: [
        T(`In ${tA} s ${B.en} runs ${L - d} m, so ${B.en}'s speed = ${L - d}/${tA} m/s.`, `${tA} সেকেন্ডে ${B.bn} দৌড়ায় ${L - d} মিটার, তাই বেগ = ${L - d}/${tA} মিটার/সেকেন্ড।`),
        T(`Time for ${L} m = ${L} × ${tA} ÷ ${L - d}.`, `${L} মিটারের সময় = ${L} × ${tA} ÷ ${L - d}।`),
        T(`= ${tB} seconds.`, `= ${tB} সেকেন্ড।`),
      ],
      shortcut: T('Loser’s time = winner’s time × L/(L − d).', 'পরাজিতের সময় = বিজয়ীর সময় × L/(L − d)।'),
    }), { variant, L, d, tA });
  }
  if (variant === 'three_runners') {
    const d1 = pick([5, 10, 20, 25, 40, 50, 60, 80, 100, 125, 200]);
    const d2 = pick([5, 10, 20, 25, 40, 50, 60, 80, 100, 125, 200]);
    if (d1 >= L / 3 || d2 >= L / 3) return null;
    const ans = L - ((L - d1) * (L - d2)) / L;
    if (!clean(ans)) return null;
    return withGiven(q(P, 5, 90, ['race', 'three_runners', 'multi_step'], {
      stem: T(`${race.en}, ${A.en} beats ${B.en} by ${d1} m, and in another ${L} m race ${B.en} beats ${C.en} by ${d2} m. By how many metres will ${A.en} beat ${C.en} in a ${L} m race?`,
        `${L} মিটার দৌড়ে ${A.bn} ${B.bn}-কে ${d1} মিটারে হারায়, আর আরেকটি ${L} মিটার দৌড়ে ${B.bn} ${C.bn}-কে ${d2} মিটারে হারায়। ${L} মিটার দৌড়ে ${A.bn} ${C.bn}-কে কত মিটারে হারাবে?`),
      ...choices(ans, METRES, [
        hint(d1 + d2, 'The margins cannot simply be added: B’s margin over C is on B’s full race, not on the part B ran.', 'ব্যবধান সরাসরি যোগ করা যায় না: C-এর উপর B-এর ব্যবধান B-এর পুরো দৌড়ের হিসাবে, B যতটা দৌড়েছে তার নয়।'),
        hint(Math.abs(d1 - d2), 'The margins were subtracted.', 'ব্যবধানগুলি বিয়োগ করা হয়েছে।'),
      ]),
      steps: [
        T(`While ${A.en} runs ${L} m, ${B.en} runs ${L - d1} m.`, `${A.bn} যখন ${L} মিটার দৌড়ায়, ${B.bn} দৌড়ায় ${L - d1} মিটার।`),
        T(`While ${B.en} runs ${L} m, ${C.en} runs ${L - d2} m; so while ${B.en} runs ${L - d1} m, ${C.en} runs ${L - d1} × ${L - d2} ÷ ${L} = ${n2(L - ans)} m.`,
          `${B.bn} যখন ${L} মিটার দৌড়ায়, ${C.bn} দৌড়ায় ${L - d2} মিটার; তাই ${B.bn} ${L - d1} মিটার দৌড়ালে ${C.bn} দৌড়ায় ${L - d1} × ${L - d2} ÷ ${L} = ${n2(L - ans)} মিটার।`),
        T(`${A.en} beats ${C.en} by ${L} − ${n2(L - ans)} = ${n2(ans)} m.`, `${A.bn} ${C.bn}-কে হারায় ${L} − ${n2(L - ans)} = ${n2(ans)} মিটারে।`),
      ],
      shortcut: T('Chain the ratios: C’s distance = L × (L − d₁)/L × (L − d₂)/L.', 'অনুপাত পরপর গুণ করো: C-এর দূরত্ব = L × (L − d₁)/L × (L − d₂)/L।'),
    }), { variant, L, d1, d2 });
  }
  if (variant === 'beats_by_time') {
    // B's speed = d / t; A's time = L·t/d − t
    const d = pick([10, 20, 25, 40, 50, 60, 80, 100, 125, 200]);
    const t = ri(2, 30);
    const tB = (L * t) / d;
    const tA = tB - t;
    if (d >= L / 3 || !isInt(tB) || tA <= 0) return null;
    return withGiven(q(P, 5, 90, ['race', 'time', 'multi_step'], {
      stem: T(`${race.en}, ${A.en} beats ${B.en} by ${d} m or ${t} seconds. How long does ${A.en} take to finish the race?`, `${race.bn} ${A.bn} ${B.bn}-কে ${d} মিটার বা ${t} সেকেন্ডে হারায়। ${A.bn}-এর দৌড় শেষ করতে কত সময় লাগে?`),
      ...choices(tA, SECONDS, [
        hint(tB, 'That is B’s time; A finishes t seconds earlier.', 'এটি B-এর সময়; A তার t সেকেন্ড আগে শেষ করে।'),
        hint(tB + t, 'The t seconds were added instead of subtracted.', 't সেকেন্ড বিয়োগের বদলে যোগ করা হয়েছে।'),
      ]),
      steps: [
        T(`${B.en} covers the last ${d} m in ${t} s, so ${B.en}'s speed = ${d}/${t} m/s.`, `${B.bn} শেষ ${d} মিটার যায় ${t} সেকেন্ডে, তাই ${B.bn}-এর বেগ = ${d}/${t} মিটার/সেকেন্ড।`),
        T(`${B.en}'s time for ${L} m = ${L} × ${t} ÷ ${d} = ${tB} s.`, `${L} মিটারে ${B.bn}-এর সময় = ${L} × ${t} ÷ ${d} = ${tB} সেকেন্ড।`),
        T(`${A.en} finishes ${t} s earlier: ${tB} − ${t} = ${tA} s.`, `${A.bn} ${t} সেকেন্ড আগে শেষ করে: ${tB} − ${t} = ${tA} সেকেন্ড।`),
      ],
      shortcut: T('“By d m or t s” means the loser runs d m in t s; that gives the loser’s speed.', '“d মিটার বা t সেকেন্ডে” মানে পরাজিত t সেকেন্ডে d মিটার যায়; এ থেকে তার বেগ।'),
    }), { variant, L, d, t });
  }
  // start_chain: A can give B a start of d and C a start of e in L; what start can B give C?
  const d = pick([10, 20, 25, 40, 50, 60, 80, 100]);
  const e = pick([20, 40, 50, 60, 75, 80, 100, 120, 150, 200]);
  if (e <= d || e >= L / 2) return null;
  const ans = L - (L * (L - e)) / (L - d);
  if (!clean(ans) || ans <= 0) return null;
  return withGiven(q(P, 5, 90, ['race', 'start', 'multi_step'], {
    stem: T(`In a ${L} m race, ${A.en} can give ${B.en} a start of ${d} m and ${C.en} a start of ${e} m. How much start can ${B.en} give ${C.en} in a ${L} m race?`,
      `${L} মিটার দৌড়ে ${A.bn} ${B.bn}-কে ${d} মিটার এবং ${C.bn}-কে ${e} মিটার এগিয়ে দিতে পারে। ${L} মিটার দৌড়ে ${B.bn} ${C.bn}-কে কত মিটার এগিয়ে দিতে পারবে?`),
    ...choices(ans, METRES, [
      hint(e - d, 'The starts cannot simply be subtracted: they are measured on A’s race, not on B’s.', 'এগিয়ে দেওয়া দূরত্ব সরাসরি বিয়োগ করা যায় না: সেগুলি A-এর দৌড়ের হিসাবে, B-এর নয়।'),
      hint(e + d, 'The starts were added.', 'এগিয়ে দেওয়া দূরত্বগুলি যোগ করা হয়েছে।'),
    ]),
    steps: [
      T(`While ${A.en} runs ${L} m, ${B.en} runs ${L - d} m and ${C.en} runs ${L - e} m.`, `${A.bn} যখন ${L} মিটার দৌড়ায়, ${B.bn} দৌড়ায় ${L - d} মিটার এবং ${C.bn} দৌড়ায় ${L - e} মিটার।`),
      T(`So while ${B.en} runs ${L} m, ${C.en} runs ${L} × ${L - e} ÷ ${L - d} = ${L - ans} m.`, `তাই ${B.bn} ${L} মিটার দৌড়ালে ${C.bn} দৌড়ায় ${L} × ${L - e} ÷ ${L - d} = ${L - ans} মিটার।`),
      T(`Start ${B.en} can give = ${L} − ${L - ans} = ${ans} m.`, `${B.bn} এগিয়ে দিতে পারে ${L} − ${L - ans} = ${ans} মিটার।`),
    ],
    shortcut: T('Compare B and C through A: C’s distance when B runs L = L × (L − e)/(L − d).', 'A-এর মাধ্যমে B ও C তুলনা করো: B L দৌড়ালে C যায় L × (L − e)/(L − d)।'),
  }), { variant, L, d, e });
}

const MAKERS = { stoppage_time: stoppageTime, races_beats: racesBeats };

module.exports = {
  subject: 'quant',
  topics: [{ topic: 'time_speed_distance', weight: 1, gens: Object.values(MAKERS).map((m) => retry(m)) }],
  MAKERS,
};
