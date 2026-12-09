'use strict';

// Chapter lesson: Seating Arrangement. Format: see ../validate.js.
// Every puzzle below was brute-force checked (all permutations) for a unique answer.
const r = String.raw;
const t = (en, bn) => ({ en, bn });
const code = (s) => '\n```\n' + s + '\n```\n';

// ASCII pictures (language-neutral, shared by en and bn).
const ROW_NORTH = code(`            ^ N
  [1]  [2]  [3]  [4]  [5]
   D    A    C    E    B
   ^    ^    ^    ^    ^`);
const ROW_SOUTH = code(`  [1]  [2]  [3]  [4]
   P    Q    S    R
   v    v    v    v`);
const CIRCLE_6 = code(`          1
     6         2
     5         3
          4

  1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 1`);
const SQUARE_4 = code(`        B
   C         A
        D`);
const CIRCLE_I1 = code(`          A
     B         E
     F         C
          D`);
const CIRCLE_OUT = code(`          A
     D         B
      C       E`);
const MIXED_ROW = code(`  W                    E
  [1]   [2]   [3]   [4]
   Q     P     S     R
   ^     v     ^     v`);
const CIRCLE_8 = code(`           P
      S         V
    Q             U
      W         R
           T`);
const ROW_A2 = code(`  [1]  [2]  [3]  [4]  [5]  [6]  [7]
   F    G    C    A    E    B    D
   ^    ^    ^    ^    ^    ^    ^`);

