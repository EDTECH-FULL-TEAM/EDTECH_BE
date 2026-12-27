'use strict';

/**
 * L4-08 Conditional Structures. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the second conditional (imagined present / future: If I had money, I would …; If I were you);
 * the third conditional (imagined past: If you had come, you would have …); mixed conditionals; provided /
 * in case / as long as / otherwise and inversion (Had I known …); wish, if only, as if / as though.
 * Follows L3-18 (zero and first conditionals, unless).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-08-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-08',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'কল্পনার শর্ত: second conditional (টাকা থাকলে কিনতাম — If I had …, I would …), third conditional (তুমি এলে দেখা হতো — If you had come, you would have …), মিশ্র শর্ত, provided / in case / otherwise আর Had I known, এবং wish, if only, as if।',
    en: 'Imagined conditions: second, third and mixed conditionals, provided and in case, wish, if only, as if.',
  },
  prerequisites: ['L3-18', 'L3-12'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Second conditional: imagined present or future', bn: 'কল্পনার বর্তমান — second conditional' },
      minutes: 12,
      concepts: ['cond2.second'],
      learn: 'যে শর্ত **এখন সত্যি নয়** বা ঘটার সম্ভাবনা খুব কম, তার কল্পিত ফল: **If + past, would + V1**। If I **had** money, I **would buy** a house. (টাকা নেই — কল্পনা) If I **won** the lottery, I **would travel** the world. **be**-র ক্ষেত্রে সব কর্তায় **were**: If I **were** a bird, I would fly. If I **were** you, I would accept the offer. (উপদেশ) রূপ past হলেও **অর্থ বর্তমান বা ভবিষ্যৎ**।',
      why: 'বাংলায় "-তাম / -ত" (কিনতাম, যেতাম) দিয়ে এই ভাব আসে, আর অনুবাদের প্রশ্নে খুব সাধারণ। ছাত্রছাত্রীরা প্রায়ই "If I have money, I would buy" বা "If I was you" লেখে। পরীক্ষায় first আর second conditional-এর পার্থক্য বোঝানোর প্রশ্নও আসে — বাস্তব সম্ভাবনা না কল্পনা।',
      concept: `**ছাঁচ:** If + V2 / were, would + V1

| শর্ত (past) | ফল (would) |
|---|---|
| If I **had** money, | I **would buy** a house. |
| If I **won** the lottery, | I **would travel** the world. |
| If I **were** a bird, | I **would fly** to you. |
| If I **were** you, | I **would accept** the offer. |
| If he **knew** the answer, | he **would tell** us. |

**বাংলা:** টাকা **থাকলে** বাড়ি **কিনতাম**। — "-তাম" = would`,
      explain: `**first বনাম second:**
| first (বাস্তব) | second (কল্পনা) |
|---|---|
| If it **rains** tomorrow, we **will** stay home. | If it **rained** in the desert, people **would** be happy. |
| If I **get** the job, I **will** buy a bike. (পেতে পারি) | If I **got** a crore, I **would** buy a house. (প্রায় অসম্ভব) |

**were সব কর্তায়:** If he **were** here … / If it **were** true … (কথ্যে was চলে, পরীক্ষায় **were**)

**ফলের অংশে could / might:**
- If I had time, I **could** help you. (পারতাম)
- If you asked him, he **might** agree. (হয়তো রাজি হতো)

**না-বাচক:** If I **didn't** have a job, I **wouldn't** be able to pay rent.

**if-অংশে would নয়:** If I **would have** money ✗ → If I **had** money ✓

বাংলায় ফলের ক্রিয়ার শেষে "-তাম, -তে, -ত" থাকলে বুঝবে এটা কল্পনা — বাস্তবে ঘটছে না। তখন if-এর পরের অংশে ক্রিয়া এক ধাপ পিছিয়ে past হবে, আর ফলের অংশে would বসবে। মনে রাখো, past রূপ এখানে অতীত বোঝায় না, শুধু দূরত্ব বা অবাস্তবতা বোঝায়।

অভ্যাসের জন্য নিজের পাঁচটা অপূর্ণ ইচ্ছা নিয়ে বাক্য লেখো — টাকা থাকলে কী করতাম, ছুটি পেলে কোথায় যেতাম। প্রতিটায় if-অংশে past আর ফলে would আছে কিনা মিলিয়ে নাও।

**মনে রাখার উপায়:** "-তাম → would; if-এর পরে past, be হলে were।"

**পরীক্ষার ফাঁদ:** "If I was you, I will not do it." → **If I were you, I would not do it.**`,
      rules: [
        { formula: 'If + V2 / were, would / could / might + V1', note: 'এখন অবাস্তব — if-এ past, ফলে would।' },
        { formula: 'If I were you, I would …', note: 'উপদেশে were সব কর্তায়।' },
      ],
      examples: [
        ex('টাকা থাকলে বাড়ি কিনতাম।', 'If I had money, I would buy a house.', 'অবাস্তব — had, would।'),
        ex('আমি পাখি হলে তোমার কাছে উড়ে যেতাম।', 'If I were a bird, I would fly to you.', 'were সব কর্তায়।'),
        ex('আমি তোমার জায়গায় থাকলে প্রস্তাবটা নিতাম।', 'If I were you, I would accept the offer.', 'উপদেশ।'),
        ex('সে উত্তরটা জানলে আমাদের বলত।', 'If he knew the answer, he would tell us.', 'knew — past — মনে রাখো।'),
        ex('সময় থাকলে তোমাকে সাহায্য করতে পারতাম।', 'If I had time, I could help you.', 'could — পারতাম।'),
        ex('লটারি জিতলে পৃথিবী ঘুরতাম।', 'If I won the lottery, I would travel the world.', 'প্রায় অসম্ভব।'),
      ],
      translate: [
        { bn: 'টাকা থাকলে বাড়ি কিনতাম।', en: 'If I had money, I would buy a house.', literal: 'If I have money, I will buy a house.', note: '-তাম — কল্পনা, would।' },
        { bn: 'আমি তোমার জায়গায় থাকলে প্রস্তাবটা নিতাম।', en: 'If I were you, I would accept the offer.', note: 'উপদেশে If I were you।' },
        { bn: 'সে উত্তরটা জানলে আমাদের বলত।', en: 'If he knew the answer, he would tell us.' },
        { bn: 'সময় থাকলে তোমাকে সাহায্য করতে পারতাম।', en: 'If I had time, I could help you.' },
      ],
      rightWrong: [
        { wrong: 'If I was you, I will not do it.', right: 'If I were you, I would not do it.', why: 'were আর would।' },
        { wrong: 'If I would have money, I would buy a car.', right: 'If I had money, I would buy a car.', why: 'if-অংশে would নয়।' },
        { wrong: 'If he knows the answer, he would tell us.', right: 'If he knew the answer, he would tell us.', why: 'would-এর সঙ্গে if-এ past।' },
      ],
      mistakes: [
        { title: 'দুই অংশের কাল না মেলা', body: '**If I have …, I would …** ভুল — বাস্তবে **If I have …, I will …;** কল্পনায় **If I had …, I would …।**' },
        { title: 'were-এর বদলে was', body: 'পরীক্ষায় **If I / he / she / it were** লেখো — **If I was** কথ্য ইংরেজিতে চলে, কিন্তু নম্বর কাটতে পারে।' },
      ],
      realLife: 'বন্ধুকে উপদেশ: **"If I were you, I would apply for the bank job. If you had more time, you could also try the railway exam."**',
      revision: [
        'অবাস্তব বর্তমান / ভবিষ্যৎ: If + V2, would + V1।',
        'be হলে সব কর্তায় were।',
        'ফলে could (পারতাম), might (হয়তো)।',
        'if-অংশে would নয়।',
      ],
      items: [
        q('mcq', 1, 'cond2.second', { prompt: { bn: '"টাকা থাকলে বাড়ি কিনতাম।" — কোনটি?' }, options: ['If I have money, I will buy a house.', 'If I had money, I would buy a house.', 'If I would have money, I would buy a house.'], answer: 1, whyWrong: ['এটা বাস্তব সম্ভাবনা।', null, 'if-অংশে would নয়।'] }, 'কল্পনা — had, would।'),
        q('mcq', 1, 'cond2.second', { prompt: { en: 'If I ___ you, I would accept the offer.', bn: 'ঠিক রূপ বাছো।' }, options: ['am', 'was', 'were'], answer: 2, whyWrong: ['কল্পনায় present নয়।', 'পরীক্ষায় were।', null] }, 'If I were you — এই নিয়ম।'),
        q('mcq', 2, 'cond2.second', { prompt: { en: 'If he knew the answer, he ___ us.', bn: 'ঠিক রূপ বাছো।' }, options: ['will tell', 'would tell', 'tells'], answer: 1, whyWrong: ['if-এ past থাকলে would।', null, 'কল্পনার ফলে would।'] }, 'would + V1 — এই নিয়ম।'),
        q('mcq', 2, 'cond2.second', { prompt: { bn: 'কোন বাক্য বাস্তব সম্ভাবনা (first conditional) বোঝায়?' }, options: ['If I got a crore, I would buy a house.', 'If I get the job, I will buy a bike.', 'If I were a bird, I would fly.'], answer: 1, whyWrong: ['প্রায় অসম্ভব — কল্পনা।', null, 'অসম্ভব — কল্পনা।'] }, 'present + will — বাস্তব।'),
        q('mcq', 3, 'cond2.second', { prompt: { bn: '"সময় থাকলে তোমাকে সাহায্য করতে পারতাম।" — কোনটি?' }, options: ['If I had time, I could help you.', 'If I have time, I could help you.', 'If I had time, I can help you.'], answer: 0, whyWrong: [null, 'if-অংশে past লাগে।', 'ফলে could।'] }, 'পারতাম — could।'),
        q('mcq', 3, 'cond2.second', { prompt: { bn: 'কোন বাক্যটি ভুল?' }, options: ['If it were true, I would be surprised.', 'If I would know, I would tell you.', 'If she studied harder, she would pass.'], answer: 1, whyWrong: ['ঠিক।', null, 'ঠিক।'] }, 'if-অংশে would নয়।'),
        q('fill', 1, 'cond2.second', { prompt: { en: 'If I ___ a bird, I would fly to you.', bn: 'ঠিক রূপ লেখো।' }, accept: ['were'] }, 'কল্পনায় were।'),
        q('fill', 2, 'cond2.second', { prompt: { en: 'If I won the lottery, I ___ travel the world.', bn: '"ঘুরতাম"' }, accept: ['would', 'could', 'might'] }, 'কল্পনার ফল — would।'),
        q('error', 2, 'cond2.second', { prompt: TAP, segments: ['If I would have', 'a car,', 'I would drive you home.'], wrong: 0, fix: 'If I had' }, 'if-অংশে past।'),
        q('error', 3, 'cond2.second', { prompt: TAP, segments: ['If my father', 'was here,', 'he would help us.'], wrong: 1, fix: 'were here,' }, 'পরীক্ষায় were।'),
        q('correct', 2, 'cond2.second', { prompt: { en: 'If I was you, I will not do it.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['If I were you, I would not do it.'] }, 'were আর would।'),
        q('translate', 2, 'cond2.second', { prompt: { bn: 'আমি তোমার জায়গায় থাকলে প্রস্তাবটা নিতাম।' }, accept: ['If I were you, I would accept the offer.', 'If I were you, I would take the offer.', 'If I were in your place, I would accept the offer.', 'If I were in your place, I would take the offer.', 'I would accept the offer if I were you.'] }, 'If I were you — এই নিয়ম।'),
        q('translate', 3, 'cond2.second', { prompt: { bn: 'সে উত্তরটা জানলে আমাদের বলত।' }, accept: ['If he knew the answer, he would tell us.', 'If she knew the answer, she would tell us.', 'He would tell us if he knew the answer.', 'She would tell us if she knew the answer.'] }, 'knew + would — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Third conditional: imagined past', bn: 'কল্পনার অতীত — third conditional' },
      minutes: 12,
      concepts: ['cond2.third'],
      learn: 'অতীতে যা **ঘটেনি**, তা ঘটলে কী হতো — **If + had + V3, would have + V3**। If you **had come**, you **would have met** him. (তুমি আসোনি, দেখাও হয়নি) If I **had studied** harder, I **would have passed**. এটা আফসোস, সমালোচনা বা কল্পনার কথা — বাস্তবে অতীত বদলানো যায় না। বাংলায় "তুমি **এলে** দেখা **হতো**" — প্রসঙ্গে অতীত।',
      why: 'third conditional পরীক্ষায় সবচেয়ে বেশি ভুল হওয়া কাঠামোগুলোর একটা: "If you would have come", "If you had came", "I would had passed"। গল্প, আত্মকথা আর অনুশোচনার চিঠিতে এটা লাগে: "If I had known about the fire, I would have called the police."',
      concept: `**ছাঁচ:** If + had + V3, would have + V3

| শর্ত (had + V3) | ফল (would have + V3) |
|---|---|
| If you **had come**, | you **would have met** him. |
| If I **had studied** harder, | I **would have passed**. |
| If it **had not rained**, | we **would have won** the match. |
| If she **had known**, | she **would have helped** us. |

**বাস্তবে যা হয়েছিল:**
- If you had come … → You **did not** come.
- If it had not rained … → It **did** rain.`,
      explain: `**ফলে could have / might have:**
- If you had asked me, I **could have helped** you. (পারতাম)
- If he had hurried, he **might have caught** the train. (হয়তো)

**তিন conditional এক নজরে:**
| ধরন | শর্ত | ফল | সময় |
|---|---|---|---|
| first | present | will + V1 | বাস্তব ভবিষ্যৎ |
| second | past | would + V1 | অবাস্তব এখন |
| third | had + V3 | would have + V3 | অবাস্তব অতীত |

**বাংলায় চেনার উপায়:** "-লে … হতো / করতাম" আর প্রসঙ্গে গতকাল, গত বছর, তখন — অতীত।
- কাল তুমি এলে দেখা হতো। → If you **had come** yesterday, you **would have met** him.

**contracted রূপ সাবধানে:** I'd = I had / I would — If **I'd** known, **I'd** have told you. (প্রথম I'd = I had, দ্বিতীয় = I would)

**if-অংশে would have নয়:** If you **would have** come ✗

এই কাঠামোয় দুই অংশেই V3 আসে, তাই irregular verb-এর V3 (come → come, go → gone, know → known, see → seen) ঠিক জানা জরুরি। লেখার পর মনে মনে বাস্তব ঘটনাটা বলো — "আসলে সে আসেনি" — তাহলে বুঝবে বাক্যটা ঠিক অর্থ দিচ্ছে কিনা।

রচনায় আর গল্পে third conditional দিয়ে চরিত্রের অনুশোচনা খুব সুন্দরভাবে প্রকাশ করা যায়। অভ্যাসের জন্য নিজের জীবনের তিনটে ঘটনা ভাবো যা অন্যরকম হলে ভালো হতো, আর প্রতিটা এই ছাঁচে লেখো। লেখার পর দেখো দুই অংশেই V3 ঠিক আছে কিনা।

**মনে রাখার উপায়:** "অতীতের আফসোস — had + V3, would have + V3।"

**পরীক্ষার ফাঁদ:** "If he would have worked hard, he would have succeeded." → **If he had worked hard, he would have succeeded.**`,
      rules: [
        { formula: 'If + had + V3, would / could / might have + V3', note: 'অতীতে যা ঘটেনি তার কল্পিত ফল।' },
        { formula: 'no would have in the if-clause', note: 'if-অংশে had + V3, would নয়।' },
      ],
      examples: [
        ex('তুমি এলে ওর সঙ্গে দেখা হতো।', 'If you had come, you would have met him.', 'তুমি আসোনি।'),
        ex('আরও পড়লে পাস করতাম।', 'If I had studied harder, I would have passed.', 'আফসোস।'),
        ex('বৃষ্টি না হলে আমরা ম্যাচটা জিততাম।', 'If it had not rained, we would have won the match.', 'বৃষ্টি হয়েছিল।'),
        ex('সে জানলে আমাদের সাহায্য করত।', 'If she had known, she would have helped us.', 'সে জানত না।'),
        ex('আমাকে বললে সাহায্য করতে পারতাম।', 'If you had asked me, I could have helped you.', 'could have — মনে রাখো।'),
        ex('তাড়াতাড়ি করলে সে হয়তো ট্রেন ধরতে পারত।', 'If he had hurried, he might have caught the train.', 'might have — মনে রাখো।'),
      ],
      translate: [
        { bn: 'কাল তুমি এলে ওর সঙ্গে দেখা হতো।', en: 'If you had come yesterday, you would have met him.', literal: 'If you came yesterday, you would meet him.', note: 'অতীতের কল্পনা — had + V3।' },
        { bn: 'আরও পড়লে পাস করতাম।', en: 'If I had studied harder, I would have passed.', note: 'আফসোস — would have।' },
        { bn: 'বৃষ্টি না হলে আমরা ম্যাচটা জিততাম।', en: 'If it had not rained, we would have won the match.' },
        { bn: 'আমাকে বললে সাহায্য করতে পারতাম।', en: 'If you had asked me, I could have helped you.' },
      ],
      rightWrong: [
        { wrong: 'If he would have worked hard, he would have succeeded.', right: 'If he had worked hard, he would have succeeded.', why: 'if-অংশে had + V3।' },
        { wrong: 'If you had came, you would have met him.', right: 'If you had come, you would have met him.', why: 'come-এর V3 — come।' },
        { wrong: 'If I had known, I would had told you.', right: 'If I had known, I would have told you.', why: 'would-এর পরে have।' },
      ],
      mistakes: [
        { title: 'দুই দিকে would have', body: '**If you would have told me** ভুল — শর্তে **had + V3: If you had told me।**' },
        { title: 'would had — ভুল ব্যবহার', body: 'modal-এর পরে সবসময় মূল রূপ — **would have,** কখনও **would had** নয়।' },
      ],
      realLife: 'অনুশোচনার চিঠি: **"If I had checked the date, I would not have missed your wedding. If you had called me, I could have come the next day."**',
      revision: [
        'অতীতের কল্পনা: If + had + V3, would have + V3।',
        'ফলে could have (পারতাম), might have (হয়তো)।',
        'if-অংশে would have নয়।',
        'irregular V3 ঠিক রাখো — come, gone, known।',
      ],
      items: [
        q('mcq', 1, 'cond2.third', { prompt: { bn: '"কাল তুমি এলে ওর সঙ্গে দেখা হতো।" — কোনটি?' }, options: ['If you came yesterday, you would meet him.', 'If you had come yesterday, you would have met him.', 'If you would have come yesterday, you would have met him.'], answer: 1, whyWrong: ['অতীতের কল্পনায় had + V3।', null, 'if-অংশে would নয়।'] }, 'had + V3, would have + V3 — এই নিয়ম।'),
        q('mcq', 1, 'cond2.third', { prompt: { en: 'If I had studied harder, I ___ passed.', bn: 'ঠিক রূপ বাছো।' }, options: ['would', 'would have', 'will have'], answer: 1, whyWrong: ['অতীতে would have।', null, 'will নয়।'] }, 'would have + V3 — এই নিয়ম।'),
        q('mcq', 2, 'cond2.third', { prompt: { en: 'If it had not rained, we would have won.', bn: 'বাস্তবে কী হয়েছিল?' }, options: ['বৃষ্টি হয়নি, আমরা জিতেছি।', 'বৃষ্টি হয়েছিল, আমরা জিতিনি।', 'বৃষ্টি হবে, আমরা জিতব।'], answer: 1, whyWrong: ['উল্টো।', null, 'এটা ভবিষ্যৎ নয়।'] }, 'third — বাস্তবের উল্টো।'),
        q('mcq', 2, 'cond2.third', { prompt: { en: 'If you ___ me, I could have helped you.', bn: 'ঠিক রূপ বাছো।' }, options: ['asked', 'had asked', 'would have asked'], answer: 1, whyWrong: ['ফলে could have — শর্তে had।', null, 'if-অংশে would নয়।'] }, 'had + V3 — এই নিয়ম।'),
        q('mcq', 3, 'cond2.third', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['If I had known, I would had told you.', 'If I had known, I would have told you.', 'If I had knew, I would have told you.'], answer: 1, whyWrong: ['would had নয়।', null, 'know-এর V3 known।'] }, 'would have + V3 — এই নিয়ম।'),
        q('mcq', 3, 'cond2.third', { prompt: { en: 'If I\'d known, I\'d have told you.', bn: 'প্রথম "I\'d" মানে কী?' }, options: ['I would', 'I had', 'I did'], answer: 1, whyWrong: ['if-অংশে would নয়।', null, 'did নয়।'] }, 'if-অংশে I\'d = I had।'),
        q('fill', 1, 'cond2.third', { prompt: { en: 'If you had come, you would have ___ him. (meet)', bn: 'V3 লেখো।' }, accept: ['met'] }, 'would have + V3 — এই নিয়ম।'),
        q('fill', 2, 'cond2.third', { prompt: { en: 'If he had hurried, he ___ have caught the train.', bn: '"হয়তো ধরতে পারত"' }, accept: ['might', 'could', 'would'] }, 'might have — হয়তো।'),
        q('error', 2, 'cond2.third', { prompt: TAP, segments: ['If she would have left early,', 'she would have reached', 'on time.'], wrong: 0, fix: 'If she had left early,' }, 'if-অংশে had + V3।'),
        q('error', 3, 'cond2.third', { prompt: TAP, segments: ['If they had went', 'by bus,', 'they would have saved money.'], wrong: 0, fix: 'If they had gone' }, 'go-এর V3 — gone।'),
        q('correct', 2, 'cond2.third', { prompt: { en: 'If he would have worked hard, he would have succeeded.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['If he had worked hard, he would have succeeded.', 'If he had worked harder, he would have succeeded.'] }, 'had + V3 — এই নিয়ম।'),
        q('translate', 2, 'cond2.third', { prompt: { bn: 'আরও পড়লে পাস করতাম। (অতীত)' }, accept: ['If I had studied harder, I would have passed.', 'If I had studied more, I would have passed.', 'If I had studied harder, I would have passed the exam.', 'If I had studied more, I would have passed the exam.', 'I would have passed if I had studied harder.'] }, 'had + V3, would have + V3 — এই নিয়ম।'),
        q('translate', 3, 'cond2.third', { prompt: { bn: 'বৃষ্টি না হলে আমরা ম্যাচটা জিততাম। (অতীত)' }, accept: ['If it had not rained, we would have won the match.', 'We would have won the match if it had not rained.', 'If there had been no rain, we would have won the match.'] }, 'না-বাচক — had not + V3।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Mixed conditionals', bn: 'মিশ্র শর্ত — অতীত আর বর্তমান' },
      minutes: 10,
      concepts: ['cond2.mixed'],
      learn: 'কখনও শর্ত অতীতের, কিন্তু ফল **এখনকার** — বা উল্টো। একে বলে **mixed conditional**। (১) অতীতের কারণ, বর্তমানের ফল: If I **had taken** the job, I **would be** rich now. (চাকরিটা নিইনি — এখন ধনী নই) (২) বর্তমানের অবস্থা, অতীতের ফল: If I **were** brave, I **would have fought** him. (আমি সাহসী নই — তাই সেদিন লড়িনি) সময়-শব্দ (now, yesterday) দেখেই ঠিক করো কোন অংশ কোন সময়ের।',
      why: 'উচ্চতর পরীক্ষা (WBCS Main, ব্যাংক PO) আর ভালো ইংরেজি লেখায় mixed conditional আসে। এটা বুঝলে conditional নিয়ে আর কোনো ধাঁধা থাকে না — প্রতিটা অংশের সময় আলাদা করে ভাবতে শেখায়।',
      concept: `**দুই ধরন**

| ধরন | শর্ত | ফল | উদাহরণ |
|---|---|---|---|
| অতীত → বর্তমান | had + V3 | would + V1 | If I **had taken** the job, I **would be** rich **now**. |
| বর্তমান → অতীত | V2 / were | would have + V3 | If I **were** brave, I **would have fought** him **yesterday**. |

**বাস্তব:**
- I did not take the job, so I am not rich now.
- I am not brave, so I did not fight him.`,
      explain: `**কীভাবে বানাবে:**
1. শর্তের অংশ — অতীতের ঘটনা? → had + V3। এখনকার অবস্থা? → V2 / were।
2. ফলের অংশ — এখনকার ফল? → would + V1। অতীতের ফল? → would have + V3।

**আরও উদাহরণ:**
| বাক্য | বাস্তব |
|---|---|
| If she **had caught** the train, she **would be** here now. | ট্রেন ধরেনি, এখন এখানে নেই। |
| If you **hadn't eaten** so much, you **wouldn't feel** sick now. | বেশি খেয়েছ, এখন অসুস্থ লাগছে। |
| If he **knew** English, he **would have got** the job. | ইংরেজি জানে না, চাকরি পায়নি। |
| If I **weren't** so busy, I **would have come** to the party. | ব্যস্ত, তাই আসিনি। |

**সময়-শব্দ সাহায্য করে:** now, today → বর্তমান; yesterday, last year → অতীত।

এই বাক্যগুলো আসলে দুটো আলাদা সময় জোড়ে, তাই লেখার আগে দুই অংশের জন্য আলাদা করে প্রশ্ন করো — কখনকার কথা? প্রথম অংশ second বা third conditional-এর শর্ত থেকে নাও, দ্বিতীয় অংশ অন্যটার ফল থেকে। এভাবে ভাবলে নতুন কোনো নিয়ম মুখস্থ করতে হয় না।

**মনে রাখার উপায়:** "প্রতিটা অংশের সময় আলাদা — অতীত শর্ত had + V3, এখনকার ফল would + V1।"

**পরীক্ষার ফাঁদ:** "If I had taken the job, I would have been rich now." → now থাকলে ফল বর্তমান: **…I would be rich now.**`,
      rules: [
        { formula: 'past condition → present result: If + had V3, would + V1 (now)', note: 'অতীতের কারণ, এখনকার ফল।' },
        { formula: 'present state → past result: If + V2 / were, would have + V3', note: 'এখনকার অবস্থা, অতীতের ফল।' },
      ],
      examples: [
        ex('চাকরিটা নিলে এখন ধনী হতাম।', 'If I had taken the job, I would be rich now.', 'অতীত → বর্তমান।'),
        ex('সে ট্রেন ধরলে এখন এখানে থাকত।', 'If she had caught the train, she would be here now.', 'অতীত → বর্তমান।'),
        ex('এত না খেলে এখন অসুস্থ লাগত না।', 'If you hadn\'t eaten so much, you wouldn\'t feel sick now.', 'অতীত → বর্তমান।'),
        ex('আমি সাহসী হলে সেদিন ওর সঙ্গে লড়তাম।', 'If I were brave, I would have fought him that day.', 'বর্তমান → অতীত।'),
        ex('সে ইংরেজি জানলে চাকরিটা পেত।', 'If he knew English, he would have got the job.', 'বর্তমান → অতীত।'),
        ex('এত ব্যস্ত না থাকলে পার্টিতে আসতাম।', 'If I weren\'t so busy, I would have come to the party.', 'বর্তমান → অতীত।'),
      ],
      translate: [
        { bn: 'চাকরিটা নিলে এখন ধনী হতাম।', en: 'If I had taken the job, I would be rich now.', literal: 'If I had taken the job, I would have been rich now.', note: 'now — ফল বর্তমান।' },
        { bn: 'সে ট্রেন ধরলে এখন এখানে থাকত।', en: 'If she had caught the train, she would be here now.', note: 'অতীত শর্ত, এখনকার ফল।' },
        { bn: 'আমি সাহসী হলে সেদিন ওর সঙ্গে লড়তাম।', en: 'If I were brave, I would have fought him that day.' },
        { bn: 'সে ইংরেজি জানলে চাকরিটা পেত।', en: 'If he knew English, he would have got the job.' },
      ],
      rightWrong: [
        { wrong: 'If I had taken the job, I would have been rich now.', right: 'If I had taken the job, I would be rich now.', why: 'now — বর্তমানের ফল।' },
        { wrong: 'If she caught the train, she would be here now.', right: 'If she had caught the train, she would be here now.', why: 'ট্রেন ধরা অতীতে — had + V3।' },
        { wrong: 'If he knows English, he would have got the job.', right: 'If he knew English, he would have got the job.', why: 'এখনকার অবাস্তব অবস্থা — V2।' },
      ],
      mistakes: [
        { title: 'now থাকলেও would have', body: '**…I would have been happy now** — now মানে বর্তমান: **I would be happy now।**' },
        { title: 'সময় না মিলিয়ে শুধু ছাঁচ বসানো', body: 'আগে প্রতিটা অংশের সময় ঠিক করো, তারপর রূপ বাছো।' },
      ],
      realLife: 'নিজের জীবন নিয়ে: **"If I had learnt English properly in school, I would be working in a bigger company now. If I were more confident, I would have spoken at the meeting."**',
      revision: [
        'mixed — দুই অংশের সময় আলাদা।',
        'অতীত শর্ত + বর্তমান ফল: had + V3, would + V1।',
        'বর্তমান অবস্থা + অতীত ফল: V2 / were, would have + V3।',
        'now / yesterday দেখে অংশের সময় চেনো।',
      ],
      items: [
        q('mcq', 1, 'cond2.mixed', { prompt: { bn: '"চাকরিটা নিলে এখন ধনী হতাম।" — কোনটি?' }, options: ['If I had taken the job, I would be rich now.', 'If I took the job, I would be rich now.', 'If I had taken the job, I would have been rich now.'], answer: 0, whyWrong: [null, 'চাকরি নেওয়া অতীতে — had + V3।', 'now — ফল বর্তমান।'] }, 'অতীত শর্ত, বর্তমান ফল।'),
        q('mcq', 1, 'cond2.mixed', { prompt: { en: 'If she had caught the train, she ___ here now.', bn: 'ঠিক রূপ বাছো।' }, options: ['would be', 'would have been', 'will be'], answer: 0, whyWrong: [null, 'now — বর্তমান।', 'will নয়।'] }, 'now — would be — এই নিয়ম।'),
        q('mcq', 2, 'cond2.mixed', { prompt: { en: 'If he knew English, he ___ the job last year.', bn: 'ঠিক রূপ বাছো।' }, options: ['would get', 'would have got', 'will get'], answer: 1, whyWrong: ['last year — অতীতের ফল।', null, 'will নয়।'] }, 'অতীতের ফল — would have।'),
        q('mcq', 2, 'cond2.mixed', { prompt: { en: 'If I were brave, I would have fought him.', bn: 'বাস্তবে কী?' }, options: ['আমি সাহসী, লড়েছিলাম।', 'আমি সাহসী নই, লড়িনি।', 'আমি সাহসী হব, লড়ব।'], answer: 1, whyWrong: ['উল্টো।', null, 'ভবিষ্যৎ নয়।'] }, 'এখন সাহসী নই, তখন লড়িনি।'),
        q('mcq', 3, 'cond2.mixed', { prompt: { bn: '"এত না খেলে এখন অসুস্থ লাগত না।" — কোনটি?' }, options: ['If you didn\'t eat so much, you wouldn\'t have felt sick now.', 'If you hadn\'t eaten so much, you wouldn\'t feel sick now.', 'If you hadn\'t eaten so much, you won\'t feel sick now.'], answer: 1, whyWrong: ['সময় উল্টো মেলানো।', null, 'won\'t নয়।'] }, 'অতীত শর্ত, বর্তমান ফল।'),
        q('mcq', 3, 'cond2.mixed', { prompt: { bn: 'কোন বাক্যটি mixed conditional?' }, options: ['If it rains, we will stay home.', 'If I had saved money, I would own a car now.', 'If I had money, I would buy a car.'], answer: 1, whyWrong: ['first conditional — মনে রাখো।', null, 'second conditional — মনে রাখো।'] }, 'had + V3 আর would + V1 now।'),
        q('fill', 1, 'cond2.mixed', { prompt: { en: 'If I had taken the job, I would ___ rich now.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['be'] }, 'now — would be — এই নিয়ম।'),
        q('fill', 2, 'cond2.mixed', { prompt: { en: 'If I ___ so busy, I would have come to the party.', bn: '"এত ব্যস্ত না থাকলে"' }, accept: ['weren\'t', 'wasn\'t'] }, 'এখনকার অবস্থা — weren\'t।'),
        q('error', 2, 'cond2.mixed', { prompt: TAP, segments: ['If he had saved money,', 'he would have owned', 'a house now.'], wrong: 1, fix: 'he would own' }, 'now — বর্তমানের ফল।'),
        q('error', 3, 'cond2.mixed', { prompt: TAP, segments: ['If she caught', 'the early bus,', 'she would be here by now.'], wrong: 0, fix: 'If she had caught' }, 'বাস ধরা অতীতে।'),
        q('correct', 2, 'cond2.mixed', { prompt: { en: 'If I had taken the job, I would have been rich now.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['If I had taken the job, I would be rich now.'] }, 'now — would be — এই নিয়ম।'),
        q('translate', 2, 'cond2.mixed', { prompt: { bn: 'সে ট্রেন ধরলে এখন এখানে থাকত।' }, accept: ['If she had caught the train, she would be here now.', 'If he had caught the train, he would be here now.', 'She would be here now if she had caught the train.', 'He would be here now if he had caught the train.'] }, 'অতীত শর্ত, বর্তমান ফল।'),
        q('translate', 3, 'cond2.mixed', { prompt: { bn: 'সে ইংরেজি জানলে চাকরিটা পেত।' }, accept: ['If he knew English, he would have got the job.', 'If she knew English, she would have got the job.', 'If he knew English, he would have gotten the job.', 'If she knew English, she would have gotten the job.', 'If he had known English, he would have got the job.', 'If she had known English, she would have got the job.'] }, 'বর্তমান অবস্থা, অতীতের ফল।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Provided, in case, otherwise and "Had I known"', bn: 'provided, in case, otherwise আর Had I known' },
      minutes: 12,
      concepts: ['cond2.linkers'],
      learn: 'if ছাড়াও শর্ত বোঝানোর শব্দ আছে। **provided / providing (that), as long as** — "শুধু যদি" (শর্তটা পূরণ হলেই): You can go **provided** you finish your homework. **in case** — "যদি দরকার পড়ে, তাই আগে থেকে": Take an umbrella **in case** it rains. **otherwise / or else** — "নইলে": Hurry, **otherwise** you will miss the bus. আর আনুষ্ঠানিক রূপে if বাদ দিয়ে **উল্টো ক্রম**: **Had I known**, I would have helped. (= If I had known) **Were I** you, … **Should** you need help, …',
      why: 'in case আর if-এর পার্থক্য উচ্চতর পরীক্ষায় অর্থ বোঝার প্রশ্ন হিসেবে আসে। inversion (Had I known) আনুষ্ঠানিক চিঠি আর sentence transformation-এ খুব কাজের। আর "provided that … will" জাতীয় ভুল error spotting-এ থাকে।',
      concept: `**শর্তের অন্য শব্দ**

| শব্দ | অর্থ | উদাহরণ |
|---|---|---|
| provided / providing (that) | শুধু যদি | You can go **provided** you finish your work. |
| as long as / so long as | যতক্ষণ … ততক্ষণ | I'll help **as long as** you try. |
| in case | যদি দরকার পড়ে বলে আগে থেকে | Take an umbrella **in case** it rains. |
| otherwise / or else | নইলে | Hurry, **otherwise** you'll be late. |
| suppose / supposing | ধরো যদি | **Suppose** you lost your job, what would you do? |

**if ছাড়া — উল্টো ক্রম (inversion)**

| if দিয়ে | inversion |
|---|---|
| If I had known, … | **Had I known**, … |
| If I were you, … | **Were I** you, … |
| If you should need help, … | **Should you** need help, … |`,
      explain: `**if বনাম in case — অর্থ আলাদা:**
| বাক্য | অর্থ |
|---|---|
| I'll take an umbrella **if** it rains. | বৃষ্টি হলে তখন ছাতা নেব। |
| I'll take an umbrella **in case** it rains. | বৃষ্টি হতে পারে, তাই এখনই ছাতা নিচ্ছি। |

**এদের পরেও will নয় (L3-18):**
- provided you **finish** (will finish ✗)
- in case it **rains** (will rain ✗)

**inversion-এ না-বাচক:** **Had I not** seen him, … (Hadn't I ✗)

**otherwise-এর আগে সাধারণত কমা বা সেমিকোলন:**
- Work hard; **otherwise**, you will fail.

**but for = যদি না থাকত:** **But for** your help, I would have failed. (= If you had not helped me)

**unless আর provided-এর পার্থক্য:** unless = if … not; provided = only if।
- I won't go **unless** you come. = I will go **only if** you come.

আনুষ্ঠানিক চিঠিতে inversion খুব মার্জিত শোনায় — "Should you require any further information, please contact us." এই বাক্যটা প্রায় প্রতিটা সরকারি বা ব্যবসায়িক চিঠিতে দেখা যায়। পরীক্ষায় if-বাক্যকে inversion-এ বদলাতে বলা হলে if মুছে had, were বা should কর্তার আগে আনো।

পরীক্ষায় দুটো বিকল্পের মধ্যে if আর in case থাকলে প্রশ্ন করো — কাজটা কি এখনই আগে থেকে করা হচ্ছে?

**মনে রাখার উপায়:** "in case — আগে থেকে সাবধান; provided — শুধু শর্ত মানলে; Had I — If I had।"

**পরীক্ষার ফাঁদ:** "Hadn't I seen him, I would have missed the bus." → **Had I not seen him, …**`,
      rules: [
        { formula: 'provided / as long as / in case + present (no will)', note: 'এদের পরেও will বসে না।' },
        { formula: 'If I had … = Had I … · If I were … = Were I … · If you should … = Should you …', note: 'if বাদ দিয়ে উল্টো ক্রম।' },
      ],
      examples: [
        ex('কাজ শেষ করলে তবেই যেতে পারো।', 'You can go provided you finish your work.', 'শুধু যদি — provided।'),
        ex('বৃষ্টি হতে পারে, তাই ছাতা নাও।', 'Take an umbrella in case it rains.', 'আগে থেকে — in case।'),
        ex('তাড়াতাড়ি করো, নইলে দেরি হবে।', 'Hurry, otherwise you will be late.', 'নইলে — otherwise।'),
        ex('জানলে সাহায্য করতাম।', 'Had I known, I would have helped.', 'inversion — মনে রাখো।'),
        ex('কোনো সাহায্য লাগলে আমাদের জানাবেন।', 'Should you need any help, please let us know.', 'আনুষ্ঠানিক।'),
        ex('তোমার সাহায্য না থাকলে আমি ফেল করতাম।', 'But for your help, I would have failed.', 'but for — মনে রাখো।'),
      ],
      translate: [
        { bn: 'বৃষ্টি হতে পারে, তাই ছাতা নাও।', en: 'Take an umbrella in case it rains.', literal: 'Take an umbrella if it will rain.', note: 'আগে থেকে সাবধান — in case।' },
        { bn: 'জানলে সাহায্য করতাম। (inversion)', en: 'Had I known, I would have helped.', note: 'If I had known → Had I known — মনে রাখো।' },
        { bn: 'কাজ শেষ করলে তবেই যেতে পারো।', en: 'You can go provided you finish your work.' },
        { bn: 'তোমার সাহায্য না থাকলে আমি ফেল করতাম।', en: 'But for your help, I would have failed.' },
      ],
      rightWrong: [
        { wrong: 'Take an umbrella in case it will rain.', right: 'Take an umbrella in case it rains.', why: 'in case-এর পরে will নয়।' },
        { wrong: 'Hadn\'t I seen him, I would have left.', right: 'Had I not seen him, I would have left.', why: 'inversion-এ had … not।' },
        { wrong: 'You can go provided you will finish your work.', right: 'You can go provided you finish your work.', why: 'provided-এর পরে will নয়।' },
      ],
      mistakes: [
        { title: 'in case আর if এক ভাবা', body: '**in case** মানে ঘটনার আগেই প্রস্তুতি; **if** মানে ঘটলে তবেই। "I\'ll carry a torch in case the power goes off" — এখনই টর্চ নিচ্ছি।' },
        { title: 'inversion-এ if রেখে দেওয়া', body: '**If had I known** ভুল — if বাদ: **Had I known।**' },
      ],
      realLife: 'আনুষ্ঠানিক চিঠির শেষে: **"Should you require any further information, please contact the office. You may submit the form late provided you attach a valid reason."**',
      revision: [
        'provided / as long as — শুধু যদি।',
        'in case — আগে থেকে প্রস্তুতি।',
        'otherwise — নইলে; but for — যদি না থাকত।',
        'Had I known = If I had known; Should you … = If you should … — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'cond2.linkers', { prompt: { en: 'Take an umbrella ___ it rains.', bn: '"বৃষ্টি হতে পারে, তাই আগে থেকে"' }, options: ['in case', 'unless', 'otherwise'], answer: 0, whyWrong: [null, 'unless = না হলে।', 'otherwise = নইলে।'] }, 'আগে থেকে — in case।'),
        q('mcq', 1, 'cond2.linkers', { prompt: { en: 'Hurry, ___ you will miss the bus.', bn: '"নইলে"' }, options: ['otherwise', 'provided', 'in case'], answer: 0, whyWrong: [null, 'provided = শুধু যদি।', 'অর্থ মেলে না।'] }, 'নইলে — otherwise।'),
        q('mcq', 2, 'cond2.linkers', { prompt: { en: 'If I had known, I would have helped.', bn: 'inversion কোনটি?' }, options: ['Had I known, I would have helped.', 'If had I known, I would have helped.', 'Had known I, I would have helped.'], answer: 0, whyWrong: [null, 'if থাকে না।', 'ক্রম ভুল।'] }, 'if বাদ, had আগে।'),
        q('mcq', 2, 'cond2.linkers', { prompt: { en: 'You can go provided you ___ your work.', bn: 'ঠিক রূপ বাছো।' }, options: ['will finish', 'finish', 'finished'], answer: 1, whyWrong: ['provided-এর পরে will নয়।', null, 'বর্তমান শর্ত।'] }, 'provided + present — এই নিয়ম।'),
        q('mcq', 3, 'cond2.linkers', { prompt: { en: 'But for your help, I would have failed.', bn: 'অর্থ কী?' }, options: ['তোমার সাহায্যে আমি ফেল করেছি।', 'তোমার সাহায্য না থাকলে আমি ফেল করতাম।', 'তোমার সাহায্য ছাড়াও পাস করেছি।'], answer: 1, whyWrong: ['উল্টো।', null, 'অর্থ বদলে গেছে।'] }, 'but for = যদি না থাকত।'),
        q('mcq', 3, 'cond2.linkers', { prompt: { en: 'If you should need any help, please call me.', bn: 'inversion কোনটি?' }, options: ['Should you need any help, please call me.', 'Should need you any help, please call me.', 'You should need any help, please call me.'], answer: 0, whyWrong: [null, 'ক্রম ভুল।', 'শর্ত হারিয়ে গেছে।'] }, 'should + কর্তা + V1।'),
        q('fill', 1, 'cond2.linkers', { prompt: { en: '___ I known, I would have come earlier.', bn: 'inversion — ঠিক শব্দ লেখো।' }, accept: ['Had'] }, 'Had I known — এই নিয়ম।'),
        q('fill', 2, 'cond2.linkers', { prompt: { en: 'I will lend you the book as ___ as you return it.', bn: '"যদি ফেরত দাও, তবেই"' }, accept: ['long'] }, 'as long as — এই নিয়ম।'),
        q('error', 2, 'cond2.linkers', { prompt: TAP, segments: ['Carry a torch', 'in case the power', 'will go off.'], wrong: 2, fix: 'goes off.' }, 'in case-এর পরে will নয়।'),
        q('error', 3, 'cond2.linkers', { prompt: TAP, segments: ['Hadn\'t she warned us,', 'we would have', 'lost our way.'], wrong: 0, fix: 'Had she not warned us,' }, 'inversion-এ had … not।'),
        q('correct', 2, 'cond2.linkers', { prompt: { en: 'If had I known, I would have helped you.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Had I known, I would have helped you.', 'If I had known, I would have helped you.'] }, 'if বাদ বা সাধারণ ক্রম।'),
        q('translate', 2, 'cond2.linkers', { prompt: { bn: 'বৃষ্টি হতে পারে, তাই ছাতা নাও।' }, accept: ['Take an umbrella in case it rains.', 'Take an umbrella with you in case it rains.', 'Carry an umbrella in case it rains.', 'Take your umbrella in case it rains.'] }, 'in case + present — এই নিয়ম।'),
        q('translate', 3, 'cond2.linkers', { prompt: { bn: 'জানলে সাহায্য করতাম। (Had দিয়ে লেখো)' }, accept: ['Had I known, I would have helped.', 'Had I known, I would have helped you.', 'Had I known it, I would have helped.', 'Had I known about it, I would have helped.'] }, 'Had I known — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Wish, if only, as if', bn: 'wish, if only, as if — ইচ্ছা আর ভান' },
      minutes: 12,
      concepts: ['cond2.wish'],
      learn: '**wish** আর **if only** দিয়ে অবাস্তব ইচ্ছা বা আফসোস বলা হয়, আর ক্রিয়া এক ধাপ পিছোয়। **এখনকার** ইচ্ছা: I wish I **knew** the answer. (জানি না) / I wish I **were** taller. **অতীতের** আফসোস: I wish I **had studied** harder. (পড়িনি) **ভবিষ্যৎ বা অন্যের আচরণ** নিয়ে বিরক্তি: I wish it **would stop** raining. **as if / as though** — "যেন": He talks **as if** he **were** a king. (আসলে রাজা নয়)',
      why: '"I wish I know", "I wish I would have", "as if he is the boss" — এগুলো উচ্চতর পরীক্ষার error spotting-এর পরিচিত ফাঁদ। রোজকার কথায় আফসোস আর ইচ্ছা বলতে এগুলো খুব লাগে, আর বাংলার "আহা, যদি…" (L4-03) থেকে অনুবাদেও আসে।',
      concept: `**wish / if only — কাল এক ধাপ পিছোয়**

| ইচ্ছার সময় | ছাঁচ | উদাহরণ |
|---|---|---|
| এখন | wish + V2 / were | I wish I **knew** the answer. |
| এখন (be) | wish + were | I wish I **were** taller. |
| অতীত | wish + had + V3 | I wish I **had studied** harder. |
| ভবিষ্যৎ / অন্যের আচরণ | wish + would + V1 | I wish it **would stop** raining. |
| সামর্থ্য | wish + could + V1 | I wish I **could** swim. |

**as if / as though — যেন**

| বাক্য | বাস্তব |
|---|---|
| He talks **as if** he **were** a king. | সে রাজা নয়। |
| She looked **as if** she **had seen** a ghost. | (অতীতের কল্পনা) |`,
      explain: `**if only = wish, কিন্তু আরও জোরালো:**
- **If only** I had more time! (= I wish I had more time.)
- **If only** I hadn't said that!

**would — নিজের সম্পর্কে নয়:** I wish I **would** … ✗ (নিজের ইচ্ছা নিজের হাতে) → I wish I **could** … / I wish I **were** …
- I wish **you would** listen to me. ✓ (অন্যের আচরণ)

**as if — বাস্তব না কল্পনা?**
| অর্থ | ছাঁচ |
|---|---|
| কল্পনা (সত্যি নয়) | He acts **as if** he **were** the boss. |
| সম্ভবত সত্যি | It looks **as if** it **is going to** rain. |

**it's (high) time + V2:** "সময় হয়ে গেছে" — It's time we **left**. / It's high time you **started** studying.

**would rather + কর্তা + V2:** I'd rather you **stayed** here. (চাই তুমি থাকো)

এই সব কাঠামোর মূল ভাবনা একটাই — যা বাস্তব নয়, তা বোঝাতে ইংরেজি ক্রিয়াকে এক ধাপ পিছিয়ে দেয়। বর্তমানের অবাস্তবতায় past, অতীতের অবাস্তবতায় past perfect। এই নিয়মটা conditional, wish, as if আর it's time — সবখানে একই।

রোজকার কথায় এই বাক্যগুলো খুব স্বাভাবিকভাবে আসে, তাই কয়েকটা মুখস্থ রাখো।

**মনে রাখার উপায়:** "অবাস্তব = এক ধাপ পিছোও; এখন → V2, অতীত → had + V3।"

**পরীক্ষার ফাঁদ:** "I wish I would have known." → **I wish I had known.**`,
      rules: [
        { formula: 'wish / if only + V2 (now) · had + V3 (past) · would (others / future)', note: 'অবাস্তব ইচ্ছায় কাল এক ধাপ পিছোয়।' },
        { formula: 'as if / as though + were / V2 / had V3 (unreal)', note: '"যেন" — বাস্তব নয় এমন তুলনা।' },
      ],
      examples: [
        ex('উত্তরটা জানলে ভালো হতো।', 'I wish I knew the answer.', 'এখন — V2।'),
        ex('আমি যদি আর একটু লম্বা হতাম!', 'I wish I were taller.', 'were — মনে রাখো।'),
        ex('ইস, আরও মন দিয়ে পড়লে হতো!', 'I wish I had studied harder.', 'অতীতের আফসোস।'),
        ex('বৃষ্টিটা থামলে বাঁচি।', 'I wish it would stop raining.', 'বিরক্তি — would।'),
        ex('সে এমনভাবে কথা বলে যেন রাজা।', 'He talks as if he were a king.', 'যেন — were।'),
        ex('এবার আমাদের বেরোনোর সময় হয়েছে।', 'It\'s time we left.', 'it\'s time + V2 — মনে রাখো।'),
      ],
      translate: [
        { bn: 'ইস, আরও মন দিয়ে পড়লে হতো!', en: 'I wish I had studied harder.', literal: 'I wish I would have studied harder.', note: 'অতীতের আফসোস — had + V3।' },
        { bn: 'সে এমনভাবে কথা বলে যেন রাজা।', en: 'He talks as if he were a king.', note: 'যেন — were।' },
        { bn: 'উত্তরটা জানলে ভালো হতো।', en: 'I wish I knew the answer.' },
        { bn: 'আমি যদি সাঁতার জানতাম!', en: 'I wish I could swim.' },
      ],
      rightWrong: [
        { wrong: 'I wish I know the answer.', right: 'I wish I knew the answer.', why: 'এখনকার অবাস্তব ইচ্ছায় V2।' },
        { wrong: 'I wish I would have known.', right: 'I wish I had known.', why: 'অতীতের আফসোসে had + V3।' },
        { wrong: 'He behaves as if he is the owner.', right: 'He behaves as if he were the owner.', why: 'কল্পনা — were।' },
      ],
      mistakes: [
        { title: 'নিজের সম্পর্কে wish … would', body: '**I wish I would be rich** ভুল — **I wish I were rich।** would অন্যের আচরণে: **I wish you would stop।**' },
        { title: 'it\'s time + V1 — ভুল ব্যবহার', body: '**It\'s time we go** — পরীক্ষায় **It\'s time we went।** (বা It\'s time to go)' },
      ],
      realLife: 'ডায়েরিতে: **"I wish I had listened to my teacher. If only I could go back to school! My brother behaves as if he knew everything, but I wish he would help me sometimes."**',
      revision: [
        'wish + V2 / were — এখনকার অবাস্তব ইচ্ছা।',
        'wish + had + V3 — অতীতের আফসোস।',
        'wish + would — অন্যের আচরণ বা ভবিষ্যৎ নিয়ে বিরক্তি।',
        'as if + were / V2; it\'s time + V2 — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'cond2.wish', { prompt: { en: 'I wish I ___ the answer.', bn: '"উত্তরটা জানলে ভালো হতো" (জানি না)' }, options: ['know', 'knew', 'will know'], answer: 1, whyWrong: ['অবাস্তব ইচ্ছায় present নয়।', null, 'will নয়।'] }, 'এখন — V2।'),
        q('mcq', 1, 'cond2.wish', { prompt: { en: 'He talks as if he ___ a king.', bn: '"যেন রাজা" (আসলে নয়)' }, options: ['is', 'were', 'be'], answer: 1, whyWrong: ['কল্পনায় were।', null, 'be চলে না।'] }, 'যেন — were।'),
        q('mcq', 2, 'cond2.wish', { prompt: { bn: '"ইস, আরও মন দিয়ে পড়লে হতো!" — কোনটি?' }, options: ['I wish I studied harder.', 'I wish I had studied harder.', 'I wish I would have studied harder.'], answer: 1, whyWrong: ['এটা এখনকার ইচ্ছা।', null, 'would have নয়।'] }, 'অতীত — had + V3।'),
        q('mcq', 2, 'cond2.wish', { prompt: { en: 'I wish it ___ raining.', bn: '"বৃষ্টিটা থামলে বাঁচি" — বিরক্তি।' }, options: ['would stop', 'stops', 'had stopped'], answer: 0, whyWrong: [null, 'wish-এর পরে present নয়।', 'অতীতের অর্থ হয়ে যায়।'] }, 'বিরক্তি — would।'),
        q('mcq', 3, 'cond2.wish', { prompt: { bn: 'কোন বাক্যটি ভুল?' }, options: ['I wish you would listen to me.', 'I wish I would be rich.', 'I wish I could swim.'], answer: 1, whyWrong: ['ঠিক — অন্যের আচরণ।', null, 'ঠিক।'] }, 'নিজের সম্পর্কে would নয় — were।'),
        q('mcq', 3, 'cond2.wish', { prompt: { en: 'It\'s high time you ___ studying.', bn: 'ঠিক রূপ বাছো।' }, options: ['start', 'started', 'will start'], answer: 1, whyWrong: ['it\'s time-এর পরে V2।', null, 'will নয়।'] }, 'it\'s time + V2 — এই নিয়ম।'),
        q('fill', 1, 'cond2.wish', { prompt: { en: 'I wish I ___ taller.', bn: 'ঠিক রূপ লেখো।' }, accept: ['were'] }, 'were — এই নিয়ম।'),
        q('fill', 2, 'cond2.wish', { prompt: { en: 'If only I ___ listened to my teacher!', bn: 'অতীতের আফসোস।' }, accept: ['had'] }, 'had + V3 — এই নিয়ম।'),
        q('error', 2, 'cond2.wish', { prompt: TAP, segments: ['I wish', 'I would have bought', 'that house last year.'], wrong: 1, fix: 'I had bought' }, 'অতীতের আফসোস — had + V3।'),
        q('error', 3, 'cond2.wish', { prompt: TAP, segments: ['My cousin spends money', 'as if he is', 'a millionaire.'], wrong: 1, fix: 'as if he were' }, 'কল্পনা — were।'),
        q('correct', 2, 'cond2.wish', { prompt: { en: 'I wish I know how to drive.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I wish I knew how to drive.', 'I wish I could drive.'] }, 'এখন — V2।'),
        q('translate', 2, 'cond2.wish', { prompt: { bn: 'আমি যদি সাঁতার জানতাম!' }, accept: ['I wish I could swim.', 'I wish I knew how to swim.', 'If only I could swim!', 'If only I knew how to swim!'] }, 'wish + could / knew — এই নিয়ম।'),
        q('translate', 3, 'cond2.wish', { prompt: { bn: 'সে এমনভাবে কথা বলে যেন রাজা।' }, accept: ['He talks as if he were a king.', 'She talks as if she were a queen.', 'He talks as though he were a king.', 'He speaks as if he were a king.', 'He speaks as though he were a king.'] }, 'as if + were — এই নিয়ম।'),
      ],
    }),
  ],
};
