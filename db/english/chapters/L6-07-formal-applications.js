'use strict';

/**
 * L6-07 Formal Applications. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the application (a formal letter that asks for something) to a government officer — the "To, The
 * BDO / SDO / OC" block, "Through proper channel", "Respected Sir/Madam", "I beg to state" vs plain modern
 * openings, "Yours faithfully"; three common applications (leave, complaint, certificate request) with model
 * bodies; and a format checklist that examiners mark against.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-07-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L6-07',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'আবেদনপত্র: সরকারি কর্মকর্তাকে লেখার কাঠামো (To, The BDO …, Subject, Respected Sir, Yours faithfully); ছুটি, অভিযোগ আর শংসাপত্রের আবেদনের নমুনা; আর পরীক্ষক যে তালিকা ধরে নম্বর দেন সেই ফরম্যাট-চেকলিস্ট।',
    en: 'Applications to government officers: format, leave, complaint and certificate requests, and a format checklist.',
  },
  prerequisites: ['L6-06'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Writing to a government officer', bn: 'সরকারি কর্মকর্তাকে আবেদন' },
      minutes: 12,
      concepts: ['appl.officer'],
      learn: '**আবেদনপত্র (application)** হলো কিছু **চাওয়ার** জন্য লেখা formal চিঠি — ছুটি, শংসাপত্র, ব্যবস্থা, অনুমতি। সরকারি কর্মকর্তাকে লিখতে প্রাপকের অংশ এভাবে: **To, / The Block Development Officer, / Chinsurah-Mogra Development Block, / Hooghly।** পদের নাম পুরো লেখো (BDO-র পূর্ণ রূপ জানা থাকলে)। সম্বোধন **Sir, / Madam, / Respected Sir,** — সমাপ্তি **Yours faithfully,**। অফিসের কর্মী নিজের উপরওয়ালাকে লিখলে প্রাপকের নিচে **Through proper channel** লেখা হয়। শুরু: পুরোনো ধাঁচ **"I beg to state that …"** এখনো চলে, তবে আধুনিক সরল রূপ **"I am writing to request …" / "I would like to inform you that …"** ভালো।',
      why: 'কিছু পরীক্ষায় (যেমন WBCS Main) চিঠি লিখতে হয়; Clerkship Part-II, Miscellaneous Main আর Police SI-এর ইংরেজি তালিকায় আবেদনপত্র নেই, তাই ওই পরীক্ষা সামনে থাকলে আগে প্রতিবেদন, précis আর অনুবাদ করো। চাকরিতে ঢুকলে আবেদনপত্র নিত্যদিনের কাজ। পশ্চিমবঙ্গের প্রশাসনিক পদগুলো (BDO, SDO, DM, OC, Pradhan) আর তাদের ঠিক ঠিকানা তাই জানা দরকার। বাস্তবেও রেশন কার্ড, জাতিগত বা আয়ের শংসাপত্র, রাস্তা সারানো — সবকিছুর জন্য এই চিঠি লাগে।',
      concept: `**প্রাপকের ব্লক — চেনা পদ**

| পদ (পূর্ণ রূপ) | কাকে কী নিয়ে লেখা হয় | ঠিকানার ধরন |
|---|---|---|
| The Block Development Officer (BDO) | রাস্তা, পানীয় জল, প্রকল্প, শংসাপত্র | …, Development Block, District |
| The Sub-Divisional Officer (SDO) | মহকুমা-স্তরের শংসাপত্র, আইনশৃঙ্খলা | … Sub-Division, District |
| The District Magistrate (DM) | জেলা-স্তরের অভিযোগ | …, District |
| The Officer-in-Charge (OC) | থানায় অভিযোগ, হারানো জিনিস | … Police Station, District |
| The Pradhan | গ্রাম পঞ্চায়েতের কাজ | … Gram Panchayat, Block |
| The Chairman / Executive Officer | পৌরসভার কাজ | … Municipality |
| The Headmaster / Principal | স্কুল / কলেজ | School, Place |

**কাঠামো**
| অংশ | নমুনা |
|---|---|
| To, | To, |
| প্রাপক | The Block Development Officer, Chinsurah-Mogra Development Block, Hooghly |
| (Through proper channel) | শুধু অফিসের কর্মী নিজের উপরওয়ালাকে লিখলে |
| Subject | Subject: Request for repair of the village road |
| সম্বোধন | Sir, / Respected Sir, |
| মূল অংশ | কারণ → বিবরণ → অনুরোধ |
| সমাপ্তি | Yours faithfully, |
| নাম ও ঠিকানা | Rakesh Mondal, Vill. – Bansberia, P.O. – … |
| তারিখ | 10 June 2026 (ওপরে বা নিচে-বাঁদিকে) |`,
      explain: `**পুরোনো বনাম আধুনিক শুরু:**
| পুরোনো (এখনো চলে) | আধুনিক (ভালো) |
|---|---|
| I beg to state that … | I am writing to inform you that … |
| I beg to request you to … | I request you to … / I would be grateful if … |
| Your most obedient servant | Yours faithfully |
"Yours obediently / Your most obedient servant" — অনেক পুরোনো; আজ **Yours faithfully** নিরাপদ।

**তারিখ — দুই রীতিই চলে:**
ওপরে ডানদিকে, বা নাম-ঠিকানার নিচে বাঁদিকে "Date: 10 June 2026"। একটাই জায়গায় লেখো।

**Through proper channel — কখন:**
শুধু তখনই, যখন তুমি একটা দপ্তরের কর্মী, আর চিঠি তোমার বিভাগীয় প্রধানের মাধ্যমে উচ্চতর কর্তার কাছে যাবে। সাধারণ নাগরিকের আবেদনে লাগে না।

**Respected Sir / Sir:**
দুটোই চলে; ভারতীয় আবেদনপত্রে "Respected Sir/Madam" খুব চলতি। শুধু "Dear Sir" লিখলেও ভুল নয়।

আবেদনে নিজের দাবি সংক্ষেপে আর তথ্য-সহ দাও — কবে থেকে সমস্যা, কতজন ভুক্তভোগী, আগে কোথায় জানিয়েছ। আবেগের বদলে তথ্য কর্মকর্তাকে দ্রুত সিদ্ধান্ত নিতে সাহায্য করে।

**মনে রাখার উপায়:** "To, পদ-অফিস-জেলা, Subject, Sir, কারণ-বিবরণ-অনুরোধ, faithfully, নাম-ঠিকানা-তারিখ।"

**পরীক্ষার ফাঁদ:** "To, BDO Sir," — ভুল; লেখো **"To, / The Block Development Officer, / … Development Block, / District"**, তারপর আলাদা লাইনে **"Sir,"।**`,
      rules: [
        { formula: 'To, → The [designation], [office], [district] → Subject: → Sir, → reason / details / request → Yours faithfully, → name, address, date', note: 'আবেদনের কাঠামো।' },
        { formula: '"I beg to state" is old but accepted; "I am writing to …" is modern and safe', note: 'শুরুর বাক্য।' },
      ],
      examples: [
        ex('প্রতি, ব্লক উন্নয়ন আধিকারিক।', 'To, The Block Development Officer,', 'প্রাপক।'),
        ex('ভারপ্রাপ্ত আধিকারিক, চুঁচুড়া থানা, হুগলি।', 'The Officer-in-Charge, Chinsurah Police Station, Hooghly', 'থানা।'),
        ex('বিষয়: গ্রামের রাস্তা সারানোর অনুরোধ।', 'Subject: Request for repair of the village road', 'Subject — মনে রাখো।'),
        ex('আপনাকে জানাতে লিখছি যে আমাদের গ্রামের রাস্তা ভেঙে গেছে।', 'I am writing to inform you that the road in our village is badly damaged.', 'আধুনিক শুরু।'),
        ex('বিনীত নিবেদন এই যে …', 'I beg to state that …', 'পুরোনো শুরু।'),
        ex('যথাযথ মাধ্যমে।', 'Through proper channel', 'অফিসের কর্মী।'),
      ],
      translate: [
        { bn: 'বিষয়: গ্রামের রাস্তা সারানোর অনুরোধ।', en: 'Subject: Request for repair of the village road', literal: 'Subject: Village road repair request kindly do', note: 'Request for + নামপদ।' },
        { bn: 'আপনাকে জানাতে লিখছি যে আমাদের গ্রামের রাস্তা ভেঙে গেছে।', en: 'I am writing to inform you that the road in our village is badly damaged.' },
        { bn: 'ভারপ্রাপ্ত আধিকারিক।', en: 'The Officer-in-Charge' },
        { bn: 'আপনার বিশ্বস্ত,', en: 'Yours faithfully,' },
      ],
      rightWrong: [
        { wrong: 'To, BDO Sir,', right: 'To, The Block Development Officer, … Development Block, Hooghly', why: 'পূর্ণ পদ আর অফিস।' },
        { wrong: 'Your most obedient servant,', right: 'Yours faithfully,', why: 'আধুনিক সমাপ্তি।' },
        { wrong: 'Subject: Road', right: 'Subject: Request for repair of the village road', why: 'নির্দিষ্ট Subject।' },
      ],
      mistakes: [
        { title: 'পদ আর সম্বোধন এক লাইনে', body: '"To, BDO Sir" ✗ — প্রাপকের ব্লক আলাদা, **Sir,** আলাদা লাইনে।' },
        { title: 'সাধারণ নাগরিকের Through proper channel', body: 'শুধু **দপ্তরের কর্মী** উপরওয়ালার মাধ্যমে লিখলে।' },
      ],
      realLife: 'গ্রামে নলকূপ খারাপ হলে পঞ্চায়েত প্রধানকে: **"To, The Pradhan, Bansberia Gram Panchayat, Hooghly. Subject: Repair of the tube-well near the primary school. Sir, I am writing to inform you that …"** — এটাই বাস্তবের আবেদনপত্র।',
      revision: [
        'To, → The [পদ], [অফিস], [জেলা] → Subject → Sir, → মূল অংশ → Yours faithfully, → নাম-ঠিকানা-তারিখ।',
        'BDO, SDO, DM, OC, Pradhan — পূর্ণ পদে লেখো।',
        'I beg to state — পুরোনো, চলে; I am writing to — আধুনিক।',
        'Through proper channel — শুধু অফিসের কর্মী।',
      ],
      items: [
        q('mcq', 1, 'appl.officer', { prompt: { bn: 'থানায় অভিযোগ কাকে লিখবে?' }, options: ['The Officer-in-Charge', 'The Headmaster', 'The Pradhan'], answer: 0, whyWrong: [null, 'স্কুল।', 'পঞ্চায়েত।'] }, 'OC — এই নিয়ম।'),
        q('mcq', 1, 'appl.officer', { prompt: { bn: 'সরকারি আবেদনের সমাপ্তি কোনটা?' }, options: ['Yours lovingly,', 'Yours faithfully,', 'Your friend,'], answer: 1, whyWrong: ['informal — মনে রাখো।', null, 'informal — মনে রাখো।'] }, 'faithfully — এই নিয়ম।'),
        q('mcq', 2, 'appl.officer', { prompt: { bn: 'প্রাপকের অংশ কোনটা ঠিক?' }, options: ['To, BDO Sir,', 'To, The Block Development Officer, Chinsurah-Mogra Development Block, Hooghly', 'Dear BDO,'], answer: 1, whyWrong: ['পদ আর সম্বোধন মেশানো।', null, 'informal সম্বোধন।'] }, 'পূর্ণ পদ।'),
        q('mcq', 2, 'appl.officer', { prompt: { bn: '"Through proper channel" কখন লেখা হয়?' }, options: ['In every application', 'When an employee writes to a higher officer through his own head of office', 'In letters to friends'], answer: 1, whyWrong: ['সব আবেদনে নয়।', null, 'না।'] }, 'অফিসের কর্মী।'),
        q('mcq', 3, 'appl.officer', { prompt: { bn: 'আধুনিক আবেদনের শুরুর বাক্য হিসেবে সবচেয়ে ভালো কোনটা?' }, options: ['I beg to most humbly and respectfully state that …', 'I am writing to request your help regarding …', 'Hey, I need something done.'], answer: 1, whyWrong: ['অতিরিক্ত পুরোনো।', null, 'কথ্য।'] }, 'আধুনিক শুরু।'),
        q('mcq', 3, 'appl.officer', { prompt: { bn: 'গ্রামের নলকূপ সারাতে প্রথম কাকে লিখবে?' }, options: ['The District Magistrate', 'The Pradhan of the Gram Panchayat', 'The Principal'], answer: 1, whyWrong: ['জেলা-স্তর — প্রথম ধাপ নয়।', null, 'অপ্রাসঙ্গিক।'] }, 'পঞ্চায়েত।'),
        q('fill', 1, 'appl.officer', { prompt: { en: 'I beg to ___ that the road in our village is damaged.', bn: 'পুরোনো শুরু।' }, accept: ['state'] }, 'I beg to state — এই নিয়ম।'),
        q('fill', 2, 'appl.officer', { prompt: { en: 'The Sub-___ Officer (SDO)', bn: 'পূর্ণ রূপ।' }, accept: ['Divisional'] }, 'Sub-Divisional Officer — এই নিয়ম।'),
        q('error', 2, 'appl.officer', { prompt: TAP, segments: ['To, The Officer-in-Charge, Bandel Police Station,', 'Subject: Loss of my mobile phone,', 'Your most obedient servant, Rakesh'], wrong: 2, fix: 'Yours faithfully, Rakesh Mondal' }, 'আধুনিক সমাপ্তি, পূর্ণ নাম।'),
        q('error', 3, 'appl.officer', { prompt: TAP, segments: ['To, BDO Sir,', 'Subject: Repair of the village road,', 'Sir, I am writing to inform you that …'], wrong: 0, fix: 'To, The Block Development Officer,' }, 'পূর্ণ পদ।'),
        q('correct', 2, 'appl.officer', { prompt: { en: 'Subject: Road', bn: 'নির্দিষ্ট Subject লাইন লেখো।' }, accept: ['Subject: Request for repair of the village road', 'Subject: Repair of the village road', 'Subject: Request for repair of the road in our village'] }, 'নির্দিষ্ট Subject।'),
        q('translate', 2, 'appl.officer', { prompt: { bn: 'বিষয়: গ্রামের রাস্তা সারানোর অনুরোধ।' }, accept: ['Subject: Request for repair of the village road', 'Subject: Request for repairing the village road', 'Subject: Request to repair the village road'] }, 'Request for — এই নিয়ম।'),
        q('translate', 3, 'appl.officer', { prompt: { bn: 'আপনাকে জানাতে লিখছি যে আমাদের গ্রামের রাস্তা ভেঙে গেছে।' }, accept: ['I am writing to inform you that the road in our village is badly damaged.', 'I am writing to inform you that the road in our village is damaged.', 'I am writing to inform you that our village road is damaged.', 'I am writing to inform you that our village road is broken.', 'I am writing to inform you that the road in our village has broken down.'] }, 'আধুনিক শুরু।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Leave, complaint and certificate requests', bn: 'ছুটি, অভিযোগ আর শংসাপত্রের আবেদন' },
      minutes: 16,
      concepts: ['appl.types'],
      learn: 'তিনটে সবচেয়ে চেনা আবেদন, প্রতিটার মূল বাক্য মনে রাখো। **ছুটি (leave):** কারণ + তারিখ (from … to …) + কত দিন — "I request you to grant me leave for three days, from 12 to 14 June, as I am suffering from fever." **অভিযোগ (complaint):** সমস্যা + কবে থেকে + প্রভাব + ব্যবস্থার অনুরোধ — "I wish to draw your attention to the irregular water supply in Ward 7 since 1 May." **শংসাপত্র (certificate request):** কোন শংসাপত্র + কেন দরকার + সংযুক্ত কাগজ — "I request you to issue me a residential certificate, which I need for a job application. Copies of my Aadhaar card and voter card are enclosed."',
      why: 'পরীক্ষায় আবেদনের বিষয় প্রায় সবসময় এই তিনটের একটা — ছুটি (স্কুল / অফিস), অভিযোগ (রাস্তা, জল, আলো, শব্দদূষণ), বা শংসাপত্র (চরিত্র, আবাস, আয়, জাতি)। প্রতিটার একটা নির্দিষ্ট "তথ্যের তালিকা" আছে — তারিখ, কারণ, সংযুক্তি। এগুলো বাদ পড়লে চিঠি ব্যাকরণগতভাবে ঠিক হলেও অসম্পূর্ণ।',
      concept: `**ছুটির আবেদন**
| দরকারি তথ্য | বাক্য |
|---|---|
| কারণ | as I am suffering from high fever / due to my sister's marriage |
| তারিখ | from 12 June to 14 June 2026 |
| দিন | for three days |
| প্রমাণ (অসুস্থতায়) | A medical certificate is enclosed. |
| মূল বাক্য | I request you to grant me leave for three days, from 12 to 14 June. |

**অভিযোগের আবেদন**
| দরকারি তথ্য | বাক্য |
|---|---|
| সমস্যা | the irregular water supply in Ward 7 |
| কবে থেকে | since 1 May |
| প্রভাব | Residents, especially the elderly, are suffering greatly. |
| আগের চেষ্টা | We informed the ward office on 5 May, but no action was taken. |
| অনুরোধ | I request you to take necessary action at the earliest. |
| মূল বাক্য | I wish to draw your attention to … |

**শংসাপত্রের আবেদন**
| দরকারি তথ্য | বাক্য |
|---|---|
| কোন শংসাপত্র | a residential / income / character certificate |
| কেন | which I need for a job application / for admission |
| পরিচয় | I am a permanent resident of Vill. Bansberia since birth. |
| সংযুক্তি | Copies of my Aadhaar card and voter card are enclosed. |
| মূল বাক্য | I request you to issue me a … certificate. |`,
      explain: `**grant / issue — ঠিক ক্রিয়া:**
- ছুটি **grant** করা হয়: grant me leave (give me holiday ✗)।
- শংসাপত্র **issue** করা হয়: issue me a certificate (make me a certificate ✗)।
- ব্যবস্থা **take** করা হয়: take necessary action।

**leave — অগণনীয় (uncountable):**
- ✓ leave for three days · ✓ three days' leave
- ✗ three leaves / a leave for three days (L1 noun)

**তারিখের পরিসর:**
- ✓ from 12 June to 14 June · from 12 to 14 June
- ✗ from 12 June till 14 June (চলে, তবে to ভালো) · ✗ since 12 June to 14 June

**draw attention to:**
- ✓ I wish to **draw your attention to** the problem.
- ✗ draw your attention **on / towards** (to-ই ঠিক)

**suffering from:**
- ✓ I am **suffering from** fever. ✗ suffering with / by fever।

ছুটির আবেদনে কারণ সংক্ষেপে আর সত্যি লেখো — বিস্তারিত অসুখের বর্ণনা লাগে না। অভিযোগের আবেদনে আগের চেষ্টার তারিখ দিলে কর্মকর্তা বোঝেন সমস্যাটা পুরোনো আর জরুরি।

**মনে রাখার উপায়:** "ছুটি — grant, কারণ, তারিখ; অভিযোগ — draw attention to, কবে থেকে, প্রভাব; শংসাপত্র — issue, কেন, সংযুক্তি।"

**পরীক্ষার ফাঁদ:** "Kindly give me three leaves from 12th to 14th." → **I request you to grant me leave for three days, from 12 to 14 June.**`,
      rules: [
        { formula: 'Leave: grant me leave for N days, from … to …, as … · Certificate: issue me a … certificate, which I need for …', note: 'ঠিক ক্রিয়া।' },
        { formula: 'Complaint: I wish to draw your attention to … since … + effect + request', note: 'অভিযোগের ছক।' },
      ],
      examples: [
        ex('তিন দিনের ছুটি মঞ্জুর করার অনুরোধ জানাচ্ছি।', 'I request you to grant me leave for three days.', 'grant leave — মনে রাখো।'),
        ex('আমি প্রবল জ্বরে ভুগছি।', 'I am suffering from high fever.', 'suffering from — মনে রাখো।'),
        ex('চিকিৎসকের শংসাপত্র সংযুক্ত।', 'A medical certificate is enclosed.', 'প্রমাণ।'),
        ex('৭ নম্বর ওয়ার্ডের অনিয়মিত জল সরবরাহের দিকে আপনার দৃষ্টি আকর্ষণ করছি।', 'I wish to draw your attention to the irregular water supply in Ward 7.', 'draw attention to — মনে রাখো।'),
        ex('আমাকে একটা আবাসিক শংসাপত্র দেওয়ার অনুরোধ জানাচ্ছি।', 'I request you to issue me a residential certificate.', 'issue — মনে রাখো।'),
        ex('চাকরির আবেদনের জন্য এটা দরকার।', 'I need it for a job application.', 'কেন।'),
      ],
      translate: [
        { bn: 'তিন দিনের ছুটি মঞ্জুর করার অনুরোধ জানাচ্ছি।', en: 'I request you to grant me leave for three days.', literal: 'Please give me three leaves.', note: 'leave অগণনীয়; grant।' },
        { bn: 'আমি প্রবল জ্বরে ভুগছি।', en: 'I am suffering from high fever.' },
        { bn: 'আমাকে একটা আবাসিক শংসাপত্র দেওয়ার অনুরোধ জানাচ্ছি।', en: 'I request you to issue me a residential certificate.' },
        { bn: 'চিকিৎসকের শংসাপত্র সংযুক্ত।', en: 'A medical certificate is enclosed.' },
      ],
      rightWrong: [
        { wrong: 'Kindly give me three leaves.', right: 'I request you to grant me leave for three days.', why: 'leave অগণনীয়; grant।' },
        { wrong: 'I am suffering with fever.', right: 'I am suffering from fever.', why: 'suffering from — মনে রাখো।' },
        { wrong: 'I wish to draw your attention towards the problem.', right: 'I wish to draw your attention to the problem.', why: 'draw attention to — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'ছুটির তারিখ বাদ', body: 'কত দিন, **কবে থেকে কবে** — ছুটির আবেদনের প্রাণ।' },
        { title: 'শংসাপত্রের উদ্দেশ্য বাদ', body: '**কেন** দরকার (চাকরি, ভর্তি, বৃত্তি) আর **সংযুক্ত কাগজ** লেখো।' },
      ],
      realLife: 'স্কুলে ছেলের অসুখের জন্য অভিভাবকের ছুটির দরখাস্ত: **"To, The Headmaster, … Subject: Leave of absence. Sir, my son Arka Paul of Class VII, Section B, could not attend school from 3 to 5 March as he was suffering from fever. I request you to grant him leave for these three days. Yours faithfully, …"**',
      revision: [
        'ছুটি: grant me leave for N days, from … to …, as …; medical certificate enclosed।',
        'অভিযোগ: draw your attention to … since … + প্রভাব + আগের চেষ্টা + অনুরোধ।',
        'শংসাপত্র: issue me a … certificate, which I need for …; copies enclosed।',
        'leave অগণনীয়; suffering from; draw attention to।',
      ],
      items: [
        q('mcq', 1, 'appl.types', { prompt: { en: 'I request you to ___ me leave for three days.', bn: 'ছুটির ক্রিয়া।' }, options: ['grant', 'make', 'issue'], answer: 0, whyWrong: [null, 'মেলে না।', 'শংসাপত্রের জন্য।'] }, 'grant leave — এই নিয়ম।'),
        q('mcq', 1, 'appl.types', { prompt: { en: 'I am suffering ___ high fever.', bn: 'ঠিক preposition।' }, options: ['with', 'from', 'by'], answer: 1, whyWrong: ['ভুল।', null, 'ভুল।'] }, 'suffering from — এই নিয়ম।'),
        q('mcq', 2, 'appl.types', { prompt: { en: 'I request you to ___ me a residential certificate.', bn: 'শংসাপত্রের ক্রিয়া।' }, options: ['grant', 'issue', 'suffer'], answer: 1, whyWrong: ['ছুটির জন্য।', null, 'অর্থহীন।'] }, 'issue — এই নিয়ম।'),
        q('mcq', 2, 'appl.types', { prompt: { bn: 'কোনটা ঠিক?' }, options: ['three leaves', 'leave for three days', 'a leaves of three days'], answer: 1, whyWrong: ['leave অগণনীয়।', null, 'ভুল।'] }, 'leave অগণনীয়।'),
        q('mcq', 3, 'appl.types', { prompt: { bn: 'অভিযোগের আবেদনে কোনটা সবচেয়ে কাজের তথ্য?' }, options: ['How angry you feel', 'Since when the problem exists and earlier complaints made', 'Your favourite food'], answer: 1, whyWrong: ['আবেগ নয়।', null, 'অপ্রাসঙ্গিক।'] }, 'তারিখ আর আগের চেষ্টা।'),
        q('mcq', 3, 'appl.types', { prompt: { bn: 'শংসাপত্রের আবেদনে কোন দুটো তথ্য অবশ্যই থাকবে?' }, options: ['Why you need it and the documents enclosed', 'Your hobbies and your friends', 'Only your name'], answer: 0, whyWrong: [null, 'অপ্রাসঙ্গিক।', 'অসম্পূর্ণ।'] }, 'উদ্দেশ্য আর সংযুক্তি।'),
        q('fill', 1, 'appl.types', { prompt: { en: 'I wish to draw your attention ___ the irregular water supply.', bn: 'ঠিক preposition।' }, accept: ['to'] }, 'draw attention to — এই নিয়ম।'),
        q('fill', 2, 'appl.types', { prompt: { en: 'Please grant me leave for three days, from 12 June ___ 14 June.', bn: 'তারিখের পরিসর।' }, accept: ['to', 'till', 'until'] }, 'from … to — এই নিয়ম।'),
        q('error', 2, 'appl.types', { prompt: TAP, segments: ['Kindly give me', 'three leaves', 'from 12 to 14 June.'], wrong: 1, fix: 'leave for three days' }, 'leave অগণনীয়।'),
        q('error', 3, 'appl.types', { prompt: TAP, segments: ['I wish to draw your attention', 'towards the broken street lights', 'in Ward 5 since 1 May.'], wrong: 1, fix: 'to the broken street lights' }, 'attention to — এই নিয়ম।'),
        q('correct', 2, 'appl.types', { prompt: { en: 'Please make me a character certificate.', bn: 'আবেদনের ভাষায় ঠিক করো।' }, accept: ['I request you to issue me a character certificate.', 'Please issue me a character certificate.', 'Kindly issue me a character certificate.', 'I would be grateful if you could issue me a character certificate.'] }, 'issue — এই নিয়ম।'),
        q('translate', 2, 'appl.types', { prompt: { bn: 'আমি প্রবল জ্বরে ভুগছি।' }, accept: ['I am suffering from high fever.', 'I am suffering from a high fever.', 'I have been suffering from high fever.', 'I have a high fever.'] }, 'suffering from — এই নিয়ম।'),
        q('translate', 3, 'appl.types', { prompt: { bn: 'তিন দিনের ছুটি মঞ্জুর করার অনুরোধ জানাচ্ছি।' }, accept: ['I request you to grant me leave for three days.', 'I request you to grant me three days\' leave.', 'Kindly grant me leave for three days.', 'Please grant me leave for three days.', 'I would be grateful if you could grant me leave for three days.'] }, 'grant leave — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Format checklist', bn: 'ফরম্যাট-চেকলিস্ট — পরীক্ষক কী দেখেন' },
      minutes: 10,
      concepts: ['appl.checklist'],
      learn: 'পরীক্ষক আবেদনপত্রে সাধারণত তিন ভাগে নম্বর দেন: **ফরম্যাট** (প্রাপক, Subject, সম্বোধন, সমাপ্তি, নাম-ঠিকানা-তারিখ), **বিষয়বস্তু** (কারণ, তথ্য, অনুরোধ — সব আছে কিনা), আর **ভাষা** (ব্যাকরণ, নম্রতা, সংক্ষিপ্ততা)। লেখা শেষে **দশ-দফা চেকলিস্ট** মিলিয়ে নাও: ১) To, ২) পূর্ণ পদ, ৩) অফিস ও জেলা, ৪) Subject, ৫) Sir/Madam, ৬) কারণ, ৭) তথ্য (তারিখ, নম্বর), ৮) নির্দিষ্ট অনুরোধ, ৯) Yours faithfully, ১০) নাম-ঠিকানা-তারিখ। শব্দসীমা থাকলে (সাধারণত ১০০–১৫০) তা মেনে চলো।',
      why: 'আবেদনপত্রের নম্বরের প্রায় এক-তৃতীয়াংশ শুধু ফরম্যাটে — আর এটাই সবচেয়ে সহজে পুরো পাওয়া যায়। তাড়াহুড়োয় একটা অংশ (Subject বা তারিখ) বাদ পড়ে যায়। দশ-দফা মিলিয়ে নিলে এক মিনিটে এই ক্ষতি আটকানো যায়।',
      concept: `**দশ-দফা চেকলিস্ট**

| # | অংশ | ✓ উদাহরণ |
|---|---|---|
| ১ | To, | To, |
| ২ | পূর্ণ পদ | The Sub-Divisional Officer, |
| ৩ | অফিস ও জেলা | Chandannagar Sub-Division, Hooghly |
| ৪ | Subject | Subject: Request for an income certificate |
| ৫ | সম্বোধন | Sir, / Madam, |
| ৬ | কারণ | I am writing to request … |
| ৭ | তথ্য | I am a resident of … My family's annual income is … |
| ৮ | নির্দিষ্ট অনুরোধ | I request you to issue the certificate at the earliest. |
| ৯ | সমাপ্তি | Yours faithfully, |
| ১০ | নাম-ঠিকানা-তারিখ | Priya Saha, Vill. – Bhadreswar, Hooghly. Date: 10 June 2026 |

**নম্বরের ভাগ (সাধারণ ধারণা)**
| ফরম্যাট | বিষয়বস্তু | ভাষা |
|---|---|---|
| প্রায় ১/৩ | প্রায় ১/৩ | প্রায় ১/৩ |

**শেষ মুহূর্তের ভুল**
| ✗ | ✓ |
|---|---|
| Subject বাদ | Subject: … |
| Yours faithfully-র পরে নাম নেই | নাম, ঠিকানা |
| অনুরোধ অস্পষ্ট ("do something") | নির্দিষ্ট ("repair the road before the monsoon") |
| ২৫০ শব্দ (সীমা ১২০) | সীমার মধ্যে |`,
      explain: `**নির্দিষ্ট অনুরোধ — কী, কবে:**
- ✗ "Please do something about it."
- ✓ "I request you to repair the road **before the monsoon** begins."
- ✓ "I request you to issue the certificate **within this week**, as the last date for the application is 20 June."

**বিষয়বস্তু — সব প্রশ্নের উত্তর আছে?**
প্রশ্নে দেওয়া প্রতিটা তথ্য (নাম, জায়গা, সমস্যা) চিঠিতে আসা চাই। প্রশ্ন বলল "complain about loudspeakers during exams" — তাহলে **exams** আর **loudspeakers** দুটোই উল্লেখ করো।

**ভাষা — ছোট বাক্য, এক অনুচ্ছেদে এক কাজ:**
কারণ (১ অনুচ্ছেদ) → তথ্য (১) → অনুরোধ (১)। লম্বা জটিল বাক্যে ব্যাকরণ ভুলের ঝুঁকি বাড়ে।

**বানান — পদের নাম:**
Officer-in-**Charge** (Incharge ✗) · **Magistrate** (Magistret ✗) · **Sub-Divisional** · **Development।**

শেষ এক মিনিটে আঙুল দিয়ে দশটা দফা গুনে গুনে খাতায় মিলিয়ে নাও — প্রতিটা দফার পাশে মনে মনে টিক দাও। এই অভ্যাস একবার তৈরি হলে কোনো অংশ আর বাদ পড়ে না।

**মনে রাখার উপায়:** "দশ আঙুলে দশ দফা — To থেকে তারিখ।"

**পরীক্ষার ফাঁদ:** সুন্দর মূল অংশ লিখে Subject লাইন বাদ দেওয়া — ফরম্যাটের নম্বর সরাসরি কাটে।`,
      rules: [
        { formula: 'To, · designation · office & district · Subject · Sir, · reason · facts · specific request · Yours faithfully, · name-address-date', note: 'দশ দফা।' },
        { formula: 'Marks: format + content + language; keep within the word limit', note: 'পরীক্ষকের ভাগ।' },
      ],
      examples: [
        ex('বিষয়: আয়ের শংসাপত্রের আবেদন।', 'Subject: Request for an income certificate', 'Subject — মনে রাখো।'),
        ex('বর্ষার আগে রাস্তা সারানোর অনুরোধ জানাচ্ছি।', 'I request you to repair the road before the monsoon begins.', 'নির্দিষ্ট অনুরোধ।'),
        ex('শেষ তারিখ ২০ জুন, তাই এই সপ্তাহের মধ্যে দিন।', 'Please issue it within this week, as the last date is 20 June.', 'কবে।'),
        ex('মহকুমা শাসক, চন্দননগর মহকুমা, হুগলি।', 'The Sub-Divisional Officer, Chandannagar Sub-Division, Hooghly', 'পদ ও অফিস।'),
        ex('তারিখ: ১০ জুন ২০২৬।', 'Date: 10 June 2026', 'তারিখ।'),
        ex('থানার ভারপ্রাপ্ত আধিকারিক — বানান।', 'Officer-in-Charge', 'বানান।'),
      ],
      translate: [
        { bn: 'বর্ষার আগে রাস্তা সারানোর অনুরোধ জানাচ্ছি।', en: 'I request you to repair the road before the monsoon begins.', literal: 'Please do something about the road.', note: 'নির্দিষ্ট অনুরোধ।' },
        { bn: 'বিষয়: আয়ের শংসাপত্রের আবেদন।', en: 'Subject: Request for an income certificate' },
        { bn: 'আমার পরিবারের বার্ষিক আয় এক লক্ষ টাকা।', en: 'My family\'s annual income is one lakh rupees.' },
        { bn: 'তারিখ: ১০ জুন ২০২৬।', en: 'Date: 10 June 2026' },
      ],
      rightWrong: [
        { wrong: 'Please do something about it.', right: 'I request you to repair the road before the monsoon begins.', why: 'নির্দিষ্ট অনুরোধ।' },
        { wrong: 'The Officer Incharge', right: 'The Officer-in-Charge', why: 'বানান।' },
        { wrong: 'Yours faithfully, (no name)', right: 'Yours faithfully, Priya Saha', why: 'নাম লাগে।' },
      ],
      mistakes: [
        { title: 'অস্পষ্ট অনুরোধ', body: '"do something" ✗ — **কী** করবেন আর **কবের মধ্যে** লেখো।' },
        { title: 'প্রশ্নের তথ্য বাদ', body: 'প্রশ্নে যা দেওয়া (জায়গা, সমস্যা, সময়) — সব চিঠিতে আনো।' },
      ],
      realLife: 'সরকারি অফিসের "Grievance cell"-এ জমা পড়া আবেদনও ঠিক এই দশ দফায় দেখা হয় — অসম্পূর্ণ (Subject নেই, তারিখ নেই, অনুরোধ অস্পষ্ট) আবেদন প্রায়ই ফেরত আসে।',
      revision: [
        'দশ দফা: To · পদ · অফিস-জেলা · Subject · Sir · কারণ · তথ্য · অনুরোধ · faithfully · নাম-ঠিকানা-তারিখ।',
        'নম্বর: ফরম্যাট + বিষয়বস্তু + ভাষা।',
        'অনুরোধ নির্দিষ্ট — কী আর কবের মধ্যে।',
        'Officer-in-Charge, Magistrate, Sub-Divisional — বানান।',
      ],
      items: [
        q('mcq', 1, 'appl.checklist', { prompt: { bn: 'আবেদনপত্রের কোন অংশ প্রায়ই তাড়াহুড়োয় বাদ পড়ে?' }, options: ['The Subject line', 'The word "the"', 'The full stop'], answer: 0, whyWrong: [null, 'অপ্রাসঙ্গিক।', 'অপ্রাসঙ্গিক।'] }, 'Subject — এই নিয়ম।'),
        q('mcq', 1, 'appl.checklist', { prompt: { bn: 'কোন বানান ঠিক?' }, options: ['Officer Incharge', 'Officer-in-Charge', 'Officer in Charj'], answer: 1, whyWrong: ['ভুল।', null, 'ভুল।'] }, 'Officer-in-Charge — এই নিয়ম।'),
        q('mcq', 2, 'appl.checklist', { prompt: { bn: 'কোন অনুরোধ সবচেয়ে নির্দিষ্ট?' }, options: ['Please do something.', 'Please look into it someday.', 'I request you to repair the road before the monsoon begins.'], answer: 2, whyWrong: ['অস্পষ্ট।', 'অস্পষ্ট।', null] }, 'কী আর কবে।'),
        q('mcq', 2, 'appl.checklist', { prompt: { bn: 'পরীক্ষক সাধারণত কোন তিন ভাগে নম্বর দেন?' }, options: ['Format, content, language', 'Handwriting, ink, paper', 'Length, colour, title'], answer: 0, whyWrong: [null, 'না।', 'না।'] }, 'তিন ভাগ।'),
        q('mcq', 3, 'appl.checklist', { prompt: { en: 'Question: "Write to the OC complaining about loudspeakers during the Madhyamik exams." Which point must the letter mention?', bn: 'প্রশ্নের তথ্য।' }, options: ['Only that there is noise', 'Loudspeakers and the ongoing exams', 'A cricket match'], answer: 1, whyWrong: ['অসম্পূর্ণ।', null, 'অপ্রাসঙ্গিক।'] }, 'প্রশ্নের সব তথ্য।'),
        q('mcq', 3, 'appl.checklist', { prompt: { bn: 'শব্দসীমা ১২০, তোমার খসড়া ২৫০ শব্দ। কী করবে?' }, options: ['Leave it — more is better', 'Cut extra details and keep reason, facts and request', 'Remove the Subject line'], answer: 1, whyWrong: ['সীমা ভাঙা নম্বর কাটে।', null, 'ফরম্যাটের নম্বর কাটে।'] }, 'ছাঁটো, মূল রাখো।'),
        q('fill', 1, 'appl.checklist', { prompt: { en: 'Yours ___, Priya Saha', bn: 'সমাপ্তি।' }, accept: ['faithfully'] }, 'faithfully — এই নিয়ম।'),
        q('fill', 2, 'appl.checklist', { prompt: { en: 'The Sub-Divisional Officer, Chandannagar Sub-___, Hooghly', bn: 'অফিসের নাম।' }, accept: ['Division'] }, 'Sub-Division — এই নিয়ম।'),
        q('error', 2, 'appl.checklist', { prompt: TAP, segments: ['To, The Officer Incharge,', 'Chinsurah Police Station,', 'Hooghly'], wrong: 0, fix: 'To, The Officer-in-Charge,' }, 'বানান।'),
        q('error', 3, 'appl.checklist', { prompt: { bn: 'আবেদনের কোন অংশ দুর্বল?' }, segments: ['The road near the school has big holes since March.', 'Two students fell and were hurt last week.', 'So please do something about it.'], wrong: 2, fix: 'I request you to repair it before the monsoon.' }, 'নির্দিষ্ট অনুরোধ।'),
        q('order', 2, 'appl.checklist', { prompt: { bn: 'আবেদনের অংশগুলো ক্রমে সাজাও।' }, answer: ['To,', 'The Sub-Divisional Officer,', 'Subject: Request for an income certificate', 'Sir,', 'I request you to issue me an income certificate.', 'Yours faithfully,'] }, 'কাঠামো।'),
        q('translate', 2, 'appl.checklist', { prompt: { bn: 'বিষয়: আয়ের শংসাপত্রের আবেদন।' }, accept: ['Subject: Request for an income certificate', 'Subject: Application for an income certificate', 'Subject: Request for income certificate', 'Subject: Application for income certificate'] }, 'Subject — এই নিয়ম।'),
        q('translate', 3, 'appl.checklist', { prompt: { bn: 'বর্ষার আগে রাস্তা সারানোর অনুরোধ জানাচ্ছি।' }, accept: ['I request you to repair the road before the monsoon begins.', 'I request you to repair the road before the monsoon.', 'I request you to get the road repaired before the monsoon.', 'Kindly repair the road before the monsoon.', 'I request you to repair the road before the rainy season.'] }, 'নির্দিষ্ট অনুরোধ।'),
      ],
    }),
  ],
};
