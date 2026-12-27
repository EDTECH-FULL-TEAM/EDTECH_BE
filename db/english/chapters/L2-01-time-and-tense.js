'use strict';

/**
 * L2-01 Understanding Time and Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: time vs tense, the 3 × 4 map of tenses, the verb forms each tense needs (V1, V2, V3, -ing), and Bengali verb
 * endings mapped to English tenses. Each tense in depth → L2-02 … L2-13; choosing between tenses → L2-14.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-01-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-01',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Tense মানে ক্রিয়ার রূপ দেখে কাজের সময় আর অবস্থা বোঝা। এই অধ্যায়ে সময় আর tense-এর পার্থক্য, তিন কাল × চার রূপ = ১২টা tense-এর মানচিত্র, কোন tense-এ ক্রিয়ার কোন রূপ (V1, V2, V3, -ing) লাগে, আর বাংলার "করি / করছি / করেছি / করেছিলাম / করব" কোন ইংরেজি tense-এ যায়।',
    en: 'Time vs tense, the twelve tenses as a 3 × 4 map, the verb forms they need, and Bengali verb endings mapped to English tenses.',
  },
  prerequisites: ['L1-03'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Time and tense are not the same', bn: 'সময় আর tense এক জিনিস নয়' },
      minutes: 10,
      concepts: ['tense.time_vs_tense'],
      learn: '**সময় (time)** হল বাস্তবের ব্যাপার — অতীত, বর্তমান, ভবিষ্যৎ। **Tense** হল ব্যাকরণের ব্যাপার — **ক্রিয়ার রূপ** দেখে সময় বোঝানো: I **go** / I **went** / I **will go**। সময় তিনটে, কিন্তু ইংরেজিতে প্রতিটা সময়ের ভেতরে কাজের **অবস্থা** (সাধারণ, চলছে, শেষ হয়েছে, অনেকক্ষণ ধরে চলছে) আলাদা রূপে বলা যায়।',
      why: 'WBCS, Police SI, Clerkship — সব পরীক্ষার English অংশের বড় ভাগ tense-নির্ভর: fill in the blanks, error spotting, sentence improvement। tense-এর মানচিত্র মাথায় না থাকলে প্রতিটা প্রশ্ন আলাদা মুখস্থ করতে হয়; মানচিত্র থাকলে নিয়ম একটাই।',
      concept: `বাংলায়ও আমরা ক্রিয়া বদলে সময় বোঝাই: "আমি **যাই**" — "আমি **গেলাম**" — "আমি **যাব**"।

কিন্তু মনে রাখো: সময় আর tense সবসময় এক নয়।
- "ট্রেন কাল সকাল ছ'টায় **ছাড়ে**।" — সময় ভবিষ্যৎ, ক্রিয়া বর্তমানের রূপে। ইংরেজিতেও: The train **leaves** at six tomorrow.
- "আমি এই মাত্র **খেয়েছি**।" — কাজ অতীতে শেষ, কিন্তু ফল এখন — ইংরেজিতে present perfect: I **have** just **eaten**.

তাই tense চিনতে **ক্রিয়ার রূপ** দেখো, শুধু সময় নয়।`,
      explain: `**সময় বনাম tense:**

| | সময় (time) | tense |
|---|---|---|
| কী | বাস্তবে কাজটা কখন | ক্রিয়ার কোন রূপ |
| কয়টা | ৩ — অতীত, বর্তমান, ভবিষ্যৎ | ১২ — ৩ কাল × ৪ রূপ |
| দেখে চেনা | yesterday, now, tomorrow | went, is going, has gone |

**সময় আর tense আলাদা হওয়ার উদাহরণ:**
- The exam **starts** next Monday. — ভবিষ্যৎ সময়, present indefinite (সূচি / টাইমটেবিল)।
- I **am meeting** him tonight. — ভবিষ্যৎ সময়, present continuous (পাকা পরিকল্পনা)।
- If it **rains** tomorrow, we will stay home. — ভবিষ্যৎ সময়, কিন্তু if-এর পরে present (L2-10)।
- I **have lost** my pen. — কাজ অতীতে, tense present perfect (ফল এখনো — কলম নেই)।

**ক্রিয়াই সব বলে দেয়:** একই বাক্যে শুধু ক্রিয়া বদলালে মানে বদলায়:
- She **cooks** rice. (রোজ রাঁধে)
- She **is cooking** rice. (এখন রাঁধছে)
- She **has cooked** rice. (রান্না হয়ে গেছে)
- She **cooked** rice. (রেঁধেছিল — অতীতে, শেষ)

**কৌশল:** বাক্যে সময়ের শব্দ (yesterday, now, since, by tomorrow) সংকেত দেয়, কিন্তু শেষ কথা বলে ক্রিয়ার রূপ। পরীক্ষায় শূন্যস্থান পূরণের সময় আগে সময়ের শব্দ খোঁজো, তারপর ঠিক করো কাজটা সাধারণ, চলমান, নাকি শেষ।

**অনুবাদের সময়:** বাংলা ক্রিয়ার শেষাংশ (-ই, -ছি, -েছি, -লাম, -ব) দেখে আগে ঠিক করো কাজের অবস্থা কী, তারপর ইংরেজি tense বাছো — শব্দ ধরে ধরে নয়।`,
      rules: [
        { formula: 'time = past / present / future · tense = form of the verb', note: 'সময় বাস্তবের, tense ক্রিয়ার রূপের ব্যাপার।' },
        { formula: 'The train leaves at six tomorrow. (present form, future time)', note: 'সূচির কথায় ভবিষ্যৎ সময়েও বর্তমানের রূপ।' },
      ],
      examples: [
        ex('সে রোজ ভাত রাঁধে।', 'She cooks rice every day.', 'সাধারণ বর্তমান — অভ্যাস।'),
        ex('সে এখন ভাত রাঁধছে।', 'She is cooking rice now.', 'ঘটমান বর্তমান — এখন চলছে।'),
        ex('সে ভাত রেঁধে ফেলেছে।', 'She has cooked rice.', 'পুরাঘটিত বর্তমান — শেষ, ফল এখন।'),
        ex('সে কাল ভাত রেঁধেছিল।', 'She cooked rice yesterday.', 'সাধারণ অতীত।'),
        ex('পরীক্ষা পরের সোমবার শুরু হচ্ছে।', 'The exam starts next Monday.', 'সূচি — ভবিষ্যৎ সময়ে বর্তমান রূপ।'),
        ex('আমি আমার কলম হারিয়ে ফেলেছি।', 'I have lost my pen.', 'কাজ অতীতে, ফল এখন — present perfect।'),
      ],
      translate: [
        { bn: 'ট্রেন কাল সকাল ছ\'টায় ছাড়ে।', en: 'The train leaves at six tomorrow morning.', note: 'সূচি — বর্তমান রূপ।' },
        { bn: 'সে এখন চিঠি লিখছে।', en: 'She is writing a letter now.', note: 'এখন চলছে — ঘটমান বর্তমান।' },
        { bn: 'আমি কাজটা শেষ করেছি।', en: 'I have finished the work.' },
        { bn: 'আমরা কাল সিনেমা দেখলাম।', en: 'We saw a film yesterday.' },
      ],
      rightWrong: [
        { wrong: 'She is cooking rice every day.', right: 'She cooks rice every day.', why: 'রোজকার অভ্যাস — সাধারণ বর্তমান।' },
        { wrong: 'I have lost my pen yesterday.', right: 'I lost my pen yesterday.', why: 'yesterday থাকলে সাধারণ অতীত।' },
        { wrong: 'The exam will starts next Monday.', right: 'The exam starts next Monday.', why: 'সূচির কথায় বর্তমান রূপ; will-এর পরে s তো নয়ই।' },
      ],
      mistakes: [
        { title: 'সময়ের শব্দ দেখে tense ধরে নেওয়া', body: '"tomorrow" দেখলেই will — সবসময় নয়। সূচি বা টাইমটেবিলে বর্তমান রূপ: **The shop opens at ten tomorrow.** ক্রিয়ার কাজ আর অবস্থা দেখে tense বাছো।' },
        { title: '"করেছি" মানেই অতীত ভাবা', body: '"আমি খেয়েছি" — কাজ শেষ, কিন্তু ফল এখনো (পেট ভরা)। ইংরেজিতে **I have eaten** (present perfect), **I ate** নয় — যদি না সঙ্গে yesterday-র মতো অতীতের সময় থাকে।' },
      ],
      realLife: 'নোটিসে: **"The office remains closed on Sunday."** অফিসে: **"I have sent the file. Please check."** ফোনে: **"I am coming in ten minutes."** — তিনটে বাক্য, তিনটে আলাদা tense।',
      revision: [
        'সময় তিনটে, tense বারোটা।',
        'tense চেনো ক্রিয়ার রূপ দেখে।',
        'সূচির কথায় ভবিষ্যৎ সময়েও বর্তমান রূপ।',
        'কাজ শেষ, ফল এখন — present perfect।',
      ],
      items: [
        q('mcq', 1, 'tense.time_vs_tense', { prompt: { bn: 'Tense কী দেখে বোঝা যায়?' }, options: ['বাক্যের কর্তা দেখে', 'ক্রিয়ার রূপ দেখে', 'বাক্যের দৈর্ঘ্য দেখে'], answer: 1, whyWrong: ['কর্তা সময় বলে না।', null, 'দৈর্ঘ্যের সঙ্গে tense-এর সম্পর্ক নেই।'] }, 'tense চেনা যায় **ক্রিয়ার রূপ** দেখে, অর্থাৎ কাজ বোঝানো শব্দটা কেমন চেহারায় আছে। যেমন: play আর played আলাদা tense দেখায়।'),
        q('mcq', 1, 'tense.time_vs_tense', { prompt: { bn: 'ইংরেজিতে মোট কয়টা tense?' }, options: ['৩টে', '৬টা', '১২টা'], answer: 2, whyWrong: ['৩টে হল সময়।', 'প্রতি কালে ৪টে রূপ।', null] }, 'সময় তিনটে (বর্তমান, অতীত, ভবিষ্যৎ), আর প্রতি সময়ে ক্রিয়ার চার রকম রূপ, তাই মোট **১২টা** tense। যেমন বর্তমানের চারটের একটা: I am reading.'),
        q('mcq', 2, 'tense.time_vs_tense', { prompt: { en: 'She ___ rice every day.', bn: '"সে রোজ ভাত রাঁধে।"' }, options: ['is cooking', 'cooks', 'has cooked'], answer: 1, whyWrong: ['রোজকার অভ্যাসে -ing নয়।', null, 'কাজ শেষের কথা নয়।'] }, 'every day মানে রোজকার অভ্যাস, তাই সাধারণ বর্তমান; কর্তা She একজন বলে cook-এ s বসে **cooks**। যেমন: He reads the newspaper every morning.'),
        q('mcq', 2, 'tense.time_vs_tense', { prompt: { en: 'The bank ___ at ten tomorrow.', bn: 'সূচির কথা — কোনটি সবচেয়ে ভালো?' }, options: ['opens', 'opened', 'has opened'], answer: 0, whyWrong: [null, 'ভবিষ্যতের কথায় অতীত নয়।', 'কাজ শেষের কথা নয়।'] }, 'ব্যাঙ্ক খোলার সময় বাঁধা সূচি, তাই tomorrow থাকলেও সাধারণ বর্তমান **opens** সবচেয়ে ভালো। যেমন: The train leaves at five tomorrow.'),
        q('mcq', 3, 'tense.time_vs_tense', { prompt: { bn: '"I have lost my wallet." — কাজটা কখন ঘটেছে?' }, options: ['এখন চলছে', 'অতীতে ঘটেছে, ফল এখনো আছে', 'ভবিষ্যতে ঘটবে'], answer: 1, whyWrong: ['চলমান হলে -ing হত।', null, 'ভবিষ্যৎ নয়।'] }, '**have lost** হল present perfect: হারানোটা আগে ঘটেছে, কিন্তু ফল এখনো আছে, মানিব্যাগটা এখনো নেই। যেমন: She has broken her glasses.'),
        q('mcq', 3, 'tense.time_vs_tense', { prompt: { bn: 'কোন বাক্যে সময় ভবিষ্যৎ কিন্তু ক্রিয়া বর্তমান রূপে?' }, options: ['I am meeting my uncle tonight.', 'I met my uncle last night.', 'I meet my uncle every Sunday.'], answer: 0, whyWrong: [null, 'এটা অতীত সময়।', 'এটা রোজকার অভ্যাস।'] }, 'tonight ভবিষ্যতের সময়, অথচ **am meeting** বর্তমানের রূপ; আগে থেকে ঠিক করা পরিকল্পনা এভাবে বলা যায়। যেমন: We are leaving tomorrow.'),
        q('fill', 1, 'tense.time_vs_tense', { prompt: { en: 'She is ___ a letter now.', bn: '"সে এখন চিঠি লিখছে।"' }, accept: ['writing'] }, 'now মানে কাজটা এই মুহূর্তে চলছে, আর is আগে থেকেই আছে, তাই write-এর সঙ্গে ing: **writing**। যেমন: He is reading a book now.'),
        q('fill', 2, 'tense.time_vs_tense', { prompt: { en: 'We ___ a film yesterday.', bn: '"আমরা কাল সিনেমা দেখলাম।"' }, accept: ['saw', 'watched'] }, 'yesterday বলছে কাজটা শেষ হওয়া অতীতের, তাই ক্রিয়ার অতীত রূপ: see → **saw** বা watch → **watched**। যেমন: We visited the zoo yesterday.'),
        q('error', 2, 'tense.time_vs_tense', { prompt: TAP, segments: ['I have lost', 'my pen', 'yesterday.'], wrong: 0, fix: 'I lost' }, 'yesterday একটা নির্দিষ্ট অতীত সময়, তার সঙ্গে have/has বসে না; সাধারণ অতীত **I lost** হবে। যেমন: I met him yesterday.'),
        q('error', 3, 'tense.time_vs_tense', { prompt: TAP, segments: ['My mother', 'is cooking rice', 'every day.'], wrong: 1, fix: 'cooks rice' }, 'every day মানে রোজকার অভ্যাস, চলতে থাকা কাজ নয়; তাই is cooking নয়, **cooks** rice। যেমন: My father walks every morning.'),
        q('correct', 2, 'tense.time_vs_tense', { prompt: { en: 'The exam will starts next Monday.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The exam starts next Monday.', 'The exam will start next Monday.'] }, 'will-এর পরে ক্রিয়ায় s বসে না, তাই **will start**; আর বাঁধা সূচি বলে শুধু **starts**-ও ঠিক। যেমন: The school will open on Friday.'),
        q('translate', 2, 'tense.time_vs_tense', { prompt: { bn: 'সে এখন চিঠি লিখছে।' }, accept: ['She is writing a letter now.', 'He is writing a letter now.', 'She is now writing a letter.', 'He is now writing a letter.'] }, '"এখন লিখছে" মানে কাজ চলছে, তাই is + ক্রিয়ার ing রূপ: **is writing**। বাংলার "সে" he বা she দুটোই হয়। যেমন: He is playing now.'),
        q('translate', 3, 'tense.time_vs_tense', { prompt: { bn: 'আমি কাজটা শেষ করেছি।' }, accept: ['I have finished the work.', 'I have completed the work.', 'I have done the work.'] }, '"শেষ করেছি" মানে কাজ হয়ে গেছে আর ফল এখন সামনে, তাই have + ক্রিয়ার তৃতীয় রূপ: **have finished**। যেমন: I have cleaned the room.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Three times, four aspects: the twelve tenses', bn: 'তিন কাল, চার রূপ: বারোটা tense' },
      minutes: 14,
      concepts: ['tense.time_vs_tense'],
      learn: 'প্রতিটা কালের (present, past, future) চারটে রূপ: **indefinite** (সাধারণ), **continuous** (ঘটমান — চলছে), **perfect** (পুরাঘটিত — শেষ হয়েছে), **perfect continuous** (পুরাঘটিত ঘটমান — অনেকক্ষণ ধরে চলছে)। ৩ × ৪ = ১২। একটা ক্রিয়া দিয়ে পুরো ছকটা মুখস্থ করলে বাকি সব ক্রিয়ায় একই নিয়ম খাটে।',
      why: 'বারোটা tense আলাদা আলাদা মুখস্থ করলে গুলিয়ে যায়। ছক হিসেবে দেখলে বোঝা যায় — continuous মানেই be + -ing, perfect মানেই have + V3, perfect continuous মানেই have been + -ing। শুধু be / have-এর রূপ কাল অনুযায়ী বদলায়। পরীক্ষায় "Fill in with the correct tense" প্রশ্ন এই ছক দিয়েই দ্রুত সমাধান হয়।',
      concept: `বাংলায়ও এই চার রূপ আছে:
- সাধারণ: আমি **লিখি**
- ঘটমান: আমি **লিখছি**
- পুরাঘটিত: আমি **লিখেছি**
- পুরাঘটিত ঘটমান: আমি দু'ঘণ্টা **ধরে লিখছি**

ইংরেজিতে চার রূপের চাবি:
- indefinite — শুধু ক্রিয়া (write / wrote / will write)
- continuous — **be + -ing**
- perfect — **have + V3**
- perfect continuous — **have been + -ing**`,
      explain: `**বারোটা tense — একটা ক্রিয়া (write) দিয়ে:**

| | Indefinite | Continuous | Perfect | Perfect Continuous |
|---|---|---|---|---|
| **Present** | I **write** / he **writes** | I **am writing** | I **have written** | I **have been writing** |
| **Past** | I **wrote** | I **was writing** | I **had written** | I **had been writing** |
| **Future** | I **will write** | I **will be writing** | I **will have written** | I **will have been writing** |

**ছকের চাবি:**
- continuous = **be-এর রূপ + -ing**: am / is / are (present), was / were (past), will be (future)
- perfect = **have-এর রূপ + V3**: have / has (present), had (past), will have (future)
- perfect continuous = **have-এর রূপ + been + -ing**: have been / has been, had been, will have been

**প্রতিটা রূপের মানে এক কথায়:**

| রূপ | মানে | সংকেত শব্দ |
|---|---|---|
| indefinite | সাধারণ কাজ, অভ্যাস, সত্য | every day, always, yesterday, tomorrow |
| continuous | নির্দিষ্ট সময়ে চলছিল / চলছে / চলবে | now, at this moment, at 8 pm yesterday |
| perfect | কোনো সময়ের আগে শেষ | already, just, yet, before, by |
| perfect continuous | কোনো সময় পর্যন্ত অনেকক্ষণ ধরে চলছে | for two hours, since morning |

**কৌশল:** কোনো tense বানাতে দু'টো প্রশ্ন করো — (১) কোন কাল? (present / past / future) (২) কোন রূপ? (সাধারণ / চলছে / শেষ / অনেকক্ষণ ধরে)। উত্তর দুটো মেলালেই ছকের ঘরটা পাওয়া যায়।

**অনুবাদের সময়:** "আমি সকাল থেকে পড়ছি" — "থেকে" মানে since, "পড়ছি" অনেকক্ষণ ধরে চলছে, তাই present perfect continuous: I have been studying since morning। শুধু "পড়ছি" দেখে am studying লিখলে ভুল হবে।`,
      rules: [
        { formula: 'continuous = be + V-ing · perfect = have + V3', note: 'ঘটমান মানেই be + -ing, পুরাঘটিত মানেই have + V3।' },
        { formula: 'perfect continuous = have + been + V-ing', note: 'পুরাঘটিত ঘটমান — have been / had been / will have been + -ing।' },
      ],
      examples: [
        ex('আমি রোজ ডায়েরি লিখি।', 'I write a diary every day.', 'present indefinite — এই নিয়ম।'),
        ex('আমি এখন ডায়েরি লিখছি।', 'I am writing my diary now.', 'present continuous — এই নিয়ম।'),
        ex('আমি ডায়েরি লিখে ফেলেছি।', 'I have written my diary.', 'present perfect — এই নিয়ম।'),
        ex('আমি এক ঘণ্টা ধরে লিখছি।', 'I have been writing for an hour.', 'present perfect continuous — এই নিয়ম।'),
        ex('কাল রাত আটটায় আমি লিখছিলাম।', 'I was writing at eight last night.', 'past continuous — এই নিয়ম।'),
        ex('কাল এই সময়ে আমি লিখতে থাকব।', 'I will be writing at this time tomorrow.', 'future continuous — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'আমি সকাল থেকে পড়ছি।', en: 'I have been studying since morning.', note: 'থেকে + অনেকক্ষণ — present perfect continuous।' },
        { bn: 'সে চিঠিটা লিখে ফেলেছিল।', en: 'She had written the letter.', note: 'অতীতে শেষ — past perfect।' },
        { bn: 'আমরা কাল খেলব।', en: 'We will play tomorrow.' },
        { bn: 'তারা ফুটবল খেলছিল।', en: 'They were playing football.' },
      ],
      rightWrong: [
        { wrong: 'I am studying since morning.', right: 'I have been studying since morning.', why: 'since + অনেকক্ষণ ধরে — perfect continuous।' },
        { wrong: 'She has wrote a letter.', right: 'She has written a letter.', why: 'perfect-এ have + V3 (written)।' },
        { wrong: 'They was playing football.', right: 'They were playing football.', why: 'they-র সঙ্গে were।' },
      ],
      mistakes: [
        { title: 'perfect-এ V2 বসানো', body: '**has wrote, have went, had saw** — ভুল। perfect মানেই have + **V3**: has **written**, have **gone**, had **seen**।' },
        { title: '"…ছি" দেখলেই continuous', body: '"আমি দু\'বছর ধরে এখানে কাজ করছি" — I **am working** here for two years ভুল। সময়ের দৈর্ঘ্য (for / since) থাকলে: I **have been working** here for two years।' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"I have been preparing for WBCS for two years."** অফিসে: **"I was checking the files when you called."** পরিকল্পনায়: **"By March, I will have completed the syllabus."**',
      revision: [
        'চার রূপ: indefinite, continuous, perfect, perfect continuous।',
        'continuous = be + -ing; perfect = have + V3 — এই নিয়ম।',
        'perfect continuous = have been + -ing — এই নিয়ম।',
        'আগে কাল, তারপর রূপ — ছকের ঘর মেলাও।',
      ],
      items: [
        q('mcq', 1, 'tense.time_vs_tense', { prompt: { en: 'I am writing.', bn: 'এটি কোন tense?' }, options: ['present indefinite', 'present continuous', 'present perfect'], answer: 1, whyWrong: ['indefinite-এ -ing থাকে না।', null, 'perfect-এ have + V3।'] }, '**am + writing** (be + -ing) দেখলেই present continuous: কাজটা এখন চলছে। যেমন: He is reading.'),
        q('mcq', 1, 'tense.time_vs_tense', { prompt: { en: 'They had finished.', bn: 'এটি কোন tense?' }, options: ['past perfect', 'present perfect', 'past indefinite'], answer: 0, whyWrong: [null, 'present perfect-এ have / has।', 'past indefinite-এ শুধু V2।'] }, '**had + finished** (had + V3) মানে past perfect: অতীতের আরেক ঘটনার আগেই কাজটা শেষ। যেমন: She had left.'),
        q('mcq', 2, 'tense.time_vs_tense', { prompt: { bn: 'Future continuous-এর গঠন কোনটি?' }, options: ['will + V1', 'will be + V-ing', 'will have + V3'], answer: 1, whyWrong: ['এটা future indefinite।', null, 'এটা future perfect।'] }, 'ভবিষ্যৎ বোঝাতে will, আর কাজ চলতে থাকবে বোঝাতে be + -ing, তাই **will be + V-ing**। যেমন: I will be reading.'),
        q('mcq', 2, 'tense.time_vs_tense', { prompt: { en: 'She has been teaching here since 2015.', bn: 'এটি কোন tense?' }, options: ['present perfect', 'present perfect continuous', 'past perfect continuous'], answer: 1, whyWrong: ['been + -ing আছে।', null, 'has — বর্তমান।'] }, '**has been + teaching** মানে ২০১৫ থেকে শুরু হয়ে এখনো চলছে, তাই present perfect continuous। যেমন: It has been raining since morning.'),
        q('mcq', 3, 'tense.time_vs_tense', { prompt: { bn: '"I will have written" — কোন ঘরে?' }, options: ['future perfect', 'future continuous', 'future perfect continuous'], answer: 0, whyWrong: [null, 'continuous-এ be + -ing।', 'perfect continuous-এ been + -ing।'] }, 'will মানে ভবিষ্যৎ, আর **have + written** (V3) মানে কাজ শেষ; দুটো মিলে future perfect। যেমন: She will have reached by ten.'),
        q('mcq', 3, 'tense.time_vs_tense', { prompt: { en: 'I ___ here for two years.', bn: '"আমি দু\'বছর ধরে এখানে কাজ করছি।"' }, options: ['am working', 'have been working', 'was working'], answer: 1, whyWrong: ['for + সময়ের দৈর্ঘ্যে continuous নয়।', null, 'এখনো চলছে — অতীত নয়।'] }, 'দু\'বছর আগে শুরু হয়ে কাজটা এখনো চলছে, আর for two years সেই দৈর্ঘ্য বলছে, তাই **have been working**। যেমন: We have been living here for a month.'),
        q('fill', 1, 'tense.time_vs_tense', { prompt: { en: 'They ___ playing football.', bn: '"তারা ফুটবল খেলছিল।"' }, accept: ['were'] }, '"খেলছিল" মানে অতীতে কাজটা চলছিল; They-এর সঙ্গে বসে **were** + -ing। যেমন: We were watching TV.'),
        q('fill', 2, 'tense.time_vs_tense', { prompt: { en: 'She has ___ the letter.', bn: '"সে চিঠিটা লিখে ফেলেছে।" (write)' }, accept: ['written'] }, 'has-এর পরে ক্রিয়ার V3 বসে; write-এর V3 হলো **written** (wrote নয়)। যেমন: He has eaten the mango.'),
        q('fill', 3, 'tense.time_vs_tense', { prompt: { en: 'I have ___ studying since morning.', bn: '"আমি সকাল থেকে পড়ছি।"' }, accept: ['been'] }, 'সকাল থেকে শুরু হয়ে এখনো চলছে, তাই have আর studying-এর মাঝে **been** লাগে। যেমন: They have been playing since noon.'),
        q('error', 2, 'tense.time_vs_tense', { prompt: TAP, segments: ['My uncle', 'has went', 'to Delhi.'], wrong: 1, fix: 'has gone' }, 'has-এর পরে ক্রিয়ার তৃতীয় রূপ বসে; went দ্বিতীয় রূপ, তাই **has gone** হবে। go, went, gone। যেমন: She has gone home.'),
        q('error', 3, 'tense.time_vs_tense', { prompt: TAP, segments: ['We are living', 'in this town', 'since 2010.'], wrong: 0, fix: 'We have been living' }, 'since 2010 মানে তখন থেকে এখনো চলছে, তাই শুধু are living চলে না; **have been living** হবে। যেমন: He has been teaching since 2015.'),
        q('translate', 2, 'tense.time_vs_tense', { prompt: { bn: 'তারা ফুটবল খেলছিল।' }, accept: ['They were playing football.'] }, '"খেলছিল" অতীতে চলতে থাকা কাজ, আর They বহুবচন, তাই **were playing**। যেমন: They were singing.'),
        q('translate', 3, 'tense.time_vs_tense', { prompt: { bn: 'আমি সকাল থেকে পড়ছি।' }, accept: ['I have been studying since morning.', 'I have been reading since morning.', 'I have been studying since the morning.'] }, '"সকাল থেকে পড়ছি" মানে আগে শুরু হয়ে এখনো চলছে, তাই **have been** + ক্রিয়ার ing রূপ, সঙ্গে since। যেমন: I have been waiting since noon.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'The verb forms each tense needs', bn: 'কোন tense-এ ক্রিয়ার কোন রূপ' },
      minutes: 12,
      concepts: ['tense.time_vs_tense'],
      learn: 'প্রতিটা ক্রিয়ার পাঁচটা রূপ মনে রাখো: **V1** (মূল — go), **V1+s** (goes), **V2** (অতীত — went), **V3** (past participle — gone), **V-ing** (going)। কোন tense-এ কোনটা লাগে, সেটা নির্দিষ্ট: will, do / does / did আর modal-এর পরে **V1**; have / has / had-এর পরে **V3**; be-এর পরে **-ing**; অতীতের হ্যাঁ-বাচকে একা **V2**।',
      why: '"did went", "has wrote", "will goes", "is go" — tense-এর ভুলের বেশিরভাগই আসলে ভুল রূপ বসানোর ভুল। সাহায্যকারী ক্রিয়া দেখে পরের রূপ ঠিক করার অভ্যাস হলে error spotting প্রশ্নের অর্ধেক এক নজরে ধরা পড়ে।',
      concept: `বাংলায় ক্রিয়ার শেষাংশ বদলায়: যা**ই** — গে**লাম** — গি**য়েছি** — যা**চ্ছি**।

ইংরেজিতে ক্রিয়ার রূপ বদলায়, আর তার **আগের সাহায্যকারী** ঠিক করে দেয় কোন রূপ বসবে:
- **will / did / can** → go (V1)
- **has / had** → gone (V3)
- **is / was** → going (-ing)
- একা অতীতে → went (V2)`,
      explain: `**পাঁচটা রূপ:**

| V1 | V1+s | V2 | V3 | V-ing |
|---|---|---|---|---|
| go | goes | went | gone | going |
| write | writes | wrote | written | writing |
| eat | eats | ate | eaten | eating |
| play | plays | played | played | playing |
| cut | cuts | cut | cut | cutting |

**নিয়মিত (regular)** ক্রিয়ায় V2 = V3 = **-ed** (play → played → played)। **অনিয়মিত (irregular)** ক্রিয়ায় মুখস্থ করতে হয় (go → went → gone)। কিছু ক্রিয়ায় তিনটেই এক (cut, put, hit)।

**আগের শব্দ দেখে রূপ:**

| আগে কী আছে | পরে কোন রূপ | উদাহরণ |
|---|---|---|
| will / shall / modal (can, must …) | **V1** | will **go**, can **write** |
| do / does / did | **V1** | did not **go**, does he **write** |
| have / has / had | **V3** | has **gone**, had **written** |
| am / is / are / was / were / be | **V-ing** (ঘটমান) | is **going**, was **writing** |
| have been / had been | **V-ing** | has been **waiting** |
| কিছু নেই, বর্তমান, he / she / it | **V1+s** | he **goes** |
| কিছু নেই, অতীত, হ্যাঁ-বাচক | **V2** | he **went** |

**মনে রাখো — একবারই বদলায়:** সাহায্যকারী থাকলে কাল আর s সাহায্যকারীতেই থাকে, মূল ক্রিয়া আর বদলায় না: He **does** not **go** (✗ goes); **Did** you **see**? (✗ saw)।

**কৌশল:** error spotting-এ প্রথমে সাহায্যকারী খোঁজো, তারপর তার ঠিক পরের ক্রিয়াটা মেলাও — will / did-এর পরে V1, has / had-এর পরে V3, is / was-এর পরে -ing।

**অনুবাদের সময়:** ইংরেজি বাক্য গড়ার পরে একবার সাহায্যকারী আর পরের ক্রিয়ার জোড়টা পড়ে দেখো — did went, has ate, will goes জাতীয় জোড় থাকলে সঙ্গে সঙ্গে ঠিক করো।`,
      rules: [
        { formula: 'will / do / did / modal + V1 · have / has / had + V3', note: 'will, did, modal-এর পরে V1; have-এর পরে V3।' },
        { formula: 'be + V-ing · no auxiliary + past → V2', note: 'be-এর পরে -ing; সাহায্যকারী ছাড়া অতীতে V2।' },
      ],
      examples: [
        ex('সে কাল যাবে।', 'He will go tomorrow.', 'will + V1 — এই নিয়ম।'),
        ex('সে কাল যায়নি।', 'He did not go yesterday.', 'did + V1 — এই নিয়ম।'),
        ex('সে চলে গেছে।', 'He has gone.', 'has + V3 — এই নিয়ম।'),
        ex('সে এখন যাচ্ছে।', 'He is going now.', 'is + -ing — এই নিয়ম।'),
        ex('সে কাল গেল।', 'He went yesterday.', 'একা অতীতে V2।'),
        ex('আমি আঙুল কেটে ফেলেছি।', 'I have cut my finger.', 'cut — তিনটে রূপই এক।'),
      ],
      translate: [
        { bn: 'তুমি কি সিনেমাটা দেখেছিলে?', en: 'Did you see the film?', note: 'did + V1 — এই নিয়ম।' },
        { bn: 'আমি ইতিমধ্যে খেয়ে নিয়েছি।', en: 'I have already eaten.', note: 'have + V3 — এই নিয়ম।' },
        { bn: 'সে চা খাচ্ছে।', en: 'She is drinking tea.' },
        { bn: 'আমি কাল একটা চিঠি লিখলাম।', en: 'I wrote a letter yesterday.' },
      ],
      rightWrong: [
        { wrong: 'Did you saw the film?', right: 'Did you see the film?', why: 'did-এর পরে V1।' },
        { wrong: 'He has ate his lunch.', right: 'He has eaten his lunch.', why: 'has-এর পরে V3 (eaten)।' },
        { wrong: 'She will goes to Siliguri.', right: 'She will go to Siliguri.', why: 'will-এর পরে V1, s নয়।' },
      ],
      mistakes: [
        { title: 'দু\'বার অতীত বা দু\'বার s', body: '**did went, does goes** — কাল আর s একবারই বসে। সাহায্যকারী নিলে মূল ক্রিয়া V1: **did go, does go**।' },
        { title: 'V2 আর V3 গুলিয়ে ফেলা', body: '**I have went, She has wrote, They had ate** — have-এর পরে V3: **gone, written, eaten**। আবার একা অতীতে V3 নয়: **I gone** ✗ → **I went** ✓।' },
      ],
      realLife: 'অফিস মেইলে: **"I have attached the file."** (have + V3) ফোনে: **"Did you get my message?"** (did + V1) মিটিংয়ে: **"We are working on it."** (are + -ing)',
      revision: [
        'পাঁচ রূপ: V1, V1+s, V2, V3, V-ing।',
        'will / do / did / modal → V1 — এই নিয়ম।',
        'have / has / had → V3; be → -ing — এই নিয়ম।',
        'কাল আর s একবারই বসে।',
      ],
      items: [
        q('mcq', 1, 'tense.time_vs_tense', { prompt: { en: 'He will ___ tomorrow.', bn: 'ঠিক রূপ বাছো।' }, options: ['goes', 'go', 'went'], answer: 1, whyWrong: ['will-এর পরে s নয়।', null, 'will-এর পরে V2 নয়।'] }, 'will-এর পরে সবসময় ক্রিয়ার মূল রূপ বসে, he কর্তা হলেও s লাগে না: **go**। যেমন: She will come on Sunday.'),
        q('mcq', 1, 'tense.time_vs_tense', { prompt: { en: 'She has ___ the book.', bn: 'ঠিক রূপ বাছো (take)।' }, options: ['took', 'taken', 'take'], answer: 1, whyWrong: ['has-এর পরে V2 নয়।', null, 'has-এর পরে V3।'] }, 'has-এর পরে ক্রিয়ার তৃতীয় রূপ (V3) বসে; take, took, **taken**। যেমন: He has written a letter.'),
        q('mcq', 2, 'tense.time_vs_tense', { prompt: { bn: '"eat"-এর V3 কোনটি?' }, options: ['ate', 'eaten', 'eated'], answer: 1, whyWrong: ['ate হল V2।', null, 'eat অনিয়মিত — ed হয় না।'] }, 'eat অনিয়মিত ক্রিয়া, তিন রূপ হল eat, ate, **eaten**; তাই V3 হল eaten। যেমন: We have eaten rice.'),
        q('mcq', 2, 'tense.time_vs_tense', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Did you saw him?', 'Did you see him?', 'Did you seen him?'], answer: 1, whyWrong: ['did-এর পরে V1।', null, 'did-এর পরে V3 নয়।'] }, 'প্রশ্নে **Did** নিজেই অতীত বোঝায়, তাই তার পরের ক্রিয়া মূল রূপে: see। যেমন: Did you call your mother?'),
        q('mcq', 3, 'tense.time_vs_tense', { prompt: { bn: 'কোন ক্রিয়ার V1, V2, V3 তিনটেই এক?' }, options: ['put', 'write', 'go'], answer: 0, whyWrong: [null, 'write-এর রূপ: write — wrote — written।', 'go-র রূপ: go — went — gone।'] }, 'put-এর তিনটে রূপই এক: put — put — put।'),
        q('mcq', 3, 'tense.time_vs_tense', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['He does not likes fish.', 'He does not like fish.', 'He do not like fish.'], answer: 1, whyWrong: ['does-এর পরে V1।', null, 'he-র সঙ্গে does।'] }, 'কর্তা He একজন, তাই does not বসে; s আগেই **does**-এ আছে বলে ক্রিয়া শুধু like। যেমন: She does not drink coffee.'),
        q('fill', 1, 'tense.time_vs_tense', { prompt: { en: 'She is ___ tea.', bn: '"সে চা খাচ্ছে।" (drink)' }, accept: ['drinking', 'having'] }, '"খাচ্ছে" মানে কাজ চলছে, আর is আছে, তাই drink → **drinking** (having-ও চলে)। যেমন: He is eating an apple.'),
        q('fill', 2, 'tense.time_vs_tense', { prompt: { en: 'I ___ a letter yesterday.', bn: '"আমি কাল একটা চিঠি লিখলাম।" (write)' }, accept: ['wrote'] }, 'yesterday আছে আর কোনো সাহায্যকারী ক্রিয়া নেই, তাই দ্বিতীয় রূপ (V2): write → **wrote**। যেমন: I bought a pen yesterday.'),
        q('error', 2, 'tense.time_vs_tense', { prompt: TAP, segments: ['My sister', 'has ate', 'all the sweets.'], wrong: 1, fix: 'has eaten' }, 'has-এর পরে তৃতীয় রূপ (V3) লাগে; ate দ্বিতীয় রূপ, তাই **has eaten**। যেমন: The cat has eaten the fish.'),
        q('error', 3, 'tense.time_vs_tense', { prompt: TAP, segments: ['We did not', 'went to school', 'on Monday.'], wrong: 1, fix: 'go to school' }, 'did not-এর মধ্যেই অতীত বোঝানো হয়ে গেছে, তাই পরে went নয়, মূল রূপ **go**। যেমন: He did not buy the book.'),
        q('correct', 2, 'tense.time_vs_tense', { prompt: { en: 'She will goes to Siliguri.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She will go to Siliguri.'] }, 'will-এর পরে ক্রিয়ায় s/es বসে না, মূল রূপ লাগে: **will go**। যেমন: He will play tomorrow.'),
        q('translate', 2, 'tense.time_vs_tense', { prompt: { bn: 'তুমি কি সিনেমাটা দেখেছিলে?' }, accept: ['Did you see the film?', 'Did you watch the film?', 'Did you see the movie?', 'Did you watch the movie?'] }, '"দেখেছিলে?" অতীতের প্রশ্ন, তাই আগে **Did**, তারপর কর্তা, তারপর মূল রূপ see বা watch। যেমন: Did you finish your work?'),
        q('translate', 3, 'tense.time_vs_tense', { prompt: { bn: 'আমি ইতিমধ্যে খেয়ে নিয়েছি।' }, accept: ['I have already eaten.', 'I have already had my meal.', 'I have already had food.', 'I have eaten already.'] }, '"ইতিমধ্যে খেয়ে নিয়েছি" মানে কাজ শেষ, ফল এখন, তাই **have already eaten**, অর্থাৎ have + তৃতীয় রূপ। যেমন: I have already paid.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Bengali verb endings and English tenses', bn: 'বাংলা ক্রিয়ার রূপ থেকে ইংরেজি tense' },
      minutes: 14,
      concepts: ['tense.bengali_mapping'],
      learn: 'বাংলা ক্রিয়ার শেষাংশ দেখে প্রায় সবসময় ইংরেজি tense বলা যায়: **করি** → present indefinite, **করছি** → present continuous, **করেছি** → present perfect, **করছিলাম** → past continuous, **করলাম / করেছিলাম** → সাধারণত past indefinite, **করব** → future indefinite। ফাঁদ দুটো: "**করেছিলাম**" সবসময় past perfect নয়, আর "**…ধরে করছি**" present continuous নয়।',
      why: 'আমরা বাংলায় ভাবি, তারপর ইংরেজিতে লিখি। বাংলা রূপের সঙ্গে ইংরেজি tense-এর ঠিক জোড় জানা থাকলে অনুবাদ দ্রুত আর নির্ভুল হয়। পরীক্ষার "Translate into English" প্রশ্নে tense-এর ভুলেই সবচেয়ে বেশি নম্বর কাটে।',
      concept: `বাংলার ক্রিয়ার শেষে ছোট্ট অংশ যোগ হয়ে সময় আর অবস্থা বদলায় — "কর" + ই / ছি / েছি / লাম / ছিলাম / ব।

ইংরেজিতে এই কাজ করে সাহায্যকারী ক্রিয়া আর ক্রিয়ার রূপ। দুটো ভাষার মিল বেশিরভাগ জায়গায় সোজা, কিন্তু তিন জায়গায় বাংলা আর ইংরেজি আলাদা পথে চলে:
- "করেছিলাম" — বাংলায় সাধারণ অতীতেও বলি, ইংরেজিতে had + V3 লাগে শুধু দুটো অতীত কাজের আগেরটায়।
- "করছি" + "ধরে / থেকে" — ইংরেজিতে perfect continuous।
- "করি" দিয়ে কখনো কখনো ভবিষ্যৎও বোঝাই ("আমি তাহলে আসি") — ইংরেজিতে will / I'll।`,
      explain: `**বাংলা → ইংরেজি জোড় (ক্রিয়া: করা = do / খেলা = play):**

| বাংলা | উদাহরণ | ইংরেজি tense | ইংরেজি |
|---|---|---|---|
| করি / করে | আমি খেলি | present indefinite | I play |
| করছি | আমি খেলছি | present continuous | I am playing |
| করেছি | আমি খেলেছি | present perfect | I have played |
| ধরে / থেকে করছি | দু'ঘণ্টা ধরে খেলছি | present perfect continuous | I have been playing for two hours |
| করলাম / করেছিলাম | আমি কাল খেললাম | past indefinite | I played yesterday |
| করছিলাম | আমি খেলছিলাম | past continuous | I was playing |
| (আগেই) করেছিলাম | সে আসার আগেই খেলেছিলাম | past perfect | I had played before he came |
| ধরে করছিলাম | দু'ঘণ্টা ধরে খেলছিলাম | past perfect continuous | I had been playing for two hours |
| করব | আমি খেলব | future indefinite | I will play |
| করতে থাকব | আমি খেলতে থাকব | future continuous | I will be playing |
| করে ফেলব / করে থাকব | ছ'টার মধ্যে খেলে ফেলব | future perfect | I will have played by six |

**তিনটে ফাঁদ:**

১. **করেছিলাম ≠ সবসময় past perfect।** "আমি গত বছর দার্জিলিং গিয়েছিলাম" — একটাই অতীত কাজ, তাই **I went to Darjeeling last year** (past indefinite)। past perfect শুধু যখন দুটো অতীত কাজের একটা আগে: "ডাক্তার আসার আগেই রোগী মারা গিয়েছিল" — The patient **had died** before the doctor **came**।

২. **ধরে / থেকে + করছি = perfect continuous।** "আমি তিন বছর ধরে এই অফিসে কাজ করছি" — I **have been working** in this office for three years (✗ I am working … for three years)।

৩. **করেছি + অতীতের নির্দিষ্ট সময় = past indefinite।** "আমি কাল ওকে দেখেছি" — yesterday থাকায় **I saw him yesterday** (✗ I have seen him yesterday)।

**কৌশল:** অনুবাদের আগে তিনটে প্রশ্ন — (১) ক্রিয়ার শেষাংশ কী? (২) "ধরে / থেকে" আছে কি? (৩) কাল, গত বছর জাতীয় অতীতের নির্দিষ্ট সময় আছে কি? তিনটের উত্তর মিলিয়ে tense বাছো।

**অনুবাদের সময়:** "আমি খেয়েছি" — I have eaten; "আমি কাল রাতে খেয়েছি" — I ate last night; "আমি দুপুর থেকে খাইনি" — I have not eaten since noon। একই "খেয়েছি", তিনটে আলাদা ইংরেজি — পাশের শব্দগুলো ঠিক করে দেয়।`,
      rules: [
        { formula: 'করি → V1/V1+s · করছি → am/is/are + -ing · করেছি → have/has + V3 · করব → will + V1', note: 'বাংলা শেষাংশ থেকে মূল জোড়গুলো।' },
        { formula: '… ধরে / থেকে করছি → have/has been + -ing · করেছিলাম (একটাই অতীত কাজ) → V2', note: 'ধরে / থেকে থাকলে perfect continuous; একক অতীত কাজে করেছিলাম মানে সাধারণ অতীত।' },
      ],
      examples: [
        ex('আমি গত বছর দার্জিলিং গিয়েছিলাম।', 'I went to Darjeeling last year.', 'করেছিলাম, কিন্তু একটাই অতীত কাজ — V2।'),
        ex('ডাক্তার আসার আগেই রোগী মারা গিয়েছিল।', 'The patient had died before the doctor came.', 'দুটো অতীত কাজের আগেরটা — had + V3।'),
        ex('আমি তিন বছর ধরে এই অফিসে কাজ করছি।', 'I have been working in this office for three years.', 'ধরে + করছি — perfect continuous।'),
        ex('আমি কাল ওকে দেখেছি।', 'I saw him yesterday.', 'করেছি + yesterday — past indefinite।'),
        ex('তুমি ফোন করার সময় আমি রান্না করছিলাম।', 'I was cooking when you called.', 'করছিলাম — past continuous।'),
        ex('আমি ছ\'টার মধ্যে কাজটা করে ফেলব।', 'I will have finished the work by six.', 'করে ফেলব + by — future perfect।'),
      ],
      translate: [
        { bn: 'আমি দুপুর থেকে কিছু খাইনি।', en: 'I have not eaten anything since noon.', note: 'থেকে — present perfect, না-বাচক।' },
        { bn: 'সে গত মাসে কলকাতায় এসেছিল।', en: 'He came to Kolkata last month.', note: 'একটাই অতীত কাজ — past indefinite।' },
        { bn: 'আমি এক ঘণ্টা ধরে তোমার জন্য অপেক্ষা করছি।', en: 'I have been waiting for you for an hour.' },
        { bn: 'আমরা কাল রবিবার সকালে বাজারে যাব।', en: 'We will go to the market on Sunday morning.' },
      ],
      rightWrong: [
        { wrong: 'I had gone to Darjeeling last year.', right: 'I went to Darjeeling last year.', why: 'একটাই অতীত কাজ — past indefinite।' },
        { wrong: 'I am waiting for you for an hour.', right: 'I have been waiting for you for an hour.', why: 'ধরে — perfect continuous।' },
        { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', why: 'yesterday থাকলে present perfect নয়।' },
      ],
      mistakes: [
        { title: '"করেছিলাম" মানেই had + V3', body: 'বাংলায় "গিয়েছিলাম, দেখেছিলাম" সাধারণ অতীতেও বলি। ইংরেজিতে had + V3 শুধু দুটো অতীত কাজের আগেরটায়। একটাই অতীত কাজ হলে **V2**: I **visited** Puri in 2022।' },
        { title: '"ধরে" বা "থেকে" এড়িয়ে যাওয়া', body: '"সকাল থেকে বৃষ্টি হচ্ছে" → **It is raining since morning** — ভুল। থেকে / ধরে থাকলে: **It has been raining since morning.**' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"I have been working as a clerk for four years. Before that, I worked in a bank."** আবেদনে: **"I passed Higher Secondary in 2019."** ফোনে: **"I have been trying to call you since morning."**',
      revision: [
        'করি → present indefinite; করছি → present continuous; করেছি → present perfect; করব → future।',
        'ধরে / থেকে + করছি → present perfect continuous।',
        'করেছিলাম + একটাই অতীত কাজ → past indefinite।',
        'দুটো অতীত কাজের আগেরটা → past perfect।',
      ],
      items: [
        q('mcq', 1, 'tense.bengali_mapping', { prompt: { bn: '"আমি খেলছি" — কোন tense?' }, options: ['present indefinite', 'present continuous', 'past continuous'], answer: 1, whyWrong: ['"খেলি" হলে indefinite।', null, '"খেলছিলাম" হলে past continuous।'] }, '"খেলছি"-র "ছি" বলছে খেলা এখন চলছে, তাই **present continuous**: am playing। যেমন: I am reading.'),
        q('mcq', 1, 'tense.bengali_mapping', { prompt: { bn: '"আমরা খেলব" — কোনটি ঠিক?' }, options: ['We play.', 'We will play.', 'We played.'], answer: 1, whyWrong: ['এটা বর্তমান।', null, 'এটা অতীত।'] }, '"খেলব" মানে কাজটা পরে হবে, তাই **will** + ক্রিয়ার মূল রূপ। যেমন: We will visit Digha.'),
        q('mcq', 2, 'tense.bengali_mapping', { prompt: { bn: '"আমি গত বছর পুরী গিয়েছিলাম।" — কোনটি ঠিক?' }, options: ['I had gone to Puri last year.', 'I went to Puri last year.', 'I have gone to Puri last year.'], answer: 1, whyWrong: ['একটাই অতীত কাজ — past perfect নয়।', null, 'last year-এর সঙ্গে present perfect নয়।'] }, 'last year একটা শেষ হওয়া নির্দিষ্ট সময়, আর ঘটনা একটাই, তাই সাধারণ অতীত **went**। বাংলার "গিয়েছিলাম" দেখে had বসিয়ো না। যেমন: I saw the sea last May.'),
        q('mcq', 2, 'tense.bengali_mapping', { prompt: { bn: '"সকাল থেকে বৃষ্টি হচ্ছে।" — কোনটি ঠিক?' }, options: ['It is raining since morning.', 'It has been raining since morning.', 'It rains since morning.'], answer: 1, whyWrong: ['থেকে — perfect continuous লাগবে।', null, 'since-এর সঙ্গে present indefinite নয়।'] }, '"সকাল থেকে" মানে তখন শুরু হয়ে এখনো বৃষ্টি চলছে, তাই **has been raining**; শুধু is raining নয়। যেমন: She has been sleeping since two.'),
        q('mcq', 3, 'tense.bengali_mapping', { prompt: { bn: '"পুলিশ আসার আগেই চোর পালিয়েছিল।" — কোনটি ঠিক?' }, options: ['The thief runs away before the police came.', 'The thief had run away before the police came.', 'The thief has run away before the police came.'], answer: 1, whyWrong: ['runs বর্তমান; ঘটনাটা অতীতের।', null, 'অতীতের গল্পে has নয়।'] }, 'দুটো অতীত কাজের মধ্যে চোরের পালানো আগে, তাই সেখানে **had run**, পরের কাজে সাধারণ অতীত came। যেমন: The train had left before I reached.'),
        q('mcq', 3, 'tense.bengali_mapping', { prompt: { bn: '"আমি কাল ওকে দেখেছি।" — কোনটি ঠিক?' }, options: ['I have seen him yesterday.', 'I saw him yesterday.', 'I had seen him yesterday.'], answer: 1, whyWrong: ['yesterday-র সঙ্গে present perfect নয়।', null, 'দুটো অতীত কাজ নেই।'] }, '"কাল" মানে yesterday, শেষ হওয়া সময়; তাই have বা had ছাড়া সাধারণ অতীত **saw**। যেমন: I called her last night.'),
        q('fill', 1, 'tense.bengali_mapping', { prompt: { en: 'I ___ cooking when you called.', bn: '"তুমি ফোন করার সময় আমি রান্না করছিলাম।"' }, accept: ['was'] }, '"করছিলাম" আর when you called বলছে অতীতে কাজটা চলছিল; কর্তা I, তাই **was** cooking। যেমন: I was sleeping when he came.'),
        q('fill', 2, 'tense.bengali_mapping', { prompt: { en: 'He ___ to Kolkata last month.', bn: '"সে গত মাসে কলকাতায় এসেছিল।" (come)' }, accept: ['came'] }, 'last month শেষ হওয়া অতীত সময়, তাই come-এর দ্বিতীয় রূপ **came**; বাংলার "এসেছিল" দেখে had লাগবে না। যেমন: She went to Delhi last week.'),
        q('error', 2, 'tense.bengali_mapping', { prompt: TAP, segments: ['I am waiting', 'for you', 'for an hour.'], wrong: 0, fix: 'I have been waiting' }, 'for an hour মানে এক ঘণ্টা ধরে অপেক্ষা চলছে, তাই শুধু am waiting নয়, **have been waiting**। যেমন: He has been playing for two hours.'),
        q('error', 3, 'tense.bengali_mapping', { prompt: TAP, segments: ['My father', 'had retired', 'in 2020.'], wrong: 1, fix: 'retired' }, 'in 2020 নির্দিষ্ট অতীত সময়, আর আগে-পরের অন্য কোনো কাজ নেই, তাই had বাদ: **retired**। যেমন: My uncle joined the bank in 2018.'),
        q('order', 2, 'tense.bengali_mapping', { prompt: { bn: 'সাজাও: "আমি ছ\'টার মধ্যে কাজটা করে ফেলব।"' }, answer: ['I', 'will', 'have', 'finished', 'the', 'work', 'by', 'six.'] }, 'by six মানে ছ\'টার আগেই কাজ শেষ হয়ে থাকবে, তাই **will have finished**: কর্তা, will have, তৃতীয় রূপ। যেমন: She will have left by noon.'),
        q('translate', 2, 'tense.bengali_mapping', { prompt: { bn: 'আমি দুপুর থেকে কিছু খাইনি।' }, accept: ['I have not eaten anything since noon.', 'I have eaten nothing since noon.', 'I have not had anything since noon.', 'I have not eaten anything since afternoon.', 'I have not eaten since noon.'] }, '"দুপুর থেকে খাইনি" মানে তখন থেকে এখন পর্যন্ত, তাই **have not eaten** আর since। যেমন: I have not slept since last night.'),
        q('translate', 3, 'tense.bengali_mapping', { prompt: { bn: 'আমি এক ঘণ্টা ধরে তোমার জন্য অপেক্ষা করছি।' }, accept: ['I have been waiting for you for an hour.', 'I have been waiting for you for one hour.'] }, '"এক ঘণ্টা ধরে করছি" মানে কাজ এখনো চলছে, তাই **have been waiting**; সময়ের দৈর্ঘ্যের আগে for বসে। যেমন: I have been studying for three hours.'),
      ],
    }),
  ],
};
