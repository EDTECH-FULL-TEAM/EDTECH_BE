'use strict';

/**
 * Mensuration: question types for the learning patterns that had few or no questions
 * (db/patterns/quant/mensuration.js): hemisphere, rhombus / parallelogram / equilateral
 * triangle, four walls and flooring, sector, frustum, water rise on immersion, wire bent
 * into another shape, and inscribed / circumscribed figures. π is always 22/7 and the
 * numbers are chosen so that every answer is exact. See coverage_util.js for `given`.
 */

const { ri, pick, T, build } = require('../common');
const { retry, choices, unit, rupee, hint, clean, isInt, withGiven } = require('./coverage_util');

const PI_EN = '(Take π = 22/7)';
const PI_BN = '(π = 22/7 ধরো)';
const LEN = { cm: T('cm', 'সেমি'), m: T('m', 'মিটার') };
const AREA = { cm: unit('cm²', 'বর্গ সেমি'), m: unit('m²', 'বর্গ মিটার') };
const VOL = { cm: unit('cm³', 'ঘন সেমি'), m: unit('m³', 'ঘন মিটার') };
const lenOf = (u) => unit(LEN[u].en, LEN[u].bn);

const q = (pattern, difficulty, time, tags, body) => build({ topic: 'mensuration', subtopic: pattern, pattern, tags, difficulty, time, ...body });

// ------------------------------------------------------------------ hemisphere
function hemisphere() {
  const variant = pick(['curved', 'total', 'volume', 'dome_cost', 'radius_from_total']);
  const u = pick(['cm', 'm']);
  if (variant === 'volume') {
    const r = pick([10.5, 21, 31.5, 42, 52.5, 63]);
    const V = (44 * r ** 3) / 21;
    const bowl = pick([true, false]);
    return withGiven(q('hemisphere', 2, 50, ['hemisphere', 'volume'], {
      stem: bowl
        ? T(`A hemispherical bowl has an inner radius of ${r} ${LEN[u].en}. How much can it hold (its volume)? ${PI_EN}`, `একটি অর্ধগোলাকার বাটির ভিতরের ব্যাসার্ধ ${r} ${LEN[u].bn}। বাটিটিতে কতটা ধরবে (আয়তন কত)? ${PI_BN}`)
        : T(`Find the volume of a solid hemisphere of radius ${r} ${LEN[u].en}. ${PI_EN}`, `${r} ${LEN[u].bn} ব্যাসার্ধবিশিষ্ট একটি নিরেট অর্ধগোলকের আয়তন কত? ${PI_BN}`),
      ...choices(V, VOL[u], [
        hint(2 * V, 'That is the volume of the whole sphere (4/3 πr³).', 'এটি পুরো গোলকের আয়তন (4/3 πr³)।'),
        hint((3 * V) / 2, 'The factor 2/3 was dropped: volume is 2/3 πr³.', '2/3 গুণকটি বাদ পড়েছে: আয়তন = 2/3 πr³।'),
      ]),
      steps: [
        T('Volume of a hemisphere = (2/3)πr³ (half of a sphere’s 4/3 πr³).', 'অর্ধগোলকের আয়তন = (2/3)πr³ (গোলকের 4/3 πr³-এর অর্ধেক)।'),
        T(`= (2/3) × (22/7) × ${r} × ${r} × ${r}`, `= (2/3) × (22/7) × ${r} × ${r} × ${r}`),
        T(`= ${VOL[u](V).en}`, `= ${VOL[u](V).bn}`),
      ],
      shortcut: T('Hemisphere volume = half the sphere: (2/3)πr³.', 'অর্ধগোলকের আয়তন = গোলকের অর্ধেক: (2/3)πr³।'),
    }), { variant, r });
  }
  const k = ri(1, 16);
  const r = 3.5 * k;
  const csa = 77 * k * k; // 2πr² with r = 3.5k
  const tsa = 115.5 * k * k; // 3πr²
  if (variant === 'curved') {
    return withGiven(q('hemisphere', 2, 45, ['hemisphere', 'surface_area'], {
      stem: T(`Find the curved surface area of a hemisphere of radius ${r} ${LEN[u].en}. ${PI_EN}`, `${r} ${LEN[u].bn} ব্যাসার্ধবিশিষ্ট অর্ধগোলকের বক্রতলের ক্ষেত্রফল কত? ${PI_BN}`),
      ...choices(csa, AREA[u], [
        hint(tsa, 'That is the total surface (3πr²); the flat face is not part of the curved surface.', 'এটি সমগ্রতল (3πr²); সমতল অংশটি বক্রতলের মধ্যে পড়ে না।'),
        hint(2 * csa, 'That is the surface of the whole sphere (4πr²).', 'এটি পুরো গোলকের তলের ক্ষেত্রফল (4πr²)।'),
      ]),
      steps: [
        T('Curved surface of a hemisphere = 2πr² (half of the sphere’s 4πr²).', 'অর্ধগোলকের বক্রতল = 2πr² (গোলকের 4πr²-এর অর্ধেক)।'),
        T(`= 2 × (22/7) × ${r} × ${r}`, `= 2 × (22/7) × ${r} × ${r}`),
        T(`= ${AREA[u](csa).en}`, `= ${AREA[u](csa).bn}`),
      ],
      shortcut: T('Hemisphere: curved 2πr², total 3πr² (curved + the flat circle πr²).', 'অর্ধগোলক: বক্রতল 2πr², সমগ্রতল 3πr² (বক্রতল + সমতল বৃত্ত πr²)।'),
    }), { variant, r });
  }
  if (variant === 'total') {
    return withGiven(q('hemisphere', 2, 45, ['hemisphere', 'surface_area'], {
      stem: T(`Find the total surface area of a solid hemisphere of radius ${r} ${LEN[u].en}. ${PI_EN}`, `${r} ${LEN[u].bn} ব্যাসার্ধবিশিষ্ট একটি নিরেট অর্ধগোলকের সমগ্রতলের ক্ষেত্রফল কত? ${PI_BN}`),
      ...choices(tsa, AREA[u], [
        hint(csa, 'Only the curved surface (2πr²); the flat circular face πr² was left out.', 'শুধু বক্রতল (2πr²) নেওয়া হয়েছে; সমতল বৃত্তাকার তল πr² বাদ পড়েছে।'),
        hint(2 * csa, 'That is the surface of the whole sphere (4πr²).', 'এটি পুরো গোলকের তলের ক্ষেত্রফল (4πr²)।'),
      ]),
      steps: [
        T('Total surface = curved surface + flat face = 2πr² + πr² = 3πr².', 'সমগ্রতল = বক্রতল + সমতল = 2πr² + πr² = 3πr²।'),
        T(`= 3 × (22/7) × ${r} × ${r}`, `= 3 × (22/7) × ${r} × ${r}`),
        T(`= ${AREA[u](tsa).en}`, `= ${AREA[u](tsa).bn}`),
      ],
      shortcut: T('Solid hemisphere: total surface = 3πr².', 'নিরেট অর্ধগোলক: সমগ্রতল = 3πr²।'),
    }), { variant, r });
  }
  if (variant === 'dome_cost') {
    const kd = ri(1, 6);
    const rd = 3.5 * kd;
    const rate = pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]);
    const area = 77 * kd * kd;
    const cost = area * rate;
    return withGiven(q('hemisphere', 3, 60, ['hemisphere', 'surface_area', 'cost'], {
      stem: T(`The inside of a hemispherical dome of radius ${rd} m is to be painted at ₹${rate} per m². Find the cost. ${PI_EN}`, `${rd} মিটার ব্যাসার্ধবিশিষ্ট একটি অর্ধগোলাকার গম্বুজের ভিতরের দিক প্রতি বর্গ মিটার ₹${rate} দরে রং করতে হবে। খরচ কত? ${PI_BN}`),
      ...choices(cost, rupee, [
        hint(115.5 * kd * kd * rate, 'The floor (flat circle) is not painted; use the curved surface 2πr² only.', 'মেঝে (সমতল বৃত্ত) রং হয় না; শুধু বক্রতল 2πr² নিতে হবে।'),
        hint(2 * cost, 'That paints a whole sphere (4πr²).', 'এতে পুরো গোলক রং করা হয়েছে (4πr²)।'),
      ]),
      steps: [
        T(`Inner curved surface = 2πr² = 2 × (22/7) × ${rd} × ${rd} = ${area} m².`, `ভিতরের বক্রতল = 2πr² = 2 × (22/7) × ${rd} × ${rd} = ${area} বর্গ মিটার।`),
        T(`Cost = area × rate = ${area} × ${rate}.`, `খরচ = ক্ষেত্রফল × দর = ${area} × ${rate}।`),
        T(`= ₹${cost}.`, `= ₹${cost}।`),
      ],
      shortcut: T('A dome has no floor to paint: use 2πr², not 3πr².', 'গম্বুজের মেঝে রং হয় না: 3πr² নয়, 2πr² নাও।'),
    }), { variant, r: rd, rate });
  }
  // radius_from_total
  return withGiven(q('hemisphere', 3, 60, ['hemisphere', 'surface_area', 'reverse'], {
    stem: T(`The total surface area of a solid hemisphere is ${tsa} ${LEN[u].en}². Find its radius. ${PI_EN}`, `একটি নিরেট অর্ধগোলকের সমগ্রতলের ক্ষেত্রফল ${tsa} বর্গ ${LEN[u].bn}। এর ব্যাসার্ধ কত? ${PI_BN}`),
    ...choices(r, lenOf(u), [
      hint(2 * r, 'That is the diameter.', 'এটি ব্যাস।'),
    ]),
    steps: [
      T(`Total surface = 3πr², so r² = ${tsa} ÷ (3 × 22/7) = ${tsa} × 7 ÷ 66.`, `সমগ্রতল = 3πr², তাই r² = ${tsa} ÷ (3 × 22/7) = ${tsa} × 7 ÷ 66।`),
      T(`r² = ${r * r}.`, `r² = ${r * r}।`),
      T(`r = ${r} ${LEN[u].en}.`, `r = ${r} ${LEN[u].bn}।`),
    ],
    shortcut: T('Divide by 3π first, then take the square root.', 'আগে 3π দিয়ে ভাগ করো, তারপর বর্গমূল নাও।'),
  }), { variant, tsa });
}

