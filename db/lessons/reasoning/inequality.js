'use strict';

// Chapter lesson: Inequality. Format: see ../validate.js.
// Levels follow the question bank: Basic = difficulty 1-2, Intermediate = 3, Advanced = 4-5.
const r = String.raw;
const t = (en, bn) => ({ en, bn });

/** "Statements: ... Is X definitely true?" */
const is = (st, c) => t(`Statements: ${st}. Is ${c} definitely true?`, `বিবৃতি: ${st.replace(' and ', ' এবং ')}। ${c} কি নিশ্চিতভাবে সত্য?`);
const rel = (chain, a, b) => t(`Statement: ${chain}. What is the relation between ${a} and ${b}?`, `বিবৃতি: ${chain}। ${a} আর ${b}-এর মধ্যে সম্পর্ক কী?`);
const concl = (st, list) => {
  const cl = list.map((c, i) => `${['I', 'II', 'III'][i]}. ${c}`).join('\n');
  return t(`Which of the conclusions is/are definitely true?\n\nStatements:\n${st}\nConclusions:\n${cl}`, `কোন সিদ্ধান্ত বা সিদ্ধান্তগুলি নিশ্চিতভাবে সত্য?\n\nবিবৃতি:\n${st.replace(' and ', ' এবং ')}\nসিদ্ধান্ত:\n${cl}`);
};
const ex = (question, given, find, method, steps, answer, why) => ({ question, given, find, method, steps, answer, why });

const BOTH = t('Both the conclusions I and II are true', 'সিদ্ধান্ত I ও II দুটিই সত্য');
const ONLY1 = t('Only conclusion I is true', 'শুধু সিদ্ধান্ত I সত্য');
const ONLY2 = t('Only conclusion II is true', 'শুধু সিদ্ধান্ত II সত্য');
const NEITHER = t('Neither conclusion I nor II is true', 'সিদ্ধান্ত I বা II কোনোটিই সত্য নয়');
const EITHER = t('Either conclusion I or conclusion II is true', 'হয় সিদ্ধান্ত I, নয় সিদ্ধান্ত II সত্য');

