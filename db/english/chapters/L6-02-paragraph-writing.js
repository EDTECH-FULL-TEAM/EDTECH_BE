'use strict';

/**
 * L6-02 Paragraph Writing. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the three-part paragraph — a topic sentence that states one controlling idea; supporting sentences
 * (reasons, facts, examples) that stay on that idea and flow with connectors; a concluding sentence that
 * restates without repeating; and planning and writing a 100–150 word exam paragraph (brainstorm, outline,
 * draft, check), with unity and coherence.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-02-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L6-02',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'অনুচ্ছেদের তিন অংশ: একটা মূল ভাব বলা topic sentence; সেই ভাবকে কারণ, তথ্য আর উদাহরণ দিয়ে শক্ত করা supporting sentences; আর নতুন করে বলা concluding sentence। শেষে পরীক্ষার ১০০–১৫০ শব্দের অনুচ্ছেদ পরিকল্পনা আর লেখা।',
    en: 'Topic sentence, supporting sentences, concluding sentence, and planning a 100–150 word paragraph.',
  },
  prerequisites: ['L5-11', 'L5-12'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'The topic sentence', bn: 'topic sentence — অনুচ্ছেদের প্রথম বাক্য' },
      minutes: 10,
      concepts: ['para.topic_sentence'],
      learn: '**Topic sentence** অনুচ্ছেদের প্রথম বাক্য — এটা বলে দেয় অনুচ্ছেদ **কী নিয়ে** আর সে সম্পর্কে **কী বলা হবে**। এর দুটো অংশ: **বিষয় (topic)** + **নিয়ন্ত্রক ভাব (controlling idea)**। যেমন: "**Morning walks** (বিষয়) **keep both the body and the mind healthy** (নিয়ন্ত্রক ভাব)।" ভালো topic sentence **একটাই ভাব** বলে, **খুব সাধারণ নয়** ("Walking is good."), **খুব সরুও নয়** ("I walk 2 km at 6 a.m."), আর **ঘোষণা নয়** ("I am going to write about walking.")।',
      why: 'অনুচ্ছেদের বাকি সব বাক্য topic sentence-এর ওপর দাঁড়ায় — এটা দুর্বল হলে পুরো অনুচ্ছেদ এলোমেলো হয়। পরীক্ষক প্রথম বাক্য পড়েই বোঝেন লেখক বিষয় ধরেছেন কিনা। reading comprehension-এও (L6-01) মূল ভাব খুঁজতে topic sentence চেনা দরকার।',
      concept: `**বিষয় + নিয়ন্ত্রক ভাব**

| বিষয় | নিয়ন্ত্রক ভাব | topic sentence |
|---|---|---|
| Morning walks | keep body and mind healthy | Morning walks keep both the body and the mind healthy. |
| Mobile phones | have changed how students learn | Mobile phones have changed the way students learn. |
| Durga Puja | is more than a religious festival | Durga Puja is much more than a religious festival in Bengal. |

**ভালো বনাম দুর্বল**

| ✗ দুর্বল | কেন | ✓ ভালো |
|---|---|---|
| Walking is good. | খুব সাধারণ | Morning walks keep both the body and the mind healthy. |
| I walk 2 km at 6 a.m. | খুব সরু — একটা তথ্য | Walking every morning has made me fitter and calmer. |
| I am going to write about walking. | ঘোষণা | Walking is the simplest form of exercise for all ages. |
| Walking is healthy, and cricket is popular. | দুটো ভাব | Walking is the cheapest way to stay healthy. |

**শুরু করার কয়েকটা ধাঁচ (L5-12)**
| … plays an important role in … | … has both advantages and disadvantages. | There are several reasons why … |`,
      explain: `**পরীক্ষা: এই বাক্যের পরে কী আসবে?**
topic sentence পড়ে পাঠক যেন আন্দাজ করতে পারে পরের বাক্যগুলো কী হবে।
- "Morning walks keep **both the body and the mind** healthy." → পাঠক আশা করে: শরীরের উপকার, তারপর মনের উপকার।

**নিয়ন্ত্রক ভাবকে কাজের শব্দ দাও:**
- "Trees are **important**." — দুর্বল (কীভাবে?)
- "Trees **protect us from heat, flood and pollution**." — ভালো (তিনটে দিক দেখিয়ে দিল)

**প্রশ্ন থেকে topic sentence:**
প্রশ্ন: "Write a paragraph on **the importance of libraries**."
- ✓ Libraries play an important role in spreading knowledge in a community.
- ✗ Library is a building. (বিষয়ের গুরুত্বের কথা নেই)

**একটা অনুচ্ছেদ — একটা topic sentence:**
দুটো ভাব (walking আর cricket) এলে দুটো আলাদা অনুচ্ছেদ লাগে।

প্রথম খসড়ায় topic sentence লিখে নিচে তিনটে বিন্দু লেখো যেগুলো এটাকে প্রমাণ করবে। তিনটে বিন্দু খুঁজে না পেলে topic sentence হয় খুব সরু, আর দশটা পেলে খুব সাধারণ — তখন বাক্যটা বদলাও।

**মনে রাখার উপায়:** "topic sentence = বিষয় + কী বলবে; একটা ভাব, না খুব বড়, না খুব ছোট।"

**পরীক্ষার ফাঁদ:** "In this paragraph I will write about my school." → **My school is the place where I learnt the value of discipline and friendship.**`,
      rules: [
        { formula: 'Topic sentence = topic + controlling idea', note: 'বিষয় আর কী বলা হবে।' },
        { formula: 'One idea · not too general · not too narrow · no announcement', note: 'ভালো topic sentence-এর শর্ত।' },
      ],
      examples: [
        ex('সকালের হাঁটা শরীর আর মন দুটোই সুস্থ রাখে।', 'Morning walks keep both the body and the mind healthy.', 'বিষয় + ভাব।'),
        ex('গাছ আমাদের গরম, বন্যা আর দূষণ থেকে বাঁচায়।', 'Trees protect us from heat, floods and pollution.', 'তিনটে দিক।'),
        ex('মোবাইল ফোন ছাত্রদের শেখার ধরন বদলে দিয়েছে।', 'Mobile phones have changed the way students learn.', 'ভালো শুরু।'),
        ex('বাংলায় দুর্গাপুজো শুধু ধর্মীয় উৎসব নয়।', 'Durga Puja is much more than a religious festival in Bengal.', 'নিয়ন্ত্রক ভাব।'),
        ex('গ্রন্থাগার জ্ঞান ছড়াতে গুরুত্বপূর্ণ ভূমিকা নেয়।', 'Libraries play an important role in spreading knowledge.', 'প্রশ্ন থেকে।'),
        ex('শরীরচর্চার সবচেয়ে সহজ রূপ হাঁটা।', 'Walking is the simplest form of exercise.', 'ঘোষণা নয়।'),
      ],
      translate: [
        { bn: 'সকালের হাঁটা শরীর আর মন দুটোই সুস্থ রাখে।', en: 'Morning walks keep both the body and the mind healthy.' },
        { bn: 'গাছ আমাদের গরম, বন্যা আর দূষণ থেকে বাঁচায়।', en: 'Trees protect us from heat, floods and pollution.', literal: 'Trees save us from hot, flood and pollution.', note: 'protect from + বিশেষ্য।' },
        { bn: 'মোবাইল ফোন ছাত্রদের শেখার ধরন বদলে দিয়েছে।', en: 'Mobile phones have changed the way students learn.' },
        { bn: 'শরীরচর্চার সবচেয়ে সহজ রূপ হাঁটা।', en: 'Walking is the simplest form of exercise.' },
      ],
      rightWrong: [
        { wrong: 'I am going to write about my village.', right: 'My village is a quiet place full of green fields and friendly people.', why: 'ঘোষণা নয়।' },
        { wrong: 'Trees are good.', right: 'Trees protect us from heat, floods and pollution.', why: 'খুব সাধারণ।' },
        { wrong: 'Walking is healthy, and cricket is a popular game.', right: 'Walking is the cheapest way to stay healthy.', why: 'একটা ভাব।' },
      ],
      mistakes: [
        { title: 'topic sentence-এ তথ্য', body: '"I walk 2 km every day." — এটা **supporting** তথ্য; topic sentence আরও বড় ভাব বলে।' },
        { title: 'দুটো ভাব এক বাক্যে', body: 'এক অনুচ্ছেদে **একটা** নিয়ন্ত্রক ভাব — বাকিটা আলাদা অনুচ্ছেদে।' },
      ],
      realLife: 'অফিসের ইমেলেও প্রথম বাক্য topic sentence: **"I am writing to report three problems with the new billing software."** — পড়েই বোঝা যায় পরে তিনটে সমস্যা আসছে।',
      revision: [
        'topic sentence = বিষয় + নিয়ন্ত্রক ভাব।',
        'একটা ভাব; খুব সাধারণ বা খুব সরু নয়।',
        '"I am going to write about…" — ঘোষণা নয়।',
        'পড়েই যেন বোঝা যায় পরে কী আসবে।',
      ],
      items: [
        q('mcq', 1, 'para.topic_sentence', { prompt: { bn: '"Importance of trees" অনুচ্ছেদের সবচেয়ে ভালো topic sentence কোনটা?' }, options: ['I am going to write about trees.', 'Trees protect us from heat, floods and pollution.', 'There is a tree near my house.'], answer: 1, whyWrong: ['ঘোষণা।', null, 'খুব সরু — একটা তথ্য।'] }, 'বিষয় + ভাব।'),
        q('mcq', 1, 'para.topic_sentence', { prompt: { bn: 'topic sentence সাধারণত অনুচ্ছেদের কোথায় থাকে?' }, options: ['At the beginning', 'In the middle', 'After the conclusion'], answer: 0, whyWrong: [null, 'সাধারণত নয়।', 'অর্থহীন।'] }, 'প্রথম বাক্য।'),
        q('mcq', 2, 'para.topic_sentence', { prompt: { bn: 'কোন topic sentence খুব সাধারণ?' }, options: ['Walking is good.', 'Morning walks keep both the body and the mind healthy.', 'Walking is the cheapest way to stay fit.'], answer: 0, whyWrong: [null, 'ভালো।', 'ভালো।'] }, 'খুব সাধারণ।'),
        q('mcq', 2, 'para.topic_sentence', { prompt: { bn: 'কোন topic sentence খুব সরু (শুধু একটা তথ্য)?' }, options: ['Libraries help a community grow.', 'Our library has 5,000 books.', 'Reading builds good habits in children.'], answer: 1, whyWrong: ['ভালো।', null, 'ভালো।'] }, 'একটা তথ্য — supporting।'),
        q('mcq', 3, 'para.topic_sentence', { prompt: { en: 'Topic sentence: "Mobile phones have both advantages and disadvantages for students." What should the paragraph discuss?', bn: 'নিয়ন্ত্রক ভাব দেখো।' }, options: ['Only the advantages', 'Both the good and the bad sides', 'The history of the telephone'], answer: 1, whyWrong: ['অর্ধেক।', null, 'বিষয়ের বাইরে।'] }, 'নিয়ন্ত্রক ভাব মানো।'),
        q('mcq', 3, 'para.topic_sentence', { prompt: { bn: 'কোন বাক্যে দুটো আলাদা ভাব আছে?' }, options: ['Walking is healthy, and cricket is a popular game.', 'Walking keeps the heart and lungs strong.', 'Walking needs no equipment or money.'], answer: 0, whyWrong: [null, 'একটা ভাব।', 'একটা ভাব।'] }, 'একটা ভাব।'),
        q('fill', 1, 'para.topic_sentence', { prompt: { en: 'The first sentence that states the main idea of a paragraph is the ___ sentence.', bn: 'নাম লেখো।' }, accept: ['topic'] }, 'topic sentence — এই নিয়ম।'),
        q('fill', 2, 'para.topic_sentence', { prompt: { en: 'Libraries play an important ___ in spreading knowledge.', bn: 'বাঁধা বাক্যাংশ।' }, accept: ['role', 'part'] }, 'play a role — এই নিয়ম।'),
        q('error', 2, 'para.topic_sentence', { prompt: { bn: 'কোন অংশ topic sentence হিসেবে চলে না?' }, segments: ['Trees protect us from heat.', 'Books are our best friends.', 'In this paragraph I will write about rivers.'], wrong: 2, fix: 'Rivers are the lifelines of Bengal.' }, 'ঘোষণা নয়।'),
        q('correct', 2, 'para.topic_sentence', { prompt: { en: 'I am going to write about my school.', bn: 'ঘোষণা বাদ দিয়ে একটা topic sentence লেখো।' }, accept: ['My school taught me discipline and friendship.', 'My school is the place where I learnt discipline.', 'My school is a place of learning and friendship.', 'My school is the best place in my town.'] }, 'বিষয় + ভাব।'),
        q('build', 2, 'para.topic_sentence', { prompt: { bn: 'শব্দগুলো সাজিয়ে topic sentence তৈরি করো।' }, words: ['Morning', 'walks', 'keep', 'the', 'body', 'and', 'mind', 'healthy'], accept: ['Morning walks keep the body and mind healthy.'] }, 'বিষয় + ভাব।'),
        q('translate', 2, 'para.topic_sentence', { prompt: { bn: 'শরীরচর্চার সবচেয়ে সহজ রূপ হাঁটা।' }, accept: ['Walking is the simplest form of exercise.', 'Walking is the easiest form of exercise.', 'The simplest form of exercise is walking.', 'The easiest form of exercise is walking.'] }, 'superlative — এই নিয়ম।'),
        q('translate', 3, 'para.topic_sentence', { prompt: { bn: 'গাছ আমাদের গরম, বন্যা আর দূষণ থেকে বাঁচায়।' }, accept: ['Trees protect us from heat, floods and pollution.', 'Trees save us from heat, floods and pollution.', 'Trees protect us from heat, flood and pollution.', 'Trees shield us from heat, floods and pollution.'] }, 'protect from — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Supporting sentences', bn: 'supporting sentences — যুক্তি, তথ্য, উদাহরণ' },
      minutes: 12,
      concepts: ['para.support'],
      learn: 'topic sentence-এর পরের ৪–৬টা বাক্য তাকে **প্রমাণ করে**: **কারণ** (because …), **তথ্য** (Studies show …), **উদাহরণ** (For example, …), **ব্যাখ্যা** (This means …)। দুটো শর্ত: **ঐক্য (unity)** — প্রতিটা বাক্য topic sentence-এর ভাবের সঙ্গে যুক্ত, বাইরের কথা নয়; **সংগতি (coherence)** — বাক্যগুলো ঠিক ক্রমে, সংযোজক দিয়ে জোড়া (Firstly, Moreover, However, As a result — L5-11)।',
      why: 'বেশিরভাগ ছাত্রের অনুচ্ছেদে নম্বর কাটে দুই কারণে — বিষয়ের বাইরের বাক্য ঢুকে পড়ে ("Trees are green. My uncle has a garden.") আর বাক্যগুলো এলোমেলো থাকে। পরীক্ষায় "Which sentence does not belong?" আর "Arrange the sentences" প্রশ্নও এই দুই দক্ষতাই মাপে।',
      concept: `**supporting sentence-এর চার কাজ**

| কাজ | সংকেত | উদাহরণ (topic: Morning walks keep body and mind healthy) |
|---|---|---|
| কারণ | because, since | Walking makes the heart stronger because it improves blood flow. |
| তথ্য | Studies show, According to | Studies show that a 30-minute walk lowers stress. |
| উদাহরণ | For example, such as | For example, my grandfather walks daily and rarely falls ill. |
| ব্যাখ্যা | This means, In other words | In other words, a simple habit can save doctor's bills. |

**ঐক্য — বাইরের বাক্য বাদ**
| বাক্য | ঐক্য? |
|---|---|
| Walking strengthens the heart. | ✓ |
| Fresh morning air refreshes the mind. | ✓ |
| My neighbour has a red bicycle. | ✗ বিষয়ের বাইরে |

**সংগতি — ক্রম আর সংযোজক**
| ক্রমের ধরন | সংযোজক |
|---|---|
| গুরুত্ব অনুযায়ী | Firstly, Secondly, Most importantly |
| সময় অনুযায়ী | First, Then, After that, Finally |
| তুলনা | On the one hand, On the other hand |
| কারণ-ফল | Because, As a result, Therefore |`,
      explain: `**ঐক্য পরীক্ষা — প্রতিটা বাক্য topic sentence-এর পাশে রাখো:**
topic: "Morning walks keep both the body and the mind healthy."
- "My neighbour has a red bicycle." — শরীর বা মনের স্বাস্থ্যের সঙ্গে যোগ? **না** → বাদ।

**সাধারণ থেকে নির্দিষ্ট:**
একটা দাবি → তার প্রমাণ / উদাহরণ → আরেকটা দাবি → তার প্রমাণ।
- দাবি: Walking strengthens the heart.
- প্রমাণ: Doctors advise heart patients to walk daily.

**সর্বনাম দিয়েও বাক্য জোড়া হয়:**
"Walking needs no money. **It** also needs no special equipment. **This** makes **it** ideal for everyone." — it, this আগের কথাকে ধরে রাখে।

**একই শব্দ বারবার নয়:**
walking, walking, walking → walking, **this habit, a morning walk, it।**

**কতগুলো বাক্য:**
১০০–১৫০ শব্দের অনুচ্ছেদে ৪–৫টা supporting sentence — দুটো-তিনটে বিন্দু, প্রতিটার সঙ্গে একটা উদাহরণ বা ব্যাখ্যা।

**মনে রাখার উপায়:** "প্রতিটা বাক্য topic-এর দিকে তাকিয়ে; সংযোজকে সেতু।"

**পরীক্ষার ফাঁদ:** "Arrange the sentences" প্রশ্নে সর্বনাম (It, This, They) দিয়ে শুরু হওয়া বাক্যকে প্রথমে বসানো — সর্বনাম আগের কোনো বাক্যকে বোঝায়, তাই সেটা প্রথম হতে পারে না।`,
      rules: [
        { formula: 'Support = reason + fact + example + explanation', note: 'topic sentence প্রমাণ করো।' },
        { formula: 'Unity (every sentence on the topic) + coherence (order + connectors + pronouns)', note: 'দুই শর্ত।' },
      ],
      examples: [
        ex('হাঁটা হৃদ্‌যন্ত্রকে শক্ত করে।', 'Walking makes the heart stronger.', 'দাবি।'),
        ex('গবেষণায় দেখা গেছে ৩০ মিনিট হাঁটায় চাপ কমে।', 'Studies show that a 30-minute walk lowers stress.', 'তথ্য।'),
        ex('যেমন, আমার দাদু রোজ হাঁটেন আর কমই অসুস্থ হন।', 'For example, my grandfather walks daily and rarely falls ill.', 'উদাহরণ।'),
        ex('হাঁটতে টাকা লাগে না। এতে কোনো যন্ত্রও লাগে না।', 'Walking needs no money. It also needs no special equipment.', 'সর্বনামে জোড়া।'),
        ex('এর ফলে এটা সবার পক্ষে সহজ।', 'As a result, it is easy for everyone.', 'কারণ-ফল।'),
        ex('অন্যভাবে বললে, ছোট অভ্যাস চিকিৎসার বড় খরচ বাঁচায়।', 'In other words, a small habit can save big medical bills.', 'ব্যাখ্যা।'),
      ],
      translate: [
        { bn: 'হাঁটা হৃদ্‌যন্ত্রকে শক্ত করে।', en: 'Walking makes the heart stronger.', literal: 'Walking makes strong the heart.', note: 'make + বস্তু + বিশেষণ।' },
        { bn: 'যেমন, আমার দাদু রোজ হাঁটেন আর কমই অসুস্থ হন।', en: 'For example, my grandfather walks daily and rarely falls ill.' },
        { bn: 'হাঁটতে টাকা লাগে না।', en: 'Walking needs no money.' },
        { bn: 'এর ফলে এটা সবার পক্ষে সহজ।', en: 'As a result, it is easy for everyone.' },
      ],
      rightWrong: [
        { wrong: 'Walking keeps us fit. My neighbour has a red bicycle.', right: 'Walking keeps us fit. It also clears the mind.', why: 'ঐক্য।' },
        { wrong: 'It also needs no equipment. Walking needs no money.', right: 'Walking needs no money. It also needs no equipment.', why: 'সর্বনাম পরে।' },
        { wrong: 'Walking is good. Walking is cheap. Walking is easy.', right: 'Walking is good for health. It is also cheap, and anyone can do it.', why: 'একই শব্দ বারবার নয়।' },
      ],
      mistakes: [
        { title: 'বিষয়ের বাইরের বাক্য', body: 'প্রতিটা বাক্যকে topic sentence-এর পাশে রেখে দেখো — যোগ না থাকলে বাদ।' },
        { title: 'সর্বনাম দিয়ে অনুচ্ছেদ শুরু', body: '**It / This / They** আগের কথা বোঝায় — অনুচ্ছেদের প্রথম বাক্য হতে পারে না।' },
      ],
      realLife: 'চাকরির ইন্টারভিউয়ে "Why should we hire you?" — উত্তরও অনুচ্ছেদের মতো: **"I am a quick learner. For example, I learnt Tally in two weeks. Moreover, I work well in teams. In my last job, I led a group of four."**',
      revision: [
        'supporting = কারণ, তথ্য, উদাহরণ, ব্যাখ্যা।',
        'ঐক্য: প্রতিটা বাক্য topic-এর সঙ্গে যুক্ত।',
        'সংগতি: ক্রম + সংযোজক + সর্বনাম।',
        'সর্বনাম দিয়ে শুরু হওয়া বাক্য প্রথমে নয়।',
      ],
      items: [
        q('mcq', 1, 'para.support', { prompt: { en: 'Topic: "Morning walks keep both the body and the mind healthy." Which sentence does NOT belong?', bn: 'ঐক্য দেখো।' }, options: ['Walking makes the heart stronger.', 'Fresh morning air refreshes the mind.', 'My neighbour has a red bicycle.'], answer: 2, whyWrong: ['যুক্ত।', 'যুক্ত।', null] }, 'বিষয়ের বাইরে।'),
        q('mcq', 1, 'para.support', { prompt: { en: '"___, my grandfather walks daily and rarely falls ill."', bn: 'উদাহরণ দেওয়ার সংযোজক।' }, options: ['For example', 'However', 'In conclusion'], answer: 0, whyWrong: [null, 'বৈপরীত্য।', 'শেষে।'] }, 'for example — এই নিয়ম।'),
        q('mcq', 2, 'para.support', { prompt: { bn: 'অনুচ্ছেদের প্রথম বাক্য হতে পারে না কোনটা?' }, options: ['Libraries are important for a town.', 'It also has a children\'s corner.', 'Reading is a useful habit.'], answer: 1, whyWrong: ['হতে পারে।', null, 'হতে পারে।'] }, 'It — আগের কথা লাগে।'),
        q('mcq', 2, 'para.support', { prompt: { en: 'Topic: "Plastic bags harm the environment." Which is the best supporting sentence?', bn: 'প্রমাণ দেয় এমন বাক্য।' }, options: ['Plastic bags are cheap.', 'They block drains and cause flooding in cities.', 'I bought a bag yesterday.'], answer: 1, whyWrong: ['ক্ষতির কথা নয়।', null, 'অপ্রাসঙ্গিক।'] }, 'প্রমাণ।'),
        q('mcq', 3, 'para.support', { prompt: { bn: 'কোন জোড়ায় বাক্যগুলো ঠিক ক্রমে আছে?' }, options: ['It also needs no equipment. Walking needs no money.', 'Walking needs no money. It also needs no equipment.', 'Also it needs. Walking money no.'], answer: 1, whyWrong: ['সর্বনাম আগে।', null, 'অর্থহীন।'] }, 'সর্বনাম পরে।'),
        q('mcq', 3, 'para.support', { prompt: { en: 'Topic: "Online classes have both benefits and problems." Which connector best introduces the problems?', bn: 'বৈপরীত্য।' }, options: ['Moreover', 'On the other hand', 'For example'], answer: 1, whyWrong: ['একই দিক।', null, 'উদাহরণ।'] }, 'on the other hand — এই নিয়ম।'),
        q('fill', 1, 'para.support', { prompt: { en: 'When every sentence stays on the topic, the paragraph has ___.', bn: 'ঐক্যের ইংরেজি।' }, accept: ['unity'] }, 'unity — এই নিয়ম।'),
        q('fill', 2, 'para.support', { prompt: { en: 'When sentences are in a logical order and well linked, the paragraph has ___.', bn: 'সংগতির ইংরেজি।' }, accept: ['coherence'] }, 'coherence — এই নিয়ম।'),
        q('error', 2, 'para.support', { prompt: { bn: 'অনুচ্ছেদ "Benefits of reading"-এ কোন বাক্য বাইরের?' }, segments: ['Reading improves vocabulary.', 'It also builds concentration.', 'Football is played with eleven players.'], wrong: 2, fix: 'It also teaches us about other cultures.' }, 'ঐক্য।'),
        q('error', 3, 'para.support', { prompt: { bn: 'অনুচ্ছেদ "Why we should save water"-এ কোন বাক্য বাইরের?' }, segments: ['Fresh water is limited.', 'Many villages face shortages in summer.', 'The sea looks blue because of sunlight.'], wrong: 2, fix: 'Wasting it today means suffering tomorrow.' }, 'ঐক্য।'),
        q('order', 2, 'para.support', { prompt: { bn: 'বাক্যগুলো ঠিক ক্রমে সাজাও।' }, answer: ['Walking is the cheapest exercise.', 'It needs no money or equipment.', 'For example, you only need a pair of shoes.', 'Therefore, anyone can start walking today.'] }, 'topic → support → উদাহরণ → ফল।'),
        q('translate', 2, 'para.support', { prompt: { bn: 'হাঁটা হৃদ্‌যন্ত্রকে শক্ত করে।' }, accept: ['Walking makes the heart stronger.', 'Walking strengthens the heart.', 'Walking makes the heart strong.'] }, 'make + বস্তু + বিশেষণ।'),
        q('translate', 3, 'para.support', { prompt: { bn: 'যেমন, আমার দাদু রোজ হাঁটেন আর কমই অসুস্থ হন।' }, accept: ['For example, my grandfather walks daily and rarely falls ill.', 'For example, my grandfather walks every day and rarely falls ill.', 'For instance, my grandfather walks daily and rarely falls ill.', 'For instance, my grandfather walks every day and rarely falls ill.', 'For example, my grandfather walks every day and seldom falls ill.'] }, 'উদাহরণ।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'The concluding sentence', bn: 'concluding sentence — শেষ বাক্য' },
      minutes: 8,
      concepts: ['para.conclusion'],
      learn: '**Concluding sentence** অনুচ্ছেদের শেষ বাক্য — topic sentence-এর ভাব **অন্য শব্দে আবার বলে**, বা একটা **শেষ ভাবনা / আহ্বান** দেয়। শুরু করা যায় **Thus, Therefore, In short, Clearly, So** দিয়ে (ছোট অনুচ্ছেদে "In conclusion" একটু ভারী — ওটা রচনার শেষ অনুচ্ছেদে বেশি মানায়)। তিনটে কাজ করবে না: **topic sentence হুবহু আবার লেখা**, **নতুন বিষয় আনা**, আর **"Thank you / That\'s all" লেখা।**',
      why: 'শেষ বাক্য ছাড়া অনুচ্ছেদ মাঝপথে থেমে যাওয়া মনে হয়। ভালো শেষ বাক্য পাঠকের মনে মূল কথাটা গেঁথে দেয় — পরীক্ষকের কাছে অনুচ্ছেদ "সম্পূর্ণ" দেখায়। হুবহু topic sentence আবার লিখলে বা নতুন কথা আনলে উল্টে নম্বর কাটে।',
      concept: `**তিন রকম ভালো শেষ**

| ধরন | উদাহরণ (topic: Morning walks keep body and mind healthy) |
|---|---|
| অন্য শব্দে আবার বলা | Thus, a short walk every morning is the key to a healthy life. |
| আহ্বান | So, let us make a morning walk part of our daily routine. |
| শেষ ভাবনা | Clearly, the best medicine is sometimes free. |

**যা করবে না**

| ✗ | কেন |
|---|---|
| Morning walks keep both the body and the mind healthy. | topic sentence হুবহু |
| Swimming is also a good exercise. | নতুন বিষয় |
| That's all. / Thank you. | অনুচ্ছেদের ভাষা নয় |
| In conclusion, to sum up, … | দুটো সংযোজক একসঙ্গে |

**শুরুর শব্দ**
| Thus, | Therefore, | In short, | Clearly, | So, | Hence, |`,
      explain: `**হুবহু নয়, ঘুরিয়ে বলো:**
- topic: "Morning walks keep **both the body and the mind healthy**."
- ✗ শেষ: "Morning walks keep both the body and the mind healthy."
- ✓ শেষ: "Thus, **a short walk** every morning is **the key to a healthy life**."
→ একই ভাব, অন্য শব্দ (L6-01-এর "own words" কৌশল)।

**নতুন বিষয় — পরের অনুচ্ছেদে:**
শেষ বাক্যে "Swimming is also good" লিখলে পাঠক ভাবে আরও কিছু আসছে, অথচ অনুচ্ছেদ শেষ।

**আহ্বানে let us:**
- ✓ **Let us** plant more trees.
- ✗ Let us **to plant** more trees. (let-এর পরে to নয়)

**Thus / Therefore-এর পরে কমা:**
- ✓ **Thus,** a short walk … · **Therefore,** we must …

শেষ বাক্য লেখার আগে topic sentence-টা আরেকবার পড়ো, তারপর খাতা থেকে চোখ সরিয়ে ভাবো — "এক কথায় আমি কী প্রমাণ করলাম?" সেই উত্তরটাই নতুন শব্দে শেষ বাক্য।

**মনে রাখার উপায়:** "শেষ বাক্য = topic-এর প্রতিধ্বনি, নতুন শব্দে; নতুন কথা নয়।"

**পরীক্ষার ফাঁদ:** শেষে "Let us to save water." → **Let us save water.**`,
      rules: [
        { formula: 'Concluding sentence = restate the topic in new words / appeal / final thought', note: 'তিন রকম শেষ।' },
        { formula: 'No copy of the topic sentence · no new topic · no "Thank you"', note: 'যা করবে না।' },
      ],
      examples: [
        ex('তাই রোজ সকালের ছোট হাঁটাই সুস্থ জীবনের চাবিকাঠি।', 'Thus, a short walk every morning is the key to a healthy life.', 'ঘুরিয়ে বলা।'),
        ex('তাই এসো, সকালের হাঁটাকে রোজের অভ্যাস করি।', 'So, let us make a morning walk part of our daily routine.', 'আহ্বান।'),
        ex('স্পষ্টতই, সবচেয়ে ভালো ওষুধ কখনো কখনো বিনামূল্যে।', 'Clearly, the best medicine is sometimes free.', 'শেষ ভাবনা।'),
        ex('সংক্ষেপে, গ্রন্থাগার একটা শহরের মন।', 'In short, a library is the mind of a town.', 'in short — মনে রাখো।'),
        ex('অতএব, আমাদের প্রতিটা ফোঁটা জল বাঁচাতে হবে।', 'Therefore, we must save every drop of water.', 'therefore — মনে রাখো।'),
        ex('এসো, আমরা আরও গাছ লাগাই।', 'Let us plant more trees.', 'let us + V1 — মনে রাখো।'),
      ],
      translate: [
        { bn: 'এসো, আমরা আরও গাছ লাগাই।', en: 'Let us plant more trees.', literal: 'Let us to plant more trees.', note: 'let-এর পরে to নয়।' },
        { bn: 'অতএব, আমাদের প্রতিটা ফোঁটা জল বাঁচাতে হবে।', en: 'Therefore, we must save every drop of water.' },
        { bn: 'সংক্ষেপে, গ্রন্থাগার একটা শহরের মন।', en: 'In short, a library is the mind of a town.' },
        { bn: 'তাই রোজ সকালের ছোট হাঁটাই সুস্থ জীবনের চাবিকাঠি।', en: 'Thus, a short walk every morning is the key to a healthy life.' },
      ],
      rightWrong: [
        { wrong: 'Let us to save water.', right: 'Let us save water.', why: 'let-এর পরে to নয়।' },
        { wrong: 'That\'s all about trees.', right: 'Thus, trees are our best friends and must be protected.', why: 'ঠিক শেষ বাক্য।' },
        { wrong: 'Swimming is also a very good exercise.', right: 'So, let us make walking part of our daily routine.', why: 'নতুন বিষয় নয়।' },
      ],
      mistakes: [
        { title: 'topic sentence হুবহু', body: 'একই ভাব, **নতুন শব্দে** — synonym আর গঠন বদলাও।' },
        { title: 'শেষ বাক্যে নতুন তথ্য', body: 'নতুন কারণ বা বিষয় মাঝের বাক্যে; শেষে শুধু **সারাংশ / আহ্বান।**' },
      ],
      realLife: 'দোকানের নোটিস বোর্ডেও শেষ লাইন আহ্বান: **"… So, bring your own bag and help keep our town plastic-free."**',
      revision: [
        'শেষ বাক্য: ঘুরিয়ে বলা / আহ্বান / শেষ ভাবনা।',
        'Thus, Therefore, In short, Clearly, So — পরে কমা।',
        'topic sentence হুবহু নয়; নতুন বিষয় নয়; Thank you নয়।',
        'Let us + V1 (to নয়)।',
      ],
      items: [
        q('mcq', 1, 'para.conclusion', { prompt: { en: 'Topic: "Morning walks keep both the body and the mind healthy." Choose the best concluding sentence.', bn: 'ঘুরিয়ে বলা বাক্য।' }, options: ['Morning walks keep both the body and the mind healthy.', 'Thus, a short walk every morning is the key to a healthy life.', 'Swimming is also a good exercise.'], answer: 1, whyWrong: ['হুবহু।', null, 'নতুন বিষয়।'] }, 'নতুন শব্দে।'),
        q('mcq', 1, 'para.conclusion', { prompt: { bn: 'অনুচ্ছেদের শেষে কোনটা লিখবে না?' }, options: ['That\'s all.', 'Thus, trees must be protected.', 'So, let us plant more trees.'], answer: 0, whyWrong: [null, 'ঠিক।', 'ঠিক।'] }, 'That\'s all নয়।'),
        q('mcq', 2, 'para.conclusion', { prompt: { en: 'So, let us ___ every drop of water.', bn: 'let us-এর পরে।' }, options: ['to save', 'save', 'saving'], answer: 1, whyWrong: ['to নয়।', null, 'ভুল রূপ।'] }, 'let us + V1 — এই নিয়ম।'),
        q('mcq', 2, 'para.conclusion', { prompt: { bn: 'concluding sentence শুরু করতে কোনটা মানায়?' }, options: ['Firstly,', 'Thus,', 'For example,'], answer: 1, whyWrong: ['শুরুর ধাপ।', null, 'উদাহরণ।'] }, 'Thus — এই নিয়ম।'),
        q('mcq', 3, 'para.conclusion', { prompt: { en: 'Topic: "Libraries help a town grow." Which concluding sentence brings in a NEW topic?', bn: 'নতুন বিষয় খোঁজো।' }, options: ['In short, a library is the mind of a town.', 'Hospitals are also important for a town.', 'Clearly, every town needs a good library.'], answer: 1, whyWrong: ['ঠিক।', null, 'ঠিক।'] }, 'নতুন বিষয় — ভুল।'),
        q('mcq', 3, 'para.conclusion', { prompt: { bn: 'কোনটায় দুটো সংযোজক অযথা একসঙ্গে?' }, options: ['Therefore, we must act now.', 'In conclusion, to sum up, we must act now.', 'So, we must act now.'], answer: 1, whyWrong: ['ঠিক।', null, 'ঠিক।'] }, 'একটাই সংযোজক।'),
        q('fill', 1, 'para.conclusion', { prompt: { en: '___ us plant more trees in our locality.', bn: 'আহ্বান।' }, accept: ['Let'] }, 'Let us — এই নিয়ম।'),
        q('fill', 2, 'para.conclusion', { prompt: { en: 'In ___, a library is the mind of a town.', bn: '"সংক্ষেপে"' }, accept: ['short', 'brief'] }, 'in short — এই নিয়ম।'),
        q('error', 2, 'para.conclusion', { prompt: TAP, segments: ['So, let us', 'to keep our school', 'clean and green.'], wrong: 1, fix: 'keep our school' }, 'let us + V1 — এই নিয়ম।'),
        q('error', 3, 'para.conclusion', { prompt: { bn: '"Save water" অনুচ্ছেদের শেষ অংশে কোনটা মানায় না?' }, segments: ['Thus, water is precious,', 'and we must not waste it.', 'Thank you for reading.'], wrong: 2, fix: 'Let us save every drop.' }, 'Thank you নয়।'),
        q('correct', 2, 'para.conclusion', { prompt: { en: 'Let us to make walking a habit.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Let us make walking a habit.'] }, 'let us + V1 — এই নিয়ম।'),
        q('translate', 2, 'para.conclusion', { prompt: { bn: 'অতএব, আমাদের প্রতিটা ফোঁটা জল বাঁচাতে হবে।' }, accept: ['Therefore, we must save every drop of water.', 'Therefore, we have to save every drop of water.', 'So, we must save every drop of water.', 'Thus, we must save every drop of water.'] }, 'therefore — এই নিয়ম।'),
        q('translate', 3, 'para.conclusion', { prompt: { bn: 'তাই এসো, সকালের হাঁটাকে রোজের অভ্যাস করি।' }, accept: ['So, let us make a morning walk part of our daily routine.', 'So, let us make morning walks a daily habit.', 'So, let us make a morning walk a daily habit.', 'Therefore, let us make morning walks a daily habit.'] }, 'let us — আহ্বান।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Writing a 100–150 word paragraph', bn: '১০০–১৫০ শব্দের অনুচ্ছেদ — পরিকল্পনা থেকে শেষ' },
      minutes: 14,
      concepts: ['para.plan_write'],
      learn: 'পরীক্ষায় ১০০–১৫০ শব্দের অনুচ্ছেদ লেখার চার ধাপ (মোট ১৫ মিনিট): **১) ভাবো (২ মিনিট)** — বিষয় নিয়ে ৫–৬টা শব্দ বা বিন্দু লেখো। **২) সাজাও (২ মিনিট)** — সেরা ৩টা বিন্দু বেছে ক্রম ঠিক করো, topic sentence লেখো। **৩) লেখো (৮ মিনিট)** — topic sentence + ৩ বিন্দু (প্রতিটায় একটা উদাহরণ বা ব্যাখ্যা) + শেষ বাক্য। **৪) মেলাও (৩ মিনিট)** — বানান, কাল, কর্তা-ক্রিয়ার মিল, শব্দসংখ্যা। অনুচ্ছেদ **একটা ব্লকে** লেখো — মাঝে লাইন ভাঙবে না, বিন্দু-তালিকা নয়।',
      why: 'স্কুলের বোর্ড পরীক্ষায় অনুচ্ছেদ লিখতে দেয়। Clerkship Part-II, Miscellaneous Main আর Police SI-এর ইংরেজি তালিকায় আলাদা "paragraph" প্রশ্ন নেই, কিন্তু সেখানকার প্রতিবেদন আর précis আসলে গোছানো অনুচ্ছেদই — তাই এই দক্ষতা সেখানেও লাগে। পরিকল্পনা ছাড়া লিখলে শব্দসংখ্যা হয় ৬০ বা ২৫০, ভাব এলোমেলো হয়। চার ধাপের কাঠামো মেনে লিখলে প্রতিবার সময়মতো গোছানো অনুচ্ছেদ হয়।',
      concept: `**কাঠামো (১০০–১৫০ শব্দ)**

| অংশ | বাক্য | শব্দ (প্রায়) |
|---|---|---|
| Topic sentence | ১ | ১৫–২০ |
| বিন্দু ১ + উদাহরণ | ২ | ২৫–৩০ |
| বিন্দু ২ + উদাহরণ | ২ | ২৫–৩০ |
| বিন্দু ৩ + উদাহরণ | ২ | ২৫–৩০ |
| Concluding sentence | ১ | ১৫–২০ |
| **মোট** | **৮** | **১১০–১৩০** |

**উদাহরণ পরিকল্পনা — "A Rainy Day in Kolkata"**
| ধাপ | লেখা |
|---|---|
| ভাবো | waterlogged roads, late buses, hot tea, school holiday, green trees, mud |
| সাজাও | ১) roads and traffic ২) life at home ৩) beauty of nature |
| topic sentence | A rainy day in Kolkata brings both trouble and joy. |
| শেষ বাক্য | Thus, a rainy day shows the two faces of our city. |

**যাচাইয়ের তালিকা**
| ✓ topic sentence আছে | ✓ ৩টা বিন্দু, প্রতিটায় উদাহরণ | ✓ সংযোজক |
| ✓ শেষ বাক্য | ✓ একই কাল (বর্ণনায় সাধারণত present) | ✓ শব্দসংখ্যা |`,
      explain: `**নমুনা অনুচ্ছেদ (১২০ শব্দ) — A Rainy Day in Kolkata**
"A rainy day in Kolkata brings both trouble and joy. Firstly, the roads get flooded within an hour, and buses and trams crawl through knee-deep water. Office-goers reach late, and many shops stay closed. On the other hand, life at home becomes cosy. Children enjoy an unexpected holiday, and families gather over hot tea and *telebhaja*. Moreover, the city itself looks fresh and beautiful. The trees turn a brighter green, and the dust of summer is washed away. However, the mud and the mosquitoes that follow remind us of the poor drainage. Thus, a rainy day shows the two faces of our city — its weakness and its charm."

**লক্ষ করো:**
- topic sentence — "trouble and joy" — দুটো দিক ঘোষণা করল।
- সংযোজক: Firstly, On the other hand, Moreover, However, Thus।
- কাল: পুরোটাই present simple (সাধারণ সত্য বর্ণনা)।
- শেষ বাক্য topic-এর "trouble and joy"-কে "weakness and charm" বলে আবার বলল।

**শব্দসংখ্যা দ্রুত গোনা:** এক লাইনে গড়ে ১০টা শব্দ ধরো — ১২ লাইন ≈ ১২০ শব্দ।

**কাল একই রাখো:** অভিজ্ঞতার গল্প ("A rainy day I remember") হলে পুরোটা past; সাধারণ বর্ণনা হলে পুরোটা present।

**মনে রাখার উপায়:** "ভাবো ২, সাজাও ২, লেখো ৮, মেলাও ৩ — পনেরো মিনিটে এক অনুচ্ছেদ।"

**পরীক্ষার ফাঁদ:** বিন্দু-তালিকা (• Roads flood • Tea at home) লেখা — অনুচ্ছেদ মানে **একটানা বাক্য, একটা ব্লক।**`,
      rules: [
        { formula: 'Think (2) → Plan (2) → Write (8) → Check (3) minutes', note: '১৫ মিনিটের পরিকল্পনা।' },
        { formula: 'Topic sentence + 3 points with examples + concluding sentence ≈ 8 sentences, 110–130 words', note: 'কাঠামো।' },
      ],
      examples: [
        ex('কলকাতায় বৃষ্টির দিন ঝামেলা আর আনন্দ দুটোই আনে।', 'A rainy day in Kolkata brings both trouble and joy.', 'topic sentence — মনে রাখো।'),
        ex('প্রথমত, এক ঘণ্টার মধ্যেই রাস্তায় জল জমে যায়।', 'Firstly, the roads get flooded within an hour.', 'বিন্দু ১।'),
        ex('অন্যদিকে, বাড়ির জীবন আরামদায়ক হয়ে ওঠে।', 'On the other hand, life at home becomes cosy.', 'বিন্দু ২।'),
        ex('তা ছাড়া, শহরটাকে তাজা আর সুন্দর দেখায়।', 'Moreover, the city itself looks fresh and beautiful.', 'বিন্দু ৩।'),
        ex('তাই বৃষ্টির দিন আমাদের শহরের দুটো রূপ দেখায়।', 'Thus, a rainy day shows the two faces of our city.', 'শেষ বাক্য।'),
        ex('হাতে লেখা এক লাইনে মোটামুটি দশটা শব্দ থাকে।', 'One handwritten line has about ten words.', 'শব্দ গোনা।'),
      ],
      translate: [
        { bn: 'কলকাতায় বৃষ্টির দিন ঝামেলা আর আনন্দ দুটোই আনে।', en: 'A rainy day in Kolkata brings both trouble and joy.' },
        { bn: 'প্রথমত, এক ঘণ্টার মধ্যেই রাস্তায় জল জমে যায়।', en: 'Firstly, the roads get flooded within an hour.', literal: 'Firstly, water gathers on roads inside one hour.', note: 'get flooded — স্বাভাবিক ইংরেজি।' },
        { bn: 'অন্যদিকে, বাড়ির জীবন আরামদায়ক হয়ে ওঠে।', en: 'On the other hand, life at home becomes cosy.' },
        { bn: 'তাই বৃষ্টির দিন আমাদের শহরের দুটো রূপ দেখায়।', en: 'Thus, a rainy day shows the two faces of our city.' },
      ],
      rightWrong: [
        { wrong: '• Roads flood • Buses are late • Tea at home', right: 'Firstly, the roads flood, and buses run late. On the other hand, families enjoy tea at home.', why: 'অনুচ্ছেদ — বিন্দু-তালিকা নয়।' },
        { wrong: 'The roads flooded, and children enjoy a holiday.', right: 'The roads flood, and children enjoy a holiday.', why: 'একই কাল।' },
        { wrong: 'A rainy day is nice. The end.', right: 'Thus, a rainy day shows the two faces of our city.', why: 'ঠিক শেষ বাক্য।' },
      ],
      mistakes: [
        { title: 'পরিকল্পনা ছাড়া লেখা', body: '২ মিনিট ভেবে ৩টা বিন্দু বেছে নাও — নইলে শব্দসংখ্যা আর ক্রম দুটোই গোলমাল হয়।' },
        { title: 'কাল বদলে ফেলা', body: 'সাধারণ বর্ণনায় **present**, অভিজ্ঞতার গল্পে **past** — পুরো অনুচ্ছেদে একটাই।' },
      ],
      realLife: 'অফিসের মাসিক রিপোর্টের "Summary" অংশও এমনই এক অনুচ্ছেদ: **"Sales rose this month. Firstly, … Moreover, … However, … Thus, …"** — একই কাঠামো, একই সংযোজক।',
      revision: [
        'ভাবো → সাজাও → লেখো → মেলাও (২-২-৮-৩ মিনিট)।',
        'topic sentence + ৩ বিন্দু (উদাহরণসহ) + শেষ বাক্য।',
        'একটা ব্লক — বিন্দু-তালিকা নয়।',
        'একই কাল; এক লাইন ≈ ১০ শব্দ।',
      ],
      items: [
        q('mcq', 1, 'para.plan_write', { prompt: { bn: 'অনুচ্ছেদ লেখার ঠিক ক্রম কোনটা?' }, options: ['Write → Think → Check → Plan', 'Think → Plan → Write → Check', 'Check → Write → Plan → Think'], answer: 1, whyWrong: ['এলোমেলো।', null, 'উল্টো।'] }, 'চার ধাপ।'),
        q('mcq', 1, 'para.plan_write', { prompt: { bn: 'অনুচ্ছেদ কীভাবে লিখবে?' }, options: ['As one continuous block of sentences', 'As a list of bullet points', 'One word per line'], answer: 0, whyWrong: [null, 'অনুচ্ছেদ নয়।', 'অর্থহীন।'] }, 'একটা ব্লক।'),
        q('mcq', 2, 'para.plan_write', { prompt: { bn: '১২০ শব্দের অনুচ্ছেদে কতগুলো মূল বিন্দু রাখা ভালো?' }, options: ['One', 'About three', 'Ten'], answer: 1, whyWrong: ['খুব কম।', null, 'খুব বেশি — গভীরতা থাকে না।'] }, 'তিনটে বিন্দু।'),
        q('mcq', 2, 'para.plan_write', { prompt: { en: 'The roads flood and buses run late. Children ___ a holiday at home.', bn: 'একই কাল রাখো।' }, options: ['enjoyed', 'enjoy', 'will enjoyed'], answer: 1, whyWrong: ['কাল বদলে গেল।', null, 'ভুল রূপ।'] }, 'present — একই কাল।'),
        q('mcq', 3, 'para.plan_write', { prompt: { en: 'Topic sentence: "A rainy day in Kolkata brings both trouble and joy." Which plan fits it best?', bn: 'নিয়ন্ত্রক ভাব মেলাও।' }, options: ['1) history of Kolkata 2) famous sweets 3) Durga Puja', '1) flooded roads 2) cosy life at home 3) fresh green city', '1) summer heat 2) winter fog 3) spring flowers'], answer: 1, whyWrong: ['বিষয়ের বাইরে।', null, 'বৃষ্টির দিন নয়।'] }, 'trouble + joy — এই নিয়ম।'),
        q('mcq', 3, 'para.plan_write', { prompt: { bn: 'হাতের লেখায় প্রায় ১২টা লাইন হলে শব্দসংখ্যা মোটামুটি কত?' }, options: ['About 40', 'About 120', 'About 400'], answer: 1, whyWrong: ['খুব কম।', null, 'খুব বেশি।'] }, 'এক লাইন ≈ ১০ শব্দ।'),
        q('fill', 1, 'para.plan_write', { prompt: { en: 'A paragraph has a topic sentence, supporting sentences and a ___ sentence.', bn: 'শেষ বাক্যের নাম।' }, accept: ['concluding'] }, 'concluding sentence — এই নিয়ম।'),
        q('fill', 2, 'para.plan_write', { prompt: { en: 'Firstly, the roads get ___ within an hour of heavy rain.', bn: '"জল জমে যায়"' }, accept: ['flooded', 'waterlogged'] }, 'get flooded — এই নিয়ম।'),
        q('error', 2, 'para.plan_write', { prompt: TAP, segments: ['Every monsoon the roads flood,', 'buses ran late,', 'and shops close early.'], wrong: 1, fix: 'buses run late,' }, 'একই কাল।'),
        q('error', 3, 'para.plan_write', { prompt: { bn: '"A rainy day" অনুচ্ছেদের পরিকল্পনায় কোন বিন্দু বাইরের?' }, segments: ['flooded roads and traffic,', 'tea and snacks at home,', 'the price of gold this year.'], wrong: 2, fix: 'fresh green trees after the rain.' }, 'ঐক্য।'),
        q('order', 3, 'para.plan_write', { prompt: { bn: 'ছোট অনুচ্ছেদের বাক্যগুলো সাজাও।' }, answer: ['A rainy day in Kolkata brings both trouble and joy.', 'Firstly, the roads get flooded and traffic slows down.', 'On the other hand, families enjoy tea and snacks at home.', 'Thus, a rainy day shows the two faces of our city.'] }, 'topic → বিন্দু → বিন্দু → শেষ।'),
        q('translate', 2, 'para.plan_write', { prompt: { bn: 'অন্যদিকে, বাড়ির জীবন আরামদায়ক হয়ে ওঠে।' }, accept: ['On the other hand, life at home becomes cosy.', 'On the other hand, life at home becomes comfortable.', 'On the other hand, home life becomes cosy.', 'On the other hand, home life becomes comfortable.'] }, 'on the other hand — এই নিয়ম।'),
        q('translate', 3, 'para.plan_write', { prompt: { bn: 'কলকাতায় বৃষ্টির দিন ঝামেলা আর আনন্দ দুটোই আনে।' }, accept: ['A rainy day in Kolkata brings both trouble and joy.', 'A rainy day in Kolkata brings both problems and joy.', 'A rainy day in Kolkata brings both trouble and happiness.', 'In Kolkata, a rainy day brings both trouble and joy.'] }, 'topic sentence — এই নিয়ম।'),
      ],
    }),
  ],
};
