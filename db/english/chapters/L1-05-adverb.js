'use strict';

/**
 * L1-05 Adverb. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: forming -ly (spelling), manner / place / time and their order, frequency adverbs and position, very / too /
 * enough, confusing pairs (hard / hardly, late / lately, near / nearly, high / highly). Adjective-vs-adverb choice →
 * L1-04 p5; already / yet / just → L2-04; comparison → L4-04.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-05-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-05',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বিশেষণ থেকে -ly দিয়ে ক্রিয়া-বিশেষণ বানানোর বানান-নিয়ম, ধরন-স্থান-সময়ের ক্রম, always / often / never কোথায় বসে, very / too / enough-এর তফাত, আর hard / hardly-র মতো বিভ্রান্তিকর জোড়া।',
    en: 'Forming -ly adverbs, manner-place-time order, frequency adverbs, very / too / enough, confusing pairs.',
  },
  prerequisites: ['L1-04'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Forming adverbs with -ly', bn: '-ly দিয়ে ক্রিয়া-বিশেষণ তৈরি' },
      minutes: 12,
      concepts: ['adv.forming_ly'],
      learn: 'বেশিরভাগ ক্রিয়া-বিশেষণ (adverb) তৈরি হয় বিশেষণের শেষে **-ly** যোগ করে: slow → **slowly**, careful → **carefully**। কিন্তু কিছু শব্দে বানান বদলায়: happy → **happily**, gentle → **gently**, basic → **basically**। এই পাঠে সেই বানান-নিয়মগুলো, যাতে লেখায় ভুল না হয়।',
      why: 'পরীক্ষায় spelling error আর বর্ণনামূলক লেখায় **"happyly", "gentlely", "truely", "fulley"** — এগুলো খুব সাধারণ ভুল। চিঠি, রচনা আর অনুবাদে ক্রিয়া-বিশেষণ বারবার লাগে, তাই বানানটা একবার পাকা করে নেওয়া দরকার।',
      concept: `বাংলায় বিশেষণ থেকে ক্রিয়া-বিশেষণ বানাতে আমরা "-ভাবে" বা "-এ" যোগ করি: ধীর → **ধীরে**, সুন্দর → **সুন্দরভাবে**, সাবধান → **সাবধানে**।

ইংরেজিতে সেই কাজটা করে **-ly**: slow → **slowly**, beautiful → **beautifully**, careful → **carefully**।

অর্থাৎ -ly হল ইংরেজির "-ভাবে"। শুধু বানানের কয়েকটা নিয়ম মনে রাখতে হবে।`,
      explain: `**বানানের নিয়ম:**

| বিশেষণের শেষ | নিয়ম | উদাহরণ |
|---|---|---|
| সাধারণ | শুধু **-ly** | slow → slowly, quick → quickly, sad → sadly |
| **-ful** | **-ly** (দুটো l) | careful → carefully, beautiful → beautifully |
| ব্যঞ্জনবর্ণ + **y** | y → **i** + ly | happy → happily, easy → easily, busy → busily |
| **-le** | e বাদ, **-ly** | gentle → gently, simple → simply, terrible → terribly |
| **-ic** | **-ally** | basic → basically, automatic → automatically (ব্যতিক্রম: public → publicly) |
| **-ue** | e বাদ | true → truly, due → duly |
| **-ll** | শুধু **-y** | full → fully, dull → dully |
| **-e** (সাধারণ) | e থাকে | nice → nicely, polite → politely, extreme → extremely |

**মনে রাখো:**
- **truly** (✗ truely), **wholly** (✗ wholely), **fully** (✗ fulley)
- **good**-এর adverb **well** — goodly নয়।
- **fast, hard, late, early** — -ly ছাড়াই adverb (L1-04-এ দেখেছ)।

**-ly-র অবস্থান:** সাধারণত ক্রিয়ার পরে, আর কর্ম (object) থাকলে কর্মের পরে:
- She sings **sweetly**.
- He opened the door **slowly**. (✗ He opened slowly the door.)

**কৌশল:** বানান লেখার আগে বিশেষণের শেষ অক্ষরটা দেখো — y, le, ic, ful না সাধারণ? তারপর টেবিলের নিয়ম লাগাও। প্রতিদিন পাঁচটা নতুন বিশেষণ নিয়ে নিজে নিজে -ly রূপ লিখে অভ্যাস করলে বানানের ভুল কয়েক দিনেই কমে যাবে।

**অনুবাদের সময়:** বাংলায় "-ভাবে" দেখলেই বুঝবে ইংরেজিতে -ly লাগবে: সহজভাবে → easily, ভদ্রভাবে → politely, সম্পূর্ণভাবে → completely। আর ক্রিয়ার কর্ম থাকলে -ly শব্দটা বাক্যের শেষে নিয়ে যাও।`,
      rules: [
        { formula: 'adjective + -ly = adverb (slow → slowly)', note: 'বিশেষণের শেষে -ly যোগ করলে ক্রিয়া-বিশেষণ হয়।' },
        { formula: 'happy → happily · gentle → gently · basic → basically · true → truly', note: 'y থেকে i, le থেকে e বাদ, ic-এ ally, true-তে e বাদ।' },
      ],
      examples: [
        ex('সে ধীরে হাঁটে।', 'He walks slowly.', 'slow + ly — নিয়মটা মনে রাখো।'),
        ex('বাচ্চারা খুশিমনে খেলছিল।', 'The children were playing happily.', 'happy → happily (y থেকে i)।'),
        ex('মা আস্তে করে দরজা বন্ধ করলেন।', 'Mother closed the door gently.', 'gentle → gently (e বাদ)।'),
        ex('সে প্রশ্নটার উত্তর সহজে দিল।', 'She answered the question easily.', 'easy → easily — নিয়মটা মনে রাখো।'),
        ex('আমি তোমার সঙ্গে পুরোপুরি একমত।', 'I fully agree with you.', 'full → fully — নিয়মটা মনে রাখো।'),
        ex('সে ভদ্রভাবে কথা বলে।', 'He speaks politely.', 'polite → politely (e থাকে)।'),
      ],
      translate: [
        { bn: 'সে মন দিয়ে পড়ে।', en: 'She studies carefully.', note: 'careful → carefully — নিয়মটা মনে রাখো।' },
        { bn: 'দরজাটা আস্তে খোলো।', en: 'Open the door gently.', note: 'কর্মের পরে gently।' },
        { bn: 'আমি সত্যিই দুঃখিত।', en: 'I am truly sorry.' },
        { bn: 'সে সহজে পরীক্ষায় পাশ করল।', en: 'He passed the exam easily.' },
      ],
      rightWrong: [
        { wrong: 'The children played happyly.', right: 'The children played happily.', why: 'y-এর আগে ব্যঞ্জনবর্ণ থাকলে y বদলে i।' },
        { wrong: 'I am truely grateful.', right: 'I am truly grateful.', why: 'true-র e বাদ — truly।' },
        { wrong: 'He opened slowly the door.', right: 'He opened the door slowly.', why: 'কর্ম (the door)-এর পরে adverb।' },
      ],
      mistakes: [
        { title: '-le শব্দে e রেখে দেওয়া', body: '**gentlely, simplely, terriblely** — ভুল। -le-র e বাদ দিয়ে শুধু y: **gently, simply, terribly**।' },
        { title: 'ক্রিয়া আর কর্মের মাঝে adverb', body: 'বাংলার "সে ধীরে দরজাটা খুলল" থেকে **opened slowly the door** — ভুল। ইংরেজিতে ক্রিয়া আর কর্ম পাশাপাশি থাকে: **opened the door slowly**।' },
      ],
      realLife: 'অফিসের মেইলে: **"Kindly reply quickly."** আবেদনে: **"I will perform my duties sincerely and honestly."** — sincerely, honestly বানান ঠিক থাকলে লেখা পরিণত দেখায়।',
      revision: [
        'বিশেষণ + -ly = ক্রিয়া-বিশেষণ (slow → slowly)।',
        'বানান: happy → happily, gentle → gently, basic → basically, true → truly, full → fully।',
        'good-এর ক্রিয়া-বিশেষণ well।',
        'কর্ম থাকলে adverb কর্মের পরে: opened the door slowly।',
      ],
      items: [
        q('mcq', 1, 'adv.forming_ly', { prompt: { bn: '"happy" থেকে ক্রিয়া-বিশেষণের ঠিক বানান কোনটি?' }, options: ['happyly', 'happily', 'happly'], answer: 1, whyWrong: ['y বদলে i হবে।', null, 'i বাদ পড়েছে।'] }, 'happy-র শেষে ব্যঞ্জনবর্ণের পরে y আছে, তাই -ly জোড়ার আগে y হয়ে যায় i: **happily**। একই ভাবে angry → angrily।'),
        q('mcq', 1, 'adv.forming_ly', { prompt: { bn: '"careful" থেকে ক্রিয়া-বিশেষণ কোনটি?' }, options: ['carefuly', 'carefully', 'carefullly'], answer: 1, whyWrong: ['ful + ly — দুটো l।', null, 'তিনটে l নয়।'] }, '-ful + ly = -fully — নিয়মটা মনে রাখো।'),
        q('mcq', 2, 'adv.forming_ly', { prompt: { bn: '"simple" থেকে ক্রিয়া-বিশেষণ কোনটি?' }, options: ['simplely', 'simply', 'simplly'], answer: 1, whyWrong: ['-le-র e বাদ যায়।', null, 'দুটো l হয় না।'] }, 'শব্দের শেষে -le থাকলে সাধারণত e সরে গিয়ে শুধু y বসে: simple → **simply**। একই ভাবে possible → possibly।'),
        q('mcq', 2, 'adv.forming_ly', { prompt: { bn: '"basic" থেকে ক্রিয়া-বিশেষণ কোনটি?' }, options: ['basicly', 'basically', 'basicaly'], answer: 1, whyWrong: ['-ic-এর পরে -ally।', null, 'দুটো l লাগবে।'] }, 'basic-এর শেষে -ic আছে, এমন শব্দে সাধারণত -ally জোড়া হয়: **basically**। একই ভাবে automatic → automatically।'),
        q('mcq', 3, 'adv.forming_ly', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She read slowly the letter.', 'She read the letter slowly.', 'She slowly the letter read.'], answer: 1, whyWrong: ['ক্রিয়া আর কর্মের মাঝে adverb বসে না।', null, 'ক্রিয়া কর্মের আগে।'] }, 'the letter হলো কর্ম (যা পড়া হলো); ক্রিয়া আর কর্মকে পাশাপাশি রেখে **slowly** তার পরে বসে। যেমন: He opened the door quietly.'),
        q('mcq', 3, 'adv.forming_ly', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['truely', 'truly', 'truley'], answer: 1, whyWrong: ['true-র e বাদ যায়।', null, 'e বাদ দিয়ে শুধু ly।'] }, 'true-তে -ly জোড়ার সময় শেষের e বাদ যায়: **truly**। এটা একটা আলাদা বানান; due থেকেও একই ভাবে duly হয়।'),
        q('fill', 1, 'adv.forming_ly', { prompt: { en: 'He walks ___.', bn: 'slow থেকে: "সে ধীরে হাঁটে।"' }, accept: ['slowly'] }, 'সে কীভাবে হাঁটে তা বলতে walks ক্রিয়ার পরে slow-এর সঙ্গে -ly জুড়ে **slowly**। যেমন: She talks softly. (সে আস্তে কথা বলে।)'),
        q('fill', 2, 'adv.forming_ly', { prompt: { en: 'She solved the sum ___.', bn: 'easy থেকে: "সে অঙ্কটা সহজে করল।"' }, accept: ['easily'] }, 'কীভাবে অঙ্কটা করল বলতে -ly লাগে; easy-র শেষের y বদলে i হয়: **easily**। যেমন: He lifted the box easily.'),
        q('fill', 3, 'adv.forming_ly', { prompt: { en: 'Please hold the baby ___.', bn: 'gentle থেকে: "বাচ্চাটাকে আস্তে ধরো।"' }, accept: ['gently'] }, 'কীভাবে ধরতে হবে তা বলা হচ্ছে; gentle-এর শেষের e সরিয়ে y বসালে **gently**। যেমন: Close the door gently.'),
        q('error', 2, 'adv.forming_ly', { prompt: TAP, segments: ['The old man', 'spoke to us', 'very gentlely.'], wrong: 2, fix: 'very gently.' }, 'gentle থেকে ক্রিয়া-বিশেষণ বানাতে e বাদ দিয়ে শুধু y বসে, তাই gentlely ভুল, **gently** ঠিক। যেমন: She touched it gently.'),
        q('error', 3, 'adv.forming_ly', { prompt: TAP, segments: ['She closed', 'quietly the window', 'at night.'], wrong: 1, fix: 'the window quietly' }, 'the window হলো কর্ম (যা বন্ধ করা হলো), সেটা closed-এর ঠিক পরে বসবে, তারপর **quietly**। যেমন: He read the note carefully.'),
        q('correct', 2, 'adv.forming_ly', { prompt: { en: 'The children played happyly.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The children played happily.'] }, 'happy-র y-এর আগে ব্যঞ্জনবর্ণ আছে, তাই y বদলে i করে -ly বসে: **happily**। যেমন: The baby slept and woke up happily.'),
        q('translate', 2, 'adv.forming_ly', { prompt: { bn: 'সে মন দিয়ে পড়ে।' }, accept: ['She studies carefully.', 'He studies carefully.', 'She reads carefully.', 'He reads carefully.', 'She studies attentively.', 'He studies attentively.'] }, '\'মন দিয়ে\' মানে পড়ার ধরন, তাই studies-এর সঙ্গে **carefully** (careful + ly, দুটো l)। যেমন: He drives carefully.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Manner, place and time', bn: 'ধরন, স্থান ও সময়ের ক্রিয়া-বিশেষণ' },
      minutes: 12,
      concepts: ['adv.manner_place_time'],
      learn: 'ক্রিয়া-বিশেষণ তিনটে প্রশ্নের উত্তর দেয়: **কীভাবে** (manner — slowly, well), **কোথায়** (place — here, there, outside, upstairs), **কখন** (time — today, now, yesterday, soon)। একসঙ্গে কয়েকটা থাকলে ইংরেজিতে ক্রম: **কীভাবে → কোথায় → কখন**।',
      why: 'বাংলায় আমরা সময় আগে বলি: "সে **কাল** **স্কুলে** **ভালো** গেয়েছিল।" ইংরেজিতে ঠিক উল্টো: "She sang **well** **at school** **yesterday**." বাংলার ক্রম ধরে লিখলে শব্দক্রমের প্রশ্নে আর অনুবাদে ভুল হয়।',
      concept: `বাংলা ক্রম: **কখন → কোথায় → কীভাবে → ক্রিয়া**
"আমি **আজ** **বাজারে** **তাড়াতাড়ি** গেলাম।"

ইংরেজি ক্রম: **ক্রিয়া → কীভাবে → কোথায় → কখন**
"I went **quickly** **to the market** **today**."

মনে রাখার শব্দ: **M-P-T** (Manner-Place-Time) — ইংরেজি বাক্যের শেষ অংশটা বাংলার শুরুর অংশের আয়না।`,
      explain: `**তিন ধরন:**

| ধরন | প্রশ্ন | উদাহরণ |
|---|---|---|
| Manner (ধরন) | কীভাবে? | slowly, well, hard, carefully, fast |
| Place (স্থান) | কোথায়? | here, there, home, outside, upstairs, at school |
| Time (সময়) | কখন? | now, today, yesterday, tomorrow, soon, last year |

**ক্রম — ক্রিয়ার পরে M → P → T:**
- He worked **hard** **in the field** **yesterday**.
- The boys played **happily** **outside** **all day**.
- I will meet you **there** **tomorrow**. (P → T)

**যাওয়া-আসার ক্রিয়ায় (go, come, arrive) স্থান আগে:**
- She went **home** **quickly**. (স্থান, তারপর ধরন — দুটোই চলে, কিন্তু স্থান আগে বেশি স্বাভাবিক)

**সময় বাক্যের শুরুতেও বসতে পারে** (জোর দিতে):
- **Yesterday** I met my old teacher.
- **Tomorrow** we will leave for Digha.

**home-এর আগে to নেই:** go **home** (✗ go to home), come **here** (✗ come to here)।

**কৌশল:** অনুবাদের সময় বাংলা বাক্যের সময়ের অংশটা তুলে নিয়ে ইংরেজি বাক্যের একদম শেষে বসাও। তারপর স্থানের অংশ, তার আগে ধরন — ক্রিয়ার ঠিক পরে।

**অনুবাদের সময়:** "আজ, কাল, গতবছর, প্রতিদিন" — এই শব্দগুলো ইংরেজিতে সাধারণত বাক্যের শেষে যায়। বাংলার মতো শুরুতে রাখলেও ভুল নয়, কিন্তু মাঝখানে (ক্রিয়ার আগে) রাখা ভুল: ✗ I yesterday went।`,
      rules: [
        { formula: 'verb (+ object) + Manner + Place + Time', note: 'ক্রিয়ার পরে আগে কীভাবে, তারপর কোথায়, শেষে কখন।' },
        { formula: 'go / come home · come here (no "to")', note: 'home, here, there-এর আগে to বসে না।' },
      ],
      examples: [
        ex('সে কাল মাঠে খুব পরিশ্রম করেছিল।', 'He worked very hard in the field yesterday.', 'ক্রম: ধরন → স্থান → সময় (M → P → T)।'),
        ex('বাচ্চারা সারাদিন বাইরে খুশিমনে খেলল।', 'The children played happily outside all day.', 'ধরন, স্থান, সময়।'),
        ex('আমি কাল তোমার সঙ্গে ওখানে দেখা করব।', 'I will meet you there tomorrow.', 'স্থান, তারপর সময়।'),
        ex('সে তাড়াতাড়ি বাড়ি গেল।', 'She went home quickly.', 'home-এর আগে to নেই।'),
        ex('গতকাল আমি আমার পুরোনো শিক্ষকের সঙ্গে দেখা করলাম।', 'Yesterday I met my old teacher.', 'সময় শুরুতে — জোর দিতে।'),
        ex('এখানে এসো।', 'Come here.', 'here-এর আগে to নেই।'),
      ],
      translate: [
        { bn: 'আমি আজ বাজারে গিয়েছিলাম।', en: 'I went to the market today.', note: 'স্থান আগে, সময় শেষে।' },
        { bn: 'সে প্রতিদিন স্কুলে সময়মতো আসে।', en: 'He comes to school on time every day.' },
        { bn: 'আমরা কাল বাড়ি ফিরব।', en: 'We will return home tomorrow.', note: 'home — to নেই।' },
        { bn: 'সে সভায় ভালো বক্তৃতা দিল।', en: 'She spoke well at the meeting.' },
      ],
      rightWrong: [
        { wrong: 'I yesterday went to Kolkata.', right: 'I went to Kolkata yesterday.', why: 'সময় শেষে বা শুরুতে — ক্রিয়ার আগে নয়।' },
        { wrong: 'She went to home early.', right: 'She went home early.', why: 'home-এর আগে to বসে না।' },
        { wrong: 'He sang yesterday well at the function.', right: 'He sang well at the function yesterday.', why: 'ক্রম: ধরন → স্থান → সময়।' },
      ],
      mistakes: [
        { title: 'বাংলার মতো সময় আগে', body: '"আমি **কাল** গিয়েছিলাম" থেকে **I yesterday went** — ভুল। সময় যাবে শেষে: **I went yesterday**, বা একদম শুরুতে: **Yesterday I went**।' },
        { title: 'go to home — to বাড়তি', body: '**go to home, come to here, went to there** — ভুল। home, here, there নিজেরাই স্থান বোঝায়, তাই to লাগে না।' },
      ],
      realLife: 'ফোনে: **"I will reach there by six o\'clock."** অফিসে: **"Please submit the report here tomorrow."** ছুটির আবেদনে: **"I have to go home urgently."**',
      revision: [
        'ক্রম: ক্রিয়া → কীভাবে → কোথায় → কখন (M-P-T)।',
        'সময় শেষে বা শুরুতে — ক্রিয়ার আগে নয় (✗ I yesterday went)।',
        'go home, come here — to ছাড়া।',
      ],
      items: [
        q('mcq', 1, 'adv.manner_place_time', { prompt: { en: 'She sings beautifully.', bn: '"beautifully" কোন প্রশ্নের উত্তর দেয়?' }, options: ['কীভাবে?', 'কোথায়?', 'কখন?'], answer: 0, whyWrong: [null, 'স্থান নয় — গাওয়ার ধরন।', 'সময় নয় — গাওয়ার ধরন।'] }, '**beautifully** বলছে গানটা কেমন ভাবে গাওয়া হয়, তাই এটা \'কীভাবে?\' প্রশ্নের উত্তর। যেমন: He runs quickly. (কীভাবে দৌড়ায়?)'),
        q('mcq', 1, 'adv.manner_place_time', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Come to here.', 'Come here.', 'Here come to.'], answer: 1, whyWrong: ['here-এর আগে to নেই।', null, 'শব্দক্রম ভুল।'] }, '**here** নিজেই \'এখানে\' বোঝায়, তাই come-এর পরে to লাগে না। যেমন: Please sit here.'),
        q('mcq', 2, 'adv.manner_place_time', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I yesterday met him.', 'I met him yesterday.', 'I met yesterday him.'], answer: 1, whyWrong: ['সময় ক্রিয়ার আগে বসে না।', null, 'ক্রিয়া আর কর্মের মাঝে সময় নয়।'] }, 'yesterday সময় বলছে; সেটা সাধারণত বাক্যের শেষে বসে, আর met ও him পাশাপাশি থাকে। যেমন: She called me today.'),
        q('mcq', 2, 'adv.manner_place_time', { prompt: { bn: 'কোন বাক্যটি স্বাভাবিক ক্রমে?' }, options: ['He worked yesterday hard in the field.', 'He worked hard in the field yesterday.', 'He worked in the field yesterday hard.'], answer: 1, whyWrong: ['সময় সবার শেষে।', null, 'ধরন ক্রিয়ার ঠিক পরে।'] }, 'ক্রম: ধরন → স্থান → সময় (M → P → T)।'),
        q('mcq', 3, 'adv.manner_place_time', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['We reached to home late.', 'We reached home late.', 'We reached late to home.'], answer: 1, whyWrong: ['home-এর আগে to নেই।', null, 'home-এর আগে to নেই, আর স্থান আগে।'] }, 'এখানে **home** মানে \'বাড়িতে\', তাই আগে to লাগে না; আগে জায়গা home, পরে সময় late। যেমন: He came home early.'),
        q('order', 1, 'adv.manner_place_time', { prompt: { bn: 'সাজাও: "আমি কাল তোমার সঙ্গে দেখা করব।"' }, answer: ['I', 'will', 'meet', 'you', 'tomorrow.'] }, 'আগে কে (I), তারপর will meet, তারপর কাকে (you); সময় **tomorrow** শেষে বসেছে। যেমন: I will call her tonight.'),
        q('order', 2, 'adv.manner_place_time', { prompt: { bn: 'সাজাও: "সে আজ স্কুলে গিয়েছিল।"' }, answer: ['She', 'went', 'to', 'school', 'today.'] }, 'কে + কী করল + কোথায় + কখন, এই ক্রমে **to school** আগে আর **today** শেষে। যেমন: He went to the market yesterday.'),
        q('order', 3, 'adv.manner_place_time', { prompt: { bn: 'সাজাও: "বাচ্চারা সারাদিন বাইরে খুশিমনে খেলল।"' }, answer: ['The', 'children', 'played', 'happily', 'outside', 'all', 'day.'] }, 'played-এর পরে আগে কীভাবে (**happily**), তারপর কোথায় (**outside**), শেষে কতক্ষণ (all day)। যেমন: She worked quietly there all morning.'),
        q('error', 2, 'adv.manner_place_time', { prompt: TAP, segments: ['My father', 'went to home', 'after work.'], wrong: 1, fix: 'went home' }, 'go-র সঙ্গে **home** বসলে মাঝে to লাগে না: went home। বাংলার \'বাড়িতে\' ভেবে to বসিও না। যেমন: I go home at six.'),
        q('error', 3, 'adv.manner_place_time', { prompt: TAP, segments: ['I last year', 'visited', 'Darjeeling.'], wrong: 0, fix: 'Last year I' }, 'সময় (last year) কর্তা আর ক্রিয়ার মাঝে বসে না; শুরুতে বা শেষে বসাও: **Last year I visited** Darjeeling. যেমন: I met him last week.'),
        q('correct', 2, 'adv.manner_place_time', { prompt: { en: 'I yesterday went to Kolkata.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I went to Kolkata yesterday.', 'Yesterday I went to Kolkata.'] }, 'yesterday সময় বলছে, তাই কর্তা I আর ক্রিয়া went-এর মাঝে না বসে বাক্যের শেষে বা শুরুতে যায়। যেমন: She came last night.'),
        q('translate', 2, 'adv.manner_place_time', { prompt: { bn: 'আমরা কাল বাড়ি ফিরব।' }, accept: ['We will return home tomorrow.', 'We will go back home tomorrow.', 'We will come back home tomorrow.', 'We shall return home tomorrow.', 'We will go home tomorrow.'] }, '\'বাড়ি ফিরব\' মানে will return **home**, home-এর আগে to লাগে না; সময় **tomorrow** শেষে বসে। যেমন: They will reach home tonight.'),
        q('translate', 3, 'adv.manner_place_time', { prompt: { bn: 'আমি আজ বাজারে গিয়েছিলাম।' }, accept: ['I went to the market today.', 'Today I went to the market.'] }, 'আগে জায়গা (to the market), পরে সময় (**today**); market সাধারণ জায়গা বলে to আর the লাগে। যেমন: He went to the bank yesterday.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Adverbs of frequency', bn: 'কতবার — always, often, never-এর অবস্থান' },
      minutes: 12,
      concepts: ['adv.frequency'],
      learn: '**always, usually, often, sometimes, rarely, never** — কাজটা কতবার হয়। এদের জায়গা নির্দিষ্ট: **মূল ক্রিয়ার আগে** (I **always** walk), কিন্তু **be-র পরে** (I am **always** late), আর সহায়ক ক্রিয়া থাকলে **সহায়ক আর মূল ক্রিয়ার মাঝে** (I have **never** seen)।',
      why: '**"I go always to school", "She never is late", "He sometimes doesn\'t come"** — অবস্থানের ভুল error spotting-এ খুব আসে। নিজের অভ্যাস বলতে (ইন্টারভিউ, কথোপকথন) এই শব্দগুলো রোজ লাগে।',
      concept: `বাংলায়: "আমি **সবসময়** হেঁটে যাই।" — "সবসময়" ক্রিয়ার আগে। ইংরেজিতেও: "I **always** walk." — ঠিক এক জায়গায়।

কিন্তু be-র ক্ষেত্রে আলাদা: "আমি **সবসময়** দেরি করি" = "I am **always** late." — am-এর **পরে**।

সূত্র: **be-র পরে, অন্য ক্রিয়ার আগে।**`,
      explain: `**কতবার — বেশি থেকে কম:**

| শব্দ | মানে | প্রায় কত শতাংশ |
|---|---|---|
| always | সবসময় | ১০০% |
| usually | সাধারণত | ৮০% |
| often | প্রায়ই | ৬০% |
| sometimes | মাঝে মাঝে | ৪০% |
| rarely / seldom | কদাচিৎ | ১০% |
| never | কখনো না | ০% |

**অবস্থান:**

| বাক্যে কী আছে | কোথায় বসে | উদাহরণ |
|---|---|---|
| শুধু মূল ক্রিয়া | ক্রিয়ার **আগে** | She **often** visits us. |
| am / is / are / was | be-র **পরে** | He is **never** rude. |
| সহায়ক + মূল ক্রিয়া | দুটোর **মাঝে** | I have **always** liked tea. You can **sometimes** see the hills. |
| প্রশ্ন | কর্তার পরে | Do you **often** go there? |
| না-বাচক | not-এর পরে | I don't **usually** eat rice at night. |

**never নিজেই না-বাচক:** I **never** go there. (✗ I don't never go)

**sometimes শুরুতে বা শেষেও বসে:** **Sometimes** I walk to work.

**সময়ের শব্দগুচ্ছ (every day, twice a week, once a month)** — বাক্যের শেষে: I go to the gym **three times a week**।

**কৌশল:** বাক্যে am / is / are / was / were খোঁজো। থাকলে তার পরে; না থাকলে মূল ক্রিয়ার আগে; সহায়ক থাকলে সহায়কের পরে।

**অনুবাদের সময়:** "সে কখনো মিথ্যে বলে না" — বাংলায় "না" আছে বলে don't লিখে ফেলো না। never নিজেই "কখনো না": **He never tells lies.**`,
      rules: [
        { formula: 'subject + frequency + main verb · be + frequency', note: 'মূল ক্রিয়ার আগে, কিন্তু am / is / are-এর পরে।' },
        { formula: 'auxiliary + frequency + main verb (have never seen)', note: 'সহায়ক ক্রিয়া থাকলে সহায়ক আর মূল ক্রিয়ার মাঝে।' },
      ],
      examples: [
        ex('আমি সবসময় হেঁটে অফিসে যাই।', 'I always walk to the office.', 'মূল ক্রিয়ার আগে।'),
        ex('সে কখনো অভদ্র নয়।', 'He is never rude.', 'is-এর পরে।'),
        ex('আমরা মাঝে মাঝে সিনেমা দেখি।', 'We sometimes watch films.', 'ক্রিয়ার আগে।'),
        ex('আমি কখনো বরফ দেখিনি।', 'I have never seen snow.', 'have আর seen-এর মাঝে।'),
        ex('তুমি কি প্রায়ই ওখানে যাও?', 'Do you often go there?', 'প্রশ্নে কর্তার পরে।'),
        ex('সে সাধারণত রাতে ভাত খায় না।', 'She doesn\'t usually eat rice at night.', 'not-এর পরে।'),
      ],
      translate: [
        { bn: 'আমি সাধারণত সাতটায় উঠি।', en: 'I usually get up at seven.', note: 'ক্রিয়ার আগে usually।' },
        { bn: 'সে সবসময় সময়মতো আসে।', en: 'He always comes on time.' },
        { bn: 'ট্রেনটা প্রায়ই দেরিতে আসে।', en: 'The train is often late.', note: 'is-এর পরে often।' },
        { bn: 'সে কখনো মিথ্যে বলে না।', en: 'He never tells lies.', note: 'never নিজেই না-বাচক।' },
      ],
      rightWrong: [
        { wrong: 'I go always to school by bus.', right: 'I always go to school by bus.', why: 'মূল ক্রিয়ার আগে always।' },
        { wrong: 'She never is late.', right: 'She is never late.', why: 'be-র পরে never।' },
        { wrong: 'He doesn\'t never smoke.', right: 'He never smokes.', why: 'never-এর সঙ্গে আলাদা না-বাচক লাগে না।' },
      ],
      mistakes: [
        { title: 'ক্রিয়ার পরে frequency', body: '**I eat often fish, She comes always late** — ভুল। মূল ক্রিয়ার আগে: **I often eat fish. She always comes late.**' },
        { title: 'be-র আগে frequency', body: '**He always is busy** — ভুল। be-র পরে: **He is always busy.**' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"I am always punctual."** **"I usually read the newspaper every morning."** বন্ধুকে: **"I rarely watch TV these days."**',
      revision: [
        'বেশি থেকে কম: always > usually > often > sometimes > rarely > never।',
        'মূল ক্রিয়ার আগে: I always walk।',
        'be-র পরে: He is never late।',
        'সহায়ক থাকলে মাঝে: I have never seen।',
        'never-এর সঙ্গে don\'t লাগে না।',
      ],
      items: [
        q('mcq', 1, 'adv.frequency', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I always drink tea.', 'I drink always tea.', 'Always I drink tea always.'], answer: 0, whyWrong: [null, 'ক্রিয়ার আগে always।', 'always দু-বার।'] }, '**always** কত ঘনঘন হয় তা বলে, আর মূল ক্রিয়া drink-এর ঠিক আগে বসে। যেমন: She always walks to work.'),
        q('mcq', 1, 'adv.frequency', { prompt: { bn: '"never" মানে কী?' }, options: ['সবসময়', 'মাঝে মাঝে', 'কখনো না'], answer: 2, whyWrong: ['সবসময় = always।', 'মাঝে মাঝে = sometimes।', null] }, '**never** মানে একবারও না, অর্থাৎ কখনো না; তাই বাক্যে আলাদা করে not দিতে হয় না। যেমন: I never smoke. (আমি কখনো ধূমপান করি না।)'),
        q('mcq', 2, 'adv.frequency', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['He always is busy.', 'He is always busy.', 'Always he busy is.'], answer: 1, whyWrong: ['be-র পরে always।', null, 'শব্দক্রম ভুল।'] }, 'am / is / are থাকলে always তার **পরে** বসে, তাই He is **always** busy। যেমন: They are always ready.'),
        q('mcq', 2, 'adv.frequency', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I never have been to Delhi.', 'I have never been to Delhi.', 'I have been never to Delhi.'], answer: 1, whyWrong: ['সহায়ক have-এর পরে never।', null, 'never মূল ক্রিয়া been-এর আগে।'] }, 'have + never + been — নিয়মটা মনে রাখো।'),
        q('mcq', 3, 'adv.frequency', { prompt: { bn: '"সে কখনো চা খায় না" — কোনটি ঠিক?' }, options: ['She doesn\'t never drink tea.', 'She never drinks tea.', 'She never doesn\'t drink tea.'], answer: 1, whyWrong: ['দুটো না-বাচক একসঙ্গে নয়।', null, 'দুটো না-বাচক একসঙ্গে নয়।'] }, '**never**-এর মধ্যেই \'না\' আছে, তাই doesn\'t লাগে না; আর কর্তা She বলে drinks-এ s বসে। যেমন: He never eats meat.'),
        q('fill', 1, 'adv.frequency', { prompt: { en: 'I ___ get up at six. (সাধারণত)', bn: '"আমি সাধারণত ছ\'টায় উঠি।"' }, accept: ['usually'] }, '\'সাধারণত\' মানে **usually**, আর এটা মূল ক্রিয়া get up-এর আগে বসে। যেমন: She usually walks home.'),
        q('fill', 2, 'adv.frequency', { prompt: { en: 'We ___ go to the cinema. (মাঝে মাঝে)', bn: '"আমরা মাঝে মাঝে সিনেমায় যাই।"' }, accept: ['sometimes'] }, '\'মাঝে মাঝে\' মানে **sometimes**; এখানে এটা go-র আগে বসেছে। যেমন: I sometimes cook on Sundays.'),
        q('order', 2, 'adv.frequency', { prompt: { bn: 'সাজাও: "ট্রেনটা প্রায়ই দেরিতে আসে।"' }, answer: ['The', 'train', 'is', 'often', 'late.'] }, 'বাক্যে is আছে, তাই \'প্রায়ই\' বোঝানো **often** তার পরে বসে: is often late। যেমন: He is often tired.'),
        q('order', 3, 'adv.frequency', { prompt: { bn: 'সাজাও: "তুমি কি প্রায়ই ওখানে যাও?"' }, answer: ['Do', 'you', 'often', 'go', 'there?'] }, 'প্রশ্নে আগে Do, তারপর কর্তা you, তারপর **often**, তারপর মূল ক্রিয়া go। যেমন: Do you often read at night?'),
        q('error', 2, 'adv.frequency', { prompt: TAP, segments: ['My brother', 'eats often', 'fish for lunch.'], wrong: 1, fix: 'often eats' }, '**often** সাধারণত মূল ক্রিয়ার আগে বসে, আর এখানে ক্রিয়া ও তার কর্ম fish-এর মাঝে পড়েছিল; তাই **often eats**। যেমন: We often watch films.'),
        q('error', 3, 'adv.frequency', { prompt: TAP, segments: ['Our teacher', 'never is', 'absent.'], wrong: 1, fix: 'is never' }, 'is থাকলে never সাধারণত তার পরে বসে: Our teacher **is never** absent। যেমন: He is never late.'),
        q('correct', 2, 'adv.frequency', { prompt: { en: 'I go always to school by bus.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I always go to school by bus.'] }, '**always** সাধারণত মূল ক্রিয়া go-র আগে বসে, পরে নয়: I always go। যেমন: He always comes by train.'),
        q('translate', 2, 'adv.frequency', { prompt: { bn: 'সে কখনো মিথ্যে বলে না।' }, accept: ['He never tells lies.', 'She never tells lies.', 'He never lies.', 'She never lies.', 'He never tells a lie.', 'She never tells a lie.'] }, '**never** নিজেই \'কখনো না\' বোঝায়, তাই don\'t লাগে না; কর্তা একজন বলে tells বা lies-এ s। যেমন: She never comes late.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Very, too and enough', bn: 'Very, too ও enough' },
      minutes: 12,
      concepts: ['adv.degree_too_enough'],
      learn: 'কতটা — এই মাত্রা বোঝাতে তিনটে শব্দ: **very** (খুব — শুধু জোর), **too** (প্রয়োজনের চেয়ে বেশি — সমস্যা আছে), **enough** (যথেষ্ট — বিশেষণের **পরে** বসে)। এই পাঠে তিনটের তফাত আর **too … to** / **… enough to** গঠন।',
      why: '**"The tea is too hot" আর "The tea is very hot"** — মানে আলাদা: প্রথমটায় খাওয়া যাবে না! **"He is enough tall"** — ভুল ক্রম। **"too much good"** — ভুল। error spotting আর বাক্য-রূপান্তরে (too…to ↔ so…that) এগুলো নিয়মিত আসে।',
      concept: `বাংলায় "খুব গরম" আর "বেশি গরম" — তফাত আছে। "চা-টা **খুব** গরম" (ভালো, খাওয়া যায়); "চা-টা **বড্ড বেশি** গরম" (খাওয়া যাবে না)।

ইংরেজিতে: **very hot** = খুব গরম; **too hot** = এত গরম যে সমস্যা।

আর "যথেষ্ট লম্বা" — বাংলায় যথেষ্ট আগে, ইংরেজিতে **tall enough** — পরে!`,
      explain: `**তিনটের তুলনা:**

| শব্দ | মানে | অবস্থান | উদাহরণ |
|---|---|---|---|
| **very** | খুব (শুধু জোর) | বিশেষণ / adverb-এর **আগে** | The bag is **very heavy**, but I can carry it. |
| **too** | প্রয়োজনের চেয়ে বেশি (না-বাচক ফল) | বিশেষণ / adverb-এর **আগে** | The bag is **too heavy** for me. |
| **enough** | যথেষ্ট | বিশেষণ / adverb-এর **পরে** | He is **tall enough**. |
| **enough** | যথেষ্ট | বিশেষ্যের **আগে** | We have **enough money**. |

**গঠন:**
- **too + বিশেষণ + to + ক্রিয়া:** He is **too weak to walk**. (এত দুর্বল যে হাঁটতে পারে না)
- **বিশেষণ + enough + to + ক্রিয়া:** She is **old enough to vote**. (ভোট দেওয়ার মতো বয়স হয়েছে)

**too … to নিজেই না-বাচক** — not বসাবে না:
- ✓ He is too tired to work.
- ✗ He is too tired to not work. / ✗ too tired that he cannot

**very-র সঙ্গে ক্রিয়া নয়:** ✗ I very like it → ✓ I like it **very much**।

**too much / too many:** বিশেষ্যের আগে — **too much** sugar, **too many** people। কিন্তু বিশেষণের আগে শুধু too: ✗ too much hot → ✓ **too hot**।

**কৌশল:** ফলাফল খারাপ বা অসম্ভব হলে too; শুধু জোর দিলে very। আর enough-কে বিশেষণের পিছনে পাঠাও, বিশেষ্যের সামনে রাখো।

**অনুবাদের সময়:** "এত … যে … পারে না" ধরনের বাংলা বাক্য too … to দিয়ে ছোট করে লেখা যায়: "সে এত ক্লান্ত যে হাঁটতে পারে না" = He is too tired to walk।`,
      rules: [
        { formula: 'very + adj (just strong) · too + adj (more than OK)', note: 'very শুধু জোর দেয়; too মানে বেশি, তাই সমস্যা।' },
        { formula: 'adj + enough · enough + noun', note: 'enough বিশেষণের পরে, বিশেষ্যের আগে বসে।' },
        { formula: 'too + adj + to-verb · adj + enough + to-verb', note: 'too … to = এত … যে পারে না; … enough to = যথেষ্ট … যে পারে।' },
      ],
      examples: [
        ex('ব্যাগটা খুব ভারী, কিন্তু আমি বইতে পারব।', 'The bag is very heavy, but I can carry it.', 'very — শুধু জোর।'),
        ex('ব্যাগটা আমার পক্ষে বড্ড ভারী।', 'The bag is too heavy for me.', 'too — বইতে পারব না।'),
        ex('সে এত দুর্বল যে হাঁটতে পারে না।', 'He is too weak to walk.', 'too … to — নিয়মটা মনে রাখো।'),
        ex('সে ভোট দেওয়ার মতো বড় হয়েছে।', 'She is old enough to vote.', 'বিশেষণ + enough।'),
        ex('আমাদের যথেষ্ট সময় আছে।', 'We have enough time.', 'enough + বিশেষ্য।'),
        ex('আমি এটা খুব পছন্দ করি।', 'I like it very much.', 'ক্রিয়ার সঙ্গে very much।'),
      ],
      translate: [
        { bn: 'চা-টা খাওয়ার পক্ষে বেশি গরম।', en: 'The tea is too hot to drink.', note: 'too … to — নিয়মটা মনে রাখো।' },
        { bn: 'সে চাকরির জন্য যথেষ্ট যোগ্য।', en: 'He is qualified enough for the job.', note: 'বিশেষণ + enough।' },
        { bn: 'আমার কাছে যথেষ্ট টাকা নেই।', en: 'I do not have enough money.' },
        { bn: 'বাসে বেশি লোক ছিল।', en: 'There were too many people on the bus.' },
      ],
      rightWrong: [
        { wrong: 'He is enough tall to reach the shelf.', right: 'He is tall enough to reach the shelf.', why: 'enough বিশেষণের পরে।' },
        { wrong: 'The coffee is too much hot.', right: 'The coffee is too hot.', why: 'বিশেষণের আগে শুধু too।' },
        { wrong: 'I very like this song.', right: 'I like this song very much.', why: 'ক্রিয়ার সঙ্গে very much, বাক্যের শেষে।' },
      ],
      mistakes: [
        { title: 'enough বিশেষণের আগে', body: 'বাংলার "যথেষ্ট বড়" থেকে **enough big** — ভুল। ইংরেজিতে **big enough**। তবে বিশেষ্যের আগে ঠিক: **enough chairs**।' },
        { title: 'too-কে very ভাবা', body: '"The food is **too** tasty" — অস্বাভাবিক, কারণ too মানে সমস্যা। প্রশংসায় **very** বা **really**: **The food is very tasty.**' },
      ],
      realLife: 'দোকানে: **"This shirt is too big for me. Do you have a smaller one?"** অফিসে: **"We don\'t have enough time to finish it today."** পরীক্ষার হলে: **"The questions were very easy."**',
      revision: [
        'very = খুব (শুধু জোর); too = প্রয়োজনের চেয়ে বেশি (সমস্যা)।',
        'বিশেষণ + enough (tall enough); enough + বিশেষ্য (enough money)।',
        'too … to = এত … যে পারে না; not লাগে না।',
        'ক্রিয়ার সঙ্গে very much: I like it very much।',
      ],
      items: [
        q('mcq', 1, 'adv.degree_too_enough', { prompt: { en: 'This box is ___ heavy. I can\'t lift it.', bn: '"এত ভারী যে তুলতে পারছি না।"' }, options: ['very', 'too', 'enough'], answer: 1, whyWrong: ['very-তে সমস্যা বোঝায় না।', null, 'enough বিশেষণের পরে বসে।'] }, 'পরের কথা I can\'t lift it দেখাচ্ছে ভারটা সীমা ছাড়িয়ে গেছে, তাই **too** (বড্ড বেশি)। যেমন: The tea is too hot; I can\'t drink it.'),
        q('mcq', 1, 'adv.degree_too_enough', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['He is enough tall.', 'He is tall enough.', 'He is enough of tall.'], answer: 1, whyWrong: ['enough বিশেষণের পরে।', null, 'of বসে না।'] }, '**enough** (যথেষ্ট) বিশেষণ (গুণ বোঝানো শব্দ) tall-এর পরে বসে। যেমন: The water is warm enough.'),
        q('mcq', 2, 'adv.degree_too_enough', { prompt: { en: 'We have ___ chairs for everyone.', bn: '"সবার জন্য যথেষ্ট চেয়ার আছে।"' }, options: ['enough', 'too', 'very'], answer: 0, whyWrong: [null, 'too-র পরে বিশেষণ বা many লাগে।', 'very বিশেষ্যের আগে বসে না।'] }, 'chairs একটা বিশেষ্য (জিনিসের নাম), আর \'যথেষ্ট\' বোঝাতে **enough** বিশেষ্যের আগে বসে। যেমন: We have enough food.'),
        q('mcq', 2, 'adv.degree_too_enough', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['The soup is too much salty.', 'The soup is too salty.', 'The soup is salty too much.'], answer: 1, whyWrong: ['বিশেষণের আগে শুধু too।', null, 'শব্দক্রম ভুল।'] }, 'salty একটা বিশেষণ, আর \'বড্ড বেশি\' বোঝাতে তার আগে শুধু **too** বসে, much লাগে না। যেমন: The bag is too heavy.'),
        q('mcq', 3, 'adv.degree_too_enough', { prompt: { en: 'He is too tired to walk.', bn: 'বাক্যটির মানে কী?' }, options: ['সে ক্লান্ত, কিন্তু হাঁটতে পারবে।', 'সে এত ক্লান্ত যে হাঁটতে পারবে না।', 'সে হাঁটতে হাঁটতে ক্লান্ত।'], answer: 1, whyWrong: ['too মানে পারবে না।', null, 'too … to-র মানে নয়।'] }, 'too … to = এত … যে পারে না।'),
        q('mcq', 3, 'adv.degree_too_enough', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I very like mangoes.', 'I like mangoes very much.', 'I like very mangoes.'], answer: 1, whyWrong: ['very ক্রিয়ার আগে বসে না।', null, 'very বিশেষ্যের আগে নয়।'] }, 'like ক্রিয়াকে জোর দিতে very একা চলে না; **very much** বসে, সাধারণত কর্ম mangoes-এর পরে। যেমন: I love my village very much.'),
        q('fill', 1, 'adv.degree_too_enough', { prompt: { en: 'She is old ___ to vote.', bn: '"সে ভোট দেওয়ার মতো বড় হয়েছে।"' }, accept: ['enough'] }, 'ভোট দেওয়ার মতো যথেষ্ট বয়স, আর **enough** বিশেষণ old-এর পরে বসে। যেমন: He is strong enough to carry it.'),
        q('fill', 2, 'adv.degree_too_enough', { prompt: { en: 'There were ___ many people at the station.', bn: '"স্টেশনে বড্ড বেশি লোক ছিল।"' }, accept: ['too'] }, '\'বড্ড বেশি\' লোক বোঝাতে many-র আগে **too** বসে; people গোনা যায় বলে many। যেমন: There are too many cars here.'),
        q('error', 2, 'adv.degree_too_enough', { prompt: TAP, segments: ['The room is', 'enough big', 'for ten people.'], wrong: 1, fix: 'big enough' }, '**enough** বিশেষণের পরে বসে, তাই enough big নয়, **big enough**। যেমন: This shirt is long enough.'),
        q('error', 3, 'adv.degree_too_enough', { prompt: TAP, segments: ['The water is', 'too much cold', 'for a bath.'], wrong: 1, fix: 'too cold' }, 'cold একটা বিশেষণ, তার আগে শুধু **too** বসে; too much বসে জল বা টাকার মতো বিশেষ্যের আগে। যেমন: The tea is too sweet.'),
        q('correct', 2, 'adv.degree_too_enough', { prompt: { en: 'He is enough tall to reach the shelf.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He is tall enough to reach the shelf.'] }, '**enough** বিশেষণ tall-এর পরে বসবে: tall enough, তারপর to reach। যেমন: She is old enough to drive.'),
        q('translate', 2, 'adv.degree_too_enough', { prompt: { bn: 'চা-টা খাওয়ার পক্ষে বেশি গরম।' }, accept: ['The tea is too hot to drink.'] }, '\'খাওয়ার পক্ষে বেশি গরম\' মানে গরমের জন্য খাওয়া যাচ্ছে না, তাই **too** hot **to** drink। যেমন: This bag is too heavy to carry.'),
        q('translate', 3, 'adv.degree_too_enough', { prompt: { bn: 'আমার কাছে যথেষ্ট টাকা নেই।' }, accept: ['I do not have enough money.', 'I have not got enough money.'] }, 'money বিশেষ্য, তাই \'যথেষ্ট\' বোঝানো **enough** তার আগে বসে, আর \'নেই\' বোঝাতে not। যেমন: We do not have enough time.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Confusing pairs', bn: 'বিভ্রান্তিকর জোড়া: hard / hardly, late / lately' },
      minutes: 12,
      concepts: ['adv.confusing_pairs'],
      learn: 'কিছু শব্দে -ly যোগ করলে মানে পুরো বদলে যায়: **hard** (পরিশ্রম করে) / **hardly** (প্রায় না), **late** (দেরিতে) / **lately** (সম্প্রতি), **near** (কাছে) / **nearly** (প্রায়), **high** (উঁচুতে) / **highly** (অত্যন্ত)। এই পাঠে এই জোড়াগুলো আর hardly-র বিশেষ নিয়ম।',
      why: '"He hardly works" মানে "সে প্রায় কাজই করে না" — পরিশ্রমী বলতে চাইলে উল্টো মানে হয়ে যায়! **"I hardly don\'t know", "hardly never"** — এই ভুলগুলো error spotting-এর প্রিয়। প্রশংসাপত্রে "highly qualified" ঠিক, "high qualified" ভুল।',
      concept: `বাংলায় "কঠিন পরিশ্রম" আর "কদাচিৎ" — দুটো সম্পূর্ণ আলাদা শব্দ। ইংরেজিতে **hard** আর **hardly** দেখতে কাছাকাছি, কিন্তু মানে আলাদা।

hardly = **"প্রায় না"** — অর্থাৎ নিজেই না-বাচক। তাই এর সঙ্গে আর not বসে না, যেমন never-এর সঙ্গে বসে না।

"I can **hardly** hear you" = "তোমার কথা আমি প্রায় শুনতেই পাচ্ছি না।"`,
      explain: `**জোড়াগুলো:**

| শব্দ | মানে | উদাহরণ |
|---|---|---|
| hard | কঠোরভাবে, পরিশ্রম করে | He works **hard**. |
| **hardly** | প্রায় না | He **hardly** works. (প্রায় কাজই করে না) |
| late | দেরিতে | She came **late**. |
| **lately** | সম্প্রতি | I haven\'t seen her **lately**. |
| near | কাছে | They live **near**. |
| **nearly** | প্রায় | It\'s **nearly** ten o\'clock. |
| high | উঁচুতে | The bird flew **high**. |
| **highly** | অত্যন্ত (প্রশংসায়) | a **highly** qualified teacher |
| short | হঠাৎ থেমে | He stopped **short**. |
| **shortly** | শীঘ্রই | The train will arrive **shortly**. |

**hardly-র নিয়ম:**
- নিজেই না-বাচক: ✗ I **don't hardly** know him → ✓ I **hardly know** him.
- **hardly ever** = প্রায় কখনো না: She **hardly ever** smiles. (✗ hardly never)
- **hardly any** = প্রায় কোনো … না: There is **hardly any** water. (✗ hardly no)
- অবস্থান frequency শব্দের মতো: মূল ক্রিয়ার আগে, be / সহায়কের পরে — I can **hardly** believe it।

**nearly vs almost:** দুটোই "প্রায়" — I **nearly / almost** missed the bus।

**কৌশল:** -ly যুক্ত শব্দটা দেখলে আগে মানে যাচাই করো — পরিশ্রম বোঝালে hard, "প্রায় না" বোঝালে hardly। বাক্যে আগে থেকেই not, no বা never থাকলে hardly-র সঙ্গে সেটা বাদ দাও।

**অনুবাদের সময়:** "সম্প্রতি / ইদানীং" = lately (বা recently), "প্রায়" = nearly / almost, "অত্যন্ত প্রশংসিত / যোগ্য" = highly praised / qualified। এই বাংলা শব্দগুলো চিনে রাখলে ভুল জোড়া বাছবে না।`,
      rules: [
        { formula: 'hard = with effort · hardly = almost not', note: 'hard মানে পরিশ্রম করে; hardly মানে প্রায় না।' },
        { formula: 'hardly + positive verb (no not / never / no)', note: 'hardly নিজেই না-বাচক — hardly ever, hardly any।' },
        { formula: 'late / lately · near / nearly · high / highly', note: 'দেরিতে / সম্প্রতি, কাছে / প্রায়, উঁচুতে / অত্যন্ত।' },
      ],
      examples: [
        ex('সে খুব পরিশ্রম করে।', 'She works very hard.', 'hard = পরিশ্রম করে।'),
        ex('সে প্রায় কাজই করে না।', 'She hardly works.', 'hardly = প্রায় না।'),
        ex('ইদানীং আমি তাকে দেখিনি।', 'I haven\'t seen him lately.', 'lately = সম্প্রতি।'),
        ex('প্রায় দশটা বাজে।', 'It is nearly ten o\'clock.', 'nearly = প্রায়।'),
        ex('তিনি একজন অত্যন্ত যোগ্য শিক্ষক।', 'He is a highly qualified teacher.', 'highly = অত্যন্ত।'),
        ex('ট্যাঙ্কে প্রায় জলই নেই।', 'There is hardly any water in the tank.', 'hardly any — no নয়।'),
      ],
      translate: [
        { bn: 'আমি তাকে প্রায় চিনিই না।', en: 'I hardly know him.', note: 'hardly — not লাগবে না।' },
        { bn: 'ট্রেনটা শীঘ্রই আসবে।', en: 'The train will arrive shortly.', note: 'shortly = শীঘ্রই।' },
        { bn: 'সে প্রায় কখনো হাসে না।', en: 'She hardly ever smiles.' },
        { bn: 'আমি প্রায় বাসটা মিস করেছিলাম।', en: 'I nearly missed the bus.' },
      ],
      rightWrong: [
        { wrong: 'I don\'t hardly know him.', right: 'I hardly know him.', why: 'hardly নিজেই না-বাচক।' },
        { wrong: 'She hardly never comes here.', right: 'She hardly ever comes here.', why: 'hardly ever = প্রায় কখনো না।' },
        { wrong: 'He is a high respected officer.', right: 'He is a highly respected officer.', why: 'অত্যন্ত — highly।' },
      ],
      mistakes: [
        { title: 'পরিশ্রম বোঝাতে hardly', body: '**"He works hardly to pass"** মানে দাঁড়ায় "পাশ করতে সে প্রায় কিছুই করে না"। পরিশ্রম বোঝাতে **hard**: He works hard to pass.' },
        { title: 'hardly-র সঙ্গে আরেকটা না', body: '**hardly not, hardly never, hardly no** — দ্বিগুণ না-বাচক, ভুল। লেখো: **hardly, hardly ever, hardly any**।' },
      ],
      realLife: 'জীবনবৃত্তান্তে: **"I am highly motivated."** স্টেশনের ঘোষণায়: **"The train will arrive shortly."** ফোনে: **"I can hardly hear you. The network is poor."**',
      revision: [
        'hard = পরিশ্রম করে; hardly = প্রায় না।',
        'hardly-র সঙ্গে not / never / no নয় — hardly ever, hardly any।',
        'late = দেরিতে; lately = সম্প্রতি।',
        'near = কাছে; nearly = প্রায়; high = উঁচুতে; highly = অত্যন্ত।',
      ],
      items: [
        q('mcq', 1, 'adv.confusing_pairs', { prompt: { en: 'She studies ___ for the exam.', bn: '"পরীক্ষার জন্য সে পরিশ্রম করে পড়ে।"' }, options: ['hard', 'hardly', 'hardness'], answer: 0, whyWrong: [null, 'hardly মানে প্রায় না।', 'এটা বিশেষ্য।'] }, 'পরিশ্রম করে পড়া বোঝাতে **hard**; hardly মানে \'প্রায় পড়েই না\', যা উল্টো অর্থ। যেমন: He trains hard every day.'),
        q('mcq', 1, 'adv.confusing_pairs', { prompt: { en: 'It is ___ eight o\'clock.', bn: '"প্রায় আটটা বাজে।"' }, options: ['near', 'nearly', 'nearby'], answer: 1, whyWrong: ['near মানে কাছে।', null, 'nearby মানে কাছাকাছি জায়গায়।'] }, 'আটটা বাজতে অল্প বাকি, এই \'প্রায়\' অর্থে **nearly**; near মানে কাছে। যেমন: I have nearly finished.'),
        q('mcq', 2, 'adv.confusing_pairs', { prompt: { en: 'Have you met Rina ___?', bn: '"ইদানীং কি রিনার সঙ্গে দেখা হয়েছে?"' }, options: ['late', 'lately', 'later'], answer: 1, whyWrong: ['late মানে দেরিতে।', null, 'later মানে পরে।'] }, 'Have you met থাকায় সাম্প্রতিক সময়ের কথা, তাই \'ইদানীং\' অর্থে **lately**; late মানে দেরিতে। যেমন: I have been busy lately.'),
        q('mcq', 2, 'adv.confusing_pairs', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['She is a high qualified doctor.', 'She is a highly qualified doctor.', 'She is a height qualified doctor.'], answer: 1, whyWrong: ['অত্যন্ত — highly।', null, 'height বিশেষ্য।'] }, 'qualified কতটা, তা বোঝাতে **highly** (অত্যন্ত); high সাধারণত উচ্চতা বোঝায়। যেমন: He is a highly skilled worker.'),
        q('mcq', 3, 'adv.confusing_pairs', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I can\'t hardly hear you.', 'I can hardly hear you.', 'I can hardly not hear you.'], answer: 1, whyWrong: ['hardly-র সঙ্গে not নয়।', null, 'hardly-র সঙ্গে not নয়।'] }, '**hardly** নিজেই \'প্রায় না\' বোঝায়, তাই সঙ্গে not দিলে দু-বার \'না\' হয়ে যায়। যেমন: I can hardly see the road.'),
        q('mcq', 3, 'adv.confusing_pairs', { prompt: { bn: '"সে প্রায় কখনো ফোন করে না।" — কোনটি ঠিক?' }, options: ['He hardly never calls.', 'He hardly ever calls.', 'He never hardly calls.'], answer: 1, whyWrong: ['hardly never — দ্বিগুণ না।', null, 'দ্বিগুণ না-বাচক।'] }, '\'প্রায় কখনো না\' বোঝাতে **hardly ever**; hardly-তেই \'না\' আছে, তাই never বসে না। যেমন: We hardly ever go out.'),
        q('fill', 1, 'adv.confusing_pairs', { prompt: { en: 'The train will arrive ___.', bn: '"ট্রেনটা শীঘ্রই আসবে।" — short না shortly?' }, accept: ['shortly'], options: ['shortly', 'short'] }, '\'শীঘ্রই\' মানে **shortly**; short মানে ছোট বা খাটো, সময় \'শিগগির\' বোঝায় না। যেমন: The doctor will come shortly.'),
        q('fill', 2, 'adv.confusing_pairs', { prompt: { en: 'There is ___ any sugar left.', bn: '"প্রায় চিনিই বাকি নেই।"' }, accept: ['hardly', 'scarcely'] }, '**hardly any** মানে \'প্রায় কিছুই না\'; বাক্যে not নেই, hardly-ই না-এর ভাব আনছে। যেমন: There is hardly any time.'),
        q('error', 2, 'adv.confusing_pairs', { prompt: TAP, segments: ['I', 'don\'t hardly know', 'his name.'], wrong: 1, fix: 'hardly know' }, '**hardly** নিজেই না-বাচক, তাই আগে don\'t বসালে দু-বার \'না\' হয়; ঠিক হলো I hardly know। যেমন: She hardly speaks.'),
        q('error', 3, 'adv.confusing_pairs', { prompt: TAP, segments: ['The farmers', 'worked hardly', 'in the sun all day.'], wrong: 1, fix: 'worked hard' }, 'রোদে খেটে কাজ করা বোঝাতে **hard**; worked hardly বললে ভাব হয় প্রায় কাজই করেনি। যেমন: The players practised hard.'),
        q('correct', 2, 'adv.confusing_pairs', { prompt: { en: 'She hardly never comes here.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She hardly ever comes here.', 'She never comes here.', 'She rarely comes here.'] }, 'hardly আর never দুটোই না-বাচক, একসঙ্গে বসে না; \'প্রায় কখনো না\' হলো **hardly ever**। যেমন: He hardly ever reads.'),
        q('translate', 2, 'adv.confusing_pairs', { prompt: { bn: 'আমি তাকে প্রায় চিনিই না।' }, accept: ['I hardly know him.', 'I hardly know her.', 'I barely know him.', 'I barely know her.'] }, '\'প্রায় চিনিই না\' মানে **hardly** know (বা barely); এর মধ্যেই \'না\' আছে, তাই don\'t দিও না। যেমন: I hardly remember it.'),
        q('translate', 3, 'adv.confusing_pairs', { prompt: { bn: 'আমি প্রায় বাসটা মিস করেছিলাম।' }, accept: ['I nearly missed the bus.', 'I almost missed the bus.'] }, 'বাস প্রায় ফস্কে যাচ্ছিল কিন্তু যায়নি, এই অর্থে **nearly** বা **almost**; hardly নয়। যেমন: He almost fell down.'),
      ],
    }),
  ],
};
