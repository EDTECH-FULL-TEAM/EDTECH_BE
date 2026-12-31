'use strict';

// Chapter lesson: Figure Reasoning. Format: see ../validate.js.
// Levels follow the question bank: Basic = difficulty 1-2, Intermediate = 3, Advanced = 4-5.
const t = (en, bn) => ({ en, bn });

// ── small helpers for the pictures (a 100 × 100 square each, drawn by the site) ──
const L = (...pts) => ({ k: 'l', pts });
const P = (pts, f = 0) => ({ k: 'p', pts, f });
const C = (x, y, r, f = 0) => ({ k: 'c', x, y, r, f });
const block = (d) => '\n```figure\n' + JSON.stringify(d) + '\n```';
/** A question with its picture after the sentence, the same in both languages. */
const q = (text, panels, options) => {
  const d = { panels: panels.map((p) => (Array.isArray(p) ? { shapes: p } : p)), ...(options && { options: options.map((shapes) => ({ shapes })) }) };
  return t(text.en + block(d), text.bn + block(d));
};
const ASK = { ask: true };
const fig = (letter) => t(`Figure ${letter}`, `ছবি ${letter}`);
/** Turn a picture clockwise by deg about its centre, or mirror / water it. */
const map = (shapes, f) => shapes.map((s) => {
  const at = (x, y) => { const [u, v] = f(x - 50, y - 50); return [Math.round((u + 50) * 10) / 10, Math.round((v + 50) * 10) / 10]; };
  if (s.pts) return { ...s, pts: s.pts.map((p) => at(...p)) };
  const [x, y] = at(s.x, s.y);
  return { ...s, x, y };
});
const turn = (shapes, deg) => { const a = (deg * Math.PI) / 180; return map(shapes, (x, y) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]); };
const mirror = (shapes) => map(shapes, (x, y) => [-x, y]);
const water = (shapes) => map(shapes, (x, y) => [x, -y]);

const FLAG = [L([40, 80], [40, 20]), P([[40, 20], [72, 32], [40, 44]], 1)];
const flag = (f) => [FLAG[0], { ...FLAG[1], f }];
const ELL = [P([[32, 20], [47, 20], [47, 66], [66, 66], [66, 80], [32, 80]])];
const FRAME = P([[8, 8], [92, 8], [92, 92], [8, 92]]);
const at = { TL: [22, 22], TR: [78, 22], BR: [78, 78], BL: [22, 78], T: [50, 22], R: [78, 50], B: [50, 78], Lf: [22, 50] };
const dot = (p) => C(...at[p], 8, 1);
const box = (p) => { const [x, y] = at[p]; return P([[x - 8, y - 8], [x + 8, y - 8], [x + 8, y + 8], [x - 8, y + 8]]); };
const marks = (a, b) => [FRAME, dot(a), ...(b ? [box(b)] : [])];
const DOTS = [[50, 50], [38, 50], [62, 50], [50, 38], [50, 62], [39, 39]];
const dots = (n) => [P([[10, 10], [90, 10], [90, 90], [10, 90]]), ...DOTS.slice(0, n).map(([x, y]) => C(x, y, 4, 1))];
const TRI = (r, f = 0) => P([[50, 50 - r], [50 + 0.866 * r, 50 + r / 2], [50 - 0.866 * r, 50 + r / 2]].map((p) => p.map((v) => Math.round(v * 10) / 10)), f);
const SQ = (r, f = 0) => P([[50 - r, 50 - r], [50 + r, 50 - r], [50 + r, 50 + r], [50 - r, 50 + r]], f);
const O = (r, f = 0) => C(50, 50, r, f);
const word = (letters, flip, size = 28) => letters.split('').map((s, i) => ({ k: 't', x: 50 + (i - (letters.length - 1) / 2) * 22, y: 50, s, z: size, ...(flip && { flip }) }));
const MIRROR = [L([95, 6], [95, 94]), ...[14, 30, 46, 62, 78].map((y) => L([95, y], [100, y - 5]))];
const WATER = [L([2, 93], [14, 98], [26, 93], [38, 98], [50, 93], [62, 98], [74, 93], [86, 98], [98, 93])];
const SQUARE_LINES = [L([10, 10], [90, 10]), L([90, 10], [90, 90]), L([90, 90], [10, 90]), L([10, 90], [10, 10])];
const DIAGONALS = [L([10, 10], [90, 90]), L([90, 10], [10, 90])];
/** Upright lines of a grid at the given x and y values. */
const gridLines = (xs, ys) => [...ys.map((y) => L([xs[0], y], [xs.at(-1), y])), ...xs.map((x) => L([x, ys[0]], [x, ys.at(-1)]))];

