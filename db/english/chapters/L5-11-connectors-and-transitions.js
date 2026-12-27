'use strict';

/**
 * L5-11 Connectors and Transition Words. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: linking words for writing — addition and examples (moreover, in addition, for instance); contrast
 * (however, although, despite, whereas, on the other hand); cause and effect (because / because of, due to,
 * therefore, as a result); sequence and conclusion (firstly, then, meanwhile, finally, in conclusion). Each part
 * covers the grammar that goes with the connector (clause or noun, punctuation).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L5-11-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-11',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'লেখার সংযোগ-শব্দ: যোগ আর উদাহরণ (moreover, in addition, for instance); বৈপরীত্য (however, although, despite, whereas); কারণ আর ফল (because / because of, due to, therefore, as a result); ক্রম আর উপসংহার (firstly, then, finally, in conclusion) — সঙ্গে কোনটার পরে clause, কোনটার পরে নামপদ, আর বিরামচিহ্ন।',
    en: 'Connectors for writing: addition, contrast, cause and effect, sequence and conclusion, with their grammar.',
  },
  prerequisites: ['L3-17', 'L5-10'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Addition and examples', bn: 'যোগ আর উদাহরণ' },
      minutes: 10,
      concepts: ['link.addition'],
      learn: 'একটা কথার সঙ্গে **আরও একটা একই দিকের কথা** যোগ করতে: **and, also, too, as well as** (সাধারণ), **moreover, furthermore, in addition, besides** (আনুষ্ঠানিক, বাক্যের শুরুতে, পরে কমা)। **উদাহরণ** দিতে: **for example, for instance, such as, like** (কথ্য), **e.g.**। **such as**-এর পরে নামপদের তালিকা আসে; **for example**-এর পরে গোটা বাক্যও আসতে পারে।',
      why: 'রচনা, অনুচ্ছেদ আর প্রতিবেদনে "and … and … and" বারবার লিখলে লেখা একঘেয়ে আর শিশুসুলভ শোনায়। moreover, in addition, for instance — এই শব্দগুলো ঠিক জায়গায় বসালে লেখা গোছানো আর পরিণত লাগে, আর পরীক্ষক "coherence"-এর জন্য নম্বর দেন। sentence completion প্রশ্নেও এগুলো আসে।',
      concept: `**যোগ**

| সংযোজক | কোথায় | উদাহরণ |
|---|---|---|
| and, also, too | বাক্যের ভেতরে | He is clever **and** hard-working. / He **also** sings. |
| as well as | বাক্যের ভেতরে | She speaks Hindi **as well as** English. |
| moreover | শুরুতে, পরে কমা | The flat is cheap. **Moreover**, it is near the station. |
| furthermore | শুরুতে, পরে কমা | **Furthermore**, the rent includes water. |
| in addition | শুরুতে, পরে কমা | **In addition**, there is a park nearby. |
| in addition to + নামপদ / -ing | | **In addition to** English, he knows French. |
| besides | কথ্য-নিরপেক্ষ | **Besides**, it is too late now. |

**উদাহরণ**

| সংযোজক | পরে কী | উদাহরণ |
|---|---|---|
| for example / for instance | বাক্য বা নামপদ | Fruits are healthy. **For example**, apples have fibre. |
| such as | নামপদের তালিকা | Fruits **such as** mangoes and bananas are rich in vitamins. |
| e.g. | নামপদ (লেখায় সংক্ষেপে) | citrus fruits (**e.g.** lemons) |`,
      explain: `**moreover — শুধু একই দিকের যুক্তিতে:**
- ✓ The job pays well. **Moreover**, it is close to home. (দুটোই ভালো দিক)
- ✗ The job pays well. **Moreover**, it is far from home. (দ্বিতীয়টা খারাপ দিক — এখানে **However**)

**বিরামচিহ্ন:**
- বাক্যের শুরুতে: **Moreover, …** / **In addition, …** — পরে কমা।
- দুটো পূর্ণ বাক্য জুড়লে: "The room is big; **moreover**, it is bright." — আগে semicolon।
- "The room is big, moreover it is bright." ✗ (শুধু কমা দিয়ে দুটো বাক্য জোড়া যায় না)

**also-র জায়গা:**
- ক্রিয়ার আগে: He **also** plays football.
- be-র পরে: She is **also** a singer.
- বাক্যের শুরুতে "Also, …" কথ্য — আনুষ্ঠানিক লেখায় **In addition / Moreover।**

**such as বনাম for example:**
- such as — বাক্যের **ভেতরে**, তালিকার আগে: sports **such as** cricket and football।
- for example — প্রায়ই নতুন বাক্যের **শুরুতে**।

**in addition to + -ing:**
- **In addition to teaching**, she writes books. (to teach ✗)

একটা অনুচ্ছেদে সব সংযোজক একবারে বসিও না — দুটো-তিনটে যথেষ্ট। লেখার পরে পড়ে দেখো, প্রতিটা সংযোজক সত্যিই আগের আর পরের বাক্যের সম্পর্ক বোঝাচ্ছে কিনা।

**মনে রাখার উপায়:** "আরও ভালো কথা — moreover / in addition; উদাহরণ — for example, such as।"

**পরীক্ষার ফাঁদ:** "In addition to teach, she writes books." → **In addition to teaching, she writes books.**`,
      rules: [
        { formula: 'Moreover, / Furthermore, / In addition, + sentence (same direction)', note: 'একই দিকের যুক্তি যোগ।' },
        { formula: 'such as + noun list · for example + sentence or noun · in addition to + noun / -ing', note: 'পরে কী বসে।' },
      ],
      examples: [
        ex('ফ্ল্যাটটা সস্তা। তা ছাড়া এটা স্টেশনের কাছে।', 'The flat is cheap. Moreover, it is near the station.', 'moreover — একই দিক।'),
        ex('ইংরেজির পাশাপাশি সে ফরাসি জানে।', 'In addition to English, he knows French.', 'in addition to + নামপদ।'),
        ex('আম আর কলার মতো ফল ভিটামিনে ভরপুর।', 'Fruits such as mangoes and bananas are rich in vitamins.', 'such as + তালিকা।'),
        ex('গাছ অনেক উপকার করে। যেমন, তারা অক্সিজেন দেয়।', 'Trees help us in many ways. For example, they give us oxygen.', 'for example + বাক্য।'),
        ex('পড়ানোর পাশাপাশি তিনি বই লেখেন।', 'In addition to teaching, she writes books.', 'in addition to + -ing — মনে রাখো।'),
        ex('সে গানও গায়।', 'She also sings.', 'also — ক্রিয়ার আগে।'),
      ],
      translate: [
        { bn: 'পড়ানোর পাশাপাশি তিনি বই লেখেন।', en: 'In addition to teaching, she writes books.', literal: 'In addition to teach, she writes books.', note: 'to-র পরে -ing।' },
        { bn: 'আম আর কলার মতো ফল ভিটামিনে ভরপুর।', en: 'Fruits such as mangoes and bananas are rich in vitamins.', note: 'such as — মনে রাখো।' },
        { bn: 'ফ্ল্যাটটা সস্তা। তা ছাড়া এটা স্টেশনের কাছে।', en: 'The flat is cheap. Moreover, it is near the station.' },
        { bn: 'সে গানও গায়।', en: 'She also sings.' },
      ],
      rightWrong: [
        { wrong: 'The hotel is clean. Moreover, the food is terrible.', right: 'The hotel is clean. However, the food is terrible.', why: 'বৈপরীত্যে however।' },
        { wrong: 'In addition to sing, she dances.', right: 'In addition to singing, she dances.', why: 'to-র পরে -ing।' },
        { wrong: 'The room is big, moreover it is bright.', right: 'The room is big; moreover, it is bright.', why: 'semicolon আর কমা।' },
      ],
      mistakes: [
        { title: 'moreover দিয়ে বিপরীত কথা', body: 'moreover শুধু **একই দিকের** কথা যোগ করে — বিপরীত কথায় **however।**' },
        { title: 'such as-এর পরে বাক্য', body: '**such as** + নামপদ; পুরো বাক্য দিতে **for example, …**।' },
      ],
      realLife: 'রচনায়: **"Trees are our best friends. They give us oxygen and shade. Moreover, they prevent soil erosion. Many trees, such as neem and mango, also have medicinal value. In addition, forests are home to countless animals."**',
      revision: [
        'and, also, too, as well as — বাক্যের ভেতরে।',
        'Moreover, / Furthermore, / In addition, — শুরুতে, পরে কমা, একই দিকের কথা।',
        'in addition to + নামপদ / -ing।',
        'for example + বাক্য; such as + নামপদের তালিকা।',
      ],
      items: [
        q('mcq', 1, 'link.addition', { prompt: { en: 'The flat is cheap. ___, it is near the market.', bn: 'আরও একটা ভালো দিক।' }, options: ['However', 'Moreover', 'Although'], answer: 1, whyWrong: ['বৈপরীত্য।', null, 'clause জোড়ে, বাক্যের শুরুতে কমা দিয়ে নয়।'] }, 'moreover — এই নিয়ম।'),
        q('mcq', 1, 'link.addition', { prompt: { en: 'Sports ___ cricket and football are popular in Bengal.', bn: 'তালিকার আগে।' }, options: ['for example', 'such as', 'moreover'], answer: 1, whyWrong: ['নতুন বাক্যের শুরুতে বেশি।', null, 'যোগ, উদাহরণ নয়।'] }, 'such as — এই নিয়ম।'),
        q('mcq', 2, 'link.addition', { prompt: { en: 'In addition to ___, she writes books.', bn: 'to-র পরের রূপ।' }, options: ['teach', 'teaching', 'taught'], answer: 1, whyWrong: ['to এখানে preposition।', null, 'ভুল রূপ।'] }, 'in addition to + -ing — এই নিয়ম।'),
        q('mcq', 2, 'link.addition', { prompt: { bn: 'কোন বাক্যে বিরামচিহ্ন ঠিক?' }, options: ['The room is big, moreover it is bright.', 'The room is big; moreover, it is bright.', 'The room is big moreover, it is bright.'], answer: 1, whyWrong: ['কমা দিয়ে দুটো বাক্য জোড়া যায় না।', null, 'ভুল জায়গায় কমা।'] }, '; moreover, — এই নিয়ম।'),
        q('mcq', 3, 'link.addition', { prompt: { en: 'The job pays well. ___, it is far from my home.', bn: 'সাবধান — দিক দেখো।' }, options: ['Moreover', 'However', 'In addition'], answer: 1, whyWrong: ['দ্বিতীয় কথা খারাপ দিক।', null, 'দ্বিতীয় কথা খারাপ দিক।'] }, 'বৈপরীত্যে however।'),
        q('mcq', 3, 'link.addition', { prompt: { bn: 'আনুষ্ঠানিক প্রতিবেদনে "Also, the road is broken."-এর ভালো রূপ কোনটা?' }, options: ['In addition, the road is broken.', 'Plus, the road is broken.', 'And also, the road is broken.'], answer: 0, whyWrong: [null, 'কথ্য।', 'বাড়তি।'] }, 'In addition — এই নিয়ম।'),
        q('fill', 1, 'link.addition', { prompt: { en: 'She speaks Hindi as ___ as English.', bn: '"পাশাপাশি"' }, accept: ['well'] }, 'as well as — এই নিয়ম।'),
        q('fill', 2, 'link.addition', { prompt: { en: 'Trees are useful. For ___, they give us oxygen.', bn: '"যেমন"' }, accept: ['example', 'instance'] }, 'for example / instance — এই নিয়ম।'),
        q('error', 2, 'link.addition', { prompt: TAP, segments: ['In addition to sing,', 'she also teaches', 'music to children.'], wrong: 0, fix: 'In addition to singing,' }, 'to-র পরে -ing।'),
        q('error', 3, 'link.addition', { prompt: TAP, segments: ['The hotel is clean and cheap.', 'Moreover, the staff', 'are rude to guests.'], wrong: 1, fix: 'However, the staff' }, 'বৈপরীত্যে however।'),
        q('correct', 2, 'link.addition', { prompt: { en: 'In addition to teach, he writes poems.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['In addition to teaching, he writes poems.'] }, 'in addition to + -ing — এই নিয়ম।'),
        q('translate', 2, 'link.addition', { prompt: { bn: 'সে গানও গায়।' }, accept: ['She also sings.', 'He also sings.', 'She sings too.', 'He sings too.', 'She sings as well.', 'He sings as well.'] }, 'also — এই নিয়ম।'),
        q('translate', 3, 'link.addition', { prompt: { bn: 'পড়ানোর পাশাপাশি তিনি বই লেখেন।' }, accept: ['In addition to teaching, she writes books.', 'In addition to teaching, he writes books.', 'Besides teaching, she writes books.', 'Besides teaching, he writes books.', 'Apart from teaching, she writes books.', 'Apart from teaching, he writes books.'] }, 'in addition to + -ing — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Contrast', bn: 'বৈপরীত্য — but, however, although, despite' },
      minutes: 14,
      concepts: ['link.contrast'],
      learn: 'দুটো বিপরীত কথা জুড়তে: **but** (বাক্যের ভেতরে), **however** (নতুন বাক্যের শুরুতে, পরে কমা), **although / though / even though + clause** (কর্তা + ক্রিয়া), **despite / in spite of + নামপদ / -ing** (clause নয়), **whereas / while** (দুটো জিনিসের তুলনা), **on the other hand** (অন্য দিকটা), **nevertheless / yet** (তবুও)। সবচেয়ে চেনা ভুল: **although … but** একসঙ্গে, **despite of**, আর **despite + clause**।',
      why: 'বৈপরীত্যের সংযোজক নিয়ে ভুল চাকরির পরীক্ষার error spotting আর sentence improvement-এর সবচেয়ে প্রিয় বিষয়: "Although he is poor but honest", "Despite of the rain", "In spite he was ill"। আর রচনায় দুই দিকের যুক্তি দেখাতে (মোবাইলের সুবিধা আর অসুবিধা) এই শব্দগুলো অপরিহার্য।',
      concept: `**কোনটার পরে কী**

| সংযোজক | পরে | উদাহরণ |
|---|---|---|
| but | clause (ভেতরে) | He is poor, **but** he is honest. |
| however | নতুন বাক্য, পরে কমা | He is poor. **However**, he is honest. |
| although / though | clause | **Although** he is poor, he is honest. |
| even though | clause (বেশি জোর) | **Even though** it rained, we played. |
| despite | নামপদ / -ing | **Despite** his poverty, he is honest. |
| in spite of | নামপদ / -ing | **In spite of** being poor, he is honest. |
| despite the fact that | clause | **Despite the fact that** he is poor, … |
| whereas / while | clause (তুলনা) | Rina likes tea, **whereas** Mina likes coffee. |
| on the other hand | নতুন বাক্য | Cities offer jobs. **On the other hand**, they are crowded. |
| nevertheless | নতুন বাক্য | It was hard. **Nevertheless**, we finished. |

**চেনা ভুল**
| ✗ | ✓ |
|---|---|
| Although he is poor, but he is honest. | Although he is poor, he is honest. |
| Despite of the rain, … | Despite the rain, … / In spite of the rain, … |
| Despite it was raining, … | Although it was raining, … |
| In spite he was ill, … | In spite of being ill, … |`,
      explain: `**clause না নামপদ — একটা পরীক্ষা:**
পরের অংশে **কর্তা + ক্রিয়া** আছে? (it was raining, he is poor)
- আছে → **although / though / even though**
- নেই, শুধু নামপদ বা -ing (the rain, his illness, being ill) → **despite / in spite of**

**রূপান্তর:**
| although + clause | despite + নামপদ / -ing |
|---|---|
| Although it rained heavily, … | Despite the heavy rain, … |
| Although he was ill, … | Despite being ill, … / Despite his illness, … |
| Although she worked hard, … | Despite working hard, … |

**however-এর বিরামচিহ্ন:**
- "He is poor. **However,** he is honest." ✓
- "He is poor; **however,** he is honest." ✓
- "He is poor, however he is honest." ✗

**whereas — দুটো জিনিসের তুলনা:**
- Kolkata is humid, **whereas** Delhi is dry. (দুই শহরের পার্থক্য)
- একই বিষয়ের বিপরীত ফল বোঝাতে whereas নয় — although।

**on the other hand — আগে সাধারণত on the one hand:**
- **On the one hand**, mobiles help us learn. **On the other hand**, they waste time.

**though — বাক্যের শেষে কথ্য:** "It was expensive. I bought it, **though**." (তবুও কিনলাম)

রচনায় সুবিধা-অসুবিধার অনুচ্ছেদ লেখার সময় একটা কাঠামো মনে রাখো — প্রথম অনুচ্ছেদে সুবিধা, তারপর "However," দিয়ে অসুবিধা, শেষে "Despite these problems," দিয়ে নিজের মত। এই তিনটে সংযোজকেই রচনা গোছানো হয়ে যায়।

চিঠি বা আবেদনপত্রেও এই শব্দগুলো কাজে লাগে — যেমন, যদিও আমি নিয়মিত ক্লাস করেছি, তবুও অসুস্থতার জন্য একটা পরীক্ষা দিতে পারিনি।

**মনে রাখার উপায়:** "although + বাক্য, despite + নামপদ; although-এর সঙ্গে but নয়; despite-এর সঙ্গে of নয়।"

**পরীক্ষার ফাঁদ:** "Despite of his illness, he attended the meeting." → **Despite his illness / In spite of his illness, he attended the meeting.**`,
      rules: [
        { formula: 'although / though / even though + clause · despite / in spite of + noun or -ing', note: 'clause না নামপদ — দেখে বাছো।' },
        { formula: 'no "although … but" · no "despite of" · However, + new sentence', note: 'চেনা ভুল।' },
      ],
      examples: [
        ex('গরিব হলেও সে সৎ।', 'Although he is poor, he is honest.', 'although + clause, but নয়।'),
        ex('প্রবল বৃষ্টি সত্ত্বেও আমরা খেললাম।', 'Despite the heavy rain, we played.', 'despite + নামপদ।'),
        ex('অসুস্থ থাকা সত্ত্বেও সে সভায় এল।', 'In spite of being ill, she attended the meeting.', 'in spite of + -ing — মনে রাখো।'),
        ex('রিনা চা ভালোবাসে, অথচ মিনা কফি।', 'Rina likes tea, whereas Mina likes coffee.', 'whereas — তুলনা।'),
        ex('শহরে কাজ আছে। অন্যদিকে, ভিড়ও বেশি।', 'Cities offer jobs. On the other hand, they are crowded.', 'on the other hand — মনে রাখো।'),
        ex('কাজটা কঠিন ছিল। তবুও আমরা শেষ করলাম।', 'The task was hard. Nevertheless, we finished it.', 'nevertheless — মনে রাখো।'),
      ],
      translate: [
        { bn: 'প্রবল বৃষ্টি সত্ত্বেও আমরা খেললাম।', en: 'Despite the heavy rain, we played.', literal: 'Despite of the heavy rain, we played.', note: 'despite-এর সঙ্গে of নয়।' },
        { bn: 'গরিব হলেও সে সৎ।', en: 'Although he is poor, he is honest.', literal: 'Although he is poor, but he is honest.', note: 'although-এর সঙ্গে but নয়।' },
        { bn: 'রিনা চা ভালোবাসে, অথচ মিনা কফি।', en: 'Rina likes tea, whereas Mina likes coffee.' },
        { bn: 'কাজটা কঠিন ছিল। তবুও আমরা শেষ করলাম।', en: 'The task was hard. Nevertheless, we finished it.' },
      ],
      rightWrong: [
        { wrong: 'Despite of the rain, the match continued.', right: 'Despite the rain, the match continued.', why: 'despite-এর সঙ্গে of নয়।' },
        { wrong: 'Despite it was late, they kept working.', right: 'Although it was late, they kept working.', why: 'clause-এর আগে although।' },
        { wrong: 'He is rich, however he is unhappy.', right: 'He is rich. However, he is unhappy.', why: 'however — নতুন বাক্যে।' },
      ],
      mistakes: [
        { title: 'in spite + clause — ভুল ব্যবহার', body: '**In spite he was ill** ✗ → **In spite of being ill / Although he was ill।** — মনে রাখো।' },
        { title: 'whereas একই বিষয়ে', body: 'দুটো **আলাদা জিনিসের তুলনায়** whereas; একই বিষয়ের বিপরীত ফলে **although।**' },
      ],
      realLife: 'রচনায়: **"Mobile phones have made life easier. On the one hand, they help us stay in touch and learn online. On the other hand, they waste a lot of time. Although they have some problems, we cannot imagine life without them. Despite their drawbacks, they are here to stay."**',
      revision: [
        'but — ভেতরে; However, — নতুন বাক্যে।',
        'although / though / even though + clause; despite / in spite of + নামপদ / -ing।',
        'although … but নয়; despite of নয়।',
        'whereas — দুটো জিনিসের তুলনা; on the other hand; nevertheless।',
      ],
      items: [
        q('mcq', 1, 'link.contrast', { prompt: { en: '___ the heavy rain, the match continued.', bn: 'নামপদের আগে।' }, options: ['Although', 'Despite', 'Despite of'], answer: 1, whyWrong: ['although + clause — মনে রাখো।', null, 'of নয়।'] }, 'despite + নামপদ।'),
        q('mcq', 1, 'link.contrast', { prompt: { en: '___ it was late, they kept working.', bn: 'clause-এর আগে।' }, options: ['Although', 'Despite', 'In spite of'], answer: 0, whyWrong: [null, 'নামপদ লাগে।', 'নামপদ লাগে।'] }, 'although + clause — এই নিয়ম।'),
        q('mcq', 2, 'link.contrast', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Although he is poor, but he is honest.', 'Although he is poor, he is honest.', 'Despite he is poor, he is honest.'], answer: 1, whyWrong: ['although-এর সঙ্গে but নয়।', null, 'despite + clause নয়।'] }, 'although, but নয়।'),
        q('mcq', 2, 'link.contrast', { prompt: { en: 'Kolkata is humid, ___ Delhi is dry in winter.', bn: 'দুই শহরের তুলনা।' }, options: ['whereas', 'despite', 'moreover'], answer: 0, whyWrong: [null, 'নামপদ লাগে।', 'যোগ।'] }, 'whereas — এই নিয়ম।'),
        q('mcq', 3, 'link.contrast', { prompt: { en: 'In spite of ___ ill, she came to the office.', bn: 'of-এর পরের রূপ।' }, options: ['she was', 'being', 'be'], answer: 1, whyWrong: ['clause নয়।', null, 'ভুল রূপ।'] }, 'in spite of + -ing — এই নিয়ম।'),
        q('mcq', 3, 'link.contrast', { prompt: { bn: 'কোন বাক্যে বিরামচিহ্ন ঠিক?' }, options: ['He is rich, however he is unhappy.', 'He is rich. However, he is unhappy.', 'He is rich however, he is unhappy.'], answer: 1, whyWrong: ['কমা দিয়ে দুটো বাক্য জোড়া যায় না।', null, 'ভুল জায়গায় কমা।'] }, 'However, — নতুন বাক্যে।'),
        q('fill', 1, 'link.contrast', { prompt: { en: 'In spite ___ the traffic, we reached on time.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['of'] }, 'in spite of — এই নিয়ম।'),
        q('fill', 2, 'link.contrast', { prompt: { en: 'The task was hard. ___, we finished it. (তবুও)', bn: 'একটা সংযোজক লেখো।' }, accept: ['Nevertheless', 'However', 'Still', 'Yet', 'Even so'] }, 'nevertheless — এই নিয়ম।'),
        q('error', 2, 'link.contrast', { prompt: TAP, segments: ['Despite of his illness,', 'he attended', 'the meeting.'], wrong: 0, fix: 'Despite his illness,' }, 'despite — of নয়।'),
        q('error', 3, 'link.contrast', { prompt: TAP, segments: ['Despite it was raining,', 'the farmers', 'kept working in the field.'], wrong: 0, fix: 'Although it was raining,' }, 'clause — although — এই নিয়ম।'),
        q('correct', 2, 'link.contrast', { prompt: { en: 'Although she was tired, but she cooked dinner.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Although she was tired, she cooked dinner.', 'Though she was tired, she cooked dinner.', 'She was tired, but she cooked dinner.', 'Despite being tired, she cooked dinner.'] }, 'although, but নয়।'),
        q('translate', 2, 'link.contrast', { prompt: { bn: 'রিনা চা ভালোবাসে, অথচ মিনা কফি।' }, accept: ['Rina likes tea, whereas Mina likes coffee.', 'Rina likes tea, while Mina likes coffee.', 'Rina likes tea but Mina likes coffee.', 'Rina loves tea, whereas Mina loves coffee.'] }, 'whereas — এই নিয়ম।'),
        q('translate', 3, 'link.contrast', { prompt: { bn: 'প্রবল বৃষ্টি সত্ত্বেও আমরা খেললাম।' }, accept: ['Despite the heavy rain, we played.', 'In spite of the heavy rain, we played.', 'Although it rained heavily, we played.', 'We played despite the heavy rain.', 'We played in spite of the heavy rain.', 'Although it was raining heavily, we played.'] }, 'despite — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Cause and effect', bn: 'কারণ আর ফল' },
      minutes: 12,
      concepts: ['link.cause_effect'],
      learn: '**কারণ** বোঝাতে: **because / since / as + clause** (কারণ সে অসুস্থ ছিল), **because of / due to / owing to + নামপদ** (তার অসুস্থতার জন্য)। **ফল** বোঝাতে: **so** (বাক্যের ভেতরে), **therefore, as a result, consequently, thus** (আনুষ্ঠানিক, নতুন বাক্যের শুরুতে, পরে কমা)। নিয়ম মনে রাখো: **because + বাক্য, because of + নামপদ** — আর **because আর so একসঙ্গে নয়**।',
      why: 'রচনা, প্রতিবেদন আর ব্যাখ্যামূলক উত্তরে কারণ-ফল দেখানোই মূল কাজ — "Why did the flood happen?" error spotting-এ "Because of he was late", "due to heavy rain the match cancelled", "Because it rained, so we stayed" — এই ভুলগুলো প্রায়ই আসে।',
      concept: `**কারণ — clause না নামপদ**

| সংযোজক | পরে | উদাহরণ |
|---|---|---|
| because | clause | He was absent **because** he was ill. |
| since / as | clause (কারণ জানা) | **As** it was late, we went home. |
| because of | নামপদ | He was absent **because of** his illness. |
| due to | নামপদ (প্রায়ই be-র পরে) | The delay was **due to** fog. |
| owing to | নামপদ (আনুষ্ঠানিক) | **Owing to** the strike, offices were closed. |
| thanks to | নামপদ (ভালো ফলে) | **Thanks to** your help, I passed. |

**ফল**

| সংযোজক | কোথায় | উদাহরণ |
|---|---|---|
| so | বাক্যের ভেতরে | It rained, **so** we stayed home. |
| therefore | নতুন বাক্য / ; পরে | He did not study. **Therefore**, he failed. |
| as a result | নতুন বাক্য | The river rose. **As a result**, villages flooded. |
| consequently | নতুন বাক্য | Prices rose. **Consequently**, sales fell. |
| thus | আনুষ্ঠানিক | **Thus**, we can conclude … |

**চেনা ভুল**
| ✗ | ✓ |
|---|---|
| Because of he was ill, … | Because he was ill, … |
| Because it rained, so we stayed. | Because it rained, we stayed. / It rained, so we stayed. |
| He failed because of he didn't study. | He failed because he didn't study. |`,
      explain: `**because + so — একটাই বসবে:**
বাংলায় "যেহেতু … তাই …" দুটোই বলা যায়, ইংরেজিতে **একটা:**
- ✓ **Because** it rained, we stayed home.
- ✓ It rained, **so** we stayed home.
- ✗ **Because** it rained, **so** we stayed home.

**due to বনাম because of:**
- পুরোনো কড়া নিয়মে **due to** শুধু **be-র পরে**: The delay **was due to** fog.
- বাক্যের শুরুতে **because of / owing to** বেশি নিরাপদ: **Owing to** fog, the train was late.

**since — দুই অর্থ:**
- সময়: I have lived here **since** 2015.
- কারণ: **Since** you are here, let us start.

**thanks to — ভালো ফলে, ব্যঙ্গেও:**
- **Thanks to** the doctor, he survived.

**ফলের সংযোজকের বিরামচিহ্ন (however-এর মতো):**
- "He did not study. **Therefore,** he failed." ✓
- "He did not study, therefore he failed." ✗

**so … that / such … that (L4-03):** He was **so** tired **that** he slept at once.

ব্যাখ্যামূলক উত্তর লেখার সময় প্রতিটা কারণের জন্য একটা বাক্য আর তার ফলের জন্য একটা বাক্য রাখো — "Trees are cut. As a result, rainfall decreases." এই জোড়া-বাক্যের কাঠামোয় উত্তর পরিষ্কার হয়, আর পরীক্ষক সহজে যুক্তি অনুসরণ করতে পারেন।

পরীক্ষার খাতায় একটা ছোট অভ্যাস রাখো — প্রতিটা because-এর পরে দেখে নাও কর্তা আর ক্রিয়া আছে কিনা।

**মনে রাখার উপায়:** "because + বাক্য, because of + নামপদ; because আর so — একটাই।"

**পরীক্ষার ফাঁদ:** "Because of he missed the bus, he was late." → **Because he missed the bus, he was late.**`,
      rules: [
        { formula: 'because / since / as + clause · because of / due to / owing to + noun', note: 'বাক্য না নামপদ — দেখে বাছো।' },
        { formula: 'never "because … so" · Therefore, / As a result, + new sentence', note: 'একটা সংযোজকই যথেষ্ট।' },
      ],
      examples: [
        ex('অসুস্থ ছিল বলে সে আসেনি।', 'He was absent because he was ill.', 'because + clause — মনে রাখো।'),
        ex('অসুস্থতার জন্য সে আসেনি।', 'He was absent because of his illness.', 'because of + নামপদ।'),
        ex('কুয়াশার জন্য ট্রেন দেরিতে চলছে।', 'The delay is due to fog.', 'be + due to — মনে রাখো।'),
        ex('বৃষ্টি হচ্ছিল, তাই আমরা বাড়িতে ছিলাম।', 'It was raining, so we stayed at home.', 'so — একা।'),
        ex('সে পড়েনি। ফলে ফেল করল।', 'He did not study. As a result, he failed.', 'as a result — মনে রাখো।'),
        ex('তোমার সাহায্যের জন্যই আমি পাশ করেছি।', 'Thanks to your help, I passed.', 'thanks to — মনে রাখো।'),
      ],
      translate: [
        { bn: 'যেহেতু বৃষ্টি হচ্ছিল, তাই আমরা বাড়িতে ছিলাম।', en: 'Because it was raining, we stayed at home.', literal: 'Because it was raining, so we stayed at home.', note: 'because আর so একসঙ্গে নয়।' },
        { bn: 'অসুস্থতার জন্য সে আসেনি।', en: 'He was absent because of his illness.', literal: 'He was absent because of he was ill.', note: 'because of + নামপদ।' },
        { bn: 'কুয়াশার জন্য ট্রেন দেরিতে চলছে।', en: 'The train is late due to fog.' },
        { bn: 'সে পড়েনি। ফলে ফেল করল।', en: 'He did not study. As a result, he failed.' },
      ],
      rightWrong: [
        { wrong: 'Because of he was ill, he stayed home.', right: 'Because he was ill, he stayed home.', why: 'clause-এর আগে because।' },
        { wrong: 'Because it rained, so the match was stopped.', right: 'Because it rained, the match was stopped.', why: 'because আর so একসঙ্গে নয়।' },
        { wrong: 'He was lazy, therefore he failed.', right: 'He was lazy. Therefore, he failed.', why: 'therefore — নতুন বাক্যে।' },
      ],
      mistakes: [
        { title: 'since — সময় না কারণ', body: 'since-এর পরে সময় (since 2015) — সময়; পূর্ণ বাক্য (since you are here) — কারণ।' },
        { title: 'due to-কে বাক্যের শুরুতে', body: 'নিরাপদ: **Owing to / Because of the strike, …;** be-র পরে **was due to।**' },
      ],
      realLife: 'প্রতিবেদনে: **"Owing to heavy rainfall, the river overflowed. As a result, several villages were flooded. Because the roads were damaged, relief could not reach on time. Therefore, the administration has asked for army help."**',
      revision: [
        'because / since / as + clause — মনে রাখো।',
        'because of / due to / owing to / thanks to + নামপদ।',
        'so — বাক্যের ভেতরে; Therefore, / As a result, / Consequently, — নতুন বাক্যে।',
        'because … so একসঙ্গে নয়।',
      ],
      items: [
        q('mcq', 1, 'link.cause_effect', { prompt: { en: 'He was absent ___ his illness.', bn: 'নামপদের আগে।' }, options: ['because', 'because of', 'so'], answer: 1, whyWrong: ['clause লাগে।', null, 'ফল বোঝায়।'] }, 'because of + নামপদ।'),
        q('mcq', 1, 'link.cause_effect', { prompt: { en: 'He was absent ___ he was ill.', bn: 'clause-এর আগে।' }, options: ['because', 'because of', 'due to'], answer: 0, whyWrong: [null, 'নামপদ লাগে।', 'নামপদ লাগে।'] }, 'because + clause — এই নিয়ম।'),
        q('mcq', 2, 'link.cause_effect', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Because it rained, so we stayed home.', 'Because it rained, we stayed home.', 'Because of it rained, we stayed home.'], answer: 1, whyWrong: ['because আর so একসঙ্গে নয়।', null, 'because of + নামপদ।'] }, 'একটা সংযোজক।'),
        q('mcq', 2, 'link.cause_effect', { prompt: { en: 'He did not study. ___, he failed.', bn: 'ফল।' }, options: ['Because', 'As a result', 'Although'], answer: 1, whyWrong: ['কারণ।', null, 'বৈপরীত্য।'] }, 'as a result — এই নিয়ম।'),
        q('mcq', 3, 'link.cause_effect', { prompt: { en: '___ your timely help, the patient survived.', bn: 'ভালো ফলের কারণ।' }, options: ['Thanks to', 'Despite', 'Although'], answer: 0, whyWrong: [null, 'বৈপরীত্য।', 'clause লাগে, বৈপরীত্য।'] }, 'thanks to — এই নিয়ম।'),
        q('mcq', 3, 'link.cause_effect', { prompt: { bn: 'কোন বাক্যে বিরামচিহ্ন ঠিক?' }, options: ['He was lazy, therefore he failed.', 'He was lazy. Therefore, he failed.', 'He was lazy therefore, he failed.'], answer: 1, whyWrong: ['কমা দিয়ে দুটো বাক্য জোড়া যায় না।', null, 'ভুল জায়গায় কমা।'] }, 'Therefore, — নতুন বাক্যে।'),
        q('fill', 1, 'link.cause_effect', { prompt: { en: 'It was raining, ___ we stayed at home.', bn: '"তাই"' }, accept: ['so'] }, 'so — এই নিয়ম।'),
        q('fill', 2, 'link.cause_effect', { prompt: { en: 'The delay was ___ to thick fog.', bn: 'be-র পরে।' }, accept: ['due'] }, 'due to — এই নিয়ম।'),
        q('error', 2, 'link.cause_effect', { prompt: TAP, segments: ['Because of he missed the bus,', 'he reached', 'the office late.'], wrong: 0, fix: 'Because he missed the bus,' }, 'because + clause — এই নিয়ম।'),
        q('error', 3, 'link.cause_effect', { prompt: TAP, segments: ['Since the shop was closed,', 'so we went', 'to another one.'], wrong: 1, fix: 'we went' }, 'since আর so একসঙ্গে নয়।'),
        q('correct', 2, 'link.cause_effect', { prompt: { en: 'Because it was late, so they went home.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Because it was late, they went home.', 'It was late, so they went home.', 'As it was late, they went home.', 'Since it was late, they went home.'] }, 'একটা সংযোজক।'),
        q('translate', 2, 'link.cause_effect', { prompt: { bn: 'কুয়াশার জন্য ট্রেন দেরিতে চলছে।' }, accept: ['The train is late due to fog.', 'The train is late because of fog.', 'The train is running late due to fog.', 'The train is running late because of fog.', 'The train is late because of the fog.', 'The train is running late because of the fog.'] }, 'due to / because of — এই নিয়ম।'),
        q('translate', 3, 'link.cause_effect', { prompt: { bn: 'যেহেতু বৃষ্টি হচ্ছিল, তাই আমরা বাড়িতে ছিলাম।' }, accept: ['Because it was raining, we stayed at home.', 'As it was raining, we stayed at home.', 'Since it was raining, we stayed at home.', 'It was raining, so we stayed at home.', 'Because it was raining, we stayed home.', 'It was raining, so we stayed home.'] }, 'because — so নয়।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Sequence and conclusion', bn: 'ক্রম আর উপসংহার' },
      minutes: 10,
      concepts: ['link.sequence_conclusion'],
      learn: '**ক্রম** বোঝাতে: **first / firstly, second / secondly, then, next, after that, afterwards, meanwhile** (একই সময়ে), **finally / lastly** (তালিকার শেষটা)। **উপসংহারে**: **in conclusion, to sum up, in short, overall, all in all**। সাবধান: **at last** মানে "অনেক অপেক্ষার পর অবশেষে" — তালিকার শেষ বিন্দু বোঝাতে **finally / lastly**, at last নয়। আর **firstly … secondly … lastly** একই ধাঁচে রাখো (firstly … second … at last ✗)।',
      why: 'প্রক্রিয়া বর্ণনা (কীভাবে চা বানায়, কীভাবে ফর্ম পূরণ করে), গল্প আর রচনার শেষ অনুচ্ছেদে এই শব্দগুলো লাগে। পরীক্ষার "process writing" আর রচনায় গোছানো ক্রমের জন্য নম্বর থাকে। "At last, I want to say …" — রচনার শেষে এই ভুল খুব চেনা।',
      concept: `**ক্রম**

| সংযোজক | ব্যবহার | উদাহরণ |
|---|---|---|
| first / firstly | প্রথম ধাপ | **First**, boil the water. |
| second / secondly | দ্বিতীয় | **Secondly**, add the tea leaves. |
| then / next | পরের ধাপ | **Then** add milk and sugar. |
| after that / afterwards | তার পরে | **After that**, strain the tea. |
| meanwhile | একই সময়ে | **Meanwhile**, warm the cups. |
| finally / lastly | শেষ ধাপ | **Finally**, serve it hot. |

**at last বনাম finally / lastly**
| শব্দ | অর্থ | উদাহরণ |
|---|---|---|
| at last | দীর্ঘ অপেক্ষার পর | The bus came **at last**! |
| finally | শেষ ধাপ / অবশেষে | **Finally**, sign the form. |
| lastly | তালিকার শেষ বিন্দু | **Lastly**, I thank my teachers. |

**উপসংহার**
| সংযোজক | উদাহরণ |
|---|---|
| in conclusion | **In conclusion**, trees are vital for life. |
| to sum up | **To sum up**, the plan has three benefits. |
| in short | **In short**, the trip was a success. |
| overall / all in all | **Overall**, the results were good. |`,
      explain: `**ধাপের সংযোজক একই ধাঁচে:**
- ✓ firstly, secondly, thirdly, lastly
- ✓ first, second, third, finally
- ✓ first, then, next, after that, finally
- ✗ firstly, second, at last (মিশিয়ে ফেলা)

**after বনাম afterwards:**
- **after** + নামপদ / clause: **After** lunch, we left. / **After** we ate, we left.
- **afterwards** একা (পরে): We ate lunch. **Afterwards**, we left. ("After, we left" ✗)

**meanwhile — দুটো কাজ একসঙ্গে:**
- Boil the rice. **Meanwhile**, cut the vegetables.

**রচনার শেষ অনুচ্ছেদ:**
- ✓ **In conclusion**, we must plant more trees.
- ✗ **At last**, I want to say that we must plant more trees.
- ✗ **In conclusion to sum up** — দুটো একসঙ্গে নয়।

**প্রক্রিয়া বর্ণনায় কর্মবাচ্য (L4-01):**
আনুষ্ঠানিক প্রতিবেদনে: "**First**, the form **is filled in**. **Then** it **is submitted** to the office."

প্রক্রিয়া লেখার আগে ধাপগুলো খাতার মার্জিনে নম্বর দিয়ে লিখে নাও — ১, ২, ৩। তারপর প্রতিটা নম্বরের জায়গায় একটা করে সংযোজক বসাও। এতে কোনো ধাপ বাদ পড়ে না, আর ক্রমও গুলিয়ে যায় না।

**মনে রাখার উপায়:** "ধাপের শেষ — finally / lastly; অপেক্ষার শেষ — at last; রচনার শেষ — in conclusion।"

**পরীক্ষার ফাঁদ:** "At last, I would like to say that pollution must be stopped." → **In conclusion, pollution must be stopped.**`,
      rules: [
        { formula: 'first(ly) → second(ly) → then / next → after that → finally / lastly', note: 'একই ধাঁচে ক্রম রাখো।' },
        { formula: 'at last (after a long wait) ≠ lastly · In conclusion, / To sum up, (final paragraph)', note: 'রচনার শেষে at last নয়।' },
      ],
      examples: [
        ex('প্রথমে জল ফোটাও।', 'First, boil the water.', 'first — মনে রাখো।'),
        ex('তারপর চা-পাতা দাও।', 'Then add the tea leaves.', 'then — মনে রাখো।'),
        ex('এর মধ্যে কাপগুলো গরম করো।', 'Meanwhile, warm the cups.', 'একই সময়ে।'),
        ex('শেষে গরম গরম পরিবেশন করো।', 'Finally, serve it hot.', 'শেষ ধাপ।'),
        ex('অবশেষে বাস এল!', 'The bus came at last!', 'দীর্ঘ অপেক্ষার পর।'),
        ex('উপসংহারে বলা যায়, গাছ জীবনের জন্য অপরিহার্য।', 'In conclusion, trees are vital for life.', 'in conclusion — মনে রাখো।'),
      ],
      translate: [
        { bn: 'উপসংহারে বলা যায়, গাছ জীবনের জন্য অপরিহার্য।', en: 'In conclusion, trees are vital for life.', literal: 'At last, trees are vital for life.', note: 'রচনার শেষে in conclusion।' },
        { bn: 'অবশেষে বাস এল!', en: 'The bus came at last!', note: 'অপেক্ষার শেষ — at last।' },
        { bn: 'প্রথমে জল ফোটাও।', en: 'First, boil the water.' },
        { bn: 'আমরা দুপুরের খাবার খেলাম। তারপর বেরিয়ে পড়লাম।', en: 'We had lunch. Afterwards, we left.' },
      ],
      rightWrong: [
        { wrong: 'At last, I want to say that we must save water.', right: 'In conclusion, we must save water.', why: 'রচনার শেষে in conclusion।' },
        { wrong: 'We had lunch. After, we went out.', right: 'We had lunch. Afterwards, we went out.', why: 'একা — afterwards।' },
        { wrong: 'Firstly, … Second, … At last, …', right: 'Firstly, … Secondly, … Lastly, …', why: 'একই ধাঁচ।' },
      ],
      mistakes: [
        { title: 'at last দিয়ে তালিকা শেষ', body: 'তালিকার শেষ বিন্দু — **lastly / finally;** at last = অপেক্ষার শেষে।' },
        { title: 'দুটো উপসংহার-শব্দ একসঙ্গে', body: '**In conclusion, to sum up, …** ✗ — একটাই বসাও।' },
      ],
      realLife: 'প্রক্রিয়া বর্ণনা: **"How to apply for a ration card: First, collect the form from the block office. Then fill it in carefully. After that, attach copies of your Aadhaar card. Meanwhile, get a photograph ready. Finally, submit the form at the counter."**',
      revision: [
        'first(ly), second(ly), then, next, after that, meanwhile, finally / lastly — মনে রাখো।',
        'একই ধাঁচ রাখো — firstly … secondly … lastly।',
        'at last = দীর্ঘ অপেক্ষার পর; তালিকা বা রচনার শেষে নয়।',
        'In conclusion / To sum up / In short / Overall — শেষ অনুচ্ছেদে একটাই।',
      ],
      items: [
        q('mcq', 1, 'link.sequence_conclusion', { prompt: { en: 'We waited for two hours, and the train came ___.', bn: '"অবশেষে" (দীর্ঘ অপেক্ষার পর)' }, options: ['lastly', 'at last', 'in conclusion'], answer: 1, whyWrong: ['তালিকার শেষে।', null, 'রচনার শেষে।'] }, 'at last — এই নিয়ম।'),
        q('mcq', 1, 'link.sequence_conclusion', { prompt: { en: '___, trees are vital for life. (essay\'s last paragraph)', bn: 'রচনার শেষ অনুচ্ছেদ।' }, options: ['At last', 'In conclusion', 'Meanwhile'], answer: 1, whyWrong: ['অপেক্ষার শেষ।', null, 'একই সময়ে।'] }, 'in conclusion — এই নিয়ম।'),
        q('mcq', 2, 'link.sequence_conclusion', { prompt: { en: 'Boil the rice. ___, cut the vegetables.', bn: '"এর মধ্যে"' }, options: ['Meanwhile', 'Lastly', 'In short'], answer: 0, whyWrong: [null, 'শেষ ধাপ।', 'উপসংহার।'] }, 'meanwhile — এই নিয়ম।'),
        q('mcq', 2, 'link.sequence_conclusion', { prompt: { en: 'We had lunch. ___, we went to the museum.', bn: '"তারপর" (একা)' }, options: ['After', 'Afterwards', 'At last'], answer: 1, whyWrong: ['after-এর পরে নামপদ / clause লাগে।', null, 'অপেক্ষার অর্থ।'] }, 'afterwards — এই নিয়ম।'),
        q('mcq', 3, 'link.sequence_conclusion', { prompt: { bn: 'কোন ক্রমটা একই ধাঁচে?' }, options: ['Firstly, Second, At last', 'Firstly, Secondly, Lastly', 'First, Secondly, At last'], answer: 1, whyWrong: ['মিশ্র।', null, 'মিশ্র।'] }, 'একই ধাঁচ।'),
        q('mcq', 3, 'link.sequence_conclusion', { prompt: { bn: 'রচনার শেষে কোনটা ঠিক?' }, options: ['At last, I want to say that we must save water.', 'In conclusion, we must save water.', 'In conclusion, to sum up, we must save water.'], answer: 1, whyWrong: ['at last — অপেক্ষার শেষ।', null, 'দুটো একসঙ্গে নয়।'] }, 'in conclusion — এই নিয়ম।'),
        q('fill', 1, 'link.sequence_conclusion', { prompt: { en: '___, boil the water. Then add the tea.', bn: '"প্রথমে"' }, accept: ['First', 'Firstly', 'First of all'] }, 'first — এই নিয়ম।'),
        q('fill', 2, 'link.sequence_conclusion', { prompt: { en: 'To sum ___, the trip was a great success.', bn: 'উপসংহার — শব্দ লেখো।' }, accept: ['up'] }, 'to sum up — এই নিয়ম।'),
        q('error', 2, 'link.sequence_conclusion', { prompt: TAP, segments: ['We finished the exam.', 'After, we went', 'to the canteen.'], wrong: 1, fix: 'Afterwards, we went' }, 'afterwards — এই নিয়ম।'),
        q('error', 3, 'link.sequence_conclusion', { prompt: TAP, segments: ['At last, I would like to say', 'that every citizen', 'must vote.'], wrong: 0, fix: 'In conclusion, I would like to say' }, 'রচনার শেষে in conclusion।'),
        q('order', 2, 'link.sequence_conclusion', { prompt: { bn: 'চা বানানোর ধাপগুলো সাজাও।' }, answer: ['First, boil the water.', 'Then add the tea leaves.', 'After that, add milk and sugar.', 'Finally, serve it hot.'] }, 'first → then → after that → finally — এই নিয়ম।'),
        q('translate', 2, 'link.sequence_conclusion', { prompt: { bn: 'অবশেষে বাস এল!' }, accept: ['The bus came at last!', 'At last the bus came!', 'The bus finally came!', 'Finally, the bus came!'] }, 'at last — এই নিয়ম।'),
        q('translate', 3, 'link.sequence_conclusion', { prompt: { bn: 'আমরা দুপুরের খাবার খেলাম। তারপর বেরিয়ে পড়লাম।' }, accept: ['We had lunch. Afterwards, we left.', 'We had lunch. Then we left.', 'We had lunch. After that, we left.', 'We had lunch. Afterwards, we went out.', 'We had lunch. Then we went out.', 'We had lunch. After that, we went out.'] }, 'afterwards / after that — এই নিয়ম।'),
      ],
    }),
  ],
};