module.exports = {
  subject: 'reasoning',
  topic: 'inequality',
  title: t('Inequality', 'অসমতা'),
  emoji: '⚖️',
  intro: t(
    'Ravi is taller than Sumit, and Sumit is taller than Tapan. Without measuring anyone you know that Ravi is taller than Tapan. Inequality questions ask exactly this: from a few comparisons written with signs, decide what is certainly true.',
    'রবি সুমিতের চেয়ে লম্বা, আর সুমিত তপনের চেয়ে লম্বা। কাউকে না মেপেই তুমি জানো রবি তপনের চেয়ে লম্বা। অসমতার (inequality) প্রশ্নে ঠিক এটাই চায়: চিহ্ন দিয়ে লেখা কয়েকটি তুলনা থেকে ঠিক করো কোন কথাটি নিশ্চিতভাবে সত্য।',
  ),
  levels: [
    // ─────────────────────────── BASIC (difficulty 1-2) ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('The five signs', 'পাঁচটি চিহ্ন'),
          body: t(
            r`- **A > B** : A is greater than B.
- **A < B** : A is smaller than B.
- **A = B** : A and B are equal.
- **A ≥ B** : A is greater than B **or** equal to B. We do not know which.
- **A ≤ B** : A is smaller than B **or** equal to B.

The open mouth of the sign faces the bigger side. Every relation can be read from both ends: A > B says the same thing as B < A, and A ≥ B the same as B ≤ A.`,
            r`- **A > B** : A, B-এর চেয়ে বড়ো।
- **A < B** : A, B-এর চেয়ে ছোটো।
- **A = B** : A আর B সমান।
- **A ≥ B** : A, B-এর চেয়ে বড়ো **অথবা** সমান। কোনটি, তা আমরা জানি না।
- **A ≤ B** : A, B-এর চেয়ে ছোটো **অথবা** সমান।

চিহ্নের খোলা মুখ থাকে বড়োর দিকে। প্রতিটি সম্পর্ক দুই দিক থেকে পড়া যায়: A > B আর B < A একই কথা, A ≥ B আর B ≤ A-ও একই কথা।`,
          ),
        },
        {
          heading: t('Joining two relations', 'দুটি সম্পর্ক জোড়া'),
          body: t(
            r`Two relations can be joined through a **common letter**, if both signs face the same way (> , ≥ and = face one way; < , ≤ and = face the other).

- A > B and B > C give A > C.
- A > B and B ≥ C give A > C. One strict sign is enough.
- A ≥ B and B ≥ C give only A ≥ C.
- A > B and B = C give A > C. The sign = changes nothing.

If the signs face opposite ways, as in A > B < C, then A and C **cannot be compared**. A could be greater, equal or smaller.`,
            r`**একই অক্ষর** দুটি সম্পর্কে থাকলে তাদের জোড়া যায়, যদি দুটি চিহ্ন একই দিকে মুখ করে থাকে (> , ≥ ও = এক দিকের; < , ≤ ও = অন্য দিকের)।

- A > B ও B > C থেকে A > C।
- A > B ও B ≥ C থেকে A > C। একটি কড়া চিহ্নই যথেষ্ট।
- A ≥ B ও B ≥ C থেকে শুধু A ≥ C।
- A > B ও B = C থেকে A > C। = চিহ্নে কিছু বদলায় না।

চিহ্ন দুটি উল্টো দিকে থাকলে, যেমন A > B < C, তাহলে A আর C-এর **তুলনা করা যায় না**। A বড়ো, সমান বা ছোটো যে কোনোটি হতে পারে।`,
          ),
        },
        {
          heading: t('What "definitely true" means', '"নিশ্চিতভাবে সত্য" মানে কী'),
          body: t(
            r`A conclusion is **definitely true** only when it holds in every case that the statements allow. "It can be true" is not enough.

Try numbers when you are unsure. For A > B < C take B = 1. A = 5, C = 2 gives A greater; A = 2, C = 5 gives A smaller. Two different results mean nothing is certain.`,
            r`কোনো সিদ্ধান্ত **নিশ্চিতভাবে সত্য** তখনই, যখন বিবৃতি মেনে যত রকম অবস্থা হয় তার সবগুলিতেই সেটি খাটে। "সত্য হতে পারে" যথেষ্ট নয়।

সন্দেহ হলে সংখ্যা বসিয়ে দেখো। A > B < C-তে B = 1 ধরো। A = 5, C = 2 হলে A বড়ো; A = 2, C = 5 হলে A ছোটো। দুরকম ফল মানে কিছুই নিশ্চিত নয়।`,
          ),
        },
      ],
      examples: [
        ex(is('A > B and B > C', 'A > C'),
          t('A > B, B > C.', 'A > B আর B > C।'), t('Whether A > C is certain.', 'A > C নিশ্চিত কি না।'), t('Join at the common letter B.', 'সাধারণ অক্ষর B-তে জোড়ো।'),
          [t('A > B > C is one chain.', 'A > B > C একটিই শৃঙ্খল।'), t('Both signs face the same way, so A > C.', 'দুটি চিহ্ন একই দিকে, তাই A > C।')],
          t('Yes', 'হ্যাঁ'), t('With A = 3, B = 2, C = 1 it holds, and no numbers can break it.', 'A = 3, B = 2, C = 1 ধরলে খাটে, আর কোনো সংখ্যাতেই এটি ভাঙে না।')),
        ex(is('P ≥ Q and Q > R', 'P > R'),
          t('P ≥ Q, Q > R.', 'P ≥ Q আর Q > R।'), t('Whether P > R is certain.', 'P > R নিশ্চিত কি না।'), t('One strict sign on the path makes the result strict.', 'পথে একটি কড়া চিহ্ন থাকলে ফলও কড়া।'),
          [t('P ≥ Q > R.', 'শৃঙ্খলটি P ≥ Q > R।'), t('Even if P equals Q, both are greater than R.', 'P আর Q সমান হলেও দুটিই R-এর চেয়ে বড়ো।')],
          t('Yes', 'হ্যাঁ'), t('P is at least Q, and Q is above R.', 'P অন্তত Q-এর সমান, আর Q আছে R-এর ওপরে।')),
        ex(is('L ≥ M and M ≥ N', 'L > N'),
          t('L ≥ M, M ≥ N.', 'L ≥ M আর M ≥ N।'), t('Whether L > N is certain.', 'L > N নিশ্চিত কি না।'), t('Without a strict sign the result is only ≥.', 'কড়া চিহ্ন না থাকলে ফল শুধু ≥।'),
          [t('L ≥ M ≥ N gives L ≥ N.', 'L ≥ M ≥ N থেকে L ≥ N।'), t('L = M = N is allowed, and then L > N is false.', 'L = M = N হতে পারে, তখন L > N ভুল।')],
          t('No', 'না'), t('One allowed case breaks the conclusion.', 'একটি সম্ভাব্য অবস্থাতেই সিদ্ধান্তটি ভেঙে যায়।')),
        ex(is('D > E and F > E', 'D > F'),
          t('D > E, F > E.', 'D > E আর F > E।'), t('Whether D > F is certain.', 'D > F নিশ্চিত কি না।'), t('Check the direction of the signs.', 'চিহ্নের দিক দেখো।'),
          [t('D > E < F.', 'শৃঙ্খলটি D > E < F।'), t('D and F are both above E; nothing compares them.', 'D আর F দুটিই E-এর ওপরে; তাদের তুলনার কিছু নেই।')],
          t('No', 'না'), t('D = 5, F = 9, E = 1 obeys the statements but D is smaller.', 'D = 5, F = 9, E = 1 বিবৃতি মানে, অথচ D ছোটো।')),
        ex(rel('K = L > M = N', 'K', 'N'),
          t('K = L > M = N.', 'শৃঙ্খল K = L > M = N।'), t('The relation between K and N.', 'K আর N-এর সম্পর্ক।'), t('Equal letters can replace each other.', 'সমান অক্ষর একটির জায়গায় অন্যটি বসতে পারে।'),
          [t('K is the same as L, and N is the same as M.', 'K আর L একই, N আর M একই।'), t('L > M, so K > N.', 'L > M, তাই K > N।')],
          t('K > N', 'সম্পর্ক: K > N'), t('The only strict sign on the path is >.', 'পথে একমাত্র কড়া চিহ্ন >।')),
        ex(rel('A < B ≤ C < D', 'D', 'A'),
          t('A < B ≤ C < D.', 'শৃঙ্খল A < B ≤ C < D।'), t('The relation between D and A.', 'D আর A-এর সম্পর্ক।'), t('Read the chain backwards.', 'শৃঙ্খলটি উল্টো দিক থেকে পড়ো।'),
          [t('Backwards: D > C ≥ B > A.', 'উল্টো করে: D > C ≥ B > A।'), t('So D > A.', 'তাই D > A।')],
          t('D > A', 'সম্পর্ক: D > A'), t('A < D and D > A say the same thing.', 'A < D আর D > A একই কথা।')),
        ex(rel('P ≥ Q = R ≥ S', 'P', 'S'),
          t('P ≥ Q = R ≥ S.', 'শৃঙ্খল P ≥ Q = R ≥ S।'), t('The relation between P and S.', 'P আর S-এর সম্পর্ক।'), t('Only ≥ and = lie on the path.', 'পথে শুধু ≥ আর = আছে।'),
          [t('No step on the way is strict.', 'পথের কোনো ধাপ কড়া নয়।'), t('So P ≥ S, not P > S.', 'তাই P ≥ S, P > S নয়।')],
          t('P ≥ S', 'সম্পর্ক: P ≥ S'), t('P could be equal to S when all four are equal.', 'চারটিই সমান হলে P, S-এর সমান হয়।')),
        ex(rel('E > F ≤ G = H', 'E', 'H'),
          t('E > F ≤ G = H.', 'শৃঙ্খল E > F ≤ G = H।'), t('The relation between E and H.', 'E আর H-এর সম্পর্ক।'), t('Look for a change of direction.', 'দিক বদল আছে কি না দেখো।'),
          [t('From E we go down to F.', 'E থেকে F-এ নামছি।'), t('From F we go up to G and H. So E and H cannot be compared.', 'F থেকে আবার G ও H-এ উঠছি। তাই E আর H-এর তুলনা হয় না।')],
          t('No definite relation', 'নির্দিষ্ট কোনো সম্পর্ক নেই'), t('E and H are both at least as high as F, nothing more is known.', 'E আর H দুটিই F-এর সমান বা ওপরে, আর কিছু জানা নেই।')),
        ex(concl('A > B, B ≥ C and D < C', ['A > D', 'B > D']),
          t('A > B ≥ C > D after turning D < C round.', 'D < C উল্টে নিলে A > B ≥ C > D।'), t('Which conclusions hold.', 'কোন সিদ্ধান্ত খাটে।'), t('Join everything into one chain.', 'সব জুড়ে একটি শৃঙ্খল বানাও।'),
          [t('A to D: A > B ≥ C > D, so A > D.', 'A থেকে D: A > B ≥ C > D, তাই A > D।'), t('B to D: B ≥ C > D, so B > D.', 'B থেকে D: B ≥ C > D, তাই B > D।')],
          BOTH, t('Each path has at least one > and no opposite sign.', 'প্রতিটি পথে অন্তত একটি > আছে, উল্টো চিহ্ন নেই।')),
        ex(concl('M > N, O ≥ N and P = O', ['M > P', 'P ≥ N']),
          t('M > N, O ≥ N, P = O.', 'M > N, O ≥ N আর P = O।'), t('Which conclusions hold.', 'কোন সিদ্ধান্ত খাটে।'), t('Take one conclusion at a time.', 'একটি একটি করে সিদ্ধান্ত নাও।'),
          [t('M to P: M > N ≤ O = P. The direction changes, so I is not certain.', 'M থেকে P: M > N ≤ O = P। দিক বদলেছে, তাই I নিশ্চিত নয়।'), t('P to N: P = O ≥ N, so P ≥ N.', 'P থেকে N: P = O ≥ N, তাই P ≥ N।')],
          ONLY2, t('Only the second path keeps one direction.', 'শুধু দ্বিতীয় পথে দিক একই থাকে।')),
        ex(concl('R ≤ S, S < T and U ≥ T', ['R < U', 'S ≥ U']),
          t('R ≤ S < T ≤ U.', 'শৃঙ্খল R ≤ S < T ≤ U।'), t('Which conclusions hold.', 'কোন সিদ্ধান্ত খাটে।'), t('Write U ≥ T as T ≤ U and join.', 'U ≥ T-কে T ≤ U লিখে জোড়ো।'),
          [t('R ≤ S < T ≤ U gives R < U.', 'R ≤ S < T ≤ U থেকে R < U।'), t('The same chain gives S < U, so S ≥ U is false.', 'একই শৃঙ্খল থেকে S < U, তাই S ≥ U ভুল।')],
          ONLY1, t('A strict < lies between S and U.', 'S আর U-এর মাঝে একটি কড়া < আছে।')),
      ],
    },
    // ─────────────────────────── INTERMEDIATE (difficulty 3) ───────────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Many statements, one path', 'অনেক বিবৃতি, একটি পথ'),
          body: t(
            r`With four or five statements do not try to join everything first. Take one conclusion, find its two letters, and travel from one to the other through common letters.

Statements such as X < V, U < W, V = U: to compare X and W go X < V, then V = U, then U < W. The path is X < V = U < W, so X < W.`,
            r`চার-পাঁচটি বিবৃতি থাকলে আগে সব জোড়ার চেষ্টা কোরো না। একটি সিদ্ধান্ত নাও, তার দুটি অক্ষর খোঁজো, আর সাধারণ অক্ষর ধরে একটি থেকে অন্যটিতে যাও।

যেমন X < V, U < W, V = U: X আর W তুলনা করতে প্রথমে X < V, তারপর V = U, তারপর U < W। পথটি X < V = U < W, তাই X < W।`,
          ),
        },
        {
          heading: t('Either I or II', 'হয় I নয় II'),
          body: t(
            r`Suppose we only know P ≥ Q. Then "P > Q" is not certain and "P = Q" is not certain. But one of the two **must** be true. The answer is then "either I or II".

Three things must hold together:

1. neither conclusion is certain alone,
2. both are about the same two letters,
3. together they cover every possible case.

The pair P > Q and P < Q fails the third test when P = Q is still possible.`,
            r`ধরো শুধু জানা আছে P ≥ Q। তাহলে "P > Q" নিশ্চিত নয়, "P = Q"-ও নিশ্চিত নয়। কিন্তু দুটির একটি সত্য **হবেই**। তখন উত্তর "হয় I নয় II"।

তিনটি শর্ত একসঙ্গে লাগে:

1. আলাদা করে কোনো সিদ্ধান্তই নিশ্চিত নয়,
2. দুটি সিদ্ধান্তে একই দুই অক্ষর,
3. দুটি মিলে সব সম্ভাব্য অবস্থা ঢেকে দেয়।

P = Q তখনও সম্ভব থাকলে P > Q আর P < Q জোড়াটি তৃতীয় শর্ত পূরণ করে না।`,
          ),
        },
        {
          heading: t('Coded signs', 'সংকেতে লেখা চিহ্ন'),
          body: t(
            r`Some questions hide the signs behind symbols such as @, #, %, & and ©. Decode first, then solve as usual.

- "X is not smaller than Y" means X ≥ Y.
- "X is not greater than Y" means X ≤ Y.
- "X is neither smaller than nor equal to Y" means X > Y.
- "X is neither greater than nor equal to Y" means X < Y.
- "X is neither greater than nor smaller than Y" means X = Y.`,
            r`কিছু প্রশ্নে চিহ্নের জায়গায় @, #, %, &, ©-এর মতো সংকেত থাকে। আগে সংকেত ভাঙো, তারপর আগের মতোই করো।

- "X, Y-এর চেয়ে ছোটো নয়" মানে X ≥ Y।
- "X, Y-এর চেয়ে বড়ো নয়" মানে X ≤ Y।
- "X, Y-এর চেয়ে ছোটোও নয়, সমানও নয়" মানে X > Y।
- "X, Y-এর চেয়ে বড়োও নয়, সমানও নয়" মানে X < Y।
- "X, Y-এর চেয়ে বড়োও নয়, ছোটোও নয়" মানে X = Y।`,
          ),
        },
      ],
      examples: [
        {
          question: concl('X < V, U < W, V = U and T > W', ['U ≤ X', 'X < W']),
          steps: [
            t('U to X: U = V > X, so U > X and I is false.', 'U থেকে X: U = V > X, তাই U > X, অর্থাৎ I ভুল।'),
            t('X to W: X < V = U < W, so X < W.', 'X থেকে W: X < V = U < W, তাই X < W।'),
          ],
          answer: ONLY2,
        },
        {
          question: concl('G ≥ H and H ≥ J', ['G > J', 'G = J']),
          steps: [
            t('G ≥ H ≥ J gives G ≥ J, so neither I nor II is certain alone.', 'G ≥ H ≥ J থেকে G ≥ J, তাই আলাদা করে I বা II নিশ্চিত নয়।'),
            t('G ≥ J means G > J or G = J, so one of the two must be true.', 'G ≥ J মানে G > J অথবা G = J, তাই দুটির একটি সত্য হবেই।'),
          ],
          answer: EITHER,
        },
        {
          question: concl('C < D, E < D and F = E', ['C > F', 'C < F']),
          steps: [
            t('C < D > E = F: C and F cannot be compared, so C can be greater, equal or smaller.', 'C < D > E = F: C আর F-এর তুলনা হয় না, তাই C বড়ো, সমান বা ছোটো হতে পারে।'),
            t('C = F fits neither conclusion, so it is not an either-or case.', 'C = F কোনো সিদ্ধান্তেই পড়ে না, তাই "হয় এটি নয় ওটি" নয়।'),
          ],
          answer: NEITHER,
        },
      ],
    },
    // ─────────────────────────── ADVANCED (difficulty 4-5) ───────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Three conclusions', 'তিনটি সিদ্ধান্ত'),
          body: t(
            r`With three conclusions, make two or three long chains from the statements and keep them in front of you. Judge every conclusion separately, then match your ticks with the options.

A branch is normal: from E ≥ F = G > H ≤ J, the letter J hangs on the other side of H. It can be compared with H, but not with E, F or G.`,
            r`তিনটি সিদ্ধান্ত থাকলে বিবৃতি থেকে দু-তিনটি লম্বা শৃঙ্খল বানিয়ে সামনে রাখো। প্রতিটি সিদ্ধান্ত আলাদা করে বিচার করো, তারপর তোমার টিকগুলি বিকল্পের সঙ্গে মেলাও।

শাখা থাকা স্বাভাবিক: E ≥ F = G > H ≤ J-তে J আছে H-এর অন্য দিকে। H-এর সঙ্গে J-এর তুলনা হয়, কিন্তু E, F বা G-এর সঙ্গে হয় না।`,
          ),
        },
        {
          heading: t('Filling the missing sign', 'না-থাকা চিহ্ন বসানো'),
          body: t(
            r`Work backwards from the conclusion.

- For **A > D**: every sign from A to D is >, ≥ or =, and at least one is >.
- For **A ≥ D**: every sign is ≥ or =, at least one is ≥, and there is no > (otherwise the stronger A > D follows).
- For **A = D**: every sign is =.

With two blanks, first see which blank is forced by the direction of the known signs.`,
            r`সিদ্ধান্ত থেকে পিছন দিকে ভাবো।

- **A > D** চাইলে: A থেকে D পর্যন্ত প্রতিটি চিহ্ন >, ≥ বা =, আর অন্তত একটি >।
- **A ≥ D** চাইলে: প্রতিটি চিহ্ন ≥ বা =, অন্তত একটি ≥, আর কোনো > নেই (থাকলে আরও জোরালো A > D পাওয়া যায়)।
- **A = D** চাইলে: প্রতিটি চিহ্ন =।

দুটি ফাঁকা থাকলে, জানা চিহ্নগুলির দিক দেখে কোন ফাঁকায় কী লাগবেই তা আগে ঠিক করো।`,
          ),
        },
        {
          heading: t('True but not the best: ≥ when > follows', 'সত্য হলেও সেরা নয়: > থাকতে ≥'),
          body: t(
            r`If the path gives A > D, mark the conclusion A > D as true. Exam questions are built around the strongest sign the path gives: ≥ path for a ≥ conclusion, > path for a > conclusion. So always write down the exact sign of the path before reading the conclusion.`,
            r`পথ থেকে A > D পেলে A > D সিদ্ধান্তকে সত্য ধরো। প্রশ্ন সাধারণত পথের সবচেয়ে জোরালো চিহ্নটি ঘিরেই তৈরি হয়: ≥ সিদ্ধান্তের জন্য ≥ পথ, > সিদ্ধান্তের জন্য > পথ। তাই সিদ্ধান্ত পড়ার আগে পথের আসল চিহ্নটি লিখে নাও।`,
          ),
        },
      ],
      examples: [
        {
          question: concl('E ≥ F, F = G, G > H and J ≥ H', ['E > H', 'J > F', 'E ≥ G']),
          steps: [
            t('Chain: E ≥ F = G > H ≤ J.', 'শৃঙ্খল: E ≥ F = G > H ≤ J।'),
            t('E > H is true, J > F is not certain, E ≥ G is true.', 'E > H সত্য, J > F নিশ্চিত নয়, E ≥ G সত্য।'),
          ],
          answer: t('Only conclusions I and III are true', 'শুধু সিদ্ধান্ত I ও III সত্য'),
        },
        {
          question: t('Which sign should replace the question mark (?) so that A > D is definitely true?\n\nExpression: A = B ? C ≥ D', 'প্রশ্নচিহ্নের (?) জায়গায় কোন চিহ্ন বসালে A > D নিশ্চিতভাবে সত্য হবে?\n\nরাশি: A = B ? C ≥ D'),
          steps: [
            t('The known signs = and ≥ give no strict sign.', 'জানা চিহ্ন = আর ≥ থেকে কোনো কড়া চিহ্ন আসে না।'),
            t('The blank must be >: A = B > C ≥ D gives A > D.', 'ফাঁকায় > লাগবে: A = B > C ≥ D থেকে A > D।'),
          ],
          answer: t('Sign >', 'চিহ্ন >'),
        },
        {
          question: t('Which of the conclusions is/are definitely true?\n\nStatements:\nK ≤ L, L < M, N ≥ M and O < N\nConclusions:\nI. K < N\nII. O < M', 'কোন সিদ্ধান্ত বা সিদ্ধান্তগুলি নিশ্চিতভাবে সত্য?\n\nবিবৃতি:\nK ≤ L, L < M, N ≥ M এবং O < N\nসিদ্ধান্ত:\nI. K < N\nII. O < M'),
          steps: [
            t('K ≤ L < M ≤ N, so K < N.', 'K ≤ L < M ≤ N, তাই K < N।'),
            t('O < N ≥ M: the direction changes at N, so O and M cannot be compared.', 'O < N ≥ M: N-এ দিক বদলায়, তাই O আর M-এর তুলনা হয় না।'),
          ],
          answer: ONLY1,
        },
      ],
    },
  ],
  strategy: {
    heading: t('A plan for every inequality question', 'অসমতার যেকোনো প্রশ্নের কৌশল'),
    sections: [
      { heading: t('1. Read the conclusion first', '১. আগে সিদ্ধান্ত পড়ো'), body: t('It tells you which two letters matter. Ignore the other statements.', 'তাতেই বোঝা যায় কোন দুটি অক্ষর লাগবে। বাকি বিবৃতি ছেড়ে দাও।') },
      { heading: t('2. Write the path', '২. পথটি লেখো'), body: t('Start at the first letter and go to the second through common letters. Turn a statement round whenever needed.', 'প্রথম অক্ষর থেকে সাধারণ অক্ষর ধরে দ্বিতীয় অক্ষরে যাও। দরকার হলে বিবৃতি উল্টে নাও।') },
      { heading: t('3. Check the direction', '৩. দিক যাচাই করো'), body: t('One pair of opposite signs on the path means no relation. Stop there.', 'পথে এক জোড়া উল্টো চিহ্ন থাকলেই কোনো সম্পর্ক নেই। সেখানেই থামো।') },
      { heading: t('4. Look for a strict sign', '৪. কড়া চিহ্ন খোঁজো'), body: t('One > or < on a one-way path makes the result strict. Only ≥ (or ≤) and = give ≥ (or ≤). Only = gives =.', 'একমুখী পথে একটি > বা < থাকলেই ফল কড়া। শুধু ≥ (বা ≤) ও = থাকলে ফল ≥ (বা ≤)। শুধু = থাকলে ফল =।') },
      { heading: t('5. Test for either-or last', '৫. "হয় এটি নয় ওটি" শেষে দেখো'), body: t('Only when both conclusions failed: same two letters, and every possible case covered.', 'দুটি সিদ্ধান্তই বাতিল হলে তবেই: একই দুই অক্ষর কি না, আর সব সম্ভাব্য অবস্থা ঢাকছে কি না।') },
    ],
  },
  practice: {
    question: concl('W > X, X ≥ Y and Z = Y', ['W > Z', 'X > Z']),
    steps: [
      t('W to Z: W > X ≥ Y = Z, so W > Z.', 'W থেকে Z: W > X ≥ Y = Z, তাই W > Z।'),
      t('X to Z: X ≥ Y = Z gives only X ≥ Z, so X > Z is not certain.', 'X থেকে Z: X ≥ Y = Z থেকে শুধু X ≥ Z, তাই X > Z নিশ্চিত নয়।'),
    ],
    answer: ONLY1,
  },
  rules: [
    { label: t('Same direction, with a strict sign', 'একই দিক, সঙ্গে কড়া চিহ্ন'), latex: r`A > B \geq C \;\Rightarrow\; A > C`, explain: t('One > on the path makes the result >.', 'পথে একটি > থাকলেই ফল >।') },
    { label: t('Same direction, no strict sign', 'একই দিক, কড়া চিহ্ন নেই'), latex: r`A \geq B = C \;\Rightarrow\; A \geq C`, explain: t('Equality stays possible.', 'সমান হওয়ার সম্ভাবনা থেকে যায়।') },
    { label: t('Opposite direction', 'উল্টো দিক'), latex: r`A > B < C \;\Rightarrow\; \text{?}`, explain: t('A and C cannot be compared.', 'A আর C-এর তুলনা হয় না।') },
    { label: t('Turning a relation round', 'সম্পর্ক উল্টে লেখা'), latex: r`A \geq B \;\Leftrightarrow\; B \leq A`, explain: t('Swap the letters and turn the sign.', 'অক্ষর দুটি অদলবদল করো আর চিহ্ন উল্টে দাও।') },
    { label: t('Either-or', 'হয় এটি নয় ওটি'), latex: r`A \geq B \;\Leftrightarrow\; A > B \ \text{or}\ A = B`, explain: t('If only A ≥ B is known, then one of A > B and A = B must be true.', 'শুধু A ≥ B জানা থাকলে A > B আর A = B-এর একটি সত্য হবেই।') },
  ],
  tips: [
    t('"Can be true" is not "definitely true".', '"সত্য হতে পারে" আর "নিশ্চিতভাবে সত্য" এক নয়।'),
    t('≥ and = on the path never create a > by themselves.', 'পথে শুধু ≥ আর = থাকলে কখনও > পাওয়া যায় না।'),
    t('Do not compare two letters just because both are above (or below) a third one.', 'দুটি অক্ষর একটি তৃতীয় অক্ষরের ওপরে (বা নিচে) বলেই তাদের তুলনা কোরো না।'),
    t('In coded questions, decode everything before solving.', 'সংকেতের প্রশ্নে সমাধানের আগে সব সংকেত ভাঙো।'),
    t('A letter outside the path has no effect on that conclusion.', 'পথের বাইরের অক্ষর ওই সিদ্ধান্তে কোনো প্রভাব ফেলে না।'),
  ],
};
