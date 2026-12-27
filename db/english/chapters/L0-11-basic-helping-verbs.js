'use strict';

/**
 * L0-11 Basic Helping Verbs. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: am / is / are / was / were, have / has / had, do / does / did, and helping verb vs main verb (the same
 * word doing both jobs). Tense-by-tense use → L2; modals → L2.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L0-11-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L0-11',
  level: 0,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'তিন দল সাহায্যকারী ক্রিয়া — am / is / are / was / were, have / has / had, do / does / did — কোন কর্তার সঙ্গে কোনটা, আর একই শব্দ কখন মূল ক্রিয়া, কখন সাহায্যকারী।',
    en: 'Am/is/are/was/were, have/has/had, do/does/did, and helping verb vs main verb.',
  },
  prerequisites: ['L0-10'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Am, is, are, was, were', bn: 'Am, is, are, was, were-এর ব্যবহার' },
      minutes: 12,
      concepts: ['aux.be_forms'],
      learn: 'L0-06-এ am / is / are শিখেছ। এবার তাদের **অতীত রূপ**: **was** আর **were**। এই পাঠে পাঁচটা রূপই একসঙ্গে — কোন কর্তার সঙ্গে কোনটা, বর্তমানে আর অতীতে।',
      why: 'বাংলায় "আমি খুশি" আর "আমি খুশি ছিলাম" — "ছিলাম" যোগ হলেই অতীত। ইংরেজিতে am → was, are → were। **"They was", "I were", "He were"** — এই ভুলগুলো কথায় আর লেখায় খুব হয়, আর পরীক্ষার subject-verb agreement প্রশ্নের গোড়া এটাই।',
      concept: `বর্তমান: "আমি ক্লান্ত।" → I **am** tired.
অতীত: "আমি ক্লান্ত **ছিলাম**।" → I **was** tired.

বর্তমান: "তারা বাড়িতে।" → They **are** at home.
অতীত: "তারা বাড়িতে **ছিল**।" → They **were** at home.

বাংলার "ছিলাম, ছিলে, ছিল" — ইংরেজিতে শুধু দুটো শব্দ: was আর were।`,
      explain: `**টেবিল:**

| কর্তা | বর্তমান | অতীত |
|---|---|---|
| **I** | am | **was** |
| **he, she, it**, একজন / একটা | is | **was** |
| **we, you, they**, অনেকে | are | **were** |

**মনে রাখার সূত্র:** am আর is — দুটোরই অতীত **was**; are-এর অতীত **were**।

**কোথায় কোথায় লাগে:**
- পরিচয় / অবস্থা: She **was** a teacher. We **were** happy.
- জায়গা: I **was** at home yesterday.
- আছে / ছিল: There **is** a pen. There **was** a pen. There **were** two pens.

**না-বাচক:** পরে **not** বসাও: I **was not** (wasn't) late. They **were not** (weren't) there.

**প্রশ্ন:** কর্তার আগে নিয়ে যাও: **Was** he at home? **Were** you tired?

**সাবধান — you:** একজনকে বললেও you-এর সঙ্গে সবসময় are / were: You **were** right. (✗ You was)

**বাংলা থেকে অনুবাদে:** প্রথমে দেখো বাক্যটা বর্তমান না অতীত ("ছিল / ছিলাম" আছে কি না)। তারপর কর্তা দেখো — একজন না অনেকে। এই দুই প্রশ্নের উত্তরেই ঠিক রূপ বেরিয়ে আসবে। "গতকাল, গত বছর, আগে" — এই শব্দগুলো দেখলে প্রায় নিশ্চিত অতীত। দুটো নাম and দিয়ে জোড়া থাকলে (Rina and Mou) তারা অনেকে — were। প্রতিদিন গতকালের কথা তিন-চারটে বাক্যে লেখো — এতে was / were পাকা হবে।`,
      rules: [
        { formula: 'I / he / she / it → was · we / you / they → were', note: 'অতীতে একজন হলে was, অনেকে বা you হলে were।' },
        { formula: 'am, is → was · are → were', note: 'বর্তমান থেকে অতীত: am আর is হয় was, are হয় were।' },
      ],
      examples: [
        ex('আমি কাল অসুস্থ ছিলাম।', 'I was ill yesterday.', 'I (আমি) — was।'),
        ex('সে একজন শিক্ষক ছিল।', 'He was a teacher.', 'he (সে, একজন) — was।'),
        ex('তারা খুশি ছিল।', 'They were happy.', 'they (তারা, অনেকে) — were।'),
        ex('তুমি ঠিক ছিলে।', 'You were right.', 'you — সবসময় were।'),
        ex('টেবিলে দুটো বই ছিল।', 'There were two books on the table.', 'দুটো বই — were।'),
        ex('তুমি কি কাল বাড়িতে ছিলে?', 'Were you at home yesterday?', 'প্রশ্নে were আগে।'),
      ],
      translate: [
        { bn: 'আমরা দিঘায় ছিলাম।', en: 'We were in Digha.', note: 'we (আমরা) — were।' },
        { bn: 'আবহাওয়া ভালো ছিল।', en: 'The weather was good.' },
        { bn: 'সে কাল স্কুলে ছিল না।', en: 'She was not at school yesterday.', note: 'না-বাচক — was not।' },
        { bn: 'তুমি কি ক্লান্ত ছিলে?', en: 'Were you tired?' },
      ],
      rightWrong: [
        { wrong: 'They was at the station.', right: 'They were at the station.', why: 'they (তারা, অনেকে) — were।' },
        { wrong: 'I were very hungry.', right: 'I was very hungry.', why: 'I (আমি) — was।' },
        { wrong: 'You was right.', right: 'You were right.', why: 'you-এর সঙ্গে সবসময় were।' },
      ],
      mistakes: [
        { title: 'they / we-এর সঙ্গে was', body: 'কথ্য ভাষায় **"they was", "we was"** শোনা যায় — লেখায় ভুল। অনেকে হলে **were**: They were, We were।' },
        { title: 'একজন you-কে was', body: 'একজনকে বলছ বলে **"You was late"** — ভুল। you একজন হোক বা অনেকে, সবসময় **were**।' },
      ],
      realLife: 'ছুটির কারণ লেখো: **"I was ill yesterday, so I was absent."** অফিসে: **"Were you at the meeting?" — "Yes, I was."** পুলিশের রিপোর্টে: **"There were three people in the car."**',
      revision: [
        'বর্তমান: I am, he / she / it is, we / you / they are।',
        'অতীত: I / he / she / it was; we / you / they were।',
        'you-এর সঙ্গে সবসময় are / were।',
        'না-বাচকে was not / were not; প্রশ্নে Was / Were আগে।',
      ],
      items: [
        q('mcq', 1, 'aux.be_forms', { prompt: { en: 'I ___ tired yesterday.', bn: 'ঠিকটা বাছো।' }, options: ['was', 'were', 'am'], answer: 0, whyWrong: [null, 'I-এর সঙ্গে were নয়।', 'yesterday — অতীত, am নয়।'] }, '**yesterday** মানে গতকাল, অর্থাৎ অতীত; I-এর সঙ্গে অতীতে **was** বসে। যেমন: I was busy last week. (গত সপ্তাহে আমি ব্যস্ত ছিলাম।)'),
        q('mcq', 1, 'aux.be_forms', { prompt: { en: 'They ___ at the market last evening.', bn: 'ঠিকটা বাছো।' }, options: ['was', 'were', 'is'], answer: 1, whyWrong: ['they অনেকে — was নয়।', null, 'অতীত, আর they — is নয়।'] }, '**They** অনেকজন, আর last evening মানে অতীত, তাই **were**। যেমন: The boys were in the field. (ছেলেরা মাঠে ছিল।)'),
        q('mcq', 2, 'aux.be_forms', { prompt: { en: 'You ___ right about the train.', bn: '"ট্রেনের ব্যাপারে তুমি ঠিক ছিলে।"' }, options: ['was', 'were', 'is'], answer: 1, whyWrong: ['you-এর সঙ্গে was নয়।', null, 'অতীত, আর you-এর সঙ্গে is নয়।'] }, '"ঠিক ছিলে" অতীতের কথা, আর **you**-র সঙ্গে অতীতে was নয়, **were** বসে, একজন হলেও। যেমন: You were late yesterday. (কাল তুমি দেরি করেছিলে।)'),
        q('mcq', 2, 'aux.be_forms', { prompt: { en: 'There ___ three people in the room.', bn: '"ঘরে তিনজন লোক ছিল।"' }, options: ['was', 'were', 'is'], answer: 1, whyWrong: ['তিনজন — was নয়।', null, '"ছিল" — অতীত।'] }, 'There-এর পরের শব্দ দেখো: **three people** অনেকজন, আর "ছিল" অতীত, তাই **were**। যেমন: There were two cows. (দুটো গরু ছিল।)'),
        q('mcq', 3, 'aux.be_forms', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Rina and Mou was in Class 8.', 'Rina and Mou were in Class 8.', 'Rina and Mou is in Class 8.'], answer: 1, whyWrong: ['দুজন — was নয়।', null, 'দুজন — is নয়।'] }, '**Rina and Mou** মিলে দুজন, আর Class 8-এ থাকার কথাটা অতীতের ধরলে **were** হয়। যেমন: Amit and Ravi were friends. (ওরা বন্ধু ছিল।)'),
        q('fill', 1, 'aux.be_forms', { prompt: { en: 'She ___ a nurse in 2015.', bn: '"২০১৫ সালে সে নার্স ছিল।"' }, accept: ['was'], options: ['was', 'were'] }, '**2015** পার হয়ে গেছে, মানে অতীত, আর She একজন, তাই **was**। যেমন: He was a student in 2010. (২০১০-এ সে ছাত্র ছিল।)'),
        q('fill', 2, 'aux.be_forms', { prompt: { en: '___ you at home yesterday?', bn: '"তুমি কি কাল বাড়িতে ছিলে?"' }, accept: ['Were'], options: ['Were', 'Was'] }, 'yesterday আছে বলে অতীত, you-র সঙ্গে **Were**; প্রশ্নে এটা কর্তার আগে চলে আসে। যেমন: Were you at the party? (তুমি কি পার্টিতে ছিলে?)'),
        q('fill', 3, 'aux.be_forms', { prompt: { en: 'The children ___ not hungry.', bn: '"বাচ্চাদের খিদে ছিল না।"' }, accept: ['were'], options: ['were', 'was'] }, '**The children** অনেক বাচ্চা, আর "ছিল না" অতীত, তাই **were** not। যেমন: The shops were not open. (দোকানগুলো খোলা ছিল না।)'),
        q('error', 2, 'aux.be_forms', { prompt: TAP, segments: ['My parents', 'was', 'very happy.'], wrong: 1, fix: 'were' }, '**My parents** মানে বাবা আর মা দুজন, তাই was নয়, **were**। যেমন: His friends were angry. (তার বন্ধুরা রেগে গিয়েছিল।)'),
        q('error', 3, 'aux.be_forms', { prompt: TAP, segments: ['You', 'was', 'late again.'], wrong: 1, fix: 'were' }, '**You**-র সঙ্গে was বসে না, একজনকে বললেও অতীতে **were**। যেমন: You were very kind. (তুমি খুব দয়া দেখিয়েছিলে।)'),
        q('correct', 2, 'aux.be_forms', { prompt: { en: 'They was at the station.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['They were at the station.'] }, '**They** মানে অনেকজন, তাই was নয়, **were**। যেমন: They were in Delhi. (ওরা দিল্লিতে ছিল।)'),
        q('translate', 2, 'aux.be_forms', { prompt: { bn: 'আমরা দিঘায় ছিলাম।' }, accept: ['We were in Digha.', 'We were at Digha.'] }, '"আমরা" মানে **We**, অনেকজন, আর "ছিলাম" অতীত, তাই **were**। যেমন: We were at home. (আমরা বাড়িতে ছিলাম।)'),
        q('translate', 3, 'aux.be_forms', { prompt: { bn: 'সে কাল স্কুলে ছিল না।' }, accept: ['He was not at school yesterday.', 'She was not at school yesterday.', 'Yesterday he was not at school.', 'Yesterday she was not at school.', 'He was not in school yesterday.', 'Yesterday he was not in school.'] }, '"কাল ছিল না" অতীত, সে একজন, তাই **was**, তার পরে not। যেমন: I was not ready. (আমি তৈরি ছিলাম না।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Have, has, had', bn: 'Have, has, had-এর ব্যবহার' },
      minutes: 12,
      concepts: ['aux.have_forms'],
      learn: '"আমার আছে" বোঝাতে **have**, he / she / it-এর সঙ্গে **has**, আর অতীতে "ছিল" বোঝাতে সবার সঙ্গে **had**। এই পাঠে শিখব কোথায় কোনটা, আর "আমার আছে" কেন "I have" — "My is" নয়।',
      why: 'বাংলায় "আমার একটা সাইকেল আছে" — কর্তা "আমার"। ইংরেজিতে কর্তা **I**: **I have a cycle.** এই গঠনটা না বুঝলে "My have a cycle" বা "He have a car" — এমন ভুল হয়। পরীক্ষায় has / have-এর প্রশ্ন প্রায় প্রতিবার থাকে।',
      concept: `বাংলা: "**আমার** একটা ভাই **আছে**।"
ইংরেজি: "**I have** a brother."

বাংলায় "আমার … আছে" — ইংরেজিতে "I have …"। অর্থাৎ "আমার" এখানে হয়ে যায় **I**, আর "আছে" হয়ে যায় **have**।

"তার (ছেলে) একটা গাড়ি আছে" → **He has** a car। "আমার একটা গাড়ি ছিল" → **I had** a car।`,
      explain: `**টেবিল:**

| কর্তা | বর্তমান | অতীত |
|---|---|---|
| **I, we, you, they**, অনেকে | **have** | **had** |
| **he, she, it**, একজন / একটা | **has** | **had** |

**বাংলা "-র … আছে" → ইংরেজি "কর্তা + have / has":**

| বাংলা | ইংরেজি |
|---|---|
| আমার দুটো বোন আছে। | **I have** two sisters. |
| রিনার একটা সাইকেল আছে। | **Rina has** a cycle. |
| তাদের একটা দোকান আছে। | **They have** a shop. |
| বাবার একটা স্কুটার ছিল। | **Father had** a scooter. |

**আরও কিছু ব্যবহার:** have / has দিয়ে খাওয়া, অসুখ, কাজ:
- I **have** breakfast at eight. (খাই)
- She **has** a headache. (মাথা ধরেছে)
- We **have** a meeting today.

**had সবার জন্য একই** — অতীতে আর has / have ভাবতে হয় না।

**সাবধান:** does / did / do not / to-র পরে has নয়, **have**: Does he **have** a car? He does not **have** a car. (✗ Does he has)

**কৌশল:** বাংলা বাক্যে "আমার, তোমার, তার, রিনার … আছে" দেখলেই বুঝবে — ইংরেজিতে কর্তা হবে I, you, he / she, Rina, আর ক্রিয়া have বা has। "আছে" কথাটা যদি জায়গা বোঝায় ("বইটা টেবিলে আছে"), তাহলে have নয় — The book **is** on the table।`,
      rules: [
        { formula: 'I / we / you / they + have · he / she / it + has · past: had for all', note: 'একজন তৃতীয় ব্যক্তি হলে has, বাকি সবার have; অতীতে সবার had।' },
        { formula: 'Bengali "X-er … ache" → X + have / has', note: 'বাংলার "আমার একটা বই আছে" — ইংরেজিতে I have a book।' },
      ],
      examples: [
        ex('আমার দুটো বোন আছে।', 'I have two sisters.', '"আমার … আছে" = I have।'),
        ex('রিনার একটা সাইকেল আছে।', 'Rina has a cycle.', 'একজন — has।'),
        ex('তাদের একটা দোকান আছে।', 'They have a shop.', 'they (তারা) — have।'),
        ex('বাবার একটা স্কুটার ছিল।', 'Father had a scooter.', 'অতীতে — had।'),
        ex('তার (মেয়ে) মাথা ধরেছে।', 'She has a headache.', 'অসুখ — has।'),
        ex('ওর কি গাড়ি আছে?', 'Does he have a car?', 'does-এর পরে have।'),
      ],
      translate: [
        { bn: 'আমার একটা মোবাইল আছে।', en: 'I have a mobile.', note: '"আমার … আছে" = I have।' },
        { bn: 'আমার দাদার একটা দোকান আছে।', en: 'My brother has a shop.' },
        { bn: 'আমাদের একটা কুকুর ছিল।', en: 'We had a dog.', note: 'অতীতে had।' },
        { bn: 'তার জ্বর হয়েছে।', en: 'He has a fever.' },
      ],
      rightWrong: [
        { wrong: 'He have a car.', right: 'He has a car.', why: 'he (সে, একজন) — has।' },
        { wrong: 'My have two brothers.', right: 'I have two brothers.', why: '"আমার … আছে" — কর্তা I।' },
        { wrong: 'Does she has a phone?', right: 'Does she have a phone?', why: 'does-এর পরে have।' },
      ],
      mistakes: [
        { title: '"আমার" থেকে My দিয়ে শুরু', body: '"আমার একটা বই আছে" থেকে **"My is a book"** বা **"My have a book"** — ভুল। ইংরেজিতে: **I have a book.**' },
        { title: 'does / doesn\'t-এর পরে has', body: '**Does he has, He doesn\'t has** — ভুল। does আগেই s নিয়ে নিয়েছে: **Does he have? He doesn\'t have.**' },
      ],
      realLife: 'পরিচয়ে: **"I have two brothers and one sister."** ডাক্তারের কাছে: **"I have a fever and a headache."** ব্যাংকে: **"Do you have an account here?" — "Yes, I have a savings account."**',
      revision: [
        'I / we / you / they — have; he / she / it — has; অতীতে সবার had।',
        '"আমার … আছে" = I have …; "রিনার … আছে" = Rina has …।',
        'does / did / doesn\'t-এর পরে have, has নয়।',
      ],
      items: [
        q('mcq', 1, 'aux.have_forms', { prompt: { en: 'She ___ a new bag.', bn: 'ঠিকটা বাছো।' }, options: ['have', 'has', 'having'], answer: 1, whyWrong: ['she-এর সঙ্গে have নয়।', null, 'having এখানে একা বসে না।'] }, '**She** একজন, তাই "আছে" বোঝাতে have নয়, **has**। যেমন: He has a red cycle. (তার একটা লাল সাইকেল আছে।)'),
        q('mcq', 1, 'aux.have_forms', { prompt: { en: 'We ___ a big garden.', bn: 'ঠিকটা বাছো।' }, options: ['have', 'has', 'is'], answer: 0, whyWrong: [null, 'we-এর সঙ্গে has নয়।', '"আছে" (মালিকানা) — have।'] }, '**We** অনেকজন, আর বাগানটা আমাদের আছে, তাই **have**। যেমন: We have two cows. (আমাদের দুটো গরু আছে।)'),
        q('mcq', 2, 'aux.have_forms', { prompt: { bn: '"আমার দুটো ভাই আছে।" — ঠিক ইংরেজি কোনটি?' }, options: ['My have two brothers.', 'I have two brothers.', 'My two brothers is.'], answer: 1, whyWrong: ['কর্তা I, My নয়।', null, 'শব্দক্রম আর ক্রিয়া ভুল।'] }, '"আমার ... আছে" ইংরেজিতে **I have** দিয়ে বলা হয়, My দিয়ে নয়। যেমন: I have one sister. (আমার এক বোন আছে।)'),
        q('mcq', 2, 'aux.have_forms', { prompt: { en: 'My grandfather ___ a radio long ago.', bn: '"অনেক আগে দাদুর একটা রেডিও ছিল।"' }, options: ['has', 'have', 'had'], answer: 2, whyWrong: ['অনেক আগে — অতীত।', 'অতীত, আর একজন।', null] }, '**long ago** মানে অনেক আগে, অতীত, তাই "ছিল" হলো **had**। যেমন: We had a pond once. (একসময় আমাদের একটা পুকুর ছিল।)'),
        q('mcq', 3, 'aux.have_forms', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Does he has a bike?', 'Does he have a bike?', 'Do he has a bike?'], answer: 1, whyWrong: ['does-এর পরে has নয়।', null, 'he-এর সঙ্গে does, আর পরে have।'] }, 'প্রশ্নের শুরুতে **Does** বসলে s সেখানেই চলে গেছে, তাই পরে has নয়, **have**। যেমন: Does she have a phone? (তার কি ফোন আছে?)'),
        q('fill', 1, 'aux.have_forms', { prompt: { en: 'Rahul ___ a cricket bat.', bn: '"রাহুলের একটা ক্রিকেট ব্যাট আছে।"' }, accept: ['has'], options: ['has', 'have'] }, '**Rahul** একজন, আর এখন তার ব্যাট আছে, তাই **has**। যেমন: Mita has a doll. (মিতার একটা পুতুল আছে।)'),
        q('fill', 2, 'aux.have_forms', { prompt: { en: 'They ___ a shop in the market.', bn: '"বাজারে তাদের একটা দোকান আছে।"' }, accept: ['have'], options: ['have', 'has'] }, '**They** অনেকজন, তাই "আছে" হলো **have**। যেমন: My uncles have a farm. (আমার কাকাদের একটা খামার আছে।)'),
        q('fill', 3, 'aux.have_forms', { prompt: { en: 'She does not ___ a passport.', bn: 'have না has?' }, accept: ['have'], options: ['have', 'has'] }, '**does not**-এর পরে ক্রিয়ার আসল রূপ বসে, তাই has নয়, **have**। যেমন: He does not have a car. (তার গাড়ি নেই।)'),
        q('error', 2, 'aux.have_forms', { prompt: TAP, segments: ['My sister', 'have', 'a scooty.'], wrong: 1, fix: 'has' }, '**My sister** একজন, তাই have নয়, **has**। যেমন: My friend has a laptop. (আমার বন্ধুর একটা ল্যাপটপ আছে।)'),
        q('error', 3, 'aux.have_forms', { prompt: TAP, segments: ['He doesn\'t', 'has', 'any money.'], wrong: 1, fix: 'have' }, '**doesn\'t**-এর ভেতরেই does আছে, তাই পরে has নয়, **have**। যেমন: She doesn\'t have time. (তার সময় নেই।)'),
        q('correct', 2, 'aux.have_forms', { prompt: { en: 'He have a fever.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He has a fever.', 'He has fever.'] }, '**He** একজন, তাই have নয়, **has**; অসুখ থাকার কথাতেও has বসে। যেমন: She has a cough. (তার কাশি হয়েছে।)'),
        q('translate', 2, 'aux.have_forms', { prompt: { bn: 'আমার একটা মোবাইল আছে।' }, accept: ['I have a mobile.', 'I have a mobile phone.', 'I have a phone.', 'I have got a mobile.', 'I have got a mobile phone.', 'I have got a phone.'] }, 'বাংলায় "আমার আছে" বললেও ইংরেজিতে **I have**। যেমন: I have an umbrella. (আমার একটা ছাতা আছে।)'),
        q('build', 3, 'aux.have_forms', { prompt: { bn: 'এই শব্দগুলো দিয়ে বাক্য লেখো: dog / had / we / a' }, accept: ['We had a dog.'] }, 'শব্দগুলোর মধ্যে **had** আছে, মানে "ছিল"; কর্তা we আগে, তারপর had, তারপর a dog। যেমন: They had a boat. (ওদের একটা নৌকা ছিল।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Do, does, did', bn: 'Do, does, did-এর ব্যবহার' },
      minutes: 12,
      concepts: ['aux.do_forms'],
      learn: 'সাধারণ বাক্যে "না" বা প্রশ্ন তৈরি করতে ইংরেজির লাগে **do / does / did**: I **do not** like tea. **Does** she sing? **Did** you go? এই পাঠে কোন কর্তার সঙ্গে কোনটা, আর এদের পরে ক্রিয়ার কোন রূপ বসে।',
      why: 'বাংলায় "আমি চা খাই না" — শুধু "না" জুড়লেই হলো। ইংরেজিতে "I not like tea" ভুল; লাগে **do not**। প্রশ্নেও তাই: **"You like tea?"** কথায় চলে, কিন্তু লেখায় **"Do you like tea?"** — Present ও Past Indefinite-এর সব না-বাচক আর প্রশ্নবাচক বাক্য এদের ওপর দাঁড়িয়ে।',
      concept: `বাংলা: "আমি চা খাই।" → "আমি চা খাই **না**।" → "তুমি কি চা খাও?"
ইংরেজি: "I like tea." → "I **do not** like tea." → "**Do** you like tea?"

ইংরেজিতে not বা প্রশ্ন সরাসরি মূল ক্রিয়ায় বসতে পারে না — মাঝে একজন "সাহায্যকারী" লাগে: **do, does, did**।`,
      explain: `**টেবিল:**

| কর্তা | বর্তমান | অতীত |
|---|---|---|
| **I, we, you, they**, অনেকে | **do** | **did** |
| **he, she, it**, একজন | **does** | **did** |

**সোনার নিয়ম: do / does / did-এর পরে ক্রিয়ার মূল রূপ (V1)** — কোনো s, ed নেই:

| ✗ ভুল | ✓ ঠিক |
|---|---|
| She does not likes tea. | She does not **like** tea. |
| Did you went there? | Did you **go** there? |
| Does he plays? | Does he **play**? |

**না-বাচক:** কর্তা + do / does / did + **not** + V1
- I **do not** (don't) eat fish.
- He **does not** (doesn't) smoke.
- They **did not** (didn't) come.

**প্রশ্ন:** Do / Does / Did + কর্তা + V1?
- **Do** you live here?
- **Does** she work in a bank?
- **Did** they win the match?

**কেন does?** He plays — এখানে s ক্রিয়ায় আছে। না-বাচক বা প্রশ্নে সেই s চলে যায় does-এ, তাই মূল ক্রিয়া আবার খালি: He **doesn't play**। অতীতেও একই — went-এর অতীত-ভাব চলে যায় did-এ: **Did** he **go**?

**মনে রাখো:** am / is / are / was / were-এর সঙ্গে do লাগে না: He **is not** tired (✗ He does not tired)।

**বাংলা থেকে অনুবাদের ধাপ:** বাক্যে "না" বা প্রশ্ন আছে কি না দেখো। থাকলে আগে ঠিক করো বর্তমান না অতীত — অতীত হলে did। বর্তমান হলে কর্তা দেখো — একজন তৃতীয় ব্যক্তি হলে does, নইলে do। তারপর মূল ক্রিয়ার একদম সাধারণ রূপটা বসাও। "খেলেনি, যায়নি, দেখেনি" — এমন বাংলা শব্দ দেখলেই did not মনে করো।`,
      rules: [
        { formula: 'I / we / you / they → do · he / she / it → does · all → did', note: 'বর্তমানে একজন তৃতীয় ব্যক্তি হলে does, বাকিদের do; অতীতে সবার did।' },
        { formula: 'do / does / did + V1 (base form)', note: 'do, does, did-এর পরে ক্রিয়ার মূল রূপ — কোনো s বা ed নয়।' },
      ],
      examples: [
        ex('আমি মাছ খাই না।', 'I do not eat fish.', 'I — do not + মূল ক্রিয়া।'),
        ex('সে (ছেলে) ধূমপান করে না।', 'He does not smoke.', 'he — does not; smoke-এ s নেই।'),
        ex('তুমি কি এখানে থাকো?', 'Do you live here?', 'প্রশ্নে Do আগে।'),
        ex('সে (মেয়ে) কি ব্যাংকে কাজ করে?', 'Does she work in a bank?', 'Does + কর্তা + মূল ক্রিয়া।'),
        ex('তারা আসেনি।', 'They did not come.', 'অতীত — did not + come।'),
        ex('তুমি কি সিনেমাটা দেখেছিলে?', 'Did you see the film?', 'Did + see (saw নয়)।'),
      ],
      translate: [
        { bn: 'আমি চা খাই না।', en: 'I do not drink tea.', note: 'do not + মূল ক্রিয়া।' },
        { bn: 'সে (মেয়ে) কি গান গায়?', en: 'Does she sing?' },
        { bn: 'আমরা কাল খেলিনি।', en: 'We did not play yesterday.', note: 'অতীত — did not।' },
        { bn: 'তুমি কি রোজ হাঁটো?', en: 'Do you walk every day?' },
      ],
      rightWrong: [
        { wrong: 'She does not likes milk.', right: 'She does not like milk.', why: 'does-এর পরে মূল রূপ — like।' },
        { wrong: 'Did you went to the market?', right: 'Did you go to the market?', why: 'did-এর পরে মূল রূপ — go।' },
        { wrong: 'I not know him.', right: 'I do not know him.', why: 'সাধারণ ক্রিয়ার না-বাচকে do not লাগে।' },
      ],
      mistakes: [
        { title: 'does / did-এর পরে আবার s / ed', body: '**doesn\'t goes, didn\'t went, did saw** — ভুল। একবার does বা did বসালে মূল ক্রিয়া খালি: **doesn\'t go, didn\'t go, did see**।' },
        { title: 'is / are-এর সঙ্গে do', body: '**"He does not happy"** — ভুল। am / is / are নিজেই not নিতে পারে: **He is not happy.**' },
      ],
      realLife: 'অফিসে: **"Do you have the file?"**, **"I don\'t know."** ডাক্তারের প্রশ্ন: **"Do you smoke?" — "No, I don\'t."** ইন্টারভিউয়ে: **"Did you work anywhere before?"**',
      revision: [
        'I / we / you / they — do; he / she / it — does; অতীতে সবার did।',
        'do / does / did-এর পরে ক্রিয়ার মূল রূপ (go, like, see)।',
        'না-বাচক: do not / does not / did not; প্রশ্ন: Do / Does / Did + কর্তা।',
        'am / is / are-এর সঙ্গে do লাগে না।',
      ],
      items: [
        q('mcq', 1, 'aux.do_forms', { prompt: { en: 'I ___ not eat meat.', bn: 'ঠিকটা বাছো।' }, options: ['do', 'does', 'am'], answer: 0, whyWrong: [null, 'I-এর সঙ্গে does নয়।', 'eat সাধারণ ক্রিয়া — do লাগবে, am নয়।'] }, '**eat** একটা কাজ, তাই "না" বলতে do লাগে; I-এর সঙ্গে **do** not। যেমন: I do not drink coffee. (আমি কফি খাই না।)'),
        q('mcq', 1, 'aux.do_forms', { prompt: { en: '___ she work here?', bn: 'ঠিকটা বাছো।' }, options: ['Do', 'Does', 'Is'], answer: 1, whyWrong: ['she-এর সঙ্গে do নয়।', null, 'work সাধারণ ক্রিয়া — Is নয়।'] }, '**she** একজন আর work একটা কাজ, তাই প্রশ্ন শুরু হয় **Does** দিয়ে। যেমন: Does he play football? (সে কি ফুটবল খেলে?)'),
        q('mcq', 2, 'aux.do_forms', { prompt: { en: 'He does not ___ tea.', bn: 'ঠিকটা বাছো।' }, options: ['likes', 'like', 'liked'], answer: 1, whyWrong: ['does-এর পরে s নয়।', null, 'does-এর পরে ed নয়।'] }, '**does not**-এর পরে ক্রিয়ায় s বা ed বসে না, তাই **like**। যেমন: She does not eat fish. (সে মাছ খায় না।)'),
        q('mcq', 2, 'aux.do_forms', { prompt: { en: 'Did you ___ the news?', bn: 'ঠিকটা বাছো।' }, options: ['hear', 'heard', 'hears'], answer: 0, whyWrong: [null, 'did-এর পরে অতীত রূপ নয়।', 'did-এর পরে s নয়।'] }, '**Did** নিজেই অতীত বোঝাচ্ছে, তাই পরে ক্রিয়ার আসল রূপ **hear**। যেমন: Did you see the match? (তুমি কি খেলাটা দেখেছিলে?)'),
        q('mcq', 3, 'aux.do_forms', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He does not happy.', 'He is not happy.', 'He not happy.'], answer: 1, whyWrong: ['happy-র সঙ্গে ক্রিয়া is — does নয়।', null, 'ক্রিয়া নেই।'] }, 'am / is / are-এর সঙ্গে do লাগে না।'),
        q('mcq', 3, 'aux.do_forms', { prompt: { bn: '"তারা কাল আসেনি।" — ঠিক ইংরেজি কোনটি?' }, options: ['They did not came yesterday.', 'They did not come yesterday.', 'They does not come yesterday.'], answer: 1, whyWrong: ['did-এর পরে came নয়।', null, 'অতীত, আর they — does নয়।'] }, '"কাল আসেনি" অতীত, তাই **did not**, আর তার পরে আসল রূপ **come**। যেমন: He did not call me. (সে আমাকে ফোন করেনি।)'),
        q('fill', 1, 'aux.do_forms', { prompt: { en: '___ you live in Howrah?', bn: '"তুমি কি হাওড়ায় থাকো?"' }, accept: ['Do'], options: ['Do', 'Does', 'Are'] }, '**live** একটা কাজ আর কর্তা you, তাই প্রশ্নের শুরুতে **Do**। যেমন: Do you like sweets? (তুমি কি মিষ্টি পছন্দ করো?)'),
        q('fill', 2, 'aux.do_forms', { prompt: { en: 'My father ___ not smoke.', bn: '"বাবা ধূমপান করেন না।"' }, accept: ['does'], options: ['does', 'do', 'is'] }, '**My father** একজন, আর এটা তাঁর অভ্যাসের কথা, তাই **does** not। যেমন: My mother does not watch TV. (মা টিভি দেখেন না।)'),
        q('fill', 3, 'aux.do_forms', { prompt: { en: 'She did not ___ to school yesterday.', bn: 'go-র ঠিক রূপ লেখো।' }, accept: ['go'], options: ['go', 'went', 'goes'] }, '**did not**-এই অতীত বোঝা গেছে, তাই পরে went নয়, **go**। যেমন: I did not sleep well. (আমার ভালো ঘুম হয়নি।)'),
        q('error', 2, 'aux.do_forms', { prompt: TAP, segments: ['Rina', 'does not likes', 'spicy food.'], wrong: 1, fix: 'does not like' }, '**does not**-এর পরে likes হয় না, s ছাড়া **like**। যেমন: Ravi does not drive fast. (রবি জোরে গাড়ি চালায় না।)'),
        q('error', 3, 'aux.do_forms', { prompt: TAP, segments: ['Did', 'you went', 'to the fair?'], wrong: 1, fix: 'you go' }, 'প্রশ্নের শুরুতে **Did** আছে, তাই আবার অতীত রূপ went নয়, **go**। যেমন: Did she buy the book? (সে কি বইটা কিনেছিল?)'),
        q('correct', 2, 'aux.do_forms', { prompt: { en: 'I not know his name.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I do not know his name.'] }, 'know-এর মতো কাজের কথায় "না" বলতে একা not বসে না, সঙ্গে **do** লাগে। যেমন: I do not like noise. (আমি আওয়াজ পছন্দ করি না।)'),
        q('translate', 2, 'aux.do_forms', { prompt: { bn: 'তোমার ভাই কি ক্রিকেট খেলে?' }, accept: ['Does your brother play cricket?'] }, 'একজন (your brother) — Does + কর্তা + মূল ক্রিয়া play।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Helping verb vs main verb', bn: 'সাহায্যকারী ক্রিয়া বনাম মূল ক্রিয়া' },
      minutes: 12,
      concepts: ['aux.helping_vs_main'],
      learn: 'be, have আর do — তিনটেই দুই কাজ করতে পারে: কখনো **মূল ক্রিয়া** (বাক্যের আসল কাজ), কখনো **সাহায্যকারী ক্রিয়া** (অন্য ক্রিয়াকে সাহায্য করে)। এই পাঠে শিখব কীভাবে চিনবে।',
      why: 'পরীক্ষায় প্রশ্ন আসে: **"Identify the main verb"** বা **"Is \'has\' a helping verb here?"**। আবার "I have done", "He is going", "Do you do yoga?" — এমন বাক্যে দুটো ক্রিয়া কেন, বুঝতে না পারলে tense শিখতেও অসুবিধা হবে।',
      concept: `"আমি **খাচ্ছি**" — বাংলায় এক শব্দ। ইংরেজিতে দুটো: "I **am eating**"। এখানে **eating** আসল কাজ (মূল ক্রিয়া), **am** তাকে সাহায্য করছে (সাহায্যকারী)।

কিন্তু "আমি **খুশি**" — "I **am** happy"। এখানে am একাই — অন্য কোনো ক্রিয়া নেই, তাই am-ই মূল ক্রিয়া।`,
      explain: `**কীভাবে চিনবে — একটা প্রশ্ন:** এই be / have / do-এর পরে কি **আরেকটা ক্রিয়া** আছে?
- **আছে** → be / have / do সাহায্যকারী, পরেরটা মূল ক্রিয়া।
- **নেই** → be / have / do নিজেই মূল ক্রিয়া।

| শব্দ | মূল ক্রিয়া (একা) | সাহায্যকারী (আরেকটা ক্রিয়ার সঙ্গে) |
|---|---|---|
| **be** | She **is** a doctor. | She **is** working. |
| **have** | I **have** a car. | I **have** finished. |
| **do** | I **do** my homework. | I **do** not know. |

**একই বাক্যে দুই কাজ:**
- **Do** you **do** yoga? — প্রথম Do সাহায্যকারী (প্রশ্ন), দ্বিতীয় do মূল (যোগব্যায়াম করা)।
- He **has had** lunch. — has সাহায্যকারী, had মূল (খেয়েছে)।
- I **did not do** the work. — did সাহায্যকারী, do মূল।

**মূল ক্রিয়া হিসেবে do মানে "করা":** do homework, do the dishes, do your duty।
**মূল ক্রিয়া হিসেবে have মানে "আছে / খাওয়া / নেওয়া":** have a pen, have tea, have a bath।

**কেন জরুরি:** পরের Level-এ প্রতিটা tense এই ছাঁচে তৈরি — সাহায্যকারী + মূল ক্রিয়ার সঠিক রূপ: is + going, has + gone, did + go। সাহায্যকারী চিনতে পারলে tense-এর গঠন সহজ হয়ে যায়। তাই এখন থেকেই প্রতিটা বাক্যে দুটো ক্রিয়া খুঁজে দেখার অভ্যাস করো।`,
      rules: [
        { formula: 'be / have / do + another verb → helping · alone → main', note: 'পরে আরেকটা ক্রিয়া থাকলে সাহায্যকারী, একা থাকলে নিজেই মূল ক্রিয়া।' },
        { formula: 'main do = করা · main have = আছে / খাওয়া', note: 'মূল ক্রিয়া হিসেবে do মানে করা, have মানে আছে বা খাওয়া।' },
      ],
      examples: [
        ex('সে একজন ডাক্তার।', 'She is a doctor.', 'is একা — মূল ক্রিয়া।'),
        ex('সে কাজ করছে।', 'She is working.', 'is সাহায্যকারী, working মূল।'),
        ex('আমার একটা গাড়ি আছে।', 'I have a car.', 'have একা — মূল ক্রিয়া।'),
        ex('আমি কাজটা শেষ করেছি।', 'I have finished the work.', 'have সাহায্যকারী, finished মূল।'),
        ex('আমি রোজ বাড়ির কাজ করি।', 'I do my homework every day.', 'do একা — মূল ক্রিয়া (করা)।'),
        ex('তুমি কি যোগব্যায়াম করো?', 'Do you do yoga?', 'প্রথম Do সাহায্যকারী, দ্বিতীয় do মূল।'),
      ],
      translate: [
        { bn: 'আমি চা খাচ্ছি।', en: 'I am having tea.', note: 'am সাহায্যকারী, having মূল।' },
        { bn: 'সে রোজ স্নান করে।', en: 'She has a bath every day.', note: 'has এখানে মূল ক্রিয়া।' },
        { bn: 'আমি কাজটা করিনি।', en: 'I did not do the work.', note: 'did সাহায্যকারী, do মূল।' },
        { bn: 'তারা খেলছে।', en: 'They are playing.' },
      ],
      rightWrong: [
        { wrong: 'Did you your homework?', right: 'Did you do your homework?', why: 'did সাহায্যকারী — মূল ক্রিয়া do-ও লাগবে।' },
        { wrong: 'She working now.', right: 'She is working now.', why: '-ing রূপের আগে সাহায্যকারী is লাগে।' },
        { wrong: 'I finished already the work.', right: 'I have already finished the work.', why: 'already-র সঙ্গে have + finished — সাহায্যকারী have বাদ পড়েছে।' },
      ],
      mistakes: [
        { title: 'সাহায্যকারী ক্রিয়া বাদ দেওয়া', body: 'বাংলায় "সে খেলছে" এক শব্দ, তাই **"He playing"** লেখা হয়। ইংরেজিতে -ing-এর আগে am / is / are লাগবেই: **He is playing.**' },
        { title: 'মূল do বাদ দেওয়া', body: '**"Did you your work?"** — did শুধু প্রশ্ন তৈরি করে, "করা" মানে বোঝায় না। মূল do লাগবে: **Did you do your work?**' },
      ],
      realLife: 'অফিসে: **"Have you done the report?" — "Yes, I have done it."** বাড়িতে: **"Did you do your homework?"** ফোনে: **"I am having lunch, I will call you later."** — সাহায্যকারী আর মূল ক্রিয়া একসঙ্গে রোজ।',
      revision: [
        'be, have, do — মূল ক্রিয়াও হতে পারে, সাহায্যকারীও।',
        'পরে আরেকটা ক্রিয়া থাকলে সাহায্যকারী (is working); একা থাকলে মূল (is a doctor)।',
        'মূল do = করা (do homework); মূল have = আছে / খাওয়া (have a car, have tea)।',
        'Do you do …? Did you do …? — দুটো do-ই লাগে।',
      ],
      items: [
        q('mcq', 1, 'aux.helping_vs_main', { prompt: { en: 'She is a teacher.', bn: 'এখানে "is" কী?' }, options: ['মূল ক্রিয়া', 'সাহায্যকারী ক্রিয়া', 'বিশেষ্য'], answer: 0, whyWrong: [null, 'is-এর পরে আর কোনো ক্রিয়া নেই।', 'is একটা ক্রিয়া, বিশেষ্য নয়।'] }, '**is**-এর পরে আর কোনো কাজের শব্দ নেই, a teacher আছে; তাই is নিজেই মূল ক্রিয়া। যেমন: He is a farmer. (সে একজন চাষি।)'),
        q('mcq', 1, 'aux.helping_vs_main', { prompt: { en: 'She is singing.', bn: 'এখানে "is" কী?' }, options: ['মূল ক্রিয়া', 'সাহায্যকারী ক্রিয়া', 'বিশেষণ'], answer: 1, whyWrong: ['is-এর পরে singing আছে — আসল কাজ সেটাই।', null, 'is একটা ক্রিয়া।'] }, 'আসল কাজ **singing**, আর is শুধু সেটাকে "এখন চলছে" বোঝাতে সাহায্য করছে। যেমন: He is reading. (সে পড়ছে।)'),
        q('mcq', 2, 'aux.helping_vs_main', { prompt: { en: 'I have a new phone.', bn: 'এখানে "have" কী?' }, options: ['মূল ক্রিয়া', 'সাহায্যকারী ক্রিয়া', 'সর্বনাম'], answer: 0, whyWrong: [null, 'have-এর পরে কোনো ক্রিয়া নেই।', 'have ক্রিয়া, সর্বনাম নয়।'] }, '**have**-এর পরে কোনো কাজের শব্দ নেই; এটা নিজেই "আছে" বোঝাচ্ছে, তাই মূল ক্রিয়া। যেমন: She has a cat. (তার একটা বিড়াল আছে।)'),
        q('mcq', 2, 'aux.helping_vs_main', { prompt: { en: 'They have finished the work.', bn: 'মূল ক্রিয়া কোনটি?' }, options: ['have', 'finished', 'work'], answer: 1, whyWrong: ['have এখানে সাহায্যকারী।', null, 'work এখানে বিশেষ্য।'] }, 'আসল কাজ "শেষ করা", মানে **finished**; have শুধু সাহায্য করছে। যেমন: She has cooked rice. (সে ভাত রেঁধেছে; এখানে cooked মূল।)'),
        q('mcq', 3, 'aux.helping_vs_main', { prompt: { en: 'Do you do yoga?', bn: 'কোন do মূল ক্রিয়া?' }, options: ['প্রথম Do', 'দ্বিতীয় do', 'দুটোই'], answer: 1, whyWrong: ['প্রথম Do শুধু প্রশ্ন তৈরি করছে।', null, 'প্রথমটা সাহায্যকারী।'] }, 'প্রথম Do শুধু প্রশ্ন বানাচ্ছে; **দ্বিতীয় do** মানে "করা", সেটাই আসল কাজ। যেমন: Did he do the sum? (সে কি অঙ্কটা করেছিল?)'),
        q('mcq', 3, 'aux.helping_vs_main', { prompt: { bn: 'কোন বাক্যে have মূল ক্রিয়া?' }, options: ['I have seen this film.', 'We have tea at five.', 'She has gone home.'], answer: 1, whyWrong: ['have সাহায্যকারী, seen মূল।', null, 'has সাহায্যকারী, gone মূল।'] }, '**have tea** মানে চা খাওয়া, এখানে have নিজেই কাজ; অন্য দুটো বাক্যে আসল কাজ পরের শব্দে। যেমন: I have lunch at two. (আমি দুটোয় খাই।)'),
        q('fill', 1, 'aux.helping_vs_main', { prompt: { en: 'He ___ playing cricket now.', bn: '"সে এখন ক্রিকেট খেলছে।"' }, accept: ['is'], options: ['is', 'does', 'has'] }, 'He একজন আর "এখন খেলছে", তাই playing-এর আগে সাহায্য করতে **is** লাগে। যেমন: She is writing now. (সে এখন লিখছে।)'),
        q('fill', 2, 'aux.helping_vs_main', { prompt: { en: 'Did you ___ your homework?', bn: '"তুমি কি বাড়ির কাজ করেছিলে?"' }, accept: ['do'], options: ['do', 'did', 'done'] }, '**Did** শুধু প্রশ্ন বানাচ্ছে, তাই "করা" বোঝাতে আরেকটা **do** লাগে। যেমন: Did you do the cooking? (তুমি কি রান্না করেছিলে?)'),
        q('error', 2, 'aux.helping_vs_main', { prompt: TAP, segments: ['My brother', 'working', 'in Pune.'], wrong: 1, fix: 'is working' }, '**working** একা বাক্য শেষ করতে পারে না, আগে is লাগে: **is working**। যেমন: My father is sleeping. (বাবা ঘুমোচ্ছেন।)'),
        q('error', 3, 'aux.helping_vs_main', { prompt: TAP, segments: ['Did you', 'your duty', 'yesterday?'], wrong: 0, fix: 'Did you do' }, 'Did শুধু প্রশ্ন বানায়; duty পালন করা বোঝাতে মূল ক্রিয়া **do**-ও লাগে। যেমন: Did you do your work? (তুমি কি তোমার কাজ করেছিলে?)'),
        q('correct', 2, 'aux.helping_vs_main', { prompt: { en: 'She cooking dinner now.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She is cooking dinner now.', 'Now she is cooking dinner.'] }, '**cooking**-এর আগে সাহায্যকারী শব্দ নেই; She-র সঙ্গে **is** বসবে। যেমন: He is washing clothes. (সে কাপড় কাচছে।)'),
        q('translate', 2, 'aux.helping_vs_main', { prompt: { bn: 'তারা খেলছে।' }, accept: ['They are playing.'] }, '"তারা খেলছে" মানে কাজটা এখন চলছে: They-র সঙ্গে **are**, তারপর play-তে -ing। যেমন: They are dancing. (ওরা নাচছে।)'),
        q('translate', 3, 'aux.helping_vs_main', { prompt: { bn: 'আমি কাজটা করিনি।' }, accept: ['I did not do the work.', 'I have not done the work.', 'I did not do the job.'] }, '"করিনি"-তে দুটো জিনিস: "না" বলতে **did not**, আর "করা" বলতে do। যেমন: I did not do the washing. (আমি কাচাকাচি করিনি।)'),
      ],
    }),
  ],
};