module.exports = {
  subject: 'reasoning',
  topic: 'seating_arrangement',
  title: t('Seating Arrangement', 'বসার বিন্যাস'),
  emoji: '🪑',
  intro: t(
    'Friends sit in a row at a cinema, or around a round table at a wedding feast. A seating puzzle gives a few clues about who sits where, and you must find the full order. With a neat drawing and the clues used in the right order, every such puzzle becomes easy.',
    'সিনেমা হলে বন্ধুরা এক সারিতে বসে, বিয়েবাড়িতে গোল টেবিল ঘিরে খেতে বসে। বসার বিন্যাসের ধাঁধায় কে কোথায় বসেছে তার কয়েকটা সূত্র দেওয়া থাকে, আর পুরো ক্রমটা বের করতে হয়। পরিষ্কার একটা ছবি এঁকে, ঠিক ক্রমে সূত্রগুলো লাগালে এমন সব ধাঁধাই সহজ হয়ে যায়।',
  ),
  levels: [
    // ─────────────────────────── BASIC ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('Whose left, whose right?', 'কার বাঁ, কার ডান?'),
          body: t(
            r`Always use the **left and right of the person sitting**, not your own.

**Row facing North:** you stand behind them and look the same way. Their left is your left. Number the seats $1, 2, 3, \dots$ from your left: moving **right** means a **bigger** number.
${ROW_NORTH}
**Row facing South:** they face you. Their right is on **your left**. So for them, **right = smaller** seat number and **left = bigger** seat number.
${ROW_SOUTH}
Here P sits at their **right end** (seat 1), and R at their **left end** (seat 4).`,
            r`সবসময় **যে বসে আছে তার বাঁ-ডান** ধরবে, নিজের নয়।

**উত্তরমুখী সারি:** তুমি তাদের পিছনে দাঁড়িয়ে একই দিকে তাকিয়ে আছ। তাদের বাঁ আর তোমার বাঁ একই। তোমার বাঁ দিক থেকে আসনে $1, 2, 3, \dots$ নম্বর দাও: **ডানে** গেলে নম্বর **বাড়ে**।
${ROW_NORTH}
**দক্ষিণমুখী সারি:** তারা তোমার দিকে মুখ করে আছে। তাদের ডান হাত পড়ে **তোমার বাঁ দিকে**। তাই তাদের কাছে **ডান = ছোটো নম্বর**, **বাঁ = বড়ো নম্বর**।
${ROW_SOUTH}
এখানে P বসে তাদের **ডান প্রান্তে** (আসন 1), আর R তাদের **বাঁ প্রান্তে** (আসন 4)।`,
          ),
        },
        {
          heading: t('The position words', 'অবস্থান বোঝানোর শব্দগুলো'),
          body: t(
            r`- **Immediate left / right**: the very next seat on that side, nobody in between.
- **Second to the right of A**: skip one seat. Exactly **one** person sits between them. (Third to the right: two between.)
- **Between**: count only the people strictly between. The two named people are **not** counted. Seats $2$ and $6$ have $6 - 2 - 1 = 3$ people between.
- **At the ends**: the first or the last seat of a row. A circle has no ends.
- **Next to / neighbour**: immediate left **or** immediate right. Either side is possible, so keep both in mind.
- **Middle**: in a row of $5$, seat $3$; in a row of $7$, seat $4$.`,
            r`- **ঠিক বাঁ / ঠিক ডান**: সেই দিকের একেবারে পাশের আসন, মাঝে কেউ নেই।
- **A-এর ডান দিকে দ্বিতীয়**: একটা আসন বাদ দিয়ে পরেরটা। তাদের মাঝে ঠিক **একজন** বসে। (ডান দিকে তৃতীয় হলে মাঝে দুজন।)
- **মাঝে (between)**: শুধু দুজনের মাঝখানে যারা আছে তাদের গোনো। যে দুজনের নাম দেওয়া, তাদের **গোনা হয় না**। আসন $2$ আর $6$-এর মাঝে $6 - 2 - 1 = 3$ জন।
- **প্রান্তে**: সারির প্রথম বা শেষ আসন। গোল টেবিলে কোনো প্রান্ত নেই।
- **পাশে / প্রতিবেশী**: ঠিক বাঁ **অথবা** ঠিক ডান। দুদিকই হতে পারে, তাই দুটো সম্ভাবনাই মাথায় রাখো।
- **মাঝখানে**: 5 জনের সারিতে আসন $3$; 7 জনের সারিতে আসন $4$।`,
          ),
        },
        {
          heading: t('Rank in a row', 'সারিতে স্থান (র‍্যাঙ্ক)'),
          body: t(
            r`"Ravi is $7$th from the left and $12$th from the right." Counting from the left reaches Ravi after $7$ people, counting from the right after $12$. Ravi is counted **twice**, so

$$\text{Total} = 7 + 12 - 1 = 18$$

Turn it around: position from the other end $=$ Total $-$ given position $+ 1$.`,
            r`"রবি বাঁ দিক থেকে $7$ম আর ডান দিক থেকে $12$তম।" বাঁ দিক থেকে গুনলে $7$ জনে রবি, ডান দিক থেকে গুনলে $12$ জনে রবি। রবিকে **দুবার** গোনা হল, তাই

$$\text{মোট} = 7 + 12 - 1 = 18$$

উল্টো দিকেও কাজ করে: অন্য প্রান্ত থেকে অবস্থান $=$ মোট $-$ দেওয়া অবস্থান $+ 1$।`,
          ),
        },
      ],
      examples: [
        {
          question: t('In a row of students, Ravi is 7th from the left and 12th from the right. How many students are in the row?', 'ছাত্রদের একটি সারিতে রবি বাঁ দিক থেকে 7ম আর ডান দিক থেকে 12তম। সারিতে মোট কতজন ছাত্র?'),
          given: t('Ravi: 7th from the left, 12th from the right.', 'রবি: বাঁ দিক থেকে 7ম, ডান দিক থেকে 12তম।'),
          find: t('The total number of students.', 'মোট ছাত্রসংখ্যা।'),
          method: t('Add both positions and subtract 1, because Ravi is counted in both.', 'দুটো অবস্থান যোগ করে 1 বাদ দাও, কারণ রবিকে দুবার গোনা হয়েছে।'),
          steps: [
            t(r`Total $= 7 + 12 - 1$.`, r`মোট $= 7 + 12 - 1$।`),
            t(r`$= 18$. Check: $6$ students to his left, $11$ to his right, plus Ravi: $6 + 11 + 1 = 18$.`, r`$= 18$। যাচাই: রবির বাঁয়ে $6$ জন, ডানে $11$ জন, আর রবি নিজে: $6 + 11 + 1 = 18$।`),
          ],
          answer: t('18 students', '18 জন ছাত্র'),
          why: t('The 7 from the left and the 12 from the right both include Ravi, so adding them counts him twice.', 'বাঁ দিকের 7 আর ডান দিকের 12, দুটোর মধ্যেই রবি আছে; যোগ করলে তাকে দুবার গোনা হয়।'),
        },
        {
          question: t('In a row of 25 children, Mina is 9th from the left. What is her position from the right?', '25 জন শিশুর একটি সারিতে মিনা বাঁ দিক থেকে 9ম। ডান দিক থেকে তার অবস্থান কত?'),
          given: t('Total = 25; Mina is 9th from the left.', 'মোট = 25; মিনা বাঁ দিক থেকে 9ম।'),
          find: t('Mina’s position from the right end.', 'ডান প্রান্ত থেকে মিনার অবস্থান।'),
          method: t('Position from the other end = Total − given position + 1.', 'অন্য প্রান্ত থেকে অবস্থান = মোট − দেওয়া অবস্থান + 1।'),
          steps: [
            t(r`From the right $= 25 - 9 + 1$.`, r`ডান দিক থেকে $= 25 - 9 + 1$।`),
            t(r`$= 17$th.`, r`$= 17$তম।`),
          ],
          answer: t('17th from the right', 'ডান দিক থেকে 17তম'),
          why: t('9 + 17 − 1 = 25, so the total formula checks out. Forgetting the +1 gives the wrong option 16th.', '9 + 17 − 1 = 25, মোটের সূত্রে মিলে গেল। +1 ভুলে গেলে ভুল বিকল্প 16তম আসে।'),
        },
        {
          question: t('Five friends A, B, C, D and E sit in a row facing North. C is in the middle. A is to the immediate left of C. B is at the right end. E is to the immediate right of C. Who is at the left end?', 'পাঁচ বন্ধু A, B, C, D ও E উত্তর দিকে মুখ করে এক সারিতে বসে আছে। C মাঝখানে। A, C-এর ঠিক বাঁ পাশে। B ডান প্রান্তে। E, C-এর ঠিক ডান পাশে। বাঁ প্রান্তে কে?'),
          given: t('5 people facing North; C middle, A immediate left of C, B right end, E immediate right of C.', '5 জন উত্তরমুখী; C মাঝখানে, A ঠিক C-এর বাঁয়ে, B ডান প্রান্তে, E ঠিক C-এর ডানে।'),
          find: t('The person at the left end.', 'বাঁ প্রান্তে বসা লোকটি।'),
          method: t('Draw seats 1 to 5 from the left; facing North, left means a smaller number.', 'বাঁ থেকে 1 থেকে 5 আসন আঁকো; উত্তরমুখী হলে বাঁ মানে ছোটো নম্বর।'),
          steps: [
            t('C in the middle: seat 3. B at the right end: seat 5.', 'C মাঝখানে: আসন 3। B ডান প্রান্তে: আসন 5।'),
            t('A immediate left of C: seat 2. E immediate right of C: seat 4.', 'A ঠিক C-এর বাঁয়ে: আসন 2। E ঠিক C-এর ডানে: আসন 4।'),
            t(r`Only seat 1 is left, so D sits there.${ROW_NORTH}`, r`শুধু আসন 1 বাকি, তাই সেখানে D।${ROW_NORTH}`),
          ],
          answer: t('D', 'উত্তর: D'),
          why: t('Each clue fixed exactly one seat, so the last empty seat must belong to the last person.', 'প্রতিটা সূত্র একটা করে আসন পাকা করেছে, তাই শেষ ফাঁকা আসনটা শেষ লোকেরই।'),
        },
        {
          question: t('Four friends P, Q, R and S sit in a row facing South. P sits at the right end. Q is to the immediate left of P. S is not at an end. Who sits at the left end?', 'চার বন্ধু P, Q, R ও S দক্ষিণ দিকে মুখ করে এক সারিতে বসে আছে। P ডান প্রান্তে। Q, P-এর ঠিক বাঁ পাশে। S কোনো প্রান্তে নেই। বাঁ প্রান্তে কে?'),
          given: t('4 people facing South; P right end, Q immediate left of P, S not at an end.', '4 জন দক্ষিণমুখী; P ডান প্রান্তে, Q ঠিক P-এর বাঁয়ে, S প্রান্তে নয়।'),
          find: t('The person at their left end.', 'তাদের বাঁ প্রান্তে বসা লোকটি।'),
          method: t('They face you, so their right end is on your left. Number seats from your left and flip left/right.', 'তারা তোমার দিকে মুখ করে আছে, তাই তাদের ডান প্রান্ত তোমার বাঁ দিকে। তোমার বাঁ থেকে নম্বর দাও আর বাঁ-ডান উল্টে নাও।'),
          steps: [
            t('Their right end is seat 1 on your paper: P = 1.', 'তাদের ডান প্রান্ত কাগজে আসন 1: P = 1।'),
            t('Their left is a bigger number: Q = 2. S is not at an end: S = 3. R = 4.', 'তাদের বাঁ মানে বড়ো নম্বর: Q = 2। S প্রান্তে নয়: S = 3। R = 4।'),
            t(r`Their left end is seat 4.${ROW_SOUTH}`, r`তাদের বাঁ প্রান্ত হল আসন 4।${ROW_SOUTH}`),
          ],
          answer: t('R', 'উত্তর: R'),
          why: t('For people facing South, their right and left are the reverse of yours, so their left end is the seat on your right.', 'দক্ষিণমুখী লোকেদের বাঁ-ডান তোমার উল্টো, তাই তাদের বাঁ প্রান্ত তোমার ডান দিকের আসন।'),
        },
        {
          question: t('Six people sit in a row facing North in this order from the left: A, B, C, D, E, F. How many people sit between B and F?', 'ছয় জন উত্তরমুখী হয়ে এক সারিতে বাঁ থেকে এই ক্রমে বসে: A, B, C, D, E, F। B আর F-এর মাঝে কতজন বসে?'),
          given: t('B is in seat 2 and F is in seat 6.', 'B আছে আসন 2-এ, F আছে আসন 6-এ।'),
          find: t('The number of people strictly between B and F.', 'B আর F-এর ঠিক মাঝখানে কতজন।'),
          method: t('People between = difference of seat numbers − 1.', 'মাঝের লোক = আসন নম্বরের পার্থক্য − 1।'),
          steps: [
            t(r`People between $= 6 - 2 - 1 = 3$.`, r`মাঝের লোক $= 6 - 2 - 1 = 3$।`),
            t('They are C, D and E.', 'তারা হল C, D আর E।'),
          ],
          answer: t('3 people', '3 জন'),
          why: t('"Between" never counts B and F themselves; the difference 4 would include F, so subtract 1.', '"মাঝে" বললে B আর F নিজেদের গোনা হয় না; পার্থক্য 4-এর মধ্যে F ধরা আছে, তাই 1 বাদ।'),
        },
        {
          question: t('Six people sit in a row facing North in this order from the left: P, Q, R, S, T, U. Who sits second to the right of Q?', 'ছয় জন উত্তরমুখী হয়ে এক সারিতে বাঁ থেকে এই ক্রমে বসে: P, Q, R, S, T, U। Q-এর ডান দিকে দ্বিতীয় স্থানে কে?'),
          given: t('Q is in seat 2; everyone faces North.', 'Q আছে আসন 2-এ; সবাই উত্তরমুখী।'),
          find: t('The person second to the right of Q.', 'Q-এর ডান দিকে দ্বিতীয় জন।'),
          method: t('Facing North, right = bigger number; second to the right = seat number + 2.', 'উত্তরমুখী হলে ডান = বড়ো নম্বর; ডান দিকে দ্বিতীয় = আসন নম্বর + 2।'),
          steps: [
            t('Seat of Q = 2, so the seat we want = 2 + 2 = 4.', 'Q-এর আসন 2, তাই দরকারি আসন = 2 + 2 = 4।'),
            t('Seat 4 is S. (R is immediately right, not second.)', 'আসন 4-এ S। (R হল ঠিক ডানে, দ্বিতীয় নয়।)'),
          ],
          answer: t('S', 'উত্তর: S'),
          why: t('Exactly one person (R) sits between Q and S, which is what "second to the right" means.', 'Q আর S-এর মাঝে ঠিক একজন (R), "ডান দিকে দ্বিতীয়"-র মানে এটাই।'),
        },
        {
          question: t('Four friends A, B, C and D sit around a square table facing the centre. A is to the immediate left of B. C sits opposite A. Who is to the immediate right of B?', 'চার বন্ধু A, B, C ও D একটি বর্গাকার টেবিল ঘিরে কেন্দ্রের দিকে মুখ করে বসে আছে। A, B-এর ঠিক বাঁ পাশে। C, A-এর মুখোমুখি। B-এর ঠিক ডান পাশে কে?'),
          given: t('4 people facing the centre; A immediate left of B; C opposite A.', '4 জন কেন্দ্রমুখী; A ঠিক B-এর বাঁয়ে; C, A-এর মুখোমুখি।'),
          find: t('The person to B’s immediate right.', 'B-এর ঠিক ডানে কে।'),
          method: t('Facing the centre, left = clockwise and right = anticlockwise. Put B at the top first.', 'কেন্দ্রমুখী হলে বাঁ = ঘড়ির কাঁটার দিকে, ডান = ঘড়ির কাঁটার উল্টো দিকে। আগে B-কে ওপরে বসাও।'),
          steps: [
            t('B at the top. B’s left is the clockwise seat: A on the right side of the paper.', 'B ওপরে। B-এর বাঁ মানে ঘড়ির কাঁটার দিকের আসন: কাগজের ডান দিকে A।'),
            t(r`C is opposite A, on the left side of the paper; D takes the bottom.${SQUARE_4}`, r`C বসে A-এর মুখোমুখি, কাগজের বাঁ দিকে; নীচের আসনে D।${SQUARE_4}`),
            t('B’s right is the anticlockwise seat: C.', 'B-এর ডান মানে ঘড়ির কাঁটার উল্টো দিকের আসন: C।'),
          ],
          answer: t('C', 'উত্তর: C'),
          why: t('Imagine sitting at B’s seat looking at the centre: your left hand points clockwise, your right hand anticlockwise.', 'নিজেকে B-এর আসনে কেন্দ্রের দিকে তাকিয়ে কল্পনা করো: বাঁ হাত যায় ঘড়ির কাঁটার দিকে, ডান হাত উল্টো দিকে।'),
        },
        {
          question: t('Five friends A, B, C, D and E sit in a row facing North. A and B sit at the two ends. C sits next to A. D sits next to B. Who sits in the middle?', 'পাঁচ বন্ধু A, B, C, D ও E উত্তরমুখী হয়ে এক সারিতে বসে। A আর B দুই প্রান্তে। C, A-এর পাশে বসে। D, B-এর পাশে বসে। মাঝখানে কে বসে?'),
          given: t('A and B at the ends (which end is not said); C next to A; D next to B.', 'A আর B দুই প্রান্তে (কে কোন প্রান্তে বলা নেই); C, A-এর পাশে; D, B-এর পাশে।'),
          find: t('The person in seat 3.', 'আসন 3-এ কে।'),
          method: t('Make two cases for the ends, finish both, and see what is the same in both.', 'প্রান্ত নিয়ে দুটো কেস বানাও, দুটোই শেষ করো, দেখো কী দুটোতেই একই।'),
          steps: [
            t('Case 1: A = 1, B = 5. Then C = 2, D = 4, E = 3. Row: A C E D B.', 'কেস 1: A = 1, B = 5। তাহলে C = 2, D = 4, E = 3। সারি: A C E D B।'),
            t('Case 2: B = 1, A = 5. Then D = 2, C = 4, E = 3. Row: B D E C A.', 'কেস 2: B = 1, A = 5। তাহলে D = 2, C = 4, E = 3। সারি: B D E C A।'),
            t('E is in the middle in both cases.', 'দুটো কেসেই E মাঝখানে।'),
          ],
          answer: t('E', 'উত্তর: E'),
          why: t('The full order is not fixed, but the question can still be answered because the middle seat is the same in every possible case.', 'পুরো ক্রম ঠিক হয়নি, তবু উত্তর দেওয়া যায়, কারণ সব সম্ভাব্য কেসেই মাঝের আসনে একই লোক।'),
        },
        {
          question: t('In a row of 30 people, A is 10th from the left and B is 12th from the right. How many people sit between A and B?', '30 জনের একটি সারিতে A বাঁ দিক থেকে 10ম আর B ডান দিক থেকে 12তম। A আর B-এর মাঝে কতজন?'),
          given: t('Total 30; A 10th from left; B 12th from right.', 'মোট 30; A বাঁ থেকে 10ম; B ডান থেকে 12তম।'),
          find: t('The number of people between A and B.', 'A আর B-এর মাঝের লোকসংখ্যা।'),
          method: t('Bring both to the same end (the left), then use difference − 1.', 'দুজনকেই একই প্রান্ত (বাঁ) থেকে মাপো, তারপর পার্থক্য − 1।'),
          steps: [
            t(r`B from the left $= 30 - 12 + 1 = 19$th.`, r`বাঁ থেকে B $= 30 - 12 + 1 = 19$তম।`),
            t(r`Between $= 19 - 10 - 1 = 8$.`, r`মাঝে $= 19 - 10 - 1 = 8$।`),
          ],
          answer: t('8 people', '8 জন'),
          why: t('Positions from different ends cannot be subtracted directly; first measure both from the same end.', 'দুই আলাদা প্রান্ত থেকে মাপা অবস্থান সরাসরি বিয়োগ করা যায় না; আগে দুটোকেই এক প্রান্ত থেকে মাপো।'),
        },
        {
          question: t('In a row, Ravi is 11th from the left. Mohan sits 4th to the right of Ravi and is 8th from the right end. How many people are in the row? (All face North.)', 'একটি সারিতে রবি বাঁ দিক থেকে 11তম। মোহন রবির ডান দিকে 4র্থ স্থানে বসে, আর ডান প্রান্ত থেকে সে 8ম। সারিতে মোট কতজন? (সবাই উত্তরমুখী।)'),
          given: t('Ravi 11th from left; Mohan 4 seats to Ravi’s right; Mohan 8th from right.', 'রবি বাঁ থেকে 11তম; মোহন রবির ডানে 4 আসন পরে; মোহন ডান থেকে 8ম।'),
          find: t('The total number of people.', 'মোট লোকসংখ্যা।'),
          method: t('Find Mohan’s position from the left, then Total = L + R − 1.', 'বাঁ থেকে মোহনের অবস্থান বের করো, তারপর মোট = L + R − 1।'),
          steps: [
            t(r`Mohan from the left $= 11 + 4 = 15$th.`, r`বাঁ থেকে মোহন $= 11 + 4 = 15$তম।`),
            t(r`Total $= 15 + 8 - 1 = 22$.`, r`মোট $= 15 + 8 - 1 = 22$।`),
          ],
          answer: t('22 people', '22 জন'),
          why: t('Now one person (Mohan) has a position from both ends, so the basic total formula works.', 'এবার একজনের (মোহন) দুই প্রান্ত থেকেই অবস্থান জানা, তাই মোটের সাধারণ সূত্র খাটে।'),
        },
      ],
    },
    // ─────────────────────── INTERMEDIATE ───────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Circles: facing the centre or facing out', 'গোল টেবিল: কেন্দ্রমুখী না বাইরের দিকে মুখ'),
          body: t(
            r`Number the seats going **clockwise**. In a circle any seat can be seat 1, so put the first person anywhere.
${CIRCLE_6}
- **Facing the centre:** left $=$ clockwise (next number), right $=$ anticlockwise (previous number).
- **Facing outward:** it flips. Right $=$ clockwise, left $=$ anticlockwise.
- With $6$ people, seat $k$ is **opposite** seat $k + 3$ (going round: seat $5$ faces seat $2$). With $n$ people (even), opposite $= n/2$ seats away.`,
            r`আসনগুলোতে **ঘড়ির কাঁটার দিকে** নম্বর দাও। গোল টেবিলে যেকোনো আসনকেই 1 ধরা যায়, তাই প্রথম লোকটিকে যেখানে খুশি বসাও।
${CIRCLE_6}
- **কেন্দ্রমুখী:** বাঁ $=$ ঘড়ির কাঁটার দিকে (পরের নম্বর), ডান $=$ ঘড়ির কাঁটার উল্টো দিকে (আগের নম্বর)।
- **বাইরের দিকে মুখ:** উল্টে যায়। ডান $=$ ঘড়ির কাঁটার দিকে, বাঁ $=$ উল্টো দিকে।
- 6 জন থাকলে আসন $k$-এর **মুখোমুখি** আসন $k + 3$ (6 পেরোলে আবার 1 থেকে গোনো: আসন $5$-এর মুখোমুখি আসন $2$)। $n$ জন (জোড়) থাকলে মুখোমুখি লোক $n/2$ আসন দূরে।`,
          ),
        },
        {
          heading: t('Rows where some face North and some face South', 'সারিতে কেউ উত্তরমুখী, কেউ দক্ষিণমুখী'),
          body: t(
            r`Number seats from West to East and draw an arrow on each person: $\uparrow$ North, $\downarrow$ South.

- North-facing person: right $=$ bigger number.
- South-facing person: right $=$ smaller number.

Always use the direction of the person the clue is **about**: "X is to the immediate left of P" uses **P's** direction.
${MIXED_ROW}`,
            r`পশ্চিম থেকে পূর্বে আসনে নম্বর দাও আর প্রত্যেকের ওপর তির আঁকো: $\uparrow$ উত্তর, $\downarrow$ দক্ষিণ।

- উত্তরমুখী লোক: ডান $=$ বড়ো নম্বর।
- দক্ষিণমুখী লোক: ডান $=$ ছোটো নম্বর।

সূত্রটা **যার সাপেক্ষে**, সবসময় তার মুখের দিক ধরবে: "X, P-এর ঠিক বাঁ পাশে" হলে **P-এর** দিক দেখতে হবে।
${MIXED_ROW}`,
          ),
        },
      ],
      examples: [
        {
          question: t('Six friends A, B, C, D, E and F sit around a round table facing the centre. A sits opposite D. B is to the immediate right of A. C is to the immediate right of D. F is not next to A. Who sits opposite E?', 'ছয় বন্ধু A, B, C, D, E ও F একটি গোল টেবিল ঘিরে কেন্দ্রের দিকে মুখ করে বসে আছে। A, D-এর মুখোমুখি। B, A-এর ঠিক ডান পাশে। C, D-এর ঠিক ডান পাশে। F, A-এর পাশে বসে না। E-এর মুখোমুখি কে?'),
          steps: [
            t('Seats 1 to 6 clockwise. A = 1, so D (opposite) = 4.', 'ঘড়ির কাঁটার দিকে আসন 1 থেকে 6। A = 1, তাই মুখোমুখি D = 4।'),
            t('Right = anticlockwise (previous seat): B = 6 (right of A), C = 3 (right of D).', 'ডান = ঘড়ির কাঁটার উল্টো দিকে (আগের আসন): B = 6 (A-এর ডানে), C = 3 (D-এর ডানে)।'),
            t(r`Seats 2 and 5 are left. Seat 2 is next to A, so F = 5 and E = 2.${CIRCLE_I1}`, r`আসন 2 আর 5 বাকি। আসন 2, A-এর পাশে, তাই F = 5 আর E = 2।${CIRCLE_I1}`),
            t('Opposite seat 2 is seat 5: F.', 'আসন 2-এর মুখোমুখি আসন 5: F।'),
          ],
          answer: t('F', 'উত্তর: F'),
        },
        {
          question: t('Six people P, Q, R, S, T and U sit in a row facing North. R sits at the right end. Exactly three people sit between R and T. P is an immediate neighbour of T, but P is not at an end. S sits second to the right of P. Q sits somewhere to the left of U. Who sits to the immediate right of P?', 'ছয় জন P, Q, R, S, T ও U উত্তরমুখী হয়ে এক সারিতে বসে। R ডান প্রান্তে। R আর T-এর মাঝে ঠিক তিনজন। P, T-এর ঠিক পাশে বসে, কিন্তু P কোনো প্রান্তে নয়। S, P-এর ডান দিকে দ্বিতীয় স্থানে। Q, U-এর বাঁ দিকে কোথাও বসে। P-এর ঠিক ডান পাশে কে?'),
          steps: [
            t('Seats 1 to 6 from the left. R = 6. Three people between R and T, so T = 6 − 4 = 2.', 'বাঁ থেকে আসন 1 থেকে 6। R = 6। R আর T-এর মাঝে তিনজন, তাই T = 6 − 4 = 2।'),
            t('P is next to T (seat 1 or 3) but not at an end, so P = 3. S is second to the right of P: S = 5.', 'P, T-এর পাশে (আসন 1 বা 3), কিন্তু প্রান্তে নয়, তাই P = 3। S, P-এর ডান দিকে দ্বিতীয়: S = 5।'),
            t('Seats 1 and 4 remain; Q is left of U, so Q = 1, U = 4. Row: Q T P U S R.', 'আসন 1 আর 4 বাকি; Q, U-এর বাঁয়ে, তাই Q = 1, U = 4। সারি: Q T P U S R।'),
            t('Immediate right of P (seat 3) is seat 4: U.', 'P-এর (আসন 3) ঠিক ডানে আসন 4: U।'),
          ],
          answer: t('U', 'উত্তর: U'),
        },
        {
          question: t('Four friends P, Q, R and S sit in a row. Q and S face North; P and R face South. Q sits at one end. P sits to the immediate right of Q. R sits at an end. Who sits to the immediate left of P?', 'চার বন্ধু P, Q, R ও S এক সারিতে বসে। Q আর S উত্তরমুখী; P আর R দক্ষিণমুখী। Q এক প্রান্তে। P, Q-এর ঠিক ডান পাশে। R-ও এক প্রান্তে। P-এর ঠিক বাঁ পাশে কে?'),
          steps: [
            t('Seats 1 to 4 from West to East. Q faces North, so Q’s right is the bigger number. Q at an end with someone on its right means Q = 1, so P = 2.', 'পশ্চিম থেকে পূর্বে আসন 1 থেকে 4। Q উত্তরমুখী, তাই Q-এর ডান মানে বড়ো নম্বর। প্রান্তে বসে ডানে কাউকে পেতে হলে Q = 1, তাই P = 2।'),
            t('R is at the other end: R = 4, so S = 3.', 'R অন্য প্রান্তে: R = 4, তাই S = 3।'),
            t(r`P faces South, so P’s left is the **bigger** number: seat 3 = S.${MIXED_ROW}`, r`P দক্ষিণমুখী, তাই P-এর বাঁ মানে **বড়ো** নম্বর: আসন 3 = S।${MIXED_ROW}`),
          ],
          answer: t('S (not Q: Q is on P’s right, because P faces South)', 'S (Q নয়: P দক্ষিণমুখী, তাই Q আছে P-এর ডানে)'),
        },
        {
          question: t('Five friends A, B, C, D and E sit around a round table facing away from the centre. B is to the immediate right of A. C sits second to the left of A. D is not next to B. Who is to the immediate right of B?', 'পাঁচ বন্ধু A, B, C, D ও E একটি গোল টেবিল ঘিরে বাইরের দিকে মুখ করে বসে আছে। B, A-এর ঠিক ডান পাশে। C, A-এর বাঁ দিকে দ্বিতীয় স্থানে। D, B-এর পাশে নয়। B-এর ঠিক ডান পাশে কে?'),
          steps: [
            t('Facing outward: right = clockwise, left = anticlockwise. A at the top; B is the next seat clockwise.', 'বাইরের দিকে মুখ: ডান = ঘড়ির কাঁটার দিকে, বাঁ = উল্টো দিকে। A ওপরে; B ঘড়ির কাঁটার দিকে পরের আসনে।'),
            t('C is two seats anticlockwise from A. Two seats remain: one between B and C, one between C and A.', 'C, A থেকে উল্টো দিকে দুই আসন দূরে। বাকি দুটো আসন: একটা B আর C-এর মাঝে, একটা C আর A-এর মাঝে।'),
            t(r`D is not next to B, so D sits between C and A, and E sits between B and C.${CIRCLE_OUT}`, r`D, B-এর পাশে নয়, তাই D বসে C আর A-এর মাঝে, আর E বসে B আর C-এর মাঝে।${CIRCLE_OUT}`),
            t('B’s right is the next seat clockwise: E.', 'B-এর ডান মানে ঘড়ির কাঁটার দিকে পরের আসন: E।'),
          ],
          answer: t('E', 'উত্তর: E'),
        },
      ],
    },
    // ───────────────────────── ADVANCED ─────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Big puzzles: make cases, then kill them', 'বড়ো ধাঁধা: কেস বানাও, তারপর বাদ দাও'),
          body: t(
            r`Clerkship puzzles have $7$ or $8$ people and some clues that allow **two places**: "two people sit between A and F", "G is next to F", "only one person sits between U and P".

1. Place every **sure** clue first.
2. For a two-way clue, draw **Case 1** and **Case 2** side by side and continue both.
3. Each new clue either fits or breaks a case. A case that breaks even once is thrown out.
4. Usually exactly one case survives. Then answer every question from it.`,
            r`ক্লার্কশিপের ধাঁধায় $7$ বা $8$ জন থাকে, আর কিছু সূত্রে **দুটো জায়গা** সম্ভব: "A আর F-এর মাঝে দুজন", "G, F-এর পাশে", "U আর P-এর মাঝে মাত্র একজন"।

1. আগে সব **নিশ্চিত** সূত্র বসাও।
2. দুই-রকম হতে পারে এমন সূত্রে **কেস 1** আর **কেস 2** পাশাপাশি আঁকো, দুটোই এগিয়ে নাও।
3. প্রতিটা নতুন সূত্র কোনো কেসে মেলে, নয়তো ভেঙে দেয়। একবারও ভাঙলে সেই কেস বাতিল।
4. সাধারণত ঠিক একটা কেস টিকে থাকে। তখন সব প্রশ্নের উত্তর সেখান থেকে দাও।`,
          ),
        },
        {
          heading: t('Swapping places and rank puzzles', 'জায়গা বদল আর র‍্যাঙ্কের ধাঁধা'),
          body: t(
            r`When two people **interchange** seats, each takes the other's old position. So the new rank of one person is the old rank of the other.

If A is $p$th from the left and B is $q$th from the right, and they do not overlap with A to the left of B, then
$$\text{Total} = p + (\text{people between}) + q.$$`,
            r`দুজন **জায়গা বদল** করলে প্রত্যেকে অন্যজনের পুরোনো জায়গায় যায়। তাই একজনের নতুন স্থান = অন্যজনের পুরোনো স্থান।

A বাঁ থেকে $p$তম, B ডান থেকে $q$তম, A আছে B-এর বাঁয়ে আর দুজনের গোনা একে অন্যকে ছোঁয় না—তাহলে
$$\text{মোট} = p + (\text{মাঝের লোক}) + q$$`,
          ),
        },
      ],
      examples: [
        {
          question: t('Eight people P, Q, R, S, T, U, V and W sit around a round table facing the centre. P sits opposite T. Only one person sits between U and P (counting the shorter way). V sits to the immediate right of U. W sits opposite V. R sits to the immediate right of T. Q is not an immediate neighbour of P. U and R are immediate neighbours. (i) Who sits second to the left of R? (ii) Who sits opposite Q?', 'আট জন P, Q, R, S, T, U, V ও W একটি গোল টেবিল ঘিরে কেন্দ্রের দিকে মুখ করে বসে আছে। P, T-এর মুখোমুখি। U আর P-এর মাঝে মাত্র একজন (কাছের দিক দিয়ে গুনলে)। V, U-এর ঠিক ডান পাশে। W, V-এর মুখোমুখি। R, T-এর ঠিক ডান পাশে। Q, P-এর ঠিক পাশে বসে না। U আর R পাশাপাশি বসে। (i) R-এর বাঁ দিকে দ্বিতীয় স্থানে কে? (ii) Q-এর মুখোমুখি কে?'),
          steps: [
            t('Seats 0 to 7 clockwise; facing the centre, left = clockwise (+1), right = anticlockwise (−1). Sure clues: P = 0, T = 4 (opposite), R = 3 (right of T).', 'ঘড়ির কাঁটার দিকে আসন 0 থেকে 7; কেন্দ্রমুখী, তাই বাঁ = ঘড়ির কাঁটার দিকে (+1), ডান = উল্টো দিকে (−1)। নিশ্চিত সূত্র: P = 0, T = 4 (মুখোমুখি), R = 3 (T-এর ডানে)।'),
            t('One person between U and P: U = 2 or U = 6. Case 1: U = 2, V = 1 (right of U), W = 5 (opposite V). Case 2: U = 6, V = 5, W = 1.', 'U আর P-এর মাঝে একজন: U = 2 অথবা U = 6। কেস 1: U = 2, V = 1 (U-এর ডানে), W = 5 (V-এর মুখোমুখি)। কেস 2: U = 6, V = 5, W = 1।'),
            t('U and R (seat 3) are neighbours: true only in Case 1 (U = 2). Case 2 is thrown out.', 'U আর R (আসন 3) পাশাপাশি: শুধু কেস 1-এ সত্যি (U = 2)। কেস 2 বাতিল।'),
            t(r`Seats 6 and 7 remain for Q and S. Seat 7 is next to P, so Q = 6 and S = 7.${CIRCLE_8}`, r`আসন 6 আর 7 বাকি Q আর S-এর জন্য। আসন 7, P-এর পাশে, তাই Q = 6, S = 7।${CIRCLE_8}`),
            t('(i) Second to the left of R (seat 3) = seat 5 = W. (ii) Opposite Q (seat 6) = seat 2 = U.', '(i) R-এর (আসন 3) বাঁ দিকে দ্বিতীয় = আসন 5 = W। (ii) Q-এর (আসন 6) মুখোমুখি = আসন 2 = U।'),
          ],
          answer: t('(i) W (ii) U', 'উত্তর: (i) W (ii) U'),
        },
        {
          question: t('Seven people A, B, C, D, E, F and G sit in a row facing North. A sits exactly in the middle. Exactly two people sit between A and F. G is an immediate neighbour of F, and G is not at an end. C sits second to the left of E. B sits to the immediate left of D. D sits at one of the ends. (i) Who sits exactly between C and E? (ii) How many people sit between G and B?', 'সাত জন A, B, C, D, E, F ও G উত্তরমুখী হয়ে এক সারিতে বসে। A ঠিক মাঝখানে। A আর F-এর মাঝে ঠিক দুজন। G, F-এর ঠিক পাশে, আর G কোনো প্রান্তে নয়। C, E-এর বাঁ দিকে দ্বিতীয় স্থানে। B, D-এর ঠিক বাঁ পাশে। D কোনো এক প্রান্তে বসে। (i) C আর E-এর ঠিক মাঝে কে? (ii) G আর B-এর মাঝে কতজন?'),
          steps: [
            t('Seats 1 to 7 from the left. A = 4. Two people between A and F: F = 1 or F = 7.', 'বাঁ থেকে আসন 1 থেকে 7। A = 4। A আর F-এর মাঝে দুজন: F = 1 অথবা F = 7।'),
            t('G next to F but not at an end. Case 1: F = 1, G = 2. Case 2: F = 7, G = 6.', 'G, F-এর পাশে কিন্তু প্রান্তে নয়। কেস 1: F = 1, G = 2। কেস 2: F = 7, G = 6।'),
            t('D at an end. In Case 2 only seat 1 is free, so D = 1; but then B (immediate left of D) has no seat. Case 2 is thrown out.', 'D কোনো প্রান্তে। কেস 2-এ শুধু আসন 1 ফাঁকা, তাই D = 1; কিন্তু তাহলে D-এর ঠিক বাঁয়ে B-এর কোনো আসন থাকে না। কেস 2 বাতিল।'),
            t(r`Case 1: D = 7, B = 6. C and E take seats 3 and 5; C is second to the left of E, so C = 3, E = 5.${ROW_A2}`, r`কেস 1: D = 7, B = 6। C আর E পায় আসন 3 আর 5; C, E-এর বাঁ দিকে দ্বিতীয়, তাই C = 3, E = 5।${ROW_A2}`),
            t(r`(i) Between seats 3 and 5 is seat 4: A. (ii) G = 2, B = 6: $6 - 2 - 1 = 3$ people.`, r`(i) আসন 3 আর 5-এর মাঝে আসন 4: A। (ii) G = 2, B = 6: $6 - 2 - 1 = 3$ জন।`),
          ],
          answer: t('(i) A (ii) 3 people', '(i) A (ii) 3 জন'),
        },
        {
          question: t('In a row, A is 8th from the left and B is 12th from the right. When A and B interchange their places, A becomes 15th from the left. How many people are in the row?', 'একটি সারিতে A বাঁ দিক থেকে 8ম আর B ডান দিক থেকে 12তম। A আর B জায়গা বদল করলে A হয় বাঁ দিক থেকে 15তম। সারিতে মোট কতজন?'),
          steps: [
            t('After the swap A sits in B’s old seat, so B’s old seat is 15th from the left.', 'জায়গা বদলের পর A বসেছে B-এর পুরোনো আসনে, তাই B-এর পুরোনো আসন বাঁ থেকে 15তম।'),
            t('That same seat is 12th from the right.', 'সেই একই আসন ডান থেকে 12তম।'),
            t(r`Total $= 15 + 12 - 1 = 26$. (B is now 8th from the left.)`, r`মোট $= 15 + 12 - 1 = 26$। (B এখন বাঁ থেকে 8ম।)`),
          ],
          answer: t('26 people', '26 জন'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('A step-by-step plan for every seating puzzle', 'যেকোনো বসার ধাঁধার ধাপে ধাপে কৌশল'),
    sections: [
      { heading: t('1. Read the type and the facing', '১. ধরন আর মুখের দিক দেখো'), body: t('Row or circle? How many people? Facing North, South, the centre, or outward? Write the left/right rule for that case at the top of your paper.', 'সারি না গোল টেবিল? কতজন? উত্তরমুখী, দক্ষিণমুখী, কেন্দ্রমুখী না বাইরের দিকে মুখ? সেই অনুযায়ী বাঁ-ডানের নিয়মটা কাগজের ওপরে লিখে রাখো।') },
      { heading: t('2. Draw the frame', '২. কাঠামো আঁকো'), body: t('Draw numbered empty seats: 1, 2, 3 … from the left for a row, clockwise for a circle. Now "second to the right" becomes simple arithmetic like +2 or −2.', 'নম্বর দেওয়া ফাঁকা আসন আঁকো: সারিতে বাঁ থেকে 1, 2, 3 …, গোল টেবিলে ঘড়ির কাঁটার দিকে। এবার "ডান দিকে দ্বিতীয়" মানে শুধু +2 বা −2-এর হিসাব।') },
      { heading: t('3. Place the sure clues', '৩. নিশ্চিত সূত্র আগে বসাও'), body: t('Start with clues that name one exact seat: "at the right end", "in the middle", "third from the left", "opposite P". Then add clues joined to someone already placed.', 'যে সূত্রে একটা নির্দিষ্ট আসন বলা আছে সেগুলো দিয়ে শুরু করো: "ডান প্রান্তে", "মাঝখানে", "বাঁ থেকে তৃতীয়", "P-এর মুখোমুখি"। তারপর যারা বসে গেছে তাদের সঙ্গে জোড়া সূত্র লাগাও।') },
      { heading: t('4. Make cases for unsure clues', '৪. অনিশ্চিত সূত্রে কেস বানাও'), body: t('If a clue allows two seats ("at one of the ends", "next to F"), draw Case 1 and Case 2 and fill both. Do not guess one and hope.', 'কোনো সূত্রে দুটো আসন সম্ভব হলে ("কোনো এক প্রান্তে", "F-এর পাশে") কেস 1 আর কেস 2 এঁকে দুটোই ভরো। একটা আন্দাজ করে বসে থেকো না।') },
      { heading: t('5. Eliminate with the remaining clues', '৫. বাকি সূত্র দিয়ে বাদ দাও'), body: t('Negative clues ("D is not next to A") and leftover clues break the wrong cases. Keep the case that survives every clue.', 'নেতিবাচক সূত্র ("D, A-এর পাশে নয়") আর বাকি সূত্রগুলো ভুল কেস ভেঙে দেয়। যে কেস সব সূত্রে টিকে থাকে, সেটাই রাখো।') },
      { heading: t('6. Check, then answer', '৬. মিলিয়ে নিয়ে উত্তর দাও'), body: t('Read every clue once more against your final drawing. If two cases still survive, answer only if both give the same answer.', 'শেষ ছবির সঙ্গে প্রতিটা সূত্র আরেকবার মিলিয়ে পড়ো। দুটো কেস তখনও টিকে থাকলে, দুটোতে একই উত্তর এলে তবেই উত্তর দাও।') },
    ],
  },
  practice: {
    question: t('Six people P, Q, R, S, T and U sit around a circular table facing the centre. P sits opposite S. Q is to the immediate left of P. T is to the immediate left of S. U is not next to Q. Who sits to the immediate right of P?', 'ছয় জন P, Q, R, S, T ও U একটি গোল টেবিল ঘিরে কেন্দ্রের দিকে মুখ করে বসে আছে। P, S-এর মুখোমুখি। Q, P-এর ঠিক বাঁ পাশে। T, S-এর ঠিক বাঁ পাশে। U, Q-এর পাশে বসে না। P-এর ঠিক ডান পাশে কে?'),
    steps: [
      t('Seats 1 to 6 clockwise. P = 1, S = 4. Left = clockwise (next seat): Q = 2, T = 5.', 'ঘড়ির কাঁটার দিকে আসন 1 থেকে 6। P = 1, S = 4। বাঁ = ঘড়ির কাঁটার দিকে (পরের আসন): Q = 2, T = 5।'),
      t('Seats 3 and 6 remain. Seat 3 is next to Q, so U = 6 and R = 3.', 'আসন 3 আর 6 বাকি। আসন 3, Q-এর পাশে, তাই U = 6, R = 3।'),
      t('Right of P = anticlockwise neighbour = seat 6 = U.', 'P-এর ডান = ঘড়ির কাঁটার উল্টো দিকের পাশের জন = আসন 6 = U।'),
    ],
    answer: t('U', 'উত্তর: U'),
  },
  rules: [
    {
      label: t('Total from two ranks', 'দুই প্রান্তের অবস্থান থেকে মোট'),
      latex: r`\text{Total} = L + R - 1`,
      explain: t('L = position from the left, R = position from the right of the same person. Subtract 1 because that person is counted twice.', 'L = বাঁ থেকে অবস্থান, R = ডান থেকে অবস্থান (একই লোকের)। লোকটিকে দুবার গোনা হয় বলে 1 বাদ।'),
    },
    {
      label: t('Position from the other end', 'অন্য প্রান্ত থেকে অবস্থান'),
      latex: r`R = \text{Total} - L + 1`,
      explain: t('Example: 9th from the left in a row of 25 is 25 − 9 + 1 = 17th from the right.', 'উদাহরণ: 25 জনের সারিতে বাঁ থেকে 9ম মানে ডান থেকে 25 − 9 + 1 = 17তম।'),
    },
    {
      label: t('People between two persons in a row', 'সারিতে দুজনের মাঝের লোক'),
      latex: r`\text{Between} = |p_1 - p_2| - 1`,
      explain: t('Both positions must be counted from the same end. Seats 2 and 6 have 3 people between.', 'দুটো অবস্থানই একই প্রান্ত থেকে মাপতে হবে। আসন 2 আর 6-এর মাঝে 3 জন।'),
    },
    {
      label: t('People between on the other side of a circle', 'গোল টেবিলে অন্য দিকের মাঝের লোক'),
      latex: r`\text{Other side} = n - k - 2`,
      explain: t('n people in the circle, k between two persons on one side. Example: 10 people, 3 on one side, so 5 on the other.', 'বৃত্তে n জন, এক দিকে দুজনের মাঝে k জন। উদাহরণ: 10 জন, এক দিকে 3, তাই অন্য দিকে 5।'),
    },
    {
      label: t('Left and right by facing', 'মুখের দিক অনুযায়ী বাঁ-ডান'),
      explain: t('Row facing North: right = bigger seat number. Facing South: right = smaller number. Circle facing the centre: left = clockwise. Circle facing outward: right = clockwise.', 'উত্তরমুখী সারি: ডান = বড়ো নম্বর। দক্ষিণমুখী: ডান = ছোটো নম্বর। কেন্দ্রমুখী বৃত্ত: বাঁ = ঘড়ির কাঁটার দিকে। বাইরের দিকে মুখ: ডান = ঘড়ির কাঁটার দিকে।'),
    },
    {
      label: t('Opposite seat in an even circle', 'জোড় সংখ্যার বৃত্তে মুখোমুখি আসন'),
      latex: r`\text{opposite of seat } k = k + \tfrac{n}{2}`,
      explain: t('Go round the circle past the last seat. With 6 people, seat 1 faces seat 4; with 8 people, seat 0 faces seat 4. Also, k-th to the left = (n − k)-th to the right.', 'শেষ আসন পেরোলে আবার গোড়া থেকে গোনো। 6 জনে আসন 1-এর মুখোমুখি আসন 4; 8 জনে আসন 0-এর মুখোমুখি আসন 4। আর, বাঁ দিকে k-তম = ডান দিকে (n − k)-তম।'),
    },
  ],
  tips: [
    t('Facing South flips left and right: their right is on your left. This matters most in mixed rows and when the question names East or West.', 'দক্ষিণমুখী হলে বাঁ-ডান উল্টে যায়: তাদের ডান তোমার বাঁ দিকে। মিশ্র সারিতে আর প্রশ্নে পূর্ব-পশ্চিম বললে এটা সবচেয়ে বেশি দরকার।'),
    t('Facing outward also flips the circle rule: right = clockwise. Do not use the facing-centre rule out of habit.', 'বাইরের দিকে মুখ হলেও বৃত্তের নিয়ম উল্টে যায়: ডান = ঘড়ির কাঁটার দিকে। অভ্যাসে কেন্দ্রমুখী নিয়ম লাগিয়ে দিয়ো না।'),
    t('"Between" never counts the two named people. Seats 3 and 7 have 3 people between, not 4 or 5.', '"মাঝে" বললে নাম দেওয়া দুজনকে কখনও গোনা হয় না। আসন 3 আর 7-এর মাঝে 3 জন, 4 বা 5 নয়।'),
    t('"Second to the right" means one person in between, not two. "Third to the right" means two in between.', '"ডান দিকে দ্বিতীয়" মানে মাঝে একজন, দুজন নয়। "ডান দিকে তৃতীয়" মানে মাঝে দুজন।'),
    t('"Next to" can be either side. If the side is not given, make two cases.', '"পাশে" মানে যেকোনো দিক। কোন দিক বলা না থাকলে দুটো কেস বানাও।'),
    t('Always use the direction of the person the clue is about: "left of P" uses P’s left, not the left of the other person.', 'সবসময় যার সাপেক্ষে সূত্র, তার দিক ধরো: "P-এর বাঁয়ে" মানে P-এর বাঁ, অন্যজনের নয়।'),
  ],
};