// ------------------------------------------------------------------ rhombus, parallelogram, equilateral triangle
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [12, 16, 20]];

function rhombusParallelogramEquilateral() {
  const variant = pick(['rhombus_area', 'rhombus_perimeter', 'parallelogram_area', 'parallelogram_height', 'equilateral_area']);
  const u = pick(['cm', 'm']);
  const P = 'rhombus_parallelogram_equilateral';
  if (variant === 'rhombus_area') {
    const d1 = ri(4, 48);
    const d2 = ri(4, 48);
    if (d1 === d2 || (d1 * d2) % 2) return null;
    const A = (d1 * d2) / 2;
    return withGiven(q(P, 1, 35, ['rhombus', 'area'], {
      stem: T(`The diagonals of a rhombus are ${d1} ${LEN[u].en} and ${d2} ${LEN[u].en}. Find its area.`, `একটি রম্বসের কর্ণদুটি ${d1} ${LEN[u].bn} ও ${d2} ${LEN[u].bn}। এর ক্ষেত্রফল কত?`),
      ...choices(A, AREA[u], [
        hint(d1 * d2, 'The ½ was dropped: area = ½ × d₁ × d₂.', '½ বাদ পড়েছে: ক্ষেত্রফল = ½ × d₁ × d₂।'),
        hint(d1 * d2 / 4, 'Halved twice.', 'দুবার অর্ধেক করা হয়েছে।'),
      ]),
      steps: [
        T('Area of a rhombus = ½ × product of the diagonals.', 'রম্বসের ক্ষেত্রফল = ½ × কর্ণদ্বয়ের গুণফল।'),
        T(`= ½ × ${d1} × ${d2}`, `= ½ × ${d1} × ${d2}`),
        T(`= ${A}`, `= ${A}`),
      ],
      shortcut: T('Rhombus: ½ d₁d₂ (the diagonals cut it into four equal right triangles).', 'রম্বস: ½ d₁d₂ (কর্ণদুটি একে চারটি সমান সমকোণী ত্রিভুজে ভাগ করে)।'),
    }), { variant, d1, d2 });
  }
  if (variant === 'rhombus_perimeter') {
    const [a, b, c] = pick(TRIPLES);
    const k = ri(1, 4);
    const d1 = 2 * a * k;
    const d2 = 2 * b * k;
    const side = c * k;
    return withGiven(q(P, 2, 50, ['rhombus', 'perimeter', 'pythagoras'], {
      stem: T(`The diagonals of a rhombus are ${d1} ${LEN[u].en} and ${d2} ${LEN[u].en}. Find its perimeter.`, `একটি রম্বসের কর্ণদুটি ${d1} ${LEN[u].bn} ও ${d2} ${LEN[u].bn}। এর পরিসীমা কত?`),
      ...choices(4 * side, lenOf(u), [
        hint(side, 'That is one side; the perimeter is 4 sides.', 'এটি একটি বাহু; পরিসীমা = 4 বাহু।'),
        hint(2 * (d1 + d2), 'The diagonals are not the sides.', 'কর্ণ আর বাহু এক নয়।'),
      ]),
      steps: [
        T(`The diagonals bisect each other at right angles: halves are ${a * k} and ${b * k}.`, `কর্ণদুটি পরস্পরকে সমকোণে সমদ্বিখণ্ডিত করে: অর্ধেকগুলি ${a * k} ও ${b * k}।`),
        T(`Side = √(${a * k}² + ${b * k}²) = ${side}.`, `বাহু = √(${a * k}² + ${b * k}²) = ${side}।`),
        T(`Perimeter = 4 × ${side} = ${4 * side}.`, `পরিসীমা = 4 × ${side} = ${4 * side}।`),
      ],
      shortcut: T('Side of a rhombus = √((d₁/2)² + (d₂/2)²).', 'রম্বসের বাহু = √((d₁/2)² + (d₂/2)²)।'),
    }), { variant, d1, d2 });
  }
  if (variant === 'parallelogram_area' || variant === 'parallelogram_height') {
    const b = ri(5, 60);
    const h = ri(3, 40);
    if (b === h) return null;
    const A = b * h;
    if (variant === 'parallelogram_area') {
      return withGiven(q(P, 1, 30, ['parallelogram', 'area'], {
        stem: T(`A parallelogram has a base of ${b} ${LEN[u].en} and a height of ${h} ${LEN[u].en}. Find its area.`, `একটি সামান্তরিকের ভূমি ${b} ${LEN[u].bn} এবং উচ্চতা ${h} ${LEN[u].bn}। এর ক্ষেত্রফল কত?`),
        ...choices(A, AREA[u], [
          hint(A / 2, 'The ½ belongs to a triangle, not a parallelogram.', '½ ত্রিভুজের সূত্রে থাকে, সামান্তরিকের নয়।'),
          hint(2 * (b + h), 'That adds the lengths; area is base × height.', 'এখানে দৈর্ঘ্য যোগ করা হয়েছে; ক্ষেত্রফল = ভূমি × উচ্চতা।'),
        ]),
        steps: [
          T('Area of a parallelogram = base × height.', 'সামান্তরিকের ক্ষেত্রফল = ভূমি × উচ্চতা।'),
          T(`= ${b} × ${h}`, `= ${b} × ${h}`),
          T(`= ${A}`, `= ${A}`),
        ],
        shortcut: T('A parallelogram is two equal triangles: 2 × ½bh = bh.', 'সামান্তরিক = দুটি সমান ত্রিভুজ: 2 × ½bh = bh।'),
      }), { variant, b, h });
    }
    return withGiven(q(P, 2, 40, ['parallelogram', 'area', 'reverse'], {
      stem: T(`The area of a parallelogram is ${A} ${LEN[u].en}² and one of its sides (the base) is ${b} ${LEN[u].en}. Find the height on that base.`, `একটি সামান্তরিকের ক্ষেত্রফল ${A} বর্গ ${LEN[u].bn} এবং এর একটি বাহু (ভূমি) ${b} ${LEN[u].bn}। ওই ভূমির উপর উচ্চতা কত?`),
      ...choices(h, lenOf(u), [
        hint(2 * h, 'Used the triangle formula ½ × base × height.', 'ত্রিভুজের সূত্র ½ × ভূমি × উচ্চতা ব্যবহার করা হয়েছে।'),
      ]),
      steps: [
        T('Area = base × height, so height = area ÷ base.', 'ক্ষেত্রফল = ভূমি × উচ্চতা, তাই উচ্চতা = ক্ষেত্রফল ÷ ভূমি।'),
        T(`= ${A} ÷ ${b}`, `= ${A} ÷ ${b}`),
        T(`= ${h}`, `= ${h}`),
      ],
      shortcut: T('Height = area ÷ base (no ½ for a parallelogram).', 'উচ্চতা = ক্ষেত্রফল ÷ ভূমি (সামান্তরিকে ½ নেই)।'),
    }), { variant, A, b });
  }
  // equilateral_area: (√3/4)a², shown as c√3
  const a = 2 * ri(2, 20);
  const c = (a * a) / 4;
  const fmt = (v) => T(`${v}√3 ${u === 'cm' ? 'cm²' : 'm²'}`, `${v}√3 বর্গ ${LEN[u].bn}`);
  return withGiven(q(P, 2, 45, ['equilateral_triangle', 'area'], {
    stem: T(`Find the area of an equilateral triangle of side ${a} ${LEN[u].en}.`, `${a} ${LEN[u].bn} বাহুবিশিষ্ট একটি সমবাহু ত্রিভুজের ক্ষেত্রফল কত?`),
    ...choices(c, fmt, [
      hint((a * a) / 2, 'Used √3/2 instead of √3/4.', '√3/4-এর বদলে √3/2 নেওয়া হয়েছে।'),
      hint(a * a, 'The 1/4 was dropped.', '1/4 বাদ পড়েছে।'),
    ]),
    steps: [
      T('Area of an equilateral triangle = (√3/4) × side².', 'সমবাহু ত্রিভুজের ক্ষেত্রফল = (√3/4) × বাহু²।'),
      T(`= (√3/4) × ${a}² = (√3/4) × ${a * a}`, `= (√3/4) × ${a}² = (√3/4) × ${a * a}`),
      T(`= ${c}√3`, `= ${c}√3`),
    ],
    shortcut: T('Equilateral triangle: area = (√3/4)a²; height = (√3/2)a.', 'সমবাহু ত্রিভুজ: ক্ষেত্রফল = (√3/4)a²; উচ্চতা = (√3/2)a।'),
  }), { variant, a });
}

