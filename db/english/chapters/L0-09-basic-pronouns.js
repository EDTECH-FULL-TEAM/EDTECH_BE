'use strict';

/**
 * L0-09 Basic Pronouns. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: choosing he / she / it for the Bengali "se" (no gender in Bengali), subject vs object forms (I/me, he/him …),
 * possessive adjectives vs possessive pronouns (my/mine, your/yours). Reflexive, relative, "between you and me"
 * traps → L1/L3.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L0-09-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L0-09',
  level: 0,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বাংলার "সে / তিনি" ইংরেজিতে he, she না it; কর্তা আর কর্মের রূপ (I / me, he / him, they / them); সম্বন্ধের রূপ (my / mine, your / yours); আর person ও number: কে বলছে, কতজন।',
    en: 'He, she or it for the Bengali "se"; subject and object forms; possessive forms; person and number.',
  },
  prerequisites: ['L0-08'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'He, she or it for "se"', bn: '"সে"-র জন্য he, she না it' },
      minutes: 12,
      concepts: ['pronoun.he_she_it'],
      learn: 'বাংলায় "সে", "তিনি", "ও" — ছেলে, মেয়ে, সবার জন্য একই শব্দ। ইংরেজিতে তিনটে আলাদা: ছেলে বা পুরুষ হলে **he**, মেয়ে বা মহিলা হলে **she**, আর জিনিস বা প্রাণী হলে **it**। এই পাঠে এই বাছাইটা অভ্যাস করব।',
      why: 'বাংলায় সর্বনামে লিঙ্গভেদ নেই, তাই বাঙালিরা কথা বলতে গিয়ে প্রায়ই **he** আর **she** গুলিয়ে ফেলে — "My mother, he is a teacher"। লেখায় আর ইন্টারভিউয়ে এই ভুল খুব চোখে পড়ে, আর শ্রোতা বিভ্রান্ত হয়।',
      concept: `বাংলা: "আমার মা শিক্ষক। **তিনি** স্কুলে পড়ান।" — "তিনি" ছেলে-মেয়ে দুজনের জন্যই।
ইংরেজি: "My mother is a teacher. **She** teaches in a school." — মহিলা, তাই **she**।

বাংলায় "সে" আর "তিনি" তফাত সম্মানের; ইংরেজিতে সম্মানের তফাত নেই, কিন্তু **লিঙ্গের** তফাত আছে। তাই অনুবাদ করার আগে ভাবো — মানুষটা ছেলে না মেয়ে, নাকি এটা কোনো জিনিস?`,
      explain: `**তিনটে বাছাই:**

| কার কথা | সর্বনাম | উদাহরণ |
|---|---|---|
| ছেলে / পুরুষ | **he** | my father, my brother, Rahul, the boy |
| মেয়ে / মহিলা | **she** | my mother, my sister, Rina, the girl |
| জিনিস, প্রাণী, জায়গা, ভাব | **it** | the book, the dog, Kolkata, the weather |

**বহুবচনে সবার জন্য একটাই:** **they** — ছেলে, মেয়ে, জিনিস সব।
My parents are teachers. **They** live in Howrah. The books are old. **They** are torn.

**সম্মানের "তিনি / আপনি":** ইংরেজিতে আলাদা শব্দ নেই — তিনি = he / she, আপনি = you। সম্মান বোঝাতে ভদ্র শব্দ বসাও: Sir, Madam, please।

**it-এর আরও কাজ:** সময়, আবহাওয়া, দূরত্ব বলতে it: **It** is raining. **It** is ten o'clock. **It** is far from here.

**শিশু বা পোষা প্রাণী:** লিঙ্গ জানা থাকলে he / she বলা যায় (my dog — he)।

**সবচেয়ে বড় কৌশল:** অনুবাদের সময় "সে" দেখলেই থেমে যাও, আর আগের বাক্যটা দেখো — কার কথা হচ্ছে? তারপর he, she বা it বাছো। কথা বলার সময় প্রথম কয়েক সপ্তাহ সচেতনভাবে এটা করো, তারপর অভ্যাস হয়ে যাবে।`,
      rules: [
        { formula: 'male → he · female → she · thing / animal → it · many → they', note: 'বাংলার "সে / তিনি" — ছেলে হলে he, মেয়ে হলে she, জিনিস হলে it।' },
        { formula: 'it for time, weather, distance', note: 'সময়, আবহাওয়া, দূরত্ব বলতে it: It is raining।' },
      ],
      examples: [
        ex('আমার মা শিক্ষক। তিনি স্কুলে পড়ান।', 'My mother is a teacher. She teaches in a school.', 'মা — she।'),
        ex('রাহুল আমার বন্ধু। সে হাওড়ায় থাকে।', 'Rahul is my friend. He lives in Howrah.', 'রাহুল — he।'),
        ex('বইটা পুরোনো। এটা ছেঁড়া।', 'The book is old. It is torn.', 'জিনিস — it।'),
        ex('আমার বাবা-মা গ্রামে থাকেন। তাঁরা চাষ করেন।', 'My parents live in a village. They are farmers.', 'অনেকে — they।'),
        ex('বৃষ্টি পড়ছে।', 'It is raining.', 'আবহাওয়া — it।'),
        ex('দশটা বাজে।', 'It is ten o\'clock.', 'সময় — it।'),
      ],
      translate: [
        { bn: 'আমার বোন নার্স। সে হাসপাতালে কাজ করে।', en: 'My sister is a nurse. She works in a hospital.', note: 'বোন — she।' },
        { bn: 'আমার দাদা পুলিশ। সে থানায় কাজ করে।', en: 'My brother is a policeman. He works at the police station.' },
        { bn: 'কুকুরটা ছোট। এটা খুব মিষ্টি।', en: 'The dog is small. It is very cute.' },
        { bn: 'খুব গরম লাগছে।', en: 'It is very hot.', note: 'আবহাওয়া — it।' },
      ],
      rightWrong: [
        { wrong: 'My mother is a teacher. He teaches English.', right: 'My mother is a teacher. She teaches English.', why: 'মা মহিলা — she।' },
        { wrong: 'I bought a phone. She is very good.', right: 'I bought a phone. It is very good.', why: 'ফোন জিনিস — it।' },
        { wrong: 'Is raining now.', right: 'It is raining now.', why: 'আবহাওয়া বলতে it লাগবে — কর্তা বাদ দেওয়া যায় না।' },
      ],
      mistakes: [
        { title: 'he আর she গুলিয়ে ফেলা', body: 'বাংলায় "সে" একটাই, তাই **"My sister, he is…"** বলে ফেলা হয়। প্রতিবার ভাবো — মানুষটা মেয়ে, তাই **she**।' },
        { title: 'আবহাওয়া / সময়ে it বাদ দেওয়া', body: 'বাংলায় "বৃষ্টি পড়ছে", "দশটা বাজে" — কোনো কর্তা নেই। ইংরেজিতে কর্তা চাই: **It is raining. It is ten o\'clock.**' },
      ],
      realLife: 'পরিবারের পরিচয় দাও: **"My father is a farmer. He grows rice. My mother is a homemaker. She cooks very well. My sister is a student. She studies in class ten."** — প্রতিটা he / she ঠিক জায়গায়।',
      revision: [
        'ছেলে → he, মেয়ে → she, জিনিস / প্রাণী → it, অনেকে → they।',
        'বাংলার "তিনি / আপনি" — সম্মানের আলাদা শব্দ ইংরেজিতে নেই।',
        'সময়, আবহাওয়া, দূরত্ব — it দিয়ে বাক্য: It is raining।',
      ],
      items: [
        q('mcq', 1, 'pronoun.he_she_it', { prompt: { en: 'My mother is a doctor. ___ works in Siliguri.', bn: 'ঠিক সর্বনাম বাছো।' }, options: ['He', 'She', 'It'], answer: 1, whyWrong: ['মা মহিলা — he নয়।', null, 'মানুষের জন্য it নয়।'] }, 'আগে **My mother** বলা হয়েছে, মা মহিলা, তাই **She**; বাংলার "সে" দেখে গুলিয়ো না। যেমন: My sister is here. She is tired. (সে ক্লান্ত।)'),
        q('mcq', 1, 'pronoun.he_she_it', { prompt: { en: 'The book is new. ___ is red.', bn: 'ঠিক সর্বনাম বাছো।' }, options: ['He', 'She', 'It'], answer: 2, whyWrong: ['বই জিনিস — he নয়।', 'বই জিনিস — she নয়।', null] }, '**book** একটা জিনিস, মানুষ নয়, তাই তার বদলে **It** বসে। যেমন: This fan is old. It is noisy. (এটা খুব আওয়াজ করে।)'),
        q('mcq', 1, 'pronoun.he_she_it', { prompt: { en: 'Rahul is my cousin. ___ is ten.', bn: 'ঠিক সর্বনাম বাছো।' }, options: ['He', 'She', 'They'], answer: 0, whyWrong: [null, 'রাহুল ছেলে — she নয়।', 'একজন — they নয়।'] }, '**Rahul** একজন ছেলে, তাই তার নামের বদলে **He**। যেমন: Amit is my friend. He is kind. (সে দয়ালু।)'),
        q('mcq', 2, 'pronoun.he_she_it', { prompt: { en: 'My uncle and aunt live in Delhi. ___ are doctors.', bn: 'ঠিক সর্বনাম বাছো।' }, options: ['He', 'She', 'They'], answer: 2, whyWrong: ['দুজন — he নয়।', 'দুজন — she নয়।', null] }, '**uncle and aunt** মিলে দুজন, সামনে are-ও আছে, তাই **They**। যেমন: Ravi and Mita are here. They are hungry. (ওদের খিদে পেয়েছে।)'),
        q('mcq', 2, 'pronoun.he_she_it', { prompt: { bn: '"বৃষ্টি পড়ছে।" — ঠিক ইংরেজি কোনটি?' }, options: ['Is raining.', 'It is raining.', 'Rain is falling it.'], answer: 1, whyWrong: ['কর্তা নেই — it লাগবে।', null, 'শব্দক্রম ভুল।'] }, 'ইংরেজিতে কর্তা (কাজটা যে করে) ছাড়া বাক্য হয় না; আবহাওয়ার কথায় **It** বসে। যেমন: It is very hot. (খুব গরম।)'),
        q('mcq', 3, 'pronoun.he_she_it', { prompt: { bn: 'কোন লেখাটি পুরোপুরি ঠিক?' }, options: ['My sister has a cat. She loves it.', 'My sister has a cat. He loves it.', 'My sister has a cat. She loves she.'], answer: 0, whyWrong: [null, 'বোন — she, he নয়।', 'বিড়াল — it।'] }, '**sister** মহিলা, তাই She; **cat** প্রাণী, ছেলে না মেয়ে বলা নেই, তাই **it** চলে। যেমন: I have a bird. It sings. (ওটা গান গায়।)'),
        q('fill', 1, 'pronoun.he_she_it', { prompt: { en: 'My father is a farmer. ___ grows rice.', bn: 'ঠিক সর্বনাম বসাও।' }, accept: ['He'], options: ['He', 'She', 'It'] }, '**father** মানে বাবা, পুরুষ, তাই তাঁর বদলে **He**। যেমন: My brother is a driver. He drives a bus. (সে বাস চালায়।)'),
        q('fill', 2, 'pronoun.he_she_it', { prompt: { en: '___ is very cold today.', bn: '"আজ খুব ঠান্ডা।"' }, accept: ['It'], options: ['It', 'He', 'This'] }, 'আজ ঠান্ডা, এটা আবহাওয়ার কথা; এমন বাক্য **It** দিয়ে শুরু হয়। যেমন: It is cloudy today. (আজ মেঘলা।)'),
        q('error', 2, 'pronoun.he_she_it', { prompt: TAP, segments: ['My aunt is a nurse.', 'He works', 'at night.'], wrong: 1, fix: 'She works' }, '**aunt** একজন মহিলা, তাই He নয়, **She works**। যেমন: My grandmother is old. She walks slowly. (তিনি ধীরে হাঁটেন।)'),
        q('error', 3, 'pronoun.he_she_it', { prompt: TAP, segments: ['I bought a new bag.', 'She is', 'very strong.'], wrong: 1, fix: 'It is' }, '**bag** একটা জিনিস, তাই She নয়, **It is**। যেমন: I have a new phone. It is black. (ওটা কালো।)'),
        q('correct', 2, 'pronoun.he_she_it', { prompt: { en: 'My sister is a student. He studies in class ten.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My sister is a student. She studies in class ten.', 'My sister is a student. She studies in class 10.'] }, '**sister** মানে বোন, মেয়ে, তাই **She**; বাংলায় সবার জন্য "সে" বলে He-She গুলিয়ে যায়। যেমন: My mother is busy. She is cooking. (তিনি রাঁধছেন।)'),
        q('translate', 2, 'pronoun.he_she_it', { prompt: { bn: 'আমার মা শিক্ষক। তিনি ইংরেজি পড়ান।' }, accept: ['My mother is a teacher. She teaches English.'] }, 'মা মহিলা, তাই দ্বিতীয় বাক্যে **She**; একজন বলে teach-এ es বসে **teaches**। যেমন: My aunt is a singer. She sings well. (তিনি ভালো গান।)'),
        q('translate', 3, 'pronoun.he_she_it', { prompt: { bn: 'দশটা বাজে।' }, accept: ['It is ten o\'clock.', 'It is ten.', 'It is 10 o\'clock.'] }, 'সময় বলতে ইংরেজিতে **It is** দিয়ে শুরু করতে হয়, যদিও বাংলায় কোনো কর্তা নেই। যেমন: It is five o\'clock. (পাঁচটা বাজে।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'I / me, he / him: subject and object forms', bn: 'কর্তা আর কর্মের রূপ: I / me, he / him' },
      minutes: 15,
      concepts: ['pronoun.subject_object'],
      learn: 'একই মানুষের জন্য দুটো রূপ: কাজটা **যে করে** (কর্তা) — **I, he, she, we, they**; কাজটা **যার ওপর হয়** (কর্ম) — **me, him, her, us, them**। এই পাঠে শিখব কোথায় কোনটা বসবে।',
      why: 'বাংলায় "আমি" থেকে "আমাকে", "সে" থেকে "তাকে" — বিভক্তি জুড়ে কাজ হয়। ইংরেজিতে শব্দটাই বদলে যায়। **"Him is my friend", "Give it to I", "Me and Rahul went"** — এমন ভুল কথায় খুব শোনা যায়, আর পরীক্ষার error spotting-এ নিয়মিত আসে।',
      concept: `বাংলা: "**আমি** রাহুলকে দেখলাম। রাহুল **আমাকে** দেখল।"
ইংরেজি: "**I** saw Rahul. Rahul saw **me**."

বাংলার "-কে" বা "-রে" (আমাকে, তাকে, তাদের) যেখানে, ইংরেজিতে সেখানে কর্মের রূপ: me, him, them।`,
      explain: `**টেবিলটা মুখস্থ রাখো:**

| কর্তা (কে করে) | কর্ম (কাকে) | বাংলা |
|---|---|---|
| **I** | **me** | আমি / আমাকে |
| **we** | **us** | আমরা / আমাদের |
| **you** | **you** | তুমি / তোমাকে |
| **he** | **him** | সে / তাকে (ছেলে) |
| **she** | **her** | সে / তাকে (মেয়ে) |
| **it** | **it** | এটা / এটাকে |
| **they** | **them** | তারা / তাদের |

**কোথায় কর্মের রূপ বসে:**
1. **ক্রিয়ার পরে:** She called **me**. I know **him**.
2. **preposition-এর পরে:** Give it **to me**. Come **with us**. This is **for her**.

**ক্রিয়ার আগে কর্তার রূপ:** **He** is my friend. (✗ Him is my friend)

**দুজন মিলে হলেও একই নিয়ম:** একজনকে বাদ দিয়ে পরীক্ষা করো —
- Rahul and **I** went to the market. (I went ✓ — me went ✗)
- She invited Rahul and **me**. (She invited me ✓)

**ভদ্রতার নিয়ম:** নিজেকে শেষে রাখো — **Rahul and I**, "I and Rahul" নয়।

**কৌশল — বাংলায় "-কে" খোঁজো:** অনুবাদের সময় বাংলা বাক্যে "আমাকে, তোমাকে, তাকে, আমাদের (কর্ম), তাদের (কর্ম)" দেখলে বুঝবে এটা কর্মের রূপ — me, you, him / her, us, them। আর "আমি, সে, তারা" দেখলে কর্তার রূপ। তবে মনে রাখো, বাংলায় "আমাদের" দুই অর্থে — "আমাদের বাড়ি" (our) আর "আমাদের ডাকল" (us)। তাই প্রতিবার মানে দেখে বিচার করো।`,
      rules: [
        { formula: 'before verb: I, we, he, she, they · after verb / preposition: me, us, him, her, them', note: 'ক্রিয়ার আগে কর্তার রূপ, ক্রিয়া বা preposition-এর পরে কর্মের রূপ।' },
        { formula: 'X and I (subject) · X and me (object)', note: 'দুজন হলে একজনকে বাদ দিয়ে পরীক্ষা করো; নিজেকে শেষে রাখো।' },
      ],
      examples: [
        ex('আমি তাকে চিনি।', 'I know him.', 'I কর্তা, him কর্ম।'),
        ex('সে আমাকে ডাকল।', 'She called me.', 'ক্রিয়ার পরে me।'),
        ex('এটা আমাকে দাও।', 'Give it to me.', 'to-র পরে me।'),
        ex('আমাদের সঙ্গে এসো।', 'Come with us.', 'with-এর পরে us।'),
        ex('রাহুল আর আমি বাজারে গেলাম।', 'Rahul and I went to the market.', 'কর্তা — I; নিজে শেষে।'),
        ex('শিক্ষক আমাদের সবার প্রশংসা করলেন।', 'The teacher praised all of us.', 'of-এর পরে us।'),
      ],
      translate: [
        { bn: 'আমি তাদের সাহায্য করি।', en: 'I help them.', note: 'তাদের (কর্ম) = them।' },
        { bn: 'সে আমাদের চেনে।', en: 'He knows us.' },
        { bn: 'এই চিঠিটা তার (মেয়ে) জন্য।', en: 'This letter is for her.', note: 'for-এর পরে her।' },
        { bn: 'মৌ আর আমি বন্ধু।', en: 'Mou and I are friends.' },
      ],
      rightWrong: [
        { wrong: 'Him is my brother.', right: 'He is my brother.', why: 'ক্রিয়ার আগে কর্তার রূপ — He।' },
        { wrong: 'Please give the book to I.', right: 'Please give the book to me.', why: 'to-র পরে কর্মের রূপ — me।' },
        { wrong: 'Me and Rahul went to Digha.', right: 'Rahul and I went to Digha.', why: 'কর্তা — I; আর নিজেকে শেষে রাখো।' },
      ],
      mistakes: [
        { title: 'preposition-এর পরে কর্তার রূপ', body: '**for I, with he, to they** — ভুল। preposition-এর পরে সবসময় কর্মের রূপ: **for me, with him, to them**।' },
        { title: '"Me and him went" — কথ্য ভুল', body: 'কথ্য ভাষার এই ধাঁচ লেখায় ভুল। একজন একজন করে পরীক্ষা করো: "me went" ✗ — তাই **He and I went.**' },
      ],
      realLife: 'অফিসে: **"Can you help me?"**, **"Please send it to us."**, **"I will call him."** ফর্মে: **"My wife and I are applying."** — কর্তা-কর্মের রূপ ঠিক থাকলে কথা পরিষ্কার।',
      revision: [
        'কর্তা: I, we, you, he, she, it, they।',
        'কর্ম: me, us, you, him, her, it, them।',
        'ক্রিয়া বা preposition-এর পরে কর্মের রূপ (to me, with him)।',
        'দুজন হলে একজনকে বাদ দিয়ে পরীক্ষা করো; নিজেকে শেষে রাখো (Rahul and I)।',
      ],
      items: [
        q('mcq', 1, 'pronoun.subject_object', { prompt: { en: 'She called ___ yesterday.', bn: 'ঠিকটা বাছো।' }, options: ['I', 'me', 'my'], answer: 1, whyWrong: ['ক্রিয়ার পরে কর্তার রূপ বসে না।', null, 'my সম্বন্ধের রূপ — "আমার"।'] }, 'called (ডাকল) কাজটা যার ওপর পড়ল সে হলো কর্ম, তাই I নয়, **me**। যেমন: He saw me. (সে আমাকে দেখল।)'),
        q('mcq', 1, 'pronoun.subject_object', { prompt: { en: '___ is my best friend.', bn: 'ঠিকটা বাছো।' }, options: ['Him', 'He', 'His'], answer: 1, whyWrong: ['ক্রিয়ার আগে কর্মের রূপ বসে না।', null, 'His মানে "তার" — কর্তা নয়।'] }, 'ফাঁকা জায়গাটা is-এর আগে, মানে এটাই কর্তা (যার কথা বলা হচ্ছে), তাই **He**। যেমন: She is my teacher. (তিনি আমার শিক্ষক।)'),
        q('mcq', 2, 'pronoun.subject_object', { prompt: { en: 'Come with ___.', bn: '"আমাদের সঙ্গে এসো।"' }, options: ['we', 'us', 'our'], answer: 1, whyWrong: ['preposition-এর পরে we বসে না।', null, 'our মানে "আমাদের (জিনিস)"।'] }, '**with**-এর মতো সম্পর্ক বোঝানো শব্দের পরে we নয়, **us** বসে। যেমন: Sit with me. (আমার সঙ্গে বোসো।)'),
        q('mcq', 2, 'pronoun.subject_object', { prompt: { en: 'This gift is for ___.', bn: '"এই উপহারটা তার (মেয়ে) জন্য।"' }, options: ['she', 'her', 'hers'], answer: 1, whyWrong: ['for-এর পরে she বসে না।', null, 'hers মানে "তার নিজের" — এখানে নয়।'] }, '**for**-এর পরে she নয়, **her** বসে। যেমন: I bought it for him. (আমি এটা তার জন্য কিনেছি।)'),
        q('mcq', 3, 'pronoun.subject_object', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Me and Rina are sisters.', 'Rina and I are sisters.', 'Rina and me are sisters.'], answer: 1, whyWrong: ['কর্তা — me নয়, I; আর নিজেকে শেষে।', null, 'কর্তা — me নয়, I।'] }, 'দুজনেই কর্তা, তাই me নয়, **I**; ভদ্রতা করে নিজেকে সাধারণত পরে বলা হয়। যেমন: Amit and I are friends. (অমিত আর আমি বন্ধু।)'),
        q('mcq', 3, 'pronoun.subject_object', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The teacher praised Rahul and I.', 'The teacher praised Rahul and me.', 'The teacher praised I and Rahul.'], answer: 1, whyWrong: ['praised-এর পরে কর্ম — me।', null, 'কর্মের রূপ me, আর নিজেকে শেষে।'] }, 'praised (প্রশংসা করলেন) কাজটা রাহুল আর আমার ওপর পড়েছে, তাই **Rahul and me**। যেমন: He called Mita and me. (সে মিতা আর আমাকে ডাকল।)'),
        q('fill', 1, 'pronoun.subject_object', { prompt: { en: 'Please give it to ___.', bn: '"এটা আমাকে দাও।"' }, accept: ['me'], options: ['me', 'I', 'my'] }, '"আমাকে" বোঝাচ্ছে, আর **to**-র পরে I নয়, **me** বসে। যেমন: Talk to me. (আমার সঙ্গে কথা বলো।)'),
        q('fill', 2, 'pronoun.subject_object', { prompt: { en: 'I help ___ every day.', bn: '"আমি রোজ তাদের সাহায্য করি।"' }, accept: ['them'], options: ['them', 'they', 'their'] }, 'help কাজটা "তাদের" ওপর পড়ছে, তাই they নয়, **them**। যেমন: I know them well. (আমি তাদের ভালো করে চিনি।)'),
        q('error', 2, 'pronoun.subject_object', { prompt: TAP, segments: ['Him', 'works in', 'a bank.'], wrong: 0, fix: 'He' }, 'বাক্যের শুরুতে যে কাজ করছে সে কর্তা, তাই Him নয়, **He**। যেমন: He lives in Asansol. (সে আসানসোলে থাকে।)'),
        q('error', 3, 'pronoun.subject_object', { prompt: TAP, segments: ['There is', 'a letter', 'for you and I.'], wrong: 2, fix: 'for you and me.' }, '**for**-এর পরে I বসে না, you থাকলেও **me** হবে। যেমন: This is between you and me. (কথাটা তোমার আর আমার মধ্যে।)'),
        q('correct', 2, 'pronoun.subject_object', { prompt: { en: 'Me and Rahul went to Digha.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Rahul and I went to Digha.'] }, 'যাওয়ার কাজটা দুজনে করেছে, মানে কর্তা, তাই Me নয়, **Rahul and I**। যেমন: Mita and I study together. (আমরা একসঙ্গে পড়ি।)'),
        q('translate', 1, 'pronoun.subject_object', { prompt: { bn: 'আমি তাকে (ছেলে) চিনি।' }, accept: ['I know him.'] }, 'চেনার কাজটা ছেলেটির ওপর পড়ছে, তাই he নয়, **him**। যেমন: We like him. (আমরা তাকে পছন্দ করি।)'),
        q('translate', 3, 'pronoun.subject_object', { prompt: { bn: 'সে (মেয়ে) আমাদের সঙ্গে আসবে।' }, accept: ['She will come with us.'] }, 'মেয়েটি কর্তা, তাই She; **with**-এর পরে we নয়, **us**। যেমন: He will go with them. (সে ওদের সঙ্গে যাবে।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'My / mine: possessive forms', bn: 'সম্বন্ধের রূপ: my / mine' },
      minutes: 12,
      concepts: ['pronoun.possessive'],
      learn: '"আমার" বোঝাতে ইংরেজিতে দুটো রূপ: বিশেষ্যের **আগে** — **my** book; একা, বিশেষ্য ছাড়া — the book is **mine**। এই পাঠে শিখব **my / mine, your / yours, his, her / hers, our / ours, their / theirs** — আর its বনাম it\'s।',
      why: '**"This book is my"**, **"Yours sincerely"-তে yours\'**, **"The dog wagged it\'s tail"** — সম্বন্ধের রূপে এমন ভুল চিঠি আর আবেদনপত্রে খুব হয়। পরীক্ষায় its / it\'s আর your / you\'re প্রায়ই error spotting-এ আসে।',
      concept: `বাংলায় "আমার বই", "বইটা আমার" — দুই জায়গাতেই "আমার"।
ইংরেজিতে: "**my** book" (আগে বিশেষ্য আছে), কিন্তু "the book is **mine**" (পরে কোনো বিশেষ্য নেই)।

অর্থাৎ my-এর পরে সবসময় একটা বিশেষ্য লাগে; mine একা দাঁড়াতে পারে।`,
      explain: `**টেবিল:**

| কর্তা | বিশেষ্যের আগে | একা |
|---|---|---|
| I | **my** book | **mine** |
| we | **our** house | **ours** |
| you | **your** pen | **yours** |
| he | **his** bag | **his** |
| she | **her** phone | **hers** |
| it | **its** tail | — |
| they | **their** car | **theirs** |

**উদাহরণ:** This is **my** pen. This pen is **mine**. Is this **your** bag? No, it is **hers**.

**অ্যাপস্ট্রফি (') বসে না:**
- ✗ your's, her's, our's, their's → ✓ **yours, hers, ours, theirs**
- **its** = এর (The dog wagged **its** tail.)
- **it's** = it is (**It's** raining.)

**একই ভাবে:** **your** = তোমার, **you're** = you are; **their** = তাদের, **they're** = they are।

**বাংলা থেকে অনুবাদের সময়:** "আমার / তোমার / তার" দেখলে প্রথমে দেখো — এর পরে কোনো বিশেষ্য আছে কি না। আছে → my, your, his, her; নেই (বাক্যের শেষে) → mine, yours, his, hers। চিঠির শেষে লেখা হয় **Yours faithfully** / **Yours sincerely** — এখানেও কোনো অ্যাপস্ট্রফি নেই।

**his-এর বিশেষত্ব:** ছেলের ক্ষেত্রে দুই জায়গাতেই একই শব্দ — "এটা তার বই" = This is **his** book, আর "বইটা তার" = The book is **his**। মেয়ের ক্ষেত্রে আলাদা — her book, কিন্তু the book is hers। মানুষের নাম হলে অ্যাপস্ট্রফি আর s বসে: Rahul's book (রাহুলের বই), my father's name (আমার বাবার নাম) — এটা সর্বনামে নয়, শুধু নামে। এই তফাতটা মনে রাখলে চিঠি, ফর্ম আর দরখাস্তে বানান-ভুল অনেক কমে যাবে। প্রতিদিন নিজের জিনিসের নাম ধরে দুটো করে বাক্য বলো — একটা my দিয়ে, একটা mine দিয়ে।`,
      rules: [
        { formula: 'my / your / our / their + noun · mine / yours / ours / theirs alone', note: 'বিশেষ্যের আগে my, your; একা দাঁড়ালে mine, yours।' },
        { formula: "its = of it · it's = it is (no apostrophe in yours, hers, ours)", note: "its মানে 'এর', it's মানে it is; yours, hers-এ অ্যাপস্ট্রফি নেই।" },
      ],
      examples: [
        ex('এটা আমার কলম।', 'This is my pen.', 'বিশেষ্যের আগে my।'),
        ex('কলমটা আমার।', 'The pen is mine.', 'একা — mine।'),
        ex('এটা কি তোমার ব্যাগ? না, এটা ওর (মেয়ে)।', 'Is this your bag? No, it is hers.', 'একা — hers।'),
        ex('তাদের বাড়ি বড়, আমাদেরটা ছোট।', 'Their house is big; ours is small.', 'ours — একা।'),
        ex('কুকুরটা লেজ নাড়ল।', 'The dog wagged its tail.', 'its — অ্যাপস্ট্রফি নেই।'),
        ex('বৃষ্টি পড়ছে।', 'It\'s raining.', 'এখানে it\'s = it is।'),
      ],
      translate: [
        { bn: 'এটা আমার বই।', en: 'This is my book.' },
        { bn: 'বইটা আমার।', en: 'The book is mine.', note: 'পরে বিশেষ্য নেই — mine।' },
        { bn: 'ওটা কি তোমার?', en: 'Is that yours?' },
        { bn: 'আমাদের স্কুল পুরোনো।', en: 'Our school is old.' },
      ],
      rightWrong: [
        { wrong: 'This book is my.', right: 'This book is mine.', why: 'পরে বিশেষ্য নেই — mine।' },
        { wrong: 'The bag is your\'s.', right: 'The bag is yours.', why: 'yours-এ অ্যাপস্ট্রফি বসে না।' },
        { wrong: 'The cat is licking it\'s paw.', right: 'The cat is licking its paw.', why: '"এর" অর্থে its; it\'s মানে it is।' },
      ],
      mistakes: [
        { title: 'একা my বসানো', body: '**"This is my."** — অসম্পূর্ণ। my-এর পরে বিশেষ্য চাই: **This is my book.** অথবা একা: **This is mine.**' },
        { title: "its আর it's গুলিয়ে ফেলা", body: "**it's** = it is। সম্বন্ধে অ্যাপস্ট্রফি নেই: **The tree lost its leaves.** একই ভাবে **yours, hers, ours, theirs** — কোনোটাতে ' নেই।" },
      ],
      realLife: 'চিঠি বা দরখাস্তের শেষে লেখো: **"Yours faithfully"** (অ্যাপস্ট্রফি নেই)। হারানো জিনিস খুঁজতে: **"Is this bag yours?" — "Yes, it\'s mine."** ফর্মে: **"Your name", "Your father\'s name"**।',
      revision: [
        'বিশেষ্যের আগে: my, our, your, his, her, its, their।',
        'একা: mine, ours, yours, his, hers, theirs।',
        "yours, hers, ours, theirs, its — কোনোটাতে অ্যাপস্ট্রফি নেই।",
        "ছোট রূপ: it's = it is; you're = you are; they're = they are।",
      ],
      items: [
        q('mcq', 1, 'pronoun.possessive', { prompt: { en: 'This is ___ pen.', bn: '"এটা আমার কলম।"' }, options: ['my', 'mine', 'me'], answer: 0, whyWrong: [null, 'পরে বিশেষ্য (pen) আছে — mine নয়।', 'me কর্মের রূপ — "আমাকে"।'] }, 'ঠিক পরেই **pen** শব্দটা আছে, তাই তার আগে "আমার" হলো **my**। যেমন: This is my room. (এটা আমার ঘর।)'),
        q('mcq', 1, 'pronoun.possessive', { prompt: { en: 'The pen is ___.', bn: '"কলমটা আমার।"' }, options: ['my', 'mine', 'I'], answer: 1, whyWrong: ['পরে বিশেষ্য নেই — my বসে না।', null, 'I কর্তার রূপ।'] }, 'ফাঁকার পরে কোনো জিনিসের নাম নেই, তাই "আমার" একা বসলে **mine** হয়। যেমন: That seat is mine. (ওই সিটটা আমার।)'),
        q('mcq', 2, 'pronoun.possessive', { prompt: { en: 'Is this bag ___?', bn: '"এই ব্যাগটা কি তোমার?"' }, options: ['your', 'yours', 'your\'s'], answer: 1, whyWrong: ['পরে বিশেষ্য নেই।', null, 'yours-এ অ্যাপস্ট্রফি নেই।'] }, 'পরে কোনো শব্দ নেই, তাই "তোমার" হলো **yours**, অ্যাপস্ট্রফি (\') ছাড়া। যেমন: Is this book yours? (বইটা কি তোমার?)'),
        q('mcq', 2, 'pronoun.possessive', { prompt: { en: 'The dog wagged ___ tail.', bn: 'ঠিকটা বাছো।' }, options: ['it\'s', 'its', 'it'], answer: 1, whyWrong: ['it\'s মানে it is।', null, '"এর" বোঝাতে its।'] }, 'কুকুরের নিজের লেজ, "ওর" বোঝাতে **its**; it\'s মানে it is। যেমন: The bird is in its nest. (পাখিটা তার বাসায়।)'),
        q('mcq', 3, 'pronoun.possessive', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Their house is big; our\'s is small.', 'Their house is big; ours is small.', 'Theirs house is big; ours is small.'], answer: 1, whyWrong: ['ours-এ অ্যাপস্ট্রফি নেই।', null, 'বিশেষ্যের আগে their, theirs নয়।'] }, 'house-এর আগে **their**, আর পরে কিছু না থাকলে **ours**, অ্যাপস্ট্রফি ছাড়া। যেমন: Their car is red; ours is white. (আমাদেরটা সাদা।)'),
        q('mcq', 3, 'pronoun.possessive', { prompt: { bn: 'দরখাস্তের শেষে কোনটি ঠিক?' }, options: ['Your\'s faithfully', 'Yours faithfully', 'Your faithfully'], answer: 1, whyWrong: ['অ্যাপস্ট্রফি বসে না।', null, 'Yours — s সহ।'] }, 'চিঠির শেষে **Yours faithfully** লেখা হয়; yours-এ s আছে, কিন্তু অ্যাপস্ট্রফি (\') নেই। যেমন: Yours sincerely (চিঠি শেষ করার আরেক ভদ্র রূপ)।'),
        q('fill', 1, 'pronoun.possessive', { prompt: { en: '___ school is very old.', bn: '"আমাদের স্কুল খুব পুরোনো।"' }, accept: ['Our'], options: ['Our', 'Ours', 'Us'] }, 'পরেই **school** আছে, তাই "আমাদের" হলো **Our**। যেমন: Our village is small. (আমাদের গ্রাম ছোট।)'),
        q('fill', 2, 'pronoun.possessive', { prompt: { en: 'This phone is not mine. It is ___.', bn: '"এটা ওর (মেয়ে)।"' }, accept: ['hers'], options: ['hers', 'her', 'her\'s'] }, 'পরে কোনো জিনিসের নাম নেই, তাই মেয়েটির বোঝাতে **hers**, অ্যাপস্ট্রফি ছাড়া। যেমন: This bag is hers. (ব্যাগটা ওর।)'),
        q('error', 2, 'pronoun.possessive', { prompt: TAP, segments: ['This bicycle', 'is', 'my.'], wrong: 2, fix: 'mine.' }, 'বাক্যের শেষে my একা বসতে পারে না, কারণ my-র পরে জিনিসের নাম লাগে; একা হলে **mine**। যেমন: That pen is mine. (ওই কলমটা আমার।)'),
        q('error', 3, 'pronoun.possessive', { prompt: TAP, segments: ['The tree', 'has lost', 'it\'s leaves.'], wrong: 2, fix: 'its leaves.' }, 'it\'s মানে it is; গাছের নিজের পাতা বোঝাতে **its leaves**। যেমন: The phone has lost its cover. (ফোনটার কভার হারিয়েছে।)'),
        q('correct', 2, 'pronoun.possessive', { prompt: { en: 'The book is your\'s.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The book is yours.'] }, '**yours** নিজেই "তোমার" বোঝায়, এতে অ্যাপস্ট্রফি (\') বসে না। যেমন: The blue cup is ours. (নীল কাপটা আমাদের।)'),
        q('translate', 1, 'pronoun.possessive', { prompt: { bn: 'এটা আমার বই।' }, accept: ['This is my book.', 'It is my book.'] }, 'ঠিক পরে **book** আছে, তাই "আমার" হলো **my**, mine নয়। যেমন: That is my house. (ওটা আমার বাড়ি।)'),
        q('translate', 3, 'pronoun.possessive', { prompt: { bn: 'বইটা আমার।' }, accept: ['The book is mine.', 'This book is mine.'] }, 'বাক্যের শেষে "আমার" একা আছে, পরে কোনো জিনিসের নাম নেই, তাই **mine**। যেমন: This chair is mine. (চেয়ারটা আমার।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Person and number: who is speaking, and how many', bn: 'Person ও number: কে বলছে, আর কতজন' },
      minutes: 12,
      concepts: ['pronoun.person_number'],
      learn: 'প্রত্যেক কর্তার দুটো পরিচয়: **person** (যে বলছে, যাকে বলছে, না যার কথা বলছে) আর **number** (একজন, না অনেক)। এই পাঠে যেকোনো কর্তা দেখে তার person আর number চিনতে শিখব। ক্রিয়ার ঠিক রূপ বাছতে এই দুটো পরিচয় লাগে।',
      why: 'বাংলায় একজন হোক বা অনেক, ক্রিয়া একই থাকে: ছেলেটা যায়, ছেলেরা যায়। ইংরেজিতে **person**-এর সঙ্গে **number**-ও দেখতে হয়: the boy goes, the boys go। তাই কর্তাকে ঠিক চিনতে না পারলে **"Rina and I am"** বা **"My brother go"**-র মতো ভুল হয়। পরীক্ষার ভুল-ধরার প্রশ্নে এই ভুল খুব পরিচিত।',
      concept: `ভাবো, তুমি বন্ধুর সঙ্গে কথা বলছ।

- যে **বলছে**, সে নিজে: **I**, আর দলে থাকলে **we**। এটা **first person**।
- যাকে **বলছে**: **you**। এটা **second person**।
- যার **কথা** বলছে: **he, she, it, they**। এটা **third person**।

মানুষ বা জিনিসের নামও (Rina, my father, the bus) third person, কারণ আমরা তাদের **কথা বলছি**।`,
      explain: `**পুরো টেবিল:**

| Person | একজন (singular) | অনেক (plural) |
|---|---|---|
| First (যে বলছে) | **I** (আমি) | **we** (আমরা) |
| Second (যাকে বলছে) | **you** (তুমি, আপনি, তুই) | **you** (তোমরা, আপনারা) |
| Third (যার কথা) | **he, she, it**, Rina, the bus | **they**, the boys, Rina and Ravi |

**১. you একটাই শব্দ।** তুই, তুমি, আপনি, তোমরা, আপনারা: সবার জন্য **you**। একজন হলেও you-র সঙ্গে is নয়, **are** বসে: You **are** my friend.

**২. নাম থাকলে সর্বনাম বসিয়ে দেখো।** My father → **he**। The bus → **it**। The boys → **they**। তখন person আর number সঙ্গে সঙ্গে বোঝা যায়।

**৩. and দিয়ে দুজন জুড়লে:**

| কর্তা | ভেতরে কে আছে | সর্বনাম |
|---|---|---|
| Rina and **I** | আমি আছি | **we** |
| **You** and Ravi | তুমি আছ, আমি নেই | **you** |
| Rina and Ravi | আমি-তুমি কেউ নেই | **they** |

**৪. কেন এটা এত দরকারি?** বর্তমান কালের সাধারণ বাক্যে শুধু **third person singular** (he, she, it বা একজনের নাম) হলে ক্রিয়ার শেষে **-s / -es** বসে: I play, you play, they play, কিন্তু she play**s**।

**be ক্রিয়া (বর্তমান কাল):** I **am**; he, she, it **is**; we, you, they **are**।

**ভদ্রতার ক্রম:** একসঙ্গে বললে নিজেকে শেষে রাখো: **You, Ravi and I**; I and Ravi নয়, **Ravi and I**।`,
      rules: [
        { formula: 'speaker = first · listener = second · everyone else = third', note: 'যে বলছে first, যাকে বলছে second, বাকি সব third person।' },
        { formula: '… and I = we · you and Ravi = you · Rina and Ravi = they', note: 'ভেতরে "আমি" থাকলে we; "আমি" নেই কিন্তু "তুমি" আছে, তাহলে you; নইলে they।' },
        { formula: 'he / she / it / one name + verb-s', note: 'বর্তমান কালের সাধারণ হ্যাঁ-বাচক বাক্যে শুধু third person singular-এ ক্রিয়ার শেষে -s বা -es।' },
      ],
      examples: [
        ex('আমি এক গ্রামে থাকি।', 'I live in a village.', 'I: first person, একজন। ক্রিয়ায় -s নেই।'),
        ex('আমরা রোজ ক্রিকেট খেলি।', 'We play cricket every day.', 'We: first person, অনেক।'),
        ex('তুমি আমার সবচেয়ে ভালো বন্ধু।', 'You are my best friend.', 'you একজন হলেও are।'),
        ex('রিনা আর আমি একই ক্লাসে আছি।', 'Rina and I are in the same class.', 'ভেতরে I আছে, তাই we-র মতো: are।'),
        ex('আমার বাবা মাছ বিক্রি করেন।', 'My father sells fish.', 'My father = he, তাই sell-এর শেষে -s।'),
        ex('ছেলেগুলো মাঠে আছে।', 'The boys are in the field.', 'The boys = they, তাই are।'),
        ex('বাসটা দেরি করেছে।', 'The bus is late.', 'The bus = it, তাই is।'),
      ],
      translate: [
        { bn: 'আপনারা আমাদের অতিথি।', en: 'You are our guests.', note: '"আপনারা" মানেও you; অনেকজন, তাই guests।' },
        { bn: 'রবি আর আমি বন্ধু।', en: 'Ravi and I are friends.', note: 'Ravi and I = we, তাই are।' },
        { bn: 'আমার বোন ভালো গান গায়।', en: 'My sister sings well.', note: 'My sister = she, তাই sings।' },
        { bn: 'রিনা আর রবি এখানে কাজ করে।', en: 'Rina and Ravi work here.', note: 'Rina and Ravi = they, তাই work-এ -s নেই।' },
        { bn: 'আমরা প্রস্তুত।', en: 'We are ready.' },
      ],
      rightWrong: [
        { wrong: 'Rina and I am sisters.', right: 'Rina and I are sisters.', why: 'Rina and I = we, আর we-র সঙ্গে are।' },
        { wrong: 'You is late today.', right: 'You are late today.', why: 'you একজন হলেও তার সঙ্গে are বসে।' },
        { wrong: 'My brother play football.', right: 'My brother plays football.', why: 'My brother = he, তাই ক্রিয়ার শেষে -s।' },
        { wrong: 'My parents lives in Malda.', right: 'My parents live in Malda.', why: 'My parents = they, তাই ক্রিয়ায় -s বসে না।' },
      ],
      mistakes: [
        { title: '"… and I"-এর পরে am', body: 'কাছে I দেখে am বসানো হয়: **"Ravi and I am"**। কর্তা কিন্তু দুজন মিলে, মানে **we**। তাই **Ravi and I are**।' },
        { title: 'নামের পরে -s ভুলে যাওয়া', body: '**he / she** দেখলে -s মনে থাকে, কিন্তু নাম দেখলে ভুলে যাই: **"My uncle drive a bus"**। নামের জায়গায় he বসিয়ে দেখো: he drives, তাই **My uncle drives a bus**।' },
        { title: 'plural বিশেষ্যের পরে ক্রিয়াতেও -s', body: '**"The boys plays"** ভুল। boys-এর -s মানে অনেক ছেলে, আর অনেক হলে ক্রিয়ায় -s বসে না: **The boys play**।' },
      ],
      realLife: 'নিজের পরিচয়ে: **"My father is a farmer. My mother and I run a small shop."** ফোনে: **"Are you ready? We are at the bus stop."** ইন্টারভিউয়ে দলের কথা বলতে: **"My friends and I started a library."**',
      revision: [
        'First person: I, we। Second person: you। Third person: he, she, it, they আর সব নাম।',
        'তুই, তুমি, আপনি, তোমরা, আপনারা: সবই you, আর you-র সঙ্গে is নয়, are।',
        'ভেতরে I থাকলে we; I নেই, you আছে, তাহলে you; শুধু দুটো নাম হলে they।',
        'বর্তমান কালের সাধারণ বাক্যে শুধু he, she, it বা একজনের নামের পরে ক্রিয়ায় -s / -es।',
        'কর্তা চিনতে নামের জায়গায় he, she, it বা they বসিয়ে দেখো।',
      ],
      items: [
        q('mcq', 1, 'pronoun.person_number', { prompt: { bn: 'যে কথা বলছে সে নিজে: কোন সর্বনাম?' }, options: ['I', 'you', 'he'], answer: 0, whyWrong: [null, 'you হলো যাকে বলা হচ্ছে।', 'he হলো যার কথা বলা হচ্ছে।'] }, 'যে বলছে সে নিজের জন্য **I** বলে; এটাই first person। যেমন: I am a student. (আমি একজন ছাত্র।)'),
        q('mcq', 1, 'pronoun.person_number', { prompt: { bn: '"আপনারা" বোঝাতে ইংরেজিতে কোন শব্দ?' }, options: ['they', 'we', 'you'], answer: 2, whyWrong: ['they মানে "তারা / তাঁরা"।', 'we মানে "আমরা"।', null] }, 'যাদের সঙ্গে কথা বলছি তারা second person, আর তার একটাই শব্দ: **you**। যেমন: You are welcome here. (আপনারা এখানে স্বাগত।)'),
        q('mcq', 1, 'pronoun.person_number', { prompt: { bn: '"my father" কোন person?' }, options: ['first person', 'second person', 'third person'], answer: 2, whyWrong: ['my আছে বলে first person নয়; কথাটা বাবাকে নিয়ে।', 'বাবাকে বলছি না, বাবার কথা বলছি।', null] }, 'বাবার **কথা** বলা হচ্ছে, তাই third person; my father-এর জায়গায় **he** বসানো যায়। যেমন: My father is a driver. He is a driver.'),
        q('mcq', 2, 'pronoun.person_number', { prompt: { en: 'Rina and I', bn: 'এর জায়গায় কোন সর্বনাম বসবে?' }, options: ['they', 'we', 'you'], answer: 1, whyWrong: ['ভেতরে "আমি" আছি, তাই they নয়।', null, 'ভেতরে "তুমি" নেই।'] }, 'দুজনের মধ্যে "আমি" আছি, তাই "আমরা" মানে **we**। যেমন: Rina and I are cousins. We are cousins.'),
        q('mcq', 2, 'pronoun.person_number', { prompt: { en: 'You and Ravi', bn: 'এর জায়গায় কোন সর্বনাম বসবে?' }, options: ['you', 'they', 'we'], answer: 0, whyWrong: [null, 'ভেতরে "তুমি" আছ, তাই they নয়।', 'ভেতরে "আমি" নেই, তাই we নয়।'] }, 'তুমি আর রবি মিলে "তোমরা", আর তার ইংরেজি **you**। যেমন: You and Ravi are late. (তুমি আর রবি দেরি করেছ।)'),
        q('mcq', 2, 'pronoun.person_number', { prompt: { bn: 'কোনটি third person singular?' }, options: ['the boys', 'the bus', 'we'], answer: 1, whyWrong: ['the boys অনেকজন, তাই plural।', null, 'we মানে "আমরা", তাই first person।'] }, 'একটা বাসের কথা বলা হচ্ছে, তার জায়গায় **it** বসে, তাই third person singular। যেমন: The bus is full. (বাসটা ভর্তি।)'),
        q('mcq', 2, 'pronoun.person_number', { prompt: { en: 'My mother ___ rice every day.', bn: 'ঠিকটা বাছো।' }, options: ['cook', 'cooks', 'are cook'], answer: 1, whyWrong: ['My mother = she, তাই -s লাগবে।', null, 'are আর cook এভাবে পাশাপাশি বসে না।'] }, 'My mother মানে **she**, একজন, তাই cook-এর শেষে -s: **cooks**। যেমন: My sister reads at night.'),
        q('mcq', 3, 'pronoun.person_number', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['My friend and I am ready.', 'My friend and I is ready.', 'My friend and I are ready.'], answer: 2, whyWrong: ['কর্তা শুধু I নয়, দুজন মিলে we।', 'is একজনের জন্য।', null] }, 'My friend and I মানে **we**, আর we-র সঙ্গে **are**। যেমন: My brother and I are at home.'),
        q('mcq', 3, 'pronoun.person_number', { prompt: { bn: 'ভদ্র ক্রমে কোনটি লেখা ভালো?' }, options: ['I and Ravi are friends.', 'Ravi and I are friends.', 'Ravi and me are friends.'], answer: 1, whyWrong: ['নিজেকে শেষে রাখাই ভদ্র রীতি।', null, 'কর্তার জায়গায় me বসে না, I বসে।'] }, 'একসঙ্গে বললে অন্যের নাম আগে, **I** শেষে। কর্তা, তাই me নয়। যেমন: My wife and I live here.'),
        q('fill', 1, 'pronoun.person_number', { prompt: { en: 'You ___ a good player.', bn: 'একজনকে বলা হচ্ছে: is না are?' }, accept: ['are'], options: ['are', 'is'] }, 'একজনকে বললেও **you**-র সঙ্গে is বসে না, **are** বসে। যেমন: You are very kind. (তুমি খুব দয়ালু।)'),
        q('fill', 2, 'pronoun.person_number', { prompt: { en: 'The shops ___ at nine. (open)', bn: 'দোকানগুলো নটায় খোলে।' }, accept: ['open'], options: ['open', 'opens'] }, 'The shops মানে **they**, অনেক, তাই ক্রিয়ায় -s বসে না: **open**। যেমন: The buses stop here.'),
        q('fill', 2, 'pronoun.person_number', { prompt: { en: 'This shop ___ at nine. (open)', bn: 'এই দোকানটা নটায় খোলে।' }, accept: ['opens'], options: ['open', 'opens'] }, 'This shop মানে **it**, একটাই, তাই ক্রিয়ার শেষে -s: **opens**। যেমন: The bus stops here.'),
        q('fill', 3, 'pronoun.person_number', { prompt: { en: 'Anita and I are tired. ___ need some rest.', bn: 'সর্বনাম লেখো।' }, accept: ['We'] }, 'Anita and I-এর মধ্যে "আমি" আছি, তাই পরের বাক্যে **We**। যেমন: My father and I are hungry. We want food.'),
        q('fill', 3, 'pronoun.person_number', { prompt: { en: 'Anita and Ravi are tired. ___ need some rest.', bn: 'সর্বনাম লেখো।' }, accept: ['They'] }, 'দুজনের কেউই "আমি" বা "তুমি" নয়, তাই **They**। যেমন: Rina and Salma are sisters. They live in Malda.'),
        q('error', 2, 'pronoun.person_number', { prompt: TAP, segments: ['My brother and I', 'am', 'in the same school.'], wrong: 1, fix: 'are' }, 'My brother and I মানে **we**, তাই am নয়, **are**। যেমন: My cousin and I are the same age.'),
        q('error', 2, 'pronoun.person_number', { prompt: TAP, segments: ['My uncle', 'drive a bus', 'in Kolkata.'], wrong: 1, fix: 'drives a bus' }, 'My uncle মানে **he**, একজন, তাই drive-এর শেষে -s: **drives**। যেমন: My uncle works in a bank.'),
        q('error', 3, 'pronoun.person_number', { prompt: TAP, segments: ['The children', 'plays', 'in the park every evening.'], wrong: 1, fix: 'play' }, 'children অনেকজন, মানে **they**, তাই ক্রিয়ায় -s বসে না: **play**। যেমন: The women work in the field.'),
        q('correct', 2, 'pronoun.person_number', { prompt: { en: 'You and Ravi is late.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['You and Ravi are late.'] }, 'You and Ravi মানে "তোমরা", অর্থাৎ you, তাই **are**। যেমন: You and your brother are welcome.'),
        q('correct', 3, 'pronoun.person_number', { prompt: { en: 'My parents works in a tea garden.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My parents work in a tea garden.'] }, 'My parents মানে **they**, দুজন, তাই work-এর শেষে -s বসে না। যেমন: My parents live in the village.'),
        q('translate', 2, 'pronoun.person_number', { prompt: { bn: 'আমার বাবা আর আমি এই দোকানে কাজ করি।' }, accept: ['My father and I work in this shop.', 'My father and I work at this shop.'] }, 'My father and I মানে **we**, তাই works নয়, **work**। যেমন: My sister and I study here.'),
      ],
    }),
  ],
};
