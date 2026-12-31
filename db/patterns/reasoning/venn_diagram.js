'use strict';

// Question patterns for Venn Diagrams. Keys match the `pattern` field set by
// scripts/generators/supplement/reasoning_venn_diagram.js.
const t = (en, bn) => ({ en, bn });
const c = (x, y, r, f = 0) => ({ k: 'c', x, y, r, f });
const box = (x, y, w, h) => ({ k: 'r', x, y, w, h, f: 0 });
const poly = (pts, f = 0) => ({ k: 'p', pts, f });
const mark = (s, x, y) => ({ k: 't', x, y, s: String(s), z: 7 });
const fig = (panels, options) => `\n\n\`\`\`figure\n${JSON.stringify(options ? { panels, options } : { panels })}\n\`\`\``;
const withFig = (q, block) => t(q.en + block, q.bn + block);

// the three circle pictures
const NESTED = { shapes: [c(50, 62, 15), c(50, 56, 30), c(50, 50, 44)] };
const TWO_IN_ONE = { shapes: [c(30, 50, 17), c(70, 50, 17), c(50, 50, 45)] };
const APART = { shapes: [c(27, 30, 20), c(73, 30, 20), c(50, 75, 20)] };
const ALL_CROSS = { shapes: [c(37, 39, 27), c(63, 39, 27), c(50, 62, 27)] };
const IN_AND_APART = { shapes: [c(36, 52, 15), c(36, 46, 32), c(82, 70, 15)] };

const SPOTS = [[25, 36], [77, 48], [56, 27], [35, 81], [36, 61], [62, 63], [51, 50]];
const OUTLINES = [c(37, 39, 28), box(41, 20, 50, 50), poly([[48, 24], [14, 94], [88, 94]])];
const three = (marks) => ({ shapes: [...OUTLINES, ...marks.map((m, i) => mark(m, ...SPOTS[i]))] });
const PAIR = (grey) => ({ shapes: [...grey, c(38, 50, 30), box(46, 26, 48, 48)] });
// the common part of that circle and square
const COMMON = poly([[56.1,26],[59.2,28.8],[62,31.9],[64.2,35.5],[66.1,39.5],[67.3,43.8],[67.9,47.9],[67.9,52.1],[67.3,56.2],[65.9,61],[63.7,65.5],[60.8,69.5],[57.3,73],[56,74],[46,74],[46,26],[56,26]], 2);

const LEGEND = t('In the figure, the circle shows the teachers, the square shows the singers and the triangle shows the players.',
  'ছবিতে বৃত্ত মানে শিক্ষক, বর্গক্ষেত্র মানে গায়ক, ত্রিভুজ মানে খেলোয়াড়।');

