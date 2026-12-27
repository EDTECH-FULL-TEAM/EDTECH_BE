'use strict';

/**
 * L2-10 Future Indefinite Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: will / shall (prediction, decision now, promise, offer, request), all four sentence forms, going to vs
 * will, present tenses for timetables and fixed plans, no "will" after if / when / as soon as, Bengali "করব".
 * Conditionals in depth → L4.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-10-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-10',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'ভবিষ্যতের কাজ — "আমি যাব / সে আসবে / বৃষ্টি হবে" — ইংরেজিতে will / shall + V1। চার রূপ, will বনাম going to, সূচি আর পাকা পরিকল্পনায় বর্তমান tense, if / when-এর পরে will না বসানোর নিয়ম, আর বাংলা "করব" অনুবাদের ফাঁদ।',
    en: 'Talking about the future: will / shall + V1, going to, present tenses for plans and timetables, and no will after if / when.',
  },
  prerequisites: ['L2-09'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Will and shall: when to use them', bn: 'Will ও shall: কখন ব্যবহার করব' },
      minutes: 12,
      concepts: ['tense.future_simple'],
      learn: 'Future indefinite (সাধারণ ভবিষ্যৎ): **কর্তা + will + V1**। ব্যবহার: (১) **ভবিষ্যদ্বাণী / অনুমান** — It **will rain** tomorrow; (২) **এই মুহূর্তে নেওয়া সিদ্ধান্ত** — The phone is ringing. I **will answer** it; (৩) **প্রতিশ্রুতি** — I **will help** you; (৪) **প্রস্তাব / অনুরোধ** — **Shall** I open the window? **Will** you help me? **shall** আজকাল মূলত I / we-এর প্রশ্নে।',
      why: 'চাকরির আবেদন, প্রতিশ্রুতি, পরিকল্পনা, আবহাওয়ার খবর — ভবিষ্যতের কথা ছাড়া চলে না। "I will do it" আর "I am going to do it" কখন কোনটা — পরীক্ষায় প্রায়ই আসে। আর shall / will-এর পুরোনো নিয়ম (I / we-তে shall) নিয়ে অনেকের মনে এখনো দ্বিধা থাকে।',
      concept: `বাংলায় "-ব / -বে / -বেন" — "আমি যা**ব**", "সে আস**বে**", "বৃষ্টি হ**বে**"।

ইংরেজিতে সব কর্তার সঙ্গে **will + V1**:
- আমি যাব → I **will go**
- সে আসবে → She **will come**
- বৃষ্টি হবে → It **will rain**

will-এর পরে সবসময় V1 — s, ed, ing কিছুই নয়।`,
      explain: `**পাঁচটা ব্যবহার:**

| ব্যবহার | উদাহরণ |
|---|---|
| ভবিষ্যদ্বাণী / অনুমান | It **will rain** tomorrow. I think India **will win**. |
| এই মুহূর্তের সিদ্ধান্ত | The phone is ringing. I **will answer** it. |
| প্রতিশ্রুতি | I **will return** the money next week. |
| প্রস্তাব | **Shall** I open the window? I**'ll** carry your bag. |
| অনুরোধ | **Will** you help me, please? |
| অস্বীকার (won't) | The door **won't open**. He **won't listen** to me. |

**shall বনাম will:**
- আধুনিক ইংরেজিতে সব কর্তার সঙ্গে **will**: I will, we will, he will।
- **shall** মূলত প্রস্তাব বা পরামর্শ চাইতে, I / we-এর প্রশ্নে: **Shall** I call a doctor? **Shall** we start?
- আইন ও নিয়মের ভাষায় shall = বাধ্যতামূলক: The candidate **shall** carry the admit card.
- পুরোনো ব্যাকরণ বইয়ে "I / we — shall, বাকি — will" নিয়ম আছে; পরীক্ষায় দুটোই ঠিক ধরা হয়।

**সংকেত শব্দ:** tomorrow, next week / month / year, in 2030, soon, in a few days, I think, probably, perhaps, I'm sure।

**I think + will:** I **think** it **will** rain. (না-বাচকে: I **don't think** it **will** rain — I think it won't rain-এর চেয়ে স্বাভাবিক)

**কৌশল:** কাজটা এখনই ঠিক করলে, অনুমান করলে বা কথা দিলে — will। আগে থেকে পরিকল্পনা করা থাকলে going to বা present continuous (পার্ট ৩)।

**অনুবাদের সময়:** "আমি তোমাকে সাহায্য করব" — I will help you; "আমি কি জানলাটা খুলে দেব?" — Shall I open the window?; "দরজাটা খুলছে না" — The door won't open।

**পরীক্ষার ফাঁদ:** will-এর পরে s — She will comes ✗। will নিজেই ভবিষ্যৎ বোঝায়, মূল ক্রিয়া সবসময় V1: She will come।`,
      rules: [
        { formula: 'subject + will + V1 (all subjects)', note: 'সব কর্তার সঙ্গে will, তারপর V1।' },
        { formula: 'Shall I / we …? (offer, suggestion)', note: 'প্রস্তাব বা পরামর্শ চাইতে Shall I / we?' },
      ],
      examples: [
        ex('কাল বৃষ্টি হবে।', 'It will rain tomorrow.', 'ভবিষ্যদ্বাণী।'),
        ex('ফোন বাজছে। আমি ধরছি।', 'The phone is ringing. I will answer it.', 'এই মুহূর্তের সিদ্ধান্ত।'),
        ex('আমি পরের সপ্তাহে টাকা ফেরত দেব।', 'I will return the money next week.', 'প্রতিশ্রুতি।'),
        ex('আমি কি জানলাটা খুলে দেব?', 'Shall I open the window?', 'প্রস্তাব — Shall I।'),
        ex('তুমি কি আমাকে একটু সাহায্য করবে?', 'Will you help me, please?', 'অনুরোধ।'),
        ex('দরজাটা খুলছেই না।', 'The door won\'t open.', 'অস্বীকার — won\'t।'),
      ],
      translate: [
        { bn: 'আমি তোমাকে সাহায্য করব।', en: 'I will help you.', note: 'প্রতিশ্রুতি — will।' },
        { bn: 'আমরা কি শুরু করব?', en: 'Shall we start?', note: 'পরামর্শ — Shall we।' },
        { bn: 'আমার মনে হয় ভারত জিতবে।', en: 'I think India will win.' },
        { bn: 'সে আমার কথা শুনবে না।', en: 'He won\'t listen to me.' },
      ],
      rightWrong: [
        { wrong: 'She will comes tomorrow.', right: 'She will come tomorrow.', why: 'will-এর পরে V1।' },
        { wrong: 'Will I open the window?', right: 'Shall I open the window?', why: 'প্রস্তাবে Shall I।' },
        { wrong: 'I think it will not rain.', right: 'I don\'t think it will rain.', why: 'I don\'t think + will স্বাভাবিক।' },
      ],
      mistakes: [
        { title: 'will-এর পরে s / ed / ing', body: '**will goes, will went, will going** — ভুল। will-এর পরে সবসময় V1: **will go**।' },
        { title: 'প্রস্তাবে Will I', body: '"আমি কি চা করে দেব?" → **Will I make tea?** ✗। প্রস্তাবে **Shall I make tea?**' },
      ],
      realLife: 'আবেদনে: **"If selected, I will perform my duties sincerely."** অফিসে: **"I will send the report by evening."** বাড়িতে: **"Shall I bring some sweets?"**',
      revision: [
        'কর্তা + will + V1।',
        'অনুমান, এখনকার সিদ্ধান্ত, প্রতিশ্রুতি — will।',
        'প্রস্তাব / পরামর্শ — Shall I / we?',
        'won\'t — অস্বীকার বা "হচ্ছেই না"।',
      ],
      items: [
        q('mcq', 1, 'tense.future_simple', { prompt: { en: 'She will ___ tomorrow.', bn: 'ঠিক রূপ বাছো (come)।' }, options: ['comes', 'come', 'coming'], answer: 1, whyWrong: ['will-এর পরে s নয়।', null, 'will-এর পরে -ing নয়।'] }, 'আগে **will** আছে, আর will-এর পরে ক্রিয়ার মূল রূপ বসে, কর্তা She হলেও s লাগে না: **come**। যেমন: He will call tonight.'),
        q('mcq', 1, 'tense.future_simple', { prompt: { bn: '"আমি কি জানলাটা খুলে দেব?" — কোনটি ঠিক?' }, options: ['Will I open the window?', 'Shall I open the window?', 'Do I open the window?'], answer: 1, whyWrong: ['প্রস্তাবে Shall I।', null, 'ভবিষ্যতের প্রস্তাবে do নয়।'] }, 'নিজে থেকে সাহায্য করতে চেয়ে প্রশ্ন করছ ("আমি কি খুলে দেব?"), এমন প্রস্তাবে I-এর সঙ্গে **Shall I** বসে। যেমন: Shall I carry your bag?'),
        q('mcq', 2, 'tense.future_simple', { prompt: { en: 'The phone is ringing. I ___ it.', bn: '"ফোন বাজছে, আমি ধরছি।" (এখনই সিদ্ধান্ত)' }, options: ['will answer', 'answered', 'had answered'], answer: 0, whyWrong: [null, 'এখনকার সিদ্ধান্ত — অতীত নয়।', 'এখনকার সিদ্ধান্ত।'] }, 'ফোন বাজছে দেখে এই মুহূর্তে ঠিক করলে যে ধরবে। আগে থেকে না ভাবা সিদ্ধান্তে **will** বসে: **will answer**। যেমন: It\'s hot, I will open the window.'),
        q('mcq', 2, 'tense.future_simple', { prompt: { bn: '"আমার মনে হয় না আজ বৃষ্টি হবে।" — কোনটি সবচেয়ে স্বাভাবিক?' }, options: ['I think it will not rain today.', 'I don\'t think it will rain today.', 'I am not thinking it rains today.'], answer: 1, whyWrong: ['ব্যাকরণে চলে, কিন্তু কম স্বাভাবিক।', null, 'think এখানে -ing নয়।'] }, '"আমার মনে হয় না" বলতে ইংরেজিতে সাধারণত না-টা think-এর সঙ্গে বসে, পরের অংশে নয়: **I don\'t think** it will...। যেমন: I don\'t think he will agree.'),
        q('mcq', 3, 'tense.future_simple', { prompt: { en: 'This old scooter ___ start. I have tried ten times!', bn: '"স্কুটারটা স্টার্টই নিচ্ছে না।"' }, options: ['won\'t', 'doesn\'t will', 'will not to'], answer: 0, whyWrong: [null, 'doesn\'t will বলে কিছু নেই।', 'will not-এর পরে to নেই।'] }, 'দশবার চেষ্টা করেও স্টার্ট নিচ্ছে না। কোনো জিনিস যেন কাজ করতে রাজিই নয়, এটা বোঝাতে **won\'t** বসে। যেমন: The door won\'t open.'),
        q('mcq', 3, 'tense.future_simple', { prompt: { en: 'The candidate ___ carry the admit card to the examination hall.', bn: 'নিয়মের ভাষা — বাধ্যতামূলক।' }, options: ['shall', 'shall be', 'would'], answer: 0, whyWrong: [null, 'shall be carry হয় না।', 'নিয়মে would নয়।'] }, 'admit card সঙ্গে রাখা বাধ্যতামূলক। আইন বা নিয়মের ভাষায় এমন হুকুম বোঝাতে **shall** বসে, পরে ক্রিয়ার মূল রূপ। যেমন: Every member shall pay the fee.'),
        q('fill', 1, 'tense.future_simple', { prompt: { en: 'I will ___ the money next week. (return)', bn: '"আমি পরের সপ্তাহে টাকা ফেরত দেব।"' }, accept: ['return', 'give back', 'pay back'] }, 'next week মানে ভবিষ্যৎ, আর আগে **will** বসে আছে। তাই ক্রিয়াটা মূল রূপে থাকবে: **return**। যেমন: I will send the file tomorrow.'),
        q('fill', 2, 'tense.future_simple', { prompt: { en: '___ we start the meeting now?', bn: '"আমরা কি এখন মিটিং শুরু করব?"' }, accept: ['Shall'] }, '"আমরা কি শুরু করব?" বলে অন্যের মত চাওয়া বা পরামর্শ দেওয়া হচ্ছে, তাই we-এর আগে **Shall**। যেমন: Shall we go for a walk?'),
        q('error', 2, 'tense.future_simple', { prompt: TAP, segments: ['My brother', 'will joins', 'the police next month.'], wrong: 1, fix: 'will join' }, '**will**-এর পরে ক্রিয়ায় কখনও s বসে না, কর্তা My brother একজন হলেও। তাই will joins নয়, **will join**। যেমন: My father will retire next year.'),
        q('error', 3, 'tense.future_simple', { prompt: TAP, segments: ['Will I', 'make tea', 'for you?'], wrong: 0, fix: 'Shall I' }, 'তুমি চা করে দেওয়ার প্রস্তাব দিচ্ছ। Will I দিয়ে প্রস্তাব হয় না, I-এর সঙ্গে প্রস্তাবে **Shall I** বসে। যেমন: Shall I call a taxi for you?'),
        q('correct', 2, 'tense.future_simple', { prompt: { en: 'She will comes tomorrow.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She will come tomorrow.'] }, '**will**-এর পরে ক্রিয়ার মূল রূপ বসে, তাই comes থেকে s যাবে: She will **come** tomorrow। যেমন: He will play on Sunday.'),
        q('translate', 2, 'tense.future_simple', { prompt: { bn: 'আমরা কি শুরু করব?' }, accept: ['Shall we start?', 'Shall we begin?'] }, 'সবাই মিলে কিছু করার পরামর্শ বা মত চাওয়ার প্রশ্নে **Shall we** দিয়ে শুরু হয়, পরে ক্রিয়ার মূল রূপ। যেমন: Shall we take a break?'),
        q('translate', 3, 'tense.future_simple', { prompt: { bn: 'আমার মনে হয় ভারত জিতবে।' }, accept: ['I think India will win.', 'I think that India will win.', 'I feel India will win.'] }, '"মনে হয় জিতবে" একটা অনুমান। নিজের মত থেকে ভবিষ্যৎ আন্দাজ করলে **I think**-এর পরে **will** + মূল ক্রিয়া বসে। যেমন: I think it will be cold tonight.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Form: will + V1 in all four sentence types', bn: 'গঠন: will + V1 — হ্যাঁ, না, প্রশ্ন, WH' },
      minutes: 10,
      concepts: ['tense.future_simple'],
      learn: 'গঠন: **কর্তা + will + V1** — সব কর্তার সঙ্গে একই will। না-বাচক: **will not (won\'t) + V1**। প্রশ্ন: **Will + কর্তা + V1?** WH: **WH + will + কর্তা + V1?** সংক্ষেপ: I will → **I\'ll**, will not → **won\'t** (✗ willn\'t)। do / does লাগে না।',
      why: 'ভবিষ্যতের গঠন সবচেয়ে সহজ — কর্তা বদলালেও will বদলায় না। তবু "Will you came?", "When you will come?", "He will not goes" জাতীয় ভুল হয়। won\'t বানানটাও অনেকে "willn\'t" লিখে ফেলে। এই অংশে গঠনটা একেবারে পাকা করা হবে।',
      concept: `বাংলায় "-ব / -বে / -বেন / -বি" — কর্তা অনুযায়ী শেষাংশ বদলায়।

ইংরেজিতে will সবার জন্য এক:
- আমি যাব → I **will go**
- তুমি যাবে → You **will go**
- তারা যাবে → They **will go**

না-বাচক: যাব **না** → **won't** go।
প্রশ্ন: যাবে **কি**? → **Will** you go?`,
      explain: `**চার রূপ (ক্রিয়া: come):**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + will + V1 | He **will come** tomorrow. |
| না-বাচক | কর্তা + will **not** + V1 | He **will not come** tomorrow. |
| প্রশ্ন | **Will** + কর্তা + V1? | **Will** he **come** tomorrow? |
| WH প্রশ্ন | WH + will + কর্তা + V1? | **When will** he **come**? |

**সংক্ষেপ:**

| পুরো | সংক্ষেপ |
|---|---|
| I will / you will / he will | I'll / you'll / he'll |
| will not | **won't** (✗ willn't) |
| shall not | shan't (কম ব্যবহার) |

**ছোট উত্তর:** Will you come? — **Yes, I will.** / **No, I won't.** (✗ Yes, I'll — ছোট উত্তরে সংক্ষেপ নয়)

**who কর্তা হলে:** **Who will** help me? (কে আমাকে সাহায্য করবে?)

**be দিয়ে ভবিষ্যৎ:** "আমি কাল বাড়িতে থাকব" — I **will be** at home tomorrow। "সে খুশি হবে" — She **will be** happy।

**কৌশল:** will-এর পরে শুধু V1। প্রশ্নে will কর্তার আগে, did / do নয়। না-বাচকে won't।

**অনুবাদের সময়:** "তুমি কখন আসবে?" — When will you come?; "আমি কাল বাড়িতে থাকব না" — I will not be at home tomorrow; "কে এই কাজটা করবে?" — Who will do this work?

**মনে রাখার উপায়:** will একটা চাবির মতো — কর্তা যে-ই হোক একই চাবি। প্রশ্নে চাবিটা কর্তার সামনে আনো, না-বাচকে চাবির সঙ্গে not জোড়ো, আর চাবির পরে ক্রিয়ার একদম মূল রূপ বসাও।

**পরীক্ষার ফাঁদ:** প্রশ্নে বাংলার ক্রম — When you will come? ✗ → When will you come?। আর will-এর পরে be বাদ — She will happy ✗ → She will be happy। বিশেষণের আগে be লাগবেই।`,
      rules: [
        { formula: 'will + V1 · will not (won\'t) + V1', note: 'will-এর পরে V1; না-বাচকে won\'t।' },
        { formula: 'Will + subject + V1? · WH + will + subject + V1?', note: 'প্রশ্নে will কর্তার আগে।' },
      ],
      examples: [
        ex('সে কাল আসবে।', 'He will come tomorrow.', 'will + V1 — এই নিয়ম।'),
        ex('সে কাল আসবে না।', 'He will not come tomorrow.', 'will not + V1 — এই নিয়ম।'),
        ex('সে কি কাল আসবে?', 'Will he come tomorrow?', 'Will + কর্তা + V1।'),
        ex('সে কখন আসবে?', 'When will he come?', 'WH + will + কর্তা।'),
        ex('কে আমাকে সাহায্য করবে?', 'Who will help me?', 'who কর্তা।'),
        ex('সে খুশি হবে।', 'She will be happy.', 'will be + বিশেষণ।'),
      ],
      translate: [
        { bn: 'তুমি কখন আসবে?', en: 'When will you come?', note: 'WH + will + কর্তা।' },
        { bn: 'আমি কাল বাড়িতে থাকব না।', en: 'I will not be at home tomorrow.', note: 'will not be — এই নিয়ম।' },
        { bn: 'কে এই কাজটা করবে?', en: 'Who will do this work?' },
        { bn: 'ফল কবে বেরোবে?', en: 'When will the result be published?' },
      ],
      rightWrong: [
        { wrong: 'When you will come?', right: 'When will you come?', why: 'প্রশ্নে will কর্তার আগে।' },
        { wrong: 'She will happy.', right: 'She will be happy.', why: 'বিশেষণের আগে be।' },
        { wrong: 'He willn\'t come.', right: 'He won\'t come.', why: 'will not-এর সংক্ষেপ won\'t।' },
      ],
      mistakes: [
        { title: 'will-এর পরে be বাদ', body: '"সে খুশি হবে", "আমি তৈরি থাকব" → **She will happy, I will ready** ✗। বিশেষণ বা জায়গার আগে be: **She will be happy. I will be ready.**' },
        { title: 'প্রশ্নে do / did মেশানো', body: '**Do you will come? Did he will go?** — ভুল। ভবিষ্যতের প্রশ্নে শুধু will: **Will you come? Will he go?**' },
      ],
      realLife: 'অফিসে: **"When will the salary be credited?" — "It will be credited on the 1st."** বাড়িতে: **"Will you be home for dinner?" — "No, I won\'t."**',
      revision: [
        'কর্তা + will + V1 — সবার জন্য will।',
        'না-বাচক: won\'t + V1।',
        'প্রশ্ন: Will + কর্তা + V1?',
        'বিশেষণের আগে will be।',
      ],
      items: [
        q('mcq', 1, 'tense.future_simple', { prompt: { bn: '"তুমি কখন আসবে?" — কোনটি ঠিক?' }, options: ['When you will come?', 'When will you come?', 'When will you came?'], answer: 1, whyWrong: ['will কর্তার আগে।', null, 'will-এর পরে V1।'] }, 'When-এর মতো প্রশ্নশব্দ দিয়ে প্রশ্ন করলে আগে প্রশ্নশব্দ, তারপর **will**, তারপর কর্তা, তারপর ক্রিয়ার মূল রূপ। যেমন: Where will she stay?'),
        q('mcq', 1, 'tense.future_simple', { prompt: { bn: '"will not"-এর সংক্ষেপ কোনটি?' }, options: ['willn\'t', 'won\'t', 'wont\'t'], answer: 1, whyWrong: ['এমন রূপ নেই।', null, 'বানান ভুল।'] }, '**will not**-এর ছোট রূপটা অনিয়মিত: willn\'t নয়, বানান বদলে **won\'t** হয়। যেমন: I won\'t be late.'),
        q('mcq', 2, 'tense.future_simple', { prompt: { bn: '"সে খুশি হবে।" — কোনটি ঠিক?' }, options: ['She will happy.', 'She will be happy.', 'She will is happy.'], answer: 1, whyWrong: ['বিশেষণের আগে be লাগবে।', null, 'will-এর পরে is নয়, be।'] }, 'happy কোনো কাজ নয়, অবস্থা বোঝায় (বিশেষণ)। তাই ভবিষ্যতে তার আগে **will be** লাগে। বাংলায় "হবে" বলে be বাদ পড়ে যায়। যেমন: The food will be ready.'),
        q('mcq', 2, 'tense.future_simple', { prompt: { en: 'He will come tomorrow.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['He will not come tomorrow.', 'He does not will come tomorrow.', 'He will not comes tomorrow.'], answer: 0, whyWrong: [null, 'does মেশানো যায় না।', 'will not-এর পরে V1।'] }, '**will** বাক্যে না করতে will-এর ঠিক পরে **not** বসে, do/does লাগে না, আর ক্রিয়া মূল রূপেই থাকে। যেমন: They will not agree.'),
        q('mcq', 3, 'tense.future_simple', { prompt: { en: 'Will you come to the party?', bn: 'ঠিক ছোট উত্তর কোনটি?' }, options: ['Yes, I\'ll.', 'Yes, I will.', 'Yes, I come.'], answer: 1, whyWrong: ['ছোট উত্তরে সংক্ষেপ নয়।', null, 'ছোট উত্তরে will।'] }, 'প্রশ্ন Will দিয়ে, তাই উত্তরেও **will**। হ্যাঁ-বাচক ছোট উত্তরের শেষে I\'ll-এর মতো সংক্ষেপ বসে না। যেমন: Yes, she will.'),
        q('mcq', 3, 'tense.future_simple', { prompt: { bn: '"ফল কবে বেরোবে?" — কোনটি ঠিক?' }, options: ['When the result will be published?', 'When will the result be published?', 'When will the result published?'], answer: 1, whyWrong: ['will কর্তার আগে।', null, 'be বাদ পড়েছে।'] }, 'WH + will + কর্তা + be + V3।'),
        q('fill', 1, 'tense.future_simple', { prompt: { en: 'I will not ___ at home tomorrow.', bn: '"আমি কাল বাড়িতে থাকব না।"' }, accept: ['be'] }, 'at home থাকা কোনো কাজ নয়, অবস্থান। "থাকব না" বলতে **will not**-এর পরে **be** বসে। যেমন: She will not be in the office on Friday.'),
        q('fill', 2, 'tense.future_simple', { prompt: { en: 'Who ___ do this work?', bn: '"কে এই কাজটা করবে?"' }, accept: ['will'] }, '"করবে" ভবিষ্যতের কথা, আর পরে do মূল রূপে আছে। তাই Who-এর পরে **will** বসে। যেমন: Who will cook tonight?'),
        q('order', 2, 'tense.future_simple', { prompt: { bn: 'সাজাও: "তুমি কি রাতে বাড়িতে খাবে?"' }, answer: ['Will', 'you', 'be', 'home', 'for', 'dinner?'] }, 'ভবিষ্যতের হ্যাঁ/না প্রশ্নে **Will** প্রথমে, তারপর কর্তা you, তারপর be, বাকি অংশ শেষে। যেমন: Will she be at the station at noon?'),
        q('error', 2, 'tense.future_simple', { prompt: TAP, segments: ['Do you will', 'attend', 'the meeting tomorrow?'], wrong: 0, fix: 'Will you' }, '**will** নিজেই প্রশ্ন বানায়, তার সঙ্গে Do লাগে না। তাই Will-কে কর্তার আগে আনো: **Will you**। যেমন: Will they join us?'),
        q('error', 3, 'tense.future_simple', { prompt: TAP, segments: ['Don\'t worry,', 'everything will fine', 'soon.'], wrong: 1, fix: 'everything will be fine' }, 'fine একটা অবস্থা, কাজ নয়। তাই will আর fine-এর মাঝে **be** লাগবে: everything **will be fine**। যেমন: The roads will be busy tomorrow.'),
        q('translate', 2, 'tense.future_simple', { prompt: { bn: 'কে এই কাজটা করবে?' }, accept: ['Who will do this work?', 'Who will do this job?', 'Who will do this task?'] }, '"কে" নিজেই কর্তা, তাই **Who**-এর ঠিক পরে **will**, তারপর ক্রিয়ার মূল রূপ। যেমন: Who will answer the phone?'),
        q('translate', 3, 'tense.future_simple', { prompt: { bn: 'আমি কাল বাড়িতে থাকব না।' }, accept: ['I will not be at home tomorrow.', 'I will not be home tomorrow.'] }, '"থাকব না" অবস্থান বোঝায়, তাই **will not**-এর পরে **be** বসে, আলাদা কাজের ক্রিয়া লাগে না। যেমন: I will not be in town next week.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Going to or will, and the present for plans and timetables', bn: 'Going to না will, আর পরিকল্পনা ও সূচিতে বর্তমান tense' },
      minutes: 14,
      concepts: ['tense.going_to'],
      learn: 'ভবিষ্যৎ বলার চার উপায়: **will** — এখনই সিদ্ধান্ত, অনুমান, প্রতিশ্রুতি; **be going to** — **আগে থেকে ঠিক করা ইচ্ছা** (I **am going to** buy a bike) আর **চোখের সামনে প্রমাণ** (Look at the clouds! It **is going to** rain); **present continuous** — **পাকা ব্যবস্থা** (I **am meeting** the officer at ten); **present indefinite** — **সূচি / টাইমটেবিল** (The train **leaves** at 6:15)।',
      why: '"I will buy a bike — I decided last month" আর "Look, it will rain" — দুটোতেই going to বেশি স্বাভাবিক। ভবিষ্যতের সব কথায় will বসালে ইংরেজি যান্ত্রিক শোনায়। পরীক্ষায় "Choose the correct future form" প্রশ্নে এই চার রকমের পার্থক্যই যাচাই করা হয়।',
      concept: `বাংলায় সব ভবিষ্যতেই "-ব": "আমি বাইক কিন**ব**", "বৃষ্টি হ**বে**", "ট্রেন ছাড়**বে**"।

ইংরেজিতে ভাব দেখে বাছাই:
- আগেই ঠিক করেছি কিনব → I **am going to** buy a bike.
- কালো মেঘ, বৃষ্টি আসছে → It **is going to** rain.
- এই মুহূর্তে ঠিক করলাম → OK, I **will** buy it.
- ট্রেনের সময় → The train **leaves** at 6:15.`,
      explain: `**চার উপায় — এক নজরে:**

| গঠন | কখন | উদাহরণ |
|---|---|---|
| will + V1 | এখনই সিদ্ধান্ত, অনুমান, প্রতিশ্রুতি | I'm thirsty. — I**'ll** get you some water. |
| am / is / are going to + V1 | আগে থেকে ঠিক করা ইচ্ছা | I **am going to** apply for the WBCS this year. |
| am / is / are going to + V1 | সামনে প্রমাণ দেখে অনুমান | Look at those clouds! It **is going to** rain. |
| present continuous | পাকা ব্যবস্থা (দিন-সময় ঠিক, অন্যরাও জানে) | I **am meeting** the DM at ten tomorrow. |
| present indefinite | সূচি, টাইমটেবিল, ক্যালেন্ডার | The train **leaves** at 6:15. The exam **starts** on Monday. |

**will বনাম going to — একই পরিস্থিতিতে:**
- A: We have no milk. B: Oh! I**'ll** buy some. (এখনই ঠিক করল)
- A: Why are you taking the bag? B: I**'m going to** buy milk. (আগেই ঠিক করা)

**প্রমাণ বনাম মত:**
- Look at that man! He **is going to** fall. (চোখের সামনে প্রমাণ)
- I think he **will** fall one day. (মত / অনুমান)

**going to-র গঠন:** am / is / are + going to + V1। না-বাচক: I am **not going to** …। প্রশ্ন: **Are** you **going to** …?
- অতীতে: I **was going to** call you, but I forgot. (L2-07)

**gonna:** কথ্য রূপ — পরীক্ষায় লিখবে না।

**কৌশল:** তিনটে প্রশ্ন — সূচি / টাইমটেবিল? → present indefinite। দিন-সময় ঠিক করা ব্যবস্থা? → present continuous। আগে থেকে ইচ্ছা বা সামনে প্রমাণ? → going to। বাকি (এখনকার সিদ্ধান্ত, অনুমান, প্রতিশ্রুতি) → will।

**অনুবাদের সময়:** "আমি এ বছর WBCS-এ আবেদন করব (ঠিক করে রেখেছি)" — I am going to apply for the WBCS this year; "দেখো, বাচ্চাটা পড়ে যাবে!" — Look, the child is going to fall!; "পরীক্ষা সোমবার শুরু" — The exam starts on Monday।

**পরীক্ষার ফাঁদ:** "Look at the clouds! It will rain" — ব্যাকরণে ভুল নয়, কিন্তু প্রমাণ থাকায় সেরা উত্তর going to। বিকল্পে দুটো থাকলে going to বাছো।`,
      rules: [
        { formula: 'be going to + V1 (plan made before / evidence now)', note: 'আগে থেকে ঠিক করা বা সামনে প্রমাণ — going to।' },
        { formula: 'present continuous (fixed arrangement) · present simple (timetable)', note: 'পাকা ব্যবস্থায় -ing, সূচিতে সাধারণ বর্তমান।' },
      ],
      examples: [
        ex('আমার তেষ্টা পেয়েছে। — আমি জল এনে দিচ্ছি।', 'I\'m thirsty. — I\'ll get you some water.', 'এখনই সিদ্ধান্ত — will।'),
        ex('আমি এ বছর WBCS-এ আবেদন করব (ঠিক করে রেখেছি)।', 'I am going to apply for the WBCS this year.', 'আগের ইচ্ছা — going to।'),
        ex('ওই মেঘগুলো দেখো! বৃষ্টি হবে।', 'Look at those clouds! It is going to rain.', 'প্রমাণ — going to।'),
        ex('কাল দশটায় আমি ডিএম-এর সঙ্গে দেখা করছি।', 'I am meeting the DM at ten tomorrow.', 'পাকা ব্যবস্থা।'),
        ex('ট্রেন ছ\'টা পনেরোয় ছাড়ে।', 'The train leaves at 6:15.', 'সূচি — present indefinite।'),
        ex('আমি তোমাকে ফোন করতে যাচ্ছিলাম, ভুলে গেছি।', 'I was going to call you, but I forgot.', 'অতীতে going to।'),
      ],
      translate: [
        { bn: 'দেখো, বাচ্চাটা পড়ে যাবে!', en: 'Look, the child is going to fall!', note: 'প্রমাণ — going to।' },
        { bn: 'পরীক্ষা সোমবার শুরু।', en: 'The exam starts on Monday.', note: 'সূচি — present indefinite।' },
        { bn: 'আমি পরের মাসে একটা বাইক কিনব (ঠিক করে রেখেছি)।', en: 'I am going to buy a bike next month.' },
        { bn: 'দাঁড়াও, আমি দরজা খুলে দিচ্ছি।', en: 'Wait, I will open the door.' },
      ],
      rightWrong: [
        { wrong: 'Look at those clouds! It will rain.', right: 'Look at those clouds! It is going to rain.', why: 'চোখের সামনে প্রমাণ — going to।' },
        { wrong: 'The train will leave at 6:15 according to the timetable.', right: 'The train leaves at 6:15 according to the timetable.', why: 'সূচি — present indefinite।' },
        { wrong: 'I am going to apply WBCS.', right: 'I am going to apply for the WBCS.', why: 'apply for — এই নিয়ম।' },
      ],
      mistakes: [
        { title: 'আগে ঠিক করা পরিকল্পনায় will', body: '"আমি ঠিক করেছি এ বছর বিয়ে করব" → **I will get married this year** — ব্যাকরণে চলে, কিন্তু আগে থেকে ঠিক করা: **I am going to get married this year.**' },
        { title: 'going to-র আগে am / is / are বাদ', body: '**I going to buy, She going to leave** — ভুল। **I am going to buy. She is going to leave.**' },
      ],
      realLife: 'বন্ধুকে: **"I\'m going to take the Police SI exam this year."** অফিসে: **"The meeting starts at 11. I\'m meeting the vendor after that."** বাড়িতে: **"It\'s going to rain — take an umbrella."**',
      revision: [
        'এখনই সিদ্ধান্ত, অনুমান, প্রতিশ্রুতি — will।',
        'আগে ঠিক করা ইচ্ছা, সামনে প্রমাণ — going to।',
        'পাকা ব্যবস্থা — present continuous।',
        'সূচি / টাইমটেবিল — present indefinite।',
      ],
      items: [
        q('mcq', 1, 'tense.going_to', { prompt: { en: 'Look at those dark clouds! It ___ rain.', bn: 'সামনে প্রমাণ।' }, options: ['will', 'is going to', 'rains'], answer: 1, whyWrong: ['প্রমাণ থাকলে going to সেরা।', null, 'এটা অভ্যাসের রূপ।'] }, 'চোখের সামনে কালো মেঘ, অর্থাৎ বৃষ্টির প্রমাণ দেখা যাচ্ছে। প্রমাণ দেখে যা ঘটতে চলেছে বলি, তাতে **going to** বসে। যেমন: She is going to faint!'),
        q('mcq', 1, 'tense.going_to', { prompt: { en: 'The train ___ at 6:15 every morning.', bn: 'সূচি।' }, options: ['leaves', 'is going to leave', 'will be leave'], answer: 0, whyWrong: [null, 'সূচিতে present indefinite।', 'will be leave হয় না।'] }, 'every morning আর 6:15 দেখে বোঝা যায় এটা বাঁধা সময়সূচি। সূচির কথায় সাধারণ present বসে, The train একটা বলে **leaves**। যেমন: The bank opens at ten.'),
        q('mcq', 2, 'tense.going_to', { prompt: { en: 'A: We have no bread. B: Oh, I ___ some.', bn: 'B এইমাত্র ঠিক করল।' }, options: ['am going to buy', 'will buy', 'buy'], answer: 1, whyWrong: ['এখনই সিদ্ধান্ত — will।', null, 'ভবিষ্যৎ বোঝায় না।'] }, 'রুটি নেই শুনে B সঙ্গে সঙ্গে ঠিক করল কিনবে। কথা বলার মুহূর্তের সিদ্ধান্তে **will** + মূল ক্রিয়া। যেমন: You look tired. I will make some tea.'),
        q('mcq', 2, 'tense.going_to', { prompt: { en: 'I ___ the DM at ten tomorrow. It\'s fixed.', bn: 'দিন-সময় ঠিক করা ব্যবস্থা।' }, options: ['meet', 'am meeting', 'met'], answer: 1, whyWrong: ['সূচি নয়, ব্যক্তিগত ব্যবস্থা।', null, 'ভবিষ্যতের কথা।'] }, 'সময় ঠিক হয়ে আছে (It\'s fixed)। নিজের পাকা ব্যবস্থা বা appointment-এ ভবিষ্যৎ হলেও **am + -ing** বসে: **am meeting**। যেমন: We are leaving on Friday.'),
        q('mcq', 3, 'tense.going_to', { prompt: { en: 'A: Why are you buying paint? B: I ___ my room.', bn: 'আগে থেকে ঠিক করা।' }, options: ['will paint', 'am going to paint', 'paint'], answer: 1, whyWrong: ['আগে থেকে ঠিক — going to।', null, 'ভবিষ্যৎ বোঝায় না।'] }, 'রং কিনছে মানে ঘর রং করার কথা আগেই ভেবে রেখেছে। আগে থেকে করা পরিকল্পনায় **going to** বসে। যেমন: He is going to sell his bike.'),
        q('mcq', 3, 'tense.going_to', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['She going to leave tomorrow.', 'She is going to leave tomorrow.', 'She is going to leaves tomorrow.'], answer: 1, whyWrong: ['is লাগবে।', null, 'to-র পরে V1।'] }, '**going to** গঠনে তিনটে জিনিস লাগে: কর্তা অনুযায়ী am/is/are, তারপর going to, তারপর ক্রিয়ার মূল রূপ। যেমন: He is going to study tonight.'),
        q('fill', 1, 'tense.going_to', { prompt: { en: 'I am ___ to apply for the WBCS this year.', bn: '"আমি এ বছর WBCS-এ আবেদন করব (ঠিক করা)।"' }, accept: ['going'] }, 'আগে **am** আর পরে to apply আছে, অর্থাৎ ঠিক করে রাখা পরিকল্পনা: am **going** to। যেমন: I am going to learn driving.'),
        q('fill', 2, 'tense.going_to', { prompt: { en: 'The exam ___ on Monday. (start)', bn: '"পরীক্ষা সোমবার শুরু।"' }, accept: ['starts', 'begins'] }, 'পরীক্ষার দিন আগে থেকে সূচিতে বাঁধা। এমন সূচিতে ভবিষ্যৎ হলেও সাধারণ present বসে, The exam একটা বলে **starts**। যেমন: The match begins at seven.'),
        q('error', 2, 'tense.going_to', { prompt: TAP, segments: ['My sister', 'going to', 'join college next month.'], wrong: 1, fix: 'is going to' }, '**going to**-র আগে am/is/are না থাকলে বাক্য অসম্পূর্ণ। My sister একজন, তাই **is going to**। যেমন: My uncle is going to open a shop.'),
        q('error', 3, 'tense.going_to', { prompt: TAP, segments: ['Be careful!', 'The ladder will fall', '— it is shaking.'], wrong: 1, fix: 'The ladder is going to fall' }, 'মইটা এখনই কাঁপছে, মানে পড়ার লক্ষণ চোখের সামনে। এমন আসন্ন ঘটনায় **is going to fall** বেশি ঠিক। যেমন: Watch out! The glass is going to break.'),
        q('correct', 2, 'tense.going_to', { prompt: { en: 'Look at those clouds! It will rain.', bn: 'সবচেয়ে ভালো রূপে লেখো।' }, accept: ['Look at those clouds! It is going to rain.'] }, 'মেঘ দেখতে পাচ্ছ, তাই বৃষ্টি শুধু আন্দাজ নয়, প্রমাণ সামনে। এখানে **is going to rain** সবচেয়ে স্বাভাবিক। যেমন: Look at the sky! There is going to be a storm.'),
        q('translate', 2, 'tense.going_to', { prompt: { bn: 'দেখো, বাচ্চাটা পড়ে যাবে!' }, accept: ['Look, the child is going to fall!', 'Look, the baby is going to fall!'] }, '"দেখো" বলছ কারণ পড়ার অবস্থা চোখের সামনে। এমন এখনই ঘটতে চলা জিনিসে **is going to** + মূল ক্রিয়া। যেমন: Careful, you are going to slip!'),
        q('translate', 3, 'tense.going_to', { prompt: { bn: 'আমি পরের মাসে একটা বাইক কিনব (ঠিক করে রেখেছি)।' }, accept: ['I am going to buy a bike next month.', 'I am going to buy a motorbike next month.', 'I am going to buy a bicycle next month.'] }, '"ঠিক করে রেখেছি" মানে সিদ্ধান্ত আগেই নেওয়া। এমন পরিকল্পনায় **am going to** + মূল ক্রিয়া বসে। যেমন: I am going to join a gym next week.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'No "will" after if, when, as soon as', bn: 'If, when, as soon as-এর পরে will বসে না' },
      minutes: 12,
      concepts: ['tense.no_will_after_if'],
      learn: 'ভবিষ্যতের কথা বললেও **if, when, as soon as, before, after, until, unless** — এদের পরের অংশে **will বসে না**, বসে **present indefinite**: If it **rains** tomorrow, we **will stay** home (✗ If it will rain)। মূল অংশে will থাকে। একইভাবে: I will call you **when** I **reach** Kolkata (✗ when I will reach)।',
      why: '"If it will rain…", "When I will get the job…" — এটা Indian English-এর সবচেয়ে চেনা ভুলগুলোর একটা। পরীক্ষার error spotting-এ প্রায় প্রতি বছর আসে। বাংলায় দুই অংশেই "-ব / -লে" ভবিষ্যৎ বোঝায় বলে ইংরেজিতেও দুই অংশে will বসিয়ে ফেলি।',
      concept: `বাংলায়: "কাল বৃষ্টি **হলে** আমরা বাড়িতে **থাকব**।" "কলকাতায় **পৌঁছে** তোমাকে ফোন **করব**।"

ইংরেজিতে দুটো অংশ:
- **শর্ত / সময়ের অংশ** (if / when …) → present indefinite
- **মূল অংশ** → will + V1

If it **rains**, we **will stay** home.
I **will call** you when I **reach** Kolkata.

ভবিষ্যৎ একবারই বলা হয় — মূল অংশে।`,
      explain: `**কোন শব্দের পরে will নয়:**

| শব্দ | উদাহরণ |
|---|---|
| if | **If** it **rains**, we will stay home. |
| unless | We will miss the train **unless** we **hurry**. |
| when | I will call you **when** I **reach** Kolkata. |
| as soon as | I will inform you **as soon as** the result **comes** out. |
| before | Finish your work **before** the boss **comes**. |
| after | We will have dinner **after** father **returns**. |
| until / till | Wait here **until** I **come** back. |
| once | **Once** you **finish** the form, submit it online. |

**গঠন:** [if / when … + present] , [will + V1] — অংশ দুটো যেকোনো ক্রমে বসতে পারে; if / when অংশ আগে এলে মাঝে কমা।

**present perfect-ও চলে (শেষ হওয়ার পরে বোঝাতে):** I will call you **when** I **have finished** the work. (কাজ শেষ হলে)

**ব্যতিক্রম — when প্রশ্নে:** "When will you come?" — এখানে when প্রশ্নবাচক, তাই will ঠিক। নিয়মটা শুধু সংযোজক when-এর জন্য।

**if + will — অনুরোধে:** **If** you **will** wait a moment, I'll call the manager. (ভদ্র অনুরোধ — বিরল, পরীক্ষায় এড়িয়ে চলো)

**কৌশল:** বাক্যে if / when / as soon as / before / after / until / unless দেখলে তার পরের ক্রিয়াটা দেখো — will থাকলে মুছে present করে দাও। will শুধু মূল অংশে।

**অনুবাদের সময়:** "ফল বেরোলেই তোমাকে জানাব" — I will inform you as soon as the result comes out; "তাড়াতাড়ি না করলে ট্রেন মিস করব" — We will miss the train unless we hurry।

**পরীক্ষার ফাঁদ:** দুই অংশেই present লিখে ফেলা — If it rains, we stay home (সাধারণ সত্য হলে চলে, কিন্তু নির্দিষ্ট ভবিষ্যৎ বোঝাতে মূল অংশে will লাগবে)।`,
      rules: [
        { formula: 'If / when / as soon as / before / after / until / unless + present, … will + V1', note: 'শর্ত / সময়ের অংশে present, মূল অংশে will।' },
        { formula: 'When will you come? (question word — will is fine)', note: 'প্রশ্নবাচক when-এর পরে will চলে।' },
      ],
      examples: [
        ex('কাল বৃষ্টি হলে আমরা বাড়িতে থাকব।', 'If it rains tomorrow, we will stay home.', 'if + present — এই নিয়ম।'),
        ex('কলকাতায় পৌঁছে তোমাকে ফোন করব।', 'I will call you when I reach Kolkata.', 'when + present — এই নিয়ম।'),
        ex('ফল বেরোলেই তোমাকে জানাব।', 'I will inform you as soon as the result comes out.', 'as soon as + present — এই নিয়ম।'),
        ex('বাবা ফেরার পরে আমরা খাব।', 'We will have dinner after father returns.', 'after + present — এই নিয়ম।'),
        ex('আমি ফিরে না আসা পর্যন্ত এখানে অপেক্ষা করো।', 'Wait here until I come back.', 'until + present — এই নিয়ম।'),
        ex('তাড়াতাড়ি না করলে আমরা ট্রেন মিস করব।', 'We will miss the train unless we hurry.', 'unless + present — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'ফল বেরোলেই তোমাকে জানাব।', en: 'I will inform you as soon as the result comes out.', note: 'as soon as + present — এই নিয়ম।' },
        { bn: 'চাকরি পেলে আমি একটা বাড়ি কিনব।', en: 'If I get a job, I will buy a house.', note: 'if + present — এই নিয়ম।' },
        { bn: 'বস আসার আগে কাজটা শেষ করো।', en: 'Finish the work before the boss comes.' },
        { bn: 'তুমি পড়াশোনা না করলে পাশ করবে না।', en: 'You will not pass unless you study.' },
      ],
      rightWrong: [
        { wrong: 'If it will rain tomorrow, we will stay home.', right: 'If it rains tomorrow, we will stay home.', why: 'if-এর পরে will নয়।' },
        { wrong: 'I will call you when I will reach Kolkata.', right: 'I will call you when I reach Kolkata.', why: 'when-এর পরে will নয়।' },
        { wrong: 'Wait here until I will come back.', right: 'Wait here until I come back.', why: 'until-এর পরে will নয়।' },
      ],
      mistakes: [
        { title: 'দুই অংশেই will', body: '"চাকরি পেলে বাড়ি কিনব" → **If I will get a job, I will buy a house** ✗। শর্তের অংশে present: **If I get a job, I will buy a house.**' },
        { title: 'he / she-এর পরে s ভুলে যাওয়া', body: 'if / when অংশে present indefinite, তাই he / she / it-এর পরে s লাগবে: When the result **comes** out (✗ come), If he **calls** (✗ call)।' },
      ],
      realLife: 'অফিসে: **"I will send the file as soon as I get the approval."** বাড়িতে: **"If you leave now, you will catch the 5:30 train."** বন্ধুকে: **"Call me when you reach home."**',
      revision: [
        'if / when / as soon as / until / unless-এর পরে will নয়।',
        'ঐ অংশে present indefinite (he / she-তে s)।',
        'মূল অংশে will + V1।',
        'প্রশ্নবাচক When-এর পরে will চলে।',
      ],
      items: [
        q('mcq', 1, 'tense.no_will_after_if', { prompt: { en: 'If it ___ tomorrow, we will stay home.', bn: 'ঠিক রূপ বাছো (rain)।' }, options: ['will rain', 'rains', 'rained'], answer: 1, whyWrong: ['if-এর পরে will নয়।', null, 'এটা ভবিষ্যতের শর্ত — present।'] }, 'বৃষ্টি কালকের হলেও **If**-এর ঠিক পরের শর্তে সাধারণত will বসে না, present বসে: it **rains**। যেমন: If she calls, I will tell her.'),
        q('mcq', 1, 'tense.no_will_after_if', { prompt: { en: 'I will call you when I ___ Kolkata.', bn: 'ঠিক রূপ বাছো (reach)।' }, options: ['will reach', 'reach', 'reached'], answer: 1, whyWrong: ['when-এর পরে will নয়।', null, 'ভবিষ্যতের কথা — present।'] }, '**when**-এর পরের অংশ ভবিষ্যতের হলেও সেখানে present বসে; will থাকে অন্য অংশে। তাই I **reach**। যেমন: I will eat when I get home.'),
        q('mcq', 2, 'tense.no_will_after_if', { prompt: { en: 'I will inform you as soon as the result ___ out.', bn: 'ঠিক রূপ বাছো (come)।' }, options: ['come', 'comes', 'will come'], answer: 1, whyWrong: ['result একবচন — comes।', null, 'as soon as-এর পরে will নয়।'] }, 'as soon as-এর পরে ভবিষ্যতের কথাতেও will বসে না, present বসে; the result একবচন, তাই **comes**। যেমন: I will call as soon as he arrives.'),
        q('mcq', 2, 'tense.no_will_after_if', { prompt: { bn: 'কোন বাক্যে will ঠিক আছে?' }, options: ['When will you come back?', 'I will wait until you will come back.', 'If you will come, I will be happy.'], answer: 0, whyWrong: [null, 'until-এর পরে will নয়।', 'if-এর পরে will নয়।'] }, 'এখানে **When** দিয়ে সরাসরি প্রশ্ন করা হচ্ছে, শর্ত বা সময়ের জোড়া অংশ নয়। তাই will ঠিক আছে। যেমন: When will the result come out?'),
        q('mcq', 3, 'tense.no_will_after_if', { prompt: { en: 'We will miss the train unless we ___.', bn: 'ঠিক রূপ বাছো (hurry)।' }, options: ['will hurry', 'hurry', 'hurried'], answer: 1, whyWrong: ['unless-এর পরে will নয়।', null, 'ভবিষ্যতের শর্ত — present।'] }, '**unless** মানে "যদি না", এটাও শর্ত। শর্তের অংশে ভবিষ্যৎ বোঝালেও present বসে: we **hurry**। যেমন: He will fail unless he studies.'),
        q('mcq', 3, 'tense.no_will_after_if', { prompt: { en: 'I will call you when I ___ the work.', bn: '"কাজ শেষ হলে" (শেষ হওয়ার পরে)।' }, options: ['will finish', 'have finished', 'will have finished'], answer: 1, whyWrong: ['when-এর পরে will নয়।', null, 'when-এর পরে will নয়।'] }, 'আগে কাজ শেষ হবে, তারপর ফোন। **when**-এর পরে will বসে না; শেষ হয়ে যাওয়া বোঝাতে **have finished**। যেমন: I will leave when I have eaten.'),
        q('fill', 1, 'tense.no_will_after_if', { prompt: { en: 'If I ___ a job, I will buy a house. (get)', bn: '"চাকরি পেলে আমি বাড়ি কিনব।"' }, accept: ['get'] }, '"পেলে" একটা শর্ত। **If**-এর অংশে will বসে না, present বসে, আর I-এর সঙ্গে **get**। যেমন: If I save money, I will buy a bike.'),
        q('fill', 2, 'tense.no_will_after_if', { prompt: { en: 'Finish the work before the boss ___. (come)', bn: '"বস আসার আগে কাজটা শেষ করো।"' }, accept: ['comes', 'arrives'] }, '**before**-এর পরের ভবিষ্যৎ ঘটনায় will বসে না, present বসে। the boss একজন, তাই **comes**। যেমন: Lock the door before she leaves.'),
        q('error', 2, 'tense.no_will_after_if', { prompt: TAP, segments: ['If it will rain', 'tomorrow,', 'the match will be cancelled.'], wrong: 0, fix: 'If it rains' }, 'ম্যাচ বাতিল হওয়া নির্ভর করছে বৃষ্টির উপর, তাই এটা শর্ত। **If**-এর অংশে will rain নয়, **rains**। যেমন: If the bus is late, we will walk.'),
        q('error', 3, 'tense.no_will_after_if', { prompt: TAP, segments: ['I will not leave', 'until the doctor', 'will arrive.'], wrong: 2, fix: 'arrives' }, '**until** মানে "যতক্ষণ না"। তার পরের অংশে ভবিষ্যৎ হলেও will বসে না, the doctor **arrives**। যেমন: Wait here until I return.'),
        q('correct', 2, 'tense.no_will_after_if', { prompt: { en: 'I will call you when I will reach Kolkata.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I will call you when I reach Kolkata.', 'I will call you after I reach Kolkata.', 'I will call you once I reach Kolkata.'] }, '**when**-এর পরের অংশে will বসে না। ভবিষ্যৎটা I will call-ই বুঝিয়ে দিচ্ছে, তাই when I **reach**। যেমন: I will pay when the work is over.'),
        q('translate', 2, 'tense.no_will_after_if', { prompt: { bn: 'চাকরি পেলে আমি একটা বাড়ি কিনব।' }, accept: ['If I get a job, I will buy a house.', 'I will buy a house if I get a job.', 'When I get a job, I will buy a house.'] }, 'if-এর অংশে will বসে না, present বসে (**get**); মূল অংশে will buy। যেমন: If it rains, I will stay home.'),
        q('translate', 3, 'tense.no_will_after_if', { prompt: { bn: 'ফল বেরোলেই তোমাকে জানাব।' }, accept: ['I will inform you as soon as the result comes out.', 'I will let you know as soon as the result comes out.', 'As soon as the result comes out, I will inform you.', 'I will tell you as soon as the result comes out.', 'I will inform you as soon as the result is out.', 'I will let you know as soon as the result is published.', 'I will inform you as soon as the result is published.'] }, '"বেরোলেই" মানে **as soon as**। তার পরের অংশে present (result **comes** out), আর জানানোর অংশে will। যেমন: I will start as soon as she arrives.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'From Bengali "korbo" to English, and common traps', bn: 'বাংলা "করব" থেকে ইংরেজি, আর সাধারণ ফাঁদ' },
      minutes: 12,
      concepts: ['tense.future_simple', 'tense.going_to'],
      learn: 'বাংলার "**-ব / -বে / -বেন**" প্রায় সবসময় will + V1, তবে পাঁচ জায়গায় অন্য রূপ: (১) **"-লে" অংশ** (বৃষ্টি হলে) — present; (২) **আগে থেকে ঠিক করা** — going to; (৩) **সূচি** — present indefinite; (৪) **প্রস্তাব** "দেব কি?" — Shall I; (৫) **"করতে হবে"** — have to / must (L1-12), will নয়।',
      why: 'বাংলায় একটাই "-ব" রূপ অনেক রকম ভাব বোঝায়, তাই অনুবাদে সব জায়গায় will বসানো সবচেয়ে চেনা অভ্যাস। এই অংশে বাংলার সাধারণ ভবিষ্যৎ বাক্যগুলো ধরে ধরে ঠিক ইংরেজি রূপ মেলানো হবে — যা লিখিত পরীক্ষার অনুবাদে সরাসরি কাজে লাগে।',
      concept: `বাংলায় সব ভবিষ্যতে "-ব":
- আমি যা**ব** → I **will go** ✓
- বৃষ্টি হ**লে** যা**ব** না → I **won't go** if it **rains** (হলে → present)
- আমাকে যেতে **হবে** → I **have to** go (হবে → have to)
- চা করে **দেব**? → **Shall I** make tea?

তাই "-ব" দেখলে আগে বাক্যের ভাবটা ধরো।`,
      explain: `**বাংলা → ইংরেজি ছক:**

| বাংলা | ইংরেজি | উদাহরণ |
|---|---|---|
| করব (সাধারণ) | will + V1 | আমি কাল আসব — I **will come** tomorrow. |
| করব (ঠিক করে রেখেছি) | going to + V1 | এ বছর বিয়ে করব — I **am going to** get married this year. |
| … হলে করব | if + present, will | পাশ করলে মিষ্টি খাওয়াব — If I **pass**, I **will treat** you. |
| দেব কি? / করব কি? | Shall I …? | জল এনে দেব? — **Shall I** bring water? |
| করতে হবে | have to / must + V1 | কাল যেতে হবে — I **have to** go tomorrow. |
| হবে (অনুমান) | will be / must be | সে এখন বাড়িতে থাকবে — He **must be** at home now. |
| ছাড়বে (সূচি) | present indefinite | ট্রেন আটটায় ছাড়বে — The train **leaves** at eight. |

**"হবে" — তিন মানে:**
- ভবিষ্যৎ: "কাল ছুটি হবে" — There **will be** a holiday tomorrow.
- বাধ্যতা: "আমাকে যেতে হবে" — I **have to** go.
- অনুমান: "এখন ন'টা হবে" — It **must be** nine now.

**সম্মানসূচক "-বেন":** "বাবা কাল ফিরবেন" — Father **will return** tomorrow (will সবার জন্য এক)।

**কৌশল:** বাংলা ভবিষ্যৎ বাক্য দেখলে — "-লে / যদি" আছে? → সেই অংশ present। "হবে" বাধ্যতা? → have to। "দেব কি?" → Shall I। আগে থেকে ঠিক করা? → going to। বাকি → will।

**পরীক্ষার ফাঁদ:** "আমাকে কাল অফিস যেতে হবে" → **I will have to go** (চলে, ভবিষ্যতের বাধ্যতা) বা **I have to go** (চলে); কিন্তু **I will go to office compulsorily** — অস্বাভাবিক। "হবে" দেখে will বসানোর আগে ভাবো — বাধ্যতা নাকি ভবিষ্যৎ।`,
      rules: [
        { formula: 'করব → will + V1 · হলে করব → if + present, will + V1', note: 'সাধারণ ভবিষ্যৎ will; শর্তের অংশে present।' },
        { formula: 'করতে হবে → have to / must + V1 · দেব কি? → Shall I …?', note: 'বাধ্যতায় have to; প্রস্তাবে Shall I।' },
      ],
      examples: [
        ex('আমি কাল আসব।', 'I will come tomorrow.', 'সাধারণ ভবিষ্যৎ।'),
        ex('পাশ করলে মিষ্টি খাওয়াব।', 'If I pass, I will treat you to sweets.', 'হলে — present।'),
        ex('জল এনে দেব?', 'Shall I bring some water?', 'প্রস্তাব — Shall I।'),
        ex('আমাকে কাল যেতে হবে।', 'I have to go tomorrow.', 'বাধ্যতা — have to।'),
        ex('সে এখন বাড়িতে থাকবে।', 'He must be at home now.', 'অনুমান — must be।'),
        ex('বাবা কাল ফিরবেন।', 'Father will return tomorrow.', 'সম্মানসূচক হলেও will।'),
      ],
      translate: [
        { bn: 'আমাকে কাল অফিস যেতে হবে।', en: 'I have to go to the office tomorrow.', note: 'বাধ্যতা — have to।' },
        { bn: 'পাশ করলে আমি তোমাকে মিষ্টি খাওয়াব।', en: 'If I pass, I will treat you to sweets.', note: 'হলে — present।' },
        { bn: 'কাল ছুটি থাকবে।', en: 'There will be a holiday tomorrow.' },
        { bn: 'চা করে দেব?', en: 'Shall I make tea?' },
      ],
      rightWrong: [
        { wrong: 'If I will pass, I will give you a treat.', right: 'If I pass, I will give you a treat.', why: 'হলে — if + present।' },
        { wrong: 'Will I bring some water?', right: 'Shall I bring some water?', why: 'প্রস্তাবে Shall I।' },
        { wrong: 'Father will returns tomorrow.', right: 'Father will return tomorrow.', why: 'will-এর পরে V1।' },
      ],
      mistakes: [
        { title: '"হবে" মানেই will', body: '"আমাকে যেতে হবে" → **I will go** ✗ (মানে দাঁড়ায় "আমি যাব")। বাধ্যতা: **I have to go** / **I must go**। "এখন ন\'টা হবে" → **It must be nine** (অনুমান)।' },
        { title: '"-লে" অংশে will', body: '"বৃষ্টি হলে", "চাকরি পেলে", "সে এলে" — এই অংশগুলো if / when-এর অংশ, তাই present: **If it rains, If I get a job, When he comes**।' },
      ],
      realLife: 'অফিসে: **"I have to submit the report tomorrow. If I finish early, I\'ll leave at five."** বাড়িতে: **"Shall I bring anything from the market?"**',
      revision: [
        'করব → will + V1।',
        '-লে / যদি অংশ → present।',
        'করতে হবে → have to / must।',
        'দেব কি? → Shall I …?',
      ],
      items: [
        q('mcq', 1, 'tense.future_simple', { prompt: { bn: '"বাবা কাল ফিরবেন।" — কোনটি ঠিক?' }, options: ['Father will returns tomorrow.', 'Father will return tomorrow.', 'Father return tomorrow.'], answer: 1, whyWrong: ['will-এর পরে V1।', null, 'will লাগবে, আর s।'] }, '"ফিরবেন" ভবিষ্যৎ, তাই **will** লাগবে, আর তার পরে ক্রিয়ার মূল রূপ; সম্মান বা একজন কর্তা বলে s বসে না। যেমন: Mother will cook tomorrow.'),
        q('mcq', 1, 'tense.future_simple', { prompt: { bn: '"জল এনে দেব?" — কোনটি ঠিক?' }, options: ['Will I bring some water?', 'Shall I bring some water?', 'Do I bring some water?'], answer: 1, whyWrong: ['প্রস্তাবে Shall I।', null, 'প্রস্তাবে do নয়।'] }, '"এনে দেব?" মানে তুমি নিজে থেকে সাহায্য করতে চাইছ। এমন প্রস্তাবের প্রশ্নে **Shall I** বসে। যেমন: Shall I switch on the fan?'),
        q('mcq', 2, 'tense.future_simple', { prompt: { bn: '"আমাকে কাল যেতে হবে।" — কোনটি ঠিক?' }, options: ['I will go tomorrow.', 'I have to go tomorrow.', 'I am go tomorrow.'], answer: 1, whyWrong: ['এর মানে "যাব" — বাধ্যতা নেই।', null, 'am go হয় না।'] }, '"যেতে হবে" মানে বাধ্য, শুধু "যাব" নয়। বাধ্যতা বোঝাতে **have to** + মূল ক্রিয়া বসে। যেমন: I have to pay the bill today.'),
        q('mcq', 2, 'tense.future_simple', { prompt: { bn: '"পাশ করলে মিষ্টি খাওয়াব।" — কোনটি ঠিক?' }, options: ['If I will pass, I will give sweets.', 'If I pass, I will give sweets.', 'If I pass, I give sweets.'], answer: 1, whyWrong: ['if-এর পরে will নয়।', null, 'মূল অংশে will লাগবে।'] }, 'শর্তের অংশে present (**pass**), ফলের অংশে will give; if-এর পরে will নয়। যেমন: If you call, I will come.'),
        q('mcq', 3, 'tense.future_simple', { prompt: { bn: '"সে এখন বাড়িতে থাকবে (আমার অনুমান)।" — কোনটি সবচেয়ে ভালো?' }, options: ['He will stay at home now.', 'He must be at home now.', 'He is staying at home now.'], answer: 1, whyWrong: ['এর মানে "থেকে যাবে"।', null, 'এটা অনুমান নয়, তথ্য।'] }, 'বাংলার "থাকবে" এখানে ভবিষ্যৎ নয়, এখনকার জোরালো অনুমান। এমন অনুমানে **must be** বসে। যেমন: She has worked all day; she must be tired.'),
        q('mcq', 3, 'tense.going_to', { prompt: { bn: '"আমি এ বছর বিয়ে করব — ঠিক হয়ে গেছে।" — কোনটি সবচেয়ে ভালো?' }, options: ['I will marry this year.', 'I am going to get married this year.', 'I marry this year.'], answer: 1, whyWrong: ['আগে থেকে ঠিক — going to ভালো।', null, 'ভবিষ্যৎ বোঝায় না।'] }, '"ঠিক হয়ে গেছে" মানে পরিকল্পনা আগেই পাকা। এমন ভবিষ্যতে হঠাৎ সিদ্ধান্তের will-এর চেয়ে **am going to** ভালো। যেমন: We are going to shift next month.'),
        q('fill', 1, 'tense.future_simple', { prompt: { en: 'There ___ be a holiday tomorrow.', bn: '"কাল ছুটি থাকবে।"' }, accept: ['will'] }, 'tomorrow ভবিষ্যৎ, আর পরে **be** আছে। "থাকবে" বলতে There **will** be। যেমন: There will be a meeting on Monday.'),
        q('fill', 2, 'tense.future_simple', { prompt: { en: 'I ___ to go to the office tomorrow.', bn: '"আমাকে কাল অফিস যেতে হবে।"' }, accept: ['have'] }, '"যেতে হবে" বাধ্যতা। ফাঁকের পরে to go আছে, তাই I-এর সঙ্গে **have** to। যেমন: I have to finish this tonight.'),
        q('error', 2, 'tense.future_simple', { prompt: TAP, segments: ['If he will come', 'to the party,', 'I will be happy.'], wrong: 0, fix: 'If he comes' }, '"যদি সে আসে" একটা শর্ত। বাংলায় ভবিষ্যৎ মনে হলেও **If**-এর অংশে will বসে না: If he **comes**। যেমন: If Rina asks, I will help.'),
        q('error', 3, 'tense.future_simple', { prompt: TAP, segments: ['Will I', 'switch on the fan', 'for you?'], wrong: 0, fix: 'Shall I' }, 'পাখা চালিয়ে দেওয়ার প্রস্তাব দিচ্ছ। নিজের সম্পর্কে প্রস্তাবের প্রশ্নে Will I নয়, **Shall I** বসে। যেমন: Shall I close the door for you?'),
        q('correct', 2, 'tense.future_simple', { prompt: { en: 'If I will pass, I will give you a treat.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['If I pass, I will give you a treat.', 'I will give you a treat if I pass.'] }, '"পাস করলে" একটা শর্ত, তাই **If**-এর অংশে will বাদ: If I **pass**। খাওয়ানোর অংশে will থাকবে। যেমন: If he wins, we will celebrate.'),
        q('translate', 2, 'tense.future_simple', { prompt: { bn: 'কাল ছুটি থাকবে।' }, accept: ['There will be a holiday tomorrow.', 'Tomorrow will be a holiday.', 'It will be a holiday tomorrow.'] }, '"থাকবে" মানে একটা কিছু হবে বা থাকবে, তাই **There will be** দিয়ে শুরু করা যায়; শুধু There will holiday হয় না। যেমন: There will be a test next week.'),
        q('translate', 3, 'tense.future_simple', { prompt: { bn: 'আমাকে কাল অফিস যেতে হবে।' }, accept: ['I have to go to the office tomorrow.', 'I have to go to office tomorrow.', 'I will have to go to the office tomorrow.', 'I will have to go to office tomorrow.', 'I must go to the office tomorrow.', 'I must go to office tomorrow.'] }, '"যেতে হবে" বাধ্যতার কথা, তাই **have to** (বা will have to) + go। শুধু will go বললে বাধ্যতা হারিয়ে যায়। যেমন: I have to meet the manager today.'),
      ],
    }),
  ],
};
