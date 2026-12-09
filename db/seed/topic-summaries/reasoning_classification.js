'use strict';

/**
 * "How to solve" concept sheet for Reasoning — Classification (odd one out).
 * Format: see ./validate.js header. Every worked example here is also checked by the
 * question generator's ambiguity test (only one item can be called odd).
 */

module.exports = [
  {
    subject: 'reasoning',
    topic: 'classification',
    title: { en: 'Classification (Odd One Out)', bn: 'শ্রেণিবিভাগ (বেমানান খোঁজা)', hi: 'वर्गीकरण (विषम को चुनें)' },
    overview: {
      en: `In a classification question four items are given: **three share one property and one does not**. Your job is to find the one that does not belong. The items can be **numbers** (even/odd, prime, square, cube, multiples, digit sum), **number pairs** like (3, 9) built by one rule, **letter groups** (equal gaps, opposite letters, vowels, EJOTY positions) or **words** (fruits, animals, instruments, units, rivers, planets, states and capitals). Check the simplest property first and stop when you find one that splits the four as **3 + 1**. Before you mark the answer, make sure that the other three really share that property and that no simpler property points to a different item.`,
      bn: `শ্রেণিবিভাগের প্রশ্নে চারটি জিনিস দেওয়া থাকে: **তিনটির মধ্যে একটি মিল আছে, একটির নেই**। যেটি দলে খাপ খায় না, সেটিই খুঁজতে হবে। জিনিসগুলি হতে পারে **সংখ্যা** (জোড়/বিজোড়, মৌলিক, বর্গ, ঘন, গুণিতক, অঙ্কের যোগফল), একই নিয়মে তৈরি **সংখ্যা-জোড়া** যেমন (3, 9), **বর্ণগুচ্ছ** (সমান ফাঁক, বিপরীত বর্ণ, স্বরবর্ণ, EJOTY স্থান) অথবা **শব্দ** (ফল, প্রাণী, বাদ্যযন্ত্র, একক, নদী, গ্রহ, রাজ্য ও রাজধানী)। সবচেয়ে সহজ ধর্মটি আগে দেখো, আর যে ধর্মে চারটি **3 + 1** ভাগে ভাগ হয় সেখানেই থামো। উত্তর দেওয়ার আগে নিশ্চিত হও যে বাকি তিনটির সত্যিই সেই মিল আছে, আর অন্য কোনো সহজ ধর্ম অন্য কোনো বিকল্পের দিকে ইঙ্গিত করছে না।`,
    },
    formulas: [],
    derivation_rules: [
      {
        title: { en: 'Numbers: check properties in a fixed order', bn: 'সংখ্যা: নির্দিষ্ট ক্রমে ধর্মগুলি দেখো' },
        body: {
          en: 'Order: even/odd → multiple of 5 or 10 → prime → perfect square / cube → divisibility by 3, 7, 9, 11 → digit sum or digit pattern.\n\nExample: **12, 26, 48, 35** → 12, 26, 48 are even; **35** is odd.',
          bn: 'ক্রম: জোড়/বিজোড় → 5 বা 10-এর গুণিতক → মৌলিক → পূর্ণবর্গ / পূর্ণঘন → 3, 7, 9, 11 দিয়ে বিভাজ্যতা → অঙ্কের যোগফল বা অঙ্কের ধরন।\n\nউদাহরণ: **12, 26, 48, 35** → 12, 26, 48 জোড়; **35** বিজোড়।',
        },
      },
      {
        title: { en: 'Number pairs: find the rule, test it on all four', bn: 'সংখ্যা-জোড়া: নিয়ম বের করো, চারটিতেই যাচাই করো' },
        body: {
          en: 'Common rules: $b = k \\times a$, $b = a^2$, $b = a^3$, $b = a^2 \\pm 1$, $b = a^3 \\pm 1$, $b = a(a + 1)$, $b = a^3 \\pm a$.\n\nExample: **(3, 27), (4, 64), (6, 216), (5, 120)** → $3^3 = 27$, $4^3 = 64$, $6^3 = 216$, but $5^3 = 125$, so **(5, 120)** is odd.',
          bn: 'চেনা নিয়ম: $b = k \\times a$, $b = a^2$, $b = a^3$, $b = a^2 \\pm 1$, $b = a^3 \\pm 1$, $b = a(a + 1)$, $b = a^3 \\pm a$।\n\nউদাহরণ: **(3, 27), (4, 64), (6, 216), (5, 120)** → $3^3 = 27$, $4^3 = 64$, $6^3 = 216$, কিন্তু $5^3 = 125$, তাই **(5, 120)** বেমানান।',
        },
      },
      {
        title: { en: 'Letters: turn them into position numbers', bn: 'বর্ণ: ক্রমিক সংখ্যায় বদলে নাও' },
        body: {
          en: 'Write A = 1 ... Z = 26 under each letter, then look at the gaps inside each group, or at the sum of a pair (opposite letters add to 27).\n\nExample: **CEG, HJL, PRT, SUX** → C(3) E(5) G(7), H(8) J(10) L(12), P(16) R(18) T(20) all go +2, +2; S(19) U(21) X(24) goes +2, +3, so **SUX** is odd.',
          bn: 'প্রতিটি বর্ণের নিচে A = 1 ... Z = 26 লেখো, তারপর প্রতিটি গুচ্ছের ভেতরের ফাঁক দেখো, বা জোড়ার যোগফল দেখো (বিপরীত বর্ণের যোগফল 27)।\n\nউদাহরণ: **CEG, HJL, PRT, SUX** → C(3) E(5) G(7), H(8) J(10) L(12), P(16) R(18) T(20) — সবই +2, +2; S(19) U(21) X(24) — +2, +3, তাই **SUX** বেমানান।',
        },
      },
      {
        title: { en: 'Words: name the group, choose the most exact one', bn: 'শব্দ: দলের নাম দাও, সবচেয়ে নির্দিষ্ট দলটি বাছো' },
        body: {
          en: 'Say in two or three words what the three have in common ("units of energy", "string instruments", "state capitals"). The word that does not fit that name is the answer.\n\nExample: **Kilowatt-hour, Joule, Calorie, Kilowatt** → the first three are units of energy; **Kilowatt** is a unit of power.',
          bn: 'তিনটির মিল দু-তিন শব্দে বলো ("শক্তির একক", "তারের বাদ্যযন্ত্র", "রাজ্যের রাজধানী")। যে শব্দটি সেই নামে খাপ খায় না, সেটিই উত্তর।\n\nউদাহরণ: **কিলোওয়াট-ঘণ্টা, জুল, ক্যালোরি, কিলোওয়াট** → প্রথম তিনটি শক্তির একক; **কিলোওয়াট** ক্ষমতার একক।',
        },
      },
    ],
    speed_tricks: [
      {
        title: { en: 'EJOTY for letter positions', bn: 'বর্ণের স্থানের জন্য EJOTY' },
        body: {
          en: 'E = 5, J = 10, O = 15, T = 20, Y = 25. Any letter is at most 2 steps from one of these, so you never count from A.\n\nExample: **E, J, O, L** → E, J, O are multiples of 5; L = 12 is not.',
          bn: 'E = 5, J = 10, O = 15, T = 20, Y = 25। যেকোনো বর্ণ এদের কোনো একটি থেকে বড়জোর 2 ধাপ দূরে, তাই A থেকে গুনতে হয় না।\n\nউদাহরণ: **E, J, O, L** → E, J, O হল 5-এর গুণিতক; L = 12 নয়।',
        },
        approx_time_saved_sec: 15,
      },
      {
        title: { en: 'Opposite letters add to 27', bn: 'বিপরীত বর্ণের যোগফল 27' },
        body: {
          en: 'A–Z, B–Y, C–X, D–W ... In every opposite pair the positions add to 27.\n\nExample: **BY, CX, GT, HR** → 2 + 25 = 27, 3 + 24 = 27, 7 + 20 = 27, but 8 + 18 = 26, so **HR** is odd.',
          bn: 'A–Z, B–Y, C–X, D–W ... প্রতিটি বিপরীত জোড়ায় স্থানের যোগফল 27।\n\nউদাহরণ: **BY, CX, GT, HR** → 2 + 25 = 27, 3 + 24 = 27, 7 + 20 = 27, কিন্তু 8 + 18 = 26, তাই **HR** বেমানান।',
        },
        approx_time_saved_sec: 15,
      },
      {
        title: { en: 'Know the primes and the look-alikes below 100', bn: '100-এর নিচের মৌলিক ও মৌলিকের মতো দেখতে সংখ্যা চেনো' },
        body: {
          en: 'Primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.\n\nLook-alikes that are NOT prime: 51 = 3 × 17, 57 = 3 × 19, 87 = 3 × 29, 91 = 7 × 13.',
          bn: 'মৌলিক সংখ্যা: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97।\n\nদেখতে মৌলিক, কিন্তু মৌলিক নয়: 51 = 3 × 17, 57 = 3 × 19, 87 = 3 × 29, 91 = 7 × 13।',
        },
        approx_time_saved_sec: 20,
      },
      {
        title: { en: 'Middle digit = sum of the outer digits', bn: 'মাঝের অঙ্ক = দুপাশের অঙ্কের যোগফল' },
        body: {
          en: 'In numbers like 561, 462, 374 the middle digit equals first + last digit ($5 + 1 = 6$). If the three-digit numbers share nothing obvious, test this rule and the digit sum.\n\nExample: **561, 462, 374, 875** → $8 + 5 = 13$, not 7, so **875** is odd.',
          bn: '561, 462, 374-এর মতো সংখ্যায় মাঝের অঙ্ক = প্রথম + শেষ অঙ্ক ($5 + 1 = 6$)। তিন অঙ্কের সংখ্যাগুলিতে স্পষ্ট কোনো মিল না থাকলে এই নিয়ম আর অঙ্কের যোগফল যাচাই করো।\n\nউদাহরণ: **561, 462, 374, 875** → $8 + 5 = 13$, 7 নয়, তাই **875** বেমানান।',
        },
        approx_time_saved_sec: 20,
      },
    ],
    common_traps: [
      {
        en: '**Stopping at the first difference you see.** In **17, 23, 35, 29** all four are odd; the real rule is prime: **35** = 5 × 7 is the only one that is not prime.',
        bn: '**প্রথম যে পার্থক্য চোখে পড়ে, সেখানেই থেমে যাওয়া।** **17, 23, 35, 29**-তে চারটিই বিজোড়; আসল নিয়ম মৌলিক সংখ্যা: কেবল **35** = 5 × 7 মৌলিক নয়।',
      },
      {
        en: '**Opposite letters add to 27, not 26.** The opposite of H (8) is S (19); R (18) gives a sum of 26.',
        bn: '**বিপরীত বর্ণের যোগফল 27, 26 নয়।** H (8)-এর বিপরীত S (19); R (18) নিলে যোগফল হয় 26।',
      },
      {
        en: '**Energy or power?** Joule, Erg, Calorie and Kilowatt-hour measure energy; Watt, Kilowatt and Horsepower measure power. "Kilowatt-hour" and "Kilowatt" look alike but belong to different groups.',
        bn: '**শক্তি না ক্ষমতা?** জুল, আর্গ, ক্যালোরি ও কিলোওয়াট-ঘণ্টা শক্তি মাপে; ওয়াট, কিলোওয়াট ও অশ্বক্ষমতা ক্ষমতা মাপে। "কিলোওয়াট-ঘণ্টা" আর "কিলোওয়াট" দেখতে এক রকম হলেও আলাদা দলের।',
      },
      {
        en: '**One pair is not enough to find a number-pair rule.** (2, 4) fits both "× 2" and "square". Confirm the rule on at least three pairs before you choose.',
        bn: '**একটি জোড়া দেখে সংখ্যা-জোড়ার নিয়ম ঠিক হয় না।** (2, 4)-এ "× 2" আর "বর্গ" দুটোই খাটে। উত্তর বাছার আগে অন্তত তিনটি জোড়ায় নিয়মটি মিলিয়ে নাও।',
      },
    ],
  },
];
