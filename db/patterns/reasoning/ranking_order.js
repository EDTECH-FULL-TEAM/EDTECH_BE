'use strict';

// Question patterns for Ranking & Order. Keys match the `pattern` field set by
// scripts/generators/supplement/reasoning_ranking_order.js.
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'ranking_order',
  patterns: [
    {
      key: 'row_position',
      emoji: '🧍',
      name: t('Position in a row (left, right, total)', 'সারিতে স্থান (বাঁ, ডান, মোট)'),
      spot: t(
        'One person in a row or queue: the question gives the position from one end and asks the other end, or gives both ends and asks how many people there are.',
        'সারি বা লাইনে একজন ব্যক্তি: প্রশ্নে এক প্রান্ত থেকে স্থান দিয়ে অন্য প্রান্ত থেকে স্থান চায়, অথবা দুই প্রান্ত থেকে স্থান দিয়ে মোট কতজন আছে জানতে চায়।',
      ),
      method: [
        t('Total = (position from the left) + (position from the right) − 1. The person is counted in both, so take 1 away.', 'মোট = (বাঁ দিক থেকে স্থান) + (ডান দিক থেকে স্থান) − 1। ব্যক্তিটি দুটি গোনাতেই আছে, তাই 1 বাদ।'),
        t('Position from the other end = Total − given position + 1.', 'অন্য প্রান্ত থেকে স্থান = মোট − দেওয়া স্থান + 1।'),
        t('If the person moves, first find the new position from the same end, then change ends.', 'ব্যক্তি সরে গেলে আগে একই প্রান্ত থেকে নতুন স্থান বের করো, তারপর প্রান্ত বদলাও।'),
      ],
      example: {
        question: t('In a row of 40 students, Rahul is 15th from the left end. What is his position from the right end?', '40 জন ছাত্রছাত্রীর একটি সারিতে রাহুল বাঁ দিক থেকে 15তম। ডান দিক থেকে তার স্থান কততম?'),
        steps: [
          t('There are 14 students to the left of Rahul, so 40 − 15 = 25 students are to his right.', 'রাহুলের বাঁ দিকে 14 জন, তাই তার ডান দিকে 40 − 15 = 25 জন।'),
          t('From the right, Rahul comes after those 25: 40 − 15 + 1 = 26.', 'ডান দিক থেকে ওই 25 জনের পরে রাহুল: 40 − 15 + 1 = 26।'),
        ],
        answer: t('26th', '26তম'),
      },
      tryIt: {
        question: t('In a row of girls, Mita is 9th from the left end and 14th from the right end. How many girls are there in the row?', 'মেয়েদের একটি সারিতে মিতা বাঁ দিক থেকে 9ম এবং ডান দিক থেকে 14তম। সারিতে মোট কতজন মেয়ে আছে?'),
        options: [t('22', '22'), t('23', '23'), t('21', '21'), t('24', '24')],
        correct: 0,
        explanation: [
          t('Mita is counted in both 9 and 14.', '9 আর 14 দুটি গোনাতেই মিতা আছে।'),
          t('Total = 9 + 14 − 1 = 22. (23 forgets to remove the double count.)', 'মোট = 9 + 14 − 1 = 22। (23 হলে দুবার গোনাটা বাদ দেওয়া হয়নি।)'),
        ],
      },
      formula: t('$N = L + R - 1$, and $R = N - L + 1$', '$N = L + R - 1$, এবং $R = N - L + 1$'),
      trap: t('Do not forget the − 1 (or the + 1): one person sits in both counts.', '− 1 (বা + 1) ভুলো না: একজন ব্যক্তি দুটি গোনাতেই থাকে।'),
      difficulty: 'beginner',
    },
    {
      key: 'class_rank',
      emoji: '🏅',
      name: t('Rank in a class (top / bottom, failed, absent)', 'ক্লাসে স্থান (ওপর / নিচ, ফেল, অনুপস্থিত)'),
      spot: t('The words "rank", "from the top", "from the bottom" appear, sometimes with students who failed or were absent.', 'প্রশ্নে "স্থান", "ওপর থেকে", "নিচ থেকে" কথাগুলি থাকে, কখনও ফেল করা বা অনুপস্থিত ছাত্রছাত্রীর কথাও থাকে।'),
      method: [
        t('A rank list is just a row standing up: top is one end, bottom is the other. Use L + R − 1.', 'মেধা তালিকা হল খাড়া করে রাখা একটি সারি: ওপর এক প্রান্ত, নিচ অন্য প্রান্ত। L + R − 1 কাজে লাগাও।'),
        t('If the ranks are "among those who passed", L + R − 1 gives only the students who passed.', 'স্থান যদি "পাস করাদের মধ্যে" হয়, তাহলে L + R − 1 দেয় শুধু পাস করা ছাত্রছাত্রীর সংখ্যা।'),
        t('Then add the students who failed and those who were absent to get the whole class.', 'তারপর ফেল করা ও অনুপস্থিতদের যোগ করলে পুরো ক্লাস পাওয়া যায়।'),
      ],
      example: {
        question: t('In a class, Amit ranks 7th from the top and 26th from the bottom among the students who passed. 5 students failed and 3 were absent. How many students are there in the class?', 'একটি ক্লাসে পাস করা ছাত্রছাত্রীদের মধ্যে অমিত ওপর থেকে 7ম এবং নিচ থেকে 26তম। 5 জন ফেল করেছে এবং 3 জন অনুপস্থিত ছিল। ক্লাসে মোট কতজন ছাত্রছাত্রী আছে?'),
        steps: [
          t('Students who passed = 7 + 26 − 1 = 32.', 'পাস করেছে = 7 + 26 − 1 = 32 জন।'),
          t('Whole class = 32 + 5 + 3 = 40.', 'পুরো ক্লাস = 32 + 5 + 3 = 40 জন।'),
        ],
        answer: t('40', '40 জন'),
      },
      tryIt: {
        question: t('In a class of 45 students, Priya ranks 12th from the top. What is her rank from the bottom?', '45 জন ছাত্রছাত্রীর একটি ক্লাসের মেধা তালিকায় প্রিয়া ওপর থেকে 12তম। নিচ থেকে তার স্থান কততম?'),
        options: [t('33rd', '33তম'), t('34th', '34তম'), t('35th', '35তম'), t('12th', '12তম')],
        correct: 1,
        explanation: [
          t('Rank from the bottom = 45 − 12 + 1.', 'নিচ থেকে স্থান = 45 − 12 + 1।'),
          t('= 34, so she is 34th from the bottom. (33 forgets the + 1.)', '= 34, তাই সে নিচ থেকে 34তম। (33 হলে + 1 ভুলে যাওয়া হয়েছে।)'),
        ],
      },
      trap: t('Ranks "among those who passed" do not include the failed or absent students: add them at the end.', '"পাস করাদের মধ্যে" স্থানে ফেল করা বা অনুপস্থিতরা ধরা থাকে না: শেষে তাদের যোগ করো।'),
      difficulty: 'beginner',
    },
    {
      key: 'persons_between',
      emoji: '↔️',
      name: t('Persons between two people', 'দুজনের মাঝে কতজন'),
      spot: t('Two people are placed in the same row, usually one counted from the left and the other from the right, and the question asks how many are between them (or the total).', 'একই সারিতে দুজন ব্যক্তি, সাধারণত একজনকে বাঁ দিক থেকে আর অন্যজনকে ডান দিক থেকে গোনা হয়; প্রশ্নে জানতে চায় তাদের মাঝে কতজন (বা মোট কতজন)।'),
      method: [
        t('Change both positions to "from the left": right position r becomes N − r + 1.', 'দুজনের স্থানই "বাঁ দিক থেকে" করো: ডান দিক থেকে r মানে বাঁ দিক থেকে N − r + 1।'),
        t('Persons between = bigger position − smaller position − 1.', 'মাঝে = বড়ো স্থান − ছোটো স্থান − 1।'),
        t('If L + R is bigger than N, the two counts cross each other: between = L + R − N − 2.', 'L + R যদি N-এর চেয়ে বড়ো হয়, দুটি গোনা একে অন্যকে পেরিয়ে যায়: মাঝে = L + R − N − 2।'),
        t('To find the total from the number between, draw the row: with A left of B, total = L + between + R.', 'মাঝের সংখ্যা থেকে মোট বের করতে সারিটি আঁকো: A যদি B-এর বাঁ দিকে থাকে, মোট = L + মাঝে + R।'),
      ],
      examples: [
        {
          question: t('In a row of 40 persons, A is 12th from the left end and B is 15th from the right end. How many persons are there between A and B?', '40 জনের একটি সারিতে A বাঁ দিক থেকে 12তম এবং B ডান দিক থেকে 15তম। A ও B-এর মাঝে কতজন আছে?'),
          steps: [
            t('B from the left = 40 − 15 + 1 = 26.', 'বাঁ দিক থেকে B = 40 − 15 + 1 = 26।'),
            t('Between = 26 − 12 − 1 = 13. (Shortcut: 40 − (12 + 15) = 13.)', 'মাঝে = 26 − 12 − 1 = 13। (সংক্ষেপে: 40 − (12 + 15) = 13।)'),
          ],
          answer: t('13', '13 জন'),
        },
        {
          question: t('In a row of 25 persons, A is 15th from the left end and B is 18th from the right end. How many persons are there between them?', '25 জনের একটি সারিতে A বাঁ দিক থেকে 15তম এবং B ডান দিক থেকে 18তম। এদের দুজনের মাঝে কতজন আছে?'),
          steps: [
            t('B from the left = 25 − 18 + 1 = 8, so B is to the LEFT of A.', 'বাঁ দিক থেকে B = 25 − 18 + 1 = 8, তাই B আছে A-এর বাঁ দিকে।'),
            t('Between = 15 − 8 − 1 = 6. (Shortcut: 15 + 18 − 25 − 2 = 6.)', 'মাঝে = 15 − 8 − 1 = 6। (সংক্ষেপে: 15 + 18 − 25 − 2 = 6।)'),
          ],
          answer: t('6', '6 জন'),
        },
      ],
      tryIt: {
        question: t('In a row, A is 10th from the left end and B is 12th from the right end. A is to the left of B and there are 6 persons between them. How many persons are there in the row?', 'একটি সারিতে A বাঁ দিক থেকে 10ম এবং B ডান দিক থেকে 12তম। A আছে B-এর বাঁ দিকে, আর এদের দুজনের মাঝে 6 জন। সারিতে মোট কতজন আছে?'),
        options: [t('27', '27'), t('14', '14'), t('28', '28'), t('29', '29')],
        correct: 2,
        explanation: [
          t('From the left: 10 people up to A, then 6 between, then B and the people to B\'s right, which are 12.', 'বাঁ দিক থেকে: A পর্যন্ত 10 জন, তারপর মাঝে 6 জন, তারপর B ও তার ডান দিকের সবাই মিলে 12 জন।'),
          t('No one is counted twice: 10 + 6 + 12 = 28. (14 would be the answer if B were to the left of A.)', 'কেউ দুবার গোনা হয়নি: 10 + 6 + 12 = 28। (B যদি A-এর বাঁ দিকে থাকত, উত্তর হত 14।)'),
        ],
      },
      formula: t('No overlap: between $= N - (L + R)$. Overlap: between $= L + R - N - 2$', 'না পেরোলে: মাঝে $= N - (L + R)$। পেরিয়ে গেলে: মাঝে $= L + R - N - 2$'),
      trap: t('When the total is to be found from "k persons between", the answer changes if the two people cross; read which person is on which side.', '"মাঝে k জন" থেকে মোট বের করতে গেলে দুজন একে অন্যকে পেরোলে উত্তর বদলে যায়; কে কোন দিকে আছে ভালো করে পড়ো।'),
      difficulty: 'intermediate',
    },
    {
      key: 'swap_positions',
      emoji: '🔄',
      name: t('Two people interchange places', 'দুজনের জায়গা বদল'),
      spot: t('"A and B interchange (swap) their positions; now A is ...th from the left". The question asks for the total, a new position, or the people between them.', '"A ও B জায়গা বদল করল; এখন A বাঁ দিক থেকে ...তম"। প্রশ্নে মোট সংখ্যা, নতুন স্থান, বা দুজনের মাঝে কতজন জানতে চায়।'),
      method: [
        t('After a swap, A stands exactly where B stood. So A\'s NEW position = B\'s OLD position.', 'জায়গা বদলের পর A ঠিক সেখানে দাঁড়ায় যেখানে B ছিল। তাই A-এর নতুন স্থান = B-এর পুরোনো স্থান।'),
        t('That one place is now known from both ends (A\'s new count and B\'s old count): total = sum − 1.', 'ওই একটি জায়গা এখন দুই প্রান্ত থেকেই জানা (A-এর নতুন গোনা ও B-এর পুরোনো গোনা): মোট = যোগফল − 1।'),
        t('B now stands at A\'s old place; change ends with N − k + 1 if asked.', 'B এখন A-এর পুরোনো জায়গায়; দরকারে N − k + 1 দিয়ে প্রান্ত বদলাও।'),
      ],
      example: {
        question: t('In a row, A is 10th from the left end and B is 9th from the right end. They interchange their positions, and now A is 15th from the left end. How many persons are there in the row?', 'একটি সারিতে A বাঁ দিক থেকে 10ম এবং B ডান দিক থেকে 9ম। দুজনে জায়গা বদল করার পর A এখন বাঁ দিক থেকে 15তম। সারিতে মোট কতজন আছে?'),
        steps: [
          t('A is now where B was, so B\'s old place is 15th from the left and 9th from the right.', 'A এখন B-এর পুরোনো জায়গায়, তাই সেই জায়গাটি বাঁ দিক থেকে 15তম এবং ডান দিক থেকে 9ম।'),
          t('Total = 15 + 9 − 1 = 23.', 'মোট = 15 + 9 − 1 = 23।'),
        ],
        answer: t('23', '23 জন'),
      },
      tryIt: {
        question: t('In the same row (A was 10th from the left, B was 9th from the right, after the swap A is 15th from the left), what is B\'s new position from the right end?', 'ওই একই সারিতে (A ছিল বাঁ দিক থেকে 10ম, B ছিল ডান দিক থেকে 9ম, জায়গা বদলের পর A বাঁ দিক থেকে 15তম), ডান দিক থেকে B-এর নতুন স্থান কততম?'),
        options: [t('9th', '9ম'), t('10th', '10ম'), t('13th', '13তম'), t('14th', '14তম')],
        correct: 3,
        explanation: [
          t('There are 23 persons, and B now stands at A\'s old place, 10th from the left.', 'মোট 23 জন, আর B এখন A-এর পুরোনো জায়গায়, বাঁ দিক থেকে 10ম।'),
          t('From the right: 23 − 10 + 1 = 14.', 'ডান দিক থেকে: 23 − 10 + 1 = 14।'),
        ],
      },
      trap: t('Do not use A\'s old position (10) with B\'s count: 10 + 9 − 1 = 18 is wrong. Use the place that is known from both ends.', 'A-এর পুরোনো স্থান (10) আর B-এর গোনা মিলিয়ো না: 10 + 9 − 1 = 18 ভুল। যে জায়গাটি দুই প্রান্ত থেকেই জানা, সেটি নাও।'),
      difficulty: 'intermediate',
    },
    {
      key: 'comparison_ranking',
      emoji: '📏',
      name: t('Comparison ranking (taller, older, more marks)', 'তুলনা করে ক্রম (লম্বা, বড়ো, বেশি নম্বর)'),
      spot: t('Several people (or boxes) are compared: "A is taller than B but shorter than C", "D is the youngest". The question asks who is first, second, last, in the middle, or how many are above someone.', 'কয়েকজন ব্যক্তি (বা বাক্স) তুলনা করা হয়: "A, B-এর চেয়ে লম্বা কিন্তু C-এর চেয়ে বেঁটে", "D বয়সে সবার ছোটো"। প্রশ্নে জানতে চায় কে প্রথম, দ্বিতীয়, শেষে, ঠিক মাঝখানে, বা কারও ওপরে কতজন।'),
      method: [
        t('Use ">" for "taller / older / heavier / more marks". "A is taller than B but shorter than C" becomes C > A > B.', '"বেশি লম্বা / বয়সে বড়ো / ভারী / বেশি নম্বর" বোঝাতে ">" লেখো। "A, B-এর চেয়ে লম্বা কিন্তু C-এর চেয়ে বেঁটে" হয় C > A > B।'),
        t('Turn every "shorter / younger / lighter / fewer" sentence around so that all chains point the same way.', 'প্রতিটি "বেঁটে / ছোটো / হালকা / কম" বাক্য উল্টে লেখো, যাতে সব শৃঙ্খল একই দিকে থাকে।'),
        t('Join the chains at the common person. If a place is still not fixed, check whether the asked person is the same in every possible order.', 'সাধারণ ব্যক্তির জায়গায় শৃঙ্খলগুলি জুড়ে দাও। কোনো জায়গা তখনও ঠিক না হলে দেখো, সম্ভাব্য প্রতিটি ক্রমে চাওয়া ব্যক্তি একই কি না।'),
      ],
      examples: [
        {
          question: t('Five friends A, B, C, D and E are of different heights. A is taller than B but shorter than C. D is taller than C. E is shorter than B. Who is the second tallest?', 'পাঁচ বন্ধু A, B, C, D ও E-এর উচ্চতা আলাদা আলাদা। A, B-এর চেয়ে লম্বা কিন্তু C-এর চেয়ে বেঁটে। D, C-এর চেয়ে লম্বা। E, B-এর চেয়ে বেঁটে। লম্বার দিক থেকে দ্বিতীয় কে?'),
          steps: [
            t('Chains: C > A > B; D > C; B > E.', 'শৃঙ্খল: C > A > B; D > C; B > E।'),
            t('Joined: D > C > A > B > E. The second from the left is C.', 'জুড়লে: D > C > A > B > E। বাঁ দিক থেকে দ্বিতীয় C।'),
          ],
          answer: t('C', 'উত্তর: C'),
        },
        {
          question: t('Five boxes P, Q, R, S and T have different weights. Q is heavier than R but lighter than S. R is heavier than T but lighter than P. Which box is the lightest?', 'পাঁচটি বাক্স P, Q, R, S ও T-এর ওজন আলাদা আলাদা। Q, R-এর চেয়ে ভারী কিন্তু S-এর চেয়ে হালকা। R, T-এর চেয়ে ভারী কিন্তু P-এর চেয়ে হালকা। কোন বাক্সটি সবচেয়ে হালকা?'),
          steps: [
            t('Chains: S > Q > R and P > R > T.', 'শৃঙ্খল: S > Q > R এবং P > R > T।'),
            t('We cannot tell whether P or S is the heaviest, but in every possible order T is below R, and everyone else is above R. So T is the lightest.', 'P না S সবচেয়ে ভারী তা বলা যায় না, কিন্তু সম্ভাব্য প্রতিটি ক্রমে T আছে R-এর নিচে, আর বাকি সবাই R-এর ওপরে। তাই T সবচেয়ে হালকা।'),
          ],
          answer: t('T', 'উত্তর: T'),
        },
      ],
      tryIt: {
        question: t('Four boxes P, Q, R and S have different weights. P is heavier than Q. R is lighter than Q. S is heavier than P. Which box is the second heaviest?', 'চারটি বাক্স P, Q, R ও S-এর ওজন আলাদা আলাদা। P, Q-এর চেয়ে ভারী। R, Q-এর চেয়ে হালকা। S, P-এর চেয়ে ভারী। ভারীর দিক থেকে দ্বিতীয় কোন বাক্সটি?'),
        options: [t('Q', 'Q'), t('S', 'S'), t('R', 'R'), t('P', 'P')],
        correct: 3,
        explanation: [
          t('Chains: P > Q; Q > R; S > P.', 'শৃঙ্খল: P > Q; Q > R; S > P।'),
          t('Joined: S > P > Q > R, so the second heaviest is P. (Q is the second lightest.)', 'জুড়লে: S > P > Q > R, তাই ভারীর দিক থেকে দ্বিতীয় P। (Q হল হালকার দিক থেকে দ্বিতীয়।)'),
        ],
      },
      shortcut: t('A "but" sentence gives a 3-person chain at once: start building from it.', '"কিন্তু"-ওয়ালা বাক্য থেকে একসঙ্গে 3 জনের শৃঙ্খল পাওয়া যায়: সেখান থেকেই শুরু করো।'),
      trap: t('"Second shortest" is counted from the short end, not the tall end. Read which end the question counts from.', '"বেঁটের দিক থেকে দ্বিতীয়" গোনা হয় বেঁটে প্রান্ত থেকে, লম্বা প্রান্ত থেকে নয়। প্রশ্ন কোন প্রান্ত থেকে গুনছে তা দেখে নাও।'),
      difficulty: 'advanced',
    },
  ],
};
