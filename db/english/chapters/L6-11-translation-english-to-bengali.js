'use strict';

/**
 * L6-11 Translation: English to Bengali. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the method for English → Bengali (understand the whole sentence, SVO → SOV, drop articles and
 * dummy "it/there", carry tense by verb endings); writing natural Bengali (one register — চলিত, no সাধু-চলিত
 * mix; passive → active; the right pronoun level আপনি/তুমি/তুই; no word-for-word calques); and translating
 * English idioms and set phrases by meaning. Items show Bengali options or Bengali word tiles, since typed
 * answers are checked as English.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });

function part(n, body) {
  const id = `L6-11-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L6-11',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'ইংরেজি থেকে বাংলা অনুবাদ: পুরো বাক্য বুঝে SVO থেকে SOV, article আর ফাঁকা it/there বাদ, ক্রিয়ার শেষাংশে কাল; স্বাভাবিক বাংলা — চলিত রীতি, কর্মবাচ্য থেকে কর্তৃবাচ্য, আপনি/তুমি ঠিক বাছা; আর ইংরেজি বাগ্‌ধারার অর্থ-অনুবাদ।',
    en: 'English to Bengali translation: method, natural Bengali, and idioms translated by meaning.',
  },
  prerequisites: ['L6-10'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Method', bn: 'ইংরেজি থেকে বাংলা — পদ্ধতি' },
      minutes: 12,
      concepts: ['ebtrans.method'],
      learn: 'ইংরেজি থেকে বাংলায় অনুবাদের চার ধাপ: **১) পুরো বাক্য বোঝো** — শব্দে নয়, অর্থে; কঠিন শব্দ থাকলে প্রসঙ্গ থেকে অর্থ (L6-01); **২) ক্রম বদলাও** — ইংরেজি **SVO** → বাংলা **SOV**: "Rina reads a book" → "রিনা বই পড়ে"; **৩) বাদ দাও যা বাংলায় লাগে না** — a / an / the (দরকার হলে "একটা", "-টি"), ফাঁকা **it / there** ("It is raining" → "বৃষ্টি হচ্ছে"), অনেক সময় is / am / are ("He is a doctor" → "তিনি ডাক্তার"); **৪) কাল আনো ক্রিয়ার শেষাংশে** — is reading → পড়ছে, has read → পড়েছে, had read → পড়েছিল।',
      why: 'বাংলা মাধ্যমের পরীক্ষা আর কিছু রাজ্য-স্তরের পেপারে ইংরেজি অনুচ্ছেদ বাংলায় অনুবাদ করতে হয়; অফিসে ইংরেজি সার্কুলার বাংলায় বোঝানোও রোজকার কাজ। মাতৃভাষায় অনুবাদ সহজ মনে হলেও ইংরেজির ক্রম আর গঠন হুবহু রাখলে বাংলা কৃত্রিম আর অনেক সময় দুর্বোধ্য হয়ে যায়।',
      concept: `**SVO → SOV**

| ইংরেজি | বাংলা |
|---|---|
| Rina reads a book. | রিনা একটা বই পড়ে। |
| The farmers are cutting the paddy. | কৃষকেরা ধান কাটছে। |
| My father bought a new cycle yesterday. | বাবা গতকাল একটা নতুন সাইকেল কিনেছেন। |

**বাদ দেওয়ার জিনিস**

| ইংরেজি | ✗ আক্ষরিক | ✓ বাংলা |
|---|---|---|
| It is raining. | এটা বৃষ্টি হচ্ছে। | বৃষ্টি হচ্ছে। |
| There is a pond behind our house. | সেখানে আমাদের বাড়ির পিছনে একটা পুকুর আছে। | আমাদের বাড়ির পিছনে একটা পুকুর আছে। |
| He is a doctor. | সে হয় একজন ডাক্তার। | তিনি ডাক্তার। |
| The sun rises in the east. | সেই সূর্য পূর্বে ওঠে। | সূর্য পূর্ব দিকে ওঠে। |

**কাল → ক্রিয়ার শেষাংশ**
| ইংরেজি | বাংলা |
|---|---|
| reads | পড়ে |
| is reading | পড়ছে |
| has read | পড়েছে |
| read (অতীত) | পড়ল / পড়েছিল |
| was reading | পড়ছিল |
| had read | পড়েছিল |
| will read | পড়বে |
| has been reading for two hours | দু ঘণ্টা ধরে পড়ছে |`,
      explain: `**the → সাধারণত বাদ, কখনো "-টি / -টা":**
- "The sun rises in the east." → "সূর্য পূর্ব দিকে ওঠে।" (the বাদ — একটাই সূর্য)
- "The boy is clever." → "ছেলেটি চালাক।" (নির্দিষ্ট ছেলে — "-টি")

**ইংরেজির অতীত — বাংলায় দুই রূপ:**
"He came yesterday." → "সে গতকাল **এসেছিল**" বা "সে গতকাল **এল**" — দুটোই চলে; কথ্যে "এসেছিল" বেশি স্বাভাবিক।

**for + সময়, since + সময় → "ধরে", "থেকে":**
- for two hours → দু ঘণ্টা **ধরে**
- since Monday → সোমবার **থেকে**

**সম্মান — ক্রিয়ার রূপে:**
"My father bought …" → "বাবা **কিনেছেন**" (সম্মানসূচক -এন), "সে কিনেছে" নয়।

অনুবাদ শেষে ইংরেজি না দেখে শুধু বাংলাটা জোরে পড়ো — কানে অস্বাভাবিক লাগলে সেখানেই ইংরেজির ছাপ রয়ে গেছে, বাক্যটা আবার সাজাও।

**মনে রাখার উপায়:** "অর্থ বোঝো, ক্রিয়া শেষে নাও, the-it-there ফেলে দাও, কাল শেষাংশে।"

**পরীক্ষার ফাঁদ:** "It is raining." → "এটা বৃষ্টি হচ্ছে।" ✗ — **বৃষ্টি হচ্ছে।**`,
      rules: [
        { formula: 'English SVO → Bengali SOV (verb at the end)', note: 'ক্রম বদল।' },
        { formula: 'Drop a/the (or use একটা / -টি), dummy it/there, often is/am/are; tense → verb ending', note: 'বাদ আর রূপান্তর।' },
      ],
      examples: [
        ex('বৃষ্টি হচ্ছে।', 'It is raining.', 'it বাদ।'),
        ex('আমাদের বাড়ির পিছনে একটা পুকুর আছে।', 'There is a pond behind our house.', 'there বাদ।'),
        ex('কৃষকেরা ধান কাটছে।', 'The farmers are cutting the paddy.', 'SOV, -ছে।'),
        ex('বাবা গতকাল একটা নতুন সাইকেল কিনেছেন।', 'My father bought a new cycle yesterday.', 'সম্মান।'),
        ex('সে দু ঘণ্টা ধরে পড়ছে।', 'She has been reading for two hours.', 'for → ধরে।'),
        ex('ছেলেটি চালাক।', 'The boy is clever.', 'the → -টি, is বাদ।'),
      ],
      translate: [
        { bn: 'বৃষ্টি হচ্ছে।', en: 'It is raining.', note: 'আক্ষরিক "এটা বৃষ্টি হচ্ছে।" নয়; বাংলায় it বাদ।' },
        { bn: 'আমাদের বাড়ির পিছনে একটা পুকুর আছে।', en: 'There is a pond behind our house.', note: 'আক্ষরিক "সেখানে আমাদের বাড়ির পিছনে একটা পুকুর আছে।" নয়; there বাদ।' },
        { bn: 'বাবা গতকাল একটা নতুন সাইকেল কিনেছেন।', en: 'My father bought a new cycle yesterday.' },
        { bn: 'সে দু ঘণ্টা ধরে পড়ছে।', en: 'She has been reading for two hours.' },
      ],
      rightWrong: [
        { wrong: 'It is raining = "it" must be translated as a pronoun.', right: 'It is raining = the "it" is empty and is dropped in Bengali.', why: 'ফাঁকা it।' },
        { wrong: 'He is a doctor = every "is" needs a Bengali verb.', right: 'He is a doctor = no verb is needed in Bengali.', why: 'is প্রায়ই বাদ।' },
        { wrong: 'English word order can be kept in Bengali.', right: 'English SVO becomes Bengali SOV.', why: 'ক্রম বদলাও।' },
      ],
      mistakes: [
        { title: 'ফাঁকা it / there অনুবাদ', body: '"It is cold" → "**ঠান্ডা পড়েছে / ঠান্ডা লাগছে**", "এটা ঠান্ডা" নয়।' },
        { title: 'ইংরেজির ক্রম রেখে দেওয়া', body: 'ক্রিয়া বাংলায় **বাক্যের শেষে।**' },
      ],
      realLife: 'রেলের ইংরেজি ঘোষণা "The train is running late by thirty minutes" পাশের যাত্রীকে বাংলায় বোঝাতে — **"ট্রেন আধ ঘণ্টা দেরিতে চলছে।"** — "ট্রেনটি ত্রিশ মিনিট দ্বারা দেরিতে দৌড়াচ্ছে" নয়।',
      revision: [
        'পুরো বাক্যের অর্থ বোঝো — শব্দে নয়।',
        'SVO → SOV; ক্রিয়া শেষে।',
        'a / the / ফাঁকা it / there / অনেক is — বাদ; দরকারে একটা / -টি।',
        'কাল → ক্রিয়ার শেষাংশ; for → ধরে, since → থেকে।',
      ],
      items: [
        q('mcq', 1, 'ebtrans.method', { prompt: { en: 'It is raining.', bn: 'স্বাভাবিক বাংলা বাছো।' }, options: ['এটা বৃষ্টি হচ্ছে।', 'বৃষ্টি হচ্ছে।', 'ইহা বৃষ্টি করিতেছে।'], answer: 1, whyWrong: ['ফাঁকা it অনুবাদ।', null, 'সাধু আর আক্ষরিক।'] }, 'it বাদ।'),
        q('mcq', 1, 'ebtrans.method', { prompt: { en: 'Rina reads a book.', bn: 'ঠিক ক্রম বাছো।' }, options: ['রিনা পড়ে একটা বই।', 'রিনা একটা বই পড়ে।', 'পড়ে রিনা বই।'], answer: 1, whyWrong: ['ইংরেজির ক্রম।', null, 'এলোমেলো।'] }, 'SOV — এই নিয়ম।'),
        q('mcq', 2, 'ebtrans.method', { prompt: { en: 'There is a pond behind our house.', bn: 'স্বাভাবিক বাংলা বাছো।' }, options: ['সেখানে আমাদের বাড়ির পিছনে একটা পুকুর আছে।', 'আমাদের বাড়ির পিছনে একটা পুকুর আছে।', 'একটা পুকুর আছে সেখানে পিছনে।'], answer: 1, whyWrong: ['there অনুবাদ।', null, 'এলোমেলো।'] }, 'there বাদ।'),
        q('mcq', 2, 'ebtrans.method', { prompt: { en: 'She has been reading for two hours.', bn: 'কাল মেলাও।' }, options: ['সে দু ঘণ্টা ধরে পড়ছে।', 'সে দু ঘণ্টার জন্য পড়েছিল।', 'সে দু ঘণ্টা পড়বে।'], answer: 0, whyWrong: [null, 'কাল ভুল।', 'ভবিষ্যৎ।'] }, 'for → ধরে।'),
        q('mcq', 3, 'ebtrans.method', { prompt: { en: 'My father bought a new cycle yesterday.', bn: 'সম্মান আর কাল।' }, options: ['বাবা গতকাল একটা নতুন সাইকেল কিনেছেন।', 'আমার বাবা কিনল একটা নতুন সাইকেল গতকাল।', 'বাবা কাল নতুন সাইকেল কিনবে।'], answer: 0, whyWrong: [null, 'ইংরেজির ক্রম, সম্মান নেই।', 'ভবিষ্যৎ।'] }, 'সম্মানসূচক রূপ।'),
        q('mcq', 3, 'ebtrans.method', { prompt: { en: 'The sun rises in the east.', bn: 'the কী হবে?' }, options: ['সেই সূর্য পূর্বে ওঠে।', 'সূর্য পূর্ব দিকে ওঠে।', 'সূর্যটি পূর্বটিতে ওঠে।'], answer: 1, whyWrong: ['the আক্ষরিক।', null, '-টি অযথা।'] }, 'the বাদ।'),
        q('fill', 1, 'ebtrans.method', { prompt: { en: 'English word order is SVO; Bengali word order is S-O-___.', bn: 'অক্ষরটা লেখো।' }, accept: ['V'] }, 'SOV — এই নিয়ম।'),
        q('fill', 2, 'ebtrans.method', { prompt: { en: '"for two hours" in Bengali uses the word dhore; "since Monday" uses the word ___.', bn: 'রোমান হরফে লেখো (theke)।' }, accept: ['theke'] }, 'since → থেকে।'),
        q('order', 1, 'ebtrans.method', { prompt: { en: 'The farmers are cutting the paddy.', bn: 'বাংলা শব্দগুলো সাজাও।' }, answer: ['কৃষকেরা', 'ধান', 'কাটছে'] }, 'SOV — এই নিয়ম।'),
        q('order', 2, 'ebtrans.method', { prompt: { en: 'Rina reads a book every evening.', bn: 'বাংলা শব্দগুলো সাজাও।' }, answer: ['রিনা', 'রোজ', 'সন্ধ্যায়', 'একটা', 'বই', 'পড়ে'] }, 'কর্তা → সময় → কর্ম → ক্রিয়া।'),
        q('order', 3, 'ebtrans.method', { prompt: { en: 'We have lived in Chinsurah since 2015.', bn: 'বাংলা শব্দগুলো সাজাও।' }, answer: ['আমরা', '২০১৫', 'থেকে', 'চুঁচুড়ায়', 'আছি'] }, 'since → থেকে।'),
        q('translate', 2, 'ebtrans.method', { prompt: { bn: 'কৃষকেরা ধান কাটছে।' }, accept: ['The farmers are cutting the paddy.', 'Farmers are cutting paddy.', 'The farmers are harvesting the paddy.', 'Farmers are harvesting paddy.'] }, 'উল্টো দিকে মিলিয়ে নাও।'),
        q('translate', 3, 'ebtrans.method', { prompt: { bn: 'আমাদের বাড়ির পিছনে একটা পুকুর আছে।' }, accept: ['There is a pond behind our house.', 'There\'s a pond behind our house.'] }, 'there is — উল্টো দিকে।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Natural Bengali', bn: 'স্বাভাবিক বাংলা' },
      minutes: 12,
      concepts: ['ebtrans.natural'],
      learn: 'অনুবাদের বাংলা যেন **বাংলায় লেখা মনে হয়।** চার নিয়ম: **১) একটা রীতি** — আজকের লেখায় **চলিত** (করছে, গিয়েছিল); সাধু (করিতেছে, গিয়াছিল) মেশালে **গুরুচণ্ডালী দোষ।** **২) কর্মবাচ্য → কর্তৃবাচ্য** — ইংরেজি passive বাংলায় প্রায়ই অস্বাভাবিক: "The letter was written by Rina" → "চিঠিটা রিনা লিখেছিল" ("রিনা দ্বারা লিখিত হয়েছিল" নয়)। **৩) সম্বোধনের মাত্রা** — ইংরেজির একটাই "you", বাংলায় **আপনি / তুমি / তুই** — প্রসঙ্গ দেখে বাছো। **৪) আক্ষরিক নয়** — "Take a seat" → "বসুন" ("একটা আসন নিন" নয়)।',
      why: 'ইংরেজি থেকে বাংলা অনুবাদে সবচেয়ে বড় দোষ "অনুবাদের গন্ধ" — দ্বারা, কর্তৃক, হয় একজন, এটা — যা কোনো বাঙালি বলে না। আর সাধু-চলিত মিশ্রণ পরীক্ষায় সরাসরি নম্বর কাটে। আপনি/তুমি ভুল হলে অর্থ ঠিক থাকলেও সম্পর্ক ভুল বোঝায়।',
      concept: `**কর্মবাচ্য → কর্তৃবাচ্য**

| ইংরেজি | ✗ আক্ষরিক | ✓ স্বাভাবিক |
|---|---|---|
| The letter was written by Rina. | চিঠিটি রিনা দ্বারা লিখিত হয়েছিল। | চিঠিটা রিনা লিখেছিল। |
| English is spoken all over the world. | ইংরেজি সারা বিশ্বে বলা হয়। (চলে) | সারা পৃথিবীতে লোকে ইংরেজি বলে। |
| The thief was caught. | চোরটি ধৃত হয়েছিল। | চোর ধরা পড়ল। |

**সাধু-চলিত মিশ্রণ (গুরুচণ্ডালী)**
| ✗ মিশ্র | ✓ চলিত |
|---|---|
| সে বাজারে গিয়াছিল আর মাছ কিনেছে। | সে বাজারে গিয়েছিল আর মাছ কিনেছিল। |
| তাহারা আসছে। | তারা আসছে। |

**you → আপনি / তুমি / তুই**
| প্রসঙ্গ | বাংলা |
|---|---|
| Can you help me, sir? | আপনি কি আমাকে সাহায্য করবেন? |
| (মাকে) Are you tired? | তুমি কি ক্লান্ত? |
| (অন্তরঙ্গ বন্ধুকে) Are you coming? | তুই আসছিস? |

**আক্ষরিক নয়**
| Take a seat. | বসুন। |
| I am feeling hungry. | আমার খিদে পেয়েছে। |
| He is fond of music. | সে গান ভালোবাসে। |
| It is very cold today. | আজ খুব ঠান্ডা পড়েছে। |`,
      explain: `**"দ্বারা / কর্তৃক" — শুধু আনুষ্ঠানিক লেখায়:**
সরকারি বিজ্ঞপ্তিতে "পৌরসভা কর্তৃক জারি" চলে; কিন্তু সাধারণ অনুবাদে কর্তৃবাচ্যই স্বাভাবিক।

**কর্তা অজানা — "পড়া / হওয়া":**
"The thief was caught" → "চোর **ধরা পড়ল**"; "The road has been repaired" → "রাস্তা **সারানো হয়েছে**"।

**অনুভূতি — "পাওয়া / লাগা":**
- I am hungry → আমার **খিদে পেয়েছে**।
- I feel cold → আমার **ঠান্ডা লাগছে**।
- I am sleepy → আমার **ঘুম পাচ্ছে**।
"আমি ক্ষুধার্ত" ভুল নয়, কিন্তু কথ্য প্রসঙ্গে কৃত্রিম।

**সর্বনাম — বারবার নয়:**
ইংরেজিতে প্রতিটা বাক্যে he/she লাগে; বাংলায় একবার বললে পরে বাদ দেওয়া স্বাভাবিক: "He came home. He ate. He slept." → "সে বাড়ি ফিরল, খেয়ে ঘুমিয়ে পড়ল।"

**মনে রাখার উপায়:** "চলিত এক রীতি, কর্তৃবাচ্যে সহজ, আপনি-তুমি বুঝে, খিদে পায় — ক্ষুধার্ত হই না।"

**পরীক্ষার ফাঁদ:** "The letter was written by Rina." → "চিঠিটি রিনা দ্বারা লিখিত হইয়াছিল।" — সাধু আর আক্ষরিক দুটো দোষ; ঠিক: **চিঠিটা রিনা লিখেছিল।**`,
      rules: [
        { formula: 'One register (চলিত) · passive → active where natural · আপনি / তুমি / তুই by context', note: 'স্বাভাবিক বাংলার নিয়ম।' },
        { formula: 'Feelings: I am hungry → খিদে পেয়েছে · Take a seat → বসুন (meaning, not words)', note: 'আক্ষরিক নয়।' },
      ],
      examples: [
        ex('চিঠিটা রিনা লিখেছিল।', 'The letter was written by Rina.', 'কর্তৃবাচ্য।'),
        ex('চোর ধরা পড়ল।', 'The thief was caught.', 'কর্তা অজানা।'),
        ex('আমার খিদে পেয়েছে।', 'I am feeling hungry.', 'অনুভূতি।'),
        ex('বসুন।', 'Take a seat.', 'আক্ষরিক নয়।'),
        ex('আপনি কি আমাকে সাহায্য করবেন?', 'Can you help me, sir?', 'আপনি।'),
        ex('আজ খুব ঠান্ডা পড়েছে।', 'It is very cold today.', 'ফাঁকা it বাদ।'),
      ],
      translate: [
        { bn: 'চিঠিটা রিনা লিখেছিল।', en: 'The letter was written by Rina.', note: 'আক্ষরিক "চিঠিটি রিনা দ্বারা লিখিত হয়েছিল।" নয়; বাংলায় কর্তৃবাচ্য স্বাভাবিক।' },
        { bn: 'আমার খিদে পেয়েছে।', en: 'I am feeling hungry.', note: 'আক্ষরিক "আমি ক্ষুধার্ত অনুভব করছি।" নয়; খিদে পাওয়া।' },
        { bn: 'বসুন।', en: 'Take a seat.', note: 'আক্ষরিক "একটা আসন নিন।" নয়; অর্থ-অনুবাদ।' },
        { bn: 'আজ খুব ঠান্ডা পড়েছে।', en: 'It is very cold today.' },
      ],
      rightWrong: [
        { wrong: 'Take a seat = take one chair with you.', right: 'Take a seat = please sit down.', why: 'অর্থ-অনুবাদ।' },
        { wrong: 'English has three words for "you", like Bengali.', right: 'English has one "you"; Bengali chooses between three forms.', why: 'আপনি / তুমি / তুই।' },
        { wrong: 'Every English passive must stay passive in Bengali.', right: 'Many English passives sound natural only as active sentences in Bengali.', why: 'কর্তৃবাচ্য।' },
      ],
      mistakes: [
        { title: 'সাধু-চলিত মিশ্রণ', body: '"গিয়াছিল … কিনেছে" — **একটাই রীতি** (চলিত)।' },
        { title: '"দ্বারা"-র ভিড়', body: 'সাধারণ অনুবাদে **কর্তৃবাচ্য:** "রিনা লিখেছিল"।' },
      ],
      realLife: 'ইংরেজি সিনেমার বাংলা সাবটাইটেলে "Take care" লেখা থাকে **"সাবধানে থেকো"** — "যত্ন নাও" নয়। অনুবাদ মানেই মানুষটা বাংলায় ঠিক কী বলত, সেটা খোঁজা।',
      revision: [
        'একটাই রীতি — চলিত; সাধু মেশানো গুরুচণ্ডালী।',
        'কর্মবাচ্য → কর্তৃবাচ্য যেখানে স্বাভাবিক; কর্তা অজানায় "ধরা পড়ল", "সারানো হয়েছে"।',
        'you → আপনি / তুমি / তুই — প্রসঙ্গ দেখে।',
        'অনুভূতি: খিদে পেয়েছে, ঠান্ডা লাগছে; Take a seat → বসুন।',
      ],
      items: [
        q('mcq', 1, 'ebtrans.natural', { prompt: { en: 'Take a seat.', bn: 'স্বাভাবিক বাংলা বাছো।' }, options: ['একটা আসন নিন।', 'বসুন।', 'সিট নিয়ে যান।'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থ উল্টো।'] }, 'অর্থ-অনুবাদ।'),
        q('mcq', 1, 'ebtrans.natural', { prompt: { en: 'I am feeling hungry.', bn: 'স্বাভাবিক বাংলা বাছো।' }, options: ['আমি ক্ষুধার্ত অনুভব করছি।', 'আমার খিদে পেয়েছে।', 'আমি খিদে হচ্ছি।'], answer: 1, whyWrong: ['কৃত্রিম।', null, 'ভুল।'] }, 'খিদে পাওয়া।'),
        q('mcq', 2, 'ebtrans.natural', { prompt: { en: 'The letter was written by Rina.', bn: 'স্বাভাবিক বাংলা বাছো।' }, options: ['চিঠিটি রিনা দ্বারা লিখিত হইয়াছিল।', 'চিঠিটা রিনা লিখেছিল।', 'চিঠি লিখেছিল রিনা দ্বারা।'], answer: 1, whyWrong: ['সাধু আর আক্ষরিক।', null, 'ভাঙা গঠন।'] }, 'কর্তৃবাচ্য।'),
        q('mcq', 2, 'ebtrans.natural', { prompt: { en: '(A student to the headmaster) Can you sign this form, sir?', bn: 'সম্বোধন বাছো।' }, options: ['তুই এই ফর্মে সই করবি?', 'আপনি কি এই ফর্মে সই করবেন, স্যার?', 'তুমি সই করো।'], answer: 1, whyWrong: ['অভদ্র।', null, 'আদেশ আর তুমি — বেমানান।'] }, 'আপনি।'),
        q('mcq', 3, 'ebtrans.natural', { prompt: { bn: 'কোন বাক্যে গুরুচণ্ডালী দোষ (সাধু-চলিত মিশ্রণ) আছে?' }, options: ['সে বাজারে গিয়েছিল আর মাছ কিনেছিল।', 'সে বাজারে গিয়াছিল আর মাছ কিনেছে।', 'সে বাজারে গিয়ে মাছ কিনল।'], answer: 1, whyWrong: ['চলিত।', null, 'চলিত।'] }, 'একটাই রীতি।'),
        q('mcq', 3, 'ebtrans.natural', { prompt: { en: 'The thief was caught.', bn: 'স্বাভাবিক বাংলা বাছো।' }, options: ['চোরটি ধৃত হইয়াছিল।', 'চোর ধরা পড়ল।', 'চোর কর্তৃক ধরা হলো।'], answer: 1, whyWrong: ['সাধু।', null, 'অর্থ উল্টো।'] }, 'কর্তা অজানা।'),
        q('fill', 1, 'ebtrans.natural', { prompt: { en: 'Mixing sadhu and cholit Bengali is called the guru-___ fault.', bn: 'রোমান হরফে লেখো (chandali)।' }, accept: ['chandali'] }, 'গুরুচণ্ডালী।'),
        q('fill', 2, 'ebtrans.natural', { prompt: { en: 'English has one word "___" where Bengali has apni, tumi and tui.', bn: 'ইংরেজি সর্বনাম।' }, accept: ['you'] }, 'you — এই নিয়ম।'),
        q('order', 1, 'ebtrans.natural', { prompt: { en: 'It is very cold today.', bn: 'বাংলা শব্দগুলো সাজাও।' }, answer: ['আজ', 'খুব', 'ঠান্ডা', 'পড়েছে'] }, 'it বাদ।'),
        q('order', 2, 'ebtrans.natural', { prompt: { en: 'The letter was written by Rina.', bn: 'স্বাভাবিক বাংলায় সাজাও।' }, answer: ['চিঠিটা', 'রিনা', 'লিখেছিল'] }, 'কর্তৃবাচ্য।'),
        q('order', 3, 'ebtrans.natural', { prompt: { en: 'He came home, ate and went to sleep.', bn: 'বাংলা শব্দগুলো সাজাও।' }, answer: ['সে', 'বাড়ি', 'ফিরে', 'খেয়ে', 'ঘুমিয়ে', 'পড়ল'] }, 'অসমাপিকা ক্রিয়ায় জোড়া।'),
        q('translate', 2, 'ebtrans.natural', { prompt: { bn: 'বসুন।' }, accept: ['Take a seat.', 'Please sit down.', 'Please have a seat.', 'Have a seat.', 'Please take a seat.', 'Sit down, please.'] }, 'উল্টো দিকে।'),
        q('translate', 3, 'ebtrans.natural', { prompt: { bn: 'চোর ধরা পড়ল।' }, accept: ['The thief was caught.', 'The thief got caught.', 'The thief has been caught.'] }, 'উল্টো দিকে — কর্মবাচ্য।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Idioms and set phrases', bn: 'ইংরেজি বাগ্‌ধারা — অর্থে অনুবাদ' },
      minutes: 10,
      concepts: ['ebtrans.idioms'],
      learn: 'ইংরেজি বাগ্‌ধারা (L5-05) আর বাঁধা বাক্যাংশ **শব্দে নয়, অর্থে** অনুবাদ করো — সম্ভব হলে বাংলার সমার্থক বাগ্‌ধারা দাও। "It is raining cats and dogs" → "মুষলধারে বৃষ্টি হচ্ছে" (বিড়াল-কুকুর নয়); "a piece of cake" → "জলের মতো সহজ"; "once in a blue moon" → "কালেভদ্রে"; "to break the ice" → "জড়তা কাটানো"; "out of station" (ভারতীয় ইংরেজি) → "শহরের বাইরে আছেন"। ইংরেজি প্রবাদেরও বাংলা জোড়া আছে: "Barking dogs seldom bite" → "যত গর্জে তত বর্ষে না"।',
      why: 'ইংরেজি অনুচ্ছেদে বাগ্‌ধারা থাকলে আক্ষরিক অনুবাদ পুরো অর্থ নষ্ট করে, আর পরীক্ষকের চোখে সেটাই সবচেয়ে বড় ভুল। বাংলা সমার্থক বাগ্‌ধারা দিতে পারলে অনুবাদ জীবন্ত আর সাবলীল হয় — এটাই উঁচু নম্বরের পার্থক্য।',
      concept: `**ইংরেজি বাগ্‌ধারা → বাংলা**

| ইংরেজি | ✗ আক্ষরিক | ✓ বাংলা |
|---|---|---|
| raining cats and dogs | বিড়াল-কুকুর বৃষ্টি | মুষলধারে বৃষ্টি |
| a piece of cake | এক টুকরো কেক | জলের মতো সহজ |
| once in a blue moon | নীল চাঁদে একবার | কালেভদ্রে |
| to break the ice | বরফ ভাঙা | জড়তা কাটানো / আলাপ শুরু করা |
| to beat around the bush | ঝোপের চারপাশে মারা | ধানাইপানাই করা / ঘুরিয়ে বলা |
| to cost an arm and a leg | হাত-পা খরচ | আকাশছোঁয়া দাম |
| under the weather | আবহাওয়ার নিচে | শরীরটা ভালো নেই |
| out of station | স্টেশনের বাইরে | শহরের বাইরে |

**প্রবাদ জোড়া**
| ইংরেজি | বাংলা |
|---|---|
| Barking dogs seldom bite. | যত গর্জে তত বর্ষে না। |
| Too many cooks spoil the broth. | অধিক সন্ন্যাসীতে গাজন নষ্ট। |
| Empty vessels make the most noise. | খালি কলসি বাজে বেশি। |
| A friend in need is a friend indeed. | অসময়ের বন্ধুই প্রকৃত বন্ধু। |`,
      explain: `**কীভাবে চিনবে এটা বাগ্‌ধারা?**
আক্ষরিক অর্থ প্রসঙ্গে **অর্থহীন** হলে — "It cost an arm and a leg" (কেউ হাত-পা দেয়নি) — বুঝবে এটা বাগ্‌ধারা। তখন প্রসঙ্গ থেকে অর্থ খোঁজো (L6-01)।

**বাংলা সমার্থক না জানলে:**
সরল অর্থ লেখো — "once in a blue moon" → "খুব কমই / কালেভদ্রে"; কিছু না মনে এলে "খুব কম সময়ে" — আক্ষরিক কখনো নয়।

**প্রবাদের জোড়া — হুবহু মিল নয়, ভাবের মিল:**
"Too many cooks spoil the broth" — রাঁধুনি আর ঝোল; "অধিক সন্ন্যাসীতে গাজন নষ্ট" — সন্ন্যাসী আর উৎসব। ছবি আলাদা, ভাব এক — বেশি লোক এক কাজে নাক গলালে কাজ নষ্ট।

**ভারতীয় ইংরেজির শব্দ:**
"out of station", "cousin brother", "prepone" — ভারতীয় ইংরেজি; বাংলায় অর্থ সোজা: "শহরের বাইরে", "খুড়তুতো/মাসতুতো দাদা", "এগিয়ে আনা"।

**মনে রাখার উপায়:** "আক্ষরিক অর্থ অর্থহীন হলে — বাগ্‌ধারা; বাংলা জোড়া দাও, না জানলে সরল অর্থ।"

**পরীক্ষার ফাঁদ:** "He visits us once in a blue moon." → "সে নীল চাঁদে একবার আসে।" ✗ — **সে কালেভদ্রে আমাদের বাড়ি আসে।**`,
      rules: [
        { formula: 'If the literal meaning makes no sense, it is an idiom: translate the meaning', note: 'বাগ্‌ধারা চেনা।' },
        { formula: 'Prefer a Bengali equivalent (যত গর্জে তত বর্ষে না); otherwise a plain meaning — never word for word', note: 'অনুবাদের ক্রম।' },
      ],
      examples: [
        ex('মুষলধারে বৃষ্টি হচ্ছে।', 'It is raining cats and dogs.', 'বাগ্‌ধারা।'),
        ex('অঙ্কটা জলের মতো সহজ।', 'The sum is a piece of cake.', 'বাগ্‌ধারা।'),
        ex('সে কালেভদ্রে আমাদের বাড়ি আসে।', 'He visits us once in a blue moon.', 'বাগ্‌ধারা।'),
        ex('নতুন বাড়িটার আকাশছোঁয়া দাম।', 'The new house cost an arm and a leg.', 'বাগ্‌ধারা।'),
        ex('যত গর্জে তত বর্ষে না।', 'Barking dogs seldom bite.', 'প্রবাদ জোড়া।'),
        ex('খালি কলসি বাজে বেশি।', 'Empty vessels make the most noise.', 'প্রবাদ জোড়া।'),
      ],
      translate: [
        { bn: 'মুষলধারে বৃষ্টি হচ্ছে।', en: 'It is raining cats and dogs.', note: 'আক্ষরিক "বিড়াল আর কুকুর বৃষ্টি হচ্ছে।" নয়; বাগ্‌ধারা — অর্থে।' },
        { bn: 'সে কালেভদ্রে আমাদের বাড়ি আসে।', en: 'He visits us once in a blue moon.', note: 'আক্ষরিক "সে নীল চাঁদে একবার আমাদের বাড়ি আসে।" নয়; বাগ্‌ধারা।' },
        { bn: 'খালি কলসি বাজে বেশি।', en: 'Empty vessels make the most noise.' },
        { bn: 'অসময়ের বন্ধুই প্রকৃত বন্ধু।', en: 'A friend in need is a friend indeed.' },
      ],
      rightWrong: [
        { wrong: '"A piece of cake" means a slice of cake here.', right: '"A piece of cake" means very easy here.', why: 'বাগ্‌ধারা।' },
        { wrong: '"Under the weather" means standing in the rain.', right: '"Under the weather" means feeling unwell.', why: 'বাগ্‌ধারা।' },
        { wrong: '"Out of station" means outside the railway station.', right: '"Out of station" means away from town.', why: 'ভারতীয় ইংরেজি।' },
      ],
      mistakes: [
        { title: 'বাগ্‌ধারার আক্ষরিক অনুবাদ', body: '"বিড়াল-কুকুর বৃষ্টি" — অর্থহীন; **মুষলধারে বৃষ্টি।**' },
        { title: 'প্রবাদে হুবহু ছবি খোঁজা', body: 'বাংলা জোড়ায় **ছবি আলাদা, ভাব এক** — সেটাই ঠিক অনুবাদ।' },
      ],
      realLife: 'অফিসের ইংরেজি ইমেলে বস লিখলেন "Let\'s not beat around the bush" — সহকর্মীকে বাংলায় বোঝাতে: **"উনি বলছেন, ঘুরিয়ে না বলে সোজাসুজি কথা বলো।"**',
      revision: [
        'আক্ষরিক অর্থ অর্থহীন → বাগ্‌ধারা।',
        'raining cats and dogs → মুষলধারে; a piece of cake → জলের মতো সহজ; once in a blue moon → কালেভদ্রে।',
        'প্রবাদ: Barking dogs … → যত গর্জে তত বর্ষে না; Empty vessels … → খালি কলসি বাজে বেশি।',
        'বাংলা জোড়া না জানলে সরল অর্থ — আক্ষরিক কখনো নয়।',
      ],
      items: [
        q('mcq', 1, 'ebtrans.idioms', { prompt: { en: 'It is raining cats and dogs.', bn: 'বাংলা বাছো।' }, options: ['বিড়াল আর কুকুর বৃষ্টি হচ্ছে।', 'মুষলধারে বৃষ্টি হচ্ছে।', 'বিড়াল-কুকুর ভিজছে।'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'আক্ষরিক।'] }, 'বাগ্‌ধারা।'),
        q('mcq', 1, 'ebtrans.idioms', { prompt: { en: 'The sum is a piece of cake.', bn: 'বাংলা বাছো।' }, options: ['অঙ্কটা এক টুকরো কেক।', 'অঙ্কটা জলের মতো সহজ।', 'অঙ্কটা মিষ্টি।'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থ ভুল।'] }, 'বাগ্‌ধারা।'),
        q('mcq', 2, 'ebtrans.idioms', { prompt: { en: 'He visits us once in a blue moon.', bn: 'বাংলা বাছো।' }, options: ['সে নীল চাঁদে একবার আসে।', 'সে কালেভদ্রে আমাদের বাড়ি আসে।', 'সে পূর্ণিমায় আসে।'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থ ভুল।'] }, 'কালেভদ্রে।'),
        q('mcq', 2, 'ebtrans.idioms', { prompt: { en: 'Empty vessels make the most noise.', bn: 'বাংলা প্রবাদ বাছো।' }, options: ['খালি কলসি বাজে বেশি।', 'যত গর্জে তত বর্ষে না।', 'অধিক সন্ন্যাসীতে গাজন নষ্ট।'], answer: 0, whyWrong: [null, 'Barking dogs-এর জোড়া।', 'Too many cooks-এর জোড়া।'] }, 'প্রবাদ জোড়া।'),
        q('mcq', 3, 'ebtrans.idioms', { prompt: { en: 'Mr Sen is out of station this week.', bn: 'বাংলা বাছো।' }, options: ['মিস্টার সেন এ সপ্তাহে স্টেশনের বাইরে দাঁড়িয়ে আছেন।', 'মিস্টার সেন এ সপ্তাহে শহরের বাইরে আছেন।', 'মিস্টার সেন স্টেশন মাস্টার।'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থ ভুল।'] }, 'ভারতীয় ইংরেজি।'),
        q('mcq', 3, 'ebtrans.idioms', { prompt: { en: 'Too many cooks spoil the broth.', bn: 'বাংলা প্রবাদ বাছো।' }, options: ['বেশি রাঁধুনি ঝোল নষ্ট করে।', 'অধিক সন্ন্যাসীতে গাজন নষ্ট।', 'খালি কলসি বাজে বেশি।'], answer: 1, whyWrong: ['আক্ষরিক — বাংলা প্রবাদ আছে।', null, 'অন্য প্রবাদ।'] }, 'ভাবের মিল।'),
        q('fill', 1, 'ebtrans.idioms', { prompt: { en: 'Barking dogs seldom ___.', bn: 'প্রবাদ পূর্ণ করো।' }, accept: ['bite'] }, 'প্রবাদ।'),
        q('fill', 2, 'ebtrans.idioms', { prompt: { en: '"Under the weather" means feeling ___.', bn: 'অর্থ লেখো।' }, accept: ['unwell', 'ill', 'sick'] }, 'বাগ্‌ধারা।'),
        q('order', 1, 'ebtrans.idioms', { prompt: { en: 'It is raining cats and dogs.', bn: 'বাংলা শব্দগুলো সাজাও।' }, answer: ['মুষলধারে', 'বৃষ্টি', 'হচ্ছে'] }, 'বাগ্‌ধারা।'),
        q('order', 2, 'ebtrans.idioms', { prompt: { en: 'A friend in need is a friend indeed.', bn: 'বাংলা প্রবাদ সাজাও।' }, answer: ['অসময়ের', 'বন্ধুই', 'প্রকৃত', 'বন্ধু'] }, 'প্রবাদ জোড়া।'),
        q('order', 3, 'ebtrans.idioms', { prompt: { en: 'The new house cost him an arm and a leg.', bn: 'বাংলা শব্দগুলো সাজাও।' }, answer: ['নতুন', 'বাড়িটা', 'কিনতে', 'তার', 'অনেক', 'টাকা', 'খরচ', 'হয়েছে'] }, 'অর্থ-অনুবাদ।'),
        q('translate', 2, 'ebtrans.idioms', { prompt: { bn: 'খালি কলসি বাজে বেশি।' }, accept: ['Empty vessels make the most noise.', 'Empty vessels make much noise.', 'Empty vessels make more noise.'] }, 'প্রবাদ — উল্টো দিকে।'),
        q('translate', 3, 'ebtrans.idioms', { prompt: { bn: 'অসময়ের বন্ধুই প্রকৃত বন্ধু।' }, accept: ['A friend in need is a friend indeed.'] }, 'প্রবাদ — উল্টো দিকে।'),
      ],
    }),
  ],
};
