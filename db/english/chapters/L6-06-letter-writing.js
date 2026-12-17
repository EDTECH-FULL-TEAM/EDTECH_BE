'use strict';

/**
 * L6-06 Letter Writing. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the layout of an informal (personal) letter — sender's address, date, salutation, body, close,
 * signature; the layout of a formal letter — sender's address, date, receiver's designation and address,
 * subject line, salutation, body in three parts, Yours faithfully / sincerely, name; and matching tone and
 * language to the reader (friendly vs polite and direct). Phrases from L5-12 are reused, not re-taught.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-06-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L6-06',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'চিঠি লেখা: ব্যক্তিগত (informal) চিঠির কাঠামো — ঠিকানা, তারিখ, সম্বোধন, মূল অংশ, সমাপ্তি; আনুষ্ঠানিক (formal) চিঠির কাঠামো — প্রাপকের পদ ও ঠিকানা, বিষয়-লাইন, তিন ভাগের মূল অংশ, Yours faithfully; আর পাঠক অনুযায়ী সুর ও ভাষা।',
    en: 'Informal and formal letter layouts, and choosing the right tone for the reader.',
  },
  prerequisites: ['L5-10', 'L5-12'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Informal letter format', bn: 'ব্যক্তিগত চিঠির কাঠামো' },
      minutes: 10,
      concepts: ['letter.informal'],
      learn: 'বন্ধু, আত্মীয় বা পরিচিত কাউকে লেখা চিঠি **informal।** কাঠামো: **১) প্রেরকের ঠিকানা** (ওপরে, সাধারণত ডানদিকে বা বাঁদিকে — পরীক্ষায় শুধু শহরের নাম বা "Examination Hall" লিখতে বলা হতে পারে); **২) তারিখ** (12 March 2026); **৩) সম্বোধন** — Dear Rina, / Dear Uncle, / My dear Mother, (পরে কমা); **৪) মূল অংশ** — শুরুতে কুশল, তারপর আসল কথা, শেষে শুভেচ্ছা; **৫) সমাপ্তি** — Yours lovingly, / With love, / Your loving son, / Your friend,; **৬) নাম** — শুধু প্রথম নাম। ভাষা **আন্তরিক** — contractions (I\'m, can\'t) চলে।',
      why: 'বোর্ড পরীক্ষা, স্কুল সার্ভিস আর কিছু রাজ্য পরীক্ষায় "Write a letter to your friend …" আসে। কাঠামোর জন্য আলাদা নম্বর থাকে — ঠিকানা, তারিখ, সম্বোধন বা সমাপ্তি ভুল হলে বিষয় ভালো লিখলেও নম্বর কাটে। আর এটা formal চিঠির ভিত্তি — পার্থক্যগুলো বুঝতে আগে এটা জানা দরকার।',
      concept: `**কাঠামো**

| অংশ | উদাহরণ |
|---|---|
| প্রেরকের ঠিকানা | 12, Station Road, Bandel, Hooghly |
| তারিখ | 12 March 2026 |
| সম্বোধন | Dear Rina, |
| শুরু (কুশল) | I hope you are well. I was so happy to get your letter. |
| আসল কথা | I am writing to tell you about my new school … |
| শেষ (শুভেচ্ছা) | Give my love to Aunty. Write back soon. |
| সমাপ্তি | Yours lovingly, / Your friend, |
| নাম | Mitali |

**সম্বোধন আর সমাপ্তি — কার জন্য কী**

| প্রাপক | সম্বোধন | সমাপ্তি |
|---|---|---|
| বন্ধু | Dear Rina, | Your friend, / With love, |
| মা / বাবা | My dear Mother, / Dear Baba, | Your loving son / daughter, |
| কাকা / মামা | Dear Uncle, | Your loving nephew / niece, |
| দাদু / ঠাকুমা | Dear Grandpa, | With love and respect, |

**তারিখের ধরন**
| ✓ 12 March 2026 | ✓ March 12, 2026 | ✗ 12/3/26 (অস্পষ্ট) |`,
      explain: `**সমাপ্তির বানান আর কমা:**
- ✓ **Yours lovingly,** (Y বড়, apostrophe নেই, শেষে কমা)
- ✗ Your's lovingly · yours lovingly
- নাম পরের লাইনে, কমা ছাড়া।

**শুরুর লাইন — সরাসরি আন্তরিক:**
- ✓ "I hope this letter finds you well."
- ✓ "Thank you for your lovely letter."
- ✗ "I am writing this letter to inform you that …" (formal সুর, বন্ধুকে নয়)

**শেষের লাইন:**
- "Write back soon." · "Give my regards to Uncle and Aunty." · "Looking forward to seeing you in the holidays."

**অনুচ্ছেদ ভাগ:**
কুশল (১ অনুচ্ছেদ) → আসল কথা (১–২) → শুভেচ্ছা (১)। পুরো চিঠি একটা লম্বা অনুচ্ছেদ নয়।

**পরীক্ষার ঠিকানা:**
প্রশ্নে "Do not write your name and address" থাকলে লেখো: **Examination Hall / A, B, C / X Y Z।** নিজের আসল নাম লিখলে খাতা বাতিল হতে পারে।

**মনে রাখার উপায়:** "ঠিকানা-তারিখ-Dear-কুশল-কথা-শুভেচ্ছা-Yours-নাম।"

**পরীক্ষার ফাঁদ:** বন্ধুকে লেখা চিঠির শেষে "Yours faithfully" — ওটা formal; বন্ধুকে **Your friend / Yours lovingly।**`,
      rules: [
        { formula: 'Address → date → Dear X, → greeting → main news → wishes → Yours lovingly, → first name', note: 'informal কাঠামো।' },
        { formula: 'Friendly tone, contractions allowed; no "Yours faithfully"', note: 'ব্যক্তিগত চিঠির ভাষা।' },
      ],
      examples: [
        ex('আশা করি তুমি ভালো আছ।', 'I hope you are well.', 'কুশল।'),
        ex('তোমার সুন্দর চিঠির জন্য ধন্যবাদ।', 'Thank you for your lovely letter.', 'শুরু।'),
        ex('কাকু-কাকিমাকে আমার প্রণাম জানিও।', 'Give my regards to Uncle and Aunty.', 'শেষ।'),
        ex('তাড়াতাড়ি উত্তর দিও।', 'Write back soon.', 'শেষ।'),
        ex('প্রিয় মা,', 'My dear Mother,', 'সম্বোধন।'),
        ex('তোমার স্নেহের ছেলে,', 'Your loving son,', 'সমাপ্তি।'),
      ],
      translate: [
        { bn: 'তাড়াতাড়ি উত্তর দিও।', en: 'Write back soon.', literal: 'Give answer quickly.', note: 'write back — চিঠির উত্তর।' },
        { bn: 'কাকু-কাকিমাকে আমার প্রণাম জানিও।', en: 'Give my regards to Uncle and Aunty.' },
        { bn: 'আশা করি তুমি ভালো আছ।', en: 'I hope you are well.' },
        { bn: 'তোমার সুন্দর চিঠির জন্য ধন্যবাদ।', en: 'Thank you for your lovely letter.' },
      ],
      rightWrong: [
        { wrong: "Your's lovingly,", right: 'Yours lovingly,', why: 'apostrophe নেই।' },
        { wrong: 'Dear Rina, I am writing this letter to inform you that I am fine.', right: 'Dear Rina, I hope you are well. I am fine here.', why: 'বন্ধুকে আন্তরিক সুর।' },
        { wrong: 'Yours faithfully, Mitali (to a friend)', right: 'Your friend, Mitali', why: 'বন্ধুকে faithfully নয়।' },
      ],
      mistakes: [
        { title: 'পরীক্ষায় আসল নাম-ঠিকানা', body: 'নির্দেশ থাকলে **Examination Hall, A B C** — নিজের নাম নয়।' },
        { title: 'পুরো চিঠি এক অনুচ্ছেদে', body: 'কুশল, আসল কথা, শুভেচ্ছা — **আলাদা অনুচ্ছেদে।**' },
      ],
      realLife: 'দূরে থাকা দাদু-ঠাকুমাকে হাতে লেখা চিঠি বা দীর্ঘ ইমেলেও একই কাঠামো: **"Dear Grandpa, I hope you and Grandma are well. … Please take care of your health. With love and respect, Tumpa"**',
      revision: [
        'ঠিকানা → তারিখ → Dear X, → কুশল → আসল কথা → শুভেচ্ছা → সমাপ্তি → নাম।',
        'সমাপ্তি: Yours lovingly / Your friend / Your loving son — faithfully নয়।',
        'আন্তরিক সুর; contractions চলে।',
        'পরীক্ষায় নির্দেশ থাকলে Examination Hall, A B C।',
      ],
      items: [
        q('mcq', 1, 'letter.informal', { prompt: { bn: 'বন্ধুকে লেখা চিঠির সমাপ্তি কোনটা?' }, options: ['Yours faithfully,', 'Your friend,', 'Yours obediently,'], answer: 1, whyWrong: ['formal — মনে রাখো।', null, 'পুরোনো formal।'] }, 'Your friend — এই নিয়ম।'),
        q('mcq', 1, 'letter.informal', { prompt: { bn: 'মাকে লেখা চিঠির সম্বোধন কোনটা?' }, options: ['Dear Sir,', 'My dear Mother,', 'To whom it may concern,'], answer: 1, whyWrong: ['formal — মনে রাখো।', null, 'অচেনা প্রাপকের জন্য।'] }, 'My dear Mother — এই নিয়ম।'),
        q('mcq', 2, 'letter.informal', { prompt: { bn: 'কোনটা ঠিকভাবে লেখা সমাপ্তি?' }, options: ["Your's lovingly,", 'Yours lovingly,', 'yours Lovingly'], answer: 1, whyWrong: ['apostrophe নেই।', null, 'বড়-ছোট হাতের অক্ষর আর কমা ভুল।'] }, 'Yours lovingly, — এই নিয়ম।'),
        q('mcq', 2, 'letter.informal', { prompt: { bn: 'বন্ধুকে চিঠির প্রথম লাইন হিসেবে কোনটা মানায়?' }, options: ['I hope this letter finds you well.', 'With reference to your letter dated …', 'I wish to bring to your notice that …'], answer: 0, whyWrong: [null, 'formal — মনে রাখো।', 'formal — মনে রাখো।'] }, 'আন্তরিক শুরু।'),
        q('mcq', 3, 'letter.informal', { prompt: { bn: 'প্রশ্নে "Do not write your name" — চিঠির নিচে কী লিখবে?' }, options: ['Your real name', 'A, B, C or X Y Z', 'Nothing at all, and no close'], answer: 1, whyWrong: ['খাতা বাতিল হতে পারে।', null, 'সমাপ্তি লাগে।'] }, 'নির্দেশ মানো।'),
        q('mcq', 3, 'letter.informal', { prompt: { bn: 'তারিখ লেখার কোন ধরনটা সবচেয়ে স্পষ্ট?' }, options: ['12/3/26', '12 March 2026', 'twelve-three'], answer: 1, whyWrong: ['দিন-মাস গুলিয়ে যায়।', null, 'অস্পষ্ট।'] }, 'মাসের নাম লেখো।'),
        q('fill', 1, 'letter.informal', { prompt: { en: 'Write ___ soon. (চিঠির উত্তর দিও)', bn: 'শব্দ লেখো।' }, accept: ['back'] }, 'write back — এই নিয়ম।'),
        q('fill', 2, 'letter.informal', { prompt: { en: 'Give my ___ to Uncle and Aunty.', bn: '"প্রণাম / শুভেচ্ছা"' }, accept: ['regards', 'love'] }, 'regards — এই নিয়ম।'),
        q('error', 2, 'letter.informal', { prompt: TAP, segments: ['Dear Rina,', 'I hope you are well.', "Your's lovingly, Mitali"], wrong: 2, fix: 'Yours lovingly, Mitali' }, 'apostrophe নেই।'),
        q('error', 3, 'letter.informal', { prompt: { bn: 'বন্ধুকে লেখা চিঠির কোন অংশ বেমানান?' }, segments: ['Dear Arif,', 'I wish to bring to your kind notice that I have joined a new school.', 'Your friend, Tapas'], wrong: 1, fix: "Guess what? I've joined a new school!" }, 'বন্ধুকে আন্তরিক সুর।'),
        q('order', 2, 'letter.informal', { prompt: { bn: 'ব্যক্তিগত চিঠির অংশগুলো ক্রমে সাজাও।' }, answer: ['12 March 2026', 'Dear Rina,', 'I hope you are well.', 'Write back soon.', 'Your friend,', 'Mitali'] }, 'কাঠামোর ক্রম।'),
        q('translate', 2, 'letter.informal', { prompt: { bn: 'তোমার সুন্দর চিঠির জন্য ধন্যবাদ।' }, accept: ['Thank you for your lovely letter.', 'Thanks for your lovely letter.', 'Thank you for your beautiful letter.', 'Thanks for your beautiful letter.', 'Thank you for your nice letter.'] }, 'আন্তরিক শুরু।'),
        q('translate', 3, 'letter.informal', { prompt: { bn: 'কাকু-কাকিমাকে আমার প্রণাম জানিও।' }, accept: ['Give my regards to Uncle and Aunty.', 'Convey my regards to Uncle and Aunty.', 'Please give my regards to Uncle and Aunty.', 'Give my respects to Uncle and Aunty.'] }, 'regards — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Formal letter format', bn: 'আনুষ্ঠানিক চিঠির কাঠামো' },
      minutes: 14,
      concepts: ['letter.formal'],
      learn: 'অফিস, প্রতিষ্ঠান বা কর্মকর্তাকে লেখা চিঠি **formal।** কাঠামো: **১) প্রেরকের ঠিকানা**, **২) তারিখ**, **৩) প্রাপকের পদ আর ঠিকানা** (To / The Manager, / State Bank of India, / Chinsurah Branch, Hooghly), **৪) বিষয় (Subject:)** — এক লাইনে চিঠির কারণ, **৫) সম্বোধন** — Sir, / Madam, / Dear Sir, / Dear Mr Sen,, **৬) মূল অংশ — তিন ভাগ:** কারণ (I am writing to …) → বিবরণ → অনুরোধ (I would be grateful if …), **৭) সমাপ্তি** — Yours faithfully, (Sir/Madam-এ) বা Yours sincerely, (নাম ধরে), **৮) পূর্ণ নাম** (আর দরকার হলে পদ / ঠিকানা)। ভাষা **নম্র, সংক্ষিপ্ত, সরাসরি** — contractions নয়।',
      why: 'ব্যাংক, পৌরসভা, থানা, স্কুল, সম্পাদক — সবাইকে আনুষ্ঠানিক চিঠি লিখতে হয়, আর WBPSC, ব্যাংক ও বোর্ড পরীক্ষায় formal letter নিয়মিত প্রশ্ন। কাঠামোর প্রতিটা অংশের জন্য নম্বর থাকে, বিশেষ করে **Subject লাইন** আর **ঠিক সমাপ্তি** — এগুলো বাদ পড়লেই নম্বর কাটে। আবেদনপত্র (L6-07) এই কাঠামোরই একটা রূপ।',
      concept: `**কাঠামো — নমুনা (ব্যাংকে ঠিকানা বদলের চিঠি)**

| অংশ | নমুনা |
|---|---|
| প্রেরকের ঠিকানা | 25, Kalitala Lane, Chinsurah, Hooghly – 712101 |
| তারিখ | 5 April 2026 |
| প্রাপক | The Branch Manager, State Bank of India, Chinsurah Branch, Hooghly |
| বিষয় | Subject: Change of address in my savings account |
| সম্বোধন | Sir, |
| কারণ | I am writing to request a change of address in my savings account (No. XXXX1234). |
| বিবরণ | I have recently moved to the address given above. A copy of my new Aadhaar card is enclosed. |
| অনুরোধ | I would be grateful if you could update my records at the earliest. |
| সমাপ্তি | Yours faithfully, |
| নাম | Amit Das *(পরীক্ষায় নির্দেশমতো A B C)* |

**Formal বনাম Informal**

| | Formal | Informal |
|---|---|---|
| প্রাপকের ঠিকানা | লাগে | লাগে না |
| Subject | লাগে | লাগে না |
| সম্বোধন | Sir, / Dear Mr Sen, | Dear Rina, |
| সমাপ্তি | Yours faithfully / sincerely | Yours lovingly / Your friend |
| নাম | পূর্ণ নাম | প্রথম নাম |
| contractions | না | চলে |`,
      explain: `**Subject লাইন — ছোট আর নির্দিষ্ট:**
- ✓ Subject: Change of address in my savings account
- ✓ Subject: Complaint about irregular water supply in Ward 7
- ✗ Subject: Letter (অস্পষ্ট)
- ✗ Subject: I want to tell you that my address has changed because I moved … (খুব লম্বা)

**সম্বোধন আর সমাপ্তির জোড়া (L5-12):**
- Sir, / Madam, / Dear Sir, → **Yours faithfully,**
- Dear Mr Sen, / Dear Ms Roy, → **Yours sincerely,**

**প্রাপকের পদ — নাম না জানলে পদ:**
"The Branch Manager", "The Officer-in-Charge, Chinsurah Police Station", "The Editor, The Statesman"।

**মূল অংশ — তিন অনুচ্ছেদ:**
১) কেন লিখছি (এক-দুই বাক্য) → ২) তথ্য / বিবরণ (তারিখ, নম্বর, ঘটনা) → ৩) কী চাই (নম্র অনুরোধ)।

**"Thanking you" — চলতি অভ্যাস:**
ভারতীয় আনুষ্ঠানিক চিঠিতে সমাপ্তির আগে "Thanking you," বা "Thank you." লেখা চলে — কিন্তু বাধ্যতামূলক নয়; পরীক্ষায় ক্ষতি নেই।

**মনে রাখার উপায়:** "প্রেরক-তারিখ-প্রাপক-বিষয়-Sir-কারণ-বিবরণ-অনুরোধ-faithfully-পূর্ণ নাম।"

**পরীক্ষার ফাঁদ:** Subject লাইন বাদ দেওয়া, বা "Dear Sir," দিয়ে শুরু করে "Yours sincerely," দিয়ে শেষ — Sir-এর সঙ্গে **faithfully।**`,
      rules: [
        { formula: 'Sender → date → receiver (designation, address) → Subject: → Sir, → reason / details / request → Yours faithfully, → full name', note: 'formal কাঠামো।' },
        { formula: 'Sir/Madam → faithfully · Dear Mr X → sincerely · no contractions', note: 'সমাপ্তির জোড়া।' },
      ],
      examples: [
        ex('বিষয়: আমার সঞ্চয়ী অ্যাকাউন্টে ঠিকানা পরিবর্তন।', 'Subject: Change of address in my savings account', 'Subject লাইন।'),
        ex('শাখা প্রবন্ধক, স্টেট ব্যাংক অব ইন্ডিয়া।', 'The Branch Manager, State Bank of India', 'প্রাপকের পদ।'),
        ex('আমি ঠিকানা বদলের অনুরোধ জানাতে লিখছি।', 'I am writing to request a change of address.', 'কারণ।'),
        ex('আমার নতুন আধার কার্ডের প্রতিলিপি সংযুক্ত।', 'A copy of my new Aadhaar card is enclosed.', 'বিবরণ।'),
        ex('যত তাড়াতাড়ি সম্ভব রেকর্ড আপডেট করলে কৃতজ্ঞ থাকব।', 'I would be grateful if you could update my records at the earliest.', 'অনুরোধ।'),
        ex('বিষয়: ৭ নম্বর ওয়ার্ডে অনিয়মিত জল সরবরাহ নিয়ে অভিযোগ।', 'Subject: Complaint about irregular water supply in Ward 7', 'Subject লাইন।'),
      ],
      translate: [
        { bn: 'আমি ঠিকানা বদলের অনুরোধ জানাতে লিখছি।', en: 'I am writing to request a change of address.', literal: 'I am writing for requesting address change.', note: 'writing to + V1 — মনে রাখো।' },
        { bn: 'আমার নতুন আধার কার্ডের প্রতিলিপি সংযুক্ত।', en: 'A copy of my new Aadhaar card is enclosed.' },
        { bn: 'বিষয়: ৭ নম্বর ওয়ার্ডে অনিয়মিত জল সরবরাহ নিয়ে অভিযোগ।', en: 'Subject: Complaint about irregular water supply in Ward 7' },
        { bn: 'যত তাড়াতাড়ি সম্ভব রেকর্ড আপডেট করলে কৃতজ্ঞ থাকব।', en: 'I would be grateful if you could update my records at the earliest.' },
      ],
      rightWrong: [
        { wrong: 'Subject: Letter', right: 'Subject: Change of address in my savings account', why: 'নির্দিষ্ট Subject।' },
        { wrong: "Sir, I'm writing 'cause my address changed.", right: 'Sir, I am writing to request a change of address.', why: 'formal — contractions আর কথ্য নয়।' },
        { wrong: 'Dear Sir, … Yours sincerely,', right: 'Dear Sir, … Yours faithfully,', why: 'Sir — faithfully — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'Subject লাইন বাদ', body: 'formal চিঠিতে **Subject:** অপরিহার্য — এক লাইনে কারণ।' },
        { title: 'প্রাপকের ঠিকানা বাদ', body: 'formal চিঠিতে **To, পদ, প্রতিষ্ঠান, ঠিকানা** — সম্বোধনের আগে।' },
      ],
      realLife: 'আজকাল অনেক আনুষ্ঠানিক চিঠি ইমেলে যায় — তখনও **Subject** লাইন, **Sir / Madam,** সম্বোধন, তিন অনুচ্ছেদের মূল অংশ আর **Yours faithfully** একইরকম থাকে; শুধু ঠিকানার অংশ ছোট হয়।',
      revision: [
        'প্রেরক → তারিখ → প্রাপক → Subject → Sir, → কারণ / বিবরণ / অনুরোধ → Yours faithfully, → পূর্ণ নাম।',
        'Subject: ছোট, নির্দিষ্ট।',
        'Sir/Madam → faithfully; Dear Mr X → sincerely — মনে রাখো।',
        'নম্র, সংক্ষিপ্ত, contractions নয়।',
      ],
      items: [
        q('mcq', 1, 'letter.formal', { prompt: { bn: 'formal চিঠিতে কোনটা থাকে কিন্তু informal-এ থাকে না?' }, options: ['Date', 'Subject line', 'Salutation'], answer: 1, whyWrong: ['দুটোতেই থাকে।', null, 'দুটোতেই থাকে।'] }, 'Subject — এই নিয়ম।'),
        q('mcq', 1, 'letter.formal', { prompt: { bn: 'ব্যাংক ম্যানেজারকে লেখা চিঠির সম্বোধন কোনটা?' }, options: ['Dear friend,', 'Sir,', 'Hi Manager,'], answer: 1, whyWrong: ['informal — মনে রাখো।', null, 'কথ্য।'] }, 'Sir — এই নিয়ম।'),
        q('mcq', 2, 'letter.formal', { prompt: { bn: 'কোনটা সবচেয়ে ভালো Subject লাইন?' }, options: ['Subject: Letter', 'Subject: Complaint about irregular water supply in Ward 7', 'Subject: I am very angry and want to say many things'], answer: 1, whyWrong: ['অস্পষ্ট।', null, 'লম্বা আর আবেগপ্রবণ।'] }, 'নির্দিষ্ট Subject।'),
        q('mcq', 2, 'letter.formal', { prompt: { bn: 'প্রাপকের নাম জানা নেই — ঠিকানার প্রথম লাইনে কী লিখবে?' }, options: ['His designation, e.g. The Branch Manager', 'Mr Unknown', 'Dear Bank'], answer: 0, whyWrong: [null, 'অর্থহীন।', 'সম্বোধন, ঠিকানা নয়।'] }, 'পদ।'),
        q('mcq', 3, 'letter.formal', { prompt: { bn: 'formal চিঠির মূল অংশের ঠিক ক্রম কোনটা?' }, options: ['Request → reason → details', 'Reason → details → request', 'Details → close → reason'], answer: 1, whyWrong: ['অনুরোধ শেষে।', null, 'এলোমেলো।'] }, 'কারণ → বিবরণ → অনুরোধ।'),
        q('mcq', 3, 'letter.formal', { prompt: { en: 'The letter begins "Dear Mr Sen,". It should end with ___.', bn: 'নাম ধরে সম্বোধন।' }, options: ['Yours faithfully,', 'Yours sincerely,', 'Your friend,'], answer: 1, whyWrong: ['Sir/Madam-এর জন্য।', null, 'informal — মনে রাখো।'] }, 'sincerely — এই নিয়ম।'),
        q('fill', 1, 'letter.formal', { prompt: { en: '___: Change of address in my savings account', bn: 'লাইনটার নাম।' }, accept: ['Subject', 'Sub'] }, 'Subject — এই নিয়ম।'),
        q('fill', 2, 'letter.formal', { prompt: { en: 'A copy of my new Aadhaar card is ___.', bn: '"সংযুক্ত"' }, accept: ['enclosed', 'attached'] }, 'enclosed — এই নিয়ম।'),
        q('error', 2, 'letter.formal', { prompt: TAP, segments: ['Sir,', "I'm writing 'cause my address has changed.", 'Yours faithfully,'], wrong: 1, fix: 'I am writing to request a change of address.' }, 'formal ভাষা।'),
        q('error', 3, 'letter.formal', { prompt: { bn: 'formal চিঠির কোন জোড়াটা ভুল?' }, segments: ['To, The Editor, The Statesman,', 'Subject: Poor condition of GT Road,', 'Dear Sir, … Your loving reader,'], wrong: 2, fix: 'Sir, … Yours faithfully,' }, 'formal সমাপ্তি।'),
        q('order', 3, 'letter.formal', { prompt: { bn: 'formal চিঠির অংশগুলো ক্রমে সাজাও।' }, answer: ['5 April 2026', 'The Branch Manager, State Bank of India', 'Subject: Change of address', 'Sir,', 'I am writing to request a change of address.', 'Yours faithfully,'] }, 'কাঠামোর ক্রম।'),
        q('translate', 2, 'letter.formal', { prompt: { bn: 'আমার নতুন আধার কার্ডের প্রতিলিপি সংযুক্ত।' }, accept: ['A copy of my new Aadhaar card is enclosed.', 'A copy of my new Aadhaar card is attached.', 'I have enclosed a copy of my new Aadhaar card.', 'Please find enclosed a copy of my new Aadhaar card.'] }, 'enclosed — এই নিয়ম।'),
        q('translate', 3, 'letter.formal', { prompt: { bn: 'আমি ঠিকানা বদলের অনুরোধ জানাতে লিখছি।' }, accept: ['I am writing to request a change of address.', 'I am writing to request a change in my address.', 'I am writing to request you to change my address.', 'I am writing to request a change of my address.'] }, 'writing to — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Tone', bn: 'সুর — পাঠক বুঝে ভাষা' },
      minutes: 10,
      concepts: ['letter.tone'],
      learn: 'চিঠির **সুর (tone)** ঠিক হয় তিনটে প্রশ্নে: **কাকে** লিখছ (বন্ধু / কর্মকর্তা), **কেন** (খবর / অনুরোধ / অভিযোগ / ধন্যবাদ / দুঃখপ্রকাশ), আর **সম্পর্ক** কেমন। অভিযোগের চিঠিতেও সুর **দৃঢ় কিন্তু ভদ্র** — রাগ, গালি, হুমকি নয়; তথ্য দাও, সমাধান চাও। অনুরোধে **would / could / kindly** দিয়ে নম্রতা। দুঃখপ্রকাশে **I am sorry to hear / Please accept my apologies।** ভুল সুরের দুই চেনা উদাহরণ: বন্ধুকে সরকারি ভাষা, আর কর্মকর্তাকে কথ্য বা আবেগী ভাষা।',
      why: 'একই কথা ভুল সুরে বললে চিঠির উদ্দেশ্যই ব্যর্থ হয় — রাগী অভিযোগপত্রে কাজ হয় না, আর বন্ধুকে সরকারি ভাষায় লিখলে দূরত্ব তৈরি হয়। পরীক্ষকেরা "appropriate tone and register"-এর জন্য আলাদা নম্বর দেন, আর L5-10-এর formal-informal জ্ঞান এখানে সরাসরি কাজে লাগে।',
      concept: `**উদ্দেশ্য অনুযায়ী সুর**

| উদ্দেশ্য | সুর | নমুনা বাক্য |
|---|---|---|
| খবর (বন্ধু) | আন্তরিক, উচ্ছ্বসিত | Guess what? I've passed with flying colours! |
| অনুরোধ | নম্র | I would be grateful if you could … |
| অভিযোগ | দৃঢ়, ভদ্র, তথ্যনির্ভর | Despite three complaints since 1 May, the street lights remain off. |
| ধন্যবাদ | উষ্ণ | Thank you so much for your kind help. |
| দুঃখপ্রকাশ / ক্ষমা | বিনীত | Please accept my sincere apologies for the delay. |
| সমবেদনা | কোমল | I am deeply sorry to hear about your loss. |

**অভিযোগ — রাগী বনাম দৃঢ়-ভদ্র**

| ✗ রাগী | ✓ দৃঢ়, ভদ্র |
|---|---|
| Your office is useless and lazy! | I regret to say that my complaint has not yet been addressed. |
| Fix it now or I will go to the media! | I request you to take immediate action. |
| Nobody ever does anything here. | I have complained three times since 1 May (Ref. 4521, 4610, 4702). |

**নম্রতার মাত্রা (L5-10)**
| Repair the road. | Please repair the road. | Could you please repair the road? | I would be grateful if you could repair the road. |
| আদেশ | সাধারণ | নম্র | সবচেয়ে আনুষ্ঠানিক |`,
      explain: `**অভিযোগের তিন উপাদান:**
১) **তথ্য** — কবে থেকে, কোথায়, কী সমস্যা, আগের অভিযোগের নম্বর।
২) **প্রভাব** — "Residents, especially the elderly, find it unsafe to walk at night."
৩) **নির্দিষ্ট অনুরোধ** — "I request you to repair the lights within this week."

**দৃঢ় অথচ ভদ্র শব্দ:**
- I regret to inform you … · I am disappointed that … · Despite repeated requests …
- urgent / immediate action · at the earliest

**বন্ধুকে সরকারি সুর — ভুল:**
- ✗ "I wish to inform you that I have secured first division."
- ✓ "Guess what? I've got a first division!"

**সমবেদনা আর ক্ষমা:**
- "I am **sorry to hear** about your father's illness." (hear — শোনা)
- "Please **accept my apologies** for the delay in replying."
- ✗ "Sorry for late." → ✓ "Sorry for the late reply." / "Sorry I am late."

**মনে রাখার উপায়:** "কাকে, কেন, সম্পর্ক — তিন প্রশ্নে সুর; অভিযোগে তথ্য, রাগ নয়।"

**পরীক্ষার ফাঁদ:** অভিযোগপত্রে "You people are useless!" — রাগ নম্বর কাটে; লেখো **"I regret to say that the problem has not been solved despite repeated complaints."**`,
      rules: [
        { formula: 'Tone = who + why + relationship', note: 'তিন প্রশ্ন।' },
        { formula: 'Complaint = facts + effect + specific request — firm, polite, never rude', note: 'অভিযোগের সুর।' },
      ],
      examples: [
        ex('জানো কী? আমি দারুণ ফল করে পাশ করেছি!', "Guess what? I've passed with flying colours!", 'বন্ধুকে খবর।'),
        ex('দুঃখের সঙ্গে জানাচ্ছি যে আমার অভিযোগের এখনো সমাধান হয়নি।', 'I regret to say that my complaint has not yet been addressed.', 'দৃঢ়, ভদ্র।'),
        ex('বারবার অনুরোধ সত্ত্বেও আলো জ্বলেনি।', 'Despite repeated requests, the lights remain off.', 'তথ্য।'),
        ex('দেরির জন্য আন্তরিক ক্ষমাপ্রার্থী।', 'Please accept my sincere apologies for the delay.', 'ক্ষমা।'),
        ex('তোমার ক্ষতির কথা শুনে আমি গভীর দুঃখিত।', 'I am deeply sorry to hear about your loss.', 'সমবেদনা।'),
        ex('আপনার সাহায্যের জন্য অনেক ধন্যবাদ।', 'Thank you so much for your kind help.', 'ধন্যবাদ।'),
      ],
      translate: [
        { bn: 'দুঃখের সঙ্গে জানাচ্ছি যে আমার অভিযোগের এখনো সমাধান হয়নি।', en: 'I regret to say that my complaint has not yet been addressed.', literal: 'With sadness I am telling that my complaint is not solved still.', note: 'regret to say — মনে রাখো।' },
        { bn: 'দেরির জন্য আন্তরিক ক্ষমাপ্রার্থী।', en: 'Please accept my sincere apologies for the delay.' },
        { bn: 'তোমার ক্ষতির কথা শুনে আমি গভীর দুঃখিত।', en: 'I am deeply sorry to hear about your loss.' },
        { bn: 'আপনার সাহায্যের জন্য অনেক ধন্যবাদ।', en: 'Thank you so much for your kind help.' },
      ],
      rightWrong: [
        { wrong: 'Your office is useless and lazy!', right: 'I regret to say that my complaint has not yet been addressed.', why: 'দৃঢ়, ভদ্র।' },
        { wrong: 'Sorry for late.', right: 'Sorry for the late reply.', why: 'পূর্ণ বাক্যাংশ।' },
        { wrong: 'I wish to inform you that I have got a first division. (to a friend)', right: "Guess what? I've got a first division!", why: 'বন্ধুকে আন্তরিক।' },
      ],
      mistakes: [
        { title: 'অভিযোগে রাগ', body: 'রাগ নয়, **তথ্য** — তারিখ, অভিযোগ নম্বর, প্রভাব — আর নির্দিষ্ট অনুরোধ।' },
        { title: 'সুর মিশিয়ে ফেলা', body: 'একই চিঠিতে "Sir" আর "Hey, buddy" — সুর শুরু থেকে শেষ পর্যন্ত **এক।**' },
      ],
      realLife: 'বিদ্যুৎ অফিসে বিলের ভুল নিয়ে অভিযোগ: **"Sir, I regret to inform you that my bill for March (Consumer No. 12345) shows 950 units, although my usual use is about 200 units. I request you to check the meter and correct the bill at the earliest."** — তথ্য, ভদ্রতা, নির্দিষ্ট অনুরোধ।',
      revision: [
        'সুর = কাকে + কেন + সম্পর্ক।',
        'অনুরোধ: would / could / kindly; ক্ষমা: accept my apologies; সমবেদনা: sorry to hear।',
        'অভিযোগ: তথ্য + প্রভাব + নির্দিষ্ট অনুরোধ — রাগ নয়।',
        'বন্ধুকে সরকারি ভাষা নয়; কর্মকর্তাকে কথ্য নয়।',
      ],
      items: [
        q('mcq', 1, 'letter.tone', { prompt: { bn: 'অভিযোগপত্রের সঠিক সুর কোনটা?' }, options: ['Angry and threatening', 'Firm but polite', 'Casual and joking'], answer: 1, whyWrong: ['কাজ হয় না।', null, 'বেমানান।'] }, 'দৃঢ়, ভদ্র।'),
        q('mcq', 1, 'letter.tone', { prompt: { bn: 'বন্ধুকে পরীক্ষার ফল জানাতে কোনটা মানায়?' }, options: ["Guess what? I've passed with a first division!", 'I wish to inform you that I have passed.', 'Subject: Result of examination'], answer: 0, whyWrong: [null, 'সরকারি সুর।', 'formal — মনে রাখো।'] }, 'আন্তরিক।'),
        q('mcq', 2, 'letter.tone', { prompt: { bn: 'অভিযোগপত্রে কোন বাক্যটা ভালো?' }, options: ['You people never do any work!', 'Despite three complaints since 1 May, the street lights remain off.', 'Fix it or else!'], answer: 1, whyWrong: ['অভদ্র।', null, 'হুমকি।'] }, 'তথ্যনির্ভর।'),
        q('mcq', 2, 'letter.tone', { prompt: { en: 'I am deeply sorry to ___ about your loss.', bn: 'সমবেদনা।' }, options: ['listen', 'hear', 'heard'], answer: 1, whyWrong: ['listen to — মন দিয়ে শোনা।', null, 'to-র পরে V1।'] }, 'sorry to hear — এই নিয়ম।'),
        q('mcq', 3, 'letter.tone', { prompt: { bn: 'কোনটা সবচেয়ে নম্র অনুরোধ?' }, options: ['Repair the road.', 'Please repair the road.', 'I would be grateful if you could repair the road.'], answer: 2, whyWrong: ['আদেশ।', 'নম্র, কিন্তু কম আনুষ্ঠানিক।', null] }, 'সবচেয়ে আনুষ্ঠানিক।'),
        q('mcq', 3, 'letter.tone', { prompt: { bn: 'অভিযোগপত্রের তিন উপাদান কী কী?' }, options: ['Anger, threat, warning', 'Facts, effect, specific request', 'Jokes, greetings, gossip'], answer: 1, whyWrong: ['ভুল সুর।', null, 'বেমানান।'] }, 'তথ্য, প্রভাব, অনুরোধ।'),
        q('fill', 1, 'letter.tone', { prompt: { en: 'Please accept my sincere ___ for the delay.', bn: '"ক্ষমা"' }, accept: ['apologies'] }, 'apologies — এই নিয়ম।'),
        q('fill', 2, 'letter.tone', { prompt: { en: 'I ___ to say that my complaint has not yet been addressed.', bn: '"দুঃখের সঙ্গে"' }, accept: ['regret'] }, 'regret to say — এই নিয়ম।'),
        q('error', 2, 'letter.tone', { prompt: TAP, segments: ['Dear friend,', 'sorry for late', 'in replying to your letter.'], wrong: 1, fix: 'sorry for the delay' }, 'পূর্ণ বাক্যাংশ।'),
        q('error', 3, 'letter.tone', { prompt: { bn: 'অভিযোগপত্রের কোন অংশ বেমানান?' }, segments: ['The street lights in Ward 5 have been off since 1 May.', 'Your staff are lazy and useless.', 'I request you to repair them this week.'], wrong: 1, fix: 'Residents find it unsafe to walk at night.' }, 'রাগ নয়, প্রভাব।'),
        q('correct', 2, 'letter.tone', { prompt: { en: 'Fix our water supply now or I will go to the media.', bn: 'দৃঢ় কিন্তু ভদ্রভাবে লেখো।' }, accept: ['I request you to restore our water supply at the earliest.', 'I would be grateful if you could restore our water supply at the earliest.', 'I request you to take immediate action to restore our water supply.', 'Kindly restore our water supply at the earliest.'] }, 'দৃঢ়, ভদ্র।'),
        q('translate', 2, 'letter.tone', { prompt: { bn: 'আপনার সাহায্যের জন্য অনেক ধন্যবাদ।' }, accept: ['Thank you so much for your kind help.', 'Thank you very much for your kind help.', 'Thank you so much for your help.', 'Thank you very much for your help.', 'Many thanks for your kind help.'] }, 'ধন্যবাদ।'),
        q('translate', 3, 'letter.tone', { prompt: { bn: 'দুঃখের সঙ্গে জানাচ্ছি যে আমার অভিযোগের এখনো সমাধান হয়নি।' }, accept: ['I regret to say that my complaint has not yet been addressed.', 'I regret to inform you that my complaint has not yet been addressed.', 'I regret to say that my complaint has not been resolved yet.', 'I regret to inform you that my complaint has not been resolved yet.', 'I regret to say that my complaint has not yet been resolved.'] }, 'regret to say — এই নিয়ম।'),
      ],
    }),
  ],
};