// ------------------------------------------------------------------ four walls and flooring
function fourWallsFlooringCost() {
  const variant = pick(['walls_cost', 'walls_ceiling_cost', 'paint_area_less_openings', 'floor_tiles']);
  const P = 'four_walls_flooring_cost';
  const l = ri(4, 16);
  const b = ri(3, 12);
  const h = ri(3, 6);
  if (l === b) return null;
  const walls = 2 * h * (l + b);
  if (variant === 'walls_cost' || variant === 'walls_ceiling_cost') {
    const rate = pick([10, 12, 15, 18, 20, 25, 30, 35, 40, 45, 50]);
    const ceiling = variant === 'walls_ceiling_cost';
    const area = walls + (ceiling ? l * b : 0);
    const cost = area * rate;
    const what = ceiling ? T('the four walls and the ceiling', 'চার দেওয়াল ও সিলিং') : T('the four walls', 'চার দেওয়াল');
    return withGiven(q(P, 3, 60, ['four_walls', 'area', 'cost'], {
      stem: T(`A room is ${l} m long, ${b} m wide and ${h} m high. Find the cost of painting ${what.en} at ₹${rate} per m².`, `একটি ঘরের দৈর্ঘ্য ${l} মিটার, প্রস্থ ${b} মিটার এবং উচ্চতা ${h} মিটার। প্রতি বর্গ মিটার ₹${rate} দরে ${what.bn} রং করতে কত খরচ হবে?`),
      ...choices(cost, rupee, ceiling
        ? [
          hint(walls * rate, 'The ceiling (l × b) was left out.', 'সিলিং (দৈর্ঘ্য × প্রস্থ) বাদ পড়েছে।'),
          hint((walls + 2 * l * b) * rate, 'The floor was painted too.', 'মেঝেও রং করা হয়েছে।'),
        ]
        : [
          hint(h * (l + b) * rate, 'Two walls only: the four walls are 2h(l + b).', 'শুধু দুটি দেওয়াল নেওয়া হয়েছে: চার দেওয়াল = 2h(l + b)।'),
          hint((walls + l * b) * rate, 'The ceiling is not part of the four walls.', 'সিলিং চার দেওয়ালের মধ্যে পড়ে না।'),
        ]),
      steps: [
        T(`Area of the four walls = 2h(l + b) = 2 × ${h} × (${l} + ${b}) = ${walls} m².`, `চার দেওয়ালের ক্ষেত্রফল = 2h(l + b) = 2 × ${h} × (${l} + ${b}) = ${walls} বর্গ মিটার।`),
        ceiling
          ? T(`Add the ceiling: ${l} × ${b} = ${l * b} m²; total ${area} m².`, `সিলিং যোগ: ${l} × ${b} = ${l * b} বর্গ মিটার; মোট ${area} বর্গ মিটার।`)
          : T(`Area to paint = ${area} m².`, `রং করার ক্ষেত্রফল = ${area} বর্গ মিটার।`),
        T(`Cost = ${area} × ${rate} = ₹${cost}.`, `খরচ = ${area} × ${rate} = ₹${cost}।`),
      ],
      shortcut: T('Four walls = perimeter of the floor × height = 2(l + b) × h.', 'চার দেওয়াল = মেঝের পরিসীমা × উচ্চতা = 2(l + b) × h।'),
    }), { variant, l, b, h, rate });
  }
  if (variant === 'paint_area_less_openings') {
    const [dw, dh] = pick([[1, 2], [1.5, 2], [1, 2.5], [2, 2.5]]);
    const n = ri(1, 3);
    const [ww, wh] = pick([[1, 1], [1.5, 1], [2, 1.5], [1.5, 1.5]]);
    const openings = dw * dh + n * ww * wh;
    const area = walls - openings;
    if (area <= 0 || !clean(area)) return null;
    const win = n === 1 ? T('one window', 'একটি জানালা') : T(`${n} windows`, `${n}টি জানালা`);
    return withGiven(q(P, 3, 70, ['four_walls', 'area'], {
      stem: T(`A room is ${l} m long, ${b} m wide and ${h} m high. It has one door ${dw} m × ${dh} m and ${win.en}, each ${ww} m × ${wh} m. Find the area of the four walls to be painted (leaving out the door and windows).`,
        `একটি ঘরের দৈর্ঘ্য ${l} মিটার, প্রস্থ ${b} মিটার ও উচ্চতা ${h} মিটার। এতে ${dw} মিটার × ${dh} মিটার মাপের একটি দরজা এবং ${win.bn} আছে, প্রতিটি ${ww} মিটার × ${wh} মিটার। দরজা-জানালা বাদ দিয়ে চার দেওয়ালের কত ক্ষেত্রফল রং করতে হবে?`),
      ...choices(area, AREA.m, [
        hint(walls, 'The door and windows were not taken away.', 'দরজা ও জানালার ক্ষেত্রফল বাদ দেওয়া হয়নি।'),
        hint(walls - dw * dh - ww * wh, 'Only one window was taken away.', 'শুধু একটি জানালা বাদ দেওয়া হয়েছে।'),
      ]),
      steps: [
        T(`Four walls = 2 × ${h} × (${l} + ${b}) = ${walls} m².`, `চার দেওয়াল = 2 × ${h} × (${l} + ${b}) = ${walls} বর্গ মিটার।`),
        T(`Door + windows = ${dw} × ${dh} + ${n} × ${ww} × ${wh} = ${openings} m².`, `দরজা + জানালা = ${dw} × ${dh} + ${n} × ${ww} × ${wh} = ${openings} বর্গ মিটার।`),
        T(`Area to paint = ${walls} − ${openings} = ${area} m².`, `রং করার ক্ষেত্রফল = ${walls} − ${openings} = ${area} বর্গ মিটার।`),
      ],
      shortcut: T('Paint area = 2h(l + b) − (door + all windows).', 'রং করার ক্ষেত্রফল = 2h(l + b) − (দরজা + সব জানালা)।'),
    }), { variant, l, b, h, dw, dh, n, ww, wh });
  }
  // floor_tiles
  const s = pick([20, 25, 30, 40, 50, 60, 75, 80, 100]);
  const tiles = (l * 100 * b * 100) / (s * s);
  if (!isInt(tiles)) return null;
  return withGiven(q(P, 3, 60, ['flooring', 'area', 'unit_conversion'], {
    stem: T(`How many square tiles of side ${s} cm are needed to cover the floor of a room ${l} m long and ${b} m wide?`, `${l} মিটার দীর্ঘ ও ${b} মিটার প্রশস্ত একটি ঘরের মেঝে ঢাকতে ${s} সেমি বাহুবিশিষ্ট কতগুলি বর্গাকার টালি লাগবে?`),
    ...choices(tiles, unit('tiles', 'টি টালি'), [
      hint((l * b * 100) / s, 'Only one side was converted; the tile area is s × s.', 'শুধু একটি দিক রূপান্তর করা হয়েছে; টালির ক্ষেত্রফল s × s।'),
      hint((l * b * 10000) / s, 'Divided by the side of the tile, not by its area.', 'টালির ক্ষেত্রফলের বদলে বাহু দিয়ে ভাগ করা হয়েছে।'),
    ]),
    steps: [
      T(`Floor = ${l} m × ${b} m = ${l * 100} cm × ${b * 100} cm = ${l * b * 10000} cm².`, `মেঝে = ${l} মিটার × ${b} মিটার = ${l * 100} সেমি × ${b * 100} সেমি = ${l * b * 10000} বর্গ সেমি।`),
      T(`One tile = ${s} × ${s} = ${s * s} cm².`, `একটি টালি = ${s} × ${s} = ${s * s} বর্গ সেমি।`),
      T(`Tiles = ${l * b * 10000} ÷ ${s * s} = ${tiles}.`, `টালির সংখ্যা = ${l * b * 10000} ÷ ${s * s} = ${tiles}।`),
    ],
    shortcut: T('Convert both to the same unit first: 1 m² = 10000 cm².', 'আগে একই এককে আনো: 1 বর্গ মিটার = 10000 বর্গ সেমি।'),
  }), { variant, l, b, s });
}

