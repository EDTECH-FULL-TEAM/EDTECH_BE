'use strict';

/**
 * "How to solve" concept sheet for Reasoning — Mathematical Operations.
 * Format: see ./validate.js header. Every worked example here is re-checked with the
 * exact BODMAS evaluator in test/reasoning_mathematical_operations.test.js.
 */

module.exports = [
  {
    subject: 'reasoning',
    topic: 'mathematical_operations',
    title: { en: 'Mathematical Operations', bn: 'গাণিতিক চিহ্ন ও প্রক্রিয়া', hi: 'गणितीय संक्रियाएँ' },
    overview: {
      en: `In these questions the usual signs are **changed, hidden or swapped**, and you must still get the right value. The common types are: **sign substitution** ('+' means '×' ...), **letters for signs** (P means '+' ...), a **new operation defined by a rule** (a # b = a² − b), **missing signs** (9 * 3 * 2 * 5 = 8), and **interchanging two signs or two numbers** to make an equation correct. Every type ends the same way: write the expression with the real signs, then solve it with **BODMAS** — brackets, then ÷ and × from left to right, then + and − from left to right. Most wrong answers come from two slips: calculating while replacing the signs, and working from left to right without BODMAS.`,
      bn: `এই প্রশ্নগুলোতে চেনা চিহ্নগুলো **বদলে, লুকিয়ে বা অদলবদল করে** দেওয়া থাকে, আর তবুও সঠিক মান বের করতে হয়। প্রধান ধরনগুলো হল: **চিহ্ন বদল** ('+' মানে '×' ...), **অক্ষর দিয়ে চিহ্ন** (P মানে '+' ...), **নিয়ম দিয়ে তৈরি নতুন প্রক্রিয়া** (a # b = a² − b), **হারানো চিহ্ন** (9 * 3 * 2 * 5 = 8), আর সমীকরণ ঠিক করতে **দুটি চিহ্ন বা দুটি সংখ্যা পরস্পর বদল**। প্রতিটি ধরনের শেষ ধাপ একই: আসল চিহ্ন দিয়ে রাশিটা লেখো, তারপর **BODMAS** মেনে কষো — আগে বন্ধনী, তারপর বাঁ থেকে ডানে ÷ ও ×, তারপর বাঁ থেকে ডানে + ও −। বেশিরভাগ ভুল হয় দুটো কারণে: চিহ্ন বদলাতে বদলাতে হিসাব করা, আর BODMAS না মেনে বাঁ থেকে ডানে কষা।`,
    },
    formulas: [],
    derivation_rules: [
      {
        title: { en: 'BODMAS: the order of working', bn: 'BODMAS: কষার ক্রম', hi: 'BODMAS: हल करने का क्रम' },
        body: {
          en: 'Brackets first; then ÷ and × together, **from left to right**; then + and − together, from left to right.\n\nExample: **40 ÷ 8 + 6 × 3 − 4** → 40 ÷ 8 = 5 and 6 × 3 = 18 → 5 + 18 − 4 = **19**. (Working left to right gives 29, which is wrong.)',
          bn: 'আগে বন্ধনী; তারপর ÷ ও × একসঙ্গে, **বাঁ থেকে ডানে**; তারপর + ও − একসঙ্গে, বাঁ থেকে ডানে।\n\nউদাহরণ: **40 ÷ 8 + 6 × 3 − 4** → 40 ÷ 8 = 5 আর 6 × 3 = 18 → 5 + 18 − 4 = **19**। (বাঁ থেকে ডানে কষলে 29 আসে, সেটা ভুল।)',
        },
      },
      {
        title: { en: 'Substitution: rewrite first, then solve', bn: 'চিহ্ন বদল: আগে নতুন করে লেখো, তারপর কষো', hi: 'प्रतिस्थापन: पहले दोबारा लिखें, फिर हल करें' },
        body: {
          en: "'+' means '×' says: wherever you see +, write ×. Rewrite the whole expression before any calculation.\n\nExample: '+' means '×', '−' means '÷', '×' means '−', '÷' means '+'. Then **18 − 3 + 4 ÷ 6 × 2** becomes 18 ÷ 3 × 4 + 6 − 2 = 24 + 6 − 2 = **28**.",
          bn: "'+' মানে '×' বলছে: যেখানে + দেখবে, সেখানে × লিখবে। কোনো হিসাব করার আগে পুরো রাশিটা নতুন করে লেখো।\n\nউদাহরণ: '+' মানে '×', '−' মানে '÷', '×' মানে '−', '÷' মানে '+'। তাহলে **18 − 3 + 4 ÷ 6 × 2** হয়ে যায় 18 ÷ 3 × 4 + 6 − 2 = 24 + 6 − 2 = **28**।",
        },
      },
      {
        title: { en: 'Defined operations: a is left, b is right', bn: 'নিয়মে তৈরি প্রক্রিয়া: a বাঁ দিকে, b ডান দিকে', hi: 'परिभाषित संक्रिया: a बाएँ, b दाएँ' },
        body: {
          en: 'In a rule like $a \\# b = a^2 - b$, a is the number on the left of the symbol and b the number on the right. With brackets, find the bracket first and use its value as the new a.\n\nExample: **(3 # 2) # 4** → 3 # 2 = 9 − 2 = 7 → 7 # 4 = 49 − 4 = **45**.',
          bn: '$a \\# b = a^2 - b$-এর মতো নিয়মে a হল চিহ্নের বাঁ দিকের সংখ্যা আর b ডান দিকের সংখ্যা। বন্ধনী থাকলে আগে বন্ধনীর মান বের করো, তারপর সেটাকে নতুন a ধরো।\n\nউদাহরণ: **(3 # 2) # 4** → 3 # 2 = 9 − 2 = 7 → 7 # 4 = 49 − 4 = **45**।',
        },
      },
      {
        title: { en: 'Interchange questions: test each option fully', bn: 'বদলের প্রশ্ন: প্রতিটি বিকল্প পুরোটা যাচাই করো', hi: 'अदला-बदली के प्रश्न: हर विकल्प पूरा जाँचें' },
        body: {
          en: 'Interchanging + and × means **every** + becomes × and **every** × becomes +. Do it in the option, solve with BODMAS and compare with the right side.\n\nExample: **6 ÷ 2 + 10 × 11 = 41** → interchange + and × → 6 ÷ 2 × 10 + 11 = 30 + 11 = 41. Correct, so the answer is **+ and ×**.',
          bn: '+ ও × বদল মানে **প্রতিটি** + হবে × আর **প্রতিটি** × হবে +। বিকল্প অনুযায়ী বদলাও, BODMAS মেনে কষো আর ডান দিকের সঙ্গে মেলাও।\n\nউদাহরণ: **6 ÷ 2 + 10 × 11 = 41** → + ও × বদল করো → 6 ÷ 2 × 10 + 11 = 30 + 11 = 41। মিলে গেছে, তাই উত্তর **+ ও ×**।',
        },
      },
    ],
    speed_tricks: [
      {
        title: { en: 'Make a code box', bn: 'একটা সংকেতের ঘর বানাও', hi: 'एक कोड बॉक्स बनाएँ' },
        body: {
          en: 'Before reading the expression, write the four rules in a small box (+ → ×, − → ÷ ...). Then convert the expression sign by sign from the box. This stops you from reading a rule backwards.',
          bn: 'রাশিটা পড়ার আগে চারটি নিয়ম একটা ছোটো ঘরে লিখে নাও (+ → ×, − → ÷ ...)। তারপর ঘর দেখে দেখে একটা একটা করে চিহ্ন বদলাও। এতে নিয়ম উল্টো পড়ার ভুল হয় না।',
        },
        approx_time_saved_sec: 15,
      },
      {
        title: { en: 'Use ÷ to drop options', bn: '÷ দিয়ে বিকল্প বাদ দাও', hi: '÷ से विकल्प हटाएँ' },
        body: {
          en: 'In missing-sign and interchange questions the answers are whole numbers. If an option makes a division uneven (like 16 × 4 ÷ 3), drop it without finishing.\n\nExample: **16 * 4 * 3 * 7 = 19** → "×, ÷, +" gives 64 ÷ 3 (not whole), so drop it; "÷, ×, +" gives 16 ÷ 4 × 3 + 7 = 19.',
          bn: 'হারানো চিহ্ন বা বদলের প্রশ্নে উত্তর পূর্ণ সংখ্যা হয়। কোনো বিকল্পে ভাগ না মিললে (যেমন 16 × 4 ÷ 3) পুরোটা না কষেই বাদ দাও।\n\nউদাহরণ: **16 * 4 * 3 * 7 = 19** → "×, ÷, +" দিলে আসে 64 ÷ 3 (পূর্ণ সংখ্যা নয়), তাই বাদ; "÷, ×, +" দিলে 16 ÷ 4 × 3 + 7 = 19।',
        },
        approx_time_saved_sec: 20,
      },
      {
        title: { en: 'Read the size of the answer', bn: 'উত্তরের আকার দেখে আন্দাজ করো', hi: 'उत्तर के आकार से अनुमान लगाएँ' },
        body: {
          en: 'If the left side has big numbers but the right side is small, the answer probably turns a × into ÷ or a + into −. If the right side is large, look for a × in the new expression.',
          bn: 'বাঁ দিকে বড়ো সংখ্যা অথচ ডান দিক ছোটো হলে সম্ভবত কোনো × কে ÷ বা + কে − করতে হবে। ডান দিক বড়ো হলে নতুন রাশিতে × খোঁজো।',
        },
        approx_time_saved_sec: 15,
      },
    ],
    common_traps: [
      { en: 'Working from left to right: in 40 ÷ 8 + 6 × 3 − 4 the answer is 19, not 29. Always do ÷ and × before + and −.', bn: 'বাঁ থেকে ডানে কষা: 40 ÷ 8 + 6 × 3 − 4-এর উত্তর 19, 29 নয়। সবসময় + ও −-এর আগে ÷ ও × করো।' },
      { en: "Reading the code backwards: '+' means '×' puts × where + is printed; it does not put + where × is printed.", bn: "সংকেত উল্টো পড়া: '+' মানে '×' বললে ছাপা +-এর জায়গায় × বসবে; ছাপা ×-এর জায়গায় + বসবে না।" },
      { en: 'Swapping a and b in a defined operation: if a @ b = 2a + 3b, then 5 @ 4 = 22 but 4 @ 5 = 23.', bn: 'নিয়মে a আর b উল্টে ফেলা: a @ b = 2a + 3b হলে 5 @ 4 = 22, কিন্তু 4 @ 5 = 23।' },
      { en: 'Reading a² as 2a: for a # b = a² − b, 6 # 2 = 36 − 2 = 34, not 12 − 2 = 10.', bn: 'a²-কে 2a ভাবা: a # b = a² − b হলে 6 # 2 = 36 − 2 = 34, 12 − 2 = 10 নয়।' },
    ],
  },
];
