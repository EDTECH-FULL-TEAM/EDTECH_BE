'use strict';

// Chapter lesson: Classification (odd one out). Format: see ../validate.js.
// Every list used below was re-checked by script: exactly one item is odd, and it is the stated answer.
const r = String.raw;
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'classification',
  title: t('Classification (Odd One Out)', 'শ্রেণিবিভাগ (বেমানান খোঁজা)'),
  emoji: '🧩',
  intro: t(
    'In a basket of mangoes, apples and guavas, a potato is easy to spot: it is not a fruit. Classification questions work the same way. Four things are given, three belong together, and you pick the one that does not.',
    'আম, আপেল আর পেয়ারার ঝুড়িতে একটা আলু থাকলে সহজেই চোখে পড়ে: ওটা ফল নয়। শ্রেণিবিভাগের প্রশ্নও ঠিক এমন। চারটি জিনিস দেওয়া থাকে, তিনটি এক দলের, আর যেটি দলের বাইরে সেটি বেছে নিতে হয়।',
  ),
  levels: [
    // ─────────────────────────── BASIC ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('What "odd one out" means', '"বেমানান" মানে কী'),
          body: t(
            r`The question says *"Find the odd one out"* or *"Three are alike, one is different"*.

- Find a property that **three** items have and **one** item does not. We call this a **3 + 1 split**.
- The single item is the answer.
- The items may be **numbers**, **letters** or **words**.`,
            r`প্রশ্নে লেখা থাকে *"বেমানানটি খুঁজে বের করো"* বা *"তিনটি একরকম, একটি আলাদা"*।

- এমন একটি ধর্ম খোঁজো যা **তিনটির** আছে আর **একটির** নেই। একে বলি **3 + 1 ভাগ**।
- যেটি একা পড়ে, সেটিই উত্তর।
- জিনিসগুলি হতে পারে **সংখ্যা**, **বর্ণ** বা **শব্দ**।`,
          ),
        },
        {
          heading: t('Numbers: the five quick checks', 'সংখ্যা: পাঁচটি দ্রুত পরীক্ষা'),
          body: t(
            r`Check in this order and stop when you get a 3 + 1 split:

1. **Even or odd?** Even numbers end in 0, 2, 4, 6, 8.
2. **Multiple of 5 or 10?** It ends in 5 or 0.
3. **Prime?** A prime has only two factors, 1 and itself (17, 23, 29). $35 = 5 \times 7$ is not prime.
4. **Perfect square?** $16 = 4^2$, $49 = 7^2$, $144 = 12^2$.
5. **Perfect cube?** $8 = 2^3$, $27 = 3^3$, $64 = 4^3$, $125 = 5^3$.`,
            r`এই ক্রমে দেখো, আর 3 + 1 ভাগ পেলেই থামো:

1. **জোড় না বিজোড়?** জোড় সংখ্যার শেষে 0, 2, 4, 6, 8 থাকে।
2. **5 বা 10-এর গুণিতক?** শেষে 5 বা 0 থাকে।
3. **মৌলিক?** মৌলিক সংখ্যার উৎপাদক কেবল দুটি, 1 আর সংখ্যাটি নিজে (17, 23, 29)। $35 = 5 \times 7$ মৌলিক নয়।
4. **পূর্ণবর্গ?** $16 = 4^2$, $49 = 7^2$, $144 = 12^2$।
5. **পূর্ণঘন?** $8 = 2^3$, $27 = 3^3$, $64 = 4^3$, $125 = 5^3$।`,
          ),
        },
        {
          heading: t('Letters and words', 'বর্ণ আর শব্দ'),
          body: t(
            r`**Letters.** Give every letter its place in the alphabet: A = 1, B = 2 ... Z = 26. Remember **EJOTY**: E = 5, J = 10, O = 15, T = 20, Y = 25. Then look at the jumps inside each group: in **BDF** the jumps are +2, +2.

The vowels are **A, E, I, O, U**; all other letters are consonants.

**Words.** Give the three a group name in two or three words: "fruits", "birds", "units of length". The word that does not fit the name is the answer.`,
            r`**বর্ণ।** প্রতিটি বর্ণকে বর্ণমালায় তার ক্রমিক স্থান দাও: A = 1, B = 2 ... Z = 26। মনে রাখো **EJOTY**: E = 5, J = 10, O = 15, T = 20, Y = 25। তারপর প্রতিটি গুচ্ছের ভেতরের লাফ দেখো: **BDF**-এ লাফ +2, +2।

স্বরবর্ণ হল **A, E, I, O, U**; বাকি সব ব্যঞ্জনবর্ণ।

**শব্দ।** তিনটিকে দু-তিন শব্দে একটি দলের নাম দাও: "ফল", "পাখি", "দৈর্ঘ্যের একক"। যে শব্দটি সেই নামে খাপ খায় না, সেটিই উত্তর।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Find the odd one out: 12, 26, 48, 35', 'বেমানানটি খুঁজে বের করো: 12, 26, 48, 35'),
          given: t('Four two-digit numbers: 12, 26, 48, 35.', 'চারটি দুই অঙ্কের সংখ্যা: 12, 26, 48, 35।'),
          find: t('The number that does not share the common property.', 'যে সংখ্যাটির সাধারণ মিলটি নেই।'),
          method: t('Check even / odd first: look at the last digit.', 'প্রথমে জোড় / বিজোড় দেখো: শেষ অঙ্কটি দেখো।'),
          steps: [
            t('12, 26 and 48 end in 2, 6 and 8, so they are even.', '12, 26 ও 48-এর শেষে 2, 6 ও 8, তাই এরা জোড়।'),
            t('35 ends in 5, so it is odd.', '35-এর শেষে 5, তাই এটি বিজোড়।'),
          ],
          answer: t('35', 'উত্তর: 35'),
          why: t('Three numbers are even and only 35 is odd: a clean 3 + 1 split.', 'তিনটি সংখ্যা জোড় আর কেবল 35 বিজোড়: পরিষ্কার 3 + 1 ভাগ।'),
        },
        {
          question: t('Find the odd one out: 23, 41, 67, 54', 'বেমানানটি খুঁজে বের করো: 23, 41, 67, 54'),
          given: t('Four numbers: 23, 41, 67, 54.', 'চারটি সংখ্যা: 23, 41, 67, 54।'),
          find: t('The number that is different from the other three.', 'যে সংখ্যাটি বাকি তিনটির থেকে আলাদা।'),
          method: t('Look at the last digit to sort even and odd.', 'শেষ অঙ্ক দেখে জোড় আর বিজোড় আলাদা করো।'),
          steps: [
            t('23, 41 and 67 end in 3, 1 and 7: odd numbers.', '23, 41 ও 67-এর শেষে 3, 1 ও 7: বিজোড় সংখ্যা।'),
            t('54 ends in 4: it is even.', '54-এর শেষে 4: এটি জোড়।'),
          ],
          answer: t('54', 'উত্তর: 54'),
          why: t('54 is the only even number. (23, 41 and 67 are also prime, and 54 is not, so both checks agree.)', 'কেবল 54 জোড়। (23, 41 ও 67 মৌলিকও বটে, 54 নয়, তাই দুটি পরীক্ষাই একই উত্তর দেয়।)'),
        },
        {
          question: t('Find the odd one out: 20, 50, 70, 84', 'বেমানানটি খুঁজে বের করো: 20, 50, 70, 84'),
          given: t('Four even numbers: 20, 50, 70, 84.', 'চারটি জোড় সংখ্যা: 20, 50, 70, 84।'),
          find: t('The number that breaks the pattern.', 'যে সংখ্যাটি নিয়ম ভাঙে।'),
          method: t('All four are even, so move to the next check: does it end in 0?', 'চারটিই জোড়, তাই পরের পরীক্ষায় যাও: শেষে 0 আছে কি?'),
          steps: [
            t('20, 50 and 70 end in 0: they are multiples of 10.', '20, 50 ও 70-এর শেষে 0: এরা 10-এর গুণিতক।'),
            t('84 ends in 4: 84 = 10 × 8 + 4, not a multiple of 10.', '84-এর শেষে 4: 84 = 10 × 8 + 4, 10-এর গুণিতক নয়।'),
          ],
          answer: t('84', 'উত্তর: 84'),
          why: t('When even/odd gives no split, the next simple property (multiple of 10) does.', 'জোড়/বিজোড়ে ভাগ না হলে পরের সহজ ধর্মটি (10-এর গুণিতক) ভাগ করে দেয়।'),
        },
        {
          question: t('Find the odd one out: 17, 23, 35, 29', 'বেমানানটি খুঁজে বের করো: 17, 23, 35, 29'),
          given: t('Four odd numbers: 17, 23, 35, 29.', 'চারটি বিজোড় সংখ্যা: 17, 23, 35, 29।'),
          find: t('The number that is not like the others.', 'যে সংখ্যাটি অন্যগুলির মতো নয়।'),
          method: t('All are odd, so test for prime: try dividing by 3, 5 and 7.', 'সবই বিজোড়, তাই মৌলিক কি না দেখো: 3, 5 ও 7 দিয়ে ভাগ করে দেখো।'),
          steps: [
            t('17, 23 and 29 cannot be divided by 2, 3 or 5: they are prime.', '17, 23 ও 29 কোনোটিই 2, 3 বা 5 দিয়ে বিভাজ্য নয়: এরা মৌলিক।'),
            t('35 = 5 × 7, so 35 is not prime.', '35 = 5 × 7, তাই 35 মৌলিক নয়।'),
          ],
          answer: t('35', 'উত্তর: 35'),
          why: t('Three are prime and 35 is composite; even/odd could not separate them.', 'তিনটি মৌলিক আর 35 যৌগিক; জোড়/বিজোড় দিয়ে এদের আলাদা করা যেত না।'),
        },
        {
          question: t('Find the odd one out: 36, 144, 400, 50', 'বেমানানটি খুঁজে বের করো: 36, 144, 400, 50'),
          given: t('Four even numbers: 36, 144, 400, 50.', 'চারটি জোড় সংখ্যা: 36, 144, 400, 50।'),
          find: t('The number without the shared property.', 'যে সংখ্যাটির মিলটি নেই।'),
          method: t('Check whether each number is a perfect square.', 'প্রতিটি সংখ্যা পূর্ণবর্গ কি না দেখো।'),
          steps: [
            t(r`$36 = 6^2$, $144 = 12^2$, $400 = 20^2$: perfect squares.`, r`$36 = 6^2$, $144 = 12^2$, $400 = 20^2$: পূর্ণবর্গ।`),
            t(r`50 lies between $7^2 = 49$ and $8^2 = 64$, so it is not a perfect square.`, r`50 সংখ্যাটি $7^2 = 49$ আর $8^2 = 64$-এর মাঝে, তাই এটি পূর্ণবর্গ নয়।`),
          ],
          answer: t('50', 'উত্তর: 50'),
          why: t('A square number is a whole number times itself; no whole number times itself gives 50.', 'পূর্ণবর্গ মানে কোনো পূর্ণসংখ্যাকে নিজের সঙ্গে গুণ; কোনো পূর্ণসংখ্যাকে নিজের সঙ্গে গুণ করে 50 হয় না।'),
        },
        {
          question: t('Find the odd one out: 27, 64, 729, 728', 'বেমানানটি খুঁজে বের করো: 27, 64, 729, 728'),
          given: t('Four numbers: 27, 64, 729, 728.', 'চারটি সংখ্যা: 27, 64, 729, 728।'),
          find: t('The number that is not like the other three.', 'যে সংখ্যাটি বাকি তিনটির মতো নয়।'),
          method: t('27 and 64 are famous cubes, so check every number for a perfect cube.', '27 আর 64 চেনা ঘন সংখ্যা, তাই প্রতিটি সংখ্যা পূর্ণঘন কি না দেখো।'),
          steps: [
            t(r`$27 = 3^3$, $64 = 4^3$, $729 = 9^3$: perfect cubes.`, r`$27 = 3^3$, $64 = 4^3$, $729 = 9^3$: পূর্ণঘন।`),
            t(r`$728 = 9^3 - 1$, one less than a cube, so it is not a cube.`, r`$728 = 9^3 - 1$, ঘনের চেয়ে 1 কম, তাই এটি ঘন নয়।`),
          ],
          answer: t('728', 'উত্তর: 728'),
          why: t('The setter puts a near miss (cube − 1) next to a real cube to trap a quick reader.', 'তাড়াহুড়ো করা পাঠককে ফাঁদে ফেলতে আসল ঘনের পাশে প্রায়-ঘন (ঘন − 1) রাখা হয়েছে।'),
        },
        {
          question: t('Find the odd one out: E, O, I, P', 'বেমানানটি খুঁজে বের করো: E, O, I, P'),
          given: t('Four single letters: E, O, I, P.', 'চারটি একক বর্ণ: E, O, I, P।'),
          find: t('The letter that does not belong.', 'যে বর্ণটি দলে খাপ খায় না।'),
          method: t('For single letters, check vowel / consonant first.', 'একক বর্ণে প্রথমে স্বর / ব্যঞ্জন দেখো।'),
          steps: [
            t('E, O and I are vowels (A, E, I, O, U).', 'E, O ও I স্বরবর্ণ (A, E, I, O, U)।'),
            t('P is a consonant.', 'P ব্যঞ্জনবর্ণ।'),
          ],
          answer: t('P', 'উত্তর: P'),
          why: t('Vowel versus consonant is the simplest property of a letter and it splits these as 3 + 1.', 'স্বর না ব্যঞ্জন—এটাই বর্ণের সবচেয়ে সহজ ধর্ম, আর এতেই এরা 3 + 1 ভাগ হয়।'),
        },
        {
          question: t('Find the odd one out: KNQ, PSV, NQT, ACF', 'বেমানানটি খুঁজে বের করো: KNQ, PSV, NQT, ACF'),
          given: t('Four three-letter groups: KNQ, PSV, NQT, ACF.', 'চারটি তিন বর্ণের গুচ্ছ: KNQ, PSV, NQT, ACF।'),
          find: t('The group whose letters jump differently.', 'যে গুচ্ছের বর্ণগুলি আলাদাভাবে লাফায়।'),
          method: t('Write each letter’s position and find the jumps inside every group.', 'প্রতিটি বর্ণের ক্রমিক স্থান লিখে প্রতিটি গুচ্ছের ভেতরের লাফ বের করো।'),
          steps: [
            t('KNQ = 11, 14, 17; PSV = 16, 19, 22; NQT = 14, 17, 20: jumps +3, +3.', 'KNQ = 11, 14, 17; PSV = 16, 19, 22; NQT = 14, 17, 20: লাফ +3, +3।'),
            t('ACF = 1, 3, 6: jumps +2, +3.', 'ACF = 1, 3, 6: লাফ +2, +3।'),
          ],
          answer: t('ACF', 'উত্তর: ACF'),
          why: t('Three groups move by +3 each time; ACF does not.', 'তিনটি গুচ্ছ প্রতিবার +3 করে এগোয়; ACF তা করে না।'),
        },
        {
          question: t('Find the odd one out: Apple, Mango, Guava, Radish', 'বেমানানটি খুঁজে বের করো: আপেল, আম, পেয়ারা, মুলো'),
          given: t('Four food items: Apple, Mango, Guava, Radish.', 'চারটি খাবার: আপেল, আম, পেয়ারা, মুলো।'),
          find: t('The item that is not in the same group.', 'যেটি একই দলের নয়।'),
          method: t('Give the group a name and test each word.', 'দলের একটি নাম দাও আর প্রতিটি শব্দ যাচাই করো।'),
          steps: [
            t('Apple, Mango and Guava are fruits.', 'আপেল, আম ও পেয়ারা হল ফল।'),
            t('Radish is a vegetable (a root we cook).', 'মুলো একটি সবজি (রান্না করে খাওয়া মূল)।'),
          ],
          answer: t('Radish', 'মুলো'),
          why: t('The group name "fruits" fits three words but not Radish.', '"ফল" নামটি তিনটি শব্দে খাটে, মুলোয় খাটে না।'),
        },
        {
          question: t('Find the odd one out: Sparrow, Crow, Parrot, Cow', 'বেমানানটি খুঁজে বের করো: চড়ুই, কাক, টিয়া, গরু'),
          given: t('Four animals: Sparrow, Crow, Parrot, Cow.', 'চারটি প্রাণী: চড়ুই, কাক, টিয়া, গরু।'),
          find: t('The animal from a different group.', 'অন্য দলের প্রাণীটি।'),
          method: t('Name the group of the first three.', 'প্রথম তিনটির দলের নাম দাও।'),
          steps: [
            t('Sparrow, Crow and Parrot are birds.', 'চড়ুই, কাক ও টিয়া হল পাখি।'),
            t('Cow is a mammal (it feeds its young with milk).', 'গরু স্তন্যপায়ী প্রাণী (শাবককে দুধ খাওয়ায়)।'),
          ],
          answer: t('Cow', 'গরু'),
          why: t('Three are birds and only the Cow is not.', 'তিনটি পাখি, কেবল গরু পাখি নয়।'),
        },
        {
          question: t('Find the odd one out: Bhubaneswar, Agartala, Bhopal, Rajasthan', 'বেমানানটি খুঁজে বের করো: ভুবনেশ্বর, আগরতলা, ভোপাল, রাজস্থান'),
          given: t('Four place names: Bhubaneswar, Agartala, Bhopal, Rajasthan.', 'চারটি স্থানের নাম: ভুবনেশ্বর, আগরতলা, ভোপাল, রাজস্থান।'),
          find: t('The name that is a different kind of place.', 'যে নামটি অন্য ধরনের স্থান।'),
          method: t('Ask: is each one a city (capital) or a whole state?', 'প্রশ্ন করো: প্রতিটি কি শহর (রাজধানী), না গোটা রাজ্য?'),
          steps: [
            t('Bhubaneswar (Odisha), Agartala (Tripura) and Bhopal (Madhya Pradesh) are state capitals.', 'ভুবনেশ্বর (ওড়িশা), আগরতলা (ত্রিপুরা) ও ভোপাল (মধ্যপ্রদেশ) রাজ্যের রাজধানী।'),
            t('Rajasthan is a state; its capital is Jaipur.', 'রাজস্থান একটি রাজ্য; তার রাজধানী জয়পুর।'),
          ],
          answer: t('Rajasthan', 'রাজস্থান'),
          why: t('Three are cities that are capitals; Rajasthan is a state.', 'তিনটি রাজধানী শহর; রাজস্থান একটি রাজ্য।'),
        },
        {
          question: t('Find the odd one out: Mile, Metre, Yard, Tonne', 'বেমানানটি খুঁজে বের করো: মাইল, মিটার, গজ, টন'),
          given: t('Four units: Mile, Metre, Yard, Tonne.', 'চারটি একক: মাইল, মিটার, গজ, টন।'),
          find: t('The unit that measures something different.', 'যে এককটি অন্য কিছু মাপে।'),
          method: t('Ask what each unit measures: length, mass, time or volume.', 'প্রতিটি একক কী মাপে দেখো: দৈর্ঘ্য, ভর, সময় না আয়তন।'),
          steps: [
            t('Mile, Metre and Yard measure length.', 'মাইল, মিটার ও গজ দৈর্ঘ্য মাপে।'),
            t('Tonne measures mass (1 tonne = 1000 kg).', 'টন ভর মাপে (1 টন = 1000 কিলোগ্রাম)।'),
          ],
          answer: t('Tonne', 'টন'),
          why: t('Three are units of length; Tonne is a unit of mass.', 'তিনটি দৈর্ঘ্যের একক; টন ভরের একক।'),
        },
      ],
    },
    // ─────────────────────────── INTERMEDIATE ───────────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('When the simple checks fail: look inside the digits', 'সহজ পরীক্ষায় না মিললে: অঙ্কের ভেতরে দেখো'),
          body: t(
            r`Three-digit numbers often hide the rule in their digits:

- **Digit sum**: add the digits. $8 + 3 + 3 = 14$.
- **Palindrome**: the number reads the same backwards (313, 383, 151).

If three numbers have the same digit sum, the fourth is the odd one.`,
            r`তিন অঙ্কের সংখ্যায় প্রায়ই নিয়ম লুকিয়ে থাকে অঙ্কের ভেতরে:

- **অঙ্কের যোগফল**: অঙ্কগুলি যোগ করো। $8 + 3 + 3 = 14$।
- **উল্টালেও একই** (প্যালিনড্রোম): সংখ্যাটি পেছন থেকে পড়লেও একই থাকে (313, 383, 151)।

তিনটি সংখ্যার অঙ্কের যোগফল সমান হলে চতুর্থটিই বেমানান।`,
          ),
        },
        {
          heading: t('Number pairs', 'সংখ্যা-জোড়া'),
          body: t(
            r`Options like **(3, 9)** link two numbers by one rule. The most common rules:

- $b = k \times a$ (for example $\times 7$)
- $b = a^2$ (square), $b = a^3$ (cube)

Find the rule from the pair you understand best, then test it on **every** pair. The pair that fails is the answer.`,
            r`**(3, 9)**-এর মতো বিকল্পে দুটি সংখ্যা একটি নিয়মে যুক্ত। সবচেয়ে চেনা নিয়ম:

- $b = k \times a$ (যেমন $\times 7$)
- $b = a^2$ (বর্গ), $b = a^3$ (ঘন)

যে জোড়াটি সবচেয়ে সহজে বোঝা যায় তা থেকে নিয়ম বের করো, তারপর **প্রতিটি** জোড়ায় যাচাই করো। যে জোড়ায় খাটে না, সেটিই উত্তর।`,
          ),
        },
        {
          heading: t('Opposite letters, backward groups and word pairs', 'বিপরীত বর্ণ, উল্টো দিকের গুচ্ছ আর শব্দ-জোড়া'),
          body: t(
            r`- **Opposite letters**: A–Z, B–Y, C–X ... Their positions always add to **27**.
- **Backward groups** such as MJG (13, 10, 7) jump −3, −3. Treat them like forward groups.
- **Word pairs** such as *State – Capital* or *Country – Currency*: three pairs are true facts, one is wrongly matched.
- **Instruments**: string (Sitar, Violin, Veena), wind (Flute, Shehnai), percussion (Tabla, Drum, Mridangam).`,
            r`- **বিপরীত বর্ণ**: A–Z, B–Y, C–X ... এদের ক্রমিক স্থানের যোগফল সবসময় **27**।
- **উল্টো দিকের গুচ্ছ** যেমন MJG (13, 10, 7) — লাফ −3, −3। সামনের দিকের গুচ্ছের মতোই দেখো।
- **শব্দ-জোড়া** যেমন *রাজ্য – রাজধানী* বা *দেশ – মুদ্রা*: তিনটি জোড়া সত্য তথ্য, একটি ভুল মেলানো।
- **বাদ্যযন্ত্র**: তারের (সেতার, বেহালা, বীণা), ফুঁ দিয়ে বাজানো (বাঁশি, সানাই), আঘাত করে বাজানো (তবলা, ড্রাম, মৃদঙ্গম)।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Find the odd one out: 355, 265, 391, 372', 'বেমানানটি খুঁজে বের করো: 355, 265, 391, 372'),
          steps: [
            t('Digit sums: 3 + 5 + 5 = 13, 2 + 6 + 5 = 13, 3 + 9 + 1 = 13.', 'অঙ্কের যোগফল: 3 + 5 + 5 = 13, 2 + 6 + 5 = 13, 3 + 9 + 1 = 13।'),
            t('3 + 7 + 2 = 12, not 13.', '3 + 7 + 2 = 12, 13 নয়।'),
          ],
          answer: t('372', 'উত্তর: 372'),
        },
        {
          question: t('Find the odd one out: 313, 446, 383, 151', 'বেমানানটি খুঁজে বের করো: 313, 446, 383, 151'),
          steps: [
            t('313, 383 and 151 read the same backwards: first digit = last digit.', '313, 383 ও 151 উল্টালেও একই থাকে: প্রথম অঙ্ক = শেষ অঙ্ক।'),
            t('446 reversed is 644: it changes.', '446 উল্টালে হয় 644: বদলে যায়।'),
          ],
          answer: t('446', 'উত্তর: 446'),
        },
        {
          question: t('Find the odd one out: (3, 9), (4, 16), (5, 24), (6, 36)', 'বেমানানটি খুঁজে বের করো: (3, 9), (4, 16), (5, 24), (6, 36)'),
          steps: [
            t(r`$3^2 = 9$, $4^2 = 16$, $6^2 = 36$: second number = square of the first.`, r`$3^2 = 9$, $4^2 = 16$, $6^2 = 36$: দ্বিতীয় সংখ্যা = প্রথমটির বর্গ।`),
            t(r`$5^2 = 25$, but the pair has 24.`, r`$5^2 = 25$, কিন্তু জোড়ায় আছে 24।`),
          ],
          answer: t('(5, 24)', 'উত্তর: (5, 24)'),
        },
        {
          question: t('Find the odd one out: (5, 35), (8, 56), (9, 63), (7, 48)', 'বেমানানটি খুঁজে বের করো: (5, 35), (8, 56), (9, 63), (7, 48)'),
          steps: [
            t('5 × 7 = 35, 8 × 7 = 56, 9 × 7 = 63: second number = first × 7.', '5 × 7 = 35, 8 × 7 = 56, 9 × 7 = 63: দ্বিতীয় সংখ্যা = প্রথম × 7।'),
            t('7 × 7 = 49, but the pair has 48.', '7 × 7 = 49, কিন্তু জোড়ায় আছে 48।'),
          ],
          answer: t('(7, 48)', 'উত্তর: (7, 48)'),
        },
        {
          question: t('Find the odd one out: LO, BY, JQ, KO', 'বেমানানটি খুঁজে বের করো: LO, BY, JQ, KO'),
          steps: [
            t('L + O = 12 + 15 = 27, B + Y = 2 + 25 = 27, J + Q = 10 + 17 = 27: opposite pairs.', 'L + O = 12 + 15 = 27, B + Y = 2 + 25 = 27, J + Q = 10 + 17 = 27: বিপরীত জোড়া।'),
            t('K + O = 11 + 15 = 26. The opposite of K is P (16).', 'K + O = 11 + 15 = 26। K-এর বিপরীত P (16)।'),
          ],
          answer: t('KO', 'উত্তর: KO'),
        },
        {
          question: t('Find the odd one out: MJG, VRO, WTQ, GDA', 'বেমানানটি খুঁজে বের করো: MJG, VRO, WTQ, GDA'),
          steps: [
            t('MJG = 13, 10, 7; WTQ = 23, 20, 17; GDA = 7, 4, 1: jumps −3, −3.', 'MJG = 13, 10, 7; WTQ = 23, 20, 17; GDA = 7, 4, 1: লাফ −3, −3।'),
            t('VRO = 22, 18, 15: jumps −4, −3.', 'VRO = 22, 18, 15: লাফ −4, −3।'),
          ],
          answer: t('VRO', 'উত্তর: VRO'),
        },
        {
          question: t('Find the odd one out: Veena, Drum, Tabla, Mridangam', 'বেমানানটি খুঁজে বের করো: বীণা, ড্রাম, তবলা, মৃদঙ্গম'),
          steps: [
            t('Drum, Tabla and Mridangam are played by striking: percussion instruments.', 'ড্রাম, তবলা ও মৃদঙ্গম আঘাত করে বাজানো হয়: তালবাদ্য।'),
            t('Veena is played by plucking strings: a string instrument.', 'বীণা তারে টোকা দিয়ে বাজানো হয়: তারের বাদ্যযন্ত্র।'),
          ],
          answer: t('Veena', 'বীণা'),
        },
        {
          question: t('Find the odd one out: West Bengal – Kolkata; Assam – Dispur; Kerala – Thiruvananthapuram; Chhattisgarh – Chennai', 'বেমানানটি খুঁজে বের করো: পশ্চিমবঙ্গ – কলকাতা; অসম – দিসপুর; কেরালা – তিরুবনন্তপুরম; ছত্তিশগড় – চেন্নাই'),
          steps: [
            t('Kolkata, Dispur and Thiruvananthapuram are the capitals of West Bengal, Assam and Kerala.', 'কলকাতা, দিসপুর ও তিরুবনন্তপুরম যথাক্রমে পশ্চিমবঙ্গ, অসম ও কেরালার রাজধানী।'),
            t('The capital of Chhattisgarh is Raipur; Chennai is the capital of Tamil Nadu.', 'ছত্তিশগড়ের রাজধানী রায়পুর; চেন্নাই তামিলনাড়ুর রাজধানী।'),
          ],
          answer: t('Chhattisgarh – Chennai', 'ছত্তিশগড় – চেন্নাই'),
        },
        {
          question: t('Find the odd one out: Russia – Rouble; China – Yuan; Bhutan – Ngultrum; Saudi Arabia – Baht', 'বেমানানটি খুঁজে বের করো: রাশিয়া – রুবল; চিন – ইউয়ান; ভুটান – এনগুলট্রাম; সৌদি আরব – বাত'),
          steps: [
            t('Rouble, Yuan and Ngultrum are the currencies of Russia, China and Bhutan.', 'রুবল, ইউয়ান ও এনগুলট্রাম যথাক্রমে রাশিয়া, চিন ও ভুটানের মুদ্রা।'),
            t('The currency of Saudi Arabia is the Riyal; the Baht belongs to Thailand.', 'সৌদি আরবের মুদ্রা রিয়াল; বাত হল থাইল্যান্ডের মুদ্রা।'),
          ],
          answer: t('Saudi Arabia – Baht', 'সৌদি আরব – বাত'),
        },
      ],
    },
    // ─────────────────────────── ADVANCED ───────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Two-step rules in numbers and pairs', 'সংখ্যা ও জোড়ায় দুই ধাপের নিয়ম'),
          body: t(
            r`Harder questions add or subtract after squaring or cubing:

- $b = a^2 + 1$, $b = a^2 - 1$, $b = a^3 + 1$, $b = a^3 - 1$
- $b = a(a + 1)$, $b = a^3 + a$, $b = a^3 - a$

In three-digit numbers, test **middle digit = first digit + last digit** (561: $5 + 1 = 6$).

Learn squares up to $30^2$ and cubes up to $12^3$: you will spot "one more than a square" at once.`,
            r`কঠিন প্রশ্নে বর্গ বা ঘন করার পর কিছু যোগ বা বিয়োগ করা থাকে:

- $b = a^2 + 1$, $b = a^2 - 1$, $b = a^3 + 1$, $b = a^3 - 1$
- $b = a(a + 1)$, $b = a^3 + a$, $b = a^3 - a$

তিন অঙ্কের সংখ্যায় দেখো **মাঝের অঙ্ক = প্রথম অঙ্ক + শেষ অঙ্ক** কি না (561: $5 + 1 = 6$)।

$30^2$ পর্যন্ত বর্গ আর $12^3$ পর্যন্ত ঘন মুখস্থ রাখো: "বর্গের চেয়ে 1 বেশি" সঙ্গে সঙ্গে চোখে পড়বে।`,
          ),
        },
        {
          heading: t('Letter positions: EJOTY, squares, growing gaps', 'বর্ণের স্থান: EJOTY, বর্গ, বাড়ন্ত ফাঁক'),
          body: t(
            r`For single letters with no vowel pattern, write the positions and look for:

- multiples of 5: **E J O T Y** (5, 10, 15, 20, 25)
- perfect squares: **A D I P Y** (1, 4, 9, 16, 25)
- multiples of 3: **C F I L O R U X**

Four-letter groups may have **growing gaps**: LMOR = 12, 13, 15, 18 (jumps +1, +2, +3).`,
            r`স্বরবর্ণের কোনো ধরন না থাকলে একক বর্ণের ক্রমিক স্থান লিখে খোঁজো:

- 5-এর গুণিতক: **E J O T Y** (5, 10, 15, 20, 25)
- পূর্ণবর্গ: **A D I P Y** (1, 4, 9, 16, 25)
- 3-এর গুণিতক: **C F I L O R U X**

চার বর্ণের গুচ্ছে **বাড়ন্ত ফাঁক** থাকতে পারে: LMOR = 12, 13, 15, 18 (লাফ +1, +2, +3)।`,
          ),
        },
        {
          heading: t('Exact word groups', 'নির্দিষ্ট শব্দ-দল'),
          body: t(
            r`At this level all four words look related, so use the **most exact** group:

- **Energy** (Joule, Erg, Calorie, Kilowatt-hour, Electron volt) vs **power** (Watt, Kilowatt, Horsepower).
- **East-flowing** rivers into the Bay of Bengal (Godavari, Krishna, Kaveri, Mahanadi) vs **west-flowing** into the Arabian Sea (Narmada, Tapi, Mahi).
- **Inner** planets (Mercury, Venus, Earth, Mars) vs **outer** planets (Jupiter, Saturn, Uranus, Neptune).
- **Musician – instrument**: Ravi Shankar – Sitar, Zakir Hussain – Tabla, Bismillah Khan – Shehnai, Hariprasad Chaurasia – Flute, Amjad Ali Khan – Sarod, Shivkumar Sharma – Santoor.`,
            r`এই স্তরে চারটি শব্দই সম্পর্কিত মনে হয়, তাই **সবচেয়ে নির্দিষ্ট** দলটি ধরো:

- **শক্তি** (জুল, আর্গ, ক্যালোরি, কিলোওয়াট-ঘণ্টা, ইলেকট্রন ভোল্ট) বনাম **ক্ষমতা** (ওয়াট, কিলোওয়াট, অশ্বক্ষমতা)।
- বঙ্গোপসাগরে পড়া **পূর্ববাহিনী** নদী (গোদাবরী, কৃষ্ণা, কাবেরী, মহানদী) বনাম আরব সাগরে পড়া **পশ্চিমবাহিনী** নদী (নর্মদা, তাপ্তি, মাহী)।
- **অভ্যন্তরীণ** গ্রহ (বুধ, শুক্র, পৃথিবী, মঙ্গল) বনাম **বহিঃস্থ** গ্রহ (বৃহস্পতি, শনি, ইউরেনাস, নেপচুন)।
- **শিল্পী – বাদ্যযন্ত্র**: রবিশঙ্কর – সেতার, জাকির হুসেন – তবলা, বিসমিল্লা খান – সানাই, হরিপ্রসাদ চৌরাসিয়া – বাঁশি, আমজাদ আলি খান – সরোদ, শিবকুমার শর্মা – সন্তুর।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Find the odd one out: 671, 473, 341, 698', 'বেমানানটি খুঁজে বের করো: 671, 473, 341, 698'),
          steps: [
            t('Middle digit = first + last: 6 + 1 = 7, 4 + 3 = 7, 3 + 1 = 4.', 'মাঝের অঙ্ক = প্রথম + শেষ: 6 + 1 = 7, 4 + 3 = 7, 3 + 1 = 4।'),
            t('In 698: 6 + 8 = 14, but the middle digit is 9.', '698-এ: 6 + 8 = 14, কিন্তু মাঝের অঙ্ক 9।'),
          ],
          answer: t('698', 'উত্তর: 698'),
        },
        {
          question: t('Find the odd one out: (3, 27), (4, 17), (8, 65), (10, 101)', 'বেমানানটি খুঁজে বের করো: (3, 27), (4, 17), (8, 65), (10, 101)'),
          steps: [
            t(r`$4^2 + 1 = 17$, $8^2 + 1 = 65$, $10^2 + 1 = 101$: the rule is square + 1.`, r`$4^2 + 1 = 17$, $8^2 + 1 = 65$, $10^2 + 1 = 101$: নিয়ম হল বর্গ + 1।`),
            t(r`For 3 the rule gives $3^2 + 1 = 10$, but the pair has $27 = 3^3$.`, r`3-এর জন্য নিয়ম অনুযায়ী $3^2 + 1 = 10$, কিন্তু জোড়ায় আছে $27 = 3^3$।`),
          ],
          answer: t('(3, 27)', 'উত্তর: (3, 27)'),
        },
        {
          question: t('Find the odd one out: (8, 504), (6, 210), (9, 82), (5, 120)', 'বেমানানটি খুঁজে বের করো: (8, 504), (6, 210), (9, 82), (5, 120)'),
          steps: [
            t(r`$8^3 - 8 = 504$, $6^3 - 6 = 210$, $5^3 - 5 = 120$: the rule is cube minus the number.`, r`$8^3 - 8 = 504$, $6^3 - 6 = 210$, $5^3 - 5 = 120$: নিয়ম হল ঘন থেকে সংখ্যাটি বিয়োগ।`),
            t(r`$9^3 - 9 = 720$, but the pair has 82.`, r`$9^3 - 9 = 720$, কিন্তু জোড়ায় আছে 82।`),
          ],
          answer: t('(9, 82)', 'উত্তর: (9, 82)'),
        },
        {
          question: t('Find the odd one out: O, E, L, J', 'বেমানানটি খুঁজে বের করো: O, E, L, J'),
          steps: [
            t('O = 15, E = 5, J = 10: all multiples of 5 (EJOTY).', 'O = 15, E = 5, J = 10: সবই 5-এর গুণিতক (EJOTY)।'),
            t('L = 12 is not a multiple of 5.', 'L = 12, যা 5-এর গুণিতক নয়।'),
          ],
          answer: t('L', 'উত্তর: L'),
        },
        {
          question: t('Find the odd one out: A, X, I, D', 'বেমানানটি খুঁজে বের করো: A, X, I, D'),
          steps: [
            t('A = 1, I = 9, D = 4: perfect squares (1², 3², 2²).', 'A = 1, I = 9, D = 4: পূর্ণবর্গ (1², 3², 2²)।'),
            t('X = 24 is not a perfect square.', 'X = 24, যা পূর্ণবর্গ নয়।'),
          ],
          answer: t('X', 'উত্তর: X'),
        },
        {
          question: t('Find the odd one out: LMOR, RSUX, OPRT, EFHK', 'বেমানানটি খুঁজে বের করো: LMOR, RSUX, OPRT, EFHK'),
          steps: [
            t('LMOR = 12, 13, 15, 18; RSUX = 18, 19, 21, 24; EFHK = 5, 6, 8, 11: jumps +1, +2, +3.', 'LMOR = 12, 13, 15, 18; RSUX = 18, 19, 21, 24; EFHK = 5, 6, 8, 11: লাফ +1, +2, +3।'),
            t('OPRT = 15, 16, 18, 20: jumps +1, +2, +2.', 'OPRT = 15, 16, 18, 20: লাফ +1, +2, +2।'),
          ],
          answer: t('OPRT', 'উত্তর: OPRT'),
        },
        {
          question: t('Find the odd one out: Watt, Electron volt, Calorie, Erg', 'বেমানানটি খুঁজে বের করো: ওয়াট, ইলেকট্রন ভোল্ট, ক্যালোরি, আর্গ'),
          steps: [
            t('Electron volt, Calorie and Erg are units of energy.', 'ইলেকট্রন ভোল্ট, ক্যালোরি ও আর্গ শক্তির একক।'),
            t('Watt is the unit of power (energy per second).', 'ওয়াট ক্ষমতার একক (প্রতি সেকেন্ডে শক্তি)।'),
          ],
          answer: t('Watt', 'ওয়াট'),
        },
        {
          question: t('Find the odd one out: Narmada, Mahi, Tapi, Krishna', 'বেমানানটি খুঁজে বের করো: নর্মদা, মাহী, তাপ্তি, কৃষ্ণা'),
          steps: [
            t('Narmada, Mahi and Tapi flow west into the Arabian Sea.', 'নর্মদা, মাহী ও তাপ্তি পশ্চিমে বয়ে আরব সাগরে পড়ে।'),
            t('Krishna flows east into the Bay of Bengal.', 'কৃষ্ণা পূর্বে বয়ে বঙ্গোপসাগরে পড়ে।'),
          ],
          answer: t('Krishna', 'কৃষ্ণা'),
        },
        {
          question: t('Find the odd one out: Mercury, Venus, Mars, Saturn', 'বেমানানটি খুঁজে বের করো: বুধ, শুক্র, মঙ্গল, শনি'),
          steps: [
            t('Mercury, Venus and Mars are inner (rocky) planets.', 'বুধ, শুক্র ও মঙ্গল অভ্যন্তরীণ (পাথুরে) গ্রহ।'),
            t('Saturn is an outer planet.', 'শনি বহিঃস্থ গ্রহ।'),
          ],
          answer: t('Saturn', 'শনি'),
        },
        {
          question: t('Find the odd one out: Hariprasad Chaurasia – Flute; Shivkumar Sharma – Santoor; Ravi Shankar – Shehnai; Ali Akbar Khan – Sarod', 'বেমানানটি খুঁজে বের করো: হরিপ্রসাদ চৌরাসিয়া – বাঁশি; শিবকুমার শর্মা – সন্তুর; রবিশঙ্কর – সানাই; আলি আকবর খান – সরোদ'),
          steps: [
            t('Hariprasad Chaurasia – Flute, Shivkumar Sharma – Santoor and Ali Akbar Khan – Sarod are correct.', 'হরিপ্রসাদ চৌরাসিয়া – বাঁশি, শিবকুমার শর্মা – সন্তুর ও আলি আকবর খান – সরোদ ঠিক।'),
            t('Ravi Shankar is famous for the Sitar; the Shehnai maestro is Bismillah Khan.', 'রবিশঙ্কর বিখ্যাত সেতারের জন্য; সানাইয়ের ওস্তাদ বিসমিল্লা খান।'),
          ],
          answer: t('Ravi Shankar – Shehnai', 'রবিশঙ্কর – সানাই'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('A five-step plan for odd-one-out questions', 'বেমানান খোঁজার পাঁচ ধাপের কৌশল'),
    sections: [
      { heading: t('1. See what kind of items they are', '1. জিনিসগুলি কী ধরনের দেখো'), body: t('Numbers, number pairs, letters, letter pairs or words? Each kind has its own short list of checks.', 'সংখ্যা, সংখ্যা-জোড়া, বর্ণ, বর্ণ-জোড়া না শব্দ? প্রতিটির জন্য আলাদা ছোটো পরীক্ষা-তালিকা আছে।') },
      { heading: t('2. Start with the simplest property', '2. সবচেয়ে সহজ ধর্ম দিয়ে শুরু করো'), body: t('Numbers: even/odd, then multiples of 5 or 10, prime, square, cube. Letters: vowel or consonant, then positions. Words: the everyday group (fruit, bird, state).', 'সংখ্যা: জোড়/বিজোড়, তারপর 5 বা 10-এর গুণিতক, মৌলিক, বর্গ, ঘন। বর্ণ: স্বর না ব্যঞ্জন, তারপর ক্রমিক স্থান। শব্দ: রোজকার দল (ফল, পাখি, রাজ্য)।') },
      { heading: t('3. Look for a 3 + 1 split', '3. 3 + 1 ভাগ খোঁজো'), body: t('A property that splits the items 2 + 2 does not help; move on. Stop only when exactly three items share it.', 'যে ধর্মে 2 + 2 ভাগ হয়, তা কাজে লাগে না; পরের ধর্মে যাও। ঠিক তিনটির মিল পেলে তবেই থামো।') },
      { heading: t('4. Go deeper only when needed', '4. দরকার হলে তবেই গভীরে যাও'), body: t('If nothing simple works: digit sum, palindrome, middle digit; for pairs try × k, square, cube, square ± 1, cube ± 1; for letters try gaps, sum 27, EJOTY.', 'সহজ কিছু না খাটলে: অঙ্কের যোগফল, উল্টালে একই, মাঝের অঙ্ক; জোড়ায় × k, বর্গ, ঘন, বর্গ ± 1, ঘন ± 1; বর্ণে ফাঁক, যোগফল 27, EJOTY।') },
      { heading: t('5. Double-check before you mark', '5. উত্তর দেওয়ার আগে আবার মিলিয়ে নাও'), body: t('Say the rule aloud for the three ("all are prime") and say why the fourth fails ("35 = 5 × 7"). If another item could also be odd for a simple reason, look again.', 'তিনটির নিয়মটি মুখে বলো ("সবই মৌলিক") আর চতুর্থটি কেন খাটে না সেটাও বলো ("35 = 5 × 7")। অন্য কোনো বিকল্পও সহজ কারণে বেমানান হতে পারলে আবার দেখো।') },
    ],
  },
  practice: {
    question: t('Find the odd one out: (3, 12), (4, 20), (5, 30), (6, 40)', 'বেমানানটি খুঁজে বের করো: (3, 12), (4, 20), (5, 30), (6, 40)'),
    steps: [
      t('3 × 4 = 12, 4 × 5 = 20, 5 × 6 = 30: second number = first × (first + 1).', '3 × 4 = 12, 4 × 5 = 20, 5 × 6 = 30: দ্বিতীয় সংখ্যা = প্রথম × (প্রথম + 1)।'),
      t('6 × 7 = 42, but the pair has 40.', '6 × 7 = 42, কিন্তু জোড়ায় আছে 40।'),
    ],
    answer: t('(6, 40)', 'উত্তর: (6, 40)'),
  },
  rules: [
    {
      label: t('The 3 + 1 rule', '3 + 1 নিয়ম'),
      explain: t('The answer is the one item that lacks a property the other three share. A property that splits the items 2 + 2 gives no answer.', 'উত্তর সেই একটি জিনিস, যার মধ্যে বাকি তিনটির সাধারণ ধর্মটি নেই। যে ধর্মে 2 + 2 ভাগ হয়, তা থেকে উত্তর মেলে না।'),
    },
    {
      label: t('Letter positions (EJOTY)', 'বর্ণের স্থান (EJOTY)'),
      latex: r`E = 5,\ J = 10,\ O = 15,\ T = 20,\ Y = 25`,
      explain: t('Every letter is at most two steps away from one of these five, so positions are quick to find.', 'প্রতিটি বর্ণ এই পাঁচটির কোনো একটি থেকে বড়জোর দুই ধাপ দূরে, তাই ক্রমিক স্থান দ্রুত পাওয়া যায়।'),
    },
    {
      label: t('Opposite letters', 'বিপরীত বর্ণ'),
      latex: r`\text{position}(X) + \text{position}(\text{opposite of } X) = 27`,
      explain: t('A–Z, B–Y, C–X ... The opposite of a letter at position p is at 27 − p.', 'A–Z, B–Y, C–X ... p স্থানের বর্ণের বিপরীতটি থাকে 27 − p স্থানে।'),
    },
    {
      label: t('Common number-pair rules', 'সংখ্যা-জোড়ার চেনা নিয়ম'),
      latex: r`b = ka,\quad b = a^2,\quad b = a^3,\quad b = a^2 \pm 1,\quad b = a^3 \pm 1,\quad b = a(a+1)`,
      explain: t('Find the rule from one pair and confirm it on the others; the pair that breaks it is the answer.', 'একটি জোড়া থেকে নিয়ম বের করে বাকিগুলিতে মিলিয়ে নাও; যে জোড়া নিয়ম ভাঙে, সেটিই উত্তর।'),
    },
  ],
  tips: [
    t('1 is not a prime number, and 2 is the only even prime.', '1 মৌলিক সংখ্যা নয়, আর 2 একমাত্র জোড় মৌলিক সংখ্যা।'),
    t('51, 57, 87 and 91 look prime but are not: 51 = 3 × 17, 57 = 3 × 19, 87 = 3 × 29, 91 = 7 × 13.', '51, 57, 87 আর 91 দেখতে মৌলিক, কিন্তু নয়: 51 = 3 × 17, 57 = 3 × 19, 87 = 3 × 29, 91 = 7 × 13।'),
    t('Opposite letters add to 27, not 26.', 'বিপরীত বর্ণের যোগফল 27, 26 নয়।'),
    t('Kilowatt-hour (on your electricity bill) is a unit of energy; Kilowatt is a unit of power.', 'কিলোওয়াট-ঘণ্টা (বিদ্যুতের বিলে যা থাকে) শক্তির একক; কিলোওয়াট ক্ষমতার একক।'),
    t('Do not choose an answer from one pair alone: (2, 4) fits both "× 2" and "square".', 'একটি জোড়া দেখেই উত্তর বেছো না: (2, 4)-এ "× 2" আর "বর্গ" দুটোই খাটে।'),
  ],
};
