'use strict';

/**
 * L3-16 Compound Sentences. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: what a compound sentence is (two independent clauses), the seven coordinating conjunctions with the
 * less familiar or / yet / nor / for, punctuation (comma before the conjunction, semicolon, however / therefore,
 * run-on sentences and comma splices), and correlative pairs (either … or, neither … nor, both … and,
 * not only … but also) with parallel structure and verb agreement. And / but / so were practised in L3-15.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-16-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-16',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'যৌগিক বাক্য (compound sentence): দুটো স্বাধীন বাক্য সমান মর্যাদায় জোড়া। সাতটা জোড়ার শব্দ (and, but, or, so, yet, nor, for), কমা আর সেমিকোলনের নিয়ম (however, therefore), কমা দিয়ে দুটো বাক্য গেঁথে ফেলার ভুল, আর জোড়ায় আসা শব্দ — either…or, neither…nor, both…and, not only…but also।',
    en: 'Compound sentences: coordinating conjunctions, punctuation (comma, semicolon, however / therefore, run-ons) and correlative pairs.',
  },
  prerequisites: ['L1-07', 'L3-15'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Compound sentences: and, but, or, so, yet, nor, for', bn: 'যৌগিক বাক্য ও সাতটা জোড়ার শব্দ' },
      minutes: 12,
      concepts: ['compound.coordinators'],
      learn: '**যৌগিক বাক্য** মানে দুটো (বা বেশি) **স্বাধীন বাক্য** — যেগুলো আলাদা করলেও নিজে নিজে সম্পূর্ণ — একটা জোড়ার শব্দ দিয়ে **সমান মর্যাদায়** জোড়া: I called him, **but** he did not answer. জোড়ার শব্দ সাতটা — মনে রাখার সংক্ষেপ **FANBOYS**: **F**or, **A**nd, **N**or, **B**ut, **O**r, **Y**et, **S**o। and / but / so L3-15-এ শিখেছ; এখানে বাকি চারটে — **or** (নাহলে / অথবা), **yet** (তবুও), **nor** (আর…ও না), **for** (কারণ — আনুষ্ঠানিক)।',
      why: 'Transformation-এর প্রশ্নে "Make it compound" বা "simple → compound" প্রায় প্রতি বছর আসে, আর তার জন্য জানতে হয় কোনটা যৌগিক বাক্য। আবার "Hurry up or you will miss the bus" ধরনের বাক্য রোজকার কথায় লাগে। বাঙালি ছাত্রছাত্রীরা "nor"-এর পরে ক্রম বদলাতে ভোলে, আর "yet"-কে শুধু "এখনও" ভাবে — "তবুও" অর্থটা জানে না।',
      concept: `**যৌগিক বাক্য = স্বাধীন বাক্য + জোড়ার শব্দ + স্বাধীন বাক্য**

| শব্দ | অর্থ | উদাহরণ |
|---|---|---|
| and | আর | He sang, **and** she danced. |
| but | কিন্তু | I called him, **but** he did not answer. |
| or | নাহলে / অথবা | Hurry up, **or** you will miss the bus. |
| so | তাই | It was late, **so** we left. |
| yet | তবুও | He is rich, **yet** he is unhappy. |
| nor | আর…ও না | He did not come, **nor** did he call. |
| for | কারণ (লেখ্য) | We stayed in, **for** it was raining. |

দুটো অংশই আলাদা দাঁড়াতে পারে — তাই সমান মর্যাদা।`,
      explain: `**or — দুই অর্থ:**
- বিকল্প: You can pay in cash, **or** you can use UPI.
- সতর্কতা (নাহলে): Work hard, **or** you will fail. — বাংলার "পরিশ্রম করো, নাহলে ফেল করবে"।
- একই অর্থে **otherwise**: Work hard; **otherwise**, you will fail.

**yet — "তবুও" (but-এর চেয়ে জোরালো বিস্ময়):**
- She studied all night, **yet** she could not answer. (তবুও পারল না)

**nor — না-বাচকের পরে আরেকটা না-বাচক, আর ক্রম প্রশ্নের মতো:**
- He did not come, **nor did he** call. (nor he called ✗)
- I can't sing, **nor can I** dance.

**for — কারণ, শুধু লিখিত আনুষ্ঠানিক ভাষায়, বাক্যের শুরুতে নয়:**
- He was punished, **for** he had told a lie.
- কথায় because-ই স্বাভাবিক।

**যৌগিক বনাম জটিল (L3-17):**
| বাক্য | ধরন | কেন |
|---|---|---|
| It rained, **so** the match was cancelled. | যৌগিক | দুটো অংশই স্বাধীন |
| **Because** it rained, the match was cancelled. | জটিল | because-অংশ একা দাঁড়ায় না |

**simple → compound রূপান্তর:** In spite of being rich, he is unhappy. → He is rich, **yet / but** he is unhappy.

**মনে রাখার উপায়:** FANBOYS-এর কোনো শব্দ দিয়ে দুটো সম্পূর্ণ বাক্য জোড়া থাকলে — যৌগিক বাক্য।

**পরীক্ষার ফাঁদ:** "He did not come, nor he called." → **nor did he call** (nor-এর পরে প্রশ্নের ক্রম)।`,
      rules: [
        { formula: 'independent clause + , + for / and / nor / but / or / yet / so + independent clause', note: 'FANBOYS — যৌগিক বাক্যের সাতটা জোড়ার শব্দ।' },
        { formula: 'nor + helping verb + subject (nor did he call)', note: 'nor-এর পরে প্রশ্নের মতো ক্রম।' },
      ],
      examples: [
        ex('তাড়াতাড়ি করো, নাহলে বাস ধরতে পারবে না।', 'Hurry up, or you will miss the bus.', 'সতর্কতা — or।'),
        ex('সে ধনী, তবুও অসুখী।', 'He is rich, yet he is unhappy.', 'তবুও — yet।'),
        ex('সে আসেনি, ফোনও করেনি।', 'He did not come, nor did he call.', 'nor-এর পরে did he।'),
        ex('আমরা ভেতরে রইলাম, কারণ বৃষ্টি পড়ছিল।', 'We stayed in, for it was raining.', 'লেখ্য কারণ — for।'),
        ex('নগদে দিতে পারো, অথবা UPI ব্যবহার করতে পারো।', 'You can pay in cash, or you can use UPI.', 'বিকল্প — or।'),
        ex('সে সারারাত পড়েছিল, তবুও উত্তর দিতে পারল না।', 'She studied all night, yet she could not answer.', 'বিস্ময়কর উল্টো ফল — yet।'),
      ],
      translate: [
        { bn: 'তাড়াতাড়ি করো, নাহলে বাস ধরতে পারবে না।', en: 'Hurry up, or you will miss the bus.', literal: 'Hurry up, if not you will not catch the bus.', note: '"নাহলে" — or।' },
        { bn: 'সে আসেনি, ফোনও করেনি।', en: 'He did not come, nor did he call.', note: 'nor-এর পরে প্রশ্নের ক্রম।' },
        { bn: 'সে ধনী, তবুও অসুখী।', en: 'He is rich, yet he is unhappy.' },
        { bn: 'পরিশ্রম করো, নাহলে ফেল করবে।', en: 'Work hard, or you will fail.' },
      ],
      rightWrong: [
        { wrong: 'He did not come, nor he called.', right: 'He did not come, nor did he call.', why: 'nor-এর পরে did + কর্তা + V1।' },
        { wrong: 'For it was raining, we stayed in.', right: 'We stayed in, for it was raining.', why: 'for (কারণ) বাক্যের শুরুতে বসে না।' },
        { wrong: 'Hurry up, and you will miss the bus.', right: 'Hurry up, or you will miss the bus.', why: '"নাহলে" বোঝাতে or।' },
      ],
      mistakes: [
        { title: 'yet মানে শুধু "এখনও"', body: '**He is old, yet he works hard** — এখানে yet মানে "তবুও"। বাক্যের শেষে বসলে (He hasn\'t come yet) মানে "এখনও"।' },
        { title: '"নাহলে"-কে if not দিয়ে', body: '**Study, if not you will fail.** অস্বাভাবিক — লেখো **Study, or you will fail.** বা **Study; otherwise, you will fail.**' },
      ],
      realLife: 'নোটিসে: **"Submit the form by Friday, or your name will be removed. Late forms will not be accepted, nor will fees be refunded."**',
      revision: [
        'যৌগিক বাক্য — দুটো স্বাধীন বাক্য, এক জোড়ার শব্দ।',
        'সাতটা জোড়ার শব্দ (FANBOYS): for, and, nor, but, or, yet, so।',
        'or = নাহলে / অথবা; yet = তবুও।',
        'nor-এর পরে প্রশ্নের ক্রম: nor did he call।',
      ],
      items: [
        q('mcq', 1, 'compound.coordinators', { prompt: { en: 'Hurry up, ___ you will miss the bus.', bn: '"তাড়াতাড়ি করো, নাহলে বাস ধরতে পারবে না।"' }, options: ['and', 'or', 'so'], answer: 1, whyWrong: ['অর্থ উল্টে যায়।', null, 'ফল নয়, সতর্কতা।'] }, '"নাহলে" — or।'),
        q('mcq', 1, 'compound.coordinators', { prompt: { en: 'He is rich, ___ he is unhappy.', bn: '"সে ধনী, তবুও অসুখী।"' }, options: ['yet', 'so', 'or'], answer: 0, whyWrong: [null, 'ধন অসুখের কারণ নয়।', 'বিকল্প নয়।'] }, 'তবুও — yet।'),
        q('mcq', 2, 'compound.coordinators', { prompt: { bn: '"সে আসেনি, ফোনও করেনি।" — কোনটি?' }, options: ['He did not come, nor he called.', 'He did not come, nor did he call.', 'He did not come, nor did he called.'], answer: 1, whyWrong: ['nor-এর পরে did + কর্তা।', null, 'did-এর পরে V1।'] }, 'nor-এর পরে প্রশ্নের ক্রম।'),
        q('mcq', 2, 'compound.coordinators', { prompt: { bn: 'কোনটি যৌগিক বাক্য (compound)?' }, options: ['Because it rained, the match was cancelled.', 'It rained, so the match was cancelled.', 'Due to rain, the match was cancelled.'], answer: 1, whyWrong: ['because-অংশ একা দাঁড়ায় না — জটিল।', null, 'একটাই ক্রিয়া — সরল।'] }, 'দুটো স্বাধীন অংশ + so।'),
        q('mcq', 3, 'compound.coordinators', { prompt: { en: 'In spite of being rich, he is unhappy.', bn: 'যৌগিক বাক্যে রূপান্তর কোনটি?' }, options: ['Though he is rich, he is unhappy.', 'He is rich, but he is unhappy.', 'Being rich, he is unhappy.'], answer: 1, whyWrong: ['though দিয়ে জটিল বাক্য হয়।', null, 'এখনও সরল।'] }, 'দুটো স্বাধীন অংশ + but।'),
        q('mcq', 3, 'compound.coordinators', { prompt: { bn: 'কোন বাক্যে for ঠিকভাবে বসেছে?' }, options: ['For it was raining, we stayed in.', 'We stayed in, for it was raining.', 'We stayed in for, it was raining.'], answer: 1, whyWrong: ['for শুরুতে নয়।', null, 'কমা for-এর আগে।'] }, 'for — দ্বিতীয় অংশের শুরুতে, কমার পরে।'),
        q('fill', 1, 'compound.coordinators', { prompt: { en: 'Work hard, ___ you will fail.', bn: '"পরিশ্রম করো, নাহলে ফেল করবে।"' }, accept: ['or'] }, '"নাহলে" — or।'),
        q('fill', 2, 'compound.coordinators', { prompt: { en: 'I can\'t sing, nor ___ I dance.', bn: '"আমি গাইতে পারি না, নাচতেও পারি না।"' }, accept: ['can'] }, 'nor + can + I — এই নিয়ম।'),
        q('error', 2, 'compound.coordinators', { prompt: TAP, segments: ['She did not write,', 'nor she phoned', 'us.'], wrong: 1, fix: 'nor did she phone' }, 'nor-এর পরে did + কর্তা + V1।'),
        q('error', 3, 'compound.coordinators', { prompt: TAP, segments: ['Leave now,', 'and', 'you will miss the last train.'], wrong: 1, fix: 'or' }, 'সতর্কতা — or।'),
        q('correct', 2, 'compound.coordinators', { prompt: { en: 'Study well, if not you will fail.', bn: 'বাক্যটি স্বাভাবিক করে লেখো।' }, accept: ['Study well, or you will fail.', 'Study well; otherwise, you will fail.'] }, '"নাহলে" — or / otherwise।'),
        q('translate', 2, 'compound.coordinators', { prompt: { bn: 'সে ধনী, তবুও অসুখী।' }, accept: ['He is rich, yet he is unhappy.', 'She is rich, yet she is unhappy.', 'He is rich but he is unhappy.', 'She is rich but she is unhappy.', 'He is rich yet unhappy.', 'She is rich yet unhappy.', 'He is rich but unhappy.', 'She is rich but unhappy.'] }, 'তবুও — yet / but।'),
        q('translate', 3, 'compound.coordinators', { prompt: { bn: 'সে আসেনি, ফোনও করেনি।' }, accept: ['He did not come, nor did he call.', 'She did not come, nor did she call.', 'He did not come, nor did he phone.', 'She did not come, nor did she phone.', 'He neither came nor called.', 'She neither came nor called.', 'He did not come and he did not call.', 'She did not come and she did not call.', 'He did not come or call.', 'She did not come or call.'] }, 'nor + did + কর্তা + V1।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Punctuation: comma, semicolon, run-ons', bn: 'বিরামচিহ্ন: কমা, সেমিকোলন, জোড়া-লাগা বাক্য' },
      minutes: 12,
      concepts: ['compound.punctuation'],
      learn: 'দুটো স্বাধীন বাক্য জোড়ার তিনটে ঠিক উপায়: **(১) কমা + জোড়ার শব্দ** — It was late, **and** we were tired. **(২) সেমিকোলন (;)** — জোড়ার শব্দ ছাড়াই, ভাব খুব কাছাকাছি হলে: It was late; we were tired. **(৩) আলাদা বাক্য** — It was late. We were tired. আর একটা **ভুল** উপায় — শুধু কমা দিয়ে দুটো বাক্য গেঁথে দেওয়া: It was late, we were tired. ✗ এর নাম **comma splice**।',
      why: 'বাংলায় কমা দিয়ে অনেক বাক্য গেঁথে লেখা চলে, তাই বাঙালি ছাত্রছাত্রীরা ইংরেজিতেও লেখে "I went to the market, I bought vegetables, I came back" — পরীক্ষক এটাকে বড় ভুল ধরেন। however, therefore দিয়ে জুড়তে গিয়েও একই ভুল হয়: "It rained, however we went out." চিঠি আর রচনায় বিরামচিহ্ন ঠিক থাকলে লেখা পরিণত দেখায়।',
      concept: `**তিন ঠিক উপায়:**
| উপায় | উদাহরণ |
|---|---|
| , + FANBOYS | It was late, **and** we were tired. |
| ; | It was late**;** we were tired. |
| . (আলাদা বাক্য) | It was late**.** We were tired. |

**দুই ভুল উপায়:**
| ভুল | উদাহরণ |
|---|---|
| comma splice (শুধু কমা) | It was late**,** we were tired. ✗ |
| run-on (কিছুই না) | It was late we were tired. ✗ |`,
      explain: `**however, therefore, otherwise, moreover — জোড়ার শব্দ নয়!**
এরা ক্রিয়াবিশেষণ — একা দুটো বাক্য জুড়তে পারে না। তাই আগে **সেমিকোলন** বা **পূর্ণচ্ছেদ**, পরে **কমা**:
| ✗ | ✓ |
|---|---|
| It rained, however we went out. | It rained**; however,** we went out. |
| He was ill, therefore he stayed home. | He was ill**; therefore,** he stayed home. |
| | He was ill**. Therefore,** he stayed home. |

**কমা কখন লাগে না:** কর্তা একটা, ক্রিয়া দুটো হলে (যৌগিক নয়): He came **and** sat down. (কমা নয়)

**ছোট দুটো বাক্যে কমা ঐচ্ছিক:** I called **but** he didn't answer. — চলে।

**তালিকায় কমা:** I bought rice, dal, oil **and** salt. (শেষ আইটেমের আগে and)

**comma splice ঠিক করার চার উপায় — একটা উদাহরণে:**
I went to the market, I bought vegetables. ✗
1. I went to the market**, and** I bought vegetables.
2. I went to the market**;** I bought vegetables.
3. I went to the market**.** I bought vegetables.
4. I went to the market **and bought** vegetables. (কর্তা এক)

**মনে রাখার উপায়:** কমার দুই পাশে দুটো সম্পূর্ণ বাক্য থাকলে কমার পরে একটা FANBOYS চাই — নাহলে কমার জায়গায় ; বা .।

**পরীক্ষার ফাঁদ:** "The train was late, therefore we missed the meeting." → **The train was late; therefore, we missed the meeting.**`,
      rules: [
        { formula: 'clause, + FANBOYS + clause · clause; clause · clause. Clause.', note: 'দুটো স্বাধীন বাক্য জোড়ার তিন ঠিক উপায়।' },
        { formula: 'clause; however, / therefore, + clause', note: 'however / therefore-এর আগে সেমিকোলন, পরে কমা।' },
      ],
      examples: [
        ex('দেরি হয়ে গিয়েছিল, আর আমরা ক্লান্ত ছিলাম।', 'It was late, and we were tired.', 'কমা + and।'),
        ex('দেরি হয়ে গিয়েছিল; আমরা ক্লান্ত ছিলাম।', 'It was late; we were tired.', 'সেমিকোলন — জোড়ার শব্দ ছাড়া।'),
        ex('বৃষ্টি হল; তবুও আমরা বেরোলাম।', 'It rained; however, we went out.', 'however — ; আগে, কমা পরে।'),
        ex('সে অসুস্থ ছিল, তাই বাড়িতে রইল।', 'He was ill; therefore, he stayed at home.', 'therefore — একই নিয়ম।'),
        ex('সে এল আর বসল।', 'He came and sat down.', 'কর্তা এক — কমা নয়।'),
        ex('আমি চাল, ডাল, তেল আর নুন কিনলাম।', 'I bought rice, dal, oil and salt.', 'তালিকায় কমা।'),
      ],
      translate: [
        { bn: 'বৃষ্টি হল, তবুও আমরা বেরোলাম।', en: 'It rained; however, we went out.', literal: 'It rained, however we went out.', note: 'however-এর আগে ; বা .।' },
        { bn: 'আমি বাজারে গেলাম, সবজি কিনলাম।', en: 'I went to the market and bought vegetables.', literal: 'I went to the market, I bought vegetables.', note: 'শুধু কমায় দুটো বাক্য জোড়া যায় না।' },
        { bn: 'ট্রেন দেরি করল, তাই আমরা মিটিং ধরতে পারলাম না।', en: 'The train was late, so we missed the meeting.' },
        { bn: 'আমি চাল, ডাল, তেল আর নুন কিনলাম।', en: 'I bought rice, dal, oil and salt.' },
      ],
      rightWrong: [
        { wrong: 'I went to the market, I bought vegetables.', right: 'I went to the market, and I bought vegetables.', why: 'শুধু কমায় দুটো বাক্য জোড়া যায় না।' },
        { wrong: 'It rained, however we went out.', right: 'It rained; however, we went out.', why: 'however-এর আগে সেমিকোলন, পরে কমা।' },
        { wrong: 'It was late we were tired.', right: 'It was late. We were tired.', why: 'দুটো বাক্যের মাঝে কিছু নেই — ভুল।' },
      ],
      mistakes: [
        { title: 'বাংলার মতো কমায় কমায় গাঁথা', body: '**We reached the station, the train had left, we took a bus.** — তিনটে বাক্য। ঠিক: **We reached the station, but the train had left. We took a bus.**' },
        { title: 'however-কে but ভাবা', body: 'but-এর আগে কমা চলে; **however**-এর আগে কমা চলে না — ; বা . লাগে।' },
      ],
      realLife: 'অফিসের ইমেলে: **"The meeting was fixed for Monday; however, the officer is on leave. Therefore, it has been postponed to Wednesday."**',
      revision: [
        'দুটো স্বাধীন বাক্য: , + FANBOYS / ; / . — তিন উপায়।',
        'শুধু কমা — ভুল (comma splice)।',
        'however / therefore: আগে ;, পরে কমা।',
        'কর্তা এক, ক্রিয়া দুটো — কমা লাগে না।',
      ],
      items: [
        q('mcq', 1, 'compound.punctuation', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['It was late, we were tired.', 'It was late, and we were tired.', 'It was late we were tired.'], answer: 1, whyWrong: ['শুধু কমা — ভুল।', null, 'মাঝে কিছু নেই — ভুল।'] }, 'কমা + and।'),
        q('mcq', 1, 'compound.punctuation', { prompt: { bn: 'সেমিকোলন ঠিকভাবে বসেছে কোথায়?' }, options: ['It was late; we were tired.', 'It was; late we were tired.', 'It was late we; were tired.'], answer: 0, whyWrong: [null, 'বাক্যের মাঝে নয়।', 'বাক্যের মাঝে নয়।'] }, 'দুটো সম্পূর্ণ বাক্যের মাঝে ;।'),
        q('mcq', 2, 'compound.punctuation', { prompt: { bn: 'however-এর ঠিক ব্যবহার কোনটি?' }, options: ['It rained, however we went out.', 'It rained; however, we went out.', 'It rained however, we went out.'], answer: 1, whyWrong: ['however-এর আগে শুধু কমা চলে না।', null, 'however-এর আগে কিছুই নেই।'] }, '; however, — এই নিয়ম।'),
        q('mcq', 2, 'compound.punctuation', { prompt: { en: 'I went to the market, I bought vegetables.', bn: 'কোনটি ঠিক সংশোধন নয়?' }, options: ['I went to the market and bought vegetables.', 'I went to the market; I bought vegetables.', 'I went to the market, then, I bought vegetables.'], answer: 2, whyWrong: ['ঠিক — কর্তা এক।', 'ঠিক — সেমিকোলন।', null] }, 'then জোড়ার শব্দ নয় — এখনও comma splice।'),
        q('mcq', 3, 'compound.punctuation', { prompt: { bn: 'কোন বাক্যে কমা দরকার নেই?' }, options: ['He came and sat down.', 'He came, and she left.', 'It was late, so we left.'], answer: 0, whyWrong: [null, 'দুটো কর্তা — কমা চলে।', 'দুটো স্বাধীন বাক্য — কমা চলে।'] }, 'কর্তা এক, ক্রিয়া দুটো — কমা নয়।'),
        q('mcq', 3, 'compound.punctuation', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['He was ill, therefore he stayed home.', 'He was ill. Therefore, he stayed home.', 'He was ill therefore he stayed home.'], answer: 1, whyWrong: ['therefore-এর আগে শুধু কমা চলে না।', null, 'বিরামচিহ্ন নেই।'] }, 'therefore-এর আগে . বা ;।'),
        q('fill', 1, 'compound.punctuation', { prompt: { en: 'It was late, ___ we went home.', bn: 'জোড়ার শব্দ বসাও (তাই)।' }, accept: ['so'] }, 'কমার পরে জোড়ার শব্দ।'),
        q('fill', 2, 'compound.punctuation', { prompt: { en: 'The office was closed; ___, I left the letter with the guard.', bn: '"তবুও" — ক্রিয়াবিশেষণ বসাও।' }, accept: ['however', 'nevertheless', 'still'] }, '; however, — এই নিয়ম।'),
        q('error', 2, 'compound.punctuation', { prompt: TAP, segments: ['The bus was full,', 'we waited', 'for the next one.'], wrong: 0, fix: 'The bus was full, so' }, 'শুধু কমায় দুটো বাক্য নয়।'),
        q('error', 3, 'compound.punctuation', { prompt: TAP, segments: ['The train was late,', 'therefore we', 'missed the meeting.'], wrong: 0, fix: 'The train was late;' }, 'therefore-এর আগে ;।'),
        q('correct', 2, 'compound.punctuation', { prompt: { en: 'It rained, however we went out.', bn: 'বিরামচিহ্ন ঠিক করে লেখো।' }, strictPunctuation: true, accept: ['It rained; however, we went out.', 'It rained. However, we went out.'] }, '; however, — এই নিয়ম।'),
        q('translate', 2, 'compound.punctuation', { prompt: { bn: 'ট্রেন দেরি করল, তাই আমরা মিটিং ধরতে পারলাম না।' }, accept: ['The train was late, so we missed the meeting.', 'The train was late, so we could not attend the meeting.', 'The train was late, so we couldn\'t reach the meeting.', 'The train was late, so we could not make it to the meeting.', 'The train got late, so we missed the meeting.', 'The train was late; therefore, we missed the meeting.'] }, 'কমা + so।'),
        q('translate', 3, 'compound.punctuation', { prompt: { bn: 'আমি বাজারে গেলাম আর সবজি কিনলাম।' }, accept: ['I went to the market and bought vegetables.', 'I went to the market and bought some vegetables.', 'I went to the market and I bought vegetables.', 'I went to the market and I bought some vegetables.', 'I went to the bazaar and bought vegetables.'] }, 'কর্তা এক — and, কমা নয়।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Paired joiners: either … or, neither … nor, both … and, not only … but also', bn: 'জোড়ায় আসা শব্দ: either…or, neither…nor, both…and, not only…but also' },
      minutes: 14,
      concepts: ['compound.correlatives'],
      learn: 'কিছু জোড়ার শব্দ **জোড়ায় জোড়ায়** আসে: **either…or** (হয়…নয়), **neither…nor** (এটাও না, ওটাও না), **both…and** (দুটোই), **not only…but also** (শুধু…নয়, …ও)। নিয়ম দুটো। **এক — সমান্তরাল গঠন:** জোড়ার দুই শব্দের পরে **একই ধরনের** শব্দ বসবে (বিশেষ্য–বিশেষ্য, ক্রিয়া–ক্রিয়া)। **দুই — ক্রিয়া মেলানো:** either / neither-এ ক্রিয়া মেলে **কাছের কর্তার** সঙ্গে; both…and-এ সবসময় **বহুবচন**।',
      why: 'Error spotting-এ এই জোড়াগুলো খুব প্রিয় বিষয়: "Neither he nor I are", "He not only sings but also dances well", "Either you can come or call"। বাংলায় "হয় তুমি নয় আমি", "সে শুধু গায় না, নাচেও" — অনুবাদে ক্রম আর ক্রিয়ার রূপ গুলিয়ে যায়। আবার "neither…or" বা "either…nor" — জোড়া ভাঙা — খুব চেনা ভুল।',
      concept: `| জোড়া | অর্থ | উদাহরণ |
|---|---|---|
| either…or | হয়…নয় | **Either** you **or** I must go. |
| neither…nor | এটাও না, ওটাও না | **Neither** Rina **nor** Mita came. |
| both…and | দুটোই | **Both** Rina **and** Mita came. |
| not only…but also | শুধু…নয়, …ও | He **not only** sings **but also** dances. |

**জোড়া ভাঙবে না:** either–or, neither–nor। (neither…or ✗)

**সমান্তরাল:** not only **sings** but also **dances** (ক্রিয়া–ক্রিয়া)।`,
      explain: `**১. ক্রিয়া মেলানো — কাছের কর্তা:**
| বাক্য | কেন |
|---|---|
| Either the boys or the girl **has** done it. | কাছের কর্তা the girl — একবচন |
| Either the girl or the boys **have** done it. | কাছের কর্তা the boys — বহুবচন |
| Neither he nor I **am** guilty. | কাছের কর্তা I — am |
| **Both** Rina and Mita **are** present. | both — সবসময় বহুবচন |

**২. সমান্তরাল গঠন — জোড়ার দুই শব্দ ঠিক জায়গায়:**
| ✗ | ✓ |
|---|---|
| He **not only** sings **but also** he dances. | He **not only** sings **but also** dances. |
| **Either** you can come **or** call. | You can **either** come **or** call. |
| She is **both** clever **and** works hard. | She is **both** clever **and** hard-working. |

**৩. Not only শুরুতে — প্রশ্নের ক্রম:**
**Not only did he** help us, but he **also** gave us money. (আনুষ্ঠানিক; L4-এ বিস্তারিত)

**৪. neither…nor-এ আবার not নয়:** Neither he nor she **came**. (did not come ✗ — দু'বার না)

**মনে রাখার উপায়:** লেখার পরে দুই অংশ পাশাপাশি রেখে মিলিয়ে দেখো। জোড়ার প্রথম শব্দটা যেখানে বসাবে, দ্বিতীয়টার পরেও ঠিক একই ধরনের শব্দ বসাও — দুটো যেন আয়নার মতো মেলে।

**পরীক্ষার ফাঁদ:** "Neither the teacher nor the students was present." — কাছের কর্তা students: **were present**।`,
      rules: [
        { formula: 'either … or · neither … nor · both … and · not only … but also', note: 'জোড়া ভাঙবে না।' },
        { formula: 'either / neither: verb agrees with the nearer subject · both … and: plural verb', note: 'ক্রিয়া মেলানোর নিয়ম।' },
        { formula: 'same kind of word after each part (parallel)', note: 'দুই অংশের পরে একই ধরনের শব্দ।' },
      ],
      examples: [
        ex('হয় তুমি নয় আমি যাব।', 'Either you or I will go.', 'হয়…নয় — either…or।'),
        ex('রিনা বা মিতা কেউই আসেনি।', 'Neither Rina nor Mita came.', 'neither-এ not নয়।'),
        ex('রিনা আর মিতা দুজনেই উপস্থিত।', 'Both Rina and Mita are present.', 'both — বহুবচন are।'),
        ex('সে শুধু গায় না, নাচেও।', 'He not only sings but also dances.', 'ক্রিয়া–ক্রিয়া — সমান্তরাল।'),
        ex('সে বা আমি — কেউই দোষী নই।', 'Neither he nor I am guilty.', 'কাছের কর্তা I — am।'),
        ex('তুমি আসতে পারো, অথবা ফোন করতে পারো।', 'You can either come or call.', 'either ক্রিয়ার ঠিক আগে।'),
      ],
      translate: [
        { bn: 'রিনা বা মিতা কেউই আসেনি।', en: 'Neither Rina nor Mita came.', literal: 'Neither Rina nor Mita did not come.', note: 'neither-এ আবার not নয়।' },
        { bn: 'সে শুধু গায় না, নাচেও।', en: 'He not only sings but also dances.', note: 'not only আর but also-র পরে ক্রিয়া।' },
        { bn: 'রিনা আর মিতা দুজনেই উপস্থিত।', en: 'Both Rina and Mita are present.' },
        { bn: 'হয় তুমি নয় আমি যাব।', en: 'Either you or I will go.' },
      ],
      rightWrong: [
        { wrong: 'Neither he nor I are guilty.', right: 'Neither he nor I am guilty.', why: 'কাছের কর্তা I — am।' },
        { wrong: 'Neither Rina or Mita came.', right: 'Neither Rina nor Mita came.', why: 'neither-এর জোড়া nor।' },
        { wrong: 'He not only sings but also he dances.', right: 'He not only sings but also dances.', why: 'দুই অংশে একই গঠন — ক্রিয়া।' },
      ],
      mistakes: [
        { title: 'neither-এর সঙ্গে আবার not', body: '**Neither of them did not come.** — দু\'বার না। ঠিক: **Neither of them came।**' },
        { title: 'জোড়ার শব্দ ভুল জায়গায়', body: '**Either you can pay now or later.** — either-এর পরে you, or-এর পরে later — মেলেনি। ঠিক: **You can pay either now or later।**' },
      ],
      realLife: 'নির্দেশিকায়: **"Candidates must bring either a voter card or a PAN card. Neither mobile phones nor calculators are allowed. Both the admit card and the ID must be shown."**',
      revision: [
        'চারটে জোড়া: either–or, neither–nor, both–and, not only–but also।',
        'either / neither — কাছের কর্তার সঙ্গে ক্রিয়া।',
        'both…and — সবসময় বহুবচন।',
        'দুই অংশের পরে একই ধরনের শব্দ।',
      ],
      items: [
        q('mcq', 1, 'compound.correlatives', { prompt: { en: 'Neither Rina ___ Mita came.', bn: 'ঠিক শব্দ বাছো।' }, options: ['or', 'nor', 'and'], answer: 1, whyWrong: ['neither-এর জোড়া nor।', null, 'neither-এর জোড়া nor।'] }, 'neither…nor — এই জোড়া।'),
        q('mcq', 1, 'compound.correlatives', { prompt: { en: 'Both Rina and Mita ___ present.', bn: 'ঠিক শব্দ বাছো।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['both — বহুবচন।', null, 'both — বহুবচন, আর এখনকার কথা।'] }, 'both…and — বহুবচন।'),
        q('mcq', 2, 'compound.correlatives', { prompt: { en: 'Neither he nor I ___ guilty.', bn: 'ঠিক শব্দ বাছো।' }, options: ['are', 'is', 'am'], answer: 2, whyWrong: ['কাছের কর্তা I।', 'কাছের কর্তা I।', null] }, 'কাছের কর্তা I — am।'),
        q('mcq', 2, 'compound.correlatives', { prompt: { bn: '"সে শুধু গায় না, নাচেও।" — কোনটি?' }, options: ['He not only sings but also he dances.', 'He not only sings but also dances.', 'Not only he sings but also dances.'], answer: 1, whyWrong: ['দ্বিতীয় অংশে he বাড়তি।', null, 'not only শুরুতে হলে প্রশ্নের ক্রম লাগে।'] }, 'ক্রিয়া–ক্রিয়া — সমান্তরাল।'),
        q('mcq', 3, 'compound.correlatives', { prompt: { en: 'Either the boys or the girl ___ broken the window.', bn: 'ঠিক শব্দ বাছো।' }, options: ['have', 'has', 'are'], answer: 1, whyWrong: ['কাছের কর্তা the girl — একবচন।', null, 'broken-এর আগে has / have।'] }, 'কাছের কর্তা একবচন — has।'),
        q('mcq', 3, 'compound.correlatives', { prompt: { bn: 'কোন বাক্যে জোড়া ঠিক জায়গায়?' }, options: ['Either you can pay now or later.', 'You can pay either now or later.', 'You either can pay now or later.'], answer: 1, whyWrong: ['either-এর পরে you, or-এর পরে later — মেলেনি।', null, 'either-এর পরে can, or-এর পরে later — মেলেনি।'] }, 'either now or later — দুই সময়।'),
        q('fill', 1, 'compound.correlatives', { prompt: { en: '___ you or I will go.', bn: '"হয় তুমি নয় আমি যাব।"' }, accept: ['Either'] }, 'হয়…নয় — either…or।'),
        q('fill', 2, 'compound.correlatives', { prompt: { en: 'He is not only clever ___ also honest.', bn: '"সে শুধু বুদ্ধিমান নয়, সৎও।"' }, accept: ['but'] }, 'not only…but also — এই নিয়ম।'),
        q('error', 2, 'compound.correlatives', { prompt: TAP, segments: ['Neither the teacher', 'nor the students', 'was present.'], wrong: 2, fix: 'were present.' }, 'কাছের কর্তা students — were।'),
        q('error', 3, 'compound.correlatives', { prompt: TAP, segments: ['Neither of them', 'did not', 'come to the meeting.'], wrong: 1, fix: 'came' }, 'neither-এ আবার not নয়।'),
        q('correct', 2, 'compound.correlatives', { prompt: { en: 'Neither Rina or Mita came.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Neither Rina nor Mita came.'] }, 'neither…nor — এই নিয়ম।'),
        q('build', 3, 'compound.correlatives', { prompt: { bn: 'both…and দিয়ে জোড়ো: "Rina is clever. Mita is clever."' }, words: ['both', 'Rina', 'and', 'Mita', 'are', 'clever'], accept: ['Both Rina and Mita are clever.'] }, 'both…and — বহুবচন are।'),
        q('translate', 3, 'compound.correlatives', { prompt: { bn: 'রিনা বা মিতা কেউই আসেনি।' }, accept: ['Neither Rina nor Mita came.', 'Neither Rina nor Mita has come.', 'Neither Rina nor Mita turned up.', 'Neither Mita nor Rina came.'] }, 'neither…nor — not ছাড়া।'),
      ],
    }),
  ],
};
