'use strict';

// Question patterns for Alphabet Test. Keys match the `pattern` field set by
// scripts/generators/supplement/reasoning_alphabet_test.js.
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'alphabet_test',
  patterns: [
    {
      key: 'letter_position',
      emoji: '🔢',
      name: t('Position of a letter (from A and from Z)', 'বর্ণের অবস্থান (A থেকে ও Z থেকে)'),
      spot: t(
        'The question asks "what is the position of R", "which is the 18th letter", or counts the alphabet from the Z end.',
        'প্রশ্নে জানতে চায় "R-এর অবস্থান কত", "18তম বর্ণ কোনটি", অথবা বর্ণমালাকে Z-এর দিক থেকে গোনে।',
      ),
      method: [
        t('Remember EJOTY: E = 5, J = 10, O = 15, T = 20, Y = 25.', 'EJOTY মনে রাখো: E = 5, J = 10, O = 15, T = 20, Y = 25।'),
        t('Go to the nearest EJOTY letter and count a few steps forward or back.', 'সবচেয়ে কাছের EJOTY বর্ণে যাও, তারপর কয়েক ঘর সামনে বা পিছনে গোনো।'),
        t('Counting from Z: position from Z = 27 − position from A. The kth letter from the right = (27 − k)th from the left.', 'Z থেকে গুনলে: Z থেকে অবস্থান = 27 − A থেকে অবস্থান। ডান দিক থেকে kতম বর্ণ = বাঁ দিক থেকে (27 − k)তম।'),
      ],
      example: {
        question: t('What is the position of R in the English alphabet? What is its position if we count from Z (Z = 1)?', 'ইংরেজি বর্ণমালায় R-এর অবস্থান কত? Z থেকে গুনলে (Z = 1) তার অবস্থান কত?'),
        steps: [
          t('O = 15, and R is 3 letters after O (P, Q, R), so R = 18.', 'O = 15, আর R হল O-এর 3 ঘর পরে (P, Q, R), তাই R = 18।'),
          t('From Z: 27 − 18 = 9.', 'Z থেকে: 27 − 18 = 9।'),
        ],
        answer: t('18 from A, 9 from Z', 'A থেকে 18, Z থেকে 9'),
      },
      tryIt: {
        question: t('Which is the 22nd letter of the English alphabet from the left?', 'ইংরেজি বর্ণমালার বাঁ দিক থেকে 22তম বর্ণ কোনটি?'),
        options: [t('W', 'W'), t('U', 'U'), t('V', 'V'), t('E', 'E')],
        correct: 2,
        explanation: [
          t('T = 20, so count 2 more: U (21), V (22).', 'T = 20, তাই আরও 2 ঘর গোনো: U (21), V (22)।'),
          t('The answer is V. (E is the 22nd letter from the right: 27 − 22 = 5.)', 'উত্তর V। (E হল ডান দিক থেকে 22তম: 27 − 22 = 5।)'),
        ],
      },
      shortcut: t('EJOTY = 5, 10, 15, 20, 25.', 'EJOTY মনে রাখো: 5, 10, 15, 20, 25।'),
      trap: t('From the Z end use 27 − n, not 26 − n.', 'Z-এর দিক থেকে 27 − n নাও, 26 − n নয়।'),
      difficulty: 'beginner',
    },
    {
      key: 'opposite_letter',
      emoji: '🔁',
      name: t('Opposite letters (A↔Z, B↔Y)', 'বিপরীত বর্ণ (A↔Z, B↔Y)'),
      spot: t('The question talks about "opposite letters" or asks which pair is (or is NOT) an opposite pair.', 'প্রশ্নে "বিপরীত বর্ণ"-এর কথা থাকে, বা জানতে চায় কোন জোড়া বিপরীত জোড়া (বা নয়)।'),
      method: [
        t('Two letters are opposite when their positions add up to 27.', 'দুটি বর্ণের অবস্থানের যোগফল 27 হলে তারা বিপরীত বর্ণ।'),
        t('Opposite of a letter = 27 − its position.', 'কোনো বর্ণের বিপরীত = 27 − তার অবস্থান।'),
        t('Or learn the 13 pairs: AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN.', 'অথবা 13টি জোড়া মুখস্থ রাখো: AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN।'),
      ],
      example: {
        question: t('What is the opposite letter of G?', 'G-এর বিপরীত বর্ণ কোনটি?'),
        steps: [
          t('G = 7.', 'G-এর অবস্থান 7।'),
          t('27 − 7 = 20, and the 20th letter is T.', '27 − 7 = 20, আর 20তম বর্ণ হল T।'),
        ],
        answer: t('T', 'উত্তর: T'),
      },
      tryIt: {
        question: t('Which of the following is NOT a pair of opposite letters?', 'নীচের কোনটি বিপরীত বর্ণের জোড়া নয়?'),
        options: [t('D – W', 'D – W'), t('K – P', 'K – P'), t('H – R', 'H – R'), t('F – U', 'F – U')],
        correct: 2,
        explanation: [
          t('D + W = 4 + 23 = 27, K + P = 11 + 16 = 27, F + U = 6 + 21 = 27.', 'D + W = 4 + 23 = 27, K + P = 11 + 16 = 27, F + U = 6 + 21 = 27, তাই এগুলি বিপরীত জোড়া।'),
          t('H + R = 8 + 18 = 26, not 27. The opposite of H is S.', 'H + R = 8 + 18 = 26, 27 নয়। H-এর বিপরীত হল S।'),
        ],
      },
      trap: t('Moving 13 places (G → T happens to work, but A → N does not) is not the rule; always use 27 − n.', '13 ঘর সরানো নিয়ম নয় (G → T মিলে যায়, কিন্তু A → N মেলে না); সবসময় 27 − n নাও।'),
      difficulty: 'beginner',
    },
    {
      key: 'letters_between',
      emoji: '↔️',
      name: t('Letters between two letters, and the middle letter', 'দুটি বর্ণের মাঝের বর্ণ ও ঠিক মাঝখানের বর্ণ'),
      spot: t('"How many letters are there between G and P?" or "Which letter is exactly midway between D and R?"', '"G ও P-এর মধ্যে কতগুলি বর্ণ আছে?" বা "D ও R-এর ঠিক মাঝখানে কোন বর্ণ?"'),
      method: [
        t('Write both positions.', 'দুটি বর্ণেরই অবস্থান লেখো।'),
        t('Letters between = bigger − smaller − 1.', 'মাঝের বর্ণ = বড়ো − ছোটো − 1।'),
        t('Middle letter = (first position + second position) ÷ 2.', 'ঠিক মাঝের বর্ণ = (প্রথম অবস্থান + দ্বিতীয় অবস্থান) ÷ 2।'),
      ],
      examples: [
        {
          question: t('How many letters are there between G and P in the English alphabet?', 'ইংরেজি বর্ণমালায় G ও P-এর মধ্যে কতগুলি বর্ণ আছে?'),
          steps: [
            t('G = 7, P = 16.', 'G-এর অবস্থান 7, P-এর 16।'),
            t('16 − 7 − 1 = 8 (H, I, J, K, L, M, N, O).', 'মাঝের বর্ণ = 16 − 7 − 1 = 8 (H, I, J, K, L, M, N, O)।'),
          ],
          answer: t('8', 'উত্তর: 8'),
        },
        {
          question: t('Which letter is exactly midway between D and R?', 'D ও R-এর ঠিক মাঝখানে কোন বর্ণ?'),
          steps: [
            t('D = 4, R = 18.', 'D-এর অবস্থান 4, R-এর 18।'),
            t('(4 + 18) ÷ 2 = 11, which is K. Check: 6 letters on each side.', '(4 + 18) ÷ 2 = 11, অর্থাৎ K। যাচাই: দুই দিকেই 6টি করে বর্ণ।'),
          ],
          answer: t('K', 'উত্তর: K'),
        },
      ],
      tryIt: {
        question: t('Which letter is exactly midway between F and T in the English alphabet?', 'ইংরেজি বর্ণমালায় F ও T-এর ঠিক মাঝখানে কোন বর্ণ?'),
        options: [t('L', 'L'), t('M', 'M'), t('N', 'N'), t('G', 'G')],
        correct: 1,
        explanation: [
          t('F = 6, T = 20; (6 + 20) ÷ 2 = 13, which is M.', 'F = 6, T = 20; (6 + 20) ÷ 2 = 13, অর্থাৎ M।'),
          t('G comes from (20 − 6) ÷ 2 = 7: that is half the gap, a distance, not a position.', 'G আসে (20 − 6) ÷ 2 = 7 থেকে: ওটা ব্যবধানের অর্ধেক, একটি দূরত্ব, অবস্থান নয়।'),
        ],
      },
      trap: t('16 − 7 = 9 is the gap, not the number of letters between; subtract 1 more.', '16 − 7 = 9 হল ব্যবধান, মাঝের বর্ণের সংখ্যা নয়; আরও 1 বাদ দাও।'),
      difficulty: 'beginner',
    },
    {
      key: 'nth_from_end',
      emoji: '👉',
      name: t('kth letter to the right/left of the nth letter', 'nতম বর্ণের ডানে/বাঁয়ে kতম বর্ণ'),
      spot: t('"Which letter is the 7th to the right of the 15th letter from the left?" Sometimes the alphabet is first reversed or changed.', '"বাঁ দিক থেকে 15তম বর্ণের ডান দিকে 7ম বর্ণ কোনটি?" কখনও আগে বর্ণমালাকে উল্টে বা বদলে দেওয়া হয়।'),
      method: [
        t('If the alphabet is changed (reversed, half reversed, letters removed), write the new order first.', 'বর্ণমালা বদলানো হলে (উল্টো, অর্ধেক উল্টো, কিছু বর্ণ বাদ) আগে নতুন ক্রমটি লিখে নাও।'),
        t('Directions different (from left, to the right): add. Directions same (from left, to the left): subtract.', 'দিক আলাদা (বাঁ থেকে, ডানে): যোগ করো। দিক একই (বাঁ থেকে, বাঁয়ে): বিয়োগ করো।'),
        t('The result is counted from the same end. If it is from the right, change it: kth from right = (27 − k)th from left.', 'ফল একই প্রান্ত থেকে গোনা হয়। ডান দিক থেকে হলে বদলে নাও: ডান দিক থেকে kতম = বাঁ দিক থেকে (27 − k)তম।'),
      ],
      examples: [
        {
          question: t('Which letter is the 7th to the right of the 15th letter from the left end of the English alphabet?', 'ইংরেজি বর্ণমালার বাঁ দিক থেকে 15তম বর্ণের ডান দিকে 7ম বর্ণ কোনটি?'),
          steps: [
            t('"From the left" and "to the right" are different directions, so add: 15 + 7 = 22.', '"বাঁ দিক থেকে" আর "ডান দিকে" আলাদা দিক, তাই যোগ: 15 + 7 = 22।'),
            t('The 22nd letter from the left is V (T = 20, U, V).', 'বাঁ দিক থেকে 22তম বর্ণ V (T = 20, U, V)।'),
          ],
          answer: t('V', 'উত্তর: V'),
        },
        {
          question: t('If the first half of the alphabet (A to M) is written in reverse order, which letter will be the 4th to the right of the 10th letter from the left end?', 'বর্ণমালার প্রথম অর্ধেক (A থেকে M) উল্টো ক্রমে লিখলে, বাঁ দিক থেকে 10ম বর্ণের ডান দিকে 4র্থ বর্ণ কোনটি হবে?'),
          steps: [
            t('New order: M L K J I H G F E D C B A N O P ... Z.', 'নতুন ক্রম: M L K J I H G F E D C B A N O P ... Z।'),
            t('10 + 4 = 14th from the left of the new order. The first 13 are M ... A, so the 14th is N.', 'নতুন ক্রমে বাঁ দিক থেকে 10 + 4 = 14তম। প্রথম 13টি M ... A, তাই 14তম হল N।'),
          ],
          answer: t('N', 'উত্তর: N'),
        },
      ],
      tryIt: {
        question: t('Which letter is the 5th to the left of the 10th letter from the right end of the English alphabet?', 'ইংরেজি বর্ণমালার ডান দিক থেকে 10ম বর্ণের বাঁ দিকে 5ম বর্ণ কোনটি?'),
        options: [t('K', 'K'), t('L', 'L'), t('M', 'M'), t('V', 'V')],
        correct: 1,
        explanation: [
          t('"From the right" and "to the left" are different, so add: 10 + 5 = 15th from the right.', '"ডান দিক থেকে" আর "বাঁ দিকে" আলাদা দিক, তাই যোগ: ডান দিক থেকে 10 + 5 = 15তম।'),
          t('15th from the right = (27 − 15) = 12th from the left = L.', 'ডান দিক থেকে 15তম = বাঁ দিক থেকে (27 − 15) = 12তম = L।'),
        ],
      },
      trap: t('Do not count the starting letter as the first step.', 'যে বর্ণ থেকে শুরু, সেটিকে প্রথম ধাপ হিসেবে গুনো না।'),
      difficulty: 'intermediate',
    },
    {
      key: 'dictionary_order',
      emoji: '📖',
      name: t('Arranging words in dictionary order', 'শব্দকে অভিধানের ক্রমে সাজানো'),
      spot: t('A numbered list of 4 or 5 English words; arrange them "as in a dictionary", or say which word comes 3rd / last.', '4 বা 5টি ইংরেজি শব্দের নম্বর দেওয়া তালিকা; "অভিধানের ক্রমে" সাজাতে হয়, বা কোন শব্দ 3য় / শেষে আসবে বলতে হয়।'),
      method: [
        t('Sort by the first letter.', 'প্রথম বর্ণ দেখে সাজাও।'),
        t('For words with the same first letter, look at the second letter, then the third, and so on.', 'প্রথম বর্ণ এক হলে দ্বিতীয় বর্ণ দেখো, তারপর তৃতীয়, এভাবে।'),
        t('If a word is the start of a longer word (PRESS, PRESSURE), the shorter word comes first.', 'একটি শব্দ অন্য একটি লম্বা শব্দের শুরুর অংশ হলে (PRESS, PRESSURE) ছোটো শব্দটি আগে আসে।'),
      ],
      example: {
        question: t('Arrange in dictionary order: 1. PRESIDENT 2. PRESS 3. PRESENT 4. PRESSURE 5. PRESERVE', 'অভিধানের ক্রমে সাজাও: 1. PRESIDENT 2. PRESS 3. PRESENT 4. PRESSURE 5. PRESERVE'),
        steps: [
          t('All begin with PRES. 5th letters: I, S, E, S, E.', 'সবগুলিই PRES দিয়ে শুরু। 5ম বর্ণ: I, S, E, S, E।'),
          t('E first: PRESENT (6th letter N) before PRESERVE (6th letter R). Then PRESIDENT (I). Then PRESS before PRESSURE (shorter first).', 'প্রথমে E: PRESENT (6ষ্ঠ বর্ণ N) আগে, PRESERVE (6ষ্ঠ বর্ণ R) পরে। তারপর PRESIDENT (I)। তারপর PRESS, শেষে PRESSURE (ছোটোটি আগে)।'),
        ],
        answer: t('3, 5, 1, 2, 4', 'উত্তর: 3, 5, 1, 2, 4'),
      },
      tryIt: {
        question: t('Arrange in dictionary order: 1. MANNER 2. MANGO 3. MANUAL 4. MANAGE', 'অভিধানের ক্রমে সাজাও: 1. MANNER 2. MANGO 3. MANUAL 4. MANAGE'),
        options: [t('2, 4, 1, 3', '2, 4, 1, 3'), t('4, 2, 1, 3', '4, 2, 1, 3'), t('4, 1, 2, 3', '4, 1, 2, 3'), t('3, 1, 2, 4', '3, 1, 2, 4')],
        correct: 1,
        explanation: [
          t('All begin with MAN. 4th letters: N, G, U, A.', 'সবগুলিই MAN দিয়ে শুরু। 4র্থ বর্ণ: N, G, U, A।'),
          t('A, G, N, U → MANAGE (4), MANGO (2), MANNER (1), MANUAL (3).', 'ক্রম A, G, N, U → MANAGE (4), MANGO (2), MANNER (1), MANUAL (3)।'),
        ],
      },
      trap: t('Word length does not matter; only the first letter that differs does.', 'শব্দের দৈর্ঘ্যের কোনো ভূমিকা নেই; শুধু প্রথম অমিলের বর্ণটিই ঠিক করে।'),
      difficulty: 'beginner',
    },
    {
      key: 'word_formation',
      emoji: '🧩',
      name: t('Forming words from the letters of a word', 'একটি শব্দের বর্ণ দিয়ে শব্দ গঠন'),
      spot: t('"Which word can (or cannot) be formed using the letters of EXAMINATION?"', '"EXAMINATION-এর বর্ণ দিয়ে কোন শব্দটি গঠন করা যায় (বা যায় না)?"'),
      method: [
        t('Note the letters of the given word and how many times each appears.', 'দেওয়া শব্দের বর্ণগুলি এবং কোনটি কতবার আছে, লিখে নাও।'),
        t('For each option, look for a letter that is missing, or needed more times than it is there.', 'প্রতিটি বিকল্পে দেখো: কোনো বর্ণ নেই কি না, বা যতবার আছে তার চেয়ে বেশিবার লাগছে কি না।'),
        t('"Can" questions: the only option with no problem. "Cannot": the only option with a problem.', '"যায়" প্রশ্নে: যে বিকল্পে কোনো সমস্যা নেই। "যায় না" প্রশ্নে: যে বিকল্পে সমস্যা আছে।'),
      ],
      example: {
        question: t('Which word can be formed from the letters of EXAMINATION? (a) MOTION (b) TRAIN (c) NATION (d) TAXES', 'EXAMINATION-এর বর্ণ দিয়ে কোন শব্দটি গঠন করা যায়? (a) MOTION (b) TRAIN (c) NATION (d) TAXES'),
        steps: [
          t('EXAMINATION: E, X, A×2, M, I×2, N×2, T, O.', 'EXAMINATION-এর বর্ণ: E, X, A×2, M, I×2, N×2, T, O।'),
          t('MOTION needs two O\'s (only one); TRAIN needs R (none); TAXES needs S (none). NATION needs N×2, A, T, I, O: all there.', 'MOTION-এ দুটি O লাগে (আছে একটি); TRAIN-এ R লাগে (নেই); TAXES-এ S লাগে (নেই)। NATION-এ লাগে N×2, A, T, I, O: সবই আছে।'),
        ],
        answer: t('NATION', 'উত্তর: NATION'),
      },
      tryIt: {
        question: t('Which word CANNOT be formed from the letters of TEMPERATURE?', 'TEMPERATURE-এর বর্ণ দিয়ে কোন শব্দটি গঠন করা যায় না?'),
        options: [t('MATURE', 'MATURE'), t('RAPTURE', 'RAPTURE'), t('TEMPER', 'TEMPER'), t('PETROL', 'PETROL')],
        correct: 3,
        explanation: [
          t('TEMPERATURE: T×2, E×3, M, P, R×2, A, U.', 'TEMPERATURE-এর বর্ণ: T×2, E×3, M, P, R×2, A, U।'),
          t('PETROL needs O and L, which are not there. The other three can be formed.', 'PETROL-এ O ও L লাগে, যা নেই। বাকি তিনটি গঠন করা যায়।'),
        ],
      },
      trap: t('A letter that appears once can be used only once.', 'যে বর্ণ একবার আছে, তা একবারই ব্যবহার করা যায়।'),
      difficulty: 'intermediate',
    },
    {
      key: 'letter_pairs',
      emoji: '👫',
      name: t('Letter pairs with equal gaps in the word and the alphabet', 'শব্দে ও বর্ণমালায় সমান ব্যবধানের বর্ণ-জোড়া'),
      spot: t('"How many pairs of letters in the word ... have as many letters between them in the word as in the alphabet?"', '"... শব্দে এমন কতগুলি বর্ণ-জোড়া আছে, যাদের মাঝে শব্দে যতগুলি বর্ণ, বর্ণমালাতেও ততগুলি?"'),
      method: [
        t('Write the position number under every letter of the word.', 'শব্দের প্রতিটি বর্ণের নিচে তার অবস্থান লেখো।'),
        t('Take one letter at a time and compare it with the letters after it: the next letter must differ by 1, the one after by 2, and so on.', 'একটি করে বর্ণ নিয়ে তার পরের বর্ণগুলির সঙ্গে তুলনা করো: ঠিক পরেরটির সঙ্গে পার্থক্য 1, তার পরেরটির সঙ্গে 2, এভাবে।'),
        t('Count both forward pairs (D→E) and backward pairs (G→D) unless the question says otherwise.', 'প্রশ্নে অন্য কিছু না বললে সামনের (D→E) ও পিছনের (G→D) দুই রকম জোড়াই গোনো।'),
      ],
      example: {
        question: t('How many such pairs are there in the word GARDEN?', 'GARDEN শব্দে এমন কতগুলি জোড়া আছে?'),
        steps: [
          t('Positions: G7 A1 R18 D4 E5 N14.', 'অবস্থান: G7 A1 R18 D4 E5 N14।'),
          t('D and E are next to each other and differ by 1 (forward). G and D are 3 apart in the word and 7 − 4 = 3 apart in the alphabet (backward).', 'D ও E পাশাপাশি, পার্থক্য 1 (সামনের দিকে)। শব্দে G ও D-এর দূরত্ব 3, বর্ণমালায় 7 − 4 = 3 (পিছনের দিকে)।'),
          t('No other pair works.', 'আর কোনো জোড়া মেলে না।'),
        ],
        answer: t('2', 'উত্তর: 2'),
      },
      tryIt: {
        question: t('How many such pairs (forward and backward) are there in the word UNIFORM?', 'UNIFORM শব্দে এমন কতগুলি জোড়া (সামনে ও পিছনে) আছে?'),
        options: [t('2', '2'), t('3', '3'), t('1', '1'), t('4', '4')],
        correct: 1,
        explanation: [
          t('Positions: U21 N14 I9 F6 O15 R18 M13.', 'অবস্থান: U21 N14 I9 F6 O15 R18 M13।'),
          t('N–R (4 apart, 18 − 14 = 4), I–M (4 apart, 13 − 9 = 4), O–M (2 apart, 15 − 13 = 2, backward): 3 pairs. 2 is the forward-only count.', 'N–R (দূরত্ব 4, 18 − 14 = 4), I–M (দূরত্ব 4, 13 − 9 = 4), O–M (দূরত্ব 2, 15 − 13 = 2, পিছনের দিকে): 3টি জোড়া। 2 হল কেবল সামনের দিকের সংখ্যা।'),
        ],
      },
      trap: t('Forgetting backward pairs, or pairs that are not next to each other.', 'পিছনের দিকের জোড়া, বা পাশাপাশি নয় এমন জোড়া বাদ পড়ে যাওয়া।'),
      difficulty: 'advanced',
    },
    {
      key: 'sequence_counting',
      emoji: '🔣',
      name: t('Letter-number-symbol arrangement', 'বর্ণ-সংখ্যা-চিহ্নের বিন্যাস'),
      spot: t('A long line of letters, digits and symbols, then "how many consonants are immediately followed by a number?" or "which element is 5th to the right of the 9th from the left?"', 'বর্ণ, অঙ্ক ও চিহ্নের একটি লম্বা সারি, তারপর "কতগুলি ব্যঞ্জনবর্ণের ঠিক পরে একটি সংখ্যা আছে?" বা "বাঁ দিক থেকে 9ম উপাদানের ডানে 5ম উপাদান কোনটি?"'),
      method: [
        t('Vowels are A, E, I, O, U; every other letter is a consonant.', 'A, E, I, O, U স্বরবর্ণ; বাকি সব বর্ণ ব্যঞ্জনবর্ণ।'),
        t('"Immediately followed by" = the element just after it; "immediately preceded by" = the element just before it.', '"ঠিক পরে" = তার একেবারে পরের উপাদান; "ঠিক আগে" = তার একেবারে আগের উপাদান।'),
        t('Go through the line once, mark every element of the asked kind and check its neighbours. With two conditions, both must hold.', 'সারিটি একবার পড়ো, চাওয়া ধরনের প্রতিটি উপাদানে দাগ দিয়ে তার পাশেরগুলি দেখো। দুটি শর্ত থাকলে দুটিই মানতে হবে।'),
        t('For positions, use the same add/subtract rule as for the alphabet, but with the length of this line.', 'অবস্থানের প্রশ্নে বর্ণমালার মতোই যোগ/বিয়োগের নিয়ম, তবে এই সারির দৈর্ঘ্য ধরে।'),
      ],
      example: {
        question: t('R 4 @ E K 7 # B 3 U % M 9 & A 2. How many consonants are immediately followed by a number?', 'R 4 @ E K 7 # B 3 U % M 9 & A 2। কতগুলি ব্যঞ্জনবর্ণের ঠিক পরে একটি সংখ্যা আছে?'),
        steps: [
          t('Consonant + number: R 4, K 7, B 3, M 9.', 'ব্যঞ্জনবর্ণ + সংখ্যা: R 4, K 7, B 3, M 9।'),
          t('A 2 does not count: A is a vowel.', 'A 2 গোনা হবে না: A স্বরবর্ণ।'),
        ],
        answer: t('4', 'উত্তর: 4'),
      },
      tryIt: {
        question: t('D 5 @ K 2 E 8 # P 6 7 % H 3 © U 4 & L. How many numbers are immediately preceded by a consonant and immediately followed by a symbol?', 'D 5 @ K 2 E 8 # P 6 7 % H 3 © U 4 & L। কতগুলি সংখ্যার ঠিক আগে একটি ব্যঞ্জনবর্ণ এবং ঠিক পরে একটি চিহ্ন আছে?'),
        options: [t('4', '4'), t('5', '5'), t('2', '2'), t('3', '3')],
        correct: 2,
        explanation: [
          t('Numbers with a consonant just before: 5 (D), 2 (K), 6 (P), 3 (H).', 'ঠিক আগে ব্যঞ্জনবর্ণ আছে এমন সংখ্যা: 5 (D), 2 (K), 6 (P), 3 (H)।'),
          t('Of these, a symbol just after: D 5 @ and H 3 ©. (2 is followed by E, 6 by 7.) Answer 2.', 'এদের মধ্যে ঠিক পরে চিহ্ন আছে: D 5 @ ও H 3 ©। (2-এর পরে E, 6-এর পরে 7।) উত্তর 2।'),
        ],
      },
      trap: t('Mixing up "preceded by" (before) and "followed by" (after).', '"ঠিক আগে" আর "ঠিক পরে" গুলিয়ে ফেলা।'),
      difficulty: 'intermediate',
    },
  ],
};
