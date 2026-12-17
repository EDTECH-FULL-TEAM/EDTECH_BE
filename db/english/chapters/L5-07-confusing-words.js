'use strict';

/**
 * L5-07 Confusing Words. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: look-alike pairs (affect / effect, accept / except, advice / advise, principal / principle, stationary /
 * stationery, loose / lose); sound-alike words (their / there / they're, its / it's, your / you're, whose / who's,
 * weather / whether); and confusions that come from Bengali (say / tell / speak / talk, see / look / watch,
 * hear / listen, bring / take, rob / steal, win / beat).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L5-07-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-07',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'গুলিয়ে যাওয়া শব্দ: দেখতে কাছাকাছি (affect / effect, accept / except, advice / advise, principal / principle); শুনতে এক (their / there / they\'re, its / it\'s, weather / whether); আর বাংলার প্রভাবে যে জোড়া গুলিয়ে যায় (say / tell, see / look / watch, hear / listen, rob / steal, win / beat)।',
    en: 'Confusing words: look-alike pairs, sound-alike words and Bengali-specific confusions.',
  },
  prerequisites: ['L5-01', 'L5-06'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Look-alike pairs', bn: 'দেখতে কাছাকাছি শব্দজোড়া' },
      minutes: 14,
      concepts: ['confuse.lookalike'],
      learn: 'কিছু শব্দ বানানে প্রায় এক, কিন্তু অর্থ আর পদ আলাদা। **affect** (ক্রিয়া — প্রভাবিত করা) / **effect** (নামপদ — ফল, প্রভাব); **accept** (গ্রহণ করা) / **except** (ছাড়া); **advice** (নামপদ — পরামর্শ) / **advise** (ক্রিয়া — পরামর্শ দেওয়া); **principal** (প্রধান / অধ্যক্ষ) / **principle** (নীতি); **stationary** (স্থির) / **stationery** (লেখার সরঞ্জাম); **loose** (ঢিলে) / **lose** (হারানো)। প্রায়ই একটা নামপদ, অন্যটা ক্রিয়া — বাক্যে কোন পদ লাগবে দেখলেই উত্তর মেলে।',
      why: 'চাকরির পরীক্ষার spelling, fill in the blanks আর error spotting-এ এই জোড়াগুলো খুব নিয়মিত আসে। লেখাতেও ভুল শব্দ বসালে অর্থ পাল্টে যায় — "The Principle of our school" লিখলে "অধ্যক্ষ" নয়, "নীতি" হয়ে যায়। কম্পিউটারের বানান-পরীক্ষাও এই ভুল ধরে না, কারণ দুটোই আসল শব্দ।',
      concept: `**জোড়া, পদ আর অর্থ**

| শব্দ | পদ | অর্থ | উদাহরণ |
|---|---|---|---|
| affect | ক্রিয়া | প্রভাবিত করা | Smoking **affects** health. |
| effect | নামপদ | প্রভাব, ফল | Smoking has a bad **effect** on health. |
| accept | ক্রিয়া | গ্রহণ করা | Please **accept** my gift. |
| except | preposition | ছাড়া | Everyone came **except** Rahul. |
| advice | নামপদ | পরামর্শ | Thank you for your **advice**. |
| advise | ক্রিয়া | পরামর্শ দেওয়া | I **advise** you to rest. |
| practice | নামপদ | অনুশীলন | Practice makes perfect. |
| practise | ক্রিয়া (ব্রিটিশ) | অনুশীলন করা | Practise every day. |
| principal | নামপদ / বিশেষণ | অধ্যক্ষ / প্রধান | our **principal** |
| principle | নামপদ | নীতি | a man of **principle** |
| stationary | বিশেষণ | স্থির | a **stationary** bus |
| stationery | নামপদ | কাগজ-কলম | a **stationery** shop |
| loose | বিশেষণ | ঢিলে | a **loose** shirt |
| lose | ক্রিয়া | হারানো | Don't **lose** your ticket. |`,
      explain: `**c = নামপদ, s = ক্রিয়া (ব্রিটিশ বানানে):**
| নামপদ (c) | ক্রিয়া (s) |
|---|---|
| advice | advise |
| practice | practise |
| licence | license |
| device (যন্ত্র) | devise (উদ্ভাবন করা) |

**আরও জোড়া:**
| জোড়া | পার্থক্য |
|---|---|
| desert / dessert | মরুভূমি (বা ত্যাগ করা) / মিষ্টি খাবার (দুটো s — মিষ্টি বেশি!) |
| complement / compliment | পরিপূরক / প্রশংসা |
| personal / personnel | ব্যক্তিগত / কর্মীবৃন্দ |
| quiet / quite | চুপচাপ / বেশ, যথেষ্ট |
| later / latter | পরে / (দুটোর মধ্যে) শেষেরটি |
| council / counsel | পরিষদ / পরামর্শ |
| eligible / illegible | যোগ্য / অপাঠ্য |

**affect / effect মনে রাখার কৌশল:**
- **A**ffect = **A**ction (ক্রিয়া); **E**ffect = **E**nd result (ফল)।

**principal মনে রাখার কৌশল:** The princi**pal** is my **pal** (বন্ধু) — অধ্যক্ষ মানুষ, তাই pal।

**stationery মনে রাখার কৌশল:** stationer**y** — pap**e**r, **e** for envelope; stationary — st**a**nd still, **a** for still।

এই জোড়াগুলোর জন্য একটা আলাদা পাতা রাখো — বাঁদিকে শব্দ, ডানদিকে নিজের বানানো মনে রাখার কৌশল। নিজের বানানো কৌশল অন্যের দেওয়া কৌশলের চেয়ে বেশি দিন মনে থাকে।

**মনে রাখার উপায়:** "আগে পদ দেখো — নামপদ চাই না ক্রিয়া? তারপর বানান।"

**পরীক্ষার ফাঁদ:** "The new rule will effect all students." → **The new rule will affect all students.** (ক্রিয়া — affect)`,
      rules: [
        { formula: 'affect (verb) · effect (noun) · advise (verb) · advice (noun)', note: 'পদ দেখে শব্দ বাছো।' },
        { formula: 'principal (head) · principle (rule) · stationery (paper) · stationary (still)', note: 'বানানের কৌশল মনে রাখো।' },
      ],
      examples: [
        ex('ধূমপান স্বাস্থ্যের ক্ষতি করে।', 'Smoking affects health.', 'ক্রিয়া — affect।'),
        ex('ওষুধটার ভালো প্রভাব পড়েছে।', 'The medicine had a good effect.', 'নামপদ — effect।'),
        ex('রাহুল ছাড়া সবাই এসেছিল।', 'Everyone came except Rahul.', 'ছাড়া — except।'),
        ex('আমি তোমাকে বিশ্রাম নিতে পরামর্শ দিচ্ছি।', 'I advise you to take rest.', 'ক্রিয়া — advise।'),
        ex('আমাদের অধ্যক্ষ খুব কড়া।', 'Our principal is very strict.', 'অধ্যক্ষ — principal।'),
        ex('সে একজন নীতিবান মানুষ।', 'He is a man of principle.', 'নীতি — principle।'),
      ],
      translate: [
        { bn: 'আমি তোমাকে বিশ্রাম নিতে পরামর্শ দিচ্ছি।', en: 'I advise you to take rest.', literal: 'I advice you to take rest.', note: 'ক্রিয়া — advise।' },
        { bn: 'রাহুল ছাড়া সবাই এসেছিল।', en: 'Everyone came except Rahul.', literal: 'Everyone came accept Rahul.', note: 'ছাড়া — except।' },
        { bn: 'আমাদের অধ্যক্ষ খুব কড়া।', en: 'Our principal is very strict.' },
        { bn: 'আমি একটা স্টেশনারি দোকান থেকে খাতা কিনলাম।', en: 'I bought a notebook from a stationery shop.' },
      ],
      rightWrong: [
        { wrong: 'The new rule will effect all students.', right: 'The new rule will affect all students.', why: 'ক্রিয়া — affect।' },
        { wrong: 'He gave me a good advise.', right: 'He gave me some good advice.', why: 'নামপদ — advice (অগণনীয়)।' },
        { wrong: 'The Principle of our school is kind.', right: 'The Principal of our school is kind.', why: 'অধ্যক্ষ — principal।' },
      ],
      mistakes: [
        { title: 'loose আর lose', body: '**Don\'t loose your bag** ✗ → **Don\'t lose your bag** (হারানো)। **loose** — ঢিলে।' },
        { title: 'quiet আর quite', body: '**quiet** — চুপচাপ (Be quiet!); **quite** — বেশ (quite good)।' },
      ],
      realLife: 'নোটিসে: **"The Principal advises all students to buy their stationery before the exam. Mobile phones are not accepted in the hall, except in an emergency. Late arrival will affect your marks."**',
      revision: [
        'affect — ক্রিয়া; effect — নামপদ।',
        'accept — গ্রহণ; except — ছাড়া।',
        'advice / practice — নামপদ; advise / practise — ক্রিয়া।',
        'principal — অধ্যক্ষ; principle — নীতি; stationery — কাগজ-কলম; stationary — স্থির।',
      ],
      items: [
        q('mcq', 1, 'confuse.lookalike', { prompt: { en: 'Everyone passed ___ Rina.', bn: '"রিনা ছাড়া"' }, options: ['accept', 'except', 'expect'], answer: 1, whyWrong: ['accept — গ্রহণ করা।', null, 'expect — আশা করা।'] }, 'except — এই নিয়ম।'),
        q('mcq', 1, 'confuse.lookalike', { prompt: { en: 'Thank you for your ___.', bn: 'নামপদ লাগবে।' }, options: ['advise', 'advice', 'advised'], answer: 1, whyWrong: ['ক্রিয়া।', null, 'ক্রিয়ার রূপ।'] }, 'advice — নামপদ।'),
        q('mcq', 2, 'confuse.lookalike', { prompt: { en: 'Too much screen time can ___ your eyes.', bn: 'ক্রিয়া লাগবে।' }, options: ['effect', 'affect', 'effects'], answer: 1, whyWrong: ['নামপদ।', null, 'নামপদ।'] }, 'affect — ক্রিয়া।'),
        q('mcq', 2, 'confuse.lookalike', { prompt: { en: 'I bought pens and paper from the ___ shop.', bn: '"কাগজ-কলমের দোকান"' }, options: ['stationary', 'stationery', 'station'], answer: 1, whyWrong: ['স্থির।', null, 'অর্থ নয়।'] }, 'stationery — এই নিয়ম।'),
        q('mcq', 3, 'confuse.lookalike', { prompt: { en: 'Honesty is the first ___ of my life.', bn: '"নীতি"' }, options: ['principal', 'principle', 'principally'], answer: 1, whyWrong: ['অধ্যক্ষ / প্রধান।', null, 'ক্রিয়াবিশেষণ।'] }, 'principle — এই নিয়ম।'),
        q('mcq', 3, 'confuse.lookalike', { prompt: { en: 'This shirt is too ___; I need a smaller size.', bn: '"ঢিলে"' }, options: ['lose', 'loose', 'loss'], answer: 1, whyWrong: ['হারানো।', null, 'ক্ষতি।'] }, 'loose — এই নিয়ম।'),
        q('fill', 1, 'confuse.lookalike', { prompt: { en: 'Please be ___; the baby is sleeping. (quiet / quite)', bn: 'ঠিক শব্দ লেখো।' }, accept: ['quiet'] }, 'quiet — চুপচাপ।'),
        q('fill', 2, 'confuse.lookalike', { prompt: { en: 'The doctor ___ me to drink more water. (advice / advised)', bn: 'ঠিক শব্দ লেখো।' }, accept: ['advised'] }, 'advise — ক্রিয়া।'),
        q('error', 2, 'confuse.lookalike', { prompt: TAP, segments: ['The heavy rain', 'will effect', 'the rice crop this year.'], wrong: 1, fix: 'will affect' }, 'ক্রিয়া — affect।'),
        q('error', 3, 'confuse.lookalike', { prompt: TAP, segments: ['The Principle of our college', 'has announced', 'a holiday tomorrow.'], wrong: 0, fix: 'The Principal of our college' }, 'অধ্যক্ষ — principal।'),
        q('correct', 2, 'confuse.lookalike', { prompt: { en: 'Don\'t loose your admit card.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Don\'t lose your admit card.'] }, 'lose — হারানো।'),
        q('translate', 2, 'confuse.lookalike', { prompt: { bn: 'রাহুল ছাড়া সবাই এসেছিল।' }, accept: ['Everyone came except Rahul.', 'Everybody came except Rahul.', 'All came except Rahul.', 'Everyone except Rahul came.'] }, 'except — এই নিয়ম।'),
        q('translate', 3, 'confuse.lookalike', { prompt: { bn: 'আমি তোমাকে বিশ্রাম নিতে পরামর্শ দিচ্ছি।' }, accept: ['I advise you to take rest.', 'I advise you to rest.', 'I advise you to take some rest.', 'I am advising you to take rest.'] }, 'advise — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Sound-alike words', bn: 'শুনতে এক, লেখায় আলাদা' },
      minutes: 12,
      concepts: ['confuse.homophones'],
      learn: 'কিছু শব্দ **উচ্চারণে এক**, কিন্তু বানান আর অর্থ আলাদা (homophone)। সবচেয়ে বেশি ভুল হয় সর্বনাম আর তার সংক্ষিপ্ত রূপে: **their** (তাদের) / **there** (সেখানে) / **they\'re** (they are); **its** (এর) / **it\'s** (it is); **your** (তোমার) / **you\'re** (you are); **whose** (কার) / **who\'s** (who is)। আরও: **weather** (আবহাওয়া) / **whether** (কিনা), **peace** (শান্তি) / **piece** (টুকরো), **brake** (গাড়ির ব্রেক) / **break** (ভাঙা), **right** (ঠিক) / **write** (লেখা), **site** (জায়গা) / **sight** (দৃষ্টি)।',
      why: 'কথায় এদের পার্থক্য বোঝা যায় না, তাই লেখায় ভুল খুব বেশি হয় — dictation, চিঠি, পরীক্ষার উত্তর। "Its raining", "Your welcome", "There house" — এগুলো শিক্ষিত মানুষের লেখাতেও দেখা যায়, আর পরীক্ষক এগুলোকে গুরুতর ভুল হিসেবে ধরেন।',
      concept: `**সর্বনাম বনাম সংক্ষিপ্ত রূপ**

| শব্দ | অর্থ | পরীক্ষা | উদাহরণ |
|---|---|---|---|
| their | তাদের | — | **Their** house is big. |
| there | সেখানে / আছে | — | Put it **there**. / **There** is a dog. |
| they're | they are | "they are" বসিয়ে দেখো | **They're** coming. |
| its | এর (অধিকার) | — | The dog wagged **its** tail. |
| it's | it is / it has | "it is" বসিয়ে দেখো | **It's** raining. |
| your | তোমার | — | Is this **your** pen? |
| you're | you are | "you are" বসিয়ে দেখো | **You're** late. |
| whose | কার | — | **Whose** bag is this? |
| who's | who is | "who is" বসিয়ে দেখো | **Who's** at the door? |

**অন্য homophone**
| জোড়া | অর্থ |
|---|---|
| weather / whether | আবহাওয়া / কিনা |
| peace / piece | শান্তি / টুকরো |
| brake / break | ব্রেক / ভাঙা, বিরতি |
| right / write | ঠিক, ডান / লেখা |
| site / sight | জায়গা / দৃষ্টি, দৃশ্য |
| hole / whole | গর্ত / সম্পূর্ণ |
| fare / fair | ভাড়া / মেলা, ন্যায্য |
| steel / steal | ইস্পাত / চুরি করা |`,
      explain: `**সবচেয়ে কাজের পরীক্ষা — পুরো রূপ বসিয়ে পড়ো:**
- "**It's** tail is long." → "**It is** tail is long" — অর্থহীন, তাই **its।**
- "**Your** welcome." → "**You are** welcome" ঠিক অর্থ, তাই **You're welcome।**
- "**There** going home." → "**They are** going home" — তাই **They're।**

**its-এ কখনও apostrophe নেই (অধিকার বোঝাতে):**
- his, her, its, ours, yours, theirs — কোনো অধিকারবাচক সর্বনামে apostrophe নেই।
- the dog's tail (নামপদে apostrophe) কিন্তু **its** tail।

**there-র দুই কাজ:**
- জায়গা: Put the box **there**.
- অস্তিত্ব: **There** are ten students. (L3-13)

**weather / whether:**
- The **weather** is cloudy. (আবহাওয়া)
- I don't know **whether** he will come. (কিনা)

**আরও কিছু:**
| জোড়া | অর্থ |
|---|---|
| hear / here | শোনা / এখানে |
| knew / new | জানত / নতুন |
| our / hour | আমাদের / ঘণ্টা |
| than / then | চেয়ে (তুলনা) / তারপর, তখন |

than আর then উচ্চারণে পুরো এক নয়, তবু বাঙালিরা গুলিয়ে ফেলে — তুলনায় **than** (taller than me), সময়ে **then** (and then he left)।

লেখা শেষ করে একবার শুধু এই শব্দগুলো খুঁজে দেখো — its, your, their, there, whose। প্রতিটায় পুরো রূপ বসিয়ে পড়ো। দু-মিনিটের এই পরীক্ষা অনেক নম্বর বাঁচায়।

**মনে রাখার উপায়:** "apostrophe দেখলে পুরো রূপ বসাও — it's = it is, you're = you are, they're = they are।"

**পরীক্ষার ফাঁদ:** "The company has changed it's logo." → **The company has changed its logo.**`,
      rules: [
        { formula: 'it\'s = it is · you\'re = you are · they\'re = they are · who\'s = who is', note: 'পুরো রূপ বসিয়ে পরীক্ষা করো।' },
        { formula: 'possessives have no apostrophe: its, your, their, whose', note: 'অধিকারবাচক সর্বনামে apostrophe নেই।' },
      ],
      examples: [
        ex('বৃষ্টি হচ্ছে।', 'It\'s raining.', 'it is — মনে রাখো।'),
        ex('কুকুরটা লেজ নাড়ল।', 'The dog wagged its tail.', 'অধিকার — its।'),
        ex('তারা বাড়ি যাচ্ছে।', 'They\'re going home.', 'they are — মনে রাখো।'),
        ex('তাদের বাড়িটা বড়।', 'Their house is big.', 'তাদের — their।'),
        ex('ব্যাগটা কার?', 'Whose bag is this?', 'কার — whose।'),
        ex('সে আসবে কিনা জানি না।', 'I don\'t know whether he will come.', 'কিনা — whether।'),
      ],
      translate: [
        { bn: 'কুকুরটা লেজ নাড়ল।', en: 'The dog wagged its tail.', literal: 'The dog wagged it\'s tail.', note: 'অধিকারে apostrophe নেই।' },
        { bn: 'তুমি দেরি করেছ।', en: 'You\'re late.', literal: 'Your late.', note: 'you are — মনে রাখো।' },
        { bn: 'তাদের বাড়িটা বড়।', en: 'Their house is big.' },
        { bn: 'সে আসবে কিনা জানি না।', en: 'I don\'t know whether he will come.' },
      ],
      rightWrong: [
        { wrong: 'The company changed it\'s name.', right: 'The company changed its name.', why: 'অধিকার — its।' },
        { wrong: 'Your welcome.', right: 'You\'re welcome.', why: 'you are welcome — মনে রাখো।' },
        { wrong: 'There going to the market.', right: 'They\'re going to the market.', why: 'they are — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'than আর then', body: 'তুলনায় **than** (better than this); সময়ে **then** (then we left)।' },
        { title: 'brake আর break', body: 'গাড়ির **brake;** ভাঙা বা বিরতি **break** — a tea **break।**' },
      ],
      realLife: 'মেসেজে: **"Hi! It\'s Rina. Your parcel is here. Their shop is closed, so I left it there with the guard. Whose phone number should I give him? Let me know whether you\'re coming today."**',
      revision: [
        'their — তাদের; there — সেখানে; they\'re — they are।',
        'its — এর; it\'s — it is; your — তোমার; you\'re — you are।',
        'whose — কার; who\'s — who is।',
        'weather / whether, peace / piece, brake / break, than / then — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'confuse.homophones', { prompt: { en: '___ raining heavily outside.', bn: '"বাইরে জোরে বৃষ্টি হচ্ছে"' }, options: ['Its', 'It\'s', 'Its\''], answer: 1, whyWrong: ['অধিকার নয়।', null, 'শব্দ নেই।'] }, 'it is — it\'s — এই নিয়ম।'),
        q('mcq', 1, 'confuse.homophones', { prompt: { en: 'The children lost ___ ball in the pond.', bn: '"তাদের"' }, options: ['there', 'their', 'they\'re'], answer: 1, whyWrong: ['সেখানে।', null, 'they are — মনে রাখো।'] }, 'their — এই নিয়ম।'),
        q('mcq', 2, 'confuse.homophones', { prompt: { en: 'The bird built ___ nest on the tree.', bn: 'অধিকার।' }, options: ['it\'s', 'its', 'it is'], answer: 1, whyWrong: ['it is — মনে রাখো।', null, 'অর্থহীন।'] }, 'its — এই নিয়ম।'),
        q('mcq', 2, 'confuse.homophones', { prompt: { en: 'I am not sure ___ the train is on time.', bn: '"কিনা"' }, options: ['weather', 'whether', 'wether'], answer: 1, whyWrong: ['আবহাওয়া।', null, 'ভুল বানান।'] }, 'whether — এই নিয়ম।'),
        q('mcq', 3, 'confuse.homophones', { prompt: { en: '___ book is lying on the floor?', bn: '"কার বই?"' }, options: ['Who\'s', 'Whose', 'Whos'], answer: 1, whyWrong: ['who is — মনে রাখো।', null, 'শব্দ নেই।'] }, 'whose — এই নিয়ম।'),
        q('mcq', 3, 'confuse.homophones', { prompt: { en: 'My brother is taller ___ me.', bn: 'তুলনা।' }, options: ['then', 'than', 'that'], answer: 1, whyWrong: ['সময়।', null, 'অর্থ নয়।'] }, 'than — তুলনা।'),
        q('fill', 1, 'confuse.homophones', { prompt: { en: 'Thank you! — ___ welcome. (Your / You\'re)', bn: 'ঠিক রূপ লেখো।' }, accept: ['You\'re'] }, 'you are — এই নিয়ম।'),
        q('fill', 2, 'confuse.homophones', { prompt: { en: 'The driver pressed the ___ suddenly. (brake / break)', bn: 'ঠিক শব্দ লেখো।' }, accept: ['brake'] }, 'brake — এই নিয়ম।'),
        q('error', 2, 'confuse.homophones', { prompt: TAP, segments: ['The school has changed', 'it\'s timing', 'from next Monday.'], wrong: 1, fix: 'its timing' }, 'অধিকার — its।'),
        q('error', 3, 'confuse.homophones', { prompt: TAP, segments: ['My friends said', 'there coming', 'to the fair tomorrow.'], wrong: 1, fix: 'they\'re coming' }, 'they are — এই নিয়ম।'),
        q('correct', 2, 'confuse.homophones', { prompt: { en: 'Your late again!', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['You\'re late again!'] }, 'you are — এই নিয়ম।'),
        q('translate', 2, 'confuse.homophones', { prompt: { bn: 'ব্যাগটা কার?' }, accept: ['Whose bag is this?', 'Whose bag is it?', 'Whose is this bag?', 'Whose bag is that?'] }, 'whose — এই নিয়ম।'),
        q('translate', 3, 'confuse.homophones', { prompt: { bn: 'সে আসবে কিনা জানি না।' }, accept: ['I don\'t know whether he will come.', 'I don\'t know whether she will come.', 'I don\'t know if he will come.', 'I don\'t know if she will come.'] }, 'whether — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Confusions that come from Bengali', bn: 'বাংলার প্রভাবে যে জোড়া গুলিয়ে যায়' },
      minutes: 14,
      concepts: ['confuse.bengali'],
      learn: 'বাংলায় একটা শব্দ, ইংরেজিতে কয়েকটা: "বলা" — **say** (কী বললে), **tell** (কাউকে বলা — কর্ম লাগে), **speak** (ভাষা / আনুষ্ঠানিক কথা), **talk** (আলাপ)। "দেখা" — **see** (চোখে পড়া), **look at** (ইচ্ছে করে তাকানো), **watch** (চলমান কিছু মন দিয়ে দেখা — টিভি, খেলা)। "শোনা" — **hear** (কানে আসা), **listen to** (মন দিয়ে শোনা)। "নিয়ে আসা / যাওয়া" — **bring** (এখানে আনা), **take** (ওখানে নিয়ে যাওয়া)। "চুরি" — **rob** (মানুষ / জায়গা), **steal** (জিনিস)। "জেতা" — **win** (খেলা, পুরস্কার), **beat** (প্রতিপক্ষ)।',
      why: 'বাঙালি শিক্ষার্থীদের সবচেয়ে বেশি ভুল হয় এই জোড়াগুলোয়, কারণ বাংলায় পার্থক্যটা নেই। "He said me", "I am seeing TV", "India won Pakistan", "Someone robbed my purse" — পরীক্ষার error spotting আর কথ্য ইংরেজি, দুটোতেই এগুলো খুব চেনা। পার্থক্যটা একবার বুঝলে আর ভুল হয় না।',
      concept: `**"বলা"**
| শব্দ | কখন | উদাহরণ |
|---|---|---|
| say | কথাটা কী (কর্ম — কথা) | He **said** that he was tired. / She **said** hello. |
| tell | কাকে বলা (কর্ম — মানুষ) | He **told me** the truth. |
| speak | ভাষা / আনুষ্ঠানিক | She **speaks** three languages. |
| talk | আলাপ, কথোপকথন | We **talked** for hours. |

**"দেখা"**
| শব্দ | কখন | উদাহরণ |
|---|---|---|
| see | চোখে পড়া (ইচ্ছে ছাড়া) | I **saw** a snake. |
| look at | ইচ্ছে করে তাকানো | **Look at** this photo. |
| watch | চলমান জিনিস মন দিয়ে | We **watched** the match. |

**"শোনা"**
| শব্দ | কখন | উদাহরণ |
|---|---|---|
| hear | কানে আসা | I **heard** a noise. |
| listen to | মন দিয়ে শোনা | **Listen to** the teacher. |

**বাকি জোড়া**
| জোড়া | পার্থক্য |
|---|---|
| bring / take | এখানে আনা / ওখানে নিয়ে যাওয়া |
| rob / steal | rob a person / bank; steal money / a phone |
| win / beat | win a match / prize; beat a team / person |`,
      explain: `**say বনাম tell — সবচেয়ে চেনা ভুল:**
- He **said me** ✗ → He **told me** / He **said to me।**
- **tell**-এর পরে মানুষ: tell **me**, tell **her**, tell **the class**।
- **tell**-এর কিছু স্থির জোড়া: tell **a story**, tell **a lie**, tell **the truth**, tell **the time**।
- **say**-এর পরে কথা: say **yes**, say **sorry**, say **a prayer**।

**see / watch — টিভি:**
- I **watch** TV every evening. ("I see TV" ✗)
- কিন্তু সিনেমা হলে: I **saw** a film yesterday. (দুটোই চলে — saw / watched)

**bring বনাম take — বক্তা কোথায়?**
- (বাড়ি থেকে বলছ) **Bring** your notebook **here** tomorrow.
- (বাড়িতে আছ, স্কুলে যাওয়ার কথা) **Take** an umbrella **to** school.

**rob বনাম steal:**
- Thieves **robbed** the bank / **robbed** him **of** his watch.
- Someone **stole** my phone. ("Someone robbed my phone" ✗)

**win বনাম beat:**
- India **won** the match. / India **won** the cup.
- India **beat** Australia. ("India won Australia" ✗)

**আরও কিছু:**
| বাংলা | ✗ | ✓ |
|---|---|---|
| আগে (এখন থেকে) | two years before | two years **ago** |
| মাঝে মাঝে | sometime | **sometimes** |
| প্রায় সবাই | most of everyone | **almost** everyone |

বাক্য লেখার সময় যদি "বলা", "দেখা", "শোনা" বাংলায় ভাবো, এক মুহূর্ত থেমে প্রশ্ন করো — কাকে না কী? ইচ্ছে করে না আপনা থেকে? এই প্রশ্নই ঠিক ইংরেজি শব্দটা বেছে দেবে।

**মনে রাখার উপায়:** "tell কাউকে, say কিছু; watch চলমান, see চোখে পড়া; win খেলা, beat দল; steal জিনিস, rob মানুষ।"

**পরীক্ষার ফাঁদ:** "India won Sri Lanka in the final." → **India beat Sri Lanka in the final.**`,
      rules: [
        { formula: 'say + words · tell + person · speak (language) · talk (conversation)', note: '"বলা"-র চার রূপ।' },
        { formula: 'see / look at / watch · hear / listen to · win (match) / beat (team) · steal (thing) / rob (person)', note: 'কাজ ইচ্ছাকৃত কিনা, কর্ম কী।' },
      ],
      examples: [
        ex('সে আমাকে সত্যি কথাটা বলল।', 'He told me the truth.', 'tell + মানুষ।'),
        ex('সে বলল যে সে ক্লান্ত।', 'She said that she was tired.', 'say + কথা।'),
        ex('আমরা সন্ধ্যায় টিভি দেখি।', 'We watch TV in the evening.', 'চলমান — watch।'),
        ex('আমি একটা আওয়াজ শুনলাম।', 'I heard a noise.', 'কানে আসা — hear।'),
        ex('ভারত অস্ট্রেলিয়াকে হারাল।', 'India beat Australia.', 'দল — beat।'),
        ex('কেউ আমার ফোন চুরি করেছে।', 'Someone has stolen my phone.', 'জিনিস — steal।'),
      ],
      translate: [
        { bn: 'সে আমাকে সত্যি কথাটা বলল।', en: 'He told me the truth.', literal: 'He said me the truth.', note: 'tell + মানুষ।' },
        { bn: 'ভারত অস্ট্রেলিয়াকে হারাল।', en: 'India beat Australia.', literal: 'India won Australia.', note: 'দল — beat।' },
        { bn: 'আমরা সন্ধ্যায় টিভি দেখি।', en: 'We watch TV in the evening.' },
        { bn: 'শিক্ষকের কথা মন দিয়ে শোনো।', en: 'Listen to the teacher.' },
      ],
      rightWrong: [
        { wrong: 'He said me to wait.', right: 'He told me to wait.', why: 'tell + মানুষ।' },
        { wrong: 'I see TV every night.', right: 'I watch TV every night.', why: 'টিভি — watch।' },
        { wrong: 'Someone robbed my bicycle.', right: 'Someone stole my bicycle.', why: 'জিনিস — steal।' },
      ],
      mistakes: [
        { title: 'won + দল', body: '**India won Pakistan** ✗ → **India beat Pakistan / India won the match।** — মনে রাখো।' },
        { title: 'before বনাম ago', body: 'এখন থেকে পিছনে গুনলে **ago:** two years **ago** (two years before ✗ এই অর্থে)।' },
      ],
      realLife: 'কথায়: **"Did you watch the match last night? India beat England! — No, I didn\'t see it. Tell me the score. — I\'ll tell you later; listen to the news at nine. Bring your bat tomorrow and take it home after practice."**',
      revision: [
        'say + কথা; tell + মানুষ; speak — ভাষা; talk — আলাপ।',
        'see — চোখে পড়া; look at — তাকানো; watch — চলমান।',
        'hear — কানে আসা; listen to — মন দিয়ে।',
        'bring — এখানে; take — ওখানে; win the match, beat the team; steal a thing, rob a person।',
      ],
      items: [
        q('mcq', 1, 'confuse.bengali', { prompt: { en: 'He ___ me a funny story.', bn: '"আমাকে বলল"' }, options: ['said', 'told', 'spoke'], answer: 1, whyWrong: ['say-এর পরে সরাসরি মানুষ নয়।', null, 'speak — ভাষা।'] }, 'tell + মানুষ।'),
        q('mcq', 1, 'confuse.bengali', { prompt: { en: 'We ___ a cricket match on TV last night.', bn: '"দেখলাম" (মন দিয়ে)' }, options: ['saw at', 'watched', 'looked'], answer: 1, whyWrong: ['ভুল গঠন।', null, 'look-এর পরে at লাগে।'] }, 'watch — এই নিয়ম।'),
        q('mcq', 2, 'confuse.bengali', { prompt: { en: 'India ___ Australia by five wickets.', bn: '"হারাল"' }, options: ['won', 'beat', 'gained'], answer: 1, whyWrong: ['won + ম্যাচ, দল নয়।', null, 'অর্থ নয়।'] }, 'beat + দল।'),
        q('mcq', 2, 'confuse.bengali', { prompt: { en: 'Someone ___ my purse on the bus.', bn: '"চুরি করল"' }, options: ['robbed', 'stole', 'theft'], answer: 1, whyWrong: ['rob + মানুষ / জায়গা।', null, 'নামপদ।'] }, 'steal + জিনিস।'),
        q('mcq', 3, 'confuse.bengali', { prompt: { en: 'I ___ a strange sound at midnight.', bn: '"কানে এল"' }, options: ['listened', 'heard', 'listened to'], answer: 1, whyWrong: ['listen-এর পরে to আর ইচ্ছে লাগে।', null, 'ইচ্ছাকৃত নয়।'] }, 'hear — এই নিয়ম।'),
        q('mcq', 3, 'confuse.bengali', { prompt: { en: '(At school, talking to a classmate) Please ___ your geometry box tomorrow.', bn: 'বক্তা স্কুলে — "নিয়ে এসো"' }, options: ['take', 'bring', 'carry away'], answer: 1, whyWrong: ['take — ওখানে নিয়ে যাওয়া।', null, 'অর্থ নয়।'] }, 'bring — এখানে আনা।'),
        q('fill', 1, 'confuse.bengali', { prompt: { en: 'She ___ three languages fluently. (speaks / tells)', bn: 'ঠিক শব্দ লেখো।' }, accept: ['speaks'] }, 'speak — ভাষা।'),
        q('fill', 2, 'confuse.bengali', { prompt: { en: 'I met him two years ___. (ago / before)', bn: 'এখন থেকে পিছনে।' }, accept: ['ago'] }, 'ago — এই নিয়ম।'),
        q('error', 2, 'confuse.bengali', { prompt: TAP, segments: ['The teacher', 'said us', 'to sit down quietly.'], wrong: 1, fix: 'told us' }, 'tell + মানুষ।'),
        q('error', 3, 'confuse.bengali', { prompt: TAP, segments: ['In the final,', 'Mohun Bagan won', 'East Bengal by two goals.'], wrong: 1, fix: 'Mohun Bagan beat' }, 'beat + দল।'),
        q('correct', 2, 'confuse.bengali', { prompt: { en: 'I see TV after dinner.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I watch TV after dinner.', 'I watch television after dinner.'] }, 'watch — এই নিয়ম।'),
        q('translate', 2, 'confuse.bengali', { prompt: { bn: 'শিক্ষকের কথা মন দিয়ে শোনো।' }, accept: ['Listen to the teacher.', 'Listen to the teacher carefully.', 'Listen carefully to the teacher.', 'Listen to your teacher carefully.', 'Listen to your teacher.'] }, 'listen to — এই নিয়ম।'),
        q('translate', 3, 'confuse.bengali', { prompt: { bn: 'ভারত অস্ট্রেলিয়াকে হারাল।' }, accept: ['India beat Australia.', 'India defeated Australia.', 'India has beaten Australia.'] }, 'beat — এই নিয়ম।'),
      ],
    }),
  ],
};
