'use strict';

/**
 * L6-08 Report Writing (exam). Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: what a report is and its parts (heading, byline / place-date line, body by 5W + H, closing);
 * the newspaper report (headline, dateline, lead paragraph, quotes in reported form); the official report
 * written from given points (to / from / date / subject, findings, recommendations); and the grammar of
 * reports — past tense, passive voice, reported speech — with two model reports (original).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-08-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L6-08',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'প্রতিবেদন লেখা: প্রতিবেদন কী আর তার অংশ; সংবাদপত্রের প্রতিবেদন (শিরোনাম, স্থান-তারিখ, প্রথম অনুচ্ছেদ); দেওয়া বিন্দু থেকে দাপ্তরিক প্রতিবেদন (তথ্য আর সুপারিশ); আর প্রতিবেদনের ব্যাকরণ — অতীত কাল, কর্মবাচ্য, পরোক্ষ উক্তি — দুটো নমুনা প্রতিবেদনসহ।',
    en: 'Report writing: parts of a report, newspaper reports, official reports from given points, and tense and voice with model reports.',
  },
  prerequisites: ['L4-01', 'L4-02', 'L6-05'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'What a report is', bn: 'প্রতিবেদন কী — আর তার অংশ' },
      minutes: 10,
      concepts: ['report.basics'],
      learn: '**প্রতিবেদন (report)** হলো কোনো **ঘটে-যাওয়া ঘটনা** বা **তদন্তের ফল** নিরপেক্ষভাবে, তথ্য দিয়ে জানানো। তিন ধরন পরীক্ষায় আসে: **সংবাদপত্রের প্রতিবেদন** (দুর্ঘটনা, উৎসব, শিবির), **স্কুল / প্রতিষ্ঠানের অনুষ্ঠানের প্রতিবেদন** (পত্রিকার জন্য), আর **দাপ্তরিক প্রতিবেদন** (কর্মকর্তাকে, তদন্ত বা পরিদর্শনের পর)। সব প্রতিবেদনের মূল প্রশ্ন **5W + H** — **কী, কোথায়, কবে, কে, কেন, কীভাবে।** অংশ: **শিরোনাম → প্রতিবেদকের নাম / স্থান-তারিখ → মূল অংশ (৩ অনুচ্ছেদ) → সমাপ্তি।** নিজের মত নয় — **তথ্য**; আর রচনার মতো ভূমিকা-উপসংহার নয়।',
      why: 'WBPSC Clerkship Part-II-তে report writing নিয়মিত প্রশ্ন, প্রায়ই "from the given points"। WBCS আর বোর্ড পরীক্ষাতেও আসে। এটা রচনা নয় — অনেকে "Introduction … Conclusion" লিখে বা নিজের অনুভূতি জুড়ে নম্বর হারায়। প্রতিবেদনের নিজস্ব কাঠামো আর ব্যাকরণ (অতীত, কর্মবাচ্য) জানলে পুরো নম্বর তোলা সহজ।',
      concept: `**প্রতিবেদন বনাম রচনা**

| | প্রতিবেদন | রচনা |
|---|---|---|
| বিষয় | নির্দিষ্ট ঘটনা | সাধারণ বিষয় |
| কাল | মূলত অতীত | মূলত বর্তমান |
| মত | না — শুধু তথ্য | হ্যাঁ |
| শুরু | শিরোনাম + স্থান-তারিখ | ভূমিকা |
| বাচ্য | প্রায়ই কর্মবাচ্য | সাধারণ |

**তিন ধরন**
| ধরন | কার জন্য | বিশেষ অংশ |
|---|---|---|
| সংবাদপত্র | পাঠক | Headline, dateline (Kolkata, 5 June:) |
| প্রতিষ্ঠানের অনুষ্ঠান | স্কুল পত্রিকা | Title, by-line (by Rina Das, Class X) |
| দাপ্তরিক | কর্মকর্তা | To / From / Date / Subject, findings, recommendations |

**মূল অংশ — তিন অনুচ্ছেদ**
| অনুচ্ছেদ | কী থাকে |
|---|---|
| ১ (lead) | কী, কোথায়, কবে — সবচেয়ে জরুরি তথ্য |
| ২ | কীভাবে, কে কে, বিস্তারিত |
| ৩ | ফল, প্রতিক্রিয়া, পরবর্তী পদক্ষেপ |`,
      explain: `**প্রথম অনুচ্ছেদেই মূল খবর (lead):**
পাঠক শুধু প্রথম অনুচ্ছেদ পড়লেও যেন পুরো খবর পায় — কী, কোথায়, কবে।
- ✓ "A fire broke out at a garment factory in Howrah on Monday night."
- ✗ "Fire is a very dangerous thing. Every year many fires happen …" (রচনার ভূমিকা)

**নিরপেক্ষতা:**
- ✗ "The terrible, heartbreaking accident made everyone cry."
- ✓ "Three passengers were injured in the accident."
অনুভূতি বোঝাতে কারও কথা উদ্ধৃত করো (পরোক্ষে): "A local resident said that the road had been unsafe for months."

**সংখ্যা আর নাম — নির্দিষ্ট:**
"many people" নয় → "about 200 people"; "a big officer" নয় → "the Sub-Divisional Officer"। প্রশ্নে তথ্য না থাকলে যুক্তিসংগত সাধারণ তথ্য দাও, অবাস্তব সংখ্যা নয়।

**শিরোনাম:** ছোট, ক্রিয়াসহ, বর্তমান কালে — "Fire Destroys Factory Goods in Howrah" (পরের অংশে বিস্তারিত)।

প্রতিবেদন লেখার আগে মার্জিনে 5W + H-এর ছয়টা লাইন লিখে প্রতিটার পাশে উত্তর বসাও। ছয়টা পূর্ণ হলে তবে লেখা শুরু — তাহলে কোনো জরুরি তথ্য বাদ পড়ে না।

**মনে রাখার উপায়:** "রচনা ভাবে, প্রতিবেদন জানায় — 5W + H, অতীত কাল, মত নয়।"

**পরীক্ষার ফাঁদ:** প্রতিবেদন "Introduction:" দিয়ে শুরু করা আর শেষে "In my opinion, …" লেখা — দুটোই রচনার অভ্যাস, প্রতিবেদনে নম্বর কাটে।`,
      rules: [
        { formula: 'Report = 5W + H, facts only, mostly past tense', note: 'মূল নিয়ম।' },
        { formula: 'Heading → by-line / place-date → lead → details → result / next step', note: 'অংশের ক্রম।' },
      ],
      examples: [
        ex('সোমবার রাতে হাওড়ার একটা পোশাক কারখানায় আগুন লাগে।', 'A fire broke out at a garment factory in Howrah on Monday night.', 'lead — মনে রাখো।'),
        ex('দুর্ঘটনায় তিন যাত্রী আহত হন।', 'Three passengers were injured in the accident.', 'নিরপেক্ষ তথ্য।'),
        ex('এক বাসিন্দা জানান যে রাস্তাটা কয়েক মাস ধরে বিপজ্জনক ছিল।', 'A local resident said that the road had been unsafe for months.', 'পরোক্ষ উদ্ধৃতি।'),
        ex('প্রায় ২০০ জন শিবিরে যোগ দেন।', 'About 200 people attended the camp.', 'নির্দিষ্ট সংখ্যা।'),
        ex('প্রতিবেদক: রিনা দাস, দশম শ্রেণি।', 'by Rina Das, Class X', 'by-line — মনে রাখো।'),
        ex('কলকাতা, ৫ জুন:', 'Kolkata, 5 June:', 'dateline — মনে রাখো।'),
      ],
      translate: [
        { bn: 'দুর্ঘটনায় তিন যাত্রী আহত হন।', en: 'Three passengers were injured in the accident.', literal: 'Three passengers got hurt in the accident, which was very sad.', note: 'মত নয়, তথ্য।' },
        { bn: 'প্রায় ২০০ জন শিবিরে যোগ দেন।', en: 'About 200 people attended the camp.' },
        { bn: 'এক বাসিন্দা জানান যে রাস্তাটা কয়েক মাস ধরে বিপজ্জনক ছিল।', en: 'A local resident said that the road had been unsafe for months.' },
        { bn: 'সোমবার রাতে হাওড়ার একটা পোশাক কারখানায় আগুন লাগে।', en: 'A fire broke out at a garment factory in Howrah on Monday night.' },
      ],
      rightWrong: [
        { wrong: 'Fire is a very dangerous thing. Every year many fires happen.', right: 'A fire broke out at a garment factory in Howrah on Monday night.', why: 'lead-এ মূল খবর।' },
        { wrong: 'The heartbreaking accident made everyone cry.', right: 'Three passengers were injured in the accident.', why: 'নিরপেক্ষ।' },
        { wrong: 'Many people came to the camp.', right: 'About 200 people attended the camp.', why: 'নির্দিষ্ট সংখ্যা।' },
      ],
      mistakes: [
        { title: 'রচনার ভূমিকা দিয়ে শুরু', body: 'প্রথম বাক্যেই **কী-কোথায়-কবে** — সাধারণ ভূমিকা নয়।' },
        { title: 'নিজের অনুভূতি', body: 'প্রতিবেদকের মত নয়; অনুভূতি দরকার হলে **কারও কথা পরোক্ষে** উদ্ধৃত করো।' },
      ],
      realLife: 'স্থানীয় সংবাদপত্রের "জেলার খবর" পাতা খুললে দেখবে প্রায় প্রতিটা খবরের প্রথম বাক্যেই কী-কোথায়-কবে: **"A blood donation camp was held at Chinsurah Town Hall on Sunday."** — এটাই প্রতিবেদনের ছাঁচ।',
      revision: [
        'প্রতিবেদন = ঘটনা, তথ্য, 5W + H, অতীত কাল।',
        'তিন ধরন: সংবাদপত্র, প্রতিষ্ঠানের অনুষ্ঠান, দাপ্তরিক।',
        'lead-এ কী-কোথায়-কবে; তারপর বিস্তারিত; শেষে ফল / পরবর্তী পদক্ষেপ।',
        'নিজের মত নয়; নির্দিষ্ট সংখ্যা আর পদ।',
      ],
      items: [
        q('mcq', 1, 'report.basics', { prompt: { bn: 'প্রতিবেদন মূলত কোন কালে লেখা হয়?' }, options: ['Past tense', 'Future tense', 'Only present continuous'], answer: 0, whyWrong: [null, 'ঘটে-যাওয়া ঘটনা।', 'না।'] }, 'অতীত কাল।'),
        q('mcq', 1, 'report.basics', { prompt: { bn: 'প্রতিবেদনের মূল প্রশ্নগুলো কী?' }, options: ['What, where, when, who, why, how', 'Do you agree or disagree?', 'Only "Why?"'], answer: 0, whyWrong: [null, 'মতামতের রচনা।', 'অসম্পূর্ণ।'] }, '5W + H — এই নিয়ম।'),
        q('mcq', 2, 'report.basics', { prompt: { bn: 'প্রতিবেদনের প্রথম বাক্য হিসেবে কোনটা ভালো?' }, options: ['Accidents are very common nowadays.', 'A bus overturned near Bandel station on Friday morning, injuring twelve passengers.', 'I felt very sad when I heard the news.'], answer: 1, whyWrong: ['রচনার ভূমিকা।', null, 'নিজের অনুভূতি।'] }, 'lead — এই নিয়ম।'),
        q('mcq', 2, 'report.basics', { prompt: { bn: 'প্রতিবেদনে কোন বাক্যটা চলবে না?' }, options: ['About 200 people attended the camp.', 'In my opinion, the camp was the best ever.', 'The camp was organised by the Rotary Club.'], answer: 1, whyWrong: ['চলে।', null, 'চলে।'] }, 'মত নয়।'),
        q('mcq', 3, 'report.basics', { prompt: { bn: 'স্থানীয় মানুষের ক্ষোভ প্রতিবেদনে কীভাবে আনবে?' }, options: ['Everyone was furious, and so was I.', 'A local resident said that the road had been unsafe for months.', 'The people were very very angry!!!'], answer: 1, whyWrong: ['নিজের অনুভূতি।', null, 'আবেগী।'] }, 'পরোক্ষ উদ্ধৃতি।'),
        q('mcq', 3, 'report.basics', { prompt: { bn: 'দাপ্তরিক প্রতিবেদনে কোন অংশ থাকে যা সংবাদপত্রের প্রতিবেদনে সাধারণত থাকে না?' }, options: ['Recommendations', 'A headline', 'A dateline'], answer: 0, whyWrong: [null, 'সংবাদপত্রেও থাকে।', 'সংবাদপত্রেও থাকে।'] }, 'সুপারিশ।'),
        q('fill', 1, 'report.basics', { prompt: { en: 'About 200 people ___ the camp. (attend)', bn: 'অতীত রূপ।' }, accept: ['attended'] }, 'অতীত।'),
        q('fill', 2, 'report.basics', { prompt: { en: 'Three passengers were ___ in the accident.', bn: '"আহত"' }, accept: ['injured', 'hurt'] }, 'কর্মবাচ্য।'),
        q('error', 2, 'report.basics', { prompt: { bn: 'প্রতিবেদনের কোন অংশ বেমানান?' }, segments: ['A fire broke out in a Howrah factory on Monday.', 'Eight fire engines reached the spot.', 'I think fire is the worst thing in the world.'], wrong: 2, fix: 'No one was injured.' }, 'মত নয়।'),
        q('error', 3, 'report.basics', { prompt: { bn: 'প্রতিবেদনের শুরুর কোন অংশ ভুল?' }, segments: ['Introduction: Camps are useful.', 'A blood donation camp was held at the Town Hall', 'on Sunday, 5 June.'], wrong: 0, fix: 'Chinsurah, 6 June:' }, 'রচনার ভূমিকা নয়।'),
        q('correct', 2, 'report.basics', { prompt: { en: 'Many people came to the camp.', bn: 'নির্দিষ্ট তথ্যে লেখো (প্রায় ২০০ জন)।' }, accept: ['About 200 people attended the camp.', 'Nearly 200 people attended the camp.', 'Around 200 people attended the camp.', 'About 200 people came to the camp.', 'Nearly 200 people came to the camp.', 'Around 200 people came to the camp.', 'About 200 persons attended the camp.'] }, 'প্রতিবেদনে "many" নয়, সংখ্যা দাও: About 200 people attended the camp.'),
        q('translate', 2, 'report.basics', { prompt: { bn: 'দুর্ঘটনায় তিন যাত্রী আহত হন।' }, accept: ['Three passengers were injured in the accident.', 'Three passengers were hurt in the accident.', 'Three passengers got injured in the accident.'] }, 'কর্মবাচ্য।'),
        q('translate', 3, 'report.basics', { prompt: { bn: 'সোমবার রাতে হাওড়ার একটা পোশাক কারখানায় আগুন লাগে।' }, accept: ['A fire broke out at a garment factory in Howrah on Monday night.', 'A fire broke out in a garment factory in Howrah on Monday night.', 'On Monday night, a fire broke out at a garment factory in Howrah.', 'On Monday night, a fire broke out in a garment factory in Howrah.', 'A fire broke out at a clothing factory in Howrah on Monday night.', 'A fire broke out in a clothing factory in Howrah on Monday night.'] }, 'break out — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'The newspaper report', bn: 'সংবাদপত্রের প্রতিবেদন' },
      minutes: 14,
      concepts: ['report.newspaper'],
      learn: 'সংবাদপত্রের প্রতিবেদনের চার অংশ: **১) Headline** — ছোট (৪–৮ শব্দ), ক্রিয়াসহ, **বর্তমান কাল**, a/the প্রায়ই বাদ: "Bus Overturns Near Bandel, 12 Injured"। **২) By-line** (নাম) আর **dateline** — "By a Staff Reporter" / "Hooghly, 12 June:"। **৩) Lead paragraph** — এক-দুই বাক্যে কী, কোথায়, কবে, কে। **৪) Body** — বিস্তারিত, সাক্ষী / কর্মকর্তার কথা **পরোক্ষ উক্তিতে** (The SDO said that …), শেষে পরবর্তী পদক্ষেপ (An inquiry has been ordered.)। মোট সাধারণত ১০০–১৫০ শব্দ।',
      why: 'পরীক্ষায় সবচেয়ে বেশি আসে "Write a report for a newspaper on …" — দুর্ঘটনা, বন্যা, রক্তদান শিবির, বিজ্ঞান মেলা, ক্রীড়া প্রতিযোগিতা। headline আর dateline-এর জন্য আলাদা নম্বর থাকে, আর headline-এর ব্যাকরণ (বর্তমান কাল, ছোট) সাধারণ বাক্যের থেকে আলাদা — না জানলে ভুল হয়।',
      concept: `**Headline-এর ব্যাকরণ**

| ঘটনা (অতীত) | Headline (বর্তমান, ছোট) |
|---|---|
| A bus overturned near Bandel. 12 were injured. | Bus Overturns Near Bandel, 12 Injured |
| The school won the district quiz. | City School Wins District Quiz |
| A blood camp was held; 150 donated. | 150 Donate Blood at Town Hall Camp |
| The government will build a new bridge. | New Bridge to Come Up Over Hooghly |

| নিয়ম | উদাহরণ |
|---|---|
| অতীতের ঘটনা → বর্তমান কাল | Wins, Overturns |
| ভবিষ্যৎ → to + V1 | to Come Up, to Open |
| কর্মবাচ্য → শুধু V3 | 12 Injured, Road Closed |
| a / the / is / are বাদ | Bus Overturns (not "A Bus Has Overturned") |

**dateline আর by-line**
| By a Staff Reporter | Hooghly, 12 June: |
| By Our Correspondent | Kolkata, 5 March: |

**মূল অংশের ক্রম — উল্টো পিরামিড**
| সবচেয়ে জরুরি (lead) → বিস্তারিত → কম জরুরি → পরবর্তী পদক্ষেপ |`,
      explain: `**নমুনা (প্রায় ১০০ শব্দ):**
**Bus Overturns Near Bandel, 12 Injured**
*By a Staff Reporter*
**Hooghly, 12 June:** Twelve passengers were injured when a private bus overturned near Bandel station on Friday morning.

The bus, carrying about forty passengers from Chinsurah to Tribeni, lost control while trying to overtake a lorry. Local people rushed to help and took the injured to Chinsurah Sadar Hospital. Doctors said that two of them were in serious condition.

Residents complained that the road was narrow and had no speed-breakers. The police have seized the bus and arrested the driver. The SDO said that an inquiry had been ordered.

**লক্ষ করো:**
- headline বর্তমানে (Overturns), বাক্যগুলো অতীতে (overturned)।
- lead এক বাক্যে কী-কোথায়-কবে।
- কর্মকর্তা আর ডাক্তারের কথা **পরোক্ষে** (said that …)।
- শেষে পদক্ষেপ: seized, arrested, inquiry।

**headline-এ কমা — "and"-এর জায়গায়:** "Bus Overturns Near Bandel, 12 Injured"।

অনুশীলনের জন্য রোজকার খবরের কাগজ থেকে একটা ছোট খবর নিয়ে তার headline বাংলায় অনুবাদ না করে নিজে ইংরেজিতে নতুন headline বানাও — বর্তমান কাল, a বা the ছাড়া, আট শব্দের মধ্যে। তারপর কাগজের headline-এর সঙ্গে মিলিয়ে দেখো কোথায় তোমারটা লম্বা বা অস্পষ্ট হলো।

**মনে রাখার উপায়:** "headline ছোট আর বর্তমান; dateline স্থান-তারিখ-কোলন; lead-এ কী-কোথায়-কবে; কথা পরোক্ষে।"

**পরীক্ষার ফাঁদ:** headline "A Bus Has Overturned Near Bandel And Twelve People Have Been Injured" — বাক্য, headline নয়। লেখো: **Bus Overturns Near Bandel, 12 Injured।**`,
      rules: [
        { formula: 'Headline: short, present tense, no a/the; future = to + V1; passive = V3 only', note: 'headline-এর ব্যাকরণ।' },
        { formula: 'By-line → Place, Date: → lead (what/where/when/who) → details → quotes in reported speech → next step', note: 'সংবাদপত্রের ক্রম।' },
      ],
      examples: [
        ex('ব্যান্ডেলের কাছে বাস উল্টে আহত ১২।', 'Bus Overturns Near Bandel, 12 Injured', 'headline — মনে রাখো।'),
        ex('শহরের স্কুল জেলা কুইজে জয়ী।', 'City School Wins District Quiz', 'অতীত → বর্তমান।'),
        ex('হুগলির ওপর নতুন সেতু হবে।', 'New Bridge to Come Up Over Hooghly', 'ভবিষ্যৎ → to + V1।'),
        ex('হুগলি, ১২ জুন:', 'Hooghly, 12 June:', 'dateline — মনে রাখো।'),
        ex('এসডিও জানান যে তদন্তের নির্দেশ দেওয়া হয়েছে।', 'The SDO said that an inquiry had been ordered.', 'পরোক্ষ উক্তি।'),
        ex('পুলিশ বাসটা আটক করেছে আর চালককে গ্রেপ্তার করেছে।', 'The police have seized the bus and arrested the driver.', 'পরবর্তী পদক্ষেপ।'),
      ],
      translate: [
        { bn: 'এসডিও জানান যে তদন্তের নির্দেশ দেওয়া হয়েছে।', en: 'The SDO said that an inquiry had been ordered.', literal: 'The SDO said, "An inquiry has been ordered."', note: 'পরোক্ষে কাল পিছোয়।' },
        { bn: 'ব্যান্ডেলের কাছে বাস উল্টে আহত ১২।', en: 'Bus Overturns Near Bandel, 12 Injured' },
        { bn: 'পুলিশ বাসটা আটক করেছে আর চালককে গ্রেপ্তার করেছে।', en: 'The police have seized the bus and arrested the driver.' },
        { bn: 'শহরের স্কুল জেলা কুইজে জয়ী।', en: 'City School Wins District Quiz' },
      ],
      rightWrong: [
        { wrong: 'A Bus Has Overturned Near Bandel And Twelve People Have Been Injured', right: 'Bus Overturns Near Bandel, 12 Injured', why: 'headline ছোট আর বর্তমান।' },
        { wrong: 'City School Won District Quiz', right: 'City School Wins District Quiz', why: 'headline-এ বর্তমান।' },
        { wrong: 'The SDO said, "We have ordered an inquiry."', right: 'The SDO said that an inquiry had been ordered.', why: 'পরোক্ষ উক্তি।' },
      ],
      mistakes: [
        { title: 'headline অতীতে', body: 'ঘটনা অতীতের হলেও headline-এ **বর্তমান কাল** — Wins, Overturns, Destroys।' },
        { title: 'dateline বাদ', body: 'lead-এর আগে **স্থান, তারিখ:** — "Hooghly, 12 June:"।' },
      ],
      realLife: 'যেকোনো ইংরেজি কাগজের প্রথম পাতায় headline-গুলো দেখো: **"Metro Extends Services Till Midnight"**, **"Heavy Rain Lashes City, Trains Hit"** — বর্তমান কাল, a/the নেই, কমা দিয়ে দ্বিতীয় তথ্য।',
      revision: [
        'Headline: ছোট, বর্তমান, a/the নেই; ভবিষ্যৎ to + V1; কর্মবাচ্য V3।',
        'By a Staff Reporter · Place, Date: — মনে রাখো।',
        'lead → বিস্তারিত → উদ্ধৃতি (পরোক্ষ) → পরবর্তী পদক্ষেপ।',
        'বাক্যে অতীত কাল; headline-এ বর্তমান।',
      ],
      items: [
        q('mcq', 1, 'report.newspaper', { prompt: { bn: 'কোনটা ঠিক headline?' }, options: ['City School Wins District Quiz', 'The city school won the district quiz yesterday.', 'city school won quiz.'], answer: 0, whyWrong: [null, 'পূর্ণ বাক্য, অতীত।', 'অতীত আর ছোট হাতের অক্ষর।'] }, 'headline — এই নিয়ম।'),
        q('mcq', 1, 'report.newspaper', { prompt: { bn: 'dateline-এর ঠিক রূপ কোনটা?' }, options: ['Hooghly, 12 June:', 'Date — 12/6 Hooghly.', 'On 12 June in Hooghly it happened that'], answer: 0, whyWrong: [null, 'অস্পষ্ট।', 'বাক্য।'] }, 'Place, Date: — এই নিয়ম।'),
        q('mcq', 2, 'report.newspaper', { prompt: { en: 'The government will open a new hospital. Choose the headline.', bn: 'ভবিষ্যৎ।' }, options: ['New Hospital Opened', 'New Hospital to Open in Chinsurah', 'A New Hospital Will Be Opened By The Government'], answer: 1, whyWrong: ['অতীত — হয়ে গেছে বোঝায়।', null, 'বাক্য।'] }, 'to + V1 — এই নিয়ম।'),
        q('mcq', 2, 'report.newspaper', { prompt: { bn: 'lead অনুচ্ছেদে কী থাকে?' }, options: ['The most important facts: what, where, when, who', 'The reporter\'s opinion', 'A list of all names'], answer: 0, whyWrong: [null, 'মত নয়।', 'বিস্তারিত পরে।'] }, 'lead — এই নিয়ম।'),
        q('mcq', 3, 'report.newspaper', { prompt: { en: 'The doctor said, "Two of them are serious." Report it.', bn: 'পরোক্ষ উক্তি।' }, options: ['The doctor said that two of them were in serious condition.', 'The doctor said, two of them are serious.', 'The doctor says two is serious.'], answer: 0, whyWrong: [null, 'মিশ্র।', 'ভুল কাল আর মিল।'] }, 'পরোক্ষে কাল পিছোয়।'),
        q('mcq', 3, 'report.newspaper', { prompt: { en: 'Choose the headline: "A road was closed because of flooding."', bn: 'কর্মবাচ্য।' }, options: ['Road Closed Due to Flooding', 'A Road Was Closed Because Of Flooding', 'Road Closes Flooding'], answer: 0, whyWrong: [null, 'বাক্য।', 'অর্থ ভুল।'] }, 'V3 only — এই নিয়ম।'),
        q('fill', 1, 'report.newspaper', { prompt: { en: 'By a Staff ___', bn: 'by-line পূর্ণ করো।' }, accept: ['Reporter', 'Correspondent'] }, 'by-line — এই নিয়ম।'),
        q('fill', 2, 'report.newspaper', { prompt: { en: 'Headline: New Bridge ___ Come Up Over Hooghly', bn: 'ভবিষ্যৎ।' }, accept: ['to'] }, 'to + V1 — এই নিয়ম।'),
        q('error', 2, 'report.newspaper', { prompt: TAP, segments: ['City School Won District Quiz', 'By a Staff Reporter', 'Hooghly, 5 March:'], wrong: 0, fix: 'City School Wins District Quiz' }, 'headline-এ বর্তমান।'),
        q('error', 3, 'report.newspaper', { prompt: TAP, segments: ['Twelve passengers were injured when a bus overturned near Bandel.', 'The SDO said, "We have ordered an inquiry."', 'The driver has been arrested.'], wrong: 1, fix: 'The SDO said that an inquiry had been ordered.' }, 'পরোক্ষ উক্তি।'),
        q('order', 2, 'report.newspaper', { prompt: { bn: 'সংবাদ-প্রতিবেদনের অংশগুলো ক্রমে সাজাও।' }, answer: ['Bus Overturns Near Bandel, 12 Injured', 'By a Staff Reporter', 'Hooghly, 12 June:', 'Twelve passengers were injured when a bus overturned on Friday.', 'The SDO said that an inquiry had been ordered.'] }, 'headline → by-line → dateline → lead → শেষ।'),
        q('translate', 2, 'report.newspaper', { prompt: { bn: 'পুলিশ বাসটা আটক করেছে আর চালককে গ্রেপ্তার করেছে।' }, accept: ['The police have seized the bus and arrested the driver.', 'The police seized the bus and arrested the driver.', 'Police have seized the bus and arrested the driver.', 'Police seized the bus and arrested the driver.', 'The police have seized the bus and have arrested the driver.'] }, 'পরবর্তী পদক্ষেপ।'),
        q('translate', 3, 'report.newspaper', { prompt: { bn: 'এসডিও জানান যে তদন্তের নির্দেশ দেওয়া হয়েছে।' }, accept: ['The SDO said that an inquiry had been ordered.', 'The SDO said that an enquiry had been ordered.', 'The SDO said that he had ordered an inquiry.', 'The SDO said an inquiry had been ordered.', 'The SDO said that an inquiry has been ordered.'] }, 'পরোক্ষ।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Official report from given points', bn: 'দেওয়া বিন্দু থেকে দাপ্তরিক প্রতিবেদন' },
      minutes: 16,
      concepts: ['report.official'],
      learn: 'পরীক্ষায় প্রায়ই বিন্দু দেওয়া থাকে: "Write a report to the BDO on the condition of drinking water in your village, using these points: tube-wells — 6, out of order — 4, since March, people walk 2 km, children fall ill, suggestions …"। কাজ — **বিন্দুগুলোকে পূর্ণ, জোড়া-লাগা বাক্যে** বদলানো। দাপ্তরিক প্রতিবেদনের কাঠামো: **To / From / Date / Subject** → **ভূমিকা** (কে, কার নির্দেশে, কবে পরিদর্শন) → **তথ্য (findings)** → **সুপারিশ (recommendations)** → **নাম, পদ, স্বাক্ষর।** প্রতিটা দেওয়া বিন্দু ব্যবহার করো — বাদ দিও না, নতুন অবাস্তব তথ্যও জুড়ো না।',
      why: 'WBPSC Clerkship-এ "report from given points" সবচেয়ে চেনা রূপ — বিন্দুগুলো দেখে মনে হয় সহজ, কিন্তু টুকরো শব্দ থেকে মসৃণ অনুচ্ছেদ বানানোই আসল পরীক্ষা। কোনো বিন্দু বাদ পড়লে বা বিন্দুগুলো শুধু তালিকা করে দিলে নম্বর কাটে।',
      concept: `**দেওয়া বিন্দু → বাক্য**

| বিন্দু | বাক্য |
|---|---|
| tube-wells — 6, out of order — 4 | Of the six tube-wells in the village, four are out of order. |
| since March | They have not been working since March. |
| people walk 2 km | As a result, people have to walk about two kilometres for drinking water. |
| children fall ill | Several children have fallen ill after drinking pond water. |
| suggestion — repair, new tube-well | The tube-wells should be repaired at once, and a new one should be installed near the school. |

**দাপ্তরিক কাঠামো**
| অংশ | নমুনা |
|---|---|
| To | The Block Development Officer, Polba-Dadpur Block, Hooghly |
| From | Gram Sevak, Sugandha Gram Panchayat |
| Date | 15 June 2026 |
| Subject | Report on drinking water in Sugandha village |
| ভূমিকা | As directed by you, I visited Sugandha village on 12 June to inspect the drinking water situation. |
| Findings | (ওপরের বাক্যগুলো) |
| Recommendations | (should be repaired …) |
| স্বাক্ষর | (Signature), Name, Designation |

**বিন্দু জোড়ার সংযোজক (L5-11)**
| As a result | Moreover | However | Therefore | because / since |`,
      explain: `**বিন্দু থেকে বাক্যে — তিন কৌশল:**
১) **ক্রিয়া বসাও** — "out of order — 4" → "four **are** out of order"।
২) **সংযোজক দাও** — "people walk 2 km" + "children fall ill" → "**As a result**, people walk … **Moreover**, several children …"।
৩) **কাল ঠিক করো** — অবস্থা এখনো চলছে → present / present perfect ("have not been working since March"); পরিদর্শন অতীত → "I **visited** …"।

**since + সময়বিন্দু → present perfect (L2):**
- ✓ They **have not been working since** March.
- ✗ They are not working since March.

**সুপারিশে should + be + V3 (কর্মবাচ্য):**
- The tube-wells **should be repaired** immediately.
- A new tube-well **should be installed** near the school.
- Villagers **should be advised** to boil water.

**ভূমিকার বাঁধা বাক্য:**
- **As directed by you**, I visited … on … to inspect …
- **In accordance with your order dated …**, I inspected …

**প্রতিটা বিন্দু ব্যবহার — টিক দাও:**
লেখার সময় প্রশ্নপত্রের বিন্দুগুলোর পাশে টিক দিতে থাকো; শেষে দেখো একটাও বাদ যায়নি।

লেখা শেষে বিন্দুগুলো আরেকবার পড়ো আর দেখো প্রতিটা বিন্দু অন্তত একটা পূর্ণ বাক্যে এসেছে কিনা।

**মনে রাখার উপায়:** "To-From-Date-Subject; ভূমিকা-তথ্য-সুপারিশ; বিন্দুতে ক্রিয়া আর সংযোজক।"

**পরীক্ষার ফাঁদ:** "Tube-wells — 6. Out of order — 4. Since March." — বিন্দু হুবহু তালিকা করে দেওয়া। লেখো: **Of the six tube-wells in the village, four have been out of order since March.**`,
      rules: [
        { formula: 'To / From / Date / Subject → introduction (As directed by you, I visited …) → findings → recommendations → signature', note: 'দাপ্তরিক কাঠামো।' },
        { formula: 'Points → full sentences: add verbs, connectors, right tense; use every point', note: 'বিন্দু থেকে বাক্য।' },
      ],
      examples: [
        ex('গ্রামের ছ\'টা নলকূপের চারটে অকেজো।', 'Of the six tube-wells in the village, four are out of order.', 'বিন্দু → বাক্য।'),
        ex('মার্চ থেকে সেগুলো চলছে না।', 'They have not been working since March.', 'since → present perfect — মনে রাখো।'),
        ex('ফলে মানুষকে খাবার জলের জন্য প্রায় দু\'কিলোমিটার হাঁটতে হচ্ছে।', 'As a result, people have to walk about two kilometres for drinking water.', 'সংযোজক।'),
        ex('নলকূপগুলো এখনই সারানো উচিত।', 'The tube-wells should be repaired at once.', 'সুপারিশ।'),
        ex('আপনার নির্দেশমতো ১২ জুন আমি সুগন্ধা গ্রাম পরিদর্শন করি।', 'As directed by you, I visited Sugandha village on 12 June.', 'ভূমিকা।'),
        ex('বিষয়: সুগন্ধা গ্রামের পানীয় জল নিয়ে প্রতিবেদন।', 'Subject: Report on drinking water in Sugandha village', 'Subject — মনে রাখো।'),
      ],
      translate: [
        { bn: 'মার্চ থেকে সেগুলো চলছে না।', en: 'They have not been working since March.', literal: 'They are not working since March.', note: 'since — present perfect — মনে রাখো।' },
        { bn: 'নলকূপগুলো এখনই সারানো উচিত।', en: 'The tube-wells should be repaired at once.' },
        { bn: 'আপনার নির্দেশমতো ১২ জুন আমি সুগন্ধা গ্রাম পরিদর্শন করি।', en: 'As directed by you, I visited Sugandha village on 12 June.' },
        { bn: 'ফলে মানুষকে খাবার জলের জন্য প্রায় দু\'কিলোমিটার হাঁটতে হচ্ছে।', en: 'As a result, people have to walk about two kilometres for drinking water.' },
      ],
      rightWrong: [
        { wrong: 'Tube-wells — 6. Out of order — 4. Since March.', right: 'Of the six tube-wells in the village, four have been out of order since March.', why: 'বিন্দু → পূর্ণ বাক্য।' },
        { wrong: 'They are not working since March.', right: 'They have not been working since March.', why: 'since — present perfect — মনে রাখো।' },
        { wrong: 'The tube-wells should repair at once.', right: 'The tube-wells should be repaired at once.', why: 'কর্মবাচ্য।' },
      ],
      mistakes: [
        { title: 'বিন্দু বাদ পড়া', body: 'প্রশ্নের প্রতিটা বিন্দুর পাশে টিক দাও — একটাও বাদ নয়।' },
        { title: 'সুপারিশে সক্রিয় বাচ্য ভুল', body: '"should repair" ✗ (নলকূপ নিজে সারায় না) → **should be repaired।**' },
      ],
      realLife: 'পঞ্চায়েত বা ব্লক অফিসের কর্মীরা মাঠ পরিদর্শনের পর ঠিক এই ধাঁচেই প্রতিবেদন জমা দেন — ভূমিকা, কী দেখলেন, কী করা উচিত। পরীক্ষার প্রশ্ন আসলে এই কাজেরই অনুশীলন।',
      revision: [
        'To / From / Date / Subject → ভূমিকা → তথ্য → সুপারিশ → স্বাক্ষর।',
        'বিন্দু → পূর্ণ বাক্য: ক্রিয়া, সংযোজক, ঠিক কাল।',
        'since + সময়বিন্দু → present perfect।',
        'সুপারিশ: should be + V3; As directed by you, I visited …',
      ],
      items: [
        q('mcq', 1, 'report.official', { prompt: { en: 'The tube-wells should ___ at once.', bn: 'সুপারিশ — কর্মবাচ্য।' }, options: ['repair', 'be repaired', 'repaired'], answer: 1, whyWrong: ['নলকূপ নিজে সারায় না।', null, 'be লাগে।'] }, 'should be + V3 — এই নিয়ম।'),
        q('mcq', 1, 'report.official', { prompt: { bn: 'দাপ্তরিক প্রতিবেদনের শুরুর অংশ কোনটা?' }, options: ['To / From / Date / Subject', 'Dear friend,', 'Once upon a time'], answer: 0, whyWrong: [null, 'informal চিঠি।', 'গল্প।'] }, 'দাপ্তরিক শিরোভাগ।'),
        q('mcq', 2, 'report.official', { prompt: { en: 'They ___ working since March.', bn: 'since-এর সঙ্গে ঠিক কাল।' }, options: ['are not', 'have not been', 'were not being'], answer: 1, whyWrong: ['since-এর সঙ্গে চলে না।', null, 'ভুল কাল।'] }, 'present perfect — এই নিয়ম।'),
        q('mcq', 2, 'report.official', { prompt: { en: 'Points: "tube-wells — 6, out of order — 4". Best sentence?', bn: 'বিন্দু → বাক্য।' }, options: ['Tube-wells 6, out of order 4.', 'Of the six tube-wells in the village, four are out of order.', 'Six four tube-wells order out.'], answer: 1, whyWrong: ['তালিকা।', null, 'অর্থহীন।'] }, 'পূর্ণ বাক্য।'),
        q('mcq', 3, 'report.official', { prompt: { bn: 'দাপ্তরিক প্রতিবেদনের ভূমিকায় কোন বাক্য মানায়?' }, options: ['As directed by you, I visited Sugandha village on 12 June.', 'Water is life, and life is water.', 'I am very tired today.'], answer: 0, whyWrong: [null, 'রচনার ভূমিকা।', 'অপ্রাসঙ্গিক।'] }, 'As directed by you — এই নিয়ম।'),
        q('mcq', 3, 'report.official', { prompt: { en: 'Points: "people walk 2 km" and "children fall ill". Which connector best joins these two findings?', bn: 'একই দিকের তথ্য যোগ।' }, options: ['However', 'Moreover', 'Although'], answer: 1, whyWrong: ['বৈপরীত্য।', null, 'বৈপরীত্য।'] }, 'moreover — এই নিয়ম।'),
        q('fill', 1, 'report.official', { prompt: { en: 'As ___ by you, I visited the village on 12 June.', bn: '"নির্দেশমতো"' }, accept: ['directed', 'instructed'] }, 'As directed by you — এই নিয়ম।'),
        q('fill', 2, 'report.official', { prompt: { en: 'A new tube-well should be ___ near the school.', bn: '"বসানো"' }, accept: ['installed', 'set up', 'sunk', 'dug'] }, 'should be installed — এই নিয়ম।'),
        q('error', 2, 'report.official', { prompt: TAP, segments: ['Four tube-wells', 'are not working', 'since March.'], wrong: 1, fix: 'have not been working' }, 'since — present perfect — এই নিয়ম।'),
        q('error', 3, 'report.official', { prompt: TAP, segments: ['Recommendations: The tube-wells', 'should repair immediately,', 'and villagers should be advised to boil water.'], wrong: 1, fix: 'should be repaired immediately,' }, 'কর্মবাচ্য।'),
        q('order', 3, 'report.official', { prompt: { bn: 'দাপ্তরিক প্রতিবেদনের অংশগুলো ক্রমে সাজাও।' }, answer: ['To: The Block Development Officer', 'Subject: Report on drinking water in Sugandha village', 'As directed by you, I visited the village on 12 June.', 'Four of the six tube-wells are out of order.', 'The tube-wells should be repaired at once.'] }, 'শিরোভাগ → ভূমিকা → তথ্য → সুপারিশ।'),
        q('translate', 2, 'report.official', { prompt: { bn: 'নলকূপগুলো এখনই সারানো উচিত।' }, accept: ['The tube-wells should be repaired at once.', 'The tube-wells should be repaired immediately.', 'The tube-wells must be repaired at once.', 'The tube-wells must be repaired immediately.', 'The tube-wells should be immediately repaired.'] }, 'should be repaired — এই নিয়ম।'),
        q('translate', 3, 'report.official', { prompt: { bn: 'মার্চ থেকে সেগুলো চলছে না।' }, accept: ['They have not been working since March.', 'They have not worked since March.', 'They have been out of order since March.', 'They have been lying out of order since March.', 'They have not been functioning since March.'] }, 'since — present perfect — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Tense, voice and model reports', bn: 'কাল, বাচ্য আর নমুনা প্রতিবেদন' },
      minutes: 14,
      concepts: ['report.grammar_models'],
      learn: 'প্রতিবেদনের ব্যাকরণ তিনটে নিয়মে: **১) অতীত কাল** — ঘটনা শেষ হয়ে গেছে: was held, began, ended। চলমান অবস্থা বা পরবর্তী পদক্ষেপে present perfect চলে (has been ordered)। **২) কর্মবাচ্য** — কে করল তার চেয়ে কী হলো জরুরি: "A seminar **was organised** …", "Prizes **were distributed** by the Headmaster."। **৩) পরোক্ষ উক্তি** — বক্তার কথা: "The chief guest **said that** students **should** read more."। স্কুল-অনুষ্ঠানের প্রতিবেদনের ক্রম: **কী আর কোথায় → উদ্বোধন / প্রধান অতিথি → মূল কর্মসূচি → পুরস্কার / বক্তৃতা → সমাপ্তি (vote of thanks)।**',
      why: 'বিষয় যা-ই হোক, প্রতিবেদনের নম্বরের বড় অংশ যায় ভাষায় — বিশেষ করে কাল আর বাচ্যে। "The function is held yesterday", "The prizes distributed by the Headmaster" — এই ভুলগুলো পরীক্ষায় সবচেয়ে চেনা। দুটো নমুনা দেখে নিলে যেকোনো অনুষ্ঠানের প্রতিবেদন একই ছাঁচে লেখা যায়।',
      concept: `**তিন নিয়ম**

| নিয়ম | ✗ | ✓ |
|---|---|---|
| অতীত কাল | The function is held yesterday. | The function was held yesterday. |
| কর্মবাচ্য | The Headmaster distributed the prizes. (চলে, কিন্তু) | Prizes were distributed by the Headmaster. |
| be বাদ | The prizes distributed by the Headmaster. | The prizes were distributed … |
| পরোক্ষ উক্তি | He said, "Read more books." | He advised the students to read more books. |

**নমুনা ১ — স্কুলের বিজ্ঞান মেলা (১০৫ শব্দ)**
**Science Fair Held at Bandel Vidyamandir**
*by Rina Das, Class X*
A science fair was organised at Bandel Vidyamandir on 20 January. It was inaugurated by the Sub-Divisional Officer, the chief guest. About forty models were displayed by students of Classes VI to XII. A working model of a solar pump, made by Class IX, attracted the most visitors. The models were judged by teachers from nearby colleges. In his speech, the chief guest said that young people should use science to solve local problems. Prizes were distributed to the best three teams. The fair ended with a vote of thanks by the Headmistress. Over five hundred visitors attended the event.

**নমুনা ২ — রক্তদান শিবির (সংক্ষেপে বিন্দু-ধাঁচ)**
| অংশ | বাক্য |
|---|---|
| কী-কোথায়-কবে | A blood donation camp was held at Chinsurah Town Hall on 14 June, World Blood Donor Day. |
| আয়োজক | It was organised by the local youth club with the help of the district hospital. |
| মূল তথ্য | Over 150 people donated blood. |
| বক্তব্য | The doctor in charge said that one unit of blood could save up to three lives. |
| সমাপ্তি | Donors were given certificates and refreshments. |`,
      explain: `**কর্মবাচ্য গঠন (L4-01):**
was / were + V3 (+ by …)
- A science fair **was organised** …
- About forty models **were displayed** by students …
- Prizes **were distributed** to the best three teams.
বহুবচন কর্তায় **were** (models were, prizes were)।

**অতীতের সঙ্গে সময়-শব্দ:**
on 20 January · last Sunday · yesterday — এগুলোর সঙ্গে **simple past**, present perfect নয়:
- ✗ The fair **has been held** on 20 January.
- ✓ The fair **was held** on 20 January.

**পরোক্ষ উক্তিতে কাল পিছোয় (L4-02):**
- "One unit **can** save three lives." → The doctor said that one unit **could** save up to three lives.
- "Young people **should** use science." → … said that young people **should** use science. (should বদলায় না)

**নমুনা ১-এর কাঠামো:**
কী-কোথায়-কবে → উদ্বোধন → মূল কর্মসূচি (মডেল, বিচার) → বক্তৃতা → পুরস্কার → vote of thanks → উপস্থিতি।

প্রতিবেদন লেখা শেষ হলে প্রতিটা ক্রিয়ায় একবার চোখ বোলাও — "is / are" চোখে পড়লে ভাবো, এটা কি এখনো চলছে? না হলে was / were করো।

**মনে রাখার উপায়:** "was held, were displayed, said that — অতীত, কর্মবাচ্য, পরোক্ষ।"

**পরীক্ষার ফাঁদ:** "The prizes distributed by the chief guest." — be-ক্রিয়া বাদ; ঠিক: **The prizes were distributed by the chief guest.**`,
      rules: [
        { formula: 'Past tense for the event · was/were + V3 (passive) · said that … (reported speech)', note: 'প্রতিবেদনের তিন নিয়ম।' },
        { formula: 'School event: what-where-when → inauguration → programme → speech → prizes → vote of thanks', note: 'অনুষ্ঠানের ক্রম।' },
      ],
      examples: [
        ex('২০ জানুয়ারি বিজ্ঞান মেলার আয়োজন করা হয়।', 'A science fair was organised on 20 January.', 'অতীত কর্মবাচ্য।'),
        ex('প্রায় চল্লিশটা মডেল প্রদর্শিত হয়।', 'About forty models were displayed.', 'were + V3 — মনে রাখো।'),
        ex('প্রধান অতিথি মেলার উদ্বোধন করেন।', 'The fair was inaugurated by the chief guest.', 'by + কর্তা।'),
        ex('সেরা তিনটে দলকে পুরস্কার দেওয়া হয়।', 'Prizes were distributed to the best three teams.', 'কর্মবাচ্য।'),
        ex('ডাক্তার বলেন যে এক ইউনিট রক্ত তিনটে পর্যন্ত প্রাণ বাঁচাতে পারে।', 'The doctor said that one unit of blood could save up to three lives.', 'can → could — মনে রাখো।'),
        ex('ধন্যবাদ জ্ঞাপনের মাধ্যমে মেলা শেষ হয়।', 'The fair ended with a vote of thanks.', 'সমাপ্তি।'),
      ],
      translate: [
        { bn: 'সেরা তিনটে দলকে পুরস্কার দেওয়া হয়।', en: 'Prizes were distributed to the best three teams.', literal: 'Prizes distributed to best three teams.', note: 'were বাদ দিলে ভুল।' },
        { bn: 'প্রায় চল্লিশটা মডেল প্রদর্শিত হয়।', en: 'About forty models were displayed.' },
        { bn: 'প্রধান অতিথি মেলার উদ্বোধন করেন।', en: 'The fair was inaugurated by the chief guest.' },
        { bn: 'ডাক্তার বলেন যে এক ইউনিট রক্ত তিনটে পর্যন্ত প্রাণ বাঁচাতে পারে।', en: 'The doctor said that one unit of blood could save up to three lives.' },
      ],
      rightWrong: [
        { wrong: 'The prizes distributed by the Headmaster.', right: 'The prizes were distributed by the Headmaster.', why: 'be লাগে।' },
        { wrong: 'The fair has been held on 20 January.', right: 'The fair was held on 20 January.', why: 'তারিখের সঙ্গে simple past।' },
        { wrong: 'About forty models was displayed.', right: 'About forty models were displayed.', why: 'বহুবচনে were।' },
      ],
      mistakes: [
        { title: 'নির্দিষ্ট তারিখে present perfect', body: 'on 20 January, yesterday — **simple past** (was held), has been held নয়।' },
        { title: 'কর্মবাচ্যে be বাদ', body: '"Prizes distributed" — headline-এ চলে, **বাক্যে নয়** — Prizes **were** distributed।' },
      ],
      realLife: 'স্কুল ম্যাগাজিন বা অফিসের নিউজলেটারে বার্ষিক অনুষ্ঠানের খবর ঠিক এভাবে ছাপা হয়: **"The Annual Sports Meet was held on 15 December. It was inaugurated by … Prizes were distributed by … The programme ended with the National Anthem."**',
      revision: [
        'ঘটনা — simple past; চলমান অবস্থা / পরবর্তী পদক্ষেপ — present perfect।',
        'কর্মবাচ্য: was / were + V3 (+ by …); বহুবচনে were।',
        'বক্তার কথা: said that … (can → could; should অপরিবর্তিত)।',
        'অনুষ্ঠান: কী-কোথায়-কবে → উদ্বোধন → কর্মসূচি → বক্তৃতা → পুরস্কার → vote of thanks।',
      ],
      items: [
        q('mcq', 1, 'report.grammar_models', { prompt: { en: 'The science fair ___ on 20 January.', bn: 'অতীত কর্মবাচ্য।' }, options: ['is held', 'was held', 'has been held'], answer: 1, whyWrong: ['বর্তমান।', null, 'তারিখের সঙ্গে চলে না।'] }, 'was held — এই নিয়ম।'),
        q('mcq', 1, 'report.grammar_models', { prompt: { en: 'About forty models ___ displayed by students.', bn: 'বহুবচন।' }, options: ['was', 'were', 'is'], answer: 1, whyWrong: ['একবচন।', null, 'বর্তমান।'] }, 'were — এই নিয়ম।'),
        q('mcq', 2, 'report.grammar_models', { prompt: { bn: 'কোন বাক্যটা ঠিক?' }, options: ['The prizes distributed by the Headmaster.', 'The prizes were distributed by the Headmaster.', 'The prizes was distributed by the Headmaster.'], answer: 1, whyWrong: ['be বাদ।', null, 'বহুবচনে were।'] }, 'were + V3 — এই নিয়ম।'),
        q('mcq', 2, 'report.grammar_models', { prompt: { en: 'The doctor said, "One unit can save three lives." Report it.', bn: 'পরোক্ষ।' }, options: ['The doctor said that one unit could save three lives.', 'The doctor said that one unit can saved three lives.', 'The doctor said one unit will save three lives.'], answer: 0, whyWrong: [null, 'ভুল রূপ।', 'অর্থ বদলাল।'] }, 'can → could — এই নিয়ম।'),
        q('mcq', 3, 'report.grammar_models', { prompt: { bn: 'স্কুল-অনুষ্ঠানের প্রতিবেদন সাধারণত কী দিয়ে শেষ হয়?' }, options: ['A vote of thanks', 'The inauguration', 'The headline'], answer: 0, whyWrong: [null, 'শুরুতে।', 'সবার ওপরে।'] }, 'vote of thanks — এই নিয়ম।'),
        q('mcq', 3, 'report.grammar_models', { prompt: { bn: 'প্রতিবেদনে কর্মবাচ্য কেন বেশি ব্যবহৃত হয়?' }, options: ['Because what happened matters more than who did it', 'Because active voice is wrong', 'To make the report longer'], answer: 0, whyWrong: [null, 'কর্তৃবাচ্যও চলে।', 'না।'] }, 'কী ঘটল — জরুরি।'),
        q('fill', 1, 'report.grammar_models', { prompt: { en: 'The fair was ___ by the Sub-Divisional Officer. (inaugurate)', bn: 'V3 রূপ।' }, accept: ['inaugurated', 'opened'] }, 'V3 — এই নিয়ম।'),
        q('fill', 2, 'report.grammar_models', { prompt: { en: 'The programme ended with a vote of ___.', bn: 'বাঁধা বাক্যাংশ।' }, accept: ['thanks'] }, 'vote of thanks — এই নিয়ম।'),
        q('error', 2, 'report.grammar_models', { prompt: TAP, segments: ['A blood donation camp', 'has been held', 'at the Town Hall on 14 June.'], wrong: 1, fix: 'was held' }, 'তারিখে simple past।'),
        q('error', 3, 'report.grammar_models', { prompt: TAP, segments: ['Over 150 people donated blood,', 'and certificates given', 'to all the donors.'], wrong: 1, fix: 'and certificates were given' }, 'be লাগে।'),
        q('correct', 2, 'report.grammar_models', { prompt: { en: 'The prizes distributed by the chief guest.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The prizes were distributed by the chief guest.', 'Prizes were distributed by the chief guest.'] }, 'were + V3 — এই নিয়ম।'),
        q('translate', 2, 'report.grammar_models', { prompt: { bn: 'প্রায় চল্লিশটা মডেল প্রদর্শিত হয়।' }, accept: ['About forty models were displayed.', 'Nearly forty models were displayed.', 'Around forty models were displayed.', 'About forty models were exhibited.', 'About forty models were put on display.'] }, 'were + V3 — এই নিয়ম।'),
        q('translate', 3, 'report.grammar_models', { prompt: { bn: 'প্রধান অতিথি মেলার উদ্বোধন করেন।' }, accept: ['The fair was inaugurated by the chief guest.', 'The chief guest inaugurated the fair.', 'The fair was opened by the chief guest.', 'The chief guest opened the fair.'] }, 'কর্মবাচ্য / কর্তৃবাচ্য।'),
      ],
    }),
  ],
};
