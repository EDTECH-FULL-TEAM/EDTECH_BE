'use strict';

/**
 * L2-14 Tense Comparison. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: simple vs continuous (present and past), present perfect vs past vs past perfect, choosing a future form,
 * choosing a tense from time words, all twelve tenses in one table. Mixed error correction → L2-15.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-14-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-14',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বারোটা tense শেখা হয়ে গেছে — এবার পাশাপাশি রেখে বাছাই। indefinite না continuous, present perfect না past, past না past perfect, will না going to, আর বাক্যের সময়ের শব্দ দেখে এক নজরে ঠিক tense চেনার কৌশল। শেষে বারোটা tense এক ছকে।',
    en: 'Choosing between tenses: simple vs continuous, perfect vs past, future forms, time words, and all twelve tenses in one table.',
  },
  prerequisites: ['L2-13'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Simple or continuous', bn: 'Indefinite না continuous' },
      minutes: 12,
      concepts: ['tense.simple_vs_continuous'],
      learn: '**Indefinite (simple)** — অভ্যাস, স্থায়ী সত্য, পুরো কাজ, ঘটনা: I **work** in a bank; I **wrote** a letter। **Continuous** — একটা সময়ে **চলমান**, সাময়িক, অসম্পূর্ণ: I **am working** on a project; I **was writing** a letter when he came। বর্তমান আর অতীত — দুই কালেই এই একই পার্থক্য। stative verb সবসময় simple।',
      why: 'পরীক্ষার fill in the blanks-এ সবচেয়ে বেশি প্রশ্ন আসে এই জোড়া থেকেই — "She ___ (cook) now / every day", "When I ___ (enter), they ___ (play)"। নিয়মটা এক — চলমান কিনা — কিন্তু বর্তমান আর অতীতে আলাদা করে প্রয়োগ করতে হয়। এই অংশে দুই কাল পাশাপাশি।',
      concept: `বাংলায়:
- "আমি ব্যাংকে **কাজ করি**" — স্থায়ী → I **work** in a bank.
- "আমি একটা প্রকল্পে **কাজ করছি**" — চলমান, সাময়িক → I **am working** on a project.
- "আমি চিঠি **লিখলাম**" — পুরো কাজ → I **wrote** a letter.
- "সে এলে আমি চিঠি **লিখছিলাম**" — চলমান ছিল → I **was writing** a letter when he came.

প্রশ্ন একটাই: কাজটা কি একটা সময়ে **চলমান** ছিল / আছে?`,
      explain: `**বর্তমান:**

| present indefinite | present continuous |
|---|---|
| অভ্যাস, রুটিন | এখন চলছে |
| She **cooks** every day. | She **is cooking** now. |
| স্থায়ী | সাময়িক |
| I **live** in Howrah. | I **am staying** in a hostel this year. |
| চিরসত্য | বদলাচ্ছে |
| The sun **rises** in the east. | Prices **are rising**. |
| সূচি | পাকা ব্যবস্থা |
| The bus **leaves** at 7. | I **am leaving** at 7. |

**অতীত:**

| past indefinite | past continuous |
|---|---|
| পুরো কাজ, ঘটনা | একটা মুহূর্তে চলছিল |
| I **wrote** a letter yesterday. | I **was writing** a letter at ten. |
| পরপর ঘটনা | পটভূমি |
| He **opened** the door and **came** in. | It **was raining** when he **came** in. |
| হঠাৎ ঘটনা (when + V2) | চলমান কাজ (while + continuous) |

**stative verb — সবসময় simple:** know, understand, like, want, need, own, belong, seem — ✗ I am knowing, I was wanting।

**কৌশল:** বাক্যে now, at the moment, Look!, at ten yesterday, while — continuous। every day, always, usually, yesterday (পুরো কাজ), when + হঠাৎ ঘটনা — simple। ক্রিয়াটা stative হলে সব ক্ষেত্রে simple।

**অনুবাদের সময়:** "-ছি / -ছিলাম" দেখলে continuous ভাবো, কিন্তু রোজ / সবসময় বা stative ক্রিয়া থাকলে simple: "আমি রোজ হাঁটছি" (কথ্য) — I walk every day; "আমি বুঝতে পারছি না" — I don't understand।

**পরীক্ষার ফাঁদ:** একই বাক্যে দুটো শূন্যস্থান — When I **entered** (হঠাৎ, V2) the room, they **were playing** (চলমান) cards। দুটোকেই একই রূপে লিখে দিলে নম্বর কাটে।`,
      rules: [
        { formula: 'habit / permanent / fact / whole action → simple', note: 'অভ্যাস, স্থায়ী, সত্য, পুরো কাজ — indefinite।' },
        { formula: 'in progress / temporary / changing → continuous', note: 'চলমান, সাময়িক, বদলাচ্ছে — continuous।' },
      ],
      examples: [
        ex('মা রোজ রান্না করেন।', 'Mother cooks every day.', 'অভ্যাস — simple।'),
        ex('মা এখন রান্না করছেন।', 'Mother is cooking now.', 'চলমান — continuous।'),
        ex('আমি হাওড়ায় থাকি।', 'I live in Howrah.', 'স্থায়ী।'),
        ex('এ বছর আমি হস্টেলে থাকছি।', 'I am staying in a hostel this year.', 'সাময়িক।'),
        ex('আমি ঘরে ঢুকতেই দেখি তারা তাস খেলছে।', 'When I entered the room, they were playing cards.', 'হঠাৎ + চলমান।'),
        ex('আমি উত্তরটা জানি।', 'I know the answer.', 'stative — simple — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'আমি ঘরে ঢুকতেই দেখি তারা তাস খেলছে।', en: 'When I entered the room, they were playing cards.', note: 'হঠাৎ — V2; চলমান — continuous।' },
        { bn: 'এ বছর আমি হস্টেলে থাকছি।', en: 'I am staying in a hostel this year.', note: 'সাময়িক — continuous।' },
        { bn: 'বাবা প্রতিদিন খবরের কাগজ পড়েন।', en: 'Father reads the newspaper every day.' },
        { bn: 'দেখো, বাচ্চাগুলো বৃষ্টিতে নাচছে!', en: 'Look, the children are dancing in the rain!' },
      ],
      rightWrong: [
        { wrong: 'When I entered, they played cards.', right: 'When I entered, they were playing cards.', why: 'ঢোকার সময় চলছিল — continuous।' },
        { wrong: 'Mother is cooking every day.', right: 'Mother cooks every day.', why: 'অভ্যাস — simple।' },
        { wrong: 'I am knowing the answer.', right: 'I know the answer.', why: 'stative — simple — এই নিয়ম।' },
      ],
      mistakes: [
        { title: 'সব অতীতে simple', body: '**When the guests arrived, we cooked** — মানে দাঁড়ায় অতিথি আসার পরে রান্না শুরু। আসার সময় রান্না চলছিল বোঝাতে: **we were cooking**।' },
        { title: 'সব বর্তমানে continuous', body: '**I am going to office daily, She is liking sweets** — অভ্যাস আর stative-এ simple: **I go to office daily. She likes sweets.**' },
      ],
      realLife: 'অফিসে: **"I usually leave at six, but today I am working late."** ঘটনা বর্ণনায়: **"I was waiting at the stop when the bus hit the pole."**',
      revision: [
        'অভ্যাস, স্থায়ী, সত্য — simple।',
        'চলমান, সাময়িক, বদলাচ্ছে — continuous।',
        'হঠাৎ ঘটনা V2, চলমান কাজ was + -ing।',
        'stative — সবসময় simple।',
      ],
      items: [
        q('mcq', 1, 'tense.simple_vs_continuous', { prompt: { en: 'Father ___ the newspaper every day.', bn: '"বাবা প্রতিদিন খবরের কাগজ পড়েন।"' }, options: ['reads', 'is reading', 'was reading'], answer: 0, whyWrong: [null, 'অভ্যাস — simple।', 'বর্তমানের অভ্যাস।'] }, 'অভ্যাস — simple।'),
        q('mcq', 1, 'tense.simple_vs_continuous', { prompt: { en: 'Look! The children ___ in the rain.', bn: '"দেখো, বাচ্চাগুলো বৃষ্টিতে নাচছে!"' }, options: ['dance', 'are dancing', 'danced'], answer: 1, whyWrong: ['Look! — চলমান।', null, 'এখন চলছে।'] }, 'Look! — continuous — এই নিয়ম।'),
        q('mcq', 2, 'tense.simple_vs_continuous', { prompt: { en: 'When I entered the room, they ___ cards.', bn: 'ঢোকার সময় খেলা চলছিল।' }, options: ['played', 'were playing', 'play'], answer: 1, whyWrong: ['মানে হয় ঢোকার পরে খেলা শুরু।', null, 'অতীতের কথা।'] }, 'চলমান ছিল — were + -ing।'),
        q('mcq', 2, 'tense.simple_vs_continuous', { prompt: { en: 'I ___ in a hostel this year, but my home is in Bankura.', bn: 'সাময়িক অবস্থা।' }, options: ['live', 'am staying', 'stayed'], answer: 1, whyWrong: ['স্থায়ী বোঝায়।', null, 'এখনকার কথা।'] }, 'সাময়িক — continuous।'),
        q('mcq', 3, 'tense.simple_vs_continuous', { prompt: { en: 'He opened the door, ___ in and sat down.', bn: 'পরপর ঘটনা।' }, options: ['was coming', 'came', 'comes'], answer: 1, whyWrong: ['পরপর ঘটনায় continuous নয়।', null, 'অতীতের গল্প।'] }, 'পরপর ঘটনা — V2।'),
        q('mcq', 3, 'tense.simple_vs_continuous', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['This bag is belonging to Rina.', 'This bag belongs to Rina.', 'This bag was belonging to Rina now.'], answer: 1, whyWrong: ['belong — stative — এই নিয়ম।', null, 'stative, আর now-এর সঙ্গে was নয়।'] }, 'stative — simple — এই নিয়ম।'),
        q('fill', 1, 'tense.simple_vs_continuous', { prompt: { en: 'Mother is ___ now. (cook)', bn: '"মা এখন রান্না করছেন।"' }, accept: ['cooking'] }, 'এখন — continuous।'),
        q('fill', 2, 'tense.simple_vs_continuous', { prompt: { en: 'I ___ at the stop when the accident happened. (wait)', bn: '"দুর্ঘটনার সময় আমি স্টপে অপেক্ষা করছিলাম।"' }, accept: ['was waiting', 'was standing'] }, 'চলমান ছিল — was + -ing।'),
        q('error', 2, 'tense.simple_vs_continuous', { prompt: TAP, segments: ['My sister', 'is liking', 'sweets very much.'], wrong: 1, fix: 'likes' }, 'stative — simple — এই নিয়ম।'),
        q('error', 3, 'tense.simple_vs_continuous', { prompt: TAP, segments: ['When the guests arrived,', 'we cooked', 'so they waited in the hall.'], wrong: 1, fix: 'we were cooking' }, 'আসার সময় চলছিল — continuous।'),
        q('correct', 2, 'tense.simple_vs_continuous', { prompt: { en: 'Mother is cooking every day.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Mother cooks every day.', 'My mother cooks every day.'] }, 'অভ্যাস — simple।'),
        q('translate', 2, 'tense.simple_vs_continuous', { prompt: { bn: 'বাবা প্রতিদিন খবরের কাগজ পড়েন।' }, accept: ['Father reads the newspaper every day.', 'My father reads the newspaper every day.', 'Father reads the newspaper daily.', 'My father reads the newspaper daily.'] }, 'অভ্যাস — simple।'),
        q('translate', 3, 'tense.simple_vs_continuous', { prompt: { bn: 'আমি ঘরে ঢুকতেই দেখি তারা তাস খেলছে।' }, accept: ['When I entered the room, they were playing cards.', 'They were playing cards when I entered the room.', 'When I entered the room, I saw them playing cards.'] }, 'হঠাৎ V2 + চলমান continuous।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Present perfect, past, past perfect', bn: 'Present perfect, past আর past perfect' },
      minutes: 14,
      concepts: ['tense.perfect_vs_past_compare'],
      learn: 'অতীতের কাজ বলার তিন রূপ: **present perfect** (have / has + V3) — কাজ শেষ, ফল বা যোগ **এখনো**, সময় বলা নেই; **past indefinite** (V2) — **নির্দিষ্ট অতীত সময়ে** ঘটে শেষ; **past perfect** (had + V3) — অতীতের **আরেকটা কাজের আগে** শেষ। এক কথায়: এখনকার সঙ্গে যোগ — have; অতীতে আটকে — V2; অতীতের আরও আগে — had।',
      why: 'বাংলায় তিনটেই প্রায়ই "করেছি / করেছিলাম" দিয়ে বলি, তাই ইংরেজিতে সবচেয়ে বেশি গোলমাল এই তিনটের মধ্যে। পরীক্ষায় error spotting-এর বড় অংশ এখান থেকে: "I have seen him yesterday", "I had passed in 2018", "When I reached, the train left already"।',
      concept: `একই কাজ, তিন রূপ:
- "আমি চাবিটা **হারিয়ে ফেলেছি**।" (এখনো পাইনি) → I **have lost** my key.
- "আমি কাল চাবিটা **হারালাম**।" (কাল — নির্দিষ্ট) → I **lost** my key yesterday.
- "বাড়ি পৌঁছনোর আগেই চাবিটা **হারিয়ে ফেলেছিলাম**।" (আরেকটা কাজের আগে) → I **had lost** my key before I reached home.

তিনটে প্রশ্ন: সময় বলা আছে? আরেকটা অতীত কাজের তুলনা আছে? ফল এখনো আছে?`,
      explain: `**তিনটে পাশাপাশি:**

| | present perfect | past indefinite | past perfect |
|---|---|---|---|
| গঠন | have / has + V3 | V2 | had + V3 |
| ভাব | শেষ, যোগ এখনো | নির্দিষ্ট অতীতে শেষ | অতীতের আরেক কাজের আগে শেষ |
| সংকেত | just, already, yet, ever, never, since, for, today, this week | yesterday, last, ago, in 2019, When …? | before, after, by the time, when + আগে শেষ |
| উদাহরণ | I **have lost** my key. | I **lost** my key yesterday. | I **had lost** my key before I reached home. |

**সিদ্ধান্তের তিন ধাপ:**
১. অতীতের **নির্দিষ্ট সময়** (yesterday, ago, in 2019) আছে? → **V2** (present perfect কখনো নয়)।
২. অতীতের **দুটো কাজ**, একটা আগে শেষ? → আগেরটায় **had + V3**, পরেরটায় V2।
৩. সময় নেই, ফল / অভিজ্ঞতা / এখনো চলছে (since, for, just, ever)? → **have / has + V3**।

**জোড়ায় জোড়ায়:**
- I **have visited** Puri twice. (অভিজ্ঞতা) — I **visited** Puri in 2022. (নির্দিষ্ট)
- He **has worked** here since 2020. (এখনো আছে) — He **worked** here from 2018 to 2020. (শেষ)
- When I reached, the train **left**. (তখনই ছাড়ল) — When I reached, the train **had left**. (আগেই ছেড়েছিল)

**কৌশল:** "কখন?" — উত্তর নির্দিষ্ট অতীত হলে V2। "আরেকটা অতীত কাজের আগে?" — হ্যাঁ হলে had। বাকি সব (এখনকার সঙ্গে যোগ) — have / has।

**অনুবাদের সময়:** "আমি ২০২১-এ চাকরিতে ঢুকেছি" — I joined the job in 2021 (সাল — V2); "আমি এখানে ২০২১ থেকে কাজ করছি" — I have worked here since 2021; "চাকরিতে ঢোকার আগে আমি স্নাতক হয়েছিলাম" — I had graduated before I joined।

**পরীক্ষার ফাঁদ:** since + present perfect, কিন্তু since-এর পরের অংশ V2 — I have worked here since I **joined** (✗ have joined)।`,
      rules: [
        { formula: 'specific past time → V2 · earlier of two past actions → had + V3', note: 'নির্দিষ্ট সময়ে V2; আরেকটা অতীত কাজের আগে had।' },
        { formula: 'no time, result / experience / since / for → have / has + V3', note: 'সময় নেই, এখনকার সঙ্গে যোগ — present perfect।' },
      ],
      examples: [
        ex('আমি চাবিটা হারিয়ে ফেলেছি।', 'I have lost my key.', 'ফল এখনো — present perfect।'),
        ex('আমি কাল চাবিটা হারালাম।', 'I lost my key yesterday.', 'নির্দিষ্ট সময় — V2।'),
        ex('বাড়ি পৌঁছনোর আগেই চাবিটা হারিয়ে ফেলেছিলাম।', 'I had lost my key before I reached home.', 'আরেক কাজের আগে — had।'),
        ex('আমি দু\'বার পুরী গেছি।', 'I have visited Puri twice.', 'অভিজ্ঞতা।'),
        ex('আমি ২০২২ সালে পুরী গিয়েছিলাম।', 'I visited Puri in 2022.', 'সাল — V2।'),
        ex('চাকরিতে ঢোকার পর থেকে আমি এখানে কাজ করছি।', 'I have worked here since I joined.', 'since + V2 — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'আমি ২০২১-এ চাকরিতে ঢুকেছি।', en: 'I joined the job in 2021.', note: 'সাল — V2।' },
        { bn: 'চাকরিতে ঢোকার আগে আমি স্নাতক হয়েছিলাম।', en: 'I had graduated before I joined the job.', note: 'আরেক কাজের আগে — had।' },
        { bn: 'আমি এখনো ফলটা দেখিনি।', en: 'I have not seen the result yet.' },
        { bn: 'তুমি কবে কলকাতায় এলে?', en: 'When did you come to Kolkata?' },
      ],
      rightWrong: [
        { wrong: 'I have visited Puri in 2022.', right: 'I visited Puri in 2022.', why: 'সাল — V2।' },
        { wrong: 'I had joined the job in 2021.', right: 'I joined the job in 2021.', why: 'একটা কাজ + সাল — V2।' },
        { wrong: 'I have worked here since I have joined.', right: 'I have worked here since I joined.', why: 'since-এর পরের অংশ V2।' },
      ],
      mistakes: [
        { title: 'সময় দেখেও have / had', body: '**I have met him last week. I had passed in 2018.** — নির্দিষ্ট অতীত সময় থাকলে শুধু V2: **I met him last week. I passed in 2018.**' },
        { title: 'দুটো অতীত কাজে had না বসানো (যেখানে লাগবে)', body: '**By the time the police came, the thief escaped** — by the time থাকলে আগের কাজে had: **the thief had escaped**।' },
      ],
      realLife: 'আবেদনপত্রে: **"I graduated in 2021. I have worked as a data entry operator since 2022. Before that, I had completed a computer course."**',
      revision: [
        'নির্দিষ্ট অতীত সময় — V2।',
        'আরেকটা অতীত কাজের আগে — had + V3।',
        'সময় নেই, যোগ এখনো — have / has + V3।',
        'since-এর পরের অংশ — V2।',
      ],
      items: [
        q('mcq', 1, 'tense.perfect_vs_past_compare', { prompt: { en: 'I ___ Puri in 2022.', bn: '"আমি ২০২২ সালে পুরী গিয়েছিলাম।"' }, options: ['have visited', 'visited', 'had visited'], answer: 1, whyWrong: ['সাল — present perfect নয়।', null, 'একটাই কাজ — had নয়।'] }, 'সাল — V2।'),
        q('mcq', 1, 'tense.perfect_vs_past_compare', { prompt: { en: 'I ___ the result yet.', bn: '"আমি এখনো ফলটা দেখিনি।"' }, options: ['did not see', 'have not seen', 'had not seen'], answer: 1, whyWrong: ['yet — present perfect — এই নিয়ম।', null, 'অতীতের তুলনা নেই।'] }, 'yet — present perfect — এই নিয়ম।'),
        q('mcq', 2, 'tense.perfect_vs_past_compare', { prompt: { en: 'I ___ before I joined the job.', bn: '"চাকরিতে ঢোকার আগে আমি স্নাতক হয়েছিলাম।"' }, options: ['graduated', 'had graduated', 'have graduated'], answer: 1, whyWrong: ['আগের কাজ বোঝাতে had ভালো।', null, 'অতীতের গল্পে have নয়।'] }, 'আরেক কাজের আগে — had + V3।'),
        q('mcq', 2, 'tense.perfect_vs_past_compare', { prompt: { en: 'I have worked here since I ___.', bn: 'ঠিক রূপ বাছো (join)।' }, options: ['have joined', 'joined', 'had joined'], answer: 1, whyWrong: ['since-এর পরের অংশ V2।', null, 'since-এর পরের অংশ V2।'] }, 'since + V2 — এই নিয়ম।'),
        q('mcq', 3, 'tense.perfect_vs_past_compare', { prompt: { bn: '"সে ২০১৮ থেকে ২০২০ পর্যন্ত এখানে কাজ করেছিল (এখন নেই)।" — কোনটি ঠিক?' }, options: ['He has worked here from 2018 to 2020.', 'He worked here from 2018 to 2020.', 'He had worked here from 2018 to 2020.'], answer: 1, whyWrong: ['শেষ হয়ে গেছে — present perfect নয়।', null, 'আরেক কাজের তুলনা নেই।'] }, 'নির্দিষ্ট অতীত সময়কাল — V2।'),
        q('mcq', 3, 'tense.perfect_vs_past_compare', { prompt: { bn: '"আমি পৌঁছনোর আগেই ট্রেন ছেড়ে গিয়েছিল।" বনাম "আমি পৌঁছতেই ট্রেন ছাড়ল।" — প্রথমটা কোনটি?' }, options: ['When I reached, the train left.', 'When I reached, the train had left.', 'When I had reached, the train left.'], answer: 1, whyWrong: ['এটা দ্বিতীয়টা।', null, 'had বসেছে ভুল কাজে।'] }, 'আগেই — had + V3।'),
        q('fill', 1, 'tense.perfect_vs_past_compare', { prompt: { en: '___ did you come to Kolkata?', bn: '"তুমি কবে কলকাতায় এলে?"' }, accept: ['When'] }, 'When — did + V1 — এই নিয়ম।'),
        q('fill', 2, 'tense.perfect_vs_past_compare', { prompt: { en: 'I have ___ Puri twice. (visit)', bn: '"আমি দু\'বার পুরী গেছি।"' }, accept: ['visited', 'been to'] }, 'অভিজ্ঞতা — have + V3।'),
        q('error', 2, 'tense.perfect_vs_past_compare', { prompt: TAP, segments: ['I have met', 'the new officer', 'last week.'], wrong: 0, fix: 'I met' }, 'last week — V2 — এই নিয়ম।'),
        q('error', 3, 'tense.perfect_vs_past_compare', { prompt: TAP, segments: ['By the time the police came,', 'the thief', 'escaped.'], wrong: 2, fix: 'had escaped' }, 'by the time — had + V3 — এই নিয়ম।'),
        q('correct', 2, 'tense.perfect_vs_past_compare', { prompt: { en: 'I have visited Puri in 2022.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I visited Puri in 2022.', 'I went to Puri in 2022.'] }, 'সাল — V2।'),
        q('translate', 2, 'tense.perfect_vs_past_compare', { prompt: { bn: 'আমি এখনো ফলটা দেখিনি।' }, accept: ['I have not seen the result yet.', 'I have not yet seen the result.', 'I have not checked the result yet.'] }, 'yet — present perfect — এই নিয়ম।'),
        q('translate', 3, 'tense.perfect_vs_past_compare', { prompt: { bn: 'চাকরিতে ঢোকার আগে আমি স্নাতক হয়েছিলাম।' }, accept: ['I had graduated before I joined the job.', 'I had graduated before joining the job.', 'Before I joined the job, I had graduated.', 'I had completed my graduation before I joined the job.'] }, 'আরেক কাজের আগে — had + V3।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Choosing a future form', bn: 'ভবিষ্যতের কোন রূপ বাছব' },
      minutes: 12,
      concepts: ['tense.future_forms_compare'],
      learn: 'ভবিষ্যৎ বলার ছয় রূপ: **will + V1** (এখনই সিদ্ধান্ত, অনুমান, প্রতিশ্রুতি), **going to** (আগের ইচ্ছা, সামনে প্রমাণ), **present continuous** (পাকা ব্যবস্থা), **present indefinite** (সূচি; আর if / when-এর পরে), **will be + -ing** (মুহূর্তে চলবে), **will have + V3** (মুহূর্তের আগে শেষ)। সংকেত শব্দ আর প্রসঙ্গ দেখে বাছো।',
      why: 'বাংলায় সব ভবিষ্যতে "-ব", তাই ইংরেজিতে সব জায়গায় will বসানো অভ্যাস। কিন্তু পরীক্ষার প্রশ্নে বিকল্পগুলোর মধ্যে সূক্ষ্ম পার্থক্য থাকে — timetable, প্রমাণ, at / by। এই অংশে ছ\'টা রূপ এক ছকে এনে বাছাইয়ের অনুশীলন।',
      concept: `বাংলায় "যাব" — ইংরেজিতে প্রসঙ্গ দেখে:
- এখনই ঠিক করলাম → I'll go.
- আগে থেকে ঠিক করা → I'm going to go.
- টিকিট কাটা, সময় ঠিক → I'm going (at 6).
- ট্রেনের সময় → The train goes at 6.
- কাল ছ'টায় পথে থাকব → I'll be going at 6.
- ছ'টার মধ্যে পৌঁছে যাব → I'll have reached by 6.`,
      explain: `**ছয় রূপ — এক ছকে:**

| রূপ | কখন | সংকেত / প্রসঙ্গ | উদাহরণ |
|---|---|---|---|
| will + V1 | এখনই সিদ্ধান্ত, অনুমান, প্রতিশ্রুতি | I think, probably, OK, I promise | OK, I**'ll** call him now. |
| be going to + V1 | আগের ইচ্ছা, সামনে প্রমাণ | Look!, already decided | Look at the sky — it**'s going to** rain. |
| present continuous | পাকা ব্যবস্থা | দিন-সময় ঠিক, টিকিট কাটা | I**'m flying** to Delhi on Friday. |
| present indefinite | সূচি; if / when-এর পরে | timetable, schedule; if, when, as soon as | The flight **leaves** at 9. If it **rains**, … |
| will be + -ing | মুহূর্তে চলবে; ভদ্র প্রশ্ন | at this time tomorrow, at 10 | At 10, I**'ll be sitting** in the exam hall. |
| will have + V3 | মুহূর্তের আগে শেষ | by, by the time | By noon, I**'ll have finished**. |

**একই বাক্য, আলাদা ভাব:**
- I**'ll help** you. (এখনই কথা দিলাম)
- I**'m going to help** him with the shifting. (আগে থেকে ঠিক)
- I**'m helping** him on Sunday. (রবিবার ঠিক হয়ে আছে)

**কৌশল:** প্রথমে সংকেত শব্দ খোঁজো — by → will have; at + সময় → will be + -ing; timetable / if / when → present; Look! / প্রমাণ → going to। সংকেত না থাকলে প্রসঙ্গ — আগে থেকে ঠিক? going to / continuous। এখনই? will।

**অনুবাদের সময়:** "ঠিক আছে, আমি এখনই ওকে ফোন করছি" — OK, I'll call him now; "আমি শুক্রবার প্লেনে দিল্লি যাচ্ছি (টিকিট কাটা)" — I'm flying to Delhi on Friday; "ফ্লাইট ন'টায় ছাড়বে" — The flight leaves at nine।

**পরীক্ষার ফাঁদ:** if / when অংশে will — If he will come ✗। আর by + সময়ে will + V1 — By noon I will finish (দুর্বল) → I will have finished।`,
      rules: [
        { formula: 'by → will have + V3 · at + time → will be + V-ing', note: 'by-তে শেষ, at-এ চলবে।' },
        { formula: 'timetable / if / when → present · evidence / plan → going to · now decision → will', note: 'সূচি ও শর্তে present; প্রমাণ বা পরিকল্পনায় going to; এখনকার সিদ্ধান্তে will।' },
      ],
      examples: [
        ex('ঠিক আছে, আমি এখনই ওকে ফোন করছি।', 'OK, I\'ll call him now.', 'এখনই সিদ্ধান্ত।'),
        ex('আকাশ দেখো — বৃষ্টি নামবে।', 'Look at the sky — it\'s going to rain.', 'প্রমাণ।'),
        ex('আমি শুক্রবার প্লেনে দিল্লি যাচ্ছি।', 'I\'m flying to Delhi on Friday.', 'পাকা ব্যবস্থা।'),
        ex('ফ্লাইট ন\'টায় ছাড়বে।', 'The flight leaves at nine.', 'সূচি।'),
        ex('দশটায় আমি পরীক্ষার হলে বসে থাকব।', 'At ten, I\'ll be sitting in the exam hall.', 'মুহূর্তে চলবে।'),
        ex('দুপুরের মধ্যে আমি শেষ করে ফেলব।', 'By noon, I\'ll have finished.', 'মুহূর্তের আগে শেষ।'),
      ],
      translate: [
        { bn: 'ঠিক আছে, আমি এখনই ওকে ফোন করছি।', en: 'OK, I will call him now.', note: 'এখনই সিদ্ধান্ত — will।' },
        { bn: 'ফ্লাইট ন\'টায় ছাড়বে।', en: 'The flight leaves at nine.', note: 'সূচি — present।' },
        { bn: 'আমি শুক্রবার প্লেনে দিল্লি যাচ্ছি।', en: 'I am flying to Delhi on Friday.' },
        { bn: 'দুপুরের মধ্যে আমি শেষ করে ফেলব।', en: 'I will have finished by noon.' },
      ],
      rightWrong: [
        { wrong: 'If he will come, I will tell him.', right: 'If he comes, I will tell him.', why: 'if-এর পরে present।' },
        { wrong: 'By noon, I will finish the report.', right: 'By noon, I will have finished the report.', why: 'by — will have + V3 — এই নিয়ম।' },
        { wrong: 'Look at the sky! It will rain.', right: 'Look at the sky! It is going to rain.', why: 'প্রমাণ — going to।' },
      ],
      mistakes: [
        { title: 'সব ভবিষ্যতে will', body: 'টিকিট কাটা যাত্রা, সূচি, প্রমাণ — এগুলোয় will দুর্বল বা ভুল। **I\'m flying on Friday. The flight leaves at 9. It\'s going to rain.**' },
        { title: 'at আর by গুলিয়ে ফেলা', body: '**At** noon I\'ll **be working** (চলবে) — **By** noon I\'ll **have finished** (শেষ)। একটা ছোট শব্দেই tense বদলায়।' },
      ],
      realLife: 'অফিসে: **"The meeting starts at 11. I\'m meeting the client at 2. By 5, I\'ll have sent the report. If anything changes, I\'ll call you."**',
      revision: [
        'এখনই সিদ্ধান্ত — will; আগের ইচ্ছা / প্রমাণ — going to।',
        'পাকা ব্যবস্থা — present continuous; সূচি — present।',
        'at + সময় — will be + -ing; by — will have + V3।',
        'if / when-এর পরে present।',
      ],
      items: [
        q('mcq', 1, 'tense.future_forms_compare', { prompt: { en: 'The flight ___ at nine tomorrow.', bn: 'সূচি।' }, options: ['leaves', 'is going to leave', 'will be leaving'], answer: 0, whyWrong: [null, 'সূচিতে present indefinite।', 'সূচিতে present indefinite।'] }, 'সূচি — present।'),
        q('mcq', 1, 'tense.future_forms_compare', { prompt: { en: 'A: The phone is ringing. B: OK, I ___ it.', bn: 'এখনই সিদ্ধান্ত।' }, options: ['am going to answer', 'will answer', 'answer'], answer: 1, whyWrong: ['আগের পরিকল্পনা নয়।', null, 'ভবিষ্যৎ বোঝায় না।'] }, 'এখনই সিদ্ধান্ত — will।'),
        q('mcq', 2, 'tense.future_forms_compare', { prompt: { en: 'I ___ to Delhi on Friday. I have the ticket.', bn: 'পাকা ব্যবস্থা।' }, options: ['will fly', 'am flying', 'fly'], answer: 1, whyWrong: ['ব্যবস্থা পাকা — continuous ভালো।', null, 'ব্যক্তিগত ব্যবস্থা — সূচি নয়।'] }, 'পাকা ব্যবস্থা — present continuous।'),
        q('mcq', 2, 'tense.future_forms_compare', { prompt: { en: 'By noon, I ___ the report.', bn: '"দুপুরের মধ্যে রিপোর্টটা শেষ করে ফেলব।"' }, options: ['will finish', 'will have finished', 'will be finishing'], answer: 1, whyWrong: ['by — perfect — এই নিয়ম।', null, 'by — শেষ, চলমান নয়।'] }, 'by — will have + V3 — এই নিয়ম।'),
        q('mcq', 3, 'tense.future_forms_compare', { prompt: { en: 'At ten tomorrow, I ___ in the exam hall.', bn: '"কাল দশটায় আমি পরীক্ষার হলে বসে থাকব।"' }, options: ['will sit', 'will be sitting', 'will have sat'], answer: 1, whyWrong: ['at — চলমান।', null, 'at — শেষ নয়, চলমান।'] }, 'at — will be + -ing — এই নিয়ম।'),
        q('mcq', 3, 'tense.future_forms_compare', { prompt: { en: 'If he ___ tomorrow, I will tell him everything.', bn: 'ঠিক রূপ বাছো (come)।' }, options: ['will come', 'comes', 'is going to come'], answer: 1, whyWrong: ['if-এর পরে will নয়।', null, 'if-এর পরে present।'] }, 'if + present — এই নিয়ম।'),
        q('fill', 1, 'tense.future_forms_compare', { prompt: { en: 'Look at the sky — it is ___ to rain.', bn: '"আকাশ দেখো — বৃষ্টি নামবে।"' }, accept: ['going'] }, 'প্রমাণ — going to।'),
        q('fill', 2, 'tense.future_forms_compare', { prompt: { en: 'At ten, I will be ___ in the exam hall. (sit)', bn: '"দশটায় আমি পরীক্ষার হলে বসে থাকব।"' }, accept: ['sitting'] }, 'at — will be + -ing — এই নিয়ম।'),
        q('error', 2, 'tense.future_forms_compare', { prompt: TAP, segments: ['If he will come', 'tomorrow,', 'I will tell him.'], wrong: 0, fix: 'If he comes' }, 'if + present — এই নিয়ম।'),
        q('error', 3, 'tense.future_forms_compare', { prompt: TAP, segments: ['By the time you arrive,', 'I will finish', 'all the work.'], wrong: 1, fix: 'I will have finished' }, 'by the time — will have + V3 — এই নিয়ম।'),
        q('correct', 2, 'tense.future_forms_compare', { prompt: { en: 'Look at the sky! It will rain.', bn: 'সবচেয়ে ভালো রূপে লেখো।' }, accept: ['Look at the sky! It is going to rain.'] }, 'প্রমাণ — going to।'),
        q('translate', 2, 'tense.future_forms_compare', { prompt: { bn: 'ফ্লাইট ন\'টায় ছাড়বে।' }, accept: ['The flight leaves at nine.', 'The flight departs at nine.', 'The flight leaves at 9.'] }, 'সূচি — present।'),
        q('translate', 3, 'tense.future_forms_compare', { prompt: { bn: 'আমি শুক্রবার প্লেনে দিল্লি যাচ্ছি।' }, accept: ['I am flying to Delhi on Friday.', 'I am going to Delhi by plane on Friday.', 'I am going to fly to Delhi on Friday.', 'On Friday, I am flying to Delhi.'] }, 'পাকা ব্যবস্থা — present continuous।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Choosing the tense from time words: all twelve in one table', bn: 'সময়ের শব্দ দেখে tense বাছাই: বারোটা tense এক ছকে' },
      minutes: 14,
      concepts: ['tense.choose_from_time_words'],
      learn: 'বাক্যের **সময়ের শব্দ** (time words) প্রায় সবসময় tense বলে দেয়: every day → present indefinite; now → present continuous; just / yet / since → present perfect; for … now → present perfect continuous; yesterday / ago → past indefinite; while / at ten yesterday → past continuous; before / by the time (অতীত) → past perfect; tomorrow → future; by + ভবিষ্যৎ → future perfect। এই অংশে বারোটা tense এক ছকে।',
      why: 'পরীক্ষার fill in the blanks-এ সময়ের শব্দই আসল সংকেত — প্রশ্নকর্তা ইচ্ছে করেই রাখেন। সংকেতগুলো এক তালিকায় মুখস্থ থাকলে বেশিরভাগ প্রশ্ন দশ সেকেন্ডে হয়ে যায়। আর বারোটা tense এক ছকে দেখলে পুরো ব্যবস্থাটা একসঙ্গে বোঝা যায়।',
      concept: `শূন্যস্থান পূরণের তিন ধাপ:
১. বাক্যে সময়ের শব্দ খোঁজো (yesterday, since, by, now …)
২. সেই শব্দ কোন tense-এর সংকেত — তালিকা থেকে মেলাও
৩. কর্তা দেখে সাহায্যকারী ঠিক করো (is / are, has / have, was / were)

উদাহরণ: "She ___ (live) here since 2015." → since → present perfect → she → **has lived**।`,
      explain: `**বারোটা tense — এক ছকে (ক্রিয়া: play):**

| | Indefinite | Continuous | Perfect | Perfect Continuous |
|---|---|---|---|---|
| **Present** | play / plays | am / is / are playing | have / has played | have / has been playing |
| **Past** | played | was / were playing | had played | had been playing |
| **Future** | will play | will be playing | will have played | will have been playing |

**সময়ের শব্দ → tense:**

| সময়ের শব্দ | tense | উদাহরণ |
|---|---|---|
| every day, always, usually, often, never (অভ্যাস) | present indefinite | He **plays** every day. |
| now, at the moment, Look!, Listen!, these days | present continuous | He **is playing** now. |
| just, already, yet, ever, never, so far, recently, since, for (stative) | present perfect | He **has** just **played**. |
| for / since + এখনো চলছে, How long …? | present perfect continuous | He **has been playing** for two hours. |
| yesterday, last …, ago, in 2019, When …? | past indefinite | He **played** yesterday. |
| at ten yesterday, while, when + হঠাৎ ঘটনা | past continuous | He **was playing** at ten yesterday. |
| before / after / by the time (অতীত), already (অতীতের গল্পে) | past perfect | He **had played** before I came. |
| for + অতীতের মুহূর্ত পর্যন্ত | past perfect continuous | He **had been playing** for an hour when it rained. |
| tomorrow, next …, soon, I think, probably | future indefinite | He **will play** tomorrow. |
| at this time tomorrow, at ten tomorrow | future continuous | He **will be playing** at ten tomorrow. |
| by + ভবিষ্যৎ সময়, by the time (ভবিষ্যৎ) | future perfect | He **will have played** by evening. |
| for + by + ভবিষ্যৎ মুহূর্ত | future perfect continuous | He **will have been playing** for two hours by six. |

**ফাঁদ শব্দ:**
- **never** — অভ্যাসে present indefinite (He never smokes), অভিজ্ঞতায় present perfect (I have never seen snow)।
- **for** — যেকোনো perfect continuous-এ, আবার past-এও (I lived there for two years)।
- **already** — বর্তমানে present perfect, অতীতের গল্পে past perfect।

**কৌশল:** তিন ধাপ — সময়ের শব্দ → tense → কর্তা অনুযায়ী সাহায্যকারী। সময়ের শব্দ না থাকলে প্রসঙ্গ দেখো।

**অনুবাদের সময়:** বাংলা বাক্যেও সময়ের শব্দ আগে খুঁজে নাও — কাল, গতকাল, এখন, থেকে, ধরে, মধ্যে, আগেই। এই শব্দগুলোর ইংরেজি জোড় (yesterday, now, since, for, by, before) সঙ্গে সঙ্গে tense ঠিক করে দেয়, তারপর ক্রিয়ার রূপ বসানো সহজ হয়ে যায়।

**পরীক্ষার ফাঁদ:** দুটো সংকেত একসঙ্গে — "for two hours" আর "when it rained" — মিলিয়ে past perfect continuous। একটা সংকেত দেখেই উত্তর দিয়ো না, পুরো বাক্য পড়ো।`,
      rules: [
        { formula: 'time word → tense → auxiliary by subject', note: 'সময়ের শব্দ দেখে tense, কর্তা দেখে সাহায্যকারী।' },
        { formula: 'yesterday / ago → V2 · since / just / yet → have + V3 · by + future → will have + V3', note: 'প্রধান তিন সংকেত মনে রাখো।' },
      ],
      examples: [
        ex('সে রোজ খেলে।', 'He plays every day.', 'every day — present indefinite — এই নিয়ম।'),
        ex('সে দু\'ঘণ্টা ধরে খেলছে।', 'He has been playing for two hours.', 'for + এখনো — present perfect continuous।'),
        ex('কাল দশটায় সে খেলছিল।', 'He was playing at ten yesterday.', 'at ten yesterday — past continuous — এই নিয়ম।'),
        ex('আমি আসার আগেই সে খেলে ফেলেছিল।', 'He had played before I came.', 'before (অতীত) — past perfect।'),
        ex('সন্ধের মধ্যে সে খেলে ফেলবে।', 'He will have played by evening.', 'by + ভবিষ্যৎ — future perfect।'),
        ex('বৃষ্টি নামার আগে সে এক ঘণ্টা ধরে খেলছিল।', 'He had been playing for an hour when it rained.', 'for + অতীত মুহূর্ত।'),
      ],
      translate: [
        { bn: 'সে ২০১৫ সাল থেকে এখানে থাকে।', en: 'She has lived here since 2015.', note: 'since — present perfect — এই নিয়ম।' },
        { bn: 'কাল এই সময় আমরা খেলতে থাকব।', en: 'At this time tomorrow, we will be playing.', note: 'at this time tomorrow — future continuous — এই নিয়ম।' },
        { bn: 'সে দু\'দিন আগে এসেছে।', en: 'He came two days ago.' },
        { bn: 'বাবা কখনো সিগারেট খান না।', en: 'Father never smokes.' },
      ],
      rightWrong: [
        { wrong: 'She lives here since 2015.', right: 'She has lived here since 2015.', why: 'since — present perfect — এই নিয়ম।' },
        { wrong: 'He has come two days ago.', right: 'He came two days ago.', why: 'ago — V2 — এই নিয়ম।' },
        { wrong: 'He will play by evening (finished).', right: 'He will have played by evening.', why: 'by + ভবিষ্যৎ — future perfect।' },
      ],
      mistakes: [
        { title: 'একটা সংকেত দেখেই উত্তর', body: '"He ___ (play) for an hour when it started raining." — শুধু for দেখে has been playing ✗। when it started (অতীত) মিলিয়ে: **had been playing**।' },
        { title: 'সাহায্যকারী কর্তার সঙ্গে না মেলানো', body: 'tense ঠিক, কিন্তু **She have lived, They has gone, I were playing** — শেষ ধাপে কর্তা মিলিয়ে নাও: **She has lived, They have gone, I was playing**।' },
      ],
      realLife: 'পরীক্ষার হলে: সময়ের শব্দে দাগ দাও → tense ঠিক করো → কর্তা মিলিয়ে সাহায্যকারী বসাও। প্রতিটা শূন্যস্থানে এই তিন ধাপ।',
      revision: [
        'বারোটা tense = ৩ কাল × ৪ রূপ।',
        'সময়ের শব্দ → tense → কর্তা অনুযায়ী সাহায্যকারী।',
        'yesterday / ago → V2; since / just / yet → have + V3 — এই নিয়ম।',
        'দুটো সংকেত থাকলে মিলিয়ে বাছো।',
      ],
      items: [
        q('mcq', 1, 'tense.choose_from_time_words', { prompt: { en: 'She ___ here since 2015.', bn: 'ঠিক রূপ বাছো (live)।' }, options: ['lives', 'has lived', 'lived'], answer: 1, whyWrong: ['since — present perfect — এই নিয়ম।', null, 'since + এখনো — present perfect।'] }, 'since — present perfect — এই নিয়ম।'),
        q('mcq', 1, 'tense.choose_from_time_words', { prompt: { en: 'He ___ two days ago.', bn: 'ঠিক রূপ বাছো (come)।' }, options: ['has come', 'came', 'had come'], answer: 1, whyWrong: ['ago — present perfect নয়।', null, 'তুলনার অতীত কাজ নেই।'] }, 'ago — V2 — এই নিয়ম।'),
        q('mcq', 2, 'tense.choose_from_time_words', { prompt: { en: 'At this time tomorrow, we ___.', bn: 'ঠিক রূপ বাছো (play)।' }, options: ['will play', 'will be playing', 'will have played'], answer: 1, whyWrong: ['at this time — চলমান।', null, 'by নয়, at।'] }, 'at this time tomorrow — will be + -ing — এই নিয়ম।'),
        q('mcq', 2, 'tense.choose_from_time_words', { prompt: { en: 'Father never ___.', bn: '"বাবা কখনো সিগারেট খান না।" (smoke, অভ্যাস)' }, options: ['smokes', 'has never smoked', 'is smoking'], answer: 0, whyWrong: [null, 'অভ্যাস — present indefinite।', 'অভ্যাসে continuous নয়।'] }, 'অভ্যাসে never — present indefinite।'),
        q('mcq', 3, 'tense.choose_from_time_words', { prompt: { en: 'He ___ for an hour when it started raining.', bn: 'ঠিক রূপ বাছো (play)।' }, options: ['has been playing', 'had been playing', 'was played'], answer: 1, whyWrong: ['when it started — অতীত।', null, 'passive নয়।'] }, 'for + অতীত মুহূর্ত — had been + -ing।'),
        q('mcq', 3, 'tense.choose_from_time_words', { prompt: { en: 'By the end of this month, they ___ the bridge.', bn: 'ঠিক রূপ বাছো (complete)।' }, options: ['will complete', 'will have completed', 'have completed'], answer: 1, whyWrong: ['by — future perfect ভালো।', null, 'ভবিষ্যতের কথা।'] }, 'by + ভবিষ্যৎ — will have + V3।'),
        q('fill', 1, 'tense.choose_from_time_words', { prompt: { en: 'He was ___ at ten yesterday. (play)', bn: '"কাল দশটায় সে খেলছিল।"' }, accept: ['playing'] }, 'at ten yesterday — was + -ing — এই নিয়ম।'),
        q('fill', 2, 'tense.choose_from_time_words', { prompt: { en: 'He had ___ before I came. (play)', bn: '"আমি আসার আগেই সে খেলে ফেলেছিল।"' }, accept: ['played'] }, 'before (অতীত) — had + V3।'),
        q('error', 2, 'tense.choose_from_time_words', { prompt: TAP, segments: ['My uncle', 'lives in Delhi', 'since 2019.'], wrong: 1, fix: 'has lived in Delhi' }, 'since — present perfect — এই নিয়ম।'),
        q('error', 3, 'tense.choose_from_time_words', { prompt: TAP, segments: ['The students', 'have went', 'home an hour ago.'], wrong: 1, fix: 'went' }, 'ago — V2 — এই নিয়ম।'),
        q('correct', 2, 'tense.choose_from_time_words', { prompt: { en: 'She lives here since 2015.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She has lived here since 2015.', 'She has been living here since 2015.'] }, 'since — present perfect — এই নিয়ম।'),
        q('translate', 2, 'tense.choose_from_time_words', { prompt: { bn: 'সে দু\'দিন আগে এসেছে।' }, accept: ['He came two days ago.', 'She came two days ago.', 'He arrived two days ago.', 'She arrived two days ago.'] }, 'ago — V2 — এই নিয়ম।'),
        q('translate', 3, 'tense.choose_from_time_words', { prompt: { bn: 'সে ২০১৫ সাল থেকে এখানে থাকে।' }, accept: ['She has lived here since 2015.', 'He has lived here since 2015.', 'She has been living here since 2015.', 'He has been living here since 2015.'] }, 'since — present perfect — এই নিয়ম।'),
      ],
    }),
  ],
};
