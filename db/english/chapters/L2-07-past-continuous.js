'use strict';

/**
 * L2-07 Past Continuous Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: meaning (in progress at a past moment, background of a story, two actions at once), was / were + -ing in
 * all four sentence forms, when / while and the interrupted action, Bengali "করছিলাম" and its traps.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-07-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-07',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'অতীতের কোনো মুহূর্তে যে কাজ চলছিল — "আমি তখন পড়ছিলাম / সে রান্না করছিল" — ইংরেজিতে was / were + -ing। চার রূপ, when আর while-এর ব্যবহার, চলমান কাজের মাঝে হঠাৎ আরেকটা ঘটনা, আর বাংলা "করছিলাম" অনুবাদের ফাঁদ।',
    en: 'Actions in progress at a moment in the past: was / were + -ing, when and while, and the interrupted action.',
  },
  prerequisites: ['L2-06'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'When to use the past continuous', bn: 'Past Continuous কখন ব্যবহার করব' },
      minutes: 12,
      concepts: ['tense.past_continuous'],
      learn: 'Past continuous (ঘটমান অতীত) বলে এমন কাজ যা **অতীতের কোনো নির্দিষ্ট মুহূর্তে চলছিল**: At eight last night, I **was reading**। ব্যবহার: (১) অতীতের নির্দিষ্ট সময়ে চলমান কাজ; (২) গল্পের **পটভূমি** — It **was raining** and the wind **was blowing**; (৩) অতীতে **একসঙ্গে দুটো কাজ চলছিল** — I was cooking while he was cleaning; (৪) চলমান কাজের মাঝে আরেকটা ঘটনা (পার্ট ৩)।',
      why: 'গল্প, ঘটনার বিবরণ, থানায় জবানবন্দি, রিপোর্ট লেখা — সব জায়গায় "তখন কী চলছিল" বলতে হয়। "When the accident happened, I was standing at the bus stop" — Police SI বা সাংবাদিকতার ভাষায় এই বাক্য খুব চেনা। আর past indefinite-এর সঙ্গে পার্থক্য না বুঝলে গল্পের মানে বদলে যায়।',
      concept: `বাংলায় "-ছিলাম / -ছিল / -ছিলেন" — "আমি পড়**ছিলাম**", "সে রান্না কর**ছিল**"।

ভাবটা: অতীতের একটা মুহূর্তে থেমে দেখলে কাজটা **চলমান অবস্থায়** ছিল — শুরু হয়ে গেছে, শেষ হয়নি।

- কাল রাত আটটায় আমি পড়ছিলাম। → At eight last night, I **was reading**.
- কাল রাত আটটায় আমি পড়লাম। → I **read** at eight. (আটটায় শুরু করে শেষ — অন্য ভাব)`,
      explain: `**চারটে ব্যবহার:**

| ব্যবহার | উদাহরণ |
|---|---|
| নির্দিষ্ট অতীত মুহূর্তে চলছিল | At eight last night, I **was reading**. |
| গল্পের পটভূমি | It **was raining**, and people **were running** for shelter. |
| একসঙ্গে দুটো কাজ চলছিল | I **was cooking** while my brother **was cleaning** the room. |
| চলমান কাজের মাঝে ঘটনা | I **was sleeping** when the phone **rang**. (পার্ট ৩) |

**সংকেত শব্দ / অংশ:** at that time, at this time yesterday, at 8 p.m. last night, all evening, while, when + V2।

**past indefinite বনাম past continuous:**
- I **wrote** a letter yesterday. (লিখেছি — শেষ)
- I **was writing** a letter at ten yesterday. (দশটায় লেখা চলছিল)
- She **cooked** dinner. (রান্না সম্পূর্ণ)
- She **was cooking** dinner when I arrived. (আমি পৌঁছনোর সময় রান্না চলছিল)

**stative verb-এ নয় (L2-03-এর মতো):** ✗ I was knowing him → ✓ I **knew** him। ✗ She was wanting tea → ✓ She **wanted** tea।

**অতীতের বিরক্তিকর অভ্যাস (always + was / were + -ing):** He **was always complaining** about the food. (সবসময়ই অভিযোগ করত)

**কৌশল:** বাক্যে অতীতের একটা নির্দিষ্ট মুহূর্ত (at eight, at that time, when …) আছে আর কাজটা সেই মুহূর্তে চলছিল? তাহলে was / were + -ing। কাজটা পুরো শেষ হয়ে গেছে বললে V2।

**অনুবাদের সময়:** "দুর্ঘটনার সময় আমি বাসস্টপে দাঁড়িয়ে ছিলাম" — When the accident happened, I was standing at the bus stop; "কাল এই সময় আমরা ট্রেনে যাচ্ছিলাম" — At this time yesterday, we were travelling by train।

**পরীক্ষার ফাঁদ:** গল্পের পটভূমি আর মূল ঘটনা — দুটো আলাদা tense। পটভূমি past continuous (It was raining), মূল ঘটনা past indefinite (A man knocked at the door)। দুটোই continuous করে দিলে গল্প এগোয় না।`,
      rules: [
        { formula: 'specific past moment + action in progress → was / were + V-ing', note: 'অতীতের মুহূর্তে চলছিল — was / were + -ing।' },
        { formula: 'background → past continuous · main event → V2', note: 'গল্পের পটভূমি continuous, মূল ঘটনা V2।' },
      ],
      examples: [
        ex('কাল রাত আটটায় আমি পড়ছিলাম।', 'At eight last night, I was reading.', 'নির্দিষ্ট মুহূর্তে চলছিল।'),
        ex('বৃষ্টি পড়ছিল আর লোকজন আশ্রয়ের জন্য দৌড়োচ্ছিল।', 'It was raining, and people were running for shelter.', 'গল্পের পটভূমি।'),
        ex('আমি রান্না করছিলাম আর ভাই ঘর পরিষ্কার করছিল।', 'I was cooking while my brother was cleaning the room.', 'একসঙ্গে দুটো কাজ।'),
        ex('আমি পৌঁছনোর সময় সে রাতের রান্না করছিল।', 'She was cooking dinner when I arrived.', 'চলমান কাজ + ঘটনা।'),
        ex('কাল এই সময় আমরা ট্রেনে যাচ্ছিলাম।', 'At this time yesterday, we were travelling by train.', 'at this time yesterday — এই নিয়ম।'),
        ex('সে সবসময়ই খাবার নিয়ে অভিযোগ করত।', 'He was always complaining about the food.', 'বিরক্তিকর অভ্যাস।'),
      ],
      translate: [
        { bn: 'দুর্ঘটনার সময় আমি বাসস্টপে দাঁড়িয়ে ছিলাম।', en: 'When the accident happened, I was standing at the bus stop.', note: 'চলমান কাজ + ঘটনা।' },
        { bn: 'কাল সন্ধেয় সে টিভি দেখছিল।', en: 'He was watching TV yesterday evening.', note: 'অতীতে চলছিল।' },
        { bn: 'তখন বাচ্চারা মাঠে খেলছিল।', en: 'The children were playing in the field at that time.' },
        { bn: 'সারা সন্ধে বিদ্যুৎ ছিল না, আর আমরা মোমবাতির আলোয় পড়ছিলাম।', en: 'There was no electricity all evening, and we were studying by candlelight.' },
      ],
      rightWrong: [
        { wrong: 'At eight last night, I read a book.', right: 'At eight last night, I was reading a book.', why: 'নির্দিষ্ট মুহূর্তে চলছিল — continuous।' },
        { wrong: 'I was knowing the answer.', right: 'I knew the answer.', why: 'know — -ing নয়।' },
        { wrong: 'It was raining and a man was knocking at the door suddenly.', right: 'It was raining when a man knocked at the door.', why: 'হঠাৎ ঘটনা — V2।' },
      ],
      mistakes: [
        { title: 'মূল ঘটনাও continuous', body: '**When I was reaching home, my mother was opening the door** — দুটোই continuous হলে মনে হয় দুটো কাজ অনেকক্ষণ ধরে চলছিল। হঠাৎ ঘটা কাজে V2: **When I reached home, my mother opened the door.**' },
        { title: 'stative verb-এ -ing', body: '**I was having a car then. She was liking him.** — ভুল। অবস্থায় V2: **I had a car then. She liked him.**' },
      ],
      realLife: 'থানায় জবানবন্দি: **"I was walking home at around 9 p.m. Two men were standing near the gate."** গল্প বলায়: **"It was a dark night. The wind was howling."**',
      revision: [
        'অতীতের মুহূর্তে চলছিল — was / were + -ing।',
        'গল্পের পটভূমি — continuous; মূল ঘটনা — V2।',
        'একসঙ্গে দুটো চলমান কাজ — দুটোই continuous।',
        'stative verb-এ নয়।',
      ],
      items: [
        q('mcq', 1, 'tense.past_continuous', { prompt: { en: 'At nine last night, I ___ TV.', bn: '"কাল রাত ন\'টায় আমি টিভি দেখছিলাম।"' }, options: ['watched', 'was watching', 'am watching'], answer: 1, whyWrong: ['নির্দিষ্ট মুহূর্তে চলছিল — continuous।', null, 'অতীতের কথা।'] }, 'At nine last night অতীতের একটা নির্দিষ্ট মুহূর্ত, তখন দেখা চলছিল, তাই **was watching**। যেমন: At noon, I was having lunch.'),
        q('mcq', 1, 'tense.past_continuous', { prompt: { en: 'The children ___ in the field at that time.', bn: '"তখন বাচ্চারা মাঠে খেলছিল।"' }, options: ['was playing', 'were playing', 'are playing'], answer: 1, whyWrong: ['children বহুবচন।', null, 'at that time — অতীত।'] }, 'at that time মানে তখন খেলা চলছিল, আর children অনেকজন, তাই **were playing**। যেমন: The boys were swimming then.'),
        q('mcq', 2, 'tense.past_continuous', { prompt: { bn: 'গল্পের শুরু — কোনটি সবচেয়ে ভালো?' }, options: ['It rained and the wind blew. A man was knocking.', 'It was raining and the wind was blowing. Suddenly a man knocked.', 'It is raining and the wind blows. A man knocked.'], answer: 1, whyWrong: ['পটভূমি continuous, ঘটনা V2 — উল্টো হয়েছে।', null, 'tense মেশানো।'] }, 'গল্পে পিছনে যা চলছিল তা was + -ing, আর হঠাৎ যা ঘটল তা সরল অতীত **knocked**। যেমন: The sun was shining. Suddenly the phone rang.'),
        q('mcq', 2, 'tense.past_continuous', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I was knowing him well.', 'I knew him well.', 'I was know him well.'], answer: 1, whyWrong: ['know — -ing নয়।', null, 'was + V1 হয় না।'] }, 'know মানে চেনা, একটা অবস্থা, তাই was knowing হয় না; অতীতে সরাসরি **knew**। যেমন: She liked sweets as a child.'),
        q('mcq', 3, 'tense.past_continuous', { prompt: { en: 'I ___ while my brother ___ the room.', bn: '"আমি রান্না করছিলাম আর ভাই ঘর পরিষ্কার করছিল।"' }, options: ['cooked / was cleaning', 'was cooking / was cleaning', 'was cooking / cleaned'], answer: 1, whyWrong: ['দুটোই একসঙ্গে চলছিল।', null, 'দুটোই একসঙ্গে চলছিল।'] }, 'while দিয়ে বোঝাচ্ছে দুটো কাজ একসঙ্গে চলছিল, তাই দুটোতেই was + -ing। যেমন: Mother was reading while I was drawing.'),
        q('mcq', 3, 'tense.past_continuous', { prompt: { en: 'My roommate ___ always ___ about the food.', bn: '"আমার রুমমেট সবসময়ই খাবার নিয়ে অভিযোগ করত।" (বিরক্তি)' }, options: ['was / complaining', 'is / complain', 'did / complaining'], answer: 0, whyWrong: [null, 'অতীতের কথা।', 'did + -ing হয় না।'] }, 'বারবার ঘটা বিরক্তিকর অভ্যাসের কথা বলতে **was always** + -ing বসে। যেমন: He was always losing his pen.'),
        q('fill', 1, 'tense.past_continuous', { prompt: { en: 'He ___ watching TV yesterday evening.', bn: '"কাল সন্ধেয় সে টিভি দেখছিল।"' }, accept: ['was'] }, 'yesterday evening তখন দেখা চলছিল, আর He একজন, তাই watching-এর আগে **was**। যেমন: She was cooking last evening.'),
        q('fill', 2, 'tense.past_continuous', { prompt: { en: 'At this time yesterday, we were ___ by train. (travel)', bn: '"কাল এই সময় আমরা ট্রেনে যাচ্ছিলাম।"' }, accept: ['travelling', 'traveling', 'going'] }, 'At this time yesterday মানে কাল ঠিক এই মুহূর্তে যাত্রা চলছিল, তাই were-এর পরে -ing। যেমন: We were watching a match then.'),
        q('error', 2, 'tense.past_continuous', { prompt: TAP, segments: ['At eight last night,', 'I read', 'a novel.'], wrong: 1, fix: 'I was reading' }, 'At eight last night ঠিক সেই মুহূর্তে পড়া চলছিল, তাই I read নয়, **I was reading**। যেমন: At six, she was making tea.'),
        q('error', 3, 'tense.past_continuous', { prompt: TAP, segments: ['In those days', 'he was having', 'a small shop in Bardhaman.'], wrong: 1, fix: 'he had' }, 'এখানে have মানে ছিল (মালিকানা), এটা চলমান কাজ নয়, তাই **he had**। যেমন: My uncle had a tea stall then.'),
        q('correct', 2, 'tense.past_continuous', { prompt: { en: 'I was knowing the answer.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I knew the answer.'] }, 'know হল জানা অবস্থা, -ing রূপে সাধারণত বসে না, তাই **knew**। যেমন: He understood the problem.'),
        q('translate', 2, 'tense.past_continuous', { prompt: { bn: 'তখন বাচ্চারা মাঠে খেলছিল।' }, accept: ['The children were playing in the field at that time.', 'At that time the children were playing in the field.', 'The kids were playing in the field at that time.', 'Then the children were playing in the field.'] }, 'তখন খেলা চলছিল, আর বাচ্চারা অনেকজন, তাই **were playing**। যেমন: The girls were dancing at that time.'),
        q('translate', 3, 'tense.past_continuous', { prompt: { bn: 'দুর্ঘটনার সময় আমি বাসস্টপে দাঁড়িয়ে ছিলাম।' }, accept: ['When the accident happened, I was standing at the bus stop.', 'I was standing at the bus stop when the accident happened.', 'At the time of the accident, I was standing at the bus stop.', 'I was standing at the bus stop at the time of the accident.'] }, 'দাঁড়িয়ে থাকাটা চলছিল (was standing), তার মধ্যে দুর্ঘটনাটা ঘটল (happened)। যেমন: I was waiting when he came.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Form: was / were + -ing in all four sentence types', bn: 'গঠন: was / were + -ing — হ্যাঁ, না, প্রশ্ন, WH' },
      minutes: 12,
      concepts: ['tense.past_continuous'],
      learn: 'গঠন: **কর্তা + was / were + V-ing**। I / he / she / it / একজন → **was**; we / you / they / বহুবচন → **were**। না-বাচক: **was not (wasn\'t) / were not (weren\'t) + V-ing**। প্রশ্ন: **Was / Were + কর্তা + V-ing?** WH: **WH + was / were + কর্তা + V-ing?** did লাগে না।',
      why: '"They was playing", "You was sleeping", "Did you sleeping?", "What you were doing?" — past continuous-এর ভুলগুলো আসলে was / were বাছাই আর প্রশ্নের ক্রমের ভুল। বিশেষ করে you-এর সঙ্গে সবসময় were — একজনকে বললেও — এটা অনেকে ভুলে যায়।',
      concept: `বাংলায় "-ছিলাম / -ছিলে / -ছিল" — কর্তা অনুযায়ী শেষাংশ বদলায়।

ইংরেজিতে দুটো টুকরো:
- **was / were** — কর্তা অনুযায়ী
- **V-ing**

আমি পড়ছিলাম → I **was** reading
তুমি পড়ছিলে → You **were** reading (একজন হলেও were)
তারা পড়ছিল → They **were** reading`,
      explain: `**চার রূপ (ক্রিয়া: sleep):**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + was / were + V-ing | She **was sleeping**. |
| না-বাচক | কর্তা + was / were + **not** + V-ing | She **was not sleeping**. |
| প্রশ্ন | **Was / Were** + কর্তা + V-ing? | **Was** she **sleeping**? |
| WH প্রশ্ন | WH + was / were + কর্তা + V-ing? | **Why was** she **sleeping**? |

**কর্তা অনুযায়ী:**

| was | were |
|---|---|
| I | we |
| he / she / it | you (একজন বা অনেকে) |
| Ram, the boy, my mother | they, the boys, Ram and Shyam |

**ছোট উত্তর:** Were you sleeping? — **Yes, I was.** / **No, I wasn't.** Was it raining? — **Yes, it was.**

**did নয়:** ✗ **Did** you **sleeping**? → ✓ **Were** you **sleeping**? ✗ He **didn't** working → ✓ He **wasn't** working।

**who কর্তা হলে:** **Who was singing**? (কে গাইছিল?) — was সরাসরি।

**কৌশল:** you আর বহুবচনে were, বাকি সবে was। প্রশ্নে শুধু was / were কর্তার আগে।

**অনুবাদের সময়:** "তুমি তখন কী করছিলে?" — What were you doing then?; "আমি ঘুমোচ্ছিলাম না" — I was not sleeping; "কে গান গাইছিল?" — Who was singing?

**মনে রাখার উপায়:** present continuous-এর am / is / are অতীতে গিয়ে হয় was / were — am আর is মিলে was, are হয় were। বাকি গঠন হুবহু এক: না-বাচকে not, প্রশ্নে সাহায্যকারী কর্তার আগে, আর ছোট উত্তরে -ing বাদ। তাই L2-03-এর নিয়মগুলো মনে থাকলে এই tense আলাদা করে শিখতে হয় না, শুধু was / were বাছাইটুকু অভ্যাস করলেই হবে। প্রতিদিন রাতে নিজেকে জিজ্ঞেস করো — সন্ধে সাতটায় আমি কী করছিলাম? — আর ইংরেজিতে উত্তর লেখো।

**পরীক্ষার ফাঁদ:** কর্তা দুটো নাম and দিয়ে জোড়া থাকলে were — Ram and his sister **were** playing। আর either … or / neither … nor-এ কাছের কর্তা দেখে বাছো (L1-10)।`,
      rules: [
        { formula: 'I / he / she / it + was · we / you / they + were + V-ing', note: 'you আর বহুবচনে were, বাকি সবে was।' },
        { formula: 'Was / Were + subject + V-ing? · WH + was / were + subject + V-ing?', note: 'প্রশ্নে was / were কর্তার আগে, did লাগে না।' },
      ],
      examples: [
        ex('সে ঘুমোচ্ছিল।', 'She was sleeping.', 'was + -ing — এই নিয়ম।'),
        ex('আমি ঘুমোচ্ছিলাম না।', 'I was not sleeping.', 'was not + -ing — এই নিয়ম।'),
        ex('তুমি কি ঘুমোচ্ছিলে?', 'Were you sleeping?', 'you — were — এই নিয়ম।'),
        ex('তুমি তখন কী করছিলে?', 'What were you doing then?', 'WH + were + কর্তা।'),
        ex('কে গান গাইছিল?', 'Who was singing?', 'who কর্তা — was।'),
        ex('রাম আর তার বোন খেলছিল।', 'Ram and his sister were playing.', 'দুজন — were।'),
      ],
      translate: [
        { bn: 'তুমি তখন কী করছিলে?', en: 'What were you doing then?', note: 'WH + were + কর্তা।' },
        { bn: 'বৃষ্টি হচ্ছিল কি?', en: 'Was it raining?', note: 'Was + it + -ing — এই নিয়ম।' },
        { bn: 'ছাত্ররা মন দিয়ে শুনছিল না।', en: 'The students were not listening carefully.' },
        { bn: 'তুমি কার সঙ্গে কথা বলছিলে?', en: 'Who were you talking to?' },
      ],
      rightWrong: [
        { wrong: 'They was playing cards.', right: 'They were playing cards.', why: 'they — were — এই নিয়ম।' },
        { wrong: 'You was sleeping in the class.', right: 'You were sleeping in the class.', why: 'you — সবসময় were।' },
        { wrong: 'Did you sleeping?', right: 'Were you sleeping?', why: 'continuous প্রশ্নে were।' },
      ],
      mistakes: [
        { title: 'you-এর সঙ্গে was', body: 'একজনকে বলছি বলে **You was** — ভুল। you একজন হোক বা অনেকে, সবসময় **were**: You **were** late yesterday।' },
        { title: 'প্রশ্নে বাংলার ক্রম', body: '**What you were doing? Where they were going?** — ভুল। were কর্তার আগে: **What were you doing? Where were they going?**' },
      ],
      realLife: 'থানায়: **"What were you doing at 10 p.m.?" — "I was sleeping."** অফিসে: **"Were you working on the report?" — "Yes, I was."**',
      revision: [
        'কর্তা + was / were + -ing।',
        'you আর বহুবচনে were।',
        'প্রশ্ন: Was / Were + কর্তা + -ing?',
        'continuous-এ did লাগে না।',
      ],
      items: [
        q('mcq', 1, 'tense.past_continuous', { prompt: { en: 'They ___ playing cards.', bn: 'ঠিক সাহায্যকারী বাছো।' }, options: ['was', 'were', 'is'], answer: 1, whyWrong: ['they বহুবচন।', null, 'অতীতের কথা।'] }, 'They অনেকজন, আর playing আছে, অতীতে চলা কাজ বোঝাতে **were**। যেমন: We were watching the rain.'),
        q('mcq', 1, 'tense.past_continuous', { prompt: { en: 'You ___ sleeping in the class.', bn: 'ঠিক সাহায্যকারী বাছো।' }, options: ['was', 'were', 'did'], answer: 1, whyWrong: ['you — সবসময় were।', null, 'did + -ing হয় না।'] }, 'You একজন হলেও তার সঙ্গে সবসময় **were** বসে, was নয়। যেমন: You were driving very fast.'),
        q('mcq', 2, 'tense.past_continuous', { prompt: { bn: '"তুমি তখন কী করছিলে?" — কোনটি ঠিক?' }, options: ['What you were doing then?', 'What were you doing then?', 'What did you doing then?'], answer: 1, whyWrong: ['were কর্তার আগে।', null, 'did + -ing হয় না।'] }, 'প্রশ্নে What-এর পরে **were** কর্তা you-র আগে আসে, তারপর -ing। যেমন: Where were you sitting?'),
        q('mcq', 2, 'tense.past_continuous', { prompt: { en: 'He was working.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['He did not working.', 'He was not working.', 'He not was working.'], answer: 1, whyWrong: ['continuous-এ did নয়।', null, 'not বসে was-এর পরে।'] }, 'was + -ing বাক্যে না বলতে was-এর ঠিক পরে **not** বসে, did লাগে না। যেমন: She was not listening.'),
        q('mcq', 3, 'tense.past_continuous', { prompt: { en: 'Were you listening to the radio?', bn: 'ঠিক ছোট উত্তর কোনটি?' }, options: ['Yes, I did.', 'Yes, I was.', 'Yes, I were.'], answer: 1, whyWrong: ['প্রশ্নে were — উত্তরে was।', null, 'I-এর সঙ্গে was।'] }, 'প্রশ্ন শুরু Were you দিয়ে; উত্তরে কর্তা I, আর I-এর সঙ্গে বসে **was**। যেমন: Were you sleeping? Yes, I was.'),
        q('mcq', 3, 'tense.past_continuous', { prompt: { en: 'Ram and his sister ___ in the garden.', bn: '"রাম আর তার বোন বাগানে খেলছিল।"' }, options: ['was playing', 'were playing', 'was play'], answer: 1, whyWrong: ['দুজন — were।', null, 'was + V1 হয় না।'] }, 'Ram আর তার বোন মিলে দুজন, and থাকায় কর্তা বহুবচন, তাই **were playing**। যেমন: Mina and Rita were singing.'),
        q('fill', 1, 'tense.past_continuous', { prompt: { en: '___ it raining?', bn: '"বৃষ্টি হচ্ছিল কি?"' }, accept: ['Was'] }, 'প্রশ্নে সাহায্যকারী আগে বসে; it একটা, আর raining চলমান কাজ, তাই **Was**। যেমন: Was he sleeping?'),
        q('fill', 2, 'tense.past_continuous', { prompt: { en: 'Who were you ___ to? (talk)', bn: '"তুমি কার সঙ্গে কথা বলছিলে?"' }, accept: ['talking', 'speaking'] }, 'were আগেই আছে, চলছিল বোঝাতে তার সঙ্গে ক্রিয়ায় -ing: **talking**। যেমন: What were you looking at?'),
        q('order', 2, 'tense.past_continuous', { prompt: { bn: 'সাজাও: "তারা কোথায় যাচ্ছিল?"' }, answer: ['Where', 'were', 'they', 'going?'] }, 'কোথায় যাচ্ছিল: প্রশ্নে ক্রম হল **Where + were** + they + -ing। যেমন: Why were they laughing?'),
        q('error', 2, 'tense.past_continuous', { prompt: TAP, segments: ['The students', 'was not listening', 'to the teacher.'], wrong: 1, fix: 'were not listening' }, 'The students অনেকজন, তাই was নয়, **were** not listening। যেমন: The workers were not working.'),
        q('error', 3, 'tense.past_continuous', { prompt: TAP, segments: ['Did your father', 'driving', 'the car at that time?'], wrong: 0, fix: 'Was your father' }, 'সামনে driving আছে, -ing-এর প্রশ্নে Did বসে না, **Was** your father ... বলতে হয়। যেমন: Was your sister studying then?'),
        q('translate', 2, 'tense.past_continuous', { prompt: { bn: 'তুমি তখন কী করছিলে?' }, accept: ['What were you doing then?', 'What were you doing at that time?'] }, 'করছিলে মানে তখন কাজ চলছিল, তাই What **were** you doing? যেমন: What was he reading then?'),
        q('translate', 3, 'tense.past_continuous', { prompt: { bn: 'ছাত্ররা মন দিয়ে শুনছিল না।' }, accept: ['The students were not listening carefully.', 'The students were not listening attentively.', 'The students were not paying attention.'] }, 'শুনছিল না চলমান অতীত, আর ছাত্ররা বহুবচন, তাই **were not** + -ing। যেমন: The children were not sleeping.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'When and while: the interrupted action', bn: 'When ও while: চলমান কাজের মাঝে ঘটনা' },
      minutes: 12,
      concepts: ['tense.when_while'],
      learn: 'একটা কাজ **চলছিল** (past continuous), তার মাঝে **হঠাৎ আরেকটা ঘটল** (past indefinite): I **was sleeping** when the phone **rang**। **when**-এর পরে সাধারণত ছোট, হঠাৎ ঘটা কাজ (V2); **while**-এর পরে সাধারণত লম্বা, চলমান কাজ (was / were + -ing): **While** I **was sleeping**, the phone **rang**।',
      why: 'ঘটনার বিবরণে এই গঠনটাই সবচেয়ে বেশি লাগে — "আমি রাস্তা পার হচ্ছিলাম, তখন একটা গাড়ি ধাক্কা দিল"। পরীক্ষায় when / while-এর শূন্যস্থান আর কোন অংশে continuous বসবে — দুটোই প্রায়ই আসে। নিয়মটা সহজ: লম্বা কাজ continuous, হঠাৎ কাজ V2।',
      concept: `বাংলায়: "আমি ঘুমো**চ্ছিলাম**, **তখন** ফোনটা বেজে **উঠল**।"
- ঘুমোচ্ছিলাম — লম্বা, চলমান → **was sleeping**
- বেজে উঠল — হঠাৎ, ছোট → **rang**

ইংরেজিতে দু'ভাবে জোড়া যায়:
- I was sleeping **when** the phone rang. (when + হঠাৎ কাজ)
- **While** I was sleeping, the phone rang. (while + চলমান কাজ)`,
      explain: `**তিনটে ছক:**

| ছক | উদাহরণ | ভাব |
|---|---|---|
| continuous **when** V2 | I **was crossing** the road **when** a car **hit** me. | চলমান কাজের মাঝে হঠাৎ ঘটনা |
| **While** continuous, V2 | **While** I **was crossing** the road, a car **hit** me. | একই ভাব, শুরুতে while |
| continuous **while** continuous | I **was cooking while** he **was cleaning**. | দুটো কাজ একসঙ্গে চলছিল |
| V2 **when** V2 | **When** he **arrived**, we **started** the meeting. | একটার পরে আরেকটা (পরপর) |

**when বনাম while:**
- **when** — সাধারণত ছোট, হঠাৎ কাজের আগে: when the phone **rang**, when he **arrived**
- **while** — সাধারণত লম্বা, চলমান কাজের আগে: while I **was sleeping**, while we **were waiting**
- ✗ While the phone rang (রিং হওয়া ছোট কাজ) → ✓ **When** the phone rang

**কমা:** when / while অংশ শুরুতে এলে মাঝে কমা: **While** I was sleeping**,** the phone rang। শেষে এলে কমা লাগে না।

**V2 when V2 আর continuous when V2 — মানে আলাদা:**
- **When** he **came**, I **cooked** dinner. (সে আসার পরে রান্না শুরু করলাম)
- **When** he **came**, I **was cooking** dinner. (সে আসার সময় রান্না চলছিল)

**কৌশল:** দুটো কাজের মধ্যে কোনটা লম্বা (আগে শুরু, চলছিল) আর কোনটা ছোট (হঠাৎ) — ঠিক করো। লম্বাটায় was / were + -ing, ছোটটায় V2। while বসাও লম্বাটার আগে, when ছোটটার আগে।

**অনুবাদের সময়:** "আমি রাস্তা পার হচ্ছিলাম, তখন একটা গাড়ি ধাক্কা দিল" — I was crossing the road when a car hit me; "আমরা যখন অপেক্ষা করছিলাম, তখন বৃষ্টি শুরু হল" — While we were waiting, it started to rain।

**পরীক্ষার ফাঁদ:** দুটো অংশই continuous করে দিলে হঠাৎ ঘটনার ভাব হারিয়ে যায় — I was sleeping when the phone was ringing ✗। আবার দুটোই V2 করলে মানে হয় পরপর — I slept when the phone rang (ফোন বাজার পরে ঘুমোলাম!)।`,
      rules: [
        { formula: 'was / were + V-ing … when + V2', note: 'লম্বা কাজ continuous, হঠাৎ কাজ when + V2।' },
        { formula: 'While + was / were + V-ing, … V2', note: 'while-এর পরে চলমান কাজ।' },
      ],
      examples: [
        ex('আমি ঘুমোচ্ছিলাম, তখন ফোনটা বাজল।', 'I was sleeping when the phone rang.', 'continuous when V2 — এই নিয়ম।'),
        ex('আমি যখন রাস্তা পার হচ্ছিলাম, একটা গাড়ি ধাক্কা দিল।', 'While I was crossing the road, a car hit me.', 'While continuous, V2 — এই নিয়ম।'),
        ex('আমরা যখন অপেক্ষা করছিলাম, বৃষ্টি শুরু হল।', 'While we were waiting, it started to rain.', 'While + চলমান।'),
        ex('সে আসার সময় আমি রান্না করছিলাম।', 'When he came, I was cooking dinner.', 'আসার সময় চলছিল।'),
        ex('সে আসার পরে আমি রান্না করলাম।', 'When he came, I cooked dinner.', 'পরপর — দুটোই V2।'),
        ex('আমি পড়ছিলাম আর বোন গান গাইছিল।', 'I was studying while my sister was singing.', 'দুটো একসঙ্গে।'),
      ],
      translate: [
        { bn: 'আমি রাস্তা পার হচ্ছিলাম, তখন একটা গাড়ি ধাক্কা দিল।', en: 'I was crossing the road when a car hit me.', note: 'continuous when V2 — এই নিয়ম।' },
        { bn: 'আমরা যখন খাচ্ছিলাম, তখন আলো চলে গেল।', en: 'While we were eating, the lights went out.', note: 'While + চলমান, V2।' },
        { bn: 'সে বাস থেকে নামছিল, তখন পড়ে গেল।', en: 'She was getting off the bus when she fell.' },
        { bn: 'চোর যখন পালাচ্ছিল, পুলিশ তাকে ধরে ফেলল।', en: 'While the thief was running away, the police caught him.' },
      ],
      rightWrong: [
        { wrong: 'I was sleeping when the phone was ringing.', right: 'I was sleeping when the phone rang.', why: 'হঠাৎ কাজ — V2।' },
        { wrong: 'While the phone rang, I was sleeping.', right: 'When the phone rang, I was sleeping.', why: 'ছোট কাজের আগে when।' },
        { wrong: 'While I crossed the road, a car hit me.', right: 'While I was crossing the road, a car hit me.', why: 'while-এর পরে চলমান কাজ।' },
      ],
      mistakes: [
        { title: 'দুটো অংশই continuous', body: '**When the bell was ringing, the students were leaving** — মনে হয় ঘণ্টা অনেকক্ষণ ধরে বাজছিল। হঠাৎ কাজে V2: **When the bell rang, the students left** (পরপর) বা **were leaving** (চলছিল)।' },
        { title: 'while-এর পরে ছোট কাজ', body: '**While he arrived, I was cooking** — পৌঁছনো এক মুহূর্তের কাজ, while বসে না। **When he arrived, I was cooking.**' },
      ],
      realLife: 'থানায়: **"While I was waiting at the bus stop, a man snatched my bag."** বীমার দাবিতে: **"I was driving at 40 km/h when a dog suddenly crossed the road."**',
      revision: [
        'লম্বা কাজ — was / were + -ing; হঠাৎ কাজ — V2।',
        'when + ছোট কাজ; while + চলমান কাজ।',
        'দুটো কাজ একসঙ্গে চলছিল — দুটোই continuous।',
        'when / while অংশ শুরুতে — মাঝে কমা।',
      ],
      items: [
        q('mcq', 1, 'tense.when_while', { prompt: { en: 'I was sleeping when the phone ___.', bn: 'ঠিক রূপ বাছো (ring)।' }, options: ['was ringing', 'rang', 'rings'], answer: 1, whyWrong: ['হঠাৎ কাজ — V2।', null, 'অতীতের কথা।'] }, 'ঘুম চলছিল (was sleeping), তার মাঝে ফোনটা হঠাৎ বাজল, তাই ছোট কাজটায় **rang**। যেমন: I was eating when he knocked.'),
        q('mcq', 1, 'tense.when_while', { prompt: { en: '___ I was crossing the road, a car hit me.', bn: 'when না while?' }, options: ['While', 'During', 'For'], answer: 0, whyWrong: [null, 'during-এর পরে বাক্য বসে না।', 'for এখানে মানে মেলে না।'] }, 'was crossing চলছিল এমন কাজ, তার অংশের শুরুতে **While** (যখন ... -ছিলাম) বসে। যেমন: While I was walking, I saw a snake.'),
        q('mcq', 2, 'tense.when_while', { prompt: { en: '___ the bell rang, the students left the class.', bn: 'when না while?' }, options: ['While', 'When', 'During'], answer: 1, whyWrong: ['ঘণ্টা বাজা ছোট কাজ।', null, 'during-এর পরে বাক্য বসে না।'] }, 'ঘণ্টা বাজা এক মুহূর্তের ঘটনা, চলতে থাকা কাজ নয়, তাই **When**। যেমন: When the teacher entered, we stood up.'),
        q('mcq', 2, 'tense.when_while', { prompt: { en: 'While we ___, the lights went out.', bn: 'ঠিক রূপ বাছো (eat)।' }, options: ['ate', 'were eating', 'are eating'], answer: 1, whyWrong: ['while-এর পরে চলমান কাজ।', null, 'অতীতের কথা।'] }, 'While-এর পরে সাধারণত চলতে থাকা কাজ বসে, তার মাঝে আলো গেল, তাই **were eating**। যেমন: While we were talking, he left.'),
        q('mcq', 3, 'tense.when_while', { prompt: { bn: '"সে আসার সময় আমি রান্না করছিলাম।" — কোনটি ঠিক?' }, options: ['When he came, I cooked dinner.', 'When he came, I was cooking dinner.', 'When he was coming, I cooked dinner.'], answer: 1, whyWrong: ['এর মানে আসার পরে রান্না শুরু।', null, 'আসা ছোট কাজ, রান্না চলছিল।'] }, 'রান্না আগে থেকে চলছিল (was cooking), তার মধ্যে সে এল (came), তাই When he came দিয়ে। যেমন: When she called, I was bathing.'),
        q('mcq', 3, 'tense.when_while', { prompt: { en: 'I was studying ___ my sister was singing.', bn: '"আমি পড়ছিলাম আর বোন গান গাইছিল।"' }, options: ['when', 'while', 'then'], answer: 1, whyWrong: ['দুটোই চলমান — while ভালো।', null, 'then দিয়ে দুটো বাক্য এভাবে জোড়া যায় না।'] }, 'was studying আর was singing দুটোই পাশাপাশি চলছিল, তাই মাঝে **while**। যেমন: He was cooking while I was washing.'),
        q('fill', 1, 'tense.when_while', { prompt: { en: 'She was getting off the bus when she ___. (fall)', bn: '"সে বাস থেকে নামছিল, তখন পড়ে গেল।"' }, accept: ['fell'] }, 'নামা চলছিল, তার মাঝে পড়ে যাওয়া হঠাৎ ঘটনা, তাই fall-এর অতীত রূপ **fell**। যেমন: He was running when he slipped.'),
        q('fill', 2, 'tense.when_while', { prompt: { en: '___ the thief was running away, the police caught him.', bn: '"চোর যখন পালাচ্ছিল …"' }, accept: ['While', 'As', 'When'] }, 'পালানো চলছিল, সেই সময়ের মধ্যে ধরা পড়ল; চলমান কাজের আগে **While** (As-ও চলে)। যেমন: While he was sleeping, a thief entered.'),
        q('error', 2, 'tense.when_while', { prompt: TAP, segments: ['I was having a bath', 'when the doorbell', 'was ringing.'], wrong: 2, fix: 'rang' }, 'দরজার ঘণ্টা বাজা হঠাৎ ঘটনা, যা স্নান চলার মাঝে ঘটল, তাই **rang**। যেমন: I was reading when the lights went off.'),
        q('error', 3, 'tense.when_while', { prompt: TAP, segments: ['While he arrived', 'at the station,', 'the train was leaving.'], wrong: 0, fix: 'When he arrived' }, 'পৌঁছনো (arrived) এক মুহূর্তের ঘটনা, তার আগে While নয়, **When**। যেমন: When I reached, they were eating.'),
        q('order', 2, 'tense.when_while', { prompt: { bn: 'সাজাও: "আমি ঘুমোচ্ছিলাম, তখন ফোনটা বাজল।"' }, answer: ['I', 'was', 'sleeping', 'when', 'the', 'phone', 'rang.'] }, 'আগে চলতে থাকা কাজ I was sleeping, তারপর **when** দিয়ে হঠাৎ ঘটনা the phone rang। যেমন: She was cooking when I arrived.'),
        q('translate', 2, 'tense.when_while', { prompt: { bn: 'আমরা যখন খাচ্ছিলাম, তখন আলো চলে গেল।' }, accept: ['While we were eating, the lights went out.', 'When we were eating, the lights went out.', 'The lights went out while we were eating.', 'While we were eating, the power went off.', 'While we were eating, the electricity went off.'] }, 'খাওয়া চলছিল (were eating), তার মাঝে আলো গেল (went out), তাই **While** বা When। যেমন: While we were playing, it started to rain.'),
        q('translate', 3, 'tense.when_while', { prompt: { bn: 'আমি রাস্তা পার হচ্ছিলাম, তখন একটা গাড়ি ধাক্কা দিল।' }, accept: ['I was crossing the road when a car hit me.', 'While I was crossing the road, a car hit me.', 'A car hit me while I was crossing the road.', 'When I was crossing the road, a car hit me.'] }, 'পার হওয়া চলছিল (was crossing), ধাক্কাটা হঠাৎ, তাই সরল অতীত **hit** (এর অতীত রূপও hit)। যেমন: He was cycling when a dog bit him.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'From Bengali to English, and common traps', bn: 'বাংলা "করছিলাম" থেকে ইংরেজি, আর সাধারণ ফাঁদ' },
      minutes: 12,
      concepts: ['tense.past_continuous', 'tense.when_while'],
      learn: 'বাংলার "**-ছিলাম / -ছিল / -ছিলেন**" প্রায় সবসময় past continuous: "আমি পড়**ছিলাম**" — I was reading। তিনটে ফাঁদ: (১) "**বসে / দাঁড়িয়ে ছিলাম**" — was sitting / was standing (-ing লাগবে); (২) "**…ধরে করছিলাম**" — past perfect continuous (L2-09); (৩) "**চিনতাম / জানতাম / চাইছিলাম**" — stative, তাই V2: I **knew**, I **wanted**।',
      why: 'অনুবাদে "করছিলাম" দেখলে প্রায় সবাই ঠিক লেখে, কিন্তু "বসে ছিলাম", "অপেক্ষা করছিলাম অনেকক্ষণ ধরে", "আমি জানতাম না" — এই রূপগুলোয় ভুল হয়। তাছাড়া সম্মানসূচক "-ছিলেন" দেখে were লেখা খুব চেনা ভুল। এই অংশে এগুলো এক জায়গায়।',
      concept: `বাংলায় অতীতের চলমান রূপ অনেক:
- পড়**ছিলাম** → was reading
- বসে **ছিলাম** → was sitting
- দাঁড়িয়ে **ছিল** → was standing
- যা**চ্ছিলেন** (সম্মানসূচক, একজন) → **was** going

"ছিলাম / ছিল" একা থাকলে (ক্রিয়া ছাড়া) — শুধু was / were: "আমি বাড়িতে ছিলাম" — I **was** at home (কোনো -ing নয়)।`,
      explain: `**বাংলা → ইংরেজি ছক:**

| বাংলা | ইংরেজি | উদাহরণ |
|---|---|---|
| করছিলাম | was / were + -ing | আমি পড়ছিলাম — I **was reading**. |
| বসে / শুয়ে / দাঁড়িয়ে ছিলাম | was / were + sitting / lying / standing | সে জানলার পাশে বসে ছিল — She **was sitting** by the window. |
| ছিলাম (জায়গায়) | was / were | আমি বাড়িতে ছিলাম — I **was** at home. |
| করছিলেন (সম্মানসূচক, একজন) | was + -ing | বাবা খবরের কাগজ পড়ছিলেন — Father **was reading** the newspaper. |
| চিনতাম / জানতাম / চাইছিলাম | V2 (stative) | আমি উত্তরটা জানতাম — I **knew** the answer. |
| … ধরে করছিলাম | had been + -ing | দু'ঘণ্টা ধরে অপেক্ষা করছিলাম — I **had been waiting** for two hours. (L2-09) |
| করছিলাম, তখন … হল | was + -ing when + V2 | পড়ছিলাম, তখন আলো গেল — I **was reading** when the lights went out. |

**"যাচ্ছিলাম" — ভবিষ্যতের পরিকল্পনা অতীতে:** "আমি তোমাকে ফোন করতে যাচ্ছিলাম" — I **was going to** call you (করব ভাবছিলাম)।

**কৌশল:** বাংলা অতীতের চলমান রূপ দেখলে তিনটে পরীক্ষা — ক্রিয়াটা stative? (জানা, চেনা, চাওয়া) → V2। "ধরে" আছে? → had been + -ing। না হলে → was / were + -ing, আর কর্তা একজন হলে (সম্মানসূচক হলেও) was।

**পরীক্ষার ফাঁদ:** "সে বসে ছিল" → **He was sat** ✗ (কথ্য ব্রিটিশ রীতি, পরীক্ষায় নয়)। লেখো **He was sitting**। আর "আমি জানতাম না" → **I was not knowing** ✗ → **I did not know** ✓।`,
      rules: [
        { formula: 'করছিলাম / বসে ছিলাম → was / were + V-ing', note: 'চলমান অতীত — was / were + -ing।' },
        { formula: 'জানতাম / চিনতাম / চাইছিলাম → V2 · ধরে করছিলাম → had been + V-ing', note: 'stative — V2; ধরে থাকলে past perfect continuous।' },
      ],
      examples: [
        ex('সে জানলার পাশে বসে ছিল।', 'She was sitting by the window.', 'বসে ছিল — was sitting।'),
        ex('বাবা খবরের কাগজ পড়ছিলেন।', 'Father was reading the newspaper.', 'সম্মানসূচক, একজন — was।'),
        ex('আমি উত্তরটা জানতাম।', 'I knew the answer.', 'stative — V2 — এই নিয়ম।'),
        ex('আমি তখন বাড়িতে ছিলাম।', 'I was at home then.', 'ছিলাম (জায়গায়) — was।'),
        ex('আমি তোমাকে ফোন করতে যাচ্ছিলাম।', 'I was going to call you.', 'was going to — পরিকল্পনা।'),
        ex('আমি পড়ছিলাম, তখন আলো চলে গেল।', 'I was reading when the lights went out.', 'চলমান + ঘটনা।'),
      ],
      translate: [
        { bn: 'বাবা খবরের কাগজ পড়ছিলেন।', en: 'Father was reading the newspaper.', note: 'একজন — was + -ing।' },
        { bn: 'আমি জানতাম না সে অসুস্থ।', en: 'I did not know that he was ill.', note: 'stative — did not know — এই নিয়ম।' },
        { bn: 'লোকটা রাস্তার ধারে শুয়ে ছিল।', en: 'The man was lying by the roadside.' },
        { bn: 'আমি তোমাকে ফোন করতে যাচ্ছিলাম।', en: 'I was going to call you.' },
      ],
      rightWrong: [
        { wrong: 'Father were reading the newspaper.', right: 'Father was reading the newspaper.', why: 'সম্মানসূচক হলেও একজন — was।' },
        { wrong: 'I was not knowing that he was ill.', right: 'I did not know that he was ill.', why: 'know — -ing নয়।' },
        { wrong: 'She was sit by the window.', right: 'She was sitting by the window.', why: 'was-এর পরে -ing।' },
      ],
      mistakes: [
        { title: 'সম্মানসূচক "-ছিলেন" দেখে were', body: '"মাস্টারমশাই পড়াচ্ছিলেন" → **Sir were teaching** ✗। মাস্টারমশাই একজন: **Sir was teaching.**' },
        { title: '"বসে / দাঁড়িয়ে ছিল"-তে -ing বাদ', body: '**He was sit, They were stand** — ভুল। was / were-এর পরে ক্রিয়া এলে -ing: **He was sitting, They were standing.**' },
      ],
      realLife: 'থানায় বিবরণ: **"The old man was lying on the road. Some people were standing around him."** স্মৃতিচারণে: **"Father was reading the newspaper when the news came."**',
      revision: [
        'করছিলাম / বসে ছিলাম → was / were + -ing।',
        '"-ছিলেন" কিন্তু একজন → was।',
        'জানতাম / চিনতাম → V2।',
        'ধরে করছিলাম → had been + -ing।',
      ],
      items: [
        q('mcq', 1, 'tense.past_continuous', { prompt: { bn: '"সে জানলার পাশে বসে ছিল।" — কোনটি ঠিক?' }, options: ['She was sit by the window.', 'She was sitting by the window.', 'She sitting by the window.'], answer: 1, whyWrong: ['was-এর পরে -ing।', null, 'was বাদ দেওয়া যায় না।'] }, 'বসে ছিল মানে সেই অবস্থা চলছিল, তাই **was sitting**; শুধু sat ছিল অংশটা ভালো বোঝায় না। যেমন: He was standing near the door.'),
        q('mcq', 1, 'tense.past_continuous', { prompt: { bn: '"বাবা খবরের কাগজ পড়ছিলেন।" — কোনটি ঠিক?' }, options: ['Father were reading the newspaper.', 'Father was reading the newspaper.', 'Father reading the newspaper.'], answer: 1, whyWrong: ['বাবা একজন — was।', null, 'was বাদ দেওয়া যায় না।'] }, 'পড়ছিলেন মানে পড়া চলছিল; Father একজন, তাই **was reading**। যেমন: Mother was making tea.'),
        q('mcq', 2, 'tense.past_continuous', { prompt: { bn: '"আমি জানতাম না সে অসুস্থ।" — কোনটি ঠিক?' }, options: ['I was not knowing that he was ill.', 'I did not know that he was ill.', 'I did not knew that he was ill.'], answer: 1, whyWrong: ['know — -ing নয়।', null, 'did-এর পরে V1।'] }, 'know অবস্থা বোঝায়, তাই was not knowing নয়, **did not know**। যেমন: I did not understand the question.'),
        q('mcq', 2, 'tense.past_continuous', { prompt: { bn: '"আমি তোমাকে ফোন করতে যাচ্ছিলাম।" — কোনটি ঠিক?' }, options: ['I was going to call you.', 'I was calling you.', 'I went to call you.'], answer: 0, whyWrong: [null, 'এটা মানে ফোন চলছিল।', 'এটা মানে ফোন করতে গেলাম (কোথাও)।'] }, 'করতে যাচ্ছিলাম মানে করব ভাবছিলাম কিন্তু তখনো করিনি, তাই **was going to** + মূল ক্রিয়া। যেমন: I was going to tell you.'),
        q('mcq', 3, 'tense.when_while', { prompt: { bn: '"আমি পড়ছিলাম, তখন আলো চলে গেল।" — কোনটি ঠিক?' }, options: ['I read when the lights were going out.', 'I was reading when the lights went out.', 'I was reading when the lights were going out.'], answer: 1, whyWrong: ['উল্টো হয়েছে।', null, 'আলো যাওয়া হঠাৎ কাজ — V2।'] }, 'পড়া চলছিল (was reading), আলো যাওয়া হঠাৎ ঘটনা (went out), মাঝে **when**। যেমন: We were sleeping when the alarm rang.'),
        q('mcq', 3, 'tense.past_continuous', { prompt: { bn: '"আমি দু\'ঘণ্টা ধরে অপেক্ষা করছিলাম।" — কোনটি ঠিক?' }, options: ['I am waiting for two hours.', 'I had been waiting for two hours.', 'I have waited for two hours.'], answer: 1, whyWrong: ['am বর্তমান; "করছিলাম" অতীতের কথা।', null, 'have waited বর্তমানের সঙ্গে জোড়ে; এখানে কথাটা অতীতের।'] }, '"দু\'ঘণ্টা ধরে … করছিলাম" মানে অতীতের এক সময় পর্যন্ত চলছিল, তাই **had been waiting**। যেমন: She had been reading for an hour.'),
        q('fill', 1, 'tense.past_continuous', { prompt: { en: 'The man was ___ by the roadside. (lie)', bn: '"লোকটা রাস্তার ধারে শুয়ে ছিল।"' }, accept: ['lying'] }, 'শুয়ে ছিল চলমান অবস্থা, তাই -ing; lie-এর ie বদলে y হয়: **lying**। একই ভাবে: die → dying।'),
        q('fill', 2, 'tense.past_continuous', { prompt: { en: 'I ___ at home then.', bn: '"আমি তখন বাড়িতে ছিলাম।"' }, accept: ['was'] }, 'at home মানে কোথায় ছিলে, কোনো কাজ নয়; I-এর সঙ্গে ছিলাম হল **was**। যেমন: I was in the office then.'),
        q('error', 2, 'tense.past_continuous', { prompt: TAP, segments: ['Our headmaster', 'were taking', 'the class.'], wrong: 1, fix: 'was taking' }, 'Our headmaster একজন মানুষ, তাই were নয়, **was** taking। যেমন: The doctor was examining him.'),
        q('error', 3, 'tense.past_continuous', { prompt: TAP, segments: ['Some people', 'were stand', 'around the injured man.'], wrong: 1, fix: 'were standing' }, 'were-এর পরে চলছিল বোঝাতে ক্রিয়ায় -ing লাগে: **were standing**। যেমন: Some boys were running on the road.'),
        q('correct', 2, 'tense.past_continuous', { prompt: { en: 'I was not knowing that he was ill.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I did not know that he was ill.', 'I did not know he was ill.'] }, 'জানা একটা অবস্থা, তাই was not knowing নয়, **did not know**। যেমন: She did not remember my name.'),
        q('translate', 2, 'tense.past_continuous', { prompt: { bn: 'লোকটা রাস্তার ধারে শুয়ে ছিল।' }, accept: ['The man was lying by the roadside.', 'The man was lying on the roadside.', 'The man was lying by the side of the road.'] }, 'শুয়ে ছিল মানে **was lying**; lie থেকে lying, বানানটা lieing নয়। যেমন: A dog was lying under the table.'),
        q('translate', 3, 'tense.past_continuous', { prompt: { bn: 'বাবা খবরের কাগজ পড়ছিলেন।' }, accept: ['Father was reading the newspaper.', 'My father was reading the newspaper.', 'Father was reading the paper.', 'My father was reading the paper.'] }, 'পড়ছিলেন মানে কাজটা তখন চলছিল, আর বাবা একজন, তাই **was reading**। যেমন: Grandfather was listening to the radio.'),
      ],
    }),
  ],
};
