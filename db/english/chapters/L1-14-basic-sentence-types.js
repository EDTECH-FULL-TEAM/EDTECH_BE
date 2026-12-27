'use strict';

/**
 * L1-14 Basic Sentence Types. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: assertive (affirmative / negative), interrogative (yes-no and wh-), imperative (command, request, advice,
 * prohibition, let's), exclamatory and optative, identifying a sentence by its job. Transformation between types
 * in depth → L5; simple / compound / complex → L5; question tags → L4.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-14-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-14',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'কাজ অনুযায়ী বাক্য পাঁচ রকম: বিবৃতি (assertive), প্রশ্ন (interrogative), আদেশ-অনুরোধ (imperative), বিস্ময় (exclamatory) আর প্রার্থনা (optative)। এই অধ্যায়ে প্রতিটার গঠন, হ্যাঁ-বাচক থেকে না-বাচক আর প্রশ্ন বানানো, আর পরীক্ষার "Identify the type of sentence" প্রশ্নের সহজ কৌশল।',
    en: 'Assertive, interrogative, imperative, exclamatory and optative sentences, and how to identify each.',
  },
  prerequisites: ['L1-13'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Assertive sentences', bn: 'বিবৃতিমূলক বাক্য: হ্যাঁ-বাচক ও না-বাচক' },
      minutes: 12,
      concepts: ['stype.assertive'],
      learn: '**Assertive** (বিবৃতিমূলক) বাক্য একটা তথ্য বা মত জানায়: **কর্তা + ক্রিয়া + …** আর শেষে full stop। দুই রকম: **affirmative** (হ্যাঁ-বাচক) — She works in a bank; **negative** (না-বাচক) — She does not work in a bank। না-বাচক বানাতে সাহায্যকারী ক্রিয়ার পরে **not** বসে, আর না থাকলে **do / does / did + not**।',
      why: 'আমাদের লেখা আর কথার বেশিরভাগ বাক্যই বিবৃতি। পরীক্ষায় "Change into negative" আর "Identify the sentence" প্রশ্নে এটাই ভিত্তি। "She **not** works", "I **no** like" — বাংলার "না" ক্রিয়ার পরে বসে বলে ইংরেজিতে not ভুল জায়গায় চলে যায়।',
      concept: `বাংলায় "না" বসে ক্রিয়ার **পরে**: "সে ব্যাংকে কাজ করে **না**।"

ইংরেজিতে not বসে সাহায্যকারী ক্রিয়ার **পরে**, মূল ক্রিয়ার **আগে**: "She **does not** work in a bank."

সাহায্যকারী না থাকলে do / does / did এনে তার পরে not — তারপর মূল ক্রিয়া মূল রূপে (works → work)।`,
      explain: `**গঠন:**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| affirmative | কর্তা + ক্রিয়া + … | She works in a bank. |
| negative (be / modal / have আছে) | কর্তা + সাহায্যকারী + **not** + … | He **is not** at home. I **cannot** swim. They **have not** come. |
| negative (সাধারণ ক্রিয়া) | কর্তা + **do / does / did + not** + মূল রূপ | She **does not work**. We **did not go**. |

**affirmative → negative:**
- I **am** tired. → I am **not** tired.
- He **can** drive. → He can**not** drive.
- She **likes** tea. → She **does not like** tea. (s চলে গেল does-এ)
- They **went** home. → They **did not go** home. (অতীত চলে গেল did-এ)

**অন্য না-বাচক শব্দ:** never, no, nobody, nothing, hardly — এদের সঙ্গে not লাগে না:
- He **never** lies. (✗ He does not never lie)
- There is **no** water. (= There is not any water.)

**some → any না-বাচকে:** I have **some** money. → I do not have **any** money. (L1-04 দেখো)

**বিবৃতি মানেই সত্যি নয়** — মত বা ভুল তথ্যও assertive: The earth is flat. (ভুল, কিন্তু গঠনে assertive)

**কৌশল:** না-বাচক করার আগে বাক্যে সাহায্যকারী (am, is, can, have …) খোঁজো। পেলে তার পরে not; না পেলে কাল আর কর্তা দেখে do / does / did এনে তার পরে not, আর মূল ক্রিয়ার s / ed সরিয়ে দাও।

**অনুবাদের সময়:** "আমি মাছ খাই না" — I do not eat fish; "সে কাল আসেনি" — He did not come yesterday; "আমার কোনো ভাই নেই" — I do not have any brother / I have no brother।`,
      rules: [
        { formula: 'auxiliary + not (is not, cannot, have not)', note: 'সাহায্যকারী থাকলে তার পরে not।' },
        { formula: 'do / does / did + not + base verb', note: 'সাধারণ ক্রিয়ায় do / does / did + not, তারপর মূল রূপ।' },
      ],
      examples: [
        ex('সে ব্যাংকে কাজ করে।', 'She works in a bank.', 'affirmative — বিবৃতি।'),
        ex('সে ব্যাংকে কাজ করে না।', 'She does not work in a bank.', 'does not + মূল রূপ।'),
        ex('বাবা বাড়িতে নেই।', 'Father is not at home.', 'is-এর পরে not।'),
        ex('আমি সাঁতার কাটতে পারি না।', 'I cannot swim.', 'can-এর পরে not।'),
        ex('তারা কাল আসেনি।', 'They did not come yesterday.', 'did not + মূল রূপ।'),
        ex('সে কখনো মিথ্যে বলে না।', 'He never tells a lie.', 'never — আলাদা not লাগে না।'),
      ],
      translate: [
        { bn: 'আমি মাছ খাই না।', en: 'I do not eat fish.', note: 'do not + মূল রূপ।' },
        { bn: 'ট্রেনটা সময়মতো আসেনি।', en: 'The train did not arrive on time.', note: 'অতীত — did not।' },
        { bn: 'আমার কোনো ভাই নেই।', en: 'I do not have any brother.' },
        { bn: 'আকাশ পরিষ্কার নয়।', en: 'The sky is not clear.' },
      ],
      rightWrong: [
        { wrong: 'She not works in a bank.', right: 'She does not work in a bank.', why: 'সাধারণ ক্রিয়ায় does not + মূল রূপ।' },
        { wrong: 'They did not went home.', right: 'They did not go home.', why: 'did-এর পরে মূল রূপ।' },
        { wrong: 'He does not never lie.', right: 'He never lies.', why: 'never নিজেই না-বাচক।' },
      ],
      mistakes: [
        { title: 'বাংলার মতো "না" শেষে', body: 'বাংলায় "সে আসে **না**" — না শেষে। ইংরেজিতে **She comes not** বা **She not comes** — ভুল। not বসে সাহায্যকারীর পরে: **She does not come.**' },
        { title: 'does / did-এর পরে s বা ed রাখা', body: '**She does not likes, They did not went** — ভুল। s আর অতীত does / did-এ চলে যায়: **does not like, did not go**।' },
      ],
      realLife: 'আবেদনে: **"I do not have any criminal record."** অফিসে: **"The file is not ready yet."** ইন্টারভিউয়ে: **"I did not get a chance to work on Excel, but I can learn quickly."**',
      revision: [
        'assertive — তথ্য বা মত জানায়, শেষে full stop।',
        'সাহায্যকারী থাকলে তার পরে not।',
        'সাধারণ ক্রিয়ায় do / does / did + not + মূল রূপ।',
        'never, no, nobody-র সঙ্গে আলাদা not নয়।',
      ],
      items: [
        q('mcq', 1, 'stype.assertive', { prompt: { en: 'She likes mangoes.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['She not likes mangoes.', 'She does not like mangoes.', 'She does not likes mangoes.'], answer: 1, whyWrong: ['does not লাগবে।', null, 'does-এর পরে মূল রূপ।'] }, 'She একজন আর likes সাধারণ বর্তমান, তাই **does not** বসে; s চলে যায় does-এ, ক্রিয়া হয় like। যেমন: He does not eat meat.'),
        q('mcq', 1, 'stype.assertive', { prompt: { en: 'He is a teacher.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['He is not a teacher.', 'He does not a teacher.', 'He not is a teacher.'], answer: 0, whyWrong: [null, 'is থাকলে do লাগে না।', 'not বসে is-এর পরে।'] }, 'বাক্যে **is** আছে, তাই do বা does লাগে না; is-এর ঠিক পরে not বসাও। যেমন: She is not a nurse.'),
        q('mcq', 2, 'stype.assertive', { prompt: { en: 'They went to the fair.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['They did not went to the fair.', 'They did not go to the fair.', 'They not went to the fair.'], answer: 1, whyWrong: ['did-এর পরে মূল রূপ।', null, 'did not লাগবে।'] }, 'went অতীত, তাই **did not** বসে আর অতীত ভাবটা did নেয়, ক্রিয়া ফিরে হয় go। যেমন: He did not buy the book.'),
        q('mcq', 2, 'stype.assertive', { prompt: { en: 'I can drive a car.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['I do not can drive a car.', 'I cannot drive a car.', 'I can drive not a car.'], answer: 1, whyWrong: ['modal-এর সঙ্গে do নয়।', null, 'not বসে can-এর সঙ্গে।'] }, 'can থাকলে do লাগে না, can-এর সঙ্গেই not জুড়ে **cannot** হয়। যেমন: She cannot speak Tamil.'),
        q('mcq', 3, 'stype.assertive', { prompt: { en: 'I have some money.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['I do not have some money.', 'I do not have any money.', 'I have not some money.'], answer: 1, whyWrong: ['না-বাচকে some নয় — any।', null, 'না-বাচকে any, আর do not have।'] }, 'I have-এর না-বাচকে do not আসে, আর না-বাচক বাক্যে some সাধারণত **any** হয়ে যায়। যেমন: We do not have any milk.'),
        q('mcq', 3, 'stype.assertive', { prompt: { bn: 'কোনটি assertive বাক্য?' }, options: ['Is the shop open?', 'The shop is open.', 'Open the shop.'], answer: 1, whyWrong: ['এটা প্রশ্ন।', null, 'এটা আদেশ।'] }, 'assertive মানে যে বাক্য তথ্য জানায়। দোকান খোলা আছে, এটা শুধু **খবর**, প্রশ্ন বা আদেশ নয়। যেমন: The road is wet.'),
        q('fill', 1, 'stype.assertive', { prompt: { en: 'My father ___ not smoke.', bn: '"আমার বাবা ধূমপান করেন না।"' }, accept: ['does'] }, 'My father একজন আর রোজকার অভ্যাসের কথা, তাই **does** not, তারপর মূল রূপ smoke। যেমন: My sister does not drink coffee.'),
        q('fill', 2, 'stype.assertive', { prompt: { en: 'The bus ___ not come yesterday.', bn: '"কাল বাস আসেনি।"' }, accept: ['did'] }, 'yesterday মানে অতীত, তাই **did** not, আর তার পরে come মূল রূপেই থাকে। যেমন: He did not call last night.'),
        q('error', 2, 'stype.assertive', { prompt: TAP, segments: ['My brother', 'not likes', 'spicy food.'], wrong: 1, fix: 'does not like' }, 'সাধারণ ক্রিয়ার না-বাচকে শুধু not বসে না; He-এর সঙ্গে **does not like** হয়। যেমন: She does not watch TV.'),
        q('error', 3, 'stype.assertive', { prompt: TAP, segments: ['We did not', 'saw anyone', 'in the room.'], wrong: 1, fix: 'see anyone' }, 'did আগেই অতীত বোঝাচ্ছে, তাই তার পরে saw নয়, মূল রূপ **see**। যেমন: We did not find the key.'),
        q('correct', 2, 'stype.assertive', { prompt: { en: 'She not works in a bank.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She does not work in a bank.'] }, 'শুধু not দিয়ে না-বাচক হয় না; She-এর সঙ্গে **does not** আর মূল রূপ work। যেমন: He does not live here.'),
        q('translate', 2, 'stype.assertive', { prompt: { bn: 'আমি মাছ খাই না।' }, accept: ['I do not eat fish.'] }, '"খাই না" রোজকার অভ্যাস আর কর্তা I, তাই **do not** eat। যেমন: I do not play cards.'),
        q('translate', 3, 'stype.assertive', { prompt: { bn: 'ট্রেনটা সময়মতো আসেনি।' }, accept: ['The train did not arrive on time.', 'The train did not come on time.', 'The train was not on time.'] }, '"আসেনি" অতীতের ঘটনা, তাই **did not** আর তার পরে মূল রূপ arrive বা come। যেমন: The letter did not reach me.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Interrogative sentences', bn: 'প্রশ্নবোধক বাক্য: হ্যাঁ/না ও wh- প্রশ্ন' },
      minutes: 12,
      concepts: ['stype.interrogative'],
      learn: '**Interrogative** (প্রশ্নবোধক) বাক্য কিছু জানতে চায়, শেষে **?**। দুই রকম: **হ্যাঁ / না প্রশ্ন** — সাহায্যকারী আগে (**Is** he at home? **Do** you like tea?); **wh- প্রশ্ন** — প্রশ্নবাচক শব্দ + সাহায্যকারী + কর্তা (**Where do** you live?)। মূল নিয়ম: প্রশ্নে **সাহায্যকারী ক্রিয়া কর্তার আগে**।',
      why: '"Where you live?", "What you want?", "Why he is late?" — বাংলায় শব্দক্রম বদলায় না বলে ইংরেজি প্রশ্নে এই ভুল খুব সাধারণ। ইন্টারভিউ, অফিস আর দৈনন্দিন কথায় প্রশ্ন ঠিক করতে না পারলে প্রথম কথাতেই দুর্বলতা ধরা পড়ে।',
      concept: `বাংলায় বিবৃতি থেকে প্রশ্ন: "তুমি চা খাও।" → "তুমি **কি** চা খাও?" — শুধু "কি" যোগ, ক্রম একই।

ইংরেজিতে ক্রম বদলায়:
- You like tea. → **Do you** like tea?
- He is at home. → **Is he** at home?

wh- প্রশ্নে: "তুমি **কোথায়** থাকো?" → **Where do you** live? — প্রশ্নবাচক শব্দ সবার আগে, তারপর সাহায্যকারী, তারপর কর্তা।`,
      explain: `**হ্যাঁ / না প্রশ্ন:**

| বিবৃতি | প্রশ্ন |
|---|---|
| He **is** at home. | **Is** he at home? |
| They **can** swim. | **Can** they swim? |
| She **has** finished. | **Has** she finished? |
| You **like** tea. | **Do** you like tea? |
| He **plays** cricket. | **Does** he play cricket? |
| They **went** home. | **Did** they go home? |

**wh- প্রশ্ন — Wh + সাহায্যকারী + কর্তা + মূল ক্রিয়া:**

| শব্দ | মানে | উদাহরণ |
|---|---|---|
| what | কী | **What do** you want? |
| where | কোথায় | **Where does** she work? |
| when | কখন | **When did** they arrive? |
| why | কেন | **Why are** you late? |
| who | কে | **Who is** that man? |
| which | কোনটা | **Which** bus **goes** to Howrah? |
| how | কীভাবে / কেমন | **How do** you go to office? |
| how many / much | কয়টা / কতটা | **How many** brothers **do** you have? |
| whose | কার | **Whose** bag **is** this? |

**ব্যতিক্রম — who / what নিজেই কর্তা হলে do লাগে না:**
- **Who broke** the glass? (✗ Who did break)
- **What happened**? (✗ What did happen)
- কিন্তু who কর্ম হলে: **Who did** you meet? (তুমি কাকে দেখলে)

**না-বাচক প্রশ্ন:** **Don't** you know him? **Isn't** she your sister? (অবাক হয়ে বা নিশ্চিত হতে)

**কৌশল:** প্রশ্ন বানাতে বিবৃতির সাহায্যকারীকে কর্তার সামনে নিয়ে এসো; না থাকলে do / does / did আনো আর মূল ক্রিয়ার s / ed সরাও। wh- শব্দ সবার আগে।

**অনুবাদের সময়:** "তুমি কোথায় থাকো?" — Where do you live?; "সে কেন দেরি করল?" — Why was he late? / Why did he come late?; "গ্লাসটা কে ভাঙল?" — Who broke the glass?`,
      rules: [
        { formula: 'auxiliary + subject + verb? (Is he …? Do you …?)', note: 'হ্যাঁ/না প্রশ্নে সাহায্যকারী কর্তার আগে।' },
        { formula: 'Wh- + auxiliary + subject + verb? (Where do you live?)', note: 'wh- প্রশ্নে প্রশ্নবাচক শব্দ, তারপর সাহায্যকারী, তারপর কর্তা।' },
        { formula: 'Who / What as subject: no do (Who broke it?)', note: 'who / what কর্তা হলে do লাগে না।' },
      ],
      examples: [
        ex('সে কি বাড়িতে আছে?', 'Is he at home?', 'is আগে।'),
        ex('তুমি কি চা পছন্দ করো?', 'Do you like tea?', 'do আগে।'),
        ex('তুমি কোথায় থাকো?', 'Where do you live?', 'wh- + do + কর্তা।'),
        ex('তারা কখন পৌঁছল?', 'When did they arrive?', 'did + মূল রূপ।'),
        ex('গ্লাসটা কে ভাঙল?', 'Who broke the glass?', 'who কর্তা — do লাগে না।'),
        ex('তোমার কয়জন ভাই আছে?', 'How many brothers do you have?', 'how many + বিশেষ্য + do।'),
      ],
      translate: [
        { bn: 'তুমি কেন দেরি করেছ?', en: 'Why are you late?', note: 'wh- + are + কর্তা।' },
        { bn: 'সে কোথায় কাজ করে?', en: 'Where does she work?', note: 'does + মূল রূপ।' },
        { bn: 'কী হয়েছে?', en: 'What happened?' },
        { bn: 'তুমি কি কাল এসেছিলে?', en: 'Did you come yesterday?' },
      ],
      rightWrong: [
        { wrong: 'Where you live?', right: 'Where do you live?', why: 'wh- প্রশ্নে do + কর্তা লাগে।' },
        { wrong: 'Why he is late?', right: 'Why is he late?', why: 'প্রশ্নে is কর্তার আগে।' },
        { wrong: 'Who did break the window?', right: 'Who broke the window?', why: 'who কর্তা — do লাগে না।' },
      ],
      mistakes: [
        { title: 'বাংলার ক্রমে প্রশ্ন', body: '"তুমি কোথায় থাকো?" থেকে **Where you live?**, "সে কেন রেগে আছে?" থেকে **Why he is angry?** — ভুল। ইংরেজি প্রশ্নে সাহায্যকারী কর্তার আগে: **Where do you live? Why is he angry?**' },
        { title: 'প্রশ্নে do-র পরে s / ed', body: '**Does she works? Did you went?** — ভুল। does / did-এর পরে মূল রূপ: **Does she work? Did you go?**' },
      ],
      realLife: 'পথে: **"Excuse me, which bus goes to Esplanade?"** অফিসে: **"When does the meeting start?"** ইন্টারভিউয়ে প্রশ্ন করতে: **"What are the working hours?"**',
      revision: [
        'হ্যাঁ/না প্রশ্ন: সাহায্যকারী + কর্তা + ক্রিয়া?',
        'wh- প্রশ্ন: wh- + সাহায্যকারী + কর্তা + ক্রিয়া?',
        'সাহায্যকারী না থাকলে do / does / did; পরে মূল রূপ।',
        'who / what কর্তা হলে do লাগে না: Who broke it?',
      ],
      items: [
        q('mcq', 1, 'stype.interrogative', { prompt: { en: 'He is a doctor.', bn: 'প্রশ্ন রূপ কোনটি?' }, options: ['He is a doctor?', 'Is he a doctor?', 'Does he a doctor?'], answer: 1, whyWrong: ['ক্রম বদলাতে হবে।', null, 'is থাকলে do লাগে না।'] }, 'বাক্যে **is** আছে, তাই প্রশ্ন করতে is-কে কর্তা he-র আগে আনো; does লাগে না। যেমন: Is she your sister?'),
        q('mcq', 1, 'stype.interrogative', { prompt: { bn: '"তুমি কোথায় থাকো?" — কোনটি ঠিক?' }, options: ['Where you live?', 'Where do you live?', 'Where you do live?'], answer: 1, whyWrong: ['do লাগবে।', null, 'do কর্তার আগে।'] }, 'live সাধারণ ক্রিয়া, তাই প্রশ্নে **do** লাগে; ক্রম হল Where, do, you, live। যেমন: Where do they work?'),
        q('mcq', 2, 'stype.interrogative', { prompt: { en: 'She plays the sitar.', bn: 'প্রশ্ন রূপ কোনটি?' }, options: ['Does she plays the sitar?', 'Does she play the sitar?', 'Do she play the sitar?'], answer: 1, whyWrong: ['does-এর পরে মূল রূপ।', null, 'she-র সঙ্গে does।'] }, 'She আর plays, তাই প্রশ্নে **Does** শুরুতে; s চলে যায় does-এ, ক্রিয়া হয় play। যেমন: Does he speak English?'),
        q('mcq', 2, 'stype.interrogative', { prompt: { bn: '"সে কেন রেগে আছে?" — কোনটি ঠিক?' }, options: ['Why he is angry?', 'Why is he angry?', 'Why does he angry?'], answer: 1, whyWrong: ['is কর্তার আগে।', null, 'angry বিশেষণ — is লাগবে।'] }, 'angry একটা অবস্থা, তার সঙ্গে is লাগে; প্রশ্নে **is** কর্তার আগে: Why is he। যেমন: Why is she sad?'),
        q('mcq', 3, 'stype.interrogative', { prompt: { bn: '"জানলাটা কে ভাঙল?" — কোনটি ঠিক?' }, options: ['Who did break the window?', 'Who broke the window?', 'Who breaks the window did?'], answer: 1, whyWrong: ['who কর্তা — do লাগে না।', null, 'শব্দক্রম ভুল।'] }, 'যে ভেঙেছে তাকেই খোঁজা হচ্ছে, তাই Who নিজেই কর্তা; did লাগে না, সরাসরি **broke**। যেমন: Who wrote this letter?'),
        q('mcq', 3, 'stype.interrogative', { prompt: { bn: '"তুমি কাকে দেখলে?" — কোনটি ঠিক?' }, options: ['Who you saw?', 'Who did you see?', 'Who did you saw?'], answer: 1, whyWrong: ['who কর্ম — did লাগবে।', null, 'did-এর পরে মূল রূপ।'] }, 'দেখছ তুমি, আর Who হল যাকে দেখা হল, তাই **did** you see লাগে। আনুষ্ঠানিক ইংরেজিতে Whom-ও হয়। যেমন: Who did you meet?'),
        q('fill', 1, 'stype.interrogative', { prompt: { en: '___ you like coffee?', bn: '"তুমি কি কফি পছন্দ করো?"' }, accept: ['Do'] }, 'like সাধারণ ক্রিয়া আর কর্তা you, তাই হ্যাঁ/না প্রশ্ন **Do** দিয়ে শুরু হয়। যেমন: Do they play football?'),
        q('fill', 2, 'stype.interrogative', { prompt: { en: 'When ___ the train leave?', bn: '"ট্রেন কখন ছাড়বে?" (সূচি অনুযায়ী)' }, accept: ['does', 'will'] }, 'সূচি অনুযায়ী ট্রেনের সময় জানতে **does** বসে; the train একটা। will-ও বলা যায়। যেমন: When does the bank open?'),
        q('order', 2, 'stype.interrogative', { prompt: { bn: 'সাজাও: "সে কোথায় কাজ করে?"' }, answer: ['Where', 'does', 'she', 'work?'] }, 'প্রশ্নের ক্রম: প্রশ্নশব্দ **Where**, তারপর does, কর্তা she, শেষে মূল ক্রিয়া work। যেমন: Where does he study?'),
        q('error', 2, 'stype.interrogative', { prompt: TAP, segments: ['What', 'you want', 'from me?'], wrong: 1, fix: 'do you want' }, 'want সাধারণ ক্রিয়া, তাই What-এর পরে **do you** চাই; বাংলার মতো সরাসরি you want বসিও না। যেমন: What do you need?'),
        q('error', 3, 'stype.interrogative', { prompt: TAP, segments: ['Did your sister', 'passed', 'the exam?'], wrong: 1, fix: 'pass' }, 'Did আগেই অতীত দেখাচ্ছে, তাই ক্রিয়া মূল রূপে: **pass**, passed নয়। যেমন: Did you finish the work?'),
        q('translate', 2, 'stype.interrogative', { prompt: { bn: 'সে কোথায় কাজ করে?' }, accept: ['Where does she work?', 'Where does he work?'] }, '"কাজ করে" একজনের অভ্যাস, তাই Where-এর পরে **does**, কর্তা, তারপর মূল রূপ work। যেমন: Where does your father sit?'),
        q('translate', 3, 'stype.interrogative', { prompt: { bn: 'তোমার কয়জন ভাই আছে?' }, accept: ['How many brothers do you have?', 'How many brothers have you got?'] }, '"কয়জন" জানতে **How many**, তার পরেই বহুবচন brothers, তারপর do you have। যেমন: How many books do you have?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Imperative sentences', bn: 'আদেশ, অনুরোধ ও উপদেশমূলক বাক্য' },
      minutes: 10,
      concepts: ['stype.imperative'],
      learn: '**Imperative** বাক্য আদেশ, অনুরোধ, উপদেশ বা নিষেধ বোঝায়। কর্তা **you** লুকিয়ে থাকে, বাক্য শুরু হয় **মূল ক্রিয়া** দিয়ে: **Open** the door. না-বাচকে **Don\'t / Do not**: **Don\'t** shout. নিজেদের নিয়ে প্রস্তাবে **Let\'s / Let us**: **Let\'s** go।',
      why: 'নোটিস, নির্দেশিকা, ফর্ম পূরণের নিয়ম — সবই imperative: "**Write** your name in capital letters", "**Do not** use a pencil"। পরীক্ষায় "Identify the sentence" প্রশ্নে কর্তা না দেখে অনেকেই বিভ্রান্ত হয়। আর "Please **to** sit" বা "Don\'t **to** go" — পরিচিত ভুল।',
      concept: `বাংলায়: "দরজাটা **খোলো**।" "চেঁচিও **না**।" "চলো **যাই**।" — কর্তা "তুমি" লুকিয়ে।

ইংরেজিতেও কর্তা you লুকিয়ে থাকে:
- **Open** the door. (= You open the door.)
- **Don't** shout.
- **Let's** go. (= Let us go — আমরা সবাই)

বাক্যের প্রথম শব্দ মূল ক্রিয়া (মূল রূপে) — imperative চেনার সবচেয়ে সহজ সংকেত।`,
      explain: `**কাজ অনুযায়ী:**

| কাজ | উদাহরণ |
|---|---|
| আদেশ | **Stand** up. **Close** the window. |
| অনুরোধ (please / kindly) | **Please** sit down. **Kindly** send the file. |
| উপদেশ | **Drink** plenty of water. **Work** hard. |
| নিষেধ | **Don't** smoke here. **Do not** use mobiles. |
| নির্দেশ | **Write** your roll number. **Turn** left at the signal. |
| প্রস্তাব (আমরা) | **Let's** start. **Let us** pray. |
| জোরালো অনুরোধ | **Do** come! (L1-11) |

**গঠন:**
- মূল ক্রিয়া মূল রূপে: ✓ **Be** quiet. ✗ Are quiet. ✓ **Go** home. ✗ Goes home.
- না-বাচক: **Don't / Do not** + মূল রূপ: Don't **be** late. Don't **touch**.
- please শুরুতে বা শেষে: **Please** help me. / Help me, **please**.
- to নেই: ✗ Please to sit. ✗ Don't to go.

**Let's বনাম Let me:**
- **Let's** go. = চলো (আমরা) যাই।
- **Let me** go. = আমাকে যেতে দাও।
- না-বাচক: **Let's not** waste time.

**শেষ চিহ্ন:** সাধারণত full stop; জোরালো আদেশে !: **Stop!** **Get out!**

**কৌশল:** বাক্যের প্রথম শব্দ দেখো — মূল ক্রিয়া, Please, Don't, Let's বা Kindly দিয়ে শুরু হলে প্রায় নিশ্চিতভাবে imperative।

**পরীক্ষার ফাঁদ:** বাক্যে কর্তা দেখা যাচ্ছে না বলে অনেকে ভাবে বাক্যটা অসম্পূর্ণ। আসলে imperative-এ কর্তা you সবসময় লুকিয়ে থাকে, তাই বাক্যটা সম্পূর্ণ। আবার Please বা Kindly থাকলেও ক্রিয়া মূল রূপেই থাকবে, কখনো s বা to যোগ হবে না।

**অনুবাদের সময়:** "দয়া করে বসুন" — Please sit down; "এখানে ধূমপান করবেন না" — Do not smoke here; "চলো শুরু করি" — Let's start; "দেরি কোরো না" — Don't be late।`,
      rules: [
        { formula: 'Base verb … (you hidden) · Please + base verb', note: 'কর্তা you লুকিয়ে, বাক্য শুরু মূল ক্রিয়া দিয়ে।' },
        { formula: 'Don\'t / Do not + base verb · Let\'s + base verb', note: 'নিষেধে Don\'t; আমরা সবাই মিলে — Let\'s।' },
      ],
      examples: [
        ex('দরজাটা খোলো।', 'Open the door.', 'আদেশ — মূল ক্রিয়া দিয়ে শুরু।'),
        ex('দয়া করে বসুন।', 'Please sit down.', 'অনুরোধ — Please।'),
        ex('প্রচুর জল খাও।', 'Drink plenty of water.', 'উপদেশ।'),
        ex('এখানে ধূমপান করবেন না।', 'Do not smoke here.', 'নিষেধ — Do not।'),
        ex('চলো শুরু করি।', 'Let\'s start.', 'প্রস্তাব — Let\'s।'),
        ex('চুপ করো!', 'Be quiet!', 'be-র আদেশ রূপ।'),
      ],
      translate: [
        { bn: 'তোমার নাম বড় হাতের অক্ষরে লেখো।', en: 'Write your name in capital letters.', note: 'নির্দেশ — মূল ক্রিয়া দিয়ে শুরু।' },
        { bn: 'সময় নষ্ট কোরো না।', en: 'Don\'t waste time.', note: 'নিষেধ — Don\'t।' },
        { bn: 'চলো পার্কে যাই।', en: 'Let\'s go to the park.' },
        { bn: 'সিগন্যালে বাঁদিকে ঘুরুন।', en: 'Turn left at the signal.' },
      ],
      rightWrong: [
        { wrong: 'Please to sit down.', right: 'Please sit down.', why: 'please-এর পরে to নেই।' },
        { wrong: 'Don\'t to touch the wire.', right: 'Don\'t touch the wire.', why: 'Don\'t-এর পরে মূল রূপ, to ছাড়া।' },
        { wrong: 'Are quiet, please.', right: 'Be quiet, please.', why: 'আদেশে be-র মূল রূপ Be।' },
      ],
      mistakes: [
        { title: 'Let\'s আর Let me গুলিয়ে ফেলা', body: '**Let\'s go** = চলো আমরা সবাই যাই। **Let me go** = আমাকে যেতে দাও (অনুমতি)। বন্ধুদের ডাকতে **Let\'s**, অনুমতি চাইতে **Let me**।' },
        { title: 'imperative-এ to বা s', body: '**Please to come, Don\'t to worry, Goes there** — ভুল। imperative-এ সবসময় মূল রূপ: **Please come, Don\'t worry, Go there**।' },
      ],
      realLife: 'পরীক্ষার নির্দেশে: **"Write your roll number on every page. Do not use whitener."** অফিসে: **"Kindly submit the documents by Friday."** বন্ধুদের: **"Let\'s meet at six."**',
      revision: [
        'imperative — আদেশ, অনুরোধ, উপদেশ, নিষেধ।',
        'কর্তা you লুকিয়ে; শুরু মূল ক্রিয়া দিয়ে।',
        'নিষেধ — Don\'t / Do not + মূল রূপ।',
        'Let\'s = আমরা সবাই; Let me = আমাকে দাও।',
      ],
      items: [
        q('mcq', 1, 'stype.imperative', { prompt: { bn: 'কোনটি imperative বাক্য?' }, options: ['He closes the door.', 'Close the door.', 'Did he close the door?'], answer: 1, whyWrong: ['এটা বিবৃতি।', null, 'এটা প্রশ্ন।'] }, 'imperative মানে আদেশ বা অনুরোধ। সেটা সাধারণত মূল ক্রিয়া **Close** দিয়ে শুরু হয়, কর্তা you উহ্য। যেমন: Open your book.'),
        q('mcq', 1, 'stype.imperative', { prompt: { bn: '"দয়া করে বসুন।" — কোনটি ঠিক?' }, options: ['Please to sit down.', 'Please sit down.', 'Please sits down.'], answer: 1, whyWrong: ['please-এর পরে to নেই।', null, 'imperative-এ মূল রূপ।'] }, '**Please**-এর পরে সরাসরি মূল ক্রিয়া বসে, to বা s লাগে না। যেমন: Please wait here.'),
        q('mcq', 2, 'stype.imperative', { prompt: { bn: '"চলো আমরা যাই।" — কোনটি ঠিক?' }, options: ['Let me go.', 'Let\'s go.', 'Let us goes.'], answer: 1, whyWrong: ['Let me মানে আমাকে যেতে দাও।', null, 'Let us-এর পরে মূল রূপ।'] }, 'নিজেদের সবাইকে নিয়ে প্রস্তাব দিতে **Let\'s** আর মূল ক্রিয়া। Let me go মানে আমাকে যেতে দাও। যেমন: Let\'s start.'),
        q('mcq', 2, 'stype.imperative', { prompt: { bn: '"বোকামি কোরো না।" — কোনটি ঠিক?' }, options: ['Don\'t silly.', 'Don\'t be silly.', 'Not be silly.'], answer: 1, whyWrong: ['silly বিশেষণ — be লাগবে।', null, 'নিষেধ Don\'t দিয়ে।'] }, 'silly বিশেষণ, মানে গুণ বোঝানো শব্দ, ক্রিয়া নয়; তাই **Don\'t be** লাগে। যেমন: Don\'t be late.'),
        q('mcq', 3, 'stype.imperative', { prompt: { en: 'Kindly send me the report.', bn: 'বাক্যটির কাজ কী?' }, options: ['বিবৃতি', 'অনুরোধ', 'প্রশ্ন'], answer: 1, whyWrong: ['তথ্য জানাচ্ছে না।', null, 'প্রশ্নচিহ্ন নেই, উত্তর চাইছে না।'] }, '**Kindly** দিয়ে ভদ্রভাবে রিপোর্ট পাঠাতে বলা হচ্ছে, তাই বাক্যটা অনুরোধ করছে। যেমন: Kindly reply soon.'),
        q('mcq', 3, 'stype.imperative', { prompt: { bn: '"চলো সময় নষ্ট না করি।" — কোনটি ঠিক?' }, options: ['Let\'s not waste time.', 'Don\'t let\'s wasting time.', 'Let\'s don\'t to waste time.'], answer: 0, whyWrong: [null, 'Let\'s not + মূল রূপ।', 'to আর don\'t — দুটোই বাড়তি।'] }, '"না করি" প্রস্তাবে **Let\'s not** আর তার পরে to ছাড়া মূল ক্রিয়া। যেমন: Let\'s not fight.'),
        q('fill', 1, 'stype.imperative', { prompt: { en: '___ quiet, please.', bn: '"চুপ করো, দয়া করে।"' }, accept: ['Be', 'Keep'] }, 'quiet বিশেষণ, মানে অবস্থা বোঝায়; আদেশে তার আগে **Be** বা Keep বসে। যেমন: Be careful on the road.'),
        q('fill', 2, 'stype.imperative', { prompt: { en: '___ not use mobile phones in the hall.', bn: '"হলে মোবাইল ব্যবহার করবেন না।"' }, accept: ['Do'] }, 'নিয়ম হিসেবে কিছু করতে বারণ করলে **Do** not দিয়ে শুরু হয়, পরে মূল ক্রিয়া use। যেমন: Do not touch the wire.'),
        q('error', 2, 'stype.imperative', { prompt: TAP, segments: ['Don\'t to throw', 'waste', 'on the road.'], wrong: 0, fix: 'Don\'t throw' }, '**Don\'t**-এর পরে to বসে না, সরাসরি মূল ক্রিয়া throw। যেমন: Don\'t shout in class.'),
        q('error', 3, 'stype.imperative', { prompt: TAP, segments: ['Please', 'fills in', 'this form.'], wrong: 1, fix: 'fill in' }, 'আদেশে কর্তা you উহ্য থাকে, তাই ক্রিয়ায় s বসে না: **fill in**। যেমন: Write your name here.'),
        q('correct', 2, 'stype.imperative', { prompt: { en: 'Please to sit down.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Please sit down.', 'Please have a seat.', 'Sit down, please.'] }, 'Please-এর পরে **to** বসে না, সরাসরি মূল ক্রিয়া: Please sit। যেমন: Please come in.'),
        q('translate', 2, 'stype.imperative', { prompt: { bn: 'সময় নষ্ট কোরো না।' }, accept: ['Don\'t waste time.', 'Don\'t waste your time.'] }, '"কোরো না" বারণ, তাই **Don\'t** দিয়ে শুরু করে মূল ক্রিয়া waste। যেমন: Don\'t make noise.'),
        q('translate', 3, 'stype.imperative', { prompt: { bn: 'চলো পার্কে যাই।' }, accept: ['Let\'s go to the park.'] }, '"চলো" বলে সঙ্গে যাওয়ার প্রস্তাব, তাই **Let\'s** আর মূল ক্রিয়া go। যেমন: Let\'s play chess.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Exclamatory and optative sentences', bn: 'বিস্ময়সূচক ও প্রার্থনাসূচক বাক্য' },
      minutes: 10,
      concepts: ['stype.exclamatory_optative'],
      learn: '**Exclamatory** (বিস্ময়সূচক) বাক্য তীব্র অনুভূতি প্রকাশ করে, শেষে **!**: **What a** lovely day! / **How** beautiful the sky is! **Optative** (প্রার্থনাসূচক) বাক্য শুভেচ্ছা বা প্রার্থনা জানায়: **May** God bless you! / **Long live** our country! / **Wish** you all the best।',
      why: 'বিস্ময়বাক্যে **শব্দক্রম** ঠিক না হলে প্রশ্ন হয়ে যায়: "How beautiful **is the sky**!" (ভুল) বনাম "How beautiful **the sky is**!" (ঠিক)। আর optative বাক্য পরীক্ষায় আলাদা করে চিনতে বলা হয় — বিশেষত May দিয়ে শুরু হলে।',
      concept: `বাংলায়: "**কী** সুন্দর দিন!" — "**কত** সুন্দর আকাশটা!" — "ভগবান তোমার মঙ্গল **করুন**!"

ইংরেজিতে:
- **What a** lovely day! (What + a + বিশেষণ + বিশেষ্য)
- **How** beautiful the sky is! (How + বিশেষণ + কর্তা + ক্রিয়া)
- **May** God bless you! (May + কর্তা + মূল রূপ)

বিস্ময়বাক্যে কর্তা **আগে**, ক্রিয়া **পরে** — প্রশ্নের উল্টো।`,
      explain: `**বিস্ময়সূচক (exclamatory) — দুই গঠন:**

| গঠন | উদাহরণ |
|---|---|
| **What a / an** + (বিশেষণ) + একবচন বিশেষ্য (+ কর্তা + ক্রিয়া)! | **What a** lovely day (it is)! **What an** idea! |
| **What** + (বিশেষণ) + বহুবচন / গোনা যায় না বিশেষ্য! | **What** beautiful flowers! **What** nice weather! |
| **How** + বিশেষণ / ক্রিয়া-বিশেষণ + কর্তা + ক্রিয়া! | **How** tall he is! **How** fast she runs! |
| interjection দিয়ে | **Alas!** He is dead. **Hurrah!** We won. (L1-08) |

**প্রশ্ন বনাম বিস্ময় — শব্দক্রম:**
- How old **is he**? (প্রশ্ন — ক্রিয়া আগে)
- How old **he is**! (বিস্ময় — কর্তা আগে)

**what-এর পরে article:** একবচন গোনা যায় এমন বিশেষ্যে a / an বাধ্যতামূলক: ✓ What **a** nice man! ✗ What nice man! — কিন্তু বহুবচন বা গোনা যায় না: What nice **people**! What lovely **weather**!

**প্রার্থনাসূচক (optative):**

| গঠন | উদাহরণ |
|---|---|
| **May** + কর্তা + মূল রূপ! | **May** you live long! **May** God bless you! |
| **Long live** + … ! | **Long live** India! **Long live** the King! |
| **Wish** / **I wish** | **Wish** you a happy birthday! |
| **God** + মূল রূপ (পুরোনো) | **God save** the Queen! |

**কৌশল:** বাক্য What a / How দিয়ে শুরু হয়ে কর্তা আগে আর শেষে ! — বিস্ময়। May, Long live বা শুভেচ্ছা দিয়ে শুরু — প্রার্থনা। How / What-এর পরে ক্রিয়া কর্তার আগে আর শেষে ? — প্রশ্ন।

**অনুবাদের সময়:** "কী সুন্দর ফুল!" — What beautiful flowers!; "মেয়েটা কী ভালো গায়!" — How well the girl sings!; "ভারত দীর্ঘজীবী হোক!" — Long live India!; "তোমার মঙ্গল হোক!" — May you prosper!`,
      rules: [
        { formula: 'What a + adj + noun (+ subject + verb)! · How + adj + subject + verb!', note: 'বিস্ময়ে What a বা How, আর কর্তা ক্রিয়ার আগে।' },
        { formula: 'May + subject + base verb! · Long live …!', note: 'প্রার্থনায় May বা Long live দিয়ে শুরু।' },
      ],
      examples: [
        ex('কী সুন্দর দিন!', 'What a lovely day!', 'What a + বিশেষণ + বিশেষ্য।'),
        ex('আকাশটা কত সুন্দর!', 'How beautiful the sky is!', 'How + বিশেষণ + কর্তা + ক্রিয়া।'),
        ex('কী সুন্দর ফুল!', 'What beautiful flowers!', 'বহুবচন — a নেই।'),
        ex('মেয়েটা কী ভালো গায়!', 'How well the girl sings!', 'How + ক্রিয়া-বিশেষণ।'),
        ex('ভগবান তোমার মঙ্গল করুন!', 'May God bless you!', 'প্রার্থনা — May।'),
        ex('ভারত দীর্ঘজীবী হোক!', 'Long live India!', 'প্রার্থনা — Long live।'),
      ],
      translate: [
        { bn: 'কী দারুণ আইডিয়া!', en: 'What a great idea!', note: 'What a + বিশেষণ + বিশেষ্য।' },
        { bn: 'সে কত দ্রুত দৌড়য়!', en: 'How fast he runs!', note: 'How + কর্তা + ক্রিয়া।' },
        { bn: 'তুমি সফল হও!', en: 'May you succeed!' },
        { bn: 'কী সুন্দর আবহাওয়া!', en: 'What lovely weather!' },
      ],
      rightWrong: [
        { wrong: 'How beautiful is the garden!', right: 'How beautiful the garden is!', why: 'বিস্ময়ে কর্তা ক্রিয়ার আগে।' },
        { wrong: 'What nice man he is!', right: 'What a nice man he is!', why: 'একবচন বিশেষ্য — What a।' },
        { wrong: 'God may bless you!', right: 'May God bless you!', why: 'প্রার্থনায় May শুরুতে।' },
      ],
      mistakes: [
        { title: 'বিস্ময়ে প্রশ্নের ক্রম', body: '**How tall is he!** — ক্রম প্রশ্নের মতো। বিস্ময়ে কর্তা আগে: **How tall he is!** প্রশ্ন চাইলে: **How tall is he?**' },
        { title: 'What-এর পরে a বাদ', body: '**What lovely day! What clever boy!** — একবচন গোনা যায় এমন বিশেষ্যে a লাগবে: **What a lovely day! What a clever boy!**' },
      ],
      realLife: 'শুভেচ্ছায়: **"May all your dreams come true!"** ভ্রমণে: **"What a view! How peaceful this place is!"** স্বাধীনতা দিবসে: **"Long live India!"**',
      revision: [
        'What a + বিশেষণ + একবচন বিশেষ্য!; What + বহুবচন / গোনা যায় না!',
        'How + বিশেষণ / ক্রিয়া-বিশেষণ + কর্তা + ক্রিয়া!',
        'বিস্ময়ে কর্তা আগে, প্রশ্নে ক্রিয়া আগে।',
        'প্রার্থনা: May + কর্তা + মূল রূপ!; Long live …!',
      ],
      items: [
        q('mcq', 1, 'stype.exclamatory_optative', { prompt: { bn: 'কোনটি বিস্ময়সূচক বাক্য?' }, options: ['What is your name?', 'What a beautiful painting!', 'Paint the wall.'], answer: 1, whyWrong: ['এটা প্রশ্ন।', null, 'এটা আদেশ।'] }, 'বিস্ময়সূচক বাক্য অবাক বা মুগ্ধ ভাব জানায়; **What a** দিয়ে শুরু আর শেষে ! সেই চিহ্ন। যেমন: What a huge tree!'),
        q('mcq', 1, 'stype.exclamatory_optative', { prompt: { bn: 'কোনটি প্রার্থনাসূচক বাক্য?' }, options: ['May you live long!', 'You live in Kolkata.', 'Do you live here?'], answer: 0, whyWrong: [null, 'এটা বিবৃতি।', 'এটা প্রশ্ন।'] }, 'প্রার্থনাসূচক বাক্য শুভকামনা বা আশীর্বাদ জানায়; **May** you live long ঠিক তাই করছে। যেমন: May God help you!'),
        q('mcq', 2, 'stype.exclamatory_optative', { prompt: { bn: 'কোনটি ঠিক বিস্ময়বাক্য?' }, options: ['How clever is the boy!', 'How clever the boy is!', 'How the boy clever is!'], answer: 1, whyWrong: ['বিস্ময়ে কর্তা আগে।', null, 'বিশেষণ How-র ঠিক পরে।'] }, 'বিস্ময়ে **How** + গুণের শব্দ clever, তারপর কর্তা the boy, শেষে is; প্রশ্নের মতো is আগে নয়। যেমন: How cold the water is!'),
        q('mcq', 2, 'stype.exclamatory_optative', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['What lovely house!', 'What a lovely house!', 'What an lovely house!'], answer: 1, whyWrong: ['একবচন — a লাগবে।', null, 'lovely ব্যঞ্জনধ্বনিতে শুরু — a।'] }, 'house একটা আর lovely ব্যঞ্জন ধ্বনি দিয়ে শুরু, তাই **What a** lovely house। যেমন: What a long road!'),
        q('mcq', 3, 'stype.exclamatory_optative', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['What a beautiful flowers!', 'What beautiful flowers!', 'How beautiful flowers!'], answer: 1, whyWrong: ['বহুবচনে a নেই।', null, 'বিশেষ্যসহ বিস্ময়ে What।'] }, 'flowers বহুবচন, তাই a বসে না; বিশেষ্য থাকায় How নয়, **What**। যেমন: What tall trees!'),
        q('mcq', 3, 'stype.exclamatory_optative', { prompt: { en: 'How old is your grandfather?', bn: 'বাক্যটি কোন প্রকারের?' }, options: ['বিস্ময়সূচক', 'প্রশ্নবোধক', 'প্রার্থনাসূচক'], answer: 1, whyWrong: ['ক্রিয়া কর্তার আগে আর শেষে ? — প্রশ্ন।', null, 'May বা শুভেচ্ছা নেই।'] }, 'How + ক্রিয়া + কর্তা + ? — প্রশ্ন।'),
        q('fill', 1, 'stype.exclamatory_optative', { prompt: { en: '___ live our country!', bn: '"আমাদের দেশ দীর্ঘজীবী হোক!"' }, accept: ['Long'] }, '"দীর্ঘজীবী হোক" বোঝাতে বাঁধা কথা **Long live**, তারপর যার জন্য কামনা। যেমন: Long live freedom!'),
        q('fill', 2, 'stype.exclamatory_optative', { prompt: { en: 'What ___ amazing match!', bn: '"কী দুর্দান্ত খেলা!"' }, accept: ['an'] }, 'amazing স্বরধ্বনি দিয়ে শুরু, আর match একটা, তাই a নয়, **an**। যেমন: What an old building!'),
        q('error', 2, 'stype.exclamatory_optative', { prompt: TAP, segments: ['How tall', 'is your brother', '!'], wrong: 1, fix: 'your brother is' }, 'How tall-এর বিস্ময়বাক্যে কর্তা আগে, ক্রিয়া পরে: **your brother is**; is আগে দিলে প্রশ্নের মতো হয়। যেমন: How kind your teacher is!'),
        q('error', 3, 'stype.exclamatory_optative', { prompt: TAP, segments: ['God may', 'give you', 'peace and happiness!'], wrong: 0, fix: 'May God' }, 'প্রার্থনার বাক্যে **May** আগে বসে, তারপর God। যেমন: May your family stay safe!'),
        q('order', 2, 'stype.exclamatory_optative', { prompt: { bn: 'সাজাও: "আকাশটা কত সুন্দর!"' }, answer: ['How', 'beautiful', 'the', 'sky', 'is!'] }, 'আগে **How** beautiful, তারপর কর্তা the sky, শেষে is। যেমন: How sweet the song is!'),
        q('translate', 2, 'stype.exclamatory_optative', { prompt: { bn: 'কী দারুণ আইডিয়া!' }, accept: ['What a great idea!', 'What a wonderful idea!', 'What a brilliant idea!', 'What an idea!', 'What a nice idea!'] }, 'idea একটা, তাই **What a** তারপর গুণের শব্দ আর idea, শেষে !। যেমন: What a clever plan!'),
        q('translate', 3, 'stype.exclamatory_optative', { prompt: { bn: 'তুমি সফল হও!' }, accept: ['May you succeed!', 'May you be successful!', 'May you be happy and successful!'] }, 'শুভকামনা জানাতে **May** আগে, তারপর you আর মূল রূপ succeed বা be। যেমন: May you win!'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Identifying a sentence by its job', bn: 'কাজ দেখে বাক্যের প্রকার চেনা' },
      minutes: 12,
      concepts: ['stype.identify'],
      learn: 'পরীক্ষায় প্রায়ই আসে: "**Identify the type of sentence**" বা "**Change into …**"। চেনার চাবিকাঠি — বাক্যটা **কী কাজ** করছে: জানাচ্ছে (assertive), জানতে চাইছে (interrogative), করতে বলছে (imperative), অনুভূতি প্রকাশ করছে (exclamatory), নাকি প্রার্থনা করছে (optative)। শেষ চিহ্ন সাহায্য করে, কিন্তু সবসময় নয়।',
      why: '"Could you please help me?" — প্রশ্নচিহ্ন আছে, কিন্তু কাজে অনুরোধ। "I wonder where he is." — প্রশ্নের মতো, কিন্তু assertive। শুধু চিহ্ন দেখে উত্তর দিলে এই ফাঁদে পড়বে। বাক্যের প্রকার জানা Voice, Narration আর Transformation-এর ভিত্তিও।',
      concept: `বাংলা ব্যাকরণেও এই ভাগ আছে: নির্দেশক, প্রশ্নবোধক, অনুজ্ঞাসূচক, বিস্ময়সূচক, প্রার্থনাসূচক — নামগুলো চেনা।

ইংরেজিতে ঠিক একই পাঁচটা:
| বাংলা | ইংরেজি |
|---|---|
| নির্দেশক | assertive |
| প্রশ্নবোধক | interrogative |
| অনুজ্ঞাসূচক | imperative |
| বিস্ময়সূচক | exclamatory |
| প্রার্থনাসূচক | optative |`,
      explain: `**চেনার তালিকা:**

| প্রকার | কাজ | সংকেত | উদাহরণ |
|---|---|---|---|
| assertive | তথ্য / মত জানায় | কর্তা + ক্রিয়া, শেষে . | The sun rises in the east. |
| interrogative | প্রশ্ন করে | সাহায্যকারী / wh- আগে, শেষে ? | Where is the station? |
| imperative | আদেশ / অনুরোধ / নিষেধ | মূল ক্রিয়া, Please, Don't, Let's দিয়ে শুরু | Please wait here. |
| exclamatory | তীব্র অনুভূতি | What a / How + কর্তা আগে, শেষে ! | What a hot day! |
| optative | শুভেচ্ছা / প্রার্থনা | May, Long live, Wish | May God bless you! |

**ফাঁদগুলো:**
- **Could you please …?** — গঠনে interrogative, কাজে ভদ্র অনুরোধ। পরীক্ষায় সাধারণত **interrogative** ধরা হয় (গঠন দেখে)।
- **I wonder where he is.** — প্রশ্নের ভাব থাকলেও **assertive** (শেষে full stop)।
- **Let's go.** — imperative (কর্তা নেই, মূল ক্রিয়া দিয়ে প্রস্তাব)।
- **Help!** — একা একটা ক্রিয়া, জোরালো — **imperative** (আদেশ: আমাকে সাহায্য করো)।
- **Alas! He is dead.** — Alas-সহ পুরো বাক্য **exclamatory**।
- **Wish you a happy journey.** — **optative**।

**সহজ রূপান্তর (বিস্তারিত L5-এ):**
- assertive → interrogative: He is honest. → **Is he** honest?
- exclamatory → assertive: What a lovely day! → It is a **very** lovely day.
- imperative → assertive: Please help me. → I **request you to** help me.

**কৌশল:** তিন ধাপ — (১) প্রথম শব্দ দেখো: May / Long live → optative; মূল ক্রিয়া / Please / Don't / Let's → imperative; What a / How + কর্তা আগে → exclamatory। (২) সাহায্যকারী বা wh- কর্তার আগে আর শেষে ? → interrogative। (৩) বাকি সব → assertive।

**অনুবাদের সময়:** বাংলা বাক্যের প্রকারটা আগে চিনে নাও — অনুজ্ঞা হলে ইংরেজিতে মূল ক্রিয়া দিয়ে শুরু, প্রার্থনা হলে May দিয়ে, বিস্ময় হলে What a / How দিয়ে। প্রকার ঠিক হলে গঠনও ঠিক হবে।`,
      rules: [
        { formula: 'May / Long live → optative · base verb / Please / Don\'t / Let\'s → imperative', note: 'May বা Long live — প্রার্থনা; মূল ক্রিয়া, Please, Don\'t, Let\'s — অনুজ্ঞা।' },
        { formula: 'What a / How + subject + verb ! → exclamatory · auxiliary first + ? → interrogative · else → assertive', note: 'What a / How-এ কর্তা আগে — বিস্ময়; সাহায্যকারী আগে — প্রশ্ন; বাকি — বিবৃতি।' },
      ],
      examples: [
        ex('সূর্য পূর্ব দিকে ওঠে।', 'The sun rises in the east.', 'assertive — তথ্য।'),
        ex('স্টেশন কোথায়?', 'Where is the station?', 'interrogative — প্রশ্ন।'),
        ex('দয়া করে এখানে অপেক্ষা করুন।', 'Please wait here.', 'imperative — অনুরোধ।'),
        ex('কী গরম দিন!', 'What a hot day!', 'exclamatory — অনুভূতি।'),
        ex('তোমার যাত্রা শুভ হোক।', 'Wish you a happy journey.', 'optative — শুভেচ্ছা।'),
        ex('ভাবছি সে কোথায়।', 'I wonder where he is.', 'প্রশ্নের ভাব, কিন্তু assertive।'),
      ],
      translate: [
        { bn: 'সে কি সৎ?', en: 'Is he honest?', note: 'প্রশ্ন — interrogative।' },
        { bn: 'দরজায় তালা দাও।', en: 'Lock the door.', note: 'আদেশ — imperative।' },
        { bn: 'কী সুন্দর ছবি!', en: 'What a beautiful picture!' },
        { bn: 'ঈশ্বর তোমার মঙ্গল করুন!', en: 'May God bless you!' },
      ],
      rightWrong: [
        { wrong: 'I wonder where is he?', right: 'I wonder where he is.', why: 'পরোক্ষ প্রশ্ন — assertive গঠন, শেষে full stop।' },
        { wrong: 'What a hot day is it!', right: 'What a hot day it is!', why: 'বিস্ময়ে কর্তা আগে।' },
        { wrong: 'Please you wait here.', right: 'Please wait here.', why: 'imperative-এ কর্তা you লুকিয়ে থাকে।' },
      ],
      mistakes: [
        { title: 'শুধু শেষ চিহ্ন দেখে প্রকার বলা', body: '**I asked where he lived.** — প্রশ্নের ভাব, কিন্তু assertive। **Help!** — ! আছে, কিন্তু imperative। প্রথম শব্দ আর শব্দক্রম দেখে প্রকার ঠিক করো।' },
        { title: 'imperative-এ you বসানো', body: '**Please you sit, You don\'t shout** — imperative-এ কর্তা লুকোনো থাকে। লেখো: **Please sit. Don\'t shout.** (জোর দিতে কখনো কখনো You বসে — পরীক্ষায় এড়িয়ে চলো।)' },
      ],
      realLife: 'নোটিসে সব প্রকার একসঙ্গে: **"Attention! The office will remain closed on Monday. Please collect your documents by Saturday. Do you have any questions? Contact the front desk."** — exclamatory, assertive, imperative, interrogative।',
      revision: [
        'assertive — জানায়; interrogative — জানতে চায়; imperative — করতে বলে।',
        'exclamatory — অনুভূতি (What a / How …!); optative — প্রার্থনা (May …!)।',
        'প্রথম শব্দ আর শব্দক্রম দেখে প্রকার চেনো, শুধু শেষ চিহ্ন দেখে নয়।',
        'I wonder where he is — গঠনে বিবৃতি, তাই assertive।',
      ],
      items: [
        q('mcq', 1, 'stype.identify', { prompt: { en: 'The shop opens at nine.', bn: 'বাক্যটি কোন প্রকারের?' }, options: ['assertive', 'imperative', 'optative'], answer: 0, whyWrong: [null, 'আদেশ নয় — তথ্য।', 'প্রার্থনা নয় — তথ্য।'] }, 'দোকান কখন খোলে, বাক্যটা শুধু সেই তথ্য জানাচ্ছে আর শেষে full stop, তাই **assertive**। যেমন: The office closes at five.'),
        q('mcq', 1, 'stype.identify', { prompt: { en: 'Don\'t touch the switch.', bn: 'বাক্যটি কোন প্রকারের?' }, options: ['interrogative', 'imperative', 'exclamatory'], answer: 1, whyWrong: ['প্রশ্ন নয়।', null, 'অনুভূতি নয় — নিষেধ।'] }, '**Don\'t** দিয়ে সুইচ ছুঁতে বারণ করা হচ্ছে; আদেশ বা নিষেধের বাক্য হল imperative। যেমন: Don\'t open the box.'),
        q('mcq', 2, 'stype.identify', { prompt: { en: 'Long live our Constitution!', bn: 'বাক্যটি কোন প্রকারের?' }, options: ['exclamatory', 'optative', 'assertive'], answer: 1, whyWrong: ['! থাকলেও কাজ প্রার্থনা।', null, 'তথ্য নয় — প্রার্থনা।'] }, '**Long live** দিয়ে দীর্ঘস্থায়ী হওয়ার কামনা জানানো হচ্ছে, কামনা বা প্রার্থনার বাক্য হল optative। যেমন: Long live the Republic!'),
        q('mcq', 2, 'stype.identify', { prompt: { en: 'How quickly time passes!', bn: 'বাক্যটি কোন প্রকারের?' }, options: ['interrogative', 'exclamatory', 'imperative'], answer: 1, whyWrong: ['কর্তা ক্রিয়ার আগে আর শেষে ! — প্রশ্ন নয়।', null, 'আদেশ নয়।'] }, 'How + কর্তা + ক্রিয়া + ! — exclamatory।'),
        q('mcq', 3, 'stype.identify', { prompt: { en: 'I wonder why she left early.', bn: 'বাক্যটি কোন প্রকারের?' }, options: ['interrogative', 'assertive', 'imperative'], answer: 1, whyWrong: ['পরোক্ষ প্রশ্ন — গঠনে বিবৃতি।', null, 'আদেশ নয়।'] }, 'why থাকলেও কিছু জিজ্ঞেস করা হচ্ছে না; I wonder দিয়ে নিজের ভাবনা জানানো হচ্ছে, তাই **assertive**। যেমন: I know where he lives.'),
        q('mcq', 3, 'stype.identify', { prompt: { en: 'Let\'s celebrate the victory.', bn: 'বাক্যটি কোন প্রকারের?' }, options: ['assertive', 'imperative', 'optative'], answer: 1, whyWrong: ['তথ্য নয় — প্রস্তাব।', null, 'May / Long live নেই।'] }, '**Let\'s** দিয়ে একসঙ্গে উদ্‌যাপনের প্রস্তাব দেওয়া হচ্ছে; প্রস্তাব, আদেশ, অনুরোধ সবই imperative। যেমন: Let\'s take a break.'),
        q('mcq', 2, 'stype.identify', { prompt: { en: 'Has the parcel arrived?', bn: 'বাক্যটি কোন প্রকারের?' }, options: ['interrogative', 'assertive', 'exclamatory'], answer: 0, whyWrong: [null, 'has কর্তার আগে আর ? — প্রশ্ন।', 'অনুভূতি নয়।'] }, '**Has** কর্তা the parcel-এর আগে আর শেষে ?, মানে কিছু জানতে চাওয়া হচ্ছে, তাই interrogative। যেমন: Have you eaten?'),
        q('fill', 1, 'stype.identify', { prompt: { en: '"May you be happy!" is an ___ sentence.', bn: 'প্রার্থনাসূচক বাক্যের ইংরেজি নাম লেখো।' }, accept: ['optative'] }, 'May you দিয়ে শুভকামনা জানানো হচ্ছে; এমন প্রার্থনার বাক্যের নাম **optative**। যেমন: "May you prosper!" is also optative.'),
        q('fill', 2, 'stype.identify', { prompt: { en: '"Please close the gate." is an ___ sentence.', bn: 'অনুজ্ঞাসূচক বাক্যের ইংরেজি নাম লেখো।' }, accept: ['imperative'] }, 'Please close দিয়ে অনুরোধ করা হচ্ছে; আদেশ বা অনুরোধের বাক্যের নাম **imperative**। যেমন: "Bring some water." is also imperative.'),
        q('error', 2, 'stype.identify', { prompt: TAP, segments: ['What a hot day', 'is it', 'today!'], wrong: 1, fix: 'it is' }, 'What a দিয়ে বিস্ময়বাক্যে কর্তা আগে, ক্রিয়া পরে: **it is**; is it হলে প্রশ্নের ক্রম হয়। যেমন: What a fine day it is!'),
        q('error', 3, 'stype.identify', { prompt: TAP, segments: ['Please', 'you wait', 'outside the room.'], wrong: 1, fix: 'wait' }, 'আদেশ বা অনুরোধে কর্তা you লেখা হয় না, তাই Please-এর পরে সরাসরি **wait**। যেমন: Please stand here.'),
        q('translate', 2, 'stype.identify', { prompt: { bn: 'দরজায় তালা দাও।' }, accept: ['Lock the door.', 'Please lock the door.'] }, '"তালা দাও" আদেশ, তাই কর্তা ছাড়া মূল ক্রিয়া **Lock** দিয়ে শুরু; please দিলে ভদ্র হয়। যেমন: Switch off the fan.'),
        q('translate', 3, 'stype.identify', { prompt: { bn: 'কী সুন্দর ছবি!' }, accept: ['What a beautiful picture!', 'What a lovely picture!', 'What a beautiful painting!', 'What a nice picture!'] }, 'মুগ্ধ ভাব প্রকাশে **What a** তারপর গুণের শব্দ আর picture, শেষে !। যেমন: What a lovely garden!'),
      ],
    }),
  ],
};
