'use strict';

/**
 * L0-07 Singular and Plural. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: -s / -es plurals, -ies / -ves, irregular plurals (man/men, child/children, sheep), uncountable nouns
 * (water, information, furniture, advice, luggage, news), and the plural after numbers ("two book" → "two books",
 * the Bengali "dui-ta boi" habit). Countable/uncountable with some/any/much/many → L1.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L0-07-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L0-07',
  level: 0,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'একবচন থেকে বহুবচন: -s ও -es, -ies ও -ves, অনিয়মিত বহুবচন (man → men), যে বিশেষ্য গোনা যায় না (water, information), আর সংখ্যার পরে বহুবচন (two books)।',
    en: 'Making plurals: -s/-es, -ies/-ves, irregular plurals, uncountable nouns, and the plural after numbers.',
  },
  prerequisites: ['L0-06'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Plurals with -s and -es', bn: '-s ও -es দিয়ে বহুবচন' },
      minutes: 12,
      concepts: ['number.plural_s_es'],
      learn: 'একটা জিনিস হলে **একবচন (singular)**: book। একের বেশি হলে **বহুবচন (plural)**: books। এই পাঠে শিখব বেশিরভাগ শব্দে **-s** জোড়ে, আর কোন শব্দে **-es** জোড়ে (bus → buses, box → boxes)।',
      why: 'বাংলায় বহুবচন বোঝাতে "-গুলো, -রা, -দের" লাগাই, অনেক সময় কিছুই লাগাই না ("অনেক বই")। ইংরেজিতে প্রায় প্রতিটি গোনা যায় এমন বিশেষ্যে বহুবচনে চিহ্ন লাগে। পরীক্ষার error spotting-এ বহুবচনের ভুল খুব বেশি আসে।',
      concept: `বাংলায়: "একটা **বই**", "অনেক **বই**" — বই শব্দটা বদলায় না।
ইংরেজিতে: "a **book**", "many **books**" — শব্দটাই বদলে যায়।

বাংলায় "ছেলে**রা**", "বই**গুলো**" — শব্দের শেষে কিছু জোড়ে। ইংরেজিতেও তেমন, শুধু চিহ্নটা **-s** বা **-es**।`,
      explain: `**নিয়ম ১ — বেশিরভাগ শব্দে -s:**

book → book**s**, pen → pen**s**, girl → girl**s**, tree → tree**s**, day → day**s**

**নিয়ম ২ — s, ss, sh, ch, x, z দিয়ে শেষ হলে -es:**

| শেষে | উদাহরণ |
|---|---|
| s / ss | bus → bus**es**, class → class**es** |
| sh | brush → brush**es**, dish → dish**es** |
| ch | bench → bench**es**, watch → watch**es** |
| x | box → box**es**, tax → tax**es** |

কেন? কারণ "বাস্‌স্‌" বলা যায় না — মাঝে একটা "ইজ" আওয়াজ লাগে: **buses** ("বাসেজ")।

**নিয়ম ৩ — ব্যঞ্জন + o দিয়ে শেষ হলে অনেক সময় -es:**

potato → potato**es**, tomato → tomato**es**, hero → hero**es**

কিন্তু: photo → photo**s**, piano → piano**s**, radio → radio**s** (এগুলো মুখস্থ রাখো)।

**উচ্চারণ:** -s কখনো "স" (books), কখনো "জ" (pens); -es সবসময় "ইজ" (boxes)।

**কীভাবে মনে রাখবে:** শব্দটার একবচন রূপ জোরে বলো, তারপর বহুবচন বলার চেষ্টা করো। যদি শুধু s জুড়ে বলতে জিভ আটকে যায় (box-s, bus-s), তাহলে মাঝে একটা বাড়তি আওয়াজ লাগবে — সেটাই -es। আর যেখানে সহজেই বলা যায় (pen-s, book-s), সেখানে শুধু -s। এই ছোট পরীক্ষাটা প্রায় সব শব্দে কাজ করে।`,
      rules: [
        { formula: 'most nouns + s', note: 'বেশিরভাগ বিশেষ্যে শুধু -s: books, pens।' },
        { formula: 's, ss, sh, ch, x, z + es', note: 'এই অক্ষরগুলো দিয়ে শেষ হলে -es: buses, dishes, boxes।' },
        { formula: 'consonant + o → often -es (potatoes); photo, piano, radio → -s', note: 'o দিয়ে শেষ হলে বেশিরভাগ চেনা শব্দে -es, কয়েকটা ব্যতিক্রমে -s।' },
      ],
      examples: [
        ex('দুটো বই', 'two books', 'book + s — বহুবচনের রূপ।'),
        ex('তিনটে বাস', 'three buses', 's দিয়ে শেষ — -es।'),
        ex('অনেক বাক্স', 'many boxes', 'x দিয়ে শেষ — -es।'),
        ex('পাঁচটা বেঞ্চ', 'five benches', 'ch দিয়ে শেষ — -es।'),
        ex('কিছু আলু', 'some potatoes', 'ব্যঞ্জন + o — -es।'),
        ex('দুটো ছবি (ফটো)', 'two photos', 'photo ব্যতিক্রম — শুধু -s।'),
      ],
      translate: [
        { bn: 'আমার দুটো কলম আছে।', en: 'I have two pens.', note: 'pen + s — বহুবচনের রূপ।' },
        { bn: 'মা থালাগুলো ধুচ্ছেন।', en: 'Mother is washing the dishes.', note: 'dish — sh দিয়ে শেষ, তাই -es।' },
        { bn: 'আমাদের স্কুলে দশটা ক্লাস আছে।', en: 'There are ten classes in our school.' },
        { bn: 'আমি কিছু টমেটো কিনলাম।', en: 'I bought some tomatoes.' },
      ],
      rightWrong: [
        { wrong: 'There are many buss on the road.', right: 'There are many buses on the road.', why: 'bus-এর বহুবচন buses (s দিয়ে শেষ — -es)।' },
        { wrong: 'Put the boxs here.', right: 'Put the boxes here.', why: 'x দিয়ে শেষ — -es।' },
        { wrong: 'I took many photoes.', right: 'I took many photos.', why: 'photo ব্যতিক্রম — শুধু -s।' },
      ],
      mistakes: [
        { title: 's/sh/ch/x-এর পরে শুধু -s', body: '**boxs, watchs, buss** — ভুল। এই শব্দগুলোতে -es: **boxes, watches, buses**। মুখে বলে দেখো — "বক্সেজ", "ওয়াচেজ"।' },
        { title: 'সব o-তে -es বসানো', body: '**potatoes, tomatoes** ঠিক, কিন্তু **photoes, pianoes** ভুল — **photos, pianos, radios**।' },
      ],
      realLife: 'বাজারের ফর্দ লেখো: **"2 kg potatoes, 1 kg tomatoes, 6 eggs, 2 packets of biscuits."** দোকানে: **"I want two boxes of sweets."** — বহুবচন ঠিক থাকলে কথা স্পষ্ট।',
      revision: [
        'বেশিরভাগ শব্দে বহুবচনে -s: books, pens।',
        's, ss, sh, ch, x দিয়ে শেষ হলে -es: buses, dishes, boxes।',
        'potato, tomato, hero → -es; photo, piano, radio → শুধু -s।',
      ],
      items: [
        q('mcq', 1, 'number.plural_s_es', { prompt: { bn: '"pen"-এর বহুবচন কোনটি?' }, options: ['pens', 'penes', 'pen'], answer: 0, whyWrong: [null, 'pen-এ শুধু -s জোড়ে।', 'বহুবচনে শব্দ বদলায় — pens।'] }, 'বেশিরভাগ শব্দে -s: pens।'),
        q('mcq', 1, 'number.plural_s_es', { prompt: { bn: '"box"-এর বহুবচন কোনটি?' }, options: ['boxs', 'boxes', 'boxies'], answer: 1, whyWrong: ['x দিয়ে শেষ হলে শুধু -s নয়।', null, 'y নেই, তাই -ies হবে না।'] }, 'x দিয়ে শেষ — -es: boxes।'),
        q('mcq', 2, 'number.plural_s_es', { prompt: { bn: '"watch"-এর বহুবচন কোনটি?' }, options: ['watchs', 'watches', 'watchies'], answer: 1, whyWrong: ['ch দিয়ে শেষ হলে -es।', null, '-ies হয় না।'] }, 'ch দিয়ে শেষ — watches।'),
        q('mcq', 2, 'number.plural_s_es', { prompt: { bn: 'কোন বহুবচনটি ঠিক?' }, options: ['potatos', 'potatoes', 'potatoies'], answer: 1, whyWrong: ['potato-তে -es লাগে।', null, '-ies কোনো শব্দে o-র পরে হয় না।'] }, 'potato → potatoes — বহুবচনের রূপ।'),
        q('mcq', 3, 'number.plural_s_es', { prompt: { bn: 'কোন জোড়াটি পুরোপুরি ঠিক?' }, options: ['photos, tomatoes', 'photoes, tomatoes', 'photos, tomatos'], answer: 0, whyWrong: [null, 'photo ব্যতিক্রম — photos।', 'tomato → tomatoes — বহুবচনের রূপ।'] }, 'photo → photos (ব্যতিক্রম); tomato → tomatoes।'),
        q('fill', 1, 'number.plural_s_es', { prompt: { en: 'I have two ___.', bn: '"আমার দুটো ব্যাগ আছে।" (bag)' }, accept: ['bags'] }, 'bag + s = bags — বহুবচনের রূপ।'),
        q('fill', 2, 'number.plural_s_es', { prompt: { en: 'Mother is washing the ___.', bn: 'dish-এর বহুবচন লেখো।' }, accept: ['dishes'], options: ['dishes', 'dishs', 'dish'] }, 'sh দিয়ে শেষ — dishes।'),
        q('fill', 3, 'number.plural_s_es', { prompt: { en: 'There are ten ___ in our school.', bn: 'class-এর বহুবচন লেখো।' }, accept: ['classes'] }, 'ss দিয়ে শেষ — classes।'),
        q('error', 2, 'number.plural_s_es', { prompt: TAP, segments: ['There are', 'many buss', 'on the road.'], wrong: 1, fix: 'many buses' }, 'bus → buses — বহুবচনের রূপ।'),
        q('error', 3, 'number.plural_s_es', { prompt: TAP, segments: ['She took', 'many photoes', 'at the fair.'], wrong: 1, fix: 'many photos' }, 'photo ব্যতিক্রম — photos।'),
        q('correct', 2, 'number.plural_s_es', { prompt: { en: 'Put the boxs on the table.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Put the boxes on the table.'] }, 'box → boxes — বহুবচনের রূপ।'),
        q('translate', 1, 'number.plural_s_es', { prompt: { bn: 'আমার দুটো কলম আছে।' }, accept: ['I have two pens.', 'I\'ve got two pens.'] }, 'pen → pens — বহুবচনের রূপ।'),
        q('translate', 3, 'number.plural_s_es', { prompt: { bn: 'আমি কিছু টমেটো কিনলাম।' }, accept: ['I bought some tomatoes.', 'I bought tomatoes.'] }, 'tomato → tomatoes — বহুবচনের রূপ।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: '-ies, -ves and irregular plurals', bn: '-ies, -ves আর অনিয়মিত বহুবচন' },
      minutes: 15,
      concepts: ['number.plural_ies_ves', 'number.irregular_plural'],
      learn: 'কিছু শব্দে বহুবচনে শেষটা বদলে যায়: **baby → babies**, **knife → knives**। আর কিছু শব্দের বহুবচন সম্পূর্ণ আলাদা: **man → men, child → children, foot → feet**। এই পাঠে এই দুই দল।',
      why: 'পরীক্ষায় বহুবচনের প্রশ্ন মানেই এই শব্দগুলো: **childrens, mens, sheeps, wifes, ladys** — সব ভুল, আর প্রত্যেকটা প্রায়ই error spotting-এ আসে। এগুলো মুখস্থ না থাকলে সহজ নম্বর হারাবে।',
      concept: `L0-03-এ শিখেছিলে: ব্যঞ্জন + y হলে suffix-এর আগে y → i (happy → happiness)। বহুবচনেও একই নিয়ম: **baby → babies**।

আর কিছু শব্দ পুরোনো ইংরেজির নিয়ম মেনে চলে — তাদের বহুবচনে s-ই লাগে না: **man → men**, **tooth → teeth**। বাংলায় যেমন কিছু শব্দ নিয়ম মানে না, এগুলোও তেমন — মুখস্থ করতে হয়।`,
      explain: `**-y দিয়ে শেষ:**

| শেষে | নিয়ম | উদাহরণ |
|---|---|---|
| ব্যঞ্জন + y | y → **ies** | baby → bab**ies**, city → cit**ies**, lady → lad**ies**, story → stor**ies** |
| স্বর + y | শুধু **s** | boy → boy**s**, day → day**s**, key → key**s** |

**-f / -fe দিয়ে শেষ — অনেক শব্দে → ves:**

knife → kni**ves**, wife → wi**ves**, leaf → lea**ves**, life → li**ves**, half → hal**ves**, wolf → wol**ves**, thief → thie**ves**

কিন্তু: roof → roof**s**, chief → chief**s**, belief → belief**s**।

**অনিয়মিত বহুবচন (মুখস্থ রাখো):**

| একবচন | বহুবচন |
|---|---|
| man / woman | **men / women** |
| child | **children** |
| foot / tooth | **feet / teeth** |
| mouse | **mice** |
| ox | **oxen** |
| person | **people** |

**দুই রূপ একই:** sheep → sheep, deer → deer, fish → fish (সাধারণত)।

**সাবধান:** children, men, people **নিজেরাই বহুবচন** — এদের সঙ্গে আর s জোড়ে না: **childrens, mens, peoples (মানুষ অর্থে)** ভুল।

**যৌগিক শব্দে:** policeman → policemen, fireman → firemen — শেষের man-ই men হয়। আর বহুবচন হলে ক্রিয়াও বহুবচনের হবে: The children **are** playing. My teeth **are** white. The people **were** happy. "people" শব্দটা একবচন দেখালেও এটা সবসময় বহুবচন — তাই people is নয়, people are। এই শব্দগুলো ছোট একটা তালিকা করে রোজ একবার পড়ো — কয়েক দিনেই মুখস্থ হয়ে যাবে। -y আর -f শব্দের ক্ষেত্রেও একই কথা: প্রথমে নিয়মটা খাটাও, তারপর ব্যতিক্রমগুলো (boys, roofs, chiefs) আলাদা করে মনে রাখো। পরীক্ষায় সাধারণত এই ব্যতিক্রমগুলো নিয়েই প্রশ্ন আসে।`,
      rules: [
        { formula: 'consonant + y → ies · vowel + y → s', note: 'baby → babies, কিন্তু boy → boys।' },
        { formula: 'many -f / -fe → ves', note: 'knife → knives, leaf → leaves; roof, chief → শুধু -s।' },
        { formula: 'man→men, child→children, foot→feet, tooth→teeth, mouse→mice, person→people', note: 'অনিয়মিত বহুবচন — এগুলোর সঙ্গে আর s জুড়বে না।' },
      ],
      examples: [
        ex('দুটো বাচ্চা (শিশু)', 'two babies', 'ব্যঞ্জন + y → ies।'),
        ex('তিনটে ছেলে', 'three boys', 'স্বর + y → শুধু s।'),
        ex('গাছের পাতা', 'leaves of a tree', 'leaf → leaves — বহুবচনের রূপ।'),
        ex('শিশুরা খেলছে।', 'The children are playing.', 'child → children; আর s লাগে না।'),
        ex('আমার দাঁত সাদা।', 'My teeth are white.', 'tooth → teeth — বহুবচনের রূপ।'),
        ex('মাঠে অনেক ভেড়া।', 'There are many sheep in the field.', 'sheep — একবচন, বহুবচন একই।'),
      ],
      translate: [
        { bn: 'অনেক মানুষ এসেছিল।', en: 'Many people came.', note: 'person → people — বহুবচনের রূপ।' },
        { bn: 'মহিলারা গান গাইছেন।', en: 'The women are singing.', note: 'woman → women — বহুবচনের রূপ।' },
        { bn: 'ছুরিগুলো ধারালো।', en: 'The knives are sharp.', note: 'knife → knives — বহুবচনের রূপ।' },
        { bn: 'কলকাতা আর দিল্লি বড় শহর।', en: 'Kolkata and Delhi are big cities.', note: 'city → cities — বহুবচনের রূপ।' },
      ],
      rightWrong: [
        { wrong: 'The childrens are playing.', right: 'The children are playing.', why: 'children নিজেই বহুবচন — s লাগে না।' },
        { wrong: 'There are many ladys here.', right: 'There are many ladies here.', why: 'ব্যঞ্জন + y → ies: ladies।' },
        { wrong: 'We saw many sheeps.', right: 'We saw many sheep.', why: 'sheep-এর বহুবচনও sheep।' },
      ],
      mistakes: [
        { title: 'অনিয়মিত বহুবচনে আবার s জোড়া', body: '**childrens, mens, womens, teeths** — ভুল। এরা আগেই বহুবচন: **children, men, women, teeth**।' },
        { title: 'সব y-কে ies করা', body: '**boies, daies, keies** — ভুল। স্বরের পরে y থাকলে শুধু s: **boys, days, keys**।' },
      ],
      realLife: 'নোটিসে দেখবে: **"Ladies and Gentlemen"**, **"Children below 5 travel free."** অফিসে: **"How many people are coming?"** — অনিয়মিত বহুবচন রোজ ব্যবহৃত হয়।',
      revision: [
        'ব্যঞ্জন + y → ies (babies, cities); স্বর + y → s (boys, days)।',
        'অনেক -f/-fe শব্দে → ves (knives, leaves, wives); roof → roofs।',
        'অনিয়মিত বহুবচন: man → men, child → children, foot → feet, tooth → teeth, person → people।',
        'sheep, deer — বহুবচনেও একই; childrens, sheeps ভুল।',
      ],
      items: [
        q('mcq', 1, 'number.plural_ies_ves', { prompt: { bn: '"baby"-র বহুবচন কোনটি?' }, options: ['babys', 'babies', 'babyes'], answer: 1, whyWrong: ['ব্যঞ্জন (b) + y — y → ies।', null, 'y রেখে -es হয় না।'] }, 'ব্যঞ্জন + y → ies: babies।'),
        q('mcq', 1, 'number.irregular_plural', { prompt: { bn: '"child"-এর বহুবচন কোনটি?' }, options: ['childs', 'children', 'childrens'], answer: 1, whyWrong: ['child অনিয়মিত — childs হয় না।', null, 'children-এ আর s লাগে না।'] }, 'child → children — বহুবচনের রূপ।'),
        q('mcq', 2, 'number.plural_ies_ves', { prompt: { bn: '"boy"-এর বহুবচন কোনটি?' }, options: ['boys', 'boies', 'boyes'], answer: 0, whyWrong: [null, 'স্বর (o) + y — y বদলায় না।', 'শুধু s জোড়ে।'] }, 'স্বর + y → শুধু s: boys।'),
        q('mcq', 2, 'number.plural_ies_ves', { prompt: { bn: '"knife"-এর বহুবচন কোনটি?' }, options: ['knifes', 'knives', 'knifs'], answer: 1, whyWrong: ['knife-এ fe → ves।', null, 'e বাদ দিয়ে s হয় না।'] }, 'knife → knives — বহুবচনের রূপ।'),
        q('mcq', 2, 'number.irregular_plural', { prompt: { bn: '"tooth"-এর বহুবচন কোনটি?' }, options: ['tooths', 'teeth', 'teeths'], answer: 1, whyWrong: ['tooth অনিয়মিত।', null, 'teeth নিজেই বহুবচন — s লাগে না।'] }, 'tooth → teeth — বহুবচনের রূপ।'),
        q('mcq', 3, 'number.irregular_plural', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['We saw many sheeps.', 'We saw many sheep.', 'We saw many sheepes.'], answer: 1, whyWrong: ['sheep-এর বহুবচনে s নেই।', null, 'sheepes বলে শব্দ নেই।'] }, 'sheep — একবচন-বহুবচন একই।'),
        q('mcq', 3, 'number.plural_ies_ves', { prompt: { bn: 'কোন বহুবচনটি ভুল?' }, options: ['leaves', 'roofs', 'wifes'], answer: 2, whyWrong: ['leaf → leaves ঠিক।', 'roof → roofs ঠিক (ব্যতিক্রম)।', null] }, 'wife → wives; wifes ভুল।'),
        q('fill', 1, 'number.irregular_plural', { prompt: { en: 'Two ___ are standing at the gate.', bn: 'man-এর বহুবচন লেখো।' }, accept: ['men'], options: ['men', 'mans', 'mens'] }, 'man → men — বহুবচনের রূপ।'),
        q('fill', 2, 'number.plural_ies_ves', { prompt: { en: 'Kolkata and Mumbai are big ___.', bn: 'city-র বহুবচন লেখো।' }, accept: ['cities'] }, 'ব্যঞ্জন + y → ies: cities।'),
        q('error', 2, 'number.irregular_plural', { prompt: TAP, segments: ['The childrens', 'are playing', 'in the park.'], wrong: 0, fix: 'The children' }, 'children নিজেই বহুবচন।'),
        q('error', 3, 'number.plural_ies_ves', { prompt: TAP, segments: ['The ladys', 'of the village', 'met the BDO.'], wrong: 0, fix: 'The ladies' }, 'lady → ladies — বহুবচনের রূপ।'),
        q('correct', 2, 'number.irregular_plural', { prompt: { en: 'My foots are cold.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My feet are cold.'] }, 'foot → feet — বহুবচনের রূপ।'),
        q('translate', 3, 'number.irregular_plural', { prompt: { bn: 'অনেক মানুষ এসেছিল।' }, accept: ['Many people came.', 'A lot of people came.', 'Lots of people came.'] }, 'person → people — বহুবচনের রূপ।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Uncountable nouns', bn: 'যে বিশেষ্য গোনা যায় না' },
      minutes: 12,
      concepts: ['number.uncountable'],
      learn: 'কিছু বিশেষ্য গোনা যায় না — **water, milk, rice, information, advice, furniture, luggage, news**। এদের **বহুবচন হয় না**, আগে **a / an** বসে না, আর সঙ্গে **is** (are নয়)। এই পাঠে এগুলো চিনব।',
      why: 'বাংলায় "অনেক তথ্য", "কিছু পরামর্শ", "আসবাবগুলো" — সব স্বাভাবিক। তাই আমরা লিখে ফেলি **informations, advices, furnitures, luggages** — যা ইংরেজিতে ভুল। পরীক্ষার error spotting-এ এই শব্দগুলো প্রায় প্রতিবারই আসে।',
      concept: `"দুটো আপেল" — আপেল গোনা যায় (countable)।
"দুটো জল" — বলা যায় না; বলি "দুই গ্লাস জল"। জল গোনা যায় না (uncountable)।

ইংরেজিতেও: two apples ঠিক, কিন্তু "two waters" নয় — **two glasses of water**।

গোলমাল হয় এমন শব্দে যেগুলো বাংলায় গোনা যায় বলে মনে হয়, কিন্তু ইংরেজিতে uncountable — **information, advice, furniture, luggage, news**।`,
      explain: `**Uncountable বিশেষ্য:**

| ধরন | উদাহরণ |
|---|---|
| তরল, গুঁড়ো, শস্য | water, milk, oil, rice, sugar, salt |
| বস্তু | gold, paper (কাগজ অর্থে), bread |
| ভাব | information, advice, knowledge, honesty, help |
| দল-বাচক | furniture, luggage, baggage, equipment |
| অন্যান্য | news, homework, traffic, money |

**তিন নিয়ম:**

1. **বহুবচন নেই:** ✗ informations, advices, furnitures → ✓ information, advice, furniture
2. **a / an বসে না:** ✗ an advice → ✓ **a piece of** advice / some advice
3. **একবচনের ক্রিয়া:** The news **is** good. Your luggage **is** heavy.

**গুনতে হলে "পাত্র" বা "অংশ" লাগাও:**

a glass of **water**, a cup of **tea**, a kilo of **rice**, a piece of **advice**, a piece of **furniture**, a bag of **sugar**

**মনে রাখো:** news দেখতে s-যুক্ত, কিন্তু একবচন: **The news is true.**

**কীভাবে চিনবে:** নিজেকে প্রশ্ন করো — "এক, দুই, তিন করে কি গোনা যায়?" চেয়ার গোনা যায়, কিন্তু "আসবাব" একটা দলের নাম — তার মধ্যে চেয়ার, টেবিল, খাট সব আছে। তাই furniture গোনা যায় না, কিন্তু chairs গোনা যায়। একইভাবে ব্যাগ গোনা যায় (two bags), কিন্তু সব মালপত্র মিলে luggage — গোনা যায় না। বাংলায় "গুলো" লাগালেও ইংরেজিতে এরা একবচনেই থাকে।`,
      rules: [
        { formula: 'uncountable: no plural · no a/an · singular verb', note: 'information, advice, furniture — বহুবচন হয় না, a/an বসে না, সঙ্গে is।' },
        { formula: 'a piece of / a glass of / a kilo of + uncountable', note: 'গুনতে হলে পাত্র বা অংশের শব্দ লাগাও।' },
      ],
      examples: [
        ex('আমাকে এক গ্লাস জল দাও।', 'Give me a glass of water.', 'water গোনা যায় না — a glass of।'),
        ex('তোমার পরামর্শের জন্য ধন্যবাদ।', 'Thanks for your advice.', 'advice — বহুবচন হয় না।'),
        ex('খবরটা ভালো।', 'The news is good.', 'news — একবচন, তাই is।'),
        ex('আমার মালপত্র ভারী।', 'My luggage is heavy.', 'luggage — একবচন।'),
        ex('আমার কিছু তথ্য দরকার।', 'I need some information.', 'information — s হয় না।'),
        ex('ঘরে নতুন আসবাব আছে।', 'There is new furniture in the room.', 'furniture — is, বহুবচন নয়।'),
      ],
      translate: [
        { bn: 'আমাকে কিছু পরামর্শ দাও।', en: 'Give me some advice.', note: 'advice — s ছাড়া।' },
        { bn: 'খবরটা সত্যি।', en: 'The news is true.', note: 'news একবচন — is।' },
        { bn: 'আমাদের এক কেজি চাল দরকার।', en: 'We need a kilo of rice.' },
        { bn: 'আসবাবগুলো পুরোনো।', en: 'The furniture is old.', note: 'বাংলায় "গুলো", কিন্তু ইংরেজিতে furniture একবচন।' },
      ],
      rightWrong: [
        { wrong: 'He gave me many informations.', right: 'He gave me a lot of information.', why: 'information গোনা যায় না — বহুবচন নেই, many নয়।' },
        { wrong: 'She gave me an advice.', right: 'She gave me a piece of advice.', why: 'advice-এর আগে a/an বসে না — a piece of।' },
        { wrong: 'The news are good.', right: 'The news is good.', why: 'news একবচন — is।' },
      ],
      mistakes: [
        { title: 'Uncountable শব্দে s জোড়া', body: '**informations, advices, furnitures, luggages, homeworks** — সব ভুল। এরা সবসময় s ছাড়া।' },
        { title: 'news-কে বহুবচন ভাবা', body: 'news-এর শেষে s দেখে **"The news are"** লেখা হয়। ঠিক: **The news is good.**' },
      ],
      realLife: 'ট্রেনে ঘোষণা: **"Passengers are requested not to leave their luggage unattended."** অফিসে: **"Please send me the information by email."** ডাক্তারের কাছে: **"Thank you for your advice."**',
      revision: [
        'water, rice, information, advice, furniture, luggage, news — গোনা যায় না।',
        'এদের বহুবচন নেই, আগে a/an বসে না, সঙ্গে একবচনের ক্রিয়া (is)।',
        'গুনতে হলে: a glass of water, a piece of advice, a kilo of rice।',
        'news দেখতে বহুবচন, কিন্তু একবচন — The news is good।',
      ],
      items: [
        q('mcq', 1, 'number.uncountable', { prompt: { bn: 'কোন শব্দটি গোনা যায় না (uncountable)?' }, options: ['apple', 'water', 'chair'], answer: 1, whyWrong: ['apple গোনা যায় — two apples।', null, 'chair গোনা যায় — two chairs।'] }, 'water গোনা যায় না — a glass of water।'),
        q('mcq', 1, 'number.uncountable', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['some informations', 'some information', 'an information'], answer: 1, whyWrong: ['information-এর বহুবচন নেই।', null, 'information-এর আগে an বসে না।'] }, 'information — s নেই, a/an নেই।'),
        q('mcq', 2, 'number.uncountable', { prompt: { en: 'The news ___ good.', bn: 'ঠিক শব্দটি বাছো।' }, options: ['is', 'are', 'am'], answer: 0, whyWrong: [null, 'news একবচন — are নয়।', 'am শুধু I-এর সঙ্গে।'] }, 'news একবচন — is।'),
        q('mcq', 2, 'number.uncountable', { prompt: { bn: '"একটা পরামর্শ" — ঠিক ইংরেজি কোনটি?' }, options: ['an advice', 'a piece of advice', 'one advices'], answer: 1, whyWrong: ['advice-এর আগে an বসে না।', null, 'advice-এর বহুবচন নেই।'] }, 'একটা পরামর্শ = a piece of advice।'),
        q('mcq', 3, 'number.uncountable', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['My luggages are heavy.', 'My luggage is heavy.', 'My luggage are heavy.'], answer: 1, whyWrong: ['luggage-এর বহুবচন নেই।', null, 'luggage একবচন — is।'] }, 'luggage — s নেই, ক্রিয়া is।'),
        q('fill', 1, 'number.uncountable', { prompt: { en: 'Give me a glass of ___.', bn: '"আমাকে এক গ্লাস জল দাও।"' }, accept: ['water'] }, 'a glass of water — water-এ s নেই।'),
        q('fill', 2, 'number.uncountable', { prompt: { en: 'The furniture in this room ___ new.', bn: 'is না are?' }, accept: ['is'], options: ['is', 'are'] }, 'furniture একবচন — is।'),
        q('fill', 3, 'number.uncountable', { prompt: { en: 'Let me give you a ___ of advice.', bn: '"তোমাকে একটা পরামর্শ দিই।"' }, accept: ['piece'], options: ['piece', 'glass', 'kilo'] }, 'একটা পরামর্শ = a piece of advice।'),
        q('error', 2, 'number.uncountable', { prompt: TAP, segments: ['He gave me', 'many useful informations', 'about the exam.'], wrong: 1, fix: 'a lot of useful information' }, 'information-এর বহুবচন নেই; many-ও বসে না।'),
        q('error', 3, 'number.uncountable', { prompt: TAP, segments: ['We bought', 'new furnitures', 'for the office.'], wrong: 1, fix: 'new furniture' }, 'furniture-এর বহুবচন নেই।'),
        q('correct', 2, 'number.uncountable', { prompt: { en: 'The news are true.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The news is true.'] }, 'news একবচন — is।'),
        q('translate', 2, 'number.uncountable', { prompt: { bn: 'আমাকে কিছু পরামর্শ দাও।' }, accept: ['Give me some advice.', 'Please give me some advice.'] }, 'advice — s ছাড়া; some advice।'),
        q('translate', 3, 'number.uncountable', { prompt: { bn: 'আসবাবগুলো পুরোনো।' }, accept: ['The furniture is old.'] }, 'furniture একবচন — is, যদিও বাংলায় "গুলো"।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Plural after numbers', bn: 'সংখ্যার পরে বহুবচন' },
      minutes: 10,
      concepts: ['number.plural_after_number'],
      learn: 'বাংলায় "দুটো **বই**", "পাঁচজন **ছাত্র**" — সংখ্যার পরে বিশেষ্য বদলায় না। ইংরেজিতে **one**-এর পরে একবচন, কিন্তু **two, three, many**-র পরে বহুবচন: **two books, five students**। আর সংখ্যা যখন বিশেষণের কাজ করে: **a five-rupee note**।',
      why: 'বাংলার অভ্যাসে **"two book", "ten student", "many tree"** লেখা — বাঙালি শিক্ষার্থীদের সবচেয়ে চেনা ভুল। আবার উল্টো ভুলও হয়: **"a ten-years-old boy"**। দুটোই পরীক্ষায় প্রায়ই আসে।',
      concept: `বাংলা: "দুটো বই" — "টো" বহুবচন বোঝাচ্ছে, "বই" শব্দটা বদলায়নি।
ইংরেজি: "two **books**" — সংখ্যা থাকলেও বিশেষ্যে **s** লাগবেই।

মনে রাখো: ইংরেজিতে সংখ্যা আর বিশেষ্য — **দুটোই** বহুবচন বোঝায়।`,
      explain: `**নিয়ম ১ — one-এর পরে একবচন, বাকি সংখ্যার পরে বহুবচন:**

one book, **two books**, **ten students**, **hundred rupees**

**নিয়ম ২ — many, several, a few, these, those, all-এর পরেও বহুবচন:**

**many** trees, **a few** friends, **these** pens, **several** days

**নিয়ম ৩ — "one of"-এর পরে বহুবচন বিশেষ্য:**

**one of my friends** (আমার বন্ধুদের মধ্যে একজন) — ✗ one of my friend

**নিয়ম ৪ — সংখ্যা + বিশেষ্য যখন অন্য বিশেষ্যের আগে বিশেষণ, তখন একবচন আর হাইফেন:**

| বিশেষণ হিসেবে | সাধারণ বাক্যে |
|---|---|
| a **five-rupee** note | It costs five **rupees**. |
| a **ten-year-old** boy | He is ten **years** old. |
| a **two-day** holiday | The holiday is for two **days**. |

**ক্রিয়াও বদলায়:** একবচনে **is**, বহুবচনে **are** — There **is** one book. There **are** two books.

**বাংলা থেকে অনুবাদের সময়:** বাংলায় "টা, টো, টি, জন, খানা" — এই চিহ্নগুলো ইংরেজিতে অনুবাদ হয় না; তার বদলে বিশেষ্যের শেষে s বসে। "পাঁচজন ছাত্র" = five students, "দুখানা চিঠি" = two letters। সংখ্যা দেখলেই নিজেকে মনে করাও — বিশেষ্যে s লাগবে, আর ক্রিয়া হবে বহুবচনের (are, were)। অনিয়মিত শব্দ হলে আগের পাঠের তালিকা মনে করো: two men, three children।`,
      rules: [
        { formula: 'one + singular · two / many / several + plural', note: 'one-এর পরে একবচন, বাকি সংখ্যা ও many-র পরে বহুবচন।' },
        { formula: 'one of + plural noun', note: 'one of my friends — friends বহুবচন।' },
        { formula: 'number-noun before a noun = singular + hyphen', note: 'a five-rupee note, a ten-year-old boy — এখানে s নেই।' },
      ],
      examples: [
        ex('আমার দুটো ভাই আছে।', 'I have two brothers.', 'two-র পরে brothers।'),
        ex('ক্লাসে চল্লিশজন ছাত্র।', 'There are forty students in the class.', 'forty-র পরে students, আর are।'),
        ex('সে আমার বন্ধুদের মধ্যে একজন।', 'He is one of my friends.', 'one of-এর পরে বহুবচন।'),
        ex('একটা পাঁচ টাকার নোট', 'a five-rupee note', 'বিশেষণ হিসেবে — rupee একবচন, হাইফেন।'),
        ex('এর দাম পাঁচ টাকা।', 'It costs five rupees.', 'সাধারণ বাক্যে — rupees বহুবচন।'),
        ex('দশ বছরের একটা ছেলে', 'a ten-year-old boy', 'year একবচন, হাইফেন দিয়ে।'),
      ],
      translate: [
        { bn: 'আমার তিনটে বই আছে।', en: 'I have three books.', note: 'three-র পরে books।' },
        { bn: 'রাস্তায় অনেক গাছ।', en: 'There are many trees on the road.', note: 'many-র পরে trees।' },
        { bn: 'সে আমার প্রিয় শিক্ষকদের একজন।', en: 'She is one of my favourite teachers.' },
        { bn: 'আমার ভাইয়ের বয়স দশ বছর।', en: 'My brother is ten years old.', note: 'সাধারণ বাক্যে years।' },
      ],
      rightWrong: [
        { wrong: 'I have two brother.', right: 'I have two brothers.', why: 'two-র পরে বহুবচন — brothers।' },
        { wrong: 'He is one of my best friend.', right: 'He is one of my best friends.', why: 'one of-এর পরে বহুবচন।' },
        { wrong: 'He is a ten-years-old boy.', right: 'He is a ten-year-old boy.', why: 'বিশেষণ হিসেবে year একবচন, s নেই।' },
      ],
      mistakes: [
        { title: 'সংখ্যার পরে একবচন রাখা', body: 'বাংলার "দুটো বই" থেকে **"two book"** — ভুল। ইংরেজিতে সংখ্যার পরে s: **two books, five pens**।' },
        { title: 'বিশেষণ-সংখ্যায় s জোড়া', body: '**a ten-years-old boy, a five-rupees note** — ভুল। বিশেষ্যের আগে বিশেষণ হলে একবচন: **a ten-year-old boy, a five-rupee note**।' },
      ],
      realLife: 'টিকিট কাউন্টারে: **"Two tickets to Howrah, please."** দোকানে: **"Give me three kilos of rice."** ফর্মে: **"Number of family members: four"** — সংখ্যার পরে বহুবচন রোজ লাগে।',
      revision: [
        'one-এর পরে একবচন; two, ten, many, several-এর পরে বহুবচন।',
        'one of-এর পরে বহুবচন: one of my friends।',
        'বিশেষণ হলে একবচন + হাইফেন: a five-rupee note, a ten-year-old boy।',
      ],
      items: [
        q('mcq', 1, 'number.plural_after_number', { prompt: { bn: '"দুটো বই" — ঠিক ইংরেজি কোনটি?' }, options: ['two book', 'two books', 'two bookes'], answer: 1, whyWrong: ['two-র পরে বহুবচন লাগবে।', null, 'book-এ শুধু s।'] }, 'two-র পরে বহুবচন: two books।'),
        q('mcq', 1, 'number.plural_after_number', { prompt: { en: 'I have one ___.', bn: 'ঠিক শব্দটি বাছো।' }, options: ['sister', 'sisters', 'sisteres'], answer: 0, whyWrong: [null, 'one-এর পরে একবচন।', 'এমন কোনো শব্দ নেই, আর one-এর পরে একবচন।'] }, 'one-এর পরে একবচন: one sister।'),
        q('mcq', 2, 'number.plural_after_number', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['one of my friend', 'one of my friends', 'one of my friendes'], answer: 1, whyWrong: ['one of-এর পরে বহুবচন।', null, 'friend-এ শুধু s।'] }, 'one of + বহুবচন: one of my friends।'),
        q('mcq', 2, 'number.plural_after_number', { prompt: { bn: '"একটা দশ টাকার নোট" — ঠিক ইংরেজি কোনটি?' }, options: ['a ten-rupees note', 'a ten-rupee note', 'a ten rupees note'], answer: 1, whyWrong: ['বিশেষণ হিসেবে rupee একবচন।', null, 'হাইফেন আর একবচন দুটোই লাগবে।'] }, 'বিশেষণ — একবচন + হাইফেন: a ten-rupee note।'),
        q('mcq', 3, 'number.plural_after_number', { prompt: { bn: 'কোন জোড়াটি পুরোপুরি ঠিক?' }, options: ['He is ten years old. / a ten-year-old boy', 'He is ten year old. / a ten-years-old boy', 'He is ten years old. / a ten-years-old boy'], answer: 0, whyWrong: [null, 'দুটোই উল্টো।', 'বিশেষণে year একবচন।'] }, 'সাধারণ বাক্যে years; বিশেষণে year।'),
        q('fill', 1, 'number.plural_after_number', { prompt: { en: 'There are five ___ in the room.', bn: 'chair-এর ঠিক রূপ লেখো।' }, accept: ['chairs'] }, 'five-এর পরে বহুবচন: chairs।'),
        q('fill', 2, 'number.plural_after_number', { prompt: { en: 'Many ___ came to the meeting.', bn: 'farmer-এর ঠিক রূপ লেখো।' }, accept: ['farmers'] }, 'many-র পরে বহুবচন: farmers।'),
        q('error', 1, 'number.plural_after_number', { prompt: TAP, segments: ['I have', 'two brother', 'and one sister.'], wrong: 1, fix: 'two brothers' }, 'two-র পরে বহুবচন।'),
        q('error', 2, 'number.plural_after_number', { prompt: TAP, segments: ['Rahul is', 'one of my', 'best friend.'], wrong: 2, fix: 'best friends.' }, 'one of-এর পরে বহুবচন।'),
        q('error', 3, 'number.plural_after_number', { prompt: TAP, segments: ['She has', 'a five-years-old', 'daughter.'], wrong: 1, fix: 'a five-year-old' }, 'বিশেষণে year একবচন।'),
        q('correct', 2, 'number.plural_after_number', { prompt: { en: 'There are forty student in our class.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['There are forty students in our class.', 'There are 40 students in our class.'] }, 'forty-র পরে students।'),
        q('translate', 2, 'number.plural_after_number', { prompt: { bn: 'আমার তিনটে বই আছে।' }, accept: ['I have three books.', 'I have 3 books.', 'I\'ve got three books.'] }, 'three-র পরে books।'),
        q('build', 3, 'number.plural_after_number', { prompt: { bn: 'এই শব্দগুলো দিয়ে বাক্য লেখো: teachers / is / she / of / one / my' }, accept: ['She is one of my teachers.'] }, 'one of-এর পরে বহুবচন teachers।'),
      ],
    }),
  ],
};
