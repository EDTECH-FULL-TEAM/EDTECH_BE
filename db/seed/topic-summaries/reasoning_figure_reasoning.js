'use strict';

/**
 * "How to solve" concept sheet: Reasoning / Figure Reasoning.
 * Format: see ./validate.js header.
 */

module.exports = [
  {
    subject: 'reasoning',
    topic: 'figure_reasoning',
    title: { en: 'Figure Reasoning', bn: 'ছবির যুক্তি', hi: 'आकृति तर्क' },
    overview: {
      en: 'These questions are pictures. The common kinds are: the **next figure** of a series, the **hidden** (embedded) figure, the **analogy** P : Q :: R : ?, the **odd** figure out of four, the **mirror** and **water** image, and **counting** triangles, squares or rectangles. Look at **one part at a time** (a turn, a moving mark, the number of dots or sides, the filling) and remove the answers that break its rule.',
      bn: 'এই প্রশ্নগুলি ছবির। প্রচলিত ধরন: সারির **পরের ছবি**, **লুকানো** (নিহিত) ছবি, P : Q :: R : ? **সাদৃশ্য**, চারটির মধ্যে **বেমানান** ছবি, **আয়না** ও **জল** প্রতিবিম্ব, আর ত্রিভুজ, বর্গ বা আয়তক্ষেত্র **গোনা**। **এক বারে একটা অংশ** দেখো (ঘোরা, চলমান চিহ্ন, বিন্দু বা বাহুর সংখ্যা, ভরাট) আর যে উত্তরে নিয়ম ভাঙে তা বাদ দাও।',
    },
    formulas: [],
    derivation_rules: [
      {
        title: { en: 'Series: one part at a time', bn: 'সারি: এক বারে একটা অংশ' },
        body: {
          en: 'Find how one part changes from picture 1 to 2 and check it from 2 to 3.\n\nExample: a figure turned 0°, 90°, 180° is next at **270°**. A turn that grows 45°, 90°, 135° is followed by **180°**.',
          bn: 'একটা অংশ 1 থেকে 2 নম্বর ছবিতে কীভাবে বদলাল বের করো, 2 থেকে 3-এ মিলিয়ে দেখো।\n\nউদাহরণ: ছবি 0°, 90°, 180° ঘোরা থাকলে পরেরটা **270°**-তে। ঘোরা 45°, 90°, 135° করে বাড়লে তার পরে **180°**।',
        },
      },
      {
        title: { en: 'Mirror and water', bn: 'আয়না আর জল' },
        body: {
          en: 'Mirror at the side: left and right change places, the order of letters reverses. Water below: top and bottom change places, the order stays.\n\nExample: in a side mirror the group **F R 4** is read from the mirror as 4, R, F, each turned over.',
          bn: 'পাশে আয়না: বাঁ-ডান বদলায়, অক্ষরের ক্রম উল্টে যায়। নিচে জল: ওপর-নিচ বদলায়, ক্রম একই থাকে।\n\nউদাহরণ: পাশের আয়নায় **F R 4** দলটি দেখায় 4, R, F ক্রমে, প্রতিটি উল্টানো।',
        },
      },
      {
        title: { en: 'Counting by size', bn: 'মাপ ধরে গোনা' },
        body: {
          en: 'Smallest pieces first, then 2 pieces, 3 pieces, up to the whole figure.\n\nA square with both diagonals: $4 + 4 = 8$ triangles. A 3 × 3 board: $9 + 4 + 1 = 14$ squares. A 3 × 2 board: $6 \\times 3 = 18$ rectangles.',
          bn: 'আগে সবচেয়ে ছোটো টুকরো, তারপর 2 টুকরো, 3 টুকরো, এভাবে পুরো ছবি পর্যন্ত।\n\nদুটি কর্ণ সহ বর্গে $4 + 4 = 8$ টি ত্রিভুজ। 3 × 3 ছকে $9 + 4 + 1 = 14$ টি বর্গ। 3 × 2 ছকে $6 \\times 3 = 18$ টি আয়তক্ষেত্র।',
        },
      },
      {
        title: { en: 'Odd one and analogy', bn: 'বেমানান ছবি আর সাদৃশ্য' },
        body: {
          en: 'For the odd figure, ask what three share: the same figure turned, the same inner and outer shape, or dots equal to sides. For an analogy, say the change from P to Q in words and do it to R.',
          bn: 'বেমানান ছবিতে দেখো তিনটির মিল কোথায়: একই ছবির ঘোরানো রূপ, ভিতর-বাইরে একই আকৃতি, নাকি বিন্দু বাহুর সমান। সাদৃশ্যে P থেকে Q-এর বদলটা মুখে বলো আর R-এ সেটাই করো।',
        },
      },
    ],
    speed_tricks: [
      {
        title: { en: 'Cross out, do not construct', bn: 'আঁকতে যেয়ো না, বাদ দাও' },
        body: {
          en: 'One checked part usually removes two or three answers. You do not need to imagine the whole answer first.',
          bn: 'একটা অংশ মিলিয়েই সাধারণত দুটো-তিনটে উত্তর বাদ যায়। আগে থেকে পুরো উত্তর কল্পনা করার দরকার নেই।',
        },
        approx_time_saved_sec: 15,
      },
      {
        title: { en: 'Mirror: check the first character', bn: 'আয়না: প্রথম অক্ষর দেখো' },
        body: {
          en: 'In a side mirror the answer must begin with the last character of the question, turned over.',
          bn: 'পাশের আয়নায় উত্তরের শুরুতে থাকবে প্রশ্নের শেষ অক্ষর, উল্টানো অবস্থায়।',
        },
        approx_time_saved_sec: 10,
      },
      {
        title: { en: 'Lines from the top of a triangle', bn: 'ত্রিভুজের ওপর থেকে টানা রেখা' },
        body: {
          en: 'With $k$ lines from the top corner to the base there are $1 + 2 + \\dots + (k+1)$ triangles; $j$ lines parallel to the base multiply this by $j + 1$. For $k = 2$, $j = 1$: $6 \\times 2 = 12$.',
          bn: 'ওপরের কোণ থেকে ভূমিতে $k$ টি রেখা থাকলে ত্রিভুজ $1 + 2 + \\dots + (k+1)$ টি; ভূমির সমান্তরাল $j$ টি রেখা থাকলে তার $j + 1$ গুণ। $k = 2$, $j = 1$ হলে $6 \\times 2 = 12$।',
        },
        approx_time_saved_sec: 30,
      },
    ],
    common_traps: [
      {
        en: '**Mixing up turning and mirroring.** A mirror image cannot be made by turning an unsymmetrical figure.',
        bn: '**ঘোরানো আর আয়নার প্রতিবিম্ব গুলিয়ে ফেলা।** যে ছবির দুই পাশ এক রকম নয়, তাকে ঘুরিয়ে আয়না-প্রতিবিম্ব বানানো যায় না।',
      },
      {
        en: '**Turning the hidden figure.** It has to lie in the big figure exactly as given.',
        bn: '**লুকানো ছবিটা ঘুরিয়ে খোঁজা।** যেমন দেওয়া আছে ঠিক তেমনই বড়ো ছবিতে থাকতে হবে।',
      },
      {
        en: '**Counting only the small pieces.** Shapes made of several pieces count too.',
        bn: '**শুধু ছোটো টুকরো গোনা।** কয়েকটা টুকরো জুড়ে তৈরি আকৃতিও গুনতে হবে।',
      },
    ],
  },
];
