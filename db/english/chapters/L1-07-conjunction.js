'use strict';

/**
 * L1-07 Conjunction. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: coordinating (and, but, or, so, yet), subordinating (because, although, when, if, unless, while),
 * correlative pairs (either…or, neither…nor, both…and, not only…but also), conjunction vs preposition (because /
 * because of, although / despite, while / during), fixed pairs and errors (no sooner…than, hardly…when, lest…should,
 * although…but). Clauses in depth → L5; conditionals → L4.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-07-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-07',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'দুটো বাক্য বা শব্দ জোড়ার শব্দ — and, but, or, so; because, although, unless; either…or, not only…but also; because আর because of-এর তফাত; আর no sooner…than, lest…should-এর মতো নির্দিষ্ট জোড়া, যেগুলো পরীক্ষায় বারবার আসে।',
    en: 'Coordinating, subordinating and correlative conjunctions, conjunction vs preposition, fixed pairs and common errors.',
  },
  prerequisites: ['L1-06'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'And, but, or, so, yet', bn: 'সংযোজক: and, but, or, so, yet' },
      minutes: 12,
      concepts: ['conj.coordinating'],
      learn: 'সংযোজক অব্যয় (conjunction) দুটো শব্দ, শব্দগুচ্ছ বা বাক্যকে জোড়ে। প্রথম দল — সমান গুরুত্বের দুটো অংশ জোড়ে: **and** (এবং), **but** (কিন্তু), **or** (অথবা), **so** (তাই), **yet** (তবুও), **nor** (আর-ও না), **for** (কারণ — সাহিত্যিক)। মনে রাখার শব্দ: **FANBOYS**।',
      why: 'ছোট ছোট বাক্য একটার পর একটা লিখলে লেখা শিশুসুলভ লাগে: "I was tired. I went to bed." — জুড়লে: "I was tired, **so** I went to bed." রচনা, চিঠি আর অনুচ্ছেদে নম্বর বাড়াতে সংযোজক লাগে। আর and / but / so-র ভুল বাছাই মানে উল্টে দেয়।',
      concept: `বাংলায়: "আমি ক্লান্ত ছিলাম, **তাই** শুয়ে পড়লাম।" "সে গরিব, **কিন্তু** সৎ।" "চা **না** কফি?"

ইংরেজিতে একই কাজ: **so**, **but**, **or**।

প্রতিটা শব্দের নিজস্ব সম্পর্ক:
- **and** — যোগ (আরও একটা কথা)
- **but / yet** — বিরোধ (উল্টো কথা)
- **or** — বিকল্প (একটা বা অন্যটা)
- **so** — ফল (তাই)`,
      explain: `**FANBOYS:**

| শব্দ | সম্পর্ক | উদাহরণ |
|---|---|---|
| **F**or | কারণ (সাহিত্যিক) | He was happy, **for** he had passed. |
| **A**nd | যোগ | She sings **and** dances. |
| **N**or | না-এর পর আরেকটা না | He didn't call, **nor** did he write. |
| **B**ut | বিরোধ | He is poor **but** honest. |
| **O**r | বিকল্প | Tea **or** coffee? |
| **Y**et | তবুও (বিরোধ, জোরালো) | It was raining, **yet** we went out. |
| **S**o | ফল | I was tired, **so** I slept early. |

**কমা:** দুটো সম্পূর্ণ বাক্য জুড়লে সংযোজকের **আগে** কমা: I was tired**,** so I slept. দুটো শব্দ জুড়লে কমা নেই: bread and butter।

**so বনাম because:** so-র পরে **ফল**, because-এর পরে **কারণ**:
- It rained, **so** the match was cancelled. (ফল)
- The match was cancelled **because** it rained. (কারণ)

**nor-এর পরে উল্টো ক্রম:** nor **did he** write (✗ nor he wrote)।

**না-বাচকে or:** I don't like tea **or** coffee. (✗ and coffee — দুটোই না বোঝাতে or)

**কৌশল:** দুটো অংশের সম্পর্কটা আগে বাংলায় বলো — "আর", "কিন্তু", "নাকি", "তাই"? সেই অনুযায়ী and, but, or, so বসাও।

**অনুবাদের সময়:** বাংলার "তবুও / তা সত্ত্বেও" — yet বা but; "তাই / সেজন্য" — so; "নয়তো / না হলে" — or (Hurry, or you will miss the bus)। এই শেষ ব্যবহারটা পরীক্ষায় প্রায়ই আসে — আদেশের পরে or মানে "না হলে"।`,
      rules: [
        { formula: 'and = add · but / yet = contrast · or = choice · so = result', note: 'and যোগ, but বিরোধ, or বিকল্প, so ফল বোঝায়।' },
        { formula: 'clause, + and / but / so + clause', note: 'দুটো পূর্ণ বাক্য জুড়লে সংযোজকের আগে কমা।' },
      ],
      examples: [
        ex('সে গান গায় আর নাচে।', 'She sings and dances.', 'যোগ — and।'),
        ex('সে গরিব কিন্তু সৎ।', 'He is poor but honest.', 'বিরোধ — but।'),
        ex('চা খাবে না কফি?', 'Will you have tea or coffee?', 'বিকল্প — or।'),
        ex('আমি ক্লান্ত ছিলাম, তাই তাড়াতাড়ি ঘুমোলাম।', 'I was tired, so I slept early.', 'ফল — so।'),
        ex('বৃষ্টি হচ্ছিল, তবুও আমরা বেরোলাম।', 'It was raining, yet we went out.', 'তবুও — yet।'),
        ex('তাড়াতাড়ি করো, নয়তো বাস মিস করবে।', 'Hurry up, or you will miss the bus.', 'নয়তো — or।'),
      ],
      translate: [
        { bn: 'আমি চা বা কফি কোনোটাই পছন্দ করি না।', en: 'I do not like tea or coffee.', note: 'না-বাচকে or।' },
        { bn: 'সে খুব পড়েছিল, তাই পাশ করল।', en: 'He studied hard, so he passed.', note: 'ফল — so।' },
        { bn: 'সে ধনী কিন্তু অসুখী।', en: 'She is rich but unhappy.' },
        { bn: 'আমার ভাই আর বোন কলকাতায় থাকে।', en: 'My brother and sister live in Kolkata.' },
      ],
      rightWrong: [
        { wrong: 'He was ill, but he took rest.', right: 'He was ill, so he took rest.', why: 'বিশ্রাম নেওয়া অসুখের ফল — so।' },
        { wrong: 'I don\'t eat meat and fish.', right: 'I don\'t eat meat or fish.', why: 'না-বাচকে দুটোই না বোঝাতে or।' },
        { wrong: 'He did not come, nor he called.', right: 'He did not come, nor did he call.', why: 'nor-এর পরে সহায়ক ক্রিয়া আগে।' },
      ],
      mistakes: [
        { title: 'so আর but গুলিয়ে ফেলা', body: 'ফল বোঝাতে **so**, বিরোধ বোঝাতে **but**। "It was hot, **but** I switched on the fan" — অস্বাভাবিক; গরম ছিল **বলে** ফ্যান চালালাম — **so**।' },
        { title: 'না-বাচকে and', body: '"আমি মাছ আর মাংস খাই না" — **I don\'t eat fish and meat** শুনতে দুটো একসঙ্গে না খাওয়া বোঝায়। দুটোই না: **I don\'t eat fish or meat.**' },
      ],
      realLife: 'ছুটির আবেদনে: **"I have high fever, so I cannot attend office today."** ইন্টারভিউয়ে: **"I am a fresher, but I learn quickly."** দোকানে: **"Cash or card?"**',
      revision: [
        'FANBOYS: for, and, nor, but, or, yet, so — এই জোড়াটা মুখস্থ রাখো।',
        'and যোগ, but / yet বিরোধ, or বিকল্প, so ফল।',
        'দুটো পূর্ণ বাক্য জুড়লে সংযোজকের আগে কমা।',
        'না-বাচকে দুটোই না বোঝাতে or; আদেশের পরে or মানে "নয়তো"।',
      ],
      items: [
        q('mcq', 1, 'conj.coordinating', { prompt: { en: 'He is poor ___ honest.', bn: '"সে গরিব কিন্তু সৎ।"' }, options: ['and', 'but', 'so'], answer: 1, whyWrong: ['গরিব আর সৎ — বিরোধের ভাব, and দুর্বল।', null, 'so মানে তাই।'] }, 'গরিব হওয়া আর সৎ থাকা, দুটো কথার মধ্যে উল্টো ভাব দেখানো হচ্ছে, তাই **but**। যেমন: The room is small but clean.'),
        q('mcq', 1, 'conj.coordinating', { prompt: { en: 'Do you want rice ___ roti?', bn: '"ভাত খাবে না রুটি?"' }, options: ['or', 'and', 'but'], answer: 0, whyWrong: [null, 'বিকল্প — or।', 'but বিরোধ বোঝায়।'] }, 'ভাত আর রুটির মধ্যে একটা বেছে নিতে বলা হচ্ছে, তাই **or**। যেমন: Is it Monday or Tuesday?'),
        q('mcq', 2, 'conj.coordinating', { prompt: { en: 'It was raining, ___ we stayed at home.', bn: '"বৃষ্টি হচ্ছিল, তাই বাড়িতে ছিলাম।"' }, options: ['but', 'so', 'or'], answer: 1, whyWrong: ['বাড়িতে থাকা বৃষ্টির ফল — but নয়।', null, 'or মানে অথবা।'] }, 'বৃষ্টি হলো কারণ, বাড়িতে থাকা তার ফল; ফলের আগে **so**। যেমন: I was hungry, so I ate.'),
        q('mcq', 2, 'conj.coordinating', { prompt: { en: 'Study hard, ___ you will fail.', bn: '"মন দিয়ে পড়ো, নয়তো ফেল করবে।"' }, options: ['and', 'or', 'so'], answer: 1, whyWrong: ['and দিলে মানে উল্টে যায়।', null, 'so মানে তাই।'] }, 'আগে আদেশ, পরে না মানলে কী হবে; এই \'নয়তো\' অর্থে **or**। যেমন: Run, or you will be late.'),
        q('mcq', 3, 'conj.coordinating', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She didn\'t write, nor she phoned.', 'She didn\'t write, nor did she phone.', 'She didn\'t write, nor did she phoned.'], answer: 1, whyWrong: ['nor-এর পরে did আগে।', null, 'did-এর পরে মূল রূপ phone।'] }, '**nor** দিয়ে দ্বিতীয় \'না\' শুরু হলে প্রশ্নের মতো ক্রম হয়: did she, তারপর মূল রূপ phone। যেমন: He didn\'t eat, nor did he sleep.'),
        q('mcq', 3, 'conj.coordinating', { prompt: { bn: '"আমি মাছ বা মাংস কিছুই খাই না" — কোনটি ঠিক?' }, options: ['I don\'t eat fish or meat.', 'I don\'t eat fish but meat.', 'I don\'t eat fish so meat.'], answer: 0, whyWrong: [null, 'but দিলে মানে বদলে যায়।', 'so এখানে বসে না।'] }, 'don\'t আগেই \'না\' বলেছে; মাছ আর মাংস দুটোকেই বাদ দিতে **or** বসে। যেমন: She doesn\'t drink tea or coffee.'),
        q('fill', 1, 'conj.coordinating', { prompt: { en: 'My father ___ mother are teachers.', bn: '"আমার বাবা আর মা শিক্ষক।"' }, accept: ['and'] }, 'বাবা আর মা দুজনকে জোড়া হচ্ছে, তাই **and**; দুজন বলে ক্রিয়া are। যেমন: Raju and Mina are friends.'),
        q('fill', 2, 'conj.coordinating', { prompt: { en: 'The bag was heavy, ___ she carried it alone.', bn: '"ব্যাগটা ভারী ছিল, তবুও সে একাই বইল।"' }, accept: ['yet', 'but', 'still'], options: ['yet', 'so'] }, 'ভারী ব্যাগ হলে একা বওয়ার কথা নয়, তবু বইল; এই উল্টো ফল বোঝাতে **yet** বা but। যেমন: He is old, yet he works.'),
        q('error', 2, 'conj.coordinating', { prompt: TAP, segments: ['The shop was closed,', 'but we went', 'back home.'], wrong: 1, fix: 'so we went' }, 'দোকান বন্ধ ছিল বলেই বাড়ি ফেরা, অর্থাৎ ফল, তাই but নয়, **so**। যেমন: It was dark, so we lit a lamp.'),
        q('error', 3, 'conj.coordinating', { prompt: TAP, segments: ['He never smokes', 'and drinks,', 'which is good.'], wrong: 1, fix: 'or drinks,' }, '**never** না-বাচক, আর দুটো কাজের কোনোটাই করে না বোঝাতে সাধারণত **or**। যেমন: She never lies or cheats.'),
        q('correct', 2, 'conj.coordinating', { prompt: { en: 'He was ill, but he took rest.', bn: 'ফল বোঝাতে বাক্যটি ঠিক করে লেখো।' }, accept: ['He was ill, so he took rest.', 'He was ill, so he took a rest.'] }, 'অসুস্থ হওয়ার ফলেই বিশ্রাম, এখানে উল্টো কিছু নেই; তাই but বদলে **so**। যেমন: She was tired, so she slept.'),
        q('translate', 2, 'conj.coordinating', { prompt: { bn: 'সে খুব পড়েছিল, তাই পাশ করল।' }, accept: ['He studied hard, so he passed.', 'She studied hard, so she passed.', 'He studied a lot, so he passed.', 'She studied a lot, so she passed.'] }, 'খুব পড়া হলো কারণ, পাশ করা তার ফল; \'তাই\' বোঝাতে **so**। যেমন: He was late, so he ran.'),
        q('translate', 3, 'conj.coordinating', { prompt: { bn: 'তাড়াতাড়ি করো, নয়তো বাস মিস করবে।' }, accept: ['Hurry up, or you will miss the bus.', 'Hurry, or you will miss the bus.', 'Hurry up, otherwise you will miss the bus.'] }, '\'নয়তো\' বোঝাতে আদেশের পরে **or** (বা otherwise), তারপর you will। যেমন: Wear a sweater, or you will catch a cold.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Because, although, when, if, unless', bn: 'অধীন বাক্যাংশের সংযোজক: because, although, unless' },
      minutes: 14,
      concepts: ['conj.subordinating'],
      learn: 'দ্বিতীয় দল একটা **প্রধান বাক্যের** সঙ্গে একটা **নির্ভরশীল অংশ** জোড়ে — কারণ, শর্ত, সময় বা বিরোধ বোঝাতে: **because** (কারণ), **although / though** (যদিও), **when** (যখন), **while** (যখন … চলছিল), **if** (যদি), **unless** (যদি না), **since / as** (যেহেতু), **until** (যতক্ষণ না)।',
      why: '"**Although** he is rich, **but** he is unhappy" — বাংলার "যদিও … কিন্তু" থেকে আসা এই ভুল পরীক্ষায় সবচেয়ে বেশি আসে। "**Unless** you don\'t work hard" — আরেকটা প্রিয় ফাঁদ। এই অংশটা ঠিক থাকলে error spotting-এ নিশ্চিত নম্বর।',
      concept: `বাংলায় "**যদিও** সে ধনী, **তবু / কিন্তু** অসুখী" — দুটো শব্দই বসে।
ইংরেজিতে একটাই: "**Although** he is rich, he is unhappy." অথবা "He is rich, **but** he is unhappy."

একইভাবে "**যেহেতু** … **সেহেতু**" — ইংরেজিতে শুধু **Since / As** …, তারপর সরাসরি প্রধান বাক্য।

সূত্র: **ইংরেজিতে এক জোড়ায় একটাই সংযোজক।**`,
      explain: `**প্রধান সংযোজক:**

| শব্দ | মানে | উদাহরণ |
|---|---|---|
| **because** | কারণ | I stayed home **because** I was ill. |
| **since / as** | যেহেতু | **Since** it was late, we took a taxi. |
| **although / though** | যদিও | **Although** he is rich, he is unhappy. |
| **when** | যখন | Call me **when** you reach. |
| **while** | যখন (চলাকালীন) | **While** I was reading, the light went off. |
| **if** | যদি | **If** it rains, we will stay in. |
| **unless** | যদি না | **Unless** you work hard, you will fail. |
| **until / till** | যতক্ষণ না | Wait here **until** I come. |
| **so that** | যাতে | Speak loudly **so that** all can hear. |

**অংশটা সামনে থাকলে কমা:** **Because** I was ill, I stayed home. — পিছনে থাকলে সাধারণত কমা নেই: I stayed home because I was ill.

**ভয়ংকর তিনটে ভুল:**
1. **although … but** ✗ → একটা রাখো: Although he tried, he failed. / He tried, but he failed.
2. **unless … not** ✗ — unless নিজেই "যদি না": Unless you **hurry**, you'll be late. (✗ unless you don't hurry)
3. **until … not** ✗ — Wait until I **come**. (✗ until I don't come)

**because একা বাক্য নয়:** ✗ "Because I was ill." — প্রধান বাক্য লাগবে।

**if / when-এর পরে ভবিষ্যতে will নয়:** **If** it **rains** tomorrow … (✗ if it will rain) — L4-এ বিস্তারিত।

**কৌশল:** বাংলায় দুটো সংযোজক দেখলে ("যদিও … তবু", "যেহেতু … তাই") ইংরেজিতে একটা বাদ দাও। আর unless, until-এর পরে not আছে কি না খোঁজো।

**অনুবাদের সময়:** "না পড়লে ফেল করবে" — "না" থাকলেও unless-এর পরে positive: Unless you study, you will fail; অথবা If you don't study, you will fail। দুটোই ঠিক — কিন্তু unless আর don't একসঙ্গে কখনো নয়।`,
      rules: [
        { formula: 'Although / Because / If + clause, main clause', note: 'নির্ভরশীল অংশ আগে থাকলে কমা দিয়ে প্রধান বাক্য।' },
        { formula: 'although (✗ but) · unless (✗ not) · until (✗ not)', note: 'although-এর সঙ্গে but নয়; unless আর until-এর পরে not নয়।' },
      ],
      examples: [
        ex('অসুস্থ ছিলাম বলে বাড়িতে ছিলাম।', 'I stayed at home because I was ill.', 'কারণ — because।'),
        ex('যদিও সে ধনী, সে অসুখী।', 'Although he is rich, he is unhappy.', 'although — but ছাড়া।'),
        ex('পৌঁছে আমাকে ফোন কোরো।', 'Call me when you reach.', 'যখন — when।'),
        ex('মন দিয়ে না পড়লে ফেল করবে।', 'Unless you study hard, you will fail.', 'unless — not ছাড়া।'),
        ex('আমি পড়ছিলাম, তখন আলো চলে গেল।', 'While I was reading, the light went off.', 'চলাকালীন — while।'),
        ex('জোরে বলো যাতে সবাই শুনতে পায়।', 'Speak loudly so that everyone can hear.', 'যাতে — so that।'),
      ],
      translate: [
        { bn: 'যেহেতু দেরি হয়ে গিয়েছিল, আমরা ট্যাক্সি নিলাম।', en: 'Since it was late, we took a taxi.', note: 'যেহেতু — since, তাই বাদ।' },
        { bn: 'আমি না আসা পর্যন্ত এখানে থাকো।', en: 'Stay here until I come.', note: 'until — not ছাড়া।' },
        { bn: 'বৃষ্টি হলে আমরা খেলব না।', en: 'If it rains, we will not play.' },
        { bn: 'যদিও সে চেষ্টা করেছিল, সে হেরে গেল।', en: 'Although he tried, he lost.' },
      ],
      rightWrong: [
        { wrong: 'Although he is rich, but he is not happy.', right: 'Although he is rich, he is not happy.', why: 'although-এর সঙ্গে but বসে না।' },
        { wrong: 'Unless you don\'t hurry, you will miss the train.', right: 'Unless you hurry, you will miss the train.', why: 'unless নিজেই "যদি না" — not বাদ।' },
        { wrong: 'Wait here until I do not return.', right: 'Wait here until I return.', why: 'until-এর পরে not বসে না।' },
      ],
      mistakes: [
        { title: 'যদিও … কিন্তু — দুটোই বসানো', body: 'বাংলার অভ্যাসে **Although … but** লেখা হয়। ইংরেজিতে একটাই: **Although** দিয়ে শুরু করলে but বাদ; but রাখলে although বাদ।' },
        { title: 'unless-এর সঙ্গে not', body: '**unless** = if not। তাই **unless you don\'t** মানে দাঁড়ায় দ্বিগুণ না। লেখো: **unless you work** বা **if you don\'t work**।' },
      ],
      realLife: 'নোটিসে: **"Unless the fee is paid, the admit card will not be issued."** মেসেজে: **"Call me when you reach the station."** আবেদনে: **"I could not attend because I was ill."**',
      revision: [
        'because = কারণ; although = যদিও; if = যদি; unless = যদি না; until = যতক্ষণ না।',
        'although-এর সঙ্গে but নয়; since / as-এর সঙ্গে so নয়।',
        'unless আর until-এর পরে not নয়।',
        'নির্ভরশীল অংশ আগে থাকলে কমা।',
      ],
      items: [
        q('mcq', 1, 'conj.subordinating', { prompt: { en: 'I was late ___ the bus broke down.', bn: '"বাস খারাপ হয়েছিল বলে দেরি হল।"' }, options: ['because', 'although', 'unless'], answer: 0, whyWrong: [null, 'although মানে যদিও।', 'unless মানে যদি না।'] }, 'দেরি কেন হলো তার কারণ হলো বাস খারাপ হওয়া, তাই **because**। যেমন: I am happy because you came.'),
        q('mcq', 1, 'conj.subordinating', { prompt: { en: '___ it rains, the match will be cancelled.', bn: '"বৃষ্টি হলে ম্যাচ বাতিল হবে।"' }, options: ['If', 'Although', 'Until'], answer: 0, whyWrong: [null, 'Although মানে যদিও।', 'Until মানে যতক্ষণ না।'] }, 'ম্যাচ বাতিল হবে কেবল বৃষ্টি হলে, এটা শর্ত, তাই **If**। যেমন: If you call, I will come.'),
        q('mcq', 2, 'conj.subordinating', { prompt: { en: '___ she was tired, she kept working.', bn: '"যদিও সে ক্লান্ত ছিল, কাজ চালিয়ে গেল।"' }, options: ['Because', 'Although', 'If'], answer: 1, whyWrong: ['Because মানে কারণ — মানে উল্টে যায়।', null, 'If মানে যদি।'] }, 'ক্লান্ত থাকলে থামার কথা, তবু কাজ চালাল; এই উল্টো ভাবে **Although** (যদিও)। যেমন: Although it was late, he studied.'),
        q('mcq', 2, 'conj.subordinating', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Although he worked hard, but he failed.', 'Although he worked hard, he failed.', 'Although he worked hard, so he failed.'], answer: 1, whyWrong: ['although-এর সঙ্গে but নয়।', null, 'although-এর সঙ্গে so নয়।'] }, '**Although** নিজেই \'যদিও... তবু\' ভাবটা দেয়, তাই পরের অংশে but বা so বসে না। যেমন: Although she is small, she is strong.'),
        q('mcq', 3, 'conj.subordinating', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Unless you don\'t apply, you won\'t get the job.', 'Unless you apply, you won\'t get the job.', 'Unless you will apply, you won\'t get the job.'], answer: 1, whyWrong: ['unless-এর সঙ্গে not নয়।', null, 'শর্তের অংশে will নয়।'] }, '**unless** মানে \'যদি না\', তাই সঙ্গে not লাগে না; ভবিষ্যতের শর্তেও বর্তমান রূপ apply। যেমন: Unless you hurry, you will be late.'),
        q('mcq', 3, 'conj.subordinating', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Wait here until I come back.', 'Wait here until I don\'t come back.', 'Wait here unless I come back.'], answer: 0, whyWrong: [null, 'until-এর পরে not নয়।', 'unless মানে যদি না — মানে বদলায়।'] }, 'আমি ফেরা পর্যন্ত থাকতে বলা হচ্ছে; **until** মানে \'যতক্ষণ না\', তাই don\'t দিতে হয় না। যেমন: Read until the bell rings.'),
        q('fill', 1, 'conj.subordinating', { prompt: { en: 'Call me ___ you reach home.', bn: '"বাড়ি পৌঁছে আমাকে ফোন কোরো।"' }, accept: ['when', 'after', 'once', 'as soon as'] }, 'ফোন করার সময়টা হলো বাড়ি পৌঁছলে, তাই **when**; পরে ভবিষ্যতের কথায়ও reach, will নয়। যেমন: Text me when you get there.'),
        q('fill', 2, 'conj.subordinating', { prompt: { en: 'Speak slowly ___ that everyone can understand.', bn: '"আস্তে বলো যাতে সবাই বুঝতে পারে।"' }, accept: ['so'] }, 'আস্তে বলার উদ্দেশ্য সবাই যেন বোঝে; \'যাতে\' অর্থে **so that**। যেমন: Write clearly so that I can read it.'),
        q('error', 2, 'conj.subordinating', { prompt: TAP, segments: ['Though the road was bad,', 'but the driver', 'reached on time.'], wrong: 1, fix: 'the driver' }, '**Though** আগেই উল্টো ভাবটা দিয়েছে, তাই পরের অংশে আর but বসে না। যেমন: Though he is poor, he helps others.'),
        q('error', 3, 'conj.subordinating', { prompt: TAP, segments: ['Unless you do not', 'show your ticket,', 'you cannot enter.'], wrong: 0, fix: 'Unless you' }, '**Unless**-এর মধ্যেই \'যদি না\' আছে, তাই do not দিলে দু-বার \'না\' হয়ে যায়। যেমন: Unless you pay, you cannot go in.'),
        q('correct', 2, 'conj.subordinating', { prompt: { en: 'Although he is rich, but he is not happy.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Although he is rich, he is not happy.', 'He is rich, but he is not happy.', 'Though he is rich, he is not happy.'] }, 'বাংলায় \'যদিও... কিন্তু\' চলে, ইংরেজিতে **although** আর but-এর যেকোনো একটাই বসে। যেমন: Although I tried, I lost.'),
        q('translate', 2, 'conj.subordinating', { prompt: { bn: 'যেহেতু দেরি হয়ে গিয়েছিল, আমরা ট্যাক্সি নিলাম।' }, accept: ['Since it was late, we took a taxi.', 'As it was late, we took a taxi.', 'We took a taxi because it was late.', 'We took a taxi as it was late.'] }, 'দেরি হওয়াটা কারণ, তাই **since**, as বা because; একবার কারণ-শব্দ দিলে আর so বসাবে না। যেমন: As it was hot, we stayed inside.'),
        q('translate', 3, 'conj.subordinating', { prompt: { bn: 'মন দিয়ে না পড়লে ফেল করবে।' }, accept: ['Unless you study hard, you will fail.', 'If you do not study hard, you will fail.', 'Unless you study attentively, you will fail.'] }, '\'না পড়লে\' বোঝাতে **unless** + you study, অথবা **if** + you do not study। যেমন: Unless you run, you will miss the train.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Either…or, neither…nor, not only…but also', bn: 'জোড়া সংযোজক: either…or, neither…nor, not only…but also' },
      minutes: 12,
      concepts: ['conj.correlative'],
      learn: 'কিছু সংযোজক জোড়ায় আসে — সবসময় একসঙ্গে: **either … or** (হয় … নয়), **neither … nor** (এটাও না … ওটাও না), **both … and** (দুটোই), **not only … but also** (শুধু … নয়, … ও), **whether … or** (… হোক বা … হোক)। এই পাঠে জোড়াগুলো, ক্রিয়ার মিল আর সমান্তরাল গঠন।',
      why: '"**Neither** he **or** his friend came" — ভুল জোড়া। "Either you **or** I **are** wrong" — ভুল ক্রিয়া। "She **not only** sings **but also** dancing" — ভুল সমান্তরাল। error spotting আর বাক্য-সংযোগ (joining sentences) দুটোতেই এই জোড়াগুলো নিয়মিত আসে।',
      concept: `বাংলায় "**হয়** তুমি **নয়** আমি", "রাম **ও না**, শ্যাম **ও না**", "সে **শুধু** গায় **না**, নাচে**ও**"।

ইংরেজিতে প্রতিটা জোড়া স্থির — একটার সঙ্গী অন্যটা হবে না:
either ↔ **or**, neither ↔ **nor**, both ↔ **and**, not only ↔ **but also**।

আর দুই পাশে **একই রকম** শব্দ: either **tea** or **coffee** (বিশেষ্য-বিশেষ্য), not only **sings** but also **dances** (ক্রিয়া-ক্রিয়া)।`,
      explain: `**জোড়াগুলো:**

| জোড়া | মানে | উদাহরণ |
|---|---|---|
| **either … or** | হয় … নয় | You can **either** stay **or** leave. |
| **neither … nor** | এটাও না, ওটাও না | **Neither** Ram **nor** Shyam came. |
| **both … and** | দুটোই | **Both** Rina **and** Mina passed. |
| **not only … but also** | শুধু … নয়, … ও | He is **not only** clever **but also** hardworking. |
| **whether … or** | … হোক বা … হোক | I don't know **whether** he will come **or** not. |

**ক্রিয়ার মিল — কাছের কর্তার সঙ্গে** (either…or, neither…nor, not only…but also):
- Either you or **he is** wrong.
- Neither the teacher nor **the students were** present.
- Not only the students but also **the teacher was** present.

**both … and → সবসময় বহুবচন:** Both Ram and Shyam **are** here.

**neither … nor নিজেই না-বাচক** — not লাগে না: ✓ He **neither** smokes **nor** drinks. (✗ He doesn't neither …)

**সমান্তরাল (parallel):** জোড়ার দুই পাশে একই ধরনের শব্দ:
- ✓ She **not only sings but also dances**.
- ✗ She not only sings but also dancing.
- ✓ He is **either at home or at school**.

**কৌশল:** জোড়ার প্রথম শব্দ দেখলেই দ্বিতীয়টা খোঁজো — ঠিক সঙ্গী আছে তো? তারপর ক্রিয়ার ঠিক আগের কর্তাটা দেখে ক্রিয়া মেলাও।

**অনুবাদের সময়:** "হয় … নয়তো" — either … or; "… ও না, … ও না" — neither … nor; "শুধু তাই নয়, … ও" — not only … but also। বাংলার "ও" শব্দটা দুবার এলে প্রায়ই neither…nor বা both…and লাগে। না-বাচক হলে neither…nor, আর হ্যাঁ-বাচক হলে both…and — এভাবে ভাবলে বাছাই সহজ হয়।`,
      rules: [
        { formula: 'either…or · neither…nor · both…and · not only…but also', note: 'প্রতিটা জোড়ার সঙ্গী নির্দিষ্ট।' },
        { formula: 'verb agrees with the nearer subject (either / neither / not only)', note: 'ক্রিয়া কাছের কর্তার সঙ্গে মেলে; both…and-এ সবসময় বহুবচন।' },
      ],
      examples: [
        ex('হয় তুমি থাকতে পারো, নয়তো চলে যেতে পারো।', 'You can either stay or leave.', 'either … or — এই জোড়াটা মুখস্থ রাখো।'),
        ex('রাম বা শ্যাম কেউই আসেনি।', 'Neither Ram nor Shyam came.', 'neither … nor — এই জোড়াটা মুখস্থ রাখো।'),
        ex('রিনা আর মিনা দুজনেই পাশ করেছে।', 'Both Rina and Mina have passed.', 'both … and — বহুবচন।'),
        ex('সে শুধু বুদ্ধিমান নয়, পরিশ্রমীও।', 'He is not only clever but also hardworking.', 'not only … but also — এই জোড়াটা মুখস্থ রাখো।'),
        ex('শিক্ষক বা ছাত্ররা কেউই উপস্থিত ছিল না।', 'Neither the teacher nor the students were present.', 'কাছের কর্তা students — were।'),
        ex('সে আসবে কি না জানি না।', 'I don\'t know whether he will come or not.', 'whether … or — এই জোড়াটা মুখস্থ রাখো।'),
      ],
      translate: [
        { bn: 'সে মদও খায় না, সিগারেটও খায় না।', en: 'He neither drinks nor smokes.', note: 'neither … nor — not ছাড়া।' },
        { bn: 'হয় চা নাও, নয়তো কফি।', en: 'Take either tea or coffee.' },
        { bn: 'আমার বাবা আর মা দুজনেই চাকরি করেন।', en: 'Both my father and my mother work.' },
        { bn: 'সে শুধু গান গায় না, ছবিও আঁকে।', en: 'She not only sings but also paints.' },
      ],
      rightWrong: [
        { wrong: 'Neither Rahul or Amit was present.', right: 'Neither Rahul nor Amit was present.', why: 'neither-এর সঙ্গী nor।' },
        { wrong: 'Either you or he are responsible.', right: 'Either you or he is responsible.', why: 'কাছের কর্তা he — is।' },
        { wrong: 'She not only writes but also singing.', right: 'She not only writes but also sings.', why: 'দুই পাশে একই রূপ — writes, sings।' },
      ],
      mistakes: [
        { title: 'জোড়ার ভুল সঙ্গী', body: '**neither … or, either … nor, both … as well as, not only … but** (also বাদ) — ভুল। স্থির জোড়া: **neither…nor, either…or, both…and, not only…but also**।' },
        { title: 'neither-এর সঙ্গে not', body: '**He does not neither eat nor sleep** — দ্বিগুণ না। neither নিজেই না-বাচক: **He neither eats nor sleeps.**' },
      ],
      realLife: 'নোটিসে: **"Candidates must bring either a Voter ID or an Aadhaar card."** ইন্টারভিউয়ে: **"I can work not only in Bengali but also in English."** অফিসে: **"Neither the manager nor the clerks were informed."**',
      revision: [
        'জোড়াগুলো: either…or, neither…nor, both…and, not only…but also, whether…or।',
        'ক্রিয়া কাছের কর্তার সঙ্গে মেলে; both…and সবসময় বহুবচন।',
        'neither…nor-এর সঙ্গে not নয়।',
        'জোড়ার দুই পাশে একই ধরনের শব্দ (সমান্তরাল)।',
      ],
      items: [
        q('mcq', 1, 'conj.correlative', { prompt: { en: 'Neither Ravi ___ Sima came to the party.', bn: 'ঠিক সঙ্গীটা বাছো।' }, options: ['or', 'nor', 'and'], answer: 1, whyWrong: ['neither-এর সঙ্গী nor।', null, 'neither-এর সঙ্গী nor।'] }, 'বাক্যের শুরুতে **Neither** আছে, তার জোড়া **nor**; মানে রবিও না, সীমাও না। যেমন: Neither Amit nor Puja was there.'),
        q('mcq', 1, 'conj.correlative', { prompt: { en: 'You can have ___ tea or coffee.', bn: '"চা বা কফি — যেকোনো একটা নিতে পারো।"' }, options: ['either', 'neither', 'both'], answer: 0, whyWrong: [null, 'neither-এর সঙ্গী nor।', 'both-এর সঙ্গী and।'] }, 'পরে or আছে আর যেকোনো একটা নেওয়ার কথা, তাই **either** ... or। যেমন: You can pay either today or tomorrow.'),
        q('mcq', 2, 'conj.correlative', { prompt: { en: 'Both Ram and Shyam ___ from Bankura.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['both … and — বহুবচন।', null, 'both … and — বহুবচন।'] }, 'both … and — are — এই জোড়াটা মুখস্থ রাখো।'),
        q('mcq', 2, 'conj.correlative', { prompt: { en: 'Either the boys or the girl ___ the window.', bn: 'কাছের কর্তা দেখে ক্রিয়া বাছো।' }, options: ['have broken', 'has broken', 'are broken'], answer: 1, whyWrong: ['কাছের কর্তা the girl — একবচন।', null, 'এখানে passive নয়।'] }, '**Either ... or** থাকলে ক্রিয়া সাধারণত কাছের কর্তার সঙ্গে মেলে; the girl একজন, তাই has। যেমন: Either they or he is wrong.'),
        q('mcq', 3, 'conj.correlative', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He not only plays cricket but also football.', 'He plays not only cricket but also football.', 'He not only plays cricket but football.'], answer: 1, whyWrong: ['দুই পাশে সমান নয়: plays cricket বনাম football।', null, 'also বাদ পড়েছে, আর সমান্তরাল নয়।'] }, 'not only cricket but also football — দুই পাশে বিশেষ্য।'),
        q('mcq', 3, 'conj.correlative', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She doesn\'t neither sing nor dance.', 'She neither sings nor dances.', 'She neither sings or dances.'], answer: 1, whyWrong: ['neither-এর সঙ্গে not নয়।', null, 'neither-এর সঙ্গী nor।'] }, '**neither ... nor** নিজেই \'না\' বোঝায়, তাই doesn\'t লাগে না; কর্তা She বলে sings, dances। যেমন: He neither reads nor writes.'),
        q('fill', 1, 'conj.correlative', { prompt: { en: 'He is not only rich ___ also kind.', bn: '"সে শুধু ধনী নয়, দয়ালুও।"' }, accept: ['but'] }, 'not only … but also — এই জোড়াটা মুখস্থ রাখো।'),
        q('fill', 2, 'conj.correlative', { prompt: { en: 'I am not sure ___ he will agree or not.', bn: '"সে রাজি হবে কি না নিশ্চিত নই।"' }, accept: ['whether', 'if'] }, 'whether … or not — এই জোড়াটা মুখস্থ রাখো।'),
        q('error', 2, 'conj.correlative', { prompt: TAP, segments: ['Neither my brother', 'or my sister', 'lives here.'], wrong: 1, fix: 'nor my sister' }, 'বাক্য **Neither** দিয়ে শুরু, তাই তার জোড়া or নয়, **nor**। যেমন: Neither the fan nor the light works.'),
        q('error', 3, 'conj.correlative', { prompt: TAP, segments: ['Either you or Rahul', 'are going', 'to the meeting.'], wrong: 1, fix: 'is going' }, 'or দিয়ে দুই কর্তা থাকলে ক্রিয়া সাধারণত কাছেরটা দেখে; Rahul একজন, তাই **is going**। যেমন: Either we or Tina has the key.'),
        q('correct', 2, 'conj.correlative', { prompt: { en: 'She not only writes but also singing.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She not only writes but also sings.'] }, '**not only**-র পরে writes আছে, তাই **but also**-র পরেও একই রূপ sings। যেমন: He not only cooks but also cleans.'),
        q('translate', 2, 'conj.correlative', { prompt: { bn: 'সে মদও খায় না, সিগারেটও খায় না।' }, accept: ['He neither drinks nor smokes.', 'She neither drinks nor smokes.'] }, '\'ওটাও না, এটাও না\' বোঝাতে **neither** ... **nor**, আলাদা not ছাড়া; কর্তা একজন বলে ক্রিয়ায় s। যেমন: She neither eats nor sleeps.'),
        q('translate', 3, 'conj.correlative', { prompt: { bn: 'আমার বাবা আর মা দুজনেই চাকরি করেন।' }, accept: ['Both my father and my mother work.', 'Both my father and mother work.', 'My father and mother both work.', 'Both my parents work.'] }, '\'দুজনেই\' বোঝাতে **both ... and**; দুজন বলে ক্রিয়া work, works নয়। যেমন: Both Ram and Shyam play cricket.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Conjunction or preposition', bn: 'Because বনাম because of, although বনাম despite' },
      minutes: 12,
      concepts: ['conj.vs_preposition'],
      learn: 'একই মানের দুই রকম শব্দ: সংযোজক — পরে **পুরো বাক্য** (কর্তা + ক্রিয়া); preposition — পরে **শুধু বিশেষ্য বা -ing**। **because** / **because of**, **although** / **despite, in spite of**, **while** / **during**।',
      why: '"**Despite** it was raining" আর "**Because of** he was ill" — এগুলো error spotting-এর প্রায় নিয়মিত প্রশ্ন। "**In spite** the rain" (of বাদ) বা "**Despite of**" — আরেকটা পরিচিত ফাঁদ। বাক্য-রূপান্তরেও (although → despite) এগুলো লাগে।',
      concept: `বাংলায় "বৃষ্টি **হচ্ছিল বলে**" আর "বৃষ্টির **কারণে**" — মানে একই, গঠন আলাদা।

ইংরেজিতে:
- **because** + বাক্য: because **it was raining**
- **because of** + বিশেষ্য: because of **the rain**

একইভাবে:
- **although** + বাক্য: although **it was raining**
- **despite / in spite of** + বিশেষ্য: despite **the rain**`,
      explain: `**তিন জোড়া:**

| মানে | সংযোজক + বাক্য | preposition + বিশেষ্য / -ing |
|---|---|---|
| কারণ | **because** it rained | **because of** the rain |
| বিরোধ | **although / though** it rained | **despite** the rain / **in spite of** the rain |
| চলাকালীন | **while** I was eating | **during** the meal |

**উদাহরণ:**
- The match was stopped **because** it rained. = … **because of** the rain.
- **Although** he was ill, he came. = **Despite** his illness, he came. = **Despite being** ill, he came.
- **While** we were travelling, … = **During** the journey, …

**despite / in spite of — বানান:**
- **despite** — of ছাড়া (✗ despite of)
- **in spite of** — of সহ (✗ in spite the rain)

**-ing দিয়ে:** despite / in spite of-এর পরে ক্রিয়া এলে -ing: **in spite of working** hard।

**despite the fact that + বাক্য:** বাক্য রাখতে চাইলে এভাবে: Despite **the fact that** it was raining, we went out.

**কৌশল:** শূন্যস্থানের পরে কী আছে দেখো — কর্তা আর ক্রিয়া (he was, it rained) থাকলে সংযোজক (because, although, while); শুধু বিশেষ্য (the rain, his illness) থাকলে preposition (because of, despite, during)।

**অনুবাদের সময়:** "-র কারণে / -র জন্য" — because of; "-র সত্ত্বেও" — despite / in spite of; "-র সময়" — during। আর "… হচ্ছিল বলে", "যদিও … ছিল", "… করার সময়" — বাক্য, তাই because, although, while।

**বাক্য-রূপান্তরে:** পরীক্ষায় প্রায়ই বলে "although ব্যবহার না করে বাক্যটা লেখো"। তখন বাক্যের ক্রিয়াটা বিশেষ্য বা -ing রূপে বদলে নাও: Although he was poor → Despite his poverty / Despite being poor। একইভাবে because it rained → because of the rain, আর while we were travelling → during our journey। মূল বিষয় হল — সংযোজক সরিয়ে preposition আনলে কর্তা আর ক্রিয়ার জায়গায় একটা বিশেষ্যগুচ্ছ বসবে।

**ছোট পরীক্ষা নিজে করো:** শূন্যস্থানের পরের অংশটা আলাদা করে পড়ো। সেটা যদি নিজেই একটা ছোট বাক্যের মতো শোনায় — "he was ill", "it was raining" — তাহলে সংযোজক। আর যদি শুধু একটা জিনিসের নাম হয় — "the rain", "his illness", "the exam" — তাহলে preposition। এই এক পরীক্ষায় তিন জোড়ারই উত্তর মিলে যায়।`,
      rules: [
        { formula: 'because / although / while + subject + verb', note: 'সংযোজকের পরে পুরো বাক্য।' },
        { formula: 'because of / despite / in spite of / during + noun or -ing', note: 'preposition-এর পরে বিশেষ্য বা -ing।' },
      ],
      examples: [
        ex('বৃষ্টি হচ্ছিল বলে খেলা বন্ধ হল।', 'The match was stopped because it was raining.', 'বাক্য — because।'),
        ex('বৃষ্টির কারণে খেলা বন্ধ হল।', 'The match was stopped because of the rain.', 'বিশেষ্য — because of।'),
        ex('যদিও সে অসুস্থ ছিল, অফিসে এল।', 'Although he was ill, he came to the office.', 'বাক্য — although।'),
        ex('অসুস্থতা সত্ত্বেও সে অফিসে এল।', 'Despite his illness, he came to the office.', 'বিশেষ্য — despite।'),
        ex('খাওয়ার সময় কথা বোলো না।', 'Do not talk during the meal.', 'বিশেষ্য — during।'),
        ex('আমি খাচ্ছিলাম, তখন ফোন এল।', 'While I was eating, the phone rang.', 'বাক্য — while।'),
      ],
      translate: [
        { bn: 'যানজটের কারণে আমার দেরি হল।', en: 'I was late because of the traffic jam.', note: 'বিশেষ্য — because of।' },
        { bn: 'কঠোর পরিশ্রম সত্ত্বেও সে ফেল করল।', en: 'In spite of hard work, he failed.', note: 'in spite of — of সহ।' },
        { bn: 'ছুটির সময় আমরা পুরী গিয়েছিলাম।', en: 'We went to Puri during the vacation.' },
        { bn: 'সে গরিব হলেও সৎ।', en: 'Although he is poor, he is honest.' },
      ],
      rightWrong: [
        { wrong: 'Despite it was raining, we went out.', right: 'Although it was raining, we went out.', why: 'পরে পুরো বাক্য — although।' },
        { wrong: 'He could not come because of he was ill.', right: 'He could not come because he was ill.', why: 'পরে পুরো বাক্য — শুধু because।' },
        { wrong: 'Despite of the cold, she went for a walk.', right: 'Despite the cold, she went for a walk.', why: 'despite-এর পরে of বসে না।' },
      ],
      mistakes: [
        { title: 'despite-এর পরে বাক্য', body: '**despite he was tired** — ভুল। despite-এর পরে বিশেষ্য বা -ing: **despite being tired / despite his tiredness**। পুরো বাক্য রাখলে **although**।' },
        { title: 'despite of আর in spite the — দুটোই ভুল', body: '**despite** একা, **in spite of** of-সহ। **despite of** আর **in spite the rain** — দুটোই ভুল।' },
      ],
      realLife: 'খবরে: **"Trains are running late because of fog."** অফিসে: **"Despite the heavy rain, all staff attended."** নির্দেশে: **"Mobile phones must be switched off during the exam."**',
      revision: [
        'because / although / while + পুরো বাক্য।',
        'because of / despite / in spite of / during + বিশেষ্য বা -ing।',
        'despite — of ছাড়া; in spite of — of সহ।',
        'বাক্য রাখতে: despite the fact that …।',
      ],
      items: [
        q('mcq', 1, 'conj.vs_preposition', { prompt: { en: 'The flight was delayed ___ the fog.', bn: '"কুয়াশার কারণে বিমান দেরি করল।"' }, options: ['because', 'because of', 'although'], answer: 1, whyWrong: ['পরে বিশেষ্য — because of।', null, 'although মানে যদিও।'] }, 'ফাঁকের পরে শুধু the fog, একটা বিশেষ্য (নাম শব্দ), কোনো ক্রিয়া নেই; তাই **because of**। যেমন: We stopped because of the rain.'),
        q('mcq', 1, 'conj.vs_preposition', { prompt: { en: 'Please don\'t talk ___ the lecture.', bn: '"বক্তৃতার সময় কথা বোলো না।"' }, options: ['while', 'during', 'although'], answer: 1, whyWrong: ['পরে বিশেষ্য — during।', null, 'although মানে যদিও।'] }, 'the lecture একটা বিশেষ্য, তার আগে \'চলাকালীন\' অর্থে **during**; while-এর পরে কর্তা-ক্রিয়া থাকে। যেমন: He slept during the film.'),
        q('mcq', 2, 'conj.vs_preposition', { prompt: { en: '___ he was tired, he finished the work.', bn: '"যদিও সে ক্লান্ত ছিল, কাজ শেষ করল।"' }, options: ['Despite', 'Although', 'In spite of'], answer: 1, whyWrong: ['পরে পুরো বাক্য — despite নয়।', null, 'পরে পুরো বাক্য — in spite of নয়।'] }, 'ফাঁকের পরে he was tired, অর্থাৎ কর্তা ও ক্রিয়াসহ পুরো বাক্য, তাই **Although**। যেমন: Although it rained, we went out.'),
        q('mcq', 2, 'conj.vs_preposition', { prompt: { en: '___ the heavy rain, the shops were open.', bn: '"ভারী বৃষ্টি সত্ত্বেও দোকান খোলা ছিল।"' }, options: ['Although', 'Despite', 'Because'], answer: 1, whyWrong: ['পরে বিশেষ্য — although নয়।', null, 'Because মানে কারণ।'] }, 'the heavy rain-এ কোনো ক্রিয়া নেই, শুধু বিশেষ্য (নাম শব্দ); তাই \'সত্ত্বেও\' অর্থে **Despite**। যেমন: Despite the noise, he slept.'),
        q('mcq', 3, 'conj.vs_preposition', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Despite of his age, he runs daily.', 'In spite his age, he runs daily.', 'In spite of his age, he runs daily.'], answer: 2, whyWrong: ['despite-এর পরে of নয়।', 'in spite-এর পরে of লাগবে।', null] }, 'তিন শব্দের **in spite of**-এ of থাকে, কিন্তু একই মানের despite-এ of থাকে না। যেমন: In spite of the heat, they played.'),
        q('mcq', 3, 'conj.vs_preposition', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Despite being ill, she came.', 'Despite she was ill, she came.', 'Despite of being ill, she came.'], answer: 0, whyWrong: [null, 'despite-এর পরে বাক্য নয়।', 'despite-এর পরে of নয়।'] }, '**despite**-এর পরে কর্তা-ক্রিয়ার বাক্য সরাসরি বসে না; ক্রিয়াকে -ing করতে হয়: being ill। যেমন: Despite feeling tired, he worked.'),
        q('fill', 1, 'conj.vs_preposition', { prompt: { en: 'I stayed home ___ I had a fever.', bn: '"জ্বর ছিল বলে বাড়িতে ছিলাম।"' }, accept: ['because', 'as', 'since'], options: ['because', 'because of'] }, 'পরে I had a fever পুরো বাক্য, আর সেটা কারণ; তাই **because** (বা as, since)। যেমন: He left because he was busy.'),
        q('fill', 2, 'conj.vs_preposition', { prompt: { en: 'The phone rang ___ I was cooking.', bn: '"আমি রান্না করছিলাম, তখন ফোন এল।"' }, accept: ['while', 'when', 'as'], options: ['while', 'during'] }, 'রান্না চলছিল (was cooking), তার মাঝে ফোন এল; এই \'যখন\' অর্থে **while**। যেমন: She called while I was bathing.'),
        q('error', 2, 'conj.vs_preposition', { prompt: TAP, segments: ['He missed the train', 'because of', 'he woke up late.'], wrong: 1, fix: 'because' }, 'পরে he woke up late পুরো বাক্য, তাই of সহ রূপ চলবে না, শুধু **because**। যেমন: I fell because the floor was wet.'),
        q('error', 3, 'conj.vs_preposition', { prompt: TAP, segments: ['Despite it was', 'very cold,', 'the children played outside.'], wrong: 0, fix: 'Although it was' }, 'it was very cold কর্তা-ক্রিয়াসহ বাক্য, তার আগে Despite নয়, **Although**। যেমন: Although he was ill, he came.'),
        q('correct', 2, 'conj.vs_preposition', { prompt: { en: 'Despite of the cold, she went for a walk.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Despite the cold, she went for a walk.', 'In spite of the cold, she went for a walk.'] }, '**despite**-এর পরে of বসে না; of চাইলে পুরো in spite of লিখতে হবে। যেমন: Despite the traffic, we reached on time.'),
        q('translate', 2, 'conj.vs_preposition', { prompt: { bn: 'যানজটের কারণে আমার দেরি হল।' }, accept: ['I was late because of the traffic jam.', 'I was late because of the traffic.', 'I got late because of the traffic jam.'] }, 'যানজট একটা বিশেষ্য (নাম শব্দ), তাই \'কারণে\' বোঝাতে **because of**। যেমন: School was closed because of the storm.'),
        q('translate', 3, 'conj.vs_preposition', { prompt: { bn: 'কঠোর পরিশ্রম সত্ত্বেও সে ফেল করল।' }, accept: ['In spite of hard work, he failed.', 'Despite hard work, he failed.', 'In spite of working hard, he failed.', 'Despite working hard, he failed.', 'Despite his hard work, he failed.', 'In spite of his hard work, he failed.'] }, 'বিশেষ্য বা -ing — despite / in spite of।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Fixed pairs and common errors', bn: 'নির্দিষ্ট জোড়া ও সাধারণ ভুল' },
      minutes: 14,
      concepts: ['conj.fixed_pairs_errors'],
      learn: 'প্রতিযোগিতামূলক পরীক্ষার জন্য কয়েকটা স্থির জোড়া: **no sooner … than**, **hardly / scarcely … when**, **lest … should**, **so … that**, **such … that**, **as … as**, **the same … as**, **rather … than**। এগুলো বদলানো যায় না — একটা ভুল সঙ্গী মানেই ভুল উত্তর।',
      why: 'WBCS, SSC, Police SI — প্রায় প্রতিটা error spotting সেটে "No sooner did he come **when**…" বা "lest he **will** fail" ধরনের প্রশ্ন থাকে। নিয়মগুলো সংখ্যায় কম, কিন্তু একবার মুখস্থ হলে নিশ্চিত নম্বর।',
      concept: `বাংলায় "**যেই না** সে এল, **অমনি** বৃষ্টি শুরু হল" — দুটো শব্দ জোড়ায়।

ইংরেজিতে এরকম জোড়ার সঙ্গী স্থির:
- no sooner ↔ **than** (✗ when / then)
- hardly / scarcely ↔ **when** (✗ than)
- lest ↔ **should** (✗ will, ✗ not)

আর জোড়া বাক্যের শুরুতে বসলে সহায়ক ক্রিয়া কর্তার আগে চলে আসে: **No sooner did he** arrive …`,
      explain: `**স্থির জোড়া:**

| জোড়া | মানে | উদাহরণ |
|---|---|---|
| **no sooner … than** | যেই না … অমনি | **No sooner** had he arrived **than** it began to rain. |
| **hardly / scarcely … when** | সবে … তখনই | **Hardly** had I reached **when** the bus left. |
| **lest … should** | পাছে … | Walk carefully **lest** you **should** fall. |
| **so … that** | এত … যে | He was **so** tired **that** he slept at once. |
| **such … that** | এমন … যে | It was **such** a hot day **that** we stayed in. |
| **as … as** | যতটা … ততটা | She is **as** tall **as** her brother. |
| **the same … as** | একই … যেমন | This is **the same** pen **as** mine. |
| **rather … than** | বরং … তবু না | I would **rather** walk **than** wait. |

**শুরুতে বসলে উল্টো ক্রম:**
- **No sooner did he** see the police **than** he ran away. (✗ No sooner he saw)
- **Hardly had she** sat down **when** the phone rang.

**lest-এর নিয়ম:**
- lest + **should** + মূল রূপ: lest he **should** miss the train।
- lest নিজেই "পাছে না" — not বসে না: ✗ lest you should not fall।

**so বনাম such:** so + বিশেষণ (so hot); such + (a) + বিশেষণ + বিশেষ্য (such a hot day)।

**অন্য সাধারণ ভুল:**
- **as well as**-এর পরে কর্তা থাকলে ক্রিয়া মেলে **প্রথম** কর্তার সঙ্গে: The teacher, as well as the students, **was** present.
- **scarcely … than** ✗ → scarcely … **when**।
- **"the reason is because"** ✗ → the reason is **that**।

**কৌশল:** প্রশ্নে no sooner, hardly, scarcely, lest দেখলেই থেমে দ্বিতীয় অংশটা যাচাই করো — than, when, should। প্রায় সবসময় ভুলটা ওখানেই।

**অনুবাদের সময়:** "যেই না … অমনি" — no sooner … than; "পাছে … হয়" — lest … should; "এত … যে" — so … that। বাংলা জোড়াগুলো দেখলেই ইংরেজি জোড়াটা মাথায় আনো, আলাদা আলাদা শব্দ ভেবে অনুবাদ কোরো না। প্রতিদিন একটা করে জোড়া দিয়ে নিজের দুটো বাক্য লিখলে এক সপ্তাহেই সবকটা পাকা হয়ে যাবে।`,
      rules: [
        { formula: 'no sooner … than · hardly / scarcely … when', note: 'no sooner-এর সঙ্গী than; hardly, scarcely-র সঙ্গী when।' },
        { formula: 'lest + subject + should + base verb (no not)', note: 'lest-এর পরে should, আর not বসে না।' },
        { formula: 'No sooner / Hardly at the start → auxiliary before subject', note: 'শুরুতে বসলে সহায়ক ক্রিয়া কর্তার আগে।' },
      ],
      examples: [
        ex('যেই না সে এল, অমনি বৃষ্টি শুরু হল।', 'No sooner had he arrived than it began to rain.', 'no sooner … than — এই জোড়াটা মুখস্থ রাখো।'),
        ex('সবে আমি বসেছি, তখনই ফোন এল।', 'Hardly had I sat down when the phone rang.', 'hardly … when — এই জোড়াটা মুখস্থ রাখো।'),
        ex('সাবধানে হাঁটো, পাছে পড়ে যাও।', 'Walk carefully lest you should fall.', 'lest … should — not ছাড়া।'),
        ex('সে এত ক্লান্ত ছিল যে সঙ্গে সঙ্গে ঘুমিয়ে পড়ল।', 'He was so tired that he fell asleep at once.', 'so … that — এই জোড়াটা মুখস্থ রাখো।'),
        ex('এমন গরম দিন ছিল যে আমরা ঘরেই রইলাম।', 'It was such a hot day that we stayed indoors.', 'such a … that — এই জোড়াটা মুখস্থ রাখো।'),
        ex('অপেক্ষা করার চেয়ে আমি বরং হাঁটব।', 'I would rather walk than wait.', 'rather … than — এই জোড়াটা মুখস্থ রাখো।'),
      ],
      translate: [
        { bn: 'যেই না পুলিশকে দেখল, অমনি চোরটা পালাল।', en: 'No sooner did the thief see the police than he ran away.', note: 'শুরুতে no sooner — did আগে।' },
        { bn: 'মন দিয়ে পড়ো, পাছে ফেল করো।', en: 'Study hard lest you should fail.', note: 'lest … should — এই জোড়াটা মুখস্থ রাখো।' },
        { bn: 'সে তার দাদার মতোই লম্বা।', en: 'He is as tall as his brother.' },
        { bn: 'প্রশ্নটা এত কঠিন ছিল যে কেউ পারল না।', en: 'The question was so difficult that nobody could answer it.' },
      ],
      rightWrong: [
        { wrong: 'No sooner did he reach the station when the train left.', right: 'No sooner did he reach the station than the train left.', why: 'no sooner-এর সঙ্গী than।' },
        { wrong: 'Run fast lest you will miss the bus.', right: 'Run fast lest you should miss the bus.', why: 'lest-এর সঙ্গে should।' },
        { wrong: 'Scarcely had I left than it started raining.', right: 'Scarcely had I left when it started raining.', why: 'scarcely-র সঙ্গী when।' },
      ],
      mistakes: [
        { title: 'no sooner আর hardly-র সঙ্গী গুলিয়ে ফেলা', body: 'দুটোর মানে প্রায় এক, কিন্তু সঙ্গী আলাদা: **no sooner … than**, **hardly / scarcely … when**। মনে রাখো: "sooner" তুলনার শব্দ, তুলনায় than।' },
        { title: 'lest-এর সঙ্গে not', body: 'lest মানেই "পাছে না হয়"। **lest you should not fall** মানে উল্টো হয়ে যায়। লেখো: **lest you should fall**।' },
      ],
      realLife: 'নির্দেশে: **"Keep your documents safe lest they should be lost."** খবরের ভাষায়: **"No sooner had the minister arrived than the protest began."** — আনুষ্ঠানিক লেখায় এই গঠন সুন্দর দেখায়।',
      revision: [
        'সঙ্গী মনে রাখো: no sooner … than; hardly / scarcely … when।',
        'lest + should + মূল রূপ; not নয়।',
        'শুরুতে No sooner / Hardly — সহায়ক ক্রিয়া কর্তার আগে।',
        'so + বিশেষণ + that; such (a) + বিশেষণ + বিশেষ্য + that।',
        'আরও জোড়া: as … as, the same … as, rather … than।',
      ],
      items: [
        q('mcq', 1, 'conj.fixed_pairs_errors', { prompt: { en: 'No sooner had I reached ___ it started raining.', bn: 'ঠিক সঙ্গীটা বাছো।' }, options: ['when', 'than', 'then'], answer: 1, whyWrong: ['when-এর সঙ্গী hardly / scarcely।', null, 'then এখানে বসে না।'] }, 'no sooner … than — এই জোড়াটা মুখস্থ রাখো।'),
        q('mcq', 1, 'conj.fixed_pairs_errors', { prompt: { en: 'Walk slowly lest you ___ slip.', bn: '"আস্তে হাঁটো, পাছে পিছলে পড়ো।"' }, options: ['will', 'should', 'would not'], answer: 1, whyWrong: ['lest-এর সঙ্গে will নয়।', null, 'lest-এর সঙ্গে not নয়।'] }, '**lest** মানে \'পাছে\', আর তার পরে সাধারণত **should** বসে; আলাদা not লাগে না। যেমন: Write it down lest you should forget.'),
        q('mcq', 2, 'conj.fixed_pairs_errors', { prompt: { en: 'Hardly had the guests arrived ___ the lights went out.', bn: 'ঠিক সঙ্গীটা বাছো।' }, options: ['than', 'when', 'that'], answer: 1, whyWrong: ['than-এর সঙ্গী no sooner।', null, 'that এখানে বসে না।'] }, '**Hardly had** দিয়ে শুরু হলে পরের অংশ সাধারণত **when** দিয়ে জোড়ে: \'আসতে না আসতেই\'। যেমন: Hardly had I sat down when he called.'),
        q('mcq', 2, 'conj.fixed_pairs_errors', { prompt: { en: 'It was ___ a beautiful day that we went to the park.', bn: 'ঠিকটা বাছো।' }, options: ['so', 'such', 'very'], answer: 1, whyWrong: ['a + বিশেষণ + বিশেষ্যের আগে such।', null, 'very-র সঙ্গে that মেলে না।'] }, 'such a … that — এই জোড়াটা মুখস্থ রাখো।'),
        q('mcq', 3, 'conj.fixed_pairs_errors', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['No sooner he saw me than he left.', 'No sooner did he see me than he left.', 'No sooner did he saw me than he left.'], answer: 1, whyWrong: ['শুরুতে no sooner — সহায়ক did আগে।', null, 'did-এর পরে মূল রূপ see।'] }, 'No sooner + did + কর্তা + মূল রূপ।'),
        q('mcq', 3, 'conj.fixed_pairs_errors', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The manager, as well as his clerks, was present.', 'The manager, as well as his clerks, were present.', 'The manager, as well as his clerks, are present.'], answer: 0, whyWrong: [null, 'as well as — ক্রিয়া প্রথম কর্তা manager-এর সঙ্গে।', 'কাল আর বচন দুটোই ভুল।'] }, '**as well as** দিয়ে জোড়া অংশ বাড়তি তথ্য; ক্রিয়া প্রথম কর্তা The manager-এর সঙ্গে মেলে, তাই was। যেমন: Ram, as well as his friends, is here.'),
        q('fill', 1, 'conj.fixed_pairs_errors', { prompt: { en: 'She is as clever ___ her sister.', bn: '"সে তার বোনের মতোই বুদ্ধিমান।"' }, accept: ['as'] }, 'দুজন সমান বোঝাতে **as** + গুণ + **as**; এখানে clever-এর আগে as আছে, পরেও as। যেমন: He is as tall as his father.'),
        q('fill', 2, 'conj.fixed_pairs_errors', { prompt: { en: 'He was so weak ___ he could not stand.', bn: '"সে এত দুর্বল ছিল যে দাঁড়াতে পারছিল না।"' }, accept: ['that'] }, 'আগে **so weak** আছে; \'এত... যে\' বোঝাতে পরে **that**। যেমন: It was so hot that we could not sleep.'),
        q('fill', 3, 'conj.fixed_pairs_errors', { prompt: { en: 'I would rather die ___ beg.', bn: '"ভিক্ষা করার চেয়ে বরং মরব।"' }, accept: ['than'] }, '**would rather**-এর সঙ্গে \'তার চেয়ে\' বোঝাতে **than**। যেমন: I would rather walk than wait.'),
        q('error', 2, 'conj.fixed_pairs_errors', { prompt: TAP, segments: ['Scarcely had we', 'started the meeting', 'than the power failed.'], wrong: 2, fix: 'when the power failed.' }, '**Scarcely had**-এর জোড়া সাধারণত **when**; than বসে No sooner-এর সঙ্গে। যেমন: Scarcely had he left when it rained.'),
        q('error', 3, 'conj.fixed_pairs_errors', { prompt: TAP, segments: ['Read the rules carefully', 'lest you should not', 'make a mistake.'], wrong: 1, fix: 'lest you should' }, '**lest** নিজেই \'যাতে না হয়\' বোঝায়, তাই সঙ্গে not দিলে মানে উল্টে যায়। যেমন: Walk carefully lest you should fall.'),
        q('correct', 2, 'conj.fixed_pairs_errors', { prompt: { en: 'Run fast lest you will miss the bus.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Run fast lest you should miss the bus.', 'Run fast lest you miss the bus.'] }, '**lest** মানে \'পাছে না হয়\', এর মধ্যেই \'না\' আছে; এর পরে will বসে না, বসে **should** বা সরাসরি মূল ক্রিয়া। যেমন: Speak softly lest you should wake him.'),
        q('translate', 3, 'conj.fixed_pairs_errors', { prompt: { bn: 'যেই না পুলিশকে দেখল, অমনি চোরটা পালাল।' }, accept: ['No sooner did the thief see the police than he ran away.', 'No sooner had the thief seen the police than he ran away.', 'No sooner did the thief see the police than he fled.', 'No sooner had the thief seen the police than he fled.'] }, '\'যেই না … অমনি\' মানে **no sooner … than**। No sooner শুরুতে থাকলে did বা had কর্তার আগে বসে। যেমন: No sooner did the bell ring than we left.'),
      ],
    }),
  ],
};
