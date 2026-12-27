'use strict';

/**
 * L1-03 Verb. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: transitive & intransitive (incl. verbs that are both, and "discuss about" / "reach at" traps), regular
 * V1–V2–V3 with -ed spelling and pronunciation, irregular verbs in four groups (no change, one change, two changes,
 * vowel change), linking verbs + adjective (looks happy, not happily). Main vs helping → L0-11; -ing spelling → L2-03.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-03-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-03',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'সকর্মক ও অকর্মক ক্রিয়া, নিয়মিত ক্রিয়ার V1-V2-V3 আর -ed-এর বানান, অনিয়মিত ক্রিয়া দলে ভাগ করে মুখস্থ করার কৌশল, আর সংযোজক ক্রিয়া (look, seem, become) যার পরে বিশেষণ বসে।',
    en: 'Transitive and intransitive verbs, regular V1–V2–V3, irregular verbs in groups, and linking verbs.',
  },
  prerequisites: ['L1-02'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Transitive and intransitive verbs', bn: 'সকর্মক ও অকর্মক ক্রিয়া' },
      minutes: 15,
      concepts: ['verb.transitive_intransitive'],
      learn: 'যে ক্রিয়ার একটা **কর্ম (object)** লাগে — **transitive (সকর্মক)**: She **reads** a book। যে ক্রিয়ার কর্ম লাগে না — **intransitive (অকর্মক)**: The baby **sleeps**। এই পাঠে দুটো চেনা, আর পরীক্ষার দুই প্রিয় ফাঁদ: **discuss about** ✗ আর **reach at** ✗।',
      why: 'কোন ক্রিয়ার পরে সরাসরি কর্ম বসে আর কোনটার পরে preposition লাগে — এটা না জানলে **"discuss about the matter", "reached at the station", "listen the song"** — এমন ভুল হয়। এগুলো error spotting-এর একদম চেনা প্রশ্ন। আর passive voice শিখতে গেলেও সকর্মক-অকর্মক জানা দরকার (শুধু সকর্মকেরই passive হয়)।',
      concept: `বাংলা ব্যাকরণে পড়েছ: "রাম **ভাত** খায়" — কী খায়? ভাত — কর্ম আছে, তাই **সকর্মক**। "শিশুটি ঘুমোচ্ছে" — কী ঘুমোচ্ছে? প্রশ্নটাই অর্থহীন — **অকর্মক**।

ইংরেজিতেও একই পরীক্ষা: ক্রিয়ার পরে **"what?" / "whom?"** জিজ্ঞেস করো। উত্তর থাকলে transitive।

- She reads — **what?** — a book → transitive
- The baby sleeps — what? — (উত্তর নেই) → intransitive`,
      explain: `**পরীক্ষা: ক্রিয়ার পরে "কী / কাকে?"**

| Transitive (কর্ম লাগে) | Intransitive (কর্ম লাগে না) |
|---|---|
| eat **rice**, write **a letter** | sleep, arrive, come, go |
| buy **a pen**, love **my mother** | laugh, cry, die, sit |
| discuss **the matter**, reach **home** | rise, fall, happen, exist |

**অকর্মক ক্রিয়ার পরে স্থান-কাল বসতে পারে, কিন্তু সেটা কর্ম নয়:** He sleeps **at night**. She went **to Delhi**.

**দুই রকমই হতে পারে:**
- He **runs** fast. (অকর্মক) / He **runs** a shop. (সকর্মক — দোকান চালায়)
- The bell **rang**. / He **rang** the bell.
- The door **opened**. / She **opened** the door.

**পরীক্ষার ফাঁদ — সকর্মক ক্রিয়ার পরে বাড়তি preposition:**

| ✗ ভুল | ✓ ঠিক | কেন |
|---|---|---|
| discuss **about** the plan | discuss the plan | discuss নিজেই "নিয়ে আলোচনা করা" |
| reached **at** the station | reached the station | reach সকর্মক (কিন্তু arrive **at**) |
| enter **into** the room | enter the room | ঘরে ঢোকা — enter |
| order **for** tea | order tea | |
| resemble **to** his father | resemble his father | |

**উল্টো ফাঁদ — অকর্মক ক্রিয়ার পরে preposition লাগে:**
- listen **to** music (✗ listen music) · wait **for** the bus · reply **to** the letter · arrive **at / in**

**কৌশল:** বাংলা "নিয়ে, -এ, -কে" দেখে preposition বসানোর আগে ভাবো — ইংরেজি ক্রিয়াটা নিজেই কি কর্ম নিতে পারে? discuss, reach, enter, attend, resemble, marry — এরা সরাসরি কর্ম নেয়।`,
      rules: [
        { formula: 'Transitive: verb + object (what? / whom?) · Intransitive: no object', note: 'ক্রিয়ার পরে "কী / কাকে" জিজ্ঞেস করে উত্তর পেলে সকর্মক।' },
        { formula: 'discuss / reach / enter / attend / resemble + object (no preposition)', note: 'এই ক্রিয়াগুলোর পরে about, at, into, to বসে না।' },
        { formula: 'listen to · wait for · reply to · arrive at / in', note: 'এই ক্রিয়াগুলোর পরে preposition লাগবেই।' },
      ],
      examples: [
        ex('সে একটা চিঠি লিখল।', 'She wrote a letter.', 'কী লিখল? চিঠি — সকর্মক।'),
        ex('শিশুটি ঘুমোচ্ছে।', 'The baby is sleeping.', 'কর্ম নেই — অকর্মক।'),
        ex('আমরা পরিকল্পনাটা নিয়ে আলোচনা করলাম।', 'We discussed the plan.', 'discuss-এর পরে about নয়।'),
        ex('আমরা দশটায় স্টেশনে পৌঁছলাম।', 'We reached the station at ten.', 'reach-এর পরে at নয়।'),
        ex('ট্রেন সময়মতো পৌঁছেছে।', 'The train arrived on time.', 'arrive অকর্মক।'),
        ex('আমি গান শুনছি।', 'I am listening to music.', 'listen-এর পরে to লাগে।'),
      ],
      translate: [
        { bn: 'আমরা বিষয়টা নিয়ে আলোচনা করব।', en: 'We will discuss the matter.', note: 'discuss-এর পরে about নেই।' },
        { bn: 'সে রাতে বাড়ি পৌঁছল।', en: 'He reached home at night.', note: 'reach-এর পরে at নেই।' },
        { bn: 'আমরা বাসের জন্য অপেক্ষা করছি।', en: 'We are waiting for the bus.', note: 'wait-এর পরে for লাগে।' },
        { bn: 'তিনি ঘরে ঢুকলেন।', en: 'He entered the room.' },
      ],
      rightWrong: [
        { wrong: 'We discussed about the problem.', right: 'We discussed the problem.', why: 'discuss-এর পরে about বসে না।' },
        { wrong: 'The train reached at Howrah late.', right: 'The train reached Howrah late.', why: 'reach-এর পরে at বসে না।' },
        { wrong: 'Please listen me.', right: 'Please listen to me.', why: 'listen-এর পরে to লাগে।' },
      ],
      mistakes: [
        { title: 'বাংলার "নিয়ে" দেখে about', body: '"বিষয়টা নিয়ে আলোচনা" থেকে **discuss about** — ভুল। discuss-এর মধ্যেই "নিয়ে" আছে: **discuss the matter**। (কিন্তু বিশেষ্যে: a discussion **about** the matter।)' },
        { title: 'reach আর arrive গুলিয়ে ফেলা', body: '**reach** সরাসরি জায়গা নেয়: reach Kolkata। **arrive**-এর পরে at / in: arrive **at** the station, arrive **in** Kolkata।' },
      ],
      realLife: 'অফিসের মিটিংয়ে: **"Let us discuss the budget."** ফোনে: **"I will reach the office by ten."**, **"Please wait for me."** — এই বাক্যগুলো রোজ লাগে, আর বাড়তি preposition দিলেই ভুল শোনায়।',
      revision: [
        'সকর্মক — কর্ম লাগে (eat rice); অকর্মক — কর্ম লাগে না (sleep, arrive)।',
        'discuss, reach, enter, attend, resemble — পরে সরাসরি কর্ম, preposition নয়।',
        'listen to, wait for, reply to, arrive at / in — preposition লাগবেই।',
        'কিছু ক্রিয়া দুই রকমই: run, ring, open।',
      ],
      items: [
        q('mcq', 1, 'verb.transitive_intransitive', { prompt: { en: 'She wrote a letter.', bn: '"wrote" কোন ধরনের ক্রিয়া?' }, options: ['সকর্মক (transitive)', 'অকর্মক (intransitive)', 'সাহায্যকারী'], answer: 0, whyWrong: [null, 'কী লিখল? a letter — কর্ম আছে।', 'wrote এখানে মূল ক্রিয়া।'] }, 'কী লিখল? **a letter**। কাজটা যার ওপর পড়ছে সেই কর্ম আছে, তাই wrote সকর্মক। যেমন: He kicked the ball.'),
        q('mcq', 1, 'verb.transitive_intransitive', { prompt: { en: 'The baby is sleeping.', bn: '"sleeping" কোন ধরনের ক্রিয়া?' }, options: ['সকর্মক', 'অকর্মক', 'সংযোজক'], answer: 1, whyWrong: ['কী ঘুমোচ্ছে? — উত্তর নেই, কর্ম নেই।', null, 'sleep সংযোজক ক্রিয়া নয়।'] }, 'ঘুমের কাজটা অন্য কিছুর ওপর পড়ে না, "কী ঘুমোচ্ছে" প্রশ্ন চলে না, তাই কর্ম নেই, অকর্মক। যেমন: Birds fly.'),
        q('mcq', 2, 'verb.transitive_intransitive', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['We discussed about the plan.', 'We discussed the plan.', 'We discussed on the plan.'], answer: 1, whyWrong: ['discuss-এর পরে about নয়।', null, 'discuss-এর পরে on নয়।'] }, '**discuss** মানেই কোনো বিষয়ে আলোচনা করা, তাই পরে about ছাড়া সরাসরি বিষয়টা বসে। যেমন: They discussed the problem.'),
        q('mcq', 2, 'verb.transitive_intransitive', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He reached at Delhi.', 'He reached Delhi.', 'He reached to Delhi.'], answer: 1, whyWrong: ['reach-এর পরে at নয়।', null, 'reach-এর পরে to নয়।'] }, '**reach**-এর পরে সরাসরি জায়গার নাম বসে, at বা to লাগে না। বাংলার "দিল্লিতে" দেখে ভুল কোরো না। যেমন: We reached home.'),
        q('mcq', 3, 'verb.transitive_intransitive', { prompt: { bn: 'কোন বাক্যে "ran" সকর্মক?' }, options: ['He ran fast.', 'He ran to school.', 'He ran a small shop.'], answer: 2, whyWrong: ['fast কর্ম নয় — অকর্মক।', 'to school স্থান — অকর্মক।', null] }, 'কী চালাত? **a small shop**, মানে কর্ম আছে; এখানে ran মানে চালানো। যেমন: She runs a school.'),
        q('mcq', 3, 'verb.transitive_intransitive', { prompt: { bn: 'কোন বাক্যটি ভুল?' }, options: ['We arrived at the station.', 'We reached the station.', 'We reached at the station.'], answer: 2, whyWrong: ['ঠিক — arrive at।', 'ঠিক — reach + জায়গা।', null] }, '**reach** নিজেই জায়গাটাকে সরাসরি নেয়, তাই at বাড়তি; at বসে arrive-এর সঙ্গে। যেমন: The bus reached the village.'),
        q('fill', 1, 'verb.transitive_intransitive', { prompt: { en: 'Please listen ___ the teacher.', bn: 'ঠিক preposition বসাও।' }, accept: ['to'], options: ['to', 'at', '—'] }, '**listen**-এর পরে যার কথা শোনা হয় তার আগে to বসে। যেমন: I listen to music.'),
        q('fill', 2, 'verb.transitive_intransitive', { prompt: { en: 'We are waiting ___ the result.', bn: 'ঠিক preposition বসাও।' }, accept: ['for'], options: ['for', 'to', 'on'] }, 'কিছুর জন্য অপেক্ষা করা বোঝাতে **wait for** বসে। যেমন: She is waiting for the bus.'),
        q('error', 2, 'verb.transitive_intransitive', { prompt: TAP, segments: ['The committee', 'discussed about', 'the new rules.'], wrong: 1, fix: 'discussed' }, '**discussed**-এর পরে সরাসরি বিষয় বসে, about বাড়তি; বাংলার "নিয়ে" থেকে এই ভুল হয়। যেমন: We discussed the budget.'),
        q('error', 3, 'verb.transitive_intransitive', { prompt: TAP, segments: ['The thief', 'entered into', 'the house at night.'], wrong: 1, fix: 'entered' }, 'ঘর বা বাড়িতে ঢোকা বোঝাতে শুধু **enter** বসে, into লাগে না। যেমন: She entered the room.'),
        q('correct', 2, 'verb.transitive_intransitive', { prompt: { en: 'The train reached at Howrah late.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The train reached Howrah late.', 'The train arrived at Howrah late.', 'The train arrived late at Howrah.'] }, '**reached**-এর পরে at বসে না; হয় reached Howrah, নয়তো arrived at Howrah। যেমন: He reached the office early.'),
        q('translate', 2, 'verb.transitive_intransitive', { prompt: { bn: 'আমরা বিষয়টা নিয়ে আলোচনা করব।' }, accept: ['We will discuss the matter.', 'We shall discuss the matter.', 'We will discuss the issue.', 'We will discuss the topic.'] }, '"বিষয়টা নিয়ে" থাকলেও **discuss**-এর পরে about বসে না, সরাসরি the matter। যেমন: Let us discuss the plan.'),
        q('translate', 3, 'verb.transitive_intransitive', { prompt: { bn: 'সে রাতে বাড়ি পৌঁছল।' }, accept: ['He reached home at night.', 'She reached home at night.', 'He got home at night.', 'She got home at night.'] }, '**home**-এর আগে reach বা get-এর পরে at, to কিছুই বসে না; অতীত বলে reached বা got। যেমন: We got home late.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Regular verbs: V1, V2, V3', bn: 'নিয়মিত ক্রিয়া: V1, V2, V3' },
      minutes: 15,
      concepts: ['verb.regular_forms'],
      learn: 'প্রতিটি ইংরেজি ক্রিয়ার তিনটে মূল রূপ: **V1** (present — play), **V2** (past — played), **V3** (past participle — played)। **নিয়মিত (regular)** ক্রিয়ায় V2 আর V3 দুটোই **-ed** জুড়ে হয়। এই পাঠে -ed-এর বানানের নিয়ম আর তার তিন রকম উচ্চারণ।',
      why: 'সব tense দাঁড়িয়ে আছে এই তিন রূপের ওপর: past indefinite-এ V2, perfect আর passive-এ V3। আর -ed-এর বানানে ভুল — **stoped, studyed, plaied, admited** — পরীক্ষায় আর লেখায় খুব সাধারণ। নিয়মগুলো চার-পাঁচটা, একবার শিখলে হাজার ক্রিয়ায় খাটবে।',
      concept: `বাংলায় "খেলি — খেললাম — খেলেছি" — ক্রিয়ার শেষটা বদলায়।

ইংরেজিতে নিয়মিত ক্রিয়ায় শেষে **-ed**:
**play** (খেলি) → **played** (খেললাম) → **(have) played** (খেলেছি)

মনে রাখো: নিয়মিত ক্রিয়ায় **V2 আর V3 একই** — শুধু ব্যবহার আলাদা: "I **played**" (V2), "I have **played**" (V3)।`,
      explain: `**-ed জোড়ার পাঁচ নিয়ম:**

| নিয়ম | উদাহরণ |
|---|---|
| ১. সাধারণত **+ ed** | play → play**ed**, work → work**ed**, help → help**ed** |
| ২. শেষে **e** থাকলে শুধু **+ d** | live → live**d**, love → love**d**, arrive → arrive**d** |
| ৩. **ব্যঞ্জন + y** → **ied** | study → stud**ied**, cry → cr**ied**, carry → carr**ied** |
| ৪. **স্বর + y** → শুধু **ed** | play → play**ed**, enjoy → enjoy**ed**, stay → stay**ed** |
| ৫. **এক স্বর + এক ব্যঞ্জন** (ছোট শব্দ / শেষে জোর) → শেষ ব্যঞ্জন **দ্বিগুণ** | stop → sto**pp**ed, plan → pla**nn**ed, admit → admi**tt**ed, prefer → prefe**rr**ed |

**নিয়ম ৫-এর সাবধানতা:**
- দুটো স্বর থাকলে দ্বিগুণ নয়: rain → rained, need → needed
- দুটো ব্যঞ্জন থাকলে দ্বিগুণ নয়: help → helped, want → wanted
- শেষ syllable-এ জোর না থাকলে দ্বিগুণ নয়: **VI**sit → visited, **O**pen → opened
- w, x, y কখনো দ্বিগুণ নয়: fix → fixed, show → showed

**-ed-এর তিন উচ্চারণ:**

| উচ্চারণ | কখন | উদাহরণ |
|---|---|---|
| "ট" (/t/) | p, k, s, sh, ch, f-এর পরে | helped, worked, washed |
| "ড" (/d/) | অন্য আওয়াজের পরে | played, lived, cleaned |
| "ইড" (/ɪd/) | t বা d-এর পরে | wanted, needed, visited |

**কৌশল:** নতুন ক্রিয়া শিখলে তিনটে রূপ একসঙ্গে বলো — "stop, stopped, stopped"। মুখে বললে বানানও মনে থাকে।`,
      rules: [
        { formula: 'V1 + ed = V2 = V3 (regular verbs)', note: 'নিয়মিত ক্রিয়ায় V2 আর V3 একই — শেষে -ed।' },
        { formula: 'e → +d · consonant + y → ied · short CVC → double + ed', note: 'উদাহরণ: live → lived, study → studied, stop → stopped।' },
      ],
      examples: [
        ex('আমি কাল ক্রিকেট খেললাম।', 'I played cricket yesterday.', 'play → played (স্বর + y — শুধু ed)।'),
        ex('সে সারা রাত পড়েছিল।', 'She studied all night.', 'study → studied (ব্যঞ্জন + y)।'),
        ex('বাসটা হঠাৎ থেমে গেল।', 'The bus stopped suddenly.', 'stop → stopped (p দ্বিগুণ)।'),
        ex('তারা গ্রামে থাকত।', 'They lived in a village.', 'live → lived (শুধু d)।'),
        ex('আমরা একটা ভ্রমণের পরিকল্পনা করেছি।', 'We have planned a trip.', 'V3 — planned (n দ্বিগুণ)।'),
        ex('তিনি দোষ স্বীকার করলেন।', 'He admitted his mistake.', 'admit — শেষে জোর, t দ্বিগুণ।'),
      ],
      translate: [
        { bn: 'বাচ্চাটা কাঁদল।', en: 'The child cried.', note: 'cry → cried — ক্রিয়ার রূপ।' },
        { bn: 'আমরা দিঘায় দুদিন থাকলাম।', en: 'We stayed in Digha for two days.', note: 'stay → stayed (y থাকে)।' },
        { bn: 'সে আমাকে সাহায্য করল।', en: 'He helped me.' },
        { bn: 'আমি দরজাটা খুললাম।', en: 'I opened the door.', note: 'open — জোর শুরুতে, n দ্বিগুণ নয়।' },
      ],
      rightWrong: [
        { wrong: 'The car stoped at the signal.', right: 'The car stopped at the signal.', why: 'stop — এক স্বর + এক ব্যঞ্জন, p দ্বিগুণ।' },
        { wrong: 'She studyed hard for the exam.', right: 'She studied hard for the exam.', why: 'ব্যঞ্জন + y → ied।' },
        { wrong: 'We visitted our uncle.', right: 'We visited our uncle.', why: 'visit-এ জোর শুরুতে — t দ্বিগুণ নয়।' },
      ],
      mistakes: [
        { title: 'সব জায়গায় অক্ষর দ্বিগুণ করা', body: '**visitted, openned, helpped** — ভুল। দ্বিগুণ হয় শুধু ছোট এক-স্বর-এক-ব্যঞ্জন শব্দে বা শেষে জোর থাকলে: **stopped, planned, admitted**।' },
        { title: 'y-এর নিয়ম উল্টে ফেলা', body: '**plaied, enjoied** — ভুল (স্বর + y — y থাকে)। **studyed, cryed** — ভুল (ব্যঞ্জন + y — ied)।' },
      ],
      realLife: 'দরখাস্তে: **"I joined the company in 2020 and worked there for three years."** রিপোর্টে: **"The meeting started at ten and ended at noon."** — অতীত বলতে V2 সবসময় লাগে।',
      revision: [
        'নিয়মিত ক্রিয়া: V1 + ed = V2 = V3।',
        'e দিয়ে শেষ — শুধু d (lived); ব্যঞ্জন + y — ied (studied); স্বর + y — ed (played)।',
        'ছোট এক-স্বর-এক-ব্যঞ্জন শব্দে শেষ ব্যঞ্জন দ্বিগুণ (stopped); visit, open-এ নয়।',
        '-ed-এর উচ্চারণ: ট (helped), ড (played), ইড (wanted)।',
      ],
      items: [
        q('mcq', 1, 'verb.regular_forms', { prompt: { bn: '"play"-এর V2 কোনটি?' }, options: ['plaied', 'played', 'playd'], answer: 1, whyWrong: ['স্বর + y — y বদলায় না।', null, 'e নেই, তাই পুরো ed।'] }, '**play**-তে y-এর আগে স্বরবর্ণ (vowel: a, e, i, o, u) a আছে, তাই y বদলায় না, শুধু ed জোড়ে। যেমন: stay থেকে stayed।'),
        q('mcq', 1, 'verb.regular_forms', { prompt: { bn: '"live"-এর V2 কোনটি?' }, options: ['liveed', 'lived', 'livved'], answer: 1, whyWrong: ['শেষে e থাকলে শুধু d।', null, 'v দ্বিগুণ হয় না।'] }, '**live**-এর শেষে আগে থেকেই e আছে, তাই শুধু d জোড়ে: lived। যেমন: love থেকে loved।'),
        q('mcq', 2, 'verb.regular_forms', { prompt: { bn: '"study"-এর V2 কোনটি?' }, options: ['studyed', 'studied', 'studdied'], answer: 1, whyWrong: ['ব্যঞ্জন + y → ied।', null, 'd দ্বিগুণ হয় না।'] }, '**study**-তে y-এর আগে ব্যঞ্জনবর্ণ d, তাই y উঠে i হয়, তারপর ed: studied। যেমন: carry থেকে carried।'),
        q('mcq', 2, 'verb.regular_forms', { prompt: { bn: '"stop"-এর V2 কোনটি?' }, options: ['stoped', 'stopped', 'stopt'], answer: 1, whyWrong: ['এক স্বর + এক ব্যঞ্জন — p দ্বিগুণ।', null, 'stopt প্রচলিত বানান নয়।'] }, '**stop** ছোট শব্দ, শেষে একটা স্বরবর্ণের পরে একটা ব্যঞ্জন, তাই p দুবার: stopped। যেমন: drop থেকে dropped।'),
        q('mcq', 3, 'verb.regular_forms', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['visitted', 'visited', 'visitd'], answer: 1, whyWrong: ['জোর শুরুতে (VI-sit) — t দ্বিগুণ নয়।', null, 'পুরো ed লাগবে।'] }, '**visit**-এ উচ্চারণের জোর প্রথম অংশে, তাই t দ্বিগুণ হয় না, শুধু ed: visited। যেমন: open থেকে opened।'),
        q('mcq', 3, 'verb.regular_forms', { prompt: { bn: 'কোন ক্রিয়ার -ed "ইড" উচ্চারণে হয়?' }, options: ['helped', 'played', 'wanted'], answer: 2, whyWrong: ['helped — "ট" আওয়াজ।', 'played — "ড" আওয়াজ।', null] }, '**want**-এর শেষে t, আর t বা d-এর পরে -ed আলাদা "ইড" শোনায়: wanted। যেমন: needed শব্দেও তাই।'),
        q('fill', 1, 'verb.regular_forms', { prompt: { en: 'I ___ my homework last night.', bn: 'finish-এর V2 লেখো।' }, accept: ['finished'] }, 'last night মানে কাজটা অতীতে, তাই V2 (অতীত রূপ); **finish**-এ শুধু ed জোড়ে: finished। যেমন: I washed my clothes yesterday.'),
        q('fill', 2, 'verb.regular_forms', { prompt: { en: 'The baby ___ all night.', bn: 'cry-এর V2 লেখো।' }, accept: ['cried'] }, '**cry**-তে y-এর আগে ব্যঞ্জন r, তাই y হয়ে যায় i, তারপর ed: cried। যেমন: try থেকে tried।'),
        q('fill', 3, 'verb.regular_forms', { prompt: { en: 'We have ___ a picnic for Sunday.', bn: 'plan-এর V3 লেখো।' }, accept: ['planned'] }, 'have-এর পরে V3 (তৃতীয় রূপ) বসে; **plan**-এর শেষের n দুবার হয়ে planned। যেমন: We have planned a trip.'),
        q('error', 2, 'verb.regular_forms', { prompt: TAP, segments: ['The bus', 'stoped', 'near the school.'], wrong: 1, fix: 'stopped' }, '**stop**-এর মতো ছোট শব্দে ed জোড়ার আগে p দুবার হয়, তাই stopped। যেমন: The rain stopped.'),
        q('error', 3, 'verb.regular_forms', { prompt: TAP, segments: ['We', 'enjoied', 'the trip a lot.'], wrong: 1, fix: 'enjoyed' }, '**enjoy**-এ y-এর আগে স্বরবর্ণ o, তাই y বদলায় না: enjoyed। যেমন: He played well.'),
        q('correct', 2, 'verb.regular_forms', { prompt: { en: 'She studyed hard for the exam.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She studied hard for the exam.'] }, '**study**-তে y-এর আগে ব্যঞ্জন, তাই y বদলে ied হয়: studied। যেমন: I copied the notes.'),
        q('translate', 2, 'verb.regular_forms', { prompt: { bn: 'আমরা দিঘায় দুদিন থাকলাম।' }, accept: ['We stayed in Digha for two days.', 'We stayed at Digha for two days.', 'We stayed two days in Digha.'] }, '"থাকলাম" অতীত, তাই **stayed**; y-এর আগে স্বরবর্ণ বলে y থেকে যায়। যেমন: They stayed at a hotel.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Irregular verbs in groups', bn: 'অনিয়মিত ক্রিয়া — দলে ভাগ করে' },
      minutes: 18,
      concepts: ['verb.irregular_forms'],
      learn: 'অনেক সাধারণ ক্রিয়া -ed নেয় না — **go → went → gone**, **write → wrote → written**। এরা **irregular (অনিয়মিত)**। একটা একটা করে মুখস্থ না করে **চারটে দলে** ভাগ করলে মনে রাখা সহজ। এই পাঠে সেই চারটে দল।',
      why: 'রোজকার সবচেয়ে বেশি ব্যবহৃত ক্রিয়াগুলোর প্রায় সবই অনিয়মিত: go, come, eat, write, see, take, give। **"I have went", "He goed", "She has wrote"** — এমন ভুলে লেখা অশুদ্ধ দেখায়, আর perfect tense ও passive voice-এর প্রশ্নে V3 না জানলে উত্তরই দেওয়া যায় না।',
      concept: `বাংলাতেও কিছু ক্রিয়া নিয়ম মানে না: "যাই — **গেলাম**" (যাইলাম নয়)।

ইংরেজিতে এমন ক্রিয়া শ'খানেক। সুখবর: এরা **ছাঁচ মেনে দলে দলে** চলে। একটা দলের একটা ক্রিয়া শিখলে বাকিগুলো সহজে মনে থাকে।

আর আসল সূত্র: **V2 একা বসে** (I went), **V3 বসে have / has / had বা be-এর পরে** (I have gone, it was written)।`,
      explain: `**দল ১ — তিনটে রূপ একই (A-A-A):**
cut-cut-cut · put-put-put · hit-hit-hit · let-let-let · set-set-set · cost-cost-cost · shut-shut-shut · hurt-hurt-hurt · read-read-read (উচ্চারণ বদলায়: রিড — রেড — রেড)

**দল ২ — V2 আর V3 একই (A-B-B):**
buy-bought-bought · bring-brought-brought · think-thought-thought · teach-taught-taught · catch-caught-caught · sell-sold-sold · tell-told-told · find-found-found · make-made-made · say-said-said · pay-paid-paid · keep-kept-kept · sleep-slept-slept · meet-met-met · leave-left-left · send-sent-sent · build-built-built · lose-lost-lost · sit-sat-sat · stand-stood-stood

**দল ৩ — তিনটেই আলাদা, V3-এ -n / -en (A-B-C):**
write-wrote-written · take-took-taken · give-gave-given · eat-ate-eaten · see-saw-seen · speak-spoke-spoken · break-broke-broken · choose-chose-chosen · know-knew-known · grow-grew-grown · fall-fell-fallen · drive-drove-driven · forget-forgot-forgotten · do-did-done · go-went-gone

**দল ৪ — স্বর বদলায় i → a → u:**
begin-began-begun · drink-drank-drunk · ring-rang-rung · sing-sang-sung · swim-swam-swum · sink-sank-sunk

**দুটো বিশেষ:** come-came-**come** · become-became-**become** · run-ran-**run** (V1 আর V3 একই)

**ব্যবহার:**
- **V2 একা:** He **went** home. She **wrote** a letter.
- **V3 সাহায্যকারীর পরে:** He has **gone**. The letter was **written**.
- ✗ I have went · ✗ He has wrote · ✗ I seen it

**কৌশল:** প্রতিদিন একটা দল তিনবার জোরে বলো — "write, wrote, written"। দল ৩ সবচেয়ে বেশি পরীক্ষায় আসে, তাই সেটা বেশি অনুশীলন করো। লেখার সময় নিজেকে জিজ্ঞেস করো — ক্রিয়াটা কি একা বসেছে, নাকি আগে have, has, had বা was, were আছে? একা হলে V2, সাহায্যকারী থাকলে V3। এই একটা প্রশ্নেই অর্ধেক ভুল চলে যায়।`,
      rules: [
        { formula: 'V2 alone (He went) · have / has / had / be + V3 (He has gone)', note: 'V2 একা বসে; V3 বসে have, has, had বা be-এর পরে।' },
        { formula: 'Groups: A-A-A (cut) · A-B-B (buy-bought) · A-B-C (write-wrote-written) · i-a-u (sing-sang-sung)', note: 'চারটে দলে ভাগ করে অনিয়মিত ক্রিয়া মুখস্থ করো।' },
      ],
      examples: [
        ex('সে কাল বাড়ি গেল।', 'He went home yesterday.', 'go-র V2 went — একা।'),
        ex('সে বাড়ি চলে গেছে।', 'He has gone home.', 'has-এর পরে V3 gone।'),
        ex('আমি একটা নতুন জামা কিনলাম।', 'I bought a new shirt.', 'buy-bought-bought (দল ২)।'),
        ex('চিঠিটা ইংরেজিতে লেখা হয়েছিল।', 'The letter was written in English.', 'be-এর পরে V3 written।'),
        ex('আমি এই সিনেমাটা আগে দেখেছি।', 'I have seen this film before.', 'see-saw-seen (দল ৩)।'),
        ex('ঘণ্টা বেজে গেছে।', 'The bell has rung.', 'ring-rang-rung (দল ৪)।'),
      ],
      translate: [
        { bn: 'আমি একটা চিঠি লিখেছি।', en: 'I have written a letter.', note: 'have-এর পরে V3 written।' },
        { bn: 'সে আমাকে একটা বই দিল।', en: 'She gave me a book.', note: 'give-gave — এখানে একা বসেছে, তাই V2।' },
        { bn: 'আমরা ভাত খেয়েছি।', en: 'We have eaten rice.' },
        { bn: 'ছেলেটা গাছ থেকে পড়ে গেল।', en: 'The boy fell from the tree.' },
      ],
      rightWrong: [
        { wrong: 'He has went to Delhi.', right: 'He has gone to Delhi.', why: 'has-এর পরে V3 gone; went হলো V2।' },
        { wrong: 'I seen him yesterday.', right: 'I saw him yesterday.', why: 'একা বসলে V2 saw; seen-এর আগে have লাগে।' },
        { wrong: 'She has wrote three books.', right: 'She has written three books.', why: 'has-এর পরে V3 written।' },
      ],
      mistakes: [
        { title: 'have / has-এর পরে V2', body: '**have went, has wrote, have ate** — ভুল। have / has / had-এর পরে সবসময় V3: **have gone, has written, have eaten**।' },
        { title: 'অনিয়মিত ক্রিয়ায় -ed', body: '**goed, buyed, teached, catched** — ভুল। এগুলো অনিয়মিত: **went, bought, taught, caught**।' },
      ],
      realLife: 'অফিসে: **"I have sent the email."**, **"Have you read the report?"** দরখাস্তে: **"I lost my ID card yesterday."** — অনিয়মিত ক্রিয়া ছাড়া একটা বাক্যও বলা কঠিন।',
      revision: [
        'দল ১ (একই): cut, put, hit, let, read।',
        'দল ২ (V2 = V3): buy-bought, teach-taught, tell-told, keep-kept।',
        'দল ৩ (সব আলাদা): write-wrote-written, go-went-gone, see-saw-seen।',
        'দল ৪ (i-a-u): sing-sang-sung, drink-drank-drunk; V2 একা, V3 have / be-এর পরে।',
      ],
      items: [
        q('mcq', 1, 'verb.irregular_forms', { prompt: { bn: '"go"-র V2 কোনটি?' }, options: ['goed', 'went', 'gone'], answer: 1, whyWrong: ['go অনিয়মিত — -ed নেয় না।', null, 'gone হলো V3।'] }, '**go** নিয়ম মেনে ed নেয় না, রূপ বদলে যায়: go, went, gone; V2 মানে অতীত রূপ went। যেমন: He went home.'),
        q('mcq', 1, 'verb.irregular_forms', { prompt: { bn: '"buy"-এর V2 কোনটি?' }, options: ['buyed', 'bought', 'brought'], answer: 1, whyWrong: ['buy অনিয়মিত।', null, 'brought হলো bring-এর রূপ।'] }, '**buy**-এর অতীত রূপ bought; কাছাকাছি দেখতে brought হলো bring (আনা) থেকে। যেমন: I bought a bag.'),
        q('mcq', 2, 'verb.irregular_forms', { prompt: { en: 'She has ___ a letter to her friend.', bn: 'ঠিকটা বাছো।' }, options: ['wrote', 'written', 'write'], answer: 1, whyWrong: ['has-এর পরে V2 নয়।', null, 'has-এর পরে V1 নয়।'] }, 'আগে **has** আছে, তার পরে V3 (তৃতীয় রূপ) লাগে: write, wrote, written। যেমন: He has written a poem.'),
        q('mcq', 2, 'verb.irregular_forms', { prompt: { bn: 'কোন ক্রিয়ার তিনটে রূপ একই?' }, options: ['cut', 'sit', 'sing'], answer: 0, whyWrong: [null, 'sit-sat-sat — ক্রিয়ার রূপ।', 'sing-sang-sung — ক্রিয়ার রূপ।'] }, '**cut** তিন জায়গায় একই থাকে: cut, cut, cut। যেমন: put আর shut-ও এমন।'),
        q('mcq', 3, 'verb.irregular_forms', { prompt: { bn: '"drink"-এর V3 কোনটি?' }, options: ['drank', 'drunk', 'drinked'], answer: 1, whyWrong: ['drank হলো V2।', null, 'drink অনিয়মিত।'] }, 'তিনটে রূপ drink, drank, **drunk**; V3 হলো শেষেরটা। যেমন: swim, swam, swum।'),
        q('mcq', 3, 'verb.irregular_forms', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I have saw this film.', 'I have seen this film.', 'I seen this film.'], answer: 1, whyWrong: ['have-এর পরে V3 seen।', null, 'seen-এর আগে have লাগে।'] }, '**have**-এর পরে V3 বসে, আর see-র V3 হলো seen, saw নয়। যেমন: I have eaten lunch.'),
        q('fill', 1, 'verb.irregular_forms', { prompt: { en: 'He ___ me a pen yesterday.', bn: 'give-এর V2 লেখো।' }, accept: ['gave'] }, 'yesterday মানে অতীত, তাই give-এর V2 **gave**। যেমন: She gave him water yesterday.'),
        q('fill', 2, 'verb.irregular_forms', { prompt: { en: 'Our teacher ___ us English last year.', bn: 'teach-এর V2 লেখো।' }, accept: ['taught'] }, 'last year মানে অতীত, আর **teach**-এর অতীত রূপ taught, teached নয়। যেমন: He taught maths.'),
        q('fill', 3, 'verb.irregular_forms', { prompt: { en: 'The window was ___ by the storm.', bn: 'break-এর V3 লেখো।' }, accept: ['broken'] }, 'was-এর পরে "ভাঙা হয়েছিল" বোঝাতে V3 বসে: break, broke, **broken**। যেমন: The cup was broken.'),
        q('error', 2, 'verb.irregular_forms', { prompt: TAP, segments: ['My father', 'has went', 'to the office.'], wrong: 1, fix: 'has gone' }, '**has**-এর পরে V2 went বসে না, V3 gone বসে। যেমন: She has gone to school.'),
        q('error', 3, 'verb.irregular_forms', { prompt: TAP, segments: ['The police', 'catched', 'the thief.'], wrong: 1, fix: 'caught' }, '**catch** অনিয়মিত ক্রিয়া, অতীত রূপ caught, catched বলে কিছু নেই। যেমন: He caught the ball.'),
        q('correct', 2, 'verb.irregular_forms', { prompt: { en: 'I seen him at the market.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I saw him at the market.', 'I have seen him at the market.', 'I saw him in the market.'] }, '**seen** একা বসে না; হয় শুধু saw বলো, নয়তো have seen। যেমন: I saw a snake.'),
        q('translate', 2, 'verb.irregular_forms', { prompt: { bn: 'আমি একটা চিঠি লিখেছি।' }, accept: ['I have written a letter.'] }, '"লিখেছি" বোঝাতে **have** আর তার পরে V3 written বসে, wrote নয়। যেমন: I have written the answer.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Linking verbs', bn: 'সংযোজক ক্রিয়া (look, seem, become)' },
      minutes: 12,
      concepts: ['verb.linking'],
      learn: 'কিছু ক্রিয়া কোনো কাজ বোঝায় না — কর্তার **অবস্থা বা গুণের** সঙ্গে তাকে জুড়ে দেয়: **be, become, seem, look, feel, sound, taste, smell, appear, grow, get**। এদের বলে **linking verb**। এদের পরে বসে **বিশেষণ** (adverb নয়): She **looks happy** — "happily" নয়।',
      why: '**"The food tastes well", "She looks beautifully", "I feel badly"** — linking verb-এর পরে adverb বসানো পরীক্ষার পরিচিত ভুল। আর একই ক্রিয়া কখনো linking (She looks tired), কখনো সাধারণ (She looked at me) — তফাতটা বুঝলে এই প্রশ্নগুলো সহজ।',
      concept: `L0-06-এ শিখেছ: "সে খুশি" = She **is** happy — is কর্তাকে বিশেষণের সঙ্গে জোড়ে।

**look, seem, feel, become** — এরাও is-এর মতোই কাজ করে, শুধু একটু বাড়তি মানে যোগ করে:
- She **is** happy. (সে খুশি)
- She **looks** happy. (তাকে খুশি দেখাচ্ছে)
- She **seems** happy. (তাকে খুশি মনে হচ্ছে)
- She **became** happy. (সে খুশি হলো)

তাই এদের পরে is-এর মতোই **বিশেষণ**।`,
      explain: `**Linking verb:** be, become, seem, appear, look, feel, sound, taste, smell, grow, get, turn, remain

**ছাঁচ: কর্তা + linking verb + বিশেষণ (বা বিশেষ্য)**

| বাক্য | মানে |
|---|---|
| The food **tastes good**. | খাবারটা খেতে ভালো। |
| The flower **smells sweet**. | ফুলটার গন্ধ মিষ্টি। |
| Your idea **sounds great**. | তোমার ভাবনাটা দারুণ শোনাচ্ছে। |
| I **feel tired**. | আমি ক্লান্ত বোধ করছি। |
| He **became** a doctor. | সে ডাক্তার হলো। (বিশেষ্য) |
| It is **getting dark**. | অন্ধকার হয়ে আসছে। |
| The leaves **turned yellow**. | পাতাগুলো হলুদ হয়ে গেল। |

**পরীক্ষা — is বসিয়ে দেখো:** ক্রিয়ার জায়গায় is বসালে মানে মোটামুটি ঠিক থাকলে সেটা linking — তাই বিশেষণ।
- She looks sad → She **is** sad ✓ → linking → sad (বিশেষণ)

**একই ক্রিয়া, অন্য কাজ:** কাজ বোঝালে সাধারণ ক্রিয়া — তখন adverb চলে:
- She **looked at** me **angrily**. (তাকানোর কাজ — adverb)
- She **looks angry**. (তাকে রাগী দেখাচ্ছে — বিশেষণ)
- He **felt** the cloth **carefully**. (ছুঁয়ে দেখল — কাজ)

**good বনাম well:** "I feel **well**" = আমি সুস্থ (well এখানে বিশেষণ, মানে সুস্থ)। কিন্তু খাবার বা গন্ধে: tastes **good**, smells **good** — well নয়।

**কৌশল:** look, feel, taste, smell, sound, seem দেখলে থামো — তারপর is বসিয়ে দেখো। মানে থাকলে বিশেষণ বসাও, -ly নয়।`,
      rules: [
        { formula: 'linking verb (look, seem, feel, taste, become …) + adjective', note: 'সংযোজক ক্রিয়ার পরে বিশেষণ — happy, good; happily, well নয়।' },
        { formula: 'test: replace with "is" — meaning stays → linking', note: 'ক্রিয়ার জায়গায় is বসিয়ে মানে ঠিক থাকলে সংযোজক ক্রিয়া।' },
      ],
      examples: [
        ex('তাকে খুশি দেখাচ্ছে।', 'She looks happy.', 'looks + বিশেষণ happy।'),
        ex('খাবারটা খেতে ভালো।', 'The food tastes good.', 'tastes + good, well নয়।'),
        ex('আমি ক্লান্ত বোধ করছি।', 'I feel tired.', 'feel + বিশেষণ।'),
        ex('সে ডাক্তার হলো।', 'He became a doctor.', 'became + বিশেষ্য।'),
        ex('অন্ধকার হয়ে আসছে।', 'It is getting dark.', 'get = হয়ে যাওয়া।'),
        ex('সে রেগে আমার দিকে তাকাল।', 'She looked at me angrily.', 'তাকানোর কাজ — এখানে adverb angrily।'),
      ],
      translate: [
        { bn: 'ফুলটার গন্ধ মিষ্টি।', en: 'The flower smells sweet.', note: 'smells + বিশেষণ।' },
        { bn: 'তোমাকে আজ ক্লান্ত দেখাচ্ছে।', en: 'You look tired today.' },
        { bn: 'তোমার পরিকল্পনাটা ভালো শোনাচ্ছে।', en: 'Your plan sounds good.' },
        { bn: 'পাতাগুলো হলুদ হয়ে গেল।', en: 'The leaves turned yellow.' },
      ],
      rightWrong: [
        { wrong: 'The food tastes well.', right: 'The food tastes good.', why: 'taste সংযোজক — পরে বিশেষণ good।' },
        { wrong: 'She looks beautifully in that saree.', right: 'She looks beautiful in that saree.', why: 'look (দেখানো) — পরে বিশেষণ।' },
        { wrong: 'The flowers smell sweetly.', right: 'The flowers smell sweet.', why: 'smell সংযোজক — পরে বিশেষণ।' },
      ],
      mistakes: [
        { title: 'সংযোজক ক্রিয়ার পরে -ly', body: 'L0-04-এ শিখেছিলে কাজের বর্ণনায় adverb। কিন্তু look, seem, taste, smell কাজ নয় — অবস্থা। তাই **looks happy, tastes good, smells sweet** — -ly নয়।' },
        { title: 'look আর look at গুলিয়ে ফেলা', body: '**She looks angry** (তাকে রাগী দেখাচ্ছে) আর **She looked at me angrily** (রেগে তাকাল) — প্রথমটা linking, দ্বিতীয়টা কাজ।' },
      ],
      realLife: 'রেস্তোরাঁয়: **"The food tastes great!"** বন্ধুকে: **"You look nice today."** অফিসে: **"Your proposal sounds good."** ডাক্তারকে: **"I feel weak and dizzy."**',
      revision: [
        'সংযোজক ক্রিয়া: be, become, seem, look, feel, sound, taste, smell, get, turn।',
        'এদের পরে বিশেষণ: looks happy, tastes good (happily, well নয়)।',
        'পরীক্ষা: ক্রিয়ার জায়গায় is বসিয়ে মানে ঠিক থাকলে সংযোজক।',
        'কাজ বোঝালে (looked at me) সাধারণ ক্রিয়া — তখন adverb চলে।',
      ],
      items: [
        q('mcq', 1, 'verb.linking', { prompt: { en: 'She looks ___ today.', bn: 'ঠিকটা বাছো।' }, options: ['happy', 'happily', 'happiness'], answer: 0, whyWrong: [null, 'look (দেখানো)-র পরে -ly নয়।', 'এখানে বিশেষণ লাগবে, বিশেষ্য নয়।'] }, 'এখানে **looks** মানে "দেখাচ্ছে", মেয়েটির অবস্থা বলছে, তাই বিশেষণ happy, happily নয়। যেমন: He looks sad.'),
        q('mcq', 1, 'verb.linking', { prompt: { en: 'This biryani tastes ___.', bn: 'ঠিকটা বাছো।' }, options: ['well', 'good', 'nicely'], answer: 1, whyWrong: ['taste-এর পরে well নয়।', null, 'taste-এর পরে -ly নয়।'] }, '**tastes** এখানে বিরিয়ানি কেমন সেটা বলছে, তাই বিশেষণ (গুণ বোঝানো শব্দ) good। যেমন: The mango tastes sweet.'),
        q('mcq', 2, 'verb.linking', { prompt: { en: 'The flowers smell ___.', bn: 'ঠিকটা বাছো।' }, options: ['sweet', 'sweetly', 'sweetness'], answer: 0, whyWrong: [null, 'smell-এর পরে -ly নয়।', 'এখানে বিশেষণ লাগবে।'] }, '**smell** এখানে ফুলের গন্ধ কেমন তা বলছে, তাই sweetly নয়, বিশেষণ sweet। যেমন: The food smells nice.'),
        q('mcq', 2, 'verb.linking', { prompt: { bn: 'কোন বাক্যে "looked" সংযোজক ক্রিয়া?' }, options: ['She looked at the sky.', 'She looked tired.', 'She looked for her keys.'], answer: 1, whyWrong: ['তাকানোর কাজ — সাধারণ ক্রিয়া।', null, 'খোঁজার কাজ — সাধারণ ক্রিয়া।'] }, 'She was tired — is বসালে মানে থাকে, তাই সংযোজক।'),
        q('mcq', 3, 'verb.linking', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He looked at me angry.', 'He looked at me angrily.', 'He looked at me anger.'], answer: 1, whyWrong: ['তাকানোর ধরন বোঝাতে angry নয়, angrily।', null, 'anger মানে রাগ (বিশেষ্য); কীভাবে তাকাল, তা বোঝায় না।'] }, 'looked at me মানে তাকাল, একটা কাজ; কীভাবে করল বোঝাতে **angrily**। কিন্তু "রাগী দেখাচ্ছিল" হলে looked angry। যেমন: She looked at him kindly.'),
        q('mcq', 3, 'verb.linking', { prompt: { bn: 'কোনটি সংযোজক ক্রিয়া নয়?' }, options: ['seem', 'become', 'run'], answer: 2, whyWrong: ['seem সংযোজক।', 'become সংযোজক।', null] }, '**run** (দৌড়ানো) একটা কাজ বোঝায়; seem আর become কর্তা কেমন বা কী, সেটা জোড়ে। যেমন: He became a doctor.'),
        q('fill', 1, 'verb.linking', { prompt: { en: 'I feel ___ after the long journey.', bn: '"লম্বা যাত্রার পরে আমি ক্লান্ত বোধ করছি।"' }, accept: ['tired'], options: ['tired', 'tiredly'] }, '**feel**-এর পরে নিজের অবস্থা বোঝাতে বিশেষণ বসে; ক্লান্ত হলো tired। যেমন: I feel hungry now.'),
        q('fill', 2, 'verb.linking', { prompt: { en: 'It is getting ___. Let us go home.', bn: '"অন্ধকার হয়ে আসছে।"' }, accept: ['dark'], options: ['dark', 'darkly', 'darkness'] }, '**getting** এখানে "হয়ে যাচ্ছে", তাই পরে বিশেষণ dark (অন্ধকার)। যেমন: It is getting cold.'),
        q('error', 2, 'verb.linking', { prompt: TAP, segments: ['The soup', 'tastes', 'deliciously.'], wrong: 2, fix: 'delicious.' }, '**tastes** এখানে স্যুপ কেমন তা বলছে, তাই deliciously নয়, delicious হবে। যেমন: The curry tastes hot.'),
        q('error', 3, 'verb.linking', { prompt: TAP, segments: ['She', 'looks beautifully', 'in the red saree.'], wrong: 1, fix: 'looks beautiful' }, 'লাল শাড়িতে তাকে কেমন **দেখাচ্ছে**, সেটা তার বর্ণনা, তাই looks beautiful। বাংলার "সুন্দরভাবে" ভেবো না। যেমন: You look smart.'),
        q('correct', 2, 'verb.linking', { prompt: { en: 'The food tastes well.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The food tastes good.'] }, 'খাবারটা কেমন, সেটা বলতে **tastes**-এর পরে good বসে; well সাধারণত কাজ কেমন হলো তা বলে। যেমন: The tea tastes good.'),
        q('translate', 2, 'verb.linking', { prompt: { bn: 'তোমাকে আজ ক্লান্ত দেখাচ্ছে।' }, accept: ['You look tired today.', 'Today you look tired.'] }, '"ক্লান্ত দেখাচ্ছে" হলো **look** আর তার পরে বিশেষণ tired। যেমন: They look worried.'),
        q('translate', 3, 'verb.linking', { prompt: { bn: 'পাতাগুলো হলুদ হয়ে গেল।' }, accept: ['The leaves turned yellow.', 'The leaves became yellow.', 'The leaves have turned yellow.'] }, 'রং বদলে যাওয়া বোঝাতে **turned** বা became, তারপর সরাসরি yellow। যেমন: The sky turned red.'),
      ],
    }),
  ],
};
