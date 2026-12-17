'use strict';

/**
 * L3-15 Joining Simple Sentences. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: joining two simple sentences with and / but / so / because, with who / which (relative pronoun), with a
 * participle (Hearing the news, he …; Having finished …), and with too … to / so … that. These are the "joining"
 * questions of the transformation section; compound and complex sentences are taught in depth in L3-16 and L3-17.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-15-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-15',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'দুটো ছোট বাক্যকে এক বাক্যে জোড়া: and / but / so / because দিয়ে, who / which দিয়ে (I met a man. He was blind. → I met a man who was blind.), ক্রিয়ার -ing রূপ দিয়ে (Hearing the news, he cried.), আর too…to / so…that দিয়ে।',
    en: 'Joining two simple sentences with and / but / so / because, who / which, a participle, and too … to / so … that.',
  },
  prerequisites: ['L1-07', 'L3-14'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'And, but, so, because', bn: 'And, but, so, because দিয়ে জোড়া' },
      minutes: 12,
      concepts: ['join.conjunctions'],
      learn: 'দুটো ছোট বাক্যের মধ্যে কী সম্পর্ক, সেটা দেখে জোড়ার শব্দ বাছো। **যোগ** → **and**; **উল্টো** → **but**; **ফল** → **so**; **কারণ** → **because**। It was raining. We stayed home. → It was raining, **so** we stayed home. / We stayed home **because** it was raining. দুটো বাক্যের অর্থ এক — শুধু কোনটা আগে বসবে, তাতে জোড়ার শব্দ বদলায়।',
      why: 'শুধু ছোট ছোট বাক্যে লেখা — "I was ill. I did not go. I stayed home." — একঘেয়ে আর শিশুসুলভ। পরীক্ষার transformation অংশে "Join the sentences" প্রশ্ন প্রায় প্রতি বছর থাকে। বাঙালি ছাত্রছাত্রীরা "Because it was raining, so we stayed home" লেখে — বাংলার "যেহেতু…তাই" থেকে — যা ইংরেজিতে ভুল।',
      concept: `**সম্পর্ক → জোড়ার শব্দ:**
| সম্পর্ক | শব্দ | উদাহরণ |
|---|---|---|
| যোগ (আর) | and | He is poor **and** honest. |
| উল্টো (কিন্তু) | but | He is poor **but** honest. |
| ফল (তাই) | so | I was ill, **so** I didn't go. |
| কারণ (কারণ) | because | I didn't go **because** I was ill. |

**so বনাম because — একই অর্থ, উল্টো ক্রম:**
কারণ আগে → **so** → ফল
ফল আগে → **because** → কারণ`,
      explain: `**দুটো জোড়ার শব্দ একসঙ্গে নয়:**
| ✗ ভুল | ✓ ঠিক |
|---|---|
| Because it rained, so we stayed home. | **Because** it rained, we stayed home. |
| Although he is poor, but he is honest. | **Although** he is poor, he is honest. |

বাংলায় "যেহেতু…তাই", "যদিও…তবুও" জোড়ায় আসে; ইংরেজিতে **একটাই** শব্দ।

**কর্তা এক হলে দ্বিতীয়টা বাদ দেওয়া যায় (and / but-এর পরে):**
- He came. He sat down. → He came **and** sat down.
- She is poor. She is happy. → She is poor **but** happy.

**কমা:** দুটো সম্পূর্ণ বাক্য and / but / so দিয়ে জুড়লে সাধারণত so আর but-এর আগে কমা: It was late, **so** we left. because শুরুতে বসলে প্রথম অংশের পরে কমা: **Because** it was late, we left.

**and দিয়ে না-বাচক যোগ — nor / and…not:** He didn't come, **and** he didn't call. / He neither came **nor** called. (L1-07)

**মনে রাখার উপায়:** দুটো বাক্য পাশাপাশি রেখে আগে ভাবো — দ্বিতীয় বাক্যটা প্রথমটার কী হয়? যোগ, উল্টো, ফল, না কারণ? সেই উত্তরই শব্দটা দেবে।

**পরীক্ষার ফাঁদ:** "He worked hard. He failed." — সম্পর্ক উল্টো, তাই **but**: He worked hard **but** failed. (and দিলে অর্থ হারিয়ে যায়।)`,
      rules: [
        { formula: 'and (addition) · but (contrast) · so (result) · because (reason)', note: 'দুটো বাক্যের সম্পর্ক দেখে শব্দ বাছো।' },
        { formula: 'one joining word only: Because …, … (not: Because …, so …)', note: 'বাংলার "যেহেতু…তাই" ইংরেজিতে একটা শব্দ।' },
      ],
      examples: [
        ex('বৃষ্টি পড়ছিল, তাই আমরা বাড়িতে রইলাম।', 'It was raining, so we stayed at home.', 'ফল — so।'),
        ex('বৃষ্টি পড়ছিল বলে আমরা বাড়িতে রইলাম।', 'We stayed at home because it was raining.', 'কারণ — because।'),
        ex('সে গরিব কিন্তু সৎ।', 'He is poor but honest.', 'উল্টো — but।'),
        ex('সে এল আর বসল।', 'He came and sat down.', 'কর্তা এক — দ্বিতীয়বার বাদ।'),
        ex('সে খুব খেটেছিল, কিন্তু ফেল করল।', 'He worked hard but failed.', 'অপ্রত্যাশিত ফল — but।'),
        ex('যেহেতু দেরি হয়েছিল, আমরা চলে গেলাম।', 'Because it was late, we left.', 'because শুরুতে — so নয়।'),
      ],
      translate: [
        { bn: 'যেহেতু দেরি হয়েছিল, তাই আমরা চলে গেলাম।', en: 'Because it was late, we left.', literal: 'Because it was late, so we left.', note: 'একটাই জোড়ার শব্দ।' },
        { bn: 'আমি অসুস্থ ছিলাম, তাই যাইনি।', en: 'I was ill, so I didn\'t go.', note: 'কারণ আগে — so।' },
        { bn: 'সে গরিব কিন্তু সৎ।', en: 'He is poor but honest.' },
        { bn: 'সে খুব খেটেছিল, কিন্তু ফেল করল।', en: 'He worked hard but failed.' },
      ],
      rightWrong: [
        { wrong: 'Because it was raining, so we stayed home.', right: 'Because it was raining, we stayed home.', why: 'because আর so একসঙ্গে নয়।' },
        { wrong: 'He worked hard and he failed.', right: 'He worked hard but failed.', why: 'উল্টো সম্পর্ক — but।' },
        { wrong: 'I was hungry because I ate.', right: 'I was hungry, so I ate.', why: 'খিদে কারণ, খাওয়া ফল — so।' },
      ],
      mistakes: [
        { title: '"যেহেতু…তাই" দুটো শব্দেই', body: '**Since he was late, so he missed the train.** ভুল — **Since he was late, he missed the train।** অথবা **He was late, so he missed the train।**' },
        { title: 'সব জায়গায় and', body: 'সম্পর্ক যা-ই হোক, **and** দিয়ে জুড়লে অর্থ ঝাপসা হয়। উল্টো হলে but, ফল হলে so।' },
      ],
      realLife: 'ছুটির দরখাস্তে: **"I was suffering from fever, so I could not attend the office. I have recovered now and I will join tomorrow."**',
      revision: [
        'যোগ — and; উল্টো — but; ফল — so; কারণ — because।',
        'কারণ আগে হলে so, ফল আগে হলে because।',
        'Because…, so… — দুটো একসঙ্গে নয়।',
        'কর্তা এক হলে দ্বিতীয়বার বাদ দেওয়া যায়।',
      ],
      items: [
        q('mcq', 1, 'join.conjunctions', { prompt: { en: 'It was raining, ___ we stayed at home.', bn: 'ঠিক শব্দ বাছো।' }, options: ['because', 'so', 'but'], answer: 1, whyWrong: ['বৃষ্টি কারণ, আগেই বসেছে — so।', null, 'উল্টো সম্পর্ক নয়।'] }, 'কারণ আগে, ফল পরে — so।'),
        q('mcq', 1, 'join.conjunctions', { prompt: { en: 'The room was small ___ very clean.', bn: '"ঘরটা ছোট কিন্তু খুব পরিষ্কার ছিল।"' }, options: ['and', 'but', 'so'], answer: 1, whyWrong: ['উল্টো ভাব — but।', null, 'ফল নয়।'] }, 'উল্টো — but।'),
        q('mcq', 2, 'join.conjunctions', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Because it was late, so we left.', 'Because it was late, we left.', 'Because it was late, but we left.'], answer: 1, whyWrong: ['because আর so একসঙ্গে নয়।', null, 'দুটো জোড়ার শব্দ।'] }, 'একটাই জোড়ার শব্দ।'),
        q('mcq', 2, 'join.conjunctions', { prompt: { en: 'I didn\'t go to the office ___ I was ill.', bn: 'ঠিক শব্দ বাছো।' }, options: ['so', 'because', 'and'], answer: 1, whyWrong: ['ফল আগে বসেছে — because।', null, 'কারণ বোঝাতে because।'] }, 'ফল আগে, কারণ পরে — because।'),
        q('mcq', 3, 'join.conjunctions', { prompt: { en: 'He worked hard. He failed.', bn: 'ঠিকভাবে জোড়া কোনটি?' }, options: ['He worked hard so he failed.', 'He worked hard but failed.', 'He worked hard because he failed.'], answer: 1, whyWrong: ['খাটুনি ফেলের কারণ নয়।', null, 'অর্থ উল্টে যায়।'] }, 'অপ্রত্যাশিত ফল — but।'),
        q('mcq', 3, 'join.conjunctions', { prompt: { en: 'I was hungry. I ate a banana.', bn: 'ঠিকভাবে জোড়া কোনটি?' }, options: ['I was hungry because I ate a banana.', 'I was hungry, so I ate a banana.', 'I was hungry but I ate a banana.'], answer: 1, whyWrong: ['কলা খাওয়া খিদের কারণ নয়।', null, 'উল্টো সম্পর্ক নেই।'] }, 'খিদে কারণ — so ফল।'),
        q('fill', 1, 'join.conjunctions', { prompt: { en: 'He came ___ sat down.', bn: '"সে এল আর বসল।"' }, accept: ['and'] }, 'যোগ — and।'),
        q('fill', 2, 'join.conjunctions', { prompt: { en: 'We stayed at home ___ it was raining.', bn: '"বৃষ্টি পড়ছিল বলে আমরা বাড়িতে রইলাম।"' }, accept: ['because', 'as', 'since'] }, 'কারণ — because।'),
        q('error', 2, 'join.conjunctions', { prompt: TAP, segments: ['Since he was late,', 'so he', 'missed the train.'], wrong: 1, fix: 'he' }, 'since আর so একসঙ্গে নয়।'),
        q('error', 3, 'join.conjunctions', { prompt: TAP, segments: ['She studied very hard', 'and', 'she could not pass.'], wrong: 1, fix: 'but' }, 'উল্টো ফল — but।'),
        q('correct', 2, 'join.conjunctions', { prompt: { en: 'Because I was tired, so I went to bed early.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Because I was tired, I went to bed early.', 'I was tired, so I went to bed early.', 'I went to bed early because I was tired.'] }, 'একটাই জোড়ার শব্দ।'),
        q('build', 2, 'join.conjunctions', { prompt: { bn: 'দুটো বাক্য so দিয়ে জোড়ো: "The shop was closed. We came back."' }, words: ['the shop', 'was closed', 'so', 'we', 'came back'], accept: ['The shop was closed, so we came back.'] }, 'কারণ আগে — so।'),
        q('translate', 3, 'join.conjunctions', { prompt: { bn: 'আমি অসুস্থ ছিলাম, তাই অফিসে যাইনি।' }, accept: ['I was ill, so I didn\'t go to the office.', 'I was sick, so I didn\'t go to the office.', 'I was ill, so I did not go to office.', 'I didn\'t go to the office because I was ill.', 'I didn\'t go to the office because I was sick.', 'Because I was ill, I didn\'t go to the office.', 'As I was ill, I didn\'t go to the office.', 'I was unwell, so I didn\'t go to the office.'] }, 'কারণ আগে — so; ফল আগে — because।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Joining with who and which', bn: 'Who আর which দিয়ে জোড়া' },
      minutes: 12,
      concepts: ['join.who_which'],
      learn: 'দুটো বাক্যে একই মানুষ বা জিনিসের কথা থাকলে দ্বিতীয় বাক্যের সর্বনাম (he, she, it, they) মুছে **who** (মানুষ) বা **which** (জিনিস / প্রাণী) বসিয়ে জুড়ে দাও: I met a man. **He** was blind. → I met a man **who** was blind. This is the pen. I bought **it** yesterday. → This is the pen **which** I bought yesterday. who / which বসে ঠিক সেই বিশেষ্যর **পরে**, যার কথা বলছে।',
      why: 'বাংলায় এই কাজ করে "যে…সে" বা "-ওয়ালা / -টা": "যে লোকটা অন্ধ ছিল তার সঙ্গে দেখা হল"। অনুবাদে ছাত্রছাত্রীরা লেখে "I met a man who he was blind" (সর্বনাম না মুছে) বা "the pen which I bought it" — খুব চেনা ভুল। পরীক্ষার joining প্রশ্নে who / which সবচেয়ে বেশি আসে, আর লেখায় একঘেয়ে ছোট বাক্য এড়াতে এটা খুব কাজের।',
      concept: `**তিন ধাপে জোড়া:**
1. দুই বাক্যে একই জিনিস খোঁজো: a man / **He**
2. দ্বিতীয় বাক্যের সর্বনাম (He) মুছে who / which বসাও।
3. সেই অংশটা বিশেষ্যর **ঠিক পরে** রাখো।

| দুই বাক্য | জোড়া |
|---|---|
| I met a man. He was blind. | I met a man **who** was blind. |
| The boy is my cousin. He won the prize. | The boy **who** won the prize is my cousin. |
| This is the pen. I bought it yesterday. | This is the pen **which** I bought yesterday. |

**মানুষ → who; জিনিস, প্রাণী → which; দুটোতেই চলে → that।**`,
      explain: `**সর্বনাম মোছা বাধ্যতামূলক:**
| ✗ | ✓ |
|---|---|
| I met a man who **he** was blind. | I met a man who was blind. |
| This is the pen which I bought **it**. | This is the pen which I bought. |
who / which নিজেই he / it-এর কাজ করছে, তাই আবার সর্বনাম বসালে দু'বার হয়ে যায়।

**মাঝখানে ঢোকানো — কর্তার কথা হলে:**
The boy is my cousin. **He** won the prize.
→ The boy **who won the prize** is my cousin. (who-অংশ the boy-র ঠিক পরে, তারপর মূল ক্রিয়া is)

**whose — কার:**
I know a girl. **Her** father is a doctor. → I know a girl **whose** father is a doctor.

**whom — কাকে (আনুষ্ঠানিক):**
The man was kind. I met **him**. → The man **whom** I met was kind. (কথ্যে who / that, বা বাদও দেওয়া যায়: The man I met was kind.)

**ক্রিয়া মেলাও আগের বিশেষ্যর সঙ্গে:**
- a boy who **lives** here (boy একবচন)
- the boys who **live** here (boys বহুবচন)

**মনে রাখার উপায়:** who / which = "যে / যা"; সে আগের বিশেষ্যর সঙ্গে আঠার মতো লেগে থাকে, আর পরের বাক্যের he / it-কে সরিয়ে দেয়।

**পরীক্ষার ফাঁদ:** "The book which you gave me it is useful." — it বাড়তি: **The book which you gave me is useful.**`,
      rules: [
        { formula: 'noun + who / which + rest (pronoun removed)', note: 'মানুষে who, জিনিসে which; he / it মুছে দাও।' },
        { formula: 'whose + noun (কার) · whom (কাকে, formal)', note: 'মালিকানায় whose; কর্মে whom।' },
      ],
      examples: [
        ex('আমার একজন লোকের সঙ্গে দেখা হল যিনি অন্ধ ছিলেন।', 'I met a man who was blind.', 'মানুষ — who।'),
        ex('যে ছেলেটা পুরস্কার জিতেছে সে আমার খুড়তুতো ভাই।', 'The boy who won the prize is my cousin.', 'who-অংশ মাঝখানে।'),
        ex('এই সেই পেন যেটা কাল কিনেছি।', 'This is the pen which I bought yesterday.', 'জিনিস — which, it মোছা।'),
        ex('আমি একটা মেয়েকে চিনি যার বাবা ডাক্তার।', 'I know a girl whose father is a doctor.', 'কার — whose।'),
        ex('যে গাড়িটা খারাপ হয়েছে সেটা আমার কাকার।', 'The car which broke down is my uncle\'s.', 'which-অংশ মাঝখানে।'),
        ex('এখানে যে ছেলেরা থাকে তারা ছাত্র।', 'The boys who live here are students.', 'বহুবচন — live।'),
      ],
      translate: [
        { bn: 'এই সেই পেন যেটা কাল কিনেছি।', en: 'This is the pen which I bought yesterday.', literal: 'This is the pen which I bought it yesterday.', note: 'it মুছে দাও।' },
        { bn: 'যে ছেলেটা পুরস্কার জিতেছে সে আমার খুড়তুতো ভাই।', en: 'The boy who won the prize is my cousin.', note: 'who-অংশ the boy-র ঠিক পরে।' },
        { bn: 'আমি একটা মেয়েকে চিনি যার বাবা ডাক্তার।', en: 'I know a girl whose father is a doctor.' },
        { bn: 'তুমি যে বইটা দিয়েছিলে সেটা খুব কাজের।', en: 'The book which you gave me is very useful.' },
      ],
      rightWrong: [
        { wrong: 'I met a man who he was blind.', right: 'I met a man who was blind.', why: 'who-র পরে he বাড়তি।' },
        { wrong: 'This is the pen which I bought it.', right: 'This is the pen which I bought.', why: 'which-এর পরে it বাড়তি।' },
        { wrong: 'I know a girl who her father is a doctor.', right: 'I know a girl whose father is a doctor.', why: 'কার — whose।' },
      ],
      mistakes: [
        { title: 'সর্বনাম রেখে দেওয়া', body: '**The book which you gave me it is useful.** — বাংলার "যেটা…সেটা" থেকে দুটো সর্বনাম আসে। ইংরেজিতে শুধু **which**: **The book which you gave me is useful।**' },
        { title: 'মানুষে which', body: '**The teacher which teaches us English…** ভুল — মানুষ হলে **who**: **The teacher who teaches us English…**' },
      ],
      realLife: 'পরিচয় দিতে: **"Mr Roy, who teaches us Mathematics, is also our class teacher. He lives in a house which is near the school."**',
      revision: [
        'মানুষ — who; জিনিস — which; দুটোতেই — that।',
        'দ্বিতীয় বাক্যের he / it মুছে দাও।',
        'who / which-অংশ বিশেষ্যর ঠিক পরে।',
        'কার — whose; কাকে — whom।',
      ],
      items: [
        q('mcq', 1, 'join.who_which', { prompt: { en: 'I met a man. He was blind.', bn: 'ঠিকভাবে জোড়া কোনটি?' }, options: ['I met a man who he was blind.', 'I met a man who was blind.', 'I met a man which was blind.'], answer: 1, whyWrong: ['he বাড়তি।', null, 'মানুষ — who।'] }, 'মানুষ — who, he মোছা।'),
        q('mcq', 1, 'join.who_which', { prompt: { en: 'This is the pen ___ I bought yesterday.', bn: 'ঠিক শব্দ বাছো।' }, options: ['who', 'which', 'whose'], answer: 1, whyWrong: ['পেন জিনিস।', null, 'কার নয়।'] }, 'জিনিস — which।'),
        q('mcq', 2, 'join.who_which', { prompt: { en: 'I know a girl. Her father is a doctor.', bn: 'ঠিকভাবে জোড়া কোনটি?' }, options: ['I know a girl who her father is a doctor.', 'I know a girl whose father is a doctor.', 'I know a girl which father is a doctor.'], answer: 1, whyWrong: ['her বাড়তি, কার — whose।', null, 'কার — whose।'] }, 'কার — whose।'),
        q('mcq', 2, 'join.who_which', { prompt: { en: 'The boy is my cousin. He won the prize.', bn: 'ঠিকভাবে জোড়া কোনটি?' }, options: ['The boy is my cousin who won the prize.', 'The boy who won the prize is my cousin.', 'The boy who he won the prize is my cousin.'], answer: 1, whyWrong: ['who-অংশ the boy-র ঠিক পরে বসা ভালো।', null, 'he বাড়তি।'] }, 'who-অংশ বিশেষ্যর ঠিক পরে।'),
        q('mcq', 3, 'join.who_which', { prompt: { en: 'The boys who ___ here are students.', bn: 'ঠিক রূপ বাছো।' }, options: ['lives', 'live', 'living'], answer: 1, whyWrong: ['boys বহুবচন।', null, 'ক্রিয়া চাই।'] }, 'আগের বিশেষ্য বহুবচন — live।'),
        q('mcq', 3, 'join.who_which', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The book which you gave me it is useful.', 'The book which you gave me is useful.', 'The book who you gave me is useful.'], answer: 1, whyWrong: ['it বাড়তি।', null, 'বই জিনিস — which।'] }, 'which — সর্বনাম ছাড়া।'),
        q('fill', 1, 'join.who_which', { prompt: { en: 'The teacher ___ teaches us English is very kind.', bn: 'ঠিক শব্দ বসাও।' }, accept: ['who', 'that'] }, 'মানুষ — who।'),
        q('fill', 2, 'join.who_which', { prompt: { en: 'The car ___ broke down is my uncle\'s.', bn: 'ঠিক শব্দ বসাও।' }, accept: ['which', 'that'] }, 'জিনিস — which।'),
        q('error', 2, 'join.who_which', { prompt: TAP, segments: ['The teacher', 'which teaches us', 'is very strict.'], wrong: 1, fix: 'who teaches us' }, 'মানুষ — who।'),
        q('error', 3, 'join.who_which', { prompt: TAP, segments: ['This is the house', 'which my father built it', 'in 1990.'], wrong: 1, fix: 'which my father built' }, 'which-এর পরে it বাড়তি।'),
        q('correct', 2, 'join.who_which', { prompt: { en: 'I met a man who he was blind.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I met a man who was blind.', 'I met a blind man.'] }, 'who-র পরে he নয়।'),
        q('build', 2, 'join.who_which', { prompt: { bn: 'which দিয়ে জোড়ো: "This is the bag. I bought it in Kolkata."' }, words: ['this is', 'the bag', 'which', 'I bought', 'in Kolkata'], accept: ['This is the bag which I bought in Kolkata.', 'This is the bag that I bought in Kolkata.'] }, 'it মুছে which।'),
        q('translate', 3, 'join.who_which', { prompt: { bn: 'যে ছেলেটা পুরস্কার জিতেছে সে আমার খুড়তুতো ভাই।' }, accept: ['The boy who won the prize is my cousin.', 'The boy who has won the prize is my cousin.', 'The boy that won the prize is my cousin.', 'The boy who won the award is my cousin.', 'The boy who has won the award is my cousin.', 'The boy who won the prize is my cousin brother.'] }, 'who-অংশ বিশেষ্যর ঠিক পরে।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Joining with a participle', bn: 'ক্রিয়ার -ing রূপ দিয়ে জোড়া' },
      minutes: 12,
      concepts: ['join.participle'],
      learn: 'দুটো বাক্যের **কর্তা একই** হলে, প্রথম কাজটাকে **-ing** রূপে ছোট করে শুরুতে বসানো যায়: He heard the news. He began to cry. → **Hearing** the news, he began to cry. (খবরটা শুনে সে কাঁদতে লাগল।) প্রথম কাজ শেষ হওয়ার পরে দ্বিতীয়টা হলে **Having + V3**: **Having finished** his work, he went home. (কাজ শেষ করে সে বাড়ি গেল।) বাংলার "শুনে", "দেখে", "শেষ করে" — ঠিক এই ছাঁচ।',
      why: 'বাংলায় "খবরটা শুনে", "বাঘ দেখে" — এই অসমাপিকা ক্রিয়া খুব স্বাভাবিক, আর ইংরেজিতেও এর সুন্দর রূপ আছে। পরীক্ষার "Join using a participle" প্রশ্নে এটা নিয়মিত আসে। কিন্তু সবচেয়ে বড় ফাঁদ — দুটো কর্তা আলাদা হলে এই ছাঁচ চলে না: "Walking on the road, a dog bit me" মানে কুকুরটা রাস্তায় হাঁটছিল!',
      concept: `**শর্ত: দুটো বাক্যের কর্তা এক।**

| দুই বাক্য | জোড়া | বাংলা |
|---|---|---|
| He heard the news. He cried. | **Hearing** the news, he cried. | খবরটা শুনে সে কাঁদল। |
| She saw the tiger. She ran away. | **Seeing** the tiger, she ran away. | বাঘ দেখে সে পালাল। |
| He finished the work. He went home. | **Having finished** the work, he went home. | কাজ শেষ করে সে বাড়ি গেল। |

- একসঙ্গে / ঠিক পরপর → **V-ing**
- প্রথমটা পুরো শেষ হওয়ার পরে → **Having + V3**`,
      explain: `**ধাপ:**
1. দুটো কর্তা মিলিয়ে দেখো — এক কি না।
2. প্রথম বাক্যের কর্তা মুছে ক্রিয়াকে -ing করো (বা Having + V3)।
3. তারপর কমা, তারপর দ্বিতীয় বাক্য পুরোটা — কর্তাসহ।

**উদাহরণ:**
- The boy saw his mother. He ran to her. → **Seeing** his mother, the boy ran to her.
- She opened the door. She saw a snake. → **Opening** the door, she saw a snake.
- I have read the book. I returned it. → **Having read** the book, I returned it.

**কর্তা আলাদা হলে — ভুল (dangling participle):**
| ✗ | কেন | ✓ |
|---|---|---|
| Walking on the road, a dog bit me. | কুকুর হাঁটছিল? | **While I was walking** on the road, a dog bit me. |
| Reaching the station, the train had left. | ট্রেন পৌঁছল? | **When we reached** the station, the train had left. |

এই ভুলের বিস্তারিত L4-07-এ।

**না-বাচক — Not + -ing:** He did not know the way. He asked a policeman. → **Not knowing** the way, he asked a policeman.

**মনে রাখার উপায়:** -ing অংশের "কাজটা কে করল?" — উত্তর যেন কমার পরের প্রথম শব্দ (কর্তা) হয়।

**পরীক্ষার ফাঁদ:** "Having finish the work, he left." — Having-এর পরে V3: **Having finished**।`,
      rules: [
        { formula: 'V-ing …, subject + verb … (same subject)', note: 'একই কর্তা — প্রথম কাজ -ing।' },
        { formula: 'Having + V3 …, subject + verb …', note: 'প্রথম কাজ পুরো শেষ হওয়ার পরে দ্বিতীয়টা।' },
        { formula: 'Not + V-ing …, …', note: 'না-বাচকে not আগে।' },
      ],
      examples: [
        ex('খবরটা শুনে সে কাঁদতে লাগল।', 'Hearing the news, he began to cry.', 'একই কর্তা — -ing।'),
        ex('বাঘ দেখে সে পালিয়ে গেল।', 'Seeing the tiger, she ran away.', 'দেখে — seeing।'),
        ex('কাজ শেষ করে সে বাড়ি গেল।', 'Having finished his work, he went home.', 'শেষ করে — having + V3।'),
        ex('মাকে দেখে ছেলেটা ছুটে গেল।', 'Seeing his mother, the boy ran to her.', 'কর্তা কমার পরে।'),
        ex('পথ না জেনে সে একজন পুলিশকে জিজ্ঞেস করল।', 'Not knowing the way, he asked a policeman.', 'না-বাচক — not + -ing।'),
        ex('রাস্তায় হাঁটার সময় একটা কুকুর আমাকে কামড়াল।', 'While I was walking on the road, a dog bit me.', 'কর্তা আলাদা — -ing ছাঁচ নয়।'),
      ],
      translate: [
        { bn: 'খবরটা শুনে সে কাঁদতে লাগল।', en: 'Hearing the news, he began to cry.', note: 'একই কর্তা — -ing শুরুতে।' },
        { bn: 'রাস্তায় হাঁটার সময় একটা কুকুর আমাকে কামড়াল।', en: 'While I was walking on the road, a dog bit me.', literal: 'Walking on the road, a dog bit me.', note: 'কর্তা আলাদা — -ing দিলে মনে হয় কুকুর হাঁটছিল।' },
        { bn: 'কাজ শেষ করে সে বাড়ি গেল।', en: 'Having finished his work, he went home.' },
        { bn: 'পথ না জেনে সে একজন পুলিশকে জিজ্ঞেস করল।', en: 'Not knowing the way, he asked a policeman.' },
      ],
      rightWrong: [
        { wrong: 'Walking on the road, a dog bit me.', right: 'While I was walking on the road, a dog bit me.', why: 'কর্তা আলাদা — -ing ছাঁচ চলে না।' },
        { wrong: 'Having finish the work, he left.', right: 'Having finished the work, he left.', why: 'having-এর পরে V3।' },
        { wrong: 'Hearing the news, the tears came to his eyes.', right: 'Hearing the news, he burst into tears.', why: 'খবর শুনেছে মানুষটা — সে-ই কর্তা।' },
      ],
      mistakes: [
        { title: 'কর্তা না মিলিয়ে -ing', body: '**Reaching the station, the train had left.** — মনে হয় ট্রেন স্টেশনে পৌঁছেছে! ঠিক: **When we reached the station, the train had left।**' },
        { title: 'দ্বিতীয় বাক্যে কর্তা বাদ', body: '**Seeing the tiger, ran away.** ভুল — কমার পরে কর্তা চাই: **Seeing the tiger, she ran away।**' },
      ],
      realLife: 'ঘটনার বিবরণে: **"Hearing a loud noise, the villagers rushed out. Seeing the fire, they called the fire brigade. Having put out the fire, the firemen left."**',
      revision: [
        'কর্তা এক হলে প্রথম কাজ -ing করে শুরুতে।',
        'আগে শেষ হলে Having + V3।',
        'কমার পরে কর্তা — যে -ing কাজটা করেছে।',
        'কর্তা আলাদা হলে while / when দিয়ে লেখো।',
      ],
      items: [
        q('mcq', 1, 'join.participle', { prompt: { en: 'He heard the news. He began to cry.', bn: 'ঠিকভাবে জোড়া কোনটি?' }, options: ['Hearing the news, he began to cry.', 'Heard the news, he began to cry.', 'Hearing the news, began to cry.'], answer: 0, whyWrong: [null, 'V2 নয়, -ing।', 'কমার পরে কর্তা চাই।'] }, 'একই কর্তা — -ing শুরুতে।'),
        q('mcq', 1, 'join.participle', { prompt: { bn: '"বাঘ দেখে সে পালিয়ে গেল।" — কোনটি?' }, options: ['Seeing the tiger, she ran away.', 'Saw the tiger, she ran away.', 'Seeing the tiger, ran away she.'], answer: 0, whyWrong: [null, 'V2 নয়।', 'ক্রম ভুল।'] }, 'দেখে — seeing।'),
        q('mcq', 2, 'join.participle', { prompt: { en: 'He finished his work. Then he went home.', bn: 'ঠিকভাবে জোড়া কোনটি?' }, options: ['Having finish his work, he went home.', 'Having finished his work, he went home.', 'Finished his work, he went home.'], answer: 1, whyWrong: ['having-এর পরে V3।', null, 'having নেই।'] }, 'আগে শেষ — having + V3।'),
        q('mcq', 2, 'join.participle', { prompt: { bn: '"পথ না জেনে সে পুলিশকে জিজ্ঞেস করল।" — কোনটি?' }, options: ['Knowing not the way, he asked a policeman.', 'Not knowing the way, he asked a policeman.', 'Not know the way, he asked a policeman.'], answer: 1, whyWrong: ['not আগে বসে।', null, '-ing লাগে।'] }, 'না-বাচক — not + -ing।'),
        q('mcq', 3, 'join.participle', { prompt: { bn: 'কোন বাক্যটি ভুল (কর্তা মেলেনি)?' }, options: ['Opening the door, she saw a snake.', 'Walking on the road, a dog bit me.', 'Seeing his mother, the boy smiled.'], answer: 1, whyWrong: ['কর্তা she — মিলেছে।', null, 'কর্তা the boy — মিলেছে।'] }, 'কুকুর হাঁটছিল না — কর্তা মেলেনি।'),
        q('mcq', 3, 'join.participle', { prompt: { bn: '"আমরা স্টেশনে পৌঁছে দেখলাম ট্রেন চলে গেছে।" — কোনটি ঠিক?' }, options: ['Reaching the station, the train had left.', 'When we reached the station, the train had left.', 'Reaching the station, had left the train.'], answer: 1, whyWrong: ['মনে হয় ট্রেন পৌঁছেছে।', null, 'অর্থহীন।'] }, 'কর্তা আলাদা — when দিয়ে।'),
        q('fill', 1, 'join.participle', { prompt: { en: '___ the tiger, the boy ran away. (see)', bn: '"বাঘ দেখে ছেলেটা পালাল।"' }, accept: ['Seeing', 'On seeing'] }, 'দেখে — seeing।'),
        q('fill', 2, 'join.participle', { prompt: { en: 'Having ___ the book, I returned it to the library. (read)', bn: '"বইটা পড়ে শেষ করে লাইব্রেরিতে ফেরত দিলাম।"' }, accept: ['read', 'finished'] }, 'having-এর পরে V3।'),
        q('error', 2, 'join.participle', { prompt: TAP, segments: ['Having', 'complete the form,', 'he submitted it.'], wrong: 1, fix: 'completed the form,' }, 'having-এর পরে V3।'),
        q('error', 3, 'join.participle', { prompt: TAP, segments: ['Seeing the police,', 'ran away', 'the thief.'], wrong: 1, fix: 'the thief ran away' }, 'কমার পরে কর্তা, তারপর ক্রিয়া।'),
        q('correct', 2, 'join.participle', { prompt: { en: 'Heard the news, he cried.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Hearing the news, he cried.', 'On hearing the news, he cried.', 'Having heard the news, he cried.'] }, 'শুনে — hearing।'),
        q('build', 2, 'join.participle', { prompt: { bn: '-ing দিয়ে জোড়ো: "She opened the door. She saw a snake."' }, words: ['opening', 'the door', 'she', 'saw', 'a snake'], accept: ['Opening the door, she saw a snake.', 'On opening the door, she saw a snake.'] }, 'একই কর্তা — -ing শুরুতে।'),
        q('translate', 3, 'join.participle', { prompt: { bn: 'কাজ শেষ করে সে বাড়ি গেল।' }, accept: ['Having finished his work, he went home.', 'Having finished her work, she went home.', 'Having finished the work, he went home.', 'Having finished the work, she went home.', 'Having completed his work, he went home.', 'Having completed her work, she went home.', 'After finishing his work, he went home.', 'After finishing her work, she went home.', 'After finishing the work, he went home.', 'Finishing his work, he went home.'] }, 'আগে শেষ — having + V3।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Too … to and so … that', bn: 'Too…to আর so…that দিয়ে জোড়া' },
      minutes: 12,
      concepts: ['join.too_so'],
      learn: 'অতিরিক্ত কিছুর জন্য কাজটা **হয় না** — দুটো ছাঁচে বলা যায়। **too + বিশেষণ + to + V1:** He is **too weak to walk**. (সে এত দুর্বল যে হাঁটতে পারে না।) **so + বিশেষণ + that + কর্তা + can\'t / couldn\'t:** He is **so weak that he cannot walk**. দুটোর অর্থ এক, আর একটাকে অন্যটায় রূপান্তর করা পরীক্ষার খুব চেনা প্রশ্ন। মনে রাখো — **too-তেই না-বাচক অর্থ আছে**, তাই too…to-র পরে not বসে না।',
      why: 'বাংলার "এত…যে…পারে না" দুই ছাঁচেই লেখা যায়, আর পরীক্ষায় "Rewrite using too…to / so…that" প্রশ্ন প্রায় নিশ্চিত। ছাত্রছাত্রীরা লেখে "He is too weak that he cannot walk" (দুই ছাঁচ মিশিয়ে) বা "too weak to not walk" (দু\'বার না)। আবার so…that-এ cannot না couldn\'t — কাল মেলাতে ভুল হয়।',
      concept: `| বাংলা | too…to | so…that |
|---|---|---|
| সে এত দুর্বল যে হাঁটতে পারে না। | He is **too weak to walk**. | He is **so weak that he cannot walk**. |
| চা এত গরম যে খাওয়া যাচ্ছে না। | The tea is **too hot to drink**. | The tea is **so hot that I cannot drink it**. |
| সে এত গরিব ছিল যে বই কিনতে পারেনি। | He was **too poor to buy** books. | He was **so poor that he could not buy** books. |

**too = বেশি, তাই হয় না।** to-র পরে not নয়।`,
      explain: `**রূপান্তর — too…to → so…that:**
1. too → so
2. to + V1 → that + কর্তা + cannot / could not + V1
3. কাল মেলাও: is → cannot; was → could not
4. দরকার হলে কর্ম ফিরিয়ে আনো: The tea is too hot to drink → The tea is so hot that I cannot drink **it**.

**উল্টো — so…that → too…to:**
- He was **so tired that he could not** walk. → He was **too tired to** walk.
- কর্তা দুটো আলাদা হলে **for + ব্যক্তি:** The box is so heavy that I cannot lift it. → The box is **too heavy for me to lift**.

**so…that — হ্যাঁ-বাচক অর্থেও চলে (too নয়):**
- He ran **so fast that he won** the race. (এত জোরে দৌড়ল যে জিতে গেল)
- He ran too fast to win ✗ (অর্থ উল্টে যায়)

**enough…to — "যথেষ্ট":**
- He is **old enough to vote**. (ভোট দেওয়ার মতো বয়স হয়েছে)
- enough বিশেষণের **পরে** বসে: old enough (enough old ✗)

**মনে রাখার উপায়:** too মানেই "না পারা"; so…that মানে শুধু "এত…যে" — পরের অংশ যা খুশি হতে পারে।

**পরীক্ষার ফাঁদ:** "He is too weak that he cannot walk." — ছাঁচ মিশিয়ো না: **too weak to walk** বা **so weak that he cannot walk**।`,
      rules: [
        { formula: 'too + adjective (+ for someone) + to + V1', note: 'এত বেশি যে পারে না — to-র পরে not নয়।' },
        { formula: 'so + adjective + that + subject + cannot / could not + V1', note: 'একই অর্থ; কাল মেলাও।' },
        { formula: 'adjective + enough + to + V1', note: 'যথেষ্ট — enough বিশেষণের পরে।' },
      ],
      examples: [
        ex('সে এত দুর্বল যে হাঁটতে পারে না।', 'He is too weak to walk.', 'too-র পরে to + V1।'),
        ex('সে এত দুর্বল যে হাঁটতে পারে না।', 'He is so weak that he cannot walk.', 'so…that — একই অর্থ।'),
        ex('সে এত গরিব ছিল যে বই কিনতে পারেনি।', 'He was so poor that he could not buy books.', 'অতীত — could not।'),
        ex('বাক্সটা এত ভারী যে আমি তুলতে পারছি না।', 'The box is too heavy for me to lift.', 'কর্তা আলাদা — for me।'),
        ex('সে এত জোরে দৌড়ল যে রেসটা জিতে গেল।', 'He ran so fast that he won the race.', 'হ্যাঁ-বাচক ফল — so…that।'),
        ex('ভোট দেওয়ার মতো বয়স ওর হয়েছে।', 'He is old enough to vote.', 'যথেষ্ট — enough।'),
      ],
      translate: [
        { bn: 'চা এত গরম যে খাওয়া যাচ্ছে না।', en: 'The tea is too hot to drink.', literal: 'The tea is too hot to not drink.', note: 'too-তেই না আছে।' },
        { bn: 'সে এত গরিব ছিল যে বই কিনতে পারেনি।', en: 'He was so poor that he could not buy books.', note: 'অতীত — could not।' },
        { bn: 'বাক্সটা এত ভারী যে আমি তুলতে পারছি না।', en: 'The box is too heavy for me to lift.' },
        { bn: 'ভোট দেওয়ার মতো বয়স ওর হয়েছে।', en: 'He is old enough to vote.' },
      ],
      rightWrong: [
        { wrong: 'He is too weak that he cannot walk.', right: 'He is too weak to walk.', why: 'too-র সঙ্গে to, that নয়।' },
        { wrong: 'The tea is too hot to not drink.', right: 'The tea is too hot to drink.', why: 'too-তেই না আছে — not বাড়তি।' },
        { wrong: 'He was so poor that he cannot buy books.', right: 'He was so poor that he could not buy books.', why: 'অতীত — could not।' },
      ],
      mistakes: [
        { title: 'দুই ছাঁচ মেশানো', body: '**too…that, so…to** — দুটোই ভুল। জোড়া মনে রাখো: **too…to**, **so…that**।' },
        { title: 'enough-এর জায়গা', body: '**He is enough old to vote.** ভুল — বিশেষণের **পরে** enough: **He is old enough to vote।**' },
      ],
      realLife: 'দরখাস্তে কারণ জানাতে: **"I was so ill that I could not attend the office. The doctor said I was too weak to travel."**',
      revision: [
        'too + বিশেষণ + to + V1 — না পারা।',
        'so + বিশেষণ + that + cannot / could not।',
        'too…to-র পরে not নয়; কর্তা আলাদা হলে for me।',
        'enough বিশেষণের পরে: old enough।',
      ],
      items: [
        q('mcq', 1, 'join.too_so', { prompt: { bn: '"সে এত দুর্বল যে হাঁটতে পারে না।" — কোনটি?' }, options: ['He is too weak to walk.', 'He is too weak that he cannot walk.', 'He is too weak to not walk.'], answer: 0, whyWrong: [null, 'too-র সঙ্গে that নয়।', 'not বাড়তি।'] }, 'too…to — এই ছাঁচ।'),
        q('mcq', 1, 'join.too_so', { prompt: { en: 'The tea is ___ hot to drink.', bn: 'ঠিক শব্দ বাছো।' }, options: ['so', 'too', 'very'], answer: 1, whyWrong: ['so-র সঙ্গে that লাগে।', null, 'very-তে না পারার অর্থ আসে না।'] }, 'too…to — এই ছাঁচ।'),
        q('mcq', 2, 'join.too_so', { prompt: { en: 'He was too poor to buy books.', bn: 'so…that দিয়ে রূপান্তর কোনটি?' }, options: ['He was so poor that he cannot buy books.', 'He was so poor that he could not buy books.', 'He was so poor to buy books.'], answer: 1, whyWrong: ['অতীত — could not।', null, 'so-র সঙ্গে that লাগে।'] }, 'অতীত — could not।'),
        q('mcq', 2, 'join.too_so', { prompt: { en: 'The box is so heavy that I cannot lift it.', bn: 'too…to দিয়ে রূপান্তর কোনটি?' }, options: ['The box is too heavy for me to lift.', 'The box is too heavy that I cannot lift it.', 'The box is too heavy to lift it for me.'], answer: 0, whyWrong: [null, 'ছাঁচ মেশানো।', 'it বাড়তি, ক্রম ভুল।'] }, 'কর্তা আলাদা — for me + to।'),
        q('mcq', 3, 'join.too_so', { prompt: { bn: '"সে এত জোরে দৌড়ল যে রেসটা জিতে গেল।" — কোনটি?' }, options: ['He ran too fast to win the race.', 'He ran so fast that he won the race.', 'He ran so fast to win the race.'], answer: 1, whyWrong: ['too…to মানে জিততে পারেনি।', null, 'so-র সঙ্গে that।'] }, 'হ্যাঁ-বাচক ফল — so…that।'),
        q('mcq', 3, 'join.too_so', { prompt: { bn: '"ভোট দেওয়ার মতো বয়স ওর হয়েছে।" — কোনটি?' }, options: ['He is enough old to vote.', 'He is old enough to vote.', 'He is too old to vote.'], answer: 1, whyWrong: ['enough বিশেষণের পরে।', null, 'এর মানে বয়স বেশি বলে পারে না।'] }, 'old enough — এই ক্রম।'),
        q('fill', 1, 'join.too_so', { prompt: { en: 'He is so weak ___ he cannot walk.', bn: 'ঠিক শব্দ বসাও।' }, accept: ['that'] }, 'so-র সঙ্গে that।'),
        q('fill', 2, 'join.too_so', { prompt: { en: 'She is clever ___ to solve the puzzle.', bn: '"ধাঁধাটা সমাধান করার মতো যথেষ্ট বুদ্ধি ওর আছে।"' }, accept: ['enough'] }, 'যথেষ্ট — enough, বিশেষণের পরে।'),
        q('error', 2, 'join.too_so', { prompt: TAP, segments: ['The river is', 'too deep that', 'we cannot cross it.'], wrong: 1, fix: 'so deep that' }, 'that-এর সঙ্গে so।'),
        q('error', 3, 'join.too_so', { prompt: TAP, segments: ['The question was', 'too difficult', 'to not answer.'], wrong: 2, fix: 'to answer.' }, 'too-তেই না আছে।'),
        q('correct', 2, 'join.too_so', { prompt: { en: 'He was so tired that he cannot walk.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He was so tired that he could not walk.', 'He was too tired to walk.'] }, 'অতীত — could not।'),
        q('build', 2, 'join.too_so', { prompt: { bn: 'too…to দিয়ে লেখো: "The tea is so hot that I cannot drink it."' }, words: ['the tea', 'is', 'too hot', 'to drink'], accept: ['The tea is too hot to drink.', 'The tea is too hot for me to drink.'] }, 'so…that থেকে too…to।'),
        q('translate', 3, 'join.too_so', { prompt: { bn: 'সে এত গরিব ছিল যে বই কিনতে পারেনি।' }, accept: ['He was so poor that he could not buy books.', 'She was so poor that she could not buy books.', 'He was too poor to buy books.', 'She was too poor to buy books.', 'He was so poor that he could not buy any books.', 'She was so poor that she could not buy any books.', 'He was too poor to buy any books.', 'She was too poor to buy any books.'] }, 'so…that + could not, বা too…to।'),
      ],
    }),
  ],
};
