'use strict';

/**
 * L1-02 Pronoun. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: reflexive & emphatic (myself), demonstrative & interrogative (this/these, who/whom/whose/which/what),
 * relative first look (who / which / that / whose), indefinite (someone, everyone, each, none, either + singular
 * verb and his/her), and case errors (between you and me, than I, it is I, let us). Personal forms → L0-09;
 * relative clauses in depth → L4.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-02-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-02',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'আত্মবাচক সর্বনাম (myself), নির্দেশক ও প্রশ্নবাচক সর্বনাম (this, who, which), সম্বন্ধবাচক সর্বনামের প্রথম পরিচয় (who, which, that), অনির্দিষ্ট সর্বনাম (everyone, each, none) আর পরীক্ষার চেনা ভুল (between you and me)।',
    en: 'Reflexive, demonstrative, interrogative, relative (first look) and indefinite pronouns, and common case errors.',
  },
  prerequisites: ['L1-01'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Reflexive and emphatic pronouns', bn: 'আত্মবাচক ও জোর-দেওয়া সর্বনাম' },
      minutes: 12,
      concepts: ['pronoun.reflexive'],
      learn: '**myself, yourself, himself, herself, itself, ourselves, yourselves, themselves** — "নিজে / নিজেকে" বোঝানোর সর্বনাম। কাজটা যে করে, কাজটা যখন তার **নিজের ওপরই** ফেরে — তখন **reflexive**: I hurt **myself**। আর জোর দিতে — "আমি নিজেই করেছি" — তখন **emphatic**: I did it **myself**।',
      why: 'বাংলায় "নিজে" সবার জন্য একটাই। ইংরেজিতে কর্তা অনুযায়ী আলাদা — আর **hisself, theirselves, ourself** — এমন ভুল রূপ খুব লেখা হয়। আবার "He enjoyed" একা অসম্পূর্ণ — **He enjoyed himself.** পরীক্ষায় এই দুই ধরনের ভুলই আসে।',
      concept: `বাংলা: "সে **নিজেকে** আয়নায় দেখল।" — কাজ নিজের ওপর ফিরল।
ইংরেজি: "She saw **herself** in the mirror."

বাংলা: "আমি **নিজেই** রান্না করেছি।" — জোর দেওয়া।
ইংরেজি: "I cooked it **myself**." বা "I **myself** cooked it."

একই শব্দ, দুই কাজ। প্রথমটা বাদ দিলে বাক্য অসম্পূর্ণ; দ্বিতীয়টা বাদ দিলে শুধু জোর কমে।`,
      explain: `**টেবিল:**

| কর্তা | reflexive / emphatic |
|---|---|
| I | **myself** |
| we | **ourselves** |
| you (একজন) | **yourself** |
| you (অনেকে) | **yourselves** |
| he | **himself** |
| she | **herself** |
| it | **itself** |
| they | **themselves** |

**একবচনে -self, বহুবচনে -selves।**

**Reflexive — কাজ নিজের ওপর:**
- I cut **myself** while cooking.
- They enjoyed **themselves** at the fair.
- Please help **yourselves**. (খাবার নিজেরা নিয়ে নাও)

**Emphatic — জোর দিতে (বাদ দিলেও বাক্য ঠিক থাকে):**
- The Principal **himself** came to the class.
- I will do it **myself**.

**by + -self = একা, কারও সাহায্য ছাড়া:** She lives **by herself**.

**ভুল রূপ — কখনো নয়:** ✗ hisself ✗ theirselves ✗ ourself ✗ themself

**সাবধান — কর্তা না হলে -self নয়:** ✗ "Rahul and myself went" → ✓ "Rahul and **I** went"। ✗ "Give it to myself" → ✓ "Give it to **me**"। -self শুধু তখনই, যখন বাক্যের কর্তাই আবার কর্ম হয়, বা জোর দিতে হয়।

**কৌশল:** বাংলায় "নিজেকে" থাকলে reflexive, "নিজেই" থাকলে emphatic। দুটোতেই কর্তা দেখে ঠিক রূপ বাছো। মনে রাখো, -self রূপটা সবসময় বাক্যের কর্তার সঙ্গে মেলে — কর্তা they হলে themselves, কর্তা she হলে herself, কর্তা I হলে myself।`,
      rules: [
        { formula: 'subject = object → -self / -selves (I hurt myself)', note: 'কাজ কর্তার নিজের ওপর ফিরলে reflexive।' },
        { formula: 'singular -self · plural -selves (never hisself, theirselves)', note: 'একবচনে -self, বহুবচনে -selves; hisself, theirselves ভুল।' },
      ],
      examples: [
        ex('সে আয়নায় নিজেকে দেখল।', 'She looked at herself in the mirror.', 'কাজ নিজের ওপর — herself।'),
        ex('রান্না করতে গিয়ে আমার হাত কেটে গেল।', 'I cut myself while cooking.', 'নিজেকেই আঘাত — myself।'),
        ex('তারা মেলায় খুব আনন্দ করল।', 'They enjoyed themselves at the fair.', 'enjoy-এর পরে -self লাগে।'),
        ex('প্রধান শিক্ষক নিজেই ক্লাসে এলেন।', 'The Headmaster himself came to the class.', 'জোর — himself।'),
        ex('আমি নিজেই কাজটা করব।', 'I will do the work myself.', 'জোর — myself।'),
        ex('সে একা থাকে।', 'She lives by herself.', 'by herself = একা।'),
      ],
      translate: [
        { bn: 'তোমরা নিজেরা খাবার নিয়ে নাও।', en: 'Help yourselves.', note: 'অনেকে — yourselves।' },
        { bn: 'সে নিজেকে দোষ দেয়।', en: 'He blames himself.' },
        { bn: 'আমরা নিজেরাই ঘরটা রং করেছি।', en: 'We painted the room ourselves.', note: 'জোর — ourselves।' },
        { bn: 'বাচ্চাটা নিজে নিজেই জামা পরে।', en: 'The child dresses itself.' },
      ],
      rightWrong: [
        { wrong: 'He hurt hisself.', right: 'He hurt himself.', why: 'he-এর রূপ himself — hisself বলে শব্দ নেই।' },
        { wrong: 'They did it theirselves.', right: 'They did it themselves.', why: 'they-এর রূপ themselves।' },
        { wrong: 'Rahul and myself went to the market.', right: 'Rahul and I went to the market.', why: 'কর্তা হিসেবে I — myself নয়।' },
      ],
      mistakes: [
        { title: 'hisself, theirselves লেখা', body: 'শুনতে যুক্তিসঙ্গত মনে হলেও **hisself, theirselves, ourself** — ভুল। ঠিক রূপ: **himself, themselves, ourselves**।' },
        { title: 'ভদ্রতা দেখাতে myself', body: '"Me" বলতে অস্বস্তি হয় বলে অনেকে **"Contact myself", "Rahul and myself"** লেখে — ভুল। ঠিক: **Contact me. Rahul and I.**' },
      ],
      realLife: 'অনুষ্ঠানে: **"Please help yourselves to the snacks."** ইন্টারভিউয়ে: **"Tell me about yourself."** — এর উত্তর শুরু করো **"I am …"** দিয়ে, "Myself Rahul" দিয়ে নয়।',
      revision: [
        'myself, yourself, himself, herself, itself; বহুবচনে ourselves, yourselves, themselves।',
        'কাজ নিজের ওপর ফিরলে reflexive (I hurt myself); জোর দিতে emphatic (I did it myself)।',
        'by herself = একা।',
        'hisself, theirselves ভুল; কর্তা হিসেবে myself নয় — I।',
      ],
      items: [
        q('mcq', 1, 'pronoun.reflexive', { prompt: { en: 'She looked at ___ in the mirror.', bn: 'ঠিকটা বাছো।' }, options: ['her', 'herself', 'hers'], answer: 1, whyWrong: ['কাজ নিজের ওপর — her মানে অন্য কেউ।', null, 'hers মানে "তার নিজের জিনিস"।'] }, 'She আয়নায় নিজেকেই দেখছিল; কর্তা আর যাকে দেখা হচ্ছে একই মানুষ, তাই **herself**। যেমন: Mita blamed herself.'),
        q('mcq', 1, 'pronoun.reflexive', { prompt: { en: 'He hurt ___ while playing.', bn: 'ঠিকটা বাছো।' }, options: ['hisself', 'himself', 'him'], answer: 1, whyWrong: ['hisself বলে শব্দ নেই।', null, 'him মানে অন্য কোনো ছেলে।'] }, 'খেলতে গিয়ে সে নিজেই চোট পেয়েছে, আর কর্তা He, তাই **himself**; hisself বলে কোনো শব্দ নেই। যেমন: He taught himself music.'),
        q('mcq', 2, 'pronoun.reflexive', { prompt: { en: 'We enjoyed ___ at the picnic.', bn: 'ঠিকটা বাছো।' }, options: ['ourself', 'ourselves', 'us'], answer: 1, whyWrong: ['বহুবচনে -selves।', null, 'enjoy-এর পরে reflexive লাগে।'] }, 'কর্তা **We**, আর আনন্দটা আমরা নিজেরাই পেলাম, তাই বহুবচন রূপ ourselves। যেমন: We made ourselves ready.'),
        q('mcq', 2, 'pronoun.reflexive', { prompt: { en: 'The Minister ___ opened the bridge.', bn: '"মন্ত্রী নিজেই সেতুটা উদ্বোধন করলেন।"' }, options: ['himself', 'itself', 'themself'], answer: 0, whyWrong: [null, 'মানুষের জন্য itself নয়।', 'themself ভুল রূপ।'] }, 'মন্ত্রী অন্য কাউকে না দিয়ে নিজে করেছেন, এই জোর বোঝাতে **himself** বসে। যেমন: The Principal himself took the class.'),
        q('mcq', 3, 'pronoun.reflexive', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Myself and Rina will come.', 'Rina and I will come.', 'Rina and myself will come.'], answer: 1, whyWrong: ['কর্তা হিসেবে myself নয়।', null, 'কর্তা হিসেবে I।'] }, 'এখানে দুজন মিলে কাজের কর্তা, তাই "আমি" হবে **I**; myself একা কর্তা হয় না। যেমন: My father and I play chess.'),
        q('mcq', 3, 'pronoun.reflexive', { prompt: { bn: '"সে একা থাকে।" — ঠিক ইংরেজি কোনটি?' }, options: ['She lives by herself.', 'She lives by her.', 'She lives herself by.'], answer: 0, whyWrong: [null, 'by her মানে তার পাশে।', 'শব্দক্রম ভুল।'] }, '"একা" বোঝাতে **by** আর তার পরে -self রূপ বসে: by herself। যেমন: He did the work by himself.'),
        q('fill', 1, 'pronoun.reflexive', { prompt: { en: 'I cut ___ with a knife.', bn: '"ছুরিতে আমার হাত কেটে গেল।"' }, accept: ['myself'], options: ['myself', 'me', 'mine'] }, 'কেটেছে আমার নিজেরই, আর কর্তা **I**, তাই myself বসে। যেমন: I burnt myself while cooking.'),
        q('fill', 2, 'pronoun.reflexive', { prompt: { en: 'Children, please help ___ to the sweets.', bn: '"বাচ্চারা, নিজেরা মিষ্টি নিয়ে নাও।"' }, accept: ['yourselves'], options: ['yourselves', 'yourself', 'you'] }, 'অনেক বাচ্চাকে "তোমরা নিজেরা" বলা হচ্ছে, তাই বহুবচন **yourselves**; একজনকে বললে yourself। যেমন: Boys, behave yourselves.'),
        q('fill', 3, 'pronoun.reflexive', { prompt: { en: 'The dog scratched ___.', bn: '"কুকুরটা নিজের গা চুলকাল।"' }, accept: ['itself'], options: ['itself', 'its', 'it'] }, 'কুকুর নিজের গা চুলকেছে; প্রাণী ছেলে না মেয়ে জানা না থাকলে সাধারণত **itself** বসে। যেমন: The cat cleaned itself.'),
        q('error', 2, 'pronoun.reflexive', { prompt: TAP, segments: ['The boys', 'painted the wall', 'theirselves.'], wrong: 2, fix: 'themselves.' }, '**themselves** হলো ঠিক রূপ, theirselves বলে কোনো শব্দ নেই। যেমন: The girls cooked the food themselves.'),
        q('error', 3, 'pronoun.reflexive', { prompt: TAP, segments: ['For any query,', 'please contact', 'myself.'], wrong: 2, fix: 'me.' }, 'যোগাযোগ করবে অন্য কেউ, আমি নই; তাই myself নয়, সাধারণ **me** বসে। যেমন: Please call me tomorrow.'),
        q('correct', 2, 'pronoun.reflexive', { prompt: { en: 'He hurt hisself.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He hurt himself.'] }, 'কর্তা He, আর তার নিজেরই চোট, তাই **himself**; his + self জুড়ে hisself হয় না। যেমন: He introduced himself.'),
        q('translate', 2, 'pronoun.reflexive', { prompt: { bn: 'আমরা নিজেরাই ঘরটা রং করেছি।' }, accept: ['We painted the room ourselves.', 'We have painted the room ourselves.', 'We ourselves painted the room.'] }, '"আমরা নিজেরাই" কথাটায় জোর আছে, তাই We-এর জন্য **ourselves** বসে। যেমন: We cooked the dinner ourselves.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'This / that, who / which / what', bn: 'নির্দেশক ও প্রশ্নবাচক সর্বনাম' },
      minutes: 12,
      concepts: ['pronoun.demonstrative_interrogative'],
      learn: '**Demonstrative (নির্দেশক)** — আঙুল দিয়ে দেখানোর শব্দ: **this / these** (কাছে), **that / those** (দূরে)। **Interrogative (প্রশ্নবাচক)** — প্রশ্নের শব্দ: **who, whom, whose, which, what**। এই পাঠে একবচন-বহুবচনের মিল আর প্রশ্নে কোনটা কখন।',
      why: '**"These book", "this pens", "Who\'s bag is this?"** — এমন ভুল খুব হয়। পরীক্ষায় who / whom / whose আর which / what-এর তফাত নিয়ে প্রশ্ন নিয়মিত আসে, আর ইন্টারভিউ-কথোপকথনে প্রশ্ন করতে এগুলো লাগে।',
      concept: `বাংলায়: "**এটা** বই", "**এগুলো** বই", "**ওটা** গাছ", "**ওগুলো** গাছ"।
ইংরেজিতে: **this** book, **these** books, **that** tree, **those** trees।

প্রশ্নে বাংলার "কে, কাকে, কার, কোনটা, কী" — ইংরেজিতে **who, whom, whose, which, what**।`,
      explain: `**Demonstrative:**

| | কাছে | দূরে |
|---|---|---|
| একবচন | **this** (এটা) | **that** (ওটা) |
| বহুবচন | **these** (এগুলো) | **those** (ওগুলো) |

পরের বিশেষ্য আর ক্রিয়া মেলাতে হবে: **This book is** mine. **These books are** mine. **That** is my house. **Those are** my friends.

**Interrogative:**

| শব্দ | মানে | উদাহরণ |
|---|---|---|
| **who** | কে (কর্তা) | **Who** is at the door? |
| **whom** | কাকে (কর্ম, আনুষ্ঠানিক) | **Whom** did you meet? / To **whom** should I write? |
| **whose** | কার | **Whose** bag is this? |
| **which** | কোনটা (কয়েকটার মধ্যে বাছাই) | **Which** colour do you like, red or blue? |
| **what** | কী (খোলা প্রশ্ন) | **What** is your name? |

**whose বনাম who's:** **whose** = কার; **who's** = who is। ✗ Who's pen is this? → ✓ **Whose** pen is this?

**which বনাম what:** অল্প কয়েকটা বিকল্পের মধ্যে বাছাই — which; বিকল্প না দিয়ে খোলা প্রশ্ন — what।

**who বনাম whom:** কথ্য ভাষায় প্রায় সবসময় who চলে (Who did you meet?)। কিন্তু preposition-এর ঠিক পরে সবসময় **whom**: with **whom**, to **whom**। পরীক্ষায় এটাই আসে।

**কৌশল:** this / these দেখলেই পরের বিশেষ্যে একবচন-বহুবচন মেলাও। প্রশ্নে বাংলায় "কার" থাকলে whose, "কোনটা" থাকলে which।

**ছোট অনুশীলন:** ঘরের জিনিসের দিকে আঙুল তুলে বলো — কাছের একটা হলে this, কাছের কয়েকটা হলে these, দূরের একটা হলে that, দূরের কয়েকটা হলে those। তারপর বন্ধুকে প্রশ্ন করো: এটা কার, কোনটা তোমার পছন্দ, তুমি কাকে ফোন করেছিলে। মুখে বলে অভ্যাস করলে লেখাতেও ভুল কমে।`,
      rules: [
        { formula: 'this / that + singular · these / those + plural', note: 'this, that-এর পরে একবচন; these, those-এর পরে বহুবচন।' },
        { formula: 'who = কে · whom = কাকে · whose = কার · which = কোনটা · what = কী', note: 'preposition-এর পরে whom; whose আর who\'s আলাদা।' },
      ],
      examples: [
        ex('এই বইটা আমার।', 'This book is mine.', 'কাছে, একবচন — this।'),
        ex('এই বইগুলো আমার।', 'These books are mine.', 'কাছে, বহুবচন — these।'),
        ex('ওগুলো আমার বন্ধু।', 'Those are my friends.', 'দূরে, বহুবচন — those।'),
        ex('দরজায় কে?', 'Who is at the door?', 'কে — who।'),
        ex('এটা কার ব্যাগ?', 'Whose bag is this?', 'কার — whose।'),
        ex('লাল না নীল — কোনটা তোমার পছন্দ?', 'Which do you like, red or blue?', 'বাছাই — which।'),
      ],
      translate: [
        { bn: 'ওই গাছগুলো খুব পুরোনো।', en: 'Those trees are very old.', note: 'দূরে, বহুবচন — those।' },
        { bn: 'তোমার নাম কী?', en: 'What is your name?' },
        { bn: 'এটা কার মোবাইল?', en: 'Whose mobile is this?', note: 'কার — whose।' },
        { bn: 'তুমি কার সঙ্গে কথা বলছিলে?', en: 'With whom were you talking?', note: 'preposition-এর পরে whom।' },
      ],
      rightWrong: [
        { wrong: 'These book is very interesting.', right: 'This book is very interesting.', why: 'একবচন book — this।' },
        { wrong: 'Who\'s pen is this?', right: 'Whose pen is this?', why: 'কার = whose; who\'s মানে who is।' },
        { wrong: 'To who should I give this letter?', right: 'To whom should I give this letter?', why: 'preposition-এর পরে whom।' },
      ],
      mistakes: [
        { title: 'this / these-এর পরে ভুল বচন', body: '**these book, this pens, those man** — ভুল। this / that + একবচন, these / those + বহুবচন: **these books, this pen, that man**।' },
        { title: "whose আর who's", body: "উচ্চারণ এক, তাই **Who's car is this?** লেখা হয় — ভুল। \"কার\" = **whose**; who's = who is।" },
      ],
      realLife: 'দোকানে: **"How much is this?"**, **"Can I see those shoes?"** অফিসে: **"Whose file is this?"**, **"Which form should I fill?"** ফোনে: **"Who is speaking?"**',
      revision: [
        'this / that + একবচন; these / those + বহুবচন।',
        'who = কে, whom = কাকে, whose = কার, which = কোনটা, what = কী।',
        'preposition-এর পরে whom (to whom, with whom)।',
        "whose = কার; who's = who is।",
      ],
      items: [
        q('mcq', 1, 'pronoun.demonstrative_interrogative', { prompt: { en: '___ books are mine.', bn: '"এই বইগুলো আমার।"' }, options: ['This', 'These', 'That'], answer: 1, whyWrong: ['বহুবচন books — this নয়।', null, 'that একবচন আর দূরে।'] }, '**books** অনেকগুলো, আর "এই" মানে কাছে, তাই These। বাংলায় "এই" বদলায় না, ইংরেজিতে বদলায়। যেমন: These pens are new.'),
        q('mcq', 1, 'pronoun.demonstrative_interrogative', { prompt: { en: '___ is at the door?', bn: '"দরজায় কে?"' }, options: ['Who', 'Whose', 'Which'], answer: 0, whyWrong: [null, 'whose মানে কার।', 'which মানে কোনটা।'] }, 'কোন মানুষ দরজায়, সেটা জানতে **Who** (কে) দিয়ে প্রশ্ন হয়। যেমন: Who is your teacher?'),
        q('mcq', 2, 'pronoun.demonstrative_interrogative', { prompt: { en: '___ umbrella is this?', bn: '"এটা কার ছাতা?"' }, options: ['Who\'s', 'Whose', 'Whom'], answer: 1, whyWrong: ["who's মানে who is।", null, 'whom মানে কাকে।'] }, 'ছাতাটা কার, মানে মালিক জানতে **Whose** বসে; Who\'s শুনতে একই হলেও মানে who is। যেমন: Whose bag is that?'),
        q('mcq', 2, 'pronoun.demonstrative_interrogative', { prompt: { en: '___ do you want, tea or coffee?', bn: 'ঠিকটা বাছো।' }, options: ['Where', 'Which', 'Who'], answer: 1, whyWrong: ['where জায়গা জানতে।', null, 'who মানুষের জন্য।'] }, 'চা না কফি, দুটোর মধ্যে বেছে নিতে বলা হচ্ছে, তাই **Which**। (কথায় What do you want-ও চলে।) যেমন: Which do you like, rice or roti?'),
        q('mcq', 3, 'pronoun.demonstrative_interrogative', { prompt: { en: 'To ___ did you send the letter?', bn: 'ঠিকটা বাছো।' }, options: ['who', 'whom', 'whose'], answer: 1, whyWrong: ['preposition-এর পরে who নয়।', null, 'whose মানে কার।'] }, '**To**-এর ঠিক পরে "কাকে" বোঝাতে whom বসে, who নয়। যেমন: With whom did you go?'),
        q('mcq', 3, 'pronoun.demonstrative_interrogative', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Those man is my uncle.', 'That man is my uncle.', 'These man is my uncle.'], answer: 1, whyWrong: ['man একবচন — those নয়।', null, 'man একবচন — these নয়।'] }, '**man** একজন, তাই একবচন That বসে; These আর Those অনেকের জন্য। যেমন: That boy is my cousin.'),
        q('fill', 1, 'pronoun.demonstrative_interrogative', { prompt: { en: '___ is your name?', bn: '"তোমার নাম কী?"' }, accept: ['What'], options: ['What', 'Which', 'Who'] }, 'নাম "কী" জানতে চাওয়া হচ্ছে, তাই **What** দিয়ে প্রশ্ন। যেমন: What is your address?'),
        q('fill', 2, 'pronoun.demonstrative_interrogative', { prompt: { en: '___ shoes over there are new.', bn: '"ওখানকার ওই জুতোগুলো নতুন।"' }, accept: ['Those'], options: ['Those', 'That', 'These'] }, 'over there মানে দূরে, আর **shoes** অনেকগুলো, তাই Those। যেমন: Those houses across the river are old.'),
        q('error', 2, 'pronoun.demonstrative_interrogative', { prompt: TAP, segments: ['These', 'pen', 'is mine.'], wrong: 0, fix: 'This' }, '**pen** একটা, তাই These নয়, This হবে। যেমন: This chair is broken.'),
        q('error', 3, 'pronoun.demonstrative_interrogative', { prompt: TAP, segments: ['Who\'s', 'phone is', 'ringing?'], wrong: 0, fix: 'Whose' }, 'ফোনটা কার, মানে মালিকের প্রশ্ন, তাই **Whose**; Who\'s মানে who is। যেমন: Whose car is parked here?'),
        q('correct', 2, 'pronoun.demonstrative_interrogative', { prompt: { en: 'These book is interesting.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['This book is interesting.', 'These books are interesting.'] }, 'বচন মেলাও — this book is / these books are।'),
        q('translate', 2, 'pronoun.demonstrative_interrogative', { prompt: { bn: 'ওই গাছগুলো খুব পুরোনো।' }, accept: ['Those trees are very old.'] }, '"ওই" দূরের জিনিস, আর **trees** অনেক, তাই Those, সঙ্গে ক্রিয়া are। যেমন: Those hills are very high.'),
        q('translate', 3, 'pronoun.demonstrative_interrogative', { prompt: { bn: 'এটা কার মোবাইল?' }, accept: ['Whose mobile is this?', 'Whose phone is this?', 'Whose mobile phone is this?'] }, '"কার" মানে মালিক কে, তাই **Whose**, আর তার ঠিক পরেই জিনিসের নাম বসে। যেমন: Whose pen is this?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Who, which, that: first look', bn: 'সম্বন্ধবাচক সর্বনাম: who, which, that' },
      minutes: 15,
      concepts: ['pronoun.relative_basic'],
      learn: 'দুটো ছোট বাক্য জুড়ে একটা বানাতে **relative pronoun (সম্বন্ধবাচক সর্বনাম)** লাগে: **who** (মানুষ), **which** (জিনিস, প্রাণী), **that** (দুটোই), **whose** (যার)। "I have a friend. **He** lives in Delhi." → "I have a friend **who** lives in Delhi."',
      why: 'বাংলার "যে … সে", "যেটা … সেটা" বাক্য ইংরেজিতে অনুবাদ করতে এটা লাগে। পরীক্ষার "Join the sentences" আর error spotting-এ **"the book who"**, **"the man which"**, **"who he lives"** — এমন ভুল আসে।',
      concept: `বাংলা: "**যে** ছেলেটা গান গাইছে, **সে** আমার ভাই।"
ইংরেজি: "The boy **who** is singing is my brother."

বাংলায় "যে … সে" জোড়া লাগে; ইংরেজিতে শুধু **who** — আর সেটা বিশেষ্যের **ঠিক পরে** বসে।

"আমি **যে** বইটা কিনেছি, সেটা ভালো।" → "The book **which / that** I bought is good."`,
      explain: `**চারটে শব্দ:**

| শব্দ | কার জন্য | উদাহরণ |
|---|---|---|
| **who** | মানুষ | the man **who** came yesterday |
| **which** | জিনিস, প্রাণী | the pen **which** I lost |
| **that** | মানুষ বা জিনিস | the girl **that** won, the bus **that** goes to Howrah |
| **whose** | যার (সম্বন্ধ) | the boy **whose** father is a doctor |

**দুটো বাক্য জোড়ার ধাপ:**

1. দুই বাক্যে একই মানুষ / জিনিস খোঁজো: *I met a man.* *He* sells fish.
2. দ্বিতীয় বাক্যের সর্বনাম (He) সরিয়ে who / which বসাও।
3. প্রথম বাক্যের বিশেষ্যের **ঠিক পরে** বসাও: I met a man **who** sells fish.

**তিনটে সাধারণ ভুল:**

- **সর্বনাম দুবার:** ✗ the man who **he** sells fish → ✓ the man who sells fish
- **মানুষে which:** ✗ the teacher which → ✓ the teacher **who**
- **জিনিসে who:** ✗ the book who → ✓ the book **which / that**

**ক্রিয়ার মিল:** who / which-এর পরের ক্রিয়া আগের বিশেষ্য অনুযায়ী: the boy who **plays**, the boys who **play**।

(কমা দিয়ে আলাদা করা relative clause, whom, where / when — এগুলো Level 4-এ।)

**কৌশল:** বাংলায় "যে / যেটা / যার" দেখলেই ভাবো — কার কথা? মানুষ হলে who, জিনিস হলে which, "যার" হলে whose। that দুই ক্ষেত্রেই চলে, তাই সন্দেহ হলে that নিরাপদ। জোড়ার পরে বাক্যটা আবার পড়ে দেখো — কোনো সর্বনাম দুবার বসেনি তো? ছোট ছোট দুটো বাক্য জুড়ে রোজ পাঁচটা লম্বা বাক্য বানাও।`,
      rules: [
        { formula: 'person + who · thing / animal + which · both + that · whose = যার', note: 'মানুষে who, জিনিসে which, দুটোতেই that; সম্বন্ধে whose।' },
        { formula: 'no second pronoun after who / which', note: 'who / which বসালে পুরোনো সর্বনাম (he, it) আর বসে না।' },
      ],
      examples: [
        ex('যে ছেলেটা গান গাইছে, সে আমার ভাই।', 'The boy who is singing is my brother.', 'মানুষ — who।'),
        ex('আমি যে কলমটা হারিয়েছি, সেটা নীল।', 'The pen which I lost is blue.', 'জিনিস — which।'),
        ex('হাওড়া যাওয়ার বাসটা এসে গেছে।', 'The bus that goes to Howrah has come.', 'that — জিনিসে চলে।'),
        ex('আমার এক বন্ধু আছে যে দিল্লিতে থাকে।', 'I have a friend who lives in Delhi.', 'দুটো বাক্য জোড়া — who।'),
        ex('যে ছেলেটার বাবা ডাক্তার, সে আমার সহপাঠী।', 'The boy whose father is a doctor is my classmate.', 'যার — whose।'),
        ex('যে কুকুরটা ঘেউ ঘেউ করছে, সেটা আমাদের।', 'The dog which is barking is ours.', 'প্রাণী — which।'),
      ],
      translate: [
        { bn: 'যে লোকটা এসেছিল, সে আমার কাকা।', en: 'The man who came is my uncle.', note: 'মানুষ — who।' },
        { bn: 'যে বইটা তুমি দিয়েছ, সেটা খুব ভালো।', en: 'The book that you gave me is very good.' },
        { bn: 'যে মেয়েটা প্রথম হয়েছে, তার নাম রিয়া।', en: 'The girl who came first is Riya.' },
        { bn: 'আমার একটা সাইকেল আছে যেটা খুব পুরোনো।', en: 'I have a cycle which is very old.' },
      ],
      rightWrong: [
        { wrong: 'The man which came here is my uncle.', right: 'The man who came here is my uncle.', why: 'মানুষের জন্য who।' },
        { wrong: 'I lost the book who you gave me.', right: 'I lost the book which you gave me.', why: 'জিনিসের জন্য which / that।' },
        { wrong: 'I met a man who he sells fish.', right: 'I met a man who sells fish.', why: 'who-র পরে আবার he বসে না।' },
      ],
      mistakes: [
        { title: 'বাংলার "যে … সে" দুটোই অনুবাদ', body: '"যে ছেলেটা এসেছিল সে আমার ভাই" থেকে **"The boy who came he is my brother"** — ভুল। ইংরেজিতে "সে" আলাদা বসে না: **The boy who came is my brother.**' },
        { title: 'মানুষে which, জিনিসে who', body: '**the teacher which, the phone who** — উল্টো। মানুষ **who**, জিনিস **which**; দুটোতেই **that** চলে।' },
      ],
      realLife: 'বিজ্ঞাপনে: **"Wanted: a person who can drive."** অফিসে: **"The file which you sent is incomplete."** পরিচয়ে: **"I have a brother who works in Bengaluru."**',
      revision: [
        'মানুষ — who; জিনিস, প্রাণী — which; দুটোতেই — that; যার — whose।',
        'who / which বিশেষ্যের ঠিক পরে বসে।',
        'who / which-এর পরে আর he / it বসে না।',
        'বাংলার "যে … সে" — ইংরেজিতে শুধু who।',
      ],
      items: [
        q('mcq', 1, 'pronoun.relative_basic', { prompt: { en: 'The boy ___ is singing is my brother.', bn: 'ঠিকটা বাছো।' }, options: ['who', 'which', 'whose'], answer: 0, whyWrong: [null, 'মানুষের জন্য which নয়।', 'whose মানে যার।'] }, 'ফাঁকের আগে **boy**, একজন মানুষ, আর পরে তার কাজ is singing, তাই who। যেমন: The man who sells fish is here.'),
        q('mcq', 1, 'pronoun.relative_basic', { prompt: { en: 'The pen ___ I bought is red.', bn: 'ঠিকটা বাছো।' }, options: ['who', 'which', 'whom'], answer: 1, whyWrong: ['জিনিসের জন্য who নয়।', null, 'whom মানুষের জন্য।'] }, '**pen** একটা জিনিস, তাই তার কথা জুড়তে which বসে, who নয়। যেমন: The bus which goes to Digha is late.'),
        q('mcq', 2, 'pronoun.relative_basic', { prompt: { en: 'I know a girl ___ father is a pilot.', bn: '"আমি একটা মেয়েকে চিনি যার বাবা পাইলট।"' }, options: ['who', 'whose', 'which'], answer: 1, whyWrong: ['"যার" বোঝাতে who নয়।', null, 'which জিনিসের জন্য।'] }, 'বাবাটা ওই মেয়ের, মানে "যার বাবা"; সম্বন্ধ বোঝাতে **whose** বসে। যেমন: I met a man whose son is a doctor.'),
        q('mcq', 2, 'pronoun.relative_basic', { prompt: { bn: 'কোনটি মানুষ আর জিনিস দুটোতেই বসতে পারে?' }, options: ['who', 'which', 'that'], answer: 2, whyWrong: ['who শুধু মানুষে।', 'which শুধু জিনিস-প্রাণীতে।', null] }, '**that** মানুষ আর জিনিস দুটোর পরেই বসতে পারে। যেমন: the boy that won, the book that I read'),
        q('mcq', 3, 'pronoun.relative_basic', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The man who he lives here is a doctor.', 'The man who lives here is a doctor.', 'The man which lives here is a doctor.'], answer: 1, whyWrong: ['who-র পরে he বসে না।', null, 'মানুষে which নয়।'] }, 'মানুষ — who, পরে আর he নয়: The man who lives here …'),
        q('mcq', 3, 'pronoun.relative_basic', { prompt: { bn: '"I have a friend. He lives in Delhi." — জোড়া দিলে কোনটি ঠিক?' }, options: ['I have a friend which lives in Delhi.', 'I have a friend who lives in Delhi.', 'I have a friend who he lives in Delhi.'], answer: 1, whyWrong: ['মানুষে which নয়।', null, 'who-র পরে he বাদ যাবে।'] }, 'friend মানুষ, তাই **who**; who নিজেই He-র জায়গা নেয়, তাই he আর বসে না। যেমন: I have an aunt who sings well.'),
        q('fill', 1, 'pronoun.relative_basic', { prompt: { en: 'The dog ___ is barking is ours.', bn: 'who না which?' }, accept: ['which', 'that'], options: ['which', 'who'] }, '**dog** প্রাণী, তাই সাধারণত which বা that বসে। যেমন: The cow which is grazing is theirs.'),
        q('fill', 2, 'pronoun.relative_basic', { prompt: { en: 'The teacher ___ teaches us English is very kind.', bn: 'who না which?' }, accept: ['who', 'that'], options: ['who', 'which'] }, '**teacher** মানুষ, তাই who বসে; that দিলেও চলে, which নয়। যেমন: The nurse who helped us was very nice.'),
        q('error', 2, 'pronoun.relative_basic', { prompt: TAP, segments: ['This is the girl', 'which', 'won the prize.'], wrong: 1, fix: 'who' }, '**girl** মানুষ, তাই which নয়, who হবে। যেমন: She is the woman who teaches music.'),
        q('error', 3, 'pronoun.relative_basic', { prompt: TAP, segments: ['The boy who came yesterday he', 'is', 'my cousin.'], wrong: 0, fix: 'The boy who came yesterday' }, 'who came yesterday দিয়ে ছেলেটাকে চেনানো হলো; তার পরে আবার **he** বসালে একই কর্তা দুবার হয়। যেমন: The girl who called is my friend.'),
        q('correct', 2, 'pronoun.relative_basic', { prompt: { en: 'I lost the book who you gave me.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I lost the book which you gave me.', 'I lost the book that you gave me.', 'I lost the book you gave me.'] }, '**book** জিনিস, তাই who নয়; which বা that বসবে, বা শব্দটা বাদও দেওয়া যায়। যেমন: I like the shirt that you chose.'),
        q('translate', 2, 'pronoun.relative_basic', { prompt: { bn: 'যে লোকটা এসেছিল, সে আমার কাকা।' }, accept: ['The man who came is my uncle.', 'The man that came is my uncle.', 'The man who came was my uncle.'] }, 'লোকটা মানুষ, তাই **who** বা that; বাংলার "সে"-র জন্য আলাদা he বসে না। যেমন: The woman who lives there is a doctor.'),
        q('build', 3, 'pronoun.relative_basic', { prompt: { bn: 'এই শব্দগুলো দিয়ে বাক্য লেখো: is / old / which / I / a cycle / have / very' }, accept: ['I have a cycle which is very old.'] }, '**cycle** জিনিস, তাই ঠিক তার পরে which বসে সাইকেলের কথা জানায়: a cycle which is very old। যেমন: He has a dog which is very small.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Someone, everyone, each, none', bn: 'অনির্দিষ্ট সর্বনাম' },
      minutes: 12,
      concepts: ['pronoun.indefinite'],
      learn: '**someone, anyone, everyone, no one, nobody, something, nothing, each, either, neither, none** — কোনো নির্দিষ্ট মানুষ বা জিনিস না বুঝিয়ে বলার সর্বনাম। এদের প্রায় সবার সঙ্গে **একবচনের ক্রিয়া**: **Everyone is** here. **Each of the boys has** a pen.',
      why: '"সবাই" শুনলে মনে হয় অনেকে — তাই **"Everyone are present", "Each of them have"** — খুব সাধারণ ভুল। পরীক্ষার subject-verb agreement-এর সবচেয়ে প্রিয় ফাঁদ এটাই। আর someone / anyone-এর তফাত না বুঝলে প্রশ্ন আর না-বাচক বাক্যে ভুল হয়।',
      concept: `বাংলা: "**সবাই** এসেছে।" — বহুবচন মনে হয়।
ইংরেজি: "**Everyone has** come." — ক্রিয়া একবচন!

কারণ every**one** = প্রত্যেক**একজন**। একজন একজন করে ধরা হয় — তাই একবচন। ঠিক তেমনি **each** (প্রত্যেকে), **no one** (কেউ না)।`,
      explain: `**সবসময় একবচনের ক্রিয়া:**

| দল | শব্দ |
|---|---|
| -one / -body | someone, anyone, everyone, no one, somebody, anybody, everybody, nobody |
| -thing | something, anything, everything, nothing |
| অন্যান্য | each, either, neither, one |

- **Everyone is** happy. (✗ are)
- **Each of** the students **has** a book. (✗ have)
- **Neither of** them **was** present.
- **Nothing is** impossible.

**none:** আনুষ্ঠানিক নিয়মে একবচন — **None of** the books **is** new; কথ্য ভাষায় বহুবচনও চলে। পরীক্ষায় একবচনটা নিরাপদ।

**some- বনাম any-:**
- হ্যাঁ-বাচক বাক্যে **some-**: **Someone** is calling you.
- না-বাচক আর প্রশ্নে **any-**: I did not see **anyone**. Is there **anything** to eat?
- **no one / nothing** নিজেই "না" — আর not বসে না: ✗ I didn't see no one → ✓ I saw **no one** / I didn't see **anyone**।

**পরের সর্বনাম:** আনুষ্ঠানিক লেখায় **his or her**, কথ্য ভাষায় **their**: Everyone must bring **his or her** / **their** ID card।

**কৌশল:** -one, -body, -thing, each, either, neither দেখলেই ক্রিয়া একবচন (is, has, was, -s)। "each of / one of / neither of + বহুবচন বিশেষ্য" — বিশেষ্য বহুবচন হলেও ক্রিয়া একবচন।

**কেন এমন:** each মানে "প্রত্যেকে আলাদা আলাদা করে", তাই ভাবনাটা একজনের ওপর। everyone-ও তাই — দলটার প্রত্যেক সদস্যকে একজন একজন করে ধরা হয়। বাংলায় "সবাই" বললে আমরা পুরো দলটা ভাবি, তাই ভুলটা হয়। অনুবাদের সময় "সবাই, প্রত্যেকে, কেউ, কেউ না, কিছু না" দেখলে থেমে ক্রিয়াটা একবচনে করে নাও। পরীক্ষার error spotting-এ এই শব্দগুলো দেখলেই আগে ক্রিয়ার দিকে তাকাও।`,
      rules: [
        { formula: 'everyone / someone / no one / each / either / neither + singular verb', note: 'এরা একজন একজন করে বোঝায় — তাই is, has, was।' },
        { formula: 'some- in positive · any- in negative & questions · no one = not anyone', note: 'হ্যাঁ-বাচকে some-, না-বাচক আর প্রশ্নে any-; no one-এর সঙ্গে আর not নয়।' },
      ],
      examples: [
        ex('সবাই উপস্থিত।', 'Everyone is present.', 'everyone — একবচন।'),
        ex('প্রত্যেক ছাত্রের একটা বই আছে।', 'Each of the students has a book.', 'each of — একবচন has।'),
        ex('কেউ তোমাকে ডাকছে।', 'Someone is calling you.', 'হ্যাঁ-বাচক — someone।'),
        ex('আমি কাউকে দেখিনি।', 'I did not see anyone.', 'না-বাচক — anyone।'),
        ex('ওদের দুজনের কেউই আসেনি।', 'Neither of them came.', 'দুজনের কেউ না — neither।'),
        ex('কিছুই অসম্ভব নয়।', 'Nothing is impossible.', 'nothing — একবচন, আর not নেই।'),
      ],
      translate: [
        { bn: 'সবাই খুশি।', en: 'Everyone is happy.', note: 'everyone — একবচন is।' },
        { bn: 'কেউ দরজায় কড়া নাড়ছে।', en: 'Someone is knocking at the door.' },
        { bn: 'তোমার কি কিছু লাগবে?', en: 'Do you need anything?', note: 'প্রশ্ন — anything।' },
        { bn: 'প্রত্যেক খেলোয়াড় একটা পদক পেয়েছে।', en: 'Each player has got a medal.' },
      ],
      rightWrong: [
        { wrong: 'Everyone are waiting for you.', right: 'Everyone is waiting for you.', why: 'everyone — একবচন।' },
        { wrong: 'Each of the boys have a bicycle.', right: 'Each of the boys has a bicycle.', why: 'each of + বহুবচন হলেও ক্রিয়া একবচন।' },
        { wrong: 'I did not see nobody there.', right: 'I did not see anybody there.', why: 'না-বাচকে anybody; nobody-র সঙ্গে আর not নয়।' },
      ],
      mistakes: [
        { title: '"সবাই" দেখে বহুবচন', body: '**Everybody are, Everyone have** — ভুল। every-one = প্রত্যেক একজন — একবচন: **Everybody is, Everyone has**।' },
        { title: 'দুটো "না" একসঙ্গে', body: '**"I don\'t know nothing", "He didn\'t meet no one"** — ভুল। একটাই না: **I don\'t know anything / I know nothing.**' },
      ],
      realLife: 'নোটিসে: **"Everyone must carry an ID card."**, **"No one is allowed inside."** অফিসে: **"Is anyone free to help?"** শিক্ষক: **"Each student has to submit the form."**',
      revision: [
        'everyone, someone, no one, each, either, neither, nothing — একবচনের ক্রিয়া।',
        'each of / one of / neither of + বহুবচন বিশেষ্য — তবু ক্রিয়া একবচন।',
        'হ্যাঁ-বাচকে some-, না-বাচক ও প্রশ্নে any-।',
        'no one / nothing-এর সঙ্গে আর not নয়।',
      ],
      items: [
        q('mcq', 1, 'pronoun.indefinite', { prompt: { en: 'Everyone ___ present today.', bn: 'ঠিকটা বাছো।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'everyone একবচন।', 'everyone একবচন, আর today — বর্তমান।'] }, '**Everyone** মানে সবাই হলেও শব্দটা একবচন ধরা হয়, তাই is বসে। যেমন: Everyone is ready now.'),
        q('mcq', 1, 'pronoun.indefinite', { prompt: { en: '___ is calling you.', bn: '"কেউ তোমাকে ডাকছে।"' }, options: ['Someone', 'Anyone', 'No one'], answer: 0, whyWrong: [null, 'হ্যাঁ-বাচকে anyone নয়।', 'no one মানে কেউ না।'] }, 'এটা হ্যাঁ-বাচক বাক্য, অজানা একজন ডাকছে, তাই **Someone** (কেউ একজন)। যেমন: Someone has taken my pen.'),
        q('mcq', 2, 'pronoun.indefinite', { prompt: { en: 'Each of the girls ___ a prize.', bn: 'ঠিকটা বাছো।' }, options: ['have', 'has', 'are'], answer: 1, whyWrong: ['each of — একবচন।', null, 'prize-এর আগে are বসে না।'] }, 'of the girls থাকলেও আসল কথা **Each**, মানে প্রত্যেকে আলাদা করে, তাই একবচন has। যেমন: Each of the boys has a bat.'),
        q('mcq', 2, 'pronoun.indefinite', { prompt: { en: 'I did not meet ___ at the office.', bn: 'ঠিকটা বাছো।' }, options: ['someone', 'anyone', 'no one'], answer: 1, whyWrong: ['না-বাচকে someone নয়।', null, 'not আর no one একসঙ্গে নয়।'] }, 'বাক্যে **not** আছে, তাই পরে anyone বসে; no one দিলে দুটো "না" হয়ে যায়। যেমন: I did not call anyone.'),
        q('mcq', 3, 'pronoun.indefinite', { prompt: { bn: 'পরীক্ষার (formal) নিয়মে কোন বাক্যটি ঠিক?' }, options: ['Neither of them were present.', 'Neither of them was present.', 'Neither of them are present.'], answer: 1, whyWrong: ['neither — একবচন।', null, 'neither — একবচন।'] }, '**Neither of them** মানে দুজনের কেউই না; সাধারণত একে একবচন ধরে was বসে। যেমন: Neither of the answers is correct.'),
        q('mcq', 3, 'pronoun.indefinite', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I don\'t know nothing about it.', 'I don\'t know anything about it.', 'I know anything about it.'], answer: 1, whyWrong: ['দুটো "না" একসঙ্গে নয়।', null, 'হ্যাঁ-বাচকে anything এভাবে বসে না।'] }, 'don\'t-এ আগেই "না" আছে, তাই nothing নয়, **anything** বসে। বাংলার মতো ভাবতে গিয়ে দুটো "না" দিও না। যেমন: She doesn\'t want anything.'),
        q('fill', 1, 'pronoun.indefinite', { prompt: { en: 'Is there ___ to eat?', bn: '"খাওয়ার কিছু আছে?"' }, accept: ['anything'], options: ['anything', 'something', 'nothing'] }, 'এটা প্রশ্ন, আর কিছু আছে কি না জানা নেই, তাই সাধারণত **anything**। যেমন: Is there anything in the box?'),
        q('fill', 2, 'pronoun.indefinite', { prompt: { en: 'Everybody ___ to follow the rules.', bn: 'has না have?' }, accept: ['has'], options: ['has', 'have'] }, '**Everybody** একবচন ধরা হয়, তাই has; মানে সবাই হলেও have নয়। যেমন: Everybody likes him.'),
        q('error', 2, 'pronoun.indefinite', { prompt: TAP, segments: ['Everyone', 'are waiting', 'outside.'], wrong: 1, fix: 'is waiting' }, '**Everyone** একবচন, তাই are নয়, is waiting হবে। যেমন: Everyone is watching the match.'),
        q('error', 3, 'pronoun.indefinite', { prompt: TAP, segments: ['Each of the players', 'have got', 'a medal.'], wrong: 1, fix: 'has got' }, '**Each** মানে প্রত্যেকে একজন করে, তাই players বহুবচন হলেও has got হবে। যেমন: Each of the rooms has a fan.'),
        q('correct', 2, 'pronoun.indefinite', { prompt: { en: 'I did not see nobody there.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I did not see anybody there.', 'I did not see anyone there.', 'I saw nobody there.', 'I saw no one there.'] }, 'did not আর nobody, দুটোই "না"; একটা রাখতে হয়, তাই not-এর সঙ্গে **anybody** বসে। যেমন: I did not hear anything.'),
        q('translate', 1, 'pronoun.indefinite', { prompt: { bn: 'সবাই খুশি।' }, accept: ['Everyone is happy.', 'Everybody is happy.'] }, '"সবাই" হলো **Everyone** বা Everybody, আর এর সঙ্গে একবচন is বসে। যেমন: Everybody is busy.'),
        q('translate', 3, 'pronoun.indefinite', { prompt: { bn: 'প্রত্যেক খেলোয়াড় একটা পদক পেয়েছে।' }, accept: ['Each player has got a medal.', 'Each player got a medal.', 'Every player has got a medal.', 'Each player has received a medal.', 'Each of the players has got a medal.'] }, '**Each** player মানে একজন একজন করে, তাই player একবচন আর সঙ্গে has বা অতীতের got বসে। যেমন: Each child has a slate.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Between you and me, than I', bn: 'সর্বনামের সাধারণ ভুল' },
      minutes: 12,
      concepts: ['pronoun.case_errors'],
      learn: 'পরীক্ষায় সর্বনামের কয়েকটা ফাঁদ বারবার আসে: **between you and me** (I নয়), **taller than I (am)**, **let us / let me**, **It is I** (আনুষ্ঠানিক), আর এক বাক্যে **one … one\'s**। এই পাঠে এগুলো এক জায়গায়।',
      why: 'এই প্রশ্নগুলো WBCS, PSC, Police SI-এর error spotting-এ প্রায় প্রতিবছর আসে। নিয়ম ছোট, কিন্তু বাংলা থেকে সরাসরি ভাবলে ধরা পড়ে না। একবার শিখলে প্রায় নিশ্চিত নম্বর।',
      concept: `L0-09-এ শিখেছ: preposition-এর পরে কর্মের রূপ (to me, with him)। এই পাঠের প্রায় সব ফাঁদ সেই নিয়মেরই রূপ।

**between** একটা preposition — তাই **between you and me**, "between you and I" নয়।

**let** একটা ক্রিয়া — তার পরে কর্মের রূপ: **let me, let us, let him**।

আর **than** / **as**-এর পরে কর্তা না কর্ম — সেটা ঠিক হয় পরে কোন ক্রিয়া লুকিয়ে আছে তা দেখে।`,
      explain: `**ফাঁদ ১ — preposition-এর পরে কর্মের রূপ:**
- ✓ between you and **me** · ✓ for him and **me** · ✓ with **us** students
- ✗ between you and I · ✗ for he and I

**ফাঁদ ২ — let-এর পরে কর্মের রূপ:**
- ✓ Let **me** go. · ✓ Let **us** start. · ✓ Let **him** speak.
- ✗ Let I go. · ✗ Let we start.

**ফাঁদ ৩ — than / as-এর পরে:** পরে লুকোনো ক্রিয়াটা বসিয়ে দেখো —
- He is taller than **I** (am). — I am ✓
- She is as clever as **he** (is).
- কিন্তু: I like you more than **him** (= than I like him) — মানে বদলায়!
পরীক্ষায় তুলনার বাক্যে কর্তার রূপটাই (than I, as he) সাধারণত উত্তর।

**ফাঁদ ৪ — It is I (আনুষ্ঠানিক):** be-এর পরে আনুষ্ঠানিক ইংরেজিতে কর্তার রূপ: It is **I**. It was **he** who called. কথ্য ভাষায় "It's me" চলে।

**ফাঁদ ৫ — one … one's:** বাক্য **one** দিয়ে শুরু হলে পরে **one's**: One should do **one's** duty. (✗ his duty — পরীক্ষার নিয়মে)

**ফাঁদ ৬ — সর্বনামের ক্রম (ভদ্রতা):** একসঙ্গে বললে — **you, he / she, I** (২-৩-১): **You, he and I** will go. দোষ স্বীকারে নিজে আগে: **I and my friend** are to blame।

**কৌশল:** সর্বনাম দেখলেই তার আগের শব্দটা দেখো — preposition বা let হলে কর্মের রূপ (me, him, us); than / as হলে লুকোনো ক্রিয়া বসিয়ে বিচার করো।`,
      rules: [
        { formula: 'between / for / with / let + me, him, us', note: 'preposition আর let-এর পরে কর্মের রূপ: between you and me, let us।' },
        { formula: 'than / as + I, he (+ hidden verb)', note: 'তুলনায় পরে লুকোনো ক্রিয়া বসিয়ে দেখো: taller than I (am)।' },
        { formula: 'One … one\'s · polite order: you, he, I', note: 'one দিয়ে শুরু হলে one\'s; একসঙ্গে বললে you, he and I।' },
      ],
      examples: [
        ex('কথাটা তোমার আর আমার মধ্যে থাকুক।', 'Let this remain between you and me.', 'between-এর পরে me।'),
        ex('চলো আমরা শুরু করি।', 'Let us start.', 'let-এর পরে us।'),
        ex('সে আমার চেয়ে লম্বা।', 'He is taller than I.', 'তুলনায় লুকোনো ক্রিয়া: than I (am)।'),
        ex('সে (মেয়েটি) তার (ছেলেটির) মতোই বুদ্ধিমান।', 'She is as clever as he.', 'তুলনায় লুকোনো ক্রিয়া: as he (is)।'),
        ex('মানুষের নিজের কর্তব্য করা উচিত।', 'One should do one\'s duty.', 'one দিয়ে শুরু হলে পরে one\'s।'),
        ex('তুমি, সে আর আমি একসঙ্গে যাব।', 'You, he and I will go together.', 'ক্রম — you, he, I।'),
      ],
      translate: [
        { bn: 'আমাকে যেতে দাও।', en: 'Let me go.', note: 'let-এর পরে me।' },
        { bn: 'সে আমার চেয়ে ভালো গান গায়।', en: 'She sings better than I.', note: 'তুলনায় লুকোনো ক্রিয়া: than I (do)।' },
        { bn: 'এটা তোমার আর আমার মধ্যে।', en: 'This is between you and me.' },
        { bn: 'তুমি আর আমি বন্ধু।', en: 'You and I are friends.' },
      ],
      rightWrong: [
        { wrong: 'This is between you and I.', right: 'This is between you and me.', why: 'between preposition — পরে me।' },
        { wrong: 'Let we go to the park.', right: 'Let us go to the park.', why: 'let-এর পরে কর্মের রূপ us।' },
        { wrong: 'One should respect his parents.', right: 'One should respect one\'s parents.', why: 'one দিয়ে শুরু হলে one\'s।' },
      ],
      mistakes: [
        { title: '"between you and I" — ভুল রূপ', body: 'শুনতে ভদ্র লাগে বলে অনেকে **I** বলে — কিন্তু between preposition: **between you and me**।' },
        { title: '"I, you and he" — ভুল ক্রম', body: 'ভদ্রতার ক্রমে নিজে শেষে: **You, he and I**। (শুধু দোষ বা ভুল স্বীকারে নিজে আগে।)' },
      ],
      realLife: 'বন্ধুকে: **"Let\'s go!"** (= Let us go)। গোপন কথা: **"Keep it between you and me."** মিটিংয়ে: **"You, Rahul and I will handle this project."**',
      revision: [
        'between, for, with, let-এর পরে কর্মের রূপ: between you and me, let us।',
        'than / as-এর পরে লুকোনো ক্রিয়া দেখে: taller than I (am)।',
        "one দিয়ে শুরু হলে one's: One should do one's duty।",
        'একসঙ্গে বললে ক্রম: you, he, I।',
      ],
      items: [
        q('mcq', 1, 'pronoun.case_errors', { prompt: { en: 'This secret is between you and ___.', bn: 'ঠিকটা বাছো।' }, options: ['I', 'me', 'myself'], answer: 1, whyWrong: ['between-এর পরে I নয়।', null, 'এখানে myself নয়।'] }, '**between** একটা preposition (নাম বা সর্বনামের আগে বসা ছোট শব্দ), তার পরে I নয়, me বসে। যেমন: Sit between Ravi and me.'),
        q('mcq', 1, 'pronoun.case_errors', { prompt: { en: 'Let ___ start the meeting.', bn: 'ঠিকটা বাছো।' }, options: ['we', 'us', 'our'], answer: 1, whyWrong: ['let-এর পরে we নয়।', null, 'our মানে আমাদের (জিনিস)।'] }, '**Let**-এর পরে we-র বদলে us বসে। যেমন: Let us sing a song.'),
        q('mcq', 2, 'pronoun.case_errors', { prompt: { en: 'My brother is taller than ___.', bn: 'পরীক্ষার নিয়মে ঠিকটা বাছো।' }, options: ['I', 'me', 'mine'], answer: 0, whyWrong: [null, 'than I (am) — পরীক্ষায় কর্তার রূপ।', 'mine মানে আমার জিনিস।'] }, 'ফর্মাল ইংরেজিতে than I ধরা হয়, কারণ পুরো কথা than **I** am; মুখের কথায় than me-ও শোনা যায়। যেমন: She is older than I am.'),
        q('mcq', 2, 'pronoun.case_errors', { prompt: { en: 'One should keep ___ promise.', bn: 'ঠিকটা বাছো।' }, options: ['his', 'one\'s', 'their'], answer: 1, whyWrong: ["one দিয়ে শুরু হলে one's।", null, "one দিয়ে শুরু হলে one's।"] }, 'বাক্যের কর্তা **One** (যে কেউ), তাই পরে সাধারণত one\'s বসে। যেমন: One should respect one\'s parents.'),
        q('mcq', 3, 'pronoun.case_errors', { prompt: { bn: 'ভদ্রতার ক্রমে কোনটি ঠিক?' }, options: ['I, you and he will go.', 'You, he and I will go.', 'He, I and you will go.'], answer: 1, whyWrong: ['নিজে শেষে।', null, 'ক্রম you, he, I।'] }, 'ভদ্রতার ক্রমে আগে **You**, তারপর he, আর নিজের কথা I সবার শেষে। যেমন: You and I are partners.'),
        q('mcq', 3, 'pronoun.case_errors', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The teacher gave prizes to Rahul and I.', 'The teacher gave prizes to Rahul and me.', 'The teacher gave prizes to I and Rahul.'], answer: 1, whyWrong: ['to-র পরে me।', null, 'to-র পরে me, আর নিজে শেষে।'] }, '**to**-র পরে I নয়, me বসে, আর ভদ্রতা করে নিজের কথা শেষে রাখা হয়। যেমন: He sent sweets to Mita and me.'),
        q('fill', 1, 'pronoun.case_errors', { prompt: { en: 'Please let ___ go home.', bn: '"আমাকে বাড়ি যেতে দাও।"' }, accept: ['me'], options: ['me', 'I', 'my'] }, '**let**-এর পরে "আমি" হয়ে যায় me। যেমন: Let me help you.'),
        q('fill', 2, 'pronoun.case_errors', { prompt: { en: 'She is as intelligent as ___.', bn: '"সে তার (ছেলে) মতোই বুদ্ধিমান।" — formal নিয়মে he না him?' }, accept: ['he'], options: ['he', 'him'] }, 'পুরো কথাটা as **he** is, তাই ফর্মাল ইংরেজিতে he বসে; মুখের কথায় him-ও শোনা যায়। যেমন: I am as tall as she is.'),
        q('error', 2, 'pronoun.case_errors', { prompt: TAP, segments: ['Keep this', 'between you and I,', 'please.'], wrong: 1, fix: 'between you and me,' }, '**between**-এর পরে দুজনের বেলাতেও me বসে, I নয়। যেমন: There is no quarrel between him and me.'),
        q('error', 3, 'pronoun.case_errors', { prompt: TAP, segments: ['One must', 'love his', 'motherland.'], wrong: 1, fix: 'love one\'s' }, 'বাক্য শুরু হয়েছে **One** দিয়ে, তাই পরে his নয়, সাধারণত one\'s। যেমন: One must do one\'s duty.'),
        q('correct', 2, 'pronoun.case_errors', { prompt: { en: 'Let we go to the park.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Let us go to the park.'] }, '**Let**-এর পরে we বসে না, us হয়। যেমন: Let us have lunch.'),
        q('translate', 2, 'pronoun.case_errors', { prompt: { bn: 'আমাকে যেতে দাও।' }, accept: ['Let me go.', 'Please let me go.'] }, '"আমাকে যেতে দাও" বলতে **Let**, তারপর me, তারপর সরাসরি go; to বসে না। যেমন: Let me see.'),
        q('translate', 3, 'pronoun.case_errors', { prompt: { bn: 'তুমি, সে (ছেলে) আর আমি একসঙ্গে কাজ করব।' }, accept: ['You, he and I will work together.'] }, 'ভদ্রতার ক্রম **You, he and I**; বাংলার মতো "আমি" আগে বসিও না। আর ভবিষ্যৎ বলে will। যেমন: You and I will play.'),
      ],
    }),
  ],
};
