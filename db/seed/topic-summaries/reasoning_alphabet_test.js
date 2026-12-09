'use strict';

/**
 * "How to solve" concept sheet: Reasoning / Alphabet Test.
 * Format: see ./validate.js header.
 */

module.exports = [
  {
    subject: 'reasoning',
    topic: 'alphabet_test',
    title: { en: 'Alphabet Test', bn: 'বর্ণমালা পরীক্ষা', hi: 'वर्णमाला परीक्षण' },
    overview: {
      en: `Alphabet Test questions check how quickly you can move around the 26 letters of the English alphabet. The common types are: the **position** of a letter (A = 1 ... Z = 26) or its position from Z, **opposite letters** (A↔Z), **letters between** two letters, "the **7th to the right of the 15th letter from the left**", arranging words in **dictionary order**, **forming words** from the letters of a given word, **letter pairs** in a word, and long **letter-number-symbol** arrangements. Learn the anchors **EJOTY** (5, 10, 15, 20, 25) and the rule $27 - n$, and most questions take under 30 seconds. Always write positions down instead of counting in your head.`,
      bn: `বর্ণমালা পরীক্ষার প্রশ্নে দেখা হয় ইংরেজি বর্ণমালার 26টি বর্ণের মধ্যে আপনি কত দ্রুত চলাফেরা করতে পারেন। প্রচলিত ধরনগুলি হল: বর্ণের **অবস্থান** (A = 1 ... Z = 26) বা Z থেকে তার অবস্থান, **বিপরীত বর্ণ** (A↔Z), দুটি বর্ণের **মাঝের বর্ণ**, "**বাঁ দিক থেকে 15তম বর্ণের ডান দিকে 7ম বর্ণ**", শব্দকে **অভিধানের ক্রমে** সাজানো, দেওয়া শব্দের বর্ণ দিয়ে **শব্দ গঠন**, শব্দের মধ্যে **বর্ণ-জোড়া**, এবং লম্বা **বর্ণ-সংখ্যা-চিহ্নের বিন্যাস**। **EJOTY** (5, 10, 15, 20, 25) আর $27 - n$ নিয়মটি শিখে নিলে বেশিরভাগ প্রশ্ন 30 সেকেন্ডের মধ্যে হয়ে যায়। মনে মনে না গুনে সবসময় অবস্থানগুলি লিখে নিন।`,
    },
    formulas: [
      {
        key: 'reverse_position',
        label: { en: 'Position from Z / opposite letter', bn: 'Z থেকে অবস্থান / বিপরীত বর্ণ' },
        latex: '\\text{Reverse}(n) = 27 - n',
        variables: [{ symbol: 'n', meaning: { en: 'Position of the letter from A (A = 1)', bn: 'A থেকে বর্ণটির অবস্থান (A = 1)' } }],
        explanation: {
          en: 'R = 18, so R is $27 - 18 = 9$th from Z, and the opposite of R is the 9th letter, I.',
          bn: 'R = 18, তাই Z থেকে R হল $27 - 18 = 9$ম, আর R-এর বিপরীত বর্ণ 9ম বর্ণ I।',
        },
      },
      {
        key: 'letters_between',
        label: { en: 'Letters between two letters', bn: 'দুটি বর্ণের মাঝের বর্ণ' },
        latex: '\\text{Between} = b - a - 1,\\qquad \\text{Middle} = \\dfrac{a + b}{2}',
        variables: [
          { symbol: 'a', meaning: { en: 'Smaller position', bn: 'ছোটো অবস্থান' } },
          { symbol: 'b', meaning: { en: 'Bigger position', bn: 'বড়ো অবস্থান' } },
        ],
        explanation: {
          en: 'G (7) and P (16): $16 - 7 - 1 = 8$ letters between. D (4) and R (18): middle letter $= 22 \\div 2 = 11$ = K.',
          bn: 'G (7) ও P (16): মাঝে $16 - 7 - 1 = 8$টি বর্ণ। D (4) ও R (18): মাঝের বর্ণ $= 22 \\div 2 = 11$ = K।',
        },
      },
    ],
    derivation_rules: [
      {
        title: { en: 'Fix positions with EJOTY', bn: 'EJOTY দিয়ে অবস্থান ঠিক করুন' },
        body: {
          en: '**E = 5, J = 10, O = 15, T = 20, Y = 25.** Go to the nearest anchor and count a step or two.\n\nExample: Q is 2 after O, so Q = 17. N is 1 before O, so N = 14.',
          bn: '**E = 5, J = 10, O = 15, T = 20, Y = 25।** সবচেয়ে কাছের বর্ণে গিয়ে এক-দুই ঘর গুনুন।\n\nউদাহরণ: Q হল O-এর 2 ঘর পরে, তাই Q = 17। N হল O-এর 1 ঘর আগে, তাই N = 14।',
        },
      },
      {
        title: { en: '"kth to the right of the nth from the left"', bn: '"বাঁ দিক থেকে nতম বর্ণের ডান দিকে kতম"' },
        body: {
          en: 'If the two directions are **different** (from left, to the right), **add**; if they are the **same** (from left, to the left), **subtract**. The answer is counted from the same end.\n\nExample: 7th to the right of the 15th from the left → $15 + 7 = 22$nd from the left = **V**. 5th to the left of the 10th from the right → $10 + 5 = 15$th from the right $= 27 - 15 = 12$th from the left = **L**.',
          bn: 'দুটি দিক **আলাদা** হলে (বাঁ থেকে, ডানে) **যোগ** করুন; **একই** হলে (বাঁ থেকে, বাঁয়ে) **বিয়োগ** করুন। উত্তর একই প্রান্ত থেকে গোনা হয়।\n\nউদাহরণ: বাঁ দিক থেকে 15তম বর্ণের ডানে 7ম → বাঁ দিক থেকে $15 + 7 = 22$তম = **V**। ডান দিক থেকে 10ম বর্ণের বাঁয়ে 5ম → ডান দিক থেকে $10 + 5 = 15$তম $= 27 - 15 =$ বাঁ দিক থেকে 12তম = **L**।',
        },
      },
      {
        title: { en: 'Changed alphabet: write the new order first', bn: 'বদলানো বর্ণমালা: আগে নতুন ক্রম লিখুন' },
        body: {
          en: 'When the alphabet is reversed, half reversed or thinned out, do not use the normal positions. Write the new order (or at least the part you need) and count in it.\n\nExample: first half (A to M) reversed → M L K J I H G F E D C B A N O ... Z. The 10th from the left is **D**, and the 4th to its right is the 14th = **N**.',
          bn: 'বর্ণমালা উল্টো, অর্ধেক উল্টো বা কিছু বর্ণ বাদ দেওয়া হলে সাধারণ অবস্থান কাজে লাগবে না। নতুন ক্রমটি (অন্তত দরকারি অংশটুকু) লিখে তাতে গুনুন।\n\nউদাহরণ: প্রথম অর্ধেক (A থেকে M) উল্টো → M L K J I H G F E D C B A N O ... Z। বাঁ দিক থেকে 10ম বর্ণ **D**, আর তার ডানে 4র্থ হল 14তম = **N**।',
        },
      },
      {
        title: { en: 'Dictionary order and word formation', bn: 'অভিধানের ক্রম ও শব্দ গঠন' },
        body: {
          en: 'Dictionary order: compare letter by letter; the first letter that differs decides, and a word that is the start of a longer word comes first (PRESS before PRESSURE).\n\nWord formation: note how many times each letter appears in the given word. An option fails if it needs a letter that is not there, or needs it more times (MOTION needs two O\'s; EXAMINATION has one).',
          bn: 'অভিধানের ক্রম: বর্ণ ধরে ধরে তুলনা করুন; প্রথম যে বর্ণে অমিল সেটিই ক্রম ঠিক করে, আর যে শব্দ অন্য লম্বা শব্দের শুরুর অংশ সেটি আগে আসে (PRESS, তারপর PRESSURE)।\n\nশব্দ গঠন: দেওয়া শব্দে কোন বর্ণ কতবার আছে লিখে নিন। কোনো বিকল্পে এমন বর্ণ লাগলে যা নেই, বা যতবার আছে তার চেয়ে বেশিবার লাগলে, সেটি গঠন করা যায় না (MOTION-এ দুটি O লাগে; EXAMINATION-এ আছে একটি)।',
        },
      },
    ],
    speed_tricks: [
      {
        title: { en: 'The 13 opposite pairs', bn: '13টি বিপরীত জোড়া' },
        body: {
          en: 'AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN. Every pair adds up to 27. Memory aids: "**GT** road", "**HS** school", "**LO**ve".',
          bn: 'AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN। প্রতিটি জোড়ার যোগফল 27। মনে রাখার উপায়: "**GT** রোড", "**HS** (হাই স্কুল)", "**LO**ve"।',
        },
        approx_time_saved_sec: 15,
      },
      {
        title: { en: 'Letter pairs: compare forward only', bn: 'বর্ণ-জোড়া: কেবল পরের বর্ণগুলির সঙ্গে তুলনা' },
        body: {
          en: 'Write positions under the word. Take each letter and compare it only with the letters after it: the next letter must differ by 1, the one after by 2, and so on, in either direction.\n\nGARDEN (G7 A1 R18 D4 E5 N14): DE (differ by 1, next to each other) and GD (3 apart, $7 - 4 = 3$) → **2** pairs.',
          bn: 'শব্দের নিচে অবস্থান লিখুন। প্রতিটি বর্ণ নিয়ে কেবল তার পরের বর্ণগুলির সঙ্গে তুলনা করুন: ঠিক পরেরটির সঙ্গে পার্থক্য 1, তার পরেরটির সঙ্গে 2, এভাবে, যেকোনো দিকে।\n\nGARDEN (G7 A1 R18 D4 E5 N14): DE (পাশাপাশি, পার্থক্য 1) ও GD (দূরত্ব 3, $7 - 4 = 3$) → **2**টি জোড়া।',
        },
        approx_time_saved_sec: 30,
      },
      {
        title: { en: 'One pass with a pencil for arrangements', bn: 'বিন্যাসে পেনসিল দিয়ে একবার পড়া' },
        body: {
          en: 'In a letter-number-symbol line, go through it once and tick only the elements of the asked kind (say consonants). Then look only at the neighbour on the side asked about.\n\nR 4 @ E K 7 # B 3 U % M 9 & A 2: consonants followed by a number → R 4, K 7, B 3, M 9 = **4** (A 2 does not count, A is a vowel).',
          bn: 'বর্ণ-সংখ্যা-চিহ্নের সারিতে একবার পড়ে শুধু চাওয়া ধরনের উপাদানে (ধরুন ব্যঞ্জনবর্ণে) দাগ দিন। তারপর শুধু প্রশ্নে বলা দিকের পাশেরটি দেখুন।\n\nR 4 @ E K 7 # B 3 U % M 9 & A 2: যে ব্যঞ্জনবর্ণের ঠিক পরে সংখ্যা → R 4, K 7, B 3, M 9 = **4**টি (A 2 গোনা হবে না, A স্বরবর্ণ)।',
        },
        approx_time_saved_sec: 20,
      },
    ],
    common_traps: [
      {
        en: '**26 − n instead of 27 − n.** The 9th letter from the right is the $27 - 9 = 18$th from the left (R), not the 17th.',
        bn: '**27 − n-এর বদলে 26 − n।** ডান দিক থেকে 9ম বর্ণ হল বাঁ দিক থেকে $27 - 9 = 18$তম (R), 17তম নয়।',
      },
      {
        en: '**Gap is not "letters between".** Between G (7) and P (16) there are $16 - 7 - 1 = 8$ letters, not 9.',
        bn: '**ব্যবধান মানেই "মাঝের বর্ণ" নয়।** G (7) ও P (16)-এর মধ্যে $16 - 7 - 1 = 8$টি বর্ণ, 9টি নয়।',
      },
      {
        en: '**Counting the starting letter.** "3rd to the right of K" is N (L, M, N), not M.',
        bn: '**শুরুর বর্ণটিকেও গোনা।** "K-এর ডানে 3য় বর্ণ" হল N (L, M, N), M নয়।',
      },
      {
        en: '**Preceded vs followed.** "Immediately followed by a number" means the number is just *after* the letter; "preceded by" means just *before*.',
        bn: '**আগে বনাম পরে।** "ঠিক পরে একটি সংখ্যা" মানে সংখ্যাটি বর্ণের ঠিক *পরে*; "ঠিক আগে" মানে ঠিক *আগে*।',
      },
    ],
  },
];
