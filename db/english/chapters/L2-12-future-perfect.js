'use strict';

/**
 * L2-12 Future Perfect Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: meaning (finished before a future moment), by + time / by the time, will have + V3 in all four sentence
 * forms, vs will + V1 and will be + -ing, Bengali "করে ফেলব" and the "must have" guess (করে থাকবে).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-12-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-12',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'ভবিষ্যতের কোনো সময়ের আগেই যে কাজ শেষ হয়ে যাবে — "মার্চের মধ্যে আমি সিলেবাস শেষ করে ফেলব" — ইংরেজিতে will have + V3। by + সময় আর by the time-এর ব্যবহার, চার রূপ, ভবিষ্যতের অন্য রূপের সঙ্গে পার্থক্য, আর বাংলা "করে ফেলব / করে থাকবে" অনুবাদ।',
    en: 'Actions finished before a future moment: will have + V3 with by and by the time, and how it differs from the other futures.',
  },
  prerequisites: ['L2-11'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'When to use the future perfect: by + time', bn: 'Future Perfect কখন: by + সময়' },
      minutes: 12,
      concepts: ['tense.future_perfect'],
      learn: 'Future perfect (পুরাঘটিত ভবিষ্যৎ): **কর্তা + will have + V3**। বলে এমন কাজ যা **ভবিষ্যতের কোনো সময় বা ঘটনার আগেই শেষ হয়ে যাবে**: By March, I **will have finished** the syllabus। প্রধান সংকেত: **by** + সময় (by March, by tomorrow, by 2030), **by the time** + ঘটনা (by the time you come), **before** + ভবিষ্যৎ ঘটনা।',
      why: 'পরিকল্পনা আর লক্ষ্যের ভাষা — "পরীক্ষার আগে সিলেবাস শেষ করে ফেলব", "২০৩০-এর মধ্যে প্রকল্প শেষ হয়ে যাবে"। সরকারি রিপোর্ট, প্রকল্পের সময়সীমা আর ইন্টারভিউয়ে লক্ষ্য বলার সময় এই tense লাগে। পরীক্ষায় by + সময় দেখলেই এই tense চাওয়া হয়।',
      concept: `বাংলায় "**-এর মধ্যে / -এর আগেই** … করে **ফেলব / হয়ে যাবে**":
- "মার্চের মধ্যে আমি সিলেবাস শেষ করে ফেলব।"
- "তুমি আসার আগেই আমি রান্না সেরে ফেলব।"

ইংরেজিতে: **will have + V3**
- By March, I **will have finished** the syllabus.
- By the time you come, I **will have cooked** dinner.

ভাবটা: ভবিষ্যতের একটা মুহূর্তে পৌঁছে পিছনে তাকালে কাজটা **শেষ** দেখা যাবে।`,
      explain: `**সময়রেখা:**

এখন ——→ কাজ শেষ (will have + V3) ——→ ভবিষ্যতের মুহূর্ত (by March)

**সংকেত শব্দ:**

| সংকেত | উদাহরণ |
|---|---|
| by + সময় | **By** March, I **will have finished** the syllabus. |
| by the time + ঘটনা (present) | **By the time** you **come**, I **will have cooked** dinner. |
| before + ভবিষ্যৎ ঘটনা | I **will have left before** he **arrives**. |
| by then / by that time | **By then**, the bridge **will have been** completed. |
| in + সময়ের দৈর্ঘ্য (ততদিনে) | **In** two years, I **will have saved** enough money. |

**by-র মানে "-এর মধ্যে / -এর আগেই" — "পর্যন্ত" নয়:**
- **by** Monday = সোমবারের মধ্যে (সোমবার বা তার আগে)
- **until** Monday = সোমবার পর্যন্ত (চলবে)

**by the time-এর পরে will নয় (L2-10):** By the time you **come** (✗ will come), I will have cooked।

**সংখ্যা / পরিমাণ:** By the end of this year, I **will have read** fifty books.

**stative-এ:** By next June, we **will have known** each other for ten years.

**কৌশল:** বাক্যে by + ভবিষ্যৎ সময়, বা by the time + ভবিষ্যৎ ঘটনা থাকলে, আর কাজটা তার আগেই শেষ হওয়ার কথা — will have + V3।

**অনুবাদের সময়:** "তুমি আসার আগেই আমি রান্না সেরে ফেলব" — By the time you come, I will have cooked dinner; "আগামী বছরের মধ্যে সেতুটা তৈরি হয়ে যাবে" — The bridge will have been built by next year (passive, L3)।

**পরীক্ষার ফাঁদ:** by + সময়ের সঙ্গে will + V1 — By March, I will finish ✗ (কথ্য ইংরেজিতে চলে, কিন্তু পরীক্ষায় future perfect চাওয়া হয়) → I will have finished।`,
      rules: [
        { formula: 'By + future time, … will have + V3', note: 'ভবিষ্যৎ সময়ের আগেই শেষ — will have + V3।' },
        { formula: 'By the time + present, … will have + V3', note: 'by the time-এর পরে present, মূল অংশে will have + V3।' },
      ],
      examples: [
        ex('মার্চের মধ্যে আমি সিলেবাস শেষ করে ফেলব।', 'By March, I will have finished the syllabus.', 'by + সময়।'),
        ex('তুমি আসার আগেই আমি রান্না সেরে ফেলব।', 'By the time you come, I will have cooked dinner.', 'by the time + present — এই নিয়ম।'),
        ex('সে পৌঁছনোর আগেই আমি বেরিয়ে যাব।', 'I will have left before he arrives.', 'before + ভবিষ্যৎ ঘটনা।'),
        ex('দু\'বছরে আমি যথেষ্ট টাকা জমিয়ে ফেলব।', 'In two years, I will have saved enough money.', 'in + দৈর্ঘ্য।'),
        ex('এ বছর শেষে আমি পঞ্চাশটা বই পড়ে ফেলব।', 'By the end of this year, I will have read fifty books.', 'সংখ্যা।'),
        ex('পরের জুনে আমাদের পরিচয় দশ বছরের হবে।', 'By next June, we will have known each other for ten years.', 'stative — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'তুমি আসার আগেই আমি রান্না সেরে ফেলব।', en: 'By the time you come, I will have cooked dinner.', note: 'by the time + present — এই নিয়ম।' },
        { bn: 'কাল সকালের মধ্যে আমি রিপোর্টটা জমা দিয়ে দেব।', en: 'I will have submitted the report by tomorrow morning.', note: 'by + সময়।' },
        { bn: 'ডিসেম্বরের মধ্যে আমরা কাজটা শেষ করে ফেলব।', en: 'We will have finished the work by December.' },
        { bn: 'সে পৌঁছনোর আগেই ট্রেন ছেড়ে দেবে।', en: 'The train will have left before he arrives.' },
      ],
      rightWrong: [
        { wrong: 'By the time you will come, I will have cooked.', right: 'By the time you come, I will have cooked.', why: 'by the time-এর পরে will নয়।' },
        { wrong: 'By March, I will have finish the syllabus.', right: 'By March, I will have finished the syllabus.', why: 'will have + V3 — এই নিয়ম।' },
        { wrong: 'I will have finished the work until Friday.', right: 'I will have finished the work by Friday.', why: '-এর মধ্যে — by, until নয়।' },
      ],
      mistakes: [
        { title: 'by আর until গুলিয়ে ফেলা', body: '"শুক্রবারের মধ্যে শেষ করব" → **until Friday** ✗। until মানে "পর্যন্ত চলবে"। "-এর মধ্যে" = **by**: I will have finished **by** Friday।' },
        { title: 'will have-এর পরে V1 বা V2', body: '**will have finish, will have went** — ভুল। have-এর পরে সবসময় V3: **will have finished, will have gone**।' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"By the end of this year, I will have completed my computer course."** অফিসে: **"The work will have been completed by the 15th."** পরিবারকে: **"By the time you reach, I will have left for the office."**',
      revision: [
        'ভবিষ্যৎ সময়ের আগেই শেষ — will have + V3।',
        'by + সময়; by the time + present।',
        'by = -এর মধ্যে; until = পর্যন্ত।',
        'have-এর পরে V3।',
      ],
      items: [
        q('mcq', 1, 'tense.future_perfect', { prompt: { en: 'By March, I ___ the syllabus.', bn: '"মার্চের মধ্যে আমি সিলেবাস শেষ করে ফেলব।"' }, options: ['will finish', 'will have finished', 'have finished'], answer: 1, whyWrong: ['by + সময় — future perfect ভালো।', null, 'ভবিষ্যতের কথা।'] }, '**By March** মানে মার্চের আগেই কাজ শেষ হয়ে থাকবে। ভবিষ্যতের সময়সীমার আগে শেষ হওয়া কাজে **will have finished**। যেমন: By June, she will have left.'),
        q('mcq', 1, 'tense.future_perfect', { prompt: { bn: 'Future perfect-এর গঠন কোনটি?' }, options: ['will be + V-ing', 'will have + V3', 'will + V1'], answer: 1, whyWrong: ['এটা future continuous।', null, 'এটা future indefinite।'] }, 'ভবিষ্যতের কোনো সময়ের আগে কাজ শেষ হয়ে থাকবে বোঝাতে **will have** + V3 (ক্রিয়ার তৃতীয় রূপ) বসে। যেমন: He will have eaten by nine.'),
        q('mcq', 2, 'tense.future_perfect', { prompt: { en: 'By the time you ___, I will have cooked dinner.', bn: 'ঠিক রূপ বাছো (come)।' }, options: ['will come', 'come', 'will have come'], answer: 1, whyWrong: ['by the time-এর পরে will নয়।', null, 'by the time-এর পরে will নয়।'] }, '**by the time** (যখন নাগাদ) কথাটার পরের অংশে ভবিষ্যৎ হলেও will বসে না: you **come**। যেমন: By the time he wakes, I will have left.'),
        q('mcq', 2, 'tense.future_perfect', { prompt: { en: 'I will have finished the work ___ Friday.', bn: '"শুক্রবারের মধ্যে"' }, options: ['until', 'by', 'since'], answer: 1, whyWrong: ['until মানে পর্যন্ত চলবে।', null, 'since অতীতের শুরুর বিন্দু।'] }, 'শুক্রবার শেষ সময়সীমা, "তার মধ্যে" কাজ শেষ। এই অর্থে **by**; until মানে ততক্ষণ পর্যন্ত কাজ চলতে থাকা। যেমন: Send the form by Monday.'),
        q('mcq', 3, 'tense.future_perfect', { prompt: { en: 'By the end of this year, I ___ fifty books.', bn: '"এ বছর শেষে আমি পঞ্চাশটা বই পড়ে ফেলব।"' }, options: ['will read', 'will have read', 'will be reading'], answer: 1, whyWrong: ['by + সংখ্যা — future perfect।', null, 'সংখ্যা — শেষ হওয়া ফল।'] }, '**By the end of this year** হলো সময়সীমা, আর fifty books গোনা ফল, মানে শেষ হয়ে থাকবে: **will have read**। যেমন: By May, I will have written ten essays.'),
        q('mcq', 3, 'tense.future_perfect', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['The train will have left before he will arrive.', 'The train will have left before he arrives.', 'The train will leave before he will have arrived.'], answer: 1, whyWrong: ['before-এর পরে will নয়।', null, 'উল্টো, আর before-এর পরে will নয়।'] }, 'before-এর পরে will বসে না, তাই arrives; তার আগেই শেষ হবে বলে **will have left**। যেমন: I will have eaten before you come.'),
        q('fill', 1, 'tense.future_perfect', { prompt: { en: 'We will have ___ the work by December. (finish)', bn: '"ডিসেম্বরের মধ্যে আমরা কাজটা শেষ করে ফেলব।"' }, accept: ['finished', 'completed', 'done'] }, 'আগে **will have** আছে, তার পরে V3 (ক্রিয়ার তৃতীয় রূপ): finish → **finished**। যেমন: They will have built the bridge by next year.'),
        q('fill', 2, 'tense.future_perfect', { prompt: { en: 'I will have submitted the report ___ tomorrow morning.', bn: '"কাল সকালের মধ্যে"' }, accept: ['by'] }, '"সকালের মধ্যে" মানে সকাল হওয়ার আগেই জমা হয়ে যাবে। সময়সীমার আগে বোঝাতে **by**। যেমন: I will have packed by eight.'),
        q('error', 2, 'tense.future_perfect', { prompt: TAP, segments: ['By March,', 'I will have finish', 'the whole syllabus.'], wrong: 1, fix: 'I will have finished' }, '**will have**-এর পরে ক্রিয়ার তৃতীয় রূপ (V3) বসে, মূল রূপ নয়: will have **finished**। যেমন: By noon, he will have cleaned the room.'),
        q('error', 3, 'tense.future_perfect', { prompt: TAP, segments: ['By the time you will reach,', 'we will have left', 'for the airport.'], wrong: 0, fix: 'By the time you reach,' }, '**By the time**-এর পরের অংশে will বসে না, present বসে: you **reach**। ভবিষ্যৎটা will have left-ই বোঝাচ্ছে। যেমন: By the time she calls, I will have slept.'),
        q('correct', 2, 'tense.future_perfect', { prompt: { en: 'I will have finished the work until Friday.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I will have finished the work by Friday.', 'I will have completed the work by Friday.'] }, 'কাজ একবারে শেষ হয়, শুক্রবার পর্যন্ত "শেষ হতে থাকে" না। সময়সীমার মধ্যে বোঝাতে **by**, until নয়। যেমন: I will have paid the rent by Sunday.'),
        q('translate', 2, 'tense.future_perfect', { prompt: { bn: 'ডিসেম্বরের মধ্যে আমরা কাজটা শেষ করে ফেলব।' }, accept: ['We will have finished the work by December.', 'By December, we will have finished the work.', 'We will have completed the work by December.', 'By December, we will have completed the work.'] }, '"ডিসেম্বরের মধ্যে ... করে ফেলব" মানে সময়সীমার আগেই শেষ: **by** December + will have + V3। যেমন: By April, we will have sold the house.'),
        q('translate', 3, 'tense.future_perfect', { prompt: { bn: 'তুমি আসার আগেই আমি রান্না সেরে ফেলব।' }, accept: ['By the time you come, I will have cooked dinner.', 'I will have cooked dinner by the time you come.', 'By the time you come, I will have finished cooking.', 'I will have finished cooking before you come.', 'I will have cooked before you come.'] }, 'তুমি আসার আগেই রান্না শেষ, তাই **will have cooked**; by the time-এর পরে present (come)। যেমন: By the time he comes, I will have left.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Form: will have + V3 in all four sentence types', bn: 'গঠন: will have + V3 — হ্যাঁ, না, প্রশ্ন, WH' },
      minutes: 10,
      concepts: ['tense.future_perfect'],
      learn: 'গঠন: **কর্তা + will have + V3** — সব কর্তার সঙ্গে **have** (has কখনো নয়, কারণ will-এর পরে মূল রূপ)। না-বাচক: **will not (won\'t) have + V3**। প্রশ্ন: **Will + কর্তা + have + V3?** WH: **WH + will + কর্তা + have + V3?** সবচেয়ে চেনা ভুল: "He will has finished"।',
      why: 'he / she-র সঙ্গে has বলার অভ্যাস থেকে "She will has gone" লেখা খুব সাধারণ — error spotting-এর প্রিয় প্রশ্ন। will-এর পরে সবসময় মূল রূপ, তাই have। আর "will have" দুটো টুকরো, প্রশ্নে শুধু will সামনে যায় — এটাও অভ্যাস করতে হয়।',
      concept: `বাংলায় "করে ফেলব / করে ফেলবে / করে ফেলবেন" — কর্তা অনুযায়ী শেষাংশ।

ইংরেজিতে তিন টুকরো, সব কর্তার জন্য একই:
১. **will**
২. **have** (has নয় — will-এর পরে মূল রূপ)
৩. **V3**

I / He / She / They **will have finished**.

প্রশ্নে: **Will** she **have finished**?`,
      explain: `**চার রূপ (ক্রিয়া: finish):**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + will have + V3 | She **will have finished** by six. |
| না-বাচক | কর্তা + will **not** have + V3 | She **will not have finished** by six. |
| প্রশ্ন | **Will** + কর্তা + have + V3? | **Will** she **have finished** by six? |
| WH প্রশ্ন | WH + will + কর্তা + have + V3? | **How much will** she **have finished** by six? |

**has নয়:** will, shall, can, must — যেকোনো modal-এর পরে **have**: ✗ He will **has** gone → ✓ He will **have** gone।

**ছোট উত্তর:** Will you have finished by six? — **Yes, I will.** / **No, I won't.**

**সংক্ষেপ:** I'll have, she'll have, won't have। কথ্য ইংরেজিতে "will've" শোনা যায় — লেখায় নয়।

**জরুরি V3 আবার:** gone, done, written, eaten, taken, seen, given, left, reached, completed।

**কৌশল:** will-এর পরে have (কখনো has নয়), have-এর পরে V3। প্রশ্নে শুধু will সামনে, have আর V3 কর্তার পরে।

**অনুবাদের সময়:** "ছ'টার মধ্যে কি সে কাজ শেষ করে ফেলবে?" — Will she have finished the work by six?; "রাতের মধ্যে আমি বাড়ি পৌঁছে যাব না" — I will not have reached home by night।

**পরীক্ষার ফাঁদ:** কর্তা একবচন দেখে has বসানো — The project will has been completed ✗ → will have been completed। will-এর পরে কর্তা দেখার দরকার নেই।

**মনে রাখার উপায়:** present perfect-এর have / has-কে "will have" দিয়ে বদলালেই future perfect — She has finished → She will have finished।`,
      rules: [
        { formula: 'subject + will have + V3 (never will has)', note: 'will-এর পরে have, কখনো has নয়।' },
        { formula: 'Will + subject + have + V3?', note: 'প্রশ্নে শুধু will কর্তার আগে।' },
      ],
      examples: [
        ex('সে ছ\'টার মধ্যে শেষ করে ফেলবে।', 'She will have finished by six.', 'will have + V3 — এই নিয়ম।'),
        ex('সে ছ\'টার মধ্যে শেষ করতে পারবে না।', 'She will not have finished by six.', 'will not have — এই নিয়ম।'),
        ex('সে কি ছ\'টার মধ্যে শেষ করে ফেলবে?', 'Will she have finished by six?', 'Will + কর্তা + have।'),
        ex('ছ\'টার মধ্যে সে কতটা শেষ করবে?', 'How much will she have finished by six?', 'WH প্রশ্ন।'),
        ex('সে ততক্ষণে চলে গিয়ে থাকবে।', 'He will have gone by then.', 'he — তবুও have।'),
        ex('রাতের মধ্যে আমি বাড়ি পৌঁছব না।', 'I will not have reached home by night.', 'না-বাচক।'),
      ],
      translate: [
        { bn: 'ছ\'টার মধ্যে কি সে কাজ শেষ করে ফেলবে?', en: 'Will she have finished the work by six?', note: 'Will + কর্তা + have + V3।' },
        { bn: 'রাতের মধ্যে আমি বাড়ি পৌঁছব না।', en: 'I will not have reached home by night.', note: 'will not have + V3 — এই নিয়ম।' },
        { bn: 'ততক্ষণে সে চলে যাবে।', en: 'He will have gone by then.' },
        { bn: 'পরের মাসের মধ্যে আমরা নতুন বাড়িতে চলে যাব।', en: 'We will have moved into the new house by next month.' },
      ],
      rightWrong: [
        { wrong: 'He will has gone by then.', right: 'He will have gone by then.', why: 'will-এর পরে have।' },
        { wrong: 'Will have she finished by six?', right: 'Will she have finished by six?', why: 'প্রশ্নে শুধু will সামনে।' },
        { wrong: 'They will have went home by ten.', right: 'They will have gone home by ten.', why: 'have-এর পরে V3।' },
      ],
      mistakes: [
        { title: 'will has — এই নিয়ম।', body: 'he / she / it দেখে **will has** — ভুল। will-এর পরে মূল রূপ **have**: He **will have** left, The bus **will have** arrived।' },
        { title: 'প্রশ্নে have-কেও সামনে টানা', body: '**Will have you finished? Have will you finished?** — ভুল। **Will you have finished?**' },
      ],
      realLife: 'অফিসে: **"Will the files have been checked by Monday?" — "Yes, they will."** বাড়িতে: **"By the time you wake up, I will have left."**',
      revision: [
        'কর্তা + will have + V3।',
        'will has কখনো নয়।',
        'প্রশ্ন: Will + কর্তা + have + V3?',
        'না-বাচক: won\'t have + V3।',
      ],
      items: [
        q('mcq', 1, 'tense.future_perfect', { prompt: { en: 'He will ___ gone by then.', bn: 'ঠিক শব্দ বাছো।' }, options: ['has', 'have', 'had'], answer: 1, whyWrong: ['will-এর পরে has নয়।', null, 'will-এর পরে had নয়।'] }, '**will**-এর পরে মূল রূপ বসে, তাই কর্তা He হলেও has নয়, **have** gone। যেমন: She will have slept by then.'),
        q('mcq', 1, 'tense.future_perfect', { prompt: { en: 'They will have ___ home by ten.', bn: 'ঠিক রূপ বাছো (go)।' }, options: ['went', 'gone', 'go'], answer: 1, whyWrong: ['have-এর পরে V3।', null, 'have-এর পরে V3।'] }, '**will have**-এর পরে ক্রিয়ার তৃতীয় রূপ (V3) লাগে; go → went → **gone**। যেমন: He will have eaten by eight.'),
        q('mcq', 2, 'tense.future_perfect', { prompt: { bn: '"ছ\'টার মধ্যে কি সে কাজ শেষ করে ফেলবে?" — কোনটি ঠিক?' }, options: ['Will have she finished the work by six?', 'Will she have finished the work by six?', 'Will she has finished the work by six?'], answer: 1, whyWrong: ['have কর্তার পরে।', null, 'will-এর পরে has নয়।'] }, 'প্রশ্নে শুধু **Will** কর্তা she-র আগে যায়; **have** আর finished থাকে কর্তার পরে। যেমন: Will they have arrived by noon?'),
        q('mcq', 2, 'tense.future_perfect', { prompt: { en: 'I will have reached home by night.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['I will not have reached home by night.', 'I will have not reached home by night.', 'I do not will have reached home by night.'], answer: 0, whyWrong: [null, 'not বসে will-এর পরে।', 'do মেশানো যায় না।'] }, 'না-বাচকে **not** বসে will-এর ঠিক পরে, তারপর have + V3: **will not have** reached। যেমন: She will not have finished by five.'),
        q('mcq', 3, 'tense.future_perfect', { prompt: { en: 'Will you have finished by six?', bn: 'ঠিক ছোট উত্তর কোনটি?' }, options: ['Yes, I will.', 'Yes, I have.', 'Yes, I will have finish.'], answer: 0, whyWrong: [null, 'প্রশ্নে will — উত্তরেও will।', 'ছোট উত্তরে বাকি অংশ নয়।'] }, 'প্রশ্নের প্রথম শব্দ Will, তাই ছোট উত্তরে শুধু **I will** বসে, have নয়। যেমন: Will she have left? Yes, she will.'),
        q('mcq', 3, 'tense.future_perfect', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['The project will has been completed by June.', 'The project will have been completed by June.', 'The project will have be completed by June.'], answer: 1, whyWrong: ['will-এর পরে has নয়।', null, 'have-এর পরে been।'] }, 'will-এর পরে সবসময় have (has নয়), আর প্রকল্প শেষ করা হবে বলে **been completed**। যেমন: The road will have been built by May.'),
        q('fill', 1, 'tense.future_perfect', { prompt: { en: 'She will ___ finished by six.', bn: '"সে ছ\'টার মধ্যে শেষ করে ফেলবে।"' }, accept: ['have'] }, 'আগে **will**, পরে finished (V3), আর by six হলো সময়সীমা। মাঝে বসবে **have**, She হলেও has নয়। যেমন: He will have left by ten.'),
        q('fill', 2, 'tense.future_perfect', { prompt: { en: 'We will have ___ into the new house by next month. (move)', bn: '"পরের মাসের মধ্যে আমরা নতুন বাড়িতে চলে যাব।"' }, accept: ['moved', 'shifted'] }, 'আগে **will have** আর পরে by next month, তাই ক্রিয়ার তৃতীয় রূপ: move → **moved**। যেমন: I will have joined the office by June.'),
        q('order', 2, 'tense.future_perfect', { prompt: { bn: 'সাজাও: "ততক্ষণে সে চলে যাবে।"' }, answer: ['He', 'will', 'have', 'gone', 'by', 'then.'] }, 'কর্তা He, তারপর **will have gone**, শেষে সময় (by then)। যেমন: She will have slept by then.'),
        q('error', 2, 'tense.future_perfect', { prompt: TAP, segments: ['By evening,', 'the bus will has', 'reached Siliguri.'], wrong: 1, fix: 'the bus will have' }, '**will**-এর পরে has বসে না, সবসময় **have**, কর্তা the bus একটা হলেও। যেমন: By night, the train will have reached Malda.'),
        q('error', 3, 'tense.future_perfect', { prompt: TAP, segments: ['Will have the guests', 'left', 'by midnight?'], wrong: 0, fix: 'Will the guests have' }, 'প্রশ্নে শুধু **Will** কর্তার আগে যায়, **have** থাকে কর্তা the guests-এর পরে। যেমন: Will the workers have gone by six?'),
        q('translate', 2, 'tense.future_perfect', { prompt: { bn: 'ততক্ষণে সে চলে যাবে।' }, accept: ['He will have gone by then.', 'She will have gone by then.', 'He will have left by then.', 'She will have left by then.', 'By then, he will have left.', 'By then, she will have left.', 'By then, he will have gone.', 'By then, she will have gone.'] }, '**by then** (ততক্ষণে) মানে সেই সময়ের আগেই চলে যাওয়া শেষ। তাই **will have** + gone/left। যেমন: The shop will have closed by then.'),
        q('translate', 3, 'tense.future_perfect', { prompt: { bn: 'ছ\'টার মধ্যে কি সে কাজ শেষ করে ফেলবে?' }, accept: ['Will she have finished the work by six?', 'Will he have finished the work by six?', 'Will she have completed the work by six?', 'Will he have completed the work by six?'] }, '"ছ\'টার মধ্যে" সময়সীমা, তাই will have + V3; প্রশ্ন বলে **Will** আগে, তারপর কর্তা, তারপর have। যেমন: Will you have packed by nine?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Choosing among the futures, and Bengali "kore phelbo"', bn: 'ভবিষ্যতের রূপ বাছাই, আর বাংলা "করে ফেলব"' },
      minutes: 12,
      concepts: ['tense.future_perfect'],
      learn: 'ভবিষ্যতের তিন রূপ একসঙ্গে: **will + V1** — কাজটা ঘটবে; **will be + -ing** — একটা মুহূর্তে চলবে; **will have + V3** — একটা মুহূর্তের **আগেই শেষ** হয়ে যাবে। বাংলার "**-এর মধ্যে করে ফেলব / সেরে ফেলব / হয়ে যাবে**" — will have + V3। আর "**সে এতক্ষণে পৌঁছে গিয়ে থাকবে**" (অনুমান) — ইংরেজিতে **must have** / will have + V3।',
      why: 'পরীক্ষার "Fill in with the correct form of the verb" প্রশ্নে ভবিষ্যতের তিন রূপের মধ্যে বাছতে হয় — সংকেত শব্দ দেখে। আর বাংলায় "করে থাকবে" দিয়ে অনুমান বোঝানো খুব চলতি, যার ঠিক ইংরেজি অনেকেই জানে না। এই অংশে দুটোই।',
      concept: `একই দিন, তিন রূপ:
- "আমি কাল দশটায় পরীক্ষা **দেব**।" → I **will write** the exam at ten. (ঘটবে)
- "কাল এগারোটায় আমি পরীক্ষা **দিতে থাকব**।" → At eleven, I **will be writing** the exam. (চলবে)
- "কাল একটার মধ্যে আমি পরীক্ষা **দিয়ে ফেলব**।" → By one, I **will have written** the exam. (শেষ)

আর অনুমান: "সে এতক্ষণে পৌঁছে **গিয়ে থাকবে**।" → He **must have reached** by now।`,
      explain: `**ভবিষ্যতের তিন রূপ — এক নজরে:**

| রূপ | গঠন | ভাব | সংকেত |
|---|---|---|---|
| future indefinite | will + V1 | ঘটবে | tomorrow, next week |
| future continuous | will be + -ing | মুহূর্তে চলবে | at this time tomorrow, at ten |
| future perfect | will have + V3 | মুহূর্তের আগেই শেষ | by ten, by the time, by March |

**সংকেত শব্দই বাছাইয়ের চাবি:**
- **at** ten → will be + -ing (চলবে)
- **by** ten → will have + V3 (শেষ)
- শুধু tomorrow → will + V1

**বাংলা → ইংরেজি:**

| বাংলা | ইংরেজি |
|---|---|
| … -এর মধ্যে করে ফেলব / সেরে ফেলব | will have + V3 + by |
| … আসার আগেই করে ফেলব | will have + V3 + by the time / before |
| (অনুমান) এতক্ষণে করে থাকবে / করে ফেলেছে নিশ্চয়ই | must have + V3 (বেশি স্বাভাবিক) / will have + V3 |

**অনুমান — must have:** "সে এতক্ষণে বাড়ি পৌঁছে গিয়ে থাকবে" — He **must have reached** home by now (L1-12)। ব্রিটিশ রীতিতে "He **will have reached** home by now"-ও চলে, একই মানে।

**কৌশল:** at → continuous, by → perfect, শুধু ভবিষ্যৎ সময় → will + V1। বাংলায় "ফেলব / সেরে / হয়ে যাবে" + "-এর মধ্যে" থাকলে will have + V3। অনুমান হলে must have + V3।

**পরীক্ষার ফাঁদ:** "By the time" আর "At the time" গুলিয়ে ফেলা — by the time + perfect (আগেই শেষ), at that time + continuous (তখন চলবে)।`,
      rules: [
        { formula: 'at + time → will be + V-ing · by + time → will have + V3', note: 'at-এ চলবে, by-তে আগেই শেষ।' },
        { formula: 'এতক্ষণে করে থাকবে (guess) → must have + V3', note: 'অনুমান — must have + V3।' },
      ],
      examples: [
        ex('আমি কাল দশটায় পরীক্ষা দেব।', 'I will write the exam at ten tomorrow.', 'ঘটবে — will + V1।'),
        ex('কাল এগারোটায় আমি পরীক্ষা দিতে থাকব।', 'At eleven tomorrow, I will be writing the exam.', 'চলবে — will be + -ing।'),
        ex('কাল একটার মধ্যে আমি পরীক্ষা দিয়ে ফেলব।', 'By one tomorrow, I will have written the exam.', 'শেষ — will have + V3।'),
        ex('সে এতক্ষণে বাড়ি পৌঁছে গিয়ে থাকবে।', 'He must have reached home by now.', 'অনুমান — must have।'),
        ex('মা আসার আগেই আমি ঘর গুছিয়ে ফেলব।', 'I will have tidied the room by the time Mother comes.', 'by the time — এই নিয়ম।'),
        ex('পরের বছরের মধ্যে আমি চাকরি পেয়ে যাব।', 'I will have got a job by next year.', '-এর মধ্যে — by।'),
      ],
      translate: [
        { bn: 'মা আসার আগেই আমি ঘর গুছিয়ে ফেলব।', en: 'I will have tidied the room by the time Mother comes.', note: 'by the time — will have + V3 — এই নিয়ম।' },
        { bn: 'সে এতক্ষণে বাড়ি পৌঁছে গিয়ে থাকবে।', en: 'He must have reached home by now.', note: 'অনুমান — must have।' },
        { bn: 'কাল এই সময় আমি পরীক্ষা দিতে থাকব।', en: 'At this time tomorrow, I will be writing the exam.' },
        { bn: 'রবিবারের মধ্যে আমি বইটা পড়ে ফেলব।', en: 'I will have read the book by Sunday.' },
      ],
      rightWrong: [
        { wrong: 'By ten tomorrow, I will be finishing the work.', right: 'By ten tomorrow, I will have finished the work.', why: 'by — আগেই শেষ, perfect।' },
        { wrong: 'At ten tomorrow, I will have written the exam (it starts at ten).', right: 'At ten tomorrow, I will be writing the exam.', why: 'at — তখন চলবে, continuous।' },
        { wrong: 'He will reach home by now.', right: 'He must have reached home by now.', why: 'by now অনুমান — must have।' },
      ],
      mistakes: [
        { title: 'at আর by গুলিয়ে ফেলা', body: '**At** ten — ঠিক দশটায় (চলছে): will be + -ing। **By** ten — দশটার মধ্যে (শেষ): will have + V3। একটা শব্দ বদলালে tense বদলে যায়।' },
        { title: '"করে থাকবে" অনুমানে will + V1', body: '"সে এতক্ষণে খেয়ে থাকবে" → **He will eat by now** ✗। অনুমান: **He must have eaten by now** / **He will have eaten by now**।' },
      ],
      realLife: 'পরিকল্পনায়: **"I will start my revision on 1st March. By April, I will have finished two rounds."** ফোনে: **"Don\'t worry — the parcel must have reached by now."**',
      revision: [
        'will + V1 — ঘটবে।',
        'at + সময় — will be + -ing (চলবে)।',
        'by + সময় — will have + V3 (আগেই শেষ)।',
        'এতক্ষণে করে থাকবে — must have + V3।',
      ],
      items: [
        q('mcq', 1, 'tense.future_perfect', { prompt: { en: 'By ten tomorrow, I ___ the work.', bn: '"কাল দশটার মধ্যে আমি কাজটা শেষ করে ফেলব।"' }, options: ['will be finishing', 'will have finished', 'will finish'], answer: 1, whyWrong: ['by — perfect — এই নিয়ম।', null, 'by — future perfect ভালো।'] }, 'by ten মানে দশটার মধ্যে কাজ শেষ হয়ে যাবে, তাই **will have finished**। যেমন: By six, I will have reached home.'),
        q('mcq', 1, 'tense.future_perfect', { prompt: { en: 'At eleven tomorrow, I ___ the exam.', bn: '"কাল এগারোটায় আমি পরীক্ষা দিতে থাকব।"' }, options: ['will be writing', 'will have written', 'wrote'], answer: 0, whyWrong: [null, 'at — চলবে, perfect নয়।', 'ভবিষ্যতের কথা।'] }, 'at eleven মানে ঠিক সেই সময়ে কাজটা চলতে থাকবে, তাই **will be writing**। যেমন: At nine, I will be sleeping.'),
        q('mcq', 2, 'tense.future_perfect', { prompt: { bn: '"সে এতক্ষণে বাড়ি পৌঁছে গিয়ে থাকবে।" (অনুমান) — কোনটি সবচেয়ে ভালো?' }, options: ['He will reach home by now.', 'He must have reached home by now.', 'He is reaching home by now.'], answer: 1, whyWrong: ['অনুমানে will + V1 নয়।', null, 'এটা চলমান, অনুমান নয়।'] }, '"এতক্ষণে ... গিয়ে থাকবে" ভবিষ্যৎ নয়, ঘটে যাওয়া ব্যাপার নিয়ে জোরালো অনুমান। তাই **must have reached**। যেমন: The ground is wet; it must have rained.'),
        q('mcq', 2, 'tense.future_perfect', { prompt: { en: 'I will have read the book ___ Sunday.', bn: '"রবিবারের মধ্যে"' }, options: ['at', 'by', 'on'], answer: 1, whyWrong: ['at — ঠিক মুহূর্তে।', null, 'on — দিনেই (মধ্যে নয়)।'] }, '"রবিবারের মধ্যে" মানে রবিবার পেরোনোর আগেই পড়া শেষ। সময়সীমা বোঝাতে **by**; on বললে শুধু ওই দিনটা বোঝায়। যেমন: Return the book by Friday.'),
        q('mcq', 3, 'tense.future_perfect', { prompt: { bn: 'কোন জোড়া ঠিক?' }, options: ['at ten — will have + V3; by ten — will be + -ing', 'at ten — will be + -ing; by ten — will have + V3', 'at ten — will + V1; by ten — will be + -ing'], answer: 1, whyWrong: ['উল্টো হয়েছে।', null, 'by-তে perfect।'] }, '**at ten** একটা মুহূর্ত, তখন কাজ চলে: will be + -ing। **by ten** সময়সীমা, তার আগে কাজ শেষ: will have + V3। যেমন: By two, I will have eaten.'),
        q('mcq', 3, 'tense.future_perfect', { prompt: { bn: '"মা আসার আগেই আমি ঘর গুছিয়ে ফেলব।" — কোনটি ঠিক?' }, options: ['I will tidy the room by the time Mother will come.', 'I will have tidied the room by the time Mother comes.', 'I will be tidying the room by the time Mother has come.'], answer: 1, whyWrong: ['by the time-এর পরে will নয়, আর perfect লাগবে।', null, 'by the time — perfect, আর present।'] }, 'মা আসার আগেই গোছানো শেষ, তাই **will have tidied**; by the time-এর পরে present (comes)। যেমন: By the time he comes, I will have cooked.'),
        q('fill', 1, 'tense.future_perfect', { prompt: { en: 'I will have got a job ___ next year.', bn: '"পরের বছরের মধ্যে"' }, accept: ['by'] }, '"পরের বছরের মধ্যে" একটা সময়সীমা, আর আগে will have got আছে। এই অর্থে **by** বসে। যেমন: I will have saved enough by December.'),
        q('fill', 2, 'tense.future_perfect', { prompt: { en: 'He must have ___ home by now. (reach)', bn: '"সে এতক্ষণে বাড়ি পৌঁছে গিয়ে থাকবে।"' }, accept: ['reached'] }, 'আগে **must have** আছে, এটা ঘটে যাওয়া নিয়ে অনুমান। তার পরে V3 (তৃতীয় রূপ): **reached**। যেমন: She must have forgotten the date.'),
        q('error', 2, 'tense.future_perfect', { prompt: TAP, segments: ['By next Friday,', 'we will be completing', 'the whole project.'], wrong: 1, fix: 'we will have completed' }, 'by next Friday মানে তার মধ্যে কাজ শেষ, চলতে থাকা নয়, তাই **will have completed**। যেমন: By May, she will have learnt it.'),
        q('error', 3, 'tense.future_perfect', { prompt: TAP, segments: ['Don\'t worry,', 'the parcel will reach', 'by now.'], wrong: 1, fix: 'the parcel must have reached' }, '**by now** (এতক্ষণে) থাকলে শুধু will reach চলে না। পৌঁছে গেছে বলে অনুমান, তাই **must have reached** (will have reached-ও হয়)। যেমন: He must have left by now.'),
        q('correct', 2, 'tense.future_perfect', { prompt: { en: 'By ten tomorrow, I will be finishing the work.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['By ten tomorrow, I will have finished the work.', 'I will have finished the work by ten tomorrow.'] }, 'by ten মানে দশটার মধ্যে শেষ, তাই will be finishing নয়, **will have finished**। যেমন: By noon, he will have left.'),
        q('translate', 2, 'tense.future_perfect', { prompt: { bn: 'রবিবারের মধ্যে আমি বইটা পড়ে ফেলব।' }, accept: ['I will have read the book by Sunday.', 'By Sunday, I will have read the book.', 'I will have finished the book by Sunday.', 'By Sunday, I will have finished the book.', 'I will have finished reading the book by Sunday.'] }, '"রবিবারের মধ্যে … ফেলব" মানে তার আগেই শেষ, তাই **will have read**। যেমন: I will have paid the bill by Monday.'),
        q('translate', 3, 'tense.future_perfect', { prompt: { bn: 'সে এতক্ষণে বাড়ি পৌঁছে গিয়ে থাকবে।' }, accept: ['He must have reached home by now.', 'She must have reached home by now.', 'He will have reached home by now.', 'She will have reached home by now.', 'He must have got home by now.', 'She must have got home by now.'] }, 'বাংলার "পৌঁছে গিয়ে থাকবে" এখানে অনুমান, তাই **must have** + V3; will have reached-ও চলে। যেমন: They must have finished their lunch by now.'),
      ],
    }),
  ],
};
