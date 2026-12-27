'use strict';

/**
 * L2-02 Present Indefinite Tense — second pilot chapter (roadmap P2-C1).
 * Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: action verbs and have / has. Present indefinite of "be" (am / is / are) is L0-06 / L0-11; the -ing form is
 * L2-03; subject–verb agreement traps (each of, one of, either … or) are Level 4. Named where they appear.
 */

const pad = (n) => String(n).padStart(2, '0');
/** Practice item without its id; ids are given in order by part(). */
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, breakdown, note) => ({ bn, en, ...(breakdown && { breakdown }), ...(note && { note }) });
const S = (bn, en) => [bn, en, 'Subject'];
const V = (bn, en) => [bn, en, 'Verb'];
const O = (bn, en) => [bn, en, 'Object'];
const AUX = (bn, en) => [bn, en, 'Helping verb'];
const NOT = (bn, en) => [bn, en, 'Not'];
const WH = (bn, en) => [bn, en, 'Question word'];
const PLACE = (bn, en) => [bn, en, 'Place'];
const TIME = (bn, en) => [bn, en, 'Time'];
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-02-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-02',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'রোজকার অভ্যাস, চিরসত্য আর স্থায়ী কথা বলার tense — "আমি করি / সে করে / সে করে না / তুমি কি করো?" — ইংরেজিতে হ্যাঁ-বাচক, না-বাচক, প্রশ্ন আর WH প্রশ্ন, সঙ্গে he / she-র পরে verb-এ s-এর সব নিয়ম।',
    en: 'Habits, facts and permanent states: positive, negative, questions, WH questions and the he / she / it + verb-s rules.',
  },
  prerequisites: ['L0-05', 'L2-01'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'What it is and when to use it', bn: 'Present Indefinite কী, কখন ব্যবহার করব' },
      minutes: 12,
      concepts: ['tense.present_simple.use'],
      learn: 'এই পাঠে জানব **Present Indefinite Tense (সাধারণ বর্তমান কাল)** কী, আর কোন কোন পরিস্থিতিতে এটা ব্যবহার হয়। বাংলার "আমি করি", "সে করে", "তিনি করেন" — এই রূপগুলোই মোটামুটি present indefinite। আমরা দেখব কোন সময়-বোঝানো শব্দ (every day, always, usually) এই tense-এর সঙ্গী, আর সেগুলো বাক্যে কোথায় বসে।',
      why: 'ইংরেজিতে সবচেয়ে বেশি ব্যবহার হয় এই tense — নিজের পরিচয়, রোজকার কাজ, অফিসের নিয়ম, বিজ্ঞানের সত্য, সব এতেই বলা হয়। WBCS, Clerkship, SI — সব পরীক্ষার tense-প্রশ্নে, error spotting-এ আর অনুবাদে present indefinite প্রায় নিশ্চিত আসে। এটা পাকা না হলে বাকি tense-গুলোও গুলিয়ে যায়।',
      concept: `বাংলায় ভাবো:

- **"আমি রোজ সকালে চা খাই।"** — এটা রোজকার অভ্যাস।
- **"সূর্য পূর্ব দিকে ওঠে।"** — এটা চিরসত্য, সবসময় সত্যি।
- **"আমরা কলকাতায় থাকি।"** — এটা স্থায়ী কথা, আজ-কালের ব্যাপার নয়।

তিনটে বাক্যেই কাজটা **এই মুহূর্তে চলছে কি না, সেটা বড় কথা নয়** — কথাটা সাধারণভাবে সত্যি। এই রকম কথা বলতেই present indefinite।

কিন্তু **"আমি এখন চা খাচ্ছি।"** — এটা এই মুহূর্তে চলছে। এর জন্য আলাদা tense (Present Continuous, L2-03)।`,
      explain: `**Present Indefinite ব্যবহার হয় চারটে মূল কাজে:**

| কাজ | উদাহরণ |
|---|---|
| ১. অভ্যাস বা রোজকার কাজ | I **get** up at six every day. |
| ২. চিরসত্য, বিজ্ঞানের সত্য | The sun **rises** in the east. Water **boils** at 100 degrees Celsius. |
| ৩. স্থায়ী অবস্থা বা পরিচয় | We **live** in Kolkata. My father **works** in a bank. |
| ৪. পছন্দ, অনুভূতি, জানা | I **like** mangoes. She **knows** the answer. |

**গঠন এক লাইনে:** Subject + verb-এর মূল রূপ (V1)। he / she / it বা একজনের পরে verb-এ **s / es** যোগ হয়: I play, কিন্তু Ravi play**s**। এর বিস্তারিত পরের দুটো পাঠে।

**সঙ্গী শব্দ (frequency words):** এই শব্দগুলো দেখলেই present indefinite-এর কথা ভাববে —
every day, every morning, every Sunday, daily, **always** (সবসময়), **usually** (সাধারণত), **often** (প্রায়ই), **sometimes** (মাঝে মাঝে), **never** (কখনো না)।

**এদের জায়গা:** always, usually, often, sometimes, never — এগুলো বসে **subject-এর পরে, verb-এর আগে**:
I **always** get up early. She **never** tells lies.
আর every day, every morning — এগুলো সাধারণত বসে **বাক্যের শেষে**: I walk **every morning**.

**never নিজেই "না"।** "আমি কখনো মিথ্যা বলি না" = I **never** tell lies. এখানে আবার do not বসবে না।`,
      rules: [
        { formula: 'habit · fact · permanent state → Present Indefinite', note: 'অভ্যাস, চিরসত্য আর স্থায়ী কথা বলতে এই tense; এই মুহূর্তের কাজের জন্য নয়।' },
        { formula: 'Subject + always / usually / often / sometimes / never + Verb', note: 'এই শব্দগুলো বসে কর্তা আর ক্রিয়ার মাঝখানে।' },
        { formula: '… + every day / every morning.', note: 'every day ধরনের সময় সাধারণত বাক্যের শেষে।' },
      ],
      examples: [
        ex('আমি রোজ ছটায় ঘুম থেকে উঠি।', 'I get up at six every day.', [S('আমি', 'I'), V('ঘুম থেকে উঠি', 'get up'), TIME('ছটায়', 'at six'), TIME('রোজ', 'every day')], 'রোজকার অভ্যাস। get up = ঘুম থেকে ওঠা।'),
        ex('সূর্য পূর্ব দিকে ওঠে।', 'The sun rises in the east.', [S('সূর্য', 'The sun'), V('ওঠে', 'rises'), PLACE('পূর্ব দিকে', 'in the east')], 'চিরসত্য। সূর্য একটা, তাই rise + s।'),
        ex('জল ১০০ ডিগ্রি সেলসিয়াসে ফোটে।', 'Water boils at 100 degrees Celsius.', [S('জল', 'Water'), V('ফোটে', 'boils')], 'বিজ্ঞানের সত্য।'),
        ex('আমার বাবা সাধারণত সকালে খবরের কাগজ পড়েন।', 'My father usually reads the newspaper in the morning.', [S('আমার বাবা', 'My father'), V('পড়েন', 'usually reads'), O('খবরের কাগজ', 'the newspaper'), TIME('সকালে', 'in the morning')], 'usually বসেছে কর্তা আর ক্রিয়ার মাঝে।'),
        ex('গরু ঘাস খায়।', 'Cows eat grass.', [S('গরু', 'Cows'), V('খায়', 'eat'), O('ঘাস', 'grass')], 'সব গরুর কথা — সাধারণ সত্য।'),
        ex('সে (মেয়ে) কখনো মিথ্যা বলে না।', 'She never tells lies.', [S('সে', 'She'), V('কখনো বলে না', 'never tells'), O('মিথ্যা', 'lies')], 'never নিজেই "না"; does not লাগে না।'),
        ex('আমরা কলকাতায় থাকি।', 'We live in Kolkata.', [S('আমরা', 'We'), V('থাকি', 'live'), PLACE('কলকাতায়', 'in Kolkata')], 'স্থায়ী অবস্থা।'),
      ],
      translate: [
        { bn: 'আমি রোজ সকালে হাঁটি।', en: 'I walk every morning.', literal: 'I every morning walk.', note: 'every morning বাক্যের শেষে।' },
        { bn: 'পৃথিবী সূর্যের চারদিকে ঘোরে।', en: 'The earth moves round the sun.', note: 'চিরসত্য, তাই present indefinite; পৃথিবী একটা, তাই moves।' },
        { bn: 'তারা সাধারণত রাতে টিভি দেখে।', en: 'They usually watch TV at night.', literal: 'They at night usually TV watch.', note: 'usually বসে কর্তা আর ক্রিয়ার মাঝখানে।' },
        { bn: 'আমি কখনো মিথ্যা বলি না।', en: 'I never tell lies.', literal: 'I never do not tell lies.', note: 'never-এর সঙ্গে আবার do not দিলে দুবার "না" হয়ে যায়।' },
      ],
      rightWrong: [
        { wrong: 'I am going to school every day.', right: 'I go to school every day.', why: 'রোজকার অভ্যাস বোঝাতে present indefinite; "am going" মানে এই মুহূর্তে যাচ্ছি।' },
        { wrong: 'I go always to school on foot.', right: 'I always go to school on foot.', why: 'always বসে কর্তা আর ক্রিয়ার মাঝখানে।' },
        { wrong: 'He does not never smoke.', right: 'He never smokes.', why: 'never নিজেই "না"; সঙ্গে does not দিলে দুবার না হয়ে যায়।' },
      ],
      mistakes: [
        { title: 'রোজকার কাজে -ing ব্যবহার', body: '"I am going to office daily" — ভারতে খুব শোনা যায়, কিন্তু ভুল। রোজকার অভ্যাস = present indefinite: I **go** to the office every day.' },
        { title: 'always / never ভুল জায়গায় বসানো', body: '"I go always", "She tells never" — ভুল। এই শব্দগুলো verb-এর **আগে** বসে: I always go, She never tells।' },
      ],
      realLife: 'ইন্টারভিউতে নিজের সম্পর্কে বলার সময় প্রায় সব বাক্যই present indefinite: **"I live in Barasat. I get up at five. I read the newspaper every day. I usually study for six hours."** — অভ্যাস আর পরিচয়, দুটোই এই tense-এ।',
      revision: [
        'Present indefinite = অভ্যাস, চিরসত্য, স্থায়ী অবস্থা, পছন্দ-অপছন্দ।',
        'এই মুহূর্তে চলছে এমন কাজের জন্য নয় — সেটা present continuous (L2-03)।',
        'always, usually, often, sometimes, never — বসে কর্তা আর ক্রিয়ার মাঝে।',
        'every day, every morning — সাধারণত বাক্যের শেষে।',
        'never নিজেই "না"; সঙ্গে do not / does not বসে না।',
      ],
      items: [
        q('mcq', 1, 'tense.present_simple.use', { prompt: { bn: 'কোন বাক্যটি রোজকার অভ্যাস বোঝায়?' }, options: ['I drink tea every morning.', 'I am drinking tea now.', 'I drank tea yesterday.'], answer: 0, whyWrong: [null, 'এটা এই মুহূর্তের কাজ (present continuous)।', 'এটা গতকালের কাজ (past)।'] }, 'every morning মানে রোজ সকালে — অভ্যাস, তাই present indefinite।'),
        q('mcq', 1, 'tense.present_simple.use', { prompt: { bn: '"The sun rises in the east." — এই বাক্যে present indefinite কেন?' }, options: ['কথাটা চিরসত্য', 'কাজটা এই মুহূর্তে চলছে', 'কাজটা গতকাল হয়েছিল'], answer: 0, whyWrong: [null, 'সূর্য রোজই পূর্বে ওঠে — এটা শুধু এই মুহূর্তের কথা নয়।', 'বাক্যে অতীতের কিছু নেই; rises বর্তমান রূপ।'] }, 'সূর্য পূর্ব দিকে ওঠা সবসময়ের সত্য, আর এমন **চিরসত্য** বলতে present indefinite বসে। যেমন: Water boils at 100 degrees Celsius.'),
        q('mcq', 2, 'tense.present_simple.use', { prompt: { bn: 'কোন সময়-বোঝানো শব্দটি present indefinite-এর সঙ্গে সবচেয়ে বেশি যায়?' }, options: ['every day', 'right now', 'yesterday'], answer: 0, whyWrong: [null, 'right now মানে এই মুহূর্তে — present continuous-এর সঙ্গী।', 'yesterday অতীতের শব্দ।'] }, 'every day মানে রোজ — অভ্যাস বোঝায়, তাই present indefinite।'),
        q('mcq', 2, 'tense.present_simple.use', { prompt: { bn: 'কোন বাক্যে always ঠিক জায়গায় বসেছে?' }, options: ['She always comes on time.', 'She comes always on time.', 'Always she on time comes.'], answer: 0, whyWrong: [null, 'always বসবে verb (comes)-এর আগে।', 'কর্তা আগে, তারপর always, তারপর verb।'] }, 'always বসে কর্তা আর ক্রিয়ার মাঝখানে: She always comes।'),
        q('mcq', 3, 'tense.present_simple.use', { prompt: { bn: '"আমি রোজ সকালে দৌড়াই।" — ঠিক ইংরেজি কোনটি?' }, options: ['I run every morning.', 'I am running every morning.', 'I ran every morning.'], answer: 0, whyWrong: [null, 'রোজকার অভ্যাসে -ing নয়।', 'ran অতীতের রূপ; "দৌড়াই" বর্তমান।'] }, 'রোজকার অভ্যাস → present indefinite: I run every morning।'),
        q('fill', 1, 'tense.present_simple.use', { prompt: { en: 'We ___ in Kolkata.', bn: 'আমরা কলকাতায় থাকি।' }, accept: ['live'], options: ['live', 'lives', 'living'] }, 'কলকাতায় থাকা স্থায়ী অবস্থা, তাই সাধারণ বর্তমান; কর্তা We বলে s ছাড়া **live**। যেমন: We work in Howrah.'),
        q('fill', 2, 'tense.present_simple.use', { prompt: { en: 'Cows ___ grass.', bn: 'গরু ঘাস খায়।' }, accept: ['eat'], options: ['eat', 'eats', 'eating'] }, 'গরুর ঘাস খাওয়া সবসময়ের সত্য; Cows মানে অনেক গরু, তাই s ছাড়া **eat**। যেমন: Birds fly in the sky.'),
        q('fill', 3, 'tense.present_simple.use', { prompt: { en: 'Water ___ at 100 degrees Celsius.', bn: 'জল ১০০ ডিগ্রি সেলসিয়াসে ফোটে।' }, accept: ['boils'] }, 'বিজ্ঞানের সত্য, তাই present indefinite; জল একটা জিনিস, তাই boil + s।'),
        q('error', 2, 'tense.present_simple.use', { prompt: TAP, segments: ['I', 'am going', 'to school every day.'], wrong: 1, fix: 'go' }, 'রোজকার অভ্যাসে "am going" নয়; ঠিক: I go to school every day।'),
        q('error', 3, 'tense.present_simple.use', { prompt: TAP, segments: ['He', 'goes always', 'to bed at ten.'], wrong: 1, fix: 'always goes' }, 'always বসে verb-এর আগে: He always goes to bed at ten।'),
        q('order', 2, 'tense.present_simple.use', { prompt: { bn: '"আমি সবসময় তাড়াতাড়ি ঘুম থেকে উঠি।" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['I', 'always', 'get', 'up', 'early.'] }, 'কর্তা I, তারপর always, তারপর ক্রিয়া get up, শেষে early।'),
        q('translate', 2, 'tense.present_simple.use', { prompt: { bn: 'আমি কখনো মিথ্যা কথা বলি না।' }, accept: ['I never tell lies.', 'I never tell a lie.', 'I never lie.'] }, 'never নিজেই "না", তাই do not লাগবে না: I never tell lies।'),
        q('translate', 3, 'tense.present_simple.use', { prompt: { bn: 'পৃথিবী সূর্যের চারদিকে ঘোরে।' }, accept: ['The earth moves round the sun.', 'The earth moves around the sun.', 'The earth goes round the sun.', 'The earth goes around the sun.', 'The earth revolves round the sun.', 'The earth revolves around the sun.'] }, 'চিরসত্য → present indefinite। পৃথিবী একটা, তাই moves / revolves।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Positive sentences: subject and verb', bn: 'হ্যাঁ-বাচক বাক্য: কর্তা আর ক্রিয়ার সম্পর্ক' },
      minutes: 14,
      concepts: ['tense.present_simple.positive', 'tense.present_simple.third_person_s'],
      learn: 'এই পাঠে শিখব present indefinite-এর **হ্যাঁ-বাচক বাক্য (positive sentence)** — আর সবচেয়ে জরুরি নিয়মটা: **কর্তা দেখে verb-এর রূপ ঠিক করা।** কখন "play" আর কখন "plays" — এই একটা প্রশ্নের উত্তর জানলেই এই tense-এর অর্ধেক কাজ শেষ।',
      why: 'পরীক্ষার error spotting-এ সবচেয়ে বেশি আসে এই ভুল — "He go", "She like", "They plays"। কর্তা আর ক্রিয়ার মিল (subject–verb agreement) পুরো ইংরেজি ব্যাকরণের একটা স্তম্ভ। এখানে ভিত শক্ত হলে Level 4-এর কঠিন agreement নিয়মও সহজ লাগবে।',
      concept: `বাংলায় কর্তা বদলালে ক্রিয়ার শেষটা বদলায়:

- আমি খেল**ি** · তুমি খেল**ো** · সে খেল**ে** · তিনি খেল**েন**

ইংরেজিতে ব্যাপারটা অনেক সহজ — রূপ মাত্র **দুটো**:

- I **play** · we **play** · you **play** · they **play**
- he **plays** · she **plays** · it **plays** · Ravi **plays**

মানে: **একজন তৃতীয় ব্যক্তি (he / she / it / একটা নাম / একটা জিনিস) হলে verb-এ s।** বাকি সবার ক্ষেত্রে verb যেমন আছে তেমন।`,
      explain: `**গঠন:**

> **I / We / You / They / বহুবচন + V1** → I play, They play, The boys play
> **He / She / It / একবচন নাম + V1 + s / es** → He plays, Rina plays, The dog barks

**কোন কর্তা "একজন" (third person singular)?**

| s লাগবে ✅ | s লাগবে না ❌ |
|---|---|
| he, she, it | I, we, you, they |
| Ravi, Rina, my mother (একজন মানুষ) | Ravi and Mina (দুজন) |
| the dog, the train (একটা প্রাণী বা জিনিস) | the dogs, the trains (বহুবচন) |
| water, milk (গোনা যায় না এমন জিনিস) | my parents, students |

**মনে রাখার কৌশল:** "s একবারই।" কর্তা একবচন হলে তার শেষে s থাকে না (Ravi, the dog), তাই s যায় verb-এ (plays, barks)। কর্তা বহুবচন হলে কর্তার শেষেই প্রায়ই s থাকে (the dog**s**), তাই verb-এ s লাগে না (bark)।

**"and" দিয়ে দুজন:** Ravi **and** Mina = দুজন = they। তাই Ravi and Mina **go** (goes নয়)।

**I আর you — কখনো s নয়।** I likes, you speaks — দুটোই ভুল। you একজন হলেও তার সঙ্গে s বসে না।

**সম্মানসূচক "তিনি / উনি":** বাংলায় "তিনি করেন" শুনে বহুবচন মনে হতে পারে, কিন্তু মানুষটা একজন — তাই He works, She teaches।`,
      rules: [
        { formula: 'I / we / you / they + V1', note: 'এই কর্তাদের পরে verb-এ কিছু যোগ হয় না: I play, they play।' },
        { formula: 'he / she / it / one name / one thing + V1 + s', note: 'একজন তৃতীয় ব্যক্তি হলে verb-এ s: He plays, Rina sings।' },
        { formula: 'A and B + V1', note: 'and দিয়ে জোড়া দুজন = বহুবচন: Ravi and Mina go।' },
      ],
      examples: [
        ex('আমি ক্রিকেট খেলি।', 'I play cricket.', [S('আমি', 'I'), V('খেলি', 'play'), O('ক্রিকেট', 'cricket')]),
        ex('তুমি ভালো ইংরেজি বলো।', 'You speak English well.', [S('তুমি', 'You'), V('বলো', 'speak'), O('ইংরেজি', 'English')], 'you-র পরে কখনো s নয়।'),
        ex('সে (ছেলে) ফুটবল খেলে।', 'He plays football.', [S('সে', 'He'), V('খেলে', 'plays'), O('ফুটবল', 'football')], 'কর্তা he (একজন), তাই play-এর সঙ্গে s: plays।'),
        ex('আমার দাদা দিল্লিতে কাজ করেন।', 'My elder brother works in Delhi.', [S('আমার দাদা', 'My elder brother'), V('কাজ করেন', 'works'), PLACE('দিল্লিতে', 'in Delhi')], '"করেন" সম্মানের রূপ, কিন্তু মানুষ একজন — তাই works।'),
        ex('রবি আর মিনা একই স্কুলে যায়।', 'Ravi and Mina go to the same school.', [S('রবি আর মিনা', 'Ravi and Mina'), V('যায়', 'go'), PLACE('একই স্কুলে', 'to the same school')], 'দুজন, তাই go (goes নয়)।'),
        ex('কুকুরটা রাতে ঘেউ ঘেউ করে।', 'The dog barks at night.', [S('কুকুরটা', 'The dog'), V('ঘেউ ঘেউ করে', 'barks'), TIME('রাতে', 'at night')], 'একটা কুকুর → barks।'),
        ex('কুকুরগুলো রাতে ঘেউ ঘেউ করে।', 'The dogs bark at night.', [S('কুকুরগুলো', 'The dogs'), V('ঘেউ ঘেউ করে', 'bark'), TIME('রাতে', 'at night')], 'অনেক কুকুর → bark।'),
      ],
      translate: [
        { bn: 'আমার বোন গান শেখে।', en: 'My sister learns music.', literal: 'My sister learn music.', note: 'বোন একজন, তাই learns।' },
        { bn: 'তারা একটা গ্রামে থাকে।', en: 'They live in a village.', literal: 'They lives in a village.', note: 'They-র পরে s নয়।' },
        { bn: 'রবি আর মিনা একসঙ্গে পড়াশোনা করে।', en: 'Ravi and Mina study together.', literal: 'Ravi and Mina studies together.', note: 'দুজন, তাই study।' },
        { bn: 'আমার মা স্কুলে পড়ান।', en: 'My mother teaches in a school.', note: 'মা একজন, তাই teach + es = teaches (es-এর নিয়ম পরের পাঠে)।' },
      ],
      rightWrong: [
        { wrong: 'She sing well.', right: 'She sings well.', why: 'she-র পরে verb-এ s বসে।' },
        { wrong: 'They plays cricket.', right: 'They play cricket.', why: 'they-র পরে s বসে না।' },
        { wrong: 'Ravi and Mina goes to school.', right: 'Ravi and Mina go to school.', why: 'and দিয়ে দুজন — বহুবচন, তাই go।' },
        { wrong: 'I likes mangoes.', right: 'I like mangoes.', why: 'I-এর পরে কখনো s নয়।' },
      ],
      mistakes: [
        { title: 'সব জায়গায় s বসানো', body: 'কেউ কেউ ভাবে present indefinite মানেই s — "I likes", "You knows"। না: s শুধু he / she / it বা একজনের পরে।' },
        { title: '"তিনি / করেন" দেখে s বাদ দেওয়া', body: 'বাংলার সম্মানের রূপ (তিনি যান, বাবা পড়েন) শুনে বহুবচন মনে হয়। কিন্তু মানুষ একজন: My father **reads**, He **goes**।' },
      ],
      realLife: 'অন্যের পরিচয় দিতে গেলে প্রতিটা বাক্যে s খেয়াল রাখতে হয়: **"My father works in a bank. My mother teaches in a school. My brother studies in college."** ইন্টারভিউতে "My father work" বললেই শ্রোতা ভুলটা ধরে ফেলেন।',
      revision: [
        'I / we / you / they-র পরে verb মূল রূপে (play), s ছাড়া।',
        'he / she / it / একজন / একটা জিনিস + V1 + s (plays)।',
        'and দিয়ে দুজন হলে বহুবচন — s নয়।',
        'I আর you-র পরে কখনো s নয়।',
        'সম্মানের "তিনি" একজনই — s লাগবে।',
      ],
      items: [
        q('mcq', 1, 'tense.present_simple.third_person_s', { prompt: { bn: 'কোন কর্তার পরে present indefinite-এ verb-এ s বসে?' }, options: ['he', 'they', 'I'], answer: 0, whyWrong: [null, 'they বহুবচন — s বসে না।', 'I-এর পরে কখনো s নয়।'] }, 'he / she / it বা একজনের পরে verb-এ s।'),
        q('mcq', 1, 'tense.present_simple.positive', { prompt: { bn: 'শূন্যস্থানে কোনটি বসবে?', en: 'They ___ in a village.' }, options: ['live', 'lives', 'living'], answer: 0, whyWrong: [null, 'they-র পরে s বসে না।', 'present indefinite-এ -ing রূপ বসে না।'] }, 'কর্তা They মানে একের বেশি জন, তাই ক্রিয়ায় s বসে না: **live**। যেমন: They work in a shop.'),
        q('mcq', 2, 'tense.present_simple.third_person_s', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['My brother works in Delhi.', 'My brother work in Delhi.', 'My brother working in Delhi.'], answer: 0, whyWrong: [null, 'brother একজন — verb-এ s চাই।', '-ing রূপ একা verb হিসেবে বসে না।'] }, 'My brother একজন, তাই সাধারণ বর্তমানে ক্রিয়ায় s বসে: **works**। যেমন: My sister teaches English.'),
        q('mcq', 2, 'tense.present_simple.positive', { prompt: { bn: 'শূন্যস্থানে কোনটি বসবে?', en: 'Ravi and Mina ___ to the same school.' }, options: ['go', 'goes', 'going'], answer: 0, whyWrong: [null, 'and দিয়ে দুজন — বহুবচন, তাই s নয়।', '-ing রূপ একা বসে না।'] }, 'Ravi আর Mina দুজন, **and** দিয়ে জোড়া হওয়ায় কর্তা বহুবচন, তাই s ছাড়া **go**। যেমন: Tom and Sam play football.'),
        q('mcq', 3, 'tense.present_simple.third_person_s', { prompt: { bn: 'শূন্যস্থানে কোনটি বসবে?', en: 'The dog ___ at night.' }, options: ['bark', 'barks', 'barking'], answer: 1, whyWrong: ['একটা কুকুর — একবচন, তাই verb-এ s চাই।', null, '-ing রূপ একা বসে না।'] }, 'The dog একটা কুকুর, অর্থাৎ একবচন, তাই ক্রিয়ায় s বসে: **barks**। যেমন: The cat sleeps all day.'),
        q('fill', 1, 'tense.present_simple.third_person_s', { prompt: { en: 'She ___ well.', bn: 'সে (মেয়ে) ভালো গান গায়।' }, accept: ['sings'], options: ['sing', 'sings', 'singing'] }, 'কর্তা She একজন, তাই "গান গায়" বোঝাতে sing-এর শেষে s বসে: **sings**। যেমন: He dances well.'),
        q('fill', 2, 'tense.present_simple.positive', { prompt: { en: 'You ___ English well.', bn: 'তুমি ভালো ইংরেজি বলো।' }, accept: ['speak'], options: ['speak', 'speaks', 'speaking'] }, '**you** একজনকে বোঝালেও ক্রিয়ায় s বসে না, তাই speak। যেমন: You drive very carefully.'),
        q('fill', 3, 'tense.present_simple.third_person_s', { prompt: { en: 'My sister ___ music.', bn: 'আমার বোন গান শেখে।' }, accept: ['learns'] }, 'My sister একজন, তাই সাধারণ বর্তমানে learn-এর সঙ্গে s: **learns**। যেমন: My brother plays the flute.'),
        q('error', 1, 'tense.present_simple.positive', { prompt: TAP, segments: ['They', 'plays', 'cricket on Sundays.'], wrong: 1, fix: 'play' }, 'They বহুবচন কর্তা, তাই ক্রিয়ায় s থাকবে না: plays নয়, **play**। যেমন: They watch films on Saturdays.'),
        q('error', 2, 'tense.present_simple.positive', { prompt: TAP, segments: ['I', 'likes', 'sweets very much.'], wrong: 1, fix: 'like' }, '**I** একজন হলেও তার পরের ক্রিয়ায় s বসে না, তাই like। যেমন: I drink milk at night.'),
        q('error', 3, 'tense.present_simple.positive', { prompt: TAP, segments: ['Ravi and Mina', 'goes', 'to school together.'], wrong: 1, fix: 'go' }, 'and দিয়ে দুজন — বহুবচন: Ravi and Mina go।'),
        q('translate', 2, 'tense.present_simple.positive', { prompt: { bn: 'তারা একটা গ্রামে থাকে।' }, accept: ['They live in a village.'] }, '"তারা থাকে" স্থায়ী কথা, তাই সাধারণ বর্তমান; They বহুবচন বলে s ছাড়া **live**। যেমন: They work in a factory.'),
        q('translate', 3, 'tense.present_simple.third_person_s', { prompt: { bn: 'আমার দাদা দিল্লিতে কাজ করেন।' }, accept: ['My elder brother works in Delhi.', 'My brother works in Delhi.', 'My grandfather works in Delhi.', 'My older brother works in Delhi.'] }, '"করেন" সম্মানের রূপ, কিন্তু মানুষ একজন — তাই works।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Adding -s or -es: spelling rules', bn: 'verb-এ s না es: বানানের নিয়ম' },
      minutes: 14,
      concepts: ['tense.present_simple.third_person_s'],
      learn: 'আগের পাঠে শিখেছি he / she / it-এর পরে verb-এ s বসে। কিন্তু সবসময় শুধু s নয় — কখনো **es**, কখনো **y বদলে ies**, আর have হয়ে যায় **has**। এই পাঠে এই বানানের নিয়মগুলো শিখব, যাতে "gos", "studys", "haves"-এর মতো ভুল আর না হয়।',
      why: 'লেখার পরীক্ষায় বানান ভুল মানেই নম্বর কাটা। Descriptive paper-এ, চিঠিতে, précis-এ — "He gos" বা "She studys" দেখলে পরীক্ষক সঙ্গে সঙ্গে বুঝে যান ভিত দুর্বল। নিয়মগুলো মাত্র পাঁচটা, একবার শিখলে সারা জীবন কাজে লাগবে।',
      concept: `বাংলায় যেমন উচ্চারণ সহজ রাখতে শব্দ একটু বদলায়, ইংরেজিতেও তাই। "go" + s = "gos" উচ্চারণ করা কঠিন, তাই লেখা হয় **goes**। "watch" + s = "watchs" বলাই যায় না, তাই **watches**।

মূল ভাবনা: **শব্দের শেষ অক্ষর দেখে ঠিক করো — s, es, না ies।**`,
      explain: `**নিয়ম ১ — বেশিরভাগ verb: শুধু s**
play → play**s** · eat → eat**s** · read → read**s** · work → work**s** · like → like**s**

**নিয়ম ২ — শেষে s, ss, sh, ch, x, z বা o থাকলে: es**
pass → pass**es** · wash → wash**es** · watch → watch**es** · teach → teach**es** · fix → fix**es** · go → go**es** · do → do**es**
(কারণ: এগুলোর পরে শুধু s দিলে উচ্চারণ করা যায় না, বা বানান অদ্ভুত দেখায়।)

**নিয়ম ৩ — শেষে ব্যঞ্জনবর্ণ + y: y বাদ দিয়ে ies**
study → stud**ies** · cry → cr**ies** · fly → fl**ies** · try → tr**ies** · carry → carr**ies**

**নিয়ম ৪ — শেষে স্বরবর্ণ (a, e, o, u) + y: শুধু s**
play → play**s** · buy → buy**s** · say → say**s** · enjoy → enjoy**s**
(y-এর আগে স্বরবর্ণ থাকলে y বদলায় না।)

**নিয়ম ৫ — have → has** (একমাত্র সম্পূর্ণ আলাদা রূপ)
I **have** a bicycle. কিন্তু He **has** a bicycle. ("haves" বলে কোনো শব্দ নেই।)

বাংলায় "আছে" দিয়ে মালিকানা বোঝালে ইংরেজিতে প্রায়ই have / has: তার একটা সাইকেল আছে = He **has** a bicycle.

| verb-এর শেষ | যোগ করো | উদাহরণ |
|---|---|---|
| সাধারণ | s | reads, works |
| s, sh, ch, x, o | es | washes, watches, goes |
| ব্যঞ্জন + y | y → ies | studies, cries |
| স্বর + y | s | plays, buys |
| have | has | has |`,
      rules: [
        { formula: 'verb + s', note: 'বেশিরভাগ verb: reads, works, eats।' },
        { formula: '-s / -sh / -ch / -x / -o + es', note: 'এই অক্ষরগুলোতে শেষ হলে es বসে: washes, watches, fixes, goes, does।' },
        { formula: 'consonant + y → ies · vowel + y → ys', note: 'studies, cries; কিন্তু plays, buys।' },
        { formula: 'have → has', note: 'he / she / it-এর পরে have নয়, has।' },
      ],
      examples: [
        ex('সে (মেয়ে) সন্ধ্যায় টিভি দেখে।', 'She watches TV in the evening.', [S('সে', 'She'), V('দেখে', 'watches'), O('টিভি', 'TV'), TIME('সন্ধ্যায়', 'in the evening')], 'watch-এর শেষে ch → es।'),
        ex('সে (ছেলে) বাসে করে অফিসে যায়।', 'He goes to the office by bus.', [S('সে', 'He'), V('যায়', 'goes'), PLACE('অফিসে', 'to the office')], 'go-র শেষে o → es।'),
        ex('আমার ভাই কলেজে পড়ে।', 'My brother studies in college.', [S('আমার ভাই', 'My brother'), V('পড়ে', 'studies'), PLACE('কলেজে', 'in college')], 'study: d (ব্যঞ্জন) + y → ies।'),
        ex('শিশুটি রাতে কাঁদে।', 'The baby cries at night.', [S('শিশুটি', 'The baby'), V('কাঁদে', 'cries'), TIME('রাতে', 'at night')], 'cry-এর y-এর আগে ব্যঞ্জন r, তাই y বদলে ies: cries।'),
        ex('রবি বাজার থেকে সবজি কেনে।', 'Ravi buys vegetables from the market.', [S('রবি', 'Ravi'), V('কেনে', 'buys'), O('সবজি', 'vegetables')], 'buy: u (স্বর) + y → শুধু s।'),
        ex('তার (মেয়েটির) দুটো বোন আছে।', 'She has two sisters.', [S('তার', 'She'), V('আছে', 'has'), O('দুটো বোন', 'two sisters')], 'বাংলায় "তার … আছে", ইংরেজিতে She has।'),
        ex('সে (ছেলে) কম্পিউটার সারায়।', 'He fixes computers.', [S('সে', 'He'), V('সারায়', 'fixes'), O('কম্পিউটার', 'computers')], 'fix-এর শেষে x → es।'),
      ],
      translate: [
        { bn: 'আমার মা রোজ জামাকাপড় কাচেন।', en: 'My mother washes clothes every day.', literal: 'My mother washs clothes every day.', note: 'wash-এর শেষে sh → es।' },
        { bn: 'রিনা মন দিয়ে পড়াশোনা করে।', en: 'Rina studies hard.', literal: 'Rina studys hard.', note: 'study → studies। "মন দিয়ে পড়া" = study hard।' },
        { bn: 'বাবা বাসে করে অফিসে যান।', en: 'My father goes to the office by bus.', literal: 'My father gos to the office by bus.', note: 'go-র শেষে o, তাই es যোগ করে goes।' },
        { bn: 'তার (ছেলেটির) একটা সাইকেল আছে।', en: 'He has a bicycle.', literal: 'His a bicycle is.', note: 'মালিকানার "আছে" = have / has; he-র পরে has।' },
      ],
      rightWrong: [
        { wrong: 'He gos to school.', right: 'He goes to school.', why: 'go-র শেষে o, তাই es: goes।' },
        { wrong: 'She studys hard.', right: 'She studies hard.', why: 'study-র y-এর আগে ব্যঞ্জন (d), তাই y → ies।' },
        { wrong: 'Ravi plaies football.', right: 'Ravi plays football.', why: 'play-এর y-এর আগে স্বর (a), তাই শুধু s।' },
        { wrong: 'He haves a car.', right: 'He has a car.', why: 'have-এর he / she রূপ has; "haves" বলে শব্দ নেই।' },
      ],
      mistakes: [
        { title: 'সব y-কে ies করে ফেলা', body: 'study → studies ঠিক, কিন্তু play → plays, buy → buys। y-এর আগে স্বরবর্ণ (a, e, o, u) থাকলে y বদলায় না।' },
        { title: 'have-এ s যোগ করা', body: '"haves" বা "He have" — দুটোই ভুল। he / she / it / একজনের পরে **has**।' },
      ],
      realLife: 'কারো রুটিন লেখার সময় (রিপোর্ট, চিঠি, রচনা) এই বানানগুলো বারবার আসে: **"He goes to work at nine. He watches the news at night. He has two children."** একবার ঠিক লিখতে শিখলে আর ভাবতে হবে না।',
      revision: [
        'সাধারণ verb + s: reads, works।',
        's, sh, ch, x, o-তে শেষ হলে + es: washes, watches, goes।',
        'ব্যঞ্জন + y → ies: studies, cries।',
        'স্বর + y → শুধু s: plays, buys।',
        'he / she / it-এর পরে have নয়, has।',
      ],
      items: [
        q('mcq', 1, 'tense.present_simple.third_person_s', { prompt: { bn: 'he-র সঙ্গে go-র ঠিক রূপ কোনটি?' }, options: ['goes', 'gos', 'goies'], answer: 0, whyWrong: [null, 'o-তে শেষ হলে শুধু s নয়, es।', 'go-র শেষে y নেই; ies বসে না।'] }, 'go-র শেষে **o** আছে, তাই he-র সঙ্গে শুধু s নয়, es বসে: **goes**। আরেকটা উদাহরণ: do থেকে does।'),
        q('mcq', 1, 'tense.present_simple.third_person_s', { prompt: { bn: 'she-র সঙ্গে study-র ঠিক রূপ কোনটি?' }, options: ['studies', 'studys', 'studyes'], answer: 0, whyWrong: [null, 'y-এর আগে ব্যঞ্জন (d) — y বদলে ies হবে।', 'y রেখে es যোগ হয় না।'] }, 'study-র y-এর আগে ব্যঞ্জনবর্ণ d আছে (a, e, i, o, u নয়), তাই y বদলে ies: **studies**। যেমন: carry থেকে carries।'),
        q('mcq', 2, 'tense.present_simple.third_person_s', { prompt: { bn: 'Ravi-র সঙ্গে play-এর ঠিক রূপ কোনটি?' }, options: ['plays', 'plaies', 'playes'], answer: 0, whyWrong: [null, 'y-এর আগে স্বর (a) — y বদলায় না।', 'play-এর শেষে ch / sh / o নেই; es নয়।'] }, 'play-এর y-এর আগে স্বরবর্ণ a আছে, তাই y বদলায় না, শুধু s বসে: **plays**। যেমন: enjoy থেকে enjoys।'),
        q('mcq', 2, 'tense.present_simple.third_person_s', { prompt: { bn: 'শূন্যস্থানে কোনটি বসবে?', en: 'She ___ two sisters.' }, options: ['has', 'have', 'haves'], answer: 0, whyWrong: [null, 'she-র পরে have নয়।', '"haves" বলে কোনো শব্দ নেই।'] }, 'কর্তা She একজন, তাই "আছে" বোঝাতে have বদলে **has** হয়। যেমন: He has a red cycle.'),
        q('mcq', 3, 'tense.present_simple.third_person_s', { prompt: { bn: 'কোন বাক্যে বানান ভুল আছে?' }, options: ['He watchs TV every night.', 'She fixes old bicycles.', 'He buys fruit every day.'], answer: 0, whyWrong: [null, 'fix-এর শেষে x → fixes ঠিক।', 'buy: স্বর + y → buys ঠিক।'] }, 'watch-এর শেষে ch, তাই watches হবে — watchs ভুল।'),
        q('fill', 1, 'tense.present_simple.third_person_s', { prompt: { en: 'She ___ TV in the evening.', bn: 'সে (মেয়ে) সন্ধ্যায় টিভি দেখে।' }, accept: ['watches'], options: ['watch', 'watches', 'watchs'] }, 'কর্তা She একজন, আর watch শেষ হয়েছে **ch** দিয়ে, তাই es বসে: watches। যেমন: He teaches music.'),
        q('fill', 2, 'tense.present_simple.third_person_s', { prompt: { en: 'My brother ___ in college.', bn: 'আমার ভাই কলেজে পড়ে।' }, accept: ['studies'], options: ['studys', 'studies', 'study'] }, 'My brother একজন, আর study-র y-এর আগে ব্যঞ্জনবর্ণ আছে, তাই y বদলে ies: **studies**। যেমন: A bird flies.'),
        q('fill', 3, 'tense.present_simple.third_person_s', { prompt: { en: 'The baby ___ at night. (cry)', bn: 'শিশুটি রাতে কাঁদে।' }, accept: ['cries'] }, 'The baby একজন, আর cry-র y-এর আগে ব্যঞ্জনবর্ণ r, তাই y বদলে ies: **cries**। যেমন: He tries hard.'),
        q('fill', 3, 'tense.present_simple.third_person_s', { prompt: { en: 'He ___ to the office by bus. (go)', bn: 'সে বাসে করে অফিসে যায়।' }, accept: ['goes'] }, 'কর্তা He একজন, আর go-র শেষে o, তাই es যোগ হয়ে **goes**। যেমন: She does her homework at night.'),
        q('error', 2, 'tense.present_simple.third_person_s', { prompt: TAP, segments: ['Ravi', 'buies', 'vegetables from the market.'], wrong: 1, fix: 'buys' }, 'buy-এর y-এর আগে স্বর (u), তাই শুধু s: buys।'),
        q('error', 3, 'tense.present_simple.third_person_s', { prompt: TAP, segments: ['My mother', 'washs', 'clothes every morning.'], wrong: 1, fix: 'washes' }, 'wash-এর শেষে **sh**, তাই শুধু s দিলে হয় না, es লাগে: washes। যেমন: He brushes his hair.'),
        q('translate', 2, 'tense.present_simple.third_person_s', { prompt: { bn: 'তার (ছেলেটির) একটা সাইকেল আছে।' }, accept: ['He has a bicycle.', 'He has a cycle.', 'He has a bike.', 'He has got a bike.', 'He has got a bicycle.', 'He has got a cycle.'] }, 'বাংলার "আছে" এখানে নিজের জিনিস বোঝাচ্ছে, তাই have; কর্তা He একজন বলে **has**। যেমন: He has a new phone.'),
        q('translate', 3, 'tense.present_simple.third_person_s', { prompt: { bn: 'রিনা মন দিয়ে পড়াশোনা করে।' }, accept: ['Rina studies hard.', 'Rina studies attentively.', 'Rina studies carefully.', 'Rina studies with attention.'] }, 'study → studies (ব্যঞ্জন + y)। মন দিয়ে = hard / attentively।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Negative sentences: do not / does not', bn: 'না-বাচক বাক্য: do not / does not' },
      minutes: 14,
      concepts: ['tense.present_simple.negative'],
      learn: 'এই পাঠে শিখব present indefinite-এ **না-বাচক বাক্য (negative sentence)** — "আমি মাছ খাই না", "সে চা খায় না"। ইংরেজিতে শুধু not বসালে হয় না; একটা **সাহায্যকারী ক্রিয়া (do / does)** লাগে। আর সবচেয়ে জরুরি: does বসালে মূল verb-এর s চলে যায়।',
      why: '"He does not goes" — পরীক্ষার error spotting-এ এটা একেবারে বাঁধা প্রশ্ন। আর রোজকার জীবনে "আমি জানি না", "আমার লাগবে না", "সে এখানে থাকে না" — এসব না-বাচক কথা সারাক্ষণ বলতে হয়। নিয়মটা ছোট, কিন্তু ভুল হয় খুব বেশি।',
      concept: `বাংলায় না-বাচক করা খুব সহজ — ক্রিয়ার পরে **"না"** বসিয়ে দাও:
আমি মাছ খাই → আমি মাছ খাই **না**।

ইংরেজিতে "I eat not fish" বা "I not eat fish" — দুটোই ভুল। ইংরেজিতে **not একা বসতে পারে না**; তার একজন সঙ্গী লাগে — **do** বা **does**:
I **do not** eat fish.

মনে রাখো: do / does এখানে "করা" নয় — এরা শুধু সাহায্যকারী (helping verb), not-কে বসার জায়গা করে দেয়।`,
      explain: `**গঠন:**

> **I / We / You / They + do not + V1** → I do not eat fish.
> **He / She / It / একজন + does not + V1** → He does not eat fish.

**সবচেয়ে জরুরি নিয়ম: does-এর পরে verb-এ s থাকে না।**

হ্যাঁ-বাচকে s ছিল verb-এ: He **eats** fish.
না-বাচকে সেই s চলে যায় **does**-এ (do + es = does): He **does** not **eat** fish.

s একবারই বসে — হয় verb-এ, নয় does-এ। দুজায়গায় কখনো নয়। তাই "He does not eats" ভুল।

**ছোট রূপ (contraction):** কথায় আর সাধারণ লেখায় —
do not = **don't** · does not = **doesn't**
I **don't** know. She **doesn't** like coffee.
(অফিসের চিঠি বা পরীক্ষার রচনায় পুরো রূপ do not / does not লেখাই ভালো।)

**have-এর না-বাচক:** He has a car → He **does not have** a car. (has নয়, have — কারণ s চলে গেছে does-এ।)

**never হলে do not লাগে না:** I never eat meat. ("I do not never" ভুল।)

| হ্যাঁ-বাচক | না-বাচক |
|---|---|
| I play. | I do not play. |
| They live here. | They do not live here. |
| He plays. | He does not play. |
| Rina has a pen. | Rina does not have a pen. |`,
      rules: [
        { formula: 'I / we / you / they + do not + V1', note: 'আমি / আমরা / তুমি / তারা "করে না" → do not।' },
        { formula: 'he / she / it / one + does not + V1', note: 'একজনের ক্ষেত্রে does not; তারপর verb-এ s নয়।' },
        { formula: "do not = don't · does not = doesn't", note: 'কথ্য ছোট রূপ; পরীক্ষার লেখায় পুরো রূপ নিরাপদ।' },
      ],
      examples: [
        ex('আমি মাংস খাই না।', 'I do not eat meat.', [S('আমি', 'I'), NOT('না', 'do not'), V('খাই', 'eat'), O('মাংস', 'meat')], 'বাংলার "না" বসে শেষে; ইংরেজিতে do not বসে verb-এর আগে।'),
        ex('আমরা রাতে টিভি দেখি না।', 'We do not watch TV at night.', [S('আমরা', 'We'), NOT('না', 'do not'), V('দেখি', 'watch'), O('টিভি', 'TV'), TIME('রাতে', 'at night')]),
        ex('সে (ছেলে) চা খায় না।', 'He does not drink tea.', [S('সে', 'He'), NOT('না', 'does not'), V('খায়', 'drink'), O('চা', 'tea')], 'drinks নয়, drink — s চলে গেছে does-এ।'),
        ex('সে (মেয়ে) কফি পছন্দ করে না।', "She doesn't like coffee.", [S('সে', 'She'), NOT('না', "doesn't"), V('পছন্দ করে', 'like'), O('কফি', 'coffee')], "doesn't হল does not-এর ছোট রূপ।"),
        ex('তারা এখানে থাকে না।', "They don't live here.", [S('তারা', 'They'), NOT('না', "don't"), V('থাকে', 'live'), PLACE('এখানে', 'here')]),
        ex('আমার বাবা ধূমপান করেন না।', 'My father does not smoke.', [S('আমার বাবা', 'My father'), NOT('না', 'does not'), V('ধূমপান করেন', 'smoke')], 'ধূমপান করা = smoke (এক শব্দ)।'),
        ex('রিনার কোনো সাইকেল নেই।', 'Rina does not have a bicycle.', [S('রিনার', 'Rina'), NOT('নেই', 'does not have'), O('কোনো সাইকেল', 'a bicycle')], '"নেই" = does not have (has নয়)।'),
      ],
      translate: [
        { bn: 'আমি মাছ খাই না।', en: 'I do not eat fish.', literal: 'I eat not fish.', note: 'not একা বসে না; do not + eat।' },
        { bn: 'সে (মেয়ে) চা খায় না।', en: 'She does not drink tea.', literal: 'She not drinks tea.', note: 'she → does not; তারপর drink (s ছাড়া)।' },
        { bn: 'তারা ইংরেজি বলে না।', en: 'They do not speak English.', literal: 'They speak not English.', note: 'কর্তা they (বহুবচন), তাই does নয়, do not।' },
        { bn: 'রবি রবিবারে স্কুলে যায় না।', en: 'Ravi does not go to school on Sundays.', literal: 'Ravi does not goes to school on Sundays.', note: 'does-এর পরে goes নয়, go।' },
      ],
      rightWrong: [
        { wrong: 'He does not goes to school.', right: 'He does not go to school.', why: 'does-এর পরে verb-এ s থাকে না।' },
        { wrong: 'She do not like milk.', right: 'She does not like milk.', why: 'she-র সঙ্গে do নয়, does।' },
        { wrong: 'I not eat meat.', right: 'I do not eat meat.', why: 'not একা বসে না; সঙ্গে do লাগে।' },
        { wrong: 'He does not has a car.', right: 'He does not have a car.', why: 'does-এর পরে has নয়, have।' },
      ],
      mistakes: [
        { title: 'does-এর পরেও s রাখা', body: '"He does not likes", "She doesn\'t knows" — খুব সাধারণ ভুল। s একবারই বসে: does-এ বসলে verb থেকে চলে যায়।' },
        { title: 'do / does ছাড়া শুধু not', body: '"I not go", "She not come" — বাংলার "না"-র মতো not বসিয়ে দেওয়া। ইংরেজিতে সবসময় do not / does not।' },
      ],
      realLife: 'অফিসে, দোকানে, ফোনে না-বাচক কথা লাগে সারাক্ষণ: **"I don\'t understand. Please say it again." "He doesn\'t work here." "We don\'t accept cards."** ঠিকঠাক বলতে পারলে কথাবার্তা অনেক সহজ হয়।',
      revision: [
        'I / we / you / they হলে: do not + verb-এর মূল রূপ।',
        'he / she / it / একজন + does not + V1।',
        'does-এর পরে verb-এ s নয় (does not go)।',
        "ছোট রূপ: do not = don't, does not = doesn't।",
        'নেই / থাকে না (মালিকানা) = does not have / do not have।',
      ],
      items: [
        q('mcq', 1, 'tense.present_simple.negative', { prompt: { bn: '"আমি মাংস খাই না।" — ঠিক ইংরেজি কোনটি?' }, options: ['I do not eat meat.', 'I not eat meat.', 'I does not eat meat.'], answer: 0, whyWrong: [null, 'not একা বসে না; do লাগবে।', 'I-এর সঙ্গে does নয়, do।'] }, 'কর্তা I, তাই do not; তারপর মূল verb eat।'),
        q('mcq', 1, 'tense.present_simple.negative', { prompt: { bn: 'শূন্যস্থানে কোনটি বসবে?', en: 'He ___ drink tea.' }, options: ['does not', 'do not', 'not'], answer: 0, whyWrong: [null, 'he-র সঙ্গে do নয়, does।', 'not একা বসে না।'] }, 'কর্তা he (একজন), তাই do not নয়, does not।'),
        q('mcq', 2, 'tense.present_simple.negative', { prompt: { bn: 'শূন্যস্থানে কোনটি বসবে?', en: 'She does not ___ coffee.' }, options: ['like', 'likes', 'liking'], answer: 0, whyWrong: [null, 'does-এর পরে verb-এ s বসে না।', 'does-এর পরে -ing রূপ নয়, মূল রূপ।'] }, 'does not-এর পরে verb মূল রূপে থাকে: like (likes নয়)।'),
        q('mcq', 2, 'tense.present_simple.negative', { prompt: { bn: '"doesn\'t" — এর পুরো রূপ কী?' }, options: ['does not', 'do not', 'did not'], answer: 0, whyWrong: [null, "do not-এর ছোট রূপ don't।", "did not-এর ছোট রূপ didn't (অতীত)।"] }, '**doesn\'t** হল does আর not জুড়ে ছোট করা রূপ; \' চিহ্নটা বাদ পড়া o-র জায়গায় বসে। যেমন: She doesn\'t dance.'),
        q('mcq', 3, 'tense.present_simple.negative', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['My father does not smoke.', 'My father does not smokes.', 'My father do not smoke.'], answer: 0, whyWrong: [null, 'does-এর পরে s বসে না।', 'father একজন — do নয়, does।'] }, 'My father একজন, তাই **does not**; s আগেই does-এ চলে গেছে বলে পরে শুধু smoke। যেমন: My mother does not eat fish.'),
        q('fill', 1, 'tense.present_simple.negative', { prompt: { en: 'They ___ live here.', bn: 'তারা এখানে থাকে না।' }, accept: ['do not'], options: ['do not', 'does not', 'not'] }, '"থাকে না" না-বাচক কথা, আর কর্তা They বহুবচন, তাই **do not** + মূল ক্রিয়া। যেমন: We do not play here.'),
        q('fill', 2, 'tense.present_simple.negative', { prompt: { en: 'Ravi ___ go to school on Sundays.', bn: 'রবি রবিবারে স্কুলে যায় না।' }, accept: ['does not'], options: ['do not', 'does not', 'not'] }, 'Ravi একজন, তাই সাধারণ বর্তমানে "না" বলতে **does not** বসে। যেমন: Mina does not work on Fridays.'),
        q('fill', 3, 'tense.present_simple.negative', { prompt: { en: 'She does not ___ meat.', bn: 'সে (মেয়ে) মাংস খায় না।' }, accept: ['eat'] }, 'does not-এর পরে ক্রিয়ার মূল রূপ বসে, কর্তা একজন হলেও s নয়: **eat**। যেমন: He does not like noise.'),
        q('error', 2, 'tense.present_simple.negative', { prompt: TAP, segments: ['He', 'does not goes', 'to the market.'], wrong: 1, fix: 'does not go' }, 'does-এর মধ্যেই es আছে, তাই পরের ক্রিয়ায় আবার বসে না: **does not go**। যেমন: She does not sing.'),
        q('error', 3, 'tense.present_simple.negative', { prompt: TAP, segments: ['My sisters', 'does not', 'like sweets.'], wrong: 1, fix: 'do not' }, 'My sisters মানে একের বেশি বোন, তাই does not নয়, **do not**। যেমন: My friends do not smoke.'),
        q('correct', 2, 'tense.present_simple.negative', { prompt: { en: 'I not eat fish.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I do not eat fish.'] }, 'not-এর সঙ্গে do লাগবে: I do not eat fish।'),
        q('translate', 2, 'tense.present_simple.negative', { prompt: { bn: 'সে (ছেলে) চা খায় না।' }, accept: ['He does not drink tea.', 'He does not take tea.', 'He does not have tea.'] }, '"খায় না" সাধারণ অভ্যাস, কর্তা He একজন, তাই **does not** + মূল রূপ drink। যেমন: He does not eat eggs.'),
        q('translate', 3, 'tense.present_simple.negative', { prompt: { bn: 'আমরা রাতে টিভি দেখি না।' }, accept: ['We do not watch TV at night.', 'We do not watch television at night.'] }, 'we → do not + watch, তারপর সময় (at night)।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Questions: Do / Does …?', bn: 'প্রশ্নবাচক বাক্য: Do / Does দিয়ে প্রশ্ন' },
      minutes: 14,
      concepts: ['tense.present_simple.question'],
      learn: 'এই পাঠে শিখব present indefinite-এ **প্রশ্ন (interrogative sentence)** করা — "তুমি কি চা খাও?", "সে কি ক্রিকেট খেলে?"। এর উত্তর হয় হ্যাঁ বা না, তাই এদের বলে **Yes / No question**। সঙ্গে শিখব ছোট উত্তর দেওয়া: Yes, I do. / No, he does not. মনে রাখবে: প্রশ্নের শুরুতেই ঠিক সাহায্যকারী শব্দটা বাছতে পারলে বাকি বাক্য আপনিই ঠিক হয়ে যায়।',
      why: 'কথোপকথন মানেই প্রশ্ন আর উত্তর। ইন্টারভিউতে প্রশ্ন বোঝা, অফিসে কিছু জানতে চাওয়া, আর পরীক্ষায় "Change into interrogative" — সব জায়গায় এই নিয়ম লাগে। বাংলায় শুধু "কি" বসালেই প্রশ্ন হয়; ইংরেজিতে শব্দের ক্রম বদলাতে হয়।',
      concept: `বাংলায় প্রশ্ন করতে শুধু **"কি"** যোগ করি:
তুমি চা খাও → তুমি **কি** চা খাও?

ইংরেজিতে বাংলার "কি"-র কাজটা করে **Do / Does** — আর সেটা বসে **বাক্যের একদম শুরুতে**:
You drink tea → **Do** you drink tea?

শেষে বসে প্রশ্নবোধক চিহ্ন **(?)**।`,
      explain: `**গঠন:**

> **Do + I / we / you / they + V1 …?** → Do you drink tea?
> **Does + he / she / it / একজন + V1 …?** → Does he play cricket?

**না-বাচকের মতোই: Does-এর পরে verb-এ s নয়।**
He plays cricket. → **Does** he **play** cricket? ("Does he plays" ভুল।)
s চলে গেছে Does-এ — s একবারই।

**ছোট উত্তর (short answer):**

| প্রশ্ন | হ্যাঁ | না |
|---|---|---|
| Do you like tea? | Yes, I do. | No, I do not. / No, I don't. |
| Does he play cricket? | Yes, he does. | No, he does not. / No, he doesn't. |
| Do they live here? | Yes, they do. | No, they don't. |

ছোট উত্তরে verb আবার বলতে হয় না — শুধু do / does। "Yes, I like." অসম্পূর্ণ; বলো "Yes, I do." বা পুরো বাক্য "Yes, I like tea."

**মুখের কথায় "You drink tea?"** — গলার স্বর তুলে বললে বোঝা যায়, কিন্তু সেটা ঘরোয়া কথা। পরীক্ষায় আর লেখায় সবসময় Do / Does দিয়ে শুরু।

**have-এর প্রশ্ন:** She has a pen → **Does** she **have** a pen?

| হ্যাঁ-বাচক | প্রশ্ন |
|---|---|
| You speak English. | Do you speak English? |
| They play cricket. | Do they play cricket? |
| She sings. | Does she sing? |
| The train stops here. | Does the train stop here? |`,
      rules: [
        { formula: 'Do + I / we / you / they + V1 …?', note: 'বাংলার "কি"-র কাজ করে Do, বসে শুরুতে।' },
        { formula: 'Does + he / she / it / one + V1 …?', note: 'একজন হলে Does; তারপর verb-এ s নয়।' },
        { formula: 'Yes, I do. · No, he does not.', note: 'ছোট উত্তরে verb বাদ, শুধু do / does।' },
      ],
      examples: [
        ex('তুমি কি চা খাও? — হ্যাঁ, খাই।', 'Do you drink tea? — Yes, I do.', [AUX('কি', 'Do'), S('তুমি', 'you'), V('খাও', 'drink'), O('চা', 'tea')]),
        ex('সে (ছেলে) কি ক্রিকেট খেলে? — না, খেলে না।', 'Does he play cricket? — No, he does not.', [AUX('কি', 'Does'), S('সে', 'he'), V('খেলে', 'play'), O('ক্রিকেট', 'cricket')], 'Does-এর পরে play (plays নয়)।'),
        ex('তারা কি কলকাতায় থাকে?', 'Do they live in Kolkata?', [AUX('কি', 'Do'), S('তারা', 'they'), V('থাকে', 'live'), PLACE('কলকাতায়', 'in Kolkata')]),
        ex('তোমার মা কি চাকরি করেন?', 'Does your mother work?', [AUX('কি', 'Does'), S('তোমার মা', 'your mother'), V('চাকরি করেন', 'work')], 'চাকরি করা = work।'),
        ex('আপনি কি ইংরেজি বলেন?', 'Do you speak English?', [AUX('কি', 'Do'), S('আপনি', 'you'), V('বলেন', 'speak'), O('ইংরেজি', 'English')], 'আপনি = you, তাই Do।'),
        ex('ট্রেনটা কি এখানে থামে?', 'Does the train stop here?', [AUX('কি', 'Does'), S('ট্রেনটা', 'the train'), V('থামে', 'stop'), PLACE('এখানে', 'here')], 'একটা ট্রেন → Does।'),
      ],
      translate: [
        { bn: 'তুমি কি দুধ খাও?', en: 'Do you drink milk?', literal: 'You milk drink?', note: 'Do দিয়ে শুরু, শেষে ?।' },
        { bn: 'সে (মেয়ে) কি গান গায়?', en: 'Does she sing?', literal: 'Does she sings?', note: 'Does-এর পরে sing (s ছাড়া)।' },
        { bn: 'তোমার বাবা কি অফিসে যান?', en: 'Does your father go to the office?', literal: 'Do your father goes to the office?', note: 'বাবা একজন → Does; তারপর go।' },
        { bn: 'তারা কি ক্রিকেট খেলে?', en: 'Do they play cricket?', note: 'কর্তা they (বহুবচন), তাই প্রশ্ন শুরু হবে Do দিয়ে।' },
      ],
      rightWrong: [
        { wrong: 'Does he plays cricket?', right: 'Does he play cricket?', why: 'Does-এর পরে verb-এ s থাকে না।' },
        { wrong: 'Do she like tea?', right: 'Does she like tea?', why: 'she-র সঙ্গে Do নয়, Does।' },
        { wrong: 'You drink tea?', right: 'Do you drink tea?', why: 'লেখার ইংরেজিতে প্রশ্ন Do / Does দিয়ে শুরু হয়।' },
      ],
      mistakes: [
        { title: 'Does-এর পরেও s রাখা', body: '"Does he knows?", "Does she likes?" — ভুল। প্রশ্নেও s একবারই: Does he know?' },
        { title: 'ছোট উত্তরে verb রেখে দেওয়া', body: '"Yes, I like." — অসম্পূর্ণ। হয় "Yes, I do.", নয়তো পুরো বাক্য "Yes, I like it."' },
      ],
      realLife: 'স্টেশনে: **"Does this train go to Howrah?"** দোকানে: **"Do you have change?"** ইন্টারভিউতে প্রশ্ন আসবে: **"Do you know computers?" — "Yes, I do."** এই ছোট উত্তরটাই আত্মবিশ্বাসী শোনায়।',
      revision: [
        'প্রশ্ন: Do + I / we / you / they + V1 …?',
        'Does + he / she / it / একজন + V1 …?',
        'Does-এর পরে verb-এ s নয়।',
        'ছোট উত্তর: Yes, I do. / No, he doesn\'t.',
        'প্রশ্নের শেষে ? চিহ্ন।',
      ],
      items: [
        q('mcq', 1, 'tense.present_simple.question', { prompt: { bn: 'শূন্যস্থানে কোনটি বসবে?', en: '___ you drink tea?' }, options: ['Do', 'Does', 'Is'], answer: 0, whyWrong: [null, 'you-র সঙ্গে Does নয়।', '"Is you" ব্যাকরণগতভাবে ভুল; এখানে verb drink, তাই Do।'] }, 'বাক্যে মূল ক্রিয়া drink আছে আর কর্তা you, তাই প্রশ্ন শুরু হয় **Do** দিয়ে। যেমন: Do you play carrom?'),
        q('mcq', 1, 'tense.present_simple.question', { prompt: { bn: 'শূন্যস্থানে কোনটি বসবে?', en: '___ she sing?' }, options: ['Does', 'Do', 'Is'], answer: 0, whyWrong: [null, 'she একজন — Do নয়, Does।', 'Is-এর পরে sing বসে না; ঠিক গঠন Does she sing?'] }, 'কর্তা she (একজন), তাই প্রশ্ন শুরু হবে Does দিয়ে।'),
        q('mcq', 2, 'tense.present_simple.question', { prompt: { bn: 'কোন প্রশ্নটি ঠিক?' }, options: ['Does he play cricket?', 'Does he plays cricket?', 'Do he play cricket?'], answer: 0, whyWrong: [null, 'Does-এর পরে s থাকে না।', 'he-র সঙ্গে Does।'] }, 'ক্রম: Does + he + play — Does-এর পরে verb-এ s নেই।'),
        q('mcq', 2, 'tense.present_simple.question', { prompt: { bn: '"Do you like mangoes?" — হ্যাঁ-বাচক ছোট উত্তর কোনটি?' }, options: ['Yes, I do.', 'Yes, I like.', 'Yes, I does.'], answer: 0, whyWrong: [null, 'like-এর পরে কী পছন্দ, তা নেই — অসম্পূর্ণ।', 'I-এর সঙ্গে does নয়।'] }, 'প্রশ্ন **Do** দিয়ে হলে ছোট উত্তরেও do ফিরে আসে, like আবার বলতে হয় না। যেমন: Do you sing? Yes, I do.'),
        q('mcq', 3, 'tense.present_simple.question', { prompt: { bn: '"তোমার বাবা কি অফিসে যান?" — ঠিক ইংরেজি কোনটি?' }, options: ['Does your father go to the office?', 'Do your father go to the office?', 'Does your father goes to the office?'], answer: 0, whyWrong: [null, 'বাবা একজন — Does।', 'Does-এর পরে go (goes নয়)।'] }, 'বাবা একজন, তাই প্রশ্ন শুরু **Does** দিয়ে; তারপর ক্রিয়া মূল রূপে go। যেমন: Does your sister read novels?'),
        q('fill', 1, 'tense.present_simple.question', { prompt: { en: '___ they live in Kolkata?', bn: 'তারা কি কলকাতায় থাকে?' }, accept: ['Do'], options: ['Do', 'Does', 'Are'] }, 'কর্তা they (বহুবচন), তাই প্রশ্ন শুরু হবে Do দিয়ে।'),
        q('fill', 2, 'tense.present_simple.question', { prompt: { en: 'Does the train ___ here?', bn: 'ট্রেনটা কি এখানে থামে?' }, accept: ['stop'], options: ['stop', 'stops', 'stopping'] }, 'প্রশ্নের শুরুতে **Does** আছে, তাই কর্তার পরে ক্রিয়ায় s বসে না: stop। যেমন: Does the shop open early?'),
        q('fill', 3, 'tense.present_simple.question', { prompt: { en: 'Does he speak English? — No, he ___.', bn: 'সে কি ইংরেজি বলে? — না, বলে না।' }, accept: ['does not'] }, 'প্রশ্ন Does দিয়ে, তাই "না" উত্তরে **does not** বসে, ক্রিয়াটা আবার বলতে হয় না। যেমন: Does she cook? No, she does not.'),
        q('error', 2, 'tense.present_simple.question', { prompt: TAP, segments: ['Do', 'she', 'like tea?'], wrong: 0, fix: 'Does' }, 'কর্তা she (একজন), তাই প্রশ্ন শুরু হবে Does দিয়ে।'),
        q('error', 3, 'tense.present_simple.question', { prompt: TAP, segments: ['Does', 'your brother', 'works in Delhi?'], wrong: 2, fix: 'work in Delhi?' }, 'প্রশ্নে **Does** আগেই s নিয়ে নিয়েছে, তাই পরে works নয়, work। যেমন: Does your friend live here?'),
        q('order', 2, 'tense.present_simple.question', { prompt: { bn: '"আপনি কি ইংরেজি বলেন?" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['Do', 'you', 'speak', 'English?'] }, 'ক্রম: Do + you + speak + English? — আপনি = you।'),
        q('translate', 2, 'tense.present_simple.question', { prompt: { bn: 'তারা কি ক্রিকেট খেলে?' }, accept: ['Do they play cricket?'] }, '"তারা" হল they, বহুবচন; তাই প্রশ্ন শুরু **Do** দিয়ে, তারপর they আর play। যেমন: Do they speak Hindi?'),
        q('translate', 3, 'tense.present_simple.question', { prompt: { bn: 'সে (মেয়ে) কি গান গায়?' }, accept: ['Does she sing?', 'Does she sing songs?'] }, 'কর্তা she একজন, তাই প্রশ্নে আগে **Does**, তারপর she আর s ছাড়া sing। যেমন: Does she cook?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: 'WH questions: where, what, when …', bn: 'WH প্রশ্ন: কোথায়, কী, কখন …' },
      minutes: 15,
      concepts: ['tense.present_simple.wh'],
      learn: 'আগের পাঠের প্রশ্নের উত্তর ছিল হ্যাঁ বা না। এই পাঠে শিখব এমন প্রশ্ন, যার উত্তরে তথ্য লাগে — **"তুমি কোথায় থাকো?", "সে কখন ঘুম থেকে ওঠে?"**। এগুলো শুরু হয় **WH শব্দ** (where, what, when, why, how, who) দিয়ে। আর শিখব একটা বিশেষ নিয়ম: **who** নিজেই কর্তা হলে do / does লাগে না।',
      why: 'ইন্টারভিউর প্রথম প্রশ্নগুলোই WH প্রশ্ন: "Where do you live?", "What does your father do?", "Why do you want this job?"। পরীক্ষায় "Frame a question" আর error spotting-এও এগুলো আসে। ভুল ক্রমে প্রশ্ন করলে ("Where you live?") শুনতে খুব দুর্বল লাগে।',
      concept: `বাংলায় প্রশ্ন-শব্দ (কোথায়, কী, কখন) বাক্যের মাঝখানে বসে:
তুমি **কোথায়** থাকো?

ইংরেজিতে WH শব্দ বসে **একদম শুরুতে**, তারপর আগের পাঠের প্রশ্নের ছাঁচ (do / does + কর্তা + verb):
**Where** do you live?

অর্থাৎ: **WH + Yes/No প্রশ্ন।** "Do you live in Kolkata?" জানা থাকলে শুধু সামনে "Where" বসাও, আর জায়গার নামটা বাদ দাও।`,
      explain: `**WH শব্দ:**

| বাংলা | English | বাংলা | English |
|---|---|---|---|
| কী | what | কোথায় | where |
| কখন | when | কেন | why |
| কীভাবে / কেমন করে | how | কে | who |
| কোনটা | which | কাকে | whom / who |

**গঠন:**

> **WH + do + I / we / you / they + V1 …?** → Where do you live?
> **WH + does + he / she / it / একজন + V1 …?** → What does your father do?

Does-এর পরে verb-এ s নয় — আগের নিয়মই: When does the train **leave**? (leaves নয়)

**ধাপে ধাপে:**
1. হ্যাঁ-বাচক: You live **in Kolkata**.
2. Yes/No প্রশ্ন: Do you live in Kolkata?
3. যা জানতে চাই (in Kolkata) সরিয়ে সামনে WH: **Where** do you live?

**বিশেষ নিয়ম — who যখন কর্তা:**
"কে তোমাকে ইংরেজি পড়ায়?" — এখানে "কে" নিজেই কর্তা (যে পড়ায়)। তখন do / does বসে না, আর who একজন হিসেবে ধরা হয়, তাই verb-এ s:
**Who teaches** you English? ("Who does teach" নয়)
**Who lives** in this house?

কিন্তু "তুমি কাকে চেনো?" — এখানে কর্তা "তুমি", আর who / whom হল কর্ম। তখন do লাগে:
**Who do** you know here?

**উত্তর দেওয়া:** WH প্রশ্নের উত্তর Yes / No নয়, তথ্য: Where do you live? — **I live in Howrah.** / In Howrah.`,
      rules: [
        { formula: 'WH + do / does + Subject + V1 …?', note: 'WH শব্দ শুরুতে, তারপর do / does, কর্তা, verb।' },
        { formula: 'Who (subject) + V1 + s …?', note: '"কে" নিজেই কর্তা হলে do / does লাগে না: Who lives here?' },
        { formula: 'WH question → answer with information', note: 'WH প্রশ্নের উত্তর হ্যাঁ / না নয়, তথ্য।' },
      ],
      examples: [
        ex('তুমি কোথায় থাকো?', 'Where do you live?', [WH('কোথায়', 'Where'), AUX('(বাংলায় নেই)', 'do'), S('তুমি', 'you'), V('থাকো', 'live')]),
        ex('সে (মেয়ে) কী করে?', 'What does she do?', [WH('কী', 'What'), AUX('(বাংলায় নেই)', 'does'), S('সে', 'she'), V('করে', 'do')], 'পেশা জানতে এই প্রশ্ন। এখানে দ্বিতীয় do হল মূল verb (করা)।'),
        ex('ট্রেনটা কখন ছাড়ে?', 'When does the train leave?', [WH('কখন', 'When'), AUX('(বাংলায় নেই)', 'does'), S('ট্রেনটা', 'the train'), V('ছাড়ে', 'leave')], 'does-এর পরে leave (leaves নয়)।'),
        ex('তুমি কেন ইংরেজি শেখো?', 'Why do you learn English?', [WH('কেন', 'Why'), AUX('(বাংলায় নেই)', 'do'), S('তুমি', 'you'), V('শেখো', 'learn'), O('ইংরেজি', 'English')]),
        ex('সে (ছেলে) কীভাবে স্কুলে যায়?', 'How does he go to school?', [WH('কীভাবে', 'How'), AUX('(বাংলায় নেই)', 'does'), S('সে', 'he'), V('যায়', 'go'), PLACE('স্কুলে', 'to school')]),
        ex('কে তোমাকে ইংরেজি পড়ায়?', 'Who teaches you English?', [S('কে', 'Who'), V('পড়ায়', 'teaches'), O('তোমাকে', 'you'), O('ইংরেজি', 'English')], 'who নিজেই কর্তা — does লাগে না, verb-এ s।'),
      ],
      translate: [
        { bn: 'তুমি কোথায় কাজ করো?', en: 'Where do you work?', literal: 'You where work?', note: 'WH শব্দ শুরুতে, তারপর do + you + work।' },
        { bn: 'সে (ছেলে) কখন ঘুম থেকে ওঠে?', en: 'When does he get up?', literal: 'When does he gets up?', note: 'does-এর পরে get (s ছাড়া)।' },
        { bn: 'তোমরা কেন দেরি করে আসো?', en: 'Why do you come late?', note: 'তোমরা = you → do।' },
        { bn: 'এই বাড়িতে কে থাকে?', en: 'Who lives in this house?', literal: 'Who does live in this house?', note: 'কে নিজেই কর্তা → do / does নয়, lives।' },
      ],
      rightWrong: [
        { wrong: 'Where you live?', right: 'Where do you live?', why: 'WH শব্দের পরে do / does লাগে।' },
        { wrong: 'What does she wants?', right: 'What does she want?', why: 'does-এর পরে verb-এ s থাকে না।' },
        { wrong: 'Who does teach you English?', right: 'Who teaches you English?', why: '"কে" নিজেই কর্তা — does লাগে না।' },
      ],
      mistakes: [
        { title: 'do / does বাদ দেওয়া', body: '"Where you live?", "What he wants?" — বাংলার মতো শুধু প্রশ্ন-শব্দ বসিয়ে দেওয়া। ইংরেজিতে WH + do / does + কর্তা + verb।' },
        { title: '"কে" কর্তা হলেও does বসানো', body: '"Who does live here?" — ভুল। কে নিজেই কাজ করছে, তাই সরাসরি: Who lives here?' },
      ],
      realLife: 'ইন্টারভিউ বোর্ডের সাধারণ প্রশ্ন: **"Where do you live?" "What does your father do?" "Why do you want this job?"** — প্রশ্নগুলো বুঝতে পারলে আর উত্তর present indefinite-এ দিতে পারলে ("My father works in a bank.") প্রথম মিনিটেই ভালো ছাপ পড়ে।',
      revision: [
        'WH শব্দ: what, where, when, why, how, who, which।',
        'WH + do / does + কর্তা + V1 …?',
        'does-এর পরে verb-এ s নয়।',
        '"কে" নিজেই কর্তা হলে: Who + V1 + s (Who lives here?)।',
        'WH প্রশ্নের উত্তর তথ্য দিয়ে, হ্যাঁ / না দিয়ে নয়।',
      ],
      items: [
        q('mcq', 1, 'tense.present_simple.wh', { prompt: { bn: '"কোথায়" — ইংরেজিতে কোনটি?' }, options: ['Where', 'When', 'Why'], answer: 0, whyWrong: [null, 'When মানে কখন।', 'Why মানে কেন।'] }, '"কোথায়" জায়গা জানতে চায়, আর জায়গার প্রশ্নের শব্দ **Where**। যেমন: Where is the station?'),
        q('mcq', 1, 'tense.present_simple.wh', { prompt: { bn: 'শূন্যস্থানে কোনটি বসবে?', en: 'Where ___ you live?' }, options: ['do', 'does', 'are'], answer: 0, whyWrong: [null, 'you-র সঙ্গে does নয়।', 'are-এর পরে live বসে না; এখানে do।'] }, 'ক্রম: Where + do + you + live? — you-র সঙ্গে do।'),
        q('mcq', 2, 'tense.present_simple.wh', { prompt: { bn: 'শূন্যস্থানে কোনটি বসবে?', en: 'What ___ your father do?' }, options: ['does', 'do', 'is'], answer: 0, whyWrong: [null, 'বাবা একজন — do নয়, does।', 'is-এর পরে do বসে না।'] }, 'your father একজন, আর মূল ক্রিয়া হল শেষের do, তাই আগে সাহায্য করতে **does**। যেমন: What does your mother cook?'),
        q('mcq', 2, 'tense.present_simple.wh', { prompt: { bn: 'কোন প্রশ্নটি ঠিক?' }, options: ['When does the train leave?', 'When does the train leaves?', 'When the train leaves?'], answer: 0, whyWrong: [null, 'does-এর পরে s নয়।', 'WH-এর পরে does বাদ পড়েছে।'] }, 'ক্রম: When + does + the train + leave? — does-এর পরে s নেই।'),
        q('mcq', 3, 'tense.present_simple.wh', { prompt: { bn: '"কে তোমাকে ইংরেজি পড়ায়?" — ঠিক ইংরেজি কোনটি?' }, options: ['Who teaches you English?', 'Who does teach you English?', 'Who teach you English?'], answer: 0, whyWrong: [null, '"কে" নিজেই কর্তা — does লাগে না।', 'who একজন হিসেবে ধরা হয় — verb-এ s চাই।'] }, 'এখানে "কে" নিজেই কর্তা, তাই does লাগে না; **Who**-র পরে সরাসরি teaches। যেমন: Who sings this song?'),
        q('fill', 1, 'tense.present_simple.wh', { prompt: { en: '___ do you learn English?', bn: 'তুমি কেন ইংরেজি শেখো?' }, accept: ['Why'], options: ['Why', 'Where', 'When'] }, 'বাংলায় "কেন" কারণ জানতে চায়, ইংরেজিতে সেই প্রশ্নের শব্দ **Why**। যেমন: Why do you cry?'),
        q('fill', 2, 'tense.present_simple.wh', { prompt: { en: 'How ___ he go to school?', bn: 'সে কীভাবে স্কুলে যায়?' }, accept: ['does'], options: ['do', 'does', 'is'] }, 'কর্তা he একজন আর মূল ক্রিয়া go, তাই প্রশ্নে সাহায্যকারী **does**। যেমন: When does she get up?'),
        q('fill', 3, 'tense.present_simple.wh', { prompt: { en: 'Who ___ in this house?', bn: 'এই বাড়িতে কে থাকে?' }, accept: ['lives'], options: ['live', 'lives', 'living'] }, '"কে" নিজেই কর্তা, তাই does ছাড়া ক্রিয়ায় সরাসরি s বসে: **lives**। যেমন: Who makes tea here?'),
        q('error', 2, 'tense.present_simple.wh', { prompt: TAP, segments: ['What', 'does she', 'wants?'], wrong: 2, fix: 'want?' }, 'প্রশ্নে **does** আগেই আছে, তাই পরের ক্রিয়ায় s বসে না: want। যেমন: Where does he stay?'),
        q('error', 3, 'tense.present_simple.wh', { prompt: TAP, segments: ['Why', 'does', 'they come late?'], wrong: 1, fix: 'do' }, 'কর্তা they (বহুবচন), তাই does নয়, do: Why do they come late?'),
        q('order', 2, 'tense.present_simple.wh', { prompt: { bn: '"তুমি কোথায় কাজ করো?" — শব্দগুলো ঠিক ক্রমে সাজাও।' }, answer: ['Where', 'do', 'you', 'work?'] }, 'ক্রম: প্রশ্ন-শব্দ Where, তারপর do + you + work?'),
        q('translate', 2, 'tense.present_simple.wh', { prompt: { bn: 'তুমি কখন ঘুম থেকে ওঠো?' }, accept: ['When do you get up?', 'When do you wake up?'] }, 'ক্রম: প্রশ্ন-শব্দ When, তারপর do + you + get up?'),
        q('translate', 3, 'tense.present_simple.wh', { prompt: { bn: 'তোমার বাবা কী করেন?' }, accept: ['What does your father do?'] }, 'বাবা একজন → does; শেষে মূল verb do (করা)।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 7
    part(7, {
      title: { en: 'From Bengali to English, and common traps', bn: 'বাংলা থেকে ইংরেজি, আর সাধারণ ফাঁদ' },
      minutes: 15,
      concepts: ['tense.bengali_mapping', 'tense.present_simple.positive', 'tense.present_simple.negative', 'tense.present_simple.question'],
      learn: 'এই পাঠে সব রূপ একসঙ্গে। বাংলার "করি / করে / করেন / করে না / কি করো?" দেখে কীভাবে ঠিক ইংরেজি ছাঁচ বাছবে, তার একটা পরিষ্কার পদ্ধতি শিখব। সঙ্গে দেখব বাঙালি ছাত্রছাত্রীদের তিনটে বড় ফাঁদ: সম্মানের "তিনি / আপনি", মালিকানার "আছে / নেই", আর "সে"-র লিঙ্গ।',
      why: 'পরীক্ষার অনুবাদে present indefinite-এর বাক্য প্রায় নিশ্চিত থাকে, আর নম্বর কাটে ঠিক এই ফাঁদগুলোতেই — "He work", "Ravi is two sisters", "Does you"। একবার ছকটা মাথায় বসে গেলে প্রতিটা বাক্য কয়েক সেকেন্ডে ঠিক করে ফেলতে পারবে।',
      concept: `অনুবাদের আগে দুটো প্রশ্ন করো:

1. **কর্তা কে?** — he / she / it / একজন? নাকি I / we / you / they / বহুবচন?
2. **বাক্যটা কী ধরনের?** — হ্যাঁ-বাচক, না-বাচক, না প্রশ্ন?

এই দুটো উত্তর পেলেই ছাঁচ ঠিক হয়ে যায় — নিচের টেবিল থেকে একটা বেছে নাও।`,
      explain: `**পুরো ছক এক টেবিলে:**

| বাক্যের ধরন | I / we / you / they | he / she / it / একজন |
|---|---|---|
| হ্যাঁ-বাচক (করি / করে) | I play. | He plays. |
| না-বাচক (করি না / করে না) | I do not play. | He does not play. |
| প্রশ্ন (কি করো? / কি করে?) | Do you play? | Does he play? |
| WH (কোথায় করো?) | Where do you play? | Where does he play? |

**ফাঁদ ১ — সম্মানের রূপ (তিনি, আপনি, করেন):**
বাংলায় "তিনি যান", "বাবা পড়েন", "আপনি থাকেন" — ক্রিয়ার রূপ বদলায়। ইংরেজিতে সম্মানের আলাদা রূপ নেই।
- তিনি / উনি (একজন) → **he / she** → verb-এ s: He **works**.
- আপনি / আপনারা → **you** → s নয়, প্রশ্নে Do: **Do** you live here?

**ফাঁদ ২ — "আছে" আর "নেই" (মালিকানা):**
"রবির দুটো বোন আছে" — বাংলায় "আছে" শুনে অনেকে "is" লেখে। কিন্তু কারো কিছু থাকা (মালিকানা) = **have / has**:
- রবির দুটো বোন আছে → Ravi **has** two sisters.
- আমাদের একটা বাগান আছে → We **have** a garden.
- রিনার সাইকেল নেই → Rina **does not have** a bicycle.

**ফাঁদ ৩ — "সে" কে?**
বাংলায় সে ছেলে-মেয়ে দুজনেই। বাক্যে বা প্রসঙ্গে দেখে নাও — he না she। দুটোই একবচন, তাই s-এর নিয়ম একই।

**ফাঁদ ৪ — চা "খাই", জল "খাই":** খাবার → eat, পানীয় → drink (L0-05-এ শিখেছ)।`,
      rules: [
        { formula: 'তিনি / উনি → he / she + V1 + s', note: 'সম্মানের রূপ হলেও একজন — s লাগবে।' },
        { formula: 'আপনি → you + V1 · Do you …?', note: 'আপনি = you; s নয়, প্রশ্নে Do।' },
        { formula: '… আছে (owning) → have / has · নেই → do / does not have', note: 'মালিকানার "আছে" ইংরেজিতে have / has, is নয়।' },
      ],
      examples: [
        ex('আমি রোজ ব্যায়াম করি।', 'I exercise every day.', [S('আমি', 'I'), V('ব্যায়াম করি', 'exercise'), TIME('রোজ', 'every day')], 'ব্যায়াম করা = exercise (এক শব্দ)।'),
        ex('তিনি (পুরুষ) ব্যাংকে কাজ করেন।', 'He works in a bank.', [S('তিনি', 'He'), V('কাজ করেন', 'works'), PLACE('ব্যাংকে', 'in a bank')], '"তিনি করেন" সম্মানের রূপ, কিন্তু একজন — works।'),
        ex('আপনি কি চা খান?', 'Do you drink tea?', [AUX('কি', 'Do'), S('আপনি', 'you'), V('খান', 'drink'), O('চা', 'tea')], 'আপনি = you → Do।'),
        ex('মা রাতে ভাত খান না।', 'My mother does not eat rice at night.', [S('মা', 'My mother'), NOT('না', 'does not'), V('খান', 'eat'), O('ভাত', 'rice'), TIME('রাতে', 'at night')]),
        ex('আমাদের একটা বাগান আছে।', 'We have a garden.', [S('আমাদের', 'We'), V('আছে', 'have'), O('একটা বাগান', 'a garden')], 'বাংলায় "আমাদের … আছে", ইংরেজিতে We have।'),
        ex('ছাত্ররা কি রোজ স্কুলে আসে?', 'Do the students come to school every day?', [AUX('কি', 'Do'), S('ছাত্ররা', 'the students'), V('আসে', 'come'), PLACE('স্কুলে', 'to school'), TIME('রোজ', 'every day')], 'ছাত্ররা বহুবচন → Do।'),
      ],
      translate: [
        { bn: 'তিনি (মহিলা) একটা স্কুলে পড়ান।', en: 'She teaches in a school.', literal: 'She teach in a school.', note: 'সম্মানের "পড়ান", কিন্তু একজন → teaches।' },
        { bn: 'আপনি কোথায় থাকেন?', en: 'Where do you live?', literal: 'Where does you live?', note: 'আপনি = you → do।' },
        { bn: 'রবির দুটো বোন আছে।', en: 'Ravi has two sisters.', literal: 'Ravi is two sisters.', note: 'মালিকানার "আছে" = has।' },
        { bn: 'আমার ভাই মাছ খায় না।', en: 'My brother does not eat fish.', literal: 'My brother not eats fish.', note: 'একজন → does not + eat।' },
      ],
      rightWrong: [
        { wrong: 'He work in a bank.', right: 'He works in a bank.', why: '"তিনি কাজ করেন" সম্মানের হলেও মানুষ একজন — verb-এ s।' },
        { wrong: 'Ravi is two sisters.', right: 'Ravi has two sisters.', why: 'মালিকানার "আছে" = has, is নয়।' },
        { wrong: 'Does you drink tea?', right: 'Do you drink tea?', why: 'আপনি / তুমি = you → Do।' },
      ],
      mistakes: [
        { title: 'সম্মানের রূপ দেখে বহুবচন ভাবা', body: '"বাবা অফিসে যান" → "Father go to office" — ভুল। বাবা একজন: My father **goes** to the office.' },
        { title: '"আছে"-কে is দিয়ে অনুবাদ', body: '"আমার একটা ভাই আছে" → "I am a brother" (মানে দাঁড়ায় "আমি একজন ভাই")! ঠিক: I **have** a brother.' },
      ],
      realLife: 'ফর্ম পূরণ বা নিজের পরিবারের পরিচয়ে: **"My father works in a bank. My mother teaches in a school. I have one brother. He does not live with us."** — এক অনুচ্ছেদেই সব ছাঁচ, সব ফাঁদ।',
      revision: [
        'আগে দুটো প্রশ্ন: কর্তা কে? বাক্য কী ধরনের?',
        'তিনি / উনি একজন → he / she + verb-s।',
        'আপনি = you → s নয়; প্রশ্নে Do।',
        'মালিকানার আছে = have / has; নেই = do / does not have।',
        'খাবার → eat, পানীয় → drink।',
      ],
      items: [
        q('mcq', 1, 'tense.present_simple.positive', { prompt: { bn: '"তিনি (পুরুষ) ব্যাংকে কাজ করেন।" — ঠিক ইংরেজি কোনটি?' }, options: ['He works in a bank.', 'He work in a bank.', 'They work in a bank.'], answer: 0, whyWrong: [null, 'তিনি একজন — verb-এ s চাই।', '"তিনি" সম্মানের রূপ, কিন্তু একজন — They নয়।'] }, 'বাংলার "তিনি" সম্মান বোঝালেও মানুষ একজন, তাই He আর ক্রিয়ায় s: **works**। যেমন: He teaches in a college.'),
        q('mcq', 1, 'tense.bengali_mapping', { prompt: { bn: '"আপনি" — ইংরেজিতে কোনটি?' }, options: ['you', 'he', 'they'], answer: 0, whyWrong: [null, 'he মানে সে / তিনি (ছেলে)।', 'they মানে তারা।'] }, 'ইংরেজিতে তুই, তুমি, আপনি সবের জন্য একটাই শব্দ **you**। যেমন: You are our guest.'),
        q('mcq', 2, 'tense.bengali_mapping', { prompt: { bn: '"রবির দুটো বোন আছে।" — ঠিক ইংরেজি কোনটি?' }, options: ['Ravi has two sisters.', 'Ravi have two sisters.', 'Ravi is two sisters.'], answer: 0, whyWrong: [null, 'Ravi একজন — have নয়, has।', 'মালিকানার "আছে" = has; is দিলে মানে বদলে যায়।'] }, 'বোন থাকা মানে সম্পর্ক "আছে", তাই have; Ravi একজন বলে **has**। যেমন: Mina has one brother.'),
        q('mcq', 2, 'tense.present_simple.negative', { prompt: { bn: '"সে খেলা দেখে না" — "দেখে না"-র জন্য কোনটি বসবে?', en: 'He ___ watch the game.' }, options: ['does not', 'do not', 'not'], answer: 0, whyWrong: [null, 'he-র সঙ্গে does।', 'not একা বসে না।'] }, 'কর্তা he (একজন), তাই do not নয়, does not।'),
        q('mcq', 3, 'tense.present_simple.question', { prompt: { bn: '"আপনি কি চা খান?" — ঠিক ইংরেজি কোনটি?' }, options: ['Do you drink tea?', 'Does you drink tea?', 'Do you drinks tea?'], answer: 0, whyWrong: [null, 'you-র সঙ্গে Does নয়।', 'Do-র পরে verb-এ s নয়।'] }, '"আপনি" হল you, আর you-র প্রশ্নে **Do** বসে, তারপর ক্রিয়ার মূল রূপ। যেমন: Do you read English newspapers?'),
        q('fill', 1, 'tense.bengali_mapping', { prompt: { en: 'We ___ a garden.', bn: 'আমাদের একটা বাগান আছে।' }, accept: ['have'], options: ['have', 'has', 'are'] }, '"আমাদের আছে" ইংরেজিতে We দিয়ে শুরু হয়, আর we-র সঙ্গে **have** বসে। যেমন: We have two rooms.'),
        q('fill', 2, 'tense.present_simple.positive', { prompt: { en: 'She ___ in a school.', bn: 'তিনি (মহিলা) একটা স্কুলে পড়ান।' }, accept: ['teaches'], options: ['teach', 'teaches', 'teachs'] }, '"তিনি পড়ান" একজন মহিলা, তাই She-র সঙ্গে teach-এর শেষে es: **teaches**। যেমন: He catches the early bus.'),
        q('fill', 3, 'tense.present_simple.negative', { prompt: { en: 'My mother ___ eat rice at night.', bn: 'মা রাতে ভাত খান না।' }, accept: ['does not'] }, 'মা একজন, তাই সম্মান করে "খান না" বললেও ইংরেজিতে **does not** বসে। যেমন: My grandfather does not drink coffee.'),
        q('error', 2, 'tense.present_simple.positive', { prompt: TAP, segments: ['My grandfather', 'walk', 'in the park every morning.'], wrong: 1, fix: 'walks' }, 'দাদু একজন — সম্মানের "হাঁটেন" হলেও verb-এ s: walks।'),
        q('correct', 3, 'tense.present_simple.question', { prompt: { en: 'Does you know her?', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Do you know her?'] }, 'কর্তা you-র সঙ্গে Does বসে না, **Do** বসে: Do you know her? যেমন: Do you know this man?'),
        q('translate', 1, 'tense.present_simple.positive', { prompt: { bn: 'আমি রোজ ব্যায়াম করি।' }, accept: ['I exercise every day.', 'I exercise daily.', 'I do exercise every day.', 'I do exercises every day.'] }, '"রোজ করি" মানে অভ্যাস, তাই সাধারণ বর্তমান; কর্তা I বলে ক্রিয়ায় s নেই: **exercise**। যেমন: I walk every morning.'),
        q('translate', 2, 'tense.present_simple.wh', { prompt: { bn: 'আপনি কোথায় থাকেন?' }, accept: ['Where do you live?', 'Where do you stay?'] }, '"কোথায়" হল Where, "আপনি" হল you; তাই **Where do you** + ক্রিয়ার মূল রূপ। যেমন: Where do you work?'),
        q('translate', 3, 'tense.present_simple.negative', { prompt: { bn: 'আমার ভাই মাছ খায় না।' }, accept: ['My brother does not eat fish.'] }, 'ভাই একজন → does not + eat (s ছাড়া)।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 8
    part(8, {
      title: { en: 'Putting it to work: routines and error spotting', bn: 'ব্যবহারিক প্রয়োগ: রুটিন লেখা ও ভুল ধরা' },
      minutes: 15,
      concepts: ['tense.present_simple.use', 'tense.present_simple.third_person_s', 'tense.present_simple.negative'],
      learn: 'শেষ পাঠে present indefinite কাজে লাগাব। প্রথমে লিখব নিজের **দৈনিক রুটিন**, তারপর সেটা বদলাব অন্য কারো (he / she) রুটিনে — যেখানে প্রতিটা verb-এ s বসবে। শেষে শিখব পরীক্ষার **error spotting**-এ present indefinite-এর ভুল ধরার একটা চার-ধাপের চেকলিস্ট।',
      why: 'রচনা (My Daily Routine), চিঠি, ইন্টারভিউ — নিজের বা অন্যের রুটিন বলা ভীষণ সাধারণ কাজ। আর error spotting-এ present indefinite-এর ভুল থাকে প্রায় প্রতি সেটে। নিয়ম জানা এক জিনিস, দ্রুত প্রয়োগ করা আরেক — এই পাঠ সেই অভ্যাসের জন্য।',
      concept: `**আমার রুটিন (I):**
I get up at six. I brush my teeth. I have breakfast at eight. I go to school at ten.

**রিনার রুটিন (she):** — শুধু দুটো জিনিস বদলাও:
1. প্রতিটা verb-এ **s / es** — gets, brushes, has, goes
2. **my → her** (ছেলে হলে his)

Rina get**s** up at six. She brush**es** **her** teeth. She **has** breakfast at eight. She go**es** to school at ten.`,
      explain: `**রুটিন লেখার ছাঁচ:**
কর্তা + verb + (object) + (কোথায়) + কখন — প্রতিটা বাক্য ছোট আর পরিষ্কার।

রুটিনের দরকারি verb আর তাদের he / she রূপ:

| I / we / they | he / she |
|---|---|
| get up | gets up |
| brush my teeth | brushes his / her teeth |
| take a bath | takes a bath |
| have breakfast | has breakfast |
| go to school / the office | goes to school / the office |
| come back home | comes back home |
| watch TV | watches TV |
| study | studies |
| go to bed | goes to bed |

**I থেকে she-তে বদলানোর সময় তিনটে ভুল সবচেয়ে বেশি হয়:**
1. কোনো একটা verb-এ s ভুলে যাওয়া — প্রতিটা verb আলাদা করে দেখো।
2. es / ies / has-এর বানান — brushes, studies, has।
3. my রেখে দেওয়া — "She brushes **my** teeth" মানে দাঁড়ায় সে আমার দাঁত মাজে!

**Error spotting চেকলিস্ট (present indefinite):**

1. **কর্তা একজন (he / she / it / নাম / একটা জিনিস)?** → verb-এ s আছে কি?
2. **কর্তা I / we / you / they / বহুবচন / A and B?** → verb-এ s নেই তো?
3. **do / does আছে?** → তার পরের verb মূল রূপে (s ছাড়া) কি?
4. **every day / always / usually আছে?** → -ing (am going) নয় তো?

এই চারটে প্রশ্ন দিয়ে present indefinite-এর প্রায় সব ভুল ধরা যায়।`,
      rules: [
        { formula: 'I → he / she: verb + s / es, my → his / her', note: 'রুটিন অন্যের হলে প্রতিটা verb-এ s আর my বদলে his / her।' },
        { formula: 'check: subject → s? · do / does → V1? · every day → not -ing', note: 'error spotting-এর তিন মূল প্রশ্ন।' },
      ],
      examples: [
        ex('আমি ছটায় ঘুম থেকে উঠি।', 'I get up at six o\'clock.', [S('আমি', 'I'), V('ঘুম থেকে উঠি', 'get up'), TIME('ছটায়', "at six o'clock")]),
        ex('আমি দাঁত মাজি আর স্নান করি।', 'I brush my teeth and take a bath.', [S('আমি', 'I'), V('দাঁত মাজি', 'brush my teeth'), V('স্নান করি', 'take a bath')], 'দুটো কাজ and দিয়ে জোড়া।'),
        ex('রিনা ছটায় ঘুম থেকে ওঠে।', 'Rina gets up at six o\'clock.', [S('রিনা', 'Rina'), V('ঘুম থেকে ওঠে', 'gets up'), TIME('ছটায়', "at six o'clock")], 'রিনা একজন, তাই get-এর সঙ্গে s: gets।'),
        ex('সে (রিনা) দাঁত মাজে আর স্নান করে।', 'She brushes her teeth and takes a bath.', [S('সে', 'She'), V('দাঁত মাজে', 'brushes her teeth'), V('স্নান করে', 'takes a bath')], 'দুটো verb-এই s; my → her।'),
        ex('আমার বাবা নটায় অফিসে বেরিয়ে যান।', 'My father leaves for the office at nine.', [S('আমার বাবা', 'My father'), V('বেরিয়ে যান', 'leaves'), PLACE('অফিসে', 'for the office'), TIME('নটায়', 'at nine')], 'leave for = (কোথাও যাওয়ার জন্য) বেরোনো।'),
        ex('আমরা রবিবারে স্কুলে যাই না।', 'We do not go to school on Sundays.', [S('আমরা', 'We'), NOT('না', 'do not'), V('যাই', 'go'), PLACE('স্কুলে', 'to school'), TIME('রবিবারে', 'on Sundays')]),
      ],
      translate: [
        { bn: 'আমি সকাল সাতটায় জলখাবার খাই।', en: 'I have breakfast at seven in the morning.', literal: 'I eat water-food at seven.', note: 'জলখাবার = breakfast; খাওয়া এখানে have।' },
        { bn: 'রিনা দশটায় স্কুলে যায়।', en: 'Rina goes to school at ten.', note: 'রিনা একজন, তাই goes।' },
        { bn: 'সে (মেয়ে) সন্ধ্যায় পড়াশোনা করে।', en: 'She studies in the evening.', literal: 'She studys in the evening.', note: 'study-র y-এর আগে ব্যঞ্জন, তাই studies।' },
        { bn: 'আমরা রাত দশটায় ঘুমাতে যাই।', en: 'We go to bed at ten at night.', note: 'ঘুমাতে যাওয়া = go to bed।' },
      ],
      rightWrong: [
        { wrong: 'Rina get up at six.', right: 'Rina gets up at six.', why: 'Rina একজন — get + s।' },
        { wrong: 'She brushes my teeth every morning.', right: 'She brushes her teeth every morning.', why: 'নিজের দাঁত — she-র ক্ষেত্রে her।' },
        { wrong: 'My father is leaving for the office at nine every day.', right: 'My father leaves for the office at nine every day.', why: 'every day → রোজকার অভ্যাস → present indefinite, -ing নয়।' },
      ],
      mistakes: [
        { title: 'রুটিন বদলানোর সময় কয়েকটা verb-এ s ভুলে যাওয়া', body: 'প্রথম বাক্যে "gets" লিখে পরের বাক্যে "She take a bath" — খুব সাধারণ। প্রতিটা verb আলাদা করে মিলিয়ে নাও।' },
        { title: 'my / his / her না বদলানো', body: 'I-এর রুটিন থেকে কপি করলে "my" থেকে যায়। he → his, she → her।' },
      ],
      realLife: 'রচনা "My Daily Routine" বা "A Day in the Life of a Farmer" — পুরোটাই present indefinite। ইন্টারভিউতে "Tell me about your day" প্রশ্নে: **"I get up at five. I study for four hours in the morning. In the evening, I practise mock tests."** — সহজ, পরিষ্কার, নির্ভুল।',
      revision: [
        'রুটিন = present indefinite (অভ্যাস)।',
        'I থেকে he / she: প্রতিটা verb-এ s / es, my → his / her।',
        'চেকলিস্ট ১: কর্তা একজন → verb-এ s।',
        'চেকলিস্ট ২: do / does-এর পরে verb মূল রূপে।',
        'চেকলিস্ট ৩: every day / always থাকলে -ing নয়।',
      ],
      items: [
        q('mcq', 1, 'tense.present_simple.third_person_s', { prompt: { bn: 'শূন্যস্থানে কোনটি বসবে?', en: 'Rina ___ up at six.' }, options: ['gets', 'get', 'getting'], answer: 0, whyWrong: [null, 'Rina একজন — s চাই।', '-ing রূপ একা বসে না।'] }, 'Rina একজন, তাই সাধারণ বর্তমানে get-এর সঙ্গে s: **gets** up। যেমন: Rahul goes to bed at ten.'),
        q('mcq', 2, 'tense.present_simple.third_person_s', { prompt: { bn: '"I brush my teeth." — রিনার জন্য লিখলে কোনটি ঠিক?' }, options: ['Rina brushes her teeth.', 'Rina brush her teeth.', 'Rina brushes my teeth.'], answer: 0, whyWrong: [null, 'Rina একজন — brush + es চাই।', 'my থাকলে মানে দাঁড়ায় রিনা আমার দাঁত মাজে; her হবে।'] }, 'Rina একজন মেয়ে, তাই brush-এ es বসে, আর নিজের দাঁত বোঝাতে my বদলে **her**। যেমন: Mina washes her hands.'),
        q('mcq', 2, 'tense.present_simple.negative', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['We do not go to school on Sundays.', 'We does not go to school on Sundays.', 'We not go to school on Sundays.'], answer: 0, whyWrong: [null, 'we-র সঙ্গে does নয়।', 'not একা বসে না।'] }, 'কর্তা We বহুবচন, তাই না-বাচক বাক্যে **do not** + go। যেমন: We do not work at night.'),
        q('mcq', 3, 'tense.present_simple.use', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['He is taking a bath every morning.', 'He takes a bath every morning.', 'They take a bath every morning.'], answer: 0, whyWrong: [null, 'he → takes; every morning → present indefinite — ঠিক।', 'they → take — ঠিক।'] }, 'every morning মানে অভ্যাস — "is taking" নয়, takes।'),
        q('fill', 1, 'tense.present_simple.positive', { prompt: { en: 'I ___ breakfast at seven.', bn: 'আমি সাতটায় জলখাবার খাই।' }, accept: ['have'], options: ['have', 'has', 'having'] }, 'জলখাবার খাওয়া বোঝাতে have breakfast বলা হয়; কর্তা I, তাই has নয়, **have**। যেমন: I have lunch at one.'),
        q('fill', 2, 'tense.present_simple.third_person_s', { prompt: { en: 'She ___ in the evening.', bn: 'সে সন্ধ্যায় পড়াশোনা করে।' }, accept: ['studies'], options: ['study', 'studies', 'studys'] }, 'কর্তা She একজন, আর study-র y-এর আগে ব্যঞ্জনবর্ণ, তাই **studies**। যেমন: He worries too much.'),
        q('fill', 3, 'tense.present_simple.third_person_s', { prompt: { en: 'My father ___ for the office at nine. (leave)', bn: 'আমার বাবা নটায় অফিসে বেরিয়ে যান।' }, accept: ['leaves'] }, 'My father একজন, আর রোজকার সময় বলা হচ্ছে, তাই leave-এর সঙ্গে s: **leaves**। যেমন: My uncle comes home at eight.'),
        q('error', 2, 'tense.present_simple.third_person_s', { prompt: TAP, segments: ['She', 'brush', 'her teeth after breakfast.'], wrong: 1, fix: 'brushes' }, 'কর্তা she, আর brush-এর শেষে sh, তাই es: brushes।'),
        q('error', 3, 'tense.present_simple.third_person_s', { prompt: TAP, segments: ['Every morning', 'my uncle', 'go for a walk.'], wrong: 2, fix: 'goes for a walk.' }, 'কর্তা my uncle (একজন) — go নয়, goes। শুরুতে সময় থাকায় কর্তা খুঁজতে সাবধান।'),
        q('correct', 3, 'tense.present_simple.use', { prompt: { en: 'My brother is going to school every day.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My brother goes to school every day.', 'Every day my brother goes to school.'] }, 'every day মানে অভ্যাস, এই মুহূর্তে চলা কাজ নয়; তাই is going নয়, **goes**। যেমন: My sister sings every evening.'),
        q('build', 2, 'tense.present_simple.third_person_s', { prompt: { bn: 'এই তথ্য দিয়ে বাক্য লেখো — কর্তা: Rina · কাজ: go to school · কখন: at ten' }, accept: ['Rina goes to school at ten.', "Rina goes to school at ten o'clock.", 'At ten Rina goes to school.', 'Rina goes to school at 10.'] }, 'Rina একজন, তাই go হয়ে যায় **goes**; সময়টা সাধারণত বাক্যের শেষে বসে। যেমন: Ravi plays football at five.'),
        q('build', 3, 'tense.present_simple.negative', { prompt: { bn: 'না-বাচক বাক্য লেখো — কর্তা: my sister · কাজ: drink coffee' }, accept: ['My sister does not drink coffee.'] }, 'my sister একজন, তাই **does not** বসে, তারপর s ছাড়া drink। যেমন: My brother does not eat meat.'),
        q('translate', 2, 'tense.present_simple.use', { prompt: { bn: 'আমরা রাত দশটায় ঘুমাতে যাই।' }, accept: ['We go to bed at ten at night.', 'We go to bed at ten.', "We go to bed at ten o'clock.", "We go to bed at ten o'clock at night.", 'We go to sleep at ten.', 'We go to sleep at ten at night.', "We go to sleep at ten o'clock.", 'We go to bed at 10 pm.', 'We go to bed at 10 p.m.', 'We go to bed at 10 at night.', 'We go to sleep at 10 pm.'] }, 'ঘুমাতে যাওয়া = go to bed; রোজকার অভ্যাস → present indefinite।'),
      ],
    }),
  ],
};
