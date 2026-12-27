'use strict';

/**
 * L6-14 Writing Practice for WBPSC Exams (exam). Format: db/english/README.md. Check: npm run english:check
 *
 * Verified (P1-09): the official WBPSC scheme for Clerkship 2024 (Advt. 12/2024, psc.wb.gov.in) lists, for Part-II
 * Group A English (50 marks): drafting a report from points or materials, condensing a prose passage, and
 * translation from Bengali (or Hindi / Urdu / Nepali / Santali) into English. Part-II lasts 1 hour for Group A and
 * Group B together; the standard is Madhyamik. The split 15 + 15 + 20 is that of the official 2019 papers; the
 * scheme gives no split. All sample points and passages are original, not previous-year questions.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-14-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

const P_CAMP = 'Blood is needed every day in hospitals, but many people never donate because they fear pain or weakness. In fact, donating blood takes about ten minutes, the needle causes only a small prick, and a healthy adult can return to normal work the same day. The body replaces the lost fluid within a day or two. One donation can help more than one patient, because blood is separated into parts. Regular donors also get a free health check. If more young people overcome their fear, no patient will have to wait for blood.';

module.exports = {
  id: 'L6-14',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending. Exam facts from the official 2024 Clerkship scheme (checked 2026-12-27).' },
  summary: {
    bn: 'WBPSC-র লিখিত ইংরেজির অনুশীলন: Clerkship Part-II-এর ইংরেজি অংশের তিন কাজ (২০২৪-এর সরকারি স্কিম অনুযায়ী) — বিন্দু থেকে প্রতিবেদন, গদ্যাংশ সংক্ষেপ আর বাংলা থেকে ইংরেজি অনুবাদ — সময় ধরে লেখা, নিজে মেলানোর তালিকা।',
    en: 'WBPSC written English practice: the verified Clerkship Part-II tasks — report from points, précis and translation into English — done against the clock.',
  },
  prerequisites: ['L6-04', 'L6-08', 'L6-10', 'L6-12'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Know the paper', bn: 'পেপারটা চেনো' },
      minutes: 8,
      concepts: ['wbpsc.paper'],
      learn: 'WBPSC Clerkship 2024-এর সরকারি স্কিম অনুযায়ী Part-II-এর **Group A ইংরেজি (৫০ নম্বর)** অংশে তিনটে কাজ: **১) দেওয়া বিন্দু বা তথ্য থেকে একটা প্রতিবেদন (report) লেখা**, **২) একটা গদ্যাংশ সংক্ষেপ করা (précis / summary)**, আর **৩) বাংলা থেকে ইংরেজিতে অনুবাদ।** **সময় খুব কম:** Part-II মোট **১ ঘণ্টা**, আর তার মধ্যেই Group B বাংলাও (৫০ নম্বর) লিখতে হয় — তাই ইংরেজির জন্য হাতে থাকে মোটামুটি **৩০ মিনিট**। মান মাধ্যমিকের। নতুন বিজ্ঞপ্তিতে নম্বর বা কাজ বদলাতে পারে — তাই আবেদনের সময় **psc.wb.gov.in-এর সর্বশেষ বিজ্ঞপ্তি আর সিলেবাস নিজে মিলিয়ে নাও।** এই অধ্যায়ে প্রতিবেদন (L6-08), précis (L6-04) আর অনুবাদ (L6-10) — তিনটেরই সময় ধরে অনুশীলন। পদ্ধতি একটাই: **প্রশ্ন পড়া → দু মিনিটে পরিকল্পনা → লেখা → শেষে মেলানো** (L6-12)।',
      why: 'লিখিত পেপারে কী আসবে জানা থাকলে প্রস্তুতি নির্দিষ্ট হয় — সব ধরনের লেখা নয়, এই তিনটে কাজ বারবার সময় ধরে লেখাই সবচেয়ে কাজের। আবার যাচাই না করা "সিলেবাস"-এর ওপর ভরসা করলে ভুল জিনিসে সময় যায়; তাই সরকারি বিজ্ঞপ্তিই একমাত্র ভিত্তি।',
      concept: `**যাচাই করা অংশ (Clerkship 2024-এর সরকারি স্কিম)**

| অংশ | কাজ | এই কোর্সে |
|---|---|---|
| Part-II, Group A — English (৫০ নম্বর) | বিন্দু / তথ্য থেকে প্রতিবেদন | L6-08 প্রতিবেদন লেখা |
| | গদ্যাংশ সংক্ষেপ | L6-04 précis, L6-05 summary |
| | বাংলা থেকে ইংরেজি অনুবাদ | L6-10 অনুবাদ |

**ইংরেজির ৩০ মিনিট — একটা কাজের ছক**
| কাজ | নম্বর (২০১৯-এর পেপারে) | সময় |
|---|---|---|
| অনুবাদ | ২০ | ১১ মিনিট |
| প্রতিবেদন | ১৫ | ৯ মিনিট |
| précis | ১৫ | ৮ মিনিট |
| শেষে মেলানো | — | ২ মিনিট |

২০২৪-এর স্কিমে প্রশ্নভিত্তিক নম্বর ভাগ দেওয়া নেই; ওপরের ভাগ ২০১৯-এর পেপারের। শুরুতে প্রতিটা কাজে বেশি সময় নাও, তারপর ধীরে ধীরে এই ছকে নামাও।

**প্রতিটা কাজের চার ধাপ**
| ধাপ | প্রতিবেদন | précis |
|---|---|---|
| প্রশ্ন পড়া | কোন ধরন (সংবাদপত্র / দাপ্তরিক), শব্দসীমা | মূল অনুচ্ছেদের শব্দ, শব্দসীমা |
| পরিকল্পনা | বিন্দু সাজানো: কী-কবে-কোথায়-কেন-ফল | মূল ভাব এক লাইনে, বাদ দেওয়ার তালিকা |
| লেখা | শিরোনাম → ভূমিকা → বিবরণ → ফল | শিরোনাম → এক অনুচ্ছেদ |
| মেলানো | কাল (অতীত), তথ্য সব আছে? | শব্দ গোনা, নিজের ভাষা? |

**নিজের প্রস্তুতির নিয়ম**
| প্রতি সপ্তাহে ২টো প্রতিবেদন + ২টো précis + ৩টে অনুবাদ, সময় ধরে |
|---|
| প্রতিটার পরে মেলানোর তালিকা দিয়ে নিজে নম্বর দাও |`,
      explain: `**কেন "সর্বশেষ বিজ্ঞপ্তি মিলিয়ে নাও":**
পরীক্ষার কাঠামো বিজ্ঞপ্তি অনুযায়ী বদলাতে পারে। এই অধ্যায়ের কাজ তিনটে যে কোনো লিখিত ইংরেজি পেপারেও কাজে লাগে, কিন্তু নম্বর আর সময়ের হিসাব সবসময় নিজের পরীক্ষার বিজ্ঞপ্তি থেকে নেবে।

**সময়ের হিসাব — কীভাবে বানাবে:**
বিজ্ঞপ্তিতে পুরো পেপারের সময় আর প্রতিটা অংশের নম্বর থাকে। L6-12-এর নিয়ম — নম্বর অনুপাতে সময়, শুরুতে পড়া আর শেষে মেলানোর জন্য কয়েক মিনিট।

**তিনটে কাজের পার্থক্য মনে রাখো:**
- প্রতিবেদন → তথ্য **বাড়িয়ে** গুছিয়ে লেখা (বিন্দু থেকে পূর্ণ বাক্য)।
- précis → তথ্য **কমিয়ে** মূল ভাব রাখা (মোটামুটি এক-তৃতীয়াংশ)।
- অনুবাদ → তথ্য **একই রেখে** ভাষা বদলানো (কিছু বাড়বে না, কিছু কমবে না)।
তিনটে তিন রকম কাজ, তাই আলাদা করে অনুশীলন দরকার।

**মনে রাখার উপায়:** "প্রতিবেদন বাড়ায়, précis কমায়, অনুবাদ সমান রাখে; সময় নম্বর থেকে; কাঠামো বিজ্ঞপ্তি থেকে।"

**পরীক্ষার ফাঁদ:** বন্ধুর মুখে শোনা বা কোনো ওয়েবসাইটের "সিলেবাস" ধরে প্রস্তুতি — নম্বর আর কাজ সরকারি বিজ্ঞপ্তি থেকেই নাও।`,
      rules: [
        { formula: 'Clerkship 2024 scheme: Part-II Group A English, 50 marks = report from points + précis + translation into English (1 hour shared with Group B)', note: 'যাচাই করা অংশ।' },
        { formula: 'Always check the latest notice at psc.wb.gov.in before planning time and marks', note: 'সর্বশেষ বিজ্ঞপ্তি।' },
      ],
      examples: [
        ex('দেওয়া বিন্দু থেকে একটা প্রতিবেদন লেখো।', 'Write a report from the points given.', 'কাজ ১।'),
        ex('নিচের গদ্যাংশের সারসংক্ষেপ লেখো।', 'Write a précis of the passage below.', 'কাজ ২।'),
        ex('প্রতিবেদনে বিন্দুগুলো বাড়িয়ে পুরো বাক্যে লেখা হয়।', 'A report expands the points into full sentences.', 'পার্থক্য।'),
        ex('সারসংক্ষেপে মূল ভাব রেখে লেখাটা ছোট করা হয়।', 'A précis shortens a passage but keeps its main idea.', 'পার্থক্য।'),
        ex('সর্বশেষ বিজ্ঞপ্তি নিজে মিলিয়ে নাও।', 'Check the latest official notice yourself.', 'যাচাই।'),
        ex('প্রতি সপ্তাহে সময় ধরে লেখো।', 'Practise writing against the clock every week.', 'অভ্যাস।'),
      ],
      translate: [
        { bn: 'দেওয়া বিন্দু থেকে একটা প্রতিবেদন লেখো।', en: 'Write a report from the points given.', literal: 'Write a report from given points.', note: 'the points given — মনে রাখো।' },
        { bn: 'সর্বশেষ বিজ্ঞপ্তি নিজে মিলিয়ে নাও।', en: 'Check the latest official notice yourself.' },
        { bn: 'নিচের গদ্যাংশের সারসংক্ষেপ লেখো।', en: 'Write a précis of the passage below.' },
        { bn: 'প্রতি সপ্তাহে সময় ধরে লেখো।', en: 'Practise writing against the clock every week.' },
      ],
      rightWrong: [
        { wrong: 'Planning your exam only from a friend\'s list of topics.', right: 'Planning your exam from the latest official notice.', why: 'সরকারি উৎস।' },
        { wrong: 'Practising the report and the précis the same way.', right: 'Practising the report (expand) and the précis (shorten) separately.', why: 'উল্টো কাজ।' },
        { wrong: 'Writing practice answers with no time limit.', right: 'Writing practice answers against the clock.', why: 'পরীক্ষার অভ্যাস।' },
      ],
      mistakes: [
        { title: 'অযাচাই সিলেবাস', body: 'নম্বর, সময় আর কাজ — শুধু সরকারি বিজ্ঞপ্তি থেকে।' },
        { title: 'শুধু পড়া, লেখা নয়', body: 'নমুনা উত্তর পড়লেই হয় না — **নিজে সময় ধরে লিখে** তবে দক্ষতা আসে।' },
      ],
      realLife: 'চাকরিতে ঢোকার পরেও কাজ এই তিনটেই — তথ্য থেকে প্রতিবেদন বানানো, লম্বা চিঠি বা নির্দেশ সংক্ষেপে নোট করা, আর বাংলা আবেদন ইংরেজিতে তোলা। পরীক্ষার প্রস্তুতি আসলে অফিসের দৈনন্দিন কাজের প্রস্তুতি।',
      revision: [
        'Clerkship 2024 স্কিম: Part-II Group A ইংরেজি (৫০) — প্রতিবেদন + গদ্যাংশ সংক্ষেপ + ইংরেজিতে অনুবাদ।',
        'Part-II মোট ১ ঘণ্টা, বাংলাও তার মধ্যে — ইংরেজির জন্য প্রায় ৩০ মিনিট।',
        'সর্বশেষ বিজ্ঞপ্তি psc.wb.gov.in থেকে মিলিয়ে নাও।',
        'প্রতিবেদন বাড়ায়, précis কমায়, অনুবাদ সমান রাখে।',
        'প্রতি সপ্তাহে সময় ধরে ২টো প্রতিবেদন, ২টো précis, ৩টে অনুবাদ।',
      ],
      items: [
        q('mcq', 1, 'wbpsc.paper', { prompt: { bn: 'পরীক্ষার কাঠামো জানার সবচেয়ে নির্ভরযোগ্য উৎস কী?' }, options: ['The latest official WBPSC notice', 'A friend\'s guess', 'An old coaching leaflet'], answer: 0, whyWrong: [null, 'অনুমান।', 'পুরোনো হতে পারে।'] }, 'সরকারি বিজ্ঞপ্তি।'),
        q('mcq', 1, 'wbpsc.paper', { prompt: { bn: 'প্রতিবেদন আর précis-এর মূল পার্থক্য কী?' }, options: ['A report expands points; a précis shortens a passage', 'Both shorten a passage', 'Both are poems'], answer: 0, whyWrong: [null, 'প্রতিবেদন বাড়ায়।', 'না।'] }, 'উল্টো কাজ।'),
        q('mcq', 2, 'wbpsc.paper', { prompt: { bn: '২০২৪-এর সরকারি স্কিম অনুযায়ী Clerkship Part-II-এর ইংরেজি অংশের কাজগুলো কী?' }, options: ['A report from points, a précis and a translation into English', 'A letter, an essay and a story', 'Only multiple-choice grammar'], answer: 0, whyWrong: [null, 'চিঠি বা রচনা এই স্কিমে নেই।', 'MCQ থাকে Part-I-এ; Part-II লিখিত।'] }, 'Part-II-এর ইংরেজিতে তিনটে লিখিত কাজ: প্রতিবেদন, précis আর বাংলা থেকে ইংরেজি অনুবাদ।'),
        q('mcq', 2, 'wbpsc.paper', { prompt: { bn: 'প্রতিটা অংশের সময় কীভাবে ঠিক করবে?' }, options: ['In proportion to its marks, from the notice', 'Equal time to every part regardless of marks', 'Whatever feels right on the day'], answer: 0, whyWrong: [null, 'নম্বর আলাদা হতে পারে।', 'পরিকল্পনাহীন।'] }, 'নম্বর অনুপাতে।'),
        q('mcq', 3, 'wbpsc.paper', { prompt: { bn: 'সাপ্তাহিক প্রস্তুতির সবচেয়ে কার্যকর অভ্যাস কোনটা?' }, options: ['Timed reports, précis and translations, each self-checked', 'Reading model answers only', 'Writing one long essay a month'], answer: 0, whyWrong: [null, 'লেখার অভ্যাস হয় না।', 'পরীক্ষার কাজ নয়।'] }, 'সময় ধরে লেখা।'),
        q('mcq', 3, 'wbpsc.paper', { prompt: { bn: 'নতুন বিজ্ঞপ্তিতে নম্বর বদলেছে। কী করবে?' }, options: ['Follow the new notice and adjust the time plan', 'Ignore it and follow an older scheme', 'Skip the English part'], answer: 0, whyWrong: [null, 'সর্বশেষটাই চলে।', 'নম্বর হারাবে।'] }, 'সর্বশেষ বিজ্ঞপ্তি।'),
        q('fill', 1, 'wbpsc.paper', { prompt: { en: 'Write a report from the points ___.', bn: '"দেওয়া"' }, accept: ['given'] }, 'the points given — এই নিয়ম।'),
        q('fill', 2, 'wbpsc.paper', { prompt: { en: 'Practise writing against the ___ every week.', bn: '"ঘড়ি"' }, accept: ['clock'] }, 'against the clock — এই নিয়ম।'),
        q('error', 2, 'wbpsc.paper', { prompt: { bn: 'প্রস্তুতির কোন অংশ ভুল?' }, segments: ['Read the latest notice,', 'plan time by marks,', 'and never write practice answers.'], wrong: 2, fix: 'and write timed practice answers.' }, 'লেখা দরকার।'),
        q('error', 3, 'wbpsc.paper', { prompt: TAP, segments: ['A précis', 'expand the passage', 'into a longer answer.'], wrong: 1, fix: 'shortens the passage' }, 'précis কমায়।'),
        q('order', 2, 'wbpsc.paper', { prompt: { bn: 'প্রতিটা কাজের ধাপগুলো সাজাও।' }, answer: ['Read the question.', 'Plan for two minutes.', 'Write the answer.', 'Check it at the end.'] }, 'চার ধাপ।'),
        q('translate', 2, 'wbpsc.paper', { prompt: { bn: 'সর্বশেষ বিজ্ঞপ্তি নিজে মিলিয়ে নাও।' }, accept: ['Check the latest official notice yourself.', 'Check the latest notice yourself.', 'Verify the latest notice yourself.', 'Check the latest official notification yourself.'] }, 'latest notice — এই নিয়ম।'),
        q('translate', 3, 'wbpsc.paper', { prompt: { bn: 'প্রতিবেদনে তথ্য বাড়িয়ে লেখা হয়, আর সারসংক্ষেপে লেখাটা ছোট করা হয়।' }, accept: ['A report expands the points, while a précis shortens the passage.', 'A report expands the points, whereas a précis shortens the passage.', 'A report expands information, while a précis shortens it.', 'A report expands the facts, but a précis shortens the passage.'] }, 'পার্থক্য।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Timed report from points', bn: 'সময় ধরে প্রতিবেদন — বিন্দু থেকে' },
      minutes: 12,
      concepts: ['wbpsc.report'],
      learn: 'বিন্দু থেকে প্রতিবেদনে প্রশ্নে সাধারণত শব্দ বা বাক্যাংশ দেওয়া থাকে — যেমন: "**blood donation camp — Block Office, Kalna — 14 November — organised by youth club — 120 donors — BDO inaugurated — doctors from sub-divisional hospital — certificates.**" কাজ: **সব বিন্দু ব্যবহার করে, অতীত কালে, পূর্ণ বাক্যে, যুক্তিসংগত ক্রমে** একটা প্রতিবেদন। কাঠামো: **শিরোনাম → প্রথম বাক্যে কী-কোথায়-কবে-কে → কীভাবে হলো (বিবরণ) → ফল / ভবিষ্যৎ।** সময় ধরে লেখার ক্রম: ২ মিনিট বিন্দুতে নম্বর দেওয়া (কোনটা আগে), বাকি সময়ে লেখা, শেষ ২ মিনিটে **প্রতিটা বিন্দুতে টিক** — কোনোটা বাদ গেল কিনা।',
      why: 'বিন্দু থেকে প্রতিবেদনে সবচেয়ে বেশি নম্বর কাটে তিন কারণে: বিন্দু বাদ পড়া, বর্তমান কালে লেখা, আর বিন্দুগুলো শুধু কমা দিয়ে জুড়ে দেওয়া (পূর্ণ বাক্য নয়)। শেষে বিন্দুগুলোয় টিক দেওয়ার অভ্যাস প্রথম ভুলটা পুরো আটকায়, আর অতীত কাল আর সংযোজক বাকি দুটো।',
      concept: `**বিন্দু → ক্রম (২ মিনিট)**

| নম্বর | বিন্দু | বাক্যে কোথায় |
|---|---|---|
| ১ | blood donation camp, Block Office Kalna, 14 November | প্রথম বাক্য |
| ২ | organised by youth club | প্রথম বাক্য |
| ৩ | BDO inaugurated | বিবরণ |
| ৪ | doctors from sub-divisional hospital | বিবরণ |
| ৫ | 120 donors | ফল |
| ৬ | certificates | ফল |

**নমুনা প্রতিবেদন (৮২ শব্দ, শিরোনাম বাদে)**
| **Blood Donation Camp Held at Kalna** |
|---|
| Kalna, 15 November: A blood donation camp was organised by a local youth club at the Block Office, Kalna, on 14 November. The Block Development Officer inaugurated the camp in the morning. A team of doctors and nurses from the sub-divisional hospital examined each donor before collecting blood. By evening, 120 people, many of them college students, had donated blood. Every donor received a certificate. The organisers thanked the hospital staff and announced that such camps would be held every six months. |

**শেষ ২ মিনিটের তালিকা**
| সব বিন্দু ব্যবহৃত? | অতীত কাল? | প্রথম বাক্যে কী-কোথায়-কবে-কে? | শিরোনাম আছে? |`,
      explain: `**প্রথম বাক্যেই চারটে প্রশ্নের উত্তর:**
"A blood donation camp (কী) was organised by a local youth club (কে) at the Block Office, Kalna (কোথায়), on 14 November (কবে)." — পাঠক এক বাক্যেই মূল খবর পান।

**অতীত আর past perfect:**
"By evening, 120 people **had donated** blood" — "by + সময়" দিয়ে একটা সময়ের আগে শেষ হওয়া কাজ, তাই past perfect।

**কর্মবাচ্য — দাপ্তরিক সুর:**
"was organised", "were given" — প্রতিবেদনে কাজটা গুরুত্বপূর্ণ, কে করল তা সবসময় নয়।

**বাড়তি তথ্য — সাবধানে:**
"many of them college students" — বিন্দুতে নেই এমন ছোট, স্বাভাবিক বিবরণ চলে; কিন্তু নতুন সংখ্যা, নাম বা ঘটনা বানিয়ো না।

**ভবিষ্যৎ বাক্য — reported:**
"announced that such camps **would** be held" — অতীত reporting verb-এর পরে would।

**মনে রাখার উপায়:** "নম্বর দাও, অতীতে লেখো, পূর্ণ বাক্যে জোড়ো, শেষে টিক দাও।"

**পরীক্ষার ফাঁদ:** "The BDO inaugurates the camp. 120 donors donate." — বর্তমান কাল; প্রতিবেদন ঘটে যাওয়া ঘটনার, তাই **অতীত কাল।**`,
      rules: [
        { formula: 'Number the points (2 min) → headline → first sentence: what, who, where, when → details → result', note: 'কাঠামো।' },
        { formula: 'Past tense · passive for official tone · "by + time" → had + V3 · tick every point at the end', note: 'ভাষা আর মেলানো।' },
      ],
      examples: [
        ex('কালনার ব্লক অফিসে একটা রক্তদান শিবির হলো।', 'A blood donation camp was held at the Block Office, Kalna.', 'কর্মবাচ্য।'),
        ex('বিডিও শিবিরের উদ্বোধন করলেন।', 'The Block Development Officer inaugurated the camp.', 'অতীত।'),
        ex('সন্ধ্যার মধ্যে ১২০ জন রক্ত দিয়েছিলেন।', 'By evening, 120 people had donated blood.', 'past perfect — মনে রাখো।'),
        ex('প্রত্যেক দাতাকে একটা শংসাপত্র দেওয়া হলো।', 'Every donor received a certificate.', 'ফল।'),
        ex('উদ্যোক্তারা জানালেন যে প্রতি ছ মাসে এমন শিবির হবে।', 'The organisers announced that such camps would be held every six months.', 'would — মনে রাখো।'),
        ex('মহকুমা হাসপাতালের ডাক্তাররা দাতাদের পরীক্ষা করলেন।', 'Doctors from the sub-divisional hospital examined the donors.', 'বিবরণ।'),
      ],
      translate: [
        { bn: 'সন্ধ্যার মধ্যে ১২০ জন রক্ত দিয়েছিলেন।', en: 'By evening, 120 people had donated blood.', literal: 'Within evening 120 persons gave blood.', note: 'by + সময় → had + V3।' },
        { bn: 'বিডিও শিবিরের উদ্বোধন করলেন।', en: 'The Block Development Officer inaugurated the camp.' },
        { bn: 'প্রত্যেক দাতাকে একটা শংসাপত্র দেওয়া হলো।', en: 'Every donor was given a certificate.' },
        { bn: 'উদ্যোক্তারা জানালেন যে প্রতি ছ মাসে এমন শিবির হবে।', en: 'The organisers announced that such camps would be held every six months.' },
      ],
      rightWrong: [
        { wrong: 'Blood camp, Kalna, 14 November, youth club, 120 donors.', right: 'A blood donation camp was organised by a youth club at Kalna on 14 November.', why: 'পূর্ণ বাক্য।' },
        { wrong: 'The BDO inaugurates the camp and doctors check donors.', right: 'The BDO inaugurated the camp, and doctors checked the donors.', why: 'অতীত কাল।' },
        { wrong: 'A report that leaves out the certificates point.', right: 'A report that uses every given point, including the certificates.', why: 'সব বিন্দু।' },
      ],
      mistakes: [
        { title: 'বিন্দু বাদ পড়া', body: 'শেষ দু মিনিটে প্রশ্নের প্রতিটা বিন্দুতে টিক দাও — বাদ পড়লে সরাসরি নম্বর কাটে।' },
        { title: 'তথ্য বানানো', body: 'বিন্দুর বাইরে নতুন সংখ্যা বা নাম যোগ কোরো না; ছোট স্বাভাবিক বিবরণই যথেষ্ট।' },
      ],
      realLife: 'ব্লক বা পঞ্চায়েত অফিসে শিবির, সভা বা পরিদর্শনের পরে ঠিক এমন একটা প্রতিবেদন ওপরের দপ্তরে পাঠাতে হয় — বিন্দুগুলো খাতায় নোট থাকে, অফিসে গিয়ে পূর্ণ প্রতিবেদন।',
      revision: [
        '২ মিনিটে বিন্দুতে নম্বর।',
        'শিরোনাম → কী-কে-কোথায়-কবে → বিবরণ → ফল।',
        'অতীত কাল, কর্মবাচ্য, by + সময় → had + V3।',
        'শেষে প্রতিটা বিন্দুতে টিক।',
      ],
      items: [
        q('mcq', 1, 'wbpsc.report', { prompt: { bn: 'বিন্দু থেকে প্রতিবেদন কোন কালে লেখা হয়?' }, options: ['Past tense', 'Future tense', 'Present continuous'], answer: 0, whyWrong: [null, 'ঘটনা ঘটে গেছে।', 'না।'] }, 'অতীত কাল।'),
        q('mcq', 1, 'wbpsc.report', { prompt: { bn: 'প্রথম বাক্যে কী থাকা উচিত?' }, options: ['What, who, where and when', 'Only the weather', 'A thank-you note'], answer: 0, whyWrong: [null, 'অপ্রাসঙ্গিক।', 'শেষের জিনিস।'] }, 'চার প্রশ্ন।'),
        q('mcq', 2, 'wbpsc.report', { prompt: { en: 'By evening, 120 people ___ blood.', bn: 'ক্রিয়া।' }, options: ['donate', 'had donated', 'will donate'], answer: 1, whyWrong: ['বর্তমান।', null, 'ভবিষ্যৎ।'] }, 'by + সময় → past perfect।'),
        q('mcq', 2, 'wbpsc.report', { prompt: { bn: 'শেষ দু মিনিটে সবচেয়ে জরুরি কাজ কী?' }, options: ['Tick off every given point', 'Add a new heading', 'Rewrite everything'], answer: 0, whyWrong: [null, 'অপ্রয়োজন।', 'সময় নেই।'] }, 'বিন্দুতে টিক।'),
        q('mcq', 3, 'wbpsc.report', { prompt: { bn: 'বিন্দুতে নেই এমন কোন সংযোজন নিরাপদ?' }, options: ['"many of them college students" (a small natural detail)', '"Rs 5 lakh was spent" (a new figure)', '"The Chief Minister attended" (a new event)'], answer: 0, whyWrong: [null, 'বানানো সংখ্যা।', 'বানানো ঘটনা।'] }, 'তথ্য বানানো নয়।'),
        q('mcq', 3, 'wbpsc.report', { prompt: { en: 'The organisers announced that such camps ___ held every six months.', bn: 'ক্রিয়া।' }, options: ['will be', 'would be', 'are'], answer: 1, whyWrong: ['অতীতের পরে would।', null, 'কাল মেলে না।'] }, 'would — এই নিয়ম।'),
        q('fill', 1, 'wbpsc.report', { prompt: { en: 'A blood donation camp ___ organised at Kalna on 14 November.', bn: 'কর্মবাচ্য।' }, accept: ['was'] }, 'was organised — এই নিয়ম।'),
        q('fill', 2, 'wbpsc.report', { prompt: { en: 'Every donor ___ given a certificate.', bn: 'কর্মবাচ্য।' }, accept: ['was'] }, 'was given — এই নিয়ম।'),
        q('error', 2, 'wbpsc.report', { prompt: TAP, segments: ['The Block Development Officer', 'inaugurates', 'the camp in the morning.'], wrong: 1, fix: 'inaugurated' }, 'অতীত।'),
        q('error', 3, 'wbpsc.report', { prompt: TAP, segments: ['Doctors from the hospital', 'were examined', 'each donor carefully.'], wrong: 1, fix: 'examined' }, 'কর্তৃবাচ্য।'),
        q('order', 2, 'wbpsc.report', { prompt: { bn: 'প্রতিবেদনের অংশগুলো সাজাও।' }, answer: ['Blood Donation Camp Held at Kalna', 'A camp was organised at Kalna on 14 November.', 'The BDO inaugurated it, and doctors examined the donors.', 'By evening, 120 people had donated blood.'] }, 'শিরোনাম → প্রথম বাক্য → বিবরণ → ফল।'),
        q('translate', 2, 'wbpsc.report', { prompt: { bn: 'বিডিও শিবিরের উদ্বোধন করলেন।' }, accept: ['The BDO inaugurated the camp.', 'The Block Development Officer inaugurated the camp.', 'The camp was inaugurated by the BDO.', 'The camp was inaugurated by the Block Development Officer.'] }, 'অতীত।'),
        q('translate', 3, 'wbpsc.report', { prompt: { bn: 'সন্ধ্যার মধ্যে ১২০ জন রক্ত দিয়েছিলেন।' }, accept: ['By evening, 120 people had donated blood.', 'By evening, 120 persons had donated blood.', 'By the evening, 120 people had donated blood.', 'By evening, one hundred and twenty people had donated blood.'] }, 'past perfect — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Timed précis', bn: 'সময় ধরে précis' },
      minutes: 12,
      concepts: ['wbpsc.precis'],
      learn: `নিচের গদ্যাংশটা (৯৩ শব্দ) দিয়ে সময় ধরে précis-এর অনুশীলন:\n\n> ${P_CAMP}\n\nসময়ের ভাগ (মোটামুটি ১২ মিনিটের কাজ): **৩ মিনিট পড়া** (দু-বার — একবার মূল ভাব, একবার বিন্দু), **২ মিনিট মূল বিন্দুর তালিকা** (শব্দে), **৫ মিনিট লেখা** (এক অনুচ্ছেদ, নিজের ভাষায়, প্রায় এক-তৃতীয়াংশ — ৩০–৩৫ শব্দ), **২ মিনিট শব্দ গোনা আর শিরোনাম।** মূল বিন্দু: রক্ত রোজ দরকার; ভয়ে লোকে দেয় না; দেওয়া সহজ, নিরাপদ, দ্রুত সেরে ওঠা; এক দানে একাধিক রোগী; তরুণরা এগিয়ে এলে অভাব থাকবে না। **বাদ:** "ten minutes", "small prick", "free health check" — উদাহরণ আর খুঁটিনাটি।`,
      why: 'précis-এ নম্বর হারানোর কারণ প্রায় সবসময় সময় — হয় পড়তেই বেশি সময় যায়, নয়তো খসড়া দু-বার লিখতে গিয়ে শেষ হয় না। একটা নির্দিষ্ট সময়ভাগ অভ্যাস করলে পরীক্ষায় এক খসড়াতেই পরিচ্ছন্ন উত্তর আসে।',
      concept: `**সময়ভাগ (প্রায় ১২ মিনিট)**

| মিনিট | কাজ |
|---|---|
| ৩ | দু-বার পড়া |
| ২ | মূল বিন্দু — শব্দে |
| ৫ | লেখা — এক অনুচ্ছেদ, নিজের ভাষা |
| ২ | শব্দ গোনা, শিরোনাম, মেলানো |

**রাখো / বাদ দাও**
| রাখো | বাদ দাও |
|---|---|
| blood needed daily; fear stops donors | "ten minutes", "small prick" |
| donation is safe, quick recovery | "within a day or two" |
| one donation helps several patients | "separated into parts" |
| young donors can end shortage | "free health check" |

**নমুনা précis (৩০ শব্দ)**
| **Fear Should Not Stop Blood Donation** |
|---|
| Hospitals need blood daily, yet fear keeps many from donating. Donation is quick and safe, recovery is fast, and one donation helps several patients. Young donors can end the shortage. |

**শব্দ গোনা দ্রুত**
| হাতের লেখায় এক লাইনে কত শব্দ — আগে গুনে রাখো; লাইন × গড় = আন্দাজ, শেষে নিখুঁত গুনে নিচে লেখো |`,
      explain: `**"yet" — দুটো বাক্য এক করে:**
"Hospitals need blood daily, **yet** fear keeps many from donating" — প্রয়োজন আর বাধা এক বাক্যে।

**তালিকা ছোট করা:**
গদ্যাংশে "ten minutes, small prick, same day" — précis-এ এক শব্দে "quick and safe"। খুঁটিনাটির জায়গায় সাধারণ শব্দ — précis-এর মূল কৌশল (L6-04)।

**শিরোনাম — মূল বার্তা:**
"Blood Donation" একটু অস্পষ্ট; "Fear Should Not Stop Blood Donation" গদ্যাংশের বক্তব্য ধরে।

**নিজের ভাষা — কিন্তু অর্থ একই:**
মূল শব্দ "overcome their fear" → "Young donors can end the shortage" — অর্থ একই, শব্দ নিজের।

**এক খসড়া:**
সময় ধরে অনুশীলনে খসড়া না লিখে সরাসরি পরিচ্ছন্ন অনুচ্ছেদ লেখার অভ্যাস করো — বিন্দুর তালিকাই তোমার খসড়া।

**মনে রাখার উপায়:** "৩-২-৫-২: পড়ো, বাছো, লেখো, গোনো।"

**পরীক্ষার ফাঁদ:** "ten minutes", "free health check"-এর মতো চোখে-লাগা খুঁটিনাটি précis-এ ঢুকিয়ে দেওয়া — মূল ভাব নয়, উদাহরণ; শব্দসীমা ছাড়িয়ে যায়।`,
      rules: [
        { formula: 'Time split: read 3 → points 2 → write 5 → count and title 2', note: 'সময়ভাগ।' },
        { formula: 'Keep ideas, drop examples and figures · one paragraph · about one-third · title from the message', note: 'précis-এর নিয়ম।' },
      ],
      examples: [
        ex('হাসপাতালে রোজ রক্ত লাগে, তবু ভয়ে অনেকে দেন না।', 'Hospitals need blood daily, yet fear keeps many from donating.', 'yet — মনে রাখো।'),
        ex('রক্তদান দ্রুত আর নিরাপদ।', 'Blood donation is quick and safe.', 'সাধারণ শব্দ।'),
        ex('এক দানে একাধিক রোগী উপকৃত হন।', 'One donation helps several patients.', 'মূল বিন্দু।'),
        ex('তরুণ দাতারা অভাব মেটাতে পারেন।', 'Young donors can end the shortage.', 'সিদ্ধান্ত।'),
        ex('শরীর দ্রুত সেরে ওঠে।', 'Recovery is fast.', 'ছোট করা।'),
        ex('শব্দসংখ্যা নিচে লেখো।', 'Write the word count at the end.', 'মেলানো।'),
      ],
      translate: [
        { bn: 'হাসপাতালে রোজ রক্ত লাগে, তবু ভয়ে অনেকে দেন না।', en: 'Hospitals need blood daily, yet fear keeps many from donating.', literal: 'In hospital daily blood is needed, still due to fear many do not give.', note: 'keep from + -ing — মনে রাখো।' },
        { bn: 'এক দানে একাধিক রোগী উপকৃত হন।', en: 'One donation helps several patients.' },
        { bn: 'তরুণ দাতারা অভাব মেটাতে পারেন।', en: 'Young donors can end the shortage.' },
        { bn: 'রক্তদান দ্রুত আর নিরাপদ।', en: 'Blood donation is quick and safe.' },
      ],
      rightWrong: [
        { wrong: 'Donating takes ten minutes, the needle causes a small prick, and donors get a free health check.', right: 'Blood donation is quick and safe.', why: 'খুঁটিনাটি বাদ।' },
        { wrong: 'Title: Blood', right: 'Title: Fear Should Not Stop Blood Donation', why: 'বার্তা ধরে।' },
        { wrong: 'Writing a full rough draft and running out of time.', right: 'Using the point list as the draft and writing once.', why: 'এক খসড়া।' },
      ],
      mistakes: [
        { title: 'সংখ্যা আর উদাহরণ রাখা', body: '"ten minutes", "a day or two" — précis-এ সাধারণ শব্দে বদলাও।' },
        { title: 'শব্দ না গোনা', body: 'শেষ দু মিনিট শব্দ গোনার জন্য রাখো, সংখ্যাটা নিচে লেখো।' },
      ],
      realLife: 'দপ্তরে লম্বা সার্কুলার এলে বসকে দু-তিন লাইনে জানাতে হয় "এতে কী বলা হয়েছে" — ঠিক এই précis-এর দক্ষতা।',
      revision: [
        '৩-২-৫-২: পড়া, বিন্দু, লেখা, গোনা।',
        'ভাব রাখো, উদাহরণ আর সংখ্যা বাদ।',
        'এক অনুচ্ছেদ, নিজের ভাষা, প্রায় এক-তৃতীয়াংশ।',
        'শিরোনাম বার্তা থেকে।',
      ],
      items: [
        q('mcq', 1, 'wbpsc.precis', { prompt: { bn: 'গদ্যাংশ ৯৩ শব্দ। précis মোটামুটি কত শব্দ?' }, options: ['About 30–35', 'About 90', 'About 5'], answer: 0, whyWrong: [null, 'প্রায় সমান।', 'খুব কম।'] }, 'এক-তৃতীয়াংশ।'),
        q('mcq', 1, 'wbpsc.precis', { prompt: { bn: 'কোনটা précis থেকে বাদ যাবে?' }, options: ['"the needle causes only a small prick"', 'Fear stops many people from donating', 'One donation helps several patients'], answer: 0, whyWrong: [null, 'মূল ভাব।', 'মূল ভাব।'] }, 'খুঁটিনাটি বাদ।'),
        q('mcq', 2, 'wbpsc.precis', { prompt: { bn: 'গদ্যাংশের জন্য সবচেয়ে ভালো শিরোনাম?' }, options: ['Fear Should Not Stop Blood Donation', 'Needles', 'My Hospital Visit'], answer: 0, whyWrong: [null, 'খুঁটিনাটি।', 'বিষয়ের বাইরে।'] }, 'বার্তা ধরে।'),
        q('mcq', 2, 'wbpsc.precis', { prompt: { bn: 'সময়ভাগ ৩-২-৫-২-এ "২" (শেষ) কিসের জন্য?' }, options: ['Counting words, adding the title and checking', 'Reading the passage again from the start', 'Writing a second draft'], answer: 0, whyWrong: [null, 'পড়া শুরুতে।', 'সময় নেই।'] }, 'মেলানো।'),
        q('mcq', 3, 'wbpsc.precis', { prompt: { en: 'Which sentence best combines "blood is needed every day" and "many people never donate because they fear pain"?', bn: 'সংযোজন।' }, options: ['Hospitals need blood daily, yet fear keeps many from donating.', 'Blood is needed. People fear. They do not donate.', 'Every day blood, fear, no donation.'], answer: 0, whyWrong: [null, 'টুকরো বাক্য।', 'বাক্য নয়।'] }, 'yet দিয়ে এক বাক্য।'),
        q('mcq', 3, 'wbpsc.precis', { prompt: { bn: '"ten minutes, a small prick, back to work the same day" — précis-এ কীভাবে?' }, options: ['quick and safe', 'ten minutes and a small prick', 'leave it all out, including the idea'], answer: 0, whyWrong: [null, 'খুঁটিনাটি।', 'ভাবটাও বাদ যায়।'] }, 'সাধারণ শব্দ।'),
        q('fill', 1, 'wbpsc.precis', { prompt: { en: 'Hospitals need blood daily, ___ fear keeps many from donating.', bn: 'বিপরীত সংযোজক।' }, accept: ['yet', 'but'] }, 'yet — এই নিয়ম।'),
        q('fill', 2, 'wbpsc.precis', { prompt: { en: 'Fear keeps many people ___ donating blood.', bn: 'প্রিপোজিশন।' }, accept: ['from'] }, 'keep from — এই নিয়ম।'),
        q('error', 2, 'wbpsc.precis', { prompt: { bn: 'précis-এর কোন অংশ বাড়তি?' }, segments: ['Hospitals need blood daily, yet fear stops many donors.', 'Blood donation is quick and safe.', 'Regular donors also get a free health check every time.'], wrong: 2, fix: 'Young donors can end the shortage.' }, 'খুঁটিনাটি।'),
        q('error', 3, 'wbpsc.precis', { prompt: TAP, segments: ['One donation', 'help', 'several patients.'], wrong: 1, fix: 'helps' }, 'একবচন কর্তা।'),
        q('order', 2, 'wbpsc.precis', { prompt: { bn: 'সময় ধরে précis-এর ধাপগুলো সাজাও।' }, answer: ['Read the passage twice.', 'List the main points.', 'Write one paragraph.', 'Count the words and add a title.'] }, '৩-২-৫-২।'),
        q('translate', 2, 'wbpsc.precis', { prompt: { bn: 'তরুণ দাতারা অভাব মেটাতে পারেন।' }, accept: ['Young donors can end the shortage.', 'Young donors can make up the shortage.', 'Young donors can remove the shortage.', 'Young people can end the shortage.'] }, 'can end — এই নিয়ম।'),
        q('translate', 3, 'wbpsc.precis', { prompt: { bn: 'হাসপাতালে রোজ রক্ত লাগে, তবু ভয়ে অনেকে দেন না।' }, accept: ['Hospitals need blood daily, yet fear keeps many from donating.', 'Hospitals need blood every day, yet many people do not donate out of fear.', 'Hospitals need blood every day, but fear stops many from donating.', 'Hospitals need blood daily, but many do not donate because of fear.'] }, 'yet — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Self-check and improvement', bn: 'নিজে নম্বর দেওয়া আর উন্নতি' },
      minutes: 8,
      concepts: ['wbpsc.selfcheck'],
      learn: 'সময় ধরে লেখার পরে **নিজেই পরীক্ষক হও।** প্রতিটা উত্তরে চার মাপকাঠিতে নম্বর দাও (প্রতিটা ০–৩): **১) বিষয়বস্তু** — সব বিন্দু / মূল ভাব আছে? **২) কাঠামো** — শিরোনাম, প্রথম বাক্য, ক্রম ঠিক? **৩) ভাষা** — কাল, মিল, প্রিপোজিশন, বানান? **৪) সীমা আর সময়** — শব্দসীমায় আর সময়ের মধ্যে? মোট ১২-তে ৯+ হলে ভালো। তারপর **একটা ভুলের খাতা**: প্রতিটা ভুল (যেমন "inaugurates → inaugurated") তারিখসহ লেখো, আর পরের লেখার আগে খাতাটা দেখো। এক মাসে একই ভুল বারবার এলে সেই ব্যাকরণ অধ্যায় আবার পড়ো (L6-13, L4-11)।',
      why: 'শুধু লিখলে উন্নতি ধীর হয়, কারণ একই ভুল চলতেই থাকে। নিজে নম্বর দিলে দুর্বল দিকটা চোখে পড়ে, আর ভুলের খাতা দেখায় কোন ভুল অভ্যাস হয়ে গেছে। পরীক্ষার আগের মাসগুলোয় এই অভ্যাসটাই সবচেয়ে দ্রুত নম্বর বাড়ায়।',
      concept: `**চার মাপকাঠি (প্রতিটা ০–৩)**

| মাপকাঠি | ৩ | ১ |
|---|---|---|
| বিষয়বস্তু | সব বিন্দু / মূল ভাব | অর্ধেক বাদ |
| কাঠামো | শিরোনাম, প্রথম বাক্য, ক্রম ঠিক | এলোমেলো |
| ভাষা | ১–২টা ছোট ভুল | প্রতি লাইনে ভুল |
| সীমা আর সময় | সীমার ±১০%, সময়ে শেষ | অনেক বেশি / অসম্পূর্ণ |

**ভুলের খাতা — নমুনা**
| তারিখ | ভুল | ঠিক | কোন অধ্যায় |
|---|---|---|---|
| ২ নভেম্বর | The BDO inaugurates | inaugurated | L6-08 |
| ৯ নভেম্বর | discussed about | discussed | L6-13 |
| ৯ নভেম্বর | 92-word précis (limit 35) | ~35 words | L6-04 |

**সাপ্তাহিক চক্র**
| দিন | কাজ |
|---|---|
| ১ | সময় ধরে প্রতিবেদন + নিজে নম্বর |
| ২ | সময় ধরে précis + নিজে নম্বর |
| ৩ | ভুলের খাতা দেখে সেই অধ্যায়ের অনুশীলন |`,
      explain: `**নিজের প্রতি সৎ থাকো:**
নিজের খাতায় নম্বর দেওয়ার সময় একদিন পরে পড়ো — সঙ্গে সঙ্গে পড়লে মাথা যা ভেবেছিল তা-ই দেখে, যা লিখেছ তা নয়।

**পুনরাবৃত্ত ভুল — আসল সমস্যা:**
একবার "discussed about" লেখা অসাবধানতা; তিনবার লেখা মানে নিয়মটাই পরিষ্কার নয় — তখন সেই অধ্যায়ের অনুশীলন আবার করো।

**উন্নতি মাপো:**
প্রতিটা উত্তরের মোট (১২-তে) একটা তালিকায় রাখো; চার সপ্তাহে গড় বাড়ছে কিনা দেখো।

**অন্য কাউকে দেখাও:**
সম্ভব হলে কোনো সহপাঠী বা শিক্ষককে মাঝে মাঝে খাতা দেখাও — নিজের চোখে যে ভুল পড়ে না, অন্যের চোখে পড়ে।

**মনে রাখার উপায়:** "লেখো, একদিন পরে নম্বর দাও, ভুল খাতায় তোলো, পুনরাবৃত্ত ভুলে অধ্যায় খোলো।"

**পরীক্ষার ফাঁদ:** শুধু নতুন নতুন বিষয়ে লিখে যাওয়া, পুরোনো ভুল না দেখা — তাহলে পরীক্ষার খাতাতেও সেই একই ভুলগুলো ফিরে আসে।`,
      rules: [
        { formula: 'Score each answer: content · structure · language · limit and time (0–3 each, 12 total)', note: 'চার মাপকাঠি।' },
        { formula: 'Keep a mistake log with date, error, correction and chapter; repeated error → redo that chapter', note: 'ভুলের খাতা।' },
      ],
      examples: [
        ex('নিজের উত্তর একদিন পরে পড়ো।', 'Read your own answer a day later.', 'সৎ মূল্যায়ন।'),
        ex('প্রতিটা ভুল তারিখসহ খাতায় লেখো।', 'Write every mistake in a notebook with the date.', 'ভুলের খাতা।'),
        ex('একই ভুল বারবার হলে অধ্যায়টা আবার পড়ো।', 'If the same mistake keeps coming back, study that chapter again.', 'পুনরাবৃত্তি।'),
        ex('চার সপ্তাহে তোমার গড় নম্বর বাড়ছে কিনা দেখো।', 'See whether your average score rises over four weeks.', 'উন্নতি মাপা।'),
        ex('মাঝে মাঝে শিক্ষককে খাতা দেখাও।', 'Show your answers to a teacher from time to time.', 'অন্যের চোখ।'),
        ex('বারোয় নয় বা তার বেশি ভালো।', 'A score of nine or more out of twelve is good.', 'মাপকাঠি।'),
      ],
      translate: [
        { bn: 'একই ভুল বারবার হলে অধ্যায়টা আবার পড়ো।', en: 'If the same mistake keeps coming back, study that chapter again.', literal: 'If same mistake happens again and again, read the chapter again.', note: 'keeps coming back — মনে রাখো।' },
        { bn: 'নিজের উত্তর একদিন পরে পড়ো।', en: 'Read your own answer a day later.' },
        { bn: 'প্রতিটা ভুল তারিখসহ খাতায় লেখো।', en: 'Write every mistake in a notebook with the date.' },
        { bn: 'মাঝে মাঝে শিক্ষককে খাতা দেখাও।', en: 'Show your answers to a teacher from time to time.' },
      ],
      rightWrong: [
        { wrong: 'Writing a new answer every day without checking the old ones.', right: 'Scoring each answer and keeping a mistake log.', why: 'ভুল ধরা।' },
        { wrong: 'Marking your own answer right after writing it.', right: 'Marking your own answer a day later.', why: 'তাজা চোখ।' },
        { wrong: 'Ignoring a mistake that appears three times.', right: 'Studying the chapter again after a mistake appears three times.', why: 'পুনরাবৃত্ত ভুল।' },
      ],
      mistakes: [
        { title: 'শুধু লেখা, মেলানো নয়', body: 'মেলানো ছাড়া লেখা অনুশীলনে ভুলগুলোই পাকা হয়।' },
        { title: 'নিজেকে বেশি নম্বর দেওয়া', body: 'একদিন পরে, চার মাপকাঠি ধরে — "মোটামুটি ঠিক" নয়।' },
      ],
      realLife: 'যে কোনো দক্ষতায় — রান্না থেকে গাড়ি চালানো — উন্নতি আসে "করো, দেখো, শোধরাও" চক্রে। লেখার অনুশীলনে ভুলের খাতা সেই চক্রের লিখিত রূপ।',
      revision: [
        'চার মাপকাঠি: বিষয়বস্তু, কাঠামো, ভাষা, সীমা-সময় (০–৩ করে, মোট ১২)।',
        'একদিন পরে নিজে নম্বর দাও।',
        'ভুলের খাতা: তারিখ, ভুল, ঠিক, অধ্যায়।',
        'পুনরাবৃত্ত ভুল → সেই অধ্যায় আবার।',
      ],
      items: [
        q('mcq', 1, 'wbpsc.selfcheck', { prompt: { bn: 'নিজের উত্তরে নম্বর দেওয়ার সবচেয়ে ভালো সময় কখন?' }, options: ['A day later', 'Immediately after writing', 'Never'], answer: 0, whyWrong: [null, 'মাথা যা ভেবেছিল তা-ই দেখে।', 'উন্নতি হয় না।'] }, 'একদিন পরে।'),
        q('mcq', 1, 'wbpsc.selfcheck', { prompt: { bn: 'ভুলের খাতায় কী লিখবে?' }, options: ['Date, mistake, correction and chapter', 'Only the marks', 'Nothing — just remember'], answer: 0, whyWrong: [null, 'ভুলটা হারিয়ে যায়।', 'মনে থাকে না।'] }, 'চার ঘর।'),
        q('mcq', 2, 'wbpsc.selfcheck', { prompt: { bn: 'একই ভুল তিনবার হলো। কী করবে?' }, options: ['Study the related chapter again', 'Ignore it', 'Stop writing'], answer: 0, whyWrong: [null, 'পাকা হবে।', 'সমাধান নয়।'] }, 'অধ্যায় আবার।'),
        q('mcq', 2, 'wbpsc.selfcheck', { prompt: { bn: 'চার মাপকাঠির কোনটা "শব্দসীমায় আর সময়ে শেষ"?' }, options: ['Limit and time', 'Content', 'Structure'], answer: 0, whyWrong: [null, 'বিন্দু / ভাব।', 'শিরোনাম, ক্রম।'] }, 'সীমা আর সময়।'),
        q('mcq', 3, 'wbpsc.selfcheck', { prompt: { bn: 'প্রতিবেদনে সব বিন্দু আছে, কাঠামো ঠিক, কিন্তু সব বর্তমান কালে। কোন মাপকাঠিতে নম্বর কম?' }, options: ['Language', 'Content', 'Structure'], answer: 0, whyWrong: [null, 'বিন্দু আছে।', 'ঠিক আছে।'] }, 'ভাষা।'),
        q('mcq', 3, 'wbpsc.selfcheck', { prompt: { bn: 'উন্নতি হচ্ছে কিনা কীভাবে বুঝবে?' }, options: ['Track the average score out of 12 over four weeks', 'Count the pages written', 'Guess'], answer: 0, whyWrong: [null, 'পরিমাণ মান নয়।', 'অনুমান।'] }, 'গড় নম্বর।'),
        q('fill', 1, 'wbpsc.selfcheck', { prompt: { en: 'Read your own answer a day ___.', bn: '"পরে"' }, accept: ['later'] }, 'a day later — এই নিয়ম।'),
        q('fill', 2, 'wbpsc.selfcheck', { prompt: { en: 'If the same mistake keeps coming ___, study that chapter again.', bn: '"ফিরে"' }, accept: ['back'] }, 'keep coming back — এই নিয়ম।'),
        q('error', 2, 'wbpsc.selfcheck', { prompt: { bn: 'সাপ্তাহিক চক্রের কোন অংশ ভুল?' }, segments: ['Day 1: a timed report, self-scored.', 'Day 2: a timed précis, self-scored.', 'Day 3: throw away the mistake log.'], wrong: 2, fix: 'Day 3: practise the chapters from the mistake log.' }, 'ভুলের খাতা কাজে লাগাও।'),
        q('error', 3, 'wbpsc.selfcheck', { prompt: TAP, segments: ['My average score', 'have risen', 'from seven to ten.'], wrong: 1, fix: 'has risen' }, 'কর্তা score — একবচন।'),
        q('order', 2, 'wbpsc.selfcheck', { prompt: { bn: 'উন্নতির চক্রটা সাজাও।' }, answer: ['Write a timed answer.', 'Score it a day later.', 'Log the mistakes.', 'Practise the weak chapter.'] }, 'চক্র।'),
        q('translate', 2, 'wbpsc.selfcheck', { prompt: { bn: 'নিজের উত্তর একদিন পরে পড়ো।' }, accept: ['Read your own answer a day later.', 'Read your answer a day later.', 'Read your own answer the next day.', 'Read your answer the next day.'] }, 'a day later — এই নিয়ম।'),
        q('translate', 3, 'wbpsc.selfcheck', { prompt: { bn: 'একই ভুল বারবার হলে অধ্যায়টা আবার পড়ো।' }, accept: ['If the same mistake keeps coming back, study that chapter again.', 'If you keep making the same mistake, study that chapter again.', 'If the same mistake is repeated, study the chapter again.', 'If the same mistake keeps happening, read that chapter again.'] }, 'keep + -ing — এই নিয়ম।'),
      ],
    }),
    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Mock paper 1 (Clerkship English)', bn: 'মক পেপার ১ — Clerkship ইংরেজি' },
      minutes: 40,
      concepts: ['wbpsc.report', 'wbpsc.precis', 'trans.paragraph', 'wbpsc.selfcheck'],
      learn: 'এটা Clerkship Part-II ইংরেজির তিন কাজের একটা পূর্ণ **অনুশীলন পেপার** — বিন্দু থেকে প্রতিবেদন, গদ্যাংশ সংক্ষেপ আর ইংরেজিতে অনুবাদ। **নিয়ম:** খাতা-কলম নাও, ঘড়িতে **৩০ মিনিট** ধরো (Part-II-এর ১ ঘণ্টায় বাংলাও লিখতে হয়; প্রথমবার ৪০ মিনিট নিতে পারো), তিনটে প্রশ্নের উত্তর লেখো, তারপর মডেল উত্তর মিলিয়ে Part 4-এর চার মাপকাঠিতে নিজে নম্বর দাও। শেষে নিচের ছোট প্রশ্নগুলো করো — অ্যাপ নিজে মিলিয়ে দেয়। **নম্বর ভাগ (১৫ + ১৫ + ২০ = ৫০)** ২০১৯-এর পেপারের মতো; নতুন স্কিমে ভাগ বলা নেই। প্রশ্নগুলো নতুন লেখা, আগের বছরের প্রশ্ন নয়। আসল পেপারে précis-এর গদ্যাংশ আরও লম্বা হতে পারে (২০১৯-এ ২৩০–২৮০ শব্দ), তাই এটা দিয়ে শুরু করে পরে লম্বা গদ্যাংশ ধরো।',
      why: 'প্রতিবেদনে বিন্দু বাড়িয়ে লিখতে হয়, précis-এ গদ্যাংশ কমাতে হয়, আর অনুবাদে সব কথা সমান রেখে ভাষা বদলাতে হয়। এক বসায় তিনটে পরপর লিখলে মাথাকে দ্রুত দিক বদলাতে হয়, ঠিক যেমন পরীক্ষার হলে। পূর্ণ পেপার ঘড়ি ধরে লিখলে বোঝা যায় কোন কাজে সময় বেশি যাচ্ছে আর কোথায় নম্বর হারাচ্ছ।',
      concept: `**পেপার (সময় ৩০ মিনিট · পূর্ণমান ৫০)**

**1. Draft a report on the basis of the points given below. (15)**
free health camp — Kalyanpur Gram Panchayat office — Sunday, 9 February — organised by the Block Health Office — doctors from the block primary health centre — about 300 villagers examined — free medicines, blood-sugar and blood-pressure tests — 12 patients referred to the district hospital — Panchayat Pradhan thanked the health team — camp to be held every three months

**2. Make a précis of the following passage and add a suitable title. (15)**
> Government offices today keep many of their records on computers, and citizens can apply for certificates, pay taxes and track their files online. This has reduced crowding at counters and cut down the time that people once spent travelling to offices again and again. However, the change has also created new duties for office staff. A clerk must now keep passwords safe, take regular backups of data and help citizens who are not familiar with computers. If records are lost or leaked, the damage can be far greater than with paper files. Digital work, therefore, demands not only speed but also care and responsibility.

**3. Translate into English. (20)**
আমাদের গ্রামে আগে কোনো গ্রন্থাগার ছিল না। পাঁচ বছর আগে কয়েকজন যুবক একটা ছোট ঘরে মাত্র পঞ্চাশটা বই নিয়ে একটা গ্রন্থাগার শুরু করেন। প্রথমে খুব কম লোক সেখানে আসতেন। এখন সেখানে দু হাজারেরও বেশি বই আছে। প্রতিদিন বিকেলে ছাত্রছাত্রীরা সেখানে পড়তে আসে। যাদের বই কেনার সামর্থ্য নেই, তারা বিনামূল্যে বই ধার নিতে পারে। গত বছর এই গ্রন্থাগারের তিনজন পাঠক সরকারি চাকরি পেয়েছেন। গ্রামের মানুষ এখন একটা বড় ঘর তৈরি করার কথা ভাবছেন।`,
      explain: `**মডেল উত্তর**

**1. Report**
**Free Health Camp Held at Kalyanpur**
Kalyanpur, 10 February: A free health camp was organised by the Block Health Office at the Kalyanpur Gram Panchayat office on Sunday, 9 February. Doctors from the block primary health centre examined about 300 villagers during the day. Blood-sugar and blood-pressure tests were done free of cost, and medicines were distributed to the patients. Twelve patients who needed further treatment were referred to the district hospital. At the end of the camp, the Panchayat Pradhan thanked the health team for their service. It was announced that such camps would be held every three months.

**2. Précis (৪২ শব্দ — মূল ১০৪)**
**Digital Offices Need Careful Staff**
Online records and services have reduced crowding and travel for citizens. But clerks must now protect passwords, back up data and guide people unfamiliar with computers, since lost or leaked records cause serious harm. Digital work needs responsibility as well as speed.

**3. Translation**
Earlier, there was no library in our village. Five years ago, a few young men started a library in a small room with only fifty books. At first, very few people came there. Now it has more than two thousand books. Every afternoon, students come there to read. Those who cannot afford to buy books can borrow them free of cost. Last year, three readers of this library got government jobs. The villagers are now thinking of building a bigger room.

**মিলিয়ে দেখো:** অনুবাদে কাল মিলেছে? "শুরু করেন", "আসতেন", "পেয়েছেন" (গত বছর) → simple past; "আছে", "আসে" → simple present; "ভাবছেন" → present continuous। আটটা বাক্যের একটাও বাদ যায়নি তো? প্রতিবেদনে "300 villagers", "12 patients referred", "every three months" — সব বিন্দু আছে? ভবিষ্যতের কথা "would be held" এসেছে? précis-এ সুবিধা আর নতুন দায়িত্ব — দুটো দিকই আছে? শব্দ গুনে নিচে লিখেছ?

**মনে রাখার উপায়:** "প্রতিবেদনে বাড়াও, précis-এ কমাও, অনুবাদে সমান রাখো।"

**পরীক্ষার ফাঁদ:** précis-এ শুধু সুবিধাগুলো লেখা ("online services reduce crowding") আর নতুন দায়িত্বের অংশ বাদ দেওয়া — গদ্যাংশের মূল বক্তব্য "however"-এর পরে; সেটা বাদ গেলে মূল ভাবই বাদ।`,
      rules: [
        { formula: 'One sitting, all three questions, against the clock; then compare with the model and score yourself', note: 'মক লেখার নিয়ম।' },
        { formula: 'In a précis, the idea after "however / but" is usually the main point — never drop it', note: 'précis-এর সূত্র।' },
      ],
      examples: [
        ex('ব্লক স্বাস্থ্য দপ্তর একটা বিনামূল্যে স্বাস্থ্য শিবির আয়োজন করল।', 'A free health camp was organised by the Block Health Office.', 'কর্মবাচ্য।'),
        ex('প্রায় ৩০০ গ্রামবাসীকে পরীক্ষা করা হলো।', 'About 300 villagers were examined.', 'সংখ্যা রাখো।'),
        ex('বারোজন রোগীকে জেলা হাসপাতালে পাঠানো হলো।', 'Twelve patients were referred to the district hospital.', 'refer — মনে রাখো।'),
        ex('ঘোষণা করা হলো যে প্রতি তিন মাসে এমন শিবির হবে।', 'It was announced that such camps would be held every three months.', 'would — মনে রাখো।'),
        ex('অনলাইন পরিষেবা ভিড় আর যাতায়াত কমিয়েছে।', 'Online services have reduced crowding and travel.', 'précis — মনে রাখো।'),
        ex('ডিজিটাল কাজে গতির সঙ্গে দায়িত্বও লাগে।', 'Digital work needs responsibility as well as speed.', 'সিদ্ধান্ত।'),
      ],
      translate: [
        { bn: 'বারোজন রোগীকে জেলা হাসপাতালে পাঠানো হলো।', en: 'Twelve patients were referred to the district hospital.', literal: 'Twelve patients were sent in district hospital.', note: 'refer to — মনে রাখো।' },
        { bn: 'ঘোষণা করা হলো যে প্রতি তিন মাসে এমন শিবির হবে।', en: 'It was announced that such camps would be held every three months.' },
        { bn: 'অনলাইন পরিষেবা ভিড় আর যাতায়াত কমিয়েছে।', en: 'Online services have reduced crowding and travel.' },
        { bn: 'ডিজিটাল কাজে গতির সঙ্গে দায়িত্বও লাগে।', en: 'Digital work needs responsibility as well as speed.' },
      ],
      rightWrong: [
        { wrong: 'Doctors examines about 300 villagers.', right: 'Doctors examined about 300 villagers.', why: 'অতীত কাল।' },
        { wrong: 'It was announced that such camps will be held every three months.', right: 'It was announced that such camps would be held every three months.', why: 'was announced অতীত, তাই পরীক্ষার নিয়মে would।' },
        { wrong: 'Précis: Online services reduce crowding and save time for citizens.', right: 'Précis: Online services help citizens, but clerks must now handle data with care.', why: '"however"-এর ভাব রাখো।' },
      ],
      mistakes: [
        { title: 'প্রতিবেদনে সংখ্যা বাদ', body: '"about 300", "12 patients" — বিন্দুর সংখ্যা প্রতিবেদনে রাখতেই হয় (précis-এ উল্টো — সংখ্যা সাধারণত বাদ)।' },
        { title: 'précis-এ একপেশে সারাংশ', body: 'গদ্যাংশে সুবিধা আর দায়িত্ব — দুটো দিক; সারাংশেও দুটোই।' },
      ],
      realLife: 'পঞ্চায়েত বা ব্লক অফিসে শিবিরের পরে প্রতিবেদন পাঠানো আর নতুন ডিজিটাল নির্দেশিকা সংক্ষেপে সহকর্মীদের জানানো — Clerkship-এর পরে এটাই রোজকার কাজ।',
      revision: [
        'এক বসায় তিনটে প্রশ্ন, ঘড়ি ধরে ৩০ মিনিট।',
        'প্রতিবেদনে সংখ্যা রাখো; précis-এ সাধারণত বাদ।',
        '"however"-এর পরের ভাব précis-এ রাখো।',
        'মডেল মিলিয়ে চার মাপকাঠিতে নম্বর।',
      ],
      items: [
        q('mcq', 1, 'wbpsc.report', { prompt: { bn: 'স্বাস্থ্য শিবিরের প্রতিবেদনের সবচেয়ে ভালো শিরোনাম?' }, options: ['Free Health Camp Held at Kalyanpur', 'A Sunday', 'Health Is Wealth'], answer: 0, whyWrong: [null, 'অস্পষ্ট।', 'রচনার শিরোনাম।'] }, 'খবর ধরে।'),
        q('mcq', 2, 'wbpsc.report', { prompt: { en: 'Twelve patients were ___ to the district hospital.', bn: 'শব্দ।' }, options: ['referred', 'preferred', 'reflected'], answer: 0, whyWrong: [null, 'অর্থ আলাদা।', 'অর্থ আলাদা।'] }, 'refer to — এই নিয়ম।'),
        q('mcq', 2, 'wbpsc.precis', { prompt: { bn: 'গদ্যাংশের মূল বক্তব্য কোথায়?' }, options: ['After "However": new duties of care for office staff', 'In the first line only: records are on computers', 'In the list of certificates and taxes'], answer: 0, whyWrong: [null, 'শুধু সূচনা।', 'খুঁটিনাটি।'] }, 'however-এর পরে।'),
        q('mcq', 3, 'wbpsc.precis', { prompt: { bn: 'précis-এর জন্য সবচেয়ে ভালো শিরোনাম?' }, options: ['Digital Offices Need Careful Staff', 'Computers', 'How to Pay Taxes Online'], answer: 0, whyWrong: [null, 'অস্পষ্ট।', 'খুঁটিনাটি।'] }, 'বার্তা ধরে।'),
        q('mcq', 3, 'wbpsc.report', { prompt: { en: 'It was announced that such camps ___ held every three months.', bn: 'ক্রিয়া।' }, options: ['would be', 'had', 'are being'], answer: 0, whyWrong: [null, 'had held মানে নিজেরাই আয়োজন করেছিল; শিবির তো আয়োজিত হয়।', 'are being মানে এখন চলছে।'] }, 'was announced অতীত, আর শিবির হবে পরে, তাই অতীতের চোখে ভবিষ্যৎ: would be + V3। It was said that a new road would be built.'),
        q('fill', 1, 'wbpsc.report', { prompt: { en: 'A free health camp was organised ___ the Block Health Office.', bn: 'কর্মবাচ্যের কর্তা।' }, accept: ['by'] }, 'by — এই নিয়ম।'),
        q('fill', 2, 'wbpsc.precis', { prompt: { en: 'Digital work needs responsibility as well ___ speed.', bn: 'জোড়া শব্দ।' }, accept: ['as'] }, 'as well as — এই নিয়ম।'),
        q('error', 2, 'wbpsc.report', { prompt: TAP, segments: ['Doctors from the health centre', 'examines', 'about 300 villagers.'], wrong: 1, fix: 'examined' }, 'অতীত।'),
        q('error', 3, 'wbpsc.precis', { prompt: { bn: 'précis-এর কোন অংশ বাড়তি?' }, segments: ['Online services have reduced crowding.', 'Citizens can apply for certificates, pay taxes and track files.', 'But clerks must now handle data with care.'], wrong: 1, fix: 'Clerks must also guide people new to computers.' }, 'তালিকা বাদ।'),
        q('order', 2, 'wbpsc.selfcheck', { prompt: { bn: 'মক লেখার ধাপগুলো সাজাও।' }, answer: ['Set the timer.', 'Write all three answers.', 'Compare with the model answers.', 'Score yourself and log the mistakes.'] }, 'মকের ক্রম।'),
        q('translate', 2, 'wbpsc.report', { prompt: { bn: 'প্রায় ৩০০ গ্রামবাসীকে পরীক্ষা করা হলো।' }, accept: ['About 300 villagers were examined.', 'About three hundred villagers were examined.', 'Nearly 300 villagers were examined.', 'Around 300 villagers were examined.'] }, 'কর্মবাচ্য।'),
        q('translate', 3, 'wbpsc.precis', { prompt: { bn: 'অনলাইন পরিষেবা ভিড় আর যাতায়াত কমিয়েছে।' }, accept: ['Online services have reduced crowding and travel.', 'Online services have reduced crowds and travel.', 'Online services have cut down crowding and travel.', 'Online services have reduced crowding and travelling.'] }, 'present perfect — এই নিয়ম।'),
        q('mcq', 2, 'trans.paragraph', { prompt: { bn: '"গত বছর তিনজন পাঠক সরকারি চাকরি পেয়েছেন।" — ঠিক অনুবাদ কোনটা?' }, options: ['Last year, three readers got government jobs.', 'Last year, three readers have got government jobs.', 'Last year, three readers get government jobs.'], answer: 0, whyWrong: [null, 'last year থাকলে have + V3 চলে না।', 'get বর্তমান কাল; ঘটনাটা গত বছরের।'] }, 'বাংলায় "পেয়েছেন" থাকলেও "গত বছর" শেষ হয়ে যাওয়া সময়, তাই simple past: got।'),
        q('translate', 3, 'trans.paragraph', { prompt: { bn: 'আমাদের গ্রামে আগে কোনো গ্রন্থাগার ছিল না।' }, accept: ['Earlier, there was no library in our village.', 'There was no library in our village earlier.', 'There was no library in our village before.', 'Previously, there was no library in our village.', 'Our village had no library earlier.', 'Earlier, our village had no library.', 'There used to be no library in our village.', 'Before, there was no library in our village.', 'Earlier, there was not any library in our village.', 'Formerly, there was no library in our village.'] }, '"ছিল না" মানে কোনো কিছুর অস্তিত্ব ছিল না, তাই There was no … দিয়ে শুরু: There was no library in our village.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: 'Mock paper 2 (Clerkship English)', bn: 'মক পেপার ২ — Clerkship ইংরেজি' },
      minutes: 40,
      concepts: ['wbpsc.report', 'wbpsc.precis', 'trans.paragraph', 'wbpsc.selfcheck'],
      learn: 'দ্বিতীয় **অনুশীলন পেপার** — নিয়ম আগের মতো: **৩০ মিনিট ঘড়ি ধরে** তিনটে প্রশ্ন লেখো, মডেল মিলিয়ে নিজে নম্বর দাও, শেষে অ্যাপের ছোট প্রশ্ন। এবার প্রতিবেদনটা **দাপ্তরিক প্রতিবেদন** — সংবাদপত্রের নয়: শুরুতে "To / From / Subject", তারপর তথ্য, শেষে সুপারিশ আর সই (L6-08)। মক ১-এর ভুলের খাতা আগে একবার দেখে নাও, যাতে একই ভুল আবার না হয়। নম্বর ভাগ (১৫ + ১৫ + ২০) ২০১৯-এর পেপারের মতো; প্রশ্নগুলো নতুন লেখা, আগের বছরের প্রশ্ন নয়।',
      why: 'প্রশ্নে "report" লেখা থাকলেও কোনটা সংবাদপত্রের ধাঁচ আর কোনটা অফিসের ধাঁচ — তা প্রশ্নের ভাষা থেকে বুঝতে হয় ("for a newspaper" না "to the Block Development Officer")। দুটো মকে দুটো ধাঁচ লিখলে পরীক্ষায় যে কোনোটা এলে আটকাবে না।',
      concept: `**পেপার (সময় ৩০ মিনিট · পূর্ণমান ৫০)**

**1. As the Panchayat Secretary of Sonapur, draft a report to the Block Development Officer on the following points. (15)**
heavy rain, 14–16 August — river embankment broken near Sonapur — about 80 houses damaged, two village roads under water — 150 families shifted to the primary school — dry food and drinking water supplied by the Panchayat — no loss of life — urgent need: tarpaulin sheets, bleaching powder, repair of the embankment

**2. Make a précis of the following passage and add a suitable title. (15)**
> Ponds were once the lifeline of Bengal's villages. They stored rainwater, kept wells full, supplied fish and gave people a place to bathe and wash. In recent decades, many ponds have been filled up for houses and shops, while others have been choked by weeds and waste. As a result, groundwater levels have fallen in many areas, and the villages flood more easily during heavy rain because the water has nowhere to go. Reviving old ponds costs far less than building new water projects. If village communities clean and protect their ponds, they can secure water, food and safety for the coming generations.

**3. Translate into English. (20)**
রহিম একজন গরিব মাঝি। সে প্রতিদিন ভোরে নৌকা নিয়ে নদীতে যায়। এক সন্ধ্যায় হঠাৎ ঝড় উঠল। রহিম যখন বাড়ি ফিরছিল, তখন সে একটা শিশুর কান্না শুনতে পেল। সে দেখল, একটা ছোট নৌকা ডুবে যাচ্ছে। নিজের প্রাণের কথা না ভেবে সে জলে ঝাঁপ দিল এবং শিশুটিকে বাঁচাল। শিশুটির বাবা তাকে অনেক টাকা দিতে চাইলেন, কিন্তু রহিম নিল না। সে বলল, "মানুষকে সাহায্য করা আমার কর্তব্য।" পরের দিন গ্রামের সবাই তার সাহসের প্রশংসা করল।`,
      explain: `**মডেল উত্তর**

**1. Report (দাপ্তরিক)**
To
The Block Development Officer
Sonapur Block

From
The Secretary, Sonapur Gram Panchayat

Date: 17 August
Subject: Report on flood damage in Sonapur

Sir,
Due to heavy rain from 14 to 16 August, the river embankment near Sonapur broke, and water entered the village. About 80 houses have been damaged, and two village roads are still under water. A total of 150 families have been shifted to the local primary school, where dry food and drinking water are being supplied by the Panchayat. Fortunately, there has been no loss of life.
There is an urgent need for tarpaulin sheets and bleaching powder. It is also requested that the broken embankment be repaired at the earliest to prevent further flooding.

Yours faithfully,
(Signature)
Secretary, Sonapur Gram Panchayat

**2. Précis (৩৪ শব্দ — মূল ১০৩)**
**Revive Village Ponds**
Village ponds once stored water and supported daily life, but many have been filled or polluted. This has lowered groundwater and increased flooding. Reviving ponds is cheap and can secure water, food and safety.

**3. Translation**
Rahim is a poor boatman. Every day at dawn, he goes to the river with his boat. One evening, a storm suddenly arose. While Rahim was returning home, he heard a child crying. He saw that a small boat was sinking. Without thinking of his own life, he jumped into the water and saved the child. The child's father wanted to give him a lot of money, but Rahim did not take it. He said, "It is my duty to help people." The next day, everyone in the village praised his courage.

**মিলিয়ে দেখো:** অনুবাদে অভ্যাস → simple present (goes), চলছিল এমন কাজ → was returning, was sinking, একবার ঘটা কাজ → simple past (heard, jumped, saved)? দাপ্তরিক প্রতিবেদনে To-From-Date-Subject আছে? প্রয়োজনের তালিকা আর অনুরোধ আছে? précis-এ কারণ (filled, polluted) → ফল (groundwater, flood) → সমাধান (revive) — তিন ধাপ আছে?

**মনে রাখার উপায়:** "প্রশ্নে কাকে লেখা — দেখে ধাঁচ: সংবাদপত্র হলে শিরোনাম, অফিস হলে To-From-Subject।"

**পরীক্ষার ফাঁদ:** দাপ্তরিক প্রতিবেদনে সংবাদপত্রের মতো শিরোনাম আর "Sonapur, 17 August:" দিয়ে শুরু করা — প্রশ্নে "to the Block Development Officer" থাকলে অফিসের ধাঁচ।`,
      rules: [
        { formula: '"Report to an officer" → To · From · Date · Subject · facts · needs/request · signature', note: 'দাপ্তরিক ধাঁচ।' },
        { formula: 'Précis of a problem passage: cause → effect → solution, in one paragraph', note: 'précis-এর ছক।' },
      ],
      examples: [
        ex('সোনাপুরের কাছে নদীবাঁধ ভেঙে গেছে।', 'The river embankment near Sonapur has broken.', 'প্রতিবেদন।'),
        ex('প্রায় ৮০টা বাড়ি ক্ষতিগ্রস্ত হয়েছে।', 'About 80 houses have been damaged.', 'present perfect passive — মনে রাখো।'),
        ex('১৫০টা পরিবারকে প্রাথমিক বিদ্যালয়ে সরানো হয়েছে।', '150 families have been shifted to the primary school.', 'shift — মনে রাখো।'),
        ex('অনুরোধ, যত তাড়াতাড়ি সম্ভব বাঁধটা মেরামত করা হোক।', 'It is requested that the embankment be repaired at the earliest.', 'দাপ্তরিক অনুরোধ।'),
        ex('অনেক পুকুর ভরাট বা দূষিত হয়ে গেছে।', 'Many ponds have been filled or polluted.', 'précis — মনে রাখো।'),
        ex('পুকুর বাঁচানো সস্তা।', 'Reviving ponds is cheap.', 'gerund কর্তা।'),
      ],
      translate: [
        { bn: 'অনুরোধ, যত তাড়াতাড়ি সম্ভব বাঁধটা মেরামত করা হোক।', en: 'It is requested that the embankment be repaired at the earliest.', literal: 'Request, as soon as possible the dam may be repaired.', note: 'It is requested that … — মনে রাখো।' },
        { bn: 'প্রায় ৮০টা বাড়ি ক্ষতিগ্রস্ত হয়েছে।', en: 'About 80 houses have been damaged.' },
        { bn: 'অনেক পুকুর ভরাট বা দূষিত হয়ে গেছে।', en: 'Many ponds have been filled or polluted.' },
        { bn: 'পুকুর বাঁচানো সস্তা।', en: 'Reviving ponds is cheap.' },
      ],
      rightWrong: [
        { wrong: 'Flood Hits Sonapur (as the start of a report to the BDO)', right: 'To / The Block Development Officer … Subject: Report on flood damage in Sonapur', why: 'দাপ্তরিক ধাঁচ।' },
        { wrong: 'About 80 houses has been damaged.', right: 'About 80 houses have been damaged.', why: 'houses — বহুবচন।' },
        { wrong: 'Précis: Ponds give fish and a place to bathe and wash.', right: 'Précis: Village ponds once stored water and supported daily life.', why: 'তালিকা নয়, সাধারণ ভাব।' },
      ],
      mistakes: [
        { title: 'ধাঁচ গুলিয়ে ফেলা', body: 'প্রশ্নে কাকে লেখা দেখো — সংবাদপত্র না অফিসার; ধাঁচ সেই অনুযায়ী।' },
        { title: 'সমাধান বাদ', body: 'সমস্যার গদ্যাংশে শেষের সমাধানটাই প্রায়ই মূল বার্তা — précis-এ রাখো।' },
      ],
      realLife: 'বন্যা, ঝড় বা আগুনের পরে পঞ্চায়েত আর ব্লক অফিস থেকে ঠিক এমন ক্ষয়ক্ষতির প্রতিবেদন ওপরের দপ্তরে যায়, তার ভিত্তিতেই ত্রাণ আসে।',
      revision: [
        'অফিসারকে প্রতিবেদন: To-From-Date-Subject, তথ্য, প্রয়োজন, সই।',
        'It is requested that … be + V3 — মনে রাখো।',
        'সমস্যার précis: কারণ → ফল → সমাধান।',
        'মক ১ আর মক ২-এর নম্বর পাশাপাশি মেলাও।',
      ],
      items: [
        q('mcq', 1, 'wbpsc.report', { prompt: { bn: '"Draft a report to the Block Development Officer" — কোন ধাঁচ?' }, options: ['Official: To, From, Date, Subject', 'Newspaper: headline and place-date line', 'A personal letter to a friend'], answer: 0, whyWrong: [null, 'সংবাদপত্রের জন্য।', 'অনানুষ্ঠানিক।'] }, 'দাপ্তরিক ধাঁচ।'),
        q('mcq', 1, 'wbpsc.precis', { prompt: { bn: 'পুকুরের গদ্যাংশের সবচেয়ে ভালো শিরোনাম?' }, options: ['Revive Village Ponds', 'Fish', 'Heavy Rain'], answer: 0, whyWrong: [null, 'খুঁটিনাটি।', 'বিষয়ের বাইরে।'] }, 'বার্তা ধরে।'),
        q('mcq', 2, 'wbpsc.report', { prompt: { en: 'About 80 houses ___ damaged.', bn: 'ক্রিয়া।' }, options: ['have been', 'has been', 'is'], answer: 0, whyWrong: [null, 'houses বহুবচন।', 'বহুবচন আর কাল দুটোই ভুল।'] }, 'have been — এই নিয়ম।'),
        q('mcq', 2, 'wbpsc.precis', { prompt: { bn: 'এই গদ্যাংশের précis-এর যুক্তিসংগত ক্রম কোনটা?' }, options: ['Past value → damage to ponds → effects → solution', 'Solution → fish → bathing', 'Only the effects'], answer: 0, whyWrong: [null, 'এলোমেলো।', 'অসম্পূর্ণ।'] }, 'কারণ → ফল → সমাধান।'),
        q('mcq', 3, 'wbpsc.report', { prompt: { bn: 'দাপ্তরিক প্রতিবেদনের অনুরোধ-বাক্য কোনটা?' }, options: ['It is requested that the embankment be repaired at the earliest.', 'Please do it fast, sir, otherwise we will die.', 'The embankment must repair.'], answer: 0, whyWrong: [null, 'আবেগপ্রবণ, অদাপ্তরিক।', 'ব্যাকরণে ভুল।'] }, 'দাপ্তরিক অনুরোধ।'),
        q('mcq', 3, 'wbpsc.precis', { prompt: { bn: '"stored rainwater, kept wells full, supplied fish and gave people a place to bathe" — précis-এ কীভাবে?' }, options: ['supported daily life', 'gave fish', 'leave the idea out completely'], answer: 0, whyWrong: [null, 'একটা খুঁটিনাটি।', 'ভাবটাও বাদ যায়।'] }, 'সাধারণ শব্দ।'),
        q('fill', 1, 'wbpsc.report', { prompt: { en: '150 families have been ___ to the primary school.', bn: '"সরানো"' }, accept: ['shifted', 'moved'] }, 'shifted — এই নিয়ম।'),
        q('fill', 2, 'wbpsc.report', { prompt: { en: 'It is requested that the embankment ___ repaired at the earliest.', bn: 'দাপ্তরিক অনুরোধের রূপ।' }, accept: ['be', 'may be', 'should be'] }, 'be + V3 — এই নিয়ম।'),
        q('error', 2, 'wbpsc.precis', { prompt: TAP, segments: ['Reviving ponds', 'are', 'cheap and useful.'], wrong: 1, fix: 'is' }, 'gerund কর্তা — একবচন।'),
        q('error', 3, 'wbpsc.report', { prompt: { bn: 'দাপ্তরিক প্রতিবেদনের কোন অংশ বেমানান?' }, segments: ['Subject: Report on flood damage in Sonapur', 'Sir, about 80 houses have been damaged.', 'Hope you are fine and your family is well.'], wrong: 2, fix: 'There is an urgent need for tarpaulin sheets.' }, 'ব্যক্তিগত কথা নয়।'),
        q('order', 2, 'wbpsc.report', { prompt: { bn: 'দাপ্তরিক প্রতিবেদনের অংশগুলো সাজাও।' }, answer: ['To, From, Date and Subject', 'Facts of the damage', 'Needs and request', 'Signature and designation'] }, 'দাপ্তরিক ক্রম।'),
        q('translate', 2, 'wbpsc.report', { prompt: { bn: 'প্রায় ৮০টা বাড়ি ক্ষতিগ্রস্ত হয়েছে।' }, accept: ['About 80 houses have been damaged.', 'About eighty houses have been damaged.', 'Nearly 80 houses have been damaged.', 'Around 80 houses have been damaged.'] }, 'have been — এই নিয়ম।'),
        q('translate', 3, 'wbpsc.precis', { prompt: { bn: 'অনেক পুকুর ভরাট বা দূষিত হয়ে গেছে।' }, accept: ['Many ponds have been filled or polluted.', 'Many ponds have been filled up or polluted.', 'Many ponds have either been filled or polluted.', 'Many ponds have been filled in or polluted.'] }, 'present perfect passive — এই নিয়ম।'),
        q('mcq', 2, 'trans.paragraph', { prompt: { en: 'While Rahim was returning home, he ___ a child crying.', bn: '"শুনতে পেল"' }, options: ['heard', 'was hearing', 'hears'], answer: 0, whyWrong: [null, 'শোনা একবারের ঘটনা; hear সাধারণত -ing রূপে বসে না।', 'বর্তমান কাল; ঘটনাটা অতীতের।'] }, 'চলতে থাকা কাজ was returning, তার মাঝে হঠাৎ ঘটা কাজ simple past: he heard a child crying।'),
        q('translate', 3, 'trans.paragraph', { prompt: { bn: 'নিজের প্রাণের কথা না ভেবে সে জলে ঝাঁপ দিল।' }, accept: ['Without thinking of his own life, he jumped into the water.', 'Without thinking about his own life, he jumped into the water.', 'He jumped into the water without thinking of his own life.', 'He jumped into the water without thinking about his own life.', 'Without caring for his own life, he jumped into the water.', 'Without thinking of his life, he jumped into the water.', 'Without thinking about his life, he jumped into the water.', 'He jumped into the water without caring for his own life.'] }, '"না ভেবে" = without + -ing: Without thinking of his own life, he jumped into the water.'),
      ],
    }),
  ],
};
