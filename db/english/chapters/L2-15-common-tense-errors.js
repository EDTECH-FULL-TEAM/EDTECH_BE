'use strict';

/**
 * L2-15 Common Tense Errors. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: helping verb + wrong verb form, wrong tense with time words (since / for / ago / if / stative -ing),
 * tense consistency inside a passage, and a mixed correction drill in exam style. Revision chapter for Level 2.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-15-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-15',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Level 2-এর শেষ অধ্যায় — পরীক্ষায় যে tense-ভুলগুলো সবচেয়ে বেশি আসে, সেগুলো এক জায়গায়: সাহায্যকারী ক্রিয়ার পরে ভুল রূপ, সময়ের শব্দের সঙ্গে ভুল tense, একটা লেখার মধ্যে হঠাৎ tense বদলে যাওয়া, আর শেষে পরীক্ষার ধাঁচে মিশ্র সংশোধন অনুশীলন।',
    en: 'The tense errors examiners love: wrong verb forms after helping verbs, wrong tenses with time words, tense shifts in a passage, and a mixed drill.',
  },
  prerequisites: ['L2-14'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Helping verb with the wrong verb form', bn: 'সাহায্যকারী ক্রিয়ার পরে ভুল রূপ' },
      minutes: 12,
      concepts: ['tense.aux_form_errors'],
      learn: 'সাহায্যকারী ক্রিয়াই ঠিক করে দেয় পরের ক্রিয়ার রূপ। পাঁচ জোড়া মুখস্থ রাখো: **do / does / did → V1**; **will / shall / can / must / may → V1**; **have / has / had → V3**; **am / is / are / was / were → V-ing** (বা passive-এ V3); **been → V-ing** (বা V3)। ভুল জোড় — did went, has wrote, will goes, is go — error spotting-এর সবচেয়ে সহজ নম্বর।',
      why: 'WBCS, Police SI, Clerkship — প্রায় সব error spotting প্রশ্নে অন্তত একটা এই ধরনের ভুল থাকে। এগুলো ধরার জন্য অর্থ বোঝারও দরকার নেই — শুধু সাহায্যকারী আর তার ঠিক পরের ক্রিয়াটা মিলিয়ে দেখো। দশ সেকেন্ডে নম্বর।',
      concept: `বাংলায় ক্রিয়ার একটাই রূপ বদলায় — "গেলাম / যাইনি / গেছি"।

ইংরেজিতে সাহায্যকারী আর মূল ক্রিয়া জোড়ায় কাজ করে — আর কাল / s **একবারই** বসে:
- did **go** (did-এ অতীত, go-তে নয়)
- does **go** (does-এ s, go-তে নয়)
- has **gone** (has-এর পরে V3)
- will **go** (will-এর পরে V1)
- is **going** (is-এর পরে -ing)`,
      explain: `**পাঁচ জোড়া:**

| সাহায্যকারী | পরে | ✓ ঠিক | ✗ ভুল |
|---|---|---|---|
| do / does / did | V1 | did **go**, does **know** | did went, does knows |
| will / shall / can / could / must / may / should | V1 | will **come**, can **swim**, must **go** | will comes, can swam, must to go |
| have / has / had | V3 | has **written**, had **gone** | has wrote, had went |
| am / is / are / was / were | V-ing | is **going**, were **playing** | is go, were play |
| been (have been / had been / will have been) | V-ing | has been **waiting** | has been wait |

**জরুরি V2 / V3 যেগুলো সবচেয়ে বেশি গোলমাল হয়:**

| V1 | V2 | V3 |
|---|---|---|
| go | went | **gone** |
| write | wrote | **written** |
| eat | ate | **eaten** |
| take | took | **taken** |
| see | saw | **seen** |
| begin | began | **begun** |
| drink | drank | **drunk** |
| break | broke | **broken** |
| come | came | **come** |
| run | ran | **run** |

**দু'বার কাল / s:** did + went (অতীত দু'বার), does + goes (s দু'বার) — সবসময় ভুল।

**modal + to:** must, can, should, will-এর পরে to নেই: ✗ must to go → ✓ must go। (ব্যতিক্রম: ought to, have to, used to)

**কৌশল:** error spotting-এ প্রথমে সব সাহায্যকারী (do, did, has, had, will, is, was, been) গোল করো। তারপর প্রতিটার ঠিক পরের ক্রিয়া টেবিলের সঙ্গে মেলাও।

**অনুবাদের সময়:** ইংরেজি বাক্য লেখার পরে শেষবার পড়ো শুধু সাহায্যকারী আর পরের ক্রিয়ার জোড়া দেখে — এই অভ্যাসেই অর্ধেক ভুল ধরা পড়ে।

**পরীক্ষার ফাঁদ:** সাহায্যকারী আর ক্রিয়ার মাঝে অন্য শব্দ থাকলে চোখ এড়িয়ে যায় — Did your elder brother who works in Asansol **came** yesterday? — did থেকে ক্রিয়া পর্যন্ত গুনে দেখো।`,
      rules: [
        { formula: 'do / did / will / can / must + V1 · have / has / had + V3', note: 'do, did, modal-এর পরে V1; have-এর পরে V3।' },
        { formula: 'be + V-ing · been + V-ing', note: 'be আর been-এর পরে -ing (চলমান অর্থে)।' },
      ],
      examples: [
        ex('তুমি কি কাল ওকে দেখেছিলে?', 'Did you see him yesterday?', 'did + V1 — এই নিয়ম।'),
        ex('সে চিঠিটা লিখে ফেলেছে।', 'She has written the letter.', 'has + V3 — এই নিয়ম।'),
        ex('তোমাকে এখনই যেতে হবে।', 'You must go now.', 'must + V1, to নেই।'),
        ex('তারা মাঠে খেলছিল।', 'They were playing in the field.', 'were + -ing — এই নিয়ম।'),
        ex('আমি দু\'ঘণ্টা ধরে অপেক্ষা করছি।', 'I have been waiting for two hours.', 'been + -ing — এই নিয়ম।'),
        ex('বাচ্চাটা পুরো দুধটা খেয়ে ফেলেছে।', 'The baby has drunk all the milk.', 'drink — drunk — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'তুমি কি কাল ওকে দেখেছিলে?', en: 'Did you see him yesterday?', note: 'did + V1 — এই নিয়ম।' },
        { bn: 'বাচ্চাটা পুরো দুধটা খেয়ে ফেলেছে।', en: 'The baby has drunk all the milk.', note: 'has + V3 — এই নিয়ম।' },
        { bn: 'তোমাকে এখনই যেতে হবে।', en: 'You must go now.' },
        { bn: 'খেলা শুরু হয়ে গেছে।', en: 'The match has begun.' },
      ],
      rightWrong: [
        { wrong: 'Did your brother came yesterday?', right: 'Did your brother come yesterday?', why: 'did + V1 — এই নিয়ম।' },
        { wrong: 'The match has began.', right: 'The match has begun.', why: 'has + V3 (begun) — এই নিয়ম।' },
        { wrong: 'You must to go now.', right: 'You must go now.', why: 'must-এর পরে to নেই।' },
      ],
      mistakes: [
        { title: 'V2 আর V3 গুলিয়ে ফেলা', body: '**has began, had drank, have ran** — V2 বসেছে। have-এর পরে V3: **has begun, had drunk, have run**। আবার একা অতীতে V3 নয়: **I seen** ✗ → **I saw**।' },
        { title: 'মাঝে শব্দ থাকলে নিয়ম ভুলে যাওয়া', body: '**Does the man who lives next door works here?** — does আর works-এর মাঝে লম্বা অংশ। তবুও does + V1: **work**।' },
      ],
      realLife: 'পরীক্ষার হলে: error spotting-এর প্রতিটা বাক্যে সাহায্যকারী খুঁজে তার পরের ক্রিয়ায় চোখ রাখো — did / will-এর পরে V1, has / had-এর পরে V3, is / was / been-এর পরে -ing।',
      revision: [
        'do / did / modal → V1 — এই নিয়ম।',
        'have / has / had → V3 — এই নিয়ম।',
        'am / is / was / been → -ing — এই নিয়ম।',
        'কাল আর s একবারই বসে।',
      ],
      items: [
        q('mcq', 1, 'tense.aux_form_errors', { prompt: { en: 'The match has ___.', bn: 'ঠিক রূপ বাছো (begin)।' }, options: ['began', 'begun', 'begin'], answer: 1, whyWrong: ['has-এর পরে V3।', null, 'has-এর পরে V3।'] }, '**has**-এর পরে V3 (ক্রিয়ার তৃতীয় রূপ) বসে: begin → began → **begun**। began শুধু সাধারণ অতীতে। যেমন: The bell has rung.'),
        q('mcq', 1, 'tense.aux_form_errors', { prompt: { en: 'You must ___ now.', bn: 'ঠিক রূপ বাছো।' }, options: ['to go', 'go', 'going'], answer: 1, whyWrong: ['must-এর পরে to নেই।', null, 'must-এর পরে V1।'] }, '**must**-এর ঠিক পরে ক্রিয়ার মূল রূপ বসে, to বা -ing ছাড়া: **must go**। যেমন: You must wear a helmet.'),
        q('mcq', 2, 'tense.aux_form_errors', { prompt: { en: 'The baby has ___ all the milk.', bn: 'ঠিক রূপ বাছো (drink)।' }, options: ['drank', 'drunk', 'drinked'], answer: 1, whyWrong: ['drank হল V2।', null, 'drink অনিয়মিত।'] }, '**has** আছে, তাই V3 (তৃতীয় রূপ): drink → drank → **drunk**। যেমন: He has sung that song.'),
        q('mcq', 2, 'tense.aux_form_errors', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Does the man who lives next door works here?', 'Does the man who lives next door work here?', 'Do the man who lives next door work here?'], answer: 1, whyWrong: ['does-এর পরে V1।', null, 'man একবচন — does।'] }, 'প্রশ্নের শুরুতে **Does** আছে, তাই আসল ক্রিয়া মূল রূপে: **work**। মাঝের who lives next door শুধু লোকটার পরিচয়। যেমন: Does the girl who sits here sing?'),
        q('mcq', 3, 'tense.aux_form_errors', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['They have run five kilometres.', 'She had went home early.', 'We were waiting outside.'], answer: 1, whyWrong: ['run — run, ঠিক।', null, 'were + -ing ঠিক।'] }, '**had**-এর পরে V3 লাগে, went হলো সাধারণ অতীত। তাই had **gone** হবে। যেমন: He had gone before noon.'),
        q('mcq', 3, 'tense.aux_form_errors', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['He has been studying since morning.', 'I have been wait for an hour.', 'They had been playing all day.'], answer: 1, whyWrong: ['ঠিক আছে।', null, 'ঠিক আছে।'] }, '**have been**-এর পরে চলমান কাজে ক্রিয়ায় -ing লাগে, তাই been wait ভুল, হবে been **waiting**। যেমন: She has been reading since lunch.'),
        q('fill', 1, 'tense.aux_form_errors', { prompt: { en: 'Did you ___ him yesterday? (see)', bn: '"তুমি কি কাল ওকে দেখেছিলে?"' }, accept: ['see', 'meet'] }, '**Did** নিজেই অতীত বোঝাচ্ছে, তাই তার প্রশ্নে ক্রিয়া মূল রূপে: **see**, saw নয়। যেমন: Did she call you?'),
        q('fill', 2, 'tense.aux_form_errors', { prompt: { en: 'She has ___ the letter. (write)', bn: '"সে চিঠিটা লিখে ফেলেছে।"' }, accept: ['written'] }, '**has**-এর পরে V3 (তৃতীয় রূপ): write → wrote → **written**। যেমন: He has taken the medicine.'),
        q('error', 2, 'tense.aux_form_errors', { prompt: TAP, segments: ['Did your elder brother', 'came', 'home yesterday?'], wrong: 1, fix: 'come' }, 'প্রশ্নে **Did** আগে থেকেই অতীত দেখাচ্ছে, তাই came নয়, মূল রূপ **come**। যেমন: Did your friend bring the book?'),
        q('error', 3, 'tense.aux_form_errors', { prompt: TAP, segments: ['The thieves', 'had broke', 'the lock before midnight.'], wrong: 1, fix: 'had broken' }, '**had**-এর পরে V3 বসে; broke হলো সাধারণ অতীত, V3 হলো **broken**। যেমন: Someone had stolen the bike.'),
        q('correct', 2, 'tense.aux_form_errors', { prompt: { en: 'You must to go now.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['You must go now.', 'You have to go now.'] }, '**must**-এর পরে কখনও to বসে না: You must **go**। to চাইলে have to লাগে। যেমন: You must finish it today.'),
        q('translate', 2, 'tense.aux_form_errors', { prompt: { bn: 'খেলা শুরু হয়ে গেছে।' }, accept: ['The match has begun.', 'The match has started.', 'The game has begun.', 'The game has started.', 'The match has already started.'] }, '"শুরু হয়ে গেছে" মানে কাজ ঘটে গেছে, তার ফল এখন আছে: **has** + V3 (begun/started)। যেমন: The rain has stopped.'),
        q('translate', 3, 'tense.aux_form_errors', { prompt: { bn: 'বাচ্চাটা পুরো দুধটা খেয়ে ফেলেছে।' }, accept: ['The baby has drunk all the milk.', 'The child has drunk all the milk.', 'The baby has finished all the milk.', 'The child has finished all the milk.'] }, '"খেয়ে ফেলেছে" মানে **has** + V3; দুধ খাওয়ায় সাধারণত drink: drunk, ate নয়। যেমন: The cat has drunk the water.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Wrong tense with time words', bn: 'সময়ের শব্দের সঙ্গে ভুল tense' },
      minutes: 12,
      concepts: ['tense.time_word_errors'],
      learn: 'পাঁচটা চেনা ভুল: (১) **since / for + present** — I live here since 2015 ✗ → have lived; (২) **ago / yesterday / in 2019 + present perfect** — I have met him yesterday ✗ → met; (৩) **stative verb + -ing** — I am knowing ✗ → know; (৪) **if / when / until + will** — If it will rain ✗ → rains; (৫) **since + দৈর্ঘ্য** — since two years ✗ → for two years।',
      why: 'এই পাঁচটা ভুল পরীক্ষকের সবচেয়ে প্রিয় — কারণ বাংলাভাষী ছাত্রছাত্রীরা প্রায় সবাই এগুলো করে। প্রতিটার পেছনে একটা বাংলা অভ্যাস আছে ("থাকি", "দেখেছি", "চিনছি", "হলে")। পাঁচটা এক জায়গায় মুখস্থ করলে sentence improvement আর error spotting-এর বড় অংশ নিশ্চিত।',
      concept: `পাঁচটা বাংলা অভ্যাস → পাঁচটা ইংরেজি ভুল:
- "২০১৫ **থেকে** এখানে **থাকি**" → I live … since ✗ → **have lived**
- "কাল ওকে **দেখেছি**" → have seen … yesterday ✗ → **saw**
- "ওকে **চিনছি**" → am knowing ✗ → **know**
- "বৃষ্টি **হলে**" → if it will rain ✗ → **rains**
- "দু'বছর **থেকে**" → since two years ✗ → **for** two years`,
      explain: `**পাঁচ ভুল — পাঁচ সংশোধন:**

| ভুল | কেন ভুল | ঠিক |
|---|---|---|
| I **live** here since 2015. | since + এখনো চলছে → perfect | I **have lived** here since 2015. |
| I **have met** him yesterday. | yesterday → নির্দিষ্ট অতীত | I **met** him yesterday. |
| I **am knowing** the answer. | know — stative | I **know** the answer. |
| If it **will rain**, we will stay in. | if-এর পরে will নয় | If it **rains**, we will stay in. |
| I have lived here **since** two years. | দৈর্ঘ্য → for | I have lived here **for** two years. |

**আরও তিনটে চেনা ভুল:**

| ভুল | ঠিক |
|---|---|
| When **have** you **come**? | When **did** you **come**? (When — past) |
| I **am waiting** since morning. | I **have been waiting** since morning. |
| By the time he came, the train **left**. | …, the train **had left**. (by the time — had) |

**সংকেত → নিষেধ:**
- yesterday, ago, last, in 2019, When …? → **present perfect নিষেধ**
- since, for (এখনো চলছে) → **present / present continuous নিষেধ**
- if, when, unless, until, as soon as (ভবিষ্যৎ) → **will নিষেধ**
- know, like, want, own, belong → **-ing নিষেধ**

**কৌশল:** বাক্যে সময়ের শব্দ বা if / when দেখলেই উপরের নিষেধ তালিকা মনে করো। নিষিদ্ধ রূপ দেখলেই সেটা error।

**অনুবাদের সময়:** "থেকে / ধরে" দেখলে perfect; "কাল / গত / আগে" দেখলে V2; "-লে" দেখলে present; "চেনা / জানা / চাওয়া" দেখলে -ing নয়।

**মনে রাখার উপায়:** প্রতিটা সময়ের শব্দের একটা "বন্ধু" tense আছে — since আর for-এর বন্ধু perfect, ago আর yesterday-এর বন্ধু সাধারণ অতীত, if আর when-এর বন্ধু সাধারণ বর্তমান। বাক্যে বন্ধু ছাড়া অন্য কেউ বসে থাকলেই সেটা ভুল।

**পরীক্ষার ফাঁদ:** sentence improvement-এ চারটে বিকল্পের মধ্যে দুটো আংশিক ঠিক থাকে — যেমন "has lived since two years" (tense ঠিক, since ভুল)। দুটো ভুলই ধরা আছে এমন বিকল্প বাছো: "has lived for two years"।`,
      rules: [
        { formula: 'since / for (still true) → have + V3 · ago / yesterday → V2', note: 'since / for — perfect; ago / yesterday — V2 — এই নিয়ম।' },
        { formula: 'if / when (future) → present · stative → no -ing', note: 'if / when-এর পরে will নয়; stative-এ -ing নয়।' },
      ],
      examples: [
        ex('আমি ২০১৫ থেকে এখানে থাকি।', 'I have lived here since 2015.', 'since — perfect — এই নিয়ম।'),
        ex('আমি কাল ওর সঙ্গে দেখা করেছি।', 'I met him yesterday.', 'yesterday — V2 — এই নিয়ম।'),
        ex('আমি উত্তরটা জানি।', 'I know the answer.', 'stative — এই নিয়ম।'),
        ex('বৃষ্টি হলে আমরা ঘরেই থাকব।', 'If it rains, we will stay in.', 'if + present — এই নিয়ম।'),
        ex('আমি দু\'বছর ধরে এখানে আছি।', 'I have lived here for two years.', 'দৈর্ঘ্য — for।'),
        ex('তুমি কবে এলে?', 'When did you come?', 'When — past — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'আমি সকাল থেকে অপেক্ষা করছি।', en: 'I have been waiting since morning.', note: 'থেকে — perfect continuous।' },
        { bn: 'বৃষ্টি হলে আমরা ঘরেই থাকব।', en: 'If it rains, we will stay in.', note: 'হলে — if + present।' },
        { bn: 'আমি ওকে চিনি না।', en: 'I do not know him.' },
        { bn: 'আমি দু\'বছর ধরে এখানে আছি।', en: 'I have been here for two years.' },
      ],
      rightWrong: [
        { wrong: 'I have lived here since two years.', right: 'I have lived here for two years.', why: 'দৈর্ঘ্য — for।' },
        { wrong: 'When have you come?', right: 'When did you come?', why: 'When — past indefinite — এই নিয়ম।' },
        { wrong: 'I am waiting since morning.', right: 'I have been waiting since morning.', why: 'since — perfect continuous — এই নিয়ম।' },
      ],
      mistakes: [
        { title: 'একটা ভুল ঠিক করে আরেকটা রেখে দেওয়া', body: '**I am living here since two years** — দুটো ভুল: tense আর since। ঠিক: **I have been living here for two years.** sentence improvement-এ সব ভুল একসঙ্গে ঠিক হয়েছে এমন বিকল্প বাছো।' },
        { title: 'সময়ের শব্দ বাক্যের শেষে থাকলে চোখ এড়ানো', body: '**I have finished the work an hour ago** — ago শেষে, তাই নজরে আসে না। ক্রিয়া দেখার পরে বাক্যের শেষটাও পড়ো: **I finished the work an hour ago.**' },
      ],
      realLife: 'নিজের লেখা মিলিয়ে নেওয়ার তালিকা: since / for থাকলে perfect? ago / yesterday থাকলে V2? if / when-এর পরে will নেই তো? know / want / like-এ -ing নেই তো?',
      revision: [
        'since / for — perfect; ago / yesterday — V2 — এই নিয়ম।',
        'When …? — past indefinite — এই নিয়ম।',
        'if / when / until-এর পরে will নয়।',
        'stative-এ -ing নয়; দৈর্ঘ্যে for।',
      ],
      items: [
        q('mcq', 1, 'tense.time_word_errors', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I live here since 2015.', 'I have lived here since 2015.', 'I am living here since 2015.'], answer: 1, whyWrong: ['since — perfect — এই নিয়ম।', null, 'since — perfect — এই নিয়ম।'] }, '**since 2015** মানে তখন থেকে এখনও চলছে, তাই **have lived**; শুধু live বা am living চলে না। যেমন: She has worked here since June.'),
        q('mcq', 1, 'tense.time_word_errors', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I have met him yesterday.', 'I met him yesterday.', 'I had met him yesterday.'], answer: 1, whyWrong: ['yesterday — present perfect নয়।', null, 'তুলনার অতীত কাজ নেই।'] }, '**yesterday** শেষ হয়ে যাওয়া নির্দিষ্ট সময়, তার সঙ্গে have met বসে না: **met**। যেমন: He sent the mail yesterday.'),
        q('mcq', 2, 'tense.time_word_errors', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I have lived here since two years.', 'I have lived here for two years.', 'I live here for two years.'], answer: 1, whyWrong: ['দৈর্ঘ্য — for।', null, 'for — perfect — এই নিয়ম।'] }, '**two years** সময়ের দৈর্ঘ্য, তাই **for**; আর এখনও থাকছ বলে **have lived**। বাংলার "থেকে" দেখে since বসিয়ো না। যেমন: I have known her for a month.'),
        q('mcq', 2, 'tense.time_word_errors', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['If it will rain, we will stay in.', 'If it rains, we will stay in.', 'If it rained, we will stay in.'], answer: 1, whyWrong: ['if-এর পরে will নয়।', null, 'tense মেলে না।'] }, '**If**-এর অংশে ভবিষ্যৎ হলেও সাধারণত will বসে না: it **rains**; অন্য অংশে will। যেমন: If he calls, I will answer.'),
        q('mcq', 3, 'tense.time_word_errors', { prompt: { en: 'I am living here since two years.', bn: 'সবচেয়ে ভালো সংশোধন কোনটি?' }, options: ['I have been living here since two years.', 'I am living here for two years.', 'I have been living here for two years.'], answer: 2, whyWrong: ['since এখনো ভুল।', 'tense এখনো ভুল।', null] }, 'দুটো ভুল একসঙ্গে: এখনও চলছে বলে **have been living**, আর two years দৈর্ঘ্য বলে **for**। যেমন: She has been teaching for five years.'),
        q('mcq', 3, 'tense.time_word_errors', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['By the time he came, the train left.', 'By the time he came, the train had left.', 'By the time he had come, the train has left.'], answer: 1, whyWrong: ['by the time — had লাগবে।', null, 'had আর has দুটোই ভুল জায়গায়।'] }, 'সে আসার আগেই ট্রেন ছেড়েছে; আগের ঘটনায় **had left**, পরেরটায় V2 (came)। যেমন: By the time I came, the shop had closed.'),
        q('fill', 1, 'tense.time_word_errors', { prompt: { en: 'I have been waiting ___ morning.', bn: '"সকাল থেকে"' }, accept: ['since'] }, '**morning** শুরুর সময়টা বলছে, কতক্ষণ নয়। শুরুর বিন্দুর আগে **since**। যেমন: It has been raining since Monday.'),
        q('fill', 2, 'tense.time_word_errors', { prompt: { en: '___ did you come?', bn: '"তুমি কবে এলে?"' }, accept: ['When'] }, '**did you come** অতীতের প্রশ্ন, আর "কবে" জানতে চাওয়া হচ্ছে, তাই **When**। যেমন: When did the train leave?'),
        q('error', 2, 'tense.time_word_errors', { prompt: TAP, segments: ['I have finished', 'the work', 'an hour ago.'], wrong: 0, fix: 'I finished' }, '**an hour ago** শেষ হওয়া নির্দিষ্ট সময়, তার সঙ্গে have finished চলে না: **I finished**। যেমন: She phoned two minutes ago.'),
        q('error', 3, 'tense.time_word_errors', { prompt: TAP, segments: ['We will start the match', 'as soon as the umpire', 'will arrive.'], wrong: 2, fix: 'arrives' }, '**as soon as**-এর পরের অংশে will বসে না, present বসে। the umpire একজন, তাই **arrives**। যেমন: I will leave as soon as the rain stops.'),
        q('correct', 2, 'tense.time_word_errors', { prompt: { en: 'When have you come?', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['When did you come?'] }, '**When** নির্দিষ্ট সময় জানতে চায়, তার সঙ্গে সাধারণত have বসে না: When **did** you come? যেমন: When did you reach home?'),
        q('translate', 2, 'tense.time_word_errors', { prompt: { bn: 'আমি ওকে চিনি না।' }, accept: ['I do not know him.', 'I do not know her.'] }, '**know** (চেনা/জানা) একটা অবস্থা, তাই -ing নয়; না-বাচকে **do not know**। যেমন: I do not remember the number.'),
        q('translate', 3, 'tense.time_word_errors', { prompt: { bn: 'আমি সকাল থেকে অপেক্ষা করছি।' }, accept: ['I have been waiting since morning.', 'I have been waiting since the morning.'] }, '"সকাল থেকে করছি" মানে আগে শুরু, এখনও চলছে: **have been waiting** since। শুধু am waiting নয়। যেমন: He has been sleeping since noon.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Keeping the same tense in a passage', bn: 'একটি লেখায় tense ঠিক রাখা' },
      minutes: 12,
      concepts: ['tense.consistency'],
      learn: 'একটা গল্প, রিপোর্ট বা চিঠি যে কালে শুরু হয়, **কারণ ছাড়া মাঝপথে কাল বদলায় না**। অতীতের ঘটনা বললে পুরোটা অতীতে: Yesterday I **went** to the market. I **bought** vegetables and **came** back। "I went … I buy … I came" — মাঝে হঠাৎ বর্তমান — ভুল। কাল বদলাতে পারে **শুধু কারণ থাকলে** — যেমন চিরসত্য, এখনকার অবস্থা বা আরও আগের ঘটনা।',
      why: 'রচনা, চিঠি, রিপোর্ট, précis — লিখিত পরীক্ষায় tense-এর এই "লাফ" খুব চোখে পড়ে আর নম্বর কাটে। কথা বলার সময় বাংলায় আমরা অতীতের গল্পে মাঝে মাঝে বর্তমান ব্যবহার করি ("তারপর সে আসে, বলে…"), সেই অভ্যাস লেখায় চলে আসে। passage-ভিত্তিক error প্রশ্নেও এটা আসে।',
      concept: `বাংলায় গল্প বলার সময় কাল প্রায়ই লাফায়:
"কাল বাজারে **গেলাম**। দেখি একটা লোক **দাঁড়িয়ে আছে**। সে আমাকে **বলে**…"

ইংরেজি লেখায় পুরোটা এক কালে:
Yesterday I **went** to the market. I **saw** a man standing there. He **said** to me…

নিয়ম: যে কালে শুরু, সেই কালেই চলো — যদি না বদলানোর স্পষ্ট কারণ থাকে।`,
      explain: `**ভুল আর ঠিক — পাশাপাশি:**

✗ Yesterday I **went** to the market. I **buy** some fish and **come** back home.
✓ Yesterday I **went** to the market. I **bought** some fish and **came** back home.

✗ When I **reached** the station, the train **is** leaving.
✓ When I **reached** the station, the train **was** leaving.

**কখন কাল বদলানো ঠিক (কারণ আছে):**

| কারণ | উদাহরণ |
|---|---|
| চিরসত্য | The teacher **told** us that the earth **moves** round the sun. |
| এখনো সত্য | I **met** Rina yesterday. She **lives** in Salt Lake. |
| আরও আগের ঘটনা | I **met** Rina. We **had studied** together in school. |
| এখনকার মত / অনুভূতি | I **visited** Darjeeling last year. It **is** a beautiful place. |
| ভবিষ্যতের পরিকল্পনা | I **failed** last year, but I **will try** again. |

**চিঠি আর রিপোর্টে:**
- রিপোর্ট (ঘটনা) — অতীতে: The fire **broke** out at 2 a.m. Two fire engines **reached** the spot…
- আবেদন — বর্তমান ও ভবিষ্যতে: I **am** writing to apply… If selected, I **will** …
- নোটিস — বর্তমান / ভবিষ্যৎ: The office **will remain** closed on Monday.

**কৌশল:** লেখার পরে শুধু ক্রিয়াগুলোয় চোখ বোলাও — সবগুলো একই কালে আছে কিনা। কোনোটা আলাদা হলে প্রশ্ন করো — এর কি কোনো কারণ আছে (চিরসত্য, এখনো সত্য, আরও আগের)? কারণ না থাকলে বদলে দাও।

**অনুবাদের সময়:** বাংলা গল্পে "দেখি", "বলে", "আসে" জাতীয় বর্তমান রূপ থাকলেও ইংরেজিতে প্রসঙ্গ অতীত হলে সব V2-তে লেখো।

**পরীক্ষার ফাঁদ:** passage-এর একটা বাক্যে বর্তমান কাল থাকলে সেটা সবসময় ভুল নয় — চিরসত্য বা এখনো সত্য কিনা দেখে নাও, নইলে ঠিক বাক্যকে ভুল ধরে নম্বর হারাবে।`,
      rules: [
        { formula: 'past story → all verbs past (unless there is a reason)', note: 'অতীতের গল্পে সব ক্রিয়া অতীতে।' },
        { formula: 'reason to change: universal truth / still true now / earlier event', note: 'চিরসত্য, এখনো সত্য বা আরও আগের ঘটনায় কাল বদলানো চলে।' },
      ],
      examples: [
        ex('কাল বাজারে গেলাম, মাছ কিনলাম আর বাড়ি ফিরলাম।', 'Yesterday I went to the market, bought some fish and came back home.', 'পুরোটা অতীতে।'),
        ex('স্টেশনে পৌঁছে দেখি ট্রেন ছাড়ছে।', 'When I reached the station, the train was leaving.', 'অতীতের সঙ্গে was।'),
        ex('মাস্টারমশাই বললেন পৃথিবী সূর্যের চারদিকে ঘোরে।', 'The teacher told us that the earth moves round the sun.', 'চিরসত্য — বর্তমান।'),
        ex('কাল রিনার সঙ্গে দেখা হল। ও সল্টলেকে থাকে।', 'I met Rina yesterday. She lives in Salt Lake.', 'এখনো সত্য।'),
        ex('গত বছর দার্জিলিং গিয়েছিলাম। জায়গাটা খুব সুন্দর।', 'I visited Darjeeling last year. It is a beautiful place.', 'এখনকার মত।'),
        ex('রাত দুটোয় আগুন লাগে। দমকলের দুটো গাড়ি পৌঁছয়।', 'The fire broke out at 2 a.m. Two fire engines reached the spot.', 'রিপোর্ট — অতীতে।'),
      ],
      translate: [
        { bn: 'স্টেশনে পৌঁছে দেখি ট্রেন ছাড়ছে।', en: 'When I reached the station, the train was leaving.', note: 'অতীতের গল্প — was leaving।' },
        { bn: 'কাল রিনার সঙ্গে দেখা হল। ও সল্টলেকে থাকে।', en: 'I met Rina yesterday. She lives in Salt Lake.', note: 'এখনো সত্য — বর্তমান।' },
        { bn: 'গত বছর আমি ফেল করেছিলাম, কিন্তু আবার চেষ্টা করব।', en: 'I failed last year, but I will try again.' },
        { bn: 'রাত দুটোয় আগুন লাগে।', en: 'The fire broke out at 2 a.m.' },
      ],
      rightWrong: [
        { wrong: 'Yesterday I went to the market and buy some fish.', right: 'Yesterday I went to the market and bought some fish.', why: 'অতীতের গল্পে সব অতীত।' },
        { wrong: 'When I reached the station, the train is leaving.', right: 'When I reached the station, the train was leaving.', why: 'অতীতের সঙ্গে was।' },
        { wrong: 'The teacher said that the earth moved round the sun.', right: 'The teacher said that the earth moves round the sun.', why: 'চিরসত্য — বর্তমান থাকে।' },
      ],
      mistakes: [
        { title: 'গল্পের মাঝে বর্তমানে লাফ', body: 'বাংলার "তারপর সে আসে, বলে…" থেকে **Then he comes and says…** — লেখায় অতীতের গল্পে: **Then he came and said…**।' },
        { title: 'চিরসত্যকেও অতীতে নিয়ে যাওয়া', body: '**He told me that water boiled at 100°C** — চিরসত্য বর্তমানে থাকে: **water boils at 100°C**। (L4-এ narration-এ বিস্তারিত)' },
      ],
      realLife: 'রিপোর্ট লেখায়: **"A road accident took place near Dankuni on Monday. A truck hit a bus. Five passengers were injured. The police have registered a case."** — শেষ বাক্য present perfect (এখনকার অবস্থা), তাই ঠিক।',
      revision: [
        'যে কালে শুরু, সেই কালেই চলো।',
        'অতীতের গল্পে সব ক্রিয়া অতীতে।',
        'চিরসত্য, এখনো সত্য — বর্তমান চলে।',
        'বদলানোর কারণ না থাকলে বদলাবে না।',
      ],
      items: [
        q('mcq', 1, 'tense.consistency', { prompt: { en: 'Yesterday I went to the market and ___ some fish.', bn: 'ঠিক রূপ বাছো (buy)।' }, options: ['buy', 'bought', 'have bought'], answer: 1, whyWrong: ['অতীতের গল্প — অতীত।', null, 'yesterday — V2 — এই নিয়ম।'] }, '**Yesterday** আর went অতীত দেখাচ্ছে, and দিয়ে জোড়া পরের কাজও অতীতে: **bought**। যেমন: She sat down and opened the book.'),
        q('mcq', 1, 'tense.consistency', { prompt: { en: 'When I reached the station, the train ___ leaving.', bn: 'ঠিক শব্দ বাছো।' }, options: ['is', 'was', 'has'], answer: 1, whyWrong: ['অতীতের সঙ্গে is নয়।', null, 'has leaving হয় না।'] }, '**reached** অতীত, তাই সঙ্গের চলমান কাজও অতীতে: the train **was** leaving। যেমন: When I woke up, it was raining.'),
        q('mcq', 2, 'tense.consistency', { prompt: { en: 'The teacher told us that the earth ___ round the sun.', bn: 'চিরসত্য।' }, options: ['moving', 'moves', 'had moved'], answer: 1, whyWrong: ['একা moving কোনো বাক্যের ক্রিয়া হতে পারে না।', null, 'had moved মানে আগে ঘুরত, এখন আর নয়।'] }, 'পৃথিবী ঘোরে, এটা সবসময়ের সত্য, তাই told অতীত হলেও **moves** বর্তমানেই থাকে। যেমন: He said that water boils at 100 degrees.'),
        q('mcq', 2, 'tense.consistency', { prompt: { en: 'I met Rina yesterday. She ___ in Salt Lake.', bn: 'রিনা এখনো সল্টলেকে থাকে।' }, options: ['lived', 'lives', 'had lived'], answer: 1, whyWrong: ['এখনো সত্য — বর্তমান ভালো।', null, 'আরও আগের ঘটনা নয়।'] }, 'দেখা হয়েছিল কাল, কিন্তু রিনা **এখনো** সল্টলেকে থাকে। এখনও সত্য কথায় **lives**। যেমন: I met a man who works at our bank.'),
        q('mcq', 3, 'tense.consistency', { prompt: { bn: 'কোন অনুচ্ছেদে tense ঠিক আছে?' }, options: ['He got up, washes his face and went out.', 'He got up, washed his face and went out.', 'He gets up, washed his face and goes out.'], answer: 1, whyWrong: ['washes — মাঝে লাফ।', null, 'তিনটে আলাদা কাল।'] }, 'তিনটে কাজই অতীতে পরপর ঘটেছে, তাই তিনটেতেই সাধারণ অতীত: **got, washed, went**। যেমন: She came, ate and slept.'),
        q('mcq', 3, 'tense.consistency', { prompt: { bn: '"A truck hit a bus. Five passengers were injured. The police have registered a case." — শেষ বাক্যের tense কেমন?' }, options: ['ভুল — অতীত হওয়া উচিত।', 'ঠিক — এখনকার অবস্থা বোঝাচ্ছে।', 'ভুল — future হওয়া উচিত।'], answer: 1, whyWrong: ['এখনকার অবস্থা — present perfect চলে।', null, 'ভবিষ্যতের কথা নয়।'] }, 'মামলা নথিভুক্ত করার ফল এখনও আছে, খবরে এমন টাটকা অবস্থায় **have registered** ঠিক। যেমন: Two men were caught. The police have seized the car.'),
        q('fill', 1, 'tense.consistency', { prompt: { en: 'He opened the door and ___ in. (come)', bn: '"সে দরজা খুলে ভেতরে এল।"' }, accept: ['came', 'walked', 'stepped'] }, '**opened** অতীত, and দিয়ে জোড়া পরের কাজও সেই গল্পের, তাই come → **came**। যেমন: He picked up the phone and spoke.'),
        q('fill', 2, 'tense.consistency', { prompt: { en: 'I failed last year, but I ___ try again.', bn: '"কিন্তু আবার চেষ্টা করব।"' }, accept: ['will', 'shall'] }, 'ফেল করা গত বছরের, কিন্তু আবার চেষ্টা সামনের কথা। তাই অতীত গল্পের পরেও **will** try। যেমন: I missed the bus, but I will walk.'),
        q('error', 2, 'tense.consistency', { prompt: TAP, segments: ['Last Sunday we went to Digha.', 'We swim in the sea', 'and returned in the evening.'], wrong: 1, fix: 'We swam in the sea' }, '**Last Sunday**, went, returned সব অতীত। তাই মাঝের swim-ও অতীতে: **swam**। যেমন: We reached early and took photos.'),
        q('error', 3, 'tense.consistency', { prompt: TAP, segments: ['The fire broke out at midnight.', 'The fire brigade reaches', 'the spot within twenty minutes.'], wrong: 1, fix: 'The fire brigade reached' }, 'রাতের আগুনের ঘটনাটা অতীত (broke out), তাই reaches নয়, **reached**। যেমন: The police came and stopped the fight.'),
        q('correct', 2, 'tense.consistency', { prompt: { en: 'Yesterday I went to the market and buy some fish.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Yesterday I went to the market and bought some fish.', 'I went to the market yesterday and bought some fish.'] }, '**Yesterday** আর went-এর সঙ্গে মিলিয়ে দ্বিতীয় ক্রিয়াও অতীতে: buy → **bought**। যেমন: I got up late and missed the train.'),
        q('translate', 2, 'tense.consistency', { prompt: { bn: 'রাত দুটোয় আগুন লাগে।' }, accept: ['The fire broke out at 2 a.m.', 'The fire broke out at two a.m.', 'The fire broke out at 2 am.', 'A fire broke out at 2 a.m.', 'A fire broke out at two at night.'] }, 'রাতের আগুন লাগা ঘটে যাওয়া ঘটনা; "লাগে" দেখে present নয়, অতীত **broke out** (হঠাৎ শুরু হলো)। যেমন: A quarrel broke out in the market.'),
        q('translate', 3, 'tense.consistency', { prompt: { bn: 'স্টেশনে পৌঁছে দেখি ট্রেন ছাড়ছে।' }, accept: ['When I reached the station, the train was leaving.', 'When I reached the station, I saw the train leaving.', 'The train was leaving when I reached the station.'] }, 'বাংলার "দেখি", "ছাড়ছে" বর্তমান শোনালেও ঘটনা অতীতের: **reached**, আর চলছিল বলে **was leaving**। যেমন: When I got home, Mother was cooking.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Mixed correction drill', bn: 'মিশ্র সংশোধন অনুশীলন' },
      minutes: 15,
      concepts: ['tense.aux_form_errors', 'tense.time_word_errors', 'tense.consistency'],
      learn: 'Level 2-এর শেষ অনুশীলন — পরীক্ষার ধাঁচে মিশ্র বাক্য, প্রতিটায় একটা tense-ভুল। পদ্ধতি তিন ধাপে: (১) **সাহায্যকারী + পরের ক্রিয়া** মেলাও; (২) **সময়ের শব্দ** দেখে tense যাচাই করো; (৩) **পুরো বাক্য / অনুচ্ছেদের কাল** এক আছে কিনা দেখো। তিন ধাপে প্রায় সব tense-ভুল ধরা পড়ে।',
      why: 'আলাদা আলাদা নিয়ম জানা এক জিনিস, আর পরীক্ষার হলে না-জানা বাক্যে দ্রুত ভুল ধরা আরেক জিনিস। এই অংশে নিয়মের নাম বলা নেই — শুধু বাক্য, যেমন পরীক্ষায় আসে। তিন ধাপের পদ্ধতিটা অভ্যাস হয়ে গেলে tense-এর error spotting-এ প্রায় পুরো নম্বর তোলা যায়।',
      concept: `তিন ধাপের চেকলিস্ট:

**ধাপ ১ — জোড়া:** did / will / can + V1? has / had + V3? is / was / been + -ing?

**ধাপ ২ — সংকেত:** since / for → perfect? ago / yesterday → V2? if / when → present? by → perfect? stative → -ing নেই?

**ধাপ ৩ — সঙ্গতি:** গল্প অতীতে হলে সব ক্রিয়া অতীতে? বদলালে কারণ আছে?

তিন ধাপে কিছু না পেলে — বাক্যে tense-এর ভুল নেই, অন্য অংশ দেখো (article, preposition, agreement)।`,
      explain: `**তিন ধাপে সমাধানের উদাহরণ:**

১. "She **has went** to Delhi last week."
- ধাপ ১: has + went — V2, ভুল জোড়া।
- ধাপ ২: last week — নির্দিষ্ট অতীত, present perfect চলবে না।
- ঠিক: She **went** to Delhi last week.

২. "If he **will study** hard, he **passes** the exam."
- ধাপ ২: if-এর পরে will নয়; মূল অংশে ভবিষ্যৎ লাগবে।
- ঠিক: If he **studies** hard, he **will pass** the exam.

৩. "I **am knowing** her **since** our school days."
- ধাপ ২: know — stative; since — perfect।
- ঠিক: I **have known** her since our school days.

৪. "When I **entered** the hall, the speaker **is speaking**."
- ধাপ ৩: অতীতের সঙ্গে is — সঙ্গতি নেই; চলমান ছিল।
- ঠিক: …, the speaker **was speaking**.

**সারসংক্ষেপ — Level 2-এর সবচেয়ে জরুরি দশ নিয়ম:**

| # | নিয়ম |
|---|---|
| ১ | he / she / it + V1-এ s (present indefinite) |
| ২ | do / does / did / modal → V1 |
| ৩ | have / has / had → V3 |
| ৪ | stative verb-এ -ing নয় |
| ৫ | since — শুরুর বিন্দু, for — দৈর্ঘ্য, দুটোতেই perfect |
| ৬ | yesterday / ago / When …? → V2, present perfect নয় |
| ৭ | দুটো অতীত কাজের আগেরটা → had + V3 |
| ৮ | if / when / until-এর পরে will নয় |
| ৯ | at + ভবিষ্যৎ সময় → will be + -ing; by → will have + V3 |
| ১০ | অতীতের গল্পে কাল এক রাখো |

**কৌশল:** প্রতিটা প্রশ্নে তিন ধাপ ক্রমে চালাও — আগে জোড়া (সবচেয়ে দ্রুত), তারপর সংকেত, শেষে সঙ্গতি।

**পরীক্ষার ফাঁদ:** একটা বাক্যে দুটো জায়গায় tense বদলানো লাগতে পারে (যেমন if-এর বাক্যে) — একটা ঠিক করেই থেমে যেও না।`,
      rules: [
        { formula: 'step 1: helping verb + form · step 2: time words · step 3: consistency', note: 'তিন ধাপ — জোড়া, সংকেত, সঙ্গতি।' },
        { formula: 'one sentence may need two changes (if … will)', note: 'একটা বাক্যে দুটো সংশোধন লাগতে পারে।' },
      ],
      examples: [
        ex('সে গত সপ্তাহে দিল্লি গেছে।', 'She went to Delhi last week.', 'has went ✗ → went — এই নিয়ম।'),
        ex('ভালো করে পড়লে সে পাশ করবে।', 'If he studies hard, he will pass the exam.', 'দুটো সংশোধন।'),
        ex('স্কুলের দিন থেকে আমি ওকে চিনি।', 'I have known her since our school days.', 'stative + since — এই নিয়ম।'),
        ex('হলে ঢুকে দেখি বক্তা বলছেন।', 'When I entered the hall, the speaker was speaking.', 'সঙ্গতি।'),
        ex('আমার বাবা রোজ সকালে হাঁটেন।', 'My father walks every morning.', 'he + s — এই নিয়ম।'),
        ex('শুক্রবারের মধ্যে কাজটা শেষ হয়ে যাবে।', 'The work will have been finished by Friday.', 'by — will have — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'ভালো করে পড়লে সে পাশ করবে।', en: 'If he studies hard, he will pass the exam.', note: 'if + present, will + V1 — এই নিয়ম।' },
        { bn: 'স্কুলের দিন থেকে আমি ওকে চিনি।', en: 'I have known her since our school days.', note: 'stative + since — have known — এই নিয়ম।' },
        { bn: 'আমার বাবা রোজ সকালে হাঁটেন।', en: 'My father walks every morning.' },
        { bn: 'হলে ঢুকে দেখি বক্তা বলছেন।', en: 'When I entered the hall, the speaker was speaking.' },
      ],
      rightWrong: [
        { wrong: 'She has went to Delhi last week.', right: 'She went to Delhi last week.', why: 'last week — V2 — এই নিয়ম।' },
        { wrong: 'If he will study hard, he passes.', right: 'If he studies hard, he will pass.', why: 'if-এ present, মূল অংশে will।' },
        { wrong: 'My father walk every morning.', right: 'My father walks every morning.', why: 'একবচন — s।' },
      ],
      mistakes: [
        { title: 'একটা ভুল ধরেই থেমে যাওয়া', body: '**If he will study hard, he passes** — if অংশ ঠিক করে "If he studies hard, he passes" লিখলে অর্ধেক ঠিক। মূল অংশেও ভবিষ্যৎ: **he will pass**।' },
        { title: 'tense-এ ভুল না থাকলেও খোঁজা', body: 'তিন ধাপে কিছু না পেলে tense ঠিক আছে — তখন article, preposition বা subject-verb agreement দেখো। জোর করে tense বদলাতে গিয়ে ঠিক বাক্য ভুল কোরো না।' },
      ],
      realLife: 'পরীক্ষার আগের রাতে: Level 2-এর দশ নিয়মের তালিকাটা একবার পড়ো, আর তিন ধাপের চেকলিস্ট মনে করো — জোড়া, সংকেত, সঙ্গতি।',
      revision: [
        'ধাপ ১ — সাহায্যকারী + পরের ক্রিয়ার জোড়া।',
        'ধাপ ২ — সময়ের শব্দ দেখে tense।',
        'ধাপ ৩ — পুরো লেখায় কালের সঙ্গতি।',
        'একটা বাক্যে দুটো সংশোধন লাগতে পারে।',
      ],
      items: [
        q('mcq', 1, 'tense.aux_form_errors', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['My father walk every morning.', 'My father walks every morning.', 'My father is walk every morning.'], answer: 1, whyWrong: ['একবচন — s লাগবে।', null, 'is + V1 হয় না।'] }, '**every morning** অভ্যাস, আর My father একজন, তাই সাধারণ present-এ s: **walks**। যেমন: My sister sings every evening.'),
        q('mcq', 1, 'tense.time_word_errors', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['She has went to Delhi last week.', 'She went to Delhi last week.', 'She has gone to Delhi last week.'], answer: 1, whyWrong: ['has + V2, আর last week।', null, 'last week — present perfect নয়।'] }, '**last week** শেষ হওয়া সময়, তাই has ছাড়া সাধারণ অতীত: go → **went**। যেমন: He returned last night.'),
        q('mcq', 2, 'tense.time_word_errors', { prompt: { en: 'If he will study hard, he passes the exam.', bn: 'সবচেয়ে ভালো সংশোধন কোনটি?' }, options: ['If he studies hard, he passes the exam.', 'If he studies hard, he will pass the exam.', 'If he will study hard, he will pass the exam.'], answer: 1, whyWrong: ['মূল অংশে ভবিষ্যৎ লাগবে।', null, 'if-এর পরে will নয়।'] }, 'if-এর অংশে will বসে না, present বসে (**studies**); ফলের অংশে **will pass**। যেমন: If she comes, I will go.'),
        q('mcq', 2, 'tense.consistency', { prompt: { en: 'When I entered the hall, the speaker ___.', bn: 'ঠিক রূপ বাছো (speak)।' }, options: ['is speaking', 'was speaking', 'speaks'], answer: 1, whyWrong: ['অতীতের সঙ্গে is নয়।', null, 'অতীতের গল্প।'] }, '**entered** অতীত, আর ঢোকার সময় বলা চলছিল, তাই **was speaking**। যেমন: When I looked out, a boy was running.'),
        q('mcq', 3, 'tense.time_word_errors', { prompt: { en: 'I am knowing her since our school days.', bn: 'সবচেয়ে ভালো সংশোধন কোনটি?' }, options: ['I know her since our school days.', 'I have known her since our school days.', 'I have been knowing her since our school days.'], answer: 1, whyWrong: ['since — perfect — এই নিয়ম।', null, 'know — -ing নয়।'] }, 'know অবস্থা বোঝায়, তাই -ing হয় না; স্কুল থেকে আজ পর্যন্ত চেনা, তাই **have known**। যেমন: I have loved music since childhood.'),
        q('mcq', 3, 'tense.aux_form_errors', { prompt: { bn: 'কোন বাক্যে ভুল নেই?' }, options: ['Did the officer signed the file?', 'The guests have came already.', 'The work will have been finished by Friday.'], answer: 2, whyWrong: ['did + V1 (sign) — এই নিয়ম।', 'have + V3 (come) — এই নিয়ম।', null] }, 'ঠিক বাক্যে শুক্রবারের আগে কাজ হয়ে থাকবে: **will have been finished**। বাকি দুটোয় did-এর পরে signed আর have-এর পরে came ভুল। যেমন: The road will have been repaired by May.'),
        q('fill', 1, 'tense.aux_form_errors', { prompt: { en: 'Did the officer ___ the file? (sign)', bn: '"অফিসার কি ফাইলে সই করেছিলেন?"' }, accept: ['sign'] }, 'প্রশ্নে **Did** আগে থেকেই অতীত বোঝাচ্ছে, তাই ক্রিয়া মূল রূপে: **sign**। যেমন: Did the clerk send the letter?'),
        q('fill', 2, 'tense.time_word_errors', { prompt: { en: 'I have known her ___ our school days.', bn: '"স্কুলের দিন থেকে"' }, accept: ['since'] }, '**our school days** শুরুর সময়, তখন থেকে এখনও চেনা, তাই **since**। যেমন: We have been friends since childhood.'),
        q('error', 2, 'tense.aux_form_errors', { prompt: TAP, segments: ['The guests', 'have came', 'already.'], wrong: 1, fix: 'have come' }, '**have**-এর পরে V3 লাগে; come-এর V3 হলো **come**, came নয়। যেমন: The buses have become crowded.'),
        q('error', 3, 'tense.consistency', { prompt: TAP, segments: ['We reached the hotel at night,', 'had our dinner', 'and go to bed.'], wrong: 2, fix: 'and went to bed' }, 'reached আর had অতীত, তাই শেষের কাজও অতীতে: go → **went**। যেমন: We packed our bags and left.'),
        q('correct', 3, 'tense.time_word_errors', { prompt: { en: 'If he will study hard, he passes the exam.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['If he studies hard, he will pass the exam.', 'He will pass the exam if he studies hard.'] }, 'will বসে ফলের অংশে, শর্তে নয়: if he **studies**, he **will pass**। যেমন: If it rains, we will stay home.'),
        q('translate', 2, 'tense.consistency', { prompt: { bn: 'হলে ঢুকে দেখি বক্তা বলছেন।' }, accept: ['When I entered the hall, the speaker was speaking.', 'The speaker was speaking when I entered the hall.', 'When I entered the hall, the speaker was giving a speech.'] }, 'হলে ঢোকা অতীত, আর তখন বক্তৃতা চলছিল, তাই "বলছেন" শুনলেও **was speaking**। যেমন: When I opened the window, it was snowing.'),
        q('translate', 3, 'tense.time_word_errors', { prompt: { bn: 'স্কুলের দিন থেকে আমি ওকে চিনি।' }, accept: ['I have known her since our school days.', 'I have known him since our school days.', 'I have known her since school days.', 'I have known him since school days.', 'I have known her since our school.', 'I have known him since our school.'] }, '"চিনি" হলেও স্কুলের দিন থেকে আজ পর্যন্ত, তাই know নয়, **have known**। যেমন: I have known this shop since 2010.'),
      ],
    }),
  ],
};
