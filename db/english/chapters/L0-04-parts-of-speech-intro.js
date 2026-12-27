'use strict';

/**
 * L0-04 Parts of Speech: Introduction. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the eight parts of speech, how to identify each by its job in the sentence, and words that change part of
 * speech (light, fast, work). Each part gets its own chapter later (nouns L1, verbs L1/L2, adjectives L2 …).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L0-04-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L0-04',
  level: 0,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'ইংরেজির আটটি পদ — বিশেষ্য, সর্বনাম, ক্রিয়া, বিশেষণ, ক্রিয়া-বিশেষণ, পদান্বয়ী অব্যয়, সংযোজক অব্যয় আর আবেগসূচক অব্যয় — বাক্যে তাদের কাজ দেখে চেনা, আর একই শব্দ কীভাবে আলাদা বাক্যে আলাদা পদ হয়।',
    en: 'The eight parts of speech, identifying each by its job in the sentence, and the same word doing different jobs.',
  },
  prerequisites: ['L0-03'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Naming and action words: noun, pronoun, verb', bn: 'নাম আর কাজের শব্দ: বিশেষ্য, সর্বনাম, ক্রিয়া' },
      minutes: 15,
      concepts: ['pos.identify'],
      learn: 'বাক্যের প্রতিটি শব্দ একটা নির্দিষ্ট **কাজ** করে — সেই কাজ অনুযায়ী শব্দের নাম **পদ (part of speech)**। এই পাঠে প্রথম তিনটে পদ: **noun (বিশেষ্য)** — নাম, **pronoun (সর্বনাম)** — নামের বদলে, আর **verb (ক্রিয়া)** — কাজ বা অবস্থা।',
      why: 'বাক্য গড়ার ভিত এই তিনটে পদ: কে (noun/pronoun) কী করে (verb)। পরীক্ষায় "Identify the part of speech" প্রশ্ন সরাসরি আসে, আর error spotting-এর প্রায় সব নিয়ম (subject-verb agreement, pronoun) এই পদগুলো চেনার ওপর দাঁড়িয়ে।',
      concept: `বাংলা ব্যাকরণে পড়েছ: **বিশেষ্য, সর্বনাম, বিশেষণ, ক্রিয়া, অব্যয়** — পাঁচটি পদ। ইংরেজিতে **আটটি** পদ, কারণ বাংলার "অব্যয়" ইংরেজিতে কয়েক ভাগে ভাগ হয়েছে।

"**রাম** ভাত **খায়**।" — রাম কারও নাম (বিশেষ্য), খায় কাজ (ক্রিয়া)।
"**Ram eats** rice." — Ram noun, eats verb। পদ চেনার নিয়ম দুই ভাষায় একই — শব্দটা বাক্যে কী কাজ করছে।`,
      explain: `**১. Noun (বিশেষ্য) — কোনো কিছুর নাম**

মানুষ, জায়গা, জিনিস, প্রাণী, ভাব — সবকিছুর নাম: **Rahul, Kolkata, book, dog, water, happiness, honesty**।

পরীক্ষা: শব্দটার আগে **a / an / the** বসানো যায়? বা "এটা কী / কে?" প্রশ্নের উত্তর হয়? তাহলে সাধারণত noun।

**২. Pronoun (সর্বনাম) — নামের বদলে**

একই নাম বারবার না বলে বসানো শব্দ: **I, you, he, she, it, we, they, me, him, her, us, them, this, that, who**।

Rahul is my friend. **He** lives in Howrah. — He = Rahul।

**৩. Verb (ক্রিয়া) — কাজ বা অবস্থা**

কাজ: **run, eat, write, go, speak**। অবস্থা বা "হওয়া": **am, is, are, was, were, have, seem, become**।

পরীক্ষা: শব্দটার আগে **to** বসিয়ে মানে হয় (to eat, to go)? বা সময় বদলালে শব্দটা বদলায় (eat → ate)? তাহলে verb।

**প্রতিটি পূর্ণ বাক্যে অন্তত একটা verb থাকে।** "Rina a teacher." অসম্পূর্ণ — "Rina **is** a teacher." পূর্ণ।`,
      rules: [
        { formula: 'noun = name · pronoun = instead of a noun · verb = action or state', note: 'নাম হলে বিশেষ্য, নামের বদলে বসলে সর্বনাম, কাজ বা অবস্থা বোঝালে ক্রিয়া।' },
        { formula: 'Every full sentence has a verb', note: 'পূর্ণ বাক্যে অন্তত একটা ক্রিয়া থাকবেই — am/is/are-ও ক্রিয়া।' },
      ],
      examples: [
        ex('রাহুল ফুটবল খেলে।', 'Rahul plays football.', 'Rahul, football — বিশেষ্য; plays — ক্রিয়া।'),
        ex('সে রোজ খেলে।', 'He plays every day.', 'He — সর্বনাম (Rahul-এর বদলে)।'),
        ex('কলকাতা একটা বড় শহর।', 'Kolkata is a big city.', 'Kolkata, city — বিশেষ্য; is — ক্রিয়া (অবস্থা)।'),
        ex('সততাই সেরা নীতি।', 'Honesty is the best policy.', 'Honesty — ভাবের নাম, এটাও বিশেষ্য।'),
        ex('আমরা ইংরেজি শিখি।', 'We learn English.', 'We — সর্বনাম; learn — ক্রিয়া; English — বিশেষ্য।'),
        ex('তারা খুশি।', 'They are happy.', 'They — সর্বনাম; are — ক্রিয়া।'),
      ],
      translate: [
        { bn: 'মৌ গান গায়।', en: 'Mou sings.', note: 'Mou — বিশেষ্য, sings — ক্রিয়া।' },
        { bn: 'সে আমার বোন।', en: 'She is my sister.', note: 'She — সর্বনাম, is — ক্রিয়া।' },
        { bn: 'কুকুরটা ঘুমোচ্ছে।', en: 'The dog is sleeping.' },
        { bn: 'আমরা কলকাতায় থাকি।', en: 'We live in Kolkata.' },
      ],
      rightWrong: [
        { wrong: 'Rina a teacher.', right: 'Rina is a teacher.', why: 'বাক্যে কোনো ক্রিয়া ছিল না — is লাগবে।' },
        { wrong: 'Rahul is my friend. Rahul lives in Howrah. Rahul is kind.', right: 'Rahul is my friend. He lives in Howrah. He is kind.', why: 'একই নাম বারবার না বলে সর্বনাম (He) বসাও।' },
        { wrong: 'My brother he is a doctor.', right: 'My brother is a doctor.', why: 'বিশেষ্য (my brother) থাকলে তার পরেই আবার সর্বনাম (he) বসবে না।' },
      ],
      mistakes: [
        { title: 'am / is / are-কে ক্রিয়া না ভাবা', body: 'বাংলায় "রিনা শিক্ষক" বলা যায়, ক্রিয়া ছাড়াই। ইংরেজিতে প্রতিটি বাক্যে ক্রিয়া চাই: **Rina is a teacher.** — is এখানে ক্রিয়া।' },
        { title: 'বিশেষ্য আর সর্বনাম দুটোই বসানো', body: '**My father he works in a bank** — বাংলার "আমার বাবা, উনি…" ধাঁচে বলা। ইংরেজিতে একটাই: **My father works in a bank.**' },
      ],
      realLife: 'নিজের পরিচয় দাও: **"I am Soumik. I live in Bardhaman. My father is a farmer. He works hard."** — এখানে প্রতিটি বাক্যে একটা কর্তা (I, My father, He) আর একটা ক্রিয়া (am, live, is, works)।',
      revision: [
        'পদ ঠিক হয় শব্দটা বাক্যে কী কাজ করছে তা দেখে।',
        'Noun = নাম (মানুষ, জায়গা, জিনিস, ভাব); pronoun = নামের বদলে (he, she, they)।',
        'Verb = কাজ (eat, run) বা অবস্থা (am, is, are)।',
        'প্রতিটি পূর্ণ বাক্যে অন্তত একটা verb থাকে।',
      ],
      items: [
        q('mcq', 1, 'pos.identify', { prompt: { en: 'Rahul plays football.', bn: '"Rahul" কোন পদ?' }, options: ['noun', 'verb', 'pronoun'], answer: 0, whyWrong: [null, 'Rahul কাজ নয়, একজনের নাম।', 'Rahul নিজেই নাম — নামের বদলে বসা শব্দ নয়।'] }, 'Rahul একজন মানুষের নাম, আর যেকোনো নাম হলো **noun** (বিশেষ্য)। যেমন: Kolkata is big. (কলকাতা বড়।) এখানে Kolkata noun।'),
        q('mcq', 1, 'pos.identify', { prompt: { en: 'The children run fast.', bn: '"run" কোন পদ?' }, options: ['noun', 'verb', 'pronoun'], answer: 1, whyWrong: ['run এখানে কাজ বোঝাচ্ছে, নাম নয়।', null, 'run কারও নামের বদলে বসেনি।'] }, 'run মানে দৌড়ানো, বাচ্চারা যে কাজটা করছে, তাই এটা **verb** (ক্রিয়া)। যেমন: Birds fly. (পাখি ওড়ে।) এখানে fly verb।'),
        q('mcq', 1, 'pos.identify', { prompt: { en: 'She is my sister.', bn: '"She" কোন পদ?' }, options: ['noun', 'verb', 'pronoun'], answer: 2, whyWrong: ['She কোনো নাম নয় — নামের বদলে বসেছে।', 'She কাজ বোঝায় না।', null] }, 'She কারও নাম না বলে নামের জায়গায় বসেছে, তাই এটা **pronoun** (সর্বনাম)। যেমন: He is tall. (সে লম্বা।) এখানে He সর্বনাম।'),
        q('mcq', 2, 'pos.identify', { prompt: { en: 'Honesty is the best policy.', bn: '"Honesty" কোন পদ?' }, options: ['noun', 'verb', 'pronoun'], answer: 0, whyWrong: [null, 'Honesty কাজ নয় — একটা গুণের নাম।', 'Honesty কারও বদলে বসেনি।'] }, 'Honesty (সততা) একটা গুণের নাম; ছোঁয়া না গেলেও নাম মানেই **noun**। যেমন: Kindness is good. (দয়া ভালো।)'),
        q('mcq', 2, 'pos.identify', { prompt: { en: 'They are happy.', bn: 'এই বাক্যে verb কোনটি?' }, options: ['They', 'are', 'happy'], answer: 1, whyWrong: ['They সর্বনাম।', null, 'happy অবস্থার বর্ণনা — বিশেষণ।'] }, 'এখানে কোনো দৌড়ঝাঁপ নেই, **are** তাদের অবস্থা (happy) জানাচ্ছে, আর এটাও verb (ক্রিয়া)। যেমন: I am tired. (আমি ক্লান্ত।) এখানে am verb।'),
        q('mcq', 3, 'pos.identify', { prompt: { bn: 'কোন বাক্যটি অসম্পূর্ণ (ক্রিয়া নেই)?' }, options: ['My mother a nurse.', 'My mother is a nurse.', 'My mother works.'], answer: 0, whyWrong: [null, 'এখানে is ক্রিয়া আছে।', 'এখানে works ক্রিয়া আছে।'] }, 'পূর্ণ বাক্যে ক্রিয়া চাই — My mother is a nurse.'),
        q('fill', 1, 'pos.identify', { prompt: { en: 'Rina is my friend. ___ lives in Siliguri.', bn: 'Rina-র বদলে সর্বনাম বসাও।' }, accept: ['She'], options: ['She', 'He', 'It'] }, 'Rina একজন মেয়ে, তার নাম আবার না বলে **She** বসে। যেমন: Rahul is my brother. He is ten. (রাহুল আমার ভাই। সে দশ বছরের।)'),
        q('fill', 2, 'pos.identify', { prompt: { en: 'My father ___ a farmer.', bn: 'বাক্যটা পূর্ণ করতে ক্রিয়া বসাও।' }, accept: ['is'], options: ['is', 'are', 'am'] }, 'My father একজন, আর তিনি কী তা বলা হচ্ছে, তাই ক্রিয়া **is**। যেমন: My mother is a nurse. (আমার মা একজন নার্স।)'),
        q('error', 2, 'pos.identify', { prompt: TAP, segments: ['My brother he', 'is', 'a doctor.'], wrong: 0, fix: 'My brother' }, 'বিশেষ্য my brother থাকলে আবার সর্বনাম he লাগে না।'),
        q('error', 3, 'pos.identify', { prompt: TAP, segments: ['Rina', 'a good', 'student.'], wrong: 1, fix: 'is a good' }, 'বাংলায় "রিনা ভালো ছাত্রী"-তে ক্রিয়া লাগে না, ইংরেজিতে লাগে: Rina **is** a good student। যেমন: Amit is a clever boy. (অমিত চালাক ছেলে।)'),
        q('correct', 2, 'pos.identify', { prompt: { en: 'My father he works in a bank.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My father works in a bank.'] }, 'বিশেষ্য আর সর্বনাম একসঙ্গে নয় — শুধু My father।'),
        q('translate', 1, 'pos.identify', { prompt: { bn: 'সে আমার বোন।' }, accept: ['She is my sister.'] }, 'She (সর্বনাম) + is (ক্রিয়া) + my sister (বিশেষ্য)।'),
        q('build', 3, 'pos.identify', { prompt: { bn: 'এই শব্দগুলো দিয়ে বাক্য লেখো: English / we / learn' }, accept: ['We learn English.'] }, 'আগে যে করে (**We**), তারপর কাজ (learn), শেষে কী শিখি (English)। যেমন: They read books. (তারা বই পড়ে।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Describing and joining words', bn: 'বর্ণনা আর সংযোগের শব্দ' },
      minutes: 15,
      concepts: ['pos.identify'],
      learn: 'বাকি পাঁচটি পদ: **adjective (বিশেষণ)** — বিশেষ্যের বর্ণনা, **adverb (ক্রিয়া-বিশেষণ)** — কাজের বর্ণনা, **preposition** — অবস্থান ও সম্পর্ক, **conjunction** — জোড়া লাগানো, আর **interjection** — আবেগ।',
      why: 'adjective আর adverb গুলিয়ে ফেলা পরীক্ষার সবচেয়ে সাধারণ ভুলগুলোর একটা: **"He speaks good English"** ঠিক, কিন্তু **"He speaks well"**। আবার preposition আর conjunction নিয়ে আলাদা অধ্যায় আছে — আগে এখানে এদের চিনে রাখা দরকার।',
      concept: `বাংলায় "**লাল** জামা" — লাল জামার বর্ণনা (বিশেষণ)। "**তাড়াতাড়ি** দৌড়াও" — তাড়াতাড়ি দৌড়ানোর বর্ণনা (ক্রিয়া-বিশেষণ)।

বাংলার "অব্যয়" ইংরেজিতে তিন ভাগ: **preposition** (টেবিলের **ওপরে** — on), **conjunction** (রাম **আর** শ্যাম — and), **interjection** (**আহা!** — Oh!)।`,
      explain: `**৪. Adjective (বিশেষণ) — বিশেষ্য বা সর্বনামের বর্ণনা**

কেমন, কত, কোনটা: **big, red, good, honest, five, many**। প্রশ্ন: "কেমন?"

a **big** house, **five** books, She is **happy**.

**৫. Adverb (ক্রিয়া-বিশেষণ) — কাজের বর্ণনা**

কীভাবে, কখন, কোথায়, কতটা: **slowly, well, today, here, very, always**। অনেক adverb **-ly**-তে শেষ হয়।

He runs **fast**. She sings **beautifully**. It is **very** cold.

**৬. Preposition (পদান্বয়ী অব্যয়) — অবস্থান, সময়, সম্পর্ক**

বিশেষ্য বা সর্বনামের **আগে** বসে: **in, on, at, under, with, for, to, from**।

The book is **on** the table. I go **to** school.

**৭. Conjunction (সংযোজক অব্যয়) — জোড়া লাগায়**

শব্দ বা বাক্য জুড়ে দেয়: **and, but, or, because, so, if**।

Ram **and** Shyam. I was tired, **but** I worked.

**৮. Interjection (আবেগসূচক অব্যয়) — হঠাৎ আবেগ**

**Oh! Wow! Alas! Hurray! Ouch!** — সাধারণত পরে **!** বসে।

**সংক্ষেপে মনে রাখো:** বিশেষ্যের বর্ণনা → adjective; কাজের বর্ণনা → adverb।

**good আর well:** good সবসময় বিশেষণ — একটা জিনিস বা মানুষ কেমন তা বলে (a good boy, good English)। well কাজের বর্ণনা দেয় — কাজটা কেমন করে হলো (sings well, speaks well)। তাই "ভালো" শব্দটা বাংলায় একটাই হলেও ইংরেজিতে কোথায় বসছে দেখে good বা well বাছতে হয়। একই ভাবে "ধীর গাড়ি" a slow car, কিন্তু "ধীরে চালাও" drive slowly।`,
      rules: [
        { formula: 'adjective describes a noun · adverb describes a verb (or an adjective)', note: 'জিনিস কেমন — বিশেষণ; কাজ কীভাবে — ক্রিয়া-বিশেষণ।' },
        { formula: 'preposition + noun · conjunction joins · interjection + !', note: 'preposition বিশেষ্যের আগে বসে; conjunction দুটো অংশ জোড়ে; interjection আবেগ প্রকাশ করে।' },
      ],
      examples: [
        ex('এটা একটা লাল গাড়ি।', 'This is a red car.', 'red — গাড়ি কেমন, বিশেষণ।'),
        ex('সে ধীরে হাঁটে।', 'She walks slowly.', 'slowly — কীভাবে হাঁটে, ক্রিয়া-বিশেষণ।'),
        ex('বইটা টেবিলের ওপর।', 'The book is on the table.', 'on — অবস্থান, preposition।'),
        ex('রাম আর শ্যাম বন্ধু।', 'Ram and Shyam are friends.', 'and — দুটো নাম জুড়েছে, conjunction।'),
        ex('বাহ্‌! কী সুন্দর দৃশ্য!', 'Wow! What a beautiful view!', 'Wow — আবেগ, interjection।'),
        ex('সে ভালো ইংরেজি বলে।', 'He speaks good English.', 'good — English কেমন, বিশেষণ।'),
      ],
      translate: [
        { bn: 'সে ভালো গান গায়।', en: 'She sings well.', note: 'কীভাবে গায় — ক্রিয়া-বিশেষণ well।' },
        { bn: 'আমার একটা ছোট বাড়ি আছে।', en: 'I have a small house.', note: 'small — বিশেষণ।' },
        { bn: 'বিড়ালটা খাটের নিচে।', en: 'The cat is under the bed.', note: 'নিচে = under — preposition।' },
        { bn: 'আমি ক্লান্ত ছিলাম, কিন্তু কাজ করলাম।', en: 'I was tired, but I worked.' },
      ],
      rightWrong: [
        { wrong: 'He speaks English very good.', right: 'He speaks English very well.', why: 'কীভাবে বলে — কাজের বর্ণনা, তাই adverb well; good বিশেষণ।' },
        { wrong: 'She sings beautiful.', right: 'She sings beautifully.', why: 'গাওয়ার ধরন বোঝাতে adverb — beautifully।' },
        { wrong: 'He is a slowly driver.', right: 'He is a slow driver.', why: 'driver (বিশেষ্য)-এর বর্ণনায় বিশেষণ slow।' },
      ],
      mistakes: [
        { title: 'কাজের বর্ণনায় বিশেষণ বসানো', body: '**She dances good**, **Drive careful** — ভুল। কাজ কীভাবে হচ্ছে বলতে adverb: **She dances well. Drive carefully.**' },
        { title: 'বিশেষ্যের আগে adverb বসানো', body: '**a slowly train, a quickly answer** — ভুল। বিশেষ্যের আগে বিশেষণ: **a slow train, a quick answer.**' },
      ],
      realLife: 'ইন্টারভিউয়ে প্রায়ই শোনা যায়: **"Do you speak English well?"** — উত্তর: **"Yes, I speak English well."** বা **"I speak good English."** — দুটোই ঠিক, কিন্তু **"I speak English good"** ভুল।',
      revision: [
        'Adjective = বিশেষ্যের বর্ণনা (red car, good boy)।',
        'Adverb = কাজের বর্ণনা (walks slowly, sings well); অনেকগুলো -ly দিয়ে শেষ।',
        'Preposition বিশেষ্যের আগে (on the table); conjunction জোড়ে (and, but); interjection আবেগ (Wow!)।',
        'good বিশেষণ, well ক্রিয়া-বিশেষণ।',
      ],
      items: [
        q('mcq', 1, 'pos.identify', { prompt: { en: 'This is a red car.', bn: '"red" কোন পদ?' }, options: ['adjective', 'adverb', 'verb'], answer: 0, whyWrong: [null, 'red কাজের বর্ণনা নয়, গাড়ির।', 'red কোনো কাজ নয়।'] }, 'red গাড়িটা কেমন তা জানাচ্ছে; বিশেষ্যের (car) বর্ণনা দিলে সেটা **adjective** (বিশেষণ)। যেমন: a big house (একটা বড় বাড়ি)।'),
        q('mcq', 1, 'pos.identify', { prompt: { en: 'She walks slowly.', bn: '"slowly" কোন পদ?' }, options: ['adjective', 'adverb', 'noun'], answer: 1, whyWrong: ['slowly কোনো বিশেষ্যের বর্ণনা নয়।', null, 'slowly কোনো কিছুর নাম নয়।'] }, 'slowly জানাচ্ছে সে কীভাবে হাঁটে; কাজ কীভাবে হচ্ছে তা বললে সেটা **adverb** (ক্রিয়া-বিশেষণ)। যেমন: He speaks softly. (সে আস্তে কথা বলে।)'),
        q('mcq', 1, 'pos.identify', { prompt: { en: 'Ram and Shyam are friends.', bn: '"and" কোন পদ?' }, options: ['preposition', 'conjunction', 'interjection'], answer: 1, whyWrong: ['and অবস্থান বোঝায় না।', null, 'and কোনো আবেগ প্রকাশ করে না।'] }, 'and এখানে Ram আর Shyam, দুটো নাম জুড়ছে; যে শব্দ জোড়ে সেটা **conjunction**। যেমন: tea or coffee (চা বা কফি)-তে or।'),
        q('mcq', 2, 'pos.identify', { prompt: { en: 'The cat is under the bed.', bn: '"under" কোন পদ?' }, options: ['preposition', 'adverb', 'conjunction'], answer: 0, whyWrong: [null, 'under এখানে বিশেষ্য (the bed)-এর আগে বসে অবস্থান বোঝাচ্ছে।', 'under কিছু জুড়ছে না।'] }, 'under বিছানার সঙ্গে বিড়ালের জায়গার সম্পর্ক (নিচে) দেখাচ্ছে, তাই **preposition**। যেমন: The pen is in the box. (কলমটা বাক্সে আছে।)'),
        q('mcq', 2, 'pos.identify', { prompt: { en: 'Wow! You won the prize.', bn: '"Wow" কোন পদ?' }, options: ['noun', 'interjection', 'adjective'], answer: 1, whyWrong: ['Wow কোনো কিছুর নাম নয়।', null, 'Wow কাউকে বর্ণনা করছে না।'] }, 'Wow! হঠাৎ অবাক বা খুশি হওয়ার আওয়াজ; এমন আবেগের শব্দ **interjection**। যেমন: Alas! He is gone. (হায়! সে চলে গেছে।)'),
        q('mcq', 3, 'pos.identify', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She sings beautiful.', 'She sings beautifully.', 'She beautiful sings.'], answer: 1, whyWrong: ['গাওয়ার বর্ণনায় adverb লাগবে।', null, 'শব্দক্রম ভুল, আর adverb লাগবে।'] }, 'কীভাবে গান গায়, সেটা বলতে ly-যুক্ত **beautifully** লাগে, আর এটা ক্রিয়া sings-এর পরে বসেছে। যেমন: He writes neatly. (সে পরিষ্কার করে লেখে।)'),
        q('fill', 1, 'pos.identify', { prompt: { en: 'The book is ___ the table.', bn: '"বইটা টেবিলের ওপর।"' }, accept: ['on'], options: ['on', 'and', 'very'] }, 'বইটা টেবিলের গায়ে লেগে ওপরে আছে, সেটা বোঝায় **on**। যেমন: The cup is on the shelf. (কাপটা তাকের ওপর।)'),
        q('fill', 2, 'pos.identify', { prompt: { en: 'He speaks English very ___.', bn: 'good না well?' }, accept: ['well'], options: ['good', 'well'] }, 'very-র পরের শব্দটা বলছে সে কীভাবে ইংরেজি বলে, তাই **well**; good বসে জিনিস বা মানুষের আগে। যেমন: She sings well. (সে ভালো গায়।)'),
        q('fill', 3, 'pos.identify', { prompt: { en: 'I was tired, ___ I finished the work.', bn: '"ক্লান্ত ছিলাম, কিন্তু কাজটা শেষ করলাম।"' }, accept: ['but'], options: ['but', 'and', 'or'] }, 'ক্লান্ত থাকা সত্ত্বেও কাজ শেষ, দুটো ভাব উল্টো, তাই **but** (কিন্তু)। যেমন: He is poor but happy. (সে গরিব কিন্তু সুখী।)'),
        q('error', 2, 'pos.identify', { prompt: TAP, segments: ['He is', 'a slowly', 'driver.'], wrong: 1, fix: 'a slow' }, 'driver কেমন তা বলছে, তাই adjective (বিশেষণ) **slow** লাগে; slowly বলে কাজ কীভাবে হয়। যেমন: She is a quick learner. (সে তাড়াতাড়ি শেখে।)'),
        q('error', 3, 'pos.identify', { prompt: TAP, segments: ['Please', 'drive careful', 'on this road.'], wrong: 1, fix: 'drive carefully' }, 'কীভাবে drive (চালানো) করবে, তাই careful নয়, ly-যুক্ত **carefully**। যেমন: Please speak slowly. (দয়া করে ধীরে বলুন।)'),
        q('correct', 2, 'pos.identify', { prompt: { en: 'He speaks English very good.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He speaks English very well.'] }, 'good বলা হচ্ছে speaks কাজটা নিয়ে, কিন্তু কাজের বর্ণনায় **well** লাগে। বাংলার "ভালো" দুটোই বোঝায়। যেমন: He plays very well. (সে খুব ভালো খেলে।)'),
        q('translate', 2, 'pos.identify', { prompt: { bn: 'বিড়ালটা খাটের নিচে।' }, accept: ['The cat is under the bed.'] }, 'কোনো কিছুর নিচে বোঝাতে **under** বসে, জায়গার নামের আগে: under the bed। যেমন: The ball is under the chair. (বলটা চেয়ারের নিচে।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Same word, different job', bn: 'একই শব্দ, ভিন্ন পদ' },
      minutes: 12,
      concepts: ['pos.same_word_different_job'],
      learn: 'ইংরেজিতে একই শব্দ এক বাক্যে noun, অন্য বাক্যে verb বা adjective হতে পারে। **light** — আলো (noun), জ্বালানো (verb), হালকা (adjective)। এই পাঠে শিখব শব্দের **জায়গা আর কাজ** দেখে পদ চেনা।',
      why: 'পরীক্ষায় প্রায়ই প্রশ্ন আসে: **"The word \'fast\' in this sentence is a —"**। শব্দটা মুখস্থ পদ দিয়ে চিনলে ভুল হবে — বাক্যে তার কাজ দেখতে হবে। এই অভ্যাস না থাকলে ভুল উত্তরে নম্বর কাটা যায়।',
      concept: `বাংলাতেও এমন আছে: "**ভালো** ছেলে" (বিশেষণ), "সবার **ভালো** চাই" (বিশেষ্য)।

ইংরেজিতে এটা আরও বেশি: **work, book, light, fast, water, round, back** — এরা বাক্য অনুযায়ী পদ বদলায়। তাই প্রশ্ন সবসময় একটাই: **এই বাক্যে শব্দটা কী কাজ করছে?**`,
      explain: `**শব্দের কাজ দেখার কৌশল:**

| প্রশ্ন | তাহলে |
|---|---|
| আগে a / an / the / my বসে? জিনিসের নাম? | **noun** |
| কর্তার পরে বসে কাজ বোঝায়? সময় বদলালে বদলায়? | **verb** |
| বিশেষ্যের আগে বসে, বা is/are-এর পরে বর্ণনা দেয়? | **adjective** |
| কাজটা কীভাবে / কখন হলো বলে? | **adverb** |

**উদাহরণ:**

| শব্দ | বাক্য | পদ |
|---|---|---|
| **light** | Switch on the **light**. | noun (আলো) |
| | Please **light** the lamp. | verb (জ্বালাও) |
| | This bag is **light**. | adjective (হালকা) |
| **fast** | He is a **fast** runner. | adjective |
| | He runs **fast**. | adverb |
| | Muslims **fast** in Ramzan. | verb (উপবাস করা) |
| **book** | I read a **book**. | noun |
| | **Book** a ticket. | verb (বুক করা) |
| **work** | My **work** is hard. | noun |
| | I **work** in an office. | verb |

একটা শব্দের পদ কখনো "মুখস্থ" কোরো না — সবসময় বাক্যটা পড়ে বিচার করো।

**পরীক্ষায় কী করবে:** প্রশ্নে যে শব্দটার পদ জানতে চাওয়া হয়েছে, তার ঠিক আগের আর পরের শব্দ দেখো। আগে the বা my থাকলে সেটা প্রায় নিশ্চিতভাবে বিশেষ্য। আগে কর্তা (I, he, they) থাকলে সাধারণত ক্রিয়া। পরে একটা বিশেষ্য থাকলে সাধারণত বিশেষণ। এই ছোট পরীক্ষাটা কয়েক সেকেন্ডে করা যায়।`,
      rules: [
        { formula: 'Part of speech = the job in THIS sentence', note: 'শব্দের পদ ঠিক হয় বাক্যে তার কাজ দেখে, শব্দ দেখে নয়।' },
        { formula: 'a/the + word → noun · subject + word → verb · word + noun → adjective', note: 'আগে-পরে কী আছে দেখে পদ আন্দাজ করো।' },
      ],
      examples: [
        ex('আলোটা জ্বালাও।', 'Switch on the light.', 'light — বিশেষ্য (আলো)।'),
        ex('প্রদীপটা জ্বালাও।', 'Please light the lamp.', 'light — ক্রিয়া (জ্বালানো)।'),
        ex('ব্যাগটা হালকা।', 'The bag is light.', 'light — বিশেষণ (হালকা)।'),
        ex('সে দ্রুত দৌড়ায়।', 'He runs fast.', 'fast — ক্রিয়া-বিশেষণ।'),
        ex('সে একজন দ্রুত দৌড়বিদ।', 'He is a fast runner.', 'fast — বিশেষণ।'),
        ex('একটা টিকিট বুক করো।', 'Book a ticket.', 'Book — ক্রিয়া।'),
      ],
      translate: [
        { bn: 'আমি একটা অফিসে কাজ করি।', en: 'I work in an office.', note: 'work — ক্রিয়া।' },
        { bn: 'আমার কাজ কঠিন।', en: 'My work is hard.', note: 'work — বিশেষ্য।' },
        { bn: 'গাছগুলোতে জল দাও।', en: 'Water the plants.', note: 'Water — এখানে ক্রিয়া (জল দেওয়া)।' },
        { bn: 'আমাকে জল দাও।', en: 'Give me water.', note: 'water — এখানে বিশেষ্য।' },
      ],
      rightWrong: [
        { wrong: 'He runs fastly.', right: 'He runs fast.', why: 'fast নিজেই adverb হয় — fastly বলে কোনো শব্দ নেই।' },
        { wrong: 'He works hardly.', right: 'He works hard.', why: 'hard নিজেই adverb (পরিশ্রম করে); hardly মানে "প্রায় না"।' },
        { wrong: 'Please booking a ticket.', right: 'Please book a ticket.', why: 'এখানে book ক্রিয়া — অনুরোধে মূল রূপ book।' },
      ],
      mistakes: [
        { title: 'শব্দের পদ মুখস্থ করা', body: '"fast মানে adjective" — এভাবে মুখস্থ করলে ভুল হবে। **He runs fast**-এ fast adverb। প্রতিবার বাক্যে কাজ দেখো।' },
        { title: '-ly জুড়ে ভুল adverb বানানো', body: '**fast, hard, late, early** নিজেরাই adverb: **runs fast, works hard, came late**। **fastly** শব্দ নেই, আর **hardly / lately**-র মানে আলাদা।' },
      ],
      realLife: 'রেল স্টেশনে: **"Book a ticket online."** (book ক্রিয়া), **"Show me the booking."** দোকানে: **"This bag is very light."** — একই শব্দ রোজ আলাদা কাজে শোনা যায়।',
      revision: [
        'একই শব্দ বাক্য অনুযায়ী ভিন্ন পদ হতে পারে: light, fast, book, work, water।',
        'a/the-এর পরে → সাধারণত বিশেষ্য; কর্তার পরে কাজ → ক্রিয়া; বিশেষ্যের আগে বর্ণনা → বিশেষণ।',
        'fast, hard নিজেরাই adverb — fastly বলে শব্দ নেই, hardly মানে "প্রায় না"।',
      ],
      items: [
        q('mcq', 1, 'pos.same_word_different_job', { prompt: { en: 'Switch on the light.', bn: '"light" কোন পদ?' }, options: ['noun', 'verb', 'adjective'], answer: 0, whyWrong: [null, 'এখানে light কোনো কাজ নয়।', 'এখানে light কোনো কিছুর বর্ণনা নয়।'] }, 'Switch on the light-এ the-র পরে light একটা জিনিস (আলো বা বাতি), তাই **noun**। যেমন: Close the door. (দরজা বন্ধ করো।) এখানে door noun।'),
        q('mcq', 1, 'pos.same_word_different_job', { prompt: { en: 'Please light the lamp.', bn: '"light" কোন পদ?' }, options: ['noun', 'verb', 'adjective'], answer: 1, whyWrong: ['এখানে light নাম নয় — জ্বালানোর কাজ।', null, 'এখানে light বর্ণনা নয়।'] }, 'Please-এর পরে কী করতে হবে বলা হচ্ছে: light মানে জ্বালাও, তাই **verb**। যেমন: Please fan me. (আমাকে হাওয়া করো।) এখানে fan verb।'),
        q('mcq', 2, 'pos.same_word_different_job', { prompt: { en: 'This bag is light.', bn: '"light" কোন পদ?' }, options: ['noun', 'verb', 'adjective'], answer: 2, whyWrong: ['এখানে light আলো নয়।', 'এখানে light কোনো কাজ নয়।', null] }, 'is-এর পরে light ব্যাগটা কেমন (হালকা) তা বলছে, তাই **adjective** (বিশেষণ)। যেমন: The box is heavy. (বাক্সটা ভারী।)'),
        q('mcq', 2, 'pos.same_word_different_job', { prompt: { en: 'He runs fast.', bn: '"fast" কোন পদ?' }, options: ['adjective', 'adverb', 'noun'], answer: 1, whyWrong: ['fast এখানে কোনো বিশেষ্যের বর্ণনা নয়।', null, 'fast এখানে নাম নয়।'] }, 'fast বলছে সে কীভাবে দৌড়ায়, তাই **adverb**; এতে ly লাগে না। যেমন: He works hard. (সে খুব খাটে।) এখানে hard adverb।'),
        q('mcq', 3, 'pos.same_word_different_job', { prompt: { en: 'He is a fast runner.', bn: '"fast" কোন পদ?' }, options: ['adjective', 'adverb', 'verb'], answer: 0, whyWrong: [null, 'fast এখানে runner (বিশেষ্য)-এর বর্ণনা, কাজের নয়।', 'fast এখানে উপবাস করা নয়।'] }, 'fast বসেছে runner (দৌড়বিদ)-এর আগে, সে কেমন তা বলছে, তাই **adjective**। যেমন: a fast train (একটা দ্রুতগামী ট্রেন)।'),
        q('mcq', 3, 'pos.same_word_different_job', { prompt: { bn: 'কোন বাক্যে "work" ক্রিয়া?' }, options: ['My work is hard.', 'I work in a bank.', 'This is good work.'], answer: 1, whyWrong: ['My-এর পরে work — বিশেষ্য।', null, 'good-এর পরে work — বিশেষ্য।'] }, 'I-এর ঠিক পরে **work** বলছে আমি কী করি, তাই ক্রিয়া; my বা good-এর পরে work জিনিস বা বিষয়। যেমন: They work at night. (তারা রাতে কাজ করে।)'),
        q('fill', 1, 'pos.same_word_different_job', { prompt: { en: 'He works ___.', bn: '"সে পরিশ্রম করে।" — hard না hardly?' }, accept: ['hard'], options: ['hard', 'hardly'] }, 'পরিশ্রম করে = works hard; hardly মানে "প্রায় না"।'),
        q('fill', 2, 'pos.same_word_different_job', { prompt: { en: 'Please ___ a ticket for me.', bn: '"আমার জন্য একটা টিকিট বুক করো।"' }, accept: ['book'], options: ['book', 'booking', 'books'] }, 'Please দিয়ে অনুরোধে ক্রিয়ার মূল রূপ বসে; book এখানে "আগাম কেটে রাখা" কাজ। যেমন: Please call a taxi. (একটা ট্যাক্সি ডাকো।)'),
        q('error', 2, 'pos.same_word_different_job', { prompt: TAP, segments: ['The train', 'runs', 'fastly.'], wrong: 2, fix: 'fast.' }, '**fast** নিজেই "দ্রুতভাবে" বোঝায়, তাই ly লাগে না; fastly বলা ভুল। যেমন: Do not drive fast. (জোরে চালিও না।)'),
        q('error', 3, 'pos.same_word_different_job', { prompt: TAP, segments: ['She studies', 'hardly', 'for the exam.'], wrong: 1, fix: 'hard' }, 'পরিশ্রম করে পড়ে = studies hard; hardly মানে "প্রায় না"।'),
        q('correct', 2, 'pos.same_word_different_job', { prompt: { en: 'He runs fastly.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He runs fast.'] }, 'slow থেকে slowly হলেও **fast** বদলায় না, কাজের বর্ণনাতেও fast-ই থাকে। যেমন: The horse ran fast. (ঘোড়াটা জোরে দৌড়াল।)'),
        q('translate', 1, 'pos.same_word_different_job', { prompt: { bn: 'গাছগুলোতে জল দাও।' }, accept: ['Water the plants.', 'Water the trees.', 'Please water the plants.'] }, '**water** মানে জল, আবার "জল দেওয়া" কাজও; আদেশে ক্রিয়া দিয়েই বাক্য শুরু হয়। যেমন: Milk the cow. (গরুটার দুধ দোয়াও।)'),
        q('translate', 3, 'pos.same_word_different_job', { prompt: { bn: 'ব্যাগটা হালকা।' }, accept: ['The bag is light.', 'This bag is light.'] }, 'হালকা হলো **light**; ব্যাগ কেমন তা বলতে The bag-এর পরে is লাগে, বাংলার মতো বাদ যায় না। যেমন: The tea is hot. (চা-টা গরম।)'),
      ],
    }),
  ],
};
