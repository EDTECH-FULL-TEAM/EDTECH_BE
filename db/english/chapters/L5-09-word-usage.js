'use strict';

/**
 * L5-09 Word Usage. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: one word working as several parts of speech (fast, light, round, back, present) and how to tell which from
 * the sentence; word families (decide / decision / decisive / decisively) for the "right form of the word" exam
 * question; and collocations with make / do, take / have, give / pay.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L5-09-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-09',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'শব্দের ব্যবহার: একই শব্দ নানা পদে (fast, light, round, back); শব্দ-পরিবার আর ঠিক রূপ বাছাই (decide / decision / decisive); আর শব্দজোড়া — make / do, take / have, give / pay।',
    en: 'Word usage: one word as many parts of speech, word families and the right form, and collocations.',
  },
  prerequisites: ['L0-03', 'L5-02'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'One word, many parts of speech', bn: 'একই শব্দ, নানা পদ' },
      minutes: 12,
      concepts: ['usage.parts_of_speech'],
      learn: 'ইংরেজিতে অনেক শব্দ বানান না বদলেই **আলাদা পদ** হিসেবে কাজ করে — কোন পদ, তা ঠিক হয় **বাক্যে তার কাজ** দেখে। **fast**: He is a **fast** runner (বিশেষণ) / He runs **fast** (ক্রিয়াবিশেষণ) / Muslims **fast** in Ramadan (ক্রিয়া) / a long **fast** (নামপদ — উপবাস)। **light**: Switch on the **light** (নামপদ) / a **light** bag (বিশেষণ) / **Light** the lamp (ক্রিয়া)। কৌশল: শব্দটার আগে-পরে কী আছে দেখো — **a / the**-র পরে নামপদ, নামপদের আগে বিশেষণ, কর্তার পরে ক্রিয়া।',
      why: 'পরীক্ষায় "What part of speech is the underlined word?" প্রশ্ন আসে, আর reading comprehension-এ একই শব্দের আলাদা অর্থ না বুঝলে বাক্যের মানে গুলিয়ে যায়। এই দক্ষতা থাকলে নতুন শব্দও বাক্যে কী কাজ করছে বোঝা যায় — অভিধানে কোন অর্থটা খুঁজতে হবে, সেটাও ঠিক হয়।',
      concept: `**একই শব্দ, চার পদ**

| শব্দ | নামপদ | ক্রিয়া | বিশেষণ | ক্রিয়াবিশেষণ |
|---|---|---|---|---|
| fast | a three-day **fast** | They **fast** on Monday. | a **fast** train | He runs **fast**. |
| light | Switch on the **light**. | **Light** the candle. | a **light** bag | travel **light** |
| round | the first **round** | **Round** off the number. | a **round** table | Turn **round**. |
| back | my **back** hurts | **Back** the car. | the **back** door | Come **back**. |
| present | a birthday **present** | **Present** your report. | the **present** chairman | — |
| well | a deep **well** | Tears **welled** up. | I am **well**. | She sings **well**. |

**পদ চেনার সূত্র**

| আগে / পরে | পদ |
|---|---|
| a / an / the / my-র পরে | নামপদ |
| নামপদের ঠিক আগে | বিশেষণ |
| কর্তার পরে, কাল বোঝায় | ক্রিয়া |
| ক্রিয়ার পরে, কীভাবে বোঝায় | ক্রিয়াবিশেষণ |`,
      explain: `**উচ্চারণে জোর বদলায় — present, record, object:**
| শব্দ | নামপদ / বিশেষণ (প্রথমে জোর) | ক্রিয়া (শেষে জোর) |
|---|---|---|
| present | **PRE**-sent (উপহার / বর্তমান) | pre-**SENT** (উপস্থাপন করা) |
| record | **RE**-cord (রেকর্ড) | re-**CORD** (লিপিবদ্ধ করা) |
| object | **OB**-ject (বস্তু) | ob-**JECT** (আপত্তি করা) |
| conduct | **CON**-duct (আচরণ) | con-**DUCT** (পরিচালনা করা) |
| permit | **PER**-mit (অনুমতিপত্র) | per-**MIT** (অনুমতি দেওয়া) |

**hard / hardly, late / lately — -ly যোগ করলে অর্থ বদলায়:**
- He works **hard**. (কঠোর পরিশ্রম) — **hardly** = প্রায় নয়: He **hardly** works.
- She came **late**. (দেরিতে) — **lately** = সম্প্রতি।

**that — চার পদ:**
- **That** is my house. (সর্বনাম)
- **That** boy is tall. (বিশেষণ)
- I know **that** he is honest. (সংযোজক)
- It is not **that** difficult. (ক্রিয়াবিশেষণ — কথ্য)

শব্দের পদ চেনার অভ্যাস করার জন্য খবরের কাগজের একটা অনুচ্ছেদ নাও, আর পাঁচটা শব্দের নিচে দাগ দিয়ে লেখো কোনটা কোন পদ। প্রথমে ধীরে হবে, কয়েক দিনেই চোখ চেনা হয়ে যাবে।

**মনে রাখার উপায়:** "শব্দ দেখে নয়, কাজ দেখে পদ — আগে-পরের শব্দ দেখো।"

**পরীক্ষার ফাঁদ:** "He works hardly to pass." → **He works hard to pass.** (hardly = প্রায় নয়)`,
      rules: [
        { formula: 'part of speech = the word\'s job in the sentence', note: 'বানান নয়, কাজ দেখে পদ।' },
        { formula: 'PREsent (noun) · preSENT (verb) · hard (with effort) / hardly (almost not)', note: 'জোর বা -ly অর্থ বদলায়।' },
      ],
      examples: [
        ex('সে খুব জোরে দৌড়োয়।', 'He runs fast.', 'fast — ক্রিয়াবিশেষণ।'),
        ex('এটা একটা দ্রুতগামী ট্রেন।', 'This is a fast train.', 'fast — বিশেষণ।'),
        ex('প্রদীপটা জ্বালাও।', 'Light the lamp.', 'light — ক্রিয়া।'),
        ex('ব্যাগটা হালকা।', 'The bag is light.', 'light — বিশেষণ।'),
        ex('সে কঠোর পরিশ্রম করে।', 'She works hard.', 'hard — ক্রিয়াবিশেষণ।'),
        ex('সে প্রায় কিছুই খায় না।', 'He hardly eats anything.', 'hardly = প্রায় নয়।'),
      ],
      translate: [
        { bn: 'সে কঠোর পরিশ্রম করে।', en: 'She works hard.', literal: 'She works hardly.', note: 'hardly = প্রায় নয়।' },
        { bn: 'প্রদীপটা জ্বালাও।', en: 'Light the lamp.', note: 'light — ক্রিয়া।' },
        { bn: 'সম্প্রতি আমি খুব ব্যস্ত।', en: 'I have been very busy lately.' },
        { bn: 'পেছনের দরজাটা বন্ধ করো।', en: 'Close the back door.' },
      ],
      rightWrong: [
        { wrong: 'He works hardly to pass the exam.', right: 'He works hard to pass the exam.', why: 'hardly — প্রায় নয়।' },
        { wrong: 'She came lately to the meeting.', right: 'She came late to the meeting.', why: 'lately — সম্প্রতি।' },
        { wrong: 'He runs fastly.', right: 'He runs fast.', why: 'fastly শব্দ নেই।' },
      ],
      mistakes: [
        { title: 'fastly, hardly (পরিশ্রম অর্থে)', body: '**fast, hard** নিজেরাই ক্রিয়াবিশেষণ — fastly শব্দ নেই, hardly অন্য অর্থ।' },
        { title: 'well আর good', body: 'ক্রিয়ার পরে **well:** She sings **well** (sings good ✗)।' },
      ],
      realLife: 'খবর পড়ায়: **"The minister will present the budget today. A present of rupees two lakh was given to each flood victim. The fast train to Siliguri will run late tonight."**',
      revision: [
        'একই শব্দ নানা পদ: fast, light, round, back, present, well।',
        'পদ চেনো আগে-পরের শব্দ দেখে।',
        'PREsent / preSENT, REcord / reCORD — জোরে পদ বদলায়।',
        'hard / hardly, late / lately — -ly অর্থ বদলায়; fastly নেই।',
      ],
      items: [
        q('mcq', 1, 'usage.parts_of_speech', { prompt: { en: 'He runs FAST. — FAST is a(n):', bn: 'পদ বাছো।' }, options: ['adjective', 'adverb', 'noun'], answer: 1, whyWrong: ['নামপদের আগে নেই।', null, 'উপবাস অর্থে নয়।'] }, 'কীভাবে দৌড়োয় — adverb।'),
        q('mcq', 1, 'usage.parts_of_speech', { prompt: { en: 'LIGHT the lamp. — LIGHT is a(n):', bn: 'পদ বাছো।' }, options: ['verb', 'noun', 'adjective'], answer: 0, whyWrong: [null, 'আদেশের ক্রিয়া।', 'বর্ণনা নয়।'] }, 'light — verb — এই নিয়ম।'),
        q('mcq', 2, 'usage.parts_of_speech', { prompt: { en: 'She works very ___ to support her family.', bn: '"কঠোর পরিশ্রম"' }, options: ['hardly', 'hard', 'harder'], answer: 1, whyWrong: ['প্রায় নয়।', null, 'তুলনা নেই।'] }, 'hard — এই নিয়ম।'),
        q('mcq', 2, 'usage.parts_of_speech', { prompt: { en: 'I have not seen him ___.', bn: '"সম্প্রতি"' }, options: ['late', 'lately', 'later'], answer: 1, whyWrong: ['দেরিতে।', null, 'পরে।'] }, 'lately — এই নিয়ম।'),
        q('mcq', 3, 'usage.parts_of_speech', { prompt: { en: 'The students OBJECTED to the new rule. — Stress falls on:', bn: 'ক্রিয়া — জোর কোথায়?' }, options: ['OB-jected', 'ob-JECT-ed', 'equal on both'], answer: 1, whyWrong: ['নামপদে প্রথমে জোর।', null, 'নয়।'] }, 'ক্রিয়ায় শেষে জোর।'),
        q('mcq', 3, 'usage.parts_of_speech', { prompt: { en: 'She sings very ___.', bn: 'ক্রিয়ার পরে।' }, options: ['good', 'well', 'nicely good'], answer: 1, whyWrong: ['বিশেষণ।', null, 'ভুল।'] }, 'well — ক্রিয়াবিশেষণ।'),
        q('fill', 1, 'usage.parts_of_speech', { prompt: { en: 'He can ___ speak; he has a sore throat. (hard / hardly)', bn: '"প্রায় কথা বলতে পারছে না"' }, accept: ['hardly'] }, 'hardly — এই নিয়ম।'),
        q('fill', 2, 'usage.parts_of_speech', { prompt: { en: 'Please come ___ by six o\'clock.', bn: '"ফিরে এসো"' }, accept: ['back'] }, 'back — ক্রিয়াবিশেষণ।'),
        q('error', 2, 'usage.parts_of_speech', { prompt: TAP, segments: ['The new express', 'runs very fastly', 'between the two cities.'], wrong: 1, fix: 'runs very fast' }, 'fastly শব্দ নেই।'),
        q('error', 3, 'usage.parts_of_speech', { prompt: TAP, segments: ['My father', 'works hardly', 'from morning till night.'], wrong: 1, fix: 'works hard' }, 'hard — পরিশ্রম।'),
        q('correct', 2, 'usage.parts_of_speech', { prompt: { en: 'She dances good.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She dances well.'] }, 'well — এই নিয়ম।'),
        q('translate', 2, 'usage.parts_of_speech', { prompt: { bn: 'পেছনের দরজাটা বন্ধ করো।' }, accept: ['Close the back door.', 'Shut the back door.', 'Please close the back door.'] }, 'back — বিশেষণ।'),
        q('translate', 3, 'usage.parts_of_speech', { prompt: { bn: 'সম্প্রতি আমি খুব ব্যস্ত।' }, accept: ['I have been very busy lately.', 'Lately I have been very busy.', 'I have been very busy recently.', 'Recently I have been very busy.'] }, 'lately — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Word families and the right form', bn: 'শব্দ-পরিবার আর ঠিক রূপ' },
      minutes: 12,
      concepts: ['usage.word_forms'],
      learn: 'একটা মূল থেকে নামপদ, ক্রিয়া, বিশেষণ, ক্রিয়াবিশেষণ — চারটে রূপ তৈরি হয়: **decide** (ক্রিয়া) → **decision** (নামপদ) → **decisive** (বিশেষণ) → **decisively** (ক্রিয়াবিশেষণ)। পরীক্ষায় প্রায়ই বন্ধনীতে মূল শব্দ দিয়ে ফাঁকা দেওয়া থাকে — "He took a quick ___ (decide)." — তখন ফাঁকার **জায়গা দেখে** পদ ঠিক করো (a quick-এর পরে → নামপদ → **decision**), তারপর ঠিক রূপ লেখো।',
      why: 'WBCS, SSC আর স্কুলের পরীক্ষায় "Fill in the blanks with the correct form of the word in brackets" খুব নিয়মিত। আবার লেখায় "He is a success man" বা "Thank you for your kindly help"-এর মতো ভুল — ঠিক শব্দ, ভুল রূপ — খুব চোখে পড়ে। শব্দ-পরিবার একসঙ্গে শিখলে একটা শব্দ থেকে চারটে শেখা হয়।',
      concept: `**শব্দ-পরিবার**

| ক্রিয়া | নামপদ | বিশেষণ | ক্রিয়াবিশেষণ |
|---|---|---|---|
| decide | decision | decisive | decisively |
| succeed | success | successful | successfully |
| create | creation | creative | creatively |
| differ | difference | different | differently |
| attract | attraction | attractive | attractively |
| care | care | careful / careless | carefully |
| — | beauty | beautiful | beautifully |
| strengthen | strength | strong | strongly |
| widen | width | wide | widely |
| — | danger | dangerous | dangerously |

**ফাঁকার জায়গা → পদ**

| ফাঁকার জায়গা | পদ | উদাহরণ |
|---|---|---|
| a / the / my-র পরে | নামপদ | a quick **decision** |
| নামপদের আগে / be-র পরে | বিশেষণ | a **successful** man / He is **successful**. |
| কর্তার পরে | ক্রিয়া | They **succeed**. |
| ক্রিয়ার পরে / বিশেষণের আগে | ক্রিয়াবিশেষণ | He drove **carefully**. |`,
      explain: `**চেনা প্রত্যয়:**
| পদ | প্রত্যয় |
|---|---|
| নামপদ | -tion, -sion, -ment, -ness, -ity, -ance / -ence, -th |
| বিশেষণ | -ful, -less, -ous, -ive, -able / -ible, -al, -ic |
| ক্রিয়া | -ise / -ize, -en, -ify, -ate |
| ক্রিয়াবিশেষণ | -ly |

**উদাহরণে পদ্ধতি:**
"She answered the question ___ (confident)."
- ফাঁকা answered (ক্রিয়া)-র পরে → কীভাবে → ক্রিয়াবিশেষণ → **confidently।**

"There is no ___ (deny) that he is talented."
- no-র পরে → নামপদ → **denying / denial** — "There is no denying" — স্থির রূপ।

**-ly সবসময় ক্রিয়াবিশেষণ নয়:**
- friendly, lovely, lonely, ugly, costly — এরা **বিশেষণ।**
- "He spoke friendly" ✗ → He spoke **in a friendly way**.

**কিছু অনিয়মিত পরিবার:**
| বিশেষণ | নামপদ |
|---|---|
| long | length |
| strong | strength |
| deep | depth |
| high | height |
| true | truth |
| brave | bravery |

রূপ বাছার সময় দু-বার ভাবো — প্রথমে জায়গা দেখে পদ ঠিক করো, তারপর সেই পদের প্রত্যয় বসাও। শুধু "শুনতে ভালো লাগছে" বলে উত্তর দিও না; এই দুই ধাপ মানলে প্রায় সব প্রশ্ন ঠিক হবে।

**মনে রাখার উপায়:** "আগে জায়গা দেখে পদ, তারপর প্রত্যয় — a ___ = নামপদ, ___ man = বিশেষণ, verb ___ = -ly।"

**পরীক্ষার ফাঁদ:** "He is a success businessman." → **He is a successful businessman.** (নামপদের আগে বিশেষণ)`,
      rules: [
        { formula: 'a / the + noun · adjective + noun · subject + verb · verb + adverb', note: 'ফাঁকার জায়গা দেখে পদ।' },
        { formula: '-tion / -ment / -ness (noun) · -ful / -ous / -ive (adj) · -ise / -en (verb) · -ly (adverb)', note: 'প্রত্যয় দেখে রূপ।' },
      ],
      examples: [
        ex('সে দ্রুত সিদ্ধান্ত নিল।', 'He took a quick decision.', 'a quick-এর পরে নামপদ।'),
        ex('তিনি একজন সফল ব্যবসায়ী।', 'He is a successful businessman.', 'নামপদের আগে বিশেষণ।'),
        ex('সে আত্মবিশ্বাসের সঙ্গে উত্তর দিল।', 'She answered confidently.', 'ক্রিয়ার পরে ক্রিয়াবিশেষণ।'),
        ex('নদীটার গভীরতা কত?', 'What is the depth of the river?', 'deep → depth — মনে রাখো।'),
        ex('তারা রাস্তাটা চওড়া করছে।', 'They are widening the road.', 'wide → widen — মনে রাখো।'),
        ex('সে বন্ধুসুলভভাবে কথা বলল।', 'He spoke in a friendly way.', 'friendly — বিশেষণ।'),
      ],
      translate: [
        { bn: 'তিনি একজন সফল ব্যবসায়ী।', en: 'He is a successful businessman.', literal: 'He is a success businessman.', note: 'বিশেষণ — successful।' },
        { bn: 'সে বন্ধুসুলভভাবে কথা বলল।', en: 'He spoke in a friendly way.', literal: 'He spoke friendly.', note: 'friendly — বিশেষণ।' },
        { bn: 'সে দ্রুত সিদ্ধান্ত নিল।', en: 'He took a quick decision.' },
        { bn: 'নদীটার গভীরতা কত?', en: 'What is the depth of the river?' },
      ],
      rightWrong: [
        { wrong: 'He is a success businessman.', right: 'He is a successful businessman.', why: 'নামপদের আগে বিশেষণ।' },
        { wrong: 'Thank you for your kindly help.', right: 'Thank you for your kind help.', why: 'নামপদের আগে বিশেষণ — kind।' },
        { wrong: 'What is the long of this room?', right: 'What is the length of this room?', why: 'নামপদ — length।' },
      ],
      mistakes: [
        { title: '-ly মানেই ক্রিয়াবিশেষণ ভাবা', body: '**friendly, lovely, costly, lonely** — এরা বিশেষণ।' },
        { title: 'বিশেষণ দিয়ে ক্রিয়ার বর্ণনা', body: '**He answered confident** ✗ → **confidently।** — মনে রাখো।' },
      ],
      realLife: 'আবেদনে: **"I am a creative and hard-working person. I completed my training successfully and took the decision to apply for this post. I believe my strength is my attention to detail."**',
      revision: [
        'decide → decision → decisive → decisively — মনে রাখো।',
        'succeed → success → successful → successfully — মনে রাখো।',
        'জায়গা দেখে পদ: a ___ = নামপদ; ___ + নামপদ = বিশেষণ; ক্রিয়া + ___ = ক্রিয়াবিশেষণ।',
        'long → length, strong → strength, deep → depth; friendly, lovely — বিশেষণ।',
      ],
      items: [
        q('mcq', 1, 'usage.word_forms', { prompt: { en: 'He took a quick ___. (decide)', bn: 'ঠিক রূপ বাছো।' }, options: ['decide', 'decision', 'decisive'], answer: 1, whyWrong: ['ক্রিয়া।', null, 'বিশেষণ।'] }, 'a quick-এর পরে নামপদ।'),
        q('mcq', 1, 'usage.word_forms', { prompt: { en: 'She is a ___ doctor. (success)', bn: 'ঠিক রূপ বাছো।' }, options: ['success', 'successful', 'successfully'], answer: 1, whyWrong: ['নামপদ।', null, 'ক্রিয়াবিশেষণ।'] }, 'নামপদের আগে বিশেষণ।'),
        q('mcq', 2, 'usage.word_forms', { prompt: { en: 'He answered all the questions ___. (confident)', bn: 'ঠিক রূপ বাছো।' }, options: ['confident', 'confidence', 'confidently'], answer: 2, whyWrong: ['বিশেষণ।', 'নামপদ।', null] }, 'ক্রিয়ার পরে ক্রিয়াবিশেষণ।'),
        q('mcq', 2, 'usage.word_forms', { prompt: { en: 'What is the ___ of this table? (long)', bn: 'ঠিক রূপ বাছো।' }, options: ['long', 'length', 'longly'], answer: 1, whyWrong: ['বিশেষণ।', null, 'শব্দ নেই।'] }, 'the-র পরে নামপদ — length।'),
        q('mcq', 3, 'usage.word_forms', { prompt: { en: 'The government is planning to ___ the road. (wide)', bn: 'to-র পরে ক্রিয়া।' }, options: ['wide', 'width', 'widen'], answer: 2, whyWrong: ['বিশেষণ।', 'নামপদ।', null] }, 'wide → widen — এই নিয়ম।'),
        q('mcq', 3, 'usage.word_forms', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He smiled at me friendly.', 'He smiled at me in a friendly way.', 'He smiled at me friendlily.'], answer: 1, whyWrong: ['friendly — বিশেষণ।', null, 'শব্দ নেই।'] }, 'in a friendly way — এই নিয়ম।'),
        q('fill', 1, 'usage.word_forms', { prompt: { en: 'Please drive ___. (careful)', bn: 'ঠিক রূপ লেখো।' }, accept: ['carefully'] }, 'ক্রিয়াবিশেষণ।'),
        q('fill', 2, 'usage.word_forms', { prompt: { en: 'There is a big ___ between the two plans. (differ)', bn: 'ঠিক রূপ লেখো।' }, accept: ['difference'] }, 'a big-এর পরে নামপদ।'),
        q('error', 2, 'usage.word_forms', { prompt: TAP, segments: ['He is', 'a very success', 'businessman in our town.'], wrong: 1, fix: 'a very successful' }, 'বিশেষণ।'),
        q('error', 3, 'usage.word_forms', { prompt: TAP, segments: ['Thank you', 'for your kindly help', 'during my illness.'], wrong: 1, fix: 'for your kind help' }, 'বিশেষণ — kind।'),
        q('correct', 2, 'usage.word_forms', { prompt: { en: 'What is the deep of this well?', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['What is the depth of this well?', 'How deep is this well?'] }, 'depth — এই নিয়ম।'),
        q('translate', 2, 'usage.word_forms', { prompt: { bn: 'সে দ্রুত সিদ্ধান্ত নিল।' }, accept: ['He took a quick decision.', 'She took a quick decision.', 'He made a quick decision.', 'She made a quick decision.', 'He decided quickly.', 'She decided quickly.'] }, 'decision — এই নিয়ম।'),
        q('translate', 3, 'usage.word_forms', { prompt: { bn: 'তিনি একজন সফল ব্যবসায়ী।' }, accept: ['He is a successful businessman.', 'She is a successful businesswoman.', 'She is a successful businessperson.', 'He is a successful businessperson.'] }, 'successful — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Collocations: make / do, take / have, give / pay', bn: 'শব্দজোড়া — make / do, take / have, give / pay' },
      minutes: 14,
      concepts: ['usage.collocations'],
      learn: 'ইংরেজিতে কিছু নামপদ নির্দিষ্ট ক্রিয়ার সঙ্গেই বসে — এদের **collocation** বলে। বাংলায় সব জায়গায় "করা", ইংরেজিতে কোথাও **make**, কোথাও **do**: **make** — নতুন কিছু তৈরি বা ফল (make a plan, make a mistake, make money, make a noise, make a decision); **do** — কাজ, দায়িত্ব (do homework, do your duty, do business, do someone a favour)। **take** (take a bath, take a photo, take a break, take an exam), **have** (have lunch, have a look, have fun), **give** (give a speech, give advice), **pay** (pay attention, pay a visit, pay a compliment)।',
      why: 'make / do-র ভুল বাঙালি শিক্ষার্থীদের সবচেয়ে চেনা ভুলগুলোর একটা — "do a mistake", "make homework", "do a decision"। পরীক্ষার fill in the blanks আর error spotting-এ এগুলো নিয়মিত আসে। ঠিক collocation-এ লেখা ইংরেজি স্বাভাবিক শোনায়, ভুল জোড়ায় বাক্য ব্যাকরণে ঠিক হলেও বিদেশি কানে অদ্ভুত লাগে।',
      concept: `**make — তৈরি, ফল**
| make + |
|---|
| a plan, a decision, a mistake, a promise, a noise |
| money, progress, an effort, a list, a phone call |
| friends, an excuse, a suggestion, a complaint |

**do — কাজ, দায়িত্ব**
| do + |
|---|
| homework, housework, the dishes, the shopping |
| your duty, your best, a job, business, exercise |
| someone a favour, harm, good, damage |

**take / have**
| take + | have + |
|---|---|
| a bath, a photo, a break, an exam | breakfast / lunch / dinner |
| a seat, a decision (ব্রিটিশে make-ও চলে) | a look, a rest, fun, a good time |
| care of, part in, place | a bath (ব্রিটিশ), a party |

**give / pay**
| give + | pay + |
|---|---|
| a speech, advice, a reason, an answer | attention, a visit, a compliment |
| a hand (সাহায্য), a call | respect, a fine, tribute |`,
      explain: `**make বনাম do — একটা সূত্র:**
- **make** — শেষে কিছু একটা তৈরি হয় বা ফল থাকে: a cake, a plan, a mistake (একটা ভুল "তৈরি" হল), noise।
- **do** — একটা কাজ সম্পন্ন করা, প্রায়ই অনির্দিষ্ট: do **something**, do **nothing**, do **work**, do **the cooking**।
- সূত্র সব জায়গায় খাটে না — make **the bed** (বিছানা গোছানো), do **a favour** — এগুলো আলাদা করে মুখস্থ।

**take place বনাম take part:**
- The meeting will **take place** on Monday. (অনুষ্ঠিত হবে)
- She **took part** in the debate. (অংশ নিল)

**pay attention — give attention নয়:**
- Please **pay attention** to the teacher.

**বাংলা "করা" থেকে ভুল:**
| বাংলা | ✗ | ✓ |
|---|---|---|
| ভুল করা | do a mistake | make a mistake |
| হোমওয়ার্ক করা | make homework | do homework |
| চেষ্টা করা | do an effort | make an effort |
| উপকার করা | make a favour | do a favour |
| ব্যায়াম করা | make exercise | do exercise |
| প্রশংসা করা | do a compliment | pay a compliment |
| বক্তৃতা দেওয়া | do a speech | give / make a speech |

collocation শেখার সবচেয়ে ভালো উপায় হলো শব্দজোড়া হিসেবে খাতায় লেখা — শুধু "mistake" নয়, "make a mistake"। পড়ার সময় কোনো নামপদের আগে কোন ক্রিয়া বসেছে, সেটা খেয়াল করো আর জোড়াটা টুকে রাখো।

**মনে রাখার উপায়:** "তৈরি হলে make, কাজ সারলে do; মনোযোগ pay, বক্তৃতা give।"

**পরীক্ষার ফাঁদ:** "Please do me a favour and make your homework." → **Please do me a favour and do your homework.**`,
      rules: [
        { formula: 'make (create / result): a plan, a mistake, a decision, money, noise', note: 'তৈরি বা ফল — make।' },
        { formula: 'do (task / duty): homework, your duty, a favour, exercise · pay attention · give a speech', note: 'কাজ — do; বাকি জোড়া মুখস্থ।' },
      ],
      examples: [
        ex('আমি একটা পরিকল্পনা করেছি।', 'I have made a plan.', 'make a plan — মনে রাখো।'),
        ex('হোমওয়ার্ক শেষ করো।', 'Do your homework.', 'do homework — মনে রাখো।'),
        ex('আমার একটা উপকার করবে?', 'Can you do me a favour?', 'do a favour — মনে রাখো।'),
        ex('শিক্ষকের কথায় মন দাও।', 'Pay attention to the teacher.', 'pay attention — মনে রাখো।'),
        ex('সভা সোমবার অনুষ্ঠিত হবে।', 'The meeting will take place on Monday.', 'take place — মনে রাখো।'),
        ex('তিনি একটা সুন্দর বক্তৃতা দিলেন।', 'He gave a fine speech.', 'give a speech — মনে রাখো।'),
      ],
      translate: [
        { bn: 'আমার একটা উপকার করবে?', en: 'Can you do me a favour?', literal: 'Can you make me a favour?', note: 'do a favour — মনে রাখো।' },
        { bn: 'আমি রোজ সকালে ব্যায়াম করি।', en: 'I do exercise every morning.', literal: 'I make exercise every morning.', note: 'do exercise — মনে রাখো।' },
        { bn: 'আমি একটা পরিকল্পনা করেছি।', en: 'I have made a plan.' },
        { bn: 'সভা সোমবার অনুষ্ঠিত হবে।', en: 'The meeting will take place on Monday.' },
      ],
      rightWrong: [
        { wrong: 'I have made my homework.', right: 'I have done my homework.', why: 'do homework — মনে রাখো।' },
        { wrong: 'Please give attention to the board.', right: 'Please pay attention to the board.', why: 'pay attention — মনে রাখো।' },
        { wrong: 'You must do an effort to improve.', right: 'You must make an effort to improve.', why: 'make an effort — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'do a decision — ভুল ব্যবহার', body: '**make a decision** (ব্রিটিশে **take a decision**-ও চলে) — do a decision ✗।' },
        { title: 'make a favour — ভুল ব্যবহার', body: '**do someone a favour** — make নয়।' },
      ],
      realLife: 'অফিসের কথা: **"Let\'s make a plan for the week. Rina will do the accounts, and I will make the phone calls. Please pay attention to the deadline — the meeting will take place on Friday, and the manager will give a short speech."**',
      revision: [
        'make: a plan, a decision, a mistake, an effort, money, noise, a promise — মনে রাখো।',
        'do: homework, housework, your duty, your best, exercise, a favour, business — মনে রাখো।',
        'take: a bath, a photo, a break, part, place; have: lunch, a look, fun — মনে রাখো।',
        'give: a speech, advice; pay: attention, a visit, a compliment — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'usage.collocations', { prompt: { en: 'Can you ___ me a favour?', bn: 'ঠিক ক্রিয়া বাছো।' }, options: ['make', 'do', 'give'], answer: 1, whyWrong: ['make নয়।', null, 'give নয়।'] }, 'do a favour — এই নিয়ম।'),
        q('mcq', 1, 'usage.collocations', { prompt: { en: 'Please ___ attention to the instructions.', bn: 'ঠিক ক্রিয়া বাছো।' }, options: ['give', 'pay', 'do'], answer: 1, whyWrong: ['give attention প্রচলিত নয়।', null, 'do নয়।'] }, 'pay attention — এই নিয়ম।'),
        q('mcq', 2, 'usage.collocations', { prompt: { en: 'You must ___ an effort to speak English every day.', bn: 'ঠিক ক্রিয়া বাছো।' }, options: ['do', 'make', 'take'], answer: 1, whyWrong: ['do নয়।', null, 'take নয়।'] }, 'make an effort — এই নিয়ম।'),
        q('mcq', 2, 'usage.collocations', { prompt: { en: 'The wedding will ___ place in December.', bn: '"অনুষ্ঠিত হবে"' }, options: ['take', 'make', 'have'], answer: 0, whyWrong: [null, 'make নয়।', 'have নয়।'] }, 'take place — এই নিয়ম।'),
        q('mcq', 3, 'usage.collocations', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I do exercise every morning.', 'I make exercise every morning.', 'I give exercise every morning.'], answer: 0, whyWrong: [null, 'make নয়।', 'give নয়।'] }, 'do exercise — এই নিয়ম।'),
        q('mcq', 3, 'usage.collocations', { prompt: { en: 'The chief guest ___ a short speech.', bn: '"বক্তৃতা দিলেন"' }, options: ['did', 'gave', 'paid'], answer: 1, whyWrong: ['do নয়।', null, 'pay নয়।'] }, 'give a speech — এই নিয়ম।'),
        q('fill', 1, 'usage.collocations', { prompt: { en: 'Don\'t ___ a noise; the baby is asleep. (make / do)', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['make'] }, 'make a noise — এই নিয়ম।'),
        q('fill', 2, 'usage.collocations', { prompt: { en: 'Rina ___ part in the quiz last year. (take — অতীত)', bn: '"অংশ নিয়েছিল"' }, accept: ['took'] }, 'take part — এই নিয়ম।'),
        q('error', 2, 'usage.collocations', { prompt: TAP, segments: ['Every evening', 'my sister makes', 'her homework at the table.'], wrong: 1, fix: 'my sister does' }, 'do homework — এই নিয়ম।'),
        q('error', 3, 'usage.collocations', { prompt: TAP, segments: ['Before the exam,', 'the teacher did us', 'some useful suggestions.'], wrong: 1, fix: 'the teacher gave us' }, 'give / make a suggestion — do নয়।'),
        q('correct', 2, 'usage.collocations', { prompt: { en: 'Please give attention to the board.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Please pay attention to the board.'] }, 'pay attention — এই নিয়ম।'),
        q('translate', 2, 'usage.collocations', { prompt: { bn: 'আমার একটা উপকার করবে?' }, accept: ['Can you do me a favour?', 'Could you do me a favour?', 'Will you do me a favour?', 'Would you do me a favour?', 'Can you do me a favor?', 'Could you do me a favor?'] }, 'do a favour — এই নিয়ম।'),
        q('translate', 3, 'usage.collocations', { prompt: { bn: 'আমি রোজ সকালে ব্যায়াম করি।' }, accept: ['I do exercise every morning.', 'I exercise every morning.', 'I do exercises every morning.', 'Every morning I exercise.'] }, 'do exercise — এই নিয়ম।'),
      ],
    }),
  ],
};