// ------------------------------------------------------------------ sector
const ANGLES = [30, 36, 40, 45, 60, 72, 90, 120, 135, 144, 150, 180, 210, 240, 270];

function sectorArcArea() {
  const variant = pick(['arc', 'area', 'area', 'perimeter', 'angle']);
  const r = 7 * ri(1, 10);
  const th = pick(ANGLES);
  const arc = (44 * r * th) / (7 * 360);
  const area = (22 * r * r * th) / (7 * 360);
  const P = 'sector_arc_area';
  const stemBase = T(`A sector of a circle of radius ${r} cm has a central angle of ${th}°.`, `${r} সেমি ব্যাসার্ধের একটি বৃত্তের একটি বৃত্তকলার কেন্দ্রস্থ কোণ ${th}°।`);
  if (variant === 'arc') {
    if (!clean(arc)) return null;
    return withGiven(q(P, 2, 45, ['sector', 'arc_length'], {
      stem: T(`${stemBase.en} Find the length of its arc. ${PI_EN}`, `${stemBase.bn} এর চাপের দৈর্ঘ্য কত? ${PI_BN}`),
      ...choices(arc, unit('cm', 'সেমি'), [
        hint(2 * arc, 'Used θ/180 instead of θ/360.', 'θ/360-এর বদলে θ/180 নেওয়া হয়েছে।'),
        hint(arc / 2, 'Used πr instead of the full circumference 2πr.', 'পুরো পরিধি 2πr-এর বদলে πr নেওয়া হয়েছে।'),
      ]),
      steps: [
        T('Arc length = (θ/360) × 2πr.', 'চাপের দৈর্ঘ্য = (θ/360) × 2πr।'),
        T(`= (${th}/360) × 2 × (22/7) × ${r}`, `= (${th}/360) × 2 × (22/7) × ${r}`),
        T(`= ${arc} cm`, `= ${arc} সেমি`),
      ],
      shortcut: T('The arc is the same fraction θ/360 of the circumference.', 'চাপটি পরিধির θ/360 অংশ।'),
    }), { variant, r, th });
  }
  if (variant === 'area') {
    if (!clean(area)) return null;
    return withGiven(q(P, 3, 50, ['sector', 'area'], {
      stem: T(`${stemBase.en} Find the area of the sector. ${PI_EN}`, `${stemBase.bn} বৃত্তকলাটির ক্ষেত্রফল কত? ${PI_BN}`),
      ...choices(area, AREA.cm, [
        hint(2 * area, 'Used θ/180 instead of θ/360.', 'θ/360-এর বদলে θ/180 নেওয়া হয়েছে।'),
        hint(clean(arc) ? arc : NaN, 'That is the arc length, not the area.', 'এটি চাপের দৈর্ঘ্য, ক্ষেত্রফল নয়।'),
      ]),
      steps: [
        T('Area of a sector = (θ/360) × πr².', 'বৃত্তকলার ক্ষেত্রফল = (θ/360) × πr²।'),
        T(`= (${th}/360) × (22/7) × ${r} × ${r}`, `= (${th}/360) × (22/7) × ${r} × ${r}`),
        T(`= ${area} cm²`, `= ${area} বর্গ সেমি`),
      ],
      shortcut: T('Sector area = (θ/360) of the whole circle’s area; also = ½ × arc × r.', 'বৃত্তকলার ক্ষেত্রফল = পুরো বৃত্তের (θ/360) অংশ; আবার = ½ × চাপ × r।'),
    }), { variant, r, th });
  }
  if (variant === 'perimeter') {
    const per = arc + 2 * r;
    if (!clean(arc)) return null;
    return withGiven(q(P, 3, 55, ['sector', 'perimeter'], {
      stem: T(`${stemBase.en} Find the perimeter of the sector. ${PI_EN}`, `${stemBase.bn} বৃত্তকলাটির পরিসীমা কত? ${PI_BN}`),
      ...choices(per, unit('cm', 'সেমি'), [
        hint(arc, 'Only the arc; the two radii are also part of the boundary.', 'শুধু চাপ নেওয়া হয়েছে; দুটি ব্যাসার্ধও সীমানার অংশ।'),
        hint(arc + r, 'Only one radius was added; a sector has two.', 'একটি ব্যাসার্ধ যোগ করা হয়েছে; বৃত্তকলার দুটি ব্যাসার্ধ থাকে।'),
      ]),
      steps: [
        T(`Arc = (${th}/360) × 2 × (22/7) × ${r} = ${arc} cm.`, `চাপ = (${th}/360) × 2 × (22/7) × ${r} = ${arc} সেমি।`),
        T('Perimeter = arc + 2 radii.', 'পরিসীমা = চাপ + 2টি ব্যাসার্ধ।'),
        T(`= ${arc} + 2 × ${r} = ${per} cm`, `= ${arc} + 2 × ${r} = ${per} সেমি`),
      ],
      shortcut: T('Perimeter of a sector = arc + 2r.', 'বৃত্তকলার পরিসীমা = চাপ + 2r।'),
    }), { variant, r, th });
  }
  // angle from the arc
  if (!clean(arc)) return null;
  return withGiven(q(P, 3, 55, ['sector', 'arc_length', 'reverse'], {
    stem: T(`An arc of length ${arc} cm subtends an angle at the centre of a circle of radius ${r} cm. Find the angle. ${PI_EN}`, `${r} সেমি ব্যাসার্ধের একটি বৃত্তে ${arc} সেমি দৈর্ঘ্যের একটি চাপ কেন্দ্রে কত কোণ উৎপন্ন করে? ${PI_BN}`),
    ...choices(th, unit('°', '°'), [
      hint(th / 2, 'Used 180 in place of 360.', '360-এর জায়গায় 180 নেওয়া হয়েছে।'),
      hint(2 * th, 'Used πr in place of 2πr.', '2πr-এর জায়গায় πr নেওয়া হয়েছে।'),
    ]),
    steps: [
      T(`Circumference = 2 × (22/7) × ${r} = ${(44 * r) / 7} cm.`, `পরিধি = 2 × (22/7) × ${r} = ${(44 * r) / 7} সেমি।`),
      T(`The arc is ${arc} ÷ ${(44 * r) / 7} of the circle.`, `চাপটি বৃত্তের ${arc} ÷ ${(44 * r) / 7} অংশ।`),
      T(`Angle = that fraction × 360° = ${th}°.`, `কোণ = ওই অংশ × 360° = ${th}°।`),
    ],
    shortcut: T('θ = (arc ÷ circumference) × 360°.', 'θ = (চাপ ÷ পরিধি) × 360°।'),
  }), { variant, r, arc });
}

// ------------------------------------------------------------------ frustum
const SLANT_TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29]];

