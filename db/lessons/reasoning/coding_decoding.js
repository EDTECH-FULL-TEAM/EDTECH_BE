'use strict';

// Chapter lesson: Coding-Decoding. Format: see ../validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'coding_decoding',
  title: t('Coding-Decoding', 'কোডিং-ডিকোডিং'),
  emoji: '🔐',
  intro: t(
    'A code is a secret way of writing: CAT may become DBU, or "pit na sa" may mean "sun is hot". Coding means turning a word into its code; decoding means turning the code back. You only need to find the hidden rule and use it again.',
    'কোড মানে গোপন ভাষায় লেখা: CAT হয়ে যেতে পারে DBU, বা "pit na sa" মানে হতে পারে "sun is hot"। শব্দকে কোডে বদলানো হল কোডিং, আর কোড থেকে আসল শব্দ বের করা হল ডিকোডিং। কাজ একটাই: লুকোনো নিয়মটা খুঁজে বের করে আবার প্রয়োগ করা।',
  ),
  levels: [
    // ─────────────────────────── BASIC ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('Letters have numbers: the position table', 'প্রতিটি বর্ণের একটা নম্বর আছে: স্থান-সারণি'),
          body: t(
            r`Almost every coding question works on the **English alphabet**, so first learn the position of each letter:

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| **N** | **O** | **P** | **Q** | **R** | **S** | **T** | **U** | **V** | **W** | **X** | **Y** | **Z** |
| 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 |

**EJOTY trick:** E = 5, J = 10, O = 15, T = 20, Y = 25. To find R, start from T = 20 and go back 2: R = 18. You never need to count from A.`,
            r`কোডের প্রশ্নে শব্দগুলো **ইংরেজিতেই** থাকে, কারণ নিয়মটা ইংরেজি বর্ণমালার ওপর চলে। তাই বাংলায় পড়লেও CAT, DOG-এর মতো শব্দ ইংরেজি বর্ণেই লিখবে। প্রথমে প্রতিটি বর্ণের স্থান (নম্বর) শিখে নাও:

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| **N** | **O** | **P** | **Q** | **R** | **S** | **T** | **U** | **V** | **W** | **X** | **Y** | **Z** |
| 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 |

**EJOTY কৌশল:** E = 5, J = 10, O = 15, T = 20, Y = 25। R খুঁজতে T = 20 থেকে 2 ঘর পিছোও: R = 18। A থেকে গোনার দরকারই নেই।`,
          ),
        },
        {
          heading: t('Opposite letters: pairs that add to 27', 'বিপরীত বর্ণ: যাদের যোগফল 27'),
          body: t(
            r`Fold the alphabet in the middle. A sits on Z, B on Y, and so on. These are **opposite letters**:

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z | Y | X | W | V | U | T | S | R | Q | P | O | N |

Each pair adds to $27$ (A $1$ + Z $26$ = $27$). So the opposite of a letter at position $n$ is the letter at $27 - n$.

Easy ways to remember: **BY**, **DEW** (D-W), **GT** road, **HS** (High School), **IR** (Indian Railways), **KP** (Kolkata Police), **LO**, **MN** (man).`,
            r`বর্ণমালাটা মাঝখান থেকে ভাঁজ করো। A পড়বে Z-এর ওপর, B পড়বে Y-এর ওপর, এভাবে চলবে। এদের বলে **বিপরীত বর্ণ**:

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z | Y | X | W | V | U | T | S | R | Q | P | O | N |

প্রতিটি জোড়ার যোগফল $27$ (A $1$ + Z $26$ = $27$)। তাই $n$ নম্বর বর্ণের বিপরীত বর্ণটি থাকে $27 - n$ নম্বরে।

মনে রাখার সহজ উপায়: **BY**, **DW** (DEW), **GT** রোড, **HS** (হাই স্কুল), **IR** (ইন্ডিয়ান রেলওয়ে), **KP** (কলকাতা পুলিশ), **LO**, **MN** (MAN)।`,
          ),
        },
        {
          heading: t('Shifting letters forward and backward', 'বর্ণ সামনে-পিছনে সরানো'),
          body: t(
            r`In a **shift code**, every letter moves the same number of steps.

- **+1**: A → B, C → D. **+2**: A → C. **−1**: D → C.
- Find the shift by subtracting positions: code letter − word letter.
- **Wrap-around:** the alphabet is a circle. After Z comes A again, and before A comes Z. So Y + 3 = B, and B − 3 = Y.
- Simple rule for wrap: if the answer is more than $26$, subtract $26$; if it is $0$ or less, add $26$.

Other easy codes: write the word **backwards** (LEMON → NOMEL), or turn it into **numbers** (CAB → 3, 1, 2).`,
            r`**সরণ কোডে** প্রতিটি বর্ণ একই সংখ্যক ঘর সরে।

- **+1**: A → B, C → D। **+2**: A → C। **−1**: D → C।
- সরণ বের করতে স্থান বিয়োগ করো: কোড-বর্ণ − আসল বর্ণ।
- **ঘুরে আসা (wrap-around):** বর্ণমালা একটা বৃত্তের মতো। Z-এর পরে আবার A, আর A-এর আগে Z। তাই Y + 3 = B, আর B − 3 = Y।
- সহজ হিসেব: যোগ করে $26$-এর বেশি হলে $26$ বাদ দাও; বিয়োগ করে $0$ বা তার কম হলে $26$ যোগ করো।

আরও দুটো সহজ কোড: শব্দটা **উল্টো** করে লেখা (LEMON → NOMEL), বা **সংখ্যায়** বদলানো (CAB → 3, 1, 2)।`,
          ),
        },
      ],
      examples: [
        {
          question: t('What is the position number of R in the English alphabet?', 'ইংরেজি বর্ণমালায় R-এর স্থান-সংখ্যা কত?'),
          given: t('The letter R; the EJOTY anchors E = 5, J = 10, O = 15, T = 20, Y = 25.', 'বর্ণ R; EJOTY-এর খুঁটি E = 5, J = 10, O = 15, T = 20, Y = 25।'),
          find: t('The position of R.', 'R-এর স্থান।'),
          method: t('Start from the nearest EJOTY letter and count the small gap.', 'সবচেয়ে কাছের EJOTY বর্ণ থেকে শুরু করে ছোটো ফাঁকটুকু গোনো।'),
          steps: [
            t('The nearest anchor is T = 20. In the alphabet, R comes 2 places before T (R, S, T).', 'সবচেয়ে কাছের খুঁটি T = 20। বর্ণমালায় R আছে T-এর 2 ঘর আগে (R, S, T)।'),
            t('So R = 20 − 2 = 18.', 'তাই R = 20 − 2 = 18।'),
          ],
          answer: t('18', 'উত্তর: 18'),
          why: t('Counting 2 steps from a known letter is faster and safer than counting 18 steps from A.', 'জানা বর্ণ থেকে 2 ঘর গোনা, A থেকে 18 ঘর গোনার চেয়ে দ্রুত আর নির্ভুল।'),
        },
        {
          question: t('What is the opposite letter of G?', 'G-এর বিপরীত বর্ণ কোনটি?'),
          given: t('Letter G, which is at position 7.', 'বর্ণ G, যার স্থান 7।'),
          find: t('The letter that pairs with G when the alphabet is folded.', 'বর্ণমালা ভাঁজ করলে G-এর জোড়া যে বর্ণ।'),
          method: t('Opposite position = 27 − position.', 'বিপরীত স্থান = 27 − স্থান।'),
          steps: [
            t('27 − 7 = 20.', 'বিপরীত স্থান = 27 − 7 = 20।'),
            t('The 20th letter is T (the EJOTY anchor).', '20 নম্বর বর্ণ হল T (EJOTY-এর খুঁটি)।'),
          ],
          answer: t('T', 'উত্তর: T'),
          why: t('G + T = 7 + 20 = 27, so they are a pair (remember "GT road").', 'G + T = 7 + 20 = 27, তাই এরা জোড়া (মনে রাখো "GT রোড")।'),
        },
        {
          question: t('Which letter is 6th to the right of the 15th letter of the English alphabet?', 'ইংরেজি বর্ণমালার 15তম বর্ণের ডানদিকে ষষ্ঠ বর্ণ কোনটি?'),
          given: t('Start at the 15th letter; move 6 places to the right.', '15তম বর্ণ থেকে শুরু; ডানদিকে 6 ঘর যেতে হবে।'),
          find: t('The letter reached.', 'যে বর্ণে পৌঁছোব।'),
          method: t('Right means add, left means subtract. Then turn the number into a letter.', 'ডানদিক মানে যোগ, বাঁদিক মানে বিয়োগ। তারপর সংখ্যাকে বর্ণে বদলাও।'),
          steps: [
            t('15 + 6 = 21.', 'ডানে যাওয়া মানে যোগ: 15 + 6 = 21।'),
            t('T = 20, so the 21st letter is U.', 'T = 20, তাই 21 নম্বর বর্ণ U।'),
          ],
          answer: t('U', 'উত্তর: U'),
          why: t('Moving right in the alphabet makes the position number bigger.', 'বর্ণমালায় ডানদিকে গেলে স্থান-সংখ্যা বাড়ে।'),
        },
        {
          question: t('If BOOK is written as CPPL, how is WORD written in that code?', 'যদি BOOK-কে CPPL লেখা হয়, তবে ওই কোডে WORD-কে কী লেখা হবে?'),
          given: t('BOOK → CPPL.', 'দেওয়া আছে: BOOK → CPPL।'),
          find: t('The code for WORD.', 'WORD-এর কোড।'),
          method: t('Write the word above its code, find the shift of each letter, then apply it.', 'শব্দের নিচে কোড লিখে প্রতিটি বর্ণের সরণ বের করো, তারপর প্রয়োগ করো।'),
          steps: [
            t('B → C, O → P, O → P, K → L: every letter moves +1.', 'B → C, O → P, O → P, K → L: প্রতিটি বর্ণ +1 সরেছে।'),
            t('W → X, O → P, R → S, D → E.', 'WORD-এ: W → X, O → P, R → S, D → E।'),
          ],
          answer: t('XPSE', 'উত্তর: XPSE'),
          why: t('The same +1 step works for all four letters of BOOK, so it is the rule.', 'BOOK-এর চারটে বর্ণেই একই +1 মেলে, তাই এটাই নিয়ম।'),
        },
        {
          question: t('If LAMP is coded as NCOR, how is DESK coded?', 'যদি LAMP-কে NCOR লেখা হয়, তবে DESK-কে কী লেখা হবে?'),
          given: t('LAMP → NCOR.', 'দেওয়া আছে: LAMP → NCOR।'),
          find: t('The code for DESK.', 'DESK-এর কোড।'),
          method: t('Subtract positions to get the shift, check it on every letter, then apply.', 'স্থান বিয়োগ করে সরণ বের করো, প্রতিটি বর্ণে মিলিয়ে নাও, তারপর প্রয়োগ করো।'),
          steps: [
            t('L(12) → N(14), A(1) → C(3), M(13) → O(15), P(16) → R(18): every letter moves +2.', 'L(12) → N(14), A(1) → C(3), M(13) → O(15), P(16) → R(18): প্রতিটি বর্ণ +2 সরেছে।'),
            t('D → F, E → G, S → U, K → M.', 'DESK-এ: D → F, E → G, S → U, K → M।'),
          ],
          answer: t('FGUM', 'উত্তর: FGUM'),
          why: t('Each code letter is exactly 2 places after the original, for all four letters.', 'চারটে বর্ণেই কোড-বর্ণ আসল বর্ণের ঠিক 2 ঘর পরে।'),
        },
        {
          question: t('If FISH is written as EHRG, how is BOAT written?', 'যদি FISH-কে EHRG লেখা হয়, তবে BOAT-কে কী লেখা হবে?'),
          given: t('FISH → EHRG.', 'দেওয়া আছে: FISH → EHRG।'),
          find: t('The code for BOAT.', 'BOAT-এর কোড।'),
          method: t('Find the shift (here it is backward) and remember that before A comes Z.', 'সরণ বের করো (এখানে পিছনের দিকে) আর মনে রাখো A-এর আগে Z।'),
          steps: [
            t('F → E, I → H, S → R, H → G: every letter moves −1.', 'F → E, I → H, S → R, H → G: প্রতিটি বর্ণ −1 সরেছে।'),
            t('B → A, O → N, A → Z (wrap-around), T → S.', 'B → A, O → N, A → Z (ঘুরে আসা), T → S।'),
          ],
          answer: t('ANZS', 'উত্তর: ANZS'),
          why: t('One step back from A goes round the circle to Z.', 'A থেকে এক ঘর পিছোলে বৃত্ত ঘুরে Z-এ পৌঁছোই।'),
        },
        {
          question: t('If BAG is coded as EDJ, how is WAX coded?', 'যদি BAG-কে EDJ লেখা হয়, তবে WAX-কে কী লেখা হবে?'),
          given: t('BAG → EDJ.', 'দেওয়া আছে: BAG → EDJ।'),
          find: t('The code for WAX.', 'WAX-এর কোড।'),
          method: t('Find the shift; if a position goes past 26, subtract 26.', 'সরণ বের করো; স্থান 26 পেরিয়ে গেলে 26 বাদ দাও।'),
          steps: [
            t('B(2) → E(5), A(1) → D(4), G(7) → J(10): every letter moves +3.', 'B(2) → E(5), A(1) → D(4), G(7) → J(10): প্রতিটি বর্ণ +3 সরেছে।'),
            t('W(23) + 3 = 26 = Z; A(1) + 3 = 4 = D; X(24) + 3 = 27, and 27 − 26 = 1 = A.', 'W(23) + 3 = 26 = Z; A(1) + 3 = 4 = D; X(24) + 3 = 27, আর 27 − 26 = 1 = A।'),
          ],
          answer: t('ZDA', 'উত্তর: ZDA'),
          why: t('After Z the alphabet starts again at A: X, Y, Z, A is three steps.', 'Z-এর পরে বর্ণমালা আবার A থেকে শুরু: X থেকে Y, Z, A হল তিন ঘর।'),
        },
        {
          question: t('If CUP is coded as XFK, how is GOD coded?', 'যদি CUP-কে XFK লেখা হয়, তবে GOD-কে কী লেখা হবে?'),
          given: t('CUP → XFK.', 'দেওয়া আছে: CUP → XFK।'),
          find: t('The code for GOD.', 'GOD-এর কোড।'),
          method: t('The shifts are not equal, so test opposite letters: do the positions add to 27?', 'সরণগুলো সমান নয়, তাই বিপরীত বর্ণ পরখ করো: স্থানের যোগফল কি 27?'),
          steps: [
            t('C(3) + X(24) = 27, U(21) + F(6) = 27, P(16) + K(11) = 27: opposite-letter code.', 'C(3) + X(24) = 27, U(21) + F(6) = 27, P(16) + K(11) = 27: বিপরীত বর্ণের কোড।'),
            t('G ↔ T, O ↔ L, D ↔ W, in the same order.', 'একই ক্রমে G ↔ T, O ↔ L, D ↔ W।'),
          ],
          answer: t('TLW', 'উত্তর: TLW'),
          why: t('Every letter was swapped with its partner from the other end of the alphabet; the order of letters stays the same.', 'প্রতিটি বর্ণকে বর্ণমালার উল্টো প্রান্তের জোড়া দিয়ে বদলানো হয়েছে; বর্ণের ক্রম একই থাকে।'),
        },
        {
          question: t('If LEMON is written as NOMEL, how is TIGER written?', 'যদি LEMON-কে NOMEL লেখা হয়, তবে TIGER-কে কী লেখা হবে?'),
          given: t('LEMON → NOMEL.', 'দেওয়া আছে: LEMON → NOMEL।'),
          find: t('The code for TIGER.', 'TIGER-এর কোড।'),
          method: t('The code uses the same letters, so look at the order, not at shifts.', 'কোডে একই বর্ণ আছে, তাই সরণ নয়, ক্রম দেখো।'),
          steps: [
            t('Read LEMON from the end: N, O, M, E, L. The word is simply reversed.', 'LEMON শেষ থেকে পড়ো: N, O, M, E, L। শব্দটা শুধু উল্টো করে লেখা।'),
            t('TIGER from the end: R, E, G, I, T.', 'TIGER শেষ থেকে: R, E, G, I, T।'),
          ],
          answer: t('REGIT', 'উত্তর: REGIT'),
          why: t('No letter changed; only the order was turned back to front.', 'কোনো বর্ণ বদলায়নি; শুধু ক্রমটা সামনে-পিছনে উল্টে গেছে।'),
        },
        {
          question: t('If ACE = 9, then BIG = ?', 'যদি ACE = 9 হয়, তবে BIG = কত?'),
          given: t('ACE = 9.', 'দেওয়া আছে: ACE = 9।'),
          find: t('The number for BIG.', 'BIG-এর সংখ্যা।'),
          method: t('Write the positions and test the simplest rule: add them.', 'স্থানগুলো লিখে সবচেয়ে সহজ নিয়ম পরখ করো: যোগ।'),
          steps: [
            t('A = 1, C = 3, E = 5, and 1 + 3 + 5 = 9. Rule: sum of positions.', 'A = 1, C = 3, E = 5, আর 1 + 3 + 5 = 9। নিয়ম: স্থানের যোগফল।'),
            t('B = 2, I = 9, G = 7, so 2 + 9 + 7 = 18.', 'B = 2, I = 9, G = 7, তাই 2 + 9 + 7 = 18।'),
          ],
          answer: t('18', 'উত্তর: 18'),
          why: t('Adding the positions gives exactly 9 for ACE, so the same rule gives 18 for BIG.', 'স্থান যোগ করে ACE-এর জন্য ঠিক 9 আসে, তাই একই নিয়মে BIG = 18।'),
        },
        {
          question: t('If CAB is coded as 312, how is BED coded?', 'যদি CAB-কে 312 লেখা হয়, তবে BED-কে কী লেখা হবে?'),
          given: t('CAB → 312.', 'দেওয়া আছে: CAB → 312।'),
          find: t('The number code for BED.', 'BED-এর সংখ্যা-কোড।'),
          method: t('Compare with the positions: are they added, or written side by side?', 'স্থানের সঙ্গে মেলাও: যোগ হয়েছে, না পাশাপাশি লেখা হয়েছে?'),
          steps: [
            t('C = 3, A = 1, B = 2. The sum is 6, not 312; but "3", "1", "2" side by side make 312.', 'C = 3, A = 1, B = 2। যোগফল 6, 312 নয়; কিন্তু "3", "1", "2" পাশাপাশি লিখলে 312।'),
            t('B = 2, E = 5, D = 4, written side by side: 254.', 'B = 2, E = 5, D = 4, পাশাপাশি লিখলে: 254।'),
          ],
          answer: t('254', 'উত্তর: 254'),
          why: t('Each digit is one letter’s position, in the same order as the word.', 'প্রতিটি অঙ্ক একটা বর্ণের স্থান, শব্দের ক্রমেই বসানো।'),
        },
      ],
    },
    // ─────────────────────── INTERMEDIATE ───────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Mixed shifts', 'মিশ্র সরণ'),
          body: t(
            r`Sometimes the shift is not the same for every letter. Write the shift under each letter and look for a pattern:

- **Alternate:** $+1, -1, +1, -1, \ldots$ (odd places go forward, even places go back).
- **Increasing:** $+1, +2, +3, \ldots$ (each letter moves one step more than the one before).
- **Vowels and consonants:** for example, vowels move $+1$ and consonants move $-1$.

Never guess the rule from the first letter alone. Check it on at least the first **two** letters and the **last** letter.`,
            r`কখনও প্রতিটি বর্ণের সরণ সমান হয় না। প্রতিটি বর্ণের নিচে সরণ লিখে নকশাটা খোঁজো:

- **পর্যায়ক্রমে:** $+1, -1, +1, -1, \ldots$ (বিজোড় ঘরের বর্ণ সামনে, জোড় ঘরের বর্ণ পিছনে)।
- **ক্রমশ বাড়ছে:** $+1, +2, +3, \ldots$ (প্রতিটি বর্ণ আগেরটার চেয়ে এক ঘর বেশি সরে)।
- **স্বরবর্ণ ও ব্যঞ্জনবর্ণ আলাদা:** যেমন vowel (A, E, I, O, U) $+1$, consonant $-1$।

শুধু প্রথম বর্ণ দেখে নিয়ম ধরে নিও না। অন্তত প্রথম **দুটো** আর **শেষ** বর্ণে মিলিয়ে দেখো।`,
          ),
        },
        {
          heading: t('Rearranging letters', 'বর্ণ সাজিয়ে কোড'),
          body: t(
            r`If the code has **exactly the same letters** as the word, nothing was shifted; the letters were only moved around. Common ways:

- Whole word reversed: TIGER → REGIT.
- **Each half reversed:** MAR|KET → RAM|TEK.
- **Pairs swapped:** GA|RD|EN → AG|DR|NE.
- Reverse and then shift: two steps one after the other.

Split the word with small lines (|) and watch what happens to each part.`,
            r`কোডে যদি শব্দের **হুবহু একই বর্ণ** থাকে, তাহলে কিছু সরানো হয়নি; শুধু বর্ণগুলোর জায়গা বদলেছে। সাধারণ ধরন:

- পুরো শব্দ উল্টো: TIGER → REGIT।
- **দুই অর্ধেক আলাদা করে উল্টো:** MAR|KET → RAM|TEK।
- **জোড়ায় জোড়ায় অদলবদল:** GA|RD|EN → AG|DR|NE।
- আগে উল্টো, তারপর সরণ: পরপর দুটো ধাপ।

ছোটো দাগ (|) দিয়ে শব্দটা ভাগ করো আর দেখো প্রতিটি ভাগের কী হল।`,
          ),
        },
        {
          heading: t('Number coding and substitution', 'সংখ্যা-কোড ও প্রতিস্থাপন'),
          body: t(
            r`**Number codes** — test these rules in order until one gives exactly the given number:
1. Sum of positions.  2. Positions side by side.  3. Reverse positions (Z = 1, A = 26, that is $27 - n$).  4. A simple formula on each letter, such as $2n + 1$.

**Substitution** ("sky is called sea"): first answer the question in real life, then find that real word on the **left** of "is called". The word on the right is the answer.`,
            r`**সংখ্যা-কোড** — এই নিয়মগুলো পরপর পরখ করো, যেটায় ঠিক দেওয়া সংখ্যাটা আসে সেটাই নিয়ম:
1. স্থানের যোগফল।  2. স্থান পাশাপাশি লেখা।  3. উল্টো স্থান (Z = 1, A = 26, অর্থাৎ $27 - n$)।  4. প্রতিটি বর্ণে একটা সহজ সূত্র, যেমন $2n + 1$।

**প্রতিস্থাপন** ("sky-কে sea বলা হয়"): আগে প্রশ্নের আসল উত্তরটা ভাবো, তারপর সেই আসল শব্দটা "বলা হয়"-এর **বাঁদিকে** খোঁজো। ডানদিকের শব্দটাই উত্তর। শব্দগুলো ইংরেজিতেই থাকবে, উত্তরও ইংরেজি শব্দে দেবে।`,
          ),
        },
      ],
      examples: [
        {
          question: t('If HAND is written as IZOC, how is FOOT written?', 'যদি HAND-কে IZOC লেখা হয়, তবে FOOT-কে কী লেখা হবে?'),
          steps: [
            t('H → I (+1), A → Z (−1, wrap), N → O (+1), D → C (−1): the shift alternates +1, −1.', 'H → I (+1), A → Z (−1, ঘুরে আসা), N → O (+1), D → C (−1): সরণ পর্যায়ক্রমে +1, −1।'),
            t('F + 1 = G, O − 1 = N, O + 1 = P, T − 1 = S.', 'FOOT-এ: F + 1 = G, O − 1 = N, O + 1 = P, T − 1 = S।'),
          ],
          answer: t('GNPS', 'উত্তর: GNPS'),
        },
        {
          question: t('If SMILE is coded as TOLPJ, how is RIVER coded?', 'যদি SMILE-কে TOLPJ লেখা হয়, তবে RIVER-কে কী লেখা হবে?'),
          steps: [
            t('S → T (+1), M → O (+2), I → L (+3), L → P (+4), E → J (+5): the shift grows by 1 each time.', 'S → T (+1), M → O (+2), I → L (+3), L → P (+4), E → J (+5): সরণ প্রতিবার 1 করে বাড়ছে।'),
            t('R + 1 = S, I + 2 = K, V + 3 = Y, E + 4 = I, R + 5 = W.', 'RIVER-এ: R + 1 = S, I + 2 = K, V + 3 = Y, E + 4 = I, R + 5 = W।'),
          ],
          answer: t('SKYIW', 'উত্তর: SKYIW'),
        },
        {
          question: t('If MARKET is written as RAMTEK, how is SILVER written?', 'যদি MARKET-কে RAMTEK লেখা হয়, তবে SILVER-কে কী লেখা হবে?'),
          steps: [
            t('Same letters, new order. Split: MAR | KET → RAM | TEK. Each half is reversed.', 'একই বর্ণ, নতুন ক্রম। ভাগ করো: MAR | KET → RAM | TEK। প্রতিটি অর্ধেক উল্টো।'),
            t('SIL | VER → LIS | REV.', 'একইভাবে SIL | VER → LIS | REV।'),
          ],
          answer: t('LISREV', 'উত্তর: LISREV'),
        },
        {
          question: t('If GARDEN is written as AGDRNE, how is SCHOOL written?', 'যদি GARDEN-কে AGDRNE লেখা হয়, তবে SCHOOL-কে কী লেখা হবে?'),
          steps: [
            t('Split into pairs: GA | RD | EN → AG | DR | NE. The two letters of each pair swap places.', 'জোড়ায় ভাগ করো: GA | RD | EN → AG | DR | NE। প্রতিটি জোড়ার দুটো বর্ণ জায়গা বদলেছে।'),
            t('SC | HO | OL → CS | OH | LO.', 'একইভাবে SC | HO | OL → CS | OH | LO।'),
          ],
          answer: t('CSOHLO', 'উত্তর: CSOHLO'),
        },
        {
          question: t('If TAP is coded as QBU, how is RAT coded?', 'যদি TAP-কে QBU লেখা হয়, তবে RAT-কে কী লেখা হবে?'),
          steps: [
            t('The shifts T → Q, A → B, P → U are −3, +1, +5: no pattern. Reverse first: TAP → PAT. Now P → Q, A → B, T → U: each +1.', 'T → Q, A → B, P → U-এর সরণ −3, +1, +5: কোনো নকশা নেই। আগে উল্টো করো: TAP → PAT। এবার P → Q, A → B, T → U: প্রতিটি +1।'),
            t('RAT reversed is TAR; then +1: T → U, A → B, R → S.', 'RAT উল্টো করলে TAR; তারপর +1: T → U, A → B, R → S।'),
          ],
          answer: t('UBS', 'উত্তর: UBS'),
        },
        {
          question: t('If ACE is coded as 3, 7, 11, how is BIG coded?', 'যদি ACE-এর কোড 3, 7, 11 হয়, তবে BIG-এর কোড কী?'),
          steps: [
            t('A(1) → 3, C(3) → 7, E(5) → 11. Each number is 2 × position + 1.', 'A(1) → 3, C(3) → 7, E(5) → 11। প্রতিটি সংখ্যা = 2 × স্থান + 1।'),
            t('B(2) → 5, I(9) → 19, G(7) → 15.', 'BIG-এ: B(2) → 5, I(9) → 19, G(7) → 15।'),
          ],
          answer: t('5, 19, 15', 'উত্তর: 5, 19, 15'),
        },
        {
          question: t('If Z = 1, Y = 2, ..., A = 26, what is the value of BOX (sum of the letter values)?', 'যদি Z = 1, Y = 2, ..., A = 26 হয়, তবে BOX-এর মান (বর্ণগুলোর মানের যোগফল) কত?'),
          steps: [
            t('Reverse value = 27 − position: B = 27 − 2 = 25, O = 27 − 15 = 12, X = 27 − 24 = 3.', 'উল্টো মান = 27 − স্থান: B = 27 − 2 = 25, O = 27 − 15 = 12, X = 27 − 24 = 3।'),
            t('25 + 12 + 3 = 40.', 'যোগফল = 25 + 12 + 3 = 40।'),
          ],
          answer: t('40', 'উত্তর: 40'),
        },
        {
          question: t("If 'book' is called 'pen', 'pen' is called 'bag', 'bag' is called 'table' and 'table' is called 'chair', what do we write with?", "যদি 'book'-কে 'pen', 'pen'-কে 'bag', 'bag'-কে 'table' এবং 'table'-কে 'chair' বলা হয়, তবে আমরা কী দিয়ে লিখি?"),
          steps: [
            t('In real life we write with a pen.', 'বাস্তবে আমরা কলম (pen) দিয়ে লিখি।'),
            t("Find 'pen' on the left: 'pen' is called 'bag'.", "'pen'-কে বাঁদিকে খোঁজো: 'pen'-কে 'bag' বলা হয়।"),
          ],
          answer: t('bag', 'উত্তর: bag'),
        },
      ],
    },
    // ───────────────────────── ADVANCED ─────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Sentence coding: match common words with common codes', 'বাক্য-কোড: সাধারণ শব্দের সঙ্গে সাধারণ কোড মেলাও'),
          body: t(
            r`You get lines like "'ko mi ra' means 'red rose blooms'". The order of the codes is **not** the order of the words, so never match by position.

1. Take two sentences. Find the word that is in **both**.
2. Find the code that is in **both** coded lines. That code belongs to that word.
3. Cross out the codes you have found; what is left belongs to the remaining words.

If a word appears in only one sentence and shares it with another unknown word, its code cannot be fixed: that is the answer "cannot be determined".`,
            r`প্রশ্নে থাকে "'ko mi ra' মানে 'red rose blooms'"-এর মতো লাইন। কোডের ক্রম আর শব্দের ক্রম **এক নয়**, তাই জায়গা দেখে কখনও মিলিও না।

1. দুটো বাক্য নাও। যে শব্দটা **দুটোতেই** আছে খুঁজে বার করো।
2. দুটো কোড-লাইনে যে কোডটা **দুটোতেই** আছে খোঁজো। সেই কোডটাই ওই শব্দের।
3. যে কোডগুলো পেয়ে গেছ কেটে দাও; বাকি কোডগুলো বাকি শব্দের।

কোনো শব্দ যদি একটাই বাক্যে থাকে আর সেখানে আরেকটা অজানা শব্দও থাকে, তার কোড নিশ্চিত করা যায় না: তখন উত্তর "নির্ণয় করা যায় না"। শব্দ আর কোড দুটোই ইংরেজি অক্ষরে থাকে, বাংলায় অনুবাদ কোরো না।`,
          ),
        },
        {
          heading: t('Multi-step rules, decoding and symbols', 'কয়েক ধাপের নিয়ম, ডিকোডিং আর চিহ্ন'),
          body: t(
            r`- **Two steps:** for example, "shift +2, then reverse". Do the steps in the given order.
- **Decoding:** you get the code and must find the word. Undo the steps **in reverse order**, and turn $+$ into $-$.
- **Letter → digit/symbol:** if BRAIN = 72594, then B = 7, R = 2, A = 5 and so on. Build a small table and read new words from it.
- **Sign coding:** "+ means ×" and so on. Rewrite the whole expression with the real signs first, then use BODMAS (÷ and × before + and −).
- **Conditions:** "replace each vowel by the next letter and each consonant by the previous letter". Mark vowels first, then change.`,
            r`- **দুই ধাপ:** যেমন, "+2 সরাও, তারপর উল্টো করো"। দেওয়া ক্রমেই ধাপগুলো করো।
- **ডিকোডিং:** কোড দেওয়া, আসল শব্দ বের করতে হবে। ধাপগুলো **উল্টো ক্রমে** ফিরিয়ে দাও, আর $+$-কে $-$ করো।
- **বর্ণ → অঙ্ক/চিহ্ন:** BRAIN = 72594 হলে B = 7, R = 2, A = 5 ইত্যাদি। ছোটো একটা সারণি বানিয়ে নতুন শব্দ পড়ো।
- **চিহ্ন বদল:** "+ মানে ×" ইত্যাদি। আগে পুরো রাশিটা আসল চিহ্ন দিয়ে আবার লেখো, তারপর BODMAS (আগে ÷ ও ×, পরে + ও −)।
- **শর্তযুক্ত:** "প্রতিটি vowel-কে পরের বর্ণ আর প্রতিটি consonant-কে আগের বর্ণ দিয়ে বদলাও"। আগে vowel-গুলো চিহ্নিত করো, তারপর বদলাও।`,
          ),
        },
        {
          heading: t('Exam-speed tricks', 'পরীক্ষায় দ্রুত সমাধানের কৌশল'),
          body: t(
            r`- Check only the **first** letter of each option after finding the rule; usually two options die at once. Then check the **last** letter.
- If two letters of a pair add to $27$, think "opposite letters" immediately.
- If the code is the word's letters in a new order, skip all shift work.
- Options that are the right letters in the **wrong order** (or a shift in the **wrong direction**) are planted traps.`,
            r`- নিয়ম পেয়ে গেলে প্রতিটি বিকল্পের শুধু **প্রথম** বর্ণটা দেখো; সাধারণত দুটো বিকল্প সঙ্গে সঙ্গে বাদ যায়। তারপর **শেষ** বর্ণ দেখো।
- কোনো জোড়ার দুটো বর্ণের যোগফল $27$ হলে সঙ্গে সঙ্গে "বিপরীত বর্ণ" ভাবো।
- কোডে যদি শব্দেরই বর্ণ নতুন ক্রমে থাকে, সরণের হিসেব একদম বাদ দাও।
- যে বিকল্পে বর্ণ ঠিক কিন্তু **ক্রম ভুল** (বা সরণ **উল্টো দিকে**), সেগুলো ইচ্ছে করে রাখা ফাঁদ।`,
          ),
        },
      ],
      examples: [
        {
          question: t("In a code language, 'ko mi ra' means 'red rose blooms', 'ra tu po' means 'blooms in spring' and 'mi sa tu' means 'red in garden'. What is the code for 'rose'?", "একটি সাংকেতিক ভাষায় 'ko mi ra' মানে 'red rose blooms', 'ra tu po' মানে 'blooms in spring' এবং 'mi sa tu' মানে 'red in garden'। 'rose'-এর কোড কী?"),
          steps: [
            t("Sentences 1 and 2 share 'blooms', and their codes share 'ra'. So blooms = ra.", "1 ও 2 নম্বর বাক্যে সাধারণ শব্দ 'blooms', আর কোডে সাধারণ 'ra'। তাই blooms = ra।"),
            t("Sentences 1 and 3 share 'red', and their codes share 'mi'. So red = mi.", "1 ও 3 নম্বর বাক্যে সাধারণ শব্দ 'red', কোডে সাধারণ 'mi'। তাই red = mi।"),
            t("Sentence 1 is 'ko mi ra' = 'red rose blooms'. Remove mi (red) and ra (blooms): rose = ko.", "1 নম্বর বাক্য 'ko mi ra' = 'red rose blooms'। mi (red) আর ra (blooms) বাদ দিলে: rose = ko।"),
          ],
          answer: t('ko', 'উত্তর: ko'),
        },
        {
          question: t('If BRAIN is coded as 72594 and TRAIN as 32594, how is BAIT coded?', 'যদি BRAIN-এর কোড 72594 এবং TRAIN-এর কোড 32594 হয়, তবে BAIT-এর কোড কী?'),
          steps: [
            t('From BRAIN: B = 7, R = 2, A = 5, I = 9, N = 4. From TRAIN: T = 3 (the rest match).', 'BRAIN থেকে: B = 7, R = 2, A = 5, I = 9, N = 4। TRAIN থেকে: T = 3 (বাকিগুলো মিলে যায়)।'),
            t('BAIT: B = 7, A = 5, I = 9, T = 3.', 'BAIT-এ: B = 7, A = 5, I = 9, T = 3।'),
          ],
          answer: t('7593', 'উত্তর: 7593'),
        },
        {
          question: t("If '+' means '×', '×' means '−', '−' means '÷' and '÷' means '+', find the value of 18 − 3 + 4 ÷ 6 × 5.", "যদি '+' মানে '×', '×' মানে '−', '−' মানে '÷' এবং '÷' মানে '+' হয়, তবে 18 − 3 + 4 ÷ 6 × 5-এর মান কত?"),
          steps: [
            t(r`Rewrite with real signs: $18 \div 3 \times 4 + 6 - 5$.`, r`আসল চিহ্ন বসিয়ে লেখো: $18 \div 3 \times 4 + 6 - 5$।`),
            t(r`÷ and × first, left to right: $18 \div 3 = 6$, $6 \times 4 = 24$.`, r`আগে ÷ ও ×, বাঁ থেকে ডানে: $18 \div 3 = 6$, $6 \times 4 = 24$।`),
            t(r`$24 + 6 - 5 = 25$.`, r`শেষে $24 + 6 - 5 = 25$।`),
          ],
          answer: t('25', 'উত্তর: 25'),
        },
        {
          question: t('In the word PLANET, each vowel is replaced by the next letter and each consonant by the previous letter. What is the 4th letter from the left in the new word?', 'PLANET শব্দে প্রতিটি vowel-কে ঠিক পরের বর্ণ এবং প্রতিটি consonant-কে ঠিক আগের বর্ণ দিয়ে বদলানো হল। নতুন শব্দের বাঁদিক থেকে চতুর্থ বর্ণ কোনটি?'),
          steps: [
            t('Vowels are A and E. Consonants are P, L, N, T.', 'Vowel হল A আর E। Consonant হল P, L, N, T।'),
            t('P → O, L → K, A → B, N → M, E → F, T → S. New word: OKBMFS.', 'P → O, L → K, A → B, N → M, E → F, T → S। নতুন শব্দ: OKBMFS।'),
            t('Count from the left: O, K, B, M. The 4th letter is M.', 'বাঁদিক থেকে গোনো: O, K, B, M। চতুর্থ বর্ণ M।'),
          ],
          answer: t('M', 'উত্তর: M'),
        },
        {
          question: t('A word is coded by first moving every letter +2 and then writing the result backwards. The code is GXQN. What is the word?', 'একটি শব্দকে কোড করতে আগে প্রতিটি বর্ণ +2 সরানো হয়, তারপর ফলটা উল্টো করে লেখা হয়। কোডটি GXQN। আসল শব্দটি কী?'),
          steps: [
            t('Undo the last step first: reverse GXQN → NQXG.', 'আগে শেষ ধাপটা ফেরাও: GXQN উল্টো করলে → NQXG।'),
            t('Now undo +2 by moving −2: N → L, Q → O, X → V, G → E.', 'এবার +2 ফেরাতে −2 সরাও: N → L, Q → O, X → V, G → E।'),
            t('Check: LOVE + 2 = NQXG, reversed = GXQN. Correct.', 'যাচাই: LOVE + 2 = NQXG, উল্টো করলে GXQN। মিলে গেছে।'),
          ],
          answer: t('LOVE', 'উত্তর: LOVE'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('How to attack any coding question in under a minute', 'যেকোনো কোডের প্রশ্ন এক মিনিটের মধ্যে সমাধানের ধাপ'),
    sections: [
      {
        heading: t('1. Spot the type', '১. ধরনটা চিনে নাও'),
        body: t(
          'Look at the question once. Word → letters? Word → number? "is called"? Several short sentences? Signs like + and ×? Each type has its own method below.',
          'প্রশ্নটা একবার দেখো। শব্দ → বর্ণ? শব্দ → সংখ্যা? "বলা হয়"? কয়েকটা ছোটো বাক্য? + আর ×-এর মতো চিহ্ন? প্রতিটি ধরনের আলাদা পদ্ধতি নিচে আছে।',
        ),
      },
      {
        heading: t('2. Line up and number the letters', '২. বর্ণগুলো সাজিয়ে নম্বর বসাও'),
        body: t(
          'Write the word, and directly under it the code, letter under letter. Put the position number above each letter using EJOTY (E 5, J 10, O 15, T 20, Y 25).',
          'শব্দটা লেখো, ঠিক তার নিচে কোড, বর্ণের নিচে বর্ণ। EJOTY (E 5, J 10, O 15, T 20, Y 25) দিয়ে প্রতিটি বর্ণের ওপর স্থান-সংখ্যা বসাও।',
        ),
      },
      {
        heading: t('3. Test the rules in a fixed order', '৩. নির্দিষ্ট ক্রমে নিয়মগুলো পরখ করো'),
        body: t(
          'Same letters? → rearrangement (reverse, halves, pairs). Same difference for every letter? → shift. Pairs add to 27? → opposite letters. Differences change? → alternate or increasing shift, or vowel/consonant rule. Numbers? → sum, side by side, reverse values, 2n + 1.',
          'একই বর্ণ? → সাজানো (উল্টো, অর্ধেক, জোড়া)। সব বর্ণে একই পার্থক্য? → সরণ। জোড়ার যোগফল 27? → বিপরীত বর্ণ। পার্থক্য বদলাচ্ছে? → পর্যায়ক্রমিক বা ক্রমবর্ধমান সরণ, বা vowel/consonant নিয়ম। সংখ্যা? → যোগফল, পাশাপাশি, উল্টো মান, 2n + 1।',
        ),
      },
      {
        heading: t('4. Confirm on every letter', '৪. প্রতিটি বর্ণে মিলিয়ে নাও'),
        body: t(
          'A rule is right only if it works for all letters of the given example. If one letter breaks it, go back to step 3.',
          'নিয়ম তখনই ঠিক, যখন উদাহরণের সব বর্ণে খাটে। একটা বর্ণেও না মিললে ৩ নম্বর ধাপে ফিরে যাও।',
        ),
      },
      {
        heading: t('5. Apply carefully (or undo for decoding)', '৫. সাবধানে প্রয়োগ করো (ডিকোডিংয়ে উল্টো দিকে)'),
        body: t(
          'Apply the rule letter by letter and remember wrap-around (after Z comes A). For decoding, undo the steps in reverse order with the opposite sign.',
          'বর্ণ ধরে ধরে নিয়ম প্রয়োগ করো আর ঘুরে আসা মনে রাখো (Z-এর পরে A)। ডিকোডিংয়ে ধাপগুলো উল্টো ক্রমে, উল্টো চিহ্নে ফেরাও।',
        ),
      },
      {
        heading: t('6. Use the options', '৬. বিকল্প কাজে লাগাও'),
        body: t(
          'Compare only the first and last letters of the options with your answer. Wrong-order and wrong-direction options are traps; do not fall for them.',
          'বিকল্পগুলোর শুধু প্রথম ও শেষ বর্ণ তোমার উত্তরের সঙ্গে মেলাও। ভুল ক্রম আর ভুল দিকের বিকল্পগুলো ফাঁদ; ওতে পা দিও না।',
        ),
      },
    ],
  },
  practice: {
    question: t('If PAPER is coded as KZKVI, how is BOOK coded?', 'যদি PAPER-কে KZKVI লেখা হয়, তবে BOOK-কে কী লেখা হবে?'),
    steps: [
      t('P(16) + K(11) = 27, A(1) + Z(26) = 27, E(5) + V(22) = 27, R(18) + I(9) = 27: opposite letters.', 'P(16) + K(11) = 27, A(1) + Z(26) = 27, E(5) + V(22) = 27, R(18) + I(9) = 27: বিপরীত বর্ণ।'),
      t('B ↔ Y, O ↔ L, O ↔ L, K ↔ P, in the same order.', 'একই ক্রমে B ↔ Y, O ↔ L, O ↔ L, K ↔ P।'),
    ],
    answer: t('YLLP', 'উত্তর: YLLP'),
  },
  rules: [
    {
      label: t('Position table and EJOTY', 'স্থান-সারণি ও EJOTY'),
      latex: r`A=1,\; E=5,\; J=10,\; O=15,\; T=20,\; Y=25,\; Z=26`,
      explain: t(
        'Remember only E, J, O, T, Y (5, 10, 15, 20, 25) and count one or two steps from the nearest one. M = 13 and N = 14 are the middle of the alphabet.',
        'শুধু E, J, O, T, Y (5, 10, 15, 20, 25) মনে রাখো, আর সবচেয়ে কাছেরটা থেকে এক-দু ঘর গোনো। M = 13 আর N = 14 হল বর্ণমালার মাঝখান।',
      ),
    },
    {
      label: t('Opposite letters', 'বিপরীত বর্ণ'),
      latex: r`\text{opposite of } n = 27 - n`,
      explain: t(
        'The 13 pairs: AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN. The same formula gives reverse values (Z = 1, A = 26).',
        '13টি জোড়া: AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN। একই সূত্রে উল্টো মানও পাওয়া যায় (Z = 1, A = 26)।',
      ),
    },
    {
      label: t('Letter shift with wrap-around', 'ঘুরে আসা সহ বর্ণ সরণ'),
      latex: r`\text{code} = n + k;\quad \text{if } > 26 \text{ subtract } 26,\ \text{if } \le 0 \text{ add } 26`,
      explain: t('k is the shift (+ forward, − backward). The alphabet is a circle: Z + 1 = A and A − 1 = Z.', 'k হল সরণ (+ সামনে, − পিছনে)। বর্ণমালা একটা বৃত্ত: Z + 1 = A আর A − 1 = Z।'),
    },
    {
      label: t('Sentence coding', 'বাক্য-কোড'),
      explain: t('A word common to two sentences has the code common to their two coded lines. Never match by position.', 'দুটো বাক্যে সাধারণ শব্দের কোড হল দুটো কোড-লাইনে সাধারণ কোড। জায়গা দেখে কখনও মিলিও না।'),
    },
    {
      label: t('Decoding', 'ডিকোডিং'),
      explain: t('Undo the coding steps in the opposite order, changing + to − and reversing what was reversed.', 'কোডের ধাপগুলো উল্টো ক্রমে ফেরাও: + হবে −, আর যা উল্টো করা হয়েছিল আবার উল্টো করো।'),
    },
  ],
  tips: [
    t('Most common mistake: counting the shift wrong by one. Use position numbers (subtract them) instead of counting on fingers.', 'সবচেয়ে সাধারণ ভুল: সরণ এক ঘর কম-বেশি গোনা। আঙুলে না গুনে স্থান-সংখ্যা বিয়োগ করো।'),
    t('Do not reverse the direction: if the code letters are ahead of the word letters, the shift is +, and decoding needs −.', 'দিক উল্টো কোরো না: কোড-বর্ণ আসল বর্ণের সামনে থাকলে সরণ +, আর ডিকোড করতে −।'),
    t('Do not forget wrap-around: after Z comes A, and before A comes Z.', 'ঘুরে আসা ভুলো না: Z-এর পরে A, আর A-এর আগে Z।'),
    t('In opposite-letter codes keep the order of the letters. LILY → OROB, not BORO.', 'বিপরীত বর্ণের কোডে বর্ণের ক্রম একই রাখো। LILY → OROB, BORO নয়।'),
    t("In 'is called' questions, do not stop at the real answer; give its new name.", "'বলা হয়' প্রশ্নে আসল উত্তরে থেমে যেও না; তার নতুন নামটা দাও।"),
    t('In sentence coding, the codes are jumbled; the first code is not the code of the first word.', 'বাক্য-কোডে কোডগুলো এলোমেলো থাকে; প্রথম কোডটা প্রথম শব্দের কোড নয়।'),
    t('For number codes, check sum vs side-by-side: CAB can be 6 or 312. Use the given example to decide.', 'সংখ্যা-কোডে যোগফল না পাশাপাশি, দেখে নাও: CAB হতে পারে 6, আবার 312-ও। দেওয়া উদাহরণ দেখে ঠিক করো।'),
  ],
};
