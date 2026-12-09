'use strict';

// Chapter lesson: Ranking & Order. Format: see ../validate.js.
// Levels follow the question bank: Basic = difficulty 1-2, Intermediate = 3, Advanced = 4-5.
const r = String.raw;
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'ranking_order',
  title: t('Ranking & Order', 'ক্রম ও স্থান নির্ণয়'),
  emoji: '🧍',
  intro: t(
    'Think of a queue at a ration shop or a school merit list. Ranking questions only ask where a person stands: how far from each end, how many people are in the line, how many stand between two people, or who is tallest when people are compared. One small drawing and one rule (L + R − 1) solve most of them.',
    'রেশন দোকানের লাইন বা স্কুলের মেধা তালিকার কথা ভাবো। ক্রমের প্রশ্নে শুধু জানতে চায় কেউ কোথায় দাঁড়িয়ে আছে: দুই প্রান্ত থেকে কত দূরে, লাইনে মোট কতজন, দুজনের মাঝে কতজন, বা তুলনা করলে কে সবচেয়ে লম্বা। একটা ছোটো ছবি আর একটা নিয়ম (L + R − 1) দিয়েই বেশিরভাগ প্রশ্ন হয়ে যায়।',
  ),
  levels: [
    // ─────────────────────────── BASIC (difficulty 1-2) ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('Counting from both ends', 'দুই প্রান্ত থেকে গোনা'),
          body: t(
            r`Five children stand in a row: **A B C D E**. C is 3rd from the left and 3rd from the right. D is 4th from the left and 2nd from the right.

Look at D: $4 + 2 = 6$, but there are only 5 children. D was counted **twice**, once in each count. So:

$$\text{Total} = L + R - 1$$

and turning it around, $R = \text{Total} - L + 1$. A queue (front / back) and a merit list (top / bottom) work exactly the same way.`,
            r`পাঁচটি শিশু একটি সারিতে দাঁড়িয়ে: **A B C D E**। C বাঁ দিক থেকে 3য় এবং ডান দিক থেকে 3য়। D বাঁ দিক থেকে 4র্থ এবং ডান দিক থেকে 2য়।

D-কে দেখো: $4 + 2 = 6$, কিন্তু শিশু মাত্র 5 জন। D-কে **দুবার** গোনা হয়েছে, দুটি গোনাতেই একবার করে। তাই:

$$\text{মোট} = L + R - 1$$

আর উল্টো করে, $R = \text{মোট} - L + 1$। লাইন (সামনে / পিছন) আর মেধা তালিকা (ওপর / নিচ) একদম একইভাবে কাজ করে।`,
          ),
        },
        {
          heading: t('Two people in the same row', 'একই সারিতে দুজন'),
          body: t(
            r`When one person is counted from the left and another from the right, first write **both** positions from the left. A person $r$th from the right is $(N - r + 1)$th from the left.

Then the people **between** them = bigger position − smaller position − 1. The −1 is there because the two people themselves are not "between".

If the two do not cross each other, a shortcut is: between $= N - (L + R)$.`,
            r`একজনকে বাঁ দিক থেকে আর অন্যজনকে ডান দিক থেকে গোনা হলে, আগে **দুজনেরই** স্থান বাঁ দিক থেকে লেখো। ডান দিক থেকে $r$তম মানে বাঁ দিক থেকে $(N - r + 1)$তম।

তারপর দুজনের **মাঝে** লোক = বড়ো স্থান − ছোটো স্থান − 1। −1 কারণ দুজন নিজেরা "মাঝে" নয়।

দুজন একে অন্যকে না পেরোলে সংক্ষেপে: মাঝে $= N - (L + R)$।`,
          ),
        },
        {
          heading: t('Comparing heights, ages and marks', 'উচ্চতা, বয়স ও নম্বরের তুলনা'),
          body: t(
            r`"P is taller than Q" is written $P > Q$. "R is shorter than Q" is turned around and written $Q > R$, so that every chain points the same way (tallest on the left).

Now join the chains at the common letter: $S > P$, $P > Q$, $Q > R$ give $S > P > Q > R$. The tallest is the first one, the shortest is the last one.`,
            r`"P, Q-এর চেয়ে লম্বা" লেখা হয় $P > Q$। "R, Q-এর চেয়ে বেঁটে" উল্টে লেখো $Q > R$, যাতে সব শৃঙ্খল একই দিকে থাকে (সবচেয়ে লম্বা বাঁ দিকে)।

এবার সাধারণ বর্ণে শৃঙ্খলগুলি জুড়ে দাও: $S > P$, $P > Q$, $Q > R$ থেকে পাই $S > P > Q > R$। প্রথমজন সবচেয়ে লম্বা, শেষজন সবচেয়ে বেঁটে।`,
          ),
        },
      ],
      examples: [
        {
          question: t('In a row of 40 students, Rahul is 15th from the left end. What is his position from the right end?', '40 জন ছাত্রছাত্রীর একটি সারিতে রাহুল বাঁ দিক থেকে 15তম। ডান দিক থেকে তার স্থান কততম?'),
          given: t('Total 40; Rahul 15th from the left.', 'মোট 40 জন; রাহুল বাঁ দিক থেকে 15তম।'),
          find: t('Rahul\'s position from the right.', 'ডান দিক থেকে রাহুলের স্থান।'),
          method: t('Position from the other end = Total − position + 1.', 'অন্য প্রান্ত থেকে স্থান = মোট − স্থান + 1।'),
          steps: [
            t('To Rahul\'s right there are 40 − 15 = 25 students.', 'রাহুলের ডান দিকে আছে 40 − 15 = 25 জন।'),
            t('Rahul comes right after them: 40 − 15 + 1 = 26.', 'তাদের ঠিক পরেই রাহুল: 40 − 15 + 1 = 26।'),
          ],
          answer: t('26th', '26তম'),
          why: t('Check: 15 + 26 − 1 = 40, the total.', 'যাচাই: 15 + 26 − 1 = 40, অর্থাৎ মোট সংখ্যা।'),
        },
        {
          question: t('In a row of girls, Mita is 9th from the left end and 14th from the right end. How many girls are there in the row?', 'মেয়েদের একটি সারিতে মিতা বাঁ দিক থেকে 9ম এবং ডান দিক থেকে 14তম। সারিতে মোট কতজন মেয়ে আছে?'),
          given: t('L = 9, R = 14.', 'বাঁ দিক থেকে L = 9, ডান দিক থেকে R = 14।'),
          find: t('The total number of girls.', 'মোট মেয়ের সংখ্যা।'),
          method: t('Total = L + R − 1.', 'মোট = L + R − 1।'),
          steps: [
            t('9 + 14 = 23 counts Mita twice.', '9 + 14 = 23-এ মিতাকে দুবার গোনা হয়েছে।'),
            t('Total = 23 − 1 = 22.', 'মোট = 23 − 1 = 22।'),
          ],
          answer: t('22', '22 জন'),
          why: t('8 girls on her left + Mita + 13 on her right = 22.', 'বাঁ দিকে 8 জন + মিতা + ডান দিকে 13 জন = 22 জন।'),
        },
        {
          question: t('In a queue of 30 people at a ticket counter, Amit is 8th from the front. What is his position from the back?', 'টিকিট কাউন্টারে 30 জনের একটি লাইনে অমিত সামনে থেকে 8ম। পিছন থেকে তার স্থান কততম?'),
          given: t('Total 30; Amit 8th from the front.', 'মোট 30 জন; অমিত সামনে থেকে 8ম।'),
          find: t('Amit\'s position from the back.', 'পিছন থেকে অমিতের স্থান।'),
          method: t('A queue is a row: front = one end, back = the other.', 'লাইনও একটি সারি: সামনে এক প্রান্ত, পিছন অন্য প্রান্ত।'),
          steps: [
            t('Position from the back = 30 − 8 + 1.', 'পিছন থেকে স্থান = 30 − 8 + 1।'),
            t('= 23.', 'অর্থাৎ 23।'),
          ],
          answer: t('23rd', '23তম'),
          why: t('7 people ahead of Amit + Amit + 22 behind him = 30.', 'অমিতের সামনে 7 জন + অমিত + পিছনে 22 জন = 30 জন।'),
        },
        {
          question: t('In a row of girls, Rina is 11th from either end. How many girls are there in the row?', 'মেয়েদের একটি সারিতে রীনা দুই প্রান্ত থেকেই 11তম। সারিতে মোট কতজন মেয়ে আছে?'),
          given: t('L = 11 and R = 11.', 'L = 11 এবং R = 11।'),
          find: t('The total.', 'মোট সংখ্যা।'),
          method: t('Total = L + R − 1 = 2k − 1.', 'মোট = L + R − 1 = 2k − 1।'),
          steps: [
            t('Rina has 10 girls on each side.', 'রীনার দুই পাশে 10 জন করে মেয়ে।'),
            t('Total = 11 + 11 − 1 = 21.', 'মোট = 11 + 11 − 1 = 21।'),
          ],
          answer: t('21', '21 জন'),
          why: t('Rina stands exactly in the middle: 10 + 1 + 10 = 21.', 'রীনা ঠিক মাঝখানে: 10 + 1 + 10 = 21।'),
        },
        {
          question: t('In a class of 45 students, Priya ranks 12th from the top. What is her rank from the bottom?', '45 জন ছাত্রছাত্রীর একটি ক্লাসের মেধা তালিকায় প্রিয়া ওপর থেকে 12তম। নিচ থেকে তার স্থান কততম?'),
          given: t('Total 45; Priya 12th from the top.', 'মোট 45 জন; প্রিয়া ওপর থেকে 12তম।'),
          find: t('Priya\'s rank from the bottom.', 'নিচ থেকে প্রিয়ার স্থান।'),
          method: t('A merit list is a standing row: rank from the bottom = Total − rank from the top + 1.', 'মেধা তালিকা হল খাড়া সারি: নিচ থেকে স্থান = মোট − ওপর থেকে স্থান + 1।'),
          steps: [
            t('45 − 12 = 33 students are below her.', 'তার নিচে আছে 45 − 12 = 33 জন।'),
            t('So she is 33 + 1 = 34th from the bottom.', 'তাই নিচ থেকে সে 33 + 1 = 34তম।'),
          ],
          answer: t('34th', '34তম'),
          why: t('Check: 12 + 34 − 1 = 45.', 'যাচাই: 12 + 34 − 1 = 45।'),
        },
        {
          question: t('In a class, Sourav ranks 7th from the top and 18th from the bottom. How many students are there in the class?', 'একটি ক্লাসের মেধা তালিকায় সৌরভ ওপর থেকে 7ম এবং নিচ থেকে 18তম। ক্লাসে মোট কতজন ছাত্রছাত্রী আছে?'),
          given: t('Top rank 7, bottom rank 18.', 'ওপর থেকে 7, নিচ থেকে 18।'),
          find: t('Number of students.', 'ছাত্রছাত্রীর সংখ্যা।'),
          method: t('Total = L + R − 1.', 'মোট = L + R − 1।'),
          steps: [
            t('7 + 18 = 25 counts Sourav twice.', '7 + 18 = 25-এ সৌরভকে দুবার গোনা হয়েছে।'),
            t('Total = 25 − 1 = 24.', 'মোট = 25 − 1 = 24।'),
          ],
          answer: t('24', '24 জন'),
          why: t('6 above + Sourav + 17 below = 24.', 'ওপরে 6 জন + সৌরভ + নিচে 17 জন = 24।'),
        },
        {
          question: t('In a row of 35 boys, Tapan is 10th from the left end. If he moves 4 places towards the right, what will be his position from the right end?', '35 জন ছেলের একটি সারিতে তপন বাঁ দিক থেকে 10ম। সে যদি ডান দিকে 4 স্থান সরে যায়, তাহলে ডান দিক থেকে তার স্থান কততম হবে?'),
          given: t('Total 35; Tapan 10th from the left; moves 4 to the right.', 'মোট 35 জন; তপন বাঁ দিক থেকে 10ম; ডান দিকে 4 স্থান সরে।'),
          find: t('His new position from the right.', 'ডান দিক থেকে তার নতুন স্থান।'),
          method: t('First the new position from the left, then change ends.', 'আগে বাঁ দিক থেকে নতুন স্থান, তারপর প্রান্ত বদল।'),
          steps: [
            t('New position from the left = 10 + 4 = 14.', 'বাঁ দিক থেকে নতুন স্থান = 10 + 4 = 14।'),
            t('From the right = 35 − 14 + 1 = 22.', 'ডান দিক থেকে = 35 − 14 + 1 = 22।'),
          ],
          answer: t('22nd', '22তম'),
          why: t('Moving right brings him closer to the right end, so his number from the right gets smaller (26 → 22).', 'ডানে সরলে সে ডান প্রান্তের কাছে যায়, তাই ডান দিক থেকে তার নম্বর কমে (26 → 22)।'),
        },
        {
          question: t('In a row of 40 persons, A is 12th from the left end and B is 15th from the right end. How many persons are there between A and B?', '40 জনের একটি সারিতে A বাঁ দিক থেকে 12তম এবং B ডান দিক থেকে 15তম। A ও B-এর মাঝে কতজন আছে?'),
          given: t('N = 40; A 12th from the left; B 15th from the right.', 'N = 40; A বাঁ দিক থেকে 12তম; B ডান দিক থেকে 15তম।'),
          find: t('People between A and B.', 'A ও B-এর মাঝের লোক।'),
          method: t('Write both from the left, then subtract and take 1 away.', 'দুজনকেই বাঁ দিক থেকে লেখো, তারপর বিয়োগ করে 1 বাদ দাও।'),
          steps: [
            t('B from the left = 40 − 15 + 1 = 26.', 'বাঁ দিক থেকে B = 40 − 15 + 1 = 26।'),
            t('Between = 26 − 12 − 1 = 13.', 'মাঝে = 26 − 12 − 1 = 13।'),
          ],
          answer: t('13', '13 জন'),
          why: t('Shortcut check: 40 − (12 + 15) = 13.', 'সংক্ষেপে যাচাই: 40 − (12 + 15) = 13।'),
        },
        {
          question: t('In a row of 30 students, Anita is 6th from the left end and Kaushik is 9th from the right end. How many students are there between them?', '30 জন ছাত্রছাত্রীর একটি সারিতে অনিতা বাঁ দিক থেকে 6ষ্ঠ এবং কৌশিক ডান দিক থেকে 9ম। এদের দুজনের মাঝে কতজন ছাত্রছাত্রী আছে?'),
          given: t('N = 30; L = 6; R = 9.', 'মোট N = 30; L = 6; R = 9।'),
          find: t('Students between them.', 'দুজনের মাঝের ছাত্রছাত্রী।'),
          method: t('L + R = 15 is less than 30, so they do not cross: between = N − (L + R).', 'L + R = 15, যা 30-এর চেয়ে কম, তাই তারা পেরোয় না: মাঝে = N − (L + R)।'),
          steps: [
            t('Kaushik from the left = 30 − 9 + 1 = 22.', 'বাঁ দিক থেকে কৌশিক = 30 − 9 + 1 = 22।'),
            t('Between = 22 − 6 − 1 = 15.', 'মাঝে = 22 − 6 − 1 = 15।'),
          ],
          answer: t('15', '15 জন'),
          why: t('5 on Anita\'s left + Anita + 15 + Kaushik + 8 on his right = 30.', 'অনিতার বাঁ দিকে 5 জন + অনিতা + 15 জন + কৌশিক + তার ডান দিকে 8 জন = 30।'),
        },
        {
          question: t('Four boxes P, Q, R and S have different weights. P is heavier than Q. R is lighter than Q. S is heavier than P. Which box is the heaviest?', 'চারটি বাক্স P, Q, R ও S-এর ওজন আলাদা আলাদা। P, Q-এর চেয়ে ভারী। R, Q-এর চেয়ে হালকা। S, P-এর চেয়ে ভারী। কোন বাক্সটি সবচেয়ে ভারী?'),
          given: t('P > Q, Q > R (turned around), S > P.', 'P > Q, Q > R (উল্টে লেখা), S > P।'),
          find: t('The heaviest box.', 'সবচেয়ে ভারী বাক্স।'),
          method: t('Join the chains at the common letters.', 'সাধারণ বর্ণে শৃঙ্খলগুলি জোড়ো।'),
          steps: [
            t('S > P and P > Q give S > P > Q.', 'S > P আর P > Q থেকে S > P > Q।'),
            t('Add Q > R: S > P > Q > R.', 'Q > R যোগ করলে: S > P > Q > R।'),
          ],
          answer: t('S', 'উত্তর: S'),
          why: t('S is on the far left of the full chain, so nothing is heavier than S.', 'পুরো শৃঙ্খলে S সবার বাঁয়ে, তাই S-এর চেয়ে ভারী কেউ নেই।'),
        },
        {
          question: t('Four friends A, B, C and D are of different heights. A is taller than B but shorter than C. D is shorter than B. Who is the shortest?', 'চার বন্ধু A, B, C ও D-এর উচ্চতা আলাদা আলাদা। A, B-এর চেয়ে লম্বা কিন্তু C-এর চেয়ে বেঁটে। D, B-এর চেয়ে বেঁটে। সবচেয়ে বেঁটে কে?'),
          given: t('"A is taller than B but shorter than C" → C > A > B. D is shorter than B → B > D.', '"A, B-এর চেয়ে লম্বা কিন্তু C-এর চেয়ে বেঁটে" → C > A > B। D, B-এর চেয়ে বেঁটে → B > D।'),
          find: t('The shortest friend.', 'সবচেয়ে বেঁটে বন্ধু।'),
          method: t('A "but" sentence gives a 3-person chain; then add the rest.', '"কিন্তু"-ওয়ালা বাক্য থেকে 3 জনের শৃঙ্খল; তারপর বাকিটা জোড়ো।'),
          steps: [
            t('C > A > B.', 'প্রথম বাক্য থেকে: C > A > B।'),
            t('Add B > D: C > A > B > D.', 'B > D যোগ করলে: C > A > B > D।'),
          ],
          answer: t('D', 'উত্তর: D'),
          why: t('D is at the far right (short) end of the chain.', 'শৃঙ্খলের একেবারে ডান (বেঁটে) প্রান্তে D।'),
        },
      ],
    },
    // ─────────────────────────── INTERMEDIATE (difficulty 3) ───────────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Ranks among those who passed', 'পাস করাদের মধ্যে স্থান'),
          body: t(
            r`Sometimes the ranks are given only "among the students who passed". Then $L + R - 1$ tells you how many **passed**, not the whole class.

The class also contains the students who **failed** and those who were **absent**, so add them at the end:

$$\text{Class} = (L + R - 1) + \text{failed} + \text{absent}$$`,
            r`কখনও স্থান দেওয়া থাকে শুধু "পাস করা ছাত্রছাত্রীদের মধ্যে"। তখন $L + R - 1$ বলে দেয় কতজন **পাস** করেছে, পুরো ক্লাস নয়।

ক্লাসে **ফেল** করা এবং **অনুপস্থিত** ছাত্রছাত্রীরাও আছে, তাই শেষে তাদের যোগ করো:

$$\text{ক্লাস} = (L + R - 1) + \text{ফেল} + \text{অনুপস্থিত}$$`,
          ),
        },
        {
          heading: t('When the two counts cross', 'যখন দুটি গোনা একে অন্যকে পেরিয়ে যায়'),
          body: t(
            r`In a row of 25, A is 15th from the left and B is 18th from the right. Here $15 + 18 = 33$ is **more** than 25, so B is actually to the **left** of A.

Convert as usual: B from the left $= 25 - 18 + 1 = 8$. Between $= 15 - 8 - 1 = 6$.

Shortcut for crossing counts: between $= L + R - N - 2$. If you get a negative number from $N - (L + R)$, the counts have crossed.`,
            r`25 জনের সারিতে A বাঁ দিক থেকে 15তম আর B ডান দিক থেকে 18তম। এখানে $15 + 18 = 33$, যা 25-এর চেয়ে **বেশি**, তাই B আসলে A-এর **বাঁ** দিকে।

আগের মতোই বদলাও: বাঁ দিক থেকে B $= 25 - 18 + 1 = 8$। মাঝে $= 15 - 8 - 1 = 6$।

গোনা পেরিয়ে গেলে সংক্ষেপে: মাঝে $= L + R - N - 2$। $N - (L + R)$ থেকে ঋণাত্মক সংখ্যা এলে বুঝবে গোনা দুটি পেরিয়ে গেছে।`,
          ),
        },
        {
          heading: t('Two people swap places', 'দুজনের জায়গা বদল'),
          body: t(
            r`When A and B interchange, A goes and stands **exactly where B stood**. So "A is now 15th from the left" really tells you that **B's old place** is 15th from the left.

If you also know B's old place from the right (say 9th), that one place is known from both ends: total $= 15 + 9 - 1 = 23$.`,
            r`A ও B জায়গা বদল করলে A গিয়ে দাঁড়ায় **ঠিক সেখানে যেখানে B ছিল**। তাই "A এখন বাঁ দিক থেকে 15তম" আসলে বলে যে **B-এর পুরোনো জায়গা** বাঁ দিক থেকে 15তম।

B-এর পুরোনো জায়গা ডান দিক থেকেও জানা থাকলে (ধরো 9ম), ওই একটি জায়গা দুই প্রান্ত থেকেই জানা: মোট $= 15 + 9 - 1 = 23$।`,
          ),
        },
        {
          heading: t('Five people: when the order is not complete', 'পাঁচজন: যখন পুরো ক্রম জানা যায় না'),
          body: t(
            r`With five people the clues often do **not** fix everyone. That is fine. The question only needs one person to be fixed.

Example: $N > K > O$ and $M > L > O$. We cannot say who is tallest (M or N), but O is below K and below L, and M, N are above them, so **O is the shortest in every possible order**.

The middle person (3rd of 5) is asked often: build the chain and count to the 3rd.`,
            r`পাঁচজন হলে প্রায়ই তথ্যগুলি সবার জায়গা ঠিক করে **না**। তাতে অসুবিধা নেই। প্রশ্নে শুধু একজনের জায়গা ঠিক থাকলেই হয়।

উদাহরণ: $N > K > O$ এবং $M > L > O$। কে সবচেয়ে লম্বা (M না N) বলা যায় না, কিন্তু O আছে K-এর নিচে ও L-এর নিচে, আর M, N তাদের ওপরে, তাই **সম্ভাব্য প্রতিটি ক্রমে O সবচেয়ে বেঁটে**।

মাঝের জন (5 জনের মধ্যে 3য়) প্রায়ই জিজ্ঞাসা করা হয়: শৃঙ্খল বানিয়ে 3য় জন পর্যন্ত গোনো।`,
          ),
        },
      ],
      examples: [
        {
          question: t('In a class, Amit ranks 7th from the top and 26th from the bottom among the students who passed. 5 students failed and 3 were absent from the examination. How many students are there in the class?', 'একটি ক্লাসে পাস করা ছাত্রছাত্রীদের মধ্যে অমিত ওপর থেকে 7ম এবং নিচ থেকে 26তম। 5 জন ফেল করেছে এবং 3 জন পরীক্ষায় অনুপস্থিত ছিল। ক্লাসে মোট কতজন ছাত্রছাত্রী আছে?'),
          steps: [
            t('Passed = 7 + 26 − 1 = 32.', 'পাস করেছে = 7 + 26 − 1 = 32 জন।'),
            t('Class = 32 + 5 + 3 = 40.', 'ক্লাস = 32 + 5 + 3 = 40 জন।'),
          ],
          answer: t('40', '40 জন'),
        },
        {
          question: t('In a row of 25 persons, A is 15th from the left end and B is 18th from the right end. How many persons are there between A and B?', '25 জনের একটি সারিতে A বাঁ দিক থেকে 15তম এবং B ডান দিক থেকে 18তম। A ও B-এর মাঝে কতজন আছে?'),
          steps: [
            t('15 + 18 = 33 > 25, so the counts cross. B from the left = 25 − 18 + 1 = 8.', '15 + 18 = 33 > 25, তাই গোনা পেরিয়ে গেছে। বাঁ দিক থেকে B = 25 − 18 + 1 = 8।'),
            t('Between = 15 − 8 − 1 = 6 (check: 33 − 25 − 2 = 6).', 'মাঝে = 15 − 8 − 1 = 6 (যাচাই: 33 − 25 − 2 = 6)।'),
          ],
          answer: t('6', '6 জন'),
        },
        {
          question: t('In a row, A is 10th from the left end and B is 9th from the right end. They interchange their positions, and now A is 15th from the left end. How many persons are there in the row?', 'একটি সারিতে A বাঁ দিক থেকে 10ম এবং B ডান দিক থেকে 9ম। দুজনে জায়গা বদল করার পর A এখন বাঁ দিক থেকে 15তম। সারিতে মোট কতজন আছে?'),
          steps: [
            t('A now stands at B\'s old place, so that place is 15th from the left and 9th from the right.', 'A এখন B-এর পুরোনো জায়গায়, তাই সেই জায়গা বাঁ দিক থেকে 15তম এবং ডান দিক থেকে 9ম।'),
            t('Total = 15 + 9 − 1 = 23.', 'মোট = 15 + 9 − 1 = 23।'),
          ],
          answer: t('23', '23 জন'),
        },
        {
          question: t('Five friends K, L, M, N and O are of different heights. K is taller than O but shorter than N. L is taller than O but shorter than M. Who is the shortest?', 'পাঁচ বন্ধু K, L, M, N ও O-এর উচ্চতা আলাদা আলাদা। K, O-এর চেয়ে লম্বা কিন্তু N-এর চেয়ে বেঁটে। L, O-এর চেয়ে লম্বা কিন্তু M-এর চেয়ে বেঁটে। সবচেয়ে বেঁটে কে?'),
          steps: [
            t('Chains: N > K > O and M > L > O.', 'শৃঙ্খল: N > K > O এবং M > L > O।'),
            t('Every other friend is above O in one of the chains, so O is the shortest, even though the top is not fixed.', 'বাকি প্রত্যেকে কোনো না কোনো শৃঙ্খলে O-এর ওপরে, তাই ওপরের দিক ঠিক না হলেও O সবচেয়ে বেঁটে।'),
          ],
          answer: t('O', 'উত্তর: O'),
        },
        {
          question: t('Five students A, B, C, D and E got different marks in a test. B scored more marks than D but fewer than A. C scored more marks than A. E scored fewer marks than D. Whose marks are exactly in the middle?', 'পাঁচজন ছাত্রছাত্রী A, B, C, D ও E একটি পরীক্ষায় আলাদা আলাদা নম্বর পেয়েছে। B, D-এর চেয়ে বেশি কিন্তু A-এর চেয়ে কম নম্বর পেয়েছে। C, A-এর চেয়ে বেশি নম্বর পেয়েছে। E, D-এর চেয়ে কম নম্বর পেয়েছে। নম্বরের দিক থেকে ঠিক মাঝখানে কে?'),
          steps: [
            t('Chains: A > B > D; C > A; D > E.', 'শৃঙ্খল: A > B > D; C > A; D > E।'),
            t('Joined: C > A > B > D > E. The 3rd of 5 is B.', 'জুড়লে: C > A > B > D > E। 5 জনের মধ্যে 3য় হল B।'),
          ],
          answer: t('B', 'উত্তর: B'),
        },
      ],
    },
    // ─────────────────────────── ADVANCED (difficulty 4-5) ───────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Total from "k persons between"', '"মাঝে k জন" থেকে মোট'),
          body: t(
            r`A is $L$th from the left, B is $R$th from the right, and $k$ people stand between them. Draw it!

- **A to the left of B:** the row is ($L$ people up to A) + ($k$ between) + ($R$ people from B to the right end). Nobody is counted twice: total $= L + k + R$.
- **B to the left of A** (the counts cross): B is at $L - k - 1$ from the left, so total $= (L - k - 1) + R - 1 = L + R - k - 2$.

The question must say who is on which side; the wrong case is always one of the options.`,
            r`A বাঁ দিক থেকে $L$তম, B ডান দিক থেকে $R$তম, আর তাদের মাঝে $k$ জন। ছবি আঁকো!

- **A যদি B-এর বাঁ দিকে থাকে:** সারি = (A পর্যন্ত $L$ জন) + (মাঝে $k$ জন) + (B থেকে ডান প্রান্ত পর্যন্ত $R$ জন)। কেউ দুবার গোনা হয়নি: মোট $= L + k + R$।
- **B যদি A-এর বাঁ দিকে থাকে** (গোনা পেরিয়ে গেছে): B বাঁ দিক থেকে $L - k - 1$, তাই মোট $= (L - k - 1) + R - 1 = L + R - k - 2$।

কে কোন দিকে আছে তা প্রশ্নে বলা থাকতে হবে; ভুল ক্ষেত্রটির উত্তর সবসময় একটি বিকল্পে থাকে।`,
          ),
        },
        {
          heading: t('After a swap: new positions and people between', 'জায়গা বদলের পর: নতুন স্থান ও মাঝের লোক'),
          body: t(
            r`Once the total is known, B's new place is A's **old** place. So if A was 10th from the left, B is now 10th from the left, which is $N - 10 + 1$ from the right.

Swapping never changes **how many people are between** them: the two places stay the same, only the people change.`,
            r`মোট জানা হয়ে গেলে, B-এর নতুন জায়গা হল A-এর **পুরোনো** জায়গা। তাই A বাঁ দিক থেকে 10ম থাকলে B এখন বাঁ দিক থেকে 10ম, অর্থাৎ ডান দিক থেকে $N - 10 + 1$।

জায়গা বদলে দুজনের **মাঝের লোকের সংখ্যা** কখনও বদলায় না: জায়গা দুটি একই থাকে, শুধু মানুষ বদলায়।`,
          ),
        },
        {
          heading: t('Second, third and "how many are above"', 'দ্বিতীয়, তৃতীয় ও "কতজন ওপরে"'),
          body: t(
            r`"Second tallest" counts from the tall end; "second shortest" counts from the short end. Always mark which end on your chain.

"How many are heavier than R?" means: count the people to the **left** of R in the chain. If the chain is not complete, check that the count is the same in every possible order. With six people, build the chain step by step and tick each clue as you use it.`,
            r`"লম্বার দিক থেকে দ্বিতীয়" গোনা হয় লম্বা প্রান্ত থেকে; "বেঁটের দিক থেকে দ্বিতীয়" গোনা হয় বেঁটে প্রান্ত থেকে। শৃঙ্খলে কোন প্রান্ত তা সবসময় চিহ্ন দিয়ে রাখো।

"R-এর চেয়ে কতগুলি ভারী?" মানে শৃঙ্খলে R-এর **বাঁ দিকে** কতজন তা গোনা। শৃঙ্খল পুরো না হলে দেখে নাও, সম্ভাব্য প্রতিটি ক্রমে সংখ্যাটি একই কি না। ছয়জন হলে ধাপে ধাপে শৃঙ্খল বানাও আর প্রতিটি তথ্য ব্যবহার করার পর টিক দাও।`,
          ),
        },
      ],
      examples: [
        {
          question: t('In a row, A is 10th from the left end and B is 12th from the right end. A is to the left of B, and there are 6 persons between them. How many persons are there in the row?', 'একটি সারিতে A বাঁ দিক থেকে 10ম এবং B ডান দিক থেকে 12তম। A আছে B-এর বাঁ দিকে, আর এদের দুজনের মাঝে 6 জন আছে। সারিতে মোট কতজন আছে?'),
          steps: [
            t('A is left of B, so nobody is counted twice.', 'A আছে B-এর বাঁ দিকে, তাই কেউ দুবার গোনা হয়নি।'),
            t('Total = 10 + 6 + 12 = 28.', 'মোট = 10 + 6 + 12 = 28।'),
          ],
          answer: t('28', '28 জন'),
        },
        {
          question: t('In a row, A is 10th from the left end and B is 12th from the right end. A is to the right of B, and there are 6 persons between them. How many persons are there in the row?', 'একটি সারিতে A বাঁ দিক থেকে 10ম এবং B ডান দিক থেকে 12তম। A আছে B-এর ডান দিকে, আর এদের দুজনের মাঝে 6 জন আছে। সারিতে মোট কতজন আছে?'),
          steps: [
            t('B is left of A: B from the left = 10 − 6 − 1 = 3.', 'B আছে A-এর বাঁ দিকে: বাঁ দিক থেকে B = 10 − 6 − 1 = 3।'),
            t('B is 3rd from the left and 12th from the right, so total = 3 + 12 − 1 = 14.', 'B বাঁ দিক থেকে 3য় এবং ডান দিক থেকে 12তম, তাই মোট = 3 + 12 − 1 = 14।'),
          ],
          answer: t('14', '14 জন'),
        },
        {
          question: t('In a row, A is 10th from the left end and B is 9th from the right end. They interchange their positions, and now A is 15th from the left end. What is B\'s new position from the right end?', 'একটি সারিতে A বাঁ দিক থেকে 10ম এবং B ডান দিক থেকে 9ম। দুজনে জায়গা বদল করার পর A এখন বাঁ দিক থেকে 15তম। ডান দিক থেকে B-এর নতুন স্থান কততম?'),
          steps: [
            t('Total = 15 + 9 − 1 = 23 (A\'s new place is B\'s old place).', 'মোট = 15 + 9 − 1 = 23 (A-এর নতুন জায়গা = B-এর পুরোনো জায়গা)।'),
            t('B now stands at A\'s old place, 10th from the left: from the right 23 − 10 + 1 = 14.', 'B এখন A-এর পুরোনো জায়গায়, বাঁ দিক থেকে 10ম: ডান দিক থেকে 23 − 10 + 1 = 14।'),
          ],
          answer: t('14th', '14তম'),
        },
        {
          question: t('Five boxes P, Q, R, S and T have different weights. Q is heavier than R but lighter than S. R is heavier than T but lighter than P. How many boxes are heavier than R?', 'পাঁচটি বাক্স P, Q, R, S ও T-এর ওজন আলাদা আলাদা। Q, R-এর চেয়ে ভারী কিন্তু S-এর চেয়ে হালকা। R, T-এর চেয়ে ভারী কিন্তু P-এর চেয়ে হালকা। কতগুলি বাক্স R-এর চেয়ে ভারী?'),
          steps: [
            t('Chains: S > Q > R and P > R > T.', 'শৃঙ্খল: S > Q > R এবং P > R > T।'),
            t('S, Q and P are heavier than R; only T is lighter. The order of S, Q, P among themselves does not matter.', 'S, Q ও P হল R-এর চেয়ে ভারী; শুধু T হালকা। S, Q, P নিজেদের মধ্যে কীভাবে আছে তাতে কিছু যায় আসে না।'),
          ],
          answer: t('3', '3টি'),
        },
        {
          question: t('Six friends A, B, C, D, E and F are of different heights. A is taller than B but shorter than C. D is taller than C. E is shorter than B. F is taller than D. Who is the third tallest?', 'ছয় বন্ধু A, B, C, D, E ও F-এর উচ্চতা আলাদা আলাদা। A, B-এর চেয়ে লম্বা কিন্তু C-এর চেয়ে বেঁটে। D, C-এর চেয়ে লম্বা। E, B-এর চেয়ে বেঁটে। F, D-এর চেয়ে লম্বা। লম্বার দিক থেকে তৃতীয় কে?'),
          steps: [
            t('Chains: C > A > B; D > C; B > E; F > D.', 'শৃঙ্খল: C > A > B; D > C; B > E; F > D।'),
            t('Joined: F > D > C > A > B > E.', 'জুড়লে: F > D > C > A > B > E।'),
            t('Third from the tall (left) end: C.', 'লম্বা (বাঁ) প্রান্ত থেকে তৃতীয়: C।'),
          ],
          answer: t('C', 'উত্তর: C'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('A simple plan for every ranking question', 'ক্রমের যেকোনো প্রশ্নের সহজ কৌশল'),
    sections: [
      { heading: t('1. Draw a short line', '১. একটি ছোটো রেখা আঁকো'), body: t('Draw a line with "L" at one end and "R" at the other (or top / bottom, front / back). Put each person on it. A 10-second drawing prevents most mistakes.', 'একটি রেখা আঁকো, এক প্রান্তে "L" আর অন্য প্রান্তে "R" (বা ওপর / নিচ, সামনে / পিছন)। প্রত্যেককে তাতে বসাও। 10 সেকেন্ডের ছবি বেশিরভাগ ভুল আটকায়।') },
      { heading: t('2. Bring everything to one end', '২. সব স্থান একই প্রান্তে আনো'), body: t('Change every "from the right" to "from the left" with N − r + 1. Two positions from the same end can be compared directly.', 'প্রতিটি "ডান দিক থেকে"-কে N − r + 1 দিয়ে "বাঁ দিক থেকে" করো। একই প্রান্ত থেকে দুটি স্থান সরাসরি তুলনা করা যায়।') },
      { heading: t('3. One person counted from both ends? Take 1 away', '৩. একজনকে দুই প্রান্ত থেকে গোনা? 1 বাদ দাও'), body: t('Whenever the same person (or the same place, after a swap) is counted from both ends, total = L + R − 1. When different people are counted, nobody is counted twice.', 'যখনই একই ব্যক্তিকে (বা জায়গা বদলের পর একই জায়গাকে) দুই প্রান্ত থেকে গোনা হয়, মোট = L + R − 1। আলাদা লোককে গোনা হলে কেউ দুবার গোনা হয় না।') },
      { heading: t('4. Comparisons: one direction only', '৪. তুলনা: শুধু এক দিকে'), body: t('Write every clue with ">" pointing the same way (taller / older / heavier on the left). Start with the "but" sentences, then join the rest.', 'প্রতিটি তথ্য ">" দিয়ে একই দিকে লেখো (লম্বা / বড়ো / ভারী বাঁ দিকে)। "কিন্তু"-ওয়ালা বাক্য দিয়ে শুরু করো, তারপর বাকিগুলি জোড়ো।') },
      { heading: t('5. Check against the options', '৫. বিকল্পের সঙ্গে মিলিয়ে নাও'), body: t('Wrong options are usually 1 more or 1 less (the ±1 forgotten), the other end, or the old position after a swap. If two options differ by 1, recheck the ±1.', 'ভুল বিকল্পগুলি সাধারণত 1 বেশি বা 1 কম (±1 ভুলে যাওয়া), উল্টো প্রান্ত, বা জায়গা বদলের আগের স্থান। দুটি বিকল্পে 1-এর তফাত থাকলে ±1 আবার দেখে নাও।') },
    ],
  },
  practice: {
    question: t('In a row of 50 students, Amit is 18th from the left end and Puja is 20th from the right end. How many students are there between them?', '50 জন ছাত্রছাত্রীর একটি সারিতে অমিত বাঁ দিক থেকে 18তম এবং পূজা ডান দিক থেকে 20তম। এদের দুজনের মাঝে কতজন ছাত্রছাত্রী আছে?'),
    steps: [
      t('Puja from the left = 50 − 20 + 1 = 31.', 'বাঁ দিক থেকে পূজা = 50 − 20 + 1 = 31।'),
      t('Between = 31 − 18 − 1 = 12. (Check: 50 − (18 + 20) = 12.)', 'মাঝে = 31 − 18 − 1 = 12। (যাচাই: 50 − (18 + 20) = 12।)'),
    ],
    answer: t('12', '12 জন'),
  },
  rules: [
    {
      label: t('Total in a row', 'সারিতে মোট'),
      latex: r`N = L + R - 1`,
      explain: t('The person is in both counts, so take 1 away.', 'ব্যক্তিটি দুটি গোনাতেই আছে, তাই 1 বাদ দাও।'),
    },
    {
      label: t('Position from the other end', 'অন্য প্রান্ত থেকে স্থান'),
      latex: r`R = N - L + 1`,
      explain: t('Works for left / right, front / back and top / bottom.', 'বাঁ / ডান, সামনে / পিছন, ওপর / নিচ সবেতেই খাটে।'),
    },
    {
      label: t('Persons between two people', 'দুজনের মাঝে লোক'),
      latex: r`\text{no crossing: } N - (L + R),\qquad \text{crossing: } L + R - N - 2`,
      explain: t('Or convert both to "from the left" and use bigger − smaller − 1.', 'অথবা দুজনকেই "বাঁ দিক থেকে" করে বড়ো − ছোটো − 1 নাও।'),
    },
    {
      label: t('Total from k persons between', 'মাঝে k জন থেকে মোট'),
      latex: r`\text{A left of B: } L + k + R,\qquad \text{B left of A: } L + R - k - 2`,
      explain: t('Read carefully who is on which side.', 'কে কোন দিকে আছে মন দিয়ে পড়ো।'),
    },
    {
      label: t('Rank list with failed / absent students', 'ফেল / অনুপস্থিত সহ মেধা তালিকা'),
      latex: r`\text{class} = (L + R - 1) + \text{failed} + \text{absent}`,
      explain: t('L + R − 1 counts only the students who were ranked.', 'L + R − 1 শুধু যাদের স্থান আছে তাদের গোনে।'),
    },
  ],
  tips: [
    t('Never forget the −1 in L + R − 1, or the +1 in N − L + 1.', 'L + R − 1-এর −1 আর N − L + 1-এর +1 কখনও ভুলো না।'),
    t('If N − (L + R) comes out negative, the two people have crossed: use L + R − N − 2.', 'N − (L + R) ঋণাত্মক এলে দুজন পেরিয়ে গেছে: L + R − N − 2 নাও।'),
    t('After a swap, a person\'s new position is the other person\'s old position.', 'জায়গা বদলের পর একজনের নতুন স্থান = অন্যজনের পুরোনো স্থান।'),
    t('In comparisons, turn "shorter / younger / lighter" around so that all chains point the same way.', 'তুলনায় "বেঁটে / ছোটো / হালকা" উল্টে লেখো, যাতে সব শৃঙ্খল একই দিকে থাকে।'),
    t('"Second shortest" is counted from the short end, not the tall end.', '"বেঁটের দিক থেকে দ্বিতীয়" গোনা হয় বেঁটে প্রান্ত থেকে, লম্বা প্রান্ত থেকে নয়।'),
  ],
};
