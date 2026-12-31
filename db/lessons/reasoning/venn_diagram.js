'use strict';

// Chapter lesson: Venn Diagrams. Format: see ../validate.js.
// Levels follow the question bank: Basic = difficulty 1-2, Intermediate = 3, Advanced = 4-5.
const r = String.raw;
const t = (en, bn) => ({ en, bn });

// Pictures, drawn by the site from a fenced figure block.
const c = (x, y, rad, f = 0) => ({ k: 'c', x, y, r: rad, f });
const box = (x, y, w, h) => ({ k: 'r', x, y, w, h, f: 0 });
const poly = (pts, f = 0) => ({ k: 'p', pts, f });
const mark = (s, x, y) => ({ k: 't', x, y, s: String(s), z: 7 });
const fig = (panels, options) => `\n\n\`\`\`figure\n${JSON.stringify(options ? { panels, options } : { panels })}\n\`\`\``;
const withFig = (q, block) => t(q.en + block, q.bn + block);

// circle, square and triangle with one mark in each of the seven regions
const SPOTS = [[25, 36], [77, 48], [56, 27], [35, 81], [36, 61], [62, 63], [51, 50]];
const OUTLINES = [c(37, 39, 28), box(41, 20, 50, 50), poly([[48, 24], [14, 94], [88, 94]])];
const three = (marks) => ({ shapes: [...OUTLINES, ...marks.map((m, i) => mark(m, ...SPOTS[i]))] });
// order of the marks: circle only, square only, circle+square, triangle only, circle+triangle, square+triangle, all three
const COUNTS = fig([three([12, 15, 6, 10, 4, 5, 3])]);
const LETTERS = fig([three(['P', 'Q', 'R', 'S', 'T', 'U', 'V'])]);
const SHADE = [[57.6, 20.1], [60.1, 23.1], [62.1, 26.5], [63.6, 30.3], [64.6, 34.1], [65, 38.3], [64.8, 42.2], [64.1, 46], [62.8, 49.9], [48, 24], [41, 38.5], [41, 20], [57.5, 20]];
const SHADED = fig([{ shapes: [poly(SHADE, 2), ...OUTLINES] }]);
const PAIR = fig([{ shapes: [c(38, 50, 30), box(46, 26, 48, 48), mark(20, 27, 50), mark(12, 57, 50), mark(18, 80, 40)] }]);
const RELATIONS = fig([
  { shapes: [c(50, 50, 45), c(50, 55, 22)], label: '1' },
  { shapes: [c(34, 50, 28), c(66, 50, 28)], label: '2' },
  { shapes: [c(26, 50, 22), c(74, 50, 22)], label: '3' },
]);
const CHOOSE = fig([{ ask: true }], [
  { shapes: [c(27, 30, 20), c(73, 30, 20), c(50, 75, 20)] },
  { shapes: [c(34, 50, 17), c(38, 50, 34), c(68, 50, 26)] },
  { shapes: [c(30, 50, 17), c(70, 50, 17), c(50, 50, 45)] },
  { shapes: [c(37, 39, 27), c(63, 39, 27), c(50, 62, 27)] },
]);

const LEGEND = t('In the figure, the circle shows the people who like tea, the square shows the people who like coffee and the triangle shows the people who like milk.',
  'ছবিতে বৃত্ত মানে যারা চা পছন্দ করে, বর্গক্ষেত্র মানে যারা কফি পছন্দ করে, ত্রিভুজ মানে যারা দুধ পছন্দ করে।');
const ask = (en, bn) => withFig(t(`${LEGEND.en} ${en}`, `${LEGEND.bn} ${bn}`), COUNTS);

const basic = (question, given, find, method, why, steps, answer) => ({ question, given, find, method, why, steps, answer });

