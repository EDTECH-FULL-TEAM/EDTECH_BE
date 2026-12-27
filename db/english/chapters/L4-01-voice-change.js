'use strict';

/**
 * L4-01 Voice Change. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: active vs passive and the three-step change; passive in each tense (simple, continuous, perfect);
 * future and modal passives; questions and negatives (including Who → By whom); imperatives (Let … be);
 * two objects, prepositions other than "by" (known to, interested in) and when to drop the agent.
 * Builds on L3-08 (was/were + V3), L2 tenses and L3-19 Part 5 (Bengali "বলা হয়").
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-01-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-01',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'কর্তৃবাচ্য (active) থেকে কর্মবাচ্য (passive): তিন ধাপের নিয়ম, প্রতিটা tense-এ passive, will / can / must-এর passive, প্রশ্ন ও না-বাচক (Who → By whom), আদেশ (Let … be), দুই কর্মওয়ালা বাক্য, by ছাড়া অন্য preposition, আর কখন by বাদ দিতে হয়।',
    en: 'Active to passive: the three steps, every tense, modals, questions, imperatives, two objects and agents.',
  },
  prerequisites: ['L2-14', 'L3-08', 'L3-19'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Active and passive: the three steps', bn: 'কর্তৃবাচ্য ও কর্মবাচ্য — তিন ধাপ' },
      minutes: 12,
      concepts: ['voice.basics'],
      learn: '**Active voice** (কর্তৃবাচ্য)-এ কর্তা কাজটা করে: **Rina wrote** the letter. **Passive voice** (কর্মবাচ্য)-এ যে জিনিসের ওপর কাজ হয়েছে, সেটাই বাক্যের শুরুতে আসে: **The letter was written** by Rina. রূপান্তরের তিন ধাপ: (১) object-কে subject বানাও, (২) ক্রিয়াকে **be + V3** করো — be-এর রূপ মূল বাক্যের tense আর নতুন subject অনুযায়ী, (৩) পুরোনো subject-কে **by + object রূপে** শেষে বসাও (I → by me, he → by him)।',
      why: 'WBCS, Clerkship, SSC, রেল — প্রায় সব পরীক্ষায় voice change-এর প্রশ্ন থাকে, আর সংবাদপত্র, বিজ্ঞানের বই, অফিসের নোটিসে passive খুব প্রচলিত: "The bridge was opened in 1943. Applications are invited." passive বুঝতে না পারলে এগুলো পড়াও কঠিন। সবচেয়ে চেনা ভুল — be বাদ দেওয়া ("The letter written by Rina") বা V2 বসানো ("The letter was wrote")।',
      concept: `**তিন ধাপ**

| ধাপ | Active | Passive |
|---|---|---|
| ১. object → subject | Rina wrote **the letter**. | **The letter** … |
| ২. verb → be + V3 | wrote (past) | **was written** |
| ৩. subject → by + object | **Rina** | **by Rina** |

**ফল:** The letter **was written by Rina**.

**pronoun বদলায়:**
| subject | by + |
|---|---|
| I | by **me** |
| we | by **us** |
| he / she | by **him / her** |
| they | by **them** |`,
      explain: `**কোন বাক্যের passive হয়?** শুধু যেখানে **object** আছে (transitive verb)।
- She **sings** a song. → A song is sung by her. ✓
- She **sleeps**. → passive নেই (object নেই)।
- He **died** in 1990. → passive নেই।

**নতুন subject-এর সঙ্গে be মেলাও:**
- They **cleaned the rooms**. → The rooms **were** cleaned by them. (rooms বহুবচন — were)
- I **read the book**. (past) → The book **was** read by me.

**object যদি pronoun হয় — subject রূপে বদলাও:**
| active-এর object | passive-এর subject |
|---|---|
| me | I |
| him | he |
| them | they |
| us | we |
- The teacher praised **him**. → **He** was praised by the teacher.

**V3 ঠিক রাখো — irregular verb:**
- write → written, sing → sung, break → broken, take → taken, see → seen।

passive বাক্যে মূল ক্রিয়া সবসময় V3, আর tense বোঝায় be-এর রূপ — is / was / will be / has been। তাই আগে active বাক্যের tense চিনে নাও, তারপর be ঠিক করো। এই একটা অভ্যাস করলে বাকি সব অংশ সহজ হয়ে যায়।

কোন বাক্যে passive ভালো শোনায়, সেটাও বুঝতে হবে। যখন কাজটাই আসল খবর আর কে করেছে তা কম জরুরি, তখন passive বেছে নাও — যেমন সেতু তৈরি, ফল প্রকাশ, পুরস্কার দেওয়া।

**মনে রাখার উপায়:** "উল্টাও, be + V3, by"।

**পরীক্ষার ফাঁদ:** "The window broke by the boy." → be নেই আর V2: **The window was broken by the boy.**`,
      rules: [
        { formula: 'Object → Subject + be + V3 + by + agent', note: 'তিন ধাপে active থেকে passive।' },
        { formula: 'be agrees with the new subject · I → by me', note: 'নতুন subject দেখে be; by-এর পরে object রূপ।' },
      ],
      examples: [
        ex('রিনা চিঠিটা লিখেছিল।', 'The letter was written by Rina.', 'wrote → was written — মনে রাখো।'),
        ex('ওরা ঘরগুলো পরিষ্কার করেছিল।', 'The rooms were cleaned by them.', 'rooms — were; they → them — মনে রাখো।'),
        ex('শিক্ষক ওর প্রশংসা করলেন।', 'He was praised by the teacher.', 'him → he — মনে রাখো।'),
        ex('ছেলেটি জানালা ভেঙেছিল।', 'The window was broken by the boy.', 'broke নয় — broken।'),
        ex('আমি বইটা পড়েছিলাম।', 'The book was read by me.', 'I → by me — মনে রাখো।'),
        ex('সে একটা গান গায়।', 'A song is sung by her.', 'present — is sung — মনে রাখো।'),
      ],
      translate: [
        { bn: 'চিঠিটা রিনা লিখেছিল। (passive-এ)', en: 'The letter was written by Rina.', literal: 'The letter wrote by Rina.', note: 'be + V3 লাগে।' },
        { bn: 'জানালাটা ছেলেটি ভেঙেছিল। (passive-এ)', en: 'The window was broken by the boy.', note: 'V3 — broken — মনে রাখো।' },
        { bn: 'ঘরগুলো ওরা পরিষ্কার করেছিল। (passive-এ)', en: 'The rooms were cleaned by them.' },
        { bn: 'শিক্ষক ওর প্রশংসা করলেন। (passive-এ)', en: 'He was praised by the teacher.' },
      ],
      rightWrong: [
        { wrong: 'The window broke by the boy.', right: 'The window was broken by the boy.', why: 'be নেই আর V2 — be + V3 লাগে।' },
        { wrong: 'The letter was wrote by Rina.', right: 'The letter was written by Rina.', why: 'V3 — written — মনে রাখো।' },
        { wrong: 'The rooms was cleaned by they.', right: 'The rooms were cleaned by them.', why: 'বহুবচনে were; by-এর পরে them।' },
      ],
      mistakes: [
        { title: 'by-এর পরে I / he / they', body: '**by I, by he, by they** ভুল — **by me, by him, by them।**' },
        { title: 'object নেই এমন বাক্যের passive', body: '**He slept.** বা **The baby cried.** — object নেই, তাই passive হয় না।' },
      ],
      realLife: 'সংবাদে: **"The new hospital was opened by the Chief Minister on Monday. Two hundred beds were added, and fifty doctors were appointed."**',
      revision: [
        'object → subject; ক্রিয়া → be + V3; subject → by + object রূপ।',
        'নতুন subject অনুযায়ী is / are, was / were।',
        'object না থাকলে passive হয় না।',
        'V2 নয়, সবসময় V3।',
      ],
      items: [
        q('mcq', 1, 'voice.basics', { prompt: { en: 'Rina wrote the letter.', bn: 'passive কোনটি?' }, options: ['The letter wrote by Rina.', 'The letter was written by Rina.', 'The letter was wrote by Rina.'], answer: 1, whyWrong: ['be নেই আর V2।', null, 'V2 নয়, V3।'] }, 'was + written — এই নিয়ম।'),
        q('mcq', 1, 'voice.basics', { prompt: { en: 'The teacher praised him.', bn: 'passive কোনটি?' }, options: ['Him was praised by the teacher.', 'He was praised by the teacher.', 'He praised by the teacher.'], answer: 1, whyWrong: ['subject রূপে he।', null, 'be নেই।'] }, 'him → he — এই নিয়ম।'),
        q('mcq', 2, 'voice.basics', { prompt: { en: 'They cleaned the rooms.', bn: 'passive কোনটি?' }, options: ['The rooms was cleaned by they.', 'The rooms were cleaned by them.', 'The rooms were cleaned by they.'], answer: 1, whyWrong: ['rooms — were; them লাগে।', null, 'by-এর পরে them।'] }, 'বহুবচন — were, by them।'),
        q('mcq', 2, 'voice.basics', { prompt: { bn: 'কোন বাক্যের passive হয় না?' }, options: ['She sings a song.', 'The baby cried loudly.', 'He opened the door.'], answer: 1, whyWrong: ['object আছে — হয়।', null, 'object আছে — হয়।'] }, 'object নেই — passive নেই।'),
        q('mcq', 3, 'voice.basics', { prompt: { en: 'The boys broke the windows.', bn: 'passive কোনটি?' }, options: ['The windows were broken by the boys.', 'The windows was broken by the boys.', 'The windows were broke by the boys.'], answer: 0, whyWrong: [null, 'windows বহুবচন — were।', 'V3 — broken — মনে রাখো।'] }, 'were + broken — এই নিয়ম।'),
        q('mcq', 3, 'voice.basics', { prompt: { en: 'I saw them.', bn: 'passive কোনটি?' }, options: ['They were seen by me.', 'Them were seen by I.', 'They was seen by me.'], answer: 0, whyWrong: [null, 'subject রূপ they, by me।', 'they — were — মনে রাখো।'] }, 'them → they, I → me — এই নিয়ম।'),
        q('fill', 1, 'voice.basics', { prompt: { en: 'The window was ___ by the boy. (break)', bn: 'V3 লেখো।' }, accept: ['broken'] }, 'break-এর V3 — broken।'),
        q('fill', 2, 'voice.basics', { prompt: { en: 'The book was read by ___. (I)', bn: 'ঠিক রূপ লেখো।' }, accept: ['me'] }, 'by-এর পরে me।'),
        q('error', 2, 'voice.basics', { prompt: TAP, segments: ['The match', 'was saw', 'by thousands of people.'], wrong: 1, fix: 'was seen' }, 'V3 — seen — এই নিয়ম।'),
        q('error', 3, 'voice.basics', { prompt: TAP, segments: ['These shirts', 'was washed', 'by my mother.'], wrong: 1, fix: 'were washed' }, 'shirts বহুবচন — were।'),
        q('correct', 2, 'voice.basics', { prompt: { en: 'The cake was ate by the children.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The cake was eaten by the children.'] }, 'eat-এর V3 — eaten।'),
        q('translate', 2, 'voice.basics', { prompt: { bn: 'চিঠিটা রিনা লিখেছিল। (passive-এ লেখো)' }, accept: ['The letter was written by Rina.'] }, 'was + written + by — এই নিয়ম।'),
        q('build', 3, 'voice.basics', { prompt: { bn: 'passive বাক্য সাজাও: "শিক্ষক ছাত্রদের সাহায্য করেছিলেন।"' }, words: ['The', 'students', 'were', 'helped', 'by', 'the', 'teacher.'], accept: ['The students were helped by the teacher.'] }, 'students — were + helped — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Passive in each tense', bn: 'প্রতিটা tense-এ passive' },
      minutes: 15,
      concepts: ['voice.tenses'],
      learn: 'passive-এ মূল ক্রিয়া সবসময় **V3**; tense বোঝায় **be-এর রূপ**। Present: **is / am / are + V3**। Past: **was / were + V3**। Continuous-এ be-এর পরে **being**: is **being** + V3, was **being** + V3। Perfect-এ **been**: has / have **been** + V3, had **been** + V3। মনে রাখো — perfect continuous (has been writing) আর future continuous-এর passive সাধারণত হয় না।',
      why: 'পরীক্ষায় tense মিলিয়ে passive করাটাই আসল পরীক্ষা — "is being", "has been", "had been" নিয়ে ভুল সবচেয়ে বেশি। খবরে এগুলো রোজ দেখা যায়: "The road **is being repaired**. The results **have been published**." বাঙালি ছাত্রছাত্রীরা প্রায়ই being আর been গুলিয়ে ফেলে।',
      concept: `**tense অনুযায়ী be-এর রূপ (লেখা = write)**

| Tense | Active | Passive |
|---|---|---|
| Present simple | He **writes** a letter. | A letter **is written** by him. |
| Present continuous | He **is writing** a letter. | A letter **is being written** by him. |
| Present perfect | He **has written** a letter. | A letter **has been written** by him. |
| Past simple | He **wrote** a letter. | A letter **was written** by him. |
| Past continuous | He **was writing** a letter. | A letter **was being written** by him. |
| Past perfect | He **had written** a letter. | A letter **had been written** by him. |
| Future simple | He **will write** a letter. | A letter **will be written** by him. |
| Future perfect | He **will have written** a letter. | A letter **will have been written** by him. |`,
      explain: `**being বনাম been:**
| শব্দ | কোথায় | উদাহরণ |
|---|---|---|
| **being** | continuous (is / was **being**) | The road **is being** repaired. |
| **been** | perfect (has / had **been**) | The road **has been** repaired. |

**বহুবচনে be বদলাও:**
- They **are painting** the walls. → The walls **are being painted** by them.
- She **has sold** two cars. → Two cars **have been sold** by her.

**passive হয় না (সাধারণত):** perfect continuous আর future continuous।
- He **has been writing** a letter. → passive লেখা হয় না।

**am-এর ক্ষেত্রে:** They **are helping** me. → I **am being helped** by them.

**do / does / did — passive-এ থাকে না:**
- He **does not write** letters. → Letters **are not written** by him. (does চলে যায়)

পরীক্ষায় প্রথমে active বাক্যের tense-এর নাম মনে মনে বলো (যেমন — past continuous), তারপর তালিকা থেকে be-এর রূপ নাও (was / were being)। কর্তা একবচন না বহুবচন — শেষে সেটা মিলিয়ে নাও।

অনেক ছাত্রছাত্রী প্রতিটা tense আলাদা করে মুখস্থ করতে গিয়ে গুলিয়ে ফেলে। সহজ পথ হলো active বাক্যের সাহায্যকারী ক্রিয়াটা হুবহু রেখে দেওয়া, তারপর তার পরে be-এর ঠিক রূপ বসানো। যেমন is writing-এর is থাকে, writing-এর জায়গায় being written আসে; has written-এর has থাকে, written-এর জায়গায় been written আসে; will write-এর will থাকে, write-এর জায়গায় be written আসে। এভাবে ভাবলে কোনো তালিকা মুখস্থ করতে হয় না, শুধু নিয়মটা মনে রাখলেই চলে। রোজ খবরের কাগজ থেকে দুটো করে passive বাক্য খুঁজে তাদের tense চিনে নেওয়ার অভ্যাস করো।

**মনে রাখার উপায়:** "-ing থাকলে **being**, has / had থাকলে **been**।"

**পরীক্ষার ফাঁদ:** "The bridge is been built." ✗ → **The bridge is being built.** (continuous) / **The bridge has been built.** (perfect)`,
      rules: [
        { formula: 'continuous → is / was being + V3 · perfect → has / had been + V3', note: '-ing থাকলে being, has / had থাকলে been।' },
        { formula: 'do / does / did disappear in the passive', note: 'do-সাহায্যকারী passive-এ থাকে না।' },
      ],
      examples: [
        ex('রাস্তাটা সারানো হচ্ছে।', 'The road is being repaired.', 'continuous — being — মনে রাখো।'),
        ex('ফল প্রকাশিত হয়েছে।', 'The results have been published.', 'perfect — been — মনে রাখো।'),
        ex('দেওয়ালগুলো রং করা হচ্ছে।', 'The walls are being painted.', 'বহুবচন — are being।'),
        ex('ওরা আসার আগেই কাজটা শেষ করা হয়েছিল।', 'The work had been finished before they came.', 'past perfect — had been — মনে রাখো।'),
        ex('চিঠিটা কাল পাঠানো হবে।', 'The letter will be sent tomorrow.', 'future — will be — মনে রাখো।'),
        ex('আমাকে সাহায্য করা হচ্ছে।', 'I am being helped.', 'I — am being — মনে রাখো।'),
      ],
      translate: [
        { bn: 'রাস্তাটা সারানো হচ্ছে।', en: 'The road is being repaired.', literal: 'The road is repairing.', note: 'continuous passive — is being + V3 — মনে রাখো।' },
        { bn: 'ফল প্রকাশিত হয়েছে।', en: 'The results have been published.', note: 'perfect — have been + V3 — মনে রাখো।' },
        { bn: 'চিঠিটা কাল পাঠানো হবে।', en: 'The letter will be sent tomorrow.' },
        { bn: 'দেওয়ালগুলো রং করা হচ্ছে।', en: 'The walls are being painted.' },
      ],
      rightWrong: [
        { wrong: 'The bridge is been built.', right: 'The bridge is being built.', why: 'continuous — being — মনে রাখো।' },
        { wrong: 'The results have being published.', right: 'The results have been published.', why: 'perfect — been — মনে রাখো।' },
        { wrong: 'Letters are not wrote by him.', right: 'Letters are not written by him.', why: 'V3 — written — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'being আর been গুলিয়ে ফেলা', body: '**is been, has being** ভুল — **is being** (চলছে), **has been** (হয়ে গেছে)।' },
        { title: 'passive-এ does রেখে দেওয়া', body: '**Letters does not written by him.** ভুল — **Letters are not written by him।**' },
      ],
      realLife: 'নোটিসে: **"The library is being renovated. Books have been moved to Room 4, and the new shelves will be installed next week."**',
      revision: [
        'present / past: is, are / was, were + V3 — মনে রাখো।',
        'continuous: is / was being + V3 — মনে রাখো।',
        'perfect: has / have / had been + V3 — মনে রাখো।',
        'future: will be + V3; perfect continuous-এর passive সাধারণত হয় না।',
      ],
      items: [
        q('mcq', 1, 'voice.tenses', { prompt: { en: 'They are repairing the road.', bn: 'passive কোনটি?' }, options: ['The road is repaired by them.', 'The road is being repaired by them.', 'The road has been repaired by them.'], answer: 1, whyWrong: ['continuous ধরা হয়নি।', null, 'এটা perfect।'] }, 'continuous — is being — এই নিয়ম।'),
        q('mcq', 1, 'voice.tenses', { prompt: { en: 'She has sold the car.', bn: 'passive কোনটি?' }, options: ['The car has been sold by her.', 'The car has being sold by her.', 'The car is sold by her.'], answer: 0, whyWrong: [null, 'perfect-এ been।', 'perfect ধরা হয়নি।'] }, 'perfect — has been — এই নিয়ম।'),
        q('mcq', 2, 'voice.tenses', { prompt: { en: 'He was painting the walls.', bn: 'passive কোনটি?' }, options: ['The walls were being painted by him.', 'The walls was being painted by him.', 'The walls were been painted by him.'], answer: 0, whyWrong: [null, 'walls — were — মনে রাখো।', 'continuous-এ being।'] }, 'past continuous — were being — এই নিয়ম।'),
        q('mcq', 2, 'voice.tenses', { prompt: { en: 'He does not write letters.', bn: 'passive কোনটি?' }, options: ['Letters does not written by him.', 'Letters are not written by him.', 'Letters are not wrote by him.'], answer: 1, whyWrong: ['does থাকে না।', null, 'V3 — written — মনে রাখো।'] }, 'does চলে যায়।'),
        q('mcq', 3, 'voice.tenses', { prompt: { en: 'They had finished the work.', bn: 'passive কোনটি?' }, options: ['The work had been finished by them.', 'The work has been finished by them.', 'The work was being finished by them.'], answer: 0, whyWrong: [null, 'past perfect — had — মনে রাখো।', 'এটা past continuous।'] }, 'past perfect — had been — এই নিয়ম।'),
        q('mcq', 3, 'voice.tenses', { prompt: { bn: 'কোন active বাক্যের passive সাধারণত হয় না?' }, options: ['He has written a letter.', 'He has been writing a letter.', 'He will write a letter.'], answer: 1, whyWrong: ['হয় — has been written।', null, 'হয় — will be written।'] }, 'perfect continuous — passive সাধারণত নেই।'),
        q('fill', 1, 'voice.tenses', { prompt: { en: 'The road is ___ repaired.', bn: '"রাস্তাটা সারানো হচ্ছে।"' }, accept: ['being'] }, 'continuous — being — এই নিয়ম।'),
        q('fill', 2, 'voice.tenses', { prompt: { en: 'The results have ___ published.', bn: '"ফল প্রকাশিত হয়েছে।"' }, accept: ['been'] }, 'perfect — been — এই নিয়ম।'),
        q('error', 2, 'voice.tenses', { prompt: TAP, segments: ['The new bridge', 'is been built', 'near our village.'], wrong: 1, fix: 'is being built' }, 'continuous — being — এই নিয়ম।'),
        q('error', 3, 'voice.tenses', { prompt: TAP, segments: ['All the tickets', 'has been sold', 'already.'], wrong: 1, fix: 'have been sold' }, 'tickets বহুবচন — have।'),
        q('correct', 2, 'voice.tenses', { prompt: { en: 'The work had being finished before noon.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The work had been finished before noon.'] }, 'perfect — been — এই নিয়ম।'),
        q('translate', 2, 'voice.tenses', { prompt: { bn: 'চিঠিটা কাল পাঠানো হবে।' }, accept: ['The letter will be sent tomorrow.', 'The letter will be posted tomorrow.', 'The letter shall be sent tomorrow.'] }, 'future — will be + V3 — এই নিয়ম।'),
        q('translate', 3, 'voice.tenses', { prompt: { bn: 'দেওয়ালগুলো রং করা হচ্ছে।' }, accept: ['The walls are being painted.', 'The walls are being coloured.', 'The walls are being colored.'] }, 'বহুবচন continuous — are being।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Passive with modals', bn: 'can / must / should-এর passive' },
      minutes: 10,
      concepts: ['voice.modals'],
      learn: 'modal (can, could, may, might, must, should, will, would) থাকলে passive-এর ছাঁচ: **modal + be + V3**। You **must finish** the work. → The work **must be finished**. We **can solve** this problem. → This problem **can be solved**. modal-এর পরে সবসময় **be** — কখনও is / are / was নয়। আর **have to** থাকলে: has to / have to / had to **be** + V3।',
      why: 'নিয়ম-কানুন, নোটিস, নির্দেশে modal passive খুব আসে: "Mobile phones **must be switched** off. The form **should be filled** in capital letters." পরীক্ষায় "must is done" বা "can been solved" জাতীয় ভুল ধরতে বলা হয়।',
      concept: `**modal + be + V3**

| Active | Passive |
|---|---|
| You **must finish** the work. | The work **must be finished**. |
| We **can solve** this problem. | This problem **can be solved**. |
| You **should fill** the form in ink. | The form **should be filled** in ink. |
| They **may cancel** the match. | The match **may be cancelled**. |
| He **has to sign** the paper. | The paper **has to be signed** by him. |

**modal-এর পরে সবসময় be (মূল রূপ) — কর্তা একবচন হোক বা বহুবচন।**`,
      explain: `**কর্তা বদলালেও be বদলায় না:**
- The rules **must be** followed. (rules বহুবচন — তবু be)
- The door **should be** locked.

**না-বাচক:** modal + **not** + be + V3
- You **must not use** phones. → Phones **must not be used**.

**modal-এর পরে perfect passive:** modal + **have been** + V3 (অতীতের সম্ভাবনা / উচিত ছিল)
- Someone **must have stolen** it. → It **must have been stolen**.
- They **should have informed** us. → We **should have been informed**.

**by + agent প্রায়ই বাদ:** নিয়মের বাক্যে কে করবে তা জরুরি নয় — Phones must not be used (by you) — by you বাদ।

**have to:**
- We **had to postpone** the meeting. → The meeting **had to be postponed**.

নোটিস আর নির্দেশ লেখার সময় এই ছাঁচ সবচেয়ে কাজের, কারণ কাকে বলা হচ্ছে সেটা না বলেও কড়া নিয়ম জানানো যায়। অফিসের চিঠি আর পরীক্ষার নির্দেশেও এভাবে লেখা হয়।

modal-এর পরে ক্রিয়া সবসময় মূল রূপে থাকে — এই নিয়ম তুমি আগের অধ্যায়ে শিখেছ। passive-এ সেই মূল রূপটাই হলো be, তাই modal-এর পরে কখনও is, are, was বা been সরাসরি বসে না। নিয়ম, আইন, স্বাস্থ্যবিধি, পরীক্ষার নির্দেশ আর সরকারি বিজ্ঞপ্তিতে এই ছাঁচ এত বেশি দেখা যায় যে পড়তে পড়তেই অভ্যাস হয়ে যায়। নিজের স্কুল বা অফিসের পাঁচটা নিয়ম এই ছাঁচে লিখে অভ্যাস করো, তারপর বন্ধুকে দিয়ে মিলিয়ে নাও।

**মনে রাখার উপায়:** "modal-এর পরে be — সবসময়, অপরিবর্তিত।"

**পরীক্ষার ফাঁদ:** "The work must is done." ✗ / "The work must been done." ✗ → **The work must be done.**`,
      rules: [
        { formula: 'modal + be + V3', note: 'modal-এর পরে সবসময় be — is / are নয়।' },
        { formula: 'modal + have been + V3 (past)', note: 'অতীতের অনুমান বা উচিত ছিল — have been।' },
      ],
      examples: [
        ex('কাজটা শেষ করতেই হবে।', 'The work must be finished.', 'must be + V3 — মনে রাখো।'),
        ex('এই সমস্যার সমাধান করা যায়।', 'This problem can be solved.', 'can be + V3 — মনে রাখো।'),
        ex('ফর্মটা কালিতে পূরণ করা উচিত।', 'The form should be filled in ink.', 'should be + V3 — মনে রাখো।'),
        ex('মোবাইল ব্যবহার করা চলবে না।', 'Mobile phones must not be used.', 'না-বাচক।'),
        ex('ম্যাচটা বাতিল হতে পারে।', 'The match may be cancelled.', 'may be + V3 — মনে রাখো।'),
        ex('জিনিসটা নিশ্চয়ই চুরি হয়েছে।', 'It must have been stolen.', 'অতীতের অনুমান।'),
      ],
      translate: [
        { bn: 'কাজটা শেষ করতেই হবে।', en: 'The work must be finished.', literal: 'The work must finish.', note: 'জিনিসের ওপর কাজ — must be + V3।' },
        { bn: 'মোবাইল ব্যবহার করা চলবে না।', en: 'Mobile phones must not be used.', note: 'নিষেধ — must not be + V3।' },
        { bn: 'এই সমস্যার সমাধান করা যায়।', en: 'This problem can be solved.' },
        { bn: 'ম্যাচটা বাতিল হতে পারে।', en: 'The match may be cancelled.' },
      ],
      rightWrong: [
        { wrong: 'The work must is done.', right: 'The work must be done.', why: 'modal-এর পরে be।' },
        { wrong: 'This problem can been solved.', right: 'This problem can be solved.', why: 'can-এর পরে be।' },
        { wrong: 'The rules must are followed.', right: 'The rules must be followed.', why: 'বহুবচনেও be।' },
      ],
      mistakes: [
        { title: 'modal-এর পরে is / are', body: '**should is kept, must are obeyed** ভুল — **should be kept, must be obeyed।**' },
        { title: 'জিনিসের ওপর কাজে active', body: '**The work must finish today.** — কাজ নিজে শেষ হয় না: **The work must be finished today।**' },
      ],
      realLife: 'পরীক্ষার নির্দেশ: **"Answers must be written in blue or black ink. Mobile phones must not be carried into the hall. The admit card should be kept safely."**',
      revision: [
        'modal + be + V3 — মনে রাখো।',
        'বহুবচনেও be — is / are নয়।',
        'না-বাচক: must not be + V3।',
        'অতীত অনুমান: must have been + V3।',
      ],
      items: [
        q('mcq', 1, 'voice.modals', { prompt: { en: 'You must finish the work.', bn: 'passive কোনটি?' }, options: ['The work must be finished.', 'The work must is finished.', 'The work must finished.'], answer: 0, whyWrong: [null, 'modal-এর পরে be।', 'be নেই।'] }, 'must be + V3 — এই নিয়ম।'),
        q('mcq', 1, 'voice.modals', { prompt: { en: 'This problem can ___ solved.', bn: 'ঠিক শব্দ বাছো।' }, options: ['is', 'be', 'been'], answer: 1, whyWrong: ['modal-এর পরে is নয়।', null, 'can-এর পরে been নয়।'] }, 'can be — এই নিয়ম।'),
        q('mcq', 2, 'voice.modals', { prompt: { en: 'You must not use mobile phones.', bn: 'passive কোনটি?' }, options: ['Mobile phones must not be used.', 'Mobile phones must not are used.', 'Mobile phones must be not use.'], answer: 0, whyWrong: [null, 'are নয় — be।', 'not ভুল জায়গায়, V3 নেই।'] }, 'must not be + V3 — এই নিয়ম।'),
        q('mcq', 2, 'voice.modals', { prompt: { en: 'We had to postpone the meeting.', bn: 'passive কোনটি?' }, options: ['The meeting had to be postponed.', 'The meeting had to postponed.', 'The meeting had been to postpone.'], answer: 0, whyWrong: [null, 'be নেই।', 'ছাঁচ ভুল।'] }, 'had to be + V3 — এই নিয়ম।'),
        q('mcq', 3, 'voice.modals', { prompt: { en: 'Someone must have stolen the bag.', bn: 'passive কোনটি?' }, options: ['The bag must be stolen.', 'The bag must have been stolen.', 'The bag must has been stolen.'], answer: 1, whyWrong: ['অতীতের অনুমান হারিয়ে গেছে।', null, 'modal-এর পরে have।'] }, 'must have been + V3 — এই নিয়ম।'),
        q('mcq', 3, 'voice.modals', { prompt: { en: 'They should have informed us.', bn: 'passive কোনটি?' }, options: ['We should have been informed.', 'Us should have been informed.', 'We should been informed.'], answer: 0, whyWrong: [null, 'subject রূপে we।', 'have নেই।'] }, 'should have been + V3 — এই নিয়ম।'),
        q('fill', 1, 'voice.modals', { prompt: { en: 'The form should ___ filled in ink.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['be'] }, 'modal-এর পরে be।'),
        q('fill', 2, 'voice.modals', { prompt: { en: 'The match may be ___. (cancel)', bn: 'V3 লেখো।' }, accept: ['cancelled', 'canceled'] }, 'may be + V3 — এই নিয়ম।'),
        q('error', 2, 'voice.modals', { prompt: TAP, segments: ['The rules', 'must are obeyed', 'by everyone.'], wrong: 1, fix: 'must be obeyed' }, 'modal-এর পরে be।'),
        q('error', 3, 'voice.modals', { prompt: TAP, segments: ['This medicine', 'should kept', 'in a cool place.'], wrong: 1, fix: 'should be kept' }, 'জিনিসের ওপর কাজ — should be।'),
        q('correct', 2, 'voice.modals', { prompt: { en: 'This problem can been solved easily.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['This problem can be solved easily.'] }, 'can be + V3 — এই নিয়ম।'),
        q('translate', 2, 'voice.modals', { prompt: { bn: 'কাজটা আজই শেষ করতে হবে।' }, accept: ['The work must be finished today.', 'The work has to be finished today.', 'The work must be completed today.', 'The work has to be completed today.', 'The work should be finished today.', 'The work needs to be finished today.', 'The work must be done today.', 'The work has to be done today.'] }, 'must be + V3 — এই নিয়ম।'),
        q('translate', 3, 'voice.modals', { prompt: { bn: 'মোবাইল ব্যবহার করা চলবে না।' }, accept: ['Mobile phones must not be used.', 'Mobile phones should not be used.', 'Mobile phones cannot be used.', 'Mobiles must not be used.', 'Mobile phones are not to be used.', 'Mobile phones are not allowed.', 'Mobile phones may not be used.'] }, 'must not be + V3 — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Questions and negatives in the passive', bn: 'প্রশ্ন ও না-বাচক বাক্যের passive' },
      minutes: 12,
      concepts: ['voice.questions'],
      learn: 'প্রশ্নের passive করতে আগে প্রশ্নটাকে মনে মনে সাধারণ বাক্য বানাও, passive করো, তারপর আবার প্রশ্ন বানাও। **Did** he write the letter? → **Was** the letter written by him? **Who** wrote this letter? → **By whom was** this letter written? **What** did he buy? → **What was** bought by him? মূল নিয়ম: do / does / did চলে যায়, সাহায্যকারী be প্রশ্নের শুরুতে আসে, আর **Who → By whom**।',
      why: 'WBCS, Clerkship-এর voice change অংশে প্রশ্ন-বাক্য প্রায় নিশ্চিত — বিশেষ করে "Who … ?" → "By whom … ?"। ছাত্রছাত্রীরা প্রায়ই did রেখে দেয় ("Did the letter written?") বা "Who was this letter written?" লিখে by ভুলে যায়।',
      concept: `**তিন ধরনের প্রশ্ন**

| Active | Passive |
|---|---|
| **Did** he **write** the letter? | **Was** the letter **written** by him? |
| **Does** she **cook** rice? | **Is** rice **cooked** by her? |
| **Have** you **seen** the film? | **Has** the film **been seen** by you? |
| **Who** wrote this letter? | **By whom was** this letter **written**? |
| **What** did he buy? | **What was bought** by him? |
| **Why** did they punish him? | **Why was** he **punished** by them? |

**Who → By whom** (Who was … by? — কথ্য ইংরেজিতে চলে, পরীক্ষায় By whom লেখো)`,
      explain: `**ধাপে ধাপে (Why did they punish him?):**
1. বাক্য বানাও: They punished him.
2. passive: He was punished by them.
3. প্রশ্ন: **Why was he punished by them?**

**WH-শব্দ object হলে সেটাই নতুন subject:**
- **What** did he buy? → **What was bought** by him?
- **Which** book did you read? → **Which book was read** by you?

**Who (কর্তা) → By whom:**
- **Who** broke the glass? → **By whom was** the glass **broken**?
- **Who** has taken my pen? → **By whom has** my pen **been taken**?

**না-বাচক:** not থাকে be-এর পরে, do চলে যায়।
- She **did not invite** me. → I **was not invited** by her.
- They **have not paid** the bill. → The bill **has not been paid** by them.

**be-এর রূপ মেলাও:** Did they plant **these trees**? → **Were** these trees planted by them?

প্রশ্নের passive-এ ভয় পাওয়ার কিছু নেই — আগে সাধারণ বাক্যে ফিরিয়ে নিলেই আগের অংশের নিয়ম খাটে। শেষে শুধু সাহায্যকারী ক্রিয়াটা প্রশ্নের শুরুতে আনো আর প্রশ্নচিহ্ন দাও।

প্রশ্নের passive-এ সবচেয়ে বেশি নম্বর কাটে ক্রমের ভুলে। প্রশ্নবোধক বাক্যে সাহায্যকারী ক্রিয়া কর্তার আগে বসে — এটা ইংরেজির সাধারণ নিয়ম, passive-এও তাই। তাই by whom-এর পরে সরাসরি was বা were আসবে, তারপর নতুন কর্তা, তারপর মূল ক্রিয়ার V3। উত্তর লেখার পর একবার মিলিয়ে দেখো — প্রশ্নচিহ্ন আছে কিনা, be-এর রূপ নতুন কর্তার সঙ্গে মিলছে কিনা, আর did বা does কোথাও থেকে গেছে কিনা।

**মনে রাখার উপায়:** "প্রশ্ন → বাক্য → passive → প্রশ্ন"; Who দেখলেই By whom।

**পরীক্ষার ফাঁদ:** "Who wrote Gitanjali?" → "Who was Gitanjali written?" ✗ → **By whom was Gitanjali written?**`,
      rules: [
        { formula: 'Did … V1? → Was / Were … V3?', note: 'do / does / did চলে যায়; be শুরুতে।' },
        { formula: 'Who …? → By whom + be + subject + V3?', note: 'কর্তা who হলে by whom।' },
      ],
      examples: [
        ex('সে কি চিঠিটা লিখেছিল?', 'Was the letter written by him?', 'did → was — মনে রাখো।'),
        ex('গীতাঞ্জলি কে লিখেছিলেন?', 'By whom was Gitanjali written?', 'who → by whom — মনে রাখো।'),
        ex('সে কী কিনেছিল?', 'What was bought by him?', 'what — subject — মনে রাখো।'),
        ex('ওরা ওকে শাস্তি দিল কেন?', 'Why was he punished by them?', 'why থাকে শুরুতে।'),
        ex('সে আমাকে নিমন্ত্রণ করেনি।', 'I was not invited by her.', 'did not → was not — মনে রাখো।'),
        ex('ওরা বিল মেটায়নি।', 'The bill has not been paid by them.', 'has not been — মনে রাখো।'),
      ],
      translate: [
        { bn: 'গীতাঞ্জলি কে লিখেছিলেন? (passive-এ)', en: 'By whom was Gitanjali written?', literal: 'Who was Gitanjali written?', note: 'who → by whom — মনে রাখো।' },
        { bn: 'সে আমাকে নিমন্ত্রণ করেনি। (passive-এ)', en: 'I was not invited by her.', note: 'না-বাচক — was not + V3।' },
        { bn: 'সে কি চিঠিটা লিখেছিল? (passive-এ)', en: 'Was the letter written by him?' },
        { bn: 'ওরা ওকে শাস্তি দিল কেন? (passive-এ)', en: 'Why was he punished by them?' },
      ],
      rightWrong: [
        { wrong: 'Who was Gitanjali written?', right: 'By whom was Gitanjali written?', why: 'who → by whom — মনে রাখো।' },
        { wrong: 'Did the letter written by him?', right: 'Was the letter written by him?', why: 'did চলে যায়; was লাগে।' },
        { wrong: 'Was these trees planted by them?', right: 'Were these trees planted by them?', why: 'trees বহুবচন — were।' },
      ],
      mistakes: [
        { title: 'did রেখে দেওয়া', body: '**Did the window broken by him?** ভুল — **Was the window broken by him?**' },
        { title: 'by whom-এর পরে ক্রম', body: '**By whom this letter was written?** — প্রশ্নে be আগে: **By whom was this letter written?**' },
      ],
      realLife: 'কুইজে: **"By whom was the national anthem composed? When was the Indian Constitution adopted? Where was the first Durand Cup played?"**',
      revision: [
        'প্রশ্ন → বাক্য → passive → প্রশ্ন।',
        'do / does / did চলে যায়, be শুরুতে।',
        'Who → By whom + be + subject + V3? — মনে রাখো।',
        'না-বাচকে be-এর পরে not।',
      ],
      items: [
        q('mcq', 1, 'voice.questions', { prompt: { en: 'Did he write the letter?', bn: 'passive কোনটি?' }, options: ['Did the letter written by him?', 'Was the letter written by him?', 'Was the letter wrote by him?'], answer: 1, whyWrong: ['did থাকে না।', null, 'V3 — written — মনে রাখো।'] }, 'did → was — এই নিয়ম।'),
        q('mcq', 1, 'voice.questions', { prompt: { en: 'Who wrote Gitanjali?', bn: 'passive কোনটি?' }, options: ['Who was Gitanjali written?', 'By whom was Gitanjali written?', 'By whom Gitanjali was written?'], answer: 1, whyWrong: ['by নেই।', null, 'প্রশ্নে was আগে।'] }, 'who → by whom — এই নিয়ম।'),
        q('mcq', 2, 'voice.questions', { prompt: { en: 'What did he buy?', bn: 'passive কোনটি?' }, options: ['What was bought by him?', 'What did bought by him?', 'By what was he bought?'], answer: 0, whyWrong: [null, 'did চলে যায়।', 'অর্থ বদলে গেছে।'] }, 'what — নতুন subject।'),
        q('mcq', 2, 'voice.questions', { prompt: { en: 'She did not invite me.', bn: 'passive কোনটি?' }, options: ['I was not invited by her.', 'Me was not invited by her.', 'I did not invited by her.'], answer: 0, whyWrong: [null, 'subject রূপে I।', 'did চলে যায়।'] }, 'did not → was not — এই নিয়ম।'),
        q('mcq', 3, 'voice.questions', { prompt: { en: 'Who has taken my pen?', bn: 'passive কোনটি?' }, options: ['By whom has my pen been taken?', 'By whom my pen has been taken?', 'Who has my pen been taken?'], answer: 0, whyWrong: [null, 'প্রশ্নে has আগে।', 'by নেই।'] }, 'by whom has … been + V3? — এই নিয়ম।'),
        q('mcq', 3, 'voice.questions', { prompt: { en: 'Did they plant these trees?', bn: 'passive কোনটি?' }, options: ['Was these trees planted by them?', 'Were these trees planted by them?', 'Were these trees plant by them?'], answer: 1, whyWrong: ['trees — were — মনে রাখো।', null, 'V3 — planted — মনে রাখো।'] }, 'বহুবচন — were।'),
        q('fill', 1, 'voice.questions', { prompt: { en: '___ whom was this song sung?', bn: '"এই গানটা কে গেয়েছিল?" — passive।' }, accept: ['By'] }, 'who → by whom — এই নিয়ম।'),
        q('fill', 2, 'voice.questions', { prompt: { en: 'Why ___ he punished by them?', bn: '"ওরা ওকে শাস্তি দিল কেন?" — passive।' }, accept: ['was'] }, 'did → was — এই নিয়ম।'),
        q('error', 2, 'voice.questions', { prompt: TAP, segments: ['Did the glass', 'broken', 'by the child?'], wrong: 0, fix: 'Was the glass' }, 'did চলে যায় — was।'),
        q('error', 3, 'voice.questions', { prompt: TAP, segments: ['By whom', 'this bridge was', 'built?'], wrong: 1, fix: 'was this bridge' }, 'প্রশ্নে was আগে।'),
        q('correct', 2, 'voice.questions', { prompt: { en: 'Who was this poem written?', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['By whom was this poem written?', 'Who was this poem written by?'] }, 'who → by whom — এই নিয়ম।'),
        q('translate', 2, 'voice.questions', { prompt: { bn: 'এই চিঠিটা কে লিখেছিল? (passive-এ লেখো)' }, accept: ['By whom was this letter written?', 'Who was this letter written by?'] }, 'by whom was … written? — এই নিয়ম।'),
        q('order', 3, 'voice.questions', { prompt: { bn: 'passive প্রশ্ন সাজাও: "ওরা বিল মিটিয়েছে কি?"' }, answer: ['Has', 'the', 'bill', 'been', 'paid', 'by', 'them?'] }, 'has … been + V3? — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Imperatives: Let … be + V3', bn: 'আদেশ-অনুরোধের passive — Let … be' },
      minutes: 10,
      concepts: ['voice.imperative'],
      learn: 'আদেশ বা অনুরোধের বাক্যে (imperative) কর্তা দেখা যায় না: **Shut the door.** এর passive-এর ছাঁচ: **Let + object + be + V3**: **Let the door be shut.** না-বাচক আদেশে: **Don\'t touch the wire.** → **Let the wire not be touched.** অনুরোধে (Please …) দুটো রূপ চলে: **You are requested to** + V1, বা Let … be। আর ভদ্রভাবে নির্দেশ দিতে **You are ordered / advised to** + V1।',
      why: 'পরীক্ষায় imperative-এর voice change প্রায় প্রতি বছর আসে: "Open the window." "Do not insult the poor." "Please help me." ছাত্রছাত্রীরা প্রায়ই be ভুলে যায় ("Let the door shut") বা not ভুল জায়গায় বসায়। অফিসের নোটিসে "You are requested to…" খুব চেনা।',
      concept: `আদেশের বাক্যকে passive করতে let দিয়ে শুরু করো, তারপর জিনিস, তারপর be আর V3।

**Let + object + be + V3**

| Active | Passive |
|---|---|
| Shut the door. | **Let** the door **be shut**. |
| Post the letter. | **Let** the letter **be posted**. |
| Help him. | **Let** him **be helped**. |
| Don't touch the wire. | **Let** the wire **not be touched**. |
| Please help me. | **You are requested to** help me. / **Let** me **be helped**. |
| Obey your parents. | **You are advised to** obey your parents. / **Let** your parents **be obeyed**. |`,
      explain: `**object যদি pronoun হয়:** Let-এর পরে object রূপ থাকে (me, him, them) — কারণ let নিজেই ক্রিয়া।
- Help **him**. → Let **him** be helped. (he নয়)

**না-বাচকের দুটো রূপ:**
- Don't insult the poor. → **Let** the poor **not be insulted**. (বেশি প্রচলিত)
- → **Let not** the poor **be insulted**. (পুরোনো, পরীক্ষায় চলে)

**অনুরোধ / উপদেশ / আদেশ — ভাব অনুযায়ী:**
| ভাব | ছাঁচ | উদাহরণ |
|---|---|---|
| অনুরোধ (please) | You are requested to + V1 | Please lend me your pen. → You are requested to lend me your pen. |
| উপদেশ | You are advised to + V1 | Work hard. → You are advised to work hard. |
| আদেশ | You are ordered to + V1 | Get out. → You are ordered to get out. |

**object না থাকলে:** Go home. → You are ordered to go home. (Let … be হয় না)

**Let's / Let us দিয়ে শুরু হলে:** Let us play football. → **Let football be played by us.**

নোটিস বোর্ডে, অফিসের চিঠিতে আর পরীক্ষার হলের নির্দেশে "You are requested to…" প্রায়ই দেখা যায় — এটা বেশি ভদ্র। Let … be-র রূপটা পরীক্ষার রূপান্তরে বেশি চায়, তাই দুটোই জেনে রাখো।

আদেশের বাক্যে কর্তা উহ্য থাকে — আসলে কর্তা হলো তুমি বা তোমরা। তাই passive-এ by you সাধারণত লেখা হয় না। let শব্দটা নিজেই একটা ক্রিয়া, তার পরে যে নামপদ বা সর্বনাম আসে সেটা কর্ম রূপে থাকে, আর তার পরে be এবং মূল ক্রিয়ার V3। পরীক্ষায় দেখো বাক্যটা আদেশ, অনুরোধ না উপদেশ — সেই অনুযায়ী ছাঁচ বেছে নাও।

**মনে রাখার উপায়:** "Let — জিনিস — be — V3"; না-বাচকে not বসে be-এর আগে।

**পরীক্ষার ফাঁদ:** "Let the door shut." ✗ → **Let the door be shut.**`,
      rules: [
        { formula: 'Imperative → Let + object + be + V3', note: 'আদেশের passive — be আর V3 লাগে।' },
        { formula: 'Please … → You are requested to + V1', note: 'অনুরোধে requested, উপদেশে advised, আদেশে ordered।' },
      ],
      examples: [
        ex('দরজাটা বন্ধ করো।', 'Let the door be shut.', 'Let + be + V3 — মনে রাখো।'),
        ex('চিঠিটা পোস্ট করো।', 'Let the letter be posted.', 'জিনিস — let-এর পরে।'),
        ex('তারটা ছুঁয়ো না।', 'Let the wire not be touched.', 'না-বাচক — not be।'),
        ex('দয়া করে আমাকে সাহায্য করো।', 'You are requested to help me.', 'অনুরোধ।'),
        ex('পরিশ্রম করো।', 'You are advised to work hard.', 'উপদেশ — object নেই।'),
        ex('চলো ফুটবল খেলি।', 'Let football be played by us.', 'let us → by us — মনে রাখো।'),
      ],
      translate: [
        { bn: 'দরজাটা বন্ধ করো। (passive-এ)', en: 'Let the door be shut.', literal: 'Let the door shut.', note: 'be লাগে।' },
        { bn: 'তারটা ছুঁয়ো না। (passive-এ)', en: 'Let the wire not be touched.', note: 'not বসে be-এর আগে।' },
        { bn: 'দয়া করে আমাকে সাহায্য করো। (passive-এ)', en: 'You are requested to help me.' },
        { bn: 'চিঠিটা পোস্ট করো। (passive-এ)', en: 'Let the letter be posted.' },
      ],
      rightWrong: [
        { wrong: 'Let the door shut.', right: 'Let the door be shut.', why: 'be লাগে।' },
        { wrong: 'Let he be helped.', right: 'Let him be helped.', why: 'let-এর পরে object রূপ।' },
        { wrong: 'Let the wire be not touch.', right: 'Let the wire not be touched.', why: 'not be + V3 — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'Let-এর পরে be ভুলে যাওয়া', body: '**Let the window open.** — active আদেশ হয়ে গেছে। passive: **Let the window be opened।**' },
        { title: 'object ছাড়া Let … be', body: '**Go home** — object নেই, তাই **Let … be** হয় না: **You are ordered to go home।**' },
      ],
      realLife: 'অফিস নোটিসে: **"All staff are requested to attend the meeting at 11 a.m. Let the fans and lights be switched off before you leave."**',
      revision: [
        'আদেশ → Let + object + be + V3।',
        'না-বাচক → Let … not be + V3।',
        'please → You are requested to + V1 — মনে রাখো।',
        'object না থাকলে → You are ordered / advised to + V1।',
      ],
      items: [
        q('mcq', 1, 'voice.imperative', { prompt: { en: 'Shut the door.', bn: 'passive কোনটি?' }, options: ['Let the door shut.', 'Let the door be shut.', 'The door be shut let.'], answer: 1, whyWrong: ['be নেই।', null, 'ক্রম ভুল।'] }, 'Let + be + V3 — এই নিয়ম।'),
        q('mcq', 1, 'voice.imperative', { prompt: { en: 'Please help me.', bn: 'passive কোনটি?' }, options: ['You are requested to help me.', 'You are requested to helped me.', 'Please be me helped.'], answer: 0, whyWrong: [null, 'to-র পরে V1।', 'অর্থহীন।'] }, 'অনুরোধ — requested to।'),
        q('mcq', 2, 'voice.imperative', { prompt: { en: 'Don\'t touch the wire.', bn: 'passive কোনটি?' }, options: ['Let the wire not be touched.', 'Let the wire be not touch.', 'Don\'t let the wire touched.'], answer: 0, whyWrong: [null, 'V3 নেই।', 'be নেই, অর্থ বদলায়।'] }, 'not be + V3 — এই নিয়ম।'),
        q('mcq', 2, 'voice.imperative', { prompt: { en: 'Help him.', bn: 'passive কোনটি?' }, options: ['Let he be helped.', 'Let him be helped.', 'Let him helped.'], answer: 1, whyWrong: ['let-এর পরে object রূপ।', null, 'be নেই।'] }, 'Let him be + V3 — এই নিয়ম।'),
        q('mcq', 3, 'voice.imperative', { prompt: { en: 'Work hard.', bn: 'passive কোনটি?' }, options: ['Let hard be worked.', 'You are advised to work hard.', 'Let work be hard.'], answer: 1, whyWrong: ['object নেই — Let … be চলে না।', null, 'অর্থ বদলেছে।'] }, 'object নেই — advised to।'),
        q('mcq', 3, 'voice.imperative', { prompt: { en: 'Let us play football.', bn: 'passive কোনটি?' }, options: ['Let football be played by us.', 'Let football is played by us.', 'Let us be played football.'], answer: 0, whyWrong: [null, 'let-এর পরে be।', 'অর্থ বদলেছে।'] }, 'let us → by us — এই নিয়ম।'),
        q('fill', 1, 'voice.imperative', { prompt: { en: 'Let the letter ___ posted.', bn: '"চিঠিটা পোস্ট করো।" — passive।' }, accept: ['be'] }, 'Let + be + V3 — এই নিয়ম।'),
        q('fill', 2, 'voice.imperative', { prompt: { en: 'You are ___ to keep quiet.', bn: '"দয়া করে চুপ করো।" — passive।' }, accept: ['requested'] }, 'অনুরোধ — requested।'),
        q('error', 2, 'voice.imperative', { prompt: TAP, segments: ['Let', 'the windows', 'open.'], wrong: 2, fix: 'be opened.' }, 'be + V3 — এই নিয়ম।'),
        q('error', 3, 'voice.imperative', { prompt: TAP, segments: ['Let', 'the poor', 'be not insult.'], wrong: 2, fix: 'not be insulted.' }, 'not be + V3 — এই নিয়ম।'),
        q('correct', 2, 'voice.imperative', { prompt: { en: 'Let the lights switched off.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Let the lights be switched off.'] }, 'be লাগে।'),
        q('translate', 2, 'voice.imperative', { prompt: { bn: 'দরজাটা বন্ধ করো। (passive-এ লেখো)' }, accept: ['Let the door be shut.', 'Let the door be closed.'] }, 'Let + be + V3 — এই নিয়ম।'),
        q('build', 3, 'voice.imperative', { prompt: { bn: 'passive সাজাও: "গরিবদের অপমান কোরো না।"' }, words: ['Let', 'the', 'poor', 'not', 'be', 'insulted.'], accept: ['Let the poor not be insulted.'] }, 'Let … not be + V3 — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: 'Two objects, other prepositions, dropping the agent', bn: 'দুই কর্ম, by ছাড়া অন্য preposition, by বাদ' },
      minutes: 14,
      concepts: ['voice.special'],
      learn: 'কিছু ক্রিয়ার **দুটো object** থাকে — মানুষ আর জিনিস: He gave **me** **a book**. passive দুইভাবে হয়: **I was given a book** by him. (মানুষ subject — বেশি স্বাভাবিক) / **A book was given to me** by him. আবার কিছু ক্রিয়ার passive-এ **by-এর বদলে অন্য preposition**: I know him → He is known **to** me. আর কাজটা কে করেছে জানা নেই বা জরুরি নয় হলে **by + agent বাদ** দাও: Someone stole my bag → My bag **was stolen**.',
      why: 'give, send, show, tell, teach, offer — এদের দুই রকম passive পরীক্ষায় খুব আসে। "known to", "interested in", "surprised at", "filled with" — এগুলো error spotting-এর প্রিয় বিষয়। আর "by someone, by people, by them" অযথা রেখে দিলে বাক্য অস্বাভাবিক শোনায় — খবর আর বিজ্ঞানের লেখায় by প্রায়ই থাকে না।',
      concept: `**দুই কর্ম (give, send, show, tell, teach, offer)**

| Active | Passive ১ (মানুষ subject) | Passive ২ (জিনিস subject) |
|---|---|---|
| He gave me a book. | **I was given** a book by him. | A book **was given to me** by him. |
| She teaches us English. | **We are taught** English by her. | English **is taught to us** by her. |

**by নয় — অন্য preposition:**
| Active | Passive |
|---|---|
| I **know** him. | He is known **to** me. |
| The news **surprised** me. | I was surprised **at** the news. |
| Music **interests** her. | She is interested **in** music. |
| Smoke **filled** the room. | The room was filled **with** smoke. |
| His work **pleased** me. | I was pleased **with** his work. |`,
      explain: `**by + agent কখন বাদ:**
| পরিস্থিতি | উদাহরণ |
|---|---|
| কে করেছে জানা নেই | Someone stole my bag. → My bag **was stolen**. |
| কর্তা সবাই / লোকজন | People speak English everywhere. → English **is spoken** everywhere. |
| কর্তা স্পষ্ট | The police arrested the thief. → The thief **was arrested**. |
| কর্তা গুরুত্বহীন | They built this temple in 1850. → This temple **was built** in 1850. |

**by people / by someone / by them (অনির্দিষ্ট)** — রেখো না।

**It is said that … (L3-19):**
- People say that he is honest. → **It is said that** he is honest. / **He is said to be** honest.

**দুই কর্মে to মনে রাখো:** জিনিস subject হলে মানুষের আগে **to**: A book was given **to** me.

**আরও কিছু preposition:**
- The hall **was crowded with** people.
- He **was married to** a doctor. (by নয়)
- The top of the hill **is covered with** snow.

পরীক্ষায় যে বাক্যগুলোর passive-এ by আসে না, সেগুলো আলাদা করে মুখস্থ রাখো — known to, interested in, surprised at, filled with, covered with, pleased with। error spotting-এ এই preposition বদলে দিয়ে প্রশ্ন করা হয়।

দুই কর্মওয়ালা বাক্যে কোনটাকে কর্তা বানাবে সেটা তোমার পছন্দ, তবে মানুষকে কর্তা করলে বাক্য বেশি স্বাভাবিক শোনায়। পরীক্ষায় যদি নির্দিষ্ট করে বলা থাকে কোনটাকে কর্তা করতে হবে, তাহলে সেই নির্দেশ মেনে চলো, আর জিনিস কর্তা হলে মানুষের আগে to বসাতে ভুলো না।

**মনে রাখার উপায়:** "মানুষ আগে — given; জিনিস আগে — given **to**"; "অজানা কর্তা — by বাদ"।

**পরীক্ষার ফাঁদ:** "He is known by everyone in the village." → স্বাভাবিক রূপ **He is known to everyone in the village.**`,
      rules: [
        { formula: 'He gave me a book → I was given a book / A book was given to me', note: 'জিনিস subject হলে মানুষের আগে to।' },
        { formula: 'known to · interested in · surprised at · filled with', note: 'এদের পরে নির্দিষ্ট preposition বসে; পরীক্ষায় এগুলোই চায়। (surprised by-ও শুদ্ধ ইংরেজি।)' },
      ],
      examples: [
        ex('তিনি আমাকে একটা বই দিয়েছিলেন।', 'I was given a book by him.', 'মানুষ subject।'),
        ex('তিনি আমাকে একটা বই দিয়েছিলেন।', 'A book was given to me by him.', 'জিনিস subject — to।'),
        ex('আমি ওকে চিনি।', 'He is known to me.', 'known to — মনে রাখো।'),
        ex('খবরটা শুনে আমি অবাক হয়েছিলাম।', 'I was surprised at the news.', 'surprised at — মনে রাখো।'),
        ex('আমার ব্যাগ চুরি হয়েছে।', 'My bag was stolen.', 'অজানা কর্তা — by বাদ।'),
        ex('ঘরটা ধোঁয়ায় ভরে গিয়েছিল।', 'The room was filled with smoke.', 'filled with — মনে রাখো।'),
      ],
      translate: [
        { bn: 'আমার ব্যাগ চুরি হয়েছে।', en: 'My bag has been stolen.', literal: 'My bag has been stolen by someone.', note: 'অজানা কর্তা — by বাদ।' },
        { bn: 'ওর গানে আগ্রহ আছে।', en: 'She is interested in music.', note: 'interested in — মনে রাখো।' },
        { bn: 'আমি ওকে চিনি। (passive-এ)', en: 'He is known to me.' },
        { bn: 'তিনি আমাদের ইংরেজি পড়ান। (passive-এ)', en: 'We are taught English by her.' },
      ],
      rightWrong: [
        { wrong: 'He is known by me.', right: 'He is known to me.', why: 'know-এর passive-এ to।' },
        { wrong: 'She is interested on music.', right: 'She is interested in music.', why: 'interested in — মনে রাখো।' },
        { wrong: 'A book was given me by him.', right: 'A book was given to me by him.', why: 'জিনিস subject হলে to me।' },
      ],
      mistakes: [
        { title: 'অজানা কর্তায় by রেখে দেওয়া', body: '**My purse was stolen by someone.** — অযথা। **My purse was stolen।** যথেষ্ট।' },
        { title: 'surprised-এর পরে কোন preposition', body: 'পরীক্ষায় অনুভূতির passive-এ নির্দিষ্ট preposition চায়: **surprised at, pleased with, satisfied with, interested in।** (surprised by-ও শুদ্ধ, তবে পরীক্ষায় at লেখো।)' },
      ],
      realLife: 'সংবাদে: **"A new school was opened in the village yesterday. The students were given free books, and the building was decorated with flowers. English is taught to all classes."**',
      revision: [
        'দুই কর্ম: I was given a book / A book was given to me।',
        'known to, interested in, surprised at, filled with — মনে রাখো।',
        'অজানা বা অনির্দিষ্ট কর্তা — by বাদ।',
        'People say that … → It is said that … — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'voice.special', { prompt: { en: 'He gave me a book.', bn: 'কোন passive ঠিক?' }, options: ['I was given a book by him.', 'Me was given a book by him.', 'I was gave a book by him.'], answer: 0, whyWrong: [null, 'subject রূপে I।', 'V3 — given — মনে রাখো।'] }, 'মানুষ subject — I was given।'),
        q('mcq', 1, 'voice.special', { prompt: { en: 'I know him.', bn: 'passive কোনটি?' }, options: ['He is known by me.', 'He is known to me.', 'He is knew to me.'], answer: 1, whyWrong: ['know-এর passive-এ to।', null, 'V3 — known — মনে রাখো।'] }, 'known to — এই নিয়ম।'),
        q('mcq', 2, 'voice.special', { prompt: { en: 'Someone stole my bag.', bn: 'স্বাভাবিক passive কোনটি?' }, options: ['My bag was stolen by someone.', 'My bag was stolen.', 'My bag stole.'], answer: 1, whyWrong: ['by someone অযথা।', null, 'passive নয়, অর্থ বদলায়।'] }, 'অজানা কর্তা — by বাদ।'),
        q('mcq', 2, 'voice.special', { prompt: { en: 'The news surprised me.', bn: 'passive কোনটি?' }, options: ['I was surprised at the news.', 'I was surprised on the news.', 'I surprised at the news.'], answer: 0, whyWrong: [null, 'surprised at — মনে রাখো।', 'be নেই।'] }, 'surprised at — এই নিয়ম।'),
        q('mcq', 3, 'voice.special', { prompt: { en: 'She teaches us English.', bn: 'জিনিস subject করে passive কোনটি?' }, options: ['English is taught us by her.', 'English is taught to us by her.', 'English is teached to us by her.'], answer: 1, whyWrong: ['to নেই।', null, 'V3 — taught — মনে রাখো।'] }, 'জিনিস subject — to us।'),
        q('mcq', 3, 'voice.special', { prompt: { en: 'People say that he is honest.', bn: 'passive কোনটি?' }, options: ['It is said that he is honest.', 'It says that he is honest.', 'He is said honest by people.'], answer: 0, whyWrong: [null, 'it says অন্য অর্থ।', 'to be নেই, by people অযথা।'] }, 'it is said that — এই নিয়ম।'),
        q('fill', 1, 'voice.special', { prompt: { en: 'She is interested ___ music.', bn: 'ঠিক preposition লেখো।' }, accept: ['in'] }, 'interested in — এই নিয়ম।'),
        q('fill', 2, 'voice.special', { prompt: { en: 'The room was filled ___ smoke.', bn: 'ঠিক preposition লেখো।' }, accept: ['with'] }, 'filled with — এই নিয়ম।'),
        q('error', 2, 'voice.special', { prompt: TAP, segments: ['The headmaster', 'is known by', 'every family in the village.'], wrong: 1, fix: 'is known to' }, 'known to — এই নিয়ম।'),
        q('error', 3, 'voice.special', { prompt: TAP, segments: ['A gold medal', 'was given him', 'by the governor.'], wrong: 1, fix: 'was given to him' }, 'জিনিস subject — to।'),
        q('correct', 2, 'voice.special', { prompt: { en: 'I was pleased by his work.', bn: 'প্রচলিত preposition দিয়ে লেখো।' }, accept: ['I was pleased with his work.'] }, 'pleased with — এই নিয়ম।'),
        q('translate', 2, 'voice.special', { prompt: { bn: 'আমার ব্যাগ চুরি হয়েছে।' }, accept: ['My bag has been stolen.', 'My bag was stolen.', 'My bag got stolen.'] }, 'অজানা কর্তা — by বাদ।'),
        q('translate', 3, 'voice.special', { prompt: { bn: 'তিনি আমাদের ইংরেজি পড়ান। (passive-এ লেখো)' }, accept: ['We are taught English by her.', 'We are taught English by him.', 'English is taught to us by her.', 'English is taught to us by him.'] }, 'মানুষ বা জিনিস subject।'),
      ],
    }),
  ],
};
