'use strict';

/**
 * L5-04 One-word Substitution. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: one word for a phrase — words for people (philanthropist, atheist, polyglot), places (aviary, apiary,
 * mint, hangar), actions and qualities (abdicate, extempore, incorrigible, posthumous, homicide), and a method that
 * uses word roots (-phile, mis-, -cide, -logy, omni-) to crack unfamiliar ones.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });

function part(n, body) {
  const id = `L5-04-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-04',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'এক কথায় প্রকাশ (one-word substitution): মানুষের জন্য শব্দ (philanthropist, atheist, polyglot), জায়গার জন্য শব্দ (aviary, apiary, mint, hangar), কাজ আর গুণের জন্য শব্দ (abdicate, extempore, incorrigible, homicide), আর শব্দমূল দিয়ে অচেনা প্রশ্ন সমাধানের পদ্ধতি।',
    en: 'One-word substitution: words for people, places, actions and qualities, and a word-root method.',
  },
  prerequisites: ['L0-03', 'L5-02'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Words for people', bn: 'মানুষের জন্য এক শব্দ' },
      minutes: 14,
      concepts: ['ows.people'],
      learn: '"যে মানুষ …" — এমন বর্ণনার জন্য ইংরেজিতে প্রায়ই একটা শব্দ থাকে: **one who does not believe in God** = **atheist**; **one who loves mankind** = **philanthropist**; **one who knows many languages** = **polyglot**; **one who is new to a job** = **novice**। পরীক্ষায় একটা phrase দেওয়া থাকে, চারটে বিকল্প থেকে ঠিক শব্দটা বাছতে হয়।',
      why: 'SSC, রেল, WBCS, ব্যাংক — one-word substitution-এর ২ থেকে ৫টা প্রশ্ন প্রায় নিশ্চিত থাকে। মানুষের শব্দগুলো সবচেয়ে বেশি আসে, আর এদের অনেকগুলো একই শব্দমূল দিয়ে তৈরি (phil-, mis-, -ist), তাই কয়েকটা মূল জানলেই অনেক শব্দ চেনা যায়। প্রবন্ধ আর অনুচ্ছেদ লেখাতেও এক শব্দে বলতে পারলে লেখা সংক্ষিপ্ত আর পরিষ্কার হয়।',
      concept: `**বিশ্বাস আর মনোভাব**
| বর্ণনা | শব্দ |
|---|---|
| ঈশ্বরে বিশ্বাস করে না | atheist |
| ঈশ্বরে বিশ্বাস করে | theist |
| মানবজাতিকে ভালোবাসে, দান করে | philanthropist |
| মানবজাতিকে ঘৃণা করে | misanthrope |
| নারীদের ঘৃণা করে | misogynist |
| সবসময় ভালো দিক দেখে | optimist |
| নিজের কথাই ভাবে | egoist |
| মুখে এক, মনে আর এক | hypocrite |

**কাজ আর দক্ষতা**
| বর্ণনা | শব্দ |
|---|---|
| অনেক ভাষা জানে | polyglot |
| দুটো ভাষা জানে | bilingual |
| কাজে নতুন | novice / beginner |
| দীর্ঘ অভিজ্ঞ | veteran |
| শখে কাজ করে, পেশায় নয় | amateur |
| ডাকটিকিট জমায় | philatelist |
| মুদ্রা জমায় | numismatist |
| বই ভালোবাসে | bibliophile |
| ভুয়ো ডাক্তার | quack |
| ধার শোধ করতে পারে না | insolvent / bankrupt |`,
      explain: `**খাওয়ার অভ্যাসে:**
| বর্ণনা | শব্দ |
|---|---|
| মাংস খায় | carnivore (carnivorous — বিশেষণ) |
| উদ্ভিদ খায় | herbivore |
| সব খায় | omnivore |
| নিরামিষাশী | vegetarian |

**সম্পর্ক আর অবস্থা:**
| বর্ণনা | শব্দ |
|---|---|
| বাবা-মা নেই | orphan |
| স্বামী মারা গেছেন | widow |
| স্ত্রী মারা গেছেন | widower |
| একই সময়ের মানুষ | contemporary |
| দেশ ছেড়ে অন্য দেশে যায় | emigrant |
| অন্য দেশ থেকে এসে থাকে | immigrant |
| অন্যের লেখা নিজের বলে চালায় | plagiarist |
| শিল্প বা খাবারের সমঝদার | connoisseur |

**emigrant বনাম immigrant:**
- **e-** = বাইরে: He **emigrated from** India. (ভারত ছেড়ে গেল)
- **im-** = ভেতরে: He **immigrated to** Canada. (কানাডায় এল)
- একই মানুষ ভারতের চোখে emigrant, কানাডার চোখে immigrant।

এই শব্দগুলো শেখার সময় চেনা মানুষের সঙ্গে জুড়ে নাও — কোন আত্মীয় ডাকটিকিট জমান (philatelist), কোন শিক্ষক তিনটে ভাষা জানেন (polyglot)। নিজের জীবনের সঙ্গে জোড়া শব্দ সহজে ভোলা যায় না।

**মনে রাখার উপায়:** "phil- = ভালোবাসা, mis- = ঘৃণা, a- = না, poly- = অনেক।"

**পরীক্ষার ফাঁদ:** "one who is new to a profession" — "amateur" নয় (amateur = শখের); ঠিক উত্তর **novice।**`,
      rules: [
        { formula: 'phil- (love) · mis- (hate) · a- (not) · poly- (many) · -ist (person)', note: 'শব্দমূল দেখে মানুষের শব্দ চেনো।' },
        { formula: 'novice (new) · amateur (hobby) · veteran (experienced)', note: 'কাছাকাছি শব্দের পার্থক্য।' },
      ],
      examples: [
        ex('যিনি ঈশ্বরে বিশ্বাস করেন না', 'atheist', 'a- = না, theos = ঈশ্বর।'),
        ex('যিনি মানুষের কল্যাণে দান করেন', 'philanthropist', 'phil- = ভালোবাসা।'),
        ex('যিনি অনেক ভাষা জানেন', 'polyglot', 'poly- = অনেক।'),
        ex('যিনি ডাকটিকিট জমান', 'philatelist', 'ডাকটিকিট সংগ্রাহক।'),
        ex('যার স্ত্রী মারা গেছেন', 'widower', 'স্বামী মারা গেলে — widow।'),
        ex('যে সব কিছু খায়', 'omnivore', 'omni- = সব।'),
      ],
      translate: [
        { bn: 'তিনি একজন বড় দানবীর।', en: 'He is a great philanthropist.', note: 'philanthropist — মনে রাখো।' },
        { bn: 'আমার দাদু ডাকটিকিট জমান।', en: 'My grandfather is a philatelist.', note: 'philatelist — মনে রাখো।' },
        { bn: 'তিনি একজন বহুভাষাবিদ।', en: 'She is a polyglot.' },
        { bn: 'ছেলেটি অনাথ।', en: 'The boy is an orphan.' },
      ],
      rightWrong: [
        { wrong: 'one who is new to a job = amateur', right: 'one who is new to a job = novice', why: 'amateur — শখের কর্মী।' },
        { wrong: 'a man whose wife is dead = widow', right: 'a man whose wife is dead = widower', why: 'widow — স্বামী মৃত নারী।' },
        { wrong: 'one who comes into a country to live = emigrant', right: 'one who comes into a country to live = immigrant', why: 'im- = ভেতরে।' },
      ],
      mistakes: [
        { title: 'philanthropist আর philatelist গুলিয়ে ফেলা', body: '**philanthropist** — দানবীর; **philatelist** — ডাকটিকিট সংগ্রাহক।' },
        { title: 'misanthrope আর misogynist', body: '**misanthrope** — সব মানুষকে ঘৃণা করে; **misogynist** — শুধু নারীদের।' },
      ],
      realLife: 'জীবনী লেখায়: **"Ishwar Chandra Vidyasagar was a great philanthropist. He was not a novice in social work but a veteran reformer, and a contemporary of many great Bengalis."**',
      revision: [
        'atheist, theist, philanthropist, misanthrope, misogynist — মনে রাখো।',
        'polyglot, bilingual, novice, veteran, amateur — মনে রাখো।',
        'philatelist, numismatist, bibliophile, quack, insolvent — মনে রাখো।',
        'orphan, widow / widower, emigrant / immigrant, contemporary — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'ows.people', { prompt: { en: 'One who does not believe in God', bn: 'এক শব্দ বাছো।' }, options: ['theist', 'atheist', 'pessimist'], answer: 1, whyWrong: ['theist — বিশ্বাসী।', null, 'pessimist — নিরাশাবাদী।'] }, 'atheist — এই নিয়ম।'),
        q('mcq', 1, 'ows.people', { prompt: { en: 'One who knows many languages', bn: 'এক শব্দ বাছো।' }, options: ['polyglot', 'translator', 'bilingual'], answer: 0, whyWrong: [null, 'translator এক ভাষার লেখা অন্য ভাষায় অনুবাদ করেন।', 'bilingual মানে দুটো ভাষা জানেন।'] }, 'poly = অনেক, glot = ভাষা: যিনি অনেক ভাষা জানেন তিনি polyglot। He is a polyglot; he speaks six languages.'),
        q('mcq', 2, 'ows.people', { prompt: { en: 'One who collects postage stamps', bn: 'এক শব্দ বাছো।' }, options: ['numismatist', 'philatelist', 'philanthropist'], answer: 1, whyWrong: ['numismatist — মুদ্রা।', null, 'philanthropist — দানবীর।'] }, 'philatelist — এই নিয়ম।'),
        q('mcq', 2, 'ows.people', { prompt: { en: 'One who is new to a profession', bn: 'এক শব্দ বাছো।' }, options: ['amateur', 'novice', 'veteran'], answer: 1, whyWrong: ['amateur — শখের।', null, 'veteran — অভিজ্ঞ।'] }, 'novice — এই নিয়ম।'),
        q('mcq', 3, 'ows.people', { prompt: { en: 'One who hates mankind', bn: 'এক শব্দ বাছো।' }, options: ['misogynist', 'misanthrope', 'philanthropist'], answer: 1, whyWrong: ['misogynist — নারী-বিদ্বেষী।', null, 'philanthropist — বিপরীত।'] }, 'misanthrope — এই নিয়ম।'),
        q('mcq', 3, 'ows.people', { prompt: { en: 'One who is unable to pay his debts', bn: 'এক শব্দ বাছো।' }, options: ['insolvent', 'miser', 'debtor'], answer: 0, whyWrong: [null, 'miser — কৃপণ।', 'debtor — ঋণী, তবে শোধ করতে পারে।'] }, 'insolvent — এই নিয়ম।'),
        q('fill', 1, 'ows.people', { prompt: { en: 'A child whose parents are dead is an o_____.', bn: 'এক শব্দ লেখো।' }, accept: ['orphan'] }, 'orphan — এই নিয়ম।'),
        q('fill', 2, 'ows.people', { prompt: { en: 'A man whose wife is dead is a w_____.', bn: 'এক শব্দ লেখো।' }, accept: ['widower'] }, 'widower — এই নিয়ম।'),
        q('error', 2, 'ows.people', { prompt: { bn: 'কোন জোড়াটি ভুল?' }, segments: ['one who eats flesh — carnivore', 'one who collects coins — philatelist', 'one who loves books — bibliophile'], wrong: 1, fix: 'one who collects coins — numismatist' }, 'মুদ্রা — numismatist।'),
        q('error', 3, 'ows.people', { prompt: { bn: 'কোন জোড়াটি ভুল?' }, segments: ['a fake doctor — quack', 'one who settles in a new country — emigrant', 'one who pretends to be good — hypocrite'], wrong: 1, fix: 'one who settles in a new country — immigrant' }, 'ভেতরে আসা — immigrant।'),
        q('build', 2, 'ows.people', { prompt: { bn: 'শব্দগুলো দিয়ে বাক্য বানাও: "তিনি একজন বড় দানবীর।"' }, words: ['he', 'is', 'a great', 'philanthropist'], accept: ['He is a great philanthropist.'] }, 'philanthropist — এই নিয়ম।'),
        q('translate', 2, 'ows.people', { prompt: { bn: 'ছেলেটি অনাথ।' }, accept: ['The boy is an orphan.'] }, 'orphan — এই নিয়ম।'),
        q('translate', 3, 'ows.people', { prompt: { bn: 'আমার দাদু ডাকটিকিট জমান।' }, accept: ['My grandfather is a philatelist.', 'My grandfather collects stamps.', 'My grandfather collects postage stamps.', 'My grandfather is a stamp collector.'] }, 'philatelist — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Words for places', bn: 'জায়গার জন্য এক শব্দ' },
      minutes: 10,
      concepts: ['ows.places'],
      learn: '"যে জায়গায় … রাখা হয় / থাকে" — এমন বর্ণনার শব্দ: **aviary** (পাখি), **apiary** (মৌমাছি), **aquarium** (মাছ), **granary** (শস্য), **arsenal** (অস্ত্র), **mint** (মুদ্রা তৈরি), **hangar** (বিমান রাখার ঘর), **orphanage** (অনাথ আশ্রম), **monastery** (সন্ন্যাসী / ভিক্ষু), **observatory** (গ্রহ-নক্ষত্র পর্যবেক্ষণ), **cemetery** (কবরস্থান), **mortuary** (মৃতদেহ রাখার ঘর)। প্রাণীর বাসস্থান: **kennel** (কুকুর), **stable** (ঘোড়া), **sty** (শুয়োর), **den** (সিংহ), **hive** (মৌমাছি), **burrow** (খরগোশ)।',
      why: 'জায়গার শব্দগুলো পরীক্ষায় খুব নিয়মিত আসে, কারণ এদের অনেকগুলো দেখতে কাছাকাছি — aviary আর apiary, armoury আর arsenal, hangar আর hanger। একটা অক্ষরের পার্থক্যে অর্থ পুরো বদলে যায়, তাই এগুলো আলাদা করে মনে রাখা দরকার।',
      concept: `**কী রাখা হয়**
| জায়গা | কী থাকে |
|---|---|
| aviary | পাখি |
| apiary | মৌমাছি (মৌমাছি পালন) |
| aquarium | মাছ / জলজ প্রাণী |
| granary | শস্য |
| arsenal / armoury | অস্ত্র |
| mint | মুদ্রা তৈরি হয় |
| hangar | বিমান |
| archives | পুরোনো নথি |
| dormitory | অনেকের শোয়ার ঘর (হোস্টেলে) |

**কারা থাকে**
| জায়গা | কারা |
|---|---|
| orphanage | অনাথ শিশু |
| monastery | সন্ন্যাসী / বৌদ্ধ ভিক্ষু |
| convent / nunnery | সন্ন্যাসিনী |
| asylum | আশ্রয়প্রার্থী / মানসিক রোগী (পুরোনো অর্থে) |
| sanatorium | দীর্ঘ রোগে সেরে ওঠার জায়গা |

**মৃত্যুর সঙ্গে**
| জায়গা | অর্থ |
|---|---|
| cemetery / graveyard | কবরস্থান |
| mortuary | মৃতদেহ রাখার ঘর |`,
      explain: `**প্রাণীর বাসস্থান:**
| প্রাণী | বাসস্থান |
|---|---|
| কুকুর | kennel |
| ঘোড়া | stable |
| শুয়োর | sty |
| সিংহ | den |
| মৌমাছি | hive |
| খরগোশ | burrow |
| পাখি | nest |
| মাকড়সা | web |
| গরু | shed / byre |

**দেখতে কাছাকাছি — সাবধান:**
| শব্দ | অর্থ |
|---|---|
| aviary (avis = পাখি) | পাখির ঘর |
| apiary (apis = মৌমাছি) | মৌমাছির জায়গা |
| hangar | বিমানের ঘর |
| hanger | জামা ঝোলানোর হ্যাঙার |
| cemetery | কবরস্থান |
| symmetry | প্রতিসাম্য |

**ভারতের mint:** ভারতে মুদ্রা তৈরির কারখানা আছে মুম্বই, কলকাতা (আলিপুর), হায়দরাবাদ আর নয়ডায় — সাধারণ জ্ঞানেও এই তথ্য কাজে লাগে।

শব্দগুলো মনে রাখার একটা মজার উপায় — একটা কাল্পনিক শহর ভাবো, যেখানে প্রতিটা বাড়ির গায়ে এই নামগুলো লেখা: পাখির aviary, তার পাশে মৌমাছির apiary, ওদিকে বিমানের hangar। শহরটা মনে মনে ঘুরলে নামগুলো জায়গা ধরে মনে পড়বে।

**মনে রাখার উপায়:** "avi- = পাখি (aviation), api- = মৌমাছি; hangar-এ a — aeroplane।"

**পরীক্ষার ফাঁদ:** "a place where bees are kept" — "aviary" বাছা; ঠিক উত্তর **apiary।**`,
      rules: [
        { formula: 'aviary (birds) · apiary (bees) · aquarium (fish) · granary (grain) · arsenal (weapons)', note: 'কী রাখা হয়।' },
        { formula: 'kennel (dog) · stable (horse) · sty (pig) · den (lion) · hive (bee)', note: 'প্রাণীর বাসস্থান।' },
      ],
      examples: [
        ex('যেখানে পাখি রাখা হয়', 'aviary', 'avi- = পাখি।'),
        ex('যেখানে মৌমাছি পালন হয়', 'apiary', 'api- = মৌমাছি।'),
        ex('যেখানে মুদ্রা তৈরি হয়', 'mint', 'টাঁকশাল।'),
        ex('যেখানে বিমান রাখা হয়', 'hangar', 'hanger নয়।'),
        ex('যেখানে গ্রহ-নক্ষত্র দেখা হয়', 'observatory', 'মানমন্দির।'),
        ex('কুকুরের ঘর', 'kennel', 'প্রাণীর বাসস্থান।'),
      ],
      translate: [
        { bn: 'বিমানগুলো হ্যাঙারে রাখা আছে।', en: 'The aircraft are kept in the hangar.', note: 'hangar — বিমানের ঘর।' },
        { bn: 'কলকাতায় একটা টাঁকশাল আছে।', en: 'There is a mint in Kolkata.', note: 'mint — মুদ্রা তৈরি।' },
        { bn: 'চিড়িয়াখানায় একটা বড় পাখিঘর আছে।', en: 'There is a large aviary in the zoo.' },
        { bn: 'সে একটা অনাথ আশ্রমে বড় হয়েছে।', en: 'He grew up in an orphanage.' },
      ],
      rightWrong: [
        { wrong: 'a place where bees are kept = aviary', right: 'a place where bees are kept = apiary', why: 'aviary — পাখি।' },
        { wrong: 'a shed for aeroplanes = hanger', right: 'a shed for aeroplanes = hangar', why: 'hanger — জামার হ্যাঙার।' },
        { wrong: 'a place where dead bodies are kept = cemetery', right: 'a place where dead bodies are kept = mortuary', why: 'cemetery — কবরস্থান।' },
      ],
      mistakes: [
        { title: 'arsenal আর archives', body: '**arsenal** — অস্ত্রাগার; **archives** — পুরোনো নথির সংগ্রহশালা।' },
        { title: 'monastery আর convent', body: '**monastery** — সন্ন্যাসী; **convent / nunnery** — সন্ন্যাসিনী।' },
      ],
      realLife: 'ভ্রমণের বর্ণনায়: **"At the zoo we saw a huge aviary and an aquarium. Near the hills there was an old Buddhist monastery and an observatory. On the way back we passed an apiary where farmers sold fresh honey."**',
      revision: [
        'aviary — পাখি; apiary — মৌমাছি; aquarium — মাছ; granary — শস্য।',
        'arsenal — অস্ত্র; mint — মুদ্রা; hangar — বিমান; archives — নথি।',
        'orphanage, monastery, convent, observatory, cemetery, mortuary — মনে রাখো।',
        'kennel, stable, sty, den, hive, burrow — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'ows.places', { prompt: { en: 'A place where birds are kept', bn: 'এক শব্দ বাছো।' }, options: ['apiary', 'aviary', 'aquarium'], answer: 1, whyWrong: ['apiary — মৌমাছি।', null, 'aquarium — মাছ।'] }, 'aviary — এই নিয়ম।'),
        q('mcq', 1, 'ows.places', { prompt: { en: 'A place where coins are made', bn: 'এক শব্দ বাছো।' }, options: ['mint', 'bank', 'treasury'], answer: 0, whyWrong: [null, 'bank — টাকা রাখা।', 'treasury — কোষাগার।'] }, 'mint — এই নিয়ম।'),
        q('mcq', 2, 'ows.places', { prompt: { en: 'A place where bees are kept', bn: 'এক শব্দ বাছো।' }, options: ['aviary', 'apiary', 'hive-house'], answer: 1, whyWrong: ['aviary — পাখি।', null, 'শব্দ নেই।'] }, 'apiary — এই নিয়ম।'),
        q('mcq', 2, 'ows.places', { prompt: { en: 'A shed for aeroplanes', bn: 'বানান দেখে বাছো।' }, options: ['hanger', 'hangar', 'garage'], answer: 1, whyWrong: ['hanger — জামার।', null, 'garage — গাড়ির।'] }, 'hangar — এই নিয়ম।'),
        q('mcq', 3, 'ows.places', { prompt: { en: 'A place where weapons are stored', bn: 'এক শব্দ বাছো।' }, options: ['archives', 'arsenal', 'granary'], answer: 1, whyWrong: ['archives — নথি।', null, 'granary — শস্য।'] }, 'arsenal — এই নিয়ম।'),
        q('mcq', 3, 'ows.places', { prompt: { en: 'A place where dead bodies are kept for identification', bn: 'এক শব্দ বাছো।' }, options: ['cemetery', 'mortuary', 'sanatorium'], answer: 1, whyWrong: ['cemetery — কবরস্থান।', null, 'sanatorium — রোগীর সেরে ওঠার জায়গা।'] }, 'mortuary — এই নিয়ম।'),
        q('fill', 1, 'ows.places', { prompt: { en: 'A home for a dog is a k_____.', bn: 'এক শব্দ লেখো।' }, accept: ['kennel'] }, 'kennel — এই নিয়ম।'),
        q('fill', 2, 'ows.places', { prompt: { en: 'A place where grain is stored is a g_____.', bn: 'এক শব্দ লেখো।' }, accept: ['granary'] }, 'granary — এই নিয়ম।'),
        q('error', 2, 'ows.places', { prompt: { bn: 'কোন জোড়াটি ভুল?' }, segments: ['horse — stable', 'lion — kennel', 'pig — sty'], wrong: 1, fix: 'lion — den' }, 'সিংহ — den।'),
        q('error', 3, 'ows.places', { prompt: { bn: 'কোন জোড়াটি ভুল?' }, segments: ['monks — monastery', 'stars and planets — observatory', 'old records — arsenal'], wrong: 2, fix: 'old records — archives' }, 'নথি — archives।'),
        q('build', 2, 'ows.places', { prompt: { bn: 'শব্দগুলো দিয়ে বাক্য বানাও: "সে একটা অনাথ আশ্রমে বড় হয়েছে।"' }, words: ['he', 'grew up', 'in', 'an orphanage'], accept: ['He grew up in an orphanage.'] }, 'orphanage — এই নিয়ম।'),
        q('translate', 2, 'ows.places', { prompt: { bn: 'কলকাতায় একটা টাঁকশাল আছে।' }, accept: ['There is a mint in Kolkata.', 'Kolkata has a mint.'] }, 'mint — এই নিয়ম।'),
        q('translate', 3, 'ows.places', { prompt: { bn: 'বিমানগুলো হ্যাঙারে রাখা আছে।' }, accept: ['The aircraft are kept in the hangar.', 'The planes are kept in the hangar.', 'The aeroplanes are kept in the hangar.', 'The aircraft are parked in the hangar.', 'The planes are in the hangar.', 'The airplanes are kept in the hangar.'] }, 'hangar — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Words for actions and qualities', bn: 'কাজ আর গুণের জন্য এক শব্দ' },
      minutes: 14,
      concepts: ['ows.actions_qualities'],
      learn: 'কাজ: **abdicate** (সিংহাসন ত্যাগ করা), **procrastinate** (কাজ ফেলে রাখা), **eradicate** (মূল থেকে উপড়ে ফেলা), **amputate** (অঙ্গ কেটে বাদ দেওয়া)। গুণ / অবস্থা: **extempore** (প্রস্তুতি ছাড়া বক্তৃতা), **unanimous** (সবাই একমত), **incorrigible** (শোধরানো যায় না), **inevitable** (এড়ানো যায় না), **infallible** (ভুল হয় না), **invincible** (হারানো যায় না), **posthumous** (মৃত্যুর পরে), **anonymous** (নাম জানা নেই), **contagious** (ছোঁয়াচে)। হত্যা: **homicide, suicide, regicide, genocide**।',
      why: 'কাজ আর গুণের শব্দগুলো শুধু one-word substitution নয় — reading comprehension, sentence completion আর খবরের কাগজেও প্রতিদিন আসে: "a unanimous decision", "an anonymous letter", "a posthumous award"। এদের বেশিরভাগ in-, un-, -cide, omni- জাতীয় মূল দিয়ে তৈরি, তাই মূল চিনলে অর্থও আন্দাজ করা যায়।',
      concept: `**"না" বোঝানো গুণ (in- / un- / -ible)**
| বর্ণনা | শব্দ |
|---|---|
| শোধরানো যায় না | incorrigible |
| এড়ানো যায় না | inevitable |
| কখনও ভুল হয় না | infallible |
| হারানো যায় না | invincible |
| পড়া যায় না | illegible |
| শোনা যায় না | inaudible |
| দেখা যায় না | invisible |
| খাওয়া যায় | edible (খাওয়া যায় না — inedible) |

**আরও গুণ**
| বর্ণনা | শব্দ |
|---|---|
| প্রস্তুতি ছাড়া (বক্তৃতা) | extempore |
| সবাই একমত | unanimous |
| মৃত্যুর পরে (পুরস্কার, বই) | posthumous |
| লেখকের নাম জানা নেই | anonymous |
| ছোঁয়ায় ছড়ায় | contagious |
| সব জানেন | omniscient |
| সর্বত্র আছেন | omnipresent |
| হুবহু, শব্দে শব্দে | verbatim |
| দুই অর্থ হয় | ambiguous |

**কাজ**
| বর্ণনা | শব্দ |
|---|---|
| সিংহাসন ত্যাগ | abdicate |
| কাজ ফেলে রাখা | procrastinate |
| মূল থেকে উপড়ে ফেলা | eradicate |
| অঙ্গ কেটে বাদ দেওয়া | amputate |`,
      explain: `**-cide = হত্যা:**
| শব্দ | কাকে হত্যা |
|---|---|
| homicide | মানুষ |
| suicide | নিজেকে |
| patricide | বাবাকে |
| matricide | মাকে |
| fratricide | ভাইকে |
| regicide | রাজাকে |
| infanticide | শিশুকে |
| genocide | একটা জাতি বা গোষ্ঠীকে |
| pesticide / insecticide | পোকামাকড় (ওষুধ) |

**লেখা আর জীবন:**
| বর্ণনা | শব্দ |
|---|---|
| নিজের লেখা নিজের জীবনী | autobiography |
| অন্যের লেখা জীবনী | biography |
| একজন স্বামী বা স্ত্রী থাকার প্রথা | monogamy |
| একাধিক স্ত্রী থাকার প্রথা | polygamy |

**রোগ:**
- **epidemic** — একটা অঞ্চলে অনেকের মধ্যে ছড়ায়।
- **pandemic** — সারা পৃথিবীতে ছড়ায়।
- **endemic** — একটা অঞ্চলে সবসময় থাকে।
- **contagious** — ছোঁয়ায় ছড়ায়; **infectious** — জীবাণু (জল, বাতাস) দিয়ে ছড়ায়।

**panacea** — সব রোগের ওষুধ / সব সমস্যার সমাধান: "Money is not a panacea for all problems."

খবরের কাগজে এই শব্দগুলো চোখে পড়লে দাগ দিয়ে রাখো — "The bill was passed unanimously", "an anonymous complaint"। বাস্তব বাক্যে দেখা শব্দ পরীক্ষার হলে সহজে মনে পড়ে।

**মনে রাখার উপায়:** "-cide = হত্যা, omni- = সব, in- + -ible = যা করা যায় না।"

**পরীক্ষার ফাঁদ:** "a speech made without preparation" — "unanimous" বা "verbatim" নয়; ঠিক উত্তর **extempore।**`,
      rules: [
        { formula: 'in- / un- + -ible / -able = cannot be …: incorrigible, invincible, illegible', note: '"যা করা যায় না"।' },
        { formula: '-cide (killing) · omni- (all) · auto- (self) · poly- (many)', note: 'শব্দমূল দেখে অর্থ।' },
      ],
      examples: [
        ex('সিদ্ধান্তটা সর্বসম্মত ছিল।', 'The decision was unanimous.', 'সবাই একমত।'),
        ex('সে প্রস্তুতি ছাড়া বক্তৃতা দিল।', 'He gave an extempore speech.', 'extempore — মনে রাখো।'),
        ex('মৃত্যু অনিবার্য।', 'Death is inevitable.', 'এড়ানো যায় না।'),
        ex('তিনি মরণোত্তর পুরস্কার পেয়েছিলেন।', 'He received a posthumous award.', 'মৃত্যুর পরে।'),
        ex('একটা বেনামি চিঠি এসেছে।', 'An anonymous letter has arrived.', 'নাম জানা নেই।'),
        ex('রাজা সিংহাসন ত্যাগ করলেন।', 'The king abdicated the throne.', 'abdicate — মনে রাখো।'),
      ],
      translate: [
        { bn: 'মৃত্যু অনিবার্য।', en: 'Death is inevitable.', note: 'inevitable — মনে রাখো।' },
        { bn: 'একটা বেনামি চিঠি এসেছে।', en: 'An anonymous letter has arrived.', note: 'anonymous — মনে রাখো।' },
        { bn: 'সিদ্ধান্তটা সর্বসম্মত ছিল।', en: 'The decision was unanimous.' },
        { bn: 'কাজ ফেলে রেখো না।', en: 'Do not procrastinate.' },
      ],
      rightWrong: [
        { wrong: 'a speech without preparation = verbatim', right: 'a speech without preparation = extempore', why: 'verbatim — হুবহু।' },
        { wrong: 'killing of a king = homicide', right: 'killing of a king = regicide', why: 'homicide — যে কোনো মানুষ হত্যা।' },
        { wrong: 'a disease spread all over the world = epidemic', right: 'a disease spread all over the world = pandemic', why: 'epidemic — একটা অঞ্চলে।' },
      ],
      mistakes: [
        { title: 'autobiography আর biography', body: '**autobiography** — নিজের লেখা নিজের জীবনী; **biography** — অন্যের লেখা।' },
        { title: 'contagious আর infectious', body: '**contagious** — ছোঁয়ায়; **infectious** — জীবাণু দিয়ে, বাতাস বা জলে।' },
      ],
      realLife: 'খবরে: **"The committee took a unanimous decision. The police received an anonymous complaint. The famous poet was given a posthumous award, and his autobiography will be published next month."**',
      revision: [
        'incorrigible, inevitable, infallible, invincible, illegible, inaudible — মনে রাখো।',
        'extempore, unanimous, posthumous, anonymous, verbatim, ambiguous — মনে রাখো।',
        'abdicate, procrastinate, eradicate, amputate — মনে রাখো।',
        '-cide: homicide, suicide, regicide, genocide; epidemic / pandemic — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'ows.actions_qualities', { prompt: { en: 'That which cannot be avoided', bn: 'এক শব্দ বাছো।' }, options: ['invincible', 'inevitable', 'invisible'], answer: 1, whyWrong: ['invincible — অপরাজেয়।', null, 'invisible — অদৃশ্য।'] }, 'inevitable — এই নিয়ম।'),
        q('mcq', 1, 'ows.actions_qualities', { prompt: { en: 'A speech made without preparation', bn: 'এক শব্দ বাছো।' }, options: ['extempore', 'verbatim', 'unanimous'], answer: 0, whyWrong: [null, 'verbatim — হুবহু।', 'unanimous — সর্বসম্মত।'] }, 'extempore — এই নিয়ম।'),
        q('mcq', 2, 'ows.actions_qualities', { prompt: { en: 'A letter written by an unknown person', bn: 'এক শব্দ বাছো।' }, options: ['anonymous', 'unanimous', 'posthumous'], answer: 0, whyWrong: [null, 'unanimous — সবাই একমত।', 'posthumous — মৃত্যুর পরে।'] }, 'anonymous — এই নিয়ম।'),
        q('mcq', 2, 'ows.actions_qualities', { prompt: { en: 'One who cannot be corrected', bn: 'এক শব্দ বাছো।' }, options: ['infallible', 'incorrigible', 'invincible'], answer: 1, whyWrong: ['infallible — ভুল হয় না।', null, 'invincible — অপরাজেয়।'] }, 'incorrigible — এই নিয়ম।'),
        q('mcq', 3, 'ows.actions_qualities', { prompt: { en: 'Killing of a king', bn: 'এক শব্দ বাছো।' }, options: ['homicide', 'regicide', 'genocide'], answer: 1, whyWrong: ['homicide — মানুষ হত্যা।', null, 'genocide — জাতি হত্যা।'] }, 'regicide — এই নিয়ম।'),
        q('mcq', 3, 'ows.actions_qualities', { prompt: { en: 'A disease that spreads all over the world', bn: 'এক শব্দ বাছো।' }, options: ['epidemic', 'pandemic', 'endemic'], answer: 1, whyWrong: ['epidemic — একটা অঞ্চলে।', null, 'endemic — সবসময় একটা অঞ্চলে।'] }, 'pandemic — এই নিয়ম।'),
        q('fill', 1, 'ows.actions_qualities', { prompt: { en: 'To give up a throne is to a_____.', bn: 'এক শব্দ লেখো।' }, accept: ['abdicate'] }, 'abdicate — এই নিয়ম।'),
        q('fill', 2, 'ows.actions_qualities', { prompt: { en: 'The life story of a person written by himself is an a_____.', bn: 'এক শব্দ লেখো।' }, accept: ['autobiography'] }, 'autobiography — এই নিয়ম।'),
        q('error', 2, 'ows.actions_qualities', { prompt: { bn: 'কোন জোড়াটি ভুল?' }, segments: ['that cannot be read — illegible', 'that cannot be heard — invisible', 'that can be eaten — edible'], wrong: 1, fix: 'that cannot be heard — inaudible' }, 'শোনা যায় না — inaudible।'),
        q('error', 3, 'ows.actions_qualities', { prompt: { bn: 'কোন জোড়াটি ভুল?' }, segments: ['to put off work — procrastinate', 'one who knows everything — omnipresent', 'word for word — verbatim'], wrong: 1, fix: 'one who knows everything — omniscient' }, 'সব জানেন — omniscient।'),
        q('correct', 2, 'ows.actions_qualities', { prompt: { en: 'He received an anonymous award.', bn: 'মৃত্যুর পরের পুরস্কার — ঠিক শব্দ বসিয়ে লেখো।' }, accept: ['He received a posthumous award.', 'He was given a posthumous award.'] }, 'মৃত্যুর পরে দেওয়া = posthumous; anonymous মানে নাম-না-জানা। He received a posthumous award. (posthumous-এর মধ্যেই "মৃত্যুর পরে" আছে, আবার after his death লাগে না।)'),
        q('translate', 2, 'ows.actions_qualities', { prompt: { bn: 'মৃত্যু অনিবার্য।' }, accept: ['Death is inevitable.', 'Death is unavoidable.'] }, 'inevitable — এই নিয়ম।'),
        q('translate', 3, 'ows.actions_qualities', { prompt: { bn: 'সিদ্ধান্তটা সর্বসম্মত ছিল।' }, accept: ['The decision was unanimous.', 'It was a unanimous decision.', 'The decision was taken unanimously.', 'The decision was made unanimously.'] }, 'unanimous — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Exam method for one-word substitution', bn: 'পরীক্ষায় এক কথায় প্রকাশ — পদ্ধতি' },
      minutes: 10,
      concepts: ['ows.exam_method'],
      learn: 'one-word substitution-এ অচেনা প্রশ্ন এলে **phrase-এর মূল শব্দ** খোঁজো আর তার **শব্দমূল** মেলাও: "one who **loves** …" → **phil- / -phile**; "one who **hates** …" → **mis-**; "**killing** of …" → **-cide**; "**study** of …" → **-logy**; "**fear** of …" → **-phobia**; "**rule** by …" → **-cracy**; "**all / every**" → **omni-**; "**self**" → **auto-**; "**cannot be** …" → **in- / un- … -ible / -able**। তারপর বিকল্পগুলোর শব্দমূল দেখে মিলিয়ে নাও।',
      why: 'one-word substitution-এর তালিকা হাজারখানেক শব্দের, সব মুখস্থ করা সম্ভব নয়। কিন্তু প্রায় সব শব্দ গ্রিক আর ল্যাটিন মূল দিয়ে তৈরি — ২০–২৫টা মূল জানলে অচেনা শব্দেরও অর্থ আন্দাজ করা যায়, আর ভুল বিকল্প বাদ দেওয়া যায়। এই পদ্ধতি synonym আর reading comprehension-এও কাজে লাগে।',
      concept: `**phrase-এর মূল শব্দ → শব্দমূল**

| phrase-এ | শব্দমূল | উদাহরণ |
|---|---|---|
| loves | phil- / -phile | bibliophile (বইপ্রেমী) |
| hates | mis- | misogynist |
| killing | -cide | fratricide |
| study of | -logy | ornithology (পাখিবিদ্যা) |
| fear of | -phobia | hydrophobia (জলাতঙ্ক) |
| rule by | -cracy | democracy, autocracy |
| all / every | omni- | omnivorous |
| self | auto- | autograph, autocracy |
| many | poly- | polygamy |
| one / alone | mono- | monologue |
| writing | -graph / -graphy | calligraphy (হস্তলিপিশিল্প) |
| far | tele- | telescope |

**-logy আর -cracy উদাহরণ**
| শব্দ | অর্থ |
|---|---|
| ornithology | পাখি নিয়ে বিদ্যা |
| entomology | কীটপতঙ্গ নিয়ে বিদ্যা |
| seismology | ভূমিকম্প নিয়ে বিদ্যা |
| autocracy | এক ব্যক্তির শাসন |
| bureaucracy | আমলাদের শাসন |
| theocracy | ধর্মগুরুদের শাসন |`,
      explain: `**উদাহরণে পদ্ধতি:**
প্রশ্ন: "Government by the people" — (a) autocracy (b) democracy (c) bureaucracy (d) theocracy
- মূল শব্দ: **by the people** → **demos** = জনগণ।
- **-cracy** = শাসন — সব বিকল্পেই আছে, তাই সামনের অংশ দেখো।
- auto = এক ব্যক্তি, bureau = দপ্তর, theo = ঈশ্বর — বাদ।
- উত্তর: **democracy।**

**-phobia (ভয়):**
| শব্দ | কীসের ভয় |
|---|---|
| hydrophobia | জল |
| claustrophobia | বন্ধ জায়গা |
| acrophobia | উচ্চতা |
| xenophobia | বিদেশি |

**-logy (বিদ্যা):**
| শব্দ | বিষয় |
|---|---|
| anthropology | মানুষ ও সমাজ |
| etymology | শব্দের উৎস |
| pathology | রোগ |
| cardiology | হৃদ্‌যন্ত্র |

**নেগেটিভ মার্কিং থাকলে:** শব্দমূল দিয়ে দুটো বিকল্প বাদ দিতে পারলে তবেই উত্তর দাও।

প্রতিটা নতুন শব্দমূল শিখলে তার তিনটে উদাহরণ খুঁজে বের করো — যেমন tele-: telephone, television, telescope। এভাবে একটা মূল থেকে একটা শব্দ-পরিবার তৈরি হয়, আর একটা শব্দ মনে পড়লে বাকিগুলোও মনে পড়ে।

**মনে রাখার উপায়:** "phrase-এর চাবি-শব্দ খোঁজো → শব্দমূল মেলাও → বাকি অংশ দিয়ে বিকল্প বাদ দাও।"

**পরীক্ষার ফাঁদ:** "study of birds" — "entomology" বাছা (entomology = কীটপতঙ্গ); ঠিক উত্তর **ornithology।**`,
      rules: [
        { formula: 'loves → -phile · hates → mis- · killing → -cide · study → -logy · fear → -phobia · rule → -cracy', note: 'phrase-এর চাবি-শব্দ থেকে শব্দমূল।' },
        { formula: 'same root in all options → compare the other part', note: 'বাকি অংশ দিয়ে বিকল্প বাদ দাও।' },
      ],
      examples: [
        ex('জনগণের শাসন', 'democracy', 'demos = জনগণ, -cracy = শাসন।'),
        ex('পাখি নিয়ে বিদ্যা', 'ornithology', '-logy = বিদ্যা।'),
        ex('জলের ভয়', 'hydrophobia', 'hydro = জল, -phobia = ভয়।'),
        ex('ভাইকে হত্যা', 'fratricide', '-cide = হত্যা।'),
        ex('এক ব্যক্তির শাসন', 'autocracy', 'auto = নিজে।'),
        ex('সুন্দর হাতের লেখার শিল্প', 'calligraphy', '-graphy = লেখা।'),
      ],
      translate: [
        { bn: 'ভারত একটা গণতন্ত্র।', en: 'India is a democracy.', note: 'democracy — মনে রাখো।' },
        { bn: 'তার বন্ধ জায়গার ভয় আছে।', en: 'He suffers from claustrophobia.', note: '-phobia — মনে রাখো।' },
        { bn: 'সে পাখিবিদ্যা পড়ছে।', en: 'She is studying ornithology.' },
        { bn: 'দূরের জিনিস দেখার যন্ত্র', en: 'telescope' },
      ],
      rightWrong: [
        { wrong: 'study of insects = ornithology', right: 'study of insects = entomology', why: 'ornithology — পাখি।' },
        { wrong: 'rule by one person = democracy', right: 'rule by one person = autocracy', why: 'democracy — জনগণের শাসন।' },
        { wrong: 'fear of heights = hydrophobia', right: 'fear of heights = acrophobia', why: 'hydrophobia — জলের ভয়।' },
      ],
      mistakes: [
        { title: 'একই শব্দমূলে থেমে যাওয়া', body: 'সব বিকল্পে **-cracy** থাকলে সামনের অংশটা (demo, auto, theo) দেখো।' },
        { title: 'অনুমানে উত্তর', body: 'শব্দমূল দিয়ে কোনো বিকল্প বাদ দিতে না পারলে, **নেগেটিভ মার্কিং থাকলে ছেড়ে দাও।**' },
      ],
      realLife: 'অনুশীলনে: প্রতিদিন ৫টা নতুন one-word substitution শেখো, আর প্রতিটার শব্দমূল আলাদা খাতায় লেখো। এক মাসে ২০–২৫টা মূল জমবে — তখন অচেনা শব্দও আন্দাজ করতে পারবে।',
      revision: [
        'phrase-এর চাবি-শব্দ খোঁজো।',
        '-phile, mis-, -cide, -logy, -phobia, -cracy, omni-, auto-, poly-, mono- — মনে রাখো।',
        'সব বিকল্পে একই মূল থাকলে বাকি অংশ মেলাও।',
        'ornithology — পাখি; entomology — কীট; seismology — ভূমিকম্প।',
      ],
      items: [
        q('mcq', 1, 'ows.exam_method', { prompt: { en: 'Government by the people', bn: 'এক শব্দ বাছো।' }, options: ['autocracy', 'democracy', 'bureaucracy'], answer: 1, whyWrong: ['এক ব্যক্তির শাসন।', null, 'আমলাদের শাসন।'] }, 'democracy — এই নিয়ম।'),
        q('mcq', 1, 'ows.exam_method', { prompt: { en: 'Study of birds', bn: 'এক শব্দ বাছো।' }, options: ['entomology', 'ornithology', 'zoology'], answer: 1, whyWrong: ['কীটপতঙ্গ।', null, 'সব প্রাণী।'] }, 'ornithology — এই নিয়ম।'),
        q('mcq', 2, 'ows.exam_method', { prompt: { en: 'Fear of water', bn: 'এক শব্দ বাছো।' }, options: ['hydrophobia', 'acrophobia', 'claustrophobia'], answer: 0, whyWrong: [null, 'উচ্চতার ভয়।', 'বন্ধ জায়গার ভয়।'] }, 'hydrophobia — এই নিয়ম।'),
        q('mcq', 2, 'ows.exam_method', { prompt: { en: 'Killing of one\'s brother', bn: 'এক শব্দ বাছো।' }, options: ['patricide', 'fratricide', 'matricide'], answer: 1, whyWrong: ['বাবা।', null, 'মা।'] }, 'fratricide — এই নিয়ম।'),
        q('mcq', 3, 'ows.exam_method', { prompt: { en: 'Study of earthquakes', bn: 'এক শব্দ বাছো।' }, options: ['geology', 'seismology', 'meteorology'], answer: 1, whyWrong: ['ভূবিদ্যা — সাধারণ।', null, 'আবহাওয়া বিদ্যা।'] }, 'seismology — এই নিয়ম।'),
        q('mcq', 3, 'ows.exam_method', { prompt: { en: 'Government by religious leaders', bn: 'এক শব্দ বাছো।' }, options: ['theocracy', 'aristocracy', 'plutocracy'], answer: 0, whyWrong: [null, 'অভিজাতদের শাসন।', 'ধনীদের শাসন।'] }, 'theocracy — এই নিয়ম।'),
        q('fill', 1, 'ows.exam_method', { prompt: { en: 'An instrument for seeing distant objects is a t_____.', bn: 'tele- = দূর।' }, accept: ['telescope'] }, 'telescope — এই নিয়ম।'),
        q('fill', 2, 'ows.exam_method', { prompt: { en: 'The art of beautiful handwriting is c_____.', bn: '-graphy = লেখা।' }, accept: ['calligraphy'] }, 'calligraphy — এই নিয়ম।'),
        q('error', 2, 'ows.exam_method', { prompt: { bn: 'কোন জোড়াটি ভুল?' }, segments: ['fear of heights — acrophobia', 'study of insects — ornithology', 'rule by one person — autocracy'], wrong: 1, fix: 'study of insects — entomology' }, 'কীট — entomology।'),
        q('error', 3, 'ows.exam_method', { prompt: { bn: 'কোন জোড়াটি ভুল?' }, segments: ['study of the origin of words — etymology', 'study of diseases — cardiology', 'fear of foreigners — xenophobia'], wrong: 1, fix: 'study of diseases — pathology' }, 'রোগ — pathology।'),
        q('order', 2, 'ows.exam_method', { prompt: { bn: 'অচেনা one-word প্রশ্নের ধাপগুলো সাজাও।' }, answer: ['find the key word in the phrase', 'match it to a root', 'compare the rest of each option', 'choose or skip'] }, 'চাবি-শব্দ → মূল → বাকি অংশ → সিদ্ধান্ত।'),
        q('translate', 2, 'ows.exam_method', { prompt: { bn: 'ভারত একটা গণতন্ত্র।' }, accept: ['India is a democracy.', 'India is a democratic country.'] }, 'democracy — এই নিয়ম।'),
        q('translate', 3, 'ows.exam_method', { prompt: { bn: 'তার বন্ধ জায়গার ভয় আছে।' }, accept: ['He suffers from claustrophobia.', 'She suffers from claustrophobia.', 'He has claustrophobia.', 'She has claustrophobia.', 'He is claustrophobic.', 'She is claustrophobic.', 'He has a fear of closed spaces.', 'She has a fear of closed spaces.'] }, 'claustrophobia — এই নিয়ম।'),
      ],
    }),
  ],
};
