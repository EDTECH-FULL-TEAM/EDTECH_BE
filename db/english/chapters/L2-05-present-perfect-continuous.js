'use strict';

/**
 * L2-05 Present Perfect Continuous Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: meaning (started in the past, still going on, or just stopped with visible result), have / has been + -ing
 * in all four sentence forms, since / for, vs present perfect, Bengali "… ধরে করছি" and its traps.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-05-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-05',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'যে কাজ অতীতে শুরু হয়ে এখনো চলছে — "আমি দু\'ঘণ্টা ধরে পড়ছি / সকাল থেকে বৃষ্টি হচ্ছে" — ইংরেজিতে have / has been + -ing। চার রূপ, since / for-এর ব্যবহার, present perfect-এর সঙ্গে পার্থক্য, আর বাংলা "ধরে / থেকে করছি" অনুবাদের ফাঁদ।',
    en: 'Actions that started in the past and are still going on: have / has been + -ing, since / for, and how it differs from the present perfect.',
  },
  prerequisites: ['L2-04'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'When to use the present perfect continuous', bn: 'Present Perfect Continuous কখন ব্যবহার করব' },
      minutes: 12,
      concepts: ['tense.present_perfect_continuous'],
      learn: 'Present perfect continuous (পুরাঘটিত ঘটমান বর্তমান) বলে এমন কাজ যা **অতীতে শুরু হয়েছে আর এখনো চলছে**, সঙ্গে সাধারণত কতক্ষণ ধরে চলছে তা বলা থাকে: I **have been studying** for three hours। আরেকটা ব্যবহার — কাজ **এই মাত্র থেমেছে, কিন্তু তার চিহ্ন চোখে পড়ছে**: Your eyes are red. **Have** you **been crying**?',
      why: 'বাংলায় "ধরে / থেকে করছি" খুব চলতি কথা — "সকাল থেকে অপেক্ষা করছি", "তিন বছর ধরে চাকরির পরীক্ষা দিচ্ছি"। এগুলোকে ইংরেজিতে am + -ing লিখলে ভুল হয়। পরীক্ষার sentence improvement-এ "I am waiting here since morning" জাতীয় বাক্য প্রায়ই আসে, আর ঠিক উত্তর এই tense।',
      concept: `বাংলায় "-ছি" + **ধরে / থেকে**:
- "আমি তিন ঘণ্টা **ধরে** পড়**ছি**" — শুরু তিন ঘণ্টা আগে, এখনো চলছে।
- "সকাল **থেকে** বৃষ্টি হ**চ্ছে**" — শুরু সকালে, এখনো থামেনি।

ইংরেজিতে এই "অতীত থেকে এখন পর্যন্ত চলছে" ভাবটা বলতে লাগে **have / has been + -ing**:
- I **have been studying** for three hours.
- It **has been raining** since morning.

শুধু am + -ing বললে ভাবটা হয় "এই মুহূর্তে চলছে" — কতক্ষণ ধরে, সেটা হারিয়ে যায়।`,
      explain: `**দুটো ব্যবহার:**

| ব্যবহার | উদাহরণ | ভাব |
|---|---|---|
| শুরু অতীতে, এখনো চলছে (since / for সহ) | I **have been studying** for three hours. | এখনো পড়ছি |
| এই মাত্র থেমেছে, চিহ্ন দেখা যাচ্ছে | The ground is wet. It **has been raining**. | বৃষ্টি থেমেছে, মাটি ভেজা |

**সংকেত শব্দ:** since, for, all day, all morning, how long, lately, recently।

**How long দিয়ে প্রশ্ন:** **How long have** you **been waiting**? (কতক্ষণ ধরে অপেক্ষা করছ?)

**present continuous বনাম present perfect continuous:**
- I **am reading** a novel. (এখন পড়ছি — কতক্ষণ ধরে, বলা নেই)
- I **have been reading** this novel **for a week**. (এক সপ্তাহ ধরে পড়ছি — শুরু অতীতে)

**stative verb-এ নয়:** know, like, want, own, belong জাতীয় ক্রিয়ায় এই tense বসে না — present perfect বসে: ✗ I have been knowing him → ✓ I **have known** him for years (L2-03, L2-04)।

**কৌশল:** বাক্যে কাজ চলছে আর সঙ্গে since / for / how long / all day থাকলে have / has been + -ing। কাজটা stative হলে have / has + V3।

**অনুবাদের সময়:** "আমি এক ঘণ্টা ধরে তোমাকে ফোন করছি" — I have been calling you for an hour; "তুমি কতক্ষণ ধরে এখানে বসে আছ?" — How long have you been sitting here?; "তোমার চোখ লাল — তুমি কি কাঁদছিলে?" — Have you been crying?`,
      rules: [
        { formula: 'started in past + still going on + since / for → have / has been + V-ing', note: 'অতীতে শুরু, এখনো চলছে — have been + -ing।' },
        { formula: 'How long have you been + V-ing?', note: 'কতক্ষণ ধরে — How long have … been + -ing?' },
      ],
      examples: [
        ex('আমি তিন ঘণ্টা ধরে পড়ছি।', 'I have been studying for three hours.', 'for — এখনো চলছে।'),
        ex('সকাল থেকে বৃষ্টি হচ্ছে।', 'It has been raining since morning.', 'since — এখনো চলছে।'),
        ex('তুমি কতক্ষণ ধরে অপেক্ষা করছ?', 'How long have you been waiting?', 'How long — perfect continuous — এই নিয়ম।'),
        ex('মাটি ভেজা। বৃষ্টি হচ্ছিল।', 'The ground is wet. It has been raining.', 'এই মাত্র থেমেছে, চিহ্ন আছে।'),
        ex('আমি এক সপ্তাহ ধরে উপন্যাসটা পড়ছি।', 'I have been reading this novel for a week.', 'এক সপ্তাহ ধরে চলছে।'),
        ex('সে সারা দিন কাজ করছে।', 'She has been working all day.', 'all day — চলছে।'),
      ],
      translate: [
        { bn: 'আমি এক ঘণ্টা ধরে তোমাকে ফোন করছি।', en: 'I have been calling you for an hour.', note: 'for — have been + -ing — এই নিয়ম।' },
        { bn: 'তুমি কতক্ষণ ধরে এখানে বসে আছ?', en: 'How long have you been sitting here?', note: 'How long — perfect continuous — এই নিয়ম।' },
        { bn: 'তোমার চোখ লাল। তুমি কি কাঁদছিলে?', en: 'Your eyes are red. Have you been crying?' },
        { bn: 'বাচ্চারা সকাল থেকে খেলছে।', en: 'The children have been playing since morning.' },
      ],
      rightWrong: [
        { wrong: 'I am studying for three hours.', right: 'I have been studying for three hours.', why: 'for + এখনো চলছে — perfect continuous।' },
        { wrong: 'How long are you waiting here?', right: 'How long have you been waiting here?', why: 'How long — perfect continuous — এই নিয়ম।' },
        { wrong: 'I have been knowing him for years.', right: 'I have known him for years.', why: 'know — -ing নয়, present perfect।' },
      ],
      mistakes: [
        { title: '"ধরে / থেকে করছি" → am / is + -ing', body: '**I am waiting since morning. She is teaching here for ten years.** — বাংলার "-ছি" দেখে continuous। since / for থাকলে: **I have been waiting since morning. She has been teaching here for ten years.**' },
        { title: 'stative verb-এ been + -ing', body: '**I have been wanting, He has been owning, We have been knowing** — ভুল। এই ক্রিয়াগুলোয় present perfect: **I have wanted, He has owned, We have known**।' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"I have been preparing for this exam for two years."** ফোনে: **"I have been trying to reach you since morning."** ডাক্তারকে: **"I have been coughing for a week."**',
      revision: [
        'অতীতে শুরু, এখনো চলছে — have / has been + -ing।',
        'since / for / how long / all day — সংকেত।',
        'এই মাত্র থেমেছে, চিহ্ন আছে — এটাও চলে।',
        'stative verb-এ নয় — present perfect।',
      ],
      items: [
        q('mcq', 1, 'tense.present_perfect_continuous', { prompt: { en: 'I ___ for two hours.', bn: '"আমি দু\'ঘণ্টা ধরে পড়ছি।"' }, options: ['am studying', 'have been studying', 'study'], answer: 1, whyWrong: ['for + এখনো চলছে — am নয়।', null, 'এটা অভ্যাস নয়।'] }, 'দু\'ঘণ্টা আগে শুরু হয়ে এখনো পড়ছি, তাই **have been studying**; am studying শুধু "এখন" বোঝায়। যেমন: I have been walking for an hour.'),
        q('mcq', 1, 'tense.present_perfect_continuous', { prompt: { en: 'It ___ since morning.', bn: '"সকাল থেকে বৃষ্টি হচ্ছে।"' }, options: ['has been raining', 'is raining', 'rains'], answer: 0, whyWrong: [null, 'since — perfect continuous লাগবে।', 'since — present indefinite নয়।'] }, 'বৃষ্টি সকালে শুরু হয়ে এখনো চলছে, তাই **has been raining**; It-এর সঙ্গে has। যেমন: It has been snowing since last night.'),
        q('mcq', 2, 'tense.present_perfect_continuous', { prompt: { bn: '"তুমি কতক্ষণ ধরে অপেক্ষা করছ?" — কোনটি ঠিক?' }, options: ['How long are you waiting?', 'How long have you been waiting?', 'How long you have been waiting?'], answer: 1, whyWrong: ['How long — perfect continuous — এই নিয়ম।', null, 'প্রশ্নে have কর্তার আগে।'] }, '"কতক্ষণ ধরে" মানে আগে শুরু হয়ে এখনো চলছে; প্রশ্নে have আসে you-এর আগে: **have you been waiting**। যেমন: How long have you been working?'),
        q('mcq', 2, 'tense.present_perfect_continuous', { prompt: { en: 'The road is wet. It ___.', bn: 'বৃষ্টি এই মাত্র থেমেছে।' }, options: ['is raining', 'has been raining', 'rains'], answer: 1, whyWrong: ['এখন আর হচ্ছে না।', null, 'এটা অভ্যাস নয়।'] }, 'রাস্তা ভেজা, বৃষ্টি সবে থেমেছে: একটু আগে পর্যন্ত চলা কাজের চিহ্ন এখনো আছে, তাই **has been** + -ing। যেমন: I am tired because I have been running.'),
        q('mcq', 3, 'tense.present_perfect_continuous', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I have been knowing her for ten years.', 'I have known her for ten years.', 'I am knowing her for ten years.'], answer: 1, whyWrong: ['know — -ing নয়।', null, 'know — -ing নয়।'] }, 'know মানে জানা বা চেনা, এটা চলমান কাজ নয়, একটা অবস্থা; তাই -ing না করে **have known** বসে। যেমন: We have owned this house since 2010.'),
        q('mcq', 3, 'tense.present_perfect_continuous', { prompt: { en: 'Your hands are dirty. What ___?', bn: '"তোমার হাত নোংরা। কী করছিলে?"' }, options: ['are you doing', 'have you been doing', 'did you do yesterday'], answer: 1, whyWrong: ['এখন করছে না — চিহ্ন দেখা যাচ্ছে।', null, 'yesterday মেলে না।'] }, 'হাত নোংরা, মানে এতক্ষণ কিছু একটা করার ছাপ রয়ে গেছে; তাই প্রশ্নে What **have you been** + -ing। যেমন: Your eyes are red. Have you been crying?'),
        q('fill', 1, 'tense.present_perfect_continuous', { prompt: { en: 'She has ___ working all day.', bn: '"সে সারা দিন কাজ করছে।"' }, accept: ['been'] }, 'সারা দিন ধরে কাজটা চলছে, আর শেষে working আছে, তাই has-এর পরে **been** বসে। যেমন: He has been sleeping since noon.'),
        q('fill', 2, 'tense.present_perfect_continuous', { prompt: { en: 'The children have been ___ since morning. (play)', bn: '"বাচ্চারা সকাল থেকে খেলছে।"' }, accept: ['playing'] }, 'since morning মানে সকাল থেকে এখনো চলছে, তাই have been-এর পরে ক্রিয়ায় -ing: play → **playing**। যেমন: The women have been singing since evening.'),
        q('error', 2, 'tense.present_perfect_continuous', { prompt: TAP, segments: ['I am waiting', 'for the bus', 'since eight o\'clock.'], wrong: 0, fix: 'I have been waiting' }, 'আটটা থেকে এখনো অপেক্ষা চলছে, তাই am waiting নয়, **have been waiting**। যেমন: I have been standing here since six.'),
        q('error', 3, 'tense.present_perfect_continuous', { prompt: TAP, segments: ['How long', 'are you learning', 'English?'], wrong: 1, fix: 'have you been learning' }, 'How long দিয়ে জিজ্ঞেস করা হচ্ছে কতদিন ধরে কাজটা চলছে, তাই **have you been learning**। যেমন: How long have you been living here?'),
        q('correct', 2, 'tense.present_perfect_continuous', { prompt: { en: 'I am studying for three hours.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I have been studying for three hours.', 'I have been reading for three hours.'] }, 'for three hours বলছে কাজটা তিন ঘণ্টা ধরে চলছে, তাই **have been studying**। যেমন: She has been cooking for an hour.'),
        q('translate', 2, 'tense.present_perfect_continuous', { prompt: { bn: 'বাচ্চারা সকাল থেকে খেলছে।' }, accept: ['The children have been playing since morning.', 'The children have been playing since the morning.', 'The kids have been playing since morning.'] }, 'সকাল থেকে শুরু হয়ে এখনো খেলছে, আর The children বহুবচন, তাই **have been playing**। যেমন: The boys have been swimming since noon.'),
        q('translate', 3, 'tense.present_perfect_continuous', { prompt: { bn: 'আমি এক ঘণ্টা ধরে তোমাকে ফোন করছি।' }, accept: ['I have been calling you for an hour.', 'I have been calling you for one hour.', 'I have been phoning you for an hour.', 'I have been trying to call you for an hour.'] }, 'এক ঘণ্টা ধরে এখনো চলছে, তাই **have been calling**; সময়ের দৈর্ঘ্যের আগে for। যেমন: I have been reading for two hours.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Form: have / has been + -ing in all four sentence types', bn: 'গঠন: have / has been + -ing — হ্যাঁ, না, প্রশ্ন, WH' },
      minutes: 12,
      concepts: ['tense.present_perfect_continuous'],
      learn: 'গঠন: **কর্তা + have / has + been + V-ing**। I / we / you / they / বহুবচন → **have been**; he / she / it / একজন → **has been**। been কখনো বদলায় না। না-বাচক: **have / has not been + V-ing**। প্রশ্ন: **Have / Has + কর্তা + been + V-ing?** WH: **WH + have / has + কর্তা + been + V-ing?**',
      why: 'এই tense-এ তিনটে টুকরো — have / has, been, -ing — একটা বাদ পড়লেই ভুল: "I have waiting", "She been working", "He has be studying"। গঠনটা লম্বা বলে অনেকে এড়িয়ে যায়, কিন্তু টুকরোগুলো ঠিক ক্রমে বসাতে পারলে এটা খুব সহজ।',
      concept: `বাংলায় "ধরে পড়ছি" — একটা ক্রিয়া।

ইংরেজিতে তিন টুকরো, সবসময় এই ক্রমে:
১. **have / has** — কর্তা অনুযায়ী
২. **been** — কখনো বদলায় না
৩. **V-ing** — মূল ক্রিয়া

I **have been reading**. She **has been reading**. They **have been reading**.`,
      explain: `**চার রূপ (ক্রিয়া: wait):**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + have / has + been + V-ing | He **has been waiting** for an hour. |
| না-বাচক | কর্তা + have / has + **not** + been + V-ing | He **has not been waiting** long. |
| প্রশ্ন | **Have / Has** + কর্তা + been + V-ing? | **Has** he **been waiting** long? |
| WH প্রশ্ন | WH + have / has + কর্তা + been + V-ing? | **Why has** he **been waiting**? |

**ছোট উত্তর:** Have you been sleeping? — **Yes, I have.** / **No, I haven't.**

**না-বাচকের ব্যবহার কম:** "এখনো করিনি" বোঝাতে সাধারণত present perfect: I **haven't seen** him for a month (✓ বেশি স্বাভাবিক), I haven't been seeing him (কম)। না-বাচক এই tense-এ সাধারণত "ঠিক কতক্ষণ নয়" বোঝাতে: I **haven't been sleeping** well lately (ইদানীং ভালো ঘুম হচ্ছে না)।

**lately / recently:** ইদানীং কোনো কাজ বারবার চলছে: She **has been feeling** tired lately. I **have been thinking** about my future recently.

**কৌশল:** লেখার পরে তিনটে টুকরো গুনে দেখো — have / has, been, -ing। একটাও বাদ গেলে বাক্য ভুল। প্রশ্নে শুধু have / has কর্তার আগে যায়; been আর -ing জায়গা বদলায় না।

**পরীক্ষার ফাঁদ:** কর্তা দূরে থাকলে has / have বাছতে ভুল হয় — The workers of this factory **have** been protesting for a week (workers বহুবচন)। আর সংক্ষেপে he's been লেখা থাকলে সেটা he has been, he is been নয় — is-এর পরে কখনো been বসে না।

**অনুবাদের সময়:** "সে কেন কাঁদছে এতক্ষণ ধরে?" — Why has she been crying for so long?; "ইদানীং আমার ভালো ঘুম হচ্ছে না" — I haven't been sleeping well lately; "তারা কি সারা দিন কাজ করছে?" — Have they been working all day?`,
      rules: [
        { formula: 'have / has + been + V-ing', note: 'তিন টুকরো — have / has, been, -ing।' },
        { formula: 'Have / Has + subject + been + V-ing?', note: 'প্রশ্নে শুধু have / has কর্তার আগে।' },
      ],
      examples: [
        ex('সে এক ঘণ্টা ধরে অপেক্ষা করছে।', 'He has been waiting for an hour.', 'has been + -ing — এই নিয়ম।'),
        ex('তারা কি সারা দিন কাজ করছে?', 'Have they been working all day?', 'Have + কর্তা + been + -ing।'),
        ex('সে এতক্ষণ ধরে কেন কাঁদছে?', 'Why has she been crying for so long?', 'WH + has + কর্তা + been।'),
        ex('ইদানীং আমার ভালো ঘুম হচ্ছে না।', 'I haven\'t been sleeping well lately.', 'not been + -ing — এই নিয়ম।'),
        ex('ইদানীং সে ক্লান্ত বোধ করছে।', 'She has been feeling tired lately.', 'lately — চলছে।'),
        ex('আমরা দু\'বছর ধরে এই প্রকল্পে কাজ করছি।', 'We have been working on this project for two years.', 'have been + -ing — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'তারা কি সারা দিন কাজ করছে?', en: 'Have they been working all day?', note: 'Have + কর্তা + been + -ing।' },
        { bn: 'ইদানীং আমার ভালো ঘুম হচ্ছে না।', en: 'I haven\'t been sleeping well lately.', note: 'not been + -ing — এই নিয়ম।' },
        { bn: 'তুমি কী করছিলে এতক্ষণ?', en: 'What have you been doing all this time?' },
        { bn: 'সে ছ\'মাস ধরে গাড়ি চালানো শিখছে।', en: 'She has been learning to drive for six months.' },
      ],
      rightWrong: [
        { wrong: 'I have waiting for an hour.', right: 'I have been waiting for an hour.', why: 'been বাদ দেওয়া যায় না।' },
        { wrong: 'She been working here since June.', right: 'She has been working here since June.', why: 'has বাদ দেওয়া যায় না।' },
        { wrong: 'He have been studying all night.', right: 'He has been studying all night.', why: 'he — has — এই নিয়ম।' },
      ],
      mistakes: [
        { title: 'been-এর জায়গায় be / being', body: '**He has be studying, They have being playing** — ভুল। have / has-এর পরে সবসময় **been**: He has **been** studying, They have **been** playing।' },
        { title: 'প্রশ্নে been আগে টেনে আনা', body: '**Been you have waiting?** **Have been you waiting?** — ভুল। শুধু have / has কর্তার আগে: **Have you been waiting?**' },
      ],
      realLife: 'অফিসে: **"How long have you been working here?" — "For about three years."** বাড়িতে: **"What have you been doing all evening?"** বন্ধুকে: **"I haven\'t been feeling well lately."**',
      revision: [
        'have / has + been + -ing — এই নিয়ম।',
        'been কখনো বদলায় না।',
        'প্রশ্ন: Have / Has + কর্তা + been + -ing?',
        'lately / recently — ইদানীং চলছে।',
      ],
      items: [
        q('mcq', 1, 'tense.present_perfect_continuous', { prompt: { en: 'She ___ been working here since June.', bn: 'ঠিক সাহায্যকারী বাছো।' }, options: ['have', 'has', 'is'], answer: 1, whyWrong: ['she একজন।', null, 'is been হয় না।'] }, 'since June ধরে কাজ চলছে, আর She একজন, তাই been-এর আগে **has**। যেমন: He has been driving a taxi since 2019.'),
        q('mcq', 1, 'tense.present_perfect_continuous', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I have waiting for you.', 'I have been waiting for you.', 'I been waiting for you.'], answer: 1, whyWrong: ['been লাগবে।', null, 'have লাগবে।'] }, 'অপেক্ষা এতক্ষণ ধরে চলছে, তাই পরপর তিনটে লাগে: **have + been + waiting**; I-এর সঙ্গে have বসে। যেমন: I have been calling you.'),
        q('mcq', 2, 'tense.present_perfect_continuous', { prompt: { bn: '"তারা কি সারা দিন খেলছে?" — কোনটি ঠিক?' }, options: ['Have they been playing all day?', 'Have been they playing all day?', 'Are they been playing all day?'], answer: 0, whyWrong: [null, 'been কর্তার পরে।', 'are been হয় না।'] }, 'প্রশ্ন করতে **Have** কর্তার আগে চলে আসে, তারপর কর্তা, তারপর been + -ing। যেমন: Has she been waiting since noon?'),
        q('mcq', 2, 'tense.present_perfect_continuous', { prompt: { bn: '"ইদানীং সে ভালো পড়াশোনা করছে না।" — কোনটি ঠিক?' }, options: ['He has not been studying well lately.', 'He has been not studying well lately.', 'He is not been studying well lately.'], answer: 0, whyWrong: [null, 'not বসে has-এর পরে।', 'is been হয় না।'] }, 'করছে না বোঝাতে **not** বসে has আর been-এর মাঝখানে, তারপর -ing। যেমন: I have not been sleeping well lately.'),
        q('mcq', 3, 'tense.present_perfect_continuous', { prompt: { en: 'Have you been sleeping?', bn: 'ঠিক ছোট উত্তর কোনটি?' }, options: ['Yes, I have.', 'Yes, I am.', 'Yes, I have been sleeping been.'], answer: 0, whyWrong: [null, 'প্রশ্নে have — উত্তরেও have।', 'এটা অর্থহীন।'] }, 'প্রশ্নের প্রথম শব্দ Have, তাই ছোট উত্তরে শুধু **I have** বসে, been বা sleeping নয়। যেমন: Have you been crying? No, I haven\'t.'),
        q('mcq', 3, 'tense.present_perfect_continuous', { prompt: { en: 'What ___ you been doing all evening?', bn: 'ঠিক শব্দ বাছো।' }, options: ['are', 'have', 'did'], answer: 1, whyWrong: ['are been হয় না।', null, 'did been হয় না।'] }, 'all evening মানে সারা সন্ধে ধরে চলা কাজ, আর কর্তা you, তাই **have** you been doing। যেমন: Where have you been living this year?'),
        q('fill', 1, 'tense.present_perfect_continuous', { prompt: { en: 'We have ___ working on this project for two years.', bn: '"আমরা দু\'বছর ধরে এই প্রকল্পে কাজ করছি।"' }, accept: ['been'] }, 'two years ধরে কাজ চলছে আর শেষে working আছে, তাই have-এর পরে **been**। যেমন: They have been building this bridge for a year.'),
        q('fill', 2, 'tense.present_perfect_continuous', { prompt: { en: 'Why ___ she been crying?', bn: '"সে কেন কাঁদছে (এতক্ষণ ধরে)?"' }, accept: ['has'] }, 'কান্না এতক্ষণ ধরে চলছে, আর she একজন, তাই প্রশ্নে কর্তার আগে **has**। যেমন: Why has he been shouting?'),
        q('order', 2, 'tense.present_perfect_continuous', { prompt: { bn: 'সাজাও: "সে ছ\'মাস ধরে গাড়ি চালানো শিখছে।"' }, answer: ['She', 'has', 'been', 'learning', 'to', 'drive', 'for', 'six', 'months.'] }, 'কর্তা She, তারপর **has been learning**, তারপর কী শিখছে, শেষে কতদিন ধরে (for six months)। যেমন: He has been learning to swim for a year.'),
        q('error', 2, 'tense.present_perfect_continuous', { prompt: TAP, segments: ['My father', 'have been working', 'in the railways for years.'], wrong: 1, fix: 'has been working' }, 'My father একজন মানুষ, তাই have নয়, **has** been working। যেমন: My sister has been teaching for five years.'),
        q('error', 3, 'tense.present_perfect_continuous', { prompt: TAP, segments: ['They have', 'being practising', 'since last month.'], wrong: 1, fix: 'been practising' }, 'have-এর পরে **been** বসে, being নয়; তারপর ক্রিয়ায় -ing। যেমন: We have been waiting since four o\'clock.'),
        q('translate', 2, 'tense.present_perfect_continuous', { prompt: { bn: 'সে ছ\'মাস ধরে গাড়ি চালানো শিখছে।' }, accept: ['She has been learning to drive for six months.', 'He has been learning to drive for six months.', 'She has been learning driving for six months.', 'He has been learning driving for six months.'] }, 'ছ\'মাস আগে শুরু হয়ে এখনো শিখছে, তাই **has been learning**; মোট সময়ের আগে for। যেমন: He has been learning music for a year.'),
        q('translate', 3, 'tense.present_perfect_continuous', { prompt: { bn: 'তুমি কী করছিলে এতক্ষণ?' }, accept: ['What have you been doing all this time?', 'What have you been doing for so long?', 'What have you been doing so long?'] }, 'WH + have + কর্তা + been + -ing।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Present perfect continuous or present perfect', bn: 'Present Perfect Continuous না Present Perfect' },
      minutes: 12,
      concepts: ['tense.present_perfect_continuous_vs_perfect'],
      learn: 'দুটোই অতীত থেকে এখন পর্যন্ত টানা কথা বলে, কিন্তু জোর আলাদা: **perfect continuous** — জোর **কাজের চলমানতা ও সময়ের দৈর্ঘ্যে** (কতক্ষণ ধরে); **present perfect** — জোর **ফলাফল, সংখ্যা বা শেষ হওয়ায়** (কতটা / কয়টা হয়েছে)। I **have been writing** letters all morning (চলছে) — I **have written** five letters (পাঁচটা শেষ)।',
      why: 'পরীক্ষায় "I have been reading three books" বা "I have written letters for two hours" জাতীয় ভুল বাক্য দেওয়া থাকে। সংখ্যা দেখলে present perfect, দৈর্ঘ্য দেখলে perfect continuous — এই এক নিয়মে বেশিরভাগ প্রশ্নের উত্তর মেলে।',
      concept: `বাংলায়ও পার্থক্যটা আছে:
- "আমি সকাল থেকে চিঠি **লিখছি**" — কাজ চলছে → have been writing
- "আমি পাঁচটা চিঠি **লিখেছি**" — পাঁচটা শেষ → have written

প্রশ্নও আলাদা:
- **How long** have you been writing? (কতক্ষণ ধরে?) → continuous
- **How many** letters have you written? (কয়টা?) → perfect`,
      explain: `**পাশাপাশি:**

| present perfect continuous | present perfect |
|---|---|
| জোর — চলমানতা, দৈর্ঘ্য | জোর — ফল, সংখ্যা, শেষ |
| I **have been painting** the room. (এখনো শেষ হয়নি, বা গায়ে রং) | I **have painted** the room. (শেষ, ঘর তৈরি) |
| She **has been cooking** since ten. | She **has cooked** three dishes. |
| **How long** have you been learning English? | **How many** chapters have you finished? |
| I **have been reading** this book for a week. | I **have read** 200 pages. |

**নিয়ম:**
- সংখ্যা / পরিমাণ (three books, 200 pages, twice) → **present perfect**
- দৈর্ঘ্য (for two hours, since morning, all day) + চলমান কাজ → **perfect continuous**
- stative verb (know, have = আছে, be, own) → সবসময় **present perfect**: I **have known** her for years, I **have had** this phone since 2022, She **has been** ill for a week।
- live, work, teach, study — দুটোই চলে, মানে প্রায় এক: I **have lived** / **have been living** here for ten years।

**অস্থায়ী বনাম স্থায়ী ভাব:** I **have been staying** with my aunt (সাময়িক)। I **have lived** in Kolkata all my life (স্থায়ী)।

**কৌশল:** বাক্যে সংখ্যা বা "শেষ" ভাব আছে? → present perfect। কতক্ষণ ধরে, আর কাজ চলছে? → perfect continuous। ক্রিয়াটা stative? → present perfect।

**পরীক্ষার ফাঁদ:** একই বাক্যে দুটো ক্রিয়া থাকলে আলাদা করে বিচার করো — I have been working since morning and I have finished three files। প্রথমটা চলমান কাজ, দ্বিতীয়টা সংখ্যাসহ ফল, তাই একটায় continuous আর অন্যটায় perfect।

**অনুবাদের সময়:** "আমি সকাল থেকে দশটা ফর্ম পূরণ করেছি" — I have filled in ten forms since morning (সংখ্যা); "আমি সকাল থেকে ফর্ম পূরণ করছি" — I have been filling in forms since morning (চলমান)।`,
      rules: [
        { formula: 'number / amount / finished → have / has + V3', note: 'সংখ্যা বা শেষ হওয়া — present perfect।' },
        { formula: 'how long / duration + still going on → have / has been + V-ing', note: 'কতক্ষণ ধরে চলছে — perfect continuous।' },
      ],
      examples: [
        ex('আমি সকাল থেকে চিঠি লিখছি।', 'I have been writing letters since morning.', 'চলছে — continuous।'),
        ex('আমি পাঁচটা চিঠি লিখেছি।', 'I have written five letters.', 'সংখ্যা — perfect।'),
        ex('সে দশটা থেকে রান্না করছে।', 'She has been cooking since ten.', 'দৈর্ঘ্য — continuous।'),
        ex('সে তিনটে পদ রেঁধেছে।', 'She has cooked three dishes.', 'সংখ্যা — perfect।'),
        ex('আমি ২০২২ থেকে এই ফোনটা ব্যবহার করছি।', 'I have had this phone since 2022.', 'have = আছে — perfect।'),
        ex('আমি কিছুদিন মাসির বাড়িতে থাকছি।', 'I have been staying with my aunt for a few days.', 'সাময়িক — continuous।'),
      ],
      translate: [
        { bn: 'আমি সকাল থেকে দশটা ফর্ম পূরণ করেছি।', en: 'I have filled in ten forms since morning.', note: 'সংখ্যা — present perfect।' },
        { bn: 'আমি সকাল থেকে ফর্ম পূরণ করছি।', en: 'I have been filling in forms since morning.', note: 'চলমান — perfect continuous।' },
        { bn: 'তুমি কয়টা অধ্যায় শেষ করেছ?', en: 'How many chapters have you finished?' },
        { bn: 'তুমি কতদিন ধরে ইংরেজি শিখছ?', en: 'How long have you been learning English?' },
      ],
      rightWrong: [
        { wrong: 'I have been reading three books this month.', right: 'I have read three books this month.', why: 'সংখ্যা — present perfect।' },
        { wrong: 'She has been being ill for a week.', right: 'She has been ill for a week.', why: 'be stative — has been — এই নিয়ম।' },
        { wrong: 'How many pages have you been writing?', right: 'How many pages have you written?', why: 'How many — present perfect — এই নিয়ম।' },
      ],
      mistakes: [
        { title: 'সংখ্যার সঙ্গে been + -ing', body: '**I have been drinking four cups of tea. He has been scoring two goals.** — সংখ্যা মানে শেষ হওয়া ফল: **I have drunk four cups of tea. He has scored two goals.**' },
        { title: 'ফলাফল বোঝাতে continuous', body: '"আমি ঘরটা রং করে ফেলেছি, দেখো!" — **I have painted the room** (শেষ)। **I have been painting** বললে বোঝায় কাজ চলছিল, শেষ হয়েছে কিনা অজানা।' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"I have been working as a teacher for three years, and I have taught over 500 students."** অফিসে: **"I have been checking the files all day. I have checked forty so far."**',
      revision: [
        'সংখ্যা / শেষ — present perfect।',
        'কতক্ষণ ধরে চলছে — perfect continuous।',
        'How many — perfect; How long — continuous — এই নিয়ম।',
        'stative verb — সবসময় present perfect।',
      ],
      items: [
        q('mcq', 1, 'tense.present_perfect_continuous_vs_perfect', { prompt: { en: 'I ___ five letters today.', bn: '"আমি আজ পাঁচটা চিঠি লিখেছি।"' }, options: ['have been writing', 'have written', 'am writing'], answer: 1, whyWrong: ['সংখ্যা — continuous নয়।', null, 'সংখ্যা — শেষ হওয়া ফল।'] }, 'কটা চিঠি হয়ে গেছে তা গোনা হচ্ছে (five letters), মানে কাজের ফল; তাই **have written**, -ing নয়। যেমন: I have made three calls today.'),
        q('mcq', 1, 'tense.present_perfect_continuous_vs_perfect', { prompt: { en: 'I ___ letters since morning.', bn: '"আমি সকাল থেকে চিঠি লিখছি।"' }, options: ['have written', 'have been writing', 'write'], answer: 1, whyWrong: ['চলমান কাজ — continuous ভালো।', null, 'since — present indefinite নয়।'] }, 'since morning থেকে চিঠি লেখা এখনো চলছে, সংখ্যা বলা নেই, তাই **have been writing**। যেমন: She has been cleaning since morning.'),
        q('mcq', 2, 'tense.present_perfect_continuous_vs_perfect', { prompt: { en: 'How many chapters ___?', bn: '"তুমি কয়টা অধ্যায় শেষ করেছ?"' }, options: ['have you been finishing', 'have you finished', 'are you finishing'], answer: 1, whyWrong: ['How many — perfect — এই নিয়ম।', null, 'How many — perfect — এই নিয়ম।'] }, 'How many মানে কটা শেষ হয়েছে তার হিসাব, তাই চলমান রূপ নয়, **have you finished**। যেমন: How many pages have you read?'),
        q('mcq', 2, 'tense.present_perfect_continuous_vs_perfect', { prompt: { bn: '"সে এক সপ্তাহ ধরে অসুস্থ।" — কোনটি ঠিক?' }, options: ['She has been being ill for a week.', 'She has been ill for a week.', 'She is ill for a week.'], answer: 1, whyWrong: ['be — -ing নয়।', null, 'for — present perfect — এই নিয়ম।'] }, 'অসুস্থ থাকা একটা অবস্থা, তাই being বসে না; এক সপ্তাহ ধরে চলছে বলে **has been ill**। যেমন: He has been absent for two days.'),
        q('mcq', 3, 'tense.present_perfect_continuous_vs_perfect', { prompt: { bn: '"আমি ঘরটা রং করে ফেলেছি, দেখো কেমন লাগছে!" — কোনটি ঠিক?' }, options: ['I have been painting the room.', 'I have painted the room.', 'I am painting the room.'], answer: 1, whyWrong: ['শেষ হওয়া ফল দেখাচ্ছে — perfect।', null, 'কাজ শেষ, চলছে না।'] }, 'রং করা শেষ, তার ফল দেখতে বলা হচ্ছে, তাই **have painted**। যেমন: I have cleaned the window. Look at it now!'),
        q('mcq', 3, 'tense.present_perfect_continuous_vs_perfect', { prompt: { bn: '"২০২২ থেকে আমার এই ফোনটা আছে।" — কোনটি ঠিক?' }, options: ['I have been having this phone since 2022.', 'I have had this phone since 2022.', 'I am having this phone since 2022.'], answer: 1, whyWrong: ['have = আছে — -ing নয়।', null, 'have = আছে — -ing নয়।'] }, 'এখানে have মানে কাছে থাকা, এটা অবস্থা, তাই -ing হয় না; since 2022-এর সঙ্গে **have had**। যেমন: She has had this bag since May.'),
        q('fill', 1, 'tense.present_perfect_continuous_vs_perfect', { prompt: { en: 'She has ___ three dishes.', bn: '"সে তিনটে পদ রেঁধেছে।" (cook)' }, accept: ['cooked', 'made', 'prepared'] }, 'three dishes, মানে কটা পদ হয়ে গেছে তা বলা হচ্ছে, তাই has-এর পরে ক্রিয়ার তৃতীয় রূপ (V3): **cooked**। যেমন: He has baked two cakes.'),
        q('fill', 2, 'tense.present_perfect_continuous_vs_perfect', { prompt: { en: 'How long have you been ___ English? (learn)', bn: '"তুমি কতদিন ধরে ইংরেজি শিখছ?"' }, accept: ['learning', 'studying'] }, 'have you been-এর পরে চলতে থাকা কাজে -ing বসে, তাই **learning**। যেমন: How long have you been living here?'),
        q('error', 2, 'tense.present_perfect_continuous_vs_perfect', { prompt: TAP, segments: ['I have been reading', 'three novels', 'this month.'], wrong: 0, fix: 'I have read' }, 'three novels গোনা হয়েছে, মানে শেষ হওয়া ফল, তাই I have been reading নয়, **I have read**। যেমন: I have watched two films this week.'),
        q('error', 3, 'tense.present_perfect_continuous_vs_perfect', { prompt: TAP, segments: ['How many cups of tea', 'have you been drinking', 'today?'], wrong: 1, fix: 'have you drunk' }, 'How many cups মানে কত কাপ খাওয়া হয়ে গেছে, তাই -ing নয়, **have you drunk**। যেমন: How many emails have you sent today?'),
        q('correct', 2, 'tense.present_perfect_continuous_vs_perfect', { prompt: { en: 'I have been reading three books this month.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I have read three books this month.'] }, 'three books সংখ্যা বলছে কতটা শেষ হয়েছে, তাই চলমান রূপ নয়, **have read**। যেমন: She has written four letters this week.'),
        q('translate', 2, 'tense.present_perfect_continuous_vs_perfect', { prompt: { bn: 'আমি সকাল থেকে দশটা ফর্ম পূরণ করেছি।' }, accept: ['I have filled in ten forms since morning.', 'I have filled ten forms since morning.', 'I have filled up ten forms since morning.', 'I have filled out ten forms since morning.'] }, 'দশটা ফর্ম পূরণ হয়ে গেছে, সংখ্যা থাকলে ফল বোঝায়, তাই **have filled** (have + V3)। যেমন: I have checked twenty papers since noon.'),
        q('translate', 3, 'tense.present_perfect_continuous_vs_perfect', { prompt: { bn: 'তুমি কতদিন ধরে ইংরেজি শিখছ?' }, accept: ['How long have you been learning English?', 'How long have you been studying English?'] }, 'শেখা আগে শুরু হয়ে এখনো চলছে, তাই **have you been learning**; প্রশ্নে have আসে you-এর আগে। যেমন: How long have you been waiting?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'From Bengali to English, and common traps', bn: 'বাংলা "ধরে / থেকে করছি" থেকে ইংরেজি, আর সাধারণ ফাঁদ' },
      minutes: 12,
      concepts: ['tense.present_perfect_continuous', 'tense.present_perfect_continuous_vs_perfect'],
      learn: 'বাংলার "**… ধরে / … থেকে + -ছি / -ছে**" প্রায় সবসময় present perfect continuous: "দু\'বছর **ধরে** পড়া**চ্ছি**" — I have been teaching for two years। তিনটে ব্যতিক্রম মনে রাখো: (১) ক্রিয়া stative হলে present perfect; (২) সংখ্যা থাকলে present perfect; (৩) না-বাচক "… থেকে করিনি / হয়নি" সাধারণত present perfect: সোমবার থেকে দেখা **হয়নি** — I **haven\'t seen** him since Monday।',
      why: 'অনুবাদে "ধরে / থেকে" শব্দটা চোখ এড়িয়ে গেলেই tense ভুল হয়। আর না-বাচক বাক্যে perfect continuous বসিয়ে ফেলাও খুব চেনা ভুল। এই অংশে বাংলা থেকে ইংরেজি সরাসরি অনুশীলন — যেটা লিখিত পরীক্ষার অনুবাদ প্রশ্নে সবচেয়ে কাজে লাগে।',
      concept: `বাংলায় "ধরে" আর "থেকে" — দুটো ছোট্ট শব্দই tense বদলে দেয়।

- "আমি পড়ছি" → I am studying (এখন)
- "আমি দু'ঘণ্টা **ধরে** পড়ছি" → I **have been studying** for two hours
- "আমি দুপুর **থেকে** পড়ছি" → I **have been studying** since noon

ধরে → **for** (দৈর্ঘ্য), থেকে → **since** (শুরুর বিন্দু) — আর দুটোতেই have / has been + -ing।`,
      explain: `**বাংলা → ইংরেজি ছক:**

| বাংলা | ইংরেজি | উদাহরণ |
|---|---|---|
| … ধরে করছি | have been + -ing + **for** | তিন মাস ধরে জিমে যাচ্ছি — I have been going to the gym **for** three months. |
| … থেকে করছি | have been + -ing + **since** | জানুয়ারি থেকে কোচিং নিচ্ছি — I have been taking coaching **since** January. |
| কতক্ষণ ধরে করছ? | How long have you been + -ing? | কতক্ষণ ধরে দাঁড়িয়ে আছ? — How long have you been standing? |
| … থেকে করিনি / হয়নি | haven't + V3 + since / for | সোমবার থেকে খাইনি — I haven't eaten since Monday. |
| … ধরে চিনি / জানি / আছে | have + V3 (stative) | দশ বছর ধরে চিনি — I have known him for ten years. |

**"আছি / আছে" অবস্থার ক্রিয়া:** "আমি এক ঘণ্টা ধরে বসে আছি" — I **have been sitting** here for an hour; "সে দু'দিন ধরে হাসপাতালে আছে" — He **has been** in hospital for two days (be — stative)।

**"হচ্ছে" দিয়ে:** "সকাল থেকে লোডশেডিং হচ্ছে" — There **has been** a power cut since morning; "দু'দিন ধরে জ্বর হচ্ছে" — I **have had** a fever for two days (have = আছে)।

**কৌশল:** বাংলা বাক্যে "ধরে / থেকে" খুঁজে নাও। পেলে ধরে → for, থেকে → since, আর ক্রিয়া have / has been + -ing। তারপর তিনটে ব্যতিক্রম মিলিয়ে দেখো — stative? সংখ্যা? না-বাচক? যেকোনোটা হলে present perfect।

**পরীক্ষার ফাঁদ:** "He is ill since Sunday" জাতীয় বাক্যে অনেকে has been being ill লেখে — ভুল। be-এর perfect রূপ has been: He **has been** ill since Sunday।`,
      rules: [
        { formula: '… ধরে করছি → have been + V-ing + for · … থেকে করছি → + since', note: 'ধরে — for, থেকে — since, ক্রিয়া have been + -ing।' },
        { formula: 'stative / number / negative → have / has + V3', note: 'চেনা-জানা, সংখ্যা বা না-বাচকে present perfect।' },
      ],
      examples: [
        ex('আমি তিন মাস ধরে জিমে যাচ্ছি।', 'I have been going to the gym for three months.', 'ধরে — for।'),
        ex('আমি জানুয়ারি থেকে কোচিং নিচ্ছি।', 'I have been taking coaching since January.', 'থেকে — since।'),
        ex('সোমবার থেকে আমি কিছু খাইনি।', 'I haven\'t eaten anything since Monday.', 'না-বাচক — present perfect।'),
        ex('সে দু\'দিন ধরে হাসপাতালে আছে।', 'He has been in hospital for two days.', 'be — has been — এই নিয়ম।'),
        ex('দু\'দিন ধরে আমার জ্বর।', 'I have had a fever for two days.', 'have = আছে — present perfect।'),
        ex('সকাল থেকে লোডশেডিং চলছে।', 'There has been a power cut since morning.', 'there has been — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'আমি এক ঘণ্টা ধরে এখানে বসে আছি।', en: 'I have been sitting here for an hour.', note: 'ধরে + বসে আছি — have been sitting।' },
        { bn: 'সোমবার থেকে ওর সঙ্গে দেখা হয়নি।', en: 'I haven\'t seen him since Monday.', note: 'না-বাচক — present perfect।' },
        { bn: 'আমি জানুয়ারি থেকে কোচিং নিচ্ছি।', en: 'I have been taking coaching since January.' },
        { bn: 'তুমি কতক্ষণ ধরে দাঁড়িয়ে আছ?', en: 'How long have you been standing?' },
      ],
      rightWrong: [
        { wrong: 'He is ill since Sunday.', right: 'He has been ill since Sunday.', why: 'since — present perfect (be) — এই নিয়ম।' },
        { wrong: 'I have not been eating since Monday.', right: 'I haven\'t eaten since Monday.', why: 'না-বাচক "থেকে খাইনি" — present perfect।' },
        { wrong: 'I am going to the gym for three months.', right: 'I have been going to the gym for three months.', why: 'ধরে — perfect continuous।' },
      ],
      mistakes: [
        { title: '"ধরে / থেকে" বাদ দিয়ে অনুবাদ', body: '"আমি জানুয়ারি থেকে কোচিং নিচ্ছি" → **I am taking coaching from January** — দুটো ভুল: tense আর from। ঠিক: **I have been taking coaching since January.**' },
        { title: 'be-কে being করে ফেলা', body: '**She has been being absent for a week** — ভুল। be-এর perfect রূপ সরাসরি: **She has been absent for a week.**' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"How long have you been preparing?" — "I have been preparing since 2023."** ডাক্তারকে: **"I have had this pain for a week."** ফোনে: **"I haven\'t heard from you since Diwali!"**',
      revision: [
        'ধরে → for; থেকে → since; ক্রিয়া have been + -ing।',
        'stative (know, be, have = আছে) → present perfect।',
        'না-বাচক "থেকে করিনি" → haven\'t + V3।',
        'from নয় — since।',
      ],
      items: [
        q('mcq', 1, 'tense.present_perfect_continuous', { prompt: { bn: '"আমি তিন মাস ধরে জিমে যাচ্ছি।" — কোনটি ঠিক?' }, options: ['I am going to the gym for three months.', 'I have been going to the gym for three months.', 'I go to the gym since three months.'], answer: 1, whyWrong: ['ধরে — perfect continuous।', null, 'since নয় for, আর tense ভুল।'] }, 'তিন মাস ধরে যাওয়াটা এখনো চলছে, তাই **have been going**, আর কতটা সময় বোঝাতে for। যেমন: She has been learning music for a year.'),
        q('mcq', 1, 'tense.present_perfect_continuous', { prompt: { en: 'I have been taking coaching ___ January.', bn: '"জানুয়ারি থেকে"' }, options: ['from', 'since', 'for'], answer: 1, whyWrong: ['perfect tense-এ from নয়।', null, 'January শুরুর বিন্দু।'] }, 'January হল কাজ শুরুর সময়, তাই থেকে বোঝাতে **since**; বাংলার থেকে দেখে from বসিও না। যেমন: He has been working here since 2020.'),
        q('mcq', 2, 'tense.present_perfect_continuous_vs_perfect', { prompt: { bn: '"সোমবার থেকে আমি ওকে দেখিনি।" — কোনটি সবচেয়ে ভালো?' }, options: ['I haven\'t seen him since Monday.', 'I haven\'t been seeing him since Monday.', 'I am not seeing him since Monday.'], answer: 0, whyWrong: [null, 'না-বাচকে present perfect স্বাভাবিক।', 'since — continuous নয়।'] }, 'সোমবার থেকে এখন পর্যন্ত দেখা হয়নি, তাই since-এর সঙ্গে **haven\'t seen** (haven\'t + V3)। যেমন: I haven\'t called her since Friday.'),
        q('mcq', 2, 'tense.present_perfect_continuous_vs_perfect', { prompt: { bn: '"সে দু\'দিন ধরে হাসপাতালে আছে।" — কোনটি ঠিক?' }, options: ['He is in hospital for two days.', 'He has been in hospital for two days.', 'He has been being in hospital for two days.'], answer: 1, whyWrong: ['for — present perfect — এই নিয়ম।', null, 'be — being হয় না।'] }, 'দু\'দিন ধরে এখনো হাসপাতালে আছে; আছে বোঝাতে be, তাই **has been**, being নয়। যেমন: She has been at home for a week.'),
        q('mcq', 3, 'tense.present_perfect_continuous_vs_perfect', { prompt: { bn: '"দু\'দিন ধরে আমার জ্বর।" — কোনটি ঠিক?' }, options: ['I am having fever for two days.', 'I have had a fever for two days.', 'I have been having a fever since two days.'], answer: 1, whyWrong: ['for — present perfect — এই নিয়ম।', null, 'since নয় for।'] }, 'জ্বর থাকা একটা অবস্থা, তাই have a fever-কে -ing না করে **have had**, আর দু\'দিন ধরে বোঝাতে for। যেমন: He has had a cough for a week.'),
        q('mcq', 3, 'tense.present_perfect_continuous', { prompt: { bn: '"সকাল থেকে লোডশেডিং চলছে।" — কোনটি ঠিক?' }, options: ['There is a power cut since morning.', 'There has been a power cut since morning.', 'There was a power cut since morning.'], answer: 1, whyWrong: ['since — present perfect — এই নিয়ম।', null, 'এখনো চলছে — past নয়।'] }, 'লোডশেডিং সকালে শুরু হয়ে এখনো চলছে, তাই **There has been** ... since। যেমন: There has been heavy traffic since noon.'),
        q('fill', 1, 'tense.present_perfect_continuous', { prompt: { en: 'I have been sitting here ___ an hour.', bn: '"এক ঘণ্টা ধরে"' }, accept: ['for'] }, 'an hour হল কতটা সময়, শুরুর মুহূর্ত নয়, তাই ধরে বোঝাতে **for**। যেমন: We have been walking for two hours.'),
        q('fill', 2, 'tense.present_perfect_continuous_vs_perfect', { prompt: { en: 'He has ___ ill since Sunday.', bn: '"রবিবার থেকে সে অসুস্থ।"' }, accept: ['been'] }, 'রবিবার থেকে এখনো অসুস্থ, আর ill-এর সঙ্গে be লাগে, তাই has-এর পরে **been**। যেমন: She has been busy since morning.'),
        q('error', 2, 'tense.present_perfect_continuous', { prompt: TAP, segments: ['I have been taking', 'coaching', 'from January.'], wrong: 2, fix: 'since January' }, 'January হল শুরুর সময়, তাই from নয়, **since January**। যেমন: I have been living here since March.'),
        q('error', 3, 'tense.present_perfect_continuous_vs_perfect', { prompt: TAP, segments: ['She has been', 'being absent', 'for a week.'], wrong: 1, fix: 'absent' }, 'absent কোনো কাজ নয়, অবস্থা, আর been আগেই আছে; তাই being বাদ: has been **absent**। যেমন: He has been ill for a week.'),
        q('correct', 2, 'tense.present_perfect_continuous', { prompt: { en: 'He is ill since Sunday.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He has been ill since Sunday.'] }, 'since Sunday মানে রবিবার থেকে এখনো অসুস্থ, তাই is নয়, **has been**। যেমন: She has been in Delhi since April.'),
        q('translate', 2, 'tense.present_perfect_continuous', { prompt: { bn: 'আমি এক ঘণ্টা ধরে এখানে বসে আছি।' }, accept: ['I have been sitting here for an hour.', 'I have been sitting here for one hour.'] }, 'এক ঘণ্টা ধরে বসা এখনো চলছে, তাই **have been sitting**, আর সময়ের দৈর্ঘ্যের আগে for। যেমন: I have been standing here for ten minutes.'),
        q('translate', 3, 'tense.present_perfect_continuous_vs_perfect', { prompt: { bn: 'সোমবার থেকে ওর সঙ্গে দেখা হয়নি।' }, accept: ['I haven\'t seen him since Monday.', 'I haven\'t seen her since Monday.', 'I haven\'t met him since Monday.', 'I haven\'t met her since Monday.'] }, 'সোমবার থেকে আজ পর্যন্ত দেখা হয়নি, তাই **haven\'t seen** + since; since থাকলে সাধারণত didn\'t see বলা হয় না। যেমন: I haven\'t met them since June.'),
      ],
    }),
  ],
};