function frustum() {
  const variant = pick(['volume', 'volume', 'bucket_litres', 'curved', 'open_bucket_metal']);
  const P = 'frustum';
  if (variant === 'volume' || variant === 'bucket_litres') {
    const r = 7 * ri(1, 5);
    const R = r + 7 * ri(1, 4);
    const h = variant === 'volume' ? 3 * ri(1, 12) : 3 * ri(4, 15);
    const V = (22 * h * (R * R + r * r + R * r)) / 21;
    const litres = V / 1000;
    if (!clean(V) || (variant === 'bucket_litres' && !clean(litres))) return null;
    const mean = (22 * h * ((R + r) / 2) ** 2) / 7;
    const noThird = 3 * V;
    const words = variant === 'volume'
      ? T(`A frustum of a cone has radii ${R} cm and ${r} cm at its two ends and a height of ${h} cm. Find its volume. ${PI_EN}`, `একটি শঙ্কুর ছিন্নকের দুই প্রান্তের ব্যাসার্ধ ${R} সেমি ও ${r} সেমি এবং উচ্চতা ${h} সেমি। এর আয়তন কত? ${PI_BN}`)
      : T(`A bucket in the shape of a frustum has radii ${R} cm (top) and ${r} cm (bottom) and is ${h} cm deep. How many litres of water can it hold? ${PI_EN}`, `ছিন্নক আকৃতির একটি বালতির উপরের ব্যাসার্ধ ${R} সেমি, নিচের ব্যাসার্ধ ${r} সেমি এবং গভীরতা ${h} সেমি। বালতিতে কত লিটার জল ধরবে? ${PI_BN}`);
    const fmt = variant === 'volume' ? VOL.cm : unit('litres', 'লিটার');
    const scale = variant === 'volume' ? 1 : 1 / 1000;
    return withGiven(q(P, 4, 90, ['frustum', 'volume'], {
      stem: words,
      ...choices(V * scale, fmt, [
        hint(clean(mean * scale) ? mean * scale : NaN, 'A frustum is not a cylinder of the average radius.', 'ছিন্নক গড় ব্যাসার্ধের বেলন নয়।'),
        hint(noThird * scale, 'The 1/3 in (1/3)πh(R² + r² + Rr) was dropped.', '(1/3)πh(R² + r² + Rr)-এর 1/3 বাদ পড়েছে।'),
      ]),
      steps: [
        T('Volume of a frustum = (1/3)πh(R² + r² + Rr).', 'ছিন্নকের আয়তন = (1/3)πh(R² + r² + Rr)।'),
        T(`R² + r² + Rr = ${R * R} + ${r * r} + ${R * r} = ${R * R + r * r + R * r}.`, `R² + r² + Rr = ${R * R} + ${r * r} + ${R * r} = ${R * R + r * r + R * r}।`),
        T(`Volume = (1/3) × (22/7) × ${h} × ${R * R + r * r + R * r} = ${V} cm³${variant === 'volume' ? '' : ` = ${litres} litres (1000 cm³ = 1 litre)`}.`,
          `আয়তন = (1/3) × (22/7) × ${h} × ${R * R + r * r + R * r} = ${V} ঘন সেমি${variant === 'volume' ? '' : ` = ${litres} লিটার (1000 ঘন সেমি = 1 লিটার)`}।`),
      ],
      shortcut: T('Frustum = big cone − small cone, which simplifies to (1/3)πh(R² + r² + Rr).', 'ছিন্নক = বড় শঙ্কু − ছোট শঙ্কু, যা সরল করলে (1/3)πh(R² + r² + Rr)।'),
    }), { variant, R, r, h });
  }
  const [dr, h, l] = pick(SLANT_TRIPLES);
  const r = ri(2, 20);
  const R = r + dr;
  const csa = (22 * l * (R + r)) / 7;
  if (variant === 'curved') {
    if (!clean(csa)) return null;
    return withGiven(q(P, 4, 90, ['frustum', 'surface_area', 'slant_height'], {
      stem: T(`A frustum of a cone has end radii ${R} cm and ${r} cm and a height of ${h} cm. Find its curved surface area. ${PI_EN}`, `একটি শঙ্কুর ছিন্নকের দুই প্রান্তের ব্যাসার্ধ ${R} সেমি ও ${r} সেমি এবং উচ্চতা ${h} সেমি। এর বক্রতলের ক্ষেত্রফল কত? ${PI_BN}`),
      ...choices(csa, AREA.cm, [
        hint((22 * h * (R + r)) / 7, 'Used the height in place of the slant height.', 'তির্যক উচ্চতার বদলে উচ্চতা নেওয়া হয়েছে।'),
        hint((22 * l * dr) / 7, 'Used R − r in place of R + r.', 'R + r-এর বদলে R − r নেওয়া হয়েছে।'),
      ]),
      steps: [
        T(`Slant height l = √(h² + (R − r)²) = √(${h}² + ${dr}²) = ${l} cm.`, `তির্যক উচ্চতা l = √(h² + (R − r)²) = √(${h}² + ${dr}²) = ${l} সেমি।`),
        T('Curved surface = πl(R + r).', 'বক্রতল = πl(R + r)।'),
        T(`= (22/7) × ${l} × (${R} + ${r}) = ${csa} cm²`, `= (22/7) × ${l} × (${R} + ${r}) = ${csa} বর্গ সেমি`),
      ],
      shortcut: T('First the slant height from the right triangle (h, R − r); then πl(R + r).', 'আগে সমকোণী ত্রিভুজ (h, R − r) থেকে তির্যক উচ্চতা; তারপর πl(R + r)।'),
    }), { variant, R, r, h });
  }
  // open bucket: curved surface + bottom
  const metal = csa + (22 * r * r) / 7;
  if (!clean(metal) || !clean(csa)) return null;
  return withGiven(q(P, 5, 110, ['frustum', 'surface_area', 'slant_height'], {
    stem: T(`An open metal bucket is a frustum with radii ${R} cm (top) and ${r} cm (bottom) and a height of ${h} cm. Find the area of metal sheet used (curved surface and bottom). ${PI_EN}`,
      `একটি খোলা ধাতব বালতি ছিন্নক আকৃতির, উপরের ব্যাসার্ধ ${R} সেমি, নিচের ব্যাসার্ধ ${r} সেমি এবং উচ্চতা ${h} সেমি। কত বর্গ সেমি ধাতব পাত লেগেছে (বক্রতল ও তলা)? ${PI_BN}`),
    ...choices(metal, AREA.cm, [
      hint(csa, 'The bottom (πr²) was left out.', 'তলা (πr²) বাদ পড়েছে।'),
      hint(clean(metal + (22 * R * R) / 7) ? metal + (22 * R * R) / 7 : NaN, 'The bucket is open at the top; only the bottom is covered.', 'বালতির উপরটা খোলা; শুধু তলা ঢাকা।'),
    ]),
    steps: [
      T(`Slant height = √(${h}² + (${R} − ${r})²) = ${l} cm.`, `তির্যক উচ্চতা = √(${h}² + (${R} − ${r})²) = ${l} সেমি।`),
      T(`Curved surface = (22/7) × ${l} × (${R} + ${r}) = ${csa} cm².`, `বক্রতল = (22/7) × ${l} × (${R} + ${r}) = ${csa} বর্গ সেমি।`),
      T(`Bottom = (22/7) × ${r}² = ${(22 * r * r) / 7} cm²; metal = ${metal} cm².`, `তলা = (22/7) × ${r}² = ${(22 * r * r) / 7} বর্গ সেমি; মোট পাত = ${metal} বর্গ সেমি।`),
    ],
    shortcut: T('Open bucket = πl(R + r) + πr² (the smaller circle is the bottom).', 'খোলা বালতি = πl(R + r) + πr² (ছোট বৃত্তটিই তলা)।'),
  }), { variant, R, r, h });
}

