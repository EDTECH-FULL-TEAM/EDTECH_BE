'use strict';

/**
 * L4-12 Common Grammatical Errors. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: a step-by-step method for error spotting, then the errors examiners set most often, grouped by part of
 * speech: nouns and pronouns; verbs and tenses; adjectives and adverbs; articles and prepositions; conjunctions,
 * parallel structure and redundancy. Each rule points back to the chapter that teaches it in full.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-12-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-12',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Error spotting-এর ধাপে ধাপে পদ্ধতি, তারপর পরীক্ষায় সবচেয়ে বেশি আসা ভুলগুলো: বিশেষ্য ও সর্বনাম, ক্রিয়া ও কাল, বিশেষণ ও ক্রিয়াবিশেষণ, article ও preposition, সংযোজক, সমান্তরাল গঠন আর বাড়তি শব্দ।',
    en: 'A method for error spotting and the errors examiners set most often, part of speech by part of speech.',
  },
  prerequisites: ['L4-10', 'L4-11'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'A method for error spotting', bn: 'Error spotting-এর পদ্ধতি' },
      minutes: 12,
      concepts: ['errors.method'],
      learn: 'Error spotting-এ বাক্যটা কয়েকটা অংশে ভাগ করা থাকে, একটা অংশে ভুল (বা "No error")। আন্দাজে না বেছে **একটা নির্দিষ্ট ক্রমে** দেখো: **১. কর্তা আর ক্রিয়া** — সংখ্যায় মিলছে কি? **২. কাল** — সময়ের শব্দ (yesterday, since, by the time) কালের সঙ্গে মিলছে কি? **৩. সর্বনাম** — কার জায়গায় বসেছে, রূপ ঠিক কি? **৪. article আর preposition** — জোড়া ঠিক কি? **৫. বিশেষণ / ক্রিয়াবিশেষণ, তুলনা** — **৬. সংযোজক আর সমান্তরাল গঠন** — **৭. বাড়তি শব্দ**।',
      why: 'SSC, WBCS, রেল, ব্যাংক, পুলিশ — প্রায় সব পরীক্ষায় error spotting আর sentence improvement মিলিয়ে ৫ থেকে ১০ নম্বর থাকে। পরীক্ষার হলে চাপের মধ্যে কান দিয়ে "শুনে" ভুল ধরা যায় না; একটা চেকলিস্ট থাকলে কম সময়ে বেশি নিশ্চিতভাবে উত্তর দেওয়া যায়।',
      concept: `**সাত ধাপের চেকলিস্ট**

| ধাপ | কী দেখবে | উদাহরণ ভুল |
|---|---|---|
| ১ | কর্তা-ক্রিয়ার মিল | The list of names **were** long. |
| ২ | কাল ও সময়ের শব্দ | I **have seen** him yesterday. |
| ৩ | সর্বনাম | Between you and **I** … |
| ৪ | article / preposition | He is **a** honest man. |
| ৫ | বিশেষণ / ক্রিয়াবিশেষণ / তুলনা | She sings **sweet**. |
| ৬ | সংযোজক / সমান্তরাল | **Though** he is poor, **but** he is honest. |
| ৭ | বাড়তি শব্দ | He **returned back** home. |

**"No error" কখন?**
সাতটা ধাপ দেখার পরও কিছু না পেলে তবেই "No error" — প্রথমেই নয়।`,
      explain: `**কাজের ক্রম:**
1. পুরো বাক্যটা একবার পড়ে **অর্থ** বোঝো।
2. **মূল কর্তা** আর **মূল ক্রিয়া** দাগাও।
3. সময়ের শব্দ খোঁজো — yesterday, ago, since, for, by the time, already।
4. সর্বনাম থাকলে দেখো কার জায়গায় বসেছে।
5. তারপর ছোট শব্দগুলো — a / an / the, preposition।
6. শেষে দেখো দুটো অংশ কোনো সংযোজক দিয়ে জোড়া কি না, আর বাড়তি শব্দ আছে কি না।

**সংকেত শব্দ — এগুলো দেখলে সতর্ক হও:**
| সংকেত | কী পরীক্ষা হচ্ছে |
|---|---|
| one of, each, every, a number of | কর্তা-ক্রিয়ার মিল |
| since, for, ago, yesterday | কাল |
| though, unless, lest, no sooner | সংযোজকের জোড়া |
| than, as … as, superior | তুলনা |
| both, either, not only | সমান্তরাল গঠন |

ভুল খোঁজার সময় একটা জিনিস মনে রেখো — প্রশ্নকর্তা সাধারণত একটা বাক্যে একটাই নিয়ম পরীক্ষা করেন। সংকেত শব্দটা খুঁজে পেলে বোঝা যায় কোন নিয়মটা পরীক্ষা হচ্ছে, আর তখন সেই অংশটাই আগে দেখো। নিয়মিত অনুশীলনে এই সংকেতগুলো চোখে পড়া অভ্যাস হয়ে যায়।

**মনে রাখার উপায়:** "কর্তা → কাল → সর্বনাম → ছোট শব্দ → তুলনা → সংযোজক → বাড়তি।"

**পরীক্ষার ফাঁদ:** প্রথম অংশে কিছু অদ্ভুত লাগলেই সেটা বেছে ফেলা — আগে পুরো বাক্য পড়ো, অনেক সময় ভুলটা শেষ অংশে লুকিয়ে থাকে।`,
      rules: [
        { formula: 'subject-verb → tense → pronoun → article / preposition → modifier → conjunction → redundancy', note: 'এই ক্রমে বাক্য পরীক্ষা করো।' },
        { formula: 'signal words: one of, since, though, than, both …', note: 'সংকেত শব্দ বলে দেয় কোন নিয়ম পরীক্ষা হচ্ছে।' },
      ],
      examples: [
        ex('নামের তালিকাটা লম্বা ছিল।', 'The list of names was long.', 'ধাপ ১ — মূল কর্তা list।'),
        ex('গতকাল আমি তাকে দেখেছিলাম।', 'I saw him yesterday.', 'ধাপ ২ — yesterday-তে past simple।'),
        ex('সে একজন সৎ মানুষ।', 'He is an honest man.', 'ধাপ ৪ — h উচ্চারিত হয় না, তাই an।'),
        ex('সে মিষ্টি করে গান গায়।', 'She sings sweetly.', 'ধাপ ৫ — ক্রিয়াবিশেষণ।'),
        ex('সে গরিব হলেও সৎ।', 'Though he is poor, he is honest.', 'ধাপ ৬ — though-এর সঙ্গে but নয়।'),
        ex('সে বাড়ি ফিরল।', 'He returned home.', 'ধাপ ৭ — back বাড়তি।'),
      ],
      translate: [
        { bn: 'গতকাল আমি তাকে দেখেছিলাম।', en: 'I saw him yesterday.', literal: 'I have seen him yesterday.', note: 'yesterday-র সঙ্গে present perfect নয়।' },
        { bn: 'সে গরিব হলেও সৎ।', en: 'Though he is poor, he is honest.', note: 'though আর but একসঙ্গে নয়।' },
        { bn: 'সে একজন সৎ মানুষ।', en: 'He is an honest man.' },
        { bn: 'সে বাড়ি ফিরল।', en: 'He returned home.' },
      ],
      rightWrong: [
        { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', why: 'yesterday — past simple — মনে রাখো।' },
        { wrong: 'Though he is poor, but he is honest.', right: 'Though he is poor, he is honest.', why: 'though-এর সঙ্গে but নয়।' },
        { wrong: 'He is a honest man.', right: 'He is an honest man.', why: 'স্বরধ্বনি — an।' },
      ],
      mistakes: [
        { title: 'প্রথমেই "No error"', body: 'সাতটা ধাপ দেখার আগে **"No error"** বেছো না — বেশিরভাগ প্রশ্নে কোনো না কোনো ভুল থাকে।' },
        { title: 'শুধু কান দিয়ে বিচার', body: 'যে বাক্য "শুনতে ঠিক" লাগে, তাতেও নিয়ম ভাঙা থাকতে পারে — **চেকলিস্ট মেনে** দেখো।' },
      ],
      realLife: 'পরীক্ষার হলে: প্রতিটা error spotting প্রশ্নে ৩০–৪০ সেকেন্ড রাখো। প্রথমে **সংকেত শব্দ** খোঁজো, তারপর সেই নিয়মটা মিলিয়ে দেখো; না মিললে বাকি ধাপগুলো দ্রুত দেখে নাও।',
      revision: [
        'আগে পুরো বাক্য পড়ে অর্থ বোঝো।',
        'কর্তা-ক্রিয়া, কাল, সর্বনাম, ছোট শব্দ, তুলনা, সংযোজক, বাড়তি — এই ক্রম।',
        'সংকেত শব্দ বলে দেয় কোন নিয়ম পরীক্ষা হচ্ছে।',
        'সব দেখার পরেই "No error"।',
      ],
      items: [
        q('mcq', 1, 'errors.method', { prompt: { bn: 'Error spotting-এ প্রথম ধাপ কী?' }, options: ['প্রথম অংশটাই ভুল ধরে নেওয়া', 'পুরো বাক্য পড়ে মূল কর্তা আর ক্রিয়া খোঁজা', 'সরাসরি No error বাছা'], answer: 1, whyWrong: ['আন্দাজ নয়।', null, 'সব দেখার পরেই No error।'] }, 'আগে কর্তা আর ক্রিয়া।'),
        q('mcq', 1, 'errors.method', { prompt: { bn: '"since" শব্দটা দেখলে কোন নিয়ম পরীক্ষা হচ্ছে বলে ধরবে?' }, options: ['কাল (tense)', 'article', 'বিশেষণের তুলনা'], answer: 0, whyWrong: [null, 'article-এর সংকেত নয়।', 'তুলনার সংকেত than।'] }, 'since — কাল।'),
        q('mcq', 2, 'errors.method', { prompt: { bn: '"than" শব্দটা দেখলে কোন নিয়ম পরীক্ষা হচ্ছে?' }, options: ['সর্বনাম', 'তুলনা (degree)', 'preposition'], answer: 1, whyWrong: ['সাধারণত নয়।', null, 'সাধারণত নয়।'] }, 'than — তুলনা।'),
        q('mcq', 2, 'errors.method', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['I saw him last week.', 'I have seen him last week.', 'I have seen him many times.'], answer: 1, whyWrong: ['ঠিক।', null, 'ঠিক — নির্দিষ্ট সময় নেই।'] }, 'last week — past simple — এই নিয়ম।'),
        q('mcq', 3, 'errors.method', { prompt: { bn: 'কোন বাক্যটিতে কোনো ভুল নেই?' }, options: ['Though she was tired, but she worked.', 'Though she was tired, she worked.', 'Though she was tired, yet she works.'], answer: 1, whyWrong: ['though-এর সঙ্গে but নয়।', null, 'কালের মিল নেই।'] }, 'though + কমা।'),
        q('mcq', 3, 'errors.method', { prompt: { bn: 'কোন বাক্যে বাড়তি শব্দ আছে?' }, options: ['Please repeat it.', 'Please repeat it again.', 'Please say it again.'], answer: 1, whyWrong: ['ঠিক।', null, 'ঠিক।'] }, 'repeat again — বাড়তি।'),
        q('fill', 1, 'errors.method', { prompt: { en: 'I ___ him yesterday. (have met / met)', bn: 'সময়ের শব্দ দেখে লেখো।' }, accept: ['met'] }, 'yesterday — past simple — এই নিয়ম।'),
        q('fill', 2, 'errors.method', { prompt: { en: 'She is ___ honest woman. (a / an)', bn: 'ঠিক article লেখো।' }, accept: ['an'] }, 'h উচ্চারিত হয় না — an।'),
        q('error', 2, 'errors.method', { prompt: TAP, segments: ['The bundle of old letters', 'were found', 'in the cupboard.'], wrong: 1, fix: 'was found' }, 'মূল কর্তা bundle।'),
        q('error', 3, 'errors.method', { prompt: TAP, segments: ['Although the road was wet,', 'but the bus', 'kept moving.'], wrong: 1, fix: 'the bus' }, 'although-এর সঙ্গে but নয়।'),
        q('correct', 2, 'errors.method', { prompt: { en: 'I have finished the work two days ago.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I finished the work two days ago.'] }, 'ago — past simple — এই নিয়ম।'),
        q('translate', 2, 'errors.method', { prompt: { bn: 'গতকাল আমি তাকে দেখেছিলাম।' }, accept: ['I saw him yesterday.', 'I saw her yesterday.', 'Yesterday I saw him.', 'Yesterday I saw her.'] }, '"গতকাল" আছে, তাই বাংলায় "দেখেছিলাম" হলেও ইংরেজিতে simple past: I saw him yesterday. (had seen নয়।)'),
        q('translate', 3, 'errors.method', { prompt: { bn: 'সে গরিব হলেও সৎ।' }, accept: ['Though he is poor, he is honest.', 'Although he is poor, he is honest.', 'He is poor but honest.', 'He is poor, but he is honest.', 'Though she is poor, she is honest.', 'Although she is poor, she is honest.', 'She is poor but honest.'] }, 'though — but নয়।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Noun and pronoun errors', bn: 'বিশেষ্য আর সর্বনামের ভুল' },
      minutes: 12,
      concepts: ['errors.noun_pronoun'],
      learn: '**বিশেষ্যের ভুল:** অগণনীয় শব্দে s (**furnitures, informations, sceneries**), সংখ্যার পরে মাপের শব্দে s (**a ten-rupees note** ✗ → **a ten-rupee note**), কিছু শব্দ সবসময় বহুবচন (**scissors, trousers, spectacles**)। **সর্বনামের ভুল:** preposition-এর পরে subject রূপ (**between you and I** ✗), than / as-এর পরে ভুল রূপ, **each / everyone-এর সঙ্গে their বনাম his / her**, নিজের নাম আগে বসানো (**I and you** ✗ → **you and I**), আর **who / whom** গুলিয়ে ফেলা।',
      why: 'পরীক্ষার error spotting-এ প্রায় এক-চতুর্থাংশ প্রশ্ন বিশেষ্য আর সর্বনাম নিয়ে। "Let you and I go", "He is taller than me", "Each of the students must bring their book" — এগুলো কথ্য ইংরেজিতে চলে গেলেও পরীক্ষার ব্যাকরণে ভুল ধরা হয়, তাই পরীক্ষার নিয়মটা আলাদা করে জানতে হবে।',
      concept: `**বিশেষ্যের ভুল**

| ✗ | ✓ | নিয়ম |
|---|---|---|
| the furnitures | the furniture | অগণনীয় — s নয় |
| a ten-rupees note | a ten-rupee note | সংখ্যা + মাপ বিশেষণ হলে একবচন |
| a two-days holiday | a two-day holiday | একই নিয়ম |
| This scissors is | These scissors are | জোড়া জিনিস — বহুবচন |
| my cousin brother | my cousin | cousin-এর সঙ্গে brother নয় |

**সর্বনামের ভুল**

| ✗ | ✓ | নিয়ম |
|---|---|---|
| between you and I | between you and me | preposition-এর পরে object |
| Let you and I go. | Let you and me go. | let-এর পরে object |
| I and you | you and I | নিজেকে শেষে |
| He is taller than me. | He is taller than I (am). | পরীক্ষায় than-এর পরে subject |
| Whom do you think is right? | Who do you think is right? | is-এর কর্তা — who |`,
      explain: `**সর্বনামের ক্রম — 231 নিয়ম (ভালো আচরণ):**
- প্রশংসা বা সাধারণ কথায়: **you (2), he (3), I (1)** — You, he and I are friends.
- দোষ স্বীকারে নিজেকে আগে: **I, you and he** are to blame.

**each / every / everyone + one … his / her:**
- **Each** of the boys must bring **his** book.
- **Everyone** must do **his or her** duty. (আধুনিক ইংরেজিতে their চলে, কিন্তু পরীক্ষায় his / her নিরাপদ)

**one-এর সঙ্গে one's:** **One** should do **one's** duty. (one … his ✗ পরীক্ষায়)

**reflexive ভুল:**
- He **himself** did it. ✓ — জোর দেওয়া।
- **Myself** Rahul. ✗ → **I am** Rahul. / My name is Rahul.
- enjoy, avail, absent-এর পরে reflexive: We **enjoyed ourselves**. He **absented himself**.

**who / whom:**
- **Who** is coming? (কর্তা)
- **Whom** did you meet? (কর্ম) / To **whom** did you give it?

পরিচয় দেওয়ার সময় "Myself Rahul" — এটা ভারতীয় ইংরেজির খুব চেনা ভুল; চিঠিতে আর ইন্টারভিউয়ে এটা খারাপ ছাপ ফেলে। সর্বনামের ভুল ধরতে প্রতিবার নিজেকে জিজ্ঞেস করো — সর্বনামটা এখানে কর্তা, নাকি কর্ম?

**মনে রাখার উপায়:** "preposition-এর পরে me / him / her; ভদ্রতায় নিজেকে শেষে; one — one's।"

**পরীক্ষার ফাঁদ:** "This is a secret between you and I." → **between you and me.**`,
      rules: [
        { formula: 'preposition / let + object pronoun: between you and me, let him go', note: 'preposition-এর পরে কর্ম রূপ।' },
        { formula: 'a ten-rupee note · each … his / her · one … one\'s', note: 'সংখ্যা + মাপ বিশেষণ একবচন; সর্বনামের মিল।' },
      ],
      examples: [
        ex('কথাটা তোমার আর আমার মধ্যে।', 'This is between you and me.', 'between-এর পরে me।'),
        ex('আমার একটা দশ টাকার নোট আছে।', 'I have a ten-rupee note.', 'মাপ বিশেষণ — একবচন।'),
        ex('তুমি, সে আর আমি বন্ধু।', 'You, he and I are friends.', '২-৩-১ ক্রম।'),
        ex('প্রত্যেক ছেলেকে নিজের বই আনতে হবে।', 'Each of the boys must bring his book.', 'each — his — মনে রাখো।'),
        ex('প্রত্যেকের নিজের কর্তব্য করা উচিত।', 'One should do one\'s duty.', 'one — one\'s — মনে রাখো।'),
        ex('আমরা পিকনিকে খুব আনন্দ করলাম।', 'We enjoyed ourselves at the picnic.', 'enjoy + reflexive — মনে রাখো।'),
      ],
      translate: [
        { bn: 'আমার নাম রাহুল।', en: 'My name is Rahul.', literal: 'Myself Rahul.', note: 'Myself দিয়ে পরিচয় নয়।' },
        { bn: 'কথাটা তোমার আর আমার মধ্যে।', en: 'This is between you and me.', note: 'between-এর পরে me।' },
        { bn: 'আমার একটা দশ টাকার নোট আছে।', en: 'I have a ten-rupee note.' },
        { bn: 'তুমি, সে আর আমি বন্ধু।', en: 'You, he and I are friends.' },
      ],
      rightWrong: [
        { wrong: 'This is between you and I.', right: 'This is between you and me.', why: 'preposition-এর পরে me।' },
        { wrong: 'I have a ten-rupees note.', right: 'I have a ten-rupee note.', why: 'মাপ বিশেষণ — একবচন।' },
        { wrong: 'I and my brother went there.', right: 'My brother and I went there.', why: 'ভদ্রতায় নিজেকে শেষে।' },
      ],
      mistakes: [
        { title: 'cousin brother / cousin sister — ভুল ব্যবহার', body: 'ইংরেজিতে শুধু **cousin** — brother / sister জুড়বে না।' },
        { title: 'enjoy-এর পরে কিছু না বসানো', body: '**We enjoyed** ✗ (কী উপভোগ?) → **We enjoyed ourselves / the party।**' },
      ],
      realLife: 'ইন্টারভিউতে: **"Good morning. My name is Rahul Das. My father and I run a small shop. Between you and me, I enjoy the work very much."**',
      revision: [
        'অগণনীয় শব্দে s নয়; a ten-rupee note।',
        'between you and me; let him and me go — মনে রাখো।',
        'ক্রম: you, he and I; দোষে I আগে।',
        'each … his; one … one\'s; Myself দিয়ে পরিচয় নয়।',
      ],
      items: [
        q('mcq', 1, 'errors.noun_pronoun', { prompt: { en: 'This is a secret between you and ___.', bn: 'ঠিক সর্বনাম বাছো।' }, options: ['I', 'me', 'myself'], answer: 1, whyWrong: ['preposition-এর পরে I নয়।', null, 'reflexive নয়।'] }, 'between — me — এই নিয়ম।'),
        q('mcq', 1, 'errors.noun_pronoun', { prompt: { en: 'I have a ___ note.', bn: '"দশ টাকার নোট"' }, options: ['ten-rupees', 'ten-rupee', 'ten rupees\''], answer: 1, whyWrong: ['মাপ বিশেষণে s নয়।', null, 'possessive নয়।'] }, 'মাপ বিশেষণ — একবচন।'),
        q('mcq', 2, 'errors.noun_pronoun', { prompt: { bn: 'কোন ক্রমটি ঠিক?' }, options: ['I, you and he are friends.', 'You, he and I are friends.', 'He, I and you are friends.'], answer: 1, whyWrong: ['ভদ্রতায় নিজেকে শেষে।', null, 'ক্রম ২-৩-১।'] }, '২-৩-১।'),
        q('mcq', 2, 'errors.noun_pronoun', { prompt: { en: 'One should keep ___ promise.', bn: 'one-এর মিল।' }, options: ['his', 'one\'s', 'their'], answer: 1, whyWrong: ['পরীক্ষায় one — one\'s।', null, 'their নয়।'] }, 'one — one\'s — এই নিয়ম।'),
        q('mcq', 3, 'errors.noun_pronoun', { prompt: { en: '___ do you think will win the match?', bn: 'will win-এর কর্তা।' }, options: ['Whom', 'Who', 'Whose'], answer: 1, whyWrong: ['কর্তা — who।', null, 'অধিকার নয়।'] }, 'কর্তা — who।'),
        q('mcq', 3, 'errors.noun_pronoun', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Each of the girls must bring their own pen.', 'Each of the girls must bring her own pen.', 'Each of the girls must bring our own pen.'], answer: 1, whyWrong: ['পরীক্ষায় each — her।', null, 'our নয়।'] }, 'each — her — এই নিয়ম।'),
        q('fill', 1, 'errors.noun_pronoun', { prompt: { en: 'Let you and ___ go together. (I / me)', bn: 'ঠিক সর্বনাম লেখো।' }, accept: ['me'] }, 'let-এর পরে me।'),
        q('fill', 2, 'errors.noun_pronoun', { prompt: { en: 'We enjoyed ___ at the fair.', bn: 'reflexive সর্বনাম লেখো।' }, accept: ['ourselves'] }, 'enjoy + ourselves — এই নিয়ম।'),
        q('error', 2, 'errors.noun_pronoun', { prompt: TAP, segments: ['We went on', 'a three-days trip', 'to Digha.'], wrong: 1, fix: 'a three-day trip' }, 'মাপ বিশেষণ — একবচন।'),
        q('error', 3, 'errors.noun_pronoun', { prompt: TAP, segments: ['Rina and myself', 'will attend', 'the meeting.'], wrong: 0, fix: 'Rina and I' }, 'কর্তা — I।'),
        q('correct', 2, 'errors.noun_pronoun', { prompt: { en: 'I and my sister went to the market.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My sister and I went to the market.'] }, 'নিজেকে শেষে।'),
        q('translate', 2, 'errors.noun_pronoun', { prompt: { bn: 'আমার নাম রাহুল।' }, accept: ['My name is Rahul.', 'I am Rahul.'] }, 'Myself নয়।'),
        q('translate', 3, 'errors.noun_pronoun', { prompt: { bn: 'আমার একটা দশ টাকার নোট আছে।' }, accept: ['I have a ten-rupee note.', 'I have a ten rupee note.', 'I have got a ten-rupee note.', 'I have got a ten rupee note.'] }, 'মাপ বিশেষণ — একবচন।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Verb and tense errors', bn: 'ক্রিয়া আর কালের ভুল' },
      minutes: 14,
      concepts: ['errors.verb_tense'],
      learn: 'ক্রিয়ার ভুলের চারটে বড় দল: **১. নির্দিষ্ট অতীতের সময়ে present perfect** (I have seen him yesterday ✗); **২. since / for-এর সঙ্গে ভুল কাল** (I am living here since 2010 ✗ → I have been living); **৩. শর্ত আর সময়ের clause-এ will** (If it will rain ✗ → If it rains; when he will come ✗ → when he comes); **৪. ক্রিয়ার রূপ** — did-এর পরে V1 (did not went ✗), modal-এর পরে V1 (can goes ✗), stative verb-এ -ing (I am knowing ✗)।',
      why: 'চাকরির পরীক্ষায় কালের ভুল সবচেয়ে বেশি আসা দল। বাংলায় "আমি ২০১০ থেকে এখানে থাকি" — বর্তমান কাল দিয়েই বলা যায়, তাই ইংরেজিতে present perfect continuous-এর জায়গায় present simple বা continuous বসিয়ে ফেলার প্রবণতা খুব বেশি।',
      concept: `**চার দলের ভুল**

| ✗ | ✓ | নিয়ম |
|---|---|---|
| I have seen him yesterday. | I saw him yesterday. | নির্দিষ্ট অতীত — past simple |
| I am living here since 2010. | I have been living here since 2010. | since / for — perfect |
| If it will rain, we will stay. | If it rains, we will stay. | if-clause-এ will নয় |
| I will call you when he will come. | I will call you when he comes. | সময়ের clause-এ will নয় |
| He did not went. | He did not go. | did-এর পরে V1 |
| She can sings. | She can sing. | modal-এর পরে V1 |
| I am knowing him. | I know him. | stative verb — continuous নয় |

**আরও চেনা ভুল**
| ✗ | ✓ |
|---|---|
| No sooner had he left **when** … | No sooner had he left **than** … |
| Hardly had he left **than** … | Hardly had he left **when** … |
| He **has** gone to Delhi last week. | He **went** to Delhi last week. |
| It is time we **go**. | It is time we **went**. |`,
      explain: `**কালের ক্রম (sequence of tenses):**
প্রধান ক্রিয়া অতীতে হলে অধীন clause-ও সাধারণত অতীতে:
- He **said** that he **was** ill. (is ✗)
- I **knew** that she **would** come. (will ✗)
- ব্যতিক্রম — চিরন্তন সত্য: The teacher **said** that the earth **moves** round the sun.

**দুটো অতীত কাজ — আগেরটা past perfect:**
- The train **had left** before we **reached** the station.

**V2 আর V3 গুলিয়ে ফেলা:**
| ✗ | ✓ |
|---|---|
| He has went. | He has gone. |
| I have saw it. | I have seen it. |
| She drunk the milk. | She drank the milk. |

**stative verb (L2):** know, believe, want, like, love, hate, own, belong, seem, understand — সাধারণত -ing নয়।

**lest-এর পরে should:** Work hard **lest** you **should** fail. (lest … not ✗)

কালের ভুল ধরতে সবার আগে সময়ের শব্দগুলো খোঁজো — yesterday, ago, last, since, for, already, by the time। এই শব্দগুলোই বলে দেয় কোন কাল বসবে। সময়ের শব্দ না থাকলে প্রধান ক্রিয়ার কাল দেখো, অধীন clause তার সঙ্গে মিলবে।

আরেকটা কাজের কৌশল — বাক্যটা বাংলায় অনুবাদ করে দেখো কাজটা কখন ঘটেছে, শেষ হয়েছে কিনা, আর এখনও চলছে কিনা। শেষ হয়ে যাওয়া নির্দিষ্ট অতীতের কাজে past simple, এখনও চলতে থাকা কাজে perfect continuous। এই একটা প্রশ্ন করলে বেশিরভাগ কালের ভুল নিজেই ধরা পড়ে।

**মনে রাখার উপায়:** "yesterday / ago — past simple; since / for — perfect; if / when-এর পরে will নয়।"

**পরীক্ষার ফাঁদ:** "I am waiting for you since morning." → **I have been waiting for you since morning.**`,
      rules: [
        { formula: 'definite past time (yesterday, ago, last) + past simple', note: 'নির্দিষ্ট অতীতে present perfect নয়।' },
        { formula: 'if / when / unless / as soon as + present simple (not will)', note: 'শর্ত ও সময়ের clause-এ will নয়।' },
      ],
      examples: [
        ex('আমি ২০১০ সাল থেকে এখানে থাকি।', 'I have been living here since 2010.', 'since — perfect continuous — মনে রাখো।'),
        ex('বৃষ্টি হলে আমরা বাড়িতে থাকব।', 'If it rains, we will stay at home.', 'if-এর পরে will নয়।'),
        ex('সে এলে আমি তোমাকে ফোন করব।', 'I will call you when he comes.', 'when-এর পরে will নয়।'),
        ex('সে গতকাল যায়নি।', 'He did not go yesterday.', 'did-এর পরে V1।'),
        ex('সে বলল যে সে অসুস্থ।', 'He said that he was ill.', 'কালের ক্রম।'),
        ex('আমরা পৌঁছনোর আগেই ট্রেন ছেড়ে গিয়েছিল।', 'The train had left before we reached the station.', 'আগের কাজ — past perfect।'),
      ],
      translate: [
        { bn: 'আমি সকাল থেকে তোমার জন্য অপেক্ষা করছি।', en: 'I have been waiting for you since morning.', literal: 'I am waiting for you since morning.', note: 'since — perfect continuous — মনে রাখো।' },
        { bn: 'সে এলে আমি তোমাকে ফোন করব।', en: 'I will call you when he comes.', literal: 'I will call you when he will come.', note: 'when-এর পরে will নয়।' },
        { bn: 'সে গতকাল যায়নি।', en: 'He did not go yesterday.' },
        { bn: 'সে বলল যে সে অসুস্থ।', en: 'He said that he was ill.' },
      ],
      rightWrong: [
        { wrong: 'I am waiting for you since morning.', right: 'I have been waiting for you since morning.', why: 'since — perfect continuous — মনে রাখো।' },
        { wrong: 'If it will rain, the match will be cancelled.', right: 'If it rains, the match will be cancelled.', why: 'if-এর পরে will নয়।' },
        { wrong: 'He did not went to school.', right: 'He did not go to school.', why: 'did-এর পরে V1।' },
      ],
      mistakes: [
        { title: 'No sooner … when — ভুল ব্যবহার', body: '**No sooner … than, Hardly / Scarcely … when** — জোড়া বদলাবে না।' },
        { title: 'lest … not — ভুল ব্যবহার', body: 'lest-এর মধ্যেই "না" আছে — **lest you should fail** (lest you should not ✗)।' },
      ],
      realLife: 'চিঠিতে: **"I have been working here since 2019. I joined the office when I finished college. If I get the transfer, I will move to Siliguri."**',
      revision: [
        'yesterday, ago, last — past simple — মনে রাখো।',
        'since, for — present perfect (continuous) — মনে রাখো।',
        'if, when, unless, as soon as-এর পরে will নয়।',
        'did / modal-এর পরে V1; stative verb-এ -ing নয়।',
      ],
      items: [
        q('mcq', 1, 'errors.verb_tense', { prompt: { en: 'I ___ him two days ago.', bn: 'ago দেখো।' }, options: ['have met', 'met', 'have been meeting'], answer: 1, whyWrong: ['ago-র সঙ্গে present perfect নয়।', null, 'নয়।'] }, 'ago — past simple — এই নিয়ম।'),
        q('mcq', 1, 'errors.verb_tense', { prompt: { en: 'She can ___ very well.', bn: 'modal-এর পরে।' }, options: ['sings', 'sing', 'singing'], answer: 1, whyWrong: ['modal-এর পরে s নয়।', null, '-ing নয়।'] }, 'modal + V1 — এই নিয়ম।'),
        q('mcq', 2, 'errors.verb_tense', { prompt: { en: 'We ___ in this town since 2015.', bn: 'since দেখো।' }, options: ['live', 'are living', 'have been living'], answer: 2, whyWrong: ['since — perfect — মনে রাখো।', 'since — perfect — মনে রাখো।', null] }, 'since — perfect continuous — এই নিয়ম।'),
        q('mcq', 2, 'errors.verb_tense', { prompt: { en: 'If it ___ tomorrow, the match will be cancelled.', bn: 'if-এর পরে।' }, options: ['will rain', 'rains', 'rained'], answer: 1, whyWrong: ['if-এর পরে will নয়।', null, 'কালের মিল নেই।'] }, 'if + present simple — এই নিয়ম।'),
        q('mcq', 3, 'errors.verb_tense', { prompt: { en: 'No sooner had the bell rung ___ the students ran out.', bn: 'জোড়া মেলাও।' }, options: ['when', 'than', 'then'], answer: 1, whyWrong: ['when — hardly-র সঙ্গে।', null, 'then নয়।'] }, 'no sooner … than — এই নিয়ম।'),
        q('mcq', 3, 'errors.verb_tense', { prompt: { en: 'He said that he ___ tired.', bn: 'কালের ক্রম।' }, options: ['is', 'was', 'will be'], answer: 1, whyWrong: ['said — অতীত, তাই was।', null, 'would হত।'] }, 'কালের ক্রম।'),
        q('fill', 1, 'errors.verb_tense', { prompt: { en: 'He did not ___ the answer. (know / knew)', bn: 'did-এর পরে ঠিক রূপ লেখো।' }, accept: ['know'] }, 'did + V1 — এই নিয়ম।'),
        q('fill', 2, 'errors.verb_tense', { prompt: { en: 'I will phone you as soon as I ___ home. (reach / will reach)', bn: 'ঠিক রূপ লেখো।' }, accept: ['reach', 'get'] }, 'as soon as-এর পরে will নয়।'),
        q('error', 2, 'errors.verb_tense', { prompt: TAP, segments: ['My uncle', 'has visited us', 'last Sunday.'], wrong: 1, fix: 'visited us' }, 'last — past simple — এই নিয়ম।'),
        q('error', 3, 'errors.verb_tense', { prompt: TAP, segments: ['Hardly had we sat down', 'than the lights', 'went out.'], wrong: 1, fix: 'when the lights' }, 'hardly … when — এই নিয়ম।'),
        q('correct', 2, 'errors.verb_tense', { prompt: { en: 'I am knowing the answer.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I know the answer.'] }, 'stative verb — continuous নয়।'),
        q('translate', 2, 'errors.verb_tense', { prompt: { bn: 'আমি সকাল থেকে তোমার জন্য অপেক্ষা করছি।' }, accept: ['I have been waiting for you since morning.', 'I have been waiting for you since the morning.', 'I have been waiting for you since this morning.'] }, 'since — perfect continuous — এই নিয়ম।'),
        q('translate', 3, 'errors.verb_tense', { prompt: { bn: 'সে এলে আমি তোমাকে ফোন করব।' }, accept: ['I will call you when he comes.', 'I will phone you when he comes.', 'I will call you when she comes.', 'I will phone you when she comes.', 'When he comes, I will call you.', 'When she comes, I will call you.', 'I will call you if he comes.', 'I will call you when he arrives.', 'I will call you when she arrives.', 'When he arrives, I will call you.'] }, 'when-এর পরে will নয়।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Adjective and adverb errors', bn: 'বিশেষণ আর ক্রিয়াবিশেষণের ভুল' },
      minutes: 12,
      concepts: ['errors.adjective_adverb'],
      learn: '**১. ক্রিয়াকে বর্ণনা করতে বিশেষণ** (She sings sweet ✗ → sweetly); কিন্তু **look, feel, taste, smell, sound, seem** -এর পরে বিশেষণ (The rose smells sweet ✓)। **২. দ্বিগুণ তুলনা** (more better ✗)। **৩. superior, inferior, senior, junior, prefer-এর পরে to**, than নয়। **৪. তুলনার দুই দিক অসমান** (The climate of Darjeeling is better than Kolkata ✗ → than that of Kolkata)। **৫. few / a few, little / a little, much / many, less / fewer** গুলিয়ে ফেলা। **৬. very / much, too / very।**',
      why: 'বিশেষণ আর ক্রিয়াবিশেষণের ভুল error spotting-এ নিয়মিত আসে, আর কথ্য ইংরেজিতেও খুব বেশি শোনা যায়। "He is more cleverer", "senior than me", "very much tired" — এগুলো একটা একটা নিয়ম জানলেই সহজে ধরা যায়।',
      concept: `**বিশেষণ বনাম ক্রিয়াবিশেষণ**

| ✗ | ✓ | নিয়ম |
|---|---|---|
| She sings sweet. | She sings sweetly. | ক্রিয়ার বর্ণনা — adverb |
| The rose smells sweetly. | The rose smells sweet. | smell / look / feel + adjective |
| He drives careful. | He drives carefully. | adverb |

**তুলনার ভুল (L4-04)**

| ✗ | ✓ |
|---|---|
| more better | better |
| senior than me | senior to me |
| I prefer tea than coffee. | I prefer tea to coffee. |
| better than Kolkata (জলবায়ু) | better than that of Kolkata |
| He is the most cleverest. | He is the cleverest. |

**পরিমাণের শব্দ**

| গণনীয় | অগণনীয় |
|---|---|
| many, few, a few, fewer | much, little, a little, less |
| fewer students | less water |`,
      explain: `**few বনাম a few, little বনাম a little:**
- **few** = প্রায় নেই (নেতিবাচক): **Few** people came. (খুব কম, হতাশা)
- **a few** = কয়েকটা (ইতিবাচক): **A few** people came. (কিছু এসেছিল)
- **little** water = প্রায় নেই; **a little** water = একটু আছে।

**very বনাম much:**
- **very** + বিশেষণের মূল রূপ / present participle: very good, very interesting।
- **much** + তুলনা / past participle: much better, much surprised।
- **very much tired** ✗ → **very tired।**

**too বনাম very:**
- **too** = বেশি, নেতিবাচক: The tea is **too** hot to drink.
- **very** = খুব: The tea is **very** hot.
- "He is too good" — পরীক্ষায় **very good** লেখো।

**বিশেষণের ক্রম:** a **beautiful small old round red** box — মত → আকার → বয়স → আকৃতি → রং।

**elder / older, eldest / oldest:**
- **elder** — পরিবারে, than ছাড়া: my **elder** brother।
- **older** — than সহ: He is **older than** me.

কিছু বিশেষণ নিজেই চূড়ান্ত — **unique, perfect, ideal, complete** — এদের আগে more / most বা very বসে না। "most unique" পরীক্ষায় ভুল।

বিশেষণ আর ক্রিয়াবিশেষণ আলাদা করতে প্রশ্ন করো — শব্দটা কার বর্ণনা দিচ্ছে? যদি মানুষ বা জিনিসের অবস্থা বোঝায়, তবে বিশেষণ; যদি কাজটা কীভাবে হল তা বোঝায়, তবে ক্রিয়াবিশেষণ। He looks angry — তার চেহারার অবস্থা, তাই বিশেষণ। He looked angrily at me — তাকানোর ধরন, তাই ক্রিয়াবিশেষণ। একই ক্রিয়ায় দুটো অর্থ থাকতে পারে, তাই অর্থটা আগে বোঝো।

**মনে রাখার উপায়:** "ক্রিয়া কেমন — -ly; ইন্দ্রিয়ের ক্রিয়ার পরে বিশেষণ; -or শব্দে to।"

**পরীক্ষার ফাঁদ:** "He is senior than me by two years." → **He is senior to me by two years.**`,
      rules: [
        { formula: 'verb + adverb (sings sweetly) · look / smell / feel / taste + adjective (smells sweet)', note: 'কাজের বর্ণনা না অবস্থার বর্ণনা।' },
        { formula: 'superior / inferior / senior / junior / prefer + to · no double comparison', note: 'than নয়, more better নয়।' },
      ],
      examples: [
        ex('সে মিষ্টি সুরে গান গায়।', 'She sings sweetly.', 'ক্রিয়ার বর্ণনা — adverb।'),
        ex('গোলাপটার মিষ্টি গন্ধ।', 'The rose smells sweet.', 'smell + adjective — মনে রাখো।'),
        ex('সে আমার চেয়ে দু-বছরের সিনিয়র।', 'He is senior to me by two years.', 'senior to — মনে রাখো।'),
        ex('দার্জিলিঙের জলবায়ু কলকাতার চেয়ে ভালো।', 'The climate of Darjeeling is better than that of Kolkata.', 'তুলনার দুই দিক সমান।'),
        ex('খুব কম লোক এসেছিল।', 'Few people came.', 'few — প্রায় নেই।'),
        ex('চা এত গরম যে খাওয়া যাচ্ছে না।', 'The tea is too hot to drink.', 'too — নেতিবাচক।'),
      ],
      translate: [
        { bn: 'আমি কফির চেয়ে চা বেশি পছন্দ করি।', en: 'I prefer tea to coffee.', literal: 'I prefer tea than coffee.', note: 'prefer … to — মনে রাখো।' },
        { bn: 'সে আমার চেয়ে দু-বছরের সিনিয়র।', en: 'He is senior to me by two years.', note: 'senior to — মনে রাখো।' },
        { bn: 'গোলাপটার মিষ্টি গন্ধ।', en: 'The rose smells sweet.' },
        { bn: 'সে সাবধানে গাড়ি চালায়।', en: 'He drives carefully.' },
      ],
      rightWrong: [
        { wrong: 'This book is more better than that.', right: 'This book is better than that.', why: 'দ্বিগুণ তুলনা নয়।' },
        { wrong: 'She sings very sweet.', right: 'She sings very sweetly.', why: 'ক্রিয়ার বর্ণনা — adverb।' },
        { wrong: 'I am very much tired.', right: 'I am very tired.', why: 'very much tired নয়।' },
      ],
      mistakes: [
        { title: 'less students — ভুল ব্যবহার', body: 'গণনীয় নামপদে **fewer students;** অগণনীয়তে **less water।**' },
        { title: 'most unique — ভুল ব্যবহার', body: 'unique, perfect, ideal — **more / most বসে না।**' },
      ],
      realLife: 'রিভিউ লেখায়: **"The food tasted delicious and the staff behaved politely. The rooms were much better than those of the other hotel, though a few things were too costly."**',
      revision: [
        'ক্রিয়ার বর্ণনা — adverb; look / smell / taste-এর পরে adjective।',
        'more better নয়; senior / superior / prefer — to।',
        'তুলনায় that of / those of দিয়ে দুই দিক সমান করো।',
        'few / a few, little / a little; fewer গণনীয়, less অগণনীয়।',
      ],
      items: [
        q('mcq', 1, 'errors.adjective_adverb', { prompt: { en: 'He drives very ___.', bn: 'ক্রিয়ার বর্ণনা।' }, options: ['careful', 'carefully', 'care'], answer: 1, whyWrong: ['বিশেষণ নয়।', null, 'নামপদ নয়।'] }, 'adverb — এই নিয়ম।'),
        q('mcq', 1, 'errors.adjective_adverb', { prompt: { en: 'This book is ___ than that one.', bn: 'তুলনা।' }, options: ['more better', 'better', 'most better'], answer: 1, whyWrong: ['দ্বিগুণ তুলনা।', null, 'ভুল।'] }, 'better — এই নিয়ম।'),
        q('mcq', 2, 'errors.adjective_adverb', { prompt: { en: 'The flowers smell ___.', bn: 'smell-এর পরে।' }, options: ['sweetly', 'sweet', 'sweetness'], answer: 1, whyWrong: ['smell + adjective — মনে রাখো।', null, 'নামপদ নয়।'] }, 'smell + adjective — এই নিয়ম।'),
        q('mcq', 2, 'errors.adjective_adverb', { prompt: { en: 'She is junior ___ me in the office.', bn: 'junior-এর পরে।' }, options: ['than', 'to', 'from'], answer: 1, whyWrong: ['junior — to — মনে রাখো।', null, 'from নয়।'] }, 'junior to — এই নিয়ম।'),
        q('mcq', 3, 'errors.adjective_adverb', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The population of Kolkata is larger than Delhi.', 'The population of Kolkata is larger than that of Delhi.', 'The population of Kolkata is larger than those of Delhi.'], answer: 1, whyWrong: ['জনসংখ্যার সঙ্গে শহরের তুলনা।', null, 'population — একবচন, তাই that।'] }, 'that of — সমান তুলনা।'),
        q('mcq', 3, 'errors.adjective_adverb', { prompt: { en: 'There were ___ students in the class than yesterday.', bn: 'গণনীয় নামপদ।' }, options: ['less', 'fewer', 'little'], answer: 1, whyWrong: ['less — অগণনীয়।', null, 'little — অগণনীয়।'] }, 'fewer + গণনীয়।'),
        q('fill', 1, 'errors.adjective_adverb', { prompt: { en: 'I prefer walking ___ running. (than / to)', bn: 'ঠিক শব্দ লেখো।' }, accept: ['to'] }, 'prefer … to — এই নিয়ম।'),
        q('fill', 2, 'errors.adjective_adverb', { prompt: { en: 'There is ___ water in the jug, so we can make some tea. (little / a little)', bn: '"একটু আছে"' }, accept: ['a little'] }, 'a little — একটু আছে।'),
        q('error', 2, 'errors.adjective_adverb', { prompt: TAP, segments: ['My brother is', 'senior than me', 'by three years.'], wrong: 1, fix: 'senior to me' }, 'senior to — এই নিয়ম।'),
        q('error', 3, 'errors.adjective_adverb', { prompt: TAP, segments: ['The roads of this town', 'are wider than', 'the other town.'], wrong: 2, fix: 'those of the other town' }, 'those of — সমান তুলনা।'),
        q('correct', 2, 'errors.adjective_adverb', { prompt: { en: 'I am very much tired today.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I am very tired today.', 'I am so tired today.'] }, 'very tired — এই নিয়ম।'),
        q('translate', 2, 'errors.adjective_adverb', { prompt: { bn: 'সে সাবধানে গাড়ি চালায়।' }, accept: ['He drives carefully.', 'She drives carefully.', 'He drives the car carefully.', 'She drives the car carefully.'] }, 'adverb — এই নিয়ম।'),
        q('translate', 3, 'errors.adjective_adverb', { prompt: { bn: 'আমি কফির চেয়ে চা বেশি পছন্দ করি।' }, accept: ['I prefer tea to coffee.', 'I like tea more than coffee.', 'I like tea better than coffee.'] }, 'prefer … to — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Article and preposition errors', bn: 'article আর preposition-এর ভুল' },
      minutes: 12,
      concepts: ['errors.article_preposition'],
      learn: '**article-এর ভুল:** উচ্চারণ দেখে a / an (**an hour, a university, an MLA, a European**); অনন্য জিনিস, নদী, সাগর, পর্বতমালা, বইয়ের নামে **the**; ভাষা, খাবারের বেলা, খেলা, রোগের নামে সাধারণত **article নয়** (play **the** football ✗); **go to school / to the school** — উদ্দেশ্য বনাম জায়গা। **preposition-এর ভুল (L4-10):** discuss about, reach at, married with, suffer with, senior than; আর **সময়ের preposition** — **in** the morning, **on** Monday, **at** night, **since / for**।',
      why: 'a / an / the আর preposition — ইংরেজির সবচেয়ে ছোট শব্দ, অথচ ভুল সবচেয়ে বেশি। বাংলায় article নেই, তাই বাঙালি শিক্ষার্থীরা হয় article বাদ দেয়, নয়তো যেখানে দরকার নেই সেখানে বসায়। পরীক্ষায় প্রায় প্রতিটা error spotting সেটে এর অন্তত একটা থাকে।',
      concept: `**article-এর ভুল**

| ✗ | ✓ | নিয়ম |
|---|---|---|
| a hour | an hour | h উচ্চারিত নয় |
| an university | a university | "ইউ" ধ্বনি — a |
| an one-way road | a one-way road | "ওয়" ধ্বনি — a |
| a MLA | an MLA | "এম" — স্বরধ্বনি |
| Ganga is a holy river. | The Ganga is a holy river. | নদীর নামে the |
| He plays the cricket. | He plays cricket. | খেলায় article নয় |
| She is suffering from the fever. | She is suffering from fever. | রোগে সাধারণত নয় |
| He knows the English. | He knows English. | ভাষায় নয় |

**go to school বনাম go to the school**
- He goes **to school**. (পড়তে — উদ্দেশ্য)
- His father went **to the school** to meet the teacher. (জায়গা হিসেবে)
- একই নিয়ম: hospital, church, prison, bed, college।

**preposition-এর ভুল**
| ✗ | ✓ |
|---|---|
| discuss about | discuss |
| on the morning | in the morning |
| in Monday | on Monday |
| since two hours | for two hours |`,
      explain: `**the — অনন্য আর নির্দিষ্ট:**
- **the** sun, **the** moon, **the** earth, **the** sky।
- **the** Himalayas, **the** Bay of Bengal, **the** Ramayana, **the** Statesman।
- superlative-এর আগে: **the** best, **the** tallest।
- ordinal-এর আগে: **the** first, **the** second।

**the নয়:**
- শহর, দেশ (একক নাম): Kolkata, India — কিন্তু **the** USA, **the** UK।
- খাবার: have breakfast / lunch / dinner।
- দিন, মাস: on Monday, in May।

**the + বিশেষণ = দল:** **the** poor, **the** rich, **the** blind।

**a / an — ধ্বনি, অক্ষর নয়:**
| a | an |
|---|---|
| a useful book ("ইউ") | an umbrella ("আ") |
| a one-rupee coin ("ওয়") | an honest man (h নীরব) |
| a hotel (h উচ্চারিত) | an hour, an heir |

**সময়ের preposition:**
- **at** — ঘড়ির সময়, রাত: at 5 o'clock, at night।
- **on** — দিন, তারিখ: on Monday, on 15 August।
- **in** — মাস, বছর, ঋতু, দিনের অংশ: in May, in 2020, in the morning।

article-এর ভুল কমানোর সেরা উপায় হলো জোরে পড়া — শব্দটা উচ্চারণ করলেই বোঝা যায় শুরুটা স্বরধ্বনি না ব্যঞ্জনধ্বনি। চোখ দিয়ে অক্ষর দেখে a / an বাছলে ফাঁদে পড়ার সম্ভাবনা বেশি।

**মনে রাখার উপায়:** "a / an — কান দিয়ে বাছো; নদী, সাগর, পাহাড়ের সারি — the; খেলা, ভাষা, রোগ — কিছু নয়।"

**পরীক্ষার ফাঁদ:** "He is an university professor." → **He is a university professor.**`,
      rules: [
        { formula: 'a / an by sound: an hour, a university, an MLA', note: 'অক্ষর নয়, উচ্চারণ।' },
        { formula: 'the + river / sea / mountain range / unique thing · no article + game / language / meal', note: 'কোথায় the, কোথায় নয়।' },
      ],
      examples: [
        ex('আমি এক ঘণ্টা অপেক্ষা করেছি।', 'I waited for an hour.', 'h নীরব — an।'),
        ex('তিনি একজন বিশ্ববিদ্যালয়ের অধ্যাপক।', 'He is a university professor.', '"ইউ" ধ্বনি — a।'),
        ex('গঙ্গা একটা পবিত্র নদী।', 'The Ganga is a holy river.', 'নদীর নামে the।'),
        ex('সে ক্রিকেট খেলে।', 'He plays cricket.', 'খেলায় article নয়।'),
        ex('তার বাবা শিক্ষকের সঙ্গে দেখা করতে স্কুলে গেলেন।', 'His father went to the school to meet the teacher.', 'জায়গা হিসেবে — the school।'),
        ex('আমরা সকালে হাঁটি।', 'We walk in the morning.', 'দিনের অংশ — in।'),
      ],
      translate: [
        { bn: 'তিনি একজন বিশ্ববিদ্যালয়ের অধ্যাপক।', en: 'He is a university professor.', literal: 'He is an university professor.', note: '"ইউ" ধ্বনি — a।' },
        { bn: 'সে দু-ঘণ্টা ধরে পড়ছে।', en: 'He has been studying for two hours.', literal: 'He is studying since two hours.', note: 'সময়ের দৈর্ঘ্য — for।' },
        { bn: 'গঙ্গা একটা পবিত্র নদী।', en: 'The Ganga is a holy river.' },
        { bn: 'সে ক্রিকেট খেলে।', en: 'He plays cricket.' },
      ],
      rightWrong: [
        { wrong: 'He is an university professor.', right: 'He is a university professor.', why: '"ইউ" ধ্বনি — a।' },
        { wrong: 'He plays the football every day.', right: 'He plays football every day.', why: 'খেলায় article নয়।' },
        { wrong: 'We will meet in Monday.', right: 'We will meet on Monday.', why: 'দিনের আগে on।' },
      ],
      mistakes: [
        { title: 'the Kolkata / the India — ভুল ব্যবহার', body: 'একক শহর বা দেশের নামে the নয় — কিন্তু **the USA, the Netherlands।**' },
        { title: 'since + সময়ের দৈর্ঘ্য', body: '**since two hours** ✗ — দৈর্ঘ্যে **for two hours,** শুরুতে **since 2 o\'clock।**' },
      ],
      realLife: 'ভ্রমণের বর্ণনায়: **"We reached Haridwar in the evening and walked along the Ganga for an hour. On Sunday we saw the Himalayas from a hotel window. It was a unique experience."**',
      revision: [
        'a / an — উচ্চারণ দেখে।',
        'নদী, সাগর, পর্বতমালা, অনন্য জিনিস, superlative — the।',
        'খেলা, ভাষা, খাবারের বেলা, রোগ — সাধারণত article নয়।',
        'at — সময়; on — দিন; in — মাস, বছর, দিনের অংশ।',
      ],
      items: [
        q('mcq', 1, 'errors.article_preposition', { prompt: { en: 'He is ___ university professor.', bn: 'উচ্চারণ দেখো।' }, options: ['an', 'a', 'the'], answer: 1, whyWrong: ['"ইউ" ধ্বনি — a।', null, 'নির্দিষ্ট নয়।'] }, '"ইউ" ধ্বনি — a।'),
        q('mcq', 1, 'errors.article_preposition', { prompt: { en: 'He plays ___ every evening.', bn: 'খেলার নাম।' }, options: ['the football', 'football', 'a football'], answer: 1, whyWrong: ['খেলায় article নয়।', null, 'বল নয়, খেলা।'] }, 'খেলায় article নয়।'),
        q('mcq', 2, 'errors.article_preposition', { prompt: { en: '___ Brahmaputra flows through Assam.', bn: 'নদীর নাম।' }, options: ['A', 'The', 'An'], answer: 1, whyWrong: ['নির্দিষ্ট নদী।', null, 'নির্দিষ্ট নদী।'] }, 'নদী — the।'),
        q('mcq', 2, 'errors.article_preposition', { prompt: { en: 'He is ___ MLA from our district.', bn: 'উচ্চারণ দেখো।' }, options: ['a', 'an', 'the'], answer: 1, whyWrong: ['"এম" — স্বরধ্বনি।', null, 'অনেক MLA-র একজন।'] }, '"এম" — an।'),
        q('mcq', 3, 'errors.article_preposition', { prompt: { en: 'My mother went ___ to see my teacher.', bn: 'জায়গা হিসেবে।' }, options: ['to school', 'to the school', 'in school'], answer: 1, whyWrong: ['to school — পড়তে যাওয়া।', null, 'in নয়।'] }, 'জায়গা — the school।'),
        q('mcq', 3, 'errors.article_preposition', { prompt: { en: 'He has been ill ___ three days.', bn: 'সময়ের দৈর্ঘ্য।' }, options: ['since', 'for', 'from'], answer: 1, whyWrong: ['since — শুরুর সময়।', null, 'from নয়।'] }, 'দৈর্ঘ্য — for।'),
        q('fill', 1, 'errors.article_preposition', { prompt: { en: 'I waited for ___ hour.', bn: 'ঠিক article লেখো।' }, accept: ['an'] }, 'h নীরব — an।'),
        q('fill', 2, 'errors.article_preposition', { prompt: { en: 'The shop opens ___ Sunday too.', bn: 'ঠিক preposition লেখো।' }, accept: ['on'] }, 'দিন — on।'),
        q('error', 2, 'errors.article_preposition', { prompt: TAP, segments: ['She speaks', 'the Hindi', 'quite fluently.'], wrong: 1, fix: 'Hindi' }, 'ভাষায় article নয়।'),
        q('error', 3, 'errors.article_preposition', { prompt: TAP, segments: ['We bought', 'an one-way ticket', 'to Puri.'], wrong: 1, fix: 'a one-way ticket' }, '"ওয়" ধ্বনি — a।'),
        q('correct', 2, 'errors.article_preposition', { prompt: { en: 'We will meet in Monday.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['We will meet on Monday.'] }, 'দিন — on।'),
        q('translate', 2, 'errors.article_preposition', { prompt: { bn: 'গঙ্গা একটা পবিত্র নদী।' }, accept: ['The Ganga is a holy river.', 'The Ganges is a holy river.', 'The Ganga is a sacred river.', 'The Ganges is a sacred river.'] }, 'নদী — the।'),
        q('translate', 3, 'errors.article_preposition', { prompt: { bn: 'সে দু-ঘণ্টা ধরে পড়ছে।' }, accept: ['He has been studying for two hours.', 'She has been studying for two hours.', 'He has been reading for two hours.', 'She has been reading for two hours.'] }, 'দৈর্ঘ্য — for।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: 'Conjunctions, parallel structure and redundancy', bn: 'সংযোজক, সমান্তরাল গঠন আর বাড়তি শব্দ' },
      minutes: 14,
      concepts: ['errors.conjunction_parallel'],
      learn: '**সংযোজকের জোড়া** বদলায় না: **though … yet** (but নয়), **both … and**, **either … or**, **neither … nor**, **not only … but also**, **no sooner … than**, **such … as / that**, **so … that**। **সমান্তরাল গঠন:** জোড়া অংশগুলো একই রূপে — **He likes reading, writing and swimming.** (to swim ✗)। **not only / either-এর জায়গা** — দুই দিকের শব্দ একই ধরনের হতে হবে। **বাড়তি শব্দ:** return back, repeat again, the reason is because, cousin brother, each and every one of, at about।',
      why: 'Sentence improvement আর error spotting-এ এই তিনটে ভুল এখন খুব বেশি আসে, কারণ এগুলো দেখায় ছাত্রছাত্রী বাক্যের গঠন বোঝে কিনা। প্রবন্ধ আর চিঠির লেখায়ও সমান্তরাল গঠন আর অপ্রয়োজনীয় শব্দ বাদ দেওয়া ভালো লেখার মূল চিহ্ন।',
      concept: `**সংযোজকের জোড়া**

| ✗ | ✓ |
|---|---|
| Though he is rich, but he is unhappy. | Though he is rich, (yet) he is unhappy. |
| Both Rina as well as Mina came. | Both Rina and Mina came. |
| Neither he or his friend came. | Neither he nor his friend came. |
| Not only he is clever but also hard-working. | He is not only clever but also hard-working. |
| Unless you do not work, you will fail. | Unless you work, you will fail. |
| He is so weak that he cannot to walk. | He is so weak that he cannot walk. |

**সমান্তরাল গঠন**

| ✗ | ✓ |
|---|---|
| He likes reading, writing and to swim. | He likes reading, writing and swimming. |
| She is beautiful, intelligent and has talent. | She is beautiful, intelligent and talented. |
| He either goes by bus or train. | He goes either by bus or by train. |

**বাড়তি শব্দ (redundancy)**

| ✗ | ✓ |
|---|---|
| return back | return |
| repeat again | repeat |
| The reason is because … | The reason is that … |
| each and every | each / every |
| at about 5 o'clock | at 5 o'clock / about 5 o'clock |`,
      explain: `**unless আর lest — নিজেরাই নেতিবাচক:**
- **unless** = if not: Unless you hurry, you will miss the bus. (unless … not ✗)
- **lest** = যাতে না: Walk carefully lest you should fall. (lest … not ✗)

**not only … but also — একই ধরনের শব্দের আগে বসাও:**
- ✗ Not only **he** is clever but also hard-working.
- ✓ He is not only **clever** but also **hard-working**. (দুটোই বিশেষণ)

**either … or / both … and — জায়গা ঠিক রাখো:**
- ✗ He **either** goes by bus or train.
- ✓ He goes **either by bus or by train**.

**আরও বাড়তি শব্দ:**
| ✗ | ✓ |
|---|---|
| free gift | gift |
| final conclusion | conclusion |
| past history | history |
| revert back | revert |
| ascend up / descend down | ascend / descend |
| He is senior than me | He is senior to me |

**why / because — একসঙ্গে নয়:** The reason **why** he failed **is that** he did not study. (is because ✗ পরীক্ষায়)

**scarcely / hardly — নিজেই নেতিবাচক:** I can **hardly** see. (can't hardly ✗)

লেখার পরে নিজের বাক্য পড়ে দেখো — একই কথা দু-বার বলেছ কিনা, আর তালিকার সব অংশ একই রূপে আছে কিনা। পরীক্ষার sentence improvement প্রশ্নে সবচেয়ে ছোট আর পরিষ্কার উত্তরটাই সাধারণত ঠিক হয়।

সমান্তরাল গঠন যাচাই করার সহজ উপায় হলো তালিকার প্রতিটা অংশকে আলাদা করে প্রথম শব্দের সঙ্গে জুড়ে পড়া — He likes reading, He likes writing, He likes swimming। কোনো একটা জোড়া অদ্ভুত শোনালে বুঝবে সেখানে রূপের মিল নেই।

**মনে রাখার উপায়:** "জোড়া জোড়াই থাকে; তালিকার সব অংশ একই চেহারায়; একই কথা দু-বার নয়।"

**পরীক্ষার ফাঁদ:** "Unless you do not work hard, you will not pass." → **Unless you work hard, you will not pass.**`,
      rules: [
        { formula: 'though … yet · both … and · neither … nor · not only … but also · no sooner … than', note: 'সংযোজকের জোড়া স্থির।' },
        { formula: 'parallel: reading, writing and swimming · no redundancy: return, repeat', note: 'সমান রূপ, বাড়তি শব্দ নয়।' },
      ],
      examples: [
        ex('ধনী হলেও সে অসুখী।', 'Though he is rich, he is unhappy.', 'though-এর সঙ্গে but নয়।'),
        ex('রিনা আর মিনা দুজনেই এসেছিল।', 'Both Rina and Mina came.', 'both … and — মনে রাখো।'),
        ex('সে শুধু বুদ্ধিমান নয়, পরিশ্রমীও।', 'He is not only clever but also hard-working.', 'দুই দিকে বিশেষণ।'),
        ex('সে পড়তে, লিখতে আর সাঁতার কাটতে ভালোবাসে।', 'He likes reading, writing and swimming.', 'সমান্তরাল -ing।'),
        ex('পরিশ্রম না করলে তুমি ফেল করবে।', 'Unless you work hard, you will fail.', 'unless … not নয়।'),
        ex('সে গ্রামে ফিরে গেল।', 'He returned to his village.', 'back বাড়তি।'),
      ],
      translate: [
        { bn: 'পরিশ্রম না করলে তুমি ফেল করবে।', en: 'Unless you work hard, you will fail.', literal: 'Unless you do not work hard, you will fail.', note: 'unless-এর মধ্যেই "না"।' },
        { bn: 'সে শুধু বুদ্ধিমান নয়, পরিশ্রমীও।', en: 'He is not only clever but also hard-working.', note: 'দুই দিকে একই ধরনের শব্দ।' },
        { bn: 'রিনা আর মিনা দুজনেই এসেছিল।', en: 'Both Rina and Mina came.' },
        { bn: 'সে পড়তে, লিখতে আর সাঁতার কাটতে ভালোবাসে।', en: 'He likes reading, writing and swimming.' },
      ],
      rightWrong: [
        { wrong: 'Unless you do not hurry, you will miss the bus.', right: 'Unless you hurry, you will miss the bus.', why: 'unless … not নয়।' },
        { wrong: 'He likes reading, writing and to swim.', right: 'He likes reading, writing and swimming.', why: 'সমান্তরাল রূপ।' },
        { wrong: 'Please repeat it again.', right: 'Please repeat it.', why: 'again বাড়তি।' },
      ],
      mistakes: [
        { title: 'both … as well as — ভুল ব্যবহার', body: '**both**-এর জোড়া সবসময় **and** — both … as well as ✗।' },
        { title: 'the reason is because — ভুল ব্যবহার', body: 'পরীক্ষায় **The reason is that …** — because বাড়তি।' },
      ],
      realLife: 'আবেদনপত্রে: **"I am not only experienced but also willing to learn. I enjoy reading, writing and teaching. Unless I hear from you, I will call next week."**',
      revision: [
        'though … yet; both … and; neither … nor; no sooner … than — মনে রাখো।',
        'unless আর lest-এর সঙ্গে not নয়।',
        'তালিকার সব অংশ একই রূপে; not only / either-এর দুই দিকে একই ধরনের শব্দ।',
        'return back, repeat again, the reason is because — বাড়তি।',
      ],
      items: [
        q('mcq', 1, 'errors.conjunction_parallel', { prompt: { en: 'Both Rina ___ Mina came to the party.', bn: 'both-এর জোড়া।' }, options: ['as well as', 'and', 'or'], answer: 1, whyWrong: ['both — and — মনে রাখো।', null, 'both — and — মনে রাখো।'] }, 'both … and — এই নিয়ম।'),
        q('mcq', 1, 'errors.conjunction_parallel', { prompt: { en: 'Neither the shop ___ the bank was open.', bn: 'neither-এর জোড়া।' }, options: ['or', 'nor', 'and'], answer: 1, whyWrong: ['neither — nor — মনে রাখো।', null, 'neither — nor — মনে রাখো।'] }, 'neither … nor — এই নিয়ম।'),
        q('mcq', 2, 'errors.conjunction_parallel', { prompt: { en: 'She enjoys singing, dancing and ___.', bn: 'সমান্তরাল রূপ।' }, options: ['to paint', 'painting', 'paints'], answer: 1, whyWrong: ['বাকিগুলো -ing।', null, 'বাকিগুলো -ing।'] }, 'সমান্তরাল -ing।'),
        q('mcq', 2, 'errors.conjunction_parallel', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Unless you study, you will not pass.', 'Unless you do not study, you will not pass.', 'Unless you will study, you will pass.'], answer: 0, whyWrong: [null, 'unless … not নয়।', 'unless-এর পরে will নয়।'] }, 'unless = if not — এই নিয়ম।'),
        q('mcq', 3, 'errors.conjunction_parallel', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Not only she is beautiful but also intelligent.', 'She is not only beautiful but also intelligent.', 'She not only is beautiful but intelligent also.'], answer: 1, whyWrong: ['দুই দিকে একই ধরনের শব্দ নেই।', null, 'জায়গা ভুল।'] }, 'not only + বিশেষণ, but also + বিশেষণ।'),
        q('mcq', 3, 'errors.conjunction_parallel', { prompt: { bn: 'কোন বাক্যে বাড়তি শব্দ নেই?' }, options: ['The reason is because he was ill.', 'The reason is that he was ill.', 'The reason why is because he was ill.'], answer: 1, whyWrong: ['because বাড়তি।', null, 'why … because — বাড়তি।'] }, 'the reason is that — এই নিয়ম।'),
        q('fill', 1, 'errors.conjunction_parallel', { prompt: { en: 'Though he worked hard, ___ he failed. (but / yet)', bn: 'though-এর জোড়া লেখো।' }, accept: ['yet'] }, 'though … yet — এই নিয়ম।'),
        q('fill', 2, 'errors.conjunction_parallel', { prompt: { en: 'Walk carefully lest you ___ fall. (should / should not)', bn: 'lest-এর পরে লেখো।' }, accept: ['should'] }, 'lest … should — এই নিয়ম।'),
        q('error', 2, 'errors.conjunction_parallel', { prompt: TAP, segments: ['The children', 'returned back', 'from the zoo at noon.'], wrong: 1, fix: 'returned' }, 'back বাড়তি।'),
        q('error', 3, 'errors.conjunction_parallel', { prompt: TAP, segments: ['He either travels', 'by bus or train', 'to reach the office.'], wrong: 0, fix: 'He travels either' }, 'either-এর জায়গা।'),
        q('correct', 2, 'errors.conjunction_parallel', { prompt: { en: 'Though she was ill, but she came to work.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Though she was ill, she came to work.', 'Although she was ill, she came to work.', 'Though she was ill, yet she came to work.', 'She was ill, but she came to work.'] }, 'though-এর সঙ্গে but নয়।'),
        q('translate', 2, 'errors.conjunction_parallel', { prompt: { bn: 'সে শুধু বুদ্ধিমান নয়, পরিশ্রমীও।' }, accept: ['He is not only clever but also hard-working.', 'She is not only clever but also hard-working.', 'He is not only intelligent but also hard-working.', 'She is not only intelligent but also hard-working.', 'He is not only clever but also hardworking.', 'She is not only clever but also hardworking.', 'He is not only intelligent but also hardworking.', 'She is not only intelligent but also hardworking.', 'He is not only clever but also diligent.', 'He is not only intelligent but also diligent.'] }, 'not only … but also — এই নিয়ম।'),
        q('translate', 3, 'errors.conjunction_parallel', { prompt: { bn: 'পরিশ্রম না করলে তুমি ফেল করবে।' }, accept: ['Unless you work hard, you will fail.', 'If you do not work hard, you will fail.', 'You will fail unless you work hard.', 'You will fail if you do not work hard.'] }, 'unless = if not — এই নিয়ম।'),
      ],
    }),
  ],
};
