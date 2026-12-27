'use strict';

/**
 * L6-15 Writing Practice for Police SI (exam). Format: db/english/README.md. Check: npm run english:check
 *
 * Verified (P1-10, official WBPRB documents on prb.wb.gov.in: "Information to Applicants" for WB Police SI 2024,
 * 05-03-2024, and the revised Kolkata Police SI 2023 notice, 29-08-2023, identical wording): the Final Combined
 * Competitive Examination has Paper-II English, 50 marks, 1 hour, conventional type, with four items: drafting a
 * report from points or material supplied; translation into English; condensing a prose passage (summary/précis);
 * correct use of words, correction of sentences, common phrases, synonyms and antonyms. The preliminary exam has no
 * English section. Shape of the paper (checked 2026-12-27 on scans of the printed board papers, hosted by a coaching
 * site): Kolkata Police 30-12-2025 and WB Police 22-02-2026 both had report (about 200 words) OR précis 10,
 * translation 20, prepositions 5, sentences with idioms or word pairs 10, correction 5. The notice itself gives no
 * split. All points, passages and sentences here are original, not previous-year questions.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-15-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

const P_CYBER = 'Every week, many people in our state lose money to online fraud. The fraudster usually calls pretending to be a bank officer and says that the account will be blocked unless the customer shares a one-time password. Frightened, the customer gives the number, and within minutes the savings disappear. Banks never ask for such passwords on the phone. Anyone who receives such a call should cut it at once and report the number to the police or the national cyber crime helpline. Awareness is the strongest protection against this crime.';

module.exports = {
  id: 'L6-15',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending. Paper facts from the verified WBPRB notices (P1-10).' },
  summary: {
    bn: 'Police SI চূড়ান্ত পরীক্ষার ইংরেজি পেপারের (Paper-II, ৫০ নম্বর, ১ ঘণ্টা) চার কাজের অনুশীলন: বিন্দু থেকে প্রতিবেদন, ইংরেজিতে অনুবাদ, গদ্যাংশ সংক্ষেপ, আর শব্দের ঠিক ব্যবহার-বাক্য সংশোধন-প্রতিশব্দ-বিপরীত শব্দ — পুলিশি কাজের প্রসঙ্গে।',
    en: 'Police SI final exam English paper: report from points, translation into English, précis, and word usage and correction — in police contexts.',
  },
  prerequisites: ['L6-08', 'L6-10', 'L6-04', 'L6-13'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'The paper and the report from points', bn: 'পেপার চেনা আর বিন্দু থেকে প্রতিবেদন' },
      minutes: 12,
      concepts: ['police.report'],
      learn: 'West Bengal Police আর Kolkata Police-এর Sub-Inspector নিয়োগের সরকারি বিজ্ঞপ্তি (WBPRB, ২০২৪ আর ২০২৩) অনুযায়ী **চূড়ান্ত লিখিত পরীক্ষার Paper-II ইংরেজি — ৫০ নম্বর, ১ ঘণ্টা, লিখিত (conventional) উত্তর।** প্রশ্ন আসতে পারে এই চার বিষয়ের সব বা যে কোনোটা থেকে: **১) দেওয়া বিন্দু বা তথ্য থেকে প্রতিবেদন, ২) বাংলা (বা হিন্দি / উর্দু / নেপালি) থেকে ইংরেজিতে অনুবাদ, ৩) গদ্যাংশ সংক্ষেপ (précis / summary), ৪) শব্দের ঠিক ব্যবহার, বাক্য সংশোধন, প্রচলিত বাক্যাংশ, প্রতিশব্দ আর বিপরীত শব্দ।** প্রাথমিক পরীক্ষায় ইংরেজি অংশ নেই। চিঠি আর রচনা তালিকায় নেই। সর্বশেষ দুটো পেপারে সবচেয়ে বেশি নম্বর ছিল **অনুবাদে (২০)** (ছকটা নিচে)। প্রতিটা নতুন বিজ্ঞপ্তিতে prb.wb.gov.in থেকে মিলিয়ে নাও। এই অংশে প্রথম কাজ — **বিন্দু থেকে প্রতিবেদন,** পুলিশি প্রসঙ্গে: একটা ঘটনা (দুর্ঘটনা, চুরি, উদ্ধার) — **অতীত কাল, পূর্ণ বাক্য, সব বিন্দু, শিরোনাম।**',
      why: 'এক ঘণ্টায় পাঁচটা প্রশ্ন, তাই প্রতিবেদনের জন্য হাতে থাকে ১৫ মিনিটের মতো। পুলিশের কাজের সঙ্গে প্রতিবেদন সবচেয়ে কাছের: থানার General Diary, ঘটনার রিপোর্ট — সব ইংরেজিতে বা বাংলায় গুছিয়ে লিখতে হয়। পরীক্ষক তাই দেখেন তুমি তথ্য না হারিয়ে, ঠিক ক্রমে, পরিষ্কার ইংরেজিতে ঘটনা লিখতে পারো কিনা।',
      concept: `**Paper-II ইংরেজি (সরকারি বিজ্ঞপ্তি)**

| বিষয় | তথ্য |
|---|---|
| নম্বর / সময় | ৫০ / ১ ঘণ্টা |
| ধরন | লিখিত উত্তর (MCQ নয়) |
| কাজ | প্রতিবেদন · ইংরেজিতে অনুবাদ · précis / summary · শব্দ ব্যবহার, সংশোধন, বাক্যাংশ, প্রতিশব্দ-বিপরীত শব্দ |
| প্রাথমিক পরীক্ষা | ইংরেজি অংশ নেই |

**সর্বশেষ দুটো পেপারের ছক (Kolkata Police, ডিসেম্বর ২০২৫ আর West Bengal Police, ফেব্রুয়ারি ২০২৬):**
| প্রশ্ন | নম্বর | সময়ের ছক |
|---|---|---|
| সংবাদপত্রের প্রতিবেদন (প্রায় ২০০ শব্দ) **অথবা** précis | ১০ | ১৫ মিনিট |
| বাংলা থেকে ইংরেজি অনুবাদ (প্রায় ১০০ শব্দ) | ২০ | ২০ মিনিট |
| প্রিপোজিশন বসানো | ৫ | ৪ মিনিট |
| idiom বা শব্দ-জোড়া দিয়ে বাক্য | ১০ | ১০ মিনিট |
| বাক্য সংশোধন | ৫ | ৫ মিনিট |
| শেষে মেলানো | — | ৬ মিনিট |

সরকারি বিজ্ঞপ্তিতে নম্বর ভাগ বলা নেই, তাই পরের পেপারে ছক বদলাতে পারে।

**বিন্দু (নমুনা)**
| road accident — NH-12 near Krishnanagar — 3 March, about 6 a.m. — truck hit a cycle-van — two injured — police reached in 15 minutes — injured sent to district hospital — truck seized, driver arrested |
|---|

**নমুনা প্রতিবেদন**
| **Two Injured in Road Accident near Krishnanagar** |
|---|
| Krishnanagar, 3 March: Two people were injured when a truck hit a cycle-van on NH-12 near Krishnanagar at about 6 a.m. today. On receiving the information, a police team reached the spot within fifteen minutes. The injured were sent to the district hospital. The truck has been seized, and its driver has been arrested. A case has been started, and further investigation is going on. |

এটা কাঠামো বোঝার ছোট নমুনা। প্রায় ২০০ শব্দের প্রশ্নে কীভাবে লম্বা করবে, তার নমুনা মক পেপার ১ আর ২-এ।`,
      explain: `**কাল — দুই ধরনের:**
- ঘটে যাওয়া ঘটনা → অতীত: "a truck **hit** a cycle-van", "a police team **reached**"।
- এখনো যার ফল চলছে → present perfect: "The truck **has been seized**", "the driver **has been arrested**"।

**কর্মবাচ্য — পুলিশি প্রতিবেদনের স্বাভাবিক ভাষা:**
"The injured **were sent** to hospital", "A case **has been registered**" — কাজটা গুরুত্বপূর্ণ, কে করল তা নয়।

**পুলিশি শব্দভান্ডার:**
on receiving the information (খবর পেয়ে), reached the spot (ঘটনাস্থলে পৌঁছোল), seized (বাজেয়াপ্ত), arrested (গ্রেফতার), a case has been registered (মামলা রুজু হয়েছে), investigation is going on (তদন্ত চলছে)।

**তথ্য বানিও না:**
বিন্দুতে নাম নেই — নাম দিও না; আহতরা কেমন আছেন বলা না থাকলে "their condition is stable" লিখো না; নতুন সংখ্যাও নয়।

**মনে রাখার উপায়:** "ঘটনা অতীতে, ফল present perfect-এ, কাজ কর্মবাচ্যে, বিন্দু সব।"

**পরীক্ষার ফাঁদ:** "The driver is arrested" — বর্তমান কাল; ঠিক: "The driver **has been arrested**" বা "**was arrested**"।`,
      rules: [
        { formula: 'Paper-II English: 50 marks, 1 hour, written — report · translation into English · précis · usage/correction/phrases/synonyms-antonyms', note: 'সরকারি তালিকা।' },
        { formula: 'Report: headline → what, where, when → police action → result; past + present perfect passive', note: 'প্রতিবেদনের কাঠামো।' },
      ],
      examples: [
        ex('খবর পেয়ে পুলিশের একটা দল পনেরো মিনিটে ঘটনাস্থলে পৌঁছোল।', 'On receiving the information, a police team reached the spot within fifteen minutes.', 'পুলিশি বাক্যাংশ।'),
        ex('আহতদের জেলা হাসপাতালে পাঠানো হলো।', 'The injured were sent to the district hospital.', 'কর্মবাচ্য।'),
        ex('ট্রাকটা বাজেয়াপ্ত করা হয়েছে।', 'The truck has been seized.', 'present perfect passive — মনে রাখো।'),
        ex('চালককে গ্রেফতার করা হয়েছে।', 'The driver has been arrested.', 'present perfect passive — মনে রাখো।'),
        ex('একটা মামলা রুজু হয়েছে, তদন্ত চলছে।', 'A case has been registered, and the investigation is going on.', 'শেষ বাক্য।'),
        ex('একটা দ্রুতগামী ট্রাক একটা ভ্যানকে ধাক্কা মারল।', 'A speeding truck hit a cycle-van.', 'অতীত।'),
      ],
      translate: [
        { bn: 'খবর পেয়ে পুলিশের একটা দল ঘটনাস্থলে পৌঁছোল।', en: 'On receiving the information, a police team reached the spot.', literal: 'Getting news, a team of police reached at the place of incident.', note: 'reach — প্রিপোজিশন নয়।' },
        { bn: 'চালককে গ্রেফতার করা হয়েছে।', en: 'The driver has been arrested.', literal: 'The driver is arrested.', note: 'has been arrested — মনে রাখো।' },
        { bn: 'আহতদের জেলা হাসপাতালে পাঠানো হলো।', en: 'The injured were sent to the district hospital.' },
        { bn: 'একটা মামলা রুজু হয়েছে, তদন্ত চলছে।', en: 'A case has been registered, and the investigation is going on.' },
      ],
      rightWrong: [
        { wrong: 'The driver is arrested and the truck is seized.', right: 'The driver has been arrested, and the truck has been seized.', why: 'present perfect passive — মনে রাখো।' },
        { wrong: 'Police reached at the spot.', right: 'Police reached the spot.', why: 'reach — প্রিপোজিশন নয়।' },
        { wrong: 'Accident, NH-12, two injured, driver arrested.', right: 'Two people were injured in an accident on NH-12, and the driver was arrested.', why: 'পূর্ণ বাক্য।' },
      ],
      mistakes: [
        { title: 'চিঠির ধাঁচে লেখা', body: 'প্রতিবেদনে "Sir", "Yours faithfully" নয় — শিরোনাম, স্থান-তারিখ, তারপর ঘটনা।' },
        { title: 'বিন্দু বাদ', body: 'শেষে প্রশ্নের প্রতিটা বিন্দুতে টিক দাও — "15 minutes", "driver arrested" প্রায়ই বাদ পড়ে।' },
      ],
      realLife: 'থানায় যোগ দেওয়ার পর প্রতিদিনের কাজই এটা — ঘটনাস্থলের নোট থেকে গুছিয়ে রিপোর্ট লেখা। পরীক্ষার প্রতিবেদন সেই কাজের মহড়া।',
      revision: [
        'Paper-II ইংরেজি: ৫০ নম্বর, ১ ঘণ্টা, চার কাজ; চিঠি-রচনা তালিকায় নেই।',
        'শিরোনাম → কী-কোথায়-কবে → পুলিশের পদক্ষেপ → ফল।',
        'ঘটনা অতীতে; ফল has been + V3।',
        'reached the spot, seized, arrested, investigation is going on — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'police.report', { prompt: { bn: 'সরকারি বিজ্ঞপ্তি অনুযায়ী Police SI চূড়ান্ত পরীক্ষার ইংরেজি পেপারের নম্বর আর সময় কত?' }, options: ['50 marks, 1 hour', '100 marks, 3 hours', '20 marks, 30 minutes'], answer: 0, whyWrong: [null, 'না।', 'না।'] }, '৫০ / ১ ঘণ্টা।'),
        q('mcq', 1, 'police.report', { prompt: { bn: 'কোনটা সরকারি তালিকার কাজ নয়?' }, options: ['Writing a letter', 'Drafting a report from points', 'Translation into English'], answer: 0, whyWrong: [null, 'তালিকায় আছে।', 'তালিকায় আছে।'] }, 'চিঠি তালিকায় নেই।'),
        q('mcq', 2, 'police.report', { prompt: { en: 'The driver ___ arrested and is now in police custody.', bn: 'ক্রিয়া।' }, options: ['has been', 'is being', 'will'], answer: 0, whyWrong: [null, 'এখনো চলছে বোঝায়।', 'অসম্পূর্ণ।'] }, 'has been arrested — এই নিয়ম।'),
        q('mcq', 2, 'police.report', { prompt: { bn: '"খবর পেয়ে" — প্রতিবেদনের ইংরেজিতে কোনটা?' }, options: ['On receiving the information', 'In getting the news', 'After get the information'], answer: 0, whyWrong: [null, 'অস্বাভাবিক।', 'ব্যাকরণে ভুল।'] }, 'on + -ing — এই নিয়ম।'),
        q('mcq', 3, 'police.report', { prompt: { bn: 'বিন্দুতে আহতদের নাম নেই। কী করবে?' }, options: ['Write "two people" without names', 'Invent two names', 'Leave out the injured'], answer: 0, whyWrong: [null, 'তথ্য বানানো।', 'বিন্দু বাদ।'] }, 'তথ্য বানানো নয়।'),
        q('mcq', 3, 'police.report', { prompt: { bn: 'প্রতিবেদনের শেষ বাক্য হিসেবে কোনটা উপযুক্ত?' }, options: ['A case has been registered, and the investigation is going on.', 'Yours faithfully, OC.', 'I hope you liked my report.'], answer: 0, whyWrong: [null, 'চিঠির সমাপ্তি।', 'বেমানান।'] }, 'পুলিশি সমাপ্তি।'),
        q('fill', 1, 'police.report', { prompt: { en: 'A police team reached the ___ within fifteen minutes.', bn: '"ঘটনাস্থল"' }, accept: ['spot'] }, 'the spot — এই নিয়ম।'),
        q('fill', 2, 'police.report', { prompt: { en: 'The truck has been ___ by the police. (seize)', bn: 'ক্রিয়ার তৃতীয় রূপ।' }, accept: ['seized'] }, 'seized — এই নিয়ম।'),
        q('error', 2, 'police.report', { prompt: TAP, segments: ['The police team', 'reached at', 'the spot quickly.'], wrong: 1, fix: 'reached' }, 'reach — এই নিয়ম।'),
        q('error', 3, 'police.report', { prompt: TAP, segments: ['The injured', 'was sent', 'to the district hospital.'], wrong: 1, fix: 'were sent' }, 'the injured — বহুবচন।'),
        q('order', 2, 'police.report', { prompt: { bn: 'প্রতিবেদনের অংশগুলো সাজাও।' }, answer: ['Two Injured in Road Accident near Krishnanagar', 'A truck hit a cycle-van on NH-12 at about 6 a.m.', 'A police team reached the spot and sent the injured to hospital.', 'The driver has been arrested, and investigation is going on.'] }, 'শিরোনাম → ঘটনা → পদক্ষেপ → ফল।'),
        q('translate', 2, 'police.report', { prompt: { bn: 'চালককে গ্রেফতার করা হয়েছে।' }, accept: ['The driver has been arrested.', 'The driver was arrested.', 'Police have arrested the driver.', 'The police have arrested the driver.'] }, 'has been arrested — এই নিয়ম।'),
        q('translate', 3, 'police.report', { prompt: { bn: 'খবর পেয়ে পুলিশের একটা দল ঘটনাস্থলে পৌঁছোল।' }, accept: ['On receiving the information, a police team reached the spot.', 'On getting the information, a police team reached the spot.', 'After receiving the information, a police team reached the spot.', 'On receiving the news, a police team reached the spot.', 'Getting the information, a police team reached the spot.', 'On receiving the information, a team of police reached the spot.', 'On receiving the information, a police team arrived at the spot.'] }, 'on + -ing — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Translation into English', bn: 'ইংরেজিতে অনুবাদ — পুলিশি প্রসঙ্গ' },
      minutes: 12,
      concepts: ['police.translate'],
      learn: 'অনুবাদে (বাংলা → ইংরেজি) সাধারণত একটা ছোট অনুচ্ছেদ থাকে। পদ্ধতি L6-10-এর মতোই: **১) পুরো অনুচ্ছেদ পড়ে মূল ভাব বোঝো, ২) প্রতিটা বাক্যের কর্তা-ক্রিয়া-কাল ঠিক করো, ৩) স্বাভাবিক ইংরেজিতে লেখো — শব্দে শব্দে নয়।** পুলিশি প্রসঙ্গে চেনা শব্দ: **থানা** — police station, **অভিযোগ দায়ের করা** — lodge a complaint / file an FIR, **চুরি যাওয়া** — be stolen, **খোঁজ পাওয়া** — trace, **উদ্ধার করা** — recover / rescue, **সন্দেহভাজন** — suspect, **জিজ্ঞাসাবাদ** — questioning / interrogation, **নিখোঁজ** — missing, **টহল** — patrol। আর বাংলার "হয়েছে / হচ্ছে" — প্রায়ই কর্মবাচ্য: "মোবাইলটা উদ্ধার হয়েছে" → "The mobile phone **has been recovered**."',
      why: 'বাংলার বাক্যগঠন ইংরেজির থেকে আলাদা — বাংলায় কর্তা লুকিয়ে থাকে ("চুরি হয়েছে"), ক্রিয়া শেষে আসে। শব্দে শব্দে অনুবাদে "Stolen has happened"-এর মতো ভুল হয়। পুলিশি শব্দগুলোর ইংরেজি আগে থেকে জানা থাকলে পরীক্ষায় সময় বাঁচে আর ভাষা পেশাদার হয়।',
      concept: `**পুলিশি শব্দ — বাংলা → ইংরেজি**

| বাংলা | ইংরেজি |
|---|---|
| থানায় অভিযোগ দায়ের করা | lodge a complaint at the police station / file an FIR |
| চুরি হয়ে যাওয়া | be stolen |
| উদ্ধার করা (জিনিস) | recover |
| উদ্ধার করা (মানুষ) | rescue |
| সন্দেহভাজন | suspect |
| নিখোঁজ | missing |
| টহল দেওয়া | patrol |
| জামিন | bail |

**নমুনা অনুচ্ছেদ**
| বাংলা | ইংরেজি |
|---|---|
| গতকাল রাতে বাজারের একটা দোকান থেকে নগদ টাকা চুরি হয়। দোকানের মালিক আজ সকালে থানায় অভিযোগ দায়ের করেছেন। সিসিটিভি ফুটেজ দেখে পুলিশ দুজন সন্দেহভাজনকে চিহ্নিত করেছে। তাদের খোঁজ চলছে। | Last night, cash was stolen from a shop in the market. The shop owner lodged a complaint at the police station this morning. After checking the CCTV footage, the police have identified two suspects. A search for them is on. |`,
      explain: `**"চুরি হয়" — কর্মবাচ্য:**
বাংলায় কে চুরি করল জানা নেই → ইংরেজিতে কর্মবাচ্য: "Cash **was stolen**"। "Theft happened of cash" — অস্বাভাবিক।

**recover বনাম rescue:**
জিনিস উদ্ধার → recover (the stolen bike was recovered); মানুষ উদ্ধার → rescue (the child was rescued)।

**"খোঁজ চলছে":**
"A search for them **is on**" বা "**They are being searched for**" — দুটোই চলে; "Their search is going" — অস্বাভাবিক।

**কাল মেলাও:**
"গতকাল রাতে" → অতীত (was stolen); "দায়ের করেছেন" + "আজ সকালে" → সকালটা পেরিয়ে গেছে, তাই **simple past** (lodged this morning)। (সকাল থাকতেই বললে has lodged-ও চলে।) গতকাল, গত রাতে থাকলে সবসময় simple past।

**মনে রাখার উপায়:** "কর্তা লুকোনো হলে কর্মবাচ্য; জিনিস recover, মানুষ rescue; নির্দিষ্ট সময়ে simple past।"

**পরীক্ষার ফাঁদ:** "The owner has lodged a complaint yesterday" — "yesterday"-র মতো নির্দিষ্ট অতীত সময় থাকলে present perfect নয়, **simple past**: "The owner lodged a complaint yesterday."`,
      rules: [
        { formula: 'Hidden doer in Bengali → passive in English (was stolen, has been recovered)', note: 'কর্মবাচ্য।' },
        { formula: 'recover (things) · rescue (people) · lodge a complaint / file an FIR · suspect · missing', note: 'পুলিশি শব্দ।' },
      ],
      examples: [
        ex('গতকাল রাতে দোকান থেকে নগদ টাকা চুরি হয়।', 'Last night, cash was stolen from the shop.', 'কর্মবাচ্য।'),
        ex('মালিক থানায় অভিযোগ দায়ের করেছেন।', 'The owner has lodged a complaint at the police station.', 'lodge a complaint — মনে রাখো।'),
        ex('চুরি যাওয়া বাইকটা উদ্ধার হয়েছে।', 'The stolen bike has been recovered.', 'recover — মনে রাখো।'),
        ex('নিখোঁজ শিশুটিকে উদ্ধার করা হয়েছে।', 'The missing child has been rescued.', 'rescue — মনে রাখো।'),
        ex('পুলিশ দুজন সন্দেহভাজনকে চিহ্নিত করেছে।', 'The police have identified two suspects.', 'suspect — মনে রাখো।'),
        ex('রাতে পুলিশ এলাকায় টহল দেয়।', 'The police patrol the area at night.', 'patrol — মনে রাখো।'),
      ],
      translate: [
        { bn: 'গতকাল রাতে দোকান থেকে নগদ টাকা চুরি হয়।', en: 'Last night, cash was stolen from the shop.', literal: 'Yesterday night cash theft happened from shop.', note: 'কর্মবাচ্য।' },
        { bn: 'নিখোঁজ শিশুটিকে উদ্ধার করা হয়েছে।', en: 'The missing child has been rescued.', literal: 'The missing child has been recovered.', note: 'মানুষ — rescue।' },
        { bn: 'পুলিশ দুজন সন্দেহভাজনকে চিহ্নিত করেছে।', en: 'The police have identified two suspects.' },
        { bn: 'রাতে পুলিশ এলাকায় টহল দেয়।', en: 'The police patrol the area at night.' },
      ],
      rightWrong: [
        { wrong: 'Theft of cash happened from the shop last night.', right: 'Cash was stolen from the shop last night.', why: 'কর্মবাচ্য।' },
        { wrong: 'The missing child has been recovered.', right: 'The missing child has been rescued.', why: 'মানুষ — rescue।' },
        { wrong: 'The police has identified two suspects.', right: 'The police have identified two suspects.', why: 'police — বহুবচন।' },
      ],
      mistakes: [
        { title: '"The police is" — ভুল ব্যবহার', body: '**police** সবসময় বহুবচন ক্রিয়া নেয় — The police **are** / **have**।' },
        { title: 'শব্দে শব্দে অনুবাদ', body: '"খোঁজ চলছে" → "search is going" নয়; "A search is on" বা "They are being searched for"।' },
      ],
      realLife: 'অভিযোগকারী বাংলায় যা বলেন, অনেক সময় ইংরেজিতে নথিভুক্ত করতে হয় — এই অনুবাদের দক্ষতাই সেখানে লাগে।',
      revision: [
        'লুকোনো কর্তা → কর্মবাচ্য।',
        'জিনিস recover, মানুষ rescue।',
        'police → বহুবচন ক্রিয়া।',
        'নির্দিষ্ট অতীত সময় → simple past।',
      ],
      items: [
        q('mcq', 1, 'police.translate', { prompt: { bn: '"নিখোঁজ শিশুটিকে উদ্ধার করা হয়েছে" — কোন ক্রিয়া?' }, options: ['rescued', 'recovered', 'seized'], answer: 0, whyWrong: [null, 'জিনিসের জন্য।', 'বাজেয়াপ্ত।'] }, 'মানুষ — rescue।'),
        q('mcq', 1, 'police.translate', { prompt: { en: 'The police ___ reached the village.', bn: 'ক্রিয়া।' }, options: ['has', 'have', 'is'], answer: 1, whyWrong: ['police বহুবচন।', null, 'ভুল।'] }, 'police → have — এই নিয়ম।'),
        q('mcq', 2, 'police.translate', { prompt: { bn: '"থানায় অভিযোগ দায়ের করা" — স্বাভাবিক ইংরেজি?' }, options: ['lodge a complaint at the police station', 'give a complain in the thana', 'make a blame to police'], answer: 0, whyWrong: [null, 'complain ক্রিয়া, thana বাংলা।', 'অর্থহীন।'] }, 'lodge a complaint — এই নিয়ম।'),
        q('mcq', 2, 'police.translate', { prompt: { bn: '"গতকাল রাতে দোকান থেকে নগদ টাকা চুরি হয়।" — সবচেয়ে ভালো অনুবাদ?' }, options: ['Last night, cash was stolen from the shop.', 'Yesterday night cash theft happened from shop.', 'Cash stole from the shop last night.'], answer: 0, whyWrong: [null, 'শব্দে শব্দে।', 'কর্মবাচ্য লাগে।'] }, 'কর্মবাচ্য।'),
        q('mcq', 3, 'police.translate', { prompt: { bn: '"তাদের খোঁজ চলছে" — কোনটা স্বাভাবিক?' }, options: ['A search for them is on.', 'Their search is going.', 'They are searching.'], answer: 0, whyWrong: [null, 'অস্বাভাবিক।', 'অর্থ উল্টো — তারা খুঁজছে।'] }, 'a search is on — এই নিয়ম।'),
        q('mcq', 3, 'police.translate', { prompt: { en: 'The owner ___ a complaint at the police station yesterday.', bn: 'কাল।' }, options: ['lodged', 'has lodged', 'lodges'], answer: 0, whyWrong: [null, 'yesterday — present perfect নয়।', 'বর্তমান।'] }, 'simple past — এই নিয়ম।'),
        q('fill', 1, 'police.translate', { prompt: { en: 'The stolen bike has been ___. (উদ্ধার)', bn: 'জিনিস উদ্ধার।' }, accept: ['recovered'] }, 'recover — এই নিয়ম।'),
        q('fill', 2, 'police.translate', { prompt: { en: 'The police ___ the area every night. (টহল দেয়)', bn: 'ক্রিয়া।' }, accept: ['patrol'] }, 'patrol — এই নিয়ম।'),
        q('error', 2, 'police.translate', { prompt: TAP, segments: ['The police', 'has identified', 'two suspects.'], wrong: 1, fix: 'have identified' }, 'police → have — এই নিয়ম।'),
        q('error', 3, 'police.translate', { prompt: TAP, segments: ['Last night,', 'cash stole', 'from the shop.'], wrong: 1, fix: 'cash was stolen' }, 'কর্মবাচ্য।'),
        q('order', 2, 'police.translate', { prompt: { bn: 'অনুবাদের ধাপগুলো সাজাও।' }, answer: ['Read the whole Bengali passage.', 'Find the subject and tense of each sentence.', 'Write natural English sentences.', 'Check tense and passive forms.'] }, 'পদ্ধতি।'),
        q('translate', 2, 'police.translate', { prompt: { bn: 'চুরি যাওয়া বাইকটা উদ্ধার হয়েছে।' }, accept: ['The stolen bike has been recovered.', 'The stolen motorcycle has been recovered.', 'Police have recovered the stolen bike.', 'The police have recovered the stolen bike.', 'The stolen bike was recovered.', 'The stolen motorcycle was recovered.'] }, 'recover — এই নিয়ম।'),
        q('translate', 3, 'police.translate', { prompt: { bn: 'সিসিটিভি ফুটেজ দেখে পুলিশ দুজন সন্দেহভাজনকে চিহ্নিত করেছে।' }, accept: ['After checking the CCTV footage, the police have identified two suspects.', 'After examining the CCTV footage, the police have identified two suspects.', 'The police have identified two suspects from the CCTV footage.', 'After checking CCTV footage, police have identified two suspects.', 'The police have identified two suspects after checking the CCTV footage.'] }, 'after + -ing — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Précis of a prose passage', bn: 'গদ্যাংশ সংক্ষেপ' },
      minutes: 10,
      concepts: ['police.precis'],
      learn: `সংক্ষেপের নিয়ম L6-04-এর মতোই — **মূল ভাব রাখো, উদাহরণ আর খুঁটিনাটি বাদ দাও, নিজের ভাষায় এক অনুচ্ছেদ, মোটামুটি এক-তৃতীয়াংশ, শিরোনাম।** এক ঘণ্টার পেপারে সময় কম, তাই ধাপ ছোট: **২ মিনিট পড়া, ২ মিনিট বিন্দু, ৬ মিনিট লেখা, ১ মিনিট গোনা।** নিচের গদ্যাংশ (৯০ শব্দ) দিয়ে অনুশীলন:\n\n> ${P_CYBER}\n\nমূল বিন্দু: অনলাইন প্রতারণায় মানুষ টাকা হারাচ্ছেন; প্রতারক ব্যাংকের লোক সেজে OTP চায়; ব্যাংক কখনো ফোনে OTP চায় না; এমন ফোন কেটে পুলিশ বা সাইবার হেল্পলাইনে জানাও; সচেতনতাই সুরক্ষা।`,
      why: 'Police SI পরীক্ষার গদ্যাংশ প্রায়ই সমাজ, আইন বা অপরাধ-সচেতনতার বিষয়ে হতে পারে — তাই এমন বিষয়ে অনুশীলন কাজে লাগে। আর এক ঘণ্টায় চার কাজ থাকলে précis-এ বেশি সময় দেওয়া যায় না; ছোট নির্দিষ্ট ধাপ মানলে তাড়াহুড়োতেও উত্তর পরিচ্ছন্ন থাকে।',
      concept: `**রাখো / বাদ দাও**

| রাখো | বাদ দাও |
|---|---|
| online fraud causes heavy losses | "every week", "within minutes" |
| fraudster poses as bank officer, asks for OTP | the frightened customer's story in detail |
| banks never ask for OTP on phone | — |
| cut the call, report to police / cyber helpline | — |
| awareness protects | — |

**নমুনা précis (৩৫ শব্দ)**
| **Beware of OTP Fraud** |
|---|
| Many people lose money when fraudsters, posing as bank officers, ask for one-time passwords. Banks never ask for them by phone. Such calls should be cut and reported to the police. Awareness prevents this crime. |

**সময় (ছোট পেপারে)**
| ২ মিনিট পড়া · ২ মিনিট বিন্দু · ৬ মিনিট লেখা · ১ মিনিট গোনা |
|---|`,
      explain: `**"posing as" — এক শব্দে পরিচয় বদল:**
"calls pretending to be a bank officer" → "posing as bank officers" — ছোট আর নিখুঁত।

**গল্প ছোট করো:**
"Frightened, the customer gives the number, and within minutes the savings disappear" — précis-এ একটা অংশ: "many people lose money"।

**কর্মবাচ্য — পরামর্শে:**
"Anyone who receives such a call should cut it" → "Such calls should be cut and reported" — ছোট আর নৈর্ব্যক্তিক।

**শিরোনাম — সতর্কবার্তা:**
"Beware of OTP Fraud" — গদ্যাংশের বার্তা এক নজরে।

**মনে রাখার উপায়:** "২-২-৬-১: পড়ো, বাছো, লেখো, গোনো।"

**পরীক্ষার ফাঁদ:** গদ্যাংশের "national cyber crime helpline" বা "within minutes"-এর মতো খুঁটিনাটি সব রেখে দেওয়া — précis ছোট হয় না; মূল পরামর্শ "report to the police" যথেষ্ট।`,
      rules: [
        { formula: 'Short paper timing: read 2 → points 2 → write 6 → count 1', note: 'সময়।' },
        { formula: 'Keep the message and advice; drop stories, figures and repeated details; about one-third; title', note: 'précis — মনে রাখো।' },
      ],
      examples: [
        ex('প্রতারকরা ব্যাংকের লোক সেজে OTP চায়।', 'Fraudsters, posing as bank officers, ask for OTPs.', 'posing as — মনে রাখো।'),
        ex('ব্যাংক কখনো ফোনে OTP চায় না।', 'Banks never ask for OTPs by phone.', 'মূল বিন্দু।'),
        ex('এমন ফোন কেটে পুলিশকে জানানো উচিত।', 'Such calls should be cut and reported to the police.', 'কর্মবাচ্য।'),
        ex('সচেতনতাই এই অপরাধ ঠেকায়।', 'Awareness prevents this crime.', 'সিদ্ধান্ত।'),
        ex('অনেকে অনলাইন প্রতারণায় টাকা হারান।', 'Many people lose money to online fraud.', 'lose to — মনে রাখো।'),
        ex('OTP প্রতারণা থেকে সাবধান।', 'Beware of OTP fraud.', 'শিরোনাম।'),
      ],
      translate: [
        { bn: 'প্রতারকরা ব্যাংকের লোক সেজে OTP চায়।', en: 'Fraudsters, posing as bank officers, ask for OTPs.', literal: 'Frauds take the dress of bank man and want OTP.', note: 'pose as — মনে রাখো।' },
        { bn: 'ব্যাংক কখনো ফোনে OTP চায় না।', en: 'Banks never ask for OTPs by phone.' },
        { bn: 'এমন ফোন কেটে পুলিশকে জানানো উচিত।', en: 'Such calls should be cut and reported to the police.' },
        { bn: 'সচেতনতাই এই অপরাধ ঠেকায়।', en: 'Awareness prevents this crime.' },
      ],
      rightWrong: [
        { wrong: 'Frightened, the customer gives the number, and within minutes the savings disappear.', right: 'Many people lose money.', why: 'গল্প ছোট।' },
        { wrong: 'The fraudster calls pretending to be a bank officer.', right: 'Fraudsters pose as bank officers.', why: 'ছোট শব্দ।' },
        { wrong: 'Title: Phone', right: 'Title: Beware of OTP Fraud', why: 'বার্তা ধরে।' },
      ],
      mistakes: [
        { title: 'গদ্যাংশের বাক্য টুকে দেওয়া', body: 'নিজের ভাষায় — "pretending to be" → "posing as", "cut it at once" → "should be cut"।' },
        { title: 'পরামর্শ বাদ', body: 'গদ্যাংশের মূল উদ্দেশ্য সতর্ক করা — "report to the police" বাদ দিলে মূল ভাবই বাদ।' },
      ],
      realLife: 'থানায় সচেতনতা-প্রচারের জন্য লম্বা নির্দেশিকা ছোট পোস্টার বা ঘোষণায় বদলাতে হয় — সেটাই précis।',
      revision: [
        '২-২-৬-১ সময়ভাগ।',
        'বার্তা আর পরামর্শ রাখো; গল্প, সংখ্যা বাদ।',
        'এক-তৃতীয়াংশ, এক অনুচ্ছেদ, নিজের ভাষা।',
        'শিরোনাম — বার্তা ধরে।',
      ],
      items: [
        q('mcq', 1, 'police.precis', { prompt: { bn: '৯০ শব্দের গদ্যাংশের précis মোটামুটি কত শব্দ?' }, options: ['About 30', 'About 85', 'About 5'], answer: 0, whyWrong: [null, 'প্রায় সমান।', 'খুব কম।'] }, 'এক-তৃতীয়াংশ।'),
        q('mcq', 1, 'police.precis', { prompt: { bn: 'গদ্যাংশের সবচেয়ে ভালো শিরোনাম?' }, options: ['Beware of OTP Fraud', 'My Bank', 'Mobile Phones'], answer: 0, whyWrong: [null, 'বিষয়ের বাইরে।', 'অস্পষ্ট।'] }, 'বার্তা।'),
        q('mcq', 2, 'police.precis', { prompt: { bn: 'কোনটা précis থেকে বাদ যাবে?' }, options: ['"within minutes the savings disappear"', 'Banks never ask for OTPs by phone', 'Such calls should be reported'], answer: 0, whyWrong: [null, 'মূল বিন্দু।', 'মূল পরামর্শ।'] }, 'খুঁটিনাটি বাদ।'),
        q('mcq', 2, 'police.precis', { prompt: { bn: '"calls pretending to be a bank officer" — সংক্ষেপে?' }, options: ['posing as a bank officer', 'calling and calling', 'a bank officer himself'], answer: 0, whyWrong: [null, 'অর্থহীন।', 'অর্থ উল্টো।'] }, 'posing as — এই নিয়ম।'),
        q('mcq', 3, 'police.precis', { prompt: { bn: 'এক ঘণ্টার পেপারে précis-এর সময়ভাগ কোনটা যুক্তিসংগত?' }, options: ['About 11 minutes: read 2, points 2, write 6, count 1', 'About 40 minutes', 'About 2 minutes'], answer: 0, whyWrong: [null, 'বাকি কাজ অসম্পূর্ণ থাকবে।', 'খুব কম।'] }, 'সংক্ষিপ্ত সময়।'),
        q('mcq', 3, 'police.precis', { prompt: { bn: 'কোন বাক্য বাদ দিলে মূল ভাবই হারায়?' }, options: ['Such calls should be cut and reported to the police.', 'Within minutes the savings disappear.', 'Every week the losses continue.'], answer: 0, whyWrong: [null, 'খুঁটিনাটি।', 'খুঁটিনাটি।'] }, 'মূল পরামর্শ।'),
        q('fill', 1, 'police.precis', { prompt: { en: 'Banks never ask ___ OTPs by phone.', bn: 'প্রিপোজিশন।' }, accept: ['for'] }, 'ask for — এই নিয়ম।'),
        q('fill', 2, 'police.precis', { prompt: { en: 'Fraudsters, posing ___ bank officers, ask for passwords.', bn: 'প্রিপোজিশন।' }, accept: ['as'] }, 'pose as — এই নিয়ম।'),
        q('error', 2, 'police.precis', { prompt: { bn: 'précis-এর কোন অংশ বাড়তি?' }, segments: ['Fraudsters posing as bank officers ask for OTPs.', 'Banks never ask for them by phone.', 'The customer felt very frightened and his hands shook.'], wrong: 2, fix: 'Such calls should be reported to the police.' }, 'গল্প বাদ।'),
        q('error', 3, 'police.precis', { prompt: TAP, segments: ['Such calls', 'should be cut and report', 'to the police.'], wrong: 1, fix: 'should be cut and reported' }, 'দুটো V3।'),
        q('order', 2, 'police.precis', { prompt: { bn: 'précis-এর বাক্যগুলো সাজাও।' }, answer: ['Many people lose money to OTP fraud.', 'Fraudsters pose as bank officers.', 'Banks never ask for OTPs by phone.', 'Such calls should be reported to the police.'] }, 'যুক্তির ক্রম।'),
        q('translate', 2, 'police.precis', { prompt: { bn: 'ব্যাংক কখনো ফোনে OTP চায় না।' }, accept: ['Banks never ask for OTPs by phone.', 'Banks never ask for OTPs over the phone.', 'Banks never ask for an OTP on the phone.', 'A bank never asks for an OTP over the phone.'] }, 'ask for — এই নিয়ম।'),
        q('translate', 3, 'police.precis', { prompt: { bn: 'এমন ফোন কেটে পুলিশকে জানানো উচিত।' }, accept: ['Such calls should be cut and reported to the police.', 'Such calls should be disconnected and reported to the police.', 'One should cut such calls and report them to the police.', 'Such calls should be cut off and reported to the police.', 'Such calls should be cut and the police should be informed.'] }, 'কর্মবাচ্য।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Word usage, correction, phrases, synonyms and antonyms', bn: 'শব্দ ব্যবহার, সংশোধন, বাক্যাংশ, প্রতিশব্দ-বিপরীত শব্দ' },
      minutes: 10,
      concepts: ['police.usage'],
      learn: 'চতুর্থ কাজে ছোট ছোট প্রশ্ন — কিন্তু লিখিত, তাই উত্তর পুরো বাক্যে বা স্পষ্টভাবে লিখতে হয়। চার ধরন: **১) শব্দের ঠিক ব্যবহার** — দুটো কাছাকাছি শব্দ দিয়ে বাক্য (accept / except, loose / lose, principal / principle); **২) বাক্য সংশোধন** — ভুল বাক্য ঠিক করে পুরোটা আবার লেখো (L6-13-এর ক্রম: ক্রিয়া → বিশেষ্য/সর্বনাম → জোড়); **৩) প্রচলিত বাক্যাংশ** — অর্থ লিখে নিজের বাক্যে ব্যবহার (bring to book — শাস্তি দেওয়া, at large — পলাতক, take into custody — হেফাজতে নেওয়া); **৪) প্রতিশব্দ আর বিপরীত শব্দ** — এক শব্দে উত্তর (guilty ↔ innocent, arrest ↔ release, honest ≈ sincere)। লিখিত উত্তরের নিয়ম: **প্রশ্নের নম্বর ঠিক, পরিষ্কার হাতের লেখা, সংশোধিত বাক্য পুরোটা লেখো।**',
      why: 'এই কাজের নম্বর সবচেয়ে "নিশ্চিত" — প্রতিটা ছোট প্রশ্নের উত্তর হয় ঠিক, নয় ভুল। চেনা শব্দজোড় আর বাক্যাংশ জানা থাকলে কয়েক মিনিটে পুরো নম্বর তোলা যায়, আর বাকি সময়টা প্রতিবেদন আর অনুবাদের জন্য বাঁচে। পুলিশি প্রসঙ্গের বাক্যাংশ (at large, bring to book) সংবাদপত্র আর সরকারি নথিতেও খুব চলে।',
      concept: `**কাছাকাছি শব্দ**

| শব্দ | অর্থ | বাক্য |
|---|---|---|
| accept / except | গ্রহণ করা / বাদে | The officer accepted the complaint. All except one were released. |
| loose / lose | ঢিলে / হারানো | The lock was loose. Do not lose the receipt. |
| principal / principle | প্রধান / নীতি | The principal accused was arrested. He is a man of principle. |

**প্রচলিত বাক্যাংশ**
| বাক্যাংশ | অর্থ | বাক্য |
|---|---|---|
| at large | পলাতক, ধরা পড়েনি | The thief is still at large. |
| bring to book | শাস্তির ব্যবস্থা করা | The culprits will be brought to book. |
| take into custody | হেফাজতে নেওয়া | The suspect was taken into custody. |
| on duty / off duty | কর্তব্যরত / ছুটিতে | The constable was on duty at the gate. |

**বিপরীত শব্দ / প্রতিশব্দ**
| বিপরীত | প্রতিশব্দ |
|---|---|
| guilty ↔ innocent | honest ≈ sincere |
| arrest ↔ release | brave ≈ courageous |
| permanent ↔ temporary | prohibit ≈ forbid |

**সংশোধন — পুরো বাক্য লেখো**
| প্রশ্ন: The thief along with his friends were caught. |
|---|
| উত্তর: The thief along with his friends **was** caught. (along with — প্রথম কর্তাই ক্রিয়া ঠিক করে) |`,
      explain: `**along with / as well as / together with:**
এগুলোর আগের কর্তাই ক্রিয়া ঠিক করে — "The officer, **as well as** his men, **was** present."

**at large — "বড়" নয়:**
"The thief is at large" মানে চোর ধরা পড়েনি, পালিয়ে আছে। "The people at large" — সাধারণ জনগণ। প্রসঙ্গ দেখে অর্থ।

**bring to book — কর্মবাচ্যে বেশি:**
"The culprits **will be brought to book**" — অপরাধীদের শাস্তির ব্যবস্থা হবে।

**লিখিত পেপারে উত্তর — কতটা লিখবে:**
প্রশ্ন "Correct the sentence" হলে পুরো সংশোধিত বাক্য; "Use in a sentence" হলে নিজের নতুন বাক্য, অর্থ পরিষ্কার করে; "Give the antonym" হলে এক শব্দ।

**মনে রাখার উপায়:** "along with-এ প্রথম কর্তা; at large মানে পলাতক; সংশোধনে পুরো বাক্য।"

**পরীক্ষার ফাঁদ:** "The thief along with his friends were caught" — friends দেখে were মনে হয়; কিন্তু কর্তা "The thief", তাই **was**।`,
      rules: [
        { formula: 'along with / as well as / together with → verb agrees with the first subject', note: 'সংশোধনের চেনা নিয়ম।' },
        { formula: 'Correct → rewrite the whole sentence · Use in a sentence → a new sentence that shows the meaning · Antonym/synonym → one word', note: 'লিখিত উত্তরের নিয়ম।' },
      ],
      examples: [
        ex('চোরটা এখনো পলাতক।', 'The thief is still at large.', 'at large — মনে রাখো।'),
        ex('সন্দেহভাজনকে হেফাজতে নেওয়া হলো।', 'The suspect was taken into custody.', 'take into custody — মনে রাখো।'),
        ex('অপরাধীদের শাস্তির ব্যবস্থা হবে।', 'The culprits will be brought to book.', 'bring to book — মনে রাখো।'),
        ex('একজন বাদে সবাইকে ছেড়ে দেওয়া হলো।', 'All except one were released.', 'except — মনে রাখো।'),
        ex('রসিদটা হারিও না।', 'Do not lose the receipt.', 'lose — মনে রাখো।'),
        ex('অফিসার আর তাঁর সঙ্গীরা উপস্থিত ছিলেন।', 'The officer, as well as his men, was present.', 'as well as — মনে রাখো।'),
      ],
      translate: [
        { bn: 'চোরটা এখনো পলাতক।', en: 'The thief is still at large.', literal: 'The thief is still absconding.', note: 'at large — স্বাভাবিক বাক্যাংশ।' },
        { bn: 'সন্দেহভাজনকে হেফাজতে নেওয়া হলো।', en: 'The suspect was taken into custody.' },
        { bn: 'রসিদটা হারিও না।', en: 'Do not lose the receipt.' },
        { bn: 'একজন বাদে সবাইকে ছেড়ে দেওয়া হলো।', en: 'All except one were released.' },
      ],
      rightWrong: [
        { wrong: 'The thief along with his friends were caught.', right: 'The thief along with his friends was caught.', why: 'প্রথম কর্তা।' },
        { wrong: 'Do not loose the receipt.', right: 'Do not lose the receipt.', why: 'lose — হারানো।' },
        { wrong: 'The principle accused was arrested.', right: 'The principal accused was arrested.', why: 'principal — প্রধান।' },
      ],
      mistakes: [
        { title: 'সংশোধনে শুধু শব্দ লেখা', body: '"was" লিখে ছেড়ে দিও না — **পুরো সংশোধিত বাক্য** লেখো, যাতে পরীক্ষক এক নজরে দেখেন।' },
        { title: '"Use in a sentence"-এ অর্থহীন বাক্য', body: '"He is at large." — অর্থ স্পষ্ট নয়; "The thief who escaped from the lock-up is still at large." — অর্থ পরিষ্কার।' },
      ],
      realLife: 'সংবাদপত্রের অপরাধ-খবরে রোজ দেখা যায়: "The accused is still at large", "He was taken into custody" — এগুলো পড়তে পড়তে মুখস্থ হয়ে যায়; ইংরেজি সংবাদপত্রের এই পাতাটা নিয়মিত পড়ো।',
      revision: [
        'accept/except, loose/lose, principal/principle — মনে রাখো।',
        'at large = পলাতক; bring to book; take into custody।',
        'along with / as well as → প্রথম কর্তা।',
        'সংশোধনে পুরো বাক্য; ব্যবহারে অর্থ-স্পষ্ট বাক্য।',
      ],
      items: [
        q('mcq', 1, 'police.usage', { prompt: { bn: '"The thief is still at large." — at large মানে?' }, options: ['Not yet caught', 'Very fat', 'In jail'], answer: 0, whyWrong: [null, 'আক্ষরিক ভুল অর্থ।', 'উল্টো।'] }, 'পলাতক।'),
        q('mcq', 1, 'police.usage', { prompt: { bn: '"guilty"-র বিপরীত শব্দ?' }, options: ['innocent', 'criminal', 'angry'], answer: 0, whyWrong: [null, 'প্রায় সমার্থক।', 'অপ্রাসঙ্গিক।'] }, 'innocent — এই নিয়ম।'),
        q('mcq', 2, 'police.usage', { prompt: { en: 'The ___ accused in the case has been arrested.', bn: 'শব্দ।' }, options: ['principal', 'principle', 'principally'], answer: 0, whyWrong: [null, 'নীতি।', 'ক্রিয়াবিশেষণ।'] }, 'principal — এই নিয়ম।'),
        q('mcq', 2, 'police.usage', { prompt: { en: 'The officer, as well as his men, ___ present at the spot.', bn: 'ক্রিয়া।' }, options: ['was', 'were', 'are'], answer: 0, whyWrong: [null, 'প্রথম কর্তা একবচন।', 'কাল আর সংখ্যা দুটোই ভুল।'] }, 'as well as — এই নিয়ম।'),
        q('mcq', 3, 'police.usage', { prompt: { bn: '"bring to book" — কোন বাক্যে ঠিক ব্যবহার?' }, options: ['The culprits will be brought to book.', 'He brought a book to the station.', 'Please book the culprits a ticket.'], answer: 0, whyWrong: [null, 'আক্ষরিক বই।', 'অর্থহীন।'] }, 'শাস্তি দেওয়া।'),
        q('mcq', 3, 'police.usage', { prompt: { bn: '"Correct the sentence" প্রশ্নে লিখিত উত্তর কেমন হবে?' }, options: ['The whole corrected sentence', 'Only the changed word', 'Only a tick mark'], answer: 0, whyWrong: [null, 'অসম্পূর্ণ।', 'লিখিত পেপারে চলে না।'] }, 'পুরো বাক্য।'),
        q('fill', 1, 'police.usage', { prompt: { en: 'The suspect was taken into ___.', bn: '"হেফাজত"' }, accept: ['custody'] }, 'custody — এই নিয়ম।'),
        q('fill', 2, 'police.usage', { prompt: { en: 'All ___ one were released on bail.', bn: '"বাদে"' }, accept: ['except', 'but'] }, 'except — এই নিয়ম।'),
        q('error', 2, 'police.usage', { prompt: TAP, segments: ['The thief', 'along with his friends', 'were caught.'], wrong: 2, fix: 'was caught.' }, 'প্রথম কর্তা।'),
        q('error', 3, 'police.usage', { prompt: TAP, segments: ['Please do not', 'loose', 'the seizure list.'], wrong: 1, fix: 'lose' }, 'lose — এই নিয়ম।'),
        q('correct', 2, 'police.usage', { prompt: { en: 'The constable were on duty at the gate.', bn: 'ঠিক করো।' }, accept: ['The constable was on duty at the gate.', 'The constables were on duty at the gate.'] }, 'একবচন কর্তা।'),
        q('correct', 3, 'police.usage', { prompt: { en: 'The accused has been released on bail yesterday.', bn: 'ঠিক করো।' }, accept: ['The accused was released on bail yesterday.', 'The accused has been released on bail.'] }, 'yesterday → simple past — এই নিয়ম।'),
        q('translate', 2, 'police.usage', { prompt: { bn: 'সন্দেহভাজনকে হেফাজতে নেওয়া হলো।' }, accept: ['The suspect was taken into custody.', 'The suspect was taken into police custody.', 'Police took the suspect into custody.', 'The police took the suspect into custody.', 'The suspect has been taken into custody.'] }, 'custody — এই নিয়ম।'),
      ],
    }),
    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Mock paper 1 (Police SI English)', bn: 'মক পেপার ১ — Police SI ইংরেজি' },
      minutes: 60,
      concepts: ['police.report', 'police.translate', 'police.precis', 'police.usage'],
      learn: 'এটা একটা পূর্ণ **অনুশীলন পেপার** — সর্বশেষ দুটো পেপারের ছকে সাজানো। **নিয়ম:** খাতা-কলম নাও, ঘড়িতে **১ ঘণ্টা** ধরো, নিচের "পেপার" অংশের পাঁচটা প্রশ্নের উত্তর লেখো (প্রথম প্রশ্নে প্রতিবেদন **অথবা** précis; পরে অন্যটাও আলাদা করে লেখো), তারপর "মডেল উত্তর" মিলিয়ে L6-14-এর চার মাপকাঠিতে (বিষয়বস্তু, কাঠামো, ভাষা, সীমা-সময়) নিজে নম্বর দাও। শেষে নিচের ছোট প্রশ্নগুলোর উত্তর দাও — এগুলো অ্যাপ নিজে মিলিয়ে দেয়। **নম্বর ভাগ (১০ + ২০ + ৫ + ১০ + ৫ = ৫০)** সর্বশেষ পেপারের মতো; সরকারি বিজ্ঞপ্তিতে ভাগ বলা নেই, তাই বদলাতে পারে। প্রশ্নগুলো আগের বছরের প্রশ্ন নয়, নতুন লেখা।',
      why: 'আলাদা আলাদা কাজ শেখা এক জিনিস, আর এক ঘণ্টায় পাঁচটা প্রশ্ন পরপর শেষ করা আরেক জিনিস। পূর্ণ পেপার লিখলে বোঝা যায় কোন কাজে সময় বেশি যাচ্ছে, কোথায় তাড়াহুড়োয় ভুল হচ্ছে। পরীক্ষার আগে অন্তত কয়েকবার পুরো পেপার ঘড়ি ধরে লিখলে পরীক্ষার দিনে সময়ের চাপ অনেক কম লাগে।',
      concept: `**পেপার (সময় ১ ঘণ্টা · পূর্ণমান ৫০)**

**1. Draft a newspaper report in about 200 words from the points given, OR make a précis of the passage. (10)**

**(a) Report**
fire in a cloth shop, Burdwan market — about 9 p.m., 20 January — short circuit suspected — shop full of cloth, flames spread fast — neighbours tried to put it out with water — fire brigade called, three engines — two hours to control — no one hurt — goods worth several lakh rupees burnt — police controlled the crowd, kept the road clear — inquiry started — fire officer's advice: check wiring regularly, keep fire extinguishers

**(b) Précis (add a suitable title)**
> Every year, thousands of lives are lost on our roads, and a large share of the victims are two-wheeler riders. Many of them were not wearing helmets when the accident took place. A helmet costs little, yet it can prevent serious head injuries, which are the main cause of death in such accidents. Some riders say that helmets are uncomfortable in hot weather; others wear them only when they see a traffic policeman. Such attitudes turn a small inconvenience into a risk of death. Wearing a helmet is not just a legal duty; it is a simple act of care for oneself and one's family.

**2. Translate into English. (20)**
আজ সকালে স্টেশনের কাছে একটা ব্যাগ পড়ে থাকতে দেখা যায়। প্রথমে অনেকেই ভয় পেয়ে দূরে সরে যান। যাত্রীরা রেল পুলিশকে খবর দেন। কয়েক মিনিটের মধ্যেই পুলিশ সেখানে পৌঁছোয় এবং জায়গাটা ঘিরে ফেলে। পুলিশ ব্যাগটা পরীক্ষা করে তার মধ্যে কিছু জামাকাপড়, দু হাজার টাকা আর একটা পরিচয়পত্র পায়। পরিচয়পত্র থেকে জানা যায় যে ব্যাগটা একজন স্কুলশিক্ষকের। পরে মালিকের খোঁজ পাওয়া যায় এবং ব্যাগটা তাঁকে ফেরত দেওয়া হয়। তিনি বলেন যে তাড়াহুড়োয় রিকশায় ওঠার সময় তিনি ব্যাগটা ফেলে গিয়েছিলেন। তিনি সৎ যাত্রীদের আর পুলিশকে ধন্যবাদ জানান।

**3. Fill in the blanks with suitable prepositions. (1 × 5)**
(a) The man was charged ___ theft.
(b) The officer was proud ___ his team.
(c) The accused was absent ___ the court.
(d) He has been on duty ___ 8 a.m.
(e) The constable jumped ___ the river to save the child.

**4. Make sentences of your own with these phrases. (2 × 5)**
come to light · on the spot · in the nick of time · turn a blind eye to · at large

**5. Correct the following sentences. (1 × 5)**
(a) Each of the constables have been given a new uniform.
(b) He has seen the accident yesterday.
(c) The police is searching the area.
(d) No sooner did the thief see the police when he ran away.
(e) The officer gave me some informations.`,
      explain: `**মডেল উত্তর**

**1 (a). Report**
**Fire Guts Cloth Shop in Burdwan Market**
Burdwan, 21 January: A fire broke out in a cloth shop in Burdwan market at about 9 p.m. on 20 January. A short circuit is suspected to have caused the fire. As the shop was full of cloth, the flames spread fast.

People from the neighbouring shops tried to put out the fire with water, but they could not control it. The fire brigade was then called, and three fire engines were rushed to the spot. It took the firemen about two hours to bring the fire under control. Fortunately, no one was hurt. However, goods worth several lakh rupees were burnt to ashes.

A large crowd gathered in the market during the fire. The police controlled the crowd and kept the road clear so that the fire engines could move easily.

An inquiry has been started to find out the exact cause of the fire. A fire officer advised all shopkeepers to check the electric wiring of their shops regularly. He also asked them to keep fire extinguishers in their shops so that a small fire can be put out before it spreads.

**লম্বা করার নিয়ম:** প্রতিটা বিন্দু নিয়ে ১–২টা বাক্য, আর বাক্যগুলো so that, as, however দিয়ে জোড়ো। নতুন নাম, সংখ্যা, ক্ষয়ক্ষতি বা কারও মুখের কথা বানিও না। বিন্দুতে তারিখ না থাকলে প্রতিবেদনের তারিখ নিজে বসাও।

**1 (b). Précis (৩৯ শব্দ — মূল ১০৫)**
**Wear a Helmet, Save a Life**
Many two-wheeler riders die because they do not wear helmets, though these are cheap and prevent fatal head injuries. Avoiding them for comfort, or wearing them only before the police, is dangerous. A helmet means self-care, not mere duty.

**2. Translation**
This morning, a bag was found lying near the station. At first, many people were frightened and moved away. Passengers informed the railway police. Within a few minutes, the police reached the place and cordoned off the area. The police examined the bag and found some clothes, two thousand rupees and an identity card in it. From the identity card, it was learnt that the bag belonged to a schoolteacher. Later, the owner was traced, and the bag was returned to him. He said that he had left the bag behind while getting into a rickshaw in a hurry. He thanked the honest passengers and the police.

**3. Prepositions**
(a) with · (b) of · (c) from · (d) since · (e) into

**4. Sentences**
- The fraud **came to light** during an audit.
- The thief was caught **on the spot**.
- The police arrived **in the nick of time** and saved the child.
- An honest officer never **turns a blind eye to** corruption.
- Two of the robbers are still **at large**.

**5. Corrections**
(a) Each of the constables **has** been given a new uniform. (each of → একবচন)
(b) He **saw** the accident yesterday. (yesterday → simple past)
(c) The police **are** searching the area. (police → বহুবচন)
(d) No sooner did the thief see the police **than** he ran away. (no sooner … than)
(e) The officer gave me some **information**. (information-এর বহুবচন হয় না)

**মিলিয়ে দেখো:** প্রতিবেদনে সব বিন্দু আছে কি? অনুবাদে "was found lying", "was traced"-এর মতো কর্মবাচ্য এসেছে কি? précis গদ্যাংশের প্রায় এক-তৃতীয়াংশ কি? সংশোধনে পুরো বাক্যটা লিখেছ কি?

**মনে রাখার উপায়:** "পেপার লেখো ঘড়ি ধরে, মেলাও মডেল ধরে, নম্বর দাও চার মাপকাঠিতে।"

**পরীক্ষার ফাঁদ:** ১০ নম্বরের প্রথম প্রশ্নেই ৩০ মিনিট খরচ করে ফেলা — তখন ২০ নম্বরের অনুবাদ তাড়াহুড়োয় হয়; প্রতিটা প্রশ্নের আগে মার্জিনে শেষ করার সময় লিখে রাখো।`,
      rules: [
        { formula: 'One sitting, one hour, all five questions; then compare with the model answer and score yourself', note: 'মক লেখার নিয়ম।' },
        { formula: 'Latest papers: report OR précis 10 + translation 20 + prepositions 5 + sentences 10 + corrections 5 = 50 (may change)', note: 'নম্বর ভাগ।' },
      ],
      examples: [
        ex('শর্ট সার্কিট থেকে আগুন লেগেছে বলে সন্দেহ।', 'A short circuit is suspected to have caused the fire.', 'প্রতিবেদন।'),
        ex('দমকলের তিনটে ইঞ্জিন ঘটনাস্থলে পাঠানো হলো।', 'Three fire engines were rushed to the spot.', 'কর্মবাচ্য।'),
        ex('আগুন নিয়ন্ত্রণে আনতে প্রায় দু ঘণ্টা লাগল।', 'It took about two hours to bring the fire under control.', 'it took — মনে রাখো।'),
        ex('স্টেশনের কাছে একটা ব্যাগ পড়ে থাকতে দেখা গেল।', 'A bag was found lying near the station.', 'অনুবাদ।'),
        ex('পরে মালিকের খোঁজ পাওয়া গেল।', 'Later, the owner was traced.', 'trace — মনে রাখো।'),
        ex('প্রতারণাটা হিসাব পরীক্ষার সময় ধরা পড়ল।', 'The fraud came to light during an audit.', 'come to light — মনে রাখো।'),
      ],
      translate: [
        { bn: 'স্টেশনের কাছে একটা ব্যাগ পড়ে থাকতে দেখা গেল।', en: 'A bag was found lying near the station.', literal: 'A bag was seen to fall near the station.', note: 'found lying — মনে রাখো।' },
        { bn: 'পরে মালিকের খোঁজ পাওয়া গেল।', en: 'Later, the owner was traced.' },
        { bn: 'আগুন নিয়ন্ত্রণে আনতে প্রায় দু ঘণ্টা লাগল।', en: 'It took about two hours to bring the fire under control.' },
        { bn: 'প্রতারণাটা হিসাব পরীক্ষার সময় ধরা পড়ল।', en: 'The fraud came to light during an audit.' },
      ],
      rightWrong: [
        { wrong: 'Each of the constables have been given a new uniform.', right: 'Each of the constables has been given a new uniform.', why: 'each of — একবচন।' },
        { wrong: 'A bag was seen to fall near the station.', right: 'A bag was found lying near the station.', why: '"পড়ে থাকা" — lying।' },
        { wrong: 'Smoking effects health.', right: 'Smoking affects health.', why: 'affect — ক্রিয়া।' },
      ],
      mistakes: [
        { title: 'মডেল না মিলিয়ে নম্বর দেওয়া', body: 'মডেল উত্তরের পাশে নিজের উত্তর রেখে লাইন ধরে মেলাও — বাদ পড়া বিন্দু আর কালের ভুল তবেই চোখে পড়ে।' },
        { title: 'মডেল মুখস্থ করা', body: 'পরীক্ষায় একই বিন্দু আসবে না; মডেল থেকে **কাঠামো আর বাক্যাংশ** শেখো, পুরো লেখা নয়।' },
      ],
      realLife: 'থানার দৈনন্দিন কাজের মতোই — এক ঘণ্টায় একটা ঘটনার রিপোর্ট, একটা অভিযোগের অনুবাদ, একটা নির্দেশিকার সারাংশ। মক পেপার সেই চাপের মহড়া।',
      revision: [
        'ঘড়ি ধরে ১ ঘণ্টা, পাঁচটা প্রশ্নই।',
        'মডেল উত্তর লাইন ধরে মেলাও।',
        'চার মাপকাঠিতে নিজে নম্বর দাও।',
        'ভুলগুলো ভুলের খাতায় তোলো।',
      ],
      items: [
        q('mcq', 1, 'police.report', { prompt: { bn: 'প্রতিবেদনের সবচেয়ে ভালো শিরোনাম কোনটা?' }, options: ['Fire Guts Cloth Shop in Burdwan Market', 'A Night in Burdwan', 'Dear Sir'], answer: 0, whyWrong: [null, 'অস্পষ্ট।', 'চিঠির সম্ভাষণ।'] }, 'খবর ধরে শিরোনাম।'),
        q('mcq', 2, 'police.report', { prompt: { en: 'A short circuit is suspected ___ the fire.', bn: 'শূন্যস্থান।' }, options: ['to have caused', 'causing', 'cause'], answer: 0, whyWrong: [null, 'অস্বাভাবিক।', 'ব্যাকরণে ভুল।'] }, 'suspected to have + V3 — এই নিয়ম।'),
        q('mcq', 2, 'police.translate', { prompt: { bn: '"পরে মালিকের খোঁজ পাওয়া যায়" — সবচেয়ে ভালো অনুবাদ?' }, options: ['Later, the owner was traced.', 'Later, owner\'s search was got.', 'Later, the owner searched.'], answer: 0, whyWrong: [null, 'শব্দে শব্দে।', 'অর্থ উল্টো।'] }, 'was traced — এই নিয়ম।'),
        q('mcq', 3, 'police.precis', { prompt: { bn: 'হেলমেটের গদ্যাংশের précis-এ কোনটা বাদ যাবে?' }, options: ['"others wear them only when they see a traffic policeman" in full', 'Helmets prevent fatal head injuries', 'Wearing a helmet is a duty and self-care'], answer: 0, whyWrong: [null, 'মূল ভাব।', 'মূল বার্তা।'] }, 'খুঁটিনাটি ছোট করো।'),
        q('mcq', 3, 'police.usage', { prompt: { en: 'The new rule had a good ___ on road safety.', bn: 'শব্দ।' }, options: ['effect', 'affect', 'effort'], answer: 0, whyWrong: [null, 'ক্রিয়া।', 'অর্থ আলাদা।'] }, 'effect — বিশেষ্য।'),
        q('fill', 1, 'police.usage', { prompt: { en: 'Antonym of "legal": ___', bn: 'বিপরীত শব্দ।' }, accept: ['illegal', 'unlawful'] }, 'illegal — এই নিয়ম।'),
        q('fill', 1, 'police.usage', { prompt: { en: 'Synonym of "evidence": ___', bn: 'প্রতিশব্দ।' }, accept: ['proof'] }, 'proof — এই নিয়ম।'),
        q('fill', 2, 'police.report', { prompt: { en: 'It took the firemen two hours to bring the fire ___ control.', bn: 'প্রিপোজিশন।' }, accept: ['under'] }, 'under control — এই নিয়ম।'),
        q('error', 2, 'police.usage', { prompt: TAP, segments: ['Each of the constables', 'have been given', 'a new uniform.'], wrong: 1, fix: 'has been given' }, 'each of — এই নিয়ম।'),
        q('error', 3, 'police.translate', { prompt: TAP, segments: ['The police examined the bag', 'and find some clothes', 'and an identity card in it.'], wrong: 1, fix: 'and found some clothes' }, 'অতীত কাল মেলাও।'),
        q('translate', 2, 'police.translate', { prompt: { bn: 'যাত্রীরা রেল পুলিশকে খবর দেন।' }, accept: ['Passengers informed the railway police.', 'The passengers informed the railway police.', 'Passengers informed the Government Railway Police.', 'The passengers informed the GRP.'] }, 'inform — এই নিয়ম।'),
        q('translate', 3, 'police.translate', { prompt: { bn: 'আজ সকালে স্টেশনের কাছে একটা ব্যাগ পড়ে থাকতে দেখা যায়।' }, accept: ['This morning, a bag was found lying near the station.', 'This morning, a bag was seen lying near the station.', 'A bag was found lying near the station this morning.'] }, 'found lying — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: 'Mock paper 2 (Police SI English)', bn: 'মক পেপার ২ — Police SI ইংরেজি' },
      minutes: 60,
      concepts: ['police.report', 'police.translate', 'police.precis', 'police.usage'],
      learn: 'দ্বিতীয় **অনুশীলন পেপার** — নিয়ম আগের মতোই: **১ ঘণ্টা ঘড়ি ধরে** পাঁচটা প্রশ্ন লেখো, তারপর মডেল উত্তর মিলিয়ে নিজে নম্বর দাও, শেষে অ্যাপের ছোট প্রশ্নগুলো করো। এবার একটা কৌশল যোগ করো: **শুরুতে দু মিনিটে পুরো পেপার পড়ে মার্জিনে প্রতিটা প্রশ্নের শেষ-সময় লিখে রাখো** — যেমন প্রশ্ন ১ শেষ ০:১৭, প্রশ্ন ২ শেষ ০:৩৭, প্রশ্ন ৩ শেষ ০:৪১, প্রশ্ন ৪ শেষ ০:৫১, প্রশ্ন ৫ শেষ ০:৫৬, বাকি চার মিনিট মেলানো। নম্বর ভাগ (১০ + ২০ + ৫ + ১০ + ৫) সর্বশেষ পেপারের মতো; প্রশ্নগুলো নতুন লেখা, আগের বছরের প্রশ্ন নয়।',
      why: 'প্রথম মক থেকে যে ভুলগুলো ভুলের খাতায় উঠেছে, দ্বিতীয় মকে সেগুলো আর না হলে তবেই বোঝা যায় উন্নতি হচ্ছে। দুটো মকের নম্বর পাশাপাশি রাখলে নিজের দুর্বল কাজটা (প্রতিবেদন, অনুবাদ, précis না শব্দ) স্পষ্ট হয়, আর বাকি প্রস্তুতি সেই দিকে দেওয়া যায়।',
      concept: `**পেপার (সময় ১ ঘণ্টা · পূর্ণমান ৫০)**

**1. Draft a newspaper report in about 200 words from the points given, OR make a précis of the passage. (10)**

**(a) Report**
missing boy found — Howrah station, platform 9 — 11 March, about 11 a.m. — boy about eight years old, crying — noticed by railway police on patrol — taken to the police post, given food — said he was from Bagnan, lost his parents in the crowd — message sent to Bagnan police station — parents arrived in the evening — boy handed over after checking identity — parents thanked the police — police advice: hold children's hands in crowded places, inform the nearest police post at once

**(b) Précis (add a suitable title)**
> Policing is most effective when people trust the police. In areas where residents share information freely, crimes are solved faster and many are prevented altogether. This trust, however, cannot be ordered; it has to be earned. An officer who listens patiently, records a complaint without delay and treats every citizen with respect builds it day by day. A single act of rudeness, on the other hand, can undo months of goodwill. For this reason, good manners are not a small matter in police work; they are as important as physical fitness and knowledge of the law.

**2. Translate into English. (20)**
পাড়ায় রাতে চুরির ঘটনা বেড়ে যাওয়ায় বাসিন্দারা উদ্বিগ্ন। গত মাসে তিনটে বাড়িতে চুরি হয়েছে। চোরেরা সাধারণত সেই সব বাড়ি বেছে নেয়, যেখানে রাতে কেউ থাকে না। থানার ওসি জানিয়েছেন যে রাতের টহল বাড়ানো হবে। তিনি সবাইকে অনুরোধ করেছেন, সন্দেহজনক কাউকে দেখলে সঙ্গে সঙ্গে পুলিশকে জানাতে। পাড়ার যুবকেরা একটা পাহারা দল গঠন করেছেন। তাঁরা পালা করে রাত বারোটা থেকে ভোর চারটে পর্যন্ত পাহারা দেন। পুলিশ আর সাধারণ মানুষ একসঙ্গে কাজ করলে অপরাধ অনেক কমে যায়।

**3. Fill in the blanks with suitable prepositions. (1 × 5)**
(a) The suspect was accused ___ robbery.
(b) The meeting will be held ___ Monday.
(c) The leader agreed ___ my proposal.
(d) She is good ___ drafting reports.
(e) The police prevented the crowd ___ entering the building.

**4. Make sentences to show the difference in meaning of each pair. (2 × 5)**
affect, effect · advice, advise · lose, loose · principal, principle · access, excess

**5. Correct the following sentences. (1 × 5)**
(a) Neither the driver nor the conductor were found at the spot.
(b) We are awaiting for your reply.
(c) He requested everyone that inform the police.
(d) One of the constable is injured.
(e) The patrol car is running since morning.`,
      explain: `**মডেল উত্তর**

**1 (a). Report**
**Missing Boy Reunited with Parents at Howrah**
Howrah, 12 March: A missing boy of about eight was found at Howrah station yesterday and was handed over to his parents in the evening.

Railway police personnel on patrol noticed the boy at about 11 a.m. He was standing alone on platform 9 and crying. The policemen took him to the police post and gave him some food. When they asked him about his home, he said that he was from Bagnan. He also said that he had lost his parents in the crowd.

The railway police sent a message to the Bagnan police station, and the boy's parents were informed. They reached Howrah in the evening. The police checked their identity carefully and then handed the boy over to them. The parents thanked the police for their help.

The police have advised parents to hold their children's hands in crowded places such as stations and markets. If a child is lost, the nearest police post should be informed at once, so that the search can begin without delay.

**1 (b). Précis (৩৭ শব্দ — মূল ৯৬)**
**Trust: The Strength of Policing**
Policing works best when people trust the police and share information. Officers earn this trust through patience, prompt action and respect, while rudeness quickly destroys it. Good manners therefore matter as much as fitness and legal knowledge.

**2. Translation**
As thefts at night have increased in the locality, the residents are worried. Last month, there were thefts in three houses. Thieves usually choose houses where no one stays at night. The OC of the police station has said that night patrols will be increased. He has requested everyone to inform the police at once if they see anyone suspicious. The young men of the locality have formed a guard team. They keep watch by turns from midnight to four in the morning. When the police and the public work together, crime decreases a great deal.

**3. Prepositions**
(a) of · (b) on · (c) to · (d) at · (e) from

**4. Sentences**
- Smoking **affects** health. / The new rule had a good **effect**.
- He gave me good **advice**. / I **advise** you to work hard. (advice বিশেষ্য, advise ক্রিয়া)
- Do not **lose** your ticket. / This shirt is too **loose** for me.
- The **principal** of our college is strict. / Honesty is a good **principle**.
- Only officers have **access** to this room. / **Excess** speed causes accidents.

**5. Corrections**
(a) Neither the driver nor the conductor **was** found at the spot. (কাছের কর্তা একবচন)
(b) We are **awaiting** your reply. (await-এর পরে for নয়)
(c) He requested everyone **to inform** the police. (request + কর্ম + to)
(d) One of the **constables** is injured. (one of + বহুবচন)
(e) The patrol car **has been running** since morning. (since → has been + -ing)

**মিলিয়ে দেখো:** প্রতিবেদনের প্রথম বাক্যে কী-কোথায়-কবে আছে? অনুবাদে "As … have increased", "will be increased" এসেছে? précis-এ "trust is earned" ভাবটা আছে?

**মনে রাখার উপায়:** "শুরুতে শেষ-সময় লেখো, প্রতিটা প্রশ্নে সেই সময় মানো।"

**পরীক্ষার ফাঁদ:** "Neither … nor"-এ দুটো কর্তা দেখে were লেখা — ক্রিয়া মেলে **কাছের কর্তার** (the conductor) সঙ্গে, তাই was।`,
      rules: [
        { formula: 'Before writing: note an end time for each question in the margin; keep four minutes to check', note: 'সময়ের ছক।' },
        { formula: 'neither … nor / either … or → verb agrees with the nearer subject · await (no for) · wait for', note: 'এই পেপারের ব্যাকরণ।' },
      ],
      examples: [
        ex('টহলরত রেল পুলিশ ছেলেটিকে একা কাঁদতে দেখে।', 'Railway police on patrol noticed the boy crying alone.', 'notice + -ing — মনে রাখো।'),
        ex('পরিচয় যাচাই করে ছেলেটিকে তাদের হাতে তুলে দেওয়া হলো।', 'After checking their identity, the police handed the boy over to them.', 'hand over — মনে রাখো।'),
        ex('রাতের টহল বাড়ানো হবে।', 'Night patrols will be increased.', 'ভবিষ্যৎ কর্মবাচ্য।'),
        ex('পকেটমারটা হাতেনাতে ধরা পড়ল।', 'The pickpocket was caught red-handed.', 'red-handed — মনে রাখো।'),
        ex('আমরা আপনার উত্তরের অপেক্ষায় আছি।', 'We await your reply.', 'await — মনে রাখো।'),
        ex('চালক বা কন্ডাক্টর কাউকেই পাওয়া যায়নি।', 'Neither the driver nor the conductor was found.', 'neither … nor — মনে রাখো।'),
      ],
      translate: [
        { bn: 'রাতের টহল বাড়ানো হবে।', en: 'Night patrols will be increased.', literal: 'Night patrolling will be raised up.', note: 'will be + V3 — মনে রাখো।' },
        { bn: 'পকেটমারটা হাতেনাতে ধরা পড়ল।', en: 'The pickpocket was caught red-handed.', literal: 'The pickpocket was caught by hand.', note: 'red-handed — মনে রাখো।' },
        { bn: 'আমরা আপনার উত্তরের অপেক্ষায় আছি।', en: 'We await your reply.' },
        { bn: 'চালক বা কন্ডাক্টর কাউকেই পাওয়া যায়নি।', en: 'Neither the driver nor the conductor was found.' },
      ],
      rightWrong: [
        { wrong: 'Neither the driver nor the conductor were found at the spot.', right: 'Neither the driver nor the conductor was found at the spot.', why: 'কাছের কর্তা।' },
        { wrong: 'We are awaiting for your reply.', right: 'We are awaiting your reply.', why: 'await — for নয়।' },
        { wrong: 'He requested everyone that inform the police.', right: 'He requested everyone to inform the police.', why: 'request + কর্ম + to।' },
      ],
      mistakes: [
        { title: 'সময়ের ছক না মানা', body: 'মার্জিনে লেখা শেষ-সময় পেরোলে বাক্য শেষ করে পরের প্রশ্নে যাও।' },
        { title: 'দুটো মকের নম্বর না মেলানো', body: 'মক ১ আর মক ২-এর চার মাপকাঠির নম্বর পাশাপাশি লেখো — কোন কাজ দুর্বল, তা সেখানেই দেখা যায়।' },
      ],
      realLife: 'হারানো শিশুকে পরিবারের হাতে তুলে দেওয়া, পাড়ায় টহল বাড়ানো — এগুলো পুলিশের রোজকার কাজ, আর তার লিখিত নথি ইংরেজিতেও রাখতে হয়।',
      revision: [
        'শুরুতে প্রতিটা প্রশ্নের শেষ-সময় লেখো।',
        'neither … nor — কাছের কর্তা।',
        'await (for নয়), wait for।',
        'দুটো মকের নম্বর পাশাপাশি — দুর্বল কাজ চিহ্নিত করো।',
      ],
      items: [
        q('mcq', 1, 'police.usage', { prompt: { en: 'Neither the driver nor the conductor ___ found at the spot.', bn: 'ক্রিয়া।' }, options: ['was', 'were', 'are'], answer: 0, whyWrong: [null, 'কাছের কর্তা একবচন।', 'কাল আর সংখ্যা ভুল।'] }, 'কাছের কর্তা।'),
        q('mcq', 1, 'police.usage', { prompt: { bn: '"rural"-এর বিপরীত শব্দ?' }, options: ['urban', 'village', 'royal'], answer: 0, whyWrong: [null, 'প্রায় সমার্থক।', 'অপ্রাসঙ্গিক।'] }, 'urban — এই নিয়ম।'),
        q('mcq', 2, 'police.report', { prompt: { en: 'Railway police on patrol noticed the boy ___ alone.', bn: 'রূপ।' }, options: ['crying', 'cried', 'to crying'], answer: 0, whyWrong: [null, 'notice + কর্ম + -ing।', 'ভুল।'] }, 'notice + -ing — এই নিয়ম।'),
        q('mcq', 2, 'police.translate', { prompt: { bn: '"পাড়ায় রাতে চুরির ঘটনা বেড়ে যাওয়ায়" — কোন শুরু স্বাভাবিক?' }, options: ['As thefts at night have increased in the locality,', 'For night theft increasing of the para,', 'Because the theft is increasing night,'], answer: 0, whyWrong: [null, 'শব্দে শব্দে।', 'ব্যাকরণে দুর্বল।'] }, 'As + কারণ।'),
        q('mcq', 3, 'police.precis', { prompt: { bn: 'গদ্যাংশের মূল ভাব কোনটা?' }, options: ['Public trust, earned through good conduct, makes policing effective.', 'Police officers must be physically fit.', 'Crimes are solved faster in cities.'], answer: 0, whyWrong: [null, 'একটা খুঁটিনাটি।', 'গদ্যাংশে নেই।'] }, 'মূল ভাব।'),
        q('mcq', 3, 'police.usage', { prompt: { bn: 'কোন বাক্যটা ঠিক?' }, options: ['We await your reply.', 'We await for your reply.', 'We are waiting your reply.'], answer: 0, whyWrong: [null, 'await-এর পরে for নয়।', 'wait-এর পরে for লাগে।'] }, 'await / wait for — এই নিয়ম।'),
        q('fill', 1, 'police.usage', { prompt: { en: 'Synonym of "vacant": ___', bn: 'প্রতিশব্দ।' }, accept: ['empty', 'unoccupied'] }, 'empty — এই নিয়ম।'),
        q('fill', 2, 'police.report', { prompt: { en: 'After checking their identity, the police handed the boy ___ to them.', bn: 'বাক্যাংশ ক্রিয়া।' }, accept: ['over'] }, 'hand over — এই নিয়ম।'),
        q('error', 2, 'police.translate', { prompt: TAP, segments: ['The OC has said', 'that night patrols', 'will increase by police.'], wrong: 2, fix: 'will be increased.' }, 'কর্মবাচ্য।'),
        q('error', 3, 'police.usage', { prompt: TAP, segments: ['He requested everyone', 'that inform the police', 'at once.'], wrong: 1, fix: 'to inform the police' }, 'request + to — এই নিয়ম।'),
        q('translate', 2, 'police.usage', { prompt: { bn: 'পকেটমারটা হাতেনাতে ধরা পড়ল।' }, accept: ['The pickpocket was caught red-handed.', 'The pickpocket was caught red handed.', 'Police caught the pickpocket red-handed.', 'The pickpocket got caught red-handed.'] }, 'red-handed — এই নিয়ম।'),
        q('translate', 3, 'police.translate', { prompt: { bn: 'থানার ওসি জানিয়েছেন যে রাতের টহল বাড়ানো হবে।' }, accept: ['The OC of the police station has said that night patrols will be increased.', 'The OC of the police station has said that night patrolling will be increased.', 'The officer-in-charge of the police station has said that night patrols will be increased.', 'The OC has said that night patrols will be increased.', 'The OC of the police station said that night patrols would be increased.', 'The OC said that night patrols would be increased.'] }, 'will be increased — এই নিয়ম।'),
      ],
    }),
  ],
};
