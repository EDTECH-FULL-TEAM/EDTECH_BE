'use strict';

/**
 * "How to solve" concept sheet: Reasoning / Inequality.
 * Format: see ./validate.js header.
 */

module.exports = [
  {
    subject: 'reasoning',
    topic: 'inequality',
    title: { en: 'Inequality', bn: 'অসমতা', hi: 'असमानता' },
    overview: {
      en: 'Inequality questions give a few comparisons with the signs >, ≥, =, ≤ and < (sometimes hidden behind symbols such as @ or #) and ask which **conclusion is definitely true**. For each conclusion, find the path between its two letters through common letters. If all signs on the path face the same way, the letters can be compared; if the direction changes, they cannot. One strict sign on a one-way path makes the result strict. When neither of two conclusions is certain but one of them must be true, the answer is "either I or II".',
      bn: 'অসমতার প্রশ্নে >, ≥, =, ≤, < চিহ্ন দিয়ে কয়েকটি তুলনা দেওয়া থাকে (কখনও @ বা #-এর মতো সংকেতে) এবং জানতে চাওয়া হয় কোন **সিদ্ধান্ত নিশ্চিতভাবে সত্য**। প্রতিটি সিদ্ধান্তের দুটি অক্ষরের মাঝে সাধারণ অক্ষর ধরে পথ খোঁজো। পথের সব চিহ্ন একই দিকে থাকলে তুলনা করা যায়; দিক বদলে গেলে যায় না। একমুখী পথে একটি কড়া চিহ্ন থাকলেই ফল কড়া। দুটি সিদ্ধান্তের কোনোটি আলাদা করে নিশ্চিত না হলেও একটি যদি সত্য হতেই হয়, উত্তর "হয় I নয় II"।',
    },
    formulas: [],
    derivation_rules: [
      {
        title: { en: 'Join along the path', bn: 'পথ ধরে জোড়ো' },
        body: {
          en: 'To compare two letters, travel from one to the other through common letters. Turn a statement round if needed: B < C is the same as C > B.\n\nExample: from A ≥ B, C < B, C = D the path from A to D is A ≥ B > C = D, so A > D.',
          bn: 'দুটি অক্ষর তুলনা করতে সাধারণ অক্ষর ধরে একটি থেকে অন্যটিতে যাও। দরকারে বিবৃতি উল্টে নাও: B < C আর C > B একই।\n\nউদাহরণ: A ≥ B, C < B, C = D থেকে A থেকে D-এর পথ A ≥ B > C = D, তাই A > D।',
        },
      },
      {
        title: { en: 'Strength of the result', bn: 'ফল কতটা জোরালো' },
        body: {
          en: 'On a one-way path: any > gives >; only ≥ and = give ≥; only = gives =. The same holds for <, ≤ and =.\n\nIf the path has both kinds, such as P > Q ≤ R, there is no relation between P and R.',
          bn: 'একমুখী পথে: একটি > থাকলে ফল >; শুধু ≥ ও = থাকলে ≥; শুধু = থাকলে =। <, ≤ ও =-এর ক্ষেত্রেও একই নিয়ম।\n\nপথে দুই রকম চিহ্ন থাকলে, যেমন P > Q ≤ R, তাহলে P আর R-এর কোনো সম্পর্ক নেই।',
        },
      },
      {
        title: { en: 'Either I or II', bn: 'হয় I নয় II' },
        body: {
          en: 'All three must hold: neither conclusion is certain alone, both use the same two letters, and together they cover every possible case.\n\nExample: from A ≥ B, the conclusions A > B and A = B form an either-or pair.',
          bn: 'তিনটিই লাগবে: আলাদা করে কোনোটি নিশ্চিত নয়, দুটিতে একই দুই অক্ষর, আর দুটি মিলে সব সম্ভাব্য অবস্থা ঢাকে।\n\nউদাহরণ: A ≥ B থেকে A > B আর A = B মিলে "হয় এটি নয় ওটি" জোড়া।',
        },
      },
    ],
    speed_tricks: [
      {
        title: { en: 'Stop at the first change of direction', bn: 'দিক বদলালেই থামো' },
        body: { en: 'As soon as the path turns from going down to going up (or the other way), mark the conclusion as not certain.', bn: 'পথ নামতে নামতে উঠতে শুরু করলেই (বা উল্টোটা), সিদ্ধান্তটিকে "নিশ্চিত নয়" ধরে নাও।' },
        approx_time_saved_sec: 10,
      },
      {
        title: { en: 'Cross out options early', bn: 'আগেই বিকল্প কাটো' },
        body: { en: 'After judging conclusion I, remove every option that disagrees with it. Often one more check is enough.', bn: 'সিদ্ধান্ত I বিচার করার পরই যে বিকল্পগুলি তার সঙ্গে মেলে না সেগুলি কেটে দাও। প্রায়ই আর একটি যাচাই করলেই হয়ে যায়।' },
        approx_time_saved_sec: 10,
      },
      {
        title: { en: 'Decode once', bn: 'একবারেই সংকেত ভাঙো' },
        body: { en: 'In coded questions, write the real sign above each symbol in the statements and conclusions before solving.', bn: 'সংকেতের প্রশ্নে সমাধানের আগে বিবৃতি ও সিদ্ধান্তের প্রতিটি সংকেতের ওপর আসল চিহ্নটি লিখে নাও।' },
        approx_time_saved_sec: 15,
      },
    ],
    common_traps: [
      { en: '**Comparing across a change of direction.** A > B < C says nothing about A and C.', bn: '**দিক বদলের ওপারে তুলনা করা।** A > B < C থেকে A আর C সম্পর্কে কিছু জানা যায় না।' },
      { en: '**Reading ≥ as >.** A ≥ B ≥ C gives A ≥ C, not A > C.', bn: '**≥-কে > ভাবা।** A ≥ B ≥ C থেকে A ≥ C পাওয়া যায়, A > C নয়।' },
      { en: '**Choosing "either" for > and < when equality is possible.** Then both can be false, so the answer is "neither".', bn: '**সমান হওয়া সম্ভব থাকলেও > আর < দেখে "হয় এটি নয় ওটি" বাছা।** তখন দুটিই ভুল হতে পারে, তাই উত্তর "কোনোটিই নয়"।' },
      { en: '**Choosing "either" when one conclusion is already certain.** Check each one alone first.', bn: '**একটি সিদ্ধান্ত নিশ্চিত থাকা সত্ত্বেও "হয় এটি নয় ওটি" বাছা।** আগে প্রতিটি আলাদা করে দেখো।' },
    ],
  },
];
