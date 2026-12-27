'use strict';

/**
 * L2-13 Future Perfect Continuous Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: meaning (an action that will have been going on for some time by a future moment), will have been + -ing
 * in all four sentence forms, for + by / by the time, vs future perfect, Bengali "… ধরে করতে থাকব".
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-13-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-13',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'ভবিষ্যতের কোনো মুহূর্ত পর্যন্ত যে কাজ কতদিন ধরে চলতে থাকবে — "আগামী জুনে আমি দশ বছর ধরে এখানে পড়াচ্ছি হবে" — ইংরেজিতে will have been + -ing। গঠন, for + by-এর জোড়া, future perfect-এর সঙ্গে পার্থক্য, আর বাংলা থেকে অনুবাদ।',
    en: 'How long an action will have been going on by a future moment: will have been + -ing, for + by, and how it differs from the future perfect.',
  },
  prerequisites: ['L2-12'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Meaning and form: will have been + -ing', bn: 'মানে ও গঠন: will have been + -ing' },
      minutes: 12,
      concepts: ['tense.future_perfect_continuous'],
      learn: 'Future perfect continuous (পুরাঘটিত ঘটমান ভবিষ্যৎ): **কর্তা + will have been + V-ing**। বলে — **ভবিষ্যতের কোনো মুহূর্ত পর্যন্ত কাজটা কতদিন ধরে চলতে থাকবে**: By next June, I **will have been teaching** here **for ten years**। সংকেত — **for** (দৈর্ঘ্য) আর **by / by the time** (ভবিষ্যতের মুহূর্ত) একসঙ্গে। সব কর্তার সঙ্গে একই রূপ।',
      why: 'বারোটা tense-এর মধ্যে এটা সবচেয়ে কম ব্যবহৃত, কিন্তু পরীক্ষায় tense-এর ছক সম্পূর্ণ করতে আর "Identify the tense" প্রশ্নে লাগে। অভিজ্ঞতার হিসেব দিতে — "এ বছর শেষে আমার চাকরির পাঁচ বছর হবে" — এটাই স্বাভাবিক রূপ। গঠনটা লম্বা, তাই টুকরোগুলো ঠিক ক্রমে মনে রাখতে হয়।',
      concept: `বাংলায় এই ভাব সাধারণত ঘুরিয়ে বলি: "আগামী জুনে এখানে আমার পড়ানোর দশ বছর **হবে**।" বা "জুন পর্যন্ত আমি দশ বছর **ধরে** পড়া**তে থাকব**।"

ইংরেজিতে চার টুকরো:
১. **will**
২. **have** (has নয়)
৩. **been**
৪. **V-ing**

By next June, I **will have been teaching** here for ten years.

তুলনা: এখন পর্যন্ত — have been teaching (L2-05); তখন পর্যন্ত (অতীত) — had been teaching (L2-09); ভবিষ্যতের মুহূর্ত পর্যন্ত — will have been teaching।`,
      explain: `**সময়রেখা:**

শুরু (অতীত বা এখন) ——— (চলবে) ———→ ভবিষ্যতের মুহূর্ত (by next June)

**চার রূপ (ক্রিয়া: work):**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + will have been + V-ing | By 2027, she **will have been working** here for five years. |
| না-বাচক | কর্তা + will not have been + V-ing | She **will not have been working** here long. |
| প্রশ্ন | **Will** + কর্তা + have been + V-ing? | **Will** she **have been working** here for five years? |
| WH প্রশ্ন | How long will + কর্তা + have been + V-ing? | **How long will** she **have been working** here by 2027? |

**সংকেতের জোড়া:** for + দৈর্ঘ্য **এবং** by + ভবিষ্যৎ মুহূর্ত:
- **By** the end of this month, I **will have been living** in Kolkata **for** three years.
- **By the time** the train **arrives**, we **will have been waiting for** two hours. (by the time-এর পরে present)

**perfect continuous-এর তিন রূপ পাশাপাশি:**

| এখন পর্যন্ত | অতীতের মুহূর্ত পর্যন্ত | ভবিষ্যতের মুহূর্ত পর্যন্ত |
|---|---|---|
| have / has been + -ing | had been + -ing | will have been + -ing |

**stative-এ নয়:** ✗ will have been knowing → ✓ By June, we **will have known** each other for ten years (L2-12)।

**কৌশল:** লেখার পরে চার টুকরো গুনে নাও — will, have, been, -ing। প্রশ্নে শুধু will সামনে যায়।

**অনুবাদের সময়:** "ট্রেন আসতে আসতে আমাদের দু'ঘণ্টা অপেক্ষা করা হয়ে যাবে" — By the time the train arrives, we will have been waiting for two hours।

**পরীক্ষার ফাঁদ:** has বসানো — She will has been working ✗। will-এর পরে সবসময় have।`,
      rules: [
        { formula: 'By + future time, subject + will have been + V-ing + for …', note: 'ভবিষ্যতের মুহূর্ত পর্যন্ত কতদিন ধরে চলবে — will have been + -ing।' },
        { formula: 'Will + subject + have been + V-ing? · How long will … have been + V-ing?', note: 'প্রশ্নে শুধু will কর্তার আগে।' },
      ],
      examples: [
        ex('আগামী জুনে এখানে আমার পড়ানোর দশ বছর হবে।', 'By next June, I will have been teaching here for ten years.', 'by + for — এই নিয়ম।'),
        ex('২০২৭-এ এখানে তার কাজের পাঁচ বছর হবে।', 'By 2027, she will have been working here for five years.', 'by + for — এই নিয়ম।'),
        ex('ট্রেন আসতে আসতে আমাদের দু\'ঘণ্টা অপেক্ষা করা হয়ে যাবে।', 'By the time the train arrives, we will have been waiting for two hours.', 'by the time + present — এই নিয়ম।'),
        ex('এ মাসের শেষে কলকাতায় আমার থাকার তিন বছর হবে।', 'By the end of this month, I will have been living in Kolkata for three years.', 'by + for — এই নিয়ম।'),
        ex('২০২৭-এ এখানে তার কত বছর কাজ করা হবে?', 'How long will she have been working here by 2027?', 'How long will … have been — এই নিয়ম।'),
        ex('তখনও এখানে তার কাজের বেশিদিন হবে না।', 'She will not have been working here long by then.', 'না-বাচক।'),
      ],
      translate: [
        { bn: 'এ মাসের শেষে কলকাতায় আমার থাকার তিন বছর হবে।', en: 'By the end of this month, I will have been living in Kolkata for three years.', note: 'by + for — will have been + -ing — এই নিয়ম।' },
        { bn: 'ট্রেন আসতে আসতে আমাদের দু\'ঘণ্টা অপেক্ষা করা হয়ে যাবে।', en: 'By the time the train arrives, we will have been waiting for two hours.', note: 'by the time + present — এই নিয়ম।' },
        { bn: 'আগামী মাসে আমার এই কোম্পানিতে কাজের এক বছর হবে।', en: 'By next month, I will have been working in this company for a year.' },
        { bn: 'অবসরের সময় বাবার পড়ানোর চল্লিশ বছর হবে।', en: 'By the time he retires, my father will have been teaching for forty years.' },
      ],
      rightWrong: [
        { wrong: 'She will has been working here for five years.', right: 'She will have been working here for five years.', why: 'will-এর পরে have।' },
        { wrong: 'By the time the train will arrive, we will have been waiting for two hours.', right: 'By the time the train arrives, we will have been waiting for two hours.', why: 'by the time-এর পরে present।' },
        { wrong: 'I will have being living here for three years.', right: 'I will have been living here for three years.', why: 'have-এর পরে been।' },
      ],
      mistakes: [
        { title: 'টুকরো বাদ পড়া', body: '**will been working, will have working, will having been working** — ভুল। চারটে টুকরো ঠিক ক্রমে: **will have been working**।' },
        { title: 'will has — এই নিয়ম।', body: 'she / he দেখে **will has been** — ভুল। will-এর পরে সবসময় মূল রূপ: **will have been**।' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"By December, I will have been working as a clerk for three years."** অবসরের বক্তৃতায়: **"By the time I retire, I will have been serving this school for thirty-five years."**',
      revision: [
        'কর্তা + will have been + -ing।',
        'সংকেত: for + by / by the time।',
        'will has কখনো নয়।',
        'stative-এ will have + V3।',
      ],
      items: [
        q('mcq', 1, 'tense.future_perfect_continuous', { prompt: { bn: 'Future perfect continuous-এর গঠন কোনটি?' }, options: ['will have + V3', 'will have been + V-ing', 'will be + V-ing'], answer: 1, whyWrong: ['এটা future perfect।', null, 'এটা future continuous।'] }, 'কোনো ভবিষ্যৎ সময় পর্যন্ত কাজ কতক্ষণ ধরে চলছে, তা বোঝাতে **will have been** + -ing। যেমন: By noon, I will have been driving for six hours.'),
        q('mcq', 1, 'tense.future_perfect_continuous', { prompt: { en: 'By next June, I ___ here for ten years.', bn: '"আগামী জুনে এখানে আমার পড়ানোর দশ বছর হবে।"' }, options: ['will teach', 'will have been teaching', 'have been teaching'], answer: 1, whyWrong: ['by + for — perfect continuous — এই নিয়ম।', null, 'ভবিষ্যতের মুহূর্ত — will লাগবে।'] }, 'আগামী জুনেও পড়ানো চলবে, আর তখন দশ বছর পূর্ণ হবে, তাই **will have been teaching**। যেমন: By May, I will have been living here for a year.'),
        q('mcq', 2, 'tense.future_perfect_continuous', { prompt: { en: 'She will ___ been working here for five years.', bn: 'ঠিক শব্দ বাছো।' }, options: ['has', 'have', 'had'], answer: 1, whyWrong: ['will-এর পরে has নয়।', null, 'will-এর পরে had নয়।'] }, '**will**-এর পরে মূল রূপ বসে, তাই কর্তা She হলেও has নয়, **have** been working। যেমন: He will have been teaching for ten years.'),
        q('mcq', 2, 'tense.future_perfect_continuous', { prompt: { en: 'By the time the train ___, we will have been waiting for two hours.', bn: 'ঠিক রূপ বাছো (arrive)।' }, options: ['will arrive', 'arrives', 'will have arrived'], answer: 1, whyWrong: ['by the time-এর পরে will নয়।', null, 'by the time-এর পরে will নয়।'] }, '**By the time**-এর পরের অংশে ভবিষ্যৎ হলেও will বসে না, present বসে। the train একটা, তাই **arrives**। যেমন: By the time she comes, I will have been cooking for an hour.'),
        q('mcq', 3, 'tense.future_perfect_continuous', { prompt: { bn: '"২০২৭-এ এখানে তার কত বছর কাজ করা হবে?" — কোনটি ঠিক?' }, options: ['How long she will have been working here by 2027?', 'How long will she have been working here by 2027?', 'How long will have she been working here by 2027?'], answer: 1, whyWrong: ['will কর্তার আগে।', null, 'have কর্তার পরে।'] }, 'How long will + কর্তা + have been + -ing?'),
        q('mcq', 3, 'tense.future_perfect_continuous', { prompt: { bn: 'কোন জোড়া ঠিক?' }, options: ['এখন পর্যন্ত — had been; ভবিষ্যৎ পর্যন্ত — have been', 'এখন পর্যন্ত — have been; ভবিষ্যৎ পর্যন্ত — will have been', 'এখন পর্যন্ত — will have been; ভবিষ্যৎ পর্যন্ত — had been'], answer: 1, whyWrong: ['had been অতীতের মুহূর্ত পর্যন্ত।', null, 'উল্টো হয়েছে।'] }, 'have been — এখন; will have been — ভবিষ্যৎ।'),
        q('fill', 1, 'tense.future_perfect_continuous', { prompt: { en: 'I will have ___ living in Kolkata for three years.', bn: '"কলকাতায় আমার থাকার তিন বছর হবে।"' }, accept: ['been'] }, 'আগে **will have** আর পরে living, মাঝে লাগবে **been**; গঠনটা will have been + -ing। যেমন: She will have been studying for two hours.'),
        q('fill', 2, 'tense.future_perfect_continuous', { prompt: { en: 'By next month, I will have been working here ___ a year.', bn: '"এক বছর ধরে"' }, accept: ['for'] }, '**a year** হলো কতটা সময়, শুরুর দিন নয়। সময়ের দৈর্ঘ্যের আগে **for** বসে। যেমন: By June, he will have been living here for six months.'),
        q('order', 2, 'tense.future_perfect_continuous', { prompt: { bn: 'সাজাও: "আগামী জুনে এখানে আমার পড়ানোর দশ বছর হবে।"' }, answer: ['By', 'next', 'June,', 'I', 'will', 'have', 'been', 'teaching', 'here', 'for', 'ten', 'years.'] }, 'আগে সময় (By next June), তারপর I **will have been teaching**, তারপর জায়গা, শেষে কত বছর। যেমন: By May, he will have been working here for a year.'),
        q('error', 2, 'tense.future_perfect_continuous', { prompt: TAP, segments: ['By December,', 'she will has been working', 'here for three years.'], wrong: 1, fix: 'she will have been working' }, '**will**-এর পরে has বসে না, বসে **have**, তারপর been + -ing। যেমন: By May, he will have been driving a taxi for two years.'),
        q('error', 3, 'tense.future_perfect_continuous', { prompt: TAP, segments: ['By next year,', 'I will have being living', 'in this flat for ten years.'], wrong: 1, fix: 'I will have been living' }, '**will have**-এর পরে being নয়, **been** বসে, তারপর -ing: will have been living। যেমন: By Friday, we will have been waiting for a month.'),
        q('translate', 2, 'tense.future_perfect_continuous', { prompt: { bn: 'আগামী মাসে আমার এই কোম্পানিতে কাজের এক বছর হবে।' }, accept: ['By next month, I will have been working in this company for a year.', 'By next month, I will have been working in this company for one year.', 'I will have been working in this company for a year by next month.', 'By next month, I will have been working for this company for a year.'] }, 'আগামী মাসেও কাজ চলবে, আর তখন এক বছর পূর্ণ হবে, তাই **will have been working**। যেমন: By June, she will have been studying for two years.'),
        q('translate', 3, 'tense.future_perfect_continuous', { prompt: { bn: 'ট্রেন আসতে আসতে আমাদের দু\'ঘণ্টা অপেক্ষা করা হয়ে যাবে।' }, accept: ['By the time the train arrives, we will have been waiting for two hours.', 'By the time the train comes, we will have been waiting for two hours.', 'We will have been waiting for two hours by the time the train arrives.', 'We will have been waiting for two hours by the time the train comes.'] }, 'ট্রেন আসার সময় পর্যন্ত দু\'ঘণ্টা ধরে অপেক্ষা চলবে, তাই **will have been waiting**; By the time-এর অংশে present। যেমন: By the time he returns, I will have been working for eight hours.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Future perfect continuous or future perfect, and Bengali to English', bn: 'Future Perfect Continuous না Future Perfect, আর বাংলা থেকে অনুবাদ' },
      minutes: 12,
      concepts: ['tense.future_perfect_continuous'],
      learn: 'দুটোই ভবিষ্যতের মুহূর্ত পর্যন্ত হিসেব দেয়, কিন্তু জোর আলাদা: **will have been + -ing** — **কতদিন ধরে চলবে** (দৈর্ঘ্য, for); **will have + V3** — **কতটা / কয়টা শেষ হবে** (ফল, সংখ্যা)। By June, I **will have been studying** for six months (দৈর্ঘ্য) — By June, I **will have finished** twelve chapters (সংখ্যা)। বাংলায় "**… ধরে করতে থাকব / … বছর হবে**" — perfect continuous।',
      why: 'L2-05 আর L2-09-এ যে "দৈর্ঘ্য বনাম সংখ্যা" নিয়ম শিখেছ, এখানে সেটাই ভবিষ্যতে। পরীক্ষায় দুটো বিকল্প পাশাপাশি দিয়ে বাছতে বলা হয় — for দেখলে continuous, সংখ্যা দেখলে perfect। এই অংশ শেষ করলে বারোটা tense-এর পুরো ছক সম্পূর্ণ হবে।',
      concept: `বাংলায়:
- "জুনের মধ্যে আমার ছ'মাস **ধরে** পড়া **হবে**।" — দৈর্ঘ্য → will have been studying for six months
- "জুনের মধ্যে আমি বারোটা অধ্যায় **শেষ করে ফেলব**।" — সংখ্যা / ফল → will have finished twelve chapters

প্রশ্নও আলাদা:
- **How long** will you have been studying? → continuous
- **How many** chapters will you have finished? → perfect`,
      explain: `**পাশাপাশি:**

| future perfect continuous | future perfect |
|---|---|
| জোর — দৈর্ঘ্য, চলমানতা | জোর — ফল, সংখ্যা, শেষ |
| By June, I **will have been studying** for six months. | By June, I **will have finished** twelve chapters. |
| **How long** will you have been working here? | **How many** files will you have checked? |
| for + দৈর্ঘ্য | সংখ্যা / পরিমাণ / শেষ হওয়া |

**perfect continuous-এর পুরো পরিবার (দৈর্ঘ্য + for):**

| কোন মুহূর্ত পর্যন্ত | গঠন | উদাহরণ |
|---|---|---|
| এখন | have / has been + -ing | I **have been working** here for two years. |
| অতীতের মুহূর্ত | had been + -ing | I **had been working** there for two years when I left. |
| ভবিষ্যতের মুহূর্ত | will have been + -ing | I **will have been working** here for two years by May. |

**বাংলা → ইংরেজি:**

| বাংলা | ইংরেজি |
|---|---|
| … সময়ে আমার … বছর হবে (কাজ চলছে) | will have been + -ing + for |
| … পর্যন্ত … ধরে করতে থাকব | will have been + -ing + for |
| … -এর মধ্যে … টা করে ফেলব | will have + V3 |
| … -এর মধ্যে চিনব / জানব (stative) | will have + V3 |

**কৌশল:** for + দৈর্ঘ্য আর কাজ চলমান → will have been + -ing; সংখ্যা বা শেষ হওয়া ফল → will have + V3; stative → will have + V3।

**অনুবাদের সময়:** "আগামী বছর আমাদের বিয়ের পঁচিশ বছর হবে" — Next year, we will have been married for twenty-five years (be stative — perfect); "পরীক্ষা আসতে আসতে আমার চার মাস প্রস্তুতি নেওয়া হয়ে যাবে" — By the exam, I will have been preparing for four months।

**পরীক্ষার ফাঁদ:** "married" জাতীয় অবস্থায় continuous বসানো — will have been being married ✗। be-র ক্ষেত্রে সবসময় will have been + বিশেষণ।`,
      rules: [
        { formula: 'for + duration, still going on → will have been + V-ing', note: 'দৈর্ঘ্যে জোর — will have been + -ing।' },
        { formula: 'number / result / stative → will have + V3', note: 'সংখ্যা, ফল বা stative — will have + V3।' },
      ],
      examples: [
        ex('জুনের মধ্যে আমার ছ\'মাস ধরে পড়া হবে।', 'By June, I will have been studying for six months.', 'দৈর্ঘ্য — continuous।'),
        ex('জুনের মধ্যে আমি বারোটা অধ্যায় শেষ করে ফেলব।', 'By June, I will have finished twelve chapters.', 'সংখ্যা — perfect।'),
        ex('মে মাসে এখানে আমার কাজের দু\'বছর হবে।', 'I will have been working here for two years by May.', 'ভবিষ্যৎ পর্যন্ত দৈর্ঘ্য।'),
        ex('আগামী বছর আমাদের বিয়ের পঁচিশ বছর হবে।', 'Next year, we will have been married for twenty-five years.', 'be — stative — এই নিয়ম।'),
        ex('পরীক্ষা আসতে আসতে আমার চার মাস প্রস্তুতি নেওয়া হয়ে যাবে।', 'By the exam, I will have been preparing for four months.', 'দৈর্ঘ্য।'),
        ex('সন্ধের মধ্যে তুমি কয়টা ফাইল দেখে ফেলবে?', 'How many files will you have checked by evening?', 'How many — perfect — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'আগামী বছর আমাদের বিয়ের পঁচিশ বছর হবে।', en: 'Next year, we will have been married for twenty-five years.', note: 'be — will have been + বিশেষণ।' },
        { bn: 'জুনের মধ্যে আমি বারোটা অধ্যায় শেষ করে ফেলব।', en: 'By June, I will have finished twelve chapters.', note: 'সংখ্যা — will have + V3।' },
        { bn: 'পরীক্ষা আসতে আসতে আমার চার মাস প্রস্তুতি নেওয়া হয়ে যাবে।', en: 'By the exam, I will have been preparing for four months.' },
        { bn: 'সন্ধের মধ্যে তুমি কয়টা ফাইল দেখে ফেলবে?', en: 'How many files will you have checked by evening?' },
      ],
      rightWrong: [
        { wrong: 'By June, I will have been finishing twelve chapters.', right: 'By June, I will have finished twelve chapters.', why: 'সংখ্যা — will have + V3।' },
        { wrong: 'Next year, we will have been being married for 25 years.', right: 'Next year, we will have been married for 25 years.', why: 'be — will have been + বিশেষণ।' },
        { wrong: 'How many files will you have been checking by evening?', right: 'How many files will you have checked by evening?', why: 'How many — perfect — এই নিয়ম।' },
      ],
      mistakes: [
        { title: 'সংখ্যার সঙ্গে continuous', body: '**By March, I will have been solving 500 questions** — সংখ্যা মানে শেষ হওয়া ফল: **By March, I will have solved 500 questions.**' },
        { title: 'how long আর how many গুলিয়ে ফেলা', body: '**How long** — দৈর্ঘ্য → will have been + -ing। **How many / How much** — পরিমাণ → will have + V3।' },
      ],
      realLife: 'লক্ষ্য লিখতে: **"By the exam, I will have been preparing for eight months, and I will have solved over 3,000 questions."** অবসরে: **"By then, I will have been serving the department for thirty years."**',
      revision: [
        'দৈর্ঘ্য + for — will have been + -ing।',
        'সংখ্যা / ফল — will have + V3।',
        'How long — continuous; How many — perfect — এই নিয়ম।',
        'be / stative — will have + V3 / been + বিশেষণ।',
      ],
      items: [
        q('mcq', 1, 'tense.future_perfect_continuous', { prompt: { en: 'By June, I ___ twelve chapters.', bn: '"জুনের মধ্যে আমি বারোটা অধ্যায় শেষ করে ফেলব।"' }, options: ['will have been finishing', 'will have finished', 'will be finishing'], answer: 1, whyWrong: ['সংখ্যা — perfect।', null, 'সংখ্যা — শেষ হওয়া ফল।'] }, '**twelve chapters** গোনা যায় এমন শেষ হওয়া কাজ, আর By June সময়সীমা। তাই **will have finished**, -ing নয়। যেমন: By noon, she will have typed ten letters.'),
        q('mcq', 1, 'tense.future_perfect_continuous', { prompt: { en: 'By June, I ___ for six months.', bn: '"জুনের মধ্যে আমার ছ\'মাস ধরে পড়া হবে।"' }, options: ['will have studied', 'will have been studying', 'will study'], answer: 1, whyWrong: ['দৈর্ঘ্যে জোর — continuous ভালো।', null, 'by + for — perfect continuous — এই নিয়ম।'] }, '**for six months** বলছে কতদিন ধরে পড়া চলবে, আর By June ভবিষ্যতের সীমা। চলার উপর জোরে **will have been studying**। যেমন: By two, I will have been walking for an hour.'),
        q('mcq', 2, 'tense.future_perfect_continuous', { prompt: { en: 'How many files ___ by evening?', bn: '"সন্ধের মধ্যে তুমি কয়টা ফাইল দেখে ফেলবে?"' }, options: ['will you have been checking', 'will you have checked', 'are you checking'], answer: 1, whyWrong: ['How many — perfect — এই নিয়ম।', null, 'by evening — ভবিষ্যতের হিসেব।'] }, 'How many গোনা যায় এমন শেষ হওয়া কাজ জানতে চায়, তাই **will you have checked**। যেমন: How many pages will you have read by night?'),
        q('mcq', 2, 'tense.future_perfect_continuous', { prompt: { bn: '"আগামী বছর আমাদের বিয়ের পঁচিশ বছর হবে।" — কোনটি ঠিক?' }, options: ['Next year, we will have been married for 25 years.', 'Next year, we will have been marrying for 25 years.', 'Next year, we will be married since 25 years.'], answer: 0, whyWrong: [null, 'অবস্থা — married (বিশেষণ)।', 'since নয় for, আর tense ভুল।'] }, 'বিবাহিত থাকা একটা অবস্থা, কাজ নয়। পঁচিশ বছর পূর্ণ হবে, তাই **will have been married** for। যেমন: By May, I will have been a teacher for ten years.'),
        q('mcq', 3, 'tense.future_perfect_continuous', { prompt: { bn: 'কোন জোড়া ঠিক?' }, options: ['How long — will have + V3; How many — will have been + -ing', 'How long — will have been + -ing; How many — will have + V3', 'How long — will + V1; How many — will be + -ing'], answer: 1, whyWrong: ['উল্টো হয়েছে।', null, 'এই জোড়া নয়।'] }, 'কতক্ষণ জানতে চাইলে চলার ওপর জোর, তাই **been + -ing**; কয়টা জানতে চাইলে শেষ কাজের ওপর জোর, তাই **have + V3**।'),
        q('mcq', 3, 'tense.future_perfect_continuous', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['By March, I will have been solving 500 questions.', 'By March, I will have solved 500 questions.', 'By March, I will solving 500 questions.'], answer: 1, whyWrong: ['সংখ্যা — perfect।', null, 'গঠন ভুল।'] }, '**500 questions** গোনা ফল, আর By March সময়সীমা। শেষ হওয়া সংখ্যায় **will have solved** বসে। যেমন: By June, we will have planted fifty trees.'),
        q('fill', 1, 'tense.future_perfect_continuous', { prompt: { en: 'By the exam, I will have been ___ for four months. (prepare)', bn: '"পরীক্ষা আসতে আসতে চার মাস প্রস্তুতি নেওয়া হয়ে যাবে।"' }, accept: ['preparing', 'studying'] }, 'আগে **will have been** আর পরে for four months, মানে কাজটা ধরে ধরে চলবে। তাই prepare → **preparing**। যেমন: By noon, he will have been reading for three hours.'),
        q('fill', 2, 'tense.future_perfect_continuous', { prompt: { en: 'By evening, I will have ___ forty files. (check)', bn: '"সন্ধের মধ্যে আমি চল্লিশটা ফাইল দেখে ফেলব।"' }, accept: ['checked'] }, '**forty files** গোনা শেষ কাজ, আর আগে will have আছে। তাই V3 (তৃতীয় রূপ): **checked**। যেমন: By night, I will have packed six boxes.'),
        q('error', 2, 'tense.future_perfect_continuous', { prompt: TAP, segments: ['By March,', 'I will have been solving', 'five hundred questions.'], wrong: 1, fix: 'I will have solved' }, '**five hundred** সংখ্যা দিয়ে বোঝাচ্ছে কতগুলো শেষ হবে, কতক্ষণ ধরে নয়। তাই **will have solved**। যেমন: By July, she will have read twenty stories.'),
        q('error', 3, 'tense.future_perfect_continuous', { prompt: TAP, segments: ['How many pages', 'will you have been writing', 'by tonight?'], wrong: 1, fix: 'will you have written' }, 'কত পাতা লেখা হয়ে যাবে, সেটা গোনা হচ্ছে, তাই চলতে থাকা নয়, শেষ হওয়া: **will you have written**। যেমন: How many sums will you have done?'),
        q('correct', 2, 'tense.future_perfect_continuous', { prompt: { en: 'By June, I will have been finishing twelve chapters.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['By June, I will have finished twelve chapters.', 'I will have finished twelve chapters by June.'] }, '**twelve chapters** কতগুলো শেষ হলো তা বলছে, তাই চলমান রূপ নয়, **will have finished**। যেমন: By Sunday, he will have painted three rooms.'),
        q('translate', 2, 'tense.future_perfect_continuous', { prompt: { bn: 'সন্ধের মধ্যে তুমি কয়টা ফাইল দেখে ফেলবে?' }, accept: ['How many files will you have checked by evening?', 'How many files will you have checked by the evening?', 'How many files will you have seen by evening?'] }, '"কয়টা … দেখে ফেলবে" মানে শেষ হওয়া কাজের সংখ্যা, তাই **will you have checked**। যেমন: How many books will you have read by May?'),
        q('translate', 3, 'tense.future_perfect_continuous', { prompt: { bn: 'পরীক্ষা আসতে আসতে আমার চার মাস প্রস্তুতি নেওয়া হয়ে যাবে।' }, accept: ['By the exam, I will have been preparing for four months.', 'By the time of the exam, I will have been preparing for four months.', 'I will have been preparing for four months by the exam.'] }, '**চার মাস ধরে** মানে কাজের দৈর্ঘ্য, আর পরীক্ষা ভবিষ্যতের সীমা। তাই **will have been preparing** for। যেমন: By December, I will have been learning English for a year.'),
      ],
    }),
  ],
};
