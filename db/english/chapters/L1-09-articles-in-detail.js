'use strict';

/**
 * L1-09 Articles in Detail. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: a / an with abbreviations and tricky sounds, uses of "the", zero article (meals, languages, games,
 * institutions, diseases), articles with proper nouns (rivers, ranges, countries, books, papers), position and
 * exam traps (such a, half an hour, so good a, a number / the number, repeated article). Basics → L0-08;
 * few / a few → L1-01 p4.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-09-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-09',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'L0-08-এর পরের ধাপ: MBA, FIR, European-এর মতো কঠিন শব্দে a না an, the কোথায় কোথায় বসে, খাবার-ভাষা-খেলা-স্কুলের আগে কেন article নেই, নদী-পর্বত-দেশের নামের নিয়ম, আর such a, half an hour, a number of-এর মতো পরীক্ষার ফাঁদ।',
    en: 'A / an with tricky sounds, uses of the, zero article, articles with proper nouns, position and exam traps.',
  },
  prerequisites: ['L1-08'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'A / an: abbreviations and tricky sounds', bn: 'সংক্ষিপ্ত রূপ ও কঠিন উচ্চারণে a / an' },
      minutes: 12,
      concepts: ['article.sound_detail'],
      learn: 'L0-08-এ শিখেছ: a / an বাছা হয় **প্রথম আওয়াজ** দেখে, অক্ষর দেখে নয়। এবার কঠিন জায়গাগুলো: সংক্ষিপ্ত রূপ (**an MBA, a BDO, an FIR, an SI**), "ইউ / ইউরো" আওয়াজ (**a European, a useful, a unique**), "ওয়ান" আওয়াজ (**a one-way road**), আর চুপ h (**an heir, an honour**)।',
      why: 'WBCS আর Police SI-এর error spotting-এ **"a MLA", "an European", "a SI", "an one-day match"** প্রায় প্রতি বছর আসে। নিজের পরিচয় দিতে — "I want to be **an SI**" বা "**a WBCS** officer" — এই নিয়ম সরাসরি লাগে।',
      concept: `সংক্ষিপ্ত রূপে প্রতিটা অক্ষর আলাদা করে পড়া হয়, তাই **অক্ষরের নামের প্রথম আওয়াজ** দেখো:

- **M** = "এম" → স্বরধ্বনি → **an** MBA, **an** MP
- **S** = "এস" → স্বরধ্বনি → **an** SI, **an** SDO
- **F** = "এফ" → **an** FIR
- **B** = "বি" → ব্যঞ্জনধ্বনি → **a** BDO, **a** BA student
- **U** = "ইউ" → ব্যঞ্জনধ্বনি (y) → **a** UPSC exam

বাংলায় যেমন আমরা "এম-বি-এ" বলি — "এ" দিয়ে শুরু, তাই an।`,
      explain: `**স্বরধ্বনি দিয়ে শুরু হওয়া অক্ষরের নাম (→ an):**
**A** (এ), **E** (ই), **F** (এফ), **H** (এইচ), **I** (আই), **L** (এল), **M** (এম), **N** (এন), **O** (ও), **R** (আর), **S** (এস), **X** (এক্স)
- **an** MLA, **an** IAS officer, **an** LLB degree, **an** NGO, **an** HSC result, **an** X-ray, **an** RTI application

**বাকি অক্ষর (→ a):** B, C, D, G, J, K, P, Q, T, U, V, W, Y, Z
- **a** BDO, **a** CID officer, **a** PhD, **a** TV, **a** UN report, **a** WBCS officer

**সংক্ষিপ্ত রূপ শব্দের মতো পড়লে শব্দের নিয়ম:** **a** NATO meeting ("নেটো"), **a** UNESCO report ("ইউনেস্কো")।

**"ইউ" আওয়াজ — a:**
a **u**niversity, a **u**niform, a **u**seful book, a **u**nique idea, a **u**nion, a **Eu**ropean, a **ewe**
কিন্তু "আ" আওয়াজ — an: an **u**mbrella, an **u**ncle, an **u**gly sight, an **u**nemployed youth

**"ওয়ান" আওয়াজ — a:** **a** one-rupee coin, **a** one-way road, **a** one-eyed man

**চুপ h — an:** an **h**our, an **h**onest man, an **h**eir (উত্তরাধিকারী), an **h**onour, an **h**ourly bus
কিন্তু উচ্চারিত h — a: a **h**otel, a **h**istory book, a **h**ospital

**কৌশল:** শব্দটা জোরে বলো। মুখ থেকে প্রথম যে আওয়াজ বেরোয় — "অ, আ, ই, এ, ও" হলে an; "ইউ, ওয়, ব, ক…" হলে a। সংক্ষিপ্ত রূপে প্রথম অক্ষরের **নাম** উচ্চারণ করো।

**অনুবাদের সময়:** "একজন এসআই", "একজন এমএলএ", "একটা এফআইআর" — বাংলায় যেভাবে বলো, সেই আওয়াজই দেখো: "এস", "এম", "এফ" সবই "এ" দিয়ে শুরু, তাই an। আর "একজন বিডিও" — "বি" দিয়ে শুরু, তাই a।`,
      rules: [
        { formula: 'abbreviation → sound of the first letter\'s name (an MLA, a BDO)', note: 'সংক্ষিপ্ত রূপে প্রথম অক্ষরের নামের আওয়াজ দেখো।' },
        { formula: '"you" / "one" sound → a (a European, a one-way road)', note: '"ইউ" আর "ওয়ান" আওয়াজ ব্যঞ্জনধ্বনি — a।' },
      ],
      examples: [
        ex('তিনি একজন এমএলএ।', 'He is an MLA.', '"এম" — স্বরধ্বনি, an।'),
        ex('আমি একজন এসআই হতে চাই।', 'I want to be an SI.', '"এস" — স্বরধ্বনি, an।'),
        ex('তিনি একজন বিডিও।', 'She is a BDO.', '"বি" — ব্যঞ্জনধ্বনি, a।'),
        ex('সে থানায় একটা এফআইআর করল।', 'He lodged an FIR at the police station.', '"এফ" — an।'),
        ex('তিনি একজন ইউরোপীয় পর্যটক।', 'He is a European tourist.', '"ইউ" আওয়াজ — a।'),
        ex('এটা একটা একমুখী রাস্তা।', 'This is a one-way road.', '"ওয়ান" আওয়াজ — a।'),
      ],
      translate: [
        { bn: 'আমার দাদা একজন আইএএস অফিসার।', en: 'My brother is an IAS officer.', note: '"আই" — an।' },
        { bn: 'ডাক্তার একটা এক্স-রে করতে বললেন।', en: 'The doctor asked for an X-ray.', note: '"এক্স" — an।' },
        { bn: 'এটা একটা দরকারি বই।', en: 'This is a useful book.' },
        { bn: 'সে একজন বেকার যুবক।', en: 'He is an unemployed youth.' },
      ],
      rightWrong: [
        { wrong: 'He is a MBA from Kolkata.', right: 'He is an MBA from Kolkata.', why: '"এম" স্বরধ্বনি — an।' },
        { wrong: 'She met an European lady.', right: 'She met a European lady.', why: 'European "ইউ" আওয়াজে শুরু — a।' },
        { wrong: 'India played an one-day match.', right: 'India played a one-day match.', why: 'one "ওয়ান" আওয়াজে শুরু — a।' },
      ],
      mistakes: [
        { title: 'সংক্ষিপ্ত রূপে অক্ষর দেখে a', body: 'M, S, F, L, N, R, H, X — ব্যঞ্জনবর্ণ হলেও এদের নাম "এ / আ / ই" আওয়াজে শুরু: **an MLA, an SI, an FIR, an LLB, an NGO, an RTI, an HS exam, an X-ray**।' },
        { title: 'E বা O দেখে an', body: '**European, one, once** — স্বরবর্ণে লেখা, কিন্তু আওয়াজ "ইউ", "ওয়"। তাই **a European, a one-rupee coin, a once-famous actor**।' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"I am preparing to become an SI in West Bengal Police."** থানায়: **"I want to lodge an FIR."** আবেদনে: **"I hold an MA degree in History."**',
      revision: [
        'সংক্ষিপ্ত রূপ: an MLA, an SI, an FIR, an IAS; কিন্তু a BDO, a CID, a PhD।',
        '"ইউ" আওয়াজ — a: a university, a European, a useful book।',
        '"ওয়ান" আওয়াজ — a: a one-way road।',
        'চুপ h — an: an hour, an heir, an honour।',
      ],
      items: [
        q('mcq', 1, 'article.sound_detail', { prompt: { en: 'He is ___ MP from Bankura.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'an', 'the'], answer: 1, whyWrong: ['"এম" স্বরধ্বনি — an।', null, 'এখানে প্রথমবার, অনির্দিষ্ট — the নয়।'] }, 'a না an ঠিক হয় প্রথম আওয়াজ দেখে; MP পড়া হয় \'এম-পি\', শুরুতে স্বরধ্বনি \'এ\', তাই **an**। যেমন: She is an MLA.'),
        q('mcq', 1, 'article.sound_detail', { prompt: { en: 'This is ___ one-rupee coin.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'an', 'কিছুই না'], answer: 0, whyWrong: [null, 'one "ওয়ান" আওয়াজে শুরু — a।', 'একবচন — article লাগবে।'] }, 'one অক্ষরে o থাকলেও আওয়াজ \'ওয়ান\', শুরুতে \'ওয়\' ধ্বনি, তাই **a**। যেমন: He is a one-eyed man.'),
        q('mcq', 2, 'article.sound_detail', { prompt: { en: 'She has ___ LLB degree.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'an', 'the'], answer: 1, whyWrong: ['"এল" স্বরধ্বনি — an।', null, 'প্রথমবার উল্লেখ — the নয়।'] }, 'LLB পড়া হয় \'এল-এল-বি\'; প্রথম আওয়াজ \'এ\' স্বরধ্বনি, তাই অক্ষর L হলেও **an**। যেমন: He sent an LIC form.'),
        q('mcq', 2, 'article.sound_detail', { prompt: { en: 'He is ___ CID officer.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'an', 'কিছুই না'], answer: 0, whyWrong: [null, '"সি" ব্যঞ্জনধ্বনি — a।', 'একবচন — article লাগবে।'] }, 'CID পড়া হয় \'সি-আই-ডি\'; প্রথম আওয়াজ \'স\' ব্যঞ্জনধ্বনি, তাই **a**। যেমন: She has a CA degree.'),
        q('mcq', 3, 'article.sound_detail', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['an uniform', 'a uniform', 'an unique idea'], answer: 1, whyWrong: ['uniform "ইউ" আওয়াজ — a।', null, 'unique "ইউ" আওয়াজ — a।'] }, '**uniform**-এর শুরুর আওয়াজ \'ইউ\', যা \'য়\' দিয়ে শুরু ব্যঞ্জনের মতো; তাই u থাকলেও a, an নয়। যেমন: This is a useful book.'),
        q('mcq', 3, 'article.sound_detail', { prompt: { bn: 'কোন জোড়াটি পুরোপুরি ঠিক?' }, options: ['an umbrella, a European', 'a umbrella, an European', 'an umbrella, an European'], answer: 0, whyWrong: [null, 'দুটোই উল্টো।', 'European "ইউ" আওয়াজ — a।'] }, 'umbrella শুরু হয় \'আ\' স্বরধ্বনিতে, তাই **an**; European শুরু হয় \'ইউ\' আওয়াজে, তাই **a**। যেমন: an uncle, a university.'),
        q('fill', 1, 'article.sound_detail', { prompt: { en: 'He lodged ___ FIR.', bn: '"সে একটা এফআইআর করল।"' }, accept: ['an'], options: ['an', 'a'] }, 'FIR অক্ষর ধরে \'এফ-আই-আর\' পড়া হয়; শুরুতে \'এ\' স্বরধ্বনি, তাই **an**। যেমন: He gave an FM radio to his father.'),
        q('fill', 2, 'article.sound_detail', { prompt: { en: 'The king had no son, so he needed ___ heir.', bn: 'heir-এর h চুপ — a না an?' }, accept: ['an'], options: ['an', 'a'] }, '**heir** (উত্তরাধিকারী)-এর h চুপ, উচ্চারণ \'এয়ার\'; শুরুতে স্বরধ্বনি, তাই an। যেমন: He is an heir to the property.'),
        q('error', 2, 'article.sound_detail', { prompt: TAP, segments: ['My cousin is', 'a SDO', 'in Purulia.'], wrong: 1, fix: 'an SDO' }, 'SDO পড়া হয় \'এস-ডি-ও\'; প্রথম আওয়াজ \'এ\' স্বরধ্বনি, তাই a নয়, **an SDO**। যেমন: She is an SP.'),
        q('error', 3, 'article.sound_detail', { prompt: TAP, segments: ['Rahul met', 'an European', 'professor yesterday.'], wrong: 1, fix: 'a European' }, '**European** শুরু হয় \'ইউ\' আওয়াজে, অক্ষর E দেখে an দিলে ভুল; হবে a European। যেমন: He paid a euro.'),
        q('correct', 2, 'article.sound_detail', { prompt: { en: 'He is a MBA from Kolkata.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He is an MBA from Kolkata.'] }, 'MBA পড়া হয় \'এম-বি-এ\'; শুরুতে \'এ\' স্বরধ্বনি, তাই a নয়, **an MBA**। যেমন: He is an MA in history.'),
        q('translate', 2, 'article.sound_detail', { prompt: { bn: 'আমার দাদা একজন আইএএস অফিসার।' }, accept: ['My brother is an IAS officer.', 'My elder brother is an IAS officer.'] }, 'একজন বোঝাতে পদের আগে article লাগে; IAS-এর প্রথম আওয়াজ \'আই\' স্বরধ্বনি, তাই **an IAS**। যেমন: She is an IPS officer.'),
        q('translate', 3, 'article.sound_detail', { prompt: { bn: 'আমি একজন এসআই হতে চাই।' }, accept: ['I want to be an SI.', 'I want to become an SI.', 'I want to be a Sub-Inspector.', 'I want to become a Sub-Inspector.'] }, 'SI পড়া হয় \'এস-আই\', শুরুতে স্বরধ্বনি, তাই **an SI**; পুরো Sub-Inspector বললে \'স\' আওয়াজ, তাই a। যেমন: I met an SI.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Uses of "the"', bn: 'The-এর ব্যবহার' },
      minutes: 14,
      concepts: ['article.the_uses'],
      learn: 'L0-08-এ দেখেছ: আগে বলা বা নির্দিষ্ট জিনিসের আগে **the**। এবার পরীক্ষার তালিকা: **অদ্বিতীয়** জিনিস (the sun, the sky), **superlative** (the best), **ক্রমবাচক** (the first), **নদী-সাগর-পর্বতমালা** (the Ganga, the Himalayas), **বাদ্যযন্ত্র** (play the sitar), আর **the + বিশেষণ = শ্রেণি** (the poor)।',
      why: '"**Sun** rises in **east**", "He is **best** student", "She plays **guitar**", "**Rich** should help **poor**" — প্রতিটায় the বাদ পড়েছে, আর প্রতিটা পরীক্ষার পরিচিত প্রশ্ন। বাংলায় "the" নেই বলেই আমরা এগুলো ভুলে যাই।',
      concept: `বাংলায় "সূর্য পূর্ব দিকে ওঠে" — কোনো আলাদা শব্দ নেই। ইংরেজিতে: "**The** sun rises in **the** east."

কেন? সূর্য একটাই, পূর্ব দিক একটাই — সবাই জানে কোনটা। **যেটা শ্রোতা নিশ্চিতভাবে চেনে, তার আগে the।**

"সবচেয়ে ভালো" ছাত্র একজনই হতে পারে — তাই **the** best student।`,
      explain: `**the বসে:**

| ক্ষেত্র | উদাহরণ |
|---|---|
| অদ্বিতীয় জিনিস | **the** sun, **the** moon, **the** earth, **the** sky, **the** world |
| দিক | **the** east, **the** north (কিন্তু: face east, go north — ক্রিয়ার পরে প্রায়ই the নেই) |
| superlative | **the** best, **the** tallest, **the** most beautiful |
| ক্রমবাচক সংখ্যা | **the** first day, **the** second chapter, **the** last bus |
| only, same, very (ঠিক ওই) | **the** only son, **the** same book, **the** very man |
| নদী, সাগর, মহাসাগর, উপসাগর | **the** Ganga, **the** Hooghly, **the** Indian Ocean, **the** Bay of Bengal |
| পর্বতমালা, দ্বীপপুঞ্জ, মরুভূমি | **the** Himalayas, **the** Andamans, **the** Thar |
| বাদ্যযন্ত্র বাজানো | play **the** sitar, **the** harmonium, **the** flute |
| the + বিশেষণ = গোটা শ্রেণি (বহুবচন) | **the** poor, **the** rich, **the** old, **the** blind |
| জাতি (বহুবচন অর্থে) | **the** Indians, **the** Bengalis, **the** English |
| the + comparative … the + comparative | **The** more you read, **the** more you learn. |
| পুরো প্রজাতি (একবচন) | **The** tiger is a wild animal. |

**the + বিশেষণ → বহুবচন ক্রিয়া:** The poor **are** often neglected. (✗ The poor is)

**খেলায় the নেই, বাদ্যযন্ত্রে আছে:** play cricket ✓ · play **the** tabla ✓

**কৌশল:** নিজেকে প্রশ্ন করো — শ্রোতা কি জানে ঠিক কোনটার কথা বলছি? একটাই আছে (sun), তালিকায় এক নম্বর (first, best), বা শ্রেণির প্রতিনিধি (the poor)? তাহলে the।

**অনুবাদের সময়:** বাংলায় "গরিবরা", "বৃদ্ধরা" — ইংরেজিতে the poor, the old (s ছাড়া)। "গঙ্গা", "হিমালয়" — the Ganga, the Himalayas। "সেতার বাজায়" — plays the sitar।

**মনে রাখার ছোট তালিকা:** সূর্য-চাঁদ-আকাশ, সবচেয়ে-প্রথম-একমাত্র, নদী-সাগর-পর্বতমালা, বাদ্যযন্ত্র, আর গরিব-ধনী-বৃদ্ধের মতো শ্রেণি — এই পাঁচ দলে the বসবেই। পরীক্ষায় বাক্যে এদের কোনোটা দেখলে আগে খুঁজে দেখো the আছে কি না; না থাকলে প্রায় নিশ্চিতভাবে সেটাই ভুল।`,
      rules: [
        { formula: 'the + unique / superlative / ordinal / only / same', note: 'অদ্বিতীয়, সবচেয়ে, প্রথম-দ্বিতীয়, only, same-এর আগে the।' },
        { formula: 'the + river / sea / ocean / mountain range · play the + instrument', note: 'নদী, সাগর, পর্বতমালা আর বাদ্যযন্ত্রের আগে the।' },
        { formula: 'the + adjective = class (plural verb)', note: 'the poor, the rich — গোটা শ্রেণি, বহুবচন ক্রিয়া।' },
      ],
      examples: [
        ex('সূর্য পূর্ব দিকে ওঠে।', 'The sun rises in the east.', 'অদ্বিতীয় আর দিক — the।'),
        ex('সে ক্লাসের সবচেয়ে ভালো ছাত্র।', 'He is the best student in the class.', 'superlative — the — পরীক্ষায় মনে রাখো।'),
        ex('গঙ্গা বঙ্গোপসাগরে মেশে।', 'The Ganga falls into the Bay of Bengal.', 'নদী আর উপসাগর — the।'),
        ex('আমার বোন সেতার বাজায়।', 'My sister plays the sitar.', 'বাদ্যযন্ত্র — the।'),
        ex('ধনীদের গরিবদের সাহায্য করা উচিত।', 'The rich should help the poor.', 'the + বিশেষণ = শ্রেণি।'),
        ex('যত পড়বে, তত শিখবে।', 'The more you read, the more you learn.', 'the … the — পরীক্ষায় মনে রাখো।'),
      ],
      translate: [
        { bn: 'হিমালয় ভারতের উত্তরে।', en: 'The Himalayas are in the north of India.', note: 'পর্বতমালা আর দিক — the।' },
        { bn: 'সে বাবা-মায়ের একমাত্র ছেলে।', en: 'He is the only son of his parents.', note: 'only — the — পরীক্ষায় মনে রাখো।' },
        { bn: 'এটা আমার জীবনের প্রথম চাকরি।', en: 'This is the first job of my life.' },
        { bn: 'বৃদ্ধদের সম্মান করা উচিত।', en: 'We should respect the old.' },
      ],
      rightWrong: [
        { wrong: 'Sun sets in west.', right: 'The sun sets in the west.', why: 'অদ্বিতীয় সূর্য আর দিক — the।' },
        { wrong: 'He plays harmonium very well.', right: 'He plays the harmonium very well.', why: 'বাদ্যযন্ত্র বাজানোয় the।' },
        { wrong: 'The poor is always neglected.', right: 'The poor are always neglected.', why: 'the + বিশেষণ = বহুবচন শ্রেণি — are।' },
      ],
      mistakes: [
        { title: 'superlative-এ the বাদ', body: '"সে সবচেয়ে লম্বা" — **He is tallest** ভুল। superlative-এর আগে the: **He is the tallest.** (ব্যতিক্রম: আগে my / his থাকলে — my best friend)।' },
        { title: 'the poor-এ s জোড়া', body: '**the poors, the riches, the olds** — ভুল। the + বিশেষণ নিজেই বহুবচন বোঝায়: **the poor are, the rich have**।' },
      ],
      realLife: 'রচনায়: **"The rich must help the poor."** পরিচয়ে: **"I am the eldest son."** ভূগোলের উত্তরে: **"The Hooghly flows through Kolkata."**',
      revision: [
        'অদ্বিতীয়, দিক, superlative, ক্রমবাচক, only / same-এর আগে the।',
        'নদী, সাগর, পর্বতমালা, দ্বীপপুঞ্জের আগে the: the Ganga, the Himalayas।',
        'বাদ্যযন্ত্রে the (play the sitar), খেলায় নয় (play cricket)।',
        'the + বিশেষণ = শ্রেণি, বহুবচন: the poor are।',
      ],
      items: [
        q('mcq', 1, 'article.the_uses', { prompt: { en: '___ moon goes round the earth.', bn: 'ঠিকটা বাছো।' }, options: ['A', 'The', 'An'], answer: 1, whyWrong: ['চাঁদ একটাই — a নয়।', null, 'চাঁদ একটাই — an নয়।'] }, 'চাঁদ বলতে সবাই একটাই নির্দিষ্ট চাঁদ বোঝে; এমন একমাত্র জিনিসের আগে সাধারণত **the** বসে। যেমন: The sun is very hot.'),
        q('mcq', 1, 'article.the_uses', { prompt: { en: 'She is ___ tallest girl in the class.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'the', 'কিছুই না'], answer: 1, whyWrong: ['সবচেয়ে লম্বা একজনই — the।', null, 'superlative-এ the লাগে।'] }, 'tallest মানে সবার চেয়ে লম্বা (superlative); এমন \'সবচেয়ে\' বোঝানো শব্দের আগে **the** বসে। যেমন: He is the best player here.'),
        q('mcq', 2, 'article.the_uses', { prompt: { en: 'My father plays ___ flute.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'the', 'কিছুই না'], answer: 1, whyWrong: ['বাদ্যযন্ত্র বাজানোয় the।', null, 'বাদ্যযন্ত্রে the লাগে।'] }, 'plays-এর পরে বাদ্যযন্ত্রের নাম থাকলে সাধারণত **the** বসে; খেলার নামের আগে বসে না। যেমন: She plays the harmonium.'),
        q('mcq', 2, 'article.the_uses', { prompt: { en: 'The Hooghly flows into ___ Bay of Bengal.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'the', 'কিছুই না'], answer: 1, whyWrong: ['উপসাগরের নামে the।', null, 'উপসাগরের নামে the লাগে।'] }, 'Bay of Bengal একটা উপসাগর; সাগর, উপসাগর আর মহাসাগরের নামের আগে **the** বসে। যেমন: Many ships cross the Arabian Sea.'),
        q('mcq', 3, 'article.the_uses', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The rich is not always happy.', 'The rich are not always happy.', 'The riches are not always happy.'], answer: 1, whyWrong: ['the + বিশেষণ — বহুবচন ক্রিয়া।', null, 'the rich-এ s নেই।'] }, '**the rich** মানে সব ধনী লোক, অনেকজন; তাই ক্রিয়া বহুবচন are। যেমন: The poor need our help.'),
        q('mcq', 3, 'article.the_uses', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He plays the cricket and tabla.', 'He plays cricket and the tabla.', 'He plays cricket and tabla.'], answer: 1, whyWrong: ['খেলায় the নেই।', null, 'বাদ্যযন্ত্রে the লাগে।'] }, 'cricket খেলা, তার আগে the বসে না; tabla বাদ্যযন্ত্র, তাই **the tabla**। যেমন: She plays football and the guitar.'),
        q('fill', 1, 'article.the_uses', { prompt: { en: 'This is ___ first day of the month.', bn: '"মাসের প্রথম দিন।"' }, accept: ['the'] }, 'first মানে \'প্রথম\', ক্রম বোঝানো শব্দ; এমন শব্দের আগে সাধারণত **the** বসে। যেমন: He lives on the second floor.'),
        q('fill', 2, 'article.the_uses', { prompt: { en: '___ more you practise, the better you become.', bn: '"যত অভ্যাস করবে, তত ভালো হবে।"' }, accept: ['The'] }, '\'যত … তত …\' বোঝাতে দুই অংশেই **the** + বেশি/কম বোঝানো শব্দ বসে: The more …, the better …। যেমন: The higher you go, the colder it gets.'),
        q('error', 2, 'article.the_uses', { prompt: TAP, segments: ['Sun', 'gives us', 'light and heat.'], wrong: 0, fix: 'The sun' }, 'সূর্য একটাই, সবাই জানে কোনটার কথা; তাই Sun-এর আগে **the** লাগবে। যেমন: The earth is round.'),
        q('error', 3, 'article.the_uses', { prompt: TAP, segments: ['Kolkata is', 'biggest city', 'in eastern India.'], wrong: 1, fix: 'the biggest city' }, 'biggest মানে সবচেয়ে বড় (superlative); এমন শব্দের আগে **the** লাগে, সেটাই বাদ গেছে। যেমন: It is the oldest school here.'),
        q('correct', 2, 'article.the_uses', { prompt: { en: 'He plays harmonium very well.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He plays the harmonium very well.'] }, 'harmonium বাদ্যযন্ত্র, আর play-এর পরে বাদ্যযন্ত্রের নামে সাধারণত **the** বসে। যেমন: My sister is learning to play the violin.'),
        q('translate', 2, 'article.the_uses', { prompt: { bn: 'সে বাবা-মায়ের একমাত্র ছেলে।' }, accept: ['He is the only son of his parents.', 'He is his parents\' only son.'] }, '**only** (একমাত্র) বললে মানুষটা একেবারে নির্দিষ্ট, তাই a নয়, the only son। যেমন: She is the only doctor in our village.'),
        q('translate', 3, 'article.the_uses', { prompt: { bn: 'বৃদ্ধদের সম্মান করা উচিত।' }, accept: ['We should respect the old.', 'We should respect the elderly.', 'The old should be respected.', 'The elderly should be respected.', 'We should respect old people.'] }, '**the old** মানে সব বৃদ্ধ মানুষ; the + গুণের শব্দ পুরো একটা শ্রেণিকে বোঝায়। যেমন: We should help the poor.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'No article: meals, languages, games, institutions', bn: 'যেখানে article নেই: খাবার, ভাষা, খেলা, প্রতিষ্ঠান' },
      minutes: 12,
      concepts: ['article.zero_detail'],
      learn: 'কিছু জায়গায় **কোনো article বসে না**: খাবারের নাম (have **lunch**), ভাষা (speak **Bengali**), খেলা (play **football**), রোগ (suffer from **fever**), আর প্রতিষ্ঠান **নিজের কাজে** গেলে (go to **school**, go to **hospital**, go to **bed**)। কিন্তু অন্য কাজে গেলে the আসে।',
      why: '"I had **the** lunch", "He speaks **the** English", "My father went to **the** church to pray" — এগুলো পরীক্ষার প্রিয় ভুল। আবার "My mother went to **the** school to meet the teacher" — এখানে the **ঠিক**! এই তফাতটাই সবচেয়ে বেশি প্রশ্ন তৈরি করে।',
      concept: `বাংলায় "স্কুলে যাই" — ছাত্র পড়তে যায়, নাকি বাবা মিটিং-এ যায় — একই কথা।

ইংরেজিতে তফাত আছে:
- ছাত্র পড়তে যায় (প্রতিষ্ঠানের আসল কাজে) → go to **school** (article নেই)
- বাবা শিক্ষকের সঙ্গে দেখা করতে যান (বাড়িটায়) → go to **the school**

একইভাবে: রোগী হাসপাতালে → go to **hospital**; দেখতে যাওয়া আত্মীয় → go to **the hospital**।`,
      explain: `**article নেই:**

| ক্ষেত্র | উদাহরণ |
|---|---|
| খাবার (সাধারণভাবে) | have **breakfast / lunch / dinner** |
| ভাষা | speak **Bengali**, learn **English** |
| খেলা | play **cricket / football / chess** |
| বিষয় | study **History**, like **Mathematics** |
| রোগ (বেশিরভাগ) | suffer from **fever / malaria / cancer** |
| যানবাহন (by) | go **by bus / by train** |
| সময়ের কিছু শব্দ | at **night**, at **noon**, by **day**, **last week** |
| man (মানবজাতি) | **Man** is mortal. |

**প্রতিষ্ঠান — আসল কাজে নয় the, অন্য কাজে the:**

| আসল কাজে (no article) | অন্য কাজে (the) |
|---|---|
| go to **school** (পড়তে) | go to **the school** (মিটিং করতে) |
| go to **hospital** (চিকিৎসা নিতে) | go to **the hospital** (রোগী দেখতে) |
| go to **church / temple** (প্রার্থনায়) | go to **the church** (ছবি তুলতে) |
| go to **prison / jail** (বন্দি হয়ে) | go to **the prison** (বন্দির সঙ্গে দেখা করতে) |
| go to **bed** (ঘুমোতে) | sit on **the bed** |
| go to **college / university / court** | — |

**কিন্তু বিশেষ খাবার, ভাষার বিশেষণ — article আসে:**
- **The** lunch **we had yesterday** was tasty. (নির্দিষ্ট)
- We had **a** grand dinner. (বিশেষণ সহ)
- **The** English **language** / **the** Bengali people (ভাষার নাম বিশেষণ হলে)

**কৌশল:** প্রতিষ্ঠানের ক্ষেত্রে প্রশ্ন করো — লোকটা কি ওই প্রতিষ্ঠানের **আসল উদ্দেশ্যে** যাচ্ছে (পড়া, চিকিৎসা, প্রার্থনা, ঘুম)? হ্যাঁ হলে article নেই; শুধু বাড়িটায় গেলে the।

**অনুবাদের সময়:** "দুপুরে খেয়েছ?" — Have you had lunch?; "সে বাংলা বলে" — He speaks Bengali; "বাবা হাসপাতালে ভর্তি" — My father is in hospital; "আমি হাসপাতালে বাবাকে দেখতে গেলাম" — I went to the hospital to see my father।`,
      rules: [
        { formula: 'no article: meals, languages, games, subjects, most diseases', note: 'খাবার, ভাষা, খেলা, বিষয়, রোগের আগে article নেই।' },
        { formula: 'go to school / hospital / church / bed (main purpose) · the + building (other purpose)', note: 'আসল কাজে গেলে article নেই; অন্য কাজে গেলে the।' },
      ],
      examples: [
        ex('আমরা আটটায় রাতের খাবার খাই।', 'We have dinner at eight.', 'খাবার — article নেই।'),
        ex('সে ভালো ইংরেজি বলে।', 'She speaks English well.', 'ভাষা — article নেই।'),
        ex('ছেলেরা মাঠে ফুটবল খেলছে।', 'The boys are playing football in the field.', 'খেলা — article নেই।'),
        ex('আমার দাদু হাসপাতালে ভর্তি।', 'My grandfather is in hospital.', 'চিকিৎসা নিতে — article নেই।'),
        ex('আমি দাদুকে দেখতে হাসপাতালে গেলাম।', 'I went to the hospital to see my grandfather.', 'দেখতে যাওয়া — the।'),
        ex('মা শিক্ষকের সঙ্গে দেখা করতে স্কুলে গেলেন।', 'Mother went to the school to meet the teacher.', 'অন্য কাজে — the।'),
      ],
      translate: [
        { bn: 'তুমি কি দুপুরের খাবার খেয়েছ?', en: 'Have you had lunch?', note: 'খাবার — article নেই।' },
        { bn: 'আমি রোজ দশটায় ঘুমোতে যাই।', en: 'I go to bed at ten every day.', note: 'ঘুমোতে — bed, article নেই।' },
        { bn: 'সে ম্যালেরিয়ায় ভুগছে।', en: 'He is suffering from malaria.' },
        { bn: 'আমার ভাই কলেজে পড়ে।', en: 'My brother studies in college.' },
      ],
      rightWrong: [
        { wrong: 'We had the breakfast at seven.', right: 'We had breakfast at seven.', why: 'খাবার সাধারণভাবে — article নেই।' },
        { wrong: 'He speaks the Hindi fluently.', right: 'He speaks Hindi fluently.', why: 'ভাষার নামে article নেই।' },
        { wrong: 'The children go to the school by the bus.', right: 'The children go to school by bus.', why: 'পড়তে যাওয়া — school; by-এর পরে যানবাহনে article নেই।' },
      ],
      mistakes: [
        { title: 'খাবার, ভাষা, খেলায় the', body: '**the lunch, the English, the cricket** (সাধারণ অর্থে) — ভুল। লেখো: **have lunch, speak English, play cricket**। নির্দিষ্ট হলে তবেই the: **the lunch we had yesterday**।' },
        { title: 'প্রতিষ্ঠানের দুই অর্থ গুলিয়ে ফেলা', body: 'রোগী **goes to hospital**, আত্মীয় **goes to the hospital**। ছাত্র **goes to school**, অভিভাবক **goes to the school**। কাজটা দেখে article বাছো।' },
      ],
      realLife: 'ছুটির আবেদনে: **"My mother is in hospital, so I need leave."** পরিচয়ে: **"I can speak Bengali, Hindi and English."** রুটিন বলতে: **"I have lunch at one and go to bed at eleven."**',
      revision: [
        'খাবার, ভাষা, খেলা, বিষয়, রোগ — article নেই।',
        'আসল কাজে: go to school / hospital / church / bed — article নেই।',
        'অন্য কাজে বাড়িটায় গেলে the: went to the school to meet the teacher।',
        'নির্দিষ্ট খাবার বা বিশেষণ থাকলে article আসে: the lunch we had, a grand dinner।',
      ],
      items: [
        q('mcq', 1, 'article.zero_detail', { prompt: { en: 'We have ___ lunch at one o\'clock.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'the', 'কিছুই না'], answer: 2, whyWrong: ['খাবার সাধারণভাবে — article নেই।', 'খাবার সাধারণভাবে — article নেই।', null] }, 'lunch, dinner-এর মতো রোজকার খাবারের নামের আগে সাধারণত কোনো article বসে না। যেমন: We eat dinner at nine.'),
        q('mcq', 1, 'article.zero_detail', { prompt: { en: 'My grandmother speaks ___ Bengali.', bn: 'ঠিকটা বাছো।' }, options: ['the', 'a', 'কিছুই না'], answer: 2, whyWrong: ['ভাষায় article নেই।', 'ভাষায় article নেই।', null] }, '**Bengali** এখানে ভাষার নাম; শুধু ভাষার নামের আগে a বা the বসে না। যেমন: He is learning English.'),
        q('mcq', 2, 'article.zero_detail', { prompt: { en: 'The injured man was taken to ___ hospital.', bn: 'চিকিৎসার জন্য — ঠিকটা বাছো।' }, options: ['কিছুই না', 'a', 'an'], answer: 0, whyWrong: [null, 'চিকিৎসার জন্য — article নেই।', 'চিকিৎসার জন্য — article নেই।'] }, 'আহত লোকটা চিকিৎসার জন্য গেছে, মানে হাসপাতালের আসল কাজে; তখন **to hospital** article ছাড়া বলা যায়। যেমন: The child is at school.'),
        q('mcq', 2, 'article.zero_detail', { prompt: { en: 'Father went to ___ school to collect my mark sheet.', bn: 'পড়তে নয়, অন্য কাজে — ঠিকটা বাছো।' }, options: ['কিছুই না', 'the', 'a'], answer: 1, whyWrong: ['বাবা পড়তে যাননি — the লাগবে।', null, 'নির্দিষ্ট স্কুল — the।'] }, 'বাবা পড়তে যাননি, মার্কশিট আনতে গেছেন; আসল কাজ ছাড়া অন্য কাজে গেলে **the school**। যেমন: He went to the church to repair the roof.'),
        q('mcq', 3, 'article.zero_detail', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The children go to the school by the bus.', 'The children go to school by bus.', 'Children go to the school by a bus.'], answer: 1, whyWrong: ['পড়তে যাওয়া — school; by bus।', null, 'পড়তে যাওয়া — school; by bus।'] }, 'go to school by bus — পরীক্ষায় মনে রাখো।'),
        q('mcq', 3, 'article.zero_detail', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He is suffering from the fever.', 'He is suffering from fever.', 'He is suffering from a fevers.'], answer: 1, whyWrong: ['রোগের নামে সাধারণত the নেই।', null, 'fevers বহুবচন, a-র সঙ্গে বসে না।'] }, 'সাধারণভাবে জ্বরে ভোগা বোঝাতে **suffering from fever** বলা হয়; নির্দিষ্ট কোনো জ্বর নয় বলে the লাগে না। যেমন: She has cancer.'),
        q('fill', 1, 'article.zero_detail', { prompt: { en: 'I go to ___ at ten every night.', bn: '"আমি রোজ রাত দশটায় ঘুমোতে যাই।"' }, accept: ['bed'] }, 'ঘুমোতে যাওয়া বিছানার আসল কাজ, তাই **go to bed**, মাঝে the বা my বসে না। যেমন: The children are in bed.'),
        q('fill', 2, 'article.zero_detail', { prompt: { en: 'Do you play ___?', bn: '"তুমি কি দাবা খেলো?" (এক শব্দে)' }, accept: ['chess'] }, 'দাবা হলো **chess**; খেলার নামের আগে article বসে না, তাই শুধু chess। যেমন: We play carrom on Sundays.'),
        q('error', 2, 'article.zero_detail', { prompt: TAP, segments: ['We had', 'the breakfast', 'at seven.'], wrong: 1, fix: 'breakfast' }, 'সকালের রোজকার খাবার বোঝাচ্ছে, তাই **breakfast**-এর আগে the বসবে না। যেমন: I skipped lunch today.'),
        q('error', 3, 'article.zero_detail', { prompt: TAP, segments: ['Ramesh speaks', 'the Hindi', 'very fluently.'], wrong: 1, fix: 'Hindi' }, 'Hindi এখানে ভাষার নাম, তাই আগে **the** বসবে না। যেমন: Rina writes Urdu well.'),
        q('correct', 2, 'article.zero_detail', { prompt: { en: 'She plays the badminton every evening.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She plays badminton every evening.'] }, 'badminton খেলার নাম; খেলার আগে সাধারণত article বসে না, তাই the বাদ যাবে। যেমন: They play hockey after school.'),
        q('translate', 2, 'article.zero_detail', { prompt: { bn: 'আমার দাদু হাসপাতালে ভর্তি।' }, accept: ['My grandfather is in hospital.', 'My grandfather is in the hospital.', 'My grandfather has been admitted to hospital.', 'My grandfather has been admitted to the hospital.'] }, 'রোগী হিসেবে ভর্তি থাকলে **in hospital** বলা হয়; in the hospital-ও চলে। বাবার বা মায়ের বাবা হলেন grandfather। যেমন: He is still in hospital.'),
        q('translate', 3, 'article.zero_detail', { prompt: { bn: 'তুমি কি দুপুরের খাবার খেয়েছ?' }, accept: ['Have you had lunch?', 'Did you have lunch?', 'Have you eaten lunch?', 'Did you eat lunch?'] }, 'দুপুরের খাবার **lunch**, আগে a বা the লাগে না; \'খেয়েছ?\' জিজ্ঞেস করতে Have you had …? যেমন: Have you had breakfast?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Articles with proper nouns', bn: 'নামবাচক বিশেষ্যের সঙ্গে article' },
      minutes: 12,
      concepts: ['article.proper_nouns'],
      learn: 'মানুষ, শহর, বেশিরভাগ দেশ, একক পর্বত আর হ্রদের নামে **article নেই** (Kolkata, India, Everest)। কিন্তু নদী, পর্বতমালা, "States / Kingdom / Republic" যুক্ত দেশ, ধর্মগ্রন্থ, সংবাদপত্র আর বিখ্যাত ভবনে **the** (the Ganga, the USA, the Gita, the Telegraph, the Taj Mahal)।',
      why: '"**The** India", "**the** Kolkata" (ভুল); "**USA**", "**Gita**", "**Ramayana**" (the বাদ — ভুল)। ভূগোল, ইতিহাস আর সাধারণ জ্ঞানের উত্তর ইংরেজিতে লিখতে এই নিয়ম রোজ লাগে, আর error spotting-এ তো আছেই।',
      concept: `বাংলায় "ভারত", "গঙ্গা", "গীতা" — সবই শুধু নাম।

ইংরেজিতে ভাগ আছে:
- **নাম নিজেই একক** — India, Kolkata, Rabindranath, Everest → article নেই
- **নামের মধ্যে একটা সাধারণ শব্দ লুকিয়ে** (States, Kingdom, river, range, book) → **the**: the United States, the (river) Ganga, the (holy book) Gita

মনে রাখো: **the USA** = the United **States** of America — "States" সাধারণ শব্দ।`,
      explain: `**article নেই:**

| ধরন | উদাহরণ |
|---|---|
| মানুষ | Rabindranath, Netaji, Mr Sen |
| শহর, গ্রাম, রাজ্য | Kolkata, Siliguri, West Bengal |
| বেশিরভাগ দেশ, মহাদেশ | India, Nepal, Asia, Africa |
| একক পর্বতশৃঙ্গ | Everest, Kanchenjunga |
| হ্রদ (Lake দিয়ে) | Lake Chilika, Lake Victoria |
| দিন, মাস, উৎসব | Monday, January, Durga Puja, Diwali |

**the বসে:**

| ধরন | উদাহরণ |
|---|---|
| নদী, খাল | **the** Ganga, **the** Damodar, **the** Suez Canal |
| সাগর, মহাসাগর, উপসাগর | **the** Arabian Sea, **the** Pacific |
| পর্বতমালা, দ্বীপপুঞ্জ | **the** Himalayas, **the** Aravallis, **the** Andamans |
| States / Kingdom / Republic / বহুবচন দেশ | **the** USA, **the** UK, **the** Netherlands, **the** Maldives |
| ধর্মগ্রন্থ, মহাকাব্য | **the** Gita, **the** Ramayana, **the** Bible, **the** Quran |
| সংবাদপত্র | **the** Statesman, **the** Times of India |
| বিখ্যাত ভবন, স্মৃতিস্তম্ভ | **the** Taj Mahal, **the** Victoria Memorial, **the** Red Fort |
| পরিবার (বহুবচন) | **the** Boses, **the** Sharmas (= বসু পরিবার) |
| ট্রেন, জাহাজ | **the** Rajdhani Express, **the** Titanic |

**তুলনায় নাম — a / the:**
- Kalidas is **the Shakespeare** of India. (ভারতের শেক্সপিয়র)
- He is **a Shakespeare** in the making. (শেক্সপিয়রের মতো একজন)

**কৌশল:** নামটা কি একক জিনিস (একটা শহর, একটা মানুষ, একটা শৃঙ্গ)? article নেই। নাকি দলবদ্ধ বা কোনো শ্রেণির নাম (নদী, পর্বতমালা, States, বই, কাগজ)? the।

**অনুবাদের সময়:** "রামায়ণ পড়েছি" — I have read the Ramayana; "দামোদর নদ" — the Damodar; "মার্কিন যুক্তরাষ্ট্র" — the USA; কিন্তু "ভারত", "কলকাতা", "এভারেস্ট" — the ছাড়া। হ্রদের ক্ষেত্রে "Lake" শব্দটা আগে বসলে the লাগে না, তবে "the Chilika Lake" লিখলেও অনেক বইতে চলে।`,
      rules: [
        { formula: 'no article: persons, cities, most countries, single peaks, lakes', note: 'মানুষ, শহর, বেশিরভাগ দেশ, একক শৃঙ্গ, হ্রদে article নেই।' },
        { formula: 'the + rivers, ranges, the USA / UK, holy books, newspapers, famous buildings', note: 'নদী, পর্বতমালা, USA, ধর্মগ্রন্থ, সংবাদপত্র, বিখ্যাত ভবনে the।' },
      ],
      examples: [
        ex('কলকাতা পশ্চিমবঙ্গের রাজধানী।', 'Kolkata is the capital of West Bengal.', 'শহরের নামে article নেই।'),
        ex('দামোদরকে বাংলার দুঃখ বলা হত।', 'The Damodar was called the sorrow of Bengal.', 'নদী — the।'),
        ex('এভারেস্ট পৃথিবীর সর্বোচ্চ শৃঙ্গ।', 'Everest is the highest peak in the world.', 'একক শৃঙ্গ — article নেই।'),
        ex('আমার মামা আমেরিকায় থাকেন।', 'My uncle lives in the USA.', 'States — the — পরীক্ষায় মনে রাখো।'),
        ex('আমি রোজ গীতা পড়ি।', 'I read the Gita every day.', 'ধর্মগ্রন্থ — the।'),
        ex('কালিদাসকে ভারতের শেক্সপিয়র বলা হয়।', 'Kalidas is called the Shakespeare of India.', 'তুলনায় নাম — the।'),
      ],
      translate: [
        { bn: 'তাজমহল আগ্রায়।', en: 'The Taj Mahal is in Agra.', note: 'বিখ্যাত ভবন — the; শহর — নেই।' },
        { bn: 'বাবা রোজ স্টেটসম্যান পড়েন।', en: 'Father reads the Statesman every day.', note: 'সংবাদপত্র — the।' },
        { bn: 'নেপাল ভারতের প্রতিবেশী।', en: 'Nepal is a neighbour of India.' },
        { bn: 'আন্দামান বঙ্গোপসাগরে।', en: 'The Andamans are in the Bay of Bengal.' },
      ],
      rightWrong: [
        { wrong: 'The India is a large country.', right: 'India is a large country.', why: 'দেশের নামে (সাধারণত) article নেই।' },
        { wrong: 'He has read Ramayana twice.', right: 'He has read the Ramayana twice.', why: 'মহাকাব্য — the।' },
        { wrong: 'My cousin works in UK.', right: 'My cousin works in the UK.', why: 'United Kingdom — the — পরীক্ষায় মনে রাখো।' },
      ],
      mistakes: [
        { title: 'দেশ বা শহরে the', body: '**the India, the Kolkata, the Bangladesh** — ভুল। কিন্তু নামের মধ্যে States, Kingdom, Republic বা বহুবচন থাকলে the: **the USA, the UK, the Netherlands, the Maldives**।' },
        { title: 'ধর্মগ্রন্থ আর নদীতে the বাদ', body: 'বাংলায় "গীতা", "গঙ্গা" — শুধু নাম, তাই **Gita, Ganga** লেখা হয়। ইংরেজিতে **the Gita, the Ganga** — the ছাড়া ভুল।' },
      ],
      realLife: 'ভূগোলের উত্তরে: **"The Teesta flows through North Bengal."** সাধারণ জ্ঞানে: **"The Victoria Memorial is in Kolkata."** আলাপে: **"My brother works in the UAE."**',
      revision: [
        'মানুষ, শহর, বেশিরভাগ দেশ, একক শৃঙ্গ, হ্রদ — article নেই।',
        'নদী, সাগর, পর্বতমালা, দ্বীপপুঞ্জ — the।',
        'দেশের নামে the: the USA, the UK, the UAE, the Netherlands।',
        'ধর্মগ্রন্থ, সংবাদপত্র, বিখ্যাত ভবন — the Gita, the Statesman, the Taj Mahal।',
      ],
      items: [
        q('mcq', 1, 'article.proper_nouns', { prompt: { en: '___ Kolkata is a big city.', bn: 'ঠিকটা বাছো।' }, options: ['The', 'A', 'কিছুই না'], answer: 2, whyWrong: ['শহরের নামে article নেই।', 'শহরের নামে article নেই।', null] }, 'Kolkata শহরের নিজস্ব নাম; শহরের নামের আগে সাধারণত article বসে না। যেমন: Siliguri is a busy town.'),
        q('mcq', 1, 'article.proper_nouns', { prompt: { en: '___ Teesta flows through Jalpaiguri.', bn: 'ঠিকটা বাছো।' }, options: ['The', 'A', 'কিছুই না'], answer: 0, whyWrong: [null, 'নদী একটাই নির্দিষ্ট — a নয়।', 'নদীর নামে the লাগে।'] }, 'Teesta নদীর নাম, আর নদীর নামের আগে **the** বসে। যেমন: The Damodar often floods.'),
        q('mcq', 2, 'article.proper_nouns', { prompt: { en: 'My uncle lives in ___ USA.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'the', 'কিছুই না'], answer: 1, whyWrong: ['নির্দিষ্ট দেশ — a নয়।', null, 'United States — the লাগে।'] }, 'USA-র পুরো নামে **States** (রাজ্যগুলো) আছে; এমন দেশের নামের আগে **the** বসে। যেমন: He works in the UAE.'),
        q('mcq', 2, 'article.proper_nouns', { prompt: { en: 'Tenzing climbed ___ Everest in 1953.', bn: 'ঠিকটা বাছো।' }, options: ['the', 'an', 'কিছুই না'], answer: 2, whyWrong: ['একক শৃঙ্গে article নেই।', 'একক শৃঙ্গে article নেই।', null] }, '**Everest** একটা একক পর্বতশৃঙ্গের নাম; এমন শৃঙ্গের নামের আগে article বসে না। যেমন: He wants to see Kangchenjunga.'),
        q('mcq', 3, 'article.proper_nouns', { prompt: { bn: 'কোন বাক্যটি পুরোপুরি ঠিক?' }, options: ['The Himalayas are in the north of India.', 'Himalayas are in north of the India.', 'The Himalayas are in north of the India.'], answer: 0, whyWrong: [null, 'পর্বতমালা আর দিকে the; India-তে নয়।', 'দিকে the লাগবে; India-তে নয়।'] }, 'Himalayas পর্বতমালা, তাই the; \'উত্তর দিকে\' হলো in **the north**; India দেশের নামে the নেই। যেমন: The Alps are in the south of Germany.'),
        q('mcq', 3, 'article.proper_nouns', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I have read Mahabharata.', 'I have read the Mahabharata.', 'I have read a Mahabharata.'], answer: 1, whyWrong: ['মহাকাব্যে the লাগে।', null, 'নির্দিষ্ট মহাকাব্য — a নয়।'] }, 'Mahabharata একটা নির্দিষ্ট, বিখ্যাত মহাকাব্য; এমন মহাকাব্য বা ধর্মগ্রন্থের নামের আগে **the** বসে। যেমন: She reads the Ramayana.'),
        q('fill', 1, 'article.proper_nouns', { prompt: { en: '___ Taj Mahal is in Agra.', bn: 'বিখ্যাত ভবন — ঠিক article।' }, accept: ['The'] }, '**Taj Mahal** একটা বিখ্যাত সৌধ; এমন বিখ্যাত ভবনের নামের আগে সাধারণত the বসে। যেমন: The Victoria Memorial is in Kolkata.'),
        q('fill', 2, 'article.proper_nouns', { prompt: { en: 'Kalidas is called ___ Shakespeare of India.', bn: '"কালিদাস ভারতের শেক্সপিয়র।"' }, accept: ['the'] }, 'আসল Shakespeare নয়, তাঁর সঙ্গে তুলনা করে \'ভারতের সেই শেক্সপিয়র\' বোঝানো হচ্ছে, তাই **the**। যেমন: Samudragupta is called the Napoleon of India.'),
        q('error', 2, 'article.proper_nouns', { prompt: TAP, segments: ['The Bangladesh', 'is our', 'neighbour.'], wrong: 0, fix: 'Bangladesh' }, 'Bangladesh একটা দেশের সাধারণ একক নাম; এমন নামের আগে **the** বসে না। যেমন: Nepal is a beautiful country.'),
        q('error', 3, 'article.proper_nouns', { prompt: TAP, segments: ['My father reads', 'Statesman', 'every morning.'], wrong: 1, fix: 'the Statesman' }, 'Statesman একটা খবরের কাগজের নাম; সংবাদপত্রের নামের আগে সাধারণত **the** বসে। যেমন: I read the Telegraph.'),
        q('correct', 2, 'article.proper_nouns', { prompt: { en: 'My cousin works in UK.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My cousin works in the UK.'] }, 'UK-র পুরো নামে **Kingdom** শব্দটা আছে, তাই আগে the বসে: the UK। যেমন: She studied in the United Kingdom.'),
        q('translate', 2, 'article.proper_nouns', { prompt: { bn: 'আমি রোজ গীতা পড়ি।' }, accept: ['I read the Gita every day.', 'I read the Gita daily.', 'Every day I read the Gita.'] }, 'Gita একটা ধর্মগ্রন্থ, তার আগে **the** বসে; \'রোজ পড়ি\' অভ্যাস, তাই সোজা read। যেমন: He reads the Bible every night.'),
        q('translate', 3, 'article.proper_nouns', { prompt: { bn: 'আন্দামান বঙ্গোপসাগরে।' }, accept: ['The Andamans are in the Bay of Bengal.', 'The Andaman Islands are in the Bay of Bengal.'] }, 'Andamans অনেক দ্বীপের দল, আর Bay of Bengal উপসাগর; দুটোর আগেই **the**, আর ক্রিয়া are। যেমন: The Nicobars are far from Kolkata.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Article position and exam traps', bn: 'Article-এর অবস্থান ও পরীক্ষার ফাঁদ' },
      minutes: 14,
      concepts: ['article.exam_traps'],
      learn: 'সাধারণত article বসে বিশেষণের আগে (a good boy)। কিন্তু কিছু শব্দের **পরে** বসে: **such a** good boy, **what a** day, **quite a** few, **half an** hour, **many a** man, আর **so / too / as + বিশেষণ + a + বিশেষ্য** (so good a boy)। সঙ্গে আরও ফাঁদ: **a number of / the number of**, **the secretary and treasurer** (একজন) বনাম **the secretary and the treasurer** (দুজন)।',
      why: '"**A half** hour", "**A such** nice man", "**The** number of students **are**" — এগুলো WBCS, SSC আর রেলের প্রশ্নপত্রে বারবার ফিরে আসে। এক-দুটো নিয়ম জানলেই প্রতি পরীক্ষায় একটা নিশ্চিত নম্বর।',
      concept: `বাংলায় "এমন **একটা** ভালো ছেলে", "আধ ঘণ্টা", "কী **একটা** দিন!" — "একটা" কোথায় বসছে খেয়াল করো।

ইংরেজিতে কিছু শব্দ article-কে **পিছনে ঠেলে দেয়**:
- such **a** → such **a** nice man (✗ a such)
- what **a** → What **a** day!
- half **an** → half **an** hour (✗ a half hour — ব্রিটিশ নিয়মে)
- many **a** → many **a** student (= অনেক ছাত্র, একবচন ক্রিয়া)`,
      explain: `**article পিছনে:**

| গঠন | উদাহরণ |
|---|---|
| **such a / an** + (বিশেষণ) + বিশেষ্য | She is **such a** kind lady. |
| **what a / an** (বিস্ময়) | **What a** beautiful sunset! |
| **quite a / rather a** | It was **quite a** surprise. |
| **half an / half a** | **half an** hour, **half a** kilo |
| **many a** + একবচন + একবচন ক্রিয়া | **Many a** student **has** failed. |
| **so / too / as + বিশেষণ + a + বিশেষ্য** | He is **so honest a** man that … / **as good a** player **as** his brother |
| **all the / both the** | **all the** boys, **both the** sisters |

**a number of বনাম the number of:**
- **A number of** students **are** absent. (অনেক ছাত্র — বহুবচন)
- **The number of** students **is** fifty. (সংখ্যাটা — একবচন)

**article একবার না দুবার:**
- **The** secretary and treasurer **has** come. → একজন মানুষ দুই পদে।
- **The** secretary and **the** treasurer **have** come. → দুজন আলাদা মানুষ।

**most বনাম the most:**
- This is **the most** interesting book. (সবচেয়ে)
- This is **a most** interesting book. (খুবই — very অর্থে)
- **Most** people like tea. (বেশিরভাগ — the ছাড়া; ✗ the most people)

**a lot of, a great deal of, a good many** — a বাদ দেওয়া যায় না।

**কৌশল:** such, what, half, many, so, too, as দেখলে থামো — article তাদের **পরে** বসে কি না দেখো। আর "number" দেখলে আগের a / the দেখে ক্রিয়া বাছো।

**অনুবাদের সময়:** "আধ ঘণ্টা" — half an hour; "এমন একজন সৎ মানুষ" — such an honest man; "অনেক ছাত্র" — a number of students / many a student; "বেশিরভাগ লোক" — most people (the ছাড়া)।

**পুরো অধ্যায়ের সারকথা:** article বাছার তিনটে ধাপ — প্রথমে দেখো বিশেষ্যটা গোনা যায় কি না আর একবচন কি না; তারপর দেখো শ্রোতা জিনিসটা নির্দিষ্টভাবে চেনে কি না; শেষে দেখো খাবার, ভাষা, খেলা, প্রতিষ্ঠান বা নামের মতো কোনো বিশেষ নিয়ম খাটছে কি না। এই তিন প্রশ্নের উত্তর দিলে প্রায় সব প্রশ্নে ঠিক article বেরিয়ে আসবে। আর such, what, half, many দেখলে article-এর অবস্থানটাও একবার যাচাই করে নিও।`,
      rules: [
        { formula: 'such a · what a · half an · many a · so + adj + a + noun', note: 'এই শব্দগুলোর পরে article বসে।' },
        { formula: 'a number of + plural verb · the number of + singular verb', note: 'a number of বহুবচন; the number of একবচন।' },
        { formula: 'the A and B (one person) · the A and the B (two people)', note: 'একবার the — একজন; দুবার the — দুজন।' },
      ],
      examples: [
        ex('সে এমন একজন দয়ালু মহিলা!', 'She is such a kind lady!', 'such a — পরীক্ষায় মনে রাখো।'),
        ex('কী সুন্দর সূর্যাস্ত!', 'What a beautiful sunset!', 'what a — পরীক্ষায় মনে রাখো।'),
        ex('আমি আধ ঘণ্টা অপেক্ষা করলাম।', 'I waited for half an hour.', 'half an — পরীক্ষায় মনে রাখো।'),
        ex('অনেক ছাত্র অনুপস্থিত।', 'A number of students are absent.', 'a number of — বহুবচন।'),
        ex('ছাত্রের সংখ্যা পঞ্চাশ।', 'The number of students is fifty.', 'the number of — একবচন।'),
        ex('বেশিরভাগ লোক চা পছন্দ করে।', 'Most people like tea.', 'most — the ছাড়া।'),
      ],
      translate: [
        { bn: 'ট্রেনটা আধ ঘণ্টা দেরিতে এল।', en: 'The train came half an hour late.', note: 'half an hour — পরীক্ষায় মনে রাখো।' },
        { bn: 'আমি এমন একজন সৎ মানুষ আগে দেখিনি।', en: 'I have never seen such an honest man before.', note: 'such an — পরীক্ষায় মনে রাখো।' },
        { bn: 'কী দারুণ খেলা!', en: 'What a wonderful match!' },
        { bn: 'অনেক মানুষ বন্যায় ঘর হারিয়েছে।', en: 'A number of people have lost their homes in the flood.' },
      ],
      rightWrong: [
        { wrong: 'He is a such nice man.', right: 'He is such a nice man.', why: 'such-এর পরে a।' },
        { wrong: 'I waited for a half hour.', right: 'I waited for half an hour.', why: 'half an hour — পরীক্ষায় মনে রাখো।' },
        { wrong: 'The number of applicants are very large.', right: 'The number of applicants is very large.', why: 'the number of — একবচন ক্রিয়া।' },
      ],
      mistakes: [
        { title: 'such, what, half-এর আগে a', body: '**a such, a what, a half hour** — ভুল ক্রম। article পরে: **such a, what a, half an hour**।' },
        { title: 'a number আর the number গুলিয়ে ফেলা', body: '**a number of** = অনেক (বহুবচন ক্রিয়া)। **the number of** = সংখ্যাটা (একবচন ক্রিয়া)। "The number of cases **are** rising" — ভুল; **is** rising।' },
      ],
      realLife: 'খবরে: **"The number of Covid cases is falling."** কথায়: **"What a nice surprise!"** ফোনে: **"I will reach in half an hour."**',
      revision: [
        'such a, what a, quite a, half an, many a — article পরে।',
        'so / too / as + বিশেষণ + a + বিশেষ্য: so good a boy।',
        'a number of — বহুবচন; the number of — একবচন।',
        'একবার the = একজন; দুবার the = দুজন।',
        'most people (the ছাড়া); the most (সবচেয়ে); a most (খুবই)।',
      ],
      items: [
        q('mcq', 1, 'article.exam_traps', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['a such good boy', 'such a good boy', 'such good a boy'], answer: 1, whyWrong: ['such-এর পরে a।', null, 'a বসে বিশেষণের আগে।'] }, '**such**-এর পরে a বসে, তারপর গুণের শব্দ আর নাম: such + a + good + boy। যেমন: It was such a hot day.'),
        q('mcq', 1, 'article.exam_traps', { prompt: { bn: '"আধ ঘণ্টা" — কোনটি ঠিক?' }, options: ['a half hour', 'half an hour', 'half a hour'], answer: 1, whyWrong: ['half-এর পরে article।', null, 'hour-এর h চুপ — an।'] }, '\'আধ ঘণ্টা\' হলো **half an hour**; hour-এর h চুপ বলে an। যেমন: Boil it for half an hour.'),
        q('mcq', 2, 'article.exam_traps', { prompt: { en: 'A number of boys ___ playing outside.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['a number of — বহুবচন।', null, 'a number of — বহুবচন।'] }, 'a number of — are — পরীক্ষায় মনে রাখো।'),
        q('mcq', 2, 'article.exam_traps', { prompt: { en: 'The number of trees ___ decreasing.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['are', 'is', 'have'], answer: 1, whyWrong: ['the number of — একবচন।', null, 'the number of — একবচন।'] }, 'the number of — is — পরীক্ষায় মনে রাখো।'),
        q('mcq', 3, 'article.exam_traps', { prompt: { en: 'The secretary and treasurer ___ arrived.', bn: 'একজন মানুষ দুই পদে — ঠিক ক্রিয়া বাছো।' }, options: ['has', 'have', 'are'], answer: 0, whyWrong: [null, 'একবার the — একজন, একবচন।', 'একজন — একবচন।'] }, 'the শুধু একবার, secretary-র আগে; তাই দুটো পদে একজনই মানুষ, আর একজনের সঙ্গে **has**। যেমন: The poet and singer is here.'),
        q('mcq', 3, 'article.exam_traps', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The most people like sweets.', 'Most people like sweets.', 'Most of people like sweets.'], answer: 1, whyWrong: ['বেশিরভাগ — the ছাড়া।', null, 'most of-এর পরে the বা সর্বনাম লাগে।'] }, '\'বেশিরভাগ মানুষ\' সাধারণভাবে বলতে **Most people**, আগে the বা পরে of লাগে না। যেমন: Most children love games.'),
        q('mcq', 3, 'article.exam_traps', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He is so good a player that everyone likes him.', 'He is a so good player that everyone likes him.', 'He is so a good player that everyone likes him.'], answer: 0, whyWrong: [null, 'so-এর পরে বিশেষণ, তারপর a।', 'so + বিশেষণ + a।'] }, '**so**-র ঠিক পরে গুণের শব্দ, তারপর a, তারপর নাম: so + good + a + player। যেমন: It is so big a house that we get lost.'),
        q('fill', 1, 'article.exam_traps', { prompt: { en: 'What ___ lovely garden!', bn: '"কী সুন্দর বাগান!"' }, accept: ['a'] }, 'অবাক হয়ে প্রশংসা করতে, একটা গোনা যায় এমন জিনিস হলে **What a** বলে। যেমন: What a clever boy!'),
        q('fill', 2, 'article.exam_traps', { prompt: { en: 'Many ___ man has died for his country.', bn: '"অনেক মানুষ দেশের জন্য প্রাণ দিয়েছে।"' }, accept: ['a'] }, '**Many a** মানে \'অনেক\', কিন্তু পরে নাম আর ক্রিয়া দুটোই একবচন: many a man has। যেমন: Many a student has tried this.'),
        q('error', 2, 'article.exam_traps', { prompt: TAP, segments: ['She is', 'a such brilliant', 'student.'], wrong: 1, fix: 'such a brilliant' }, '**a** ভুল জায়গায় বসেছে; such-এর আগে নয়, পরে বসে: such a brilliant student। যেমন: He is such a kind man.'),
        q('error', 3, 'article.exam_traps', { prompt: TAP, segments: ['The number of cases', 'are rising', 'every day.'], wrong: 1, fix: 'is rising' }, '**The number of** মানে \'সংখ্যাটা\', কর্তা সেই একটা সংখ্যা; তাই are নয়, is। যেমন: The number of cars is growing.'),
        q('correct', 2, 'article.exam_traps', { prompt: { en: 'I waited for a half hour.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I waited for half an hour.'] }, '\'আধ ঘণ্টা\' সাধারণত **half an hour** বলা হয়: আগে half, তারপর an hour। যেমন: We walked for half an hour.'),
        q('translate', 3, 'article.exam_traps', { prompt: { bn: 'আমি এমন একজন সৎ মানুষ আগে দেখিনি।' }, accept: ['I have never seen such an honest man before.', 'I have never seen such an honest person before.', 'I had never seen such an honest man before.', 'I have not seen such an honest man before.'] }, 'such-এর পরে article বসে; **honest**-এর h চুপ, স্বরধ্বনিতে শুরু, তাই such an honest man। যেমন: It was such an easy question.'),
      ],
    }),
  ],
};
