'use strict';

/**
 * L2-04 Present Perfect Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: meaning (finished, linked to now), have / has + V3 in all four sentence forms, already / yet / just / ever /
 * never, since vs for, present perfect vs past indefinite, Bengali "করেছি" traps. Have been + -ing → L2-05.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-04-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-04',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'যে কাজ শেষ হয়েছে কিন্তু তার ফল বা যোগ এখনো আছে — "আমি খেয়েছি / সে চলে গেছে / আমি কখনো দার্জিলিং যাইনি" — ইংরেজিতে have / has + V3। চার রূপ, already / yet / just / ever / never, since বনাম for, আর present perfect বনাম past indefinite-এর পার্থক্য।',
    en: 'Finished actions linked to now: have / has + V3, already / yet / just / ever / never, since vs for, and present perfect vs past.',
  },
  prerequisites: ['L2-03'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'When to use the present perfect', bn: 'Present Perfect কখন ব্যবহার করব' },
      minutes: 12,
      concepts: ['tense.present_perfect.use'],
      learn: 'Present perfect (পুরাঘটিত বর্তমান) বলে এমন কাজ যা **শেষ হয়েছে, কিন্তু তার যোগ এখনো আছে**: (১) **ফল এখন** দেখা যাচ্ছে — I have lost my key (চাবি এখনো নেই); (২) **জীবনের অভিজ্ঞতা**, কখন তা জরুরি নয় — I have visited Shantiniketan; (৩) **এই মাত্র** শেষ — The train has just left; (৪) **এখনো চলছে** এমন সময়ের মধ্যে — I have read two newspapers today।',
      why: 'চাকরির ইন্টারভিউ, আবেদনপত্র, অফিসের মেইল — "I have completed…", "I have attached…", "I have worked as…" — present perfect ছাড়া চলে না। আবার past indefinite-এর সঙ্গে গুলিয়ে ফেলা পরীক্ষার সবচেয়ে প্রিয় ফাঁদ। কখন কোনটা — সেটা বুঝতে আগে present perfect-এর মূল ভাব ধরতে হবে।',
      concept: `বাংলায় "-েছি / -েছে" — "আমি খে**য়েছি**", "সে চলে **গেছে**"।

ভাবটা হল: কাজটা অতীতে হয়েছে, কিন্তু **এখনকার সঙ্গে জোড়া**।
- "আমি চাবি হারিয়ে ফেলেছি" — এখনো চাবি নেই → I **have lost** my key.
- "সে চলে গেছে" — এখন সে এখানে নেই → He **has gone**.

কখন হয়েছে (yesterday, in 2020) বললেই এই জোড় কেটে যায় — তখন past indefinite।`,
      explain: `**চারটে ব্যবহার:**

| ব্যবহার | উদাহরণ | ভাব |
|---|---|---|
| ফল এখন | I **have lost** my key. | চাবি এখনো নেই |
| অভিজ্ঞতা (কখন জরুরি নয়) | She **has visited** Shantiniketan twice. | জীবনে দু'বার |
| এই মাত্র শেষ | The train **has just left**. | এখনই ছেড়েছে |
| চলমান সময়ের মধ্যে | I **have read** two newspapers today. | আজ এখনো শেষ হয়নি |
| শুরু অতীতে, এখনো চলছে (stative) | I **have known** him for ten years. | এখনো চিনি |

**সংকেত শব্দ:** just, already, yet, ever, never, so far, till now, recently, today, this week, since, for।

**গেছে বনাম গিয়েছিল — gone বনাম been:**
- He **has gone** to Delhi. = সে দিল্লি গেছে (এখন সেখানে, ফেরেনি)।
- He **has been** to Delhi. = সে দিল্লি ঘুরে এসেছে (অভিজ্ঞতা, এখন ফিরে এসেছে)।

**কখন নয়:** অতীতের নির্দিষ্ট সময়ের সঙ্গে — yesterday, last week, in 2019, ago, When …? — present perfect বসে না: ✗ I have seen him yesterday → ✓ I **saw** him yesterday (পার্ট ৫-এ বিস্তারিত)।

**কৌশল:** নিজেকে জিজ্ঞেস করো — কাজটার ফল বা যোগ কি এখনো আছে, আর কখন হয়েছে সেটা কি বলা নেই? দুটোই "হ্যাঁ" হলে present perfect।

**অনুবাদের সময়:** "আমি কাজটা শেষ করেছি" — I have finished the work; "সে বাড়ি চলে গেছে" — She has gone home; "আমি কখনো প্লেনে চড়িনি" — I have never travelled by plane।`,
      rules: [
        { formula: 'finished action + result now → have / has + V3', note: 'কাজ শেষ, ফল এখনো — present perfect।' },
        { formula: 'has gone (still there) · has been (went and came back)', note: 'gone মানে এখনো সেখানে, been মানে ঘুরে এসেছে।' },
      ],
      examples: [
        ex('আমি চাবিটা হারিয়ে ফেলেছি।', 'I have lost my key.', 'ফল এখন — চাবি নেই।'),
        ex('সে দু\'বার শান্তিনিকেতন গেছে।', 'She has visited Shantiniketan twice.', 'অভিজ্ঞতা।'),
        ex('ট্রেনটা এই মাত্র ছেড়ে দিয়েছে।', 'The train has just left.', 'এই মাত্র শেষ।'),
        ex('আমি আজ দুটো খবরের কাগজ পড়েছি।', 'I have read two newspapers today.', 'আজ এখনো চলছে।'),
        ex('সে দিল্লি গেছে।', 'He has gone to Delhi.', 'এখনো দিল্লিতে।'),
        ex('সে দিল্লি ঘুরে এসেছে।', 'He has been to Delhi.', 'গিয়ে ফিরে এসেছে।'),
      ],
      translate: [
        { bn: 'সে বাড়ি চলে গেছে।', en: 'She has gone home.', note: 'এখন বাড়িতে — has gone।' },
        { bn: 'আমি কাজটা শেষ করেছি।', en: 'I have finished the work.', note: 'ফল এখন — present perfect।' },
        { bn: 'আমি কখনো প্লেনে চড়িনি।', en: 'I have never travelled by plane.' },
        { bn: 'আমরা এই সপ্তাহে তিনটে মক টেস্ট দিয়েছি।', en: 'We have taken three mock tests this week.' },
      ],
      rightWrong: [
        { wrong: 'I lost my key, so I can\'t open the door now.', right: 'I have lost my key, so I can\'t open the door now.', why: 'ফল এখন — present perfect স্বাভাবিক।' },
        { wrong: 'He has been to Delhi; he will return next week.', right: 'He has gone to Delhi; he will return next week.', why: 'এখনো সেখানে — has gone।' },
        { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', why: 'yesterday — past indefinite — এই নিয়ম।' },
      ],
      mistakes: [
        { title: 'gone আর been গুলিয়ে ফেলা', body: '"আমি কখনো মুম্বাই যাইনি" — **I have never gone to Mumbai** নয়, **I have never been to Mumbai**। অভিজ্ঞতা বোঝাতে been, কেউ এখনো সেখানে থাকলে gone।' },
        { title: 'অতীতের নির্দিষ্ট সময়ের সঙ্গে present perfect', body: '**I have passed Madhyamik in 2018** — ভুল। সাল / yesterday / ago থাকলে: **I passed Madhyamik in 2018.**' },
      ],
      realLife: 'আবেদনপত্রে: **"I have completed my graduation from Burdwan University."** অফিস মেইলে: **"I have attached the scanned copy."** ফোনে: **"I have just reached the station."**',
      revision: [
        'কাজ শেষ, ফল এখন — present perfect।',
        'অভিজ্ঞতা, কখন জরুরি নয় — present perfect।',
        'has gone = এখনো সেখানে; has been = ঘুরে এসেছে।',
        'yesterday, ago, in 2019-এর সঙ্গে নয়।',
      ],
      items: [
        q('mcq', 1, 'tense.present_perfect.use', { prompt: { en: 'I ___ my purse. I can\'t pay the fare.', bn: '"আমি পার্স হারিয়ে ফেলেছি।"' }, options: ['lose', 'have lost', 'am losing'], answer: 1, whyWrong: ['এটা সাধারণ বর্তমান।', null, 'হারানো চলমান কাজ নয়।'] }, 'ফল এখন — have lost।'),
        q('mcq', 1, 'tense.present_perfect.use', { prompt: { en: 'The train ___ just left.', bn: 'ঠিক সাহায্যকারী বাছো।' }, options: ['have', 'has', 'is'], answer: 1, whyWrong: ['train একবচন।', null, 'is + V3 এখানে চলে না।'] }, 'একবচন — has + V3।'),
        q('mcq', 2, 'tense.present_perfect.use', { prompt: { bn: '"সে মুম্বাই ঘুরে এসেছে।" (এখন বাড়িতে) — কোনটি ঠিক?' }, options: ['He has gone to Mumbai.', 'He has been to Mumbai.', 'He is gone to Mumbai.'], answer: 1, whyWrong: ['gone মানে এখনো সেখানে।', null, 'is gone ঠিক গঠন নয়।'] }, 'ঘুরে এসেছে — has been।'),
        q('mcq', 2, 'tense.present_perfect.use', { prompt: { bn: 'কোন বাক্যে present perfect ঠিক?' }, options: ['I have met him last Sunday.', 'I have met him twice this month.', 'I have met him in 2021.'], answer: 1, whyWrong: ['last Sunday — নির্দিষ্ট অতীত।', null, 'in 2021 — নির্দিষ্ট অতীত।'] }, 'this month এখনো চলছে — present perfect।'),
        q('mcq', 3, 'tense.present_perfect.use', { prompt: { en: 'Mother is not at home. She ___ to the market.', bn: '"মা বাজারে গেছেন।"' }, options: ['has been', 'has gone', 'went yesterday'], answer: 1, whyWrong: ['been মানে ফিরে এসেছে — কিন্তু মা বাড়িতে নেই।', null, 'yesterday — এখন বাড়িতে নেই, সেটা মেলে না।'] }, 'এখনো সেখানে — has gone।'),
        q('mcq', 3, 'tense.present_perfect.use', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I have known her since childhood.', 'I am knowing her since childhood.', 'I know her since childhood.'], answer: 0, whyWrong: [null, 'know — -ing নয়।', 'since থাকলে present perfect।'] }, 'stative + since — have known — এই নিয়ম।'),
        q('fill', 1, 'tense.present_perfect.use', { prompt: { en: 'I have ___ the work.', bn: '"আমি কাজটা শেষ করেছি।" (finish)' }, accept: ['finished', 'completed', 'done'] }, 'have + V3 — এই নিয়ম।'),
        q('fill', 2, 'tense.present_perfect.use', { prompt: { en: 'She has ___ home.', bn: '"সে বাড়ি চলে গেছে।" (go)' }, accept: ['gone'] }, 'এখনো সেখানে — gone।'),
        q('error', 2, 'tense.present_perfect.use', { prompt: TAP, segments: ['I have passed', 'Madhyamik', 'in 2018.'], wrong: 0, fix: 'I passed' }, 'নির্দিষ্ট সাল — past indefinite।'),
        q('error', 3, 'tense.present_perfect.use', { prompt: TAP, segments: ['I have never', 'gone to', 'Darjeeling in my life.'], wrong: 1, fix: 'been to' }, 'অভিজ্ঞতা — been।'),
        q('correct', 2, 'tense.present_perfect.use', { prompt: { en: 'I have seen him yesterday.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I saw him yesterday.'] }, 'yesterday — past indefinite — এই নিয়ম।'),
        q('translate', 2, 'tense.present_perfect.use', { prompt: { bn: 'আমি কখনো প্লেনে চড়িনি।' }, accept: ['I have never travelled by plane.', 'I have never traveled by plane.', 'I have never flown.', 'I have never been on a plane.', 'I have never travelled by air.'] }, 'অভিজ্ঞতা — have never + V3।'),
        q('translate', 3, 'tense.present_perfect.use', { prompt: { bn: 'আমরা এই সপ্তাহে তিনটে মক টেস্ট দিয়েছি।' }, accept: ['We have taken three mock tests this week.', 'We have given three mock tests this week.', 'We have written three mock tests this week.', 'We have attempted three mock tests this week.'] }, 'this week চলছে — present perfect।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Form: have / has + V3 in all four sentence types', bn: 'গঠন: have / has + V3 — হ্যাঁ, না, প্রশ্ন, WH' },
      minutes: 12,
      concepts: ['tense.present_perfect.form'],
      learn: 'গঠন: **কর্তা + have / has + V3**। I / we / you / they / বহুবচন → **have**; he / she / it / একজন → **has**। না-বাচক: **have not / has not** (haven\'t / hasn\'t) + V3। প্রশ্ন: **Have / Has + কর্তা + V3?** WH: **WH + have / has + কর্তা + V3?** V3 মানে past participle — written, gone, eaten, done।',
      why: '"He have finished", "She has wrote", "Did you have eaten?", "What you have done?" — present perfect-এর বেশিরভাগ ভুল আসলে have / has বাছাই আর V3 না জানার ভুল। অনিয়মিত ক্রিয়ার V3 মুখস্থ না থাকলে পুরো tense-টাই নড়বড়ে হয়ে যায়।',
      concept: `বাংলায় "-েছি / -েছে / -েছেন" ক্রিয়ার সঙ্গে জোড়া।

ইংরেজিতে দুটো টুকরো:
- **have / has** (কর্তা অনুযায়ী)
- **V3** (ক্রিয়ার তৃতীয় রূপ)

আমি করেছি → I **have done**
সে করেছে → She **has done**
তারা করেছে → They **have done**`,
      explain: `**চার রূপ (ক্রিয়া: write — wrote — written):**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + have / has + V3 | She **has written** the letter. |
| না-বাচক | কর্তা + have / has + **not** + V3 | She **has not written** the letter. |
| প্রশ্ন | **Have / Has** + কর্তা + V3? | **Has** she **written** the letter? |
| WH প্রশ্ন | WH + have / has + কর্তা + V3? | **Why has** she **written** the letter? |

**সংক্ষেপ:** I have → I've, he has → he's (প্রসঙ্গ দেখে বুঝতে হয়, he's = he is / he has), have not → haven't, has not → hasn't।

**ছোট উত্তর:** Have you eaten? — **Yes, I have.** / **No, I haven't.**

**জরুরি অনিয়মিত V3:**

| V1 | V2 | V3 |
|---|---|---|
| do | did | **done** |
| go | went | **gone** |
| see | saw | **seen** |
| eat | ate | **eaten** |
| write | wrote | **written** |
| take | took | **taken** |
| give | gave | **given** |
| break | broke | **broken** |
| come | came | **come** |
| begin | began | **begun** |

**have = আছে বনাম have + V3:** I **have** a bike (আছে, মূল ক্রিয়া)। I **have bought** a bike (কিনেছি, সাহায্যকারী)।

**কৌশল:** কর্তা একজন (he / she / it / নাম) হলে has, বাকি সবে have। have-এর পরে সবসময় V3 — V2 নয়। প্রশ্নে do / did লাগে না।

**মনে রাখার উপায়:** প্রতিদিন পাঁচটা অনিয়মিত ক্রিয়ার তিনটে রূপ জোরে পড়ো আর একটা করে নিজের বাক্য বানাও — এক মাসে পুরো তালিকা সহজেই মনে থাকবে।

**পরীক্ষার ফাঁদ:** কর্তা আর ক্রিয়ার মাঝে লম্বা অংশ থাকলে has / have বাছতে ভুল হয় — The price of vegetables **has** gone up (price একবচন, vegetables নয়)। আবার he's দেখে সবসময় he is ভেবো না: he's gone মানে he has gone, কারণ পরে V3 আছে। পরীক্ষায় সংক্ষেপ না লিখে পুরো রূপ লেখাই নিরাপদ, তাতে ভুল বোঝার সুযোগ থাকে না।

**অনুবাদের সময়:** "তুমি কি খেয়েছ?" — Have you eaten?; "সে কী করেছে?" — What has she done?; "আমি এখনো রিপোর্ট জমা দিইনি" — I have not submitted the report yet।`,
      rules: [
        { formula: 'I / we / you / they + have · he / she / it + has + V3', note: 'একজনের সঙ্গে has, বাকি সবার সঙ্গে have, তারপর V3।' },
        { formula: 'Have / Has + subject + V3? · WH + have / has + subject + V3?', note: 'প্রশ্নে have / has কর্তার আগে; do / did লাগে না।' },
      ],
      examples: [
        ex('সে চিঠিটা লিখেছে।', 'She has written the letter.', 'has + V3 — এই নিয়ম।'),
        ex('তারা এখনো আসেনি।', 'They have not come yet.', 'have not + V3 — এই নিয়ম।'),
        ex('তুমি কি খেয়েছ?', 'Have you eaten?', 'Have + কর্তা + V3।'),
        ex('সে কী করেছে?', 'What has she done?', 'WH + has + কর্তা + V3।'),
        ex('আমি একটা নতুন সাইকেল কিনেছি।', 'I have bought a new bicycle.', 'have + V3 — এই নিয়ম।'),
        ex('বাচ্চাটা কাপটা ভেঙে ফেলেছে।', 'The child has broken the cup.', 'break — broken — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'আমি এখনো রিপোর্ট জমা দিইনি।', en: 'I have not submitted the report yet.', note: 'have not + V3 — এই নিয়ম।' },
        { bn: 'সে কি ফর্মটা পূরণ করেছে?', en: 'Has she filled in the form?', note: 'Has + কর্তা + V3।' },
        { bn: 'ক্লাস শুরু হয়ে গেছে।', en: 'The class has begun.' },
        { bn: 'তুমি কোথায় আমার বইটা রেখেছ?', en: 'Where have you kept my book?' },
      ],
      rightWrong: [
        { wrong: 'He have finished his work.', right: 'He has finished his work.', why: 'he — has — এই নিয়ম।' },
        { wrong: 'She has wrote a poem.', right: 'She has written a poem.', why: 'has-এর পরে V3।' },
        { wrong: 'What you have done?', right: 'What have you done?', why: 'প্রশ্নে have কর্তার আগে।' },
      ],
      mistakes: [
        { title: 'have / has-এর পরে V2', body: '**has went, have saw, has took, have ate** — ভুল। V3: **has gone, have seen, has taken, have eaten**। অনিয়মিত ক্রিয়ার তালিকাটা মুখস্থ রাখো।' },
        { title: 'প্রশ্নে did মেশানো', body: '**Did you have eaten?** **Did she has gone?** — ভুল। present perfect-এ প্রশ্ন have / has দিয়ে: **Have you eaten? Has she gone?**' },
      ],
      realLife: 'অফিসে: **"Have you sent the notice?" — "Yes, I have."** আবেদনে: **"I have enclosed the required documents."** ফোনে: **"Has the parcel arrived?"**',
      revision: [
        'কর্তা + have / has + V3।',
        'একজন — has; বাকি — have।',
        'না-বাচক: have / has + not + V3।',
        'প্রশ্ন: Have / Has + কর্তা + V3? — did নয়।',
      ],
      items: [
        q('mcq', 1, 'tense.present_perfect.form', { prompt: { en: 'My brother ___ bought a new phone.', bn: 'ঠিক সাহায্যকারী বাছো।' }, options: ['have', 'has', 'had'], answer: 1, whyWrong: ['brother একজন।', null, 'এখানে বর্তমানের কথা।'] }, 'একজন — has।'),
        q('mcq', 1, 'tense.present_perfect.form', { prompt: { bn: '"go"-এর V3 কোনটি?' }, options: ['went', 'gone', 'goed'], answer: 1, whyWrong: ['went হল V2।', null, 'go অনিয়মিত।'] }, 'go — went — gone — এই নিয়ম।'),
        q('mcq', 2, 'tense.present_perfect.form', { prompt: { bn: '"তুমি কি খেয়েছ?" — কোনটি ঠিক?' }, options: ['Did you have eaten?', 'Have you eaten?', 'Have you ate?'], answer: 1, whyWrong: ['did মেশানো যায় না।', null, 'have-এর পরে V3।'] }, 'Have + কর্তা + V3।'),
        q('mcq', 2, 'tense.present_perfect.form', { prompt: { en: 'They have finished the work.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['They did not finished the work.', 'They have not finished the work.', 'They not have finished the work.'], answer: 1, whyWrong: ['present perfect-এ did নয়।', null, 'not বসে have-এর পরে।'] }, 'have not + V3 — এই নিয়ম।'),
        q('mcq', 3, 'tense.present_perfect.form', { prompt: { bn: '"সে কী করেছে?" — কোনটি ঠিক?' }, options: ['What she has done?', 'What has she done?', 'What has she did?'], answer: 1, whyWrong: ['has কর্তার আগে।', null, 'has-এর পরে V3 (done)।'] }, 'WH + has + কর্তা + V3।'),
        q('mcq', 3, 'tense.present_perfect.form', { prompt: { en: 'Have you seen my glasses?', bn: 'ঠিক ছোট উত্তর কোনটি?' }, options: ['No, I didn\'t.', 'No, I haven\'t.', 'No, I haven\'t seen.'], answer: 1, whyWrong: ['প্রশ্নে have — উত্তরেও have।', null, 'ছোট উত্তরে V3 থাকে না।'] }, 'Have you …? — No, I haven\'t — এই নিয়ম।'),
        q('fill', 1, 'tense.present_perfect.form', { prompt: { en: 'The child has ___ the cup. (break)', bn: '"বাচ্চাটা কাপটা ভেঙে ফেলেছে।"' }, accept: ['broken'] }, 'break — broken — এই নিয়ম।'),
        q('fill', 2, 'tense.present_perfect.form', { prompt: { en: '___ she filled in the form?', bn: '"সে কি ফর্মটা পূরণ করেছে?"' }, accept: ['Has'] }, 'একজন — Has।'),
        q('order', 2, 'tense.present_perfect.form', { prompt: { bn: 'সাজাও: "তুমি কোথায় আমার বইটা রেখেছ?"' }, answer: ['Where', 'have', 'you', 'kept', 'my', 'book?'] }, 'WH + have + কর্তা + V3।'),
        q('error', 2, 'tense.present_perfect.form', { prompt: TAP, segments: ['The students', 'has submitted', 'their projects.'], wrong: 1, fix: 'have submitted' }, 'students বহুবচন — have।'),
        q('error', 3, 'tense.present_perfect.form', { prompt: TAP, segments: ['My uncle', 'has took', 'a loan from the bank.'], wrong: 1, fix: 'has taken' }, 'take — taken — এই নিয়ম।'),
        q('translate', 2, 'tense.present_perfect.form', { prompt: { bn: 'ক্লাস শুরু হয়ে গেছে।' }, accept: ['The class has begun.', 'The class has started.', 'The class has already started.', 'The class has already begun.'] }, 'has + V3 — এই নিয়ম।'),
        q('translate', 3, 'tense.present_perfect.form', { prompt: { bn: 'আমি এখনো রিপোর্ট জমা দিইনি।' }, accept: ['I have not submitted the report yet.', 'I have not yet submitted the report.', 'I have not sent the report yet.'] }, 'have not + V3 + yet — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Already, yet, just, ever, never', bn: 'Already, yet, just, ever, never-এর ব্যবহার' },
      minutes: 12,
      concepts: ['tense.present_perfect.adverbs'],
      learn: 'পাঁচটা শব্দ present perfect-এর সবচেয়ে বড় সংকেত: **just** (এই মাত্র), **already** (ইতিমধ্যেই, আশার আগেই), **yet** (এখনো — না-বাচক আর প্রশ্নে, বাক্যের শেষে), **ever** (কখনো — প্রশ্নে), **never** (কখনো না)। just, already, ever, never বসে **have / has আর V3-এর মাঝে**; yet বসে **শেষে**।',
      why: '"I have finished already my work", "Have you yet finished?", "I have not ever seen" — শব্দগুলোর জায়গা আর কোনটা কোন বাক্যে চলে, সেটা না জানলে ভুল হয়। error spotting আর fill in the blanks-এ already / yet প্রায় প্রতি পরীক্ষায় আসে।',
      concept: `বাংলায় এগুলো ক্রিয়ার আগে বা পরে প্রায় যেকোনো জায়গায় বসে: "আমি **এই মাত্র** এসেছি", "আমি এসেছি **এই মাত্র**"।

ইংরেজিতে জায়গা নির্দিষ্ট:
- have **just** come
- have **already** eaten
- have **never** seen
- **Have** you **ever** seen …?
- haven't finished **yet** (শেষে)`,
      explain: `**পাঁচটা শব্দ:**

| শব্দ | মানে | কোথায় চলে | জায়গা | উদাহরণ |
|---|---|---|---|---|
| just | এই মাত্র | হ্যাঁ-বাচক | have + **just** + V3 | I **have just reached**. |
| already | ইতিমধ্যেই / আগেই | হ্যাঁ-বাচক (অবাক প্রশ্নেও) | have + **already** + V3 | She **has already left**. |
| yet | এখনো (না) / এর মধ্যে | না-বাচক, প্রশ্ন | বাক্যের **শেষে** | I **haven't eaten yet**. **Has** he **come yet**? |
| ever | কখনো | প্রশ্ন | have + কর্তা + **ever** + V3 | **Have** you **ever seen** snow? |
| never | কখনো না | হ্যাঁ-বাচক গঠনে (নিজেই না) | have + **never** + V3 | I **have never seen** snow. |

**already বনাম yet:**
- হ্যাঁ: The bus **has already left**. (আশার আগেই)
- না: The bus **has not left yet**. (এখনো ছাড়েনি)
- প্রশ্ন: **Has** the bus **left yet**? (এর মধ্যে ছেড়েছে কি?)

**never-এর সঙ্গে not নয়:** ✗ I have not never seen → ✓ I **have never seen** / I **have not ever seen**।

**অন্য সংকেত:** so far (এখন পর্যন্ত), till now, up to now, recently, lately, once, twice, many times — সবই present perfect-এর সঙ্গে চলে। **This is the first time** + present perfect: This is the first time I **have visited** Kolkata।

**কৌশল:** just / already / ever / never → have আর V3-এর মাঝে; yet → একদম শেষে; never থাকলে আর not নয়।

**পরীক্ষার ফাঁদ:** fill in the blanks-এ already আর yet পাশাপাশি বিকল্প হিসেবে দেওয়া থাকে — বাক্য হ্যাঁ-বাচক হলে already, না-বাচক বা প্রশ্ন হলে yet।

**অনুবাদের সময়:** "আমি এই মাত্র পৌঁছেছি" — I have just reached; "তুমি কি কখনো বরফ দেখেছ?" — Have you ever seen snow?; "ট্রেন এখনো আসেনি" — The train has not arrived yet।`,
      rules: [
        { formula: 'have + just / already / ever / never + V3', note: 'just, already, ever, never — have আর V3-এর মাঝে।' },
        { formula: 'have not + V3 … yet · Have … V3 … yet?', note: 'yet — না-বাচক আর প্রশ্নে, বাক্যের শেষে।' },
      ],
      examples: [
        ex('আমি এই মাত্র পৌঁছেছি।', 'I have just reached.', 'just — মাঝে।'),
        ex('বাসটা আগেই ছেড়ে দিয়েছে।', 'The bus has already left.', 'already — মাঝে।'),
        ex('আমি এখনো খাইনি।', 'I have not eaten yet.', 'yet — শেষে।'),
        ex('তুমি কি কখনো বরফ দেখেছ?', 'Have you ever seen snow?', 'ever — প্রশ্নে।'),
        ex('আমি কখনো বরফ দেখিনি।', 'I have never seen snow.', 'never — not ছাড়া।'),
        ex('এই প্রথম আমি কলকাতায় এলাম।', 'This is the first time I have visited Kolkata.', 'first time + present perfect — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'ট্রেন এখনো আসেনি।', en: 'The train has not arrived yet.', note: 'yet — শেষে।' },
        { bn: 'সে ইতিমধ্যেই টাকা জমা দিয়েছে।', en: 'He has already deposited the money.', note: 'already — মাঝে।' },
        { bn: 'তুমি কি কখনো সমুদ্র দেখেছ?', en: 'Have you ever seen the sea?' },
        { bn: 'এখন পর্যন্ত আমরা দশটা অধ্যায় শেষ করেছি।', en: 'We have finished ten chapters so far.' },
      ],
      rightWrong: [
        { wrong: 'I have finished already my work.', right: 'I have already finished my work.', why: 'already — have আর V3-এর মাঝে।' },
        { wrong: 'Have you yet finished?', right: 'Have you finished yet?', why: 'yet — শেষে।' },
        { wrong: 'I have not never seen a tiger.', right: 'I have never seen a tiger.', why: 'never-এর সঙ্গে not নয়।' },
      ],
      mistakes: [
        { title: 'হ্যাঁ-বাচকে yet', body: '**I have finished yet** — ভুল। হ্যাঁ-বাচকে **already**: I have **already** finished। yet শুধু না-বাচক আর প্রশ্নে।' },
        { title: 'just / already-র সঙ্গে past indefinite মেশানো সাধারণ নয়', body: 'ব্রিটিশ রীতিতে (আমাদের পরীক্ষায়) **I just reached** না লিখে **I have just reached** লেখো। just, already, yet, ever, never দেখলে present perfect ধরে নাও।' },
      ],
      realLife: 'ফোনে: **"I have just left home. I\'ll be there in half an hour."** অফিসে: **"Has the salary come yet?" — "Not yet."** ইন্টারভিউয়ে: **"Have you ever worked in a team?"**',
      revision: [
        'just, already, ever, never — have আর V3-এর মাঝে।',
        'yet — না-বাচক আর প্রশ্নে, শেষে।',
        'already — হ্যাঁ-বাচকে; yet — না / প্রশ্নে।',
        'never থাকলে not নয়।',
      ],
      items: [
        q('mcq', 1, 'tense.present_perfect.adverbs', { prompt: { en: 'I have ___ reached the station.', bn: '"আমি এই মাত্র স্টেশনে পৌঁছেছি।"' }, options: ['yet', 'just', 'ever'], answer: 1, whyWrong: ['yet হ্যাঁ-বাচকে নয়।', null, 'ever প্রশ্নে।'] }, 'এই মাত্র — just।'),
        q('mcq', 1, 'tense.present_perfect.adverbs', { prompt: { en: 'Have you ___ seen a tiger?', bn: '"তুমি কি কখনো বাঘ দেখেছ?"' }, options: ['ever', 'never', 'yet'], answer: 0, whyWrong: [null, 'প্রশ্নে never নয়।', 'yet শেষে বসে।'] }, 'প্রশ্নে কখনো — ever।'),
        q('mcq', 2, 'tense.present_perfect.adverbs', { prompt: { en: 'The results have not been published ___.', bn: '"ফল এখনো বেরোয়নি।"' }, options: ['already', 'yet', 'just'], answer: 1, whyWrong: ['না-বাচকে already নয়।', null, 'এই মাত্র নয়, এখনো।'] }, 'না-বাচক — yet শেষে।'),
        q('mcq', 2, 'tense.present_perfect.adverbs', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['She has finished already her homework.', 'She has already finished her homework.', 'She already has finish her homework.'], answer: 1, whyWrong: ['already — মাঝে।', null, 'has-এর পরে V3।'] }, 'already — has আর V3-এর মাঝে।'),
        q('mcq', 3, 'tense.present_perfect.adverbs', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I have not never been to Puri.', 'I have never been to Puri.', 'I never have been to Puri.'], answer: 1, whyWrong: ['never-এর সঙ্গে not নয়।', null, 'never বসে have-এর পরে।'] }, 'have + never + V3 — এই নিয়ম।'),
        q('mcq', 3, 'tense.present_perfect.adverbs', { prompt: { en: 'This is the first time I ___ a flight.', bn: '"এই প্রথম আমি প্লেনে উঠলাম।"' }, options: ['take', 'have taken', 'am taking'], answer: 1, whyWrong: ['first time-এর পরে present perfect।', null, 'first time-এর পরে present perfect।'] }, 'This is the first time + present perfect — এই নিয়ম।'),
        q('fill', 1, 'tense.present_perfect.adverbs', { prompt: { en: 'I have ___ seen snow.', bn: '"আমি কখনো বরফ দেখিনি।"' }, accept: ['never'] }, 'কখনো না — never।'),
        q('fill', 2, 'tense.present_perfect.adverbs', { prompt: { en: 'Has the bus left ___?', bn: '"বাসটা কি এর মধ্যে ছেড়ে দিয়েছে?"' }, accept: ['yet', 'already'] }, 'প্রশ্নে শেষে — yet।'),
        q('error', 2, 'tense.present_perfect.adverbs', { prompt: TAP, segments: ['Have you', 'yet completed', 'the form?'], wrong: 1, fix: 'completed the form yet' }, 'yet — শেষে।'),
        q('error', 3, 'tense.present_perfect.adverbs', { prompt: TAP, segments: ['We have', 'finished the syllabus', 'yet.'], wrong: 2, fix: 'already' }, 'হ্যাঁ-বাচকে already।'),
        q('order', 2, 'tense.present_perfect.adverbs', { prompt: { bn: 'সাজাও: "সে ইতিমধ্যেই টাকা জমা দিয়েছে।"' }, answer: ['He', 'has', 'already', 'deposited', 'the', 'money.'] }, 'already — মাঝে।'),
        q('translate', 2, 'tense.present_perfect.adverbs', { prompt: { bn: 'তুমি কি কখনো সমুদ্র দেখেছ?' }, accept: ['Have you ever seen the sea?', 'Have you ever seen a sea?', 'Have you ever seen the ocean?'] }, 'প্রশ্নে ever।'),
        q('translate', 3, 'tense.present_perfect.adverbs', { prompt: { bn: 'এখন পর্যন্ত আমরা দশটা অধ্যায় শেষ করেছি।' }, accept: ['We have finished ten chapters so far.', 'We have completed ten chapters so far.', 'So far we have finished ten chapters.', 'So far we have completed ten chapters.', 'We have finished ten chapters till now.', 'We have completed ten chapters till now.'] }, 'so far — present perfect — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Since or for', bn: 'Since না for' },
      minutes: 12,
      concepts: ['tense.since_for'],
      learn: 'যে কাজ বা অবস্থা **অতীতে শুরু হয়ে এখনো চলছে**, তার সঙ্গে since / for বসে, আর tense হয় present perfect (বা perfect continuous)। **since** + সময়ের **শুরুর বিন্দু** (since Monday, since 2015, since morning, since I was a child); **for** + সময়ের **দৈর্ঘ্য** (for three days, for ten years, for a long time)।',
      why: 'since আর for-এর গোলমাল পরীক্ষার সবচেয়ে পুরোনো প্রশ্নগুলোর একটা। তার সঙ্গে আরেকটা ফাঁদ — "I am living here since 2015" বা "I know him for years" — since / for থাকলেও tense ভুল। দুটো একসঙ্গে শিখলে দুটো ভুলই এড়ানো যায়।',
      concept: `বাংলায় দুটোই "থেকে / ধরে":
- "২০১৫ **থেকে**" → **since** 2015 (শুরুর বিন্দু)
- "দশ বছর **ধরে**" → **for** ten years (দৈর্ঘ্য)

সহজ পরীক্ষা: "কবে থেকে?" — উত্তরে since; "কতদিন ধরে?" — উত্তরে for।`,
      explain: `**since বনাম for:**

| since — শুরুর বিন্দু (কবে থেকে) | for — দৈর্ঘ্য (কতদিন ধরে) |
|---|---|
| since Monday | for three days |
| since 2015 | for ten years |
| since morning | for two hours |
| since January | for a long time |
| since my childhood | for ages |
| since 10 o'clock | for half an hour |
| since I joined the office | for a week |

**tense — present perfect, present নয়:**
- ✗ I **live** here since 2015. → ✓ I **have lived** here since 2015.
- ✗ I **know** him for ten years. → ✓ I **have known** him for ten years.
- ✗ She **is working** here for five years. → ✓ She **has been working** here for five years. (L2-05)

**since + clause:** since-এর পরে পুরো বাক্য এলে সেটা সাধারণত past indefinite: I **have lived** in Kolkata **since I got** this job।

**It is … since:** **It is (has been) two years since** I last met him. (শেষ দেখা দু'বছর আগে)

**for সব tense-এ চলে, since মূলত perfect-এ:** I lived in Delhi **for** two years (তারপর চলে এসেছি — past)। কিন্তু since সাধারণত perfect tense চায়।

**কৌশল:** "থেকে / ধরে"-র পরের শব্দ দেখো — তারিখ, সাল, বার, ঘটনা হলে since; সংখ্যা + সময়ের একক (দিন, বছর, ঘণ্টা) হলে for। তারপর ক্রিয়া present perfect করো।

**মনে রাখার উপায়:** since-এর পরে একটা বিন্দু, for-এর পরে একটা লম্বা দাগ কল্পনা করো।

**পরীক্ষার ফাঁদ:** "since last three years", "for the last Monday" — দুটোই ভুল। for the last three years ঠিক (দৈর্ঘ্য), since last Monday ঠিক (শুরুর বিন্দু)। আর from দিয়ে since-এর কাজ চালানো যায় না: ✗ I have lived here from 2015।

**অনুবাদের সময়:** "আমি তিন বছর ধরে ওকে চিনি" — I have known him for three years; "সোমবার থেকে বৃষ্টি নেই" — It has not rained since Monday; "ছোটবেলা থেকে আমি গান ভালোবাসি" — I have loved music since my childhood।`,
      rules: [
        { formula: 'since + starting point (since 2015, since Monday)', note: 'কবে থেকে — since।' },
        { formula: 'for + length of time (for ten years) · tense: have / has + V3', note: 'কতদিন ধরে — for; দুটোর সঙ্গেই present perfect।' },
      ],
      examples: [
        ex('আমি ২০১৫ থেকে এখানে থাকি।', 'I have lived here since 2015.', 'since + সাল।'),
        ex('আমি দশ বছর ধরে ওকে চিনি।', 'I have known him for ten years.', 'for + দৈর্ঘ্য।'),
        ex('সোমবার থেকে বৃষ্টি হয়নি।', 'It has not rained since Monday.', 'since + বার।'),
        ex('আমরা দু\'ঘণ্টা ধরে এখানে আছি।', 'We have been here for two hours.', 'for + দৈর্ঘ্য।'),
        ex('চাকরি পাওয়ার পর থেকে আমি কলকাতায় আছি।', 'I have lived in Kolkata since I got this job.', 'since + clause (অতীত)।'),
        ex('শেষ দেখা হয়েছে দু\'বছর হয়ে গেল।', 'It has been two years since I last met him.', 'It has been … since — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'আমি তিন বছর ধরে ওকে চিনি।', en: 'I have known him for three years.', note: 'for + দৈর্ঘ্য।' },
        { bn: 'ছোটবেলা থেকে আমি গান ভালোবাসি।', en: 'I have loved music since my childhood.', note: 'since + শুরুর বিন্দু।' },
        { bn: 'সে জানুয়ারি থেকে অফিসে আসেনি।', en: 'He has not come to the office since January.' },
        { bn: 'আমরা অনেক দিন ধরে এই পাড়ায় আছি।', en: 'We have lived in this locality for a long time.' },
      ],
      rightWrong: [
        { wrong: 'I have known him since ten years.', right: 'I have known him for ten years.', why: 'দৈর্ঘ্য — for।' },
        { wrong: 'She has been ill for Monday.', right: 'She has been ill since Monday.', why: 'শুরুর বিন্দু — since।' },
        { wrong: 'I live here since 2015.', right: 'I have lived here since 2015.', why: 'since থাকলে present perfect।' },
      ],
      mistakes: [
        { title: 'since + দৈর্ঘ্য', body: '**since two years, since three months** — ভুল। সংখ্যা + সময়ের একক মানে দৈর্ঘ্য: **for two years, for three months**।' },
        { title: 'since / for-এর সঙ্গে present indefinite বা continuous', body: '**I know her for years. He is ill since Sunday.** — ভুল। **I have known her for years. He has been ill since Sunday.**' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"I have been a member of the NCC since 2019."** ডাক্তারকে: **"I have had a fever for three days."** অফিসে: **"The machine has not worked since last Friday."**',
      revision: [
        'since — কবে থেকে (শুরুর বিন্দু)।',
        'for — কতদিন ধরে (দৈর্ঘ্য)।',
        'দুটোর সঙ্গেই present perfect।',
        'since + clause — clause-টা অতীতে।',
      ],
      items: [
        q('mcq', 1, 'tense.since_for', { prompt: { en: 'I have lived here ___ 2016.', bn: 'since না for?' }, options: ['for', 'since', 'from'], answer: 1, whyWrong: ['2016 শুরুর বিন্দু।', null, 'perfect tense-এ from নয়।'] }, 'সাল — since।'),
        q('mcq', 1, 'tense.since_for', { prompt: { en: 'She has worked here ___ five years.', bn: 'since না for?' }, options: ['for', 'since', 'from'], answer: 0, whyWrong: [null, 'পাঁচ বছর দৈর্ঘ্য।', 'perfect tense-এ from নয়।'] }, 'দৈর্ঘ্য — for।'),
        q('mcq', 2, 'tense.since_for', { prompt: { en: 'We have not met ___ last Puja.', bn: 'since না for?' }, options: ['for', 'since', 'during'], answer: 1, whyWrong: ['last Puja শুরুর বিন্দু।', null, 'during এখানে মানে মেলে না।'] }, 'ঘটনা — since।'),
        q('mcq', 2, 'tense.since_for', { prompt: { bn: '"আমি ওকে দশ বছর ধরে চিনি।" — কোনটি ঠিক?' }, options: ['I know him for ten years.', 'I have known him for ten years.', 'I am knowing him since ten years.'], answer: 1, whyWrong: ['for থাকলে present perfect।', null, 'know — -ing নয়, আর since নয় for।'] }, 'have known + for — এই নিয়ম।'),
        q('mcq', 3, 'tense.since_for', { prompt: { en: 'I have lived in Asansol since I ___ this job.', bn: 'ঠিক রূপ বাছো (get)।' }, options: ['have got', 'got', 'get'], answer: 1, whyWrong: ['since-এর পরের clause অতীতে।', null, 'since-এর পরের clause অতীতে।'] }, 'since + clause — past indefinite — এই নিয়ম।'),
        q('mcq', 3, 'tense.since_for', { prompt: { bn: '"শেষবার তাকে দেখেছি তিন বছর হল।" — কোনটি ঠিক?' }, options: ['It has been three years since I last saw him.', 'It is three years for I last saw him.', 'It has been since three years I saw him.'], answer: 0, whyWrong: [null, 'for নয়, since।', 'শব্দক্রম ভুল।'] }, 'It has been … since — এই নিয়ম।'),
        q('fill', 1, 'tense.since_for', { prompt: { en: 'He has been ill ___ Sunday.', bn: '"রবিবার থেকে সে অসুস্থ।"' }, accept: ['since'] }, 'বার — since।'),
        q('fill', 2, 'tense.since_for', { prompt: { en: 'I have had a fever ___ three days.', bn: '"তিন দিন ধরে আমার জ্বর।"' }, accept: ['for'] }, 'দৈর্ঘ্য — for।'),
        q('error', 2, 'tense.since_for', { prompt: TAP, segments: ['I have waited', 'since two hours', 'for the doctor.'], wrong: 1, fix: 'for two hours' }, 'দৈর্ঘ্য — for।'),
        q('error', 3, 'tense.since_for', { prompt: TAP, segments: ['My grandfather', 'lives in this house', 'since 1975.'], wrong: 1, fix: 'has lived in this house' }, 'since — present perfect — এই নিয়ম।'),
        q('correct', 2, 'tense.since_for', { prompt: { en: 'I live here since 2015.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I have lived here since 2015.', 'I have been living here since 2015.'] }, 'since — present perfect — এই নিয়ম।'),
        q('translate', 2, 'tense.since_for', { prompt: { bn: 'আমি তিন বছর ধরে ওকে চিনি।' }, accept: ['I have known him for three years.', 'I have known her for three years.'] }, 'for + have known — এই নিয়ম।'),
        q('translate', 3, 'tense.since_for', { prompt: { bn: 'সে জানুয়ারি থেকে অফিসে আসেনি।' }, accept: ['He has not come to the office since January.', 'She has not come to the office since January.', 'He has not come to office since January.', 'She has not come to office since January.'] }, 'since + has not + V3 — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Present perfect or past indefinite', bn: 'Present Perfect না Past Indefinite' },
      minutes: 14,
      concepts: ['tense.present_perfect_vs_past'],
      learn: 'দুটোই অতীতের কাজ বলে, পার্থক্য **সময়ের উল্লেখে**: অতীতের **নির্দিষ্ট, শেষ হয়ে যাওয়া সময়** (yesterday, last year, in 2020, two days ago, When …?) থাকলে **past indefinite**; সময় বলা নেই, বা সময়টা **এখনো চলছে** (today, this week, ever, just, since) থাকলে **present perfect**।',
      why: 'বাংলায় "করেছি" দুটো জায়গাতেই বলি — "আমি কাল খেয়েছি", "আমি এই মাত্র খেয়েছি"। তাই অনুবাদে "I have eaten yesterday" জাতীয় ভুল খুব সাধারণ। পরীক্ষার error spotting-এ এই জোড়টা প্রায় নিশ্চিতভাবে আসে।',
      concept: `বাংলা "খেয়েছি" দুই রকম:
- "আমি **এই মাত্র** খেয়েছি" → I **have** just **eaten** (সময় এখনকার সঙ্গে জোড়া)
- "আমি **কাল রাতে** খেয়েছি" → I **ate** last night (সময় শেষ, অতীতে আটকে)

নিয়ম একটাই: অতীতের নির্দিষ্ট সময় বলা থাকলে present perfect **বসবে না**।`,
      explain: `**সংকেত শব্দ:**

| past indefinite (V2) | present perfect (have / has + V3) |
|---|---|
| yesterday | today (দিন এখনো চলছে) |
| last week / month / year | this week / month / year |
| in 2020, on Monday | ever, never |
| two days ago | just, already, yet |
| When …? | since, for (এখনো চলছে) |
| then, at that time | so far, till now, recently |

**জোড়ায় জোড়ায়:**
- I **lost** my key yesterday. — I **have lost** my key. (এখনো পাইনি)
- She **visited** Puri last year. — She **has visited** Puri three times.
- **When did** you **come**? — **Have** you **come** alone?
- He **worked** here for two years (এখন আর নেই)। — He **has worked** here for two years (এখনো আছে)।

**ago বনাম since / for:** ago শুধু past indefinite-এ: I joined **two years ago** — I **have worked** here **for two years**।

**When দিয়ে প্রশ্ন:** When-এর প্রশ্নে present perfect নয়: ✗ When have you come? → ✓ **When did** you come?

**গল্প বলার সময়:** প্রথম বাক্য present perfect দিয়ে খবর, তারপর বিস্তারিত past দিয়ে: I **have lost** my phone. I **left** it in the bus this morning.

**কৌশল:** বাক্যে অতীতের নির্দিষ্ট সময়ের শব্দ খোঁজো। পেলে V2; না পেলে বা চলমান সময় (today, this week) পেলে have / has + V3।

**মনে রাখার উপায়:** সময়ের শব্দটা কি ঘড়ি বা ক্যালেন্ডারে দাগ দিয়ে দেখানো যায়? তাহলে past indefinite।

**পরীক্ষার ফাঁদ:** বাক্যে just now থাকলে past indefinite — I came just now; কিন্তু just থাকলে present perfect — I have just come। দুটো আলাদা, মনে রেখো।

**অনুবাদের সময়:** "তুমি কবে এলে?" — When did you come?; "আমি আজ তিনটে ক্লাস করেছি" — I have attended three classes today; "আমি গত বছর স্নাতক হয়েছি" — I graduated last year।`,
      rules: [
        { formula: 'yesterday / last … / ago / in 2020 / When …? → V2', note: 'অতীতের নির্দিষ্ট সময় — past indefinite।' },
        { formula: 'no time / today / this week / ever / just / since → have / has + V3', note: 'সময় বলা নেই বা এখনো চলছে — present perfect।' },
      ],
      examples: [
        ex('আমি কাল চাবি হারিয়েছি।', 'I lost my key yesterday.', 'yesterday — V2 — এই নিয়ম।'),
        ex('আমি চাবি হারিয়ে ফেলেছি।', 'I have lost my key.', 'সময় নেই, ফল এখন।'),
        ex('তুমি কবে এলে?', 'When did you come?', 'When — past — এই নিয়ম।'),
        ex('আমি আজ তিনটে ক্লাস করেছি।', 'I have attended three classes today.', 'today — চলছে।'),
        ex('আমি দু\'বছর আগে যোগ দিয়েছি।', 'I joined two years ago.', 'ago — past — এই নিয়ম।'),
        ex('আমি দু\'বছর ধরে এখানে কাজ করছি।', 'I have worked here for two years.', 'এখনো আছি — present perfect।'),
      ],
      translate: [
        { bn: 'আমি গত বছর স্নাতক হয়েছি।', en: 'I graduated last year.', note: 'last year — past — এই নিয়ম।' },
        { bn: 'তুমি কবে এই চাকরিতে যোগ দিলে?', en: 'When did you join this job?', note: 'When — past — এই নিয়ম।' },
        { bn: 'আমি এই মাসে দুটো বই পড়েছি।', en: 'I have read two books this month.' },
        { bn: 'সে তিন দিন আগে ফোন করেছিল।', en: 'He called three days ago.' },
      ],
      rightWrong: [
        { wrong: 'I have graduated in 2022.', right: 'I graduated in 2022.', why: 'in 2022 — past indefinite — এই নিয়ম।' },
        { wrong: 'When have you come?', right: 'When did you come?', why: 'When — past indefinite — এই নিয়ম।' },
        { wrong: 'He has called me two days ago.', right: 'He called me two days ago.', why: 'ago — past indefinite — এই নিয়ম।' },
      ],
      mistakes: [
        { title: '"করেছি" দেখেই have + V3', body: '"আমি কাল ওকে দেখেছি" → **I have seen him yesterday** — ভুল। yesterday থাকায়: **I saw him yesterday.** বাংলার শেষাংশ নয়, সময়ের শব্দ দেখো।' },
        { title: 'When-এর প্রশ্নে present perfect', body: '**When have you reached? When has the train left?** — ভুল। When মানেই নির্দিষ্ট সময় জানতে চাওয়া: **When did you reach? When did the train leave?**' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"I graduated in 2021. Since then, I have worked as a data entry operator."** অফিসে: **"I have sent the mail. I sent it at ten."** ফোনে: **"When did you leave home?"**',
      revision: [
        'নির্দিষ্ট অতীত সময় — past indefinite (V2)।',
        'সময় নেই / চলমান সময় — present perfect।',
        'ago আর When — শুধু past indefinite।',
        'খবর present perfect, বিস্তারিত past।',
      ],
      items: [
        q('mcq', 1, 'tense.present_perfect_vs_past', { prompt: { en: 'I ___ him yesterday.', bn: '"আমি কাল ওকে দেখেছি।"' }, options: ['have seen', 'saw', 'have saw'], answer: 1, whyWrong: ['yesterday — present perfect নয়।', null, 'have-এর পরে V3, আর yesterday-তে past।'] }, 'yesterday — V2 — এই নিয়ম।'),
        q('mcq', 1, 'tense.present_perfect_vs_past', { prompt: { en: 'I ___ three classes today.', bn: '"আমি আজ তিনটে ক্লাস করেছি।"' }, options: ['have attended', 'attend', 'am attended'], answer: 0, whyWrong: [null, 'এটা অভ্যাস নয়।', 'am + V3 এখানে ভুল গঠন।'] }, 'today চলছে — present perfect।'),
        q('mcq', 2, 'tense.present_perfect_vs_past', { prompt: { bn: '"তুমি কবে এলে?" — কোনটি ঠিক?' }, options: ['When have you come?', 'When did you come?', 'When you came?'], answer: 1, whyWrong: ['When — present perfect নয়।', null, 'প্রশ্নে did লাগবে।'] }, 'When — did + V1 — এই নিয়ম।'),
        q('mcq', 2, 'tense.present_perfect_vs_past', { prompt: { en: 'He ___ me two days ago.', bn: 'ঠিক রূপ বাছো (call)।' }, options: ['has called', 'called', 'has been calling'], answer: 1, whyWrong: ['ago — present perfect নয়।', null, 'ago — past indefinite — এই নিয়ম।'] }, 'ago — V2 — এই নিয়ম।'),
        q('mcq', 3, 'tense.present_perfect_vs_past', { prompt: { bn: 'কোন জোড়াটি ঠিক?' }, options: ['I have lost my phone. I left it in the bus.', 'I lost my phone. I have left it in the bus this morning.', 'I have lost my phone. I have left it in the bus this morning.'], answer: 0, whyWrong: [null, 'this morning (শেষ) — past।', 'বিস্তারিত সময়সহ — past।'] }, 'খবর present perfect, বিস্তারিত past।'),
        q('mcq', 3, 'tense.present_perfect_vs_past', { prompt: { bn: '"সে দু\'বছর এখানে কাজ করেছিল, তারপর চলে গেছে।" — প্রথম অংশ কোনটি?' }, options: ['He has worked here for two years', 'He worked here for two years', 'He works here for two years'], answer: 1, whyWrong: ['এখন আর নেই — present perfect নয়।', null, 'অতীতের কথা।'] }, 'এখন আর নেই — past indefinite।'),
        q('fill', 1, 'tense.present_perfect_vs_past', { prompt: { en: 'I ___ last year.', bn: '"আমি গত বছর স্নাতক হয়েছি।" (graduate)' }, accept: ['graduated'] }, 'last year — V2 — এই নিয়ম।'),
        q('fill', 2, 'tense.present_perfect_vs_past', { prompt: { en: 'I have ___ two books this month.', bn: '"আমি এই মাসে দুটো বই পড়েছি।" (read)' }, accept: ['read', 'finished'] }, 'this month — have + V3 — এই নিয়ম।'),
        q('error', 2, 'tense.present_perfect_vs_past', { prompt: TAP, segments: ['The principal', 'has left', 'an hour ago.'], wrong: 1, fix: 'left' }, 'ago — V2 — এই নিয়ম।'),
        q('error', 3, 'tense.present_perfect_vs_past', { prompt: TAP, segments: ['When', 'has the train left', 'the station?'], wrong: 1, fix: 'did the train leave' }, 'When — did + V1 — এই নিয়ম।'),
        q('correct', 2, 'tense.present_perfect_vs_past', { prompt: { en: 'I have graduated in 2022.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I graduated in 2022.'] }, 'in 2022 — V2 — এই নিয়ম।'),
        q('translate', 2, 'tense.present_perfect_vs_past', { prompt: { bn: 'সে তিন দিন আগে ফোন করেছিল।' }, accept: ['He called three days ago.', 'She called three days ago.', 'He phoned three days ago.', 'She phoned three days ago.', 'He called me three days ago.', 'She called me three days ago.'] }, 'ago — V2 — এই নিয়ম।'),
        q('translate', 3, 'tense.present_perfect_vs_past', { prompt: { bn: 'তুমি কবে এই চাকরিতে যোগ দিলে?' }, accept: ['When did you join this job?', 'When did you join this post?', 'When did you join this office?'] }, 'When — did + V1 — এই নিয়ম।'),
      ],
    }),
  ],
};
