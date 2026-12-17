'use strict';

/**
 * L3-05 Interrogative Sentences. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: yes / no questions by moving the first helping verb (be, have, modals), questions with do / does / did
 * (+ V1), negative questions, short answers, and question intonation. WH questions come in L3-06.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-05-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-05',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'হ্যাঁ / না প্রশ্ন: প্রথম সাহায্যকারীকে কর্তার আগে আনা, সাহায্যকারী না থাকলে do / does / did, না-বাচক প্রশ্ন, ছোট উত্তর (Yes, I do / No, she hasn\'t), আর প্রশ্নের সুর — কোথায় গলা ওঠে, কোথায় নামে।',
    en: 'Yes / no questions with helping verbs and with do / does / did, negative questions, short answers and intonation.',
  },
  prerequisites: ['L3-04'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Yes / no questions with be, have and modals', bn: 'হ্যাঁ / না প্রশ্ন — be, have ও modal দিয়ে' },
      minutes: 10,
      concepts: ['q.yesno_aux'],
      learn: 'হ্যাঁ / না প্রশ্ন বানাতে **প্রথম সাহায্যকারী ক্রিয়াকে কর্তার আগে নিয়ে এসো**, শেষে প্রশ্নচিহ্ন: He **is** coming → **Is** he coming? She **has** finished → **Has** she finished? You **can** swim → **Can** you swim? বাকি ক্রিয়ার দল যেমন ছিল তেমন থাকে। বাংলায় শুধু "কি" যোগ করলেই প্রশ্ন ("সে কি আসছে?") — ক্রম বদলায় না; ইংরেজিতে ক্রম বদলানোটাই প্রশ্নের চিহ্ন।',
      why: '"He is coming?" লিখে প্রশ্নচিহ্ন দিলে কথ্য ভাষায় চলে, কিন্তু লিখিত পরীক্ষায় সেটা ভুল। রূপান্তরের প্রশ্নে (assertive → interrogative) আর ইন্টারভিউ-এর প্রস্তুতিতে ঠিক প্রশ্ন গড়া জরুরি। নিয়মটা না-বাচকের মতোই সহজ — not-এর বদলে এখানে প্রথম সাহায্যকারী নিজেই জায়গা বদলায়।',
      concept: `বাংলা: "সে **কি** আসছে?" — কি যোগ, ক্রম একই।

ইংরেজি: সাহায্যকারী **সামনে** চলে আসে:
He **is** coming. → **Is** he coming?

সাহায্যকারী একাধিক হলে **শুধু প্রথমটা** সামনে আসে:
She **has been** waiting. → **Has** she **been** waiting?
It **will have been** done. → **Will** it **have been** done?`,
      explain: `**হ্যাঁ-বাচক → প্রশ্ন:**

| হ্যাঁ-বাচক | প্রশ্ন |
|---|---|
| She **is** a nurse. | **Is** she a nurse? |
| They **are** ready. | **Are** they ready? |
| He **was** at home. | **Was** he at home? |
| The train **has** left. | **Has** the train left? |
| You **can** drive. | **Can** you drive? |
| We **should** wait. | **Should** we wait? |
| It **will** rain today. | **Will** it rain today? |
| She **has been** waiting long. | **Has** she **been** waiting long? |

**কর্তা লম্বা হলেও নিয়ম একই:** The man in the blue shirt **is** your uncle. → **Is** the man in the blue shirt your uncle? — সাহায্যকারী পুরো কর্তার আগে যায়।

**না-বাচক প্রশ্ন (তাই না? / নয় কি?):**
- সংক্ষিপ্ত রূপ সামনে: **Isn't** he coming? **Haven't** you finished?
- পুরো রূপে not কর্তার পরে: **Is** he **not** coming? (Is not he coming ✗)

**am-এর প্রশ্ন:** **Am** I late? না-বাচকে: **Am I not** late? (কথ্যে Aren't I late?)

**মনে রাখার উপায়:** না-বাচকে প্রথম সাহায্যকারীর পরে not ঢোকে, প্রশ্নে সেই প্রথম সাহায্যকারীই সামনে যায় — দুটো নিয়মেরই কেন্দ্র "প্রথম সাহায্যকারী"।

**অনুবাদের সময়:** "কি" দেখলে প্রশ্ন; তারপর বাক্যটা আগে হ্যাঁ-বাচকে ইংরেজিতে ভাবো, প্রথম সাহায্যকারী খুঁজে সামনে আনো।

**পরীক্ষার ফাঁদ:** "Is not he coming?" — দেখতে ঠিক মনে হয়, কিন্তু পুরো রূপে not কর্তার পরে বসে: **Is he not coming?** সংক্ষিপ্ত রূপে একসঙ্গে সামনে: **Isn't he coming?**`,
      rules: [
        { formula: 'first helping verb + subject + rest of verb … ?', note: 'প্রথম সাহায্যকারী কর্তার আগে।' },
        { formula: 'Isn\'t he …? / Is he not …? (not: Is not he)', note: 'না-বাচক প্রশ্নে পুরো রূপে not কর্তার পরে।' },
      ],
      examples: [
        ex('সে কি নার্স?', 'Is she a nurse?', 'be সামনে।'),
        ex('ট্রেন কি ছেড়ে দিয়েছে?', 'Has the train left?', 'has সামনে।'),
        ex('তুমি কি গাড়ি চালাতে পারো?', 'Can you drive?', 'can সামনে।'),
        ex('সে কি অনেকক্ষণ অপেক্ষা করছে?', 'Has she been waiting long?', 'শুধু প্রথমটা সামনে।'),
        ex('নীল জামা পরা লোকটা কি তোমার কাকা?', 'Is the man in the blue shirt your uncle?', 'লম্বা কর্তা।'),
        ex('সে কি আসছে না?', 'Isn\'t he coming?', 'না-বাচক প্রশ্ন।'),
      ],
      translate: [
        { bn: 'ট্রেন কি ছেড়ে দিয়েছে?', en: 'Has the train left?', note: 'has সামনে।' },
        { bn: 'সে কি অনেকক্ষণ অপেক্ষা করছে?', en: 'Has she been waiting long?', note: 'has সামনে, been পরে।' },
        { bn: 'তুমি কি গাড়ি চালাতে পারো?', en: 'Can you drive?' },
        { bn: 'আজ কি বৃষ্টি হবে?', en: 'Will it rain today?' },
      ],
      rightWrong: [
        { wrong: 'The train has left?', right: 'Has the train left?', why: 'লেখায় সাহায্যকারী সামনে।' },
        { wrong: 'Has been she waiting?', right: 'Has she been waiting?', why: 'শুধু প্রথম সাহায্যকারী সামনে।' },
        { wrong: 'Is not he coming?', right: 'Is he not coming?', why: 'পুরো রূপে not কর্তার পরে।' },
      ],
      mistakes: [
        { title: 'ক্রম না বদলে প্রশ্নচিহ্ন', body: '"সে কি আসছে?" থেকে **He is coming?** — কথায় চলে, লেখায় নয়। লেখো **Is he coming?**' },
        { title: 'দুটো সাহায্যকারীই সামনে', body: '**Has been she working?** ✗ → **Has she been working?** — শুধু প্রথমটা সামনে আসে।' },
      ],
      realLife: 'কাউন্টারে জিজ্ঞেস করতে: **"Is this the queue for tickets? Has the 10:15 local left? Can I pay by UPI?"**',
      revision: [
        'প্রথম সাহায্যকারী কর্তার আগে।',
        'বাকি ক্রিয়ার দল জায়গায় থাকে।',
        'লম্বা কর্তা হলেও পুরো কর্তার আগে।',
        'Isn\'t he …? / Is he not …? — এই নিয়ম।',
      ],
      items: [
        q('mcq', 1, 'q.yesno_aux', { prompt: { en: 'She is a nurse.', bn: 'প্রশ্নবাচক রূপ কোনটি?' }, options: ['She is a nurse?', 'Is she a nurse?', 'Is a nurse she?'], answer: 1, whyWrong: ['লেখায় ক্রম বদলাতে হয়।', null, 'কর্তা সাহায্যকারীর ঠিক পরে।'] }, 'is সামনে।'),
        q('mcq', 1, 'q.yesno_aux', { prompt: { bn: '"তুমি কি গাড়ি চালাতে পারো?" — কোনটি?' }, options: ['Can you drive?', 'You can drive?', 'Do you can drive?'], answer: 0, whyWrong: [null, 'লেখায় ক্রম বদলাতে হয়।', 'modal-এর সঙ্গে do নয়।'] }, 'can সামনে।'),
        q('mcq', 2, 'q.yesno_aux', { prompt: { en: 'She has been waiting long.', bn: 'প্রশ্নবাচক রূপ কোনটি?' }, options: ['Has been she waiting long?', 'Has she been waiting long?', 'Is she been waiting long?'], answer: 1, whyWrong: ['শুধু প্রথমটা সামনে।', null, 'has-এর জায়গায় is নয়।'] }, 'has সামনে, been পরে।'),
        q('mcq', 2, 'q.yesno_aux', { prompt: { bn: '"সে কি আসছে না?" — কোনটি ঠিক?' }, options: ['Is not he coming?', 'Isn\'t he coming?', 'He not is coming?'], answer: 1, whyWrong: ['পুরো রূপে not কর্তার পরে।', null, 'ক্রম ভুল।'] }, 'Isn\'t he …? — এই নিয়ম।'),
        q('mcq', 3, 'q.yesno_aux', { prompt: { en: 'The man in the blue shirt is your uncle.', bn: 'প্রশ্নবাচক রূপ কোনটি?' }, options: ['The man is in the blue shirt your uncle?', 'Is the man in the blue shirt your uncle?', 'The man in the blue shirt is your uncle, is?'], answer: 1, whyWrong: ['is ভুল জায়গায়।', null, 'অর্থহীন।'] }, 'পুরো কর্তার আগে is।'),
        q('mcq', 3, 'q.yesno_aux', { prompt: { en: 'The work will have been finished by noon.', bn: 'প্রশ্নবাচক রূপ কোনটি?' }, options: ['Will the work have been finished by noon?', 'Will have the work been finished by noon?', 'Will have been the work finished by noon?'], answer: 0, whyWrong: [null, 'শুধু will সামনে।', 'শুধু will সামনে।'] }, 'প্রথম সাহায্যকারী — will।'),
        q('fill', 1, 'q.yesno_aux', { prompt: { en: '___ the train left?', bn: '"ট্রেন কি ছেড়ে দিয়েছে?"' }, accept: ['Has'] }, 'has সামনে।'),
        q('fill', 2, 'q.yesno_aux', { prompt: { en: '___ it rain today?', bn: '"আজ কি বৃষ্টি হবে?"' }, accept: ['Will'] }, 'will সামনে।'),
        q('error', 2, 'q.yesno_aux', { prompt: TAP, segments: ['Have been', 'the workers', 'paid this month?'], wrong: 0, fix: 'Have' }, 'শুধু have সামনে, been পরে।'),
        q('error', 3, 'q.yesno_aux', { prompt: TAP, segments: ['Is not', 'your brother', 'joining us tonight?'], wrong: 0, fix: 'Isn\'t' }, 'Isn\'t … বা Is your brother not …'),
        q('correct', 2, 'q.yesno_aux', { prompt: { en: 'You are ready for the interview?', bn: 'লিখিত প্রশ্নের রূপে লেখো।' }, accept: ['Are you ready for the interview?'] }, 'are সামনে।'),
        q('order', 2, 'q.yesno_aux', { prompt: { bn: 'সাজিয়ে প্রশ্ন বানাও: "সে কি অনেকক্ষণ অপেক্ষা করছে?"' }, answer: ['Has', 'she', 'been waiting', 'long?'] }, 'has + কর্তা + been + -ing।'),
        q('translate', 3, 'q.yesno_aux', { prompt: { bn: 'ট্রেন কি ছেড়ে দিয়েছে?' }, accept: ['Has the train left?', 'Has the train gone?', 'Has the train departed?', 'Has the train already left?'] }, 'has সামনে।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Questions with do / does / did', bn: 'Do / does / did দিয়ে প্রশ্ন' },
      minutes: 12,
      concepts: ['q.yesno_do'],
      learn: 'সাহায্যকারী না থাকলে (present আর past indefinite) প্রশ্নের জন্য **Do / Does / Did** সামনে আনতে হয়, আর **মূল ক্রিয়া V1**: You like tea → **Do** you like tea? He plays → **Does** he **play**? She went → **Did** she **go**? না-বাচকের মতোই — s আর অতীত do-পরিবারে চলে যায়। Does he plays ✗, Did she went ✗।',
      why: '"Does he knows?", "Did you went?", "You like tea?" — প্রশ্ন গড়ার এই তিনটে ভুল সবচেয়ে চেনা। ইন্টারভিউতে, ফোনে, অফিসে প্রশ্ন করতে হয় রোজ; আর পরীক্ষার রূপান্তর প্রশ্নে do-পরিবার না আনলে বা ক্রিয়ার রূপ ভুল হলে পুরো নম্বর কাটে। না-বাচকের নিয়ম জানা থাকলে এটা প্রায় একই।',
      concept: `বাংলা: "তুমি কি চা ভালোবাসো?" — কি যোগ।

ইংরেজি — কোনো সাহায্যকারী নেই (like), তাই আনতে হয়:
**Do** you like tea?

| কর্তা / কাল | সামনে | ক্রিয়া |
|---|---|---|
| I, you, we, they (present) | Do | V1 |
| he, she, it, Rina (present) | Does | V1 |
| সবাই (past) | Did | V1 |`,
      explain: `**হ্যাঁ-বাচক → প্রশ্ন:**

| হ্যাঁ-বাচক | প্রশ্ন |
|---|---|
| You like tea. | **Do** you **like** tea? |
| They live in Howrah. | **Do** they **live** in Howrah? |
| He plays football. | **Does** he **play** football? |
| The shop opens at nine. | **Does** the shop **open** at nine? |
| She went to the fair. | **Did** she **go** to the fair? |
| You saw the notice. | **Did** you **see** the notice? |
| You have a pen. | **Do** you **have** a pen? |

**চেনা ভুল:**

| ✗ ভুল | ✓ ঠিক |
|---|---|
| Does he plays football? | Does he **play** football? |
| Did she went? | Did she **go**? |
| Do he know you? | **Does** he know you? |
| You like tea? (লেখায়) | **Do** you like tea? |
| Have you a pen? | **Do you have** a pen? |

**না-বাচক প্রশ্ন:** **Don't** you like tea? **Didn't** she call you? — পুরো রূপে: Do you **not** like tea?

**কখন do লাগে না:** সাহায্যকারী আগে থেকে থাকলে — Is, Has, Can, Will। "Do you can…?", "Does he is…?" — অসম্ভব রূপ। আর be মূল ক্রিয়া হলে do নয়: **Are** you a student? (Do you are ✗)

**ছোট উত্তরেও একই পরিবার:** Do দিয়ে প্রশ্ন হলে উত্তরে do, Does দিয়ে হলে does, আর Did দিয়ে হলে did ফিরে আসে — পরের অংশে এটা বিস্তারিত দেখবে। তাই প্রশ্ন গড়ার সময় ঠিক সাহায্যকারী বাছলে উত্তরও আপনা থেকে ঠিক হয়।

**মনে রাখার উপায়:** প্রশ্ন বানানোর আগে নিজেকে জিজ্ঞেস করো — "বাক্যে কি is / has / can / will জাতীয় কেউ আছে?" থাকলে তাকে সামনে আনো; না থাকলে do / does / did ডাকো।

**অনুবাদের সময়:** "করো / করে কি?" → Do / Does; "করেছিলে / করলে কি?" → Did। ক্রিয়া সবসময় মূল রূপে।

**পরীক্ষার ফাঁদ:** "Does the children…?" — কর্তা বহুবচন (children), তাই **Do** the children…? কর্তা লম্বা বা অনিয়মিত বহুবচন হলে do / does বাছাইয়ে ভুল হয়।`,
      rules: [
        { formula: 'Do / Does / Did + subject + V1 … ?', note: 'সাহায্যকারী না থাকলে do-পরিবার; ক্রিয়া V1।' },
        { formula: 'no do with be or modals: Are you …? Can you …?', note: 'be বা modal থাকলে do লাগে না।' },
      ],
      examples: [
        ex('তুমি কি চা ভালোবাসো?', 'Do you like tea?', 'do + V1 — এই নিয়ম।'),
        ex('সে কি ফুটবল খেলে?', 'Does he play football?', 'does + V1 — এই নিয়ম।'),
        ex('দোকানটা কি ন\'টায় খোলে?', 'Does the shop open at nine?', 'does + V1 — এই নিয়ম।'),
        ex('সে কি মেলায় গিয়েছিল?', 'Did she go to the fair?', 'did + V1 — এই নিয়ম।'),
        ex('তোমার কাছে কি পেন আছে?', 'Do you have a pen?', 'do you have — এই নিয়ম।'),
        ex('সে কি তোমাকে ফোন করেনি?', 'Didn\'t she call you?', 'না-বাচক প্রশ্ন।'),
      ],
      translate: [
        { bn: 'দোকানটা কি ন\'টায় খোলে?', en: 'Does the shop open at nine?', note: 'does + V1 — এই নিয়ম।' },
        { bn: 'তোমার কাছে কি পেন আছে?', en: 'Do you have a pen?', note: 'do you have — এই নিয়ম।' },
        { bn: 'সে কি মেলায় গিয়েছিল?', en: 'Did she go to the fair?' },
        { bn: 'বাচ্চারা কি দুধ খায়?', en: 'Do the children drink milk?' },
      ],
      rightWrong: [
        { wrong: 'Does he plays football?', right: 'Does he play football?', why: 'does + V1 — এই নিয়ম।' },
        { wrong: 'Did she went to the fair?', right: 'Did she go to the fair?', why: 'did + V1 — এই নিয়ম।' },
        { wrong: 'Does the children drink milk?', right: 'Do the children drink milk?', why: 'children বহুবচন — do।' },
      ],
      mistakes: [
        { title: 'প্রশ্নেও s / অতীত রেখে দেওয়া', body: '**Does she knows? Did they saw?** — চিহ্ন দু\'বার। ঠিক: **Does she know? Did they see?**' },
        { title: 'be-এর সঙ্গে do', body: '**Do you are ready? Did he was there?** ✗ → **Are you ready? Was he there?** be নিজেই সামনে আসে।' },
      ],
      realLife: 'অফিসে নতুন সহকর্মীকে: **"Do you live nearby? Did you find the office easily? Does the bus stop near your house?"**',
      revision: [
        'সাহায্যকারী নেই → Do / Does / Did সামনে।',
        'মূল ক্রিয়া V1।',
        'একবচনে Does; অতীতে Did।',
        'be বা modal থাকলে do নয়।',
      ],
      items: [
        q('mcq', 1, 'q.yesno_do', { prompt: { en: 'He plays football.', bn: 'প্রশ্নবাচক রূপ কোনটি?' }, options: ['Does he plays football?', 'Does he play football?', 'Do he play football?'], answer: 1, whyWrong: ['s দু\'বার।', null, 'একবচন — does।'] }, 'does + V1 — এই নিয়ম।'),
        q('mcq', 1, 'q.yesno_do', { prompt: { en: 'She went to the fair.', bn: 'প্রশ্নবাচক রূপ কোনটি?' }, options: ['Did she went to the fair?', 'Did she go to the fair?', 'Does she went to the fair?'], answer: 1, whyWrong: ['অতীত দু\'বার।', null, 'অতীত — did।'] }, 'did + V1 — এই নিয়ম।'),
        q('mcq', 2, 'q.yesno_do', { prompt: { en: '___ the children drink milk?', bn: 'ঠিক শব্দ বাছো।' }, options: ['Does', 'Do', 'Is'], answer: 1, whyWrong: ['children বহুবচন।', null, 'drink-এর সঙ্গে is নয়।'] }, 'বহুবচন — do।'),
        q('mcq', 2, 'q.yesno_do', { prompt: { bn: '"তুমি কি তৈরি?" — কোনটি?' }, options: ['Do you are ready?', 'Are you ready?', 'Do you ready?'], answer: 1, whyWrong: ['be-এর সঙ্গে do নয়।', null, 'ক্রিয়া নেই।'] }, 'be নিজেই সামনে।'),
        q('mcq', 3, 'q.yesno_do', { prompt: { bn: '"তোমার কাছে কি পেন আছে?" — আজকের ইংরেজিতে কোনটি?' }, options: ['Have you a pen?', 'Do you have a pen?', 'Are you have a pen?'], answer: 1, whyWrong: ['পুরোনো ধাঁচ।', null, 'be + have অসম্ভব।'] }, 'Do you have …? — এই নিয়ম।'),
        q('mcq', 3, 'q.yesno_do', { prompt: { bn: 'কোন প্রশ্নে ভুল আছে?' }, options: ['Does the shop open at nine?', 'Did you saw the notice?', 'Do they live in Howrah?'], answer: 1, whyWrong: ['ঠিক আছে।', null, 'ঠিক আছে।'] }, 'did + V1 (see) — এই নিয়ম।'),
        q('fill', 1, 'q.yesno_do', { prompt: { en: '___ you like tea?', bn: '"তুমি কি চা ভালোবাসো?"' }, accept: ['Do'] }, 'you — do — এই নিয়ম।'),
        q('fill', 2, 'q.yesno_do', { prompt: { en: 'Did you ___ the notice? (see)', bn: '"তুমি কি নোটিসটা দেখেছিলে?"' }, accept: ['see', 'read'] }, 'did + V1 — এই নিয়ম।'),
        q('error', 2, 'q.yesno_do', { prompt: TAP, segments: ['Does your father', 'works', 'in a bank?'], wrong: 1, fix: 'work' }, 'does + V1 — এই নিয়ম।'),
        q('error', 3, 'q.yesno_do', { prompt: TAP, segments: ['Do', 'your sister', 'teach in a school?'], wrong: 0, fix: 'Does' }, 'একবচন — does।'),
        q('correct', 2, 'q.yesno_do', { prompt: { en: 'Did they found the key?', bn: 'প্রশ্নটি ঠিক করে লেখো।' }, accept: ['Did they find the key?'] }, 'did + V1 — এই নিয়ম।'),
        q('order', 2, 'q.yesno_do', { prompt: { bn: 'সাজিয়ে প্রশ্ন বানাও: "দোকানটা কি ন\'টায় খোলে?"' }, answer: ['Does', 'the shop', 'open', 'at nine?'] }, 'does + কর্তা + V1।'),
        q('translate', 3, 'q.yesno_do', { prompt: { bn: 'সে কি মেলায় গিয়েছিল?' }, accept: ['Did she go to the fair?', 'Did he go to the fair?', 'Had she gone to the fair?', 'Had he gone to the fair?', 'Did she go to the mela?', 'Did he go to the mela?'] }, 'did + V1 — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Short answers and intonation', bn: 'ছোট উত্তর ও প্রশ্নের সুর' },
      minutes: 10,
      concepts: ['q.short_answer_intonation'],
      learn: 'হ্যাঁ / না প্রশ্নের স্বাভাবিক উত্তর ছোট: **Yes / No + কর্তা (সর্বনাম) + প্রশ্নের সাহায্যকারী**। Are you ready? — **Yes, I am.** Does he smoke? — **No, he doesn\'t.** Can you come? — **Yes, I can.** হ্যাঁ-উত্তরে সংক্ষিপ্ত রূপ চলে না (Yes, I\'m ✗)। আর বলার সময়: হ্যাঁ / না প্রশ্নে শেষে **গলা ওঠে ↗**, WH প্রশ্নে সাধারণত **নামে ↘**।',
      why: 'শুধু "Yes" বা "No" বললে উত্তর রূঢ় শোনায়, আবার পুরো বাক্য ফিরিয়ে বলা ("Yes, I am ready for the interview") ভারী লাগে। ইন্টারভিউ আর মৌখিক পরীক্ষায় ছোট উত্তর আত্মবিশ্বাসী আর স্বাভাবিক শোনায়। আর সুর ভুল হলে প্রশ্নটা হুকুম বা বিবৃতির মতো শোনায় — বিশেষ করে ফোনে।',
      concept: `বাংলা: "তুমি কি তৈরি?" — "হ্যাঁ।" / "হ্যাঁ, তৈরি।"

ইংরেজি: প্রশ্নের সাহায্যকারীটাই উত্তরে ফিরে আসে:
- **Are** you ready? — Yes, I **am**.
- **Does** he smoke? — No, he **doesn't**.
- **Has** the bus come? — No, it **hasn't**.
- **Can** you swim? — Yes, I **can**.

উত্তরে কর্তা সর্বনাম হয় (the bus → it, your mother → she)।`,
      explain: `**ছোট উত্তরের টেবিল:**

| প্রশ্ন | হ্যাঁ | না |
|---|---|---|
| Are you a student? | Yes, I **am**. | No, I**'m not**. |
| Is your mother at home? | Yes, **she is**. | No, she **isn't**. |
| Do you live here? | Yes, I **do**. | No, I **don't**. |
| Does the bus stop here? | Yes, **it does**. | No, it **doesn't**. |
| Did they win? | Yes, they **did**. | No, they **didn't**. |
| Have you eaten? | Yes, I **have**. | No, I **haven't**. |
| Will you come? | Yes, I **will**. | No, I **won't**. |
| Can she sing? | Yes, she **can**. | No, she **can't**. |

**তিনটে নিয়ম:**
- হ্যাঁ-উত্তরে সংক্ষিপ্ত রূপ নয়: Yes, I am (Yes, I'm ✗); Yes, she is (Yes, she's ✗)।
- কর্তা বদলে সর্বনাম: Is **your mother** at home? — Yes, **she** is।
- "you" প্রশ্নে উত্তরে **I** বা **we**: Are you ready? — Yes, I am।

**না-বাচক প্রশ্নের উত্তর — বাংলার উল্টো!**
"Didn't you go?" (তুমি যাওনি?) —
- গিয়েছিলে → **Yes, I did.** (বাংলায় "না, গিয়েছিলাম")
- যাওনি → **No, I didn't.** (বাংলায় "হ্যাঁ, যাইনি")
ইংরেজিতে Yes / No ঘটনার সঙ্গে মেলে, প্রশ্নের সঙ্গে নয়।

**সুর (intonation):**
- হ্যাঁ / না প্রশ্ন — শেষে ওঠে: Are you coming ↗?
- WH প্রশ্ন — শেষে নামে: Where are you going ↘?
- বিবৃতি — নামে: I am going home ↘.

**মনে রাখার উপায়:** প্রশ্নের প্রথম শব্দটা (Are / Does / Can) ধরে রাখো — উত্তরে সেটাই ফেরত দাও, শুধু কর্তার পরে।

**পরীক্ষার ফাঁদ:** "Didn't you eat?" — খেয়েছ হলে **Yes, I did**। বাংলার অভ্যাসে "No, I did" বললে অর্থ গুলিয়ে যায়।`,
      rules: [
        { formula: 'Yes / No + pronoun + the question\'s helping verb', note: 'প্রশ্নের সাহায্যকারীই উত্তরে ফেরে।' },
        { formula: 'Yes, I am (not: Yes, I\'m) · answer the fact, not the question', note: 'হ্যাঁ-উত্তরে সংক্ষিপ্ত রূপ নয়; Yes / No ঘটনা অনুযায়ী।' },
      ],
      examples: [
        ex('তুমি কি তৈরি? — হ্যাঁ।', 'Are you ready? — Yes, I am.', 'am ফেরে।'),
        ex('উনি কি সিগারেট খান? — না।', 'Does he smoke? — No, he doesn\'t.', 'does ফেরে।'),
        ex('মা কি বাড়িতে আছেন? — হ্যাঁ।', 'Is your mother at home? — Yes, she is.', 'সর্বনাম she।'),
        ex('বাস কি এসেছে? — না।', 'Has the bus come? — No, it hasn\'t.', 'it — এই নিয়ম।'),
        ex('তুমি যাওনি? — (গিয়েছিলাম)', 'Didn\'t you go? — Yes, I did.', 'ঘটনা অনুযায়ী Yes।'),
        ex('তুমি কি আসবে? — হ্যাঁ।', 'Will you come? — Yes, I will.', 'will ফেরে।'),
      ],
      translate: [
        { bn: 'মা কি বাড়িতে আছেন? — হ্যাঁ, আছেন।', en: 'Is your mother at home? — Yes, she is.', note: 'সর্বনাম she।' },
        { bn: 'বাস কি এসেছে? — না, আসেনি।', en: 'Has the bus come? — No, it hasn\'t.', note: 'has ফেরে।' },
        { bn: 'তুমি কি আসবে? — হ্যাঁ, আসব।', en: 'Will you come? — Yes, I will.' },
        { bn: 'ওরা কি জিতেছিল? — না।', en: 'Did they win? — No, they didn\'t.' },
      ],
      rightWrong: [
        { wrong: 'Are you ready? — Yes, I\'m.', right: 'Are you ready? — Yes, I am.', why: 'হ্যাঁ-উত্তরে সংক্ষিপ্ত রূপ নয়।' },
        { wrong: 'Does he smoke? — No, he isn\'t.', right: 'Does he smoke? — No, he doesn\'t.', why: 'প্রশ্নের does ফেরে।' },
        { wrong: 'Is your mother at home? — Yes, your mother is.', right: 'Is your mother at home? — Yes, she is.', why: 'উত্তরে সর্বনাম।' },
      ],
      mistakes: [
        { title: 'প্রশ্নের সাহায্যকারী না মেলানো', body: '**Do you like it? — Yes, I am.** ✗ → **Yes, I do.** প্রশ্নে do, উত্তরেও do।' },
        { title: 'না-বাচক প্রশ্নে বাংলার মতো উত্তর', body: '"Haven\'t you eaten?" — খেয়েছ হলে **Yes, I have**, না খেলে **No, I haven\'t**। "No, I have" — বিভ্রান্তিকর।' },
      ],
      realLife: 'ইন্টারভিউতে: **"Are you from Bardhaman?" — "Yes, I am." "Have you worked before?" — "No, I haven\'t, but I have done an internship."**',
      revision: [
        'প্রশ্নের সাহায্যকারী উত্তরে ফেরে।',
        'Yes, I am — Yes, I\'m নয়।',
        'উত্তরে সর্বনাম (she, it, they)।',
        'হ্যাঁ / না প্রশ্নে সুর ওঠে, WH-এ নামে।',
      ],
      items: [
        q('mcq', 1, 'q.short_answer_intonation', { prompt: { en: 'Does the bus stop here? — Yes, ___.', bn: 'ঠিক ছোট উত্তর বাছো।' }, options: ['it does', 'it is', 'it stops here does'], answer: 0, whyWrong: [null, 'প্রশ্নে does।', 'অর্থহীন।'] }, 'does ফেরে।'),
        q('mcq', 1, 'q.short_answer_intonation', { prompt: { en: 'Are you a student? — Yes, ___.', bn: 'ঠিক ছোট উত্তর বাছো।' }, options: ['I\'m', 'I am', 'you are'], answer: 1, whyWrong: ['হ্যাঁ-উত্তরে সংক্ষিপ্ত রূপ নয়।', null, 'উত্তরে I।'] }, 'Yes, I am — এই নিয়ম।'),
        q('mcq', 2, 'q.short_answer_intonation', { prompt: { en: 'Is your mother at home? — No, ___.', bn: 'ঠিক ছোট উত্তর বাছো।' }, options: ['she isn\'t', 'she doesn\'t', 'your mother not'], answer: 0, whyWrong: [null, 'প্রশ্নে is।', 'ক্রিয়া নেই।'] }, 'সর্বনাম + isn\'t।'),
        q('mcq', 2, 'q.short_answer_intonation', { prompt: { en: 'Have you eaten? — No, ___.', bn: 'ঠিক ছোট উত্তর বাছো।' }, options: ['I didn\'t', 'I haven\'t', 'I don\'t'], answer: 1, whyWrong: ['প্রশ্নে have।', null, 'প্রশ্নে have।'] }, 'have ফেরে।'),
        q('mcq', 3, 'q.short_answer_intonation', { prompt: { bn: '"Didn\'t you go to the meeting?" — তুমি গিয়েছিলে। ঠিক উত্তর কোনটি?' }, options: ['No, I did.', 'Yes, I did.', 'Yes, I didn\'t.'], answer: 1, whyWrong: ['বিভ্রান্তিকর মিশ্রণ।', null, 'গিয়েছিলে — didn\'t নয়।'] }, 'ঘটনা অনুযায়ী — Yes, I did।'),
        q('mcq', 3, 'q.short_answer_intonation', { prompt: { bn: 'কোন প্রশ্নে সাধারণত শেষে গলা ওঠে (↗)?' }, options: ['Where do you live?', 'Do you live here?', 'What is your name?'], answer: 1, whyWrong: ['WH প্রশ্ন — নামে।', null, 'WH প্রশ্ন — নামে।'] }, 'হ্যাঁ / না প্রশ্নে সুর ওঠে।'),
        q('fill', 1, 'q.short_answer_intonation', { prompt: { en: 'Can she sing? — Yes, she ___.', bn: 'ছোট উত্তর পূরণ করো।' }, accept: ['can'] }, 'can ফেরে।'),
        q('fill', 2, 'q.short_answer_intonation', { prompt: { en: 'Did they win? — No, they ___.', bn: 'ছোট উত্তর পূরণ করো (সংক্ষিপ্ত রূপ)।' }, accept: ['didn\'t'] }, 'did ফেরে।'),
        q('error', 2, 'q.short_answer_intonation', { prompt: TAP, segments: ['"Do you like fish?"', '"Yes,', 'I am."'], wrong: 2, fix: 'I do."' }, 'প্রশ্নে do — উত্তরে do।'),
        q('error', 3, 'q.short_answer_intonation', { prompt: TAP, segments: ['"Is the bank open today?"', '"No,', 'the bank isn\'t."'], wrong: 2, fix: 'it isn\'t."' }, 'উত্তরে সর্বনাম।'),
        q('correct', 2, 'q.short_answer_intonation', { prompt: { en: 'Can your brother drive? — Yes, he does.', bn: 'উত্তরটি ঠিক করে লেখো।' }, accept: ['Can your brother drive? — Yes, he can.', 'Yes, he can.'] }, 'প্রশ্নে can — উত্তরেও can।'),
        q('translate', 2, 'q.short_answer_intonation', { prompt: { bn: 'বাস কি এসেছে? — না, আসেনি।' }, accept: ['Has the bus come? — No, it hasn\'t.', 'Has the bus arrived? — No, it hasn\'t.', 'Has the bus come? No, it hasn\'t.', 'Has the bus arrived? No, it hasn\'t.'] }, 'has ফেরে।'),
        q('translate', 3, 'q.short_answer_intonation', { prompt: { bn: 'মা কি বাড়িতে আছেন? — হ্যাঁ, আছেন।' }, accept: ['Is your mother at home? — Yes, she is.', 'Is mother at home? — Yes, she is.', 'Is your mother at home? Yes, she is.', 'Is mother at home? Yes, she is.', 'Is Ma at home? — Yes, she is.'] }, 'সর্বনাম + is।'),
      ],
    }),
  ],
};
