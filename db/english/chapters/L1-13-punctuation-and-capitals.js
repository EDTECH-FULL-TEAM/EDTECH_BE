'use strict';

/**
 * L1-13 Punctuation and Capital Letters. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: capital letters (names, days, months, languages, titles, I), end marks (. ? ! and indirect questions),
 * the comma, the apostrophe (possession: boy's / boys' / children's; contractions; no apostrophe in plurals),
 * quotation marks, colon and semicolon (basic). Capital + full stop basics → L0-06; interjection marks → L1-08;
 * it's / its → L1-11 p5.
 *
 * Grading note: typed answers forgive case, so capital letters are tested with mcq / error only. Typed items about
 * commas, apostrophes and end marks set strictPunctuation so the mark itself is checked.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };
const STRICT = { strictPunctuation: true };

function part(n, body) {
  const id = `L1-13-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-13',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'কোথায় বড় হাতের অক্ষর (নাম, দিন, মাস, ভাষা, পদবি), কোথায় full stop, প্রশ্নচিহ্ন আর বিস্ময়চিহ্ন, কমার ছয়টা প্রধান ব্যবহার, boy\'s আর boys\'-এর তফাত, আর উদ্ধৃতিচিহ্ন, কোলন ও সেমিকোলনের সহজ নিয়ম — "Punctuate the sentence" প্রশ্নের পুরো প্রস্তুতি।',
    en: 'Capital letters, end marks, the comma, the apostrophe, quotation marks, colon and semicolon.',
  },
  prerequisites: ['L1-12'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Capital letters', bn: 'বড় হাতের অক্ষর: নাম, দিন, ভাষা, পদবি' },
      minutes: 12,
      concepts: ['punct.capitals'],
      learn: 'L0-06-এ শিখেছ বাক্যের শুরু আর **I** বড় হাতে। এবার পুরো তালিকা: **নির্দিষ্ট নাম** (মানুষ, জায়গা, নদী, প্রতিষ্ঠান), **দিন ও মাস** (Monday, January — কিন্তু ঋতু নয়: summer), **ভাষা ও জাতি** (Bengali, Indian), **উৎসব** (Durga Puja), **পদবি নামের আগে** (Dr Sen, Chief Minister Banerjee), আর বই-সিনেমার নামের প্রধান শব্দ।',
      why: 'বাংলায় বড়-ছোট অক্ষর নেই, তাই ইংরেজিতে এটাই সবচেয়ে বেশি ভুল হয়: **"i live in kolkata"**, **"on monday"**, **"he speaks english"**। WBCS-এর Punctuate প্রশ্নে আর চিঠি-রচনায় প্রতিটা ছোট হাতের নাম নম্বর কাটে।',
      concept: `বাংলায় নাম চেনার কোনো আলাদা চিহ্ন নেই — "কলকাতা", "সোমবার" সাধারণ অক্ষরেই লিখি।

ইংরেজিতে **বড় হাতের অক্ষর = "এটা একটা নির্দিষ্ট নাম"**:
- a city (যেকোনো শহর) — **K**olkata (নির্দিষ্ট শহর)
- a river — the **G**anga
- a language — **B**engali

সূত্র: যেটার নিজস্ব নাম আছে, তার প্রথম অক্ষর বড় হাতে।`,
      explain: `**বড় হাতে:**

| ধরন | উদাহরণ |
|---|---|
| বাক্যের প্রথম শব্দ | **T**he train is late. |
| I (আমি) — সবসময় | Ravi and **I** are friends. |
| মানুষ, জায়গা | **R**abindranath **T**agore, **S**iliguri, **W**est **B**engal |
| নদী, পর্বত, প্রতিষ্ঠান | the **T**eesta, **E**verest, **C**alcutta **U**niversity |
| দিন, মাস | **M**onday, **J**anuary |
| উৎসব, ছুটি | **D**urga **P**uja, **E**id, **I**ndependence **D**ay |
| ভাষা, জাতি, ধর্ম | **B**engali, **I**ndian, **H**indu, **M**uslim |
| নামের আগে পদবি | **D**r **S**en, **C**hief **M**inister, **P**rofessor **R**oy |
| বই, সিনেমা, কাগজের নাম (প্রধান শব্দ) | **T**he **T**imes of **I**ndia, **P**ather **P**anchali |
| ঈশ্বর | **G**od |
| উদ্ধৃতির প্রথম শব্দ | He said, "**W**e will win." |

**ছোট হাতে:**
- ঋতু: **s**ummer, **w**inter, **m**onsoon
- সাধারণ পদ (নাম ছাড়া): He is a **d**octor. She became the **c**hief **m**inister. (কিন্তু: **C**hief **M**inister Banerjee)
- দিক (সাধারণ অর্থে): go **n**orth — কিন্তু অঞ্চলের নাম: **N**orth **B**engal
- বিষয় (ভাষা ছাড়া): **h**istory, **m**athematics — কিন্তু **E**nglish, **B**engali

**কৌশল:** শব্দটা কি একটা **নির্দিষ্ট** জিনিসের নিজের নাম? হ্যাঁ হলে বড় হাতে। দিন-মাস বড়, ঋতু ছোট — এই জোড়াটা আলাদা করে মনে রাখো।

**অনুবাদের সময়:** বাংলা বাক্যে প্রতিটা নাম, দিন, মাস, ভাষা আর উৎসব আগে চিহ্নিত করে নাও; ইংরেজি লেখার সময় সেগুলোর প্রথম অক্ষর বড় হাতে লিখবে। "আমি" সবসময় বড় হাতের I।`,
      rules: [
        { formula: 'Capital: names, places, days, months, festivals, languages, I, titles before names', note: 'নাম, জায়গা, দিন, মাস, উৎসব, ভাষা, I আর নামের আগের পদবি বড় হাতে।' },
        { formula: 'small: seasons, subjects (except languages), job words without a name', note: 'ঋতু, বিষয় আর নাম ছাড়া পদ ছোট হাতে।' },
      ],
      examples: [
        ex('আমি সোমবার শিলিগুড়ি যাব।', 'I will go to Siliguri on Monday.', 'I, শহর, দিন — বড় হাতে।'),
        ex('সে বাংলা আর হিন্দি বলে।', 'She speaks Bengali and Hindi.', 'ভাষা — বড় হাতে।'),
        ex('দুর্গাপূজা অক্টোবরে হয়।', 'Durga Puja is held in October.', 'উৎসব ও মাস — বড় হাতে।'),
        ex('গ্রীষ্মে খুব গরম পড়ে।', 'It is very hot in summer.', 'ঋতু — ছোট হাতে।'),
        ex('ডাক্তার সেন একজন ভালো ডাক্তার।', 'Dr Sen is a good doctor.', 'নামের আগে Dr বড়; সাধারণ doctor ছোট।'),
        ex('আমি ইতিহাস আর ইংরেজি পড়ি।', 'I study history and English.', 'বিষয় ছোট, ভাষা বড়।'),
      ],
      translate: [
        { bn: 'আমার জন্মদিন জানুয়ারিতে।', en: 'My birthday is in January.', note: 'মাস — বড় হাতে।' },
        { bn: 'আমরা শীতে দার্জিলিং যাই।', en: 'We go to Darjeeling in winter.', note: 'জায়গা বড়, ঋতু ছোট।' },
        { bn: 'রবীন্দ্রনাথ ঠাকুর গীতাঞ্জলি লিখেছিলেন।', en: 'Rabindranath Tagore wrote Gitanjali.' },
        { bn: 'আমি একজন ভারতীয়।', en: 'I am an Indian.' },
      ],
      rightWrong: [
        { wrong: 'i live in kolkata.', right: 'I live in Kolkata.', why: 'I আর শহরের নাম — বড় হাতে।' },
        { wrong: 'We have a holiday on monday.', right: 'We have a holiday on Monday.', why: 'দিনের নাম — বড় হাতে।' },
        { wrong: 'I love the Winter season.', right: 'I love the winter season.', why: 'ঋতু — ছোট হাতে।' },
      ],
      mistakes: [
        { title: 'দিন-মাস ছোট, ঋতু বড়', body: 'উল্টোটাই ঠিক: **Monday, January** বড়; **summer, winter, monsoon** ছোট।' },
        { title: 'ভাষা ছোট হাতে', body: '**english, bengali, hindi** — ভুল। ভাষা আর জাতির নাম সবসময় বড় হাতে: **English, Bengali, Indian**। কিন্তু অন্য বিষয় ছোট: **history, geography**।' },
      ],
      realLife: 'আবেদনপত্রে: **"I am a resident of Bankura, West Bengal."** ছুটির আবেদনে: **"I will be on leave from Monday, 5 May, for Eid."** — প্রতিটা নাম বড় হাতে থাকলে লেখা পরিচ্ছন্ন দেখায়।',
      revision: [
        'বাক্যের শুরু, I, নাম, জায়গা, প্রতিষ্ঠান — বড় হাতে।',
        'দিন, মাস, উৎসব, ভাষা, জাতি — বড় হাতে।',
        'ঋতু, সাধারণ বিষয়, নাম ছাড়া পদ — ছোট হাতে।',
        'নামের আগে পদবি বড়: Dr Sen, Chief Minister Banerjee।',
      ],
      items: [
        q('mcq', 1, 'punct.capitals', { prompt: { bn: 'কোনটি ঠিকভাবে লেখা?' }, options: ['i live in howrah.', 'I live in Howrah.', 'I Live In Howrah.'], answer: 1, whyWrong: ['I আর শহর বড় হাতে।', null, 'সাধারণ শব্দ live, in ছোট হাতে।'] }, 'বাক্যের প্রথম অক্ষর, "আমি" অর্থে **I**, আর শহরের নাম Howrah বড় হাতে; বাকি সাধারণ শব্দ ছোট হাতে। যেমন: I work in Asansol.'),
        q('mcq', 1, 'punct.capitals', { prompt: { bn: 'কোনটি ঠিকভাবে লেখা?' }, options: ['on tuesday', 'on Tuesday', 'On tuesday'], answer: 1, whyWrong: ['দিনের নাম বড় হাতে।', null, 'on সাধারণ শব্দ; দিন বড় হাতে।'] }, 'দিনের নাম সবসময় বড় হাতে শুরু হয়: **Tuesday**, কিন্তু on সাধারণ শব্দ, তাই ছোট। যেমন: on Friday'),
        q('mcq', 2, 'punct.capitals', { prompt: { bn: 'কোনটি ঠিকভাবে লেখা?' }, options: ['in Summer', 'in summer', 'In Summer'], answer: 1, whyWrong: ['ঋতু ছোট হাতে।', null, 'ঋতু ছোট হাতে।'] }, 'দিন আর মাসের নাম বড় হাতে হলেও ঋতুর নাম **summer** সাধারণত ছোট হাতেই থাকে। যেমন: in winter'),
        q('mcq', 2, 'punct.capitals', { prompt: { bn: 'কোন বাক্যটি ঠিকভাবে লেখা?' }, options: ['She teaches english and History.', 'She teaches English and history.', 'She teaches english and history.'], answer: 1, whyWrong: ['ভাষা বড়, অন্য বিষয় ছোট — উল্টো হয়েছে।', null, 'ভাষা English বড় হাতে।'] }, 'ভাষার নাম **English** বড় হাতে, কিন্তু সাধারণ বিষয়ের নাম history ছোট হাতে। যেমন: He studies Hindi and geography.'),
        q('mcq', 3, 'punct.capitals', { prompt: { bn: 'কোন বাক্যটি ঠিকভাবে লেখা?' }, options: ['My uncle is a Doctor in Siliguri.', 'My uncle is a doctor in Siliguri.', 'my uncle is a doctor in siliguri.'], answer: 1, whyWrong: ['নাম ছাড়া পদ ছোট হাতে।', null, 'বাক্যের শুরু আর শহর বড় হাতে।'] }, 'doctor এখানে সাধারণ পেশা, কারও নামের আগে উপাধি নয়, তাই ছোট; শহরের নাম **Siliguri** বড় হাতে। যেমন: My aunt is a teacher in Malda.'),
        q('mcq', 3, 'punct.capitals', { prompt: { bn: 'কোন বাক্যটি ঠিকভাবে লেখা?' }, options: ['We celebrate durga puja in october.', 'We celebrate Durga Puja in October.', 'We Celebrate Durga Puja In October.'], answer: 1, whyWrong: ['উৎসব আর মাস বড় হাতে।', null, 'সাধারণ শব্দ ছোট হাতে।'] }, 'উৎসবের নাম **Durga Puja** আর মাসের নাম **October** বড় হাতে, কিন্তু celebrate-এর মতো সাধারণ শব্দ ছোট। যেমন: We enjoy Diwali in November.'),
        q('mcq', 2, 'punct.capitals', { prompt: { bn: 'কোনটি ঠিকভাবে লেখা?' }, options: ['dr. roy', 'Dr Roy', 'dr Roy'], answer: 1, whyWrong: ['নামের আগে পদবি আর নাম — দুটোই বড়।', null, 'Dr-এর D বড় হাতে।'] }, 'পদবি **Dr** আর লোকের নাম Roy, দুটোই বড় হাতে শুরু হয়। যেমন: Mr Das'),
        q('fill', 1, 'punct.capitals', { prompt: { en: 'The word "I" is always written with a ___ letter.', bn: '"I" সবসময় কোন অক্ষরে লেখা হয়? ইংরেজিতে লেখো।' }, accept: ['capital', 'big'] }, '"আমি" অর্থে I বাক্যের যেখানেই থাকুক, সবসময় **capital** মানে বড় হাতের অক্ষরে লেখা হয়। যেমন: Today I am free.'),
        q('error', 2, 'punct.capitals', { prompt: TAP, segments: ['My sister', 'speaks bengali', 'at home.'], wrong: 1, fix: 'speaks Bengali' }, '**Bengali** একটা ভাষার নাম, তাই বাক্যের মাঝখানেও B বড় হাতে হবে। যেমন: She can speak Nepali.'),
        q('error', 2, 'punct.capitals', { prompt: TAP, segments: ['The exam', 'starts on', 'monday.'], wrong: 2, fix: 'Monday.' }, '**Monday** সপ্তাহের একটা দিনের নাম, তাই M বড় হাতে হবে। যেমন: The office is closed on Sunday.'),
        q('error', 3, 'punct.capitals', { prompt: TAP, segments: ['Last Winter', 'we went', 'to Darjeeling.'], wrong: 0, fix: 'Last winter' }, 'ঋতুর নাম সাধারণত ছোট হাতে লেখা হয়, তাই **Last winter**; L বড় কারণ বাক্যের শুরু। যেমন: It rained a lot last monsoon.'),
        q('error', 3, 'punct.capitals', { prompt: TAP, segments: ['Ravi and i', 'went to', 'the market.'], wrong: 0, fix: 'Ravi and I' }, '"আমি" অর্থে **I** বাক্যের মাঝখানেও বড় হাতে লেখা হয়। যেমন: My friend and I play cricket.'),
        q('translate', 2, 'punct.capitals', { prompt: { bn: 'আমার জন্মদিন জানুয়ারিতে।' }, accept: ['My birthday is in January.', 'My birthday falls in January.'] }, 'মাসের নাম **January** সবসময় বড় হাতে, আর মাসের আগে in বসে। যেমন: The exam is in March.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Full stop, question mark, exclamation mark', bn: 'Full stop, প্রশ্নচিহ্ন, বিস্ময়চিহ্ন' },
      minutes: 10,
      concepts: ['punct.end_marks'],
      learn: 'বাক্য শেষ হয় তিনটে চিহ্নের একটা দিয়ে: **full stop (.)** — সাধারণ বিবৃতি ও আদেশ; **question mark (?)** — সরাসরি প্রশ্ন; **exclamation mark (!)** — তীব্র অনুভূতি। ফাঁদ: **পরোক্ষ প্রশ্ন** (I asked where he lived) — প্রশ্নের মতো শোনালেও শেষে full stop।',
      why: '"I wonder where he is**?**" আর "He asked me what my name was**?**" — দুটোই ভুল, আর এই ধরনের প্রশ্ন Punctuate আর Narration-এ নিয়মিত আসে। বাংলায় দাঁড়ি (।) থাকে, কিন্তু ইংরেজিতে full stop একটা ছোট বিন্দু — দাঁড়ি দিলে ভুল।',
      concept: `বাংলা: দাঁড়ি (।), প্রশ্নচিহ্ন (?), বিস্ময়চিহ্ন (!)।
ইংরেজি: full stop (.), প্রশ্নচিহ্ন (?), বিস্ময়চিহ্ন (!)।

শুধু দাঁড়ির জায়গায় বিন্দু।

পরোক্ষ প্রশ্ন: বাংলায় "সে জিজ্ঞেস করল আমি কোথায় থাকি**।**" — শেষে দাঁড়ি, প্রশ্নচিহ্ন নয়। ইংরেজিতেও তাই: "He asked where I lived**.**"`,
      explain: `**তিনটে শেষ চিহ্ন:**

| চিহ্ন | কখন | উদাহরণ |
|---|---|---|
| **.** full stop | বিবৃতি, আদেশ, অনুরোধ, পরোক্ষ প্রশ্ন | The bank opens at ten. Please sit down. |
| **?** question mark | সরাসরি প্রশ্ন | Where do you live? Is he coming? |
| **!** exclamation mark | তীব্র অনুভূতি, বিস্ময়বাক্য | What a lovely garden! Help! |

**পরোক্ষ প্রশ্ন — full stop:**
- ✓ He asked me where I lived**.** (✗ lived?)
- ✓ I wonder why she is late**.**
- ✓ Please tell me when the train leaves**.**

**প্রশ্নের মতো শোনায় এমন অনুরোধ:** Could you send me the file**?** — প্রশ্নচিহ্নই স্বাভাবিক।

**What / How দিয়ে শুরু — প্রশ্ন না বিস্ময়?**
- **What** is your name**?** — প্রশ্ন (ক্রিয়া কর্তার আগে)
- **What** a beautiful day**!** — বিস্ময় (What + a + বিশেষণ + বিশেষ্য)
- **How** are you**?** — প্রশ্ন
- **How** beautiful she is**!** — বিস্ময় (কর্তা ক্রিয়ার আগে)

**সংক্ষিপ্ত রূপে বিন্দু:** Mr. / Dr. (আমেরিকান) — ব্রিটিশ ও ভারতীয় সরকারি লেখায় প্রায়ই বিন্দু ছাড়া: Mr Sen, Dr Roy। দুটোই চলে, একটা লেখায় একরকম রাখো। সংক্ষিপ্ত রূপে বাক্য শেষ হলে একটাই বিন্দু: I live near the P.O.

**একটাই চিহ্ন:** ✗ Really?!! / ✗ Help!!! — পরীক্ষার লেখায় একটা।

**কৌশল:** বাক্যের ক্রিয়া কর্তার আগে (Is he…, Where do you…) — প্রশ্ন, তাই ?। কর্তা আগে আর সামনে asked / wonder / tell me — পরোক্ষ, তাই full stop।

**অনুবাদের সময়:** বাংলার দাঁড়ি ইংরেজিতে বিন্দু (.) হবে — কখনো "।" লিখবে না। "সে জানতে চাইল আমি কেমন আছি" — শেষে full stop; "তুমি কেমন আছ?" — শেষে প্রশ্নচিহ্ন।`,
      rules: [
        { formula: 'statement / command / indirect question → . · direct question → ? · strong feeling → !', note: 'বিবৃতি, আদেশ আর পরোক্ষ প্রশ্নে বিন্দু; সরাসরি প্রশ্নে ?; তীব্র অনুভূতিতে !।' },
        { formula: 'He asked where I lived. (no ?)', note: 'পরোক্ষ প্রশ্নের শেষে প্রশ্নচিহ্ন নয়।' },
      ],
      examples: [
        ex('ব্যাংক দশটায় খোলে।', 'The bank opens at ten.', 'বিবৃতি — full stop।'),
        ex('তুমি কোথায় থাকো?', 'Where do you live?', 'সরাসরি প্রশ্ন — ?।'),
        ex('সে জিজ্ঞেস করল আমি কোথায় থাকি।', 'He asked me where I lived.', 'পরোক্ষ প্রশ্ন — full stop।'),
        ex('কী সুন্দর বাগান!', 'What a beautiful garden!', 'বিস্ময় — !।'),
        ex('দয়া করে বসুন।', 'Please sit down.', 'অনুরোধ — full stop।'),
        ex('ভাবছি সে কেন দেরি করছে।', 'I wonder why she is late.', 'পরোক্ষ প্রশ্ন — full stop।'),
      ],
      translate: [
        { bn: 'তুমি কেমন আছ?', en: 'How are you?', note: 'সরাসরি প্রশ্ন — ?।' },
        { bn: 'দয়া করে বলুন ট্রেন কখন ছাড়বে।', en: 'Please tell me when the train leaves.', note: 'পরোক্ষ প্রশ্ন — full stop।' },
        { bn: 'কী গরম!', en: 'How hot it is!' },
        { bn: 'দরজাটা বন্ধ করো।', en: 'Close the door.' },
      ],
      rightWrong: [
        { wrong: 'He asked me what my name was?', right: 'He asked me what my name was.', why: 'পরোক্ষ প্রশ্ন — full stop।' },
        { wrong: 'Where are you going.', right: 'Where are you going?', why: 'সরাসরি প্রশ্ন — প্রশ্নচিহ্ন।' },
        { wrong: 'What a lovely morning.', right: 'What a lovely morning!', why: 'বিস্ময়বাক্য — বিস্ময়চিহ্ন।' },
      ],
      mistakes: [
        { title: 'পরোক্ষ প্রশ্নে প্রশ্নচিহ্ন', body: '**I asked him where he was going?** — ভুল। asked, wonder, tell me, know-এর পরে প্রশ্নটা বাক্যের অংশ মাত্র, তাই শেষে **full stop**।' },
        { title: 'দাঁড়ি লেখা', body: 'বাংলার অভ্যাসে ইংরেজি বাক্যের শেষে **।** লেখা হয়ে যায়। ইংরেজিতে শুধু বিন্দু: **.**' },
      ],
      realLife: 'মেইলে: **"Could you please confirm the date?"** (?) আবেদনে: **"I would like to know when the results will be published."** (.) শুভেচ্ছায়: **"Congratulations on your success!"** (!)',
      revision: [
        'বিবৃতি, আদেশ, অনুরোধ — full stop (.)।',
        'সরাসরি প্রশ্ন — ?; পরোক্ষ প্রশ্ন — full stop।',
        'বিস্ময়বাক্য — !; What a …! / How … it is!',
        'ইংরেজিতে দাঁড়ি (।) নেই — বিন্দু (.)।',
      ],
      items: [
        q('mcq', 1, 'punct.end_marks', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Where is the station.', 'Where is the station?', 'Where is the station!'], answer: 1, whyWrong: ['সরাসরি প্রশ্ন — ?।', null, 'এটা প্রশ্ন, বিস্ময় নয়।'] }, 'Where দিয়ে সরাসরি কিছু জানতে চাওয়া হচ্ছে, তাই শেষে প্রশ্নচিহ্ন **?**। যেমন: Where is your house?'),
        q('mcq', 1, 'punct.end_marks', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['What a tall building!', 'What a tall building?', 'What a tall building।'], answer: 0, whyWrong: [null, 'এটা বিস্ময়, প্রশ্ন নয়।', 'ইংরেজিতে দাঁড়ি নেই।'] }, 'What a দিয়ে অবাক ভাব প্রকাশ হচ্ছে, প্রশ্ন নয়, তাই শেষে **!**। যেমন: What a lovely garden!'),
        q('mcq', 2, 'punct.end_marks', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['She asked me where I worked?', 'She asked me where I worked.', 'She asked me where I worked!'], answer: 1, whyWrong: ['পরোক্ষ প্রশ্ন — প্রশ্নচিহ্ন নয়।', null, 'অনুভূতি নেই — ! নয়।'] }, 'She asked me দিয়ে প্রশ্নটা শুধু জানানো হচ্ছে, সরাসরি করা হচ্ছে না, তাই শেষে **full stop**। যেমন: He asked me where I lived.'),
        q('mcq', 2, 'punct.end_marks', { prompt: { bn: 'কোনটি বিস্ময়বাক্য?' }, options: ['How old is he?', 'How kind she is!', 'How do you go to work?'], answer: 1, whyWrong: ['এটা প্রশ্ন।', null, 'এটা প্রশ্ন।'] }, 'How + বিশেষণ + কর্তা + ক্রিয়া — বিস্ময়।'),
        q('mcq', 3, 'punct.end_marks', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I wonder why the train is late?', 'I wonder why the train is late.', 'I wonder, why the train is late?'], answer: 1, whyWrong: ['wonder-এর পরে পরোক্ষ প্রশ্ন — full stop।', null, 'কমা আর প্রশ্নচিহ্ন দুটোই ভুল।'] }, 'I wonder মানে "ভাবছি"; পুরো বাক্যটা নিজের ভাবনা জানাচ্ছে, তাই শেষে **full stop**, মাঝে কমা নয়। যেমন: I wonder where he is.'),
        q('mcq', 3, 'punct.end_marks', { prompt: { bn: 'পরীক্ষার লেখায় কোনটি ঠিক?' }, options: ['Really?!!', 'Really?', 'Really??'], answer: 1, whyWrong: ['একটাই চিহ্ন।', null, 'একটাই চিহ্ন।'] }, 'পরীক্ষার মতো আনুষ্ঠানিক লেখায় বাক্যের শেষে একটাই চিহ্ন যথেষ্ট, তাই শুধু একটা **?**। যেমন: Is that true?'),
        q('fill', 1, 'punct.end_marks', { prompt: { en: 'A direct question ends with a ___ mark.', bn: 'সরাসরি প্রশ্নের শেষে কোন চিহ্ন? ইংরেজিতে লেখো।' }, accept: ['question'] }, 'সরাসরি কিছু জিজ্ঞেস করলে শেষে **question** mark মানে প্রশ্নচিহ্ন বসে। যেমন: Do you like tea?'),
        q('fill', 2, 'punct.end_marks', { prompt: { en: 'An indirect question ends with a full ___.', bn: 'পরোক্ষ প্রশ্নের শেষে কোন চিহ্ন? ইংরেজিতে লেখো।' }, accept: ['stop'] }, 'পরোক্ষ প্রশ্ন মানে প্রশ্নটা শুধু জানানো, তাই শেষে full **stop** বা দাঁড়ির মতো বিন্দু। যেমন: I asked him his age.'),
        q('error', 2, 'punct.end_marks', { prompt: TAP, segments: ['He wanted to know', 'when the office', 'would open?'], wrong: 2, fix: 'would open.' }, 'He wanted to know দিয়ে প্রশ্নটা শুধু জানানো হচ্ছে, সরাসরি করা হচ্ছে না, তাই শেষে **full stop**। যেমন: We wanted to know why she was late.'),
        q('error', 3, 'punct.end_marks', { prompt: TAP, segments: ['Excuse me,', 'where is', 'the post office.'], wrong: 2, fix: 'the post office?' }, 'where is দিয়ে সরাসরি পোস্ট অফিস কোথায় জিজ্ঞেস করা হচ্ছে, তাই শেষে **?**। যেমন: Excuse me, what is the time?'),
        q('correct', 2, 'punct.end_marks', { ...STRICT, prompt: { en: 'He asked me what my name was?', bn: 'যতিচিহ্ন ঠিক করে পুরো বাক্যটি লেখো।' }, accept: ['He asked me what my name was.'] }, 'He asked me দিয়ে প্রশ্নটা অন্যকে জানানো হচ্ছে, তাই প্রশ্নচিহ্ন বাদ, শেষে **full stop**। যেমন: She asked me what I wanted.'),
        q('correct', 3, 'punct.end_marks', { ...STRICT, prompt: { en: 'Where are you going.', bn: 'যতিচিহ্ন ঠিক করে পুরো বাক্যটি লেখো।' }, accept: ['Where are you going?'] }, 'Where are you দিয়ে সরাসরি জানতে চাওয়া হচ্ছে, তাই full stop নয়, **?** চাই। যেমন: What are you doing?'),
        q('translate', 2, 'punct.end_marks', { ...STRICT, prompt: { bn: 'তুমি কেমন আছ?' }, accept: ['How are you?'] }, '"কেমন আছ?" সরাসরি প্রশ্ন, তাই How দিয়ে শুরু করে are কর্তার আগে, শেষে **?**। যেমন: How is your mother?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'The comma', bn: 'কমা (,)-র ব্যবহার' },
      minutes: 14,
      concepts: ['punct.comma'],
      learn: 'কমা (,) বাক্যের মধ্যে ছোট বিরতি দেয়। ছয়টা প্রধান কাজ: **তালিকা** (rice, dal and fish), **শুরুর শব্দ বা অংশের পরে** (However, …), **ডাকা** (Ravi, come here), **দুটো বাক্য and / but / so দিয়ে জুড়লে** (…, but …), **অতিরিক্ত তথ্যের দুই পাশে** (My brother, a doctor, lives in Delhi), আর **তারিখ ও ঠিকানা**।',
      why: '"Let\'s eat Grandma" আর "Let\'s eat, Grandma" — একটা কমায় মানে পুরো বদলে যায়! Punctuate প্রশ্নে কমাই সবচেয়ে বেশি নম্বরের। আর দুটো পূর্ণ বাক্য শুধু কমা দিয়ে জোড়া (comma splice) — চিঠি ও রচনার সবচেয়ে সাধারণ ভুল।',
      concept: `বাংলাতেও কমা আছে — "চাল, ডাল আর মাছ"। নিয়মও প্রায় একই।

দুটো জায়গায় ইংরেজি আলাদা:
1. **ডাকা:** "রবি, এদিকে এসো" — ইংরেজিতে কমা বাধ্যতামূলক: **Ravi, come here.**
2. **দুটো পূর্ণ বাক্য শুধু কমা দিয়ে জোড়া যায় না:** ✗ I was tired, I went to bed. → ✓ I was tired, **so** I went to bed. অথবা দুটো আলাদা বাক্য।`,
      explain: `**কমার ছয় কাজ:**

| কাজ | উদাহরণ |
|---|---|
| তালিকা (শেষ and-এর আগে কমা ঐচ্ছিক) | I bought rice, dal**,** and fish. / rice, dal and fish |
| শুরুর শব্দ / অংশের পরে | **However,** the plan failed. **After lunch,** we left. **Yes,** I agree. |
| ডাকা (সম্বোধন) | **Ravi,** come here. Thank you**, sir.** |
| দুটো পূর্ণ বাক্য + and / but / so / or | I was tired**,** so I slept early. |
| অতিরিক্ত তথ্য (দুই পাশে) | My brother**,** a doctor**,** lives in Delhi. |
| তারিখ, ঠিকানা, সংখ্যা | 15 August**,** 1947 · Bankura**,** West Bengal · 10**,**000 |
| উক্তির আগে | He said**,** "I am ready." |

**অতিরিক্ত তথ্য বনাম দরকারি তথ্য:**
- My brother**,** who lives in Delhi**,** is a doctor. (আমার একটাই ভাই — বাড়তি তথ্য, কমা)
- The man **who lives next door** is a doctor. (কোন লোক — দরকারি তথ্য, কমা নেই)

**comma splice — দুটো পূর্ণ বাক্য শুধু কমায় নয়:**
- ✗ It was raining**,** we stayed home.
- ✓ It was raining**, so** we stayed home.
- ✓ It was raining**.** We stayed home.
- ✓ It was raining**;** we stayed home. (part 5)

**কর্তা আর ক্রিয়ার মাঝে কমা নয়:** ✗ The boy in the red shirt**,** is my cousin.

**কৌশল:** বাক্যটা জোরে পড়ো — যেখানে স্বাভাবিকভাবে একটু থামো আর মানে আলাদা হয়, সেখানে কমা। কিন্তু দুটো সম্পূর্ণ বাক্যের মাঝে শুধু থামা যথেষ্ট নয় — and / but / so বা full stop লাগবে।

**অনুবাদের সময়:** "রবি, এখানে এসো" — Ravi, come here; "তবে পরিকল্পনাটা ব্যর্থ হল" — However, the plan failed; "আমার দাদা, যিনি ডাক্তার, দিল্লিতে থাকেন" — My brother, who is a doctor, lives in Delhi।`,
      rules: [
        { formula: 'list · after However / Yes / After lunch · Name, … · clause, and / but / so clause', note: 'তালিকা, শুরুর শব্দের পরে, সম্বোধনে আর দুটো বাক্য জুড়লে সংযোজকের আগে কমা।' },
        { formula: 'two full sentences + only a comma = wrong (comma splice)', note: 'দুটো পূর্ণ বাক্য শুধু কমায় জোড়া যায় না।' },
      ],
      examples: [
        ex('আমি চাল, ডাল আর মাছ কিনলাম।', 'I bought rice, dal and fish.', 'তালিকা — কমা।'),
        ex('তবে পরিকল্পনাটা ব্যর্থ হল।', 'However, the plan failed.', 'শুরুর শব্দের পরে কমা।'),
        ex('রবি, এখানে এসো।', 'Ravi, come here.', 'সম্বোধন — কমা।'),
        ex('আমি ক্লান্ত ছিলাম, তাই তাড়াতাড়ি ঘুমোলাম।', 'I was tired, so I slept early.', 'দুটো বাক্য + so — কমা।'),
        ex('আমার দাদা, একজন ডাক্তার, দিল্লিতে থাকেন।', 'My brother, a doctor, lives in Delhi.', 'অতিরিক্ত তথ্য — দুই পাশে কমা।'),
        ex('ভারত ১৯৪৭ সালের ১৫ আগস্ট স্বাধীন হয়।', 'India became independent on 15 August, 1947.', 'তারিখে কমা।'),
      ],
      translate: [
        { bn: 'ধন্যবাদ, স্যার।', en: 'Thank you, sir.', note: 'সম্বোধন — কমা।' },
        { bn: 'হ্যাঁ, আমি রাজি।', en: 'Yes, I agree.', note: 'Yes-এর পরে কমা।' },
        { bn: 'দুপুরের খাবারের পরে আমরা বেরোলাম।', en: 'After lunch, we went out.' },
        { bn: 'বৃষ্টি হচ্ছিল, তাই আমরা বাড়িতে থাকলাম।', en: 'It was raining, so we stayed at home.' },
      ],
      rightWrong: [
        { wrong: 'Ravi come here.', right: 'Ravi, come here.', why: 'সম্বোধনের পরে কমা।' },
        { wrong: 'It was raining, we stayed at home.', right: 'It was raining, so we stayed at home.', why: 'দুটো পূর্ণ বাক্য — শুধু কমা নয়, so লাগবে।' },
        { wrong: 'The boy in the red shirt, is my cousin.', right: 'The boy in the red shirt is my cousin.', why: 'কর্তা আর ক্রিয়ার মাঝে কমা নয়।' },
      ],
      mistakes: [
        { title: 'comma splice — শুধু কমায় দুটো বাক্য', body: '**I was late, the bus did not come** — দুটো পূর্ণ বাক্য শুধু কমায় জোড়া। ঠিক করো: **I was late because the bus did not come.** অথবা দুটো আলাদা বাক্য।' },
        { title: 'সম্বোধনে কমা বাদ', body: '**Thank you sir, Ravi come here, Yes madam** — কমা বাদ। লেখো: **Thank you, sir. Ravi, come here. Yes, madam.**' },
      ],
      realLife: 'চিঠিতে: **"Dear Sir,"** আর শেষে **"Yours faithfully,"** — দুটোতেই কমা। ঠিকানায়: **"Bishnupur, Bankura, West Bengal"**। মেইলে: **"Thank you, Ma\'am. I will send it by Monday."**',
      revision: [
        'তালিকা, শুরুর শব্দ (However, Yes), সম্বোধন (Ravi,) — কমা।',
        'দুটো পূর্ণ বাক্য + and / but / so — সংযোজকের আগে কমা।',
        'অতিরিক্ত তথ্যের দুই পাশে কমা।',
        'শুধু কমায় দুটো বাক্য নয় (comma splice)।',
        'কর্তা আর ক্রিয়ার মাঝে কমা নয়।',
      ],
      items: [
        q('mcq', 1, 'punct.comma', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Ravi come here.', 'Ravi, come here.', 'Ravi come, here.'], answer: 1, whyWrong: ['সম্বোধনের পরে কমা।', null, 'কমা ভুল জায়গায়।'] }, 'Ravi-কে ডেকে কথা বলা হচ্ছে, তাই ডাকা নামের পরে **comma** দিয়ে বাকি কথা থেকে আলাদা করো। যেমন: Mita, sit down.'),
        q('mcq', 1, 'punct.comma', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I bought apples bananas and grapes.', 'I bought apples, bananas and grapes.', 'I bought, apples, bananas, and grapes.'], answer: 1, whyWrong: ['তালিকায় কমা লাগে।', null, 'bought-এর পরে কমা নয়।'] }, 'তিনটে জিনিসের তালিকা, তাই মাঝে **comma** আর শেষ জিনিসের আগে and; bought-এর পরে কমা নয়। যেমন: We need rice, oil and salt.'),
        q('mcq', 2, 'punct.comma', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['However the result was good.', 'However, the result was good.', 'However, the result, was good.'], answer: 1, whyWrong: ['শুরুর However-এর পরে কমা।', null, 'কর্তা আর ক্রিয়ার মাঝে কমা নয়।'] }, 'বাক্যের শুরুতে **However** (তবে) থাকলে তার ঠিক পরে কমা বসে, অন্য কোথাও নয়। যেমন: However, we did not give up.'),
        q('mcq', 2, 'punct.comma', { prompt: { bn: 'কোনটিতে comma splice (ভুল) আছে?' }, options: ['I was hungry, so I ate.', 'I was hungry, I ate.', 'I was hungry. I ate.'], answer: 1, whyWrong: ['so দিয়ে জোড়া — ঠিক।', null, 'দুটো আলাদা বাক্য — ঠিক।'] }, 'I was hungry আর I ate দুটো পুরো বাক্য; শুধু কমা দিয়ে জুড়লে ভুল হয়, so বা full stop চাই। যেমন: He was tired, so he slept.'),
        q('mcq', 3, 'punct.comma', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['My father who is a teacher, lives in Bankura.', 'My father, who is a teacher, lives in Bankura.', 'My father, who is a teacher lives in Bankura.'], answer: 1, whyWrong: ['অতিরিক্ত তথ্যের দুই পাশে কমা।', null, 'দ্বিতীয় কমা বাদ পড়েছে।'] }, 'who is a teacher বাড়তি তথ্য, বাদ দিলেও বাক্য থাকে, তাই এর দুই পাশে **comma**। যেমন: My sister, who is a nurse, works here.'),
        q('mcq', 3, 'punct.comma', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['The girl in the blue dress, is my sister.', 'The girl in the blue dress is my sister.', 'The girl, in the blue dress is my sister.'], answer: 1, whyWrong: ['কর্তা আর ক্রিয়ার মাঝে কমা নয়।', null, 'কমা অপ্রয়োজনীয় আর অসম্পূর্ণ।'] }, 'in the blue dress বলে দিচ্ছে কোন মেয়েটি, তাই দরকারি অংশ; কর্তা আর is-এর মাঝে কমা বসে না। যেমন: The man with the umbrella is my uncle.'),
        q('fill', 1, 'punct.comma', { prompt: { en: 'In "Thank you, sir." the mark after "you" is a ___.', bn: '"you"-র পরের চিহ্নটার নাম কী? ইংরেজিতে লেখো।' }, accept: ['comma'] }, 'sir বলে কাউকে সম্বোধন করা হচ্ছে, তার আগে যে চিহ্ন বসে সেটা **comma**। যেমন: Good morning, madam.'),
        q('error', 2, 'punct.comma', { prompt: TAP, segments: ['Thank you sir', 'for your', 'kind help.'], wrong: 0, fix: 'Thank you, sir,' }, 'sir হল ডাকার শব্দ, তাই তার আগে আর পরে **comma** দিয়ে আলাদা করতে হয়। যেমন: Yes, madam, I am ready.'),
        q('error', 3, 'punct.comma', { prompt: TAP, segments: ['The bus was late,', 'I missed', 'the interview.'], wrong: 0, fix: 'The bus was late, so' }, 'দুটো পুরো বাক্য শুধু কমায় জোড়া যায় না; কারণ আর ফল বোঝাতে কমার পরে **so** দাও। যেমন: It was dark, so we went home.'),
        q('correct', 2, 'punct.comma', { ...STRICT, prompt: { en: 'Ravi come here.', bn: 'যতিচিহ্ন ঠিক করে পুরো বাক্যটি লেখো।' }, accept: ['Ravi, come here.'] }, 'Ravi-কে ডেকে আসতে বলা হচ্ছে, তাই নামের পরে **comma**। যেমন: Sima, open the door.'),
        q('correct', 3, 'punct.comma', { ...STRICT, prompt: { en: 'Yes I agree with you.', bn: 'যতিচিহ্ন ঠিক করে পুরো বাক্যটি লেখো।' }, accept: ['Yes, I agree with you.'] }, 'উত্তরের শুরুতে **Yes** থাকলে তার পরে কমা দিয়ে বাকি বাক্য আলাদা করা হয়। যেমন: No, I don\'t know him.'),
        q('translate', 2, 'punct.comma', { ...STRICT, prompt: { bn: 'ধন্যবাদ, স্যার।' }, accept: ['Thank you, sir.', 'Thanks, sir.'] }, 'sir হল সম্বোধন, তাই তার আগে **comma**, আর কথা শেষে full stop। যেমন: Good night, father.'),
        q('translate', 3, 'punct.comma', { ...STRICT, prompt: { bn: 'বৃষ্টি হচ্ছিল, তাই আমরা বাড়িতে থাকলাম।' }, accept: ['It was raining, so we stayed at home.', 'It was raining, so we stayed home.', 'It was raining, so we stayed indoors.'] }, '"বৃষ্টি হচ্ছিল" কারণ আর "বাড়িতে থাকলাম" ফল, তাই দুটো বাক্য **, so** দিয়ে জোড়ো। যেমন: He was ill, so he stayed in bed.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'The apostrophe', bn: 'Apostrophe: সম্বন্ধ ও সংক্ষিপ্ত রূপ' },
      minutes: 12,
      concepts: ['punct.apostrophe'],
      learn: 'apostrophe (\') দুই কাজ করে: **সম্বন্ধ** — "-এর" (Ravi**\'s** bag) আর **সংক্ষিপ্ত রূপ** (don**\'t** — L1-11 দেখো)। সম্বন্ধে তিন নিয়ম: একবচনে **\'s** (the boy\'s), s-যুক্ত বহুবচনে শুধু **\'** (the boys\'), আর s-ছাড়া বহুবচনে **\'s** (the children\'s)। আর **সাধারণ বহুবচনে apostrophe নেই** (MLAs, 1990s)।',
      why: '"The **boy\'s** hostel" (একজন ছেলের) আর "The **boys\'** hostel" (ছেলেদের) — মানে আলাদা। দোকানের সাইনবোর্ডে "**Mobile\'s** for sale" ধরনের ভুল চারপাশে দেখা যায়। পরীক্ষায় আর আবেদনপত্রে (Father\'s name) এই নিয়ম সরাসরি লাগে।',
      concept: `বাংলায় "-এর / -র" যোগ করি: "রবি**র** ব্যাগ", "ছেলেদ**ের** হোস্টেল"।

ইংরেজিতে সেই কাজটা করে **'s** বা **'**:
- রবির ব্যাগ → Ravi**'s** bag
- ছেলেটার হোস্টেল → the boy**'s** hostel
- ছেলেদের হোস্টেল → the boys**'** hostel (boys-এ আগেই s আছে, তাই শুধু ')

শুধু বহুবচন বোঝাতে (MLAs, bananas) apostrophe নেই — ওটা "-এর" নয়।`,
      explain: `**সম্বন্ধের তিন নিয়ম:**

| বিশেষ্য | নিয়ম | উদাহরণ |
|---|---|---|
| একবচন | **'s** | the boy**'s** book, my father**'s** name, Ravi**'s** bike |
| s-যুক্ত বহুবচন | শুধু **'** | the boys**'** hostel, the teachers**'** room, my parents**'** house |
| s-ছাড়া বহুবচন | **'s** | the children**'s** park, men**'s** toilet, women**'s** rights, people**'s** choice |
| s-এ শেষ হওয়া নাম | **'s** (বেশি প্রচলিত) বা **'** | James**'s** car / James**'** car |

**apostrophe নেই:**
- সাধারণ বহুবচন: two **MLAs**, the **1990s**, ten **PDFs**, **mobiles** for sale (✗ mobile's)
- সম্বন্ধবাচক সর্বনাম: **its, his, hers, ours, yours, theirs** (✗ it's / her's / your's — L1-11)

**জিনিসের সম্বন্ধে সাধারণত of:** the leg **of the table** (✓), the table's leg (কম চলে)। কিন্তু সময় আর মানুষের ক্ষেত্রে 's: **today's** paper, a **week's** holiday, **two hours'** journey।

**দুজনের যৌথ জিনিস:** Ram **and Shyam's** shop (একটা দোকান, দুজনের); Ram**'s** and Shyam**'s** shops (আলাদা দোকান)।

**কৌশল:** প্রথমে "-এর" ছাড়া বিশেষ্যটা লেখো (boy / boys / children)। শেষে s না থাকলে 's যোগ করো; s থাকলে শুধু '।

**অনুবাদের সময়:** "বাবার নাম" — Father's name; "মেয়েদের স্কুল" — girls' school; "শিশুদের পার্ক" — children's park; "আজকের খবর" — today's news; "দুই সপ্তাহের ছুটি" — two weeks' leave। ফর্ম পূরণের সময় Father's Name, Mother's Name ঘরগুলো দেখলেই এই নিয়মটা মনে পড়বে।`,
      rules: [
        { formula: 'singular + \'s (boy\'s) · plural in s + \' (boys\') · plural without s + \'s (children\'s)', note: 'একবচনে \'s, s-যুক্ত বহুবচনে \', s-ছাড়া বহুবচনে \'s।' },
        { formula: 'no apostrophe in plain plurals (MLAs, 1990s) or its / yours', note: 'সাধারণ বহুবচন আর its, yours-এ apostrophe নেই।' },
      ],
      examples: [
        ex('আমার বাবার নাম অমল।', 'My father\'s name is Amal.', 'একবচন — \'s।'),
        ex('ছেলেদের হোস্টেলটা নতুন।', 'The boys\' hostel is new.', 's-যুক্ত বহুবচন — শুধু \'।'),
        ex('শিশুদের পার্কটা বন্ধ।', 'The children\'s park is closed.', 's-ছাড়া বহুবচন — \'s।'),
        ex('আজকের কাগজ কোথায়?', 'Where is today\'s paper?', 'সময় — \'s।'),
        ex('পাঁচজন বিধায়ক সভায় এসেছিলেন।', 'Five MLAs came to the meeting.', 'সাধারণ বহুবচন — apostrophe নেই।'),
        ex('মহিলাদের কামরাটা সামনে।', 'The women\'s compartment is in front.', 'women — \'s — নিয়মটা মনে রাখো।'),
      ],
      translate: [
        { bn: 'মেয়েদের স্কুলটা কাছেই।', en: 'The girls\' school is nearby.', note: 's-যুক্ত বহুবচন — শুধু \'।' },
        { bn: 'রিনার ভাই একজন পুলিশ।', en: 'Rina\'s brother is a policeman.', note: 'একবচন — \'s।' },
        { bn: 'আমার দুই সপ্তাহের ছুটি দরকার।', en: 'I need two weeks\' leave.' },
        { bn: 'পুরুষদের শৌচাগার বাঁদিকে।', en: 'The men\'s toilet is on the left.' },
      ],
      rightWrong: [
        { wrong: 'My fathers name is Amal.', right: 'My father\'s name is Amal.', why: 'সম্বন্ধ — \'s লাগবে।' },
        { wrong: 'The childrens\' park is closed.', right: 'The children\'s park is closed.', why: 'children-এ s নেই — \'s।' },
        { wrong: 'Mobile\'s are sold here.', right: 'Mobiles are sold here.', why: 'সাধারণ বহুবচন — apostrophe নেই।' },
      ],
      mistakes: [
        { title: 'বহুবচনে apostrophe', body: '**MLA\'s, Mobile\'s, 1990\'s** (বহুবচন অর্থে) — ভুল। শুধু বহুবচনে s যোগ হয়: **MLAs, mobiles, 1990s**। apostrophe শুধু "-এর" বোঝাতে।' },
        { title: 'childrens\' / mens\' — ভুল রূপ', body: 'children, men, women, people — s ছাড়াই বহুবচন। তাই সম্বন্ধে শুধু \'s: **children\'s, men\'s, women\'s, people\'s**।' },
      ],
      realLife: 'ফর্মে: **"Father\'s Name"**, **"Mother\'s Name"**। সাইনবোর্ডে: **"Ladies\' Waiting Room"**, **"Children\'s Ward"**। ছুটির আবেদনে: **"Kindly grant me three days\' leave."**',
      revision: [
        'একবচন + \'s: the boy\'s।',
        's-যুক্ত বহুবচন + \': the boys\'।',
        's-ছাড়া বহুবচন + \'s: children\'s, men\'s।',
        'সাধারণ বহুবচন আর its / yours-এ apostrophe নেই।',
      ],
      items: [
        q('mcq', 1, 'punct.apostrophe', { prompt: { bn: '"রবির ব্যাগ" — কোনটি ঠিক?' }, options: ['Ravis bag', 'Ravi\'s bag', 'Ravis\' bag'], answer: 1, whyWrong: ['সম্বন্ধে apostrophe লাগে।', null, 'একবচনে \'s।'] }, 'ব্যাগটা একজনের, রবির, তাই নামের পরে আগে apostrophe তারপর s: **Ravi\'s**। যেমন: Mina\'s pen'),
        q('mcq', 1, 'punct.apostrophe', { prompt: { bn: '"শিশুদের পার্ক" — কোনটি ঠিক?' }, options: ['childrens park', 'children\'s park', 'childrens\' park'], answer: 1, whyWrong: ['apostrophe লাগবে।', null, 'children-এ s নেই — \'s।'] }, 'children নিজেই বহুবচন আর শেষে s নেই, তাই **\'s** যোগ হয়: children\'s। যেমন: people\'s choice'),
        q('mcq', 2, 'punct.apostrophe', { prompt: { bn: '"ছাত্রদের কমনরুম" (অনেক ছাত্র) — কোনটি ঠিক?' }, options: ['the student\'s common room', 'the students\' common room', 'the students common room'], answer: 1, whyWrong: ['এটা একজন ছাত্রের।', null, 'apostrophe লাগবে।'] }, 'students বহুবচন আর আগেই s দিয়ে শেষ, তাই শুধু শেষে apostrophe: **students\'**। যেমন: the teachers\' room'),
        q('mcq', 2, 'punct.apostrophe', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Three MLA\'s were absent.', 'Three MLAs were absent.', 'Three MLAs\' were absent.'], answer: 1, whyWrong: ['সাধারণ বহুবচনে apostrophe নেই।', null, 'সাধারণ বহুবচনে apostrophe নেই।'] }, 'এখানে শুধু অনেকজন MLA বোঝাচ্ছে, কারও কিছু নয়, তাই apostrophe ছাড়া **MLAs**। যেমন: Two TVs were sold.'),
        q('mcq', 3, 'punct.apostrophe', { prompt: { bn: '"মহিলাদের অধিকার" — কোনটি ঠিক?' }, options: ['womens\' rights', 'women\'s rights', 'woman\'s rights'], answer: 1, whyWrong: ['women-এ s নেই — \'s।', null, 'woman একবচন — একজন মহিলা।'] }, 'women আগে থেকেই বহুবচন আর শেষে s নেই, তাই **women\'s**, womens\' নয়। যেমন: men\'s shoes'),
        q('mcq', 3, 'punct.apostrophe', { prompt: { bn: '"দুই সপ্তাহের ছুটি" — কোনটি ঠিক?' }, options: ['two week\'s leave', 'two weeks\' leave', 'two weeks leave\''], answer: 1, whyWrong: ['weeks বহুবচন — \' পরে।', null, 'apostrophe ভুল জায়গায়।'] }, 'two weeks বহুবচন আর s দিয়ে শেষ, তাই ছুটির মেয়াদ বোঝাতে s-এর পরে apostrophe: **weeks\'**। যেমন: three days\' work'),
        q('fill', 1, 'punct.apostrophe', { prompt: { en: 'My ___ name is Rahim. (father)', bn: '"আমার বাবার নাম রহিম।" — father-এর সম্বন্ধ রূপ লেখো।' }, accept: ['father\'s'] }, 'বাবা একজন আর নামটা তাঁর, তাই father-এর শেষে apostrophe আর s: **father\'s**। যেমন: my mother\'s saree'),
        q('fill', 2, 'punct.apostrophe', { prompt: { en: 'This is the ___ toilet. (men)', bn: '"এটা পুরুষদের শৌচাগার।" — men-এর সম্বন্ধ রূপ লেখো।' }, accept: ['men\'s'] }, 'men হল man-এর বহুবচন, শেষে s নেই, তাই **men\'s** লেখো। যেমন: the children\'s ward'),
        q('error', 2, 'punct.apostrophe', { prompt: TAP, segments: ['Fresh vegetable\'s', 'are sold', 'here.'], wrong: 0, fix: 'Fresh vegetables' }, 'এখানে শুধু অনেক সবজি বিক্রি হওয়ার কথা, মালিকানা নেই, তাই apostrophe ছাড়া **vegetables**। যেমন: Ripe mangoes are sold here.'),
        q('error', 3, 'punct.apostrophe', { prompt: TAP, segments: ['The childrens\'', 'section is', 'on the first floor.'], wrong: 0, fix: 'The children\'s' }, 'children নিজেই বহুবচন, তাই s আগে নয়, apostrophe-এর পরে বসে: **children\'s**। যেমন: the women\'s team'),
        q('correct', 2, 'punct.apostrophe', { prompt: { en: 'My fathers name is Amal.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My father\'s name is Amal.'] }, 'নামটা বাবার, এটা বোঝাতে fathers নয়, **father\'s** লিখতে হবে। যেমন: My brother\'s phone is new.'),
        q('translate', 2, 'punct.apostrophe', { prompt: { bn: 'রিনার ভাই একজন পুলিশ।' }, accept: ['Rina\'s brother is a policeman.', 'Rina\'s brother is a police officer.', 'Rina\'s brother is in the police.'] }, 'ভাইটি রিনার, তাই একজনের নামের শেষে apostrophe আর s: **Rina\'s**। যেমন: Amit\'s sister is a nurse.'),
        q('translate', 3, 'punct.apostrophe', { prompt: { bn: 'মেয়েদের স্কুলটা কাছেই।' }, accept: ['The girls\' school is nearby.', 'The girls\' school is near.', 'The girls\' school is close by.'] }, 'অনেক মেয়ের স্কুল; girls আগেই s দিয়ে শেষ, তাই শুধু apostrophe: **girls\'**। যেমন: The boys\' hostel is big.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Quotation marks, colon and semicolon', bn: 'উদ্ধৃতিচিহ্ন, কোলন ও সেমিকোলন' },
      minutes: 12,
      concepts: ['punct.quotes_colon_semicolon'],
      learn: '**উদ্ধৃতিচিহ্ন ("…")** — কারও হুবহু কথা: He said, "I am ready." **কোলন (:)** — তালিকা বা ব্যাখ্যার আগে: Bring three things: a pen, a pencil and an eraser. **সেমিকোলন (;)** — দুটো ঘনিষ্ঠ পূর্ণ বাক্যকে and / but ছাড়া জুড়তে: It was late; we went home.',
      why: 'Narration (উক্তি পরিবর্তন) প্রশ্নে direct speech-এর চিহ্ন ঠিক না হলে উত্তর ভুল ধরা হয়। Punctuate প্রশ্নে উদ্ধৃতিচিহ্ন আর কমার অবস্থান — "He said, …" ধরনের গঠনে — সবচেয়ে বেশি নম্বর কাটার জায়গা। কোলন আর সেমিকোলন রচনা ও রিপোর্টে লেখাকে পরিণত করে।',
      concept: `বাংলায়: সে বলল, "আমি তৈরি।" — উক্তির আগে কমা, উক্তি উদ্ধৃতিচিহ্নে।
ইংরেজিতেও ঠিক তাই: He said, "I am ready."

শুধু দুটো তফাত:
1. উক্তির **প্রথম অক্ষর বড় হাতে**: "**I** am ready."
2. শেষের full stop উদ্ধৃতিচিহ্নের **ভেতরে**: "…ready**.**"`,
      explain: `**উদ্ধৃতিচিহ্ন (direct speech):**

| গঠন | উদাহরণ |
|---|---|
| বলা আগে | He said**, "I** am ready**."** |
| উক্তি আগে | **"I** am ready**,"** he said. (শেষে কমা, ভেতরে) |
| প্রশ্ন | She asked**, "Where** are you going**?"** |
| বিস্ময় | He shouted**, "Stop!"** |
| মাঝে ভাঙা | **"I** think**,"** she said**, "we** should wait." (দ্বিতীয় অংশ ছোট হাতে — একই বাক্য) |

**নিয়ম:**
- উক্তির আগে কমা: said**,** "…"
- উক্তির প্রথম শব্দ বড় হাতে।
- শেষের . ? ! , — উদ্ধৃতিচিহ্নের **ভেতরে**।
- পরোক্ষ উক্তিতে উদ্ধৃতিচিহ্ন নেই: He said that he was ready.

**উদ্ধৃতিচিহ্নের অন্য কাজ:** বই / কবিতা / প্রবন্ধের নাম (হাতে লেখায়): Have you read "Gitanjali"? — বিশেষ অর্থের শব্দ: The so-called "experts" were wrong.

**কোলন (:):**
- তালিকার আগে: You need three documents**:** Aadhaar, PAN and a photo.
- ব্যাখ্যার আগে: He had one aim**:** to become an IAS officer.
- সময়: 10**:**30 a.m.
- চিঠিতে বিষয়: **Subject:** Application for leave
- ✗ সাধারণ ক্রিয়ার ঠিক পরে নয়: ✗ You need**:** a pen. → ✓ You need a pen.

**সেমিকোলন (;):**
- দুটো ঘনিষ্ঠ পূর্ণ বাক্য, and / but ছাড়া: It was raining**;** the match was cancelled.
- however, therefore-এর আগে: I studied hard**;** however, I failed.
- comma splice ঠিক করার একটা উপায় (part 3)।

**কৌশল:** direct speech-এ চারটে জিনিস যাচাই করো — said-এর পরে কমা, উদ্ধৃতি খোলা, প্রথম অক্ষর বড়, শেষ চিহ্ন ভেতরে আর উদ্ধৃতি বন্ধ।

**অনুবাদের সময়:** "মা বললেন, 'তাড়াতাড়ি এসো।'" — Mother said, "Come early." বাংলার একক উদ্ধৃতিচিহ্ন ('…') ইংরেজিতে সাধারণত দুই-দাগের ("…") হয়, যদিও ব্রিটিশ বইয়ে একক চিহ্নও দেখবে।`,
      rules: [
        { formula: 'He said, "Capital … ." (comma before, end mark inside)', note: 'উক্তির আগে কমা, প্রথম অক্ষর বড়, শেষ চিহ্ন উদ্ধৃতির ভেতরে।' },
        { formula: 'colon : before a list or explanation · semicolon ; joins two close sentences', note: 'তালিকার আগে কোলন; দুটো ঘনিষ্ঠ বাক্য জুড়তে সেমিকোলন।' },
      ],
      examples: [
        ex('সে বলল, "আমি তৈরি।"', 'He said, "I am ready."', 'কমা, বড় হাত, ভেতরে full stop।'),
        ex('"আমি তৈরি," সে বলল।', '"I am ready," he said.', 'উক্তি আগে — ভেতরে কমা।'),
        ex('সে জিজ্ঞেস করল, "তুমি কোথায় যাচ্ছ?"', 'She asked, "Where are you going?"', 'প্রশ্নচিহ্ন ভেতরে।'),
        ex('তিনটে কাগজ লাগবে: আধার, প্যান আর একটা ছবি।', 'You need three documents: Aadhaar, PAN and a photo.', 'তালিকার আগে কোলন।'),
        ex('বৃষ্টি হচ্ছিল; খেলা বাতিল হল।', 'It was raining; the match was cancelled.', 'দুটো ঘনিষ্ঠ বাক্য — সেমিকোলন।'),
        ex('আমি খুব পড়েছিলাম; তবুও ফেল করলাম।', 'I studied hard; however, I failed.', 'however-এর আগে সেমিকোলন।'),
      ],
      translate: [
        { bn: 'মা বললেন, "তাড়াতাড়ি এসো।"', en: 'Mother said, "Come early."', note: 'উক্তির আগে কমা, ভেতরে full stop।' },
        { bn: 'শিক্ষক জিজ্ঞেস করলেন, "তুমি কি পড়েছ?"', en: 'The teacher asked, "Have you studied?"', note: 'প্রশ্নচিহ্ন ভেতরে।' },
        { bn: 'তার একটাই লক্ষ্য: পুলিশ অফিসার হওয়া।', en: 'He has one aim: to become a police officer.' },
        { bn: 'দেরি হয়ে গিয়েছিল; আমরা বাড়ি ফিরলাম।', en: 'It was late; we went home.' },
      ],
      rightWrong: [
        { wrong: 'He said "i am ready".', right: 'He said, "I am ready."', why: 'said-এর পরে কমা, উক্তির I বড় হাতে, full stop ভেতরে।' },
        { wrong: 'She asked, "where are you going"?', right: 'She asked, "Where are you going?"', why: 'উক্তির প্রথম অক্ষর বড়, প্রশ্নচিহ্ন ভেতরে।' },
        { wrong: 'You need: a pen and a pencil.', right: 'You need a pen and a pencil.', why: 'ক্রিয়ার ঠিক পরে কোলন নয়।' },
      ],
      mistakes: [
        { title: 'শেষ চিহ্ন উদ্ধৃতির বাইরে', body: '**He said, "I am ready".** — full stop বাইরে। ইংরেজিতে উক্তির শেষ চিহ্ন (. ? ! ,) উদ্ধৃতিচিহ্নের **ভেতরে**: **"I am ready."**' },
        { title: 'উক্তির প্রথম অক্ষর ছোট', body: '**He said, "we will win."** — উক্তি নিজেই একটা বাক্য, তাই প্রথম অক্ষর বড়: **"We will win."**' },
      ],
      realLife: 'আবেদনপত্রে: **"Subject: Application for casual leave"** — কোলন। খবরের উদ্ধৃতিতে: **The minister said, "The bridge will open next month."** রিপোর্টে: **"Attendance was low; however, the meeting continued."**',
      revision: [
        'direct speech: said, "Capital … ." — শেষ চিহ্ন ভেতরে।',
        'উক্তি আগে হলে শেষে কমা ভেতরে: "…," he said।',
        'কোলন — তালিকা বা ব্যাখ্যার আগে; ক্রিয়ার ঠিক পরে নয়।',
        'সেমিকোলন — দুটো ঘনিষ্ঠ পূর্ণ বাক্য, and / but ছাড়া।',
      ],
      items: [
        q('mcq', 1, 'punct.quotes_colon_semicolon', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['He said "I am hungry".', 'He said, "I am hungry."', 'He said, "i am hungry."'], answer: 1, whyWrong: ['said-এর পরে কমা, full stop ভেতরে।', null, 'উক্তির I বড় হাতে।'] }, 'কারও মুখের কথা লিখতে said-এর পরে কমা, উক্তি বড় হাতে শুরু, আর **full stop** উদ্ধৃতিচিহ্নের ভেতরে। যেমন: She said, "I am ready."'),
        q('mcq', 1, 'punct.quotes_colon_semicolon', { prompt: { bn: 'তালিকার আগে কোন চিহ্ন বসে?' }, options: ['colon (:)', 'semicolon (;)', 'question mark (?)'], answer: 0, whyWrong: [null, 'সেমিকোলন দুটো বাক্য জোড়ে।', 'প্রশ্নচিহ্ন প্রশ্নে।'] }, 'আগের কথার পরে তালিকা শুরু হচ্ছে, তা জানাতে **colon** (:) বসে। যেমন: Bring these things: a map and a torch.'),
        q('mcq', 2, 'punct.quotes_colon_semicolon', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['She asked, "Where is my bag"?', 'She asked, "Where is my bag?"', 'She asked "where is my bag?"'], answer: 1, whyWrong: ['প্রশ্নচিহ্ন উদ্ধৃতির ভেতরে।', null, 'কমা আর বড় হাত লাগবে।'] }, 'প্রশ্নটা উক্তির নিজের, তাই **?** উদ্ধৃতিচিহ্নের ভেতরে, asked-এর পরে কমা আর Where বড় হাতে। যেমন: He asked, "Who are you?"'),
        q('mcq', 2, 'punct.quotes_colon_semicolon', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['"I will come tomorrow." he said.', '"I will come tomorrow," he said.', '"I will come tomorrow" he said.'], answer: 1, whyWrong: ['উক্তি আগে হলে শেষে কমা, full stop নয়।', null, 'উক্তির শেষে কমা লাগবে।'] }, 'উক্তি আগে আর he said পরে হলে, উক্তির শেষে full stop নয়, ভেতরে **comma** বসে। যেমন: "I am tired," she said.'),
        q('mcq', 3, 'punct.quotes_colon_semicolon', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['It was late; we went home.', 'It was late, we went home.', 'It was late: and we went home.'], answer: 0, whyWrong: [null, 'শুধু কমা — comma splice।', 'কোলন আর and একসঙ্গে নয়।'] }, 'দুটো ঘনিষ্ঠ পুরো বাক্যকে জোড়ার শব্দ ছাড়া যুক্ত করতে **semicolon** (;) বসে, শুধু কমা নয়। যেমন: The sun set; the lamps came on.'),
        q('mcq', 3, 'punct.quotes_colon_semicolon', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['You will need: a pen and a pencil.', 'You will need two things: a pen and a pencil.', 'You will need two things; a pen and a pencil.'], answer: 1, whyWrong: ['ক্রিয়ার ঠিক পরে কোলন নয়।', null, 'তালিকার আগে কোলন, সেমিকোলন নয়।'] }, 'আগে You will need two things পুরো কথা, তারপর সেই দুটোর তালিকা, তাই **colon** (:)। যেমন: I have one wish: a good job.'),
        q('fill', 1, 'punct.quotes_colon_semicolon', { prompt: { en: 'The mark ";" is called a ___.', bn: '";" চিহ্নটার নাম কী? ইংরেজিতে লেখো।' }, accept: ['semicolon', 'semi-colon'] }, 'বিন্দুর নিচে কমা, এই ";" চিহ্নের নাম **semicolon**; দুটো ঘনিষ্ঠ বাক্য জুড়তে কাজে লাগে। যেমন: I like tea; he likes coffee.'),
        q('fill', 2, 'punct.quotes_colon_semicolon', { prompt: { en: 'The marks " " around spoken words are called quotation ___.', bn: 'উদ্ধৃতিচিহ্নের ইংরেজি নাম সম্পূর্ণ করো।' }, accept: ['marks'] }, 'মুখের কথা যে চিহ্নের ভেতরে রাখা হয়, তাকে quotation **marks** বলে। যেমন: He said, "Wait here."'),
        q('error', 2, 'punct.quotes_colon_semicolon', { prompt: TAP, segments: ['The teacher said,', '"open your', 'books."'], wrong: 1, fix: '"Open your' }, 'উদ্ধৃতির ভেতরে নতুন বাক্য শুরু হচ্ছে, তাই প্রথম অক্ষর বড় হাতে: **"Open**। যেমন: She said, "Close the window."'),
        q('error', 3, 'punct.quotes_colon_semicolon', { prompt: TAP, segments: ['Mother', 'asked,', '"Have you eaten"?'], wrong: 2, fix: '"Have you eaten?"' }, 'প্রশ্নটা মা-র মুখের কথা, তাই প্রশ্নচিহ্ন উদ্ধৃতির ভেতরে বসে: **"Have you eaten?"** যেমন: He asked, "Where is my pen?"'),
        q('correct', 2, 'punct.quotes_colon_semicolon', { ...STRICT, prompt: { en: 'He said "I am ready".', bn: 'যতিচিহ্ন ঠিক করে পুরো বাক্যটি লেখো।' }, accept: ['He said, "I am ready."'] }, 'said-এর পরে **comma** বাদ গেছে, আর উক্তির full stop উদ্ধৃতিচিহ্নের ভেতরে যাবে। যেমন: Rina said, "I am busy."'),
        q('translate', 2, 'punct.quotes_colon_semicolon', { ...STRICT, prompt: { bn: 'মা বললেন, "তাড়াতাড়ি এসো।"' }, accept: ['Mother said, "Come early."', 'My mother said, "Come early."', 'Mother said, "Come soon."', 'Mother said, "Come quickly."'] }, 'মায়ের মুখের কথা, তাই said-এর পরে **comma**, উক্তি উদ্ধৃতিচিহ্নে, বড় হাতে শুরু, full stop ভেতরে। যেমন: Father said, "Sit here."'),
        q('translate', 3, 'punct.quotes_colon_semicolon', { ...STRICT, prompt: { bn: 'দেরি হয়ে গিয়েছিল; আমরা বাড়ি ফিরলাম।' }, accept: ['It was late; we went home.', 'It was late; we returned home.', 'It was late; we came back home.', 'It was late; we went back home.'] }, 'দুটোই পুরো বাক্য আর ঘনিষ্ঠভাবে জড়িত, তাই মাঝে **semicolon** (;), শুধু কমা দিলে ভুল। যেমন: He knocked; nobody answered.'),
      ],
    }),
  ],
};
