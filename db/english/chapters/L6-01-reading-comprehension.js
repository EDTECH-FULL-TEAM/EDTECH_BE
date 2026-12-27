'use strict';

/**
 * L6-01 Reading Comprehension. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: how to read an unseen passage in an exam — skimming for the gist and scanning for a fact; finding
 * the main idea and a suitable title; locating details and drawing inferences (what is implied, not said);
 * working out word meaning from context; and writing short answers in your own words with full sentences.
 * Each question carries its own short passage in the prompt (the passages are original).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-01-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

const P_LIB = 'Passage: "The village library opened in 1998 with only two hundred books. Today it has more than five thousand books and a reading room for forty people. It stays open from 10 a.m. to 6 p.m. every day except Monday."';
const P_BEES = 'Passage: "Bees do much more than make honey. While collecting nectar, they carry pollen from one flower to another. Without this help, many fruits and vegetables would not grow. Sadly, the use of strong pesticides is killing bees in large numbers."';
const P_RAIN = 'Passage: "When Mitra reached the station, the platform was empty and the board showed no trains. She looked at her wet umbrella, sighed, and sat down on the bench to wait."';

module.exports = {
  id: 'L6-01',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'অদেখা অনুচ্ছেদ পড়ার কৌশল: skimming আর scanning; মূল ভাব আর শিরোনাম; তথ্য খোঁজা আর অনুমান (যা সরাসরি লেখা নেই); প্রসঙ্গ থেকে শব্দের অর্থ; আর নিজের ভাষায় পূর্ণ বাক্যে উত্তর লেখা।',
    en: 'Reading an unseen passage: skimming and scanning, main idea, details and inference, word meaning from context, and answering in your own words.',
  },
  prerequisites: ['L5-09', 'L5-11'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Skimming and scanning', bn: 'skimming আর scanning — দ্রুত পড়ার দুই কৌশল' },
      minutes: 10,
      concepts: ['rc.skim_scan'],
      learn: 'পরীক্ষায় অনুচ্ছেদ পড়ার দুটো দ্রুত কৌশল। **Skimming** — চোখ বুলিয়ে **মোটামুটি বিষয়টা** ধরা: প্রথম বাক্য, শেষ বাক্য আর প্রতিটা অনুচ্ছেদের প্রথম লাইন পড়ো। **Scanning** — **নির্দিষ্ট একটা তথ্য** (সংখ্যা, নাম, তারিখ, সাল) খুঁজে বের করা: প্রশ্নের মূল শব্দ মাথায় রেখে লেখায় সেটাই খোঁজো, সব শব্দ পড়ো না। ঠিক ক্রম: **আগে প্রশ্নগুলো পড়ো**, তারপর একবার skim করো, তারপর প্রতিটা প্রশ্নের জন্য scan করো।',
      why: 'WBCS, Clerkship, Police, SSC, ব্যাংক — প্রায় সব পরীক্ষায় reading comprehension থাকে, আর সময় কম। পুরো অনুচ্ছেদ দুবার-তিনবার ধীরে পড়লে সময় শেষ হয়ে যায়। skimming দিয়ে বিষয় আর scanning দিয়ে তথ্য বের করলে অর্ধেক সময়ে উত্তর হয়, আর বাকি সময় অনুমানের কঠিন প্রশ্নে দেওয়া যায়।',
      concept: `**দুই কৌশলের তুলনা**

| | Skimming | Scanning |
|---|---|---|
| উদ্দেশ্য | মূল বিষয় বোঝা | একটা নির্দিষ্ট তথ্য খোঁজা |
| কী পড়ো | প্রথম আর শেষ বাক্য, প্রতিটা অনুচ্ছেদের প্রথম লাইন | শুধু প্রশ্নের মূল শব্দ, সংখ্যা, নাম |
| গতি | দ্রুত | আরও দ্রুত — খুঁজে পেলেই থামো |
| কোন প্রশ্নে | main idea, title, purpose | When? How many? Who? Where? |

**পরীক্ষায় ধাপ**
1. প্রশ্নগুলো আগে পড়ো, মূল শব্দে দাগ দাও (year, how many, why)।
2. অনুচ্ছেদ একবার skim করো — বিষয় কী?
3. প্রতিটা তথ্যের প্রশ্নের জন্য scan করো — মূল শব্দ বা তার প্রতিশব্দ খোঁজো।
4. উত্তর অনুচ্ছেদের বাক্যের সঙ্গে মিলিয়ে নাও।

**scanning-এর সংকেত**
| প্রশ্নে | খোঁজো |
|---|---|
| When / In which year | সংখ্যা, সাল, মাস |
| How many / How much | সংখ্যা, শব্দে লেখা সংখ্যা (two hundred) |
| Who | বড় হাতের অক্ষরে নাম |
| Where | স্থানের নাম, in / at |`,
      explain: `**প্রতিশব্দে লুকোনো তথ্য:**
প্রশ্নে "When did it **start**?", অনুচ্ছেদে "It **opened** in 1998।" — শব্দ এক নয়, অর্থ এক। তাই scanning-এ মূল শব্দের সঙ্গে তার প্রতিশব্দও মাথায় রাখো (start = open, begin, set up)।

**সংখ্যার ফাঁদ:**
অনুচ্ছেদে একাধিক সংখ্যা থাকলে প্রশ্নের সময়টা মিলিয়ে নাও — "**then**" (তখন) না "**today**" (এখন)? লাইব্রেরি শুরু হয়েছিল **two hundred** বই নিয়ে, **এখন** আছে **five thousand**।

**except / only / not-এর মতো শব্দে থামো:**
"open every day **except Monday**" — অর্থাৎ সোমবার বন্ধ। এই ছোট শব্দগুলো প্রায়ই প্রশ্নের উত্তর বদলে দেয়।

**skimming-এ প্রথম বাক্য কেন:**
ইংরেজি অনুচ্ছেদের প্রথম বাক্যটা প্রায়ই **topic sentence** — পুরো অনুচ্ছেদ কী নিয়ে তা বলে দেয়।

অনুশীলনের জন্য রোজ খবরের কাগজের একটা ছোট খবর নাও — প্রথমে ত্রিশ সেকেন্ডে skim করে এক লাইনে বিষয় লেখো, তারপর তিনটে তথ্য (কে, কবে, কোথায়) scan করে বের করো। এক মাসে পড়ার গতি অনেক বাড়ে।

**মনে রাখার উপায়:** "আগে প্রশ্ন, তারপর skim, তারপর scan — খুঁজে পেলেই থামো।"

**পরীক্ষার ফাঁদ:** প্রশ্ন "How many books does the library have **now**?" — প্রথম চোখে পড়া সংখ্যা (two hundred) লিখে দেওয়া। উত্তর: **more than five thousand।**`,
      rules: [
        { formula: 'Skim = first and last sentences → gist · Scan = key word / number → one fact', note: 'দুই কৌশল, দুই কাজ।' },
        { formula: 'Read questions first → skim once → scan for each fact', note: 'পরীক্ষার ক্রম।' },
      ],
      examples: [
        ex('প্রশ্ন: লাইব্রেরি কবে খোলে? খোঁজো — সাল।', 'Q: When did the library open? Scan for a year: 1998.', 'when — সাল।'),
        ex('প্রশ্ন: এখন কটা বই? খোঁজো — today।', 'Q: How many books are there now? Look near "Today": more than five thousand.', 'সময় মিলিয়ে নাও।'),
        ex('প্রশ্ন: কোন দিন বন্ধ? খোঁজো — except।', 'Q: On which day is it closed? "except Monday" → Monday.', 'except — ছোট শব্দ, বড় অর্থ।'),
        ex('প্রশ্ন: কতজন বসতে পারে? খোঁজো — for।', 'Q: How many people can the reading room hold? "for forty people" → forty.', 'সংখ্যা শব্দে লেখা।'),
        ex('skim: প্রথম বাক্য বিষয় বলে দেয়।', 'Skim: the first sentence usually tells you the topic.', 'topic sentence — মনে রাখো।'),
        ex('start-এর প্রতিশব্দ open।', 'The question says "start"; the passage says "opened".', 'প্রতিশব্দে খোঁজো।'),
      ],
      translate: [
        { bn: 'লাইব্রেরিটা ১৯৯৮ সালে খোলে।', en: 'The library opened in 1998.' },
        { bn: 'এটা সোমবার ছাড়া রোজ খোলা থাকে।', en: 'It stays open every day except Monday.', literal: 'It is open daily without Monday.', note: 'ছাড়া — except।' },
        { bn: 'পাঠকক্ষে চল্লিশ জন বসতে পারে।', en: 'The reading room can hold forty people.' },
        { bn: 'আগে প্রশ্নগুলো পড়ো।', en: 'Read the questions first.' },
      ],
      rightWrong: [
        { wrong: 'Read the whole passage slowly three times, then look at the questions.', right: 'Read the questions first, skim the passage once, then scan for each answer.', why: 'আগে প্রশ্ন।' },
        { wrong: 'The library has two hundred books now.', right: 'The library has more than five thousand books now.', why: 'today-র সংখ্যা।' },
        { wrong: 'The library is open on Monday.', right: 'The library is closed on Monday.', why: 'except Monday — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'প্রথম চোখে পড়া সংখ্যা', body: 'প্রশ্নের সময় (then / now, before / after) মিলিয়ে তবে সংখ্যা লেখো।' },
        { title: 'হুবহু শব্দ খোঁজা', body: 'প্রশ্নের শব্দ অনুচ্ছেদে না পেলে **প্রতিশব্দ** খোঁজো — start / opened, buy / purchase।' },
      ],
      realLife: 'নোটিস বা বিজ্ঞপ্তি পড়তেও এই কৌশল: **"Last date of application: 15 January. Fee: ₹100 (no fee for SC/ST candidates)."** — scan করে শুধু তারিখ আর তোমার ফি খুঁজে নাও।',
      revision: [
        'skimming — মূল বিষয়; প্রথম আর শেষ বাক্য পড়ো।',
        'scanning — একটা তথ্য; মূল শব্দ, সংখ্যা, নাম খোঁজো।',
        'ক্রম: প্রশ্ন → skim → scan।',
        'except, only, not, now, then — ছোট শব্দে থামো।',
      ],
      items: [
        q('mcq', 1, 'rc.skim_scan', { prompt: { en: `${P_LIB} In which year did the library open?`, bn: 'অনুচ্ছেদ থেকে সাল খোঁজো।' }, options: ['1989', '1998', '2008'], answer: 1, whyWrong: ['অঙ্ক উল্টো।', null, 'অনুচ্ছেদে নেই।'] }, 'scan করে সাল — ১৯৯৮।'),
        q('mcq', 1, 'rc.skim_scan', { prompt: { en: `${P_LIB} On which day is the library closed?`, bn: 'except শব্দটা দেখো।' }, options: ['Sunday', 'Monday', 'No day'], answer: 1, whyWrong: ['অনুচ্ছেদে নেই।', null, 'except Monday — মনে রাখো।'] }, 'except Monday — সোমবার বন্ধ।'),
        q('mcq', 2, 'rc.skim_scan', { prompt: { en: `${P_LIB} How many books does the library have now?`, bn: 'এখনকার সংখ্যা।' }, options: ['Two hundred', 'Forty', 'More than five thousand'], answer: 2, whyWrong: ['শুরুর সংখ্যা।', 'পাঠকক্ষের আসন।', null] }, 'today-র সংখ্যা।'),
        q('mcq', 2, 'rc.skim_scan', { prompt: { bn: 'কোন প্রশ্নের জন্য scanning সবচেয়ে কাজের?' }, options: ['What is the passage mainly about?', 'In which year was the bridge built?', 'Suggest a title for the passage.'], answer: 1, whyWrong: ['skimming — মনে রাখো।', null, 'skimming — মনে রাখো।'] }, 'নির্দিষ্ট তথ্য — scanning।'),
        q('mcq', 3, 'rc.skim_scan', { prompt: { bn: 'পরীক্ষায় সবচেয়ে ভালো ক্রম কোনটা?' }, options: ['Read the passage three times, then the questions.', 'Read the questions, skim the passage, then scan for answers.', 'Answer from memory without reading.'], answer: 1, whyWrong: ['সময় নষ্ট।', null, 'অনুমান — ঝুঁকি।'] }, 'প্রশ্ন → skim → scan।'),
        q('mcq', 3, 'rc.skim_scan', { prompt: { en: 'Question: "When did the school start?" The passage says: "The school was set up in 1952." What should you look for while scanning?', bn: 'প্রতিশব্দ ভাবো।' }, options: ['Only the word "start"', 'A year, and words like "set up" or "founded"', 'The last sentence only'], answer: 1, whyWrong: ['হুবহু শব্দ নাও থাকতে পারে।', null, 'সব সময় নয়।'] }, 'প্রতিশব্দ আর সাল।'),
        q('fill', 1, 'rc.skim_scan', { prompt: { en: `${P_LIB} The reading room has space for ___ people.`, bn: 'সংখ্যাটা শব্দে লেখো।' }, accept: ['forty', '40'] }, 'for forty people — এই নিয়ম।'),
        q('fill', 2, 'rc.skim_scan', { prompt: { en: `${P_LIB} The library closes at ___ p.m.`, bn: 'সময়টা লেখো।' }, accept: ['6', 'six'] }, '10 a.m. to 6 p.m. — এই নিয়ম।'),
        q('fill', 2, 'rc.skim_scan', { prompt: { en: 'Reading quickly for the general idea is called ___.', bn: 'কৌশলের নাম লেখো।' }, accept: ['skimming'] }, 'skimming — এই নিয়ম।'),
        q('fill', 3, 'rc.skim_scan', { prompt: { en: 'Searching a text quickly for one fact, such as a date, is called ___.', bn: 'কৌশলের নাম লেখো।' }, accept: ['scanning'] }, 'scanning — এই নিয়ম।'),
        q('correct', 2, 'rc.skim_scan', { prompt: { en: 'The library has two hundred books today.', bn: 'লাইব্রেরির অনুচ্ছেদ অনুযায়ী বাক্যটি ঠিক করো।' }, accept: ['The library has more than five thousand books today.', 'Today the library has more than five thousand books.'] }, 'today-র সংখ্যা।'),
        q('translate', 2, 'rc.skim_scan', { prompt: { bn: 'এটা সোমবার ছাড়া রোজ খোলা থাকে।' }, accept: ['It stays open every day except Monday.', 'It is open every day except Monday.', 'It remains open every day except Monday.', 'It is open every day except on Mondays.', 'It is open every day except Mondays.'] }, 'except — এই নিয়ম।'),
        q('translate', 3, 'rc.skim_scan', { prompt: { bn: 'আগে প্রশ্নগুলো পড়ো, তারপর অনুচ্ছেদ।' }, accept: ['Read the questions first, then the passage.', 'First read the questions, then the passage.', 'Read the questions first and then the passage.', 'First read the questions and then the passage.'] }, 'ক্রম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Main idea and title', bn: 'মূল ভাব আর শিরোনাম' },
      minutes: 10,
      concepts: ['rc.main_idea'],
      learn: '**মূল ভাব (main idea)** = পুরো অনুচ্ছেদ যে একটা কথা বলতে চায়। খোঁজার উপায়: **প্রথম বাক্য** (topic sentence), **শেষ বাক্য**, আর বারবার ফিরে আসা শব্দ। ঠিক উত্তর **খুব বড়ও নয়** (পুরো পৃথিবীর কথা) আর **খুব ছোটও নয়** (শুধু একটা বিবরণ)। **শিরোনাম (title)** মূল ভাবের ছোট রূপ — ২ থেকে ৬ শব্দ, প্রধান শব্দগুলো বড় হাতের অক্ষরে শুরু, শেষে দাঁড়ি নেই।',
      why: '"What is the main idea / central theme of the passage?" আর "Give a suitable title" — প্রায় প্রতিটা comprehension-এ থাকে, আর précis-এও (L6-04) শিরোনাম লাগে। এখানে বিকল্পগুলো খুব কাছাকাছি হয় — একটা অনুচ্ছেদের সত্যি কথা হলেও **মূল** কথা নয়। তাই "সত্যি" আর "মূল" আলাদা করতে শেখা দরকার।',
      concept: `**তিন ধরনের ভুল বিকল্প**

| ধরন | উদাহরণ (মৌমাছির অনুচ্ছেদ) | কেন ভুল |
|---|---|---|
| খুব ছোট (একটা বিবরণ) | Bees make honey. | সত্যি, কিন্তু একটা অংশ |
| খুব বড় (অতি সাধারণ) | Insects of the world | অনুচ্ছেদের চেয়ে বড় বিষয় |
| অনুচ্ছেদে নেই | How to keep bees at home | বলা হয়নি |
| **ঠিক** | **Bees are vital for crops but are in danger.** | পুরোটা ধরে |

**শিরোনামের নিয়ম**
| ✓ | ✗ |
|---|---|
| Bees: Small Workers, Big Help | A passage about bees and honey and pesticides and crops. |
| The Village Library | The village library opened in 1998. (বাক্য) |
| Save the Bees | save the bees. (ছোট হাতের অক্ষর, দাঁড়ি) |

**মূল ভাব খোঁজার তিন প্রশ্ন**
1. অনুচ্ছেদটা **কী / কাকে** নিয়ে? (বিষয়)
2. সে সম্পর্কে **কী বলছে**? (মত বা তথ্য)
3. দুটো মিলিয়ে এক বাক্য — সেটাই মূল ভাব।`,
      explain: `**বিষয় + বক্তব্য = মূল ভাব:**
- বিষয়: bees
- বক্তব্য: they help crops grow, but pesticides are killing them
- মূল ভাব: **Bees are important for crops, but they are in danger.**

**but / however-এর পরে প্রায়ই আসল কথা:**
অনেক অনুচ্ছেদ একটা চেনা কথা দিয়ে শুরু করে, তারপর **but / however / sadly** দিয়ে লেখকের আসল বক্তব্যে যায়। L5-11-এর সংযোজকগুলো তাই মূল ভাব চেনার সংকেত।

**শিরোনাম বাছাই:**
- সবচেয়ে **ছোট** অথচ **পুরোটা ধরে** — এমন বিকল্প।
- অনুচ্ছেদের একটা উদাহরণ নিয়ে শিরোনাম ✗।
- লেখকের সুর মেলাও — সতর্কবার্তার অনুচ্ছেদে "The Joy of Bees" ✗।

**main idea বনাম purpose:**
- main idea — কী বলা হয়েছে।
- purpose — কেন লেখা (to inform / to warn / to persuade / to describe)। মৌমাছির অনুচ্ছেদের শেষ বাক্য সতর্ক করছে — purpose: **to warn।**

প্রতিটা অনুচ্ছেদ পড়ার পর নিজেকে জিজ্ঞেস করো — "এক লাইনে এটা কী বলল?" উত্তরটা মার্জিনে লিখে রাখো। বিকল্প দেখার আগে নিজের লাইন তৈরি থাকলে কাছাকাছি ভুল বিকল্পে আর বিভ্রান্ত হতে হয় না।

**মনে রাখার উপায়:** "খুব ছোট নয়, খুব বড় নয় — পুরো অনুচ্ছেদ ঢাকে এমন একটা বাক্য।"

**পরীক্ষার ফাঁদ:** মৌমাছির অনুচ্ছেদে "Bees make honey." বাছা — কথাটা সত্যি, কিন্তু অনুচ্ছেদ নিজেই বলছে "much more than make honey"। এটা একটা বিবরণ, মূল ভাব নয়।`,
      rules: [
        { formula: 'Main idea = topic + what the writer says about it', note: 'খুব ছোট বা খুব বড় নয়।' },
        { formula: 'Title: 2–6 words · main words capitalised · no full stop · covers the whole passage', note: 'শিরোনামের নিয়ম।' },
      ],
      examples: [
        ex('বিষয়: মৌমাছি; বক্তব্য: ফসলের জন্য জরুরি, কিন্তু বিপদে।', 'Main idea: Bees are vital for crops, but they are in danger.', 'বিষয় + বক্তব্য।'),
        ex('ভালো শিরোনাম।', 'Save the Bees', 'ছোট, পুরোটা ধরে।'),
        ex('খুব ছোট বিকল্প।', 'Bees make honey.', 'একটা বিবরণ।'),
        ex('খুব বড় বিকল্প।', 'Insects of the World', 'বিষয়ের চেয়ে বড়।'),
        ex('লেখার উদ্দেশ্য — সতর্ক করা।', 'The purpose of the passage is to warn readers.', 'purpose — মনে রাখো।'),
        ex('লাইব্রেরির অনুচ্ছেদের শিরোনাম।', 'The Growing Village Library', 'বাক্য নয়।'),
      ],
      translate: [
        { bn: 'অনুচ্ছেদের মূল ভাব হলো মৌমাছিরা বিপদে আছে।', en: 'The main idea of the passage is that bees are in danger.' },
        { bn: 'অনুচ্ছেদের জন্য একটা উপযুক্ত শিরোনাম দাও।', en: 'Give a suitable title for the passage.', literal: 'Give a fitting heading to the passage.', note: 'suitable title — চেনা বাক্যাংশ।' },
        { bn: 'লেখক পাঠকদের সতর্ক করতে চান।', en: 'The writer wants to warn the readers.' },
        { bn: 'প্রথম বাক্যটা প্রায়ই বিষয় বলে দেয়।', en: 'The first sentence often tells us the topic.' },
      ],
      rightWrong: [
        { wrong: 'Title: The bees make honey and carry pollen.', right: 'Title: Bees: Small Insects, Big Help', why: 'শিরোনাম বাক্য নয়।' },
        { wrong: 'Main idea: Bees make honey.', right: 'Main idea: Bees help crops grow, but pesticides are killing them.', why: 'পুরোটা ধরো।' },
        { wrong: 'Title: insects of the world.', right: 'Title: Save the Bees', why: 'খুব বড়; বড় হাতের অক্ষর, দাঁড়ি নেই।' },
      ],
      mistakes: [
        { title: 'সত্যি কথাকে মূল ভাব ভাবা', body: 'অনুচ্ছেদে লেখা থাকলেই মূল ভাব নয় — সেটা **পুরো অনুচ্ছেদ** ঢাকে কিনা দেখো।' },
        { title: 'শিরোনামে পূর্ণ বাক্য', body: 'শিরোনাম ২–৬ শব্দের **বাক্যাংশ** — শেষে দাঁড়ি নয়।' },
      ],
      realLife: 'খবরের কাগজের শিরোনাম লক্ষ করো: **"Rain Brings Relief to Farmers"**, **"New Metro Line Opens"** — ছোট, প্রধান শব্দ বড় হাতের অক্ষরে, দাঁড়ি নেই। নিজের শিরোনাম এভাবেই লেখো।',
      revision: [
        'মূল ভাব = বিষয় + লেখকের বক্তব্য।',
        'ভুল বিকল্প: খুব ছোট, খুব বড়, অনুচ্ছেদে নেই।',
        'but / however / sadly-র পরে প্রায়ই আসল কথা।',
        'শিরোনাম: ২–৬ শব্দ, বড় হাতের অক্ষর, দাঁড়ি নেই।',
      ],
      items: [
        q('mcq', 1, 'rc.main_idea', { prompt: { en: `${P_BEES} What is the main idea of the passage?`, bn: 'পুরো অনুচ্ছেদ ঢাকে এমন বিকল্প।' }, options: ['Bees make honey.', 'Bees are important for crops, but they are in danger.', 'Pesticides are cheap.'], answer: 1, whyWrong: ['খুব ছোট — একটা বিবরণ।', null, 'অনুচ্ছেদে নেই।'] }, 'বিষয় + বক্তব্য।'),
        q('mcq', 1, 'rc.main_idea', { prompt: { en: `${P_BEES} Choose the best title.`, bn: 'শিরোনাম বাছো।' }, options: ['Insects of the World', 'Save the Bees', 'Honey Recipes'], answer: 1, whyWrong: ['খুব বড়।', null, 'অনুচ্ছেদে নেই।'] }, 'Save the Bees — এই নিয়ম।'),
        q('mcq', 2, 'rc.main_idea', { prompt: { en: `${P_BEES} What is the writer's purpose?`, bn: 'লেখার উদ্দেশ্য।' }, options: ['To entertain with a story', 'To inform and warn about bees', 'To sell honey'], answer: 1, whyWrong: ['গল্প নয়।', null, 'বিজ্ঞাপন নয়।'] }, 'inform + warn — এই নিয়ম।'),
        q('mcq', 2, 'rc.main_idea', { prompt: { en: `${P_LIB} Choose the best title.`, bn: 'শিরোনাম বাছো।' }, options: ['The Growing Village Library', 'Books Are Good', 'Monday Holidays'], answer: 0, whyWrong: [null, 'খুব সাধারণ।', 'একটা বিবরণ।'] }, 'পুরোটা ধরে।'),
        q('mcq', 3, 'rc.main_idea', { prompt: { bn: 'কোনটা শিরোনাম হিসেবে ঠিকভাবে লেখা?' }, options: ['the value of trees.', 'The Value of Trees', 'Trees are very valuable for us and the earth.'], answer: 1, whyWrong: ['ছোট হাতের অক্ষর আর দাঁড়ি।', null, 'পূর্ণ বাক্য।'] }, 'শিরোনামের নিয়ম।'),
        q('mcq', 3, 'rc.main_idea', { prompt: { en: 'Passage: "Many people think rivers clean themselves. However, factories now pour so much waste into the Ganga that its water is unsafe in many places." What is the main idea?', bn: 'however-এর পরের অংশ দেখো।' }, options: ['Rivers clean themselves.', 'Factory waste has made the Ganga unsafe in many places.', 'Many people live near rivers.'], answer: 1, whyWrong: ['এটা লোকের ধারণা — লেখক মানেন না।', null, 'অনুচ্ছেদে নেই।'] }, 'however-এর পরে আসল কথা।'),
        q('fill', 1, 'rc.main_idea', { prompt: { en: 'The first sentence of a paragraph, which tells the topic, is called the ___ sentence.', bn: 'নাম লেখো।' }, accept: ['topic'] }, 'topic sentence — এই নিয়ম।'),
        q('fill', 2, 'rc.main_idea', { prompt: { en: 'A title should not end with a full ___.', bn: 'বিরামচিহ্নের নাম।' }, accept: ['stop'] }, 'দাঁড়ি নেই।'),
        q('error', 2, 'rc.main_idea', { prompt: { bn: 'মৌমাছির অনুচ্ছেদের সারাংশে কোন অংশটা মূল ভাবের বাইরে?' }, segments: ['Bees carry pollen,', 'help many crops grow,', 'and live for exactly ten years.'], wrong: 2, fix: 'and are being killed by pesticides.' }, 'অনুচ্ছেদে নেই।'),
        q('fill', 2, 'rc.main_idea', { prompt: { en: 'In a title, the main words begin with ___ letters.', bn: 'কোন অক্ষরে শুরু?' }, accept: ['capital'] }, 'শিরোনামে প্রধান শব্দ বড় হাতের অক্ষরে।'),
        q('correct', 3, 'rc.main_idea', { prompt: { en: 'The main idea is that bees make honey.', bn: 'মৌমাছির অনুচ্ছেদ অনুযায়ী মূল ভাবটা ঠিক করো।' }, accept: ['The main idea is that bees are important for crops but are in danger.', 'The main idea is that bees help crops grow but are being killed by pesticides.', 'The main idea is that bees are important for crops, but they are in danger.'] }, 'পুরোটা ধরো।'),
        q('translate', 2, 'rc.main_idea', { prompt: { bn: 'অনুচ্ছেদের জন্য একটা উপযুক্ত শিরোনাম দাও।' }, accept: ['Give a suitable title for the passage.', 'Give a suitable title to the passage.', 'Suggest a suitable title for the passage.'] }, 'suitable title — এই নিয়ম।'),
        q('translate', 3, 'rc.main_idea', { prompt: { bn: 'লেখক পাঠকদের সতর্ক করতে চান।' }, accept: ['The writer wants to warn the readers.', 'The author wants to warn the readers.', 'The writer wants to warn readers.', 'The author wants to warn readers.'] }, 'purpose — warn — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Details and inference', bn: 'তথ্য খোঁজা আর অনুমান' },
      minutes: 12,
      concepts: ['rc.inference'],
      learn: 'দুই ধরনের প্রশ্ন। **Detail (তথ্য)** — উত্তর অনুচ্ছেদে **সরাসরি লেখা** আছে (Who, When, How many)। **Inference (অনুমান)** — উত্তর **লেখা নেই**, কিন্তু লেখা কথা থেকে যুক্তি দিয়ে বোঝা যায়। যেমন: "She looked at her **wet umbrella**" — বলা নেই বৃষ্টি হচ্ছিল, কিন্তু অনুমান করা যায়। নিয়ম: অনুমান **অনুচ্ছেদের প্রমাণের ওপর** দাঁড়াবে — নিজের কল্পনা বা সাধারণ জ্ঞান নয়। প্রশ্নে **imply, suggest, infer, probably, most likely** দেখলে বুঝবে অনুমানের প্রশ্ন।',
      why: 'কঠিন comprehension প্রশ্নের বেশিরভাগই অনুমানের — "What can be inferred…?", "The writer suggests that…"। ভুল বিকল্পগুলো সাধারণত সত্যি শোনায় বা জীবনে সত্যি হতে পারে, কিন্তু অনুচ্ছেদে তার প্রমাণ নেই। এই পার্থক্য না বুঝলে পড়া ঠিক হলেও উত্তর ভুল হয়।',
      concept: `**Detail বনাম Inference**

| | Detail | Inference |
|---|---|---|
| উত্তর কোথায় | সরাসরি লেখা | লেখা নেই — সূত্র থেকে বোঝা |
| প্রশ্নের শব্দ | Who, When, Where, How many, According to the passage | infer, imply, suggest, probably, most likely, can be concluded |
| কৌশল | scan করে খোঁজো | সূত্র খোঁজো, তারপর যুক্তি |

**সূত্র থেকে অনুমান — উদাহরণ (Mitra-র অনুচ্ছেদ)**
| সূত্র (লেখা আছে) | অনুমান (লেখা নেই) |
|---|---|
| wet umbrella | বৃষ্টি হচ্ছিল |
| platform empty, board showed no trains | ট্রেন সম্ভবত দেরিতে বা বাতিল |
| sighed, sat down to wait | সে হতাশ, কিন্তু অপেক্ষা করবে |

**অনুমানের ভুল বিকল্প চেনা**
| ধরন | উদাহরণ |
|---|---|
| বেশি দূর যাওয়া | Mitra hates trains. |
| সাধারণ জ্ঞান, অনুচ্ছেদে প্রমাণ নেই | Indian trains are always late. |
| অনুচ্ছেদের উল্টো | Mitra left the station at once. |`,
      explain: `**নিজেকে জিজ্ঞেস করো: "কোন লাইন থেকে বুঝলাম?"**
প্রতিটা অনুমানের পেছনে অনুচ্ছেদের **একটা বাক্য** দেখাতে পারা চাই। না পারলে সেটা কল্পনা।

**নিরাপদ শব্দ — probably, may, seems:**
ঠিক অনুমানের বিকল্প প্রায়ই নরম ভাষায় থাকে: "The train **was probably** late." চরম শব্দ — **always, never, all, only, completely** — থাকলে সন্দেহ করো।

**Detail প্রশ্নে "According to the passage":**
তোমার নিজের মত বা বাইরের জ্ঞান নয় — **অনুচ্ছেদ যা বলে।** অনুচ্ছেদে "pesticides are killing bees" — প্রশ্ন "According to the passage, what is killing bees?" — উত্তর: **strong pesticides** (মোবাইল টাওয়ার নয়, যদিও কোথাও পড়ে থাকতে পারো)।

**NOT / EXCEPT প্রশ্ন:**
"Which of the following is **NOT** mentioned?" — প্রতিটা বিকল্প অনুচ্ছেদে মিলিয়ে কেটে দাও; যেটা মেলে না, সেটাই উত্তর।

**লেখকের মনোভাব (tone):**
শব্দ বাছাই থেকে বোঝা যায় — "**Sadly**, … killing bees" → লেখক **চিন্তিত / দুঃখিত।**

অনুমানের অভ্যাস গল্পের বই দিয়ে সহজে হয় — প্রতিটা অধ্যায়ের পর ভাবো, চরিত্রটা কী অনুভব করছে আর কোন শব্দ থেকে তা বুঝলে।

**মনে রাখার উপায়:** "অনুমান = সূত্র + যুক্তি; সূত্র দেখাতে না পারলে, সেটা কল্পনা।"

**পরীক্ষার ফাঁদ:** "Mitra missed her train because she woke up late." — যুক্তিসংগত গল্প, কিন্তু অনুচ্ছেদে এর কোনো সূত্র নেই। ঠিক অনুমান: **It had been raining, and there were no trains at that time.**`,
      rules: [
        { formula: 'Detail = stated (scan) · Inference = not stated, but proved by a clue', note: 'দুই ধরনের প্রশ্ন।' },
        { formula: 'Every inference needs a line from the passage; avoid always / never / all', note: 'চরম শব্দে সন্দেহ।' },
      ],
      examples: [
        ex('সূত্র: ভেজা ছাতা → বৃষ্টি হচ্ছিল।', 'Clue: wet umbrella → It had been raining.', 'অনুমান।'),
        ex('সূত্র: প্ল্যাটফর্ম ফাঁকা → ট্রেন নেই।', 'Clue: empty platform, no trains on the board → No train was due soon.', 'অনুমান।'),
        ex('সূত্র: দীর্ঘশ্বাস → হতাশ।', 'Clue: she sighed → She was disappointed.', 'মনোভাব।'),
        ex('অনুচ্ছেদ অনুযায়ী মৌমাছি মারছে কড়া কীটনাশক।', 'According to the passage, strong pesticides are killing bees.', 'detail — মনে রাখো।'),
        ex('Sadly শব্দ → লেখক চিন্তিত।', '"Sadly" shows that the writer is worried.', 'tone — মনে রাখো।'),
        ex('চরম শব্দে সন্দেহ।', '"Trains are always late" — no proof in the passage.', 'always — মনে রাখো।'),
      ],
      translate: [
        { bn: 'অনুচ্ছেদ থেকে কী অনুমান করা যায়?', en: 'What can be inferred from the passage?' },
        { bn: 'সম্ভবত তার আগে বৃষ্টি হচ্ছিল।', en: 'It had probably been raining.', literal: 'Probably rain was happening.', note: 'probably — নিরাপদ শব্দ।' },
        { bn: 'লেখক মৌমাছিদের নিয়ে চিন্তিত।', en: 'The writer is worried about bees.' },
        { bn: 'মিত্রা হতাশ হয়েছিল।', en: 'Mitra was disappointed.' },
      ],
      rightWrong: [
        { wrong: 'Mitra hates trains.', right: 'Mitra was disappointed but decided to wait.', why: 'প্রমাণের বাইরে।' },
        { wrong: 'Indian trains are always late.', right: 'There was no train at the station at that time.', why: 'always — প্রমাণ নেই।' },
        { wrong: 'Mitra left the station at once.', right: 'Mitra sat down on the bench to wait.', why: 'অনুচ্ছেদের উল্টো।' },
      ],
      mistakes: [
        { title: 'সাধারণ জ্ঞান দিয়ে উত্তর', body: '"According to the passage" মানে **অনুচ্ছেদ যা বলে** — বাইরের তথ্য নয়।' },
        { title: 'চরম শব্দের বিকল্প', body: '**always, never, all, only** — অনুচ্ছেদে সেই জোর না থাকলে এমন বিকল্প প্রায়ই ভুল।' },
      ],
      realLife: 'রোজকার জীবনেও অনুমান: অফিসে ঢুকে দেখলে সবাই চুপচাপ, বস গম্ভীর মুখে — কেউ কিছু না বললেও বোঝো কিছু একটা গোলমাল হয়েছে। comprehension-এও ঠিক এভাবে **সূত্র থেকে সিদ্ধান্ত।**',
      revision: [
        'detail — লেখা আছে; inference — লেখা নেই, সূত্রে প্রমাণ।',
        'infer, imply, suggest, probably — অনুমানের প্রশ্ন।',
        'প্রতিটা অনুমানের পেছনে অনুচ্ছেদের একটা লাইন।',
        'always / never / all — সন্দেহ করো; NOT প্রশ্নে মিলিয়ে কেটে দাও।',
      ],
      items: [
        q('mcq', 1, 'rc.inference', { prompt: { en: `${P_RAIN} What was the weather probably like?`, bn: 'সূত্র খোঁজো।' }, options: ['Hot and dry', 'Rainy', 'Snowy'], answer: 1, whyWrong: ['ভেজা ছাতা মেলে না।', null, 'প্রমাণ নেই।'] }, 'wet umbrella → বৃষ্টি।'),
        q('mcq', 1, 'rc.inference', { prompt: { en: `${P_BEES} According to the passage, what is killing bees?`, bn: 'অনুচ্ছেদে যা লেখা।' }, options: ['Mobile towers', 'Strong pesticides', 'Cold weather'], answer: 1, whyWrong: ['অনুচ্ছেদে নেই।', null, 'অনুচ্ছেদে নেই।'] }, 'detail — pesticides — এই নিয়ম।'),
        q('mcq', 2, 'rc.inference', { prompt: { en: `${P_RAIN} How did Mitra probably feel?`, bn: 'sighed শব্দটা দেখো।' }, options: ['Excited', 'Disappointed', 'Angry with the station master'], answer: 1, whyWrong: ['প্রমাণ নেই।', null, 'বেশি দূর যাওয়া।'] }, 'sighed → হতাশ।'),
        q('mcq', 2, 'rc.inference', { prompt: { en: `${P_BEES} Which of the following is NOT mentioned in the passage?`, bn: 'প্রতিটা মিলিয়ে দেখো।' }, options: ['Bees carry pollen.', 'Bees help fruits grow.', 'Bees live in the forest.'], answer: 2, whyWrong: ['বলা আছে।', 'বলা আছে।', null] }, 'NOT প্রশ্ন।'),
        q('mcq', 3, 'rc.inference', { prompt: { en: `${P_RAIN} What can be inferred?`, bn: 'অনুচ্ছেদে প্রমাণ আছে এমন বিকল্প।' }, options: ['Mitra hates travelling by train.', 'No train was due at the station for some time.', 'Trains in India are always late.'], answer: 1, whyWrong: ['বেশি দূর যাওয়া।', null, 'always — প্রমাণ নেই।'] }, 'সূত্র: platform empty, no trains।'),
        q('mcq', 3, 'rc.inference', { prompt: { en: `${P_BEES} The writer's attitude towards the use of strong pesticides is ___.`, bn: 'Sadly শব্দটা দেখো।' }, options: ['approving', 'worried', 'amused'], answer: 1, whyWrong: ['উল্টো।', null, 'প্রমাণ নেই।'] }, 'tone — worried — এই নিয়ম।'),
        q('fill', 1, 'rc.inference', { prompt: { en: `${P_RAIN} Mitra sat down on the ___ to wait.`, bn: 'অনুচ্ছেদ থেকে শব্দ।' }, accept: ['bench'] }, 'detail — এই নিয়ম।'),
        q('fill', 2, 'rc.inference', { prompt: { en: `${P_BEES} While collecting nectar, bees carry ___ from flower to flower.`, bn: 'অনুচ্ছেদ থেকে শব্দ।' }, accept: ['pollen'] }, 'detail — এই নিয়ম।'),
        q('error', 2, 'rc.inference', { prompt: { bn: 'Mitra-র অনুচ্ছেদ থেকে কোন অনুমানটা প্রমাণহীন?' }, segments: ['It had been raining,', 'the platform was empty,', 'and Mitra was late for her wedding.'], wrong: 2, fix: 'and Mitra decided to wait.' }, 'প্রমাণ নেই।'),
        q('error', 3, 'rc.inference', { prompt: { bn: 'মৌমাছির অনুচ্ছেদ থেকে কোন অংশটা বেশি দূর যায়?' }, segments: ['Bees help crops,', 'pesticides harm bees,', 'so all farmers are cruel.'], wrong: 2, fix: 'so pesticide use should be controlled.' }, 'all — চরম।'),
        q('correct', 3, 'rc.inference', { prompt: { en: 'Trains in India are never on time.', bn: 'Mitra-র অনুচ্ছেদ অনুযায়ী প্রমাণসহ অনুমান লেখো।' }, accept: ['There were no trains at the station at that time.', 'No train was due at the station at that time.', 'There was no train at the station at that time.'] }, 'অনুচ্ছেদের প্রমাণে থাকো।'),
        q('translate', 2, 'rc.inference', { prompt: { bn: 'মিত্রা হতাশ হয়েছিল।' }, accept: ['Mitra was disappointed.', 'Mitra felt disappointed.'] }, 'disappointed — এই নিয়ম।'),
        q('translate', 3, 'rc.inference', { prompt: { bn: 'অনুচ্ছেদ থেকে কী অনুমান করা যায়?' }, accept: ['What can be inferred from the passage?', 'What can we infer from the passage?', 'What can be concluded from the passage?'] }, 'inferred — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Vocabulary in context', bn: 'প্রসঙ্গ থেকে শব্দের অর্থ' },
      minutes: 10,
      concepts: ['rc.vocab_context'],
      learn: 'অচেনা শব্দ দেখে থেমো না — **আশপাশের বাক্য** থেকে অর্থ আন্দাজ করো। চার রকম সূত্র: **সংজ্ঞা** (that is, which means, or), **উদাহরণ** (such as, like), **বিপরীত** (but, unlike, however), আর **সাধারণ যুক্তি**। পরীক্ষায় প্রশ্ন আসে: "The word **X** in the passage means…" — অভিধানের অর্থ নয়, **এই অনুচ্ছেদে** যে অর্থ, সেটা চাই। শেষে বিকল্পটা শব্দের জায়গায় বসিয়ে বাক্যটা পড়ে মিলিয়ে নাও।',
      why: 'comprehension-এ প্রায় প্রতিবার একটা-দুটো "word meaning" প্রশ্ন থাকে, আর অনুচ্ছেদে কঠিন শব্দ থাকবেই। একটা শব্দের একাধিক অর্থ হয় (bank, run, light) — তাই মুখস্থ অর্থ নয়, প্রসঙ্গের অর্থ জানতে হয়। এই কৌশল synonym-antonym (L5-02, L5-03) প্রশ্নেও কাজে লাগে।',
      concept: `**চার রকম সূত্র**

| সূত্র | সংকেত | উদাহরণ |
|---|---|---|
| সংজ্ঞা | that is, which means, or, dash | He was **frugal**, that is, careful not to waste money. |
| উদাহরণ | such as, like, for example | **Perishable** goods such as milk and fish must be kept cold. |
| বিপরীত | but, unlike, however, while | Ravi is **timid**, but his sister is very bold. |
| যুক্তি | পুরো বাক্যের অর্থ | After the long walk, the **parched** travellers drank glass after glass of water. |

**একই শব্দ, ভিন্ন অর্থ**
| বাক্য | অর্থ |
|---|---|
| The **light** bag was easy to carry. | হালকা |
| Switch on the **light**. | আলো |
| She will **run** the shop. | চালানো |
| The river **runs** through the city. | বয়ে যাওয়া |

**ধাপ**
1. শব্দের আগে-পরের বাক্য পড়ো।
2. সংকেত শব্দ খোঁজো (but, such as, that is)।
3. নিজের ভাষায় একটা অর্থ ভাবো।
4. বিকল্প বসিয়ে বাক্য পড়ে দেখো — অর্থ ঠিক থাকে?`,
      explain: `**প্রতিস্থাপন পরীক্ষা (substitution test):**
"The **parched** travellers drank glass after glass of water."
- very thirsty → "The very thirsty travellers drank glass after glass of water." ✓
- very rich → অর্থ মেলে না ✗

**বিপরীত সূত্র — but:**
"Ravi is **timid**, but his sister is very **bold**." → timid = bold-এর উল্টো = ভীতু।

**শব্দের অংশ থেকে সাহায্য (L5-04):**
- un-, in-, dis- → না-বোধক: **unusual** = অস্বাভাবিক
- -less → ছাড়া: **careless**
- মূল: **audi** (শোনা) → audible

**পরিচিত অর্থের ফাঁদ:**
"The company will **launch** a new phone." — launch-এর চেনা অর্থ রকেট ছোড়া, কিন্তু এখানে **বাজারে আনা।** বিকল্পে চেনা অর্থটা থাকলে সেটা প্রায়ই ফাঁদ।

**শব্দের রূপ মিলবে:**
প্রশ্নের শব্দ বিশেষণ হলে উত্তরও বিশেষণ — "parched" (বিশেষণ) → "very thirsty" ✓, "thirst" (বিশেষ্য) ✗।

অনুশীলন: খবরের কাগজ পড়ার সময় একটা অচেনা শব্দে দাগ দাও, অভিধান না দেখে প্রসঙ্গ থেকে অর্থ লেখো, তারপর অভিধানে মিলিয়ে নাও। সপ্তাহে দশটা শব্দ এভাবে শিখলে মনেও থাকে বেশি।

**মনে রাখার উপায়:** "আগে-পরে পড়ো, সংকেত ধরো, বসিয়ে দেখো।"

**পরীক্ষার ফাঁদ:** "The company will launch a new phone." — launch = "fire into space" বাছা। এখানে অর্থ **introduce to the market।**`,
      rules: [
        { formula: 'Clues: definition (that is) · example (such as) · contrast (but) · logic', note: 'চার রকম সূত্র।' },
        { formula: 'Substitute the option into the sentence; it must keep the meaning and the word class', note: 'প্রতিস্থাপন পরীক্ষা।' },
      ],
      examples: [
        ex('frugal = মিতব্যয়ী (সংজ্ঞা সূত্র)।', 'He was frugal, that is, careful not to waste money.', 'that is — মনে রাখো।'),
        ex('perishable = পচনশীল (উদাহরণ সূত্র)।', 'Perishable goods such as milk and fish must be kept cold.', 'such as — মনে রাখো।'),
        ex('timid = ভীতু (বিপরীত সূত্র)।', 'Ravi is timid, but his sister is very bold.', 'but — মনে রাখো।'),
        ex('parched = খুব তৃষ্ণার্ত (যুক্তি সূত্র)।', 'The parched travellers drank glass after glass of water.', 'যুক্তি।'),
        ex('launch = বাজারে আনা।', 'The company will launch a new phone.', 'চেনা অর্থের ফাঁদ।'),
        ex('run = চালানো।', 'She will run the shop next year.', 'একই শব্দ, ভিন্ন অর্থ।'),
      ],
      translate: [
        { bn: 'রবি ভীতু, কিন্তু তার বোন খুব সাহসী।', en: 'Ravi is timid, but his sister is very bold.' },
        { bn: 'দুধ আর মাছের মতো পচনশীল জিনিস ঠান্ডায় রাখতে হয়।', en: 'Perishable goods such as milk and fish must be kept cold.' },
        { bn: 'কোম্পানিটা একটা নতুন ফোন বাজারে আনবে।', en: 'The company will launch a new phone.', literal: 'The company will bring a new phone in the market.', note: 'launch — মনে রাখো।' },
        { bn: 'পরের বছর সে দোকানটা চালাবে।', en: 'She will run the shop next year.' },
      ],
      rightWrong: [
        { wrong: 'In "launch a new phone", launch means "fire into space".', right: 'In "launch a new phone", launch means "introduce to the market".', why: 'প্রসঙ্গের অর্থ।' },
        { wrong: '"Parched" means "thirst".', right: '"Parched" means "very thirsty".', why: 'বিশেষণ — বিশেষণ।' },
        { wrong: '"Timid" means "bold".', right: '"Timid" means "shy and easily frightened".', why: 'but — বিপরীত সূত্র।' },
      ],
      mistakes: [
        { title: 'মুখস্থ অর্থ বসানো', body: 'একই শব্দের অনেক অর্থ — **অনুচ্ছেদের বাক্যে** কোনটা মেলে, বসিয়ে দেখো।' },
        { title: 'শব্দের রূপ না মেলানো', body: 'বিশেষণের অর্থে বিশেষণ, ক্রিয়ার অর্থে ক্রিয়া — রূপ মিলবে।' },
      ],
      realLife: 'অফিসের চিঠিতে অচেনা শব্দ: **"The meeting has been postponed, so please do not come on Friday."** — postponed না জানলেও "so … do not come" থেকে বোঝা যায় — **পিছিয়ে দেওয়া হয়েছে।**',
      revision: [
        'সংকেত: that is (সংজ্ঞা), such as (উদাহরণ), but (বিপরীত)।',
        'অনুচ্ছেদের অর্থ — অভিধানের প্রথম অর্থ নয়।',
        'বিকল্প বসিয়ে বাক্য পড়ো; রূপ মেলাও।',
        'চেনা অর্থটা প্রায়ই ফাঁদ।',
      ],
      items: [
        q('mcq', 1, 'rc.vocab_context', { prompt: { en: 'Ravi is timid, but his sister is very bold. "Timid" means ___.', bn: 'but-এর পরের শব্দ দেখো।' }, options: ['brave', 'shy and easily frightened', 'clever'], answer: 1, whyWrong: ['উল্টো।', null, 'সূত্র নেই।'] }, 'বিপরীত সূত্র।'),
        q('mcq', 1, 'rc.vocab_context', { prompt: { en: 'Perishable goods such as milk and fish must be kept cold. "Perishable" means ___.', bn: 'উদাহরণ দেখো।' }, options: ['that can go bad quickly', 'very costly', 'heavy'], answer: 0, whyWrong: [null, 'সূত্র নেই।', 'সূত্র নেই।'] }, 'such as সূত্র।'),
        q('mcq', 2, 'rc.vocab_context', { prompt: { en: 'The parched travellers drank glass after glass of water. "Parched" means ___.', bn: 'পুরো বাক্যের যুক্তি।' }, options: ['very rich', 'very thirsty', 'thirst'], answer: 1, whyWrong: ['অর্থ মেলে না।', null, 'বিশেষ্য — রূপ মেলে না।'] }, 'যুক্তি সূত্র।'),
        q('mcq', 2, 'rc.vocab_context', { prompt: { en: 'The company will launch a new phone next month. "Launch" means ___.', bn: 'চেনা অর্থের ফাঁদ।' }, options: ['fire into space', 'introduce to the market', 'throw away'], answer: 1, whyWrong: ['রকেটের অর্থ — এখানে নয়।', null, 'মেলে না।'] }, 'প্রসঙ্গের অর্থ।'),
        q('mcq', 3, 'rc.vocab_context', { prompt: { en: `${P_BEES} The word "Sadly" shows that the writer feels ___.`, bn: 'লেখকের মনোভাব।' }, options: ['sorry', 'pleased', 'bored'], answer: 0, whyWrong: [null, 'উল্টো।', 'মেলে না।'] }, 'sadly → দুঃখিত।'),
        q('mcq', 3, 'rc.vocab_context', { prompt: { en: 'The river runs through the city. Here "runs" means ___.', bn: 'একই শব্দ, ভিন্ন অর্থ।' }, options: ['moves fast on foot', 'flows', 'manages'], answer: 1, whyWrong: ['মানুষের দৌড়।', null, 'দোকান চালানো।'] }, 'run = বয়ে যাওয়া।'),
        q('fill', 1, 'rc.vocab_context', { prompt: { en: 'He was frugal, ___ is, careful not to waste money.', bn: 'সংজ্ঞার সংকেত।' }, accept: ['that'] }, 'that is — এই নিয়ম।'),
        q('fill', 2, 'rc.vocab_context', { prompt: { en: 'Perishable goods ___ as milk and fish must be kept cold.', bn: 'উদাহরণের সংকেত।' }, accept: ['such'] }, 'such as — এই নিয়ম।'),
        q('error', 2, 'rc.vocab_context', { prompt: { bn: 'কোন ব্যাখ্যাটা প্রসঙ্গের সঙ্গে মেলে না?' }, segments: ['"bold" here means brave,', '"timid" here means shy,', '"but" here means and also.'], wrong: 2, fix: '"but" here shows contrast.' }, 'but — বৈপরীত্য।'),
        q('error', 3, 'rc.vocab_context', { prompt: { bn: 'কোন ব্যাখ্যাটা প্রসঙ্গের সঙ্গে মেলে না?' }, segments: ['In "a light bag", light means not heavy;', 'in "switch on the light", light means a lamp;', 'in "launch a phone", launch means fire a rocket.'], wrong: 2, fix: 'in "launch a phone", launch means bring to the market.' }, 'চেনা অর্থের ফাঁদ।'),
        q('correct', 2, 'rc.vocab_context', { prompt: { en: '"Parched" means "thirst".', bn: 'রূপ মিলিয়ে ঠিক করো।' }, accept: ['"Parched" means "very thirsty".'] }, 'বিশেষণ — বিশেষণ।'),
        q('translate', 2, 'rc.vocab_context', { prompt: { bn: 'কোম্পানিটা একটা নতুন ফোন বাজারে আনবে।' }, accept: ['The company will launch a new phone.', 'The company will introduce a new phone.', 'The company will bring out a new phone.', 'The company is going to launch a new phone.'] }, 'launch — এই নিয়ম।'),
        q('translate', 3, 'rc.vocab_context', { prompt: { bn: 'রবি ভীতু, কিন্তু তার বোন খুব সাহসী।' }, accept: ['Ravi is timid, but his sister is very bold.', 'Ravi is timid, but his sister is very brave.', 'Ravi is timid but his sister is very courageous.'] }, 'বিপরীত সূত্র।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Answering in your own words', bn: 'নিজের ভাষায় পূর্ণ বাক্যে উত্তর' },
      minutes: 12,
      concepts: ['rc.own_words'],
      learn: 'লিখিত comprehension-এ ("Answer the following questions in your own words") তিনটে নিয়ম। **১) পূর্ণ বাক্য** — প্রশ্নের শব্দ দিয়ে উত্তর শুরু করো: "Why are bees important?" → "Bees are important because …"। **২) নিজের ভাষা** — অনুচ্ছেদের পুরো বাক্য হুবহু তুলে দিও না; শব্দ বদলাও (synonym), গঠন বদলাও (active ↔ passive, দুটো বাক্য জোড়া)। **৩) প্রশ্নের কাল আর কর্তা মেলাও** — প্রশ্ন অতীতে হলে উত্তরও অতীতে। আর শুধু যা জিজ্ঞেস করা হয়েছে, ততটুকুই।',
      why: 'বোর্ড পরীক্ষা, WBCS Mains আর বর্ণনামূলক পরীক্ষায় comprehension-এর উত্তর লিখতে হয়। হুবহু তুলে দিলে নম্বর কাটে ("lifting"), এক শব্দে উত্তর দিলেও কাটে। আবার নিজের ভাষায় লিখতে গিয়ে অর্থ বদলে গেলেও ভুল। ঠিক কৌশল জানলে তিন-চার লাইনের উত্তরে পুরো নম্বর পাওয়া যায়।',
      concept: `**প্রশ্ন থেকে উত্তরের শুরু**

| প্রশ্ন | উত্তরের শুরু |
|---|---|
| Why are bees important? | Bees are important because … |
| What is killing bees? | Strong pesticides are killing … |
| When did the library open? | The library opened in … |
| How did Mitra feel? | Mitra felt … |

**নিজের ভাষায় লেখার তিন উপায়**

| উপায় | অনুচ্ছেদ | নিজের ভাষায় |
|---|---|---|
| প্রতিশব্দ | killing bees in large numbers | causing the death of many bees |
| গঠন বদল (কর্মবাচ্য) | pesticides are killing bees | bees are being killed by pesticides |
| বাক্য জোড়া | They carry pollen. Fruits grow. | Because they carry pollen, many fruits can grow. |

**যা করবে না**
| ✗ | কেন |
|---|---|
| Because of pesticides. | অসম্পূর্ণ বাক্য |
| পুরো অনুচ্ছেদের বাক্য হুবহু | lifting |
| I think bees are cute. | প্রশ্নের বাইরে নিজের মত |
| প্রশ্ন অতীতে, উত্তর বর্তমানে | কাল মেলেনি |`,
      explain: `**উত্তর লেখার চার ধাপ:**
1. প্রশ্নের **প্রশ্নবোধক শব্দ** দেখো — why (কারণ), how (উপায় / অনুভূতি), what (তথ্য)।
2. অনুচ্ছেদে উত্তরের **লাইন** খুঁজে দাগ দাও।
3. প্রশ্নের শব্দ দিয়ে **বাক্য শুরু** করো, লাইনের ভাব **নিজের শব্দে** লেখো।
4. পড়ে মিলিয়ে নাও — **অর্থ বদলায়নি** তো?

**কী কী হুবহু রাখা যায়:**
নাম, সংখ্যা, সাল, বিশেষ পরিভাষা (pollen, nectar, pesticide) — এগুলো বদলানোর দরকার নেই।

**why-এর উত্তরে because:**
- ✓ Bees are important **because** they carry pollen, which helps fruits and vegetables grow.
- ✗ Because they carry pollen. (প্রশ্নের অংশ নেই)

**প্রশ্নের কাল মেলাও:**
- "How **did** Mitra feel?" → Mitra **felt** disappointed. (feels ✗)

**দৈর্ঘ্য — নম্বর দেখে:**
২ নম্বরের প্রশ্নে ১–২ বাক্য, ৪ নম্বরে ৩–৪ বাক্য। বেশি লিখলে ভুলের সুযোগ বাড়ে।

**মনে রাখার উপায়:** "প্রশ্ন দিয়ে শুরু, নিজের শব্দে মাঝখান, প্রশ্নের কালে শেষ।"

**পরীক্ষার ফাঁদ:** "Why are bees in danger?" → "Sadly, the use of strong pesticides is killing bees in large numbers." (হুবহু তোলা) — ভালো উত্তর: **Bees are in danger because many of them are being killed by powerful pesticides.**`,
      rules: [
        { formula: 'Start with the words of the question · full sentence · same tense as the question', note: 'পূর্ণ বাক্যে উত্তর।' },
        { formula: 'Own words = synonyms + new structure; keep names, numbers and technical terms', note: 'হুবহু তুলো না।' },
      ],
      examples: [
        ex('মৌমাছিরা জরুরি কারণ তারা পরাগ বয়ে নিয়ে যায়, যা ফল ধরতে সাহায্য করে।', 'Bees are important because they carry pollen, which helps fruits grow.', 'প্রশ্নের শব্দে শুরু।'),
        ex('মৌমাছিরা বিপদে কারণ কড়া কীটনাশকে অনেক মৌমাছি মারা যাচ্ছে।', 'Bees are in danger because many of them are being killed by powerful pesticides.', 'কর্মবাচ্য + প্রতিশব্দ।'),
        ex('মিত্রা হতাশ বোধ করেছিল।', 'Mitra felt disappointed.', 'অতীতের প্রশ্ন — অতীতে উত্তর।'),
        ex('লাইব্রেরিটা ১৯৯৮ সালে খোলে।', 'The library opened in 1998.', 'সংখ্যা হুবহু।'),
        ex('এখন লাইব্রেরিতে পাঁচ হাজারের বেশি বই আছে।', 'At present, the library holds over five thousand books.', 'প্রতিশব্দ: today → at present।'),
        ex('পাঠকক্ষে চল্লিশজনের জায়গা আছে।', 'There is space for forty readers in the reading room.', 'গঠন বদল।'),
      ],
      translate: [
        { bn: 'মৌমাছিরা জরুরি কারণ তারা পরাগ বয়ে নিয়ে যায়।', en: 'Bees are important because they carry pollen.', literal: 'Because they carry pollen.', note: 'পূর্ণ বাক্য।' },
        { bn: 'মিত্রা হতাশ বোধ করেছিল।', en: 'Mitra felt disappointed.' },
        { bn: 'নিজের ভাষায় প্রশ্নগুলোর উত্তর দাও।', en: 'Answer the questions in your own words.' },
        { bn: 'অনুচ্ছেদ থেকে হুবহু তুলো না।', en: 'Do not copy sentences from the passage.' },
      ],
      rightWrong: [
        { wrong: 'Because of pesticides.', right: 'Bees are in danger because of strong pesticides.', why: 'পূর্ণ বাক্য।' },
        { wrong: 'How did Mitra feel? — Mitra feels disappointed.', right: 'How did Mitra feel? — Mitra felt disappointed.', why: 'কাল মেলাও।' },
        { wrong: 'Why are bees important? — I think bees are very cute.', right: 'Why are bees important? — Bees are important because they help crops grow.', why: 'প্রশ্নের উত্তর দাও।' },
      ],
      mistakes: [
        { title: 'হুবহু তোলা (lifting)', body: 'অনুচ্ছেদের বাক্য পুরো তুলে দিলে নম্বর কাটে — **প্রতিশব্দ আর গঠন বদলাও,** নাম-সংখ্যা রাখো।' },
        { title: 'এক শব্দে উত্তর', body: '"Pesticides." ✗ → **Strong pesticides are killing the bees.** — মনে রাখো।' },
      ],
      realLife: 'অফিসে কেউ জিজ্ঞেস করল "Why was the file late?" — "Because server down." নয়, পূর্ণ বাক্যে: **"The file was late because the server was down for two hours."** — পরীক্ষার উত্তরও এভাবেই।',
      revision: [
        'প্রশ্নের শব্দ দিয়ে উত্তর শুরু; পূর্ণ বাক্য।',
        'নিজের ভাষা: প্রতিশব্দ + গঠন বদল; নাম, সংখ্যা, পরিভাষা রাখো।',
        'প্রশ্নের কাল মেলাও।',
        'শুধু যা জিজ্ঞেস করা হয়েছে; নম্বর দেখে দৈর্ঘ্য।',
      ],
      items: [
        q('mcq', 1, 'rc.own_words', { prompt: { en: `${P_BEES} Why are bees important? Choose the best written answer.`, bn: 'পূর্ণ বাক্য, নিজের ভাষা।' }, options: ['Because pollen.', 'Bees are important because they carry pollen, which helps many crops grow.', 'Bees are cute.'], answer: 1, whyWrong: ['অসম্পূর্ণ।', null, 'প্রশ্নের উত্তর নয়।'] }, 'পূর্ণ বাক্য।'),
        q('mcq', 1, 'rc.own_words', { prompt: { en: `${P_RAIN} How did Mitra feel? Choose the correct answer.`, bn: 'কাল মেলাও।' }, options: ['Mitra feels disappointed.', 'Mitra felt disappointed.', 'Disappointed feel.'], answer: 1, whyWrong: ['প্রশ্ন অতীতে।', null, 'ভুল গঠন।'] }, 'অতীতের উত্তর।'),
        q('mcq', 2, 'rc.own_words', { prompt: { en: `${P_BEES} Why are bees in danger? Which answer is in the student's own words?`, bn: 'হুবহু নয়।' }, options: ['Sadly, the use of strong pesticides is killing bees in large numbers.', 'Bees are in danger because many of them are being killed by powerful pesticides.', 'Pesticides.'], answer: 1, whyWrong: ['হুবহু তোলা।', null, 'এক শব্দ।'] }, 'নিজের ভাষা।'),
        q('mcq', 2, 'rc.own_words', { prompt: { bn: 'নিজের ভাষায় লেখার সময় কোনটা বদলানোর দরকার নেই?' }, options: ['The year 1998', 'The sentence structure', 'Common words like "killing"'], answer: 0, whyWrong: [null, 'বদলাতে পারো।', 'প্রতিশব্দ দাও।'] }, 'সংখ্যা হুবহু।'),
        q('mcq', 3, 'rc.own_words', { prompt: { en: `${P_LIB} What is the change in the library since 1998? Choose the best answer.`, bn: 'তুলনা করে নিজের ভাষায়।' }, options: ['The library opened in 1998 with only two hundred books.', 'The library has grown from two hundred books to over five thousand and now has a reading room.', 'It is closed on Monday.'], answer: 1, whyWrong: ['শুধু শুরুর কথা।', null, 'প্রশ্নের বাইরে।'] }, 'তুলনা।'),
        q('mcq', 3, 'rc.own_words', { prompt: { bn: '২ নম্বরের প্রশ্নের উত্তর কত বড় হওয়া উচিত?' }, options: ['One word', 'One or two full sentences', 'A full page'], answer: 1, whyWrong: ['অসম্পূর্ণ।', null, 'ভুলের সুযোগ বাড়ে।'] }, 'নম্বর দেখে দৈর্ঘ্য।'),
        q('fill', 1, 'rc.own_words', { prompt: { en: 'Q: Why are bees important? A: Bees are important ___ they carry pollen.', bn: 'কারণ বোঝানোর শব্দ।' }, accept: ['because', 'as', 'since'] }, 'because — এই নিয়ম।'),
        q('fill', 2, 'rc.own_words', { prompt: { en: 'Q: When did the library open? A: The library ___ in 1998.', bn: 'অতীত রূপ।' }, accept: ['opened'] }, 'কাল মেলাও।'),
        q('error', 2, 'rc.own_words', { prompt: TAP, segments: ['Q: How did Mitra feel?', 'A: Mitra feels', 'disappointed and tired.'], wrong: 1, fix: 'A: Mitra felt' }, 'অতীতে উত্তর।'),
        q('correct', 2, 'rc.own_words', { prompt: { en: 'Because of pesticides.', bn: 'Why are bees in danger? — পূর্ণ বাক্যে লেখো।' }, accept: ['Bees are in danger because of pesticides.', 'Bees are in danger because of strong pesticides.', 'Bees are in danger because pesticides are killing them.'] }, 'পূর্ণ বাক্য।'),
        q('correct', 3, 'rc.own_words', { prompt: { en: 'Mitra feel disappointed.', bn: 'How did Mitra feel? — ঠিক করে লেখো।' }, accept: ['Mitra felt disappointed.'] }, 'felt — এই নিয়ম।'),
        q('translate', 2, 'rc.own_words', { prompt: { bn: 'নিজের ভাষায় প্রশ্নগুলোর উত্তর দাও।' }, accept: ['Answer the questions in your own words.', 'Answer the following questions in your own words.'] }, 'own words — এই নিয়ম।'),
        q('translate', 3, 'rc.own_words', { prompt: { bn: 'মৌমাছিরা জরুরি কারণ তারা পরাগ বয়ে নিয়ে যায়।' }, accept: ['Bees are important because they carry pollen.', 'Bees are important as they carry pollen.', 'Bees are important since they carry pollen.', 'Bees are important because they spread pollen.'] }, 'পূর্ণ বাক্য।'),
      ],
    }),
  ],
};
