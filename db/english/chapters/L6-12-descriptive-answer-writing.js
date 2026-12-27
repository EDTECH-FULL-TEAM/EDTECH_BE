'use strict';

/**
 * L6-12 Descriptive Answer Writing. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: how to answer any descriptive (written) question in English — reading the question (task words
 * such as describe / explain / discuss / compare, the topic, the limits); planning in under two minutes;
 * matching length to marks and the word limit, and dividing exam time; and presentation (paragraphs,
 * headings where allowed, underlining sparingly, neat corrections, leaving space).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-12-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L6-12',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বর্ণনামূলক উত্তর লেখা: প্রশ্নের কাজের শব্দ (describe, explain, discuss, compare) আর সীমা পড়া; দু মিনিটে পরিকল্পনা; নম্বর আর শব্দসীমা দেখে দৈর্ঘ্য আর সময় ভাগ; আর উপস্থাপনা — অনুচ্ছেদ, শিরোনাম, পরিচ্ছন্ন কাটাকাটি।',
    en: 'Descriptive answers: reading the question, planning, word limits and time, and presentation.',
  },
  prerequisites: ['L6-02', 'L6-09'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Reading the question', bn: 'প্রশ্ন পড়া — কাজের শব্দ আর সীমা' },
      minutes: 10,
      concepts: ['desc.question'],
      learn: 'প্রতিটা বর্ণনামূলক প্রশ্নের তিন অংশ: **কাজের শব্দ (task word)** — কী করতে হবে; **বিষয় (topic)** — কী নিয়ে; **সীমা (limits)** — কত শব্দ, কোন সময়কাল, কোন দিক। যেমন: "**Discuss** (কাজ) **the role of self-help groups** (বিষয়) **in rural West Bengal** (সীমা) **in about 150 words** (সীমা)।" চেনা কাজের শব্দ: **describe** (কেমন — বর্ণনা), **explain** (কেন / কীভাবে), **discuss** (বিভিন্ন দিক, পক্ষে-বিপক্ষে), **compare** (মিল আর পার্থক্য), **examine / analyse** (খুঁটিয়ে ভাগ করে দেখা), **suggest** (সমাধান)। প্রশ্নের এই শব্দগুলোয় দাগ দিয়ে তবে লেখা শুরু।',
      why: 'বর্ণনামূলক পরীক্ষায় (WBCS Mains, ব্যাংক PO descriptive, বোর্ড) সবচেয়ে বেশি নম্বর হারায় "প্রশ্নের উত্তর না দিয়ে বিষয়ের ওপর লেখা" — যেমন "explain why" প্রশ্নে শুধু বর্ণনা, বা "compare" প্রশ্নে দুটো আলাদা বিবরণ। কাজের শব্দ ঠিক পড়লে উত্তরের কাঠামো আপনা থেকে ঠিক হয়।',
      concept: `**কাজের শব্দ → উত্তরের ধাঁচ**

| কাজের শব্দ | কী চায় | উত্তরের কাঠামো |
|---|---|---|
| Describe | কেমন, কী ঘটে | বৈশিষ্ট্য / ধাপ ক্রমে |
| Explain | কেন / কীভাবে | কারণ → প্রক্রিয়া → ফল |
| Discuss | বিভিন্ন দিক | পক্ষ → বিপক্ষ → সিদ্ধান্ত |
| Compare | মিল আর পার্থক্য | মিল → পার্থক্য (পাশাপাশি) |
| Examine / Analyse | ভাগ করে খুঁটিয়ে দেখা | অংশ ধরে ধরে বিশ্লেষণ |
| Suggest | সমাধান / উপায় | বিন্দু ধরে প্রস্তাব |
| Outline | মূল বিন্দু সংক্ষেপে | ছোট, বিন্দুভিত্তিক |

**প্রশ্ন ভাঙার উদাহরণ**
| প্রশ্ন | কাজ | বিষয় | সীমা |
|---|---|---|---|
| Explain the causes of floods in North Bengal in about 120 words. | Explain (কারণ) | floods | North Bengal, 120 words |
| Compare life in a village and a city. | Compare | village vs city life | — (নম্বর দেখে) |
| Suggest three ways to reduce road accidents. | Suggest | road accidents | three ways |`,
      explain: `**"three ways" — ঠিক তিনটে:**
প্রশ্নে সংখ্যা থাকলে ঠিক সেই সংখ্যাই দাও। চারটে দিলে বাড়তি নম্বর নেই, দুটো দিলে কাটা।

**সীমার শব্দ — উপেক্ষা কোরো না:**
"in North Bengal" থাকলে সারা দেশের বন্যা নয়; "since 2010" থাকলে তার আগের ইতিহাস নয়।

**explain বনাম describe — চেনা ফাঁদ:**
- Describe a flood → কী দেখা যায়, কী ঘটে।
- Explain the causes of floods → কেন হয় — বৃষ্টি, পাহাড়ি নদী, বাঁধ, বন কাটা।
"explain" প্রশ্নে শুধু দুর্ভোগের বর্ণনা দিলে প্রশ্নের উত্তরই হয় না।

**compare — পাশাপাশি:**
প্রথমে গ্রামের পুরো বিবরণ, তারপর শহরের পুরো বিবরণ — দুর্বল। ভালো: বিষয় ধরে পাশাপাশি — "In a village, the air is clean, **whereas** in a city it is polluted."

প্রশ্নপত্র হাতে পেয়ে প্রথমে সব প্রশ্নের কাজের শব্দে গোল দাগ দাও — দু মিনিট লাগে, কিন্তু পুরো পরীক্ষায় ভুল প্রশ্নের উত্তর লেখার ঝুঁকি কমে যায়।

**মনে রাখার উপায়:** "কাজ-বিষয়-সীমা — তিনটে দাগ, তারপর লেখা।"

**পরীক্ষার ফাঁদ:** "Explain the causes of floods in North Bengal" প্রশ্নে বন্যার দুর্ভোগের লম্বা বর্ণনা — কাজের শব্দ "explain the causes", উত্তর কারণের তালিকা আর ব্যাখ্যা।`,
      rules: [
        { formula: 'Question = task word + topic + limits — underline all three', note: 'প্রশ্ন ভাঙো।' },
        { formula: 'describe = what · explain = why/how · discuss = sides · compare = similarities/differences · suggest = solutions', note: 'কাজের শব্দ।' },
      ],
      examples: [
        ex('উত্তরবঙ্গে বন্যার কারণ ব্যাখ্যা করো।', 'Explain the causes of floods in North Bengal.', 'explain — কেন।'),
        ex('গ্রাম আর শহরের জীবনের তুলনা করো।', 'Compare life in a village and a city.', 'compare — মনে রাখো।'),
        ex('পথ দুর্ঘটনা কমানোর তিনটে উপায় বলো।', 'Suggest three ways to reduce road accidents.', 'suggest — ঠিক তিনটে।'),
        ex('গ্রামে বাতাস পরিষ্কার, অথচ শহরে দূষিত।', 'In a village, the air is clean, whereas in a city it is polluted.', 'পাশাপাশি তুলনা।'),
        ex('স্বনির্ভর গোষ্ঠীর ভূমিকা আলোচনা করো।', 'Discuss the role of self-help groups.', 'discuss — মনে রাখো।'),
        ex('একটা গ্রামের মেলার বর্ণনা দাও।', 'Describe a village fair.', 'describe — মনে রাখো।'),
      ],
      translate: [
        { bn: 'উত্তরবঙ্গে বন্যার কারণ ব্যাখ্যা করো।', en: 'Explain the causes of floods in North Bengal.', literal: 'Describe floods of North Bengal.', note: 'explain causes — কেন।' },
        { bn: 'গ্রামে বাতাস পরিষ্কার, অথচ শহরে দূষিত।', en: 'In a village, the air is clean, whereas in a city it is polluted.' },
        { bn: 'পথ দুর্ঘটনা কমানোর তিনটে উপায় বলো।', en: 'Suggest three ways to reduce road accidents.' },
        { bn: 'গ্রাম আর শহরের জীবনের তুলনা করো।', en: 'Compare life in a village and a city.' },
      ],
      rightWrong: [
        { wrong: 'Explain the causes of floods → a long description of people\'s suffering.', right: 'Explain the causes of floods → heavy rain, hill rivers, silted beds, cut forests.', why: 'কাজের শব্দ মানো।' },
        { wrong: 'Suggest three ways → five ways listed.', right: 'Suggest three ways → exactly three ways, each explained.', why: 'সংখ্যা মানো।' },
        { wrong: 'Compare → one paragraph on villages, one on cities, no link.', right: 'Compare → point by point, with whereas / while.', why: 'পাশাপাশি তুলনা।' },
      ],
      mistakes: [
        { title: 'কাজের শব্দ উপেক্ষা', body: 'explain-এ বর্ণনা, compare-এ আলাদা বিবরণ — প্রশ্নের উত্তর হয় না।' },
        { title: 'সীমা উপেক্ষা', body: '"in North Bengal", "since 2010", "three ways" — এই সীমার বাইরে লেখা বাড়তি, আর নম্বর নেই।' },
      ],
      realLife: 'অফিসে বস যদি বলেন "Explain why the project is late" — তিনি প্রকল্পের বর্ণনা চান না, **দেরির কারণ** চান। পরীক্ষার কাজের শব্দ আসলে কাজের জগতেরই অভ্যাস।',
      revision: [
        'প্রশ্ন = কাজের শব্দ + বিষয় + সীমা।',
        'describe — কেমন; explain — কেন/কীভাবে; discuss — দিক; compare — মিল-পার্থক্য; suggest — উপায়।',
        'সংখ্যা চাইলে ঠিক সেই সংখ্যা।',
        'compare — পাশাপাশি, whereas / while দিয়ে।',
      ],
      items: [
        q('mcq', 1, 'desc.question', { prompt: { bn: '"Explain" প্রশ্ন কী চায়?' }, options: ['Why or how something happens', 'Only a list of names', 'A poem'], answer: 0, whyWrong: [null, 'না।', 'না।'] }, 'কেন / কীভাবে।'),
        q('mcq', 1, 'desc.question', { prompt: { bn: '"Suggest three ways …" — কটা উপায় লিখবে?' }, options: ['Two', 'Exactly three', 'As many as possible'], answer: 1, whyWrong: ['কম।', null, 'বাড়তির নম্বর নেই।'] }, 'ঠিক তিনটে।'),
        q('mcq', 2, 'desc.question', { prompt: { bn: '"Compare life in a village and a city." — সবচেয়ে ভালো কাঠামো?' }, options: ['One paragraph on villages, then one on cities, no link', 'Point by point: air, jobs, health — village versus city', 'Only about cities'], answer: 1, whyWrong: ['তুলনা হয় না।', null, 'একপেশে।'] }, 'পাশাপাশি তুলনা।'),
        q('mcq', 2, 'desc.question', { prompt: { en: '"Discuss the use of mobile phones by children." The task word asks you to ___.', bn: 'কাজের শব্দ।' }, options: ['give only the advantages', 'look at different sides and conclude', 'describe a phone'], answer: 1, whyWrong: ['একপেশে।', null, 'বিষয়ের বাইরে।'] }, 'discuss — এই নিয়ম।'),
        q('mcq', 3, 'desc.question', { prompt: { en: '"Explain the causes of floods in North Bengal." Which answer fits the task?', bn: 'কাজ আর সীমা।' }, options: ['A description of flood damage across India', 'Heavy monsoon rain, fast hill rivers, silted river beds and cutting of forests in North Bengal', 'The history of Bengal'], answer: 1, whyWrong: ['কাজ আর সীমা দুটোই ভুল।', null, 'বিষয়ের বাইরে।'] }, 'কারণ + সীমা।'),
        q('mcq', 3, 'desc.question', { prompt: { bn: 'প্রশ্নে "since 2010" থাকলে কী করবে?' }, options: ['Write about events from 2010 onward', 'Start from ancient history', 'Ignore it'], answer: 0, whyWrong: [null, 'সীমার বাইরে।', 'সীমা মানতে হয়।'] }, 'সীমা মানো।'),
        q('fill', 1, 'desc.question', { prompt: { en: 'In a village, the air is clean, ___ in a city it is polluted.', bn: 'তুলনার সংযোজক।' }, accept: ['whereas', 'while'] }, 'whereas — এই নিয়ম।'),
        q('fill', 2, 'desc.question', { prompt: { en: 'A question has three parts: the task word, the topic and the ___.', bn: 'তৃতীয় অংশ।' }, accept: ['limits', 'limit'] }, 'সীমা।'),
        q('error', 2, 'desc.question', { prompt: { bn: '"Suggest three ways to save water" উত্তরের কোন অংশ বাড়তি?' }, segments: ['Fix leaking taps.', 'Harvest rainwater.', 'Reuse kitchen water. Also, learn swimming.'], wrong: 2, fix: 'Reuse kitchen water for plants.' }, 'সংখ্যা আর বিষয়।'),
        q('error', 3, 'desc.question', { prompt: { bn: '"Explain why prices rise" উত্তরের কোন অংশ কাজের শব্দের সঙ্গে মেলে না?' }, segments: ['Demand grows faster than supply.', 'Fuel costs raise transport costs.', 'Markets look colourful during festivals.'], wrong: 2, fix: 'Hoarding creates artificial shortages.' }, 'কারণ চাই।'),
        q('order', 2, 'desc.question', { prompt: { bn: 'প্রশ্ন পড়ার ধাপগুলো সাজাও।' }, answer: ['Underline the task word.', 'Underline the topic.', 'Underline the limits.', 'Then plan the answer.'] }, 'কাজ → বিষয় → সীমা → পরিকল্পনা।'),
        q('translate', 2, 'desc.question', { prompt: { bn: 'পথ দুর্ঘটনা কমানোর তিনটে উপায় বলো।' }, accept: ['Suggest three ways to reduce road accidents.', 'Suggest three ways of reducing road accidents.', 'Give three ways to reduce road accidents.', 'Mention three ways to reduce road accidents.'] }, 'suggest — এই নিয়ম।'),
        q('translate', 3, 'desc.question', { prompt: { bn: 'গ্রামে বাতাস পরিষ্কার, অথচ শহরে দূষিত।' }, accept: ['In a village, the air is clean, whereas in a city it is polluted.', 'In villages the air is clean, whereas in cities it is polluted.', 'The air is clean in a village, whereas it is polluted in a city.', 'In a village the air is clean, while in a city it is polluted.', 'The air is clean in villages, while it is polluted in cities.'] }, 'whereas — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Planning', bn: 'দু মিনিটে পরিকল্পনা' },
      minutes: 10,
      concepts: ['desc.planning'],
      learn: 'লেখার আগে **দু মিনিটের পরিকল্পনা** (মার্জিনে বা খাতার শেষ পাতায়): **১) মূল উত্তর এক লাইনে** — প্রশ্নের সরাসরি জবাব; **২) ৩–৪টা বিন্দু** — শব্দে, বাক্যে নয় (rain, hill rivers, silt, deforestation); **৩) ক্রম** — গুরুত্ব বা সময় অনুযায়ী নম্বর দাও; **৪) প্রতিটা বিন্দুর পাশে একটা উদাহরণ / তথ্য।** তারপর লেখা: প্রথম বাক্যে সরাসরি উত্তর → প্রতিটা বিন্দু এক অনুচ্ছেদে (বা ছোট উত্তরে এক-দুই বাক্যে) → শেষ বাক্যে সারাংশ।',
      why: 'পরিকল্পনা ছাড়া লিখলে প্রথম বিন্দুতে বেশি সময় যায়, জরুরি বিন্দু বাদ পড়ে, আর লেখা পুনরাবৃত্তিতে ভরে। দু মিনিটের রূপরেখা পুরো উত্তরের মান বাড়ায় আর সময় বাঁচায় — এটা রচনা (L6-09) আর প্রতিবেদনের (L6-08) মতো সব লেখার মূল অভ্যাস।',
      concept: `**পরিকল্পনার নমুনা — "Explain the causes of floods in North Bengal" (১২০ শব্দ)**

| ধাপ | মার্জিনে |
|---|---|
| মূল উত্তর | floods = heavy rain + fast rivers + human causes |
| বিন্দু | ১ heavy monsoon rain · ২ steep hill rivers (Teesta, Torsa) · ৩ silted beds · ৪ forest cutting |
| ক্রম | প্রাকৃতিক (১, ২) → মানুষের তৈরি (৩, ৪) |
| উদাহরণ | Teesta rises fast after rain in Sikkim |

**লেখা — কাঠামো**
| অংশ | বাক্য |
|---|---|
| সরাসরি উত্তর | Floods in North Bengal are caused by a mix of natural and human factors. |
| বিন্দু ১–২ | Heavy monsoon rain falls on the hills, and steep rivers like the Teesta carry the water down very fast. |
| বিন্দু ৩–৪ | Over the years, silt has raised the river beds, and forests on the slopes have been cut, so the soil cannot hold water. |
| সারাংশ | Thus, nature starts the floods, but human actions make them worse. |

**ছোট উত্তর (২–৩ নম্বর) — পরিকল্পনা আরও ছোট**
| এক লাইনে উত্তর + দুটো বিন্দু, ৩০ সেকেন্ডে |`,
      explain: `**প্রথম বাক্যেই উত্তর:**
পরীক্ষক প্রথম বাক্যেই জানতে চান তুমি প্রশ্ন বুঝেছ কিনা।
- ✓ "Floods in North Bengal are caused by a mix of natural and human factors."
- ✗ "North Bengal is a beautiful region with tea gardens and forests." (ভূমিকা, উত্তর নয়)

**বিন্দু — শব্দে লেখো, বাক্যে নয়:**
মার্জিনে "silt" লেখাই যথেষ্ট; পুরো বাক্য লিখলে পরিকল্পনাতেই সময় যায়।

**ক্রমের তিন রকম:**
- গুরুত্ব (সবচেয়ে বড় কারণ আগে)
- সময় (আগে → পরে)
- ধরন (প্রাকৃতিক → মানুষের তৈরি)

**উদাহরণ — নির্দিষ্ট আর সত্যি:**
"rivers like the Teesta" — সুপরিচিত, নির্ভরযোগ্য; বানানো পরিসংখ্যান নয়।

**পরিকল্পনা কাটতে হয়?**
খাতায় রূপরেখা লিখলে একটা হালকা দাগে কেটে দাও — পরীক্ষক বোঝেন এটা খসড়া।

**মনে রাখার উপায়:** "এক লাইনে উত্তর, শব্দে বিন্দু, নম্বরে ক্রম, পাশে উদাহরণ — দু মিনিট।"

**পরীক্ষার ফাঁদ:** প্রথম অনুচ্ছেদ জুড়ে বিষয়ের সাধারণ ভূমিকা ("North Bengal is beautiful …") — উত্তর আসে অনেক পরে, শব্দসীমা ফুরিয়ে যায়।`,
      rules: [
        { formula: 'Plan (2 min): one-line answer → 3–4 points in words → order → one example each', note: 'পরিকল্পনা।' },
        { formula: 'Write: direct answer first → one point per paragraph / sentence → one-line summary', note: 'লেখার কাঠামো।' },
      ],
      examples: [
        ex('উত্তরবঙ্গের বন্যা প্রাকৃতিক আর মানুষের তৈরি কারণে হয়।', 'Floods in North Bengal are caused by a mix of natural and human factors.', 'সরাসরি উত্তর।'),
        ex('তিস্তার মতো খাড়া নদী জল খুব দ্রুত নামায়।', 'Steep rivers like the Teesta carry the water down very fast.', 'বিন্দু + উদাহরণ।'),
        ex('পলি জমে নদীর তলদেশ উঁচু হয়েছে।', 'Silt has raised the river beds.', 'বিন্দু।'),
        ex('ঢালের বন কেটে ফেলা হয়েছে।', 'Forests on the slopes have been cut.', 'বিন্দু।'),
        ex('প্রকৃতি বন্যা শুরু করে, কিন্তু মানুষ তা বাড়িয়ে তোলে।', 'Nature starts the floods, but human actions make them worse.', 'সারাংশ।'),
        ex('মার্জিনে: rain, rivers, silt, forests।', 'Margin plan: rain · rivers · silt · forests', 'শব্দে বিন্দু।'),
      ],
      translate: [
        { bn: 'প্রকৃতি বন্যা শুরু করে, কিন্তু মানুষ তা বাড়িয়ে তোলে।', en: 'Nature starts the floods, but human actions make them worse.', literal: 'Nature starts flood but man increases it more.', note: 'make worse — মনে রাখো।' },
        { bn: 'পলি জমে নদীর তলদেশ উঁচু হয়েছে।', en: 'Silt has raised the river beds.' },
        { bn: 'ঢালের বন কেটে ফেলা হয়েছে।', en: 'Forests on the slopes have been cut.' },
        { bn: 'উত্তরবঙ্গের বন্যা প্রাকৃতিক আর মানুষের তৈরি কারণে হয়।', en: 'Floods in North Bengal are caused by a mix of natural and human factors.' },
      ],
      rightWrong: [
        { wrong: 'North Bengal is a beautiful region full of tea gardens. (first sentence)', right: 'Floods in North Bengal are caused by natural and human factors. (first sentence)', why: 'প্রথম বাক্যে উত্তর।' },
        { wrong: 'Planning in full sentences for ten minutes.', right: 'Planning in key words for two minutes.', why: 'শব্দে বিন্দু।' },
        { wrong: 'Points written in random order.', right: 'Points ordered: natural causes first, then human causes.', why: 'ক্রম।' },
      ],
      mistakes: [
        { title: 'ভূমিকায় শব্দ খরচ', body: 'বর্ণনামূলক উত্তরে **প্রথম বাক্যেই সরাসরি উত্তর।**' },
        { title: 'পরিকল্পনা পুরো বাক্যে', body: 'মার্জিনে শুধু **মূল শব্দ** — নইলে পরিকল্পনাই লেখার সময় খেয়ে নেয়।' },
      ],
      realLife: 'মিটিংয়ে হঠাৎ কিছু বলতে বলা হলে মাথায় একই পরিকল্পনা: **এক লাইনে মূল কথা, তিনটে বিন্দু, এক লাইনের সারাংশ।** লিখিত পরীক্ষা আর মুখের উপস্থাপনা — দুটোতেই কাজে লাগে।',
      revision: [
        'দু মিনিট: এক লাইনে উত্তর → ৩–৪ বিন্দু (শব্দে) → ক্রম → উদাহরণ।',
        'প্রথম বাক্যে সরাসরি উত্তর।',
        'ক্রম: গুরুত্ব / সময় / ধরন।',
        'শেষে এক লাইনের সারাংশ।',
      ],
      items: [
        q('mcq', 1, 'desc.planning', { prompt: { bn: 'বর্ণনামূলক উত্তরের প্রথম বাক্যে কী থাকা উচিত?' }, options: ['A direct answer to the question', 'A long general introduction', 'A joke'], answer: 0, whyWrong: [null, 'শব্দ খরচ।', 'বেমানান।'] }, 'সরাসরি উত্তর।'),
        q('mcq', 1, 'desc.planning', { prompt: { bn: 'পরিকল্পনায় বিন্দুগুলো কীভাবে লিখবে?' }, options: ['As key words', 'As full paragraphs', 'Not at all'], answer: 0, whyWrong: [null, 'সময় নষ্ট।', 'পরিকল্পনা দরকার।'] }, 'শব্দে।'),
        q('mcq', 2, 'desc.planning', { prompt: { bn: 'বন্যার কারণের উত্তরে কোন ক্রম যুক্তিসংগত?' }, options: ['Natural causes, then human causes', 'Random order', 'Only human causes'], answer: 0, whyWrong: [null, 'এলোমেলো।', 'অসম্পূর্ণ।'] }, 'ধরন অনুযায়ী ক্রম।'),
        q('mcq', 2, 'desc.planning', { prompt: { bn: '১২০ শব্দের উত্তরের জন্য পরিকল্পনায় কত সময়?' }, options: ['About two minutes', 'About fifteen minutes', 'No time'], answer: 0, whyWrong: [null, 'খুব বেশি।', 'এলোমেলো হয়।'] }, 'দু মিনিট।'),
        q('mcq', 3, 'desc.planning', { prompt: { en: 'Which first sentence answers "Explain the causes of floods in North Bengal"?', bn: 'সরাসরি উত্তর।' }, options: ['North Bengal is famous for tea.', 'Floods in North Bengal are caused by a mix of natural and human factors.', 'Floods are very sad.'], answer: 1, whyWrong: ['অপ্রাসঙ্গিক।', null, 'আবেগ, উত্তর নয়।'] }, 'প্রথম বাক্যে উত্তর।'),
        q('mcq', 3, 'desc.planning', { prompt: { bn: 'উদাহরণ হিসেবে কোনটা সবচেয়ে নিরাপদ?' }, options: ['Rivers like the Teesta rise fast after rain.', 'Exactly 9,481 houses flooded in 2017. (unsure)', 'Some river somewhere floods.'], answer: 0, whyWrong: [null, 'অনিশ্চিত সংখ্যা।', 'অস্পষ্ট।'] }, 'সুপরিচিত তথ্য।'),
        q('fill', 1, 'desc.planning', { prompt: { en: 'Nature starts the floods, but human actions make them ___.', bn: '"আরও খারাপ"' }, accept: ['worse'] }, 'make worse — এই নিয়ম।'),
        q('fill', 2, 'desc.planning', { prompt: { en: 'Forests on the slopes have ___ cut.', bn: 'কর্মবাচ্য।' }, accept: ['been'] }, 'have been + V3 — এই নিয়ম।'),
        q('error', 2, 'desc.planning', { prompt: { bn: 'উত্তরের কোন অংশ দুর্বল শুরু?' }, segments: ['North Bengal is a land of tea and hills.', 'Heavy rain and fast rivers cause floods.', 'Silt and forest cutting make them worse.'], wrong: 0, fix: 'Floods in North Bengal have natural and human causes.' }, 'সরাসরি উত্তর।'),
        q('error', 3, 'desc.planning', { prompt: TAP, segments: ['Over the years,', 'silt have raised', 'the river beds.'], wrong: 1, fix: 'silt has raised' }, 'silt — একবচন।'),
        q('order', 2, 'desc.planning', { prompt: { bn: 'পরিকল্পনার ধাপগুলো সাজাও।' }, answer: ['Write a one-line answer.', 'List three or four points.', 'Put the points in order.', 'Add an example to each.'] }, 'পরিকল্পনার ক্রম।'),
        q('translate', 2, 'desc.planning', { prompt: { bn: 'পলি জমে নদীর তলদেশ উঁচু হয়েছে।' }, accept: ['Silt has raised the river beds.', 'Silt has raised the riverbeds.', 'Deposits of silt have raised the river beds.', 'The river beds have been raised by silt.'] }, 'present perfect — এই নিয়ম।'),
        q('translate', 3, 'desc.planning', { prompt: { bn: 'প্রকৃতি বন্যা শুরু করে, কিন্তু মানুষ তা বাড়িয়ে তোলে।' }, accept: ['Nature starts the floods, but human actions make them worse.', 'Nature causes floods, but humans make them worse.', 'Nature starts floods, but people make them worse.', 'Nature begins the floods, but human actions make them worse.'] }, 'সারাংশ।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Word limits and time', bn: 'শব্দসীমা আর সময় ভাগ' },
      minutes: 10,
      concepts: ['desc.limits_time'],
      learn: '**দৈর্ঘ্য ঠিক করে নম্বর আর শব্দসীমা।** শব্দসীমা দেওয়া থাকলে ±১০% (১৫০ → ১৩৫–১৬৫)। না থাকলে মোটামুটি নিয়ম: **২ নম্বর → ৩০–৪০ শব্দ, ৫ নম্বর → ৮০–১০০, ১০ নম্বর → ১৫০–২০০, ২০ নম্বর → ৩০০–৪০০।** সময় ভাগ: **নম্বর অনুপাতে।** যেমন ১০০ নম্বর, ১২০ মিনিট → প্রতি নম্বরে ~১ মিনিট, বাকি ২০ মিনিট পড়া আর মেলানোয়। যে প্রশ্ন সবচেয়ে ভালো জানো, **সেটা আগে** — কিন্তু প্রশ্নের নম্বর ঠিক লেখো। কোনো প্রশ্নে নির্ধারিত সময় পেরোলে **থামো, পরেরটায় যাও** — শেষে সময় থাকলে ফিরবে।',
      why: 'বর্ণনামূলক পরীক্ষায় অনেকে প্রথম দুটো প্রশ্নে অর্ধেক সময় খরচ করে শেষ প্রশ্ন ছেড়ে আসে — একটা ২০ নম্বরের প্রশ্ন না লিখলে সেরা উত্তরগুলোও তা পুষিয়ে দিতে পারে না। আবার শব্দসীমার অনেক বেশি লিখলে নম্বর বাড়ে না, ভুলের ঝুঁকি বাড়ে।',
      concept: `**নম্বর → দৈর্ঘ্য (শব্দসীমা না থাকলে)**

| নম্বর | শব্দ (প্রায়) | অনুচ্ছেদ |
|---|---|---|
| ২ | ৩০–৪০ | ২–৩ বাক্য |
| ৫ | ৮০–১০০ | ১ অনুচ্ছেদ |
| ১০ | ১৫০–২০০ | ২–৩ অনুচ্ছেদ |
| ২০ | ৩০০–৪০০ | ৫ অনুচ্ছেদ (রচনা) |

**শব্দসীমা ±১০%**
| সীমা | চলবে |
|---|---|
| ৫০ | ৪৫–৫৫ |
| ১৫০ | ১৩৫–১৬৫ |
| ২৫০ | ২২৫–২৭৫ |

**সময় ভাগ — নমুনা (১০০ নম্বর, ১২০ মিনিট)**
| কাজ | মিনিট |
|---|---|
| প্রশ্নপত্র পড়া আর বাছাই | ৫ |
| লেখা (প্রতি নম্বরে ~১ মিনিট) | ১০০ |
| শেষে মেলানো | ১৫ |

| প্রশ্ন | নম্বর | সময় |
|---|---|---|
| রচনা | ২০ | ২০–২২ মিনিট |
| চিঠি | ১০ | ১০–১১ মিনিট |
| précis | ১৫ | ১৫–১৬ মিনিট |`,
      explain: `**"থামো, এগোও" নিয়ম:**
১০ নম্বরের প্রশ্নে ১১ মিনিট হয়ে গেলে শেষ বাক্যটা লিখে থেমে যাও, পরের প্রশ্নে যাও, আর মার্জিনে ছোট দাগ রাখো — শেষে সময় থাকলে ফিরবে। একটা উত্তর নিখুঁত করার চেয়ে সব উত্তর মোটামুটি ভালো — বেশি নম্বর।

**কেন সব প্রশ্ন জরুরি:**
প্রথম ৫০% নম্বর তোলা সহজ, শেষ ২০% খুব কঠিন। তাই খালি প্রশ্নে প্রথম কয়েকটা সহজ নম্বর হারানো সবচেয়ে বড় ক্ষতি।

**শব্দ গোনা দ্রুত:**
নিজের হাতের লেখায় এক লাইনে গড়ে কত শব্দ (সাধারণত ৮–১০) — একবার গুনে রাখো; তারপর লাইন গুনেই শব্দ আন্দাজ।

**প্রশ্নের নম্বর — পরিষ্কার:**
প্রশ্ন বদলে লিখলে (আগে Q5, পরে Q2) প্রতিটার শুরুতে বড় করে প্রশ্ন নম্বর আর উপ-নম্বর (Q.2 (b))।

প্রতিটা প্রশ্ন শুরুর সময় মার্জিনে ঘড়ির সময়টা লিখে রাখো (যেমন ১১:২০ → ১১:৩১) — তাহলে বারবার হিসাব কষতে হয় না, এক নজরে বোঝা যায় এগোতে হবে কিনা।

**মনে রাখার উপায়:** "নম্বর = মিনিট; সীমা ±১০%; সময় পেরোলে থামো, এগোও।"

**পরীক্ষার ফাঁদ:** ১০ নম্বরের প্রশ্নে ৪০০ শব্দ লিখে শেষ ২০ নম্বরের রচনা অর্ধেক রেখে আসা — বাড়তি শব্দে নম্বর নেই, ছেড়ে আসা প্রশ্নে সব নম্বর গেল।`,
      rules: [
        { formula: '2 marks ≈ 30–40 words · 5 ≈ 80–100 · 10 ≈ 150–200 · 20 ≈ 300–400; a given limit ±10%', note: 'দৈর্ঘ্য।' },
        { formula: 'Time ≈ 1 minute per mark + reading and checking; over time → stop and move on', note: 'সময় ভাগ।' },
      ],
      examples: [
        ex('১৫০ শব্দের সীমায় ১৩৫ থেকে ১৬৫ চলে।', 'For a 150-word limit, 135 to 165 words are fine.', '±১০%।'),
        ex('৫ নম্বরের প্রশ্নে প্রায় ৮০–১০০ শব্দ।', 'A 5-mark question needs about 80–100 words.', 'নম্বর → দৈর্ঘ্য।'),
        ex('প্রতি নম্বরে প্রায় এক মিনিট।', 'Spend about one minute per mark.', 'সময় ভাগ।'),
        ex('সময় পেরোলে থামো, পরের প্রশ্নে যাও।', 'If time runs out, stop and move to the next question.', 'থামো, এগোও।'),
        ex('শেষে পনেরো মিনিট উত্তর মিলিয়ে দেখার জন্য রাখো।', 'Keep fifteen minutes at the end for checking.', 'মেলানো।'),
        ex('প্রতিটা উত্তরের শুরুতে প্রশ্ন নম্বর লেখো।', 'Write the question number at the start of each answer.', 'প্রশ্ন নম্বর।'),
      ],
      translate: [
        { bn: 'সময় পেরোলে থামো, পরের প্রশ্নে যাও।', en: 'If time runs out, stop and move to the next question.', literal: 'If time crosses, stop, go next question.', note: 'time runs out — মনে রাখো।' },
        { bn: 'প্রতি নম্বরে প্রায় এক মিনিট।', en: 'Spend about one minute per mark.' },
        { bn: 'শেষে পনেরো মিনিট উত্তর মিলিয়ে দেখার জন্য রাখো।', en: 'Keep fifteen minutes at the end for checking.' },
        { bn: 'প্রতিটা উত্তরের শুরুতে প্রশ্ন নম্বর লেখো।', en: 'Write the question number at the start of each answer.' },
      ],
      rightWrong: [
        { wrong: 'Writing 400 words for a 10-mark answer and leaving the essay half done.', right: 'Writing about 180 words for the 10-mark answer and finishing every question.', why: 'নম্বর অনুপাতে।' },
        { wrong: 'A 150-word limit answered in 70 words.', right: 'A 150-word limit answered in about 140–160 words.', why: '±১০%।' },
        { wrong: 'Spending 40 minutes perfecting one answer.', right: 'Stopping at the planned time and moving on.', why: 'থামো, এগোও।' },
      ],
      mistakes: [
        { title: 'প্রশ্ন ছেড়ে আসা', body: 'খালি প্রশ্নের সহজ নম্বরগুলোই সবচেয়ে বড় ক্ষতি — সব প্রশ্নে অন্তত মূল বিন্দু।' },
        { title: 'প্রশ্ন নম্বর অস্পষ্ট', body: 'ক্রম বদলে লিখলে প্রতিটা উত্তরের শুরুতে **বড় করে প্রশ্ন নম্বর।**' },
      ],
      realLife: 'অফিসের কাজে ডেডলাইনেও একই নিয়ম — একটা ফাইল নিখুঁত করতে গিয়ে বাকি তিনটে ফাইল আটকে রাখলে দিনের শেষে কাজ অর্ধেক; প্রতিটাকে নির্দিষ্ট সময় দাও।',
      revision: [
        '২ → ৩০–৪০, ৫ → ৮০–১০০, ১০ → ১৫০–২০০, ২০ → ৩০০–৪০০ শব্দ।',
        'শব্দসীমা ±১০%।',
        'প্রতি নম্বরে ~১ মিনিট; শুরুতে পড়া, শেষে মেলানো।',
        'সময় পেরোলে থামো, এগোও; প্রশ্ন নম্বর পরিষ্কার।',
      ],
      items: [
        q('mcq', 1, 'desc.limits_time', { prompt: { bn: '১৫০ শব্দের সীমায় কোন দৈর্ঘ্য ঠিক?' }, options: ['70 words', '145 words', '300 words'], answer: 1, whyWrong: ['খুব কম।', null, 'খুব বেশি।'] }, '±১০%।'),
        q('mcq', 1, 'desc.limits_time', { prompt: { bn: '৫ নম্বরের প্রশ্নে শব্দসীমা না থাকলে মোটামুটি কত শব্দ?' }, options: ['About 10', 'About 80–100', 'About 500'], answer: 1, whyWrong: ['খুব কম।', null, 'খুব বেশি।'] }, 'নম্বর → দৈর্ঘ্য।'),
        q('mcq', 2, 'desc.limits_time', { prompt: { bn: '১০ নম্বরের প্রশ্নে নির্ধারিত সময় পেরিয়ে গেছে। কী করবে?' }, options: ['Keep writing until it is perfect', 'Finish the sentence, stop and move on', 'Tear the page'], answer: 1, whyWrong: ['অন্য প্রশ্ন ক্ষতিগ্রস্ত।', null, 'অর্থহীন।'] }, 'থামো, এগোও।'),
        q('mcq', 2, 'desc.limits_time', { prompt: { bn: '১০০ নম্বর, ১২০ মিনিট — ২০ নম্বরের রচনায় মোটামুটি কত সময়?' }, options: ['About 5 minutes', 'About 20–22 minutes', 'About 60 minutes'], answer: 1, whyWrong: ['খুব কম।', null, 'অর্ধেক সময় — বাকিরা ক্ষতিগ্রস্ত।'] }, 'নম্বর = মিনিট।'),
        q('mcq', 3, 'desc.limits_time', { prompt: { bn: 'ক্রম বদলে উত্তর লিখলে (আগে Q5, পরে Q2) কী জরুরি?' }, options: ['Write the question number clearly at the start of each answer', 'Nothing — the examiner will guess', 'Write all answers on one page'], answer: 0, whyWrong: [null, 'নম্বর হারাতে পারে।', 'বিশৃঙ্খল।'] }, 'প্রশ্ন নম্বর।'),
        q('mcq', 3, 'desc.limits_time', { prompt: { bn: 'কেন সব প্রশ্নে অন্তত কিছু লেখা জরুরি?' }, options: ['Because the first marks of any question are the easiest to earn', 'Because examiners like long scripts', 'It is not important'], answer: 0, whyWrong: [null, 'দৈর্ঘ্যে নম্বর নেই।', 'জরুরি।'] }, 'সহজ নম্বর।'),
        q('fill', 1, 'desc.limits_time', { prompt: { en: 'Spend about one minute per ___.', bn: 'কিসের হিসাবে?' }, accept: ['mark'] }, 'নম্বর = মিনিট।'),
        q('fill', 2, 'desc.limits_time', { prompt: { en: 'If time runs ___, stop and move to the next question.', bn: '"ফুরিয়ে যায়"' }, accept: ['out'] }, 'run out — এই নিয়ম।'),
        q('error', 2, 'desc.limits_time', { prompt: { bn: 'সময় ভাগের কোন অংশ ভুল?' }, segments: ['5 minutes for reading the paper,', '100 minutes for writing,', 'and no time for checking.'], wrong: 2, fix: 'and 15 minutes for checking.' }, 'মেলানোর সময়।'),
        q('error', 3, 'desc.limits_time', { prompt: { bn: 'দৈর্ঘ্যের কোন জোড়া ভুল?' }, segments: ['2 marks — about 35 words,', '10 marks — about 180 words,', '20 marks — about 60 words.'], wrong: 2, fix: '20 marks — about 350 words.' }, 'নম্বর → দৈর্ঘ্য।'),
        q('order', 2, 'desc.limits_time', { prompt: { bn: 'পরীক্ষার সময়ের কাজগুলো ক্রমে সাজাও।' }, answer: ['Read the whole question paper.', 'Choose the order of answers.', 'Write each answer in its time.', 'Check all answers at the end.'] }, 'পরীক্ষার ক্রম।'),
        q('translate', 2, 'desc.limits_time', { prompt: { bn: 'শেষে পনেরো মিনিট উত্তর মিলিয়ে দেখার জন্য রাখো।' }, accept: ['Keep fifteen minutes at the end for checking.', 'Keep 15 minutes at the end for checking.', 'Save fifteen minutes at the end for checking.', 'Keep the last fifteen minutes for checking.'] }, 'মেলানো।'),
        q('translate', 3, 'desc.limits_time', { prompt: { bn: 'সময় পেরোলে থামো, পরের প্রশ্নে যাও।' }, accept: ['If time runs out, stop and move to the next question.', 'If the time is over, stop and go to the next question.', 'When time runs out, stop and move on to the next question.', 'If time runs out, stop and go to the next question.'] }, 'run out — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Presentation', bn: 'উপস্থাপনা — খাতা যেন পড়তে সহজ হয়' },
      minutes: 8,
      concepts: ['desc.presentation'],
      learn: 'পরীক্ষক শত শত খাতা পড়েন — **যে উত্তর পড়তে সহজ, তার নম্বর সহজে আসে।** উপস্থাপনার ছয় নিয়ম: **১) অনুচ্ছেদ** — প্রতিটা বিন্দু আলাদা অনুচ্ছেদে, মাঝে এক লাইন ফাঁক; **২) উপশিরোনাম** — লম্বা উত্তরে (প্রতিবেদন, বিশ্লেষণ) চলে, রচনা আর চিঠিতে নয়; **৩) মূল শব্দে দাগ** — পরিমিত, প্রতি অনুচ্ছেদে বড়জোর একটা; **৪) কাটাকাটি** — ভুল অংশে **একটা সোজা দাগ**, ঘষে কালো করা নয়, কারেকশন ফ্লুইড নয়; **৫) স্পষ্ট হাতের লেখা** — সুন্দর নয়, পড়া যায় এমন; **৬) প্রতিটা উত্তরের পরে কয়েক লাইন ফাঁক** — পরে কিছু যোগ করতে হলে জায়গা থাকে।',
      why: 'একই বিষয়বস্তুর দুটো খাতা — একটায় পরিষ্কার অনুচ্ছেদ, অন্যটায় ঘন কালো কাটাকাটি — পরীক্ষকের চোখে আলাদা ছাপ ফেলে। বিশেষ করে সীমারেখার নম্বরে উপস্থাপনা বড় পার্থক্য গড়ে। এটা পুরোপুরি তোমার নিয়ন্ত্রণে — কোনো জ্ঞান লাগে না, শুধু অভ্যাস।',
      concept: `**ছয় নিয়ম**

| নিয়ম | ✓ | ✗ |
|---|---|---|
| অনুচ্ছেদ | প্রতিটা বিন্দু আলাদা, মাঝে ফাঁক | এক বিশাল ব্লক |
| উপশিরোনাম | লম্বা বিশ্লেষণে: Causes / Effects / Solutions | রচনা আর চিঠিতে উপশিরোনাম |
| দাগ | প্রতি অনুচ্ছেদে একটা মূল শব্দ | প্রতিটা লাইনে দাগ |
| কাটাকাটি | ~~ভুল শব্দ~~ — এক সোজা দাগ | ঘষে কালো, কারেকশন ফ্লুইড |
| হাতের লেখা | পরিষ্কার, সমান ফাঁক | গাদাগাদি, ছোট্ট অক্ষর |
| ফাঁক | উত্তরের পরে ৩–৪ লাইন | উত্তরের পরেই পরের উত্তর |

**কখন উপশিরোনাম চলে**
| চলে | চলে না |
|---|---|
| দাপ্তরিক প্রতিবেদন, ১০+ নম্বরের বিশ্লেষণ ("Discuss the causes and effects …") | রচনা, চিঠি, précis, ছোট উত্তর |

**শেষ পাঁচ মিনিটের দেখা**
| প্রশ্ন নম্বর ঠিক? | বানান (বিশেষ করে প্রশ্নের শব্দ)? | কোনো বাক্য অসম্পূর্ণ? | খসড়া কাটা হয়েছে? |`,
      explain: `**এক দাগে কাটো — কেন:**
পরীক্ষক দেখেন তুমি কী ভেবে কী বদলালে; ঘষে কালো করা খাতাকে অগোছালো দেখায়। "~~recieve~~ receive" — এক দাগ, পাশে ঠিক শব্দ।

**দাগ কম — তবেই চোখে পড়ে:**
প্রতিটা লাইনে দাগ দিলে কোনোটাই আর বিশেষ থাকে না। প্রতি অনুচ্ছেদে শুধু মূল শব্দ (deforestation, silt) — পরীক্ষক এক নজরে বিন্দুগুলো দেখেন।

**বানান — প্রশ্নের শব্দগুলো:**
প্রশ্নে যে শব্দ ছাপা আছে (environment, government, committee), সেগুলো ভুল বানানে লেখা সবচেয়ে চোখে লাগে — প্রশ্ন থেকেই মিলিয়ে নাও (L5-08)।

**হাতের লেখা — গতির সঙ্গে আপস:**
খুব দ্রুত লিখে অপাঠ্য হলে লেখা নম্বর পায় না; একটু ধীর, পরিষ্কার লেখা — বেশি নম্বর। পরীক্ষার আগে সময় ধরে লেখার অভ্যাস করো।

**মনে রাখার উপায়:** "অনুচ্ছেদে ফাঁক, দাগ কম, কাটা এক দাগে, লেখা পড়ার মতো, শেষে জায়গা।"

**পরীক্ষার ফাঁদ:** প্রতিটা লাইনের নিচে দাগ দেওয়া — কোনো শব্দই আর আলাদা চোখে পড়ে না; প্রতি অনুচ্ছেদে **একটা** মূল শব্দই যথেষ্ট।`,
      rules: [
        { formula: 'Paragraphs with a gap · headings only in long reports/analyses · one underline per paragraph', note: 'বিন্যাস।' },
        { formula: 'Cross out with one straight line · legible writing · leave 3–4 lines after each answer', note: 'পরিচ্ছন্নতা।' },
      ],
      examples: [
        ex('প্রতিটা বিন্দু আলাদা অনুচ্ছেদে লেখো।', 'Write each point in a separate paragraph.', 'অনুচ্ছেদ।'),
        ex('ভুল শব্দে একটা সোজা দাগ দাও।', 'Cross out a wrong word with one straight line.', 'কাটাকাটি।'),
        ex('প্রতি অনুচ্ছেদে একটা মূল শব্দে দাগ দাও।', 'Underline one key word in each paragraph.', 'পরিমিত দাগ।'),
        ex('প্রতিটা উত্তরের পরে কয়েক লাইন ফাঁক রাখো।', 'Leave a few lines after each answer.', 'জায়গা।'),
        ex('রচনায় উপশিরোনাম দিও না।', 'Do not use subheadings in an essay.', 'উপশিরোনাম।'),
        ex('প্রশ্নের শব্দের বানান প্রশ্ন থেকে মিলিয়ে নাও।', 'Check the spelling of words printed in the question.', 'বানান।'),
      ],
      translate: [
        { bn: 'ভুল শব্দে একটা সোজা দাগ দাও।', en: 'Cross out a wrong word with one straight line.', literal: 'Give one straight line on the wrong word.', note: 'cross out — মনে রাখো।' },
        { bn: 'প্রতিটা উত্তরের পরে কয়েক লাইন ফাঁক রাখো।', en: 'Leave a few lines after each answer.' },
        { bn: 'প্রতি অনুচ্ছেদে একটা মূল শব্দে দাগ দাও।', en: 'Underline one key word in each paragraph.' },
        { bn: 'রচনায় উপশিরোনাম দিও না।', en: 'Do not use subheadings in an essay.' },
      ],
      rightWrong: [
        { wrong: 'Rubbing out a mistake until the paper turns black.', right: 'Crossing out a mistake with one straight line.', why: 'এক দাগ।' },
        { wrong: 'Underlining every line of the answer.', right: 'Underlining one key word in each paragraph.', why: 'পরিমিত দাগ।' },
        { wrong: 'Adding subheadings inside an essay.', right: 'Writing the essay in clear paragraphs without subheadings.', why: 'রচনায় উপশিরোনাম নয়।' },
      ],
      mistakes: [
        { title: 'অপাঠ্য দ্রুত লেখা', body: 'একটু ধীর, **পড়ার মতো** লেখা — অপাঠ্য উত্তর নম্বর পায় না।' },
        { title: 'উত্তরের পরে জায়গা না রাখা', body: 'পরে কিছু মনে পড়লে যোগ করার জায়গা চাই — **৩–৪ লাইন ফাঁক।**' },
      ],
      realLife: 'অফিসের নোট-শিটে বা রেজিস্টারে কাটাকাটির নিয়মও একই — **এক দাগে কেটে পাশে সই** — যাতে বোঝা যায় কী বদলানো হলো; ঘষে মুছে ফেলা সন্দেহ জাগায়।',
      revision: [
        'প্রতিটা বিন্দু আলাদা অনুচ্ছেদে, মাঝে ফাঁক।',
        'উপশিরোনাম শুধু লম্বা প্রতিবেদন / বিশ্লেষণে।',
        'দাগ পরিমিত; কাটা এক সোজা দাগে।',
        'পড়ার মতো লেখা; উত্তরের পরে জায়গা; শেষ পাঁচ মিনিটে মেলানো।',
      ],
      items: [
        q('mcq', 1, 'desc.presentation', { prompt: { bn: 'ভুল শব্দ কীভাবে কাটবে?' }, options: ['With one straight line', 'Rub it until it turns black', 'Cover it with correction fluid'], answer: 0, whyWrong: [null, 'অগোছালো।', 'অনেক পরীক্ষায় নিষেধ।'] }, 'এক দাগ।'),
        q('mcq', 1, 'desc.presentation', { prompt: { bn: 'প্রতি অনুচ্ছেদে কতগুলো শব্দে দাগ দেওয়া ভালো?' }, options: ['About one key word', 'Every line', 'Every word'], answer: 0, whyWrong: [null, 'কিছুই আলাদা থাকে না।', 'অর্থহীন।'] }, 'পরিমিত দাগ।'),
        q('mcq', 2, 'desc.presentation', { prompt: { bn: 'কোন লেখায় উপশিরোনাম চলে?' }, options: ['An essay', 'A long official report or analysis', 'A personal letter'], answer: 1, whyWrong: ['চলে না।', null, 'চলে না।'] }, 'লম্বা বিশ্লেষণ।'),
        q('mcq', 2, 'desc.presentation', { prompt: { bn: 'প্রতিটা উত্তরের পরে কয়েক লাইন ফাঁক রাখার কারণ কী?' }, options: ['To add a point later if needed', 'To waste paper', 'Because examiners demand blank pages'], answer: 0, whyWrong: [null, 'না।', 'না।'] }, 'পরে যোগের জায়গা।'),
        q('mcq', 3, 'desc.presentation', { prompt: { bn: 'শেষ পাঁচ মিনিটে কোনটা দেখা সবচেয়ে জরুরি?' }, options: ['Question numbers, spellings of question words, unfinished sentences', 'Decorating the margins', 'Rewriting the whole script'], answer: 0, whyWrong: [null, 'অপ্রয়োজনীয়।', 'সময় নেই।'] }, 'শেষ দেখা।'),
        q('mcq', 3, 'desc.presentation', { prompt: { bn: 'দ্রুত লিখতে গিয়ে লেখা অপাঠ্য হচ্ছে। কী করবে?' }, options: ['Write a little slower but clearly', 'Write even faster', 'Write in pencil only'], answer: 0, whyWrong: [null, 'আরও অপাঠ্য।', 'সমাধান নয়।'] }, 'পরিষ্কার লেখা।'),
        q('fill', 1, 'desc.presentation', { prompt: { en: 'Cross ___ a wrong word with one straight line.', bn: '"কাটো"' }, accept: ['out'] }, 'cross out — এই নিয়ম।'),
        q('fill', 2, 'desc.presentation', { prompt: { en: 'Leave a ___ lines after each answer.', bn: '"কয়েক"' }, accept: ['few'] }, 'a few — এই নিয়ম।'),
        q('error', 2, 'desc.presentation', { prompt: { bn: 'উপস্থাপনার কোন অভ্যাস ভুল?' }, segments: ['Each point in a new paragraph,', 'one key word underlined,', 'mistakes rubbed out until black.'], wrong: 2, fix: 'mistakes crossed out with one line.' }, 'এক দাগ।'),
        q('error', 3, 'desc.presentation', { prompt: { bn: 'কোন জায়গায় উপশিরোনাম বেমানান?' }, segments: ['an official inspection report,', 'a 15-mark analysis of causes and effects,', 'a personal letter to a friend.'], wrong: 2, fix: 'a long project report.' }, 'চিঠিতে উপশিরোনাম নয়।'),
        q('order', 2, 'desc.presentation', { prompt: { bn: 'শেষ পাঁচ মিনিটের কাজগুলো সাজাও।' }, answer: ['Check the question numbers.', 'Check the spellings.', 'Finish any incomplete sentence.', 'Cross out rough work.'] }, 'শেষ দেখা।'),
        q('translate', 2, 'desc.presentation', { prompt: { bn: 'প্রতিটা উত্তরের পরে কয়েক লাইন ফাঁক রাখো।' }, accept: ['Leave a few lines after each answer.', 'Leave some lines after each answer.', 'Leave a few lines blank after each answer.', 'Leave some space after each answer.'] }, 'leave lines — এই নিয়ম।'),
        q('translate', 3, 'desc.presentation', { prompt: { bn: 'ভুল শব্দে একটা সোজা দাগ দাও।' }, accept: ['Cross out a wrong word with one straight line.', 'Cross out the wrong word with a single straight line.', 'Strike out the wrong word with one straight line.', 'Cross out the wrong word with one straight line.', 'Draw one straight line through the wrong word.'] }, 'cross out — এই নিয়ম।'),
      ],
    }),
  ],
};
