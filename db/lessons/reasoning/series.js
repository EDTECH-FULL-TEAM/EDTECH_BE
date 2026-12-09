'use strict';

// Chapter lesson: Number & Letter Series (also odd-one-out and repeating patterns). Format: see ../validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });

module.exports = {
  subject: 'reasoning',
  topic: 'series',
  title: t('Number & Letter Series', 'সংখ্যা ও অক্ষর শ্রেণি'),
  emoji: '🔢',
  intro: t(
    'Steps on a staircase, house numbers on one side of a road (1, 3, 5, 7 ...), the days of the week: all of them follow a rule. A series question hides such a rule inside a row of numbers or letters, and you must find it to fill the next term, the missing term or the wrong term. In police constable papers this is the most-asked reasoning chapter.',
    'সিঁড়ির ধাপ, রাস্তার একদিকের বাড়ির নম্বর (1, 3, 5, 7 ...), সপ্তাহের বারগুলো: সবই একটা নিয়ম মেনে চলে। শ্রেণির প্রশ্নে সংখ্যা বা অক্ষরের একটা সারির ভেতরে এমন একটা নিয়ম লুকোনো থাকে; সেটা খুঁজে বের করে পরের পদ, হারিয়ে যাওয়া পদ বা ভুল পদটা বলতে হয়। পুলিশ কনস্টেবল পরীক্ষায় রিজনিংয়ে এই অধ্যায় থেকেই সবচেয়ে বেশি প্রশ্ন আসে।',
  ),
  levels: [
    // ─────────────────────────── BASIC ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('What is a series?', 'শ্রেণি কাকে বলে?'),
          body: t(
            r`A **series** is a row of numbers or letters made by one fixed **rule**. Each item is called a **term**.

In $2, 4, 6, 8, ?$ the rule is "add $2$", so the next term is $10$.

The question can ask for:
- the **next term** (the ? is at the end),
- a **missing term** (the ? is in the middle),
- the **wrong term** (one number does not follow the rule),
- the **odd one out** (three items share a rule, one does not).

**First look at the speed.** If the numbers grow slowly, the rule is probably **adding** (or subtracting). If they grow very fast (doubling, tripling), it is probably **multiplying**, or squares and cubes.`,
            r`একটা নির্দিষ্ট **নিয়ম** মেনে সাজানো সংখ্যা বা অক্ষরের সারিকে **শ্রেণি** বলে। সারির প্রতিটা সংখ্যা বা অক্ষর হল একটা **পদ**।

$2, 4, 6, 8, ?$-এ নিয়ম হল "$2$ যোগ করো", তাই পরের পদ $10$।

প্রশ্নে চাওয়া হতে পারে:
- **পরের পদ** (? একেবারে শেষে),
- **হারিয়ে যাওয়া পদ** (? মাঝখানে),
- **ভুল পদ** (একটা সংখ্যা নিয়ম মানছে না),
- **বেমানান পদ** (তিনটে একই নিয়মের, একটা আলাদা)।

**আগে বাড়ার গতিটা দেখো।** সংখ্যাগুলো ধীরে বাড়লে নিয়মটা সম্ভবত **যোগ** (বা বিয়োগ)। খুব তাড়াতাড়ি বাড়লে (দ্বিগুণ, তিনগুণ) সম্ভবত **গুণ**, অথবা বর্গ বা ঘন।`,
          ),
        },
        {
          heading: t('Difference series and multiplication series', 'পার্থক্যের শ্রেণি আর গুণের শ্রেণি'),
          body: t(
            r`**Difference series:** write the gap between each pair of next-door terms below the series.

$$5,\ 8,\ 11,\ 14 \quad\text{gaps: } +3,\ +3,\ +3$$

If the gaps are equal, keep adding the same gap. If the gaps themselves grow ($+1, +2, +3, \ldots$), continue that pattern of gaps.

**Multiplication series:** divide each term by the one before it.

$$2,\ 6,\ 18,\ 54 \quad\text{each term} \times 3$$

**Square series:** $1, 4, 9, 16, 25, \ldots$ are $1^2, 2^2, 3^2, \ldots$ Learn squares up to $30^2$ and cubes up to $15^3$ by heart.

**Prime numbers** (divisible only by $1$ and itself): $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \ldots$`,
            r`**পার্থক্যের শ্রেণি:** পাশাপাশি দুটো পদের ফাঁক (পার্থক্য) শ্রেণির নিচে লিখে ফেলো।

$$5,\ 8,\ 11,\ 14 \quad (+3,\ +3,\ +3)$$

ফাঁকগুলো সমান হলে একই সংখ্যা যোগ করে যাও। ফাঁকগুলো নিজেরাই বাড়লে ($+1, +2, +3, \ldots$) সেই ফাঁকের ধারাটাই এগিয়ে নিয়ে যাও।

**গুণের শ্রেণি:** প্রতিটা পদকে তার আগের পদ দিয়ে ভাগ করো।

$$2,\ 6,\ 18,\ 54 \quad (\times 3,\ \times 3,\ \times 3)$$

**বর্গের শ্রেণি:** $1, 4, 9, 16, 25, \ldots$ হল $1^2, 2^2, 3^2, \ldots$ $30^2$ পর্যন্ত বর্গ আর $15^3$ পর্যন্ত ঘন মুখস্থ রাখো।

**মৌলিক সংখ্যা** (যা শুধু $1$ আর নিজেকে দিয়ে বিভাজ্য): $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \ldots$`,
          ),
        },
        {
          heading: t('Letters are numbers in disguise', 'অক্ষর আসলে ছদ্মবেশী সংখ্যা'),
          body: t(
            r`Give each letter its place in the alphabet: $A = 1, B = 2, \ldots, Z = 26$. Then a letter series becomes a number series.

**EJOTY** helps you avoid counting from A every time: $E = 5,\ J = 10,\ O = 15,\ T = 20,\ Y = 25$. For example, $S$ is one before $T$, so $S = 19$.

**Reverse place** (counting from Z): reverse $= 27 -$ place. So $Z$ is $1$st from the end, $A$ is $26$th. Letters like $A$–$Z$, $B$–$Y$, $C$–$X$ are **opposite pairs**: their places always add up to $27$.

**Odd one out:** find the rule that three items share, then pick the one that breaks it.`,
            r`প্রতিটা অক্ষরকে বর্ণমালায় তার স্থান-সংখ্যা দাও: $A = 1, B = 2, \ldots, Z = 26$। তাহলে অক্ষরের শ্রেণি সংখ্যার শ্রেণি হয়ে যায়।

প্রতিবার A থেকে না গুনতে **EJOTY** মনে রাখো: $E = 5,\ J = 10,\ O = 15,\ T = 20,\ Y = 25$। যেমন, $S$ হল $T$-এর ঠিক আগে, তাই $S = 19$।

**উল্টো দিক থেকে স্থান** (Z থেকে গুনে): উল্টো স্থান $= 27 -$ স্থান। তাই $Z$ শেষ থেকে $1$ নম্বর, $A$ শেষ থেকে $26$ নম্বর। $A$–$Z$, $B$–$Y$, $C$–$X$ হল **বিপরীত জোড়া**: এদের স্থান-সংখ্যার যোগফল সবসময় $27$।

**বেমানান পদ:** তিনটে পদ যে নিয়ম মানছে সেটা খোঁজো, তারপর যেটা নিয়ম ভাঙছে সেটা বেছে নাও।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Find the next term: 5, 9, 13, 17, 21, ?', 'পরের পদটি বের করো: 5, 9, 13, 17, 21, ?'),
          given: t('Five terms that rise slowly and evenly.', 'পাঁচটা পদ, যারা ধীরে ও সমানভাবে বাড়ছে।'),
          find: t('The sixth term.', 'ষষ্ঠ পদটি।'),
          method: t('Write the difference between next-door terms; if it is constant, add it once more.', 'পাশাপাশি পদের পার্থক্য লেখো; পার্থক্য একই থাকলে আরও একবার যোগ করো।'),
          steps: [
            t(r`Gaps: $9 - 5 = 4$, $13 - 9 = 4$, $17 - 13 = 4$, $21 - 17 = 4$.`, r`ফাঁক: $9 - 5 = 4$, $13 - 9 = 4$, $17 - 13 = 4$, $21 - 17 = 4$।`),
            t(r`The gap is always $+4$, so the next term $= 21 + 4 = 25$.`, r`ফাঁক সবসময় $+4$, তাই পরের পদ $= 21 + 4 = 25$।`),
          ],
          answer: t('25', 'উত্তর: 25'),
          why: t('Every term is 4 more than the one before, so the rule "add 4" continues.', 'প্রতিটা পদ আগেরটার চেয়ে 4 বেশি, তাই "4 যোগ করো" নিয়মটাই চলবে।'),
        },
        {
          question: t('Find the next term: 50, 44, 38, 32, ?', 'পরের পদটি বের করো: 50, 44, 38, 32, ?'),
          given: t('Four terms that go down evenly.', 'চারটে পদ, যারা সমানভাবে কমছে।'),
          find: t('The fifth term.', 'পঞ্চম পদটি।'),
          method: t('A falling series is a difference series with a minus gap; find the gap and subtract it again.', 'কমতে থাকা শ্রেণিও পার্থক্যের শ্রেণি, শুধু ফাঁকটা বিয়োগের; ফাঁকটা বের করে আবার বিয়োগ করো।'),
          steps: [
            t(r`Gaps: $50 - 44 = 6$, $44 - 38 = 6$, $38 - 32 = 6$. Each step is $-6$.`, r`ফাঁক: $50 - 44 = 6$, $44 - 38 = 6$, $38 - 32 = 6$। প্রতি ধাপে $-6$।`),
            t(r`Next term $= 32 - 6 = 26$.`, r`পরের পদ $= 32 - 6 = 26$।`),
          ],
          answer: t('26', 'উত্তর: 26'),
          why: t('Each term is 6 less than the one before it.', 'প্রতিটা পদ আগেরটার চেয়ে 6 কম।'),
        },
        {
          question: t('Find the next term: 3, 6, 12, 24, 48, ?', 'পরের পদটি বের করো: 3, 6, 12, 24, 48, ?'),
          given: t('Terms that grow fast; each looks about twice the one before.', 'পদগুলো খুব তাড়াতাড়ি বাড়ছে; প্রতিটা আগেরটার প্রায় দ্বিগুণ।'),
          find: t('The sixth term.', 'ষষ্ঠ পদটি।'),
          method: t('Fast growth means try multiplying: divide each term by the one before it.', 'দ্রুত বাড়লে গুণ ভাবো: প্রতিটা পদকে আগের পদ দিয়ে ভাগ করো।'),
          steps: [
            t(r`$6 \div 3 = 2$, $12 \div 6 = 2$, $24 \div 12 = 2$, $48 \div 24 = 2$. The rule is $\times 2$.`, r`$6 \div 3 = 2$, $12 \div 6 = 2$, $24 \div 12 = 2$, $48 \div 24 = 2$। নিয়ম হল $\times 2$।`),
            t(r`Next term $= 48 \times 2 = 96$.`, r`পরের পদ $= 48 \times 2 = 96$।`),
          ],
          answer: t('96', 'উত্তর: 96'),
          why: t('Every term is exactly double the one before.', 'প্রতিটা পদ ঠিক আগেরটার দ্বিগুণ।'),
        },
        {
          question: t('Find the next term: 1, 4, 9, 16, 25, ?', 'পরের পদটি বের করো: 1, 4, 9, 16, 25, ?'),
          given: t('Five terms that are all well-known numbers.', 'পাঁচটা পদ, সবগুলোই চেনা সংখ্যা।'),
          find: t('The sixth term.', 'ষষ্ঠ পদটি।'),
          method: t('Check whether the terms are perfect squares.', 'পদগুলো পূর্ণবর্গ সংখ্যা কি না দেখো।'),
          steps: [
            t(r`$1 = 1^2$, $4 = 2^2$, $9 = 3^2$, $16 = 4^2$, $25 = 5^2$.`, r`দেখো: $1 = 1^2$, $4 = 2^2$, $9 = 3^2$, $16 = 4^2$, $25 = 5^2$; সবগুলোই পূর্ণবর্গ।`),
            t(r`Next term $= 6^2 = 36$. (Gaps $3, 5, 7, 9$ give the next gap $11$: $25 + 11 = 36$ too.)`, r`পরের পদ $= 6^2 = 36$। (ফাঁক $3, 5, 7, 9$ ধরলেও পরের ফাঁক $11$: $25 + 11 = 36$।)`),
          ],
          answer: t('36', 'উত্তর: 36'),
          why: t('The terms are the squares of 1, 2, 3, 4, 5, so the next is the square of 6.', 'পদগুলো 1, 2, 3, 4, 5-এর বর্গ, তাই পরেরটা 6-এর বর্গ।'),
        },
        {
          question: t('Find the next term: 3, 4, 6, 9, 13, ?', 'পরের পদটি বের করো: 3, 4, 6, 9, 13, ?'),
          given: t('Terms that rise slowly, but not by the same amount each time.', 'পদগুলো ধীরে বাড়ছে, কিন্তু প্রতিবার সমান পরিমাণে নয়।'),
          find: t('The sixth term.', 'ষষ্ঠ পদটি।'),
          method: t('Write the gaps; if they are not equal, look for a pattern among the gaps.', 'ফাঁকগুলো লেখো; সমান না হলে ফাঁকগুলোর মধ্যে ধারা খোঁজো।'),
          steps: [
            t(r`Gaps: $+1, +2, +3, +4$. They go up by $1$ each time.`, r`ফাঁক: $+1, +2, +3, +4$। প্রতিবার $1$ করে বাড়ছে।`),
            t(r`Next gap $= +5$, so the next term $= 13 + 5 = 18$.`, r`পরের ফাঁক $= +5$, তাই পরের পদ $= 13 + 5 = 18$।`),
          ],
          answer: t('18', 'উত্তর: 18'),
          why: t('The gaps form their own simple series 1, 2, 3, 4, 5.', 'ফাঁকগুলো নিজেরাই একটা সহজ ধারা তৈরি করছে: 1, 2, 3, 4, 5।'),
        },
        {
          question: t('Find the next term: 2, 3, 5, 7, 11, ?', 'পরের পদটি বের করো: 2, 3, 5, 7, 11, ?'),
          given: t('Five small numbers with uneven gaps (1, 2, 2, 4).', 'পাঁচটা ছোটো সংখ্যা, ফাঁকগুলো এলোমেলো (1, 2, 2, 4)।'),
          find: t('The sixth term.', 'ষষ্ঠ পদটি।'),
          method: t('When the gaps look random, test whether the terms are prime numbers.', 'ফাঁকগুলো এলোমেলো মনে হলে পদগুলো মৌলিক সংখ্যা কি না দেখো।'),
          steps: [
            t(r`$2, 3, 5, 7, 11$ are the first five prime numbers, in order.`, r`$2, 3, 5, 7, 11$ হল প্রথম পাঁচটা মৌলিক সংখ্যা, পরপর।`),
            t(r`The next prime after $11$: $12$ is even, so it is $13$.`, r`$11$-এর পরের মৌলিক সংখ্যা: $12$ জোড়, তাই সেটা $13$।`),
          ],
          answer: t('13', 'উত্তর: 13'),
          why: t('The series lists consecutive primes, and 13 is the prime that comes right after 11.', 'শ্রেণিটা পরপর মৌলিক সংখ্যার তালিকা, আর 11-এর ঠিক পরের মৌলিক সংখ্যা 13।'),
        },
        {
          question: t('Find the next letter: C, F, I, L, ?', 'পরের অক্ষরটি বের করো: C, F, I, L, ?'),
          given: t('A series of letters.', 'অক্ষরের একটা শ্রেণি।'),
          find: t('The fifth letter.', 'পঞ্চম অক্ষরটি।'),
          method: t('Turn every letter into its place number, solve as a number series, then turn the answer back into a letter.', 'প্রতিটা অক্ষরকে স্থান-সংখ্যায় বদলাও, সংখ্যার শ্রেণির মতো সমাধান করো, তারপর উত্তরকে আবার অক্ষরে ফেরাও।'),
          steps: [
            t(r`$C = 3$, $F = 6$, $I = 9$, $L = 12$. Each step is $+3$.`, r`$C = 3$, $F = 6$, $I = 9$, $L = 12$। প্রতি ধাপে $+3$।`),
            t(r`$12 + 3 = 15$, and by EJOTY $O = 15$.`, r`$12 + 3 = 15$, আর EJOTY অনুযায়ী $O = 15$।`),
          ],
          answer: t('O', 'উত্তর: O'),
          why: t('Each letter jumps 3 places forward: L, then M, N, O.', 'প্রতিটা অক্ষর 3 ঘর করে এগোচ্ছে: L-এর পরে M, N, তারপর O।'),
        },
        {
          question: t('Find the next letter: Z, X, V, T, ?', 'পরের অক্ষরটি বের করো: Z, X, V, T, ?'),
          given: t('A letter series that moves backwards from Z.', 'Z থেকে পিছনের দিকে চলা অক্ষরের শ্রেণি।'),
          find: t('The fifth letter.', 'পঞ্চম অক্ষরটি।'),
          method: t('Use place numbers; a backward series has a minus gap.', 'স্থান-সংখ্যা ব্যবহার করো; পিছনে চলা শ্রেণিতে ফাঁক বিয়োগের।'),
          steps: [
            t(r`$Z = 26$, $X = 24$, $V = 22$, $T = 20$. Each step is $-2$.`, r`$Z = 26$, $X = 24$, $V = 22$, $T = 20$। প্রতি ধাপে $-2$।`),
            t(r`$20 - 2 = 18$, which is $R$ ($S = 19$, so $R = 18$).`, r`$20 - 2 = 18$, অর্থাৎ $R$ ($S = 19$, তাই $R = 18$)।`),
          ],
          answer: t('R', 'উত্তর: R'),
          why: t('Each letter skips one letter going backwards: T, skip S, then R.', 'প্রতিবার পিছনের দিকে একটা অক্ষর বাদ যাচ্ছে: T, S বাদ, তারপর R।'),
        },
        {
          question: t('Find the odd one out: 4, 9, 16, 21, 25', 'বেমানান সংখ্যাটি বের করো: 4, 9, 16, 21, 25'),
          given: t('Five numbers; four of them share a property.', 'পাঁচটা সংখ্যা; চারটে একটা ধর্ম মেনে চলে।'),
          find: t('The number that does not belong.', 'যে সংখ্যাটা দলে খাপ খায় না।'),
          method: t('Check the common families first: squares, cubes, primes, even or odd, multiples.', 'আগে চেনা দলগুলো দেখো: বর্গ, ঘন, মৌলিক, জোড়-বিজোড়, গুণিতক।'),
          steps: [
            t(r`$4 = 2^2$, $9 = 3^2$, $16 = 4^2$, $25 = 5^2$: all perfect squares.`, r`$4 = 2^2$, $9 = 3^2$, $16 = 4^2$, $25 = 5^2$: সবগুলোই পূর্ণবর্গ।`),
            t(r`$21$ lies between $4^2 = 16$ and $5^2 = 25$, so it is not a square.`, r`$21$ আছে $4^2 = 16$ আর $5^2 = 25$-এর মাঝে, তাই এটা বর্গসংখ্যা নয়।`),
          ],
          answer: t('21', 'উত্তর: 21'),
          why: t('Four numbers are perfect squares and only 21 is not.', 'চারটে সংখ্যা পূর্ণবর্গ, শুধু 21 নয়।'),
        },
        {
          question: t('Find the odd one out: BDF, HJL, MOP, RTV', 'বেমানান অক্ষরগুচ্ছটি বের করো: BDF, HJL, MOP, RTV'),
          given: t('Four groups of three letters.', 'তিনটে করে অক্ষরের চারটে গুচ্ছ।'),
          find: t('The group whose pattern is different.', 'যে গুচ্ছের নিয়ম আলাদা।'),
          method: t('Write place numbers inside each group and compare the gaps.', 'প্রতিটা গুচ্ছের ভেতরের অক্ষরের স্থান-সংখ্যা লিখে ফাঁকগুলো তুলনা করো।'),
          steps: [
            t(r`BDF $= 2, 4, 6$; HJL $= 8, 10, 12$; RTV $= 18, 20, 22$. Gaps $+2, +2$ in each.`, r`BDF $= 2, 4, 6$; HJL $= 8, 10, 12$; RTV $= 18, 20, 22$। প্রতিটায় ফাঁক $+2, +2$।`),
            t(r`MOP $= 13, 15, 16$: gaps $+2, +1$. This breaks the rule.`, r`MOP $= 13, 15, 16$: ফাঁক $+2, +1$। এটাই নিয়ম ভাঙছে।`),
          ],
          answer: t('MOP', 'উত্তর: MOP'),
          why: t('In the other three groups every letter skips one letter; in MOP, P comes right after O.', 'বাকি তিনটে গুচ্ছে প্রতিবার একটা করে অক্ষর বাদ যায়; MOP-এ O-এর ঠিক পরেই P।'),
        },
      ],
    },
    // ─────────────────────── INTERMEDIATE ───────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Second-level differences and "×n ± k"', 'দ্বিতীয় স্তরের পার্থক্য আর "×n ± k"'),
          body: t(
            r`Sometimes the first gaps are not equal, but the **gaps of the gaps** are. Write two rows:

$$6,\ 11,\ 21,\ 36,\ 56 \quad\to\quad 5,\ 10,\ 15,\ 20 \quad\to\quad 5,\ 5,\ 5$$

The gaps may also be squares ($1, 4, 9, 16$), primes or doubles ($3, 6, 12, 24$).

**When the gaps double**, the series is often **×2 plus or minus a fixed number**. Test: $2 \times 2 + 1 = 5$, $5 \times 2 + 1 = 11$, $11 \times 2 + 1 = 23$. The rule is $\times 2 + 1$. Always check the rule on **every** term, not just the first two.`,
            r`কখনও প্রথম ফাঁকগুলো সমান হয় না, কিন্তু **ফাঁকগুলোর ফাঁক** সমান হয়। দুটো সারি লেখো:

$$6,\ 11,\ 21,\ 36,\ 56 \quad\to\quad 5,\ 10,\ 15,\ 20 \quad\to\quad 5,\ 5,\ 5$$

ফাঁকগুলো বর্গসংখ্যা ($1, 4, 9, 16$), মৌলিক সংখ্যা বা দ্বিগুণ হতে থাকা সংখ্যাও ($3, 6, 12, 24$) হতে পারে।

**ফাঁকগুলো দ্বিগুণ হতে থাকলে** শ্রেণিটা প্রায়ই **×2 তারপর একটা নির্দিষ্ট সংখ্যা যোগ বা বিয়োগ**। যাচাই: $2 \times 2 + 1 = 5$, $5 \times 2 + 1 = 11$, $11 \times 2 + 1 = 23$। নিয়ম $\times 2 + 1$। নিয়মটা শুধু প্রথম দুটো নয়, **প্রতিটা** পদে মিলিয়ে দেখবে।`,
          ),
        },
        {
          heading: t('Two series in one (alternating series)', 'একের ভেতরে দুটো শ্রেণি (একান্তর শ্রেণি)'),
          body: t(
            r`If the numbers jump up and down with no single rule, the series is probably **two series mixed together**.

- Read the **odd places** (1st, 3rd, 5th, ...) as one series.
- Read the **even places** (2nd, 4th, 6th, ...) as another series.
- See whether the **?** is in an odd place or an even place, and continue that series.

Another kind uses **two operations taking turns**, such as $\times 2$, then $-2$, then $\times 2$, then $-2$.`,
            r`সংখ্যাগুলো একবার বাড়ে একবার কমে, একটা নিয়মে মেলে না? তাহলে সম্ভবত **দুটো শ্রেণি মিশিয়ে** দেওয়া হয়েছে।

- **বিজোড় স্থানের** পদগুলো (1ম, 3য়, 5ম, ...) একটা শ্রেণি হিসেবে পড়ো।
- **জোড় স্থানের** পদগুলো (2য়, 4র্থ, 6ষ্ঠ, ...) আরেকটা শ্রেণি হিসেবে পড়ো।
- **?** বিজোড় না জোড় স্থানে আছে দেখে সেই শ্রেণিটাই এগিয়ে নাও।

আরেক ধরনে **দুটো প্রক্রিয়া পালা করে** চলে, যেমন $\times 2$, তারপর $-2$, আবার $\times 2$, আবার $-2$।`,
          ),
        },
        {
          heading: t('Letter groups, letter-number mixes and repeating patterns', 'অক্ষরগুচ্ছ, অক্ষর-সংখ্যা মিশ্রণ আর পুনরাবৃত্ত নকশা'),
          body: t(
            r`**Letter groups** like $AZ, CX, EV$ or **mixes** like $A2, C4, E8$: treat each position as its **own series**. First letters form one series, second letters (or numbers) another.

**Repeating-pattern series** like "a _ b c _ a b _ c": the letters come in a **block** that repeats. Find the block length (often $3$, $4$ or $5$), split the line into blocks, and fill each blank from the same position in another block. Sometimes the block changes a little each time (for example $aabc, abbc, abcc$): the doubled letter moves one step to the right.`,
            r`**অক্ষরগুচ্ছ** যেমন $AZ, CX, EV$ বা **মিশ্রণ** যেমন $A2, C4, E8$: প্রতিটা অবস্থানকে **আলাদা শ্রেণি** ধরো। প্রথম অক্ষরগুলো একটা শ্রেণি, দ্বিতীয় অক্ষরগুলো (বা সংখ্যাগুলো) আরেকটা।

**পুনরাবৃত্ত নকশার শ্রেণি** যেমন "a _ b c _ a b _ c": অক্ষরগুলো একটা **গুচ্ছ** হয়ে বারবার আসে। গুচ্ছের দৈর্ঘ্য খোঁজো (প্রায়ই $3$, $4$ বা $5$), লাইনটাকে গুচ্ছে ভাগ করো, আর প্রতিটা ফাঁকা ঘর অন্য গুচ্ছের একই অবস্থানের অক্ষর দিয়ে ভরাও। কখনও গুচ্ছটা প্রতিবার একটু বদলায় (যেমন $aabc, abbc, abcc$): জোড়া অক্ষরটা এক ঘর করে ডানে সরে।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Find the next term: 6, 11, 21, 36, 56, ?', 'পরের পদটি বের করো: 6, 11, 21, 36, 56, ?'),
          steps: [
            t(r`First gaps: $5, 10, 15, 20$. They are multiples of $5$ (second gaps all $5$).`, r`প্রথম ফাঁক: $5, 10, 15, 20$। এগুলো $5$-এর গুণিতক (দ্বিতীয় ফাঁক সবই $5$)।`),
            t(r`Next gap $= 25$, so next term $= 56 + 25 = 81$.`, r`পরের ফাঁক $= 25$, তাই পরের পদ $= 56 + 25 = 81$।`),
          ],
          answer: t('81', 'উত্তর: 81'),
        },
        {
          question: t('Find the next term: 1, 2, 6, 15, 31, ?', 'পরের পদটি বের করো: 1, 2, 6, 15, 31, ?'),
          steps: [
            t(r`Gaps: $1, 4, 9, 16$, which are $1^2, 2^2, 3^2, 4^2$.`, r`ফাঁক: $1, 4, 9, 16$, অর্থাৎ $1^2, 2^2, 3^2, 4^2$।`),
            t(r`Next gap $= 5^2 = 25$, so next term $= 31 + 25 = 56$.`, r`পরের ফাঁক $= 5^2 = 25$, তাই পরের পদ $= 31 + 25 = 56$।`),
          ],
          answer: t('56', 'উত্তর: 56'),
        },
        {
          question: t('Find the next term: 2, 5, 11, 23, 47, ?', 'পরের পদটি বের করো: 2, 5, 11, 23, 47, ?'),
          steps: [
            t(r`Each term is roughly double the one before, so test $\times 2$ and see what is left over: $2 \times 2 = 4$, plus $1$ gives $5$.`, r`প্রতিটা পদ আগেরটার প্রায় দ্বিগুণ, তাই $\times 2$ করে বাকিটা দেখো: $2 \times 2 = 4$, $1$ যোগ করলে $5$।`),
            t(r`Check all: $5 \times 2 + 1 = 11$, $11 \times 2 + 1 = 23$, $23 \times 2 + 1 = 47$. The rule $\times 2 + 1$ fits every term.`, r`সব মিলিয়ে দেখো: $5 \times 2 + 1 = 11$, $11 \times 2 + 1 = 23$, $23 \times 2 + 1 = 47$। $\times 2 + 1$ নিয়ম প্রতিটা পদে মেলে।`),
            t(r`Next term $= 47 \times 2 + 1 = 95$.`, r`পরের পদ $= 47 \times 2 + 1 = 95$।`),
          ],
          answer: t('95', 'উত্তর: 95'),
        },
        {
          question: t('Find the next term: 3, 20, 6, 17, 12, 14, 24, ?', 'পরের পদটি বের করো: 3, 20, 6, 17, 12, 14, 24, ?'),
          steps: [
            t(r`The numbers jump up and down, so split them. Odd places: $3, 6, 12, 24$ ($\times 2$). Even places: $20, 17, 14$ ($-3$).`, r`সংখ্যাগুলো ওঠানামা করছে, তাই আলাদা করো। বিজোড় স্থান: $3, 6, 12, 24$ ($\times 2$)। জোড় স্থান: $20, 17, 14$ ($-3$)।`),
            t(r`The ? is the 8th term, an even place. So it is $14 - 3 = 11$.`, r`? হল 8ম পদ, জোড় স্থান। তাই এটা $14 - 3 = 11$।`),
          ],
          answer: t('11', 'উত্তর: 11'),
        },
        {
          question: t('Find the next term: 5, 10, 8, 16, 14, 28, ?', 'পরের পদটি বের করো: 5, 10, 8, 16, 14, 28, ?'),
          steps: [
            t(r`Two operations take turns: $5 \times 2 = 10$, $10 - 2 = 8$, $8 \times 2 = 16$, $16 - 2 = 14$, $14 \times 2 = 28$.`, r`দুটো প্রক্রিয়া পালা করে চলছে: $5 \times 2 = 10$, $10 - 2 = 8$, $8 \times 2 = 16$, $16 - 2 = 14$, $14 \times 2 = 28$।`),
            t(r`Now it is the turn of $-2$: $28 - 2 = 26$.`, r`এবার $-2$-এর পালা: $28 - 2 = 26$।`),
          ],
          answer: t('26', 'উত্তর: 26'),
        },
        {
          question: t('Find the next term: AZ, CX, EV, GT, ?', 'পরের পদটি বের করো: AZ, CX, EV, GT, ?'),
          steps: [
            t(r`First letters: $A, C, E, G = 1, 3, 5, 7$ ($+2$). Next: $9 = I$.`, r`প্রথম অক্ষর: $A, C, E, G = 1, 3, 5, 7$ ($+2$)। পরেরটা: $9 = I$।`),
            t(r`Second letters: $Z, X, V, T = 26, 24, 22, 20$ ($-2$). Next: $18 = R$.`, r`দ্বিতীয় অক্ষর: $Z, X, V, T = 26, 24, 22, 20$ ($-2$)। পরেরটা: $18 = R$।`),
          ],
          answer: t('IR', 'উত্তর: IR'),
        },
        {
          question: t('Find the next term: A2, C4, E8, G16, ?', 'পরের পদটি বের করো: A2, C4, E8, G16, ?'),
          steps: [
            t(r`Letters: $A, C, E, G = 1, 3, 5, 7$ ($+2$). Next letter: $9 = I$.`, r`অক্ষর: $A, C, E, G = 1, 3, 5, 7$ ($+2$)। পরের অক্ষর: $9 = I$।`),
            t(r`Numbers: $2, 4, 8, 16$ ($\times 2$). Next number: $32$.`, r`সংখ্যা: $2, 4, 8, 16$ ($\times 2$)। পরের সংখ্যা: $32$।`),
          ],
          answer: t('I32', 'উত্তর: I32'),
        },
        {
          question: t('Fill the blanks in order: m n _ o m _ n o _ n n o', 'ফাঁকা ঘরগুলো ক্রমানুসারে পূরণ করো: m n _ o m _ n o _ n n o'),
          steps: [
            t(r`The line has $12$ places, and "m" appears at places $1$ and $5$, so try blocks of $4$: m n _ o | m _ n o | _ n n o.`, r`লাইনে $12$টা ঘর, আর "m" আছে $1$ ও $5$ নম্বর ঘরে, তাই $4$টে করে গুচ্ছ ধরো: m n _ o | m _ n o | _ n n o।`),
            t(r`The full block is "m n n o". So blank 1 $= n$, blank 2 $= n$, blank 3 $= m$.`, r`পুরো গুচ্ছটা "m n n o"। তাই 1ম ফাঁকা $= n$, 2য় ফাঁকা $= n$, 3য় ফাঁকা $= m$।`),
          ],
          answer: t('n n m (the block "mnno" repeats three times)', 'উত্তর: n n m ("mnno" গুচ্ছটা তিনবার আসে)'),
        },
      ],
    },
    // ───────────────────────── ADVANCED ─────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Exam-speed patterns to recognise at a glance', 'এক নজরে চেনার মতো দ্রুত-নকশা'),
          body: t(
            r`Keep these families in memory; they save the most time:

| Family | Terms |
|---|---|
| $n^2$ | $1, 4, 9, 16, 25, 36, 49, 64, 81, 100$ |
| $n^3$ | $1, 8, 27, 64, 125, 216, 343, 512$ |
| $n^3 + 1$ | $2, 9, 28, 65, 126, 217$ |
| $n(n+1)$ | $2, 6, 12, 20, 30, 42, 56$ |
| $\times 2 + 1$ | $1, 3, 7, 15, 31, 63, 127$ |

**Growing correction:** a rule like $\times 2 + 1$, $\times 2 + 2$, $\times 2 + 3$, ... where the added number grows by $1$ each step.

**Letter wrap-around:** after $Z$ comes $A$ again. If a place number goes past $26$, subtract $26$ (so $28 \to 2 = B$).`,
            r`এই দলগুলো মুখস্থ রাখো; সবচেয়ে বেশি সময় বাঁচায় এরাই:

| দল | পদ |
|---|---|
| $n^2$ | $1, 4, 9, 16, 25, 36, 49, 64, 81, 100$ |
| $n^3$ | $1, 8, 27, 64, 125, 216, 343, 512$ |
| $n^3 + 1$ | $2, 9, 28, 65, 126, 217$ |
| $n(n+1)$ | $2, 6, 12, 20, 30, 42, 56$ |
| $\times 2 + 1$ | $1, 3, 7, 15, 31, 63, 127$ |

**বাড়তে থাকা সংশোধন:** $\times 2 + 1$, $\times 2 + 2$, $\times 2 + 3$, ... এমন নিয়ম, যেখানে যোগের সংখ্যাটা প্রতি ধাপে $1$ করে বাড়ে।

**অক্ষরের ঘুরে আসা:** $Z$-এর পরে আবার $A$। স্থান-সংখ্যা $26$ পেরিয়ে গেলে $26$ বিয়োগ করো (তাই $28 \to 2 = B$)।`,
          ),
        },
        {
          heading: t('Wrong-term and missing-term questions', 'ভুল পদ আর হারানো পদের প্রশ্ন'),
          body: t(
            r`**Wrong term:** find the rule from the terms that agree (usually the first three or four). Then walk along the series; the term that breaks it is usually just $1$ or $2$ away from the correct value. Check that the terms **after** it fit the rule when you use the **correct** value.

**Missing term in the middle:** your answer must fit **both sides** of the blank: the term before it and the term after it.

**Counting in a long string** (for example "how many 3s are followed by 7"): move a finger along the string and tick each match. Do not skip; count twice.`,
            r`**ভুল পদ:** যে পদগুলো মিলছে (সাধারণত প্রথম তিন-চারটে) তা থেকে নিয়মটা বের করো। তারপর শ্রেণি ধরে এগোও; যে পদ নিয়ম ভাঙে সেটা সাধারণত সঠিক মানের থেকে মাত্র $1$ বা $2$ দূরে থাকে। **সঠিক** মান বসালে তার **পরের** পদগুলো মিলছে কি না দেখে নাও।

**মাঝখানে হারানো পদ:** উত্তরটা ফাঁকা ঘরের **দুই দিকেই** মিলতে হবে: আগের পদের সঙ্গেও, পরের পদের সঙ্গেও।

**লম্বা সারিতে গোনা** (যেমন "কতগুলো 3-এর ঠিক পরে 7 আছে"): আঙুল দিয়ে সারি ধরে এগোও আর প্রতিটা মিল দাগ দাও। কিছু বাদ দিয়ো না; দুবার গোনো।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Find the wrong term: 3, 7, 15, 31, 64, 127', 'ভুল পদটি বের করো: 3, 7, 15, 31, 64, 127'),
          steps: [
            t(r`From the start: $3 \times 2 + 1 = 7$, $7 \times 2 + 1 = 15$, $15 \times 2 + 1 = 31$. Rule: $\times 2 + 1$.`, r`শুরু থেকে: $3 \times 2 + 1 = 7$, $7 \times 2 + 1 = 15$, $15 \times 2 + 1 = 31$। নিয়ম: $\times 2 + 1$।`),
            t(r`Next should be $31 \times 2 + 1 = 63$, not $64$.`, r`পরের পদ হওয়া উচিত $31 \times 2 + 1 = 63$, $64$ নয়।`),
            t(r`Check after it: $63 \times 2 + 1 = 127$ ✓. So only $64$ is wrong.`, r`পরেরটা যাচাই: $63 \times 2 + 1 = 127$ ✓। তাই শুধু $64$-ই ভুল।`),
          ],
          answer: t('64 (it should be 63)', 'উত্তর: 64 (হওয়া উচিত 63)'),
        },
        {
          question: t('Find the next term: 4, 9, 20, 43, 90, ?', 'পরের পদটি বের করো: 4, 9, 20, 43, 90, ?'),
          steps: [
            t(r`Roughly doubling, so test $\times 2$: $4 \times 2 + 1 = 9$, $9 \times 2 + 2 = 20$, $20 \times 2 + 3 = 43$, $43 \times 2 + 4 = 90$.`, r`প্রায় দ্বিগুণ হচ্ছে, তাই $\times 2$ দেখো: $4 \times 2 + 1 = 9$, $9 \times 2 + 2 = 20$, $20 \times 2 + 3 = 43$, $43 \times 2 + 4 = 90$।`),
            t(r`The added number grows $1, 2, 3, 4$, so next is $+5$: $90 \times 2 + 5 = 185$.`, r`যোগের সংখ্যাটা $1, 2, 3, 4$ করে বাড়ছে, তাই এবার $+5$: $90 \times 2 + 5 = 185$।`),
          ],
          answer: t('185', 'উত্তর: 185'),
        },
        {
          question: t('Find the next term: 2, 9, 28, 65, 126, ?', 'পরের পদটি বের করো: 2, 9, 28, 65, 126, ?'),
          steps: [
            t(r`Each term is one more than a cube: $1^3 + 1 = 2$, $2^3 + 1 = 9$, $3^3 + 1 = 28$, $4^3 + 1 = 65$, $5^3 + 1 = 126$.`, r`প্রতিটা পদ একটা ঘনসংখ্যার চেয়ে এক বেশি: $1^3 + 1 = 2$, $2^3 + 1 = 9$, $3^3 + 1 = 28$, $4^3 + 1 = 65$, $5^3 + 1 = 126$।`),
            t(r`Next term $= 6^3 + 1 = 216 + 1 = 217$.`, r`পরের পদ $= 6^3 + 1 = 216 + 1 = 217$।`),
          ],
          answer: t('217', 'উত্তর: 217'),
        },
        {
          question: t('Find the next term: 0, 6, 24, 60, 120, ?', 'পরের পদটি বের করো: 0, 6, 24, 60, 120, ?'),
          steps: [
            t(r`Compare with cubes $1, 8, 27, 64, 125$: each term is the cube minus $n$. $1 - 1 = 0$, $8 - 2 = 6$, $27 - 3 = 24$, $64 - 4 = 60$, $125 - 5 = 120$.`, r`ঘনসংখ্যা $1, 8, 27, 64, 125$-এর সঙ্গে তুলনা করো: প্রতিটা পদ $=$ ঘন $- n$। $1 - 1 = 0$, $8 - 2 = 6$, $27 - 3 = 24$, $64 - 4 = 60$, $125 - 5 = 120$।`),
            t(r`Next term $= 6^3 - 6 = 216 - 6 = 210$. (Same as $5 \times 6 \times 7 = 210$.)`, r`পরের পদ $= 6^3 - 6 = 216 - 6 = 210$। ($5 \times 6 \times 7 = 210$-ও একই।)`),
          ],
          answer: t('210', 'উত্তর: 210'),
        },
        {
          question: t('Find the missing term: 7, 12, 19, ?, 39, 52', 'হারানো পদটি বের করো: 7, 12, 19, ?, 39, 52'),
          steps: [
            t(r`Known gaps: $12 - 7 = 5$, $19 - 12 = 7$, $52 - 39 = 13$. The gaps look like odd numbers $5, 7, 9, 11, 13$.`, r`জানা ফাঁক: $12 - 7 = 5$, $19 - 12 = 7$, $52 - 39 = 13$। ফাঁকগুলো বিজোড় সংখ্যা $5, 7, 9, 11, 13$ মনে হচ্ছে।`),
            t(r`So ? $= 19 + 9 = 28$. Check the other side: $28 + 11 = 39$ ✓.`, r`তাই ? $= 19 + 9 = 28$। অন্য দিকও যাচাই: $28 + 11 = 39$ ✓।`),
          ],
          answer: t('28', 'উত্তর: 28'),
        },
        {
          question: t('Find the next letter: T, X, B, F, ?', 'পরের অক্ষরটি বের করো: T, X, B, F, ?'),
          steps: [
            t(r`$T = 20$, $X = 24$. Then $24 + 4 = 28$, which is past $26$: $28 - 26 = 2 = B$ ✓. Then $B + 4 = 6 = F$ ✓. Rule: $+4$ with wrap-around.`, r`$T = 20$, $X = 24$। তারপর $24 + 4 = 28$, যা $26$ পেরিয়ে গেছে: $28 - 26 = 2 = B$ ✓। তারপর $B + 4 = 6 = F$ ✓। নিয়ম: ঘুরে এসে $+4$।`),
            t(r`Next: $6 + 4 = 10 = J$.`, r`পরেরটা: $6 + 4 = 10 = J$।`),
          ],
          answer: t('J', 'উত্তর: J'),
        },
        {
          question: t('Find the next letter: B, H, M, Q, T, ?', 'পরের অক্ষরটি বের করো: B, H, M, Q, T, ?'),
          steps: [
            t(r`Places: $2, 8, 13, 17, 20$. Gaps: $+6, +5, +4, +3$ (shrinking by $1$).`, r`স্থান-সংখ্যা: $2, 8, 13, 17, 20$। ফাঁক: $+6, +5, +4, +3$ (প্রতিবার $1$ করে কমছে)।`),
            t(r`Next gap $+2$: $20 + 2 = 22 = V$.`, r`পরের ফাঁক $+2$: $20 + 2 = 22 = V$।`),
          ],
          answer: t('V', 'উত্তর: V'),
        },
        {
          question: t('Find the odd one out: 27, 64, 125, 144, 216', 'বেমানান সংখ্যাটি বের করো: 27, 64, 125, 144, 216'),
          steps: [
            t(r`$27 = 3^3$, $64 = 4^3$, $125 = 5^3$, $216 = 6^3$: all cubes.`, r`$27 = 3^3$, $64 = 4^3$, $125 = 5^3$, $216 = 6^3$: সবগুলোই ঘনসংখ্যা।`),
            t(r`$144 = 12^2$ is a square, and it lies between $5^3 = 125$ and $6^3 = 216$, so it is not a cube.`, r`$144 = 12^2$ একটা বর্গসংখ্যা, আর এটা $5^3 = 125$ ও $6^3 = 216$-এর মাঝে, তাই ঘনসংখ্যা নয়।`),
          ],
          answer: t('144', 'উত্তর: 144'),
        },
        {
          question: t('Find the odd one out: BY, DW, HS, KN', 'বেমানান জোড়াটি বের করো: BY, DW, HS, KN'),
          steps: [
            t(r`Add the places: $B + Y = 2 + 25 = 27$, $D + W = 4 + 23 = 27$, $H + S = 8 + 19 = 27$. These are opposite pairs.`, r`স্থান-সংখ্যা যোগ করো: $B + Y = 2 + 25 = 27$, $D + W = 4 + 23 = 27$, $H + S = 8 + 19 = 27$। এরা বিপরীত জোড়া।`),
            t(r`$K + N = 11 + 14 = 25$, not $27$. (The opposite of $K$ is $P$.)`, r`$K + N = 11 + 14 = 25$, $27$ নয়। ($K$-এর বিপরীত অক্ষর $P$।)`),
          ],
          answer: t('KN', 'উত্তর: KN'),
        },
        {
          question: t('In the string 3 7 5 3 7 2 3 8 3 7 1 3 7, how many times is 3 immediately followed by 7?', 'এই সারিতে 3 7 5 3 7 2 3 8 3 7 1 3 7 কতবার 3-এর ঠিক পরেই 7 আছে?'),
          steps: [
            t(r`The 3s are at places $1, 4, 7, 9, 12$. The digits right after them are $7, 7, 8, 7, 7$.`, r`3 আছে $1, 4, 7, 9, 12$ নম্বর ঘরে। এদের ঠিক পরের অঙ্কগুলো $7, 7, 8, 7, 7$।`),
            t(r`Only the 3 at place $7$ is followed by $8$. So $5 - 1 = 4$ matches.`, r`শুধু $7$ নম্বর ঘরের 3-এর পরে $8$। তাই মিল $5 - 1 = 4$টি।`),
          ],
          answer: t('4', 'উত্তর: 4'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('How to attack any series question in under a minute', 'এক মিনিটের মধ্যে যেকোনো শ্রেণির প্রশ্ন সমাধানের কৌশল'),
    sections: [
      { heading: t('1. Name the type (5 seconds)', '1. ধরনটা চেনো (5 সেকেন্ড)'), body: t('Is it numbers, letters, letter groups, a letter-number mix, a repeating pattern with blanks, or an odd-one-out? Is the ? at the end (next term), in the middle (missing term), or are you hunting a wrong term? For letters, write place numbers above them straight away using EJOTY.', 'সংখ্যা, অক্ষর, অক্ষরগুচ্ছ, অক্ষর-সংখ্যার মিশ্রণ, ফাঁকা ঘরের পুনরাবৃত্ত নকশা, না বেমানান পদ? ? শেষে (পরের পদ), মাঝে (হারানো পদ), নাকি ভুল পদ খুঁজতে হবে? অক্ষর হলে EJOTY দিয়ে সঙ্গে সঙ্গে মাথার ওপর স্থান-সংখ্যা লিখে ফেলো।') },
      { heading: t('2. Feel the speed of growth', '2. বাড়ার গতিটা বোঝো'), body: t('Slow, steady change: think differences. Very fast growth (about double or triple): think ×n or ×n ± k. Terms close to 1, 4, 9, 16 ... or 1, 8, 27, 64 ...: think squares or cubes ± something. Up-down jumping: split into odd and even places.', 'ধীরে, স্থিরভাবে বদলালে: পার্থক্য ভাবো। খুব দ্রুত বাড়লে (প্রায় দ্বিগুণ বা তিনগুণ): ×n বা ×n ± k ভাবো। 1, 4, 9, 16 ... বা 1, 8, 27, 64 ...-এর কাছাকাছি হলে: বর্গ বা ঘন ± কিছু ভাবো। ওঠানামা করলে: বিজোড় আর জোড় স্থানে ভাগ করো।') },
      { heading: t('3. Write the gaps, then the gaps of the gaps', '3. ফাঁক লেখো, তারপর ফাঁকের ফাঁক'), body: t('Write the first differences in one line below the series. Equal? Done. Growing evenly? Continue them. Squares, primes or doubling? Continue that. If the gaps double, go back and test ×2 ± k directly on the terms.', 'শ্রেণির নিচে এক লাইনে প্রথম পার্থক্যগুলো লেখো। সমান? হয়ে গেল। সমানভাবে বাড়ছে? সেভাবেই এগোও। বর্গ, মৌলিক বা দ্বিগুণ? সেটাই চালাও। ফাঁকগুলো দ্বিগুণ হলে ফিরে গিয়ে পদগুলোর ওপর সরাসরি ×2 ± k যাচাই করো।') },
      { heading: t('4. Check the rule on every term', '4. নিয়মটা প্রতিটা পদে মেলাও'), body: t('A rule that fits only two terms proves nothing. Test it on at least three or four. For a missing term, the answer must fit both the term before and the term after the blank. For a wrong term, the correct value must make the rest of the series work.', 'মাত্র দুটো পদে মেলা নিয়ম কিছুই প্রমাণ করে না। অন্তত তিন-চারটে পদে যাচাই করো। হারানো পদের উত্তর ফাঁকা ঘরের আগের ও পরের দুটো পদের সঙ্গেই মিলতে হবে। ভুল পদের ক্ষেত্রে, সঠিক মান বসালে বাকি শ্রেণিটা ঠিকঠাক চলতে হবে।') },
      { heading: t('5. Use the options', '5. বিকল্পগুলো কাজে লাগাও'), body: t('Look at the four options before calculating hard. Often only one option is even possible (for example, only one is a prime, or only one ends with the right digit). For odd-one-out, test the common families: squares, cubes, primes, even/odd, multiples, opposite letter pairs.', 'কষ্ট করে হিসেব করার আগে চারটে বিকল্প দেখে নাও। প্রায়ই একটা মাত্র বিকল্পই সম্ভব (যেমন, শুধু একটা মৌলিক, বা শুধু একটার শেষ অঙ্ক ঠিক)। বেমানান পদের জন্য চেনা দলগুলো যাচাই করো: বর্গ, ঘন, মৌলিক, জোড়/বিজোড়, গুণিতক, বিপরীত অক্ষর-জোড়া।') },
      { heading: t('6. Know when to skip', '6. কখন ছেড়ে এগোবে জানো'), body: t('If nothing fits after about 45 seconds (differences, ×n ± k, squares/cubes, two series), mark it and move on. Come back at the end with a fresh eye. Never leave it blank at the end if there is no negative marking.', 'প্রায় 45 সেকেন্ডের মধ্যে কিছুই না মিললে (পার্থক্য, ×n ± k, বর্গ/ঘন, দুটো শ্রেণি), দাগ দিয়ে পরের প্রশ্নে যাও। শেষে নতুন চোখে আবার দেখো। নেগেটিভ মার্কিং না থাকলে শেষে কখনও ফাঁকা রেখো না।') },
    ],
  },
  practice: {
    question: t('Find the next term: 1, 3, 7, 13, 21, ?', 'পরের পদটি বের করো: 1, 3, 7, 13, 21, ?'),
    steps: [
      t(r`Gaps: $2, 4, 6, 8$ (going up by $2$).`, r`ফাঁক: $2, 4, 6, 8$ ($2$ করে বাড়ছে)।`),
      t(r`Next gap $= 10$, so next term $= 21 + 10 = 31$.`, r`পরের ফাঁক $= 10$, তাই পরের পদ $= 21 + 10 = 31$।`),
    ],
    answer: t('31', 'উত্তর: 31'),
  },
  rules: [
    {
      label: t('Difference series', 'পার্থক্যের শ্রেণি'),
      latex: r`\text{next term} = \text{last term} + \text{next gap}`,
      explain: t('Write the gaps between next-door terms; continue the pattern of the gaps.', 'পাশাপাশি পদের ফাঁক লেখো; ফাঁকগুলোর ধারাটাই এগিয়ে নাও।'),
    },
    {
      label: t('Multiply-and-adjust series', 'গুণ করে সংশোধনের শ্রেণি'),
      latex: r`a_{k+1} = n \times a_k \pm c`,
      explain: t('Divide terms to find the multiplier n, then see what fixed number c is added or taken away.', 'পদগুলো ভাগ করে গুণক n বের করো, তারপর কোন নির্দিষ্ট সংখ্যা c যোগ বা বিয়োগ হচ্ছে দেখো।'),
    },
    {
      label: t('Letter positions and EJOTY', 'অক্ষরের স্থান আর EJOTY'),
      latex: r`A = 1,\; E = 5,\; J = 10,\; O = 15,\; T = 20,\; Y = 25,\; Z = 26`,
      explain: t('Change letters to numbers, solve, and change back.', 'অক্ষরকে সংখ্যায় বদলাও, সমাধান করো, আবার অক্ষরে ফেরাও।'),
    },
    {
      label: t('Reverse place and opposite letters', 'উল্টো স্থান আর বিপরীত অক্ষর'),
      latex: r`\text{reverse place} = 27 - \text{place}`,
      explain: t('Opposite letters (A–Z, B–Y, M–N) always add up to 27.', 'বিপরীত অক্ষর (A–Z, B–Y, M–N)-এর স্থান-সংখ্যার যোগফল সবসময় 27।'),
    },
    {
      label: t('Wrap-around', 'ঘুরে আসা'),
      latex: r`\text{place} > 26 \;\Rightarrow\; \text{place} - 26`,
      explain: t('After Z the alphabet starts again at A: Y + 3 = B.', 'Z-এর পরে বর্ণমালা আবার A থেকে শুরু হয়: Y + 3 = B।'),
    },
    {
      label: t('Square and cube families', 'বর্গ ও ঘনের দল'),
      latex: r`n^2 \pm k,\qquad n^3 \pm k,\qquad n(n+1)`,
      explain: t('Terms one or two away from squares or cubes point to these rules.', 'বর্গ বা ঘন থেকে এক-দুই দূরের পদ দেখলেই এই নিয়মগুলো সন্দেহ করো।'),
    },
  ],
  tips: [
    t('Never trust a rule that fits only two terms; check it on three or four.', 'মাত্র দুটো পদে মেলা নিয়মে ভরসা কোরো না; তিন-চারটে পদে মিলিয়ে দেখো।'),
    t('In an alternating series, first see whether the ? is in an odd or an even place. Continuing the wrong half is the most common trap.', 'একান্তর শ্রেণিতে আগে দেখো ? বিজোড় না জোড় স্থানে। ভুল অর্ধেকটা এগিয়ে নেওয়াই সবচেয়ে চেনা ফাঁদ।'),
    t('In ×n ± k series, a wrong option is usually the answer without the ± k (for example 94 instead of 95). Do not forget the last step.', '×n ± k শ্রেণিতে একটা ভুল বিকল্প সাধারণত ± k ছাড়া উত্তর (যেমন 95-এর বদলে 94)। শেষ ধাপটা ভুলো না।'),
    t('Counting letters on fingers from A is slow and error-prone. Use EJOTY, and remember that after Z comes A again.', 'আঙুলে A থেকে অক্ষর গোনা ধীর আর ভুলে ভরা। EJOTY ব্যবহার করো, আর মনে রাখো Z-এর পরে আবার A আসে।'),
    t('For a missing term in the middle, check the answer against the term after the blank too.', 'মাঝখানে হারানো পদের উত্তর ফাঁকা ঘরের পরের পদের সঙ্গেও মিলিয়ে নাও।'),
    t('In repeating patterns, first count the total letters and try block lengths 3, 4 and 5; the right block makes every blank obvious.', 'পুনরাবৃত্ত নকশায় আগে মোট অক্ষর গোনো আর 3, 4, 5 দৈর্ঘ্যের গুচ্ছ চেষ্টা করো; ঠিক গুচ্ছ পেলে সব ফাঁকা ঘর আপনিই বোঝা যায়।'),
  ],
};
