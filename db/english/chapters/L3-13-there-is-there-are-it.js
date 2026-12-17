'use strict';

/**
 * L3-13 "There is / There are" and "It" Sentences. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: there is / are / was / were / will be (Bengali "আছে" for existence), choosing between there is, I have and
 * "X is in …" for the three Bengali "আছে"s, "it" as an empty subject for weather, time, date and distance, and
 * It is + adjective + to … / It takes … to …
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-13-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-13',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বাংলার "আছে"-র তিন রূপ: কোথাও কিছু আছে (There is a pond near our house), কারও কিছু আছে (I have a pond), কিছু কোথাও আছে (The pond is behind the school)। আর ফাঁকা কর্তা "It" — আবহাওয়া, সময়, তারিখ, দূরত্ব (It is raining. It is ten o\'clock.), It is easy to…, It takes an hour to…।',
    en: 'There is / there are for existence, choosing between there is, have and be for the Bengali word "ache", and "it" for weather, time, distance and It is + adjective + to.',
  },
  prerequisites: ['L3-07', 'L3-09'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'There is, there are', bn: 'There is, there are — কোথাও কিছু আছে' },
      minutes: 12,
      concepts: ['there.is_are'],
      learn: 'কোথাও **কিছু আছে / নেই** — এই খবর দিতে ইংরেজিতে **There is** (একটা / অগণনীয়) আর **There are** (অনেকগুলো): **There is** a pond near our house. **There are** thirty students in the class. অতীতে **there was / there were**, ভবিষ্যতে **there will be**। বাংলায় "আমাদের বাড়ির কাছে একটা পুকুর আছে" — কর্তা পরিষ্কার নয়; ইংরেজিতে there বাক্যের শুরুতে "জায়গা ধরে রাখে", আর আসল কর্তা (a pond) আসে ক্রিয়ার পরে।',
      why: 'বর্ণনামূলক লেখায় — রচনা, চিঠি, রিপোর্ট — এই ছাঁচ সবচেয়ে বেশি লাগে: "There is a big market in our town. There are many problems in our village. There was a fire last night." বাঙালি ছাত্রছাত্রীরা লেখে "A pond is there near our house", "Thirty students are in the class" বা "There is many people" — শেষটা পরীক্ষার error spotting-এ খুব চেনা।',
      concept: `**ছাঁচ:** There + is / are + কী + কোথায়

| বাংলা | ইংরেজি |
|---|---|
| বাড়ির কাছে একটা পুকুর **আছে**। | **There is** a pond near the house. |
| ক্লাসে তিরিশ জন ছাত্র **আছে**। | **There are** thirty students in the class. |
| বোতলে একটু জল **আছে**। | **There is** some water in the bottle. |
| কাল রাতে আগুন লেগেছিল। | **There was** a fire last night. |
| কাল ছুটি **থাকবে**। | **There will be** a holiday tomorrow. |

**is না are — ক্রিয়ার পরের বিশেষ্য দেখে:** a pond → is; students → are; water (অগণনীয়) → is।`,
      explain: `**সব কালে:**
| কাল | একবচন / অগণনীয় | বহুবচন |
|---|---|---|
| এখন | there is | there are |
| অতীত | there was | there were |
| ভবিষ্যৎ | there will be | there will be |
| present perfect | there has been | there have been |

**না-বাচক:**
- **There is no** bank in our village. / **There isn't a** bank…
- **There are no** buses after ten. / **There aren't any** buses…

**প্রশ্ন — is / are সামনে:**
- **Is there** a post office near here?
- **Are there** any seats left?
- **How many** students **are there** in your class?

**তালিকায় প্রথম জিনিস দেখে:** There **is** a table and four chairs. (প্রথমটা a table — একবচন; কথ্যে চলে, আনুষ্ঠানিক লেখায় অনেকে are লেখেন।)

**অনুবাদে সতর্কতা:** "ঘরে কেউ নেই" → **There is nobody** in the room। "কোনো উপায় নেই" → **There is no** way।

**মনে রাখার উপায়:** অনুবাদের আগে বাক্যের অর্থটা একবার ভাবো। বাংলায় "…আছে / …নেই / …ছিল / …হবে" দিয়ে যদি শুধু কোনো কিছুর অস্তিত্ব বোঝায় (কার, তা নয়), তাহলে There is / are দিয়ে বাক্য শুরু করো।

**পরীক্ষার ফাঁদ:** "There is many people in the hall." — people বহুবচন: **There are many people in the hall.**`,
      rules: [
        { formula: 'There is / was + singular or uncountable noun · There are / were + plural noun', note: 'ক্রিয়ার পরের বিশেষ্য দেখে is না are।' },
        { formula: 'Is there …? / Are there …? · There is no … / There are no …', note: 'প্রশ্নে is / are সামনে; না-বাচকে no।' },
      ],
      examples: [
        ex('আমাদের বাড়ির কাছে একটা পুকুর আছে।', 'There is a pond near our house.', 'একটা — there is।'),
        ex('ক্লাসে তিরিশ জন ছাত্র আছে।', 'There are thirty students in the class.', 'বহুবচন — there are।'),
        ex('বোতলে একটু জল আছে।', 'There is some water in the bottle.', 'অগণনীয় — there is।'),
        ex('কাল রাতে বাজারে আগুন লেগেছিল।', 'There was a fire in the market last night.', 'অতীত — there was।'),
        ex('এখানে কাছে কোনো পোস্ট অফিস আছে?', 'Is there a post office near here?', 'প্রশ্নে is সামনে।'),
        ex('রাত দশটার পরে কোনো বাস নেই।', 'There are no buses after ten at night.', 'না-বাচকে no।'),
      ],
      translate: [
        { bn: 'আমাদের বাড়ির কাছে একটা পুকুর আছে।', en: 'There is a pond near our house.', literal: 'Our house near one pond is.', note: 'শুরুতে There is।' },
        { bn: 'হলে অনেক লোক ছিল।', en: 'There were many people in the hall.', note: 'বহুবচন, অতীত — there were।' },
        { bn: 'কাল ছুটি থাকবে।', en: 'There will be a holiday tomorrow.' },
        { bn: 'ঘরে কেউ নেই।', en: 'There is nobody in the room.' },
      ],
      rightWrong: [
        { wrong: 'There is many people in the hall.', right: 'There are many people in the hall.', why: 'people বহুবচন — are।' },
        { wrong: 'A post office is there near here?', right: 'Is there a post office near here?', why: 'প্রশ্নে Is there দিয়ে শুরু।' },
        { wrong: 'There have a bank in our village.', right: 'There is a bank in our village.', why: 'there-এর সঙ্গে be, have নয়।' },
      ],
      mistakes: [
        { title: '"আছে" দেখে have', body: '"গ্রামে একটা স্কুল আছে" → **There has a school** ভুল — অস্তিত্ব বোঝাতে **There is a school in the village।**' },
        { title: 'বহুবচনে is', body: '**There is two banks. There was many problems.** ভুল — বহুবচনে **are / were।**' },
      ],
      realLife: 'নিজের গ্রামের বর্ণনায়: **"There is a primary school and a health centre in our village. There are two ponds. There was no electricity ten years ago."**',
      revision: [
        'কোথাও কিছু আছে — There is / There are।',
        'is না are — পরের বিশেষ্য দেখে।',
        'অতীতে was / were; ভবিষ্যতে will be।',
        'প্রশ্নে Is there / Are there; না-বাচকে no।',
      ],
      items: [
        q('mcq', 1, 'there.is_are', { prompt: { bn: '"আমাদের বাড়ির কাছে একটা পুকুর আছে।" — কোনটি?' }, options: ['There is a pond near our house.', 'There are a pond near our house.', 'There has a pond near our house.'], answer: 0, whyWrong: [null, 'একটা পুকুর — is।', 'there-এর সঙ্গে has নয়।'] }, 'একটা — there is।'),
        q('mcq', 1, 'there.is_are', { prompt: { en: 'There ___ thirty students in the class.', bn: 'ঠিক শব্দ বাছো।' }, options: ['is', 'are', 'has'], answer: 1, whyWrong: ['students বহুবচন।', null, 'there-এর সঙ্গে has নয়।'] }, 'বহুবচন — are।'),
        q('mcq', 2, 'there.is_are', { prompt: { en: 'There ___ a fire in the market last night.', bn: 'ঠিক শব্দ বাছো।' }, options: ['is', 'was', 'were'], answer: 1, whyWrong: ['last night — অতীত।', null, 'a fire একবচন।'] }, 'অতীত, একবচন — was।'),
        q('mcq', 2, 'there.is_are', { prompt: { bn: '"এখানে কাছে কোনো ব্যাংক আছে?" — কোনটি?' }, options: ['A bank is there near here?', 'Is there a bank near here?', 'There is a bank near here?'], answer: 1, whyWrong: ['ক্রম ভুল।', null, 'লেখায় প্রশ্নে is সামনে।'] }, 'প্রশ্নে Is there।'),
        q('mcq', 3, 'there.is_are', { prompt: { en: 'There ___ some milk in the fridge.', bn: 'ঠিক শব্দ বাছো।' }, options: ['are', 'is', 'have'], answer: 1, whyWrong: ['milk অগণনীয়।', null, 'there-এর সঙ্গে have নয়।'] }, 'অগণনীয় — is।'),
        q('mcq', 3, 'there.is_are', { prompt: { bn: '"কাল ছুটি থাকবে।" — কোনটি?' }, options: ['There will a holiday tomorrow.', 'There will be a holiday tomorrow.', 'There will have a holiday tomorrow.'], answer: 1, whyWrong: ['be নেই।', null, 'have নয়, be।'] }, 'ভবিষ্যৎ — there will be।'),
        q('fill', 1, 'there.is_are', { prompt: { en: 'There ___ many people in the hall yesterday.', bn: '"কাল হলে অনেক লোক ছিল।"' }, accept: ['were'] }, 'বহুবচন, অতীত — were।'),
        q('fill', 2, 'there.is_are', { prompt: { en: 'How many students ___ there in your class?', bn: '"তোমার ক্লাসে কত জন ছাত্র আছে?"' }, accept: ['are'] }, 'বহুবচন — are।'),
        q('error', 2, 'there.is_are', { prompt: TAP, segments: ['There is', 'two banks', 'in our town.'], wrong: 0, fix: 'There are' }, 'বহুবচন — there are।'),
        q('error', 3, 'there.is_are', { prompt: TAP, segments: ['There has', 'a health centre', 'in our village.'], wrong: 0, fix: 'There is' }, 'অস্তিত্ব — there is।'),
        q('correct', 2, 'there.is_are', { prompt: { en: 'There was many problems in the village.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['There were many problems in the village.'] }, 'বহুবচন — were।'),
        q('translate', 2, 'there.is_are', { prompt: { bn: 'ঘরে কেউ নেই।' }, accept: ['There is nobody in the room.', 'There is no one in the room.', 'There isn\'t anybody in the room.', 'There isn\'t anyone in the room.', 'Nobody is in the room.', 'No one is in the room.', 'There is nobody in the house.', 'There is no one in the house.'] }, 'there is nobody — এই ছাঁচ।'),
        q('translate', 3, 'there.is_are', { prompt: { bn: 'রাত দশটার পরে কোনো বাস নেই।' }, accept: ['There are no buses after ten at night.', 'There are no buses after 10 pm.', 'There are no buses after ten pm.', 'There aren\'t any buses after ten at night.', 'There are no buses after ten o\'clock at night.', 'There is no bus after ten at night.', 'There is no bus after 10 pm.', 'There are no buses after 10 at night.'] }, 'না-বাচক — there are no।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Three kinds of "ache": there is, have, be', bn: '"আছে"-র তিন রূপ — there is, have, be' },
      minutes: 12,
      concepts: ['there.ache_choice'],
      learn: 'বাংলার একটা "আছে" ইংরেজিতে তিনভাবে আসে। **কোথাও কিছু আছে** (অস্তিত্ব) → **There is**: There is a bank in our town. **কারও কিছু আছে** (মালিকানা) → **have / has**: My uncle **has** a shop. **নির্দিষ্ট জিনিসটা কোথায় আছে** (অবস্থান) → **is / are**: The bank **is** near the station. কোনটা বাছবে তা ঠিক করে বাক্যের অর্থ — কার, কোথায়, না শুধু অস্তিত্ব।',
      why: 'অনুবাদের প্রশ্নে "আছে" সবচেয়ে বেশি আসে, আর তিনটে ছাঁচ গুলিয়ে ফেললে বাক্য অস্বাভাবিক বা ভুল হয়: "My uncle there is a shop", "There is the bank near the station", "I am a cycle"। একটা প্রশ্ন জিজ্ঞেস করলেই ঠিকটা বাছা যায় — এই অংশে সেই অভ্যাস তৈরি হবে।',
      concept: `**তিন প্রশ্ন, তিন ছাঁচ:**
| বাংলা বাক্য | প্রশ্ন | ইংরেজি |
|---|---|---|
| শহরে একটা ব্যাংক **আছে**। | শুধু অস্তিত্ব? | **There is** a bank in the town. |
| কাকার একটা দোকান **আছে**। | কার? | My uncle **has** a shop. |
| ব্যাংকটা স্টেশনের কাছে **আছে**। | নির্দিষ্ট জিনিসটা কোথায়? | The bank **is** near the station. |

**চিহ্ন:** অচেনা জিনিস (a / an / some / many) → there is / are; চেনা নির্দিষ্ট জিনিস (the, my, তার নাম) → is / are।`,
      explain: `**a বনাম the — বড় সূত্র:**
- **There is a** bank near the station. (নতুন খবর — একটা ব্যাংক আছে)
- **The** bank **is** near the station. (শ্রোতা ব্যাংকটা চেনে, শুধু জায়গা বলছি)
- There is the bank near the station ✗ — the-র সঙ্গে সাধারণত there is নয়।

**মালিকানা — মানুষ কর্তা:**
- **আমার** দুটো গরু আছে → **I have** two cows. (There are my two cows ✗)
- **ওদের** বাড়িতে একটা বাগান আছে → **They have** a garden at home. অথবা **There is** a garden **in their house**. — দুটোই চলে, কারণ বাক্যটা অস্তিত্বও বোঝায়।

**সময় ও ঘটনা:**
- কাল একটা মিটিং আছে → **There is** a meeting tomorrow. অথবা **I have** a meeting tomorrow. (আমার মিটিং)

**না-বাচক তিনভাবে:**
| বাংলা | ইংরেজি |
|---|---|
| শহরে কোনো সিনেমা হল নেই। | **There is no** cinema hall in the town. |
| আমার কোনো গাড়ি নেই। | I **don't have** a car. |
| মা বাড়িতে নেই। | Mother **is not** at home. |

**মনে রাখার উপায়:** "আছে" দেখলে নিজেকে জিজ্ঞেস করো — **কার?** (have), **কোথায় — চেনা জিনিসটা?** (is), **শুধু আছে কি না?** (there is)।

**পরীক্ষার ফাঁদ:** "মা বাড়িতে নেই" → **There is no mother at home** ✗ — মা চেনা মানুষ: **Mother is not at home.**`,
      rules: [
        { formula: 'existence → There is / are · owner → have / has · known thing + place → is / are', note: 'আগে প্রশ্ন: শুধু অস্তিত্ব, কার, না কোথায়?' },
        { formula: 'There is a … (new) · The … is … (known)', note: 'অচেনা জিনিসে there is, চেনা জিনিসে is।' },
      ],
      examples: [
        ex('শহরে একটা ব্যাংক আছে।', 'There is a bank in the town.', 'শুধু অস্তিত্ব — there is।'),
        ex('কাকার একটা দোকান আছে।', 'My uncle has a shop.', 'কার — has।'),
        ex('ব্যাংকটা স্টেশনের কাছে।', 'The bank is near the station.', 'চেনা জিনিসের জায়গা — is।'),
        ex('আমার দুটো গরু আছে।', 'I have two cows.', 'মালিকানা — have।'),
        ex('মা বাড়িতে নেই।', 'Mother is not at home.', 'চেনা মানুষ — is not।'),
        ex('শহরে কোনো সিনেমা হল নেই।', 'There is no cinema hall in the town.', 'অস্তিত্ব নেই — there is no।'),
      ],
      translate: [
        { bn: 'কাকার একটা দোকান আছে।', en: 'My uncle has a shop.', literal: 'My uncle there is a shop.', note: 'কার — has।' },
        { bn: 'মা বাড়িতে নেই।', en: 'Mother is not at home.', literal: 'There is no mother at home.', note: 'চেনা মানুষ — is not।' },
        { bn: 'ব্যাংকটা স্টেশনের কাছে।', en: 'The bank is near the station.' },
        { bn: 'আমাদের পাড়ায় একটা লাইব্রেরি আছে।', en: 'There is a library in our locality.' },
      ],
      rightWrong: [
        { wrong: 'There is the bank near the station.', right: 'The bank is near the station.', why: 'চেনা জিনিস (the) — is দিয়ে জায়গা বলো।' },
        { wrong: 'There are my two cows.', right: 'I have two cows.', why: 'মালিকানা — have।' },
        { wrong: 'There is no mother at home.', right: 'Mother is not at home.', why: 'চেনা মানুষ — is not।' },
      ],
      mistakes: [
        { title: 'সব "আছে"-তে there is', body: '"আমার একটা ভাই আছে" → **There is my one brother** ভুল — কার আছে বলছ, তাই **I have a brother।**' },
        { title: 'চেনা জিনিসে there is', body: '"তোমার বইটা টেবিলে আছে" → **There is your book on the table** অস্বাভাবিক — **Your book is on the table।**' },
      ],
      realLife: 'নতুন জায়গার খোঁজ দিতে: **"There is a good hotel near the bus stand. The hotel is opposite the bank. My cousin has a shop there too."**',
      revision: [
        'শুধু অস্তিত্ব — there is / are।',
        'কার আছে — have / has।',
        'চেনা জিনিস কোথায় — is / are।',
        'a / some থাকলে there is; the / my থাকলে is।',
      ],
      items: [
        q('mcq', 1, 'there.ache_choice', { prompt: { bn: '"কাকার একটা দোকান আছে।" — কোনটি?' }, options: ['There is my uncle a shop.', 'My uncle has a shop.', 'My uncle is a shop.'], answer: 1, whyWrong: ['অর্থহীন।', null, 'এর মানে কাকাই দোকান!'] }, 'কার — has।'),
        q('mcq', 1, 'there.ache_choice', { prompt: { bn: '"শহরে একটা হাসপাতাল আছে।" — কোনটি?' }, options: ['There is a hospital in the town.', 'The town has hospital is.', 'A hospital has in the town.'], answer: 0, whyWrong: [null, 'গঠন ভুল।', 'has-এর ভুল ব্যবহার।'] }, 'অস্তিত্ব — there is।'),
        q('mcq', 2, 'there.ache_choice', { prompt: { bn: '"ব্যাংকটা স্টেশনের কাছে।" (শ্রোতা ব্যাংকটা চেনে) — কোনটি?' }, options: ['There is the bank near the station.', 'The bank is near the station.', 'The bank has near the station.'], answer: 1, whyWrong: ['চেনা জিনিসে there is নয়।', null, 'has নয়, is।'] }, 'চেনা জিনিসের জায়গা — is।'),
        q('mcq', 2, 'there.ache_choice', { prompt: { bn: '"মা বাড়িতে নেই।" — কোনটি?' }, options: ['There is no mother at home.', 'Mother is not at home.', 'Mother has not at home.'], answer: 1, whyWrong: ['চেনা মানুষ — is not।', null, 'has নয়।'] }, 'চেনা মানুষ — is not।'),
        q('mcq', 3, 'there.ache_choice', { prompt: { bn: '"তোমার বইটা টেবিলে আছে।" — সবচেয়ে স্বাভাবিক কোনটি?' }, options: ['There is your book on the table.', 'Your book is on the table.', 'You have book on the table.'], answer: 1, whyWrong: ['চেনা জিনিসে there is অস্বাভাবিক।', null, 'অর্থ বদলে যায়, a-ও নেই।'] }, 'চেনা জিনিস — is।'),
        q('mcq', 3, 'there.ache_choice', { prompt: { bn: '"আমার কোনো গাড়ি নেই।" — কোনটি?' }, options: ['There is no my car.', 'I don\'t have a car.', 'My car is not.'], answer: 1, whyWrong: ['গঠন ভুল।', null, 'অর্থ অস্পষ্ট।'] }, 'মালিকানা — don\'t have।'),
        q('fill', 1, 'there.ache_choice', { prompt: { en: 'I ___ two cows.', bn: '"আমার দুটো গরু আছে।"' }, accept: ['have'] }, 'মালিকানা — have।'),
        q('fill', 2, 'there.ache_choice', { prompt: { en: 'Your keys ___ on the table.', bn: '"তোমার চাবিগুলো টেবিলে আছে।"' }, accept: ['are'] }, 'চেনা জিনিস, বহুবচন — are।'),
        q('error', 2, 'there.ache_choice', { prompt: TAP, segments: ['There is', 'my two brothers', 'in Kolkata.'], wrong: 0, fix: 'My two brothers are' }, 'চেনা মানুষ — are দিয়ে জায়গা।'),
        q('error', 3, 'there.ache_choice', { prompt: TAP, segments: ['My aunt', 'there is', 'a tailoring shop.'], wrong: 1, fix: 'has' }, 'কার — has।'),
        q('correct', 2, 'there.ache_choice', { prompt: { en: 'There is the post office opposite the school.', bn: 'বাক্যটি স্বাভাবিক করে লেখো (পোস্ট অফিসটা চেনা)।' }, accept: ['The post office is opposite the school.'] }, 'চেনা জিনিস — is।'),
        q('translate', 2, 'there.ache_choice', { prompt: { bn: 'আমাদের পাড়ায় একটা লাইব্রেরি আছে।' }, accept: ['There is a library in our locality.', 'There is a library in our neighbourhood.', 'There is a library in our neighborhood.', 'There is a library in our area.', 'There is a library in our para.', 'Our locality has a library.', 'Our neighbourhood has a library.', 'Our area has a library.'] }, 'অস্তিত্ব — there is।'),
        q('translate', 3, 'there.ache_choice', { prompt: { bn: 'কাকার একটা দোকান আছে, দোকানটা বাজারে।' }, accept: ['My uncle has a shop and the shop is in the market.', 'My uncle has a shop; the shop is in the market.', 'My uncle has a shop and it is in the market.', 'My uncle has a shop in the market.'] }, 'কার — has; চেনা দোকান কোথায় — is।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: '"It" for weather, time, date and distance', bn: 'আবহাওয়া, সময়, তারিখ ও দূরত্বে "It"' },
      minutes: 10,
      concepts: ['it.empty_subject'],
      learn: 'ইংরেজি বাক্যে কর্তা ছাড়া চলে না। কিন্তু "বৃষ্টি হচ্ছে", "দশটা বাজে", "আজ সোমবার", "স্টেশন দু\'কিলোমিটার" — এখানে আসল কর্তা কে? কেউ না। তাই ইংরেজি একটা **ফাঁকা কর্তা "It"** বসায়: **It** is raining. **It** is ten o\'clock. **It** is Monday today. **It** is two kilometres to the station. এই it-এর কোনো অর্থ নেই — শুধু জায়গা ভরায়।',
      why: '"Raining now", "Is very hot today", "Today Monday" — বাংলায় কর্তা ছাড়া বাক্য চলে বলে এই ভুলগুলো হয়। আবার অনেকে লেখে "Today is raining" বা "The weather is raining" — আবহাওয়ার নিয়মটা না জানলে। চিঠির শুরু, ডায়েরি, রোজকার কথা — সময় আর আবহাওয়ার বাক্য সবখানে লাগে।',
      concept: `**কর্তা খুঁজে না পেলে — It:**
| বাংলা | ইংরেজি |
|---|---|
| বৃষ্টি হচ্ছে। | **It** is raining. |
| আজ খুব গরম। | **It** is very hot today. |
| এখন দশটা বাজে। | **It** is ten o'clock. |
| আজ সোমবার। | **It** is Monday today. / Today is Monday. |
| আজ ১৫ আগস্ট। | **It** is 15 August today. |
| স্টেশন এখান থেকে দু'কিলোমিটার। | **It** is two kilometres from here to the station. |
| অন্ধকার হয়ে আসছে। | **It** is getting dark. |`,
      explain: `**আবহাওয়ার ক্রিয়া — কর্তা সবসময় it:**
- **It** rains a lot in July. (July rains a lot ✗)
- **It** snowed in Darjeeling last night.
- **It** is cloudy / windy / foggy / cold.
- Today is raining ✗ · The weather is raining ✗

**সময় জিজ্ঞেস ও বলা:**
- What time **is it**? — **It is** half past six.
- **It is** late. Let's go. (দেরি হয়ে গেছে)
- **It was** midnight when he came.

**দূরত্ব:**
- How far **is it** from here to Bolpur? — **It is** about 150 kilometres.

**দিন ও তারিখ:** It is Sunday. / Today is Sunday. — দুটোই ঠিক, কারণ today নিজেই একটা বিশেষ্য।

**it বনাম there:**
| বাক্য | কেন |
|---|---|
| **It** is raining. | আবহাওয়া — ফাঁকা কর্তা |
| **There** is a lot of rain this year. | বৃষ্টি জিনিসটার অস্তিত্ব |
| **It** is foggy. | অবস্থা |
| **There** is fog on the road. | কুয়াশা আছে |

**মনে রাখার উপায়:** বাংলা বাক্যটা পড়ে দেখো কাজটা কে করছে। "কে / কী" খুঁজে না পেলে, আর বিষয়টা আবহাওয়া, সময়, তারিখ বা দূরত্ব হলে — বাক্য শুরু করো **It** দিয়ে।

**পরীক্ষার ফাঁদ:** "Is very cold today." — কর্তা নেই: **It is very cold today.**`,
      rules: [
        { formula: 'It + is / was + weather / time / date / distance', note: 'কর্তা না থাকলে ফাঁকা কর্তা It।' },
        { formula: 'It rains / It is raining (not: Today is raining)', note: 'আবহাওয়ার ক্রিয়ার কর্তা সবসময় it।' },
      ],
      examples: [
        ex('বৃষ্টি হচ্ছে।', 'It is raining.', 'আবহাওয়া — it।'),
        ex('আজ খুব গরম।', 'It is very hot today.', 'কর্তা নেই বাংলায় — it।'),
        ex('এখন সাড়ে ছ\'টা বাজে।', 'It is half past six.', 'সময় — it।'),
        ex('আজ ১৫ আগস্ট।', 'It is 15 August today.', 'তারিখ — it।'),
        ex('এখান থেকে বোলপুর প্রায় দেড়শো কিলোমিটার।', 'It is about 150 kilometres from here to Bolpur.', 'দূরত্ব — it।'),
        ex('অন্ধকার হয়ে আসছে।', 'It is getting dark.', 'অবস্থার বদল — it।'),
      ],
      translate: [
        { bn: 'আজ খুব গরম।', en: 'It is very hot today.', literal: 'Today very hot.', note: 'কর্তা it, ক্রিয়া is।' },
        { bn: 'জুলাই মাসে খুব বৃষ্টি হয়।', en: 'It rains a lot in July.', literal: 'July rains a lot.', note: 'আবহাওয়ার কর্তা it।' },
        { bn: 'এখন কটা বাজে?', en: 'What time is it?' },
        { bn: 'দেরি হয়ে গেছে, চলো যাই।', en: 'It is late. Let\'s go.' },
      ],
      rightWrong: [
        { wrong: 'Is very cold today.', right: 'It is very cold today.', why: 'কর্তা লাগবে — it।' },
        { wrong: 'Today is raining.', right: 'It is raining today.', why: 'আবহাওয়ার ক্রিয়ার কর্তা it।' },
        { wrong: 'What time it is?', right: 'What time is it?', why: 'প্রশ্নে is সামনে।' },
      ],
      mistakes: [
        { title: 'কর্তা বাদ দেওয়া', body: '**Raining heavily. Very late now.** ভুল — ইংরেজিতে কর্তা চাই: **It is raining heavily. It is very late now.**' },
        { title: 'Today / weather-কে কর্তা করা', body: '**Today is raining. The weather is raining.** ভুল — দিন বা আবহাওয়া নিজে বৃষ্টি করে না: **It is raining today.**' },
      ],
      realLife: 'চিঠি বা ডায়েরির শুরু: **"It is Sunday today. It is cloudy and it is getting cold. It is only five o\'clock, but it is already dark."**',
      revision: [
        'আবহাওয়া, সময়, তারিখ, দূরত্ব — কর্তা it।',
        'It is raining (Today is raining নয়)।',
        'What time is it? — প্রশ্নে is সামনে।',
        'বাংলায় কর্তা না থাকলেও ইংরেজিতে it বসাও।',
      ],
      items: [
        q('mcq', 1, 'it.empty_subject', { prompt: { bn: '"বৃষ্টি হচ্ছে।" — কোনটি?' }, options: ['Raining.', 'It is raining.', 'Rain is raining.'], answer: 1, whyWrong: ['কর্তা ও ক্রিয়া নেই।', null, 'অর্থহীন।'] }, 'আবহাওয়া — it।'),
        q('mcq', 1, 'it.empty_subject', { prompt: { bn: '"আজ খুব গরম।" — কোনটি?' }, options: ['Is very hot today.', 'Today very hot.', 'It is very hot today.'], answer: 2, whyWrong: ['কর্তা নেই।', 'ক্রিয়া নেই।', null] }, 'কর্তা it, ক্রিয়া is।'),
        q('mcq', 2, 'it.empty_subject', { prompt: { bn: '"এখন কটা বাজে?" — কোনটি?' }, options: ['What time it is?', 'What time is it?', 'What is time?'], answer: 1, whyWrong: ['প্রশ্নে is সামনে।', null, 'অসম্পূর্ণ।'] }, 'প্রশ্নে is সামনে।'),
        q('mcq', 2, 'it.empty_subject', { prompt: { bn: '"জুলাই মাসে খুব বৃষ্টি হয়।" — কোনটি?' }, options: ['July rains a lot.', 'It rains a lot in July.', 'In July is raining a lot.'], answer: 1, whyWrong: ['মাস নিজে বৃষ্টি করে না।', null, 'কর্তা নেই।'] }, 'আবহাওয়ার কর্তা it।'),
        q('mcq', 3, 'it.empty_subject', { prompt: { bn: 'কোন বাক্যটি ভুল?' }, options: ['It is foggy today.', 'There is fog on the road.', 'Today is foggying.'], answer: 2, whyWrong: ['ঠিক আছে।', 'ঠিক আছে।', null] }, 'foggy বিশেষণ — It is foggy।'),
        q('mcq', 3, 'it.empty_subject', { prompt: { en: '___ is about 150 kilometres from here to Bolpur.', bn: 'ঠিক শব্দ বাছো।' }, options: ['There', 'It', 'This way'], answer: 1, whyWrong: ['দূরত্বে it।', null, 'অস্বাভাবিক।'] }, 'দূরত্ব — it।'),
        q('fill', 1, 'it.empty_subject', { prompt: { en: '___ is ten o\'clock.', bn: '"এখন দশটা বাজে।"' }, accept: ['It'] }, 'সময় — it।'),
        q('fill', 2, 'it.empty_subject', { prompt: { en: 'It is getting ___.', bn: '"অন্ধকার হয়ে আসছে।"' }, accept: ['dark'] }, 'অবস্থা — it is getting dark।'),
        q('error', 2, 'it.empty_subject', { prompt: TAP, segments: ['Today', 'is raining', 'very heavily.'], wrong: 0, fix: 'It' }, 'আবহাওয়ার কর্তা it।'),
        q('error', 3, 'it.empty_subject', { prompt: TAP, segments: ['Hurry up!', 'Is already late,', 'the train will leave.'], wrong: 1, fix: 'It is already late,' }, 'কর্তা it লাগবে।'),
        q('correct', 2, 'it.empty_subject', { prompt: { en: 'Is very cold in Darjeeling.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['It is very cold in Darjeeling.'] }, 'কর্তা it।'),
        q('translate', 2, 'it.empty_subject', { prompt: { bn: 'আজ সোমবার।' }, accept: ['It is Monday today.', 'Today is Monday.', 'It is Monday.', 'It\'s Monday today.'] }, 'দিন — It is / Today is।'),
        q('translate', 3, 'it.empty_subject', { prompt: { bn: 'দেরি হয়ে গেছে, চলো বাড়ি যাই।' }, accept: ['It is late, let\'s go home.', 'It is getting late, let\'s go home.', 'It is already late, let\'s go home.', 'It has become late, let\'s go home.', 'It is very late, let\'s go home.'] }, 'দেরি — It is late।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'It is + adjective + to …; It takes … to …', bn: 'It is + বিশেষণ + to …; It takes … to …' },
      minutes: 12,
      concepts: ['it.adj_to'],
      learn: 'লম্বা কর্তা বাক্যের শুরুতে ভারী লাগে: "To learn English is easy." তাই ইংরেজি শুরুতে **It** বসায় আর আসল কর্তাটা পেছনে পাঠায়: **It is easy to learn English.** (ইংরেজি শেখা সহজ।) একইভাবে সময় লাগা — বাংলার "**…যেতে এক ঘণ্টা লাগে**" → **It takes an hour to reach** Howrah. আর "আমার এক ঘণ্টা লাগে" → **It takes me an hour** to…',
      why: 'রচনা ও চিঠিতে মত দেওয়ার সবচেয়ে প্রচলিত ছাঁচ: "It is important to save water. It is necessary to educate girls. It is difficult to find a job." আবার "আমার যেতে এক ঘণ্টা লাগে" থেকে ছাত্রছাত্রীরা লেখে "I take one hour to go" বা "My one hour takes" — ভুল বা অস্বাভাবিক। ইন্টারভিউতে "How long does it take you to reach office?" প্রশ্নটাও খুব চেনা।',
      concept: `**১. It is + বিশেষণ + to + V1:**
| বাংলা | ইংরেজি |
|---|---|
| ইংরেজি শেখা সহজ। | **It is easy to learn** English. |
| জল বাঁচানো জরুরি। | **It is important to save** water. |
| এখানে চাকরি পাওয়া কঠিন। | **It is difficult to get** a job here. |
| তোমার সঙ্গে দেখা হয়ে ভালো লাগল। | **It is nice to meet** you. |

**২. It takes + (কাকে) + সময় + to + V1:**
| বাংলা | ইংরেজি |
|---|---|
| হাওড়া যেতে এক ঘণ্টা লাগে। | **It takes an hour to reach** Howrah. |
| আমার তৈরি হতে দশ মিনিট লাগে। | **It takes me ten minutes to get** ready. |`,
      explain: `**কোন বিশেষণ বেশি আসে:** easy, difficult, hard, important, necessary, possible, impossible, dangerous, good, nice, wrong।

**কার জন্য — for + কর্তা:**
- **It is difficult for me to** wake up early. (আমার পক্ষে ভোরে ওঠা কঠিন)
- **It is necessary for every citizen to** vote.

**না-বাচক ও প্রশ্ন:**
- **It is not easy to** forgive. / **Is it possible to** finish today?

**It takes — কাল বদলায়:**
- **It took** us three hours **to reach** Digha. (অতীত)
- **It will take** two days **to repair** the road.
- **How long does it take to** get there? (যেতে কতক্ষণ লাগে?)
- **How long did it take you to** finish? (তোমার কতক্ষণ লেগেছিল?)

**ক্রম ভুলো না:** It takes **me** an hour — কাকে আগে, সময় পরে। (It takes an hour me ✗)

**কর্তা দিয়েও বলা যায়, কিন্তু ভারী:** To learn English is easy / Learning English is easy — ঠিক, তবে It is easy to learn English বেশি স্বাভাবিক।

**মনে রাখার উপায়:** বাংলায় "…করা সহজ / কঠিন / জরুরি" → It is + বিশেষণ + to + V1; "…করতে সময় লাগে" → It takes + সময় + to + V1।

**পরীক্ষার ফাঁদ:** "It is important save water." — to বাদ যায় না: **It is important to save water.**`,
      rules: [
        { formula: 'It is + adjective (+ for someone) + to + V1', note: '"…করা সহজ / কঠিন / জরুরি"।' },
        { formula: 'It takes (+ someone) + time + to + V1', note: '"…করতে সময় লাগে"; কাল অনুযায়ী takes / took / will take।' },
      ],
      examples: [
        ex('ইংরেজি শেখা সহজ।', 'It is easy to learn English.', 'It is + বিশেষণ + to + V1।'),
        ex('জল বাঁচানো জরুরি।', 'It is important to save water.', 'রচনার প্রিয় ছাঁচ।'),
        ex('আমার পক্ষে ভোরে ওঠা কঠিন।', 'It is difficult for me to wake up early.', 'কার জন্য — for me।'),
        ex('হাওড়া যেতে এক ঘণ্টা লাগে।', 'It takes an hour to reach Howrah.', 'সময় লাগা — it takes।'),
        ex('দিঘা পৌঁছতে আমাদের তিন ঘণ্টা লেগেছিল।', 'It took us three hours to reach Digha.', 'অতীত — took।'),
        ex('অফিস যেতে তোমার কতক্ষণ লাগে?', 'How long does it take you to reach the office?', 'প্রশ্নে does it take।'),
      ],
      translate: [
        { bn: 'জল বাঁচানো জরুরি।', en: 'It is important to save water.', literal: 'Water saving important.', note: 'It is + বিশেষণ + to।' },
        { bn: 'আমার তৈরি হতে দশ মিনিট লাগে।', en: 'It takes me ten minutes to get ready.', literal: 'My ready takes ten minutes.', note: 'কাকে আগে, সময় পরে।' },
        { bn: 'এখানে চাকরি পাওয়া কঠিন।', en: 'It is difficult to get a job here.' },
        { bn: 'রাস্তা সারাতে দু\'দিন লাগবে।', en: 'It will take two days to repair the road.' },
      ],
      rightWrong: [
        { wrong: 'It is important save water.', right: 'It is important to save water.', why: 'বিশেষণের পরে to + V1।' },
        { wrong: 'I take one hour to go to office.', right: 'It takes me one hour to go to the office.', why: 'সময় লাগা — It takes me…।' },
        { wrong: 'It takes an hour me to get ready.', right: 'It takes me an hour to get ready.', why: 'কাকে আগে, সময় পরে।' },
      ],
      mistakes: [
        { title: 'to বাদ দেওয়া', body: '**It is necessary educate girls.** ভুল — বিশেষণের পরে **to**: **It is necessary to educate girls.**' },
        { title: '"আমার সময় লাগে" আক্ষরিক', body: '**My one hour takes. I am taking one hour.** ভুল — **It takes me an hour।**' },
      ],
      realLife: 'রচনার মত-অনুচ্ছেদে: **"It is necessary to plant more trees. It is not easy to change habits, but it takes only a few minutes a day to save electricity."**',
      revision: [
        '"…করা সহজ / কঠিন" — It is + বিশেষণ + to + V1।',
        'কার জন্য — for me / for everyone।',
        '"…করতে সময় লাগে" — It takes (me) + সময় + to + V1।',
        'অতীতে took, ভবিষ্যতে will take।',
      ],
      items: [
        q('mcq', 1, 'it.adj_to', { prompt: { bn: '"জল বাঁচানো জরুরি।" — কোনটি?' }, options: ['It is important save water.', 'It is important to save water.', 'Is important to save water.'], answer: 1, whyWrong: ['to নেই।', null, 'কর্তা it নেই।'] }, 'It is + বিশেষণ + to + V1।'),
        q('mcq', 1, 'it.adj_to', { prompt: { bn: '"হাওড়া যেতে এক ঘণ্টা লাগে।" — কোনটি?' }, options: ['It takes an hour to reach Howrah.', 'Howrah takes an hour.', 'An hour is taking Howrah.'], answer: 0, whyWrong: [null, 'অর্থ অস্পষ্ট।', 'অর্থহীন।'] }, 'সময় লাগা — It takes।'),
        q('mcq', 2, 'it.adj_to', { prompt: { bn: '"আমার তৈরি হতে দশ মিনিট লাগে।" — কোনটি?' }, options: ['It takes ten minutes me to get ready.', 'It takes me ten minutes to get ready.', 'I take ten minutes for get ready.'], answer: 1, whyWrong: ['কাকে আগে, সময় পরে।', null, 'for get — ভুল।'] }, 'It takes me + সময় + to।'),
        q('mcq', 2, 'it.adj_to', { prompt: { bn: '"আমার পক্ষে ভোরে ওঠা কঠিন।" — কোনটি?' }, options: ['It is difficult for me to wake up early.', 'It is difficult me to wake up early.', 'For me is difficult wake up early.'], answer: 0, whyWrong: [null, 'for লাগে।', 'কর্তা it আর to নেই।'] }, 'কার জন্য — for me।'),
        q('mcq', 3, 'it.adj_to', { prompt: { en: 'It ___ us three hours to reach Digha last Sunday.', bn: 'ঠিক রূপ বাছো।' }, options: ['takes', 'took', 'will take'], answer: 1, whyWrong: ['last Sunday — অতীত।', null, 'অতীতের ঘটনা।'] }, 'অতীত — took।'),
        q('mcq', 3, 'it.adj_to', { prompt: { bn: '"অফিস যেতে তোমার কতক্ষণ লাগে?" — কোনটি?' }, options: ['How long it takes you to reach the office?', 'How long does it take you to reach the office?', 'How long do you take it to reach the office?'], answer: 1, whyWrong: ['প্রশ্নে does লাগে।', null, 'গঠন ভুল।'] }, 'প্রশ্ন — How long does it take…?'),
        q('fill', 1, 'it.adj_to', { prompt: { en: 'It is easy ___ learn English.', bn: '"ইংরেজি শেখা সহজ।"' }, accept: ['to'] }, 'বিশেষণের পরে to।'),
        q('fill', 2, 'it.adj_to', { prompt: { en: 'It will ___ two days to repair the road.', bn: '"রাস্তা সারাতে দু\'দিন লাগবে।"' }, accept: ['take'] }, 'ভবিষ্যৎ — will take।'),
        q('error', 2, 'it.adj_to', { prompt: TAP, segments: ['It is necessary', 'educate', 'every girl.'], wrong: 1, fix: 'to educate' }, 'বিশেষণের পরে to + V1।'),
        q('error', 3, 'it.adj_to', { prompt: TAP, segments: ['It takes', 'an hour me', 'to cook lunch.'], wrong: 1, fix: 'me an hour' }, 'কাকে আগে, সময় পরে।'),
        q('correct', 2, 'it.adj_to', { prompt: { en: 'I take one hour to reach the office.', bn: 'স্বাভাবিক ইংরেজিতে লেখো ("অফিস পৌঁছতে আমার এক ঘণ্টা লাগে")।' }, accept: ['It takes me one hour to reach the office.', 'It takes me an hour to reach the office.', 'It takes me one hour to get to the office.', 'It takes me an hour to get to the office.'] }, 'It takes me + সময় + to।'),
        q('translate', 2, 'it.adj_to', { prompt: { bn: 'এখানে চাকরি পাওয়া কঠিন।' }, accept: ['It is difficult to get a job here.', 'It is hard to get a job here.', 'It is difficult to find a job here.', 'It is hard to find a job here.', 'Getting a job here is difficult.', 'Finding a job here is difficult.', 'Getting a job here is hard.', 'Finding a job here is hard.'] }, 'It is + বিশেষণ + to + V1।'),
        q('translate', 3, 'it.adj_to', { prompt: { bn: 'দিঘা পৌঁছতে আমাদের তিন ঘণ্টা লেগেছিল।' }, accept: ['It took us three hours to reach Digha.', 'It took us 3 hours to reach Digha.', 'It took us three hours to get to Digha.', 'It took us 3 hours to get to Digha.', 'We took three hours to reach Digha.', 'We took 3 hours to reach Digha.'] }, 'অতীত — It took us…।'),
      ],
    }),
  ],
};
