'use strict';

/**
 * L3-14 Sentence Expansion (adding detail). Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: growing a short sentence with adjectives and adverbs, prepositional phrases (where, when, how, with
 * whom), the order of added detail (manner – place – time; adjective order at a basic level), and a step-by-step
 * method that turns a 3-word sentence into a 12–15-word one. Joining clauses comes in L3-15 to L3-17.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-14-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-14',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'ছোট বাক্যকে বড় ও তথ্যপূর্ণ করা: বিশেষণ আর ক্রিয়াবিশেষণ যোগ (a tall boy, ran fast), অব্যয়ের দল দিয়ে কোথায় / কখন / কীভাবে / কার সঙ্গে, যোগ করা অংশগুলোর ঠিক ক্রম (কীভাবে – কোথায় – কখন), আর তিন শব্দের বাক্যকে ধাপে ধাপে পনেরো শব্দে নিয়ে যাওয়া।',
    en: 'Expanding sentences with adjectives, adverbs and prepositional phrases, putting the added detail in the right order, and growing a 3-word sentence step by step.',
  },
  prerequisites: ['L1-04', 'L1-05', 'L1-06', 'L3-03'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Adding adjectives and adverbs', bn: 'বিশেষণ আর ক্রিয়াবিশেষণ যোগ করা' },
      minutes: 10,
      concepts: ['expand.adj_adv'],
      learn: 'একটা ছোট বাক্য — **The boy ran.** — ঠিক, কিন্তু তথ্য কম। বড় করার প্রথম ধাপ: **বিশেষ্যর আগে বিশেষণ** (কেমন ছেলে?) আর **ক্রিয়ার পরে ক্রিয়াবিশেষণ** (কীভাবে দৌড়ল?): The **little** boy ran **fast**. বিশেষণ বসে বিশেষ্যর **ঠিক আগে** (a **red** bag), বা be-এর পরে (The bag is **red**)। কীভাবে-র ক্রিয়াবিশেষণ সাধারণত **কর্মের পরে**: She speaks English **well** (She speaks well English ✗)।',
      why: 'পরীক্ষার paragraph, letter আর report-এ শুধু ছোট বাক্য লিখলে লেখা শিশুসুলভ লাগে, নম্বর কম আসে। আবার বাংলার ক্রম মেনে লিখলে বিশেষণ বা ক্রিয়াবিশেষণ ভুল জায়গায় বসে: "She speaks well English", "a boy tall", "He very fast runs"। ঠিক জায়গায় একটা-দুটো শব্দ যোগ করলেই বাক্য পরিণত শোনায়।',
      concept: `**কোথায় বসে:**
| কী যোগ করছি | কোথায় | উদাহরণ |
|---|---|---|
| বিশেষণ (কেমন) | বিশেষ্যর ঠিক আগে | a **tall** boy, **fresh** fish |
| বিশেষণ (be-এর পরে) | is / was-এর পরে | The fish is **fresh**. |
| ক্রিয়াবিশেষণ (কীভাবে) | ক্রিয়ার পরে, কর্ম থাকলে কর্মের পরে | He ran **fast**. She speaks English **well**. |
| very / too / quite | বিশেষণ বা ক্রিয়াবিশেষণের আগে | **very** tall, **quite** slowly |

The boy ran. → The **little** boy ran **very fast**.`,
      explain: `**বিশেষণ — বিশেষ্যর আগে, বাংলার মতোই:**
- লাল ব্যাগ → a **red** bag
- দুটো বড় ঘর → two **big** rooms
- বিশেষণ বহুবচন হয় না: **reds** bags ✗ → red bags

**ক্রিয়াবিশেষণ — বাংলার উল্টো জায়গায়:**
বাংলায় "সে **ভালো** ইংরেজি বলে" — "ভালো" ক্রিয়ার আগে। ইংরেজিতে কর্মের পরে:
| ✗ | ✓ |
|---|---|
| She well speaks English. | She speaks English **well**. |
| He carefully drove the car. (চলে, তবে) | He drove the car **carefully**. |
| He very fast runs. | He runs **very fast**. |

**কত ঘন ঘন (always, often, never) — আলাদা জায়গা:** মূল ক্রিয়ার আগে, be-এর পরে (L1-05): She **always** comes on time. He **is never** late.

**বিশেষণ না ক্রিয়াবিশেষণ?**
- বিশেষ্যকে বর্ণনা করলে বিশেষণ: a **careful** driver
- ক্রিয়াকে বর্ণনা করলে ক্রিয়াবিশেষণ: He drives **carefully**.
- He drives **careful** ✗

**একটা-দুটোই যথেষ্ট:** "The very very nice good beautiful girl" — বেশি শব্দে লেখা ভারী হয়। ঠিক শব্দ বাছো।

**মনে রাখার উপায়:** "কেমন?" → বিশেষণ, বিশেষ্যর আগে। "কীভাবে?" → ক্রিয়াবিশেষণ, বাক্যের ক্রিয়া-কর্মের পরে।

**পরীক্ষার ফাঁদ:** "He speaks very well English." → **He speaks English very well.**`,
      rules: [
        { formula: 'adjective + noun · be + adjective', note: 'কেমন — বিশেষ্যর আগে, বা be-এর পরে।' },
        { formula: 'verb (+ object) + adverb of manner', note: 'কীভাবে — কর্মের পরে, ক্রিয়া আর কর্মের মাঝে নয়।' },
      ],
      examples: [
        ex('ছোট ছেলেটা খুব জোরে দৌড়ল।', 'The little boy ran very fast.', 'বিশেষণ আগে, ক্রিয়াবিশেষণ পরে।'),
        ex('ও ভালো ইংরেজি বলে।', 'She speaks English well.', 'well কর্মের পরে।'),
        ex('মা টাটকা মাছ কিনলেন।', 'Mother bought fresh fish.', 'বিশেষণ বিশেষ্যর আগে।'),
        ex('মাছটা টাটকা।', 'The fish is fresh.', 'be-এর পরে বিশেষণ।'),
        ex('ড্রাইভার সাবধানে গাড়ি চালালেন।', 'The driver drove the car carefully.', 'কীভাবে — কর্মের পরে।'),
        ex('সে একজন সাবধানী চালক।', 'He is a careful driver.', 'বিশেষ্যর আগে বিশেষণ careful।'),
      ],
      translate: [
        { bn: 'ও ভালো ইংরেজি বলে।', en: 'She speaks English well.', literal: 'She well speaks English.', note: 'well বাক্যের শেষে।' },
        { bn: 'ড্রাইভার সাবধানে গাড়ি চালালেন।', en: 'The driver drove the car carefully.', note: 'carefully কর্মের পরে।' },
        { bn: 'আমরা দুটো বড় ঘর ভাড়া নিলাম।', en: 'We rented two big rooms.' },
        { bn: 'বুড়ো লোকটা আস্তে আস্তে হাঁটছিলেন।', en: 'The old man was walking slowly.' },
      ],
      rightWrong: [
        { wrong: 'She speaks very well English.', right: 'She speaks English very well.', why: 'ক্রিয়াবিশেষণ কর্মের পরে বসে।' },
        { wrong: 'He drives careful.', right: 'He drives carefully.', why: 'ক্রিয়ার বর্ণনায় ক্রিয়াবিশেষণ।' },
        { wrong: 'I bought two reds bags.', right: 'I bought two red bags.', why: 'বিশেষণ বহুবচন হয় না।' },
      ],
      mistakes: [
        { title: 'ক্রিয়াবিশেষণ ক্রিয়া আর কর্মের মাঝে', body: '**He reads loudly the newspaper.** ভুল — ক্রিয়া আর কর্ম একসঙ্গে থাকে: **He reads the newspaper loudly।**' },
        { title: 'ক্রিয়ার বর্ণনায় বিশেষণ', body: '**She sings sweet. He worked hard-ly.** — ক্রিয়ার বর্ণনায় **sweetly**; কিন্তু hard নিজেই ক্রিয়াবিশেষণ: **He worked hard।**' },
      ],
      realLife: 'রিপোর্টের প্রথম লাইন: **"A huge fire broke out suddenly in a crowded market. Firemen worked bravely and quickly."**',
      revision: [
        'কেমন — বিশেষণ, বিশেষ্যর আগে।',
        'কীভাবে — ক্রিয়াবিশেষণ, কর্মের পরে।',
        'very / too — বিশেষণ বা ক্রিয়াবিশেষণের আগে।',
        'বিশেষণ বহুবচন হয় না: red bags।',
      ],
      items: [
        q('mcq', 1, 'expand.adj_adv', { prompt: { bn: '"ও ভালো ইংরেজি বলে।" — কোনটি?' }, options: ['She well speaks English.', 'She speaks English well.', 'She speaks well English.'], answer: 1, whyWrong: ['well ক্রিয়ার আগে নয়।', null, 'ক্রিয়া আর কর্মের মাঝে নয়।'] }, 'well কর্মের পরে।'),
        q('mcq', 1, 'expand.adj_adv', { prompt: { bn: '"একটা লাল ব্যাগ" — কোনটি?' }, options: ['a bag red', 'a red bag', 'a reds bag'], answer: 1, whyWrong: ['বিশেষণ বিশেষ্যর আগে।', null, 'বিশেষণ বহুবচন নয়।'] }, 'বিশেষণ বিশেষ্যর আগে।'),
        q('mcq', 2, 'expand.adj_adv', { prompt: { en: 'He drives very ___.', bn: 'ঠিক শব্দ বাছো।' }, options: ['careful', 'carefully', 'care'], answer: 1, whyWrong: ['ক্রিয়ার বর্ণনায় ক্রিয়াবিশেষণ।', null, 'care বিশেষ্য।'] }, 'ক্রিয়ার বর্ণনা — carefully।'),
        q('mcq', 2, 'expand.adj_adv', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He reads loudly the newspaper.', 'He reads the newspaper loudly.', 'He loudly the newspaper reads.'], answer: 1, whyWrong: ['ক্রিয়া আর কর্মের মাঝে নয়।', null, 'ক্রম পুরো ভুল।'] }, 'কর্মের পরে ক্রিয়াবিশেষণ।'),
        q('mcq', 3, 'expand.adj_adv', { prompt: { bn: 'কোন বাক্যে careful ঠিকভাবে বসেছে?' }, options: ['He is a careful driver.', 'He drives careful.', 'He careful drives.'], answer: 0, whyWrong: [null, 'ক্রিয়ার পরে carefully লাগে।', 'ক্রম ভুল, রূপও ভুল।'] }, 'বিশেষ্যর আগে বিশেষণ careful।'),
        q('mcq', 3, 'expand.adj_adv', { prompt: { bn: '"The boy ran." বাক্যকে সবচেয়ে ঠিকভাবে বড় করেছে কোনটি?' }, options: ['The little boy ran very fast.', 'The boy little ran fast very.', 'The little boy very fast ran.'], answer: 0, whyWrong: [null, 'বিশেষণ আর very ভুল জায়গায়।', 'ক্রিয়াবিশেষণ ক্রিয়ার পরে।'] }, 'বিশেষণ আগে, ক্রিয়াবিশেষণ পরে।'),
        q('fill', 1, 'expand.adj_adv', { prompt: { en: 'Mother bought ___ fish.', bn: '"মা টাটকা মাছ কিনলেন।"' }, accept: ['fresh'] }, 'বিশেষণ বিশেষ্যর আগে।'),
        q('fill', 2, 'expand.adj_adv', { prompt: { en: 'The old man was walking ___.', bn: '"বুড়ো লোকটা আস্তে আস্তে হাঁটছিলেন।"' }, accept: ['slowly'] }, 'কীভাবে — slowly।'),
        q('error', 2, 'expand.adj_adv', { prompt: TAP, segments: ['She sings', 'very sweet', 'at every function.'], wrong: 1, fix: 'very sweetly' }, 'ক্রিয়ার বর্ণনায় ক্রিয়াবিশেষণ।'),
        q('error', 3, 'expand.adj_adv', { prompt: TAP, segments: ['My brother', 'speaks fluently', 'Hindi and Bengali.'], wrong: 1, fix: 'speaks' }, 'fluently বাক্যের শেষে — কর্মের পরে।'),
        q('correct', 2, 'expand.adj_adv', { prompt: { en: 'She speaks very well English.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She speaks English very well.'] }, 'ক্রিয়াবিশেষণ কর্মের পরে।'),
        q('order', 2, 'expand.adj_adv', { prompt: { bn: 'সাজাও: "ড্রাইভার সাবধানে গাড়ি চালালেন।"' }, answer: ['The driver', 'drove', 'the car', 'carefully.'] }, 'কর্তা, ক্রিয়া, কর্ম, তারপর কীভাবে।'),
        q('translate', 3, 'expand.adj_adv', { prompt: { bn: 'বুড়ো লোকটা আস্তে আস্তে হাঁটছিলেন।' }, accept: ['The old man was walking slowly.', 'The old man was walking very slowly.', 'The old man walked slowly.', 'The old gentleman was walking slowly.', 'The elderly man was walking slowly.'] }, 'বিশেষণ আগে, slowly শেষে।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Adding phrases: where, when, how, with whom', bn: 'অব্যয়ের দল: কোথায়, কখন, কীভাবে, কার সঙ্গে' },
      minutes: 12,
      concepts: ['expand.phrases'],
      learn: 'একটা শব্দের বদলে ছোট একটা **দল** যোগ করেও বাক্য বড় হয়। দলটা শুরু হয় অব্যয় (preposition) দিয়ে: **in** the garden (কোথায়), **after** lunch (কখন), **by** bus (কীভাবে), **with** my friends (কার সঙ্গে), **for** my mother (কার জন্য)। বাংলায় এগুলো শব্দের শেষে বিভক্তি হয়ে আসে — "বাগান**ে**", "বন্ধুদের **সঙ্গে**" — ইংরেজিতে অব্যয় বসে **আগে**।',
      why: 'রিপোর্ট আর চিঠিতে আসল তথ্যগুলো (কোথায়, কখন, কীভাবে) এই দলেই থাকে: "on 15 August at the school ground in the presence of the BDO"। বাঙালি ছাত্রছাত্রীরা অব্যয় বাদ দেয় ("I went school by bus") বা বাংলা ক্রমে পেছনে বসায় ("my friends with")। এই অংশে প্রতিটি প্রশ্নের জন্য চেনা অব্যয় আর তাদের জায়গা শিখবে।',
      concept: `**প্রশ্ন → অব্যয়ের দল:**
| প্রশ্ন | বাংলা | ইংরেজি দল |
|---|---|---|
| কোথায়? | বাগানে, স্কুলে | **in** the garden, **at** school |
| কখন? | দুপুরের খাবারের পরে, রবিবারে | **after** lunch, **on** Sunday |
| কীভাবে? | বাসে, হাতে | **by** bus, **by** hand |
| কার সঙ্গে? | বন্ধুদের সঙ্গে | **with** my friends |
| কার জন্য? | মায়ের জন্য | **for** my mother |
| কী দিয়ে? | ছুরি দিয়ে | **with** a knife |

বাংলা: বন্ধু**দের সঙ্গে** (শব্দ + বিভক্তি)
ইংরেজি: **with** my friends (অব্যয় + শব্দ)`,
      explain: `**একটা বাক্য, অনেক দল:**
I went. →
I went **to the fair**. (কোথায়)
I went to the fair **with my cousins**. (কার সঙ্গে)
I went to the fair with my cousins **by bus**. (কীভাবে)
I went to the fair with my cousins by bus **on Sunday**. (কখন)

**চেনা অব্যয় — কোনটা কোথায় (L0-10, L1-06):**
- জায়গা: in (ভেতরে / শহর), at (নির্দিষ্ট বিন্দু), on (ওপরে)
- সময়: at (ঘড়ির সময়), on (দিন / তারিখ), in (মাস / বছর)
- যান: by bus / by train / on foot (হেঁটে)
- কাজের যন্ত্র: with a pen; কর্তা: by the police

**অব্যয় বাদ দিয়ো না:**
| ✗ | ✓ |
|---|---|
| I go school by cycle. | I go **to** school by cycle. |
| She is waiting the bus. | She is waiting **for** the bus. |
| We reached at Siliguri. | We reached Siliguri. (reach-এর পরে at নয়) |

**বিশেষ্যর পরেও দল বসে:** the man **in the blue shirt**, a house **with a big garden**, the book **on the table** — এগুলো বিশেষ্যটাকে চিনিয়ে দেয়।

**মনে রাখার উপায়:** বাংলা শব্দের শেষে "-এ / -তে / -র সঙ্গে / -র জন্য / দিয়ে" দেখলে ইংরেজিতে সেই বিভক্তি অব্যয় হয়ে শব্দের **আগে** চলে আসে।

**পরীক্ষার ফাঁদ:** "He is waiting the bus." → **He is waiting for the bus.**`,
      rules: [
        { formula: 'preposition + noun phrase (in the garden, with my friends, by bus)', note: 'বাংলার বিভক্তি ইংরেজিতে অব্যয় হয়ে আগে বসে।' },
        { formula: 'noun + phrase (the man in the blue shirt)', note: 'বিশেষ্যর পরে দল বসে তাকে চিনিয়ে দেয়।' },
      ],
      examples: [
        ex('আমি রবিবারে খুড়তুতো ভাইদের সঙ্গে বাসে মেলায় গেলাম।', 'I went to the fair with my cousins by bus on Sunday.', 'চারটে দল এক বাক্যে।'),
        ex('বাচ্চারা বাগানে খেলছে।', 'The children are playing in the garden.', 'কোথায় — in the garden।'),
        ex('আমরা দুপুরের খাবারের পরে বেরোব।', 'We will go out after lunch.', 'কখন — after lunch।'),
        ex('ও মায়ের জন্য একটা শাড়ি কিনল।', 'She bought a saree for her mother.', 'কার জন্য — for।'),
        ex('নীল জামা পরা লোকটা আমার কাকা।', 'The man in the blue shirt is my uncle.', 'বিশেষ্যর পরে দল।'),
        ex('সে বাসের জন্য অপেক্ষা করছে।', 'He is waiting for the bus.', 'wait-এর সঙ্গে for।'),
      ],
      translate: [
        { bn: 'আমি বন্ধুদের সঙ্গে সিনেমা দেখলাম।', en: 'I watched a film with my friends.', literal: 'I my friends with film watched.', note: 'with আগে বসে।' },
        { bn: 'সে বাসের জন্য অপেক্ষা করছে।', en: 'He is waiting for the bus.', literal: 'He is waiting the bus.', note: 'for বাদ দেওয়া যায় না।' },
        { bn: 'ও মায়ের জন্য একটা শাড়ি কিনল।', en: 'She bought a saree for her mother.' },
        { bn: 'বড় বাগানওয়ালা একটা বাড়ি।', en: 'A house with a big garden.' },
      ],
      rightWrong: [
        { wrong: 'I go school by cycle.', right: 'I go to school by cycle.', why: 'গন্তব্যের আগে to লাগে।' },
        { wrong: 'He is waiting the bus.', right: 'He is waiting for the bus.', why: 'wait-এর পরে for।' },
        { wrong: 'We reached at Siliguri at night.', right: 'We reached Siliguri at night.', why: 'reach-এর পরে at বসে না।' },
      ],
      mistakes: [
        { title: 'অব্যয় পেছনে বসানো', body: 'বাংলার ক্রমে **my friends with, the table on** ভুল — ইংরেজিতে অব্যয় আগে: **with my friends, on the table।**' },
        { title: 'অব্যয় বাদ দেওয়া', body: '**I listen music. She is going office.** ভুল — **I listen to music. She is going to the office।**' },
      ],
      realLife: 'খবরের প্রথম বাক্য: **"A cycle rally was held in Bankura on Sunday morning with more than 200 students for road safety."**',
      revision: [
        'কোথায় / কখন / কীভাবে / কার সঙ্গে — অব্যয়ের দল।',
        'বাংলার বিভক্তি → ইংরেজি অব্যয়, শব্দের আগে।',
        'wait for, listen to, go to — অব্যয় বাদ নয়।',
        'reach, enter, attend-এর পরে অব্যয় নয়।',
      ],
      items: [
        q('mcq', 1, 'expand.phrases', { prompt: { bn: '"আমি বন্ধুদের সঙ্গে সিনেমা দেখলাম।" — কোনটি?' }, options: ['I watched a film my friends with.', 'I watched a film with my friends.', 'I with my friends a film watched.'], answer: 1, whyWrong: ['অব্যয় আগে বসে।', null, 'ক্রম ভুল।'] }, 'with আগে, তারপর বন্ধুরা।'),
        q('mcq', 1, 'expand.phrases', { prompt: { en: 'He is waiting ___ the bus.', bn: 'ঠিক শব্দ বাছো।' }, options: ['for', 'to', 'on'], answer: 0, whyWrong: [null, 'wait-এর সঙ্গে for।', 'wait-এর সঙ্গে for।'] }, 'wait for — এই নিয়ম।'),
        q('mcq', 2, 'expand.phrases', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['We reached at Siliguri.', 'We reached to Siliguri.', 'We reached Siliguri.'], answer: 2, whyWrong: ['reach-এর পরে at নয়।', 'reach-এর পরে to নয়।', null] }, 'reach-এর পরে অব্যয় নয়।'),
        q('mcq', 2, 'expand.phrases', { prompt: { bn: '"নীল জামা পরা লোকটা" — কোনটি?' }, options: ['the blue shirt in man', 'the man in the blue shirt', 'the in blue shirt man'], answer: 1, whyWrong: ['ক্রম উল্টো।', null, 'দল বিশেষ্যর পরে বসে।'] }, 'বিশেষ্যর পরে দল।'),
        q('mcq', 3, 'expand.phrases', { prompt: { bn: '"I went to the fair." — কোন বিস্তার ঠিক?' }, options: ['I went to the fair with my cousins by bus on Sunday.', 'I went to the fair my cousins with bus by Sunday on.', 'I went with to the fair my cousins on Sunday by bus.'], answer: 0, whyWrong: [null, 'অব্যয় পেছনে বসেছে।', 'with ভুল জায়গায়।'] }, 'প্রতিটি দল অব্যয় দিয়ে শুরু।'),
        q('mcq', 3, 'expand.phrases', { prompt: { en: 'She bought a saree ___ her mother.', bn: '"মায়ের জন্য"' }, options: ['to', 'for', 'with'], answer: 1, whyWrong: ['কার জন্য — for।', null, 'এর মানে মায়ের সঙ্গে।'] }, 'কার জন্য — for।'),
        q('fill', 1, 'expand.phrases', { prompt: { en: 'The children are playing ___ the garden.', bn: '"বাচ্চারা বাগানে খেলছে।"' }, accept: ['in'] }, 'ভেতরে — in।'),
        q('fill', 2, 'expand.phrases', { prompt: { en: 'I listen ___ music every evening.', bn: '"আমি রোজ সন্ধেয় গান শুনি।"' }, accept: ['to'] }, 'listen to — এই নিয়ম।'),
        q('error', 2, 'expand.phrases', { prompt: TAP, segments: ['Every day', 'I go school', 'by cycle.'], wrong: 1, fix: 'I go to school' }, 'গন্তব্যের আগে to।'),
        q('error', 3, 'expand.phrases', { prompt: TAP, segments: ['The students', 'entered into', 'the hall quietly.'], wrong: 1, fix: 'entered' }, 'enter-এর পরে into নয়।'),
        q('correct', 2, 'expand.phrases', { prompt: { en: 'He is waiting the bus.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He is waiting for the bus.'] }, 'wait for — এই নিয়ম।'),
        q('build', 2, 'expand.phrases', { prompt: { bn: 'শব্দগুলো দিয়ে বাক্য বানাও: "ও মায়ের জন্য একটা শাড়ি কিনল।"' }, words: ['she', 'bought', 'a saree', 'for', 'her mother'], accept: ['She bought a saree for her mother.', 'She bought her mother a saree.'] }, 'কার জন্য — for + বিশেষ্য।'),
        q('translate', 3, 'expand.phrases', { prompt: { bn: 'আমরা দুপুরের খাবারের পরে বাসে শহরে যাব।' }, accept: ['We will go to the town by bus after lunch.', 'We will go to town by bus after lunch.', 'After lunch we will go to the town by bus.', 'After lunch we will go to town by bus.', 'We will go to the city by bus after lunch.', 'After lunch we will go to the city by bus.', 'We will go to the town after lunch by bus.', 'We shall go to the town by bus after lunch.'] }, 'কীভাবে, তারপর কখন।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'The order of added detail', bn: 'যোগ করা অংশের ক্রম' },
      minutes: 12,
      concepts: ['expand.order'],
      learn: 'অনেক তথ্য একসঙ্গে যোগ করলে ক্রম মানতে হয়। বাক্যের শেষে সাধারণ ক্রম: **কীভাবে → কোথায় → কখন** (Manner – Place – Time, মনে রাখো **MPT**): She sang **beautifully** **at the function** **last night**. বাংলায় উল্টো — "কাল রাতে অনুষ্ঠানে ও সুন্দর গাইল" — তাই অনুবাদে ক্রম উল্টে নিতে হয়। আর কখন-এর অংশটা চাইলে বাক্যের **একদম শুরুতে** যেতে পারে: **Last night**, she sang beautifully at the function.',
      why: 'লম্বা বাক্যে ক্রম এলোমেলো হলে বাক্য অস্বাভাবিক শোনায়: "She last night at the function beautifully sang"। বাংলা থেকে শব্দ-ধরে অনুবাদে ঠিক এই সমস্যাই হয়। রিপোর্টে "on Monday at 10 am in the school hall" ধরনের অনেক তথ্য একসঙ্গে থাকে — ক্রম জানা থাকলে লেখা পরিষ্কার হয়। দুটো জায়গা বা দুটো সময় থাকলে ছোটটা আগে বসে।',
      concept: `**বাক্যের কাঠামো:**
কর্তা + ক্রিয়া + (কর্ম) + **কীভাবে** + **কোথায়** + **কখন**

| কর্তা | ক্রিয়া | কর্ম | কীভাবে | কোথায় | কখন |
|---|---|---|---|---|---|
| She | sang | — | beautifully | at the function | last night. |
| We | met | him | by chance | at the station | yesterday. |
| The boys | play | football | — | in the field | every evening. |

বাংলা: "কাল রাতে অনুষ্ঠানে ও সুন্দর গাইল।" (কখন – কোথায় – কীভাবে)
ইংরেজি: উল্টো দিক থেকে — কীভাবে – কোথায় – কখন।`,
      explain: `**কখন — শুরুতে বা শেষে:**
- I visited my grandmother **in the village** **last week**.
- **Last week**, I visited my grandmother in the village.
শুরুতে বসালে সময়ে জোর পড়ে। কিন্তু কর্তা আর ক্রিয়ার মাঝে নয়: I last week visited ✗

**দুটো জায়গা বা দুটো সময় — ছোট থেকে বড়:**
- He lives **in a small house** **in Bolpur**. (বাড়ি → শহর)
- The meeting is **at 10 am** **on Monday**. (ঘড়ি → দিন)
- She was born **on 5 May** **in 2004**. / on 5 May 2004.
বাংলায় উল্টো — "সোমবার সকাল দশটায়" — বড় থেকে ছোট।

**যাওয়া-আসার ক্রিয়ার পরে জায়গা আগে:** She went **to Kolkata** **by train**. (go, come, arrive-এর পরে প্রথমে কোথায়)

**দুটো বিশেষণ — সাধারণ ক্রম (L1-04):** মত → আকার → বয়স → রং → উপাদান + বিশেষ্য
- a **beautiful old** temple
- a **big red** bus
- a **small wooden** box

**মনে রাখার উপায়:** বাংলা বাক্যের শেষ থেকে পড়তে শুরু করো — "গাইল (ক্রিয়া) ← সুন্দর (কীভাবে) ← অনুষ্ঠানে (কোথায়) ← কাল রাতে (কখন)।" এই উল্টো পড়াটাই ইংরেজি ক্রম।

**পরীক্ষার ফাঁদ:** "The meeting is on Monday at 10 am in the hall." — চলে, তবে স্বাভাবিক: **The meeting is in the hall at 10 am on Monday.**`,
      rules: [
        { formula: 'subject + verb + object + manner + place + time', note: 'কীভাবে – কোথায় – কখন (MPT)।' },
        { formula: 'time can open the sentence: Last night, …', note: 'কখন শুরুতে যেতে পারে, কর্তা-ক্রিয়ার মাঝে নয়।' },
        { formula: 'two places / two times: small → big', note: 'দুটো জায়গা বা সময় হলে ছোটটা আগে: at 10 am on Monday।' },
      ],
      examples: [
        ex('কাল রাতে অনুষ্ঠানে ও সুন্দর গাইল।', 'She sang beautifully at the function last night.', 'কীভাবে – কোথায় – কখন।'),
        ex('কাল স্টেশনে হঠাৎ ওর সঙ্গে আমাদের দেখা হল।', 'We met him by chance at the station yesterday.', 'কর্মের পরে MPT।'),
        ex('ছেলেরা রোজ বিকেলে মাঠে ফুটবল খেলে।', 'The boys play football in the field every evening.', 'কোথায় আগে, কখন পরে।'),
        ex('সোমবার সকাল দশটায় মিটিং।', 'The meeting is at 10 am on Monday.', 'সময় — ছোট থেকে বড়।'),
        ex('ও বোলপুরে একটা ছোট বাড়িতে থাকে।', 'He lives in a small house in Bolpur.', 'জায়গা — ছোট থেকে বড়।'),
        ex('গত সপ্তাহে আমি গ্রামে দিদিমার কাছে গিয়েছিলাম।', 'Last week, I visited my grandmother in the village.', 'কখন শুরুতে।'),
      ],
      translate: [
        { bn: 'কাল রাতে অনুষ্ঠানে ও সুন্দর গাইল।', en: 'She sang beautifully at the function last night.', literal: 'She last night at the function beautifully sang.', note: 'বাংলার উল্টো ক্রম।' },
        { bn: 'সোমবার সকাল দশটায় মিটিং।', en: 'The meeting is at 10 am on Monday.', note: 'ঘড়ির সময় আগে, দিন পরে।' },
        { bn: 'ছেলেরা রোজ বিকেলে মাঠে ফুটবল খেলে।', en: 'The boys play football in the field every evening.' },
        { bn: 'একটা সুন্দর পুরোনো মন্দির।', en: 'A beautiful old temple.' },
      ],
      rightWrong: [
        { wrong: 'She sang last night at the function beautifully.', right: 'She sang beautifully at the function last night.', why: 'কীভাবে – কোথায় – কখন।' },
        { wrong: 'I last week visited my grandmother.', right: 'Last week, I visited my grandmother.', why: 'সময় কর্তা আর ক্রিয়ার মাঝে নয়।' },
        { wrong: 'He lives in Bolpur in a small house.', right: 'He lives in a small house in Bolpur.', why: 'জায়গা — ছোট থেকে বড়।' },
      ],
      mistakes: [
        { title: 'বাংলার ক্রমে সময় আগে', body: '**He every day in the morning walks in the park.** — ইংরেজিতে **He walks in the park every morning।** সময় শেষে, বা চাইলে একদম শুরুতে।' },
        { title: 'বড় থেকে ছোট সময়', body: 'বাংলার "সোমবার সকাল দশটায়" থেকে **on Monday at 10 am** — চলে, তবে আনুষ্ঠানিক লেখায় স্বাভাবিক **at 10 am on Monday।**' },
      ],
      realLife: 'নোটিস লিখতে: **"A meeting of all members will be held in the community hall at 11 am on Saturday, 20 December."**',
      revision: [
        'শেষের ক্রম: কীভাবে – কোথায় – কখন (MPT)।',
        'কখন শুরুতে যেতে পারে; কর্তা-ক্রিয়ার মাঝে নয়।',
        'দুটো জায়গা / সময় — ছোট থেকে বড়।',
        'বাংলা বাক্য শেষ থেকে পড়লে ইংরেজি ক্রম মেলে।',
      ],
      items: [
        q('mcq', 1, 'expand.order', { prompt: { bn: '"কাল রাতে অনুষ্ঠানে ও সুন্দর গাইল।" — কোনটি?' }, options: ['She sang last night at the function beautifully.', 'She sang beautifully at the function last night.', 'She last night beautifully sang at the function.'], answer: 1, whyWrong: ['কখন শেষে বসে।', null, 'সময় কর্তা-ক্রিয়ার মাঝে নয়।'] }, 'কীভাবে – কোথায় – কখন।'),
        q('mcq', 1, 'expand.order', { prompt: { bn: '"ছেলেরা রোজ বিকেলে মাঠে খেলে।" — কোনটি?' }, options: ['The boys play in the field every evening.', 'The boys every evening play in the field.', 'The boys play every evening the field in.'], answer: 0, whyWrong: [null, 'সময় ক্রিয়ার আগে নয়।', 'অব্যয় পেছনে।'] }, 'কোথায় আগে, কখন পরে।'),
        q('mcq', 2, 'expand.order', { prompt: { bn: '"সোমবার সকাল দশটায় মিটিং।" — সবচেয়ে স্বাভাবিক কোনটি?' }, options: ['The meeting is at 10 am on Monday.', 'The meeting is Monday on 10 am at.', 'The meeting on Monday is at 10 am o\'clock.'], answer: 0, whyWrong: [null, 'অব্যয় ভুল জায়গায়।', 'am আর o\'clock একসঙ্গে নয়।'] }, 'ছোট সময় আগে।'),
        q('mcq', 2, 'expand.order', { prompt: { bn: '"ও বোলপুরে একটা ছোট বাড়িতে থাকে।" — কোনটি?' }, options: ['He lives in Bolpur in a small house.', 'He lives in a small house in Bolpur.', 'He in a small house lives in Bolpur.'], answer: 1, whyWrong: ['জায়গা ছোট থেকে বড়।', null, 'ক্রিয়ার আগে জায়গা নয়।'] }, 'ছোট জায়গা আগে।'),
        q('mcq', 3, 'expand.order', { prompt: { bn: 'কোন বাক্যটি ভুল?' }, options: ['Last week, I visited my grandmother.', 'I visited my grandmother last week.', 'I last week visited my grandmother.'], answer: 2, whyWrong: ['ঠিক আছে — সময় শুরুতে।', 'ঠিক আছে — সময় শেষে।', null] }, 'সময় কর্তা-ক্রিয়ার মাঝে নয়।'),
        q('mcq', 3, 'expand.order', { prompt: { bn: 'দুটো বিশেষণের ঠিক ক্রম কোনটি?' }, options: ['an old beautiful temple', 'a beautiful old temple', 'a temple beautiful old'], answer: 1, whyWrong: ['মত (beautiful) আগে, বয়স পরে।', null, 'বিশেষণ বিশেষ্যর আগে।'] }, 'মত আগে, বয়স পরে।'),
        q('fill', 1, 'expand.order', { prompt: { en: 'We met him by chance at the station ___.', bn: '"কাল" — বাক্যের শেষে বসাও।' }, accept: ['yesterday'] }, 'কখন শেষে।'),
        q('fill', 2, 'expand.order', { prompt: { en: 'The meeting is at 11 am ___ Saturday.', bn: '"শনিবার সকাল এগারোটায়"' }, accept: ['on'] }, 'দিনের আগে on।'),
        q('error', 2, 'expand.order', { prompt: TAP, segments: ['He', 'every morning walks', 'in the park.'], wrong: 1, fix: 'walks' }, 'সময় শেষে: walks in the park every morning।'),
        q('error', 3, 'expand.order', { prompt: TAP, segments: ['She sang', 'at the function last night', 'beautifully.'], wrong: 1, fix: 'beautifully at the function' }, 'কীভাবে আগে, তারপর কোথায়, তারপর কখন।'),
        q('correct', 2, 'expand.order', { prompt: { en: 'I yesterday met him at the market.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I met him at the market yesterday.', 'Yesterday I met him at the market.'] }, 'সময় শেষে বা শুরুতে।'),
        q('order', 2, 'expand.order', { prompt: { bn: 'সাজাও: "ছেলেরা রোজ বিকেলে মাঠে ফুটবল খেলে।"' }, answer: ['The boys', 'play', 'football', 'in the field', 'every evening.'] }, 'কর্তা – ক্রিয়া – কর্ম – কোথায় – কখন।'),
        q('translate', 3, 'expand.order', { prompt: { bn: 'কাল স্টেশনে হঠাৎ ওর সঙ্গে আমার দেখা হল।' }, accept: ['I met him by chance at the station yesterday.', 'I met her by chance at the station yesterday.', 'Yesterday I met him by chance at the station.', 'Yesterday I met her by chance at the station.', 'I suddenly met him at the station yesterday.', 'I suddenly met her at the station yesterday.', 'I ran into him at the station yesterday.', 'I ran into her at the station yesterday.', 'I met him unexpectedly at the station yesterday.', 'I met her unexpectedly at the station yesterday.'] }, 'কীভাবে – কোথায় – কখন।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'From 3 words to 15', bn: 'তিন শব্দ থেকে পনেরো শব্দ' },
      minutes: 15,
      concepts: ['expand.step_method'],
      learn: 'এবার সব একসঙ্গে। একটা তিন শব্দের বাক্য নাও — **The farmer works.** — আর পাঁচটা প্রশ্ন করে ধাপে ধাপে বড় করো: **কেমন?** (বিশেষণ) → **কী?** (কর্ম) → **কীভাবে?** → **কোথায়?** → **কখন / কেন?** The **poor old** farmer works **hard** **in his small field** **from morning till evening** **to feed his family**. — তিন শব্দ থেকে সতেরো শব্দ, অথচ মূল কাঠামো একই।',
      why: 'পরীক্ষার paragraph আর essay-তে "ভাবনা আছে, শব্দ আসছে না" — এটাই সবচেয়ে বড় সমস্যা। ধাপে ধাপে প্রশ্ন করে বাড়ানোর এই পদ্ধতিতে ছোট, ঠিক বাক্য থেকে শুরু হয়, তাই ভুলের ঝুঁকি কম। এই অভ্যাস থাকলে "Expansion of an idea" (L6-03) আর report writing (L6-08)-এ অনেক সুবিধা হয়।',
      concept: `**পাঁচ প্রশ্নের সিঁড়ি:**
| ধাপ | প্রশ্ন | যোগ হলো | বাক্য |
|---|---|---|---|
| ০ | — | মূল | The farmer works. |
| ১ | কেমন কৃষক? | বিশেষণ | The **poor old** farmer works. |
| ২ | কীভাবে? | ক্রিয়াবিশেষণ | The poor old farmer works **hard**. |
| ৩ | কোথায়? | দল | … works hard **in his small field**. |
| ৪ | কখন? | দল | … **from morning till evening**. |
| ৫ | কেন? | to + V1 | … **to feed his family**. |

প্রতিটা ধাপে বাক্যটা নিজেই সম্পূর্ণ ও ঠিক।`,
      explain: `**কেন — to + V1 বা because:**
- She saves money **to buy a bicycle**. (উদ্দেশ্য)
- He stayed home **because of the rain**. (কারণ — বিশেষ্য)
- He stayed home **because it was raining**. (কারণ — বাক্য; L3-15)

**আরেকটা উদাহরণ — ধাপে ধাপে:**
1. Children play.
2. The **little** children play.
3. The little children play **happily**.
4. … play happily **on the riverbank**.
5. … on the riverbank **every afternoon**.
6. … every afternoon **after school**.
→ The little children play happily on the riverbank every afternoon after school. (১৩ শব্দ)

**সাবধানতা:**
- **একটা বাক্যে একটা মূল ক্রিয়া।** অনেক কাজ থাকলে আলাদা বাক্য লেখো বা and দিয়ে জোড়ো (L3-15)।
- **২০ শব্দের বেশি হলে ভাঙো।** লম্বা মানেই ভালো নয় — পরিষ্কার হওয়া জরুরি।
- **প্রতিটা ধাপের পর জোরে পড়ো** — ক্রম ঠিক আছে কি না শুনে বোঝা যায়।

**রচনায় ব্যবহার:** একটা মূল ভাবনা (Trees are useful) → কীভাবে / কার জন্য / কেন জিজ্ঞেস করে তিন-চারটে বড় বাক্য → একটা অনুচ্ছেদ।

**মনে রাখার উপায়:** মূল বাক্য আগে ঠিক করো, তারপর প্রশ্নের সিঁড়ি বেয়ে ওঠো — কেমন, কী, কীভাবে, কোথায়, কখন, কেন।

**পরীক্ষার ফাঁদ:** ধাপ বাড়াতে গিয়ে মূল ক্রিয়ার রূপ বদলে ফেলা — "The poor farmers works…" — কর্তা বহুবচন হলে ক্রিয়াও মেলাও: **The poor farmers work…**`,
      rules: [
        { formula: 'base (S + V) → adjective → object → manner → place → time → purpose (to + V1)', note: 'প্রশ্নের সিঁড়ি: কেমন, কী, কীভাবে, কোথায়, কখন, কেন।' },
        { formula: 'one main verb per sentence; split after about 20 words', note: 'লম্বা হলে ভাঙো বা জোড়ো।' },
      ],
      examples: [
        ex('কৃষক খাটেন।', 'The farmer works.', 'মূল বাক্য — তিন শব্দ।'),
        ex('গরিব বুড়ো কৃষক খাটেন।', 'The poor old farmer works.', 'ধাপ ১ — কেমন।'),
        ex('গরিব বুড়ো কৃষক তাঁর ছোট জমিতে কঠোর পরিশ্রম করেন।', 'The poor old farmer works hard in his small field.', 'ধাপ ২ ও ৩ — কীভাবে, কোথায়।'),
        ex('গরিব বুড়ো কৃষক পরিবারকে খাওয়াতে সকাল থেকে সন্ধে পর্যন্ত তাঁর ছোট জমিতে কঠোর পরিশ্রম করেন।', 'The poor old farmer works hard in his small field from morning till evening to feed his family.', 'ধাপ ৪ ও ৫ — কখন, কেন।'),
        ex('সাইকেল কিনতে ও টাকা জমাচ্ছে।', 'She is saving money to buy a bicycle.', 'কেন — to + V1।'),
        ex('ছোট বাচ্চারা রোজ বিকেলে স্কুলের পরে নদীর পাড়ে আনন্দে খেলে।', 'The little children play happily on the riverbank every afternoon after school.', 'ছয় ধাপে তেরো শব্দ।'),
      ],
      translate: [
        { bn: 'সাইকেল কিনতে ও টাকা জমাচ্ছে।', en: 'She is saving money to buy a bicycle.', literal: 'Bicycle buying for she money is saving.', note: 'কেন — to + V1, শেষে।' },
        { bn: 'বৃষ্টির জন্য সে বাড়িতে রইল।', en: 'He stayed at home because of the rain.', note: 'কারণ বিশেষ্য — because of।' },
        { bn: 'গরিব বুড়ো কৃষক তাঁর ছোট জমিতে কঠোর পরিশ্রম করেন।', en: 'The poor old farmer works hard in his small field.' },
        { bn: 'ছোট বাচ্চারা নদীর পাড়ে আনন্দে খেলে।', en: 'The little children play happily on the riverbank.' },
      ],
      rightWrong: [
        { wrong: 'She is saving money for buy a bicycle.', right: 'She is saving money to buy a bicycle.', why: 'উদ্দেশ্য — to + V1।' },
        { wrong: 'He stayed at home because the rain.', right: 'He stayed at home because of the rain.', why: 'বিশেষ্যর আগে because of।' },
        { wrong: 'The poor farmers works hard in their fields.', right: 'The poor farmers work hard in their fields.', why: 'বহুবচন কর্তা — work।' },
      ],
      mistakes: [
        { title: 'উদ্দেশ্যে for + V1', body: '**I came here for meet you.** ভুল — উদ্দেশ্য বোঝাতে **to + V1**: **I came here to meet you।**' },
        { title: 'একটানা লম্বা বাক্য', body: 'and, and, and দিয়ে ৩০ শব্দের বাক্য পড়তে কষ্ট হয়, ভুলও বাড়ে। ২০ শব্দের কাছাকাছি গেলে দুটো বাক্যে ভাঙো।' },
      ],
      realLife: 'রচনা "A Village Fair": **"Every year, a colourful fair is held on the bank of the river near our village in the month of Poush. People come from far and wide to buy and sell goods."**',
      revision: [
        'মূল বাক্য আগে, তারপর প্রশ্নের সিঁড়ি।',
        'কেমন → কী → কীভাবে → কোথায় → কখন → কেন।',
        'উদ্দেশ্য — to + V1; কারণ — because of + বিশেষ্য।',
        'বিশ শব্দের বেশি হলে ভাঙো।',
      ],
      items: [
        q('mcq', 1, 'expand.step_method', { prompt: { bn: '"The farmer works." — "কেমন কৃষক?" প্রশ্নের উত্তর যোগ করলে কোনটি?' }, options: ['The poor farmer works.', 'The farmer poor works.', 'The farmer works poor.'], answer: 0, whyWrong: [null, 'বিশেষণ বিশেষ্যর আগে।', 'বিশেষণ ক্রিয়ার পরে নয়।'] }, 'কেমন — বিশেষণ, বিশেষ্যর আগে।'),
        q('mcq', 1, 'expand.step_method', { prompt: { bn: '"সাইকেল কিনতে ও টাকা জমাচ্ছে।" — কোনটি?' }, options: ['She is saving money for buy a bicycle.', 'She is saving money to buy a bicycle.', 'She is saving money buying a bicycle.'], answer: 1, whyWrong: ['for + V1 নয়।', null, 'অর্থ বদলে যায়।'] }, 'উদ্দেশ্য — to + V1।'),
        q('mcq', 2, 'expand.step_method', { prompt: { en: 'He stayed at home ___ the rain.', bn: '"বৃষ্টির জন্য"' }, options: ['because', 'because of', 'for to'], answer: 1, whyWrong: ['বিশেষ্যর আগে because of।', null, 'অর্থহীন।'] }, 'বিশেষ্যর আগে because of।'),
        q('mcq', 2, 'expand.step_method', { prompt: { bn: 'কোন বিস্তারটা ঠিক ক্রমে?' }, options: ['The children play happily on the riverbank every afternoon.', 'The children play every afternoon happily on the riverbank.', 'The children happily on the riverbank play every afternoon.'], answer: 0, whyWrong: [null, 'কখন শেষে বসে।', 'ক্রিয়া কর্তার ঠিক পরে।'] }, 'কীভাবে – কোথায় – কখন।'),
        q('mcq', 3, 'expand.step_method', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['The old farmers work hard in their fields.', 'The old farmers works hard in their fields.', 'The old farmer works hard in his field.'], answer: 1, whyWrong: ['ঠিক আছে।', null, 'ঠিক আছে।'] }, 'বহুবচন কর্তা — work।'),
        q('mcq', 3, 'expand.step_method', { prompt: { bn: 'লেখা পরিষ্কার রাখতে কোন পরামর্শ ঠিক?' }, options: ['যত লম্বা বাক্য তত ভালো।', 'বিশ শব্দের কাছাকাছি গেলে বাক্য ভাঙো।', 'প্রতিটা বাক্যে তিনটে মূল ক্রিয়া রাখো।'], answer: 1, whyWrong: ['লম্বা মানেই ভালো নয়।', null, 'একটা বাক্যে একটা মূল ক্রিয়া।'] }, 'বেশি লম্বা হলে ভাঙো।'),
        q('fill', 1, 'expand.step_method', { prompt: { en: 'I came here ___ meet you.', bn: '"তোমার সঙ্গে দেখা করতে এসেছি।"' }, accept: ['to'] }, 'উদ্দেশ্য — to।'),
        q('fill', 2, 'expand.step_method', { prompt: { en: 'The farmer works hard from morning ___ evening.', bn: '"সকাল থেকে সন্ধে পর্যন্ত"' }, accept: ['till', 'until', 'to'] }, 'পর্যন্ত — till।'),
        q('error', 2, 'expand.step_method', { prompt: TAP, segments: ['She went to the bank', 'for deposit', 'some money.'], wrong: 1, fix: 'to deposit' }, 'উদ্দেশ্য — to + V1।'),
        q('error', 3, 'expand.step_method', { prompt: TAP, segments: ['The match was stopped', 'because', 'the heavy rain.'], wrong: 1, fix: 'because of' }, 'বিশেষ্যর আগে because of।'),
        q('correct', 2, 'expand.step_method', { prompt: { en: 'He works hard for feed his family.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He works hard to feed his family.', 'He works hard to support his family.'] }, 'উদ্দেশ্য — to + V1।'),
        q('build', 3, 'expand.step_method', { prompt: { bn: '"Children play." — শব্দগুলো যোগ করে বাক্য বড় করো: little, happily, on the riverbank, every afternoon।' }, words: ['the', 'little', 'children', 'play', 'happily', 'on the riverbank', 'every afternoon'], accept: ['The little children play happily on the riverbank every afternoon.', 'Every afternoon the little children play happily on the riverbank.'] }, 'কেমন – কীভাবে – কোথায় – কখন।'),
        q('translate', 3, 'expand.step_method', { prompt: { bn: 'গরিব বুড়ো কৃষক তাঁর ছোট জমিতে কঠোর পরিশ্রম করেন।' }, accept: ['The poor old farmer works hard in his small field.', 'The poor old farmer works very hard in his small field.', 'The poor old farmer works hard on his small field.', 'The poor old farmer works hard in his small plot of land.', 'The poor old farmer works hard on his small plot of land.', 'The poor old farmer labours hard in his small field.', 'The poor old farmer toils hard in his small field.'] }, 'বিশেষণ আগে, কীভাবে, তারপর কোথায়।'),
      ],
    }),
  ],
};
