'use strict';

// Question patterns: Mathematical Operations. Format: see ../validate.js.
// Every example and tryIt below is re-checked by test/reasoning_mathematical_operations.test.js.
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'mathematical_operations',
  patterns: [
    {
      key: 'symbol_substitution',
      emoji: '🔁',
      name: t(`Sign substitution ('+' means '×' ...)`, `চিহ্ন বদল ('+' মানে '×' ...)`),
      spot: t(
        `The question first says what each sign "means" ('+' means '×', '−' means '÷' ...) and then gives an expression with the printed signs.`,
        `প্রশ্নে আগে বলা থাকে কোন চিহ্নের "মানে" কী ('+' মানে '×', '−' মানে '÷' ...), তারপর ছাপা চিহ্ন দিয়ে একটা রাশি দেওয়া থাকে।`,
      ),
      method: [
        t(`Read each rule as "where you see the left sign, write the right sign".`, `প্রতিটি নিয়ম এভাবে পড়ো: "বাঁ দিকের চিহ্নটা যেখানে দেখবে, সেখানে ডান দিকের চিহ্নটা লিখবে"।`),
        t(`Rewrite the whole expression with the new signs before calculating anything.`, `কোনো হিসাব করার আগে নতুন চিহ্ন দিয়ে পুরো রাশিটা আবার লেখো।`),
        t(`Solve the new expression with BODMAS: ÷ and × first (left to right), then + and −.`, `নতুন রাশিটা BODMAS মেনে কষো: আগে ÷ ও × (বাঁ থেকে ডানে), তারপর + ও −।`),
      ],
      example: {
        question: t(
          `If '+' means '×', '−' means '÷', '×' means '−' and '÷' means '+', find the value of 18 − 3 + 4 ÷ 6 × 2.`,
          `যদি '+' মানে '×', '−' মানে '÷', '×' মানে '−' এবং '÷' মানে '+' হয়, তাহলে 18 − 3 + 4 ÷ 6 × 2-এর মান কত?`,
        ),
        steps: [
          t(`Replace the signs: 18 − 3 + 4 ÷ 6 × 2 becomes 18 ÷ 3 × 4 + 6 − 2.`, `চিহ্ন বদলাও: 18 − 3 + 4 ÷ 6 × 2 হয়ে যায় 18 ÷ 3 × 4 + 6 − 2।`),
          t(`BODMAS: 18 ÷ 3 × 4 = 24, then 24 + 6 − 2 = 28.`, `BODMAS: 18 ÷ 3 × 4 = 24, তারপর 24 + 6 − 2 = 28।`),
        ],
        answer: t(`28`, `উত্তর: 28`),
      },
      tryIt: {
        question: t(
          `If '+' means '−', '−' means '×', '×' means '÷' and '÷' means '+', then 40 × 8 ÷ 6 − 3 + 4 = ?`,
          `যদি '+' মানে '−', '−' মানে '×', '×' মানে '÷' এবং '÷' মানে '+' হয়, তাহলে 40 × 8 ÷ 6 − 3 + 4 = ?`,
        ),
        options: [t('19', '19'), t('29', '29'), t('23', '23'), t('15', '15')],
        correct: 0,
        explanation: [
          t(`New expression: 40 ÷ 8 + 6 × 3 − 4.`, `নতুন রাশি: 40 ÷ 8 + 6 × 3 − 4।`),
          t(`BODMAS: 40 ÷ 8 = 5 and 6 × 3 = 18, so 5 + 18 − 4 = 19. (29 comes from working left to right.)`, `BODMAS: 40 ÷ 8 = 5 আর 6 × 3 = 18, তাই 5 + 18 − 4 = 19। (বাঁ থেকে ডানে কষলে 29 আসে, সেটা ভুল।)`),
        ],
      },
      trap: t(`Do not read the rule backwards: '+' means '×' tells you to put × where you see +, not the other way.`, `নিয়ম উল্টো পড়বে না: '+' মানে '×' বললে যেখানে + আছে সেখানে × বসবে, উল্টোটা নয়।`),
      difficulty: 'beginner',
    },
    {
      key: 'letter_operators',
      emoji: '🔤',
      name: t(`Letters for signs (P means '+' ...)`, `অক্ষর দিয়ে চিহ্ন (P মানে '+' ...)`),
      spot: t(
        `Letters such as P, Q, R, S stand between the numbers, and the question tells you which sign each letter means.`,
        `সংখ্যাগুলোর মাঝে P, Q, R, S-এর মতো অক্ষর বসানো থাকে, আর প্রশ্নে বলা থাকে কোন অক্ষরের মানে কোন চিহ্ন।`,
      ),
      method: [
        t(`Copy the code in a small box: P = +, Q = −, R = ×, S = ÷.`, `সংকেতটা একটা ছোটো ঘরে লিখে নাও: P = +, Q = −, R = ×, S = ÷।`),
        t(`Replace every letter by its sign and write the new expression.`, `প্রতিটি অক্ষরের জায়গায় তার চিহ্ন বসিয়ে নতুন রাশি লেখো।`),
        t(`Solve with BODMAS.`, `BODMAS মেনে কষো।`),
      ],
      example: {
        question: t(
          `If P means '+', Q means '−', R means '×' and S means '÷', find the value of 24 S 4 R 3 P 7 Q 5.`,
          `যদি P মানে '+', Q মানে '−', R মানে '×' এবং S মানে '÷' হয়, তাহলে 24 S 4 R 3 P 7 Q 5-এর মান কত?`,
        ),
        steps: [
          t(`Put the signs in: 24 ÷ 4 × 3 + 7 − 5.`, `চিহ্ন বসাও: 24 ÷ 4 × 3 + 7 − 5।`),
          t(`24 ÷ 4 × 3 = 18; then 18 + 7 − 5 = 20.`, `24 ÷ 4 × 3 = 18; তারপর 18 + 7 − 5 = 20।`),
        ],
        answer: t(`20`, `উত্তর: 20`),
      },
      tryIt: {
        question: t(
          `If A means '×', B means '÷', C means '+' and D means '−', then 36 B 4 C 5 A 3 D 8 = ?`,
          `যদি A মানে '×', B মানে '÷', C মানে '+' এবং D মানে '−' হয়, তাহলে 36 B 4 C 5 A 3 D 8 = ?`,
        ),
        options: [t('34', '34'), t('22', '22'), t('16', '16'), t('12', '12')],
        correct: 2,
        explanation: [
          t(`New expression: 36 ÷ 4 + 5 × 3 − 8.`, `নতুন রাশি: 36 ÷ 4 + 5 × 3 − 8।`),
          t(`36 ÷ 4 = 9 and 5 × 3 = 15, so 9 + 15 − 8 = 16. (34 comes from working left to right.)`, `36 ÷ 4 = 9 আর 5 × 3 = 15, তাই 9 + 15 − 8 = 16। (বাঁ থেকে ডানে কষলে 34 আসে।)`),
        ],
      },
      difficulty: 'beginner',
    },
    {
      key: 'defined_operation',
      emoji: '⚙️',
      name: t(`New operation defined by a rule (a # b = a² − b)`, `নিয়ম দিয়ে তৈরি নতুন প্রক্রিয়া (a # b = a² − b)`),
      spot: t(
        `A new symbol such as #, @ or ★ is defined with a and b (for example a # b = a² − b), and you must find its value for given numbers.`,
        `#, @ বা ★-এর মতো নতুন একটা চিহ্নকে a আর b দিয়ে সংজ্ঞায়িত করা থাকে (যেমন a # b = a² − b), আর দেওয়া সংখ্যার জন্য তার মান বের করতে হয়।`,
      ),
      method: [
        t(`a is always the number on the left of the symbol, b the number on the right.`, `a সবসময় চিহ্নের বাঁ দিকের সংখ্যা, b ডান দিকের সংখ্যা।`),
        t(`Put the numbers in place of a and b in the rule and calculate.`, `নিয়মে a আর b-এর জায়গায় সংখ্যা বসিয়ে হিসাব করো।`),
        t(`With brackets, solve the bracket first and use its value as the new a (or b).`, `বন্ধনী থাকলে আগে বন্ধনীর মান বের করো, তারপর সেটাকে নতুন a (বা b) ধরো।`),
      ],
      example: {
        question: t(`If a # b = a² − b, find the value of (3 # 2) # 4.`, `যদি a # b = a² − b হয়, তাহলে (3 # 2) # 4-এর মান কত?`),
        steps: [
          t(`Bracket first: 3 # 2 = 3² − 2 = 9 − 2 = 7.`, `আগে বন্ধনী: 3 # 2 = 3² − 2 = 9 − 2 = 7।`),
          t(`Then 7 # 4 = 7² − 4 = 49 − 4 = 45.`, `তারপর 7 # 4 = 7² − 4 = 49 − 4 = 45।`),
        ],
        answer: t(`45`, `উত্তর: 45`),
      },
      tryIt: {
        question: t(`If a @ b = 2a + 3b, find the value of 5 @ 4.`, `যদি a @ b = 2a + 3b হয়, তাহলে 5 @ 4-এর মান কত?`),
        options: [t('23', '23'), t('22', '22'), t('45', '45'), t('20', '20')],
        correct: 1,
        explanation: [
          t(`a = 5 (left number), b = 4 (right number).`, `a = 5 (বাঁ দিকের সংখ্যা), b = 4 (ডান দিকের সংখ্যা)।`),
          t(`2 × 5 + 3 × 4 = 10 + 12 = 22. (23 is 4 @ 5: a and b swapped.)`, `2 × 5 + 3 × 4 = 10 + 12 = 22। (23 হল 4 @ 5-এর মান: a আর b উল্টে গেছে।)`),
        ],
      },
      trap: t(`a² means a × a, not 2 × a. And 5 @ 4 is not the same as 4 @ 5.`, `a² মানে a × a, 2 × a নয়। আর 5 @ 4 আর 4 @ 5 এক নয়।`),
      difficulty: 'intermediate',
    },
    {
      key: 'missing_operators',
      emoji: '❓',
      name: t(`Find the missing signs (replace the * signs)`, `হারানো চিহ্ন খোঁজা (* চিহ্নের জায়গায়)`),
      spot: t(
        `Numbers are joined by * marks, with the answer on the right (9 * 3 * 2 * 5 = 8). The options are sets of signs in order.`,
        `সংখ্যাগুলোর মাঝে * চিহ্ন থাকে আর ডান দিকে উত্তর দেওয়া থাকে (9 * 3 * 2 * 5 = 8)। বিকল্পগুলো ক্রম অনুযায়ী চিহ্নের সারি।`,
      ),
      method: [
        t(`Take one option and put its signs in place of the * marks, from left to right.`, `একটা বিকল্প নিয়ে তার চিহ্নগুলো বাঁ থেকে ডানে * চিহ্নের জায়গায় বসাও।`),
        t(`Solve the left side with BODMAS and compare it with the right side.`, `বাঁ দিকটা BODMAS মেনে কষে ডান দিকের সঙ্গে মেলাও।`),
        t(`Drop options at once where a ÷ does not divide exactly.`, `যেখানে ÷ করলে ভাগ মেলে না, সেই বিকল্প সঙ্গে সঙ্গে বাদ দাও।`),
      ],
      example: {
        question: t(`Which signs, in order, replace the * signs to balance 9 * 3 * 2 * 5 = 8?`, `কোন চিহ্নগুলো ক্রম অনুযায়ী * চিহ্নের জায়গায় বসালে 9 * 3 * 2 * 5 = 8 মিলবে?`),
        steps: [
          t(`Try −, ×, +: 9 − 3 × 2 + 5.`, `−, ×, + বসিয়ে দেখো: 9 − 3 × 2 + 5।`),
          t(`3 × 2 = 6, then 9 − 6 + 5 = 8. It balances.`, `3 × 2 = 6, তারপর 9 − 6 + 5 = 8। মিলে গেছে।`),
        ],
        answer: t(`−, ×, +`, `উত্তর: −, ×, +`),
      },
      tryIt: {
        question: t(`Which signs, in order, replace the * signs to balance 16 * 4 * 3 * 7 = 19?`, `কোন চিহ্নগুলো ক্রম অনুযায়ী * চিহ্নের জায়গায় বসালে 16 * 4 * 3 * 7 = 19 মিলবে?`),
        options: [t('×, ÷, +', '×, ÷, +'), t('÷, +, ×', '÷, +, ×'), t('+, ×, ÷', '+, ×, ÷'), t('÷, ×, +', '÷, ×, +')],
        correct: 3,
        explanation: [
          t(`÷, ×, +: 16 ÷ 4 × 3 + 7 = 4 × 3 + 7 = 12 + 7 = 19.`, `÷, ×, + বসালে: 16 ÷ 4 × 3 + 7 = 4 × 3 + 7 = 12 + 7 = 19।`),
          t(`÷, +, × gives 4 + 21 = 25; the other two leave a fraction. So only ÷, ×, + works.`, `÷, +, × বসালে আসে 4 + 21 = 25; বাকি দুটিতে ভগ্নাংশ আসে। তাই শুধু ÷, ×, + মেলে।`),
        ],
      },
      difficulty: 'intermediate',
    },
    {
      key: 'interchange_signs',
      emoji: '🔀',
      name: t(`Interchange two signs to correct the equation`, `দুটি চিহ্ন বদল করে সমীকরণ ঠিক করা`),
      spot: t(
        `A wrong equation is given, and you are asked which two signs must be interchanged to make it correct.`,
        `একটা ভুল সমীকরণ দেওয়া থাকে, আর জিজ্ঞাসা করা হয় কোন দুটি চিহ্ন পরস্পর বদল করলে সেটা সঠিক হবে।`,
      ),
      method: [
        t(`Take an option, for example "+ and ×": every + becomes × and every × becomes +.`, `একটা বিকল্প নাও, যেমন "+ ও ×": প্রতিটি + হবে ×, আর প্রতিটি × হবে +।`),
        t(`Solve the new left side with BODMAS.`, `নতুন বাঁ দিকটা BODMAS মেনে কষো।`),
        t(`The option whose left side equals the right side is the answer.`, `যে বিকল্পে বাঁ দিক ডান দিকের সমান হয়, সেটাই উত্তর।`),
      ],
      example: {
        question: t(`Which two signs should be interchanged to make the equation correct? 6 ÷ 2 + 10 × 11 = 41`, `কোন দুটি চিহ্ন পরস্পর বদল করলে সমীকরণটি সঠিক হবে? 6 ÷ 2 + 10 × 11 = 41`),
        steps: [
          t(`Interchange + and ×: 6 ÷ 2 × 10 + 11.`, `+ ও × বদল করো: 6 ÷ 2 × 10 + 11।`),
          t(`6 ÷ 2 × 10 = 30, and 30 + 11 = 41. It is correct.`, `6 ÷ 2 × 10 = 30, আর 30 + 11 = 41। সঠিক হয়ে গেছে।`),
        ],
        answer: t(`+ and ×`, `উত্তর: + ও ×`),
      },
      tryIt: {
        question: t(`Which two signs should be interchanged to make the equation correct? 18 ÷ 48 + 8 − 12 = 12`, `কোন দুটি চিহ্ন পরস্পর বদল করলে সমীকরণটি সঠিক হবে? 18 ÷ 48 + 8 − 12 = 12`),
        options: [t('+ and −', '+ ও −'), t('+ and ÷', '+ ও ÷'), t('+ and ×', '+ ও ×'), t('× and ÷', '× ও ÷')],
        correct: 1,
        explanation: [
          t(`Interchange + and ÷: 18 + 48 ÷ 8 − 12.`, `+ ও ÷ বদল করো: 18 + 48 ÷ 8 − 12।`),
          t(`48 ÷ 8 = 6, so 18 + 6 − 12 = 12. It is correct.`, `48 ÷ 8 = 6, তাই 18 + 6 − 12 = 12। সঠিক হয়ে গেছে।`),
        ],
      },
      shortcut: t(`A tiny right side with big numbers on the left usually needs a ÷ (or −) where a × (or +) now stands.`, `বাঁ দিকে বড়ো সংখ্যা আর ডান দিক খুব ছোটো হলে সাধারণত কোনো × (বা +)-এর জায়গায় ÷ (বা −) লাগে।`),
      difficulty: 'intermediate',
    },
    {
      key: 'interchange_numbers',
      emoji: '🔢',
      name: t(`Interchange two numbers to correct the equation`, `দুটি সংখ্যা বদল করে সমীকরণ ঠিক করা`),
      spot: t(
        `The signs stay the same; you are asked which two numbers must change places to make the equation correct.`,
        `চিহ্নগুলো একই থাকে; জিজ্ঞাসা করা হয় কোন দুটি সংখ্যা জায়গা বদল করলে সমীকরণটি সঠিক হবে।`,
      ),
      method: [
        t(`Take an option and swap the places of those two numbers.`, `একটা বিকল্প নিয়ে সেই দুটি সংখ্যার জায়গা বদল করো।`),
        t(`Check the ÷ first: if it no longer divides exactly, drop the option.`, `আগে ÷ দেখো: ভাগ না মিললে বিকল্পটা বাদ দাও।`),
        t(`Solve with BODMAS and compare with the right side.`, `BODMAS মেনে কষে ডান দিকের সঙ্গে মেলাও।`),
      ],
      example: {
        question: t(`Which two numbers should be interchanged to make the equation correct? 20 ÷ 5 × 14 + 10 − 7 = 41`, `কোন দুটি সংখ্যা পরস্পর বদল করলে সমীকরণটি সঠিক হবে? 20 ÷ 5 × 14 + 10 − 7 = 41`),
        steps: [
          t(`Interchange 20 and 10: 10 ÷ 5 × 14 + 20 − 7.`, `20 ও 10 বদল করো: 10 ÷ 5 × 14 + 20 − 7।`),
          t(`10 ÷ 5 × 14 = 28, and 28 + 20 − 7 = 41. It is correct.`, `10 ÷ 5 × 14 = 28, আর 28 + 20 − 7 = 41। সঠিক হয়ে গেছে।`),
        ],
        answer: t(`20 and 10`, `উত্তর: 20 ও 10`),
      },
      tryIt: {
        question: t(`Which two numbers should be interchanged to make the equation correct? 8 + 14 × 6 ÷ 5 − 20 = 58`, `কোন দুটি সংখ্যা পরস্পর বদল করলে সমীকরণটি সঠিক হবে? 8 + 14 × 6 ÷ 5 − 20 = 58`),
        options: [t('14 and 6', '14 ও 6'), t('8 and 20', '8 ও 20'), t('5 and 20', '5 ও 20'), t('6 and 20', '6 ও 20')],
        correct: 3,
        explanation: [
          t(`Interchange 6 and 20: 8 + 14 × 20 ÷ 5 − 6.`, `6 ও 20 বদল করো: 8 + 14 × 20 ÷ 5 − 6।`),
          t(`14 × 20 ÷ 5 = 280 ÷ 5 = 56, so 8 + 56 − 6 = 58. It is correct.`, `14 × 20 ÷ 5 = 280 ÷ 5 = 56, তাই 8 + 56 − 6 = 58। সঠিক হয়ে গেছে।`),
        ],
      },
      difficulty: 'advanced',
    },
    {
      key: 'which_equation_correct',
      emoji: '✅',
      name: t(`Which equation is correct after interchanging signs`, `চিহ্ন বদলের পরে কোন সমীকরণটি সঠিক`),
      spot: t(
        `The question names one or two pairs of signs to be interchanged, and the four options are whole equations.`,
        `প্রশ্নে এক বা দুই জোড়া চিহ্ন বদল করতে বলা থাকে, আর চারটি বিকল্পই পুরো সমীকরণ।`,
      ),
      method: [
        t(`Write the swap above the options, for example "− ↔ ÷".`, `বিকল্পগুলোর ওপরে বদলটা লিখে নাও, যেমন "− ↔ ÷"।`),
        t(`In each option change only the named signs; leave the others as they are.`, `প্রতিটি বিকল্পে শুধু বলা চিহ্নগুলোই বদলাও; বাকিগুলো যেমন আছে তেমনই থাকবে।`),
        t(`Solve each left side with BODMAS; the option where it equals the right side is the answer.`, `প্রতিটি বাঁ দিক BODMAS মেনে কষো; যেখানে ডান দিকের সমান হয়, সেটাই উত্তর।`),
      ],
      example: {
        question: t(
          `If '−' and '÷' are interchanged, which equation is correct? (a) 7 ÷ 30 − 5 + 10 = 9 (b) 9 − 3 × 10 + 13 = 41 (c) 15 + 16 × 30 − 6 = 95 (d) 11 ÷ 10 + 32 − 8 = 9`,
          `যদি '−' ও '÷' পরস্পর বদল করা হয়, তাহলে কোন সমীকরণটি সঠিক? (a) 7 ÷ 30 − 5 + 10 = 9 (b) 9 − 3 × 10 + 13 = 41 (c) 15 + 16 × 30 − 6 = 95 (d) 11 ÷ 10 + 32 − 8 = 9`,
        ),
        steps: [
          t(`(a) 7 − 30 ÷ 5 + 10 = 7 − 6 + 10 = 11, not 9. (b) 9 ÷ 3 × 10 + 13 = 30 + 13 = 43, not 41.`, `(a) 7 − 30 ÷ 5 + 10 = 7 − 6 + 10 = 11, 9 নয়। (b) 9 ÷ 3 × 10 + 13 = 30 + 13 = 43, 41 নয়।`),
          t(`(c) 15 + 16 × 30 ÷ 6 = 15 + 80 = 95. Correct. ((d) gives 11 − 10 + 4 = 5.)`, `(c) 15 + 16 × 30 ÷ 6 = 15 + 80 = 95। সঠিক। ((d)-তে আসে 11 − 10 + 4 = 5।)`),
        ],
        answer: t(`(c) 15 + 16 × 30 − 6 = 95`, `উত্তর: (c) 15 + 16 × 30 − 6 = 95`),
      },
      tryIt: {
        question: t(
          `If '+' and '÷' are interchanged and '−' and '×' are interchanged, which equation becomes correct?`,
          `যদি '+' ও '÷' পরস্পর বদল করা হয় এবং '−' ও '×' পরস্পর বদল করা হয়, তাহলে কোন সমীকরণটি সঠিক হবে?`,
        ),
        options: [
          t('13 × 2 − 3 ÷ 72 + 8 = 21', '13 × 2 − 3 ÷ 72 + 8 = 21'),
          t('4 + 2 − 19 × 17 ÷ 16 = 37', '4 + 2 − 19 × 17 ÷ 16 = 37'),
          t('48 + 8 × 16 ÷ 6 − 5 = 17', '48 + 8 × 16 ÷ 6 − 5 = 17'),
          t('27 + 3 ÷ 6 − 12 × 4 = 82', '27 + 3 ÷ 6 − 12 × 4 = 82'),
        ],
        correct: 1,
        explanation: [
          t(`4 + 2 − 19 × 17 ÷ 16 becomes 4 ÷ 2 × 19 − 17 + 16 = 38 − 17 + 16 = 37. Correct.`, `4 + 2 − 19 × 17 ÷ 16 হয়ে যায় 4 ÷ 2 × 19 − 17 + 16 = 38 − 17 + 16 = 37। সঠিক।`),
          t(`The others give 16 (not 21), 20 (not 17) and 77 (not 82).`, `বাকিগুলোতে আসে 16 (21 নয়), 20 (17 নয়) আর 77 (82 নয়)।`),
        ],
      },
      trap: t(`Change only the signs that are named. A sign that is not in the list stays as it is.`, `শুধু যে চিহ্নগুলোর নাম বলা আছে সেগুলোই বদলাবে। তালিকায় না থাকা চিহ্ন যেমন আছে তেমনই থাকবে।`),
      difficulty: 'advanced',
    },
  ],
};
