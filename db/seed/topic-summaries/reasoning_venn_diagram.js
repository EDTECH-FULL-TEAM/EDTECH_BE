'use strict';

/**
 * "How to solve" concept sheet: Reasoning / Venn Diagrams.
 * Format: see ./validate.js header.
 */

module.exports = [
  {
    subject: 'reasoning',
    topic: 'venn_diagram',
    title: { en: 'Venn Diagrams', bn: 'ভেন চিত্র', hi: 'वेन आरेख' },
    overview: {
      en: `A Venn diagram shows groups as circles or other shapes. The questions are of these kinds: choose the **picture** for three groups, choose the **groups** for a picture, read the **numbers or letters** in the parts, say what a **shaded part** stands for, and **count** people in two or three groups. For pictures, compare the groups two at a time (inside, cutting, apart). For counting, fill the parts from the middle outwards.`,
      bn: `ভেন চিত্রে প্রতিটি দলকে বৃত্ত বা অন্য আকৃতি দিয়ে দেখানো হয়। প্রশ্ন কয়েক রকম: তিনটি দলের **ছবি** বাছা, ছবি দেখে **দল** বাছা, অংশের **সংখ্যা বা অক্ষর** পড়া, **রং করা অংশ** কী বোঝায় বলা, আর দুটি বা তিনটি দলের লোক **গোনা**। ছবির প্রশ্নে দুটি করে দল মিলিয়ে দেখো (ভিতরে, ছেদ, আলাদা)। গোনার প্রশ্নে মাঝখান থেকে বাইরের দিকে অংশগুলি ভরো।`,
    },
    formulas: [
      {
        key: 'two_sets',
        label: { en: 'At least one of two groups', bn: 'দুই দলের অন্তত একটিতে' },
        latex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
        explanation: {
          en: '30 play cricket, 25 play football, 10 play both: at least one $= 30 + 25 - 10 = 45$. In a class of 50, those who play neither $= 50 - 45 = 5$.',
          bn: '30 জন ক্রিকেট, 25 জন ফুটবল, 10 জন দুটিই খেলে: অন্তত একটি $= 30 + 25 - 10 = 45$। ক্লাসে 50 জন হলে কোনোটিই খেলে না $= 50 - 45 = 5$ জন।',
        },
      },
      {
        key: 'three_sets',
        label: { en: 'At least one of three groups', bn: 'তিন দলের অন্তত একটিতে' },
        latex: 'n(A \\cup B \\cup C) = n(A)+n(B)+n(C) - n(A\\cap B) - n(B\\cap C) - n(C\\cap A) + n(A\\cap B\\cap C)',
        explanation: {
          en: 'Groups 28, 24, 20; pairs 10, 8, 7; all three 4: $28+24+20-10-8-7+4 = 51$.',
          bn: 'দল 28, 24, 20; জোড়া 10, 8, 7; তিনটিই 4: $28+24+20-10-8-7+4 = 51$।',
        },
      },
    ],
    derivation_rules: [
      {
        title: { en: 'Picture for three groups', bn: 'তিন দলের ছবি' },
        body: {
          en: 'Write the relation of each pair: **inside** (all A are B), **cutting** (some A are B, not all, and not all B are A), **apart** (no A is B). Example: Mothers, Women, Doctors: mothers inside women; doctors cut both.',
          bn: 'প্রতিটি জোড়ার সম্পর্ক লেখো: **ভিতরে** (সব A-ই B), **ছেদ** (কিছু A হল B, সবাই নয়, আবার সব B-ও A নয়), **আলাদা** (কোনো A-ই B নয়)। উদাহরণ: মা, মহিলা, ডাক্তার: মা মহিলার ভিতরে; ডাক্তার দুটিকেই ছেদ করে।',
        },
      },
      {
        title: { en: 'Reading a part of a picture', bn: 'ছবির কোনো অংশ পড়া' },
        body: {
          en: 'A part is described by saying, for **every** shape, inside or outside. "Teachers and singers but not players" = inside circle, inside square, outside triangle (when circle = teachers, square = singers, triangle = players).',
          bn: 'কোনো অংশ বোঝাতে **প্রতিটি** আকৃতির জন্য বলতে হয় ভিতরে না বাইরে। "শিক্ষক ও গায়ক কিন্তু খেলোয়াড় নয়" = বৃত্তের ভিতরে, বর্গক্ষেত্রের ভিতরে, ত্রিভুজের বাইরে (যখন বৃত্ত = শিক্ষক, বর্গক্ষেত্র = গায়ক, ত্রিভুজ = খেলোয়াড়)।',
        },
      },
      {
        title: { en: 'Three-group counting order', bn: 'তিন দলের গোনার ক্রম' },
        body: {
          en: 'Middle first, then "both only" = pair − middle, then "only" = group − the three parts of its circle already known.\n\nExample: tea 26, tea and coffee 12, milk and tea 9, all three 5: both-only parts $7$ and $4$, only tea $= 26 - 7 - 4 - 5 = 10$.',
          bn: 'আগে মাঝখান, তারপর "শুধু দুটি" = জোড়া − মাঝখান, তারপর "শুধু একটি" = দল − ওই বৃত্তের জানা তিনটি অংশ।\n\nউদাহরণ: চা 26, চা ও কফি 12, দুধ ও চা 9, তিনটিই 5: শুধু-দুটি অংশ $7$ ও $4$, শুধু চা $= 26 - 7 - 4 - 5 = 10$।',
        },
      },
    ],
    speed_tricks: [
      {
        title: { en: 'Cut wrong pictures with one pair', bn: 'একটি জোড়া দিয়ে ভুল ছবি বাদ' },
        body: {
          en: 'Start with the easiest pair. If one group lies wholly inside another, drop every picture with no circle inside a circle.',
          bn: 'সবচেয়ে সহজ জোড়া দিয়ে শুরু করো। একটি দল পুরোপুরি অন্যটির ভিতরে হলে, যে ছবিতে কোনো বৃত্ত অন্য বৃত্তের ভিতরে নেই সেগুলি বাদ।',
        },
        approx_time_saved_sec: 15,
      },
      {
        title: { en: 'Exactly two and at least two', bn: 'ঠিক দুটি আর অন্তত দুটি' },
        body: {
          en: 'With $S$ = sum of the three "both" numbers and $k$ = all three: exactly two $= S - 3k$, at least two $= S - 2k$. For $S = 28$, $k = 4$: 16 and 20.',
          bn: 'তিনটি "দুটিই"-এর যোগফল $S$ আর তিনটিই $k$ হলে: ঠিক দুটি $= S - 3k$, অন্তত দুটি $= S - 2k$। $S = 28$, $k = 4$ হলে 16 আর 20।',
        },
        approx_time_saved_sec: 25,
      },
      {
        title: { en: 'Everyone in at least one group', bn: 'সবাই অন্তত একটি দলে' },
        body: {
          en: 'Then both = first + second − total. Total 70, cricket 45, football 40: both $= 85 - 70 = 15$.',
          bn: 'তখন দুটিই = প্রথম + দ্বিতীয় − মোট। মোট 70, ক্রিকেট 45, ফুটবল 40: দুটিই $= 85 - 70 = 15$।',
        },
        approx_time_saved_sec: 20,
      },
    ],
    common_traps: [
      {
        en: '**Counting the common part twice.** $n(A) + n(B)$ is bigger than the number of people; take away "both" once.',
        bn: '**সাধারণ অংশ দুবার গোনা।** $n(A) + n(B)$ লোকসংখ্যার চেয়ে বেশি হয়; "দুটিই" একবার বাদ দাও।',
      },
      {
        en: '**Mixing "both" with "only both".** "Like tea and coffee" includes those who like milk too, unless the question says "but not milk".',
        bn: '**"দুটিই" আর "শুধু দুটি" গুলিয়ে ফেলা।** "চা ও কফি পছন্দ করে"-র মধ্যে দুধ পছন্দ করারাও আছে, যদি না প্রশ্নে বলে "কিন্তু দুধ নয়"।',
      },
      {
        en: '**Forgetting "neither".** The total can include people who are outside every circle.',
        bn: '**"কোনোটিই নয়" ভুলে যাওয়া।** মোটের মধ্যে এমন লোকও থাকতে পারে যারা সব বৃত্তের বাইরে।',
      },
    ],
  },
];
