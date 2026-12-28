'use strict';

// Concept sheet: Geometry. Format: see db/seed/topic-summaries/validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });
const f = (key, en, bn, latex, explanation) => ({ key, label: t(en, bn), latex, ...(explanation ? { explanation: t(...explanation) } : {}) });
const c = (en, bn, ben, bbn) => ({ title: t(en, bn), body: t(ben, bbn) });

module.exports = [
  {
    subject: 'quant',
    topic: 'geometry',
    title: t('Geometry', 'জ্যামিতি'),
    overview: t(
      r`Geometry questions ask for an **angle** or a **length** in a figure made of lines, triangles, circles or polygons. First draw a rough figure and write the given values on it. For an angle, think of the sums: $180^\circ$ on a line or in a triangle, $360^\circ$ in a quadrilateral. For a length, look for a right angle (Pythagoras) or two similar triangles. Then use the one rule that fits.`,
      r`জ্যামিতির প্রশ্নে রেখা, ত্রিভুজ, বৃত্ত বা বহুভুজের ছবি থেকে কোনো **কোণ** বা **দৈর্ঘ্য** চাওয়া হয়। আগে একটা খসড়া ছবি এঁকে দেওয়া মানগুলো লেখো। কোণের জন্য যোগফল ভাবো: সরলরেখায় বা ত্রিভুজে $180^\circ$, চতুর্ভুজে $360^\circ$। দৈর্ঘ্যের জন্য সমকোণ (পিথাগোরাস) বা দুটি সদৃশ ত্রিভুজ খোঁজো। তারপর যে নিয়মটা খাটে সেটাই লাগাও।`,
    ),
    formulas: [
      f('parallel_angles', 'Parallel lines', 'সমান্তরাল রেখা', r`\text{corresponding} = \text{equal},\quad \text{alternate} = \text{equal},\quad \text{co-interior sum} = 180^\circ`),
      f('triangle_angle_sum', 'Triangle angles', 'ত্রিভুজের কোণ', r`\angle A + \angle B + \angle C = 180^\circ,\quad \text{exterior} = \text{sum of two opposite}`),
      f('triangle_side_rule', 'Triangle sides', 'ত্রিভুজের বাহু', r`|a - b| < c < a + b,\qquad c^2 = a^2 + b^2 \ (90^\circ)`),
      f('centres', 'Triangle centres', 'ত্রিভুজের কেন্দ্র', r`AG:GD = 2:1,\ \angle BIC = 90^\circ + \dfrac{A}{2},\ \angle BOC = 2A,\ \angle BHC = 180^\circ - A`,
        ['$G$ centroid, $I$ incentre, $O$ circumcentre, $H$ orthocentre. The $O$ and $H$ rules are for acute triangles.', '$G$ ভরকেন্দ্র, $I$ অন্তঃকেন্দ্র, $O$ পরিকেন্দ্র, $H$ লম্ববিন্দু। $O$ ও $H$-এর নিয়ম সূক্ষ্মকোণী ত্রিভুজের জন্য।']),
      f('similar', 'Similar triangles', 'সদৃশ ত্রিভুজ', r`\dfrac{a_1}{a_2} = \dfrac{b_1}{b_2} = \dfrac{c_1}{c_2},\qquad \dfrac{\text{Area}_1}{\text{Area}_2} = \left(\dfrac{a_1}{a_2}\right)^2`),
      f('chord', 'Chords', 'জ্যা', r`r^2 = d^2 + \left(\dfrac{c}{2}\right)^2,\qquad PA \cdot PB = PC \cdot PD`),
      f('circle_angle', 'Circle angles', 'বৃত্তের কোণ', r`\angle AOB = 2\angle ACB,\quad \angle \text{ in semicircle} = 90^\circ,\quad \angle A + \angle C = 180^\circ \text{ (cyclic)}`),
      f('tangent', 'Tangents', 'স্পর্শক', r`PA = PB,\qquad PT = \sqrt{OP^2 - r^2},\qquad PT^2 = PA \cdot PB`,
        ['The last one is for a tangent $PT$ and a secant through $A$ and $B$; the first is for two tangents.', 'শেষেরটি স্পর্শক $PT$ ও $A$, $B$ দিয়ে যাওয়া ছেদকের জন্য; প্রথমটি দুটি স্পর্শকের জন্য।']),
      f('common_tangent', 'Common tangents', 'সাধারণ স্পর্শক', r`L_{\text{direct}} = \sqrt{d^2 - (R-r)^2},\qquad L_{\text{transverse}} = \sqrt{d^2 - (R+r)^2}`),
      f('polygon', 'Polygons', 'বহুভুজ', r`\text{sum} = (n-2)180^\circ,\quad \text{exterior} = \dfrac{360^\circ}{n},\quad \text{diagonals} = \dfrac{n(n-3)}{2}`),
    ],
    derivation_rules: [
      c('Draw and mark', 'আঁকো ও চিহ্ন দাও', 'Draw a rough figure, name the points and write every given value. Mark equal sides, parallel lines and right angles.', 'খসড়া ছবি আঁকো, বিন্দুর নাম দাও, সব দেওয়া মান লেখো। সমান বাহু, সমান্তরাল রেখা ও সমকোণ চিহ্ন দাও।'),
      c('Find the right angle', 'সমকোণ খোঁজো', 'Tangent with radius, centre-to-chord perpendicular, angle in a semicircle and rhombus diagonals all give $90^\\circ$.', 'স্পর্শক-ব্যাসার্ধ, কেন্দ্র থেকে জ্যা-র লম্ব, অর্ধবৃত্তের কোণ ও রম্বসের কর্ণ — সবখানে $90^\\circ$।'),
      c('Match corners in order', 'শীর্ষ ক্রমে মেলাও', 'For congruent or similar triangles, write the letters in matching order before writing any ratio. Congruence tests: SSS, SAS, ASA, AAS, RHS.', 'সর্বসম বা সদৃশ ত্রিভুজে অনুপাত লেখার আগে অক্ষরগুলো অনুরূপ ক্রমে সাজাও। সর্বসমতার পরীক্ষা: SSS, SAS, ASA, AAS, RHS।'),
    ],
    speed_tricks: [
      c('Know the triples', 'ত্রয়ীগুলো মুখস্থ রাখো', '$3,4,5$; $5,12,13$; $8,15,17$; $7,24,25$ and their multiples give lengths at once.', '$3,4,5$; $5,12,13$; $8,15,17$; $7,24,25$ আর তাদের গুণিতকে দৈর্ঘ্য সঙ্গে সঙ্গে পাওয়া যায়।'),
      c('Exterior angle first', 'আগে বহিঃকোণ', 'In a regular polygon, $n = 360^\\circ \\div$ exterior angle.', 'সুষম বহুভুজে $n = 360^\\circ \\div$ বহিঃকোণ।'),
      c('Right triangle radii', 'সমকোণী ত্রিভুজের ব্যাসার্ধ', 'Circumradius $= \\frac{c}{2}$ and inradius $= \\frac{a + b - c}{2}$, where $c$ is the hypotenuse.', 'পরিব্যাসার্ধ $= \\frac{c}{2}$ ও অন্তর্ব্যাসার্ধ $= \\frac{a + b - c}{2}$, যেখানে $c$ অতিভুজ।'),
      c('Count common tangents', 'সাধারণ স্পর্শক গোনা', 'Apart $4$, touching outside $3$, cutting $2$, touching inside $1$, one inside the other $0$.', 'আলাদা $4$, বাইরে ছোঁয়া $3$, পরস্পর ছেদী $2$, ভেতরে ছোঁয়া $1$, একটা অন্যটার ভেতরে $0$।'),
    ],
    common_traps: [
      t('Using the full chord instead of half the chord in Pythagoras.', 'পিথাগোরাসে অর্ধেক জ্যা-র বদলে পুরো জ্যা বসানো।'),
      t('Taking the area ratio equal to the side ratio; it is the square.', 'ক্ষেত্রফলের অনুপাতকে বাহুর অনুপাতের সমান ধরা; আসলে বর্গ হবে।'),
      t('Mixing up $90^\\circ + \\frac{A}{2}$ (incentre) with $2A$ (circumcentre).', 'অন্তঃকেন্দ্রের $90^\\circ + \\frac{A}{2}$-এর সঙ্গে পরিকেন্দ্রের $2A$ গুলিয়ে ফেলা।'),
      t('Treating AAA or SSA as a test of congruence.', 'AAA বা SSA-কে সর্বসমতার পরীক্ষা ভাবা।'),
    ],
  },
];
