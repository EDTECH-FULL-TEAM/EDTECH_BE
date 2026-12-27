'use strict';

/**
 * L2-09 Past Perfect Continuous Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: meaning (an action that had been going on for some time before a past moment), had been + -ing in all
 * four sentence forms, for / since in the past, vs past continuous and past perfect, Bengali "… ধরে করছিলাম".
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-09-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-09',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'অতীতের কোনো মুহূর্তের আগে থেকে যে কাজ অনেকক্ষণ ধরে চলছিল — "বাস আসার আগে আমি এক ঘণ্টা ধরে অপেক্ষা করছিলাম" — ইংরেজিতে had been + -ing। চার রূপ, অতীতে for / since, past continuous আর past perfect-এর সঙ্গে পার্থক্য, আর বাংলা "ধরে করছিলাম" অনুবাদ।',
    en: 'An action that had been going on for some time before a past moment: had been + -ing, with for and since.',
  },
  prerequisites: ['L2-08'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'When to use the past perfect continuous', bn: 'Past Perfect Continuous কখন ব্যবহার করব' },
      minutes: 12,
      concepts: ['tense.past_perfect_continuous'],
      learn: 'Past perfect continuous (পুরাঘটিত ঘটমান অতীত) বলে এমন কাজ যা **অতীতের কোনো মুহূর্তের আগে থেকে শুরু হয়ে অনেকক্ষণ ধরে চলছিল**: I **had been waiting** for an hour when the bus came (বাস আসার আগে এক ঘণ্টা ধরে অপেক্ষা করছিলাম)। আরেকটা ব্যবহার — **অতীতের কোনো অবস্থার কারণ**: His eyes were red because he **had been crying**।',
      why: 'এটা present perfect continuous-এর অতীত রূপ। "এখন পর্যন্ত চলছে" (have been + -ing) আর "তখন পর্যন্ত চলছিল" (had been + -ing) — পার্থক্যটা শুধু সময়ের বিন্দুতে। পরীক্ষায় for / since-সহ অতীতের বাক্যে এই tense চাওয়া হয়, আর ঘটনার বিবরণে "কতক্ষণ ধরে চলছিল" বলতে এটাই লাগে।',
      concept: `বাংলায়: "বাস আসার **আগে** আমি এক ঘণ্টা **ধরে** অপেক্ষা কর**ছিলাম**।"

তিনটে জিনিস একসঙ্গে:
- অতীতের একটা মুহূর্ত — বাস আসা (V2)
- তার আগে থেকে শুরু — এক ঘণ্টা আগে
- সেই মুহূর্ত পর্যন্ত চলছিল — অপেক্ষা

ইংরেজিতে: I **had been waiting** for an hour when the bus **came**.

তুলনা করো: এখন পর্যন্ত — I **have been waiting** for an hour (L2-05)। তখন পর্যন্ত — I **had been waiting** for an hour।`,
      explain: `**দুটো ব্যবহার:**

| ব্যবহার | উদাহরণ |
|---|---|
| অতীতের মুহূর্তের আগে থেকে চলছিল (for / since সহ) | I **had been waiting** for an hour when the bus **came**. |
| অতীতের অবস্থার কারণ (চিহ্ন দেখা যাচ্ছিল) | His eyes **were** red because he **had been crying**. |

**সময়রেখা:**

শুরু ——— (চলছিল) ———→ অতীতের মুহূর্ত (V2) ——→ এখন

**for / since অতীতে:**
- **for** + দৈর্ঘ্য: She **had been working** there **for ten years** when she retired.
- **since** + শুরুর বিন্দু: It **had been raining since morning**, so the roads were flooded.

**present perfect continuous বনাম past perfect continuous:**

| এখন পর্যন্ত | তখন পর্যন্ত |
|---|---|
| I **have been studying** for three hours. (এখনো পড়ছি) | I **had been studying** for three hours when the lights went out. (আলো যাওয়া পর্যন্ত) |
| He **is** tired because he **has been working** all day. | He **was** tired because he **had been working** all day. |

**stative verb-এ নয়:** ✗ I had been knowing him → ✓ I **had known** him for years (past perfect)।

**কৌশল:** বাক্যে অতীতের একটা ঘটনা (V2) আর তার আগে থেকে চলা কাজ + for / since আছে? তাহলে চলা কাজটায় had been + -ing। মূল সংকেত: **for / since + অতীতের আরেকটা কাজ বা was / were**।

**অনুবাদের সময়:** "চাকরি পাওয়ার আগে সে দু'বছর ধরে চেষ্টা করছিল" — He had been trying for two years before he got the job; "রাস্তা ভেজা ছিল, কারণ সারা রাত বৃষ্টি হচ্ছিল" — The road was wet because it had been raining all night।

**পরীক্ষার ফাঁদ:** অতীতের গল্পে have been + -ing লেখা — He was tired because he has been working ✗ → had been working। মূল বাক্য অতীতে (was) থাকলে পুরো গল্পটাই অতীতে নিতে হবে।`,
      rules: [
        { formula: 'had been + V-ing + for / since … when + V2', note: 'অতীতের মুহূর্তের আগে থেকে চলছিল — had been + -ing।' },
        { formula: 'was / were … because + had been + V-ing', note: 'অতীতের অবস্থার কারণ — had been + -ing।' },
      ],
      examples: [
        ex('বাস আসার আগে আমি এক ঘণ্টা ধরে অপেক্ষা করছিলাম।', 'I had been waiting for an hour when the bus came.', 'for + অতীতের মুহূর্ত।'),
        ex('তার চোখ লাল ছিল, কারণ সে কাঁদছিল।', 'His eyes were red because he had been crying.', 'অবস্থার কারণ।'),
        ex('অবসরের আগে সে দশ বছর ধরে সেখানে কাজ করছিল।', 'She had been working there for ten years when she retired.', 'for — দৈর্ঘ্য।'),
        ex('সকাল থেকে বৃষ্টি হচ্ছিল, তাই রাস্তায় জল জমেছিল।', 'It had been raining since morning, so the roads were flooded.', 'since — শুরুর বিন্দু।'),
        ex('আলো যাওয়ার আগে আমি তিন ঘণ্টা ধরে পড়ছিলাম।', 'I had been studying for three hours when the lights went out.', 'তখন পর্যন্ত চলছিল।'),
        ex('সে ক্লান্ত ছিল, কারণ সারা দিন কাজ করছিল।', 'He was tired because he had been working all day.', 'কারণ — had been।'),
      ],
      translate: [
        { bn: 'রাস্তা ভেজা ছিল, কারণ সারা রাত বৃষ্টি হচ্ছিল।', en: 'The road was wet because it had been raining all night.', note: 'অবস্থার কারণ।' },
        { bn: 'চাকরি পাওয়ার আগে সে দু\'বছর ধরে চেষ্টা করছিল।', en: 'He had been trying for two years before he got the job.', note: 'for + অতীতের মুহূর্ত।' },
        { bn: 'ডাক্তার আসার আগে রোগী দু\'দিন ধরে জ্বরে ভুগছিল।', en: 'The patient had been suffering from fever for two days before the doctor came.' },
        { bn: 'আমি যখন পৌঁছলাম, তারা আধ ঘণ্টা ধরে আমার জন্য অপেক্ষা করছিল।', en: 'When I arrived, they had been waiting for me for half an hour.' },
      ],
      rightWrong: [
        { wrong: 'He was tired because he has been working all day.', right: 'He was tired because he had been working all day.', why: 'অতীতের গল্পে had been।' },
        { wrong: 'I was waiting for an hour when the bus came.', right: 'I had been waiting for an hour when the bus came.', why: 'for + অতীতের মুহূর্ত — had been + -ing।' },
        { wrong: 'I had been knowing him for years.', right: 'I had known him for years.', why: 'know — -ing নয়।' },
      ],
      mistakes: [
        { title: 'for থাকলেও past continuous', body: '**She was working there for ten years when she retired** — "কতক্ষণ ধরে" বললে past continuous যথেষ্ট নয়। **She had been working there for ten years when she retired.**' },
        { title: 'অতীতের গল্পে have been', body: '**When I met him, he has been living in Delhi for five years** — ভুল। গল্প অতীতে: **he had been living in Delhi for five years**।' },
      ],
      realLife: 'থানায়: **"The man had been following me for ten minutes before I called for help."** খবরে: **"The workers had been protesting for a week when the management agreed to talk."**',
      revision: [
        'অতীতের মুহূর্তের আগে থেকে চলছিল — had been + -ing।',
        'for / since + অতীতের আরেকটা কাজ — সংকেত।',
        'অতীতের অবস্থার কারণ — had been + -ing।',
        'stative verb-এ নয় — had + V3।',
      ],
      items: [
        q('mcq', 1, 'tense.past_perfect_continuous', { prompt: { en: 'I ___ for an hour when the bus came.', bn: '"বাস আসার আগে আমি এক ঘণ্টা ধরে অপেক্ষা করছিলাম।"' }, options: ['was waiting', 'had been waiting', 'have been waiting'], answer: 1, whyWrong: ['for + অতীতের মুহূর্ত — had been ভালো।', null, 'অতীতের গল্পে have নয়।'] }, 'for + অতীতের মুহূর্ত — had been + -ing।'),
        q('mcq', 1, 'tense.past_perfect_continuous', { prompt: { bn: 'Past perfect continuous-এর গঠন কোনটি?' }, options: ['have been + V-ing', 'had been + V-ing', 'was being + V-ing'], answer: 1, whyWrong: ['এটা present perfect continuous।', null, 'এমন গঠন নেই।'] }, 'অতীতের এক সময় পর্যন্ত কাজটা চলছিল বোঝাতে **had been + V-ing** (ক্রিয়ার সঙ্গে ing)। যেমন: He had been reading.'),
        q('mcq', 2, 'tense.past_perfect_continuous', { prompt: { en: 'His eyes were red because he ___.', bn: '"সে কাঁদছিল বলে চোখ লাল ছিল।"' }, options: ['has been crying', 'had been crying', 'cries'], answer: 1, whyWrong: ['অতীতের গল্পে has নয়।', null, 'অতীতের কথা।'] }, 'চোখ লাল ছিল, তার কারণ তার আগে থেকে চলা কান্না, তাই **had been crying**। যেমন: She was wet because she had been walking in the rain.'),
        q('mcq', 2, 'tense.past_perfect_continuous', { prompt: { en: 'It ___ since morning, so the roads were flooded.', bn: 'ঠিক রূপ বাছো (rain)।' }, options: ['was raining', 'had been raining', 'has been raining'], answer: 1, whyWrong: ['since + অতীত — had been।', null, 'অতীতের গল্পে has নয়।'] }, 'সকাল থেকে বৃষ্টি চলছিল, তার ফলে রাস্তা ডুবেছিল (were), তাই **had been raining**। যেমন: He had been waiting since noon when I came.'),
        q('mcq', 3, 'tense.past_perfect_continuous', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I had been knowing her for years.', 'I had known her for years.', 'I was knowing her for years.'], answer: 1, whyWrong: ['know — -ing নয়।', null, 'know — -ing নয়।'] }, 'know একটা অবস্থা, -ing হয় না; অতীতে অনেক বছর ধরে চেনা বোঝাতে **had known**। যেমন: He had had that bike for years.'),
        q('mcq', 3, 'tense.past_perfect_continuous', { prompt: { bn: '"আমি এখন পর্যন্ত তিন ঘণ্টা ধরে পড়ছি।" আর "আলো যাওয়া পর্যন্ত তিন ঘণ্টা ধরে পড়ছিলাম।" — দ্বিতীয়টা কোনটি?' }, options: ['I have been studying for three hours.', 'I had been studying for three hours when the lights went out.', 'I was studying three hours when the lights went out.'], answer: 1, whyWrong: ['এটা প্রথমটা — এখন পর্যন্ত।', null, 'for বাদ, আর tense দুর্বল।'] }, 'আলো যাওয়া অতীতের মুহূর্ত, তার আগে তিন ঘণ্টা ধরে পড়া চলছিল, তাই **had been studying**। যেমন: I had been driving for an hour when it rained.'),
        q('fill', 1, 'tense.past_perfect_continuous', { prompt: { en: 'He was tired because he had ___ working all day.', bn: '"সারা দিন কাজ করছিল বলে সে ক্লান্ত ছিল।"' }, accept: ['been'] }, 'সে ক্লান্ত ছিল, কারণ তার আগে সারা দিন কাজ চলছিল, তাই had-এর পরে **been** + -ing। যেমন: He had been running, so he was thirsty.'),
        q('fill', 2, 'tense.past_perfect_continuous', { prompt: { en: 'She had been working there ___ ten years when she retired.', bn: '"দশ বছর ধরে"' }, accept: ['for'] }, 'ten years হল কত লম্বা সময়, তাই ধরে বোঝাতে **for**, since নয়। যেমন: He had been waiting for two hours.'),
        q('error', 2, 'tense.past_perfect_continuous', { prompt: TAP, segments: ['The road was wet', 'because it has been raining', 'all night.'], wrong: 1, fix: 'because it had been raining' }, 'The road was wet অতীতের কথা, বৃষ্টি তার আগে চলছিল, তাই has নয়, **had** been raining। যেমন: He was tired because he had been digging.'),
        q('error', 3, 'tense.past_perfect_continuous', { prompt: TAP, segments: ['When I met him,', 'he was living in Delhi', 'for five years.'], wrong: 1, fix: 'he had been living in Delhi' }, 'for + অতীতের মুহূর্ত — had been + -ing।'),
        q('correct', 2, 'tense.past_perfect_continuous', { prompt: { en: 'I was waiting for an hour when the bus came.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I had been waiting for an hour when the bus came.'] }, 'বাস আসার আগে এক ঘণ্টা ধরে অপেক্ষা চলছিল, তাই was waiting নয়, **had been waiting**। যেমন: We had been talking for an hour when he arrived.'),
        q('translate', 2, 'tense.past_perfect_continuous', { prompt: { bn: 'রাস্তা ভেজা ছিল, কারণ সারা রাত বৃষ্টি হচ্ছিল।' }, accept: ['The road was wet because it had been raining all night.', 'The road was wet as it had been raining all night.', 'The roads were wet because it had been raining all night.'] }, 'রাস্তা ভেজা ছিল, তার কারণ আগের সারা রাতের বৃষ্টি, তাই **had been raining**। যেমন: His hands were black because he had been painting.'),
        q('translate', 3, 'tense.past_perfect_continuous', { prompt: { bn: 'চাকরি পাওয়ার আগে সে দু\'বছর ধরে চেষ্টা করছিল।' }, accept: ['He had been trying for two years before he got the job.', 'She had been trying for two years before she got the job.', 'He had been trying for two years before getting the job.', 'She had been trying for two years before getting the job.'] }, 'চাকরি পাওয়ার আগে দু\'বছর ধরে চেষ্টা চলছিল, তাই **had been trying**, আর পাওয়াটা got। যেমন: She had been saving for a year before she bought it.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Form: had been + -ing in all four sentence types', bn: 'গঠন: had been + -ing — হ্যাঁ, না, প্রশ্ন, WH' },
      minutes: 10,
      concepts: ['tense.past_perfect_continuous'],
      learn: 'গঠন: **কর্তা + had been + V-ing** — সব কর্তার সঙ্গে একই **had been**। না-বাচক: **had not (hadn\'t) been + V-ing**। প্রশ্ন: **Had + কর্তা + been + V-ing?** WH: **WH + had + কর্তা + been + V-ing?** সবচেয়ে চেনা প্রশ্ন: **How long had** you **been waiting**?',
      why: 'গঠনটা লম্বা দেখালেও আসলে সবচেয়ে সহজ — কর্তা বদলালেও কিছু বদলায় না। তবু তিনটে টুকরোর একটা বাদ পড়ে যায় ("had waiting", "had been wait") বা প্রশ্নে been জায়গা বদলায়। এই অংশে টুকরোগুলো পাকাপাকি মনে রাখার অনুশীলন।',
      concept: `বাংলায় "ধরে করছিলাম / করছিল / করছিলেন" — শেষাংশ কর্তা অনুযায়ী বদলায়।

ইংরেজিতে তিন টুকরো, কর্তা যাই হোক:
১. **had**
২. **been**
৩. **V-ing**

I **had been waiting**. She **had been waiting**. They **had been waiting**.

প্রশ্নে শুধু had কর্তার আগে: **Had** she **been waiting**?`,
      explain: `**চার রূপ (ক্রিয়া: wait):**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + had been + V-ing | They **had been waiting** for an hour. |
| না-বাচক | কর্তা + had **not** been + V-ing | They **had not been waiting** long. |
| প্রশ্ন | **Had** + কর্তা + been + V-ing? | **Had** they **been waiting** long? |
| WH প্রশ্ন | WH + had + কর্তা + been + V-ing? | **How long had** they **been waiting**? |

**ছোট উত্তর:** Had you been sleeping? — **Yes, I had.** / **No, I hadn't.**

**did / was নয়:**
- ✗ **Did** you **had been** waiting? → ✓ **Had** you **been waiting**?
- ✗ He **was been** working → ✓ He **had been working**

**সংক্ষেপ:** I had been → **I'd been**, she had been → **she'd been**।

**কৌশল:** লেখার পরে তিনটে টুকরো গুনে নাও — had, been, -ing। been কখনো বদলায় না (be / being নয়)। প্রশ্নে শুধু had সামনে যায়।

**অনুবাদের সময়:** "তারা কতক্ষণ ধরে অপেক্ষা করছিল?" — How long had they been waiting?; "সে বেশিদিন ধরে ওখানে কাজ করছিল না" — He had not been working there long; "তুমি কি কাঁদছিলে?" (তখন) — Had you been crying?

**মনে রাখার উপায়:** had been-কে একটা জোড়া শব্দ হিসেবে মুখস্থ করো, যেন একসঙ্গে উচ্চারণ হয় — "হ্যাড-বিন"। তারপর শুধু ক্রিয়ায় -ing যোগ করলেই tense তৈরি, কর্তা দেখার দরকার নেই।

**পরীক্ষার ফাঁদ:** তিনটে perfect continuous রূপ পাশাপাশি রাখো — have been (এখন পর্যন্ত), had been (অতীতের মুহূর্ত পর্যন্ত), will have been (ভবিষ্যতের মুহূর্ত পর্যন্ত, L2-13)। শুধু have-এর রূপ বদলায়, been + -ing একই থাকে।`,
      rules: [
        { formula: 'subject + had been + V-ing (same for all)', note: 'সব কর্তার সঙ্গে had been, তারপর -ing।' },
        { formula: 'Had + subject + been + V-ing? · How long had … been + V-ing?', note: 'প্রশ্নে শুধু had কর্তার আগে।' },
      ],
      examples: [
        ex('তারা এক ঘণ্টা ধরে অপেক্ষা করছিল।', 'They had been waiting for an hour.', 'had been + -ing — এই নিয়ম।'),
        ex('তারা বেশিক্ষণ অপেক্ষা করছিল না।', 'They had not been waiting long.', 'had not been — এই নিয়ম।'),
        ex('তারা কি অনেকক্ষণ অপেক্ষা করছিল?', 'Had they been waiting long?', 'Had + কর্তা + been।'),
        ex('তারা কতক্ষণ ধরে অপেক্ষা করছিল?', 'How long had they been waiting?', 'How long had … — এই নিয়ম।'),
        ex('তুমি কি কাঁদছিলে?', 'Had you been crying?', 'অতীতের চিহ্ন থেকে প্রশ্ন।'),
        ex('সে বেশিদিন ধরে ওখানে কাজ করছিল না।', 'He had not been working there long.', 'না-বাচক।'),
      ],
      translate: [
        { bn: 'তারা কতক্ষণ ধরে অপেক্ষা করছিল?', en: 'How long had they been waiting?', note: 'How long had … been — এই নিয়ম।' },
        { bn: 'সে বেশিদিন ধরে ওখানে কাজ করছিল না।', en: 'He had not been working there long.', note: 'had not been + -ing — এই নিয়ম।' },
        { bn: 'আমরা সারা দিন হাঁটছিলাম।', en: 'We had been walking all day.' },
        { bn: 'সে কি সারা রাত পড়ছিল?', en: 'Had she been studying all night?' },
      ],
      rightWrong: [
        { wrong: 'They had waiting for an hour.', right: 'They had been waiting for an hour.', why: 'been বাদ দেওয়া যায় না।' },
        { wrong: 'Did you had been sleeping?', right: 'Had you been sleeping?', why: 'প্রশ্নে had — did নয়।' },
        { wrong: 'He had be working there for years.', right: 'He had been working there for years.', why: 'had-এর পরে been।' },
      ],
      mistakes: [
        { title: 'প্রশ্নে been সামনে টানা', body: '**Had been you waiting? Been had you waiting?** — ভুল। শুধু had কর্তার আগে: **Had you been waiting?**' },
        { title: 'was / did মেশানো', body: '**He was been working, Did she had been crying** — ভুল। এই tense-এ সাহায্যকারী শুধু had: **He had been working. Had she been crying?**' },
      ],
      realLife: 'থানায়: **"How long had the man been standing there?" — "He had been standing there for about twenty minutes."** অফিসে: **"Had you been working on the file before the system crashed?"**',
      revision: [
        'কর্তা + had been + -ing।',
        'সব কর্তার সঙ্গে had been।',
        'প্রশ্ন: Had + কর্তা + been + -ing?',
        'How long had … been + -ing? — এই নিয়ম।',
      ],
      items: [
        q('mcq', 1, 'tense.past_perfect_continuous', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['They had waiting for an hour.', 'They had been waiting for an hour.', 'They been waiting for an hour.'], answer: 1, whyWrong: ['been লাগবে।', null, 'had লাগবে।'] }, 'অতীতে এক ঘণ্টা ধরে চলা অপেক্ষা বোঝাতে তিনটেই চাই: **had + been + waiting**। যেমন: We had been playing for hours.'),
        q('mcq', 1, 'tense.past_perfect_continuous', { prompt: { en: 'She ___ been studying all night.', bn: 'ঠিক সাহায্যকারী বাছো।' }, options: ['has', 'had', 'was'], answer: 1, whyWrong: ['এটা অতীতের গল্প।', null, 'was been হয় না।'] }, 'all night আর been studying মিলে অতীতে চলা কাজ; been-এর আগে **had** বসে। যেমন: He had been working all week.'),
        q('mcq', 2, 'tense.past_perfect_continuous', { prompt: { bn: '"তারা কতক্ষণ ধরে অপেক্ষা করছিল?" — কোনটি ঠিক?' }, options: ['How long they had been waiting?', 'How long had they been waiting?', 'How long did they had been waiting?'], answer: 1, whyWrong: ['had কর্তার আগে।', null, 'did মেশানো যায় না।'] }, 'অতীতের এক সময় পর্যন্ত চলছিল, তাই had been waiting; প্রশ্নে **had** আসে they-এর আগে। যেমন: How long had he been working?'),
        q('mcq', 2, 'tense.past_perfect_continuous', { prompt: { en: 'He had been working there long.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['He had not been working there long.', 'He had been not working there long.', 'He did not had been working there long.'], answer: 0, whyWrong: [null, 'not বসে had-এর পরে।', 'did মেশানো যায় না।'] }, 'had been বাক্যে না বলতে **not** বসে had আর been-এর মাঝে। যেমন: She had not been feeling well.'),
        q('mcq', 3, 'tense.past_perfect_continuous', { prompt: { en: 'Had you been sleeping?', bn: 'ঠিক ছোট উত্তর কোনটি?' }, options: ['Yes, I was.', 'Yes, I had.', 'Yes, I had been sleep.'], answer: 1, whyWrong: ['প্রশ্নে had — উত্তরেও had।', null, 'ছোট উত্তরে -ing অংশ থাকে না।'] }, 'প্রশ্নের প্রথম শব্দ Had, তাই ছোট উত্তরে শুধু **I had** বসে। যেমন: Had she been crying? Yes, she had.'),
        q('mcq', 3, 'tense.past_perfect_continuous', { prompt: { bn: 'কোন জোড়া ঠিক মেলানো?' }, options: ['এখন পর্যন্ত — had been; তখন পর্যন্ত — have been', 'এখন পর্যন্ত — have been; তখন পর্যন্ত — had been', 'এখন পর্যন্ত — was being; তখন পর্যন্ত — had been'], answer: 1, whyWrong: ['উল্টো হয়েছে।', null, 'was being এই অর্থে নয়।'] }, 'have been — এখন পর্যন্ত; had been — তখন পর্যন্ত।'),
        q('fill', 1, 'tense.past_perfect_continuous', { prompt: { en: 'We had been ___ all day. (walk)', bn: '"আমরা সারা দিন হাঁটছিলাম।"' }, accept: ['walking'] }, 'had been আগেই আছে, চলছিল বোঝাতে walk-এর সঙ্গে ing: **walking**। যেমন: They had been shouting all evening.'),
        q('fill', 2, 'tense.past_perfect_continuous', { prompt: { en: '___ she been studying all night?', bn: '"সে কি সারা রাত পড়ছিল?"' }, accept: ['Had'] }, 'প্রশ্নে been studying-এর সাহায্যকারী কর্তার আগে আসে: **Had** she been ...? যেমন: Had they been waiting long?'),
        q('order', 2, 'tense.past_perfect_continuous', { prompt: { bn: 'সাজাও: "তারা কতক্ষণ ধরে অপেক্ষা করছিল?"' }, answer: ['How', 'long', 'had', 'they', 'been', 'waiting?'] }, 'প্রশ্নে আগে How long, তারপর **had**, তারপর কর্তা they, শেষে been waiting। যেমন: How long had she been singing?'),
        q('error', 2, 'tense.past_perfect_continuous', { prompt: TAP, segments: ['The workers', 'had be protesting', 'for a week.'], wrong: 1, fix: 'had been protesting' }, 'had-এর পরে be নয়, **been**, তারপর -ing: had been protesting। যেমন: The farmers had been waiting for days.'),
        q('error', 3, 'tense.past_perfect_continuous', { prompt: TAP, segments: ['Did the children', 'had been playing', 'in the rain?'], wrong: 0, fix: 'Had the children' }, 'সামনে had been playing আছে, তাই প্রশ্ন Did দিয়ে নয়, **Had** দিয়ে। যেমন: Had the girls been singing?'),
        q('translate', 2, 'tense.past_perfect_continuous', { prompt: { bn: 'আমরা সারা দিন হাঁটছিলাম।' }, accept: ['We had been walking all day.', 'We had been walking the whole day.'] }, 'সারা দিন ধরে অতীতে চলা হাঁটা বোঝাতে **had been walking**। যেমন: She had been cooking the whole morning.'),
        q('translate', 3, 'tense.past_perfect_continuous', { prompt: { bn: 'তারা কতক্ষণ ধরে অপেক্ষা করছিল?' }, accept: ['How long had they been waiting?'] }, '"অপেক্ষা করছিল" অতীতের এক সময় পর্যন্ত চলেছে, তাই **had they been waiting**। যেমন: How long had you been standing?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Choosing among the past tenses, and Bengali dhore -chhilam', bn: 'অতীতের tense বাছাই, আর বাংলা "ধরে করছিলাম"' },
      minutes: 12,
      concepts: ['tense.past_perfect_continuous'],
      learn: 'অতীতের চারটে tense একসঙ্গে: **V2** — কাজ ঘটে শেষ; **was / were + -ing** — একটা মুহূর্তে চলছিল; **had + V3** — আরেকটা অতীত কাজের আগে শেষ; **had been + -ing** — আরেকটা অতীত কাজের আগে থেকে **অনেকক্ষণ ধরে** চলছিল। বাংলার "**… ধরে / … থেকে করছিলাম**" প্রায় সবসময় শেষেরটা।',
      why: 'অতীতের চারটে tense আলাদা আলাদা শিখলে প্রতিটা সহজ, কিন্তু একসঙ্গে এলে গুলিয়ে যায়। পরীক্ষার passage-ভিত্তিক প্রশ্নে বা গল্প লেখায় চারটেই পাশাপাশি লাগে। আর অনুবাদে "ধরে করছিলাম" দেখে was + -ing লেখা খুব চেনা ভুল।',
      concept: `একই ঘটনা চার ভাবে:
- আমি অপেক্ষা **করলাম**। → I **waited**. (শেষ)
- আমি তখন অপেক্ষা **করছিলাম**। → I **was waiting**. (মুহূর্তে চলছিল)
- বাস আসার আগেই আমি **চলে গিয়েছিলাম**। → I **had left** before the bus came. (আগে শেষ)
- বাস আসার আগে আমি এক ঘণ্টা **ধরে** অপেক্ষা **করছিলাম**। → I **had been waiting** for an hour when the bus came. (আগে থেকে চলছিল)

"ধরে / থেকে" — এই শব্দই শেষ রূপের সংকেত।`,
      explain: `**অতীতের চার tense — এক নজরে:**

| tense | গঠন | ভাব | উদাহরণ |
|---|---|---|---|
| past indefinite | V2 | ঘটে শেষ | The bus **came** at nine. |
| past continuous | was / were + -ing | একটা মুহূর্তে চলছিল | At nine, I **was waiting**. |
| past perfect | had + V3 | আরেকটা কাজের আগে শেষ | The bus **had left** when I reached. |
| past perfect continuous | had been + -ing | আরেকটা কাজের আগে থেকে অনেকক্ষণ চলছিল | I **had been waiting** for an hour when the bus came. |

**past continuous বনাম past perfect continuous:**
- I **was waiting** when the bus came. (বাস আসার সময় অপেক্ষা চলছিল — কতক্ষণ, বলা নেই)
- I **had been waiting for an hour** when the bus came. (এক ঘণ্টা ধরে — দৈর্ঘ্যে জোর)

**past perfect বনাম past perfect continuous:**
- She **had written** three letters before lunch. (সংখ্যা — শেষ হওয়া ফল)
- She **had been writing** letters all morning. (চলমানতা, দৈর্ঘ্য)

**বাংলা → ইংরেজি:**

| বাংলা | ইংরেজি |
|---|---|
| … ধরে করছিলাম | had been + -ing + for |
| … থেকে করছিলাম | had been + -ing + since |
| কতক্ষণ ধরে করছিলে? | How long had you been + -ing? |
| … ধরে চিনতাম / জানতাম | had + V3 (stative) |

**কৌশল:** "ধরে / থেকে" থাকলে had been + -ing; সংখ্যা বা "আগেই শেষ" থাকলে had + V3; শুধু "তখন চলছিল" থাকলে was / were + -ing; সোজা ঘটনা হলে V2।

**অনুবাদের সময়:** "আমি তিন বছর ধরে কোচিং নিচ্ছিলাম, তারপর চাকরি পেলাম" — I had been taking coaching for three years before I got the job।

**পরীক্ষার ফাঁদ:** passage-এ এক জায়গায় had been + -ing দেখে সব জায়গায় সেটা বসানো — না, প্রতিটা ক্রিয়া আলাদা করে বিচার করতে হয়।`,
      rules: [
        { formula: '… ধরে / থেকে করছিলাম → had been + V-ing + for / since', note: 'ধরে / থেকে + অতীত — had been + -ing।' },
        { formula: 'V2 (done) · was + V-ing (in progress) · had + V3 (earlier, done)', note: 'অতীতের বাকি তিন tense-এর ভাব মনে রাখো।' },
      ],
      examples: [
        ex('বাস ন\'টায় এল।', 'The bus came at nine.', 'V2 — ঘটে শেষ।'),
        ex('ন\'টায় আমি অপেক্ষা করছিলাম।', 'At nine, I was waiting.', 'মুহূর্তে চলছিল।'),
        ex('আমি পৌঁছনোর আগেই বাস চলে গিয়েছিল।', 'The bus had left when I reached.', 'আগে শেষ।'),
        ex('সে দুপুরের আগে তিনটে চিঠি লিখে ফেলেছিল।', 'She had written three letters before lunch.', 'সংখ্যা — had + V3।'),
        ex('সে সারা সকাল চিঠি লিখছিল।', 'She had been writing letters all morning.', 'দৈর্ঘ্য — had been।'),
        ex('চাকরি পাওয়ার আগে আমি তিন বছর ধরে কোচিং নিচ্ছিলাম।', 'I had been taking coaching for three years before I got the job.', 'ধরে — had been।'),
      ],
      translate: [
        { bn: 'চাকরি পাওয়ার আগে আমি তিন বছর ধরে কোচিং নিচ্ছিলাম।', en: 'I had been taking coaching for three years before I got the job.', note: 'ধরে — had been + -ing।' },
        { bn: 'তুমি কতক্ষণ ধরে গাড়ি চালাচ্ছিলে?', en: 'How long had you been driving?', note: 'How long had … been — এই নিয়ম।' },
        { bn: 'আমি ওকে দশ বছর ধরে চিনতাম।', en: 'I had known him for ten years.' },
        { bn: 'সে সকাল থেকে কিছু খায়নি, তাই দুর্বল লাগছিল।', en: 'He had not eaten anything since morning, so he felt weak.' },
      ],
      rightWrong: [
        { wrong: 'I was taking coaching for three years before I got the job.', right: 'I had been taking coaching for three years before I got the job.', why: 'ধরে + অতীতের মুহূর্ত — had been।' },
        { wrong: 'She had been writing three letters before lunch.', right: 'She had written three letters before lunch.', why: 'সংখ্যা — had + V3।' },
        { wrong: 'I had been knowing him for ten years.', right: 'I had known him for ten years.', why: 'know — -ing নয়।' },
      ],
      mistakes: [
        { title: '"ধরে করছিলাম" → was + -ing', body: '**I was working there for five years when the company closed.** — ধরে থাকলে: **I had been working there for five years when the company closed.**' },
        { title: 'সংখ্যার সঙ্গে had been + -ing', body: '**He had been scoring two goals before half-time** — সংখ্যা মানে শেষ হওয়া ফল: **He had scored two goals before half-time.**' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"I had been working as a tutor for two years when I decided to prepare for WBCS."** থানায়: **"The shop had been closed for a week, and nobody had noticed the theft."**',
      revision: [
        'V2 — শেষ; was + -ing — চলছিল।',
        'had + V3 — আগে শেষ; had been + -ing — আগে থেকে চলছিল।',
        'ধরে / থেকে + অতীত → had been + -ing।',
        'সংখ্যা আর stative → had + V3।',
      ],
      items: [
        q('mcq', 1, 'tense.past_perfect_continuous', { prompt: { bn: '"চাকরি পাওয়ার আগে আমি তিন বছর ধরে কোচিং নিচ্ছিলাম।" — কোনটি ঠিক?' }, options: ['I was taking coaching for three years before I got the job.', 'I had been taking coaching for three years before I got the job.', 'I have been taking coaching for three years before I got the job.'], answer: 1, whyWrong: ['ধরে — had been ভালো।', null, 'অতীতের গল্পে have নয়।'] }, 'চাকরি পাওয়ার আগে তিন বছর ধরে চলা কাজ, তাই **had been taking**। যেমন: He had been looking for a house for months before he found one.'),
        q('mcq', 1, 'tense.past_perfect_continuous', { prompt: { en: 'At nine last night, I ___ for the bus.', bn: '"কাল রাত ন\'টায় আমি বাসের জন্য অপেক্ষা করছিলাম।" (দৈর্ঘ্য নেই)' }, options: ['was waiting', 'had been waiting', 'had waited'], answer: 0, whyWrong: [null, 'দৈর্ঘ্য নেই — past continuous যথেষ্ট।', 'আগে শেষ হওয়ার কথা নয়।'] }, 'At nine শুধু একটা মুহূর্ত বলছে, কতক্ষণ ধরে তা নেই, তাই **was waiting**। যেমন: At seven, she was making breakfast.'),
        q('mcq', 2, 'tense.past_perfect_continuous', { prompt: { en: 'She ___ three letters before lunch.', bn: '"দুপুরের আগে সে তিনটে চিঠি লিখে ফেলেছিল।"' }, options: ['had been writing', 'had written', 'was writing'], answer: 1, whyWrong: ['সংখ্যা — had + V3।', null, 'সংখ্যা — শেষ হওয়া ফল।'] }, 'three letters গোনা হয়েছে, মানে দুপুরের আগে শেষ হওয়া ফল, তাই **had written**। যেমন: He had sold ten tickets before noon.'),
        q('mcq', 2, 'tense.past_perfect_continuous', { prompt: { bn: '"আমি ওকে দশ বছর ধরে চিনতাম।" — কোনটি ঠিক?' }, options: ['I had been knowing him for ten years.', 'I had known him for ten years.', 'I was knowing him for ten years.'], answer: 1, whyWrong: ['know — -ing নয়।', null, 'know — -ing নয়।'] }, 'চেনা একটা অবস্থা, তাই দশ বছর ধরে হলেও -ing নয়, **had known**। যেমন: She had owned that shop for six years.'),
        q('mcq', 3, 'tense.past_perfect_continuous', { prompt: { bn: '"তুমি কতক্ষণ ধরে গাড়ি চালাচ্ছিলে (দুর্ঘটনার আগে)?" — কোনটি ঠিক?' }, options: ['How long were you driving?', 'How long had you been driving?', 'How long have you been driving?'], answer: 1, whyWrong: ['How long + অতীতের মুহূর্ত — had been।', null, 'দুর্ঘটনা অতীতে — have নয়।'] }, 'দুর্ঘটনার আগে পর্যন্ত গাড়ি চালানো চলছিল, তাই **had you been driving**; have হলে এখনো চলছে বোঝাত। যেমন: How long had he been sleeping?'),
        q('mcq', 3, 'tense.past_perfect_continuous', { prompt: { bn: '"কারখানা বন্ধ হওয়ার সময় সে পাঁচ বছর ধরে সেখানে কাজ করছিল।" — কোনটি ঠিক?' }, options: ['He was working there for five years when the factory closed.', 'He had been working there for five years when the factory closed.', 'He has worked there for five years when the factory closed.'], answer: 1, whyWrong: ['for + অতীত মুহূর্ত — had been।', null, 'অতীতের গল্পে has নয়।'] }, 'for + অতীতের মুহূর্ত — had been + -ing।'),
        q('fill', 1, 'tense.past_perfect_continuous', { prompt: { en: 'She had been writing letters ___ morning.', bn: '"সারা সকাল"' }, accept: ['all'] }, 'বাংলায় সারা সকাল বলা হয়েছে, আর পুরো সময়টা বোঝাতে **all** morning বসে। যেমন: It had been raining all night.'),
        q('fill', 2, 'tense.past_perfect_continuous', { prompt: { en: 'He had not ___ anything since morning, so he felt weak. (eat)', bn: '"সে সকাল থেকে কিছু খায়নি"' }, accept: ['eaten', 'had'] }, 'had not-এর পরে ক্রিয়ার তৃতীয় রূপ বসে: eat → ate → **eaten**। যেমন: She had not slept, so she was tired.'),
        q('error', 2, 'tense.past_perfect_continuous', { prompt: TAP, segments: ['I was working there', 'for five years', 'when the company closed.'], wrong: 0, fix: 'I had been working there' }, 'কোম্পানি বন্ধ হওয়ার আগে পাঁচ বছর ধরে কাজ চলছিল, তাই **I had been working there**। যেমন: He had been living there for a year when he married.'),
        q('error', 3, 'tense.past_perfect_continuous', { prompt: TAP, segments: ['The striker', 'had been scoring two goals', 'before half-time.'], wrong: 1, fix: 'had scored two goals' }, 'two goals গোনা হয়েছে, মানে শেষ হওয়া ফল, তাই -ing নয়, **had scored two goals**। যেমন: She had baked five cakes before lunch.'),
        q('correct', 2, 'tense.past_perfect_continuous', { prompt: { en: 'I had been knowing him for ten years.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I had known him for ten years.'] }, 'know অবস্থা বোঝায়, তাই had been knowing হয় না; বলতে হয় **had known**। যেমন: We had liked each other for years.'),
        q('translate', 2, 'tense.past_perfect_continuous', { prompt: { bn: 'তুমি কতক্ষণ ধরে গাড়ি চালাচ্ছিলে?' }, accept: ['How long had you been driving?'] }, '"চালাচ্ছিলে" অতীতের এক সময় পর্যন্ত চলেছে, তাই **had you been driving**। যেমন: How long had they been playing?'),
        q('translate', 3, 'tense.past_perfect_continuous', { prompt: { bn: 'চাকরি পাওয়ার আগে আমি তিন বছর ধরে কোচিং নিচ্ছিলাম।' }, accept: ['I had been taking coaching for three years before I got the job.', 'I had been taking coaching for three years before getting the job.', 'I had been attending coaching for three years before I got the job.'] }, 'চাকরির আগে তিন বছর ধরে কোচিং চলছিল, তাই **had been taking**; সময়ের দৈর্ঘ্যে for। যেমন: She had been learning typing for a month before the test.'),
      ],
    }),
  ],
};
