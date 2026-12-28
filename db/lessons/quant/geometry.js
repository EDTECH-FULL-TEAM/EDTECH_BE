'use strict';

// Chapter lesson: Geometry. Format: see ../validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });
const F = '```';
const sec = (he, hb, en, bn) => ({ heading: t(he, hb), body: t(en, bn) });
// q, given, find, method, why, answer are [en, bn]; steps is a list of [en, bn].
const ex = (q, g, f, m, w, steps, a) => ({
  question: t(...q), given: t(...g), find: t(...f), method: t(...m), why: t(...w),
  steps: steps.map((s) => t(...s)), answer: t(...a),
});
const wx = (q, steps, a) => ({ question: t(...q), steps: steps.map((s) => t(...s)), answer: t(...a) });

module.exports = {
  subject: 'quant',
  topic: 'geometry',
  title: t('Geometry', 'জ্যামিতি'),
  emoji: '📐',
  intro: t(
    'Geometry is the study of shapes: lines, angles, triangles and circles. You see it in the corner of a room, the wheel of a cycle, the roof of a house and the boundary of a field.',
    'জ্যামিতি হল আকৃতি নিয়ে পড়াশোনা: রেখা, কোণ, ত্রিভুজ আর বৃত্ত। ঘরের কোণ, সাইকেলের চাকা, বাড়ির চাল, জমির সীমানা — সবখানে জ্যামিতি আছে।',
  ),
  levels: [
    {
      level: 'basic',
      sections: [
        sec('Points, lines and angles', 'বিন্দু, রেখা আর কোণ',
          r`A **point** is a dot. A **line** is a straight path that goes on in both directions. A **line segment** has two ends, like the edge of your book. An **angle** is the opening between two lines that meet at a point (the **vertex**). We measure it in degrees ($^\circ$).

- Less than $90^\circ$: **acute**. Exactly $90^\circ$: **right angle**. Between $90^\circ$ and $180^\circ$: **obtuse**.
- Two angles that add to $90^\circ$ are **complementary**. Two that add to $180^\circ$ are **supplementary**.
- Angles on a straight line add to $180^\circ$. All angles around a point add to $360^\circ$.
- When two lines cross, the **opposite** angles are equal.`,
          r`**বিন্দু** হল একটা ফোঁটা। **রেখা** হল দুই দিকে চলতে থাকা সোজা পথ। **রেখাংশের** দুটো প্রান্ত থাকে, যেমন বইয়ের ধার। দুটো রেখা এক বিন্দুতে (**শীর্ষবিন্দু**) মিললে মাঝের ফাঁকটাই **কোণ**। কোণ মাপা হয় ডিগ্রিতে ($^\circ$)।

- $90^\circ$-র কম: **সূক্ষ্মকোণ**। ঠিক $90^\circ$: **সমকোণ**। $90^\circ$ থেকে $180^\circ$-র মাঝে: **স্থূলকোণ**।
- যোগফল $90^\circ$ হলে **পূরক কোণ**, যোগফল $180^\circ$ হলে **সম্পূরক কোণ**।
- সরলরেখার উপরের কোণগুলোর যোগফল $180^\circ$। একটা বিন্দুর চারপাশের সব কোণের যোগফল $360^\circ$।
- দুটো রেখা কাটাকাটি করলে **বিপ্রতীপ** (মুখোমুখি) কোণ দুটো সমান।`),
        sec('Parallel lines and a crossing line', 'সমান্তরাল রেখা ও ছেদক',
          r`**Parallel** lines never meet, like the two rails of a track. A line that crosses both is a **transversal**.

${F}
    ------/------   line 1
         /
    ----/--------   line 2
${F}

- **Corresponding** angles (same position at both crossings) are equal.
- **Alternate** angles (a Z shape) are equal.
- **Co-interior** angles (same side, between the lines, a U shape) add to $180^\circ$.`,
          r`**সমান্তরাল** রেখা কখনও মেলে না, যেমন রেললাইনের দুটো পাত। যে রেখা দুটোকেই কাটে তার নাম **ছেদক**।

${F}
    ------/------   রেখা 1
         /
    ----/--------   রেখা 2
${F}

- **অনুরূপ** কোণ (দুই ছেদবিন্দুতে একই জায়গার কোণ) সমান।
- **একান্তর** কোণ (Z আকার) সমান।
- ছেদকের একই পাশের **অন্তঃস্থ** কোণ দুটোর (U আকার) যোগফল $180^\circ$।`),
        sec('Triangles', 'ত্রিভুজ',
          r`A triangle has $3$ sides and $3$ angles.

- The three angles always add to $180^\circ$.
- An **exterior angle** (made by extending one side) equals the sum of the two opposite inside angles.
- **Equilateral**: all sides equal, each angle $60^\circ$. **Isosceles**: two sides equal, the angles opposite them equal. **Scalene**: all different.
- Any two sides together are longer than the third side.
- In a right triangle: $a^2 + b^2 = c^2$, where $c$ (the **hypotenuse**) is opposite the right angle. Handy sets: $3,4,5$; $5,12,13$; $8,15,17$; $7,24,25$.`,
          r`ত্রিভুজের $3$টে বাহু আর $3$টে কোণ।

- তিন কোণের যোগফল সবসময় $180^\circ$।
- একটা বাহু বাড়ালে যে **বহিঃকোণ** হয়, তা দূরের দুই অন্তঃকোণের যোগফলের সমান।
- **সমবাহু**: তিন বাহু সমান, প্রতিটা কোণ $60^\circ$। **সমদ্বিবাহু**: দুই বাহু সমান, তাদের উল্টো দিকের কোণ দুটোও সমান। **বিষমবাহু**: সব আলাদা।
- যেকোনো দুই বাহুর যোগফল তৃতীয় বাহুর চেয়ে বড়।
- সমকোণী ত্রিভুজে: $a^2 + b^2 = c^2$, এখানে সমকোণের উল্টো দিকের বাহু $c$ হল **অতিভুজ**। কাজের সেট: $3,4,5$; $5,12,13$; $8,15,17$; $7,24,25$।`),
        sec('Circles and polygons: the words', 'বৃত্ত ও বহুভুজ: শব্দগুলো চেনো',
          r`- **Centre** $O$: the middle point. **Radius** $r$: centre to the circle. **Diameter** $= 2r$.
- **Chord**: a line segment joining two points on the circle. **Arc**: a curved part of the circle.
- **Tangent**: a line that touches the circle at just one point.
- A **polygon** is a closed shape with straight sides. A **quadrilateral** has $4$ sides and its angles add to $360^\circ$. A **regular** polygon has all sides equal and all angles equal.`,
          r`- **কেন্দ্র** $O$: মাঝের বিন্দু। **ব্যাসার্ধ** $r$: কেন্দ্র থেকে বৃত্ত পর্যন্ত। **ব্যাস** $= 2r$।
- **জ্যা**: বৃত্তের দুটো বিন্দু জোড়া রেখাংশ। **বৃত্তচাপ**: বৃত্তের বাঁকা একটা অংশ।
- **স্পর্শক**: যে রেখা বৃত্তকে মাত্র একটা বিন্দুতে ছোঁয়।
- সোজা বাহু দিয়ে ঘেরা বন্ধ আকৃতি হল **বহুভুজ**। **চতুর্ভুজের** $4$টে বাহু, কোণগুলোর যোগফল $360^\circ$। **সুষম** বহুভুজের সব বাহু সমান, সব কোণও সমান।`),
      ],
      examples: [
        ex(['Two angles are supplementary. One of them is $65^\\circ$. Find the other.', 'দুটি কোণ সম্পূরক। একটি $65^\\circ$। অন্যটি কত?'],
          ['Sum $180^\\circ$; one angle $65^\\circ$.', 'যোগফল $180^\\circ$; একটি কোণ $65^\\circ$।'], ['The other angle.', 'অন্য কোণটি।'],
          ['Subtract from $180^\\circ$.', '$180^\\circ$ থেকে বিয়োগ করো।'], ['Supplementary means the two together make a straight line.', 'সম্পূরক মানে দুটো মিলে একটা সরলরেখা হয়।'],
          [['The two add to $180^\\circ$.', 'দুটোর যোগফল $180^\\circ$।'], ['$180^\\circ - 65^\\circ = 115^\\circ$.', 'অর্থাৎ $180^\\circ - 65^\\circ = 115^\\circ$।']], ['$115^\\circ$', 'উত্তর: $115^\\circ$']),
        ex(['Two lines cross. One angle is $40^\\circ$. Find the angle opposite to it and the angle next to it.', 'দুটি রেখা পরস্পরকে কাটল। একটি কোণ $40^\\circ$। এর বিপ্রতীপ কোণ ও পাশের কোণ কত?'],
          ['One angle at the crossing is $40^\\circ$.', 'ছেদবিন্দুর একটি কোণ $40^\\circ$।'], ['Opposite and adjacent angles.', 'বিপ্রতীপ ও সন্নিহিত কোণ।'],
          ['Opposite angles are equal; neighbours add to $180^\\circ$.', 'বিপ্রতীপ কোণ সমান; পাশাপাশি দুটোর যোগফল $180^\\circ$।'], ['The neighbours sit together on one straight line.', 'পাশের কোণ দুটো একই সরলরেখার উপর থাকে।'],
          [['Opposite angle $= 40^\\circ$.', 'বিপ্রতীপ কোণ $= 40^\\circ$।'], ['Next angle $= 180^\\circ - 40^\\circ = 140^\\circ$.', 'পাশের কোণ $= 180^\\circ - 40^\\circ = 140^\\circ$।']], ['$40^\\circ$ and $140^\\circ$', '$40^\\circ$ ও $140^\\circ$']),
        ex(['A line cuts two parallel lines. One co-interior angle is $72^\\circ$. Find the other co-interior angle on the same side.', 'একটি ছেদক দুটি সমান্তরাল রেখাকে কাটল। একই পাশের একটি অন্তঃস্থ কোণ $72^\\circ$। অন্যটি কত?'],
          ['Parallel lines; one co-interior angle $72^\\circ$.', 'সমান্তরাল রেখা; একটি অন্তঃস্থ কোণ $72^\\circ$।'], ['The other co-interior angle.', 'অন্য অন্তঃস্থ কোণ।'],
          ['Co-interior angles add to $180^\\circ$.', 'একই পাশের অন্তঃস্থ কোণের যোগফল $180^\\circ$।'], ['They make a U shape between parallel lines.', 'সমান্তরাল রেখার মাঝে এরা U আকার তৈরি করে।'],
          [['Sum of the two $= 180^\\circ$.', 'দুটোর যোগফল $= 180^\\circ$।'], ['$180^\\circ - 72^\\circ = 108^\\circ$.', 'অর্থাৎ $180^\\circ - 72^\\circ = 108^\\circ$।']], ['$108^\\circ$', 'উত্তর: $108^\\circ$']),
        ex(['In $\\triangle ABC$, $\\angle A = 50^\\circ$ and $\\angle B = 60^\\circ$. Find $\\angle C$.', '$\\triangle ABC$-তে $\\angle A = 50^\\circ$ ও $\\angle B = 60^\\circ$। $\\angle C$ কত?'],
          ['Two angles: $50^\\circ$, $60^\\circ$.', 'দুটি কোণ: $50^\\circ$, $60^\\circ$।'], ['The third angle.', 'তৃতীয় কোণ।'],
          ['Use the angle sum $180^\\circ$.', 'কোণের যোগফল $180^\\circ$ ব্যবহার করো।'], ['Every triangle has angle sum $180^\\circ$.', 'সব ত্রিভুজের তিন কোণের যোগফল $180^\\circ$।'],
          [['$50^\\circ + 60^\\circ = 110^\\circ$.', 'অর্থাৎ $50^\\circ + 60^\\circ = 110^\\circ$।'], ['$\\angle C = 180^\\circ - 110^\\circ = 70^\\circ$.', 'অর্থাৎ $\\angle C = 180^\\circ - 110^\\circ = 70^\\circ$।']], ['$70^\\circ$', 'উত্তর: $70^\\circ$']),
        ex(['Side $BC$ of $\\triangle ABC$ is extended to $D$. $\\angle A = 45^\\circ$ and $\\angle B = 65^\\circ$. Find the exterior angle $\\angle ACD$.', '$\\triangle ABC$-র $BC$ বাহুকে $D$ পর্যন্ত বাড়ানো হল। $\\angle A = 45^\\circ$, $\\angle B = 65^\\circ$। বহিঃকোণ $\\angle ACD$ কত?'],
          ['Two far inside angles $45^\\circ$, $65^\\circ$.', 'দূরের দুই অন্তঃকোণ $45^\\circ$, $65^\\circ$।'], ['The exterior angle at $C$.', '$C$ বিন্দুর বহিঃকোণ।'],
          ['Add the two far angles.', 'দূরের কোণ দুটো যোগ করো।'], ['Exterior angle theorem.', 'বহিঃকোণ দূরের দুই অন্তঃকোণের যোগফলের সমান।'],
          [['Exterior angle $=$ sum of the opposite inside angles.', 'বহিঃকোণ $=$ বিপরীত দুই অন্তঃকোণের যোগফল।'], ['$45^\\circ + 65^\\circ = 110^\\circ$.', 'অর্থাৎ $45^\\circ + 65^\\circ = 110^\\circ$।']], ['$110^\\circ$', 'উত্তর: $110^\\circ$']),
        ex(['A right triangle has legs $6$ cm and $8$ cm. Find the hypotenuse.', 'একটি সমকোণী ত্রিভুজের সমকোণের দুই বাহু $6$ সেমি ও $8$ সেমি। অতিভুজ কত?'],
          ['Legs $6$ cm, $8$ cm.', 'দুই বাহু $6$ সেমি, $8$ সেমি।'], ['Hypotenuse.', 'অতিভুজ।'],
          ['Pythagoras rule.', 'পিথাগোরাসের নিয়ম।'], ['The triangle has a right angle.', 'ত্রিভুজটিতে সমকোণ আছে।'],
          [['$c^2 = 6^2 + 8^2 = 36 + 64 = 100$.', 'অর্থাৎ $c^2 = 6^2 + 8^2 = 36 + 64 = 100$।'], ['$c = \\sqrt{100} = 10$ cm.', '$c = \\sqrt{100} = 10$ সেমি।']], ['$10$ cm', '$10$ সেমি']),
        ex(['In an isosceles triangle $ABC$, $AB = AC$ and $\\angle A = 40^\\circ$. Find $\\angle B$.', 'সমদ্বিবাহু ত্রিভুজ $ABC$-তে $AB = AC$ ও $\\angle A = 40^\\circ$। $\\angle B$ কত?'],
          ['$AB = AC$; top angle $40^\\circ$.', '$AB = AC$; শীর্ষকোণ $40^\\circ$।'], ['A base angle.', 'ভূমির একটি কোণ।'],
          ['Take away the top angle and halve.', 'শীর্ষকোণ বাদ দিয়ে অর্ধেক করো।'], ['Equal sides have equal opposite angles.', 'সমান বাহুর উল্টো দিকের কোণ সমান।'],
          [['$\\angle B + \\angle C = 180^\\circ - 40^\\circ = 140^\\circ$.', 'অর্থাৎ $\\angle B + \\angle C = 180^\\circ - 40^\\circ = 140^\\circ$।'], ['$\\angle B = 140^\\circ \\div 2 = 70^\\circ$.', 'অর্থাৎ $\\angle B = 140^\\circ \\div 2 = 70^\\circ$।']], ['$70^\\circ$', 'উত্তর: $70^\\circ$']),
        ex(['Three angles of a quadrilateral are $90^\\circ$, $85^\\circ$ and $75^\\circ$. Find the fourth.', 'একটি চতুর্ভুজের তিনটি কোণ $90^\\circ$, $85^\\circ$, $75^\\circ$। চতুর্থটি কত?'],
          ['Three angles of a four-sided shape.', 'চার বাহুর আকৃতির তিনটি কোণ।'], ['The fourth angle.', 'চতুর্থ কোণ।'],
          ['Subtract the sum from $360^\\circ$.', 'যোগফল $360^\\circ$ থেকে বাদ দাও।'], ['A quadrilateral is two triangles joined, so $2 \\times 180^\\circ$.', 'চতুর্ভুজ মানে দুটো ত্রিভুজ জোড়া, তাই $2 \\times 180^\\circ$।'],
          [['$90 + 85 + 75 = 250$.', 'অর্থাৎ $90 + 85 + 75 = 250$।'], ['$360^\\circ - 250^\\circ = 110^\\circ$.', 'অর্থাৎ $360^\\circ - 250^\\circ = 110^\\circ$।']], ['$110^\\circ$', 'উত্তর: $110^\\circ$']),
        ex(['A circle has radius $5$ cm. A chord is $3$ cm away from the centre. Find the length of the chord.', 'একটি বৃত্তের ব্যাসার্ধ $5$ সেমি। একটি জ্যা কেন্দ্র থেকে $3$ সেমি দূরে। জ্যা-র দৈর্ঘ্য কত?'],
          ['Radius $5$ cm; distance $3$ cm.', 'ব্যাসার্ধ $5$ সেমি; দূরত্ব $3$ সেমি।'], ['Chord length.', 'জ্যা-র দৈর্ঘ্য।'],
          ['Make a right triangle: radius, distance, half chord.', 'সমকোণী ত্রিভুজ বানাও: ব্যাসার্ধ, দূরত্ব, অর্ধেক জ্যা।'], ['The perpendicular from the centre cuts the chord into two equal halves.', 'কেন্দ্র থেকে টানা লম্ব জ্যা-কে সমান দুই ভাগ করে।'],
          [['Half chord $= \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4$ cm.', 'অর্ধেক জ্যা $= \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4$ সেমি।'], ['Full chord $= 2 \\times 4 = 8$ cm.', 'পুরো জ্যা $= 2 \\times 4 = 8$ সেমি।']], ['$8$ cm', '$8$ সেমি']),
        ex(['Find each interior angle of a regular hexagon.', 'সুষম ষড়ভুজের প্রতিটি অন্তঃকোণ কত?'],
          ['A regular shape with $6$ sides.', '$6$ বাহুর সুষম আকৃতি।'], ['One interior angle.', 'একটি অন্তঃকোণ।'],
          ['Find the exterior angle first.', 'আগে বহিঃকোণ বের করো।'], ['All exterior angles together make one full turn of $360^\\circ$.', 'সব বহিঃকোণ মিলে একটা পুরো পাক, $360^\\circ$।'],
          [['Exterior angle $= 360^\\circ \\div 6 = 60^\\circ$.', 'বহিঃকোণ $= 360^\\circ \\div 6 = 60^\\circ$।'], ['Interior angle $= 180^\\circ - 60^\\circ = 120^\\circ$.', 'অন্তঃকোণ $= 180^\\circ - 60^\\circ = 120^\\circ$।']], ['$120^\\circ$', 'উত্তর: $120^\\circ$']),
        ex(['A tree $6$ m tall casts a shadow of $4$ m. At the same time a tower casts a shadow of $20$ m. Find the height of the tower.', '$6$ মিটার লম্বা গাছের ছায়া $4$ মিটার। একই সময়ে একটি মিনারের ছায়া $20$ মিটার। মিনারের উচ্চতা কত?'],
          ['Tree $6$ m, shadow $4$ m; tower shadow $20$ m.', 'গাছ $6$ মিটার, ছায়া $4$ মিটার; মিনারের ছায়া $20$ মিটার।'], ['Tower height.', 'মিনারের উচ্চতা।'],
          ['Similar triangles: height and shadow keep the same ratio.', 'সদৃশ ত্রিভুজ: উচ্চতা আর ছায়ার অনুপাত একই।'], ['The sun makes the same angle with both.', 'সূর্য দুটোর সঙ্গেই একই কোণ করে।'],
          [['$\\dfrac{h}{20} = \\dfrac{6}{4}$.', 'অর্থাৎ $\\dfrac{h}{20} = \\dfrac{6}{4}$।'], ['$h = 20 \\times 6 \\div 4 = 30$ m.', '$h = 20 \\times 6 \\div 4 = 30$ মিটার।']], ['$30$ m', '$30$ মিটার']),
      ],
    },
    {
      level: 'intermediate',
      sections: [
        sec('Congruent and similar triangles', 'সর্বসম ও সদৃশ ত্রিভুজ',
          r`**Congruent** triangles are exact copies: same shape and same size. The tests are **SSS, SAS, ASA, AAS** and **RHS** (right angle, hypotenuse, side). Three equal angles (AAA) or two sides and a non-included angle (SSA) do **not** prove it.

**Similar** triangles have the same shape but may differ in size. Tests: **AA**, **SAS** (ratio of two sides and the angle between) and **SSS** (all three side ratios). Matching sides are in one ratio $k$; perimeters are in ratio $k$; **areas are in ratio $k^2$**.

A line parallel to one side of a triangle cuts the other two sides in the same ratio.`,
          r`**সর্বসম** ত্রিভুজ হুবহু নকল: আকৃতি আর মাপ দুটোই এক। পরীক্ষা: **SSS, SAS, ASA, AAS** এবং **RHS** (সমকোণ, অতিভুজ, একটি বাহু)। তিন কোণ সমান (AAA), বা দুই বাহু ও অন্তর্ভুক্ত নয় এমন কোণ (SSA) দিয়ে সর্বসমতা **প্রমাণ হয় না**।

**সদৃশ** ত্রিভুজের আকৃতি এক, মাপ আলাদা হতে পারে। পরীক্ষা: **AA**, **SAS** (দুই বাহুর অনুপাত ও মাঝের কোণ), **SSS** (তিন বাহুর অনুপাত)। অনুরূপ বাহুগুলো একই অনুপাত $k$-তে থাকে; পরিসীমার অনুপাত $k$; **ক্ষেত্রফলের অনুপাত $k^2$**।

ত্রিভুজের এক বাহুর সমান্তরাল রেখা অন্য দুই বাহুকে একই অনুপাতে ভাগ করে।`),
        sec('The four centres of a triangle', 'ত্রিভুজের চার কেন্দ্র',
          r`| Centre | Made by | Key fact |
|---|---|---|
| Centroid $G$ | medians (vertex to middle of opposite side) | divides each median $2:1$ from the vertex |
| Incentre $I$ | angle bisectors | $\angle BIC = 90^\circ + \frac{A}{2}$ |
| Circumcentre $O$ | perpendicular bisectors of sides | same distance from all three corners; $\angle BOC = 2A$ (acute triangle) |
| Orthocentre $H$ | altitudes (perpendicular from vertex) | $\angle BHC = 180^\circ - A$ (acute triangle) |

In a right triangle the circumcentre is the middle of the hypotenuse and the orthocentre is the right-angle corner.`,
          r`| কেন্দ্র | কী দিয়ে তৈরি | মূল কথা |
|---|---|---|
| ভরকেন্দ্র $G$ | মধ্যমা (শীর্ষ থেকে উল্টো বাহুর মাঝখানে) | প্রতিটি মধ্যমাকে শীর্ষ থেকে $2:1$ অনুপাতে ভাগ করে |
| অন্তঃকেন্দ্র $I$ | কোণের সমদ্বিখণ্ডক | $\angle BIC = 90^\circ + \frac{A}{2}$ |
| পরিকেন্দ্র $O$ | বাহুর লম্ব সমদ্বিখণ্ডক | তিন শীর্ষ থেকে সমান দূরে; $\angle BOC = 2A$ (সূক্ষ্মকোণী ত্রিভুজ) |
| লম্ববিন্দু $H$ | উচ্চতা (শীর্ষ থেকে লম্ব) | $\angle BHC = 180^\circ - A$ (সূক্ষ্মকোণী ত্রিভুজ) |

সমকোণী ত্রিভুজে পরিকেন্দ্র হল অতিভুজের মধ্যবিন্দু, আর লম্ববিন্দু হল সমকোণের শীর্ষ।`),
        sec('Angles and tangents in a circle', 'বৃত্তের কোণ ও স্পর্শক',
          r`- The angle at the centre is **twice** the angle at the circle on the same arc.
- Angles in the same segment are equal. The angle in a semicircle is $90^\circ$.
- In a **cyclic quadrilateral** (all four corners on a circle) opposite angles add to $180^\circ$.
- The radius to the point of contact is perpendicular to the tangent.
- The two tangents drawn from one outside point are equal.`,
          r`- একই চাপের উপর কেন্দ্রের কোণ, বৃত্তের উপরের কোণের **দ্বিগুণ**।
- একই বৃত্তাংশের কোণগুলো সমান। অর্ধবৃত্তের কোণ $90^\circ$।
- **বৃত্তস্থ চতুর্ভুজে** (চার শীর্ষই বৃত্তে) বিপরীত কোণের যোগফল $180^\circ$।
- স্পর্শবিন্দুতে টানা ব্যাসার্ধ স্পর্শকের উপর লম্ব।
- বাইরের একটা বিন্দু থেকে টানা দুটো স্পর্শক সমান।`),
      ],
      examples: [
        wx(['Two similar triangles have matching sides in the ratio $2:3$. The smaller area is $20$ cm². Find the larger area.', 'দুটি সদৃশ ত্রিভুজের অনুরূপ বাহুর অনুপাত $2:3$। ছোটটির ক্ষেত্রফল $20$ বর্গ সেমি। বড়টির ক্ষেত্রফল কত?'],
          [['Area ratio $= 2^2 : 3^2 = 4 : 9$.', 'ক্ষেত্রফলের অনুপাত $= 2^2 : 3^2 = 4 : 9$।'], ['Larger $= 20 \\times \\dfrac{9}{4} = 45$.', 'বড়টি $= 20 \\times \\dfrac{9}{4} = 45$।']], ['$45$ cm²', '$45$ বর্গ সেমি']),
        wx(['$ABCD$ is a cyclic quadrilateral with $\\angle A = 95^\\circ$. Find $\\angle C$.', '$ABCD$ বৃত্তস্থ চতুর্ভুজ, $\\angle A = 95^\\circ$। $\\angle C$ কত?'],
          [['$A$ and $C$ are opposite, so they add to $180^\\circ$.', '$A$ ও $C$ বিপরীত কোণ, তাই যোগফল $180^\\circ$।'], ['$\\angle C = 180^\\circ - 95^\\circ = 85^\\circ$.', 'অর্থাৎ $\\angle C = 180^\\circ - 95^\\circ = 85^\\circ$।']], ['$85^\\circ$', 'উত্তর: $85^\\circ$']),
        wx(['From a point $P$, $13$ cm from the centre of a circle of radius $5$ cm, a tangent touches the circle at $T$. Find $PT$.', '$5$ সেমি ব্যাসার্ধের বৃত্তের কেন্দ্র থেকে $13$ সেমি দূরের $P$ বিন্দু থেকে টানা স্পর্শক বৃত্তকে $T$-তে ছোঁয়। $PT$ কত?'],
          [['$\\angle OTP = 90^\\circ$, so $OP$ is the hypotenuse.', '$\\angle OTP = 90^\\circ$, তাই $OP$ অতিভুজ।'], ['$PT = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$.', 'অর্থাৎ $PT = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$।']], ['$12$ cm', '$12$ সেমি']),
      ],
    },
    {
      level: 'advanced',
      sections: [
        sec('Common tangents of two circles', 'দুটি বৃত্তের সাধারণ স্পর্শক',
          r`Let the radii be $R$ and $r$ and the distance between centres be $d$.

- **Direct** common tangent (both circles on the same side): $\sqrt{d^2 - (R - r)^2}$.
- **Transverse** common tangent (it crosses between the circles): $\sqrt{d^2 - (R + r)^2}$.
- Number of common tangents: apart ($d > R + r$) $4$; touching outside ($d = R + r$) $3$; cutting each other $2$; touching inside ($d = R - r$) $1$; one fully inside the other $0$.`,
          r`ধরো ব্যাসার্ধ $R$ ও $r$, দুই কেন্দ্রের দূরত্ব $d$।

- **সরল** সাধারণ স্পর্শক (দুই বৃত্ত একই পাশে): $\sqrt{d^2 - (R - r)^2}$।
- **তির্যক** সাধারণ স্পর্শক (দুই বৃত্তের মাঝ দিয়ে যায়): $\sqrt{d^2 - (R + r)^2}$।
- সাধারণ স্পর্শকের সংখ্যা: আলাদা ($d > R + r$) হলে $4$; বাইরে থেকে ছুঁলে ($d = R + r$) $3$; পরস্পরকে কাটলে $2$; ভেতর থেকে ছুঁলে ($d = R - r$) $1$; একটা পুরোপুরি অন্যটার ভেতরে থাকলে $0$।`),
        sec('Products in a circle', 'বৃত্তে গুণফলের নিয়ম',
          r`- Two chords $AB$ and $CD$ crossing at $P$ inside: $PA \times PB = PC \times PD$.
- From an outside point $P$, a tangent $PT$ and a line cutting the circle at $A$ then $B$: $PT^2 = PA \times PB$.
- The angle between a tangent and a chord equals the angle in the other (alternate) segment.`,
          r`- বৃত্তের ভেতরে দুটো জ্যা $AB$ ও $CD$, $P$ বিন্দুতে কাটলে: $PA \times PB = PC \times PD$।
- বাইরের বিন্দু $P$ থেকে স্পর্শক $PT$ আর বৃত্তকে আগে $A$, পরে $B$-তে কাটা রেখা: $PT^2 = PA \times PB$।
- স্পর্শক আর জ্যা-র মাঝের কোণ, অন্য পাশের বৃত্তাংশের (একান্তর বৃত্তাংশ) কোণের সমান।`),
      ],
      examples: [
        wx(['Circles of radius $9$ cm and $4$ cm have centres $13$ cm apart. Find the direct common tangent.', '$9$ সেমি ও $4$ সেমি ব্যাসার্ধের দুই বৃত্তের কেন্দ্রের দূরত্ব $13$ সেমি। সরল সাধারণ স্পর্শক কত?'],
          [['$R - r = 9 - 4 = 5$.', 'অর্থাৎ $R - r = 9 - 4 = 5$।'], ['Length $= \\sqrt{13^2 - 5^2} = 12$.', 'দৈর্ঘ্য $= \\sqrt{13^2 - 5^2} = 12$।']], ['$12$ cm', '$12$ সেমি']),
        wx(['Chords $AB$ and $CD$ cross at $P$. $PA = 6$, $PB = 4$ and $PC = 8$ cm. Find $PD$.', '$AB$ ও $CD$ জ্যা $P$-তে কাটে। $PA = 6$, $PB = 4$, $PC = 8$ সেমি। $PD$ কত?'],
          [['$PA \\times PB = PC \\times PD$.', 'অর্থাৎ $PA \\times PB = PC \\times PD$।'], ['$PD = 6 \\times 4 \\div 8 = 3$.', 'অর্থাৎ $PD = 6 \\times 4 \\div 8 = 3$।']], ['$3$ cm', '$3$ সেমি']),
        wx(['$I$ is the incentre of $\\triangle ABC$ and $\\angle BIC = 125^\\circ$. Find $\\angle A$.', '$I$ হল $\\triangle ABC$-র অন্তঃকেন্দ্র ও $\\angle BIC = 125^\\circ$। $\\angle A$ কত?'],
          [['$\\angle BIC = 90^\\circ + \\dfrac{A}{2}$.', 'অর্থাৎ $\\angle BIC = 90^\\circ + \\dfrac{A}{2}$।'], ['$\\dfrac{A}{2} = 35^\\circ$, so $\\angle A = 70^\\circ$.', '$\\dfrac{A}{2} = 35^\\circ$, তাই $\\angle A = 70^\\circ$।']], ['$70^\\circ$', 'উত্তর: $70^\\circ$']),
      ],
    },
  ],
  strategy: {
    heading: t('How to attack any geometry question', 'যেকোনো জ্যামিতির প্রশ্ন কীভাবে ধরবে'),
    sections: [
      sec('1. Draw a rough figure', '1. একটা খসড়া ছবি আঁকো', 'Draw it even if it is not neat. Name every point the question names.', 'পরিষ্কার না হলেও আঁকো। প্রশ্নে যত বিন্দুর নাম আছে সব লেখো।'),
      sec('2. Mark what is given', '2. দেওয়া তথ্য চিহ্নিত করো', 'Write angles and lengths on the figure. Mark equal sides, parallel lines and right angles.', 'কোণ আর দৈর্ঘ্য ছবিতে লেখো। সমান বাহু, সমান্তরাল রেখা আর সমকোণ চিহ্ন দাও।'),
      sec('3. Look for the hidden right angle', '3. লুকোনো সমকোণ খোঁজো', 'Radius to tangent, perpendicular from centre to chord, angle in a semicircle and diagonals of a rhombus all give $90^\\circ$.', 'স্পর্শবিন্দুর ব্যাসার্ধ, কেন্দ্র থেকে জ্যা-র উপর লম্ব, অর্ধবৃত্তের কোণ আর রম্বসের কর্ণ — সবখানে $90^\\circ$ পাবে।'),
      sec('4. Choose one rule', '4. একটা নিয়ম বেছে নাও', 'Angles asked: think of angle sums. Lengths asked: think of Pythagoras or similar triangles.', 'কোণ চাইলে কোণের যোগফল ভাবো। দৈর্ঘ্য চাইলে পিথাগোরাস বা সদৃশ ত্রিভুজ ভাবো।'),
      sec('5. Check the answer', '5. উত্তর যাচাই করো', 'An angle of a triangle must be less than $180^\\circ$. A chord cannot be longer than the diameter. The hypotenuse is the longest side.', 'ত্রিভুজের কোনো কোণ $180^\\circ$-র কম হবেই। জ্যা কখনও ব্যাসের চেয়ে বড় হয় না। অতিভুজই সবচেয়ে বড় বাহু।'),
    ],
  },
  practice: wx(['$AB$ is a diameter of a circle and $C$ is a point on the circle. $\\angle CAB = 35^\\circ$. Find $\\angle ABC$.', '$AB$ একটি বৃত্তের ব্যাস, $C$ বৃত্তের উপর একটি বিন্দু। $\\angle CAB = 35^\\circ$। $\\angle ABC$ কত?'],
    [['The angle in a semicircle is $90^\\circ$, so $\\angle ACB = 90^\\circ$.', 'অর্ধবৃত্তের কোণ $90^\\circ$, তাই $\\angle ACB = 90^\\circ$।'], ['$\\angle ABC = 180^\\circ - 90^\\circ - 35^\\circ = 55^\\circ$.', 'অর্থাৎ $\\angle ABC = 180^\\circ - 90^\\circ - 35^\\circ = 55^\\circ$।']], ['$55^\\circ$', 'উত্তর: $55^\\circ$']),
  rules: [
    { label: t('Angle sum of a triangle', 'ত্রিভুজের কোণের যোগফল'), latex: r`\angle A + \angle B + \angle C = 180^\circ`, explain: t('Know two angles, get the third.', 'দুটি কোণ জানলে তৃতীয়টি পাওয়া যায়।') },
    { label: t('Pythagoras', 'পিথাগোরাস'), latex: r`c^2 = a^2 + b^2`, explain: t('Only for right triangles; $c$ is the hypotenuse.', 'শুধু সমকোণী ত্রিভুজে; $c$ হল অতিভুজ।') },
    { label: t('Similar triangle areas', 'সদৃশ ত্রিভুজের ক্ষেত্রফল'), latex: r`\dfrac{A_1}{A_2} = \left(\dfrac{a_1}{a_2}\right)^2`, explain: t('Square the side ratio to get the area ratio.', 'বাহুর অনুপাতকে বর্গ করলে ক্ষেত্রফলের অনুপাত।') },
    { label: t('Chord and distance', 'জ্যা ও দূরত্ব'), latex: r`r^2 = d^2 + \left(\dfrac{c}{2}\right)^2`, explain: t('$r$ radius, $d$ distance from centre, $c$ chord.', '$r$ ব্যাসার্ধ, $d$ কেন্দ্র থেকে দূরত্ব, $c$ জ্যা।') },
    { label: t('Centre angle', 'কেন্দ্রস্থ কোণ'), latex: r`\angle AOB = 2\angle ACB`, explain: t('$C$ is on the remaining part of the circle.', '$C$ বৃত্তের বাকি অংশের উপর।') },
    { label: t('Polygon angles', 'বহুভুজের কোণ'), latex: r`\text{exterior} = \dfrac{360^\circ}{n},\quad \text{interior sum} = (n-2)\times 180^\circ`, explain: t('$n$ is the number of sides.', '$n$ হল বাহুর সংখ্যা।') },
  ],
  tips: [
    t('Do not trust how your rough figure looks. Use only what is given.', 'খসড়া ছবি দেখে কিছু ধরে নিও না। শুধু দেওয়া তথ্য ব্যবহার করো।'),
    t('Radius is half the diameter. Check which one the question gives.', 'ব্যাসার্ধ হল ব্যাসের অর্ধেক। প্রশ্নে কোনটা দিয়েছে দেখো।'),
    t('For a chord, use half of it in Pythagoras, then double.', 'জ্যা-র ক্ষেত্রে পিথাগোরাসে অর্ধেক জ্যা বসাও, শেষে দ্বিগুণ করো।'),
    t('Areas of similar figures use the square of the side ratio.', 'সদৃশ আকৃতির ক্ষেত্রফলে বাহুর অনুপাতের বর্গ লাগে।'),
  ],
};