// ------------------------------------------------------------------ water rise on immersion
function waterRiseImmersion() {
  const variant = pick(['balls', 'cubes', 'cone', 'how_many_balls']);
  const P = 'water_rise_immersion';
  if (variant === 'balls' || variant === 'how_many_balls') {
    const a = pick([1, 1.5, 2, 3, 3.5, 6, 7]);
    const R = ri(5, 30);
    const n = ri(2, 30);
    const rise = (4 * n * a ** 3) / (3 * R * R);
    if (!clean(rise) || rise > 60) return null;
    if (variant === 'balls') {
      return withGiven(q(P, 4, 80, ['volume', 'sphere', 'cylinder'], {
        stem: T(`${n} metal balls, each of radius ${a} cm, are dropped into a cylindrical vessel of radius ${R} cm partly filled with water. By how much does the water level rise?`,
          `${a} সেমি ব্যাসার্ধের ${n}টি ধাতব বল, আংশিক জলপূর্ণ ${R} সেমি ব্যাসার্ধের একটি বেলনাকার পাত্রে ফেলা হল। জলতল কতটা উঠবে?`),
        ...choices(rise, unit('cm', 'সেমি'), [
          hint(rise / n, 'Only one ball was counted.', 'শুধু একটি বল ধরা হয়েছে।'),
          hint(3 * rise, 'The 1/3 in (4/3)πr³ was dropped.', '(4/3)πr³-এর 1/3 বাদ পড়েছে।'),
        ]),
        steps: [
          T(`Volume of the balls = ${n} × (4/3)π × ${a}³.`, `বলগুলির আয়তন = ${n} × (4/3)π × ${a}³।`),
          T(`This equals the water pushed up: π × ${R}² × rise.`, `এটি উপরে ওঠা জলের আয়তনের সমান: π × ${R}² × উচ্চতা বৃদ্ধি।`),
          T(`Rise = ${n} × 4 × ${a ** 3} ÷ (3 × ${R * R}) = ${rise} cm.`, `উচ্চতা বৃদ্ধি = ${n} × 4 × ${a ** 3} ÷ (3 × ${R * R}) = ${rise} সেমি।`),
        ],
        shortcut: T('Volume in = base area × rise; π cancels for spheres in a cylinder.', 'ডোবানো আয়তন = ভূমির ক্ষেত্রফল × উচ্চতা বৃদ্ধি; বেলনে গোলক ফেললে π কেটে যায়।'),
      }), { variant, n, a, R });
    }
    return withGiven(q(P, 5, 90, ['volume', 'sphere', 'cylinder', 'reverse'], {
      stem: T(`Metal balls of radius ${a} cm are dropped into a cylindrical vessel of radius ${R} cm partly filled with water. How many balls must be dropped to raise the water level by ${rise} cm?`,
        `${R} সেমি ব্যাসার্ধের আংশিক জলপূর্ণ একটি বেলনাকার পাত্রে ${a} সেমি ব্যাসার্ধের ধাতব বল ফেলা হচ্ছে। জলতল ${rise} সেমি তুলতে কতগুলি বল ফেলতে হবে?`),
      ...choices(n, unit('balls', 'টি বল'), [
        hint((4 * n) / 3, 'The 4/3 in the sphere volume (4/3)πr³ was left out.', 'গোলকের আয়তন (4/3)πr³-এর 4/3 বাদ পড়েছে।'),
        hint(n * 3, 'Divided by the radius instead of the volume of one ball.', 'একটি বলের আয়তনের বদলে ব্যাসার্ধ দিয়ে ভাগ করা হয়েছে।'),
      ]),
      steps: [
        T(`Water raised = π × ${R}² × ${rise}.`, `উপরে ওঠা জল = π × ${R}² × ${rise}।`),
        T(`One ball = (4/3)π × ${a}³.`, `একটি বল = (4/3)π × ${a}³।`),
        T(`Number = ${R * R} × ${rise} ÷ ((4/3) × ${a ** 3}) = ${n}.`, `সংখ্যা = ${R * R} × ${rise} ÷ ((4/3) × ${a ** 3}) = ${n}।`),
      ],
      shortcut: T('Number of balls = water raised ÷ volume of one ball.', 'বলের সংখ্যা = উপরে ওঠা জলের আয়তন ÷ একটি বলের আয়তন।'),
    }), { variant, a, R, rise });
  }
  if (variant === 'cubes') {
    const e = ri(2, 15);
    const L = ri(20, 80);
    const B = ri(15, 60);
    const n = ri(5, 40);
    const rise = (n * e ** 3) / (L * B);
    if (!clean(rise) || rise > 60) return null;
    return withGiven(q(P, 4, 70, ['volume', 'cube', 'cuboid'], {
      stem: T(`${n} cubes, each of edge ${e} cm, are dropped into a rectangular tank ${L} cm long and ${B} cm wide containing water. By how much does the water level rise?`,
        `${e} সেমি ধারবিশিষ্ট ${n}টি ঘনক, জলভর্তি (আংশিক) ${L} সেমি দীর্ঘ ও ${B} সেমি প্রশস্ত একটি আয়তাকার ট্যাংকে ফেলা হল। জলতল কতটা উঠবে?`),
      ...choices(rise, unit('cm', 'সেমি'), [
        hint(rise / n, 'Only one cube was counted.', 'শুধু একটি ঘনক ধরা হয়েছে।'),
        hint(clean((n * e * e) / (L * B)) ? (n * e * e) / (L * B) : NaN, 'A cube’s volume is e³, not e².', 'ঘনকের আয়তন e³, e² নয়।'),
      ]),
      steps: [
        T(`Volume of the cubes = ${n} × ${e}³ = ${n * e ** 3} cm³.`, `ঘনকগুলির আয়তন = ${n} × ${e}³ = ${n * e ** 3} ঘন সেমি।`),
        T(`Base of the tank = ${L} × ${B} = ${L * B} cm².`, `ট্যাংকের ভূমি = ${L} × ${B} = ${L * B} বর্গ সেমি।`),
        T(`Rise = ${n * e ** 3} ÷ ${L * B} = ${rise} cm.`, `উচ্চতা বৃদ্ধি = ${n * e ** 3} ÷ ${L * B} = ${rise} সেমি।`),
      ],
      shortcut: T('Rise = volume dropped in ÷ base area of the tank.', 'উচ্চতা বৃদ্ধি = ডোবানো আয়তন ÷ ট্যাংকের ভূমির ক্ষেত্রফল।'),
    }), { variant, n, e, L, B });
  }
  // a solid cone fully immersed in a cylinder
  const a = ri(2, 20);
  const hc = ri(3, 30);
  const R = ri(a + 1, 40);
  const rise = (a * a * hc) / (3 * R * R);
  if (!clean(rise)) return null;
  return withGiven(q(P, 4, 80, ['volume', 'cone', 'cylinder'], {
    stem: T(`A solid cone of base radius ${a} cm and height ${hc} cm is completely immersed in water in a cylindrical jar of radius ${R} cm. By how much does the water level rise?`,
      `${a} সেমি ভূমির ব্যাসার্ধ ও ${hc} সেমি উচ্চতার একটি নিরেট শঙ্কু ${R} সেমি ব্যাসার্ধের একটি বেলনাকার জারের জলে সম্পূর্ণ ডোবানো হল। জলতল কতটা উঠবে?`),
    ...choices(rise, unit('cm', 'সেমি'), [
      hint(3 * rise, 'The 1/3 in the cone volume was dropped.', 'শঙ্কুর আয়তনের 1/3 বাদ পড়েছে।'),
      hint(clean((a * hc) / (3 * R)) ? (a * hc) / (3 * R) : NaN, 'The radii must be squared.', 'ব্যাসার্ধগুলির বর্গ নিতে হবে।'),
    ]),
    steps: [
      T(`Cone volume = (1/3)π × ${a}² × ${hc}.`, `শঙ্কুর আয়তন = (1/3)π × ${a}² × ${hc}।`),
      T(`Water raised = π × ${R}² × rise.`, `উপরে ওঠা জল = π × ${R}² × উচ্চতা বৃদ্ধি।`),
      T(`Rise = ${a * a} × ${hc} ÷ (3 × ${R * R}) = ${rise} cm.`, `উচ্চতা বৃদ্ধি = ${a * a} × ${hc} ÷ (3 × ${R * R}) = ${rise} সেমি।`),
    ],
    shortcut: T('Equate the solid’s volume to πR² × rise; π cancels.', 'বস্তুর আয়তন = πR² × উচ্চতা বৃদ্ধি; π কেটে যায়।'),
  }), { variant, a, hc, R });
}

