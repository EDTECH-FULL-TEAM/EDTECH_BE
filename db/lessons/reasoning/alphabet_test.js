'use strict';

// Chapter lesson: Alphabet Test. Format: see ../validate.js.
// Levels follow the question bank: Basic = difficulty 1-2, Intermediate = 3, Advanced = 4-5.
const r = String.raw;
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'alphabet_test',
  title: t('Alphabet Test', 'বর্ণমালা পরীক্ষা'),
  emoji: '🔤',
  intro: t(
    'You already know A, B, C ... Z. Alphabet Test questions only ask you to move around these 26 letters quickly: find a letter\'s number, its opposite, the letters between two letters, or put words in dictionary order. A few simple tricks make these the easiest marks in the Reasoning paper.',
    'A, B, C ... Z তুমি আগে থেকেই জানো। বর্ণমালা পরীক্ষার প্রশ্নে শুধু এই 26টি বর্ণের মধ্যে দ্রুত চলাফেরা করতে হয়: কোনো বর্ণের নম্বর, তার বিপরীত বর্ণ, দুটি বর্ণের মাঝের বর্ণ খোঁজা, বা শব্দকে অভিধানের ক্রমে সাজানো। কয়েকটা সহজ কৌশল জানলে রিজনিং পেপারে এগুলিই সবচেয়ে সহজ নম্বর।',
  ),
  levels: [
    // ─────────────────────────── BASIC (difficulty 1-2) ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('Every letter has a number', 'প্রতিটি বর্ণের একটি নম্বর আছে'),
          body: t(
            r`Count the letters from the start: A = 1, B = 2, C = 3 ... Z = 26. This number is the letter's **position**.

Counting all the way from A is slow. Remember five **anchor** letters with the word **EJOTY**:

| E | J | O | T | Y |
|---|---|---|---|---|
| 5 | 10 | 15 | 20 | 25 |

To find R: O = 15, then P = 16, Q = 17, **R = 18**. To find N: one before O, so **N = 14**.`,
            r`শুরু থেকে বর্ণগুলি গোনো: A = 1, B = 2, C = 3 ... Z = 26। এই নম্বরই হল বর্ণটির **অবস্থান**।

প্রতিবার A থেকে গোনা সময়সাপেক্ষ। **EJOTY** শব্দ দিয়ে পাঁচটি **খুঁটি**-বর্ণ মনে রাখো:

| E | J | O | T | Y |
|---|---|---|---|---|
| 5 | 10 | 15 | 20 | 25 |

R খুঁজতে: O = 15, তারপর P = 16, Q = 17, **R = 18**। N খুঁজতে: O-এর এক ঘর আগে, তাই **N = 14**।`,
          ),
        },
        {
          heading: t('Counting from Z, and opposite letters', 'Z থেকে গোনা ও বিপরীত বর্ণ'),
          body: t(
            r`If we count from the other end (Z = 1, Y = 2 ...), a letter's new number is $27 - \text{its position}$. So R (18) is $27 - 18 = 9$th from Z.

In the same way, the **9th letter from the right** is the $27 - 9 = 18$th from the left, which is R.

**Opposite letters** sit at the same distance from the two ends: A and Z, B and Y, C and X ... Their positions always **add up to 27**. Opposite of G (7) = $27 - 7 = 20$ = T.`,
            r`উল্টো দিক থেকে গুনলে (Z = 1, Y = 2 ...) বর্ণটির নতুন নম্বর হয় $27 - \text{তার অবস্থান}$। তাই R (18) হল Z থেকে $27 - 18 = 9$ম।

একইভাবে, **ডান দিক থেকে 9ম বর্ণ** হল বাঁ দিক থেকে $27 - 9 = 18$তম, অর্থাৎ R।

**বিপরীত বর্ণ** দুই প্রান্ত থেকে সমান দূরে থাকে: A ও Z, B ও Y, C ও X ... এদের অবস্থানের **যোগফল সবসময় 27**। G (7)-এর বিপরীত = $27 - 7 = 20$ = T।`,
          ),
        },
        {
          heading: t('Letters between two letters, and dictionary order', 'দুটি বর্ণের মাঝের বর্ণ ও অভিধানের ক্রম'),
          body: t(
            r`Letters **between** G (7) and P (16): $16 - 7 = 9$ is the gap, but G and P themselves are not "between", so the answer is $16 - 7 - 1 = 8$ (H, I, J, K, L, M, N, O).

**Dictionary order**: words are arranged by their first letter. If the first letters are the same, look at the second letter, and so on. BEST comes before BOAT because E comes before O.`,
            r`G (7) ও P (16)-এর **মধ্যে** বর্ণ: $16 - 7 = 9$ হল ব্যবধান, কিন্তু G আর P নিজেরা "মধ্যে" নয়, তাই উত্তর $16 - 7 - 1 = 8$ (H, I, J, K, L, M, N, O)।

**অভিধানের ক্রম**: শব্দগুলি প্রথম বর্ণ দেখে সাজানো হয়। প্রথম বর্ণ এক হলে দ্বিতীয় বর্ণ দেখো, এভাবে। BEST আগে, BOAT পরে, কারণ E আসে O-এর আগে।`,
          ),
        },
      ],
      examples: [
        {
          question: t('What is the position of R in the English alphabet?', 'ইংরেজি বর্ণমালায় R-এর অবস্থান কত?'),
          given: t('The letter R; A = 1.', 'বর্ণ R; A = 1।'),
          find: t('The number of R.', 'R-এর নম্বর।'),
          method: t('Jump to the nearest EJOTY letter and count on.', 'সবচেয়ে কাছের EJOTY বর্ণে গিয়ে সামনে গোনো।'),
          steps: [
            t('O = 15 is the nearest anchor before R.', 'R-এর আগে সবচেয়ে কাছের খুঁটি O = 15।'),
            t('P = 16, Q = 17, R = 18.', 'তারপর P = 16, Q = 17, R = 18।'),
          ],
          answer: t('18', 'উত্তর: 18'),
          why: t('R is 3 letters after O, so its number is 15 + 3.', 'R হল O-এর 3 ঘর পরে, তাই তার নম্বর 15 + 3।'),
        },
        {
          question: t('Which is the 22nd letter of the alphabet?', 'বর্ণমালার 22তম বর্ণ কোনটি?'),
          given: t('Position 22, counted from A.', 'অবস্থান 22, A থেকে গোনা।'),
          find: t('The letter at that position.', 'ওই অবস্থানের বর্ণ।'),
          method: t('Start from T = 20 and count 2 more.', 'T = 20 থেকে শুরু করে আরও 2 ঘর গোনো।'),
          steps: [
            t('T = 20.', 'T-এর নম্বর 20।'),
            t('U = 21, V = 22.', 'তারপর U = 21, V = 22।'),
          ],
          answer: t('V', 'উত্তর: V'),
          why: t('22 is 2 more than the anchor 20 (T).', '22 হল খুঁটি 20 (T)-এর চেয়ে 2 বেশি।'),
        },
        {
          question: t('If the alphabet is counted from Z (Z = 1, Y = 2, ...), what number does K get?', 'বর্ণমালাকে Z থেকে গুনলে (Z = 1, Y = 2, ...) K কোন নম্বর পাবে?'),
          given: t('K, counted from the Z end.', 'K, Z-এর দিক থেকে গোনা।'),
          find: t('The reverse position of K.', 'K-এর বিপরীত অবস্থান।'),
          method: t('Reverse position = 27 − position from A.', 'বিপরীত অবস্থান = 27 − A থেকে অবস্থান।'),
          steps: [
            t('K is one after J (10), so K = 11.', 'K হল J (10)-এর এক ঘর পরে, তাই K = 11।'),
            t('27 − 11 = 16.', 'বিপরীত অবস্থান = 27 − 11 = 16।'),
          ],
          answer: t('16', 'উত্তর: 16'),
          why: t('The forward and backward numbers of any letter always add up to 27 (11 + 16 = 27).', 'যেকোনো বর্ণের সামনের ও পিছনের নম্বরের যোগফল সবসময় 27 (11 + 16 = 27)।'),
        },
        {
          question: t('Which is the 9th letter from the right end of the alphabet?', 'বর্ণমালার ডান দিক থেকে 9ম বর্ণ কোনটি?'),
          given: t('9th place, counted from Z.', '9ম স্থান, Z থেকে গোনা।'),
          find: t('The letter.', 'বর্ণটি।'),
          method: t('Change it to a position from the left: 27 − 9.', 'বাঁ দিক থেকে অবস্থানে বদলাও: 27 − 9।'),
          steps: [
            t('27 − 9 = 18th from the left.', 'বাঁ দিক থেকে 27 − 9 = 18তম।'),
            t('O = 15, so 18 is R.', 'O = 15, তাই 18 হল R।'),
          ],
          answer: t('R', 'উত্তর: R'),
          why: t('Check by counting back from Z: Z, Y, X, W, V, U, T, S, R is the 9th.', 'Z থেকে পিছনে গুনে যাচাই: Z, Y, X, W, V, U, T, S, R হল 9ম।'),
        },
        {
          question: t('What is the opposite letter of G?', 'G-এর বিপরীত বর্ণ কোনটি?'),
          given: t('G; opposite pairs are A–Z, B–Y, C–X ...', 'G; বিপরীত জোড়া A–Z, B–Y, C–X ...'),
          find: t('The opposite of G.', 'G-এর বিপরীত বর্ণ।'),
          method: t('Opposite = 27 − position.', 'বিপরীত = 27 − অবস্থান।'),
          steps: [
            t('G = 7.', 'G-এর অবস্থান 7।'),
            t('27 − 7 = 20 = T.', 'বিপরীত = 27 − 7 = 20 = T।'),
          ],
          answer: t('T', 'উত্তর: T'),
          why: t('G is 7th from the start and T is 7th from the end.', 'G শুরু থেকে 7ম, আর T শেষ থেকে 7ম।'),
        },
        {
          question: t('What is the opposite letter of P?', 'P-এর বিপরীত বর্ণ কোনটি?'),
          given: t('P = 16.', 'P-এর অবস্থান 16।'),
          find: t('The opposite of P.', 'P-এর বিপরীত বর্ণ।'),
          method: t('Use 27 − position, or the pair list (KP).', '27 − অবস্থান নাও, অথবা জোড়ার তালিকা (KP) মনে করো।'),
          steps: [
            t('27 − 16 = 11.', 'বিপরীত = 27 − 16 = 11।'),
            t('The 11th letter is K.', '11তম বর্ণ হল K।'),
          ],
          answer: t('K', 'উত্তর: K'),
          why: t('K + P = 11 + 16 = 27.', 'যাচাই: K + P = 11 + 16 = 27।'),
        },
        {
          question: t('Which pair is a pair of opposite letters: C – W, E – V or H – R?', 'কোনটি বিপরীত বর্ণের জোড়া: C – W, E – V, না H – R?'),
          given: t('Three letter pairs.', 'তিনটি বর্ণ-জোড়া।'),
          find: t('The pair whose positions add up to 27.', 'যে জোড়ার অবস্থানের যোগফল 27।'),
          method: t('Add the two positions in each pair.', 'প্রতিটি জোড়ার দুটি অবস্থান যোগ করো।'),
          steps: [
            t('C + W = 3 + 23 = 26; H + R = 8 + 18 = 26.', 'C + W = 3 + 23 = 26; H + R = 8 + 18 = 26, তাই এ দুটি নয়।'),
            t('E + V = 5 + 22 = 27.', 'E + V = 5 + 22 = 27, তাই এটিই বিপরীত জোড়া।'),
          ],
          answer: t('E – V', 'উত্তর: E – V'),
          why: t('Only E – V adds up to 27; the others are one letter short.', 'শুধু E – V-এর যোগফল 27; বাকিগুলি এক ঘর কম।'),
        },
        {
          question: t('How many letters are there between G and P?', 'G ও P-এর মধ্যে কতগুলি বর্ণ আছে?'),
          given: t('G = 7, P = 16.', 'G-এর অবস্থান 7, P-এর 16।'),
          find: t('The number of letters strictly between them.', 'দুটির ঠিক মাঝে কতগুলি বর্ণ।'),
          method: t('Bigger − smaller − 1.', 'বড়ো − ছোটো − 1।'),
          steps: [
            t('16 − 7 = 9 is the gap.', 'ব্যবধান 16 − 7 = 9।'),
            t('Between = 9 − 1 = 8.', 'মাঝের বর্ণ = 9 − 1 = 8।'),
          ],
          answer: t('8', 'উত্তর: 8'),
          why: t('Listing them: H, I, J, K, L, M, N, O, which is 8 letters.', 'গুনে দেখো: H, I, J, K, L, M, N, O, মোট 8টি।'),
        },
        {
          question: t('How many letters are there between C and M?', 'C ও M-এর মধ্যে কতগুলি বর্ণ আছে?'),
          given: t('C = 3, M = 13.', 'C-এর অবস্থান 3, M-এর 13।'),
          find: t('Letters strictly between C and M.', 'C ও M-এর ঠিক মাঝের বর্ণ।'),
          method: t('Bigger − smaller − 1.', 'বড়ো − ছোটো − 1।'),
          steps: [
            t('13 − 3 = 10.', 'ব্যবধান 13 − 3 = 10।'),
            t('10 − 1 = 9.', 'মাঝের বর্ণ = 10 − 1 = 9।'),
          ],
          answer: t('9', 'উত্তর: 9'),
          why: t('D, E, F, G, H, I, J, K, L: 9 letters.', 'D, E, F, G, H, I, J, K, L: মোট 9টি।'),
        },
        {
          question: t('Arrange in dictionary order: 1. BOAT 2. HORN 3. BEST 4. METAL', 'অভিধানের ক্রমে সাজাও: 1. BOAT 2. HORN 3. BEST 4. METAL'),
          given: t('Four words with numbers.', 'নম্বর দেওয়া চারটি শব্দ।'),
          find: t('Their order in a dictionary, as numbers.', 'অভিধানে তাদের ক্রম, নম্বর দিয়ে।'),
          method: t('Sort by first letter; for the two B-words compare the second letter.', 'প্রথম বর্ণ ধরে সাজাও; B দিয়ে শুরু দুটি শব্দে দ্বিতীয় বর্ণ দেখো।'),
          steps: [
            t('First letters: B, H, B, M. So the B-words come first, then HORN, then METAL.', 'প্রথম বর্ণ: B, H, B, M। তাই আগে B-এর শব্দ দুটি, তারপর HORN, শেষে METAL।'),
            t('BEST before BOAT (E comes before O). Order: BEST (3), BOAT (1), HORN (2), METAL (4).', 'BEST আগে, BOAT পরে (E আসে O-এর আগে)। ক্রম: BEST (3), BOAT (1), HORN (2), METAL (4)।'),
          ],
          answer: t('3, 1, 2, 4', 'উত্তর: 3, 1, 2, 4'),
          why: t('A dictionary decides by the first letter that is different.', 'অভিধানে প্রথম যে বর্ণে অমিল, সেটিই ক্রম ঠিক করে।'),
        },
        {
          question: t('Which comes first in a dictionary: CAMP or CAKE?', 'অভিধানে কোনটি আগে আসে: CAMP না CAKE?'),
          given: t('Two words that start with CA.', 'CA দিয়ে শুরু দুটি শব্দ।'),
          find: t('The word that comes first.', 'কোন শব্দটি আগে।'),
          method: t('Skip the matching letters and compare the first different one.', 'মিলে যাওয়া বর্ণগুলি বাদ দিয়ে প্রথম আলাদা বর্ণটি তুলনা করো।'),
          steps: [
            t('C = C, A = A. Third letters: M and K.', 'C = C, A = A। তৃতীয় বর্ণ: M আর K।'),
            t('K (11) comes before M (13).', 'K (11) আসে M (13)-এর আগে।'),
          ],
          answer: t('CAKE', 'উত্তর: CAKE'),
          why: t('The third letter is the first one that differs, and K is earlier.', 'তৃতীয় বর্ণেই প্রথম অমিল, আর K আগে আসে।'),
        },
      ],
    },
    // ─────────────────────────── INTERMEDIATE (difficulty 3) ───────────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('"7th to the right of the 15th letter from the left"', '"বাঁ দিক থেকে 15তম বর্ণের ডান দিকে 7ম বর্ণ"'),
          body: t(
            r`Two directions appear in such questions: the end you start counting from, and the way you then move.

- **Different** directions (from the left, move right; or from the right, move left): **add**.
- **Same** directions (from the left, move left; or from the right, move right): **subtract**.

The answer is counted from the **same end** you started from.

7th to the right of the 15th from the left → $15 + 7 = 22$nd from the left = **V**.

5th to the left of the 10th from the right → $10 + 5 = 15$th from the right $= 27 - 15 = 12$th from the left = **L**.`,
            r`এমন প্রশ্নে দুটি দিক থাকে: কোন প্রান্ত থেকে গোনা শুরু, আর তারপর কোন দিকে সরতে হবে।

- দিক **আলাদা** (বাঁ থেকে শুরু, ডানে সরো; বা ডান থেকে শুরু, বাঁয়ে সরো): **যোগ** করো।
- দিক **একই** (বাঁ থেকে শুরু, বাঁয়ে সরো; বা ডান থেকে শুরু, ডানে সরো): **বিয়োগ** করো।

উত্তর গোনা হয় যে প্রান্ত থেকে শুরু করেছিলে **সেই প্রান্ত থেকেই**।

বাঁ দিক থেকে 15তম বর্ণের ডানে 7ম → বাঁ দিক থেকে $15 + 7 = 22$তম = **V**।

ডান দিক থেকে 10ম বর্ণের বাঁয়ে 5ম → ডান দিক থেকে $10 + 5 = 15$তম $= 27 - 15 =$ বাঁ দিক থেকে 12তম = **L**।`,
          ),
        },
        {
          heading: t('The middle letter', 'ঠিক মাঝের বর্ণ'),
          body: t(
            r`The letter exactly midway between two letters is at position $\dfrac{a + b}{2}$.

Midway between D (4) and R (18): $(4 + 18) \div 2 = 11$ = **K**. Check: 6 letters on each side.

Careful: $(18 - 4) \div 2 = 7$ is only half the **distance**. It is not a position by itself; you must add it to D: $4 + 7 = 11$.`,
            r`দুটি বর্ণের ঠিক মাঝখানের বর্ণের অবস্থান $\dfrac{a + b}{2}$।

D (4) ও R (18)-এর ঠিক মাঝে: $(4 + 18) \div 2 = 11$ = **K**। যাচাই: দুই দিকেই 6টি করে বর্ণ।

সাবধান: $(18 - 4) \div 2 = 7$ হল শুধু **দূরত্বের** অর্ধেক। এটা নিজে কোনো অবস্থান নয়; D-এর সঙ্গে যোগ করতে হবে: $4 + 7 = 11$।`,
          ),
        },
        {
          heading: t('Close words and making words', 'কাছাকাছি শব্দ ও শব্দ গঠন'),
          body: t(
            r`**Dictionary order of close words** (PRESENT, PRESERVE, PRESIDENT, PRESS, PRESSURE): skip the common start (PRES) and compare the next letter. If one word ends while the other goes on (PRESS, PRESSURE), the **shorter word comes first**.

**Forming words**: "Which word can be made from the letters of EXAMINATION?" Write how many times each letter appears: E, X, A×2, M, I×2, N×2, T, O. An option is impossible if it needs a letter that is not there, or needs it more times than it appears.`,
            r`**কাছাকাছি শব্দের অভিধান-ক্রম** (PRESENT, PRESERVE, PRESIDENT, PRESS, PRESSURE): একই শুরুটুকু (PRES) বাদ দিয়ে পরের বর্ণ তুলনা করো। একটি শব্দ শেষ হয়ে গেলে আর অন্যটি চলতে থাকলে (PRESS, PRESSURE), **ছোটো শব্দটি আগে** আসে।

**শব্দ গঠন**: "EXAMINATION-এর বর্ণ দিয়ে কোন শব্দটি গঠন করা যায়?" কোন বর্ণ কতবার আছে লেখো: E, X, A×2, M, I×2, N×2, T, O। কোনো বিকল্পে এমন বর্ণ লাগলে যা নেই, বা যতবার আছে তার চেয়ে বেশিবার লাগলে, সেটি গঠন করা যায় না।`,
          ),
        },
        {
          heading: t('Letter-number-symbol arrangements', 'বর্ণ-সংখ্যা-চিহ্নের বিন্যাস'),
          body: t(
            r`A long line such as **R 4 @ E K 7 # B 3 U % M 9 & A 2** is given. Vowels are A, E, I, O, U; all other letters are consonants.

- "**immediately followed by** a number" = the number is just **after** it.
- "**immediately preceded by** a symbol" = the symbol is just **before** it.

Go through the line once, mark every element of the asked kind, and look only at its neighbour on the side asked about.`,
            r`**R 4 @ E K 7 # B 3 U % M 9 & A 2**-এর মতো একটি লম্বা সারি দেওয়া থাকে। A, E, I, O, U স্বরবর্ণ; বাকি সব বর্ণ ব্যঞ্জনবর্ণ।

- "**ঠিক পরে** একটি সংখ্যা" = সংখ্যাটি তার ঠিক **পরে**।
- "**ঠিক আগে** একটি চিহ্ন" = চিহ্নটি তার ঠিক **আগে**।

সারিটি একবার পড়ো, চাওয়া ধরনের প্রতিটি উপাদানে দাগ দাও, আর শুধু প্রশ্নে বলা দিকের পাশেরটি দেখো।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Which letter is the 7th to the right of the 15th letter from the left end of the alphabet?', 'বর্ণমালার বাঁ দিক থেকে 15তম বর্ণের ডান দিকে 7ম বর্ণ কোনটি?'),
          steps: [
            t('From the left, move right: different directions, so add: 15 + 7 = 22.', 'বাঁ থেকে শুরু, ডানে সরা: দিক আলাদা, তাই যোগ: 15 + 7 = 22।'),
            t('22nd from the left: T = 20, U = 21, V = 22.', 'বাঁ দিক থেকে 22তম: T = 20, U = 21, V = 22।'),
          ],
          answer: t('V', 'উত্তর: V'),
        },
        {
          question: t('Which letter is the 5th to the left of the 10th letter from the right end of the alphabet?', 'বর্ণমালার ডান দিক থেকে 10ম বর্ণের বাঁ দিকে 5ম বর্ণ কোনটি?'),
          steps: [
            t('From the right, move left: different directions, so add: 10 + 5 = 15th from the right.', 'ডান থেকে শুরু, বাঁয়ে সরা: দিক আলাদা, তাই যোগ: ডান দিক থেকে 10 + 5 = 15তম।'),
            t('15th from the right = 27 − 15 = 12th from the left = L.', 'ডান দিক থেকে 15তম = বাঁ দিক থেকে 27 − 15 = 12তম = L।'),
          ],
          answer: t('L', 'উত্তর: L'),
        },
        {
          question: t('Which letter is exactly midway between D and R?', 'D ও R-এর ঠিক মাঝখানে কোন বর্ণ?'),
          steps: [
            t('D = 4, R = 18; (4 + 18) ÷ 2 = 11.', 'D-এর অবস্থান 4, R-এর 18; (4 + 18) ÷ 2 = 11।'),
            t('11th letter = K (J = 10, K = 11). Check: E to J (6 letters) and L to Q (6 letters).', '11তম বর্ণ = K (J = 10, K = 11)। যাচাই: E থেকে J (6টি) আর L থেকে Q (6টি)।'),
          ],
          answer: t('K', 'উত্তর: K'),
        },
        {
          question: t('How many letters are there between the 5th letter from the left and the 8th letter from the right?', 'বাঁ দিক থেকে 5ম বর্ণ ও ডান দিক থেকে 8ম বর্ণের মধ্যে কতগুলি বর্ণ আছে?'),
          steps: [
            t('5th from the left = E (5). 8th from the right = 27 − 8 = 19th = S.', 'বাঁ দিক থেকে 5ম = E (5)। ডান দিক থেকে 8ম = 27 − 8 = 19তম = S।'),
            t('Between = 19 − 5 − 1 = 13.', 'মাঝের বর্ণ = 19 − 5 − 1 = 13।'),
          ],
          answer: t('13', 'উত্তর: 13'),
        },
        {
          question: t('Arrange in dictionary order: 1. PRESIDENT 2. PRESS 3. PRESENT 4. PRESSURE 5. PRESERVE', 'অভিধানের ক্রমে সাজাও: 1. PRESIDENT 2. PRESS 3. PRESENT 4. PRESSURE 5. PRESERVE'),
          steps: [
            t('All start with PRES. Next letters: I, S, E, S, E.', 'সবই PRES দিয়ে শুরু। পরের বর্ণ: I, S, E, S, E।'),
            t('E-words: PRESENT (N) before PRESERVE (R). Then PRESIDENT. Then PRESS before PRESSURE (shorter first).', 'E-এর শব্দ: PRESENT (N) আগে, PRESERVE (R) পরে। তারপর PRESIDENT। তারপর PRESS, শেষে PRESSURE (ছোটোটি আগে)।'),
            t('Numbers in that order: 3, 5, 1, 2, 4.', 'ওই ক্রমে নম্বর: 3, 5, 1, 2, 4।'),
          ],
          answer: t('3, 5, 1, 2, 4', 'উত্তর: 3, 5, 1, 2, 4'),
        },
        {
          question: t('Which word can be formed from the letters of EXAMINATION: MOTION, TRAIN, NATION or TAXES?', 'EXAMINATION-এর বর্ণ দিয়ে কোন শব্দটি গঠন করা যায়: MOTION, TRAIN, NATION না TAXES?'),
          steps: [
            t('EXAMINATION has E, X, A×2, M, I×2, N×2, T, O.', 'EXAMINATION-এ আছে E, X, A×2, M, I×2, N×2, T, O।'),
            t('MOTION needs two O\'s (only one). TRAIN needs R (none). TAXES needs S (none).', 'MOTION-এ দুটি O লাগে (আছে একটি)। TRAIN-এ R লাগে (নেই)। TAXES-এ S লাগে (নেই)।'),
            t('NATION needs N×2, A, T, I, O: all available.', 'NATION-এ লাগে N×2, A, T, I, O: সবই আছে।'),
          ],
          answer: t('NATION', 'উত্তর: NATION'),
        },
        {
          question: t('R 4 @ E K 7 # B 3 U % M 9 & A 2. How many consonants are immediately followed by a number?', 'R 4 @ E K 7 # B 3 U % M 9 & A 2। কতগুলি ব্যঞ্জনবর্ণের ঠিক পরে একটি সংখ্যা আছে?'),
          steps: [
            t('Consonants: R, K, B, M. Each is followed by 4, 7, 3, 9.', 'ব্যঞ্জনবর্ণ: R, K, B, M। প্রত্যেকটির পরে আছে 4, 7, 3, 9।'),
            t('A 2 does not count: A is a vowel. E and U are followed by K and % (not numbers).', 'A 2 গোনা হবে না: A স্বরবর্ণ। E ও U-এর পরে আছে K ও % (সংখ্যা নয়)।'),
          ],
          answer: t('4', 'উত্তর: 4'),
        },
      ],
    },
    // ─────────────────────────── ADVANCED (difficulty 4-5) ───────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('When the alphabet is changed', 'যখন বর্ণমালা বদলে দেওয়া হয়'),
          body: t(
            r`Harder questions first change the alphabet:

- written in **reverse** (Z Y X ... A),
- only the **first half** (A to M) or **second half** (N to Z) reversed,
- every second letter **removed** (A C E G ... Y, only 13 letters).

The add/subtract rule still works, but **only inside the new order**. Write the new order (at least the part you need) and count in it. The line may now be shorter than 26, so "from the right" means (length + 1 − k).`,
            r`কঠিন প্রশ্নে আগে বর্ণমালা বদলে দেওয়া হয়:

- **উল্টো** ক্রমে লেখা (Z Y X ... A),
- শুধু **প্রথম অর্ধেক** (A থেকে M) বা **দ্বিতীয় অর্ধেক** (N থেকে Z) উল্টো,
- একটি করে বর্ণ **বাদ** (A C E G ... Y, মোট 13টি বর্ণ)।

যোগ/বিয়োগের নিয়ম তখনও খাটে, কিন্তু **কেবল নতুন ক্রমের ভিতরে**। নতুন ক্রমটি (অন্তত দরকারি অংশ) লিখে তাতে গোনো। সারি এখন 26-এর চেয়ে ছোটো হতে পারে, তাই "ডান দিক থেকে kতম" মানে (দৈর্ঘ্য + 1 − k)তম।`,
          ),
        },
        {
          heading: t('Letter pairs inside a word', 'শব্দের ভিতরে বর্ণ-জোড়া'),
          body: t(
            r`"How many pairs of letters in GARDEN have as many letters between them in the word as in the alphabet?"

1. Write positions under the word: G7 A1 R18 D4 E5 N14.
2. Take each letter and compare it with the letters **after** it. With the very next letter the positions must differ by 1; with the one after that by 2; and so on.
3. Count pairs in **both directions**: DE (5 − 4 = 1, forward) and GD (3 apart in the word, 7 − 4 = 3, backward).

GARDEN has **2** such pairs.`,
            r`"GARDEN শব্দে এমন কতগুলি বর্ণ-জোড়া আছে, যাদের মাঝে শব্দে যতগুলি বর্ণ, বর্ণমালাতেও ততগুলি?"

1. শব্দের নিচে অবস্থান লেখো: G7 A1 R18 D4 E5 N14।
2. প্রতিটি বর্ণ নিয়ে তার **পরের** বর্ণগুলির সঙ্গে তুলনা করো। ঠিক পরের বর্ণের সঙ্গে অবস্থানের পার্থক্য 1 হতে হবে; তার পরেরটির সঙ্গে 2; এভাবে।
3. **দুই দিকের** জোড়াই গোনো: DE (5 − 4 = 1, সামনের দিকে) আর GD (শব্দে দূরত্ব 3, 7 − 4 = 3, পিছনের দিকে)।

GARDEN-এ এমন জোড়া **2**টি।`,
          ),
        },
        {
          heading: t('Two conditions and positions in an arrangement', 'বিন্যাসে দুটি শর্ত ও অবস্থান'),
          body: t(
            r`"How many numbers are **immediately preceded by a consonant and immediately followed by a symbol**?" Both conditions must hold for the same number. Find the numbers with a consonant before them first, then keep only those with a symbol after them.

Position questions on an arrangement use the same add/subtract rule as the alphabet, with the line's own length. If some elements are **removed** first (say all symbols), write the shorter line again before counting.`,
            r`"কতগুলি সংখ্যার **ঠিক আগে একটি ব্যঞ্জনবর্ণ এবং ঠিক পরে একটি চিহ্ন** আছে?" একই সংখ্যার ক্ষেত্রে দুটি শর্তই মানতে হবে। আগে সেই সংখ্যাগুলি খোঁজো যাদের আগে ব্যঞ্জনবর্ণ আছে, তারপর তাদের মধ্যে শুধু সেগুলি রাখো যাদের পরে চিহ্ন আছে।

বিন্যাসের অবস্থানের প্রশ্নে বর্ণমালার মতোই যোগ/বিয়োগের নিয়ম, তবে সারির নিজের দৈর্ঘ্য ধরে। আগে কিছু উপাদান **বাদ** দিতে বললে (ধরো সব চিহ্ন), ছোটো সারিটি আবার লিখে তারপর গোনো।`,
          ),
        },
      ],
      examples: [
        {
          question: t('If the first half of the alphabet (A to M) is written in reverse order, which letter will be the 4th to the right of the 10th letter from the left?', 'বর্ণমালার প্রথম অর্ধেক (A থেকে M) উল্টো ক্রমে লিখলে, বাঁ দিক থেকে 10ম বর্ণের ডান দিকে 4র্থ বর্ণ কোনটি হবে?'),
          steps: [
            t('New order: M L K J I H G F E D C B A N O P ... Z.', 'নতুন ক্রম: M L K J I H G F E D C B A N O P ... Z।'),
            t('From the left, move right: add, 10 + 4 = 14th from the left.', 'বাঁ থেকে শুরু, ডানে সরা: যোগ, বাঁ দিক থেকে 10 + 4 = 14তম।'),
            t('The first 13 places are M ... A, so the 14th is N.', 'প্রথম 13টি স্থানে M ... A, তাই 14তম হল N।'),
          ],
          answer: t('N', 'উত্তর: N'),
        },
        {
          question: t('If the alphabet is written in reverse order (Z to A), which letter will be the 6th to the left of the 8th letter from the left?', 'বর্ণমালাকে উল্টো ক্রমে (Z থেকে A) লিখলে, বাঁ দিক থেকে 8ম বর্ণের বাঁ দিকে 6ষ্ঠ বর্ণ কোনটি হবে?'),
          steps: [
            t('New order: Z Y X W V U T S ... A.', 'নতুন ক্রম: Z Y X W V U T S ... A।'),
            t('From the left, move left: same direction, subtract: 8 − 6 = 2nd from the left.', 'বাঁ থেকে শুরু, বাঁয়ে সরা: একই দিক, বিয়োগ: বাঁ দিক থেকে 8 − 6 = 2য়।'),
            t('The 2nd letter of Z Y X ... is Y.', 'Z Y X ... ক্রমের 2য় বর্ণ হল Y।'),
          ],
          answer: t('Y', 'উত্তর: Y'),
        },
        {
          question: t('If every second letter of the alphabet is removed, starting with B (so A, C, E, ..., Y are left), which letter will be the 3rd to the right of the 5th letter from the left?', 'বর্ণমালা থেকে B দিয়ে শুরু করে একটি করে বর্ণ বাদ দিলে (অর্থাৎ A, C, E, ..., Y থাকে), বাঁ দিক থেকে 5ম বর্ণের ডান দিকে 3য় বর্ণ কোনটি হবে?'),
          steps: [
            t('New line: A C E G I K M O Q S U W Y (13 letters).', 'নতুন সারি: A C E G I K M O Q S U W Y (13টি বর্ণ)।'),
            t('5 + 3 = 8th from the left of this line.', 'এই সারিতে বাঁ দিক থেকে 5 + 3 = 8তম।'),
            t('A, C, E, G, I, K, M, O: the 8th is O.', 'A, C, E, G, I, K, M, O: 8তম হল O।'),
          ],
          answer: t('O', 'উত্তর: O'),
        },
        {
          question: t('How many pairs of letters in the word UNIFORM have as many letters between them in the word as in the alphabet (both directions)?', 'UNIFORM শব্দে এমন কতগুলি বর্ণ-জোড়া আছে, যাদের মাঝে শব্দে যতগুলি বর্ণ, বর্ণমালাতেও ততগুলি (দুই দিকেই)?'),
          steps: [
            t('Positions: U21 N14 I9 F6 O15 R18 M13.', 'অবস্থান: U21 N14 I9 F6 O15 R18 M13।'),
            t('N and R are 4 apart in the word, and 18 − 14 = 4. I and M are 4 apart, and 13 − 9 = 4.', 'শব্দে N ও R-এর দূরত্ব 4, আর 18 − 14 = 4। I ও M-এর দূরত্ব 4, আর 13 − 9 = 4।'),
            t('O and M are 2 apart, and 15 − 13 = 2 (backward). No other pair works.', 'O ও M-এর দূরত্ব 2, আর 15 − 13 = 2 (পিছনের দিকে)। আর কোনো জোড়া মেলে না।'),
          ],
          answer: t('3', 'উত্তর: 3'),
        },
        {
          question: t('D 5 @ K 2 E 8 # P 6 7 % H 3 © U 4 & L. How many numbers are immediately preceded by a consonant and immediately followed by a symbol?', 'D 5 @ K 2 E 8 # P 6 7 % H 3 © U 4 & L। কতগুলি সংখ্যার ঠিক আগে একটি ব্যঞ্জনবর্ণ এবং ঠিক পরে একটি চিহ্ন আছে?'),
          steps: [
            t('Numbers with a consonant just before: 5 (D), 2 (K), 6 (P), 3 (H).', 'ঠিক আগে ব্যঞ্জনবর্ণ আছে এমন সংখ্যা: 5 (D), 2 (K), 6 (P), 3 (H)।'),
            t('Symbol just after? 5 → @ yes; 2 → E no; 6 → 7 no; 3 → © yes.', 'ঠিক পরে চিহ্ন? 5 → @ হ্যাঁ; 2 → E না; 6 → 7 না; 3 → © হ্যাঁ।'),
          ],
          answer: t('2', 'উত্তর: 2'),
        },
        {
          question: t('R 4 @ E K 7 # B 3 U % M 9 & A 2. If all the symbols are removed, which element will be the 5th from the right end?', 'R 4 @ E K 7 # B 3 U % M 9 & A 2। সব চিহ্ন বাদ দিলে ডান প্রান্ত থেকে 5ম উপাদান কোনটি হবে?'),
          steps: [
            t('Without symbols: R 4 E K 7 B 3 U M 9 A 2.', 'চিহ্ন বাদ দিলে: R 4 E K 7 B 3 U M 9 A 2।'),
            t('From the right: 2, A, 9, M, U. The 5th is U.', 'ডান দিক থেকে: 2, A, 9, M, U। 5ম হল U।'),
          ],
          answer: t('U', 'উত্তর: U'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('A simple plan for every alphabet question', 'বর্ণমালার যেকোনো প্রশ্নের সহজ কৌশল'),
    sections: [
      { heading: t('1. Write EJOTY at the top', '১. ওপরে EJOTY লিখে রাখো'), body: t('Before the Reasoning section starts, write E5 J10 O15 T20 Y25 on your rough sheet. Every position is then at most 2 steps away.', 'রিজনিং অংশ শুরুর আগে রাফ খাতায় E5 J10 O15 T20 Y25 লিখে রাখো। তাহলে যেকোনো অবস্থান বড়োজোর 2 ঘর দূরে।') },
      { heading: t('2. Turn "from the right" into "from the left"', '২. "ডান দিক থেকে"-কে "বাঁ দিক থেকে"-তে বদলাও'), body: t('kth from the right = (27 − k)th from the left. In a changed or shorter line use (length + 1 − k).', 'ডান দিক থেকে kতম = বাঁ দিক থেকে (27 − k)তম। বদলানো বা ছোটো সারিতে (দৈর্ঘ্য + 1 − k) নাও।') },
      { heading: t('3. Directions: different add, same subtract', '৩. দিক: আলাদা হলে যোগ, একই হলে বিয়োগ'), body: t('"From the left ... to the right" → add. "From the left ... to the left" → subtract. The answer is counted from the starting end.', '"বাঁ দিক থেকে ... ডানে" → যোগ। "বাঁ দিক থেকে ... বাঁয়ে" → বিয়োগ। উত্তর গোনা হয় শুরুর প্রান্ত থেকে।') },
      { heading: t('4. Write the new order if the alphabet is changed', '৪. বর্ণমালা বদলালে নতুন ক্রম লেখো'), body: t('Reversed, half reversed or thinned out: never use normal positions. Write the part you need and count.', 'উল্টো, অর্ধেক উল্টো বা বর্ণ বাদ: কখনও সাধারণ অবস্থান নিয়ো না। দরকারি অংশটি লিখে গোনো।') },
      { heading: t('5. Check against the options', '৫. বিকল্পের সঙ্গে মিলিয়ে নাও'), body: t('Wrong options are usually one letter off (counting the starting letter) or from the wrong end. If your answer sits between two neighbouring options, recount once.', 'ভুল বিকল্পগুলি সাধারণত এক ঘর সরে থাকে (শুরুর বর্ণটিও গোনা) বা ভুল প্রান্ত থেকে গোনা। তোমার উত্তরের দুই পাশের বর্ণও বিকল্পে থাকলে একবার আবার গুনে নাও।') },
    ],
  },
  practice: {
    question: t('Which letter is the 6th to the left of the 20th letter from the left end of the alphabet?', 'বর্ণমালার বাঁ দিক থেকে 20তম বর্ণের বাঁ দিকে 6ষ্ঠ বর্ণ কোনটি?'),
    steps: [
      t('From the left, move left: same direction, subtract: 20 − 6 = 14.', 'বাঁ থেকে শুরু, বাঁয়ে সরা: একই দিক, বিয়োগ: 20 − 6 = 14।'),
      t('14th letter: O = 15, so 14 is N.', '14তম বর্ণ: O = 15, তাই 14 হল N।'),
    ],
    answer: t('N', 'উত্তর: N'),
  },
  rules: [
    {
      label: t('EJOTY anchors', 'EJOTY খুঁটি'),
      latex: r`E = 5,\; J = 10,\; O = 15,\; T = 20,\; Y = 25`,
      explain: t('Jump to the nearest anchor and count a step or two.', 'সবচেয়ে কাছের খুঁটিতে গিয়ে এক-দুই ঘর গোনো।'),
    },
    {
      label: t('Reverse position and opposite letter', 'বিপরীত অবস্থান ও বিপরীত বর্ণ'),
      latex: r`\text{reverse}(n) = 27 - n`,
      explain: t('Position from Z, the kth letter from the right, and the opposite letter all use 27 − n.', 'Z থেকে অবস্থান, ডান দিক থেকে kতম বর্ণ, আর বিপরীত বর্ণ: সবেতেই 27 − n।'),
    },
    {
      label: t('Letters between and the middle letter', 'মাঝের বর্ণ ও ঠিক মাঝখানের বর্ণ'),
      latex: r`\text{between} = b - a - 1,\qquad \text{middle} = \dfrac{a + b}{2}`,
      explain: t('Subtract 1 because the two end letters are not "between".', '1 বাদ দাও, কারণ দুই প্রান্তের বর্ণ দুটি "মধ্যে" পড়ে না।'),
    },
    {
      label: t('kth to the right/left of the nth', 'nতম বর্ণের ডানে/বাঁয়ে kতম'),
      latex: r`\text{different directions: } n + k,\qquad \text{same direction: } n - k`,
      explain: t('Counted from the same end you started from.', 'যে প্রান্ত থেকে শুরু, সেখান থেকেই গোনা।'),
    },
    {
      label: t('Dictionary order', 'অভিধানের ক্রম'),
      explain: t('The first letter that differs decides; a word that is the start of a longer word comes first.', 'প্রথম যে বর্ণে অমিল, সেটিই ঠিক করে; যে শব্দ লম্বা শব্দের শুরুর অংশ, সেটি আগে আসে।'),
    },
  ],
  tips: [
    t('Use 27 − n, not 26 − n, when counting from the Z end.', 'Z-এর দিক থেকে গুনলে 27 − n নাও, 26 − n নয়।'),
    t('"Letters between" is one less than the difference of positions.', '"মাঝের বর্ণ" অবস্থানের পার্থক্যের চেয়ে একটি কম।'),
    t('Never count the starting letter as the first step when moving right or left.', 'ডানে বা বাঁয়ে সরার সময় শুরুর বর্ণটিকে প্রথম ধাপ হিসেবে গুনো না।'),
    t('"Followed by" means just after; "preceded by" means just before. Read it twice.', '"ঠিক পরে" মানে একেবারে পরে; "ঠিক আগে" মানে একেবারে আগে। দুবার পড়ে নাও।'),
    t('In letter-pair questions, count backward pairs too unless the question says "forward only".', 'বর্ণ-জোড়ার প্রশ্নে "শুধু সামনের দিকে" না বললে পিছনের দিকের জোড়াও গোনো।'),
  ],
};
