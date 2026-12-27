'use strict';

/**
 * L6-10 Translation: Bengali to English (exam). Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: exam-style sentence translation (find the verb and subject, reorder SOV → SVO, add articles and
 * helping verbs); choosing tense and voice from Bengali clues (ছে / ছিল / ব / হয়েছে / হয়); idioms and
 * natural English instead of word-for-word (চোখে পড়া, মাথা খাটানো, হাত লাগানো); and paragraph translation
 * with consistent tense. Builds on L3-19 (patterns); all sentences here are new.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-10-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L6-10',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বাংলা থেকে ইংরেজি অনুবাদ (পরীক্ষার ধাঁচে): বাক্যের ক্রিয়া আর কর্তা খোঁজা, ক্রম বদলানো; বাংলা সংকেত দেখে কাল আর বাচ্য বাছা; শব্দে-শব্দে নয়, স্বাভাবিক ইংরেজি আর বাগ্‌ধারা; আর অনুচ্ছেদ অনুবাদে কাল ঠিক রাখা।',
    en: 'Bengali to English translation for exams: sentences, tense and voice, natural English and idioms, and paragraphs.',
  },
  prerequisites: ['L3-19', 'L4-01'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Sentence translation method', bn: 'বাক্য অনুবাদের পদ্ধতি' },
      minutes: 12,
      concepts: ['trans.method'],
      learn: 'পরীক্ষার অনুবাদে চার ধাপ: **১) ক্রিয়া খোঁজো** — বাংলা বাক্যের শেষে থাকে (খেলছে, গিয়েছিল); **২) কর্তা খোঁজো** — কে করছে (প্রায়ই বাদ থাকে: "বাড়ি যাচ্ছি" → I); **৩) ক্রম বদলাও** — বাংলা **কর্তা–কর্ম–ক্রিয়া (SOV)** → ইংরেজি **কর্তা–ক্রিয়া–কর্ম (SVO)**, তারপর স্থান, তারপর সময়; **৪) ফাঁক ভরাও** — বাংলায় যা নেই কিন্তু ইংরেজিতে লাগে: **a / an / the**, **is / am / are**, **সর্বনাম**, **বহুবচনের -s।** শেষে নিজেকে প্রশ্ন: "একজন ইংরেজভাষী কি এভাবে বলত?"',
      why: 'WBCS, Clerkship আর রাজ্যের প্রায় সব বর্ণনামূলক পরীক্ষায় বাংলা থেকে ইংরেজি অনুবাদ থাকে, আর নম্বরও ভালো। সবচেয়ে বেশি ভুল হয় শব্দের ক্রমে ("I rice eat"), article বাদ দেওয়ায়, আর be-ক্রিয়া বাদে ("He good boy")। চার ধাপের অভ্যাস থাকলে এই ভুলগুলো আপনা থেকে কমে।',
      concept: `**SOV → SVO + স্থান + সময়**

| বাংলা | ধাপ | ইংরেজি |
|---|---|---|
| বাবা রোজ সকালে বাজারে যান। | কর্তা বাবা · ক্রিয়া যান · স্থান বাজার · সময় রোজ সকালে | Father goes to the market every morning. |
| মেয়েটি গতকাল স্কুলে একটা বই হারিয়েছে। | কর্তা মেয়েটি · ক্রিয়া হারিয়েছে · কর্ম বই · স্থান স্কুল · সময় গতকাল | The girl lost a book at school yesterday. |
| আমরা আগামী রবিবার দিঘা যাব। | কর্তা আমরা · ক্রিয়া যাব · স্থান দিঘা · সময় রবিবার | We will go to Digha next Sunday. |

**বাংলায় নেই, ইংরেজিতে লাগে**

| ফাঁক | বাংলা | ইংরেজি |
|---|---|---|
| article | ছেলেটি ভালো। | **The** boy is good. |
| be-ক্রিয়া | সে শিক্ষক। | He **is** a teacher. |
| বাদ পড়া কর্তা | বাড়ি যাচ্ছি। | **I** am going home. |
| বহুবচন | অনেক বই | many book**s** |
| it / there | বৃষ্টি হচ্ছে। / ঘরে একটা বিড়াল আছে। | **It** is raining. / **There is** a cat in the room. |`,
      explain: `**"-টি / -টা" → the:**
"ছেলে**টি**", "বই**টা**" — নির্দিষ্ট → **the।** "একটা বই" → **a book।**

**"গতকাল" থাকলে present perfect নয়:**
"গতকাল হারিয়েছে" — বাংলায় "হারিয়েছে" হলেও ইংরেজিতে **lost** (yesterday-র সঙ্গে simple past; L2)।

**ক্রম — স্থান আগে, সময় পরে:**
- ✓ Father goes **to the market every morning।**
- ✗ Father goes every morning to the market. (চলে, তবে স্বাভাবিক ক্রম স্থান → সময়)

**যাওয়া — go to, কিন্তু go home:**
- go **to** school / the market / Digha
- go **home** (home-এর আগে to নয়)

**একটা অনুবাদ লেখার পরে উল্টো পরীক্ষা:**
নিজের ইংরেজি বাক্য আবার বাংলায় অনুবাদ করে দেখো — অর্থ মূল বাক্যের সঙ্গে মিলছে কিনা। কিছু বাদ পড়লে এখানেই ধরা পড়ে।

**মনে রাখার উপায়:** "ক্রিয়া → কর্তা → SVO → স্থান → সময় → ফাঁক ভরাও।"

**পরীক্ষার ফাঁদ:** "মেয়েটি গতকাল একটা বই হারিয়েছে।" → "The girl has lost a book yesterday." ✗ — **The girl lost a book yesterday.**`,
      rules: [
        { formula: 'Find verb → find subject → Subject + Verb + Object + Place + Time', note: 'চার ধাপ।' },
        { formula: 'Add what Bengali leaves out: a/an/the, is/am/are, pronoun, plural -s, it/there', note: 'ফাঁক ভরাও।' },
      ],
      examples: [
        ex('বাবা রোজ সকালে বাজারে যান।', 'Father goes to the market every morning.', 'SVO + স্থান + সময়।'),
        ex('মেয়েটি গতকাল স্কুলে একটা বই হারিয়েছে।', 'The girl lost a book at school yesterday.', 'yesterday — simple past — মনে রাখো।'),
        ex('আমরা আগামী রবিবার দিঘা যাব।', 'We will go to Digha next Sunday.', 'ভবিষ্যৎ।'),
        ex('বাড়ি যাচ্ছি।', 'I am going home.', 'বাদ পড়া কর্তা; home-এ to নয়।'),
        ex('বৃষ্টি হচ্ছে।', 'It is raining.', 'it — মনে রাখো।'),
        ex('ঘরে একটা বিড়াল আছে।', 'There is a cat in the room.', 'there is — মনে রাখো।'),
      ],
      translate: [
        { bn: 'মেয়েটি গতকাল স্কুলে একটা বই হারিয়েছে।', en: 'The girl lost a book at school yesterday.', literal: 'The girl has lost a book in school yesterday.', note: 'yesterday — simple past — মনে রাখো।' },
        { bn: 'বাবা রোজ সকালে বাজারে যান।', en: 'Father goes to the market every morning.' },
        { bn: 'বাড়ি যাচ্ছি।', en: 'I am going home.', literal: 'Going to home.', note: 'কর্তা আর home।' },
        { bn: 'আমরা আগামী রবিবার দিঘা যাব।', en: 'We will go to Digha next Sunday.' },
      ],
      rightWrong: [
        { wrong: 'I rice eat every day.', right: 'I eat rice every day.', why: 'SVO — মনে রাখো।' },
        { wrong: 'He good teacher.', right: 'He is a good teacher.', why: 'is আর a।' },
        { wrong: 'I am going to home.', right: 'I am going home.', why: 'home-এ to নয়।' },
      ],
      mistakes: [
        { title: 'বাংলার ক্রম রেখে দেওয়া', body: 'ক্রিয়াকে কর্তার ঠিক পরে আনো — **SVO।**' },
        { title: 'article আর be বাদ', body: 'বাংলায় নেই বলে বাদ দিও না — **a / the, is / are** ইংরেজিতে লাগে।' },
      ],
      realLife: 'অফিসে বাংলায় পাওয়া নির্দেশ ইংরেজি নোটে লিখতে: "আগামী সোমবার সব ফাইল জমা দিতে হবে" → **All files must be submitted next Monday.** — ক্রিয়া, কর্তা, ক্রম, ফাঁক।',
      revision: [
        'ক্রিয়া → কর্তা → SVO → স্থান → সময়।',
        '-টি / -টা → the; একটা → a / an।',
        'বাদ পড়া কর্তা, be-ক্রিয়া, বহুবচন, it / there — যোগ করো।',
        'yesterday / গতকাল → simple past; go home।',
      ],
      items: [
        q('mcq', 1, 'trans.method', { prompt: { bn: '"বাবা রোজ সকালে বাজারে যান।"' }, options: ['Father every morning market goes.', 'Father goes to the market every morning.', 'Father is go to market every morning.'], answer: 1, whyWrong: ['বাংলার ক্রম।', null, 'is go ✗ — মনে রাখো।'] }, 'SVO + স্থান + সময়।'),
        q('mcq', 1, 'trans.method', { prompt: { bn: '"বাড়ি যাচ্ছি।"' }, options: ['Going home.', 'I am going home.', 'I am going to home.'], answer: 1, whyWrong: ['কর্তা নেই।', null, 'home-এ to নয়।'] }, 'কর্তা যোগ।'),
        q('mcq', 2, 'trans.method', { prompt: { bn: '"মেয়েটি গতকাল একটা বই হারিয়েছে।"' }, options: ['The girl has lost a book yesterday.', 'The girl lost a book yesterday.', 'Girl lost book yesterday.'], answer: 1, whyWrong: ['yesterday-র সঙ্গে present perfect নয়।', null, 'article বাদ।'] }, 'simple past — এই নিয়ম।'),
        q('mcq', 2, 'trans.method', { prompt: { bn: '"ঘরে একটা বিড়াল আছে।"' }, options: ['A cat is room in.', 'There is a cat in the room.', 'In room cat have.'], answer: 1, whyWrong: ['ক্রম ভুল।', null, 'অর্থহীন।'] }, 'there is — এই নিয়ম।'),
        q('mcq', 3, 'trans.method', { prompt: { bn: 'বাংলা "-টি / -টা" ইংরেজিতে সাধারণত কী হয়?' }, options: ['a', 'the', 'nothing'], answer: 1, whyWrong: ['অনির্দিষ্ট।', null, 'article লাগে।'] }, 'নির্দিষ্ট — the।'),
        q('mcq', 3, 'trans.method', { prompt: { bn: 'ইংরেজি বাক্যে স্থান আর সময়ের স্বাভাবিক ক্রম কী?' }, options: ['Time, then place', 'Place, then time', 'Either — never matters'], answer: 1, whyWrong: ['কম স্বাভাবিক।', null, 'স্বাভাবিক ক্রম আছে।'] }, 'স্থান → সময়।'),
        q('fill', 1, 'trans.method', { prompt: { en: '___ is raining. (বৃষ্টি হচ্ছে।)', bn: 'কর্তা লেখো।' }, accept: ['It'] }, 'it — এই নিয়ম।'),
        q('fill', 2, 'trans.method', { prompt: { en: 'He ___ a good teacher. (সে ভালো শিক্ষক।)', bn: 'be-ক্রিয়া।' }, accept: ['is'] }, 'is — এই নিয়ম।'),
        q('error', 2, 'trans.method', { prompt: TAP, segments: ['The girl', 'has lost a book', 'at school yesterday.'], wrong: 1, fix: 'lost a book' }, 'yesterday — simple past — এই নিয়ম।'),
        q('error', 3, 'trans.method', { prompt: TAP, segments: ['We will go', 'to Digha', 'Sunday next coming.'], wrong: 2, fix: 'next Sunday.' }, 'next Sunday — এই নিয়ম।'),
        q('build', 2, 'trans.method', { prompt: { bn: '"আমরা আগামী রবিবার দিঘা যাব।" — শব্দ সাজাও।' }, words: ['We', 'will', 'go', 'to', 'Digha', 'next', 'Sunday'], accept: ['We will go to Digha next Sunday.'] }, 'SVO + স্থান + সময়।'),
        q('translate', 2, 'trans.method', { prompt: { bn: 'ছেলেটির বাবা একজন ডাক্তার।' }, accept: ['The boy\'s father is a doctor.', 'The father of the boy is a doctor.'] }, 'the, is, a — এই নিয়ম।'),
        q('translate', 3, 'trans.method', { prompt: { bn: 'মা প্রতিদিন রাতে আমাদের গল্প শোনান।' }, accept: ['Mother tells us stories every night.', 'Mother tells us a story every night.', 'My mother tells us stories every night.', 'Mother tells stories to us every night.', 'My mother tells us a story every night.', 'Every night, mother tells us stories.', 'Every night, my mother tells us stories.'] }, 'SVO + সময়।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Choosing tense and voice', bn: 'বাংলা সংকেত দেখে কাল আর বাচ্য' },
      minutes: 14,
      concepts: ['trans.tense_voice'],
      learn: 'বাংলা ক্রিয়ার শেষাংশই কাল বলে দেয়: **-ে / -ি / -ো** (করে, করি) → present simple; **-ছে / -ছি** (করছে) → present continuous; **-য়েছে / -েছে** (করেছে) → present perfect; **-ল / -লাম** (করল) → past simple; **-ছিল** (করছিল) → past continuous; **-েছিল** (করেছিল) → সাধারণত past simple (গতকাল গিয়েছিলাম = went yesterday), শুধু অন্য একটা অতীত কাজের **আগে** ঘটলে past perfect; **-বে / -ব** (করবে) → future। **ধরে** ("দু ঘণ্টা ধরে পড়ছে") → perfect continuous। **বাচ্য:** যখন কাজটা কোনো কিছুর ওপর করা হয় আর কে করল বলা নেই ("চুরি হয়েছে", "তৈরি করা হয়") → **কর্মবাচ্য** (is made, was stolen, has been stolen)।',
      why: 'অনুবাদের নম্বর সবচেয়ে বেশি কাটে কাল আর বাচ্যের ভুলে — "আমি পাঁচ বছর ধরে এখানে আছি" → "I am here for five years", বা "সেতুটা ১৯৪৩ সালে তৈরি হয়েছিল" → "The bridge made in 1943"। বাংলা ক্রিয়ার শেষাংশ চিনতে পারলে কাল আর বাচ্য প্রায় নিশ্চিতভাবে ঠিক হয়।',
      concept: `**ক্রিয়ার শেষাংশ → কাল**

| বাংলা | কাল | ইংরেজি |
|---|---|---|
| সে রোজ হাঁটে। | present simple | She walks every day. |
| সে এখন হাঁটছে। | present continuous | She is walking now. |
| সে সবে ফিরেছে। | present perfect | She has just returned. |
| সে গতকাল ফিরল। | past simple | She returned yesterday. |
| তখন সে রান্না করছিল। | past continuous | She was cooking then. |
| আমি পৌঁছানোর আগে ট্রেন ছেড়ে দিয়েছিল। | past perfect | The train had left before I arrived. |
| সে কাল আসবে। | future | She will come tomorrow. |
| সে দু ঘণ্টা ধরে পড়ছে। | present perfect continuous | She has been studying for two hours. |

**কর্মবাচ্যের সংকেত**

| বাংলা | ইংরেজি |
|---|---|
| এখানে চিনি তৈরি হয়। | Sugar is made here. |
| আমার সাইকেল চুরি হয়েছে। | My bicycle has been stolen. |
| সেতুটা ১৯৪৩ সালে তৈরি হয়েছিল। | The bridge was built in 1943. |
| কাল ফল প্রকাশিত হবে। | The results will be published tomorrow. |
| চিঠিটা লেখা হচ্ছে। | The letter is being written. |`,
      explain: `**"আছি … ধরে / থেকে" — present perfect (continuous):**
- "আমি পাঁচ বছর **ধরে** এখানে **আছি**।" → I **have been** here **for** five years. (I am here for five years ✗)
- "২০২০ **থেকে** সে এখানে কাজ **করছে**।" → She **has been working** here **since** 2020.

**"-ছে" কিন্তু অভ্যাস নয়:**
"সে এখন খাচ্ছে" → is eating; কিন্তু "সে রোজ ভাত খায়" → eats। শেষাংশের সঙ্গে সময়-শব্দও মেলাও।

**বাংলা "-য়েছে" + অতীতের সময় → past simple:**
"সে ২০১৫ সালে পাশ **করেছে**" → She **passed** in 2015. (নির্দিষ্ট অতীত সময়)

**কর্মবাচ্য — be + V3, কালের রূপে be:**
| কাল | be |
|---|---|
| present | is / are + V3 |
| past | was / were + V3 |
| present perfect | has / have been + V3 |
| future | will be + V3 |
| continuous | is being / was being + V3 |

**কে করল জানা নেই → কর্মবাচ্য সবচেয়ে স্বাভাবিক:** "চুরি হয়েছে" → "has been stolen" (কে চুরি করল জানা নেই)।

**মনে রাখার উপায়:** "শেষাংশে কাল, 'হয়'-এ বাচ্য, 'ধরে-থেকে'-তে perfect।"

**পরীক্ষার ফাঁদ:** "আমি পাঁচ বছর ধরে এখানে আছি।" → "I am here for five years." ✗ — **I have been here for five years.**`,
      rules: [
        { formula: '-ছে → is -ing · -েছে → has V3 · -ল → V2 · -ছিল → was -ing · -েছিল → V2 (আরেক অতীত কাজের আগে হলে had V3) · -বে → will · ধরে / থেকে → has been', note: 'শেষাংশ → কাল।' },
        { formula: 'হয় / হয়েছে / হবে, or unknown doer → passive: be (in the right tense) + V3', note: 'কর্মবাচ্যের সংকেত।' },
      ],
      examples: [
        ex('সে দু ঘণ্টা ধরে পড়ছে।', 'She has been studying for two hours.', 'ধরে → perfect continuous।'),
        ex('আমি পৌঁছানোর আগে ট্রেন ছেড়ে দিয়েছিল।', 'The train had left before I arrived.', 'past perfect — মনে রাখো।'),
        ex('আমার সাইকেল চুরি হয়েছে।', 'My bicycle has been stolen.', 'কর্মবাচ্য।'),
        ex('সেতুটা ১৯৪৩ সালে তৈরি হয়েছিল।', 'The bridge was built in 1943.', 'অতীত কর্মবাচ্য।'),
        ex('কাল ফল প্রকাশিত হবে।', 'The results will be published tomorrow.', 'ভবিষ্যৎ কর্মবাচ্য।'),
        ex('চিঠিটা লেখা হচ্ছে।', 'The letter is being written.', 'continuous কর্মবাচ্য।'),
      ],
      translate: [
        { bn: 'আমি পাঁচ বছর ধরে এখানে আছি।', en: 'I have been here for five years.', literal: 'I am here for five years.', note: 'ধরে → present perfect।' },
        { bn: 'আমার সাইকেল চুরি হয়েছে।', en: 'My bicycle has been stolen.' },
        { bn: 'সেতুটা ১৯৪৩ সালে তৈরি হয়েছিল।', en: 'The bridge was built in 1943.' },
        { bn: 'কাল ফল প্রকাশিত হবে।', en: 'The results will be published tomorrow.' },
      ],
      rightWrong: [
        { wrong: 'I am here for five years.', right: 'I have been here for five years.', why: 'ধরে → present perfect।' },
        { wrong: 'The bridge made in 1943.', right: 'The bridge was built in 1943.', why: 'কর্মবাচ্যে was।' },
        { wrong: 'She has passed in 2015.', right: 'She passed in 2015.', why: 'নির্দিষ্ট সাল → past simple।' },
      ],
      mistakes: [
        { title: '"ধরে / থেকে"-তে present', body: '**for / since** থাকলে **has / have (been)** — am / is নয়।' },
        { title: 'কর্মবাচ্যে be বাদ', body: '"was built", "has been stolen" — be-এর রূপ কাল অনুযায়ী।' },
      ],
      realLife: 'ব্যাংকের বাংলা নোটিস "আপনার আবেদন গৃহীত হয়েছে" ইংরেজিতে **"Your application has been accepted."** — "হয়েছে" দেখেই কর্মবাচ্য আর present perfect।',
      revision: [
        'হাঁটে → walks; হাঁটছে → is walking; ফিরেছে → has returned; ফিরল → returned।',
        'করছিল → was -ing; করেছিল → did (আরেক অতীত কাজের আগে হলে had done); করবে → will।',
        'ধরে / থেকে → has been (+ -ing) for / since।',
        'হয় / হয়েছে / হবে → be + V3।',
      ],
      items: [
        q('mcq', 1, 'trans.tense_voice', { prompt: { bn: '"সে এখন হাঁটছে।"' }, options: ['She walks now.', 'She is walking now.', 'She walked now.'], answer: 1, whyWrong: ['অভ্যাস।', null, 'অতীত।'] }, '-ছে → continuous।'),
        q('mcq', 1, 'trans.tense_voice', { prompt: { bn: '"আমার সাইকেল চুরি হয়েছে।"' }, options: ['My bicycle has stolen.', 'My bicycle has been stolen.', 'My bicycle stealing.'], answer: 1, whyWrong: ['been বাদ — অর্থ উল্টো।', null, 'ভুল।'] }, 'কর্মবাচ্য।'),
        q('mcq', 2, 'trans.tense_voice', { prompt: { bn: '"আমি পাঁচ বছর ধরে এখানে আছি।"' }, options: ['I am here for five years.', 'I have been here for five years.', 'I was here since five years.'], answer: 1, whyWrong: ['ধরে — perfect লাগে।', null, 'since নয়, for।'] }, 'present perfect — এই নিয়ম।'),
        q('mcq', 2, 'trans.tense_voice', { prompt: { bn: '"আমি পৌঁছানোর আগে ট্রেন ছেড়ে দিয়েছিল।"' }, options: ['The train left before I had arrived.', 'The train had left before I arrived.', 'The train has left before I arrived.'], answer: 1, whyWrong: ['আগের কাজে had।', null, 'present perfect মেলে না।'] }, 'past perfect — এই নিয়ম।'),
        q('mcq', 3, 'trans.tense_voice', { prompt: { bn: '"চিঠিটা লেখা হচ্ছে।"' }, options: ['The letter is writing.', 'The letter is being written.', 'The letter has written.'], answer: 1, whyWrong: ['চিঠি নিজে লেখে না।', null, 'ভুল।'] }, 'is being + V3 — এই নিয়ম।'),
        q('mcq', 3, 'trans.tense_voice', { prompt: { bn: '"সে ২০১৫ সালে মাধ্যমিক পাশ করেছে।"' }, options: ['She has passed Madhyamik in 2015.', 'She passed Madhyamik in 2015.', 'She is passing Madhyamik in 2015.'], answer: 1, whyWrong: ['নির্দিষ্ট সালে present perfect নয়।', null, 'ভুল।'] }, 'past simple — এই নিয়ম।'),
        q('fill', 1, 'trans.tense_voice', { prompt: { en: 'The results will ___ published tomorrow.', bn: 'ভবিষ্যৎ কর্মবাচ্য।' }, accept: ['be'] }, 'will be + V3 — এই নিয়ম।'),
        q('fill', 2, 'trans.tense_voice', { prompt: { en: 'She has been working here ___ 2020.', bn: '"থেকে"' }, accept: ['since'] }, 'since — এই নিয়ম।'),
        q('error', 2, 'trans.tense_voice', { prompt: TAP, segments: ['The bridge', 'made', 'in 1943.'], wrong: 1, fix: 'was built' }, 'কর্মবাচ্য।'),
        q('error', 3, 'trans.tense_voice', { prompt: TAP, segments: ['She is studying', 'for two hours', 'without a break.'], wrong: 0, fix: 'She has been studying' }, 'ধরে → perfect continuous।'),
        q('correct', 2, 'trans.tense_voice', { prompt: { en: 'Sugar makes here.', bn: '"এখানে চিনি তৈরি হয়।" — ঠিক করে লেখো।' }, accept: ['Sugar is made here.', 'Sugar is produced here.', 'Sugar is manufactured here.'] }, 'is + V3 — এই নিয়ম।'),
        q('translate', 2, 'trans.tense_voice', { prompt: { bn: 'তখন মা রান্না করছিলেন।' }, accept: ['Mother was cooking then.', 'My mother was cooking then.', 'At that time, mother was cooking.', 'At that time, my mother was cooking.', 'Mother was cooking at that time.', 'My mother was cooking at that time.'] }, 'past continuous — এই নিয়ম।'),
        q('translate', 3, 'trans.tense_voice', { prompt: { bn: 'সেতুটা ১৯৪৩ সালে তৈরি হয়েছিল।' }, accept: ['The bridge was built in 1943.', 'The bridge was constructed in 1943.', 'The bridge was made in 1943.'] }, 'past passive — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Idioms and natural English', bn: 'শব্দে-শব্দে নয় — স্বাভাবিক ইংরেজি' },
      minutes: 12,
      concepts: ['trans.natural'],
      learn: 'বাংলার অনেক বাক্যাংশ শব্দে-শব্দে অনুবাদ করলে ইংরেজিতে হাস্যকর বা অর্থহীন হয়। নিয়ম: **অর্থ অনুবাদ করো, শব্দ নয়।** "চোখে পড়ল" → noticed (fell in eyes ✗); "মাথা খাটাও" → use your brain / think (work your head ✗); "হাত লাগাও" → lend a hand / help; "মন খারাপ" → upset / sad; "জ্বর হয়েছে" → have a fever (fever has come ✗); "বকা দেওয়া" → scold; "ছবি তোলা" → take a photo; "পরীক্ষা দেওয়া" → take / sit an exam (give exam — ভারতীয় কথ্য, পরীক্ষায় এড়াও)।',
      why: 'বাংলা-ভাষী লেখকদের ইংরেজিতে সবচেয়ে চোখে পড়া দুর্বলতা হলো আক্ষরিক অনুবাদ — "I gave exam", "He ate a scolding", "My head is spinning around"। ব্যাকরণ ঠিক থাকলেও এগুলো অস্বাভাবিক, আর পরীক্ষক "unidiomatic"-এর জন্য নম্বর কাটেন। ২০–৩০টা চেনা বাক্যাংশের ঠিক ইংরেজি জানলে অনুবাদ অনেক স্বাভাবিক হয়।',
      concept: `**চেনা বাক্যাংশ — আক্ষরিক বনাম স্বাভাবিক**

| বাংলা | ✗ আক্ষরিক | ✓ স্বাভাবিক |
|---|---|---|
| চোখে পড়ল | fell in my eyes | I noticed |
| মাথা খাটাও | work your head | use your brain / think carefully |
| হাত লাগাও | put hand | lend a hand / help |
| মন খারাপ | mind is bad | I am upset / I feel low |
| জ্বর হয়েছে | fever has come | I have a fever |
| বকা খেল | ate a scolding | was scolded |
| ছবি তোলো | lift a photo | take a photo |
| পরীক্ষা দেব | I will give the exam | I will take / sit the exam |
| দেরি হয়ে গেল | late has happened | I am late / It got late |
| মাথা ধরেছে | head has caught | I have a headache |
| কথা দিলাম | I gave word | I promise |
| ভিড় হয়েছে | crowd has happened | It is crowded / There is a crowd |

**বাংলা প্রবাদ → ইংরেজি সমার্থক (L5-05)**
| বাংলা | ইংরেজি |
|---|---|
| যত গর্জে তত বর্ষে না | Barking dogs seldom bite. |
| নাচতে না জানলে উঠান বাঁকা | A bad workman blames his tools. |
| অতি লোভে তাঁতি নষ্ট | Greed is the root of all evil. / Grasp all, lose all. |`,
      explain: `**"হওয়া" — ইংরেজিতে প্রায়ই have বা be:**
- জ্বর **হয়েছে** → I **have** a fever.
- দেরি **হলো** → I **am** late. / It **got** late.
- ভিড় **হয়েছে** → It **is** crowded.
বাংলার "হওয়া"-কে সবসময় "happen" করা ভুল।

**"দেওয়া" — ক্রিয়া বদলায়:**
| বাংলা | ইংরেজি |
|---|---|
| পরীক্ষা দেওয়া | take an exam |
| বকা দেওয়া | scold |
| কথা দেওয়া | promise |
| উত্তর দেওয়া | answer / reply |
| ধন্যবাদ দেওয়া | thank |

**প্রবাদ — সমার্থক না জানলে অর্থ লেখো:**
"যত গর্জে তত বর্ষে না" — ইংরেজি প্রবাদ মনে না এলে: "Those who make big threats rarely act on them." শব্দে-শব্দে ("As much thunders, that much does not rain") নয়।

**ভারতীয় ইংরেজির কথ্য রূপ — পরীক্ষায় এড়াও:**
"give exam", "pass out from college" (= graduate), "prepone", "do one thing" — কথ্যে চলে, লিখিত আদর্শ ইংরেজিতে নয়।

**মনে রাখার উপায়:** "অর্থ অনুবাদ করো, শব্দ নয় — হওয়া মানেই happen নয়, দেওয়া মানেই give নয়।"

**পরীক্ষার ফাঁদ:** "আমার জ্বর হয়েছে।" → "Fever has come to me." ✗ — **I have a fever.**`,
      rules: [
        { formula: 'Translate the meaning, not the words: চোখে পড়া → notice · হাত লাগানো → help · মাথা ধরা → have a headache', note: 'স্বাভাবিক ইংরেজি।' },
        { formula: 'হওয়া → have / be (not "happen") · দেওয়া → take / scold / promise (not always "give")', note: 'দুই ফাঁদ-ক্রিয়া।' },
      ],
      examples: [
        ex('হঠাৎ একটা পুরোনো চিঠি আমার চোখে পড়ল।', 'Suddenly I noticed an old letter.', 'চোখে পড়া → notice।'),
        ex('একটু হাত লাগাও।', 'Please lend a hand.', 'হাত লাগানো → help।'),
        ex('আমার মাথা ধরেছে।', 'I have a headache.', 'have — মনে রাখো।'),
        ex('দেরি করার জন্য সে বকা খেল।', 'He was scolded for being late.', 'কর্মবাচ্য।'),
        ex('আমি আগামী মাসে পরীক্ষা দেব।', 'I will take the exam next month.', 'take an exam — মনে রাখো।'),
        ex('কথা দিলাম, কাল আসব।', 'I promise I will come tomorrow.', 'promise — মনে রাখো।'),
      ],
      translate: [
        { bn: 'আমার জ্বর হয়েছে।', en: 'I have a fever.', literal: 'Fever has come to me.', note: 'হওয়া → have।' },
        { bn: 'হঠাৎ একটা পুরোনো চিঠি আমার চোখে পড়ল।', en: 'Suddenly I noticed an old letter.', literal: 'Suddenly an old letter fell in my eyes.', note: 'notice — মনে রাখো।' },
        { bn: 'দেরি করার জন্য সে বকা খেল।', en: 'He was scolded for being late.' },
        { bn: 'আমি আগামী মাসে পরীক্ষা দেব।', en: 'I will take the exam next month.' },
      ],
      rightWrong: [
        { wrong: 'Fever has come to me.', right: 'I have a fever.', why: 'have — মনে রাখো।' },
        { wrong: 'He ate a scolding from his father.', right: 'He was scolded by his father.', why: 'স্বাভাবিক ইংরেজি।' },
        { wrong: 'I will give the exam next month.', right: 'I will take the exam next month.', why: 'take an exam — মনে রাখো।' },
      ],
      mistakes: [
        { title: '"হওয়া"-কে happen', body: 'জ্বর হওয়া — **have;** দেরি হওয়া — **be late;** ভিড় হওয়া — **be crowded।**' },
        { title: 'প্রবাদের আক্ষরিক অনুবাদ', body: 'ইংরেজি সমার্থক প্রবাদ, না জানলে **সরল অর্থ।**' },
      ],
      realLife: 'বিদেশি অতিথিকে বলতে হলে "একটু বসুন, চা খেয়ে যান" → **"Please have a seat and have some tea."** — "sit a little, eat tea" নয়। স্বাভাবিক ইংরেজিই ভদ্রতা।',
      revision: [
        'অর্থ অনুবাদ করো, শব্দ নয়।',
        'চোখে পড়া → notice; হাত লাগানো → lend a hand; মাথা ধরা → have a headache।',
        'হওয়া → have / be; দেওয়া → take / scold / promise।',
        'give exam, pass out — পরীক্ষার লেখায় এড়াও।',
      ],
      items: [
        q('mcq', 1, 'trans.natural', { prompt: { bn: '"আমার মাথা ধরেছে।"' }, options: ['My head has caught.', 'I have a headache.', 'Head is catching me.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থহীন।'] }, 'have a headache — এই নিয়ম।'),
        q('mcq', 1, 'trans.natural', { prompt: { bn: '"একটু হাত লাগাও।"' }, options: ['Put a little hand.', 'Please lend a hand.', 'Give your hands.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থ বদলাল।'] }, 'lend a hand — এই নিয়ম।'),
        q('mcq', 2, 'trans.natural', { prompt: { bn: '"হঠাৎ একটা পুরোনো চিঠি চোখে পড়ল।"' }, options: ['Suddenly an old letter fell in my eyes.', 'Suddenly I noticed an old letter.', 'Suddenly my eyes fell an old letter.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'আক্ষরিক।'] }, 'notice — এই নিয়ম।'),
        q('mcq', 2, 'trans.natural', { prompt: { bn: '"আমি আগামী মাসে পরীক্ষা দেব।" — আদর্শ লিখিত ইংরেজি?' }, options: ['I will give the exam next month.', 'I will take the exam next month.', 'I will donate the exam next month.'], answer: 1, whyWrong: ['কথ্য ভারতীয় রূপ।', null, 'অর্থহীন।'] }, 'take an exam — এই নিয়ম।'),
        q('mcq', 3, 'trans.natural', { prompt: { bn: '"নাচতে না জানলে উঠান বাঁকা" — ইংরেজি সমার্থক?' }, options: ['A bad workman blames his tools.', 'If you cannot dance, the courtyard is bent.', 'Barking dogs seldom bite.'], answer: 0, whyWrong: [null, 'আক্ষরিক।', 'অন্য প্রবাদ।'] }, 'সমার্থক প্রবাদ।'),
        q('mcq', 3, 'trans.natural', { prompt: { bn: '"দেরি করার জন্য সে বকা খেল।"' }, options: ['He ate a scolding for being late.', 'He was scolded for being late.', 'He scolded for late.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থ উল্টো, গঠন ভুল।'] }, 'was scolded — এই নিয়ম।'),
        q('fill', 1, 'trans.natural', { prompt: { en: 'I ___ a fever. (আমার জ্বর হয়েছে।)', bn: 'ঠিক ক্রিয়া।' }, accept: ['have'] }, 'have — এই নিয়ম।'),
        q('fill', 2, 'trans.natural', { prompt: { en: 'Please ___ a photo of us. (আমাদের একটা ছবি তোলো।)', bn: 'ঠিক ক্রিয়া।' }, accept: ['take', 'click'] }, 'take a photo — এই নিয়ম।'),
        q('error', 2, 'trans.natural', { prompt: TAP, segments: ['Yesterday', 'fever came to me,', 'so I stayed at home.'], wrong: 1, fix: 'I had a fever,' }, 'have — এই নিয়ম।'),
        q('error', 3, 'trans.natural', { prompt: TAP, segments: ['I gave my word', 'that I will come', 'to your wedding.'], wrong: 1, fix: 'that I would come' }, 'gave অতীত, তাই পরীক্ষার নিয়মে পরের অংশে will নয়, would: I gave my word that I would come. (give one\'s word = কথা দেওয়া)'),
        q('correct', 2, 'trans.natural', { prompt: { en: 'My mind is bad today.', bn: '"আজ আমার মন খারাপ।" — স্বাভাবিক ইংরেজি লেখো।' }, accept: ['I am upset today.', 'I feel sad today.', 'I am sad today.', 'I feel low today.', 'I am feeling low today.', 'I am in a bad mood today.', 'I am feeling sad today.', 'I am feeling upset today.'] }, 'upset / sad — এই নিয়ম।'),
        q('translate', 2, 'trans.natural', { prompt: { bn: 'কথা দিলাম, কাল আসব।' }, accept: ['I promise I will come tomorrow.', 'I promise to come tomorrow.', 'I promise that I will come tomorrow.'] }, 'promise — এই নিয়ম।'),
        q('translate', 3, 'trans.natural', { prompt: { bn: 'স্টেশনে খুব ভিড় হয়েছে।' }, accept: ['The station is very crowded.', 'It is very crowded at the station.', 'There is a big crowd at the station.', 'There is a huge crowd at the station.', 'The station is overcrowded.', 'There is a large crowd at the station.'] }, 'be crowded — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Paragraph translation', bn: 'অনুচ্ছেদ অনুবাদ' },
      minutes: 16,
      concepts: ['trans.paragraph'],
      learn: 'পরীক্ষায় প্রায়ই ৫–৮ বাক্যের বাংলা অনুচ্ছেদ দেওয়া থাকে। পদ্ধতি: **১) পুরোটা একবার পড়ো** — বিষয় আর মূল কাল বোঝো (গল্প → অতীত; সাধারণ সত্য → বর্তমান); **২) বাক্য ধরে অনুবাদ** — প্রতিটায় Part 1-এর চার ধাপ; **৩) জোড়া লাগাও** — বাংলার "আর, কিন্তু, তাই, তারপর"-এর জায়গায় and, but, so, then; দরকার হলে দুটো ছোট বাক্য এক করো; **৪) কাল মেলাও** — পুরো অনুচ্ছেদে কাল এক রাখো (বাংলা গল্পে প্রায়ই বর্তমান কালে বর্ণনা থাকে — "সে আসে, বসে" — ইংরেজিতে অতীতে লেখো); **৫) শেষ পাঠ** — article, বহুবচন, বানান।',
      why: 'অনুচ্ছেদ অনুবাদে এক-একটা বাক্য ঠিক হলেও পুরোটা জোড়া লাগাতে গিয়ে কাল লাফায় আর লেখা ভাঙা-ভাঙা দেখায়। বিশেষ করে বাংলা গল্পের "ঐতিহাসিক বর্তমান" ("রাজা বনে যান, দেখেন …") হুবহু বর্তমানে অনুবাদ করলে ইংরেজিতে অস্বাভাবিক লাগে। এই অংশ পুরো অনুচ্ছেদের ধারাবাহিকতা শেখায়।',
      concept: `**নমুনা অনুচ্ছেদ (গল্প)**

> **বাংলা:** গত রবিবার আমরা বেলুড় মঠে গিয়েছিলাম। সকাল থেকেই আকাশ মেঘলা ছিল। মঠে পৌঁছে আমরা গঙ্গার ধারে বসি। চারদিক খুব শান্ত। হঠাৎ বৃষ্টি শুরু হলো, তাই আমরা একটা গাছের নিচে আশ্রয় নিলাম। বিকেলে আমরা বাড়ি ফিরলাম।

> **ইংরেজি:** Last Sunday, we went to Belur Math. The sky had been cloudy since morning. After reaching the Math, we sat on the bank of the Ganga. Everything around was very peaceful. Suddenly it started to rain, so we took shelter under a tree. In the afternoon, we returned home.

| লক্ষ করো | কেন |
|---|---|
| "বসি" (বর্তমান) → sat | গল্প অতীতে — কাল এক রাখো |
| "শান্ত" → was very peaceful | বর্ণনাও অতীতে |
| "সকাল থেকেই … ছিল" → had been … since morning | থেকে + অতীত → past perfect |
| "পৌঁছে" → After reaching | অসমাপিকা → after + -ing |
| "তাই" → so | সংযোজক |

**নমুনা অনুচ্ছেদ (সাধারণ সত্য)**
> **বাংলা:** গাছ আমাদের বন্ধু। গাছ অক্সিজেন দেয় আর মাটি ধরে রাখে। গাছ না থাকলে পৃথিবী মরুভূমি হয়ে যেত।

> **ইংরেজি:** Trees are our friends. They give us oxygen and hold the soil together. Without trees, the earth would turn into a desert.

| লক্ষ করো | কেন |
|---|---|
| পুরোটা present | চিরসত্য |
| দ্বিতীয় "গাছ" → They | একই শব্দ বারবার নয় |
| "না থাকলে … হয়ে যেত" → Without …, would turn | কাল্পনিক শর্ত (L4-08) |`,
      explain: `**বাংলার অসমাপিকা ক্রিয়া (-এ, -য়ে):**
"মঠে **পৌঁছে** আমরা বসলাম" → **After reaching** the Math, we sat … / **When we reached** the Math, we sat …
"খেয়ে দেয়ে ঘুমোলাম" → **After eating**, I slept. / I ate and slept.

**ঐতিহাসিক বর্তমান → অতীত:**
বাংলা গল্প: "রাজা বনে **যান**। সেখানে এক সাধুকে **দেখেন**।"
ইংরেজি: "The king **went** to the forest. There he **saw** a sage."

**ছোট বাক্য জোড়া:**
"বৃষ্টি শুরু হলো। আমরা গাছের নিচে দাঁড়ালাম।" → "It started to rain, **so** we stood under a tree." — দুটো বাক্য এক করলে লেখা মসৃণ হয়, কিন্তু অর্থ বদলাবে না।

**নাম আর জায়গা — বানান:**
Belur Math, the Ganga, Howrah Bridge, Durga Puja — নামের আগে the লাগবে কিনা (the Ganga ✓, the Kolkata ✗)।

**শেষ পাঠের তালিকা:**
✓ কাল এক · ✓ article · ✓ বহুবচন -s · ✓ সংযোজক · ✓ বানান · ✓ বাদ পড়া বাক্য নেই

**মনে রাখার উপায়:** "আগে পুরোটা পড়ো, কাল ঠিক করো, বাক্য ধরে লেখো, জোড়া লাগাও, শেষে মেলাও।"

**পরীক্ষার ফাঁদ:** "মঠে পৌঁছে আমরা গঙ্গার ধারে বসি" → "We reach the Math and sit …" — গল্প অতীতে: **After reaching the Math, we sat on the bank of the Ganga.**`,
      rules: [
        { formula: 'Read all → fix the main tense → translate sentence by sentence → join with and/but/so → check', note: 'অনুচ্ছেদ অনুবাদের ধাপ।' },
        { formula: 'Bengali story present (যান, দেখেন) → English past · অসমাপিকা (-এ) → after + -ing / when …', note: 'দুই বিশেষ নিয়ম।' },
      ],
      examples: [
        ex('গত রবিবার আমরা বেলুড় মঠে গিয়েছিলাম।', 'Last Sunday, we went to Belur Math.', 'অতীত।'),
        ex('মঠে পৌঁছে আমরা গঙ্গার ধারে বসলাম।', 'After reaching the Math, we sat on the bank of the Ganga.', 'অসমাপিকা + অতীত।'),
        ex('সকাল থেকেই আকাশ মেঘলা ছিল।', 'The sky had been cloudy since morning.', 'past perfect — মনে রাখো।'),
        ex('হঠাৎ বৃষ্টি শুরু হলো, তাই আমরা একটা গাছের নিচে আশ্রয় নিলাম।', 'Suddenly it started to rain, so we took shelter under a tree.', 'so — মনে রাখো।'),
        ex('ওরা আমাদের অক্সিজেন দেয় আর মাটি ধরে রাখে।', 'They give us oxygen and hold the soil together.', 'চিরসত্য।'),
        ex('গাছ না থাকলে পৃথিবী মরুভূমি হয়ে যেত।', 'Without trees, the earth would turn into a desert.', 'কাল্পনিক শর্ত।'),
      ],
      translate: [
        { bn: 'মঠে পৌঁছে আমরা গঙ্গার ধারে বসলাম।', en: 'After reaching the Math, we sat on the bank of the Ganga.', literal: 'Reaching the Math we sit on the Ganga side.', note: 'গল্পে অতীত।' },
        { bn: 'হঠাৎ বৃষ্টি শুরু হলো, তাই আমরা একটা গাছের নিচে আশ্রয় নিলাম।', en: 'Suddenly it started to rain, so we took shelter under a tree.' },
        { bn: 'গাছ না থাকলে পৃথিবী মরুভূমি হয়ে যেত।', en: 'Without trees, the earth would turn into a desert.' },
        { bn: 'বিকেলে আমরা বাড়ি ফিরলাম।', en: 'In the afternoon, we returned home.' },
      ],
      rightWrong: [
        { wrong: 'The king goes to the forest. There he saw a sage.', right: 'The king went to the forest. There he saw a sage.', why: 'কাল এক।' },
        { wrong: 'We returned to home in the afternoon.', right: 'We returned home in the afternoon.', why: 'home-এ to নয়।' },
        { wrong: 'We sat on the bank of Ganga.', right: 'We sat on the bank of the Ganga.', why: 'নদীর নামে the।' },
      ],
      mistakes: [
        { title: 'গল্পের বর্তমান হুবহু', body: 'বাংলা গল্পে "যান, দেখেন" — ইংরেজিতে **went, saw।**' },
        { title: 'বাক্য বাদ পড়া', body: 'শেষ পাঠে বাংলার প্রতিটা বাক্য গুনে মেলাও — একটাও বাদ নয়।' },
      ],
      realLife: 'বাংলায় লেখা অভিযোগ বা ঘটনার বিবরণ অফিসে ইংরেজিতে জমা দিতে হলে ঠিক এই পদ্ধতি — পুরোটা পড়ে কাল ঠিক করা, বাক্য ধরে অনুবাদ, তারপর জোড়া লাগিয়ে মসৃণ করা।',
      revision: [
        'পুরোটা পড়ো → মূল কাল ঠিক করো (গল্প — অতীত; সত্য — বর্তমান)।',
        'বাক্য ধরে অনুবাদ, তারপর and / but / so দিয়ে জোড়া।',
        'বাংলা গল্পের বর্তমান → ইংরেজি অতীত; -এ অসমাপিকা → after + -ing।',
        'শেষ পাঠ: কাল, article, বহুবচন, the Ganga, বাদ পড়া বাক্য।',
      ],
      items: [
        q('mcq', 1, 'trans.paragraph', { prompt: { bn: 'বাংলা গল্পে "রাজা বনে যান" — ইংরেজি গল্পে কী লিখবে?' }, options: ['The king goes to the forest.', 'The king went to the forest.', 'The king will go to the forest.'], answer: 1, whyWrong: ['গল্প অতীতে।', null, 'ভবিষ্যৎ নয়।'] }, 'অতীত।'),
        q('mcq', 1, 'trans.paragraph', { prompt: { bn: '"বিকেলে আমরা বাড়ি ফিরলাম।"' }, options: ['In the afternoon, we returned home.', 'In the afternoon, we returned to home.', 'Afternoon we return home.'], answer: 0, whyWrong: [null, 'home-এ to নয়।', 'কাল আর article।'] }, 'returned home — এই নিয়ম।'),
        q('mcq', 2, 'trans.paragraph', { prompt: { bn: '"মঠে পৌঁছে আমরা বসলাম।"' }, options: ['Reached the Math we sat.', 'After reaching the Math, we sat.', 'We reaching the Math sat.'], answer: 1, whyWrong: ['ভাঙা গঠন।', null, 'ভুল।'] }, 'after + -ing — এই নিয়ম।'),
        q('mcq', 2, 'trans.paragraph', { prompt: { bn: '"গাছ না থাকলে পৃথিবী মরুভূমি হয়ে যেত।"' }, options: ['Without trees, the earth would turn into a desert.', 'Without trees, the earth turns desert.', 'No trees, earth becomes desert happened.'], answer: 0, whyWrong: [null, 'কাল্পনিক — would লাগে।', 'অর্থহীন।'] }, 'would — এই নিয়ম।'),
        q('mcq', 3, 'trans.paragraph', { prompt: { bn: '"সকাল থেকেই আকাশ মেঘলা ছিল।" (গল্পের মধ্যে)' }, options: ['The sky is cloudy since morning.', 'The sky had been cloudy since morning.', 'The sky has cloudy from morning.'], answer: 1, whyWrong: ['কাল ভুল।', null, 'be বাদ।'] }, 'past perfect — এই নিয়ম।'),
        q('mcq', 3, 'trans.paragraph', { prompt: { bn: 'দুটো ছোট বাক্য "বৃষ্টি শুরু হলো। আমরা গাছের নিচে দাঁড়ালাম।" জুড়তে কোনটা সবচেয়ে ভালো?' }, options: ['It started to rain, so we stood under a tree.', 'It started to rain, although we stood under a tree.', 'It started to rain, for example we stood under a tree.'], answer: 0, whyWrong: [null, 'অর্থ বদলাল।', 'অর্থহীন।'] }, 'so — এই নিয়ম।'),
        q('fill', 1, 'trans.paragraph', { prompt: { en: 'We sat on the bank of ___ Ganga.', bn: 'নদীর নামের আগে।' }, accept: ['the'] }, 'the Ganga — এই নিয়ম।'),
        q('fill', 2, 'trans.paragraph', { prompt: { en: 'Suddenly it started to rain, ___ we took shelter under a tree.', bn: '"তাই"' }, accept: ['so'] }, 'so — এই নিয়ম।'),
        q('error', 2, 'trans.paragraph', { prompt: TAP, segments: ['Last Sunday we went to Belur Math.', 'We sit on the bank of the Ganga.', 'In the afternoon we returned home.'], wrong: 1, fix: 'We sat on the bank of the Ganga.' }, 'কাল এক।'),
        q('error', 3, 'trans.paragraph', { prompt: TAP, segments: ['Trees are our friends.', 'Trees gave us oxygen', 'and hold the soil together.'], wrong: 1, fix: 'They give us oxygen' }, 'চিরসত্য — present; সর্বনাম।'),
        q('order', 2, 'trans.paragraph', { prompt: { bn: 'অনূদিত বাক্যগুলো গল্পের ক্রমে সাজাও।' }, answer: ['Last Sunday, we went to Belur Math.', 'After reaching the Math, we sat by the Ganga.', 'Suddenly it started to rain.', 'In the afternoon, we returned home.'] }, 'গল্পের ক্রম।'),
        q('translate', 2, 'trans.paragraph', { prompt: { bn: 'চারদিক খুব শান্ত ছিল।' }, accept: ['Everything around was very peaceful.', 'Everything around was very quiet.', 'It was very peaceful all around.', 'It was very quiet all around.', 'All around, it was very peaceful.', 'It was very calm all around.', 'Everything around was very calm.'] }, 'বর্ণনা — অতীত।'),
        q('translate', 3, 'trans.paragraph', { prompt: { bn: 'হঠাৎ বৃষ্টি শুরু হলো, তাই আমরা একটা গাছের নিচে আশ্রয় নিলাম।' }, accept: ['Suddenly it started to rain, so we took shelter under a tree.', 'Suddenly it began to rain, so we took shelter under a tree.', 'Suddenly it started raining, so we took shelter under a tree.', 'Suddenly it began raining, so we took shelter under a tree.', 'It suddenly started to rain, so we took shelter under a tree.', 'It suddenly began to rain, so we took shelter under a tree.', 'It suddenly started raining, so we took shelter under a tree.'] }, 'so — এই নিয়ম।'),
      ],
    }),
  ],
};
