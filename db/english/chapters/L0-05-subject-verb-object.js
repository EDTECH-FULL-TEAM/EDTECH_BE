'use strict';

/**
 * L0-05 Subject, Verb and Object — pilot chapter (roadmap P2-C1). Sets the writing standard for the whole book.
 * Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: present-tense sentences only. Things taught later are named where they appear (verb-s → L2-02,
 * a / an → L0-08, he / she / him / her → L0-09, be-verbs → L0-06), never taught here in full.
 */

const pad = (n) => String(n).padStart(2, '0');
/** Practice item without its id; ids are given in order by part(). */
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, breakdown, note) => ({ bn, en, ...(breakdown && { breakdown }), ...(note && { note }) });
const S = (bn, en) => [bn, en, 'Subject'];
const V = (bn, en) => [bn, en, 'Verb'];
const O = (bn, en) => [bn, en, 'Object'];
const PLACE = (bn, en) => [bn, en, 'Place'];
const TIME = (bn, en) => [bn, en, 'Time'];
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L0-05-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L0-05',
  level: 0,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বাক্যের তিনটি মূল অংশ — Subject (কর্তা), Verb (ক্রিয়া) আর Object (কর্ম) — চেনা, আর বাংলার "আমি ভাত খাই" কেন ইংরেজিতে "I eat rice" হয়, তা বোঝা।',
    en: 'The three core parts of a sentence (subject, verb, object), and why English puts the verb in the middle.',
  },
  prerequisites: ['L0-04'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'What is a sentence?', bn: 'বাক্য কাকে বলে?' },
      minutes: 10,
      concepts: ['svo.order', 'sentence.capital_full_stop'],
      learn: 'এই পাঠে আমরা জানব **বাক্য (sentence)** কাকে বলে। কয়েকটা শব্দ পাশাপাশি বসালেই বাক্য হয় না — শব্দগুলো মিলে যখন একটা **সম্পূর্ণ কথা** বোঝায়, তখনই সেটা বাক্য। আমরা দেখব একটা ইংরেজি বাক্যে কী কী থাকতেই হয়, আর কীভাবে বাক্য লেখা শুরু ও শেষ করতে হয়।',
      why: 'ইংরেজি বলা, পড়া বা লেখা — সবই বাক্য দিয়ে। পরীক্ষার অনুবাদ, চিঠি, report, précis — সব জায়গায় তোমাকে ঠিকঠাক বাক্য লিখতে হবে। বাক্য কী, সেটা না বুঝলে পরের সব নিয়ম মনে রাখা কঠিন হয়। তাই একদম গোড়া থেকে শুরু করছি।',
      concept: `বাংলায় ভাবো: **"আমি ভাত খাই।"** — কথাটা পুরো বোঝা গেল। কে খায়? আমি। কী করে? খায়। কী খায়? ভাত। এটা একটা **বাক্য**।

এবার দেখো: **"ভাত আমি সকালে।"** — কিছু একটা যেন বাকি থেকে গেল, তাই না? কী করি, সেটাই নেই। তাই এটা সম্পূর্ণ বাক্য নয়।

অর্থাৎ বাক্যে সাধারণত থাকে: **কেউ বা কিছু** (যার কথা বলছি), আর সে **কী করে**।`,
      explain: `**বাক্য = শব্দের এমন দল, যা একটা সম্পূর্ণ মনের ভাব প্রকাশ করে।**

ইংরেজিতেও একই কথা। "I eat rice." — এটা সম্পূর্ণ বাক্য। কিন্তু "rice in the morning" — এটা বাক্য নয়, কারণ কে কী করছে তা বোঝা যাচ্ছে না।

একটা সম্পূর্ণ ইংরেজি বাক্যে দুটো জিনিস লাগবেই:

1. **Subject (কর্তা)** — যার কথা বলছি। যেমন I, Rina, dogs।
2. **Verb (ক্রিয়া)** — সে কী করে। যেমন eat, sings, bark।

অনেক বাক্যে তৃতীয় একটা অংশও থাকে — **Object (কর্ম)**, অর্থাৎ কাজটা কীসের উপর হচ্ছে। "I eat **rice**." — এখানে rice হল object। এই তিনটে জিনিস — Subject, Verb আর Object — নিয়েই এই পুরো অধ্যায়।

ইংরেজি বাক্য লেখার দুটো ছোট নিয়ম এখনই মনে রাখো:

- বাক্যের **প্রথম অক্ষর বড় হাতের (capital letter)**: **I** eat rice. **M**y mother cooks fish.
- বাক্যের শেষে **full stop (.)** — বাংলার দাঁড়ির (।) মতো। ইংরেজি বাক্যের শেষে কখনো দাঁড়ি বসে না।

আরেকটা কথা: ইংরেজিতে **"I" (আমি) সবসময় বড় হাতের** — বাক্যের মাঝখানেও: My brother and **I** play cricket.`,
      rules: [
        { formula: 'Sentence = Subject + Verb (+ Object)', note: 'সম্পূর্ণ বাক্যে কর্তা আর ক্রিয়া থাকতেই হবে; অনেক বাক্যে কর্মও থাকে।' },
        { formula: 'Capital letter … full stop (.)', note: 'বাক্য শুরু হয় বড় হাতের অক্ষরে, শেষ হয় full stop দিয়ে — দাঁড়ি দিয়ে নয়।' },
      ],
      examples: [
        ex('আমি ভাত খাই।', 'I eat rice.', [S('আমি', 'I'), V('খাই', 'eat'), O('ভাত', 'rice')]),
        ex('পাখি ওড়ে।', 'Birds fly.', [S('পাখি', 'Birds'), V('ওড়ে', 'fly')], 'এখানে object নেই, তবু বাক্য সম্পূর্ণ — কারণ কে আর কী করে, দুটোই আছে।'),
        ex('কুকুর ঘেউ ঘেউ করে।', 'Dogs bark.', [S('কুকুর', 'Dogs'), V('ঘেউ ঘেউ করে', 'bark')], 'বাংলায় তিন শব্দ, ইংরেজিতে এক শব্দ: bark।'),
        ex('আমরা চা খাই।', 'We drink tea.', [S('আমরা', 'We'), V('খাই', 'drink'), O('চা', 'tea')], 'বাংলায় চা "খাই", কিন্তু ইংরেজিতে চা, জল, দুধ — এগুলো drink করি, eat নয়।'),
        ex('তারা ফুটবল খেলে।', 'They play football.', [S('তারা', 'They'), V('খেলে', 'play'), O('ফুটবল', 'football')]),
        ex('রিনা গান গায়।', 'Rina sings.', [S('রিনা', 'Rina'), V('গান গায়', 'sings')], 'বাংলায় "গান গায়" দুই শব্দ; ইংরেজিতে শুধু sings — sing মানেই গান গাওয়া।'),
        ex('আমার মা মাছ রান্না করেন।', 'My mother cooks fish.', [S('আমার মা', 'My mother'), V('রান্না করেন', 'cooks'), O('মাছ', 'fish')]),
      ],
      translate: [
        { bn: 'আমি জল খাই।', en: 'I drink water.', literal: 'I water eat.', note: 'দুটো ভুল এড়াতে হবে: শব্দের ক্রম, আর জলের সঙ্গে eat নয়, drink।' },
        { bn: 'তারা ক্রিকেট খেলে।', en: 'They play cricket.', literal: 'They cricket play.', note: 'ইংরেজিতে verb (play) বসে subject-এর ঠিক পরে।' },
        { bn: 'আমরা বাংলা বলি।', en: 'We speak Bengali.', literal: 'We Bengali speak.', note: 'ভাষার নাম ইংরেজিতে বড় হাতের অক্ষরে শুরু হয়: Bengali, English, Hindi।' },
        { bn: 'আমি ইংরেজি শিখি।', en: 'I learn English.', literal: 'I English learn.', note: 'কে শেখে (I), কী করে (learn), কী শেখে (English) — এই ক্রমে।' },
      ],
      rightWrong: [
        { wrong: 'i eat rice.', right: 'I eat rice.', why: '"I" (আমি) সবসময় বড় হাতের, আর বাক্যের প্রথম অক্ষরও বড় হাতের।' },
        { wrong: 'I eat rice।', right: 'I eat rice.', why: 'ইংরেজি বাক্যের শেষে দাঁড়ি (।) নয়, full stop (.) বসে।' },
        { wrong: 'Rice I eat.', right: 'I eat rice.', why: 'ইংরেজিতে কর্তা (I) আগে, তারপর ক্রিয়া, তারপর কর্ম। ক্রম বদলালে বাক্য ভুল হয়ে যায়।' },
        { wrong: 'Rice in the morning.', right: 'I eat rice in the morning.', why: 'প্রথমটায় কর্তা আর ক্রিয়া নেই — কে কী করছে বোঝা যায় না, তাই এটা সম্পূর্ণ বাক্য নয়।' },
      ],
      mistakes: [
        { title: 'বাক্যের শেষে দাঁড়ি (।) দেওয়া', body: 'বাংলা লেখার অভ্যাসে অনেকে ইংরেজি বাক্যের শেষেও দাঁড়ি দেয়। ইংরেজিতে সবসময় full stop (.) বসবে।' },
        { title: 'ছোট হাতের "i" লেখা', body: '"আমি" মানে **I** — সবসময় বড় হাতের, বাক্যের মাঝখানেও: My brother and **I** play cricket.' },
        { title: 'ক্রিয়া ছাড়াই বাক্য শেষ করা', body: '"আমি একজন ছাত্র" — বাংলায় ক্রিয়া ছাড়াই চলে, কিন্তু ইংরেজিতে ক্রিয়া লাগবেই: I **am** a student. এই am / is / are শিখবে পরের অধ্যায়ে (L0-06)।' },
      ],
      realLife: 'দোকানে গিয়ে বলতে পারো: **"I want rice."** বন্ধুকে বলতে পারো: **"I like cricket."** — দুটোই সম্পূর্ণ বাক্য: কে (I), কী করে (want / like), কী (rice / cricket)। অফিসের চিঠি থেকে পরীক্ষার উত্তর — সব জায়গায় এই একই ভিত।',
      revision: [
        'বাক্য মানে শব্দের এমন দল, যা একটা সম্পূর্ণ কথা বোঝায়।',
        'সম্পূর্ণ বাক্যে **Subject (কর্তা)** আর **Verb (ক্রিয়া)** থাকতেই হবে; অনেক বাক্যে **Object (কর্ম)**-ও থাকে।',
        'বাক্য শুরু হয় বড় হাতের অক্ষরে, শেষ হয় full stop (.) দিয়ে — দাঁড়ি (।) দিয়ে নয়।',
        '"I" সবসময় বড় হাতের অক্ষরে লেখা হয়।',
      ],
      items: [
        q('mcq', 1, 'svo.order', { prompt: { bn: 'কোনটি একটি সম্পূর্ণ বাক্য?' }, options: ['I eat rice.', 'rice in the morning', 'eat rice every day'], answer: 0, whyWrong: [null, 'এখানে কে কী করছে — কর্তা আর ক্রিয়া, কোনোটাই নেই।', 'কর্তা নেই — কে খায়, বোঝা যাচ্ছে না।'] }, '"I eat rice."-এ কর্তা (I), ক্রিয়া (eat) আর কর্ম (rice) আছে, তাই কথাটা সম্পূর্ণ।'),
        q('mcq', 1, 'sentence.capital_full_stop', { prompt: { bn: 'ইংরেজি বাক্যের শেষে কোন চিহ্ন বসে?' }, options: ['দাঁড়ি (।)', 'full stop (.)', 'কোনো চিহ্ন বসে না'], answer: 1, whyWrong: ['দাঁড়ি শুধু বাংলায় বসে, ইংরেজিতে নয়।', null, 'সাধারণ বাক্যের শেষে চিহ্ন দিতেই হয়।'] }, 'ইংরেজিতে সাধারণ বাক্যের শেষে দাঁড়ি নয়, **full stop (.)** বসে; প্রশ্ন হলে অন্য চিহ্ন (?)। যেমন: I am ready. (আমি তৈরি।)'),
        q('mcq', 1, 'sentence.capital_full_stop', { prompt: { bn: 'কোন বাক্যটি ঠিকভাবে লেখা?' }, options: ['i like tea.', 'I like tea.', 'I like tea।'], answer: 1, whyWrong: ['"I" আর বাক্যের প্রথম অক্ষর বড় হাতের হয়।', null, 'শেষে দাঁড়ি নয়, full stop বসবে।'] }, 'বড় হাতের I দিয়ে শুরু, full stop দিয়ে শেষ — "I like tea." ঠিক।'),
        q('mcq', 2, 'svo.order', { prompt: { bn: 'নিচের কোনটি সম্পূর্ণ বাক্য নয়?' }, options: ['Birds fly.', 'Dogs bark.', 'In the big garden.'], answer: 2, whyWrong: ['এখানে কর্তা (Birds) আর ক্রিয়া (fly) আছে — এটা সম্পূর্ণ বাক্য।', 'এখানে কর্তা (Dogs) আর ক্রিয়া (bark) আছে — এটা সম্পূর্ণ বাক্য।', null] }, '"In the big garden"-এ কে কী করছে নেই, তাই এটা শুধু একটা শব্দগুচ্ছ, বাক্য নয়।'),
        q('mcq', 2, 'svo.order', { prompt: { bn: '"Rina sings." — এই বাক্যে object নেই। তবু এটা কি সম্পূর্ণ বাক্য?' }, options: ['হ্যাঁ, কারণ কর্তা আর ক্রিয়া আছে।', 'না, object ছাড়া বাক্য হয় না।', 'না, কারণ বাক্যটা খুব ছোট।'], answer: 0, whyWrong: [null, 'Object সব বাক্যে লাগে না; কর্তা আর ক্রিয়া থাকলেই বাক্য সম্পূর্ণ হতে পারে।', 'বাক্য ছোট-বড় যা-ই হোক, কর্তা আর ক্রিয়া থাকলে সম্পূর্ণ।'] }, 'কে গায়? Rina। কী করে? sings। কর্তা আর ক্রিয়া আছে, তাই বাক্য সম্পূর্ণ।'),
        q('error', 1, 'sentence.capital_full_stop', { prompt: TAP, segments: ['i', 'drink', 'water.'], wrong: 0, fix: 'I' }, '"আমি" মানে I — সবসময় বড় হাতের, আর এটা বাক্যের প্রথম শব্দও।'),
        q('error', 2, 'sentence.capital_full_stop', { prompt: TAP, segments: ['We', 'play', 'football।'], wrong: 2, fix: 'football.' }, 'ইংরেজি বাক্যের শেষে দাঁড়ি (।) নয়, full stop (.) বসে।'),
        q('order', 1, 'svo.order', { prompt: { bn: '"আমি ভাত খাই।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['I', 'eat', 'rice.'] }, 'আগে কর্তা (I), তারপর ক্রিয়া (eat), তারপর কর্ম (rice)।'),
        q('order', 2, 'svo.order', { prompt: { bn: '"তারা ফুটবল খেলে।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['They', 'play', 'football.'] }, 'আগে কারা (**They**), তারপর কী করে (play), শেষে কী খেলে (football)। যেমন: We read books. (আমরা বই পড়ি।)'),
        q('fill', 1, 'svo.verb', { prompt: { en: 'Dogs ___.', bn: 'কুকুর ঘেউ ঘেউ করে।' }, accept: ['bark'], options: ['bark', 'fly', 'water'] }, 'ঘেউ ঘেউ করা = bark। fly মানে ওড়া, আর water কোনো কাজের শব্দই নয়।'),
        q('translate', 2, 'svo.order', { prompt: { bn: 'আমি ইংরেজি পড়ি।' }, accept: ['I read English.', 'I study English.'] }, 'কর্তা I, ক্রিয়া read (বা study), কর্ম English — ইংরেজিতে Subject + Verb + Object।'),
        q('correct', 3, 'svo.order', { prompt: { en: 'Rice I eat every day.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I eat rice every day.', 'Every day I eat rice.'] }, 'আগে কর্তা আর ক্রিয়া (I eat), তারপর কর্ম (rice), শেষে সময় (every day)।'),
        q('build', 3, 'svo.order', { prompt: { bn: 'এই শব্দগুলো দিয়ে একটা সম্পূর্ণ বাক্য লেখো: they / cricket / play' }, accept: ['They play cricket.'] }, 'কর্তা They, ক্রিয়া play, কর্ম cricket। বড় হাতের T দিয়ে শুরু, full stop দিয়ে শেষ।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'The subject: who does it?', bn: 'Subject (কর্তা): কাজটা কে করে?' },
      minutes: 12,
      concepts: ['svo.subject', 'pronoun.he_she_it'],
      learn: 'এই পাঠে শিখব বাক্যের প্রথম অংশ — **Subject (কর্তা)**। বাক্যটা কাকে নিয়ে, কে কাজটা করছে — সেটাই subject। আমরা দেখব subject কী কী হতে পারে (নাম, মানুষ, জিনিস, I / we / they-র মতো শব্দ), আর কীভাবে খুব সহজে যেকোনো বাক্যের subject খুঁজে বের করা যায়।',
      why: 'ইংরেজি বাক্য তৈরি শুরুই হয় subject দিয়ে। subject ঠিক না চিনলে verb-এর রূপ (play না plays) ঠিক করা যায় না, প্রশ্ন বানানো যায় না, অনুবাদও উল্টোপাল্টা হয়ে যায়। পরীক্ষার error spotting-এর অনেক প্রশ্ন আসলে subject চিনতে পারা নিয়েই।',
      concept: `বাংলায় **"রিনা গান গায়।"** — কে গান গায়? **রিনা**। তাই রিনা কর্তা। **"কুকুরটা ঘেউ ঘেউ করে।"** — কে ঘেউ ঘেউ করে? **কুকুরটা**। এটাই কর্তা।

সহজ কৌশল: ক্রিয়ার আগে **"কে?"** বা **"কী?"** দিয়ে প্রশ্ন করো। যে উত্তর পাবে, সেটাই subject।`,
      explain: `**Subject = বাক্যের যে অংশ কাজটা করে, বা যার কথা বলা হচ্ছে।**

ইংরেজিতে subject হতে পারে:

| ধরন | উদাহরণ |
|---|---|
| মানুষের নাম | **Rina** sings. **Ravi** plays cricket. |
| মানুষ বা প্রাণী | **My mother** cooks fish. **Dogs** bark. |
| জিনিস | **The sun** rises in the east. |
| সর্বনাম (pronoun) | **I**, **we**, **you**, **he**, **she**, **it**, **they** |

সর্বনাম মানে নামের বদলে বসা শব্দ। বাংলার আমি, আমরা, তুমি, সে, তারা — ইংরেজিতে:

- আমি = **I** · আমরা = **we** · তুমি / তোমরা / আপনি = **you**
- সে (ছেলে) = **he** · সে (মেয়ে) = **she** · এটা / ওটা (জিনিস বা প্রাণী) = **it** · তারা = **they**

খেয়াল করো, বাংলার "সে" ছেলে-মেয়ে দুজনকেই বোঝায়, কিন্তু ইংরেজিতে ছেলে হলে **he**, মেয়ে হলে **she**। এর বিস্তারিত পড়বে সর্বনামের অধ্যায়ে (L0-09)।

Subject একটা শব্দও হতে পারে (I), আবার কয়েকটা শব্দও হতে পারে (My little brother)। তখন পুরো দলটাই subject।

সাধারণ ইংরেজি বাক্যে **subject বসে একদম শুরুতে**, verb-এর আগে।`,
      rules: [
        { formula: 'Who / What + verb? → Subject', note: 'ক্রিয়ার আগে "কে?" বা "কী?" জিজ্ঞেস করো — উত্তরটাই subject।' },
        { formula: 'Subject → at the start of the sentence', note: 'সাধারণ ইংরেজি বাক্যে subject বসে শুরুতে, verb-এর আগে।' },
        { formula: 'he (boy / man) · she (girl / woman) · it (thing / animal)', note: 'বাংলার "সে"-র ইংরেজি দেখে বাছতে হয়: ছেলে হলে he, মেয়ে হলে she।' },
      ],
      examples: [
        ex('রবি ক্রিকেট খেলে।', 'Ravi plays cricket.', [S('রবি', 'Ravi'), V('খেলে', 'plays'), O('ক্রিকেট', 'cricket')], 'কে খেলে? রবি → subject = Ravi।'),
        ex('আমার মা মাছ রান্না করেন।', 'My mother cooks fish.', [S('আমার মা', 'My mother'), V('রান্না করেন', 'cooks'), O('মাছ', 'fish')], 'subject দুই শব্দের: My mother। পুরো দলটাই subject।'),
        ex('সূর্য পূর্ব দিকে ওঠে।', 'The sun rises in the east.', [S('সূর্য', 'The sun'), V('ওঠে', 'rises'), PLACE('পূর্ব দিকে', 'in the east')], 'কী ওঠে? সূর্য। subject জিনিসও হতে পারে।'),
        ex('আমরা স্কুলে যাই।', 'We go to school.', [S('আমরা', 'We'), V('যাই', 'go'), PLACE('স্কুলে', 'to school')]),
        ex('সে (মেয়ে) চিঠি লেখে।', 'She writes letters.', [S('সে', 'She'), V('লেখে', 'writes'), O('চিঠি', 'letters')], 'বাংলায় "সে", কিন্তু মেয়ে বলে ইংরেজিতে She।'),
        ex('তারা মাঠে খেলে।', 'They play in the field.', [S('তারা', 'They'), V('খেলে', 'play'), PLACE('মাঠে', 'in the field')]),
      ],
      translate: [
        { bn: 'রবি ফুটবল খেলে।', en: 'Ravi plays football.', literal: 'Ravi football plays.', note: 'subject (Ravi) শুরুতে, তারপর verb।' },
        { bn: 'আমার বাবা চা খান।', en: 'My father drinks tea.', literal: 'My father tea eats.', note: 'subject দুই শব্দের (My father); আর চায়ের সঙ্গে drink।' },
        { bn: 'পাখিরা গাছে বাসা বানায়।', en: 'Birds build nests in trees.', note: 'কে বানায়? Birds। কী বানায়? nests। কোথায়? in trees।' },
        { bn: 'সে (ছেলে) অফিসে যায়।', en: 'He goes to the office.', note: 'ছেলে বলে He। he-র পরে go হয়ে যায় goes — এই নিয়ম শিখবে L2-02-এ।' },
      ],
      rightWrong: [
        { wrong: 'Plays Ravi cricket.', right: 'Ravi plays cricket.', why: 'subject (Ravi) বসবে শুরুতে, verb-এর আগে।' },
        { wrong: 'She is my brother.', right: 'He is my brother.', why: 'ভাই ছেলে, তাই "সে" = He। মেয়ের জন্য She।' },
        { wrong: 'Me like tea.', right: 'I like tea.', why: 'subject হিসেবে "আমি" = I। "me" subject হয় না।' },
      ],
      mistakes: [
        { title: '"সে"-র জন্য সবসময় He লেখা', body: 'বাংলার "সে" ছেলে-মেয়ে দুজনের জন্যই। ইংরেজিতে আগে দেখো মানুষটা কে: ছেলে → He, মেয়ে → She, জিনিস বা প্রাণী → It।' },
        { title: 'subject বাদ দেওয়া', body: 'বাংলায় শুধু "স্কুলে যাই" বললেই চলে, কিন্তু ইংরেজিতে লিখতে হবে "**I** go to school." — subject ছাড়া "Go to school." হয়ে যায় আদেশ ("যাও!")।' },
      ],
      realLife: 'নিজের পরিচয় দিতে গেলে প্রথম শব্দটাই subject: **"I live in Howrah." "My father works in a bank."** ফোনে, ইন্টারভিউতে, চিঠিতে — প্রতিটা বাক্যের শুরুতে ঠিক subject বসাতে পারলেই অর্ধেক কাজ হয়ে যায়।',
      revision: [
        'Subject (কর্তা) = যে কাজটা করে বা যার কথা বলা হচ্ছে।',
        'ক্রিয়ার আগে "কে?" / "কী?" জিজ্ঞেস করলে subject পাওয়া যায়।',
        'Subject একটা শব্দ (I) বা কয়েকটা শব্দ (My mother) হতে পারে।',
        '"সে" — ছেলে হলে He, মেয়ে হলে She, জিনিস বা প্রাণী হলে It।',
        'সাধারণ ইংরেজি বাক্যে subject বসে শুরুতে।',
      ],
      items: [
        q('mcq', 1, 'svo.subject', { prompt: { bn: 'এই বাক্যে subject কোনটি?', en: 'Ravi plays cricket.' }, options: ['Ravi', 'plays', 'cricket'], answer: 0, whyWrong: [null, 'plays হল কাজ (verb) — কে করছে তা নয়।', 'cricket হল যা খেলা হচ্ছে (object)।'] }, '"কে খেলে?" প্রশ্নের উত্তর **Ravi**, তাই সে subject (যে কাজটা করে)। যেমন: Mita sings. (মিতা গান গায়।) এখানে Mita subject।'),
        q('mcq', 1, 'svo.subject', { prompt: { bn: 'এই বাক্যে subject কোনটি?', en: 'Dogs bark.' }, options: ['bark', 'Dogs', 'এই বাক্যে subject নেই'], answer: 1, whyWrong: ['bark হল কাজ (verb)।', null, 'কে ঘেউ ঘেউ করে? Dogs — তাই subject আছে।'] }, 'কে ঘেউ ঘেউ করে? Dogs। তাই Dogs হল subject।'),
        q('mcq', 1, 'svo.subject', { prompt: { bn: '"আমরা" — ইংরেজিতে কোনটি?' }, options: ['I', 'We', 'They'], answer: 1, whyWrong: ['I মানে আমি।', null, 'They মানে তারা।'] }, '"আমরা" মানে আমি আর আমার সঙ্গের লোক, ইংরেজিতে **We**; I মানে শুধু আমি, They মানে তারা। যেমন: We are friends. (আমরা বন্ধু।)'),
        q('mcq', 2, 'pronoun.he_she_it', { prompt: { bn: '"সে আমার দিদি।" — এখানে "সে"-র ইংরেজি কী হবে?' }, options: ['He', 'She', 'It'], answer: 1, whyWrong: ['He ছেলের জন্য; দিদি মেয়ে।', null, 'It জিনিস বা প্রাণীর জন্য, মানুষের জন্য নয়।'] }, 'দিদি মেয়ে, তাই "সে" হলো **She**; বাংলার "সে" দেখে ছেলে-মেয়ে না ভেবে He বোলো না। যেমন: She is my mother. (উনি আমার মা।)'),
        q('mcq', 2, 'svo.subject', { prompt: { bn: 'এই বাক্যে পুরো subject কোনটি?', en: 'My little brother plays football.' }, options: ['My little brother', 'brother', 'little brother plays'], answer: 0, whyWrong: [null, 'শুধু brother নয় — "My little brother" পুরো দলটাই subject।', 'plays হল verb; সেটা subject-এর অংশ নয়।'] }, 'কে খেলে? My little brother। কয়েক শব্দের দল হলে পুরো দলটাই subject।'),
        q('mcq', 2, 'svo.subject', { prompt: { bn: 'এই বাক্যে subject কোনটি?', en: 'The sun rises in the east.' }, options: ['the east', 'rises', 'The sun'], answer: 2, whyWrong: ['in the east বলে কোথায় ওঠে — এটা subject নয়।', 'rises হল কাজ (verb)।', null] }, '"কী ওঠে?" উত্তর **The sun**; জিনিসও subject (যার কথা বলা হচ্ছে) হতে পারে। যেমন: The bus stops here. (বাস এখানে থামে।)'),
        q('fill', 1, 'svo.subject', { prompt: { en: '___ go to school.', bn: 'আমি স্কুলে যাই।' }, accept: ['I'], options: ['I', 'Me', 'My'] }, 'subject হিসেবে "আমি" = I। Me আর My subject হয় না।'),
        q('fill', 2, 'svo.subject', { prompt: { en: '___ cooks fish.', bn: 'আমার মা মাছ রান্না করেন।' }, accept: ['My mother', 'Mother', 'My mom', 'My mum'] }, 'ফাঁকে যিনি রান্না করেন তাঁকে চাই: আমার মা = **My mother**। cooks-এর আগে কর্তা না দিলে বাক্য অসম্পূর্ণ। যেমন: My father reads. (আমার বাবা পড়েন।)'),
        q('error', 2, 'svo.subject', { prompt: TAP, segments: ['Me', 'like', 'mangoes.'], wrong: 0, fix: 'I' }, 'subject হিসেবে "আমি" = I। ঠিক বাক্য: I like mangoes.'),
        q('error', 3, 'pronoun.he_she_it', { prompt: { bn: 'বাক্যটি একটি ছেলের সম্পর্কে। ভুল অংশটি বেছে নাও।' }, segments: ['She', 'is', 'my brother.'], wrong: 0, fix: 'He' }, 'ভাই ছেলে, তাই "সে" = He। ঠিক বাক্য: He is my brother.'),
        q('translate', 2, 'svo.subject', { prompt: { bn: 'রিনা গান গায়।' }, accept: ['Rina sings.', 'Rina sings songs.', 'Rina sings a song.'] }, 'subject Rina, verb sings। sing মানেই গান গাওয়া, তাই "songs" না লিখলেও চলে।'),
        q('translate', 3, 'svo.subject', { prompt: { bn: 'আমার বাবা অফিসে যান।' }, accept: ['My father goes to the office.', 'My father goes to office.', 'My father goes to work.'] }, 'subject My father (দুই শব্দ)। বাবা একজন, তাই go হয় goes। "অফিসে" = to the office।'),
        q('build', 3, 'svo.subject', { prompt: { bn: 'subject হিসেবে "They" দিয়ে একটা বাক্য বানাও: play / football' }, accept: ['They play football.'] }, 'এখানে কর্তা They, ক্রিয়া play আর কর্ম football — তাই They play football।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'The verb: what does the subject do?', bn: 'Verb (ক্রিয়া): কর্তা কী করে?' },
      minutes: 12,
      concepts: ['svo.verb', 'tense.present_simple.third_person_s'],
      learn: 'এই পাঠে শিখব বাক্যের প্রাণ — **Verb (ক্রিয়া)**। verb বলে কর্তা কী **করে** (eat, play, write)। আমরা দরকারি verb-গুলো চিনব, আর দেখব বাংলার দুই শব্দের ক্রিয়া ("রান্না করা", "গান গাওয়া") ইংরেজিতে কীভাবে প্রায়ই এক শব্দ হয়ে যায়।',
      why: 'verb ছাড়া কোনো ইংরেজি বাক্য হয় না। tense, voice, narration — ইংরেজি ব্যাকরণের বড় অংশই আসলে verb-এর রূপ বদলানো নিয়ে। তাই verb চিনতে পারা মানে ইংরেজির চাবিকাঠি হাতে পাওয়া।',
      concept: `**"রবি ক্রিকেট খেলে।"** — রবি কী করে? **খেলে**। এটাই ক্রিয়া। **"মা রান্না করেন।"** — মা কী করেন? **রান্না করেন**। এটাও ক্রিয়া।

সহজ কৌশল: কর্তার পরে **"কী করে?"** জিজ্ঞেস করো। উত্তরে যে কাজের শব্দ পাবে, সেটাই verb।`,
      explain: `**Verb = যে শব্দ কাজ বা অবস্থা বোঝায়।**

রোজকার কিছু verb:

| বাংলা | English | বাংলা | English |
|---|---|---|---|
| খাওয়া (খাবার) | eat | খাওয়া (জল, চা, দুধ) | drink |
| পড়া | read | লেখা | write |
| খেলা | play | যাওয়া | go |
| আসা | come | ঘুমানো | sleep |
| রান্না করা | cook | সাহায্য করা | help |
| ভালোবাসা | love | পছন্দ করা | like |

**বাংলার দুই শব্দ, ইংরেজির এক শব্দ।** বাংলায় অনেক ক্রিয়া দুই শব্দের — "রান্না করা", "গান গাওয়া", "সাহায্য করা"। ইংরেজিতে প্রায়ই একটাই শব্দ: **cook**, **sing**, **help**। তাই "করা" শব্দের আলাদা অনুবাদ খুঁজতে যেও না।

**একই বাংলা, ভিন্ন ইংরেজি।** বাংলায় ভাত, জল, চা — সবই "খাই"। কিন্তু ইংরেজিতে খাবার হলে **eat**, পানীয় হলে **drink**।

**he / she / একজনের নামের পরে verb-এ s।** "I play", কিন্তু "Ravi play**s**", "She write**s**"। এখন শুধু এটুকু মনে রাখো; পুরো নিয়ম শিখবে Present Indefinite অধ্যায়ে (L2-02)।

প্রতিটা সম্পূর্ণ ইংরেজি বাক্যে **অন্তত একটা verb থাকবেই**।`,
      rules: [
        { formula: 'Subject + what does it do? → Verb', note: 'কর্তার পরে "কী করে?" জিজ্ঞেস করলে verb পাওয়া যায়।' },
        { formula: 'eat (food) · drink (water, tea, milk)', note: 'বাংলার "খাওয়া" দুই রকম: খাবার → eat, পানীয় → drink।' },
        { formula: 'he / she / one name + verb-s', note: 'Ravi plays, She writes — পুরো নিয়ম L2-02-এ।' },
      ],
      examples: [
        ex('আমি বই পড়ি।', 'I read books.', [S('আমি', 'I'), V('পড়ি', 'read'), O('বই', 'books')]),
        ex('আমার মা রান্না করেন।', 'My mother cooks.', [S('আমার মা', 'My mother'), V('রান্না করেন', 'cooks')], 'রান্না করেন (দুই শব্দ) = cooks (এক শব্দ)।'),
        ex('তারা গান গায়।', 'They sing.', [S('তারা', 'They'), V('গান গায়', 'sing')], 'sing শব্দের মধ্যেই "গান" আছে।'),
        ex('শিশুরা দুধ খায়।', 'Children drink milk.', [S('শিশুরা', 'Children'), V('খায়', 'drink'), O('দুধ', 'milk')], 'দুধ পানীয়, তাই drink।'),
        ex('আমরা রাতে ঘুমাই।', 'We sleep at night.', [S('আমরা', 'We'), V('ঘুমাই', 'sleep'), TIME('রাতে', 'at night')]),
        ex('শিক্ষক আমাদের সাহায্য করেন।', 'The teacher helps us.', [S('শিক্ষক', 'The teacher'), V('সাহায্য করেন', 'helps'), O('আমাদের', 'us')], 'সাহায্য করা = help; আমাদের (কাকে) = us।'),
      ],
      translate: [
        { bn: 'আমি দুধ খাই।', en: 'I drink milk.', literal: 'I milk eat.', note: 'দুধ পানীয়, তাই eat নয়, drink।' },
        { bn: 'রিনা নাচ করে।', en: 'Rina dances.', literal: 'Rina dance does.', note: 'নাচ করা = dance; "করা"-র আলাদা অনুবাদ লাগে না।' },
        { bn: 'আমি তোমাকে সাহায্য করি।', en: 'I help you.', literal: 'I you help do.', note: 'সাহায্য করা = help; তোমাকে = you।' },
        { bn: 'বাবা খবরের কাগজ পড়েন।', en: 'My father reads the newspaper.', note: 'বাবা একজন, তাই read-এর সঙ্গে s: reads।' },
      ],
      rightWrong: [
        { wrong: 'I eat water.', right: 'I drink water.', why: 'জল পানীয় — ইংরেজিতে drink।' },
        { wrong: 'Rina dance does.', right: 'Rina dances.', why: '"নাচ করা" ইংরেজিতে এক শব্দ: dance। "করা"-র জন্য does বসে না।' },
        { wrong: 'Ravi play cricket.', right: 'Ravi plays cricket.', why: 'একজনের নামের পরে verb-এ s বসে: plays।' },
        { wrong: 'My mother a teacher.', right: 'My mother is a teacher.', why: 'verb ছাড়া বাক্য হয় না। এখানে verb হল is (L0-06-এ শিখবে)।' },
      ],
      mistakes: [
        { title: '"করা"-র অনুবাদে do বসানো', body: 'রান্না করা, সাহায্য করা, নাচ করা — ইংরেজিতে cook, help, dance। "help do" বা "dance does" লেখা ভুল।' },
        { title: 'সব খাওয়াকে eat বলা', body: 'জল, চা, দুধ, শরবত — এগুলো **drink**। ভাত, রুটি, মাছ, ফল — এগুলো **eat**।' },
        { title: 'verb বাদ দিয়ে ফেলা', body: '"আমার নাম রিনা" বাংলায় ক্রিয়া ছাড়াই চলে। ইংরেজিতে লিখতে হবে: My name **is** Rina.' },
      ],
      realLife: 'রোজকার কথায় verb-ই আসল: **"I need water." "I want a ticket." "Please help me."** দোকানে, স্টেশনে, অফিসে — ঠিক verb বললে কথাটা সঙ্গে সঙ্গে বোঝা যায়, বাকি শব্দ একটু ভুল হলেও।',
      revision: [
        'Verb (ক্রিয়া) = কাজ বা অবস্থা বোঝানো শব্দ।',
        'কর্তার পরে "কী করে?" জিজ্ঞেস করলে verb পাওয়া যায়।',
        'বাংলার দুই শব্দের ক্রিয়া ইংরেজিতে প্রায়ই এক শব্দ: রান্না করা = cook।',
        'খাবার → eat, পানীয় → drink।',
        'প্রতিটা সম্পূর্ণ বাক্যে অন্তত একটা verb থাকবেই।',
      ],
      items: [
        q('mcq', 1, 'svo.verb', { prompt: { bn: 'এই বাক্যে verb কোনটি?', en: 'I read books.' }, options: ['I', 'read', 'books'], answer: 1, whyWrong: ['I হল কর্তা (subject)।', null, 'books হল যা পড়া হচ্ছে (object)।'] }, 'আমি কী করি? পড়ি = read। তাই read হল verb।'),
        q('mcq', 1, 'svo.verb', { prompt: { bn: '"জল খাওয়া" — ইংরেজিতে কোন verb?' }, options: ['eat', 'drink', 'take'], answer: 1, whyWrong: ['eat খাবারের জন্য, জলের জন্য নয়।', null, '"জল খাওয়া" বোঝাতে take বলা হয় না; ঠিক শব্দ drink।'] }, 'বাংলায় "জল খাই" বললেও ইংরেজিতে তরল জিনিস পান করা হলো **drink**, eat নয়। যেমন: We drink milk. (আমরা দুধ খাই।)'),
        q('mcq', 1, 'svo.verb', { prompt: { bn: '"রান্না করা" — ইংরেজিতে কোনটি?' }, options: ['cook', 'do cook', 'cook do'], answer: 0, whyWrong: [null, '"করা"-র জন্য do লাগে না — শুধু cook।', 'ইংরেজিতে do পরে বসে না; ঠিক উত্তর শুধু cook।'] }, '"রান্না করা" ইংরেজিতে একটাই ক্রিয়া **cook**; "করা"-র জন্য আলাদা do লাগে না। যেমন: I clean the room. (আমি ঘর পরিষ্কার করি।)'),
        q('mcq', 2, 'svo.verb', { prompt: { bn: 'এই বাক্যে verb কোনটি?', en: 'The teacher helps us.' }, options: ['The teacher', 'helps', 'us'], answer: 1, whyWrong: ['The teacher হল কর্তা।', null, 'us হল কাকে সাহায্য করা হচ্ছে (object)।'] }, 'শিক্ষক কী করেন? সাহায্য করেন, তাই **helps** হলো verb (কাজের শব্দ)। যেমন: The baby sleeps. (বাচ্চাটা ঘুমায়।) এখানে sleeps verb।'),
        q('mcq', 2, 'svo.verb', { prompt: { bn: 'কোন বাক্যে verb নেই?' }, options: ['My mother is a teacher.', 'My mother a teacher.', 'My mother teaches.'], answer: 1, whyWrong: ['এখানে verb is আছে।', null, 'এখানে verb teaches আছে।'] }, '"My mother a teacher."-এ কোনো verb নেই, তাই এটা সম্পূর্ণ বাক্য নয়।'),
        q('fill', 1, 'svo.verb', { prompt: { en: 'I ___ water every day.', bn: 'আমি রোজ জল খাই।' }, accept: ['drink'], options: ['drink', 'eat', 'water'] }, 'জল তরল, তাই "খাই" হলেও **drink**; I-এর পরে s বসে না। যেমন: I drink tea. (আমি চা খাই।)'),
        q('fill', 2, 'svo.verb', { prompt: { en: 'They ___ football.', bn: 'তারা ফুটবল খেলে।' }, accept: ['play'] }, 'খেলা হলো **play**; They মানে অনেকে, তাই ক্রিয়ায় s লাগে না। যেমন: They sing songs. (তারা গান গায়।)'),
        q('fill', 3, 'tense.present_simple.third_person_s', { prompt: { en: 'Ravi ___ cricket.', bn: 'রবি ক্রিকেট খেলে।' }, accept: ['plays'], options: ['play', 'plays', 'playing'] }, 'Ravi একজন, আর রোজকার অভ্যাসের কথা, তাই ক্রিয়ার শেষে s: **plays**। যেমন: Rina reads books. (রিনা বই পড়ে।)'),
        q('error', 2, 'svo.verb', { prompt: TAP, segments: ['He', 'eats', 'tea in the morning.'], wrong: 1, fix: 'drinks' }, 'চা পানীয়, তাই eats নয়, **drinks**; He একজন বলে s থাকবে। যেমন: She drinks juice. (সে ফলের রস খায়।)'),
        q('error', 3, 'tense.present_simple.third_person_s', { prompt: TAP, segments: ['Ravi', 'play', 'cricket every day.'], wrong: 1, fix: 'plays' }, 'Ravi একজন আর every day মানে রোজকার কাজ, তাই play নয়, **plays**। যেমন: Amit walks every morning. (অমিত রোজ সকালে হাঁটে।)'),
        q('correct', 2, 'svo.verb', { prompt: { en: 'Rina dance does.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Rina dances.'] }, '"নাচ করা" একটাই ক্রিয়া **dance**, does লাগে না; Rina একজন, তাই dances। যেমন: Mita sings. (মিতা গান করে।)'),
        q('translate', 2, 'svo.verb', { prompt: { bn: 'আমি চা খাই।' }, accept: ['I drink tea.', 'I have tea.', 'I take tea.'] }, 'চা পানীয়, তাই drink (বা have)। কর্তা I, ক্রিয়া drink, কর্ম tea।'),
        q('translate', 3, 'svo.verb', { prompt: { bn: 'শিক্ষক আমাদের সাহায্য করেন।' }, accept: ['The teacher helps us.', 'Our teacher helps us.'] }, 'সাহায্য করা = help; শিক্ষক একজন, তাই helps। আমাদের = us।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'The object: what or whom?', bn: 'Object (কর্ম): কী বা কাকে?' },
      minutes: 12,
      concepts: ['svo.object', 'pronoun.subject_object'],
      learn: 'এই পাঠে শিখব **Object (কর্ম)** — যার উপর কাজটা হয়। "আমি ভাত খাই" — কী খাই? ভাত। ভাতই কর্ম। আমরা দেখব object কীভাবে খুঁজতে হয়, কোন বাক্যে object থাকে আর কোন বাক্যে থাকে না, আর "কাকে" বোঝাতে ইংরেজিতে me, him, her, us, them কেন বসে।',
      why: 'Object ঠিক জায়গায় না বসালে ইংরেজি বাক্যের মানে উল্টে যায়। "Ravi helps Mina" আর "Mina helps Ravi" — একই শব্দ, কিন্তু কে কাকে সাহায্য করছে, তা পুরো বদলে গেছে। voice change, narration-এর মতো পরের অধ্যায়েও object চেনা খুব জরুরি।',
      concept: `**"আমি ভাত খাই।"** — আমি **কী** খাই? **ভাত**। **"মা আমাকে ডাকেন।"** — মা **কাকে** ডাকেন? **আমাকে**।

সহজ কৌশল: verb-এর পরে **"কী?"** বা **"কাকে?"** জিজ্ঞেস করো। উত্তরটাই object।`,
      explain: `**Object = যার উপর verb-এর কাজটা হয়।**

- I eat **rice**. — কী খাই? rice।
- She writes **letters**. — কী লেখে? letters।
- The teacher helps **us**. — কাকে সাহায্য করেন? us।

**সব বাক্যে object থাকে না।** "Birds fly." — পাখি কী ওড়ায়? প্রশ্নটারই মানে হয় না। ওড়া, ঘুমানো, হাসা, আসা, যাওয়া — এই কাজগুলো অন্য কিছুর উপর হয় না, তাই এদের পরে object বসে না। (এদের নিয়ে আরও পড়বে L3-01-এ।)

**"কোথায়" বা "কখন" object নয়।** "We play **in the field**." — "কী খেলি?" জিজ্ঞেস করলে in the field উত্তর হয় না; ওটা বলে **কোথায়**। "I go **to school**." — to school-ও জায়গা, object নয়।

**"কাকে" বোঝাতে আলাদা শব্দ।** বাংলায় "আমি" থেকে হয় "আমাকে"। ইংরেজিতেও subject আর object-এর শব্দ আলাদা:

| Subject (কে) | Object (কাকে) |
|---|---|
| I (আমি) | me (আমাকে) |
| we (আমরা) | us (আমাদের) |
| he (সে, ছেলে) | him (তাকে) |
| she (সে, মেয়ে) | her (তাকে) |
| they (তারা) | them (তাদের) |
| you (তুমি) | you (তোমাকে) |

তাই "মা আমাকে ডাকেন" = My mother calls **me** — "calls I" নয়।

সাধারণ ইংরেজি বাক্যে **object বসে verb-এর ঠিক পরে**।`,
      rules: [
        { formula: 'Verb + what? / whom? → Object', note: 'verb-এর পরে "কী?" বা "কাকে?" জিজ্ঞেস করলে object পাওয়া যায়।' },
        { formula: 'me · us · him · her · them', note: '"কাকে" বোঝাতে: I → me, we → us, he → him, she → her, they → them।' },
        { formula: 'Subject + Verb + Object', note: 'object বসে verb-এর ঠিক পরে।' },
      ],
      examples: [
        ex('আমি আম ভালোবাসি।', 'I love mangoes.', [S('আমি', 'I'), V('ভালোবাসি', 'love'), O('আম', 'mangoes')]),
        ex('মা আমাকে ডাকেন।', 'My mother calls me.', [S('মা', 'My mother'), V('ডাকেন', 'calls'), O('আমাকে', 'me')], 'আমাকে = me (I নয়)।'),
        ex('আমরা তাকে চিনি।', 'We know him.', [S('আমরা', 'We'), V('চিনি', 'know'), O('তাকে', 'him')], '"তাকে" ছেলে হলে him, মেয়ে হলে her।'),
        ex('কৃষকেরা ধান চাষ করেন।', 'Farmers grow rice.', [S('কৃষকেরা', 'Farmers'), V('চাষ করেন', 'grow'), O('ধান', 'rice')], 'চাষ করা = grow; আলাদা করে "করা"-র শব্দ লাগে না।'),
        ex('সূর্য ওঠে।', 'The sun rises.', [S('সূর্য', 'The sun'), V('ওঠে', 'rises')], 'সূর্য কী ওঠায়? — প্রশ্নের মানে হয় না, তাই object নেই।'),
        ex('আমরা মাঠে ফুটবল খেলি।', 'We play football in the field.', [S('আমরা', 'We'), V('খেলি', 'play'), O('ফুটবল', 'football'), PLACE('মাঠে', 'in the field')], 'কী খেলি? football (object)। কোথায়? in the field (জায়গা, object নয়)।'),
      ],
      translate: [
        { bn: 'বাবা আমাদের ভালোবাসেন।', en: 'Our father loves us.', literal: 'Father we loves.', note: 'আমাদের (কাকে) = us, we নয়।' },
        { bn: 'আমি তাদের সাহায্য করি।', en: 'I help them.', literal: 'I they help.', note: 'তাদের = them; object বসে verb-এর পরে।' },
        { bn: 'সে (মেয়ে) একটা গাড়ি চালায়।', en: 'She drives a car.', note: 'চালানো (গাড়ি) = drive। a = একটা — এটা শিখবে L0-08-এ।' },
        { bn: 'আমি আমার বন্ধুকে ফোন করি।', en: 'I call my friend.', literal: 'I my friend phone do.', note: 'ফোন করা = call; বন্ধুকে = my friend (object)।' },
      ],
      rightWrong: [
        { wrong: 'My mother calls I.', right: 'My mother calls me.', why: 'object-এর জায়গায় I নয়, me বসে।' },
        { wrong: 'They help we.', right: 'They help us.', why: '"আমাদের" (কাকে) = us।' },
        { wrong: 'I mangoes love.', right: 'I love mangoes.', why: 'object (mangoes) বসে verb (love)-এর পরে।' },
      ],
      mistakes: [
        { title: 'object-এর জায়গায় I / he / they বসানো', body: '"আমাকে", "তাকে", "তাদের" বোঝাতে me, him / her, them লাগবে। "He helps I" ভুল — ঠিক হল "He helps me"।' },
        { title: 'জায়গা বা সময়কে object ভাবা', body: 'in the field, at home, every day — এগুলো বলে কোথায় বা কখন। "কী?" / "কাকে?" প্রশ্নের উত্তর না হলে সেটা object নয়।' },
      ],
      realLife: 'অনুরোধ করতে object লাগে: **"Please call me." "Can you help us?" "I need a pen."** অফিসের চিঠিতে: "I request you to …" — প্রতিবার verb-এর পরে ঠিক object বসালে কথাটা পরিষ্কার হয়।',
      revision: [
        'Object (কর্ম) = যার উপর কাজটা হয়।',
        'verb-এর পরে "কী?" / "কাকে?" জিজ্ঞেস করলে object পাওয়া যায়।',
        'সব বাক্যে object থাকে না: Birds fly.',
        '"কোথায়" আর "কখন" object নয়।',
        'কাকে বোঝাতে: me, us, him, her, them।',
      ],
      items: [
        q('mcq', 1, 'svo.object', { prompt: { bn: 'এই বাক্যে object কোনটি?', en: 'I love mangoes.' }, options: ['I', 'love', 'mangoes'], answer: 2, whyWrong: ['I হল কর্তা (subject)।', 'love হল কাজ (verb)।', null] }, '"কী ভালোবাসি?" উত্তর **mangoes**, তাই এটা object (যার ওপর কাজটা পড়ে)। যেমন: She reads a book. (সে একটা বই পড়ে।) এখানে a book object।'),
        q('mcq', 1, 'pronoun.subject_object', { prompt: { bn: '"আমাকে" — ইংরেজিতে কোনটি?' }, options: ['I', 'me', 'my'], answer: 1, whyWrong: ['I মানে "আমি" (কর্তা)।', null, 'my মানে "আমার"।'] }, '"আমাকে" হলো **me**, কাজটা যখন আমার ওপর পড়ে; I বসে কর্তার জায়গায়, my মানে আমার। যেমন: Call me. (আমাকে ফোন কোরো।)'),
        q('mcq', 2, 'svo.object', { prompt: { bn: 'এই বাক্যে object কোনটি?', en: 'We play football in the field.' }, options: ['football', 'in the field', 'We'], answer: 0, whyWrong: [null, 'in the field বলে কোথায় — জায়গা, object নয়।', 'We হল কর্তা।'] }, '"কী খেলি?" উত্তর **football**, তাই এটা object; in the field বলছে কোথায় খেলি। যেমন: I eat rice at home. (আমি বাড়িতে ভাত খাই।)'),
        q('mcq', 2, 'svo.object', { prompt: { bn: 'কোন বাক্যে object নেই?' }, options: ['Birds fly.', 'I drink milk.', 'She writes letters.'], answer: 0, whyWrong: [null, 'milk হল object (কী খাই?)।', 'letters হল object (কী লেখে?)।'] }, 'ওড়া এমন কাজ যা অন্য কিছুর উপর হয় না, তাই "Birds fly."-এ object নেই।'),
        q('mcq', 2, 'pronoun.subject_object', { prompt: { bn: '"তারা আমাদের ডাকে।" — ঠিক ইংরেজি কোনটি?' }, options: ['They call we.', 'They call us.', 'Them call us.'], answer: 1, whyWrong: ['আমাদের (কাকে) = us, we নয়।', null, 'কর্তা হিসেবে "তারা" = They, Them নয়।'] }, 'যারা ডাকে তারা **They**, আর যাদের ডাকে (আমাদের) সেটা **us**, we নয়। যেমন: We know them. (আমরা তাদের চিনি।)'),
        q('fill', 1, 'pronoun.subject_object', { prompt: { en: 'The teacher helps ___.', bn: 'শিক্ষক আমাদের সাহায্য করেন।' }, accept: ['us'], options: ['we', 'us', 'our'] }, 'helps-এর পরে কাকে সাহায্য করেন সেটা বসবে: "আমাদের" = **us**, we নয়। যেমন: She teaches us. (তিনি আমাদের পড়ান।)'),
        q('fill', 2, 'pronoun.subject_object', { prompt: { en: 'I know ___.', bn: 'আমি তাকে (মেয়েটিকে) চিনি।' }, accept: ['her'], options: ['she', 'her', 'him'] }, 'মেয়েটিকে (কাকে) = her। she কর্তার রূপ, him ছেলের জন্য।'),
        q('fill', 3, 'pronoun.subject_object', { prompt: { en: 'Please help ___.', bn: 'দয়া করে আমাকে সাহায্য করো।' }, accept: ['me'] }, 'help-এর পরে কাকে সাহায্য করবে: "আমাকে" = **me**, I নয়। যেমন: Please tell me. (দয়া করে আমাকে বলো।)'),
        q('error', 2, 'pronoun.subject_object', { prompt: TAP, segments: ['My mother', 'calls', 'I.'], wrong: 2, fix: 'me.' }, 'calls-এর পরে যাকে ডাকে সে বসে, সেখানে I নয়, **me**। যেমন: My friend knows me. (আমার বন্ধু আমাকে চেনে।)'),
        q('error', 3, 'pronoun.subject_object', { prompt: TAP, segments: ['They', 'help', 'we every day.'], wrong: 2, fix: 'us every day.' }, 'help-এর পরে কাকে সাহায্য করে সেটা বসে, তাই we নয়, **us**। যেমন: He sees us every week. (সে প্রতি সপ্তাহে আমাদের দেখে।)'),
        q('order', 2, 'svo.object', { prompt: { bn: '"সে (মেয়ে) চিঠি লেখে।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['She', 'writes', 'letters.'] }, 'আগে কর্তা **She**, তারপর কাজ writes, শেষে কী লেখে (letters)। বাংলার মতো ক্রিয়া শেষে যায় না। যেমন: He sells fruit. (সে ফল বেচে।)'),
        q('translate', 2, 'svo.object', { prompt: { bn: 'আমি আমার মাকে ভালোবাসি।' }, accept: ['I love my mother.', 'I love my mom.', 'I love my mum.'] }, 'কাকে ভালোবাসি? my mother — object, বসে verb-এর পরে।'),
        q('translate', 3, 'pronoun.subject_object', { prompt: { bn: 'রবি আমাকে ফোন করে।' }, accept: ['Ravi calls me.', 'Ravi phones me.'] }, 'ফোন করা = call; আমাকে = me। রবি একজন, তাই calls।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Bengali order vs English order', bn: 'বাংলার ক্রম বনাম ইংরেজির ক্রম' },
      minutes: 15,
      concepts: ['svo.order'],
      learn: 'এটাই এই অধ্যায়ের সবচেয়ে জরুরি পাঠ। বাংলায় আমরা বলি **কর্তা + কর্ম + ক্রিয়া** (আমি ভাত খাই), আর ইংরেজিতে বলে **কর্তা + ক্রিয়া + কর্ম** (I eat rice)। আমরা বুঝব কেন এই পার্থক্য, আর কেন ইংরেজিতে শব্দের ক্রম কখনো এলোমেলো করা যায় না।',
      why: 'বাঙালি ছাত্রছাত্রীদের সবচেয়ে বেশি ভুল হয় এখানেই — বাংলা বাক্যের ক্রম ধরে ইংরেজি লেখা: "I rice eat"। পরীক্ষার অনুবাদে, চিঠিতে, report-এ এই এক ভুলেই নম্বর কাটা যায়। এই পাঠটা ঠিকমতো বুঝলে বাংলা থেকে ইংরেজি অনুবাদের অর্ধেক সমস্যা মিটে যাবে।',
      concept: `বাংলায় ক্রিয়া বসে **শেষে**: আমি (কর্তা) ভাত (কর্ম) **খাই** (ক্রিয়া)।

ইংরেজিতে ক্রিয়া বসে **মাঝখানে**: I (কর্তা) **eat** (ক্রিয়া) rice (কর্ম)।

মনে রাখার ছবি: ইংরেজি বাক্যে verb যেন একটা সেতু — এক পাশে কে করছে (subject), অন্য পাশে কীসের উপর করছে (object)।`,
      explain: `**কেন বাংলায় ক্রম বদলালেও চলে?**

বাংলায় শব্দের শেষে চিহ্ন (বিভক্তি) থাকে, যা বলে দেয় কে কাজ করছে আর কার উপর:

- রাম শ্যাম**কে** মারে।
- শ্যাম**কে** রাম মারে।

দুটো বাক্যেই মানে এক — মারছে রাম, মার খাচ্ছে শ্যাম। কারণ "-কে" চিহ্নটাই বলে দিচ্ছে শ্যাম কর্ম। তাই বাংলায় শব্দ আগে-পিছে করলেও মানে বদলায় না।

**ইংরেজিতে এরকম চিহ্ন নেই।** Ram আর Shyam — নামের শেষে কিছুই যোগ হয় না। তাহলে কে কাজ করছে, বোঝা যাবে কীভাবে? **জায়গা দেখে।**

- **Ram** hits **Shyam**. → রাম শ্যামকে মারে।
- **Shyam** hits **Ram**. → শ্যাম রামকে মারে।

শব্দ একই, শুধু জায়গা বদলেছে — আর মানে পুরো উল্টে গেছে! ইংরেজিতে **verb-এর আগে যে বসে সে কর্তা, verb-এর পরে যে বসে সে কর্ম।**

**তাই ইংরেজির নিয়ম:**

> **Subject + Verb + Object**

বাংলা থেকে ইংরেজি করার সময় বাংলা বাক্যের **শেষের ক্রিয়াটা তুলে এনে কর্তার ঠিক পরে বসাও**:

আমি · ভাত · **খাই** → I · **eat** · rice`,
      rules: [
        { formula: 'Bengali: Subject + Object + Verb', note: 'বাংলায় ক্রিয়া বসে শেষে: আমি ভাত খাই।' },
        { formula: 'English: Subject + Verb + Object', note: 'ইংরেজিতে ক্রিয়া বসে কর্তার ঠিক পরে: I eat rice।' },
        { formula: 'before the verb = the doer · after the verb = the receiver', note: 'ইংরেজিতে জায়গা দেখেই বোঝা যায় কে কাজ করছে আর কার উপর হচ্ছে।' },
      ],
      examples: [
        ex('আমি ভাত খাই।', 'I eat rice.', [S('আমি', 'I'), V('খাই', 'eat'), O('ভাত', 'rice')], 'খাই (বাংলায় শেষে) → eat (ইংরেজিতে মাঝখানে)।'),
        ex('রাম শ্যামকে মারে।', 'Ram hits Shyam.', [S('রাম', 'Ram'), V('মারে', 'hits'), O('শ্যামকে', 'Shyam')], '"-কে" ইংরেজিতে নেই; Shyam verb-এর পরে বসেছে বলেই সে কর্ম।'),
        ex('শ্যাম রামকে মারে।', 'Shyam hits Ram.', [S('শ্যাম', 'Shyam'), V('মারে', 'hits'), O('রামকে', 'Ram')], 'জায়গা বদলালে ইংরেজিতে মানে উল্টে যায়।'),
        ex('রবি মিনাকে সাহায্য করে।', 'Ravi helps Mina.', [S('রবি', 'Ravi'), V('সাহায্য করে', 'helps'), O('মিনাকে', 'Mina')]),
        ex('ছাত্ররা বই পড়ে।', 'Students read books.', [S('ছাত্ররা', 'Students'), V('পড়ে', 'read'), O('বই', 'books')]),
        ex('বিড়াল দুধ খায়।', 'Cats drink milk.', [S('বিড়াল', 'Cats'), V('খায়', 'drink'), O('দুধ', 'milk')], 'দুধ পানীয় → drink।'),
      ],
      translate: [
        { bn: 'আমি চা ভালোবাসি।', en: 'I love tea.', literal: 'I tea love.', note: 'ক্রিয়া (love) কর্তার ঠিক পরে।' },
        { bn: 'রিনা মিনাকে ডাকে।', en: 'Rina calls Mina.', literal: 'Mina Rina calls.', note: 'বাংলায় "মিনাকে রিনা ডাকে" বললেও চলে; ইংরেজিতে কর্তা Rina আগে, কর্ম Mina verb-এর পরে।' },
        { bn: 'আমার দিদি ছবি আঁকে।', en: 'My sister draws pictures.', literal: 'My sister pictures draws.', note: 'ছবি আঁকা = draw pictures।' },
        { bn: 'ছেলেরা ক্রিকেট খেলে।', en: 'The boys play cricket.', literal: 'The boys cricket play.', note: 'কর্তা (The boys) → ক্রিয়া (play) → কর্ম (cricket)।' },
      ],
      rightWrong: [
        { wrong: 'I rice eat.', right: 'I eat rice.', why: 'বাংলার ক্রম (কর্তা-কর্ম-ক্রিয়া) ইংরেজিতে চলে না; verb বসবে মাঝখানে।' },
        { wrong: 'Shyam Ram hits.', right: 'Ram hits Shyam.', why: '"রাম শ্যামকে মারে" — কর্তা Ram আগে, তারপর verb, তারপর কর্ম Shyam।' },
        { wrong: 'Milk cats drink.', right: 'Cats drink milk.', why: 'ইংরেজিতে কর্তা (Cats) শুরুতে, তারপর verb, তারপর object।' },
      ],
      mistakes: [
        { title: 'বাংলার ক্রম ধরে লেখা', body: '"I rice eat", "She tea drinks" — বাংলায় ভেবে শব্দে শব্দে লিখলে এই ভুল হয়। লেখার পর একবার দেখে নাও: verb কি কর্তার ঠিক পরে বসেছে?' },
        { title: '"-কে" দেখে object-কে আগে বসানো', body: 'বাংলায় "শ্যামকে রাম মারে" ঠিক। কিন্তু ইংরেজিতে "Shyam Ram hits" লিখলে মানে গুলিয়ে যায়। ইংরেজিতে সবসময় আগে কর্তা।' },
      ],
      realLife: 'ফোনে বা দোকানে "I tea want" শুনে লোকে হয়তো বুঝে নেবে, কিন্তু অফিসের চিঠিতে বা পরীক্ষায় এটা বড় ভুল। **"I want tea." "I need a form." "We request your help."** — S + V + O মেনে চললে তোমার ইংরেজি সঙ্গে সঙ্গে পরিষ্কার শোনাবে।',
      revision: [
        'বাংলা: কর্তা + কর্ম + ক্রিয়া (আমি ভাত খাই)।',
        'ইংরেজি: Subject + Verb + Object (I eat rice)।',
        'বাংলায় "-কে" চিহ্ন বলে দেয় কে কর্ম; ইংরেজিতে বলে দেয় শব্দের জায়গা।',
        'ইংরেজিতে জায়গা বদলালে মানে বদলায়: Ram hits Shyam ≠ Shyam hits Ram।',
        'অনুবাদের সময় বাংলার শেষের ক্রিয়াটা কর্তার ঠিক পরে নিয়ে এসো।',
      ],
      items: [
        q('mcq', 1, 'svo.order', { prompt: { bn: 'ইংরেজি বাক্যের সাধারণ ক্রম কোনটি?' }, options: ['Subject + Object + Verb', 'Subject + Verb + Object', 'Verb + Subject + Object'], answer: 1, whyWrong: ['এটা বাংলার ক্রম, ইংরেজির নয়।', null, 'সাধারণ ইংরেজি বাক্য verb দিয়ে শুরু হয় না।'] }, 'ইংরেজিতে সাধারণত **Subject + Verb + Object**: কে, কী করে, কাকে বা কী। বাংলায় ক্রিয়া শেষে থাকে। যেমন: Rina makes tea. (রিনা চা বানায়।)'),
        q('mcq', 1, 'svo.order', { prompt: { bn: '"আমি ভাত খাই।" — ঠিক ইংরেজি কোনটি?' }, options: ['I rice eat.', 'I eat rice.', 'Rice eat I.'], answer: 1, whyWrong: ['এটা বাংলার ক্রম; verb বসবে কর্তার পরে।', null, 'কর্তা (I) শুরুতে বসবে।'] }, 'কর্তা I-এর ঠিক পরে ক্রিয়া **eat**, তারপর rice; বাংলার ক্রমে I rice eat বললে ভুল। যেমন: I write letters. (আমি চিঠি লিখি।)'),
        q('mcq', 2, 'svo.order', { prompt: { bn: '"Shyam hits Ram." — কে মারছে?' }, options: ['Shyam', 'Ram', 'বোঝা যায় না'], answer: 0, whyWrong: [null, 'Ram verb-এর পরে বসেছে, তাই সে মার খাচ্ছে (object)।', 'ইংরেজিতে জায়গা দেখেই বোঝা যায়: verb-এর আগে যে বসে সে কর্তা।'] }, 'verb (hits)-এর আগে Shyam, তাই Shyam কর্তা — সে মারছে।'),
        q('mcq', 3, 'svo.order', { prompt: { bn: '"মিনাকে রবি সাহায্য করে।" — ঠিক ইংরেজি কোনটি?' }, options: ['Mina helps Ravi.', 'Ravi helps Mina.', 'Mina Ravi helps.'], answer: 1, whyWrong: ['এর মানে মিনা রবিকে সাহায্য করে — মানে উল্টে গেল।', null, 'বাংলার ক্রম ধরে লেখা; ইংরেজিতে verb মাঝখানে বসে।'] }, 'সাহায্য করে রবি (কর্তা), পায় মিনা (কর্ম)। তাই Ravi helps Mina।'),
        q('order', 1, 'svo.order', { prompt: { bn: '"আমরা চা খাই।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['We', 'drink', 'tea.'] }, 'কর্তা We, তারপর ক্রিয়া drink (চা পানীয়, তাই drink), শেষে কর্ম tea।'),
        q('order', 2, 'svo.order', { prompt: { bn: '"রবি মিনাকে সাহায্য করে।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['Ravi', 'helps', 'Mina.'] }, 'যে সাহায্য করে সে (**Ravi**) আগে, তারপর helps, যাকে করে (Mina) শেষে; জায়গা বদলালে মানে উল্টে যায়। যেমন: Mina calls Ravi. (মিনা রবিকে ডাকে।)'),
        q('order', 3, 'svo.order', { prompt: { bn: '"ছেলেরা স্কুলের পরে ক্রিকেট খেলে।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['The', 'boys', 'play', 'cricket', 'after', 'school.'] }, 'আগে S + V + O (The boys play cricket), তারপর কখন (after school)।'),
        q('correct', 1, 'svo.order', { prompt: { en: 'She tea drinks.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She drinks tea.'] }, 'কর্তা She-র ঠিক পরে ক্রিয়া বসে, তারপর কী খায়: **She drinks tea.** যেমন: He reads newspapers. (সে খবরের কাগজ পড়ে।)'),
        q('correct', 2, 'svo.order', { prompt: { en: 'They cricket play every day.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['They play cricket every day.', 'Every day they play cricket.'] }, 'ক্রিয়া **play** যাবে They-র ঠিক পরে, তারপর cricket; কখন খেলে (every day) পরে। যেমন: We watch films on Sunday. (আমরা রবিবার সিনেমা দেখি।)'),
        q('correct', 3, 'svo.order', { prompt: { en: 'Students books read.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Students read books.'] }, 'বাংলার ক্রমে বই আগে চলে এসেছে; ইংরেজিতে কর্তার পরেই ক্রিয়া: **Students read books.** যেমন: Farmers grow rice. (চাষিরা ধান ফলায়।)'),
        q('error', 2, 'svo.order', { prompt: TAP, segments: ['She', 'tea drinks', 'in the morning.'], wrong: 1, fix: 'drinks tea' }, 'কর্তা She-র পরে আগে ক্রিয়া **drinks**, তারপর কী খায় (tea)। বাংলার মতো "চা খায়" ক্রমে বোলো না। যেমন: He plays chess. (সে দাবা খেলে।)'),
        q('translate', 2, 'svo.order', { prompt: { bn: 'আমি আম খাই।' }, accept: ['I eat mangoes.', 'I eat a mango.'] }, 'I + eat + mangoes। আম খাবার, তাই eat।'),
        q('translate', 3, 'svo.order', { prompt: { bn: 'মিনা রবিকে ডাকে।' }, accept: ['Mina calls Ravi.'] }, 'ডাকে মিনা (কর্তা), ডাক পায় রবি (কর্ম): Mina calls Ravi। উল্টো লিখলে মানে বদলে যায়।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: 'Finding S, V and O in any sentence', bn: 'যেকোনো বাক্যে S, V, O খুঁজে বের করা' },
      minutes: 14,
      concepts: ['svo.subject', 'svo.verb', 'svo.object', 'sentence.place_time_order'],
      learn: 'এই পাঠে আমরা একটা সহজ তিন ধাপের পদ্ধতি শিখব, যা দিয়ে যেকোনো ইংরেজি বাক্যের Subject, Verb আর Object খুঁজে বের করা যায় — বাক্য ছোট হোক বা বড়। সঙ্গে শিখব বাক্যের বাড়তি অংশ (কোথায়, কখন) কীভাবে আলাদা করতে হয়।',
      why: 'বড় বাক্য দেখলে অনেকে ঘাবড়ে যায়। কিন্তু প্রতিটা বাক্যের কাঠামো আসলে সেই একই S + V + O, শুধু চারপাশে কিছু বাড়তি শব্দ। কাঠামোটা চিনতে পারলে passage পড়া, error spotting আর অনুবাদ — সবই সহজ হয়ে যায়।',
      concept: `তিনটে ধাপ মনে রাখো:

1. **আগে verb খোঁজো** — কাজের শব্দটা কোনটা?
2. **verb-এর আগে "কে? / কী?"** জিজ্ঞেস করো → Subject।
3. **verb-এর পরে "কী? / কাকে?"** জিজ্ঞেস করো → Object (যদি থাকে)।

বাকি যা থাকে — কোথায়, কখন — সেগুলো বাড়তি তথ্য।`,
      explain: `চলো পদ্ধতিটা একটা বাক্যে প্রয়োগ করি:

**My brother reads the newspaper every morning.**

1. **Verb:** কাজটা কী? → **reads**
2. **Subject:** কে পড়ে? → **My brother**
3. **Object:** কী পড়ে? → **the newspaper**
4. **বাকি অংশ:** every morning → কখন পড়ে (সময়)।

আরেকটা:

**We play football in the field after school.**

1. Verb → **play** · 2. Subject → **We** · 3. Object → **football**
4. in the field → কোথায় · after school → কখন

**কেন আগে verb?** কারণ subject আর object দুটোই verb-কে ঘিরে থাকে — একটা আগে, একটা পরে। verb-টা পেলে বাকিগুলো জায়গা দেখেই বেরিয়ে আসে।

**object না থাকলে?** "The baby sleeps in the afternoon." — Verb: sleeps · Subject: The baby · "কী ঘুমায়?" — উত্তর নেই। তাই object নেই; in the afternoon শুধু সময়।

**বাড়তি অংশ সাধারণত বসে শেষে:** আগে S + V + O, তারপর কোথায়, তারপর কখন। এর বিস্তারিত নিয়ম পড়বে পরের অধ্যায়ে (L0-06)।`,
      rules: [
        { formula: '1. Verb → 2. Subject (before it) → 3. Object (after it)', note: 'আগে verb, তারপর verb-এর আগে কর্তা, পরে কর্ম।' },
        { formula: 'S + V + O + place + time', note: 'কোথায় আর কখন সাধারণত বসে বাক্যের শেষে — আগে জায়গা, তারপর সময়।' },
      ],
      examples: [
        ex('আমার ভাই রোজ সকালে খবরের কাগজ পড়ে।', 'My brother reads the newspaper every morning.', [S('আমার ভাই', 'My brother'), V('পড়ে', 'reads'), O('খবরের কাগজ', 'the newspaper'), TIME('রোজ সকালে', 'every morning')]),
        ex('আমরা স্কুলের পরে মাঠে ফুটবল খেলি।', 'We play football in the field after school.', [S('আমরা', 'We'), V('খেলি', 'play'), O('ফুটবল', 'football'), PLACE('মাঠে', 'in the field'), TIME('স্কুলের পরে', 'after school')]),
        ex('শিশুটি দুপুরে ঘুমায়।', 'The baby sleeps in the afternoon.', [S('শিশুটি', 'The baby'), V('ঘুমায়', 'sleeps'), TIME('দুপুরে', 'in the afternoon')], 'object নেই — in the afternoon শুধু সময়।'),
        ex('আমার বাবা একটা ব্যাংকে কাজ করেন।', 'My father works in a bank.', [S('আমার বাবা', 'My father'), V('কাজ করেন', 'works'), PLACE('একটা ব্যাংকে', 'in a bank')], 'কী কাজ করেন? — উত্তর নেই; in a bank হল কোথায়। তাই object নেই।'),
        ex('শিক্ষক বোর্ডে প্রশ্ন লেখেন।', 'The teacher writes questions on the board.', [S('শিক্ষক', 'The teacher'), V('লেখেন', 'writes'), O('প্রশ্ন', 'questions'), PLACE('বোর্ডে', 'on the board')]),
        ex('রিনা রোজ রাতে তার মাকে ফোন করে।', 'Rina calls her mother every night.', [S('রিনা', 'Rina'), V('ফোন করে', 'calls'), O('তার মাকে', 'her mother'), TIME('রোজ রাতে', 'every night')]),
      ],
      translate: [
        { bn: 'আমি রোজ সকালে চা খাই।', en: 'I drink tea every morning.', literal: 'I every morning tea eat.', note: 'S + V + O, তারপর সময়।' },
        { bn: 'ছেলেরা মাঠে ক্রিকেট খেলে।', en: 'The boys play cricket in the field.', literal: 'The boys in the field cricket play.', note: 'জায়গা (in the field) বসে object-এর পরে।' },
        { bn: 'মা রান্নাঘরে মাছ রান্না করেন।', en: 'My mother cooks fish in the kitchen.', note: 'S (My mother) + V (cooks) + O (fish) + কোথায় (in the kitchen)।' },
        { bn: 'আমরা রবিবারে বাজার করি।', en: 'We go shopping on Sundays.', note: '"বাজার করা" = go shopping। সব বাংলা কথা শব্দে শব্দে অনুবাদ হয় না।' },
      ],
      rightWrong: [
        { wrong: 'I every morning tea drink.', right: 'I drink tea every morning.', why: 'আগে S + V + O, তারপর সময় (every morning)।' },
        { wrong: 'We in the field play football.', right: 'We play football in the field.', why: 'জায়গা (in the field) বসে object-এর পরে।' },
        { wrong: 'My father works a bank.', right: 'My father works in a bank.', why: 'a bank এখানে জায়গা, object নয় — তাই in লাগবে।' },
      ],
      mistakes: [
        { title: 'কোথায় / কখন-কে verb-এর আগে বসানো', body: 'বাংলায় "আমি রোজ সকালে চা খাই" — সময় মাঝখানে। ইংরেজিতে সাধারণত শেষে: I drink tea every morning.' },
        { title: 'জায়গাকে object ভেবে in / to বাদ দেওয়া', body: '"works a bank", "goes school" — জায়গার আগে সাধারণত in / to / at লাগে: works **in** a bank, goes **to** school।' },
      ],
      realLife: 'খবরের কাগজ বা অফিসের নোটিসে লম্বা বাক্য দেখলে এই তিন ধাপ চালাও: verb খোঁজো, কে করছে খোঁজো, কী করছে খোঁজো। মূল কথাটা সঙ্গে সঙ্গে বুঝে যাবে — বাকি সব শব্দ না জানলেও।',
      revision: [
        'আগে verb খোঁজো।',
        'verb-এর আগে "কে? / কী?" → Subject।',
        'verb-এর পরে "কী? / কাকে?" → Object (যদি থাকে)।',
        'কোথায় আর কখন — বাড়তি তথ্য, সাধারণত বাক্যের শেষে।',
        'ক্রম: S + V + O + জায়গা + সময়।',
      ],
      items: [
        q('mcq', 1, 'svo.verb', { prompt: { bn: 'এই বাক্যে verb কোনটি?', en: 'My brother reads the newspaper every morning.' }, options: ['My brother', 'reads', 'every morning'], answer: 1, whyWrong: ['My brother হল কর্তা।', null, 'every morning বলে কখন — সময়।'] }, 'আমার ভাই কী করে? পড়ে, তাই **reads** হলো verb (কাজের শব্দ); every morning বলছে কখন। যেমন: My aunt bakes bread. (আমার কাকিমা রুটি বানান।)'),
        q('mcq', 2, 'svo.object', { prompt: { bn: 'এই বাক্যে object কোনটি?', en: 'The teacher writes questions on the board.' }, options: ['questions', 'on the board', 'The teacher'], answer: 0, whyWrong: [null, 'on the board বলে কোথায় — জায়গা।', 'The teacher হল কর্তা।'] }, '"শিক্ষক কী লেখেন?" উত্তর **questions**, তাই এটা object; on the board বলছে কোথায়। যেমন: The boy kicks the ball in the yard. (ছেলেটা উঠোনে বলে লাথি মারে।)'),
        q('mcq', 2, 'svo.object', { prompt: { bn: 'এই বাক্যে object কোনটি?', en: 'My father works in a bank.' }, options: ['My father', 'a bank', 'এই বাক্যে object নেই'], answer: 2, whyWrong: ['My father হল কর্তা।', 'in a bank বলে কোথায় কাজ করেন — জায়গা, object নয়।', null] }, '"কী কাজ করেন?" প্রশ্নের উত্তর নেই, তাই object নেই।'),
        q('mcq', 3, 'sentence.place_time_order', { prompt: { bn: 'এই বাক্যে "every night" কী বোঝায়?', en: 'Rina calls her mother every night.' }, options: ['Object', 'সময় (কখন)', 'Subject'], answer: 1, whyWrong: ['কাকে ফোন করে? her mother — সেটাই object।', null, 'Rina হল কর্তা।'] }, 'every night বলে কখন — এটা সময়, বাড়তি তথ্য।'),
        q('mcq', 3, 'svo.subject', { prompt: { bn: 'এই বাক্যে পুরো subject কোনটি?', en: 'The tall boy in our class sings well.' }, options: ['The tall boy in our class', 'our class', 'sings well'], answer: 0, whyWrong: [null, 'শুধু our class নয় — কে গায়? the tall boy in our class।', 'sings well হল কাজ আর কীভাবে।'] }, 'verb sings। কে গায়? The tall boy in our class — পুরো দলটাই subject।'),
        q('fill', 1, 'svo.object', { prompt: { en: 'We play ___ in the field.', bn: 'আমরা মাঠে ফুটবল খেলি।' }, accept: ['football'] }, 'play-র পরে কী খেলি সেটা বসে: **football**; মাঠে (in the field) তার পরে। যেমন: They play carrom at home. (তারা বাড়িতে ক্যারম খেলে।)'),
        q('order', 2, 'sentence.place_time_order', { prompt: { bn: '"আমি রোজ সকালে চা খাই।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['I', 'drink', 'tea', 'every', 'morning.'], alsoAccept: [] }, 'S + V + O (I drink tea), তারপর সময় (every morning)।'),
        q('order', 3, 'sentence.place_time_order', { prompt: { bn: '"শিক্ষক বোর্ডে প্রশ্ন লেখেন।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['The', 'teacher', 'writes', 'questions', 'on', 'the', 'board.'] }, 'S + V + O (The teacher writes questions), তারপর কোথায় (on the board)।'),
        q('correct', 2, 'sentence.place_time_order', { prompt: { en: 'We in the field play football.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['We play football in the field.'] }, 'ক্রিয়া আর object একসঙ্গে রাখো: **We play football**, তারপর জায়গা in the field। যেমন: I read books in the library. (আমি লাইব্রেরিতে বই পড়ি।)'),
        q('correct', 3, 'sentence.place_time_order', { prompt: { en: 'My father every day the newspaper reads.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My father reads the newspaper every day.', 'Every day my father reads the newspaper.'] }, 'My father + reads + the newspaper, তারপর every day।'),
        q('error', 2, 'svo.object', { prompt: TAP, segments: ['My father', 'works', 'a bank.'], wrong: 2, fix: 'in a bank.' }, 'a bank এখানে জায়গা — in লাগবে: works in a bank।'),
        q('translate', 2, 'svo.verb', { prompt: { bn: 'রিনা রোজ রাতে গান গায়।' }, accept: ['Rina sings every night.', 'Rina sings songs every night.', 'Rina sings a song every night.'] }, 'S (Rina) + V (sings), তারপর সময় (every night)।'),
        q('translate', 3, 'svo.object', { prompt: { bn: 'আমার ভাই সন্ধ্যায় অঙ্ক করে।' }, accept: ['My brother does maths in the evening.', 'My brother does math in the evening.', 'My brother does sums in the evening.', 'My brother studies maths in the evening.', 'My brother studies math in the evening.'] }, 'অঙ্ক করা = do maths — এখানে "করা"-র জন্য do-ই বসে (সব জায়গায় নয়)। তারপর সময়: in the evening।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 7
    part(7, {
      title: { en: 'Building English sentences from Bengali', bn: 'বাংলা থেকে ইংরেজি S-V-O বাক্য তৈরি' },
      minutes: 15,
      concepts: ['svo.order', 'pronoun.subject_object'],
      learn: 'এবার সব কিছু একসঙ্গে। এই পাঠে একটা পাঁচ ধাপের পদ্ধতি শিখব, যা দিয়ে যেকোনো সহজ বাংলা বাক্যকে ঠিক ইংরেজি বাক্যে বদলানো যায়। শুধু শব্দ বদলানো নয় — ক্রমটাও ঠিক করা।',
      why: 'পরীক্ষায় বাংলা থেকে ইংরেজি অনুবাদ আসে, আর রোজকার জীবনে আমরা বাংলায় ভেবেই ইংরেজি বলি। একটা পরিষ্কার পদ্ধতি থাকলে ভয় কেটে যায়, আর প্রতিবার একই ভুল (শব্দে শব্দে অনুবাদ) হয় না।',
      concept: `পাঁচটা ধাপ:

1. বাংলা বাক্যের **ক্রিয়া** খোঁজো (সাধারণত শেষে)।
2. **কর্তা** খোঁজো — কে করে?
3. **কর্ম** খোঁজো — কী / কাকে?
4. ইংরেজিতে সাজাও: **কর্তা → ক্রিয়া → কর্ম**।
5. শেষে বসাও **কোথায়**, তারপর **কখন**। বড় হাতের অক্ষরে শুরু, full stop দিয়ে শেষ।`,
      explain: `চলো পদ্ধতিটা ধাপে ধাপে করি:

**বাংলা:** আমার বোন রোজ বিকেলে পার্কে ব্যাডমিন্টন খেলে।

1. ক্রিয়া → **খেলে** → plays (বোন একজন, তাই s)
2. কর্তা → **আমার বোন** → My sister
3. কর্ম → কী খেলে? **ব্যাডমিন্টন** → badminton
4. সাজাই → My sister plays badminton
5. কোথায় → পার্কে → in the park · কখন → রোজ বিকেলে → every afternoon

**ইংরেজি:** My sister plays badminton in the park every afternoon.

**"কাকে" থাকলে:** বাংলায় "আমি তাকে চিনি" — তাকে (কাকে) = him / her। ইংরেজি: I know him. (মনে আছে? I → me, he → him, she → her, we → us, they → them।)

**শব্দে শব্দে নয়, মানে ধরে।** বাংলার কিছু কথা ইংরেজিতে অন্যভাবে বলা হয়:

- চা **খাই** → **drink** tea (eat নয়)
- রান্না **করা** → **cook** (do cook নয়)
- অঙ্ক **করা** → **do** maths (এখানে do-ই ঠিক)
- বাজার **করা** → **go shopping**

এগুলো অভ্যাসে আসবে; প্রতিটা পাঠে নতুন জোড়া শিখবে। সন্দেহ হলে আগে **S + V + O কাঠামোটা** ঠিক রাখো — একটা শব্দ এদিক-ওদিক হলেও বাক্যটা বোঝা যাবে।`,
      rules: [
        { formula: 'find Verb → Subject → Object, then write S + V + O', note: 'বাংলা বাক্যে আগে ক্রিয়া, কর্তা, কর্ম খুঁজে নাও; তারপর ইংরেজি ক্রমে সাজাও।' },
        { formula: '… + place + time.', note: 'কোথায় আর কখন — শেষে; আগে জায়গা, তারপর সময়।' },
        { formula: 'Capital letter … full stop (.)', note: 'বাক্য বড় হাতের অক্ষরে শুরু, full stop দিয়ে শেষ।' },
      ],
      examples: [
        ex('আমার বোন রোজ বিকেলে পার্কে ব্যাডমিন্টন খেলে।', 'My sister plays badminton in the park every afternoon.', [S('আমার বোন', 'My sister'), V('খেলে', 'plays'), O('ব্যাডমিন্টন', 'badminton'), PLACE('পার্কে', 'in the park'), TIME('রোজ বিকেলে', 'every afternoon')]),
        ex('আমি তাকে চিনি।', 'I know him.', [S('আমি', 'I'), V('চিনি', 'know'), O('তাকে', 'him')], '"তাকে" ছেলে হলে him, মেয়ে হলে her।'),
        ex('আমরা প্রতি রবিবার দাদুর সঙ্গে দেখা করি।', 'We visit our grandfather every Sunday.', [S('আমরা', 'We'), V('দেখা করি', 'visit'), O('দাদুর সঙ্গে', 'our grandfather'), TIME('প্রতি রবিবার', 'every Sunday')], 'দেখা করা / দেখতে যাওয়া = visit; "সঙ্গে"-র আলাদা শব্দ লাগে না।'),
        ex('মা আমাদের জন্য রুটি বানান।', 'My mother makes rotis for us.', [S('মা', 'My mother'), V('বানান', 'makes'), O('রুটি', 'rotis')], 'বানানো = make; আমাদের জন্য = for us (শেষে বসে)।'),
        ex('আমার ভাই অঙ্ক করে।', 'My brother does maths.', [S('আমার ভাই', 'My brother'), V('করে', 'does'), O('অঙ্ক', 'maths')], 'অঙ্ক করা = do maths।'),
        ex('কৃষকেরা মাঠে কাজ করেন।', 'Farmers work in the fields.', [S('কৃষকেরা', 'Farmers'), V('কাজ করেন', 'work'), PLACE('মাঠে', 'in the fields')], 'কী কাজ? — object নেই; মাঠে = in the fields (জায়গা)।'),
      ],
      translate: [
        { bn: 'আমি রোজ খবরের কাগজ পড়ি।', en: 'I read the newspaper every day.', literal: 'I every day newspaper read.', note: 'S + V + O, তারপর সময়।' },
        { bn: 'রিনা তার বন্ধুকে চিঠি লেখে।', en: 'Rina writes letters to her friend.', note: 'চিঠি (কী) আর বন্ধুকে (কাকে) — দুটো object; "to her friend" বসে শেষে। দুই object-এর বাক্য বিস্তারিত পড়বে L3-02-এ।' },
        { bn: 'আমরা বাড়িতে বাংলা বলি।', en: 'We speak Bengali at home.', literal: 'We at home Bengali speak.', note: 'S + V + O, তারপর কোথায় (at home)।' },
        { bn: 'তারা প্রতিদিন সকালে ব্যায়াম করে।', en: 'They exercise every morning.', note: 'ব্যায়াম করা = exercise (এক শব্দ)।' },
      ],
      rightWrong: [
        { wrong: 'My sister every afternoon in the park badminton plays.', right: 'My sister plays badminton in the park every afternoon.', why: 'বাংলার ক্রম ধরে লেখা হয়েছে। ইংরেজিতে S + V + O, তারপর জায়গা, তারপর সময়।' },
        { wrong: 'I know he.', right: 'I know him.', why: '"তাকে" (কাকে) = him; object-এর জায়গায় he বসে না।' },
        { wrong: 'We Bengali speak at home.', right: 'We speak Bengali at home.', why: 'verb (speak) বসবে কর্তার ঠিক পরে।' },
      ],
      mistakes: [
        { title: 'শব্দে শব্দে অনুবাদ', body: '"আমি চা খাই" → "I tea eat" — দুটো ভুল: ক্রম আর শব্দ। আগে কাঠামো (S + V + O), তারপর ঠিক শব্দ: I drink tea.' },
        { title: 'জায়গা আর সময়ের ক্রম গুলিয়ে ফেলা', body: 'বাংলায় সময় আগে আসে ("রোজ বিকেলে পার্কে")। ইংরেজিতে সাধারণত জায়গা আগে, সময় পরে: in the park every afternoon।' },
      ],
      realLife: 'রোজ রাতে নিজের দিনের তিনটে কাজ বাংলায় ভাবো, তারপর পাঁচ ধাপে ইংরেজিতে লেখো: **"I go to school. I eat rice. I read books."** ছোট বাক্য দিয়ে শুরু করো — এটাই ইংরেজিতে ভাবার প্রথম অভ্যাস।',
      revision: [
        'ধাপ ১–৩: বাংলা বাক্যে ক্রিয়া, কর্তা, কর্ম খোঁজো।',
        'ধাপ ৪: ইংরেজিতে সাজাও — Subject + Verb + Object।',
        'ধাপ ৫: শেষে জায়গা, তারপর সময়।',
        '"কাকে" হলে me / us / him / her / them।',
        'শব্দে শব্দে নয়, মানে ধরে অনুবাদ করো (চা খাই = drink tea)।',
      ],
      items: [
        q('mcq', 1, 'pronoun.subject_object', { prompt: { bn: '"আমি তাকে (মেয়েটিকে) চিনি।" — ঠিক ইংরেজি কোনটি?' }, options: ['I know her.', 'I know she.', 'I her know.'], answer: 0, whyWrong: [null, '"তাকে" (কাকে) = her, she নয়।', 'verb (know) বসবে কর্তার ঠিক পরে।'] }, 'know-এর পরে যাকে চিনি সে বসে, তাই "তাকে" (মেয়ে) = **her**, she নয়। যেমন: We like her. (আমরা ওকে পছন্দ করি।)'),
        q('mcq', 2, 'svo.order', { prompt: { bn: 'বাংলা থেকে ইংরেজি করার সময় প্রথম ধাপ কী?' }, options: ['ক্রিয়া খুঁজে বের করা', 'প্রথম বাংলা শব্দের অনুবাদ করা', 'সময়ের শব্দ খোঁজা'], answer: 0, whyWrong: [null, 'প্রথম শব্দ থেকে শব্দে শব্দে অনুবাদ করলে বাংলার ক্রমই থেকে যায়।', 'সময় বাড়তি তথ্য; আগে কাঠামো (ক্রিয়া, কর্তা, কর্ম)।'] }, 'ক্রিয়াটা পেলে কর্তা (আগে) আর কর্ম (পরে) সহজে বসানো যায়।'),
        q('mcq', 3, 'svo.order', { prompt: { bn: '"আমার বোন রোজ বিকেলে পার্কে খেলে।" — ঠিক ইংরেজি কোনটি?' }, options: ['My sister plays in the park every afternoon.', 'My sister in the park plays every afternoon.', 'Every afternoon in the park my sister play.'], answer: 0, whyWrong: [null, 'verb (plays) বসবে কর্তার ঠিক পরে।', 'বোন একজন, তাই play নয়, plays; আর ক্রমও এলোমেলো।'] }, 'S + V (My sister plays), তারপর কোথায় (in the park), তারপর কখন (every afternoon)।'),
        q('order', 1, 'pronoun.subject_object', { prompt: { bn: '"আমি তাকে (ছেলেটিকে) চিনি।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['I', 'know', 'him.'] }, 'কর্তা I, ক্রিয়া know, আর কর্ম হিসেবে "তাকে" (ছেলেটিকে) = him।'),
        q('order', 2, 'svo.order', { prompt: { bn: '"আমরা বাড়িতে বাংলা বলি।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['We', 'speak', 'Bengali', 'at', 'home.'] }, 'S + V + O (We speak Bengali), তারপর কোথায় (at home)।'),
        q('order', 3, 'sentence.place_time_order', { prompt: { bn: '"আমার বোন রোজ বিকেলে পার্কে ব্যাডমিন্টন খেলে।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['My', 'sister', 'plays', 'badminton', 'in', 'the', 'park', 'every', 'afternoon.'] }, 'S + V + O, তারপর জায়গা (in the park), তারপর সময় (every afternoon)।'),
        q('build', 2, 'svo.order', { prompt: { bn: 'বাক্য বানাও (Subject + Verb + Object): we / visit / our grandfather' }, accept: ['We visit our grandfather.'] }, 'We (কর্তা) + visit (ক্রিয়া) + our grandfather (কর্ম)।'),
        q('build', 3, 'svo.order', { prompt: { bn: 'এই তথ্যগুলো দিয়ে একটা বাক্য লেখো — কর্তা: my father · কাজ: read · কী: the newspaper · কখন: every morning' }, accept: ['My father reads the newspaper every morning.', 'Every morning my father reads the newspaper.'] }, 'বাবা একজন, তাই reads। S + V + O, তারপর সময়।'),
        q('translate', 1, 'svo.order', { prompt: { bn: 'আমি রুটি খাই।' }, accept: ['I eat roti.', 'I eat rotis.', 'I eat bread.', 'I eat chapati.', 'I eat chapatis.'] }, 'I + eat + roti। রুটি খাবার, তাই eat।'),
        q('translate', 2, 'svo.verb', { prompt: { bn: 'আমরা রোজ সন্ধ্যায় টিভি দেখি।' }, accept: ['We watch TV every evening.', 'We watch television every evening.', 'Every evening we watch TV.', 'Every evening we watch television.'] }, 'টিভি দেখা = watch TV। S + V + O, তারপর সময়।'),
        q('translate', 2, 'svo.object', { prompt: { bn: 'রিনা তার মাকে সাহায্য করে।' }, accept: ['Rina helps her mother.', 'Rina helps her mom.', 'Rina helps her mum.'] }, 'Rina + helps + her mother। তার মাকে (কাকে) = her mother।'),
        q('translate', 3, 'svo.order', { prompt: { bn: 'আমার বাবা একটা অফিসে কাজ করেন।' }, accept: ['My father works in an office.', 'My father works at an office.'] }, 'object নেই; অফিসে = in an office (জায়গা)। office স্বরধ্বনি দিয়ে শুরু, তাই an — শিখবে L0-08-এ।'),
        q('translate', 3, 'sentence.place_time_order', { prompt: { bn: 'ছেলেরা স্কুলের পরে মাঠে ক্রিকেট খেলে।' }, accept: ['The boys play cricket in the field after school.', 'Boys play cricket in the field after school.', 'After school the boys play cricket in the field.', 'After school boys play cricket in the field.', 'The boys play cricket on the field after school.', 'The boys play cricket after school in the field.'] }, 'S + V + O (The boys play cricket), তারপর জায়গা (in the field), তারপর সময় (after school)।'),
      ],
    }),
  ],
};
