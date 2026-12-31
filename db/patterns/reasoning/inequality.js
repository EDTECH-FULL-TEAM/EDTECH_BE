'use strict';

// Question patterns for Inequality. Keys match the `pattern` field set by
// scripts/generators/supplement/reasoning_inequality.js.
const t = (en, bn) => ({ en, bn });

const ASK_EN = 'Which of the conclusions is/are definitely true?';
const ASK_BN = 'কোন সিদ্ধান্ত বা সিদ্ধান্তগুলি নিশ্চিতভাবে সত্য?';
const q = (statements, conclusions) => {
  const list = conclusions.map((c, i) => `${['I', 'II', 'III'][i]}. ${c}`).join('\n');
  return t(`${ASK_EN}\n\nStatements:\n${statements}\nConclusions:\n${list}`, `${ASK_BN}\n\nবিবৃতি:\n${statements.replace(' and ', ' এবং ')}\nসিদ্ধান্ত:\n${list}`);
};
const CODE_EN = 'X @ Y means X > Y.\nX # Y means X ≥ Y.\nX % Y means X = Y.\nX & Y means X ≤ Y.\nX © Y means X < Y.';
const CODE_BN = 'X @ Y মানে X > Y।\nX # Y মানে X ≥ Y।\nX % Y মানে X = Y।\nX & Y মানে X ≤ Y।\nX © Y মানে X < Y।';
const coded = (statements, conclusions) => {
  const base = q(statements, conclusions);
  const [head, ...rest] = base.en.split('\n\n');
  const [headBn, ...restBn] = base.bn.split('\n\n');
  return t(`${head}\n\n${CODE_EN}\n\n${rest.join('\n\n')}`, `${headBn}\n\n${CODE_BN}\n\n${restBn.join('\n\n')}`);
};

const BOTH = t('Both the conclusions I and II are true', 'সিদ্ধান্ত I ও II দুটিই সত্য');
const ONLY1 = t('Only conclusion I is true', 'শুধু সিদ্ধান্ত I সত্য');
const ONLY2 = t('Only conclusion II is true', 'শুধু সিদ্ধান্ত II সত্য');
const NEITHER = t('Neither conclusion I nor II is true', 'সিদ্ধান্ত I বা II কোনোটিই সত্য নয়');
const EITHER = t('Either conclusion I or conclusion II is true', 'হয় সিদ্ধান্ত I, নয় সিদ্ধান্ত II সত্য');

