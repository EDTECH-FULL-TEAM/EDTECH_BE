'use strict';

/**
 * L6-04 Précis Writing (exam). Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: what a précis is (a shortened version that keeps every main idea in the writer's order, in your own
 * words, in third person and reported form); the step-by-step method (read, find main ideas, cut examples
 * and repetition, draft, polish); length (about one-third) and the title; common faults (copying, adding
 * opinion, keeping examples, wrong length, first person); and two worked practice passages (original).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-04-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L6-04',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'সারাংশ লিখন (précis): কী আর কেন; ধাপে ধাপে পদ্ধতি; মূল লেখার প্রায় এক-তৃতীয়াংশ দৈর্ঘ্য আর শিরোনাম; সাধারণ ভুল (হুবহু তোলা, নিজের মত, উদাহরণ রেখে দেওয়া, প্রথম পুরুষ); আর দুটো অনুশীলন-অনুচ্ছেদ নমুনা précis-সহ।',
    en: 'Précis writing: what it is, the method, one-third length and title, common faults, and worked practice passages.',
  },
  prerequisites: ['L6-01', 'L6-02'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'What a précis is', bn: 'précis কী — আর কী নয়' },
      minutes: 8,
      concepts: ['precis.basics'],
      learn: '**Précis** (উচ্চারণ "প্রেসি") হলো একটা অনুচ্ছেদের **সংক্ষিপ্ত রূপ**, যেখানে **সব মূল ভাব** থাকে, **লেখকের ক্রমে**, কিন্তু **তোমার নিজের ভাষায়।** পাঁচ শর্ত: **১) সম্পূর্ণ** — কোনো মূল ভাব বাদ যাবে না; **২) সংক্ষিপ্ত** — মোটামুটি মূল লেখার এক-তৃতীয়াংশ; **৩) নিজের ভাষা** — হুবহু বাক্য নয়; **৪) নিরপেক্ষ** — নিজের মত, মন্তব্য বা নতুন তথ্য নয়; **৫) পরোক্ষ উক্তি আর তৃতীয় পুরুষ** — "I, we, you" নয়, "the writer / people / they"। আর একটা **শিরোনাম** লাগে।',
      why: 'WBPSC Clerkship-এর Part-II আর WBCS Mains-এর ইংরেজিতে précis প্রায় নিয়মিত প্রশ্ন, আর ভালো নম্বর থাকে। এটা আসলে দুটো দক্ষতার পরীক্ষা — বোঝা (মূল ভাব কোনটা) আর লেখা (কম শব্দে নিজের ভাষায়)। অফিসের কাজেও এটাই — লম্বা চিঠি বা রিপোর্টের সারাংশ উপরওয়ালাকে দেওয়া।',
      concept: `**précis বনাম অন্য লেখা**

| | précis | summary (L6-05) | ভাব-সম্প্রসারণ (L6-03) |
|---|---|---|---|
| দৈর্ঘ্য | প্রায় ১/৩ | নির্দিষ্ট নয়, সাধারণত আরও ছোট | মূলের চেয়ে বড় |
| শিরোনাম | লাগে | সাধারণত না | উক্তিটাই |
| ক্রম | লেখকের ক্রম | মূল কথাগুলো | নিজের কাঠামো |
| পুরুষ | তৃতীয় পুরুষ, পরোক্ষ | সাধারণত তৃতীয় | সাধারণ (we) |

**কী রাখবে, কী বাদ দেবে**

| রাখো | বাদ দাও |
|---|---|
| মূল ভাব আর যুক্তি | উদাহরণ, উদ্ধৃতি, গল্প |
| লেখকের সিদ্ধান্ত | একই কথার পুনরাবৃত্তি |
| জরুরি শর্ত (only, not, but) | অলংকার, উপমা, বিশেষণের ভিড় |
| | প্রশ্ন আর বিস্ময়সূচক বাক্য |

**পুরুষ বদল**
| মূল লেখায় | précis-এ |
|---|---|
| We must save water. | People must save water. / Water must be saved. |
| I believe exams are stressful. | The writer believes that exams are stressful. |
| You cannot live without trees. | Human beings cannot live without trees. |`,
      explain: `**নিরপেক্ষতা — লেখকের কথা, তোমার নয়:**
মূল লেখায় "mobile phones are harmful" থাকলে, তুমি একমত না হলেও précis-এ সেটাই লেখো। "I think the writer is wrong" ✗।

**প্রশ্ন আর বিস্ময় → বিবৃতি:**
- মূল: "**What would we do without trees?**"
- précis: "Life is impossible without trees."
- মূল: "**How beautiful the morning is!**" → সাধারণত বাদ, বা "The morning is beautiful."

**উদাহরণ বাদ — কিন্তু তার ভাব রাখো:**
মূল: "Many great people, such as Gandhi, Vidyasagar and Tagore, rose from hardship."
précis: "Many great people rose from hardship." (নামের তালিকা বাদ)

**শর্তের শব্দ রাখো:**
"Exercise is good **only if** it is regular." — "only if" বাদ দিলে অর্থ বদলে যায়।

précis শেখার সেরা অনুশীলন হলো খবরের কাগজের সম্পাদকীয়র একটা অনুচ্ছেদ নিয়ে তিন লাইনে লেখা — তারপর মিলিয়ে দেখা কোনো মূল কথা বাদ গেল কিনা, আর কোনো নিজের মত ঢুকল কিনা।

**মনে রাখার উপায়:** "সব মূল ভাব, এক-তৃতীয়াংশে, নিজের ভাষায়, লেখকের ক্রমে, তৃতীয় পুরুষে — আর একটা শিরোনাম।"

**পরীক্ষার ফাঁদ:** মূল লেখায় "We must protect forests." précis-এ "We must protect forests." হুবহু — ঠিক: **Forests must be protected.** / **People must protect forests.**`,
      rules: [
        { formula: 'Précis = all main ideas + writer\'s order + own words + about 1/3 length + title', note: 'পাঁচ শর্ত।' },
        { formula: 'Third person, reported form; no opinion, examples, questions or exclamations', note: 'নিরপেক্ষ আর সংক্ষিপ্ত।' },
      ],
      examples: [
        ex('আমাদের জল বাঁচাতে হবে। → জল বাঁচানো দরকার।', 'We must save water. → Water must be saved.', 'পুরুষ বদল।'),
        ex('আমি মনে করি পরীক্ষা চাপের। → লেখকের মতে পরীক্ষা চাপের।', 'I believe exams are stressful. → The writer believes that exams are stressful.', 'পরোক্ষ।'),
        ex('গাছ ছাড়া আমরা কী করতাম? → গাছ ছাড়া জীবন অসম্ভব।', 'What would we do without trees? → Life is impossible without trees.', 'প্রশ্ন → বিবৃতি।'),
        ex('গান্ধী, বিদ্যাসাগরের মতো মহান মানুষেরা … → অনেক মহান মানুষ …', 'Many great people, such as Gandhi and Vidyasagar, … → Many great people …', 'উদাহরণ বাদ।'),
        ex('শুধু নিয়মিত হলেই ব্যায়াম ভালো।', 'Exercise is good only if it is regular.', 'শর্ত রাখো।'),
        ex('তুমি গাছ ছাড়া বাঁচতে পারো না। → মানুষ গাছ ছাড়া বাঁচতে পারে না।', 'You cannot live without trees. → Human beings cannot live without trees.', 'তৃতীয় পুরুষ।'),
      ],
      translate: [
        { bn: 'জল বাঁচানো দরকার।', en: 'Water must be saved.', literal: 'We must save water.', note: 'précis-এ we নয়।' },
        { bn: 'লেখকের মতে পরীক্ষা চাপের।', en: 'The writer believes that exams are stressful.' },
        { bn: 'গাছ ছাড়া জীবন অসম্ভব।', en: 'Life is impossible without trees.' },
        { bn: 'মানুষ গাছ ছাড়া বাঁচতে পারে না।', en: 'Human beings cannot live without trees.' },
      ],
      rightWrong: [
        { wrong: 'We must protect our forests.', right: 'Forests must be protected.', why: 'তৃতীয় পুরুষ / কর্মবাচ্য।' },
        { wrong: 'I think the writer is wrong about mobiles.', right: 'The writer feels that mobile phones are harmful.', why: 'নিজের মত নয়।' },
        { wrong: 'What would we do without trees?', right: 'Life is impossible without trees.', why: 'প্রশ্ন → বিবৃতি।' },
      ],
      mistakes: [
        { title: 'নিজের মত জোড়া', body: 'précis-এ **লেখকের** কথা — তোমার সমর্থন বা আপত্তি নয়।' },
        { title: 'শর্তের শব্দ বাদ', body: '**only, not, unless, but** বাদ দিলে অর্থ বদলায় — এগুলো রাখো।' },
      ],
      realLife: 'অফিসে বড়বাবু বললেন, "এই চার পাতার সার্কুলারটা আমাকে পাঁচ লাইনে বলো" — সেটাই précis: **সব জরুরি নির্দেশ, ক্রম ঠিক রেখে, নিজের ভাষায়, নিজের মন্তব্য ছাড়া।**',
      revision: [
        'précis = সব মূল ভাব, লেখকের ক্রম, নিজের ভাষা, ~১/৩, শিরোনাম।',
        'তৃতীয় পুরুষ, পরোক্ষ — I / we / you নয়।',
        'উদাহরণ, প্রশ্ন, বিস্ময়, পুনরাবৃত্তি — বাদ।',
        'নিজের মত নয়; only / not / unless রাখো।',
      ],
      items: [
        q('mcq', 1, 'precis.basics', { prompt: { bn: 'précis-এর দৈর্ঘ্য সাধারণত মূল লেখার কত?' }, options: ['About one-third', 'About the same', 'Twice as long'], answer: 0, whyWrong: [null, 'সংক্ষিপ্ত নয়।', 'উল্টো।'] }, 'এক-তৃতীয়াংশ।'),
        q('mcq', 1, 'precis.basics', { prompt: { bn: 'précis-এ কোনটা বাদ যায়?' }, options: ['The main ideas', 'Examples and repetition', 'The writer\'s conclusion'], answer: 1, whyWrong: ['রাখতে হয়।', null, 'রাখতে হয়।'] }, 'উদাহরণ বাদ।'),
        q('mcq', 2, 'precis.basics', { prompt: { en: 'Original: "We must protect our forests." Choose the précis form.', bn: 'তৃতীয় পুরুষ।' }, options: ['We must protect our forests.', 'Forests must be protected.', 'I think forests are nice.'], answer: 1, whyWrong: ['we — চলে না।', null, 'নিজের মত।'] }, 'কর্মবাচ্য / তৃতীয় পুরুষ।'),
        q('mcq', 2, 'precis.basics', { prompt: { en: 'Original: "What would we do without trees?" Choose the précis form.', bn: 'প্রশ্ন → বিবৃতি।' }, options: ['What would we do without trees?', 'Life is impossible without trees.', 'Trees? Very important!'], answer: 1, whyWrong: ['প্রশ্ন রাখা যায় না।', null, 'বিস্ময় আর ভাঙা বাক্য।'] }, 'বিবৃতি।'),
        q('mcq', 3, 'precis.basics', { prompt: { en: 'Original: "Exercise is useful only if it is done regularly." Which précis keeps the meaning?', bn: 'শর্ত রাখো।' }, options: ['Exercise is useful.', 'Regular exercise alone is useful.', 'Exercise is never useful.'], answer: 1, whyWrong: ['শর্ত বাদ — অর্থ বদলাল।', null, 'উল্টো।'] }, 'only if — এই নিয়ম।'),
        q('mcq', 3, 'precis.basics', { prompt: { bn: 'précis-এ কোন বাক্যটা চলবে না?' }, options: ['The writer feels that cities are overcrowded.', 'I strongly disagree with the writer.', 'Cities face many problems.'], answer: 1, whyWrong: ['চলে।', null, 'চলে।'] }, 'নিজের মত নয়।'),
        q('fill', 1, 'precis.basics', { prompt: { en: 'A précis must have a suitable ___.', bn: 'কী লাগে?' }, accept: ['title', 'heading'] }, 'শিরোনাম।'),
        q('fill', 2, 'precis.basics', { prompt: { en: 'A précis is written in the ___ person.', bn: 'কোন পুরুষ?' }, accept: ['third'] }, 'তৃতীয় পুরুষ।'),
        q('error', 2, 'precis.basics', { prompt: { bn: 'précis-এ কোন অংশ চলবে না?' }, segments: ['Forests give us oxygen,', 'they prevent floods,', 'and I personally love walking in them.'], wrong: 2, fix: 'and they shelter wildlife.' }, 'নিজের কথা নয়।'),
        q('error', 3, 'precis.basics', { prompt: { bn: 'précis-এ কোন অংশ বাদ দেওয়া উচিত?' }, segments: ['Many great people rose from hardship,', 'such as Gandhi, Vidyasagar, Tagore and Nazrul,', 'because struggle builds character.'], wrong: 1, fix: '(delete the list of names)' }, 'উদাহরণ বাদ।'),
        q('correct', 2, 'precis.basics', { prompt: { en: 'You cannot live without trees.', bn: 'précis-এর রূপে লেখো।' }, accept: ['Human beings cannot live without trees.', 'People cannot live without trees.', 'Life is impossible without trees.', 'Man cannot live without trees.'] }, 'তৃতীয় পুরুষ।'),
        q('translate', 2, 'precis.basics', { prompt: { bn: 'জল বাঁচানো দরকার।' }, accept: ['Water must be saved.', 'Water should be saved.', 'Water needs to be saved.', 'Water has to be saved.'] }, 'কর্মবাচ্য।'),
        q('translate', 3, 'precis.basics', { prompt: { bn: 'লেখকের মতে পরীক্ষা চাপের।' }, accept: ['The writer believes that exams are stressful.', 'The writer feels that exams are stressful.', 'According to the writer, exams are stressful.', 'The writer thinks that exams are stressful.', 'The author believes that exams are stressful.', 'In the writer\'s opinion, exams are stressful.', 'According to the author, exams are stressful.'] }, 'পরোক্ষ।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Step-by-step method', bn: 'ধাপে ধাপে পদ্ধতি' },
      minutes: 12,
      concepts: ['precis.method'],
      learn: 'সাত ধাপ: **১) পড়ো** — পুরো অনুচ্ছেদ দুবার, প্রথমবার মোটামুটি ভাব, দ্বিতীয়বার মন দিয়ে। **২) বিষয় ধরো** — এক লাইনে "এটা কী নিয়ে?" (শিরোনামের বীজ)। **৩) মূল ভাব দাগাও** — প্রতিটা বাক্যের পাশে লেখো: মূল / উদাহরণ / পুনরাবৃত্তি। **৪) শব্দ গোনো** — মূলের শব্দ ÷ ৩ = লক্ষ্য। **৫) খসড়া** — মূল ভাবগুলো নিজের ভাষায়, লেখকের ক্রমে। **৬) ছাঁটো / মাজো** — লক্ষ্যের ±৫ শব্দে আনো, সংযোজক দিয়ে মসৃণ করো। **৭) শিরোনাম আর শব্দসংখ্যা** — শেষে বন্ধনীতে লেখো (Words: 52)।',
      why: 'পরীক্ষায় সময় কম, আর précis-এ এলোমেলোভাবে কাটাকাটি করলে হয় মূল ভাব বাদ যায়, নয় শব্দ বেশি হয়। ধাপগুলো মেনে চললে প্রতিবার একই মানের উত্তর হয় — শুরুতে ২০–২৫ মিনিট লাগুক, পরে কমাও: Clerkship Part-II-তে précis-এর জন্য হাতে থাকে মোটে ৮–১০ মিনিট।',
      concept: `**সাত ধাপ এক নজরে**

| ধাপ | কাজ | সময় (প্রায়) |
|---|---|---|
| ১ পড়ো | দুবার | ৪ মিনিট |
| ২ বিষয় | এক লাইনে | ১ মিনিট |
| ৩ দাগাও | মূল / উদাহরণ / পুনরাবৃত্তি | ৪ মিনিট |
| ৪ গোনো | মূল ÷ ৩ | ১ মিনিট |
| ৫ খসড়া | নিজের ভাষায়, ক্রমে | ৭ মিনিট |
| ৬ ছাঁটো | লক্ষ্যে আনো, মসৃণ | ৩ মিনিট |
| ৭ শিরোনাম + শব্দসংখ্যা | শেষ কপি | ৩ মিনিট |

**ছাঁটার কৌশল — অনেক শব্দের জায়গায় একটা**

| দীর্ঘ | সংক্ষিপ্ত |
|---|---|
| in spite of the fact that | although |
| at this point in time | now |
| a large number of people | many people |
| people who live in villages | villagers |
| makes use of | uses |
| come to the conclusion | conclude |
| bread, rice, fish, vegetables and fruit | food |

**তালিকা → এক শব্দ (L5-04 one-word substitution)**
| cars, buses, trains and planes | transport / vehicles |
| doctors, nurses and hospitals | health services |`,
      explain: `**ধাপ ৩ — দাগানোর উদাহরণ:**
"(১) Newspapers are a cheap source of information. (২) For just a few rupees, we get news from all over the world. (৩) They also educate us about science, sports and culture. (৪) For example, many students read the science page every Sunday. (৫) However, some papers spread rumours to sell more copies."
- (১) মূল · (২) মূলের ব্যাখ্যা — ছোট করে "cheap" এ মেশাও · (৩) মূল · (৪) উদাহরণ — বাদ · (৫) মূল (বিপরীত দিক)

**খসড়া:** "Newspapers cheaply provide news from across the world and also educate readers on many subjects. However, some spread rumours to increase sales."

**শব্দ গোনা দ্রুত:** মূল অনুচ্ছেদ প্রায়ই প্রশ্নে লেখা থাকে (e.g. 150 words); না থাকলে এক লাইনের শব্দ গুনে লাইন দিয়ে গুণ করো।

**খসড়ায় বেশি শব্দ হলে:**
১) বিশেষণ/ক্রিয়াবিশেষণ কাটো (very, really, extremely); ২) তালিকা → এক শব্দ; ৩) দুটো বাক্য জোড়ো (L3-15)।

**কম শব্দ হলে:** কোনো মূল ভাব বাদ গেছে কিনা দেখো — শব্দ বাড়াতে নিজের কথা জুড়ো না।

**মনে রাখার উপায়:** "পড়ো-ধরো-দাগাও-গোনো-লেখো-ছাঁটো-নাম দাও।"

**পরীক্ষার ফাঁদ:** প্রথম পড়াতেই লিখতে শুরু করা — তাহলে প্রথম অর্ধেকে বেশি শব্দ খরচ হয়, শেষের মূল ভাব বাদ পড়ে।`,
      rules: [
        { formula: 'Read twice → topic → mark main / example / repetition → count ÷ 3 → draft → trim → title + word count', note: 'সাত ধাপ।' },
        { formula: 'Trim: long phrase → one word · list → general word · join sentences', note: 'ছাঁটার কৌশল।' },
      ],
      examples: [
        ex('অনেক লোক → many people।', 'a large number of people → many people', 'ছাঁটো।'),
        ex('গ্রামে যারা থাকে → villagers।', 'people who live in villages → villagers', 'এক শব্দ।'),
        ex('গাড়ি, বাস, ট্রেন আর প্লেন → যানবাহন।', 'cars, buses, trains and planes → transport', 'তালিকা → এক শব্দ।'),
        ex('সত্ত্বেও → although।', 'in spite of the fact that → although', 'ছাঁটো।'),
        ex('এই মুহূর্তে → now।', 'at this point in time → now', 'ছাঁটো।'),
        ex('শেষে শব্দসংখ্যা লেখো।', '(Words: 52)', 'ধাপ ৭।'),
      ],
      translate: [
        { bn: 'অনুচ্ছেদটা দুবার পড়ো।', en: 'Read the passage twice.' },
        { bn: 'উদাহরণগুলো বাদ দাও।', en: 'Leave out the examples.', literal: 'Give away the examples.', note: 'leave out = বাদ দেওয়া।' },
        { bn: 'মূল ভাবগুলো নিজের ভাষায় লেখো।', en: 'Write the main ideas in your own words.' },
        { bn: 'শেষে শব্দসংখ্যা লেখো।', en: 'Write the word count at the end.' },
      ],
      rightWrong: [
        { wrong: 'a large number of people who live in villages', right: 'many villagers', why: 'ছাঁটো।' },
        { wrong: 'in spite of the fact that it rained', right: 'although it rained', why: 'এক শব্দ।' },
        { wrong: 'cars, buses, trains, ships and planes', right: 'transport', why: 'তালিকা → এক শব্দ।' },
      ],
      mistakes: [
        { title: 'প্রথম পড়াতেই লেখা', body: 'দুবার পড়ে, দাগিয়ে, তবে খসড়া — নইলে শেষের মূল ভাব বাদ পড়ে।' },
        { title: 'শব্দ বাড়াতে নিজের কথা', body: 'কম হলে **বাদ পড়া মূল ভাব** খোঁজো — নিজের মন্তব্য জুড়ো না।' },
      ],
      realLife: 'মিটিংয়ের কার্যবিবরণী (minutes) লেখাও এই পদ্ধতি: পুরো আলোচনা শোনো, মূল সিদ্ধান্তগুলো দাগাও, উদাহরণ আর তর্ক বাদ দিয়ে ক্রমে লেখো।',
      revision: [
        'পড়ো (২ বার) → বিষয় → দাগাও → গোনো (÷৩) → খসড়া → ছাঁটো → শিরোনাম + শব্দসংখ্যা।',
        'দাগানো: মূল / উদাহরণ / পুনরাবৃত্তি।',
        'ছাঁটা: লম্বা বাক্যাংশ → এক শব্দ; তালিকা → সাধারণ শব্দ।',
        'কম শব্দ হলে বাদ পড়া মূল ভাব খোঁজো।',
      ],
      items: [
        q('mcq', 1, 'precis.method', { prompt: { bn: 'précis লেখার প্রথম ধাপ কোনটা?' }, options: ['Write the title', 'Read the passage carefully, twice', 'Count your own words'], answer: 1, whyWrong: ['শেষে।', null, 'শেষে।'] }, 'আগে পড়ো।'),
        q('mcq', 1, 'precis.method', { prompt: { en: '"a large number of people" can be shortened to ___.', bn: 'ছাঁটো।' }, options: ['many people', 'a big large crowd of people', 'peoples'], answer: 0, whyWrong: [null, 'আরও লম্বা।', 'ভুল শব্দ।'] }, 'many people — এই নিয়ম।'),
        q('mcq', 2, 'precis.method', { prompt: { en: '"cars, buses, trains and planes" can be replaced by ___.', bn: 'তালিকা → এক শব্দ।' }, options: ['transport', 'roads', 'drivers'], answer: 0, whyWrong: [null, 'অর্থ মেলে না।', 'অর্থ মেলে না।'] }, 'transport — এই নিয়ম।'),
        q('mcq', 2, 'precis.method', { prompt: { bn: 'মূল অনুচ্ছেদ ১৫০ শব্দের হলে précis-এর লক্ষ্য কত?' }, options: ['About 20', 'About 50', 'About 120'], answer: 1, whyWrong: ['খুব কম — ভাব বাদ যাবে।', null, 'খুব বেশি।'] }, '১৫০ ÷ ৩।'),
        q('mcq', 3, 'precis.method', { prompt: { en: '"For example, many students read the science page every Sunday." In a précis, this sentence should be ___.', bn: 'বাক্যের ধরন চেনো।' }, options: ['kept word for word', 'left out, because it is an example', 'turned into a question'], answer: 1, whyWrong: ['উদাহরণ রাখা হয় না।', null, 'প্রশ্ন নয়।'] }, 'উদাহরণ বাদ।'),
        q('mcq', 3, 'precis.method', { prompt: { bn: 'খসড়া লক্ষ্যের চেয়ে ২০ শব্দ বেশি হলে কী করবে?' }, options: ['Remove one main idea', 'Cut extra adjectives, replace lists with one word, join sentences', 'Leave it as it is'], answer: 1, whyWrong: ['মূল ভাব বাদ যায় না।', null, 'দৈর্ঘ্য ভুল থাকে।'] }, 'ছাঁটার কৌশল।'),
        q('fill', 1, 'precis.method', { prompt: { en: '"in spite of the fact that" can be shortened to ___.', bn: 'এক শব্দ।' }, accept: ['although', 'though'] }, 'although — এই নিয়ম।'),
        q('fill', 2, 'precis.method', { prompt: { en: '"people who live in villages" can be shortened to ___.', bn: 'এক শব্দ।' }, accept: ['villagers'] }, 'villagers — এই নিয়ম।'),
        q('error', 2, 'precis.method', { prompt: { bn: 'পদ্ধতির কোন অংশ ভুল?' }, segments: ['Read the passage twice,', 'mark the main ideas,', 'then add your own opinion to fill words.'], wrong: 2, fix: 'then write them in your own words.' }, 'নিজের মত নয়।'),
        q('error', 3, 'precis.method', { prompt: { bn: 'ক্রমের কোন অংশ ভুল?' }, segments: ['Write the final title first,', 'then mark the main ideas,', 'then draft and trim.'], wrong: 0, fix: 'Read the passage twice first,' }, 'আগে পড়ো।'),
        q('order', 2, 'precis.method', { prompt: { bn: 'ধাপগুলো ঠিক ক্রমে সাজাও।' }, answer: ['Read the passage twice.', 'Mark the main ideas.', 'Write a draft in your own words.', 'Trim it to the right length.', 'Add a title and the word count.'] }, 'পদ্ধতির ক্রম।'),
        q('translate', 2, 'precis.method', { prompt: { bn: 'উদাহরণগুলো বাদ দাও।' }, accept: ['Leave out the examples.', 'Omit the examples.', 'Remove the examples.', 'Drop the examples.', 'Exclude the examples.'] }, 'leave out — এই নিয়ম।'),
        q('translate', 3, 'precis.method', { prompt: { bn: 'মূল ভাবগুলো নিজের ভাষায় লেখো।' }, accept: ['Write the main ideas in your own words.', 'Write the main points in your own words.', 'Put the main ideas in your own words.', 'Express the main ideas in your own words.'] }, 'own words — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Length and title', bn: 'এক-তৃতীয়াংশ দৈর্ঘ্য আর শিরোনাম' },
      minutes: 8,
      concepts: ['precis.length_title'],
      learn: '**দৈর্ঘ্য:** মূল লেখার **প্রায় এক-তৃতীয়াংশ** — ১৫০ শব্দ হলে ৫০ (৪৫–৫৫ চলে)। প্রশ্নে নির্দিষ্ট সংখ্যা দেওয়া থাকলে ("in about 60 words") **সেটাই মানো।** শেষে বন্ধনীতে শব্দসংখ্যা লেখো। **শিরোনাম:** ২–৬ শব্দ, **পুরো অনুচ্ছেদের মূল ভাব** ধরে, প্রধান শব্দ বড় হাতের অক্ষরে, শেষে দাঁড়ি নয়; অনুচ্ছেদের একটা উদাহরণ বা একটা অংশ নিয়ে নয়। শিরোনাম প্রায়ই সবার **শেষে** ঠিক করা সহজ — তখন মূল ভাব পরিষ্কার থাকে।',
      why: 'précis-এর নম্বরে দৈর্ঘ্য আর শিরোনামের আলাদা ভাগ থাকে। শব্দসংখ্যা অনেক কম বা বেশি হলে পরীক্ষক সরাসরি নম্বর কাটেন; ভুল শিরোনাম দেখায় যে মূল ভাবটাই ধরা হয়নি। দুটোই সহজে পুরো নম্বর তোলার জায়গা।',
      concept: `**দৈর্ঘ্যের হিসাব**

| মূল লেখা | précis (≈ ১/৩) | চলবে |
|---|---|---|
| ৯০ শব্দ | ৩০ | ২৭–৩৩ |
| ১৫০ শব্দ | ৫০ | ৪৫–৫৫ |
| ২১০ শব্দ | ৭০ | ৬৫–৭৫ |
| ৩০০ শব্দ | ১০০ | ৯৫–১০৫ |

**শব্দ গোনার নিয়ম**
| গোনা হয় | উদাহরণ |
|---|---|
| a, an, the — প্রতিটা একটা শব্দ | the river = ২ |
| সংখ্যা — একটা শব্দ | 1947 = ১ |
| hyphen-যুক্ত শব্দ — একটা | well-known = ১ |
| শিরোনাম — গোনা হয় না | |

**শিরোনাম — ভালো বনাম দুর্বল**
| অনুচ্ছেদের মূল ভাব | ✗ | ✓ |
|---|---|---|
| সংবাদপত্রের সুবিধা আর বিপদ | Sunday Science Page | Newspapers: Boon and Bane |
| বন বাঁচানোর প্রয়োজন | Trees | The Need to Save Forests |
| সময়ের মূল্য | A Lazy Student | The Value of Time |`,
      explain: `**শিরোনাম খোঁজার কৌশল:**
১) ধাপ ২-এর "এক লাইনে বিষয়" বাক্যটা নাও: "Newspapers inform and educate us cheaply, but some spread rumours."
২) মূল শব্দগুলো তোলো: newspapers, inform, rumours → সুবিধা আর বিপদ।
৩) ছোট করো: **Newspapers: Boon and Bane** / **The Two Sides of Newspapers।**

**চেনা শিরোনামের ছাঁচ:**
- The Value / Importance / Need of …
- … : Boon or Bane?
- The Two Sides of …
- How … Shapes Our Lives

**খুব সাধারণ শিরোনাম এড়াও:**
"Trees" বা "Life" — এক শব্দ সাধারণত খুব অস্পষ্ট।

**শব্দসংখ্যা — নিখুঁত নয়, কাছাকাছি:**
লক্ষ্য ৫০ হলে ৪৮ বা ৫৩ ঠিক আছে; ৩০ বা ৮০ নয়।

**শব্দসংখ্যা লেখার ধরন:** précis-এর শেষে ডানদিকে **(Words: 52)** বা **(52 words)**।

শব্দ গোনায় সময় বাঁচাতে খসড়ার প্রতিটা লাইনের শেষে পেনসিলে সেই লাইনের শব্দসংখ্যা লিখে রাখো, তারপর যোগ করো — বারবার পুরোটা গুনতে হয় না।

**মনে রাখার উপায়:** "ভাগ তিন, শব্দ গোনো, নাম শেষে দাও — ছোট, পুরোটা ঢেকে।"

**পরীক্ষার ফাঁদ:** সংবাদপত্রের অনুচ্ছেদে উদাহরণ ছিল "science page" — শিরোনাম "The Science Page" দেওয়া। উদাহরণ নিয়ে শিরোনাম ✗; মূল ভাব নিয়ে: **Newspapers: Boon and Bane।**`,
      rules: [
        { formula: 'Length ≈ original ÷ 3 (±5) · follow a given word limit · write (Words: N) at the end', note: 'দৈর্ঘ্য।' },
        { formula: 'Title: 2–6 words, whole main idea, capitals, no full stop — choose it last', note: 'শিরোনাম।' },
      ],
      examples: [
        ex('১৫০ শব্দের অনুচ্ছেদ → প্রায় ৫০ শব্দ।', '150-word passage → about 50 words', '÷ ৩।'),
        ex('সংবাদপত্রের দুই দিক।', 'Newspapers: Boon and Bane', 'শিরোনাম।'),
        ex('বন বাঁচানোর প্রয়োজন।', 'The Need to Save Forests', 'শিরোনাম।'),
        ex('সময়ের মূল্য।', 'The Value of Time', 'শিরোনাম।'),
        ex('শেষে শব্দসংখ্যা।', '(Words: 52)', 'শেষে লেখো।'),
        ex('well-known একটা শব্দ।', '"well-known" counts as one word.', 'গোনার নিয়ম।'),
      ],
      translate: [
        { bn: 'précis মূল লেখার প্রায় এক-তৃতীয়াংশ হয়।', en: 'A précis is about one-third of the original.' },
        { bn: 'শিরোনাম সবার শেষে ঠিক করো।', en: 'Choose the title at the end.', literal: 'Fix the heading at last of all.', note: 'at the end — মনে রাখো।' },
        { bn: 'প্রশ্নে দেওয়া শব্দসীমা মেনে চলো।', en: 'Follow the word limit given in the question.' },
        { bn: 'শিরোনাম পুরো অনুচ্ছেদের মূল ভাব ধরবে।', en: 'The title should cover the main idea of the whole passage.' },
      ],
      rightWrong: [
        { wrong: 'Title: The Sunday Science Page', right: 'Title: Newspapers: Boon and Bane', why: 'উদাহরণ নয়, মূল ভাব।' },
        { wrong: 'A 150-word passage reduced to 110 words.', right: 'A 150-word passage reduced to about 50 words.', why: '÷ ৩।' },
        { wrong: 'Title: the need to save forests.', right: 'Title: The Need to Save Forests', why: 'বড় হাতের অক্ষর, দাঁড়ি নেই।' },
      ],
      mistakes: [
        { title: 'প্রশ্নের শব্দসীমা উপেক্ষা', body: '"in about 60 words" থাকলে এক-তৃতীয়াংশ নয় — **৬০।**' },
        { title: 'এক শব্দের অস্পষ্ট শিরোনাম', body: '"Trees", "Life" — মূল ভাব বোঝায় না; ২–৬ শব্দে নির্দিষ্ট করো।' },
      ],
      realLife: 'ইমেলের subject line আসলে précis-এর শিরোনাম: **"Request for Leave on 12 March"**, **"Delay in Salary Payment"** — ছোট, নির্দিষ্ট, পুরো চিঠির মূল কথা।',
      revision: [
        'দৈর্ঘ্য ≈ মূল ÷ ৩ (±৫); প্রশ্নের সীমা থাকলে সেটাই।',
        'শেষে (Words: N); শিরোনাম গোনা হয় না।',
        'শিরোনাম: ২–৬ শব্দ, পুরো মূল ভাব, বড় হাতের অক্ষর, দাঁড়ি নেই।',
        'শিরোনাম শেষে ঠিক করো; উদাহরণ থেকে নয়।',
      ],
      items: [
        q('mcq', 1, 'precis.length_title', { prompt: { bn: '২১০ শব্দের অনুচ্ছেদের précis মোটামুটি কত শব্দের?' }, options: ['About 30', 'About 70', 'About 150'], answer: 1, whyWrong: ['খুব কম।', null, 'খুব বেশি।'] }, '২১০ ÷ ৩।'),
        q('mcq', 1, 'precis.length_title', { prompt: { bn: 'কোনটা ঠিকভাবে লেখা শিরোনাম?' }, options: ['the value of time.', 'The Value of Time', 'Time is very valuable for all of us in life.'], answer: 1, whyWrong: ['ছোট হাতের অক্ষর আর দাঁড়ি।', null, 'পূর্ণ বাক্য — খুব লম্বা।'] }, 'শিরোনামের নিয়ম।'),
        q('mcq', 2, 'precis.length_title', { prompt: { en: 'A passage praises newspapers for cheap news and education but warns that some spread rumours. Best title?', bn: 'পুরো মূল ভাব।' }, options: ['The Sunday Science Page', 'Newspapers: Boon and Bane', 'Rumours'], answer: 1, whyWrong: ['উদাহরণ।', null, 'একটা অংশ মাত্র।'] }, 'দুই দিক।'),
        q('mcq', 2, 'precis.length_title', { prompt: { bn: 'প্রশ্নে "in about 60 words" লেখা, মূল অনুচ্ছেদ ২৪০ শব্দ। কত শব্দে লিখবে?' }, options: ['About 80', 'About 60', 'About 240'], answer: 1, whyWrong: ['১/৩ — কিন্তু প্রশ্নের সীমা আগে।', null, 'মূলের সমান।'] }, 'প্রশ্নের সীমা মানো।'),
        q('mcq', 3, 'precis.length_title', { prompt: { bn: 'শব্দ গোনার কোন নিয়মটা ঠিক?' }, options: ['The title is counted.', '"well-known" is one word.', 'Articles (a, an, the) are not counted.'], answer: 1, whyWrong: ['শিরোনাম গোনা হয় না।', null, 'গোনা হয়।'] }, 'hyphen — এক শব্দ।'),
        q('mcq', 3, 'precis.length_title', { prompt: { bn: 'শিরোনাম কখন ঠিক করা সবচেয়ে সহজ?' }, options: ['Before reading the passage', 'After the précis is written, when the main idea is clear', 'Never — it is optional'], answer: 1, whyWrong: ['মূল ভাব তখনো অজানা।', null, 'লাগে।'] }, 'শেষে।'),
        q('fill', 1, 'precis.length_title', { prompt: { en: 'A précis is about one-___ of the original passage.', bn: 'ভগ্নাংশ।' }, accept: ['third'] }, 'one-third — এই নিয়ম।'),
        q('fill', 2, 'precis.length_title', { prompt: { en: 'Write the word count at the ___ of the précis.', bn: 'কোথায়?' }, accept: ['end', 'bottom'] }, 'শেষে।'),
        q('error', 2, 'precis.length_title', { prompt: { bn: 'কোন নির্দেশটা ভুল?' }, segments: ['Keep the précis about one-third long,', 'give a short title,', 'and count the title in the word count.'], wrong: 2, fix: 'and do not count the title.' }, 'শিরোনাম গোনা হয় না।'),
        q('correct', 2, 'precis.length_title', { prompt: { en: 'Title: Trees, Trees and More Trees Everywhere We Look Today.', bn: 'শিরোনামটা ছোট আর নিয়মমতো লেখো (বন বাঁচানোর অনুচ্ছেদ)।' }, accept: ['The Need to Save Forests', 'Save Our Forests', 'Save Our Trees', 'The Need to Save Trees', 'Save Forests', 'Save Trees', 'Title: The Need to Save Forests', 'Title: Save Our Forests', 'Title: Save Our Trees', 'Title: The Need to Save Trees'] }, 'ছোট, মূল ভাব, দাঁড়ি নেই।'),
        q('build', 2, 'precis.length_title', { prompt: { bn: 'শব্দ সাজিয়ে শিরোনাম তৈরি করো।' }, words: ['The', 'Value', 'of', 'Time'], accept: ['The Value of Time'] }, 'শিরোনাম।'),
        q('translate', 2, 'precis.length_title', { prompt: { bn: 'প্রশ্নে দেওয়া শব্দসীমা মেনে চলো।' }, accept: ['Follow the word limit given in the question.', 'Keep to the word limit given in the question.', 'Follow the word limit in the question.', 'Stick to the word limit given in the question.'] }, 'word limit — এই নিয়ম।'),
        q('translate', 3, 'precis.length_title', { prompt: { bn: 'শিরোনাম পুরো অনুচ্ছেদের মূল ভাব ধরবে।' }, accept: ['The title should cover the main idea of the whole passage.', 'The title should express the main idea of the whole passage.', 'The title should reflect the main idea of the whole passage.', 'The title must cover the main idea of the whole passage.', 'The heading should cover the main idea of the whole passage.'] }, 'পুরো মূল ভাব।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Common faults', bn: 'précis-এর সাধারণ ভুল' },
      minutes: 10,
      concepts: ['precis.faults'],
      learn: 'পরীক্ষকেরা সবচেয়ে বেশি নম্বর কাটেন এই আট ভুলে: **১) হুবহু তোলা** (lifting) — মূলের বাক্য কপি; **২) নিজের মত বা নতুন তথ্য**; **৩) উদাহরণ, উদ্ধৃতি রেখে দেওয়া**; **৪) মূল ভাব বাদ** — বিশেষ করে শেষের দিকেরটা বা "but"-এর পরেরটা; **৫) ক্রম বদলানো**; **৬) প্রথম/দ্বিতীয় পুরুষ** (I, we, you); **৭) দৈর্ঘ্য ভুল**; **৮) টুকরো বাক্য বা বিন্দু-তালিকা** — précis একটা মসৃণ অনুচ্ছেদ। ভাষা: সাধারণত **মূলের কালই রাখো**, আর কথোপকথন থাকলে পরোক্ষ উক্তি (L4-02)।',
      why: 'précis-এর পদ্ধতি জানলেও ছোট ভুলে নম্বর কমে যায় — পরীক্ষকের মার্কিং স্কিমে প্রতিটা ভুলের জন্য আলাদা কাটা থাকে। ভুলগুলো চিনে রাখলে শেষ তিন মিনিটের যাচাইয়ে নিজেই ধরে ফেলা যায়।',
      concept: `**আট ভুল আর সংশোধন**

| ভুল | ✗ | ✓ |
|---|---|---|
| হুবহু তোলা | Newspapers are a cheap source of information. | Newspapers provide news at little cost. |
| নিজের মত | … and I think they are the best invention. | (বাদ) |
| উদাহরণ রাখা | … such as The Statesman and Anandabazar … | (বাদ) |
| মূল ভাব বাদ | (rumours-এর অংশ নেই) | … However, some spread rumours. |
| ক্রম বদল | rumours আগে, সুবিধা পরে | লেখকের ক্রম |
| I / we / you | We get news cheaply. | Readers get news cheaply. |
| দৈর্ঘ্য | ১৫০ → ১০০ | ১৫০ → ৫০ |
| বিন্দু-তালিকা | • cheap • educate • rumours | একটা মসৃণ অনুচ্ছেদ |

**কথোপকথন → পরোক্ষ উক্তি**
| মূল | précis |
|---|---|
| The teacher said, "Read a newspaper daily." | The teacher advised the students to read a newspaper daily. |
| "Why are you late?" asked the officer. | The officer asked why he was late. |

**শেষ তিন মিনিটের যাচাই**
| ✓ সব মূল ভাব? | ✓ লেখকের ক্রম? | ✓ নিজের ভাষা? |
| ✓ তৃতীয় পুরুষ? | ✓ দৈর্ঘ্য ±৫? | ✓ শিরোনাম + (Words: N)? |`,
      explain: `**"but / however"-এর পরের অংশ — সবচেয়ে বেশি বাদ পড়ে:**
অনেক অনুচ্ছেদ প্রথমে সুবিধা বলে, তারপর "However, …" দিয়ে আসল সতর্কবার্তা। তাড়াহুড়োয় শব্দসীমায় পৌঁছে গেলে শেষের এই অংশটা বাদ পড়ে — অথচ এটা প্রায়ই লেখকের মূল বক্তব্য (L6-01)।

**হুবহু তোলা চেনা:**
নিজের খসড়ার প্রতিটা বাক্য মূলের সঙ্গে মেলাও — টানা ছয়-সাত শব্দ এক হলে বদলাও। পরিভাষা (pollution, democracy) রাখা যায়।

**কাল — সাধারণত মূলের মতো:**
মূল লেখা বর্তমানে হলে précis বর্তমানে; ঐতিহাসিক বর্ণনা অতীতে হলে অতীতে। এক précis-এ কাল লাফাবে না।

**বিন্দু-তালিকা কেন নয়:**
précis একটা **অনুচ্ছেদ** — সংযোজক (and, but, however, therefore) দিয়ে ভাবগুলো জোড়া থাকবে।

**মনে রাখার উপায়:** "কপি নয়, মত নয়, উদাহরণ নয়, বাদ নয়, ক্রম ভাঙা নয়, আমি-তুমি নয়, লম্বা নয়, তালিকা নয়।"

**পরীক্ষার ফাঁদ:** শব্দসীমায় পৌঁছে গিয়ে "However, some papers spread rumours" অংশটা বাদ দেওয়া — বরং আগের বাক্যগুলো ছাঁটো, শেষের মূল ভাব রাখো।`,
      rules: [
        { formula: 'No copying · no opinion · no examples · no missing idea · same order · third person · right length · one paragraph', note: 'আট ভুল।' },
        { formula: 'Keep the original tense; dialogue → reported speech', note: 'ভাষার নিয়ম।' },
      ],
      examples: [
        ex('হুবহু → নিজের ভাষায়।', 'Newspapers are a cheap source of information. → Newspapers provide news at little cost.', 'lifting এড়াও।'),
        ex('আমরা → পাঠকেরা।', 'We get news cheaply. → Readers get news cheaply.', 'তৃতীয় পুরুষ।'),
        ex('শিক্ষক বললেন, "রোজ খবরের কাগজ পড়ো।"', 'The teacher advised the students to read a newspaper daily.', 'পরোক্ষ উক্তি।'),
        ex('অফিসার জিজ্ঞেস করলেন সে কেন দেরি করেছে।', 'The officer asked why he was late.', 'পরোক্ষ প্রশ্ন।'),
        ex('তবে কিছু কাগজ গুজব ছড়ায়।', 'However, some papers spread rumours.', 'শেষের মূল ভাব রাখো।'),
        ex('একটা মসৃণ অনুচ্ছেদ — বিন্দু নয়।', 'Newspapers inform and educate readers cheaply; however, some spread rumours.', 'সংযোজকে জোড়া।'),
      ],
      translate: [
        { bn: 'শিক্ষক ছাত্রদের রোজ খবরের কাগজ পড়তে উপদেশ দিলেন।', en: 'The teacher advised the students to read a newspaper daily.', literal: 'The teacher said to the students, "Read a newspaper daily."', note: 'précis-এ পরোক্ষ।' },
        { bn: 'তবে কিছু কাগজ গুজব ছড়ায়।', en: 'However, some papers spread rumours.' },
        { bn: 'পাঠকেরা কম খরচে খবর পায়।', en: 'Readers get news at little cost.' },
        { bn: 'অফিসার জিজ্ঞেস করলেন সে কেন দেরি করেছে।', en: 'The officer asked why he was late.' },
      ],
      rightWrong: [
        { wrong: '• cheap • educates • rumours', right: 'Newspapers are cheap and educative, but some spread rumours.', why: 'অনুচ্ছেদ, তালিকা নয়।' },
        { wrong: 'We get news from all over the world.', right: 'Readers get news from all over the world.', why: 'তৃতীয় পুরুষ।' },
        { wrong: 'Newspapers are useful, and in my view they are the best invention.', right: 'Newspapers are useful.', why: 'নিজের মত নয়।' },
      ],
      mistakes: [
        { title: 'শেষের "However" অংশ বাদ', body: 'শব্দ বাঁচাতে শেষের সতর্কবার্তা কেটো না — আগের বাক্য ছাঁটো।' },
        { title: 'কথোপকথন হুবহু', body: 'উদ্ধৃতি চিহ্নসহ সংলাপ précis-এ চলে না — **পরোক্ষ উক্তিতে** বদলাও।' },
      ],
      realLife: 'অফিসে "note-sheet"-এ ফাইলের সারাংশ লেখার সময়ও এই ভুলগুলোই এড়াতে হয় — নিজের মত আলাদা "remarks"-এ, সারাংশে শুধু তথ্য, ক্রম ঠিক রেখে।',
      revision: [
        'আট ভুল: কপি, মত, উদাহরণ, বাদ, ক্রম, I/we/you, দৈর্ঘ্য, তালিকা।',
        'but / however-এর পরের মূল ভাব রাখো।',
        'মূলের কাল রাখো; সংলাপ → পরোক্ষ উক্তি।',
        'শেষ তিন মিনিটে ছয়-দফা যাচাই।',
      ],
      items: [
        q('mcq', 1, 'precis.faults', { prompt: { bn: 'précis-এ কোনটা ভুল?' }, options: ['Writing in your own words', 'Copying whole sentences from the passage', 'Keeping the writer\'s order'], answer: 1, whyWrong: ['ঠিক।', null, 'ঠিক।'] }, 'হুবহু তোলা।'),
        q('mcq', 1, 'precis.faults', { prompt: { bn: 'précis কোন রূপে লিখবে?' }, options: ['As one connected paragraph', 'As bullet points', 'As a dialogue'], answer: 0, whyWrong: [null, 'তালিকা নয়।', 'সংলাপ নয়।'] }, 'একটা অনুচ্ছেদ।'),
        q('mcq', 2, 'precis.faults', { prompt: { en: 'Original: The teacher said, "Read a newspaper daily." Choose the précis form.', bn: 'পরোক্ষ উক্তি।' }, options: ['The teacher said, "Read a newspaper daily."', 'The teacher advised the students to read a newspaper daily.', 'Read a newspaper daily, said the teacher.'], answer: 1, whyWrong: ['প্রত্যক্ষ।', null, 'প্রত্যক্ষ।'] }, 'advised … to — এই নিয়ম।'),
        q('mcq', 2, 'precis.faults', { prompt: { en: 'A passage praises newspapers, then ends: "However, some papers spread rumours." A student\'s précis leaves this out. The fault is ___.', bn: 'কোন ভুল?' }, options: ['copying', 'a missing main idea', 'wrong title'], answer: 1, whyWrong: ['না।', null, 'না।'] }, 'মূল ভাব বাদ।'),
        q('mcq', 3, 'precis.faults', { prompt: { bn: 'কোন précis-বাক্য ঠিক?' }, options: ['We get news from all over the world for a few rupees, such as Anandabazar.', 'Readers get world news cheaply.', 'I feel newspapers are the best.'], answer: 1, whyWrong: ['we আর উদাহরণ।', null, 'নিজের মত।'] }, 'তৃতীয় পুরুষ, ছোট।'),
        q('mcq', 3, 'precis.faults', { prompt: { bn: 'শব্দসীমায় পৌঁছে গেছ কিন্তু শেষের একটা মূল ভাব বাকি। কী করবে?' }, options: ['Leave out the last idea', 'Trim earlier sentences and include the last idea', 'Write it as a footnote'], answer: 1, whyWrong: ['মূল ভাব বাদ যায় না।', null, 'চলে না।'] }, 'আগের অংশ ছাঁটো।'),
        q('fill', 1, 'precis.faults', { prompt: { en: 'Copying sentences from the passage is called ___.', bn: 'ভুলের নাম।' }, accept: ['lifting', 'copying'] }, 'lifting — এই নিয়ম।'),
        q('fill', 2, 'precis.faults', { prompt: { en: 'The officer asked why he ___ late. (be)', bn: 'পরোক্ষ উক্তিতে অতীত।' }, accept: ['was'] }, 'was — এই নিয়ম।'),
        q('error', 2, 'precis.faults', { prompt: TAP, segments: ['Newspapers inform readers cheaply,', 'and we should all read them,', 'but some spread rumours.'], wrong: 1, fix: 'and also educate them,' }, 'we আর নিজের উপদেশ নয়।'),
        q('error', 3, 'precis.faults', { prompt: TAP, segments: ['Forests give oxygen and prevent floods;', 'examples are the Sundarbans and Dooars;', 'yet they are being cut fast.'], wrong: 1, fix: 'they also shelter wildlife;' }, 'উদাহরণ বাদ।'),
        q('correct', 2, 'precis.faults', { prompt: { en: 'We get news from all over the world.', bn: 'précis-এর রূপে লেখো।' }, accept: ['Readers get news from all over the world.', 'People get news from all over the world.', 'News from all over the world is available.'] }, 'তৃতীয় পুরুষ।'),
        q('translate', 2, 'precis.faults', { prompt: { bn: 'তবে কিছু কাগজ গুজব ছড়ায়।' }, accept: ['However, some papers spread rumours.', 'However, some newspapers spread rumours.', 'But some papers spread rumours.', 'But some newspapers spread rumours.'] }, 'however — এই নিয়ম।'),
        q('translate', 3, 'precis.faults', { prompt: { bn: 'শিক্ষক ছাত্রদের রোজ খবরের কাগজ পড়তে উপদেশ দিলেন।' }, accept: ['The teacher advised the students to read a newspaper daily.', 'The teacher advised the students to read the newspaper every day.', 'The teacher advised the students to read a newspaper every day.', 'The teacher advised students to read a newspaper daily.'] }, 'advised … to — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Practice passages', bn: 'অনুশীলন — দুটো অনুচ্ছেদ, নমুনা précis' },
      minutes: 16,
      concepts: ['precis.practice'],
      learn: 'দুটো মৌলিক অনুচ্ছেদে পুরো পদ্ধতি দেখো। **অনুচ্ছেদ ক (১০০ শব্দ):** "Trees are among the greatest friends of human beings. They give us the oxygen we breathe and the fruit we eat. Their roots hold the soil together and prevent floods during heavy rain. They also provide shelter to countless birds and animals. In big cities like Kolkata and Delhi, trees reduce the heat of summer and absorb harmful smoke from vehicles. Yet every year, thousands of trees are cut down to build roads and houses. If this continues, we will face a future of floods, heat and polluted air. We must plant more trees and protect the ones we have." **নমুনা précis (৩৫ শব্দ) — Save Our Trees:** "Trees provide oxygen and food, prevent floods, shelter wildlife and cool and clean city air. However, large-scale felling for construction threatens a future of floods, heat and pollution, so trees must be planted and protected."',
      why: 'নিয়ম পড়া আর হাতে-কলমে করা আলাদা। একটা অনুচ্ছেদকে বাক্য ধরে ধরে ভাঙা, তারপর précis-এর প্রতিটা অংশ কোথা থেকে এল তা দেখা — এই অনুশীলন পরীক্ষার আগে সবচেয়ে কাজের। দুটো নমুনা বুঝে নিলে অচেনা অনুচ্ছেদেও একই কৌশল খাটে।',
      concept: `**অনুচ্ছেদ ক — বাক্য ধরে বিশ্লেষণ**

| বাক্য | ধরন | précis-এ |
|---|---|---|
| Trees are among the greatest friends … | মূল (topic) | (শিরোনামে আর পুরো ভাবে) |
| give oxygen … and fruit | মূল | provide oxygen and food |
| roots hold soil, prevent floods | মূল | prevent floods |
| shelter to birds and animals | মূল | shelter wildlife |
| In big cities like Kolkata and Delhi … reduce heat, absorb smoke | মূল + উদাহরণ | cool and clean city air (নাম বাদ) |
| thousands cut for roads and houses | মূল (বিপরীত) | large-scale felling for construction |
| floods, heat, polluted air | মূল (ফল) | threatens floods, heat and pollution |
| We must plant … protect | সিদ্ধান্ত | trees must be planted and protected |

**অনুচ্ছেদ খ (৮৩ শব্দ) — নিজে চেষ্টা করো, তারপর মেলাও**
"Many students believe that success depends only on intelligence. This is not entirely true. A bright student who does not work regularly often falls behind, while an average student who studies every day slowly moves ahead. Regular practice builds confidence and memory. It also teaches discipline, which is useful throughout life. Of course, intelligence helps, but it is like a seed: without the water of hard work, it cannot grow into a tree. Therefore, students should value steady effort more than natural talent."

**নমুনা précis (৩২ শব্দ) — Effort Over Talent:**
"Success does not depend on intelligence alone. Regular study builds confidence, memory and discipline, helping average students overtake idle bright ones. Talent needs hard work to grow, so steady effort matters more."`,
      explain: `**অনুচ্ছেদ খ-তে কী বাদ গেল আর কেন:**
- "Many students believe that …" — মতটা উল্লেখ না করে সরাসরি লেখকের সিদ্ধান্ত: "Success does not depend on intelligence alone." (শব্দ বাঁচল, ভাব রইল)
- "like a seed … water … tree" — **উপমা** বাদ, ভাব রইল: "Talent needs hard work to grow।"
- "This is not entirely true" — আগের বাক্যের সঙ্গে মিশে গেল।

**কী রাখা হলো:**
- শর্ত — "alone" (only) — অর্থের জন্য জরুরি।
- লেখকের ক্রম: ভুল ধারণা → প্রমাণ (bright vs average) → উপকার → উপমার ভাব → সিদ্ধান্ত।
- কাল: মূলের মতো বর্তমান।

**নিজের précis মেলানোর প্রশ্ন:**
১) সাতটা মূল ভাবের সব আছে? ২) কোনো নাম, উপমা, তালিকা রয়ে গেছে? ৩) I / we / you? ৪) ২৩–৩৩ শব্দ? ৫) শিরোনাম পুরো ভাব ধরছে?

**শিরোনামের বিকল্প:** "Effort Over Talent", "The Key to Success", "Hard Work Beats Talent" — সবই চলে; "The Seed" ✗ (উপমা থেকে)।

পরের সপ্তাহে একই দুটো অনুচ্ছেদ আবার নিজে লেখো, নমুনা না দেখে — তারপর মেলাও। দ্বিতীয়বারে শব্দ কম লাগে, আর কোথায় বাড়তি খরচ হচ্ছে তা নিজেই ধরা পড়ে।

**মনে রাখার উপায়:** "উপমা যায়, ভাব থাকে; নাম যায়, তথ্য থাকে; শর্ত কখনো যায় না।"

**পরীক্ষার ফাঁদ:** অনুচ্ছেদ খ-এর précis-এ "Success depends on intelligence." লেখা — "alone / only" বাদ দিলে লেখকের কথার উল্টো অর্থ হয়ে যায়।`,
      rules: [
        { formula: 'Mark each sentence: main / example / figure of speech → keep the idea, drop the decoration', note: 'বাক্য ধরে বিশ্লেষণ।' },
        { formula: 'Check: all ideas · no names or similes · third person · ±5 words · title covers all', note: 'মেলানোর তালিকা।' },
      ],
      examples: [
        ex('গাছ অক্সিজেন আর খাবার দেয়।', 'Trees provide oxygen and food.', 'অনুচ্ছেদ ক।'),
        ex('কলকাতা আর দিল্লির মতো শহরে … → শহরের বাতাস।', 'In big cities like Kolkata and Delhi … → city air', 'নাম বাদ।'),
        ex('নির্মাণের জন্য ব্যাপক গাছ কাটা।', 'large-scale felling for construction', 'ছাঁটা।'),
        ex('সাফল্য শুধু বুদ্ধির ওপর নির্ভর করে না।', 'Success does not depend on intelligence alone.', 'শর্ত রাখো।'),
        ex('বীজ-জল-গাছের উপমা → প্রতিভার পরিশ্রম লাগে।', 'Talent needs hard work to grow.', 'উপমা বাদ, ভাব রইল।'),
        ex('শিরোনাম: Effort Over Talent।', 'Effort Over Talent', 'শিরোনাম।'),
      ],
      translate: [
        { bn: 'সাফল্য শুধু বুদ্ধির ওপর নির্ভর করে না।', en: 'Success does not depend on intelligence alone.', literal: 'Success does not depend on intelligence.', note: 'alone বাদ দিলে অর্থ উল্টে যায়।' },
        { bn: 'প্রতিভার বেড়ে উঠতে পরিশ্রম লাগে।', en: 'Talent needs hard work to grow.' },
        { bn: 'গাছ লাগানো আর রক্ষা করা দরকার।', en: 'Trees must be planted and protected.' },
        { bn: 'নিয়মিত পড়া আত্মবিশ্বাস আর স্মৃতি বাড়ায়।', en: 'Regular study builds confidence and memory.' },
      ],
      rightWrong: [
        { wrong: 'Success depends on intelligence.', right: 'Success does not depend on intelligence alone.', why: 'শর্ত রাখো।' },
        { wrong: 'Intelligence is like a seed that needs water to become a tree.', right: 'Talent needs hard work to grow.', why: 'উপমা বাদ।' },
        { wrong: 'In Kolkata and Delhi, trees reduce heat.', right: 'Trees cool and clean city air.', why: 'নাম বাদ।' },
      ],
      mistakes: [
        { title: 'উপমা হুবহু রাখা', body: '"like a seed …" — উপমা বাদ দিয়ে তার **ভাবটা** এক বাক্যে।' },
        { title: 'শর্তের শব্দ হারানো', body: '**alone, only, not entirely** — বাদ দিলে লেখকের কথা উল্টে যায়।' },
      ],
      realLife: 'চাকরির পরীক্ষার আগের সপ্তাহে প্রতিদিন একটা সম্পাদকীয় অনুচ্ছেদ নিয়ে এই টেবিল বানাও — বাক্য, ধরন, précis-এ কী — দশ দিনে পদ্ধতিটা হাতে বসে যায়।',
      revision: [
        'বাক্য ধরে: মূল / উদাহরণ / উপমা / সিদ্ধান্ত।',
        'নাম আর উপমা বাদ, তাদের ভাব রাখো।',
        'শর্ত (alone, only, not) কখনো বাদ নয়।',
        'মেলাও: সব ভাব, তৃতীয় পুরুষ, দৈর্ঘ্য, শিরোনাম।',
      ],
      items: [
        q('mcq', 1, 'precis.practice', { prompt: { en: 'Passage A (trees, 100 words). About how long should its précis be?', bn: '÷ ৩।' }, options: ['About 10 words', 'About 33 words', 'About 90 words'], answer: 1, whyWrong: ['খুব কম।', null, 'খুব বেশি।'] }, '১০০ ÷ ৩।'),
        q('mcq', 1, 'precis.practice', { prompt: { en: 'Passage A says trees cool cities "like Kolkata and Delhi". In the précis you should ___.', bn: 'নামের তালিকা।' }, options: ['keep both city names', 'drop the names and keep the idea', 'add more city names'], answer: 1, whyWrong: ['উদাহরণ।', null, 'উল্টো।'] }, 'নাম বাদ।'),
        q('mcq', 2, 'precis.practice', { prompt: { en: 'Passage B says intelligence is "like a seed" that needs "the water of hard work". In the précis this becomes ___.', bn: 'উপমা → ভাব।' }, options: ['Intelligence is a seed.', 'Talent needs hard work to grow.', 'Students should water plants.'], answer: 1, whyWrong: ['উপমা রয়ে গেল।', null, 'আক্ষরিক — ভুল।'] }, 'উপমা বাদ, ভাব রইল।'),
        q('mcq', 2, 'precis.practice', { prompt: { en: 'Best title for Passage B (effort vs talent)?', bn: 'পুরো ভাব।' }, options: ['The Seed', 'Effort Over Talent', 'Bright Students'], answer: 1, whyWrong: ['উপমা থেকে।', null, 'একটা অংশ।'] }, 'শিরোনাম।'),
        q('mcq', 3, 'precis.practice', { prompt: { en: 'Which précis sentence keeps the meaning of Passage B?', bn: 'শর্ত দেখো।' }, options: ['Success depends on intelligence.', 'Success does not depend on intelligence alone.', 'Intelligence is useless.'], answer: 1, whyWrong: ['alone বাদ — অর্থ উল্টো।', null, 'অতিরঞ্জন।'] }, 'শর্ত রাখো।'),
        q('mcq', 3, 'precis.practice', { prompt: { en: 'Passage A ends: "We must plant more trees and protect the ones we have." The best précis form is ___.', bn: 'তৃতীয় পুরুষ।' }, options: ['We must plant more trees.', 'Trees must be planted and protected.', 'I will plant a tree tomorrow.'], answer: 1, whyWrong: ['we — মনে রাখো।', null, 'নিজের কথা।'] }, 'কর্মবাচ্য।'),
        q('fill', 1, 'precis.practice', { prompt: { en: 'Trees provide oxygen and ___, prevent floods and shelter wildlife.', bn: 'অনুচ্ছেদ ক — "fruit"-এর সাধারণ শব্দ।' }, accept: ['food'] }, 'সাধারণ শব্দ।'),
        q('fill', 2, 'precis.practice', { prompt: { en: 'Success does not depend on intelligence ___.', bn: 'শর্তের শব্দ।' }, accept: ['alone', 'only'] }, 'alone — এই নিয়ম।'),
        q('error', 2, 'precis.practice', { prompt: { bn: 'অনুচ্ছেদ ক-এর précis-এ কোন অংশ ভুল?' }, segments: ['Trees give oxygen and food,', 'prevent floods and shelter wildlife,', 'and I love the mango tree in my garden.'], wrong: 2, fix: 'and cool and clean city air.' }, 'নিজের কথা নয়।'),
        q('error', 3, 'precis.practice', { prompt: { bn: 'অনুচ্ছেদ খ-এর précis-এ কোন অংশ ভুল?' }, segments: ['Regular study builds confidence,', 'intelligence is like a seed needing water,', 'so steady effort matters more.'], wrong: 1, fix: 'talent needs hard work to grow,' }, 'উপমা বাদ।'),
        q('correct', 3, 'precis.practice', { prompt: { en: 'Success depends on intelligence.', bn: 'অনুচ্ছেদ খ অনুযায়ী ঠিক করো।' }, accept: ['Success does not depend on intelligence alone.', 'Success does not depend only on intelligence.', 'Success does not depend on intelligence only.'] }, 'শর্ত।'),
        q('translate', 2, 'precis.practice', { prompt: { bn: 'গাছ লাগানো আর রক্ষা করা দরকার।' }, accept: ['Trees must be planted and protected.', 'Trees should be planted and protected.', 'Trees need to be planted and protected.', 'It is necessary to plant and protect trees.', 'We need to plant and protect trees.', 'We must plant and protect trees.'] }, 'কর্মবাচ্য।'),
        q('translate', 3, 'precis.practice', { prompt: { bn: 'প্রতিভার বেড়ে উঠতে পরিশ্রম লাগে।' }, accept: ['Talent needs hard work to grow.', 'Talent needs hard work to develop.', 'Talent requires hard work to grow.', 'Talent requires hard work to develop.'] }, 'উপমার ভাব।'),
      ],
    }),
  ],
};
