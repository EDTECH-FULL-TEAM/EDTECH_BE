'use strict';

/**
 * L3-01 Subject + Verb. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the shortest complete sentence (S + V with intransitive verbs), adding "how" (adverb), adding place and
 * time in the right order, and translating short Bengali sentences of this pattern. First chapter of Level 3.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-01-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-01',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Level 3 শুরু — এবার বাক্য গড়া। প্রথম ছাঁচ সবচেয়ে ছোট: কর্তা + ক্রিয়া (The baby slept.)। তারপর তাতে যোগ করব কীভাবে, কোথায় আর কখন — ঠিক ক্রমে। শেষে ছোট বাংলা বাক্য থেকে নির্ভুল ইংরেজি।',
    en: 'The shortest complete sentence (Subject + Verb), then adding how, where and when in the right order, and translating short Bengali sentences.',
  },
  prerequisites: ['L2-15'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Subject + Verb: the shortest sentence', bn: 'কর্তা + ক্রিয়া: সবচেয়ে ছোট বাক্য' },
      minutes: 10,
      concepts: ['pattern.sv'],
      learn: 'কিছু ক্রিয়ার পরে আর কিছু লাগে না — কর্তা আর ক্রিয়া বসালেই বাক্য সম্পূর্ণ: **The baby slept. The guests have arrived. Prices are rising.** এই ক্রিয়াগুলোকে বলে **অকর্মক (intransitive)** — এদের কোনো কর্ম (object) নেই। চেনা কয়েকটা: sleep, come, go, arrive, laugh, cry, smile, die, rise, fall, sit, stand, walk, run, happen, appear, exist।',
      why: 'বাক্য গড়ার প্রথম ধাপ এটাই — ছোট বাক্য ঠিক হলে বড় বাক্যও ঠিক হয়। পরীক্ষায় অকর্মক ক্রিয়ার পরে ভুল করে কর্ম বসানো (arrived the station, happened an accident) বা ক্রিয়া বাদ দেওয়া খুব সাধারণ error। কোন ক্রিয়ার পরে কর্ম লাগে আর কোনটার পরে লাগে না, এটা জানা থাকলে বাক্যের গঠন নিয়ে দ্বিধা কমে যায়।',
      concept: `বাংলায়: "শিশুটি ঘুমোল।" — কর্তা (শিশুটি) + ক্রিয়া (ঘুমোল)। আর কিছু লাগে না।

ইংরেজিতেও একই: **The baby slept.**

প্রশ্ন করে দেখো — "কী ঘুমোল?" প্রশ্নটার মানে হয় না, তাই কর্ম নেই। কিন্তু "কী খেল?" — মানে হয় (ভাত), তাই eat সকর্মক।

মনে রাখো: ছোট হলেও বাক্যে **কর্তা আর ক্রিয়া দুটোই লাগবে** — ইংরেজিতে কর্তা বাদ যায় না।`,
      explain: `**অকর্মক ক্রিয়ার বাক্য — বিভিন্ন কালে:**

| বাংলা | ইংরেজি | কাল |
|---|---|---|
| সূর্য ওঠে। | The sun rises. | present indefinite |
| শিশুটি কাঁদছে। | The child is crying. | present continuous |
| অতিথিরা এসে গেছেন। | The guests have arrived. | present perfect |
| দাদু হাসলেন। | Grandfather smiled. | past indefinite |
| ট্রেন ছাড়বে। | The train will leave. | future indefinite |

**কর্ম বসানো চলে না — জায়গা লাগলে preposition:**

| ✗ ভুল | ✓ ঠিক |
|---|---|
| He arrived the station. | He arrived **at** the station. |
| She listened the song. | She listened **to** the song. |
| They waited the bus. | They waited **for** the bus. |
| An accident happened him. | An accident happened **to** him. |

**অকর্মক ক্রিয়ার পরে বিশেষ্য বসাতে চাইলে মাঝে একটা preposition লাগে** — arrive at / in, listen to, wait for, happen to, look at। এগুলো জোড়ায় মুখস্থ রাখো।

**কিছু ক্রিয়া দুই রকমই:** read, write, eat, sing, drive — কর্ম থাকলেও চলে, না থাকলেও। She is reading. (অকর্মক) / She is reading a novel. (সকর্মক)। তাই সব ক্রিয়াকে এক দলে ফেলো না — বাক্যে কী আছে দেখে ঠিক করো।

**কর্তা ছাড়া বাক্য নেই:** বাংলায় "ঘুমিয়ে পড়লাম" — কর্তা লুকানো। ইংরেজিতে লিখতেই হবে: **I fell asleep.** "Fell asleep." একা আধা-বাক্য।

**পরীক্ষার ফাঁদ:** reach আর arrive একই অর্থ, কিন্তু reach সকর্মক (reached the station), arrive অকর্মক (arrived at the station)। "reached at" আর "arrived the" — দুটোই ভুল।`,
      rules: [
        { formula: 'Subject + intransitive verb (+ nothing)', note: 'অকর্মক ক্রিয়ায় কর্তা + ক্রিয়াতেই বাক্য শেষ।' },
        { formula: 'arrive at · listen to · wait for · happen to', note: 'অকর্মক ক্রিয়ার পরে বিশেষ্য বসাতে preposition লাগে।' },
      ],
      examples: [
        ex('শিশুটি ঘুমোল।', 'The baby slept.', 'কর্তা + ক্রিয়া।'),
        ex('অতিথিরা এসে গেছেন।', 'The guests have arrived.', 'present perfect — এই নিয়ম।'),
        ex('দাম বাড়ছে।', 'Prices are rising.', 'rise — অকর্মক।'),
        ex('দাদু হাসলেন।', 'Grandfather smiled.', 'smile — অকর্মক।'),
        ex('সে স্টেশনে পৌঁছল।', 'He arrived at the station.', 'arrive + at — এই নিয়ম।'),
        ex('আমি ঘুমিয়ে পড়লাম।', 'I fell asleep.', 'কর্তা বাদ যায় না।'),
      ],
      translate: [
        { bn: 'অতিথিরা এসে গেছেন।', en: 'The guests have arrived.', note: 'অকর্মক — কর্ম নেই।' },
        { bn: 'দাম বাড়ছে।', en: 'Prices are rising.', note: 'rise — অকর্মক।' },
        { bn: 'দাদু হাসলেন।', en: 'Grandfather smiled.' },
        { bn: 'আমি ঘুমিয়ে পড়লাম।', en: 'I fell asleep.' },
      ],
      rightWrong: [
        { wrong: 'He arrived the station.', right: 'He arrived at the station.', why: 'arrive অকর্মক — at লাগে।' },
        { wrong: 'He reached at the station.', right: 'He reached the station.', why: 'reach সকর্মক — at নয়।' },
        { wrong: 'An accident happened him.', right: 'An accident happened to him.', why: 'happen to — এই নিয়ম।' },
      ],
      mistakes: [
        { title: 'অকর্মক ক্রিয়ার পরে সরাসরি বিশেষ্য', body: '**listened the radio, waited the doctor** — ✗। মাঝে preposition: **listened to the radio, waited for the doctor**।' },
        { title: 'কর্তা বাদ দেওয়া', body: 'বাংলার "এসে গেছি" থেকে **Have come.** ✗ — ইংরেজিতে কর্তা লাগবেই: **I have come.**' },
      ],
      realLife: 'ছোট খবর বা নোটিসে এই ছাঁচ খুব চলে: **The train has arrived. The meeting has started. The shop will open soon.**',
      revision: [
        'অকর্মক ক্রিয়ায় কর্তা + ক্রিয়াতেই বাক্য।',
        'arrive at, listen to, wait for, happen to — এই নিয়ম।',
        'reach — সকর্মক, at নয়।',
        'কর্তা কখনো বাদ যায় না।',
      ],
      items: [
        q('mcq', 1, 'pattern.sv', { prompt: { bn: 'কোনটি সম্পূর্ণ বাক্য?' }, options: ['The guests have arrived.', 'Have arrived.', 'The guests arrived the.'], answer: 0, whyWrong: [null, 'কর্তা নেই।', 'arrived-এর পরে the বসে না।'] }, 'কর্তা + ক্রিয়া — সম্পূর্ণ।'),
        q('mcq', 1, 'pattern.sv', { prompt: { bn: 'কোন ক্রিয়াটি অকর্মক (কর্ম লাগে না)?' }, options: ['buy', 'sleep', 'make'], answer: 1, whyWrong: ['কী কিনল? — কর্ম লাগে।', null, 'কী বানাল? — কর্ম লাগে।'] }, 'sleep — "কী ঘুমোল?" হয় না।'),
        q('mcq', 2, 'pattern.sv', { prompt: { en: 'He arrived ___ the station at noon.', bn: 'ঠিক শব্দ বাছো।' }, options: ['—', 'at', 'to'], answer: 1, whyWrong: ['arrive-এর পরে সরাসরি বিশেষ্য নয়।', null, 'arrive to বলা হয় না।'] }, 'arrive at — এই নিয়ম।'),
        q('mcq', 2, 'pattern.sv', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['She listened the song.', 'She listened to the song.', 'She listened at the song.'], answer: 1, whyWrong: ['listen-এর পরে to লাগে।', null, 'listen to, at নয়।'] }, 'listen to — এই নিয়ম।'),
        q('mcq', 3, 'pattern.sv', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['We reached at Siliguri at night.', 'We reached Siliguri at night.', 'We arrived Siliguri at night.'], answer: 1, whyWrong: ['reach সকর্মক — at নয়।', null, 'arrive-এর পরে in লাগে।'] }, 'reach + স্থান (preposition নয়)।'),
        q('mcq', 3, 'pattern.sv', { prompt: { bn: 'কোন বাক্যে ক্রিয়াটি অকর্মক হিসেবে বসেছে?' }, options: ['She is reading a novel.', 'She is reading.', 'She read the notice.'], answer: 1, whyWrong: ['a novel — কর্ম আছে।', null, 'the notice — কর্ম আছে।'] }, 'কর্ম নেই — অকর্মক ব্যবহার।'),
        q('fill', 1, 'pattern.sv', { prompt: { en: 'They waited ___ the bus.', bn: '"তারা বাসের জন্য অপেক্ষা করল।"' }, accept: ['for'] }, 'wait for — এই নিয়ম।'),
        q('fill', 2, 'pattern.sv', { prompt: { en: 'An accident happened ___ him.', bn: '"ওর একটা দুর্ঘটনা ঘটল।"' }, accept: ['to'] }, 'happen to — এই নিয়ম।'),
        q('error', 2, 'pattern.sv', { prompt: TAP, segments: ['The patient', 'waited the doctor', 'for two hours.'], wrong: 1, fix: 'waited for the doctor' }, 'wait for — এই নিয়ম।'),
        q('error', 3, 'pattern.sv', { prompt: TAP, segments: ['A strange thing', 'happened me', 'last night.'], wrong: 1, fix: 'happened to me' }, 'happen to — এই নিয়ম।'),
        q('correct', 2, 'pattern.sv', { prompt: { en: 'He arrived the station late.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He arrived at the station late.', 'He reached the station late.'] }, 'arrive at / reach — এই নিয়ম।'),
        q('order', 1, 'pattern.sv', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "দাম বাড়ছে।"' }, answer: ['Prices', 'are', 'rising'] }, 'কর্তা + ক্রিয়া।'),
        q('translate', 2, 'pattern.sv', { prompt: { bn: 'অতিথিরা এসে গেছেন।' }, accept: ['The guests have arrived.', 'The guests have come.', 'Guests have arrived.'] }, 'present perfect, কর্ম নেই।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Adding how: Subject + Verb + adverb', bn: 'কীভাবে যোগ করা: কর্তা + ক্রিয়া + adverb' },
      minutes: 10,
      concepts: ['pattern.sv_adverb'],
      learn: 'কর্তা + ক্রিয়ার পরে **কীভাবে** বলতে একটা adverb বসাও: **She sings sweetly. He runs fast. The old man walked slowly.** adverb বসে **ক্রিয়ার পরে**, কর্তা আর ক্রিয়ার মাঝে নয় (He fast runs ✗)। আর "কীভাবে" বোঝাতে adjective নয়, adverb: sings **sweet** ✗ → sings **sweetly**।',
      why: 'বাক্যে শুধু কাজটা নয়, কাজটা কেমনভাবে হল সেটাও বলতে হয় — চিঠি, রচনা, রিপোর্ট সবখানে। পরীক্ষায় adjective / adverb গুলিয়ে ফেলা (works hardly, speaks fluent, behaves rude) error spotting-এর পরিচিত প্রশ্ন। আর বাংলায় "আস্তে হাঁটল" — adverb আগে, তাই ইংরেজিতে ক্রম উল্টে ফেলার ঝোঁক থাকে।',
      concept: `বাংলায় "কীভাবে" ক্রিয়ার **আগে**: "বুড়ো লোকটি **আস্তে** হাঁটলেন।"

ইংরেজিতে ক্রিয়ার **পরে**: The old man walked **slowly**.

কোনটা লাগবে চিনতে প্রশ্ন করো: "কেমন লোক?" — adjective (slow man); "কীভাবে হাঁটল?" — adverb (walked slowly)।

ক্রম: **কর্তা + ক্রিয়া + কীভাবে**।`,
      explain: `**কর্তা + ক্রিয়া + কীভাবে:**

| বাংলা | ইংরেজি |
|---|---|
| সে মিষ্টি করে গায়। | She sings **sweetly**. |
| ছেলেটা জোরে দৌড়োয়। | The boy runs **fast**. |
| বুড়ো লোকটি আস্তে হাঁটলেন। | The old man walked **slowly**. |
| শিশুটি শান্তিতে ঘুমোচ্ছে। | The baby is sleeping **peacefully**. |
| সে খুব খাটে। | He works **hard**. |
| ও ভালো কথা বলে। | She speaks **well**. |

**adjective নয়, adverb:**

| ✗ ভুল | ✓ ঠিক |
|---|---|
| She sings sweet. | She sings **sweetly**. |
| He speaks fluent. | He speaks **fluently**. |
| She did good in the exam. | She did **well** in the exam. |
| He works hardly. (= প্রায় খাটেই না) | He works **hard**. |

**বিশেষ রূপ:** fast, hard, late, early — adjective আর adverb একই রূপ; -ly লাগে না। good-এর adverb **well**। আর hardly মানে "প্রায় না", lately মানে "ইদানীং" — অর্থ বদলে যায়, তাই এগুলো সাবধানে।

**কোথায় বসবে:** সাধারণত ক্রিয়ার ঠিক পরে। continuous বা perfect হলে পুরো ক্রিয়ার পরে: The baby is sleeping peacefully. (is peacefully sleeping — খুব কম, পরীক্ষায় এড়িয়ে চলো)

**always, often, never আলাদা:** "কতবার" বোঝানো adverb মূল ক্রিয়ার **আগে** বসে: He **always** comes late. এটা "কীভাবে"-এর নিয়ম নয় — L1-05-এ দেখেছ।

**মনে রাখার উপায়:** বাংলায় "করে / ভাবে" যোগ করা শব্দ (মিষ্টি করে, শান্তভাবে) ইংরেজিতে সাধারণত -ly শব্দ — এবং সেটা ক্রিয়ার পরে বসে।

**পরীক্ষার ফাঁদ:** look, feel, seem, smell, taste-এর পরে adjective বসে, adverb নয় — She looks **beautiful** (beautifully ✗), The food tastes **good**। এগুলো "কীভাবে করল" নয়, "কেমন দেখায়"।`,
      rules: [
        { formula: 'Subject + Verb + adverb (how)', note: 'কীভাবে — ক্রিয়ার পরে।' },
        { formula: 'good → well · hard / fast / late — no -ly', note: 'good-এর adverb well; hard, fast-এ -ly নয়।' },
      ],
      examples: [
        ex('সে মিষ্টি করে গায়।', 'She sings sweetly.', 'ক্রিয়ার পরে adverb।'),
        ex('বুড়ো লোকটি আস্তে হাঁটলেন।', 'The old man walked slowly.', 'বাংলার উল্টো ক্রম।'),
        ex('শিশুটি শান্তিতে ঘুমোচ্ছে।', 'The baby is sleeping peacefully.', 'পুরো ক্রিয়ার পরে।'),
        ex('সে খুব খাটে।', 'He works very hard.', 'hard — -ly নয়।'),
        ex('পরীক্ষায় ও ভালো করেছে।', 'She did well in the exam.', 'good নয়, well।'),
        ex('ও সবসময় দেরি করে আসে।', 'He always comes late.', 'always — ক্রিয়ার আগে।'),
      ],
      translate: [
        { bn: 'বুড়ো লোকটি আস্তে হাঁটলেন।', en: 'The old man walked slowly.', note: 'adverb ক্রিয়ার পরে।' },
        { bn: 'পরীক্ষায় ও ভালো করেছে।', en: 'She has done well in the exam.', note: 'well — adverb — এই নিয়ম।' },
        { bn: 'সে মিষ্টি করে গায়।', en: 'She sings sweetly.' },
        { bn: 'শিশুটি শান্তিতে ঘুমোচ্ছে।', en: 'The baby is sleeping peacefully.' },
      ],
      rightWrong: [
        { wrong: 'He fast runs.', right: 'He runs fast.', why: 'adverb ক্রিয়ার পরে।' },
        { wrong: 'He speaks fluent.', right: 'He speaks fluently.', why: 'কীভাবে — adverb।' },
        { wrong: 'He works hardly.', right: 'He works hard.', why: 'hardly মানে "প্রায় না"।' },
      ],
      mistakes: [
        { title: 'good আর well গুলিয়ে ফেলা', body: '**She did good / He plays good** — ✗। কাজ কেমন হল বলতে **well**: She did well, He plays well। good বসে বিশেষ্যের আগে (a good player) বা look / feel-এর পরে।' },
        { title: 'বাংলার ক্রমে adverb আগে বসানো', body: '"জোরে দৌড়োয়" থেকে **He fast runs** ✗ → **He runs fast**। কীভাবে-র শব্দ ক্রিয়ার পরে যায়।' },
      ],
      realLife: 'চাকরির আবেদন বা নিজের পরিচয়ে: **I speak English fluently. I work hard. I learn quickly.** — তিনটে ছোট বাক্য, তিনটেই এই ছাঁচে।',
      revision: [
        'কর্তা + ক্রিয়া + কীভাবে।',
        'কীভাবে — adverb, adjective নয়।',
        'good → well; hard, fast-এ -ly নয়।',
        'look / seem / taste-এর পরে adjective।',
      ],
      items: [
        q('mcq', 1, 'pattern.sv_adverb', { prompt: { en: 'She sings ___.', bn: 'ঠিক শব্দ বাছো।' }, options: ['sweet', 'sweetly', 'sweetness'], answer: 1, whyWrong: ['কীভাবে — adverb লাগবে।', null, 'বিশেষ্য বসে না।'] }, 'কীভাবে — sweetly।'),
        q('mcq', 1, 'pattern.sv_adverb', { prompt: { bn: 'কোনটি ঠিক ক্রম?' }, options: ['Walked slowly the old man.', 'The old man walked slowly.', 'The old man slow walked.'], answer: 1, whyWrong: ['কর্তা আগে, ক্রিয়া পরে।', null, 'কীভাবে — adverb, ক্রিয়ার পরে।'] }, 'কর্তা + ক্রিয়া + কীভাবে।'),
        q('mcq', 2, 'pattern.sv_adverb', { prompt: { en: 'She did ___ in the exam.', bn: 'ঠিক শব্দ বাছো।' }, options: ['good', 'well', 'goodly'], answer: 1, whyWrong: ['কাজ কেমন — well।', null, 'goodly এই অর্থে নেই।'] }, 'good-এর adverb well।'),
        q('mcq', 2, 'pattern.sv_adverb', { prompt: { en: 'He works very ___ for the exam.', bn: '"সে পরীক্ষার জন্য খুব খাটে।"' }, options: ['hard', 'hardly', 'hardness'], answer: 0, whyWrong: [null, 'hardly মানে "প্রায় না"।', 'বিশেষ্য বসে না।'] }, 'hard — -ly নয়।'),
        q('mcq', 3, 'pattern.sv_adverb', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['The flowers smell sweetly.', 'The flowers smell sweet.', 'The flowers sweetly smell.'], answer: 1, whyWrong: ['smell (গন্ধ দেওয়া)-এর পরে adjective।', null, 'ক্রম আর রূপ দুটোই ভুল।'] }, 'smell / look / taste + adjective — এই নিয়ম।'),
        q('mcq', 3, 'pattern.sv_adverb', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['He always comes late.', 'He comes always late.', 'He comes late every day.'], answer: 1, whyWrong: ['ঠিক — always ক্রিয়ার আগে।', null, 'ঠিক আছে।'] }, 'always মূল ক্রিয়ার আগে।'),
        q('fill', 1, 'pattern.sv_adverb', { prompt: { en: 'The baby is sleeping ___. (peaceful)', bn: '"শিশুটি শান্তিতে ঘুমোচ্ছে।"' }, accept: ['peacefully'] }, 'peaceful → peacefully — এই নিয়ম।'),
        q('fill', 2, 'pattern.sv_adverb', { prompt: { en: 'He speaks English ___. (fluent)', bn: '"সে সাবলীলভাবে ইংরেজি বলে।"' }, accept: ['fluently'] }, 'fluent → fluently — এই নিয়ম।'),
        q('error', 2, 'pattern.sv_adverb', { prompt: TAP, segments: ['Our new driver', 'drives very careful', 'on the highway.'], wrong: 1, fix: 'drives very carefully' }, 'কীভাবে — adverb।'),
        q('error', 3, 'pattern.sv_adverb', { prompt: TAP, segments: ['The little boy', 'fast ran', 'towards his mother.'], wrong: 1, fix: 'ran fast' }, 'adverb ক্রিয়ার পরে।'),
        q('correct', 2, 'pattern.sv_adverb', { prompt: { en: 'He behaved rude with the guests.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He behaved rudely with the guests.', 'He behaved rudely towards the guests.', 'He behaved rudely to the guests.'] }, 'কীভাবে আচরণ — rudely।'),
        q('order', 2, 'pattern.sv_adverb', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "বুড়ো লোকটি আস্তে হাঁটলেন।"' }, answer: ['The', 'old', 'man', 'walked', 'slowly'] }, 'কর্তা + ক্রিয়া + কীভাবে।'),
        q('translate', 3, 'pattern.sv_adverb', { prompt: { bn: 'পরীক্ষায় ও ভালো করেছে।' }, accept: ['She has done well in the exam.', 'He has done well in the exam.', 'She did well in the exam.', 'He did well in the exam.', 'She has done well in the examination.', 'He has done well in the examination.'] }, 'well — adverb — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Adding place and time', bn: 'কোথায় আর কখন যোগ করা' },
      minutes: 10,
      concepts: ['pattern.sv_place_time'],
      learn: 'ইংরেজি বাক্যের লেজে তিনটে জিনিস একটা নির্দিষ্ট ক্রমে বসে: **কীভাবে → কোথায় → কখন**। The children played **happily** **in the park** **yesterday**. বাংলায় ঠিক উল্টো ক্রম — "কাল পার্কে বাচ্চারা আনন্দে খেলল"। সময়কে চাইলে বাক্যের শুরুতেও আনা যায়: **Yesterday,** the children played in the park.',
      why: 'বাংলা ক্রম ধরে অনুবাদ করলে "Yesterday in the park happily played the children" জাতীয় বাক্য তৈরি হয়। sentence rearrangement (PQRS) আর অনুবাদ — দুটোতেই এই ক্রম জানা থাকলে নম্বর নিশ্চিত। "কোথায় আগে, কখন পরে" — এই একটা নিয়মেই বেশিরভাগ বাক্য ঠিক হয়ে যায়।',
      concept: `বাংলা: **কখন → কোথায় → কীভাবে → ক্রিয়া** ("কাল সন্ধ্যায় স্টেশনে সে তাড়াহুড়ো করে পৌঁছল")

ইংরেজি: **কর্তা + ক্রিয়া → কীভাবে → কোথায় → কখন**
He arrived **hurriedly** **at the station** **yesterday evening**.

ছোট করে মুখস্থ: **M-P-T** — Manner (কীভাবে), Place (কোথায়), Time (কখন)।`,
      explain: `**ক্রম — উদাহরণে:**

| কর্তা + ক্রিয়া | কীভাবে | কোথায় | কখন |
|---|---|---|---|
| The children played | happily | in the park | yesterday. |
| My father walks | — | by the river | every morning. |
| The train arrived | late | at Howrah | last night. |
| She sleeps | — | in her room | in the afternoon. |
| We will meet | — | at the gate | at ten. |

**ভুল আর ঠিক:**

| ✗ ভুল | ✓ ঠিক |
|---|---|
| He came yesterday to school. | He came **to school yesterday**. |
| I go every day to college. | I go **to college every day**. |
| She at home stayed. | She stayed **at home**. |

**সময় শুরুতে:** জোর দিতে বা বাক্য লম্বা হলে সময় শুরুতে যায়, পরে কমা: **Every morning,** my father walks by the river. কিন্তু জায়গা সাধারণত শুরুতে আনা হয় না।

**দুটো সময় বা দুটো জায়গা:** ছোট একক আগে, বড় পরে — **at six on Monday**, **in a small village in Nadia**। বাংলায় উল্টো ("সোমবার ছ'টায়"), তাই সাবধান।

**go / come-এর সঙ্গে home:** go home, come home — to লাগে না (go to home ✗)। কিন্তু go to school, go to the office।

**মনে রাখার উপায়:** ইংরেজি বাক্যের লেজ পড়ার সময় তিনটে প্রশ্ন ক্রমে করো — কীভাবে? কোথায়? কখন? উত্তর সেই ক্রমেই বসাও। M-P-T।

**অনুবাদের সময়:** বাংলা বাক্যের শুরুর সময়ের শব্দ ("কাল সন্ধ্যায়") আলাদা করে রাখো, কর্তা আর ক্রিয়া আগে লেখো, তারপর জায়গা, শেষে সেই সময়।

**পরীক্ষার ফাঁদ:** PQRS প্রশ্নে "yesterday" বা "at night" অংশটা প্রায়ই মাঝখানে দেওয়া থাকে — সেটা শেষে বসাও, জায়গার অংশ তার আগে।`,
      rules: [
        { formula: 'S + V + manner + place + time (M-P-T)', note: 'কীভাবে → কোথায় → কখন।' },
        { formula: 'Time first + comma: Every morning, he …', note: 'সময় শুরুতেও বসতে পারে, তারপর কমা।' },
      ],
      examples: [
        ex('কাল পার্কে বাচ্চারা আনন্দে খেলল।', 'The children played happily in the park yesterday.', 'M-P-T — এই নিয়ম।'),
        ex('বাবা রোজ সকালে নদীর ধারে হাঁটেন।', 'My father walks by the river every morning.', 'কোথায় → কখন।'),
        ex('কাল রাতে ট্রেন দেরিতে হাওড়ায় পৌঁছল।', 'The train arrived late at Howrah last night.', 'কীভাবে → কোথায় → কখন।'),
        ex('রোজ সকালে বাবা নদীর ধারে হাঁটেন।', 'Every morning, my father walks by the river.', 'সময় শুরুতে।'),
        ex('সোমবার ছ\'টায় আমরা দেখা করব।', 'We will meet at six on Monday.', 'ছোট একক আগে।'),
        ex('সে সন্ধ্যায় বাড়ি ফিরল।', 'He came home in the evening.', 'home — to নয়।'),
      ],
      translate: [
        { bn: 'বাবা রোজ সকালে নদীর ধারে হাঁটেন।', en: 'My father walks by the river every morning.', note: 'কোথায় আগে, কখন পরে।' },
        { bn: 'কাল রাতে ট্রেন দেরিতে হাওড়ায় পৌঁছল।', en: 'The train arrived late at Howrah last night.', note: 'M-P-T — এই নিয়ম।' },
        { bn: 'সে সন্ধ্যায় বাড়ি ফিরল।', en: 'He came home in the evening.' },
        { bn: 'সোমবার ছ\'টায় আমরা দেখা করব।', en: 'We will meet at six on Monday.' },
      ],
      rightWrong: [
        { wrong: 'He came yesterday to school.', right: 'He came to school yesterday.', why: 'কোথায় আগে, কখন পরে।' },
        { wrong: 'She at home stayed.', right: 'She stayed at home.', why: 'ক্রিয়ার পরে জায়গা।' },
        { wrong: 'He went to home early.', right: 'He went home early.', why: 'home-এর আগে to নয়।' },
      ],
      mistakes: [
        { title: 'বাংলার ক্রমে সময় আগে', body: '"রোজ কলেজে যাই" থেকে **I go every day to college** ✗ → **I go to college every day**। সময় শেষে, অথবা একদম শুরুতে কমা দিয়ে।' },
        { title: 'go to home — এই নিয়ম।', body: 'home-এর আগে to বসে না: **go home, come home, reach home**। কিন্তু **at home** (বাড়িতে) — stay at home।' },
      ],
      realLife: 'ছুটির আবেদনে: **"I will go to my village on Friday and return to Kolkata on Monday."** — প্রতিটা অংশে কোথায় আগে, কখন পরে।',
      revision: [
        'কীভাবে → কোথায় → কখন (M-P-T)।',
        'সময় শুরুতে বসলে পরে কমা।',
        'ছোট একক আগে: at six on Monday।',
        'go home — to নয়।',
      ],
      items: [
        q('mcq', 1, 'pattern.sv_place_time', { prompt: { bn: 'কোনটি ঠিক ক্রম?' }, options: ['He came yesterday to school.', 'He came to school yesterday.', 'He to school came yesterday.'], answer: 1, whyWrong: ['সময় জায়গার পরে।', null, 'ক্রিয়া কর্তার পরে।'] }, 'কোথায় → কখন।'),
        q('mcq', 1, 'pattern.sv_place_time', { prompt: { en: 'He went ___ early.', bn: '"সে তাড়াতাড়ি বাড়ি গেল।"' }, options: ['to home', 'home', 'at home'], answer: 1, whyWrong: ['home-এর আগে to নয়।', null, 'at home — বাড়িতে থাকা।'] }, 'go home — এই নিয়ম।'),
        q('mcq', 2, 'pattern.sv_place_time', { prompt: { bn: 'কোনটি সবচেয়ে স্বাভাবিক?' }, options: ['The children played in the park happily yesterday.', 'The children played happily in the park yesterday.', 'The children played yesterday happily in the park.'], answer: 1, whyWrong: ['কীভাবে আগে বসে।', null, 'সময় শেষে।'] }, 'M-P-T — এই নিয়ম।'),
        q('mcq', 2, 'pattern.sv_place_time', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I go every day to college.', 'I go to college every day.', 'Every day to college I go.'], answer: 1, whyWrong: ['সময় শেষে।', null, 'ক্রম বাংলার মতো।'] }, 'কোথায় → কখন।'),
        q('mcq', 3, 'pattern.sv_place_time', { prompt: { bn: '"সে নদিয়ার একটা ছোট গ্রামে থাকে।" — কোনটি ঠিক?' }, options: ['She lives in Nadia in a small village.', 'She lives in a small village in Nadia.', 'She in a small village lives in Nadia.'], answer: 1, whyWrong: ['ছোট জায়গা আগে।', null, 'ক্রিয়া কর্তার পরে।'] }, 'ছোট একক আগে, বড় পরে।'),
        q('mcq', 3, 'pattern.sv_place_time', { prompt: { bn: 'কোনটিতে সময় শুরুতে ঠিকভাবে বসেছে?' }, options: ['Every morning, my father walks by the river.', 'Every morning my father by the river walks.', 'By the river, every morning walks my father.'], answer: 0, whyWrong: [null, 'ক্রিয়ার পরে জায়গা।', 'ক্রিয়া কর্তার আগে।'] }, 'সময় + কমা + কর্তা + ক্রিয়া + জায়গা।'),
        q('fill', 1, 'pattern.sv_place_time', { prompt: { en: 'She stayed ___ home on Sunday.', bn: '"রবিবার সে বাড়িতে ছিল।"' }, accept: ['at'] }, 'at home — এই নিয়ম।'),
        q('fill', 2, 'pattern.sv_place_time', { prompt: { en: 'We will meet at six ___ Monday.', bn: '"সোমবার ছ\'টায়"' }, accept: ['on'] }, 'দিনের আগে on।'),
        q('error', 2, 'pattern.sv_place_time', { prompt: TAP, segments: ['My uncle', 'arrived last night', 'at Sealdah station.'], wrong: 1, fix: 'arrived at Sealdah station last night' }, 'কোথায় আগে, কখন পরে।'),
        q('error', 3, 'pattern.sv_place_time', { prompt: TAP, segments: ['After the meeting', 'we went to home', 'by taxi.'], wrong: 1, fix: 'we went home' }, 'go home — এই নিয়ম।'),
        q('correct', 2, 'pattern.sv_place_time', { prompt: { en: 'I go every day to college.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I go to college every day.', 'Every day I go to college.'] }, 'কোথায় → কখন।'),
        q('order', 2, 'pattern.sv_place_time', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "বাবা রোজ সকালে নদীর ধারে হাঁটেন।"' }, answer: ['My father', 'walks', 'by the river', 'every morning'] }, 'কর্তা + ক্রিয়া + কোথায় + কখন।'),
        q('translate', 3, 'pattern.sv_place_time', { prompt: { bn: 'কাল রাতে ট্রেন দেরিতে হাওড়ায় পৌঁছল।' }, accept: ['The train arrived late at Howrah last night.', 'The train reached Howrah late last night.', 'Last night the train arrived late at Howrah.', 'The train arrived at Howrah late last night.'] }, 'M-P-T — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Translating short Bengali sentences', bn: 'ছোট বাংলা বাক্যের অনুবাদ' },
      minutes: 12,
      concepts: ['pattern.sv_translate'],
      learn: 'ছোট বাংলা বাক্য অনুবাদের চার ধাপ: (১) **কর্তা কে?** — লুকোনো থাকলে খুঁজে বার করো; (২) **ক্রিয়া কী, কোন কালে?** — L2-এর tense; (৩) **কীভাবে / কোথায় / কখন** — M-P-T ক্রমে; (৪) **কর্তা না থাকলে it** — বৃষ্টি পড়ছে → It is raining। আর কয়েকটা বাংলা ক্রিয়া ইংরেজিতে অন্য রূপ নেয়: জন্মেছিল → **was born**, মারা গেলেন → **died / passed away**।',
      why: 'WBCS Main আর Police SI-তে বাংলা থেকে ইংরেজি অনুবাদের প্রশ্ন সরাসরি আসে, আর MCQ-তে "সঠিক অনুবাদ বাছো" প্রশ্নও থাকে। বাংলায় কর্তা প্রায়ই লুকিয়ে থাকে, ক্রিয়া শেষে বসে, সময় শুরুতে — এই তিনটে পার্থক্য সামলাতে পারলেই ছোট বাক্যের অনুবাদ নির্ভুল হয়।',
      concept: `বাংলা বাক্য: "কাল রাতে খুব বৃষ্টি হয়েছিল।"
- কর্তা? — নেই (বৃষ্টি নিজে "হয়") → **It**
- ক্রিয়া, কাল? — হয়েছিল, অতীত → **rained**
- কীভাবে? — খুব → **heavily**
- কখন? — কাল রাতে → **last night**

ইংরেজি: **It rained heavily last night.**

এক ধাপে না করে চার ধাপে ভাঙলে ভুল কমে।`,
      explain: `**লুকোনো কর্তা:**

| বাংলা | ইংরেজি | কর্তা এল কোথা থেকে |
|---|---|---|
| ঘুমিয়ে পড়েছিলাম। | **I** had fallen asleep. | ক্রিয়ার রূপ (-লাম) → আমি |
| কাল আসবে তো? | Will **you** come tomorrow? | প্রশ্ন, সামনের লোক → তুমি |
| এখনো আসেনি। | **He** has not come yet. | প্রসঙ্গ থেকে |

**কর্তা নেই → it:**

| বাংলা | ইংরেজি |
|---|---|
| বৃষ্টি পড়ছে। | **It** is raining. |
| খুব গরম পড়েছে। | **It** is very hot. |
| দেরি হয়ে গেছে। | **It** is late. |
| সন্ধে হয়ে এল। | **It** is getting dark. |

**যে বাংলা ক্রিয়ার ইংরেজি আলাদা ধাঁচের:**

| বাংলা | ✗ আক্ষরিক | ✓ ঠিক |
|---|---|---|
| সে ১৯৯৮ সালে জন্মেছিল। | He borned in 1998. | He **was born** in 1998. |
| দাদু গত বছর মারা গেছেন। | Grandfather dead last year. | Grandfather **died** last year. |
| আমার ঘুম পাচ্ছে। | My sleep is coming. | I **feel sleepy**. |
| ওর জ্বর হয়েছে। | His fever has happened. | He **has (a) fever**. |

**মনে রাখার উপায়:** বাংলা ক্রিয়ার শেষের অংশটা (-লাম, -লে, -ল, -বে) কর্তার সংকেত দেয় — -লাম মানে আমি, -লে মানে তুমি, -ল মানে সে। এই সংকেত দেখে ইংরেজিতে কর্তা বসাও।

**অনুবাদের সময়:** লেখা শেষ হলে নিজেকে তিনটে প্রশ্ন করো — কর্তা আছে? ক্রিয়া ঠিক কালে? লেজের ক্রম M-P-T?

**পরীক্ষার ফাঁদ:** "জন্মেছিল" অনুবাদে সক্রিয় রূপ (He born, He borned) প্রায় সবাই একবার লেখে — born সবসময় **was / were born**।`,
      rules: [
        { formula: 'find subject → verb + tense → manner, place, time', note: 'অনুবাদের ধাপ: কর্তা, ক্রিয়া, তারপর লেজ।' },
        { formula: 'no subject → it (It is raining) · জন্মেছিল → was born', note: 'কর্তা না থাকলে it; জন্ম — was born।' },
      ],
      examples: [
        ex('কাল রাতে খুব বৃষ্টি হয়েছিল।', 'It rained heavily last night.', 'কর্তা it।'),
        ex('ঘুমিয়ে পড়েছিলাম।', 'I had fallen asleep.', '-লাম → I।'),
        ex('সে ১৯৯৮ সালে জন্মেছিল।', 'He was born in 1998.', 'was born — এই নিয়ম।'),
        ex('দাদু গত বছর মারা গেছেন।', 'Grandfather died last year.', 'died — এই নিয়ম।'),
        ex('দেরি হয়ে গেছে।', 'It is late.', 'কর্তা it।'),
        ex('আমার ঘুম পাচ্ছে।', 'I feel sleepy.', 'আক্ষরিক নয়।'),
      ],
      translate: [
        { bn: 'কাল রাতে খুব বৃষ্টি হয়েছিল।', en: 'It rained heavily last night.', note: 'কর্তা it, heavily।' },
        { bn: 'সে ১৯৯৮ সালে জন্মেছিল।', en: 'He was born in 1998.', note: 'was born — এই নিয়ম।' },
        { bn: 'আমার ঘুম পাচ্ছে।', en: 'I feel sleepy.' },
        { bn: 'সন্ধে হয়ে এল।', en: 'It is getting dark.' },
      ],
      rightWrong: [
        { wrong: 'He borned in 1998.', right: 'He was born in 1998.', why: 'জন্ম — was born।' },
        { wrong: 'Is raining.', right: 'It is raining.', why: 'কর্তা it লাগবে।' },
        { wrong: 'My sleep is coming.', right: 'I feel sleepy.', why: 'আক্ষরিক অনুবাদ চলে না।' },
      ],
      mistakes: [
        { title: 'কর্তা বাদ দেওয়া', body: 'বাংলায় "যাচ্ছি", "এসেছে" — কর্তা লুকোনো। ইংরেজিতে **I am going, He has come** — কর্তা লিখতেই হবে; আবহাওয়া আর সময়ে **it**।' },
        { title: 'শব্দ ধরে আক্ষরিক অনুবাদ', body: '"ওর জ্বর হয়েছে" → **His fever has happened** ✗ → **He has fever / He has a fever**। ভাবটা ধরো, শব্দ নয়।' },
      ],
      realLife: 'ফোনে বা চিঠিতে রোজকার খবর: **"It rained all day. I stayed at home. Ma has a fever. Baba came home early."** — চারটে ছোট বাক্য, সবই এই অধ্যায়ের ছাঁচ।',
      revision: [
        'আগে কর্তা খোঁজো — লুকোনো থাকলেও।',
        'কর্তা না থাকলে it (বৃষ্টি, গরম, দেরি)।',
        'জন্মেছিল — was born।',
        'শব্দ নয়, ভাব অনুবাদ করো।',
      ],
      items: [
        q('mcq', 1, 'pattern.sv_translate', { prompt: { bn: '"বৃষ্টি পড়ছে।" — ঠিক অনুবাদ কোনটি?' }, options: ['Rain is falling it.', 'It is raining.', 'Is raining.'], answer: 1, whyWrong: ['it শেষে বসে না।', null, 'কর্তা নেই।'] }, 'কর্তা it।'),
        q('mcq', 1, 'pattern.sv_translate', { prompt: { bn: '"সে ১৯৯৮ সালে জন্মেছিল।" — ঠিক অনুবাদ কোনটি?' }, options: ['He borned in 1998.', 'He was born in 1998.', 'He born in 1998.'], answer: 1, whyWrong: ['borned শব্দ নেই।', null, 'was লাগবে।'] }, 'was born — এই নিয়ম।'),
        q('mcq', 2, 'pattern.sv_translate', { prompt: { bn: '"ঘুমিয়ে পড়েছিলাম।" — ঠিক অনুবাদ কোনটি?' }, options: ['Had fallen asleep.', 'I had fallen asleep.', 'He had fallen asleep.'], answer: 1, whyWrong: ['কর্তা নেই।', null, '-লাম মানে আমি।'] }, '-লাম → I।'),
        q('mcq', 2, 'pattern.sv_translate', { prompt: { bn: '"আমার ঘুম পাচ্ছে।" — ঠিক অনুবাদ কোনটি?' }, options: ['My sleep is coming.', 'I feel sleepy.', 'Sleep is coming to me.'], answer: 1, whyWrong: ['আক্ষরিক — ভুল।', null, 'আক্ষরিক — ভুল।'] }, 'ভাব অনুবাদ — I feel sleepy।'),
        q('mcq', 3, 'pattern.sv_translate', { prompt: { bn: '"কাল রাতে খুব বৃষ্টি হয়েছিল।" — সবচেয়ে ভালো অনুবাদ কোনটি?' }, options: ['Last night very rain happened.', 'It rained heavily last night.', 'It rained very last night.'], answer: 1, whyWrong: ['আক্ষরিক — ভুল।', null, 'very একা ক্রিয়ার পরে বসে না।'] }, 'it + rained + heavily + last night — এই নিয়ম।'),
        q('mcq', 3, 'pattern.sv_translate', { prompt: { bn: '"ওর জ্বর হয়েছে।" — ঠিক অনুবাদ কোনটি?' }, options: ['His fever has happened.', 'He has a fever.', 'Fever has come to him.'], answer: 1, whyWrong: ['আক্ষরিক — ভুল।', null, 'আক্ষরিক — অস্বাভাবিক।'] }, 'have a fever — এই নিয়ম।'),
        q('fill', 1, 'pattern.sv_translate', { prompt: { en: '___ is very hot today.', bn: '"আজ খুব গরম।"' }, accept: ['It'] }, 'আবহাওয়া — it।'),
        q('fill', 2, 'pattern.sv_translate', { prompt: { en: 'Grandfather ___ last year.', bn: '"দাদু গত বছর মারা গেছেন।"' }, accept: ['died', 'passed away'] }, 'মারা যাওয়া — died।'),
        q('error', 2, 'pattern.sv_translate', { prompt: TAP, segments: ['My younger sister', 'born', 'in 2005.'], wrong: 1, fix: 'was born' }, 'was born — এই নিয়ম।'),
        q('error', 3, 'pattern.sv_translate', { prompt: TAP, segments: ['Look outside!', 'Is getting', 'dark already.'], wrong: 1, fix: 'It is getting' }, 'কর্তা it।'),
        q('correct', 2, 'pattern.sv_translate', { prompt: { en: 'Is late. Let us go home.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['It is late. Let us go home.', 'It is getting late. Let us go home.'] }, 'কর্তা it।'),
        q('translate', 2, 'pattern.sv_translate', { prompt: { bn: 'সন্ধে হয়ে এল।' }, accept: ['It is getting dark.', 'Evening is coming.', 'It is almost evening.', 'Evening is setting in.', 'Evening has come.'] }, 'it + getting dark — এই নিয়ম।'),
        q('translate', 3, 'pattern.sv_translate', { prompt: { bn: 'কাল রাতে খুব বৃষ্টি হয়েছিল।' }, accept: ['It rained heavily last night.', 'It rained a lot last night.', 'Last night it rained heavily.', 'There was heavy rain last night.'] }, 'it + rained + heavily — এই নিয়ম।'),
      ],
    }),
  ],
};