const doc = {
  subject: 'reasoning',
  topic: 'inequality',
  patterns: [
    {
      key: 'two_conclusions',
      emoji: '⚖️',
      name: t('Statements with two conclusions', 'বিবৃতি ও দুটি সিদ্ধান্ত'),
      spot: t('A few relations such as A > D or B < C are given separately, followed by conclusions I and II. This is the most common shape.', 'A > D বা B < C-এর মতো কয়েকটি সম্পর্ক আলাদা আলাদা দেওয়া থাকে, তার পরে সিদ্ধান্ত I ও II। এই ধরনটিই সবচেয়ে বেশি আসে।'),
      method: [
        t('For each conclusion, look only at its two letters and find the statements that connect them.', 'প্রতিটি সিদ্ধান্তে শুধু তার দুটি অক্ষর দেখো, আর যে বিবৃতিগুলি তাদের জোড়ে সেগুলি খুঁজে বের করো।'),
        t('Write that path in one line, turning statements round where needed (B < C is the same as C > B).', 'সেই পথটি এক লাইনে লেখো; দরকার হলে বিবৃতি উল্টে নাও (B < C আর C > B একই কথা)।'),
        t('If all signs face the same way, the letters can be compared; if two signs face opposite ways, they cannot.', 'সব চিহ্ন একই দিকে মুখ করলে তুলনা করা যায়; দুটি চিহ্ন উল্টো দিকে থাকলে তুলনা করা যায় না।'),
      ],
      example: {
        question: q('M ≥ N, N > O and P ≤ O', ['M > O', 'P < N']),
        steps: [
          t('From M to O: M ≥ N > O. There is one > on the way, so M > O. I is true.', 'M থেকে O: M ≥ N > O। পথে একটি > আছে, তাই M > O। I সত্য।'),
          t('From P to N: P ≤ O < N. So P < N. II is true.', 'P থেকে N: P ≤ O < N। তাই P < N। II সত্য।'),
        ],
        answer: BOTH,
      },
      tryIt: {
        question: q('K > L, M ≥ L and N = M', ['K > M', 'N ≥ L']),
        options: [BOTH, ONLY1, ONLY2, NEITHER],
        correct: 2,
        explanation: [
          t('K to M: K > L ≤ M. The signs face opposite ways, so I is not certain.', 'K থেকে M: K > L ≤ M। চিহ্ন দুটি উল্টো দিকে, তাই I নিশ্চিত নয়।'),
          t('N to L: N = M ≥ L, so N ≥ L. Only II is true.', 'N থেকে L: N = M ≥ L, তাই N ≥ L। শুধু II সত্য।'),
        ],
      },
      trap: t('Two letters that are both greater than a third one cannot be compared with each other.', 'দুটি অক্ষর একটি তৃতীয় অক্ষরের চেয়ে বড়ো হলেও তাদের নিজেদের মধ্যে তুলনা করা যায় না।'),
      difficulty: 'beginner',
    },
    {
      key: 'single_chain',
      emoji: '🔗',
      name: t('One combined chain', 'একটি জোড়া শৃঙ্খল'),
      spot: t('Everything is already joined in one line, for example P > Q ≥ R = S < T.', 'সব সম্পর্ক আগে থেকেই এক লাইনে জোড়া থাকে, যেমন P > Q ≥ R = S < T।'),
      method: [
        t('Put your finger on the first letter and walk to the second one.', 'প্রথম অক্ষরে আঙুল রেখে দ্বিতীয় অক্ষর পর্যন্ত যাও।'),
        t('Read only the signs you cross. Signs outside that part do not matter.', 'শুধু পেরোনো চিহ্নগুলি পড়ো। বাইরের চিহ্নের কোনো দাম নেই।'),
        t('If the question says NOT definitely true, find the one option that the chain does not guarantee.', 'প্রশ্নে "নিশ্চিতভাবে সত্য নয়" চাইলে সেই বিকল্পটি খোঁজো যা শৃঙ্খল থেকে নিশ্চিত হয় না।'),
      ],
      example: {
        question: t('Which of the conclusions is/are definitely true?\n\nStatement:\nP > Q ≥ R = S < T\nConclusions:\nI. P > S\nII. Q > T', 'কোন সিদ্ধান্ত বা সিদ্ধান্তগুলি নিশ্চিতভাবে সত্য?\n\nবিবৃতি:\nP > Q ≥ R = S < T\nসিদ্ধান্ত:\nI. P > S\nII. Q > T'),
        steps: [
          t('P to S: P > Q ≥ R = S, so P > S. I is true.', 'P থেকে S: P > Q ≥ R = S, তাই P > S। I সত্য।'),
          t('Q to T: Q ≥ R = S < T. The direction changes, so II is not certain.', 'Q থেকে T: Q ≥ R = S < T। দিক বদলে গেছে, তাই II নিশ্চিত নয়।'),
        ],
        answer: ONLY1,
      },
      tryIt: {
        question: t('If the expression given below is true, which of the following is definitely true?\n\nExpression: A ≤ B = C < D ≥ E', 'নীচের রাশিটি সত্য হলে, বিকল্পগুলির কোনটি নিশ্চিতভাবে সত্য?\n\nরাশি: A ≤ B = C < D ≥ E'),
        options: [t('A < C', 'A < C'), t('A < D', 'A < D'), t('E < B', 'E < B'), t('B > E', 'B > E')],
        correct: 1,
        explanation: [
          t('A to D: A ≤ B = C < D. There is a < on the way, so A < D.', 'A থেকে D: A ≤ B = C < D। পথে একটি < আছে, তাই A < D।'),
          t('A to C is only A ≤ C, and E cannot be compared with B because the direction changes at D.', 'A থেকে C শুধু A ≤ C, আর D-তে দিক বদলায় বলে E-এর সঙ্গে B-এর তুলনা হয় না।'),
        ],
      },
      trap: t('A sign that lies outside the two letters you are comparing has no effect.', 'যে দুটি অক্ষর তুলনা করছ তার বাইরের চিহ্নের কোনো প্রভাব নেই।'),
      difficulty: 'beginner',
    },
    {
      key: 'three_conclusions',
      emoji: '3️⃣',
      name: t('Three conclusions', 'তিনটি সিদ্ধান্ত'),
      spot: t('The same kind of statements, but with conclusions I, II and III and options such as "Only I and III".', 'একই রকম বিবৃতি, কিন্তু সিদ্ধান্ত I, II ও III, আর বিকল্পে থাকে "শুধু I ও III"-এর মতো কথা।'),
      method: [
        t('First join the statements into as few long chains as you can.', 'প্রথমে বিবৃতিগুলি জুড়ে যত কম সংখ্যক লম্বা শৃঙ্খল হয় বানাও।'),
        t('Check the conclusions one at a time and mark each with a tick or a cross.', 'সিদ্ধান্তগুলি একটি একটি করে যাচাই করো, আর প্রতিটির পাশে টিক বা কাটা দাও।'),
        t('Only then look at the options; cross out options as soon as one conclusion is decided.', 'তারপর বিকল্প দেখো; একটি সিদ্ধান্তের ফল জানা গেলেই অমিল বিকল্পগুলি কেটে দাও।'),
      ],
      example: {
        question: q('E ≥ F, F = G, G > H and J ≥ H', ['E > H', 'J > F', 'E ≥ G']),
        steps: [
          t('Chain: E ≥ F = G > H ≤ J.', 'শৃঙ্খল: E ≥ F = G > H ≤ J।'),
          t('I: E to H crosses ≥, =, >, so E > H is true.', 'I: E থেকে H পর্যন্ত ≥, =, > আছে, তাই E > H সত্য।'),
          t('II: J and F are on two sides of H, so J > F is not certain.', 'II: J আর F আছে H-এর দুই দিকে, তাই J > F নিশ্চিত নয়।'),
          t('III: E ≥ F = G gives E ≥ G, which is true.', 'III: E ≥ F = G থেকে E ≥ G, এটি সত্য।'),
        ],
        answer: t('Only conclusions I and III are true', 'শুধু সিদ্ধান্ত I ও III সত্য'),
      },
      tryIt: {
        question: q('S < T, T ≤ U and V > U', ['S < U', 'V > T', 'V > S']),
        options: [
          t('Only conclusions I and II are true', 'শুধু সিদ্ধান্ত I ও II সত্য'),
          t('Only conclusions II and III are true', 'শুধু সিদ্ধান্ত II ও III সত্য'),
          t('All the conclusions I, II and III are true', 'সিদ্ধান্ত I, II ও III সবগুলিই সত্য'),
          t('Only conclusion I is true', 'শুধু সিদ্ধান্ত I সত্য'),
        ],
        correct: 2,
        explanation: [
          t('Chain: S < T ≤ U < V.', 'শৃঙ্খল: S < T ≤ U < V।'),
          t('S < U, V > T and V > S all have a strict sign on the way, so all three are true.', 'S < U, V > T আর V > S, তিনটির পথেই একটি কড়া চিহ্ন আছে, তাই তিনটিই সত্য।'),
        ],
      },
      trap: t('Do not stop after finding two true conclusions; the third one can be true as well.', 'দুটি সত্য সিদ্ধান্ত পেয়েই থেমো না; তৃতীয়টিও সত্য হতে পারে।'),
      difficulty: 'intermediate',
    },
    {
      key: 'either_or',
      emoji: '🔀',
      name: t('Either conclusion I or II', 'হয় সিদ্ধান্ত I, নয় II'),
      spot: t('Neither conclusion is certain by itself, both use the same two letters, and an option says "either I or II".', 'আলাদা করে কোনো সিদ্ধান্তই নিশ্চিত নয়, দুটিতে একই দুই অক্ষর, আর একটি বিকল্পে "হয় I নয় II" থাকে।'),
      method: [
        t('First check each conclusion alone. If one is certain, it is not an either-or case.', 'প্রথমে প্রতিটি সিদ্ধান্ত আলাদা করে দেখো। কোনো একটি নিশ্চিত হলে "হয় এটি নয় ওটি" হবে না।'),
        t('List what is still possible between the two letters: greater, equal, smaller.', 'দুই অক্ষরের মধ্যে কী কী এখনও সম্ভব লেখো: বড়ো, সমান, ছোটো।'),
        t('If every possible case fits I or II, the answer is "either". If one case is left out, the answer is "neither".', 'প্রতিটি সম্ভাব্য অবস্থা I বা II-তে পড়লে উত্তর "হয় I নয় II"। একটি অবস্থা বাদ থাকলে উত্তর "কোনোটিই নয়"।'),
      ],
      examples: [
        {
          question: q('M ≥ N and N = K', ['M > K', 'M = K']),
          steps: [
            t('M ≥ N = K, so M ≥ K: M is greater than K or equal to K.', 'M ≥ N = K, তাই M ≥ K: M, K-এর চেয়ে বড়ো অথবা সমান।'),
            t('I covers "greater", II covers "equal". Nothing else is possible, so one of them must be true.', 'I ধরে "বড়ো", II ধরে "সমান"। আর কিছু সম্ভব নয়, তাই একটি সত্য হবেই।'),
          ],
          answer: EITHER,
        },
        {
          question: q('M > N and K > N', ['M > K', 'M < K']),
          steps: [
            t('M and K are both above N, so M can be greater, equal or smaller.', 'M আর K দুটিই N-এর ওপরে, তাই M বড়ো, সমান বা ছোটো হতে পারে।'),
            t('The case M = K fits neither I nor II, so "either" is wrong.', 'M = K অবস্থাটি I বা II কোনোটিতেই পড়ে না, তাই "হয় I নয় II" ভুল।'),
          ],
          answer: NEITHER,
        },
      ],
      tryIt: {
        question: q('D ≤ E and E ≤ F', ['D < F', 'D = F']),
        options: [ONLY1, NEITHER, BOTH, EITHER],
        correct: 3,
        explanation: [
          t('D ≤ E ≤ F gives D ≤ F.', 'D ≤ E ≤ F থেকে D ≤ F।'),
          t('D ≤ F means D < F or D = F, which are exactly I and II.', 'D ≤ F মানে D < F অথবা D = F, ঠিক I আর II।'),
        ],
      },
      shortcut: t('≥ splits into > and =; ≤ splits into < and =.', '≥ ভাঙলে > আর =; ≤ ভাঙলে < আর =।'),
      trap: t('> and < alone do not make an either-or pair while equality is still possible.', 'সমান হওয়া তখনও সম্ভব থাকলে শুধু > আর < মিলে "হয় এটি নয় ওটি" হয় না।'),
      difficulty: 'intermediate',
    },
    {
      key: 'coded_symbols',
      emoji: '🔣',
      name: t('Coded inequalities (@ # % & ©)', 'সংকেতে লেখা অসমতা (@ # % & ©)'),
      spot: t('Symbols such as @, #, %, & and © stand for the signs, and their meanings are given above the statements.', '@, #, %, &, ©-এর মতো সংকেত চিহ্নের জায়গায় বসে, আর তাদের অর্থ বিবৃতির ওপরে দেওয়া থাকে।'),
      method: [
        t('Write the real sign beside every meaning on your rough sheet.', 'রাফ খাতায় প্রতিটি অর্থের পাশে আসল চিহ্নটি লেখো।'),
        t('Rewrite all statements and conclusions with real signs before comparing.', 'তুলনা করার আগে সব বিবৃতি ও সিদ্ধান্ত আসল চিহ্নে নতুন করে লেখো।'),
        t('"Not smaller than" is ≥, "not greater than" is ≤, "neither smaller than nor equal to" is >.', '"ছোটো নয়" মানে ≥, "বড়ো নয়" মানে ≤, "ছোটোও নয়, সমানও নয়" মানে >।'),
      ],
      example: {
        question: coded('A @ B, B % C and D © C', ['A @ C', 'D @ B']),
        steps: [
          t('Decode: A > B, B = C, D < C. Conclusions: A > C and D > B.', 'সংকেত ভাঙলে: A > B, B = C, D < C। সিদ্ধান্ত: A > C ও D > B।'),
          t('A > B = C gives A > C. D < C = B gives D < B, so II is false.', 'A > B = C থেকে A > C। D < C = B থেকে D < B, তাই II ভুল।'),
        ],
        answer: ONLY1,
      },
      tryIt: {
        question: coded('K # L and L @ M', ['K @ M', 'L % K']),
        options: [ONLY2, ONLY1, NEITHER, BOTH],
        correct: 1,
        explanation: [
          t('Decode: K ≥ L, L > M. Conclusions: K > M and L = K.', 'সংকেত ভাঙলে: K ≥ L, L > M। সিদ্ধান্ত: K > M ও L = K।'),
          t('K ≥ L > M gives K > M. K ≥ L does not make them equal, so only I is true.', 'K ≥ L > M থেকে K > M। K ≥ L থেকে সমান হওয়া নিশ্চিত হয় না, তাই শুধু I সত্য।'),
        ],
      },
      trap: t('The same symbol can have a different meaning in the next question. Read the meanings every time.', 'একই সংকেতের অর্থ পরের প্রশ্নে আলাদা হতে পারে। প্রতিবার অর্থগুলি পড়ো।'),
      difficulty: 'intermediate',
    },
    {
      key: 'missing_sign',
      emoji: '❓',
      name: t('Fill the sign or pick the expression', 'চিহ্ন বসাও বা রাশি বেছে নাও'),
      spot: t('A sign is missing (? or blanks), or four expressions are given and you must find the one that makes a conclusion definitely true.', 'একটি চিহ্ন নেই (? বা ফাঁকা জায়গা), অথবা চারটি রাশি দিয়ে জানতে চায় কোনটি একটি সিদ্ধান্তকে নিশ্চিত করে।'),
      method: [
        t('Write what you need: for P > S, every sign from P to S must be >, ≥ or =, with at least one >.', 'কী চাই আগে লেখো: P > S পেতে P থেকে S পর্যন্ত প্রতিটি চিহ্ন >, ≥ বা = হবে, আর অন্তত একটি > থাকবে।'),
        t('See what the known signs already give and what is still missing.', 'জানা চিহ্নগুলি থেকে কী পাওয়া যাচ্ছে আর কী বাকি আছে দেখো।'),
        t('Put each option in and reject those that break the direction or give only ≥.', 'প্রতিটি বিকল্প বসিয়ে দেখো; যেটিতে দিক ভেঙে যায় বা শুধু ≥ পাওয়া যায় সেটি বাদ দাও।'),
      ],
      example: {
        question: t('Which sign should replace the question mark (?) so that P > S is definitely true?\n\nExpression: P ≥ Q ? R = S', 'প্রশ্নচিহ্নের (?) জায়গায় কোন চিহ্ন বসালে P > S নিশ্চিতভাবে সত্য হবে?\n\nরাশি: P ≥ Q ? R = S'),
        steps: [
          t('The known signs are ≥ and =. They give no strict sign, so the blank must give it.', 'জানা চিহ্ন ≥ আর =। এতে কোনো কড়া চিহ্ন নেই, তাই ফাঁকা জায়গাকেই সেটা দিতে হবে।'),
          t('With >: P ≥ Q > R = S, so P > S. With ≥ or = we get only P ≥ S.', '> বসালে: P ≥ Q > R = S, তাই P > S। ≥ বা = বসালে পাওয়া যায় শুধু P ≥ S।'),
        ],
        answer: t('Sign >', 'চিহ্ন >'),
      },
      tryIt: {
        question: t('Which of the following expressions makes X > Z definitely true?', 'নীচের কোন রাশিটি X > Z-কে নিশ্চিতভাবে সত্য করে?'),
        options: [t('X ≥ Y ≥ Z', 'X ≥ Y ≥ Z'), t('X > Y < Z', 'X > Y < Z'), t('X ≥ Y > Z', 'X ≥ Y > Z'), t('X = Y ≤ Z', 'X = Y ≤ Z')],
        correct: 2,
        explanation: [
          t('X ≥ Y > Z has one > on the way, so X > Z.', 'X ≥ Y > Z-এর পথে একটি > আছে, তাই X > Z।'),
          t('X ≥ Y ≥ Z gives only X ≥ Z; the other two cannot give X > Z.', 'X ≥ Y ≥ Z থেকে পাওয়া যায় শুধু X ≥ Z; বাকি দুটি থেকে X > Z পাওয়া যায় না।'),
        ],
      },
      trap: t('An option that gives only ≥ does not make a > conclusion definitely true.', 'যে বিকল্পে শুধু ≥ পাওয়া যায় তা > সিদ্ধান্তকে নিশ্চিত করে না।'),
      difficulty: 'advanced',
    },
  ],
};

// This page joins single line ends into one line, so each one is written as a Markdown hard break.
const lines = (s) => s.replace(/([^\n\s])\n(?=[^\n])/g, '$1  \n');
for (const p of doc.patterns) {
  for (const item of [...(p.examples ?? [p.example]), p.tryIt]) item.question = t(lines(item.question.en), lines(item.question.bn));
}

module.exports = doc;