const SERIES_Q = t('Which figure should come in place of "?"', '"?"-এর জায়গায় কোন ছবি বসবে?');
const ODD_Q = t('Find the odd figure out.', 'বেমানান ছবিটি খুঁজে বের করো।');

module.exports = {
  subject: 'reasoning',
  topic: 'figure_reasoning',
  title: t('Figure Reasoning', 'ছবির যুক্তি'),
  emoji: '🔷',
  intro: t(
    'Here the question is a picture: a row of figures with one missing, a small figure hiding inside a big one, a figure seen in a mirror, or a drawing full of triangles to count. No formula and hardly any reading is needed. What you need is a fixed habit of looking: one part at a time.',
    'এখানে প্রশ্নটাই একটা ছবি: সারিতে একটা ছবি নেই, বড়ো ছবির ভিতরে ছোটো ছবি লুকিয়ে আছে, আয়নায় দেখা ছবি, বা ত্রিভুজে ভরা নকশা গুনতে হবে। কোনো সূত্র লাগে না, পড়তেও হয় খুব কম। লাগে শুধু দেখার একটা অভ্যাস: এক বারে একটা অংশ।',
  ),
  levels: [
    // ─────────────────────────── BASIC (difficulty 1-2) ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('Turning, mirror and water', 'ঘোরানো, আয়না আর জল'),
          body: t(
            'A figure can be **turned** (clockwise is the way the hands of a clock move; anticlockwise is the other way). Turning never changes which part is next to which.\n\nIn a **mirror** at the side, left and right change places. In **water** below, top and bottom change places. A mirror image can usually not be made by turning.\n\nLook at the flag: first as it is, then turned 90° clockwise, then its mirror image, then its water image.' + block({ panels: [FLAG, turn(FLAG, 90), mirror(FLAG), water(FLAG)].map((shapes, i) => ({ shapes, label: String(i + 1) })) }),
            'একটা ছবিকে **ঘোরানো** যায় (ঘড়ির কাঁটা যেদিকে চলে সেটা ঘড়ির কাঁটার দিক, অন্য দিকটা উল্টো দিক)। ঘোরালে কোন অংশের পাশে কোন অংশ, তা বদলায় না।\n\nপাশে রাখা **আয়নায়** বাঁ আর ডান জায়গা বদলায়। নিচের **জলে** ওপর আর নিচ জায়গা বদলায়। আয়নার প্রতিবিম্ব সাধারণত ঘুরিয়ে বানানো যায় না।\n\nপতাকাটা দেখো: প্রথমে আসল, তারপর ঘড়ির কাঁটার দিকে 90° ঘোরানো, তারপর আয়না-প্রতিবিম্ব, তারপর জল-প্রতিবিম্ব।' + block({ panels: [FLAG, turn(FLAG, 90), mirror(FLAG), water(FLAG)].map((shapes, i) => ({ shapes, label: String(i + 1) })) }),
          ),
        },
        {
          heading: t('How a series changes', 'সারি কীভাবে বদলায়'),
          body: t(
            'From one picture to the next, only a few simple things happen:\n\n- the figure **turns** by the same angle;\n- a mark **moves** round the square by the same number of places;\n- one dot or one side is **added**;\n- the **filling** goes round: empty, solid, shaded.\n\nTake one part, find its change from picture 1 to 2, check it from 2 to 3, and throw away every answer that does not follow it.',
            'এক ছবি থেকে পরের ছবিতে সাধারণত কয়েকটা সহজ জিনিসই ঘটে:\n\n- ছবিটা একই কোণে **ঘোরে**;\n- কোনো চিহ্ন বর্গের চারপাশে একই ঘর করে **সরে**;\n- একটা বিন্দু বা একটা বাহু **বাড়ে**;\n- ভিতরের **ভরাট** পালা করে বদলায়: ফাঁকা, ভরাট, ছায়া দেওয়া।\n\nএকটা অংশ ধরো, 1 থেকে 2 নম্বর ছবিতে তার বদল বের করো, 2 থেকে 3-এ মিলিয়ে দেখো, আর যে উত্তরে সেটা নেই তা বাদ দাও।',
          ),
        },
        {
          heading: t('Counting without missing', 'বাদ না দিয়ে গোনা'),
          body: t(
            'Count **by size**. First the smallest pieces, then the shapes made of two pieces, then of three, and last the whole figure. A shape counts only if every one of its sides is really drawn.',
            '**মাপ ধরে** গোনো। আগে সবচেয়ে ছোটো টুকরো, তারপর দুই টুকরো দিয়ে তৈরি আকৃতি, তারপর তিন টুকরো, সবশেষে পুরো ছবি। সব বাহু সত্যিই আঁকা থাকলে তবেই আকৃতিটা ধরবে।',
          ),
        },
      ],
      examples: [
        {
          question: q(SERIES_Q, [FLAG, turn(FLAG, 90), turn(FLAG, 180), ASK], [turn(FLAG, 90), turn(FLAG, 270), mirror(FLAG), turn(FLAG, 180)]),
          given: t('Three pictures of one flag.', 'একই পতাকার তিনটি ছবি।'),
          find: t('The fourth picture.', 'চতুর্থ ছবি।'),
          method: t('Find the turn between two neighbours.', 'পাশাপাশি দুটি ছবির মধ্যে ঘোরাটা বের করো।'),
          steps: [
            t('The flag turns 90° clockwise at every step.', 'প্রতি ধাপে পতাকাটি ঘড়ির কাঁটার দিকে 90° ঘোরে।'),
            t('One more 90° turn after picture 3 gives Figure B.', '3 নম্বর ছবির পরে আরও 90° ঘোরালে ছবি B পাওয়া যায়।'),
          ],
          answer: fig('B'),
          why: t('Four turns of 90° would bring the flag back to the start.', '90° করে চার বার ঘোরালে পতাকা আবার শুরুর জায়গায় ফিরত।'),
        },
        {
          question: q(SERIES_Q, [marks('TL'), marks('TR'), marks('BR'), ASK], [marks('TL'), marks('BL'), marks('TR'), marks('B')]),
          given: t('A dot in a square.', 'একটি বর্গের ভিতরে একটি বিন্দু।'),
          find: t('Where the dot goes next.', 'বিন্দুটি এর পরে কোথায় যাবে।'),
          method: t('Follow the dot corner by corner.', 'কোণ ধরে ধরে বিন্দুটিকে অনুসরণ করো।'),
          steps: [
            t('Top left, top right, bottom right: one corner clockwise each time.', 'ওপরে বাঁ, ওপরে ডান, নিচে ডান: প্রতি বার ঘড়ির কাঁটার দিকে একটি কোণ।'),
            t('The next corner is bottom left: Figure B.', 'পরের কোণ নিচে বাঁ: ছবি B।'),
          ],
          answer: fig('B'),
          why: t('The same step works in all three pictures.', 'তিনটি ছবিতেই একই ধাপ খাটছে।'),
        },
        {
          question: q(SERIES_Q, [dots(1), dots(2), dots(3), ASK], [dots(3), dots(2), dots(5), dots(4)]),
          given: t('1, 2 and 3 dots.', '1, 2 আর 3 টি বিন্দু।'),
          find: t('The next picture.', 'পরের ছবি।'),
          method: t('Count, do not guess by the look.', 'দেখে আন্দাজ নয়, গুনে দেখো।'),
          steps: [
            t('The number of dots rises by 1 each time.', 'প্রতি বার বিন্দু 1 টি করে বাড়ছে।'),
            t('So the next picture has 4 dots: Figure D.', 'তাই পরের ছবিতে 4 টি বিন্দু: ছবি D।'),
          ],
          answer: fig('D'),
          why: t('Only one answer has 4 dots.', 'কেবল একটি উত্তরে 4 টি বিন্দু আছে।'),
        },
        {
          question: q(ODD_Q, [{ shapes: [O(44), O(18)], label: '1' }, { shapes: [TRI(44), TRI(18)], label: '2' }, { shapes: [SQ(34), O(18)], label: '3' }, { shapes: [SQ(42), SQ(14)], label: '4' }].map((p) => p)),
          given: t('Four figures, each with a small shape inside a big one.', 'চারটি ছবি, প্রতিটিতে বড়ো আকৃতির ভিতরে ছোটো আকৃতি।'),
          find: t('The one that does not belong.', 'যেটা দলে পড়ে না।'),
          method: t('Compare the inner shape with the outer one.', 'ভিতরের আকৃতির সঙ্গে বাইরেরটা মেলাও।'),
          steps: [
            t('In figures 1, 2 and 4 the inner and outer shapes are the same.', 'ছবি 1, 2 আর 4-এ ভিতরের আর বাইরের আকৃতি একই।'),
            t('Figure 3 has a circle inside a square.', 'ছবি 3-এ বর্গের ভিতরে আছে বৃত্ত।'),
          ],
          answer: t('Figure 3', 'ছবি 3'),
          why: t('Three figures share one rule and only one breaks it.', 'তিনটি ছবি একটা নিয়ম মানে, কেবল একটি মানে না।'),
        },
        {
          question: q(ODD_Q, [{ shapes: ELL, label: '1' }, { shapes: turn(ELL, 90), label: '2' }, { shapes: turn(mirror(ELL), 180), label: '3' }, { shapes: turn(ELL, 270), label: '4' }]),
          given: t('Four L shapes, turned different ways.', 'চারটি L আকৃতি, নানা দিকে ঘোরানো।'),
          find: t('The one that is different.', 'যেটা আলাদা।'),
          method: t('Turn each one in your head until its long arm stands up.', 'মনে মনে প্রতিটিকে ঘুরিয়ে লম্বা বাহুটা খাড়া করো।'),
          steps: [
            t('In figures 1, 2 and 4 the short arm then points to the right.', 'তখন ছবি 1, 2 আর 4-এ ছোটো বাহুটা ডান দিকে যায়।'),
            t('In figure 3 it points to the left, so it is a mirror image.', 'ছবি 3-এ সেটা বাঁ দিকে যায়, অর্থাৎ এটা আয়না-প্রতিবিম্ব।'),
          ],
          answer: t('Figure 3', 'ছবি 3'),
          why: t('Turning can never change a figure into its mirror image here.', 'এখানে ঘুরিয়ে কখনও আয়না-প্রতিবিম্ব বানানো যায় না।'),
        },
        {
          question: q(t('A mirror stands to the right of this group. Which answer figure shows its mirror image?', 'দলটির ডান পাশে একটি আয়না আছে। কোন উত্তর-ছবিটি এর আয়না-প্রতিবিম্ব?'),
            [[...word('FR4', null, 25), ...MIRROR]], [word('4RF', 'x'), word('4RF'), word('FR4', 'x'), word('FR4', 'y')]),
          given: t('The group F R 4.', 'F R 4 দলটি।'),
          find: t('Its mirror image.', 'এর আয়না-প্রতিবিম্ব।'),
          method: t('Reverse the order and turn every character left to right.', 'ক্রম উল্টে দাও আর প্রতিটি অক্ষর বাঁ-ডানে উল্টাও।'),
          steps: [
            t('The order becomes 4, R, F.', 'ক্রম হয় 4, R, F।'),
            t('Each one also faces the other way: Figure A.', 'প্রতিটি অক্ষর উল্টো দিকে মুখও করে: ছবি A।'),
          ],
          answer: fig('A'),
          why: t('The character nearest to the mirror is seen first in the image, counted from the mirror.', 'আয়নার সবচেয়ে কাছের অক্ষরটি প্রতিবিম্বেও আয়নার সবচেয়ে কাছে থাকে।'),
        },
        {
          question: q(t('Water lies below this figure. Which answer figure shows its water image?', 'ছবিটির নিচে জল আছে। কোন উত্তর-ছবিটি এর জল-প্রতিবিম্ব?'),
            [[...FLAG, ...WATER]], [mirror(FLAG), turn(FLAG, 180), water(FLAG), FLAG]),
          given: t('A flag with its cloth at the top.', 'একটি পতাকা, কাপড়টা ওপরে।'),
          find: t('Its water image.', 'এর জল-প্রতিবিম্ব।'),
          method: t('Top and bottom change places; left and right stay.', 'ওপর-নিচ জায়গা বদলায়; বাঁ-ডান একই থাকে।'),
          steps: [
            t('The cloth must be at the bottom.', 'কাপড়টা নিচে যেতে হবে।'),
            t('It must still point to the right: Figure C.', 'আর মুখটা ডান দিকেই থাকবে: ছবি C।'),
          ],
          answer: fig('C'),
          why: t('Figure B also has the cloth at the bottom, but it points left.', 'ছবি B-তেও কাপড় নিচে, কিন্তু মুখ বাঁ দিকে।'),
        },
        {
          question: q(t('In which answer figure can you find the given figure? It is not turned.', 'কোন উত্তর-ছবিতে দেওয়া ছবিটি খুঁজে পাবে? ঘোরানো যাবে না।'),
            [[L([30, 30], [30, 70], [70, 70], [30, 30])]], [
              [L([10, 10], [10, 90], [90, 90]), L([10, 50], [50, 50])],
              [L([30, 30], [70, 70], [70, 30], [30, 30]), L([10, 30], [30, 30])],
              [L([10, 30], [90, 30]), L([30, 10], [30, 70], [70, 70], [30, 30]), L([70, 70], [90, 90])],
              [L([30, 70], [70, 30], [70, 70], [30, 70]), L([70, 30], [90, 10])],
            ]),
          given: t('A small triangle with a slanting side.', 'একটি তেরছা বাহুওয়ালা ছোটো ত্রিভুজ।'),
          find: t('The figure that hides it.', 'যে ছবিতে সেটা লুকিয়ে আছে।'),
          method: t('Look for the slanting side first.', 'আগে তেরছা বাহুটা খোঁজো।'),
          steps: [
            t('The slanting side runs from top left to bottom right.', 'তেরছা বাহুটা ওপরে বাঁ থেকে নিচে ডানে যায়।'),
            t('Only Figure C also has the upright side on the left and the flat side at the bottom.', 'কেবল ছবি C-তেই বাঁ দিকে খাড়া বাহু আর নিচে শোয়ানো বাহুও আছে।'),
          ],
          answer: fig('C'),
          why: t('Figures B and D hold turned triangles, which do not count.', 'ছবি B আর D-তে ঘোরানো ত্রিভুজ আছে, সেগুলি চলবে না।'),
        },
        {
          question: q(t('How many triangles are there in this figure?', 'এই ছবিতে মোট কটি ত্রিভুজ আছে?'), [[...SQUARE_LINES, ...DIAGONALS]]),
          given: t('A square with both diagonals.', 'দুটি কর্ণ সহ একটি বর্গ।'),
          find: t('All the triangles.', 'সব ত্রিভুজ।'),
          method: t('Count small ones, then double ones.', 'আগে ছোটো, তারপর দুই টুকরোর।'),
          steps: [
            t('There are 4 small triangles.', 'ছোটো ত্রিভুজ 4 টি।'),
            t('Two neighbouring pieces make a half of the square: 4 more. Total 8.', 'পাশাপাশি দুই টুকরো জুড়লে বর্গের অর্ধেক হয়: আরও 4 টি। মোট 8।'),
          ],
          answer: t('8', '8 টি'),
          why: t('Each diagonal cuts the square into 2 halves, so there are 4 big ones.', 'প্রতিটি কর্ণ বর্গকে 2 ভাগ করে, তাই বড়ো ত্রিভুজ 4 টি।'),
        },
        {
          question: q(t('How many rectangles are there in this figure? (A square is also a rectangle.)', 'এই ছবিতে মোট কটি আয়তক্ষেত্র আছে? (বর্গক্ষেত্রও আয়তক্ষেত্র।)'), [gridLines([8, 36, 64, 92], [30, 70])]),
          given: t('A strip of 3 boxes.', '3 টি ঘরের একটি ফালি।'),
          find: t('All the rectangles.', 'সব আয়তক্ষেত্র।'),
          method: t('Count by the number of boxes used.', 'কটা ঘর নিয়ে তৈরি, সেই হিসাবে গোনো।'),
          steps: [
            t('One box: 3. Two boxes side by side: 2. All three: 1.', 'এক ঘরের: 3। পাশাপাশি দুই ঘরের: 2। তিন ঘরের: 1।'),
            t('Total = 3 + 2 + 1 = 6.', 'মোট = 3 + 2 + 1 = 6।'),
          ],
          answer: t('6', '6 টি'),
          why: t('For a strip of n boxes the count is 1 + 2 + ... + n.', 'n ঘরের ফালিতে সংখ্যা হয় 1 + 2 + ... + n।'),
        },
      ],
    },
    // ─────────────────────────── INTERMEDIATE (difficulty 3) ───────────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Two changes at once', 'একসঙ্গে দুটি বদল'),
          body: t(
            'Many figures change in two ways together, for example they **turn** and also change their **filling**. Do not look at the whole picture. Check the turn first and cross out the answers with a wrong turn. Then check the filling among what is left.',
            'অনেক ছবিতে দুটো বদল একসঙ্গে হয়, যেমন ছবি **ঘোরে** আবার **ভরাটও** বদলায়। পুরো ছবি একবারে দেখো না। আগে ঘোরাটা দেখো আর ভুল ঘোরার উত্তরগুলো কেটে দাও। তারপর বাকিগুলোর মধ্যে ভরাট মেলাও।',
          ),
        },
        {
          heading: t('Analogy: the same change again', 'সাদৃশ্য: একই বদল আবার'),
          body: t(
            'In **P : Q :: R : ?** first say in words what happened from P to Q: turned by 90°, mirrored, filled, the inner and outer shapes exchanged, one side added. Then do exactly that to R. Do not compare P with R; they need not look alike at all.',
            '**P : Q :: R : ?**-এ আগে মুখে বলো P থেকে Q-তে কী হল: 90° ঘুরল, আয়নার মতো উল্টাল, ভরাট হল, ভিতর-বাইরের আকৃতি বদলাল, নাকি একটা বাহু বাড়ল। তারপর R-এর সঙ্গে ঠিক তাই করো। P আর R মেলাতে যেয়ো না; ওদের এক রকম দেখতে হওয়ার দরকার নেই।',
          ),
        },
      ],
      examples: [
        {
          question: q(SERIES_Q, [flag(0), turn(flag(1), 90), turn(flag(2), 180), ASK], [turn(flag(1), 270), turn(flag(0), 270), turn(flag(0), 90), turn(flag(2), 270)]),
          steps: [
            t('The flag turns 90° clockwise each time, so the next one is at 270°.', 'পতাকাটি প্রতি বার ঘড়ির কাঁটার দিকে 90° ঘোরে, তাই পরেরটা 270°-তে।'),
            t('The filling goes empty, solid, shaded, so next it is empty again: Figure B.', 'ভরাট বদলাচ্ছে ফাঁকা, ভরাট, ছায়া দেওয়া, তাই এর পরে আবার ফাঁকা: ছবি B।'),
          ],
          answer: fig('B'),
        },
        {
          question: q(t('P : Q :: R : ? Choose the figure for the empty square.', 'P : Q :: R : ? ফাঁকা ঘরের জন্য সঠিক ছবিটি বেছে নাও।'),
            [{ shapes: [O(44), TRI(18, 1)], label: 'P' }, { shapes: [TRI(44), O(18, 1)], label: 'Q' }, { shapes: [SQ(42), TRI(18, 1)], label: 'R' }, { ask: true, label: 'S' }],
            [[SQ(42), TRI(18, 1)], [TRI(44), TRI(18, 1)], [SQ(42), SQ(14, 1)], [TRI(44), SQ(14, 1)]]),
          steps: [
            t('From P to Q the inner and outer shapes exchange places.', 'P থেকে Q-তে ভিতর আর বাইরের আকৃতি জায়গা বদল করেছে।'),
            t('R is a triangle inside a square, so we need a square inside a triangle: Figure D.', 'R হল বর্গের ভিতরে ত্রিভুজ, তাই চাই ত্রিভুজের ভিতরে বর্গ: ছবি D।'),
          ],
          answer: fig('D'),
        },
        {
          question: q(t('How many squares are there in this figure?', 'এই ছবিতে মোট কটি বর্গক্ষেত্র আছে?'), [gridLines([14, 38, 62, 86], [14, 38, 62, 86])]),
          steps: [
            t('Small squares: 3 × 3 = 9. Squares made of 2 × 2 boxes: 4. The whole: 1.', 'ছোটো বর্গ: 3 × 3 = 9। 2 × 2 ঘর নিয়ে বর্গ: 4। পুরোটা: 1।'),
            t('Total = 9 + 4 + 1 = 14.', 'মোট = 9 + 4 + 1 = 14।'),
          ],
          answer: t('14', '14 টি'),
        },
      ],
    },
    // ─────────────────────────── ADVANCED (difficulty 4-5) ───────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Growing steps and two movers', 'বাড়তে থাকা ধাপ আর দুটি চলমান চিহ্ন'),
          body: t(
            'In harder series the step itself grows: a turn of 45°, then 90°, then 135°, so the next is 180°. When two marks move, each has its **own** speed and its own direction. Write the places of one mark, then of the other. Number the places round the square 1 to 8, starting at the top left corner and going clockwise: the corners get 1, 3, 5, 7.',
            'কঠিন সারিতে ধাপটাই বাড়তে থাকে: প্রথমে 45°, তারপর 90°, তারপর 135° ঘোরা, তাই পরেরটা 180°। দুটি চিহ্ন চললে প্রত্যেকের **নিজের** গতি আর নিজের দিক থাকে। আগে একটার জায়গাগুলো লেখো, তারপর অন্যটার। বর্গের চারপাশের জায়গাগুলোকে ওপরের বাঁ কোণ থেকে ঘড়ির কাঁটার দিকে 1 থেকে 8 নম্বর দাও: কোণগুলো পায় 1, 3, 5, 7।',
          ),
        },
        {
          heading: t('Counting in big drawings', 'বড়ো নকশায় গোনা'),
          body: t(
            'For a triangle with lines from the top corner to the base, choose any 2 of the lines that start at the top (the two slanting sides included): each pair makes one triangle with the base. With 2 inner lines there are 4 lines in all, giving 3 + 2 + 1 = 6 triangles. Every extra line parallel to the base gives the same number once more.',
            'ওপরের কোণ থেকে ভূমিতে রেখা টানা ত্রিভুজে, ওপর থেকে বেরোনো রেখাগুলোর (দুই তেরছা বাহু সমেত) যে কোনো 2 টি বেছে নাও: প্রতিটি জোড়া ভূমির সঙ্গে একটি ত্রিভুজ বানায়। ভিতরে 2 টি রেখা থাকলে মোট রেখা 4 টি, ত্রিভুজ হয় 3 + 2 + 1 = 6। ভূমির সমান্তরাল প্রতিটি বাড়তি রেখা আরও ততগুলি ত্রিভুজ দেয়।',
          ),
        },
      ],
      examples: [
        {
          question: q(SERIES_Q, [FLAG, turn(FLAG, 45), turn(FLAG, 135), turn(FLAG, 270), ASK], [turn(FLAG, 45), turn(FLAG, 90), turn(FLAG, 315), turn(FLAG, 180)]),
          steps: [
            t('The turns are 45°, 90° and 135°, so the next turn is 180°.', 'ঘোরাগুলি 45°, 90° আর 135°, তাই পরের ঘোরা 180°।'),
            t('Turning picture 4 by 180° gives Figure B.', '4 নম্বর ছবিকে 180° ঘোরালে ছবি B পাওয়া যায়।'),
          ],
          answer: fig('B'),
        },
        {
          question: q(SERIES_Q, [marks('TL', 'BR'), marks('T', 'BL'), marks('TR', 'TL'), ASK], [marks('R', 'T'), marks('R', 'TR'), marks('BR', 'TR'), marks('BR', 'T')]),
          steps: [
            t('The dot moves 1 place clockwise each time, so next it is at the middle of the right side.', 'বিন্দুটি প্রতি বার ঘড়ির কাঁটার দিকে 1 ঘর সরে, তাই এবার ডান বাহুর মাঝখানে।'),
            t('The square moves 2 places clockwise each time, so next it is at the top right corner: Figure B.', 'বর্গটি প্রতি বার ঘড়ির কাঁটার দিকে 2 ঘর সরে, তাই এবার ওপরের ডান কোণে: ছবি B।'),
          ],
          answer: fig('B'),
        },
        {
          question: q(t('How many triangles are there in this figure?', 'এই ছবিতে মোট কটি ত্রিভুজ আছে?'), [[
            L([50, 8], [8, 88]), L([50, 8], [36, 88]), L([50, 8], [64, 88]), L([50, 8], [92, 88]), L([8, 88], [92, 88]), L([29, 48], [71, 48]),
          ]]),
          steps: [
            t('Four lines start at the top, giving 3 + 2 + 1 = 6 triangles with the base.', 'ওপর থেকে 4 টি রেখা বেরিয়েছে, ভূমির সঙ্গে ত্রিভুজ হয় 3 + 2 + 1 = 6 টি।'),
            t('The line parallel to the base gives 6 more. Total = 12.', 'ভূমির সমান্তরাল রেখাটি আরও 6 টি দেয়। মোট = 12।'),
          ],
          answer: t('12', '12 টি'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('A plan for any picture question', 'যে কোনো ছবির প্রশ্নের কৌশল'),
    sections: [
      { heading: t('1. Name the parts', '১. অংশগুলোর নাম দাও'), body: t('Before looking at the answers, say what the picture is made of: a flag, a dot, a small square, the filling.', 'উত্তর দেখার আগে বলো ছবিতে কী কী আছে: একটা পতাকা, একটা বিন্দু, একটা ছোটো বর্গ, ভরাট।') },
      { heading: t('2. One part at a time', '২. এক বারে একটা অংশ'), body: t('Find the rule for one part and remove the answers that break it. Often two answers go at once.', 'একটা অংশের নিয়ম বের করো আর যে উত্তরে সেটা ভাঙে তা বাদ দাও। অনেক সময় একসঙ্গে দুটো উত্তর বাদ যায়।') },
      { heading: t('3. Mirror: check one end', '৩. আয়না: এক প্রান্ত দেখো'), body: t('For letters in a mirror, the first character of the answer must be the last one of the question, turned over. For water, the order never changes.', 'আয়নায় অক্ষরের প্রশ্নে উত্তরের প্রথম অক্ষর হবে প্রশ্নের শেষ অক্ষর, উল্টানো অবস্থায়। জলে ক্রম কখনও বদলায় না।') },
      { heading: t('4. Hidden figure: rarest line first', '৪. লুকানো ছবি: আলাদা রেখা আগে'), body: t('Pick the slanting or unusual line of the small figure, find it in an answer figure, and then check the lines joined to it.', 'ছোটো ছবির তেরছা বা আলাদা রেখাটা ধরো, উত্তর-ছবিতে সেটা খোঁজো, তারপর তার সঙ্গে জোড়া রেখাগুলো মেলাও।') },
      { heading: t('5. Counting: keep a tally', '৫. গোনা: লিখে রাখো'), body: t('Write one number for each size on the rough sheet and add them at the end. Do not count in one go.', 'প্রতিটি মাপের জন্য রাফ খাতায় একটা করে সংখ্যা লেখো, শেষে যোগ করো। একটানা গুনে যেয়ো না।') },
    ],
  },
  practice: {
    question: q(t('How many rectangles are there in this figure? (A square is also a rectangle.)', 'এই ছবিতে মোট কটি আয়তক্ষেত্র আছে? (বর্গক্ষেত্রও আয়তক্ষেত্র।)'), [gridLines([8, 36, 64, 92], [22, 50, 78])]),
    steps: [
      t('Upright lines: 4, giving 3 + 2 + 1 = 6 choices of left and right sides.', 'খাড়া রেখা 4 টি, বাঁ ও ডান বাহু বাছা যায় 3 + 2 + 1 = 6 ভাবে।'),
      t('Flat lines: 3, giving 2 + 1 = 3 choices of top and bottom. Total = 6 × 3 = 18.', 'শোয়ানো রেখা 3 টি, ওপর ও নিচের বাহু বাছা যায় 2 + 1 = 3 ভাবে। মোট = 6 × 3 = 18।'),
    ],
    answer: t('18', '18 টি'),
  },
  rules: [
    { label: t('Mirror at the side', 'পাশে আয়না'), explain: t('Left and right change places; A H I M O T U V W X Y and 8, 0 look the same.', 'বাঁ-ডান বদলায়; A H I M O T U V W X Y আর 8, 0 একই দেখায়।') },
    { label: t('Water below', 'নিচে জল'), explain: t('Top and bottom change places; B C D E H I K O X and 3, 8, 0 look the same.', 'ওপর-নিচ বদলায়; B C D E H I K O X আর 3, 8, 0 একই দেখায়।') },
    { label: t('Rectangles in a full grid', 'পুরো ছকে আয়তক্ষেত্র'), explain: t('(ways to choose 2 upright lines) × (ways to choose 2 flat lines).', '(2 টি খাড়া রেখা বাছার উপায়) × (2 টি শোয়ানো রেখা বাছার উপায়)।') },
    { label: t('Squares in an n × n grid', 'n × n ছকে বর্গক্ষেত্র'), explain: t('1 × 1 + 2 × 2 + ... + n × n: 5 for n = 2, 14 for n = 3.', '1 × 1 + 2 × 2 + ... + n × n: n = 2 হলে 5, n = 3 হলে 14।') },
    { label: t('Turning', 'ঘোরানো'), explain: t('Four turns of 90° or eight turns of 45° bring a figure back.', '90° করে চার বার বা 45° করে আট বার ঘোরালে ছবি আগের জায়গায় ফেরে।') },
  ],
  tips: [
    t('A mirror image is not a turned picture: check which side each part is on.', 'আয়না-প্রতিবিম্ব আর ঘোরানো ছবি এক নয়: কোন অংশ কোন পাশে আছে দেখো।'),
    t('In a hidden-figure question a turned copy of the small figure does not count.', 'লুকানো ছবির প্রশ্নে ছোটো ছবিটা ঘোরানো অবস্থায় থাকলে তা ধরা হবে না।'),
    t('While counting, never forget the largest shape, the one round the whole drawing.', 'গোনার সময় সবচেয়ে বড়ো আকৃতিটা, অর্থাৎ পুরো নকশার বাইরেরটা, ভুলো না।'),
    t('If two answers look almost alike, the right one is often one of them: compare them part by part.', 'দুটো উত্তর প্রায় এক রকম হলে ঠিক উত্তরটা অনেক সময় ওই দুটোর একটা: অংশ ধরে ধরে মেলাও।'),
  ],
};
