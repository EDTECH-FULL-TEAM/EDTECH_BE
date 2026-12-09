'use strict';

// Chapter lesson: Mathematical Operations. Format: see ../validate.js.
// Every worked example is re-checked with an exact BODMAS evaluator in
// test/reasoning_mathematical_operations.test.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'mathematical_operations',
  title: t('Mathematical Operations', 'গাণিতিক চিহ্ন ও প্রক্রিয়া'),
  emoji: '➗',
  intro: t(
    'What if + meant × and − meant ÷? In these puzzles the signs are changed, hidden or swapped, and you still have to find the right value. You need only two skills: replace the signs carefully, and then use BODMAS.',
    'যদি + মানে × আর − মানে ÷ হত? এই ধাঁধাগুলোতে চিহ্নগুলো বদলে, লুকিয়ে বা অদলবদল করে দেওয়া থাকে, আর তবুও সঠিক মান বের করতে হয়। দরকার শুধু দুটো দক্ষতা: সাবধানে চিহ্ন বদলানো, তারপর BODMAS মেনে কষা।',
  ),
  levels: [
    // ─────────────────────────── BASIC ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('BODMAS: which sign goes first', 'BODMAS: কোন চিহ্নের কাজ আগে'),
          body: t(
            r`When an expression has many signs, we do **not** simply go from left to right. We follow **BODMAS**:

1. **B**rackets first.
2. Then **÷ and ×**, together, from left to right.
3. Then **+ and −**, together, from left to right.

Example: $12 + 6 \times 3 - 4$. First $6 \times 3 = 18$. Then $12 + 18 - 4 = 26$.

If you went left to right you would get $18 \times 3 - 4 = 50$, which is **wrong**.`,
            r`কোনো রাশিতে অনেকগুলো চিহ্ন থাকলে আমরা শুধু বাঁ থেকে ডানে কষি **না**। আমরা **BODMAS** মানি:

1. আগে **বন্ধনী** (B)।
2. তারপর **÷ ও ×**, একসঙ্গে, বাঁ থেকে ডানে।
3. তারপর **+ ও −**, একসঙ্গে, বাঁ থেকে ডানে।

উদাহরণ: $12 + 6 \times 3 - 4$। আগে $6 \times 3 = 18$। তারপর $12 + 18 - 4 = 26$।

বাঁ থেকে ডানে কষলে আসত $18 \times 3 - 4 = 50$, যা **ভুল**।`,
          ),
        },
        {
          heading: t('Changed signs and letters for signs', 'বদলানো চিহ্ন আর অক্ষর দিয়ে চিহ্ন'),
          body: t(
            r`A question may say: **'+' means '×'**. This means: wherever you see **+** printed, you must do **×**.

Sometimes letters are used instead: **P means '+'**, **Q means '−'**. Then $8 \text{ P } 2$ simply means $8 + 2$.

**Golden rule:** first write the full new expression with the real signs, **then** use BODMAS. Never calculate while you are still replacing signs.`,
            r`প্রশ্নে বলা থাকতে পারে: **'+' মানে '×'**। এর অর্থ: যেখানে **+** ছাপা আছে, সেখানে **×** করতে হবে।

কখনও চিহ্নের বদলে অক্ষর থাকে: **P মানে '+'**, **Q মানে '−'**। তখন $8 \text{ P } 2$ মানে শুধু $8 + 2$।

**সোনার নিয়ম:** আগে আসল চিহ্ন দিয়ে পুরো নতুন রাশিটা লেখো, **তারপর** BODMAS মেনে কষো। চিহ্ন বদলানোর মাঝখানে হিসাব শুরু করবে না।`,
          ),
        },
        {
          heading: t('A new sign made by a rule', 'নিয়ম দিয়ে তৈরি নতুন চিহ্ন'),
          body: t(
            r`Sometimes the question invents a new sign, for example $a \# b = a^2 - b$.

- $a$ is the number on the **left** of the sign, $b$ the number on the **right**.
- To find $6 \# 2$: put $a = 6$, $b = 2$, so $6^2 - 2 = 36 - 2 = 34$.

Remember: $a^2$ means $a \times a$ (so $6^2 = 36$), not $2 \times a$.`,
            r`কখনও প্রশ্নে নতুন একটা চিহ্ন বানানো থাকে, যেমন $a \# b = a^2 - b$।

- $a$ হল চিহ্নের **বাঁ** দিকের সংখ্যা, $b$ **ডান** দিকের সংখ্যা।
- $6 \# 2$ বের করতে: $a = 6$, $b = 2$ বসাও, তাহলে $6^2 - 2 = 36 - 2 = 34$।

মনে রেখো: $a^2$ মানে $a \times a$ (তাই $6^2 = 36$), $2 \times a$ নয়।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Find the value of 12 + 6 × 3 − 4.', '12 + 6 × 3 − 4-এর মান নির্ণয় করো।'),
          given: t('An expression with +, × and −.', '+, × আর − চিহ্নসহ একটি রাশি।'),
          find: t('Its correct value.', 'তার সঠিক মান।'),
          method: t('BODMAS: do × before + and −.', 'BODMAS: + ও −-এর আগে × করো।'),
          steps: [
            t(r`Multiplication first: $6 \times 3 = 18$.`, r`আগে গুণ: $6 \times 3 = 18$।`),
            t(r`Then left to right: $12 + 18 - 4 = 26$.`, r`তারপর বাঁ থেকে ডানে: $12 + 18 - 4 = 26$।`),
          ],
          answer: t('26', '26'),
          why: t('× has a higher place than + and − in BODMAS, so it is done first.', 'BODMAS-এ ×-এর স্থান + ও −-এর আগে, তাই সেটাই আগে হয়।'),
        },
        {
          question: t('Find the value of 24 ÷ 4 × 2.', '24 ÷ 4 × 2-এর মান নির্ণয় করো।'),
          given: t('Only ÷ and × are in the expression.', 'রাশিতে শুধু ÷ আর × আছে।'),
          find: t('Its correct value.', 'তার সঠিক মান।'),
          method: t('÷ and × are equal partners: go from left to right.', '÷ আর × সমান গুরুত্বের: বাঁ থেকে ডানে যাও।'),
          steps: [
            t(r`Left to right: $24 \div 4 = 6$.`, r`বাঁ থেকে ডানে: $24 \div 4 = 6$।`),
            t(r`Then $6 \times 2 = 12$.`, r`তারপর $6 \times 2 = 12$।`),
          ],
          answer: t('12', '12'),
          why: t('Doing × first would give 24 ÷ 8 = 3, which is wrong; ÷ and × are taken in the order they appear.', 'আগে × করলে আসত 24 ÷ 8 = 3, যা ভুল; ÷ আর × যে ক্রমে আছে সেই ক্রমেই করতে হয়।'),
        },
        {
          question: t('Find the value of 40 ÷ 8 + 6 × 3 − 4.', '40 ÷ 8 + 6 × 3 − 4-এর মান নির্ণয় করো।'),
          given: t('An expression with all four signs.', 'চারটি চিহ্নই আছে এমন একটি রাশি।'),
          find: t('Its correct value.', 'তার সঠিক মান।'),
          method: t('Finish every ÷ and × first, then the + and −.', 'আগে সব ÷ আর × শেষ করো, তারপর + আর −।'),
          steps: [
            t(r`$40 \div 8 = 5$ and $6 \times 3 = 18$.`, r`$40 \div 8 = 5$ আর $6 \times 3 = 18$।`),
            t(r`$5 + 18 - 4 = 19$.`, r`$5 + 18 - 4 = 19$।`),
          ],
          answer: t('19', '19'),
          why: t('Working left to right would give 29; BODMAS gives 19.', 'বাঁ থেকে ডানে কষলে 29 আসত; BODMAS মানলে আসে 19।'),
        },
        {
          question: t("If '+' means '×' and '×' means '+', find the value of 6 + 4 × 5.", "যদি '+' মানে '×' এবং '×' মানে '+' হয়, তাহলে 6 + 4 × 5-এর মান কত?"),
          given: t('Two signs have swapped meanings.', 'দুটি চিহ্নের মানে অদলবদল করা।'),
          find: t('The value of the expression with the real signs.', 'আসল চিহ্ন দিয়ে রাশিটির মান।'),
          method: t('Rewrite with the real signs, then use BODMAS.', 'আসল চিহ্ন দিয়ে আবার লেখো, তারপর BODMAS।'),
          steps: [
            t(r`New expression: $6 \times 4 + 5$.`, r`নতুন রাশি: $6 \times 4 + 5$।`),
            t(r`$6 \times 4 = 24$; $24 + 5 = 29$.`, r`$6 \times 4 = 24$; $24 + 5 = 29$।`),
          ],
          answer: t('29', '29'),
          why: t('The printed + is really a × and the printed × is really a +.', 'ছাপা + আসলে ×, আর ছাপা × আসলে +।'),
        },
        {
          question: t("If '×' means '÷', '÷' means '×', '+' means '−' and '−' means '+', find 36 × 4 + 2 ÷ 3.", "যদি '×' মানে '÷', '÷' মানে '×', '+' মানে '−' এবং '−' মানে '+' হয়, তাহলে 36 × 4 + 2 ÷ 3-এর মান কত?"),
          given: t('All four signs have new meanings.', 'চারটি চিহ্নেরই নতুন মানে।'),
          find: t('The value with the real signs.', 'আসল চিহ্ন দিয়ে মান।'),
          method: t('Replace sign by sign, then BODMAS.', 'একটা একটা করে চিহ্ন বদলাও, তারপর BODMAS।'),
          steps: [
            t(r`New expression: $36 \div 4 - 2 \times 3$.`, r`নতুন রাশি: $36 \div 4 - 2 \times 3$।`),
            t(r`$36 \div 4 = 9$ and $2 \times 3 = 6$; $9 - 6 = 3$.`, r`$36 \div 4 = 9$ আর $2 \times 3 = 6$; $9 - 6 = 3$।`),
          ],
          answer: t('3', '3'),
          why: t('After the replacement the ÷ and × parts are done first, then the subtraction.', 'বদলের পরে আগে ÷ আর ×-এর অংশ, তারপর বিয়োগ।'),
        },
        {
          question: t("If '+' means '×', '−' means '÷', '×' means '−' and '÷' means '+', find 18 − 3 + 4 ÷ 6 × 2.", "যদি '+' মানে '×', '−' মানে '÷', '×' মানে '−' এবং '÷' মানে '+' হয়, তাহলে 18 − 3 + 4 ÷ 6 × 2-এর মান কত?"),
          given: t('A code for all four signs and a five-number expression.', 'চারটি চিহ্নের সংকেত আর পাঁচটি সংখ্যার একটি রাশি।'),
          find: t('The value with the real signs.', 'আসল চিহ্ন দিয়ে মান।'),
          method: t('Make a code box (+ → ×, − → ÷, × → −, ÷ → +), rewrite, then BODMAS.', 'সংকেতের ঘর বানাও (+ → ×, − → ÷, × → −, ÷ → +), নতুন করে লেখো, তারপর BODMAS।'),
          steps: [
            t(r`New expression: $18 \div 3 \times 4 + 6 - 2$.`, r`নতুন রাশি: $18 \div 3 \times 4 + 6 - 2$।`),
            t(r`$18 \div 3 \times 4 = 6 \times 4 = 24$; then $24 + 6 - 2 = 28$.`, r`$18 \div 3 \times 4 = 6 \times 4 = 24$; তারপর $24 + 6 - 2 = 28$।`),
          ],
          answer: t('28', '28'),
          why: t('Each printed sign was replaced from the code box, and the new expression was solved by BODMAS.', 'প্রতিটি ছাপা চিহ্ন সংকেতের ঘর দেখে বদলানো হয়েছে, আর নতুন রাশিটা BODMAS মেনে কষা হয়েছে।'),
        },
        {
          question: t("If P means '+', Q means '−', R means '×' and S means '÷', find 24 S 4 R 3 P 7 Q 5.", "যদি P মানে '+', Q মানে '−', R মানে '×' এবং S মানে '÷' হয়, তাহলে 24 S 4 R 3 P 7 Q 5-এর মান কত?"),
          given: t('Letters stand for the four signs.', 'চারটি চিহ্নের জায়গায় অক্ষর।'),
          find: t('The value of the expression.', 'রাশিটির মান।'),
          method: t('Put the sign for each letter, then BODMAS.', 'প্রতিটি অক্ষরের জায়গায় চিহ্ন বসাও, তারপর BODMAS।'),
          steps: [
            t(r`New expression: $24 \div 4 \times 3 + 7 - 5$.`, r`নতুন রাশি: $24 \div 4 \times 3 + 7 - 5$।`),
            t(r`$24 \div 4 \times 3 = 18$; $18 + 7 - 5 = 20$.`, r`$24 \div 4 \times 3 = 18$; $18 + 7 - 5 = 20$।`),
          ],
          answer: t('20', '20'),
          why: t('S is ÷ and R is ×, so that part is worked first; P and Q (+ and −) come last.', 'S হল ÷ আর R হল ×, তাই ওই অংশ আগে; P আর Q (+ আর −) শেষে।'),
        },
        {
          question: t("If A means '×', B means '÷', C means '+' and D means '−', find 36 B 4 C 5 A 3 D 8.", "যদি A মানে '×', B মানে '÷', C মানে '+' এবং D মানে '−' হয়, তাহলে 36 B 4 C 5 A 3 D 8-এর মান কত?"),
          given: t('A letter code for the signs.', 'চিহ্নগুলোর অক্ষর-সংকেত।'),
          find: t('The value of the expression.', 'রাশিটির মান।'),
          method: t('Replace letters by signs, then BODMAS.', 'অক্ষরের জায়গায় চিহ্ন বসাও, তারপর BODMAS।'),
          steps: [
            t(r`New expression: $36 \div 4 + 5 \times 3 - 8$.`, r`নতুন রাশি: $36 \div 4 + 5 \times 3 - 8$।`),
            t(r`$36 \div 4 = 9$, $5 \times 3 = 15$; $9 + 15 - 8 = 16$.`, r`$36 \div 4 = 9$, $5 \times 3 = 15$; $9 + 15 - 8 = 16$।`),
          ],
          answer: t('16', '16'),
          why: t('Working left to right would give 34; with BODMAS the answer is 16.', 'বাঁ থেকে ডানে কষলে 34 আসত; BODMAS মেনে উত্তর 16।'),
        },
        {
          question: t('If a # b = a² − b, find 6 # 2.', 'যদি a # b = a² − b হয়, তাহলে 6 # 2-এর মান কত?'),
          given: t('A rule for the new sign #.', 'নতুন চিহ্ন #-এর নিয়ম।'),
          find: t('The value of 6 # 2.', '6 # 2-এর মান।'),
          method: t('a = left number, b = right number; substitute in the rule.', 'a = বাঁ দিকের সংখ্যা, b = ডান দিকের সংখ্যা; নিয়মে বসাও।'),
          steps: [
            t(r`$a = 6$, $b = 2$.`, r`$a = 6$, $b = 2$।`),
            t(r`$6^2 - 2 = 36 - 2 = 34$.`, r`$6^2 - 2 = 36 - 2 = 34$।`),
          ],
          answer: t('34', '34'),
          why: t('a² is 6 × 6 = 36 (not 2 × 6), and then b = 2 is subtracted.', 'a² হল 6 × 6 = 36 (2 × 6 নয়), তারপর b = 2 বিয়োগ।'),
        },
        {
          question: t('If a @ b = 2a + 3b, find 5 @ 4.', 'যদি a @ b = 2a + 3b হয়, তাহলে 5 @ 4-এর মান কত?'),
          given: t('A rule for the new sign @.', 'নতুন চিহ্ন @-এর নিয়ম।'),
          find: t('The value of 5 @ 4.', '5 @ 4-এর মান।'),
          method: t('Substitute a = 5 and b = 4.', 'a = 5 আর b = 4 বসাও।'),
          steps: [
            t(r`$2 \times 5 + 3 \times 4$.`, r`$2 \times 5 + 3 \times 4$।`),
            t(r`$10 + 12 = 22$.`, r`$10 + 12 = 22$।`),
          ],
          answer: t('22', '22'),
          why: t('The 2 goes with a (= 5) and the 3 with b (= 4); 4 @ 5 would be 23, a different value.', '2 যায় a (= 5)-এর সঙ্গে আর 3 যায় b (= 4)-এর সঙ্গে; 4 @ 5 হলে আসত 23, অন্য মান।'),
        },
        {
          question: t('If a ★ b = a × b − (a + b), find 7 ★ 3.', 'যদি a ★ b = a × b − (a + b) হয়, তাহলে 7 ★ 3-এর মান কত?'),
          given: t('A rule with a bracket.', 'বন্ধনীসহ একটি নিয়ম।'),
          find: t('The value of 7 ★ 3.', '7 ★ 3-এর মান।'),
          method: t('Substitute, then do the bracket and the × before the −.', 'বসাও, তারপর − করার আগে বন্ধনী আর × করো।'),
          steps: [
            t(r`$7 \times 3 - (7 + 3) = 21 - 10$.`, r`$7 \times 3 - (7 + 3) = 21 - 10$।`),
            t(r`$21 - 10 = 11$.`, r`$21 - 10 = 11$।`),
          ],
          answer: t('11', '11'),
          why: t('The whole bracket (7 + 3) is subtracted, not just 7.', 'পুরো বন্ধনী (7 + 3) বিয়োগ হয়, শুধু 7 নয়।'),
        },
      ],
    },
    // ─────────────────────────── INTERMEDIATE ───────────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Brackets with a new sign', 'নতুন চিহ্নের সঙ্গে বন্ধনী'),
          body: t(
            r`In $(3 \# 2) \# 4$ the bracket is solved first. Its value becomes the **new $a$** for the outer sign.

Write the bracket value down before you go on. Mixing up the order, like $3 \# (2 \# 4)$, gives a different answer.`,
            r`$(3 \# 2) \# 4$-এ আগে বন্ধনীর কাজ হয়। তার মানটাই বাইরের চিহ্নের **নতুন $a$** হয়।

এগোনোর আগে বন্ধনীর মানটা লিখে রাখো। ক্রম গুলিয়ে $3 \# (2 \# 4)$ করলে অন্য উত্তর আসে।`,
          ),
        },
        {
          heading: t('Missing signs (replace the * marks)', 'হারানো চিহ্ন (* চিহ্নের জায়গায়)'),
          body: t(
            r`A question like $9 * 3 * 2 * 5 = 8$ asks which signs, **in order**, go in place of the * marks.

- Take one option, put its signs in from left to right.
- Solve with BODMAS and compare with the right side.
- If a division does not come out whole, drop that option at once.`,
            r`$9 * 3 * 2 * 5 = 8$-এর মতো প্রশ্নে জানতে চাওয়া হয় **ক্রম অনুযায়ী** কোন চিহ্নগুলো * চিহ্নের জায়গায় বসবে।

- একটা বিকল্প নাও, তার চিহ্নগুলো বাঁ থেকে ডানে বসাও।
- BODMAS মেনে কষে ডান দিকের সঙ্গে মেলাও।
- কোনো ভাগ পূর্ণ সংখ্যায় না মিললে সেই বিকল্প সঙ্গে সঙ্গে বাদ দাও।`,
          ),
        },
        {
          heading: t('Interchanging two signs', 'দুটি চিহ্ন পরস্পর বদল'),
          body: t(
            r`"Interchange + and ÷" means: **every** + becomes ÷ **and** every ÷ becomes +. Both changes happen together.

For "which two signs should be interchanged", try each option on the equation and see which one makes the left side equal to the right side.`,
            r`"+ ও ÷ পরস্পর বদল" মানে: **প্রতিটি** + হবে ÷ **এবং** প্রতিটি ÷ হবে +। দুটো বদল একসঙ্গে হয়।

"কোন দুটি চিহ্ন বদলাতে হবে" প্রশ্নে প্রতিটি বিকল্প সমীকরণে বসিয়ে দেখো, কোনটায় বাঁ দিক ডান দিকের সমান হয়।`,
          ),
        },
      ],
      examples: [
        {
          question: t('If a # b = a² − b, find (3 # 2) # 4.', 'যদি a # b = a² − b হয়, তাহলে (3 # 2) # 4-এর মান কত?'),
          steps: [
            t(r`Bracket: $3 \# 2 = 3^2 - 2 = 9 - 2 = 7$.`, r`বন্ধনী: $3 \# 2 = 3^2 - 2 = 9 - 2 = 7$।`),
            t(r`Then $7 \# 4 = 7^2 - 4 = 49 - 4 = 45$.`, r`তারপর $7 \# 4 = 7^2 - 4 = 49 - 4 = 45$।`),
          ],
          answer: t('45', '45'),
        },
        {
          question: t("If '+' means '−', '−' means '×', '×' means '÷' and '÷' means '+', find 40 × 8 ÷ 6 − 3 + 4.", "যদি '+' মানে '−', '−' মানে '×', '×' মানে '÷' এবং '÷' মানে '+' হয়, তাহলে 40 × 8 ÷ 6 − 3 + 4-এর মান কত?"),
          steps: [
            t(r`New expression: $40 \div 8 + 6 \times 3 - 4$.`, r`নতুন রাশি: $40 \div 8 + 6 \times 3 - 4$।`),
            t(r`$5 + 18 - 4 = 19$.`, r`$5 + 18 - 4 = 19$।`),
          ],
          answer: t('19', '19'),
        },
        {
          question: t('Which signs, in order, replace the * signs to balance 9 * 3 * 2 * 5 = 8?', 'কোন চিহ্নগুলো ক্রম অনুযায়ী * চিহ্নের জায়গায় বসালে 9 * 3 * 2 * 5 = 8 মিলবে?'),
          steps: [
            t(r`Try $-, \times, +$: $9 - 3 \times 2 + 5$.`, r`$-, \times, +$ বসাও: $9 - 3 \times 2 + 5$।`),
            t(r`$3 \times 2 = 6$; $9 - 6 + 5 = 8$. It balances.`, r`$3 \times 2 = 6$; $9 - 6 + 5 = 8$। মিলে গেছে।`),
          ],
          answer: t('−, ×, +', '−, ×, +'),
        },
        {
          question: t('Which signs, in order, replace the * signs to balance 16 * 4 * 3 * 7 = 19?', 'কোন চিহ্নগুলো ক্রম অনুযায়ী * চিহ্নের জায়গায় বসালে 16 * 4 * 3 * 7 = 19 মিলবে?'),
          steps: [
            t(r`Try $\div, \times, +$: $16 \div 4 \times 3 + 7$.`, r`$\div, \times, +$ বসাও: $16 \div 4 \times 3 + 7$।`),
            t(r`$16 \div 4 = 4$, $4 \times 3 = 12$, $12 + 7 = 19$. It balances.`, r`$16 \div 4 = 4$, $4 \times 3 = 12$, $12 + 7 = 19$। মিলে গেছে।`),
          ],
          answer: t('÷, ×, +', '÷, ×, +'),
        },
        {
          question: t('Which two signs should be interchanged to make the equation correct? 18 ÷ 48 + 8 − 12 = 12', 'কোন দুটি চিহ্ন পরস্পর বদল করলে সমীকরণটি সঠিক হবে? 18 ÷ 48 + 8 − 12 = 12'),
          steps: [
            t(r`Interchange $+$ and $\div$: $18 + 48 \div 8 - 12$.`, r`$+$ ও $\div$ বদল করো: $18 + 48 \div 8 - 12$।`),
            t(r`$48 \div 8 = 6$; $18 + 6 - 12 = 12$. Correct.`, r`$48 \div 8 = 6$; $18 + 6 - 12 = 12$। সঠিক।`),
          ],
          answer: t('+ and ÷', '+ ও ÷'),
        },
      ],
    },
    // ─────────────────────────── ADVANCED ───────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Two new signs in one question', 'এক প্রশ্নে দুটি নতুন চিহ্ন'),
          body: t(
            r`When two signs are defined, say $a \# b$ and $a @ b$, mark each one with its own rule. In $(4 \# 6) @ 3$ the bracket uses the **#** rule and the outer step uses the **@** rule.

Most mistakes here come from using the wrong rule in the second step.`,
            r`দুটি চিহ্ন সংজ্ঞায়িত থাকলে, যেমন $a \# b$ আর $a @ b$, প্রতিটির পাশে তার নিজের নিয়ম লিখে রাখো। $(4 \# 6) @ 3$-এ বন্ধনীতে **#**-এর নিয়ম, আর বাইরের ধাপে **@**-এর নিয়ম।

এখানে বেশিরভাগ ভুল হয় দ্বিতীয় ধাপে ভুল নিয়ম লাগানো থেকে।`,
          ),
        },
        {
          heading: t('Interchanging two numbers', 'দুটি সংখ্যা পরস্পর বদল'),
          body: t(
            r`Here the signs stay; two **numbers** change places. Check each option:

- Swap the two numbers in the equation.
- Look at the ÷ first: if it does not divide exactly, drop the option.
- Otherwise solve with BODMAS and compare.`,
            r`এখানে চিহ্ন একই থাকে; দুটি **সংখ্যা** জায়গা বদল করে। প্রতিটি বিকল্প যাচাই করো:

- সমীকরণে সংখ্যা দুটির জায়গা বদলাও।
- আগে ÷ দেখো: ভাগ না মিললে বিকল্পটা বাদ।
- নইলে BODMAS মেনে কষে মেলাও।`,
          ),
        },
        {
          heading: t('Which equation is correct after interchanging?', 'বদলের পরে কোন সমীকরণটি সঠিক?'),
          body: t(
            r`The question names one or two pairs of signs, for example "+ and × are interchanged and − and ÷ are interchanged". The four options are whole equations.

Write the swaps above the options ($+ \leftrightarrow \times$, $- \leftrightarrow \div$). In each option change **only** those signs, solve the left side and compare. Exactly one option will balance.`,
            r`প্রশ্নে এক বা দুই জোড়া চিহ্নের কথা বলা থাকে, যেমন "+ ও × পরস্পর বদল করা হয় এবং − ও ÷ পরস্পর বদল করা হয়"। চারটি বিকল্পই পুরো সমীকরণ।

বিকল্পগুলোর ওপরে বদলগুলো লিখে নাও ($+ \leftrightarrow \times$, $- \leftrightarrow \div$)। প্রতিটি বিকল্পে **শুধু** সেই চিহ্নগুলো বদলাও, বাঁ দিক কষে মেলাও। ঠিক একটা বিকল্পই মিলবে।`,
          ),
        },
      ],
      examples: [
        {
          question: t('If a # b = a² − b and a @ b = 2a + 3b, find (4 # 6) @ 3.', 'যদি a # b = a² − b এবং a @ b = 2a + 3b হয়, তাহলে (4 # 6) @ 3-এর মান কত?'),
          steps: [
            t(r`Bracket with #: $4 \# 6 = 4^2 - 6 = 16 - 6 = 10$.`, r`বন্ধনীতে #-এর নিয়ম: $4 \# 6 = 4^2 - 6 = 16 - 6 = 10$।`),
            t(r`Then @: $10 @ 3 = 2 \times 10 + 3 \times 3 = 20 + 9 = 29$.`, r`তারপর @-এর নিয়ম: $10 @ 3 = 2 \times 10 + 3 \times 3 = 20 + 9 = 29$।`),
          ],
          answer: t('29', '29'),
        },
        {
          question: t('Which two signs should be interchanged to make the equation correct? 36 × 9 − 2 + 5 ÷ 16 = 82', 'কোন দুটি চিহ্ন পরস্পর বদল করলে সমীকরণটি সঠিক হবে? 36 × 9 − 2 + 5 ÷ 16 = 82'),
          steps: [
            t(r`Interchange $\times$ and $\div$: $36 \div 9 - 2 + 5 \times 16$.`, r`$\times$ ও $\div$ বদল করো: $36 \div 9 - 2 + 5 \times 16$।`),
            t(r`$36 \div 9 = 4$, $5 \times 16 = 80$; $4 - 2 + 80 = 82$. Correct.`, r`$36 \div 9 = 4$, $5 \times 16 = 80$; $4 - 2 + 80 = 82$। সঠিক।`),
          ],
          answer: t('× and ÷', '× ও ÷'),
        },
        {
          question: t('Which two numbers should be interchanged to make the equation correct? 20 ÷ 5 × 14 + 10 − 7 = 41', 'কোন দুটি সংখ্যা পরস্পর বদল করলে সমীকরণটি সঠিক হবে? 20 ÷ 5 × 14 + 10 − 7 = 41'),
          steps: [
            t(r`Interchange $20$ and $10$: $10 \div 5 \times 14 + 20 - 7$.`, r`$20$ ও $10$ বদল করো: $10 \div 5 \times 14 + 20 - 7$।`),
            t(r`$10 \div 5 \times 14 = 2 \times 14 = 28$; $28 + 20 - 7 = 41$. Correct.`, r`$10 \div 5 \times 14 = 2 \times 14 = 28$; $28 + 20 - 7 = 41$। সঠিক।`),
          ],
          answer: t('20 and 10', '20 ও 10'),
        },
        {
          question: t(
            "If '+' and '×' are interchanged and '−' and '÷' are interchanged, which equation becomes correct? (a) 17 × 48 − 8 + 3 ÷ 15 = 18 (b) 49 − 7 × 4 + 4 ÷ 13 = 10 (c) 7 + 8 ÷ 24 − 4 × 17 = 72 (d) 6 × 63 − 9 + 9 ÷ 10 = 57",
            "যদি '+' ও '×' পরস্পর বদল করা হয় এবং '−' ও '÷' পরস্পর বদল করা হয়, তাহলে কোন সমীকরণটি সঠিক হবে? (a) 17 × 48 − 8 + 3 ÷ 15 = 18 (b) 49 − 7 × 4 + 4 ÷ 13 = 10 (c) 7 + 8 ÷ 24 − 4 × 17 = 72 (d) 6 × 63 − 9 + 9 ÷ 10 = 57",
          ),
          steps: [
            t(r`(a) $17 + 48 \div 8 \times 3 - 15 = 17 + 18 - 15 = 20$, not $18$.`, r`(a) $17 + 48 \div 8 \times 3 - 15 = 17 + 18 - 15 = 20$, $18$ নয়।`),
            t(r`(b) $49 \div 7 + 4 \times 4 - 13 = 7 + 16 - 13 = 10$. Correct.`, r`(b) $49 \div 7 + 4 \times 4 - 13 = 7 + 16 - 13 = 10$। সঠিক।`),
            t(r`(c) gives $56 - 6 + 17 = 67$ and (d) gives $6 + 63 - 10 = 59$; neither balances.`, r`(c)-তে আসে $56 - 6 + 17 = 67$ আর (d)-তে $6 + 63 - 10 = 59$; কোনোটাই মেলে না।`),
          ],
          answer: t('(b) 49 − 7 × 4 + 4 ÷ 13 = 10', '(b) 49 − 7 × 4 + 4 ÷ 13 = 10'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('How to solve any mathematical operations question', 'যেকোনো গাণিতিক চিহ্নের প্রশ্ন কীভাবে করবে'),
    sections: [
      {
        heading: t('1. Spot the type', '1. ধরনটা চেনো'),
        body: t(
          'Sign code ("+ means ×"), letter code ("P means +"), a new rule ("a # b = ..."), * marks to fill, or "which two signs / numbers should be interchanged". Each type has its own first step.',
          'চিহ্নের সংকেত ("+ মানে ×"), অক্ষরের সংকেত ("P মানে +"), নতুন নিয়ম ("a # b = ..."), * চিহ্ন পূরণ, নাকি "কোন দুটি চিহ্ন / সংখ্যা বদলাতে হবে"। প্রতিটি ধরনের প্রথম ধাপ আলাদা।',
        ),
      },
      {
        heading: t('2. Make a code box', '2. সংকেতের ঘর বানাও'),
        body: t(
          'Copy the code in a small box (+ → ×, − → ÷ ...). Read it as "printed sign → sign to use". This avoids reading the code backwards.',
          'সংকেতটা একটা ছোটো ঘরে লিখে নাও (+ → ×, − → ÷ ...)। পড়ো এভাবে: "ছাপা চিহ্ন → যে চিহ্ন ব্যবহার হবে"। এতে উল্টো পড়ার ভুল হয় না।',
        ),
      },
      {
        heading: t('3. Rewrite, then calculate', '3. আগে নতুন করে লেখো, তারপর হিসাব'),
        body: t(
          'Write the complete new expression with the real signs. Only then start calculating.',
          'আসল চিহ্ন দিয়ে পুরো নতুন রাশিটা লেখো। তারপরই হিসাব শুরু করো।',
        ),
      },
      {
        heading: t('4. Always BODMAS', '4. সবসময় BODMAS'),
        body: t(
          'Brackets, then ÷ and × from left to right, then + and − from left to right. Working straight from left to right is the most common wrong option.',
          'বন্ধনী, তারপর বাঁ থেকে ডানে ÷ ও ×, তারপর বাঁ থেকে ডানে + ও −। সোজা বাঁ থেকে ডানে কষা উত্তরটাই সবচেয়ে চেনা ভুল বিকল্প।',
        ),
      },
      {
        heading: t('5. For "which one works" questions, test and drop', '5. "কোনটা মেলে" প্রশ্নে যাচাই করে বাদ দাও'),
        body: t(
          'Put each option into the equation. Drop any option where a division leaves a fraction. Of the rest, the one whose left side equals the right side is the answer.',
          'প্রতিটি বিকল্প সমীকরণে বসাও। যেখানে ভাগ করলে ভগ্নাংশ আসে, সেটা বাদ। বাকিগুলোর মধ্যে যেটায় বাঁ দিক ডান দিকের সমান, সেটাই উত্তর।',
        ),
      },
      {
        heading: t('6. Check once', '6. একবার মিলিয়ে নাও'),
        body: t(
          'Before marking, put your answer back: is every sign replaced, is a the left number, does the equation really balance?',
          'উত্তর দেওয়ার আগে একবার মিলিয়ে নাও: সব চিহ্ন বদলানো হয়েছে তো, a বাঁ দিকের সংখ্যা তো, সমীকরণ সত্যিই মিলছে তো?',
        ),
      },
    ],
  },
  practice: {
    question: t("If '+' means '÷', '÷' means '−', '−' means '×' and '×' means '+', find 56 + 7 × 4 − 3 ÷ 9.", "যদি '+' মানে '÷', '÷' মানে '−', '−' মানে '×' এবং '×' মানে '+' হয়, তাহলে 56 + 7 × 4 − 3 ÷ 9-এর মান কত?"),
    steps: [
      t(r`New expression: $56 \div 7 + 4 \times 3 - 9$.`, r`নতুন রাশি: $56 \div 7 + 4 \times 3 - 9$।`),
      t(r`$56 \div 7 = 8$, $4 \times 3 = 12$; $8 + 12 - 9 = 11$.`, r`$56 \div 7 = 8$, $4 \times 3 = 12$; $8 + 12 - 9 = 11$।`),
    ],
    answer: t('11', '11'),
  },
  rules: [
    {
      label: t('BODMAS order', 'BODMAS-এর ক্রম'),
      latex: r`\text{Brackets} \;\to\; \div,\ \times \;\to\; +,\ -`,
      explain: t('÷ and × are done together from left to right, then + and − together from left to right.', '÷ আর × একসঙ্গে বাঁ থেকে ডানে, তারপর + আর − একসঙ্গে বাঁ থেকে ডানে।'),
    },
    {
      label: t('Sign code', 'চিহ্নের সংকেত'),
      explain: t("'+' means '×': wherever + is printed, do ×. Rewrite the whole expression first, then solve.", "'+' মানে '×': যেখানে + ছাপা আছে, সেখানে × করো। আগে পুরো রাশি নতুন করে লেখো, তারপর কষো।"),
    },
    {
      label: t('Defined operation', 'নিয়মে তৈরি প্রক্রিয়া'),
      latex: r`a \# b = a^2 - b \;\Rightarrow\; 6 \# 2 = 36 - 2 = 34`,
      explain: t('a is the number on the left of the sign, b the number on the right. A bracket is solved first and becomes the new a.', 'a চিহ্নের বাঁ দিকের সংখ্যা, b ডান দিকের। বন্ধনী আগে কষা হয় আর তার মান নতুন a হয়।'),
    },
    {
      label: t('Interchanging', 'পরস্পর বদল'),
      explain: t('Interchanging + and × changes every + into × and every × into + at the same time. Signs that are not named stay the same.', '+ ও × বদল মানে একসঙ্গে প্রতিটি + হয় × আর প্রতিটি × হয় +। যে চিহ্নের নাম নেই, সেটা একই থাকে।'),
    },
  ],
  tips: [
    t('Never work straight from left to right; ÷ and × always come before + and −.', 'কখনও সোজা বাঁ থেকে ডানে কষবে না; + ও −-এর আগে সবসময় ÷ ও ×।'),
    t("Do not read the code backwards: '+' means '×' puts × in place of the printed +.", "সংকেত উল্টো পড়বে না: '+' মানে '×' বললে ছাপা +-এর জায়গায় × বসে।"),
    t('In a # b, a is always the left number; 5 @ 4 and 4 @ 5 are usually different.', 'a # b-তে a সবসময় বাঁ দিকের সংখ্যা; 5 @ 4 আর 4 @ 5 সাধারণত আলাদা।'),
    t('a² means a × a, not 2 × a.', 'a² মানে a × a, 2 × a নয়।'),
    t('In missing-sign and interchange questions, drop options where a division does not come out whole.', 'হারানো চিহ্ন আর বদলের প্রশ্নে যেখানে ভাগ পূর্ণ সংখ্যায় মেলে না, সেই বিকল্প বাদ দাও।'),
  ],
};
