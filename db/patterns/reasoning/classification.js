'use strict';

// Question patterns: Classification (odd one out). Keys match the `pattern` field set by
// scripts/generators/supplement/reasoning_classification.js. Format: see ../validate.js.
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'classification',
  patterns: [
    {
      key: 'odd_number_property',
      emoji: '🔢',
      name: t('Odd number out: even/odd, prime, square, cube, multiples', 'বেমানান সংখ্যা: জোড়/বিজোড়, মৌলিক, বর্গ, ঘন, গুণিতক'),
      spot: t(
        'Four plain numbers are given and you must find the one that does not belong. Three of them share one simple property.',
        'চারটি সাধারণ সংখ্যা দেওয়া থাকে, আর যেটি দলে খাপ খায় না সেটি খুঁজতে হয়। তিনটির মধ্যে একটি সহজ ধর্ম এক।',
      ),
      method: [
        t('Check even / odd first.', 'প্রথমে জোড় / বিজোড় দেখো।'),
        t('Then check prime, perfect square, perfect cube.', 'তারপর মৌলিক, পূর্ণবর্গ, পূর্ণঘন কি না দেখো।'),
        t('Then check divisibility by 3, 5, 7, 9, 11 ...', 'তারপর 3, 5, 7, 9, 11 ... দিয়ে বিভাজ্য কি না দেখো।'),
        t('Stop at the property that splits the four as 3 + 1. The single one is the answer.', 'যে ধর্মে চারটি 3 + 1 ভাগে ভাগ হয়, সেখানেই থামো। একা যেটি পড়ে, সেটিই উত্তর।'),
      ],
      example: {
        question: t('Find the odd one out: 17, 23, 35, 29', 'বেমানানটি খুঁজে বের করো: 17, 23, 35, 29'),
        steps: [
          t('All four are odd, so even/odd does not help.', 'চারটিই বিজোড়, তাই জোড়/বিজোড় দিয়ে হবে না।'),
          t('17, 23 and 29 are prime numbers, but 35 = 5 × 7 is not prime.', '17, 23 ও 29 মৌলিক সংখ্যা, কিন্তু 35 = 5 × 7 মৌলিক নয়।'),
        ],
        answer: t('35', 'উত্তর: 35'),
      },
      tryIt: {
        question: t('Find the odd one out: 169, 289, 529, 194', 'বেমানানটি খুঁজে বের করো: 169, 289, 529, 194'),
        options: [t('169', '169'), t('289', '289'), t('529', '529'), t('194', '194')],
        correct: 3,
        explanation: [
          t('169 = 13², 289 = 17², 529 = 23²: all perfect squares.', '169 = 13², 289 = 17², 529 = 23²: তিনটিই পূর্ণবর্গ।'),
          t('194 lies between 13² = 169 and 14² = 196, so it is not a perfect square.', '194 সংখ্যাটি 13² = 169 আর 14² = 196-এর মাঝে, তাই এটি পূর্ণবর্গ নয়।'),
        ],
      },
      shortcut: t('Prime check: test division only by primes up to the square root (for numbers below 100: 2, 3, 5, 7).', 'মৌলিক কি না দেখতে কেবল বর্গমূল পর্যন্ত মৌলিক সংখ্যা দিয়ে ভাগ করো (100-এর কম সংখ্যায়: 2, 3, 5, 7)।'),
      trap: t('51, 57, 87 and 91 look prime but are not: 51 = 3 × 17, 57 = 3 × 19, 87 = 3 × 29, 91 = 7 × 13.', '51, 57, 87, 91 দেখতে মৌলিক মনে হয়, কিন্তু নয়: 51 = 3 × 17, 57 = 3 × 19, 87 = 3 × 29, 91 = 7 × 13।'),
      difficulty: 'beginner',
    },
    {
      key: 'digit_rule_odd',
      emoji: '🧮',
      name: t('Digit rules: digit sum, palindrome, middle digit', 'অঙ্কের নিয়ম: অঙ্কের যোগফল, উল্টালে একই, মাঝের অঙ্ক'),
      spot: t(
        'The numbers have 3 digits and share no simple property (all odd, none square). The rule is hidden inside the digits.',
        'সংখ্যাগুলি 3 অঙ্কের এবং কোনো সহজ মিল নেই (সবই বিজোড়, কোনোটি বর্গ নয়)। নিয়মটি লুকিয়ে আছে অঙ্কগুলির ভেতরে।',
      ),
      method: [
        t('Add the digits of each number.', 'প্রতিটি সংখ্যার অঙ্কগুলি যোগ করো।'),
        t('Check whether the number reads the same backwards (first digit = last digit).', 'সংখ্যাটি উল্টালেও একই থাকে কি না দেখো (প্রথম অঙ্ক = শেষ অঙ্ক)।'),
        t('Compare the middle digit with the sum of the two outer digits.', 'মাঝের অঙ্কটিকে দুপাশের অঙ্ক দুটির যোগফলের সঙ্গে মেলাও।'),
      ],
      example: {
        question: t('Find the odd one out: 833, 419, 167, 273', 'বেমানানটি খুঁজে বের করো: 833, 419, 167, 273'),
        steps: [
          t('Digit sums: 8 + 3 + 3 = 14, 4 + 1 + 9 = 14, 1 + 6 + 7 = 14.', 'অঙ্কের যোগফল: 8 + 3 + 3 = 14, 4 + 1 + 9 = 14, 1 + 6 + 7 = 14।'),
          t('But 2 + 7 + 3 = 12, not 14.', 'কিন্তু 2 + 7 + 3 = 12, 14 নয়।'),
        ],
        answer: t('273', 'উত্তর: 273'),
      },
      tryIt: {
        question: t('Find the odd one out: 561, 462, 374, 875', 'বেমানানটি খুঁজে বের করো: 561, 462, 374, 875'),
        options: [t('561', '561'), t('462', '462'), t('374', '374'), t('875', '875')],
        correct: 3,
        explanation: [
          t('Middle digit = first + last: 5 + 1 = 6, 4 + 2 = 6, 3 + 4 = 7.', 'মাঝের অঙ্ক = প্রথম + শেষ: 5 + 1 = 6, 4 + 2 = 6, 3 + 4 = 7।'),
          t('In 875: 8 + 5 = 13, but the middle digit is 7.', '875-এ: 8 + 5 = 13, কিন্তু মাঝের অঙ্ক 7।'),
        ],
      },
      shortcut: t('A 3-digit number whose middle digit = first + last digit is always a multiple of 11 (132 = 11 × 12).', 'যে 3 অঙ্কের সংখ্যায় মাঝের অঙ্ক = প্রথম + শেষ অঙ্ক, সেটি সবসময় 11-এর গুণিতক (132 = 11 × 12)।'),
      difficulty: 'intermediate',
    },
    {
      key: 'number_pair_odd',
      emoji: '🔗',
      name: t('Number pairs: one pair breaks the rule', 'সংখ্যা-জোড়া: একটি জোড়া নিয়ম ভাঙে'),
      spot: t(
        'Each option is a pair like (3, 9) or 4 – 16. Three pairs are made by the same rule; one is not.',
        'প্রতিটি বিকল্প (3, 9) বা 4 – 16-এর মতো একটি জোড়া। তিনটি জোড়া একই নিয়মে তৈরি; একটি নয়।',
      ),
      method: [
        t('Take the clearest pair and guess the rule: × k, square, cube, square ± 1, cube ± 1, n × (n + 1).', 'সবচেয়ে সহজ জোড়াটি নিয়ে নিয়ম আন্দাজ করো: × k, বর্গ, ঘন, বর্গ ± 1, ঘন ± 1, n × (n + 1)।'),
        t('Test the same rule on all four pairs.', 'একই নিয়ম চারটি জোড়াতেই যাচাই করো।'),
        t('The pair where the rule fails is the answer.', 'যে জোড়ায় নিয়ম খাটে না, সেটিই উত্তর।'),
      ],
      example: {
        question: t('Find the odd one out: (3, 9), (4, 16), (5, 24), (6, 36)', 'বেমানানটি খুঁজে বের করো: (3, 9), (4, 16), (5, 24), (6, 36)'),
        steps: [
          t('3² = 9, 4² = 16, 6² = 36: second number = first number squared.', '3² = 9, 4² = 16, 6² = 36: দ্বিতীয় সংখ্যা = প্রথম সংখ্যার বর্গ।'),
          t('5² = 25, but the pair has 24.', '5² = 25, কিন্তু জোড়ায় আছে 24।'),
        ],
        answer: t('(5, 24)', 'উত্তর: (5, 24)'),
      },
      tryIt: {
        question: t('Find the odd one out: (2, 9), (3, 28), (4, 65), (5, 124)', 'বেমানানটি খুঁজে বের করো: (2, 9), (3, 28), (4, 65), (5, 124)'),
        options: [t('(2, 9)', '(2, 9)'), t('(3, 28)', '(3, 28)'), t('(4, 65)', '(4, 65)'), t('(5, 124)', '(5, 124)')],
        correct: 3,
        explanation: [
          t('2³ + 1 = 9, 3³ + 1 = 28, 4³ + 1 = 65: the rule is cube + 1.', '2³ + 1 = 9, 3³ + 1 = 28, 4³ + 1 = 65: নিয়ম হল ঘন + 1।'),
          t('5³ + 1 = 126, but the pair has 124 (that is 5³ − 1).', '5³ + 1 = 126, কিন্তু জোড়ায় আছে 124 (যা 5³ − 1)।'),
        ],
      },
      trap: t('Do not stop after one pair: (2, 4) fits both "× 2" and "square". Check the rule on every pair.', 'একটি জোড়া দেখেই থেমো না: (2, 4) জোড়ায় "× 2" আর "বর্গ" দুটোই খাটে। প্রতিটি জোড়ায় নিয়মটি যাচাই করো।'),
      difficulty: 'intermediate',
    },
    {
      key: 'letter_gap_odd',
      emoji: '🔤',
      name: t('Letter groups with a fixed gap', 'নির্দিষ্ট ফাঁকের বর্ণগুচ্ছ'),
      spot: t(
        'Each option is a group of 3 or 4 letters such as ACE or ZXV. The letters jump by the same steps in three groups.',
        'প্রতিটি বিকল্প ACE বা ZXV-এর মতো 3 বা 4 বর্ণের একটি গুচ্ছ। তিনটি গুচ্ছে বর্ণগুলি একই ধাপে লাফায়।',
      ),
      method: [
        t('Write the position number under each letter (A = 1 ... Z = 26; EJOTY = 5, 10, 15, 20, 25).', 'প্রতিটি বর্ণের নিচে তার ক্রমিক সংখ্যা লেখো (A = 1 ... Z = 26; EJOTY = 5, 10, 15, 20, 25)।'),
        t('Find the jumps inside each group (+2, +2 or +1, +2, +3 or −3, −3).', 'প্রতিটি গুচ্ছের ভেতরের লাফগুলি বের করো (+2, +2 বা +1, +2, +3 বা −3, −3)।'),
        t('The group with different jumps is the answer.', 'যে গুচ্ছের লাফ আলাদা, সেটিই উত্তর।'),
      ],
      example: {
        question: t('Find the odd one out: BDF, GIK, MOQ, RTW', 'বেমানানটি খুঁজে বের করো: BDF, GIK, MOQ, RTW'),
        steps: [
          t('BDF: 2, 4, 6; GIK: 7, 9, 11; MOQ: 13, 15, 17: jumps +2, +2.', 'BDF: 2, 4, 6; GIK: 7, 9, 11; MOQ: 13, 15, 17: লাফ +2, +2।'),
          t('RTW: 18, 20, 23: jumps +2, +3.', 'RTW: 18, 20, 23: লাফ +2, +3।'),
        ],
        answer: t('RTW', 'উত্তর: RTW'),
      },
      tryIt: {
        question: t('Find the odd one out: BEH, MPS, DGJ, NQU', 'বেমানানটি খুঁজে বের করো: BEH, MPS, DGJ, NQU'),
        options: [t('BEH', 'BEH'), t('MPS', 'MPS'), t('DGJ', 'DGJ'), t('NQU', 'NQU')],
        correct: 3,
        explanation: [
          t('BEH: 2, 5, 8; MPS: 13, 16, 19; DGJ: 4, 7, 10: jumps +3, +3.', 'BEH: 2, 5, 8; MPS: 13, 16, 19; DGJ: 4, 7, 10: লাফ +3, +3।'),
          t('NQU: 14, 17, 21: jumps +3, +4.', 'NQU: 14, 17, 21: লাফ +3, +4।'),
        ],
      },
      shortcut: t('EJOTY (E = 5, J = 10, O = 15, T = 20, Y = 25) lets you find any letter’s position by counting at most 2 steps.', 'EJOTY (E = 5, J = 10, O = 15, T = 20, Y = 25) মনে থাকলে যেকোনো বর্ণের স্থান বড়জোর 2 ধাপ গুনেই পাওয়া যায়।'),
      difficulty: 'beginner',
    },
    {
      key: 'letter_position_odd',
      emoji: '🅰️',
      name: t('Letter positions: vowels, EJOTY, opposite pairs', 'বর্ণের স্থান: স্বরবর্ণ, EJOTY, বিপরীত জোড়া'),
      spot: t(
        'The options are single letters (E, J, O, L) or two-letter pairs (AZ, BY). There is no gap pattern to follow, so look at each letter’s position.',
        'বিকল্পগুলি একক বর্ণ (E, J, O, L) বা দুই বর্ণের জোড়া (AZ, BY)। অনুসরণ করার মতো ফাঁক নেই, তাই প্রতিটি বর্ণের ক্রমিক স্থান দেখো।',
      ),
      method: [
        t('Single letters: check vowel / consonant first.', 'একক বর্ণ: প্রথমে স্বর / ব্যঞ্জন দেখো।'),
        t('Then write positions and look for multiples of 5 (E J O T Y), multiples of 3 (C F I L O R U X) or squares (A D I P Y).', 'তারপর ক্রমিক স্থান লিখে 5-এর গুণিতক (E J O T Y), 3-এর গুণিতক (C F I L O R U X) বা বর্গ (A D I P Y) খোঁজো।'),
        t('Two-letter pairs: add the two positions. Opposite letters always add to 27.', 'দুই বর্ণের জোড়া: দুটি স্থান যোগ করো। বিপরীত বর্ণের যোগফল সবসময় 27।'),
      ],
      example: {
        question: t('Find the odd one out: BY, CX, GT, HR', 'বেমানানটি খুঁজে বের করো: BY, CX, GT, HR'),
        steps: [
          t('B + Y = 2 + 25 = 27, C + X = 3 + 24 = 27, G + T = 7 + 20 = 27: opposite pairs.', 'B + Y = 2 + 25 = 27, C + X = 3 + 24 = 27, G + T = 7 + 20 = 27: বিপরীত জোড়া।'),
          t('H + R = 8 + 18 = 26. The opposite of H is S (19), not R.', 'H + R = 8 + 18 = 26। H-এর বিপরীত S (19), R নয়।'),
        ],
        answer: t('HR', 'উত্তর: HR'),
      },
      tryIt: {
        question: t('Find the odd one out: E, J, O, L', 'বেমানানটি খুঁজে বের করো: E, J, O, L'),
        options: [t('E', 'E'), t('J', 'J'), t('O', 'O'), t('L', 'L')],
        correct: 3,
        explanation: [
          t('E = 5, J = 10, O = 15: all multiples of 5 (EJOTY).', 'E = 5, J = 10, O = 15: সবই 5-এর গুণিতক (EJOTY)।'),
          t('L = 12 is not a multiple of 5.', 'L = 12, যা 5-এর গুণিতক নয়।'),
        ],
      },
      trap: t('Opposite letters add to 27, not 26: the opposite of H (8) is S (19), not R (18).', 'বিপরীত বর্ণের যোগফল 27, 26 নয়: H (8)-এর বিপরীত S (19), R (18) নয়।'),
      difficulty: 'intermediate',
    },
    {
      key: 'word_category_odd',
      emoji: '🍎',
      name: t('Words by category', 'শ্রেণি অনুযায়ী শব্দ'),
      spot: t(
        'The options are words: fruits, animals, instruments, units, rivers, planets, states or capitals. Three belong to one group.',
        'বিকল্পগুলি শব্দ: ফল, প্রাণী, বাদ্যযন্ত্র, একক, নদী, গ্রহ, রাজ্য বা রাজধানী। তিনটি একই দলের।',
      ),
      method: [
        t('Give the group a short name ("fruits", "units of energy", "string instruments").', 'দলটির একটি ছোটো নাম দাও ("ফল", "শক্তির একক", "তারের বাদ্যযন্ত্র")।'),
        t('Test every word against that name.', 'প্রতিটি শব্দ সেই নামের সঙ্গে মিলিয়ে দেখো।'),
        t('If two answers seem possible, choose the more exact group (a unit of power vs a unit of energy).', 'দুটি উত্তর সম্ভব মনে হলে বেশি নির্দিষ্ট দলটি বেছে নাও (ক্ষমতার একক বনাম শক্তির একক)।'),
      ],
      example: {
        question: t('Find the odd one out: Joule, Erg, Calorie, Watt', 'বেমানানটি খুঁজে বের করো: জুল, আর্গ, ক্যালোরি, ওয়াট'),
        steps: [
          t('Joule, Erg and Calorie are units of energy (work).', 'জুল, আর্গ ও ক্যালোরি শক্তির (কার্যের) একক।'),
          t('Watt is the unit of power (energy per second).', 'ওয়াট ক্ষমতার একক (প্রতি সেকেন্ডে শক্তি)।'),
        ],
        answer: t('Watt', 'উত্তর: ওয়াট'),
      },
      tryIt: {
        question: t('Find the odd one out: Sitar, Violin, Sarod, Flute', 'বেমানানটি খুঁজে বের করো: সেতার, বেহালা, সরোদ, বাঁশি'),
        options: [t('Sitar', 'সেতার'), t('Violin', 'বেহালা'), t('Sarod', 'সরোদ'), t('Flute', 'বাঁশি')],
        correct: 3,
        explanation: [
          t('Sitar, Violin and Sarod are string instruments.', 'সেতার, বেহালা ও সরোদ তারের বাদ্যযন্ত্র।'),
          t('The Flute is played by blowing air: it is a wind instrument.', 'বাঁশি ফুঁ দিয়ে বাজাতে হয়: এটি বায়ু-বাদ্য।'),
        ],
      },
      trap: t('Kilowatt-hour is a unit of ENERGY (used on electricity bills), while Kilowatt is a unit of POWER.', 'কিলোওয়াট-ঘণ্টা হল শক্তির একক (বিদ্যুতের বিলে থাকে), আর কিলোওয়াট হল ক্ষমতার একক।'),
      difficulty: 'beginner',
    },
    {
      key: 'word_pair_odd',
      emoji: '🗺️',
      name: t('Word pairs: one wrong match', 'শব্দ-জোড়া: একটি ভুল মিল'),
      spot: t(
        'Each option is a pair such as State – Capital, Country – Currency or Musician – Instrument. Three pairs are correct facts; one pair is wrongly matched.',
        'প্রতিটি বিকল্প রাজ্য – রাজধানী, দেশ – মুদ্রা বা শিল্পী – বাদ্যযন্ত্রের মতো জোড়া। তিনটি জোড়া সঠিক তথ্য; একটি জোড়া ভুল মেলানো।',
      ),
      method: [
        t('Name the link using the pair you are surest of (“state – its capital”).', 'যে জোড়াটি সম্পর্কে তুমি সবচেয়ে নিশ্চিত, তা দিয়ে সম্পর্কটির নাম দাও (“রাজ্য – তার রাজধানী”)।'),
        t('Check every pair with the same link.', 'একই সম্পর্ক দিয়ে প্রতিটি জোড়া যাচাই করো।'),
        t('The pair that is not a true fact is the answer.', 'যে জোড়াটি সত্য তথ্য নয়, সেটিই উত্তর।'),
      ],
      example: {
        question: t('Find the odd one out: Bihar – Patna; Odisha – Bhubaneswar; Assam – Dispur; Kerala – Chennai', 'বেমানানটি খুঁজে বের করো: বিহার – পাটনা; ওড়িশা – ভুবনেশ্বর; অসম – দিসপুর; কেরালা – চেন্নাই'),
        steps: [
          t('Patna, Bhubaneswar and Dispur are the capitals of Bihar, Odisha and Assam.', 'পাটনা, ভুবনেশ্বর ও দিসপুর যথাক্রমে বিহার, ওড়িশা ও অসমের রাজধানী।'),
          t('The capital of Kerala is Thiruvananthapuram; Chennai is the capital of Tamil Nadu.', 'কেরালার রাজধানী তিরুবনন্তপুরম; চেন্নাই হল তামিলনাড়ুর রাজধানী।'),
        ],
        answer: t('Kerala – Chennai', 'উত্তর: কেরালা – চেন্নাই'),
      },
      tryIt: {
        question: t('Find the odd one out: India – Rupee; Japan – Yen; Bangladesh – Taka; Thailand – Won', 'বেমানানটি খুঁজে বের করো: ভারত – রুপি; জাপান – ইয়েন; বাংলাদেশ – টাকা; থাইল্যান্ড – ওন'),
        options: [t('India – Rupee', 'ভারত – রুপি'), t('Japan – Yen', 'জাপান – ইয়েন'), t('Bangladesh – Taka', 'বাংলাদেশ – টাকা'), t('Thailand – Won', 'থাইল্যান্ড – ওন')],
        correct: 3,
        explanation: [
          t('Rupee, Yen and Taka are the currencies of India, Japan and Bangladesh.', 'রুপি, ইয়েন ও টাকা যথাক্রমে ভারত, জাপান ও বাংলাদেশের মুদ্রা।'),
          t('The currency of Thailand is the Baht; the Won belongs to South Korea.', 'থাইল্যান্ডের মুদ্রা বাত; ওন হল দক্ষিণ কোরিয়ার মুদ্রা।'),
        ],
      },
      difficulty: 'intermediate',
    },
  ],
};
