'use strict';

/**
 * L3-06 WH Questions. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: WH word + yes / no question order (what, where, when, why, how), who / whom / whose / which,
 * how much / many / long / often / far / old, subject questions without do (Who called you?), and indirect
 * questions (Do you know where he lives?). Builds on L3-05 (yes / no questions).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-06-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-06',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'WH প্রশ্ন: WH শব্দ + হ্যাঁ / না প্রশ্নের ক্রম (Where do you live?), who / whom / whose / which, how much / many / long / often, কর্তা নিয়ে প্রশ্নে do লাগে না (Who called you?), আর পরোক্ষ প্রশ্নে ক্রম আবার সোজা (Do you know where he lives?)।',
    en: 'WH questions: WH word + question order, who / whom / whose / which, how + word, subject questions and indirect questions.',
  },
  prerequisites: ['L3-05'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'What, where, when, why, how', bn: 'কী, কোথায়, কখন, কেন, কীভাবে' },
      minutes: 12,
      concepts: ['wh.basic_order'],
      learn: 'WH প্রশ্ন মানে যে প্রশ্নের উত্তর "হ্যাঁ / না" নয়, একটা তথ্য: **What** (কী), **Where** (কোথায়), **When** (কখন), **Why** (কেন), **How** (কীভাবে / কেমন)। গঠন খুব সহজ — আগের অংশে শেখা হ্যাঁ / না প্রশ্নের **সামনে WH শব্দটা বসিয়ে দাও**: Do you live in Asansol? → **Where** do you live? Is he crying? → **Why** is he crying?',
      why: 'অফিসে, ব্যাংকে, স্টেশনে, ইন্টারভিউতে প্রায় সব প্রশ্নই WH প্রশ্ন: "Where is the counter? When does the train leave? What is your name?" বাংলায় "কোথায়" বাক্যের মাঝখানে বসে ("তুমি কোথায় থাকো?"), তাই বাঙালি ছাত্রছাত্রীরা লেখে "You live where?" বা "Where you live?" — দুটোই ভুল। পরীক্ষায় রূপান্তর ও অনুবাদে এই ক্রম বারবার আসে।',
      concept: `বাংলা: "তুমি **কোথায়** থাকো?" — কোথায় মাঝখানে।

ইংরেজি — দুই ধাপে:
1. হ্যাঁ / না প্রশ্ন বানাও: **Do you live** in Asansol?
2. যে তথ্য জানতে চাও তার জায়গাটা মুছে, **WH শব্দ সামনে** বসাও: **Where do you live?**

| WH | অর্থ | উত্তরে আসে |
|---|---|---|
| What | কী | জিনিস, কাজ |
| Where | কোথায় | জায়গা |
| When | কখন | সময় |
| Why | কেন | কারণ (because …) |
| How | কীভাবে / কেমন | উপায়, অবস্থা |`,
      explain: `**ছাঁচ:** WH + সাহায্যকারী + কর্তা + মূল ক্রিয়া …?

| হ্যাঁ / না প্রশ্ন | WH প্রশ্ন |
|---|---|
| Is he crying? | **Why** is he crying? |
| Are you going? | **Where** are you going? |
| Does the train leave? | **When** does the train leave? |
| Did you come here? | **How** did you come here? |
| Can I help you? | **How** can I help you? |
| Have you eaten? | **What** have you eaten? |
| Will they arrive? | **When** will they arrive? |

**সাহায্যকারী না থাকলে** do / does / did আনতেই হবে — হ্যাঁ / না প্রশ্নের মতোই:
- Where **do** you work? (Where you work ✗)
- What **does** she want? (What she wants ✗)
- When **did** they leave? (When they left ✗ / When did they left ✗)

**be মূল ক্রিয়া হলে** do নয়: Where **is** the bank? What **is** your name? How **are** you?

**What + do:** "কী করো?" → **What do you do?** (পেশা জিজ্ঞেস করা); "কী করছ?" → **What are you doing?**

**মনে রাখার উপায়:** WH শব্দ সামনে বসলেও বাকিটা হুবহু হ্যাঁ / না প্রশ্ন। তাই আগে মনে মনে "Do you live…?" বানাও, তারপর সামনে Where লাগাও।

**পরীক্ষার ফাঁদ:** "Why you are late?" — WH-এর পরেও ক্রম বদলাতে হয়: **Why are you late?**`,
      rules: [
        { formula: 'WH + helping verb + subject + main verb …?', note: 'হ্যাঁ / না প্রশ্নের সামনে WH শব্দ।' },
        { formula: 'WH + do / does / did + subject + V1 …?', note: 'সাহায্যকারী না থাকলে do-পরিবার, ক্রিয়া V1।' },
      ],
      examples: [
        ex('তুমি কোথায় থাকো?', 'Where do you live?', 'where-এর পরে do, তারপর you আর V1।'),
        ex('সে কাঁদছে কেন?', 'Why is he crying?', 'why-এর পরে is, তারপর কর্তা he।'),
        ex('ট্রেন কখন ছাড়ে?', 'When does the train leave?', 'একবচন — does।'),
        ex('তুমি এখানে কীভাবে এলে?', 'How did you come here?', 'অতীত — did + V1।'),
        ex('তোমার নাম কী?', 'What is your name?', 'be — do লাগে না।'),
        ex('তুমি কী করো?', 'What do you do?', 'পেশা জিজ্ঞেস করা।'),
      ],
      translate: [
        { bn: 'তুমি কোথায় থাকো?', en: 'Where do you live?', literal: 'You live where?', note: 'বাংলার মতো মাঝখানে নয়, WH সামনে।' },
        { bn: 'ওরা কখন পৌঁছবে?', en: 'When will they arrive?', note: 'will সামনে, WH তারও আগে।' },
        { bn: 'তুমি দেরি করলে কেন?', en: 'Why are you late?' },
        { bn: 'সে কী চায়?', en: 'What does she want?' },
      ],
      rightWrong: [
        { wrong: 'Where you live?', right: 'Where do you live?', why: 'সাহায্যকারী নেই, তাই do আনতে হবে।' },
        { wrong: 'Why you are late?', right: 'Why are you late?', why: 'WH-এর পরে সাহায্যকারী, তারপর কর্তা।' },
        { wrong: 'When did they left?', right: 'When did they leave?', why: 'did-এর পরে V1 বসে।' },
      ],
      mistakes: [
        { title: 'বাংলার মতো WH মাঝখানে', body: '"তুমি কোথায় যাচ্ছ?" → **You are going where?** — কথায় অবাক হয়ে বললে চলে, সাধারণ প্রশ্নে নয়। লেখো **Where are you going?**' },
        { title: 'WH-এর পরে ক্রম না বদলানো', body: '**What she wants? Why he is angry?** ✗ — WH দিলেই প্রশ্ন হয় না, সাহায্যকারীকে কর্তার আগে আনতে হয়: **What does she want? Why is he angry?**' },
      ],
      realLife: 'স্টেশনে খোঁজ নিতে: **"When does the next train to Howrah leave? Where is platform 4? How much is the ticket?"**',
      revision: [
        'WH + হ্যাঁ / না প্রশ্নের ক্রম।',
        'সাহায্যকারী না থাকলে do / does / did, ক্রিয়া V1।',
        'be থাকলে do নয়: Where is …?',
        'Why you are … ভুল; ঠিক হলো Why are you …',
      ],
      items: [
        q('mcq', 1, 'wh.basic_order', { prompt: { bn: '"তুমি কোথায় থাকো?" — কোনটি ঠিক?' }, options: ['Where you live?', 'Where do you live?', 'You live where?'], answer: 1, whyWrong: ['do নেই।', null, 'WH সামনে বসে।'] }, 'where-এর পরে do, তারপর you আর V1।'),
        q('mcq', 1, 'wh.basic_order', { prompt: { bn: '"তোমার নাম কী?" — কোনটি ঠিক?' }, options: ['What your name is?', 'What does your name?', 'What is your name?'], answer: 2, whyWrong: ['is কর্তার আগে।', 'be থাকলে do নয়।', null] }, 'be সামনে।'),
        q('mcq', 2, 'wh.basic_order', { prompt: { en: 'When ___ the train leave?', bn: 'ঠিক শব্দ বাছো।' }, options: ['do', 'does', 'is'], answer: 1, whyWrong: ['the train একবচন।', null, 'leave-এর সঙ্গে is নয়।'] }, 'একবচন — does।'),
        q('mcq', 2, 'wh.basic_order', { prompt: { bn: '"সে রেগে আছে কেন?" — কোনটি ঠিক?' }, options: ['Why he is angry?', 'Why is he angry?', 'Why does he angry?'], answer: 1, whyWrong: ['ক্রম বদলায়নি।', null, 'angry বিশেষণ, be লাগে।'] }, 'why-এর পরে is, তারপর কর্তা he।'),
        q('mcq', 3, 'wh.basic_order', { prompt: { bn: '"তুমি কী করো?" (পেশা) — কোনটি?' }, options: ['What are you doing?', 'What do you do?', 'What you do?'], answer: 1, whyWrong: ['এটা "এখন কী করছ?"।', null, 'do নেই।'] }, 'পেশা — What do you do?'),
        q('mcq', 3, 'wh.basic_order', { prompt: { bn: 'কোন প্রশ্নটি ঠিক?' }, options: ['How did you came here?', 'How you came here?', 'How did you come here?'], answer: 2, whyWrong: ['did-এর পরে V1 বসে।', 'did নেই।', null] }, 'did-এর পরে V1 বসে।'),
        q('fill', 1, 'wh.basic_order', { prompt: { en: '___ are you going?', bn: '"তুমি কোথায় যাচ্ছ?"' }, accept: ['Where'] }, 'কোথায় — where।'),
        q('fill', 2, 'wh.basic_order', { prompt: { en: 'What ___ she want?', bn: '"সে কী চায়?"' }, accept: ['does'] }, 'একবচন — does।'),
        q('error', 2, 'wh.basic_order', { prompt: TAP, segments: ['Why', 'you are', 'late today?'], wrong: 1, fix: 'are you' }, 'সাহায্যকারী কর্তার আগে।'),
        q('error', 3, 'wh.basic_order', { prompt: TAP, segments: ['When', 'did they', 'reached the station?'], wrong: 2, fix: 'reach the station?' }, 'did-এর পরে V1 বসে।'),
        q('correct', 2, 'wh.basic_order', { prompt: { en: 'Where you work?', bn: 'প্রশ্নটি ঠিক করে লেখো।' }, accept: ['Where do you work?'] }, 'do আনতে হবে।'),
        q('order', 2, 'wh.basic_order', { prompt: { bn: 'সাজিয়ে প্রশ্ন বানাও: "ওরা কখন পৌঁছবে?"' }, answer: ['When', 'will', 'they', 'arrive?'] }, 'WH + will + কর্তা + V1।'),
        q('translate', 3, 'wh.basic_order', { prompt: { bn: 'ট্রেন কখন ছাড়ে?' }, accept: ['When does the train leave?', 'When does the train start?', 'When does the train depart?', 'What time does the train leave?', 'What time does the train start?', 'What time does the train depart?'] }, 'when-এর পরে does, তারপর V1।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Who, whom, whose, which', bn: 'কে, কাকে, কার, কোনটা' },
      minutes: 12,
      concepts: ['wh.who_whose_which'],
      learn: 'মানুষ নিয়ে প্রশ্নে **Who** (কে), **Whom** (কাকে — লিখিত, আনুষ্ঠানিক), **Whose** (কার), আর কয়েকটার মধ্যে একটা বাছতে **Which** (কোনটা)। Whose আর Which-এর পরে সাধারণত একটা বিশেষ্য বসে: **Whose bag** is this? **Which bus** goes to Salt Lake? What = সাধারণ "কী", Which = নির্দিষ্ট কয়েকটার মধ্যে "কোনটা"।',
      why: 'বাংলায় "কে", "কাকে", "কার", "কোনটা" আলাদা শব্দ, তাই ভাবটা সহজ — কিন্তু ইংরেজিতে who / whom-এর তফাত আর whose-এর পরে বিশেষ্য বসানো নিয়ে ভুল হয়। আনুষ্ঠানিক চিঠিতে "To whom it may concern" আর রূপান্তরের প্রশ্নে whom লাগে। আবার "Who\'s bag?" লেখা খুব চেনা বানান ভুল।',
      concept: `| বাংলা | ইংরেজি | উদাহরণ |
|---|---|---|
| কে | Who | **Who** is that man? |
| কাকে | Whom / Who | **Whom** did you meet? (কথ্যে Who did you meet?) |
| কার | Whose + বিশেষ্য | **Whose** pen is this? |
| কোনটা / কোন | Which (+ বিশেষ্য) | **Which** colour do you like? |

**Whose ≠ Who's:** Who's = Who is। "কার বই?" → **Whose** book? (Who's book ✗)`,
      explain: `**Who / Whom — কর্তা না কর্ম?**
- উত্তরটা কর্মের জায়গায় বসলে (কাকে?) লিখিত ইংরেজিতে **Whom**: You met **Rahul**. → **Whom** did you meet?
- আজকের কথ্য ইংরেজিতে এখানেও **Who** চলে: Who did you meet? — দুটোই গ্রহণযোগ্য, পরীক্ষার আনুষ্ঠানিক লেখায় whom নিরাপদ।
- পদান্বয়ী অব্যয়ের পরে **সবসময় whom**: To **whom** did you give the letter? With **whom** do you live? (To who ✗)

**Whose:**
- Whose + বিশেষ্য + সাহায্যকারী + কর্তা …: **Whose bike** did you borrow?
- বিশেষ্য বাদ দিলেও চলে, যদি বোঝা যায়: This bag — **whose** is it?

**Which vs What:**
| প্রশ্ন | কেন |
|---|---|
| **What** is your favourite food? | খোলা প্রশ্ন, তালিকা নেই। |
| **Which** is better, tea or coffee? | দুটোর মধ্যে বাছাই। |
| **Which** platform does the train leave from? | কয়েকটা প্ল্যাটফর্মের মধ্যে একটা। |

**Which + of:** **Which of** these books is yours? (কোনটা — বহুবচনের দল থেকে একটা, তাই is)

**মনে রাখার উপায়:** প্রশ্নটা বাংলায় ভাবো। "কার?" শুনলেই whose আর তার পরে জিনিসের নাম; "কোনটা?" শুনলে চোখের সামনে বিকল্পগুলো ভাবো — বিকল্প থাকলে which।

**পরীক্ষার ফাঁদ:** "To who" ✗ → **To whom**; "Who's book" ✗ → **Whose book**।`,
      rules: [
        { formula: 'Whose + noun + helping verb + subject …? / Which + noun …?', note: 'whose ও which-এর পরে বিশেষ্য বসে।' },
        { formula: 'preposition + whom (to whom, with whom)', note: 'অব্যয়ের পরে সবসময় whom।' },
      ],
      examples: [
        ex('ওই লোকটা কে?', 'Who is that man?'),
        ex('তুমি কার সঙ্গে দেখা করলে?', 'Whom did you meet?', 'কথ্যে Who did you meet? — দুটোই চলে।'),
        ex('এটা কার পেন?', 'Whose pen is this?', 'whose + বিশেষ্য।'),
        ex('কোন বাস সল্টলেক যায়?', 'Which bus goes to Salt Lake?', 'which + বিশেষ্য।'),
        ex('চিঠিটা তুমি কাকে দিলে?', 'To whom did you give the letter?', 'অব্যয়ের পরে whom।'),
        ex('চা না কফি — কোনটা ভালো?', 'Which is better, tea or coffee?', 'দুটোর মধ্যে বাছাই।'),
      ],
      translate: [
        { bn: 'এটা কার ব্যাগ?', en: 'Whose bag is this?', literal: 'Who\'s bag is this?', note: 'Who\'s মানে Who is।' },
        { bn: 'তুমি কার সঙ্গে থাকো?', en: 'Whom do you live with?', note: 'অথবা With whom do you live? কথ্যে Who do you live with?' },
        { bn: 'কোন রংটা তোমার পছন্দ?', en: 'Which colour do you like?' },
        { bn: 'দরজায় কে?', en: 'Who is at the door?' },
      ],
      rightWrong: [
        { wrong: 'Who\'s bag is this?', right: 'Whose bag is this?', why: 'কার = whose; who\'s = who is।' },
        { wrong: 'To who did you give it?', right: 'To whom did you give it?', why: 'অব্যয়ের পরে whom।' },
        { wrong: 'Whose is this pen?', right: 'Whose pen is this?', why: 'স্বাভাবিক ক্রমে whose-এর ঠিক পরে বিশেষ্য।' },
      ],
      mistakes: [
        { title: 'Whose আর Who\'s গুলিয়ে ফেলা', body: 'উচ্চারণ এক, অর্থ আলাদা। **Who\'s coming?** (কে আসছে?) কিন্তু **Whose car is outside?** (বাইরে কার গাড়ি?)' },
        { title: 'Which-এর জায়গায় What', body: 'দুটো বিকল্প দেখিয়ে **What is better, this or that?** — বিকল্প থাকলে **Which** ভালো শোনায়।' },
      ],
      realLife: 'অফিসে ফাইল খুঁজতে: **"Whose file is this? Which table is Mr Sen\'s? To whom should I send the report?"**',
      revision: [
        'কে = who, কাকে = whom (কথ্যে who), কার = whose, কোনটা = which।',
        'অব্যয়ের পরে whom: to whom, with whom।',
        'whose / which-এর পরে বিশেষ্য।',
        'Whose (কার) আর Who\'s (কে + is) আলাদা।',
      ],
      items: [
        q('mcq', 1, 'wh.who_whose_which', { prompt: { bn: '"এটা কার পেন?" — কোনটি ঠিক?' }, options: ['Who\'s pen is this?', 'Whose pen is this?', 'Who pen is this?'], answer: 1, whyWrong: ['who\'s মানে who is।', null, 'কার = whose।'] }, 'whose + বিশেষ্য।'),
        q('mcq', 1, 'wh.who_whose_which', { prompt: { en: '___ is that man?', bn: '"ওই লোকটা কে?"' }, options: ['Who', 'Whose', 'Which'], answer: 0, whyWrong: [null, 'whose = কার।', 'বিকল্প নেই, মানুষ।'] }, 'কে = who।'),
        q('mcq', 2, 'wh.who_whose_which', { prompt: { en: 'To ___ did you give the letter?', bn: 'ঠিক শব্দ বাছো।' }, options: ['who', 'whom', 'whose'], answer: 1, whyWrong: ['অব্যয়ের পরে whom।', null, 'কার নয়, কাকে।'] }, 'অব্যয়ের পরে whom।'),
        q('mcq', 2, 'wh.who_whose_which', { prompt: { en: '___ is better, tea or coffee?', bn: 'ঠিক শব্দ বাছো।' }, options: ['What', 'Which', 'Who'], answer: 1, whyWrong: ['বিকল্প থাকলে which ভালো।', null, 'মানুষ নয়।'] }, 'দুটোর মধ্যে বাছাই — which।'),
        q('mcq', 3, 'wh.who_whose_which', { prompt: { bn: 'লিখিত আনুষ্ঠানিক ইংরেজিতে কোনটি সবচেয়ে ঠিক?' }, options: ['Who did you meet at the office?', 'Whom did you meet at the office?', 'Whose did you meet at the office?'], answer: 1, whyWrong: ['কথ্যে চলে, আনুষ্ঠানিক লেখায় whom।', null, 'কার নয়।'] }, 'কর্ম — whom।'),
        q('mcq', 3, 'wh.who_whose_which', { prompt: { en: 'Which of these books ___ yours?', bn: 'ঠিক শব্দ বাছো।' }, options: ['are', 'is', 'do'], answer: 1, whyWrong: ['প্রশ্ন একটা বই নিয়ে।', null, 'yours-এর আগে be।'] }, 'which of … = একটা — is।'),
        q('fill', 1, 'wh.who_whose_which', { prompt: { en: '___ bus goes to Salt Lake?', bn: '"কোন বাস সল্টলেক যায়?"' }, accept: ['Which'] }, 'কোন — which।'),
        q('fill', 2, 'wh.who_whose_which', { prompt: { en: 'With ___ do you live?', bn: '"তুমি কার সঙ্গে থাকো?"' }, accept: ['whom'] }, 'অব্যয়ের পরে whom।'),
        q('error', 2, 'wh.who_whose_which', { prompt: TAP, segments: ['Who\'s', 'car', 'is parked outside?'], wrong: 0, fix: 'Whose' }, 'কার = whose।'),
        q('error', 3, 'wh.who_whose_which', { prompt: TAP, segments: ['For who', 'did you buy', 'these flowers?'], wrong: 0, fix: 'For whom' }, 'অব্যয়ের পরে whom।'),
        q('correct', 2, 'wh.who_whose_which', { prompt: { en: 'Who\'s bag is this?', bn: 'প্রশ্নটি ঠিক করে লেখো।' }, accept: ['Whose bag is this?'] }, 'whose + বিশেষ্য।'),
        q('order', 2, 'wh.who_whose_which', { prompt: { bn: 'সাজিয়ে প্রশ্ন বানাও: "তুমি কার সাইকেল ধার নিয়েছিলে?"' }, answer: ['Whose', 'bicycle', 'did you', 'borrow?'] }, 'whose + বিশেষ্য + did + কর্তা + V1।'),
        q('translate', 3, 'wh.who_whose_which', { prompt: { bn: 'কোন রংটা তোমার পছন্দ?' }, accept: ['Which colour do you like?', 'Which color do you like?', 'Which colour do you prefer?', 'Which color do you prefer?', 'Which is your favourite colour?', 'Which is your favorite color?', 'Which colour is your favourite?', 'Which color is your favorite?'] }, 'which + বিশেষ্য।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'How much, how many, how long, how often', bn: 'কত দাম, কতগুলো, কতক্ষণ, কত বার' },
      minutes: 12,
      concepts: ['wh.how_phrases'],
      learn: '**How**-এর পরে একটা শব্দ বসিয়ে অনেক রকম প্রশ্ন হয়: **How much** (কত — দাম বা অগণনীয় পরিমাণ), **How many** (কতগুলো — গোনা যায় এমন), **How long** (কতক্ষণ / কত দিন), **How often** (কত ঘন ঘন), **How far** (কত দূর), **How old** (বয়স কত)। পুরো দলটা সামনে বসে, তারপর প্রশ্নের ক্রম: **How many brothers do you have?**',
      why: 'বাংলায় "কত" একটাই শব্দ — "কত দাম", "কত জন", "কত দিন", "কত দূর" — তাই ইংরেজিতে much / many / long / far বাছতে গিয়ে গুলিয়ে যায়। "How much students?" বা "How many money?" খুব চেনা ভুল। বাজারে, অফিসে, ফর্ম ভরতে, ইন্টারভিউতে ("How long have you worked there?") এই প্রশ্নগুলো রোজ লাগে।',
      concept: `বাংলার "কত" → ইংরেজিতে কোন শব্দ, তা নির্ভর করে **কী মাপছ** তার ওপর:

| বাংলা | ইংরেজি | মাপে |
|---|---|---|
| দাম কত? | How much | টাকা, অগণনীয় (water, rice) |
| কতগুলো / কত জন? | How many + বহুবচন | গোনা যায় (books, students) |
| কতক্ষণ / কত দিন? | How long | সময়ের দৈর্ঘ্য |
| কত বার / কত ঘন ঘন? | How often | পুনরাবৃত্তি |
| কত দূর? | How far | দূরত্ব |
| বয়স কত? | How old | বয়স |`,
      explain: `**How much / How many:**
- **How many** + বহুবচন বিশেষ্য: How many **students** are there? How many **books** did you buy?
- **How much** + অগণনীয় বিশেষ্য: How much **water** do you drink? How much **time** do we have?
- দাম: **How much** is this shirt? / **How much** does it cost? (How much cost ✗)

**How long:**
- How long **is** the film? (দৈর্ঘ্য)
- How long **have you lived** here? (কত দিন ধরে — present perfect, L2-04)
- How long **does it take** to reach Durgapur? (যেতে কতক্ষণ লাগে)

**How often:** উত্তরে আসে every day, twice a week, once a month — How often **do you visit** your village?

**How far:** How far **is** the station from here? (স্টেশন এখান থেকে কত দূর?)

**How old:** How old **are** you? (বয়স কত?) — How much old ✗; What is your age? চলে, কিন্তু How old সবচেয়ে স্বাভাবিক।

**ক্রম:** পুরো How-দল সামনে, তারপর সাহায্যকারী + কর্তা:
How many **brothers** | **do** | **you** | have?

**মনে রাখার উপায়:** গোনা যায় → many; গোনা যায় না বা টাকা → much। "কত দিন / কতক্ষণ" → long; "কত বার" → often।

**পরীক্ষার ফাঁদ:** How many **money** ✗ → How much money; How much **people** ✗ → How many people।`,
      rules: [
        { formula: 'How many + plural noun / How much + uncountable noun', note: 'গোনা যায় → many; না → much।' },
        { formula: 'How long / often / far / old + helping verb + subject …?', note: 'পুরো দল সামনে, তারপর প্রশ্নের ক্রম।' },
      ],
      examples: [
        ex('এই জামাটার দাম কত?', 'How much is this shirt?', 'দাম — how much।'),
        ex('তোমার কটা ভাই?', 'How many brothers do you have?', 'গোনা যায় — how many।'),
        ex('তুমি দিনে কত জল খাও?', 'How much water do you drink a day?', 'জল অগণনীয়।'),
        ex('তুমি এখানে কত দিন ধরে আছ?', 'How long have you lived here?', 'কত দিন ধরে — how long + present perfect।'),
        ex('তুমি কত ঘন ঘন গ্রামে যাও?', 'How often do you visit your village?'),
        ex('স্টেশন এখান থেকে কত দূর?', 'How far is the station from here?'),
      ],
      translate: [
        { bn: 'ক্লাসে কত জন ছাত্র আছে?', en: 'How many students are there in the class?', literal: 'How much students are in the class?', note: 'গোনা যায় — many; "আছে" → there are।' },
        { bn: 'এর দাম কত?', en: 'How much does it cost?', note: 'অথবা How much is it?' },
        { bn: 'তোমার বয়স কত?', en: 'How old are you?' },
        { bn: 'দুর্গাপুর যেতে কতক্ষণ লাগে?', en: 'How long does it take to reach Durgapur?' },
      ],
      rightWrong: [
        { wrong: 'How much students are there?', right: 'How many students are there?', why: 'ছাত্র গোনা যায় — many।' },
        { wrong: 'How many money do you need?', right: 'How much money do you need?', why: 'money অগণনীয় — much।' },
        { wrong: 'How much it costs?', right: 'How much does it cost?', why: 'সাহায্যকারী না থাকলে does + V1।' },
      ],
      mistakes: [
        { title: '"কত" মানেই how much', body: 'বাংলায় সব "কত"। ইংরেজিতে **How many people? How long? How far? How old?** — কী মাপছ দেখে শব্দ বাছো।' },
        { title: 'বয়স জিজ্ঞেস করতে How much', body: '**How much old are you?** ভুল — বয়স জিজ্ঞেস করতে লেখো **How old are you?**' },
      ],
      realLife: 'বাজারে আর অফিসে: **"How much are these tomatoes? How many copies do you need? How long will it take to process the form?"**',
      revision: [
        'How many + বহুবচন; How much + অগণনীয় বা দাম।',
        'How long = কতক্ষণ / কত দিন; How often = কত বার।',
        'How far = দূরত্ব; How old = বয়স।',
        'পুরো How-দল সামনে, তারপর প্রশ্নের ক্রম।',
      ],
      items: [
        q('mcq', 1, 'wh.how_phrases', { prompt: { en: '___ students are there in your class?', bn: 'ঠিক শব্দ বাছো।' }, options: ['How much', 'How many', 'How long'], answer: 1, whyWrong: ['ছাত্র গোনা যায়।', null, 'সময় নয়।'] }, 'গোনা যায় — many।'),
        q('mcq', 1, 'wh.how_phrases', { prompt: { bn: '"তোমার বয়স কত?" — কোনটি?' }, options: ['How much old are you?', 'How old are you?', 'How many years you are?'], answer: 1, whyWrong: ['বয়সে much নয়।', null, 'ক্রম ও গঠন ভুল।'] }, 'বয়স — how old।'),
        q('mcq', 2, 'wh.how_phrases', { prompt: { en: 'How ___ money do you need?', bn: 'ঠিক শব্দ বাছো।' }, options: ['many', 'much', 'often'], answer: 1, whyWrong: ['money অগণনীয়।', null, 'পুনরাবৃত্তি নয়।'] }, 'অগণনীয় — much।'),
        q('mcq', 2, 'wh.how_phrases', { prompt: { bn: '"তুমি কত ঘন ঘন সিনেমা দেখো?" — ঠিক শুরু কোনটি?' }, options: ['How long do you …', 'How often do you …', 'How much do you …'], answer: 1, whyWrong: ['এটা সময়ের দৈর্ঘ্য।', null, 'এটা পরিমাণ।'] }, 'কত বার — how often।'),
        q('mcq', 3, 'wh.how_phrases', { prompt: { bn: '"তুমি এখানে কত দিন ধরে কাজ করছ?" — কোনটি সবচেয়ে ঠিক?' }, options: ['How long do you work here?', 'How long have you worked here?', 'How much days you work here?'], answer: 1, whyWrong: ['"ধরে" — present perfect লাগে।', null, 'days গোনা যায়, আর ক্রম ভুল।'] }, 'কত দিন ধরে — how long আর present perfect।'),
        q('mcq', 3, 'wh.how_phrases', { prompt: { bn: 'কোন প্রশ্নটি ঠিক?' }, options: ['How much it costs?', 'How much does it cost?', 'How much does it costs?'], answer: 1, whyWrong: ['does নেই।', null, 'does-এর পরে V1 বসে।'] }, 'how much-এর পরে does, তারপর V1।'),
        q('fill', 1, 'wh.how_phrases', { prompt: { en: 'How ___ is the station from here?', bn: '"স্টেশন এখান থেকে কত দূর?"' }, accept: ['far'] }, 'দূরত্ব — how far।'),
        q('fill', 2, 'wh.how_phrases', { prompt: { en: 'How ___ does it take to reach Durgapur?', bn: '"দুর্গাপুর যেতে কতক্ষণ লাগে?"' }, accept: ['long'] }, 'কতক্ষণ — how long।'),
        q('error', 2, 'wh.how_phrases', { prompt: TAP, segments: ['How much', 'people', 'came to the meeting?'], wrong: 0, fix: 'How many' }, 'people গোনা যায়।'),
        q('error', 3, 'wh.how_phrases', { prompt: TAP, segments: ['How many', 'water', 'do you drink every day?'], wrong: 0, fix: 'How much' }, 'water অগণনীয়।'),
        q('correct', 2, 'wh.how_phrases', { prompt: { en: 'How much brothers do you have?', bn: 'প্রশ্নটি ঠিক করে লেখো।' }, accept: ['How many brothers do you have?', 'How many brothers have you got?'] }, 'গোনা যায় — many।'),
        q('order', 2, 'wh.how_phrases', { prompt: { bn: 'সাজিয়ে প্রশ্ন বানাও: "তুমি কত ঘন ঘন গ্রামে যাও?"' }, answer: ['How often', 'do you', 'visit', 'your village?'] }, 'how often + do + কর্তা + V1।'),
        q('translate', 3, 'wh.how_phrases', { prompt: { bn: 'ক্লাসে কত জন ছাত্র আছে?' }, accept: ['How many students are there in the class?', 'How many students are in the class?', 'How many students are there in the classroom?', 'How many students are in the classroom?', 'How many students does the class have?', 'How many students are there in class?'] }, 'how many + বহুবচন।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Subject questions and indirect questions', bn: 'কর্তা নিয়ে প্রশ্ন ও পরোক্ষ প্রশ্ন' },
      minutes: 14,
      concepts: ['wh.subject_question', 'wh.indirect_question'],
      learn: 'দুটো বিশেষ নিয়ম। **এক:** WH শব্দটা নিজেই কর্তা হলে (কে ফোন করল? কী ঘটল?) **do / does / did লাগে না**, ক্রমও বদলায় না: **Who called you?** **What happened?** **দুই:** প্রশ্নটা অন্য বাক্যের ভেতরে ঢুকলে (Do you know …? Tell me …) ভেতরের অংশ **সাধারণ বাক্যের ক্রমে** ফিরে যায়: Where does he live? → Do you know **where he lives**?',
      why: '"Who did call you?" আর "What did happen?" — বাঙালি ছাত্রছাত্রীরা do-এর নিয়ম শিখে সব জায়গায় লাগায়। আবার ভদ্র প্রশ্নে ("আপনি কি জানেন ব্যাংকটা কোথায়?") লেখে "Do you know where is the bank?" — যা খুব চেনা ভুল। পরোক্ষ প্রশ্ন অফিসের চিঠি, ইমেল আর narration (L4-02)-এর ভিত্তি, তাই এখনই ঠিক করে নেওয়া দরকার।',
      concept: `**কর্তা নিয়ে প্রশ্ন (subject question):**
Rina called you. — কে ফোন করল? উত্তর **Rina** = কর্তা।
→ **Who called you?** (Rina-র জায়গায় Who, বাকি সব একই)

**কর্ম নিয়ে প্রশ্ন (object question):**
You called Rina. — তুমি কাকে ফোন করলে? উত্তর **Rina** = কর্ম।
→ **Who / Whom did you call?** (did লাগে)

**পরোক্ষ প্রশ্ন:**
সরাসরি: Where **is the bank**?
ভদ্রভাবে: Could you tell me where **the bank is**? — ভেতরে সোজা ক্রম, প্রশ্নচিহ্ন বাইরের বাক্যের।`,
      explain: `**১. কর্তা নিয়ে প্রশ্ন — do নেই**

| প্রশ্ন | কেন |
|---|---|
| **Who lives** here? | Who = কর্তা; একবচনের মতো ক্রিয়া (lives)। |
| **What happened** yesterday? | What = কর্তা; did নয়। |
| **Which bus goes** to Esplanade? | Which bus = কর্তা। |
| **How many people came**? | How many people = কর্তা। |

তুলনা: **Who saw** you? (কে তোমাকে দেখল?) কিন্তু **Who did you see**? (তুমি কাকে দেখলে?) — অর্থ সম্পূর্ণ আলাদা!

**২. পরোক্ষ প্রশ্ন — ভেতরে সোজা ক্রম, do নেই**

| সরাসরি | পরোক্ষ |
|---|---|
| Where **does he live**? | Do you know where **he lives**? |
| What time **is it**? | Can you tell me what time **it is**? |
| Why **did she leave**? | I don't know why **she left**. |
| When **will the result come** out? | Please tell me when **the result will come** out. |

**হ্যাঁ / না প্রশ্ন ভেতরে ঢুকলে if / whether:**
Is he at home? → Do you know **if / whether he is** at home?

**বিরামচিহ্ন:** বাইরের অংশ প্রশ্ন হলে শেষে ?, বিবৃতি হলে ।: Can you tell me where it is**?** / I wonder where it is**.**

**মনে রাখার উপায়:** WH শব্দটা কি নিজেই কাজটা করছে? হ্যাঁ হলে do নয়। আর প্রশ্নটা অন্যের বাক্যের ভেতরে ঢুকলে সে আর প্রশ্ন নয় — তাই প্রশ্নের ক্রমও নয়।

**পরীক্ষার ফাঁদ:** "Do you know where is the post office?" ✗ → **Do you know where the post office is?**`,
      rules: [
        { formula: 'Who / What + verb …? (no do)', note: 'WH শব্দ কর্তা হলে do / does / did নয়।' },
        { formula: 'Do you know / Tell me + WH + subject + verb', note: 'পরোক্ষ প্রশ্নে ভেতরে সোজা ক্রম।' },
        { formula: 'Do you know if / whether + subject + verb', note: 'হ্যাঁ / না প্রশ্ন ভেতরে ঢুকলে if / whether।' },
      ],
      examples: [
        ex('কে তোমাকে ফোন করল?', 'Who called you?', 'Who কর্তা — did নয়।'),
        ex('কাল কী হয়েছিল?', 'What happened yesterday?', 'What কর্তা।'),
        ex('তুমি কাকে ফোন করলে?', 'Who did you call?', 'Who কর্ম — did লাগে।'),
        ex('আপনি কি জানেন ব্যাংকটা কোথায়?', 'Do you know where the bank is?', 'ভেতরে সোজা ক্রম।'),
        ex('আমি জানি না সে কেন চলে গেল।', 'I don\'t know why she left.', 'বিবৃতি — শেষে দাঁড়ি।'),
        ex('বলতে পারেন ও বাড়িতে আছে কিনা?', 'Can you tell me if he is at home?', 'হ্যাঁ / না → if।'),
      ],
      translate: [
        { bn: 'কে তোমাকে ফোন করল?', en: 'Who called you?', literal: 'Who did call you?', note: 'কর্তা নিয়ে প্রশ্নে did নয়।' },
        { bn: 'আপনি কি জানেন পোস্ট অফিসটা কোথায়?', en: 'Do you know where the post office is?', literal: 'Do you know where is the post office?', note: 'ভেতরে সোজা ক্রম।' },
        { bn: 'এখানে কে থাকে?', en: 'Who lives here?' },
        { bn: 'বলতে পারেন এখন কটা বাজে?', en: 'Can you tell me what time it is?' },
      ],
      rightWrong: [
        { wrong: 'Who did call you?', right: 'Who called you?', why: 'Who কর্তা — did লাগে না।' },
        { wrong: 'What did happen?', right: 'What happened?', why: 'What কর্তা।' },
        { wrong: 'Do you know where is the bank?', right: 'Do you know where the bank is?', why: 'পরোক্ষ প্রশ্নে ভেতরে সোজা ক্রম।' },
      ],
      mistakes: [
        { title: 'সব WH প্রশ্নে do বসানো', body: '**Who did break the glass?** ✗ → **Who broke the glass?** আগে দেখো — WH শব্দটা কি কাজটা করেছে? করলে do নয়।' },
        { title: 'পরোক্ষ প্রশ্নে প্রশ্নের ক্রম রেখে দেওয়া', body: '**Tell me what do you want.** ✗ → **Tell me what you want.** বাইরে যা-ই থাক, ভেতরের অংশ সাধারণ বাক্য।' },
      ],
      realLife: 'অচেনা কাউকে ভদ্রভাবে জিজ্ঞেস করতে: **"Excuse me, could you tell me where the passport office is? Do you know what time it opens?"**',
      revision: [
        'WH শব্দ কর্তা হলে do নয়: Who called? What happened?',
        'Who saw you? (কে তোমাকে দেখল) আর Who did you see? (তুমি কাকে দেখলে) আলাদা।',
        'পরোক্ষ প্রশ্নে ভেতরে সোজা ক্রম: where the bank is।',
        'হ্যাঁ / না প্রশ্ন ভেতরে → if / whether।',
      ],
      items: [
        q('mcq', 1, 'wh.subject_question', { prompt: { bn: '"কে তোমাকে ফোন করল?" — কোনটি?' }, options: ['Who did call you?', 'Who called you?', 'Who did you call?'], answer: 1, whyWrong: ['Who কর্তা — did নয়।', null, 'এর মানে "তুমি কাকে ফোন করলে?"।'] }, 'Who কর্তা — did নয়।'),
        q('mcq', 1, 'wh.subject_question', { prompt: { bn: '"কী হয়েছে?" — কোনটি?' }, options: ['What happened?', 'What did happen?', 'What did happened?'], answer: 0, whyWrong: [null, 'What কর্তা — did নয়।', 'did নয়, আর did + V2 তো ভুলই।'] }, 'What কর্তা।'),
        q('mcq', 2, 'wh.subject_question', { prompt: { bn: '"তুমি কাকে দেখলে?" — কোনটি?' }, options: ['Who saw you?', 'Who did you see?', 'Who you saw?'], answer: 1, whyWrong: ['এর মানে "কে তোমাকে দেখল?"।', null, 'কর্ম নিয়ে প্রশ্নে did লাগে।'] }, 'Who কর্ম — did লাগে।'),
        q('mcq', 2, 'wh.indirect_question', { prompt: { bn: '"আপনি কি জানেন ব্যাংকটা কোথায়?" — কোনটি?' }, options: ['Do you know where is the bank?', 'Do you know where the bank is?', 'Do you know where does the bank?'], answer: 1, whyWrong: ['ভেতরে সোজা ক্রম।', null, 'do নয়, ক্রম সোজা।'] }, 'ভেতরে সোজা ক্রম।'),
        q('mcq', 3, 'wh.indirect_question', { prompt: { en: 'Is the office open today?', bn: 'পরোক্ষ রূপ: "Can you tell me ___?"' }, options: ['is the office open today', 'if the office is open today', 'where the office is open today'], answer: 1, whyWrong: ['প্রশ্নের ক্রম থেকে গেছে।', null, 'where অর্থ বদলে দেয়।'] }, 'হ্যাঁ / না → if।'),
        q('mcq', 3, 'wh.indirect_question', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I don\'t know why did she leave.', 'I don\'t know why she left.', 'I don\'t know why she did leave?'], answer: 1, whyWrong: ['ভেতরে did নয়।', null, 'did নয়, আর এটা বিবৃতি।'] }, 'ভেতরে সোজা ক্রম, বিবৃতি।'),
        q('fill', 1, 'wh.subject_question', { prompt: { en: 'Who ___ here? (live)', bn: '"এখানে কে থাকে?"' }, accept: ['lives'] }, 'Who কর্তা — একবচনের মতো lives।'),
        q('fill', 2, 'wh.indirect_question', { prompt: { en: 'Do you know ___ he is at home?', bn: '"আপনি কি জানেন ও বাড়িতে আছে কিনা?"' }, accept: ['if', 'whether'] }, 'হ্যাঁ / না → if / whether।'),
        q('error', 2, 'wh.subject_question', { prompt: TAP, segments: ['Who', 'did break', 'the window?'], wrong: 1, fix: 'broke' }, 'Who কর্তা — did নয়।'),
        q('error', 3, 'wh.indirect_question', { prompt: TAP, segments: ['Please tell me', 'what time does', 'the bank open.'], wrong: 1, fix: 'what time' }, 'ভেতরে সোজা ক্রম: what time the bank opens।'),
        q('correct', 2, 'wh.indirect_question', { prompt: { en: 'Do you know where is the post office?', bn: 'প্রশ্নটি ঠিক করে লেখো।' }, accept: ['Do you know where the post office is?'] }, 'ভেতরে সোজা ক্রম।'),
        q('correct', 3, 'wh.indirect_question', { prompt: { en: 'Can you tell me what time is it?', bn: 'প্রশ্নটি ঠিক করে লেখো।' }, accept: ['Can you tell me what time it is?', 'Could you tell me what time it is?'] }, 'ভেতরে সোজা ক্রম।'),
        q('translate', 3, 'wh.subject_question', { prompt: { bn: 'কে তোমাকে এই খবরটা দিল?' }, accept: ['Who gave you this news?', 'Who gave this news to you?', 'Who told you this news?', 'Who told you this?', 'Who gave you the news?', 'Who told you the news?'] }, 'Who কর্তা — did নয়।'),
      ],
    }),
  ],
};
