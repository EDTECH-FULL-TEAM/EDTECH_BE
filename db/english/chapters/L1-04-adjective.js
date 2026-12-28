'use strict';

/**
 * L1-04 Adjective. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: position (before a noun / after be) and kinds, order of several adjectives, some / any and each / every,
 * -ed vs -ing adjectives, adjective vs adverb (incl. "a ten-year-old boy" no s). much / many / few / little → L1-01
 * p4; degrees of comparison → L4-04.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-04-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-04',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বিশেষণ বাক্যে কোথায় বসে আর তার প্রকারভেদ, একাধিক বিশেষণের ক্রম, some / any আর each / every, bored আর boring-এর তফাত, বিশেষণ না ক্রিয়া-বিশেষণ, কীভাবে বাছবে; আর determiner: বিশেষ্যের আগের ছোট শব্দ।',
    en: 'Position and kinds of adjectives, order of adjectives, some/any and each/every, -ed vs -ing, adjective or adverb, determiners.',
  },
  prerequisites: ['L1-03'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Where adjectives go and their kinds', bn: 'বিশেষণের অবস্থান ও প্রকার' },
      minutes: 12,
      concepts: ['adj.position_kinds'],
      learn: 'বিশেষণ (adjective) বিশেষ্যের বর্ণনা দেয় — কেমন, কত, কোনটা। ইংরেজিতে বিশেষণ বসে দুই জায়গায়: **বিশেষ্যের আগে** (a **red** car) আর **be / look / seem-এর পরে** (The car is **red**)। এই পাঠে অবস্থানের নিয়ম আর বিশেষণের প্রধান প্রকারগুলো।',
      why: 'বাংলায় "গাড়িটা লাল" আর "লাল গাড়ি" — দুটোই স্বাভাবিক। ইংরেজিতেও তাই, কিন্তু **"a car red"** বা **"reds cars"** — ভুল। ইংরেজি বিশেষণের বহুবচন হয় না, আর বিশেষ্যের পরে সাধারণত বসে না। পরীক্ষায় "Identify the adjective" আর "kind of adjective" প্রশ্নও আসে।',
      concept: `বাংলা: "**লাল** গাড়ি", "**পাঁচটা** আম", "**এই** বই" — বিশেষণ বিশেষ্যের আগে।
ইংরেজি: "a **red** car", "**five** mangoes", "**this** book" — ঠিক একই জায়গায়।

বাংলায় বিশেষণ বহুবচনে বদলায় না ("লাল গাড়িগুলো"), ইংরেজিতেও না: **red cars** — "reds cars" নয়।`,
      explain: `**দুই অবস্থান:**

| অবস্থান | উদাহরণ |
|---|---|
| বিশেষ্যের **আগে** | a **tall** boy, **fresh** fish, **old** buildings |
| be / become / look / seem-এর **পরে** | The boy is **tall**. The fish looks **fresh**. |

**বিশেষণ কখনো বহুবচন হয় না:** two **big** houses (✗ bigs houses)।

**প্রধান প্রকার:**

| প্রকার | প্রশ্ন | উদাহরণ |
|---|---|---|
| গুণবাচক (quality) | কেমন? | good, honest, red, big, beautiful |
| সংখ্যাবাচক (number) | কয়টা? | one, five, first, second, many, few |
| পরিমাণবাচক (quantity) | কতটা? | much, little, some, enough, whole |
| নির্দেশক (demonstrative) | কোনটা? | this, that, these, those |
| প্রশ্নবাচক (interrogative) | — | which, what, whose (+ বিশেষ্য) |
| সম্বন্ধবাচক (possessive) | কার? | my, your, his, her, our, their |
| নামবাচক (proper) | — | Indian tea, Bengali food, French wine |

**সর্বনাম না বিশেষণ?** একই শব্দ দুই কাজ করতে পারে — পরে বিশেষ্য থাকলে বিশেষণ:
- **This** book is mine. (book আছে — বিশেষণ)
- **This** is mine. (একা — সর্বনাম)

**নামবাচক বিশেষণ বড় হাতে:** an **Indian** player, **Bengali** sweets।

**কৌশল:** বিশেষণ খুঁজতে প্রতিটা বিশেষ্যের দিকে তাকাও আর প্রশ্ন করো — "কেমন / কয়টা / কোনটা?" যে শব্দ উত্তর দেয়, সেটাই বিশেষণ।

**অনুবাদের সময়:** বাংলা বাক্যে বিশেষণ আগে খুঁজে নাও, তারপর ইংরেজিতে সেটা বিশেষ্যের ঠিক আগে বসাও। বহুবচনে শুধু বিশেষ্যে s যোগ হবে, বিশেষণে কখনো নয়।`,
      rules: [
        { formula: 'adjective + noun · be / look / seem + adjective', note: 'বিশেষণ বসে বিশেষ্যের আগে বা be / look-এর পরে।' },
        { formula: 'adjectives never take -s (two big houses)', note: 'ইংরেজি বিশেষণের বহুবচন হয় না।' },
      ],
      examples: [
        ex('এটা একটা লাল গাড়ি।', 'This is a red car.', 'বিশেষ্যের আগে — red।'),
        ex('গাড়িটা লাল।', 'The car is red.', 'is-এর পরে — red।'),
        ex('আমাদের দুটো বড় ঘর আছে।', 'We have two big rooms.', 'big — বহুবচনেও বদলায় না।'),
        ex('সে একজন সৎ মানুষ।', 'He is an honest man.', 'গুণবাচক — honest।'),
        ex('আমি বাঙালি খাবার ভালোবাসি।', 'I love Bengali food.', 'নামবাচক বিশেষণ — বড় হাতে।'),
        ex('এই বইটা আমার।', 'This book is mine.', 'this + বিশেষ্য — নির্দেশক বিশেষণ।'),
      ],
      translate: [
        { bn: 'মাছটা টাটকা দেখাচ্ছে।', en: 'The fish looks fresh.', note: 'looks-এর পরে বিশেষণ।' },
        { bn: 'আমার তিনটে নতুন জামা আছে।', en: 'I have three new shirts.', note: 'new — বহুবচনে বদলায় না।' },
        { bn: 'সে একজন ভারতীয় খেলোয়াড়।', en: 'He is an Indian player.' },
        { bn: 'আকাশটা আজ পরিষ্কার।', en: 'The sky is clear today.' },
      ],
      rightWrong: [
        { wrong: 'We have two bigs rooms.', right: 'We have two big rooms.', why: 'বিশেষণের বহুবচন হয় না।' },
        { wrong: 'I bought a shirt blue.', right: 'I bought a blue shirt.', why: 'বিশেষণ বিশেষ্যের আগে বসে।' },
        { wrong: 'I love bengali sweets.', right: 'I love Bengali sweets.', why: 'নামবাচক বিশেষণ বড় হাতের অক্ষরে।' },
      ],
      mistakes: [
        { title: 'বিশেষণে s জোড়া', body: '**goods boys, news books, olds houses** — ভুল। বিশেষণ সবসময় একই: **good boys, new books, old houses**।' },
        { title: 'বিশেষণ বিশেষ্যের পরে', body: '**a dress red, the boy tall** — ভুল (be ছাড়া)। বিশেষ্যের আগে: **a red dress, the tall boy**; অথবা be দিয়ে: **The boy is tall.**' },
      ],
      realLife: 'বিজ্ঞাপনে: **"Fresh vegetables at low prices."** নিজের পরিচয়ে: **"I am a hardworking and honest person."** দোকানে: **"I want a blue cotton shirt."**',
      revision: [
        'বিশেষণ বসে বিশেষ্যের আগে (a red car) বা be / look-এর পরে (The car is red)।',
        'বিশেষণের বহুবচন হয় না: two big rooms।',
        'প্রকার: গুণবাচক, সংখ্যাবাচক, পরিমাণবাচক, নির্দেশক, সম্বন্ধবাচক, নামবাচক।',
        'নামবাচক বিশেষণ বড় হাতে: Indian, Bengali।',
      ],
      items: [
        q('mcq', 1, 'adj.position_kinds', { prompt: { en: 'She has a beautiful voice.', bn: 'বিশেষণ কোনটি?' }, options: ['She', 'beautiful', 'voice'], answer: 1, whyWrong: ['She সর্বনাম।', null, 'voice বিশেষ্য।'] }, 'কেমন voice? **beautiful** (সুন্দর)। যে শব্দ নামের গুণ বা অবস্থা জানায়, সেটা বিশেষণ। যেমন: He is a kind man.'),
        q('mcq', 1, 'adj.position_kinds', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['two bigs houses', 'two big houses', 'two houses bigs'], answer: 1, whyWrong: ['বিশেষণে s নেই।', null, 'বিশেষণ বিশেষ্যের আগে, আর s নেই।'] }, 'ইংরেজিতে বিশেষণ **big**-এ s জোড়ে না, আর সাধারণত নামের আগে বসে; বহুবচন হয় শুধু houses। যেমন: three small boxes'),
        q('mcq', 2, 'adj.position_kinds', { prompt: { en: 'I have five mangoes.', bn: '"five" কোন ধরনের বিশেষণ?' }, options: ['গুণবাচক', 'সংখ্যাবাচক', 'নির্দেশক'], answer: 1, whyWrong: ['five কেমন বোঝায় না — কয়টা বোঝায়।', null, 'নির্দেশক — this, that।'] }, '**five** জানাচ্ছে কয়টা আম, মানে সংখ্যা, তাই এটা সংখ্যাবাচক বিশেষণ। যেমন: She has two cats.'),
        q('mcq', 2, 'adj.position_kinds', { prompt: { bn: 'কোন বাক্যে "this" বিশেষণ?' }, options: ['This is my pen.', 'This pen is mine.', 'I like this.'], answer: 1, whyWrong: ['this একা — সর্বনাম।', null, 'this একা — সর্বনাম।'] }, '**This**-এর ঠিক পরে pen থাকায় শব্দটা কোন pen তা দেখাচ্ছে, তাই বিশেষণ; একা বসলে সর্বনাম। যেমন: That house is old.'),
        q('mcq', 3, 'adj.position_kinds', { prompt: { bn: 'কোন বাক্যটি পুরোপুরি ঠিক?' }, options: ['She wore a saree red.', 'She wore a red saree.', 'She wore a reds saree.'], answer: 1, whyWrong: ['বিশেষণ বিশেষ্যের আগে।', null, 'বিশেষণে s নেই।'] }, 'রং বোঝানো **red** নামের আগে বসে, আর বিশেষণে s লাগে না। যেমন: He bought a blue bag.'),
        q('fill', 1, 'adj.position_kinds', { prompt: { en: 'The weather is ___ today.', bn: '"আজ আবহাওয়া ভালো।"' }, accept: ['good', 'nice', 'fine'], options: ['good', 'well', 'goodly'] }, '**The weather is**-এর পরে আবহাওয়া কেমন তা বলতে হবে, তাই বিশেষণ good বা nice। যেমন: The room is clean.'),
        q('fill', 2, 'adj.position_kinds', { prompt: { en: 'I love ___ sweets.', bn: '"আমি বাঙালি মিষ্টি ভালোবাসি।"' }, accept: ['Bengali'] }, '"বাঙালি" হলো **Bengali**; জাতি বা দেশের নাম থেকে হওয়া বিশেষণ বড় হাতে শুরু হয়। যেমন: I like Indian food.'),
        q('error', 2, 'adj.position_kinds', { prompt: TAP, segments: ['My uncle owns', 'three olds', 'buses.'], wrong: 1, fix: 'three old' }, 'buses অনেক হলেও বিশেষণ **old**-এ s বসে না। যেমন: four new chairs'),
        q('error', 3, 'adj.position_kinds', { prompt: TAP, segments: ['I want', 'a shirt cotton', 'for summer.'], wrong: 1, fix: 'a cotton shirt' }, 'cotton জানাচ্ছে কেমন shirt, তাই shirt-এর আগে বসবে: **a cotton shirt**। যেমন: a silk saree'),
        q('order', 1, 'adj.position_kinds', { prompt: { bn: 'বাক্য সাজাও: "এটা একটা লাল গাড়ি।"' }, answer: ['This', 'is', 'a', 'red', 'car.'] }, '"লাল" গাড়ির বর্ণনা, তাই **red** বসে car-এর ঠিক আগে, আর a তারও আগে। যেমন: That is a green bus.'),
        q('correct', 2, 'adj.position_kinds', { prompt: { en: 'We have two bigs rooms.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['We have two big rooms.'] }, 'rooms বহুবচন হলেও বিশেষণ **big** বদলায় না, s শুধু নামে বসে। যেমন: two long roads'),
        q('translate', 2, 'adj.position_kinds', { prompt: { bn: 'মাছটা টাটকা দেখাচ্ছে।' }, accept: ['The fish looks fresh.'] }, '"টাটকা দেখাচ্ছে" বলতে **looks**-এর পরে বিশেষণ fresh বসে। যেমন: The vegetables look good.'),
        q('translate', 3, 'adj.position_kinds', { prompt: { bn: 'আমার তিনটে নতুন জামা আছে।' }, accept: ['I have three new shirts.', 'I have three new dresses.', 'I\'ve got three new shirts.'] }, 'new নামের আগে বসে, বহুবচনেও বদলায় না; s বসে শুধু নামে: **three new shirts**। যেমন: five old books'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Order of adjectives', bn: 'একাধিক বিশেষণের ক্রম' },
      minutes: 12,
      concepts: ['adj.order'],
      learn: 'একটা বিশেষ্যের আগে দুই-তিনটে বিশেষণ বসলে ইংরেজিতে একটা নির্দিষ্ট ক্রম মানতে হয়: **a beautiful small old red Indian wooden** box। এই পাঠে সেই ক্রম আর মনে রাখার সহজ কৌশল।',
      why: 'বাংলায় "একটা লাল ছোট বাক্স" বা "একটা ছোট লাল বাক্স" — দুটোই চলে। ইংরেজিতে **a small red box** ঠিক, **a red small box** অস্বাভাবিক। শব্দক্রমের প্রশ্নে (sentence arrangement) আর বর্ণনামূলক লেখায় এটা কাজে লাগে।',
      concept: `ইংরেজিভাষীরা নিয়ম না ভেবেই একটা ক্রম মেনে চলে — সাধারণ থেকে নির্দিষ্ট: আগে **মতামত** (কেমন লাগে), শেষে **কী দিয়ে তৈরি / কী কাজে**।

a **nice** (মত) **big** (আকার) **old** (বয়স) **brown** (রং) **wooden** (উপাদান) table

বাংলায় যেমন "সুন্দর বড় পুরোনো বাড়ি" স্বাভাবিক শোনায়, ইংরেজিতেও প্রায় একই ভাব।`,
      explain: `**ক্রম (OSASCOMP):**

| ক্রম | ধরন | উদাহরণ |
|---|---|---|
| ১ | **O**pinion — মতামত | beautiful, nice, good, ugly |
| ২ | **S**ize — আকার | big, small, tall, long |
| ৩ | **A**ge — বয়স | old, new, young |
| ৪ | **S**hape — আকৃতি | round, square, flat |
| ৫ | **C**olour — রং | red, white, blue |
| ৬ | **O**rigin — কোথাকার | Indian, Bengali, Chinese |
| ৭ | **M**aterial — উপাদান | wooden, cotton, gold, plastic |
| ৮ | **P**urpose — কী কাজে | sleeping (bag), cricket (bat), dining (table) |

**উদাহরণ:**
- a **lovely little** cottage (মত + আকার)
- a **big old** house (আকার + বয়স)
- a **new white cotton** shirt (বয়স + রং + উপাদান)
- an **old Bengali** song (বয়স + উৎস)

**সংখ্যা আর নির্দেশক সবার আগে:** **those two** big boxes, **my first** English book।

**বাস্তবে:** দুটো বা বড়জোর তিনটে বিশেষণ একসঙ্গে বসে। বেশি হলে বাক্য ভারী লাগে।

**কমা:** একই ধরনের দুটো মতামতের মাঝে কমা বা and: a **kind, honest** man।

**কৌশল:** "OSASCOMP" শব্দটা মনে রাখো, অথবা ছোট করে — **মত → আকার → বয়স → রং → কোথাকার → কী দিয়ে**। পরীক্ষায় সাধারণত এই ক্রমের দুটো-তিনটে ধাপই আসে।`,
      rules: [
        { formula: 'Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose + noun', note: 'মত, আকার, বয়স, আকৃতি, রং, উৎস, উপাদান, কাজ — এই ক্রমে।' },
        { formula: 'number / this / my come first', note: 'সংখ্যা, নির্দেশক আর সম্বন্ধবাচক সবার আগে: those two big boxes।' },
      ],
      examples: [
        ex('একটা সুন্দর ছোট বাড়ি', 'a beautiful small house', 'মত, তারপর আকার।'),
        ex('একটা বড় পুরোনো গাছ', 'a big old tree', 'আকার, তারপর বয়স।'),
        ex('একটা নতুন সাদা সুতির জামা', 'a new white cotton shirt', 'বয়স, রং, উপাদান।'),
        ex('একটা পুরোনো বাংলা গান', 'an old Bengali song', 'বয়স, তারপর উৎস।'),
        ex('একটা গোল কাঠের টেবিল', 'a round wooden table', 'আকৃতি, তারপর উপাদান।'),
        ex('ওই দুটো বড় বাক্স', 'those two big boxes', 'নির্দেশক আর সংখ্যা সবার আগে।'),
      ],
      translate: [
        { bn: 'আমার একটা ছোট লাল ব্যাগ আছে।', en: 'I have a small red bag.', note: 'আকার আগে, রং পরে।' },
        { bn: 'সে একটা সুন্দর নীল শাড়ি পরেছে।', en: 'She is wearing a beautiful blue saree.' },
        { bn: 'আমরা একটা বড় পুরোনো বাড়িতে থাকি।', en: 'We live in a big old house.' },
        { bn: 'এটা একটা দামি সোনার আংটি।', en: 'This is an expensive gold ring.' },
      ],
      rightWrong: [
        { wrong: 'She bought a red small bag.', right: 'She bought a small red bag.', why: 'আকার (small) রং (red)-এর আগে।' },
        { wrong: 'He lives in an old big house.', right: 'He lives in a big old house.', why: 'আকার (big) বয়স (old)-এর আগে।' },
        { wrong: 'I want a cotton white shirt.', right: 'I want a white cotton shirt.', why: 'রং (white) উপাদান (cotton)-এর আগে।' },
      ],
      mistakes: [
        { title: 'রং আগে বসানো', body: 'বাংলার মতো "লাল ছোট" থেকে **a red small car** — অস্বাভাবিক। রং আসে আকার আর বয়সের পরে: **a small red car**।' },
        { title: 'উপাদান মাঝখানে', body: '**a wooden big table** — ভুল ক্রম। উপাদান প্রায় শেষে, বিশেষ্যের ঠিক আগে: **a big wooden table**।' },
      ],
      realLife: 'হারানো জিনিসের বিজ্ঞাপনে: **"Lost: a small black leather wallet."** দোকানে: **"Show me a cheap white cotton kurta."** — ঠিক ক্রমে বললে শ্রোতা দ্রুত বোঝে।',
      revision: [
        'ক্রম: মত → আকার → বয়স → আকৃতি → রং → উৎস → উপাদান → কাজ।',
        'উদাহরণ মনে রাখো: a small red bag, a big old house, a white cotton shirt।',
        'সংখ্যা ও নির্দেশক সবার আগে: those two big boxes।',
      ],
      items: [
        q('mcq', 1, 'adj.order', { prompt: { bn: 'কোনটি স্বাভাবিক ক্রম?' }, options: ['a red small car', 'a small red car', 'a car small red'], answer: 1, whyWrong: ['রং আকারের পরে।', null, 'বিশেষণ বিশেষ্যের আগে।'] }, 'দুটো বিশেষণ থাকলে সাধারণত আগে আকার (**small**), তারপর রং (red)। যেমন: a big black dog'),
        q('mcq', 1, 'adj.order', { prompt: { bn: 'কোনটি স্বাভাবিক ক্রম?' }, options: ['an old big tree', 'a big old tree', 'a tree big old'], answer: 1, whyWrong: ['আকার বয়সের আগে।', null, 'বিশেষণ বিশেষ্যের আগে।'] }, 'সাধারণত আকার বোঝানো **big** আগে, বয়স বোঝানো old পরে, তারপর নাম। যেমন: a small new phone'),
        q('mcq', 2, 'adj.order', { prompt: { bn: 'কোনটি স্বাভাবিক ক্রম?' }, options: ['a cotton white shirt', 'a white cotton shirt', 'a shirt white cotton'], answer: 1, whyWrong: ['রং উপাদানের আগে।', null, 'বিশেষণ বিশেষ্যের আগে।'] }, 'সাধারণত আগে রং **white**, তারপর কী দিয়ে তৈরি সেই cotton, নামের ঠিক আগে। যেমন: a brown leather bag'),
        q('mcq', 2, 'adj.order', { prompt: { bn: 'কোনটি স্বাভাবিক ক্রম?' }, options: ['a beautiful old Bengali song', 'an old beautiful Bengali song', 'a Bengali beautiful old song'], answer: 0, whyWrong: [null, 'মত আগে, বয়স পরে।', 'উৎস শেষের দিকে।'] }, 'সাধারণত আগে নিজের মত (**beautiful**), তারপর বয়স (old), তারপর কোথাকার (Bengali)। যেমন: a nice new Japanese car'),
        q('mcq', 3, 'adj.order', { prompt: { bn: 'কোনটি স্বাভাবিক ক্রম?' }, options: ['two those big boxes', 'those two big boxes', 'big those two boxes'], answer: 1, whyWrong: ['নির্দেশক সংখ্যার আগে।', null, 'নির্দেশক আর সংখ্যা সবার আগে।'] }, 'কোনগুলো দেখানো **those** সবার আগে, তারপর সংখ্যা two, তারপর আকার big। যেমন: these three small cups'),
        q('order', 1, 'adj.order', { prompt: { bn: 'সাজাও: "একটা ছোট নীল ব্যাগ"' }, answer: ['a', 'small', 'blue', 'bag'] }, 'a-র পরে আগে আকার **small**, তারপর রং blue, শেষে নাম bag। যেমন: a big red ball'),
        q('order', 2, 'adj.order', { prompt: { bn: 'সাজাও: "একটা বড় গোল টেবিল"' }, answer: ['a', 'big', 'round', 'table'] }, 'সাধারণত আকার (**big**) আগে, তারপর গড়ন বা আকৃতি (round), শেষে table। যেমন: a small square box'),
        q('order', 3, 'adj.order', { prompt: { bn: 'সাজাও: "একটা সুন্দর নতুন সুতির শাড়ি"' }, answer: ['a', 'beautiful', 'new', 'cotton', 'saree'] }, 'ক্রমটা সাধারণত মত **beautiful**, তারপর বয়স new, তারপর উপাদান cotton, শেষে saree। যেমন: a nice old wooden chair'),
        q('error', 2, 'adj.order', { prompt: TAP, segments: ['She lives in', 'an old big', 'house.'], wrong: 1, fix: 'a big old' }, 'আকার বোঝানো **big** সাধারণত বয়স বোঝানো old-এর আগে বসে। যেমন: a long old bridge'),
        q('error', 3, 'adj.order', { prompt: TAP, segments: ['He gave me', 'a wooden small', 'box.'], wrong: 1, fix: 'a small wooden' }, 'আকার **small** আগে, আর কী দিয়ে তৈরি সেই wooden নামের ঠিক আগে। যেমন: a large glass bowl'),
        q('correct', 2, 'adj.order', { prompt: { en: 'She bought a red small bag.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She bought a small red bag.'] }, 'সাধারণত রং বলার আগে আকার বলা হয়, তাই **small red** bag। যেমন: a big green tree'),
        q('translate', 2, 'adj.order', { prompt: { bn: 'আমার একটা ছোট লাল ব্যাগ আছে।' }, accept: ['I have a small red bag.', 'I\'ve got a small red bag.'] }, '"ছোট" আকার আর "লাল" রং, তাই ক্রম **small red**, আর সামনে a। যেমন: He has a big black umbrella.'),
        q('translate', 3, 'adj.order', { prompt: { bn: 'আমরা একটা বড় পুরোনো বাড়িতে থাকি।' }, accept: ['We live in a big old house.', 'We live in a large old house.'] }, 'আকার **big** আগে, বয়স old পরে; আর একটা বাড়ি বলে সামনে a। যেমন: They bought a small new flat.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Some / any, each / every', bn: 'Some / any, each / every-এর ব্যবহার' },
      minutes: 12,
      concepts: ['adj.some_any_each_every'],
      learn: '**some** আর **any** — দুটোরই মানে "কিছু", কিন্তু ব্যবহার আলাদা: হ্যাঁ-বাচকে **some**, না-বাচক আর প্রশ্নে **any**। **each** আর **every** — দুটোরই মানে "প্রত্যেক", আর দুটোর পরেই **একবচন বিশেষ্য ও একবচন ক্রিয়া**। এই পাঠে চারটে শব্দ বিশেষণ হিসেবে।',
      why: '**"I don\'t have some money", "Every students are present", "Each boys has"** — এগুলো পরীক্ষার error spotting-এর পরিচিত ভুল। অনুরোধ আর প্রস্তাবে some কেন (Would you like some tea?) — সেটা জানলে কথাও স্বাভাবিক শোনায়।',
      concept: `বাংলায় "কিছু চা আছে", "কোনো চা নেই", "কিছু চা আছে কি?" — "কিছু / কোনো" দিয়ে কাজ চলে।

ইংরেজিতে:
- There is **some** tea. (হ্যাঁ-বাচক)
- There isn't **any** tea. (না-বাচক)
- Is there **any** tea? (প্রশ্ন)

আর "প্রত্যেক ছাত্র" — **every student** / **each student** — একবচন, যদিও বাংলায় মনে হয় সবাই।`,
      explain: `**some বনাম any:**

| বাক্য | শব্দ | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | **some** | I have **some** friends here. |
| না-বাচক | **any** | I don't have **any** money. |
| প্রশ্ন | **any** | Do you have **any** questions? |
| অনুরোধ / প্রস্তাব (উত্তর "হ্যাঁ" আশা করি) | **some** | Would you like **some** tea? Can I have **some** water? |
| "যেকোনো" অর্থে হ্যাঁ-বাচকে | **any** | You can take **any** book. |

some / any দুটোই গোনা যায় (বহুবচন) আর গোনা যায় না — দুই ধরনের বিশেষ্যের সঙ্গে চলে।

**each বনাম every:**

| | each | every |
|---|---|---|
| মানে | প্রত্যেকে আলাদা আলাদা করে | সবাই মিলে, ব্যতিক্রম ছাড়া |
| কতজনে | দুই বা তার বেশি | তিন বা তার বেশি |
| উদাহরণ | **Each** hand has five fingers. | **Every** student must come. |
| of-এর সঙ্গে | **each of** the boys ✓ | every of ✗ → **every one of** |

**দুটোর পরেই একবচন বিশেষ্য + একবচন ক্রিয়া:**
- **Every student has** a book. (✗ every students have)
- **Each boy was** given a prize.

**সময়ে every:** every day, every week, every morning — "প্রতিদিন"।

**কৌশল:** বাক্যে not বা প্রশ্নচিহ্ন দেখলে any; অনুরোধে some। আর each / every দেখলেই পরের বিশেষ্য আর ক্রিয়া একবচনে করো।

**অনুবাদের সময়:** "কোনো" শব্দটা না-বাচক বা প্রশ্নে থাকলে any লেখো, আর "প্রত্যেক" দেখলে every বা each দিয়ে একবচন রাখো।`,
      rules: [
        { formula: 'some: positive & offers · any: negative & questions', note: 'হ্যাঁ-বাচক ও প্রস্তাবে some; না-বাচক ও প্রশ্নে any।' },
        { formula: 'each / every + singular noun + singular verb', note: 'each, every-র পরে একবচন বিশেষ্য আর একবচন ক্রিয়া।' },
      ],
      examples: [
        ex('আমার এখানে কিছু বন্ধু আছে।', 'I have some friends here.', 'হ্যাঁ-বাচক — some।'),
        ex('আমার কাছে কোনো টাকা নেই।', 'I don\'t have any money.', 'না-বাচক — any।'),
        ex('তোমার কি কোনো প্রশ্ন আছে?', 'Do you have any questions?', 'প্রশ্ন — any।'),
        ex('একটু চা খাবে?', 'Would you like some tea?', 'প্রস্তাব — some।'),
        ex('প্রত্যেক ছাত্রের একটা বই আছে।', 'Every student has a book.', 'every + একবচন।'),
        ex('প্রত্যেক হাতে পাঁচটা আঙুল।', 'Each hand has five fingers.', 'each — আলাদা আলাদা করে।'),
      ],
      translate: [
        { bn: 'আমাকে কিছু জল দাও।', en: 'Give me some water.', note: 'অনুরোধ — some।' },
        { bn: 'ঘরে কোনো চেয়ার নেই।', en: 'There are not any chairs in the room.', note: 'না-বাচক — any।' },
        { bn: 'প্রত্যেক খেলোয়াড় ক্লান্ত।', en: 'Every player is tired.' },
        { bn: 'আমি প্রতিদিন হাঁটি।', en: 'I walk every day.' },
      ],
      rightWrong: [
        { wrong: 'I don\'t have some money.', right: 'I don\'t have any money.', why: 'না-বাচকে any।' },
        { wrong: 'Every students are present.', right: 'Every student is present.', why: 'every + একবচন বিশেষ্য ও ক্রিয়া।' },
        { wrong: 'Each of the boy has a bat.', right: 'Each of the boys has a bat.', why: 'each of-এর পরে বহুবচন বিশেষ্য, কিন্তু ক্রিয়া একবচন।' },
      ],
      mistakes: [
        { title: 'না-বাচকে some', body: '**"I didn\'t buy some fruit"** — ভুল। না-বাচকে **any**: I didn\'t buy any fruit.' },
        { title: 'every-র পরে বহুবচন', body: '"প্রত্যেক ছাত্র" — বাংলায় সবাই, তাই **every students** লেখা হয়। every-র পরে সবসময় একবচন: **every student**।' },
      ],
      realLife: 'অতিথিকে: **"Would you like some sweets?"** দোকানে: **"Do you have any change?"** নোটিসে: **"Every candidate must bring an admit card."**',
      revision: [
        'হ্যাঁ-বাচক আর অনুরোধে some; না-বাচক আর প্রশ্নে any।',
        '"যেকোনো" অর্থে any হ্যাঁ-বাচকেও চলে: take any book।',
        'each / every + একবচন বিশেষ্য + একবচন ক্রিয়া।',
        'each of + বহুবচন বিশেষ্য (ক্রিয়া একবচন); every of নয়।',
      ],
      items: [
        q('mcq', 1, 'adj.some_any_each_every', { prompt: { en: 'I have ___ friends in Siliguri.', bn: 'ঠিকটা বাছো।' }, options: ['some', 'any', 'every'], answer: 0, whyWrong: [null, 'হ্যাঁ-বাচকে any নয় (এই অর্থে)।', 'every-র পরে একবচন।'] }, 'এটা হ্যাঁ-বাচক বাক্য, কয়েকজন বন্ধুর কথা, তাই **some** বসে। যেমন: She has some books.'),
        q('mcq', 1, 'adj.some_any_each_every', { prompt: { en: 'Do you have ___ questions?', bn: 'ঠিকটা বাছো।' }, options: ['some', 'any', 'each'], answer: 1, whyWrong: ['প্রশ্নে সাধারণত any।', null, 'each-এর পরে একবচন।'] }, '**Do you** দিয়ে সাধারণ প্রশ্ন, আছে কি না জানা নেই, তাই সাধারণত any বসে। যেমন: Is there any milk?'),
        q('mcq', 2, 'adj.some_any_each_every', { prompt: { en: 'Would you like ___ tea?', bn: 'অতিথিকে প্রস্তাব — ঠিকটা বাছো।' }, options: ['some', 'any', 'every'], answer: 0, whyWrong: [null, 'প্রস্তাবে some।', 'every এখানে বসে না।'] }, '**Would you like** দিয়ে কিছু দিতে চাওয়া হচ্ছে; প্রস্তাবে প্রশ্ন হলেও সাধারণত some বসে। যেমন: Would you like some water?'),
        q('mcq', 2, 'adj.some_any_each_every', { prompt: { en: 'Every ___ must wear a uniform.', bn: 'ঠিকটা বাছো।' }, options: ['student', 'students', 'student\'s'], answer: 0, whyWrong: [null, 'every-র পরে একবচন।', 'এখানে সম্বন্ধ পদ নয়।'] }, '**Every** মানে প্রত্যেকে একজন করে, তাই পরের নামটা একবচন: student। যেমন: Every child likes games.'),
        q('mcq', 3, 'adj.some_any_each_every', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Every of the boys came.', 'Each of the boys came.', 'Each of the boy came.'], answer: 1, whyWrong: ['every of বসে না।', null, 'each of-এর পরে বহুবচন বিশেষ্য।'] }, '**each of** দিয়ে একটা দলের প্রত্যেককে আলাদা করে ধরা হয়, তাই পরে the boys বহুবচন (অনেক) থাকে; every-র পরে সরাসরি of বসে না। যেমন: Each of the girls sang.'),
        q('mcq', 3, 'adj.some_any_each_every', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Every student have a book.', 'Every student has a book.', 'Every students has a book.'], answer: 1, whyWrong: ['every — একবচন ক্রিয়া has।', null, 'every-র পরে একবচন বিশেষ্য।'] }, '**every** দিয়ে একজন একজন করে ধরা হয়, তাই পরে student একটাই আর ক্রিয়াও **has**। যেমন: Every room has a fan.'),
        q('fill', 1, 'adj.some_any_each_every', { prompt: { en: 'There isn\'t ___ milk in the fridge.', bn: 'some না any?' }, accept: ['any'], options: ['any', 'some'] }, 'There isn\'t-এ \'না\' আছে, আর না-বাচক বাক্যে \'একটুও / কোনো\' বোঝাতে সাধারণত **any** বসে। যেমন: We don\'t have any sugar.'),
        q('fill', 2, 'adj.some_any_each_every', { prompt: { en: 'Can I have ___ water, please?', bn: 'অনুরোধ — some না any?' }, accept: ['some'], options: ['some', 'any'] }, 'Can I have দিয়ে তুমি জল চাইছ; কিছু চাওয়ার সময় প্রশ্ন হলেও সাধারণত **some** বসে। যেমন: Could I have some tea?'),
        q('error', 2, 'adj.some_any_each_every', { prompt: TAP, segments: ['I did not buy', 'some vegetables', 'today.'], wrong: 1, fix: 'any vegetables' }, 'did not থাকায় বাক্যটা না-বাচক, তাই some সাধারণত বদলে **any** হয়: any vegetables। যেমন: She did not eat any rice.'),
        q('error', 3, 'adj.some_any_each_every', { prompt: TAP, segments: ['Every players', 'is', 'tired.'], wrong: 0, fix: 'Every player' }, '**every**-র পরে বিশেষ্য (জিনিস বা লোকের নাম) একজন হিসেবে বসে, তাই Every **player**; পরের is-ও সেটাই দেখাচ্ছে। যেমন: Every child is happy.'),
        q('correct', 2, 'adj.some_any_each_every', { prompt: { en: 'Every students are present.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Every student is present.', 'All students are present.', 'All the students are present.'] }, '**every**-র পরে একবচন লাগে: Every student is present। অনেকজনকে একসঙ্গে বলতে চাইলে **all** + students + are। যেমন: All shops are closed.'),
        q('translate', 2, 'adj.some_any_each_every', { prompt: { bn: 'আমাকে কিছু জল দাও।' }, accept: ['Give me some water.', 'Please give me some water.'] }, '\'কিছু জল\' চাওয়া হচ্ছে, আর কিছু চাওয়া বা অনুরোধে **some** বসে; water গোনা যায় না, তাই waters নয়। যেমন: Give me some rice.'),
        q('translate', 3, 'adj.some_any_each_every', { prompt: { bn: 'প্রত্যেক খেলোয়াড় ক্লান্ত।' }, accept: ['Every player is tired.', 'Each player is tired.'] }, '\'প্রত্যেক\' মানে **every** বা **each**, আর এদের পরে player একবচন ও ক্রিয়া is বসে। যেমন: Each child is busy.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: '-ed and -ing adjectives', bn: '-ed ও -ing বিশেষণ (bored / boring)' },
      minutes: 12,
      concepts: ['adj.ed_ing'],
      learn: 'অনেক বিশেষণ ক্রিয়া থেকে আসে, দুই রূপে: **-ed** — মানুষ **কেমন অনুভব করছে** (I am **bored**); **-ing** — জিনিসটা **কেমন** (The film is **boring**)। এই পাঠে bored / boring, interested / interesting, tired / tiring-এর মতো জোড়া।',
      why: '**"I am boring"** বললে মানে দাঁড়ায় "আমি একঘেয়ে মানুষ" — যা বলতে চাওনি! **"I am interesting in music"** — ভুল। ইন্টারভিউ আর কথোপকথনে এই ভুল খুব কানে লাগে, আর পরীক্ষাতেও আসে।',
      concept: `বাংলায়: "আমি **বিরক্ত**" আর "সিনেমাটা **বিরক্তিকর**" — দুটো আলাদা শব্দ।
ইংরেজিতে: "I am **bored**" আর "The film is **boring**" — একই মূল, শেষটা আলাদা।

সহজ সূত্র: **-ed = ভেতরে অনুভূতি**, **-ing = বাইরে কারণ**।
সিনেমাটা (কারণ) **boring** → তাই আমি (অনুভব করছি) **bored**।`,
      explain: `**জোড়াগুলো:**

| -ed (কেমন লাগছে — মানুষ) | -ing (কেমন — জিনিস / ঘটনা / মানুষের স্বভাব) |
|---|---|
| bored (বিরক্ত) | boring (বিরক্তিকর) |
| interested (আগ্রহী) | interesting (আকর্ষণীয়) |
| tired (ক্লান্ত) | tiring (ক্লান্তিকর) |
| excited (উত্তেজিত) | exciting (উত্তেজনাপূর্ণ) |
| surprised (অবাক) | surprising (অবাক করার মতো) |
| confused (বিভ্রান্ত) | confusing (গোলমেলে) |
| frightened (ভীত) | frightening (ভয়ংকর) |
| satisfied (সন্তুষ্ট) | satisfying (সন্তোষজনক) |

**উদাহরণ:**
- The journey was **tiring**. I was **tired**.
- The match was **exciting**. We were **excited**.
- This book is **interesting**. I am **interested in** history.

**preposition:** interested **in**, bored **with**, tired **of** (বিরক্ত), excited **about**, surprised **at / by**।

**মানুষের সঙ্গে -ing:** মানুষটার স্বভাব বোঝায় — "He is **boring**" = তার সঙ্গে কথা বললে বিরক্ত লাগে। তাই নিজের অনুভূতি বলতে সবসময় **-ed**।

**কৌশল:** নিজেকে জিজ্ঞেস করো — এখানে কি কারও **অনুভূতি** বলছি? তাহলে -ed। নাকি কোনো জিনিস বা ঘটনার **বর্ণনা** দিচ্ছি, যেটা অনুভূতি তৈরি করে? তাহলে -ing।

**অনুবাদের সময়:** বাংলায় "আমি বিরক্ত, ক্লান্ত, অবাক, আগ্রহী" — এগুলো সবসময় -ed দিয়ে হবে। আর "বিরক্তিকর, ক্লান্তিকর, আকর্ষণীয়, গোলমেলে" — যেখানে শব্দের শেষে "-কর" বা "-নীয়" ভাব আছে, সেখানে -ing বসবে। এই ছোট সূত্রটা মনে রাখলে পরীক্ষার প্রায় সব প্রশ্ন সহজে মিলবে।`,
      rules: [
        { formula: '-ed = how someone feels · -ing = what causes the feeling', note: '-ed অনুভূতি (I am bored); -ing কারণ বা বর্ণনা (The film is boring)।' },
        { formula: 'interested in · tired of · excited about · bored with', note: 'এই বিশেষণগুলোর পরে নির্দিষ্ট preposition।' },
      ],
      examples: [
        ex('আমি বিরক্ত।', 'I am bored.', 'অনুভূতি — -ed।'),
        ex('সিনেমাটা বিরক্তিকর।', 'The film is boring.', 'জিনিসের বর্ণনা — -ing।'),
        ex('আমি ইতিহাসে আগ্রহী।', 'I am interested in history.', 'আগ্রহী বোঝাতে — interested in।'),
        ex('বইটা আকর্ষণীয়।', 'The book is interesting.', '-ing — বইয়ের বর্ণনা।'),
        ex('যাত্রাটা ক্লান্তিকর ছিল। আমি ক্লান্ত ছিলাম।', 'The journey was tiring. I was tired.', 'কারণ -ing, অনুভূতি -ed।'),
        ex('খেলাটা খুব উত্তেজনাপূর্ণ ছিল।', 'The match was very exciting.', 'ঘটনার বর্ণনা — -ing।'),
      ],
      translate: [
        { bn: 'আমি খুব ক্লান্ত।', en: 'I am very tired.', note: 'অনুভূতি — tired।' },
        { bn: 'খবরটা অবাক করার মতো।', en: 'The news is surprising.' },
        { bn: 'আমি গানে আগ্রহী।', en: 'I am interested in music.', note: 'আগ্রহী বোঝাতে — interested in।' },
        { bn: 'নিয়মগুলো গোলমেলে।', en: 'The rules are confusing.' },
      ],
      rightWrong: [
        { wrong: 'I am very boring in this class.', right: 'I am very bored in this class.', why: 'নিজের অনুভূতি — bored।' },
        { wrong: 'I am interesting in politics.', right: 'I am interested in politics.', why: 'আগ্রহী — interested in।' },
        { wrong: 'The film was very excited.', right: 'The film was very exciting.', why: 'সিনেমার বর্ণনা — exciting।' },
      ],
      mistakes: [
        { title: 'নিজের অনুভূতিতে -ing', body: '**"I am boring", "I am interesting"** বললে মানে দাঁড়ায় তুমি নিজেই বিরক্তিকর বা আকর্ষণীয় মানুষ। অনুভূতি বলতে: **I am bored. I am interested.**' },
        { title: 'interested-এর পরে ভুল preposition', body: '**interested on, interested about** — ভুল। সবসময় **interested in**: I am interested in cricket.' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"I am interested in this job."** বন্ধুকে: **"The trip was tiring, but very exciting."** অফিসে: **"These instructions are confusing."**',
      revision: [
        '-ed = মানুষের অনুভূতি (bored, tired, interested)।',
        '-ing = জিনিস বা ঘটনার বর্ণনা (boring, tiring, interesting)।',
        'নিজের অনুভূতিতে সবসময় -ed: I am bored।',
        'নির্দিষ্ট preposition বসে: interested in, tired of, excited about।',
      ],
      items: [
        q('mcq', 1, 'adj.ed_ing', { prompt: { en: 'The lecture was very ___.', bn: '"বক্তৃতাটা খুব বিরক্তিকর ছিল।"' }, options: ['bored', 'boring', 'bore'], answer: 1, whyWrong: ['বক্তৃতার বর্ণনা — -ing।', null, 'এখানে বিশেষণ লাগবে।'] }, 'বক্তৃতাটা নিজে বিরক্তি তৈরি করছে, তাই তার বর্ণনায় -ing: **boring**। bored হলো যে বিরক্ত হয় তার অনুভূতি। যেমন: The story was boring.'),
        q('mcq', 1, 'adj.ed_ing', { prompt: { en: 'I am ___ after the long walk.', bn: '"লম্বা হাঁটার পরে আমি ক্লান্ত।"' }, options: ['tired', 'tiring', 'tire'], answer: 0, whyWrong: [null, 'নিজের অনুভূতি — -ed।', 'এখানে বিশেষণ লাগবে।'] }, 'হাঁটার পরে আমার নিজের শরীরে কেমন লাগছে সেটা বলা হচ্ছে, তাই -ed রূপ **tired**। যেমন: She is tired after work.'),
        q('mcq', 2, 'adj.ed_ing', { prompt: { en: 'I am ___ in history.', bn: 'ঠিকটা বাছো।' }, options: ['interesting', 'interested', 'interest'], answer: 1, whyWrong: ['নিজের অনুভূতি — -ed।', null, 'এখানে বিশেষণ লাগবে।'] }, 'ইতিহাস নিয়ে আমার মনের আগ্রহ বোঝাতে -ed: **interested**, আর এর সঙ্গে in বসে। যেমন: He is interested in cricket.'),
        q('mcq', 2, 'adj.ed_ing', { prompt: { en: 'The final match was really ___.', bn: 'ঠিকটা বাছো।' }, options: ['excited', 'exciting', 'excite'], answer: 1, whyWrong: ['ম্যাচের বর্ণনা — -ing।', null, 'এখানে বিশেষণ লাগবে।'] }, 'final match নিজে উত্তেজনা তৈরি করে, তাই ম্যাচের বর্ণনায় -ing: **exciting**। excited হয় দর্শকেরা। যেমন: The news was exciting.'),
        q('mcq', 3, 'adj.ed_ing', { prompt: { bn: '"I am boring." — এর মানে কী দাঁড়ায়?' }, options: ['আমি বিরক্ত', 'আমি একঘেয়ে / বিরক্তিকর মানুষ', 'আমি ক্লান্ত'], answer: 1, whyWrong: ['"আমি বিরক্ত" = I am bored।', null, '"আমি ক্লান্ত" = I am tired।'] }, '-ing শব্দ বলে কেউ অন্যের মনে কী অনুভূতি জাগায়; তাই **I am boring** মানে আমি বিরক্তিকর মানুষ। নিজে বিরক্ত হলে বলো: I am bored.'),
        q('mcq', 3, 'adj.ed_ing', { prompt: { bn: 'কোন জোড়াটি পুরোপুরি ঠিক?' }, options: ['The film was boring, so we were bored.', 'The film was bored, so we were boring.', 'The film was boring, so we were boring.'], answer: 0, whyWrong: [null, 'দুটোই উল্টো।', 'আমাদের অনুভূতি — bored।'] }, 'সিনেমাটা বিরক্তি তৈরি করেছে, তাই **boring**; আমরা সেই অনুভূতি পেয়েছি, তাই **bored**। যেমন: The work was tiring, so I was tired.'),
        q('fill', 1, 'adj.ed_ing', { prompt: { en: 'This book is very ___.', bn: 'interest থেকে ঠিক বিশেষণ: "বইটা খুব আকর্ষণীয়।"' }, accept: ['interesting'], options: ['interesting', 'interested'] }, 'This book-এর গুণ বলা হচ্ছে, বইটা আগ্রহ জাগায়, তাই -ing: **interesting**। যেমন: The game is very interesting.'),
        q('fill', 2, 'adj.ed_ing', { prompt: { en: 'We were ___ to hear the news.', bn: '"খবরটা শুনে আমরা অবাক হলাম।"' }, accept: ['surprised'], options: ['surprised', 'surprising'] }, 'We মানে মানুষ, খবর শুনে তাদের মনে যা হলো তা বলতে -ed: **surprised**। যেমন: I was surprised to see him.'),
        q('error', 2, 'adj.ed_ing', { prompt: TAP, segments: ['I am', 'interesting in', 'this job.'], wrong: 1, fix: 'interested in' }, 'আমার নিজের আগ্রহের কথা, তাই interesting নয়, **interested in**; interesting হলে মানে হতো আমি অন্যের কাছে আকর্ষণীয়। যেমন: She is interested in art.'),
        q('error', 3, 'adj.ed_ing', { prompt: TAP, segments: ['The rules of the game', 'are very', 'confused.'], wrong: 2, fix: 'confusing.' }, 'নিয়মগুলোর কোনো অনুভূতি নেই; সেগুলো অন্যকে গুলিয়ে দেয়, তাই **confusing**। confused হয় মানুষ। যেমন: This map is confusing.'),
        q('correct', 2, 'adj.ed_ing', { prompt: { en: 'I am very boring in this class.', bn: 'নিজের অনুভূতি বোঝাতে বাক্যটি ঠিক করে লেখো।' }, accept: ['I am very bored in this class.', 'I feel very bored in this class.'] }, 'boring বললে মানে দাঁড়ায় তুমি নিজেই বিরক্তিকর; তোমার বিরক্ত লাগছে বোঝাতে **bored**। যেমন: He is bored at home.'),
        q('translate', 2, 'adj.ed_ing', { prompt: { bn: 'আমি গানে আগ্রহী।' }, accept: ['I am interested in music.', 'I am interested in songs.', 'I am interested in singing.'] }, '\'আগ্রহী\' মানে তোমার মনের অবস্থা, তাই **interested**, আর কিসে আগ্রহ বোঝাতে সঙ্গে **in**। যেমন: I am interested in sports.'),
        q('translate', 3, 'adj.ed_ing', { prompt: { bn: 'যাত্রাটা ক্লান্তিকর ছিল।' }, accept: ['The journey was tiring.', 'The trip was tiring.'] }, 'যাত্রাটা ক্লান্তি এনেছে, তাই তার বর্ণনায় -ing: **tiring**, আর \'ছিল\' বোঝাতে was। যেমন: The work was tiring.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Adjective or adverb', bn: 'বিশেষণ না ক্রিয়া-বিশেষণ' },
      minutes: 12,
      concepts: ['adj.vs_adverb'],
      learn: 'L0-04-এ দেখেছ: বিশেষ্যের বর্ণনা — **adjective**, কাজের বর্ণনা — **adverb**। এবার পরীক্ষার স্তরে: **a careful driver / drives carefully**, **friendly, lovely, lonely** (দেখতে -ly, কিন্তু বিশেষণ), আর **fast, hard, late, early** (দুই রকমই)।',
      why: 'error spotting-এ adjective-adverb-এর গোলমাল প্রায় প্রতিটা সেটে থাকে: **"He speaks English fluent", "She is a friendly girl" (ঠিক!), "He behaved friendly" (ভুল)**। -ly দেখেই adverb ভাবলে ফাঁদে পড়বে।',
      concept: `প্রশ্ন একটাই — শব্দটা **কার** বর্ণনা দিচ্ছে?

- বিশেষ্য বা সর্বনামের (কেমন মানুষ / জিনিস) → **adjective**: a **careful** driver, She is **careful**.
- ক্রিয়ার (কীভাবে করল) বা অন্য বিশেষণের (কতটা) → **adverb**: He drives **carefully**. **very** careful।

বাংলায় "সাবধানী চালক" আর "সাবধানে চালায়" — দুটো আলাদা শব্দ; ইংরেজিতে careful আর carefully।`,
      explain: `**নিয়ম:**

| বর্ণনা কার | শব্দ | উদাহরণ |
|---|---|---|
| বিশেষ্য (কেমন) | adjective | a **quick** reply, a **fluent** speaker |
| linking verb-এর পরে | adjective | She seems **quiet**. |
| ক্রিয়া (কীভাবে) | adverb | He replied **quickly**. She speaks **fluently**. |
| বিশেষণ / adverb (কতটা) | adverb | **very** good, **extremely** fast |

**ফাঁদ ১ — -ly কিন্তু বিশেষণ:**
**friendly, lovely, lonely, ugly, silly, costly, likely, elderly, cowardly**
- ✓ She is **friendly**. ✓ a **lovely** day
- এদের adverb রূপ নেই — "friendlily" নয়। বলো: She behaved **in a friendly way / manner**।

**ফাঁদ ২ — একই রূপ, দুই কাজ:**
| শব্দ | adjective | adverb |
|---|---|---|
| fast | a **fast** train | runs **fast** (✗ fastly) |
| hard | **hard** work | works **hard** |
| late | a **late** reply | came **late** |
| early | an **early** bus | got up **early** |
| daily | a **daily** paper | comes **daily** |

**ফাঁদ ৩ — -ly যোগে মানে বদলায়:** hard (পরিশ্রম করে) ≠ **hardly** (প্রায় না); late (দেরিতে) ≠ **lately** (সম্প্রতি)।

**good / well:** good = বিশেষণ (a good singer), well = adverb (sings well)। ব্যতিক্রম: স্বাস্থ্য বোঝাতে well বিশেষণ — I am **well**।

**কৌশল:** শব্দটা সরিয়ে দেখো পাশে কী আছে — বিশেষ্য থাকলে adjective, ক্রিয়া থাকলে adverb। আর -ly দেখে আন্দাজ কোরো না।

**অনুবাদের সময়:** বাংলায় "-ভাবে" বা "-এ" দিয়ে শেষ হওয়া শব্দ — সাবধানে, দ্রুত, সুন্দরভাবে, সাবলীলভাবে — সাধারণত ইংরেজিতে -ly রূপ নেয়, কারণ সেগুলো কাজটা কীভাবে হল তা বলে। আর "সাবধানী, দ্রুত, সুন্দর" যখন কোনো মানুষ বা জিনিসের আগে বসে, তখন বিশেষণ রূপটাই লাগবে।

**পরীক্ষার ফাঁদ:** প্রশ্নে যদি ক্রিয়ার ঠিক পরে কোনো বিশেষণ দেখো (speaks fluent, sings beautiful), প্রায় নিশ্চিতভাবে সেটাই ভুল অংশ। তবে linking verb (is, seems, looks, feels)-এর পরে বিশেষণই ঠিক — She looks happy, এখানে happily নয়।`,
      rules: [
        { formula: 'describes a noun → adjective · describes a verb → adverb', note: 'বিশেষ্যের বর্ণনা বিশেষণ, ক্রিয়ার বর্ণনা ক্রিয়া-বিশেষণ।' },
        { formula: 'friendly, lovely, lonely = adjectives · fast, hard, late = both', note: 'কিছু -ly শব্দ বিশেষণ; fast, hard, late দুই কাজই করে।' },
      ],
      examples: [
        ex('সে একজন সাবধানী চালক।', 'He is a careful driver.', 'driver-এর বর্ণনা — careful।'),
        ex('সে সাবধানে গাড়ি চালায়।', 'He drives carefully.', 'চালানোর বর্ণনা — carefully।'),
        ex('সে সাবলীল ইংরেজি বলে।', 'She speaks fluent English.', 'English-এর বর্ণনা — fluent।'),
        ex('সে সাবলীলভাবে ইংরেজি বলে।', 'She speaks English fluently.', 'বলার বর্ণনা — fluently।'),
        ex('আমাদের প্রতিবেশী খুব বন্ধুত্বপূর্ণ।', 'Our neighbour is very friendly.', 'friendly বিশেষণ।'),
        ex('ট্রেনটা দ্রুত চলে।', 'The train runs fast.', 'fast — adverb, fastly নয়।'),
      ],
      translate: [
        { bn: 'সে খুব দ্রুত উত্তর দিল।', en: 'He replied very quickly.', note: 'উত্তর দেওয়ার বর্ণনা — quickly।' },
        { bn: 'এটা একটা সুন্দর দিন।', en: 'It is a lovely day.', note: 'lovely — বিশেষণ।' },
        { bn: 'সে খুব পরিশ্রম করে।', en: 'He works very hard.' },
        { bn: 'বৃদ্ধ লোকটা একা থাকেন।', en: 'The old man lives alone.' },
      ],
      rightWrong: [
        { wrong: 'He speaks English fluent.', right: 'He speaks English fluently.', why: 'বলার বর্ণনা — adverb fluently।' },
        { wrong: 'She behaved very friendly.', right: 'She behaved in a very friendly way.', why: 'friendly বিশেষণ — কাজের বর্ণনায় in a friendly way।' },
        { wrong: 'He works hardly to pass.', right: 'He works hard to pass.', why: 'পরিশ্রম করে — hard; hardly মানে প্রায় না।' },
      ],
      mistakes: [
        { title: '-ly দেখেই adverb ভাবা', body: '**friendly, lovely, lonely, costly** — বিশেষণ। "a friendly person" ঠিক, কিন্তু "spoke friendly" ভুল — বলো **spoke in a friendly way**।' },
        { title: 'ক্রিয়ার পরে বিশেষণ', body: '**speaks fluent, drives careful, replied quick** — ভুল। ক্রিয়ার বর্ণনায় -ly: **speaks fluently, drives carefully, replied quickly**।' },
      ],
      realLife: 'বায়োডেটায়: **"I can speak English fluently."** বা **"I am a fluent English speaker."** — দুটোই ঠিক, কিন্তু "I speak fluent" ভুল। হোটেলের রিভিউ: **"The staff were very friendly."**',
      revision: [
        'বিশেষ্যের বর্ণনা — বিশেষণ (a careful driver); ক্রিয়ার বর্ণনা — adverb (drives carefully)।',
        'friendly, lovely, lonely, costly — দেখতে -ly, কিন্তু বিশেষণ।',
        'fast, hard, late, early, daily — দুই কাজই করে; fastly বলে শব্দ নেই।',
        'hardly = প্রায় না; lately = সম্প্রতি।',
      ],
      items: [
        q('mcq', 1, 'adj.vs_adverb', { prompt: { en: 'He is a ___ driver.', bn: 'ঠিকটা বাছো।' }, options: ['careful', 'carefully', 'care'], answer: 0, whyWrong: [null, 'driver (বিশেষ্য)-এর বর্ণনা — বিশেষণ।', 'এখানে বিশেষণ লাগবে।'] }, 'ফাঁকের পরে driver একটা বিশেষ্য (লোকের নাম), তাকে বর্ণনা করতে বিশেষণ (গুণ বোঝানো শব্দ) **careful** লাগে। যেমন: She is a careful cook.'),
        q('mcq', 1, 'adj.vs_adverb', { prompt: { en: 'He drives ___.', bn: 'ঠিকটা বাছো।' }, options: ['careful', 'carefully', 'carefulness'], answer: 1, whyWrong: ['চালানোর বর্ণনা — adverb।', null, 'এখানে বিশেষ্য নয়।'] }, 'সে কীভাবে গাড়ি চালায় সেটা বলছে, অর্থাৎ drives ক্রিয়ার বর্ণনা, তাই -ly রূপ **carefully**। যেমন: He writes carefully.'),
        q('mcq', 2, 'adj.vs_adverb', { prompt: { bn: 'কোন শব্দটি বিশেষণ, যদিও শেষে -ly?' }, options: ['quickly', 'friendly', 'slowly'], answer: 1, whyWrong: ['quickly ক্রিয়া-বিশেষণ।', null, 'slowly ক্রিয়া-বিশেষণ।'] }, '**friendly** মানুষের গুণ বোঝায় (বন্ধুর মতো), তাই -ly থাকলেও এটা বিশেষণ। যেমন: He is a friendly man.'),
        q('mcq', 2, 'adj.vs_adverb', { prompt: { en: 'She speaks English ___.', bn: 'ঠিকটা বাছো।' }, options: ['fluent', 'fluently', 'fluency'], answer: 1, whyWrong: ['বলার বর্ণনা — adverb।', null, 'এখানে বিশেষ্য নয়।'] }, 'সে কীভাবে ইংরেজি বলে তা বোঝাচ্ছে, অর্থাৎ speaks ক্রিয়ার বর্ণনা, তাই **fluently**। যেমন: He reads Bengali fluently.'),
        q('mcq', 3, 'adj.vs_adverb', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The train runs fastly.', 'The train runs fast.', 'The train runs faster than.'], answer: 1, whyWrong: ['fastly শব্দ নেই।', null, 'than-এর পরে কিছু লাগবে।'] }, '**fast** নিজেই \'দ্রুতভাবে\' বোঝায়, তাই ক্রিয়ার পরেও -ly লাগে না; fastly বলে কোনো শব্দ নেই। যেমন: He runs fast.'),
        q('mcq', 3, 'adj.vs_adverb', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She talked to me friendly.', 'She talked to me in a friendly way.', 'She talked to me friendlily.'], answer: 1, whyWrong: ['friendly বিশেষণ — কাজের বর্ণনায় বসে না।', null, 'friendlily প্রচলিত শব্দ নয়।'] }, 'friendly বিশেষণ, তাই বলো — in a friendly way।'),
        q('fill', 1, 'adj.vs_adverb', { prompt: { en: 'It is a ___ day.', bn: '"এটা একটা সুন্দর দিন।"' }, accept: ['lovely', 'beautiful', 'nice'], options: ['lovely', 'lovelily'] }, 'day বিশেষ্য (নাম শব্দ), তার আগে দিনটা কেমন সেটা বলতে বিশেষণ লাগে, যেমন **lovely**; -ly থাকলেও এটা বিশেষণ। যেমন: It is a lovely garden.'),
        q('fill', 2, 'adj.vs_adverb', { prompt: { en: 'He replied ___ to my letter.', bn: 'quick না quickly?' }, accept: ['quickly'], options: ['quickly', 'quick'] }, 'কীভাবে উত্তর দিল, অর্থাৎ replied ক্রিয়ার বর্ণনা, তাই quick নয়, **quickly**। যেমন: She finished the work quickly.'),
        q('fill', 3, 'adj.vs_adverb', { prompt: { en: 'I have not seen him ___.', bn: '"সম্প্রতি তাকে দেখিনি।" — late না lately?' }, accept: ['lately'], options: ['lately', 'late'] }, '**lately** মানে \'সম্প্রতি\', আর late মানে \'দেরিতে\'; এখানে সাম্প্রতিক সময়ের কথা হচ্ছে। যেমন: Have you been to the market lately?'),
        q('error', 2, 'adj.vs_adverb', { prompt: TAP, segments: ['She sings', 'beautiful', 'at every function.'], wrong: 1, fix: 'beautifully' }, 'সে কীভাবে গায় সেটা বলতে sings ক্রিয়ার সঙ্গে beautiful নয়, **beautifully** লাগে। যেমন: He dances beautifully.'),
        q('error', 3, 'adj.vs_adverb', { prompt: TAP, segments: ['He works', 'hardly', 'to support his family.'], wrong: 1, fix: 'hard' }, 'পরিশ্রম করে বোঝাতে **hard**; hardly মানে \'প্রায় করেই না\', তাতে অর্থ উল্টে যায়। যেমন: She studies hard for her family.'),
        q('correct', 2, 'adj.vs_adverb', { prompt: { en: 'He speaks English fluent.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He speaks English fluently.', 'He speaks fluent English.'] }, 'speaks ক্রিয়া কীভাবে হচ্ছে বলতে **fluently** লাগে; অথবা English-এর আগে বিশেষণ বসিয়ে fluent English। যেমন: She sings sweetly.'),
        q('translate', 2, 'adj.vs_adverb', { prompt: { bn: 'সে খুব দ্রুত উত্তর দিল।' }, accept: ['He replied very quickly.', 'She replied very quickly.', 'He answered very quickly.', 'She answered very quickly.'] }, 'কীভাবে উত্তর দিল সেটা বলছে, তাই quick নয়, **quickly**; \'খুব\' বোঝাতে তার আগে very। যেমন: He ran very quickly.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: 'Determiners: the small word before a noun', bn: 'Determiner: বিশেষ্যের আগের ছোট শব্দ' },
      minutes: 14,
      concepts: ['adj.determiners'],
      learn: '**a, the, my, this, each, many, much, both**: এই ছোট শব্দগুলো তুমি আলাদা আলাদা পাঠে শিখেছ। এরা সবাই এক পরিবারের: **determiner**। এরা বিশেষ্যের আগে বসে বলে দেয় কোনটা, কার, বা কতটা। এই পাঠে দুটো জিনিস শিখব: কোন determiner-এর পরে কেমন বিশেষ্য, আর কোন দুটো একসঙ্গে বসে না।',
      why: '**"the my book"**, **"a my friend"**, **"this kind of books"**, **"much people"**: প্রত্যেকটা ভুলের কারণ একটাই, determiner বাছাই। ভুল-ধরা আর শূন্যস্থান পূরণের প্রশ্নে এই ছোট শব্দগুলোই বেশি ফাঁদ পাতে। কয়েকটা নিয়ম জানা থাকলে অনেকগুলো আলাদা নিয়ম মনে রাখতে হয় না।',
      concept: `ভাবো, বিশেষ্যের আগে একটাই **চেয়ার** আছে। সেই চেয়ারে বসতে পারে a, the, my, this, each-এর মতো **একজনই**।

- **my** book ✓
- **the** book ✓
- **the my** book ✗ (দুজন এক চেয়ারে)

বাংলায় "আমার এই বইটা" বলা যায়, তাই ইংরেজিতেও "my this book" বলতে ইচ্ছে করে। ইংরেজিতে সেটা হয় না; বলা যায় **this book of mine**, বা শুধু **my book**।`,
      explain: `**নিয়ম ১: এক চেয়ারে একজন।** এদের থেকে একটাই নাও:

| দল | শব্দ |
|---|---|
| Article | a, an, the |
| সম্বন্ধ | my, your, his, her, its, our, their, Rina's |
| নির্দেশ | this, that, these, those |
| প্রত্যেক / কোনো | each, every, either, neither, some, any, no |

✗ the my pen, a this boy, the every student

"আমার এক বন্ধু" বলতে: **a friend of mine** অথবা **one of my friends**।

**নিয়ম ২: determiner দেখে বিশেষ্য।**

| পরে কী বসে | determiner | উদাহরণ |
|---|---|---|
| একটা জিনিস | a, an, this, that, each, every, either, neither, another | **every** child, **another** cup |
| অনেক জিনিস | these, those, many, few, a few, several, both | **these** shoes, **both** hands |
| গোনা যায় না | much, little, a little | **much** time, **a little** salt |
| একটা, অনেক, বা না-গোনা, সব চলে | the, my, your, his, no | **the** cup, **the** cups, **the** water |
| অনেক বা না-গোনা | some, any, all, enough, a lot of | **some** books, **some** rice |

"যেকোনো একটা" অর্থে **any**-র পরে একবচনও বসে: Take **any** book.

**this, that** না-গোনা জিনিসের আগেও বসে: this water, that money।

**নিয়ম ৩: all, both, half বসে চেয়ারের আগে।**
- **all my** friends ✓
- **both the** brothers ✓
- **half an** hour ✓

সংখ্যা বসে চেয়ারের **পরে**: **my two** sisters, **the first** bus।

**দুটোর মধ্যে:** both = দুটোই (both boys **are**), either = দুটোর যেকোনো একটা, neither = দুটোর কোনোটাই না। either আর neither-এর পরে একবচন: **Neither** answer **is** right। তবে side, end-এর মতো শব্দে either মানে "দু-দিকেই": trees on **either side** of the road।

**kind-এর ফাঁদ:** this **kind** of book, these **kinds** of books। this আর kinds, বা these আর kind, একসঙ্গে লিখো না।`,
      rules: [
        { formula: 'one of: a / the / my / this / each + noun', note: 'এই দলের একটাই বসে: the my book নয়।' },
        { formula: 'each, every, another, either, neither + ONE · many, few, several, both, these + MANY · much, little + uncountable', note: 'determiner দেখে পরের বিশেষ্য একবচন, বহুবচন, না গোনা যায় না, সেটা ঠিক করো।' },
        { formula: 'all / both / half + the / my + noun', note: 'এই তিনটে শব্দ the বা my-এর আগে বসে, পরে নয়: all my friends।' },
      ],
      examples: [
        ex('আমার সব বন্ধু এসেছিল।', 'All my friends came.', 'all বসে my-এর আগে।'),
        ex('আমার দুই বোন আছে।', 'I have two sisters.', 'সংখ্যার পরে বহুবচন।'),
        ex('আমাকে আরেকটা কাপ দাও।', 'Give me another cup.', 'another-এর পরে একটা জিনিস।'),
        ex('এই জুতোগুলো নতুন।', 'These shoes are new.', 'অনেক জিনিস, তাই these।'),
        ex('দুই ভাই-ই পুলিশ।', 'Both brothers are policemen.', 'both-এর পরে বহুবচন।'),
        ex('দুটো উত্তরের কোনোটাই ঠিক নয়।', 'Neither answer is right.', 'neither-এর পরে একবচন আর is।'),
        ex('আমাদের হাতে বেশি সময় নেই।', 'We do not have much time.', 'time গোনা যায় না, তাই much।'),
      ],
      translate: [
        { bn: 'ওই ছেলেগুলো আমার ছাত্র।', en: 'Those boys are my students.', note: 'অনেকজন, তাই those।' },
        { bn: 'প্রত্যেক দোকান বন্ধ ছিল।', en: 'Every shop was closed.', note: 'every-র পরে একবচন আর was।' },
        { bn: 'তার দুই হাতই পরিষ্কার।', en: 'Both his hands are clean.', note: 'both বসে his-এর আগে।' },
        { bn: 'আমার বেশি টাকা নেই।', en: 'I do not have much money.', note: 'money গোনা যায় না, তাই much।' },
        { bn: 'আমরা আধ ঘণ্টা অপেক্ষা করলাম।', en: 'We waited for half an hour.', note: 'half বসে an-এর আগে।' },
      ],
      rightWrong: [
        { wrong: 'This is the my book.', right: 'This is my book.', why: 'the আর my একসঙ্গে বসে না।' },
        { wrong: 'He is a my friend.', right: 'He is a friend of mine.', why: 'a আর my একসঙ্গে বসে না; a friend of mine বলো।' },
        { wrong: 'There were much people at the fair.', right: 'There were many people at the fair.', why: 'people গোনা যায়, তাই many।' },
        { wrong: 'Neither roads are safe.', right: 'Neither road is safe.', why: 'neither-এর পরে একবচন বিশেষ্য আর একবচন ক্রিয়া।' },
      ],
      mistakes: [
        { title: 'the আর my একসঙ্গে', body: '"আমার বইটা" বলতে গিয়ে **"the my book"** লেখা হয়, কারণ "-টা" মানে the মনে হয়। **my** নিজেই বলে দেয় কোন বই, তাই শুধু **my book**।' },
        { title: 'another-এর পরে বহুবচন', body: '**another** মানে "আরেকটা", তাই পরে একটা জিনিস: another **pen**। "অন্য কলমগুলো" হলে **the other pens**।' },
        { title: 'kind-এর আগে this না these', body: 'এক ধরনের বই হলে **this kind of book**; অনেক ধরনের হলে **these kinds of books**। kind-এ -s আছে কি না দেখে this বা these বাছো।' },
      ],
      realLife: 'দোকানে: **"Both these shirts are too small. Please show me another one."** দরখাস্তে: **"Some of my documents are enclosed."** নোটিসে: **"Every candidate must bring two photographs."**',
      revision: [
        'a, the, my, this, each: বিশেষ্যের আগে এদের একটাই বসে।',
        'each, every, another, either, neither-এর পরে একবচন।',
        'many, few, several, both, these, those-এর পরে বহুবচন; much, little-এর পরে গোনা যায় না এমন জিনিস।',
        'all, both, half বসে the বা my-এর আগে; সংখ্যা বসে পরে: my two sisters।',
        'আমার এক বন্ধু = a friend of mine বা one of my friends।',
      ],
      items: [
        q('mcq', 1, 'adj.determiners', { prompt: { en: 'This is ___ pen.', bn: '"এটা আমার কলম।" ঠিকটা বাছো।' }, options: ['the my', 'my', 'my the'], answer: 1, whyWrong: ['the আর my একসঙ্গে বসে না।', null, 'my আর the একসঙ্গে বসে না।'] }, '**my** একাই বলে দেয় কোন কলম, তাই তার সঙ্গে the লাগে না। যেমন: This is our house. (এটা আমাদের বাড়ি।)'),
        q('mcq', 1, 'adj.determiners', { prompt: { en: '___ shoes are dirty.', bn: 'ঠিকটা বাছো।' }, options: ['This', 'Every', 'These'], answer: 2, whyWrong: ['this একটা জিনিসের জন্য।', 'every-র পরে একবচন লাগে।', null] }, 'shoes অনেকগুলো, তাই কাছের অনেক জিনিস বোঝাতে **These**। যেমন: These books are heavy. (এই বইগুলো ভারী।)'),
        q('mcq', 1, 'adj.determiners', { prompt: { en: 'Please give me another ___.', bn: 'ঠিকটা বাছো।' }, options: ['chair', 'chairs', 'furniture'], answer: 0, whyWrong: [null, 'another মানে "আরেকটা", তাই পরে বহুবচন বসে না।', 'furniture গোনা যায় না, তাই আগে another বসে না।'] }, '**another** মানে আরেকটা, তাই পরে একটাই জিনিস: chair। যেমন: I need another bag. (আমার আরেকটা ব্যাগ লাগবে।)'),
        q('mcq', 2, 'adj.determiners', { prompt: { en: '___ friends live in Asansol.', bn: '"আমার সব বন্ধু আসানসোলে থাকে।"' }, options: ['My all', 'All my', 'The all my'], answer: 1, whyWrong: ['all বসে my-এর আগে, পরে নয়।', null, 'the আর my একসঙ্গে বসে না।'] }, '**all** বসে my বা the-এর আগে, তাই **All my** friends। যেমন: All my books are here. (আমার সব বই এখানে।)'),
        q('mcq', 2, 'adj.determiners', { prompt: { en: 'There is not ___ water in the well.', bn: 'ঠিকটা বাছো।' }, options: ['many', 'few', 'much'], answer: 2, whyWrong: ['many গোনা যায় এমন জিনিসের জন্য।', 'few গোনা যায় এমন জিনিসের জন্য।', null] }, 'water গোনা যায় না, তাই "বেশি জল নেই" বলতে **much**। যেমন: There is not much rice. (বেশি চাল নেই।)'),
        q('mcq', 2, 'adj.determiners', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Both brother is a teacher.', 'Both brothers is teachers.', 'Both brothers are teachers.'], answer: 2, whyWrong: ['both-এর পরে বহুবচন লাগে।', 'দুজন, তাই are।', null] }, '**both** মানে দুজনই, তাই brothers আর **are**। যেমন: Both doors are open. (দুটো দরজাই খোলা।)'),
        q('mcq', 3, 'adj.determiners', { prompt: { bn: '"সে আমার এক বন্ধু।" কোনটি ঠিক?' }, options: ['She is a my friend.', 'She is a friend of mine.', 'She is my a friend.'], answer: 1, whyWrong: ['a আর my একসঙ্গে বসে না।', null, 'my আর a একসঙ্গে বসে না।'] }, 'a আর my এক জায়গায় বসতে পারে না, তাই my-এর কাজ করে **of mine**। যেমন: He is a cousin of mine.'),
        q('mcq', 3, 'adj.determiners', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Neither road are safe.', 'Neither road is safe.', 'Neither roads is safe.'], answer: 1, whyWrong: ['neither road-এর পরে is।', null, 'neither-এর পরে একবচন বিশেষ্য।'] }, '**Neither** মানে দুটোর একটাও নয়; পরে একবচন **road** আর একবচন **is**। যেমন: Neither shop is open.'),
        q('mcq', 3, 'adj.determiners', { prompt: { en: 'I do not like ___ of film.', bn: 'ঠিকটা বাছো।' }, options: ['these kind', 'this kind', 'this kinds'], answer: 1, whyWrong: ['these-এর পরে kinds লাগে।', null, 'this-এর পরে kind, -s নেই।'] }, 'এক ধরনের সিনেমার কথা, তাই **this kind** of film; দুটোই একবচন। যেমন: I like this kind of story.'),
        q('fill', 1, 'adj.determiners', { prompt: { en: '___ student must bring a pen.', bn: 'Every না All?' }, accept: ['Every'], options: ['Every', 'All'] }, 'পরে student একবচন, তাই **Every**; All হলে students লাগত। যেমন: Every house has a tree. (প্রত্যেক বাড়িতে একটা গাছ আছে।)'),
        q('fill', 2, 'adj.determiners', { prompt: { en: 'How ___ sugar do you want?', bn: 'many না much?' }, accept: ['much'], options: ['much', 'many'] }, 'sugar গোনা যায় না, তাই পরিমাণ জানতে **How much**। যেমন: How much milk do you need? (কতটা দুধ লাগবে?)'),
        q('fill', 2, 'adj.determiners', { prompt: { en: 'How ___ eggs do you want?', bn: 'many না much?' }, accept: ['many'], options: ['much', 'many'] }, 'eggs গোনা যায়, তাই সংখ্যা জানতে **How many**। যেমন: How many chairs do we need? (কটা চেয়ার লাগবে?)'),
        q('fill', 3, 'adj.determiners', { prompt: { en: 'There are trees on ___ side of the road, left and right.', bn: '"রাস্তার দু-পাশেই গাছ।" both না either?' }, accept: ['either'], options: ['either', 'both'] }, 'পরে side একবচন, তাই **either** side; both হলে লিখতে হত both sides। যেমন: There are shops on either side.'),
        q('error', 1, 'adj.determiners', { prompt: TAP, segments: ['The my father', 'is', 'a farmer.'], wrong: 0, fix: 'My father' }, 'the আর my একসঙ্গে বসে না; **My father** বললেই বোঝা যায় কার বাবা। যেমন: My mother is a nurse.'),
        q('error', 2, 'adj.determiners', { prompt: TAP, segments: ['There were', 'too much people', 'on the bus.'], wrong: 1, fix: 'too many people' }, 'people গোনা যায়, তাই much নয়, **too many** people। যেমন: There are too many cars here.'),
        q('error', 3, 'adj.determiners', { prompt: TAP, segments: ['My all relatives', 'came to', 'the wedding.'], wrong: 0, fix: 'All my relatives' }, '**all** বসে my-এর আগে: **All my** relatives। যেমন: All our neighbours helped us.'),
        q('correct', 2, 'adj.determiners', { prompt: { en: 'Those boy is my cousin.', bn: 'boy একজনই। বাক্যটি ঠিক করে লেখো।' }, accept: ['That boy is my cousin.'] }, 'একজন ছেলে, তাই those নয়, **That** boy। অনেকজন হলে হত Those boys are। যেমন: That girl is my sister.'),
        q('correct', 3, 'adj.determiners', { prompt: { en: 'He is a my old friend.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He is an old friend of mine.', 'He is my old friend.', 'He is one of my old friends.'] }, 'a আর my একসঙ্গে বসে না: হয় **an old friend of mine**, নয় **my old friend**। যেমন: She is a good friend of mine.'),
        q('translate', 2, 'adj.determiners', { prompt: { bn: 'দুটো বাসই দেরিতে এসেছিল।' }, accept: ['Both buses came late.', 'Both the buses came late.', 'Both of the buses came late.', 'Both buses were late.', 'Both the buses were late.', 'Both of the buses were late.', 'Both buses arrived late.', 'Both the buses arrived late.', 'Both of the buses arrived late.'] }, '"দুটোই" মানে **both**, আর তার পরে বহুবচন **buses**। যেমন: Both trains came late.'),
        q('translate', 3, 'adj.determiners', { prompt: { bn: 'আমার আরেকটা কলম লাগবে।' }, accept: ['I need another pen.', 'I will need another pen.', 'I need one more pen.', 'I will need one more pen.'] }, '"আরেকটা" মানে **another**, পরে একবচন **pen**। যেমন: We need another table. (আমাদের আরেকটা টেবিল লাগবে।)'),
      ],
    }),
  ],
};
