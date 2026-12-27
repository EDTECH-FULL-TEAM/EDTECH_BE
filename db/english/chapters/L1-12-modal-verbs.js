'use strict';

/**
 * L1-12 Modal Verbs. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: modal + base verb rules; can / could / be able to; may / might; must / have to / mustn't; should / ought
 * to; will / would / shall (offers, requests, would like); need / dare / used to. Modal perfect (must have gone)
 * → L4; conditionals → L4; question tags → L4. have to basics → L1-11 p3.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-12-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-12',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Modal ক্রিয়া — can, may, must, should, will, would — কাজটা পারা, অনুমতি, বাধ্যতা, পরামর্শ বা সম্ভাবনার ভাব যোগ করে। এই অধ্যায়ে প্রতিটার মানে, modal-এর পরে কেন মূল রূপ, mustn\'t আর don\'t have to-র তফাত, আর need, dare, used to-র বিশেষ নিয়ম।',
    en: 'Modal rules, can / could, may / might, must / have to, should / ought to, will / would / shall, need / dare / used to.',
  },
  prerequisites: ['L1-11'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'What modals are; can, could, be able to', bn: 'Modal কী; can, could, be able to' },
      minutes: 14,
      concepts: ['modal.can_could'],
      learn: 'Modal হল বিশেষ সাহায্যকারী ক্রিয়া — **can, could, may, might, must, shall, should, will, would, ought to** — যারা মূল ক্রিয়ার সঙ্গে **ভাব** যোগ করে (পারা, অনুমতি, বাধ্যতা…)। তিনটে কঠিন নিয়ম: modal-এর পরে **মূল রূপ** (can **go**), modal-এ **s নেই** (he can, ✗ he cans), আর modal-এর পরে **to নেই** (ought to ছাড়া)। প্রথম জোড়া: **can / could** আর **be able to**।',
      why: '"He **can swims**", "She **cans** speak", "I **can to** help" — এগুলো পরীক্ষায় আর লেখায় প্রায়ই দেখা যায়। ইন্টারভিউয়ে "**Could** you please repeat?" বা "I **can** work under pressure" — modal ঠিক না হলে অভদ্র বা ভুল শোনায়।',
      concept: `বাংলায় "পারি", "পারত", "পারবে" — ক্রিয়ার সঙ্গে জুড়ে যায়: "আমি সাঁতার কাট**তে পারি**"।

ইংরেজিতে আলাদা শব্দ: "I **can** swim." — can একাই "পারি" বোঝায়, আর পরে swim মূল রূপে।

"সে পারে" — বাংলায় কর্তা বদলালে ক্রিয়া একই। ইংরেজিতেও modal-এ ঠিক তাই: I can, she **can** (✗ cans)। এই একটা জায়গায় ইংরেজি বাংলার মতোই সহজ!`,
      explain: `**সব modal-এর নিয়ম:**

| নিয়ম | ✓ | ✗ |
|---|---|---|
| পরে মূল রূপ | She can **swim**. | She can swims / swimming. |
| s নেই | He **can** drive. | He cans drive. |
| পরে to নেই (ought to ছাড়া) | You must **go**. | You must to go. |
| প্রশ্নে modal আগে | **Can** you help me? | Do you can help me? |
| না-বাচকে modal + not | I **cannot** / **can't** come. | I don't can come. |
| দুটো modal একসঙ্গে নয় | I **will be able to** come. | I will can come. |

**can / could:**

| ব্যবহার | can (বর্তমান) | could (অতীত / ভদ্র) |
|---|---|---|
| ক্ষমতা | I **can** speak Hindi. | I **could** swim at five. (অতীত ক্ষমতা) |
| অনুমতি | **Can** I go now? | **Could** I use your phone? (বেশি ভদ্র) |
| অনুরোধ | **Can** you help me? | **Could** you help me, please? (বেশি ভদ্র) |
| সম্ভাবনা | It **can** be very hot in May. | It **could** rain later. |

**be able to — যেখানে can বসে না:**
- ভবিষ্যৎ: I **will be able to** finish it. (✗ will can)
- perfect: I **have been able to** save some money.
- নির্দিষ্ট একটা অতীত কাজে সফল হলে: After trying for hours, he **was able to** open the door. (could এখানে কম চলে)

**cannot এক শব্দে** লেখা হয়; সংক্ষেপে can't।

**কৌশল:** modal দেখলেই পরের ক্রিয়া থেকে s, -ing, -ed, to সব সরিয়ে দাও। ভদ্রতা বাড়াতে can-এর জায়গায় could বসাও।

**অনুবাদের সময়:** "আমি সাঁতার কাটতে পারি" — I can swim; "ছোটবেলায় আমি গাছে চড়তে পারতাম" — I could climb trees as a child; "আপনি কি একটু জোরে বলতে পারেন?" — Could you speak a little louder?; "আমি কাল আসতে পারব" — I will be able to come tomorrow।`,
      rules: [
        { formula: 'modal + base verb (no s, no to, no -ing)', note: 'modal-এর পরে মূল রূপ; modal-এ s নেই, পরে to নেই।' },
        { formula: 'can = ability / permission now · could = past ability / polite request', note: 'can এখনকার ক্ষমতা ও অনুমতি; could অতীত ক্ষমতা আর ভদ্র অনুরোধ।' },
        { formula: 'will be able to (future) · not will can', note: 'ভবিষ্যতে can নয় — will be able to।' },
      ],
      examples: [
        ex('আমি হিন্দি বলতে পারি।', 'I can speak Hindi.', 'can + মূল রূপ।'),
        ex('সে গাড়ি চালাতে পারে।', 'She can drive a car.', 'can-এ s নেই।'),
        ex('ছোটবেলায় আমি গাছে চড়তে পারতাম।', 'I could climb trees as a child.', 'অতীত ক্ষমতা — could।'),
        ex('আপনার ফোনটা একটু ব্যবহার করতে পারি?', 'Could I use your phone, please?', 'ভদ্র অনুমতি — could।'),
        ex('আমি কাল কাজটা শেষ করতে পারব।', 'I will be able to finish the work tomorrow.', 'ভবিষ্যৎ — will be able to।'),
        ex('আমি আজ আসতে পারব না।', 'I cannot come today.', 'cannot এক শব্দে।'),
      ],
      translate: [
        { bn: 'আপনি কি একটু জোরে বলতে পারেন?', en: 'Could you speak a little louder?', note: 'ভদ্র অনুরোধ — could।' },
        { bn: 'আমার দাদু খুব ভালো রান্না করতে পারেন।', en: 'My grandfather can cook very well.', note: 'ক্ষমতা — can।' },
        { bn: 'আমি কি এখন যেতে পারি?', en: 'Can I go now?' },
        { bn: 'সে চাবিটা খুঁজে পেল না।', en: 'He could not find the key.' },
      ],
      rightWrong: [
        { wrong: 'He can swims very fast.', right: 'He can swim very fast.', why: 'modal-এর পরে মূল রূপ।' },
        { wrong: 'I will can finish it tomorrow.', right: 'I will be able to finish it tomorrow.', why: 'দুটো modal একসঙ্গে নয় — will be able to।' },
        { wrong: 'Do you can help me?', right: 'Can you help me?', why: 'modal নিজেই প্রশ্ন বানায় — do লাগে না।' },
      ],
      mistakes: [
        { title: 'modal-এর পরে s বা to', body: '**She can sings, He must to go, You should to study** — ভুল। modal-এর পরে সবসময় মূল রূপ, to ছাড়া: **can sing, must go, should study**।' },
        { title: 'will can — দুটো modal একসঙ্গে', body: '"আমি পারব" — **I will can** ভুল, কারণ দুটো modal একসঙ্গে বসে না। লেখো: **I will be able to**।' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"I can work in Bengali, Hindi and English."** অফিসে: **"Could you please send me the file?"** ফোনে: **"Sorry, I can\'t hear you clearly."**',
      revision: [
        'modal + মূল রূপ; s নেই; to নেই (ought to ছাড়া)।',
        'can — ক্ষমতা, অনুমতি; could — অতীত ক্ষমতা, ভদ্র অনুরোধ।',
        'ভবিষ্যতে will be able to — will can নয়।',
        'প্রশ্নে modal আগে; না-বাচকে cannot / can\'t।',
      ],
      items: [
        q('mcq', 1, 'modal.can_could', { prompt: { en: 'She can ___ three languages.', bn: 'ঠিক রূপটা বাছো।' }, options: ['speak', 'speaks', 'speaking'], answer: 0, whyWrong: [null, 'modal-এর পরে s নেই।', 'modal-এর পরে -ing নয়।'] }, 'can-এর পরে ক্রিয়ার মূল রূপ বসে, কোনো s বা ing লাগে না, তাই **speak**। যেমন: He can drive a car.'),
        q('mcq', 1, 'modal.can_could', { prompt: { en: '___ you help me with this bag?', bn: 'অনুরোধ — ঠিকটা বাছো।' }, options: ['Do', 'Can', 'Are'], answer: 1, whyWrong: ['help-এর আগে do চলত, কিন্তু অনুরোধে can / could।', null, 'Are-এর পরে help বসে না।'] }, 'কাউকে সাহায্য করতে অনুরোধ করলে **Can** you দিয়ে শুরু করা যায়, পরে মূল ক্রিয়া help। যেমন: Can you open the window?'),
        q('mcq', 2, 'modal.can_could', { prompt: { en: 'When I was ten, I ___ ride a bicycle.', bn: '"দশ বছর বয়সে আমি সাইকেল চালাতে পারতাম।"' }, options: ['can', 'could', 'will'], answer: 1, whyWrong: ['অতীত — could।', null, 'will ভবিষ্যৎ।'] }, '"When I was ten" বলে দিচ্ছে ক্ষমতাটা অতীতের, তাই can-এর অতীত রূপ **could**। যেমন: She could sing well as a child.'),
        q('mcq', 2, 'modal.can_could', { prompt: { bn: 'সবচেয়ে ভদ্র অনুরোধ কোনটি?' }, options: ['Give me the file.', 'Can you give me the file?', 'Could you please give me the file?'], answer: 2, whyWrong: ['এটা আদেশ।', 'ঠিক, কিন্তু could বেশি ভদ্র।', null] }, 'can-এর বদলে **Could** আর সঙ্গে **please** দিলে অনুরোধটা সবচেয়ে নরম ও ভদ্র শোনায়। যেমন: Could you please help me?'),
        q('mcq', 3, 'modal.can_could', { prompt: { bn: '"আমি কাল আসতে পারব।" — কোনটি ঠিক?' }, options: ['I will can come tomorrow.', 'I will be able to come tomorrow.', 'I can able to come tomorrow.'], answer: 1, whyWrong: ['দুটো modal একসঙ্গে নয়।', null, 'can আর able একসঙ্গে নয়।'] }, 'will আর can পাশাপাশি বসে না, তাই ভবিষ্যতের পারা বোঝাতে **will be able to**। যেমন: She will be able to join us.'),
        q('mcq', 3, 'modal.can_could', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He cans play the guitar.', 'He can plays the guitar.', 'He can play the guitar.'], answer: 2, whyWrong: ['modal-এ s নেই।', 'modal-এর পরে মূল রূপ।', null] }, 'can কখনো s নেয় না, আর তার পরের ক্রিয়াও মূল রূপে থাকে, তাই **can play**। যেমন: My mother can cook well.'),
        q('fill', 1, 'modal.can_could', { prompt: { en: 'I ___ swim. I never learnt.', bn: '"আমি সাঁতার কাটতে পারি না।"' }, accept: ['cannot'] }, '"I never learnt" মানে সাঁতার জানি না, তাই না-বাচক **cannot**, সাধারণত একসঙ্গে লেখা হয়। যেমন: I cannot drive.'),
        q('fill', 2, 'modal.can_could', { prompt: { en: 'After many tries, she was ___ to open the lock.', bn: '"অনেক চেষ্টার পরে সে তালাটা খুলতে পারল।"' }, accept: ['able'] }, 'অনেক চেষ্টার পরে একবারের সাফল্য বোঝাতে সাধারণত **was able to** বসে, শুধু could নয়। যেমন: He was able to catch the last train.'),
        q('error', 2, 'modal.can_could', { prompt: TAP, segments: ['My little brother', 'can reads', 'Bengali very well.'], wrong: 1, fix: 'can read' }, 'can-এর পরে ক্রিয়ায় s বসে না, He থাকলেও নয়, তাই **can read**। যেমন: She can write Hindi.'),
        q('error', 3, 'modal.can_could', { prompt: TAP, segments: ['Do you can', 'lend me', 'your notes?'], wrong: 0, fix: 'Can you' }, 'can থাকলে প্রশ্নে do লাগে না; **Can**-কেই কর্তার আগে আনতে হয়। যেমন: Can he swim?'),
        q('correct', 2, 'modal.can_could', { prompt: { en: 'I will can finish it tomorrow.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I will be able to finish it tomorrow.', 'I can finish it tomorrow.'] }, 'will-এর পরে can বসে না। tomorrow আছে, তাই লেখো **will be able to**, অথবা শুধু can। যেমন: We will be able to meet on Sunday.'),
        q('translate', 2, 'modal.can_could', { prompt: { bn: 'আপনি কি একটু জোরে বলতে পারেন?' }, accept: ['Could you speak a little louder?', 'Can you speak a little louder?', 'Could you please speak a little louder?', 'Could you speak a bit louder?', 'Can you speak a bit louder?', 'Can you please speak a little louder?', 'Could you please speak a bit louder?', 'Can you please speak a bit louder?'] }, 'কাউকে ভদ্রভাবে কিছু করতে বলতে **Could you** বা Can you, তারপর মূল ক্রিয়া speak। যেমন: Could you repeat that, please?'),
        q('translate', 3, 'modal.can_could', { prompt: { bn: 'ছোটবেলায় আমি গাছে চড়তে পারতাম।' }, accept: ['I could climb trees as a child.', 'I could climb trees in my childhood.', 'As a child, I could climb trees.', 'In my childhood, I could climb trees.', 'I could climb trees when I was a child.', 'I could climb trees in childhood.', 'In childhood, I could climb trees.', 'When I was a child, I could climb trees.'] }, '"ছোটবেলায় পারতাম" হল অতীতের ক্ষমতা, তাই **could** আর তার পরে মূল রূপ climb। যেমন: I could run fast at school.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'May and might', bn: 'May ও might: অনুমতি ও সম্ভাবনা' },
      minutes: 10,
      concepts: ['modal.may_might'],
      learn: '**may** দুই কাজ করে: **আনুষ্ঠানিক অনুমতি** (May I come in?) আর **সম্ভাবনা** (It may rain)। **might** — আরও কম নিশ্চিত সম্ভাবনা (It might rain — হতেও পারে)। শুভেচ্ছা জানাতেও may: **May** you live long!',
      why: 'ক্লাসে বা অফিসে ঢোকার আগে "**May** I come in, sir?" — সবচেয়ে প্রচলিত আনুষ্ঠানিক বাক্য। আবেদনপত্রে "**May** I request you to…"। পরীক্ষায় optative বাক্য (May God bless you) আর may / might-এর সম্ভাবনার মাত্রা — দুটোই আসে।',
      concept: `বাংলায় "আসতে **পারি**?" — অনুমতি; "বৃষ্টি হতে **পারে**" — সম্ভাবনা। দুটোতেই "পারা"।

ইংরেজিতে:
- অনুমতি (আনুষ্ঠানিক) → **May** I come in?
- সম্ভাবনা → It **may** rain. / It **might** rain.

সম্ভাবনার মাপ: **will** (নিশ্চিত) > **may** (সম্ভব) > **might** (হয়তো, কম সম্ভব)।`,
      explain: `**may — তিন কাজ:**

| কাজ | উদাহরণ |
|---|---|
| আনুষ্ঠানিক অনুমতি চাওয়া | **May** I come in, sir? **May** I borrow your pen? |
| অনুমতি দেওয়া | You **may** go now. Candidates **may** use calculators. |
| সম্ভাবনা (প্রায় ৫০%) | He **may** be at home. It **may** rain today. |
| শুভেচ্ছা / প্রার্থনা (বাক্যের শুরুতে) | **May** God bless you! **May** you succeed! |

**might — কম নিশ্চিত সম্ভাবনা:**
- It **might** rain. (হতেও পারে, তবে নিশ্চিত নই)
- She **might** come, but I doubt it.
- ভদ্র প্রস্তাবে: You **might** try the other shop.

**না-বাচক:**
- **may not** = হয়তো না / অনুমতি নেই: He **may not** come. You **may not** leave before 5.
- **mightn't** — কম চলে; may not-ই বেশি।

**can বনাম may (অনুমতি):**
- **Can** I go? — সাধারণ, বন্ধুদের মধ্যে।
- **May** I go? — আনুষ্ঠানিক, শিক্ষক বা অফিসারের কাছে।

**প্রশ্নে সম্ভাবনায় may কম:** ✗ May it rain? → ✓ **Is it likely to** rain? / **Do you think** it will rain?

**কৌশল:** অনুমতি চাইলে বড়দের কাছে may; "হয়তো" বোঝাতে may বা might; শুভেচ্ছায় বাক্যের শুরুতে May + কর্তা + মূল রূপ।

**অনুবাদের সময়:** "স্যার, ভেতরে আসতে পারি?" — May I come in, sir?; "সে হয়তো বাড়িতে আছে" — He may be at home; "ভগবান তোমার মঙ্গল করুন" — May God bless you।

**কোথায় কাজে লাগে:** আনুষ্ঠানিক চিঠির শুরুতে বা শেষে, শিক্ষক বা অফিসারের সঙ্গে কথায়, আর বিয়ে-জন্মদিনের শুভেচ্ছাবার্তায় may সবচেয়ে উপযুক্ত। বন্ধুদের সঙ্গে can-ই স্বাভাবিক — সেখানে may একটু বেশি আনুষ্ঠানিক শোনায়। পরীক্ষায় optative sentence (শুভেচ্ছাসূচক বাক্য) চিনতে বললে May দিয়ে শুরু হওয়া বাক্যটাই খোঁজো।`,
      rules: [
        { formula: 'May I …? = formal permission', note: 'বড়দের কাছে আনুষ্ঠানিক অনুমতি — May I …?' },
        { formula: 'may / might + base verb = possibility (might = less sure)', note: 'may সম্ভাবনা, might আরও কম নিশ্চিত।' },
        { formula: 'May + subject + base verb! = wish', note: 'শুভেচ্ছায় May দিয়ে বাক্য শুরু।' },
      ],
      examples: [
        ex('স্যার, ভেতরে আসতে পারি?', 'May I come in, sir?', 'আনুষ্ঠানিক অনুমতি।'),
        ex('তোমরা এখন যেতে পারো।', 'You may go now.', 'অনুমতি দেওয়া।'),
        ex('আজ বৃষ্টি হতে পারে।', 'It may rain today.', 'সম্ভাবনা — may।'),
        ex('সে হয়তো আসবে, তবে সন্দেহ আছে।', 'She might come, but I doubt it.', 'কম নিশ্চিত — might।'),
        ex('ভগবান তোমার মঙ্গল করুন!', 'May God bless you!', 'শুভেচ্ছা — May।'),
        ex('পাঁচটার আগে তুমি যেতে পারবে না।', 'You may not leave before five.', 'অনুমতি নেই — may not।'),
      ],
      translate: [
        { bn: 'সে হয়তো বাড়িতে আছে।', en: 'He may be at home.', note: 'সম্ভাবনা — may be।' },
        { bn: 'তুমি দীর্ঘজীবী হও!', en: 'May you live long!', note: 'শুভেচ্ছা — May।' },
        { bn: 'আমি কি আপনার কলমটা নিতে পারি?', en: 'May I borrow your pen?' },
        { bn: 'ট্রেনটা হয়তো দেরিতে আসবে।', en: 'The train might be late.' },
      ],
      rightWrong: [
        { wrong: 'May I comes in, sir?', right: 'May I come in, sir?', why: 'modal-এর পরে মূল রূপ।' },
        { wrong: 'God may bless you!', right: 'May God bless you!', why: 'শুভেচ্ছায় May বাক্যের শুরুতে।' },
        { wrong: 'He mays be at home.', right: 'He may be at home.', why: 'modal-এ s নেই।' },
      ],
      mistakes: [
        { title: 'শুভেচ্ছায় may মাঝখানে', body: '**God may bless you, You may live long** — এগুলো সম্ভাবনা বোঝায় ("হয়তো")। শুভেচ্ছায় May শুরুতে: **May God bless you! May you live long!**' },
        { title: 'সম্ভাবনার প্রশ্নে may', body: '"বৃষ্টি হবে কি?" — **May it rain?** অস্বাভাবিক। লেখো: **Is it going to rain?** বা **Do you think it will rain?**' },
      ],
      realLife: 'ক্লাসে: **"May I come in, sir?"** আবেদনে: **"May I request you to grant me leave for two days?"** শুভেচ্ছায়: **"May all your dreams come true!"**',
      revision: [
        'May I …? — আনুষ্ঠানিক অনুমতি।',
        'may — সম্ভাবনা; might — আরও কম নিশ্চিত।',
        'শুভেচ্ছা: May + কর্তা + মূল রূপ!',
        'may not — হয়তো না, বা অনুমতি নেই।',
      ],
      items: [
        q('mcq', 1, 'modal.may_might', { prompt: { en: '___ I come in, madam?', bn: 'আনুষ্ঠানিক অনুমতি।' }, options: ['May', 'Must', 'Will'], answer: 0, whyWrong: [null, 'must বাধ্যতা বোঝায়।', 'will-এ অনুমতি চাওয়া হয় না।'] }, 'madam-কে সম্মান দিয়ে অনুমতি চাওয়া হচ্ছে, তাই **May** I সবচেয়ে মানানসই। যেমন: May I sit here, sir?'),
        q('mcq', 1, 'modal.may_might', { prompt: { en: 'Take an umbrella. It ___ rain.', bn: '"ছাতা নাও, বৃষ্টি হতে পারে।"' }, options: ['may', 'must', 'can\'t'], answer: 0, whyWrong: [null, 'must নিশ্চিত বোঝায়।', 'can\'t মানে হতেই পারে না।'] }, 'ছাতা নিতে বলার কারণ বৃষ্টির সম্ভাবনা আছে, নিশ্চিত নয়, তাই **may**। যেমন: Leave early. There may be a traffic jam.'),
        q('mcq', 2, 'modal.may_might', { prompt: { en: '___ God bless you!', bn: 'শুভেচ্ছা।' }, options: ['May', 'Might', 'Can'], answer: 0, whyWrong: [null, 'শুভেচ্ছায় May।', 'শুভেচ্ছায় May।'] }, 'শুভেচ্ছা বা আশীর্বাদ জানাতে বাক্যের শুরুতে **May** বসে, তারপর কর্তা আর মূল ক্রিয়া। যেমন: May you be happy!'),
        q('mcq', 2, 'modal.may_might', { prompt: { bn: 'কোনটি সবচেয়ে কম নিশ্চিত?' }, options: ['He will come.', 'He may come.', 'He might come.'], answer: 2, whyWrong: ['will — প্রায় নিশ্চিত।', 'may — সম্ভব।', null] }, 'will প্রায় নিশ্চিত, may হতে পারে, আর **might** সাধারণত তার চেয়েও কম সম্ভাবনা বোঝায়। যেমন: It might snow, but I doubt it.'),
        q('mcq', 3, 'modal.may_might', { prompt: { bn: '"তুমি দীর্ঘজীবী হও!" — কোনটি ঠিক?' }, options: ['You may live long!', 'May you live long!', 'May you lives long!'], answer: 1, whyWrong: ['এটা সম্ভাবনা বোঝায়, শুভেচ্ছা নয়।', null, 'modal-এর পরে মূল রূপ।'] }, 'আশীর্বাদে **May** আগে, তারপর কর্তা you, তারপর মূল রূপ live, কোনো s নয়। যেমন: May your dreams come true!'),
        q('mcq', 3, 'modal.may_might', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She mays be in the library.', 'She may be in the library.', 'She may is in the library.'], answer: 1, whyWrong: ['modal-এ s নেই।', null, 'modal-এর পরে be।'] }, 'may-তে s লাগে না, আর তার পরে is নয়, মূল রূপ **be** বসে। যেমন: He may be busy now.'),
        q('fill', 1, 'modal.may_might', { prompt: { en: 'You ___ go now. The class is over.', bn: '"তোমরা এখন যেতে পারো।" — অনুমতি দেওয়া।' }, accept: ['may', 'can'] }, 'ক্লাস শেষ, তাই যাওয়ার অনুমতি দেওয়া হচ্ছে: **may** বা can, তারপর মূল ক্রিয়া go। যেমন: You may sit down now.'),
        q('fill', 2, 'modal.may_might', { prompt: { en: 'He ___ be at home. I\'m not sure.', bn: '"সে হয়তো বাড়িতে আছে।"' }, accept: ['may', 'might', 'could'] }, '"I\'m not sure" মানে কথাটা নিশ্চিত নয়, তাই সম্ভাবনার **may**, might বা could। যেমন: She might know the answer.'),
        q('error', 2, 'modal.may_might', { prompt: TAP, segments: ['May I', 'uses your phone', 'for a minute?'], wrong: 1, fix: 'use your phone' }, 'Can I-এর পরে ক্রিয়া মূল রূপে থাকে, s বসে না, তাই **use your phone**। যেমন: Can I borrow your pen?'),
        q('error', 3, 'modal.may_might', { prompt: TAP, segments: ['God may', 'give you', 'success in life!'], wrong: 0, fix: 'May God' }, 'শুভেচ্ছার বাক্যে **May** আগে আসে, তারপর God: May God। যেমন: May this year bring you joy!'),
        q('order', 2, 'modal.may_might', { prompt: { bn: 'সাজাও: "স্যার, ভেতরে আসতে পারি?"' }, answer: ['May', 'I', 'come', 'in,', 'sir?'] }, 'অনুমতি চাইতে আগে **May**, তারপর কর্তা I, তারপর মূল ক্রিয়া come। যেমন: May I leave now, madam?'),
        q('translate', 2, 'modal.may_might', { prompt: { bn: 'সে হয়তো বাড়িতে আছে।' }, accept: ['He may be at home.', 'She may be at home.', 'He might be at home.', 'She might be at home.', 'Perhaps he is at home.', 'Maybe he is at home.', 'Perhaps she is at home.', 'Maybe she is at home.', 'He is perhaps at home.'] }, '"হয়তো" মানে নিশ্চিত নয়, তাই **may** বা might, আর "আছে" বোঝাতে তার পরে be। যেমন: They may be in the office.'),
        q('translate', 3, 'modal.may_might', { prompt: { bn: 'তুমি দীর্ঘজীবী হও!' }, accept: ['May you live long!', 'May you have a long life!', 'May you live a long life!', 'Live long!'] }, 'আশীর্বাদ জানাতে **May you** দিয়ে শুরু করে মূল ক্রিয়া বসে; ছোট করে Live long! বলাও চলে। যেমন: May you succeed!'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Must and have to', bn: 'Must ও have to: বাধ্যবাধকতা ও নিশ্চিত অনুমান' },
      minutes: 12,
      concepts: ['modal.must_have_to'],
      learn: '**must** দুই কাজ করে: **বাধ্যবাধকতা** — "করতেই হবে" (You **must** wear a helmet) আর **নিশ্চিত অনুমান** — "নিশ্চয়ই" (He **must** be tired)। **have to** বাধ্যতা বোঝায়, বিশেষ করে বাইরের নিয়মে। আর না-বাচকে মানে পুরো আলাদা: **mustn\'t** = নিষেধ, **don\'t have to** = দরকার নেই।',
      why: '"You **mustn\'t** smoke" আর "You **don\'t have to** pay" — গুলিয়ে ফেললে মানে উল্টে যায়। নোটিস আর নিয়মে must সবচেয়ে বেশি আসে: "Candidates **must** carry their admit cards"। আর "He **must** be at home" — অনুমানের must পরীক্ষায় আর কথায় দুই জায়গাতেই লাগে।',
      concept: `বাংলায় "যেতেই **হবে**" — বাধ্যতা; "নিশ্চয়ই ক্লান্ত" — অনুমান।
ইংরেজিতে দুটোতেই **must**:
- You **must** go. (যেতেই হবে)
- He **must** be tired. (নিশ্চয়ই ক্লান্ত — সারাদিন কাজ করেছে)

না-বাচকে সাবধান:
- "খাওয়া **চলবে না**" → You **mustn't** eat.
- "খাওয়ার **দরকার নেই**" → You **don't have to** eat.`,
      explain: `**must বনাম have to:**

| | must | have to |
|---|---|---|
| বাধ্যতা কোথা থেকে | বক্তার নিজের মত / লিখিত নিয়ম | বাইরের নিয়ম, পরিস্থিতি |
| উদাহরণ | I **must** study harder. (আমি নিজেই মনে করি) | I **have to** wear a uniform. (স্কুলের নিয়ম) |
| অতীত | — (must-এর অতীত নেই) | I **had to** go. |
| ভবিষ্যৎ | — | I **will have to** go. |

**must-এর অতীত বা ভবিষ্যৎ নেই** — তখন had to / will have to।

**না-বাচক — সম্পূর্ণ আলাদা মানে:**

| রূপ | মানে | উদাহরণ |
|---|---|---|
| **mustn't** | নিষেধ, করা যাবে না | You **mustn't** use mobiles in the exam hall. |
| **don't have to** | দরকার নেই (ইচ্ছে হলে করো) | You **don't have to** come early tomorrow. |

**অনুমানের must — প্রায় নিশ্চিত (৯০%):**
- He has worked all day. He **must be** tired.
- The lights are on. Someone **must be** at home.
- বিপরীত: **can't** be (নিশ্চয়ই না): That **can't be** true! (✗ mustn't be true)

**নোটিস আর নিয়মে must:** All passengers **must** wear seat belts. Candidates **must** reach by 9 a.m.

**কৌশল:** "চলবে না / নিষেধ" — mustn't; "দরকার নেই" — don't have to / needn't। অনুমান "নিশ্চয়ই হ্যাঁ" — must be; "নিশ্চয়ই না" — can't be।

**অনুবাদের সময়:** "হেলমেট পরতেই হবে" — You must wear a helmet; "কাল আমাকে অফিস যেতে হয়েছিল" — I had to go to office yesterday; "সে নিশ্চয়ই ক্লান্ত" — He must be tired; "এটা সত্যি হতে পারে না" — It can't be true।`,
      rules: [
        { formula: 'must / have to + base verb = obligation · had to (past)', note: 'must আর have to বাধ্যতা; অতীতে had to।' },
        { formula: 'mustn\'t = not allowed · don\'t have to = not necessary', note: 'mustn\'t নিষেধ; don\'t have to দরকার নেই।' },
        { formula: 'must be = surely yes · can\'t be = surely not', note: 'অনুমানে must be নিশ্চয়ই হ্যাঁ; can\'t be নিশ্চয়ই না।' },
      ],
      examples: [
        ex('হেলমেট পরতেই হবে।', 'You must wear a helmet.', 'বাধ্যতা — must।'),
        ex('আমাকে ইউনিফর্ম পরতে হয়।', 'I have to wear a uniform.', 'বাইরের নিয়ম — have to।'),
        ex('কাল আমাকে অফিস যেতে হয়েছিল।', 'I had to go to office yesterday.', 'অতীত — had to।'),
        ex('পরীক্ষার হলে মোবাইল চলবে না।', 'You mustn\'t use mobiles in the exam hall.', 'নিষেধ — mustn\'t।'),
        ex('সে সারাদিন কাজ করেছে, নিশ্চয়ই ক্লান্ত।', 'He has worked all day. He must be tired.', 'অনুমান — must be।'),
        ex('এটা সত্যি হতে পারে না!', 'That can\'t be true!', 'নিশ্চয়ই না — can\'t be।'),
      ],
      translate: [
        { bn: 'সব প্রার্থীকে অ্যাডমিট কার্ড আনতে হবে।', en: 'All candidates must bring their admit cards.', note: 'নিয়ম — must।' },
        { bn: 'কাল তোমাকে তাড়াতাড়ি আসতে হবে না।', en: 'You don\'t have to come early tomorrow.', note: 'দরকার নেই — don\'t have to।' },
        { bn: 'আলো জ্বলছে, নিশ্চয়ই কেউ বাড়িতে আছে।', en: 'The lights are on. Someone must be at home.' },
        { bn: 'আমাকে পরের সপ্তাহে দিল্লি যেতে হবে।', en: 'I will have to go to Delhi next week.' },
      ],
      rightWrong: [
        { wrong: 'I must went to the bank yesterday.', right: 'I had to go to the bank yesterday.', why: 'must-এর অতীত নেই — had to।' },
        { wrong: 'You must to show your ID.', right: 'You must show your ID.', why: 'must-এর পরে to নেই।' },
        { wrong: 'It\'s Sunday. You mustn\'t go to school.', right: 'It\'s Sunday. You don\'t have to go to school.', why: 'রবিবারে স্কুলে যাওয়া নিষেধ নয় — দরকার নেই।' },
      ],
      mistakes: [
        { title: 'mustn\'t আর don\'t have to গুলিয়ে ফেলা', body: '**mustn\'t** = নিষেধ (করলে নিয়ম ভাঙবে)। **don\'t have to** = দরকার নেই (করলে ক্ষতি নেই)। "Sunday-তে অফিস যেতে হবে না" — **don\'t have to**, mustn\'t নয়।' },
        { title: 'must-এর অতীত', body: '**must went, musted** — হয় না। অতীতের বাধ্যতা **had to**: I **had to** wait for two hours।' },
      ],
      realLife: 'নোটিসে: **"Visitors must not enter without permission."** অফিসে: **"I have to submit the report by Friday."** অনুমানে: **"You must be Riya\'s brother — you look just like her!"**',
      revision: [
        'must / have to — বাধ্যতা; অতীতে had to, ভবিষ্যতে will have to।',
        'mustn\'t — নিষেধ; don\'t have to — দরকার নেই।',
        'must be — নিশ্চয়ই হ্যাঁ; can\'t be — নিশ্চয়ই না।',
        'must-এর পরে to নেই।',
      ],
      items: [
        q('mcq', 1, 'modal.must_have_to', { prompt: { en: 'You ___ wear a seat belt while driving.', bn: 'নিয়ম — "পরতেই হবে"।' }, options: ['must', 'may', 'might'], answer: 0, whyWrong: [null, 'may অনুমতি বা সম্ভাবনা।', 'might কম নিশ্চিত সম্ভাবনা।'] }, 'গাড়ি চালানোর সময় সিট বেল্ট বাধ্যতামূলক, "পরতেই হবে" বোঝাতে **must**। যেমন: You must stop at a red light.'),
        q('mcq', 1, 'modal.must_have_to', { prompt: { en: 'Yesterday I ___ wait for two hours at the bank.', bn: '"কাল ব্যাংকে দু-ঘণ্টা অপেক্ষা করতে হয়েছিল।"' }, options: ['must', 'had to', 'have to'], answer: 1, whyWrong: ['must-এর অতীত নেই।', null, 'অতীত — had to।'] }, 'Yesterday মানে অতীত, আর must-এর অতীত রূপ নেই, তাই **had to**। যেমন: Last night he had to walk home.'),
        q('mcq', 2, 'modal.must_have_to', { prompt: { en: 'You ___ smoke inside the hospital.', bn: '"হাসপাতালের ভেতরে ধূমপান নিষেধ।"' }, options: ['mustn\'t', 'don\'t have to', 'needn\'t'], answer: 0, whyWrong: [null, 'don\'t have to মানে দরকার নেই।', 'needn\'t মানে দরকার নেই।'] }, 'হাসপাতালে ধূমপান নিষেধ, তাই **mustn\'t**। don\'t have to মানে শুধু দরকার নেই, নিষেধ নয়। যেমন: You mustn\'t park here.'),
        q('mcq', 2, 'modal.must_have_to', { prompt: { en: 'Tomorrow is a holiday. You ___ come to office.', bn: '"কাল ছুটি, অফিস আসার দরকার নেই।"' }, options: ['mustn\'t', 'don\'t have to', 'must'], answer: 1, whyWrong: ['mustn\'t মানে নিষেধ।', null, 'must মানে আসতেই হবে।'] }, 'ছুটির দিনে অফিস আসার দরকার নেই, তাই **don\'t have to**। mustn\'t বললে আসা নিষেধ বোঝাত। যেমন: You don\'t have to pay today.'),
        q('mcq', 3, 'modal.must_have_to', { prompt: { en: 'She has been travelling all night. She ___ be tired.', bn: 'নিশ্চিত অনুমান।' }, options: ['must', 'can\'t', 'mustn\'t'], answer: 0, whyWrong: [null, 'can\'t be মানে নিশ্চয়ই না।', 'mustn\'t নিষেধ — অনুমান নয়।'] }, 'সারা রাত যাত্রা করেছে, এই প্রমাণ থেকে জোরালো অনুমান: নিশ্চয়ই ক্লান্ত, তাই **must** be। যেমন: He must be hungry after that long walk.'),
        q('mcq', 3, 'modal.must_have_to', { prompt: { en: 'I saw him in the office a minute ago. He ___ be at home now.', bn: 'নিশ্চয়ই না।' }, options: ['must', 'can\'t', 'should'], answer: 1, whyWrong: ['এক মিনিট আগে অফিসে ছিল — বাড়িতে থাকা অসম্ভব।', null, 'should পরামর্শ।'] }, 'এক মিনিট আগেই তাকে অফিসে দেখেছি, তাই সে এখন বাড়িতে থাকতেই পারে না। জোরালো না-বাচক অনুমানে **can\'t** be। যেমন: It can\'t be midnight already.'),
        q('fill', 1, 'modal.must_have_to', { prompt: { en: 'All candidates ___ bring a photo ID.', bn: '"সব প্রার্থীকে ছবিসহ পরিচয়পত্র আনতে হবে।"' }, accept: ['must', 'should', 'have to', 'need to'] }, 'পরিচয়পত্র আনা সবার জন্য বাধ্যতামূলক নিয়ম, তাই **must** বা have to, তারপর মূল ক্রিয়া bring। যেমন: Students must wear a uniform.'),
        q('fill', 2, 'modal.must_have_to', { prompt: { en: 'I will ___ to work late tomorrow.', bn: '"কাল আমাকে দেরি পর্যন্ত কাজ করতে হবে।"' }, accept: ['have'] }, 'will-এর পরে must বসে না, তাই ভবিষ্যতের বাধ্যতা বোঝাতে **will have to**। যেমন: She will have to take a bus.'),
        q('error', 2, 'modal.must_have_to', { prompt: TAP, segments: ['Every passenger', 'must to carry', 'a valid ticket.'], wrong: 1, fix: 'must carry' }, 'must-এর পরে সরাসরি মূল ক্রিয়া বসে, to লাগে না: **must carry**। যেমন: We must follow the rules.'),
        q('error', 3, 'modal.must_have_to', { prompt: TAP, segments: ['Last week', 'I must go', 'to Siliguri for work.'], wrong: 1, fix: 'I had to go' }, '"last week" অতীত, আর must দিয়ে অতীত হয় না, তাই **I had to go**। যেমন: I had to see a doctor last Monday.'),
        q('correct', 2, 'modal.must_have_to', { prompt: { en: 'It\'s Sunday. You mustn\'t go to school.', bn: '"রবিবার — স্কুলে যাওয়ার দরকার নেই" বোঝাতে ঠিক করে লেখো।' }, accept: ['It\'s Sunday. You don\'t have to go to school.', 'It\'s Sunday. You needn\'t go to school.', 'It\'s Sunday. You don\'t need to go to school.'] }, 'রবিবার যাওয়া নিষেধ নয়, দরকার নেই। তাই mustn\'t নয়, **don\'t have to** বা needn\'t। যেমন: You needn\'t wake up early tomorrow.'),
        q('translate', 2, 'modal.must_have_to', { prompt: { bn: 'সব প্রার্থীকে অ্যাডমিট কার্ড আনতে হবে।' }, accept: ['All candidates must bring their admit cards.', 'All candidates must bring their admit card.', 'All candidates have to bring their admit cards.', 'All candidates must carry their admit cards.'] }, '"আনতে হবে" বাধ্যতামূলক নিয়ম, তাই **must** বা have to, তারপর মূল ক্রিয়া bring। যেমন: All visitors must sign the register.'),
        q('translate', 3, 'modal.must_have_to', { prompt: { bn: 'এটা সত্যি হতে পারে না!' }, accept: ['That can\'t be true!', 'It can\'t be true!', 'This can\'t be true!'] }, '"হতে পারে না" মানে জোর দিয়ে অবিশ্বাস, তাই **can\'t** be; mustn\'t হল নিষেধ। যেমন: He can\'t be serious!'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Should and ought to', bn: 'Should ও ought to: পরামর্শ ও কর্তব্য' },
      minutes: 10,
      concepts: ['modal.should_ought'],
      learn: '**should** আর **ought to** — দুটোই **পরামর্শ** বা **নৈতিক কর্তব্য** বোঝায়: "তোমার … **উচিত**"। must-এর চেয়ে নরম। **ought** একমাত্র modal যার পরে **to** বসে। না-বাচক: **shouldn\'t**, **ought not to**।',
      why: '"You **should to** consult a doctor", "We **ought** respect elders" — to নিয়ে দুই উল্টো ভুল, দুটোই পরীক্ষার প্রিয়। পরামর্শ দিতে (রচনা, চিঠি, কথা) should সবচেয়ে বেশি ব্যবহৃত modal।',
      concept: `বাংলায় "তোমার ডাক্তার দেখানো **উচিত**" — পরামর্শ।
ইংরেজিতে: "You **should** see a doctor." বা "You **ought to** see a doctor."

তুলনা:
- You **must** see a doctor. — দেখাতেই হবে (জোরালো)
- You **should** see a doctor. — দেখানো উচিত (পরামর্শ)

"উচিত" দেখলেই should / ought to।`,
      explain: `**should / ought to:**

| ব্যবহার | উদাহরণ |
|---|---|
| পরামর্শ | You **should** drink more water. |
| নৈতিক কর্তব্য | We **ought to** respect our elders. |
| প্রত্যাশা (হওয়ার কথা) | The train **should** arrive by 6. (সময়মতো চললে) |
| মতামত জিজ্ঞেস | What **should** I do? **Should** I call him? |

**ought — to সহ:**
- ✓ You **ought to** apologise. ✗ You ought apologise.
- না-বাচক: You **ought not to** shout. (oughtn't to — কম চলে)
- প্রশ্নে ought কম চলে — should দিয়ে করো: **Should** I go?

**should — to ছাড়া:**
- ✓ You **should** apologise. ✗ You should to apologise.

**শক্তির মাপ:**
**must** (বাধ্যতা) > **ought to** (কর্তব্য) ≈ **should** (পরামর্শ) > **could** (বিকল্প প্রস্তাব: You could try yoga)

**পরামর্শের ভদ্র রূপ:**
- I think you **should** rest.
- **If I were you, I would** rest. (L4-এ বিস্তারিত)

**lest … should** — L1-07-এ দেখেছ: Walk carefully lest you **should** fall।

**কৌশল:** "উচিত" — should বা ought to; ought দেখলেই পরে to আছে কিনা দেখো; should দেখলেই পরে to নেই কিনা দেখো।

**অনুবাদের সময়:** "তোমার বেশি জল খাওয়া উচিত" — You should drink more water; "আমাদের বড়দের সম্মান করা উচিত" — We ought to respect our elders; "তোমার রাত জাগা উচিত নয়" — You shouldn't stay up late; "আমি কী করব?" — What should I do?

**রচনা আর চিঠিতে:** সমাধান বা পরামর্শ লেখার অনুচ্ছেদে should সবচেয়ে কাজের শব্দ — "The government should…", "People ought to…", "We should not…"। একই অনুচ্ছেদে বারবার should না লিখে মাঝে মাঝে ought to বা it is necessary that ব্যবহার করলে লেখা বৈচিত্র্যময় হয়। আর মনে রাখো — পরীক্ষক প্রায়ই should-এর পরে to বা ought-এর পরে to বাদ দিয়ে ভুল বাক্য দেন; এই দুই জায়গায় চোখ রাখলেই নম্বর নিশ্চিত।`,
      rules: [
        { formula: 'should + base verb · ought to + base verb', note: 'should-এর পরে to নেই; ought-এর পরে to আছে।' },
        { formula: 'must (strong) > should / ought to (advice)', note: 'must জোরালো বাধ্যতা; should, ought to নরম পরামর্শ।' },
      ],
      examples: [
        ex('তোমার ডাক্তার দেখানো উচিত।', 'You should see a doctor.', 'পরামর্শ — should।'),
        ex('আমাদের বড়দের সম্মান করা উচিত।', 'We ought to respect our elders.', 'কর্তব্য — ought to।'),
        ex('তোমার রাত জাগা উচিত নয়।', 'You shouldn\'t stay up late.', 'না-বাচক — shouldn\'t।'),
        ex('আমি কী করব?', 'What should I do?', 'মতামত জিজ্ঞেস — should।'),
        ex('ট্রেনটা ছটার মধ্যে পৌঁছনোর কথা।', 'The train should arrive by six.', 'প্রত্যাশা — should।'),
        ex('তোমার চেঁচানো উচিত নয়।', 'You ought not to shout.', 'ought not to — নিয়মটা মনে রাখো।'),
      ],
      translate: [
        { bn: 'তোমার বেশি জল খাওয়া উচিত।', en: 'You should drink more water.', note: 'পরামর্শ — should।' },
        { bn: 'তার ক্ষমা চাওয়া উচিত।', en: 'He ought to apologise.', note: 'ought to — to সহ।' },
        { bn: 'আমি কি তাকে ফোন করব?', en: 'Should I call him?' },
        { bn: 'ছাত্রদের নিয়মিত পড়া উচিত।', en: 'Students should study regularly.' },
      ],
      rightWrong: [
        { wrong: 'You should to consult a doctor.', right: 'You should consult a doctor.', why: 'should-এর পরে to নেই।' },
        { wrong: 'We ought respect our parents.', right: 'We ought to respect our parents.', why: 'ought-এর পরে to লাগে।' },
        { wrong: 'He shoulds work harder.', right: 'He should work harder.', why: 'modal-এ s নেই।' },
      ],
      mistakes: [
        { title: 'should-এর পরে to', body: '**should to go, should to study** — ভুল। should-এর পরে সরাসরি মূল রূপ: **should go, should study**।' },
        { title: 'ought-এর পরে to বাদ', body: '**ought go, ought respect** — ভুল। ought একমাত্র modal যার পরে to: **ought to go, ought to respect**।' },
      ],
      realLife: 'বন্ধুকে: **"You should take some rest."** রচনায়: **"We ought to protect our environment."** ডাক্তারের কাছে: **"Should I take this medicine before or after food?"**',
      revision: [
        'should / ought to — পরামর্শ ও কর্তব্য ("উচিত")।',
        'should + মূল রূপ (to নেই); ought + to + মূল রূপ।',
        'না-বাচক: shouldn\'t, ought not to।',
        'must > should / ought to — নিয়মটা মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'modal.should_ought', { prompt: { en: 'You look tired. You ___ take some rest.', bn: 'পরামর্শ — "বিশ্রাম নেওয়া উচিত"।' }, options: ['should', 'can\'t', 'mustn\'t'], answer: 0, whyWrong: [null, 'can\'t মানে পারো না।', 'mustn\'t মানে নিষেধ।'] }, 'ক্লান্ত দেখাচ্ছে বলে বিশ্রামের পরামর্শ দেওয়া হচ্ছে, "উচিত" বোঝাতে **should**। যেমন: You should see a doctor.'),
        q('mcq', 1, 'modal.should_ought', { prompt: { en: 'We ought ___ help the poor.', bn: 'ঠিকটা বাছো।' }, options: ['to', 'কিছুই না', 'for'], answer: 0, whyWrong: [null, 'ought-এর পরে to লাগে।', 'for বসে না।'] }, 'should-এর পরে to বসে না, কিন্তু ought-এর সঙ্গে **to** লাগে: ought to help। যেমন: You ought to apologise.'),
        q('mcq', 2, 'modal.should_ought', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['You should to study daily.', 'You should study daily.', 'You should studies daily.'], answer: 1, whyWrong: ['should-এর পরে to নেই।', null, 'modal-এর পরে মূল রূপ।'] }, 'should-এর পরে to ছাড়া মূল ক্রিয়া বসে, কোনো es নয়: **should study**। যেমন: He should sleep early.'),
        q('mcq', 2, 'modal.should_ought', { prompt: { bn: 'কোনটি সবচেয়ে জোরালো?' }, options: ['You should leave.', 'You must leave.', 'You could leave.'], answer: 1, whyWrong: ['should পরামর্শ।', null, 'could বিকল্প প্রস্তাব।'] }, 'should পরামর্শ, could একটা উপায় মাত্র, আর **must** প্রায় আদেশ, তাই এটাই সবচেয়ে জোরালো। যেমন: You must stop now.'),
        q('mcq', 3, 'modal.should_ought', { prompt: { bn: '"তোমার চেঁচানো উচিত নয়।" — কোনটি ঠিক?' }, options: ['You ought not to shout.', 'You ought to not shouting.', 'You not ought to shout.'], answer: 0, whyWrong: [null, 'to-র পরে মূল রূপ।', 'not ought-এর পরে বসে।'] }, 'ought to-র না-বাচকে not বসে ought-এর ঠিক পরে: **ought not to**, তারপর মূল রূপ। যেমন: We ought not to waste water.'),
        q('mcq', 3, 'modal.should_ought', { prompt: { en: 'The bus left at 5. It ___ reach Digha by 9.', bn: 'প্রত্যাশা — "পৌঁছনোর কথা"।' }, options: ['should', 'mustn\'t', 'can\'t'], answer: 0, whyWrong: [null, 'mustn\'t নিষেধ।', 'can\'t অসম্ভব বোঝায়।'] }, '৫টায় বাস ছেড়েছে, তাই ৯টায় পৌঁছনোর কথা। এমন প্রত্যাশা বোঝাতে **should**। যেমন: The parcel should arrive tomorrow.'),
        q('fill', 1, 'modal.should_ought', { prompt: { en: 'What ___ I do now?', bn: '"এখন আমি কী করব?"' }, accept: ['should', 'shall', 'will', 'can'] }, 'এখন কী করা উচিত, সেই মতামত চাওয়া হচ্ছে, তাই **should**; তারপর কর্তা I আর মূল ক্রিয়া। যেমন: Where should I sit?'),
        q('fill', 2, 'modal.should_ought', { prompt: { en: 'You ___ not eat so much junk food.', bn: '"এত জাঙ্ক ফুড খাওয়া উচিত নয়।"' }, accept: ['should'] }, '"উচিত নয়" বোঝাতে **should** not, তারপর মূল ক্রিয়া eat। যেমন: You should not stay up late.'),
        q('error', 2, 'modal.should_ought', { prompt: TAP, segments: ['You should', 'to consult', 'a lawyer.'], wrong: 1, fix: 'consult' }, 'should-এর পরে to বসে না, সরাসরি **consult** হবে। যেমন: She should call her mother.'),
        q('error', 3, 'modal.should_ought', { prompt: TAP, segments: ['Children ought', 'obey', 'their parents.'], wrong: 1, fix: 'to obey' }, 'ought-এর পরে to লাগে, তাই **to obey**। should হলে to লাগত না। যেমন: Drivers ought to drive carefully.'),
        q('correct', 2, 'modal.should_ought', { prompt: { en: 'We ought respect our parents.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['We ought to respect our parents.', 'We should respect our parents.'] }, 'ought একা ক্রিয়ার সঙ্গে বসে না, মাঝে to চাই: **ought to** respect; অথবা should respect। যেমন: You ought to thank him.'),
        q('translate', 2, 'modal.should_ought', { prompt: { bn: 'তোমার বেশি জল খাওয়া উচিত।' }, accept: ['You should drink more water.', 'You ought to drink more water.'] }, '"খাওয়া উচিত" হল পরামর্শ, তাই **should** বা ought to। জলের ক্ষেত্রে ইংরেজিতে সাধারণত drink। যেমন: You should drink warm milk.'),
        q('translate', 3, 'modal.should_ought', { prompt: { bn: 'আমি কি তাকে ফোন করব?' }, accept: ['Should I call him?', 'Should I call her?', 'Shall I call him?', 'Shall I call her?', 'Should I phone him?', 'Should I phone her?'] }, '"করব?" বলে মতামত জানতে চাইলে **Should I** বা Shall I দিয়ে প্রশ্ন শুরু হয়। যেমন: Should I wait here?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Will, would, shall', bn: 'Will, would, shall: ভবিষ্যৎ, প্রস্তাব, অনুরোধ' },
      minutes: 12,
      concepts: ['modal.will_would_shall'],
      learn: '**will** — ভবিষ্যৎ, প্রতিশ্রুতি, তাৎক্ষণিক সিদ্ধান্ত (I **will** help you)। **shall** — I / we দিয়ে **প্রস্তাব** বা **পরামর্শ চাওয়া** (**Shall** I open the window? **Shall** we go?)। **would** — **ভদ্র অনুরোধ** (**Would** you…?), **ইচ্ছা** (I **would like**…), আর অতীতের অভ্যাস।',
      why: '"**Will** I open the window?" (✗ — প্রস্তাবে Shall I), "I **want** a cup of tea" (রুক্ষ) বনাম "I **would like** a cup of tea" (ভদ্র) — অফিস, দোকান আর ইন্টারভিউয়ে এই পার্থক্য খুব চোখে পড়ে। পরীক্ষায় shall / will-এর প্রশ্নও আসে।',
      concept: `বাংলায় "জানলাটা খুলে **দেব**?" — প্রস্তাব।
ইংরেজিতে: "**Shall** I open the window?" — will নয়।

"এক কাপ চা **পেতে পারি**?" — ভদ্র ইচ্ছা।
ইংরেজিতে: "I **would like** a cup of tea." — "I want" রুক্ষ শোনায়।

"আপনি কি একটু **সাহায্য করবেন**?" — ভদ্র অনুরোধ।
ইংরেজিতে: "**Would** you help me, please?"`,
      explain: `**will:**

| ব্যবহার | উদাহরণ |
|---|---|
| ভবিষ্যৎ | It **will** rain tomorrow. |
| প্রতিশ্রুতি | I **will** call you tonight. |
| তাৎক্ষণিক সিদ্ধান্ত | The phone is ringing. — I**'ll** get it. |
| অনুরোধ (সাধারণ) | **Will** you close the door? |
| না-বাচক — অস্বীকার | The car **won't** start. He **won't** listen. |

**shall — শুধু I / we-র সঙ্গে প্রশ্নে (আধুনিক ইংরেজিতে):**
- প্রস্তাব: **Shall I** carry your bag?
- পরামর্শ চাওয়া / একসঙ্গে কিছু করার প্রস্তাব: **Shall we** start? What **shall we** do?
- আইন ও নিয়মের ভাষায়: The tenant **shall** pay the rent by the 5th.

**would:**

| ব্যবহার | উদাহরণ |
|---|---|
| ভদ্র অনুরোধ | **Would** you please sign here? |
| ইচ্ছা (want-এর ভদ্র রূপ) | I **would like** a glass of water. **Would you like** some tea? |
| পছন্দ | I **would rather** walk. (L1-07) |
| অতীতের অভ্যাস | As a child, I **would** visit my grandmother every summer. |
| will-এর অতীত (reported speech) | He said he **would** come. |

**would like + to + ক্রিয়া / বিশেষ্য:** I **would like to** apply. I **would like** a ticket.

**ভদ্রতার মাপ (অনুরোধে):** Do it! < **Will** you do it? < **Can** you do it? < **Could** you do it? < **Would** you do it, please? < **Would you mind** doing it?

**কৌশল:** প্রস্তাব দিতে I / we — Shall; ভদ্র অনুরোধ — Would you; ভদ্র ইচ্ছা — I would like; ভবিষ্যৎ ও প্রতিশ্রুতি — will।

**অনুবাদের সময়:** "ব্যাগটা বয়ে দেব?" — Shall I carry your bag?; "আমি এই পদের জন্য আবেদন করতে চাই" — I would like to apply for this post; "চা খাবেন?" — Would you like some tea?; "আমি কাল ফোন করব" — I will call you tomorrow।

**ভদ্রতা কেন জরুরি:** বাংলায় আমরা "দিন", "দাও", "দেবেন" দিয়ে ভদ্রতার মাত্রা বদলাই। ইংরেজিতে সেই কাজটা করে modal — will থেকে would, can থেকে could। অফিসে, ব্যাংকে বা ইন্টারভিউ বোর্ডে would আর could ব্যবহার করলে কথা অনেক বেশি ভদ্র আর পেশাদার শোনায়।`,
      rules: [
        { formula: 'will = future / promise · won\'t = refusal', note: 'will ভবিষ্যৎ ও প্রতিশ্রুতি; won\'t অস্বীকার।' },
        { formula: 'Shall I / we …? = offer / suggestion', note: 'প্রস্তাব দিতে বা পরামর্শ চাইতে Shall I / Shall we।' },
        { formula: 'Would you …? = polite request · I would like = polite want', note: 'ভদ্র অনুরোধে Would you; ভদ্র ইচ্ছায় I would like।' },
      ],
      examples: [
        ex('আমি আজ রাতে তোমাকে ফোন করব।', 'I will call you tonight.', 'প্রতিশ্রুতি — will।'),
        ex('জানলাটা খুলে দেব?', 'Shall I open the window?', 'প্রস্তাব — Shall I।'),
        ex('চলো, শুরু করি?', 'Shall we start?', 'একসঙ্গে প্রস্তাব — Shall we।'),
        ex('দয়া করে এখানে সই করবেন?', 'Would you please sign here?', 'ভদ্র অনুরোধ — Would you।'),
        ex('আমি এক গ্লাস জল চাই।', 'I would like a glass of water.', 'ভদ্র ইচ্ছা — would like।'),
        ex('গাড়িটা স্টার্ট নিচ্ছে না।', 'The car won\'t start.', 'অস্বীকার — won\'t।'),
      ],
      translate: [
        { bn: 'আমি এই পদের জন্য আবেদন করতে চাই।', en: 'I would like to apply for this post.', note: 'ভদ্র ইচ্ছা — would like to।' },
        { bn: 'চা খাবেন?', en: 'Would you like some tea?', note: 'ভদ্র প্রস্তাব — Would you like।' },
        { bn: 'ব্যাগটা বয়ে দেব?', en: 'Shall I carry your bag?' },
        { bn: 'কাল বৃষ্টি হবে।', en: 'It will rain tomorrow.' },
      ],
      rightWrong: [
        { wrong: 'Will I close the door for you?', right: 'Shall I close the door for you?', why: 'I দিয়ে প্রস্তাব — Shall I।' },
        { wrong: 'I would like apply for the job.', right: 'I would like to apply for the job.', why: 'would like + to + ক্রিয়া।' },
        { wrong: 'Would you please to help me?', right: 'Would you please help me?', why: 'would-এর পরে to নেই।' },
      ],
      mistakes: [
        { title: 'প্রস্তাবে Will I', body: '"আমি কি দরজাটা বন্ধ করে দেব?" — **Will I close?** অস্বাভাবিক (মানে দাঁড়ায় "ভবিষ্যতে কি আমি বন্ধ করব?")। প্রস্তাবে **Shall I close the door?**' },
        { title: 'I want — রুক্ষ শোনানো', body: 'দোকানে বা অফিসে **"I want a form"** রুক্ষ শোনায়। ভদ্রভাবে: **"I would like a form, please"** বা **"Could I have a form, please?"**' },
      ],
      realLife: 'আবেদনে: **"I would like to apply for the post of Clerk."** অতিথিকে: **"Would you like some tea?"** সহকর্মীকে: **"Shall I send the file now?"**',
      revision: [
        'will — ভবিষ্যৎ, প্রতিশ্রুতি; won\'t — অস্বীকার।',
        'Shall I / Shall we — প্রস্তাব বা পরামর্শ চাওয়া।',
        'Would you …? — ভদ্র অনুরোধ।',
        'I would like (to) — want-এর ভদ্র রূপ।',
      ],
      items: [
        q('mcq', 1, 'modal.will_would_shall', { prompt: { en: '___ I open the window? It\'s hot.', bn: 'প্রস্তাব — "খুলে দেব?"' }, options: ['Shall', 'Will', 'Must'], answer: 0, whyWrong: [null, 'I দিয়ে প্রস্তাবে Shall।', 'must বাধ্যতা।'] }, 'নিজে জানালা খুলে দেওয়ার প্রস্তাব দিতে I-এর সঙ্গে **Shall** বসে। যেমন: Shall I carry your bag?'),
        q('mcq', 1, 'modal.will_would_shall', { prompt: { en: 'I ___ like a cup of coffee, please.', bn: 'ভদ্র ইচ্ছা।' }, options: ['would', 'will', 'shall'], answer: 0, whyWrong: [null, 'ভদ্র ইচ্ছায় would like।', 'shall like চলে না।'] }, 'ভদ্রভাবে কিছু চাইতে "want"-এর বদলে **would like** বলা হয়। যেমন: I would like a glass of water.'),
        q('mcq', 2, 'modal.will_would_shall', { prompt: { bn: 'সবচেয়ে ভদ্র অনুরোধ কোনটি?' }, options: ['Close the door.', 'Will you close the door?', 'Would you please close the door?'], answer: 2, whyWrong: ['এটা আদেশ।', 'ঠিক, কিন্তু কম ভদ্র।', null] }, 'Will-এর চেয়ে **Would** নরম, আর please যোগ হলে অনুরোধটা সবচেয়ে ভদ্র হয়। যেমন: Would you please wait a moment?'),
        q('mcq', 2, 'modal.will_would_shall', { prompt: { en: 'I\'ve pushed it many times, but the door ___ open.', bn: 'অস্বীকার — "খুলছেই না"।' }, options: ['won\'t', 'shan\'t', 'mustn\'t'], answer: 0, whyWrong: [null, 'shan\'t এই অর্থে চলে না।', 'mustn\'t নিষেধ।'] }, 'বারবার ঠেলেও দরজা খুলছে না। কিছুতেই রাজি না হওয়ার ভাব বোঝাতে **won\'t**। যেমন: The car won\'t start.'),
        q('mcq', 3, 'modal.will_would_shall', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I would like apply for the post.', 'I would like to apply for the post.', 'I would like applying for the post.'], answer: 1, whyWrong: ['would like-এর পরে to।', null, 'would like-এর পরে to + মূল রূপ।'] }, 'would like-এর পরে ক্রিয়া এলে আগে **to** বসে, তারপর মূল রূপ: would like to apply। যেমন: I would like to ask a question.'),
        q('mcq', 3, 'modal.will_would_shall', { prompt: { en: 'When I was a child, my grandfather ___ tell me stories every night.', bn: 'অতীতের অভ্যাস।' }, options: ['would', 'will', 'shall'], answer: 0, whyWrong: [null, 'অতীত — will নয়।', 'অতীত — shall নয়।'] }, '"ছোটবেলায় প্রতি রাতে" মানে অতীতে বারবার ঘটত, সেই অভ্যাস বোঝাতে **would**। যেমন: Every summer we would swim in the river.'),
        q('fill', 1, 'modal.will_would_shall', { prompt: { en: '___ we go for a walk?', bn: '"চলো, একটু হাঁটতে যাই?"' }, accept: ['Shall'] }, '"চলো যাই" বলে একসঙ্গে কিছু করার প্রস্তাবে **Shall** we বসে। যেমন: Shall we sit down?'),
        q('fill', 2, 'modal.will_would_shall', { prompt: { en: '___ you like some sweets?', bn: '"মিষ্টি খাবেন?"' }, accept: ['Would'] }, 'ভদ্রভাবে কিছু খেতে বা নিতে বলতে **Would** you like বলা হয়। যেমন: Would you like some water?'),
        q('error', 2, 'modal.will_would_shall', { prompt: TAP, segments: ['Would you please', 'to fill', 'this form?'], wrong: 1, fix: 'fill' }, 'would-এর পরে to বসে না, তাই **Would you please fill**। যেমন: Would you please sign here?'),
        q('error', 3, 'modal.will_would_shall', { prompt: TAP, segments: ['Will I', 'carry your bag', 'to the car?'], wrong: 0, fix: 'Shall I' }, 'নিজে সাহায্য করার প্রস্তাব দিতে **Shall I** বলা হয়; Will I হলে নিজের ভবিষ্যৎ জানতে চাওয়ার মতো শোনায়। যেমন: Shall I call a taxi?'),
        q('correct', 2, 'modal.will_would_shall', { prompt: { en: 'I would like apply for the job.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I would like to apply for the job.'] }, 'would like আর apply-এর মাঝে **to** বাদ গেছে, তাই would like to apply। যেমন: I would like to join your team.'),
        q('translate', 2, 'modal.will_would_shall', { prompt: { bn: 'চা খাবেন?' }, accept: ['Would you like some tea?', 'Would you like tea?', 'Would you like to have some tea?', 'Will you have some tea?', 'Would you like a cup of tea?', 'Would you like to have tea?', 'Will you have tea?', 'Would you like to drink tea?'] }, 'ভদ্রভাবে চা দিতে চাইলে **Would you like** দিয়ে প্রশ্ন করা হয়; Do you want বেশি ঘরোয়া। যেমন: Would you like a biscuit?'),
        q('translate', 3, 'modal.will_would_shall', { prompt: { bn: 'আমি এই পদের জন্য আবেদন করতে চাই।' }, accept: ['I would like to apply for this post.', 'I would like to apply for this position.', 'I want to apply for this post.', 'I wish to apply for this post.', 'I want to apply for this position.', 'I wish to apply for this position.'] }, '"আবেদন করতে চাই" ভদ্রভাবে জানাতে **would like to** বসে, তারপর মূল ক্রিয়া apply। যেমন: I would like to open an account.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: 'Need, dare, used to', bn: 'Need, dare ও used to-র ব্যবহার' },
      minutes: 12,
      concepts: ['modal.need_dare_used_to'],
      learn: 'তিনটে "আধা-modal": **need** আর **dare** — না-বাচক ও প্রশ্নে modal-এর মতো (You **needn\'t** come; How **dare** you!), হ্যাঁ-বাচকে সাধারণ ক্রিয়ার মতো (He **needs to** go)। **used to** — অতীতে নিয়মিত হত, এখন হয় না (I **used to** smoke)। আর **be used to + -ing** — অভ্যস্ত (I **am used to** waking up early)।',
      why: '"He **need** not **to** come", "He **needs** not come", "I **am used to** go" — এই তিনটে গঠন প্রতিযোগিতামূলক পরীক্ষার error spotting-এ বারবার ফিরে আসে, কারণ এখানে নিয়ম দুটো একসঙ্গে মেশে। নিজের অভ্যাস বলতেও (I used to live in Bankura) used to রোজ লাগে।',
      concept: `বাংলায় "তোমার আসার **দরকার নেই**" — modal need: You **needn't** come।
"তার যাওয়া **দরকার**" — সাধারণ ক্রিয়া need: He **needs to** go।

"আমি আগে সিগারেট **খেতাম**" (এখন খাই না) → I **used to** smoke।
"আমি ভোরে ওঠায় **অভ্যস্ত**" → I **am used to** getting up early।

দুটো used আলাদা: প্রথমটা অতীতের অভ্যাস, দ্বিতীয়টা "অভ্যস্ত" — বিশেষণের মতো।`,
      explain: `**need — দুই রূপ:**

| রূপ | গঠন | উদাহরণ |
|---|---|---|
| modal (না-বাচক / প্রশ্ন) | need + মূল রূপ, s নেই, to নেই | You **needn't** worry. **Need** I come? |
| সাধারণ ক্রিয়া (সব জায়গায়) | need(s) + to + মূল রূপ | He **needs to** rest. Do you **need to** go? |

✗ He **needs not** come. ✗ He **need not to** come. — দুই রূপ মিশিয়ে ফেলা।
✓ He **need not** come. ✓ He **doesn't need to** come.

**needn't বনাম mustn't:** You **needn't** pay (দরকার নেই) — You **mustn't** pay (নিষেধ)।

**dare — সাহস করা:**
- modal (না-বাচক / প্রশ্ন): He **dare not** speak. How **dare** you!
- সাধারণ ক্রিয়া: He **dares to** challenge the boss. He **doesn't dare to** speak.
- **How dare you …!** — রাগ প্রকাশে (তোমার এত সাহস!)

**used to — অতীতের অভ্যাস বা অবস্থা (এখন আর নয়):**
- I **used to** live in Bankura. (এখন থাকি না)
- She **used to** be shy.
- প্রশ্ন: **Did** you **use to** play cricket? (did-এর পরে use — d ছাড়া)
- না-বাচক: I **didn't use to** like fish.

**be used to / get used to + -ing বা বিশেষ্য — অভ্যস্ত:**
- I **am used to** working at night. (✗ am used to work)
- She **is used to** the noise.
- He **got used to** the cold weather. (অভ্যস্ত হয়ে গেল)

**তুলনা:**
- I **used to** drive. (আগে চালাতাম, এখন না)
- I **am used to** driving. (চালাতে অভ্যস্ত — কষ্ট হয় না)

**কৌশল:** used to-র আগে am / is / was / get থাকলে পরে -ing; না থাকলে পরে মূল রূপ। need-এর সঙ্গে not সরাসরি বসলে পরে to নেই।

**অনুবাদের সময়:** "তোমার চিন্তা করার দরকার নেই" — You needn't worry; "তোমার এত সাহস!" — How dare you!; "আমি আগে বাঁকুড়ায় থাকতাম" — I used to live in Bankura; "আমি রাত জাগায় অভ্যস্ত" — I am used to staying up late।`,
      rules: [
        { formula: 'need not / needn\'t + base verb · need(s) to + base verb', note: 'modal need — not-এর পরে মূল রূপ; সাধারণ need — needs to।' },
        { formula: 'used to + base verb = past habit (not now)', note: 'used to — অতীতে হত, এখন হয় না।' },
        { formula: 'be / get used to + -ing or noun = accustomed', note: 'be used to — অভ্যস্ত; পরে -ing বা বিশেষ্য।' },
      ],
      examples: [
        ex('তোমার চিন্তা করার দরকার নেই।', 'You needn\'t worry.', 'modal need — to ছাড়া।'),
        ex('তার বিশ্রাম নেওয়া দরকার।', 'He needs to rest.', 'সাধারণ need — needs to।'),
        ex('তোমার এত সাহস!', 'How dare you!', 'রাগ প্রকাশ — How dare।'),
        ex('আমি আগে বাঁকুড়ায় থাকতাম।', 'I used to live in Bankura.', 'অতীতের অবস্থা — used to।'),
        ex('তুমি কি আগে ক্রিকেট খেলতে?', 'Did you use to play cricket?', 'did-এর পরে use।'),
        ex('আমি রাতে কাজ করায় অভ্যস্ত।', 'I am used to working at night.', 'be used to + -ing — নিয়মটা মনে রাখো।'),
      ],
      translate: [
        { bn: 'তার আসার দরকার নেই।', en: 'He need not come.', note: 'modal need — s নেই, to নেই।' },
        { bn: 'আমার দাদু আগে রোজ হাঁটতেন।', en: 'My grandfather used to walk every day.', note: 'অতীতের অভ্যাস।' },
        { bn: 'সে কলকাতার ভিড়ে অভ্যস্ত হয়ে গেছে।', en: 'She has got used to the crowd of Kolkata.' },
        { bn: 'আমার একটা নতুন ফোন দরকার।', en: 'I need a new phone.' },
      ],
      rightWrong: [
        { wrong: 'He needs not come today.', right: 'He need not come today.', why: 'modal need-এ s নেই।' },
        { wrong: 'You need not to worry.', right: 'You need not worry.', why: 'need not-এর পরে to নেই।' },
        { wrong: 'I am used to get up early.', right: 'I am used to getting up early.', why: 'be used to-র পরে -ing।' },
      ],
      mistakes: [
        { title: 'need-এর দুই রূপ মেশানো', body: '**needs not, need not to** — দুটোই মিশ্র রূপ, ভুল। হয় modal: **need not come**; নয় সাধারণ ক্রিয়া: **doesn\'t need to come**।' },
        { title: 'used to আর be used to গুলিয়ে ফেলা', body: '**I used to walk** = আগে হাঁটতাম (এখন না)। **I am used to walking** = হাঁটায় অভ্যস্ত। be used to-র পরে **-ing** — "am used to walk" ভুল।' },
      ],
      realLife: 'অফিসে: **"You needn\'t send a hard copy. Email is fine."** পরিচয়ে: **"I used to work in a private company before this."** ইন্টারভিউয়ে: **"I am used to working under pressure."**',
      revision: [
        'need not / needn\'t + মূল রূপ; needs to + মূল রূপ।',
        'needs not, need not to — ভুল।',
        'How dare you! — রাগ প্রকাশ।',
        'used to + মূল রূপ — অতীতের অভ্যাস; Did you use to …?',
        'be / get used to + -ing — অভ্যস্ত।',
      ],
      items: [
        q('mcq', 1, 'modal.need_dare_used_to', { prompt: { en: 'You ___ worry. Everything is fine.', bn: '"চিন্তার দরকার নেই।"' }, options: ['needn\'t', 'mustn\'t', 'can\'t'], answer: 0, whyWrong: [null, 'mustn\'t নিষেধ।', 'can\'t অক্ষমতা।'] }, 'সব ঠিক আছে, তাই চিন্তার দরকার নেই: **needn\'t**। mustn\'t বললে নিষেধ বোঝাত। যেমন: You needn\'t bring food.'),
        q('mcq', 1, 'modal.need_dare_used_to', { prompt: { en: 'I ___ live in Purulia. Now I live in Kolkata.', bn: '"আগে পুরুলিয়ায় থাকতাম।"' }, options: ['used to', 'am used to', 'use to'], answer: 0, whyWrong: [null, 'am used to মানে অভ্যস্ত।', 'হ্যাঁ-বাচকে used to (d সহ)।'] }, 'এখন কলকাতায় থাকি, আগে পুরুলিয়ায় থাকতাম। এমন বদলে যাওয়া পুরোনো অবস্থা বোঝাতে **used to**। যেমন: I used to be very shy.'),
        q('mcq', 2, 'modal.need_dare_used_to', { prompt: { en: 'I am used to ___ long distances.', bn: '"আমি অনেক দূর হাঁটায় অভ্যস্ত।"' }, options: ['walk', 'walking', 'walked'], answer: 1, whyWrong: ['be used to-র পরে -ing।', null, 'be used to-র পরে -ing।'] }, 'be used to + -ing — নিয়মটা মনে রাখো।'),
        q('mcq', 2, 'modal.need_dare_used_to', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He needs not come.', 'He need not come.', 'He need not to come.'], answer: 1, whyWrong: ['modal need-এ s নেই।', null, 'need not-এর পরে to নেই।'] }, 'need not-এ need-এর শেষে s বসে না, আর পরে to ছাড়া মূল ক্রিয়া। যেমন: She need not wait.'),
        q('mcq', 3, 'modal.need_dare_used_to', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Did you used to play football?', 'Did you use to play football?', 'Did you use to playing football?'], answer: 1, whyWrong: ['did-এর পরে use (d ছাড়া)।', null, 'use to-র পরে মূল রূপ।'] }, 'Did নিজেই অতীত দেখাচ্ছে, তাই তার পরে used নয়, **use to** আর মূল রূপ। যেমন: Did she use to sing?'),
        q('mcq', 3, 'modal.need_dare_used_to', { prompt: { en: 'I used to drive. / I am used to driving.', bn: 'দুটোর তফাত কী?' }, options: ['দুটোর মানে একই।', 'প্রথমটা — আগে চালাতাম, এখন না; দ্বিতীয়টা — চালাতে অভ্যস্ত।', 'প্রথমটা — অভ্যস্ত; দ্বিতীয়টা — আগে চালাতাম।'], answer: 1, whyWrong: ['মানে আলাদা।', null, 'উল্টো বলা হয়েছে।'] }, 'used to — অতীত; am used to — অভ্যস্ত।'),
        q('fill', 1, 'modal.need_dare_used_to', { prompt: { en: 'How ___ you speak to me like that!', bn: '"তোমার এত সাহস, আমার সঙ্গে এভাবে কথা বলো!"' }, accept: ['dare'] }, 'কারও আচরণে রাগ দেখাতে **How dare** you বলা হয়, পরে মূল ক্রিয়া। যেমন: How dare you open my letter!'),
        q('fill', 2, 'modal.need_dare_used_to', { prompt: { en: 'He ___ to take rest. He is very ill.', bn: '"তার বিশ্রাম দরকার।"' }, accept: ['needs', 'has', 'ought'] }, 'ফাঁকার পরে to take আছে আর কর্তা He, তাই **needs** to; has to বা ought to-ও চলে। যেমন: She needs to sleep.'),
        q('error', 2, 'modal.need_dare_used_to', { prompt: TAP, segments: ['You need not', 'to bring', 'your laptop.'], wrong: 1, fix: 'bring' }, 'need not-এর পরে to ছাড়া সরাসরি মূল ক্রিয়া বসে, তাই **bring**। যেমন: He need not pay now.'),
        q('error', 3, 'modal.need_dare_used_to', { prompt: TAP, segments: ['My father', 'is used to get up', 'at five.'], wrong: 1, fix: 'is used to getting up' }, 'be used to + -ing — নিয়মটা মনে রাখো।'),
        q('correct', 2, 'modal.need_dare_used_to', { prompt: { en: 'He needs not come today.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He need not come today.', 'He doesn\'t need to come today.'] }, 'needs not হয় না। হয় **need not** come, নয়তো doesn\'t need to come। যেমন: She need not worry.'),
        q('translate', 2, 'modal.need_dare_used_to', { prompt: { bn: 'আমার দাদু আগে রোজ হাঁটতেন।' }, accept: ['My grandfather used to walk every day.', 'My grandfather used to walk daily.', 'My grandfather used to go for a walk every day.', 'My grandfather would walk every day.', 'My grandfather used to walk every day before.', 'My grandfather used to go for a walk daily.'] }, 'আগে নিয়মিত করতেন, সেই অতীতের অভ্যাস বোঝাতে **used to** বা would, তারপর মূল ক্রিয়া। যেমন: My uncle used to read every night.'),
        q('translate', 3, 'modal.need_dare_used_to', { prompt: { bn: 'আমি রাতে কাজ করায় অভ্যস্ত।' }, accept: ['I am used to working at night.', 'I am used to working at nights.', 'I am accustomed to working at night.'] }, 'be used to + -ing — নিয়মটা মনে রাখো।'),
      ],
    }),
  ],
};
