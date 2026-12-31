'use strict';

// Question patterns for Figure Reasoning. Keys match the `pattern` field set by
// scripts/generators/supplement/reasoning_figure_reasoning.js.
const t = (en, bn) => ({ en, bn });

const L = (...pts) => ({ k: 'l', pts });
const P = (pts, f = 0) => ({ k: 'p', pts, f });
const C = (x, y, r, f = 0) => ({ k: 'c', x, y, r, f });
/** A question with its picture after the sentence, the same in both languages. */
const q = (text, panels, options) => {
  const d = { panels: panels.map((p) => (Array.isArray(p) ? { shapes: p } : p)), ...(options && { options: options.map((shapes) => ({ shapes })) }) };
  const block = '\n```figure\n' + JSON.stringify(d) + '\n```';
  return t(text.en + block, text.bn + block);
};
const ASK = { ask: true };
const LETTERS = [t('Figure A', 'ছবি A'), t('Figure B', 'ছবি B'), t('Figure C', 'ছবি C'), t('Figure D', 'ছবি D')];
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

const HOOK = [L([32, 38], [32, 22], [64, 22], [64, 80]), C(32, 47, 8)];
const BOOT = [P([[36, 20], [54, 20], [54, 58], [78, 68], [78, 80], [36, 80]])];
const FLAG = [L([40, 80], [40, 20]), P([[40, 20], [72, 32], [40, 44]], 1)];
const SQ = (r, f = 0) => P([[50 - r, 50 - r], [50 + r, 50 - r], [50 + r, 50 + r], [50 - r, 50 + r]], f);
const PENTA = P([[50, 8], [90, 37], [75, 84], [25, 84], [10, 37]]);
const HEXA = P([[50, 8], [86.4, 29], [86.4, 71], [50, 92], [13.6, 71], [13.6, 29]]);
const TRIANGLE = P([[50, 6], [88.1, 72], [11.9, 72]]);
const dots = (n) => [[[50, 56]], [[44, 56], [56, 56]], [[38, 56], [50, 56], [62, 56]], [[44, 50], [56, 50], [44, 62], [56, 62]], [[38, 50], [50, 50], [62, 50], [44, 62], [56, 62]]][n - 1].map(([x, y]) => C(x, y, 4, 1));
const label = (list) => list.map((shapes, i) => ({ shapes, label: String(i + 1) }));
const pqr = (P1, Q1, R1) => [{ shapes: P1, label: 'P' }, { shapes: Q1, label: 'Q' }, { shapes: R1, label: 'R' }, { ask: true, label: 'S' }];
const word = (letters, flips, size = 28) => letters.split('').map((s, i) => ({ k: 't', x: 50 + (i - (letters.length - 1) / 2) * 22, y: 50, s, z: size, ...(flips && flips[i] !== '-' && { flip: flips[i] }) }));
const MIRROR = [L([95, 6], [95, 94]), ...[14, 30, 46, 62, 78].map((y) => L([95, y], [100, y - 5]))];
const WATER = [L([2, 93], [14, 98], [26, 93], [38, 98], [50, 93], [62, 98], [74, 93], [86, 98], [98, 93])];
const SQUARE_LINES = [L([10, 10], [90, 10]), L([90, 10], [90, 90]), L([90, 90], [10, 90]), L([10, 90], [10, 10])];

const SERIES_Q = t('Which figure should come in place of "?"', '"?"-এর জায়গায় কোন ছবি বসবে?');
const HIDDEN_Q = t('In which answer figure can you find the given figure? It is not turned.', 'কোন উত্তর-ছবিতে দেওয়া ছবিটি খুঁজে পাবে? ঘোরানো যাবে না।');
const ANALOGY_Q = t('P : Q :: R : ? Choose the figure for the empty square.', 'P : Q :: R : ? ফাঁকা ঘরের জন্য সঠিক ছবিটি বেছে নাও।');
const ODD_Q = t('Find the odd figure out.', 'বেমানান ছবিটি খুঁজে বের করো।');
const MIRROR_Q = t('A mirror stands to the right of this group. Which answer figure shows its mirror image?', 'দলটির ডান পাশে একটি আয়না আছে। কোন উত্তর-ছবিটি এর আয়না-প্রতিবিম্ব?');
const WATER_Q = t('Water lies below this figure. Which answer figure shows its water image?', 'ছবিটির নিচে জল আছে। কোন উত্তর-ছবিটি এর জল-প্রতিবিম্ব?');
const TRI_Q = t('How many triangles are there in this figure?', 'এই ছবিতে মোট কটি ত্রিভুজ আছে?');

