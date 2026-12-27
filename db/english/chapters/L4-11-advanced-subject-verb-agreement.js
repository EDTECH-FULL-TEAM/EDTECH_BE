'use strict';

/**
 * L4-11 Advanced Subject-Verb Agreement. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: beyond L1-10. Long subjects with phrases in between, one of the …, one of those who …, the relative
 * pronoun agreeing with its noun; as well as / along with, not only … but also, either / neither and the nearest
 * subject; a number of vs the number of and proportion words (half, most, none, the majority); amounts, distances,
 * titles, many a, more than one; collective nouns, police / cattle / people, and uncountable nouns.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-11-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-11',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'কর্তা আর ক্রিয়ার মিলের উচ্চতর নিয়ম: মাঝখানে লম্বা phrase, one of the, one of those who; as well as, along with, either … or, neither … nor; a number of বনাম the number of; অর্ধেক, বেশিরভাগ, none; পরিমাণ, দূরত্ব, বইয়ের নাম, many a; সমষ্টিবাচক বিশেষ্য, police, cattle আর অগণনীয় বিশেষ্য।',
    en: 'Advanced subject-verb agreement: long subjects, one of, as well as, either / neither, a number of, proportions, amounts and collective nouns.',
  },
  prerequisites: ['L1-10', 'L4-05'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Long subjects and one of the', bn: 'লম্বা কর্তা, one of the আর one of those who' },
      minutes: 14,
      concepts: ['sva2.long_subject'],
      learn: 'কর্তা লম্বা হলে **মূল নামপদ** খুঁজে নাও — মাঝের phrase ক্রিয়াকে বদলায় না: **The quality of these mangoes is good.** (মূল কর্তা quality — একবচন)। **one of the + বহুবচন নামপদ + একবচন ক্রিয়া**: **One of my friends lives in Delhi.** কিন্তু **one of those who / that + বহুবচন ক্রিয়া**: **He is one of those students who work hard.** (who-র আগের নামপদ students — বহুবচন)।',
      why: 'SSC, ব্যাংক, WBCS — error spotting-এ "The quality of the apples are poor", "One of the boys have come" এমন বাক্য প্রায় প্রতিবার আসে। কারণ ক্রিয়ার ঠিক আগের নামপদটা বহুবচন হলে কান ভুল দিকে টানে। মূল কর্তা খুঁজতে শিখলে এই প্রশ্নগুলো নিশ্চিত নম্বর।',
      concept: `**মূল কর্তা খোঁজো — মাঝের phrase বাদ দাও**

| বাক্য | মূল কর্তা | ক্রিয়া |
|---|---|---|
| The quality **of these mangoes** is good. | quality | is |
| The price **of vegetables** has gone up. | price | has |
| The boys **on the last bench** are noisy. | boys | are |
| A list **of names** was put up. | list | was |

**one of the …**
| গঠন | ক্রিয়া | উদাহরণ |
|---|---|---|
| one of the + plural noun | একবচন | One of my friends **lives** in Delhi. |
| one of those + plural noun + who | বহুবচন (who-র পরে) | He is one of those boys who **work** hard. |
| the only one of those … who | একবচন | He is the only one of the boys who **works** hard. |

**who / which / that — আগের নামপদ অনুযায়ী ক্রিয়া**
- I, who **am** your friend, will help you.
- The books which **are** on the table are mine.`,
      explain: `**কেন one of those who-তে বহুবচন?**
"He is one of those boys who work hard." — কারা পরিশ্রম করে? **those boys** (অনেকজন); সে তাদের একজন। তাই who-র ক্রিয়া বহুবচন।

**the only one-এ আবার একবচন:** "He is the only one of the boys who works hard." — পরিশ্রম করে শুধু **একজন**।

**It is I who am … :** who-র আগে I, তাই am — It is I who **am** to blame. (পরীক্ষার ভাষা)

**কিছু লম্বা কর্তা:**
- **Each of the students** has a book. (each — একবচন)
- **Neither of the answers** is correct. (neither of — একবচন, পরীক্ষায়)
- **The number of mistakes** is small. (number — একবচন)

**কর্তা ক্রিয়ার পরে বসলে:**
- On the table **lie** two books. (কর্তা two books)
- Here **comes** the bus.

লম্বা বাক্যে ক্রিয়া ঠিক করার সময় প্রথমে নিজেকে প্রশ্ন করো — "কে বা কী কাজটা করছে?" তারপর মাঝের "of …", "in …", "with …" অংশগুলো আঙুল দিয়ে ঢেকে দাও। যা বাকি থাকে, সেটাই মূল কর্তা; তার সংখ্যা অনুযায়ী ক্রিয়া বসাও।

**মনে রাখার উপায়:** "of-এর পরের অংশ ঢেকে দাও; one of the — একবচন, one of those who — বহুবচন।"

**পরীক্ষার ফাঁদ:** "The quality of the apples are poor." → **The quality of the apples is poor.**`,
      rules: [
        { formula: 'head noun decides the verb: The price of onions has risen.', note: 'মাঝের phrase বাদ দিয়ে মূল নামপদ খোঁজো।' },
        { formula: 'one of the + plural noun + singular verb · one of those … who + plural verb', note: 'one of — একবচন; who-র ক্রিয়া আগের নামপদ অনুযায়ী।' },
      ],
      examples: [
        ex('এই আমগুলোর মান ভালো।', 'The quality of these mangoes is good.', 'মূল কর্তা quality।'),
        ex('সবজির দাম বেড়েছে।', 'The price of vegetables has gone up.', 'মূল কর্তা price।'),
        ex('আমার এক বন্ধু দিল্লিতে থাকে।', 'One of my friends lives in Delhi.', 'one of — একবচন।'),
        ex('যারা পরিশ্রম করে, সে তাদের একজন।', 'He is one of those boys who work hard.', 'who-র আগে boys — বহুবচন।'),
        ex('ছেলেদের মধ্যে শুধু সে-ই পরিশ্রম করে।', 'He is the only one of the boys who works hard.', 'the only one — একবচন।'),
        ex('দোষটা আমারই।', 'It is I who am to blame.', 'who-র আগে I — am।'),
      ],
      translate: [
        { bn: 'সবজির দাম বেড়েছে।', en: 'The price of vegetables has gone up.', literal: 'The price of vegetables have gone up.', note: 'মূল কর্তা price — একবচন।' },
        { bn: 'আমার এক বন্ধু দিল্লিতে থাকে।', en: 'One of my friends lives in Delhi.', note: 'one of — একবচন।' },
        { bn: 'এই আমগুলোর মান ভালো।', en: 'The quality of these mangoes is good.' },
        { bn: 'নামের একটা তালিকা টাঙানো হয়েছিল।', en: 'A list of names was put up.' },
      ],
      rightWrong: [
        { wrong: 'The quality of the apples are poor.', right: 'The quality of the apples is poor.', why: 'মূল কর্তা quality — একবচন।' },
        { wrong: 'One of the boys have come.', right: 'One of the boys has come.', why: 'one of — একবচন ক্রিয়া।' },
        { wrong: 'He is one of those men who works hard.', right: 'He is one of those men who work hard.', why: 'who-র আগে men — বহুবচন।' },
      ],
      mistakes: [
        { title: 'কাছের নামপদ দেখে ক্রিয়া', body: 'ক্রিয়ার ঠিক আগের নামপদ নয় — **মূল কর্তা** দেখো: The box **of chocolates is** here.' },
        { title: 'one of the + একবচন নামপদ', body: '**one of the boy** ভুল — **one of the boys** (নামপদ বহুবচন, ক্রিয়া একবচন)।' },
      ],
      realLife: 'প্রতিবেদনে: **"The cost of essential goods has risen sharply. One of the main reasons is the rise in fuel prices. The members of the committee are worried."**',
      revision: [
        'মাঝের phrase ঢেকে মূল কর্তা খোঁজো।',
        'one of the + বহুবচন নামপদ + একবচন ক্রিয়া।',
        'one of those … who + বহুবচন ক্রিয়া; the only one … who + একবচন।',
        'who / which / that-এর ক্রিয়া আগের নামপদ অনুযায়ী।',
      ],
      items: [
        q('mcq', 1, 'sva2.long_subject', { prompt: { en: 'The quality of these mangoes ___ good.', bn: 'ঠিক ক্রিয়া বাছো।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'কর্তা quality — একবচন।', 'বহুবচন নয়।'] }, 'মূল কর্তা quality।'),
        q('mcq', 1, 'sva2.long_subject', { prompt: { en: 'One of my cousins ___ in Mumbai.', bn: 'ঠিক ক্রিয়া বাছো।' }, options: ['live', 'lives', 'are living'], answer: 1, whyWrong: ['one — একবচন।', null, 'বহুবচন নয়।'] }, 'one of — একবচন।'),
        q('mcq', 2, 'sva2.long_subject', { prompt: { en: 'The price of onions ___ risen again.', bn: 'ঠিক ক্রিয়া বাছো।' }, options: ['have', 'has', 'are'], answer: 1, whyWrong: ['কর্তা price — একবচন।', null, 'are নয়।'] }, 'মূল কর্তা price।'),
        q('mcq', 2, 'sva2.long_subject', { prompt: { en: 'She is one of those teachers who ___ every student.', bn: 'who-র আগের নামপদ দেখো।' }, options: ['help', 'helps', 'is helping'], answer: 0, whyWrong: [null, 'who-র আগে teachers — বহুবচন।', 'একবচন নয়।'] }, 'one of those who — বহুবচন।'),
        q('mcq', 3, 'sva2.long_subject', { prompt: { en: 'He is the only one of the players who ___ the rules.', bn: '"শুধু একজন"' }, options: ['know', 'knows', 'are knowing'], answer: 1, whyWrong: ['the only one — একবচন।', null, 'বহুবচন নয়।'] }, 'the only one — একবচন।'),
        q('mcq', 3, 'sva2.long_subject', { prompt: { en: 'It is I who ___ responsible.', bn: 'who-র আগে I।' }, options: ['is', 'am', 'are'], answer: 1, whyWrong: ['I-এর সঙ্গে is নয়।', null, 'are নয়।'] }, 'who-র আগে I — am।'),
        q('fill', 1, 'sva2.long_subject', { prompt: { en: 'A list of names ___ put up on the board yesterday. (was / were)', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['was'] }, 'মূল কর্তা list।'),
        q('fill', 2, 'sva2.long_subject', { prompt: { en: 'The boys on the last bench ___ very noisy. (is / are)', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['are'] }, 'মূল কর্তা boys।'),
        q('error', 2, 'sva2.long_subject', { prompt: TAP, segments: ['The cost of these books', 'are too high', 'for poor students.'], wrong: 1, fix: 'is too high' }, 'মূল কর্তা cost।'),
        q('error', 3, 'sva2.long_subject', { prompt: TAP, segments: ['He is one of those writers', 'who writes', 'for children.'], wrong: 1, fix: 'who write' }, 'who-র আগে writers।'),
        q('correct', 2, 'sva2.long_subject', { prompt: { en: 'One of the girls have lost her bag.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['One of the girls has lost her bag.'] }, 'one of — একবচন।'),
        q('translate', 2, 'sva2.long_subject', { prompt: { bn: 'সবজির দাম বেড়েছে।' }, accept: ['The price of vegetables has gone up.', 'The price of vegetables has risen.', 'The price of vegetables has increased.', 'The prices of vegetables have gone up.', 'The prices of vegetables have risen.', 'Vegetable prices have gone up.', 'Vegetable prices have risen.'] }, 'মূল কর্তা অনুযায়ী ক্রিয়া।'),
        q('translate', 3, 'sva2.long_subject', { prompt: { bn: 'আমার এক বন্ধু দিল্লিতে থাকে।' }, accept: ['One of my friends lives in Delhi.', 'A friend of mine lives in Delhi.', 'My friend lives in Delhi.'] }, 'one of — একবচন।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'As well as, either … or, neither … nor', bn: 'as well as, along with বনাম either … or, neither … nor' },
      minutes: 12,
      concepts: ['sva2.linked_subjects'],
      learn: '**as well as, along with, together with, with, in addition to, accompanied by, besides, like** — এরা দ্বিতীয় নামপদকে কর্তার অংশ করে না; ক্রিয়া **প্রথম কর্তা** অনুযায়ী: **The teacher, as well as the students, was present.** কিন্তু **either … or, neither … nor, not only … but also, or, nor** — ক্রিয়া **কাছের কর্তা** অনুযায়ী: **Neither the students nor the teacher was present.** / **Neither the teacher nor the students were present.**',
      why: 'এই দুই দলের নিয়ম উল্টো — একটায় প্রথম কর্তা, অন্যটায় কাছের কর্তা। তাই পরীক্ষায় প্রশ্নকর্তা বারবার এদের মিশিয়ে প্রশ্ন বানান। "The captain along with his players were…", "Not only the students but also the teacher were…" — এই ধরনের ভুল চিনতে পারলে দ্রুত নম্বর।',
      concept: `**দল ১ — প্রথম কর্তা অনুযায়ী ক্রিয়া**

| সংযোজক | উদাহরণ |
|---|---|
| as well as | The teacher, as well as the students, **was** present. |
| along with / together with | The captain, along with his players, **has** arrived. |
| with | The minister, with his guards, **is** coming. |
| in addition to / besides | Rina, besides her sisters, **sings** well. |
| like / unlike | Rahul, like his brothers, **is** tall. |

**দল ২ — কাছের কর্তা অনুযায়ী ক্রিয়া**

| সংযোজক | উদাহরণ |
|---|---|
| either … or | Either you or **he is** wrong. |
| neither … nor | Neither the boys nor **the girl was** late. |
| not only … but also | Not only the boys but also **the teacher was** happy. |
| or / nor | Tea or **coffee is** fine. |

**and দিয়ে জোড়া (L1-10):** Rina **and** Mina **are** sisters. — বহুবচন।`,
      explain: `**কেন দল ১-এ প্রথম কর্তা?**
as well as, along with — এদের পরের অংশটা বাড়তি তথ্য, তাই অনেক সময় কমা দিয়ে আলাদা থাকে। মূল কর্তা প্রথমটাই।

**কেন দল ২-এ কাছের কর্তা?**
either … or — দুজনের **একজন**; ইংরেজি কাছের জনের সঙ্গে ক্রিয়া মেলায়। ভালো লেখায় বহুবচন কর্তাটা শেষে রাখা হয়:
- Neither the teacher nor **the students were** present. (স্বাভাবিক শোনায়)

**ব্যক্তি আলাদা হলে (I / you / he):**
- Either you or **I am** to go. — কাছের কর্তা I।
- আরও ভালো: Either you are to go, or I am.

**neither / either একা (of সহ) — একবচন (পরীক্ষায়):**
- **Neither of** the answers **is** correct.
- **Either of** the roads **leads** to the station.

**both … and — সবসময় বহুবচন:** Both Rina and Mina **are** here.

**no / each / every + and:** **Every** boy and girl **was** present. (every থাকলে একবচন)

দুটো দল আলাদা করে মনে রাখার জন্য একটা ছোট খাতায় দুই কলাম বানাও — বাঁদিকে "প্রথম কর্তা", ডানদিকে "কাছের কর্তা"। প্রতিটা নতুন সংযোজক শিখলে ঠিক কলামে লিখে রাখো। পরীক্ষার আগে শুধু এই পাতাটা দেখলেই নিয়মটা মনে পড়বে।

**মনে রাখার উপায়:** "as well as, along with — প্রথমজন বস; either … or, neither … nor — কাছের জন বস।"

**পরীক্ষার ফাঁদ:** "The captain, along with his players, were present." → **was present.**`,
      rules: [
        { formula: 'S1 + as well as / along with / with + S2 → verb agrees with S1', note: 'প্রথম কর্তা অনুযায়ী ক্রিয়া।' },
        { formula: 'either / neither / not only … S1 or / nor / but also S2 → verb agrees with S2', note: 'কাছের কর্তা অনুযায়ী ক্রিয়া।' },
      ],
      examples: [
        ex('ছাত্রছাত্রীদের সঙ্গে শিক্ষকও উপস্থিত ছিলেন।', 'The teacher, as well as the students, was present.', 'প্রথম কর্তা teacher।'),
        ex('অধিনায়ক তাঁর খেলোয়াড়দের নিয়ে পৌঁছে গেছেন।', 'The captain, along with his players, has arrived.', 'প্রথম কর্তা captain।'),
        ex('হয় তুমি, নয় সে ভুল।', 'Either you or he is wrong.', 'কাছের কর্তা he।'),
        ex('শিক্ষক বা ছাত্ররা কেউই উপস্থিত ছিল না।', 'Neither the teacher nor the students were present.', 'কাছের কর্তা students।'),
        ex('শুধু ছেলেরা নয়, শিক্ষকও খুশি ছিলেন।', 'Not only the boys but also the teacher was happy.', 'কাছের কর্তা teacher।'),
        ex('উত্তর দুটোর কোনোটাই ঠিক নয়।', 'Neither of the answers is correct.', 'neither of — একবচন।'),
      ],
      translate: [
        { bn: 'অধিনায়ক তাঁর খেলোয়াড়দের নিয়ে পৌঁছে গেছেন।', en: 'The captain, along with his players, has arrived.', literal: 'The captain, along with his players, have arrived.', note: 'প্রথম কর্তা captain — একবচন।' },
        { bn: 'হয় তুমি, নয় সে ভুল।', en: 'Either you or he is wrong.', note: 'কাছের কর্তা he।' },
        { bn: 'উত্তর দুটোর কোনোটাই ঠিক নয়।', en: 'Neither of the answers is correct.' },
        { bn: 'রিনা আর মিনা দুজনেই এখানে আছে।', en: 'Both Rina and Mina are here.' },
      ],
      rightWrong: [
        { wrong: 'The captain, along with his players, were present.', right: 'The captain, along with his players, was present.', why: 'প্রথম কর্তা captain।' },
        { wrong: 'Neither the boys nor the teacher were late.', right: 'Neither the boys nor the teacher was late.', why: 'কাছের কর্তা teacher — একবচন।' },
        { wrong: 'Either you or I are wrong.', right: 'Either you or I am wrong.', why: 'কাছের কর্তা I — am।' },
      ],
      mistakes: [
        { title: 'as well as-কে and ভাবা', body: '**Rina as well as her sisters are…** ভুল — as well as and নয়, **Rina … is।**' },
        { title: 'neither of-এর পরে বহুবচন ক্রিয়া', body: 'পরীক্ষায় **Neither of them is** — একবচন লেখো।' },
      ],
      realLife: 'খবরে: **"The Chief Minister, along with senior officials, has visited the flood-hit areas. Neither the roads nor the bridge was damaged. Not only the farmers but also the traders are worried."**',
      revision: [
        'as well as, along with, with, besides, like — প্রথম কর্তা।',
        'either … or, neither … nor, not only … but also, or — কাছের কর্তা।',
        'neither of / either of — একবচন; both … and — বহুবচন।',
        'every / each + and — একবচন।',
      ],
      items: [
        q('mcq', 1, 'sva2.linked_subjects', { prompt: { en: 'The teacher, as well as the students, ___ present.', bn: 'প্রথম কর্তা দেখো।' }, options: ['was', 'were', 'are'], answer: 0, whyWrong: [null, 'কর্তা teacher — একবচন।', 'বহুবচন নয়।'] }, 'as well as — প্রথম কর্তা।'),
        q('mcq', 1, 'sva2.linked_subjects', { prompt: { en: 'Either you or he ___ wrong.', bn: 'কাছের কর্তা দেখো।' }, options: ['are', 'is', 'am'], answer: 1, whyWrong: ['কাছের কর্তা he।', null, 'am — শুধু I-এর সঙ্গে।'] }, 'either … or — কাছের কর্তা।'),
        q('mcq', 2, 'sva2.linked_subjects', { prompt: { en: 'Neither the teacher nor the students ___ present.', bn: 'কাছের কর্তা দেখো।' }, options: ['was', 'were', 'is'], answer: 1, whyWrong: ['কাছের কর্তা students — বহুবচন।', null, 'একবচন নয়।'] }, 'neither … nor — কাছের কর্তা।'),
        q('mcq', 2, 'sva2.linked_subjects', { prompt: { en: 'The minister, with his bodyguards, ___ coming.', bn: 'প্রথম কর্তা দেখো।' }, options: ['are', 'is', 'were'], answer: 1, whyWrong: ['কর্তা minister — একবচন।', null, 'বহুবচন নয়।'] }, 'with — প্রথম কর্তা।'),
        q('mcq', 3, 'sva2.linked_subjects', { prompt: { en: 'Not only the boys but also the teacher ___ happy.', bn: 'কাছের কর্তা দেখো।' }, options: ['were', 'was', 'are'], answer: 1, whyWrong: ['কাছের কর্তা teacher — একবচন।', null, 'বহুবচন নয়।'] }, 'not only … but also — কাছের কর্তা।'),
        q('mcq', 3, 'sva2.linked_subjects', { prompt: { en: 'Either of these two roads ___ to the station.', bn: 'either of — একবচন না বহুবচন?' }, options: ['lead', 'leads', 'are leading'], answer: 1, whyWrong: ['either of — একবচন।', null, 'বহুবচন নয়।'] }, 'either of — একবচন।'),
        q('fill', 1, 'sva2.linked_subjects', { prompt: { en: 'Both Rina and Mina ___ here. (is / are)', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['are'] }, 'both … and — বহুবচন।'),
        q('fill', 2, 'sva2.linked_subjects', { prompt: { en: 'Either you or I ___ to go. (am / are)', bn: 'কাছের কর্তা দেখে ক্রিয়া লেখো।' }, accept: ['am'] }, 'কাছের কর্তা I।'),
        q('error', 2, 'sva2.linked_subjects', { prompt: TAP, segments: ['The principal, along with the teachers,', 'were present', 'at the function.'], wrong: 1, fix: 'was present' }, 'along with — প্রথম কর্তা।'),
        q('error', 3, 'sva2.linked_subjects', { prompt: TAP, segments: ['Neither the manager nor his assistant', 'were aware', 'of the problem.'], wrong: 1, fix: 'was aware' }, 'কাছের কর্তা assistant।'),
        q('correct', 2, 'sva2.linked_subjects', { prompt: { en: 'Rahul, like his brothers, are tall.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Rahul, like his brothers, is tall.'] }, 'like — প্রথম কর্তা।'),
        q('translate', 2, 'sva2.linked_subjects', { prompt: { bn: 'উত্তর দুটোর কোনোটাই ঠিক নয়।' }, accept: ['Neither of the answers is correct.', 'Neither of the two answers is correct.', 'Neither answer is correct.', 'Neither of the answers is right.', 'Neither answer is right.'] }, 'neither of — একবচন।'),
        q('translate', 3, 'sva2.linked_subjects', { prompt: { bn: 'অধিনায়ক তাঁর খেলোয়াড়দের নিয়ে পৌঁছে গেছেন।' }, accept: ['The captain, along with his players, has arrived.', 'The captain, with his players, has arrived.', 'The captain has arrived with his players.', 'The captain, together with his players, has arrived.'] }, 'along with — প্রথম কর্তা।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'A number of, the number of, and proportions', bn: 'a number of, the number of আর অংশ বোঝানো শব্দ' },
      minutes: 12,
      concepts: ['sva2.number_proportion'],
      learn: '**a number of** = অনেক — **বহুবচন** ক্রিয়া: **A number of students were absent.** **the number of** = সংখ্যাটা — **একবচন**: **The number of students is fifty.** অংশ বোঝানো শব্দ — **half, most, some, all, a lot of, plenty of, the majority of, part of, 50 percent of** — এদের পরের নামপদ দেখে ক্রিয়া: **Half of the cake is gone.** / **Half of the students are present.**',
      why: '"A number of" আর "the number of" — শুধু a আর the-এর পার্থক্যে ক্রিয়া বদলে যায়, তাই এটা পরীক্ষকের খুব প্রিয় প্রশ্ন। আবার half, most, percent-এর ক্রিয়া পরের নামপদ দেখে ঠিক হয় — সংবাদ আর প্রতিবেদনে সংখ্যা লেখার সময় এটা প্রতিদিন লাগে।',
      concept: `**a number of বনাম the number of**

| গঠন | অর্থ | ক্রিয়া | উদাহরণ |
|---|---|---|---|
| a number of + plural | অনেক | বহুবচন | A number of trees **were** cut down. |
| the number of + plural | সংখ্যাটা | একবচন | The number of trees **is** decreasing. |

**অংশ বোঝানো শব্দ — পরের নামপদ দেখো**

| শব্দ | গণনীয় বহুবচন | অগণনীয় / একবচন |
|---|---|---|
| half of | Half of the students **are** here. | Half of the milk **is** spoilt. |
| most of | Most of the books **are** old. | Most of the work **is** done. |
| all of | All of the mangoes **are** ripe. | All of the money **has** gone. |
| a lot of / plenty of | A lot of people **were** there. | A lot of water **was** wasted. |
| 50 percent of | 50 percent of the voters **are** women. | 50 percent of the land **is** dry. |
| part of / the rest of | The rest of the boys **are** coming. | Part of the wall **has** fallen. |`,
      explain: `**the majority of:**
- The majority **of the voters are** young. (বহুবচন নামপদ)
- The majority **is** in favour. (দল হিসেবে একক — একবচন)

**none of:**
- None of the work **is** finished. (অগণনীয় — একবচন)
- None of the students **has / have** come. — পরীক্ষার ব্যাকরণে **has** বেশি নিরাপদ।

**a total of / a variety of:**
- A variety of dishes **were** served. (অনেক রকম — বহুবচন)
- **The** variety of dishes **is** amazing. (বৈচিত্র্যটা — একবচন)

**a pair of / a group of / a bunch of:**
- A pair of shoes **is** under the bed. (জোড়াটা একটা)
- A group of boys **is / are** playing. — দুটোই চলে; পরীক্ষায় a group **is**।

**কৌশল:** প্রথমে দেখো শব্দটা "সংখ্যা বা পরিমাণ" বোঝাচ্ছে (the number, the amount — একবচন), নাকি জিনিসগুলোকেই বোঝাচ্ছে (a number of, most of — পরের নামপদ অনুযায়ী)। এই প্রশ্নটা মনে মনে করলে প্রায় সব প্রশ্নের উত্তর মিলবে।

সংখ্যা নিয়ে লেখার সময় আরেকটা জিনিস মনে রাখো — বাংলায় আমরা "অনেক ছাত্র" বা "ছাত্রের সংখ্যা" দুটোই সহজে বলি, কিন্তু ইংরেজিতে এই দুটো গঠন আলাদা ক্রিয়া চায়। তাই অনুবাদ করার আগে ঠিক করো, তুমি মানুষগুলোর কথা বলছ, নাকি শুধু সংখ্যাটার কথা। সংবাদপত্রের অর্থনীতির পাতায় শতাংশ আর অনুপাতের বাক্য প্রচুর থাকে, সেখান থেকে অভ্যাস করা যায়।

**মনে রাখার উপায়:** "A number — অনেক (are); The number — সংখ্যাটা (is)।"

**পরীক্ষার ফাঁদ:** "The number of accidents are increasing." → **The number of accidents is increasing.**`,
      rules: [
        { formula: 'a number of + plural verb · the number of + singular verb', note: 'a = অনেক, the = সংখ্যাটা।' },
        { formula: 'half / most / all / percent / part of + noun → verb follows the noun', note: 'পরের নামপদ অনুযায়ী ক্রিয়া।' },
      ],
      examples: [
        ex('অনেক ছাত্র অনুপস্থিত ছিল।', 'A number of students were absent.', 'a number of — বহুবচন।'),
        ex('ছাত্রের সংখ্যা পঞ্চাশ।', 'The number of students is fifty.', 'the number of — একবচন।'),
        ex('কেকের অর্ধেক শেষ।', 'Half of the cake is gone.', 'cake — একবচন।'),
        ex('অর্ধেক ছাত্র উপস্থিত।', 'Half of the students are present.', 'students — বহুবচন।'),
        ex('বেশিরভাগ কাজ হয়ে গেছে।', 'Most of the work is done.', 'work — অগণনীয়।'),
        ex('অনেক জল নষ্ট হল।', 'A lot of water was wasted.', 'water — অগণনীয়।'),
      ],
      translate: [
        { bn: 'দুর্ঘটনার সংখ্যা বাড়ছে।', en: 'The number of accidents is increasing.', literal: 'The number of accidents are increasing.', note: 'the number — একবচন।' },
        { bn: 'অনেক গাছ কেটে ফেলা হয়েছিল।', en: 'A number of trees were cut down.', note: 'a number of — বহুবচন।' },
        { bn: 'বেশিরভাগ কাজ হয়ে গেছে।', en: 'Most of the work is done.' },
        { bn: 'অর্ধেক ছাত্র উপস্থিত।', en: 'Half of the students are present.' },
      ],
      rightWrong: [
        { wrong: 'The number of accidents are increasing.', right: 'The number of accidents is increasing.', why: 'the number — একবচন।' },
        { wrong: 'A number of students was absent.', right: 'A number of students were absent.', why: 'a number of — বহুবচন।' },
        { wrong: 'Half of the milk are spoilt.', right: 'Half of the milk is spoilt.', why: 'milk — অগণনীয়।' },
      ],
      mistakes: [
        { title: 'half / most-এর সঙ্গে সবসময় একবচন', body: 'ক্রিয়া **পরের নামপদ** দেখে: Most of the **books are** old.' },
        { title: 'a pair of shoes are — ভুল ব্যবহার', body: 'পরীক্ষায় **A pair of shoes is** — জোড়াটা একটা।' },
      ],
      realLife: 'প্রতিবেদনে: **"The number of tourists has doubled this year. A number of new hotels have opened. About 60 percent of the visitors are from other states, and most of the money is spent on food."**',
      revision: [
        'a number of — অনেক — বহুবচন।',
        'the number of — সংখ্যাটা — একবচন।',
        'half, most, all, percent, part of — পরের নামপদ দেখো।',
        'the majority of + বহুবচন নামপদ — বহুবচন ক্রিয়া।',
      ],
      items: [
        q('mcq', 1, 'sva2.number_proportion', { prompt: { en: 'A number of students ___ absent today.', bn: 'a number of = অনেক।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['a number of — বহুবচন।', null, 'একবচন নয়।'] }, 'a number of — বহুবচন।'),
        q('mcq', 1, 'sva2.number_proportion', { prompt: { en: 'The number of students in this class ___ forty.', bn: 'the number of = সংখ্যাটা।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'the number — একবচন।', 'বহুবচন নয়।'] }, 'the number of — একবচন।'),
        q('mcq', 2, 'sva2.number_proportion', { prompt: { en: 'Half of the students ___ present.', bn: 'পরের নামপদ দেখো।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['students — বহুবচন।', null, 'একবচন নয়।'] }, 'students — বহুবচন।'),
        q('mcq', 2, 'sva2.number_proportion', { prompt: { en: 'Most of the work ___ done.', bn: 'পরের নামপদ দেখো।' }, options: ['are', 'is', 'were'], answer: 1, whyWrong: ['work — অগণনীয়।', null, 'বহুবচন নয়।'] }, 'work — অগণনীয়।'),
        q('mcq', 3, 'sva2.number_proportion', { prompt: { en: 'Sixty percent of the voters ___ women.', bn: 'পরের নামপদ দেখো।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['voters — বহুবচন।', null, 'একবচন নয়।'] }, 'percent + বহুবচন নামপদ।'),
        q('mcq', 3, 'sva2.number_proportion', { prompt: { en: 'A pair of new shoes ___ under the bed.', bn: 'পরীক্ষার ব্যাকরণ।' }, options: ['are', 'is', 'were'], answer: 1, whyWrong: ['জোড়াটা একটা।', null, 'বহুবচন নয়।'] }, 'a pair of — একবচন।'),
        q('fill', 1, 'sva2.number_proportion', { prompt: { en: 'A lot of water ___ wasted every day. (is / are)', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['is'] }, 'water — অগণনীয়।'),
        q('fill', 2, 'sva2.number_proportion', { prompt: { en: 'The rest of the boys ___ coming later. (is / are)', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['are'] }, 'boys — বহুবচন।'),
        q('error', 2, 'sva2.number_proportion', { prompt: TAP, segments: ['The number of road accidents', 'are rising', 'every year.'], wrong: 1, fix: 'is rising' }, 'the number — একবচন।'),
        q('error', 3, 'sva2.number_proportion', { prompt: TAP, segments: ['A number of complaints', 'has been received', 'from the villagers.'], wrong: 1, fix: 'have been received' }, 'a number of — বহুবচন।'),
        q('correct', 2, 'sva2.number_proportion', { prompt: { en: 'Half of the milk are spoilt.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Half of the milk is spoilt.', 'Half of the milk is spoiled.', 'Half the milk is spoilt.'] }, 'milk — অগণনীয়।'),
        q('translate', 2, 'sva2.number_proportion', { prompt: { bn: 'দুর্ঘটনার সংখ্যা বাড়ছে।' }, accept: ['The number of accidents is increasing.', 'The number of accidents is rising.', 'The number of accidents is going up.'] }, 'the number — একবচন।'),
        q('translate', 3, 'sva2.number_proportion', { prompt: { bn: 'অনেক গাছ কেটে ফেলা হয়েছিল।' }, accept: ['A number of trees were cut down.', 'Many trees were cut down.', 'A lot of trees were cut down.', 'A large number of trees were cut down.'] }, 'a number of — বহুবচন।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Amounts, titles, many a, more than one', bn: 'পরিমাণ, বইয়ের নাম, many a আর more than one' },
      minutes: 10,
      concepts: ['sva2.amounts_titles'],
      learn: 'টাকা, সময়, দূরত্ব, ওজন — **একটা মোট পরিমাণ** হিসেবে ভাবলে **একবচন**: **Ten thousand rupees is a big amount.** **Five kilometres is not far.** বই, সিনেমা, দেশের নাম বহুবচন দেখালেও **একবচন**: **"The Arabian Nights" is a famous book.** **many a + একবচন নামপদ + একবচন ক্রিয়া**: **Many a student has failed.** **more than one + একবচন নামপদ + একবচন ক্রিয়া**: **More than one boy was hurt.**',
      why: 'এই নিয়মগুলো শুনতে অদ্ভুত লাগে — "দশ হাজার টাকা" তো অনেক টাকা, তবু একবচন! ঠিক এই কারণে এগুলো পরীক্ষার error spotting-এ বারবার আসে। many a আর more than one তো শুধু পরীক্ষার জন্যই শিখতে হয়, আর প্রায় প্রতিটা প্রতিযোগিতামূলক পরীক্ষায় এদের অন্তত একটা থাকে।',
      concept: `**মোট পরিমাণ — একবচন**

| পরিমাণ | উদাহরণ |
|---|---|
| টাকা | Ten thousand rupees **is** a big amount. |
| সময় | Two hours **is** enough for this test. |
| দূরত্ব | Five kilometres **is** not far. |
| ওজন | Fifty kilograms **is** too heavy for her. |

**আলাদা আলাদা একক ভাবলে বহুবচন:** Ten rupees **were** lying on the floor. (দশটা আলাদা কয়েন)

**নাম — একবচন**
| নাম | উদাহরণ |
|---|---|
| বই | "Gulliver's Travels" **is** my favourite book. |
| দেশ | The United States **is** a big country. |
| খবরের কাগজ | "The Times" **is** read widely. |

**বিশেষ গঠন**
| গঠন | উদাহরণ |
|---|---|
| many a + singular | Many a soldier **was** killed. |
| more than one + singular | More than one student **has** complained. |
| more + plural + than one | More students **than one have** complained. |`,
      explain: `**কেন many a একবচন?**
many a মানে "অনেক জনের প্রত্যেকে" — প্রত্যেকে আলাদা করে, তাই নামপদ আর ক্রিয়া দুটোই একবচন: Many a **man has** tried and failed.

**more than one — একবচন, অথচ অর্থে একাধিক:**
- More than one **boy was** hurt. (one-এর পরের নামপদ boy — একবচন)

**the + adjective = মানুষের দল — বহুবচন:**
- **The rich are** not always happy.
- **The poor need** help.

**গণিতের হিসেব:**
- Two and two **make / makes** four. — দুটোই চলে।
- Five times five **is** twenty-five.

**সময়ের দৈর্ঘ্য বনাম সময়ের অংশ:**
- Ten years **is** a long time. (মোট)
- Ten years **have** passed since then. (একটা একটা করে বছর কেটেছে — বহুবচনও চলে)

এই নিয়মগুলোর একটা সাধারণ সূত্র আছে — ক্রিয়া ঠিক হয় অর্থ দিয়ে, শুধু চেহারা দিয়ে নয়। একটা মোট পরিমাণ, একটা বই, একটা দেশ — এগুলো একটাই জিনিস, তাই একবচন। আবার the rich মানে অনেক ধনী মানুষ, তাই বহুবচন। প্রশ্ন দেখলে আগে অর্থটা ভাবো।

**মনে রাখার উপায়:** "টাকা, সময়, দূরত্ব একসঙ্গে — একবচন; many a আর more than one — একবচন।"

**পরীক্ষার ফাঁদ:** "Many a student have failed in this exam." → **Many a student has failed in this exam.**`,
      rules: [
        { formula: 'amount of money / time / distance as one total + singular verb', note: 'মোট পরিমাণ — একবচন।' },
        { formula: 'many a + singular noun + singular verb · more than one + singular noun + singular verb', note: 'অর্থে অনেক, ব্যাকরণে একবচন।' },
      ],
      examples: [
        ex('দশ হাজার টাকা অনেক টাকা।', 'Ten thousand rupees is a big amount.', 'মোট পরিমাণ — একবচন।'),
        ex('পাঁচ কিলোমিটার বেশি দূর নয়।', 'Five kilometres is not far.', 'দূরত্ব — একবচন।'),
        ex('দু-ঘণ্টা এই পরীক্ষার জন্য যথেষ্ট।', 'Two hours is enough for this test.', 'সময় — একবচন।'),
        ex('বহু সৈনিক নিহত হয়েছিল।', 'Many a soldier was killed.', 'many a — একবচন।'),
        ex('একাধিক ছেলে আহত হয়েছিল।', 'More than one boy was hurt.', 'more than one — একবচন।'),
        ex('ধনীরা সবসময় সুখী হয় না।', 'The rich are not always happy.', 'the rich — বহুবচন।'),
      ],
      translate: [
        { bn: 'বহু ছাত্র এই পরীক্ষায় ফেল করেছে।', en: 'Many a student has failed in this exam.', literal: 'Many a student have failed in this exam.', note: 'many a — একবচন।' },
        { bn: 'পাঁচ কিলোমিটার বেশি দূর নয়।', en: 'Five kilometres is not far.', note: 'দূরত্ব — একবচন।' },
        { bn: 'একাধিক ছেলে আহত হয়েছিল।', en: 'More than one boy was hurt.' },
        { bn: 'গরিবদের সাহায্য দরকার।', en: 'The poor need help.' },
      ],
      rightWrong: [
        { wrong: 'Many a student have failed.', right: 'Many a student has failed.', why: 'many a — একবচন।' },
        { wrong: 'Ten thousand rupees are a big amount.', right: 'Ten thousand rupees is a big amount.', why: 'মোট পরিমাণ — একবচন।' },
        { wrong: 'More than one students were hurt.', right: 'More than one student was hurt.', why: 'more than one + একবচন।' },
      ],
      mistakes: [
        { title: 'many a + বহুবচন নামপদ', body: '**many a students** ভুল — **many a student।**' },
        { title: 'the rich is — ভুল ব্যবহার', body: 'the + বিশেষণ = মানুষের দল — **The rich are, the poor are।**' },
      ],
      realLife: 'কথায়: **"Two hundred rupees is too much for this shirt. Three kilometres is not far, so let us walk. Many a traveller has praised this place."**',
      revision: [
        'টাকা, সময়, দূরত্ব, ওজন একসঙ্গে — একবচন।',
        'বই, দেশ, খবরের কাগজের নাম — একবচন।',
        'many a + একবচন নামপদ + একবচন ক্রিয়া।',
        'more than one + একবচন; the rich / the poor — বহুবচন।',
      ],
      items: [
        q('mcq', 1, 'sva2.amounts_titles', { prompt: { en: 'Five kilometres ___ not a long distance.', bn: 'মোট দূরত্ব।' }, options: ['are', 'is', 'were'], answer: 1, whyWrong: ['মোট দূরত্ব — একবচন।', null, 'বহুবচন নয়।'] }, 'দূরত্ব — একবচন।'),
        q('mcq', 1, 'sva2.amounts_titles', { prompt: { en: 'Many a soldier ___ killed in the battle.', bn: 'many a — ঠিক ক্রিয়া বাছো।' }, options: ['were', 'was', 'have been'], answer: 1, whyWrong: ['many a — একবচন।', null, 'বহুবচন নয়।'] }, 'many a — একবচন।'),
        q('mcq', 2, 'sva2.amounts_titles', { prompt: { en: 'Ten thousand rupees ___ a big amount for him.', bn: 'মোট পরিমাণ।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'মোট পরিমাণ — একবচন।', 'বহুবচন নয়।'] }, 'টাকা — একবচন।'),
        q('mcq', 2, 'sva2.amounts_titles', { prompt: { en: 'The rich ___ not always happy.', bn: 'the + বিশেষণ।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['the rich — মানুষের দল।', null, 'একবচন নয়।'] }, 'the rich — বহুবচন।'),
        q('mcq', 3, 'sva2.amounts_titles', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['More than one boy were hurt.', 'More than one boy was hurt.', 'More than one boys was hurt.'], answer: 1, whyWrong: ['ক্রিয়া একবচন হবে।', null, 'নামপদ একবচন হবে।'] }, 'more than one + একবচন।'),
        q('mcq', 3, 'sva2.amounts_titles', { prompt: { en: '"Gulliver\'s Travels" ___ my favourite book.', bn: 'বইয়ের নাম।' }, options: ['are', 'is', 'were'], answer: 1, whyWrong: ['বইয়ের নাম — একবচন।', null, 'বহুবচন নয়।'] }, 'বইয়ের নাম — একবচন।'),
        q('fill', 1, 'sva2.amounts_titles', { prompt: { en: 'Two hours ___ enough for this test. (is / are)', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['is'] }, 'সময় — একবচন।'),
        q('fill', 2, 'sva2.amounts_titles', { prompt: { en: 'The poor ___ help from the government. (need / needs)', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['need'] }, 'the poor — বহুবচন।'),
        q('error', 2, 'sva2.amounts_titles', { prompt: TAP, segments: ['Many a student', 'have failed', 'in this subject.'], wrong: 1, fix: 'has failed' }, 'many a — একবচন।'),
        q('error', 3, 'sva2.amounts_titles', { prompt: TAP, segments: ['Fifty kilograms', 'are too heavy', 'for a child to carry.'], wrong: 1, fix: 'is too heavy' }, 'ওজন — একবচন।'),
        q('correct', 2, 'sva2.amounts_titles', { prompt: { en: 'More than one students were absent.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['More than one student was absent.'] }, 'more than one + একবচন।'),
        q('translate', 2, 'sva2.amounts_titles', { prompt: { bn: 'পাঁচ কিলোমিটার বেশি দূর নয়।' }, accept: ['Five kilometres is not far.', 'Five kilometers is not far.', 'Five kilometres is not very far.', 'Five kilometers is not very far.', 'Five kilometres is not a long distance.'] }, 'দূরত্ব — একবচন।'),
        q('translate', 3, 'sva2.amounts_titles', { prompt: { bn: 'বহু ছাত্র এই পরীক্ষায় ফেল করেছে।' }, accept: ['Many a student has failed in this exam.', 'Many a student has failed this exam.', 'Many students have failed in this exam.', 'Many students have failed this exam.'] }, 'many a — একবচন।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Collective and uncountable nouns', bn: 'সমষ্টিবাচক আর অগণনীয় বিশেষ্য' },
      minutes: 12,
      concepts: ['sva2.collective_uncountable'],
      learn: 'সমষ্টিবাচক বিশেষ্য (**team, committee, jury, family, class, government, audience**) — দল **একসঙ্গে একটা একক** হিসেবে কাজ করলে **একবচন**: **The committee has taken a decision.** সদস্যরা **আলাদা আলাদা** কাজ করলে বা মতভেদ থাকলে **বহুবচন**: **The committee are divided in their opinions.** কিছু নামপদ সবসময় **বহুবচন**: **police, people, cattle, poultry, clergy**। কিছু নামপদ সবসময় **একবচন, অগণনীয়**: **furniture, information, advice, luggage, scenery, machinery, equipment**।',
      why: '"The police has arrived", "The furnitures are new", "He gave me many advices" — বাঙালি ছাত্রছাত্রীদের এই ভুলগুলো চাকরির পরীক্ষায় খুব চেনা। বাংলায় "আসবাবপত্র" বা "তথ্যগুলো" বহুবচন শোনায়, তাই ইংরেজিতেও s বসানোর প্রবণতা থাকে।',
      concept: `**সমষ্টিবাচক বিশেষ্য**

| অর্থ | ক্রিয়া | উদাহরণ |
|---|---|---|
| একটা একক হিসেবে | একবচন | The jury **has** given its verdict. |
| সদস্যরা আলাদা / মতভেদ | বহুবচন | The jury **are** divided in their opinions. |
| একটা একক | একবচন | Our team **is** the best. |
| সদস্যরা আলাদা কাজ | বহুবচন | The team **are** taking their seats. |

**সবসময় বহুবচন**
| নামপদ | উদাহরণ |
|---|---|
| police | The police **have** arrested the thief. |
| people | People **are** waiting outside. |
| cattle | The cattle **are** grazing. |
| poultry | The poultry **are** kept in a shed. |

**সবসময় একবচন — s হয় না**
| ✗ | ✓ |
|---|---|
| furnitures | The furniture **is** new. |
| informations | This information **is** useful. |
| advices | His advice **was** helpful. |
| luggages | My luggage **is** heavy. |
| sceneries | The scenery **is** beautiful. |`,
      explain: `**একটা গোনার দরকার হলে:**
- a piece of **furniture**, a piece of **advice**, a piece of **information**, an item of **luggage**।
- two pieces of advice (two advices ✗)

**its বনাম their — ক্রিয়ার সঙ্গে মেলাও:**
- The committee **has** announced **its** decision. (একক)
- The committee **are** arguing among **themselves**. (আলাদা)
- একই বাক্যে মিশিও না: The committee has … their ✗

**people — "মানুষ" বনাম "জাতি":**
- People **are** kind here. (মানুষ — বহুবচন)
- The peoples of Asia (এশিয়ার বিভিন্ন জাতি — peoples)

**news, mathematics, physics, economics — একবচন (L1-10):**
- Economics **is** my favourite subject.

**data, media:** আধুনিক ইংরেজিতে The data **is / are** — দুটোই চলে; পরীক্ষায় সাধারণত **are**।

পরীক্ষায় কোনো সমষ্টিবাচক বিশেষ্য দেখলে বাক্যের বাকি অংশে সূত্র খোঁজো — its থাকলে একবচন, their বা among themselves বা divided থাকলে বহুবচন। আর furniture, information, advice, luggage, scenery — এই পাঁচটা শব্দে কখনও s বসাবে না।

অগণনীয় শব্দগুলোর সঙ্গে much, little, a lot of বসে, many বা a few বসে না — যেমন much furniture, little information।

অভিধানে এমন শব্দের পাশে সাধারণত অগণনীয় চিহ্ন দেওয়া থাকে, সেটা দেখে নেওয়ার অভ্যাস করো।

**মনে রাখার উপায়:** "দল একসঙ্গে — is; দল আলাদা — are; police, cattle, people — সবসময় are; furniture, advice — কখনও s নয়।"

**পরীক্ষার ফাঁদ:** "The police has caught the thief." → **The police have caught the thief.**`,
      rules: [
        { formula: 'collective noun as one unit + singular · members acting separately + plural', note: 'অর্থ দেখে ক্রিয়া।' },
        { formula: 'police / people / cattle + plural · furniture / advice / information + singular, no -s', note: 'স্থির নিয়ম।' },
      ],
      examples: [
        ex('কমিটি সিদ্ধান্ত নিয়েছে।', 'The committee has taken a decision.', 'একক — একবচন।'),
        ex('জুরিদের মধ্যে মতভেদ আছে।', 'The jury are divided in their opinions.', 'আলাদা — বহুবচন।'),
        ex('পুলিশ চোরকে ধরেছে।', 'The police have caught the thief.', 'police — বহুবচন।'),
        ex('গবাদি পশুগুলো মাঠে চরছে।', 'The cattle are grazing in the field.', 'cattle — বহুবচন।'),
        ex('আসবাবপত্রগুলো নতুন।', 'The furniture is new.', 'furniture — অগণনীয়।'),
        ex('তাঁর পরামর্শটা কাজে লেগেছিল।', 'His advice was helpful.', 'advice — অগণনীয়।'),
      ],
      translate: [
        { bn: 'পুলিশ চোরকে ধরেছে।', en: 'The police have caught the thief.', literal: 'The police has caught the thief.', note: 'police — বহুবচন।' },
        { bn: 'তিনি আমাকে একটা ভালো পরামর্শ দিলেন।', en: 'He gave me a good piece of advice.', literal: 'He gave me a good advice.', note: 'advice — a piece of advice — মনে রাখো।' },
        { bn: 'আসবাবপত্রগুলো নতুন।', en: 'The furniture is new.' },
        { bn: 'কমিটি সিদ্ধান্ত নিয়েছে।', en: 'The committee has taken a decision.' },
      ],
      rightWrong: [
        { wrong: 'The police has caught the thief.', right: 'The police have caught the thief.', why: 'police — বহুবচন।' },
        { wrong: 'All the furnitures are new.', right: 'All the furniture is new.', why: 'furniture-এ s হয় না।' },
        { wrong: 'He gave me many advices.', right: 'He gave me a lot of advice.', why: 'advice — অগণনীয়।' },
      ],
      mistakes: [
        { title: 'informations, luggages — ভুল ব্যবহার', body: 'এদের বহুবচন হয় না — **information, luggage;** গুনতে হলে **pieces of information।**' },
        { title: 'একবচন ক্রিয়ার সঙ্গে their', body: '**The team has lost their match** — মিলিয়ে লেখো: **The team has lost its match।**' },
      ],
      realLife: 'খবরে: **"The police have arrested two men. The committee has announced its report. The information is available on the website, and the public are requested to stay calm."**',
      revision: [
        'দল একসঙ্গে — একবচন; সদস্যরা আলাদা — বহুবচন।',
        'police, people, cattle, poultry — সবসময় বহুবচন।',
        'furniture, information, advice, luggage, scenery — একবচন, s নয়।',
        'গুনতে হলে — a piece of advice।',
      ],
      items: [
        q('mcq', 1, 'sva2.collective_uncountable', { prompt: { en: 'The police ___ arrested the thief.', bn: 'police — ঠিক ক্রিয়া বাছো।' }, options: ['has', 'have', 'is'], answer: 1, whyWrong: ['police — বহুবচন।', null, 'is নয়।'] }, 'police — বহুবচন।'),
        q('mcq', 1, 'sva2.collective_uncountable', { prompt: { en: 'The furniture in this room ___ new.', bn: 'furniture — ঠিক ক্রিয়া বাছো।' }, options: ['are', 'is', 'were'], answer: 1, whyWrong: ['furniture — অগণনীয়।', null, 'বহুবচন নয়।'] }, 'furniture — একবচন।'),
        q('mcq', 2, 'sva2.collective_uncountable', { prompt: { en: 'The committee ___ taken its decision.', bn: 'its দেখো।' }, options: ['have', 'has', 'are'], answer: 1, whyWrong: ['its — একক।', null, 'are নয়।'] }, 'একক — একবচন।'),
        q('mcq', 2, 'sva2.collective_uncountable', { prompt: { en: 'The jury ___ divided in their opinions.', bn: 'their আর divided দেখো।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['মতভেদ — সদস্যরা আলাদা।', null, 'একবচন নয়।'] }, 'আলাদা — বহুবচন।'),
        q('mcq', 3, 'sva2.collective_uncountable', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He gave me many advices.', 'He gave me some useful advice.', 'He gave me an advice.'], answer: 1, whyWrong: ['advice-এ s নয়।', null, 'advice-এর আগে an নয়।'] }, 'advice — অগণনীয়।'),
        q('mcq', 3, 'sva2.collective_uncountable', { prompt: { en: 'The cattle ___ grazing in the field.', bn: 'cattle — ঠিক ক্রিয়া বাছো।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['cattle — বহুবচন।', null, 'একবচন নয়।'] }, 'cattle — বহুবচন।'),
        q('fill', 1, 'sva2.collective_uncountable', { prompt: { en: 'My luggage ___ very heavy. (is / are)', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['is'] }, 'luggage — অগণনীয়।'),
        q('fill', 2, 'sva2.collective_uncountable', { prompt: { en: 'This information ___ very useful. (is / are)', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['is'] }, 'information — অগণনীয়।'),
        q('error', 2, 'sva2.collective_uncountable', { prompt: TAP, segments: ['The police', 'has reached', 'the spot.'], wrong: 1, fix: 'have reached' }, 'police — বহুবচন।'),
        q('error', 3, 'sva2.collective_uncountable', { prompt: TAP, segments: ['The sceneries of Darjeeling', 'are', 'very beautiful.'], wrong: 0, fix: 'The scenery of Darjeeling is' }, 'scenery — অগণনীয়।'),
        q('correct', 2, 'sva2.collective_uncountable', { prompt: { en: 'All the furnitures are new.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['All the furniture is new.', 'All of the furniture is new.'] }, 'furniture — অগণনীয়।'),
        q('translate', 2, 'sva2.collective_uncountable', { prompt: { bn: 'পুলিশ দুজন লোককে গ্রেপ্তার করেছে।' }, accept: ['The police have arrested two men.', 'The police have arrested two people.', 'The police arrested two men.', 'The police arrested two people.', 'Police have arrested two men.'] }, 'police — বহুবচন।'),
        q('translate', 3, 'sva2.collective_uncountable', { prompt: { bn: 'তিনি আমাকে একটা ভালো পরামর্শ দিলেন।' }, accept: ['He gave me a good piece of advice.', 'She gave me a good piece of advice.', 'He gave me good advice.', 'She gave me good advice.', 'He gave me some good advice.', 'She gave me some good advice.'] }, 'advice — a piece of advice — এই নিয়ম।'),
      ],
    }),
  ],
};