module.exports = {
  subject: 'reasoning',
  topic: 'venn_diagram',
  title: t('Venn Diagrams', 'ভেন চিত্র'),
  emoji: '⭕',
  intro: t(
    'A Venn diagram shows groups as circles (or other shapes). Who is inside which shape tells you which groups that person belongs to. Exams ask you to choose the right picture, to read numbers in the parts of a picture, or to count people in two or three groups.',
    'ভেন চিত্রে (Venn diagram) প্রতিটি দলকে একটি বৃত্ত বা অন্য আকৃতি দিয়ে দেখানো হয়। কে কোন আকৃতির ভিতরে, তা দেখে বোঝা যায় সে কোন কোন দলে আছে। পরীক্ষায় সঠিক ছবি বাছতে, ছবির ভিতরের সংখ্যা পড়তে, বা দুটি-তিনটি দলের লোক গুনতে বলা হয়।',
  ),
  levels: [
    // ─────────────────────────── BASIC (difficulty 1-2) ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('Three ways two groups can be', 'দুটি দলের তিন রকম সম্পর্ক'),
          body: withFig(t(
            r`Take any two groups. Only three things can happen (leaving out two groups that are exactly the same):

1. **One inside the other.** Every rose is a flower: the Roses circle lies inside the Flowers circle.
2. **They cut each other.** Some doctors are women, but not all, and not all women are doctors.
3. **They stay apart.** No cat is a dog.

Picture 1 is "inside", picture 2 is "cutting", picture 3 is "apart".`,
            r`যেকোনো দুটি দল নাও। তিনটির একটিই হতে পারে (দুটি দল হুবহু এক হলে আলাদা কথা):

1. **একটি অন্যটির ভিতরে।** প্রতিটি গোলাপই ফুল: গোলাপের বৃত্ত ফুলের বৃত্তের ভিতরে।
2. **একে অন্যকে ছেদ করে।** কিছু ডাক্তার মহিলা, সবাই নয়, আবার সব মহিলাও ডাক্তার নন।
3. **আলাদা থাকে।** কোনো বিড়াল কুকুর নয়।

ছবি 1 হল "ভিতরে", ছবি 2 হল "ছেদ", ছবি 3 হল "আলাদা"।`,
          ), RELATIONS),
        },
        {
          heading: t('Every part of a picture has its own meaning', 'ছবির প্রতিটি অংশের আলাদা মানে'),
          body: withFig(t(
            r`Here the circle is tea, the square is coffee and the triangle is milk. Three shapes make **seven** parts. A number in a part counts the people who are inside exactly those shapes and outside the others. So 12 is inside only the circle: those people like **only tea**. And 3 is inside all three.`,
            r`এখানে বৃত্ত হল চা, বর্গক্ষেত্র কফি আর ত্রিভুজ দুধ। তিনটি আকৃতি থেকে **সাতটি** অংশ হয়। কোনো অংশের সংখ্যা বলে, কতজন ঠিক ওই আকৃতিগুলির ভিতরে আর বাকিগুলির বাইরে। তাই 12 শুধু বৃত্তের ভিতরে: এরা **শুধু চা** পছন্দ করে। আর 3 আছে তিনটিরই ভিতরে।`,
          ), COUNTS),
        },
      ],
      examples: [
        basic(
          t('How are these two related: Sparrows and Birds?', 'চড়ুই আর পাখি: এই দুটির সম্পর্ক কী?'),
          t('Two groups: sparrows, birds.', 'দুটি দল: চড়ুই, পাখি।'), t('The kind of picture.', 'কোন রকম ছবি হবে।'),
          t('Ask: is every sparrow a bird?', 'প্রশ্ন করো: প্রতিটি চড়ুই কি পাখি?'), t('A "yes" for every member means one circle lies inside the other.', 'প্রত্যেকের জন্য "হ্যাঁ" হলে একটি বৃত্ত অন্যটির ভিতরে থাকে।'),
          [t('Every sparrow is a bird.', 'প্রতিটি চড়ুই পাখি।'), t('Not every bird is a sparrow, so the Birds circle is the bigger one.', 'সব পাখি চড়ুই নয়, তাই পাখির বৃত্তটি বড়।')],
          t('Sparrows circle inside Birds circle', 'পাখির বৃত্তের ভিতরে চড়ুইয়ের বৃত্ত'),
        ),
        basic(
          t('How are these two related: Teachers and Singers?', 'শিক্ষক আর গায়ক: এই দুটির সম্পর্ক কী?'),
          t('Two groups: teachers, singers.', 'দুটি দল: শিক্ষক, গায়ক।'), t('The kind of picture.', 'কোন রকম ছবি হবে।'),
          t('Ask: can one person be both? Is everyone in one group also in the other?', 'প্রশ্ন করো: একজন কি দুটোই হতে পারে? এক দলের সবাই কি অন্য দলেও আছে?'), t('Both possible but not for everyone means the circles cut.', 'দুটোই হওয়া সম্ভব অথচ সবাই নয়, তাহলে বৃত্ত দুটি ছেদ করে।'),
          [t('A teacher can sing, so the groups meet.', 'শিক্ষক গানও গাইতে পারেন, তাই দল দুটির সাধারণ অংশ আছে।'), t('Not every teacher is a singer and not every singer is a teacher.', 'সব শিক্ষক গায়ক নন, সব গায়কও শিক্ষক নন।')],
          t('Two circles cutting each other', 'দুটি বৃত্ত একে অন্যকে ছেদ করে'),
        ),
        basic(
          ask('How many people like only tea?', 'কতজন শুধু চা পছন্দ করে?'),
          t('The picture with seven numbers.', 'সাতটি সংখ্যাওয়ালা ছবি।'), t('Only tea.', 'শুধু চা।'),
          t('Find the number inside the circle and outside the other two shapes.', 'বৃত্তের ভিতরে কিন্তু অন্য দুটি আকৃতির বাইরের সংখ্যাটি খোঁজো।'), t('"Only" means no other group.', '"শুধু" মানে অন্য কোনো দলে নেই।'),
          [t('Inside the circle are 12, 6, 4 and 3.', 'বৃত্তের ভিতরে আছে 12, 6, 4 আর 3।'), t('Only 12 is outside both the square and the triangle.', 'বর্গক্ষেত্র ও ত্রিভুজ দুটিরই বাইরে আছে শুধু 12।')],
          t('12', '12 জন'),
        ),
        basic(
          ask('How many people like tea in all?', 'মোট কতজন চা পছন্দ করে?'),
          t('The same picture.', 'ওই একই ছবি।'), t('Everyone who likes tea.', 'চা পছন্দ করে এমন সবাই।'),
          t('Add every number inside the circle.', 'বৃত্তের ভিতরের সব সংখ্যা যোগ করো।'), t('A person who also likes coffee or milk still likes tea.', 'যে কফি বা দুধও পছন্দ করে, সে চা-ও পছন্দ করে।'),
          [t('Numbers in the circle: 12, 6, 4, 3.', 'বৃত্তের ভিতরের সংখ্যা: 12, 6, 4, 3।'), t('12 + 6 + 4 + 3 = 25.', 'যোগ করো: 12 + 6 + 4 + 3 = 25।')],
          t('25', '25 জন'),
        ),
        basic(
          ask('How many people like tea and coffee but do not like milk?', 'কতজন চা ও কফি পছন্দ করে, কিন্তু দুধ পছন্দ করে না?'),
          t('The same picture.', 'ওই একই ছবি।'), t('Tea and coffee, not milk.', 'চা ও কফি, দুধ নয়।'),
          t('Inside circle and square, outside triangle.', 'বৃত্ত ও বর্গক্ষেত্রের ভিতরে, ত্রিভুজের বাইরে।'), t('"But not" removes the part that is inside the triangle.', '"কিন্তু নয়" কথাটি ত্রিভুজের ভিতরের অংশ বাদ দেয়।'),
          [t('Circle and square share 6 and 3.', 'বৃত্ত ও বর্গক্ষেত্রের সাধারণ অংশে আছে 6 আর 3।'), t('3 is inside the triangle, so only 6 remains.', '3 ত্রিভুজের ভিতরে, তাই থাকে শুধু 6।')],
          t('6', '6 জন'),
        ),
        basic(
          withFig(t(`${LEGEND.en} Which letter shows the people who like coffee and milk but do not like tea?`, `${LEGEND.bn} কফি ও দুধ পছন্দ করে কিন্তু চা পছন্দ করে না, এমন মানুষদের কোন অক্ষরটি বোঝায়?`), LETTERS),
          t('Seven letters in seven parts.', 'সাতটি অংশে সাতটি অক্ষর।'), t('One letter.', 'একটি অক্ষর।'),
          t('Inside square and triangle, outside circle.', 'বর্গক্ষেত্র ও ত্রিভুজের ভিতরে, বৃত্তের বাইরে।'), t('Each letter sits in only one part.', 'প্রতিটি অক্ষর ঠিক একটি অংশেই থাকে।'),
          [t('The square and triangle share the parts with U and V.', 'বর্গক্ষেত্র ও ত্রিভুজের সাধারণ অংশে আছে U আর V।'), t('V is inside the circle too, so the answer is U.', 'V বৃত্তেরও ভিতরে, তাই উত্তর U।')],
          t('U', 'অক্ষর U'),
        ),
        basic(
          t('In a group of students, 30 play cricket, 25 play football, 10 play both cricket and football. How many play at least one of cricket and football?', 'একদল ছাত্রছাত্রী নিয়ে হিসাব: 30 জন ক্রিকেট খেলে, 25 জন ফুটবল খেলে, 10 জন ক্রিকেট ও ফুটবল দুটিই খেলে। কতজন ক্রিকেট ও ফুটবলের অন্তত একটি খেলে?'),
          t('Cricket 30, football 25, both 10.', 'ক্রিকেট 30, ফুটবল 25, দুটিই 10।'), t('At least one.', 'অন্তত একটি।'),
          t('Add the two groups and take away the common part once.', 'দুটি দল যোগ করে সাধারণ অংশ একবার বাদ দাও।'), t('The 10 common students are counted in both 30 and 25.', 'সাধারণ 10 জন 30-এও আছে, 25-এও আছে।'),
          [t('30 + 25 = 55.', 'যোগ করো: 30 + 25 = 55।'), t('55 − 10 = 45.', 'বাদ দাও: 55 − 10 = 45।')],
          t('45', '45 জন'),
        ),
        basic(
          t('Out of 80 people, 45 like tea, 30 like coffee, 15 like both tea and coffee. How many like neither tea nor coffee?', 'মোট 80 জন মানুষের মধ্যে, 45 জন চা পছন্দ করে, 30 জন কফি পছন্দ করে, 15 জন চা ও কফি দুটিই পছন্দ করে। কতজন চা বা কফি কোনোটিই পছন্দ করে না?'),
          t('Total 80, tea 45, coffee 30, both 15.', 'মোট 80, চা 45, কফি 30, দুটিই 15।'), t('Neither.', 'কোনোটিই নয়।'),
          t('First find "at least one", then take it from the total.', 'আগে "অন্তত একটি" বের করো, তারপর মোট থেকে বাদ দাও।'), t('Everyone is either in at least one group or in none.', 'প্রত্যেকে হয় অন্তত একটি দলে, নয় কোনো দলেই নেই।'),
          [t('At least one = 45 + 30 − 15 = 60.', 'অন্তত একটি = 45 + 30 − 15 = 60।'), t('Neither = 80 − 60 = 20.', 'কোনোটিই নয় = 80 − 60 = 20।')],
          t('20', '20 জন'),
        ),
        basic(
          t('In a group of employees, 40 speak Bengali, 12 speak both Bengali and Hindi. How many speak only Bengali?', 'একদল কর্মচারী নিয়ে হিসাব: 40 জন বাংলা বলতে পারে, 12 জন বাংলা ও হিন্দি দুটিই বলতে পারে। কতজন শুধু বাংলা বলতে পারে?'),
          t('Bengali 40, both 12.', 'বাংলা 40, দুটিই 12।'), t('Only Bengali.', 'শুধু বাংলা।'),
          t('Take the common part out of the Bengali group.', 'বাংলার দল থেকে সাধারণ অংশ বাদ দাও।'), t('Those 12 also speak Hindi, so they are not "only".', 'ওই 12 জন হিন্দিও বলে, তাই তারা "শুধু" নয়।'),
          [t('Only Bengali = Bengali − both.', 'শুধু বাংলা = বাংলা − দুটিই।'), t('40 − 12 = 28.', 'হিসাব: 40 − 12 = 28।')],
          t('28', '28 জন'),
        ),
        basic(
          withFig(t('In the figure, the circle shows the students who play chess and the square shows the students who play carrom. How many students play only carrom?', 'ছবিতে বৃত্ত মানে যারা দাবা খেলে, বর্গক্ষেত্র মানে যারা ক্যারম খেলে। কতজন ছাত্রছাত্রী শুধু ক্যারম খেলে?'), PAIR),
          t('A circle and a square with three numbers.', 'একটি বৃত্ত ও একটি বর্গক্ষেত্র, তিনটি সংখ্যা।'), t('Only carrom.', 'শুধু ক্যারম।'),
          t('Pick the number in the square that is outside the circle.', 'বর্গক্ষেত্রের ভিতরে কিন্তু বৃত্তের বাইরের সংখ্যাটি নাও।'), t('The number in the common part also plays chess.', 'সাধারণ অংশের সংখ্যাটি দাবাও খেলে।'),
          [t('The square holds 12 and 18; 12 is also inside the circle.', 'বর্গক্ষেত্রে আছে 12 আর 18; এর মধ্যে 12 বৃত্তেরও ভিতরে।'), t('So only carrom = 18.', 'তাই শুধু ক্যারম = 18।')],
          t('18', '18 জন'),
        ),
      ],
    },
    // ─────────────────────────── INTERMEDIATE (difficulty 3) ───────────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Three groups: choosing the picture', 'তিনটি দল: ছবি বাছাই'),
          body: t(
            r`With three groups, take them **two at a time**. There are three pairs. For each pair write *inside*, *cutting* or *apart*. Then choose the picture that has exactly these three relations.

Women, Mothers, Doctors:
- Mothers and Women: **inside** (every mother is a woman).
- Doctors and Women: **cutting**.
- Doctors and Mothers: **cutting**.

So the picture has one circle inside another and a third circle cutting both.`,
            r`তিনটি দল থাকলে **দুটি দুটি করে** নাও। তিনটি জোড়া হয়। প্রতিটি জোড়ার পাশে লেখো *ভিতরে*, *ছেদ* বা *আলাদা*। তারপর যে ছবিতে ঠিক এই তিনটি সম্পর্ক আছে সেটি বেছে নাও।

মহিলা, মা, ডাক্তার:
- মা ও মহিলা: **ভিতরে** (প্রতিটি মা মহিলা)।
- ডাক্তার ও মহিলা: **ছেদ**।
- ডাক্তার ও মা: **ছেদ**।

তাই ছবিতে একটি বৃত্ত আর একটির ভিতরে থাকবে, আর তৃতীয় বৃত্তটি দুটিকেই ছেদ করবে।`,
          ),
        },
        {
          heading: t('Reading the shaded part', 'রং করা অংশ পড়া'),
          body: withFig(t(
            r`For a shaded part, ask of each shape in turn: is the shading **inside** it or **outside** it? Here the shading is inside the circle, inside the square and outside the triangle. With circle = tea, square = coffee, triangle = milk, it shows the people who like tea and coffee but not milk.`,
            r`রং করা অংশের জন্য একটি একটি আকৃতি নিয়ে প্রশ্ন করো: রং কি এর **ভিতরে**, না **বাইরে**? এখানে রং বৃত্তের ভিতরে, বর্গক্ষেত্রের ভিতরে, ত্রিভুজের বাইরে। বৃত্ত = চা, বর্গক্ষেত্র = কফি, ত্রিভুজ = দুধ হলে এটি বোঝায় যারা চা ও কফি পছন্দ করে কিন্তু দুধ নয়।`,
          ), SHADED),
        },
      ],
      examples: [
        {
          question: withFig(t('Which figure best shows the relation among Mothers, Women and Doctors?', 'মা, মহিলা ও ডাক্তার: এই তিনটির সম্পর্ক কোন ছবিতে সবচেয়ে ভালো দেখানো হয়েছে?'), CHOOSE),
          steps: [
            t('Mothers are inside Women. Doctors cut Women and also cut Mothers.', 'মা আছে মহিলার ভিতরে। ডাক্তার মহিলাকে ছেদ করে, মাকেও ছেদ করে।'),
            t('A has all apart, C has two separate circles inside a big one, D has all cutting with none inside. Only B fits.', 'A-তে সব আলাদা, C-তে বড় বৃত্তের ভিতরে দুটি আলাদা বৃত্ত, D-তে সবাই ছেদ করেছে, কেউ ভিতরে নেই। মেলে শুধু B।'),
          ],
          answer: t('Figure B', 'ছবি B'),
        },
        {
          question: ask('How many people belong to only one of the three groups?', 'কতজন তিনটি দলের শুধু একটিতে আছে?'),
          steps: [
            t('The parts inside just one shape hold 12, 15 and 10.', 'শুধু একটি আকৃতির ভিতরের অংশগুলিতে আছে 12, 15 আর 10।'),
            t('12 + 15 + 10 = 37.', 'যোগ করো: 12 + 15 + 10 = 37।'),
          ],
          answer: t('37', '37 জন'),
        },
        {
          question: t('In a group of students, 28 play cricket, 24 play football, 20 play chess, 10 play both cricket and football, 8 play both football and chess, 7 play both chess and cricket, 4 play all three. How many play at least one of the three?', 'একদল ছাত্রছাত্রী নিয়ে হিসাব: 28 জন ক্রিকেট খেলে, 24 জন ফুটবল খেলে, 20 জন দাবা খেলে, 10 জন ক্রিকেট ও ফুটবল দুটিই খেলে, 8 জন ফুটবল ও দাবা দুটিই খেলে, 7 জন দাবা ও ক্রিকেট দুটিই খেলে, 4 জন তিনটিই খেলে। কতজন তিনটির অন্তত একটি খেলে?'),
          steps: [
            t('Add the three groups: 28 + 24 + 20 = 72.', 'তিনটি দল যোগ করো: 28 + 24 + 20 = 72।'),
            t('Take away the three "both" numbers: 72 − 10 − 8 − 7 = 47.', 'তিনটি "দুটিই" বাদ দাও: 72 − 10 − 8 − 7 = 47।'),
            t('Add "all three" back: 47 + 4 = 51.', '"তিনটিই" ফেরত যোগ করো: 47 + 4 = 51।'),
          ],
          answer: t('51', '51 জন'),
        },
      ],
    },
    // ─────────────────────────── ADVANCED (difficulty 4-5) ───────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Fill the middle first', 'আগে মাঝখান ভরো'),
          body: t(
            r`A "both" number such as "14 like tea and coffee" **includes** those who like all three. Draw three circles and fill in this order:

1. all three (the middle);
2. each "both only" part = both − all three;
3. each "only" part = group − the parts already filled in that circle.

Then "exactly two" is the sum of the three "both only" parts, "at least two" adds the middle to it, and "exactly one" is the sum of the three "only" parts.`,
            r`"14 জন চা ও কফি দুটিই পছন্দ করে" ধরনের সংখ্যার মধ্যে তিনটিই পছন্দ করে যারা, তারাও **ধরা আছে**। তিনটি বৃত্ত এঁকে এই ক্রমে ভরো:

1. তিনটিই (মাঝের অংশ);
2. প্রতিটি "শুধু দুটি" অংশ = দুটিই − তিনটিই;
3. প্রতিটি "শুধু একটি" অংশ = দলের সংখ্যা − ওই বৃত্তে আগে ভরা অংশগুলি।

তখন "ঠিক দুটি" হল তিনটি "শুধু দুটি" অংশের যোগ, "অন্তত দুটি"-তে মাঝের অংশও যোগ হয়, আর "ঠিক একটি" হল তিনটি "শুধু একটি" অংশের যোগ।`,
          ),
        },
        {
          heading: t('Four shapes in one picture', 'এক ছবিতে চারটি আকৃতি'),
          body: t(
            r`Some pictures use a circle, a square, a triangle and a rectangle together. Do not try to see all parts at once. Go to the **first named shape**, look only at the numbers inside it, and for each one check the other named shapes: inside or outside? Tick the numbers that pass, then add. A shape that the question does not mention makes no difference.`,
            r`কিছু ছবিতে বৃত্ত, বর্গক্ষেত্র, ত্রিভুজ ও আয়তক্ষেত্র একসঙ্গে থাকে। সব অংশ একবারে দেখার চেষ্টা কোরো না। প্রশ্নে বলা **প্রথম আকৃতিটিতে** যাও, শুধু তার ভিতরের সংখ্যাগুলি দেখো, আর প্রতিটির জন্য অন্য বলা আকৃতিগুলি মিলিয়ে নাও: ভিতরে না বাইরে? যেগুলি মেলে সেগুলিতে টিক দিয়ে যোগ করো। প্রশ্নে যে আকৃতির কথা নেই, সেটি কোনো তফাত করে না।`,
          ),
        },
      ],
      examples: [
        {
          question: t('In a group of residents, 14 read both newspaper X and newspaper Y, 11 read both newspaper Y and newspaper Z, 9 read both newspaper Z and newspaper X, 5 read all three. How many read exactly two of the three?', 'একদল বাসিন্দা নিয়ে হিসাব: 14 জন X পত্রিকা ও Y পত্রিকা দুটিই পড়ে, 11 জন Y পত্রিকা ও Z পত্রিকা দুটিই পড়ে, 9 জন Z পত্রিকা ও X পত্রিকা দুটিই পড়ে, 5 জন তিনটিই পড়ে। কতজন তিনটির ঠিক দুটি পড়ে?'),
          steps: [
            t('Each "both" number contains the 5 who read all three.', 'প্রতিটি "দুটিই" সংখ্যার মধ্যে তিনটি পড়া 5 জন আছে।'),
            t('Both only: 14 − 5 = 9, 11 − 5 = 6, 9 − 5 = 4.', 'শুধু দুটি: 14 − 5 = 9, 11 − 5 = 6, 9 − 5 = 4।'),
            t('Exactly two = 9 + 6 + 4 = 19.', 'ঠিক দুটি = 9 + 6 + 4 = 19।'),
          ],
          answer: t('19', '19 জন'),
        },
        {
          question: t('In a survey of 100 people, 42 like tea, 35 like coffee, 30 like milk, 14 like both tea and coffee, 12 like both coffee and milk, 10 like both milk and tea, 6 like all three. How many do not like any of the three?', '100 জন মানুষের উপর সমীক্ষা করে দেখা গেল, 42 জন চা পছন্দ করে, 35 জন কফি পছন্দ করে, 30 জন দুধ পছন্দ করে, 14 জন চা ও কফি দুটিই পছন্দ করে, 12 জন কফি ও দুধ দুটিই পছন্দ করে, 10 জন দুধ ও চা দুটিই পছন্দ করে, 6 জন তিনটিই পছন্দ করে। কতজন তিনটির কোনোটিই পছন্দ করে না?'),
          steps: [
            t('At least one = 42 + 35 + 30 − 14 − 12 − 10 + 6 = 77.', 'অন্তত একটি = 42 + 35 + 30 − 14 − 12 − 10 + 6 = 77।'),
            t('None = 100 − 77 = 23.', 'কোনোটিই নয় = 100 − 77 = 23।'),
          ],
          answer: t('23', '23 জন'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('How to attack a Venn question', 'ভেন চিত্রের প্রশ্ন কীভাবে ধরবে'),
    sections: [
      { heading: t('1. See what is asked', '1. কী চাইছে দেখো'), body: t('Is it a picture to choose, a number to read, a part to name, or a count from a story?', 'ছবি বাছতে হবে, সংখ্যা পড়তে হবে, কোনো অংশের নাম বলতে হবে, নাকি গল্প থেকে গুনতে হবে?') },
      { heading: t('2. Choosing a picture', '2. ছবি বাছা'), body: t('Write the three pairs as inside, cutting or apart. Drop every picture that breaks even one of them.', 'তিনটি জোড়া লেখো: ভিতরে, ছেদ, না আলাদা। একটিও না মিললে সেই ছবি বাদ।') },
      { heading: t('3. Reading a picture', '3. ছবি পড়া'), body: t('Read the legend first: which shape stands for which group. Then test each number: inside or outside each named shape.', 'আগে পড়ে নাও কোন আকৃতি কোন দল। তারপর প্রতিটি সংখ্যা যাচাই করো: বলা আকৃতির ভিতরে, না বাইরে।') },
      { heading: t('4. Watch the small words', '4. ছোট শব্দগুলি লক্ষ করো'), body: t('"Only", "both", "exactly two", "at least two", "neither" and "in all" each pick different parts.', '"শুধু", "দুটিই", "ঠিক দুটি", "অন্তত দুটি", "কোনোটিই নয়" আর "মোট": প্রতিটি আলাদা অংশ বেছে নেয়।') },
      { heading: t('5. Word problems', '5. গল্পের অঙ্ক'), body: t('Draw the circles, fill the middle first and then move outwards. Check that the parts add up to the total.', 'বৃত্ত আঁকো, আগে মাঝখান ভরো, তারপর বাইরের দিকে যাও। শেষে দেখো অংশগুলি যোগ করলে মোট মিলছে কি না।') },
    ],
  },
  practice: {
    question: t('Out of 60 children, 35 like mangoes, 28 like bananas, 8 like neither mangoes nor bananas. How many like both mangoes and bananas?', 'মোট 60 জন শিশুর মধ্যে, 35 জন আম পছন্দ করে, 28 জন কলা পছন্দ করে, 8 জন আম বা কলা কোনোটিই পছন্দ করে না। কতজন আম ও কলা দুটিই পছন্দ করে?'),
    steps: [
      t('At least one = 60 − 8 = 52.', 'অন্তত একটি = 60 − 8 = 52।'),
      t('Both = 35 + 28 − 52 = 11.', 'দুটিই = 35 + 28 − 52 = 11।'),
    ],
    answer: t('11', '11 জন'),
  },
  rules: [
    { label: t('Two groups: at least one', 'দুই দল: অন্তত একটি'), latex: r`n(A \cup B) = n(A) + n(B) - n(A \cap B)`, explain: t('The common part is in both numbers, so take it away once.', 'সাধারণ অংশ দুটি সংখ্যাতেই আছে, তাই একবার বাদ দাও।') },
    { label: t('Neither', 'কোনোটিই নয়'), latex: r`\text{Neither} = \text{Total} - n(A \cup B)`, explain: t('Whoever is not in at least one group is in none.', 'যে অন্তত একটি দলে নেই, সে কোনো দলেই নেই।') },
    { label: t('Three groups: at least one', 'তিন দল: অন্তত একটি'), latex: r`n(A \cup B \cup C) = n(A)+n(B)+n(C) - n(A\cap B) - n(B\cap C) - n(C\cap A) + n(A\cap B\cap C)`, explain: t('Add the groups, take away the pairs, add back all three.', 'দলগুলি যোগ করো, জোড়াগুলি বাদ দাও, তিনটিই ফেরত যোগ করো।') },
    { label: t('Exactly two', 'ঠিক দুটি'), latex: r`(\text{sum of the three "both"}) - 3 \times (\text{all three})`, explain: t('All three sits inside every "both" number.', 'তিনটিতে থাকারা প্রতিটি "দুটিই" সংখ্যার ভিতরে আছে।') },
  ],
  tips: [
    t('"Both tea and coffee" includes those who also like milk; "tea and coffee but not milk" does not.', '"চা ও কফি দুটিই" বললে দুধ পছন্দ করা লোকও ধরা হয়; "চা ও কফি কিন্তু দুধ নয়" বললে হয় না।'),
    t('The size of a circle does not show how many members a group has; only inside, cutting and apart matter.', 'বৃত্ত বড় না ছোট তা দিয়ে সদস্যসংখ্যা বোঝায় না; কেবল ভিতরে, ছেদ আর আলাদা দেখো।'),
    t('Think of the groups as they really are: "some doctors are women" is enough to make the circles cut.', 'দলগুলি বাস্তবে যেমন, তেমনই ভাবো: "কিছু ডাক্তার মহিলা" হলেই বৃত্ত দুটি ছেদ করবে।'),
    t('After filling every part, add them once to check the total.', 'সব অংশ ভরার পর একবার যোগ করে মোট মিলিয়ে নাও।'),
  ],
};
