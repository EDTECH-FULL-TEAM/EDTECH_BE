'use strict';

/**
 * "How to solve" concept sheet: Reasoning / Ranking & Order.
 * Format: see ./validate.js header.
 */

module.exports = [
  {
    subject: 'reasoning',
    topic: 'ranking_order',
    title: { en: 'Ranking & Order', bn: 'ক্রম ও স্থান নির্ণয়', hi: 'क्रम और स्थान' },
    overview: {
      en: `Ranking & Order questions place people in a **row**, a **queue** or a **rank list** and ask about their positions. The common types are: the position from the **other end** or the **total** ($L + R - 1$), **rank in a class** (sometimes with students who failed or were absent), the number of people **between two persons**, two people who **interchange** places, and **comparison ranking** ("A is taller than B but shorter than C ... who is the second tallest?"). For every row question, turn all positions into positions **from one end** (usually the left) and draw a small line on the rough sheet. For comparisons, write each clue as a chain with ">" and join the chains.`,
      bn: `ক্রম ও স্থান নির্ণয়ের প্রশ্নে কয়েকজনকে একটি **সারি**, **লাইন** বা **মেধা তালিকায়** রাখা হয় এবং তাদের স্থান জানতে চাওয়া হয়। প্রচলিত ধরনগুলি হল: **অন্য প্রান্ত** থেকে স্থান বা **মোট সংখ্যা** ($L + R - 1$), **ক্লাসে স্থান** (কখনও ফেল করা বা অনুপস্থিত ছাত্রছাত্রী সহ), **দুজনের মাঝে** কতজন, দুজনের **জায়গা বদল**, এবং **তুলনা করে ক্রম** ("A, B-এর চেয়ে লম্বা কিন্তু C-এর চেয়ে বেঁটে ... লম্বার দিক থেকে দ্বিতীয় কে?")। সারির যেকোনো প্রশ্নে সব স্থানকে **একই প্রান্ত থেকে** (সাধারণত বাঁ দিক থেকে) লিখে নিন এবং রাফ খাতায় একটি ছোটো রেখা এঁকে নিন। তুলনার প্রশ্নে প্রতিটি তথ্য ">" দিয়ে শৃঙ্খল হিসেবে লিখে শৃঙ্খলগুলি জুড়ে দিন।`,
    },
    formulas: [
      {
        key: 'row_total',
        label: { en: 'Total in a row / position from the other end', bn: 'সারিতে মোট / অন্য প্রান্ত থেকে স্থান' },
        latex: 'N = L + R - 1,\\qquad R = N - L + 1',
        variables: [
          { symbol: 'N', meaning: { en: 'Number of people in the row', bn: 'সারিতে মোট লোক' } },
          { symbol: 'L', meaning: { en: 'Position from the left (or top / front)', bn: 'বাঁ দিক (বা ওপর / সামনে) থেকে স্থান' } },
          { symbol: 'R', meaning: { en: 'Position from the right (or bottom / back)', bn: 'ডান দিক (বা নিচ / পিছন) থেকে স্থান' } },
        ],
        explanation: {
          en: 'Rahul is 15th from the left in a row of 40: from the right he is $40 - 15 + 1 = 26$th. Mita is 9th from the left and 14th from the right: the row has $9 + 14 - 1 = 22$ girls.',
          bn: '40 জনের সারিতে রাহুল বাঁ দিক থেকে 15তম: ডান দিক থেকে সে $40 - 15 + 1 = 26$তম। মিতা বাঁ দিক থেকে 9ম এবং ডান দিক থেকে 14তম: সারিতে $9 + 14 - 1 = 22$ জন মেয়ে।',
        },
      },
      {
        key: 'persons_between',
        label: { en: 'Persons between two people', bn: 'দুজনের মাঝে লোক' },
        latex: '\\text{No overlap: } N - (L + R),\\qquad \\text{Overlap: } L + R - N - 2',
        explanation: {
          en: 'Row of 40, A 12th from the left, B 15th from the right: $40 - (12 + 15) = 13$ between. Row of 25, A 15th from the left, B 18th from the right: $15 + 18 > 25$, so the counts cross and $15 + 18 - 25 - 2 = 6$ are between.',
          bn: '40 জনের সারি, A বাঁ দিক থেকে 12তম, B ডান দিক থেকে 15তম: মাঝে $40 - (12 + 15) = 13$ জন। 25 জনের সারি, A বাঁ দিক থেকে 15তম, B ডান দিক থেকে 18তম: $15 + 18 > 25$, তাই গোনা দুটি পেরিয়ে গেছে, মাঝে $15 + 18 - 25 - 2 = 6$ জন।',
        },
      },
    ],
    derivation_rules: [
      {
        title: { en: 'Change everything to "from the left"', bn: 'সব স্থানকে "বাঁ দিক থেকে" করে নিন' },
        body: {
          en: 'A position from the right $r$ is $N - r + 1$ from the left. Once both people are counted from the same end, persons between = bigger − smaller − 1.\n\nExample: row of 40, B 15th from the right → $40 - 15 + 1 = 26$th from the left. With A 12th from the left: $26 - 12 - 1 = 13$ between.',
          bn: 'ডান দিক থেকে $r$তম মানে বাঁ দিক থেকে $N - r + 1$তম। দুজনকে একই প্রান্ত থেকে গুনলে মাঝে = বড়ো − ছোটো − 1।\n\nউদাহরণ: 40 জনের সারি, B ডান দিক থেকে 15তম → বাঁ দিক থেকে $40 - 15 + 1 = 26$তম। A বাঁ দিক থেকে 12তম হলে মাঝে $26 - 12 - 1 = 13$ জন।',
        },
      },
      {
        title: { en: 'Rank list with failed / absent students', bn: 'ফেল / অনুপস্থিত সহ মেধা তালিকা' },
        body: {
          en: 'Ranks "among those who passed" give only the students who passed: $L + R - 1$. Then add the failed and the absent students.\n\nExample: 7th from the top and 26th from the bottom among those who passed, 5 failed, 3 absent → $7 + 26 - 1 = 32$ passed, class $= 32 + 5 + 3 = 40$.',
          bn: '"পাস করাদের মধ্যে" স্থান থেকে পাওয়া যায় শুধু পাস করা ছাত্রছাত্রী: $L + R - 1$। তারপর ফেল করা ও অনুপস্থিতদের যোগ করুন।\n\nউদাহরণ: পাস করাদের মধ্যে ওপর থেকে 7ম ও নিচ থেকে 26তম, 5 জন ফেল, 3 জন অনুপস্থিত → পাস $7 + 26 - 1 = 32$ জন, ক্লাসে $32 + 5 + 3 = 40$ জন।',
        },
      },
      {
        title: { en: 'Interchange of places', bn: 'জায়গা বদল' },
        body: {
          en: 'After A and B swap, A stands on B\'s old place. So A\'s new position from one end and B\'s old position from the other end describe the **same place**: total $=$ their sum $- 1$.\n\nExample: A 10th from the left, B 9th from the right; after the swap A is 15th from the left → $15 + 9 - 1 = 23$ persons. B is now at A\'s old place, 10th from the left, which is $23 - 10 + 1 = 14$th from the right.',
          bn: 'A ও B জায়গা বদল করলে A দাঁড়ায় B-এর পুরোনো জায়গায়। তাই এক প্রান্ত থেকে A-এর নতুন স্থান আর অন্য প্রান্ত থেকে B-এর পুরোনো স্থান **একই জায়গা** বোঝায়: মোট $=$ যোগফল $- 1$।\n\nউদাহরণ: A বাঁ দিক থেকে 10ম, B ডান দিক থেকে 9ম; জায়গা বদলের পর A বাঁ দিক থেকে 15তম → মোট $15 + 9 - 1 = 23$ জন। B এখন A-এর পুরোনো জায়গায়, বাঁ দিক থেকে 10ম, অর্থাৎ ডান দিক থেকে $23 - 10 + 1 = 14$তম।',
        },
      },
      {
        title: { en: 'Comparison: build one chain', bn: 'তুলনা: একটি শৃঙ্খল তৈরি করুন' },
        body: {
          en: 'Write ">" for taller / older / heavier / more marks. "A is taller than B but shorter than C" is $C > A > B$. Turn every "shorter / younger" clue around, then join chains at the common letter.\n\nExample: $C > A > B$, $D > C$, $B > E$ → $D > C > A > B > E$: the second tallest is **C**. If two places stay open, the answer is valid only when the asked person is the same in every possible order.',
          bn: 'বেশি লম্বা / বয়সে বড়ো / ভারী / বেশি নম্বর বোঝাতে ">" লিখুন। "A, B-এর চেয়ে লম্বা কিন্তু C-এর চেয়ে বেঁটে" হল $C > A > B$। প্রতিটি "বেঁটে / ছোটো" তথ্য উল্টে লিখুন, তারপর সাধারণ বর্ণে শৃঙ্খলগুলি জুড়ুন।\n\nউদাহরণ: $C > A > B$, $D > C$, $B > E$ → $D > C > A > B > E$: লম্বার দিক থেকে দ্বিতীয় **C**। দুটি জায়গা অনিশ্চিত থাকলে, উত্তর তখনই ঠিক যখন সম্ভাব্য প্রতিটি ক্রমে চাওয়া ব্যক্তি একই।',
        },
      },
    ],
    speed_tricks: [
      {
        title: { en: 'Same rank from both ends', bn: 'দুই প্রান্ত থেকেই একই স্থান' },
        body: {
          en: 'If someone is $k$th from either end, the row has $2k - 1$ people and the person is exactly in the middle. 11th from both ends → **21** people.',
          bn: 'কেউ দুই প্রান্ত থেকেই $k$তম হলে সারিতে $2k - 1$ জন, আর সে ঠিক মাঝখানে। দুই প্রান্ত থেকেই 11তম → **21** জন।',
        },
        approx_time_saved_sec: 10,
      },
      {
        title: { en: 'Check for overlap before using N − (L + R)', bn: 'N − (L + R) বসানোর আগে পেরোনো কি না দেখুন' },
        body: {
          en: 'If $L + R < N$, the two people do not cross: between $= N - (L + R)$. If $L + R > N$, they cross: between $= L + R - N - 2$. A negative answer is the sign you used the wrong one.',
          bn: '$L + R < N$ হলে দুজন একে অন্যকে পেরোয় না: মাঝে $= N - (L + R)$। $L + R > N$ হলে পেরিয়ে যায়: মাঝে $= L + R - N - 2$। উত্তর ঋণাত্মক এলে বুঝবেন ভুল সূত্র বসিয়েছেন।',
        },
        approx_time_saved_sec: 20,
      },
      {
        title: { en: 'Total from "k persons between"', bn: '"মাঝে k জন" থেকে মোট' },
        body: {
          en: 'A $L$th from the left, B $R$th from the right, $k$ between: if A is left of B, total $= L + k + R$; if B is left of A (they cross), total $= L + R - k - 2$.\n\nA 10th from the left, B 12th from the right, 6 between → $10 + 6 + 12 = 28$, or $10 + 12 - 6 - 2 = 14$ if they cross.',
          bn: 'A বাঁ দিক থেকে $L$তম, B ডান দিক থেকে $R$তম, মাঝে $k$ জন: A যদি B-এর বাঁ দিকে থাকে, মোট $= L + k + R$; B যদি A-এর বাঁ দিকে থাকে (পেরিয়ে গেছে), মোট $= L + R - k - 2$।\n\nA বাঁ দিক থেকে 10ম, B ডান দিক থেকে 12তম, মাঝে 6 জন → $10 + 6 + 12 = 28$, আর পেরিয়ে গেলে $10 + 12 - 6 - 2 = 14$।',
        },
        approx_time_saved_sec: 30,
      },
    ],
    common_traps: [
      {
        en: '**Forgetting the − 1.** 9th from the left and 14th from the right means $9 + 14 - 1 = 22$, not 23: the person is in both counts.',
        bn: '**− 1 ভুলে যাওয়া।** বাঁ দিক থেকে 9ম ও ডান দিক থেকে 14তম মানে $9 + 14 - 1 = 22$, 23 নয়: ব্যক্তিটি দুটি গোনাতেই আছে।',
      },
      {
        en: '**Leaving out failed or absent students.** Ranks among those who passed count only them; the class also has the failed and the absent.',
        bn: '**ফেল বা অনুপস্থিতদের বাদ দেওয়া।** পাস করাদের মধ্যে স্থান শুধু তাদেরই গোনে; ক্লাসে ফেল করা ও অনুপস্থিতরাও আছে।',
      },
      {
        en: '**Old position after a swap.** After the interchange use A\'s NEW position (B\'s old place), not A\'s old one.',
        bn: '**জায়গা বদলের পর পুরোনো স্থান নেওয়া।** জায়গা বদলের পর A-এর নতুন স্থান (B-এর পুরোনো জায়গা) নিন, A-এর পুরোনো স্থান নয়।',
      },
      {
        en: '**Counting from the wrong end in comparisons.** "Second shortest" is counted from the short end; "second tallest" from the tall end.',
        bn: '**তুলনায় ভুল প্রান্ত থেকে গোনা।** "বেঁটের দিক থেকে দ্বিতীয়" গোনা হয় বেঁটে প্রান্ত থেকে; "লম্বার দিক থেকে দ্বিতীয়" লম্বা প্রান্ত থেকে।',
      },
    ],
  },
];
