'use strict';

/**
 * L6-05 Summary Writing. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: how a summary differs from a précis (purpose, length, title, form — sometimes notes or points,
 * sometimes a few sentences, often of a story, article or speech); a five-step method with reporting verbs
 * (The writer argues / explains / describes) and present tense; and practice on an original news item and a
 * short story, with a one-sentence summary drill.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-05-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

const NEWS = 'News: "A fire broke out at a garment factory in Howrah on Monday night. Fire brigade officials said that eight engines took three hours to control the blaze. No one was hurt, as the workers had left for the day, but goods worth several lakh rupees were destroyed. Officials suspect a short circuit. The factory owner has been asked to submit fire-safety papers within a week."';

module.exports = {
  id: 'L6-05',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'সংক্ষিপ্তসার লেখা: précis-এর সঙ্গে পার্থক্য (উদ্দেশ্য, দৈর্ঘ্য, শিরোনাম, রূপ); পাঁচ ধাপের পদ্ধতি আর reporting verbs (The writer explains / argues); আর খবর ও গল্পের অনুশীলন, এক-বাক্যের সারাংশসহ।',
    en: 'Summary writing: summary vs précis, a five-step method with reporting verbs, and practice on a news item and a story.',
  },
  prerequisites: ['L6-04'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Summary vs précis', bn: 'summary আর précis — পার্থক্য' },
      minutes: 8,
      concepts: ['summary.vs_precis'],
      learn: 'দুটোই ছোট করে বলা, কিন্তু নিয়ম আলাদা। **Précis** — কড়া নিয়ম: প্রায় এক-তৃতীয়াংশ, লেখকের ক্রম, শিরোনাম বাধ্যতামূলক, একটা অনুচ্ছেদ। **Summary** — বেশি নমনীয়: দৈর্ঘ্য প্রশ্ন বলে দেয় (প্রায়ই এক-চতুর্থাংশ বা তার কম, কখনো "in one sentence"), শিরোনাম সাধারণত লাগে না, **রূপ** হতে পারে অনুচ্ছেদ বা **বিন্দু (points / notes)** — প্রশ্ন যা চায়। summary-তে প্রায়ই **লেখকের নাম বা উৎস** দিয়ে শুরু হয়: "In this article, the writer explains …"। দুটোতেই — **নিজের ভাষা, নিজের মত নয়, উদাহরণ বাদ।**',
      why: 'বোর্ড পরীক্ষা, ব্যাংক PO-র descriptive পেপার আর কিছু রাজ্য পরীক্ষায় "Write a summary of the passage" আসে, আবার "Make notes and write a summary"-ও আসে। précis-এর নিয়ম (শিরোনাম, ১/৩) summary-তে জোর করে বসালে উত্তর লম্বা হয়ে যায়; আবার summary-র ঢিলে নিয়ম précis-এ চালালে নম্বর কাটে।',
      concept: `**পাশাপাশি তুলনা**

| | Précis | Summary |
|---|---|---|
| দৈর্ঘ্য | প্রায় ১/৩ | প্রশ্ন অনুযায়ী — প্রায়ই আরও ছোট, এমনকি এক বাক্য |
| শিরোনাম | বাধ্যতামূলক | সাধারণত লাগে না (চাইলে দাও) |
| রূপ | একটা অনুচ্ছেদ | অনুচ্ছেদ বা বিন্দু (প্রশ্ন দেখে) |
| ক্রম | লেখকের ক্রম কড়া | মূল কথা; ক্রম সাধারণত মূলের মতো |
| শুরু | সরাসরি ভাব | প্রায়ই "The writer explains / argues that …" |
| উৎস | সাধারণত গল্প নয় — যুক্তিমূলক অনুচ্ছেদ | খবর, গল্প, বক্তৃতা, প্রবন্ধ — সবই |

**দুটোতেই একই**
| নিজের ভাষা | নিজের মত নয় | উদাহরণ ও পুনরাবৃত্তি বাদ | তৃতীয় পুরুষ |

**প্রশ্নের শব্দ দেখে বোঝো**
| প্রশ্নে | কী লিখবে |
|---|---|
| Make a précis … and give a title | précis — ১/৩, শিরোনাম |
| Summarise in about 50 words | summary — ৫০ শব্দ, অনুচ্ছেদ |
| Make notes / list the main points | বিন্দু-তালিকা |
| Sum up in one sentence | এক বাক্যের summary |`,
      explain: `**summary-তে উৎসের উল্লেখ — reporting frame:**
- "**The passage describes** a fire at a factory in Howrah."
- "**In this story, the writer shows** how a poor boy wins a race."
précis-এ এই frame সাধারণত লাগে না — সরাসরি ভাব।

**বিন্দু চাইলে বিন্দুই দাও:**
প্রশ্ন "List the main points" হলে অনুচ্ছেদ লিখলে প্রশ্নের নির্দেশ মানা হয় না; আর précis-এ বিন্দু লিখলে ভুল (L6-04)।

**এক-বাক্যের summary — সবচেয়ে কঠিন:**
পুরো লেখার **কে / কী / ফল** এক বাক্যে: "A short-circuit fire destroyed goods at a Howrah factory, but no one was hurt."

**গল্পের summary — অতীত কাল চলে:**
গল্প অতীতে থাকলে summary-ও অতীতে, বা "the writer shows" frame থাকলে বর্তমানে — কিন্তু মিশিয়ে নয়।

summary লেখার আগে প্রশ্নের নির্দেশে দাগ দাও — শব্দসংখ্যা, রূপ (অনুচ্ছেদ / বিন্দু), শিরোনাম চাওয়া হয়েছে কিনা। অর্ধেক ভুল হয় নির্দেশ না পড়ে।

**মনে রাখার উপায়:** "précis — কড়া, ১/৩, শিরোনাম; summary — প্রশ্ন যা বলে, প্রায়ই আরও ছোট।"

**পরীক্ষার ফাঁদ:** "Sum up the passage in one sentence" প্রশ্নে তিন-চার বাক্যের précis লেখা — প্রশ্ন এক বাক্য চেয়েছে।`,
      rules: [
        { formula: 'Précis: ~1/3, title, one paragraph, writer\'s order · Summary: length and form as the question says', note: 'পার্থক্য।' },
        { formula: 'Both: own words, no opinion, no examples, third person', note: 'মিল।' },
      ],
      examples: [
        ex('অনুচ্ছেদটা হাওড়ার একটা কারখানার আগুনের বর্ণনা দেয়।', 'The passage describes a fire at a factory in Howrah.', 'reporting frame — মনে রাখো।'),
        ex('এই গল্পে লেখক দেখান কীভাবে এক গরিব ছেলে দৌড়ে জেতে।', 'In this story, the writer shows how a poor boy wins a race.', 'গল্পের summary।'),
        ex('এক বাক্যে: হাওড়ার এক কারখানায় শর্ট সার্কিটের আগুনে মালপত্র নষ্ট হয়েছে, তবে কেউ আহত হয়নি।', 'A short-circuit fire destroyed goods at a Howrah factory, but no one was hurt.', 'এক-বাক্যের summary।'),
        ex('মূল কথাগুলোর তালিকা করো।', 'List the main points.', 'বিন্দু চাওয়া।'),
        ex('প্রায় ৫০ শব্দে সারাংশ লেখো।', 'Summarise the passage in about 50 words.', 'দৈর্ঘ্য প্রশ্নে।'),
        ex('লেখক যুক্তি দেন যে পরীক্ষার চাপ কমানো উচিত।', 'The writer argues that exam pressure should be reduced.', 'argues that — মনে রাখো।'),
      ],
      translate: [
        { bn: 'অনুচ্ছেদটা হাওড়ার একটা কারখানার আগুনের বর্ণনা দেয়।', en: 'The passage describes a fire at a factory in Howrah.', literal: 'The passage gives description about a fire in a factory of Howrah.', note: 'describes + বস্তু।' },
        { bn: 'প্রায় ৫০ শব্দে সারাংশ লেখো।', en: 'Summarise the passage in about 50 words.' },
        { bn: 'লেখক যুক্তি দেন যে পরীক্ষার চাপ কমানো উচিত।', en: 'The writer argues that exam pressure should be reduced.' },
        { bn: 'মূল কথাগুলোর তালিকা করো।', en: 'List the main points.' },
      ],
      rightWrong: [
        { wrong: 'The passage describes about a fire.', right: 'The passage describes a fire.', why: 'describe-এর পরে about নয়।' },
        { wrong: 'Sum up in one sentence: (a four-sentence paragraph)', right: 'A short-circuit fire destroyed goods at a Howrah factory, but no one was hurt.', why: 'এক বাক্য।' },
        { wrong: 'The writer discusses about pollution.', right: 'The writer discusses pollution.', why: 'discuss-এর পরে about নয়।' },
      ],
      mistakes: [
        { title: 'summary-তে précis-এর মাপ', body: 'প্রশ্নে "in one sentence" বা "in 30 words" থাকলে ১/৩ নয় — **প্রশ্নের মাপ।**' },
        { title: 'describe / discuss about — ভুল ব্যবহার', body: '**describe, discuss, explain** + সরাসরি বস্তু — about লাগে না।' },
      ],
      realLife: 'WhatsApp-এ অফিসের গ্রুপে বড় মিটিংয়ের খবর দিতে: **"Summary: The meeting decided three things — the office will open at 9.30, Saturday will be a half day, and leave forms must be online."** — এটাই summary।',
      revision: [
        'précis: ~১/৩, শিরোনাম, এক অনুচ্ছেদ, লেখকের ক্রম।',
        'summary: প্রশ্নের দৈর্ঘ্য আর রূপ; শিরোনাম সাধারণত নয়।',
        'reporting frame: The passage describes / The writer argues that … — মনে রাখো।',
        'describe / discuss + বস্তু — about নয়।',
      ],
      items: [
        q('mcq', 1, 'summary.vs_precis', { prompt: { bn: 'কোনটায় শিরোনাম বাধ্যতামূলক?' }, options: ['Précis', 'One-sentence summary', 'A list of main points'], answer: 0, whyWrong: [null, 'সাধারণত নয়।', 'সাধারণত নয়।'] }, 'précis-এ শিরোনাম।'),
        q('mcq', 1, 'summary.vs_precis', { prompt: { en: 'The passage ___ a fire at a factory in Howrah.', bn: 'ঠিক reporting verb বাছো।' }, options: ['describes', 'describes about', 'is describing about'], answer: 0, whyWrong: [null, 'about নয়।', 'about নয়, continuous-ও নয়।'] }, 'describes + বস্তু।'),
        q('mcq', 2, 'summary.vs_precis', { prompt: { bn: 'প্রশ্নে "List the main points" — কী লিখবে?' }, options: ['A précis with a title', 'Points / notes', 'An essay'], answer: 1, whyWrong: ['প্রশ্ন বিন্দু চায়।', null, 'অনেক লম্বা।'] }, 'প্রশ্ন যা চায়।'),
        q('mcq', 2, 'summary.vs_precis', { prompt: { bn: 'précis আর summary দুটোতেই কোনটা নিষেধ?' }, options: ['Using your own words', 'Adding your own opinion', 'Writing in third person'], answer: 1, whyWrong: ['দুটোতেই ঠিক।', null, 'দুটোতেই ঠিক।'] }, 'নিজের মত নয়।'),
        q('mcq', 3, 'summary.vs_precis', { prompt: { en: `${NEWS} Sum up the news in one sentence.`, bn: 'এক বাক্য — কে, কী, ফল।' }, options: ['A fire broke out. Eight engines came. No one was hurt.', 'A short-circuit fire destroyed goods at a Howrah factory, but no one was hurt.', 'Fires are dangerous and factories should be careful.'], answer: 1, whyWrong: ['তিন বাক্য।', null, 'নিজের মত — খবরের সারাংশ নয়।'] }, 'এক-বাক্যের summary।'),
        q('mcq', 3, 'summary.vs_precis', { prompt: { en: 'The writer ___ that homework should be limited.', bn: 'যুক্তি দেখানো।' }, options: ['argues', 'argues about', 'is arguing to'], answer: 0, whyWrong: [null, 'that-এর আগে about নয়।', 'ভুল গঠন।'] }, 'argues that — এই নিয়ম।'),
        q('fill', 1, 'summary.vs_precis', { prompt: { en: '___ the passage in about 50 words.', bn: '"সারাংশ লেখো"' }, accept: ['Summarise', 'Summarize'] }, 'summarise — এই নিয়ম।'),
        q('fill', 2, 'summary.vs_precis', { prompt: { en: 'In this story, the writer ___ how a poor boy wins a race.', bn: '"দেখান"' }, accept: ['shows', 'describes', 'tells'] }, 'shows — এই নিয়ম।'),
        q('error', 2, 'summary.vs_precis', { prompt: TAP, segments: ['The writer', 'discusses about', 'the problem of traffic.'], wrong: 1, fix: 'discusses' }, 'discuss + বস্তু।'),
        q('error', 3, 'summary.vs_precis', { prompt: { bn: '"Sum up in one sentence" প্রশ্নের উত্তরে কোন অংশ বাড়তি?' }, segments: ['A fire destroyed goods at a Howrah factory,', 'but no one was hurt.', 'I think factories should be checked more often.'], wrong: 2, fix: '(delete — opinion and a second sentence)' }, 'নিজের মত নয়, এক বাক্য।'),
        q('correct', 2, 'summary.vs_precis', { prompt: { en: 'The passage describes about a fire in a factory.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The passage describes a fire in a factory.', 'The passage describes a fire at a factory.'] }, 'about বাদ।'),
        q('translate', 2, 'summary.vs_precis', { prompt: { bn: 'মূল কথাগুলোর তালিকা করো।' }, accept: ['List the main points.', 'Write the main points.', 'Write down the main points.', 'Note down the main points.'] }, 'main points — এই নিয়ম।'),
        q('translate', 3, 'summary.vs_precis', { prompt: { bn: 'লেখক যুক্তি দেন যে পরীক্ষার চাপ কমানো উচিত।' }, accept: ['The writer argues that exam pressure should be reduced.', 'The author argues that exam pressure should be reduced.', 'The writer argues that the pressure of exams should be reduced.', 'The writer argues that exam pressure should be lowered.'] }, 'argues that — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Method and reporting verbs', bn: 'পদ্ধতি আর reporting verbs' },
      minutes: 12,
      concepts: ['summary.method'],
      learn: 'পাঁচ ধাপ: **১) উদ্দেশ্য বোঝো** — খবর (কী ঘটল), গল্প (কী হলো, কেন), যুক্তি (লেখক কী বলতে চান)। **২) প্রশ্ন করো** — খবরে **Who, What, When, Where, Why, How** (5W + H); গল্পে চরিত্র, সমস্যা, সমাধান; যুক্তিতে দাবি আর কারণ। **৩) উত্তরগুলো নোট করো** — ছোট শব্দে। **৪) নোট থেকে লেখো** — মূল লেখা না দেখে, নিজের বাক্যে। **৫) মেলাও** — তথ্য ঠিক, দৈর্ঘ্য ঠিক। লেখায় **reporting verbs** কাজে লাগে: **describes, explains, argues, suggests, warns, reports, shows** — আর সাধারণত **বর্তমান কাল** (The writer **explains** …)।',
      why: 'summary-তে সবচেয়ে বড় ঝুঁকি হুবহু তুলে ফেলা আর জরুরি তথ্য বাদ দেওয়া। "নোট থেকে লেখো, মূল না দেখে" — এই কৌশলে আপনা থেকে নিজের ভাষা আসে। আর 5W + H প্রশ্নগুলো নিশ্চিত করে কোনো জরুরি তথ্য বাদ যায়নি। reporting verbs ঠিক বাছলে লেখকের উদ্দেশ্যও ফুটে ওঠে।',
      concept: `**উৎস অনুযায়ী প্রশ্ন**

| উৎস | কী খুঁজবে |
|---|---|
| খবর | Who, What, When, Where, Why, How |
| গল্প | কে (চরিত্র) → সমস্যা → কী করল → শেষ |
| যুক্তি / প্রবন্ধ | মূল দাবি → কারণ → সিদ্ধান্ত |
| বক্তৃতা | বক্তা → মূল বার্তা → আহ্বান |

**reporting verbs — কোনটা কখন**

| ক্রিয়া | কখন | উদাহরণ |
|---|---|---|
| describes | ঘটনা / জায়গা | The passage describes a fire. |
| explains | কারণ / প্রক্রিয়া | The writer explains why bees are dying. |
| argues | মত + যুক্তি | The writer argues that exams should be fewer. |
| suggests / recommends | প্রস্তাব | She suggests planting more trees. |
| warns | বিপদ | The article warns that water is running out. |
| reports | খবর | The news reports a fire in Howrah. |

**গঠন**
| argues / explains / warns **that** + clause | suggests **+ -ing** / suggests **that** + clause |`,
      explain: `**নোট — শব্দে, বাক্যে নয়:**
খবরের 5W + H নোট:
- Who: garment factory, Howrah · What: fire · When: Monday night · How: 8 engines, 3 hours · Result: no injuries, goods lost · Why: short circuit (suspected) · Next: owner — safety papers, 1 week

**নোট থেকে লেখা (৩৫ শব্দ):**
"The news reports a fire at a Howrah garment factory on Monday night. Eight engines controlled it in three hours. No one was hurt, but costly goods burnt. A short circuit is suspected, and the owner must submit safety papers."

**suggest-এর গঠন (L4-07):**
- ✓ The writer **suggests planting** more trees.
- ✓ The writer **suggests that** people **plant** more trees.
- ✗ The writer suggests **to plant** more trees.

**"suspect" — সতর্কতা রাখো:**
খবরে "Officials **suspect** a short circuit" — summary-তে "**was caused by** a short circuit" লিখলে নিশ্চিত দাবি হয়ে যায়। ঠিক: "**A short circuit is suspected**"।

reporting verb বাছার সময় লেখকের সুর মনে রাখো — খবর নিরপেক্ষ (reports, describes), সম্পাদকীয় মত দেয় (argues, warns), নির্দেশিকা পরামর্শ দেয় (suggests, recommends)।

**মনে রাখার উপায়:** "5W + H-এ নোট, নোট থেকে লেখা, ক্রিয়ায় লেখকের সুর।"

**পরীক্ষার ফাঁদ:** "The writer suggests to plant more trees." → **The writer suggests planting more trees.**`,
      rules: [
        { formula: 'Purpose → questions (5W + H / story / argument) → notes → write from notes → check', note: 'পাঁচ ধাপ।' },
        { formula: 'describes / explains / argues that / warns that / suggests + -ing — present tense', note: 'reporting verbs — মনে রাখো।' },
      ],
      examples: [
        ex('খবরে হাওড়ার একটা কারখানায় আগুনের কথা বলা হয়েছে।', 'The news reports a fire at a factory in Howrah.', 'reports — মনে রাখো।'),
        ex('লেখক ব্যাখ্যা করেন মৌমাছিরা কেন মারা যাচ্ছে।', 'The writer explains why bees are dying.', 'explains — মনে রাখো।'),
        ex('প্রবন্ধটা সতর্ক করে যে জল ফুরিয়ে আসছে।', 'The article warns that water is running out.', 'warns that — মনে রাখো।'),
        ex('লেখক আরও গাছ লাগানোর পরামর্শ দেন।', 'The writer suggests planting more trees.', 'suggests + -ing — মনে রাখো।'),
        ex('শর্ট সার্কিট সন্দেহ করা হচ্ছে।', 'A short circuit is suspected.', 'সতর্ক ভাষা।'),
        ex('নোট: Who, What, When, Where, Why, How।', 'Notes: Who, What, When, Where, Why, How', '5W + H — মনে রাখো।'),
      ],
      translate: [
        { bn: 'লেখক আরও গাছ লাগানোর পরামর্শ দেন।', en: 'The writer suggests planting more trees.', literal: 'The writer suggests to plant more trees.', note: 'suggest + -ing — মনে রাখো।' },
        { bn: 'প্রবন্ধটা সতর্ক করে যে জল ফুরিয়ে আসছে।', en: 'The article warns that water is running out.' },
        { bn: 'লেখক ব্যাখ্যা করেন মৌমাছিরা কেন মারা যাচ্ছে।', en: 'The writer explains why bees are dying.' },
        { bn: 'শর্ট সার্কিট সন্দেহ করা হচ্ছে।', en: 'A short circuit is suspected.' },
      ],
      rightWrong: [
        { wrong: 'The writer suggests to plant more trees.', right: 'The writer suggests planting more trees.', why: 'suggest + -ing — মনে রাখো।' },
        { wrong: 'The fire was caused by a short circuit.', right: 'A short circuit is suspected to have caused the fire.', why: 'খবরে শুধু সন্দেহ।' },
        { wrong: 'The writer explained why bees are dying.', right: 'The writer explains why bees are dying.', why: 'reporting-এ present।' },
      ],
      mistakes: [
        { title: 'সন্দেহকে নিশ্চিত করা', body: 'মূলে **suspect / may / likely** থাকলে summary-তেও সেই সতর্কতা রাখো।' },
        { title: 'মূল দেখে দেখে লেখা', body: 'নোট করে **মূল ঢেকে** লেখো — তাহলেই নিজের ভাষা আসে।' },
      ],
      realLife: 'থানায় বা অফিসে কোনো ঘটনার সংক্ষিপ্ত বিবরণ (incident summary) লিখতেও 5W + H: **"On 3 March (When), a bike (What) was stolen from the parking lot (Where) …"**',
      revision: [
        'উদ্দেশ্য → প্রশ্ন → নোট → নোট থেকে লেখা → মেলানো।',
        'খবরে 5W + H; গল্পে চরিত্র-সমস্যা-সমাধান; যুক্তিতে দাবি-কারণ।',
        'describes, explains, argues that, warns that, suggests + -ing — present — মনে রাখো।',
        'suspect / may — সতর্কতা রাখো।',
      ],
      items: [
        q('mcq', 1, 'summary.method', { prompt: { en: 'The writer suggests ___ more trees.', bn: 'suggest-এর পরে।' }, options: ['to plant', 'planting', 'plant'], answer: 1, whyWrong: ['to নয়।', null, 'ভুল রূপ।'] }, 'suggest + -ing — এই নিয়ম।'),
        q('mcq', 1, 'summary.method', { prompt: { bn: 'খবরের summary-র জন্য কোন প্রশ্নগুলো সবচেয়ে কাজের?' }, options: ['Who, What, When, Where, Why, How', 'Only "Why?"', 'What is my opinion?'], answer: 0, whyWrong: [null, 'অসম্পূর্ণ।', 'নিজের মত নয়।'] }, '5W + H — এই নিয়ম।'),
        q('mcq', 2, 'summary.method', { prompt: { en: 'An article says danger lies ahead if water is wasted. The best reporting verb is ___.', bn: 'লেখকের সুর।' }, options: ['describes', 'warns', 'enjoys'], answer: 1, whyWrong: ['নিরপেক্ষ — বিপদের সুর নেই।', null, 'মেলে না।'] }, 'warns — এই নিয়ম।'),
        q('mcq', 2, 'summary.method', { prompt: { en: `${NEWS} According to the news, what caused the fire?`, bn: 'সতর্ক ভাষা।' }, options: ['It was definitely a short circuit.', 'A short circuit is suspected.', 'The workers started it.'], answer: 1, whyWrong: ['নিশ্চিত নয় — suspect।', null, 'প্রমাণ নেই।'] }, 'suspect — এই নিয়ম।'),
        q('mcq', 3, 'summary.method', { prompt: { bn: 'নিজের ভাষায় লেখার সবচেয়ে ভালো কৌশল কোনটা?' }, options: ['Copy the passage and change a few words', 'Make notes, cover the passage, then write from the notes', 'Translate the passage into Bengali and back'], answer: 1, whyWrong: ['প্রায় হুবহু।', null, 'সময়সাপেক্ষ, ঝুঁকি।'] }, 'নোট থেকে লেখা।'),
        q('mcq', 3, 'summary.method', { prompt: { en: 'Which sentence uses the reporting verb correctly?', bn: 'গঠন দেখো।' }, options: ['The writer argues that exams cause stress.', 'The writer argues about that exams cause stress.', 'The writer argue that exams cause stress.'], answer: 0, whyWrong: [null, 'about নয়।', 'কর্তা একবচন — argues।'] }, 'argues that — এই নিয়ম।'),
        q('fill', 1, 'summary.method', { prompt: { en: 'The article ___ that water is running out. (warn)', bn: 'present রূপ।' }, accept: ['warns'] }, 'warns — এই নিয়ম।'),
        q('fill', 2, 'summary.method', { prompt: { en: `${NEWS} The fire was controlled by eight engines in ___ hours.`, bn: 'সংখ্যা।' }, accept: ['three', '3'] }, 'detail — এই নিয়ম।'),
        q('error', 2, 'summary.method', { prompt: TAP, segments: ['The report', 'suggests to build', 'more fire stations.'], wrong: 1, fix: 'suggests building' }, 'suggest + -ing — এই নিয়ম।'),
        q('error', 3, 'summary.method', { prompt: { bn: 'খবরের summary-তে কোন অংশ মূলের চেয়ে বেশি দাবি করে?' }, segments: ['A fire hit a Howrah factory,', 'no one was hurt,', 'and it was certainly caused by a short circuit.'], wrong: 2, fix: 'and a short circuit is suspected.' }, 'সন্দেহ রাখো।'),
        q('correct', 2, 'summary.method', { prompt: { en: 'The writer suggests to save water.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The writer suggests saving water.', 'The writer suggests that we save water.', 'The writer suggests that people save water.'] }, 'suggest + -ing — এই নিয়ম।'),
        q('translate', 2, 'summary.method', { prompt: { bn: 'প্রবন্ধটা সতর্ক করে যে জল ফুরিয়ে আসছে।' }, accept: ['The article warns that water is running out.', 'The essay warns that water is running out.', 'The article warns that water is running short.', 'The article warns that we are running out of water.'] }, 'warns that — এই নিয়ম।'),
        q('translate', 3, 'summary.method', { prompt: { bn: 'লেখক ব্যাখ্যা করেন মৌমাছিরা কেন মারা যাচ্ছে।' }, accept: ['The writer explains why bees are dying.', 'The author explains why bees are dying.', 'The writer explains why the bees are dying.'] }, 'explains why — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Practice: news and story', bn: 'অনুশীলন — খবর আর গল্প' },
      minutes: 14,
      concepts: ['summary.practice'],
      learn: 'দুটো মৌলিক লেখায় অনুশীলন। **গল্প (১০৩ শব্দ):** "Raju sold tea at Bandel station. Every morning he watched students hurry to the college across the tracks, and he wished he could join them. One evening, a retired teacher who often bought tea from him noticed Raju reading an old newspaper. The teacher began to give him lessons on the platform after the last train left. For three years, Raju studied by the dim station lamp after work. Many passengers laughed at him, but he did not give up. Last month, the same college admitted him, and the station staff gave him a farewell with sweets. Raju still sells tea on Sundays." **নমুনা summary (৩৩ শব্দ):** "The story shows how Raju, a tea-seller at Bandel station, studied for three years with a retired teacher\'s help despite mockery, and finally won admission to the college he had always dreamed of."',
      why: 'খবর আর গল্প — দুটো সবচেয়ে চেনা উৎস। গল্পের summary-তে অনেকে হয় পুরো গল্প আবার বলে ফেলে, নয় শেষটা (ফল) বাদ দেয়। নমুনা দেখে বোঝো কোন বিবরণ বাদ যায় (মিষ্টি, রবিবার) আর কোনটা অপরিহার্য (সমস্যা, চেষ্টা, ফল)।',
      concept: `**গল্প — চরিত্র → সমস্যা → চেষ্টা → ফল**

| অংশ | গল্পে | summary-তে |
|---|---|---|
| চরিত্র | Raju, tea-seller, Bandel station | Raju, a tea-seller at Bandel station |
| সমস্যা / স্বপ্ন | wished to join the college | the college he had always dreamed of |
| সাহায্য | retired teacher, lessons on platform | with a retired teacher's help |
| চেষ্টা | three years, dim lamp, laughed at | studied for three years despite mockery |
| ফল | college admitted him | finally won admission |
| বাদ | old newspaper, sweets, Sundays | — |

**খবর — নোট থেকে ৩টে মাপ**

| মাপ | summary |
|---|---|
| এক বাক্য (≈ ২০) | A suspected short-circuit fire destroyed goods at a Howrah factory, but no one was hurt. |
| ছোট (≈ ৩৫) | The news reports a fire at a Howrah garment factory on Monday night. Eight engines controlled it in three hours. No one was hurt, but costly goods burnt. A short circuit is suspected. |
| বিন্দু | • Fire at Howrah garment factory, Monday night • 8 engines, 3 hours • No injuries; goods lost • Short circuit suspected • Owner to submit safety papers in a week |`,
      explain: `**গল্পের এক-বাক্য summary — "কে + কী চাইল + কী করল + কী হলো":**
"A Bandel tea-seller studied for years with a teacher's help and finally entered college."

**কী বাদ দিলে ক্ষতি নেই:**
- বর্ণনার রং: dim lamp, old newspaper, sweets।
- শেষের ছোট তথ্য: still sells tea on Sundays।
- কারা হাসত — "despite mockery" দুই শব্দে।

**কী বাদ দিলে গল্প ভেঙে যায়:**
- **ফল** — কলেজে ভর্তি। ফল ছাড়া summary অসম্পূর্ণ।
- **সাহায্য** — শিক্ষক না থাকলে গল্পের মোড় বোঝা যায় না।

**গল্পের summary-র কাল:**
- frame বর্তমানে: "The story **shows** how Raju **studied** …" (frame present, ঘটনা past) ✓
- বা পুরোটা অতীতে: "Raju, a tea-seller, **studied** … and **won** admission." ✓

**despite + নামপদ (L5-11):** despite **mockery** / despite **being laughed at** ✓ — despite **people laughed** ✗।

**মনে রাখার উপায়:** "গল্পে — কে, কী চায়, কে সাহায্য করে, কী চেষ্টা, কী ফল; খবরে — 5W + H।"

**পরীক্ষার ফাঁদ:** গল্পের summary শেষ হলো "… he studied under the station lamp." — ফল (কলেজে ভর্তি) বাদ পড়ল; summary অসম্পূর্ণ।`,
      rules: [
        { formula: 'Story: character → wish/problem → help → effort → result (never drop the result)', note: 'গল্পের কাঠামো।' },
        { formula: 'News: notes in 5W + H → one sentence / short paragraph / points as asked', note: 'খবরের তিন মাপ।' },
      ],
      examples: [
        ex('রাজু, বান্ডেল স্টেশনের চা-বিক্রেতা।', 'Raju, a tea-seller at Bandel station', 'চরিত্র।'),
        ex('এক অবসরপ্রাপ্ত শিক্ষকের সাহায্যে।', 'with a retired teacher\'s help', 'সাহায্য।'),
        ex('উপহাস সত্ত্বেও তিন বছর পড়ল।', 'He studied for three years despite mockery.', 'চেষ্টা।'),
        ex('শেষে কলেজে ভর্তি হলো।', 'He finally won admission to the college.', 'ফল।'),
        ex('এক বাক্যে গল্প।', 'A Bandel tea-seller studied for years with a teacher\'s help and finally entered college.', 'এক-বাক্য।'),
        ex('খবর এক বাক্যে।', 'A suspected short-circuit fire destroyed goods at a Howrah factory, but no one was hurt.', 'এক-বাক্য।'),
      ],
      translate: [
        { bn: 'উপহাস সত্ত্বেও সে তিন বছর পড়ল।', en: 'He studied for three years despite mockery.', literal: 'Despite people laughed, he studied three years.', note: 'despite + নামপদ।' },
        { bn: 'শেষে সে কলেজে ভর্তি হলো।', en: 'He finally got admission to the college.' },
        { bn: 'এক অবসরপ্রাপ্ত শিক্ষক তাকে সাহায্য করলেন।', en: 'A retired teacher helped him.' },
        { bn: 'গল্পটা দেখায় পরিশ্রম কীভাবে স্বপ্ন সত্যি করে।', en: 'The story shows how hard work makes dreams come true.' },
      ],
      rightWrong: [
        { wrong: 'Despite people laughed at him, Raju studied.', right: 'Despite being laughed at, Raju studied.', why: 'despite + নামপদ / -ing।' },
        { wrong: 'Raju studied under the station lamp. (end)', right: 'Raju studied for three years and finally won admission to the college.', why: 'ফল বাদ নয়।' },
        { wrong: 'The station staff gave him sweets and he still sells tea on Sundays.', right: 'Raju finally won admission to the college.', why: 'ছোট বিবরণ বাদ।' },
      ],
      mistakes: [
        { title: 'গল্পের ফল বাদ', body: 'summary-র শেষ বাক্যে **ফল** থাকবেই — কী হলো শেষে।' },
        { title: 'রঙিন বিবরণ রাখা', body: 'dim lamp, sweets, old newspaper — গল্পের সৌন্দর্য, summary-র বোঝা।' },
      ],
      realLife: 'সিনেমা দেখে বন্ধুকে এক লাইনে বলা — "একটা গরিব ছেলে অনেক বাধা পেরিয়ে ক্রিকেটার হয়" — এটাই গল্পের এক-বাক্যের summary: **কে, কী চাইল, কী করল, কী হলো।**',
      revision: [
        'গল্প: চরিত্র → স্বপ্ন / সমস্যা → সাহায্য → চেষ্টা → ফল।',
        'খবর: 5W + H নোট → এক বাক্য / ছোট অনুচ্ছেদ / বিন্দু।',
        'রঙিন বিবরণ বাদ; ফল কখনো বাদ নয়।',
        'despite + নামপদ / -ing।',
      ],
      items: [
        q('mcq', 1, 'summary.practice', { prompt: { bn: 'রাজুর গল্পের summary-তে কোনটা অবশ্যই থাকবে?' }, options: ['He got sweets at the farewell.', 'He finally won admission to the college.', 'He still sells tea on Sundays.'], answer: 1, whyWrong: ['ছোট বিবরণ।', null, 'ছোট বিবরণ।'] }, 'ফল।'),
        q('mcq', 1, 'summary.practice', { prompt: { bn: 'রাজুর গল্পে কে সাহায্য করেছিল?' }, options: ['A station master', 'A retired teacher', 'A college student'], answer: 1, whyWrong: ['গল্পে নেই।', null, 'গল্পে নেই।'] }, 'detail — এই নিয়ম।'),
        q('mcq', 2, 'summary.practice', { prompt: { en: 'Choose the best one-sentence summary of Raju\'s story.', bn: 'কে + চেষ্টা + ফল।' }, options: ['Raju sold tea at Bandel station.', 'A Bandel tea-seller studied for years with a teacher\'s help and finally entered college.', 'Passengers laughed at a boy.'], answer: 1, whyWrong: ['শুধু শুরু।', null, 'একটা অংশ।'] }, 'এক-বাক্য।'),
        q('mcq', 2, 'summary.practice', { prompt: { en: '___ being laughed at, Raju kept studying.', bn: 'নামপদ / -ing-এর আগে।' }, options: ['Although', 'Despite', 'Because'], answer: 1, whyWrong: ['clause লাগে।', null, 'অর্থ উল্টো।'] }, 'despite + -ing — এই নিয়ম।'),
        q('mcq', 3, 'summary.practice', { prompt: { en: `${NEWS} Choose the best point-form summary.`, bn: 'বিন্দু — জরুরি তথ্য।' }, options: ['• Fire • Howrah • Monday', '• Fire at Howrah factory, Monday night • No injuries; goods lost • Short circuit suspected • Owner to submit safety papers', '• I feel sad • Fires are bad'], answer: 1, whyWrong: ['খুব অসম্পূর্ণ।', null, 'নিজের মত।'] }, 'বিন্দু-summary।'),
        q('mcq', 3, 'summary.practice', { prompt: { bn: 'রাজুর গল্পের summary-তে "the dim station lamp" নিয়ে কী করবে?' }, options: ['Keep it — it is the main idea', 'Drop it — it is descriptive colour', 'Make it the title'], answer: 1, whyWrong: ['মূল ভাব নয়।', null, 'শিরোনাম লাগে না, আর এটা বিবরণ।'] }, 'রঙিন বিবরণ বাদ।'),
        q('fill', 1, 'summary.practice', { prompt: { en: 'Raju studied for ___ years by the station lamp.', bn: 'সংখ্যা।' }, accept: ['three', '3'] }, 'detail — এই নিয়ম।'),
        q('fill', 2, 'summary.practice', { prompt: { en: 'The story ___ how hard work makes dreams come true.', bn: 'ঠিক reporting verb বাছো।' }, accept: ['shows'] }, 'shows — এই নিয়ম।'),
        q('error', 2, 'summary.practice', { prompt: TAP, segments: ['Despite people laughed at him,', 'Raju studied hard', 'and entered college.'], wrong: 0, fix: 'Despite being laughed at,' }, 'despite + -ing — এই নিয়ম।'),
        q('error', 3, 'summary.practice', { prompt: { bn: 'রাজুর গল্পের summary-তে কোন অংশ বাদ দেওয়া উচিত?' }, segments: ['Raju, a tea-seller, studied with a teacher\'s help,', 'the staff gave him sweets and he sells tea on Sundays,', 'and he finally entered college.'], wrong: 1, fix: 'he kept going despite mockery,' }, 'ছোট বিবরণ বাদ।'),
        q('order', 2, 'summary.practice', { prompt: { bn: 'গল্পের summary-র অংশগুলো ক্রমে সাজাও।' }, answer: ['Raju, a tea-seller, dreamed of college.', 'A retired teacher began to teach him.', 'He studied for three years despite mockery.', 'Finally, the college admitted him.'] }, 'চরিত্র → সাহায্য → চেষ্টা → ফল।'),
        q('translate', 2, 'summary.practice', { prompt: { bn: 'এক অবসরপ্রাপ্ত শিক্ষক তাকে সাহায্য করলেন।' }, accept: ['A retired teacher helped him.'] }, 'retired teacher — এই নিয়ম।'),
        q('translate', 3, 'summary.practice', { prompt: { bn: 'উপহাস সত্ত্বেও সে তিন বছর পড়ল।' }, accept: ['He studied for three years despite mockery.', 'Despite mockery, he studied for three years.', 'He studied for three years in spite of mockery.', 'In spite of mockery, he studied for three years.', 'Despite being mocked, he studied for three years.'] }, 'despite — এই নিয়ম।'),
      ],
    }),
  ],
};
