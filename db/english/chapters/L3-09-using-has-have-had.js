'use strict';

/**
 * L3-09 Using Has, Have and Had. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: have / has / had for possession (Bengali "আমার … আছে"), have / has / had as helping verbs in the perfect
 * tenses (a review linking L2-04 and L2-08), have to / has to / had to (obligation, Bengali "…তে হবে"), and
 * have something done (getting a service: "চুল কাটালাম").
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-09-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-09',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Have / has / had-এর চার কাজ: কিছু থাকা ("আমার একটা সাইকেল আছে" → I have a bicycle), perfect tense-এর সাহায্যকারী (I have finished), বাধ্যবাধকতা ("আমাকে যেতে হবে" → I have to go), আর অন্যকে দিয়ে কাজ করানো (I had my hair cut)।',
    en: 'Have, has and had for possession, in perfect tenses, for obligation (have to) and for services (have something done).',
  },
  prerequisites: ['L0-11', 'L2-04', 'L2-08'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Have, has, had for possession', bn: 'কিছু থাকা — have, has, had' },
      minutes: 10,
      concepts: ['have.possession'],
      learn: 'কারও কিছু **আছে** বলতে ইংরেজিতে **have / has**: I **have** a bicycle. She **has** two brothers. অতীতে সবার জন্য **had**: We **had** a cow. বাংলায় বাক্য শুরু হয় "আমার…" দিয়ে আর শেষে "আছে" — "আমার একটা সাইকেল আছে"। ইংরেজিতে মানুষটা কর্তা হয়ে সামনে আসে, আর "আছে"-র জায়গায় have / has বসে। **I, we, you, they → have**; **he, she, it, একজন → has**।',
      why: '"My one bicycle is there", "I am having a bicycle", "He have two sons" — বাংলার "আমার…আছে" থেকে আক্ষরিক অনুবাদে এই ভুলগুলো হয়। নিজের পরিবার, সম্পত্তি, যোগ্যতার কথা বলতে ("I have a degree in Commerce", "I have two years\' experience") — ইন্টারভিউ, আবেদনপত্র, ফর্ম সবখানে এই ছাঁচ লাগে।',
      concept: `বাংলা: "**আমার** একটা সাইকেল **আছে**।"
ইংরেজি: **I have** a bicycle.

| কর্তা | এখন | অতীত |
|---|---|---|
| I, we, you, they | have | had |
| he, she, it, Rina | has | had |

**না-বাচক ও প্রশ্ন — do লাগে:**
- I **don't have** a car. She **doesn't have** a phone.
- **Do** you **have** a pen? **Does** he **have** a job?
- **Did** you **have** a dog? (অতীত)`,
      explain: `**"আমার…আছে" থেকে ইংরেজি — ধাপে ধাপে:**
1. কার আছে? → সে কর্তা (আমার → I, ওর → he / she)।
2. "আছে" → have / has (অতীতে "ছিল" → had)।
3. কী আছে? → কর্ম।

| বাংলা | ইংরেজি |
|---|---|
| আমার দুটো ভাই আছে। | I **have** two brothers. |
| ওর একটা দোকান আছে। | He **has** a shop. |
| আমাদের একটা গরু ছিল। | We **had** a cow. |
| তোমার কি পেন আছে? | **Do** you **have** a pen? |
| ওর কোনো চাকরি নেই। | She **doesn't have** a job. |

**অসুখও have দিয়ে:** I **have** a headache / a fever / a cold. (আমার মাথা ধরেছে / জ্বর / সর্দি)

**I am having — কখন চলে?** "থাকা" অর্থে নয়: I am having a car ✗। কিন্তু খাওয়া, স্নান, সময় কাটানো অর্থে চলে: I **am having** lunch. We **are having** a good time.

**has-এর পরে s নয়, আর does-এর পরে have:**
- He **has** a car. (He have ✗)
- **Does** he **have** a car? (Does he has ✗)

**পুরোনো ধাঁচ:** Have you a pen? / I haven't a car — ব্রিটিশ বইয়ে দেখবে, কিন্তু আজকের ইংরেজিতে do দিয়েই বলো।

**মনে রাখার উপায়:** বাংলার "আমার" মানে আসলে "আমি রাখি" — তাই I have।

**পরীক্ষার ফাঁদ:** "He don't have any money." — he একবচন, তাই **doesn't**: He **doesn't have** any money.`,
      rules: [
        { formula: 'I / we / you / they have · he / she / it has · past: had', note: '"আমার…আছে" → I have।' },
        { formula: 'don\'t / doesn\'t / didn\'t have · Do / Does / Did … have …?', note: 'না-বাচক আর প্রশ্নে do-পরিবার, তারপর have।' },
      ],
      examples: [
        ex('আমার একটা সাইকেল আছে।', 'I have a bicycle.', '"আমার" থেকে I।'),
        ex('ওর দুটো ভাই আছে।', 'She has two brothers.', 'একবচন — has।'),
        ex('আমাদের একটা গরু ছিল।', 'We had a cow.', '"ছিল" — had।'),
        ex('তোমার কি পেন আছে?', 'Do you have a pen?', 'প্রশ্নে do।'),
        ex('ওর কোনো চাকরি নেই।', 'He doesn\'t have a job.', 'না-বাচকে doesn\'t have।'),
        ex('আমার মাথা ধরেছে।', 'I have a headache.', 'অসুখও have দিয়ে।'),
      ],
      translate: [
        { bn: 'আমার একটা সাইকেল আছে।', en: 'I have a bicycle.', literal: 'My one bicycle is there.', note: 'মানুষটা কর্তা, "আছে" → have।' },
        { bn: 'ওর দুটো ভাই আছে।', en: 'She has two brothers.' },
        { bn: 'আমার জ্বর হয়েছে।', en: 'I have a fever.', literal: 'My fever has come.' },
        { bn: 'ওর কাছে কি টাকা আছে?', en: 'Does he have any money?' },
      ],
      rightWrong: [
        { wrong: 'He have two sons.', right: 'He has two sons.', why: 'একবচন কর্তা — has।' },
        { wrong: 'I am having a car.', right: 'I have a car.', why: '"থাকা" অর্থে -ing নয়।' },
        { wrong: 'Does she has a phone?', right: 'Does she have a phone?', why: 'does-এর পরে have।' },
      ],
      mistakes: [
        { title: '"আমার…আছে" আক্ষরিক অনুবাদ', body: '**My two brothers are there.** — অর্থ গুলিয়ে যায় (মনে হয় ভাইরা কোথাও দাঁড়িয়ে আছে)। লেখো **I have two brothers.**' },
        { title: 'জ্বর-মাথাব্যথায় am', body: '**I am fever. I am headache.** ভুল — অসুখ have দিয়ে: **I have a fever. I have a headache.**' },
      ],
      realLife: 'ইন্টারভিউতে: **"I have a B.Com degree. I have two years\' experience in accounts. I also have a computer certificate."**',
      revision: [
        '"আমার…আছে" → I have; একবচনে has; অতীতে had।',
        'না-বাচক / প্রশ্নে do / does / did + have।',
        'অসুখ: I have a fever / a cold।',
        '"থাকা" অর্থে I am having নয়।',
      ],
      items: [
        q('mcq', 1, 'have.possession', { prompt: { bn: '"আমার একটা সাইকেল আছে।" — কোনটি?' }, options: ['My one bicycle is there.', 'I have a bicycle.', 'I am a bicycle.'], answer: 1, whyWrong: ['আক্ষরিক অনুবাদ।', null, 'অর্থহীন।'] }, '"আমার…আছে" → I have।'),
        q('mcq', 1, 'have.possession', { prompt: { en: 'She ___ two brothers.', bn: 'ঠিক শব্দ বাছো।' }, options: ['have', 'has', 'is'], answer: 1, whyWrong: ['she একবচন।', null, 'থাকা অর্থে is নয়।'] }, 'একবচন — has।'),
        q('mcq', 2, 'have.possession', { prompt: { bn: '"ওর কাছে কি টাকা আছে?" — কোনটি?' }, options: ['Does he has any money?', 'Does he have any money?', 'Is he have any money?'], answer: 1, whyWrong: ['does-এর পরে have।', null, 'is + have অসম্ভব।'] }, 'does-এর পরে have।'),
        q('mcq', 2, 'have.possession', { prompt: { bn: '"আমার জ্বর হয়েছে।" — কোনটি?' }, options: ['I am fever.', 'I have a fever.', 'My fever has come.'], answer: 1, whyWrong: ['অসুখে am নয়।', null, 'আক্ষরিক অনুবাদ।'] }, 'অসুখ — have।'),
        q('mcq', 3, 'have.possession', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I am having two sisters.', 'I have two sisters.', 'I has two sisters.'], answer: 1, whyWrong: ['"থাকা" অর্থে -ing নয়।', null, 'I-এর সঙ্গে have।'] }, 'থাকা — I have।'),
        q('mcq', 3, 'have.possession', { prompt: { en: 'He ___ any money now.', bn: '"ওর কাছে এখন কোনো টাকা নেই।"' }, options: ['don\'t have', 'doesn\'t have', 'doesn\'t has'], answer: 1, whyWrong: ['he একবচন — doesn\'t।', null, 'doesn\'t-এর পরে have।'] }, 'একবচন — doesn\'t have।'),
        q('fill', 1, 'have.possession', { prompt: { en: 'We ___ a cow when I was young.', bn: '"ছোটবেলায় আমাদের একটা গরু ছিল।"' }, accept: ['had'] }, '"ছিল" — had।'),
        q('fill', 2, 'have.possession', { prompt: { en: '___ you have a pen?', bn: '"তোমার কি পেন আছে?"' }, accept: ['Do'] }, 'প্রশ্নে do।'),
        q('error', 2, 'have.possession', { prompt: TAP, segments: ['My uncle', 'have', 'a big shop.'], wrong: 1, fix: 'has' }, 'একবচন কর্তা — has।'),
        q('error', 3, 'have.possession', { prompt: TAP, segments: ['Does', 'your sister has', 'a smartphone?'], wrong: 1, fix: 'your sister have' }, 'does-এর পরে have।'),
        q('correct', 2, 'have.possession', { prompt: { en: 'I am headache.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I have a headache.'] }, 'অসুখ — have।'),
        q('translate', 2, 'have.possession', { prompt: { bn: 'ওর দুটো ভাই আছে।' }, accept: ['She has two brothers.', 'He has two brothers.'] }, 'একবচন — has।'),
        q('translate', 3, 'have.possession', { prompt: { bn: 'আমার কোনো গাড়ি নেই, কিন্তু একটা সাইকেল আছে।' }, accept: ['I don\'t have a car but I have a bicycle.', 'I don\'t have a car but I have a cycle.', 'I don\'t have a car but I have a bike.', 'I don\'t have any car but I have a bicycle.', 'I have no car but I have a bicycle.', 'I have no car but I have a cycle.', 'I don\'t have a car but I do have a bicycle.'] }, 'না-বাচকে don\'t have, হ্যাঁ-বাচকে have।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Have, has, had in perfect tenses', bn: 'Perfect tense-এ have, has, had' },
      minutes: 10,
      concepts: ['have.perfect_aux'],
      learn: 'have / has / had-এর দ্বিতীয় কাজ — **সাহায্যকারী**। তখন এর পরে **V3** বসে আর অর্থ হয় "করেছি / করেছিলাম": I **have finished**. She **has gone**. They **had left** before we came. এখানে have-এর "থাকা" অর্থ নেই — শুধু কাল বোঝায়। L2-04 (present perfect) আর L2-08 (past perfect)-এ বিস্তারিত শিখেছ; এখানে দুই রকম have চেনা আর রূপ ঠিক রাখা।',
      why: '"I have a car" আর "I have bought a car" — দুটোতেই have, কিন্তু কাজ আলাদা। এটা না চিনলে প্রশ্ন বানাতে ভুল হয়: "Do you have finished?" ✗। আবার has-এর পরে V2 ("She has went") বা had-এর পরে V1 ("They had leave") — এই ভুলগুলো পরীক্ষার error spotting-এ বারবার আসে।',
      concept: `**দুই রকম have:**
| বাক্য | have কী করছে | পরে কী |
|---|---|---|
| I **have** a car. | মূল ক্রিয়া — থাকা | বিশেষ্য |
| I **have bought** a car. | সাহায্যকারী — করেছি | V3 |

**সাহায্যকারী have হলে:**
- প্রশ্নে have নিজেই সামনে: **Have** you finished? (Do you have finished ✗)
- না-বাচকে have-এর পরে not: I **haven't** finished.`,
      explain: `**তিন রূপ, তিন কাল:**
| রূপ | বাংলা | উদাহরণ |
|---|---|---|
| have / has + V3 | করেছি / করেছে | I **have eaten**. She **has gone** home. |
| had + V3 | করেছিলাম (আগে) | The train **had left** before we arrived. |
| have / has been + -ing | করছি (…ধরে) | I **have been waiting** for an hour. |

**মূল ক্রিয়া have-এরও perfect হয়:** I **have had** this phone for two years. (দুই বছর ধরে ফোনটা আমার কাছে আছে) — প্রথম have সাহায্যকারী, দ্বিতীয় had মূল ক্রিয়ার V3।

**প্রশ্ন ও না-বাচক — দুই have আলাদা চলে:**
| মূল ক্রিয়া have | সাহায্যকারী have |
|---|---|
| **Do** you **have** a car? | **Have** you **bought** a car? |
| I **don't have** a car. | I **haven't bought** a car. |

**V3 ঠিক রাখো:**
- She has **gone** (went ✗) · They had **left** (leave ✗) · He has **written** (wrote ✗)

**মনে রাখার উপায়:** বাক্যে have দেখলে ঠিক তার পরের শব্দটা দেখো। have-এর পরে V3 থাকলে have সাহায্যকারী — প্রশ্নে তাকেই সামনে আনো। have-এর পরে বিশেষ্য থাকলে মূল ক্রিয়া — প্রশ্নে do ডাকো।

**পরীক্ষার ফাঁদ:** "Did you have finished?" — দুটো সাহায্যকারী একসঙ্গে চলে না: **Have you finished?**`,
      rules: [
        { formula: 'have / has / had + V3', note: 'সাহায্যকারী have — করেছি / করেছিলাম।' },
        { formula: 'Have you + V3 …? · Do you have + noun …?', note: 'সাহায্যকারী have প্রশ্নে নিজেই সামনে; মূল ক্রিয়া have-এ do।' },
      ],
      examples: [
        ex('আমি খেয়েছি।', 'I have eaten.', 'have-এর পরে V3 — করেছি।'),
        ex('সে বাড়ি চলে গেছে।', 'She has gone home.', 'has-এর পরে V3 (gone)।'),
        ex('আমরা পৌঁছনোর আগেই ট্রেন ছেড়ে দিয়েছিল।', 'The train had left before we arrived.', 'আগের অতীত — had + V3।'),
        ex('তুমি কি কাজটা শেষ করেছ?', 'Have you finished the work?', 'সাহায্যকারী have সামনে।'),
        ex('আমি এক ঘণ্টা ধরে অপেক্ষা করছি।', 'I have been waiting for an hour.', 'have been-এর পরে -ing — …ধরে করছি।'),
        ex('ফোনটা দু\'বছর ধরে আমার কাছে আছে।', 'I have had this phone for two years.', 'দুই রকম have একসঙ্গে।'),
      ],
      translate: [
        { bn: 'তুমি কি কাজটা শেষ করেছ?', en: 'Have you finished the work?', literal: 'Do you have finished the work?', note: 'সাহায্যকারী have — do নয়।' },
        { bn: 'সে বাড়ি চলে গেছে।', en: 'She has gone home.' },
        { bn: 'আমি এখনও খাইনি।', en: 'I haven\'t eaten yet.' },
        { bn: 'আমরা পৌঁছনোর আগেই ট্রেন ছেড়ে দিয়েছিল।', en: 'The train had left before we arrived.' },
      ],
      rightWrong: [
        { wrong: 'Do you have finished?', right: 'Have you finished?', why: 'সাহায্যকারী have প্রশ্নে নিজেই সামনে।' },
        { wrong: 'She has went home.', right: 'She has gone home.', why: 'has-এর পরে V3 (gone)।' },
        { wrong: 'They had leave before noon.', right: 'They had left before noon.', why: 'had-এর পরে V3 (left)।' },
      ],
      mistakes: [
        { title: 'সব have-এ do লাগানো', body: '**Do you have seen the film?** ভুল — have-এর পরে V3 থাকলে have-ই সামনে: **Have you seen the film?**' },
        { title: 'V2 আর V3 গুলিয়ে ফেলা', body: '**He has wrote. I have saw.** ভুল — **He has written. I have seen.** সাহায্যকারী have-এর পরে সবসময় V3।' },
      ],
      realLife: 'অফিসে কাজের খবর দিতে: **"I have sent the file. Mr Das has signed it. The bank had closed before I reached, so I haven\'t deposited the cheque."**',
      revision: [
        'have-এর পরে বিশেষ্য — থাকা; have-এর পরে V3 — করেছি।',
        'সাহায্যকারী have প্রশ্নে সামনে: Have you finished?',
        'মূল ক্রিয়া have প্রশ্নে do: Do you have …?',
        'has gone, had left — V3 ঠিক রাখো।',
      ],
      items: [
        q('mcq', 1, 'have.perfect_aux', { prompt: { bn: '"তুমি কি কাজটা শেষ করেছ?" — কোনটি?' }, options: ['Do you have finished the work?', 'Have you finished the work?', 'Did you have finished the work?'], answer: 1, whyWrong: ['সাহায্যকারী have — do নয়।', null, 'দুটো সাহায্যকারী একসঙ্গে নয়।'] }, 'সাহায্যকারী have সামনে।'),
        q('mcq', 1, 'have.perfect_aux', { prompt: { en: 'She has ___ home.', bn: 'ঠিক রূপ বাছো।' }, options: ['went', 'gone', 'go'], answer: 1, whyWrong: ['went হলো V2।', null, 'has-এর পরে V3।'] }, 'has-এর পরে V3 (gone)।'),
        q('mcq', 2, 'have.perfect_aux', { prompt: { bn: 'কোন বাক্যে have মূল ক্রিয়া (থাকা)?' }, options: ['I have bought a car.', 'I have a car.', 'I have sold my car.'], answer: 1, whyWrong: ['পরে V3 — সাহায্যকারী।', null, 'পরে V3 — সাহায্যকারী।'] }, 'have-এর পরে বিশেষ্য — থাকা।'),
        q('mcq', 2, 'have.perfect_aux', { prompt: { en: 'The train ___ before we reached the station.', bn: 'ঠিক রূপ বাছো।' }, options: ['had left', 'has left', 'had leave'], answer: 0, whyWrong: [null, 'অতীতের আগের অতীত — had।', 'had-এর পরে V3।'] }, 'আগের অতীত — had + V3।'),
        q('mcq', 3, 'have.perfect_aux', { prompt: { bn: '"ফোনটা দু\'বছর ধরে আমার কাছে আছে।" — কোনটি?' }, options: ['I have this phone for two years.', 'I have had this phone for two years.', 'I am having this phone for two years.'], answer: 1, whyWrong: ['"ধরে" — perfect লাগে।', null, 'থাকা অর্থে -ing নয়।'] }, 'have + had — দুই রকম have।'),
        q('mcq', 3, 'have.perfect_aux', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I haven\'t a seen the film.', 'I don\'t have seen the film.', 'I haven\'t seen the film.'], answer: 2, whyWrong: ['a অপ্রয়োজনীয়।', 'সাহায্যকারী have-এ don\'t নয়।', null] }, 'না-বাচকে haven\'t + V3।'),
        q('fill', 1, 'have.perfect_aux', { prompt: { en: 'I have ___ my lunch. (eat)', bn: '"আমি দুপুরের খাবার খেয়েছি।"' }, accept: ['eaten', 'had'] }, 'have-এর পরে V3।'),
        q('fill', 2, 'have.perfect_aux', { prompt: { en: 'I have been ___ for an hour. (wait)', bn: '"আমি এক ঘণ্টা ধরে অপেক্ষা করছি।"' }, accept: ['waiting'] }, 'have been-এর পরে -ing।'),
        q('error', 2, 'have.perfect_aux', { prompt: TAP, segments: ['He has', 'wrote', 'three letters today.'], wrong: 1, fix: 'written' }, 'has-এর পরে V3 (written)।'),
        q('error', 3, 'have.perfect_aux', { prompt: TAP, segments: ['Do you have', 'seen', 'the new notice?'], wrong: 0, fix: 'Have you' }, 'সাহায্যকারী have — প্রশ্নে have সামনে।'),
        q('correct', 2, 'have.perfect_aux', { prompt: { en: 'She has went to the market.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She has gone to the market.'] }, 'has-এর পরে gone।'),
        q('order', 2, 'have.perfect_aux', { prompt: { bn: 'সাজাও: "তুমি কি সিনেমাটা দেখেছ?"' }, answer: ['Have', 'you', 'seen', 'the film?'] }, 'have + কর্তা + V3।'),
        q('translate', 3, 'have.perfect_aux', { prompt: { bn: 'আমি এখনও খাইনি।' }, accept: ['I haven\'t eaten yet.', 'I haven\'t had my meal yet.', 'I haven\'t had food yet.', 'I haven\'t eaten anything yet.', 'I haven\'t yet eaten.'] }, 'haven\'t-এর পরে V3, শেষে yet।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Have to, has to, had to', bn: 'Have to, has to, had to — করতে হবে' },
      minutes: 10,
      concepts: ['have.have_to'],
      learn: 'বাংলার "**আমাকে যেতে হবে**", "**ওকে কাজ করতে হয়**", "**আমাদের হাঁটতে হয়েছিল**" — এই বাধ্যবাধকতা বলতে **have to / has to / had to + V1**: I **have to** go. She **has to** work on Sundays. We **had to** walk. বাংলায় বাক্য শুরু হয় "আমাকে" দিয়ে, কিন্তু ইংরেজিতে কর্তা **I** — "Me have to go" নয়।',
      why: 'এই বাক্য রোজ লাগে — "আমাকে অফিসে যেতে হবে", "ফর্মটা জমা দিতে হবে", "ওকে রোজ ট্রেনে আসতে হয়"। "আমাকে" দেখে ছাত্রছাত্রীরা লেখে "To me have to go" বা "I have go"। আবার অতীতে "had to" না লিখে "I have to went" লেখে। আবেদনপত্রে আর ছুটির দরখাস্তে ("I have to attend my sister\'s wedding") এই ছাঁচ খুব দরকারি।',
      concept: `বাংলা: "**আমাকে** যেতে **হবে**।"
ইংরেজি: **I have to go.**

| কাল | ছাঁচ | উদাহরণ |
|---|---|---|
| এখন / নিয়মিত | have to / has to + V1 | I **have to** go. She **has to** cook. |
| অতীত | had to + V1 | We **had to** walk. |
| ভবিষ্যৎ | will have to + V1 | You **will have to** wait. |

**to-এর পরে সবসময় V1:** has to **go** (goes ✗) · had to **walk** (walked ✗)`,
      explain: `**"আমাকে / ওকে / আমাদের…হবে / হয় / হয়েছিল" → ইংরেজি:**
| বাংলা | ইংরেজি |
|---|---|
| আমাকে অফিসে যেতে হবে। | I **have to** go to the office. |
| ওকে রোজ রান্না করতে হয়। | She **has to** cook every day. |
| আমাদের তিন কিলোমিটার হাঁটতে হয়েছিল। | We **had to** walk three kilometres. |
| তোমাকে অপেক্ষা করতে হবে। | You **will have to** wait. |

**না-বাচক — অর্থ বদলায়!**
- I **don't have to** go. = আমাকে যেতে **হবে না** (দরকার নেই)।
- I **must not** go. = আমার যাওয়া **চলবে না** (নিষেধ)। (L3-12)

**প্রশ্ন — do লাগে:**
- **Do** I **have to** pay? (আমাকে কি টাকা দিতে হবে?)
- **Does** she **have to** work on Sunday?
- **Did** you **have to** wait long?

**have to আর must:** দুটোই "করতে হবে"। have to — বাইরের নিয়ম বা পরিস্থিতি (অফিসের নিয়ম); must — বক্তার নিজের জোর। বিস্তারিত L3-12-এ।

**মনে রাখার উপায়:** বাংলার "আমাকে" ইংরেজিতে কর্তা "I"; তারপর "হবে / হয়" → have to; "হয়েছিল" → had to; সবশেষে V1।

**পরীক্ষার ফাঁদ:** "She have to go." — একবচন কর্তা, তাই **has to**। আর "He has to goes" — to-এর পরে V1: **has to go**।`,
      rules: [
        { formula: 'subject + have to / has to / had to + V1', note: '"আমাকে…হবে / হয় / হয়েছিল" — বাধ্যবাধকতা।' },
        { formula: 'don\'t have to = দরকার নেই (not: নিষেধ)', note: 'নিষেধ বোঝাতে must not।' },
      ],
      examples: [
        ex('আমাকে অফিসে যেতে হবে।', 'I have to go to the office.', '"আমাকে" থেকে কর্তা I।'),
        ex('ওকে রোজ রান্না করতে হয়।', 'She has to cook every day.', 'একবচন — has to।'),
        ex('আমাদের তিন কিলোমিটার হাঁটতে হয়েছিল।', 'We had to walk three kilometres.', '"হয়েছিল" — had to।'),
        ex('তোমাকে অপেক্ষা করতে হবে।', 'You will have to wait.', 'ভবিষ্যতে will have to।'),
        ex('তোমাকে টাকা দিতে হবে না।', 'You don\'t have to pay.', 'দরকার নেই — don\'t have to।'),
        ex('আমাকে কি ফর্মটা জমা দিতে হবে?', 'Do I have to submit the form?', 'প্রশ্নে do।'),
      ],
      translate: [
        { bn: 'আমাকে এখন যেতে হবে।', en: 'I have to go now.', literal: 'To me have to go now.', note: '"আমাকে" — কর্তা I।' },
        { bn: 'আমাদের অনেকক্ষণ অপেক্ষা করতে হয়েছিল।', en: 'We had to wait for a long time.', note: 'অতীত — had to।' },
        { bn: 'ওকে রবিবারও কাজ করতে হয়।', en: 'He has to work on Sundays too.' },
        { bn: 'তোমাকে আসতে হবে না।', en: 'You don\'t have to come.' },
      ],
      rightWrong: [
        { wrong: 'Me have to go.', right: 'I have to go.', why: 'কর্তা I — me নয়।' },
        { wrong: 'She have to cook.', right: 'She has to cook.', why: 'একবচন — has to।' },
        { wrong: 'We had to walked home.', right: 'We had to walk home.', why: 'to-এর পরে সবসময় V1।' },
      ],
      mistakes: [
        { title: '"আমাকে" থেকে me / to me', body: '**To me have to go. Me has to study.** ভুল — বাংলার "আমাকে" এখানে আসলে কর্তা: **I have to go. I have to study.**' },
        { title: 'don\'t have to মানে নিষেধ ভাবা', body: '**You don\'t have to come** মানে "আসার দরকার নেই" (এলেও চলবে)। "আসা চলবে না" বলতে **You must not come।**' },
      ],
      realLife: 'ছুটির দরখাস্তে: **"I have to attend my cousin\'s wedding in Krishnanagar, so I will have to leave early on Friday."**',
      revision: [
        '"আমাকে…হবে" → I have to + V1।',
        'একবচনে has to; অতীতে had to; ভবিষ্যতে will have to।',
        'প্রশ্ন / না-বাচকে do-পরিবার।',
        'don\'t have to = দরকার নেই; must not = নিষেধ।',
      ],
      items: [
        q('mcq', 1, 'have.have_to', { prompt: { bn: '"আমাকে এখন যেতে হবে।" — কোনটি?' }, options: ['Me have to go now.', 'I have to go now.', 'I have go now.'], answer: 1, whyWrong: ['কর্তা I।', null, 'to নেই।'] }, '"আমাকে" থেকে কর্তা I।'),
        q('mcq', 1, 'have.have_to', { prompt: { en: 'She ___ cook every day.', bn: '"ওকে রোজ রান্না করতে হয়।"' }, options: ['have to', 'has to', 'had to'], answer: 1, whyWrong: ['she একবচন।', null, '"হয়" — এখন, নিয়মিত।'] }, 'একবচন — has to।'),
        q('mcq', 2, 'have.have_to', { prompt: { bn: '"আমাদের হাঁটতে হয়েছিল।" — কোনটি?' }, options: ['We have to walk.', 'We had to walk.', 'We had to walked.'], answer: 1, whyWrong: ['"হয়েছিল" — অতীত।', null, 'to-এর পরে V1।'] }, 'অতীত — had to + V1।'),
        q('mcq', 2, 'have.have_to', { prompt: { bn: '"তোমাকে টাকা দিতে হবে না।" (দরকার নেই) — কোনটি?' }, options: ['You must not pay.', 'You don\'t have to pay.', 'You have not to pay.'], answer: 1, whyWrong: ['এর মানে নিষেধ।', null, 'আজকের ইংরেজিতে do লাগে।'] }, 'দরকার নেই — don\'t have to।'),
        q('mcq', 3, 'have.have_to', { prompt: { bn: '"ওকে কি রবিবারও কাজ করতে হয়?" — কোনটি?' }, options: ['Has she to work on Sundays?', 'Does she have to work on Sundays?', 'Does she has to work on Sundays?'], answer: 1, whyWrong: ['পুরোনো ধাঁচ।', null, 'does-এর পরে have।'] }, 'প্রশ্নে does + have to।'),
        q('mcq', 3, 'have.have_to', { prompt: { bn: '"তোমাকে অপেক্ষা করতে হবে।" (পরে) — কোনটি?' }, options: ['You will have to wait.', 'You will has to wait.', 'You will must wait.'], answer: 0, whyWrong: [null, 'will-এর পরে have।', 'will-এর পরে must বসে না।'] }, 'ভবিষ্যতে will have to।'),
        q('fill', 1, 'have.have_to', { prompt: { en: 'I have ___ go to the office.', bn: '"আমাকে অফিসে যেতে হবে।"' }, accept: ['to'] }, 'have to — to লাগে।'),
        q('fill', 2, 'have.have_to', { prompt: { en: 'We ___ to wait for a long time yesterday.', bn: '"কাল আমাদের অনেকক্ষণ অপেক্ষা করতে হয়েছিল।"' }, accept: ['had'] }, 'অতীত — had to।'),
        q('error', 2, 'have.have_to', { prompt: TAP, segments: ['My father', 'have to', 'work on Sundays.'], wrong: 1, fix: 'has to' }, 'একবচন কর্তা — has to।'),
        q('error', 3, 'have.have_to', { prompt: TAP, segments: ['He', 'has to goes', 'to the bank today.'], wrong: 1, fix: 'has to go' }, 'to-এর পরে V1।'),
        q('correct', 2, 'have.have_to', { prompt: { en: 'We had to walked home.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['We had to walk home.'] }, 'to-এর পরে V1।'),
        q('translate', 2, 'have.have_to', { prompt: { bn: 'আমাকে এখন যেতে হবে।' }, accept: ['I have to go now.', 'I must go now.', 'I need to go now.', 'Now I have to go.', 'I have to leave now.', 'I must leave now.', 'I need to leave now.'] }, '"আমাকে…হবে" — I have to।'),
        q('translate', 3, 'have.have_to', { prompt: { bn: 'আমাদের অনেকক্ষণ অপেক্ষা করতে হয়েছিল।' }, accept: ['We had to wait for a long time.', 'We had to wait a long time.', 'We had to wait for long.', 'We had to wait long.', 'We had to wait for a long while.'] }, 'অতীত — had to + V1।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Have something done', bn: 'অন্যকে দিয়ে কাজ করানো — have something done' },
      minutes: 10,
      concepts: ['have.causative'],
      learn: 'নিজে না করে **অন্যকে দিয়ে করালে** ইংরেজিতে **have + জিনিস + V3**: I **had my hair cut**. (আমি চুল কাটালাম — নাপিত কেটেছে।) We **are having our house painted**. বাংলায় "কাটালাম", "সারালাম", "রং করালাম" — ক্রিয়ার মধ্যেই "করানো" বোঝায়। ইংরেজিতে "I cut my hair" বললে মনে হয় নিজের হাতে কেটেছ।',
      why: 'রোজকার জীবনে অনেক কাজ আমরা অন্যকে দিয়ে করাই — চুল কাটানো, সাইকেল সারানো, চোখ পরীক্ষা করানো, ছবি তোলানো। "I repaired my bike" বললে শ্রোতা ভাববেন তুমি মিস্ত্রি। আবার পরীক্ষার voice ও transformation প্রশ্নে এই ছাঁচ (causative) আসে। ছাঁচটা ছোট — একবার শিখলেই কাজে লাগে।',
      concept: `**দুটো বাক্য, দুটো অর্থ:**
- I **cut** my hair. → আমি নিজের হাতে চুল কাটলাম।
- I **had my hair cut**. → আমি চুল কাটালাম (নাপিত কাটল)।

**ছাঁচ:** have / has / had + **জিনিস** + **V3**

| বাংলা | ইংরেজি |
|---|---|
| চুল কাটালাম। | I **had my hair cut**. |
| সাইকেল সারালাম। | I **had my bicycle repaired**. |
| বাড়ি রং করাচ্ছি। | We **are having our house painted**. |`,
      explain: `**ক্রম মনে রাখো — জিনিস আগে, V3 পরে:**
I had **my hair** **cut**. (I had cut my hair ✗ — এর মানে "আমি চুল কেটে ফেলেছিলাম")

**সব কালে have-এর রূপ বদলায়, বাকিটা একই:**
| কাল | উদাহরণ |
|---|---|
| present | I **have** my eyes **tested** every year. |
| past | She **had** her phone **repaired**. |
| continuous | We **are having** the roof **fixed**. |
| future | I **will have** the documents **photocopied**. |
| perfect | He **has had** his car **serviced**. |

**get দিয়েও বলা যায় (কথ্যে বেশি):** I **got** my hair **cut**. I **got** my bike **repaired**.

**প্রশ্ন ও না-বাচক — do লাগে:**
- Where **did** you **have** your photo **taken**?
- I **didn't have** the form **signed**.

**কে করল বলতে চাইলে by:** I had my tooth pulled **by** Dr Roy.

**মনে রাখার উপায়:** বাংলা ক্রিয়াটা ভালো করে শোনো। ক্রিয়ার শেষে "-আলাম / -আচ্ছি / -আব" (কাটালাম, সারাচ্ছি, ধোয়াব) — মানে অন্যকে দিয়ে করানো → have + জিনিস + V3।

**পরীক্ষার ফাঁদ:** "I had repaired my watch." — এটা past perfect (আমি নিজে সারিয়েছিলাম)। করানো বোঝাতে **I had my watch repaired**।`,
      rules: [
        { formula: 'have / has / had + object + V3', note: 'অন্যকে দিয়ে করানো — জিনিস আগে, V3 পরে।' },
        { formula: 'get + object + V3 (informal)', note: 'কথ্যে get-ও চলে।' },
      ],
      examples: [
        ex('আমি চুল কাটালাম।', 'I had my hair cut.', 'নাপিত কাটল — had + জিনিস + V3।'),
        ex('সে তার ফোনটা সারিয়ে নিল।', 'She had her phone repaired.', 'দোকানে সারানো।'),
        ex('আমরা বাড়ি রং করাচ্ছি।', 'We are having our house painted.', 'চলছে — are having।'),
        ex('আমি প্রতি বছর চোখ পরীক্ষা করাই।', 'I have my eyes tested every year.', 'নিয়মিত — have।'),
        ex('কাগজগুলো ফটোকপি করিয়ে নেব।', 'I will have the papers photocopied.', 'ভবিষ্যৎ — will have।'),
        ex('তুমি ছবিটা কোথায় তোলালে?', 'Where did you have your photo taken?', 'প্রশ্নে did।'),
      ],
      translate: [
        { bn: 'আমি চুল কাটালাম।', en: 'I had my hair cut.', literal: 'I cut my hair.', note: 'literal অনুবাদে মনে হয় নিজে কেটেছ।' },
        { bn: 'সে ঘড়িটা সারাল।', en: 'He had his watch repaired.', note: 'জিনিস আগে, V3 পরে।' },
        { bn: 'আমরা বাড়ি রং করাচ্ছি।', en: 'We are having our house painted.' },
        { bn: 'আমি কাগজগুলো ফটোকপি করিয়ে নেব।', en: 'I will have the papers photocopied.' },
      ],
      rightWrong: [
        { wrong: 'I had cut my hair at the barber\'s.', right: 'I had my hair cut at the barber\'s.', why: 'নাপিত কেটেছে — করানো বোঝাতে জিনিস আগে, V3 পরে।' },
        { wrong: 'She had her phone repair.', right: 'She had her phone repaired.', why: 'জিনিসের পরে V3।' },
        { wrong: 'We are having painted our house.', right: 'We are having our house painted.', why: 'ক্রম: have + জিনিস + V3।' },
      ],
      mistakes: [
        { title: 'করানোকে নিজে করা বলে ফেলা', body: '**I repaired my bike** বললে মনে হয় তুমি নিজে সারিয়েছ। মিস্ত্রি সারালে: **I had my bike repaired।**' },
        { title: 'V3-এর জায়গায় V1', body: '**I had my eyes test. She had her dress wash.** ভুল — শেষে V3: **tested, washed।**' },
      ],
      realLife: 'ছুটির পরে অফিসে: **"I had my eyes tested and had new glasses made. I also had my documents attested for the application."**',
      revision: [
        'অন্যকে দিয়ে করানো: have + জিনিস + V3।',
        'জিনিস আগে, V3 পরে: had my hair cut।',
        'have-এর রূপ কাল অনুযায়ী বদলায়।',
        'কথ্যে get দিয়েও চলে: got my hair cut।',
      ],
      items: [
        q('mcq', 1, 'have.causative', { prompt: { bn: '"আমি চুল কাটালাম।" (নাপিত কেটেছে) — কোনটি?' }, options: ['I cut my hair.', 'I had my hair cut.', 'I had cut my hair.'], answer: 1, whyWrong: ['এর মানে নিজে কেটেছ।', null, 'এটা past perfect — নিজে কেটেছিলে।'] }, 'করানো — had + জিনিস + V3।'),
        q('mcq', 1, 'have.causative', { prompt: { en: 'She had her phone ___.', bn: 'ঠিক রূপ বাছো।' }, options: ['repair', 'repaired', 'repairing'], answer: 1, whyWrong: ['শেষে V3 লাগে।', null, 'শেষে V3 লাগে।'] }, 'জিনিসের পরে V3।'),
        q('mcq', 2, 'have.causative', { prompt: { bn: '"আমরা বাড়ি রং করাচ্ছি।" — কোনটি?' }, options: ['We are painting our house.', 'We are having our house painted.', 'We are having painted our house.'], answer: 1, whyWrong: ['এর মানে নিজেরাই রং করছ।', null, 'ক্রম ভুল — জিনিস আগে।'] }, 'চলছে — are having + জিনিস + V3।'),
        q('mcq', 2, 'have.causative', { prompt: { bn: '"আমি প্রতি বছর চোখ পরীক্ষা করাই।" — কোনটি?' }, options: ['I have my eyes tested every year.', 'I test my eyes every year.', 'I have tested my eyes every year.'], answer: 0, whyWrong: [null, 'নিজে পরীক্ষা করা বোঝায়।', 'অর্থ ও কাল দুটোই ভুল।'] }, 'নিয়মিত — have + জিনিস + V3।'),
        q('mcq', 3, 'have.causative', { prompt: { bn: 'কোন বাক্যের মানে "আমি ঘড়িটা সারিয়ে নিয়েছিলাম (দোকানে)"?' }, options: ['I had repaired my watch.', 'I had my watch repaired.', 'I repaired my watch.'], answer: 1, whyWrong: ['এটা past perfect — নিজে সারানো।', null, 'নিজে সারানো।'] }, 'জিনিস আগে, V3 পরে।'),
        q('mcq', 3, 'have.causative', { prompt: { en: 'Where ___ you have your photo taken?', bn: 'ঠিক শব্দ বাছো।' }, options: ['did', 'had', 'were'], answer: 0, whyWrong: [null, 'have মূল ক্রিয়া — প্রশ্নে did।', 'were এখানে খাটে না।'] }, 'প্রশ্নে did + have।'),
        q('fill', 1, 'have.causative', { prompt: { en: 'I had my bicycle ___. (repair)', bn: '"আমি সাইকেলটা সারালাম।"' }, accept: ['repaired', 'fixed', 'mended'] }, 'শেষে V3।'),
        q('fill', 2, 'have.causative', { prompt: { en: 'I will ___ the papers photocopied.', bn: '"আমি কাগজগুলো ফটোকপি করিয়ে নেব।"' }, accept: ['have', 'get'] }, 'will-এর পরে have (কথ্যে get)।'),
        q('error', 2, 'have.causative', { prompt: TAP, segments: ['She', 'had her dress', 'wash.'], wrong: 2, fix: 'washed.' }, 'শেষে V3 (washed)।'),
        q('error', 3, 'have.causative', { prompt: TAP, segments: ['We are', 'having painted', 'our house.'], wrong: 1, fix: 'having our house painted' }, 'জিনিস আগে, V3 পরে।'),
        q('correct', 2, 'have.causative', { prompt: { en: 'I had my eyes test yesterday.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I had my eyes tested yesterday.', 'I got my eyes tested yesterday.', 'I had my eyes checked yesterday.', 'I got my eyes checked yesterday.'] }, 'শেষে V3।'),
        q('order', 2, 'have.causative', { prompt: { bn: 'সাজাও: "সে ঘড়িটা সারাল।"' }, answer: ['He', 'had', 'his watch', 'repaired.'] }, 'had + জিনিস + V3।'),
        q('translate', 3, 'have.causative', { prompt: { bn: 'আমি চুল কাটালাম।' }, accept: ['I had my hair cut.', 'I got my hair cut.', 'I had a haircut.', 'I got a haircut.', 'I have had my hair cut.', 'I have got my hair cut.'] }, 'করানো — had + জিনিস + V3।'),
      ],
    }),
  ],
};
