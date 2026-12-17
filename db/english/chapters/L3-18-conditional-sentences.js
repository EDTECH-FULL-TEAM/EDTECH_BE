'use strict';

/**
 * L3-18 Conditional Sentences (real). Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the zero conditional (general truths: If you heat ice, it melts), the first conditional (real future:
 * If it rains, we will stay home; no will after if), unless = if … not, and translating Bengali যদি…তবে and the
 * "-লে" form (বৃষ্টি হলে, তুমি এলে). Imagined conditionals (second, third, mixed) come in L4-08; "If I were …"
 * was introduced in L3-12.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-18-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-18',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বাস্তব শর্তের বাক্য: সবসময় সত্য এমন নিয়ম (If you heat ice, it melts), ভবিষ্যতে সত্যিই ঘটতে পারে এমন শর্ত (If it rains, we will stay home — if-এর পরে will নয়), unless = if…not, আর বাংলার "যদি…তবে" ও "-লে" (বৃষ্টি হলে, তুমি এলে) থেকে ঠিক ইংরেজি।',
    en: 'Real conditionals: zero and first conditional, unless, and translating Bengali if…then and the -le form.',
  },
  prerequisites: ['L2-10', 'L3-17'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Zero conditional: general truths', bn: 'সবসময় সত্য — zero conditional' },
      minutes: 10,
      concepts: ['cond.zero'],
      learn: 'যে শর্ত পূরণ হলে ফলটা **সবসময়** ঘটে — বিজ্ঞানের নিয়ম, প্রকৃতির নিয়ম, রোজকার অভ্যাস — সেখানে **দুই অংশেই present**: If you **heat** ice, it **melts**. If it **rains**, the road **gets** muddy. এখানে if-এর বদলে **when** বসালেও অর্থ প্রায় এক: **When** you heat ice, it melts. এর নাম **zero conditional**।',
      why: 'বিজ্ঞান, স্বাস্থ্য, নিয়ম-কানুন নিয়ে লেখায় এই ছাঁচ লাগে: "If you don\'t water plants, they die. If we waste water, we face scarcity." বাঙালি ছাত্রছাত্রীরা অনেক সময় এখানে will বসায় ("If you heat ice, it will melt") — ভুল নয়, কিন্তু সাধারণ সত্যে present-ই স্বাভাবিক। আর কর্তা he / she হলে s ভুলে যাওয়া ("If he eat late, he feel sick") খুব চেনা।',
      concept: `**ছাঁচ:** If + present, present

| শর্ত (if) | ফল |
|---|---|
| If you heat ice, | it **melts**. |
| If it rains, | the road **gets** muddy. |
| If I drink tea at night, | I **can't** sleep. |
| If you mix red and yellow, | you **get** orange. |

**if = when** (সবসময় ঘটে বলে): **When** you heat ice, it melts.

বাংলা: "বরফ গরম করলে গলে যায়।" — "গলে যায়" সবসময়।`,
      explain: `**কখন zero conditional:**
| ধরন | উদাহরণ |
|---|---|
| বিজ্ঞানের নিয়ম | If you heat water to 100 °C, it **boils**. |
| প্রকৃতি | If plants don't get water, they **die**. |
| অভ্যাস | If I **am** late, my mother **worries**. |
| নির্দেশ | If the light **is** red, **stop**. (দ্বিতীয় অংশে আদেশ) |

**দুই অংশেই present — s মেলাও:**
- If he **eats** late, he **feels** sick. (eat / feel ✗)
- If the bus **is** full, we **walk**.

**ক্রম বদলানো যায় — তখন কমা লাগে না:**
- If you heat ice**,** it melts. (if শুরুতে — কমা)
- Ice melts if you heat it. (if পরে — কমা নয়)

**না-বাচক শর্ত:** If you **don't** water plants, they die.

**zero বনাম first (পরের অংশ):**
| zero | first |
|---|---|
| If it rains, the road **gets** muddy. (সবসময়) | If it rains tomorrow, the match **will** be cancelled. (একটা বিশেষ ভবিষ্যৎ) |

বিজ্ঞানের বই, স্বাস্থ্যের পোস্টার আর রান্নার নিয়মে এই ছাঁচ সবচেয়ে বেশি দেখা যায়, তাই এগুলো পড়ার সময় বাক্যগুলো খেয়াল করো। প্রতিটা উদাহরণে দেখো শর্ত আর ফল দুটোই এখনকার রূপে আছে কিনা।

**মনে রাখার উপায়:** ফলটা "সবসময়ই হয়" — বাংলায় "…লে …হয় / যায়" (গরম করলে গলে **যায়**) — তাহলে দুই দিকে present।

**পরীক্ষার ফাঁদ:** "If you will heat ice, it melts." — if-অংশে কখনও will নয়: **If you heat ice, it melts.**`,
      rules: [
        { formula: 'If + present, present (general truth)', note: 'সবসময় ঘটে — দুই অংশেই present।' },
        { formula: 'if = when here · no will after if', note: 'if-এর বদলে when চলে; if-অংশে will নয়।' },
      ],
      examples: [
        ex('বরফ গরম করলে গলে যায়।', 'If you heat ice, it melts.', 'দুই অংশেই present।'),
        ex('বৃষ্টি হলে রাস্তায় কাদা হয়।', 'If it rains, the road gets muddy.', 'সবসময় — present।'),
        ex('রাতে চা খেলে আমার ঘুম আসে না।', 'If I drink tea at night, I can\'t sleep.', 'অভ্যাস।'),
        ex('গাছে জল না দিলে গাছ মরে যায়।', 'If plants don\'t get water, they die.', 'না-বাচক শর্ত।'),
        ex('লাল আর হলুদ মেশালে কমলা হয়।', 'If you mix red and yellow, you get orange.', 'নিয়ম।'),
        ex('সে দেরিতে খেলে অসুস্থ বোধ করে।', 'If he eats late, he feels sick.', 'দুই দিকে s।'),
      ],
      translate: [
        { bn: 'বরফ গরম করলে গলে যায়।', en: 'If you heat ice, it melts.', literal: 'If you will heat ice, it will melt.', note: 'সাধারণ সত্যে দুই দিকে present।' },
        { bn: 'গাছে জল না দিলে গাছ মরে যায়।', en: 'If plants don\'t get water, they die.', note: 'না-বাচক শর্ত।' },
        { bn: 'বৃষ্টি হলে রাস্তায় কাদা হয়।', en: 'If it rains, the road gets muddy.' },
        { bn: 'আলো লাল হলে থামো।', en: 'If the light is red, stop.' },
      ],
      rightWrong: [
        { wrong: 'If you will heat ice, it melts.', right: 'If you heat ice, it melts.', why: 'if-অংশে will নয়।' },
        { wrong: 'If he eat late, he feel sick.', right: 'If he eats late, he feels sick.', why: 'he — দুই দিকে s।' },
        { wrong: 'If plants not get water, they die.', right: 'If plants don\'t get water, they die.', why: 'না-বাচকে don\'t।' },
      ],
      mistakes: [
        { title: 'if-অংশে will', body: '**If you will mix red and yellow…** ভুল — শর্তের অংশে সবসময় present: **If you mix red and yellow, you get orange।**' },
        { title: 'একবচনে s বাদ', body: '**If water boil, it make steam.** ভুল — **If water boils, it makes steam।**' },
      ],
      realLife: 'স্বাস্থ্য-সচেতনতার লেখায়: **"If you wash your hands before meals, you avoid many diseases. If children don\'t sleep enough, they feel tired in class."**',
      revision: [
        'সবসময় সত্য: If + present, present।',
        'এখানে if-এর বদলে when চলে।',
        'if-অংশে কখনও will নয়।',
        'if শুরুতে বসলে কমা; পরে বসলে কমা নয়।',
      ],
      items: [
        q('mcq', 1, 'cond.zero', { prompt: { bn: '"বরফ গরম করলে গলে যায়।" — কোনটি?' }, options: ['If you will heat ice, it melts.', 'If you heat ice, it melts.', 'If you heated ice, it melts.'], answer: 1, whyWrong: ['if-অংশে will নয়।', null, 'সাধারণ সত্যে present।'] }, 'দুই অংশেই present।'),
        q('mcq', 1, 'cond.zero', { prompt: { en: 'If it rains, the road ___ muddy.', bn: 'সবসময় সত্য — ঠিক রূপ বাছো।' }, options: ['get', 'gets', 'got'], answer: 1, whyWrong: ['the road একবচন।', null, 'সাধারণ সত্য — present।'] }, 'একবচন present — gets।'),
        q('mcq', 2, 'cond.zero', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['If he eat late, he feel sick.', 'If he eats late, he feels sick.', 'If he eats late, he feel sick.'], answer: 1, whyWrong: ['দুই দিকেই s বাদ।', null, 'দ্বিতীয় অংশে s বাদ।'] }, 'he — দুই দিকে s।'),
        q('mcq', 2, 'cond.zero', { prompt: { en: 'If plants ___ water, they die.', bn: '"গাছে জল না দিলে…"' }, options: ['not get', 'don\'t get', 'doesn\'t get'], answer: 1, whyWrong: ['না-বাচকে do লাগে।', null, 'plants বহুবচন।'] }, 'না-বাচক — don\'t get।'),
        q('mcq', 3, 'cond.zero', { prompt: { bn: 'কোন বাক্যে if-এর বদলে when বসালে অর্থ প্রায় একই থাকে?' }, options: ['If you heat water, it boils.', 'If it rains tomorrow, the match will be cancelled.', 'If I were rich, I would travel.'], answer: 0, whyWrong: [null, 'একটা বিশেষ ভবিষ্যৎ — when দিলে অর্থ বদলায়।', 'কল্পনা — when বসে না।'] }, 'সবসময় সত্য — if = when।'),
        q('mcq', 3, 'cond.zero', { prompt: { bn: 'কোন বাক্যে কমা ঠিক?' }, options: ['Ice melts, if you heat it.', 'If you heat ice, it melts.', 'If you heat ice it, melts.'], answer: 1, whyWrong: ['if পরে বসলে কমা লাগে না।', null, 'কমা ভুল জায়গায়।'] }, 'if শুরুতে — অংশের পরে কমা।'),
        q('fill', 1, 'cond.zero', { prompt: { en: 'If you mix red and yellow, you ___ orange.', bn: '"লাল আর হলুদ মেশালে কমলা হয়।"' }, accept: ['get'] }, 'সাধারণ সত্য — present।'),
        q('fill', 2, 'cond.zero', { prompt: { en: 'If water ___ to 100 °C, it boils. (reach)', bn: 'ঠিক রূপ লেখো।' }, accept: ['reaches'] }, 'water একবচন — reaches।'),
        q('error', 2, 'cond.zero', { prompt: TAP, segments: ['If you will drop', 'a glass,', 'it breaks.'], wrong: 0, fix: 'If you drop' }, 'if-অংশে will নয়।'),
        q('error', 3, 'cond.zero', { prompt: TAP, segments: ['If my mother', 'drink coffee at night,', 'she cannot sleep.'], wrong: 1, fix: 'drinks coffee at night,' }, 'একবচন — drinks।'),
        q('correct', 2, 'cond.zero', { prompt: { en: 'If you will heat ice, it melts.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['If you heat ice, it melts.', 'When you heat ice, it melts.'] }, 'if-অংশে present।'),
        q('translate', 2, 'cond.zero', { prompt: { bn: 'বৃষ্টি হলে রাস্তায় কাদা হয়।' }, accept: ['If it rains, the road gets muddy.', 'If it rains, the roads get muddy.', 'When it rains, the road gets muddy.', 'When it rains, the roads get muddy.', 'If it rains, the road becomes muddy.', 'When it rains, the road becomes muddy.', 'If it rains, the roads become muddy.', 'When it rains, the roads become muddy.'] }, 'দুই অংশে present।'),
        q('translate', 3, 'cond.zero', { prompt: { bn: 'গাছে জল না দিলে গাছ মরে যায়।' }, accept: ['If plants don\'t get water, they die.', 'If you don\'t water plants, they die.', 'If we don\'t water plants, they die.', 'If plants are not watered, they die.', 'Plants die if they don\'t get water.', 'Plants die if you don\'t water them.'] }, 'না-বাচক শর্ত, দুই দিকে present।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'First conditional: real future', bn: 'ভবিষ্যতের বাস্তব শর্ত — first conditional' },
      minutes: 12,
      concepts: ['cond.first'],
      learn: 'ভবিষ্যতে **সত্যিই ঘটতে পারে** এমন শর্ত আর তার ফল: **If + present, will + V1**। If it **rains** tomorrow, we **will stay** at home. If you **study** hard, you **will pass**. মূল নিয়ম: শর্তের অংশে (if-এর পরে) ভবিষ্যতের কথা হলেও **present**, ফলের অংশে **will**। ফলের অংশে will-এর বদলে **can, may, must, should** বা আদেশও বসতে পারে।',
      why: 'পরিকল্পনা, সতর্কতা, প্রতিশ্রুতি, নোটিস — সবখানে first conditional: "If you submit the form late, it will be rejected. If I get the job, I will help my family." বাঙালি ছাত্রছাত্রীদের সবচেয়ে চেনা ভুল — "If it will rain tomorrow, we will stay home", কারণ বাংলার "কাল বৃষ্টি হলে" শুনে ভবিষ্যৎ মনে হয়। পরীক্ষার error spotting-এ এটা প্রায় প্রতি বছর আসে।',
      concept: `**ছাঁচ:** If + present, will + V1

| শর্ত (present) | ফল (will) |
|---|---|
| If it **rains** tomorrow, | we **will stay** at home. |
| If you **study** hard, | you **will pass**. |
| If he **calls**, | I **will tell** him. |
| If I **get** the job, | I **will help** my family. |

**কাল ভবিষ্যৎ, তবু if-এর পরে present!**
If it **will rain** tomorrow ✗ → If it **rains** tomorrow ✓`,
      explain: `**ফলের অংশে will-এর বদলে অন্য modal বা আদেশ:**
| ফলে | উদাহরণ |
|---|---|
| can | If you finish early, you **can** go home. |
| may | If it rains, the match **may** be cancelled. |
| must / should | If you feel ill, you **should** see a doctor. |
| আদেশ | If you see him, **tell** him to call me. |

**না-বাচক:**
- If you **don't hurry**, you **will miss** the bus.
- If it **doesn't rain**, the crops **won't grow**.

**ক্রম বদলানো:** We will stay home **if** it rains. (কমা লাগে না)

**if-এর পরে কখন will চলে?** শুধু খুব ভদ্র অনুরোধে: If you **will** wait a moment, I'll fetch the file. (= দয়া করে অপেক্ষা করলে) — এটা আলাদা অর্থ, সাধারণ শর্তে নয়।

**সময়-শব্দেও একই নিয়ম (L3-17):** when, as soon as, before, after, until-এর পরে ভবিষ্যৎ বোঝাতেও present: **When** he **comes**, I will tell him.

**if বনাম when:**
- **If** he comes, … (আসবে কিনা নিশ্চিত নয়)
- **When** he comes, … (আসবেই, শুধু কখন)

নিজে অভ্যাস করতে আগামীকালের পরিকল্পনা নিয়ে পাঁচটা বাক্য লেখো — প্রতিটাতে একটা শর্ত আর একটা ফল থাকবে। তারপর দেখো if-এর পরের অংশে কোথাও will ঢুকে পড়েছে কিনা।

**মনে রাখার উপায়:** if হলো "দরজা" — দরজার ভেতরে will ঢুকতে পারে না। will থাকে ফলের ঘরে।

**পরীক্ষার ফাঁদ:** "If you will not work hard, you will fail." → **If you do not work hard, you will fail.**`,
      rules: [
        { formula: 'If + present, will / can / may / should + V1', note: 'ভবিষ্যতের বাস্তব শর্ত — if-অংশে present।' },
        { formula: 'If + present, imperative', note: 'ফলের অংশে আদেশও বসে।' },
      ],
      examples: [
        ex('কাল বৃষ্টি হলে আমরা বাড়িতে থাকব।', 'If it rains tomorrow, we will stay at home.', 'if-অংশে present।'),
        ex('ভালো করে পড়লে তুমি পাস করবে।', 'If you study hard, you will pass.', 'ফলে will।'),
        ex('তাড়াতাড়ি না করলে বাস ফসকাবে।', 'If you don\'t hurry, you will miss the bus.', 'না-বাচক শর্ত।'),
        ex('চাকরিটা পেলে আমি পরিবারকে সাহায্য করব।', 'If I get the job, I will help my family.', 'প্রতিশ্রুতি।'),
        ex('শরীর খারাপ লাগলে ডাক্তার দেখানো উচিত।', 'If you feel ill, you should see a doctor.', 'ফলে should।'),
        ex('ওর সঙ্গে দেখা হলে আমাকে ফোন করতে বোলো।', 'If you see him, tell him to call me.', 'ফলে আদেশ।'),
      ],
      translate: [
        { bn: 'কাল বৃষ্টি হলে আমরা বাড়িতে থাকব।', en: 'If it rains tomorrow, we will stay at home.', literal: 'If it will rain tomorrow, we will stay at home.', note: 'if-এর পরে will নয়।' },
        { bn: 'তাড়াতাড়ি না করলে বাস ফসকাবে।', en: 'If you don\'t hurry, you will miss the bus.', note: 'না-বাচক শর্তে don\'t।' },
        { bn: 'ভালো করে পড়লে তুমি পাস করবে।', en: 'If you study hard, you will pass.' },
        { bn: 'চাকরিটা পেলে আমি পরিবারকে সাহায্য করব।', en: 'If I get the job, I will help my family.' },
      ],
      rightWrong: [
        { wrong: 'If it will rain tomorrow, we will stay home.', right: 'If it rains tomorrow, we will stay home.', why: 'if-অংশে will নয়।' },
        { wrong: 'If you will not work hard, you will fail.', right: 'If you do not work hard, you will fail.', why: 'না-বাচক শর্তেও present।' },
        { wrong: 'If he comes, I tell him.', right: 'If he comes, I will tell him.', why: 'ভবিষ্যতের ফল — will।' },
      ],
      mistakes: [
        { title: '"কাল…হলে" শুনে if-এ will', body: 'বাংলার "কাল বৃষ্টি হলে" ভবিষ্যৎ বোঝায়, তবু ইংরেজিতে **If it rains tomorrow** — will শুধু ফলের অংশে।' },
        { title: 'দুই দিকেই present', body: '**If you study hard, you pass.** — সাধারণ সত্যের মতো শোনায়। নির্দিষ্ট ভবিষ্যতের ফল বলতে **you will pass।**' },
      ],
      realLife: 'নোটিসে: **"If you submit the form after 31 December, it will not be accepted. If you need help, please contact the office."**',
      revision: [
        'ভবিষ্যতের বাস্তব শর্ত: If + present, will + V1।',
        'if-অংশে কখনও will নয় — কাল ভবিষ্যৎ হলেও।',
        'ফলে can / may / should বা আদেশও চলে।',
        'if — অনিশ্চিত; when — নিশ্চিত, শুধু সময় অজানা।',
      ],
      items: [
        q('mcq', 1, 'cond.first', { prompt: { bn: '"কাল বৃষ্টি হলে আমরা বাড়িতে থাকব।" — কোনটি?' }, options: ['If it will rain tomorrow, we will stay at home.', 'If it rains tomorrow, we will stay at home.', 'If it rains tomorrow, we stay at home will.'], answer: 1, whyWrong: ['if-অংশে will নয়।', null, 'ক্রম ভুল।'] }, 'if-অংশে present, ফলে will।'),
        q('mcq', 1, 'cond.first', { prompt: { en: 'If you study hard, you ___ pass.', bn: 'ঠিক শব্দ বাছো।' }, options: ['will', 'would', 'are'], answer: 0, whyWrong: [null, 'would কল্পনায় (L3-12)।', 'are + pass অসম্ভব।'] }, 'ফলে will।'),
        q('mcq', 2, 'cond.first', { prompt: { en: 'If you ___ hurry, you will miss the bus.', bn: '"তাড়াতাড়ি না করলে…"' }, options: ['won\'t', 'don\'t', 'didn\'t'], answer: 1, whyWrong: ['if-অংশে will নয়।', null, 'ভবিষ্যতের শর্ত — present।'] }, 'না-বাচক শর্ত — don\'t।'),
        q('mcq', 2, 'cond.first', { prompt: { bn: 'ফলের অংশে আদেশ — কোনটি ঠিক?' }, options: ['If you see him, tell him to call me.', 'If you will see him, tell him to call me.', 'If you see him, you tell him call me.'], answer: 0, whyWrong: [null, 'if-অংশে will নয়।', 'অস্বাভাবিক, to নেই।'] }, 'ফলে আদেশ চলে।'),
        q('mcq', 3, 'cond.first', { prompt: { bn: '"সে আসবেই, শুধু কখন জানি না — এলে বলব।" — কোন শব্দ ভালো?' , en: '___ he comes, I will tell him.' }, options: ['If', 'When', 'Unless'], answer: 1, whyWrong: ['if মানে আসবে কিনা অনিশ্চিত।', null, 'unless মানে "না এলে"।'] }, 'নিশ্চিত — when।'),
        q('mcq', 3, 'cond.first', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['If you will not work hard, you will fail.', 'If you do not work hard, you will fail.', 'If you do not work hard, you fail will.'], answer: 1, whyWrong: ['if-অংশে will নয়।', null, 'ক্রম ভুল।'] }, 'না-বাচক শর্তেও present।'),
        q('fill', 1, 'cond.first', { prompt: { en: 'If I ___ the job, I will help my family. (get)', bn: '"চাকরিটা পেলে…"' }, accept: ['get'] }, 'if-অংশে present।'),
        q('fill', 2, 'cond.first', { prompt: { en: 'If it rains, the match ___ be cancelled.', bn: '"বৃষ্টি হলে ম্যাচ বাতিল হতে পারে।"' }, accept: ['may', 'might', 'will', 'could'] }, 'ফলে may — সম্ভাবনা।'),
        q('error', 2, 'cond.first', { prompt: TAP, segments: ['If the train', 'will be late,', 'I will take a bus.'], wrong: 1, fix: 'is late,' }, 'if-অংশে will নয়।'),
        q('error', 3, 'cond.first', { prompt: TAP, segments: ['If she', 'calls tonight,', 'I tell her the news.'], wrong: 2, fix: 'I will tell her the news.' }, 'ভবিষ্যতের ফল — will।'),
        q('correct', 2, 'cond.first', { prompt: { en: 'If it will rain tomorrow, we will stay home.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['If it rains tomorrow, we will stay home.', 'If it rains tomorrow, we will stay at home.', 'We will stay home if it rains tomorrow.', 'We will stay at home if it rains tomorrow.'] }, 'if-অংশে present।'),
        q('translate', 2, 'cond.first', { prompt: { bn: 'ভালো করে পড়লে তুমি পাস করবে।' }, accept: ['If you study hard, you will pass.', 'If you study well, you will pass.', 'If you study properly, you will pass.', 'You will pass if you study hard.', 'You will pass if you study well.', 'If you study hard, you will pass the exam.', 'If you study well, you will pass the exam.'] }, 'if + present, will + V1 — এই নিয়ম।'),
        q('translate', 3, 'cond.first', { prompt: { bn: 'তাড়াতাড়ি না করলে তুমি বাস ফসকাবে।' }, accept: ['If you don\'t hurry, you will miss the bus.', 'If you don\'t hurry up, you will miss the bus.', 'You will miss the bus if you don\'t hurry.', 'You will miss the bus if you don\'t hurry up.', 'Unless you hurry, you will miss the bus.', 'If you are not quick, you will miss the bus.', 'Hurry up, or you will miss the bus.'] }, 'না-বাচক শর্ত — don\'t, ফলে will।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Unless = if … not', bn: 'Unless — "না…লে"' },
      minutes: 10,
      concepts: ['cond.unless'],
      learn: '**unless** মানে **if…not** — "যদি না…", "না…লে"। Unless you hurry, you will miss the bus. = If you **don\'t** hurry, you will miss the bus. unless-এর **ভেতরেই "না" আছে**, তাই তার পরে আবার not বসে না: Unless you **don\'t** hurry ✗। আর if-এর মতোই unless-এর পরে **will নয়**, present।',
      why: 'নোটিস, নিয়ম আর সতর্কবার্তায় unless খুব প্রচলিত: "Unless you show your ID, you cannot enter." পরীক্ষায় "if…not → unless" রূপান্তর আর "unless…not" error spotting দুটোই খুব চেনা প্রশ্ন। বাংলার "না এলে", "না পড়লে" থেকে ছাত্রছাত্রীরা "Unless you do not study" লেখে — দু\'বার না।',
      concept: `**unless = if…not**

| if…not | unless |
|---|---|
| If you **don't** hurry, you will miss the bus. | **Unless** you hurry, you will miss the bus. |
| If he **doesn't** apologise, I won't talk to him. | **Unless** he apologises, I won't talk to him. |
| If it **doesn't** rain, the crops will die. | **Unless** it rains, the crops will die. |

**রূপান্তরের দুই ধাপ:**
1. if → unless
2. শর্তের অংশ থেকে not / don't / doesn't মুছে দাও (ক্রিয়ার রূপ ঠিক করো)।`,
      explain: `**১. unless-এর পরে আবার not নয়:**
| ✗ | ✓ |
|---|---|
| Unless you don't study, you will fail. | Unless you study, you will fail. |
| Unless he doesn't come, we can't start. | Unless he comes, we can't start. |

**২. unless-এর পরে will নয়:**
Unless you **will** show your ID ✗ → Unless you **show** your ID, you cannot enter.

**৩. ক্রিয়ার রূপ ফেরাও:** doesn't apologise → **apologises** (s ফিরে আসে)।

**৪. ফলের অংশ সাধারণত না-বাচক বা সতর্কতা:**
- **Unless** you show your ID, you **cannot** enter.
- **Unless** it rains soon, the crops **will** die.

**৫. যেখানে unless খাটে না:** "না হলে খুশি হব" জাতীয় অদ্ভুত অর্থে if…not-ই রাখো। যেমন — I'll be glad if he doesn't come. (সে না এলে খুশি হব) — Unless he comes, I'll be glad — অস্বাভাবিক। unless ব্যবহার করো যখন শর্তটা "একমাত্র উপায়" বোঝায়।

**৬. শুরুতে না শেষে:** You will fail **unless** you study. (কমা নেই) / **Unless** you study, you will fail. (কমা)

রূপান্তরের প্রশ্নে আগে if-এর বাক্যটা পড়ে না-বাচক শব্দটা খুঁজে বের করো, তারপর সেটা মুছে unless বসাও। শেষে কর্তা দেখে ক্রিয়ার রূপ মিলিয়ে নাও — একবচনে s ফিরে আসবে।

**মনে রাখার উপায়:** unless = "যদি না"। বাক্যে "না" একবারই থাকবে — হয় if + not, নয় unless।

**পরীক্ষার ফাঁদ:** "Unless you do not work hard, you will not succeed." — দুটো না-ই বাড়তি: **Unless you work hard, you will not succeed.**`,
      rules: [
        { formula: 'Unless + present (positive), result', note: 'unless = if…not; পরে not বা will নয়।' },
        { formula: 'If … not → Unless … (remove not)', note: 'রূপান্তরে শর্ত থেকে not মুছে দাও।' },
      ],
      examples: [
        ex('তাড়াতাড়ি না করলে বাস ফসকাবে।', 'Unless you hurry, you will miss the bus.', 'unless-এর পরে not নয়।'),
        ex('পরিচয়পত্র না দেখালে ঢুকতে পারবে না।', 'Unless you show your ID, you cannot enter.', 'নোটিসের ভাষা।'),
        ex('সে ক্ষমা না চাইলে আমি ওর সঙ্গে কথা বলব না।', 'Unless he apologises, I won\'t talk to him.', 's ফিরে এসেছে।'),
        ex('শিগগির বৃষ্টি না হলে ফসল মরে যাবে।', 'Unless it rains soon, the crops will die.', 'সতর্কতা।'),
        ex('না পড়লে ফেল করবে।', 'You will fail unless you study.', 'unless পরে — কমা নেই।'),
        ex('সে না এলে আমরা শুরু করতে পারব না।', 'Unless he comes, we can\'t start.', 'একমাত্র উপায় — unless।'),
      ],
      translate: [
        { bn: 'পরিচয়পত্র না দেখালে ঢুকতে পারবে না।', en: 'Unless you show your ID, you cannot enter.', literal: 'Unless you don\'t show your ID, you cannot enter.', note: 'unless-এ "না" লুকিয়ে আছে।' },
        { bn: 'না পড়লে ফেল করবে।', en: 'You will fail unless you study.', note: 'unless পরে বসলে কমা নেই।' },
        { bn: 'সে না এলে আমরা শুরু করতে পারব না।', en: 'Unless he comes, we can\'t start.' },
        { bn: 'শিগগির বৃষ্টি না হলে ফসল মরে যাবে।', en: 'Unless it rains soon, the crops will die.' },
      ],
      rightWrong: [
        { wrong: 'Unless you don\'t study, you will fail.', right: 'Unless you study, you will fail.', why: 'unless-এর পরে আবার not নয়।' },
        { wrong: 'Unless you will show your ID, you cannot enter.', right: 'Unless you show your ID, you cannot enter.', why: 'unless-এর পরে will নয়।' },
        { wrong: 'Unless he apologise, I won\'t talk to him.', right: 'Unless he apologises, I won\'t talk to him.', why: 'he — s ফিরে আসে।' },
      ],
      mistakes: [
        { title: 'unless…not — দু\'বার না', body: '**Unless you do not pay the fee, your name will be cut.** ভুল — **Unless you pay the fee, your name will be cut।**' },
        { title: 'রূপান্তরে s ভুলে যাওয়া', body: '**If she doesn\'t come → Unless she come** ভুল — doesn\'t সরালে s ফিরে আসে: **Unless she comes।**' },
      ],
      realLife: 'নোটিসে: **"Unless the fees are paid by 10 January, the admit card will not be issued. No one will be allowed to enter unless they carry the admit card."**',
      revision: [
        'unless মানে যদি না — if…not।',
        'unless-এর পরে not নয়, will নয়।',
        'if…not থেকে রূপান্তরে not মুছে ক্রিয়ার রূপ ঠিক করো।',
        'শুরুতে বসলে কমা, শেষে বসলে কমা নয়।',
      ],
      items: [
        q('mcq', 1, 'cond.unless', { prompt: { en: 'If you don\'t hurry, you will miss the bus.', bn: 'unless দিয়ে কোনটি?' }, options: ['Unless you don\'t hurry, you will miss the bus.', 'Unless you hurry, you will miss the bus.', 'Unless you will hurry, you will miss the bus.'], answer: 1, whyWrong: ['দু\'বার না।', null, 'unless-এর পরে will নয়।'] }, 'unless — not মুছে দাও।'),
        q('mcq', 1, 'cond.unless', { prompt: { bn: 'unless-এর অর্থ কোনটি?' }, options: ['যদি', 'যদি না', 'যখন'], answer: 1, whyWrong: ['এটা if।', null, 'এটা when।'] }, 'unless = if…not — এই নিয়ম।'),
        q('mcq', 2, 'cond.unless', { prompt: { en: 'If he doesn\'t apologise, I won\'t talk to him.', bn: 'unless দিয়ে কোনটি?' }, options: ['Unless he apologise, I won\'t talk to him.', 'Unless he apologises, I won\'t talk to him.', 'Unless he doesn\'t apologise, I won\'t talk to him.'], answer: 1, whyWrong: ['he — s লাগবে।', null, 'দু\'বার না।'] }, 's ফিরে আসে।'),
        q('mcq', 2, 'cond.unless', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Unless you will show your ID, you cannot enter.', 'Unless you show your ID, you cannot enter.', 'Unless you showed your ID, you cannot enter.'], answer: 1, whyWrong: ['unless-এর পরে will নয়।', null, 'ভবিষ্যতের শর্ত — present।'] }, 'unless + present — এই নিয়ম।'),
        q('mcq', 3, 'cond.unless', { prompt: { bn: 'কোন বাক্যে unless বসানো অস্বাভাবিক?' }, options: ['Unless it rains soon, the crops will die.', 'Unless you study, you will fail.', 'Unless he comes, I will be glad.'], answer: 2, whyWrong: ['স্বাভাবিক।', 'স্বাভাবিক।', null] }, 'অদ্ভুত অর্থে if…not রাখো।'),
        q('mcq', 3, 'cond.unless', { prompt: { bn: 'কোথায় কমা ঠিক?' }, options: ['You will fail, unless you study.', 'Unless you study, you will fail.', 'Unless you study you, will fail.'], answer: 1, whyWrong: ['unless পরে বসলে কমা লাগে না।', null, 'কমা ভুল জায়গায়।'] }, 'শুরুতে বসলে কমা।'),
        q('fill', 1, 'cond.unless', { prompt: { en: '___ you study, you will fail.', bn: '"না পড়লে ফেল করবে।"' }, accept: ['Unless'] }, 'না…লে — unless।'),
        q('fill', 2, 'cond.unless', { prompt: { en: 'Unless it ___ soon, the crops will die. (rain)', bn: 'ঠিক রূপ লেখো।' }, accept: ['rains'] }, 'it — rains — এই নিয়ম।'),
        q('error', 2, 'cond.unless', { prompt: TAP, segments: ['Unless you', 'do not pay the fee,', 'your name will be cut.'], wrong: 1, fix: 'pay the fee,' }, 'unless-এর পরে not নয়।'),
        q('error', 3, 'cond.unless', { prompt: TAP, segments: ['Unless she', 'come on time,', 'she will miss the train.'], wrong: 1, fix: 'comes on time,' }, 'she — comes — এই নিয়ম।'),
        q('correct', 2, 'cond.unless', { prompt: { en: 'Unless you don\'t work hard, you will not succeed.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Unless you work hard, you will not succeed.', 'If you don\'t work hard, you will not succeed.'] }, 'একবারই না।'),
        q('translate', 2, 'cond.unless', { prompt: { bn: 'সে না এলে আমরা শুরু করতে পারব না।' }, accept: ['Unless he comes, we can\'t start.', 'Unless she comes, we can\'t start.', 'Unless he comes, we will not be able to start.', 'Unless she comes, we will not be able to start.', 'If he doesn\'t come, we can\'t start.', 'If she doesn\'t come, we can\'t start.', 'We can\'t start unless he comes.', 'We can\'t start unless she comes.'] }, 'unless + present — এই নিয়ম।'),
        q('translate', 3, 'cond.unless', { prompt: { bn: 'পরিচয়পত্র না দেখালে ঢুকতে পারবে না।' }, accept: ['Unless you show your ID, you cannot enter.', 'Unless you show your identity card, you cannot enter.', 'Unless you show your ID card, you cannot enter.', 'You cannot enter unless you show your ID.', 'You cannot enter unless you show your identity card.', 'If you don\'t show your ID, you cannot enter.', 'Unless you show your ID, you will not be allowed to enter.', 'You will not be allowed to enter unless you show your ID.'] }, 'unless — not ছাড়া।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Translating Bengali if…then and the -le form', bn: '"যদি…তবে" আর "-লে" থেকে ইংরেজি' },
      minutes: 12,
      concepts: ['cond.bengali'],
      learn: 'বাংলায় শর্ত বোঝানোর দুটো রূপ: পুরো রূপ "**যদি** বৃষ্টি হয়, **তবে** আমরা যাব না", আর ছোট রূপ — ক্রিয়ার শেষে **"-লে"**: "বৃষ্টি **হলে** আমরা যাব না", "তুমি **এলে** খুশি হব"। দুটোই ইংরেজিতে **If…** — আর **"তবে / তাহলে"-র জন্য কোনো শব্দ নেই** (then সাধারণত বাদ)। অনুবাদের আগে ঠিক করো ফলটা **সবসময়** (zero), **ভবিষ্যতে** (first), নাকি **কল্পনা** (L3-12-এর If I were…)।',
      why: 'অনুবাদের প্রশ্নে "-লে" দিয়ে শর্ত খুব আসে, আর ছাত্রছাত্রীরা অনেক সময় চিনতেই পারে না যে এটা শর্ত — "বৃষ্টি হলে" কে "When rain happened" লেখে। আবার "যদি…তবে" থেকে "If it rains, then we will not go" — then ভুল নয়, কিন্তু প্রায়ই বাড়তি; আর "If…so…" লেখা একেবারে ভুল।',
      concept: `**"-লে" = If…**
| বাংলা | ইংরেজি |
|---|---|
| বৃষ্টি **হলে** আমরা যাব না। | **If** it rains, we will not go. |
| তুমি **এলে** খুশি হব। | I will be happy **if** you come. |
| বরফ গরম **করলে** গলে যায়। | **If** you heat ice, it melts. |
| টাকা **থাকলে** বাড়ি কিনতাম। | **If** I had money, I would buy a house. |

**ফলের ক্রিয়া দেখে ছাঁচ বাছো:**
- "…যায় / হয়" (সবসময়) → present, present
- "…ব / বে" (ভবিষ্যৎ) → present, will
- "…তাম / তো" (কল্পনা) → past, would`,
      explain: `**ধাপে ধাপে অনুবাদ:**
1. "যদি" বা "-লে" খুঁজে শর্তের অংশ আলাদা করো।
2. ফলের ক্রিয়ার শেষ দেখো: -য় / -ে (সবসময়), -ব / -বে (ভবিষ্যৎ), -তাম / -ত (কল্পনা)।
3. ছাঁচ বসাও; "তবে / তাহলে" বাদ।

| বাংলা | ধরন | ইংরেজি |
|---|---|---|
| গাছে জল দিলে গাছ বাড়ে। | সবসময় | If you water plants, they grow. |
| তুমি এলে আমরা সিনেমা যাব। | ভবিষ্যৎ | If you come, we will go to the cinema. |
| আমি পাখি হলে উড়তাম। | কল্পনা | If I were a bird, I would fly. |

**"না…লে" → unless / if…not:**
- তুমি না এলে আমি যাব না। → **If you don't come**, I won't go. / **Unless you come**, I won't go.

**then — কখন চলে?** If it rains, **then** we will stay home. — ভুল নয়, জোর দিতে চলে; কিন্তু সাধারণত বাদ দাও। **so** কখনও নয়: If it rains, so we will stay ✗

**"-লে" সবসময় শর্ত নয়!** কখনও সময় বোঝায়: "বাড়ি **ফিরলে** খেতে দিও।" → **When** I get home, give me food. (ফিরবই — শুধু কখন) — L3-17।

**মনে রাখার উপায়:** "-লে" দেখলে আগে প্রশ্ন — "যদি" বসানো যায়? যায় তো If; ঘটবেই জানা থাকলে When।

**পরীক্ষার ফাঁদ:** "যদি সে আসে, তবে আমি যাব" → "If he will come, then I will go" ✗ → **If he comes, I will go.**`,
      rules: [
        { formula: 'যদি / -লে → If … · তবে / তাহলে → (usually nothing)', note: '"তবে"-র জন্য শব্দ লাগে না; so কখনও নয়।' },
        { formula: 'result -য় → present · -ব → will · -তাম → would', note: 'ফলের ক্রিয়া দেখে ছাঁচ বাছো।' },
      ],
      examples: [
        ex('বৃষ্টি হলে আমরা যাব না।', 'If it rains, we will not go.', '-লে → if; ফলে will।'),
        ex('তুমি এলে খুশি হব।', 'I will be happy if you come.', 'if পরে — কমা নেই।'),
        ex('যদি সে আসে, তবে আমি যাব।', 'If he comes, I will go.', 'তবে বাদ।'),
        ex('গাছে জল দিলে গাছ বাড়ে।', 'If you water plants, they grow.', 'সবসময় — present।'),
        ex('তুমি না এলে আমি যাব না।', 'Unless you come, I won\'t go.', 'না…লে → unless।'),
        ex('বাড়ি ফিরলে খেতে দিও।', 'When I get home, give me food.', 'ঘটবেই — when।'),
      ],
      translate: [
        { bn: 'যদি সে আসে, তবে আমি যাব।', en: 'If he comes, I will go.', literal: 'If he will come, then I will go.', note: 'তবে বাদ, if-এর পরে will নয়।' },
        { bn: 'বৃষ্টি হলে আমরা যাব না।', en: 'If it rains, we will not go.', literal: 'When rain happens, we will not go.', note: '-লে = if।' },
        { bn: 'তুমি এলে খুশি হব।', en: 'I will be happy if you come.' },
        { bn: 'তুমি না এলে আমি যাব না।', en: 'If you don\'t come, I won\'t go.' },
      ],
      rightWrong: [
        { wrong: 'If he will come, then I will go.', right: 'If he comes, I will go.', why: 'if-এর পরে will নয়; then সাধারণত বাদ।' },
        { wrong: 'If it rains, so we will stay home.', right: 'If it rains, we will stay home.', why: 'তবে-র জন্য so নয়।' },
        { wrong: 'When rain happens, we will not go.', right: 'If it rains, we will not go.', why: '-লে এখানে শর্ত — if, আর কর্তা it।' },
      ],
      mistakes: [
        { title: '"-লে"-কে শর্ত না চেনা', body: '"টাকা থাকলে দেব" — এটা শর্ত: **If I have money, I will give it to you।** "When money is there…" — অস্বাভাবিক।' },
        { title: '"তবে"-র জন্য so / then', body: '**If you come so we will go.** ভুল — **If you come, we will go।** কমাই যথেষ্ট।' },
      ],
      realLife: 'বন্ধুকে বার্তা: **"If you come early, we will catch the 9 o\'clock train. If it rains, we will go by bus. If you can\'t come, please call me."**',
      revision: [
        'যদি / -লে → If; তবে / তাহলে → বাদ।',
        'ফল -য় → present; -ব → will; -তাম → would।',
        'না…লে → unless / if…not।',
        'ঘটবেই জানা থাকলে -লে → when।',
      ],
      items: [
        q('mcq', 1, 'cond.bengali', { prompt: { bn: '"বৃষ্টি হলে আমরা যাব না।" — কোনটি?' }, options: ['When rain happens, we will not go.', 'If it rains, we will not go.', 'If it will rain, we will not go.'], answer: 1, whyWrong: ['-লে এখানে শর্ত।', null, 'if-এর পরে will নয়।'] }, '-লে = if।'),
        q('mcq', 1, 'cond.bengali', { prompt: { bn: '"যদি সে আসে, তবে আমি যাব।" — কোনটি?' }, options: ['If he comes, I will go.', 'If he comes, so I will go.', 'If he will come, then I go.'], answer: 0, whyWrong: [null, 'তবে-র জন্য so নয়।', 'if-এ will নয়, ফলে will লাগে।'] }, 'তবে বাদ।'),
        q('mcq', 2, 'cond.bengali', { prompt: { bn: '"আমি পাখি হলে উড়তাম।" — কোন ছাঁচ?' }, options: ['If I am a bird, I will fly.', 'If I were a bird, I would fly.', 'If I was bird, I fly.'], answer: 1, whyWrong: ['"-তাম" — কল্পনা, will নয়।', null, 'would নেই, a নেই।'] }, '-তাম → কল্পনা, would।'),
        q('mcq', 2, 'cond.bengali', { prompt: { bn: '"গাছে জল দিলে গাছ বাড়ে।" — কোন ছাঁচ?' }, options: ['If you water plants, they grow.', 'If you will water plants, they will grow.', 'If you watered plants, they would grow.'], answer: 0, whyWrong: [null, 'সাধারণ সত্যে will নয়।', 'এটা কল্পনার ছাঁচ।'] }, '-য় → সবসময়, present।'),
        q('mcq', 3, 'cond.bengali', { prompt: { bn: '"বাড়ি ফিরলে খেতে দিও।" (ফিরবই) — কোনটি ভালো?' }, options: ['If I get home, give me food.', 'When I get home, give me food.', 'When I will get home, give me food.'], answer: 1, whyWrong: ['ফেরা নিশ্চিত — when ভালো।', null, 'when-এর পরে will নয়।'] }, 'ঘটবেই — when।'),
        q('mcq', 3, 'cond.bengali', { prompt: { bn: '"তুমি না এলে আমি যাব না।" — কোনটি ভুল?' }, options: ['If you don\'t come, I won\'t go.', 'Unless you come, I won\'t go.', 'Unless you don\'t come, I won\'t go.'], answer: 2, whyWrong: ['ঠিক।', 'ঠিক।', null] }, 'unless-এর পরে not নয়।'),
        q('fill', 1, 'cond.bengali', { prompt: { en: 'I will be happy ___ you come.', bn: '"তুমি এলে খুশি হব।"' }, accept: ['if'] }, '-লে = if।'),
        q('fill', 2, 'cond.bengali', { prompt: { en: 'If I ___ money, I will give it to you. (have)', bn: '"টাকা থাকলে দেব।"' }, accept: ['have'] }, 'if-অংশে present।'),
        q('error', 2, 'cond.bengali', { prompt: TAP, segments: ['If you come early,', 'so we', 'will catch the first train.'], wrong: 1, fix: 'we' }, 'তবে-র জন্য so নয়।'),
        q('error', 3, 'cond.bengali', { prompt: TAP, segments: ['If he will come,', 'then', 'I will go.'], wrong: 0, fix: 'If he comes,' }, 'if-এর পরে will নয়।'),
        q('correct', 2, 'cond.bengali', { prompt: { en: 'If it will rain, so we will stay home.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['If it rains, we will stay home.', 'If it rains, we will stay at home.', 'We will stay home if it rains.', 'We will stay at home if it rains.'] }, 'if + present; so বাদ।'),
        q('translate', 2, 'cond.bengali', { prompt: { bn: 'তুমি এলে খুশি হব।' }, accept: ['I will be happy if you come.', 'If you come, I will be happy.', 'I will be glad if you come.', 'If you come, I will be glad.', 'I shall be happy if you come.'] }, '-লে = if; ফলে will।'),
        q('translate', 3, 'cond.bengali', { prompt: { bn: 'যদি সে আসে, তবে আমি যাব।' }, accept: ['If he comes, I will go.', 'If she comes, I will go.', 'If he comes, then I will go.', 'If she comes, then I will go.', 'I will go if he comes.', 'I will go if she comes.', 'If he comes, I shall go.', 'If she comes, I shall go.'] }, 'if + present, will + V1 — এই নিয়ম।'),
      ],
    }),
  ],
};