// ------------------------------------------------------------------ wire bent into another shape
function wireBentShapes() {
  const variant = pick(['circle_to_square', 'square_to_circle', 'rectangle_to_square', 'circle_to_rectangle', 'triangle_to_circle']);
  const P = 'wire_bent_shapes';
  if (variant === 'circle_to_square') {
    const k = ri(1, 10);
    const r = 7 * k;
    const side = 11 * k;
    return withGiven(q(P, 3, 60, ['circle', 'square', 'perimeter'], {
      stem: T(`A wire in the form of a circle of radius ${r} cm is bent into a square. Find the area of the square. ${PI_EN}`, `${r} সেমি ব্যাসার্ধের বৃত্তাকার একটি তারকে বাঁকিয়ে একটি বর্গক্ষেত্র তৈরি করা হল। বর্গক্ষেত্রটির ক্ষেত্রফল কত? ${PI_BN}`),
      ...choices(side * side, AREA.cm, [
        hint(154 * k * k, 'That is the area of the circle; only the length of wire stays the same.', 'এটি বৃত্তের ক্ষেত্রফল; শুধু তারের দৈর্ঘ্য একই থাকে।'),
        hint(484 * k * k, 'The whole wire was taken as one side.', 'পুরো তারটিকে একটি বাহু ধরা হয়েছে।'),
      ]),
      steps: [
        T(`Length of wire = circumference = 2 × (22/7) × ${r} = ${44 * k} cm.`, `তারের দৈর্ঘ্য = পরিধি = 2 × (22/7) × ${r} = ${44 * k} সেমি।`),
        T(`Side of the square = ${44 * k} ÷ 4 = ${side} cm.`, `বর্গক্ষেত্রের বাহু = ${44 * k} ÷ 4 = ${side} সেমি।`),
        T(`Area = ${side}² = ${side * side} cm².`, `ক্ষেত্রফল = ${side}² = ${side * side} বর্গ সেমি।`),
      ],
      shortcut: T('Bending keeps the perimeter: circumference = 4 × side.', 'বাঁকালে পরিসীমা একই থাকে: পরিধি = 4 × বাহু।'),
    }), { variant, r });
  }
  if (variant === 'square_to_circle') {
    const m = ri(1, 10);
    const a = 11 * m; // wire 44m = 2πr, so r = 7m
    const r = 7 * m;
    return withGiven(q(P, 3, 60, ['circle', 'square', 'perimeter'], {
      stem: T(`A wire bent in the shape of a square of side ${a} cm is reshaped into a circle. Find the area of the circle. ${PI_EN}`, `${a} সেমি বাহুবিশিষ্ট বর্গাকারে বাঁকানো একটি তারকে বৃত্তে রূপান্তর করা হল। বৃত্তের ক্ষেত্রফল কত? ${PI_BN}`),
      ...choices(154 * m * m, AREA.cm, [
        hint(a * a, 'That is the square’s area; the areas are not equal, the lengths are.', 'এটি বর্গক্ষেত্রের ক্ষেত্রফল; ক্ষেত্রফল নয়, দৈর্ঘ্য সমান থাকে।'),
        hint(616 * m * m, 'The radius was doubled (used the diameter).', 'ব্যাসার্ধ দ্বিগুণ (ব্যাস) নেওয়া হয়েছে।'),
      ]),
      steps: [
        T(`Length of wire = 4 × ${a} = ${4 * a} cm = 2πr.`, `তারের দৈর্ঘ্য = 4 × ${a} = ${4 * a} সেমি = 2πr।`),
        T(`r = ${4 * a} × 7 ÷ 44 = ${r} cm.`, `r = ${4 * a} × 7 ÷ 44 = ${r} সেমি।`),
        T(`Area = (22/7) × ${r}² = ${154 * m * m} cm².`, `ক্ষেত্রফল = (22/7) × ${r}² = ${154 * m * m} বর্গ সেমি।`),
      ],
      shortcut: T('Same wire, same length: 4a = 2πr.', 'একই তার, একই দৈর্ঘ্য: 4a = 2πr।'),
    }), { variant, a });
  }
  if (variant === 'rectangle_to_square') {
    const l = ri(8, 60);
    const b = ri(4, l - 2);
    if ((l + b) % 2) return null;
    const s = (l + b) / 2;
    return withGiven(q(P, 2, 45, ['rectangle', 'square', 'perimeter'], {
      stem: T(`A wire is bent into a rectangle ${l} cm long and ${b} cm wide. The same wire is rebent into a square. Find the area of the square.`, `একটি তারকে বাঁকিয়ে ${l} সেমি দীর্ঘ ও ${b} সেমি প্রশস্ত একটি আয়তক্ষেত্র তৈরি করা হল। ওই তারটি দিয়েই একটি বর্গক্ষেত্র তৈরি করলে তার ক্ষেত্রফল কত হবে?`),
      ...choices(s * s, AREA.cm, [
        hint(l * b, 'That is the rectangle’s area; the perimeter stays the same, not the area.', 'এটি আয়তক্ষেত্রের ক্ষেত্রফল; ক্ষেত্রফল নয়, পরিসীমা একই থাকে।'),
        hint(s, 'That is the side, not the area.', 'এটি বাহু, ক্ষেত্রফল নয়।'),
      ]),
      steps: [
        T(`Length of wire = 2(${l} + ${b}) = ${2 * (l + b)} cm.`, `তারের দৈর্ঘ্য = 2(${l} + ${b}) = ${2 * (l + b)} সেমি।`),
        T(`Side of the square = ${2 * (l + b)} ÷ 4 = ${s} cm.`, `বর্গক্ষেত্রের বাহু = ${2 * (l + b)} ÷ 4 = ${s} সেমি।`),
        T(`Area = ${s}² = ${s * s} cm².`, `ক্ষেত্রফল = ${s}² = ${s * s} বর্গ সেমি।`),
      ],
      shortcut: T('Side of the square = (l + b) ÷ 2.', 'বর্গক্ষেত্রের বাহু = (l + b) ÷ 2।'),
    }), { variant, l, b });
  }
  if (variant === 'circle_to_rectangle') {
    const k = ri(1, 8);
    const r = 7 * k;
    const half = 22 * k;
    const L = ri(Math.ceil(half / 2) + 1, half - 2);
    const B = half - L;
    return withGiven(q(P, 3, 60, ['circle', 'rectangle', 'perimeter'], {
      stem: T(`A circular wire of radius ${r} cm is cut and bent into a rectangle of length ${L} cm. Find the breadth of the rectangle. ${PI_EN}`, `${r} সেমি ব্যাসার্ধের একটি বৃত্তাকার তার কেটে বাঁকিয়ে ${L} সেমি দৈর্ঘ্যের একটি আয়তক্ষেত্র তৈরি করা হল। আয়তক্ষেত্রটির প্রস্থ কত? ${PI_BN}`),
      ...choices(B, unit('cm', 'সেমি'), [
        hint(2 * half - L, 'The whole wire is 2(l + b), so use half of it.', 'পুরো তার = 2(l + b), তাই তার অর্ধেক নিতে হবে।'),
        hint(half / 2, 'Assumed a square.', 'বর্গক্ষেত্র ধরে নেওয়া হয়েছে।'),
      ]),
      steps: [
        T(`Length of wire = 2 × (22/7) × ${r} = ${2 * half} cm.`, `তারের দৈর্ঘ্য = 2 × (22/7) × ${r} = ${2 * half} সেমি।`),
        T(`2(l + b) = ${2 * half}, so l + b = ${half}.`, `2(l + b) = ${2 * half}, তাই l + b = ${half}।`),
        T(`Breadth = ${half} − ${L} = ${B} cm.`, `প্রস্থ = ${half} − ${L} = ${B} সেমি।`),
      ],
      shortcut: T('Half the wire = l + b.', 'তারের অর্ধেক = l + b।'),
    }), { variant, r, L });
  }
  // triangle_to_circle
  const m = ri(1, 4);
  const a = 44 * m;
  const r = 21 * m;
  const area = 1386 * m * m;
  return withGiven(q(P, 4, 75, ['triangle', 'circle', 'perimeter'], {
    stem: T(`A wire in the shape of an equilateral triangle of side ${a} cm is bent into a circle. Find the area of the circle. ${PI_EN}`, `${a} সেমি বাহুবিশিষ্ট সমবাহু ত্রিভুজাকার একটি তারকে বাঁকিয়ে বৃত্ত তৈরি করা হল। বৃত্তের ক্ষেত্রফল কত? ${PI_BN}`),
    ...choices(area, AREA.cm, [
      hint(5544 * m * m, 'Used the diameter as the radius.', 'ব্যাসকে ব্যাসার্ধ ধরা হয়েছে।'),
      hint(132 * m, 'That is the length of wire, not the area.', 'এটি তারের দৈর্ঘ্য, ক্ষেত্রফল নয়।'),
    ]),
    steps: [
      T(`Length of wire = 3 × ${a} = ${3 * a} cm = 2πr.`, `তারের দৈর্ঘ্য = 3 × ${a} = ${3 * a} সেমি = 2πr।`),
      T(`r = ${3 * a} × 7 ÷ 44 = ${r} cm.`, `r = ${3 * a} × 7 ÷ 44 = ${r} সেমি।`),
      T(`Area = (22/7) × ${r}² = ${area} cm².`, `ক্ষেত্রফল = (22/7) × ${r}² = ${area} বর্গ সেমি।`),
    ],
    shortcut: T('Perimeter of the triangle = circumference of the circle.', 'ত্রিভুজের পরিসীমা = বৃত্তের পরিধি।'),
  }), { variant, a });
}

