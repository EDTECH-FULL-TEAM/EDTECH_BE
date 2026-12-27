'use strict';

/**
 * L4-07 Non-Finite Verbs: Infinitive, Gerund, Participle. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: finite vs non-finite and the infinitive (to + V1, bare infinitive after make / let / modals); the
 * gerund (after prepositions, look forward to / used to / object to + -ing); participles (present, past,
 * perfect: having + V3); verbs followed by a gerund or an infinitive (and stop / remember / forget / try,
 * where the meaning changes); and the dangling participle. Builds on L4-06 (noun phrases).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-07-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-07',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'অসমাপিকা ক্রিয়া: infinitive (to + V1, আর to ছাড়া make / let-এর পরে), gerund (-ing নামপদ, preposition-এর পরে, look forward to + -ing), participle (-ing, V3, having + V3), কোন ক্রিয়ার পরে -ing আর কোনটার পরে to (stop / remember-এ অর্থ বদলায়), আর ঝুলন্ত participle।',
    en: 'Non-finite verbs: infinitive, gerund, participle, verb + -ing or to, and the dangling participle.',
  },
  prerequisites: ['L4-06'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Finite and non-finite; the infinitive', bn: 'সমাপিকা আর অসমাপিকা — infinitive' },
      minutes: 12,
      concepts: ['nonfinite.infinitive'],
      learn: '**Finite verb** (সমাপিকা) কর্তা আর কাল অনুযায়ী রূপ বদলায়: he **goes**, they **went**। **Non-finite verb** (অসমাপিকা) বদলায় না — তিন রকম: **infinitive** (to go), **gerund** (going — নামপদের কাজে), **participle** (going / gone — বিশেষণের কাজে)। **Infinitive** সাধারণত **to + V1**: I want **to learn** English. কিন্তু কিছু জায়গায় **to ছাড়া (bare infinitive)**: modal-এর পরে (can **go**), আর **make, let, help, had better, would rather**-এর পরে: He made me **laugh**.',
      why: 'চাকরির পরীক্ষায় "made me to laugh", "let him to go", "had better to leave" — এই error spotting প্রায় প্রতিবার থাকে। বাংলার "-তে" (যেতে, করতে) থেকে infinitive আসে, তাই বাঙালি ছাত্রছাত্রীরা সব জায়গায় to বসিয়ে ফেলে।',
      concept: `**তিন অসমাপিকা**

| নাম | রূপ | কাজ | উদাহরণ |
|---|---|---|---|
| Infinitive | to + V1 | নামপদ / বিশেষণ / ক্রিয়াবিশেষণ | I want **to learn**. |
| Gerund | V-ing | নামপদ | **Swimming** is good exercise. |
| Participle | V-ing / V3 | বিশেষণ | a **running** train · a **broken** cup |

**to ছাড়া infinitive (bare)**

| পরে | উদাহরণ |
|---|---|
| modal (can, must, should …) | You must **go**. |
| make (করানো) | He made me **laugh**. |
| let (করতে দেওয়া) | Let him **go**. |
| had better | You had better **leave** now. |
| would rather | I would rather **walk**. |
| help (দুটোই চলে) | She helped me (to) **carry** the bag. |`,
      explain: `**infinitive-এর কাজ:**
| কাজ | উদাহরণ |
|---|---|
| কর্তা | **To err** is human. |
| কর্ম | I want **to learn** English. |
| উদ্দেশ্য | He came here **to meet** you. |
| বিশেষণ (নামপদের পরে) | I have no money **to spend**. / a house **to let** |
| বিশেষণের পরে | It is easy **to understand**. |

**make — active-এ to নেই, passive-এ to ফিরে আসে:**
- They made him **work**. → He was made **to work**.

**see, hear, watch, feel + object + V1 / -ing:**
- I saw him **cross** the road. (পুরো কাজ) / I saw him **crossing** the road. (চলাকালীন)

**না-বাচক infinitive:** **not to** + V1 — He told me **not to go**. (to not go — পরীক্ষায় এড়াও)

**split infinitive:** to **quickly** run — কথ্যে চলে, পরীক্ষায় **to run quickly** নিরাপদ।

বাংলার "-তে" রূপ (করতে, যেতে) দেখলে প্রায়ই infinitive আসে, কিন্তু আগে দেখো তার আগে কোন ক্রিয়া আছে। modal, make, let, had better বা would rather থাকলে to বাদ দাও। এই পাঁচটা নাম একটা ছোট তালিকায় লিখে রাখলেই যথেষ্ট।

বাংলায় করানো বোঝাতে (হাসাল, কাঁদাল, খাটাল) ইংরেজিতে make + কর্ম + V1 আসে, আর অনুমতি বোঝাতে (যেতে দাও, খেলতে দাও) let + কর্ম + V1। দুটোতেই to নেই — এটা মনে রাখলে বেশিরভাগ ভুল এড়ানো যায়।

**মনে রাখার উপায়:** "make, let, had better, would rather, modal — এদের পরে to নেই।"

**পরীক্ষার ফাঁদ:** "You had better to consult a doctor." → **You had better consult a doctor.**`,
      rules: [
        { formula: 'infinitive = to + V1 · bare after modals, make, let, had better, would rather', note: 'এদের পরে to বসে না।' },
        { formula: 'made + obj + V1 (active) · was made + to V1 (passive)', note: 'passive-এ to ফিরে আসে।' },
      ],
      examples: [
        ex('আমি ইংরেজি শিখতে চাই।', 'I want to learn English.', 'কর্ম — to + V1।'),
        ex('সে তোমার সঙ্গে দেখা করতে এসেছে।', 'He came here to meet you.', 'উদ্দেশ্য।'),
        ex('সে আমাকে হাসাল।', 'He made me laugh.', 'make-এর পরে to নেই।'),
        ex('ওকে যেতে দাও।', 'Let him go.', 'let-এর পরে to নেই।'),
        ex('তুমি বরং এখন চলে যাও।', 'You had better leave now.', 'had better + V1 — মনে রাখো।'),
        ex('ওকে কাজ করতে বাধ্য করা হয়েছিল।', 'He was made to work.', 'passive-এ to।'),
      ],
      translate: [
        { bn: 'তুমি বরং ডাক্তার দেখাও।', en: 'You had better consult a doctor.', literal: 'You had better to consult a doctor.', note: 'had better-এর পরে to নেই।' },
        { bn: 'সে আমাকে হাসাল।', en: 'He made me laugh.', note: 'make + কর্ম + V1।' },
        { bn: 'আমি ইংরেজি শিখতে চাই।', en: 'I want to learn English.' },
        { bn: 'আমি বরং হেঁটে যাব।', en: 'I would rather walk.' },
      ],
      rightWrong: [
        { wrong: 'He made me to laugh.', right: 'He made me laugh.', why: 'make-এর পরে to নেই।' },
        { wrong: 'You had better to leave now.', right: 'You had better leave now.', why: 'had better + V1 — মনে রাখো।' },
        { wrong: 'Let him to go.', right: 'Let him go.', why: 'let-এর পরে to নেই।' },
      ],
      mistakes: [
        { title: 'can / must-এর পরে to', body: '**You must to finish** ভুল — modal-এর পরে সরাসরি V1: **You must finish।** (ব্যতিক্রম: ought **to**)' },
        { title: 'passive-এ to ভুলে যাওয়া', body: '**He was made work.** ভুল — passive-এ to ফিরে আসে: **He was made to work।**' },
      ],
      realLife: 'পরামর্শ দিতে: **"You had better start early. The guard will not let you enter after nine. I would rather wait at the gate than miss the exam."**',
      revision: [
        'সমাপিকা — কাল ও কর্তা অনুযায়ী বদলায়; অসমাপিকা — বদলায় না।',
        'infinitive সাধারণত to + V1।',
        'modal, make, let, had better, would rather-এর পরে to নেই।',
        'make-এর passive-এ to ফিরে আসে।',
      ],
      items: [
        q('mcq', 1, 'nonfinite.infinitive', { prompt: { en: 'He made me ___.', bn: '"সে আমাকে হাসাল।"' }, options: ['to laugh', 'laugh', 'laughing'], answer: 1, whyWrong: ['make-এর পরে to নেই।', null, 'make + কর্ম + V1।'] }, 'make + V1 — এই নিয়ম।'),
        q('mcq', 1, 'nonfinite.infinitive', { prompt: { en: 'I want ___ English.', bn: '"ইংরেজি শিখতে চাই।"' }, options: ['learn', 'to learn', 'learning'], answer: 1, whyWrong: ['want-এর পরে to লাগে।', null, 'want + to V1 — মনে রাখো।'] }, 'want + to V1 — এই নিয়ম।'),
        q('mcq', 2, 'nonfinite.infinitive', { prompt: { en: 'You had better ___ a doctor.', bn: 'ঠিক রূপ বাছো।' }, options: ['to consult', 'consult', 'consulting'], answer: 1, whyWrong: ['had better-এর পরে to নেই।', null, 'had better + V1 — মনে রাখো।'] }, 'had better + V1 — এই নিয়ম।'),
        q('mcq', 2, 'nonfinite.infinitive', { prompt: { en: 'They made him work.', bn: 'passive কোনটি?' }, options: ['He was made work.', 'He was made to work.', 'He was made working.'], answer: 1, whyWrong: ['passive-এ to লাগে।', null, '-ing নয়।'] }, 'passive-এ to ফিরে আসে।'),
        q('mcq', 3, 'nonfinite.infinitive', { prompt: { bn: 'কোন বাক্যটি ভুল?' }, options: ['Let him go.', 'I would rather walk.', 'You must to finish it.'], answer: 2, whyWrong: ['ঠিক।', 'ঠিক।', null] }, 'modal-এর পরে to নেই।'),
        q('mcq', 3, 'nonfinite.infinitive', { prompt: { en: 'I have no money ___.', bn: '"খরচ করার মতো টাকা নেই।"' }, options: ['spend', 'to spend', 'spent'], answer: 1, whyWrong: ['নামপদের পরে to + V1।', null, 'অর্থ বদলে যায়।'] }, 'বিশেষণ-কাজে to + V1।'),
        q('fill', 1, 'nonfinite.infinitive', { prompt: { en: 'He came here ___ meet you.', bn: 'উদ্দেশ্য — ঠিক শব্দ লেখো।' }, accept: ['to'] }, 'উদ্দেশ্য — to।'),
        q('fill', 2, 'nonfinite.infinitive', { prompt: { en: 'Let him ___. (go)', bn: 'ঠিক রূপ লেখো।' }, accept: ['go'] }, 'let + V1 — এই নিয়ম।'),
        q('error', 2, 'nonfinite.infinitive', { prompt: TAP, segments: ['The teacher', 'made us to stand', 'outside the class.'], wrong: 1, fix: 'made us stand' }, 'make + V1 — এই নিয়ম।'),
        q('error', 3, 'nonfinite.infinitive', { prompt: TAP, segments: ['I would rather', 'to stay at home', 'than go out.'], wrong: 1, fix: 'stay at home' }, 'would rather + V1 — এই নিয়ম।'),
        q('correct', 2, 'nonfinite.infinitive', { prompt: { en: 'You had better to leave now.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['You had better leave now.'] }, 'had better + V1 — এই নিয়ম।'),
        q('translate', 2, 'nonfinite.infinitive', { prompt: { bn: 'তুমি বরং ডাক্তার দেখাও।' }, accept: ['You had better consult a doctor.', 'You had better see a doctor.', 'You\'d better see a doctor.', 'You\'d better consult a doctor.'] }, 'had better + V1 — এই নিয়ম।'),
        q('translate', 3, 'nonfinite.infinitive', { prompt: { bn: 'ওকে কাজ করতে বাধ্য করা হয়েছিল।' }, accept: ['He was made to work.', 'She was made to work.', 'He was forced to work.', 'She was forced to work.', 'He was compelled to work.', 'She was compelled to work.'] }, 'passive — made to — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'The gerund', bn: 'gerund — -ing নামপদ' },
      minutes: 12,
      concepts: ['nonfinite.gerund'],
      learn: '**Gerund** হলো ক্রিয়ার **-ing রূপ যা নামপদের কাজ করে**: **Swimming** is good exercise. (কর্তা) I enjoy **reading**. (কর্ম) সবচেয়ে জরুরি নিয়ম: **preposition-এর পরে সবসময় gerund** — He is good **at drawing**. I am tired **of waiting**. আর একটা ফাঁদ: কিছু শব্দগুচ্ছে **to** আসলে preposition, তাই পরে **-ing**: **look forward to meeting**, **be used to living**, **object to doing**, **with a view to improving**।',
      why: '"I look forward to meet you" — চিঠি আর ইমেলে সবচেয়ে চেনা ভুলগুলোর একটা, আর error spotting-এর প্রিয় প্রশ্ন। "used to" আর "be used to"-র পার্থক্যও পরীক্ষায় আসে। চাকরির আবেদনপত্রে "I look forward to hearing from you" লিখতেই হয়।',
      concept: `**gerund-এর কাজ**

| কাজ | উদাহরণ |
|---|---|
| কর্তা | **Swimming** is good exercise. |
| কর্ম | I enjoy **reading**. |
| পূরক | My hobby is **gardening**. |
| preposition-এর পরে | He is good **at drawing**. |

**to যেখানে preposition — পরে -ing**

| শব্দগুচ্ছ | উদাহরণ |
|---|---|
| look forward to | I look forward to **meeting** you. |
| be used to (অভ্যস্ত) | I am used to **living** alone. |
| object to | She objected to **being** called late. |
| with a view to | He saved money with a view to **buying** a car. |
| be accustomed to | They are accustomed to **working** at night. |`,
      explain: `**used to বনাম be used to:**
| গঠন | অর্থ | পরে | উদাহরণ |
|---|---|---|---|
| used to | আগে করত (এখন না) | V1 | I **used to live** in Siliguri. |
| be / get used to | অভ্যস্ত | -ing | I **am used to living** alone. |

**gerund-এর আগে সম্বন্ধপদ (আনুষ্ঠানিক):**
- I don't mind **your coming** late. (you coming — কথ্য)
- **His being** absent surprised us.

**no + gerund — নিষেধ:** **No smoking**. **No parking**.

**it's no use / worth / can't help + -ing:**
- **It's no use crying** over spilt milk.
- This book is **worth reading**.
- I **couldn't help laughing**.

**gerund বনাম participle — কীভাবে চিনবে?**
- **Swimming** is good. → কর্তা, নামপদ — gerund
- The **swimming** boy is my brother. → boy-এর বর্ণনা — participle (পরের অংশ)

to দেখলেই V1 বসিয়ে দেওয়ার অভ্যাস ছাড়তে হবে। to-এর পরে "it" বা কোনো নামপদ বসিয়ে দেখো — look forward to **it**, I am used to **it** — যদি বাক্য দাঁড়ায়, তাহলে to এখানে preposition, আর পরে -ing আসবে।

gerund আর সাধারণ নামপদ একই জায়গায় বসে, তাই gerund-এর আগেও the, my, his বসতে পারে — the singing of birds, my coming late। চিঠিতে বা আবেদনপত্রে look forward to আর be used to প্রায় সবসময় লাগে, তাই এগুলো দিয়ে পাঁচটা করে বাক্য লিখে অভ্যাস করো। to দেখে V1 বসানোর পুরোনো অভ্যাস এভাবেই ভাঙবে, আর পরীক্ষার হলে ভুলটা চোখে পড়বে।

**মনে রাখার উপায়:** "preposition-এর পরে -ing; to-র পরে it বসানো গেলে -ing।"

**পরীক্ষার ফাঁদ:** "I look forward to meet you." → **I look forward to meeting you.**`,
      rules: [
        { formula: 'preposition + V-ing · look forward to / be used to / object to + V-ing', note: 'to যখন preposition, পরে -ing।' },
        { formula: 'used to + V1 (past habit) · be used to + V-ing (accustomed)', note: 'দুটোর অর্থ আর গঠন আলাদা।' },
      ],
      examples: [
        ex('সাঁতার ভালো ব্যায়াম।', 'Swimming is good exercise.', 'gerund কর্তা।'),
        ex('সে আঁকায় দক্ষ।', 'He is good at drawing.', 'at + -ing — মনে রাখো।'),
        ex('আপনার সঙ্গে দেখা হওয়ার অপেক্ষায় আছি।', 'I look forward to meeting you.', 'to + -ing — মনে রাখো।'),
        ex('আমি একা থাকতে অভ্যস্ত।', 'I am used to living alone.', 'be used to + -ing — মনে রাখো।'),
        ex('আমি আগে শিলিগুড়িতে থাকতাম।', 'I used to live in Siliguri.', 'used to + V1 — মনে রাখো।'),
        ex('বইটা পড়ার মতো।', 'This book is worth reading.', 'worth + -ing — মনে রাখো।'),
      ],
      translate: [
        { bn: 'আপনার উত্তরের অপেক্ষায় রইলাম।', en: 'I look forward to hearing from you.', literal: 'I look forward to hear from you.', note: 'look forward to + -ing — মনে রাখো।' },
        { bn: 'আমি একা থাকতে অভ্যস্ত।', en: 'I am used to living alone.', note: 'be used to + -ing — মনে রাখো।' },
        { bn: 'আমি আগে শিলিগুড়িতে থাকতাম।', en: 'I used to live in Siliguri.' },
        { bn: 'আমি হাসি চাপতে পারলাম না।', en: 'I couldn\'t help laughing.' },
      ],
      rightWrong: [
        { wrong: 'I look forward to meet you.', right: 'I look forward to meeting you.', why: 'to এখানে preposition — -ing।' },
        { wrong: 'I am used to live alone.', right: 'I am used to living alone.', why: 'be used to + -ing — মনে রাখো।' },
        { wrong: 'He is good at draw.', right: 'He is good at drawing.', why: 'preposition-এর পরে -ing।' },
      ],
      mistakes: [
        { title: 'used to আর be used to গুলিয়ে ফেলা', body: '**I used to living here** ভুল — অতীত অভ্যাসে **I used to live here;** অভ্যস্ত বোঝাতে **I am used to living here।**' },
        { title: 'with a view to + V1 — ভুল ব্যবহার', body: '**with a view to improve** ভুল — **with a view to improving।**' },
      ],
      realLife: 'চাকরির আবেদনে: **"I am used to working under pressure and I am good at handling customers. I look forward to hearing from you."**',
      revision: [
        'gerund — -ing রূপে নামপদের কাজ।',
        'preposition-এর পরে সবসময় -ing।',
        'look forward to, be used to, object to, with a view to + -ing — মনে রাখো।',
        'used to + V1 — আগে করত; be used to + -ing — অভ্যস্ত।',
      ],
      items: [
        q('mcq', 1, 'nonfinite.gerund', { prompt: { en: 'I look forward to ___ you.', bn: 'ঠিক রূপ বাছো।' }, options: ['meet', 'meeting', 'met'], answer: 1, whyWrong: ['এখানে to preposition।', null, 'V2 চলে না।'] }, 'look forward to + -ing — এই নিয়ম।'),
        q('mcq', 1, 'nonfinite.gerund', { prompt: { en: 'He is good at ___.', bn: '"আঁকায় দক্ষ"' }, options: ['draw', 'to draw', 'drawing'], answer: 2, whyWrong: ['preposition-এর পরে -ing।', 'at-এর পরে to নয়।', null] }, 'at + -ing — এই নিয়ম।'),
        q('mcq', 2, 'nonfinite.gerund', { prompt: { en: 'I ___ in Siliguri, but now I live in Kolkata.', bn: '"আগে থাকতাম"' }, options: ['used to live', 'am used to living', 'used to living'], answer: 0, whyWrong: [null, 'এটা "অভ্যস্ত"।', 'used to + V1 — মনে রাখো।'] }, 'অতীত অভ্যাস — used to + V1।'),
        q('mcq', 2, 'nonfinite.gerund', { prompt: { en: 'She is used to ___ at night.', bn: '"রাতে কাজ করতে অভ্যস্ত"' }, options: ['work', 'working', 'worked'], answer: 1, whyWrong: ['be used to + -ing — মনে রাখো।', null, 'V2 চলে না।'] }, 'be used to + -ing — এই নিয়ম।'),
        q('mcq', 3, 'nonfinite.gerund', { prompt: { en: 'Swimming is good exercise.', bn: '"Swimming" কী?' }, options: ['gerund', 'participle', 'finite verb'], answer: 0, whyWrong: [null, 'কোনো নামপদের বর্ণনা নয় — কর্তা।', 'কাল বা কর্তা নেই।'] }, 'কর্তা — gerund।'),
        q('mcq', 3, 'nonfinite.gerund', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He saved money with a view to buy a car.', 'He saved money with a view to buying a car.', 'He saved money with a view of buy a car.'], answer: 1, whyWrong: ['with a view to + -ing — মনে রাখো।', null, 'to আর -ing দুটোই ভুল।'] }, 'with a view to + -ing — এই নিয়ম।'),
        q('fill', 1, 'nonfinite.gerund', { prompt: { en: 'This book is worth ___. (read)', bn: 'ঠিক রূপ লেখো।' }, accept: ['reading'] }, 'worth + -ing — এই নিয়ম।'),
        q('fill', 2, 'nonfinite.gerund', { prompt: { en: 'I couldn\'t help ___. (laugh)', bn: '"হাসি চাপতে পারলাম না।"' }, accept: ['laughing'] }, 'can\'t help + -ing — এই নিয়ম।'),
        q('error', 2, 'nonfinite.gerund', { prompt: TAP, segments: ['We are looking forward', 'to visit', 'Darjeeling next month.'], wrong: 1, fix: 'to visiting' }, 'to এখানে preposition।'),
        q('error', 3, 'nonfinite.gerund', { prompt: TAP, segments: ['My grandfather', 'is used to get up', 'at five every morning.'], wrong: 1, fix: 'is used to getting up' }, 'be used to + -ing — এই নিয়ম।'),
        q('correct', 2, 'nonfinite.gerund', { prompt: { en: 'I am used to live alone.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I am used to living alone.'] }, 'be used to + -ing — এই নিয়ম।'),
        q('translate', 2, 'nonfinite.gerund', { prompt: { bn: 'আপনার উত্তরের অপেক্ষায় রইলাম।' }, accept: ['I look forward to hearing from you.', 'I am looking forward to hearing from you.', 'I look forward to your reply.', 'I am looking forward to your reply.'] }, 'look forward to + -ing — এই নিয়ম।'),
        q('translate', 3, 'nonfinite.gerund', { prompt: { bn: 'আমি একা থাকতে অভ্যস্ত।' }, accept: ['I am used to living alone.', 'I am accustomed to living alone.', 'I have got used to living alone.', 'I have become used to living alone.'] }, 'be used to + -ing — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Participles: -ing, V3 and having + V3', bn: 'participle — -ing, V3 আর having + V3' },
      minutes: 12,
      concepts: ['nonfinite.participle'],
      learn: '**Participle** ক্রিয়ার এমন রূপ যা **বিশেষণের কাজ** করে। তিন রকম: **present participle (-ing)** — চলমান বা সক্রিয়: a **running** train, a **sleeping** child; **past participle (V3)** — সম্পন্ন বা কর্মবাচ্য: a **broken** cup, **fallen** leaves; **perfect participle (having + V3)** — এক কাজের পরে আরেক কাজ: **Having finished** the work, he went home. (কাজ শেষ করে, তারপর বাড়ি)',
      why: 'participle দিয়ে দুটো বাক্যকে এক করা যায় — WBCS আর স্কুলের "Join using a participle" প্রশ্নে এটাই লাগে (L3-15)। having + V3 অনেকের অচেনা, অথচ আনুষ্ঠানিক লেখায় আর পরীক্ষার উত্তরে খুব কাজের। -ing আর -ed বিশেষণের পার্থক্যও (boring / bored) এখান থেকে আসে।',
      concept: `**তিন participle**

| রূপ | ভাব | উদাহরণ |
|---|---|---|
| -ing (present) | চলমান / সক্রিয় | a **running** train · the **rising** sun |
| V3 (past) | সম্পন্ন / কর্মবাচ্য | a **broken** cup · **fallen** leaves |
| having + V3 (perfect) | আগে একটা কাজ শেষ | **Having finished** the work, he went home. |

**participle phrase — দুই বাক্য এক করা**

| দুই বাক্য | participle দিয়ে |
|---|---|
| He saw the tiger. He ran away. | **Seeing** the tiger, he ran away. |
| He finished the work. He went home. | **Having finished** the work, he went home. |
| The letter was written in haste. It had errors. | **Written** in haste, the letter had errors. |`,
      explain: `**-ing বনাম having + V3:**
| গঠন | কখন | উদাহরণ |
|---|---|---|
| -ing | দুটো কাজ প্রায় একসঙ্গে | **Hearing** the noise, she woke up. |
| having + V3 | প্রথমটা শেষ হলে দ্বিতীয়টা | **Having eaten** lunch, we went out. |

**-ing বনাম -ed বিশেষণ (L1-04):**
- The film was **boring**. (ছবিটা বিরক্তিকর — কারণ)
- I was **bored**. (আমি বিরক্ত — অনুভূতি)

**participle কর্মবাচ্যে:**
- **Being** tired, he slept early. (কারণ)
- **Having been** warned, he was careful. (আগেই সতর্ক করা হয়েছিল)

**নামপদের আগে না পরে?**
- এক শব্দ — আগে: a **broken** chair
- phrase — পরে: the chair **broken by the boy**

**নিয়ম:** participle phrase-এর কর্তা আর প্রধান clause-এর কর্তা **এক** হতে হবে (অংশ ৫)।

দুটো বাক্য জোড়ার সময় প্রথমে দেখো দুই কাজের কর্তা এক কিনা। এক হলে প্রথম বাক্যের ক্রিয়াকে -ing বা having + V3 করে কর্তা বাদ দাও। কাজ দুটো একসঙ্গে ঘটলে -ing, একটা শেষ হওয়ার পর অন্যটা হলে having + V3।

**মনে রাখার উপায়:** "একসঙ্গে — -ing; শেষ করে — having + V3; কর্মবাচ্য — V3।"

**পরীক্ষার ফাঁদ:** "Having finish the work, he went home." → having-এর পরে V3: **Having finished the work, he went home.**`,
      rules: [
        { formula: '-ing = active / ongoing · V3 = passive / completed · having + V3 = earlier action', note: 'ভাব দেখে participle বাছো।' },
        { formula: 'participle phrase subject = main clause subject', note: 'দুই অংশের কর্তা এক হতে হবে।' },
      ],
      examples: [
        ex('চলন্ত ট্রেন থেকে লাফিও না।', 'Do not jump from a running train.', 'present participle — মনে রাখো।'),
        ex('ভাঙা কাপটা ফেলে দাও।', 'Throw away the broken cup.', 'past participle — মনে রাখো।'),
        ex('কাজ শেষ করে সে বাড়ি গেল।', 'Having finished the work, he went home.', 'আগে শেষ — having + V3।'),
        ex('বাঘটা দেখে সে পালাল।', 'Seeing the tiger, he ran away.', 'প্রায় একসঙ্গে — -ing।'),
        ex('তাড়াহুড়োয় লেখা চিঠিটায় ভুল ছিল।', 'Written in haste, the letter had errors.', 'কর্মবাচ্য — V3।'),
        ex('ক্লান্ত থাকায় সে তাড়াতাড়ি ঘুমোল।', 'Being tired, he slept early.', 'কারণ — being।'),
      ],
      translate: [
        { bn: 'কাজ শেষ করে সে বাড়ি গেল।', en: 'Having finished the work, he went home.', literal: 'Finishing the work, he went home.', note: 'আগে শেষ — having + V3।' },
        { bn: 'বাঘটা দেখে সে পালাল।', en: 'Seeing the tiger, he ran away.', note: 'প্রায় একসঙ্গে — -ing।' },
        { bn: 'ভাঙা কাপটা ফেলে দাও।', en: 'Throw away the broken cup.' },
        { bn: 'দুপুরের খাওয়া সেরে আমরা বেরোলাম।', en: 'Having eaten lunch, we went out.' },
      ],
      rightWrong: [
        { wrong: 'Having finish the work, he went home.', right: 'Having finished the work, he went home.', why: 'having-এর পরে V3।' },
        { wrong: 'The film was very bored.', right: 'The film was very boring.', why: 'জিনিস — -ing বিশেষণ।' },
        { wrong: 'Throw away the breaking cup.', right: 'Throw away the broken cup.', why: 'সম্পন্ন — V3।' },
      ],
      mistakes: [
        { title: 'having-এর পরে V1 / V2', body: '**Having ate, Having eat** ভুল — **Having eaten।**' },
        { title: 'bored / boring উল্টো', body: '**I am boring** মানে "আমি বিরক্তিকর মানুষ"! বোঝাতে চাইলে "আমি বিরক্ত" — **I am bored।**' },
      ],
      realLife: 'ঘটনা বর্ণনায়: **"Having reached the village, we rested under a banyan tree. Seeing the dark clouds, the farmers hurried home. Tired and hungry, we finally reached the guest house."**',
      revision: [
        '-ing — চলমান / সক্রিয়; V3 — সম্পন্ন / কর্মবাচ্য।',
        'having + V3 — আগে একটা কাজ শেষ, তারপর আরেকটা।',
        'boring — কারণ; bored — অনুভূতি।',
        'participle phrase আর প্রধান clause-এর কর্তা এক।',
      ],
      items: [
        q('mcq', 1, 'nonfinite.participle', { prompt: { en: 'Throw away the ___ cup.', bn: '"ভাঙা কাপ"' }, options: ['breaking', 'broken', 'broke'], answer: 1, whyWrong: ['সম্পন্ন — V3।', null, 'V2 বিশেষণ হয় না।'] }, 'সম্পন্ন — broken।'),
        q('mcq', 1, 'nonfinite.participle', { prompt: { en: 'Do not jump from a ___ train.', bn: '"চলন্ত ট্রেন"' }, options: ['running', 'run', 'ran'], answer: 0, whyWrong: [null, 'V1 বিশেষণ হয় না।', 'V2 বিশেষণ হয় না।'] }, 'চলমান — -ing।'),
        q('mcq', 2, 'nonfinite.participle', { prompt: { en: '___ the work, he went home.', bn: '"কাজ শেষ করে (তারপর)"' }, options: ['Having finished', 'Having finish', 'Finish'], answer: 0, whyWrong: [null, 'having-এর পরে V3।', 'আদেশ হয়ে যায়।'] }, 'having + V3 — এই নিয়ম।'),
        q('mcq', 2, 'nonfinite.participle', { prompt: { en: 'The lecture was long and ___.', bn: 'বক্তৃতাটা বিরক্তিকর।' }, options: ['bored', 'boring', 'bore'], answer: 1, whyWrong: ['bored — অনুভূতি।', null, 'এখানে bore চলে না।'] }, 'কারণ — boring।'),
        q('mcq', 3, 'nonfinite.participle', { prompt: { en: 'He saw the tiger. He ran away.', bn: 'participle দিয়ে জোড়ো।' }, options: ['Seeing the tiger, he ran away.', 'Seen the tiger, he ran away.', 'Having see the tiger, he ran away.'], answer: 0, whyWrong: [null, 'V3 কর্মবাচ্য বোঝায়।', 'having-এর পরে V3।'] }, 'একসঙ্গে — -ing।'),
        q('mcq', 3, 'nonfinite.participle', { prompt: { en: 'The letter was written in haste. It had many errors.', bn: 'participle দিয়ে জোড়ো।' }, options: ['Writing in haste, the letter had many errors.', 'Written in haste, the letter had many errors.', 'Having writing in haste, the letter had many errors.'], answer: 1, whyWrong: ['চিঠি নিজে লেখে না — কর্মবাচ্য।', null, 'ভুল গঠন।'] }, 'কর্মবাচ্য — V3।'),
        q('fill', 1, 'nonfinite.participle', { prompt: { en: 'I was ___ during the long speech. (bore)', bn: '"আমি বিরক্ত হয়েছিলাম"' }, accept: ['bored'] }, 'অনুভূতি — bored।'),
        q('fill', 2, 'nonfinite.participle', { prompt: { en: 'Having ___ lunch, we went out. (eat)', bn: 'V3 লেখো।' }, accept: ['eaten', 'had'] }, 'having + V3 — এই নিয়ম।'),
        q('error', 2, 'nonfinite.participle', { prompt: TAP, segments: ['Having complete', 'his homework,', 'the boy went out to play.'], wrong: 0, fix: 'Having completed' }, 'having + V3 — এই নিয়ম।'),
        q('error', 3, 'nonfinite.participle', { prompt: TAP, segments: ['The children were', 'very exciting', 'about the trip.'], wrong: 1, fix: 'very excited' }, 'অনুভূতি — excited।'),
        q('correct', 2, 'nonfinite.participle', { prompt: { en: 'Having finish the work, he went home.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Having finished the work, he went home.', 'Having finished his work, he went home.'] }, 'having + V3 — এই নিয়ম।'),
        q('translate', 2, 'nonfinite.participle', { prompt: { bn: 'হোমওয়ার্ক শেষ করে সে খেলতে গেল।' }, accept: ['Having finished his homework, he went out to play.', 'Having finished his homework, he went to play.', 'Having completed his homework, he went out to play.', 'Having completed his homework, he went to play.', 'Having finished her homework, she went out to play.', 'Having finished her homework, she went to play.', 'Having completed her homework, she went out to play.', 'Having completed her homework, she went to play.'] }, 'having + V3 — আগে শেষ।'),
        q('build', 3, 'nonfinite.participle', { prompt: { bn: 'participle দিয়ে সাজাও: "দুপুরের খাওয়া সেরে আমরা বেরোলাম।"' }, words: ['Having', 'eaten', 'lunch,', 'we', 'went', 'out.'], accept: ['Having eaten lunch, we went out.'] }, 'having + V3 — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Verb + -ing or verb + to?', bn: 'কোন ক্রিয়ার পরে -ing, কোনটার পরে to?' },
      minutes: 14,
      concepts: ['nonfinite.verb_patterns'],
      learn: 'কিছু ক্রিয়ার পরে **-ing** বসে: **enjoy, avoid, finish, mind, practise, suggest, deny, keep, give up, can\'t help**: I enjoy **reading**. কিছুর পরে **to + V1**: **want, decide, hope, agree, refuse, promise, plan, expect, learn, afford**: She decided **to leave**. আর কয়েকটার পরে দুটোই চলে, কিন্তু **অর্থ বদলায়**: **stop, remember, forget, try** — He stopped **smoking** (ধূমপান ছেড়ে দিল) / He stopped **to smoke** (ধূমপান করার জন্য থামল)।',
      why: '"I enjoy to read", "He avoided to meet me", "She suggested to go" — error spotting-এর একেবারে নিয়মিত ভুল। আর stop / remember-এর দুই অর্থ উচ্চতর পরীক্ষায় অর্থ বোঝার প্রশ্ন হিসেবে আসে। এই তালিকা মুখস্থ করা ছাড়া পথ নেই।',
      concept: `**ক্রিয়া + -ing**
enjoy · avoid · finish · mind · practise · suggest · deny · keep · give up · can't help · consider · miss · admit · postpone / put off

**ক্রিয়া + to + V1**
want · decide · hope · agree · refuse · promise · plan · expect · learn · afford · offer · manage · fail · wish

**দুটোই — অর্থ বদলায়**

| ক্রিয়া | + -ing | + to V1 |
|---|---|---|
| stop | He stopped **smoking**. (ছেড়ে দিল) | He stopped **to smoke**. (ধূমপানের জন্য থামল) |
| remember | I remember **meeting** him. (আগে দেখা হয়েছিল, মনে আছে) | Remember **to lock** the door. (তালা দিতে ভুলো না) |
| forget | I'll never forget **seeing** the sea. (দেখার স্মৃতি) | I forgot **to bring** my pen. (আনতে ভুলে গেছি) |
| try | Try **adding** salt. (পরীক্ষা করে দেখো) | I tried **to lift** it. (চেষ্টা করলাম) |`,
      explain: `**-ing মানে সাধারণত আগের বা চলমান কাজ; to মানে পরের কাজ বা উদ্দেশ্য:**
- remember **meeting** — দেখা হয়ে গেছে, এখন মনে পড়ছে।
- remember **to meet** — দেখা করতে হবে, ভুলো না।

**দুটোই, অর্থ প্রায় একই:** like, love, hate, begin, start, continue, prefer।
- It began **raining** / **to rain**.

**suggest-এর ফাঁদ:** suggest + **-ing** বা suggest **that … should**; suggest **to** + V1 নয়।
- He suggested **going** out. / He suggested **that we should go** out.

**mind — প্রশ্ন আর অনুরোধে:** Would you mind **opening** the window? (to open ✗)

**ক্রিয়া + কর্ম + to:** want / ask / tell / allow / advise + কর্ম + to V1।
- I want **him to come**. (want that he comes ✗)

**allow / advise — কর্ম না থাকলে -ing:** They don't allow **smoking** here. / They don't allow **us to smoke** here.

এই তালিকাগুলো মুখস্থ করার সহজ কৌশল হলো প্রতিটা ক্রিয়া দিয়ে নিজের জীবনের একটা বাক্য বানানো — I enjoy playing football, I decided to learn English। নিজের বাক্য সহজে মনে থাকে, আর পরীক্ষায় শুনেই ভুলটা কানে লাগে।

পরীক্ষার আগে তালিকা দুটো একবার জোরে পড়ে নাও।

**মনে রাখার উপায়:** "enjoy, avoid, finish, mind, suggest — -ing; want, decide, hope, agree, refuse — to।"

**পরীক্ষার ফাঁদ:** "He avoided to meet me." → **He avoided meeting me.**`,
      rules: [
        { formula: 'enjoy / avoid / finish / mind / suggest / deny + V-ing', note: 'এদের পরে -ing।' },
        { formula: 'want / decide / hope / agree / refuse / promise + to V1', note: 'এদের পরে to + V1।' },
      ],
      examples: [
        ex('আমি বই পড়তে ভালোবাসি।', 'I enjoy reading.', 'enjoy + -ing — মনে রাখো।'),
        ex('সে চলে যাওয়ার সিদ্ধান্ত নিল।', 'She decided to leave.', 'decide + to — মনে রাখো।'),
        ex('সে ধূমপান ছেড়ে দিল।', 'He stopped smoking.', 'stop + -ing = ছেড়ে দেওয়া।'),
        ex('দরজায় তালা দিতে ভুলো না।', 'Remember to lock the door.', 'remember + to = মনে করে করা।'),
        ex('সে আমার সঙ্গে দেখা করা এড়িয়ে গেল।', 'He avoided meeting me.', 'avoid + -ing — মনে রাখো।'),
        ex('জানালাটা একটু খুলবেন?', 'Would you mind opening the window?', 'mind + -ing — মনে রাখো।'),
      ],
      translate: [
        { bn: 'সে আমার সঙ্গে দেখা করা এড়িয়ে গেল।', en: 'He avoided meeting me.', literal: 'He avoided to meet me.', note: 'avoid + -ing — মনে রাখো।' },
        { bn: 'সে ধূমপান ছেড়ে দিল।', en: 'He stopped smoking.', note: 'stop + -ing — ছেড়ে দেওয়া।' },
        { bn: 'আমি কলম আনতে ভুলে গেছি।', en: 'I forgot to bring my pen.' },
        { bn: 'আমি চাই সে আসুক।', en: 'I want him to come.' },
      ],
      rightWrong: [
        { wrong: 'I enjoy to read novels.', right: 'I enjoy reading novels.', why: 'enjoy + -ing — মনে রাখো।' },
        { wrong: 'He suggested to go out.', right: 'He suggested going out.', why: 'suggest + -ing — মনে রাখো।' },
        { wrong: 'I want that he comes.', right: 'I want him to come.', why: 'want + কর্ম + to।' },
      ],
      mistakes: [
        { title: 'stop + -ing আর stop + to গুলিয়ে ফেলা', body: '**He stopped to smoke** মানে ধূমপান করার জন্য থামল — ছেড়ে দেওয়া নয়। ছেড়ে দেওয়া: **He stopped smoking।**' },
        { title: 'finish / mind + to — ভুল ব্যবহার', body: '**finish to write, mind to wait** ভুল — **finish writing, mind waiting।**' },
      ],
      realLife: 'বন্ধুকে পরামর্শ: **"Stop worrying about the result. Remember to carry your admit card. Avoid eating outside before the exam, and try to sleep early."**',
      revision: [
        'enjoy, avoid, finish, mind, suggest, deny, keep + -ing — মনে রাখো।',
        'want, decide, hope, agree, refuse, promise, plan + to — মনে রাখো।',
        'stop / remember / forget / try — দুটোই, অর্থ আলাদা।',
        'want / ask / tell + কর্ম + to V1।',
      ],
      items: [
        q('mcq', 1, 'nonfinite.verb_patterns', { prompt: { en: 'I enjoy ___ novels.', bn: 'ঠিক রূপ বাছো।' }, options: ['to read', 'reading', 'read'], answer: 1, whyWrong: ['enjoy + -ing — মনে রাখো।', null, 'enjoy-এর পরে V1 নয়।'] }, 'enjoy + -ing — এই নিয়ম।'),
        q('mcq', 1, 'nonfinite.verb_patterns', { prompt: { en: 'She decided ___ the job.', bn: 'ঠিক রূপ বাছো।' }, options: ['leaving', 'to leave', 'leave'], answer: 1, whyWrong: ['decide + to — মনে রাখো।', null, 'to লাগে।'] }, 'decide + to — এই নিয়ম।'),
        q('mcq', 2, 'nonfinite.verb_patterns', { prompt: { en: 'He stopped smoking.', bn: 'অর্থ কী?' }, options: ['ধূমপান করার জন্য থামল।', 'ধূমপান ছেড়ে দিল।', 'ধূমপান শুরু করল।'], answer: 1, whyWrong: ['সেটা stopped to smoke।', null, 'অর্থ উল্টো।'] }, 'stop + -ing = ছেড়ে দেওয়া।'),
        q('mcq', 2, 'nonfinite.verb_patterns', { prompt: { en: 'Would you mind ___ the window?', bn: 'ঠিক রূপ বাছো।' }, options: ['to open', 'opening', 'open'], answer: 1, whyWrong: ['mind + -ing — মনে রাখো।', null, 'mind-এর পরে V1 নয়।'] }, 'mind + -ing — এই নিয়ম।'),
        q('mcq', 3, 'nonfinite.verb_patterns', { prompt: { en: 'I remember ___ him at the wedding last year.', bn: '"আগে দেখা হয়েছিল — মনে আছে"' }, options: ['to meet', 'meeting', 'meet'], answer: 1, whyWrong: ['to = ভবিষ্যতে করতে হবে।', null, 'V1 চলে না।'] }, 'আগের ঘটনা — -ing।'),
        q('mcq', 3, 'nonfinite.verb_patterns', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He suggested to go out.', 'He suggested going out.', 'He suggested us to go out.'], answer: 1, whyWrong: ['suggest + to নয়।', null, 'suggest + কর্ম + to নয়।'] }, 'suggest + -ing — এই নিয়ম।'),
        q('fill', 1, 'nonfinite.verb_patterns', { prompt: { en: 'Remember ___ lock the door.', bn: '"তালা দিতে ভুলো না"' }, accept: ['to'] }, 'ভবিষ্যতের কাজ — to।'),
        q('fill', 2, 'nonfinite.verb_patterns', { prompt: { en: 'He avoided ___ me. (meet)', bn: 'ঠিক রূপ লেখো।' }, accept: ['meeting'] }, 'avoid + -ing — এই নিয়ম।'),
        q('error', 2, 'nonfinite.verb_patterns', { prompt: TAP, segments: ['Have you finished', 'to write', 'the report?'], wrong: 1, fix: 'writing' }, 'finish + -ing — এই নিয়ম।'),
        q('error', 3, 'nonfinite.verb_patterns', { prompt: TAP, segments: ['The manager refused', 'giving us', 'a holiday.'], wrong: 1, fix: 'to give us' }, 'refuse + to — এই নিয়ম।'),
        q('correct', 2, 'nonfinite.verb_patterns', { prompt: { en: 'I want that he comes early.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I want him to come early.'] }, 'want + কর্ম + to।'),
        q('translate', 2, 'nonfinite.verb_patterns', { prompt: { bn: 'আমি কলম আনতে ভুলে গেছি।' }, accept: ['I forgot to bring my pen.', 'I have forgotten to bring my pen.', 'I forgot to bring a pen.', 'I have forgotten to bring a pen.', 'I forgot to bring the pen.'] }, 'forget + to — করতে ভুলে যাওয়া।'),
        q('translate', 3, 'nonfinite.verb_patterns', { prompt: { bn: 'সে আমার সঙ্গে দেখা করা এড়িয়ে গেল।' }, accept: ['He avoided meeting me.', 'She avoided meeting me.', 'He avoided seeing me.', 'She avoided seeing me.'] }, 'avoid + -ing — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'The dangling participle and other errors', bn: 'ঝুলন্ত participle আর অন্য ভুল' },
      minutes: 10,
      concepts: ['nonfinite.dangling'],
      learn: '**Dangling (ঝুলন্ত) participle** হয় যখন participle phrase-এর কর্তা আর প্রধান clause-এর কর্তা **আলাদা**, কিন্তু বাক্য পড়ে মনে হয় এক: **Walking** down the road, **a tree** fell on me. — মনে হয় গাছ হাঁটছিল! ঠিক: **While I was walking** down the road, a tree fell on me. নিয়ম: participle-এর ঠিক পরে যে কর্তা আসবে, **সে-ই কাজটা করেছে** — না হলে clause লেখো।',
      why: 'উচ্চতর পরীক্ষার error spotting আর sentence improvement-এ ঝুলন্ত participle খুব প্রিয় প্রশ্ন — বাক্যে ব্যাকরণের ভুল চোখে পড়ে না, কিন্তু যুক্তি ভেঙে যায়। আনুষ্ঠানিক চিঠি আর প্রতিবেদনে এই ভুল লেখকের অসাবধানতা প্রকাশ করে।',
      concept: `**ঝুলন্ত বনাম ঠিক**

| ✗ ঝুলন্ত | ✓ ঠিক |
|---|---|
| Walking down the road, a tree fell on me. | While I was walking down the road, a tree fell on me. |
| Reaching the station, the train had left. | When I reached the station, the train had left. |
| Being a rainy day, we stayed indoors. | It being a rainy day, we stayed indoors. / As it was a rainy day, we stayed indoors. |
| Having finished dinner, the TV was switched on. | Having finished dinner, we switched on the TV. |

**পরীক্ষা:** participle-এর কাজটা কে করছে? → সেই কর্তা কি কমার ঠিক পরে আছে?`,
      explain: `**সমাধানের দুই উপায়:**
1. প্রধান clause-এর কর্তা বদলাও: Having finished dinner, **we** switched on the TV.
2. participle phrase-কে clause করো: **After we had finished** dinner, the TV was switched on.

**নিজস্ব কর্তা দিয়ে (absolute phrase):** participle-এর আগে আলাদা কর্তা বসালে ঠিক হয়ে যায়।
- **The sun having set**, we went home.
- **It being** a holiday, the office was closed.
- **Weather permitting**, the match will be held.

**অন্য চেনা ভুল:**
| ✗ | ✓ | কারণ |
|---|---|---|
| He is capable to do it. | He is capable **of doing** it. | capable of + -ing |
| She insisted to go. | She insisted **on going**. | insist on + -ing |
| I am interested to learn. | I am interested **in learning**. | interested in + -ing (সাধারণত) |
| He prevented me to go. | He prevented me **from going**. | prevent from + -ing |
| I congratulate you for winning. | I congratulate you **on winning**. | congratulate on |

**কিছু স্থায়ী ব্যতিক্রম (dangling মনে হলেও চলে):** generally speaking, considering, judging by, talking of — এগুলো বাক্যের সাধারণ মন্তব্য।
- **Generally speaking**, Bengalis love fish.

লেখার পর participle দিয়ে শুরু হওয়া প্রতিটা বাক্যে থেমে নিজেকে জিজ্ঞেস করো — কাজটা কে করেছে, আর কমার পরে সেই কর্তা আছে কিনা। না থাকলে কর্তা বদলাও বা clause লেখো। এই একটা অভ্যাসেই লেখার মান অনেক বেড়ে যায়।

**মনে রাখার উপায়:** "কমার পরের কর্তা = participle-এর কাজের কর্তা।"

**পরীক্ষার ফাঁদ:** "Being a rainy day, we stayed indoors." → আমরা বৃষ্টির দিন নই: **It being a rainy day, we stayed indoors.**`,
      rules: [
        { formula: 'participle phrase, + its own doer as subject', note: 'কমার পরের কর্তাই participle-এর কাজের কর্তা।' },
        { formula: 'capable of / insist on / prevent from / interested in + V-ing', note: 'এদের পরে preposition + -ing।' },
      ],
      examples: [
        ex('রাস্তা দিয়ে হাঁটার সময় একটা গাছ আমার ওপর পড়ল।', 'While I was walking down the road, a tree fell on me.', 'কর্তা আলাদা — clause।'),
        ex('রাতের খাবার শেষ করে আমরা টিভি চালালাম।', 'Having finished dinner, we switched on the TV.', 'কর্তা এক।'),
        ex('বৃষ্টির দিন হওয়ায় আমরা ঘরে রইলাম।', 'It being a rainy day, we stayed indoors.', 'নিজস্ব কর্তা — it।'),
        ex('সূর্য ডোবার পর আমরা বাড়ি ফিরলাম।', 'The sun having set, we went home.', 'absolute phrase — মনে রাখো।'),
        ex('সে যাওয়ার জন্য জোর করল।', 'She insisted on going.', 'insist on + -ing — মনে রাখো।'),
        ex('বৃষ্টি আমাদের খেলতে দিল না।', 'The rain prevented us from playing.', 'prevent from + -ing — মনে রাখো।'),
      ],
      translate: [
        { bn: 'স্টেশনে পৌঁছে দেখলাম ট্রেন চলে গেছে।', en: 'When I reached the station, the train had left.', literal: 'Reaching the station, the train had left.', note: 'ট্রেন পৌঁছায়নি — কর্তা আলাদা।' },
        { bn: 'বৃষ্টির দিন হওয়ায় আমরা ঘরে রইলাম।', en: 'As it was a rainy day, we stayed indoors.', note: 'আমরা বৃষ্টির দিন নই।' },
        { bn: 'সে যাওয়ার জন্য জোর করল।', en: 'She insisted on going.' },
        { bn: 'সে কাজটা করতে সক্ষম।', en: 'He is capable of doing the work.' },
      ],
      rightWrong: [
        { wrong: 'Walking down the road, a tree fell on me.', right: 'While I was walking down the road, a tree fell on me.', why: 'গাছ হাঁটছিল না।' },
        { wrong: 'He is capable to do it.', right: 'He is capable of doing it.', why: 'capable of + -ing — মনে রাখো।' },
        { wrong: 'The rain prevented us to play.', right: 'The rain prevented us from playing.', why: 'prevent from + -ing — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'passive প্রধান clause-এ ঝুলন্ত participle', body: '**Having checked the papers, the results were announced।** — ফল কাগজ দেখেনি। ঠিক: **Having checked the papers, the board announced the results।**' },
        { title: 'insist / prevent + to — ভুল ব্যবহার', body: '**insist to, prevent … to** ভুল — **insist on + -ing, prevent … from + -ing।**' },
      ],
      realLife: 'প্রতিবেদনে: **"Having inspected the site, the engineers approved the plan. Weather permitting, work will begin on Monday. Heavy rain may prevent us from finishing on time."**',
      revision: [
        'participle phrase-এর পরের কর্তাই কাজের কর্তা।',
        'কর্তা আলাদা হলে clause লেখো বা নিজস্ব কর্তা বসাও।',
        'It being …, The sun having set … — absolute phrase — মনে রাখো।',
        'capable of, insist on, prevent from + -ing — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'nonfinite.dangling', { prompt: { bn: 'কোন বাক্যে ঝুলন্ত participle আছে?' }, options: ['Seeing the police, the thief ran away.', 'Walking down the road, a tree fell on me.', 'Hearing the news, she cried.'], answer: 1, whyWrong: ['ঠিক — চোরই দেখেছে।', null, 'ঠিক — সে-ই শুনেছে।'] }, 'গাছ হাঁটছিল না।'),
        q('mcq', 1, 'nonfinite.dangling', { prompt: { en: 'He is capable ___ it.', bn: 'ঠিক রূপ বাছো।' }, options: ['to do', 'of doing', 'for doing'], answer: 1, whyWrong: ['capable-এর পরে to নয়।', null, 'for নয়।'] }, 'capable of + -ing — এই নিয়ম।'),
        q('mcq', 2, 'nonfinite.dangling', { prompt: { en: 'Reaching the station, the train had left.', bn: 'সংশোধিত রূপ কোনটি?' }, options: ['When I reached the station, the train had left.', 'Reaching the station, had the train left.', 'The train reaching the station had left.'], answer: 0, whyWrong: [null, 'প্রশ্নের ক্রম — অর্থহীন।', 'অর্থ বদলে গেছে।'] }, 'কর্তা আলাদা — clause।'),
        q('mcq', 2, 'nonfinite.dangling', { prompt: { en: 'The rain prevented us ___.', bn: 'ঠিক রূপ বাছো।' }, options: ['to play', 'from playing', 'playing'], answer: 1, whyWrong: ['prevent-এর পরে to নয়।', null, 'from লাগে।'] }, 'prevent from + -ing — এই নিয়ম।'),
        q('mcq', 3, 'nonfinite.dangling', { prompt: { en: 'Being a rainy day, we stayed indoors.', bn: 'সংশোধিত রূপ কোনটি?' }, options: ['It being a rainy day, we stayed indoors.', 'Being a rainy day, we were indoors.', 'We being a rainy day stayed indoors.'], answer: 0, whyWrong: [null, 'একই ভুল রয়ে গেছে।', 'অর্থহীন।'] }, 'নিজস্ব কর্তা — it।'),
        q('mcq', 3, 'nonfinite.dangling', { prompt: { en: 'Having checked the papers, the results were announced.', bn: 'সংশোধিত রূপ কোনটি?' }, options: ['Having checked the papers, the board announced the results.', 'Having checked the papers, were the results announced.', 'Checked the papers, the results were announced.'], answer: 0, whyWrong: [null, 'প্রশ্নের ক্রম — ভুল।', 'একই সমস্যা।'] }, 'কর্তা বদলাও — the board।'),
        q('fill', 1, 'nonfinite.dangling', { prompt: { en: 'She insisted ___ going.', bn: 'ঠিক preposition লেখো।' }, accept: ['on'] }, 'insist on + -ing — এই নিয়ম।'),
        q('fill', 2, 'nonfinite.dangling', { prompt: { en: 'The sun having ___, we went home. (set)', bn: 'V3 লেখো।' }, accept: ['set'] }, 'absolute phrase — having + V3 — এই নিয়ম।'),
        q('error', 2, 'nonfinite.dangling', { prompt: TAP, segments: ['She insisted', 'to pay', 'for the dinner.'], wrong: 1, fix: 'on paying' }, 'insist on + -ing — এই নিয়ম।'),
        q('error', 3, 'nonfinite.dangling', { prompt: TAP, segments: ['Climbing the hill,', 'the view', 'was beautiful.'], wrong: 1, fix: 'we found the view' }, 'দৃশ্য পাহাড়ে চড়েনি।'),
        q('correct', 2, 'nonfinite.dangling', { prompt: { en: 'He is capable to solve this problem.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He is capable of solving this problem.', 'He is able to solve this problem.'] }, 'capable of + -ing — এই নিয়ম।'),
        q('translate', 2, 'nonfinite.dangling', { prompt: { bn: 'বৃষ্টি আমাদের খেলতে দিল না।' }, accept: ['The rain prevented us from playing.', 'The rain stopped us from playing.', 'The rain did not let us play.', 'Rain prevented us from playing.'] }, 'prevent from + -ing — এই নিয়ম।'),
        q('translate', 3, 'nonfinite.dangling', { prompt: { bn: 'স্টেশনে পৌঁছে দেখলাম ট্রেন চলে গেছে।' }, accept: ['When I reached the station, the train had left.', 'When I reached the station, the train had already left.', 'When I reached the station, I found that the train had left.', 'Reaching the station, I found that the train had left.', 'On reaching the station, I found that the train had left.', 'By the time I reached the station, the train had left.', 'When I got to the station, the train had left.'] }, 'কর্তা ঠিক রাখো।'),
      ],
    }),
  ],
};
