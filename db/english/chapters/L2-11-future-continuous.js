'use strict';

/**
 * L2-11 Future Continuous Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: meaning (in progress at a future moment, routine future, polite questions about plans), will be + -ing in
 * all four sentence forms, vs will + V1, Bengali "তখন করতে থাকব / করছি থাকব" and its traps.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-11-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-11',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'ভবিষ্যতের কোনো মুহূর্তে যে কাজ চলতে থাকবে — "কাল এই সময় আমি ট্রেনে যাচ্ছি থাকব / পরীক্ষা দিতে থাকব" — ইংরেজিতে will be + -ing। চার রূপ, ভদ্রভাবে কারও পরিকল্পনা জানতে চাওয়া, will + V1-এর সঙ্গে পার্থক্য, আর বাংলা থেকে অনুবাদ।',
    en: 'Actions in progress at a future moment: will be + -ing, polite questions about plans, and how it differs from will + V1.',
  },
  prerequisites: ['L2-10'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'When to use the future continuous', bn: 'Future Continuous কখন ব্যবহার করব' },
      minutes: 12,
      concepts: ['tense.future_continuous'],
      learn: 'Future continuous (ঘটমান ভবিষ্যৎ): **কর্তা + will be + V-ing**। ব্যবহার: (১) **ভবিষ্যতের নির্দিষ্ট মুহূর্তে কাজ চলতে থাকবে** — At ten tomorrow, I **will be writing** my exam; (২) **স্বাভাবিক নিয়মে যা ঘটবেই** — I **will be passing** the post office, so I can post your letter; (৩) **ভদ্রভাবে পরিকল্পনা জানতে চাওয়া** — **Will** you **be using** the car tonight?',
      why: 'পরীক্ষার দিন, যাত্রা, মিটিং — "কাল এই সময় আমি কী করতে থাকব" বলার জন্য এই tense। ভদ্র প্রশ্ন "Will you be coming to the meeting?" অফিসের ইংরেজিতে খুব চলে — "Will you come?"-এর চেয়ে কম চাপ দেয়। পরীক্ষায় "at this time tomorrow" দেখলেই এই tense।',
      concept: `বাংলায় ভবিষ্যতের চলমান কাজ বলতে আমরা বলি — "কাল এই সময় আমি ট্রেনে **থাকব**, যা**চ্ছি**"; "দশটায় আমি পরীক্ষা **দিতে থাকব**"।

ইংরেজিতে: **will be + V-ing**
- At this time tomorrow, I **will be travelling** by train.
- At ten, I **will be writing** my exam.

ভাবটা: ভবিষ্যতের একটা মুহূর্তে থেমে দেখলে কাজটা চলমান অবস্থায় থাকবে।`,
      explain: `**তিনটে ব্যবহার:**

| ব্যবহার | উদাহরণ |
|---|---|
| ভবিষ্যতের মুহূর্তে চলমান | At ten tomorrow, I **will be writing** my exam. |
| স্বাভাবিক নিয়মে ঘটবে (আলাদা পরিকল্পনা নয়) | I **will be passing** the post office anyway. |
| ভদ্রভাবে পরিকল্পনা জানতে চাওয়া | **Will** you **be using** the car tonight? |

**সংকেত শব্দ:** at this time tomorrow, at 10 a.m. tomorrow, this time next week, from 6 to 8 tomorrow, when you arrive (ভবিষ্যৎ)।

**চলমান কাজ + ঘটনা (ভবিষ্যতে):** When you **arrive**, I **will be cooking** dinner. (তুমি পৌঁছনোর সময় রান্না চলবে) — when অংশে present (L2-10)।

**ভদ্র প্রশ্ন — তুলনা:**
- **Will you come** to the meeting? (অনুরোধ বা চাপের মতো শোনাতে পারে)
- **Will you be coming** to the meeting? (শুধু পরিকল্পনা জানতে চাওয়া — নরম)

**stative verb-এ নয়:** ✗ I will be knowing → ✓ I **will know** the result tomorrow।

**কৌশল:** বাক্যে ভবিষ্যতের একটা নির্দিষ্ট মুহূর্ত আছে আর কাজটা সেই মুহূর্তে চলবে? → will be + -ing। কাজটা সেই মুহূর্তে শুরু বা শেষ হবে? → will + V1।

**অনুবাদের সময়:** "কাল এই সময় আমরা দিঘার সমুদ্রে স্নান করতে থাকব" — At this time tomorrow, we will be bathing in the sea at Digha; "তুমি এলে আমি রান্না করতে থাকব" — When you come, I will be cooking।

**পরীক্ষার ফাঁদ:** at this time tomorrow-র সঙ্গে will + V1 — At this time tomorrow, I will travel ✗। মুহূর্তে চলমান বোঝাতে will be travelling।`,
      rules: [
        { formula: 'at this time tomorrow / at 10 tomorrow → will be + V-ing', note: 'ভবিষ্যতের মুহূর্তে চলবে — will be + -ing।' },
        { formula: 'Will you be + V-ing …? (polite question about plans)', note: 'পরিকল্পনা জানতে ভদ্র প্রশ্ন।' },
      ],
      examples: [
        ex('কাল দশটায় আমি পরীক্ষা দিতে থাকব।', 'At ten tomorrow, I will be writing my exam.', 'মুহূর্তে চলমান।'),
        ex('কাল এই সময় আমরা ট্রেনে যাচ্ছি থাকব।', 'At this time tomorrow, we will be travelling by train.', 'at this time tomorrow — এই নিয়ম।'),
        ex('তুমি পৌঁছনোর সময় আমি রান্না করতে থাকব।', 'When you arrive, I will be cooking dinner.', 'চলমান + ঘটনা।'),
        ex('আমি তো ডাকঘরের পাশ দিয়েই যাব।', 'I will be passing the post office anyway.', 'স্বাভাবিক নিয়মে।'),
        ex('তুমি কি আজ রাতে গাড়িটা ব্যবহার করবে?', 'Will you be using the car tonight?', 'ভদ্র প্রশ্ন।'),
        ex('পরের সপ্তাহে এই সময় আমি দার্জিলিঙে ঘুরতে থাকব।', 'This time next week, I will be touring Darjeeling.', 'this time next week — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'কাল এই সময় আমরা ট্রেনে থাকব।', en: 'At this time tomorrow, we will be travelling by train.', note: 'মুহূর্তে চলমান।' },
        { bn: 'তুমি কি মিটিংয়ে আসছ?', en: 'Will you be coming to the meeting?', note: 'ভদ্র প্রশ্ন।' },
        { bn: 'তুমি এলে আমি পড়তে থাকব।', en: 'When you come, I will be studying.' },
        { bn: 'রাত আটটায় আমরা খেতে থাকব।', en: 'At eight tonight, we will be having dinner.' },
      ],
      rightWrong: [
        { wrong: 'At this time tomorrow, I will travel to Delhi.', right: 'At this time tomorrow, I will be travelling to Delhi.', why: 'মুহূর্তে চলমান — will be + -ing।' },
        { wrong: 'When you will arrive, I will be cooking.', right: 'When you arrive, I will be cooking.', why: 'when-এর পরে will নয়।' },
        { wrong: 'I will be knowing the result tomorrow.', right: 'I will know the result tomorrow.', why: 'know — -ing নয়।' },
      ],
      mistakes: [
        { title: 'ভবিষ্যতের মুহূর্তে will + V1', body: '**At 10 a.m. tomorrow, I will sit for the exam** — মানে দাঁড়ায় দশটায় বসব (শুরু)। চলমান বোঝাতে: **I will be sitting for the exam**।' },
        { title: 'when অংশেও continuous / will', body: '**When you will be arriving, I will be cooking** — when অংশে present: **When you arrive, I will be cooking.**' },
      ],
      realLife: 'অফিসে: **"Will you be attending the training on Monday?"** পরিবারকে: **"Don\'t call me at eleven — I will be writing my exam."** বন্ধুকে: **"This time next week, I will be relaxing in Puri."**',
      revision: [
        'ভবিষ্যতের মুহূর্তে চলবে — will be + -ing।',
        'at this time tomorrow — প্রধান সংকেত।',
        'Will you be + -ing? — ভদ্র প্রশ্ন।',
        'when অংশে present; stative-এ নয়।',
      ],
      items: [
        q('mcq', 1, 'tense.future_continuous', { prompt: { en: 'At ten tomorrow, I ___ my exam.', bn: '"কাল দশটায় আমি পরীক্ষা দিতে থাকব।"' }, options: ['will write', 'will be writing', 'am writing'], answer: 1, whyWrong: ['মুহূর্তে চলমান — will be + -ing।', null, 'এটা এখনকার কথা।'] }, '**At ten tomorrow** ভবিষ্যতের একটা নির্দিষ্ট মুহূর্ত, তখন পরীক্ষা চলতে থাকবে। তাই **will be writing**। যেমন: At noon tomorrow, she will be flying to Mumbai.'),
        q('mcq', 1, 'tense.future_continuous', { prompt: { bn: '"কাল এই সময় আমি অফিসে কাজ করতে থাকব" — কোন গঠন লাগবে?' }, options: ['will + V1', 'will be + V-ing', 'will have + V3'], answer: 1, whyWrong: ['এটা future indefinite।', null, 'এটা future perfect।'] }, '"কাল এই সময়" আর "করতে থাকব" মানে ভবিষ্যতের মুহূর্তে কাজ চলবে। তার গঠন **will be + -ing**। যেমন: This time tomorrow, I will be sleeping.'),
        q('mcq', 2, 'tense.future_continuous', { prompt: { en: 'When you ___, I will be cooking dinner.', bn: 'ঠিক রূপ বাছো (arrive)।' }, options: ['will arrive', 'arrive', 'will be arriving'], answer: 1, whyWrong: ['when-এর পরে will নয়।', null, 'when-এর পরে will নয়।'] }, '**When**-এর পরের অংশ ভবিষ্যতের হলেও সেখানে will বসে না, present বসে: you **arrive**। যেমন: When he returns, we will be waiting.'),
        q('mcq', 2, 'tense.future_continuous', { prompt: { bn: 'কোনটি সবচেয়ে ভদ্র প্রশ্ন (শুধু পরিকল্পনা জানতে)?' }, options: ['Will you come to the meeting?', 'Will you be coming to the meeting?', 'You come to the meeting?'], answer: 1, whyWrong: ['অনুরোধের মতো শোনায়।', null, 'অসম্পূর্ণ প্রশ্ন।'] }, 'শুধু পরিকল্পনা জানতে চাইলে **Will you be + -ing** সবচেয়ে ভদ্র, কারণ এতে অনুরোধ বা চাপ শোনায় না। যেমন: Will you be using the car tonight?'),
        q('mcq', 3, 'tense.future_continuous', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I will be knowing the result tomorrow.', 'I will know the result tomorrow.', 'I will knowing the result tomorrow.'], answer: 1, whyWrong: ['know — -ing নয়।', null, 'be বাদ, আর know -ing নয়।'] }, '**know** কোনো চলমান কাজ নয়, জানার অবস্থা; এমন ক্রিয়ায় সাধারণত -ing হয় না। তাই **will know**। যেমন: She will understand it soon.'),
        q('mcq', 3, 'tense.future_continuous', { prompt: { en: 'Don\'t call me at eleven — I ___ a meeting.', bn: '"এগারোটায় আমি মিটিংয়ে থাকব (চলবে)।"' }, options: ['will attend', 'will be attending', 'attended'], answer: 1, whyWrong: ['মুহূর্তে চলমান — continuous ভালো।', null, 'ভবিষ্যতের কথা।'] }, 'এগারোটার সময় মিটিং চলতে থাকবে বলেই ফোন করতে বারণ। ভবিষ্যতের মুহূর্তে চলমান কাজে **will be attending**। যেমন: Don\'t visit at two, I will be sleeping.'),
        q('fill', 1, 'tense.future_continuous', { prompt: { en: 'At this time tomorrow, we will ___ travelling by train.', bn: '"কাল এই সময় আমরা ট্রেনে থাকব।"' }, accept: ['be'] }, 'আগে **will** আর পরে travelling আছে, মাঝে **be** লাগবে। শুধু will travelling হয় না। যেমন: At midnight, he will be working.'),
        q('fill', 2, 'tense.future_continuous', { prompt: { en: 'This time next week, I will be ___ Darjeeling. (tour)', bn: '"পরের সপ্তাহে এই সময় দার্জিলিঙে ঘুরতে থাকব।"' }, accept: ['touring', 'visiting', 'exploring'] }, 'আগে **will be** আছে আর "ঘুরতে থাকব" চলমান কাজ, তাই ক্রিয়ায় -ing: tour → **touring**। যেমন: Next Sunday, we will be visiting Puri.'),
        q('error', 2, 'tense.future_continuous', { prompt: TAP, segments: ['At this time tomorrow,', 'I will travel', 'to Delhi.'], wrong: 1, fix: 'I will be travelling' }, '**At this time tomorrow** মানে ঠিক ওই মুহূর্তে যাত্রা চলবে। তাই will travel নয়, **will be travelling**। যেমন: At this time next week, I will be resting.'),
        q('error', 3, 'tense.future_continuous', { prompt: TAP, segments: ['When you will arrive,', 'I will be waiting', 'at the gate.'], wrong: 0, fix: 'When you arrive,' }, '**When**-এর পরের অংশে will বসে না। ভবিষ্যতের ভাবটা I will be waiting-ই দিচ্ছে, তাই When you **arrive**। যেমন: When the bell rings, I will be standing outside.'),
        q('correct', 2, 'tense.future_continuous', { prompt: { en: 'At this time tomorrow, I will travel to Delhi.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['At this time tomorrow, I will be travelling to Delhi.', 'At this time tomorrow, I will be traveling to Delhi.'] }, 'কাল **ঠিক এই সময়ে** যাত্রার মাঝখানে থাকবে, তাই চলমান রূপ **will be travelling**। যেমন: At this time tomorrow, she will be teaching.'),
        q('translate', 2, 'tense.future_continuous', { prompt: { bn: 'তুমি এলে আমি পড়তে থাকব।' }, accept: ['When you come, I will be studying.', 'I will be studying when you come.', 'When you come, I will be reading.', 'I will be reading when you come.'] }, 'when-এর পরে present (come), আর তখন চলতে থাকা কাজে **will be studying**। যেমন: When you call, I will be sleeping.'),
        q('translate', 3, 'tense.future_continuous', { prompt: { bn: 'রাত আটটায় আমরা খেতে থাকব।' }, accept: ['At eight tonight, we will be having dinner.', 'We will be having dinner at eight tonight.', 'At eight tonight, we will be eating.', 'We will be eating at eight tonight.', 'At 8 tonight, we will be having dinner.'] }, '"রাত আটটায় খেতে থাকব" মানে ওই মুহূর্তে খাওয়া চলবে, তাই **will be having** বা will be eating। যেমন: At nine, they will be playing cards.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Form: will be + -ing in all four sentence types', bn: 'গঠন: will be + -ing — হ্যাঁ, না, প্রশ্ন, WH' },
      minutes: 10,
      concepts: ['tense.future_continuous'],
      learn: 'গঠন: **কর্তা + will be + V-ing** — সব কর্তার সঙ্গে একই। না-বাচক: **will not (won\'t) be + V-ing**। প্রশ্ন: **Will + কর্তা + be + V-ing?** WH: **WH + will + কর্তা + be + V-ing?** তিন টুকরো — will, be, -ing — একটাও বাদ যায় না, আর be কখনো is / are হয় না।',
      why: '"I will working", "She will is coming", "Will be you waiting?" — গঠনের তিনটে টুকরোর কোনো একটা বাদ পড়া বা ভুল জায়গায় বসা এই tense-এর সবচেয়ে চেনা ভুল। প্রশ্নে শুধু will সামনে যায়, be থাকে কর্তার পরে — এটা অভ্যাস হলে আর ভুল হয় না।',
      concept: `বাংলায় "করতে থাকব / -ছি থাকব" — একটা ক্রিয়ারূপ।

ইংরেজিতে তিন টুকরো, এই ক্রমে:
১. **will**
২. **be** (কখনো am / is / are নয়)
৩. **V-ing**

I **will be waiting**. She **will be waiting**. They **will be waiting**.

প্রশ্নে: **Will** she **be waiting**? — শুধু will সামনে।`,
      explain: `**চার রূপ (ক্রিয়া: wait):**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + will be + V-ing | She **will be waiting** at the gate. |
| না-বাচক | কর্তা + will **not** be + V-ing | She **will not be waiting** at the gate. |
| প্রশ্ন | **Will** + কর্তা + be + V-ing? | **Will** she **be waiting** at the gate? |
| WH প্রশ্ন | WH + will + কর্তা + be + V-ing? | **Where will** she **be waiting**? |

**ছোট উত্তর:** Will you be using the car? — **Yes, I will.** / **No, I won't.**

**be-র জায়গায় is / are নয়:** will-এর পরে be-র মূল রূপ: ✗ She will **is** coming → ✓ She will **be** coming।

**সংক্ষেপ:** I'll be, she'll be, won't be।

**কৌশল:** লেখার পরে তিনটে টুকরো গুনে নাও — will, be, -ing। প্রশ্নে শুধু will সামনে যায়।

**অনুবাদের সময়:** "তুমি কাল কোথায় থাকবে?" — Where will you be staying tomorrow?; "আমি কাল অফিসে কাজ করব না" (চলমান অর্থে) — I won't be working in the office tomorrow; "সে কি তোমার জন্য অপেক্ষা করবে?" — Will she be waiting for you?

**পরীক্ষার ফাঁদ:** be বাদ পড়ে গেলে বাক্যটা ভুল — I will working tomorrow ✗। আবার be-র পরে V1 — I will be work ✗। will be + -ing, তিনটে একসঙ্গে।

**ছোট্ট অনুশীলন:** রোজ রাতে কালকের তিনটে সময় বেছে লেখো — At 9 a.m. tomorrow, I will be …; At 2 p.m. …; At 8 p.m. …

**মনে রাখার উপায়:** present continuous-এর am / is / are-কে "will be" দিয়ে বদলে দিলেই future continuous: I am waiting → I will be waiting; Is she coming? → Will she be coming?`,
      rules: [
        { formula: 'subject + will be + V-ing', note: 'তিন টুকরো — will, be, -ing।' },
        { formula: 'Will + subject + be + V-ing?', note: 'প্রশ্নে শুধু will কর্তার আগে।' },
      ],
      examples: [
        ex('সে গেটে অপেক্ষা করবে।', 'She will be waiting at the gate.', 'will be + -ing — এই নিয়ম।'),
        ex('সে গেটে অপেক্ষা করবে না।', 'She will not be waiting at the gate.', 'will not be — এই নিয়ম।'),
        ex('সে কি গেটে অপেক্ষা করবে?', 'Will she be waiting at the gate?', 'Will + কর্তা + be।'),
        ex('সে কোথায় অপেক্ষা করবে?', 'Where will she be waiting?', 'WH + will + কর্তা + be।'),
        ex('তুমি কাল কোথায় থাকবে?', 'Where will you be staying tomorrow?', 'WH প্রশ্ন।'),
        ex('আমি কাল অফিসে কাজ করব না।', 'I won\'t be working in the office tomorrow.', 'won\'t be — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'তুমি কাল কোথায় থাকবে?', en: 'Where will you be staying tomorrow?', note: 'WH + will + কর্তা + be।' },
        { bn: 'সে কি তোমার জন্য অপেক্ষা করবে?', en: 'Will she be waiting for you?', note: 'Will + কর্তা + be।' },
        { bn: 'আমরা সারা দিন কাজ করব।', en: 'We will be working all day.' },
        { bn: 'বাচ্চারা তখন ঘুমোবে।', en: 'The children will be sleeping then.' },
      ],
      rightWrong: [
        { wrong: 'I will working tomorrow.', right: 'I will be working tomorrow.', why: 'be বাদ দেওয়া যায় না।' },
        { wrong: 'She will is coming.', right: 'She will be coming.', why: 'will-এর পরে be।' },
        { wrong: 'Will be you waiting?', right: 'Will you be waiting?', why: 'প্রশ্নে শুধু will সামনে।' },
      ],
      mistakes: [
        { title: 'be-র জায়গায় is / am / are', body: '**He will is playing, They will are coming** — ভুল। will-এর পরে সবসময় **be**: He will **be** playing, They will **be** coming।' },
        { title: 'প্রশ্নে be-কেও সামনে টানা', body: '**Will be you coming? Will be she staying?** — ভুল। **Will you be coming? Will she be staying?**' },
      ],
      realLife: 'অফিসে: **"Where will you be staying during the training?" — "I\'ll be staying at the guest house."** বাড়িতে: **"Will you be eating at home tonight?"**',
      revision: [
        'কর্তা + will be + -ing।',
        'be কখনো is / are নয়।',
        'প্রশ্ন: Will + কর্তা + be + -ing?',
        'না-বাচক: won\'t be + -ing।',
      ],
      items: [
        q('mcq', 1, 'tense.future_continuous', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I will working tomorrow.', 'I will be working tomorrow.', 'I will be work tomorrow.'], answer: 1, whyWrong: ['be লাগবে।', null, 'be-র পরে -ing।'] }, 'চলমান ভবিষ্যতের গঠনে তিনটে অংশই লাগে: **will**, **be**, তারপর ক্রিয়া + -ing। যেমন: She will be cooking at seven.'),
        q('mcq', 1, 'tense.future_continuous', { prompt: { en: 'She will ___ coming tomorrow.', bn: 'ঠিক শব্দ বাছো।' }, options: ['is', 'be', 'being'], answer: 1, whyWrong: ['will-এর পরে is নয়।', null, 'will-এর পরে being নয়।'] }, '**will**-এর পরে সবসময় মূল রূপ বসে। am/is/are-এর মূল রূপ **be**, তাই will be coming। যেমন: They will be staying with us.'),
        q('mcq', 2, 'tense.future_continuous', { prompt: { bn: '"সে কি তোমার জন্য অপেক্ষা করবে?" — কোনটি ঠিক?' }, options: ['Will be she waiting for you?', 'Will she be waiting for you?', 'Will she waiting for you?'], answer: 1, whyWrong: ['be কর্তার পরে।', null, 'be লাগবে।'] }, 'প্রশ্নে শুধু **Will** কর্তার আগে যায়, be থাকে কর্তার পরে: Will she be waiting। যেমন: Will he be joining us?'),
        q('mcq', 2, 'tense.future_continuous', { prompt: { en: 'We will be working on Sunday.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['We will not be working on Sunday.', 'We will be not working on Sunday.', 'We do not will be working on Sunday.'], answer: 0, whyWrong: [null, 'not বসে will-এর পরে।', 'do মেশানো যায় না।'] }, '**will be** বাক্যে না করতে **not** বসে will-এর ঠিক পরে, তারপর be + -ing। যেমন: She will not be attending the class.'),
        q('mcq', 3, 'tense.future_continuous', { prompt: { en: 'Will you be using the printer?', bn: 'ঠিক ছোট উত্তর কোনটি?' }, options: ['Yes, I will.', 'Yes, I will be using.', 'Yes, I am.'], answer: 0, whyWrong: [null, 'ছোট উত্তরে -ing অংশ নয়।', 'প্রশ্নে will — উত্তরেও will।'] }, 'প্রশ্ন শুরু Will দিয়ে, তাই ছোট উত্তরে শুধু **I will** বসে। যেমন: Will he be coming? Yes, he will.'),
        q('mcq', 3, 'tense.future_continuous', { prompt: { bn: '"তুমি কাল কোথায় থাকবে?" — কোনটি ঠিক?' }, options: ['Where you will be staying tomorrow?', 'Where will you be staying tomorrow?', 'Where will be you staying tomorrow?'], answer: 1, whyWrong: ['will কর্তার আগে।', null, 'be কর্তার পরে।'] }, 'WH + will + কর্তা + be + -ing।'),
        q('fill', 1, 'tense.future_continuous', { prompt: { en: 'The children will be ___ then. (sleep)', bn: '"বাচ্চারা তখন ঘুমোবে।"' }, accept: ['sleeping'] }, 'আগে **will be** আছে আর then মানে ভবিষ্যতের সেই সময়ে কাজ চলবে, তাই sleep → **sleeping**। যেমন: Father will be reading at that time.'),
        q('fill', 2, 'tense.future_continuous', { prompt: { en: '___ she be waiting for you?', bn: '"সে কি তোমার জন্য অপেক্ষা করবে?"' }, accept: ['Will'] }, 'পরে **she be waiting** আছে, অর্থাৎ ভবিষ্যতের প্রশ্ন। তাই কর্তার আগে **Will**। যেমন: Will they be travelling with you?'),
        q('order', 2, 'tense.future_continuous', { prompt: { bn: 'সাজাও: "আমরা সারা দিন কাজ করব।"' }, answer: ['We', 'will', 'be', 'working', 'all', 'day.'] }, 'ক্রম হলো কর্তা We, তারপর **will be + -ing** (working), শেষে কতক্ষণ: all day। যেমন: They will be playing all evening.'),
        q('error', 2, 'tense.future_continuous', { prompt: TAP, segments: ['My parents', 'will are visiting', 'us next week.'], wrong: 1, fix: 'will be visiting' }, '**will**-এর পরে are বসতে পারে না, বসে মূল রূপ **be**: will be visiting। যেমন: Our friends will be coming on Sunday.'),
        q('error', 3, 'tense.future_continuous', { prompt: TAP, segments: ['Will be your brother', 'staying', 'with us?'], wrong: 0, fix: 'Will your brother be' }, 'প্রশ্নে শুধু **will** সামনে আসে। be যায় না, সে কর্তা your brother-এর পরে থাকে। যেমন: Will your sister be coming tonight?'),
        q('translate', 2, 'tense.future_continuous', { prompt: { bn: 'আমরা সারা দিন কাজ করব।' }, accept: ['We will be working all day.', 'We will be working the whole day.'] }, 'সারা দিন (all day) ধরে কাজ চলতে থাকবে, তাই **will be working**। যেমন: We will be studying the whole night.'),
        q('translate', 3, 'tense.future_continuous', { prompt: { bn: 'তুমি কাল কোথায় থাকবে?' }, accept: ['Where will you be staying tomorrow?', 'Where will you be tomorrow?'] }, '"কোথায় থাকবে" প্রশ্নে আগে **Where**, তারপর will, তারপর you, তারপর be। যেমন: Where will she be on Monday?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Will + V1 or will be + -ing, and Bengali to English', bn: 'Will + V1 না will be + -ing, আর বাংলা থেকে অনুবাদ' },
      minutes: 12,
      concepts: ['tense.future_continuous'],
      learn: 'দুটোই ভবিষ্যৎ, কিন্তু ভাব আলাদা: **will + V1** — কাজটা ঘটবে (শুরু, শেষ বা সিদ্ধান্ত); **will be + -ing** — একটা মুহূর্তে কাজটা **চলতে থাকবে**। "দশটায় সিনেমা দেখব" — দশটায় শুরু (will watch); "দশটায় সিনেমা দেখতে থাকব" — দশটায় চলবে (will be watching)। বাংলার "**করতে থাকব / -ছি থাকব / তখন … করব**" সাধারণত will be + -ing।',
      why: 'বাংলায় দুই ভাবই অনেক সময় একই "-ব" দিয়ে বলি, তাই ইংরেজিতে সব জায়গায় will + V1 বসে যায়। আর ভদ্র প্রশ্নে will be + -ing না জানলে অফিসের ইংরেজি রুক্ষ শোনায়। এই অংশে দুটো রূপ পাশাপাশি রেখে পার্থক্যটা পাকা করা হবে।',
      concept: `বাংলায়:
- "কাল দশটায় আমি রওনা **দেব**।" — দশটায় শুরু → I **will leave** at ten.
- "কাল দশটায় আমি রাস্তায় **থাকব**, গাড়ি চালা**চ্ছি**।" — দশটায় চলবে → I **will be driving** at ten.

প্রশ্ন একটাই: সেই মুহূর্তে কাজটা কি **শুরু / ঘটছে** নাকি **চলছে**?`,
      explain: `**পাশাপাশি:**

| will + V1 | will be + -ing |
|---|---|
| ঘটবে, শুরু হবে, সিদ্ধান্ত | একটা মুহূর্তে চলতে থাকবে |
| The film **will start** at ten. | At ten, we **will be watching** the film. |
| I **will call** you at eight. (আটটায় ফোন করব) | At eight, I **will be calling** the bank. (আটটায় ব্যস্ত থাকব) |
| **Will you lend** me your car? (অনুরোধ) | **Will you be using** your car? (শুধু জানতে চাওয়া) |
| I **will finish** the work. (প্রতিশ্রুতি) | I **will be working** late tonight. (চলবে) |

**বাংলা → ইংরেজি:**

| বাংলা | ইংরেজি |
|---|---|
| করতে থাকব | will be + -ing |
| তখন / সেই সময় … করব (চলমান) | will be + -ing |
| এই সময় … থাকব, -ছি | will be + -ing |
| করব (সাধারণ, শুরু, সিদ্ধান্ত) | will + V1 |
| আসবেন কি? (ভদ্রভাবে জানতে চাওয়া) | Will you be coming? |

**সম্মানসূচক:** "স্যার কাল ক্লাস নেবেন কি?" — Will Sir be taking the class tomorrow? (ভদ্র প্রশ্ন)

**কৌশল:** বাক্যে ভবিষ্যতের মুহূর্ত (at ten, at this time tomorrow, when you come) থাকলে দেখো — কাজটা কি সেই মুহূর্তে চলছে? হ্যাঁ হলে will be + -ing; শুরু বা ঘটনা হলে will + V1।

**অনুবাদের সময়:** "কাল সন্ধেয় আমি তোমার জন্য অপেক্ষা করব" — I will be waiting for you tomorrow evening (অপেক্ষা চলবে); "আমি তোমাকে কাল ফোন করব" — I will call you tomorrow (একবারের কাজ)।

**পরীক্ষার ফাঁদ:** দুটো বিকল্পই ব্যাকরণে চলে এমন প্রশ্নে সময়ের অংশ দেখে বাছো — "at this time tomorrow" থাকলে continuous, "by tomorrow" থাকলে future perfect (L2-12), শুধু "tomorrow" থাকলে will + V1।`,
      rules: [
        { formula: 'will + V1 (happens / starts / decision) · will be + V-ing (in progress at that moment)', note: 'ঘটবে — will + V1; চলতে থাকবে — will be + -ing।' },
        { formula: 'করতে থাকব / তখন … -ছি থাকব → will be + V-ing', note: 'বাংলার চলমান ভবিষ্যৎ — will be + -ing।' },
      ],
      examples: [
        ex('সিনেমা দশটায় শুরু হবে।', 'The film will start at ten.', 'শুরু — will + V1।'),
        ex('দশটায় আমরা সিনেমা দেখতে থাকব।', 'At ten, we will be watching the film.', 'চলমান — will be + -ing।'),
        ex('আমি তোমাকে আটটায় ফোন করব।', 'I will call you at eight.', 'একবারের কাজ।'),
        ex('আজ রাতে আমি দেরি পর্যন্ত কাজ করব।', 'I will be working late tonight.', 'চলবে।'),
        ex('কাল সন্ধেয় আমি তোমার জন্য অপেক্ষা করব।', 'I will be waiting for you tomorrow evening.', 'অপেক্ষা চলবে।'),
        ex('স্যার কাল ক্লাস নেবেন কি?', 'Will Sir be taking the class tomorrow?', 'ভদ্র প্রশ্ন।'),
      ],
      translate: [
        { bn: 'কাল সন্ধেয় আমি তোমার জন্য অপেক্ষা করব।', en: 'I will be waiting for you tomorrow evening.', note: 'অপেক্ষা চলবে।' },
        { bn: 'আমি তোমাকে কাল ফোন করব।', en: 'I will call you tomorrow.', note: 'একবারের কাজ।' },
        { bn: 'স্যার কাল ক্লাস নেবেন কি?', en: 'Will Sir be taking the class tomorrow?' },
        { bn: 'আজ রাতে আমি দেরি পর্যন্ত কাজ করব।', en: 'I will be working late tonight.' },
      ],
      rightWrong: [
        { wrong: 'At ten, we will watch the film (it started at nine).', right: 'At ten, we will be watching the film.', why: 'দশটায় চলবে — continuous।' },
        { wrong: 'I will be calling you once tomorrow.', right: 'I will call you tomorrow.', why: 'একবারের কাজ — will + V1।' },
        { wrong: 'Will you lend me your car? (just asking about plans)', right: 'Will you be using your car?', why: 'পরিকল্পনা জানতে — will be + -ing।' },
      ],
      mistakes: [
        { title: 'চলমান কাজে will + V1', body: '"রাত দশটায় আমি ট্রেনে ঘুমোতে থাকব" → **At ten, I will sleep on the train** — মানে দাঁড়ায় দশটায় ঘুমোব। চলমান: **At ten, I will be sleeping on the train.**' },
        { title: 'একবারের কাজে continuous', body: '**I will be sending you the file once** — একবারের কাজে: **I will send you the file.** continuous একটা মুহূর্তে চলমান কাজের জন্য।' },
      ],
      realLife: 'অফিসে: **"I will be working from home on Friday. I will send the report by noon."** বন্ধুকে: **"Don\'t come at seven — I will be teaching. Come at eight."**',
      revision: [
        'ঘটবে / শুরু / সিদ্ধান্ত — will + V1।',
        'মুহূর্তে চলবে — will be + -ing।',
        'করতে থাকব — will be + -ing।',
        'ভদ্রভাবে জানতে — Will you be + -ing?',
      ],
      items: [
        q('mcq', 1, 'tense.future_continuous', { prompt: { en: 'The film ___ at ten.', bn: '"সিনেমা দশটায় শুরু হবে।"' }, options: ['will start', 'will be starting', 'started'], answer: 0, whyWrong: [null, 'শুরু একটা মুহূর্তের কাজ।', 'ভবিষ্যতের কথা।'] }, 'দশটায় সিনেমা শুরু হওয়া এক মুহূর্তের ঘটনা, চলতে থাকা কাজ নয়। তাই **will start**। যেমন: The class will begin at nine.'),
        q('mcq', 1, 'tense.future_continuous', { prompt: { en: 'At ten, we ___ the film.', bn: '"দশটায় আমরা সিনেমা দেখতে থাকব।"' }, options: ['will watch', 'will be watching', 'watch'], answer: 1, whyWrong: ['দশটায় চলবে — continuous।', null, 'ভবিষ্যতের কথা।'] }, 'বাংলায় "দেখতে থাকব", মানে দশটার সময় সিনেমা দেখা চলবে। তাই **will be watching**। যেমন: At five, we will be playing cricket.'),
        q('mcq', 2, 'tense.future_continuous', { prompt: { bn: '"আমি তোমাকে কাল ফোন করব।" — কোনটি ঠিক?' }, options: ['I will call you tomorrow.', 'I will be calling you tomorrow once.', 'I am call you tomorrow.'], answer: 0, whyWrong: [null, 'একবারের কাজ — will + V1।', 'am call হয় না।'] }, 'ফোন করা এখানে একবারের কাজ, কোনো মুহূর্তে চলতে থাকার কথা নেই। তাই সোজা **will** + মূল ক্রিয়া। যেমন: I will email you tonight.'),
        q('mcq', 2, 'tense.future_continuous', { prompt: { bn: '"কাল সন্ধেয় আমি তোমার জন্য অপেক্ষা করব।" (অপেক্ষা চলবে) — কোনটি সবচেয়ে ভালো?' }, options: ['I will wait for you tomorrow evening.', 'I will be waiting for you tomorrow evening.', 'I wait for you tomorrow evening.'], answer: 1, whyWrong: ['চলমান ভাব — continuous ভালো।', null, 'ভবিষ্যৎ বোঝায় না।'] }, 'সন্ধেবেলা অপেক্ষাটা কিছুক্ষণ ধরে চলবে, এই ভাবটা **will be waiting** সবচেয়ে ভালো দেখায়। যেমন: I will be expecting your call all morning.'),
        q('mcq', 3, 'tense.future_continuous', { prompt: { bn: '"স্যার কাল ক্লাস নেবেন কি?" — সবচেয়ে ভদ্র রূপ কোনটি?' }, options: ['Will Sir take the class tomorrow?', 'Will Sir be taking the class tomorrow?', 'Sir takes the class tomorrow?'], answer: 1, whyWrong: ['চলে, কিন্তু কম ভদ্র।', null, 'অসম্পূর্ণ প্রশ্ন।'] }, 'স্যারের আগে থেকে ঠিক থাকা কাজ ভদ্রভাবে জানতে **Will ... be + -ing** ভালো, এতে অনুরোধ বা চাপ শোনায় না। যেমন: Will Madam be coming today?'),
        q('mcq', 3, 'tense.future_continuous', { prompt: { en: 'Don\'t come at seven — I ___. Come at eight.', bn: '"সাতটায় এসো না, আমি পড়াতে থাকব।"' }, options: ['will teach', 'will be teaching', 'teach'], answer: 1, whyWrong: ['সাতটায় চলবে — continuous।', null, 'ভবিষ্যতের মুহূর্তে চলমান।'] }, 'সাতটায় পড়ানো চলতে থাকবে বলেই তখন আসতে বারণ। তাই **will be teaching**। যেমন: Don\'t ring at six, I will be driving.'),
        q('fill', 1, 'tense.future_continuous', { prompt: { en: 'I will be working ___ tonight.', bn: '"আজ রাতে আমি দেরি পর্যন্ত কাজ করব।"' }, accept: ['late'] }, '"দেরি পর্যন্ত" বোঝাতে **late** বসে; lately মানে "ইদানীং"। যেমন: She will be studying late tonight.'),
        q('fill', 2, 'tense.future_continuous', { prompt: { en: 'I will ___ you the file by noon. (send)', bn: '"আমি দুপুরের মধ্যে ফাইলটা পাঠাব।" (একবারের কাজ)' }, accept: ['send', 'mail', 'email'] }, 'ফাইল পাঠানো একবারের কাজ, আর **by noon** মানে দুপুরের আগেই শেষ। তাই will-এর পরে মূল রূপ **send**। যেমন: I will post the letter today.'),
        q('error', 2, 'tense.future_continuous', { prompt: TAP, segments: ['At ten tonight,', 'I will sleep', 'on the train.'], wrong: 1, fix: 'I will be sleeping' }, 'রাত দশটায় ট্রেনে ঘুম চলতে থাকবে। নির্দিষ্ট মুহূর্তে চলমান কাজে **will be sleeping**। যেমন: At midnight, I will be studying.'),
        q('error', 3, 'tense.future_continuous', { prompt: TAP, segments: ['I will be sending', 'the file', 'only once.'], wrong: 0, fix: 'I will send' }, '**only once** বলছে কাজটা একবারই হবে, চলতে থাকবে না। তাই সোজা **will send**। যেমন: I will tell you just once.'),
        q('correct', 2, 'tense.future_continuous', { prompt: { en: 'At ten, we will watch the film because it starts at nine.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['At ten, we will be watching the film because it starts at nine.'] }, 'সিনেমা নটায় শুরু, তাই দশটায় দেখা মাঝপথে চলবে। এখানে **will be watching**। যেমন: The match starts at two, so at three we will be playing.'),
        q('translate', 2, 'tense.future_continuous', { prompt: { bn: 'স্যার কাল ক্লাস নেবেন কি?' }, accept: ['Will Sir be taking the class tomorrow?', 'Will Sir take the class tomorrow?', 'Will the teacher be taking the class tomorrow?'] }, 'স্যারের ক্লাসের খবর ভদ্রভাবে জানতে চাইলে **Will Sir be taking** ভালো; Will Sir take-ও চলে। যেমন: Will the doctor be seeing patients today?'),
        q('translate', 3, 'tense.future_continuous', { prompt: { bn: 'কাল সন্ধেয় আমি তোমার জন্য অপেক্ষা করব।' }, accept: ['I will be waiting for you tomorrow evening.', 'Tomorrow evening, I will be waiting for you.', 'I will wait for you tomorrow evening.'] }, 'সন্ধেবেলা অপেক্ষা কিছুক্ষণ ধরে চলবে, তাই **will be waiting** সবচেয়ে মানায়। যেমন: Tomorrow morning, we will be waiting at the station.'),
      ],
    }),
  ],
};