// ------------------------------------------------------------------ inscribed / circumscribed
function inscribedCircumscribed() {
  const variant = pick(['circle_in_square', 'square_in_circle', 'circle_around_square', 'square_minus_circle']);
  const P = 'inscribed_circumscribed';
  if (variant === 'circle_in_square' || variant === 'square_minus_circle') {
    const k = ri(1, 15);
    const a = 14 * k;
    const circle = 154 * k * k;
    if (variant === 'circle_in_square') {
      return withGiven(q(P, 3, 50, ['circle', 'square', 'inscribed'], {
        stem: T(`Find the area of the largest circle that can be drawn inside a square of side ${a} cm. ${PI_EN}`, `${a} সেমি বাহুবিশিষ্ট একটি বর্গক্ষেত্রের ভিতরে আঁকা যায় এমন সবচেয়ে বড় বৃত্তের ক্ষেত্রফল কত? ${PI_BN}`),
        ...choices(circle, AREA.cm, [
          hint(4 * circle, 'The radius is half the side, not the whole side.', 'ব্যাসার্ধ বাহুর অর্ধেক, পুরো বাহু নয়।'),
          hint(a * a, 'That is the square’s area.', 'এটি বর্গক্ষেত্রের ক্ষেত্রফল।'),
        ]),
        steps: [
          T('The largest circle touches all four sides: its diameter = side.', 'সবচেয়ে বড় বৃত্তটি চারটি বাহুকেই স্পর্শ করে: ব্যাস = বাহু।'),
          T(`r = ${a} ÷ 2 = ${7 * k} cm.`, `r = ${a} ÷ 2 = ${7 * k} সেমি।`),
          T(`Area = (22/7) × ${7 * k}² = ${circle} cm².`, `ক্ষেত্রফল = (22/7) × ${7 * k}² = ${circle} বর্গ সেমি।`),
        ],
        shortcut: T('Circle in a square: r = a/2.', 'বর্গের ভিতরে বৃত্ত: r = a/2।'),
      }), { variant, a });
    }
    const left = a * a - circle;
    return withGiven(q(P, 4, 70, ['circle', 'square', 'inscribed'], {
      stem: T(`The largest possible circle is cut out of a square sheet of side ${a} cm. Find the area of the sheet left over. ${PI_EN}`, `${a} সেমি বাহুবিশিষ্ট একটি বর্গাকার পাত থেকে সবচেয়ে বড় বৃত্ত কেটে নেওয়া হল। কত বর্গ সেমি পাত পড়ে রইল? ${PI_BN}`),
      ...choices(left, AREA.cm, [
        hint(circle, 'That is the circle that was cut out.', 'এটি কেটে নেওয়া বৃত্তের ক্ষেত্রফল।'),
        hint(a * a - 77 * k * k, 'Used half of πr².', 'πr²-এর অর্ধেক নেওয়া হয়েছে।'),
      ]),
      steps: [
        T(`Square = ${a}² = ${a * a} cm².`, `বর্গক্ষেত্র = ${a}² = ${a * a} বর্গ সেমি।`),
        T(`Circle (r = ${7 * k}) = (22/7) × ${7 * k}² = ${circle} cm².`, `বৃত্ত (r = ${7 * k}) = (22/7) × ${7 * k}² = ${circle} বর্গ সেমি।`),
        T(`Left over = ${a * a} − ${circle} = ${left} cm².`, `বাকি = ${a * a} − ${circle} = ${left} বর্গ সেমি।`),
      ],
      shortcut: T('Waste = a² − πa²/4 = (3/14)a² with π = 22/7.', 'অপচয় = a² − πa²/4 = (3/14)a² (π = 22/7)।'),
    }), { variant, a });
  }
  if (variant === 'square_in_circle') {
    const r = ri(2, 60);
    return withGiven(q(P, 3, 50, ['circle', 'square', 'inscribed', 'diagonal'], {
      stem: T(`A square is inscribed in a circle of radius ${r} cm. Find the area of the square.`, `${r} সেমি ব্যাসার্ধের একটি বৃত্তে একটি বর্গক্ষেত্র অন্তর্লিখিত। বর্গক্ষেত্রটির ক্ষেত্রফল কত?`),
      ...choices(2 * r * r, AREA.cm, [
        hint(4 * r * r, 'The diameter is the diagonal, not the side.', 'ব্যাস হল কর্ণ, বাহু নয়।'),
        hint(r * r, 'The radius is not the side.', 'ব্যাসার্ধ বাহু নয়।'),
      ]),
      steps: [
        T(`The diagonal of the square = diameter = ${2 * r} cm.`, `বর্গক্ষেত্রের কর্ণ = ব্যাস = ${2 * r} সেমি।`),
        T('Area of a square = ½ × diagonal².', 'বর্গক্ষেত্রের ক্ষেত্রফল = ½ × কর্ণ²।'),
        T(`= ½ × ${2 * r}² = ${2 * r * r} cm².`, `= ½ × ${2 * r}² = ${2 * r * r} বর্গ সেমি।`),
      ],
      shortcut: T('Square in a circle: area = 2r².', 'বৃত্তে বর্গক্ষেত্র: ক্ষেত্রফল = 2r²।'),
    }), { variant, r });
  }
  // circle_around_square: r = a/√2, area = πa²/2
  const m = ri(1, 20);
  const a = 7 * m;
  const area = 77 * m * m;
  return withGiven(q(P, 4, 70, ['circle', 'square', 'circumscribed', 'diagonal'], {
    stem: T(`Find the area of the circle that passes through all four corners of a square of side ${a} cm. ${PI_EN}`, `${a} সেমি বাহুবিশিষ্ট একটি বর্গক্ষেত্রের চারটি কৌণিক বিন্দু দিয়ে যায় এমন বৃত্তের ক্ষেত্রফল কত? ${PI_BN}`),
    ...choices(area, AREA.cm, [
      hint(38.5 * m * m, 'That is the circle inside the square (r = a/2).', 'এটি বর্গের ভিতরের বৃত্ত (r = a/2)।'),
      hint(154 * m * m, 'Used the side as the radius.', 'বাহুকে ব্যাসার্ধ ধরা হয়েছে।'),
    ]),
    steps: [
      T(`The diameter of the circle = diagonal of the square = ${a}√2 cm.`, `বৃত্তের ব্যাস = বর্গক্ষেত্রের কর্ণ = ${a}√2 সেমি।`),
      T(`r² = (${a}√2 ÷ 2)² = ${(a * a) / 2}.`, `r² = (${a}√2 ÷ 2)² = ${(a * a) / 2}।`),
      T(`Area = (22/7) × ${(a * a) / 2} = ${area} cm².`, `ক্ষেত্রফল = (22/7) × ${(a * a) / 2} = ${area} বর্গ সেমি।`),
    ],
    shortcut: T('Circle round a square: r² = a²/2, so area = πa²/2.', 'বর্গের বাইরের বৃত্ত: r² = a²/2, তাই ক্ষেত্রফল = πa²/2।'),
  }), { variant, a });
}

const MAKERS = {
  hemisphere,
  rhombus_parallelogram_equilateral: rhombusParallelogramEquilateral,
  four_walls_flooring_cost: fourWallsFlooringCost,
  sector_arc_area: sectorArcArea,
  frustum,
  water_rise_immersion: waterRiseImmersion,
  wire_bent_shapes: wireBentShapes,
  inscribed_circumscribed: inscribedCircumscribed,
};

module.exports = {
  subject: 'quant',
  topics: [{ topic: 'mensuration', weight: 1, gens: Object.values(MAKERS).map((m) => retry(m)) }],
  MAKERS,
};
