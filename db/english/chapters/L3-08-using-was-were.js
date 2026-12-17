'use strict';

/**
 * L3-08 Using Was and Were. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: was / were as the main verb (who, how, where, age, feelings in the past), was / were + -ing (past
 * continuous in use), and was / were + V3 (first look at the past passive, "I was born"). Full passive is L4-01.
 * "There was / were" is L3-13.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-08-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-08',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Was / were দিয়ে অতীতের বাক্য: কে ছিল, কেমন ছিল, কোথায় ছিল (I was ill yesterday), was / were + -ing (তখন করছিল), আর was / were + V3 (তৈরি হয়েছিল, জন্মেছিল — I was born in 2004)।',
    en: 'Was and were as the main verb, with -ing, and with V3 (including "I was born").',
  },
  prerequisites: ['L3-07', 'L2-06', 'L2-07'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Was and were as the main verb', bn: 'মূল ক্রিয়া হিসেবে was ও were' },
      minutes: 10,
      concepts: ['be.past_main'],
      learn: 'am / is / are-এর অতীত রূপ **was / were**। **I, he, she, it, একজন → was**; **we, you, they, বহুজন → were**। কে ছিল, কেমন ছিল, কোথায় ছিল, বয়স কত ছিল, কেমন লাগছিল — সব অতীতের বর্ণনায় এরাই বসে: I **was** ill yesterday. They **were** at home. She **was** ten then. বাংলায় "ছিল / ছিলাম / ছিলে" দেখলেই was / were ভাবো।',
      why: 'চিঠি, রিপোর্ট আর ঘটনার বর্ণনা প্রায় সবটাই অতীতে লেখা হয় — "The meeting was in the hall. The people were angry." বাঙালি ছাত্রছাত্রীরা প্রায়ই "you was", "they was" লেখে, বা অতীতের অবস্থায় is রেখে দেয় ("Yesterday he is ill")। আবার "আমি অসুস্থ ছিলাম" থেকে "I was being ill" লেখার ঝোঁক আছে। পরীক্ষায় কাল মেলানোর প্রশ্নে এগুলো বারবার আসে।',
      concept: `| এখন | অতীত | কর্তা |
|---|---|---|
| am | **was** | I |
| is | **was** | he, she, it, একজন |
| are | **were** | we, you, they, বহুজন |

**মনে রাখো:** you একজন হলেও **were** — You **were** right. (You was ✗)

বাংলা "ছিল" → was / were:
- আমি অসুস্থ **ছিলাম**। → I **was** ill.
- ওরা বাড়িতে **ছিল**। → They **were** at home.`,
      explain: `**অতীতের বর্ণনা — বর্তমান বাক্যের সঙ্গে মিলিয়ে দেখো:**

| এখন | অতীত |
|---|---|
| I am tired. | I **was** tired last night. |
| She is a teacher. | She **was** a teacher before. |
| The shop is closed. | The shop **was** closed yesterday. |
| We are in Siliguri. | We **were** in Siliguri last week. |
| You are late. | You **were** late again. |
| He is twenty. | He **was** twenty then. |

**না-বাচক:** was not (wasn't), were not (weren't) — I **wasn't** well. They **weren't** there.
**প্রশ্ন:** **Was** he at home? **Were** you ill? **Where were** you yesterday?

**সময়ের শব্দ দেখে বাছো:** yesterday, last week, then, in 2010, ago — এদের সঙ্গে is / are নয়, was / were।

**একক কর্তা লুকিয়ে থাকে:** Each of the students **was** present. The bag with all the books **was** heavy. — মূল কর্তা একবচন। (বিস্তারিত L1-10।)

**If I were — বিশেষ ব্যবহার:** কল্পনার বাক্যে I-এর সঙ্গেও were: If I **were** you, I would go. (L4-08-এ বিস্তারিত।)

**মনে রাখার উপায়:** বাক্যে সময়টা আগে খোঁজো — কাল, গত বছর, তখন। সময় অতীত হলে বাংলায় "ছিলাম / ছিল / ছিলে / ছিলেন" — সব একটাই প্রশ্নে আনো: কর্তা একজন (you বাদে) না বহুজন? একজন হলে was, বহুজন বা you হলে were।

**পরীক্ষার ফাঁদ:** "Yesterday he is absent." — সময় অতীত, তাই **was**।`,
      rules: [
        { formula: 'I / he / she / it + was · we / you / they + were', note: 'you একজন হলেও were।' },
        { formula: 'yesterday, last …, ago, then → was / were', note: 'অতীতের সময়ের শব্দের সঙ্গে is / are নয়।' },
      ],
      examples: [
        ex('আমি কাল অসুস্থ ছিলাম।', 'I was ill yesterday.', 'অতীত, I — was।'),
        ex('ওরা বাড়িতে ছিল।', 'They were at home.', 'বহুবচন — were।'),
        ex('তুমিই ঠিক ছিলে।', 'You were right.', 'you-এর সঙ্গে সবসময় were।'),
        ex('দোকানটা কাল বন্ধ ছিল।', 'The shop was closed yesterday.', 'অবস্থা — was।'),
        ex('তখন তার বয়স দশ।', 'She was ten then.', 'অতীতের বয়স — was।'),
        ex('কাল তুমি কোথায় ছিলে?', 'Where were you yesterday?', 'WH প্রশ্নেও were আগে।'),
      ],
      translate: [
        { bn: 'আমি কাল অসুস্থ ছিলাম।', en: 'I was ill yesterday.', note: '"ছিলাম" — was।' },
        { bn: 'তুমিই ঠিক ছিলে।', en: 'You were right.', literal: 'You was right.', note: 'you-এর সঙ্গে সবসময় were।' },
        { bn: 'সভা হলঘরে ছিল।', en: 'The meeting was in the hall.' },
        { bn: 'ছাত্ররা খুশি ছিল।', en: 'The students were happy.' },
      ],
      rightWrong: [
        { wrong: 'You was right.', right: 'You were right.', why: 'you-এর সঙ্গে সবসময় were।' },
        { wrong: 'Yesterday he is absent.', right: 'Yesterday he was absent.', why: 'yesterday — অতীত, তাই was।' },
        { wrong: 'They was at the station.', right: 'They were at the station.', why: 'they বহুবচন — were।' },
      ],
      mistakes: [
        { title: 'You was লেখা', body: 'you একজনকে বোঝালেও ক্রিয়া বহুবচনের মতো: **You are → You were।** You was সবসময় ভুল।' },
        { title: 'অতীতের অবস্থায় is', body: '**Last year the road is bad.** ভুল — সময় অতীত হলে **was**: **Last year the road was bad.**' },
      ],
      realLife: 'অফিসে অনুপস্থিতির কারণ বলতে: **"Sorry, I was ill yesterday. My mother was also in the hospital, so we were very busy."**',
      revision: [
        'I / একজন — was; we / you / they / বহুজন — were।',
        'you-এর সঙ্গে সবসময় were।',
        'yesterday, last, ago দেখলে was / were।',
        'না-বাচক: wasn\'t / weren\'t; প্রশ্নে was / were সামনে।',
      ],
      items: [
        q('mcq', 1, 'be.past_main', { prompt: { en: 'I ___ ill yesterday.', bn: 'ঠিক শব্দ বাছো।' }, options: ['am', 'was', 'were'], answer: 1, whyWrong: ['yesterday — অতীত।', null, 'I-এর সঙ্গে was।'] }, 'অতীত, I — was।'),
        q('mcq', 1, 'be.past_main', { prompt: { en: 'They ___ at home last night.', bn: 'ঠিক শব্দ বাছো।' }, options: ['was', 'were', 'are'], answer: 1, whyWrong: ['they বহুবচন।', null, 'last night — অতীত।'] }, 'বহুবচন, অতীত — were।'),
        q('mcq', 2, 'be.past_main', { prompt: { bn: '"তুমিই ঠিক ছিলে।" — কোনটি?' }, options: ['You was right.', 'You were right.', 'You are right.'], answer: 1, whyWrong: ['you-এর সঙ্গে was নয়।', null, '"ছিলে" — অতীত।'] }, 'you-এর সঙ্গে সবসময় were।'),
        q('mcq', 2, 'be.past_main', { prompt: { en: '___ he at the office yesterday?', bn: 'ঠিক শব্দ বাছো।' }, options: ['Were', 'Was', 'Did'], answer: 1, whyWrong: ['he একবচন।', null, 'be থাকলে did নয়।'] }, 'একবচন, অতীত — was সামনে।'),
        q('mcq', 3, 'be.past_main', { prompt: { en: 'Each of the students ___ present.', bn: 'ঠিক শব্দ বাছো।' }, options: ['were', 'was', 'are'], answer: 1, whyWrong: ['কর্তা each — একজন।', null, 'অতীত বাক্য, আর each একবচন।'] }, 'each — একবচন, was।'),
        q('mcq', 3, 'be.past_main', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Last year the road is very bad.', 'Last year the road was very bad.', 'Last year the road were very bad.'], answer: 1, whyWrong: ['last year — অতীত।', null, 'road একবচন।'] }, 'অতীত, একবচন — was।'),
        q('fill', 1, 'be.past_main', { prompt: { en: 'The shop ___ closed yesterday.', bn: '"দোকানটা কাল বন্ধ ছিল।"' }, accept: ['was'] }, 'একবচন, অতীত — was।'),
        q('fill', 2, 'be.past_main', { prompt: { en: 'Where ___ you last Sunday?', bn: '"গত রবিবার তুমি কোথায় ছিলে?"' }, accept: ['were'] }, 'you-এর সঙ্গে were।'),
        q('error', 2, 'be.past_main', { prompt: TAP, segments: ['My friends', 'was', 'very happy.'], wrong: 1, fix: 'were' }, 'friends বহুবচন — were।'),
        q('error', 3, 'be.past_main', { prompt: TAP, segments: ['Yesterday', 'the manager is', 'absent.'], wrong: 1, fix: 'the manager was' }, 'yesterday — অতীত, তাই was।'),
        q('correct', 2, 'be.past_main', { prompt: { en: 'My cousins was at the bus stand.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My cousins were at the bus stand.'] }, 'they বহুবচন — তাই were।'),
        q('translate', 2, 'be.past_main', { prompt: { bn: 'আমি কাল অসুস্থ ছিলাম।' }, accept: ['I was ill yesterday.', 'I was sick yesterday.', 'Yesterday I was ill.', 'Yesterday I was sick.', 'I was unwell yesterday.', 'Yesterday I was unwell.'] }, '"ছিলাম" — was।'),
        q('translate', 3, 'be.past_main', { prompt: { bn: 'ছাত্ররা খুশি ছিল, কিন্তু শিক্ষক রেগে ছিলেন।' }, accept: ['The students were happy but the teacher was angry.', 'The students were glad but the teacher was angry.', 'The students were pleased but the teacher was angry.', 'The students were happy but the teacher was upset.'] }, 'বহুবচন were, একবচন was।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Was and were + -ing', bn: 'Was ও were + -ing — তখন করছিল' },
      minutes: 10,
      concepts: ['be.past_ing'],
      learn: 'অতীতের কোনো এক মুহূর্তে যা চলছিল, তা বলতে **was / were + ক্রিয়া-ing**: I **was reading** at nine. They **were playing** when it started to rain. বাংলার "করছিলাম / করছিল" এই ছাঁচ। am / is / are + -ing-এর মতোই দুটো অংশ লাগে — was / were বাদ দেওয়া যায় না, -ing-ও বাদ দেওয়া যায় না। L2-07-এ এই কাল বিস্তারিত শিখেছ।',
      why: 'ঘটনার বর্ণনা, দুর্ঘটনার রিপোর্ট, সাক্ষীর বয়ান — "When the accident happened, I was waiting at the bus stop." — পরীক্ষার report writing-এ এই ছাঁচ খুব লাগে। বাঙালি ছাত্রছাত্রীরা "I reading when he came" বা "I was read" লেখে, আর "যখন…তখন" বাক্যে কোনটা was + -ing আর কোনটা V2 হবে তা গুলিয়ে ফেলে।',
      concept: `**দুটো অংশ:** was / were + ক্রিয়া-ing

| বাংলা | ইংরেজি |
|---|---|
| আমি পড়ছিলাম। | I **was reading**. |
| ওরা খেলছিল। | They **were playing**. |
| তুমি কী করছিলে? | What **were** you **doing**? |

**লম্বা কাজ + হঠাৎ ঘটনা:**
I **was reading** (চলছিল) when the light **went** off (হঠাৎ)।
লম্বা কাজ → was / were + -ing; হঠাৎ ঘটনা → V2।`,
      explain: `**নির্দিষ্ট সময়ে চলছিল:**
- At nine last night, I **was studying**.
- This time yesterday, we **were travelling** to Digha.

**when / while দিয়ে:**
| বাক্য | কোন অংশ চলছিল |
|---|---|
| I **was cooking** when the guests **arrived**. | রান্না (লম্বা) — অতিথি এলেন (হঠাৎ) |
| **While** she **was sleeping**, the phone **rang**. | ঘুম (লম্বা) — ফোন বাজল (হঠাৎ) |
| **While** I **was reading**, my brother **was watching** TV. | দুটোই একসঙ্গে চলছিল |

**while-এর পরে সাধারণত -ing রূপ, when-এর পরে প্রায়ই হঠাৎ ঘটনা (V2)।**

**না-বাচক ও প্রশ্ন:**
- I **wasn't sleeping**. They **weren't listening**.
- **Were** you **sleeping**? What **was** he **doing**?

**কোন ক্রিয়া -ing নেয় না:** know, want, like, believe — I **knew** him then (I was knowing ✗)।

**মনে রাখার উপায়:** বাংলা ক্রিয়ার শেষে "ছিলাম / ছিল" আর তার আগে "কর" থাকলে, অর্থাৎ "করছিলাম / করছিল" = was / were + -ing। একটা বাক্যে দুটো ঘটনা থাকলে প্রশ্ন করো — কোনটা আগে থেকে চলছিল? সেটাই -ing পাবে।

**পরীক্ষার ফাঁদ:** "When I was reached the station, the train was leaving." — reached হঠাৎ ঘটনা, was লাগবে না: **When I reached the station, the train was leaving.**`,
      rules: [
        { formula: 'subject + was / were + verb-ing', note: 'অতীতে চলছিল — "করছিলাম"।' },
        { formula: 'was / were + -ing (long action) + when + V2 (sudden action)', note: 'লম্বা কাজে -ing, হঠাৎ ঘটনায় V2।' },
      ],
      examples: [
        ex('আমি পড়ছিলাম।', 'I was reading.', 'was-এর পরে ক্রিয়া-ing।'),
        ex('ওরা মাঠে খেলছিল।', 'They were playing in the field.', 'বহুবচন — were + -ing।'),
        ex('অতিথিরা যখন এলেন, আমি রান্না করছিলাম।', 'I was cooking when the guests arrived.', 'লম্বা কাজ -ing, হঠাৎ ঘটনা V2।'),
        ex('সে যখন ঘুমোচ্ছিল, ফোনটা বাজল।', 'While she was sleeping, the phone rang.', 'while-এর পরে -ing।'),
        ex('তুমি কাল রাত ন\'টায় কী করছিলে?', 'What were you doing at nine last night?', 'প্রশ্নে were সামনে।'),
        ex('আমি শুনছিলাম না।', 'I wasn\'t listening.', 'না-বাচকে was-এর পরে not।'),
      ],
      translate: [
        { bn: 'আমি পড়ছিলাম।', en: 'I was reading.', literal: 'I reading.', note: 'was বাদ দেওয়া যায় না।' },
        { bn: 'অতিথিরা যখন এলেন, আমি রান্না করছিলাম।', en: 'I was cooking when the guests arrived.', note: 'অথবা When the guests arrived, I was cooking.' },
        { bn: 'তুমি কী করছিলে?', en: 'What were you doing?' },
        { bn: 'বৃষ্টি পড়ছিল।', en: 'It was raining.' },
      ],
      rightWrong: [
        { wrong: 'I reading when he came.', right: 'I was reading when he came.', why: 'was বাদ দেওয়া যায় না।' },
        { wrong: 'They were play cricket.', right: 'They were playing cricket.', why: 'were-এর পরে ক্রিয়া-ing।' },
        { wrong: 'When I was reached the station, the train left.', right: 'When I reached the station, the train had left.', why: 'পৌঁছনো হঠাৎ ঘটনা — শুধু V2; আর ট্রেন আগেই চলে গেলে had left।' },
      ],
      mistakes: [
        { title: 'Was / were + V1 বা V2', body: '**I was go. They were went.** ভুল — was / were-এর পরে কাজ বোঝাতে সবসময় **-ing** (বা কর্মবাচ্যে V3, পরের অংশে)।' },
        { title: 'দুটো ঘটনাতেই -ing', body: '**When the phone was ringing, I was taking a bath.** — দুটোই চলছিল বোঝায়। হঠাৎ বাজলে: **When the phone rang, I was taking a bath.**' },
      ],
      realLife: 'দুর্ঘটনার বিবরণে: **"I was waiting at the bus stop. A car was coming very fast. Suddenly it hit a cycle. People were shouting."**',
      revision: [
        '"করছিলাম / করছিল" = was / were + -ing।',
        'লম্বা কাজ -ing, হঠাৎ ঘটনা V2।',
        'while-এর পরে সাধারণত -ing।',
        'know, want, like — -ing নয়।',
      ],
      items: [
        q('mcq', 1, 'be.past_ing', { prompt: { bn: '"আমি পড়ছিলাম।" — কোনটি?' }, options: ['I reading.', 'I was reading.', 'I was read.'], answer: 1, whyWrong: ['was নেই।', null, 'was-এর পরে -ing লাগবে।'] }, 'was-এর পরে ক্রিয়া-ing।'),
        q('mcq', 1, 'be.past_ing', { prompt: { en: 'They ___ playing in the field.', bn: '"ওরা মাঠে খেলছিল।"' }, options: ['was', 'were', 'are'], answer: 1, whyWrong: ['they বহুবচন।', null, '"খেলছিল" — অতীত।'] }, 'বহুবচন — were।'),
        q('mcq', 2, 'be.past_ing', { prompt: { en: 'I was cooking when the guests ___.', bn: 'ঠিক রূপ বাছো।' }, options: ['were arriving', 'arrived', 'arrive'], answer: 1, whyWrong: ['অতিথি আসা হঠাৎ ঘটনা।', null, 'অতীতের বাক্য।'] }, 'হঠাৎ ঘটনা — V2।'),
        q('mcq', 2, 'be.past_ing', { prompt: { en: 'While she ___, the phone rang.', bn: 'ঠিক রূপ বাছো।' }, options: ['slept', 'was sleeping', 'is sleeping'], answer: 1, whyWrong: ['ঘুম চলছিল — লম্বা কাজ।', null, 'অতীতের বাক্য।'] }, 'while-এর পরে -ing।'),
        q('mcq', 3, 'be.past_ing', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['When I was reached home, it was raining.', 'When I reached home, it was raining.', 'When I reached home, it rained was.'], answer: 1, whyWrong: ['পৌঁছনো হঠাৎ — শুধু V2।', null, 'অর্থহীন ক্রম।'] }, 'হঠাৎ V2, চলছিল -ing।'),
        q('mcq', 3, 'be.past_ing', { prompt: { bn: '"আমি তখন ওকে চিনতাম।" — কোনটি?' }, options: ['I was knowing him then.', 'I knew him then.', 'I was know him then.'], answer: 1, whyWrong: ['know -ing নেয় না।', null, 'was-এর পরে V1 নয়।'] }, 'know — অবস্থা, -ing নয়।'),
        q('fill', 1, 'be.past_ing', { prompt: { en: 'It was ___. (rain)', bn: '"বৃষ্টি পড়ছিল।"' }, accept: ['raining'] }, 'was-এর পরে -ing।'),
        q('fill', 2, 'be.past_ing', { prompt: { en: 'What ___ you doing at nine last night?', bn: '"কাল রাত ন\'টায় কী করছিলে?"' }, accept: ['were'] }, 'you-এর সঙ্গে were।'),
        q('error', 2, 'be.past_ing', { prompt: TAP, segments: ['The children', 'were play', 'in the rain.'], wrong: 1, fix: 'were playing' }, 'were-এর পরে ক্রিয়া-ing।'),
        q('error', 3, 'be.past_ing', { prompt: TAP, segments: ['While I', 'cooked,', 'the light went off.'], wrong: 1, fix: 'was cooking,' }, 'রান্না চলছিল — was cooking।'),
        q('correct', 2, 'be.past_ing', { prompt: { en: 'I reading when he came.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I was reading when he came.'] }, 'was লাগবে।'),
        q('order', 2, 'be.past_ing', { prompt: { bn: 'সাজাও: "অতিথিরা যখন এলেন, আমি রান্না করছিলাম।"' }, answer: ['I', 'was cooking', 'when', 'the guests', 'arrived.'] }, 'লম্বা কাজ -ing, হঠাৎ ঘটনা V2।'),
        q('translate', 3, 'be.past_ing', { prompt: { bn: 'সে যখন ঘুমোচ্ছিল, ফোনটা বাজল।' }, accept: ['While she was sleeping, the phone rang.', 'While he was sleeping, the phone rang.', 'When she was sleeping, the phone rang.', 'When he was sleeping, the phone rang.', 'The phone rang while she was sleeping.', 'The phone rang while he was sleeping.', 'The phone rang when she was sleeping.', 'The phone rang when he was sleeping.'] }, 'ঘুম চলছিল (-ing), ফোন হঠাৎ (V2)।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Was and were + V3', bn: 'Was ও were + V3 — করা হয়েছিল' },
      minutes: 10,
      concepts: ['be.past_v3'],
      learn: 'কাজটা **কে করল** তার চেয়ে **কী হলো** বেশি জরুরি হলে ইংরেজিতে **was / were + V3**: The bridge **was built** in 1943. The thieves **were caught**. এখানে কর্তা কাজ করে না, কাজটা তার ওপর হয়। সবচেয়ে চেনা উদাহরণ: **I was born in 2004** — "আমি জন্মেছিলাম" ইংরেজিতে সবসময় was born। পুরো কর্মবাচ্য (voice change) পরে L4-01-এ শিখবে; এখানে শুধু ছাঁচটা চেনো।',
      why: 'জীবনবৃত্তান্ত, আবেদনপত্র আর ফর্মে "I was born on…" লিখতেই হয়, অথচ বাঙালি ছাত্রছাত্রীরা লেখে "I born in 2004" বা "I am born in 2004"। খবরের কাগজ আর রিপোর্ট লেখায় "The road was repaired. Two people were injured." ধরনের বাক্য সবচেয়ে বেশি থাকে। was + -ing আর was + V3 গুলিয়ে ফেললে অর্থই উল্টে যায়।',
      concept: `**দুই রকম was — অর্থ আলাদা:**
- The police **were catching** the thief. → পুলিশ ধরছিল (পুলিশ কাজ করছে)।
- The thief **was caught**. → চোরকে ধরা হয়েছিল (চোরের ওপর কাজ হলো)।

| বাংলা | ইংরেজি |
|---|---|
| সেতুটা ১৯৪৩-এ তৈরি হয়েছিল। | The bridge **was built** in 1943. |
| দুজন আহত হয়েছিল। | Two people **were injured**. |
| আমার জন্ম ২০০৪-এ। | I **was born** in 2004. |
| চিঠিগুলো পাঠানো হয়েছিল। | The letters **were sent**. |`,
      explain: `**ছাঁচ:** কর্তা (যার ওপর কাজ হলো) + was / were + V3

**V3 চেনা জরুরি (L1-03):**
| V1 | V3 |
|---|---|
| build | built |
| write | written |
| catch | caught |
| send | sent |
| give | given |
| hurt / injure | hurt / injured |

**"জন্ম" — সবসময় was / were born:**
- I **was born** in Malda. (I born ✗ · I am born ✗)
- আমরা দুজন একই বছরে জন্মেছি → We **were born** in the same year.
- "কোথায় জন্ম?" → Where **were** you **born**?

**কে করল বলতে চাইলে by:** The book **was written by** Rabindranath Tagore.

**was + -ing আর was + V3 তুলনা:**
| বাক্য | অর্থ |
|---|---|
| The workers **were building** the road. | শ্রমিকরা রাস্তা বানাচ্ছিল। |
| The road **was built** last year. | রাস্তাটা গত বছর তৈরি হয়েছিল। |

**খবরের ভাষা:** Two people **were injured** in the accident. The shop **was closed** by the police. — রিপোর্ট লেখায় এই ছাঁচ সবচেয়ে বেশি লাগে।

**মনে রাখার উপায়:** বাংলায় যদি "…হয়েছিল / …করা হয়েছিল / জন্মেছিল" দেখলে was / were + V3 ভাবো।

**পরীক্ষার ফাঁদ:** "The letter was wrote." — V2 নয়, V3: **The letter was written.**`,
      rules: [
        { formula: 'subject + was / were + V3 (+ by …)', note: 'কাজটা কর্তার ওপর হয়েছিল।' },
        { formula: 'I was born in / on …', note: 'জন্ম — সবসময় was / were born।' },
      ],
      examples: [
        ex('আমার জন্ম ২০০৪ সালে।', 'I was born in 2004.', 'জন্ম — was born।'),
        ex('সেতুটা ১৯৪৩-এ তৈরি হয়েছিল।', 'The bridge was built in 1943.', 'build-এর V3 built।'),
        ex('দুর্ঘটনায় দুজন আহত হয়েছিল।', 'Two people were injured in the accident.', 'বহুবচন — were।'),
        ex('চোরকে ধরা হয়েছিল।', 'The thief was caught.', 'catch-এর V3 caught।'),
        ex('বইটা রবীন্দ্রনাথ ঠাকুরের লেখা।', 'The book was written by Rabindranath Tagore.', 'কে করল — by।'),
        ex('তুমি কোথায় জন্মেছিলে?', 'Where were you born?', 'প্রশ্নে were সামনে।'),
      ],
      translate: [
        { bn: 'আমার জন্ম মালদায়।', en: 'I was born in Malda.', literal: 'My birth Malda.', note: 'জন্ম — was born।' },
        { bn: 'চিঠিগুলো কাল পাঠানো হয়েছিল।', en: 'The letters were sent yesterday.', note: 'বহুবচন — were sent।' },
        { bn: 'দুর্ঘটনায় দুজন আহত হয়েছিল।', en: 'Two people were injured in the accident.' },
        { bn: 'চোরকে ধরা হয়েছিল।', en: 'The thief was caught.' },
      ],
      rightWrong: [
        { wrong: 'I born in 2004.', right: 'I was born in 2004.', why: 'জন্ম বোঝাতে was লাগে।' },
        { wrong: 'I am born in Malda.', right: 'I was born in Malda.', why: 'জন্ম অতীতের ঘটনা — was।' },
        { wrong: 'The letter was wrote.', right: 'The letter was written.', why: 'was-এর পরে V3, V2 নয়।' },
      ],
      mistakes: [
        { title: 'Born-এর আগে was বাদ', body: 'ফর্মে **I born on 5 May 2004** ভুল — লেখো **I was born on 5 May 2004.**' },
        { title: 'V2 আর V3 গুলিয়ে ফেলা', body: '**The thief was catched. The road was build.** ভুল — was / were-এর পরে ঠিক V3: **caught, built।**' },
      ],
      realLife: 'আবেদনপত্রে আর খবরে: **"I was born in Malda in 2004. I was educated at a local school." / "The bridge was opened last week."**',
      revision: [
        'কাজটা কর্তার ওপর হলে: was / were + V3।',
        'জন্ম: I was born — I born বা I am born নয়।',
        'কে করল বলতে by।',
        'was building (করছিল) আর was built (তৈরি হয়েছিল) আলাদা।',
      ],
      items: [
        q('mcq', 1, 'be.past_v3', { prompt: { bn: '"আমার জন্ম ২০০৪ সালে।" — কোনটি?' }, options: ['I born in 2004.', 'I was born in 2004.', 'I am born in 2004.'], answer: 1, whyWrong: ['was নেই।', null, 'জন্ম অতীতের ঘটনা।'] }, 'জন্ম — was born।'),
        q('mcq', 1, 'be.past_v3', { prompt: { en: 'Two people ___ injured in the accident.', bn: 'ঠিক শব্দ বাছো।' }, options: ['was', 'were', 'is'], answer: 1, whyWrong: ['two people — বহুবচন।', null, 'দুর্ঘটনা অতীতে।'] }, 'বহুবচন — were।'),
        q('mcq', 2, 'be.past_v3', { prompt: { en: 'The bridge was ___ in 1943.', bn: 'ঠিক রূপ বাছো।' }, options: ['build', 'built', 'building'], answer: 1, whyWrong: ['was-এর পরে V3।', null, 'এর মানে হতো "বানাচ্ছিল" — সেতু নিজে বানায় না।'] }, 'build-এর V3 built।'),
        q('mcq', 2, 'be.past_v3', { prompt: { bn: '"চোরকে ধরা হয়েছিল।" — কোনটি?' }, options: ['The thief was catching.', 'The thief was caught.', 'The thief caught.'], answer: 1, whyWrong: ['এর মানে চোর ধরছিল।', null, 'এর মানে চোর (কিছু) ধরল।'] }, 'কাজটা চোরের ওপর — was caught।'),
        q('mcq', 3, 'be.past_v3', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The letter was wrote by my uncle.', 'The letter was written by my uncle.', 'The letter written was by my uncle.'], answer: 1, whyWrong: ['wrote V2 — V3 লাগবে।', null, 'ক্রম ভুল।'] }, 'was-এর পরে V3 (written), তারপর by।'),
        q('mcq', 3, 'be.past_v3', { prompt: { bn: '"শ্রমিকরা রাস্তা বানাচ্ছিল।" — কোনটি?' }, options: ['The workers were built the road.', 'The workers were building the road.', 'The road was building the workers.'], answer: 1, whyWrong: ['were + V3 মানে কাজ ওদের ওপর হয়েছে।', null, 'অর্থ উল্টে গেছে।'] }, 'শ্রমিকরা কাজ করছিল — were + -ing।'),
        q('fill', 1, 'be.past_v3', { prompt: { en: 'Where were you ___?', bn: '"তুমি কোথায় জন্মেছিলে?"' }, accept: ['born'] }, 'জন্ম — born।'),
        q('fill', 2, 'be.past_v3', { prompt: { en: 'The letters were ___ yesterday. (send)', bn: '"চিঠিগুলো কাল পাঠানো হয়েছিল।"' }, accept: ['sent', 'posted'] }, 'send-এর V3 sent।'),
        q('error', 2, 'be.past_v3', { prompt: TAP, segments: ['The thief', 'was catched', 'near the station.'], wrong: 1, fix: 'was caught' }, 'catch-এর V3 caught।'),
        q('error', 3, 'be.past_v3', { prompt: TAP, segments: ['My younger sister', 'born', 'in Siliguri.'], wrong: 1, fix: 'was born' }, 'born-এর আগে was লাগে।'),
        q('correct', 2, 'be.past_v3', { prompt: { en: 'I born in Malda.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I was born in Malda.'] }, 'জন্ম — was born।'),
        q('build', 2, 'be.past_v3', { prompt: { bn: 'শব্দগুলো দিয়ে বাক্য বানাও: "রাস্তাটা গত বছর তৈরি হয়েছিল।"' }, words: ['road', 'last', 'built', 'the', 'year', 'was'], accept: ['The road was built last year.', 'Last year the road was built.'] }, 'was-এর পরে V3 বসে।'),
        q('translate', 3, 'be.past_v3', { prompt: { bn: 'দুর্ঘটনায় দুজন আহত হয়েছিল।' }, accept: ['Two people were injured in the accident.', 'Two persons were injured in the accident.', 'Two people were hurt in the accident.', 'Two persons were hurt in the accident.', 'Two people were injured in an accident.', 'In the accident two people were injured.', 'Two were injured in the accident.'] }, 'বহুবচন — were + V3।'),
      ],
    }),
  ],
};
