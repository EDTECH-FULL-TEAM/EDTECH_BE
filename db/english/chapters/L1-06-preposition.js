'use strict';

/**
 * L1-06 Preposition. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: time (since / for / during / by / until), between / among and beside / besides, movement (into / onto /
 * across / through), by / with and about / of / for, verb + preposition and preposition at the end of a question.
 * Basic in / on / at / to / from → L0-10; tense with since / for → L2-04, L2-05.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-06-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-06',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'সময়ের since / for / during / by / until, দুজনের মধ্যে between আর অনেকের মধ্যে among, গতির into / across / through, by আর with-এর তফাত, আর listen to, wait for-এর মতো ক্রিয়া + preposition — প্রশ্নের শেষেও।',
    en: 'Since / for / during / by / until, between / among, beside / besides, movement prepositions, by / with, verb + preposition.',
  },
  prerequisites: ['L1-05'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Since, for, during, by, until', bn: 'সময়ের preposition: since, for, during, by, until' },
      minutes: 14,
      concepts: ['prep.time_detail'],
      learn: 'L0-10-এ in / on / at শিখেছ। এবার সময়ের আরও পাঁচটা: **since** (কবে থেকে — শুরুর মুহূর্ত), **for** (কতক্ষণ ধরে — সময়ের দৈর্ঘ্য), **during** (কোনো ঘটনার সময়ে), **by** (অমুক সময়ের মধ্যে, তার আগেই), **until / till** (অমুক সময় পর্যন্ত, টানা)।',
      why: '**since / for** গোলমাল WBCS আর SI-এর error spotting-এ প্রায় নিশ্চিত প্রশ্ন: "I have lived here **since** five years" — ভুল। আবার "Submit the form **until** Monday" — ভুল, হবে **by**। অফিসের চিঠি আর নোটিসে by / until-এর তফাত না জানলে মানে উল্টে যায়।',
      concept: `বাংলায় "থেকে" আর "ধরে" — দুটো আলাদা:
- "২০২০ **থেকে**" — শুরুর বিন্দু → **since** 2020
- "পাঁচ বছর **ধরে**" — সময়ের দৈর্ঘ্য → **for** five years

আর "সোমবারের **মধ্যে**" (তার আগে যেকোনো সময়) → **by** Monday; "সোমবার **পর্যন্ত**" (টানা চলবে) → **until** Monday।`,
      explain: `**পাঁচটার তুলনা:**

| শব্দ | মানে | পরে কী বসে | উদাহরণ |
|---|---|---|---|
| **since** | থেকে (শুরুর মুহূর্ত) | নির্দিষ্ট সময়: 2020, Monday, morning, 5 o'clock, childhood | I have known him **since 2015**. |
| **for** | ধরে (দৈর্ঘ্য) | সময়ের পরিমাণ: two hours, five years, a long time | I have known him **for ten years**. |
| **during** | চলাকালীন | ঘটনা বা সময়কাল: the war, the match, the holidays | He slept **during the film**. |
| **by** | -এর মধ্যে (শেষ সীমা) | সময় | Submit it **by Friday**. |
| **until / till** | পর্যন্ত (টানা) | সময় | I waited **until ten**. |

**since / for:** সাধারণত present perfect-এর সঙ্গে (L2-04-এ বিস্তারিত)। for অন্য কালেও বসে: I stayed there **for a week**।

**during বনাম for:** during বলে **কখন** (কোন ঘটনার সময়), for বলে **কতক্ষণ**:
- **During** the summer I went to Puri **for** ten days.

**by বনাম until:**
- Finish the work **by** 5 p.m. — ৫টার মধ্যে শেষ করো, আগেও হতে পারে।
- Work **until** 5 p.m. — ৫টা পর্যন্ত কাজ চালিয়ে যাও।
- না-বাচকে until: I **won't** leave **until** you come. (তুমি না আসা পর্যন্ত যাব না)

**কৌশল:** পরে কী আছে দেখো — নির্দিষ্ট তারিখ / সাল / দিন হলে since; সংখ্যা + সময়ের একক (two days) হলে for। "মধ্যে" হলে by, "পর্যন্ত" হলে until।

**অনুবাদের সময়:** "ছোটবেলা থেকে" = since childhood, "অনেক দিন ধরে" = for a long time, "যুদ্ধের সময়" = during the war, "কালকের মধ্যে" = by tomorrow, "সন্ধে পর্যন্ত" = until evening। বাংলা শব্দটা আগে চিনে নাও, ইংরেজি আপনিই আসবে।`,
      rules: [
        { formula: 'since + point (2015, Monday) · for + length (ten years)', note: 'since শুরুর মুহূর্ত, for সময়ের দৈর্ঘ্য।' },
        { formula: 'during + event (the war, the film)', note: 'কোনো ঘটনা বা সময়কাল চলাকালীন।' },
        { formula: 'by = not later than · until = up to (continuing)', note: 'by মানে -এর মধ্যে; until মানে টানা পর্যন্ত।' },
      ],
      examples: [
        ex('আমি ২০১৫ থেকে তাকে চিনি।', 'I have known him since 2015.', 'নির্দিষ্ট সাল — since।'),
        ex('আমি দশ বছর ধরে তাকে চিনি।', 'I have known him for ten years.', 'দৈর্ঘ্য — for।'),
        ex('সিনেমার সময় সে ঘুমিয়ে পড়েছিল।', 'He fell asleep during the film.', 'ঘটনা চলাকালীন — during।'),
        ex('শুক্রবারের মধ্যে ফর্মটা জমা দাও।', 'Submit the form by Friday.', '-এর মধ্যে — by।'),
        ex('আমি রাত দশটা পর্যন্ত অপেক্ষা করলাম।', 'I waited until ten at night.', 'পর্যন্ত টানা — until।'),
        ex('তুমি না আসা পর্যন্ত আমি যাব না।', 'I won\'t leave until you come.', 'না-বাচকে until।'),
      ],
      translate: [
        { bn: 'সকাল থেকে বৃষ্টি হচ্ছে।', en: 'It has been raining since morning.', note: 'শুরুর মুহূর্ত — since।' },
        { bn: 'আমি দুই ঘণ্টা ধরে পড়ছি।', en: 'I have been studying for two hours.', note: 'দৈর্ঘ্য — for।' },
        { bn: 'ছুটিতে আমরা দার্জিলিং গিয়েছিলাম।', en: 'We went to Darjeeling during the holidays.' },
        { bn: 'কালকের মধ্যে রিপোর্টটা শেষ করো।', en: 'Finish the report by tomorrow.' },
      ],
      rightWrong: [
        { wrong: 'I have lived here since five years.', right: 'I have lived here for five years.', why: 'সময়ের দৈর্ঘ্য — for।' },
        { wrong: 'She has been ill for Monday.', right: 'She has been ill since Monday.', why: 'নির্দিষ্ট দিন — since।' },
        { wrong: 'You must pay the fee until 10th June.', right: 'You must pay the fee by 10th June.', why: 'শেষ সীমা (-এর মধ্যে) — by।' },
      ],
      mistakes: [
        { title: '"ধরে" বোঝাতে since', body: '**since two years, since three hours** — ভুল। সংখ্যা + সময়ের একক মানে দৈর্ঘ্য: **for two years, for three hours**।' },
        { title: 'শেষ সীমায় until', body: '"সোমবারের মধ্যে জমা দাও" — **submit until Monday** ভুল; until মানে টানা চলা। শেষ সীমা বোঝাতে **by Monday**।' },
      ],
      realLife: 'বিজ্ঞপ্তিতে: **"Applications must reach the office by 30th June."** দোকানে: **"The shop is open until 9 p.m."** ইন্টারভিউয়ে: **"I have been preparing for WBCS for two years."**',
      revision: [
        'since + নির্দিষ্ট সময় (since 2015); for + দৈর্ঘ্য (for ten years)।',
        'during + ঘটনা: during the war, during the match।',
        'by = -এর মধ্যে (শেষ সীমা); until = পর্যন্ত (টানা)।',
        'না-বাচকে until: I won\'t leave until you come।',
      ],
      items: [
        q('mcq', 1, 'prep.time_detail', { prompt: { en: 'I have lived in Howrah ___ 2018.', bn: '"২০১৮ থেকে" — ঠিকটা বাছো।' }, options: ['for', 'since', 'during'], answer: 1, whyWrong: ['for-এর পরে দৈর্ঘ্য বসে।', null, 'during-এর পরে ঘটনা বসে।'] }, '2018 হলো শুরুর নির্দিষ্ট সময়, সেখান থেকে এখনও চলছে, তাই **since**। যেমন: I have known him since June.'),
        q('mcq', 1, 'prep.time_detail', { prompt: { en: 'She has worked here ___ six months.', bn: '"ছ\'মাস ধরে" — ঠিকটা বাছো।' }, options: ['since', 'for', 'by'], answer: 1, whyWrong: ['since-এর পরে নির্দিষ্ট মুহূর্ত বসে।', null, 'by মানে -এর মধ্যে।'] }, 'six months হলো কতক্ষণ ধরে, অর্থাৎ সময়ের দৈর্ঘ্য, তাই **for**। বাংলার \'থেকে\' ভেবে since বসিও না। যেমন: He has waited for two hours.'),
        q('mcq', 2, 'prep.time_detail', { prompt: { en: 'Nobody talked ___ the exam.', bn: '"পরীক্ষা চলাকালীন কেউ কথা বলেনি।"' }, options: ['for', 'during', 'since'], answer: 1, whyWrong: ['for-এর পরে দৈর্ঘ্য বসে।', null, 'since মানে থেকে।'] }, 'the exam একটা ঘটনা, আর সেটা চলার সময় বোঝাতে **during**। যেমন: She slept during the class.'),
        q('mcq', 2, 'prep.time_detail', { prompt: { en: 'Please return the book ___ Saturday.', bn: '"শনিবারের মধ্যে বইটা ফেরত দাও।"' }, options: ['until', 'by', 'since'], answer: 1, whyWrong: ['until মানে টানা পর্যন্ত।', null, 'since মানে থেকে।'] }, 'শনিবার হলো শেষ সীমা; তার আগে যেকোনো সময়ে একবার ফেরত দিলেই হবে, তাই **by**। যেমন: Pay the bill by Friday.'),
        q('mcq', 3, 'prep.time_detail', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I will wait here by you return.', 'I will wait here until you return.', 'I will wait here since you return.'], answer: 1, whyWrong: ['অপেক্ষা টানা চলবে — until।', null, 'since মানে থেকে।'] }, 'তুমি না ফেরা পর্যন্ত অপেক্ষা টানা চলবে, তাই **until**। যেমন: Stay here until the rain stops.'),
        q('fill', 1, 'prep.time_detail', { prompt: { en: 'It has been raining ___ morning.', bn: '"সকাল থেকে বৃষ্টি হচ্ছে।"' }, accept: ['since'], options: ['since', 'for'] }, 'morning হলো বৃষ্টি শুরুর সময়, আর এখনও পড়ছে, তাই **since**। যেমন: He has been here since noon.'),
        q('fill', 2, 'prep.time_detail', { prompt: { en: 'We stayed in Puri ___ a week.', bn: '"আমরা এক সপ্তাহ পুরীতে ছিলাম।"' }, accept: ['for'], options: ['for', 'during'] }, 'a week হলো কতদিন ছিলাম, অর্থাৎ সময়ের দৈর্ঘ্য, তাই **for**। যেমন: She stayed there for three days.'),
        q('fill', 3, 'prep.time_detail', { prompt: { en: 'The office stays open ___ 6 p.m.', bn: '"অফিস সন্ধে ছ\'টা পর্যন্ত খোলা থাকে।"' }, accept: ['until', 'till'], options: ['until', 'by'] }, '6 p.m. পর্যন্ত অফিস টানা খোলা থাকে, তাই **until** (বা till)। যেমন: He slept until nine.'),
        q('error', 2, 'prep.time_detail', { prompt: TAP, segments: ['My uncle has been', 'in hospital', 'since three days.'], wrong: 2, fix: 'for three days.' }, 'three days হলো সময়ের দৈর্ঘ্য, শুরুর মুহূর্ত নয়, তাই since নয়, **for three days**। যেমন: I have had fever for two days.'),
        q('error', 3, 'prep.time_detail', { prompt: TAP, segments: ['All candidates must', 'submit the form', 'until 15th May.'], wrong: 2, fix: 'by 15th May.' }, 'ফর্ম একবার জমা দিতে হবে, শেষ তারিখের মধ্যে, তাই **by**; until টানা চলা কাজে বসে। যেমন: Reach the office by ten.'),
        q('correct', 2, 'prep.time_detail', { prompt: { en: 'She has been ill for Monday.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She has been ill since Monday.'] }, 'Monday হলো অসুখ শুরুর নির্দিষ্ট দিন, তাই for নয়, **since**। যেমন: The shop has been closed since Sunday.'),
        q('translate', 2, 'prep.time_detail', { prompt: { bn: 'কালকের মধ্যে রিপোর্টটা শেষ করো।' }, accept: ['Finish the report by tomorrow.', 'Complete the report by tomorrow.', 'Please finish the report by tomorrow.'] }, '\'কালকের মধ্যে\' মানে শেষ সীমা কাল, তাই **by** tomorrow। যেমন: Send the letter by Monday.'),
        q('translate', 3, 'prep.time_detail', { prompt: { bn: 'সিনেমার সময় সে ঘুমিয়ে পড়েছিল।' }, accept: ['He fell asleep during the film.', 'She fell asleep during the film.', 'He fell asleep during the movie.', 'She fell asleep during the movie.', 'He slept during the film.', 'She slept during the film.'] }, 'the film বা movie একটা ঘটনা, সেটা চলার সময়ে কিছু হলে **during**। যেমন: His phone rang during the meeting.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Between / among, beside / besides', bn: 'Between বনাম among, beside বনাম besides' },
      minutes: 12,
      concepts: ['prep.between_among_beside'],
      learn: 'বাংলায় "মধ্যে" একটাই শব্দ, ইংরেজিতে দুটো: **between** (দুজন বা দুটো জিনিসের মধ্যে) আর **among** (তিন বা তার বেশির মধ্যে, দলের মধ্যে)। আর একটা s-এর তফাতে **beside** (পাশে) আর **besides** (তা ছাড়াও) — মানে পুরো আলাদা।',
      why: '"Divide the sweets **between** the five children" — ভুল, হবে **among**। "**Beside** English, he knows French" — ভুল, হবে **Besides**। দুটোই পরীক্ষার পুরোনো আর পছন্দের ফাঁদ।',
      concept: `"আমি **রাম আর শ্যামের মধ্যে** বসলাম" — দুজন → **between** Ram and Shyam।
"আমি **বন্ধুদের মধ্যে** বসলাম" — দল → **among** my friends।

"সে **আমার পাশে** বসল" → **beside** me।
"ইংরেজি **ছাড়াও** সে ফরাসি জানে" → **Besides** English, he knows French।`,
      explain: `**between বনাম among:**

| শব্দ | কখন | উদাহরণ |
|---|---|---|
| **between** | দুই জনের / দুটো জিনিসের মধ্যে | between you and me, between Kolkata and Howrah |
| **between** | আলাদা আলাদা নাম ধরে বললে (তিনটেও) | a treaty between India, Nepal and Bhutan |
| **among** | তিন বা বেশি, দল বা ভিড়ের মধ্যে | among the students, among the trees |

**between … and:** between-এর সঙ্গে **and**, to নয়: between 5 **and** 6 o'clock (✗ between 5 to 6)।
**between-এর পরে সর্বনাম কর্মকারকে:** between you and **me** (✗ between you and I)।

**beside বনাম besides:**

| শব্দ | মানে | উদাহরণ |
|---|---|---|
| **beside** | পাশে | Sit **beside** me. The temple is **beside** the river. |
| **besides** | ছাড়াও, এর ওপরে | **Besides** Bengali, she speaks Hindi. |
| **besides** (adverb) | তাছাড়া | It's late. **Besides**, I'm tired. |

**except বনাম besides:** except = বাদ দিয়ে; besides = যোগ করে।
- Everyone came **except** Raju. (রাজু আসেনি)
- **Besides** Raju, five others came. (রাজুও এসেছিল, আরও পাঁচজন)

**কৌশল:** "মধ্যে"-র আগে কতজন গোনো — দুই হলে between, দল হলে among। "পাশে" হলে s ছাড়া beside, "ছাড়াও" হলে s সহ besides।

**অনুবাদের সময়:** "আমাদের দুজনের মধ্যে" = between us two; "গ্রামবাসীদের মধ্যে" = among the villagers; "নদীর পাশে" = beside the river; "এ ছাড়াও" = besides this।

**পরীক্ষার ফাঁদ:** প্রশ্নে "divide", "distribute", "share" দেখলে খেয়াল করো কতজনের মধ্যে ভাগ হচ্ছে। দুজন হলে between, তিন বা তার বেশি হলে among। আর বাক্যের শুরুতে Beside দেখলে প্রায় সবসময় সেটাই ভুল — ঠিক হবে Besides, কারণ শুরুতে সাধারণত "ছাড়াও" বোঝানো হয়।`,
      rules: [
        { formula: 'between two (… and …) · among three or more', note: 'দুজনের মধ্যে between, দলের মধ্যে among।' },
        { formula: 'beside = next to · besides = in addition to', note: 'beside পাশে; besides ছাড়াও।' },
      ],
      examples: [
        ex('আমি রাম আর শ্যামের মধ্যে বসলাম।', 'I sat between Ram and Shyam.', 'দুজন — between।'),
        ex('মিষ্টিগুলো বাচ্চাদের মধ্যে ভাগ করে দাও।', 'Divide the sweets among the children.', 'দল — among।'),
        ex('কথাটা শুধু তোমার আর আমার মধ্যে থাকুক।', 'Keep this between you and me.', 'দুজন, আর preposition-এর পরে me — between you and me।'),
        ex('মন্দিরটা নদীর পাশে।', 'The temple is beside the river.', 'পাশে — beside।'),
        ex('বাংলা ছাড়াও সে হিন্দি বলে।', 'Besides Bengali, she speaks Hindi.', 'ছাড়াও — besides।'),
        ex('রাজু ছাড়া সবাই এসেছিল।', 'Everyone came except Raju.', 'বাদ দিয়ে — except।'),
      ],
      translate: [
        { bn: 'দোকানটা ব্যাংক আর পোস্ট অফিসের মধ্যে।', en: 'The shop is between the bank and the post office.', note: 'দুটো জায়গা — between।' },
        { bn: 'সে ছাত্রদের মধ্যে সবচেয়ে লম্বা।', en: 'He is the tallest among the students.', note: 'দল — among।' },
        { bn: 'আমার পাশে বসো।', en: 'Sit beside me.' },
        { bn: 'ক্রিকেট ছাড়াও সে ফুটবল খেলে।', en: 'Besides cricket, he plays football.' },
      ],
      rightWrong: [
        { wrong: 'Divide the money between the five brothers.', right: 'Divide the money among the five brothers.', why: 'পাঁচজনের দল — among।' },
        { wrong: 'Beside English, he knows French.', right: 'Besides English, he knows French.', why: 'ছাড়াও — besides।' },
        { wrong: 'This is between you and I.', right: 'This is between you and me.', why: 'preposition-এর পরে কর্মকারক me।' },
      ],
      mistakes: [
        { title: 'অনেকের মধ্যে between', body: '"পাঁচজনের মধ্যে", "গ্রামবাসীদের মধ্যে" — দল বোঝালে **among**। between শুধু দুজনের বা নাম ধরে আলাদা করে বলা জিনিসের মধ্যে।' },
        { title: 'beside আর besides গুলিয়ে ফেলা', body: 'একটা s-এ মানে বদলে যায়: **beside** = পাশে, **besides** = ছাড়াও। "Besides me" মানে "আমি ছাড়াও", "beside me" মানে "আমার পাশে"।' },
      ],
      realLife: 'ঠিকানা বোঝাতে: **"My house is between the school and the temple."** ইন্টারভিউয়ে: **"Besides Bengali and English, I can speak Hindi."** সভায়: **"There was a lot of excitement among the students."**',
      revision: [
        'between = দুজনের মধ্যে (between … and …); among = দলের মধ্যে।',
        'between you and me — I নয়।',
        'beside = পাশে; besides = ছাড়াও।',
        'except = বাদ দিয়ে; besides = যোগ করে।',
      ],
      items: [
        q('mcq', 1, 'prep.between_among_beside', { prompt: { en: 'The ball is ___ the two chairs.', bn: '"বলটা দুটো চেয়ারের মাঝখানে।"' }, options: ['among', 'between', 'beside'], answer: 1, whyWrong: ['দুটো জিনিস — between।', null, 'beside মানে পাশে।'] }, 'দুটো চেয়ার, আর বল তাদের মাঝখানে, তাই **between**। যেমন: I sat between Ram and Shyam.'),
        q('mcq', 1, 'prep.between_among_beside', { prompt: { en: 'Sit ___ me.', bn: '"আমার পাশে বসো।"' }, options: ['beside', 'besides', 'between'], answer: 0, whyWrong: [null, 'besides মানে ছাড়াও।', 'between-এর জন্য দুজন লাগে।'] }, '\'পাশে\' মানে **beside**; শেষে s দিলে besides মানে হয়ে যায় \'ছাড়াও\'। যেমন: The dog sat beside him.'),
        q('mcq', 2, 'prep.between_among_beside', { prompt: { en: 'The prize money was shared ___ the ten players.', bn: '"পুরস্কারের টাকা দশজন খেলোয়াড়ের মধ্যে ভাগ হল।"' }, options: ['between', 'among', 'beside'], answer: 1, whyWrong: ['দশজনের দল — among।', null, 'beside মানে পাশে।'] }, 'the ten players-কে একটা দল হিসেবে ধরা হচ্ছে, তাই সাধারণত **among**। যেমন: The sweets were shared among the children.'),
        q('mcq', 2, 'prep.between_among_beside', { prompt: { en: '___ Bengali, she speaks Odia.', bn: '"বাংলা ছাড়াও সে ওড়িয়া বলে।"' }, options: ['Beside', 'Besides', 'Except'], answer: 1, whyWrong: ['Beside মানে পাশে।', null, 'Except মানে বাদ দিয়ে।'] }, 'বাংলার সঙ্গে ওড়িয়াও জানে, অর্থাৎ \'ছাড়াও\', তাই **Besides**। যেমন: Besides tea, we had sweets.'),
        q('mcq', 3, 'prep.between_among_beside', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Keep this between you and I.', 'Keep this between you and me.', 'Keep this among you and me.'], answer: 1, whyWrong: ['preposition-এর পরে me।', null, 'দুজন — between।'] }, 'দুজন, আর preposition-এর পরে me — between you and me।'),
        q('mcq', 3, 'prep.between_among_beside', { prompt: { bn: '"রাজু ছাড়া সবাই পাশ করেছে" (রাজু পাশ করেনি) — কোনটি ঠিক?' }, options: ['Everyone passed besides Raju.', 'Everyone passed except Raju.', 'Everyone passed beside Raju.'], answer: 1, whyWrong: ['besides মানে রাজুও পাশ করেছে।', null, 'beside মানে পাশে।'] }, 'রাজুকে বাদ দেওয়া হচ্ছে, তাই **except**; besides দিলে রাজুও পাশ করেছে বোঝাত। যেমন: All came except Mina.'),
        q('fill', 1, 'prep.between_among_beside', { prompt: { en: 'The shop is open ___ 9 and 5.', bn: '"দোকান ৯টা থেকে ৫টার মধ্যে খোলা।"' }, accept: ['between'] }, 'দুটো সময় and দিয়ে জোড়া আছে (9 and 5), তাদের মাঝের সময় বোঝাতে **between**। যেমন: Call me between two and three.'),
        q('fill', 2, 'prep.between_among_beside', { prompt: { en: 'He was happy to be ___ his old friends.', bn: '"পুরোনো বন্ধুদের মধ্যে থেকে সে খুশি ছিল।"' }, accept: ['among', 'amongst', 'with'] }, 'his old friends একটা দল, সে তাদের ভিড়ের একজন, তাই **among**। যেমন: She felt safe among her people.'),
        q('error', 2, 'prep.between_among_beside', { prompt: TAP, segments: ['Beside Hindi,', 'my sister', 'knows Urdu.'], wrong: 0, fix: 'Besides Hindi,' }, 'হিন্দির সঙ্গে উর্দুও জানে, অর্থাৎ \'ছাড়াও\', তাই **Besides**; Beside মানে পাশে। যেমন: Besides rice, he grows wheat.'),
        q('error', 3, 'prep.between_among_beside', { prompt: TAP, segments: ['The land was divided', 'between', 'the six villagers.'], wrong: 1, fix: 'among' }, 'ছ\'জন গ্রামবাসীকে একটা দল ধরলে সাধারণত **among** বসে; between সাধারণত দুজনের বেলায়। যেমন: The work was divided among the workers.'),
        q('correct', 2, 'prep.between_among_beside', { prompt: { en: 'Divide the money between the five brothers.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Divide the money among the five brothers.', 'Divide the money amongst the five brothers.'] }, 'the five brothers দুজনের বেশি, দল হিসেবে ভাগ হচ্ছে, তাই সাধারণত **among**। যেমন: Share these books among the students.'),
        q('translate', 2, 'prep.between_among_beside', { prompt: { bn: 'দোকানটা ব্যাংক আর পোস্ট অফিসের মধ্যে।' }, accept: ['The shop is between the bank and the post office.'] }, 'ব্যাংক আর পোস্ট অফিস দুটো জায়গা, তাদের মাঝে বোঝাতে **between** … and। যেমন: My house is between the school and the park.'),
        q('translate', 3, 'prep.between_among_beside', { prompt: { bn: 'ক্রিকেট ছাড়াও সে ফুটবল খেলে।' }, accept: ['Besides cricket, he plays football.', 'Besides cricket, she plays football.', 'He plays football besides cricket.', 'She plays football besides cricket.'] }, 'ক্রিকেটের সঙ্গে ফুটবলও খেলে, তাই **besides** (ছাড়াও); except দিলে মানে হতো \'বাদে\'। যেমন: Besides singing, she dances.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Into, onto, across, through', bn: 'গতির preposition: into, onto, across, through' },
      minutes: 12,
      concepts: ['prep.movement'],
      learn: 'in / on বলে কোথায় **আছে**; **into / onto** বলে কোথায় **ঢুকছে বা উঠছে** (গতি)। **across** — এক পাশ থেকে অন্য পাশে, ওপর দিয়ে (নদী, রাস্তা)। **through** — ভেতর দিয়ে, এক মুখ থেকে অন্য মুখে (সুড়ঙ্গ, জঙ্গল, জানলা)।',
      why: '"He jumped **in** the river" আর "He jumped **into** the river" — প্রথমটা মানে নদীর মধ্যে থেকেই লাফাল! "We walked **through** the road" — ভুল, হবে **across**। ঘটনা বর্ণনা আর অনুবাদে গতির preposition ঠিক না হলে ছবিটা ভুল দাঁড়ায়।',
      concept: `বাংলায় "ঘরে আছে" আর "ঘরে ঢুকল" — দুটোতেই "-এ"। ইংরেজিতে আলাদা:
- The cat is **in** the room. (আছে — স্থির)
- The cat ran **into** the room. (ঢুকল — গতি)

"রাস্তা **পার হয়ে**" → **across** the road (ওপর দিয়ে)।
"জঙ্গলের **ভেতর দিয়ে**" → **through** the forest (ভেতর দিয়ে)।`,
      explain: `**স্থির বনাম গতি:**

| স্থির (কোথায় আছে) | গতি (কোথায় যাচ্ছে) |
|---|---|
| in — The money is **in** the bag. | **into** — Put the money **into** the bag. |
| on — The cat is **on** the roof. | **onto** — The cat jumped **onto** the roof. |

**into-র বিপরীত out of:** He came **out of** the room।

**across বনাম through:**

| শব্দ | ছবি | উদাহরণ |
|---|---|---|
| **across** | সমতলের ওপর দিয়ে এপার থেকে ওপার | walk **across** the road, swim **across** the river, a bridge **across** the Ganga |
| **through** | কোনো কিছুর ভেতর দিয়ে (চারপাশে ঘেরা) | walk **through** the forest, a train **through** a tunnel, look **through** the window |

**আরও কয়েকটা:**
- **along** — ধার বরাবর: walk **along** the river bank
- **over** — ওপর দিয়ে (ছুঁয়ে বা না ছুঁয়ে): jump **over** the wall
- **towards** — দিকে: He ran **towards** me.

**put, jump, fall, throw, get + into / onto:** এই ক্রিয়াগুলোতে গতি থাকে, তাই into / onto স্বাভাবিক। তবে sit / stand / live-এর সঙ্গে in / on।

**কৌশল:** জিনিসটা কি এক জায়গা থেকে **ভেতরে বা ওপরে চলে যাচ্ছে**? তাহলে into / onto। পার হচ্ছে — খোলা জায়গার ওপর দিয়ে হলে across, ঘেরা জিনিসের ভেতর দিয়ে হলে through।

**অনুবাদের সময়:** "ঢুকল, ফেলল, ঝাঁপ দিল" — into; "উঠে পড়ল" — onto; "পার হল" — across; "ভেতর দিয়ে গেল, ফাঁক দিয়ে দেখল" — through।`,
      rules: [
        { formula: 'in / on = position · into / onto = movement', note: 'in, on মানে আছে; into, onto মানে ঢুকছে বা উঠছে।' },
        { formula: 'across = over a surface · through = inside something', note: 'across ওপর দিয়ে পার; through ভেতর দিয়ে।' },
      ],
      examples: [
        ex('বেড়ালটা ঘরে ঢুকে পড়ল।', 'The cat ran into the room.', 'ঢুকল — into।'),
        ex('সে টাকাটা ব্যাগে রাখল।', 'He put the money into the bag.', 'রাখার গতি — into।'),
        ex('বাঁদরটা ছাদে লাফিয়ে উঠল।', 'The monkey jumped onto the roof.', 'উঠল — onto।'),
        ex('আমরা রাস্তা পার হলাম।', 'We walked across the road.', 'ওপর দিয়ে পার — across।'),
        ex('ট্রেনটা সুড়ঙ্গের ভেতর দিয়ে গেল।', 'The train went through the tunnel.', 'ভেতর দিয়ে — through।'),
        ex('সে জানলা দিয়ে বাইরে তাকাল।', 'She looked out through the window.', 'ফাঁক দিয়ে — through।'),
      ],
      translate: [
        { bn: 'ছেলেটা পুকুরে ঝাঁপ দিল।', en: 'The boy jumped into the pond.', note: 'ঝাঁপ — into।' },
        { bn: 'সে সাঁতরে নদী পার হল।', en: 'He swam across the river.', note: 'ওপর দিয়ে পার — across।' },
        { bn: 'আমরা জঙ্গলের ভেতর দিয়ে হাঁটলাম।', en: 'We walked through the forest.' },
        { bn: 'সে ঘর থেকে বেরিয়ে এল।', en: 'He came out of the room.' },
      ],
      rightWrong: [
        { wrong: 'He jumped in the river to save the child.', right: 'He jumped into the river to save the child.', why: 'নদীতে ঝাঁপ — গতি, তাই into।' },
        { wrong: 'The old man walked through the road.', right: 'The old man walked across the road.', why: 'রাস্তা খোলা — ওপর দিয়ে পার, across।' },
        { wrong: 'Pour the milk in to the glass.', right: 'Pour the milk into the glass.', why: 'into এক শব্দে।' },
      ],
      mistakes: [
        { title: 'গতিতে in বা on', body: '**fell in the well, jumped on the bus** (চলন্ত বাসে উঠল বোঝাতে) — গতি বোঝালে **into the well, onto the bus**। "আছে" বোঝালে শুধু in / on।' },
        { title: 'across আর through গুলিয়ে ফেলা', body: 'রাস্তা, নদী, মাঠ — খোলা, তাই **across**। সুড়ঙ্গ, জঙ্গল, ভিড়, জানলা — ঘেরা, তাই **through**।' },
      ],
      realLife: 'পথনির্দেশে: **"Go across the bridge and then walk through the market."** খবরে: **"A car fell into the canal."** ফোনে: **"I am getting into the train now."**',
      revision: [
        'in / on = আছে; into / onto = ঢুকছে / উঠছে।',
        'into-র বিপরীত out of।',
        'across = খোলা জায়গার ওপর দিয়ে পার (রাস্তা, নদী)।',
        'through = ঘেরা জিনিসের ভেতর দিয়ে (সুড়ঙ্গ, জঙ্গল, জানলা)।',
      ],
      items: [
        q('mcq', 1, 'prep.movement', { prompt: { en: 'The boy jumped ___ the pool.', bn: '"ছেলেটা পুলে ঝাঁপ দিল।"' }, options: ['into', 'in', 'across'], answer: 0, whyWrong: [null, 'ঝাঁপ দেওয়া গতি — into।', 'across মানে পার হওয়া।'] }, 'বাইরে থেকে পুলের ভেতরে যাওয়া, অর্থাৎ গতি, তাই **into**। যেমন: The frog jumped into the well.'),
        q('mcq', 1, 'prep.movement', { prompt: { en: 'We walked ___ the bridge.', bn: '"আমরা সেতু পার হলাম।"' }, options: ['through', 'across', 'into'], answer: 1, whyWrong: ['সেতু ঘেরা নয়।', null, 'into মানে ঢোকা।'] }, 'সেতুর এক মাথা থেকে ওপর দিয়ে অন্য মাথায় যাওয়া, তাই **across**। যেমন: He ran across the road.'),
        q('mcq', 2, 'prep.movement', { prompt: { en: 'The train passed ___ a long tunnel.', bn: '"ট্রেনটা একটা লম্বা সুড়ঙ্গের ভেতর দিয়ে গেল।"' }, options: ['across', 'through', 'onto'], answer: 1, whyWrong: ['সুড়ঙ্গ ঘেরা — through।', null, 'onto মানে ওপরে ওঠা।'] }, 'সুড়ঙ্গ চারদিকে ঘেরা; এক দিক দিয়ে ঢুকে অন্য দিকে বেরোনো মানে **through**। যেমন: Water flows through the pipe.'),
        q('mcq', 2, 'prep.movement', { prompt: { en: 'The cat jumped ___ the table.', bn: '"বেড়ালটা টেবিলের ওপর লাফিয়ে উঠল।"' }, options: ['onto', 'into', 'through'], answer: 0, whyWrong: [null, 'into মানে ভেতরে।', 'through মানে ভেতর দিয়ে।'] }, 'বেড়াল নিচ থেকে লাফিয়ে টেবিলের ওপরে উঠল, তাই **onto**। যেমন: The monkey jumped onto the roof.'),
        q('mcq', 3, 'prep.movement', { prompt: { bn: 'কোন বাক্যে গতি বোঝাচ্ছে?' }, options: ['The keys are in the drawer.', 'She put the keys into the drawer.', 'The keys are on the table.'], answer: 1, whyWrong: ['আছে — স্থির।', null, 'আছে — স্থির।'] }, 'put ক্রিয়ায় চাবি বাইরে থেকে ড্রয়ারের ভেতরে যাচ্ছে, তাই **into** গতি বোঝায়। যেমন: He poured milk into the cup.'),
        q('fill', 1, 'prep.movement', { prompt: { en: 'He came out ___ the room.', bn: '"সে ঘর থেকে বেরিয়ে এল।"' }, accept: ['of'] }, 'ভেতর থেকে বাইরে আসা বোঝাতে **out of**, তাই out-এর পরে of। যেমন: She took a pen out of the bag.'),
        q('fill', 2, 'prep.movement', { prompt: { en: 'She looked ___ the window.', bn: '"সে জানলা দিয়ে তাকাল।"' }, accept: ['through', 'out of'], options: ['through', 'across'] }, 'জানলার ফাঁক দিয়ে দেখা, তাই **through** (বা out of) the window। যেমন: Light came through the glass.'),
        q('error', 2, 'prep.movement', { prompt: TAP, segments: ['She poured', 'the milk on', 'the glass.'], wrong: 1, fix: 'the milk into' }, 'দুধ গ্লাসের বাইরে থেকে ভেতরে যাচ্ছে, তাই **into**; on মানে গ্লাসের ওপরে। যেমন: Put the coins into the box.'),
        q('error', 3, 'prep.movement', { prompt: TAP, segments: ['She swam', 'into the river', 'to the other bank.'], wrong: 1, fix: 'across the river' }, 'এপার থেকে ওপারে যাওয়া বোঝাতে **across**; into মানে ভেতরে ঢোকা। যেমন: We walked across the bridge.'),
        q('order', 2, 'prep.movement', { prompt: { bn: 'সাজাও: "আমরা জঙ্গলের ভেতর দিয়ে হাঁটলাম।"' }, answer: ['We', 'walked', 'through', 'the', 'forest.'] }, 'কে (We) + কী করল (walked) + কোথা দিয়ে; জঙ্গলে গাছে ঘেরা বলে **through** the forest। যেমন: They drove through the city.'),
        q('correct', 2, 'prep.movement', { prompt: { en: 'The old man walked through the road.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The old man walked across the road.'] }, 'রাস্তার এপার থেকে ওপারে যাওয়া বোঝাতে **across**; through বসে ঘেরা জায়গার ভেতর দিয়ে গেলে। যেমন: She walked across the street.'),
        q('translate', 2, 'prep.movement', { prompt: { bn: 'সে সাঁতরে নদী পার হল।' }, accept: ['He swam across the river.', 'She swam across the river.'] }, 'নদীর এক পাড় থেকে অন্য পাড়ে যাওয়া, তাই **across**; \'সাঁতরে\' বোঝাতে swam। যেমন: They rowed across the lake.'),
        q('translate', 3, 'prep.movement', { prompt: { bn: 'ছেলেটা পুকুরে ঝাঁপ দিল।' }, accept: ['The boy jumped into the pond.', 'The boy dived into the pond.'] }, 'বাইরে থেকে পুকুরের ভেতরে ঝাঁপ, অর্থাৎ গতি, তাই **into** the pond। যেমন: He dived into the river.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'By / with, about / of / for', bn: 'By বনাম with, আর about, of, for' },
      minutes: 12,
      concepts: ['prep.by_with_about'],
      learn: 'বাংলার "দিয়ে" ইংরেজিতে দুই রকম: **by** — কে করেছে (কর্তা) বা কোন মাধ্যমে (by bus, by post); **with** — কোন যন্ত্র দিয়ে (with a knife, with a pen)। আর "সম্পর্কে / -এর / -এর জন্য" বোঝাতে **about, of, for**।',
      why: '"The letter was written **with** Ravi" — ভুল (কর্তা — by)। "He cut the bread **by** a knife" — ভুল (যন্ত্র — with)। Voice change-এ by আর with-এর প্রশ্ন বাঁধা। আর "discuss about" (ভুল!) — পরীক্ষার বহু পুরোনো ফাঁদ।',
      concept: `বাংলায় "রবি **দিয়ে** লেখানো" বা "ছুরি **দিয়ে** কাটা" — একই "দিয়ে"।

ইংরেজিতে:
- **কে** করেছে → **by**: written **by** Ravi
- **কী দিয়ে** (হাতে ধরা যন্ত্র) → **with**: cut **with** a knife
- **কীসে চড়ে / কোন পথে** → **by**: **by** train, **by** email (a / the ছাড়া)`,
      explain: `**by বনাম with:**

| শব্দ | কখন | উদাহরণ |
|---|---|---|
| **by** | কর্তা (passive-এ) | The book was written **by** Tagore. |
| **by** | যানবাহন / মাধ্যম (a / the ছাড়া) | **by** bus, **by** train, **by** post, **by** phone, **by** cheque |
| **with** | যন্ত্র / উপকরণ | He cut the cake **with** a knife. Write **with** a pen. |
| **with** | সঙ্গে | She came **with** her mother. |

**on foot:** হেঁটে — **on foot** (✗ by foot)।
**a / the থাকলে by নয়:** **by** car, কিন্তু **in my car**; **by** bus, কিন্তু **on the 8 o'clock bus**।

**passive-এ দুটোই আসতে পারে:**
- The window was broken **by** a boy **with** a stone. (কর্তা boy, যন্ত্র stone)

**about / of / for:**

| শব্দ | মানে | উদাহরণ |
|---|---|---|
| **about** | সম্পর্কে, বিষয়ে | a book **about** history, talk **about** the match |
| **of** | -এর (অংশ, অধিকার, উপাদান) | the capital **of** India, a cup **of** tea |
| **for** | -এর জন্য (উদ্দেশ্য, সুবিধা) | a gift **for** you, ready **for** the exam |

**discuss, mention, describe, enter — এদের পরে preposition নেই:**
- ✓ We **discussed the problem**. (✗ discussed about)
- ✓ She **entered the room**. (✗ entered into the room)

**কৌশল:** "কে" করেছে প্রশ্নের উত্তর → by; "কী হাতে নিয়ে" → with। আর discuss দেখলেই about বাদ দাও।

**অনুবাদের সময়:** "রবীন্দ্রনাথের লেখা" = written by Tagore, "কলম দিয়ে লেখো" = write with a pen, "বাসে যাই" = go by bus, "হেঁটে যাই" = go on foot।

**Voice change-এ খেয়াল রাখো:** active থেকে passive করলে আগের কর্তা by-এর পরে চলে যায় — Ravi wrote the letter → The letter was written by Ravi। কিন্তু যন্ত্রটা with নিয়েই থাকে — He cut the tree with an axe → The tree was cut with an axe। পরীক্ষায় এই দুটো আলাদা করতে পারলে voice-এর প্রশ্নে নম্বর কাটবে না।

**মনে রাখার উপায়:** যে জিনিসটা হাতে তুলে ধরা যায় — কলম, ছুরি, লাঠি, চামচ — তার সঙ্গে with। যার ভেতরে চড়ে বা যে পথে কিছু যায় — বাস, ট্রেন, ডাক, ফোন — তার সঙ্গে by। আর যে মানুষ কাজটা করেছে, তার সঙ্গে সবসময় by।`,
      rules: [
        { formula: 'by + doer / transport (by Tagore, by bus) · with + tool (with a knife)', note: 'কর্তা ও যানবাহনে by; যন্ত্রে with।' },
        { formula: 'discuss / describe / enter + object (no about / into)', note: 'discuss, describe, enter-এর পরে সরাসরি কর্ম।' },
      ],
      examples: [
        ex('গীতাঞ্জলি রবীন্দ্রনাথের লেখা।', 'Gitanjali was written by Tagore.', 'কর্তা — by।'),
        ex('সে ছুরি দিয়ে কেকটা কাটল।', 'She cut the cake with a knife.', 'যন্ত্র — with।'),
        ex('আমি রোজ বাসে অফিস যাই।', 'I go to the office by bus every day.', 'যানবাহন — by, a ছাড়া।'),
        ex('সে হেঁটে স্কুলে যায়।', 'He goes to school on foot.', 'হেঁটে — on foot।'),
        ex('আমরা সমস্যাটা নিয়ে আলোচনা করলাম।', 'We discussed the problem.', 'discuss-এর পরে about নেই।'),
        ex('এটা তোমার জন্য একটা উপহার।', 'This is a gift for you.', 'উদ্দেশ্য — for।'),
      ],
      translate: [
        { bn: 'চিঠিটা ডাকে পাঠাও।', en: 'Send the letter by post.', note: 'মাধ্যম — by।' },
        { bn: 'পেনসিল দিয়ে লিখো না।', en: 'Do not write with a pencil.', note: 'যন্ত্র — with।' },
        { bn: 'সে ইতিহাস নিয়ে একটা বই পড়ছে।', en: 'He is reading a book about history.' },
        { bn: 'আমি তোমার জন্য অপেক্ষা করব।', en: 'I will wait for you.' },
      ],
      rightWrong: [
        { wrong: 'He killed the snake by a stick.', right: 'He killed the snake with a stick.', why: 'যন্ত্র — with।' },
        { wrong: 'We discussed about the plan.', right: 'We discussed the plan.', why: 'discuss-এর পরে about বসে না।' },
        { wrong: 'I came here by the bus.', right: 'I came here by bus.', why: 'by-এর পরে যানবাহনে the বসে না।' },
      ],
      mistakes: [
        { title: 'যন্ত্রে by', body: 'বাংলার "দিয়ে" থেকে **by a pen, by a knife** — ভুল। হাতে ধরা যন্ত্রে **with**: **with a pen, with a knife**। by থাকে কর্তা আর যানবাহনের জন্য।' },
        { title: 'discuss-এর পরে বাড়তি about', body: 'বাংলায় "বিষয়ে আলোচনা" থেকে **discuss about** লেখা হয়। discuss মানেই "নিয়ে আলোচনা করা" — **discuss the matter**। কিন্তু বিশেষ্যে চলে: **a discussion about** the matter।' },
      ],
      realLife: 'অফিসে: **"Let\'s discuss the budget tomorrow."** "**I will send the documents by email.**" আবেদনে: **"The form must be filled in with a black pen."**',
      revision: [
        'by = কর্তা (by Tagore) ও যানবাহন (by bus, a / the ছাড়া)।',
        'with = যন্ত্র (with a knife) ও সঙ্গে (with my mother)।',
        'হেঁটে = on foot।',
        'discuss, describe, enter — about / into ছাড়া।',
        'about = সম্পর্কে; of = -এর; for = -এর জন্য।',
      ],
      items: [
        q('mcq', 1, 'prep.by_with_about', { prompt: { en: 'He cut the paper ___ scissors.', bn: '"সে কাঁচি দিয়ে কাগজটা কাটল।"' }, options: ['by', 'with', 'of'], answer: 1, whyWrong: ['যন্ত্র — with।', null, 'of মানে -এর।'] }, 'scissors হলো কাটার হাতিয়ার, আর যা দিয়ে কাজ করা হয় তার আগে **with**। যেমন: She cut the cake with a knife.'),
        q('mcq', 1, 'prep.by_with_about', { prompt: { en: 'I usually go to college ___ train.', bn: '"আমি সাধারণত ট্রেনে কলেজ যাই।"' }, options: ['with', 'by', 'on'], answer: 1, whyWrong: ['with যন্ত্রের জন্য।', null, 'on-এর পরে the train লাগবে।'] }, 'train হলো যাতায়াতের যান; কিসে করে যাও বোঝাতে **by** train, মাঝে a বা the ছাড়া। যেমন: We went to Puri by car.'),
        q('mcq', 2, 'prep.by_with_about', { prompt: { en: 'The Ramayana was written ___ Valmiki.', bn: 'ঠিকটা বাছো।' }, options: ['with', 'by', 'from'], answer: 1, whyWrong: ['কর্তা — by।', null, 'from মানে থেকে।'] }, 'Valmiki হলেন যিনি লিখেছেন; was written-এর মতো বাক্যে কাজটা যে করেছে তার আগে **by**। যেমন: This song was sung by Lata.'),
        q('mcq', 2, 'prep.by_with_about', { prompt: { bn: '"আমি হেঁটে বাড়ি যাই" — কোনটি ঠিক?' }, options: ['I go home by foot.', 'I go home on foot.', 'I go home with foot.'], answer: 1, whyWrong: ['হেঁটে — on foot।', null, 'with foot চলে না।'] }, '\'হেঁটে\' বোঝাতে ইংরেজিতে সাধারণত **on foot** বলে; bus বা train-এর মতো by বসিও না। যেমন: We went to the temple on foot.'),
        q('mcq', 3, 'prep.by_with_about', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['We discussed about the matter.', 'We discussed the matter.', 'We discussed on the matter.'], answer: 1, whyWrong: ['discuss-এর পরে about নেই।', null, 'discuss-এর পরে on নেই।'] }, '**discuss** মানেই \'কোনো বিষয় নিয়ে আলোচনা করা\', তাই পরে সরাসরি the matter, about লাগে না। যেমন: They discussed the plan.'),
        q('mcq', 3, 'prep.by_with_about', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She entered into the classroom.', 'She entered the classroom.', 'She entered in the classroom.'], answer: 1, whyWrong: ['enter-এর পরে into নেই।', null, 'enter-এর পরে in নেই।'] }, '**enter** মানেই \'ভেতরে ঢোকা\', তাই ঘর বা জায়গার নাম সরাসরি বসে, into লাগে না। যেমন: He entered the office.'),
        q('fill', 1, 'prep.by_with_about', { prompt: { en: 'This gift is ___ you.', bn: '"এই উপহারটা তোমার জন্য।"' }, accept: ['for'] }, 'উপহারটা কার উদ্দেশ্যে, অর্থাৎ \'তোমার জন্য\' বোঝাতে **for**। যেমন: This letter is for my father.'),
        q('fill', 2, 'prep.by_with_about', { prompt: { en: 'Kolkata is the capital ___ West Bengal.', bn: '"কলকাতা পশ্চিমবঙ্গের রাজধানী।"' }, accept: ['of'] }, '\'পশ্চিমবঙ্গের রাজধানী\', এই \'র / এর\' সম্পর্ক বোঝাতে capital-এর পরে **of**। যেমন: Delhi is the capital of India.'),
        q('error', 2, 'prep.by_with_about', { prompt: TAP, segments: ['The farmer', 'killed the snake', 'by a stick.'], wrong: 2, fix: 'with a stick.' }, 'লাঠি হাতের হাতিয়ার, আর যা দিয়ে কাজ করা হয় তার আগে **with**; by নয়। যেমন: She wrote with a pencil.'),
        q('error', 3, 'prep.by_with_about', { prompt: TAP, segments: ['The officers', 'discussed about', 'the new rules.'], wrong: 1, fix: 'discussed' }, '**discuss**-এর মধ্যেই \'নিয়ে\' অর্থ আছে, তাই about বাদ: discussed the new rules। যেমন: We discussed the problem.'),
        q('correct', 2, 'prep.by_with_about', { prompt: { en: 'I came here by the bus.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I came here by bus.', 'I came here on the bus.'] }, 'কোন যানে এলে বোঝাতে **by bus**, মাঝে the বসে না; নির্দিষ্ট বাসটা বোঝালে on the bus। যেমন: He goes by train.'),
        q('translate', 2, 'prep.by_with_about', { prompt: { bn: 'চিঠিটা ডাকে পাঠাও।' }, accept: ['Send the letter by post.', 'Post the letter.', 'Send the letter by mail.'] }, '\'ডাকে\' মানে ডাকের মাধ্যমে, তাই **by post**; post শব্দটাকে ক্রিয়া করেও বলা যায়। যেমন: Send the form by email.'),
        q('translate', 3, 'prep.by_with_about', { prompt: { bn: 'গীতাঞ্জলি রবীন্দ্রনাথের লেখা।' }, accept: ['Gitanjali was written by Tagore.', 'Gitanjali was written by Rabindranath Tagore.', 'Gitanjali was written by Rabindranath.'] }, 'গীতাঞ্জলি যিনি লিখেছেন তিনি রবীন্দ্রনাথ; was written-এর পরে লেখকের আগে **by**। যেমন: The picture was drawn by Rima.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Verb + preposition and question endings', bn: 'ক্রিয়ার সঙ্গে preposition ও প্রশ্নের শেষে preposition' },
      minutes: 12,
      concepts: ['prep.end_of_question'],
      learn: 'কিছু ক্রিয়ার সঙ্গে একটা নির্দিষ্ট preposition জোড়া থাকে: **listen to, wait for, look at, depend on, belong to, ask for**। প্রশ্ন করলে এই preposition-টা ক্রিয়ার সঙ্গেই থাকে — প্রায়ই **বাক্যের শেষে**: "Who are you **waiting for**?"',
      why: '"I am listening music", "Wait me here" — বাংলা থেকে সরাসরি অনুবাদে preposition হারিয়ে যায়। আবার প্রশ্নে "What are you looking?" — at বাদ পড়ে মানে অসম্পূর্ণ। কথোপকথন আর error spotting দুই জায়গাতেই এগুলো সবচেয়ে বেশি চোখে পড়ে।',
      concept: `বাংলায় "গান **শুনছি**", "তোমার **জন্য** অপেক্ষা করছি", "ছবিটা **দেখো**" — কখনো বিভক্তি থাকে, কখনো থাকে না।

ইংরেজিতে ক্রিয়াটার সঙ্গে preposition বাঁধা: listen **to** music, wait **for** you, look **at** the picture।

প্রশ্নে কর্মটা প্রশ্নবাচক শব্দ হয়ে সামনে চলে যায়, preposition থেকে যায় পিছনে:
You are waiting **for** Rina → Who are you waiting **for**?`,
      explain: `**নিয়মিত জোড়া:**

| ক্রিয়া + preposition | মানে | উদাহরণ |
|---|---|---|
| listen **to** | শোনা | I listen **to** the radio. |
| wait **for** | অপেক্ষা করা | Wait **for** me. |
| look **at** | তাকানো | Look **at** the board. |
| look **for** | খোঁজা | I am looking **for** my keys. |
| depend **on** | নির্ভর করা | It depends **on** the weather. |
| belong **to** | কারও হওয়া | This bag belongs **to** Rina. |
| ask **for** | চাওয়া | He asked **for** water. |
| think **about / of** | ভাবা | I am thinking **about** the exam. |
| agree **with** (মানুষ) / **to** (প্রস্তাব) | একমত / রাজি | I agree **with** you. He agreed **to** the plan. |

**প্রশ্নের শেষে preposition:**
- You are listening **to** what? → What are you listening **to**?
- This book belongs **to** whom? → Who does this book belong **to**?
- Where are you **from**? What is it made **of**? What is this **for**?

ইংরেজিতে প্রশ্নের শেষে preposition রাখা একদম স্বাভাবিক, ভুল নয়। খুব আনুষ্ঠানিক লেখায় সামনেও বসে: **To whom** does this belong?

**hear / listen, see / look:** hear আর see-র পরে preposition নেই — I **heard** a noise; I **saw** him। listen আর look-এ লাগে।

**কৌশল:** নতুন ক্রিয়া শিখলে শুধু ক্রিয়াটা নয়, তার সঙ্গী preposition-সহ মুখস্থ করো — "wait for", "depend on"। প্রশ্ন বানানোর সময় সেই সঙ্গীকে বাক্যের শেষে রেখে দাও।

**অনুবাদের সময়:** "কার জন্য অপেক্ষা করছ?" — Who are you waiting for?; "কী খুঁজছ?" — What are you looking for?; "বইটা কার?" — Who does the book belong to? বাংলা প্রশ্নে "জন্য, দিকে" থাকুক বা না থাকুক, ইংরেজি ক্রিয়ার সঙ্গী preposition বাদ দেওয়া যাবে না।`,
      rules: [
        { formula: 'listen to · wait for · look at · depend on · belong to', note: 'এই ক্রিয়াগুলোর সঙ্গে নির্দিষ্ট preposition বাঁধা।' },
        { formula: 'Wh- question … verb + preposition? (Who are you waiting for?)', note: 'প্রশ্নে preposition ক্রিয়ার সঙ্গে শেষে থাকে।' },
      ],
      examples: [
        ex('আমি গান শুনছি।', 'I am listening to music.', 'listen to — এই জোড়াটা মুখস্থ রাখো।'),
        ex('এখানে আমার জন্য অপেক্ষা করো।', 'Wait for me here.', 'wait for — এই জোড়াটা মুখস্থ রাখো।'),
        ex('তুমি কী খুঁজছ?', 'What are you looking for?', 'প্রশ্নের শেষে for।'),
        ex('তুমি কার জন্য অপেক্ষা করছ?', 'Who are you waiting for?', 'প্রশ্নের শেষে for।'),
        ex('এই ব্যাগটা কার?', 'Who does this bag belong to?', 'belong to — শেষে to।'),
        ex('সবকিছু আবহাওয়ার ওপর নির্ভর করে।', 'Everything depends on the weather.', 'depend on — এই জোড়াটা মুখস্থ রাখো।'),
      ],
      translate: [
        { bn: 'বোর্ডের দিকে তাকাও।', en: 'Look at the board.', note: 'look at — এই জোড়াটা মুখস্থ রাখো।' },
        { bn: 'তুমি কী নিয়ে ভাবছ?', en: 'What are you thinking about?', note: 'প্রশ্নের শেষে about।' },
        { bn: 'তুমি কোথা থেকে এসেছ?', en: 'Where are you from?' },
        { bn: 'আমি তোমার সঙ্গে একমত।', en: 'I agree with you.' },
      ],
      rightWrong: [
        { wrong: 'I am listening music.', right: 'I am listening to music.', why: 'listen-এর সঙ্গে to লাগে।' },
        { wrong: 'Please wait me at the gate.', right: 'Please wait for me at the gate.', why: 'wait-এর সঙ্গে for লাগে।' },
        { wrong: 'What are you looking?', right: 'What are you looking at?', why: 'তাকানো — look at; প্রশ্নের শেষে at থাকবে।' },
      ],
      mistakes: [
        { title: 'সঙ্গী preposition বাদ দেওয়া', body: 'বাংলায় "গান শুনি", "আমাকে অপেক্ষা করো" — বিভক্তি নেই বলে **listen music, wait me** লেখা হয়। ইংরেজিতে **listen to music, wait for me**।' },
        { title: 'hear / see-তে preposition বসানো', body: '**heard to a noise, saw at him** — ভুল। hear, see-র পরে সরাসরি কর্ম: **heard a noise, saw him**। শুধু listen আর look-এ to / at।' },
      ],
      realLife: 'দোকানে: **"I am looking for a blue shirt."** ফোনে: **"Who are you talking to?"** পরিচয়ে: **"Where are you from?" — "I am from Bankura."**',
      revision: [
        'মুখস্থ রাখো: listen to, wait for, look at, look for, depend on, belong to, ask for।',
        'প্রশ্নে preposition শেষে: Who are you waiting for?',
        'hear, see — preposition ছাড়া; listen, look — to / at সহ।',
        'agree with (মানুষ), agree to (প্রস্তাব)।',
      ],
      items: [
        q('mcq', 1, 'prep.end_of_question', { prompt: { en: 'I like listening ___ old songs.', bn: 'ঠিকটা বাছো।' }, options: ['to', 'at', 'for'], answer: 0, whyWrong: [null, 'at বসে look-এর সঙ্গে।', 'for বসে wait-এর সঙ্গে।'] }, '**listen**-এর পরে যা শোনা হচ্ছে তার আগে **to** বসে। বাংলায় আলাদা শব্দ নেই বলে এটা বাদ পড়ে। যেমন: Listen to me.'),
        q('mcq', 1, 'prep.end_of_question', { prompt: { en: 'Please wait ___ me.', bn: '"আমার জন্য অপেক্ষা করো।"' }, options: ['to', 'for', 'on'], answer: 1, whyWrong: ['wait-এর সঙ্গে for।', null, 'wait on মানে পরিবেশন করা।'] }, '\'কারও জন্য অপেক্ষা করা\' মানে **wait for** someone। যেমন: We waited for the bus.'),
        q('mcq', 2, 'prep.end_of_question', { prompt: { en: 'What are you looking ___?', bn: '"তুমি কী খুঁজছ?"' }, options: ['at', 'for', 'to'], answer: 1, whyWrong: ['look at মানে তাকানো।', null, 'look to চলে না এখানে।'] }, '\'খোঁজা\' মানে **look for**; look at মানে কোনো কিছুর দিকে তাকানো। যেমন: I am looking for my keys.'),
        q('mcq', 2, 'prep.end_of_question', { prompt: { en: 'Success depends ___ hard work.', bn: '"সাফল্য পরিশ্রমের ওপর নির্ভর করে।"' }, options: ['of', 'on', 'in'], answer: 1, whyWrong: ['depend of চলে না।', null, 'depend in চলে না।'] }, '\'কোনো কিছুর ওপর নির্ভর করা\' মানে **depend on**। যেমন: The crop depends on rain.'),
        q('mcq', 3, 'prep.end_of_question', { prompt: { bn: '"তুমি কার সঙ্গে কথা বলছ?" — কোনটি ঠিক?' }, options: ['Who are you talking?', 'Who are you talking to?', 'Who to are you talking?'], answer: 1, whyWrong: ['talk-এর সঙ্গী to বাদ পড়েছে।', null, 'শব্দক্রম ভুল।'] }, 'কারও সঙ্গে কথা বলা হলো talk **to**; who দিয়ে প্রশ্নে to সাধারণত শেষে থেকে যায়। যেমন: Who are you writing to?'),
        q('mcq', 3, 'prep.end_of_question', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I heard to a strange sound.', 'I heard a strange sound.', 'I listened a strange sound.'], answer: 1, whyWrong: ['hear-এর পরে to নেই।', null, 'listen-এর পরে to লাগে।'] }, 'আওয়াজ আপনিই কানে এলে **hear**, আর তার পরে to লাগে না; মন দিয়ে শোনা হলো listen to। যেমন: I heard a loud noise.'),
        q('fill', 1, 'prep.end_of_question', { prompt: { en: 'Look ___ the blackboard.', bn: '"ব্ল্যাকবোর্ডের দিকে তাকাও।"' }, accept: ['at'] }, '\'কোনো দিকে তাকানো\' মানে **look at**। যেমন: She looked at the picture.'),
        q('fill', 2, 'prep.end_of_question', { prompt: { en: 'This pen belongs ___ my brother.', bn: '"এই কলমটা আমার ভাইয়ের।"' }, accept: ['to'] }, '\'কার জিনিস\' বোঝাতে **belong to**, তারপর মালিকের নাম। যেমন: This house belongs to my uncle.'),
        q('order', 2, 'prep.end_of_question', { prompt: { bn: 'সাজাও: "তুমি কার জন্য অপেক্ষা করছ?"' }, answer: ['Who', 'are', 'you', 'waiting', 'for?'] }, 'আগে **Who**, তারপর are you waiting; wait-এর সঙ্গী **for** প্রশ্নের শেষে থাকে। যেমন: What are you looking for?'),
        q('error', 2, 'prep.end_of_question', { prompt: TAP, segments: ['Please', 'wait me', 'near the gate.'], wrong: 1, fix: 'wait for me' }, '**wait**-এর পরে কার জন্য বলতে হলে **for** লাগবেই: wait for me। যেমন: He waited for his friend.'),
        q('error', 3, 'prep.end_of_question', { prompt: TAP, segments: ['My grandfather', 'listens news', 'on the radio.'], wrong: 1, fix: 'listens to the news' }, '**listen**-এর পরে **to** লাগে, আর রেডিওর খবর বোঝাতে the news বলা হয়। যেমন: I listen to the radio every night.'),
        q('correct', 2, 'prep.end_of_question', { prompt: { en: 'What are you thinking?', bn: '"কী নিয়ে ভাবছ?" — বাক্যটি ঠিক করে লেখো।' }, accept: ['What are you thinking about?', 'What are you thinking of?'] }, 'কী নিয়ে ভাবছ বোঝাতে think **about** (বা of) লাগে, প্রশ্নে সেটা শেষে থাকে। যেমন: What are you talking about?'),
        q('translate', 3, 'prep.end_of_question', { prompt: { bn: 'তুমি কোথা থেকে এসেছ?' }, accept: ['Where are you from?', 'Where do you come from?', 'Where have you come from?'] }, '\'কোথা থেকে\' বোঝাতে Where দিয়ে প্রশ্ন, আর **from** সাধারণত শেষে বসে। যেমন: Where did he get it from?'),
      ],
    }),
  ],
};
