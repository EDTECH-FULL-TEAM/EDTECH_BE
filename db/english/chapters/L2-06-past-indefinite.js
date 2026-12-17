'use strict';

/**
 * L2-06 Past Indefinite Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: meaning and time words, V2 (regular -ed spelling and sound, irregular drill), did + V1 in negatives,
 * questions and WH questions, used to, Bengali "করলাম / করেছিলাম" traps. Was / were → L0-11; past perfect → L2-08.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-06-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-06',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'অতীতে শেষ হয়ে যাওয়া কাজ — "আমি গেলাম / সে খেয়েছিল / তারা আসেনি / তুমি কি দেখেছিলে?" — ইংরেজিতে V2, আর না-বাচক ও প্রশ্নে did + V1। -ed-এর বানান ও উচ্চারণ, জরুরি অনিয়মিত ক্রিয়া, used to দিয়ে অতীতের অভ্যাস, আর বাংলা "করলাম / করেছিলাম"-এর ফাঁদ।',
    en: 'Finished past actions: V2, did + V1 in negatives and questions, irregular verbs, used to, and Bengali past forms.',
  },
  prerequisites: ['L2-05'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'When to use the past indefinite', bn: 'Past Indefinite কখন ব্যবহার করব' },
      minutes: 12,
      concepts: ['tense.past_simple.use'],
      learn: 'Past indefinite (সাধারণ অতীত) বলে এমন কাজ যা **অতীতের কোনো সময়ে ঘটে শেষ হয়ে গেছে**, এখনকার সঙ্গে যোগ নেই: I **met** him yesterday। ব্যবহার: (১) অতীতের একটা কাজ; (২) পরপর কয়েকটা কাজ (গল্প বলা); (৩) অতীতের অভ্যাস; (৪) অতীতে কিছুদিন চলা অবস্থা, যা এখন শেষ — He **lived** in Siliguri for five years (এখন আর থাকে না)।',
      why: 'ইতিহাস, জীবনী, ঘটনার বিবরণ, রিপোর্ট, চিঠি — সব জায়গায় past indefinite। WBCS-এর précis, report writing বা Police SI-র ঘটনা বর্ণনা — সবই অতীতের ভাষায় লেখা হয়। আবার present perfect-এর সঙ্গে গুলিয়ে ফেলা পরীক্ষার পুরোনো ফাঁদ।',
      concept: `বাংলায় অতীতের কাজ: "আমি **গেলাম**", "সে **খেয়েছিল**", "তারা **এল**"।

ইংরেজিতে একটাই রূপ — **V2** (ক্রিয়ার দ্বিতীয় রূপ):
- আমি গেলাম / গিয়েছিলাম → I **went**
- সে খেল / খেয়েছিল → She **ate**
- তারা এল / এসেছিল → They **came**

কর্তা বদলালেও V2 বদলায় না — I went, he went, they went। s যোগ হয় না।`,
      explain: `**চারটে ব্যবহার:**

| ব্যবহার | উদাহরণ |
|---|---|
| অতীতের একটা কাজ | I **met** him yesterday. |
| পরপর কাজ (গল্প) | He **got** up, **washed** his face and **went** out. |
| অতীতের অভ্যাস | We **walked** to school every day in those days. |
| অতীতে চলা, এখন শেষ | He **lived** in Siliguri for five years. (এখন নেই) |

**সময়ের শব্দ (সংকেত):**

| শব্দ | উদাহরণ |
|---|---|
| yesterday | yesterday, yesterday morning |
| last … | last night, last week, last year |
| … ago | two days ago, a long time ago |
| in / on + অতীত সময় | in 1947, on 15th August |
| then, at that time, in those days | In those days, people **travelled** by bullock cart. |
| When …? (প্রশ্ন) | When **did** you **come**? |

**ইতিহাস ও জীবনী:** সবসময় past — India **became** independent in 1947. Rabindranath **won** the Nobel Prize in 1913.

**মারা যাওয়া মানুষ:** তাঁর কাজের কথা past-এ — Netaji **was** a great leader. (✗ Netaji is a great leader)

**কৌশল:** বাক্যে অতীতের নির্দিষ্ট সময়ের শব্দ খোঁজো (yesterday, last, ago, in 1947)। পেলে V2। কাজটা অতীতে শেষ আর এখনকার সঙ্গে যোগ নেই — তাহলেও V2।

**অনুবাদের সময়:** "স্বাধীনতার আগে আমার দাদু চট্টগ্রামে থাকতেন" — Before independence, my grandfather lived in Chittagong; "আমি কাল রাতে ওকে ফোন করলাম" — I called him last night।

**পরীক্ষার ফাঁদ:** একই বাক্যে yesterday আর have + V3 দেওয়া থাকলে error সবসময় ক্রিয়ায় — I have met him yesterday → I met him yesterday। সময়ের শব্দটা সাধারণত ঠিক থাকে, বদলাতে হয় ক্রিয়া।`,
      rules: [
        { formula: 'yesterday / last … / ago / in 1947 → V2', note: 'অতীতের নির্দিষ্ট সময় — V2।' },
        { formula: 'I / he / they + V2 (no -s)', note: 'অতীতে সব কর্তার সঙ্গে একই V2।' },
      ],
      examples: [
        ex('আমি কাল ওর সঙ্গে দেখা করলাম।', 'I met him yesterday.', 'yesterday — V2 — এই নিয়ম।'),
        ex('সে উঠল, মুখ ধুল আর বেরিয়ে গেল।', 'He got up, washed his face and went out.', 'পরপর কাজ।'),
        ex('তখন আমরা রোজ হেঁটে স্কুলে যেতাম।', 'We walked to school every day in those days.', 'অতীতের অভ্যাস।'),
        ex('সে পাঁচ বছর শিলিগুড়িতে ছিল।', 'He lived in Siliguri for five years.', 'এখন আর থাকে না।'),
        ex('ভারত ১৯৪৭ সালে স্বাধীন হয়।', 'India became independent in 1947.', 'ইতিহাস — past।'),
        ex('রবীন্দ্রনাথ ১৯১৩ সালে নোবেল পুরস্কার পান।', 'Rabindranath won the Nobel Prize in 1913.', 'জীবনী — past।'),
      ],
      translate: [
        { bn: 'আমি কাল রাতে ওকে ফোন করলাম।', en: 'I called him last night.', note: 'last night — V2 — এই নিয়ম।' },
        { bn: 'স্বাধীনতার আগে আমার দাদু চট্টগ্রামে থাকতেন।', en: 'Before independence, my grandfather lived in Chittagong.', note: 'অতীতে চলা, এখন শেষ।' },
        { bn: 'ট্রেনটা দশ মিনিট আগে ছেড়ে গেল।', en: 'The train left ten minutes ago.' },
        { bn: 'নেতাজি একজন মহান নেতা ছিলেন।', en: 'Netaji was a great leader.' },
      ],
      rightWrong: [
        { wrong: 'I have met him yesterday.', right: 'I met him yesterday.', why: 'yesterday — V2 — এই নিয়ম।' },
        { wrong: 'India has become independent in 1947.', right: 'India became independent in 1947.', why: 'in 1947 — V2 — এই নিয়ম।' },
        { wrong: 'He wents to Delhi last week.', right: 'He went to Delhi last week.', why: 'V2-তে s যোগ হয় না।' },
      ],
      mistakes: [
        { title: 'অতীতের নির্দিষ্ট সময়ে present perfect', body: '**I have joined the office in 2021. He has died two years ago.** — ভুল। নির্দিষ্ট অতীত সময় থাকলে V2: **I joined … He died …**।' },
        { title: 'V2-তে s বা দ্বিগুণ অতীত', body: '**He wents, She cames, They wented** — ভুল। V2 একবারই, s ছাড়া: **went, came**।' },
      ],
      realLife: 'রিপোর্টে: **"The fire broke out at 2 a.m. The fire brigade reached the spot in twenty minutes."** ইন্টারভিউয়ে: **"I passed Higher Secondary in 2019 and joined college the same year."**',
      revision: [
        'অতীতে ঘটে শেষ — V2।',
        'yesterday, last, ago, in + সাল — সংকেত।',
        'সব কর্তার সঙ্গে একই V2, s নেই।',
        'ইতিহাস, জীবনী, গল্প — past।',
      ],
      items: [
        q('mcq', 1, 'tense.past_simple.use', { prompt: { en: 'We ___ a film last Sunday.', bn: '"আমরা গত রবিবার একটা সিনেমা দেখলাম।"' }, options: ['watch', 'watched', 'have watched'], answer: 1, whyWrong: ['এটা বর্তমান।', null, 'last Sunday — present perfect নয়।'] }, 'last Sunday — V2 — এই নিয়ম।'),
        q('mcq', 1, 'tense.past_simple.use', { prompt: { en: 'The train ___ ten minutes ago.', bn: '"ট্রেনটা দশ মিনিট আগে ছেড়ে গেল।"' }, options: ['left', 'has left', 'leaves'], answer: 0, whyWrong: [null, 'ago — present perfect নয়।', 'ago — অতীত।'] }, 'ago — V2 — এই নিয়ম।'),
        q('mcq', 2, 'tense.past_simple.use', { prompt: { en: 'Swami Vivekananda ___ at Chicago in 1893.', bn: 'ঠিক রূপ বাছো (speak)।' }, options: ['has spoken', 'spoke', 'speaks'], answer: 1, whyWrong: ['in 1893 — present perfect নয়।', null, 'ইতিহাস — অতীত।'] }, 'ইতিহাস + সাল — V2।'),
        q('mcq', 2, 'tense.past_simple.use', { prompt: { bn: '"সে পাঁচ বছর শিলিগুড়িতে ছিল (এখন কলকাতায়)।" — কোনটি ঠিক?' }, options: ['He has lived in Siliguri for five years.', 'He lived in Siliguri for five years.', 'He is living in Siliguri for five years.'], answer: 1, whyWrong: ['এখন আর থাকে না — present perfect নয়।', null, 'এখন থাকে না।'] }, 'অতীতে চলা, এখন শেষ — V2।'),
        q('mcq', 3, 'tense.past_simple.use', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Netaji is a great leader of India.', 'Netaji was a great leader of India.', 'Netaji has been a great leader of India.'], answer: 1, whyWrong: ['প্রয়াত মানুষ — past।', null, 'প্রয়াত মানুষ — past।'] }, 'প্রয়াত মানুষ — past।'),
        q('mcq', 3, 'tense.past_simple.use', { prompt: { en: 'He ___ up, ___ a bath and left for office.', bn: 'পরপর কাজ — ঠিক জোড়া বাছো।' }, options: ['got / took', 'gets / took', 'has got / has taken'], answer: 0, whyWrong: [null, 'সব ক্রিয়া একই অতীতে।', 'left-এর সঙ্গে মিলিয়ে past।'] }, 'পরপর কাজ — সব V2।'),
        q('fill', 1, 'tense.past_simple.use', { prompt: { en: 'I ___ him last night. (call)', bn: '"আমি কাল রাতে ওকে ফোন করলাম।"' }, accept: ['called', 'phoned', 'rang'] }, 'last night — V2 — এই নিয়ম।'),
        q('fill', 2, 'tense.past_simple.use', { prompt: { en: 'India ___ independent in 1947. (become)', bn: '"ভারত ১৯৪৭ সালে স্বাধীন হয়।"' }, accept: ['became'] }, 'become — became — এই নিয়ম।'),
        q('error', 2, 'tense.past_simple.use', { prompt: TAP, segments: ['I have joined', 'this office', 'in 2021.'], wrong: 0, fix: 'I joined' }, 'in 2021 — V2 — এই নিয়ম।'),
        q('error', 3, 'tense.past_simple.use', { prompt: TAP, segments: ['My grandfather', 'has died', 'two years ago.'], wrong: 1, fix: 'died' }, 'ago — V2 — এই নিয়ম।'),
        q('correct', 2, 'tense.past_simple.use', { prompt: { en: 'He wents to Delhi last week.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He went to Delhi last week.'] }, 'V2 — went, s নয়।'),
        q('translate', 2, 'tense.past_simple.use', { prompt: { bn: 'নেতাজি একজন মহান নেতা ছিলেন।' }, accept: ['Netaji was a great leader.'] }, 'প্রয়াত মানুষ — was।'),
        q('translate', 3, 'tense.past_simple.use', { prompt: { bn: 'স্বাধীনতার আগে আমার দাদু চট্টগ্রামে থাকতেন।' }, accept: ['Before independence, my grandfather lived in Chittagong.', 'Before independence my grandfather used to live in Chittagong.', 'My grandfather lived in Chittagong before independence.', 'My grandfather used to live in Chittagong before independence.'] }, 'অতীতে চলা, এখন শেষ — V2।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Positive sentences: regular and irregular V2', bn: 'হ্যাঁ-বাচক বাক্য: নিয়মিত ও অনিয়মিত V2' },
      minutes: 14,
      concepts: ['tense.past_simple.positive'],
      learn: 'হ্যাঁ-বাচক: **কর্তা + V2**। **নিয়মিত** ক্রিয়ায় V2 = **-ed** (play → played, work → worked)। বানানের নিয়ম -ing-এর মতো: শেষে e থাকলে শুধু **-d** (live → lived); ব্যঞ্জন + y হলে **-ied** (study → studied); ছোট শব্দ স্বর + ব্যঞ্জনে শেষ হলে ব্যঞ্জন দ্বিগুণ (stop → stopped)। **অনিয়মিত** ক্রিয়ার V2 মুখস্থ করতে হয় (go → went, buy → bought)।',
      why: '"goed", "buyed", "studyed", "stoped" — লিখিত পরীক্ষায় বানানের ভুল সরাসরি নম্বর কাটে। আর অনিয়মিত ক্রিয়ার V2 না জানলে অতীতের কোনো বাক্যই ঠিক লেখা যায় না। দৈনন্দিন জীবনের প্রায় ৫০টা অনিয়মিত ক্রিয়াই বারবার ঘুরে আসে।',
      concept: `বাংলায় অতীত বোঝাতে "-লাম / -ল / -লেন" যোগ হয় — সব ক্রিয়ায় একই নিয়ম।

ইংরেজিতে দুই দল:
- **নিয়মিত** — -ed যোগ: walk → walk**ed**, help → help**ed**
- **অনিয়মিত** — রূপ পুরো বদলায়: go → **went**, eat → **ate**, see → **saw**

অনিয়মিত ক্রিয়া সংখ্যায় কম, কিন্তু সবচেয়ে বেশি ব্যবহৃত — তাই এগুলো আগে মুখস্থ করতে হয়।`,
      explain: `**-ed-এর বানান:**

| নিয়ম | উদাহরণ |
|---|---|
| সাধারণ — -ed | work → worked, play → played |
| শেষে e — শুধু -d | live → lived, like → liked, arrive → arrived |
| ব্যঞ্জন + y — y বদলে -ied | study → studied, carry → carried, try → tried |
| স্বর + y — শুধু -ed | play → played, enjoy → enjoyed (✗ plaied) |
| ছোট শব্দ, স্বর + ব্যঞ্জন — দ্বিগুণ | stop → stopped, plan → planned, drop → dropped |
| জোর শেষে — দ্বিগুণ | prefer → preferred, admit → admitted |

**-ed-এর উচ্চারণ (তিন রকম):**
- /t/ — p, k, s, sh, ch-এর পরে: worked, stopped, washed
- /d/ — বেশিরভাগ বাকি জায়গায়: played, lived, called
- /ɪd/ (ইড) — শুধু t বা d-এর পরে: wanted, needed, visited

**জরুরি অনিয়মিত V2:**

| V1 → V2 | V1 → V2 | V1 → V2 |
|---|---|---|
| go → went | buy → bought | come → came |
| eat → ate | bring → brought | become → became |
| see → saw | think → thought | run → ran |
| take → took | teach → taught | sit → sat |
| give → gave | catch → caught | get → got |
| write → wrote | fight → fought | forget → forgot |
| speak → spoke | sell → sold | begin → began |
| break → broke | tell → told | drink → drank |
| know → knew | find → found | swim → swam |
| fly → flew | feel → felt | sing → sang |
| draw → drew | leave → left | ring → rang |
| grow → grew | keep → kept | lose → lost |
| throw → threw | sleep → slept | meet → met |
| wear → wore | send → sent | pay → paid |
| choose → chose | spend → spent | say → said |

**তিনটেই এক:** cut, put, hit, let, set, shut, cost, hurt, read (বানান এক, উচ্চারণ "রেড")।

**কৌশল:** -ed যোগের আগে শেষ অক্ষর দেখো (e? y? স্বর + ব্যঞ্জন?)। আর অনিয়মিত ক্রিয়াগুলো ছন্দে দলে দলে মুখস্থ করো — bought / brought / thought / taught / caught / fought একসঙ্গে।

**অনুবাদের সময়:** "সে একটা নতুন জামা কিনল" — She bought a new shirt; "আমরা সারা রাত পড়লাম" — We studied all night; "বাসটা হঠাৎ থামল" — The bus stopped suddenly।`,
      rules: [
        { formula: 'regular: work → worked · live → lived · study → studied · stop → stopped', note: 'নিয়মিত ক্রিয়ায় -ed, বানানের তিন নিয়ম মেনে।' },
        { formula: 'irregular: go → went · buy → bought · eat → ate', note: 'অনিয়মিত ক্রিয়ার V2 মুখস্থ করতে হয়।' },
      ],
      examples: [
        ex('সে একটা নতুন জামা কিনল।', 'She bought a new shirt.', 'buy — bought — এই নিয়ম।'),
        ex('আমরা সারা রাত পড়লাম।', 'We studied all night.', 'study — studied — এই নিয়ম।'),
        ex('বাসটা হঠাৎ থামল।', 'The bus stopped suddenly.', 'stop — stopped — এই নিয়ম।'),
        ex('তারা গ্রামে থাকত।', 'They lived in a village.', 'live — lived — এই নিয়ম।'),
        ex('আমি আমার ছাতা হারিয়ে ফেললাম।', 'I lost my umbrella.', 'lose — lost — এই নিয়ম।'),
        ex('মাস্টারমশাই আমাদের ইংরেজি পড়াতেন।', 'The teacher taught us English.', 'teach — taught — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'আমি তাকে একটা চিঠি পাঠালাম।', en: 'I sent him a letter.', note: 'send — sent — এই নিয়ম।' },
        { bn: 'সে সত্যি কথা বলল।', en: 'He told the truth.', note: 'tell — told — এই নিয়ম।' },
        { bn: 'আমরা পুজোয় খুব আনন্দ করলাম।', en: 'We enjoyed the Puja very much.' },
        { bn: 'আমার ভাই একটা মাছ ধরল।', en: 'My brother caught a fish.' },
      ],
      rightWrong: [
        { wrong: 'She buyed a new shirt.', right: 'She bought a new shirt.', why: 'buy অনিয়মিত — bought।' },
        { wrong: 'We studyed all night.', right: 'We studied all night.', why: 'ব্যঞ্জন + y — ied।' },
        { wrong: 'The bus stoped suddenly.', right: 'The bus stopped suddenly.', why: 'stop — p দ্বিগুণ।' },
      ],
      mistakes: [
        { title: 'অনিয়মিত ক্রিয়ায় -ed', body: '**goed, eated, buyed, teached, catched** — ভুল। এগুলো অনিয়মিত: **went, ate, bought, taught, caught**।' },
        { title: 'bought আর brought গুলিয়ে ফেলা', body: '**bought** = কিনল (buy), **brought** = আনল (bring)। "সে বাজার থেকে মাছ আনল" — She **brought** fish from the market।' },
      ],
      realLife: 'ঘটনা বর্ণনায়: **"The thief broke the lock, took the money and ran away."** ডায়েরিতে: **"Today I woke up early, read the newspaper and went to the coaching centre."**',
      revision: [
        'নিয়মিত — -ed; e থাকলে -d; ব্যঞ্জন + y হলে -ied।',
        'ছোট শব্দ, স্বর + ব্যঞ্জন — দ্বিগুণ।',
        'অনিয়মিত V2 মুখস্থ: went, ate, bought, taught।',
        'cut, put, hit — তিনটেই এক।',
      ],
      items: [
        q('mcq', 1, 'tense.past_simple.positive', { prompt: { bn: '"teach"-এর V2 কোনটি?' }, options: ['teached', 'taught', 'thought'], answer: 1, whyWrong: ['teach অনিয়মিত।', null, 'thought হল think-এর V2।'] }, 'teach — taught — এই নিয়ম।'),
        q('mcq', 1, 'tense.past_simple.positive', { prompt: { bn: '"study"-এর V2 কোনটি?' }, options: ['studyed', 'studied', 'studed'], answer: 1, whyWrong: ['ব্যঞ্জন + y — ied।', null, 'y বাদ দিয়ে শুধু ed নয়।'] }, 'ব্যঞ্জন + y — studied।'),
        q('mcq', 2, 'tense.past_simple.positive', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['planed', 'planned', 'planied'], answer: 1, whyWrong: ['ছোট শব্দ, স্বর + ব্যঞ্জন — n দ্বিগুণ।', null, 'y নেই, ied নয়।'] }, 'plan — planned — এই নিয়ম।'),
        q('mcq', 2, 'tense.past_simple.positive', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['enjoied', 'enjoyed', 'enjoyd'], answer: 1, whyWrong: ['স্বর + y — y থাকে।', null, 'e বাদ পড়েছে।'] }, 'স্বর + y — enjoyed।'),
        q('mcq', 3, 'tense.past_simple.positive', { prompt: { bn: '"wanted" শব্দে -ed-এর উচ্চারণ কেমন?' }, options: ['/t/', '/d/', '/ɪd/ (ইড)'], answer: 2, whyWrong: ['t-এর পরে -ed — ইড।', 't-এর পরে -ed — ইড।', null] }, 't / d-এর পরে -ed — ইড।'),
        q('mcq', 3, 'tense.past_simple.positive', { prompt: { bn: '"সে বাজার থেকে মাছ আনল।" — কোনটি ঠিক?' }, options: ['She bought fish from the market.', 'She brought fish from the market.', 'She bringed fish from the market.'], answer: 1, whyWrong: ['bought মানে কিনল।', null, 'bring অনিয়মিত।'] }, 'আনল — brought।'),
        q('fill', 1, 'tense.past_simple.positive', { prompt: { en: 'The teacher ___ us English. (teach)', bn: '"মাস্টারমশাই আমাদের ইংরেজি পড়াতেন।"' }, accept: ['taught'] }, 'teach — taught — এই নিয়ম।'),
        q('fill', 2, 'tense.past_simple.positive', { prompt: { en: 'My brother ___ a fish. (catch)', bn: '"আমার ভাই একটা মাছ ধরল।"' }, accept: ['caught'] }, 'catch — caught — এই নিয়ম।'),
        q('fill', 3, 'tense.past_simple.positive', { prompt: { en: 'I ___ my umbrella in the bus. (lose)', bn: '"আমি বাসে ছাতা হারিয়ে ফেললাম।"' }, accept: ['lost', 'left'] }, 'lose — lost — এই নিয়ম।'),
        q('error', 2, 'tense.past_simple.positive', { prompt: TAP, segments: ['The police', 'catched the thief', 'near the station.'], wrong: 1, fix: 'caught the thief' }, 'catch — caught — এই নিয়ম।'),
        q('error', 3, 'tense.past_simple.positive', { prompt: TAP, segments: ['She carryed', 'the heavy bag', 'all the way home.'], wrong: 0, fix: 'She carried' }, 'ব্যঞ্জন + y — ied।'),
        q('translate', 2, 'tense.past_simple.positive', { prompt: { bn: 'আমি তাকে একটা চিঠি পাঠালাম।' }, accept: ['I sent him a letter.', 'I sent her a letter.', 'I sent a letter to him.', 'I sent a letter to her.'] }, 'send — sent — এই নিয়ম।'),
        q('translate', 3, 'tense.past_simple.positive', { prompt: { bn: 'আমরা পুজোয় খুব আনন্দ করলাম।' }, accept: ['We enjoyed the Puja very much.', 'We enjoyed a lot during the Puja.', 'We enjoyed the Puja a lot.', 'We had a lot of fun during the Puja.'] }, 'enjoy — enjoyed — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Negatives and questions: did + V1', bn: 'না-বাচক ও প্রশ্ন: did + V1' },
      minutes: 12,
      concepts: ['tense.past_simple.did_v1'],
      learn: 'অতীতের না-বাচক আর প্রশ্নে সাহায্যকারী **did** লাগে, আর মূল ক্রিয়া ফিরে যায় **V1**-এ — কারণ অতীতের চিহ্ন did নিজেই বহন করে। না-বাচক: **did not (didn\'t) + V1**। প্রশ্ন: **Did + কর্তা + V1?** WH: **WH + did + কর্তা + V1?** ব্যতিক্রম: was / were থাকলে did লাগে না (L0-11)।',
      why: '"I did not went", "Did you saw?", "Where you went?" — অতীতের এই তিনটে ভুল সবচেয়ে চেনা আর পরীক্ষায় সবচেয়ে বেশি আসে। একবার "did-এর পরে সবসময় V1" নিয়মটা অভ্যাস হয়ে গেলে অতীতের সব প্রশ্ন আর না-বাচক বাক্য নির্ভুল হয়।',
      concept: `বাংলায় অতীতের না-বাচক: "আমি **যাইনি**", "সে **খায়নি**"। প্রশ্ন: "তুমি কি **গিয়েছিলে**?"

ইংরেজিতে did সব কাজ করে:
- I **did not go**. (✗ did not went)
- **Did** you **go**? (✗ Did you went?)
- Where **did** you **go**? (✗ Where you went?)

মনে রাখো — অতীত **একবারই** বসে। did বসলে ক্রিয়া আর অতীতে যায় না।`,
      explain: `**চার রূপ (ক্রিয়া: go):**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + V2 | She **went** to Durgapur. |
| না-বাচক | কর্তা + **did not** + V1 | She **did not go** to Durgapur. |
| প্রশ্ন | **Did** + কর্তা + V1? | **Did** she **go** to Durgapur? |
| WH প্রশ্ন | WH + **did** + কর্তা + V1? | **Why did** she **go** to Durgapur? |

**ছোট উত্তর:** Did you see him? — **Yes, I did.** / **No, I didn't.**

**did বনাম was / were:**
- ক্রিয়া be (ছিল) হলে did নয়: He **was not** at home. **Were** you tired?
- বাকি সব ক্রিয়ায় did: He **did not come** home. **Did** you **feel** tired?

**who / what কর্তা হলে did নয়:**
- **Who broke** the window? (কে ভাঙল?) — ✗ Who did break
- **What happened** yesterday? — ✗ What did happen
- কিন্তু who কর্ম হলে did: **Who did** you **meet**? (তুমি কার সঙ্গে দেখা করলে?)

**did + have:** "তোমার কি টিকিট ছিল?" — **Did** you **have** a ticket? (✗ Had you a ticket — পুরোনো রীতি)

**কৌশল:** বাক্যে did দেখলেই পরের ক্রিয়াটা মূল রূপে করে দাও। আর অতীতের WH প্রশ্নে WH-এর ঠিক পরে did বসাও।

**অনুবাদের সময়:** "তুমি কাল কোথায় গিয়েছিলে?" — Where did you go yesterday?; "সে আমার কথা শোনেনি" — He did not listen to me; "কে তোমাকে বলল?" — Who told you?

**পরীক্ষার ফাঁদ:** error spotting-এ did আর V2 কখনো দূরে দূরে থাকে — Did your elder brother who lives in Delhi **came** home? — did থেকে ক্রিয়া পর্যন্ত গুনে দেখো, ক্রিয়াটা V1 হতে হবে (come)।`,
      rules: [
        { formula: 'did not + V1 · Did + subject + V1?', note: 'did-এর পরে সবসময় V1।' },
        { formula: 'WH + did + subject + V1? · Who + V2? (who = subject)', note: 'WH প্রশ্নে did; who কর্তা হলে did নয়।' },
      ],
      examples: [
        ex('সে দুর্গাপুরে যায়নি।', 'She did not go to Durgapur.', 'did not + V1 — এই নিয়ম।'),
        ex('তুমি কি ওকে দেখেছিলে?', 'Did you see him?', 'Did + কর্তা + V1।'),
        ex('তুমি কাল কোথায় গিয়েছিলে?', 'Where did you go yesterday?', 'WH + did + কর্তা + V1।'),
        ex('কে তোমাকে বলল?', 'Who told you?', 'who কর্তা — did নয়।'),
        ex('তুমি কার সঙ্গে দেখা করলে?', 'Who did you meet?', 'who কর্ম — did।'),
        ex('সে কাল বাড়িতে ছিল না।', 'He was not at home yesterday.', 'be — did নয়।'),
      ],
      translate: [
        { bn: 'সে আমার কথা শোনেনি।', en: 'He did not listen to me.', note: 'did not + V1 — এই নিয়ম।' },
        { bn: 'তুমি কি টিকিট কেটেছিলে?', en: 'Did you buy a ticket?', note: 'Did + কর্তা + V1।' },
        { bn: 'তুমি কেন দেরি করে এলে?', en: 'Why did you come late?' },
        { bn: 'কাল কী হয়েছিল?', en: 'What happened yesterday?' },
      ],
      rightWrong: [
        { wrong: 'He did not listened to me.', right: 'He did not listen to me.', why: 'did-এর পরে V1।' },
        { wrong: 'Where you went yesterday?', right: 'Where did you go yesterday?', why: 'WH-এর পরে did + V1।' },
        { wrong: 'What did happen yesterday?', right: 'What happened yesterday?', why: 'what কর্তা — did নয়।' },
      ],
      mistakes: [
        { title: 'did-এর পরে V2', body: '**did not came, Did you saw, didn\'t told** — অতীত দু\'বার বসানো। ঠিক: **did not come, Did you see, didn\'t tell**।' },
        { title: 'be-এর সঙ্গে did', body: '**He did not was at home. Did you were tired?** — ভুল। be-এর অতীতে was / were নিজেই কাজ করে: **He was not at home. Were you tired?**' },
      ],
      realLife: 'থানায়: **"When did the incident happen? Did you see the person?"** অফিসে: **"Did you get my mail?" — "Yes, I did."** বন্ধুকে: **"Why didn\'t you come to the party?"**',
      revision: [
        'না-বাচক: did not + V1।',
        'প্রশ্ন: Did + কর্তা + V1?',
        'WH + did + কর্তা + V1?',
        'be-এর অতীতে was / were — did নয়।',
      ],
      items: [
        q('mcq', 1, 'tense.past_simple.did_v1', { prompt: { en: 'He went to the bank.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['He did not went to the bank.', 'He did not go to the bank.', 'He not went to the bank.'], answer: 1, whyWrong: ['did-এর পরে V1।', null, 'did not লাগবে।'] }, 'did not + V1 — এই নিয়ম।'),
        q('mcq', 1, 'tense.past_simple.did_v1', { prompt: { bn: '"তুমি কি টিকিট কেটেছিলে?" — কোনটি ঠিক?' }, options: ['Did you bought a ticket?', 'Did you buy a ticket?', 'You bought a ticket?'], answer: 1, whyWrong: ['did-এর পরে V1।', null, 'প্রশ্নে did লাগবে।'] }, 'Did + কর্তা + V1।'),
        q('mcq', 2, 'tense.past_simple.did_v1', { prompt: { bn: '"তুমি কেন দেরি করে এলে?" — কোনটি ঠিক?' }, options: ['Why you came late?', 'Why did you come late?', 'Why did you came late?'], answer: 1, whyWrong: ['did লাগবে।', null, 'did-এর পরে V1।'] }, 'WH + did + কর্তা + V1।'),
        q('mcq', 2, 'tense.past_simple.did_v1', { prompt: { bn: '"কে জানলাটা খুলল?" — কোনটি ঠিক?' }, options: ['Who did open the window?', 'Who opened the window?', 'Who did opened the window?'], answer: 1, whyWrong: ['who কর্তা — did নয়।', null, 'did আর V2 দুটোই নয়।'] }, 'who কর্তা — V2।'),
        q('mcq', 3, 'tense.past_simple.did_v1', { prompt: { bn: '"তুমি কি ক্লান্ত ছিলে?" — কোনটি ঠিক?' }, options: ['Did you be tired?', 'Were you tired?', 'Did you were tired?'], answer: 1, whyWrong: ['be-এর সঙ্গে did নয়।', null, 'be-এর সঙ্গে did নয়।'] }, 'be — Were you …? — এই নিয়ম।'),
        q('mcq', 3, 'tense.past_simple.did_v1', { prompt: { en: 'Did you see him at the fair?', bn: 'ঠিক ছোট উত্তর কোনটি?' }, options: ['Yes, I saw.', 'Yes, I did.', 'Yes, I was.'], answer: 1, whyWrong: ['ছোট উত্তরে did।', null, 'প্রশ্নে did — উত্তরেও did।'] }, 'Did you …? — Yes, I did — এই নিয়ম।'),
        q('fill', 1, 'tense.past_simple.did_v1', { prompt: { en: 'He did not ___ to me. (listen)', bn: '"সে আমার কথা শোনেনি।"' }, accept: ['listen'] }, 'did not + V1 — এই নিয়ম।'),
        q('fill', 2, 'tense.past_simple.did_v1', { prompt: { en: 'Where ___ you go yesterday?', bn: '"তুমি কাল কোথায় গিয়েছিলে?"' }, accept: ['did'] }, 'WH + did — এই নিয়ম।'),
        q('order', 2, 'tense.past_simple.did_v1', { prompt: { bn: 'সাজাও: "তুমি কার সঙ্গে দেখা করলে?"' }, answer: ['Who', 'did', 'you', 'meet?'] }, 'who কর্ম — did + V1।'),
        q('error', 2, 'tense.past_simple.did_v1', { prompt: TAP, segments: ['Did your sister', 'passed', 'the final exam?'], wrong: 1, fix: 'pass' }, 'did-এর পরে V1।'),
        q('error', 3, 'tense.past_simple.did_v1', { prompt: TAP, segments: ['The manager', 'did not was', 'in the office.'], wrong: 1, fix: 'was not' }, 'be — did নয়।'),
        q('translate', 2, 'tense.past_simple.did_v1', { prompt: { bn: 'তুমি কেন দেরি করে এলে?' }, accept: ['Why did you come late?', 'Why were you late?'] }, 'WH + did + কর্তা + V1।'),
        q('translate', 3, 'tense.past_simple.did_v1', { prompt: { bn: 'কাল কী হয়েছিল?' }, accept: ['What happened yesterday?'] }, 'what কর্তা — V2।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Used to for past habits', bn: 'অতীতের অভ্যাসে used to' },
      minutes: 10,
      concepts: ['tense.used_to'],
      learn: '**used to + V1** বলে অতীতের এমন অভ্যাস বা অবস্থা যা **এখন আর নেই**: I **used to** play football (আগে খেলতাম, এখন খেলি না)। না-বাচক: **did not use to** + V1। প্রশ্ন: **Did** you **use to** + V1? সাবধান: **be used to + -ing** আলাদা জিনিস — "অভ্যস্ত" — I **am used to** waking up early।',
      why: 'বাংলার "খেলতাম / থাকতাম / যেতাম" — অতীতের অভ্যাস — প্রতিদিনের কথায় খুব আসে। used to না জানলে এগুলো অনুবাদ করা কঠিন। আর "used to" বনাম "be used to" পরীক্ষার একটা প্রিয় ফাঁদ, যেখানে -ing আর V1 গুলিয়ে যায়।',
      concept: `বাংলায় অতীতের অভ্যাস: "-তাম / -ত / -তেন" — "আমি রোজ সাইকেল চালা**তাম**", "দাদু গল্প বল**তেন**"।

ইংরেজিতে **used to + V1**:
- I **used to ride** a bicycle every day.
- Grandfather **used to tell** us stories.

ভাবটা: "আগে হত, এখন আর হয় না"।`,
      explain: `**গঠন:**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + used to + V1 | I **used to live** in a village. |
| না-বাচক | কর্তা + did not **use to** + V1 | I **did not use to** like tea. |
| প্রশ্ন | **Did** + কর্তা + **use to** + V1? | **Did** you **use to** play cricket? |

did-এর পরে used নয়, **use** (did-এর পরে V1 নিয়মের মতো)।

**used to বনাম V2:**
- I **used to go** to the river every evening. (নিয়মিত অভ্যাস, এখন নেই)
- I **went** to the river yesterday. (একবারের কাজ — used to নয়)
- used to একবারের কাজে বসে না: ✗ I used to go there last Sunday।

**অবস্থা:** There **used to be** a pond here. (আগে এখানে একটা পুকুর ছিল, এখন নেই)

**তিনটে আলাদা জিনিস:**

| গঠন | মানে | উদাহরণ |
|---|---|---|
| used to + V1 | আগে করতাম (এখন নয়) | I **used to get** up late. |
| be used to + V-ing | অভ্যস্ত | I **am used to getting** up early. |
| get used to + V-ing | অভ্যস্ত হয়ে উঠছি | I **am getting used to** the city life. |

**বর্তমানে used to নেই:** ✗ I use to play — এখনকার অভ্যাসে present indefinite: I **usually** play।

**কৌশল:** "-তাম / -ত" + এখন আর নয় → used to + V1। "অভ্যস্ত" শব্দটা থাকলে be used to + -ing।

**পরীক্ষার ফাঁদ:** be used to-র পরের to আসলে preposition, তাই তার পরে -ing বা বিশেষ্য বসে — কখনো V1 নয়।

**অনুবাদের সময়:** "আগে এখানে একটা পুকুর ছিল" — There used to be a pond here; "আমি গরমে অভ্যস্ত" — I am used to the heat; "ছোটবেলায় আমি ভূতে ভয় পেতাম" — I used to be afraid of ghosts in my childhood।`,
      rules: [
        { formula: 'used to + V1 (past habit, not now) · did not use to + V1', note: 'অতীতের অভ্যাস — used to + V1; did-এর পরে use।' },
        { formula: 'be used to + V-ing (accustomed)', note: 'অভ্যস্ত — be used to + -ing।' },
      ],
      examples: [
        ex('আমি আগে গ্রামে থাকতাম।', 'I used to live in a village.', 'অতীতের অবস্থা।'),
        ex('দাদু আমাদের গল্প বলতেন।', 'Grandfather used to tell us stories.', 'অতীতের অভ্যাস।'),
        ex('আগে এখানে একটা পুকুর ছিল।', 'There used to be a pond here.', 'there used to be — এই নিয়ম।'),
        ex('আমি আগে চা পছন্দ করতাম না।', 'I did not use to like tea.', 'did not use to — এই নিয়ম।'),
        ex('তুমি কি আগে ক্রিকেট খেলতে?', 'Did you use to play cricket?', 'Did … use to — এই নিয়ম।'),
        ex('আমি ভোরে ওঠায় অভ্যস্ত।', 'I am used to getting up early.', 'be used to + -ing — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'ছোটবেলায় আমি ভূতে ভয় পেতাম।', en: 'I used to be afraid of ghosts in my childhood.', note: 'used to + V1 — এই নিয়ম।' },
        { bn: 'আমি গরমে অভ্যস্ত।', en: 'I am used to the heat.', note: 'be used to + বিশেষ্য।' },
        { bn: 'আমরা প্রতি গ্রীষ্মে মামার বাড়ি যেতাম।', en: 'We used to go to our uncle\'s house every summer.' },
        { bn: 'সে আগে খুব রোগা ছিল।', en: 'She used to be very thin.' },
      ],
      rightWrong: [
        { wrong: 'I used to played football.', right: 'I used to play football.', why: 'used to-র পরে V1।' },
        { wrong: 'Did you used to live here?', right: 'Did you use to live here?', why: 'did-এর পরে use।' },
        { wrong: 'I am used to get up early.', right: 'I am used to getting up early.', why: 'be used to-র পরে -ing।' },
      ],
      mistakes: [
        { title: 'used to আর be used to গুলিয়ে ফেলা', body: '**I used to getting up early** বা **I am used to get up early** — দুটোই ভুল। আগে করতাম: **I used to get up early**। অভ্যস্ত: **I am used to getting up early**।' },
        { title: 'বর্তমানে use to', body: '**I use to go for a walk every morning** — ভুল। বর্তমানের অভ্যাসে: **I usually go** / **I go for a walk every morning**।' },
      ],
      realLife: 'স্মৃতিচারণে: **"Our village used to have only one school. Now there are five."** ইন্টারভিউয়ে: **"I used to work night shifts, so I am used to working under pressure."**',
      revision: [
        'used to + V1 — আগে করতাম, এখন নয়।',
        'did not use to; Did … use to? — use, used নয়।',
        'be used to + -ing — অভ্যস্ত।',
        'বর্তমানে use to নেই।',
      ],
      items: [
        q('mcq', 1, 'tense.used_to', { prompt: { en: 'I ___ in a village, but now I live in Kolkata.', bn: '"আগে গ্রামে থাকতাম"' }, options: ['used to live', 'use to live', 'used to living'], answer: 0, whyWrong: [null, 'অতীতে used to।', 'used to-র পরে V1।'] }, 'used to + V1 — এই নিয়ম।'),
        q('mcq', 1, 'tense.used_to', { prompt: { en: 'There ___ a big banyan tree here.', bn: '"আগে এখানে একটা বড় বটগাছ ছিল।"' }, options: ['used to be', 'used to was', 'use to be'], answer: 0, whyWrong: [null, 'used to-র পরে V1 (be)।', 'অতীতে used।'] }, 'there used to be — এই নিয়ম।'),
        q('mcq', 2, 'tense.used_to', { prompt: { bn: '"তুমি কি আগে ক্রিকেট খেলতে?" — কোনটি ঠিক?' }, options: ['Did you used to play cricket?', 'Did you use to play cricket?', 'Used you to playing cricket?'], answer: 1, whyWrong: ['did-এর পরে use।', null, 'এই গঠন চলে না।'] }, 'Did … use to + V1 — এই নিয়ম।'),
        q('mcq', 2, 'tense.used_to', { prompt: { bn: '"আমি ভিড়ে অভ্যস্ত।" — কোনটি ঠিক?' }, options: ['I used to the crowd.', 'I am used to the crowd.', 'I use to the crowd.'], answer: 1, whyWrong: ['অভ্যস্ত — be used to।', null, 'অভ্যস্ত — be used to।'] }, 'অভ্যস্ত — am used to।'),
        q('mcq', 3, 'tense.used_to', { prompt: { en: 'She is used to ___ long hours.', bn: 'ঠিক রূপ বাছো (work)।' }, options: ['work', 'working', 'worked'], answer: 1, whyWrong: ['be used to-র পরে -ing।', null, 'be used to-র পরে -ing।'] }, 'be used to + -ing — এই নিয়ম।'),
        q('mcq', 3, 'tense.used_to', { prompt: { bn: 'কোন বাক্যে used to ভুল?' }, options: ['I used to swim in the river as a child.', 'I used to go to Puri last Sunday.', 'He used to smoke, but he gave it up.'], answer: 1, whyWrong: ['অতীতের অভ্যাস — ঠিক।', null, 'অতীতের অভ্যাস — ঠিক।'] }, 'একবারের কাজে used to নয়।'),
        q('fill', 1, 'tense.used_to', { prompt: { en: 'Grandfather used to ___ us stories. (tell)', bn: '"দাদু আমাদের গল্প বলতেন।"' }, accept: ['tell'] }, 'used to + V1 — এই নিয়ম।'),
        q('fill', 2, 'tense.used_to', { prompt: { en: 'I did not ___ to like tea.', bn: '"আমি আগে চা পছন্দ করতাম না।"' }, accept: ['use'] }, 'did not use to — এই নিয়ম।'),
        q('error', 2, 'tense.used_to', { prompt: TAP, segments: ['We used to', 'went to our uncle\'s house', 'every summer.'], wrong: 1, fix: 'go to our uncle\'s house' }, 'used to + V1 — এই নিয়ম।'),
        q('error', 3, 'tense.used_to', { prompt: TAP, segments: ['I use to', 'go for a walk', 'every morning these days.'], wrong: 0, fix: 'I usually' }, 'বর্তমানে use to নেই।'),
        q('correct', 2, 'tense.used_to', { prompt: { en: 'I am used to get up early.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I am used to getting up early.', 'I used to get up early.'] }, 'be used to + -ing — এই নিয়ম।'),
        q('translate', 2, 'tense.used_to', { prompt: { bn: 'সে আগে খুব রোগা ছিল।' }, accept: ['She used to be very thin.', 'He used to be very thin.', 'She used to be very lean.', 'He used to be very lean.'] }, 'used to be — এই নিয়ম।'),
        q('translate', 3, 'tense.used_to', { prompt: { bn: 'আমরা প্রতি গ্রীষ্মে মামার বাড়ি যেতাম।' }, accept: ['We used to go to our uncle\'s house every summer.', 'We used to visit our uncle\'s house every summer.', 'Every summer we used to go to our uncle\'s house.', 'We used to go to our maternal uncle\'s house every summer.'] }, 'অতীতের অভ্যাস — used to।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Bengali past forms in English, and common traps', bn: 'বাংলা "করলাম / করেছিলাম / করতাম" থেকে ইংরেজি' },
      minutes: 12,
      concepts: ['tense.past_simple.use', 'tense.past_simple.did_v1'],
      learn: 'বাংলার অতীতের অনেক রূপ ইংরেজিতে একটাতেই যায়: "**করলাম / করেছিলাম / করল / করেছিল**" — একটা অতীত কাজ হলে সবই **V2**। "**করতাম**" — অতীতের অভ্যাস — **used to + V1** বা V2। "**করিনি / করেনি**" — অতীতের না-বাচক — **did not + V1**। "করেছিলাম" দেখেই had + V3 লেখা চলবে না।',
      why: 'বাংলায় "গিয়েছিলাম" আর "গেলাম" প্রায় একই অর্থে বলি, কিন্তু অনেকে "গিয়েছিলাম" দেখে past perfect লেখে। আবার "যাইনি" — এটা অতীত না বর্তমান, অনেকে বুঝতে পারে না। এই অংশে বাংলা থেকে ইংরেজি সরাসরি জোড় মেলানো হবে।',
      concept: `বাংলা অতীত → ইংরেজি:
- গেলাম / গিয়েছিলাম → **went**
- যেতাম → **used to go** / went (অভ্যাস)
- যাইনি / যাইনি তো → **did not go**
- যাচ্ছিলাম → **was going** (L2-07)

"যাইনি" বাংলায় বর্তমানের মতো শোনায় ("আমি যাইনি"), কিন্তু কাজটা অতীতের — তাই did not go। আবার "এখনো যাইনি" হলে present perfect — I **haven't gone** yet।`,
      explain: `**বাংলা → ইংরেজি ছক:**

| বাংলা | ইংরেজি | উদাহরণ |
|---|---|---|
| করলাম / করেছিলাম | V2 | কাল সিনেমা দেখলাম / দেখেছিলাম — I **saw** a film yesterday. |
| করতাম (অভ্যাস) | used to + V1 / V2 | ছোটবেলায় ঘুড়ি ওড়াতাম — I **used to fly** kites as a child. |
| করিনি (অতীতে) | did not + V1 | কাল অফিস যাইনি — I **did not go** to office yesterday. |
| এখনো করিনি | haven't + V3 + yet | এখনো খাইনি — I **haven't eaten** yet. |
| করেছিলাম (দুটো কাজের আগেরটা) | had + V3 | তুমি আসার আগেই খেয়েছিলাম — I **had eaten** before you came. (L2-08) |
| কি করেছিলে? | Did + কর্তা + V1? | তুমি কি গিয়েছিলে? — **Did** you **go**? |

**"যাইনি" অতীত না বর্তমান?**
- সঙ্গে অতীতের সময় (কাল, গত বছর) → **did not go**
- সঙ্গে "এখনো" বা সময় নেই, ফল এখন → **haven't gone**

**সম্মানসূচক রূপ:** "তিনি এসেছিলেন", "বাবা বলেছিলেন" — অতীতে কর্তা যাই হোক V2 একই: My father **said**। (did-এর ক্ষেত্রেও একই — did সব কর্তার সঙ্গে)

**কৌশল:** বাংলা অতীতের যেকোনো রূপ দেখলে আগে জিজ্ঞেস করো — একটা কাজ, নাকি অভ্যাস, নাকি দুটো কাজের আগেরটা? একটা কাজ → V2; অভ্যাস → used to; আগেরটা → had + V3।

**পরীক্ষার ফাঁদ:** অনুবাদে "আমি গত বছর দিঘা গিয়েছিলাম" দেখে **I had gone to Digha last year** লিখলে নম্বর কাটে — একটাই অতীত কাজ, তাই **I went to Digha last year**।`,
      rules: [
        { formula: 'করলাম / করেছিলাম (one past action) → V2', note: 'একটা অতীত কাজ — V2, had + V3 নয়।' },
        { formula: 'করিনি + past time → did not + V1 · এখনো করিনি → haven\'t + V3 yet', note: 'অতীতের না-বাচক did not; এখনো করিনি — present perfect।' },
      ],
      examples: [
        ex('আমি গত বছর দিঘা গিয়েছিলাম।', 'I went to Digha last year.', 'একটা অতীত কাজ — V2।'),
        ex('ছোটবেলায় আমি ঘুড়ি ওড়াতাম।', 'I used to fly kites as a child.', 'অভ্যাস — used to।'),
        ex('আমি কাল অফিস যাইনি।', 'I did not go to office yesterday.', 'অতীতের না-বাচক।'),
        ex('আমি এখনো খাইনি।', 'I haven\'t eaten yet.', 'এখনো — present perfect।'),
        ex('বাবা বলেছিলেন সৎ থাকতে।', 'My father told me to be honest.', 'সম্মানসূচক হলেও V2।'),
        ex('তুমি কি মেলায় গিয়েছিলে?', 'Did you go to the fair?', 'Did + কর্তা + V1।'),
      ],
      translate: [
        { bn: 'আমি কাল সিনেমা দেখেছিলাম।', en: 'I saw a film yesterday.', note: 'একটা অতীত কাজ — V2।' },
        { bn: 'সে গত সপ্তাহে ক্লাসে আসেনি।', en: 'He did not come to class last week.', note: 'অতীতের না-বাচক।' },
        { bn: 'তুমি কি ফর্ম জমা দিয়েছিলে?', en: 'Did you submit the form?' },
        { bn: 'আমরা ছোটবেলায় পুকুরে সাঁতার কাটতাম।', en: 'We used to swim in the pond in our childhood.' },
      ],
      rightWrong: [
        { wrong: 'I had gone to Digha last year.', right: 'I went to Digha last year.', why: 'একটা অতীত কাজ — V2।' },
        { wrong: 'I have not gone to office yesterday.', right: 'I did not go to office yesterday.', why: 'yesterday — did not + V1 — এই নিয়ম।' },
        { wrong: 'My father were a teacher.', right: 'My father was a teacher.', why: 'একজন — was।' },
      ],
      mistakes: [
        { title: '"করেছিলাম" মানেই had + V3', body: '"আমি ২০২০ সালে চাকরির পরীক্ষা দিয়েছিলাম" → **I had appeared …** ✗। একটাই অতীত কাজ: **I appeared for the exam in 2020.** had + V3 শুধু দুটো অতীত কাজের আগেরটায়।' },
        { title: 'অতীতের না-বাচকে present perfect', body: '"আমি কাল খাইনি" → **I have not eaten yesterday** ✗। yesterday থাকলে: **I did not eat yesterday.** "এখনো খাইনি" হলে: **I haven\'t eaten yet.**' },
      ],
      realLife: 'থানায় বিবরণ: **"I parked my bike at 6 p.m. When I came back, it was not there. I did not see anyone near it."** চিঠিতে: **"I appeared for the WBCS prelims in 2023."**',
      revision: [
        'করলাম / করেছিলাম (একটা কাজ) → V2।',
        'করতাম → used to + V1।',
        'করিনি + অতীত সময় → did not + V1।',
        'এখনো করিনি → haven\'t + V3 yet।',
      ],
      items: [
        q('mcq', 1, 'tense.past_simple.use', { prompt: { bn: '"আমি কাল সিনেমা দেখেছিলাম।" — কোনটি ঠিক?' }, options: ['I had seen a film yesterday.', 'I saw a film yesterday.', 'I have seen a film yesterday.'], answer: 1, whyWrong: ['একটাই অতীত কাজ — had নয়।', null, 'yesterday — present perfect নয়।'] }, 'একটা অতীত কাজ — V2।'),
        q('mcq', 1, 'tense.past_simple.did_v1', { prompt: { bn: '"সে গত সপ্তাহে ক্লাসে আসেনি।" — কোনটি ঠিক?' }, options: ['He has not come to class last week.', 'He did not come to class last week.', 'He did not came to class last week.'], answer: 1, whyWrong: ['last week — present perfect নয়।', null, 'did-এর পরে V1।'] }, 'did not + V1 — এই নিয়ম।'),
        q('mcq', 2, 'tense.past_simple.did_v1', { prompt: { bn: '"আমি এখনো খাইনি।" — কোনটি ঠিক?' }, options: ['I did not eat yet.', 'I haven\'t eaten yet.', 'I didn\'t ate yet.'], answer: 1, whyWrong: ['এখনো — present perfect।', null, 'did-এর পরে V1, আর yet-এ present perfect।'] }, 'এখনো — haven\'t + V3।'),
        q('mcq', 2, 'tense.past_simple.use', { prompt: { bn: '"আমি ২০২০ সালে পরীক্ষাটা দিয়েছিলাম।" — কোনটি ঠিক?' }, options: ['I had appeared for the exam in 2020.', 'I appeared for the exam in 2020.', 'I have appeared for the exam in 2020.'], answer: 1, whyWrong: ['একটাই অতীত কাজ।', null, 'in 2020 — present perfect নয়।'] }, 'সাল + একটা কাজ — V2।'),
        q('mcq', 3, 'tense.past_simple.use', { prompt: { bn: '"ছোটবেলায় আমরা পুকুরে সাঁতার কাটতাম।" — কোনটি সবচেয়ে ভালো?' }, options: ['We swim in the pond in our childhood.', 'We used to swim in the pond in our childhood.', 'We had swum in the pond in our childhood.'], answer: 1, whyWrong: ['অতীতের কথা — present নয়।', null, 'অভ্যাস — past perfect নয়।'] }, 'অভ্যাস — used to।'),
        q('mcq', 3, 'tense.past_simple.did_v1', { prompt: { bn: '"তুমি কি ফর্ম জমা দিয়েছিলে?" — কোনটি ঠিক?' }, options: ['Had you submitted the form?', 'Did you submit the form?', 'Did you submitted the form?'], answer: 1, whyWrong: ['একটা সাধারণ অতীত প্রশ্ন — did।', null, 'did-এর পরে V1।'] }, 'Did + কর্তা + V1।'),
        q('fill', 1, 'tense.past_simple.use', { prompt: { en: 'I ___ to Digha last year. (go)', bn: '"আমি গত বছর দিঘা গিয়েছিলাম।"' }, accept: ['went'] }, 'একটা অতীত কাজ — V2।'),
        q('fill', 2, 'tense.past_simple.did_v1', { prompt: { en: 'I ___ not go to office yesterday.', bn: '"আমি কাল অফিস যাইনি।"' }, accept: ['did'] }, 'অতীতের না-বাচক — did।'),
        q('error', 2, 'tense.past_simple.did_v1', { prompt: TAP, segments: ['I have not', 'eaten anything', 'yesterday.'], wrong: 0, fix: 'I did not eat' }, 'yesterday — did not + V1 — এই নিয়ম।'),
        q('error', 3, 'tense.past_simple.use', { prompt: TAP, segments: ['We had visited', 'Shantiniketan', 'last winter.'], wrong: 0, fix: 'We visited' }, 'একটা অতীত কাজ — V2।'),
        q('correct', 2, 'tense.past_simple.use', { prompt: { en: 'I had gone to Digha last year.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I went to Digha last year.'] }, 'একটা অতীত কাজ — V2।'),
        q('translate', 2, 'tense.past_simple.did_v1', { prompt: { bn: 'সে গত সপ্তাহে ক্লাসে আসেনি।' }, accept: ['He did not come to class last week.', 'She did not come to class last week.', 'He did not attend class last week.', 'She did not attend class last week.'] }, 'did not + V1 — এই নিয়ম।'),
        q('translate', 3, 'tense.past_simple.use', { prompt: { bn: 'আমি কাল সিনেমা দেখেছিলাম।' }, accept: ['I saw a film yesterday.', 'I watched a film yesterday.', 'I saw a movie yesterday.', 'I watched a movie yesterday.'] }, 'একটা অতীত কাজ — V2।'),
      ],
    }),
  ],
};
