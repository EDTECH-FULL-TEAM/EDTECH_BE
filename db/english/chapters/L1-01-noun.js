'use strict';

/**
 * L1-01 Noun. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: proper & common, collective (+ singular/plural verb), material & abstract (forming abstract nouns),
 * countable vs uncountable in depth (words that are both, a piece of, much/many first look), gender, possessive
 * ('s / s' / of). Builds on L0-04 (noun = name) and L0-07 (plurals, uncountable basics).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-01-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-01',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বিশেষ্যের প্রকারভেদ — নামবাচক, জাতিবাচক, সমষ্টিবাচক, বস্তুবাচক, ভাববাচক — গণনাযোগ্য ও অগণনাযোগ্য, লিঙ্গ, আর সম্বন্ধ পদ (\'s না of)।',
    en: 'Kinds of nouns, countable and uncountable, gender, and the possessive (\'s or of).',
  },
  prerequisites: ['L0-11'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Proper and common nouns', bn: 'নামবাচক ও জাতিবাচক বিশেষ্য' },
      minutes: 12,
      concepts: ['noun.proper_common'],
      learn: 'বিশেষ্যের দুটো বড় ভাগ: **proper noun (নামবাচক)** — কোনো একজন নির্দিষ্ট মানুষ, জায়গা বা জিনিসের নিজস্ব নাম (Rabindranath, Kolkata, the Ganga); আর **common noun (জাতিবাচক)** — একই জাতের সবার সাধারণ নাম (poet, city, river)। এই পাঠে দুটোর তফাত, আর কেন proper noun সবসময় বড় হাতের অক্ষরে শুরু হয়।',
      why: 'পরীক্ষায় "Identify the kind of noun" প্রশ্ন সরাসরি আসে। তার চেয়েও জরুরি — লেখায় proper noun ছোট হাতে লেখা (kolkata, monday) আর common noun বড় হাতে লেখা (The River is long) — দুটোই ভুল ধরা হয়। আর proper noun-এর আগে সাধারণত article বসে না, common noun-এর আগে বসে — এই নিয়মের গোড়াও এখানে।',
      concept: `বাংলা ব্যাকরণে পড়েছ: **নামবাচক বিশেষ্য** — "রবীন্দ্রনাথ, গঙ্গা, হিমালয়"; **জাতিবাচক বিশেষ্য** — "কবি, নদী, পর্বত"।

ইংরেজিতেও তাই: **Rabindranath** একজনই — proper noun। **poet** অনেকে হতে পারে — common noun।

সহজ পরীক্ষা: শব্দটার আগে "একটা / একজন" বসিয়ে মানে হয়? "একজন কবি" — হয়, তাই common। "একজন রবীন্দ্রনাথ" — স্বাভাবিক নয়, তাই proper।`,
      explain: `**Proper noun (নামবাচক):** একটা নির্দিষ্ট মানুষ, জায়গা, নদী, পাহাড়, বই, দিন, মাস, উৎসব, প্রতিষ্ঠানের নিজস্ব নাম।

**Common noun (জাতিবাচক):** একই ধরনের সবার সাধারণ নাম।

| Proper noun | Common noun |
|---|---|
| Rabindranath Tagore | poet |
| Kolkata, Siliguri | city, town |
| the Ganga, the Teesta | river |
| India, Bangladesh | country |
| Monday, January | day, month |
| Durga Puja | festival |
| Gitanjali | book |

**তিনটে নিয়ম:**

1. **Proper noun সবসময় বড় হাতের অক্ষরে শুরু** — বাক্যের মাঝখানেও: I live in **Howrah**.
2. **Common noun বাক্যের মাঝখানে ছোট হাতের অক্ষরে:** Howrah is a big **city**.
3. **Proper noun-এর আগে সাধারণত article নেই** (Kolkata, Rahul); **common noun-এর একবচনে article লাগে** (a city, the river)। ব্যতিক্রম: নদী, সমুদ্র, পর্বতমালার নামে the (the Ganga, the Himalayas) — এটা L0-08-এ দেখেছ।

**একই শব্দ দুই রকম:** "**the** **P**rime **M**inister of India" — নির্দিষ্ট পদ, বড় হাতে; কিন্তু "a prime minister" — সাধারণ অর্থে, ছোট হাতে। আবার "**S**outh" দিক হলে ছোট (go south), অঞ্চলের নাম হলে বড় (South India)।

**কৌশল:** লেখার সময় প্রতিটা নামের দিকে তাকাও — এটা কি পৃথিবীতে একটাই নির্দিষ্ট জিনিস? হলে বড় হাতের অক্ষর আর সাধারণত article ছাড়া।`,
      rules: [
        { formula: 'Proper noun = one particular name → Capital letter', note: 'নির্দিষ্ট নাম (Kolkata, Rahul) — বড় হাতের অক্ষরে শুরু, সাধারণত article ছাড়া।' },
        { formula: 'Common noun = name of a kind → small letter + article', note: 'সাধারণ নাম (city, boy) — বাক্যের মাঝে ছোট হাতে, একবচনে a / an / the লাগে।' },
      ],
      examples: [
        ex('রবীন্দ্রনাথ একজন মহান কবি।', 'Rabindranath was a great poet.', 'Rabindranath — নামবাচক; poet — জাতিবাচক।'),
        ex('হাওড়া একটা বড় শহর।', 'Howrah is a big city.', 'Howrah নামবাচক, city জাতিবাচক।'),
        ex('তিস্তা একটা খরস্রোতা নদী।', 'The Teesta is a fast river.', 'নদীর নামে the, আর river-এর আগে a।'),
        ex('দুর্গাপুজো আমাদের প্রধান উৎসব।', 'Durga Puja is our main festival.', 'উৎসবের নাম বড় হাতে; festival ছোট হাতে।'),
        ex('আমার স্কুলের নাম হিন্দু স্কুল।', 'The name of my school is Hindu School.', 'school সাধারণ শব্দ; Hindu School নির্দিষ্ট নাম।'),
        ex('আমরা দক্ষিণ দিকে গেলাম।', 'We went south.', 'দিক — ছোট হাতে; South India হলে বড় হাতে।'),
      ],
      translate: [
        { bn: 'দার্জিলিং একটা সুন্দর শহর।', en: 'Darjeeling is a beautiful town.', note: 'নামবাচক বড় হাতে, জাতিবাচক town ছোট হাতে।' },
        { bn: 'আমার ভাইয়ের নাম সৌরভ।', en: 'My brother\'s name is Sourav.' },
        { bn: 'গীতাঞ্জলি একটা বিখ্যাত বই।', en: 'Gitanjali is a famous book.' },
        { bn: 'আমরা সোমবার স্কুলে যাই।', en: 'We go to school on Monday.', note: 'বারের নাম নামবাচক — বড় হাতে।' },
      ],
      rightWrong: [
        { wrong: 'I was born in siliguri.', right: 'I was born in Siliguri.', why: 'জায়গার নাম নামবাচক — বড় হাতের অক্ষরে।' },
        { wrong: 'Kolkata is a big City.', right: 'Kolkata is a big city.', why: 'city জাতিবাচক — বাক্যের মাঝে ছোট হাতে।' },
        { wrong: 'The Rahul is a good boy.', right: 'Rahul is a good boy.', why: 'মানুষের নামের আগে the বসে না।' },
      ],
      mistakes: [
        { title: 'নামবাচক ছোট হাতে লেখা', body: '**howrah, monday, durga puja** — ভুল। নির্দিষ্ট নাম সবসময় বড় হাতে: **Howrah, Monday, Durga Puja**।' },
        { title: 'জাতিবাচক বড় হাতে লেখা', body: 'জোর দিতে গিয়ে **"my Teacher, the River, a Doctor"** — ভুল। সাধারণ নাম বাক্যের মাঝে ছোট হাতে: **my teacher, the river, a doctor**।' },
      ],
      realLife: 'ঠিকানা লিখছ: **"Ramesh Das, 12 Station Road, Bolpur, Birbhum, West Bengal"** — প্রতিটা নামবাচক বড় হাতে। আর সাধারণ বাক্যে: **"I work in a bank near the station."** — জাতিবাচক ছোট হাতে।',
      revision: [
        'নামবাচক (proper) = নির্দিষ্ট একটার নাম — বড় হাতে, সাধারণত article ছাড়া।',
        'জাতিবাচক (common) = একই জাতের সবার নাম — ছোট হাতে, একবচনে article লাগে।',
        'নদী, সমুদ্র, পর্বতমালার নামের আগে the (the Ganga)।',
        'পরীক্ষা: "একটা / একজন" বসিয়ে মানে হলে জাতিবাচক।',
      ],
      items: [
        q('mcq', 1, 'noun.proper_common', { prompt: { bn: 'কোনটি নামবাচক বিশেষ্য (proper noun)?' }, options: ['river', 'Teesta', 'water'], answer: 1, whyWrong: ['river সব নদীর সাধারণ নাম — জাতিবাচক।', null, 'water বস্তুর নাম — নির্দিষ্ট নাম নয়।'] }, 'Teesta একটা নির্দিষ্ট নদীর নাম — নামবাচক।'),
        q('mcq', 1, 'noun.proper_common', { prompt: { bn: 'কোনটি জাতিবাচক বিশেষ্য (common noun)?' }, options: ['Durgapur', 'teacher', 'Sunday'], answer: 1, whyWrong: ['Durgapur নির্দিষ্ট শহরের নাম।', null, 'Sunday নির্দিষ্ট দিনের নাম।'] }, 'teacher — সব শিক্ষকের সাধারণ নাম, জাতিবাচক।'),
        q('mcq', 2, 'noun.proper_common', { prompt: { en: 'Rina lives in a small village near Bolpur.', bn: 'এই বাক্যে জাতিবাচক বিশেষ্য কোনটি?' }, options: ['Rina', 'village', 'Bolpur'], answer: 1, whyWrong: ['Rina মানুষের নাম — নামবাচক।', null, 'Bolpur জায়গার নাম — নামবাচক।'] }, 'village — সাধারণ নাম, জাতিবাচক।'),
        q('mcq', 2, 'noun.proper_common', { prompt: { bn: 'কোন বাক্যে বড় হাতের অক্ষর ঠিক?' }, options: ['My Uncle lives in Asansol.', 'My uncle lives in asansol.', 'My uncle lives in Asansol.'], answer: 2, whyWrong: ['uncle জাতিবাচক — ছোট হাতে।', 'Asansol নামবাচক — বড় হাতে।', null] }, 'নামবাচক Asansol বড় হাতে, জাতিবাচক uncle ছোট হাতে।'),
        q('mcq', 3, 'noun.proper_common', { prompt: { bn: 'কোন বাক্যটি পুরোপুরি ঠিক?' }, options: ['The Ganga is a holy river.', 'Ganga is a holy River.', 'The ganga is the holy river.'], answer: 0, whyWrong: [null, 'নদীর নামে the লাগে, আর river ছোট হাতে।', 'Ganga বড় হাতে; "একটা নদী" — a river।'] }, 'নদীর নাম — the Ganga (বড় হাতে); জাতিবাচক river — ছোট হাতে, a দিয়ে।'),
        q('mcq', 3, 'noun.proper_common', { prompt: { bn: 'কোন জোড়ায় দুটোই নামবাচক?' }, options: ['Kolkata, city', 'January, Diwali', 'festival, month'], answer: 1, whyWrong: ['city জাতিবাচক।', null, 'দুটোই জাতিবাচক।'] }, 'January (নির্দিষ্ট মাস), Diwali (নির্দিষ্ট উৎসব) — দুটোই নামবাচক।'),
        q('fill', 1, 'noun.proper_common', { prompt: { en: 'I live in ___.', bn: '"আমি পুরুলিয়ায় থাকি।" — ঠিক বানানটি বাছো।' }, accept: ['Purulia'], options: ['Purulia', 'a Purulia', 'the Purulia'] }, 'জায়গার নাম — article ছাড়া, বড় হাতে।'),
        q('error', 1, 'noun.proper_common', { prompt: TAP, segments: ['We celebrate', 'durga puja', 'in October.'], wrong: 1, fix: 'Durga Puja' }, 'উৎসবের নাম নামবাচক — বড় হাতে।'),
        q('error', 2, 'noun.proper_common', { prompt: TAP, segments: ['The Sourav', 'is my', 'best friend.'], wrong: 0, fix: 'Sourav' }, 'মানুষের নামের আগে the বসে না।'),
        q('error', 3, 'noun.proper_common', { prompt: TAP, segments: ['My father', 'works in a', 'Bank in Malda.'], wrong: 2, fix: 'bank in Malda.' }, 'bank জাতিবাচক — ছোট হাতে; Malda নামবাচক — বড় হাতে।'),
        q('order', 2, 'noun.proper_common', { prompt: { bn: 'বাক্য সাজাও: "শিলিগুড়ি একটা ব্যস্ত শহর।"' }, answer: ['Siliguri', 'is', 'a', 'busy', 'city.'] }, 'নামবাচক Siliguri (article ছাড়া) + is + a busy city।'),
        q('translate', 2, 'noun.proper_common', { prompt: { bn: 'দার্জিলিং একটা সুন্দর শহর।' }, accept: ['Darjeeling is a beautiful town.', 'Darjeeling is a beautiful city.', 'Darjeeling is a lovely town.'] }, 'নামবাচক Darjeeling — article নেই; জাতিবাচক town / city — a দিয়ে।'),
        q('build', 3, 'noun.proper_common', { prompt: { bn: 'এই শব্দগুলো দিয়ে বাক্য লেখো: poet / was / a / Nazrul / great' }, accept: ['Nazrul was a great poet.'] }, 'নামবাচক Nazrul + was + a great poet (জাতিবাচক)।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Collective nouns', bn: 'সমষ্টিবাচক বিশেষ্য' },
      minutes: 12,
      concepts: ['noun.collective'],
      learn: 'একদল মানুষ, প্রাণী বা জিনিসকে **একসঙ্গে** একটা নাম দিলে সেটা **collective noun (সমষ্টিবাচক বিশেষ্য)**: **team, class, family, crowd, army, herd, flock, bunch**। এই পাঠে চেনা collective noun-গুলো, আর এদের সঙ্গে is না are — সেই নিয়ম।',
      why: 'পরীক্ষায় দুই রকম প্রশ্ন আসে: "a ___ of cows" — ঠিক collective শব্দ বসাও (herd); আর "The team is / are" — subject-verb agreement। দ্বিতীয়টা error spotting-এর পরিচিত ফাঁদ। এছাড়া police, cattle, people — দেখতে একবচন কিন্তু সবসময় বহুবচন — এগুলোও এখানে।',
      concept: `বাংলায়: "দল", "পরিবার", "ভিড়", "পাল" (গরুর পাল), "ঝাঁক" (পাখির ঝাঁক)। অনেকে আছে, কিন্তু নাম একটাই।

ইংরেজিতে: **a team** of players, **a family** of five, **a herd** of cows, **a flock** of birds।

দলটাকে **একটা ইউনিট** ভাবলে ক্রিয়া একবচন: The team **is** strong. দলের **সদস্যদের আলাদা আলাদা** ভাবলে ক্রিয়া বহুবচন: The team **are** arguing among themselves. পরীক্ষায় সাধারণত একবচনটাই নিরাপদ উত্তর।`,
      explain: `**চেনা collective noun:**

| মানুষ | প্রাণী | জিনিস |
|---|---|---|
| a **team** of players | a **herd** of cows / elephants | a **bunch** of keys / flowers |
| a **class** of students | a **flock** of sheep / birds | a **bundle** of sticks |
| a **crowd** of people | a **swarm** of bees | a **pair** of shoes |
| an **army** of soldiers | a **pack** of wolves / dogs | a **fleet** of ships |
| a **family**, a **committee**, a **jury**, a **staff** | a **school** of fish | a **set** of tools |

**একবচন না বহুবচন:**

- একটা ইউনিট হিসেবে কাজ করছে → **একবচন**: The committee **has** taken a decision. My family **is** large.
- সদস্যরা আলাদা আলাদা কাজ করছে / মতভেদ → **বহুবচন**: The jury **were** divided in their opinions.

**ফাঁদ — সবসময় বহুবচন:** **police, cattle, people** — দেখতে একবচন, কিন্তু সবসময় বহুবচন:
- The police **are** coming. (✗ The police is)
- The cattle **are** grazing.
- Many people **were** present.

**"a … of" গঠনে ক্রিয়া সাধারণত collective শব্দ মেনে চলে:** A bunch of keys **is** on the table. A herd of cows **is** crossing the road.

**কৌশল:** collective শব্দটা দেখে প্রথমে প্রশ্ন করো — দলটা কি একসঙ্গে একটা কাজ করছে? হ্যাঁ হলে is / has / was। police, cattle, people দেখলে সরাসরি are।

**অনুবাদের সময়:** বাংলায় "পাল, ঝাঁক, দল, গোছা, ভিড়" — এই শব্দগুলো দেখলেই বুঝবে একটা collective noun লাগবে। আগে ঠিক শব্দটা বাছো (গরুর পাল — herd, পাখির ঝাঁক — flock), তারপর ক্রিয়া একবচনে রাখো। পরীক্ষায় একবচন-বহুবচন দুটোই ঠিক হতে পারে এমন প্রশ্ন সাধারণত আসে না — বাক্যের মানে দেখে একটাই উত্তর থাকে।`,
      rules: [
        { formula: 'collective as one unit → singular verb (The team is …)', note: 'দলটাকে একটা ইউনিট ধরলে একবচনের ক্রিয়া।' },
        { formula: 'police, cattle, people → always plural verb', note: 'police, cattle, people সবসময় বহুবচন — are, were।' },
      ],
      examples: [
        ex('আমাদের দল খুব শক্তিশালী।', 'Our team is very strong.', 'একটা ইউনিট — is।'),
        ex('রাস্তা দিয়ে এক পাল গরু যাচ্ছে।', 'A herd of cows is crossing the road.', 'herd — একবচন।'),
        ex('আকাশে এক ঝাঁক পাখি।', 'There is a flock of birds in the sky.', 'পাখির ঝাঁক — flock।'),
        ex('কমিটি সিদ্ধান্ত নিয়েছে।', 'The committee has taken a decision.', 'একসঙ্গে সিদ্ধান্ত — has।'),
        ex('পুলিশ আসছে।', 'The police are coming.', 'police — সবসময় বহুবচন।'),
        ex('আমার এক গোছা চাবি হারিয়ে গেছে।', 'I have lost a bunch of keys.', 'চাবির গোছা — bunch।'),
      ],
      translate: [
        { bn: 'আমার পরিবার ছোট।', en: 'My family is small.', note: 'family একটা ইউনিট — is।' },
        { bn: 'মাঠে একদল ছেলে খেলছে।', en: 'A group of boys is playing in the field.' },
        { bn: 'পুলিশ চোরকে ধরেছে।', en: 'The police have caught the thief.', note: 'police — have (বহুবচন)।' },
        { bn: 'এক ঝাঁক মৌমাছি আমাদের তাড়া করল।', en: 'A swarm of bees chased us.' },
      ],
      rightWrong: [
        { wrong: 'The police is investigating the case.', right: 'The police are investigating the case.', why: 'police সবসময় বহুবচন — are।' },
        { wrong: 'A herd of sheeps was in the field.', right: 'A flock of sheep was in the field.', why: 'ভেড়ার দল — flock; sheep-এর বহুবচনেও sheep।' },
        { wrong: 'The cattle is grazing in the field.', right: 'The cattle are grazing in the field.', why: 'cattle সবসময় বহুবচন — are।' },
      ],
      mistakes: [
        { title: '"The police is" — একবচন ভাবা', body: 'police দেখতে একবচন বলে **is** বসানো হয় — ভুল। **police, cattle, people** — সবসময় বহুবচন: **The police are here.**' },
        { title: 'ভুল collective শব্দ', body: '**a herd of birds, a flock of cows** — উল্টো। গরু, হাতি — **herd**; পাখি, ভেড়া — **flock**; মৌমাছি — **swarm**; মাছ — **school**।' },
      ],
      realLife: 'খবরে শুনবে: **"A huge crowd gathered at the Brigade."**, **"The police are looking into the matter."** খেলার ধারাবিবরণীতে: **"The Indian team is batting first."**',
      revision: [
        'Collective noun = একটা দলের নাম: team, family, crowd, herd, flock, bunch।',
        'দল একটা ইউনিট হলে একবচনের ক্রিয়া: The team is strong।',
        'police, cattle, people — সবসময় বহুবচন: The police are …',
        'গরু-হাতি herd, পাখি-ভেড়া flock, মৌমাছি swarm, চাবি-ফুল bunch।',
      ],
      items: [
        q('mcq', 1, 'noun.collective', { prompt: { en: 'a ___ of cows', bn: 'ঠিক শব্দটি বাছো।' }, options: ['herd', 'flock', 'swarm'], answer: 0, whyWrong: [null, 'flock — পাখি বা ভেড়ার জন্য।', 'swarm — মৌমাছি বা পোকার জন্য।'] }, 'গরুর পাল — a herd of cows।'),
        q('mcq', 1, 'noun.collective', { prompt: { en: 'a ___ of birds', bn: 'ঠিক শব্দটি বাছো।' }, options: ['herd', 'flock', 'bunch'], answer: 1, whyWrong: ['herd — গরু, হাতির জন্য।', null, 'bunch — চাবি বা ফুলের জন্য।'] }, 'পাখির ঝাঁক — a flock of birds।'),
        q('mcq', 2, 'noun.collective', { prompt: { en: 'The police ___ on their way.', bn: 'ঠিকটা বাছো।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['police সবসময় বহুবচন।', null, 'police বহুবচন — was নয়।'] }, 'police — সবসময় বহুবচন: are।'),
        q('mcq', 2, 'noun.collective', { prompt: { en: 'My family ___ very large.', bn: 'ঠিকটা বাছো।' }, options: ['is', 'are', 'have'], answer: 0, whyWrong: [null, 'পরিবার একটা ইউনিট হিসেবে — is।', 'large-এর আগে have বসে না।'] }, 'একটা ইউনিট — is।'),
        q('mcq', 3, 'noun.collective', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The cattle is grazing.', 'The cattle are grazing.', 'The cattles are grazing.'], answer: 1, whyWrong: ['cattle বহুবচন — is নয়।', null, 'cattle-এ s জোড়ে না।'] }, 'cattle — s ছাড়া, সবসময় বহুবচন।'),
        q('mcq', 3, 'noun.collective', { prompt: { bn: 'কোন জোড়াটি ভুল?' }, options: ['a swarm of bees', 'a pack of wolves', 'a flock of elephants'], answer: 2, whyWrong: ['ঠিক জোড়া — মৌমাছির ঝাঁক।', 'ঠিক জোড়া — নেকড়ের দল।', null] }, 'হাতির পাল — a herd of elephants; flock নয়।'),
        q('fill', 1, 'noun.collective', { prompt: { en: 'I bought a ___ of flowers for my mother.', bn: '"মায়ের জন্য এক গোছা ফুল কিনলাম।"' }, accept: ['bunch'], options: ['bunch', 'herd', 'crowd'] }, 'ফুলের গোছা — bunch।'),
        q('fill', 2, 'noun.collective', { prompt: { en: 'The committee ___ approved the plan.', bn: 'has না have?' }, accept: ['has'], options: ['has', 'have'] }, 'কমিটি একসঙ্গে সিদ্ধান্ত নিয়েছে — has।'),
        q('fill', 3, 'noun.collective', { prompt: { en: 'Many people ___ waiting outside.', bn: 'was না were?' }, accept: ['were'], options: ['were', 'was'] }, 'people — সবসময় বহুবচন: were।'),
        q('error', 2, 'noun.collective', { prompt: TAP, segments: ['The police', 'has arrested', 'two men.'], wrong: 1, fix: 'have arrested' }, 'police বহুবচন — have।'),
        q('error', 3, 'noun.collective', { prompt: TAP, segments: ['A flock of', 'cows', 'is grazing.'], wrong: 0, fix: 'A herd of' }, 'গরুর পাল — herd।'),
        q('correct', 2, 'noun.collective', { prompt: { en: 'The cattle is in the shed.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The cattle are in the shed.'] }, 'cattle — বহুবচন: are।'),
        q('translate', 2, 'noun.collective', { prompt: { bn: 'পুলিশ চোরকে ধরেছে।' }, accept: ['The police have caught the thief.', 'The police caught the thief.', 'Police have caught the thief.'] }, 'police — বহুবচন (have)।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Material and abstract nouns', bn: 'বস্তুবাচক ও ভাববাচক বিশেষ্য' },
      minutes: 15,
      concepts: ['noun.material_abstract'],
      learn: '**Material noun (বস্তুবাচক)** — যে পদার্থ দিয়ে জিনিস তৈরি হয়: **gold, wood, cotton, water, iron**। **Abstract noun (ভাববাচক)** — যা ছোঁয়া বা দেখা যায় না, শুধু অনুভব বা চিন্তা করা যায়: **honesty, kindness, childhood, freedom**। এই পাঠে দুটো চেনা, আর বিশেষণ বা ক্রিয়া থেকে ভাববাচক বিশেষ্য তৈরি করা।',
      why: 'পরীক্ষায় "Change into abstract noun" বা "Fill in with the noun form" প্রশ্ন নিয়মিত: **brave → bravery, child → childhood, free → freedom**। রচনা আর চিঠিতেও এই শব্দগুলো লাগে — "honesty is the best policy", "the importance of education"। আর এদের আগে সাধারণ অর্থে article বসে না — সেই নিয়মও এখানে।',
      concept: `বাংলায়: **সোনা, কাঠ, তুলো** — বস্তু; **সততা, দয়া, শৈশব** — ভাব।

ইংরেজিতে: **gold, wood, cotton** — material; **honesty, kindness, childhood** — abstract।

বাংলায় যেমন "সৎ" থেকে "সততা", "দয়ালু" থেকে "দয়া" — ইংরেজিতেও **honest → honesty**, **kind → kindness**। শেষে একটা suffix জুড়ে বিশেষণ থেকে ভাব তৈরি হয় — L0-03-এর suffix এখানে কাজে লাগবে।`,
      explain: `**Material noun (বস্তুবাচক):** gold, silver, iron, wood, cotton, silk, glass, water, milk, rice, sugar

- সাধারণত গোনা যায় না — বহুবচন হয় না, a / an বসে না: **Gold is costly.** (✗ A gold)
- গুনতে হলে: a piece of wood, a bar of gold, a glass of milk

**Abstract noun (ভাববাচক):** গুণ, অবস্থা, কাজ, অনুভূতি, সময়ের নাম —

| ধরন | উদাহরণ |
|---|---|
| গুণ | honesty, kindness, bravery, beauty, wisdom |
| অবস্থা | childhood, freedom, poverty, health, sleep |
| কাজ | education, movement, laughter, decision |
| অনুভূতি | love, anger, fear, happiness, pride |

**অন্য শব্দ থেকে abstract noun তৈরি:**

| থেকে | suffix | উদাহরণ |
|---|---|---|
| বিশেষণ | -ness, -ty, -ity, -dom, -th | kind → kind**ness**, honest → honest**y**, able → abil**ity**, free → free**dom**, true → tru**th**, strong → streng**th**, long → leng**th** |
| ক্রিয়া | -tion, -ment, -ance, -ure | educate → educa**tion**, move → move**ment**, enter → entr**ance**, please → pleas**ure** |
| জাতিবাচক | -hood, -ship, -dom | child → child**hood**, friend → friend**ship**, king → king**dom** |

**কিছু অনিয়মিত:** brave → **bravery**, wise → **wisdom**, poor → **poverty**, die → **death**, high → **height**, think → **thought**।

**সাধারণ অর্থে article নেই:** **Honesty** is the best policy. (✗ The honesty)। কিন্তু নির্দিষ্ট হলে the: **the kindness of my teacher**।

**চেনার সহজ উপায়:** শব্দটা কি হাত দিয়ে ছোঁয়া যায়? ছোঁয়া গেলে আর সেটা কোনো পদার্থ হলে (সোনা, কাঠ, জল) — বস্তুবাচক। ছোঁয়া না গেলে, শুধু মনে অনুভব করা গেলে (ভয়, আনন্দ, সততা) — ভাববাচক। পরীক্ষায় শব্দ রূপান্তরের প্রশ্নে আগে দেখো মূল শব্দটা বিশেষণ, ক্রিয়া না বিশেষ্য — তারপর ঠিক suffix বাছো।`,
      rules: [
        { formula: 'material (gold, wood) / abstract (honesty, freedom): no a/an, no plural in general use', note: 'সাধারণ অর্থে বস্তুবাচক আর ভাববাচক বিশেষ্যের আগে a / an নেই, বহুবচনও নেই।' },
        { formula: 'adjective + ness / ty / dom / th · verb + tion / ment · noun + hood / ship', note: 'বিশেষণ, ক্রিয়া বা বিশেষ্য থেকে ভাববাচক: kindness, honesty, freedom, truth, education, movement, childhood, friendship।' },
      ],
      examples: [
        ex('সোনা দামি ধাতু।', 'Gold is a costly metal.', 'gold বস্তুবাচক — আগে a নেই।'),
        ex('সততাই শ্রেষ্ঠ পন্থা।', 'Honesty is the best policy.', 'ভাববাচক — সাধারণ অর্থে article নেই।'),
        ex('আমার শৈশব গ্রামে কেটেছে।', 'I spent my childhood in a village.', 'child → childhood — ভাববাচক রূপ।'),
        ex('তার সাহসের প্রশংসা সবাই করে।', 'Everyone praises his bravery.', 'brave → bravery (অনিয়মিত)।'),
        ex('স্বাধীনতা সবার অধিকার।', 'Freedom is everyone\'s right.', 'free → freedom — ভাববাচক রূপ।'),
        ex('তাদের বন্ধুত্ব অনেক পুরোনো।', 'Their friendship is very old.', 'friend → friendship — ভাববাচক রূপ।'),
      ],
      translate: [
        { bn: 'দয়া একটা মহৎ গুণ।', en: 'Kindness is a great virtue.', note: 'kind → kindness — ভাববাচক রূপ।' },
        { bn: 'স্বাস্থ্যই সম্পদ।', en: 'Health is wealth.' },
        { bn: 'এই টেবিলটা কাঠের তৈরি।', en: 'This table is made of wood.', note: 'wood বস্তুবাচক — a নেই।' },
        { bn: 'সত্যের জয় হয়।', en: 'Truth wins.', note: 'true → truth — ভাববাচক রূপ।' },
      ],
      rightWrong: [
        { wrong: 'The honesty is the best policy.', right: 'Honesty is the best policy.', why: 'সাধারণ অর্থে ভাববাচকের আগে the নেই।' },
        { wrong: 'We should respect the bravness of soldiers.', right: 'We should respect the bravery of soldiers.', why: 'brave-এর ভাববাচক bravery।' },
        { wrong: 'This ring is made of a gold.', right: 'This ring is made of gold.', why: 'বস্তুবাচক gold-এর আগে a বসে না।' },
      ],
      mistakes: [
        { title: 'ভাববাচকের আগে the বসানো', body: '**The health is wealth, The education is important** — ভুল। সাধারণ অর্থে: **Health is wealth. Education is important.**' },
        { title: 'সব বিশেষণে -ness জোড়া', body: '**braveness, wiseness, poorness** — ভুল। অনিয়মিত রূপ মুখস্থ রাখো: **bravery, wisdom, poverty**।' },
      ],
      realLife: 'রচনা বা অনুচ্ছেদে: **"Education is the backbone of a nation."**, **"Cleanliness is next to godliness."** ইন্টারভিউয়ে: **"My strength is my honesty."** — ভাববাচক বিশেষ্য ভাবপ্রকাশের মূল হাতিয়ার।',
      revision: [
        'বস্তুবাচক = পদার্থের নাম (gold, wood, cotton); ভাববাচক = গুণ, অবস্থা, অনুভূতির নাম।',
        'সাধারণ অর্থে দুটোর আগেই a / an / the নেই: Honesty is …, Gold is …',
        'বিশেষণ থেকে: kind → kindness, honest → honesty, free → freedom, true → truth।',
        'অনিয়মিত: brave → bravery, wise → wisdom, poor → poverty, child → childhood।',
      ],
      items: [
        q('mcq', 1, 'noun.material_abstract', { prompt: { bn: 'কোনটি ভাববাচক বিশেষ্য (abstract noun)?' }, options: ['iron', 'kindness', 'table'], answer: 1, whyWrong: ['iron বস্তুবাচক।', null, 'table জাতিবাচক — ছোঁয়া যায়।'] }, 'kindness (দয়া) — ছোঁয়া যায় না, ভাববাচক।'),
        q('mcq', 1, 'noun.material_abstract', { prompt: { bn: 'কোনটি বস্তুবাচক বিশেষ্য (material noun)?' }, options: ['cotton', 'freedom', 'crowd'], answer: 0, whyWrong: [null, 'freedom ভাববাচক।', 'crowd সমষ্টিবাচক।'] }, 'cotton (তুলো) — পদার্থ, বস্তুবাচক।'),
        q('mcq', 2, 'noun.material_abstract', { prompt: { bn: '"brave"-এর ভাববাচক বিশেষ্য কোনটি?' }, options: ['braveness', 'bravery', 'bravely'], answer: 1, whyWrong: ['braveness প্রচলিত শব্দ নয়।', null, 'bravely ক্রিয়া-বিশেষণ।'] }, 'brave → bravery (অনিয়মিত)।'),
        q('mcq', 2, 'noun.material_abstract', { prompt: { bn: '"child"-এর ভাববাচক বিশেষ্য কোনটি?' }, options: ['childness', 'childhood', 'childship'], answer: 1, whyWrong: ['-ness এখানে বসে না।', null, '-ship এখানে বসে না।'] }, 'child → childhood (শৈশব)।'),
        q('mcq', 3, 'noun.material_abstract', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The health is wealth.', 'Health is wealth.', 'A health is a wealth.'], answer: 1, whyWrong: ['সাধারণ অর্থে the নেই।', null, 'ভাববাচকের আগে a নেই।'] }, 'সাধারণ অর্থে ভাববাচক — article নেই।'),
        q('mcq', 3, 'noun.material_abstract', { prompt: { bn: 'কোন জোড়াটি ভুল?' }, options: ['wise → wisdom', 'poor → poverty', 'strong → strongness'], answer: 2, whyWrong: ['ঠিক — wisdom।', 'ঠিক — poverty।', null] }, 'strong → strength; strongness ভুল।'),
        q('fill', 1, 'noun.material_abstract', { prompt: { en: '___ is the best policy.', bn: 'honest থেকে ভাববাচক বিশেষ্য লেখো।' }, accept: ['Honesty'], options: ['Honesty', 'Honest', 'Honestly'] }, 'honest → honesty — ভাববাচক রূপ।'),
        q('fill', 2, 'noun.material_abstract', { prompt: { en: 'India got her ___ in 1947.', bn: 'free থেকে ভাববাচক বিশেষ্য লেখো।' }, accept: ['freedom'] }, 'free → freedom — ভাববাচক রূপ।'),
        q('fill', 3, 'noun.material_abstract', { prompt: { en: 'Always speak the ___.', bn: 'true থেকে ভাববাচক বিশেষ্য লেখো।' }, accept: ['truth'] }, 'true → truth — ভাববাচক রূপ।'),
        q('error', 2, 'noun.material_abstract', { prompt: TAP, segments: ['This chair', 'is made of', 'a wood.'], wrong: 2, fix: 'wood.' }, 'বস্তুবাচক — a নেই।'),
        q('error', 3, 'noun.material_abstract', { prompt: TAP, segments: ['We admire', 'the braveness', 'of our soldiers.'], wrong: 1, fix: 'the bravery' }, 'brave → bravery — ভাববাচক রূপ।'),
        q('correct', 2, 'noun.material_abstract', { prompt: { en: 'The education is very important.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Education is very important.'] }, 'সাধারণ অর্থে ভাববাচক — the নেই।'),
        q('translate', 3, 'noun.material_abstract', { prompt: { bn: 'দয়া একটা মহৎ গুণ।' }, accept: ['Kindness is a great virtue.', 'Kindness is a noble virtue.', 'Kindness is a great quality.', 'Kindness is a noble quality.'] }, 'kind → kindness; article নেই।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Countable or uncountable', bn: 'গণনাযোগ্য না অগণনাযোগ্য' },
      minutes: 15,
      concepts: ['noun.countable_uncountable'],
      learn: 'L0-07-এ দেখেছ water, information, furniture গোনা যায় না। এবার আরও গভীরে: **countable**-এর সঙ্গে **many, a few, a / an**; **uncountable**-এর সঙ্গে **much, a little, some**; আর এমন শব্দ যারা দুই ভাবেই আসে — **paper / a paper, hair / a hair, time / three times**।',
      why: 'পরীক্ষায় **many / much, few / little, number / amount** — এই জোড়াগুলো error spotting-এ বারবার আসে: "much people" ✗, "many water" ✗, "less students" ✗। আর paper (কাগজ) বনাম a paper (খবরের কাগজ / প্রশ্নপত্র) — মানে বদলে যায়।',
      concept: `বাংলায় "অনেক বই" আর "অনেক জল" — দুই জায়গাতেই "অনেক"।
ইংরেজিতে: **many** books (গোনা যায়), কিন্তু **much** water (গোনা যায় না)।

"কয়েকটা বই" — **a few** books; "একটু জল" — **a little** water।

তাই ইংরেজিতে কোনো পরিমাণের শব্দ বসানোর আগে জানতে হয় — বিশেষ্যটা গোনা যায় কি না।`,
      explain: `**কোন শব্দ কার সঙ্গে:**

| countable (books, students) | uncountable (water, money, advice) | দুটোর সঙ্গেই |
|---|---|---|
| **many** books | **much** water | **some**, **any** |
| **a few** / **few** friends | **a little** / **little** milk | **a lot of**, **lots of** |
| **a number of** students | **an amount of** money | **no**, **enough** |
| **fewer** mistakes | **less** sugar | **more**, **most** |
| a / an + একবচন | a / an নেই | the |

**few বনাম a few, little বনাম a little:**
- **a few / a little** = কিছু আছে (ইতিবাচক): I have **a few** friends here.
- **few / little** = প্রায় নেই (নেতিবাচক): He has **few** friends. There is **little** hope.

**দুই ভাবেই আসে — মানে বদলায়:**

| uncountable | countable |
|---|---|
| **paper** (কাগজ — বস্তু) | **a paper** (খবরের কাগজ / প্রশ্নপত্র) |
| **hair** (মাথার সব চুল) | **a hair** (একটা চুল) — There is a hair in my food. |
| **time** (সময়) | **three times** (তিনবার) |
| **light** (আলো) | **two lights** (দুটো বাতি) |
| **glass** (কাচ) | **a glass** (গ্লাস) |
| **experience** (অভিজ্ঞতা) | **an experience** (একটা ঘটনা) |

**কৌশল:** "অনেক / কম / কিছু" অনুবাদের আগে নিজেকে জিজ্ঞেস করো — এক, দুই, তিন করে গোনা যায়? গেলে many / few / fewer; না গেলে much / little / less। "a lot of" দুটোতেই চলে, তাই সন্দেহ হলে কথ্য ভাষায় a lot of নিরাপদ। তবে লেখা আর পরীক্ষায় many / much-এর তফাতটা জানা থাকতেই হবে। প্রশ্নে "How much" আর "How many" দেখলেও একই নিয়ম — দাম বা জলের পরিমাণ জানতে much, মানুষ বা জিনিসের সংখ্যা জানতে many।`,
      rules: [
        { formula: 'countable: many, a few, a number of, fewer · uncountable: much, a little, an amount of, less', note: 'গোনা গেলে many / few, না গেলে much / little।' },
        { formula: 'a few / a little = some · few / little = almost none', note: 'a few, a little মানে কিছু আছে; few, little মানে প্রায় নেই।' },
      ],
      examples: [
        ex('আমার অনেক বই আছে।', 'I have many books.', 'books গোনা যায় — many।'),
        ex('বোতলে বেশি জল নেই।', 'There is not much water in the bottle.', 'water গোনা যায় না — much।'),
        ex('এখানে আমার কয়েকজন বন্ধু আছে।', 'I have a few friends here.', 'কিছু আছে — a few।'),
        ex('আশা প্রায় নেই।', 'There is little hope.', 'প্রায় নেই — little।'),
        ex('আমাকে এক তা কাগজ দাও।', 'Give me a sheet of paper.', 'কাগজ (বস্তু) — a sheet of paper।'),
        ex('আমি রোজ খবরের কাগজ পড়ি।', 'I read a paper every day.', 'a paper = খবরের কাগজ।'),
      ],
      translate: [
        { bn: 'চায়ে একটু চিনি দাও।', en: 'Put a little sugar in the tea.', note: 'চিনি গোনা যায় না — a little।' },
        { bn: 'অনেক ছাত্র অনুপস্থিত ছিল।', en: 'Many students were absent.' },
        { bn: 'আমার কাছে বেশি টাকা নেই।', en: 'I do not have much money.', note: 'money গোনা যায় না — much।' },
        { bn: 'আমি তাকে তিনবার ফোন করেছি।', en: 'I have called him three times.' },
      ],
      rightWrong: [
        { wrong: 'There were much people at the fair.', right: 'There were many people at the fair.', why: 'people গোনা যায় — many।' },
        { wrong: 'There is less students in the class today.', right: 'There are fewer students in the class today.', why: 'গোনা যায় এমন বিশেষ্যে fewer।' },
        { wrong: 'He gave me a little books.', right: 'He gave me a few books.', why: 'books গোনা যায় — a few।' },
      ],
      mistakes: [
        { title: 'much আর many গুলিয়ে ফেলা', body: 'বাংলার "অনেক" একটাই, তাই **much people, many money** লেখা হয়। গোনা গেলে **many**, না গেলে **much**: many people, much money।' },
        { title: 'few আর a few-এর মানে উল্টে ফেলা', body: '**few** মানে প্রায় নেই (খারাপ খবর), **a few** মানে কয়েকটা আছে (ভালো খবর)। "He has few friends" — বন্ধু প্রায় নেই।' },
      ],
      realLife: 'দোকানে: **"How much is this?"** (দাম — টাকা গোনা যায় না), **"How many kilos do you want?"** ডাক্তার: **"Drink a lot of water and eat a little rice."**',
      revision: [
        'গোনা যায়: many, a few, a number of, fewer; গোনা যায় না: much, a little, an amount of, less।',
        'a few / a little = কিছু আছে; few / little = প্রায় নেই।',
        'some, any, a lot of, enough — দুটোর সঙ্গেই চলে।',
        'paper / a paper, hair / a hair, time / times — মানে বদলায়।',
      ],
      items: [
        q('mcq', 1, 'noun.countable_uncountable', { prompt: { en: 'How ___ students are there?', bn: 'ঠিকটা বাছো।' }, options: ['much', 'many', 'little'], answer: 1, whyWrong: ['students গোনা যায় — much নয়।', null, 'little গোনা যায় না এমনের জন্য।'] }, 'গোনা যায় — many।'),
        q('mcq', 1, 'noun.countable_uncountable', { prompt: { en: 'How ___ milk do you need?', bn: 'ঠিকটা বাছো।' }, options: ['much', 'many', 'few'], answer: 0, whyWrong: [null, 'milk গোনা যায় না — many নয়।', 'few গোনা যায় এমনের জন্য।'] }, 'গোনা যায় না — much।'),
        q('mcq', 2, 'noun.countable_uncountable', { prompt: { en: 'Put ___ salt in the curry.', bn: '"তরকারিতে একটু নুন দাও।"' }, options: ['a few', 'a little', 'many'], answer: 1, whyWrong: ['নুন গোনা যায় না — a few নয়।', null, 'নুন গোনা যায় না — many নয়।'] }, 'গোনা যায় না, কিছুটা — a little।'),
        q('mcq', 2, 'noun.countable_uncountable', { prompt: { bn: '"তার বন্ধু প্রায় নেই।" — ঠিক ইংরেজি কোনটি?' }, options: ['He has a few friends.', 'He has few friends.', 'He has little friends.'], answer: 1, whyWrong: ['a few মানে কয়েকজন আছে।', null, 'friends গোনা যায় — little নয়।'] }, 'প্রায় নেই — few।'),
        q('mcq', 3, 'noun.countable_uncountable', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['There were less cars on the road today.', 'There were fewer cars on the road today.', 'There were little cars on the road today.'], answer: 1, whyWrong: ['গোনা যায় এমনে less নয়।', null, 'little গোনা যায় না এমনের জন্য।'] }, 'গোনা যায় — fewer।'),
        q('mcq', 3, 'noun.countable_uncountable', { prompt: { en: 'There is a hair in my soup.', bn: 'এখানে "a hair" কেন?' }, options: ['একটা চুল — তাই গোনা যায়', 'ভুল — hair সবসময় a ছাড়া', 'মাথার সব চুল বোঝাচ্ছে'], answer: 0, whyWrong: [null, 'একটা চুল বোঝালে a hair ঠিক।', 'মাথার সব চুল হলে a বসত না।'] }, 'একটা চুল — countable: a hair।'),
        q('fill', 1, 'noun.countable_uncountable', { prompt: { en: 'I don\'t have ___ time today.', bn: 'much না many?' }, accept: ['much'], options: ['much', 'many'] }, 'time (সময়) গোনা যায় না — much।'),
        q('fill', 2, 'noun.countable_uncountable', { prompt: { en: 'I have ___ friends in Kolkata. They help me a lot.', bn: 'a few না few?' }, accept: ['a few'], options: ['a few', 'few'] }, 'কয়েকজন আছে, সাহায্য করে — a few।'),
        q('error', 2, 'noun.countable_uncountable', { prompt: TAP, segments: ['There were', 'much people', 'at the station.'], wrong: 1, fix: 'many people' }, 'people গোনা যায় — many।'),
        q('error', 3, 'noun.countable_uncountable', { prompt: TAP, segments: ['He spends', 'a large number of', 'money on books.'], wrong: 1, fix: 'a large amount of' }, 'money গোনা যায় না — amount।'),
        q('correct', 2, 'noun.countable_uncountable', { prompt: { en: 'He gave me a little books.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He gave me a few books.'] }, 'books গোনা যায় — a few।'),
        q('translate', 2, 'noun.countable_uncountable', { prompt: { bn: 'আমার কাছে বেশি টাকা নেই।' }, accept: ['I do not have much money.', 'I have not got much money.', 'I have little money.'] }, 'money গোনা যায় না — much / little।'),
        q('translate', 3, 'noun.countable_uncountable', { prompt: { bn: 'অনেক ছাত্র অনুপস্থিত ছিল।' }, accept: ['Many students were absent.', 'A lot of students were absent.', 'Lots of students were absent.'] }, 'students গোনা যায় — many।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Gender of nouns', bn: 'বিশেষ্যের লিঙ্গ' },
      minutes: 10,
      concepts: ['noun.gender'],
      learn: 'ইংরেজি বিশেষ্যের চারটে লিঙ্গ: **masculine (পুংলিঙ্গ)** — father, king; **feminine (স্ত্রীলিঙ্গ)** — mother, queen; **common (উভয়লিঙ্গ)** — teacher, friend, doctor; আর **neuter (ক্লীবলিঙ্গ)** — table, book। এই পাঠে চেনা জোড়াগুলো আর লিঙ্গ অনুযায়ী he / she / it।',
      why: 'পরীক্ষায় "Change the gender" প্রশ্ন আসে: **actor → actress, hero → heroine, nephew → niece**। আর লেখায় সর্বনাম বাছতে (he / she / it) লিঙ্গ জানা দরকার। আজকাল অনেক পেশার শব্দ দুই লিঙ্গেই চলে — সেটাও জানা উচিত।',
      concept: `বাংলায়: **বাবা — মা, রাজা — রানি, শিক্ষক — শিক্ষিকা**। আর কিছু শব্দ দুই লিঙ্গেই: **বন্ধু, ডাক্তার**।

ইংরেজিতেও তাই — কিছু জোড়া সম্পূর্ণ আলাদা শব্দ (**father — mother**), কিছু শেষে **-ess** জুড়ে (**actor — actress**), আর অনেক শব্দ উভয়লিঙ্গ (**teacher, doctor, student**) — বাংলার "শিক্ষিকা"-র মতো আলাদা রূপ ইংরেজিতে নেই।`,
      explain: `**চার লিঙ্গ:**

| লিঙ্গ | উদাহরণ | সর্বনাম |
|---|---|---|
| **Masculine** (পুং) | father, king, boy, uncle, ox | he |
| **Feminine** (স্ত্রী) | mother, queen, girl, aunt, cow | she |
| **Common** (উভয়) | teacher, doctor, friend, student, child, parent | he / she |
| **Neuter** (ক্লীব) | table, book, river, tree | it |

**আলাদা শব্দের জোড়া:**

| পুং | স্ত্রী | পুং | স্ত্রী |
|---|---|---|---|
| father | mother | king | queen |
| brother | sister | husband | wife |
| son | daughter | nephew | **niece** |
| uncle | aunt | gentleman | lady |
| bachelor | **spinster** | bridegroom | bride |
| ox / bull | cow | horse | mare |

**-ess যোগ করে:**
actor → actr**ess**, host → host**ess**, lion → lion**ess**, prince → princ**ess**, god → godd**ess**, poet → poet**ess**

**অনিয়মিত:** hero → **heroine**, widower → widow (এখানে স্ত্রীলিঙ্গটাই ছোট)।

**আধুনিক ব্যবহার:** অফিস আর পেশায় এখন সাধারণত উভয়লিঙ্গ শব্দ চলে — **chairperson, police officer, flight attendant**; আর **teacher, doctor, manager**-এর আলাদা স্ত্রীরূপ নেই (✗ teacheress, doctoress)। বাংলার "শিক্ষিকা" ইংরেজিতে শুধু **teacher**।

**কৌশল:** উভয়লিঙ্গ শব্দের পরে সর্বনাম বাছতে আগের বাক্যটা দেখো — মানুষটা ছেলে না মেয়ে। জানা না থাকলে he or she, বা বহুবচনে they।

**মনে রাখার কৌশল:** জোড়াগুলো ছোট একটা তালিকায় লেখো — বাঁ দিকে পুংলিঙ্গ, ডান দিকে স্ত্রীলিঙ্গ। যেগুলো -ess দিয়ে হয় সেগুলো আলাদা রঙে দাগাও, আর যেগুলো সম্পূর্ণ আলাদা শব্দ (niece, spinster, mare) সেগুলো বেশি করে পড়ো — পরীক্ষায় এগুলোই বেশি আসে।`,
      rules: [
        { formula: 'masculine → he · feminine → she · common → he / she · neuter → it', note: 'লিঙ্গ অনুযায়ী সর্বনাম; উভয়লিঙ্গে মানুষটাকে দেখে বাছো।' },
        { formula: 'many feminines: + ess (actress, lioness) · some are new words (niece, spinster)', note: 'কিছু স্ত্রীলিঙ্গ -ess দিয়ে, কিছু সম্পূর্ণ আলাদা শব্দ।' },
      ],
      examples: [
        ex('রাজা আর রানি প্রাসাদে থাকেন।', 'The king and the queen live in the palace.', 'king — queen (লিঙ্গের জোড়া)।'),
        ex('সে একজন বিখ্যাত অভিনেত্রী।', 'She is a famous actress.', 'actor → actress (লিঙ্গের জোড়া)।'),
        ex('আমার ভাইপো আর ভাইঝি আসবে।', 'My nephew and niece will come.', 'nephew — niece (লিঙ্গের জোড়া)।'),
        ex('আমাদের শিক্ষিকা খুব দয়ালু।', 'Our teacher is very kind.', 'teacher উভয়লিঙ্গ — আলাদা রূপ নেই।'),
        ex('সিংহীটা শাবকদের পাহারা দিচ্ছে।', 'The lioness is guarding her cubs.', 'lion → lioness (লিঙ্গের জোড়া)।'),
        ex('বর আর কনে মঞ্চে বসে আছেন।', 'The bride and the bridegroom are sitting on the stage.', 'bridegroom — bride (লিঙ্গের জোড়া)।'),
      ],
      translate: [
        { bn: 'আমার কাকিমা একজন ডাক্তার।', en: 'My aunt is a doctor.', note: 'doctor উভয়লিঙ্গ।' },
        { bn: 'রাজকুমারী খুব সুন্দরী।', en: 'The princess is very beautiful.' },
        { bn: 'তার একটা ছেলে আর একটা মেয়ে আছে।', en: 'He has a son and a daughter.' },
        { bn: 'আমাদের শিক্ষিকা ইংরেজি পড়ান।', en: 'Our teacher teaches English.', note: '"শিক্ষিকা" = teacher।' },
      ],
      rightWrong: [
        { wrong: 'My nephew Rina is very smart.', right: 'My niece Rina is very smart.', why: 'মেয়ে হলে niece; nephew ছেলের জন্য।' },
        { wrong: 'She is a good teacheress.', right: 'She is a good teacher.', why: 'teacher উভয়লিঙ্গ — teacheress বলে শব্দ নেই।' },
        { wrong: 'The heroin of the film is new.', right: 'The heroine of the film is new.', why: 'নায়িকা = heroine (শেষে e); heroin একটা মাদক।' },
      ],
      mistakes: [
        { title: 'বাংলার মতো স্ত্রীরূপ বানানো', body: '"শিক্ষিকা, লেখিকা, ডাক্তারনি" থেকে **teacheress, writeress, doctoress** — ভুল। এই শব্দগুলো উভয়লিঙ্গ: **teacher, writer, doctor**।' },
        { title: 'nephew আর niece গুলিয়ে ফেলা', body: '**nephew** = ভাইপো / ভাগ্নে (ছেলে), **niece** = ভাইঝি / ভাগ্নী (মেয়ে)।' },
      ],
      realLife: 'নিমন্ত্রণপত্রে: **"Ladies and Gentlemen"**, **"the bride and the bridegroom"**। ফর্মে: **"Gender: Male / Female / Other"**। পরিচয়ে: **"My niece is a nurse and my nephew is an engineer."**',
      revision: [
        'চার লিঙ্গ: masculine (he), feminine (she), common (he / she), neuter (it)।',
        'আলাদা শব্দের জোড়া: nephew — niece, bachelor — spinster, horse — mare।',
        '-ess দিয়ে: actress, lioness, princess, goddess; অনিয়মিত: hero → heroine।',
        'teacher, doctor, writer — উভয়লিঙ্গ, আলাদা স্ত্রীরূপ নেই।',
      ],
      items: [
        q('mcq', 1, 'noun.gender', { prompt: { bn: '"king"-এর স্ত্রীলিঙ্গ কোনটি?' }, options: ['kingess', 'queen', 'princess'], answer: 1, whyWrong: ['kingess বলে শব্দ নেই।', null, 'princess হলো prince-এর স্ত্রীলিঙ্গ।'] }, 'king → queen (লিঙ্গের জোড়া)।'),
        q('mcq', 1, 'noun.gender', { prompt: { bn: '"actor"-এর স্ত্রীলিঙ্গ কোনটি?' }, options: ['actress', 'actoress', 'actrice'], answer: 0, whyWrong: [null, 'o বাদ যায় — actress।', 'actrice ইংরেজি শব্দ নয়।'] }, 'actor → actress (লিঙ্গের জোড়া)।'),
        q('mcq', 2, 'noun.gender', { prompt: { bn: '"nephew"-এর স্ত্রীলিঙ্গ কোনটি?' }, options: ['nephewess', 'niece', 'aunt'], answer: 1, whyWrong: ['এমন শব্দ নেই।', null, 'aunt হলো uncle-এর স্ত্রীলিঙ্গ।'] }, 'nephew → niece (লিঙ্গের জোড়া)।'),
        q('mcq', 2, 'noun.gender', { prompt: { bn: 'কোনটি উভয়লিঙ্গ (common gender)?' }, options: ['mother', 'doctor', 'king'], answer: 1, whyWrong: ['mother স্ত্রীলিঙ্গ।', null, 'king পুংলিঙ্গ।'] }, 'doctor — ছেলে-মেয়ে দুজনেই হতে পারে।'),
        q('mcq', 3, 'noun.gender', { prompt: { bn: '"hero"-এর স্ত্রীলিঙ্গের ঠিক বানান কোনটি?' }, options: ['heroin', 'heroine', 'heroess'], answer: 1, whyWrong: ['heroin একটা মাদক — শেষে e চাই।', null, 'এমন শব্দ নেই।'] }, 'hero → heroine (লিঙ্গের জোড়া)।'),
        q('mcq', 3, 'noun.gender', { prompt: { bn: 'কোন জোড়াটি ভুল?' }, options: ['bachelor — spinster', 'horse — mare', 'host — hostress'], answer: 2, whyWrong: ['ঠিক জোড়া।', 'ঠিক জোড়া।', null] }, 'host → hostess; hostress ভুল।'),
        q('fill', 1, 'noun.gender', { prompt: { en: 'The lion and the ___ are in the cage.', bn: 'lion-এর স্ত্রীলিঙ্গ লেখো।' }, accept: ['lioness'] }, 'lion → lioness (লিঙ্গের জোড়া)।'),
        q('fill', 2, 'noun.gender', { prompt: { en: 'The bride and the ___ looked happy.', bn: '"কনে আর বর খুশি দেখাচ্ছিল।"' }, accept: ['bridegroom', 'groom'], options: ['bridegroom', 'bridesman', 'husband'] }, 'bride → bridegroom (লিঙ্গের জোড়া)।'),
        q('error', 2, 'noun.gender', { prompt: TAP, segments: ['My aunt is', 'a famous', 'doctoress.'], wrong: 2, fix: 'doctor.' }, 'doctor উভয়লিঙ্গ।'),
        q('error', 3, 'noun.gender', { prompt: TAP, segments: ['My sister\'s son', 'is my', 'niece.'], wrong: 2, fix: 'nephew.' }, 'বোনের ছেলে — nephew।'),
        q('correct', 2, 'noun.gender', { prompt: { en: 'She is a good teacheress.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She is a good teacher.'] }, 'teacher উভয়লিঙ্গ।'),
        q('translate', 2, 'noun.gender', { prompt: { bn: 'তার একটা ছেলে আর একটা মেয়ে আছে।' }, accept: ['He has a son and a daughter.', 'She has a son and a daughter.'] }, 'son — daughter (লিঙ্গের জোড়া)।'),
        q('translate', 3, 'noun.gender', { prompt: { bn: 'আমাদের শিক্ষিকা ইংরেজি পড়ান।' }, accept: ['Our teacher teaches English.', 'Our teacher teaches us English.'] }, '"শিক্ষিকা" = teacher (উভয়লিঙ্গ)।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: "Possessive: 's or of", bn: "সম্বন্ধ পদ: 's না of" },
      minutes: 15,
      concepts: ['noun.possessive'],
      learn: 'বাংলার "**-র / -এর**" (রামের, ছেলেদের) ইংরেজিতে দুইভাবে: **\'s** (Ram**\'s** book) আর **of** (the door **of** the room)। এই পাঠে শিখব কোথায় \'s, কোথায় s\' (the boys\' hostel), আর কোথায় of।',
      why: 'ফর্মে "Father\'s name", চিঠিতে "my brother\'s marriage", নোটিসে "Girls\' Hostel" — \'s রোজ লাগে, আর অ্যাপস্ট্রফির জায়গা ভুল হলে (Father name, boy\'s hostel) লেখা অশুদ্ধ দেখায়। পরীক্ষায় **"the table\'s leg"** বনাম **"the leg of the table"** প্রশ্ন নিয়মিত আসে।',
      concept: `বাংলা: "রাম**ের** বই", "ঘর**ের** দরজা"।
ইংরেজি: "**Ram\'s** book", কিন্তু "the door **of the room**"।

মূল ভাবনা: **জীবিত** (মানুষ, প্রাণী) হলে সাধারণত **'s**; **জড়** জিনিস হলে সাধারণত **of**।

L0-10-এ এর প্রথম পরিচয় পেয়েছ — এখন বহুবচন আর ব্যতিক্রম সহ পুরো নিয়ম।`,
      explain: `**'s কোথায়, কীভাবে:**

| বিশেষ্য | নিয়ম | উদাহরণ |
|---|---|---|
| একবচন | + **'s** | the boy**'s** bag, Rina**'s** pen, my father**'s** name |
| s-যুক্ত বহুবচন | শুধু **'** | the boys**'** hostel, my parents**'** house, girls**'** school |
| s ছাড়া বহুবচন | + **'s** | the children**'s** park, men**'s** room, women**'s** day |
| s দিয়ে শেষ নাম | + **'s** (বা শুধু ') | James**'s** car / James**'** car |

**of কোথায়:**
- জড় জিনিস: the leg **of** the table, the roof **of** the house, the name **of** the school
- লম্বা বাক্যাংশ: the son **of** the man who lives next door

**জড় জিনিসেও 's চলে:**
- সময় ও দূরত্ব: today**'s** paper, a week**'s** holiday, a day**'s** journey, ten minutes**'** walk
- দেশ, শহর, প্রতিষ্ঠান: India**'s** population, the company**'s** profit

**দুজনের একসঙ্গে জিনিস:** শেষ নামে 's — **Ram and Shyam's** father (দুজনের একই বাবা)। আলাদা হলে দুজনেই: **Ram's and Shyam's** bags।

**সাবধান:** সর্বনামে অ্যাপস্ট্রফি নেই — its, hers, yours (L0-09)। আর 's দেওয়ার পরে article বসে না: ✗ the Rahul's bag → ✓ Rahul's bag।

**কৌশল:** বাংলায় "-র" দেখলে প্রথমে দেখো মালিক কে — মানুষ বা প্রাণী হলে 's, জড় জিনিস হলে of। তারপর মালিক বহুবচন আর s-যুক্ত হলে অ্যাপস্ট্রফি s-এর পরে। লেখা শেষে একবার শুধু অ্যাপস্ট্রফিগুলো মিলিয়ে নাও — এই ছোট অভ্যাসেই ফর্ম আর চিঠির অনেক ভুল এড়ানো যায়।`,
      rules: [
        { formula: "singular + 's · plural in s + ' · plural without s + 's", note: "boy's, boys', children's — বহুবচনে s থাকলে শুধু অ্যাপস্ট্রফি।" },
        { formula: "living → 's · things → of (except time / distance: today's, a week's)", note: "মানুষ-প্রাণীতে 's, জড় জিনিসে of; সময়-দূরত্বে 's চলে।" },
      ],
      examples: [
        ex('আমার বাবার নাম অমল।', 'My father\'s name is Amal.', "একবচন — 's।"),
        ex('ছেলেদের হোস্টেলটা নতুন।', 'The boys\' hostel is new.', "বহুবচন s-যুক্ত — শুধু '।"),
        ex('শিশুদের পার্ক বন্ধ।', 'The children\'s park is closed.', "children (s ছাড়া বহুবচন) — 's।"),
        ex('টেবিলের পায়াটা ভাঙা।', 'The leg of the table is broken.', 'জড় জিনিস — of।'),
        ex('আজকের খবরের কাগজ কোথায়?', 'Where is today\'s newspaper?', "সময় — 's চলে।"),
        ex('রাম আর শ্যামের বাবা শিক্ষক।', 'Ram and Shyam\'s father is a teacher.', "দুজনের একই বাবা — শেষ নামে 's।"),
      ],
      translate: [
        { bn: 'আমার মায়ের নাম গীতা।', en: 'My mother\'s name is Gita.', note: "মানুষ — 's।" },
        { bn: 'বাড়ির ছাদটা উঁচু।', en: 'The roof of the house is high.', note: 'জড় জিনিস — of।' },
        { bn: 'মেয়েদের স্কুলটা কাছেই।', en: 'The girls\' school is nearby.' },
        { bn: 'আমার এক সপ্তাহের ছুটি দরকার।', en: 'I need a week\'s leave.' },
      ],
      rightWrong: [
        { wrong: 'My father name is Amal.', right: 'My father\'s name is Amal.', why: "সম্বন্ধ বোঝাতে 's লাগবে।" },
        { wrong: 'This is the boy\'s hostel for all students.', right: 'This is the boys\' hostel for all students.', why: "অনেক ছেলের হোস্টেল — boys'।" },
        { wrong: 'The table\'s leg is broken.', right: 'The leg of the table is broken.', why: 'জড় জিনিসে সাধারণত of।' },
      ],
      mistakes: [
        { title: "'s বাদ দেওয়া", body: '**"Father name", "Mother name"** — ফর্মে খুব দেখা যায়, কিন্তু ভুল। ঠিক: **Father\'s name, Mother\'s name**।' },
        { title: 'বহুবচনে অ্যাপস্ট্রফির জায়গা', body: "একজন ছেলের — **boy's**; অনেক ছেলের — **boys'**। আর children, men-এ s নেই, তাই **children's, men's**।" },
      ],
      realLife: 'ফর্মে: **"Father\'s / Husband\'s name"**, **"Name of the institution"**। সাইনবোর্ডে: **"Girls\' High School"**, **"Children\'s Park"**। কথায়: **"It is a two hours\' journey."**',
      revision: [
        "একবচনে 's (boy's), s-যুক্ত বহুবচনে ' (boys'), s ছাড়া বহুবচনে 's (children's)।",
        "মানুষ-প্রাণীতে 's, জড় জিনিসে of (the leg of the table)।",
        "সময়-দূরত্বে 's চলে: today's paper, a week's leave।",
        "দুজনের একই জিনিস — শেষ নামে 's: Ram and Shyam's father।",
      ],
      items: [
        q('mcq', 1, 'noun.possessive', { prompt: { bn: '"আমার বাবার নাম" — ঠিক ইংরেজি কোনটি?' }, options: ['my father name', 'my father\'s name', 'my fathers name'], answer: 1, whyWrong: ["'s ছাড়া সম্বন্ধ বোঝায় না।", null, 'অ্যাপস্ট্রফি নেই।'] }, "একবচন মানুষ — father's।"),
        q('mcq', 1, 'noun.possessive', { prompt: { bn: '"টেবিলের পায়া" — স্বাভাবিক ইংরেজি কোনটি?' }, options: ['the table\'s leg', 'the leg of the table', 'the table leg\'s'], answer: 1, whyWrong: ['জড় জিনিসে সাধারণত of।', null, 'অ্যাপস্ট্রফি ভুল জায়গায়।'] }, 'জড় জিনিস — of।'),
        q('mcq', 2, 'noun.possessive', { prompt: { bn: '"মেয়েদের হোস্টেল" (অনেক মেয়ে) — ঠিক কোনটি?' }, options: ['girl\'s hostel', 'girls\' hostel', 'girls\'s hostel'], answer: 1, whyWrong: ["girl's মানে একজন মেয়ের।", null, "s-যুক্ত বহুবচনে আবার s নেই।"] }, "s-যুক্ত বহুবচন — শুধু ': girls'।"),
        q('mcq', 2, 'noun.possessive', { prompt: { bn: '"শিশুদের পার্ক" — ঠিক কোনটি?' }, options: ['childrens\' park', 'children\'s park', 'childs\' park'], answer: 1, whyWrong: ['children-এ s নেই।', null, 'child-এর বহুবচন children।'] }, "children (s ছাড়া) + 's।"),
        q('mcq', 3, 'noun.possessive', { prompt: { bn: '"রাম আর শ্যামের বাবা" (দুজনের একই বাবা) — ঠিক কোনটি?' }, options: ['Ram\'s and Shyam\'s father', 'Ram and Shyam\'s father', 'Ram\'s and Shyam father'], answer: 1, whyWrong: ['দুজনেই \'s মানে দুজনের আলাদা বাবা।', null, 'শেষ নামেও \'s চাই।'] }, "একই জিনিস — শেষ নামে 's।"),
        q('mcq', 3, 'noun.possessive', { prompt: { bn: 'কোনটিতে জড় হলেও \'s ঠিক?' }, options: ['the house\'s roof', 'today\'s newspaper', 'the book\'s cover page'], answer: 1, whyWrong: ['জড় — the roof of the house স্বাভাবিক।', null, 'the cover of the book স্বাভাবিক।'] }, "সময় — today's চলে।"),
        q('fill', 1, 'noun.possessive', { prompt: { en: 'This is ___ bag.', bn: '"এটা রিনার ব্যাগ।"' }, accept: ['Rina\'s'], options: ['Rina\'s', 'Rinas', 'Rina'] }, "মানুষ — Rina's।"),
        q('fill', 2, 'noun.possessive', { prompt: { en: 'My ___ house is in Bankura.', bn: '"আমার বাবা-মায়ের বাড়ি বাঁকুড়ায়।" (parents)' }, accept: ['parents\''], options: ['parents\'', 'parent\'s', 'parents\'s'] }, "s-যুক্ত বহুবচন — parents'।"),
        q('fill', 3, 'noun.possessive', { prompt: { en: 'I need a ___ leave.', bn: '"আমার এক সপ্তাহের ছুটি দরকার।"' }, accept: ['week\'s'], options: ['week\'s', 'weeks', 'weeks\''] }, "সময় — a week's।"),
        q('error', 2, 'noun.possessive', { prompt: TAP, segments: ['Please write', 'your father name', 'here.'], wrong: 1, fix: 'your father\'s name' }, "সম্বন্ধ — father's।"),
        q('error', 3, 'noun.possessive', { prompt: TAP, segments: ['The womens\'', 'team won', 'the match.'], wrong: 0, fix: 'The women\'s' }, "women (s ছাড়া বহুবচন) + 's।"),
        q('correct', 2, 'noun.possessive', { prompt: { en: 'My mother name is Gita.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My mother\'s name is Gita.'] }, "মানুষ — mother's।"),
        q('translate', 2, 'noun.possessive', { prompt: { bn: 'বাড়ির ছাদটা উঁচু।' }, accept: ['The roof of the house is high.'] }, 'জড় জিনিস — of।'),
      ],
    }),
  ],
};