module.exports = {
  subject: 'reasoning',
  topic: 'venn_diagram',
  patterns: [
    {
      key: 'best_picture',
      emoji: '🖼️',
      name: t('Choose the picture for three groups', 'তিনটি দলের সঠিক ছবি বাছা'),
      spot: t('Three group names are given (for example flowers, roses, lotuses) and the four answers are pictures.', 'তিনটি দলের নাম দেওয়া থাকে (যেমন ফুল, গোলাপ, পদ্ম) আর চারটি উত্তরই ছবি।'),
      method: [
        t('Take the groups two at a time: inside, cutting or apart.', 'দুটি করে দল নাও: ভিতরে, ছেদ, না আলাদা।'),
        t('Throw out every picture that does not have all three relations.', 'যে ছবিতে তিনটি সম্পর্কই নেই, সেটি বাদ দাও।'),
      ],
      example: {
        question: withFig(t('Which figure best shows the relation among Flowers, Roses and Lotuses?', 'ফুল, গোলাপ ও পদ্ম: এই তিনটির সম্পর্ক কোন ছবিতে আছে?'), fig([{ ask: true }], [NESTED, APART, TWO_IN_ONE, ALL_CROSS])),
        steps: [
          t('Roses are inside Flowers, and so are Lotuses.', 'গোলাপ ফুলের ভিতরে, পদ্মও ফুলের ভিতরে।'),
          t('No rose is a lotus, so the two small circles stay apart: Figure C.', 'কোনো গোলাপ পদ্ম নয়, তাই ছোট বৃত্ত দুটি আলাদা: ছবি C।'),
        ],
        answer: t('Figure C', 'ছবি C'),
      },
      tryIt: {
        question: withFig(t('Which figure best shows the relation among Cats, Dogs and Cows?', 'বিড়াল, কুকুর ও গরু: এই তিনটির সম্পর্ক কোন ছবিতে আছে?'), fig([{ ask: true }], [TWO_IN_ONE, APART, IN_AND_APART, ALL_CROSS])),
        options: [t('Figure A', 'ছবি A'), t('Figure B', 'ছবি B'), t('Figure C', 'ছবি C'), t('Figure D', 'ছবি D')],
        correct: 1,
        explanation: [
          t('No animal is both a cat and a dog, or a cat and a cow, or a dog and a cow.', 'কোনো প্রাণী একই সঙ্গে বিড়াল ও কুকুর, বা বিড়াল ও গরু, বা কুকুর ও গরু নয়।'),
          t('So all three circles are apart: Figure B.', 'তাই তিনটি বৃত্তই আলাদা: ছবি B।'),
        ],
      },
      difficulty: 'beginner',
    },
    {
      key: 'which_group',
      emoji: '🔎',
      name: t('Which three groups fit the picture', 'কোন তিনটি দল ছবির সঙ্গে মেলে'),
      spot: t('One picture is given and each answer is a set of three names.', 'একটি ছবি দেওয়া থাকে, আর প্রতিটি উত্তরে তিনটি করে নাম।'),
      method: [
        t('Say the picture in words first: which circle is inside which, which cut, which are apart.', 'আগে ছবিটি কথায় বলো: কোন বৃত্ত কার ভিতরে, কোনটি ছেদ করে, কোনটি আলাদা।'),
        t('Test each set of three against those words.', 'প্রতিটি তিন নামের দল সেই কথার সঙ্গে মিলিয়ে দেখো।'),
      ],
      example: {
        question: withFig(t('Which three does the figure show: (a) Animals, Mammals, Tigers or (b) Animals, Cats, Dogs?', 'ছবিটি কোন তিনটিকে বোঝায়: (ক) প্রাণী, স্তন্যপায়ী প্রাণী, বাঘ, না (খ) প্রাণী, বিড়াল, কুকুর?'), fig([NESTED])),
        steps: [
          t('The picture has one circle inside another, inside a third.', 'ছবিতে একটি বৃত্ত আর একটির ভিতরে, সেটি আবার তৃতীয়টির ভিতরে।'),
          t('Every tiger is a mammal and every mammal is an animal: set (a). Cats and dogs would be two separate circles.', 'প্রতিটি বাঘ স্তন্যপায়ী, প্রতিটি স্তন্যপায়ী প্রাণী: (ক)। বিড়াল-কুকুর হলে দুটি আলাদা বৃত্ত হত।'),
        ],
        answer: t('Animals, Mammals, Tigers', 'প্রাণী, স্তন্যপায়ী প্রাণী, বাঘ'),
      },
      tryIt: {
        question: withFig(t('Which of these groups of three does the figure show?', 'ছবিটি নিচের কোন তিনটির দলকে বোঝায়?'), fig([ALL_CROSS])),
        options: [t('Tables, Chairs, Furniture', 'টেবিল, চেয়ার, আসবাব'), t('Cows, Mammals, Animals', 'গরু, স্তন্যপায়ী প্রাণী, প্রাণী'), t('Women, Teachers, Singers', 'মহিলা, শিক্ষক, গায়ক'), t('Pens, Shoes, Elephants', 'কলম, জুতো, হাতি')],
        correct: 2,
        explanation: [
          t('All three circles cut one another and have a common part.', 'তিনটি বৃত্ত একে অন্যকে ছেদ করেছে এবং সাধারণ অংশ আছে।'),
          t('A woman can be a teacher and a singer too, and no group lies wholly inside another.', 'একজন মহিলা শিক্ষক ও গায়ক দুটোই হতে পারেন, আর কোনো দল পুরোপুরি অন্যটির ভিতরে নেই।'),
        ],
      },
      difficulty: 'beginner',
    },
    {
      key: 'read_regions',
      emoji: '🔢',
      name: t('Read numbers or letters in the parts', 'অংশের সংখ্যা বা অক্ষর পড়া'),
      spot: t('A picture of circle, square, triangle (sometimes a rectangle too) with numbers or letters in its parts.', 'বৃত্ত, বর্গক্ষেত্র, ত্রিভুজ (কখনও আয়তক্ষেত্রও) আঁকা, আর অংশগুলিতে সংখ্যা বা অক্ষর।'),
      method: [
        t('Read which shape stands for which group.', 'কোন আকৃতি কোন দল, পড়ে নাও।'),
        t('For every number, check inside or outside each shape named in the question.', 'প্রশ্নে বলা প্রতিটি আকৃতির ভিতরে না বাইরে, সংখ্যা ধরে ধরে দেখো।'),
        t('Add only the numbers that pass.', 'শর্ত মেটে এমন সংখ্যাগুলিই যোগ করো।'),
      ],
      example: {
        question: withFig(t(`${LEGEND.en} How many teachers are singers?`, `${LEGEND.bn} কতজন শিক্ষক গায়কও?`), fig([three([20, 17, 8, 14, 5, 6, 2])])),
        steps: [
          t('The circle and the square share the parts with 8 and 2.', 'বৃত্ত ও বর্গক্ষেত্রের সাধারণ অংশে আছে 8 আর 2।'),
          t('8 + 2 = 10. The part with 2 is also in the triangle, but the question does not exclude players.', 'যোগ করো: 8 + 2 = 10। 2 ত্রিভুজেরও ভিতরে, কিন্তু প্রশ্ন খেলোয়াড়দের বাদ দিতে বলেনি।'),
        ],
        answer: t('10', '10 জন'),
      },
      tryIt: {
        question: withFig(t(`${LEGEND.en} How many players are neither teachers nor singers?`, `${LEGEND.bn} কতজন খেলোয়াড় শিক্ষকও নন, গায়কও নন?`), fig([three([20, 17, 8, 14, 5, 6, 2])])),
        options: [t('14', '14'), t('27', '27'), t('25', '25'), t('19', '19')],
        correct: 0,
        explanation: [
          t('Look inside the triangle and outside both the circle and the square.', 'ত্রিভুজের ভিতরে, কিন্তু বৃত্ত ও বর্গক্ষেত্র দুটিরই বাইরে দেখো।'),
          t('Only the part with 14 is there.', 'সেখানে আছে শুধু 14।'),
        ],
      },
      difficulty: 'intermediate',
    },
    {
      key: 'two_sets',
      emoji: '➗',
      name: t('Counting with two groups', 'দুটি দলের গোনা'),
      spot: t('A story with two groups: both, only, at least one, neither.', 'দুটি দল নিয়ে গল্প: দুটিই, শুধু, অন্তত একটি, কোনোটিই নয়।'),
      method: [
        t('At least one = first + second − both.', 'অন্তত একটি = প্রথম + দ্বিতীয় − দুটিই।'),
        t('Neither = total − at least one.', 'কোনোটিই নয় = মোট − অন্তত একটি।'),
        t('Only first = first − both.', 'শুধু প্রথম = প্রথম − দুটিই।'),
      ],
      example: {
        question: t('In a survey of 90 people, 50 like tea, 40 like coffee, 15 like both tea and coffee. How many like neither tea nor coffee?', '90 জন মানুষের উপর সমীক্ষা করে দেখা গেল, 50 জন চা পছন্দ করে, 40 জন কফি পছন্দ করে, 15 জন চা ও কফি দুটিই পছন্দ করে। কতজন চা বা কফি কোনোটিই পছন্দ করে না?'),
        steps: [
          t('At least one = 50 + 40 − 15 = 75.', 'অন্তত একটি = 50 + 40 − 15 = 75।'),
          t('Neither = 90 − 75 = 15.', 'কোনোটিই নয় = 90 − 75 = 15।'),
        ],
        answer: t('15', '15 জন'),
      },
      tryIt: {
        question: t('In a group of 70 students, 45 play cricket, 40 play football, and everyone plays at least one of the two. How many play both cricket and football?', '70 জন ছাত্রছাত্রীর একটি দলে, 45 জন ক্রিকেট খেলে, 40 জন ফুটবল খেলে, আর প্রত্যেকে এই দুটির অন্তত একটি খেলে। কতজন ক্রিকেট ও ফুটবল দুটিই খেলে?'),
        options: [t('5', '5'), t('25', '25'), t('30', '30'), t('15', '15')],
        correct: 3,
        explanation: [
          t('45 + 40 = 85, but there are only 70 students.', 'যোগ করলে 45 + 40 = 85, অথচ ছাত্রছাত্রী 70 জন।'),
          t('The extra 85 − 70 = 15 were counted twice.', 'বাড়তি 85 − 70 = 15 জন দুবার গোনা হয়েছে।'),
        ],
      },
      formula: t(String.raw`$n(A \cup B) = n(A) + n(B) - n(A \cap B)$`, String.raw`$n(A \cup B) = n(A) + n(B) - n(A \cap B)$ (অন্তত একটি)`),
      difficulty: 'beginner',
    },
    {
      key: 'three_sets',
      emoji: '🧮',
      name: t('Counting with three groups', 'তিনটি দলের গোনা'),
      spot: t('Three groups with the numbers for singles, pairs and all three.', 'তিনটি দল: আলাদা সংখ্যা, জোড়ার সংখ্যা আর তিনটিরই সংখ্যা দেওয়া।'),
      method: [
        t('Fill the middle (all three) first.', 'আগে মাঝখান (তিনটিই) ভরো।'),
        t('Each "both only" part = pair number − all three.', 'প্রতিটি "শুধু দুটি" অংশ = জোড়ার সংখ্যা − তিনটিই।'),
        t('Each "only" part = group − the parts already in its circle.', 'প্রতিটি "শুধু একটি" অংশ = দলের সংখ্যা − ওই বৃত্তে আগে ভরা অংশ।'),
      ],
      example: {
        question: t('In a group of students, 26 play cricket, 12 play both cricket and football, 9 play both chess and cricket, 5 play all three. How many play only cricket?', 'একদল ছাত্রছাত্রী নিয়ে হিসাব: 26 জন ক্রিকেট খেলে, 12 জন ক্রিকেট ও ফুটবল দুটিই খেলে, 9 জন দাবা ও ক্রিকেট দুটিই খেলে, 5 জন তিনটিই খেলে। কতজন শুধু ক্রিকেট খেলে?'),
        steps: [
          t('The two overlaps of cricket are 12 and 9, and both contain the 5.', 'ক্রিকেটের দুটি সাধারণ অংশ 12 ও 9, দুটির মধ্যেই ওই 5 আছে।'),
          t('Only cricket = 26 − 12 − 9 + 5 = 10.', 'শুধু ক্রিকেট = 26 − 12 − 9 + 5 = 10।'),
        ],
        answer: t('10', '10 জন'),
      },
      tryIt: {
        question: t('In a group of people, 11 like both tea and coffee, 9 like both coffee and milk, 8 like both milk and tea, 4 like all three. How many like at least two of the three?', 'একদল মানুষ নিয়ে হিসাব: 11 জন চা ও কফি দুটিই পছন্দ করে, 9 জন কফি ও দুধ দুটিই পছন্দ করে, 8 জন দুধ ও চা দুটিই পছন্দ করে, 4 জন তিনটিই পছন্দ করে। কতজন তিনটির অন্তত দুটি পছন্দ করে?'),
        options: [t('28', '28'), t('20', '20'), t('16', '16'), t('24', '24')],
        correct: 1,
        explanation: [
          t('11 + 9 + 8 = 28 counts the 4 in the middle three times.', 'যোগফল 11 + 9 + 8 = 28-এ মাঝের 4 জন তিনবার ধরা হয়েছে।'),
          t('Keep them once: 28 − 2 × 4 = 20.', 'একবার রাখো: 28 − 2 × 4 = 20।'),
        ],
      },
      difficulty: 'advanced',
    },
    {
      key: 'shaded_region',
      emoji: '🔲',
      name: t('What the shaded part means', 'রং করা অংশের মানে'),
      spot: t('Part of the picture is grey and you must say who it stands for.', 'ছবির কিছু অংশ রং করা, বলতে হবে সেটি কাদের বোঝায়।'),
      method: [
        t('For each shape ask: is the grey part inside or outside it?', 'প্রতিটি আকৃতি নিয়ে প্রশ্ন করো: রং করা অংশ ভিতরে, না বাইরে?'),
        t('Match those words with the options; "both" and "only" mean different parts.', 'সেই কথা উত্তরগুলির সঙ্গে মেলাও; "দুটিই" আর "শুধু" আলাদা অংশ।'),
      ],
      example: {
        question: withFig(t('In the figure, the circle shows the students who play cricket and the square shows the students who play chess. What does the shaded part stand for?', 'ছবিতে বৃত্ত মানে যারা ক্রিকেট খেলে, বর্গক্ষেত্র মানে যারা দাবা খেলে। রং করা অংশটি কী বোঝায়?'), fig([PAIR([COMMON])])),
        steps: [
          t('The grey part is inside the circle and inside the square.', 'রং করা অংশটি বৃত্তের ভিতরে এবং বর্গক্ষেত্রের ভিতরে।'),
          t('So it shows the students who play both cricket and chess.', 'তাই এটি বোঝায় যারা ক্রিকেট ও দাবা দুটিই খেলে।'),
        ],
        answer: t('Students who play cricket and chess', 'যারা ক্রিকেট ও দাবা দুটিই খেলে'),
      },
      tryIt: {
        question: withFig(t('In the figure, the circle shows tea drinkers and the square shows coffee drinkers. The whole square is shaded. What does the shading stand for?', 'ছবিতে বৃত্ত মানে যারা চা খায়, বর্গক্ষেত্র মানে যারা কফি খায়। পুরো বর্গক্ষেত্রটি রং করা। রং করা অংশ কী বোঝায়?'), fig([PAIR([box(46, 26, 48, 48)].map((s) => ({ ...s, f: 2 })))])),
        options: [t('Only coffee drinkers', 'শুধু কফি খায় যারা'), t('Those who drink both', 'দুটিই খায় যারা'), t('All coffee drinkers', 'কফি খায় এমন সবাই'), t('Those who drink only one of the two', 'দুটির শুধু একটি খায় যারা')],
        correct: 2,
        explanation: [
          t('The shading covers every part of the square, including the part shared with the circle.', 'রং বর্গক্ষেত্রের সব অংশ ঢেকেছে, বৃত্তের সঙ্গে সাধারণ অংশটিও।'),
          t('So it is everyone who drinks coffee, with or without tea.', 'তাই চা খাক বা না খাক, কফি খায় এমন সবাই।'),
        ],
      },
      difficulty: 'intermediate',
    },
  ],
};
