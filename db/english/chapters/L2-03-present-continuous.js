'use strict';

/**
 * L2-03 Present Continuous Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: meaning (now, around now, temporary, changing, planned future), am / is / are + -ing in all four sentence
 * forms, -ing spelling, stative verbs, Bengali "করছি" and its traps. "for / since + করছি" → L2-05.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-03-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-03',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'এখন যে কাজ চলছে, এই কদিন যা চলছে, আর পাকা করা ভবিষ্যৎ পরিকল্পনা — "আমি পড়ছি / সে আসছে" — ইংরেজিতে am / is / are + -ing। হ্যাঁ-বাচক, না-বাচক, প্রশ্ন, -ing বানানের নিয়ম, আর যে ক্রিয়াগুলো সাধারণত -ing হয় না (know, like, want)।',
    en: 'Actions happening now or around now, temporary situations and fixed plans: am / is / are + -ing, spelling, and stative verbs.',
  },
  prerequisites: ['L2-02'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'When to use the present continuous', bn: 'Present Continuous কখন ব্যবহার করব' },
      minutes: 12,
      concepts: ['tense.present_continuous.use'],
      learn: 'Present continuous (ঘটমান বর্তমান) বলে এমন কাজ যা **এখন চলছে** (She is cooking now), **এই কদিন চলছে** (I am reading a novel these days), **সাময়িক** (He is staying with his uncle this month), **বদলাচ্ছে** (Prices are rising), আর **পাকা ভবিষ্যৎ পরিকল্পনা** (I am meeting the officer tomorrow)। রোজকার অভ্যাস বা চিরসত্যে এটা বসে না।',
      why: 'ভারতীয় ইংরেজির সবচেয়ে চেনা ভুল — "I am going to office daily", "She is knowing English"। পরীক্ষায় present indefinite বনাম present continuous বাছাই প্রায় প্রতি বছর আসে। কাজটা এখন চলছে নাকি রোজ হয় — এই একটা প্রশ্নই উত্তর ঠিক করে দেয়।',
      concept: `বাংলায় "-ছি / -ছে / -ছেন" — "আমি পড়**ছি**", "সে আস**ছে**"।

কিন্তু বাংলায় আমরা "-ছি" অনেক জায়গায় বলি যেখানে ইংরেজিতে continuous চলে না:
- "আমি রোজ অফিস **যাচ্ছি**" — না, রোজকার কাজ: I **go** to the office every day।
- "আমি ওকে **চিনছি** না" — না: I **do not know** him।

ইংরেজিতে continuous মানে কাজটা **একটা সময়ের মধ্যে চলমান** — এখন, এই কদিন, বা সাময়িক।`,
      explain: `**পাঁচটা ব্যবহার:**

| ব্যবহার | উদাহরণ | সংকেত শব্দ |
|---|---|---|
| এখন চলছে | She **is cooking** now. | now, right now, at the moment, Look!, Listen! |
| এই কদিন চলছে (এই মুহূর্তে না-ও হতে পারে) | I **am reading** a novel by Bibhutibhushan these days. | these days, this week, currently |
| সাময়িক অবস্থা | He **is staying** with his uncle this month. | this month, for now |
| বদলাচ্ছে / বাড়ছে | Prices **are rising**. The city **is growing**. | — |
| পাকা পরিকল্পনা (ভবিষ্যৎ) | I **am meeting** the officer tomorrow. | tomorrow, next week + আগে থেকে ঠিক করা |

**present indefinite বনাম present continuous:**
- I **live** in Howrah. (স্থায়ী) — I **am living** in a hostel this year. (সাময়িক)
- He **teaches** English. (পেশা) — He **is teaching** Class Nine today. (আজকের কাজ)
- Water **boils** at 100°C. (চিরসত্য) — The water **is boiling**. Turn off the gas. (এখন)

**always + continuous** — বিরক্তি বোঝাতে: He **is always coming** late! (সবসময়ই দেরি করে — রাগের সুরে)

**Look! / Listen!** দিয়ে শুরু হলে প্রায় সবসময় continuous: **Look!** The bus **is coming**.

**কৌশল:** বাক্যে every day, always, usually, often থাকলে present indefinite; now, at the moment, these days, Look! থাকলে continuous। সংকেত না থাকলে ভাবো — কাজটা কি এই মুহূর্তে বা এই সময়টুকুতে চলছে?

**অনুবাদের সময়:** "সে এখন ঘুমোচ্ছে" — She is sleeping now; কিন্তু "সে রোজ দশটায় ঘুমোয়" — She sleeps at ten every day। বাংলার "-ছে" আর "-য়" আলাদা করে খেয়াল করো।`,
      rules: [
        { formula: 'now / at the moment / these days → am / is / are + V-ing', note: 'এখন বা এই কদিন চলছে — continuous।' },
        { formula: 'fixed plan: I am meeting him tomorrow.', note: 'আগে থেকে ঠিক করা ভবিষ্যৎ পরিকল্পনাতেও continuous।' },
      ],
      examples: [
        ex('মা এখন রান্না করছেন।', 'Mother is cooking now.', 'এখন চলছে।'),
        ex('আমি এই কদিন বিভূতিভূষণের একটা উপন্যাস পড়ছি।', 'I am reading a novel by Bibhutibhushan these days.', 'এই কদিন চলছে।'),
        ex('সে এই মাসটা মামার বাড়িতে থাকছে।', 'He is staying with his uncle this month.', 'সাময়িক।'),
        ex('জিনিসের দাম বাড়ছে।', 'Prices are rising.', 'বদলাচ্ছে।'),
        ex('আমি কাল অফিসারের সঙ্গে দেখা করছি।', 'I am meeting the officer tomorrow.', 'পাকা পরিকল্পনা।'),
        ex('দেখো! বাসটা আসছে।', 'Look! The bus is coming.', 'Look! — এখন চলছে।'),
      ],
      translate: [
        { bn: 'সে এখন ঘুমোচ্ছে।', en: 'She is sleeping now.', note: 'এখন — continuous।' },
        { bn: 'আমরা এই বছর হস্টেলে থাকছি।', en: 'We are living in a hostel this year.', note: 'সাময়িক — continuous।' },
        { bn: 'শোনো! কেউ দরজায় টোকা দিচ্ছে।', en: 'Listen! Someone is knocking at the door.' },
        { bn: 'আমার দাদা পরের সপ্তাহে বিয়ে করছে।', en: 'My brother is getting married next week.' },
      ],
      rightWrong: [
        { wrong: 'I am going to office daily.', right: 'I go to the office every day.', why: 'রোজকার কাজ — present indefinite।' },
        { wrong: 'Look! The baby sleeps.', right: 'Look! The baby is sleeping.', why: 'Look! — এখন চলছে, continuous।' },
        { wrong: 'Water is boiling at 100°C.', right: 'Water boils at 100°C.', why: 'চিরসত্য — present indefinite।' },
      ],
      mistakes: [
        { title: 'রোজকার কাজে -ing', body: '**I am going to office daily. She is taking tea every morning.** — ভুল। daily, every day, always থাকলে present indefinite: **I go … She takes …**।' },
        { title: 'এখনকার কাজে সাধারণ বর্তমান', body: '**Don\'t disturb, I study.** — এই মুহূর্তের কাজ: **Don\'t disturb me, I am studying.**' },
      ],
      realLife: 'ফোনে: **"I am coming, I am just two minutes away."** অফিসে: **"We are working on your file."** বন্ধুকে: **"I am preparing for the Police SI exam these days."**',
      revision: [
        'এখন, এই কদিন, সাময়িক, বদলাচ্ছে — continuous।',
        'পাকা ভবিষ্যৎ পরিকল্পনাতেও continuous।',
        'রোজকার অভ্যাস আর চিরসত্যে নয়।',
        'Look! / Listen! — প্রায় সবসময় continuous।',
      ],
      items: [
        q('mcq', 1, 'tense.present_continuous.use', { prompt: { en: 'Please be quiet. The baby ___.', bn: '"চুপ করো, বাচ্চাটা ঘুমোচ্ছে।"' }, options: ['sleeps', 'is sleeping', 'sleep'], answer: 1, whyWrong: ['এখন চলছে — continuous লাগবে।', null, 'এখন চলছে, আর baby একজন।'] }, '"চুপ করো" বলার কারণ বাচ্চাটা এই মুহূর্তে ঘুমোচ্ছে, তাই **is sleeping**। যেমন: Wait, he is praying.'),
        q('mcq', 1, 'tense.present_continuous.use', { prompt: { en: 'My father ___ to the office every day.', bn: '"বাবা রোজ অফিস যান।"' }, options: ['is going', 'goes', 'are going'], answer: 1, whyWrong: ['রোজকার কাজে -ing নয়।', null, 'রোজকার কাজ; father একজন।'] }, 'every day মানে রোজকার কাজ, তাই সাধারণ বর্তমান; father একজন বলে **goes**। যেমন: My mother cooks every day.'),
        q('mcq', 2, 'tense.present_continuous.use', { prompt: { en: 'I ___ the DM tomorrow at eleven.', bn: '"কাল এগারোটায় আমি ডিএম-এর সঙ্গে দেখা করছি।" (আগে থেকে ঠিক)' }, options: ['meet', 'am meeting', 'met'], answer: 1, whyWrong: ['পাকা পরিকল্পনায় continuous বেশি স্বাভাবিক।', null, 'ভবিষ্যতের কথায় অতীত নয়।'] }, 'আগে থেকে ঠিক করা সাক্ষাৎ, আর tomorrow ভবিষ্যৎ বলছে; এমন পরিকল্পনায় **am meeting** সবচেয়ে স্বাভাবিক। যেমন: I am leaving tonight.'),
        q('mcq', 2, 'tense.present_continuous.use', { prompt: { en: 'The price of onions ___ every week.', bn: '"পেঁয়াজের দাম প্রতি সপ্তাহে বাড়ছে।"' }, options: ['is rising', 'rise', 'rising'], answer: 0, whyWrong: [null, 'price একবচন, আর বদলাচ্ছে — continuous।', 'is ছাড়া -ing একা বসে না।'] }, 'দাম একটু একটু করে বদলে চলেছে, তাই **is rising**; price একবচন বলে is। যেমন: The days are getting longer.'),
        q('mcq', 3, 'tense.present_continuous.use', { prompt: { bn: 'কোন বাক্যে continuous ঠিক নয়?' }, options: ['The sun is setting now.', 'The sun is rising in the east every day.', 'Look! The sun is coming out.'], answer: 1, whyWrong: ['now — ঠিক আছে।', null, 'Look! — ঠিক আছে।'] }, 'সূর্যের রোজ পূর্বে ওঠা চিরসত্য, তাই is rising নয়, **rises** হবে। যেমন: The earth moves round the sun.'),
        q('mcq', 3, 'tense.present_continuous.use', { prompt: { en: 'He ___ in a mess this year, but his home is in Bankura.', bn: '"এই বছর সে মেসে থাকছে, কিন্তু বাড়ি বাঁকুড়ায়।"' }, options: ['lives', 'is living', 'live'], answer: 1, whyWrong: ['সাময়িক থাকা — continuous ভালো।', null, 'he-র সঙ্গে live চলে না।'] }, 'this year বলছে মেসে থাকাটা কিছুদিনের ব্যবস্থা, তাই **is living** বেশি মানায়। যেমন: She is working in Siliguri this month.'),
        q('fill', 1, 'tense.present_continuous.use', { prompt: { en: 'Look! The bus is ___.', bn: '"দেখো! বাসটা আসছে।" (come)' }, accept: ['coming'] }, 'Look! মানে ঘটনাটা চোখের সামনে চলছে, তাই is-এর পরে ing রূপ; come-এর e বাদ: **coming**। যেমন: Look! It is raining.'),
        q('fill', 2, 'tense.present_continuous.use', { prompt: { en: 'Water ___ at 100 degrees Celsius.', bn: '"জল একশো ডিগ্রিতে ফোটে।" (boil)' }, accept: ['boils'] }, 'জল ফোটার তাপমাত্রা সবসময়ের সত্য, তাই সাধারণ বর্তমান; Water একবচন বলে **boils**। যেমন: Ice melts in the sun.'),
        q('error', 2, 'tense.present_continuous.use', { prompt: TAP, segments: ['My sister', 'is taking tea', 'every morning.'], wrong: 1, fix: 'takes tea' }, 'every morning মানে রোজকার অভ্যাস, তাই is taking নয়, **takes**। বাংলার "খায়" অভ্যাস বোঝায়। যেমন: He reads every night.'),
        q('error', 3, 'tense.present_continuous.use', { prompt: TAP, segments: ['Don\'t make noise,', 'the students write', 'their exam.'], wrong: 1, fix: 'the students are writing' }, '"গোলমাল কোরো না" বলছে পরীক্ষা এখনই চলছে, তাই **are writing**। যেমন: Keep quiet, Father is sleeping.'),
        q('correct', 2, 'tense.present_continuous.use', { prompt: { en: 'Look! The baby sleeps.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Look! The baby is sleeping.'] }, 'Look! মানে এখন যা হচ্ছে তা দেখতে বলা, তাই sleeps নয়, **is sleeping**। যেমন: Look! The boy is climbing the tree.'),
        q('translate', 2, 'tense.present_continuous.use', { prompt: { bn: 'শোনো! কেউ দরজায় টোকা দিচ্ছে।' }, accept: ['Listen! Someone is knocking at the door.', 'Listen! Somebody is knocking at the door.', 'Listen! Someone is knocking on the door.', 'Listen! Somebody is knocking on the door.'] }, 'শোনো! বলছে টোকার শব্দ এখনই হচ্ছে, তাই **is knocking**; Someone একজন ধরা হয়, তাই is। যেমন: Listen! Somebody is singing.'),
        q('translate', 3, 'tense.present_continuous.use', { prompt: { bn: 'আমার দাদা পরের সপ্তাহে বিয়ে করছে।' }, accept: ['My brother is getting married next week.', 'My elder brother is getting married next week.', 'My brother is marrying next week.'] }, 'বিয়ে আগে থেকে ঠিক হয়ে আছে, তাই next week থাকলেও **is getting married** বলা যায়। যেমন: She is joining the office on Monday.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Form: am / is / are + -ing in all four sentence types', bn: 'গঠন: am / is / are + -ing — হ্যাঁ, না, প্রশ্ন, WH' },
      minutes: 12,
      concepts: ['tense.present_continuous.form'],
      learn: 'গঠন: **কর্তা + am / is / are + V-ing**। I → **am**, he / she / it / একজন → **is**, we / you / they / বহুবচন → **are**। না-বাচক: am / is / are-এর পরে **not**। প্রশ্ন: **Am / Is / Are + কর্তা + V-ing?** WH প্রশ্ন: **WH + am / is / are + কর্তা + V-ing?** এখানে do / does লাগে না।',
      why: '"She cooking", "They is playing", "Why you are crying?", "Does he working?" — এই চারটে ভুলই পরীক্ষায় আর কথায় সবচেয়ে বেশি। am / is / are বাদ দেওয়া বা do / does মিশিয়ে ফেলা — দুটোই গঠন না জানার ফল।',
      concept: `বাংলায় "-ছি / -ছে / -ছ" ক্রিয়ার সঙ্গেই জুড়ে থাকে: পড়**ছি**, পড়**ছে**, পড়**ছ**।

ইংরেজিতে দুটো টুকরো লাগে: **am / is / are** (কর্তা অনুযায়ী) + **ক্রিয়া-ing**।
- আমি পড়ছি → I **am** read**ing**
- সে পড়ছে → She **is** read**ing**
- তারা পড়ছে → They **are** read**ing**

একটা টুকরো বাদ পড়লেই বাক্য ভুল: ✗ She reading, ✗ She is read।`,
      explain: `**চার রূপ (ক্রিয়া: read):**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + am / is / are + V-ing | She **is reading**. |
| না-বাচক | কর্তা + am / is / are + **not** + V-ing | She **is not reading**. |
| প্রশ্ন | **Am / Is / Are** + কর্তা + V-ing? | **Is** she **reading**? |
| WH প্রশ্ন | WH + am / is / are + কর্তা + V-ing? | **What is** she **reading**? |

**কর্তা অনুযায়ী:**

| কর্তা | সাহায্যকারী | সংক্ষেপ |
|---|---|---|
| I | am | I'm |
| he / she / it / Ram / the boy | is | he's, she's, it's |
| we / you / they / the boys | are | we're, you're, they're |

**না-বাচকের সংক্ষেপ:** is not = **isn't**, are not = **aren't**, কিন্তু am not-এর সংক্ষেপ **I'm not** (✗ I amn't)।

**ছোট উত্তর:** Are you coming? — **Yes, I am.** / **No, I'm not.** Is it raining? — **Yes, it is.** / **No, it isn't.**

**do / does নয়:** continuous-এ সাহায্যকারী আগে থেকেই আছে (am / is / are), তাই do / does আসে না:
- ✗ **Does** he **working**? → ✓ **Is** he **working**?
- ✗ He **does not** working. → ✓ He **is not** working.

**কে কর্তা হলে:** **Who is calling?** (কে ফোন করছে?) — who নিজেই কর্তা, is সরাসরি।

**কৌশল:** continuous বাক্য বানাতে আগে কর্তা দেখে am / is / are বাছো, তারপর ক্রিয়ায় -ing। প্রশ্নে শুধু am / is / are-কে কর্তার আগে টেনে আনো।

**পরীক্ষার ফাঁদ:** কর্তা দূরে থাকলে am / is / are মেলাতে ভুল হয় — The boys in the last bench **are** talking (boys বহুবচন, bench নয়)। আর প্রশ্নের শেষে উত্তর লেখার সময় ছোট উত্তরে -ing রাখবে না: Yes, they are।

**অনুবাদের সময়:** "তুমি কেন কাঁদছ?" — Why are you crying?; "সে কী রান্না করছে?" — What is she cooking?; "তারা খেলছে না" — They are not playing। প্রশ্নে বাংলার মতো "you are" ক্রমে লিখে ফেলো না।`,
      rules: [
        { formula: 'I am · he / she / it is · we / you / they are + V-ing', note: 'কর্তা অনুযায়ী am / is / are, তারপর -ing।' },
        { formula: 'Am / Is / Are + subject + V-ing? · WH + is / are + subject + V-ing?', note: 'প্রশ্নে am / is / are কর্তার আগে, do / does লাগে না।' },
      ],
      examples: [
        ex('সে খবরের কাগজ পড়ছে।', 'She is reading the newspaper.', 'is + -ing — এই নিয়ম।'),
        ex('তারা মাঠে খেলছে না।', 'They are not playing in the field.', 'are not + -ing — এই নিয়ম।'),
        ex('তুমি কি আমার কথা শুনছ?', 'Are you listening to me?', 'Are + কর্তা + -ing।'),
        ex('তুমি কেন কাঁদছ?', 'Why are you crying?', 'WH + are + কর্তা।'),
        ex('কে ফোন করছে?', 'Who is calling?', 'who কর্তা — সরাসরি is।'),
        ex('আমি এখন কাজ করছি না।', 'I am not working now.', 'am not + -ing — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'সে কী রান্না করছে?', en: 'What is she cooking?', note: 'WH + is + কর্তা।' },
        { bn: 'বৃষ্টি হচ্ছে কি?', en: 'Is it raining?', note: 'Is + it + -ing — এই নিয়ম।' },
        { bn: 'ছেলেরা পড়াশোনা করছে না।', en: 'The boys are not studying.' },
        { bn: 'তুমি কোথায় যাচ্ছ?', en: 'Where are you going?' },
      ],
      rightWrong: [
        { wrong: 'She cooking rice.', right: 'She is cooking rice.', why: 'is বাদ দেওয়া যায় না।' },
        { wrong: 'Why you are crying?', right: 'Why are you crying?', why: 'প্রশ্নে are কর্তার আগে।' },
        { wrong: 'Does he working today?', right: 'Is he working today?', why: 'continuous-এ do / does নয়।' },
      ],
      mistakes: [
        { title: 'am / is / are বাদ দেওয়া', body: '**I going, She reading, They playing** — বাংলায় একটাই শব্দ "যাচ্ছি", তাই ইংরেজিতেও একটা শব্দ লিখে ফেলি। ঠিক: **I am going, She is reading, They are playing**।' },
        { title: 'কর্তার সঙ্গে am / is / are না মেলানো', body: '**They is, The boys is, I is, He are** — ভুল। একজন → is, অনেকে / you → are, I → am।' },
      ],
      realLife: 'ফোনে: **"Who is speaking?" — "I am calling from the bank."** অফিসে: **"Are you coming to the meeting?" — "Yes, I am."** বাসে: **"Where is this bus going?"**',
      revision: [
        'কর্তা + am / is / are + V-ing।',
        'না-বাচক: am / is / are + not + V-ing।',
        'প্রশ্ন: Am / Is / Are + কর্তা + V-ing?',
        'continuous-এ do / does লাগে না।',
      ],
      items: [
        q('mcq', 1, 'tense.present_continuous.form', { prompt: { en: 'They ___ playing cricket.', bn: 'ঠিক সাহায্যকারী বাছো।' }, options: ['is', 'are', 'am'], answer: 1, whyWrong: ['they বহুবচন।', null, 'am শুধু I-এর সঙ্গে।'] }, 'কর্তা They বহুবচন, তাই playing-এর আগে সাহায্যকারী **are**। যেমন: We are waiting.'),
        q('mcq', 1, 'tense.present_continuous.form', { prompt: { bn: '"সে রান্না করছে।" — কোনটি ঠিক?' }, options: ['She cooking.', 'She is cooking.', 'She is cook.'], answer: 1, whyWrong: ['is লাগবে।', null, 'ক্রিয়ায় -ing লাগবে।'] }, 'চলতে থাকা কাজে দুটো জিনিস লাগে, **is** আর ক্রিয়ার ing রূপ: is cooking। যেমন: He is reading.'),
        q('mcq', 2, 'tense.present_continuous.form', { prompt: { bn: '"তুমি কেন হাসছ?" — কোনটি ঠিক?' }, options: ['Why you are laughing?', 'Why are you laughing?', 'Why do you laughing?'], answer: 1, whyWrong: ['are কর্তার আগে।', null, 'continuous-এ do নয়।'] }, 'প্রশ্নে সাজানো হয় Why, তারপর **are**, তারপর কর্তা you, শেষে laughing। যেমন: Where are they going?'),
        q('mcq', 2, 'tense.present_continuous.form', { prompt: { en: 'He is working.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['He does not working.', 'He is not working.', 'He not is working.'], answer: 1, whyWrong: ['continuous-এ does নয়।', null, 'not বসে is-এর পরে।'] }, 'চলতে থাকা কাজকে না-বাচক করতে **is**-এর ঠিক পরে not বসে, does লাগে না। যেমন: She is not sleeping.'),
        q('mcq', 3, 'tense.present_continuous.form', { prompt: { en: 'Are you coming with us?', bn: 'ঠিক ছোট উত্তর কোনটি?' }, options: ['Yes, I do.', 'Yes, I am.', 'Yes, I coming.'], answer: 1, whyWrong: ['প্রশ্নে are — উত্তরেও am।', null, 'ছোট উত্তরে -ing থাকে না।'] }, 'প্রশ্ন শুরু Are দিয়ে, তাই ছোট উত্তরেও be বসে; you বদলে I হয়, তাই **I am**। যেমন: Are you ready? Yes, I am.'),
        q('mcq', 3, 'tense.present_continuous.form', { prompt: { bn: '"I am not" — সংক্ষেপে কোনটি ঠিক?' }, options: ['I amn\'t', 'I\'m not', 'I isn\'t'], answer: 1, whyWrong: ['amn\'t বলে কোনো রূপ নেই।', null, 'I-এর সঙ্গে is নয়।'] }, 'I-এর সঙ্গে am বসে, আর ছোট করলে **I\'m not** হয়; amn\'t সাধারণ ইংরেজিতে চলে না। যেমন: I\'m not tired.'),
        q('fill', 1, 'tense.present_continuous.form', { prompt: { en: 'I ___ writing a letter.', bn: '"আমি একটা চিঠি লিখছি।"' }, accept: ['am'] }, 'কর্তা **I**, তাই writing-এর আগে সাহায্যকারী am ছাড়া আর কিছু বসে না। যেমন: I am cooking rice.'),
        q('fill', 2, 'tense.present_continuous.form', { prompt: { en: 'Where ___ you going?', bn: '"তুমি কোথায় যাচ্ছ?"' }, accept: ['are'] }, 'কর্তা you-র সঙ্গে **are** বসে, একজনকে বোঝালেও; প্রশ্নে সেটা কর্তার আগে আসে। যেমন: What are you doing?'),
        q('order', 2, 'tense.present_continuous.form', { prompt: { bn: 'সাজাও: "সে কী রান্না করছে?"' }, answer: ['What', 'is', 'she', 'cooking?'] }, 'প্রশ্নের সাজ হল What, তারপর **is**, তারপর কর্তা she, শেষে cooking। যেমন: Where is he going?'),
        q('error', 2, 'tense.present_continuous.form', { prompt: TAP, segments: ['The boys', 'is not studying', 'for the test.'], wrong: 1, fix: 'are not studying' }, 'The boys একের বেশি, তাই is not নয়, **are not** studying। যেমন: The girls are not dancing.'),
        q('error', 3, 'tense.present_continuous.form', { prompt: TAP, segments: ['Does your brother', 'working', 'in Durgapur now?'], wrong: 0, fix: 'Is your brother' }, 'পরে working, ক্রিয়ার ing রূপ আছে, তাই প্রশ্ন শুরু হবে Does নয়, **Is** দিয়ে। যেমন: Is your sister studying now?'),
        q('translate', 2, 'tense.present_continuous.form', { prompt: { bn: 'ছেলেরা পড়াশোনা করছে না।' }, accept: ['The boys are not studying.', 'The boys are not reading.'] }, '"ছেলেরা" বহুবচন আর কাজটা চলছে না, তাই **are not** + ing রূপ। যেমন: The children are not sleeping.'),
        q('translate', 3, 'tense.present_continuous.form', { prompt: { bn: 'সে কী রান্না করছে?' }, accept: ['What is she cooking?', 'What is he cooking?'] }, '"কী" হল What, তারপর **is**, কর্তা, শেষে cooking; বাংলার "সে" he বা she দুটোই হয়। যেমন: What is he reading?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Spelling of -ing forms', bn: '-ing যোগ করার বানান' },
      minutes: 10,
      concepts: ['verb.ing_spelling'],
      learn: 'বেশিরভাগ ক্রিয়ায় সরাসরি **-ing** (read → reading)। তিনটে নিয়ম: শেষে নীরব **e** থাকলে e বাদ (write → writing); এক অক্ষরের (এক স্বরধ্বনির) ক্রিয়া **একটা স্বরবর্ণ + একটা ব্যঞ্জনবর্ণে** শেষ হলে শেষ ব্যঞ্জন দ্বিগুণ (run → running); **ie** থাকলে **y** করে -ing (lie → lying)।',
      why: '"writeing", "runing", "comeing", "lieing" — লিখিত পরীক্ষায় বানান ভুলে সরাসরি নম্বর কাটে। আবেদনপত্র, রিপোর্ট বা অফিসের চিঠিতেও এই ভুল চোখে পড়ে। নিয়ম তিনটে মাত্র — একবার বুঝলে আর মুখস্থ করতে হয় না।',
      concept: `বাংলায় ক্রিয়ার সঙ্গে "-ছি" যোগ করলে বানান বদলায় না — পড় + ছি = পড়ছি।

ইংরেজিতে -ing যোগ করার সময় শেষ অক্ষর দেখে তিনটে কাজের একটা করতে হতে পারে:
১. নীরব e মোছো: make → mak**ing**
২. শেষ ব্যঞ্জন দ্বিগুণ করো: sit → si**tt**ing
৩. ie → y: die → d**y**ing

বাকি সব — শুধু -ing: play → play**ing**, read → read**ing**।`,
      explain: `**নিয়ম ১ — নীরব e বাদ:**

| ক্রিয়া | -ing |
|---|---|
| write | writing |
| come | coming |
| make | making |
| take | taking |
| give | giving |

ব্যতিক্রম: **ee, ye, oe** থাকলে e থাকে — see → seeing, agree → agreeing, dye → dyeing।

**নিয়ম ২ — শেষ ব্যঞ্জন দ্বিগুণ:** এক স্বরধ্বনির ক্রিয়া, শেষে **একটা স্বরবর্ণ + একটা ব্যঞ্জনবর্ণ**:

| ক্রিয়া | -ing |
|---|---|
| run | ru**nn**ing |
| sit | si**tt**ing |
| swim | swi**mm**ing |
| stop | sto**pp**ing |
| get | ge**tt**ing |

দ্বিগুণ হয় **না**:
- দুটো স্বরবর্ণ থাকলে: read → reading, eat → eating, wait → waiting
- দুটো ব্যঞ্জন থাকলে: help → helping, work → working
- w, x, y-তে শেষ হলে: play → playing, fix → fixing, snow → snowing
- দুই স্বরধ্বনির শব্দে জোর প্রথমে থাকলে: visit → visiting, open → opening (কিন্তু be**gin** → beginning, ad**mit** → admitting — জোর শেষে)

**নিয়ম ৩ — ie → y:**
- lie → **lying**, die → **dying**, tie → **tying**

**শেষে y থাকলে কিছুই বদলায় না:** study → studying, cry → crying, play → playing (s-এর নিয়মের সঙ্গে গুলিয়ো না — studies কিন্তু studying)।

**কৌশল:** -ing যোগ করার আগে শেষ দুটো অক্ষর দেখো — নীরব e? মুছে দাও। স্বর + ব্যঞ্জন, ছোট শব্দ? ব্যঞ্জন দ্বিগুণ। ie? y করো। বাকি সব সোজা -ing।

**অনুবাদের সময়:** "সে সাঁতার কাটছে" — She is swimming (mm); "সে আসছে" — He is coming (e নেই); "লোকটা মারা যাচ্ছে" — The man is dying (y)। বানান লিখে একবার মিলিয়ে নিও।`,
      rules: [
        { formula: 'write → writing (drop silent e) · see → seeing (ee stays)', note: 'নীরব e মুছে -ing, কিন্তু ee থাকলে নয়।' },
        { formula: 'run → running (vowel + consonant, short word) · lie → lying', note: 'ছোট শব্দে শেষ ব্যঞ্জন দ্বিগুণ; ie হলে y।' },
      ],
      examples: [
        ex('সে চিঠি লিখছে।', 'She is writing a letter.', 'write — e বাদ।'),
        ex('ছেলেরা পুকুরে সাঁতার কাটছে।', 'The boys are swimming in the pond.', 'swim — m দ্বিগুণ।'),
        ex('লোকটা মিথ্যে বলছে।', 'The man is lying.', 'lie — y হল।'),
        ex('আমি আমার বন্ধুর জন্য অপেক্ষা করছি।', 'I am waiting for my friend.', 'wait — দুটো স্বরবর্ণ, দ্বিগুণ নয়।'),
        ex('বাচ্চাটা কাঁদছে।', 'The child is crying.', 'cry — y থাকে।'),
        ex('অনুষ্ঠান শুরু হচ্ছে।', 'The programme is beginning.', 'begin — জোর শেষে, n দ্বিগুণ।'),
      ],
      translate: [
        { bn: 'সে আসছে।', en: 'He is coming.', note: 'come — e বাদ।' },
        { bn: 'বাস থামছে।', en: 'The bus is stopping.', note: 'stop — p দ্বিগুণ।' },
        { bn: 'আমরা দোকানে বসে আছি।', en: 'We are sitting in the shop.' },
        { bn: 'তারা মাঠে দৌড়োচ্ছে।', en: 'They are running in the field.' },
      ],
      rightWrong: [
        { wrong: 'She is writeing a letter.', right: 'She is writing a letter.', why: 'নীরব e বাদ যায়।' },
        { wrong: 'He is runing fast.', right: 'He is running fast.', why: 'run — n দ্বিগুণ।' },
        { wrong: 'The old man is dieing.', right: 'The old man is dying.', why: 'ie → y — এই নিয়ম।' },
      ],
      mistakes: [
        { title: 'সব জায়গায় ব্যঞ্জন দ্বিগুণ', body: '**readding, eatting, helpping, visitting** — ভুল। দুটো স্বরবর্ণ (read, eat), দুটো ব্যঞ্জন (help) বা জোর প্রথমে (visit) থাকলে দ্বিগুণ হয় না।' },
        { title: 's-এর নিয়ম -ing-এ টেনে আনা', body: 'study → studies (s-এ y → ies), কিন্তু -ing-এ y থাকে: **studying** (✗ studiing)। সেরকম cry → crying, fly → flying।' },
      ],
      realLife: 'আবেদনপত্রে: **"I am writing to apply for the post of Clerk."** নোটিসে: **"Admission is beginning on 1st July."** মেসেজে: **"I am getting late, sorry."**',
      revision: [
        'নীরব e বাদ: write → writing।',
        'ছোট শব্দ, স্বর + ব্যঞ্জন: run → running।',
        'ie → y: lie → lying — এই নিয়ম।',
        'y থাকে: study → studying।',
      ],
      items: [
        q('mcq', 1, 'verb.ing_spelling', { prompt: { bn: '"make"-এর -ing রূপ কোনটি?' }, options: ['makeing', 'making', 'makking'], answer: 1, whyWrong: ['নীরব e বাদ যাবে।', null, 'k দ্বিগুণ হয় না।'] }, 'make-এর শেষের e উচ্চারণ হয় না, তাই ing যোগ করার আগে সেটা বাদ: **making**। যেমন: take থেকে taking।'),
        q('mcq', 1, 'verb.ing_spelling', { prompt: { bn: '"swim"-এর -ing রূপ কোনটি?' }, options: ['swiming', 'swimming', 'swimeing'], answer: 1, whyWrong: ['m দ্বিগুণ হবে।', null, 'e যোগ হয় না।'] }, 'swim ছোট শব্দ, শেষে একটা স্বরবর্ণ i আর তারপর একটা ব্যঞ্জন m, তাই m দুবার: **swimming**। যেমন: cut থেকে cutting।'),
        q('mcq', 2, 'verb.ing_spelling', { prompt: { bn: '"tie"-এর -ing রূপ কোনটি?' }, options: ['tieing', 'tying', 'tiing'], answer: 1, whyWrong: ['ie → y — এই নিয়ম।', null, 'ie → y, তারপর -ing।'] }, 'tie-এর শেষে **ie** আছে; ing যোগ করার সময় ie বদলে y হয়: tying। যেমন: lie থেকে lying।'),
        q('mcq', 2, 'verb.ing_spelling', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['eatting', 'eating', 'eateing'], answer: 1, whyWrong: ['দুটো স্বরবর্ণ — দ্বিগুণ নয়।', null, 'e যোগ হয় না।'] }, 'eat-এ t-এর আগে দুটো স্বরবর্ণ (ea) পাশাপাশি, তাই t দ্বিগুণ হয় না: **eating**। যেমন: read থেকে reading।'),
        q('mcq', 3, 'verb.ing_spelling', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['visitting', 'visiting', 'visitng'], answer: 1, whyWrong: ['জোর প্রথমে — দ্বিগুণ নয়।', null, 'i বাদ পড়েছে।'] }, 'visit বলতে জোর পড়ে প্রথম অংশ vi-তে, তাই শেষের t দ্বিগুণ হয় না: **visiting**। যেমন: open থেকে opening।'),
        q('mcq', 3, 'verb.ing_spelling', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['agreing', 'agreeing', 'agreing\'s'], answer: 1, whyWrong: ['ee থাকলে e মোছে না।', null, 'এমন কোনো রূপ নেই।'] }, 'agree-র শেষে **ee** আছে, তাই কোনো e বাদ যায় না, সোজা ing: agreeing। যেমন: see থেকে seeing।'),
        q('fill', 1, 'verb.ing_spelling', { prompt: { en: 'He is ___ to school. (come)', bn: '"সে স্কুলে আসছে।"' }, accept: ['coming'] }, 'come-এর শেষের e উচ্চারণ হয় না, তাই সেটা ফেলে ing: **coming**। যেমন: write থেকে writing।'),
        q('fill', 2, 'verb.ing_spelling', { prompt: { en: 'The bus is ___ at the signal. (stop)', bn: '"বাসটা সিগন্যালে থামছে।"' }, accept: ['stopping'] }, 'stop-এর শেষে একটা স্বরবর্ণ o আর তারপর ব্যঞ্জন p, তাই p দুবার: **stopping**। যেমন: shop থেকে shopping।'),
        q('fill', 3, 'verb.ing_spelling', { prompt: { en: 'She is ___ for her exam. (study)', bn: '"সে পরীক্ষার জন্য পড়ছে।"' }, accept: ['studying'] }, 'study-র শেষের **y** রেখেই সোজা ing বসে: studying। যেমন: cry থেকে crying।'),
        q('error', 2, 'verb.ing_spelling', { prompt: TAP, segments: ['The children', 'are siting', 'under the tree.'], wrong: 1, fix: 'are sitting' }, 'sit-এর শেষে একটা স্বরবর্ণের পরে একটা ব্যঞ্জন, তাই t দুবার: **sitting**। যেমন: get থেকে getting।'),
        q('error', 3, 'verb.ing_spelling', { prompt: TAP, segments: ['I am', 'helpping my mother', 'in the kitchen.'], wrong: 1, fix: 'helping my mother' }, 'help-এর শেষে দুটো ব্যঞ্জনবর্ণ (l আর p) আছে, তাই p দ্বিগুণ হয় না: **helping**। যেমন: jump থেকে jumping।'),
        q('correct', 2, 'verb.ing_spelling', { prompt: { en: 'She is writeing a letter.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She is writing a letter.'] }, 'write-এর শেষের e উচ্চারণ হয় না, তাই ing-এর আগে বাদ যায়: **writing**। যেমন: drive থেকে driving।'),
        q('translate', 2, 'verb.ing_spelling', { prompt: { bn: 'তারা মাঠে দৌড়োচ্ছে।' }, accept: ['They are running in the field.', 'They are running on the field.', 'They are running in the ground.'] }, '"দৌড়োচ্ছে" মানে এখন চলছে, তাই are + ing; run-এর n দুবার হয়: **running**। যেমন: They are digging a hole.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Verbs not used in -ing: know, like, want', bn: 'যে ক্রিয়া সাধারণত -ing হয় না: know, like, want' },
      minutes: 12,
      concepts: ['tense.present_continuous.stative'],
      learn: 'কিছু ক্রিয়া **কাজ** নয়, **অবস্থা** বোঝায় — জানা, বোঝা, পছন্দ, চাওয়া, মালিকানা। এদের বলে **stative verb**, এরা সাধারণত -ing হয় না: ✗ I am knowing → ✓ I **know**। ✗ She is wanting tea → ✓ She **wants** tea। প্রধান দল: **know, understand, believe, remember, like, love, hate, want, need, prefer, own, belong, seem, mean, contain**।',
      why: '"I am knowing him", "Are you understanding?", "I am having a car" — ভারতীয় ইংরেজির এই চেনা ভুল পরীক্ষায় error spotting-এ বারবার আসে। ইন্টারভিউয়ে "I am not understanding" বললেও দুর্বলতা চোখে পড়ে। তালিকাটা ছোট — মনে রাখা সহজ।',
      concept: `বাংলায় আমরা বলি "আমি বুঝতে **পারছি** না", "আমি ওকে **চিনছি**" — চলমান রূপে।

ইংরেজিতে "বোঝা", "চেনা", "পছন্দ করা", "চাওয়া" কাজ নয়, মনের অবস্থা — এরা শুরু বা শেষ হয় না, চলতে থাকে না। তাই সাধারণ বর্তমান:
- আমি বুঝতে পারছি না → I **don't understand**.
- আমি ওকে চিনি → I **know** him.
- আমার এক কাপ চা চাই → I **want** a cup of tea.`,
      explain: `**stative verb-এর দল:**

| দল | ক্রিয়া | ✓ ঠিক |
|---|---|---|
| মন / জ্ঞান | know, understand, believe, remember, forget, mean, think (= মনে করা) | I **understand** the problem. |
| পছন্দ | like, love, hate, prefer, want, need, wish | She **wants** a job. |
| মালিকানা | have (= আছে), own, belong, possess | He **has** a bike. This bag **belongs** to me. |
| ইন্দ্রিয় | see, hear, smell, taste (নিজে থেকে বোঝা) | I **hear** a noise. |
| অন্য | seem, contain, consist, cost, matter, deserve | The box **contains** books. |

**দুই মানের ক্রিয়া — কাজ হলে -ing চলে:**

| ক্রিয়া | অবস্থা (-ing নয়) | কাজ (-ing চলে) |
|---|---|---|
| have | I **have** a car. (আছে) | I **am having** lunch. (খাচ্ছি) |
| think | I **think** he is right. (মনে করি) | I **am thinking** about the exam. (ভাবছি) |
| see | I **see** a bird. (দেখতে পাচ্ছি) | I **am seeing** a doctor today. (দেখা করছি) |
| taste | The soup **tastes** good. (স্বাদ লাগে) | She **is tasting** the soup. (চেখে দেখছে) |
| smell | The room **smells** bad. | He **is smelling** the flowers. |

**I'm loving it** — বিজ্ঞাপনের ভাষা; পরীক্ষায় **I love it**।

**কৌশল:** ক্রিয়াটা কি হাত-পা দিয়ে করা কাজ, যা শুরু আর শেষ হয়? তাহলে -ing চলে। মনের ভেতরের অবস্থা, পছন্দ বা মালিকানা হলে -ing নয় — "এখন" বোঝাতেও সাধারণ বর্তমান।

**অনুবাদের সময়:** "আমি বুঝতে পারছি না" — I don't understand; "আমার মাথা ব্যথা করছে" — I have a headache; "আমি ভাবছি চাকরিটা ছেড়ে দেব" — I am thinking of leaving the job (ভাবছি = কাজ, তাই -ing)।`,
      rules: [
        { formula: 'know / understand / like / want / need / own + present indefinite', note: 'মনের অবস্থা, পছন্দ, মালিকানায় -ing নয়।' },
        { formula: 'have (= খাওয়া), think (= ভাবা), see (= দেখা করা) + -ing', note: 'কাজের মানে হলে এই ক্রিয়াগুলোতে -ing চলে।' },
      ],
      examples: [
        ex('আমি ওকে চিনি।', 'I know him.', 'know — -ing নয়।'),
        ex('আমি প্রশ্নটা বুঝতে পারছি না।', 'I don\'t understand the question.', 'understand — সাধারণ বর্তমান।'),
        ex('তার একটা গাড়ি আছে।', 'He has a car.', 'has = আছে।'),
        ex('আমরা দুপুরের খাবার খাচ্ছি।', 'We are having lunch.', 'having = খাচ্ছি, কাজ।'),
        ex('আমি মনে করি সে ঠিক বলছে।', 'I think he is right.', 'think = মনে করা।'),
        ex('আমি পরীক্ষার কথা ভাবছি।', 'I am thinking about the exam.', 'thinking = ভাবছি, কাজ।'),
      ],
      translate: [
        { bn: 'আমার এক কাপ চা চাই।', en: 'I want a cup of tea.', note: 'want — -ing নয়।' },
        { bn: 'এই ব্যাগটা আমার।', en: 'This bag belongs to me.', note: 'belong — -ing নয়।' },
        { bn: 'আমার মাথা ব্যথা করছে।', en: 'I have a headache.' },
        { bn: 'সে এখন জলখাবার খাচ্ছে।', en: 'She is having breakfast now.' },
      ],
      rightWrong: [
        { wrong: 'I am knowing the answer.', right: 'I know the answer.', why: 'know — -ing হয় না।' },
        { wrong: 'Are you understanding me?', right: 'Do you understand me?', why: 'understand — do দিয়ে প্রশ্ন।' },
        { wrong: 'She is having two brothers.', right: 'She has two brothers.', why: 'have = আছে — -ing নয়।' },
      ],
      mistakes: [
        { title: '"বুঝতে পারছি না" → I am not understanding', body: 'বাংলার "-ছি" দেখে continuous। ঠিক: **I don\'t understand.** সেরকম **I don\'t know** (✗ I am not knowing), **I need help** (✗ I am needing help)।' },
        { title: 'have-এর দুই মান গুলিয়ে ফেলা', body: '**I am having a car** ✗ — আছে অর্থে have: **I have a car**। খাওয়া / সময় কাটানো অর্থে -ing চলে: **I am having dinner. We are having a good time.**' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"Sorry, I don\'t understand the question. Could you repeat it?"** দোকানে: **"I want a pair of shoes."** বন্ধুকে: **"I am having lunch, I\'ll call you later."**',
      revision: [
        'know, understand, like, want, need, own — -ing নয়।',
        'এখন বোঝাতেও এদের সাধারণ বর্তমান।',
        'have = খাওয়া, think = ভাবা — তখন -ing চলে।',
        '"বুঝতে পারছি না" = I don\'t understand।',
      ],
      items: [
        q('mcq', 1, 'tense.present_continuous.stative', { prompt: { bn: '"আমি ওকে চিনি।" — কোনটি ঠিক?' }, options: ['I am knowing him.', 'I know him.', 'I knowing him.'], answer: 1, whyWrong: ['know — -ing হয় না।', null, 'know — -ing হয় না।'] }, '**know** (চেনা, জানা) কোনো চলতে থাকা কাজ নয়, মনের অবস্থা; তাই ing ছাড়া I know। যেমন: She knows my address.'),
        q('mcq', 1, 'tense.present_continuous.stative', { prompt: { en: 'She ___ a new phone.', bn: '"ওর একটা নতুন ফোন চাই।"' }, options: ['is wanting', 'wants', 'want'], answer: 1, whyWrong: ['want — -ing নয়।', null, 'she-র সঙ্গে wants।'] }, 'চাওয়া মনের অবস্থা, তাই **want**-এ সাধারণত ing হয় না; She একজন বলে wants। যেমন: He wants a glass of water.'),
        q('mcq', 2, 'tense.present_continuous.stative', { prompt: { bn: '"আমরা রাতের খাবার খাচ্ছি।" — কোনটি ঠিক?' }, options: ['We have dinner.', 'We are having dinner.', 'We are have dinner.'], answer: 1, whyWrong: ['এখন খাচ্ছি — continuous।', null, 'are-এর পরে -ing।'] }, 'এখানে **have** মানে খাওয়া, সেটা একটা কাজ যা এখন চলছে, তাই are having চলে। যেমন: I am having lunch.'),
        q('mcq', 2, 'tense.present_continuous.stative', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['This pen is belonging to me.', 'This pen belongs to me.', 'This pen belong to me.'], answer: 1, whyWrong: ['belong — -ing নয়।', null, 'pen একবচন — belongs।'] }, '**belong** (কারও হওয়া) মালিকানার অবস্থা, তাই ing হয় না; pen একটা বলে belongs। যেমন: This bag belongs to Rina.'),
        q('mcq', 3, 'tense.present_continuous.stative', { prompt: { bn: 'কোন বাক্যে -ing ঠিক আছে?' }, options: ['I am thinking of changing my job.', 'I am thinking he is honest.', 'I am believing you.'], answer: 0, whyWrong: [null, 'মনে করা অর্থে think — -ing নয়।', 'believe — -ing নয়।'] }, 'এখানে **think of** মানে কিছু করার কথা ভাবছি, মাথায় ভাবনা চলছে, তাই ing ঠিক। যেমন: She is thinking of buying a cycle.'),
        q('mcq', 3, 'tense.present_continuous.stative', { prompt: { bn: '"তুমি কি আমার কথা বুঝতে পারছ?" — কোনটি ঠিক?' }, options: ['Are you understanding me?', 'Do you understand me?', 'Do you understanding me?'], answer: 1, whyWrong: ['understand — -ing নয়।', null, 'do-র পরে V1।'] }, '**understand** (বোঝা) মনের অবস্থা, তাই সাধারণত ing হয় না; প্রশ্নটা Do দিয়ে হয়। যেমন: Do you remember me?'),
        q('fill', 1, 'tense.present_continuous.stative', { prompt: { en: 'I ___ the answer.', bn: '"আমি উত্তরটা জানি।"' }, accept: ['know'] }, 'জানা কোনো চলতে থাকা কাজ নয়, তাই "জানি" বলতে শুধু **know**। যেমন: We know his name.'),
        q('fill', 2, 'tense.present_continuous.stative', { prompt: { en: 'This soup ___ very good.', bn: '"এই স্যুপটার স্বাদ খুব ভালো।"' }, accept: ['tastes', 'is'] }, 'স্যুপের স্বাদ কেমন, সেটা তার গুণ, চলতে থাকা কাজ নয়; তাই **tastes** (বা is)। যেমন: This mango tastes sweet.'),
        q('error', 2, 'tense.present_continuous.stative', { prompt: TAP, segments: ['My uncle', 'is owning', 'a small shop.'], wrong: 1, fix: 'owns' }, '**own** মানে মালিক হওয়া, এটা অবস্থা, তাই is owning নয়; uncle একজন বলে owns। যেমন: He owns a car.'),
        q('error', 3, 'tense.present_continuous.stative', { prompt: TAP, segments: ['I am needing', 'some money', 'for the form fee.'], wrong: 0, fix: 'I need' }, '**need** (দরকার হওয়া) কোনো চলতে থাকা কাজ নয়, তাই সাধারণত ing ছাড়া I need। যেমন: I need your help.'),
        q('correct', 2, 'tense.present_continuous.stative', { prompt: { en: 'She is having two brothers.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She has two brothers.', 'She has got two brothers.'] }, 'ভাই থাকা একটা সম্পর্ক, তাই এই অর্থে have-এ ing হয় না: **She has** two brothers। যেমন: He has a big house.'),
        q('translate', 2, 'tense.present_continuous.stative', { prompt: { bn: 'আমার মাথা ব্যথা করছে।' }, accept: ['I have a headache.', 'I have got a headache.', 'My head is aching.', 'My head aches.'] }, 'মাথা ব্যথাকে ইংরেজিতে সাধারণত "আমার একটা ব্যথা আছে" ভাবে বলে: **I have a headache**। যেমন: I have a cold.'),
        q('translate', 3, 'tense.present_continuous.stative', { prompt: { bn: 'আমি প্রশ্নটা বুঝতে পারছি না।' }, accept: ['I don\'t understand the question.', 'I cannot understand the question.'] }, 'বোঝা মনের অবস্থা, তাই "বুঝতে পারছি না" হলেও সাধারণত ing নয়: **don\'t understand**। যেমন: I don\'t remember his name.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'From Bengali -chhi forms to English, and common traps', bn: 'বাংলা "করছি" থেকে ইংরেজি, আর সাধারণ ফাঁদ' },
      minutes: 12,
      concepts: ['tense.present_continuous.use', 'tense.present_continuous.form'],
      learn: 'বাংলার "**-ছি / -ছে / -ছেন**" প্রায়ই present continuous, তবে তিনটে জায়গায় নয়: (১) সঙ্গে **ধরে / থেকে** থাকলে (দু\'বছর ধরে পড়ছি) — present perfect continuous (L2-05); (২) **রোজ / প্রতিদিন** থাকলে — present indefinite; (৩) **চেনা, বোঝা, চাওয়া** জাতীয় ক্রিয়া হলে — present indefinite।',
      why: 'অনুবাদের প্রশ্নে "করছি" দেখে চোখ বুজে am + -ing লিখলে তিনটে বড় ফাঁদে পড়তে হয়। পরীক্ষক জেনেবুঝে এই বাক্যগুলোই দেন। সংকেত শব্দ চিনতে পারলে ফাঁদ এড়ানো সহজ।',
      concept: `বাংলায় "-ছি" এক রূপে অনেক কাজ করে:
- এখন পড়**ছি** → I **am reading** ✓
- দু'বছর **ধরে** পড়**ছি** → I **have been reading** for two years
- রোজ পড়**ছি** (কথ্য) → I **read** every day
- বুঝতে পার**ছি** না → I **don't understand**

ইংরেজিতে চারটে আলাদা রূপ। তাই বাংলা বাক্যে সংকেত শব্দ (ধরে, থেকে, রোজ) আর ক্রিয়ার ধরন (কাজ না অবস্থা) দুটোই দেখতে হবে।`,
      explain: `**"করছি" → ইংরেজি — সিদ্ধান্তের ছক:**

| বাংলা বাক্যে কী আছে | ইংরেজি | উদাহরণ |
|---|---|---|
| এখন / এই কদিন / সাময়িক | present continuous | আমি এখন খাচ্ছি — I **am eating** now. |
| ধরে / থেকে + সময় | present perfect continuous | আমি সকাল থেকে খাটছি — I **have been working** since morning. |
| রোজ / প্রতিদিন / সবসময় | present indefinite | আমি রোজ হাঁটছি (কথ্য) — I **walk** every day. |
| চেনা / বোঝা / চাওয়া / আছে | present indefinite | বুঝতে পারছি না — I **don't understand**. |
| আগে থেকে ঠিক করা ভবিষ্যৎ | present continuous | কাল দিল্লি যাচ্ছি — I **am going** to Delhi tomorrow. |

**সম্মানসূচক "-ছেন":** "বাবা আসছেন" — বাবা একজন, তাই **is**: My father **is coming** (✗ are coming)।

**"আছি" দিয়ে অবস্থা:** "আমি বসে আছি" — I **am sitting**; "সে দাঁড়িয়ে আছে" — He **is standing**। (অবস্থা বোঝালেও এখানে -ing স্বাভাবিক।)

**"হচ্ছে" — ঘটছে:** "বৃষ্টি হচ্ছে" — It **is raining**; "মিটিং হচ্ছে" — A meeting **is going on**; "দেরি হচ্ছে" — I **am getting** late।

**কৌশল:** "-ছি" দেখলে তিনটে প্রশ্ন — (১) ধরে / থেকে আছে? → perfect continuous। (২) রোজ / সবসময় আছে? → indefinite। (৩) ক্রিয়াটা মনের অবস্থা? → indefinite। তিনটেই "না" হলে present continuous।

**পরীক্ষার ফাঁদ:** sentence improvement-এ "I am living in Kolkata since 2015" জাতীয় বাক্য খুব আসে — since দেখেই বুঝতে হবে উত্তর **have been living**।`,
      rules: [
        { formula: 'করছি + এখন → am / is / are + V-ing', note: 'সংকেত না থাকলে বা এখন থাকলে continuous।' },
        { formula: 'করছি + ধরে / থেকে → have / has been + V-ing · করছি + রোজ → V1 / V1+s', note: 'ধরে / থেকে থাকলে perfect continuous; রোজ থাকলে সাধারণ বর্তমান।' },
      ],
      examples: [
        ex('আমি এখন খাচ্ছি।', 'I am eating now.', 'এখন — continuous।'),
        ex('আমি সকাল থেকে খাটছি।', 'I have been working since morning.', 'থেকে — perfect continuous।'),
        ex('বাবা আসছেন।', 'My father is coming.', '"-ছেন" কিন্তু একজন — is।'),
        ex('বৃষ্টি হচ্ছে।', 'It is raining.', 'হচ্ছে — it + is + -ing।'),
        ex('মিটিং চলছে।', 'A meeting is going on.', 'চলছে — is going on।'),
        ex('আমি কাল দিল্লি যাচ্ছি।', 'I am going to Delhi tomorrow.', 'পাকা পরিকল্পনা।'),
      ],
      translate: [
        { bn: 'আমার দেরি হয়ে যাচ্ছে।', en: 'I am getting late.', note: 'হচ্ছে — getting।' },
        { bn: 'সে দরজার কাছে দাঁড়িয়ে আছে।', en: 'He is standing near the door.', note: 'দাঁড়িয়ে আছে — is standing।' },
        { bn: 'স্যার ক্লাস নিচ্ছেন।', en: 'Sir is taking the class.' },
        { bn: 'আমি ২০১৫ সাল থেকে কলকাতায় থাকছি।', en: 'I have been living in Kolkata since 2015.' },
      ],
      rightWrong: [
        { wrong: 'I am living in Kolkata since 2015.', right: 'I have been living in Kolkata since 2015.', why: 'since — perfect continuous — এই নিয়ম।' },
        { wrong: 'My father are coming.', right: 'My father is coming.', why: 'সম্মানসূচক হলেও একজন — is।' },
        { wrong: 'A meeting is going.', right: 'A meeting is going on.', why: 'চলছে — going on।' },
      ],
      mistakes: [
        { title: 'সম্মানের "-ছেন" দেখে are', body: '"মা রান্না করছেন", "স্যার আসছেন" — বাংলায় সম্মানের রূপ, কিন্তু মানুষ একজন। ইংরেজিতে **is**: Mother **is** cooking, Sir **is** coming।' },
        { title: 'since / for থাকলেও am + -ing', body: '**I am waiting since ten. She is working here for five years.** — ভুল। সময়ের দৈর্ঘ্য থাকলে: **I have been waiting since ten. She has been working here for five years.**' },
      ],
      realLife: 'ফোনে: **"Sorry, I am in a meeting. I will call you back."** অফিসে: **"The server is not working. We are checking it."** বাড়িতে: **"It is getting dark, come home."**',
      revision: [
        'করছি + এখন → present continuous।',
        'করছি + ধরে / থেকে → present perfect continuous।',
        'করছি + রোজ → present indefinite।',
        '"-ছেন" কিন্তু একজন → is।',
      ],
      items: [
        q('mcq', 1, 'tense.present_continuous.use', { prompt: { bn: '"বৃষ্টি হচ্ছে।" — কোনটি ঠিক?' }, options: ['It rains.', 'It is raining.', 'Rain is happening.'], answer: 1, whyWrong: ['এখন চলছে — continuous।', null, 'ইংরেজিতে এভাবে বলা হয় না।'] }, '"হচ্ছে" মানে বৃষ্টি এখন পড়ছে, তাই **It is raining**; আবহাওয়ার কথা It দিয়ে শুরু হয়। যেমন: It is snowing.'),
        q('mcq', 1, 'tense.present_continuous.form', { prompt: { bn: '"স্যার ক্লাস নিচ্ছেন।" — কোনটি ঠিক?' }, options: ['Sir are taking the class.', 'Sir is taking the class.', 'Sir taking the class.'], answer: 1, whyWrong: ['স্যার একজন — is।', null, 'is বাদ দেওয়া যায় না।'] }, '"স্যার" সম্মানের ডাক হলেও মানুষ একজন, তাই **is** taking। যেমন: Madam is writing on the board.'),
        q('mcq', 2, 'tense.present_continuous.use', { prompt: { bn: '"আমি দশটা থেকে অপেক্ষা করছি।" — কোনটি ঠিক?' }, options: ['I am waiting since ten.', 'I have been waiting since ten.', 'I wait since ten.'], answer: 1, whyWrong: ['থেকে — perfect continuous।', null, 'since-এর সঙ্গে present indefinite নয়।'] }, '"দশটা থেকে" মানে তখন শুরু হয়ে অপেক্ষা এখনো চলছে, তাই **have been waiting**। যেমন: He has been sleeping since noon.'),
        q('mcq', 2, 'tense.present_continuous.use', { prompt: { bn: '"অফিসে একটা মিটিং চলছে।" — কোনটি ঠিক?' }, options: ['A meeting is going on in the office.', 'A meeting goes on in the office.', 'A meeting is go on in the office.'], answer: 0, whyWrong: [null, 'এখন চলছে — continuous।', 'is-এর পরে -ing।'] }, '"চলছে" মানে এই সময়ে মিটিং হচ্ছে, তাই **is going on**: is, তারপর ing রূপ। যেমন: A match is going on now.'),
        q('mcq', 3, 'tense.present_continuous.use', { prompt: { bn: '"আমি রোজ সকালে হাঁটছি।" (কথ্য বাংলা) — ইংরেজিতে কোনটি ঠিক?' }, options: ['I am walking every morning.', 'I walk every morning.', 'I have been walking every morning.'], answer: 1, whyWrong: ['রোজকার অভ্যাসে -ing নয়।', null, 'ধরে / থেকে নেই।'] }, 'মুখে "হাঁটছি" বললেও **every morning** অভ্যাস বোঝাচ্ছে, তাই সাধারণত সাধারণ বর্তমান: I walk। যেমন: I read the newspaper every day.'),
        q('mcq', 3, 'tense.present_continuous.use', { prompt: { bn: '"আমার দেরি হয়ে যাচ্ছে।" — কোনটি ঠিক?' }, options: ['I am getting late.', 'I get late.', 'Late is happening to me.'], answer: 0, whyWrong: [null, 'এখন ঘটছে — continuous।', 'ইংরেজিতে এভাবে বলা হয় না।'] }, 'দেরিটা একটু একটু করে এখনই হচ্ছে, তাই **am getting late**; get মানে এখানে হয়ে যাওয়া। যেমন: It is getting dark.'),
        q('fill', 1, 'tense.present_continuous.form', { prompt: { en: 'My mother ___ cooking.', bn: '"মা রান্না করছেন।"' }, accept: ['is'] }, 'cooking-এর আগে সাহায্যকারী চাই; My mother একজন, তাই সম্মান করে "করছেন" বললেও **is**। যেমন: My father is reading.'),
        q('fill', 2, 'tense.present_continuous.form', { prompt: { en: 'He is ___ near the door.', bn: '"সে দরজার কাছে দাঁড়িয়ে আছে।" (stand)' }, accept: ['standing'] }, 'দাঁড়িয়ে থাকাটা এই মুহূর্তে চলছে, আর আগে is আছে, তাই stand-এর সঙ্গে ing: **standing**। যেমন: She is sitting on a chair.'),
        q('error', 2, 'tense.present_continuous.form', { prompt: TAP, segments: ['The headmaster', 'are coming', 'to our class.'], wrong: 1, fix: 'is coming' }, 'The headmaster একজন, সম্মানের মানুষ হলেও are নয়, **is** coming। যেমন: The doctor is coming soon.'),
        q('error', 3, 'tense.present_continuous.use', { prompt: TAP, segments: ['She is working', 'in this bank', 'for five years.'], wrong: 0, fix: 'She has been working' }, 'for five years মানে পাঁচ বছর ধরে কাজটা চলছে, তাই **has been working**। যেমন: He has been driving this bus for two years.'),
        q('correct', 3, 'tense.present_continuous.use', { prompt: { en: 'I am living in Kolkata since 2015.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I have been living in Kolkata since 2015.', 'I have lived in Kolkata since 2015.'] }, 'since 2015 মানে তখন থেকে এখনো থাকছ, তাই am living নয়, **have been living** (বা have lived)। যেমন: She has been teaching here since 2018.'),
        q('translate', 2, 'tense.present_continuous.use', { prompt: { bn: 'আমি কাল দিল্লি যাচ্ছি।' }, accept: ['I am going to Delhi tomorrow.', 'I am leaving for Delhi tomorrow.'] }, 'যাওয়াটা আগে থেকে ঠিক করা, তাই tomorrow থাকলেও **am going** বলা যায়। যেমন: We are visiting Puri next week.'),
        q('translate', 3, 'tense.present_continuous.form', { prompt: { bn: 'স্যার ক্লাস নিচ্ছেন।' }, accept: ['Sir is taking the class.', 'The teacher is taking the class.', 'Sir is taking a class.', 'The teacher is taking a class.'] }, '"নিচ্ছেন" মানে ক্লাস এখন চলছে; স্যার একজন বলে **is taking**, are নয়। যেমন: Madam is checking our copies.'),
      ],
    }),
  ],
};