const Z = [L([30, 30], [50, 30], [30, 50], [50, 50])];
const ARROW = [L([30, 50], [70, 50]), L([50, 30], [70, 50], [50, 70])];

module.exports = {
  subject: 'reasoning',
  topic: 'figure_reasoning',
  patterns: [
    {
      key: 'figure_series',
      emoji: '🔁',
      name: t('Figure series: what comes next', 'ছবির সারি: এর পরে কী'),
      spot: t('A row of 3 or 4 pictures and then "?". One thing, or two or three things, change by a fixed rule.', 'পরপর 3 বা 4 টি ছবি, তারপর "?"। একটা, দুটো বা তিনটে জিনিস নির্দিষ্ট নিয়মে বদলায়।'),
      method: [
        t('Pick one part: the turn, a moving mark, the number of dots or sides, or the filling.', 'একটা অংশ ধরো: ঘোরা, চলমান চিহ্ন, বিন্দু বা বাহুর সংখ্যা, নাকি ভরাট।'),
        t('Find its change between neighbours and check it along the whole row.', 'পাশাপাশি ছবিতে তার বদল বের করো আর পুরো সারিতে মিলিয়ে দেখো।'),
        t('Remove the answers that break it, then take the next part.', 'যে উত্তরে সেটা ভাঙে তা বাদ দাও, তারপর পরের অংশ ধরো।'),
      ],
      example: {
        question: q(SERIES_Q, [HOOK, turn(HOOK, 90), turn(HOOK, 180), ASK], [turn(HOOK, 270), turn(HOOK, 90), mirror(HOOK), HOOK]),
        steps: [
          t('The hook turns 90° clockwise at every step.', 'প্রতি ধাপে হুকটি ঘড়ির কাঁটার দিকে 90° ঘোরে।'),
          t('One more turn after the third picture gives Figure A.', 'তৃতীয় ছবির পরে আরও এক বার ঘোরালে ছবি A পাওয়া যায়।'),
        ],
        answer: LETTERS[0],
      },
      tryIt: {
        question: q(SERIES_Q, [[PENTA, ...dots(1)], [PENTA, ...dots(2)], [PENTA, ...dots(3)], ASK], [[PENTA, ...dots(3)], [PENTA, ...dots(5)], [PENTA, ...dots(4)], [PENTA, ...dots(2)]]),
        options: LETTERS,
        correct: 2,
        explanation: [
          t('The dots go 1, 2, 3: one more each time.', 'বিন্দু 1, 2, 3: প্রতি বার 1 টা করে বাড়ছে।'),
          t('So the next picture has 4 dots, which is Figure C.', 'তাই পরের ছবিতে 4 টি বিন্দু, অর্থাৎ ছবি C।'),
        ],
      },
      trap: t('Do not repeat the last picture: the change has to happen once more.', 'শেষ ছবিটাই আবার বেছে নিও না: বদলটা আরও একবার হবে।'),
      difficulty: 'beginner',
    },
    {
      key: 'embedded_figure',
      emoji: '🔍',
      name: t('Hidden (embedded) figure', 'লুকানো ছবি (নিহিত আকৃতি)'),
      spot: t('A small figure is given, and you must find the larger figure that contains it, without turning.', 'একটা ছোটো ছবি দেওয়া থাকে; না ঘুরিয়ে কোন বড়ো ছবির ভিতরে সেটা আছে তা বের করতে হয়।'),
      method: [
        t('Notice the slanting or unusual line in the small figure.', 'ছোটো ছবির তেরছা বা আলাদা রেখাটা চিনে রাখো।'),
        t('Find that line in each answer figure.', 'প্রতিটি উত্তর-ছবিতে সেই রেখা খোঁজো।'),
        t('Follow the other lines from it; one missing line rules the figure out.', 'সেখান থেকে বাকি রেখাগুলো মেলাও; একটা রেখা না পেলেই ছবিটা বাদ।'),
      ],
      example: {
        question: q(HIDDEN_Q, [Z], [
          [L([50, 50], [90, 50]), L([70, 50], [70, 90]), L([10, 10], [90, 90]), L([30, 10], [50, 10])],
          [L([30, 30], [50, 30], [30, 50]), L([10, 50], [30, 50]), L([50, 30], [50, 90]), L([30, 50], [30, 90])],
          [L([10, 30], [50, 30], [30, 50], [70, 50]), L([10, 10], [10, 90]), L([50, 30], [90, 70])],
          [L([30, 30], [50, 50], [30, 50]), L([30, 30], [10, 30]), L([50, 50], [90, 10])],
        ]),
        steps: [
          t('The small figure is a Z: a top line, a slanting line and a bottom line.', 'ছোটো ছবিটা Z আকৃতির: ওপরের রেখা, তেরছা রেখা আর নিচের রেখা।'),
          t('Only Figure C has all three together.', 'কেবল ছবি C-তেই তিনটে একসঙ্গে আছে।'),
        ],
        answer: LETTERS[2],
      },
      tryIt: {
        question: q(HIDDEN_Q, [ARROW], [
          [L([30, 50], [70, 50]), L([50, 30], [70, 50]), L([30, 30], [30, 70]), L([50, 70], [90, 70])],
          [L([10, 50], [90, 50]), L([50, 30], [70, 50], [50, 70]), L([50, 10], [50, 30])],
          [L([30, 50], [70, 50]), L([50, 30], [30, 50], [50, 70]), L([70, 30], [70, 70])],
          [L([50, 30], [70, 50], [50, 70]), L([30, 30], [50, 30]), L([30, 70], [50, 70])],
        ]),
        options: LETTERS,
        correct: 1,
        explanation: [
          t('We need the flat line with both slanting lines meeting at its right end.', 'চাই শোয়ানো রেখা, যার ডান মাথায় দুটো তেরছা রেখাই মিলেছে।'),
          t('Figure A lacks one slanting line, C points the other way, D lacks the flat line. So it is Figure B.', 'ছবি A-তে একটা তেরছা রেখা নেই, C উল্টো দিকে, D-তে শোয়ানো রেখা নেই। তাই ছবি B।'),
        ],
      },
      trap: t('A figure that is turned or flipped does not count.', 'ঘোরানো বা উল্টানো ছবি ধরা হবে না।'),
      difficulty: 'intermediate',
    },
    {
      key: 'figure_analogy',
      emoji: '🔗',
      name: t('Figure analogy: P : Q :: R : ?', 'ছবির সাদৃশ্য: P : Q :: R : ?'),
      spot: t('P changes into Q; you must change R in the same way.', 'P বদলে Q হয়েছে; R-কে ঠিক একইভাবে বদলাতে হবে।'),
      method: [
        t('Say the change from P to Q in words.', 'P থেকে Q-এর বদলটা মুখে বলো।'),
        t('Apply the same change to R.', 'R-এর সঙ্গে সেই বদলটাই করো।'),
        t('Check turning, mirror, filling, inner and outer shapes, and counts.', 'ঘোরা, আয়না, ভরাট, ভিতর-বাইরের আকৃতি আর সংখ্যা মিলিয়ে দেখো।'),
      ],
      example: {
        question: q(ANALOGY_Q, pqr(FLAG, turn(FLAG, 180), BOOT), [BOOT, mirror(BOOT), turn(BOOT, 180), turn(BOOT, 90)]),
        steps: [
          t('From P to Q the flag turns 180°.', 'P থেকে Q-তে পতাকাটি 180° ঘুরেছে।'),
          t('Turning R by 180° gives Figure C.', 'R-কে 180° ঘোরালে ছবি C পাওয়া যায়।'),
        ],
        answer: LETTERS[2],
      },
      tryIt: {
        question: q(ANALOGY_Q, pqr([SQ(42), ...dots(2)], [PENTA, ...dots(3)], [PENTA, ...dots(3)]), [[HEXA, ...dots(3)], [PENTA, ...dots(4)], [SQ(42), ...dots(4)], [HEXA, ...dots(4)]]),
        options: LETTERS,
        correct: 3,
        explanation: [
          t('From P to Q there is one side more and one dot more.', 'P থেকে Q-তে একটা বাহু আর একটা বিন্দু বেড়েছে।'),
          t('R has 5 sides and 3 dots, so we need 6 sides and 4 dots: Figure D.', 'R-এ 5 টি বাহু ও 3 টি বিন্দু, তাই চাই 6 টি বাহু ও 4 টি বিন্দু: ছবি D।'),
        ],
      },
      trap: t('Look for the change from P to Q, not for a likeness between P and R.', 'P থেকে Q-এর বদলটা খোঁজো, P আর R-এর মিল নয়।'),
      difficulty: 'intermediate',
    },
    {
      key: 'odd_figure',
      emoji: '🧩',
      name: t('Odd figure out', 'বেমানান ছবি'),
      spot: t('Four numbered figures: three follow one rule and one does not.', 'নম্বর দেওয়া চারটি ছবি: তিনটে একটা নিয়ম মানে, একটা মানে না।'),
      method: [
        t('See whether three figures are one figure turned; a mirror image is then the odd one.', 'দেখো তিনটে কি একই ছবির ঘোরানো রূপ; তাহলে আয়না-প্রতিবিম্বটাই বেমানান।'),
        t('Otherwise compare inner and outer shapes.', 'না হলে ভিতর আর বাইরের আকৃতি মেলাও।'),
        t('Otherwise count sides and dots.', 'তাও না হলে বাহু আর বিন্দু গোনো।'),
      ],
      example: {
        question: q(ODD_Q, label([HOOK, turn(mirror(HOOK), 90), turn(HOOK, 90), turn(HOOK, 180)])),
        steps: [
          t('Figures 1, 3 and 4 are the same hook turned.', 'ছবি 1, 3 আর 4 একই হুকের ঘোরানো রূপ।'),
          t('Figure 2 has the ring on the wrong side: it is a mirror image.', 'ছবি 2-এ আংটাটা ভুল পাশে: এটা আয়না-প্রতিবিম্ব।'),
        ],
        answer: t('Figure 2', 'ছবি 2'),
      },
      tryIt: {
        question: q(ODD_Q, label([[TRIANGLE, ...dots(3)], [SQ(42), ...dots(4)], [PENTA, ...dots(5)], [HEXA, ...dots(4)]])),
        options: [t('Figure 1', 'ছবি 1'), t('Figure 2', 'ছবি 2'), t('Figure 3', 'ছবি 3'), t('Figure 4', 'ছবি 4')],
        correct: 3,
        explanation: [
          t('In figures 1, 2 and 3 the number of dots equals the number of sides.', 'ছবি 1, 2 আর 3-এ বিন্দুর সংখ্যা বাহুর সংখ্যার সমান।'),
          t('Figure 4 has 6 sides but only 4 dots.', 'ছবি 4-এ 6 টি বাহু, কিন্তু বিন্দু 4 টি।'),
        ],
      },
      trap: t('A figure is not odd just because it is turned differently.', 'শুধু অন্য দিকে ঘোরানো বলে কোনো ছবি বেমানান হয় না।'),
      difficulty: 'intermediate',
    },
    {
      key: 'mirror_water',
      emoji: '🪞',
      name: t('Mirror image and water image', 'আয়না-প্রতিবিম্ব আর জল-প্রতিবিম্ব'),
      spot: t('The question says "mirror" or "water"; the object is a shape or a group of letters and numbers.', 'প্রশ্নে "আয়না" বা "জল" কথা থাকে; জিনিসটা কোনো আকৃতি বা অক্ষর-সংখ্যার দল।'),
      method: [
        t('Mirror at the side: left and right change places, so the order of letters reverses.', 'পাশে আয়না: বাঁ-ডান বদলায়, তাই অক্ষরের ক্রম উল্টে যায়।'),
        t('Water below: top and bottom change places, the order stays.', 'নিচে জল: ওপর-নিচ বদলায়, ক্রম একই থাকে।'),
        t('Check that every single character is turned over correctly.', 'প্রতিটি অক্ষর ঠিকমতো উল্টেছে কি না দেখো।'),
      ],
      example: {
        question: q(MIRROR_Q, [[...word('KP7', null, 25), ...MIRROR]], [word('KP7', 'xxx'), word('7PK', '---'), word('7PK', 'xxx'), word('KP7', 'yyy')]),
        steps: [
          t('The order becomes 7, P, K.', 'ক্রম হয় 7, P, K।'),
          t('Every character also faces the other way: Figure C.', 'প্রতিটি অক্ষর উল্টো দিকে মুখও করে: ছবি C।'),
        ],
        answer: LETTERS[2],
      },
      tryIt: {
        question: q(WATER_Q, [[...BOOT, ...WATER]], [mirror(BOOT), water(BOOT), turn(BOOT, 180), BOOT]),
        options: LETTERS,
        correct: 1,
        explanation: [
          t('In water the foot of the boot goes to the top.', 'জলে জুতোর পায়ের পাতা ওপরে চলে যায়।'),
          t('It still points to the right, so it is Figure B.', 'মুখ ডান দিকেই থাকে, তাই ছবি B।'),
        ],
      },
      shortcut: t('For a side mirror, look at the first character of each answer.', 'পাশের আয়নায় প্রতিটি উত্তরের প্রথম অক্ষরটা দেখো।'),
      difficulty: 'beginner',
    },
    {
      key: 'figure_counting',
      emoji: '🔢',
      name: t('Counting triangles, squares and rectangles', 'ত্রিভুজ, বর্গ আর আয়তক্ষেত্র গোনা'),
      spot: t('One drawing and the question "how many".', 'একটা নকশা আর প্রশ্ন "কটি"।'),
      method: [
        t('Count the smallest shapes first.', 'আগে সবচেয়ে ছোটো আকৃতিগুলো গোনো।'),
        t('Then the shapes made of 2, 3, 4 ... pieces.', 'তারপর 2, 3, 4 ... টুকরো দিয়ে তৈরি আকৃতি।'),
        t('Add all, and do not leave out the whole figure.', 'সব যোগ করো, পুরো ছবিটা বাদ দিও না।'),
      ],
      example: {
        question: q(TRI_Q, [[...SQUARE_LINES, L([10, 10], [90, 90]), L([90, 10], [10, 90]), L([50, 10], [50, 90]), L([10, 50], [90, 50])]]),
        steps: [
          t('Small triangles: 8.', 'ছোটো ত্রিভুজ: 8।'),
          t('Made of 2 pieces: 4. Made of 4 pieces (half of the square): 4.', '2 টুকরোর: 4। 4 টুকরোর (বর্গের অর্ধেক): 4।'),
          t('Total = 8 + 4 + 4 = 16.', 'মোট = 8 + 4 + 4 = 16।'),
        ],
        answer: t('16', '16 টি'),
      },
      tryIt: {
        question: q(TRI_Q, [[L([50, 8], [8, 86]), L([8, 86], [92, 86]), L([92, 86], [50, 8]), L([29, 47], [71, 47]), L([29, 47], [50, 86]), L([71, 47], [50, 86])]]),
        options: [t('4', '4'), t('5', '5'), t('6', '6'), t('8', '8')],
        correct: 1,
        explanation: [
          t('There are 4 small triangles.', 'ছোটো ত্রিভুজ 4 টি।'),
          t('The whole triangle is 1 more: 5.', 'পুরো বড়ো ত্রিভুজ আরও 1 টি: মোট 5।'),
        ],
      },
      trap: t('The most common mistake is to stop after the small pieces.', 'সবচেয়ে বেশি যে ভুল হয়: ছোটো টুকরো গুনেই থেমে যাওয়া।'),
      difficulty: 'intermediate',
    },
  ],
};
