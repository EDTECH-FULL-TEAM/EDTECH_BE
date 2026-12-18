'use strict';

/**
 * L6-14 Writing Practice for WBPSC Exams (exam). Format: db/english/README.md. Check: npm run english:check
 *
 * Built from verified items only (roadmap §3 "Exam papers drive Level 6"): the official WBPSC 2023 Clerkship
 * scheme lists, for Part-II Group A English (50 marks), drafting a report from points/materials and condensing
 * a prose passage. Student text tells the learner to check the latest official notice. Nothing here claims a
 * WBCS Mains pattern (not yet verified, P1-09); the timed-practice parts are general and apply to any written
 * English paper. All sample points and passages are original.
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
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending. Exam facts limited to the verified 2023 Clerkship scheme.' },
  summary: {
    bn: 'WBPSC-র লিখিত ইংরেজির অনুশীলন: Clerkship Part-II-এর ইংরেজি অংশের দুই কাজ (২০২৩-এর সরকারি স্কিম অনুযায়ী) — বিন্দু থেকে প্রতিবেদন আর গদ্যাংশ সংক্ষেপ — সময় ধরে লেখা, নিজে মেলানোর তালিকা।',
    en: 'WBPSC written English practice: the verified Clerkship Part-II tasks — report from points and précis — done against the clock.',
  },
  prerequisites: ['L6-04', 'L6-08', 'L6-12'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Know the paper', bn: 'পেপারটা চেনো' },
      minutes: 8,
      concepts: ['wbpsc.paper'],
      learn: 'WBPSC Clerkship পরীক্ষার ২০২৩-এর সরকারি স্কিম অনুযায়ী Part-II-এর **Group A ইংরেজি (৫০ নম্বর)** অংশে দুটো কাজ: **১) দেওয়া বিন্দু বা তথ্য থেকে একটা প্রতিবেদন (report) লেখা**, আর **২) একটা গদ্যাংশ সংক্ষেপ করা (précis / summary)।** নতুন বিজ্ঞপ্তিতে নম্বর বা কাজ বদলাতে পারে — তাই আবেদনের সময় **psc.wb.gov.in-এর সর্বশেষ বিজ্ঞপ্তি আর সিলেবাস নিজে মিলিয়ে নাও।** এই অধ্যায়ে প্রতিবেদন (L6-08) আর précis (L6-04) — দুটোরই সময় ধরে অনুশীলন। পদ্ধতি একটাই: **প্রশ্ন পড়া → দু মিনিটে পরিকল্পনা → লেখা → শেষে মেলানো** (L6-12)।',
      why: 'লিখিত পেপারে কী আসবে জানা থাকলে প্রস্তুতি নির্দিষ্ট হয় — সব ধরনের লেখা নয়, এই দুটো কাজ বারবার সময় ধরে লেখাই সবচেয়ে কাজের। আবার যাচাই না করা "সিলেবাস"-এর ওপর ভরসা করলে ভুল জিনিসে সময় যায়; তাই সরকারি বিজ্ঞপ্তিই একমাত্র ভিত্তি।',
      concept: `**যাচাই করা অংশ (২০২৩-এর সরকারি স্কিম)**

| অংশ | কাজ | এই কোর্সে |
|---|---|---|
| Part-II, Group A — English (৫০ নম্বর) | বিন্দু / তথ্য থেকে প্রতিবেদন | L6-08 প্রতিবেদন লেখা |
| | গদ্যাংশ সংক্ষেপ | L6-04 précis, L6-05 summary |

**প্রতিটা কাজের চার ধাপ**
| ধাপ | প্রতিবেদন | précis |
|---|---|---|
| প্রশ্ন পড়া | কোন ধরন (সংবাদপত্র / দাপ্তরিক), শব্দসীমা | মূল অনুচ্ছেদের শব্দ, শব্দসীমা |
| পরিকল্পনা | বিন্দু সাজানো: কী-কবে-কোথায়-কেন-ফল | মূল ভাব এক লাইনে, বাদ দেওয়ার তালিকা |
| লেখা | শিরোনাম → ভূমিকা → বিবরণ → ফল | শিরোনাম → এক অনুচ্ছেদ |
| মেলানো | কাল (অতীত), তথ্য সব আছে? | শব্দ গোনা, নিজের ভাষা? |

**নিজের প্রস্তুতির নিয়ম**
| প্রতি সপ্তাহে ২টো প্রতিবেদন + ২টো précis, সময় ধরে |
|---|
| প্রতিটার পরে মেলানোর তালিকা দিয়ে নিজে নম্বর দাও |`,
      explain: `**কেন "সর্বশেষ বিজ্ঞপ্তি মিলিয়ে নাও":**
পরীক্ষার কাঠামো বিজ্ঞপ্তি অনুযায়ী বদলাতে পারে। এই অধ্যায়ের কাজ দুটো যে কোনো লিখিত ইংরেজি পেপারেও কাজে লাগে, কিন্তু নম্বর আর সময়ের হিসাব সবসময় নিজের পরীক্ষার বিজ্ঞপ্তি থেকে নেবে।

**সময়ের হিসাব — কীভাবে বানাবে:**
বিজ্ঞপ্তিতে পুরো পেপারের সময় আর প্রতিটা অংশের নম্বর থাকে। L6-12-এর নিয়ম — নম্বর অনুপাতে সময়, শুরুতে পড়া আর শেষে মেলানোর জন্য কয়েক মিনিট।

**দুটো কাজের পার্থক্য মনে রাখো:**
- প্রতিবেদন → তথ্য **বাড়িয়ে** গুছিয়ে লেখা (বিন্দু থেকে পূর্ণ বাক্য)।
- précis → তথ্য **কমিয়ে** মূল ভাব রাখা (মোটামুটি এক-তৃতীয়াংশ)।
উল্টো দিকের কাজ, তাই আলাদা করে অনুশীলন দরকার।

**মনে রাখার উপায়:** "প্রতিবেদন বাড়ায়, précis কমায়; সময় নম্বর থেকে; কাঠামো বিজ্ঞপ্তি থেকে।"

**পরীক্ষার ফাঁদ:** বন্ধুর মুখে শোনা বা কোনো ওয়েবসাইটের "সিলেবাস" ধরে প্রস্তুতি — নম্বর আর কাজ সরকারি বিজ্ঞপ্তি থেকেই নাও।`,
      rules: [
        { formula: 'Verified (2023 scheme): Part-II Group A English, 50 marks = report from points + précis of a passage', note: 'যাচাই করা অংশ।' },
        { formula: 'Always check the latest notice at psc.wb.gov.in before planning time and marks', note: 'সর্বশেষ বিজ্ঞপ্তি।' },
      ],
      examples: [
        ex('দেওয়া বিন্দু থেকে একটা প্রতিবেদন লেখো।', 'Write a report from the points given.', 'কাজ ১।'),
        ex('নিচের গদ্যাংশের সারসংক্ষেপ লেখো।', 'Write a précis of the passage below.', 'কাজ ২।'),
        ex('প্রতিবেদন তথ্য বাড়িয়ে লেখে।', 'A report expands the points into full sentences.', 'পার্থক্য।'),
        ex('সারসংক্ষেপ মূল ভাব রেখে ছোট করে।', 'A précis shortens a passage but keeps its main idea.', 'পার্থক্য।'),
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
      realLife: 'চাকরিতে ঢোকার পরেও কাজ এই দুটোই — তথ্য থেকে প্রতিবেদন বানানো আর লম্বা চিঠি বা নির্দেশ সংক্ষেপে নোট করা। পরীক্ষার প্রস্তুতি আসলে অফিসের দৈনন্দিন কাজের প্রস্তুতি।',
      revision: [
        '২০২৩-এর সরকারি স্কিম: Part-II Group A ইংরেজি (৫০) — প্রতিবেদন + গদ্যাংশ সংক্ষেপ।',
        'সর্বশেষ বিজ্ঞপ্তি psc.wb.gov.in থেকে মিলিয়ে নাও।',
        'প্রতিবেদন বাড়ায়, précis কমায়।',
        'প্রতি সপ্তাহে সময় ধরে ২ + ২ লেখা।',
      ],
      items: [
        q('mcq', 1, 'wbpsc.paper', { prompt: { bn: 'পরীক্ষার কাঠামো জানার সবচেয়ে নির্ভরযোগ্য উৎস কী?' }, options: ['The latest official WBPSC notice', 'A friend\'s guess', 'An old coaching leaflet'], answer: 0, whyWrong: [null, 'অনুমান।', 'পুরোনো হতে পারে।'] }, 'সরকারি বিজ্ঞপ্তি।'),
        q('mcq', 1, 'wbpsc.paper', { prompt: { bn: 'প্রতিবেদন আর précis-এর মূল পার্থক্য কী?' }, options: ['A report expands points; a précis shortens a passage', 'Both shorten a passage', 'Both are poems'], answer: 0, whyWrong: [null, 'প্রতিবেদন বাড়ায়।', 'না।'] }, 'উল্টো কাজ।'),
        q('mcq', 2, 'wbpsc.paper', { prompt: { bn: '২০২৩-এর সরকারি স্কিম অনুযায়ী Clerkship Part-II-এর ইংরেজি অংশের দুটো কাজ কী?' }, options: ['A report from points and a précis of a passage', 'A poem and a story', 'Only multiple-choice grammar'], answer: 0, whyWrong: [null, 'না।', 'লিখিত অংশ।'] }, 'যাচাই করা অংশ।'),
        q('mcq', 2, 'wbpsc.paper', { prompt: { bn: 'প্রতিটা অংশের সময় কীভাবে ঠিক করবে?' }, options: ['In proportion to its marks, from the notice', 'Equal time to every part regardless of marks', 'Whatever feels right on the day'], answer: 0, whyWrong: [null, 'নম্বর আলাদা হতে পারে।', 'পরিকল্পনাহীন।'] }, 'নম্বর অনুপাতে।'),
        q('mcq', 3, 'wbpsc.paper', { prompt: { bn: 'সাপ্তাহিক প্রস্তুতির সবচেয়ে কার্যকর অভ্যাস কোনটা?' }, options: ['Two timed reports and two timed précis, each self-checked', 'Reading model answers only', 'Writing one long essay a month'], answer: 0, whyWrong: [null, 'লেখার অভ্যাস হয় না।', 'পরীক্ষার কাজ নয়।'] }, 'সময় ধরে লেখা।'),
        q('mcq', 3, 'wbpsc.paper', { prompt: { bn: 'নতুন বিজ্ঞপ্তিতে নম্বর বদলেছে। কী করবে?' }, options: ['Follow the new notice and adjust the time plan', 'Ignore it and follow the 2023 scheme', 'Skip the English part'], answer: 0, whyWrong: [null, 'সর্বশেষটাই চলে।', 'নম্বর হারাবে।'] }, 'সর্বশেষ বিজ্ঞপ্তি।'),
        q('fill', 1, 'wbpsc.paper', { prompt: { en: 'Write a report from the points ___.', bn: '"দেওয়া"' }, accept: ['given'] }, 'the points given — এই নিয়ম।'),
        q('fill', 2, 'wbpsc.paper', { prompt: { en: 'Practise writing against the ___ every week.', bn: '"ঘড়ি"' }, accept: ['clock'] }, 'against the clock — এই নিয়ম।'),
        q('error', 2, 'wbpsc.paper', { prompt: { bn: 'প্রস্তুতির কোন অংশ ভুল?' }, segments: ['Read the latest notice,', 'plan time by marks,', 'and never write practice answers.'], wrong: 2, fix: 'and write timed practice answers.' }, 'লেখা দরকার।'),
        q('error', 3, 'wbpsc.paper', { prompt: TAP, segments: ['A précis', 'expand the passage', 'into a longer answer.'], wrong: 1, fix: 'shortens the passage' }, 'précis কমায়।'),
        q('order', 2, 'wbpsc.paper', { prompt: { bn: 'প্রতিটা কাজের ধাপগুলো সাজাও।' }, answer: ['Read the question.', 'Plan for two minutes.', 'Write the answer.', 'Check it at the end.'] }, 'চার ধাপ।'),
        q('translate', 2, 'wbpsc.paper', { prompt: { bn: 'সর্বশেষ বিজ্ঞপ্তি নিজে মিলিয়ে নাও।' }, accept: ['Check the latest official notice yourself.', 'Check the latest notice yourself.', 'Verify the latest notice yourself.', 'Check the latest official notification yourself.'] }, 'latest notice — এই নিয়ম।'),
        q('translate', 3, 'wbpsc.paper', { prompt: { bn: 'প্রতিবেদন তথ্য বাড়িয়ে লেখে, সারসংক্ষেপ ছোট করে।' }, accept: ['A report expands the points, while a précis shortens the passage.', 'A report expands the points, whereas a précis shortens the passage.', 'A report expands information, while a précis shortens it.', 'A report expands the facts, but a précis shortens the passage.'] }, 'পার্থক্য।'),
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
        ex('রক্তদান দ্রুত আর নিরাপদ।', 'Donation is quick and safe.', 'সাধারণ শব্দ।'),
        ex('এক দানে একাধিক রোগী উপকৃত হন।', 'One donation helps several patients.', 'মূল বিন্দু।'),
        ex('তরুণ দাতারা অভাব মেটাতে পারেন।', 'Young donors can end the shortage.', 'সিদ্ধান্ত।'),
        ex('শরীর দ্রুত সেরে ওঠে।', 'Recovery is fast.', 'ছোট করা।'),
        ex('শব্দসংখ্যা নিচে লেখো।', 'Write the word count at the end.', 'মেলানো।'),
      ],
      translate: [
        { bn: 'হাসপাতালে রোজ রক্ত লাগে, তবু ভয়ে অনেকে দেন না।', en: 'Hospitals need blood daily, yet fear keeps many from donating.', literal: 'In hospital daily blood is needed, still due to fear many do not give.', note: 'keep from + -ing — মনে রাখো।' },
        { bn: 'এক দানে একাধিক রোগী উপকৃত হন।', en: 'One donation helps several patients.' },
        { bn: 'তরুণ দাতারা অভাব মেটাতে পারেন।', en: 'Young donors can end the shortage.' },
        { bn: 'রক্তদান দ্রুত আর নিরাপদ।', en: 'Donation is quick and safe.' },
      ],
      rightWrong: [
        { wrong: 'Donating takes ten minutes, the needle causes a small prick, and donors get a free health check.', right: 'Donation is quick and safe.', why: 'খুঁটিনাটি বাদ।' },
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
        q('error', 2, 'wbpsc.precis', { prompt: { bn: 'précis-এর কোন অংশ বাড়তি?' }, segments: ['Hospitals need blood daily, yet fear stops many donors.', 'Donation is quick and safe.', 'Regular donors also get a free health check every time.'], wrong: 2, fix: 'Young donors can end the shortage.' }, 'খুঁটিনাটি।'),
        q('error', 3, 'wbpsc.precis', { prompt: TAP, segments: ['One donation', 'help', 'several patients.'], wrong: 1, fix: 'helps' }, 'একবচন কর্তা।'),
        q('order', 2, 'wbpsc.precis', { prompt: { bn: 'সময় ধরে précis-এর ধাপগুলো সাজাও।' }, answer: ['Read the passage twice.', 'List the main points.', 'Write one paragraph.', 'Count the words and add a title.'] }, '৩-২-৫-২।'),
        q('translate', 2, 'wbpsc.precis', { prompt: { bn: 'তরুণ দাতারা অভাব মেটাতে পারেন।' }, accept: ['Young donors can end the shortage.', 'Young donors can meet the shortage.', 'Young donors can remove the shortage.', 'Young people can end the shortage.'] }, 'can end — এই নিয়ম।'),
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
  ],
};
