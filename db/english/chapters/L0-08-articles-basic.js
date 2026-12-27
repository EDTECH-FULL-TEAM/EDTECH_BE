'use strict';

/**
 * L0-08 Articles: A, An, The. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: a / an by sound (builds on L0-02 p2), "the" for a known or unique thing, and the common places where no
 * article goes (names, languages, meals, plural/uncountable in general, go to school/bed). Advanced article rules
 * (geography, "the" + adjective, exam traps) → L3.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L0-08-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L0-08',
  level: 0,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'a আর an কখন বসে (প্রথম আওয়াজ দেখে), the কখন বসে (চেনা বা একটাই জিনিস), আর কোথায় কোনো article বসে না (নাম, ভাষা, খাবারের বেলা, সাধারণ অর্থে বহুবচন)।',
    en: 'A or an by sound, "the" for a known or unique thing, and where no article goes.',
  },
  prerequisites: ['L0-07'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'A or an: the sound rule', bn: 'A না an: উচ্চারণের নিয়ম' },
      minutes: 15,
      concepts: ['article.a_an_sound'],
      learn: '**a** আর **an** দুটোরই মানে "একটা / একজন"। কোনটা বসবে তা ঠিক করে পরের শব্দের **প্রথম আওয়াজ** — অক্ষর নয়। এই পাঠে নিয়মটা পাকা করব, আর দেখব a / an কখন একেবারেই বসে না।',
      why: 'বাংলায় "একটা" বা "একজন" প্রায়ই বাদ দিই: "সে ডাক্তার"। ইংরেজিতে একবচন গোনা যায় এমন বিশেষ্যের আগে a / an প্রায় সবসময় লাগে: **He is a doctor.** আর a / an-এর ভুল পরীক্ষার error spotting-এ সবচেয়ে বেশি আসা প্রশ্নগুলোর একটা — বিশেষ করে **an university, a hour, a MLA**।',
      concept: `বাংলায় "একটা আম", "একটা ছাতা" — "একটা" সব শব্দের আগে একই।

ইংরেজিতে দুটো রূপ, কারণ উচ্চারণে সুবিধা: **a mango** ("আ ম্যাংগো"), কিন্তু **an umbrella** — "আ আমব্রেলা" বললে দুটো স্বর পাশাপাশি এসে আটকে যায়, তাই মাঝে n বসিয়ে "অ্যান আমব্রেলা"।

L0-02-এ শিখেছ — স্বরধ্বনি না ব্যঞ্জনধ্বনি, সেটা অক্ষর দেখে নয়, **আওয়াজ** শুনে ঠিক হয়।`,
      explain: `**নিয়ম: পরের শব্দের প্রথম আওয়াজ**

- **স্বরধ্বনি** (অ, আ, ই, উ, এ, ও-র মতো আওয়াজ) → **an**
- **ব্যঞ্জনধ্বনি** → **a**

| a (ব্যঞ্জনধ্বনি) | an (স্বরধ্বনি) |
|---|---|
| a book, a dog | an apple, an egg |
| a **u**niversity ("ইউ") | an **u**mbrella ("আ") |
| a **u**seful book ("ইউ") | an **u**gly box ("আ") |
| a **o**ne-rupee coin ("ওয়") | an **o**range |
| a **h**ouse (h উচ্চারিত) | an **h**our, an **h**onest man (h চুপ) |
| a **B**DO ("বি") | an **M**LA, an **S**I ("এম", "এস") |

**বিশেষণ থাকলে বিশেষণের আওয়াজ দেখো:** an apple, কিন্তু **a red** apple; a boy, কিন্তু **an honest** boy।

**a / an কোথায় বসে:**
- একবচন, গোনা যায় এমন বিশেষ্য: **a** pen, **an** egg
- পেশা বা পরিচয়: He is **a** teacher. She is **an** engineer.

**কোথায় বসে না:**
- বহুবচনে: ✗ a books → ✓ books / some books
- গোনা যায় না এমন বিশেষ্যে: ✗ a water, ✗ an advice

**কীভাবে বিচার করবে:** শব্দটা মনে মনে জোরে বলো — প্রথমে কোন আওয়াজ শুনছ? বানান দেখে নয়, কান দিয়ে বিচার করো। এই অভ্যাস তৈরি হলে আর ভুল হবে না।`,
      rules: [
        { formula: 'a + consonant SOUND · an + vowel SOUND', note: 'অক্ষর নয়, পরের শব্দের প্রথম আওয়াজ দেখে a বা an।' },
        { formula: 'a / an only with singular countable nouns', note: 'বহুবচন বা গোনা যায় না এমন বিশেষ্যের আগে a / an বসে না।' },
      ],
      examples: [
        ex('আমি একটা আম খেলাম।', 'I ate a mango.', 'ব্যঞ্জনধ্বনি — a।'),
        ex('আমি একটা ডিম খেলাম।', 'I ate an egg.', 'স্বরধ্বনি — an।'),
        ex('সে একজন ইঞ্জিনিয়ার।', 'She is an engineer.', 'পেশার আগে a / an লাগে।'),
        ex('এটা একটা বিশ্ববিদ্যালয়।', 'This is a university.', '"ইউ" আওয়াজ — a।'),
        ex('আমি এক ঘণ্টা অপেক্ষা করলাম।', 'I waited for an hour.', 'h চুপ — an।'),
        ex('একটা লাল আপেল', 'a red apple', 'বিশেষণ red-এর আওয়াজ দেখে — a।'),
      ],
      translate: [
        { bn: 'সে একজন ডাক্তার।', en: 'He is a doctor.', note: 'বাংলায় "একজন" না থাকলেও ইংরেজিতে a লাগবে।' },
        { bn: 'আমার একটা ছাতা আছে।', en: 'I have an umbrella.' },
        { bn: 'তিনি একজন সৎ মানুষ।', en: 'He is an honest man.', note: 'honest-এর h চুপ।' },
        { bn: 'আমি একটা কমলালেবু চাই।', en: 'I want an orange.' },
      ],
      rightWrong: [
        { wrong: 'She is engineer.', right: 'She is an engineer.', why: 'পেশার আগে a / an লাগে; engineer স্বরধ্বনিতে শুরু — an।' },
        { wrong: 'He studies in an university.', right: 'He studies in a university.', why: 'university "ইউ" আওয়াজে শুরু — ব্যঞ্জনধ্বনি, তাই a।' },
        { wrong: 'I bought a books.', right: 'I bought some books.', why: 'বহুবচনের আগে a বসে না।' },
      ],
      mistakes: [
        { title: 'পেশার আগে a / an বাদ দেওয়া', body: 'বাংলার "সে শিক্ষক" থেকে **"He is teacher"** — ভুল। ইংরেজিতে: **He is a teacher.**' },
        { title: 'অক্ষর দেখে a / an বাছা', body: 'u দেখেই an, h দেখেই a — এই ভুলে **an university, a hour** হয়। শব্দটা মুখে বলে প্রথম আওয়াজ শোনো।' },
      ],
      realLife: 'পরিচয় দিতে: **"I am a student."**, **"My father is a farmer."**, **"My sister is an ANM."** ট্রেনে: **"I\'ll be there in an hour."** — a / an রোজ প্রতিটা কথায়।',
      revision: [
        'ব্যঞ্জনধ্বনির আগে a, স্বরধ্বনির আগে an — অক্ষর নয়, আওয়াজ।',
        'উদাহরণ: a university, a one-rupee coin; কিন্তু an hour, an honest man, an MLA।',
        'পেশার আগে a / an লাগে: He is a doctor।',
        'বহুবচন আর uncountable-এর আগে a / an নয়।',
      ],
      items: [
        q('mcq', 1, 'article.a_an_sound', { prompt: { en: 'I ate ___ egg.', bn: 'a না an?' }, options: ['a', 'an', 'কিছুই না'], answer: 1, whyWrong: ['egg স্বরধ্বনিতে শুরু।', null, 'একবচন গোনা যায় এমন বিশেষ্য — article লাগবে।'] }, '**egg** শুরু হয় "এ" আওয়াজে, যা vowel sound (স্বরধ্বনি), তাই **an**। যেমন: an apple (একটা আপেল)।'),
        q('mcq', 1, 'article.a_an_sound', { prompt: { en: 'He is ___ doctor.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'an', 'কিছুই না'], answer: 0, whyWrong: [null, 'doctor ব্যঞ্জনধ্বনিতে শুরু।', 'পেশার আগে a / an লাগে।'] }, 'পেশা বলতে a বা an লাগে; **doctor** শুরু হয় "ড" আওয়াজে, যা ব্যঞ্জন, তাই **a**। যেমন: She is a nurse. (সে একজন নার্স।)'),
        q('mcq', 2, 'article.a_an_sound', { prompt: { en: 'She studies in ___ university.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'an', 'কিছুই না'], answer: 0, whyWrong: [null, 'university "ইউ" আওয়াজে শুরু — ব্যঞ্জনধ্বনি।', 'একবচন — article লাগবে।'] }, '**university** u দিয়ে লেখা হলেও শুরুর আওয়াজ "ইউ", যা ব্যঞ্জনের মতো, তাই **a**। যেমন: a uniform (একটা ইউনিফর্ম)।'),
        q('mcq', 2, 'article.a_an_sound', { prompt: { en: 'He is ___ honest officer.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'an', 'the'], answer: 1, whyWrong: ['honest-এর h চুপ।', null, 'এখানে কোনো নির্দিষ্ট অফিসারের কথা নয়।'] }, '**honest**-এর h উচ্চারণ হয় না, শুরুতে "অ" আওয়াজ শোনা যায়, তাই **an**। যেমন: an hour (এক ঘণ্টা)।'),
        q('mcq', 3, 'article.a_an_sound', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['an red apple', 'a red apple', 'a apple'], answer: 1, whyWrong: ['বিশেষণ red-এর আওয়াজ দেখে — a।', null, 'apple স্বরধ্বনি — an apple।'] }, 'article বসে পরের শব্দ (red) দেখে — a red apple।'),
        q('mcq', 3, 'article.a_an_sound', { prompt: { bn: 'কোন জোড়াটি পুরোপুরি ঠিক?' }, options: ['an MLA, a BDO', 'a MLA, an BDO', 'an MLA, an BDO'], answer: 0, whyWrong: [null, 'দুটোই উল্টো।', 'BDO "বি" দিয়ে পড়া হয় — a।'] }, 'অক্ষর ধরে পড়লে MLA শুরু হয় "এম" আওয়াজে, তাই an; BDO শুরু "বি" দিয়ে, তাই a। যেমন: an SDO, a DM।'),
        q('fill', 1, 'article.a_an_sound', { prompt: { en: 'I have ___ umbrella.', bn: 'a না an?' }, accept: ['an'], options: ['a', 'an'] }, '**umbrella** শুরু হয় "আ" আওয়াজে, যা স্বরধ্বনি, তাই **an**। যেমন: an orange (একটা কমলালেবু)।'),
        q('fill', 2, 'article.a_an_sound', { prompt: { en: 'The train was late by ___ hour.', bn: 'a না an?' }, accept: ['an'], options: ['a', 'an'] }, '**hour**-এর h চুপ থাকে, উচ্চারণ "আওয়ার", তাই **an**। যেমন: an honest man (একজন সৎ লোক)।'),
        q('fill', 3, 'article.a_an_sound', { prompt: { en: 'Give me ___ one-rupee coin.', bn: 'a না an?' }, accept: ['a'], options: ['a', 'an'] }, '**one** o দিয়ে লেখা হলেও উচ্চারণ "ওয়ান", শুরুটা ব্যঞ্জনধ্বনি, তাই **a**। যেমন: a one-day match (এক দিনের ম্যাচ)।'),
        q('error', 2, 'article.a_an_sound', { prompt: TAP, segments: ['My sister', 'is', 'engineer.'], wrong: 2, fix: 'an engineer.' }, 'পেশার আগে a / an লাগে — an engineer।'),
        q('error', 3, 'article.a_an_sound', { prompt: TAP, segments: ['He bought', 'a books', 'yesterday.'], wrong: 1, fix: 'some books' }, '**a** মানে একটা, তাই বহুবচন books-এর আগে বসে না; **some books** হবে। যেমন: She ate some mangoes. (সে কয়েকটা আম খেল।)'),
        q('correct', 2, 'article.a_an_sound', { prompt: { en: 'He studies in an university.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He studies in a university.', 'He studies at a university.'] }, '**university**-র শুরুতে "ইউ" আওয়াজ, স্বর অক্ষর u দেখে an দিও না; হবে **a university**। যেমন: a useful book (একটা কাজের বই)।'),
        q('translate', 2, 'article.a_an_sound', { prompt: { bn: 'সে একজন শিক্ষক।' }, accept: ['He is a teacher.', 'She is a teacher.'] }, 'একজনের পেশা বলতে তার আগে **a** বসে; বাংলার মতো শুধু He is teacher বললে ভুল। যেমন: He is a driver. (সে একজন চালক।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: '"The" for a known thing', bn: 'নির্দিষ্ট জিনিসের আগে "the"' },
      minutes: 15,
      concepts: ['article.the_specific'],
      learn: '**the** মানে মোটামুটি "সেই / ওই / -টা"। বক্তা আর শ্রোতা দুজনেই যখন জানে **কোন জিনিসটার** কথা হচ্ছে, তখন the। এই পাঠে শিখব কখন a থেকে the-তে যেতে হয়, আর কোন জিনিসের আগে সবসময় the।',
      why: 'বাংলায় "-টা, -টি, -গুলো" দিয়ে আমরা নির্দিষ্ট জিনিস বোঝাই: "বই**টা** দাও"। ইংরেজিতে সেই কাজ করে the। the বাদ দিলে বা ভুল জায়গায় বসালে বাক্যের মানে ঝাপসা হয়। পরীক্ষায় the-এর প্রশ্ন (the sun, the Ganga, the best) প্রায় প্রতিবার আসে।',
      concept: `বাংলা: "আমি **একটা** বই কিনলাম। **বইটা** খুব ভালো।"
ইংরেজি: "I bought **a** book. **The** book is very good."

প্রথমবার বললে — **a** (কোনো একটা বই)। দ্বিতীয়বার — **the** (সেই বইটা, যেটার কথা বললাম)।

বাংলার "-টা" যেখানে নির্দিষ্ট জিনিস বোঝায়, ইংরেজিতে সেখানে প্রায়ই the।`,
      explain: `**the বসে যখন:**

| কখন | উদাহরণ |
|---|---|
| **আগে একবার বলা হয়েছে** | I saw a dog. **The** dog was black. |
| **দুজনেই জানে কোনটা** | Close **the** door. (এই ঘরের দরজা) |
| **পৃথিবীতে একটাই** | **the** sun, **the** moon, **the** sky, **the** earth |
| **নদী, সমুদ্র, পর্বতমালা** | **the** Ganga, **the** Bay of Bengal, **the** Himalayas |
| **superlative (সবচেয়ে)** | **the** best, **the** tallest, **the** most beautiful |
| **ক্রমবাচক সংখ্যা** | **the** first, **the** second, **the** last |
| **বাদ্যযন্ত্র বাজানো** | play **the** guitar, play **the** harmonium |
| **বিখ্যাত বই / পত্রিকা** | **the** Ramayana, **the** Statesman |

**a আর the-এর তফাত:**
- **a** pen = কোনো একটা কলম (যেকোনো)
- **the** pen = সেই নির্দিষ্ট কলমটা

**the বহুবচনেও বসে:** **The** boys in my class are good. (আমার ক্লাসের ছেলেরা — নির্দিষ্ট দল)

**বাংলা থেকে অনুবাদের কৌশল:** বাংলা বাক্যে "-টা, -টি, -গুলো" থাকলে ভাবো — নির্দিষ্ট কিছু বোঝাচ্ছে কি না। "বইটা দাও" = Give me the book। "একটা বই দাও" = Give me a book। বাংলা "-টা" সবসময় the নয় ("একটা" = a), তাই মানে দেখে বিচার করো।`,
      rules: [
        { formula: 'first mention: a / an → second mention: the', note: 'প্রথমবার a, তারপর সেই জিনিসের কথা বললে the।' },
        { formula: 'the + unique thing · river · superlative · ordinal', note: 'একটাই জিনিস, নদী, সবচেয়ে আর ক্রমবাচকের আগে the: the sun, the Ganga, the best, the first।' },
      ],
      examples: [
        ex('আমি একটা কুকুর দেখলাম। কুকুরটা কালো ছিল।', 'I saw a dog. The dog was black.', 'প্রথমবার a, দ্বিতীয়বার the।'),
        ex('দরজাটা বন্ধ করো।', 'Close the door.', 'কোন দরজা — দুজনেই জানে।'),
        ex('সূর্য পূর্বে ওঠে।', 'The sun rises in the east.', 'সূর্য একটাই — the।'),
        ex('গঙ্গা একটা পবিত্র নদী।', 'The Ganga is a holy river.', 'নদীর নামের আগে the।'),
        ex('সে ক্লাসে সবচেয়ে লম্বা।', 'He is the tallest in the class.', 'সবচেয়ে (superlative) — the।'),
        ex('আমি প্রথম হলাম।', 'I came first. / I was the first.', 'came first — এখানে first ক্রিয়াবিশেষণ, the লাগে না; was the first — এখানে the লাগে।'),
      ],
      translate: [
        { bn: 'চাঁদটা উজ্জ্বল।', en: 'The moon is bright.', note: 'চাঁদ একটাই — the।' },
        { bn: 'বইটা টেবিলের ওপর।', en: 'The book is on the table.', note: '"-টা" এখানে নির্দিষ্ট — the।' },
        { bn: 'সে হারমোনিয়াম বাজায়।', en: 'She plays the harmonium.', note: 'বাদ্যযন্ত্রের আগে the।' },
        { bn: 'এটা সবচেয়ে ভালো দোকান।', en: 'This is the best shop.' },
      ],
      rightWrong: [
        { wrong: 'Sun rises in the east.', right: 'The sun rises in the east.', why: 'সূর্য একটাই — the লাগবে।' },
        { wrong: 'He is best student in the class.', right: 'He is the best student in the class.', why: 'superlative (best)-এর আগে the।' },
        { wrong: 'I saw a film. A film was good.', right: 'I saw a film. The film was good.', why: 'দ্বিতীয়বার সেই নির্দিষ্ট ছবিটা — the।' },
      ],
      mistakes: [
        { title: 'একটাই জিনিসের আগে the বাদ', body: '**Sun is hot, Earth is round** — ভুল। একটাই আছে এমন জিনিসের আগে the: **The sun is hot. The earth is round.**' },
        { title: 'superlative-এর আগে the বাদ', body: '**He is best player** — ভুল। "সবচেয়ে" মানেই একজন নির্দিষ্ট: **He is the best player.**' },
      ],
      realLife: 'অফিসে: **"Please close the door."**, **"Where is the file?"** খবরে: **"The Prime Minister visited the flood-hit areas."** ট্রেনে: **"The train to Howrah is late."** — the রোজকার কথার সবচেয়ে বেশি ব্যবহৃত শব্দ।',
      revision: [
        'the = সেই নির্দিষ্ট জিনিস, যেটা দুজনেই চেনে।',
        'প্রথমবার a / an, তারপর the।',
        'একটাই জিনিস (the sun), নদী (the Ganga), superlative (the best), ক্রমবাচক (the first)।',
        'বাংলার "-টা" নির্দিষ্ট বোঝালে the; "একটা" হলে a।',
      ],
      items: [
        q('mcq', 1, 'article.the_specific', { prompt: { en: '___ sun is very hot.', bn: 'ঠিকটা বাছো।' }, options: ['A', 'An', 'The'], answer: 2, whyWrong: ['সূর্য একটাই — a নয়।', 'সূর্য একটাই — an নয়।', null] }, '**sun** আমাদের কাছে একটাই, কোন সূর্য তা সবাই জানে, তাই **The**। যেমন: The moon is bright. (চাঁদটা উজ্জ্বল।)'),
        q('mcq', 1, 'article.the_specific', { prompt: { en: 'Please close ___ door.', bn: '"দরজাটা বন্ধ করো।"' }, options: ['a', 'the', 'an'], answer: 1, whyWrong: ['কোন দরজা — দুজনেই জানে, তাই নির্দিষ্ট।', null, 'door ব্যঞ্জনধ্বনি, আর এখানে নির্দিষ্ট দরজা।'] }, 'কোন দরজা বন্ধ করতে হবে তা দুজনেই বুঝছে, তাই **the door**। যেমন: Open the window, please. (জানালাটা খোলো।)'),
        q('mcq', 2, 'article.the_specific', { prompt: { en: 'I bought a pen. ___ pen is blue.', bn: 'ঠিকটা বাছো।' }, options: ['A', 'The', 'An'], answer: 1, whyWrong: ['দ্বিতীয়বার সেই কলমটা — the।', null, 'pen ব্যঞ্জনধ্বনি, আর এটা নির্দিষ্ট।'] }, 'কলমের কথা আগের বাক্যে একবার বলা হয়েছে, এখন সেই কলমটাই, তাই **The**। যেমন: I saw a cat. The cat was white. (বিড়ালটা সাদা।)'),
        q('mcq', 2, 'article.the_specific', { prompt: { en: 'He is ___ tallest boy in the class.', bn: 'ঠিকটা বাছো।' }, options: ['a', 'the', 'কিছুই না'], answer: 1, whyWrong: ['সবচেয়ে লম্বা একজনই — a নয়।', null, 'superlative-এর আগে the লাগে।'] }, '**tallest** মানে সবচেয়ে লম্বা, ক্লাসে এমন একজনই, তাই আগে **the**। যেমন: This is the biggest room. (এটা সবচেয়ে বড় ঘর।)'),
        q('mcq', 3, 'article.the_specific', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Ganga is a holy river.', 'The Ganga is a holy river.', 'The Ganga is the holy river.'], answer: 1, whyWrong: ['নদীর নামের আগে the লাগে।', null, 'এখানে "একটা পবিত্র নদী" — a holy river।'] }, 'নদী — the Ganga; "একটা নদী" — a river।'),
        q('fill', 1, 'article.the_specific', { prompt: { en: '___ moon is bright tonight.', bn: '"আজ রাতে চাঁদটা উজ্জ্বল।"' }, accept: ['The'], options: ['The', 'A', 'An'] }, 'আকাশে **moon** একটাই, তাই কোন চাঁদ তা সবাই বোঝে: **The moon**। যেমন: The sky is blue. (আকাশ নীল।)'),
        q('fill', 2, 'article.the_specific', { prompt: { en: 'She plays ___ guitar.', bn: '"সে গিটার বাজায়।"' }, accept: ['the'], options: ['the', 'a', 'an'] }, 'বাদ্যযন্ত্র বাজানো বোঝালে তার নামের আগে সাধারণত **the** বসে: play **the** guitar। যেমন: He plays the flute. (সে বাঁশি বাজায়।)'),
        q('fill', 3, 'article.the_specific', { prompt: { en: 'Rina was ___ first to arrive.', bn: '"রিনা প্রথম এসেছিল।"' }, accept: ['the'], options: ['the', 'a', 'an'] }, '**first** মানে প্রথম; ক্রম বোঝানো এমন শব্দের আগে সাধারণত **the** বসে। যেমন: This is the second lesson. (এটা দ্বিতীয় পাঠ।)'),
        q('error', 2, 'article.the_specific', { prompt: TAP, segments: ['Earth', 'moves around', 'the sun.'], wrong: 0, fix: 'The earth' }, 'আমাদের **earth** একটাই, কোনটা তা সবাই জানে, তাই সাধারণত **The earth** বলা হয়। যেমন: The sun rises in the east. (সূর্য পূর্বে ওঠে।)'),
        q('error', 3, 'article.the_specific', { prompt: TAP, segments: ['Kolkata is', 'one of largest', 'cities in India.'], wrong: 1, fix: 'one of the largest' }, '**largest** মানে সবচেয়ে বড়, তার আগে the লাগে: **one of the largest**। যেমন: one of the oldest temples (সবচেয়ে পুরোনো মন্দিরগুলোর একটা)।'),
        q('correct', 2, 'article.the_specific', { prompt: { en: 'He is best player in our team.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He is the best player in our team.', 'He is the best player on our team.'] }, '**best** মানে সবার সেরা, এমন খেলোয়াড় একজনই, তাই **the best**। যেমন: She is the youngest girl here. (সে এখানে সবচেয়ে ছোট মেয়ে।)'),
        q('translate', 2, 'article.the_specific', { prompt: { bn: 'বইটা টেবিলের ওপর।' }, accept: ['The book is on the table.'] }, 'কোন বই আর কোন টেবিল, দুটোই জানা, তাই দুই জায়গায় **the**; বাংলার "টা" ইংরেজিতে the। যেমন: The key is in the bag. (চাবিটা ব্যাগে।)'),
        q('translate', 3, 'article.the_specific', { prompt: { bn: 'আমি একটা কুকুর দেখলাম। কুকুরটা কালো ছিল।' }, accept: ['I saw a dog. The dog was black.', 'I saw a dog. It was black.'] }, 'প্রথমবার কুকুরটা অচেনা, তাই **a dog**; তারপর সেটাই আবার, তাই **the dog**। যেমন: I met a man. The man was tall. (লোকটা লম্বা ছিল।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'No article', bn: 'যেখানে article বসে না' },
      minutes: 12,
      concepts: ['article.zero_basic'],
      learn: 'অনেক জায়গায় কোনো article বসে না — মানুষের নাম, শহর আর দেশের নাম, ভাষা, খাবারের বেলা (breakfast, lunch), খেলা, আর সাধারণ অর্থে বহুবচন বা uncountable বিশেষ্য। এই পাঠে এই "শূন্য article"-এর জায়গাগুলো চিনব।',
      why: 'the শেখার পর অনেকে সব জায়গায় the বসিয়ে ফেলে: **the Kolkata, the English, the breakfast, the cricket** — এগুলো সব ভুল। পরীক্ষায় "No improvement" বা "remove the article" ধরনের প্রশ্ন এখান থেকেই আসে।',
      concept: `বাংলায় "রাহুল কলকাতায় থাকে", "আমি বাংলা বলি" — এখানে "-টা" বা "একটা" কিছুই নেই।

ইংরেজিতেও এই জায়গাগুলোতে article বসে না: **Rahul lives in Kolkata. I speak Bengali.**

ভাবো এভাবে: নাম নিজেই নির্দিষ্ট — তাকে আর the দিয়ে নির্দিষ্ট করতে হয় না।`,
      explain: `**article বসে না:**

| কোথায় | উদাহরণ |
|---|---|
| মানুষের নাম | **Rahul** is my friend. (✗ the Rahul) |
| শহর, রাজ্য, দেশ | **Kolkata**, **West Bengal**, **India** |
| ভাষা | I speak **Bengali** and **English**. |
| খাবারের বেলা | I have **breakfast** at eight. **Lunch** is ready. |
| খেলা | We play **cricket** / **football**. |
| বার, মাস | on **Monday**, in **June** |
| সাধারণ অর্থে বহুবচন | **Dogs** are faithful. (সব কুকুর) |
| সাধারণ অর্থে uncountable | **Milk** is good for health. **Honesty** is important. |

**go to school / go to bed / go to church / go to hospital:** যখন **আসল উদ্দেশ্যে** যাও (পড়তে, ঘুমোতে, চিকিৎসায়), তখন article নেই:
- He goes to **school**. (পড়তে যায়)
- I go to **bed** at ten. (ঘুমোতে)

কিন্তু অন্য কাজে গেলে the: Father went to **the school** to meet the teacher.

**সাবধান — ব্যতিক্রম:** কয়েকটা দেশের নামে the বসে: **the USA, the UK** (কারণ এগুলো "States", "Kingdom")। আর ভাষার পরে "language" শব্দ বসলে the: **the Bengali language**।

**বিচারের প্রশ্ন:** বিশেষ্যটা কি কোনো নাম, নাকি সাধারণ অর্থে পুরো জাতিটার কথা বলছে? তাহলে article লাগবে না। নির্দিষ্ট কোনো একটার কথা হলে তবেই the। সন্দেহ হলে নিজেকে জিজ্ঞেস করো — শব্দটা কি কোনো নাম, ভাষা, খেলা বা খাবারের বেলা? হলে article বসবে না।`,
      rules: [
        { formula: 'No article: names · cities · countries · languages · meals · games', note: 'Rahul, Kolkata, Bengali, breakfast, cricket — আগে কোনো article নেই।' },
        { formula: 'general plural / uncountable → no article', note: 'Dogs are faithful. Milk is good. — সাধারণ অর্থে article নেই।' },
        { formula: 'go to school / bed / hospital (for its purpose)', note: 'আসল উদ্দেশ্যে গেলে article নেই; অন্য কাজে গেলে the।' },
      ],
      examples: [
        ex('রাহুল কলকাতায় থাকে।', 'Rahul lives in Kolkata.', 'নাম আর শহরের আগে article নেই।'),
        ex('আমি বাংলা আর ইংরেজি বলি।', 'I speak Bengali and English.', 'ভাষার আগে article নেই।'),
        ex('আমি আটটায় জলখাবার খাই।', 'I have breakfast at eight.', 'খাবারের বেলার আগে article নেই।'),
        ex('আমরা রবিবার ক্রিকেট খেলি।', 'We play cricket on Sunday.', 'খেলা আর বারের আগে article নেই।'),
        ex('কুকুর বিশ্বস্ত প্রাণী।', 'Dogs are faithful animals.', 'সাধারণ অর্থে বহুবচন — article নেই।'),
        ex('সে রোজ স্কুলে যায়।', 'She goes to school every day.', 'পড়তে যায় — school-এর আগে article নেই।'),
      ],
      translate: [
        { bn: 'আমি বাংলা বলি।', en: 'I speak Bengali.', note: 'ভাষার আগে the নেই।' },
        { bn: 'দুপুরের খাবার তৈরি।', en: 'Lunch is ready.' },
        { bn: 'দুধ স্বাস্থ্যের জন্য ভালো।', en: 'Milk is good for health.', note: 'সাধারণ অর্থে — article নেই।' },
        { bn: 'আমি দশটায় শুতে যাই।', en: 'I go to bed at ten.' },
      ],
      rightWrong: [
        { wrong: 'The Rahul is my friend.', right: 'Rahul is my friend.', why: 'মানুষের নামের আগে the বসে না।' },
        { wrong: 'I speak the English.', right: 'I speak English.', why: 'ভাষার আগে the বসে না।' },
        { wrong: 'We had the lunch at two.', right: 'We had lunch at two.', why: 'খাবারের বেলার (lunch) আগে the বসে না।' },
      ],
      mistakes: [
        { title: 'নাম আর ভাষার আগে the', body: '**the Kolkata, the India, the Bengali** — ভুল। নাম নিজেই নির্দিষ্ট: **Kolkata, India, Bengali**। (ব্যতিক্রম: the USA, the UK)' },
        { title: 'সাধারণ কথায় the বসানো', body: '**The honesty is the best policy**, **The milk is good for health** — ভুল। সাধারণ অর্থে: **Honesty is the best policy. Milk is good for health.**' },
      ],
      realLife: 'নিজের সম্পর্কে বলো: **"I live in Bankura. I speak Bengali and Hindi. I have breakfast at seven and go to work at nine. I play football on Sunday."** — একটাও the নেই, আর সব ঠিক।',
      revision: [
        'নাম, শহর, দেশ, ভাষা, খাবারের বেলা, খেলার আগে article নেই।',
        'সাধারণ অর্থে বহুবচন বা uncountable — article নেই (Dogs are faithful; Milk is good)।',
        'go to school / bed — আসল উদ্দেশ্যে গেলে article নেই।',
        'ব্যতিক্রম: the USA, the UK।',
      ],
      items: [
        q('mcq', 1, 'article.zero_basic', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I live in the Kolkata.', 'I live in Kolkata.', 'I live in a Kolkata.'], answer: 1, whyWrong: ['শহরের নামের আগে the বসে না।', null, 'শহরের নামের আগে a বসে না।'] }, '**Kolkata** একটা শহরের নাম; শহরের নামের আগে সাধারণত a বা the বসে না। যেমন: She works in Delhi. (সে দিল্লিতে কাজ করে।)'),
        q('mcq', 1, 'article.zero_basic', { prompt: { en: 'We play ___ football every evening.', bn: 'ঠিকটা বাছো।' }, options: ['the', 'a', 'কিছুই না'], answer: 2, whyWrong: ['খেলার নামের আগে the বসে না।', 'খেলার নামের আগে a বসে না।', null] }, '**football** এখানে খেলার নাম; খেলার নামের আগে a বা the লাগে না। যেমন: They play cricket. (ওরা ক্রিকেট খেলে।)'),
        q('mcq', 2, 'article.zero_basic', { prompt: { en: 'She speaks ___ English well.', bn: 'ঠিকটা বাছো।' }, options: ['the', 'an', 'কিছুই না'], answer: 2, whyWrong: ['ভাষার আগে the বসে না।', 'ভাষার আগে an বসে না।', null] }, '**English** এখানে একটা ভাষার নাম; ভাষার নাম একা থাকলে আগে কিছু বসে না। যেমন: He knows Hindi. (সে হিন্দি জানে।)'),
        q('mcq', 2, 'article.zero_basic', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The honesty is the best policy.', 'Honesty is the best policy.', 'Honesty is best policy.'], answer: 1, whyWrong: ['সাধারণ অর্থে honesty-র আগে the নয়।', null, 'superlative best-এর আগে the লাগবে।'] }, 'Honesty (সাধারণ) — article নেই; the best — superlative।'),
        q('mcq', 3, 'article.zero_basic', { prompt: { bn: 'কোন বাক্যে article ঠিক?' }, options: ['He went to the bed at ten.', 'He went to bed at ten.', 'He went to a bed at ten.'], answer: 1, whyWrong: ['ঘুমোতে গেলে the বসে না।', null, 'ঘুমোতে গেলে a বসে না।'] }, 'ঘুমোতে যাওয়া বোঝালে **go to bed** বলা হয়, bed-এর আগে the বা a বসে না। যেমন: I go to bed early. (আমি তাড়াতাড়ি ঘুমোতে যাই।)'),
        q('mcq', 3, 'article.zero_basic', { prompt: { bn: 'কোনটিতে the বসা ঠিক?' }, options: ['the India', 'the USA', 'the Bengali'], answer: 1, whyWrong: ['India-র আগে the বসে না।', null, 'ভাষার আগে the বসে না।'] }, 'দেশের নামের আগে সাধারণত the বসে না, কিন্তু **the USA** নামে States (রাজ্যগুলো) থাকায় বসে; Kingdom থাকা নামেও তাই। যেমন: He lives in the UK. (সে যুক্তরাজ্যে থাকে।)'),
        q('fill', 1, 'article.zero_basic', { prompt: { en: 'I have ___ at eight.', bn: '"আমি আটটায় জলখাবার খাই।" (breakfast, article ছাড়া)' }, accept: ['breakfast'], options: ['breakfast', 'the breakfast', 'a breakfast'] }, 'সকাল, দুপুর বা রাতের খাবারের নামের আগে সাধারণত a বা the বসে না: **breakfast**। যেমন: We have lunch at one. (আমরা একটায় দুপুরের খাবার খাই।)'),
        q('fill', 2, 'article.zero_basic', { prompt: { en: '___ is good for health.', bn: '"দুধ স্বাস্থ্যের জন্য ভালো।"' }, accept: ['Milk'], options: ['Milk', 'The milk', 'A milk'] }, 'এখানে সব দুধের কথা সাধারণভাবে বলা হচ্ছে, কোনো বিশেষ দুধ নয়, তাই **Milk**-এর আগে কিছু নেই। যেমন: Water is life. (জলই জীবন।)'),
        q('error', 1, 'article.zero_basic', { prompt: TAP, segments: ['The Rahul', 'is', 'my cousin.'], wrong: 0, fix: 'Rahul' }, '**Rahul** একজন মানুষের নাম, নামের আগে the বসে না; বাংলার "রাহুলটা" ভেবো না। যেমন: Mita is my friend. (মিতা আমার বন্ধু।)'),
        q('error', 2, 'article.zero_basic', { prompt: TAP, segments: ['We had', 'the dinner', 'at nine.'], wrong: 1, fix: 'dinner' }, '**dinner** মানে রাতের খাবার; সাধারণভাবে খাওয়ার কথা বললে আগে the বসে না। যেমন: I had breakfast late. (আমি দেরিতে জলখাবার খেয়েছি।)'),
        q('error', 3, 'article.zero_basic', { prompt: TAP, segments: ['The dogs', 'are', 'faithful animals.'], wrong: 0, fix: 'Dogs' }, 'এখানে সব কুকুরের কথা বলা হচ্ছে, বিশেষ কয়েকটার নয়, তাই শুধু **Dogs**। যেমন: Cows give milk. (গরু দুধ দেয়।)'),
        q('correct', 2, 'article.zero_basic', { prompt: { en: 'I speak the Bengali at home.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I speak Bengali at home.', 'At home I speak Bengali.'] }, '**Bengali** এখানে ভাষার নাম, তাই আগে the বসবে না। যেমন: We learn English at school. (আমরা স্কুলে ইংরেজি শিখি।)'),
        q('translate', 2, 'article.zero_basic', { prompt: { bn: 'সে রোজ স্কুলে যায়।' }, accept: ['He goes to school every day.', 'She goes to school every day.', 'He goes to school daily.', 'Every day he goes to school.'] }, 'পড়তে যাওয়া বোঝালে **go to school**, the ছাড়া; সে একজন আর রোজের কাজ, তাই goes। যেমন: She goes to college. (সে কলেজে যায়।)'),
      ],
    }),
  ],
};
