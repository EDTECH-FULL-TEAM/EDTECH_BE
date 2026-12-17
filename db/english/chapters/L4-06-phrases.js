'use strict';

/**
 * L4-06 Phrases. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: what a phrase is and the noun phrase (including infinitive and gerund phrases); adjective phrases
 * (prepositional and participial: a man of wisdom, the boy standing there); adverb phrases (with care, in the
 * morning); and phrase vs clause, including turning one into the other. Builds on L4-05 Part 1.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-06-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-06',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'শব্দগুচ্ছ (phrase): noun phrase (to + V1 আর -ing রূপসহ), adjective phrase (a man of wisdom, the boy standing there), adverb phrase (with care, in the morning), আর phrase ও clause-এর পার্থক্য ও একটাকে অন্যটায় বদলানো।',
    en: 'Phrases: noun, adjective and adverb phrases, and how a phrase differs from a clause.',
  },
  prerequisites: ['L4-05'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'What a phrase is; noun phrases', bn: 'phrase কী — noun phrase' },
      minutes: 12,
      concepts: ['phrase.noun'],
      learn: '**Phrase** (শব্দগুচ্ছ) হলো কয়েকটা শব্দ যারা মিলে **একটা শব্দের কাজ** করে, কিন্তু তাদের মধ্যে **কর্তা + সমাপিকা ক্রিয়া** নেই (L4-05)। **Noun phrase** নামপদের কাজ করে — কর্তা, কর্ম বা পূরক হয়: **The old man in the corner** is my grandfather. দুটো বিশেষ noun phrase: **to + V1** (infinitive) — **To err** is human; আর **-ing** (gerund) — **Reading books** is my hobby।',
      why: 'পরীক্ষায় "Pick out the phrase and name its kind" নিয়মিত আসে, আর WBCS-এর মতো পরীক্ষায় phrase ↔ clause রূপান্তরও থাকে। লেখায় noun phrase দিয়ে অনেক তথ্য এক জায়গায় আনা যায়: "The new bridge over the Teesta" — একটা বাক্যাংশেই কী, কোথায়, কেমন।',
      concept: `**phrase-এর ধরন (কাজ দেখে)**

| ধরন | কাজ | উদাহরণ |
|---|---|---|
| Noun phrase | নামপদের কাজ | **The old man in the corner** is my grandfather. |
| Adjective phrase | বিশেষণের কাজ | He is a man **of great wisdom**. |
| Adverb phrase | ক্রিয়াবিশেষণের কাজ | He did the work **with great care**. |

**noun phrase-এর কাজ**

| কাজ | উদাহরণ |
|---|---|
| কর্তা | **Reading books** is my hobby. |
| কর্ম | I want **to become a doctor**. |
| পূরক | My aim is **to serve the poor**. |
| preposition-এর কর্ম | He is fond of **playing cricket**. |`,
      explain: `**চেনার উপায়:** phrase-টা তুলে "it / this" বসাও — অর্থ দাঁড়ালে noun phrase।
- **To err** is human. → **It** is human. ✓
- I like **swimming in the river**. → I like **it**. ✓

**noun phrase-এর মূল শব্দ (head):** The **man** in the corner → head = man; বাকিগুলো তার বর্ণনা।

**to + V1 বনাম -ing (noun phrase হিসেবে):**
| গঠন | উদাহরণ |
|---|---|
| infinitive | **To walk daily** keeps you fit. |
| gerund | **Walking daily** keeps you fit. (বেশি স্বাভাবিক) |

**preposition-এর পরে -ing, to + V1 নয়:**
- He is fond **of playing** cricket. (of to play ✗)

**noun phrase কর্তা হলে ক্রিয়া একবচন:**
- **Reading books** **is** my hobby. (books বহুবচন হলেও কর্তা পুরো phrase — একবচন)

phrase চেনার সময় প্রথমে দেখো এতে সমাপিকা ক্রিয়া আছে কিনা। না থাকলে এটা phrase। তারপর দেখো বাক্যে এটা কোন জায়গায় বসেছে আর কী কাজ করছে — ক্রিয়ার আগে কর্তা, পরে কর্ম, is-এর পরে পূরক। বাক্যের মূল ক্রিয়া কোনটা, সেটা আগে ঠিক করলে বাকিটা সহজ।

**মনে রাখার উপায়:** "it দিয়ে বদলানো গেলে noun phrase; কর্তা হলে ক্রিয়া একবচন।"

**পরীক্ষার ফাঁদ:** "Reading books are my hobby." → কর্তা পুরো phrase: **Reading books is my hobby.**`,
      rules: [
        { formula: 'noun phrase = subject / object / complement (no subject-finite verb pair)', note: 'নামপদের কাজ, কিন্তু সমাপিকা ক্রিয়া নেই।' },
        { formula: 'gerund / infinitive phrase as subject → singular verb', note: 'phrase কর্তা হলে ক্রিয়া একবচন।' },
      ],
      examples: [
        ex('কোণের বৃদ্ধ লোকটি আমার দাদু।', 'The old man in the corner is my grandfather.', 'কর্তা — noun phrase।'),
        ex('বই পড়া আমার শখ।', 'Reading books is my hobby.', 'gerund phrase — একবচন ক্রিয়া।'),
        ex('আমি ডাক্তার হতে চাই।', 'I want to become a doctor.', 'কর্ম — infinitive phrase।'),
        ex('আমার লক্ষ্য গরিবদের সেবা করা।', 'My aim is to serve the poor.', 'পূরক।'),
        ex('সে ক্রিকেট খেলতে ভালোবাসে।', 'He is fond of playing cricket.', 'preposition-এর পরে -ing।'),
        ex('ভুল করা মানুষের স্বভাব।', 'To err is human.', 'infinitive phrase কর্তা।'),
      ],
      translate: [
        { bn: 'বই পড়া আমার শখ।', en: 'Reading books is my hobby.', literal: 'Reading books are my hobby.', note: 'phrase কর্তা — একবচন ক্রিয়া।' },
        { bn: 'সে ক্রিকেট খেলতে ভালোবাসে।', en: 'He is fond of playing cricket.', note: 'of-এর পরে -ing।' },
        { bn: 'আমার লক্ষ্য গরিবদের সেবা করা।', en: 'My aim is to serve the poor.' },
        { bn: 'রোজ হাঁটা তোমাকে সুস্থ রাখে।', en: 'Walking daily keeps you fit.' },
      ],
      rightWrong: [
        { wrong: 'Reading books are my hobby.', right: 'Reading books is my hobby.', why: 'কর্তা পুরো phrase — একবচন।' },
        { wrong: 'He is fond of to play cricket.', right: 'He is fond of playing cricket.', why: 'preposition-এর পরে -ing।' },
        { wrong: 'Walking daily keep you fit.', right: 'Walking daily keeps you fit.', why: 'gerund কর্তা — keeps।' },
      ],
      mistakes: [
        { title: 'phrase-এর শেষ শব্দ দেখে ক্রিয়া', body: '**Watching films are fun।** — films দেখে are লেখা ভুল; কর্তা পুরো phrase: **Watching films is fun।**' },
        { title: 'phrase-কে বাক্য ভাবা', body: '**To become a doctor.** একা লিখলে অসম্পূর্ণ — **My dream is to become a doctor।**' },
      ],
      realLife: 'নিজের সম্পর্কে লিখতে: **"Playing the tabla is my favourite pastime. My dream is to open a music school in my village."**',
      revision: [
        'phrase — কয়েকটা শব্দ, একটা শব্দের কাজ, সমাপিকা ক্রিয়া নেই।',
        'noun phrase — কর্তা, কর্ম, পূরক বা preposition-এর কর্ম।',
        'gerund / infinitive phrase কর্তা হলে একবচন ক্রিয়া।',
        'preposition-এর পরে -ing, to + V1 নয়।',
      ],
      items: [
        q('mcq', 1, 'phrase.noun', { prompt: { en: 'Reading books ___ my hobby.', bn: 'ঠিক ক্রিয়া বাছো।' }, options: ['are', 'is', 'were'], answer: 1, whyWrong: ['কর্তা পুরো phrase — একবচন।', null, 'বহুবচন আর অতীত।'] }, 'phrase কর্তা — is।'),
        q('mcq', 1, 'phrase.noun', { prompt: { en: 'I want to become a doctor.', bn: '"to become a doctor" কী?' }, options: ['noun phrase', 'adverb phrase', 'clause'], answer: 0, whyWrong: [null, 'want-এর কর্ম — নামপদের কাজ।', 'সমাপিকা ক্রিয়া নেই।'] }, 'কর্ম — noun phrase।'),
        q('mcq', 2, 'phrase.noun', { prompt: { en: 'He is fond of ___ cricket.', bn: 'ঠিক রূপ বাছো।' }, options: ['play', 'to play', 'playing'], answer: 2, whyWrong: ['preposition-এর পরে -ing।', 'of-এর পরে to নয়।', null] }, 'of + -ing — এই নিয়ম।'),
        q('mcq', 2, 'phrase.noun', { prompt: { en: 'My aim is to serve the poor.', bn: '"to serve the poor"-এর কাজ কী?' }, options: ['কর্তা', 'কর্ম', 'পূরক'], answer: 2, whyWrong: ['কর্তা my aim।', 'is-এর কর্ম হয় না।', null] }, 'is-এর পরে — পূরক।'),
        q('mcq', 3, 'phrase.noun', { prompt: { en: 'The old man in the corner is my grandfather.', bn: 'noun phrase-এর মূল শব্দ (head) কোনটি?' }, options: ['old', 'man', 'corner'], answer: 1, whyWrong: ['বিশেষণ।', null, 'বর্ণনার অংশ।'] }, 'head — man — এই নিয়ম।'),
        q('mcq', 3, 'phrase.noun', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Watching films are fun.', 'Watching films is fun.', 'Watching films be fun.'], answer: 1, whyWrong: ['কর্তা একবচন।', null, 'be চলে না।'] }, 'gerund কর্তা — is।'),
        q('fill', 1, 'phrase.noun', { prompt: { en: '___ daily keeps you fit. (walk)', bn: 'gerund রূপ লেখো।' }, accept: ['Walking'] }, 'কর্তা — gerund।'),
        q('fill', 2, 'phrase.noun', { prompt: { en: 'To err ___ human.', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['is'] }, 'infinitive কর্তা — একবচন।'),
        q('error', 2, 'phrase.noun', { prompt: TAP, segments: ['Collecting old stamps', 'were', 'his favourite hobby.'], wrong: 1, fix: 'was' }, 'phrase কর্তা — একবচন।'),
        q('error', 3, 'phrase.noun', { prompt: TAP, segments: ['She is interested', 'in to learn', 'French.'], wrong: 1, fix: 'in learning' }, 'in + -ing — এই নিয়ম।'),
        q('correct', 2, 'phrase.noun', { prompt: { en: 'Reading books are my hobby.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Reading books is my hobby.'] }, 'একবচন ক্রিয়া।'),
        q('translate', 2, 'phrase.noun', { prompt: { bn: 'রোজ হাঁটা তোমাকে সুস্থ রাখে।' }, accept: ['Walking daily keeps you fit.', 'Walking every day keeps you fit.', 'Daily walking keeps you fit.', 'Walking daily keeps you healthy.', 'Walking every day keeps you healthy.', 'Daily walking keeps you healthy.'] }, 'gerund কর্তা — keeps।'),
        q('translate', 3, 'phrase.noun', { prompt: { bn: 'আমার স্বপ্ন গ্রামে একটা স্কুল খোলা।' }, accept: ['My dream is to open a school in the village.', 'My dream is to open a school in my village.', 'My dream is to start a school in my village.', 'My dream is to start a school in the village.', 'My dream is opening a school in my village.'] }, 'পূরক — infinitive phrase।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Adjective phrases', bn: 'adjective phrase — নামপদের বর্ণনা' },
      minutes: 10,
      concepts: ['phrase.adjective'],
      learn: '**Adjective phrase** একটা নামপদের বর্ণনা দেয় — বিশেষণের মতো। সবচেয়ে চেনা দুই রূপ: **preposition দিয়ে** — a man **of wisdom** (= a wise man), a girl **with blue eyes**, the house **on the hill**; আর **-ing / V3 দিয়ে (participial)** — the boy **standing there**, a letter **written in English**। এরা সাধারণত নামপদের **ঠিক পরে** বসে।',
      why: 'পরীক্ষায় "a man of wisdom → a wise man" জাতীয় রূপান্তর আর phrase-এর প্রকার চেনা — দুটোই আসে। লেখায় এগুলো খুব কাজের: "the temple on the river bank", "a student from a poor family" — একটা বিশেষণ দিয়ে যা বলা যায় না, phrase দিয়ে তা বলা যায়।',
      concept: `**দুই রূপ**

| রূপ | উদাহরণ | এক শব্দে |
|---|---|---|
| of + নামপদ | a man **of wisdom** | a wise man |
| of + নামপদ | a woman **of courage** | a courageous woman |
| with / in / on + নামপদ | a girl **with blue eyes** | a blue-eyed girl |
| with / in / on + নামপদ | the house **on the hill** | — |
| -ing phrase | the boy **standing there** | — |
| V3 phrase | a letter **written in English** | — |

**এক শব্দের বিশেষণ নামপদের আগে, phrase নামপদের পরে:** a **wise** man / a man **of wisdom**।`,
      explain: `**of + নামপদ ↔ বিশেষণ (পরীক্ষার তালিকা):**
| phrase | বিশেষণ |
|---|---|
| of great courage | very courageous |
| of no use | useless |
| of great value | very valuable |
| of importance | important |
| of honesty | honest |
| of high rank | high-ranking |

- This book is **of no use**. → This book is **useless**.
- It is a matter **of great importance**. → It is a **very important** matter.

**participial phrase (-ing / V3):**
- The boy **standing near the gate** is my cousin. (= who is standing …)
- The goods **made in India** are cheap. (= which are made …)

**phrase-টা ঠিক নামপদের পাশে বসাও:**
- I saw a man **with a telescope**. — দ্ব্যর্থক! লোকটার হাতে দুরবিন, নাকি আমি দুরবিন দিয়ে দেখলাম?

**adjective phrase কখনও is-এর পরে (পূরক):** The ring is **of gold**. / The matter is **of great importance**.

এই ধরনের phrase লেখায় বৈচিত্র্য আনে — একই বিশেষণ বারবার না লিখে কখনও phrase ব্যবহার করো। তবে phrase-টা যাকে বর্ণনা করছে, তার পাশেই রাখো, নইলে পাঠক বিভ্রান্ত হবে। পরীক্ষায় phrase-টাকে এক শব্দের বিশেষণে বদলাতে বলা হলে আগে মূল নামপদটা চিনে নাও।

রচনায় একই বিশেষণ বারবার ব্যবহার না করে মাঝে মাঝে of দিয়ে phrase লেখো — এতে ভাষা আনুষ্ঠানিক আর পরিণত শোনায়।

**মনে রাখার উপায়:** "কোন নামপদ? — তার পরে বসা বর্ণনা = adjective phrase।"

**পরীক্ষার ফাঁদ:** "He is a man of honest." → of-এর পরে নামপদ: **a man of honesty** বা **an honest man**।`,
      rules: [
        { formula: 'noun + of / with / in + noun · noun + -ing / V3 phrase', note: 'নামপদের পরে বসে তার বর্ণনা দেয়।' },
        { formula: 'a man of wisdom = a wise man · of no use = useless', note: 'phrase ↔ এক শব্দের বিশেষণ।' },
      ],
      examples: [
        ex('তিনি জ্ঞানী মানুষ।', 'He is a man of wisdom.', 'of + নামপদ।'),
        ex('নীল চোখের মেয়েটি আমার বোন।', 'The girl with blue eyes is my sister.', 'with + নামপদ।'),
        ex('গেটের কাছে দাঁড়ানো ছেলেটি আমার ভাই।', 'The boy standing near the gate is my brother.', '-ing phrase — মনে রাখো।'),
        ex('ইংরেজিতে লেখা চিঠিটা ছিঁড়ে গেছে।', 'The letter written in English is torn.', 'V3 phrase — মনে রাখো।'),
        ex('এই বইটা কোনো কাজের নয়।', 'This book is of no use.', 'of no use = useless — মনে রাখো।'),
        ex('পাহাড়ের ওপরের বাড়িটা পুরোনো।', 'The house on the hill is old.', 'on + নামপদ।'),
      ],
      translate: [
        { bn: 'তিনি খুব সাহসী মানুষ। (of দিয়ে লেখো)', en: 'He is a man of great courage.', literal: 'He is a man of courageous.', note: 'of-এর পরে নামপদ।' },
        { bn: 'গেটের কাছে দাঁড়ানো ছেলেটি আমার ভাই।', en: 'The boy standing near the gate is my brother.', note: 'phrase নামপদের পরে।' },
        { bn: 'এই বইটা কোনো কাজের নয়।', en: 'This book is of no use.' },
        { bn: 'পাহাড়ের ওপরের বাড়িটা পুরোনো।', en: 'The house on the hill is old.' },
      ],
      rightWrong: [
        { wrong: 'He is a man of honest.', right: 'He is a man of honesty.', why: 'of-এর পরে নামপদ।' },
        { wrong: 'The standing near the gate boy is my brother.', right: 'The boy standing near the gate is my brother.', why: 'phrase নামপদের পরে।' },
        { wrong: 'This book is of no useful.', right: 'This book is of no use.', why: 'of no + নামপদ।' },
      ],
      mistakes: [
        { title: 'of-এর পরে বিশেষণ', body: '**a woman of brave** ভুল — **a woman of courage** বা **a brave woman।**' },
        { title: 'লম্বা phrase নামপদের আগে', body: '**the written in English letter** ভুল — লম্বা বর্ণনা নামপদের **পরে: the letter written in English।**' },
      ],
      realLife: 'পরিচয় লিখতে: **"Our headmaster is a man of great learning. The students sitting in the front row are from Class X. The trophy made of silver was presented by the SDO."**',
      revision: [
        'adjective phrase নামপদের বর্ণনা দেয়, সাধারণত তার পরে বসে।',
        'of / with / in + নামপদ, বা -ing / V3 phrase।',
        'a man of wisdom = a wise man; of no use = useless — মনে রাখো।',
        'of-এর পরে নামপদ, বিশেষণ নয়।',
      ],
      items: [
        q('mcq', 1, 'phrase.adjective', { prompt: { en: 'He is a man of wisdom.', bn: '"of wisdom" কোন phrase?' }, options: ['adjective phrase', 'adverb phrase', 'noun phrase'], answer: 0, whyWrong: [null, 'man-এর বর্ণনা — বিশেষণের কাজ।', 'কর্তা-কর্ম নয়।'] }, 'নামপদের বর্ণনা — adjective।'),
        q('mcq', 1, 'phrase.adjective', { prompt: { en: 'a man of wisdom', bn: 'এক শব্দের বিশেষণে কোনটি?' }, options: ['a wisdom man', 'a wise man', 'a wisely man'], answer: 1, whyWrong: ['wisdom নামপদ।', null, 'wisely ক্রিয়াবিশেষণ।'] }, 'wisdom → wise — এই নিয়ম।'),
        q('mcq', 2, 'phrase.adjective', { prompt: { en: 'This book is of no use.', bn: 'এক শব্দে কোনটি?' }, options: ['This book is useless.', 'This book is useful.', 'This book is unuse.'], answer: 0, whyWrong: [null, 'অর্থ উল্টো।', 'এমন শব্দ নেই।'] }, 'of no use = useless — এই নিয়ম।'),
        q('mcq', 2, 'phrase.adjective', { prompt: { bn: 'কোন বাক্যে phrase ঠিক জায়গায়?' }, options: ['The standing there boy is my cousin.', 'The boy standing there is my cousin.', 'The boy is standing there my cousin.'], answer: 1, whyWrong: ['phrase নামপদের পরে।', null, 'অর্থ বদলে গেছে।'] }, 'phrase নামপদের পরে।'),
        q('mcq', 3, 'phrase.adjective', { prompt: { en: 'The goods made in India are cheap.', bn: '"made in India" কী?' }, options: ['adjective phrase', 'adjective clause', 'adverb phrase'], answer: 0, whyWrong: [null, 'সমাপিকা ক্রিয়া নেই — phrase।', 'goods-এর বর্ণনা।'] }, 'V3 phrase — goods-এর বর্ণনা।'),
        q('mcq', 3, 'phrase.adjective', { prompt: { en: 'It is a matter of great importance.', bn: 'এক শব্দের বিশেষণে কোনটি?' }, options: ['It is a very important matter.', 'It is a matter importantly.', 'It is an importance matter.'], answer: 0, whyWrong: [null, 'ক্রিয়াবিশেষণ চলে না।', 'importance নামপদ।'] }, 'of great importance = very important — এই নিয়ম।'),
        q('fill', 1, 'phrase.adjective', { prompt: { en: 'She is a woman of great ___.', bn: '"খুব সাহসী নারী" — নামপদ লেখো।' }, accept: ['courage', 'bravery'] }, 'of-এর পরে নামপদ।'),
        q('fill', 2, 'phrase.adjective', { prompt: { en: 'The letter ___ in English is torn. (write)', bn: 'V3 রূপ লেখো।' }, accept: ['written'] }, 'V3 phrase — এই নিয়ম।'),
        q('error', 2, 'phrase.adjective', { prompt: TAP, segments: ['Mr Roy is', 'a man of honest', 'and courage.'], wrong: 1, fix: 'a man of honesty' }, 'of-এর পরে নামপদ।'),
        q('error', 3, 'phrase.adjective', { prompt: TAP, segments: ['The', 'sitting in the front row', 'students are from Class X.'], wrong: 1, fix: 'students sitting in the front row' }, 'লম্বা phrase নামপদের পরে।'),
        q('correct', 2, 'phrase.adjective', { prompt: { en: 'This ring is of no valuable.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['This ring is of no value.', 'This ring is valueless.', 'This ring is worthless.'] }, 'of no + নামপদ।'),
        q('translate', 2, 'phrase.adjective', { prompt: { bn: 'গেটের কাছে দাঁড়ানো ছেলেটি আমার ভাই।' }, accept: ['The boy standing near the gate is my brother.', 'The boy standing at the gate is my brother.', 'The boy who is standing near the gate is my brother.', 'The boy who is standing at the gate is my brother.'] }, '-ing phrase নামপদের পরে।'),
        q('translate', 3, 'phrase.adjective', { prompt: { bn: 'তিনি খুব সাহসী মানুষ। (of দিয়ে লেখো)' }, accept: ['He is a man of great courage.', 'She is a woman of great courage.', 'He is a man of courage.', 'She is a woman of courage.', 'He is a man of great bravery.'] }, 'of + নামপদ।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Adverb phrases', bn: 'adverb phrase — কীভাবে, কখন, কোথায়' },
      minutes: 10,
      concepts: ['phrase.adverb'],
      learn: '**Adverb phrase** ক্রিয়ার বিষয়ে বলে — **কীভাবে, কখন, কোথায়, কেন**। He did the work **with great care**. (কীভাবে) We start **in the morning**. (কখন) They sat **under the tree**. (কোথায়) He went to Delhi **to find a job**. (কেন) অনেক adverb phrase এক শব্দের ক্রিয়াবিশেষণে বদলানো যায়: **with care = carefully**, **in a hurry = hurriedly**।',
      why: 'রূপান্তরের প্রশ্নে "with great care → very carefully" খুব আসে, আর phrase-এর প্রকার চেনাতেও। তবে একই phrase কখনও adjective, কখনও adverb — "on the hill" দুই রকমই হতে পারে — তাই কাজ দেখে বিচার করতে হয়।',
      concept: `**কোন প্রশ্নের উত্তর**

| প্রশ্ন | উদাহরণ | এক শব্দে |
|---|---|---|
| কীভাবে? | He did the work **with great care**. | very carefully |
| কীভাবে? | She left **in a hurry**. | hurriedly |
| কখন? | We start **in the morning**. | early |
| কোথায়? | They sat **under the tree**. | there |
| কেন? | He went to Delhi **to find a job**. | — |
| কতটা? | He was hurt **to a great extent**. | greatly |

**একই phrase — দুই কাজ:**
| বাক্য | phrase | কারণ |
|---|---|---|
| The house **on the hill** is old. | adjective | house-এর বর্ণনা |
| They built a house **on the hill**. | adverb | built — কোথায়? |`,
      explain: `**phrase ↔ এক শব্দ (পরীক্ষার তালিকা):**
| phrase | ক্রিয়াবিশেষণ |
|---|---|
| with care | carefully |
| with ease | easily |
| in a hurry / in haste | hurriedly / hastily |
| in a polite manner | politely |
| at once | immediately |
| without fail | certainly / surely |
| by mistake | mistakenly |
| in the end | finally |

**to + V1 দিয়ে উদ্দেশ্য (adverb phrase):**
- He works hard **to support his family**. (কেন?)
- এটা noun phrase নয় — কারণ works-এর কর্ম নয়।

**adverb phrase-এর জায়গা নমনীয়:**
- **In the morning**, we start. / We start **in the morning**.
- শুরুতে বসলে প্রায়ই কমা।

**adjective বনাম adverb phrase — পরীক্ষা:** phrase-টা কোনো নামপদের পাশে বসে তার বর্ণনা দিচ্ছে, নাকি ক্রিয়াকে নিয়ে প্রশ্নের উত্তর দিচ্ছে?

একই preposition phrase দুই কাজ করতে পারে বলে পরীক্ষায় শুধু চেহারা দেখে উত্তর দিয়ো না। phrase-টা বাদ দিয়ে দেখো — কোন শব্দের অর্থ অসম্পূর্ণ হয়ে যাচ্ছে, নামপদের না ক্রিয়ার। যার অর্থ কমে যায়, phrase-টা তারই সঙ্গী।

অভ্যাসের জন্য নিজের দিনের পাঁচটা কাজ লেখো, আর প্রতিটায় একটা করে কখন, কোথায় বা কীভাবে বোঝানো phrase যোগ করো।

**মনে রাখার উপায়:** "ক্রিয়া নিয়ে কীভাবে-কখন-কোথায়-কেন = adverb phrase।"

**পরীক্ষার ফাঁদ:** "He spoke in a polite." → manner-এর নামপদ লাগে: **He spoke in a polite manner.** / **He spoke politely.**`,
      rules: [
        { formula: 'adverb phrase answers how / when / where / why about the verb', note: 'ক্রিয়ার বিষয়ে প্রশ্নের উত্তর দেয়।' },
        { formula: 'with care = carefully · in a hurry = hurriedly · at once = immediately', note: 'phrase ↔ এক শব্দের ক্রিয়াবিশেষণ।' },
      ],
      examples: [
        ex('সে খুব যত্নে কাজটা করল।', 'He did the work with great care.', 'কীভাবে।'),
        ex('সে তাড়াহুড়ো করে চলে গেল।', 'She left in a hurry.', 'কীভাবে।'),
        ex('আমরা সকালে রওনা দিই।', 'We start in the morning.', 'কখন।'),
        ex('ওরা গাছের নিচে বসল।', 'They sat under the tree.', 'কোথায়।'),
        ex('সে চাকরি খুঁজতে দিল্লি গেল।', 'He went to Delhi to find a job.', 'কেন।'),
        ex('এখনই এখানে এসো।', 'Come here at once.', 'at once = immediately — মনে রাখো।'),
      ],
      translate: [
        { bn: 'সে ভদ্রভাবে কথা বলল। (phrase দিয়ে লেখো)', en: 'He spoke in a polite manner.', literal: 'He spoke in a polite.', note: 'manner শব্দ লাগে।' },
        { bn: 'সে চাকরি খুঁজতে দিল্লি গেল।', en: 'He went to Delhi to find a job.', note: 'to + V1 — উদ্দেশ্য।' },
        { bn: 'সে খুব যত্নে কাজটা করল।', en: 'He did the work with great care.' },
        { bn: 'ওরা পাহাড়ের ওপর একটা বাড়ি বানাল।', en: 'They built a house on the hill.' },
      ],
      rightWrong: [
        { wrong: 'He spoke in a polite.', right: 'He spoke in a polite manner.', why: 'manner নামপদ লাগে।' },
        { wrong: 'She did the work with carefully.', right: 'She did the work with care.', why: 'with-এর পরে নামপদ।' },
        { wrong: 'Come here at once immediately.', right: 'Come here at once.', why: 'একই অর্থ দুবার।' },
      ],
      mistakes: [
        { title: 'with-এর পরে ক্রিয়াবিশেষণ', body: '**with easily, with carefully** ভুল — **with ease, with care** বা শুধু **easily, carefully।**' },
        { title: 'একই অর্থ দুবার', body: '**return back, at once immediately, in a hurry quickly** — একটাই যথেষ্ট।' },
      ],
      realLife: 'নির্দেশে: **"Fill in the form with care. Submit it at the counter before noon. In case of any doubt, ask the clerk in a polite manner."**',
      revision: [
        'adverb phrase — ক্রিয়ার কীভাবে, কখন, কোথায়, কেন।',
        'with care = carefully, in a hurry = hurriedly — মনে রাখো।',
        'একই phrase adjective বা adverb — কাজ দেখে বোঝো।',
        'with-এর পরে নামপদ; একই অর্থ দুবার নয়।',
      ],
      items: [
        q('mcq', 1, 'phrase.adverb', { prompt: { en: 'He did the work with great care.', bn: '"with great care" কোন phrase?' }, options: ['adjective phrase', 'adverb phrase', 'noun phrase'], answer: 1, whyWrong: ['কোনো নামপদের বর্ণনা নয়।', null, 'কর্তা-কর্ম নয়।'] }, 'কীভাবে — adverb।'),
        q('mcq', 1, 'phrase.adverb', { prompt: { en: 'with great care', bn: 'এক শব্দে কোনটি?' }, options: ['very careful', 'very carefully', 'very care'], answer: 1, whyWrong: ['বিশেষণ — ক্রিয়ার জন্য নয়।', null, 'care নামপদ।'] }, 'with care = carefully — এই নিয়ম।'),
        q('mcq', 2, 'phrase.adverb', { prompt: { en: 'They built a house on the hill.', bn: '"on the hill" কী?' }, options: ['adjective phrase', 'adverb phrase', 'clause'], answer: 1, whyWrong: ['built — কোথায়? ক্রিয়ার বিষয়ে।', null, 'সমাপিকা ক্রিয়া নেই।'] }, 'কোথায় বানাল — adverb।'),
        q('mcq', 2, 'phrase.adverb', { prompt: { en: 'The house on the hill is old.', bn: '"on the hill" কী?' }, options: ['adjective phrase', 'adverb phrase', 'noun phrase'], answer: 0, whyWrong: [null, 'house-এর বর্ণনা।', 'কর্তা পুরো phrase নয়।'] }, 'নামপদের বর্ণনা — adjective।'),
        q('mcq', 3, 'phrase.adverb', { prompt: { en: 'He went to Delhi to find a job.', bn: '"to find a job" কী?' }, options: ['noun phrase (কর্ম)', 'adverb phrase (উদ্দেশ্য)', 'adjective phrase'], answer: 1, whyWrong: ['went-এর কর্ম হয় না।', null, 'কোনো নামপদের বর্ণনা নয়।'] }, 'কেন — উদ্দেশ্য।'),
        q('mcq', 3, 'phrase.adverb', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He spoke in a polite.', 'He spoke in a polite manner.', 'He spoke with politely.'], answer: 1, whyWrong: ['manner নেই।', null, 'with-এর পরে নামপদ।'] }, 'in a polite manner — এই নিয়ম।'),
        q('fill', 1, 'phrase.adverb', { prompt: { en: 'She left in a ___.', bn: '"তাড়াহুড়ো করে"' }, accept: ['hurry'] }, 'in a hurry — এই নিয়ম।'),
        q('fill', 2, 'phrase.adverb', { prompt: { en: 'He solved the problem with ___.', bn: '"সহজে" — নামপদ লেখো।' }, accept: ['ease'] }, 'with ease = easily — এই নিয়ম।'),
        q('error', 2, 'phrase.adverb', { prompt: TAP, segments: ['She answered', 'all the questions', 'with easily.'], wrong: 2, fix: 'with ease.' }, 'with-এর পরে নামপদ।'),
        q('error', 3, 'phrase.adverb', { prompt: TAP, segments: ['Please', 'come at once immediately', 'to the office.'], wrong: 1, fix: 'come at once' }, 'একই অর্থ দুবার নয়।'),
        q('correct', 2, 'phrase.adverb', { prompt: { en: 'He did the work with carefully.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He did the work with care.', 'He did the work carefully.', 'He did the work with great care.'] }, 'with + নামপদ।'),
        q('translate', 2, 'phrase.adverb', { prompt: { bn: 'সে চাকরি খুঁজতে দিল্লি গেল।' }, accept: ['He went to Delhi to find a job.', 'She went to Delhi to find a job.', 'He went to Delhi to look for a job.', 'She went to Delhi to look for a job.', 'He went to Delhi in search of a job.', 'She went to Delhi in search of a job.', 'He went to Delhi to search for a job.'] }, 'to + V1 — উদ্দেশ্য।'),
        q('translate', 3, 'phrase.adverb', { prompt: { bn: 'সে ভদ্রভাবে কথা বলল। (phrase দিয়ে লেখো)' }, accept: ['He spoke in a polite manner.', 'She spoke in a polite manner.', 'He spoke in a polite way.', 'She spoke in a polite way.'] }, 'in a polite manner — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Phrase vs clause: turning one into the other', bn: 'phrase থেকে clause, clause থেকে phrase' },
      minutes: 12,
      concepts: ['phrase.vs_clause'],
      learn: 'একই অর্থ phrase দিয়েও বলা যায়, clause দিয়েও। পার্থক্য একটাই — clause-এ **কর্তা + সমাপিকা ক্রিয়া** থাকে। **Phrase → Clause**: a man **of honesty** → a man **who is honest**; **at sunrise** → **when the sun rises**; **to pass** → **so that he may pass**। **Clause → Phrase**: **When he saw the police**, he ran away → **On seeing the police**, he ran away। পরীক্ষায় এটাই "simple ↔ complex"-এর ভেতরের কৌশল (L4-03)।',
      why: 'WBCS-এর মতো পরীক্ষায় "Expand the phrase into a clause" বা "Reduce the clause to a phrase" প্রায় আসে। সংক্ষিপ্ত লেখায় (প্রতিবেদন, সারাংশ) clause-কে phrase করলে কম শব্দে একই কথা বলা যায় — "As he was ill" → "Being ill", "The man who was standing there" → "The man standing there"।',
      concept: `**phrase ↔ clause**

| Phrase | Clause | ধরন |
|---|---|---|
| a man **of honesty** | a man **who is honest** | adjective |
| the boy **standing there** | the boy **who is standing there** | adjective |
| **at sunrise** | **when the sun rises** | adverb (সময়) |
| **on seeing the police** | **when he saw the police** | adverb (সময়) |
| **because of his illness** | **because he was ill** | adverb (কারণ) |
| **in spite of his poverty** | **though he was poor** | adverb (বৈপরীত্য) |
| **to pass the exam** | **so that he may pass the exam** | adverb (উদ্দেশ্য) |
| I know **his address** | I know **where he lives** | noun |`,
      explain: `**phrase → clause:** কর্তা আর সমাপিকা ক্রিয়া যোগ করো, সঙ্গে সংযোগ শব্দ।
- **On reaching** the station, I bought a ticket. → **When I reached** the station, I bought a ticket.
- I expect **his success**. → I expect **that he will succeed**.

**clause → phrase:** কর্তা-ক্রিয়া সরিয়ে -ing, to + V1 বা preposition + নামপদ।
- The man **who was standing there** → The man **standing there**
- **Because it rained heavily**, … → **Because of the heavy rain**, …
- **Though he is rich**, … → **In spite of his wealth**, … / **In spite of being rich**, …

**কর্তা এক হলেই -ing phrase চলে:**
- **Seeing the police**, the thief ran away. ✓ (দেখল চোর, পালাল চোর)
- **Walking down the road**, a tree fell. ✗ (গাছ হাঁটছিল!) → **While I was walking** down the road, a tree fell. (L4-07: dangling participle)

**noun clause ↔ noun phrase:**
- Tell me **your age**. ↔ Tell me **how old you are**.
- I know **the time of his arrival**. ↔ I know **when he will arrive**.

এই রূপান্তরে অর্থ যেন বদলে না যায়, আর কাল যেন ঠিক থাকে — সেই দিকে নজর রাখো। phrase-এ কাল লুকিয়ে থাকে, clause-এ সেটা স্পষ্ট করতে হয়, তাই প্রসঙ্গ দেখে বর্তমান না অতীত ঠিক করো।

সংবাদপত্রের শিরোনাম আর সংক্ষিপ্ত প্রতিবেদনে phrase খুব বেশি দেখা যায়, কারণ সেখানে জায়গা কম। আবার আইনের ভাষা বা আনুষ্ঠানিক চিঠিতে clause বেশি, কারণ সেখানে স্পষ্টতা জরুরি। তাই দুই রূপই জানা থাকলে প্রয়োজনমতো বেছে নেওয়া যায়। পরীক্ষায় যে রূপ চাওয়া হয়েছে, সেই অনুযায়ী লেখো, আর রূপান্তরের পর অর্থ মিলিয়ে নাও।

**মনে রাখার উপায়:** "phrase + কর্তা + সমাপিকা ক্রিয়া = clause; clause − কর্তা − ক্রিয়া = phrase।"

**পরীক্ষার ফাঁদ:** "In spite of he was poor…" → phrase-এ বাক্য বসে না: **In spite of being poor…** / **In spite of his poverty…**`,
      rules: [
        { formula: 'phrase + subject + finite verb + link word = clause', note: 'phrase থেকে clause — কর্তা ও ক্রিয়া যোগ।' },
        { formula: '-ing phrase only when its subject = main subject', note: 'কর্তা আলাদা হলে clause রাখো।' },
      ],
      examples: [
        ex('সৎ একজন মানুষ', 'a man who is honest', 'phrase → adjective clause — মনে রাখো।'),
        ex('সূর্যোদয়ের সময়', 'when the sun rises', 'at sunrise → clause — মনে রাখো।'),
        ex('পুলিশ দেখে চোর পালাল।', 'On seeing the police, the thief ran away.', 'clause → phrase — মনে রাখো।'),
        ex('অসুস্থতার জন্য সে আসেনি।', 'He did not come because of his illness.', 'because of + নামপদ।'),
        ex('তোমার বয়স বলো।', 'Tell me how old you are.', 'noun clause — মনে রাখো।'),
        ex('ওখানে দাঁড়ানো লোকটি আমার কাকা।', 'The man standing there is my uncle.', 'who is বাদ — phrase।'),
      ],
      translate: [
        { bn: 'গরিব হওয়া সত্ত্বেও সে সৎ। (phrase দিয়ে লেখো)', en: 'In spite of his poverty, he is honest.', literal: 'In spite of he is poor, he is honest.', note: 'phrase-এ বাক্য বসে না।' },
        { bn: 'স্টেশনে পৌঁছে আমি টিকিট কাটলাম। (when দিয়ে লেখো)', en: 'When I reached the station, I bought a ticket.', note: 'clause-এ কর্তা ও ক্রিয়া।' },
        { bn: 'অসুস্থতার জন্য সে আসেনি।', en: 'He did not come because of his illness.' },
        { bn: 'ওখানে দাঁড়ানো লোকটি আমার কাকা।', en: 'The man standing there is my uncle.' },
      ],
      rightWrong: [
        { wrong: 'In spite of he was poor, he was honest.', right: 'In spite of being poor, he was honest.', why: 'phrase-এ বাক্য বসে না।' },
        { wrong: 'Walking down the road, a tree fell.', right: 'While I was walking down the road, a tree fell.', why: 'কর্তা আলাদা — clause রাখো।' },
        { wrong: 'Because of it rained, we stayed in.', right: 'Because of the rain, we stayed in.', why: 'because of + নামপদ।' },
      ],
      mistakes: [
        { title: 'ঝুলন্ত -ing phrase', body: '**Reaching the station, the train had left।** — ট্রেন স্টেশনে পৌঁছায়নি, আমি পৌঁছেছি। ঠিক: **When I reached the station, the train had left।**' },
        { title: 'কাল হারিয়ে যাওয়া', body: '**On reaching home** → **When I reach home** (বর্তমান অভ্যাস) না **When I reached home** (অতীত) — প্রসঙ্গ দেখে কাল ঠিক করো।' },
      ],
      realLife: 'সারাংশ লিখতে: **"Being short of funds, the club postponed the match. Players wishing to take part should register again."** — clause-এর বদলে phrase, কম শব্দে।',
      revision: [
        'phrase + কর্তা + সমাপিকা ক্রিয়া = clause।',
        'clause থেকে কর্তা-ক্রিয়া সরিয়ে -ing / to / preposition + নামপদ = phrase।',
        'in spite of / because of-এর পরে নামপদ বা -ing।',
        '-ing phrase-এর কর্তা আর প্রধান কর্তা এক হতে হবে।',
      ],
      items: [
        q('mcq', 1, 'phrase.vs_clause', { prompt: { en: 'a man of honesty', bn: 'clause-এ কোনটি?' }, options: ['a man who is honest', 'a man honestly', 'a man being honesty'], answer: 0, whyWrong: [null, 'ক্রিয়াবিশেষণ — অর্থ নেই।', 'ভুল গঠন।'] }, 'phrase → adjective clause — এই নিয়ম।'),
        q('mcq', 1, 'phrase.vs_clause', { prompt: { en: 'When he saw the police, he ran away.', bn: 'phrase দিয়ে কোনটি?' }, options: ['On seeing the police, he ran away.', 'On he saw the police, he ran away.', 'Seen the police, he ran away.'], answer: 0, whyWrong: [null, 'on-এর পরে বাক্য নয়।', 'V3 এখানে চলে না।'] }, 'on + -ing — এই নিয়ম।'),
        q('mcq', 2, 'phrase.vs_clause', { prompt: { en: 'Though he was poor, he was honest.', bn: 'phrase দিয়ে কোনটি?' }, options: ['In spite of he was poor, he was honest.', 'In spite of his poverty, he was honest.', 'In spite poor, he was honest.'], answer: 1, whyWrong: ['in spite of-এর পরে বাক্য নয়।', null, 'of আর নামপদ নেই।'] }, 'in spite of + নামপদ।'),
        q('mcq', 2, 'phrase.vs_clause', { prompt: { en: 'at sunrise', bn: 'clause-এ কোনটি?' }, options: ['when the sun rises', 'when sunrise', 'the sun rising'], answer: 0, whyWrong: [null, 'ক্রিয়া নেই।', 'এটা এখনও phrase।'] }, 'কর্তা + ক্রিয়া যোগ।'),
        q('mcq', 3, 'phrase.vs_clause', { prompt: { bn: 'কোন বাক্যে -ing phrase ভুলভাবে বসেছে?' }, options: ['Seeing the police, the thief ran away.', 'Walking down the road, a tree fell on me.', 'Hearing the news, she started crying.'], answer: 1, whyWrong: ['ঠিক — কর্তা এক।', null, 'ঠিক — কর্তা এক।'] }, 'গাছ হাঁটছিল না — কর্তা আলাদা।'),
        q('mcq', 3, 'phrase.vs_clause', { prompt: { en: 'Tell me your age.', bn: 'noun clause দিয়ে কোনটি?' }, options: ['Tell me how old are you.', 'Tell me how old you are.', 'Tell me that your age.'], answer: 1, whyWrong: ['প্রশ্নের ক্রম নয়।', null, 'ভুল গঠন।'] }, 'কর্তা + ক্রিয়া।'),
        q('fill', 1, 'phrase.vs_clause', { prompt: { en: 'He did not come because ___ his illness.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['of'] }, 'because of + নামপদ।'),
        q('fill', 2, 'phrase.vs_clause', { prompt: { en: 'The man ___ there is my uncle. (stand)', bn: '"who is standing" — phrase রূপ।' }, accept: ['standing'] }, 'who is বাদ — -ing।'),
        q('error', 2, 'phrase.vs_clause', { prompt: TAP, segments: ['Because of', 'it rained heavily,', 'the match was cancelled.'], wrong: 1, fix: 'the heavy rain,' }, 'because of + নামপদ।'),
        q('error', 3, 'phrase.vs_clause', { prompt: TAP, segments: ['Reaching the station,', 'the train', 'had already left.'], wrong: 0, fix: 'When I reached the station,' }, 'কর্তা আলাদা — clause লাগে।'),
        q('correct', 2, 'phrase.vs_clause', { prompt: { en: 'In spite of he was rich, he lived simply.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['In spite of being rich, he lived simply.', 'In spite of his wealth, he lived simply.', 'Though he was rich, he lived simply.', 'Although he was rich, he lived simply.', 'Despite being rich, he lived simply.', 'Despite his wealth, he lived simply.'] }, 'phrase-এ বাক্য বসে না।'),
        q('translate', 2, 'phrase.vs_clause', { prompt: { bn: 'স্টেশনে পৌঁছে আমি টিকিট কাটলাম। (when দিয়ে লেখো)' }, accept: ['When I reached the station, I bought a ticket.', 'When I reached the station, I bought the ticket.', 'When I got to the station, I bought a ticket.', 'I bought a ticket when I reached the station.'] }, 'clause — কর্তা ও ক্রিয়া।'),
        q('translate', 3, 'phrase.vs_clause', { prompt: { bn: 'গরিব হওয়া সত্ত্বেও সে সৎ। (phrase দিয়ে লেখো)' }, accept: ['In spite of his poverty, he is honest.', 'In spite of her poverty, she is honest.', 'In spite of being poor, he is honest.', 'In spite of being poor, she is honest.', 'Despite his poverty, he is honest.', 'Despite her poverty, she is honest.', 'Despite being poor, he is honest.', 'Despite being poor, she is honest.'] }, 'in spite of + নামপদ বা -ing।'),
      ],
    }),
  ],
};
