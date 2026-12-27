'use strict';

/**
 * L3-17 Complex Sentence Construction. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: noun clauses (that, what, wh-words; It is … that …), relative (adjective) clauses including where / when
 * and commas with non-defining clauses, adverb clauses of time, reason, contrast and purpose (no will after
 * when / if; although without but), and translating the Bengali paired patterns যে…সে, যা…তা, যখন…তখন,
 * যেখানে…সেখানে, যত…তত, যদিও…তবুও. Clauses are analysed in depth in L4-05.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-17-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-17',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'জটিল বাক্য (complex sentence): একটা প্রধান বাক্য আর তার ওপর নির্ভরশীল একটা অংশ। বিশেষ্যর কাজ করা অংশ (I know that he is honest), বিশেষণের কাজ করা অংশ (the house where I was born), ক্রিয়াবিশেষণের কাজ করা অংশ (when, because, although, so that), আর বাংলার "যে…সে", "যখন…তখন", "যত…তত", "যদিও…তবুও" থেকে ইংরেজি জটিল বাক্য।',
    en: 'Complex sentences: noun clauses, relative clauses, adverb clauses, and translating Bengali paired patterns.',
  },
  prerequisites: ['L3-06', 'L3-15', 'L3-16'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Noun clauses: that, what, wh-words', bn: 'বিশেষ্যের কাজ করা অংশ: that, what, wh-শব্দ' },
      minutes: 12,
      concepts: ['complex.noun_clause'],
      learn: '**জটিল বাক্য** = একটা **প্রধান বাক্য** + একটা **নির্ভরশীল অংশ** (যা একা দাঁড়াতে পারে না)। কখনও এই নির্ভরশীল অংশটা পুরোটা মিলে একটা **বিশেষ্যর কাজ করে** — কর্ম বা কর্তা হয়: I know **that he is honest**. (কী জানি? — "সে সৎ" কথাটা।) **What he said** is true. (কী সত্যি? — সে যা বলেছে।) শুরুতে থাকে **that, what, whether / if**, বা **who, where, when, why, how**।',
      why: 'বাংলার "আমি জানি যে…", "সে বলল যে…", "সে যা বলেছে তা সত্যি", "জানি না সে কোথায় থাকে" — প্রতিদিনের এই বাক্যগুলোই বিশেষ্য-অংশ। ছাত্রছাত্রীরা লেখে "I know he is where living" বা "What he said it is true" (বাংলার "তা" থেকে বাড়তি it)। Narration (L4-02) আর রিপোর্ট লেখায় এই ছাঁচ সবচেয়ে বেশি লাগে।',
      concept: `**বিশেষ্য-অংশ = পুরো একটা বিশেষ্যর জায়গা নেয়:**
| সাধারণ বিশেষ্য | বিশেষ্য-অংশ |
|---|---|
| I know **the answer**. | I know **that he is honest**. |
| **His words** are true. | **What he said** is true. |
| I don't know **his address**. | I don't know **where he lives**. |

**শুরুর শব্দ:**
- that — "যে" (বিবৃতি): She said **that** she was tired.
- what — "যা": **What** you need is rest.
- if / whether — "কিনা": I wonder **if** he will come.
- who / where / when / why / how — "কে / কোথায় …": Tell me **why** you are late.`,
      explain: `**কর্ম হিসেবে (সবচেয়ে বেশি):**
- I think **(that)** he is right. — কথ্যে that বাদ দেওয়া যায়।
- She said **that** the shop was closed.
- Do you know **when** the train leaves?

**কর্তা হিসেবে:**
- **What he said** is true. (বাংলার "তা" → আলাদা it নয়: What he said **it** is true ✗)
- **Whether he will come** is not certain.

**It is … that … — লম্বা কর্তা পেছনে:**
- **That he is honest** is known to all. → **It is known to all that he is honest.** (বেশি স্বাভাবিক)
- **It is true that** prices have gone up.

**ক্রম — প্রশ্নের মতো নয় (L3-06):**
| ✗ | ✓ |
|---|---|
| I don't know where does he live. | I don't know where **he lives**. |
| Tell me why are you late. | Tell me why **you are** late. |

**কাল মেলানো:** প্রধান ক্রিয়া অতীত হলে সাধারণত নির্ভরশীল অংশও অতীত: He **said** that he **was** busy. (বিস্তারিত — narration, L4-02)

**মনে রাখার উপায়:** বাক্যটা ভেঙে দেখো। বাংলায় "…যে…", "…যা…তা", "…কিনা", "…কোথায় / কেন…" দিয়ে পুরো একটা কথা কর্তা বা কর্ম হলে — বিশেষ্য-অংশ।

**পরীক্ষার ফাঁদ:** "What he says it is correct." — it বাড়তি: **What he says is correct.**`,
      rules: [
        { formula: 'main clause + that / what / if / wh-word + subject + verb', note: 'পুরো অংশটা কর্মের কাজ করে।' },
        { formula: 'What … + verb … · It is + adjective / V3 + that …', note: 'কর্তা হলে what-অংশ শুরুতে, বা it দিয়ে পেছনে।' },
      ],
      examples: [
        ex('আমি জানি যে সে সৎ।', 'I know that he is honest.', 'কর্ম — that-অংশ।'),
        ex('সে যা বলেছে তা সত্যি।', 'What he said is true.', 'কর্তা — what-অংশ, it নয়।'),
        ex('আমি জানি না সে কোথায় থাকে।', 'I don\'t know where he lives.', 'ভেতরে সোজা ক্রম।'),
        ex('সে বলল যে দোকানটা বন্ধ ছিল।', 'She said that the shop was closed.', 'প্রধান ক্রিয়া অতীত — was।'),
        ex('সে আসবে কিনা আমি জানি না।', 'I don\'t know whether he will come.', 'কিনা — whether / if।'),
        ex('সবাই জানে যে সে সৎ।', 'It is known to all that he is honest.', 'It is … that … ছাঁচ।'),
      ],
      translate: [
        { bn: 'সে যা বলেছে তা সত্যি।', en: 'What he said is true.', literal: 'What he said, it is true.', note: '"তা"-র জন্য আলাদা it নয়।' },
        { bn: 'আমি জানি না সে কোথায় থাকে।', en: 'I don\'t know where he lives.', literal: 'I don\'t know where does he live.', note: 'ভেতরে সোজা ক্রম।' },
        { bn: 'আমার মনে হয় সে ঠিক বলছে।', en: 'I think that he is right.' },
        { bn: 'তোমার যা দরকার তা হলো বিশ্রাম।', en: 'What you need is rest.' },
      ],
      rightWrong: [
        { wrong: 'What he said it is true.', right: 'What he said is true.', why: 'what-অংশই কর্তা — it বাড়তি।' },
        { wrong: 'I don\'t know where does he live.', right: 'I don\'t know where he lives.', why: 'ভেতরে প্রশ্নের ক্রম নয়।' },
        { wrong: 'He said that he is busy yesterday.', right: 'He said that he was busy yesterday.', why: 'প্রধান ক্রিয়া অতীত — was।' },
      ],
      mistakes: [
        { title: '"যা…তা"-তে দুটো শব্দ', body: 'বাংলার "যা…তা" থেকে **What you said that is right** — ইংরেজিতে শুধু **What you said is right।**' },
        { title: 'ভেতরের অংশে প্রশ্নের ক্রম', body: '**Tell me what do you want.** ভুল — **Tell me what you want।** ভেতরের অংশ আর প্রশ্ন নয়।' },
      ],
      realLife: 'অফিসের চিঠিতে: **"I would like to inform you that the documents have been sent. Please let me know whether you have received them and what else is required."**',
      revision: [
        'জটিল বাক্য = প্রধান বাক্য + নির্ভরশীল অংশ।',
        'বিশেষ্য-অংশ: that, what, if / whether, wh-শব্দ দিয়ে শুরু।',
        'What he said is true — it বাড়তি নয়।',
        'ভেতরে সোজা ক্রম: where he lives।',
      ],
      items: [
        q('mcq', 1, 'complex.noun_clause', { prompt: { bn: '"সে যা বলেছে তা সত্যি।" — কোনটি?' }, options: ['What he said it is true.', 'What he said is true.', 'He said what is true it.'], answer: 1, whyWrong: ['it বাড়তি।', null, 'অর্থ বদলে গেছে।'] }, 'what-অংশই কর্তা।'),
        q('mcq', 1, 'complex.noun_clause', { prompt: { en: 'I know ___ he is honest.', bn: 'ঠিক শব্দ বাছো।' }, options: ['that', 'what', 'which'], answer: 0, whyWrong: [null, 'what মানে "যা" — এখানে বিবৃতি।', 'which বিশেষ্যর পরে বসে।'] }, 'বিবৃতি — that।'),
        q('mcq', 2, 'complex.noun_clause', { prompt: { bn: '"আমি জানি না সে কোথায় থাকে।" — কোনটি?' }, options: ['I don\'t know where does he live.', 'I don\'t know where he lives.', 'I don\'t know where he does live?'], answer: 1, whyWrong: ['ভেতরে প্রশ্নের ক্রম নয়।', null, 'বিবৃতি — প্রশ্নচিহ্ন নয়।'] }, 'ভেতরে সোজা ক্রম।'),
        q('mcq', 2, 'complex.noun_clause', { prompt: { en: 'I don\'t know ___ he will come or not.', bn: '"সে আসবে কিনা আমি জানি না।"' }, options: ['that', 'whether', 'what'], answer: 1, whyWrong: ['that-এ "কিনা" অর্থ আসে না।', null, 'what মানে "যা"।'] }, 'কিনা — whether।'),
        q('mcq', 3, 'complex.noun_clause', { prompt: { en: 'That he is honest is known to all.', bn: 'It দিয়ে স্বাভাবিক রূপ কোনটি?' }, options: ['It is known to all that he is honest.', 'It is known to all he that is honest.', 'It that he is honest is known to all.'], answer: 0, whyWrong: [null, 'that ভুল জায়গায়।', 'অর্থহীন।'] }, 'It is … that … — এই ছাঁচ।'),
        q('mcq', 3, 'complex.noun_clause', { prompt: { en: 'He said that he ___ busy.', bn: 'ঠিক রূপ বাছো।' }, options: ['is', 'was', 'will'], answer: 1, whyWrong: ['প্রধান ক্রিয়া অতীত।', null, 'will-এর পরে ক্রিয়া নেই।'] }, 'said — অতীত, তাই was।'),
        q('fill', 1, 'complex.noun_clause', { prompt: { en: '___ you need is rest.', bn: '"তোমার যা দরকার তা হলো বিশ্রাম।"' }, accept: ['What'] }, '"যা" — what।'),
        q('fill', 2, 'complex.noun_clause', { prompt: { en: 'Please tell me why you ___ late.', bn: '"বলো তো তুমি দেরি করলে কেন।"' }, accept: ['are', 'were'] }, 'ভেতরে কর্তা আগে, ক্রিয়া পরে।'),
        q('error', 2, 'complex.noun_clause', { prompt: TAP, segments: ['What you said', 'it is', 'quite right.'], wrong: 1, fix: 'is' }, 'what-অংশই কর্তা।'),
        q('error', 3, 'complex.noun_clause', { prompt: TAP, segments: ['Nobody knows', 'why did he resign', 'from the post.'], wrong: 1, fix: 'why he resigned' }, 'ভেতরে সোজা ক্রম।'),
        q('correct', 2, 'complex.noun_clause', { prompt: { en: 'Tell me what do you want.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Tell me what you want.'] }, 'ভেতরে সোজা ক্রম।'),
        q('translate', 2, 'complex.noun_clause', { prompt: { bn: 'আমি জানি যে সে সৎ।' }, accept: ['I know that he is honest.', 'I know he is honest.', 'I know that she is honest.', 'I know she is honest.'] }, 'কর্ম — that-অংশ।'),
        q('translate', 3, 'complex.noun_clause', { prompt: { bn: 'সে যা বলেছে তা সত্যি।' }, accept: ['What he said is true.', 'What she said is true.', 'What he has said is true.', 'What she has said is true.', 'What he says is true.', 'What she says is true.'] }, 'what-অংশ কর্তা — it নয়।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Relative clauses: who, which, that, where, when', bn: 'বিশেষণের কাজ করা অংশ: who, which, that, where, when' },
      minutes: 12,
      concepts: ['complex.relative_clause'],
      learn: 'নির্ভরশীল অংশ কখনও একটা **বিশেষ্যকে বর্ণনা করে** — কোন মানুষ, কোন জিনিস, কোন জায়গা, কোন দিন: the man **who helped me**, the house **where I was born**, the day **when we met**। L3-15-এ who / which দিয়ে জোড়া শিখেছ; এখানে আরও দুটো — **where** (যেখানে — জায়গা) আর **when** (যখন — সময়) — আর কমার নিয়ম: পরিচিত নামের পরে অতিরিক্ত তথ্য দিলে **দুই পাশে কমা**।',
      why: 'বাংলায় "যে বাড়িতে আমি জন্মেছি", "যেদিন আমাদের দেখা হয়েছিল" — বিশেষণ-অংশ বিশেষ্যর **আগে** বসে। ইংরেজিতে **পরে**। ছাত্রছাত্রীরা লেখে "This is the house in which I was born in it" বা "the place which I was born" (where-এর জায়গায় which)। আত্মজীবনীমূলক রচনা, ভ্রমণের বর্ণনা আর চিঠিতে এই ছাঁচ খুব লাগে।',
      concept: `**বাংলা: বিশেষণ-অংশ আগে; ইংরেজি: পরে।**
বাংলা: [যে বাড়িতে আমি জন্মেছি] **সেই বাড়ি**
ইংরেজি: **the house** [where I was born]

| শব্দ | কীসের পরে | উদাহরণ |
|---|---|---|
| who | মানুষ | the man **who** helped me |
| which | জিনিস | the bag **which** I lost |
| that | মানুষ / জিনিস | the book **that** you gave me |
| where | জায়গা | the village **where** I grew up |
| when | সময় | the day **when** we first met |
| whose | কার | the boy **whose** bike was stolen |`,
      explain: `**where = in / at which:**
- This is the house **where** I was born. = …the house **in which** I was born.
- the house which I was born ✗ — জায়গা বোঝাতে which-এর সঙ্গে অব্যয় চাই, বা where।
- the house where I was born **in** ✗ — where-এর সঙ্গে আবার in নয়।

**when = on / in which:**
- I remember the day **when** we first met.
- 1947 was the year **when** India became free.

**কমা — চেনানো না অতিরিক্ত তথ্য?**
| ধরন | কমা | উদাহরণ |
|---|---|---|
| চেনানো (কোনটা?) | নেই | The boy **who won the prize** is my cousin. |
| অতিরিক্ত তথ্য (নাম জানা) | দুই পাশে | Kolkata**, which is on the Hooghly,** is a big city. |
| | | My father**, who is a farmer,** gets up early. |

অতিরিক্ত তথ্যে **that চলে না**: Kolkata, that is on the Hooghly ✗

**কর্ম হলে who / which / that বাদ দেওয়া যায়:**
- The book **(that) you gave me** is useful. — কথ্যে খুব সাধারণ।
- কিন্তু কর্তা হলে নয়: The man **who** helped me (The man helped me — অর্থ বদলায়)।

**মনে রাখার উপায়:** বাংলার "যে / যেখানে / যেদিন"-অংশটা কেটে ইংরেজিতে বিশেষ্যর **পেছনে** জুড়ে দাও; জায়গা হলে where, সময় হলে when।

**পরীক্ষার ফাঁদ:** "This is the place which I was born." → **where I was born** (বা in which I was born)।`,
      rules: [
        { formula: 'noun + who / which / that / where / when / whose + clause', note: 'বিশেষণ-অংশ বিশেষ্যর পরে।' },
        { formula: 'known name + , who / which … ,', note: 'অতিরিক্ত তথ্যে দুই পাশে কমা; that নয়।' },
      ],
      examples: [
        ex('এই সেই বাড়ি যেখানে আমি জন্মেছি।', 'This is the house where I was born.', 'জায়গা — where।'),
        ex('যেদিন আমাদের প্রথম দেখা হয়েছিল, সেদিনটা আমার মনে আছে।', 'I remember the day when we first met.', 'সময় — when।'),
        ex('যে লোকটা আমাকে সাহায্য করেছিলেন তিনি ডাক্তার।', 'The man who helped me is a doctor.', 'মানুষ — who।'),
        ex('হুগলির তীরে অবস্থিত কলকাতা একটা বড় শহর।', 'Kolkata, which is on the Hooghly, is a big city.', 'অতিরিক্ত তথ্য — দুই পাশে কমা।'),
        ex('আমার বাবা, যিনি একজন চাষি, ভোরে ওঠেন।', 'My father, who is a farmer, gets up early.', 'দুই পাশে কমা।'),
        ex('যে ছেলেটার সাইকেল চুরি গেছে সে কাঁদছে।', 'The boy whose bicycle was stolen is crying.', 'কার — whose।'),
      ],
      translate: [
        { bn: 'এই সেই বাড়ি যেখানে আমি জন্মেছি।', en: 'This is the house where I was born.', literal: 'This is the house which I was born.', note: 'জায়গা — where।' },
        { bn: 'যেদিন আমাদের প্রথম দেখা হয়েছিল, সেদিনটা আমার মনে আছে।', en: 'I remember the day when we first met.', note: 'বিশেষণ-অংশ বিশেষ্যর পরে।' },
        { bn: 'যে গ্রামে আমি বড় হয়েছি সেটা খুব সুন্দর।', en: 'The village where I grew up is very beautiful.' },
        { bn: 'আমার বাবা, যিনি একজন চাষি, ভোরে ওঠেন।', en: 'My father, who is a farmer, gets up early.' },
      ],
      rightWrong: [
        { wrong: 'This is the place which I was born.', right: 'This is the place where I was born.', why: 'জায়গা — where।' },
        { wrong: 'This is the house where I was born in.', right: 'This is the house where I was born.', why: 'where-এর সঙ্গে আবার in নয়।' },
        { wrong: 'Kolkata, that is on the Hooghly, is a big city.', right: 'Kolkata, which is on the Hooghly, is a big city.', why: 'কমার মধ্যে that চলে না।' },
      ],
      mistakes: [
        { title: 'বাংলার মতো বিশেষণ-অংশ আগে', body: '**Where I was born that house is old.** ভুল — ইংরেজিতে বিশেষ্য আগে: **The house where I was born is old।**' },
        { title: 'নামের পরে কমা না দেওয়া', body: '**My mother who is a teacher loves books.** — মা একজনই, তাই অতিরিক্ত তথ্য: **My mother, who is a teacher, loves books।**' },
      ],
      realLife: 'আত্মপরিচয়ের রচনায়: **"I come from Kalna, which is a small town on the Bhagirathi. The school where I studied is more than a hundred years old."**',
      revision: [
        'বিশেষণ-অংশ বিশেষ্যর পরে।',
        'জায়গা — where; সময় — when; কার — whose।',
        'where-এর সঙ্গে in নয়; which-এ in which।',
        'নাম জানা মানুষ / জায়গার পরে দুই পাশে কমা, that নয়।',
      ],
      items: [
        q('mcq', 1, 'complex.relative_clause', { prompt: { bn: '"এই সেই বাড়ি যেখানে আমি জন্মেছি।" — কোনটি?' }, options: ['This is the house which I was born.', 'This is the house where I was born.', 'This is the house where I was born in.'], answer: 1, whyWrong: ['জায়গা — where।', null, 'where-এর সঙ্গে in নয়।'] }, 'জায়গা — where।'),
        q('mcq', 1, 'complex.relative_clause', { prompt: { en: 'I remember the day ___ we first met.', bn: 'ঠিক শব্দ বাছো।' }, options: ['where', 'when', 'who'], answer: 1, whyWrong: ['দিন সময় — জায়গা নয়।', null, 'মানুষ নয়।'] }, 'সময় — when।'),
        q('mcq', 2, 'complex.relative_clause', { prompt: { en: 'The boy ___ bicycle was stolen is crying.', bn: 'ঠিক শব্দ বাছো।' }, options: ['who', 'whose', 'which'], answer: 1, whyWrong: ['কার সাইকেল — whose।', null, 'মানুষ, আর মালিকানা।'] }, 'কার — whose।'),
        q('mcq', 2, 'complex.relative_clause', { prompt: { bn: 'কোন বাক্যে কমা ঠিক?' }, options: ['My father who is a farmer gets up early.', 'My father, who is a farmer, gets up early.', 'My father, who is a farmer gets up early.'], answer: 1, whyWrong: ['বাবা একজনই — দুই পাশে কমা।', null, 'দ্বিতীয় কমা নেই।'] }, 'অতিরিক্ত তথ্য — দুই পাশে কমা।'),
        q('mcq', 3, 'complex.relative_clause', { prompt: { bn: 'কোনটি ভুল?' }, options: ['Kolkata, which is on the Hooghly, is a big city.', 'Kolkata, that is on the Hooghly, is a big city.', 'The city that I like most is Kolkata.'], answer: 1, whyWrong: ['ঠিক।', null, 'ঠিক — চেনানো অংশে that চলে।'] }, 'কমার মধ্যে that চলে না।'),
        q('mcq', 3, 'complex.relative_clause', { prompt: { en: 'This is the house in ___ I was born.', bn: 'ঠিক শব্দ বাছো।' }, options: ['where', 'which', 'that'], answer: 1, whyWrong: ['in-এর পরে where নয়।', null, 'অব্যয়ের পরে that বসে না।'] }, 'অব্যয়ের পরে which।'),
        q('fill', 1, 'complex.relative_clause', { prompt: { en: 'The village ___ I grew up is very beautiful.', bn: '"যে গ্রামে আমি বড় হয়েছি"' }, accept: ['where', 'in which'] }, 'জায়গা — where।'),
        q('fill', 2, 'complex.relative_clause', { prompt: { en: '1947 was the year ___ India became free.', bn: 'ঠিক শব্দ বসাও।' }, accept: ['when', 'in which', 'that'] }, 'সময় — when।'),
        q('error', 2, 'complex.relative_clause', { prompt: TAP, segments: ['This is the school', 'which I studied', 'for ten years.'], wrong: 1, fix: 'where I studied' }, 'জায়গা — where।'),
        q('error', 3, 'complex.relative_clause', { prompt: TAP, segments: ['Darjeeling,', 'that is famous for tea,', 'is in North Bengal.'], wrong: 1, fix: 'which is famous for tea,' }, 'কমার মধ্যে which।'),
        q('correct', 2, 'complex.relative_clause', { prompt: { en: 'This is the place where I was born in.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['This is the place where I was born.', 'This is the place in which I was born.', 'This is the place I was born in.', 'This is the place that I was born in.', 'This is the place which I was born in.'] }, 'where-এর সঙ্গে in নয়।'),
        q('order', 2, 'complex.relative_clause', { prompt: { bn: 'সাজাও: "যে লোকটা আমাকে সাহায্য করেছিলেন তিনি ডাক্তার।"' }, answer: ['The man', 'who helped me', 'is', 'a doctor.'] }, 'বিশেষণ-অংশ বিশেষ্যর ঠিক পরে।'),
        q('translate', 3, 'complex.relative_clause', { prompt: { bn: 'যে গ্রামে আমি বড় হয়েছি সেটা খুব সুন্দর।' }, accept: ['The village where I grew up is very beautiful.', 'The village where I grew up is very pretty.', 'The village in which I grew up is very beautiful.', 'The village I grew up in is very beautiful.', 'The village where I was brought up is very beautiful.', 'The village where I grew up is very lovely.', 'The village that I grew up in is very beautiful.', 'The village which I grew up in is very beautiful.'] }, 'জায়গা — where, বিশেষ্যর পরে।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Adverb clauses: when, because, although, so that', bn: 'ক্রিয়াবিশেষণের কাজ করা অংশ: when, because, although, so that' },
      minutes: 12,
      concepts: ['complex.adverb_clause'],
      learn: 'নির্ভরশীল অংশ কখনও বলে **কখন, কেন, কী সত্ত্বেও, কী উদ্দেশ্যে** কাজটা হলো — ঠিক একটা ক্রিয়াবিশেষণের মতো। **সময়:** when, while, after, before, until, as soon as। **কারণ:** because, since, as। **বৈপরীত্য:** although, though, even though। **উদ্দেশ্য:** so that। **শর্ত:** if, unless (L3-18)। এই অংশ বাক্যের শুরুতে বা শেষে বসতে পারে; শুরুতে বসলে তার পরে **কমা**।',
      why: 'রিপোর্ট আর রচনায় ঘটনার ক্রম, কারণ আর বৈপরীত্য বোঝাতে এই অংশ লাগে: "When the fire broke out, people were sleeping. Although the firemen came quickly, two shops were burnt." বাঙালি ছাত্রছাত্রীদের দুটো চেনা ভুল — "Although…but" (বাংলার "যদিও…তবুও") আর "When he will come, I will tell him" (সময়-অংশে will)।',
      concept: `| কাজ | শব্দ | উদাহরণ |
|---|---|---|
| সময় | when, while, after, before, until, as soon as | **When** the bell rang, we went out. |
| কারণ | because, since, as | **As** it was late, we left. |
| বৈপরীত্য | although, though, even though | **Although** he is poor, he is honest. |
| উদ্দেশ্য | so that | He works hard **so that** he can support his family. |

**শুরুতে বসলে কমা:**
**When the bell rang,** we went out.
We went out **when the bell rang**. (শেষে — কমা নেই)`,
      explain: `**১. although — আর but নয় (একটা জোড়ার শব্দই যথেষ্ট):**
| ✗ | ✓ |
|---|---|
| Although he is poor, but he is honest. | **Although** he is poor, he is honest. |
| | He is poor, **but** he is honest. (যৌগিক) |

**২. সময়-অংশে will নয় — present দিয়ে ভবিষ্যৎ:**
| ✗ | ✓ |
|---|---|
| When he will come, I will tell him. | When he **comes**, I will tell him. |
| I will wait until you will return. | I will wait until you **return**. |
| As soon as I will reach, I will call. | As soon as I **reach**, I will call. |

**৩. so that — উদ্দেশ্য, পরে সাধারণত can / could:**
- Speak loudly **so that** everyone **can** hear you.
- He saved money **so that** he **could** buy a bike. (অতীত — could)

**৪. until — "না…পর্যন্ত":** বাংলার "সে না আসা পর্যন্ত অপেক্ষা করো" — ইংরেজিতে **not** লাগে না: Wait **until** he comes. (until he does not come ✗)

**৫. since — দুই অর্থ:**
- কারণ: **Since** you are here, help me. (যেহেতু)
- সময়: I have lived here **since** 2010. (থেকে)

**কোথায় বসাবে:** নির্ভরশীল অংশ শুরুতে বসালে সেই তথ্যে জোর পড়ে, আর রিপোর্টে ঘটনার ক্রম পরিষ্কার হয় — When the fire broke out, … । শেষে বসালে বাক্য সাধারণ শোনায়। দুটোই ঠিক, শুধু শুরুতে বসালে কমা দিতে ভুলো না। প্রতিটা অনুচ্ছেদে দু-একটা এমন বাক্য থাকলে লেখা পরিণত দেখায়।

**মনে রাখার উপায়:** বাংলার "যদিও…তবুও", "যেহেতু…তাই" — ইংরেজিতে প্রথম শব্দটাই রাখো, দ্বিতীয়টা বাদ।

**পরীক্ষার ফাঁদ:** "Wait here until I do not come back." → **Wait here until I come back.**`,
      rules: [
        { formula: 'when / because / although / so that … + clause (comma if it comes first)', note: 'শুরুতে বসলে অংশের পরে কমা।' },
        { formula: 'when / until / as soon as + present (not will) · although (not … but)', note: 'সময়-অংশে will নয়; although-এর সঙ্গে but নয়।' },
      ],
      examples: [
        ex('ঘণ্টা বাজলে আমরা বেরিয়ে গেলাম।', 'When the bell rang, we went out.', 'সময় — শুরুতে, তারপর কমা।'),
        ex('যদিও সে গরিব, তবুও সৎ।', 'Although he is poor, he is honest.', 'although — but নয়।'),
        ex('সে এলে আমি তাকে বলব।', 'When he comes, I will tell him.', 'সময়-অংশে will নয়।'),
        ex('জোরে বলো যাতে সবাই শুনতে পায়।', 'Speak loudly so that everyone can hear you.', 'উদ্দেশ্য — so that + can।'),
        ex('সে না আসা পর্যন্ত অপেক্ষা করো।', 'Wait until he comes.', 'until-এর পরে not নয়।'),
        ex('দেরি হয়ে গিয়েছিল বলে আমরা চলে গেলাম।', 'As it was late, we left.', 'কারণ — as।'),
      ],
      translate: [
        { bn: 'যদিও সে গরিব, তবুও সৎ।', en: 'Although he is poor, he is honest.', literal: 'Although he is poor, but he is honest.', note: 'একটা জোড়ার শব্দই যথেষ্ট।' },
        { bn: 'সে না আসা পর্যন্ত অপেক্ষা করো।', en: 'Wait until he comes.', literal: 'Wait until he does not come.', note: 'until-এ "না" লুকিয়ে আছে।' },
        { bn: 'আমি পৌঁছেই তোমাকে ফোন করব।', en: 'As soon as I reach, I will call you.' },
        { bn: 'জোরে বলো যাতে সবাই শুনতে পায়।', en: 'Speak loudly so that everyone can hear you.' },
      ],
      rightWrong: [
        { wrong: 'Although he is poor, but he is honest.', right: 'Although he is poor, he is honest.', why: 'although-এর সঙ্গে but নয়।' },
        { wrong: 'When he will come, I will tell him.', right: 'When he comes, I will tell him.', why: 'সময়-অংশে will নয়।' },
        { wrong: 'Wait here until I do not come back.', right: 'Wait here until I come back.', why: 'until-এর পরে not নয়।' },
      ],
      mistakes: [
        { title: '"যদিও…তবুও" দুটোই', body: '**Though it rained, yet we played.** — পুরোনো বইয়ে দেখা যায়, কিন্তু আজকের ইংরেজিতে **Though it rained, we played।**' },
        { title: '"না…পর্যন্ত"-তে not', body: 'বাংলার "না আসা পর্যন্ত" থেকে **until he does not come** — ইংরেজিতে until নিজেই সীমা বোঝায়: **until he comes।**' },
      ],
      realLife: 'রিপোর্টে: **"When the fire broke out, most people were asleep. Although the fire brigade arrived quickly, three shops were burnt. The road was closed so that the fire engines could move freely."**',
      revision: [
        'সময়, কারণ, বৈপরীত্য, উদ্দেশ্য — ক্রিয়াবিশেষণ-অংশ।',
        'শুরুতে বসলে পরে কমা।',
        'although-এর সঙ্গে but নয়।',
        'when / until / as soon as-এর পরে will নয়; until-এর পরে not নয়।',
      ],
      items: [
        q('mcq', 1, 'complex.adverb_clause', { prompt: { bn: '"যদিও সে গরিব, তবুও সৎ।" — কোনটি?' }, options: ['Although he is poor, but he is honest.', 'Although he is poor, he is honest.', 'Although he is poor, so he is honest.'], answer: 1, whyWrong: ['although-এর সঙ্গে but নয়।', null, 'so অর্থ বদলে দেয়।'] }, 'একটা জোড়ার শব্দই যথেষ্ট।'),
        q('mcq', 1, 'complex.adverb_clause', { prompt: { en: 'When he ___, I will tell him.', bn: 'ঠিক রূপ বাছো।' }, options: ['will come', 'comes', 'came'], answer: 1, whyWrong: ['সময়-অংশে will নয়।', null, 'ভবিষ্যতের কথা — came নয়।'] }, 'সময়-অংশে present।'),
        q('mcq', 2, 'complex.adverb_clause', { prompt: { bn: '"সে না আসা পর্যন্ত অপেক্ষা করো।" — কোনটি?' }, options: ['Wait until he does not come.', 'Wait until he comes.', 'Wait until he will come.'], answer: 1, whyWrong: ['until-এর পরে not নয়।', null, 'until-এর পরে will নয়।'] }, 'until + present — এই নিয়ম।'),
        q('mcq', 2, 'complex.adverb_clause', { prompt: { en: 'He saved money so that he ___ buy a bike.', bn: 'ঠিক শব্দ বাছো।' }, options: ['can', 'could', 'will'], answer: 1, whyWrong: ['saved অতীত — could।', null, 'অতীতের বাক্য।'] }, 'অতীতে so that + could।'),
        q('mcq', 3, 'complex.adverb_clause', { prompt: { bn: 'কোন বাক্যে কমা ঠিক?' }, options: ['When the bell rang we went out.', 'When the bell rang, we went out.', 'We went out, when the bell rang.'], answer: 1, whyWrong: ['শুরুতে বসলে কমা চাই।', null, 'শেষে বসলে কমা লাগে না।'] }, 'শুরুতে বসলে অংশের পরে কমা।'),
        q('mcq', 3, 'complex.adverb_clause', { prompt: { bn: '"আমি এখানে ২০১০ থেকে আছি।" — এখানে since-এর অর্থ কী?' , en: 'I have lived here since 2010.' }, options: ['যেহেতু (কারণ)', 'থেকে (সময়)', 'যদিও'], answer: 1, whyWrong: ['এখানে সময়।', null, 'বৈপরীত্য নয়।'] }, 'since + সময় = থেকে।'),
        q('fill', 1, 'complex.adverb_clause', { prompt: { en: '___ he is poor, he is honest.', bn: '"যদিও সে গরিব…"' }, accept: ['Although', 'Though', 'Even though'] }, 'যদিও — although।'),
        q('fill', 2, 'complex.adverb_clause', { prompt: { en: 'Speak loudly ___ that everyone can hear you.', bn: '"যাতে সবাই শুনতে পায়"' }, accept: ['so'] }, 'উদ্দেশ্য — so that।'),
        q('error', 2, 'complex.adverb_clause', { prompt: TAP, segments: ['As soon as', 'I will reach Siliguri,', 'I will call you.'], wrong: 1, fix: 'I reach Siliguri,' }, 'সময়-অংশে will নয়।'),
        q('error', 3, 'complex.adverb_clause', { prompt: TAP, segments: ['Though it was raining,', 'but we played', 'the match.'], wrong: 1, fix: 'we played' }, 'বাংলায় "যদিও … কিন্তু" চলে, ইংরেজিতে though-এর সঙ্গে but বসে না: Though it was raining, we played the match.'),
        q('correct', 2, 'complex.adverb_clause', { prompt: { en: 'Although he worked hard, but he failed.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Although he worked hard, he failed.', 'Though he worked hard, he failed.', 'He worked hard, but he failed.', 'Even though he worked hard, he failed.', 'He worked hard, yet he failed.', 'He worked hard but failed.', 'He worked hard yet failed.'] }, 'although-এর সঙ্গে but নয়।'),
        q('translate', 2, 'complex.adverb_clause', { prompt: { bn: 'সে এলে আমি তাকে বলব।' }, accept: ['When he comes, I will tell him.', 'When she comes, I will tell her.', 'I will tell him when he comes.', 'I will tell her when she comes.', 'If he comes, I will tell him.', 'If she comes, I will tell her.', 'When he comes, I shall tell him.', 'When he arrives, I will tell him.', 'When she arrives, I will tell her.', 'I will tell him when he arrives.'] }, 'সময়-অংশে present।'),
        q('translate', 3, 'complex.adverb_clause', { prompt: { bn: 'আমি পৌঁছেই তোমাকে ফোন করব।' }, accept: ['As soon as I reach, I will call you.', 'As soon as I arrive, I will call you.', 'I will call you as soon as I reach.', 'I will call you as soon as I arrive.', 'As soon as I reach, I will phone you.', 'I will phone you as soon as I reach.', 'As soon as I get there, I will call you.', 'I will call you as soon as I get there.', 'As soon as I reach there, I will call you.', 'I will call you as soon as I reach there.'] }, 'as soon as + present — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Bengali paired patterns into English', bn: 'বাংলার জোড়া ছাঁচ থেকে ইংরেজি জটিল বাক্য' },
      minutes: 15,
      concepts: ['complex.bengali_patterns'],
      learn: 'বাংলায় জটিল বাক্য প্রায়ই **জোড়ায় জোড়ায়** আসে — "**যে**…**সে**", "**যা**…**তা**", "**যখন**…**তখন**", "**যেখানে**…**সেখানে**", "**যত**…**তত**", "**যদিও**…**তবুও**"। ইংরেজিতে প্রায় সব ক্ষেত্রে **শুধু প্রথম শব্দটা** থাকে, দ্বিতীয়টা ("সে / তা / তখন / সেখানে / তবুও") **বাদ যায়**। ব্যতিক্রম একটাই — "যত…তত": **The more** you read, **the more** you learn. এখানে দুই দিকেই the + তুলনা।',
      why: 'পরীক্ষার Bengali → English অনুবাদে এই বাক্যগুলোই সবচেয়ে কঠিন লাগে। আক্ষরিক অনুবাদে হয় "Who works hard, he succeeds", "When he came, then I left", "What you said, that is right" — প্রতিটায় একটা বাড়তি শব্দ। এই অংশে প্রতিটা জোড়ার ঠিক ইংরেজি ছাঁচ একসঙ্গে শিখবে।',
      concept: `| বাংলা জোড়া | ইংরেজি ছাঁচ | উদাহরণ |
|---|---|---|
| যে…সে | Whoever… / The person who… / He who… | **Whoever** works hard succeeds. |
| যা…তা | What… | **What** you said is right. |
| যখন…তখন | When… | **When** he came, I left. |
| যেখানে…সেখানে | Where… / wherever | **Where** there is a will, there is a way. |
| যত…তত | The more…, the more… | **The more** you read, **the more** you learn. |
| যদিও…তবুও | Although… | **Although** he tried, he failed. |

দ্বিতীয় শব্দটা (সে, তা, তখন, তবুও) সাধারণত বাদ।`,
      explain: `**যে…সে:**
- "যে পরিশ্রম করে, সে সফল হয়।" → **Whoever** works hard succeeds. / **Those who** work hard succeed. / **He who** works hard succeeds. (পুরোনো, প্রবাদে)
- Who works hard, he succeeds ✗

**যা…তা:**
- "তুমি যা বলবে, আমি তা-ই করব।" → I will do **whatever** you say. / I will do **what** you say.

**যখন…তখন:**
- "যখন সে এল, তখন আমি বেরিয়ে গেলাম।" → **When** he came, I left. (When he came, then I left ✗)

**যেখানে…সেখানে — প্রবাদে দুই দিকে থাকে:**
- **Where** there is a will, **there** is a way. (ইচ্ছা থাকলে উপায় হয়) — এখানে there মানে "আছে", "সেখানে" নয়।
- "সে যেখানে যায়, কুকুরটাও সেখানে যায়।" → The dog follows him **wherever** he goes.

**যত…তত — দুই দিকেই the + তুলনা:**
- **The more** you practise, **the better** you become.
- **The sooner**, **the better**. (যত তাড়াতাড়ি তত ভালো)
- More you read, more you learn ✗ (the লাগে)

**যদিও…তবুও / যতই…না কেন:**
- **Although** it rained, we went out.
- "যতই চেষ্টা করো না কেন, পারবে না।" → **However hard** you try, you will not succeed. / **No matter how hard** you try…

**মনে রাখার উপায়:** বাংলা জোড়ার দ্বিতীয় শব্দটা আঙুল দিয়ে ঢেকে দাও — বাকিটা অনুবাদ করো। শুধু "যত…তত"-তে দুই দিকেই "the"।

**পরীক্ষার ফাঁদ:** "Who works hard, he succeeds." → **Whoever works hard succeeds.** / **Those who work hard succeed.**`,
      rules: [
        { formula: 'যে…সে → Whoever … / Those who … · যা…তা → What / Whatever …', note: 'দ্বিতীয় শব্দ (সে / তা) বাদ।' },
        { formula: 'যত…তত → The + comparative …, the + comparative …', note: 'দুই দিকেই the।' },
        { formula: 'যতই…না কেন → However + adjective / adverb + subject + verb', note: 'যতই…না কেন — However hard you try …' },
      ],
      examples: [
        ex('যে পরিশ্রম করে, সে সফল হয়।', 'Whoever works hard succeeds.', 'যে…সে → whoever।'),
        ex('তুমি যা বলবে, আমি তা-ই করব।', 'I will do whatever you say.', 'যা…তা → whatever।'),
        ex('যখন সে এল, তখন আমি বেরিয়ে গেলাম।', 'When he came, I left.', 'তখন বাদ।'),
        ex('যত পড়বে, তত শিখবে।', 'The more you read, the more you learn.', 'যত…তত — দুই দিকে the।'),
        ex('ইচ্ছা থাকলে উপায় হয়।', 'Where there is a will, there is a way.', 'প্রবাদ।'),
        ex('যতই চেষ্টা করো না কেন, পারবে না।', 'However hard you try, you will not succeed.', 'যতই…না কেন → however।'),
      ],
      translate: [
        { bn: 'যে পরিশ্রম করে, সে সফল হয়।', en: 'Whoever works hard succeeds.', literal: 'Who works hard, he succeeds.', note: 'সে বাদ — whoever।' },
        { bn: 'যত পড়বে, তত শিখবে।', en: 'The more you read, the more you learn.', literal: 'More you read, more you learn.', note: 'দুই দিকে the।' },
        { bn: 'যখন সে এল, তখন আমি বেরিয়ে গেলাম।', en: 'When he came, I left.' },
        { bn: 'যত তাড়াতাড়ি, তত ভালো।', en: 'The sooner, the better.' },
      ],
      rightWrong: [
        { wrong: 'Who works hard, he succeeds.', right: 'Whoever works hard succeeds.', why: '"সে" বাদ — whoever।' },
        { wrong: 'When he came, then I left.', right: 'When he came, I left.', why: '"তখন" বাদ।' },
        { wrong: 'More you practise, better you become.', right: 'The more you practise, the better you become.', why: 'যত…তত — দুই দিকে the।' },
      ],
      mistakes: [
        { title: 'জোড়ার দ্বিতীয় শব্দ রেখে দেওয়া', body: '**What you said, that is right. Where he goes, there his dog goes.** — বাংলার "তা / সেখানে" বাদ দাও: **What you said is right. His dog goes wherever he goes.**' },
        { title: 'যত…তত-তে the বাদ', body: '**More you earn, more you spend.** ভুল — **The more you earn, the more you spend।**' },
      ],
      realLife: 'রচনার উপসংহারে: **"The more trees we plant, the cleaner our air will be. Whoever cares for nature cares for the future."**',
      revision: [
        'বাংলার জোড়ার দ্বিতীয় শব্দ (সে, তা, তখন, তবুও) বাদ।',
        'যে…সে → whoever / those who।',
        'যত…তত → the more…, the more…।',
        'যতই…না কেন → however + বিশেষণ।',
      ],
      items: [
        q('mcq', 1, 'complex.bengali_patterns', { prompt: { bn: '"যখন সে এল, তখন আমি বেরিয়ে গেলাম।" — কোনটি?' }, options: ['When he came, then I left.', 'When he came, I left.', 'When he came, so I left.'], answer: 1, whyWrong: ['"তখন" বাদ।', null, 'so বাড়তি।'] }, 'তখন বাদ।'),
        q('mcq', 1, 'complex.bengali_patterns', { prompt: { bn: '"যত পড়বে, তত শিখবে।" — কোনটি?' }, options: ['More you read, more you learn.', 'The more you read, the more you learn.', 'As more you read, so more you learn.'], answer: 1, whyWrong: ['the নেই।', null, 'অস্বাভাবিক গঠন।'] }, 'দুই দিকে the।'),
        q('mcq', 2, 'complex.bengali_patterns', { prompt: { bn: '"যে পরিশ্রম করে, সে সফল হয়।" — কোনটি?' }, options: ['Who works hard, he succeeds.', 'Whoever works hard succeeds.', 'Who works hard succeeds he.'], answer: 1, whyWrong: ['"সে" (he) বাড়তি।', null, 'ক্রম ভুল।'] }, 'যে…সে → whoever।'),
        q('mcq', 2, 'complex.bengali_patterns', { prompt: { bn: '"তুমি যা বলবে, আমি তা-ই করব।" — কোনটি?' }, options: ['I will do whatever you say.', 'What you will say, that I will do.', 'I will do that what you say.'], answer: 0, whyWrong: [null, 'আক্ষরিক — that বাড়তি, will-ও।', 'that what — ভুল।'] }, 'যা…তা → whatever।'),
        q('mcq', 3, 'complex.bengali_patterns', { prompt: { bn: '"যতই চেষ্টা করো না কেন, পারবে না।" — কোনটি?' }, options: ['How much you try, you will not succeed.', 'However hard you try, you will not succeed.', 'However you try hard, you will not succeed.'], answer: 1, whyWrong: ['how much — অস্বাভাবিক।', null, 'hard however-এর ঠিক পরে।'] }, 'However + hard + কর্তা + ক্রিয়া।'),
        q('mcq', 3, 'complex.bengali_patterns', { prompt: { bn: '"যত তাড়াতাড়ি, তত ভালো।" — কোনটি?' }, options: ['The soon, the good.', 'The sooner, the better.', 'Sooner the better.'], answer: 1, whyWrong: ['তুলনার রূপ লাগে।', null, 'প্রথম the নেই।'] }, 'the + তুলনা, দুই দিকে।'),
        q('fill', 1, 'complex.bengali_patterns', { prompt: { en: 'The more you practise, ___ better you become.', bn: '"যত অনুশীলন করবে, তত ভালো হবে।"' }, accept: ['the'] }, 'দুই দিকে the।'),
        q('fill', 2, 'complex.bengali_patterns', { prompt: { en: '___ there is a will, there is a way.', bn: '"ইচ্ছা থাকলে উপায় হয়।"' }, accept: ['Where'] }, 'প্রবাদ — Where…, there…।'),
        q('error', 2, 'complex.bengali_patterns', { prompt: TAP, segments: ['What you said,', 'that is', 'absolutely right.'], wrong: 1, fix: 'is' }, '"তা" বাদ।'),
        q('error', 3, 'complex.bengali_patterns', { prompt: TAP, segments: ['More you earn,', 'the more', 'you spend.'], wrong: 0, fix: 'The more you earn,' }, 'যত…তত — দুই দিকে the।'),
        q('correct', 2, 'complex.bengali_patterns', { prompt: { en: 'Who works hard, he succeeds.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Whoever works hard succeeds.', 'Those who work hard succeed.', 'He who works hard succeeds.', 'Anyone who works hard succeeds.', 'The person who works hard succeeds.'] }, 'যে…সে → whoever।'),
        q('translate', 2, 'complex.bengali_patterns', { prompt: { bn: 'যত পড়বে, তত শিখবে।' }, accept: ['The more you read, the more you learn.', 'The more you read, the more you will learn.', 'The more you study, the more you learn.', 'The more you study, the more you will learn.'] }, 'দুই দিকে the।'),
        q('translate', 3, 'complex.bengali_patterns', { prompt: { bn: 'যে পরিশ্রম করে, সে সফল হয়।' }, accept: ['Whoever works hard succeeds.', 'Those who work hard succeed.', 'He who works hard succeeds.', 'Anyone who works hard succeeds.', 'One who works hard succeeds.', 'People who work hard succeed.', 'Whoever works hard becomes successful.', 'Those who work hard become successful.', 'The person who works hard succeeds.'] }, 'যে…সে → whoever / those who।'),
      ],
    }),
  ],
};
