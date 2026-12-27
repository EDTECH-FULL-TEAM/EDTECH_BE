'use strict';

/**
 * L3-19 Bengali-to-English Translation Patterns. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the Bengali patterns that do not translate word for word: "আমার ভালো লাগে / জ্বর হয়েছে / মনে আছে"
 * (the experiencer becomes the subject), "আমাকে যেতে হবে" (have to / must / need to), "…মনে হয়"
 * (seem / look / I think), "চলছে / হয়ে আসছে / ধরে" (continuous forms, getting + adjective, for / since), and
 * passive-feeling Bengali ("বলা হয়", "ধূমপান নিষেধ") with a literal-vs-natural check. Grammar details live in
 * L3-09 (have to), L3-12 (must/should), L2-03/L2-05 (continuous), L4-01 (voice).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-19-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-19',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'যে বাংলা ছাঁচগুলো শব্দে শব্দে অনুবাদ করলে ভুল হয়: "আমার ভালো লাগে" → I like, "আমাকে যেতে হবে" → I have to go, "মনে হয়" → seem / I think, "চলছে / হয়ে আসছে / ধরে" → continuous, getting, for / since, আর "বলা হয়" জাতীয় বাক্য — আক্ষরিক নয়, স্বাভাবিক ইংরেজি।',
    en: 'Bengali patterns that break word-for-word translation: I like, I have to, seem / I think, continuous forms, and passive-feeling sentences.',
  },
  prerequisites: ['L3-09', 'L3-12', 'L3-18'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: '"To me" sentences: I like, I have a fever, I remember', bn: '"আমার ভালো লাগে" — আমিই কর্তা' },
      minutes: 12,
      concepts: ['bnpat.experiencer'],
      learn: 'বাংলায় অনেক বাক্যে অনুভূতি বা অবস্থা যার, সে থাকে **"আমার / আমাকে / তোমার"** রূপে: **আমার** ভালো লাগে, **আমার** জ্বর হয়েছে, **আমার** মনে আছে, **আমার** খিদে পেয়েছে। ইংরেজিতে সেই মানুষটাই হয় **কর্তা (subject)**: **I** like it. **I** have a fever. **I** remember. **I** am hungry. "To me good feels" বা "My fever has happened" — এমন আক্ষরিক বাক্য ইংরেজিতে চলে না।',
      why: 'অনুবাদের প্রশ্নে এই ছাঁচ সবচেয়ে বেশি ভুল হয়, কারণ বাংলার "আমার" দেখে ছাত্রছাত্রীরা my বা to me দিয়ে শুরু করে। "আমার মাথা ব্যথা করছে" → "My head is paining" — ভারতীয় ইংরেজিতে শোনা যায়, কিন্তু মানক ইংরেজি হলো **I have a headache**। চাকরির পরীক্ষা, চিঠি, কথোপকথন — সবখানে এগুলো লাগে।',
      concept: `**বাংলায় "আমার", ইংরেজিতে "I"**

| বাংলা | ✗ আক্ষরিক | ✓ স্বাভাবিক |
|---|---|---|
| আমার ভালো লাগে। | To me it feels good. | **I like** it. |
| আমার জ্বর হয়েছে। | My fever has happened. | **I have** a fever. |
| আমার মনে আছে। | In my mind it is. | **I remember.** |
| আমার খিদে পেয়েছে। | My hunger has come. | **I am** hungry. |
| আমার ঘুম পাচ্ছে। | My sleep is coming. | **I feel** sleepy. |
| আমার মাথা ব্যথা করছে। | My head is paining. | **I have** a headache. |
| আমার তাড়া আছে। | My hurry is there. | **I am** in a hurry. |`,
      explain: `**তিনটে মূল ছাঁচ:**
| বাংলার ধরন | ইংরেজি | উদাহরণ |
|---|---|---|
| ভালো লাগা / পছন্দ | I like / I love / I enjoy | আমার গান ভালো লাগে → **I like** music. |
| অসুখ / শরীর | I have + অসুখ | আমার সর্দি হয়েছে → **I have** a cold. |
| অনুভূতি | I am / I feel + বিশেষণ | আমার ভয় করছে → **I am** afraid. / **I feel** scared. |

**মনে পড়া / ভুলে যাওয়া:**
- আমার মনে আছে → **I remember**.
- আমার মনে পড়ছে না → **I can't remember**.
- আমার মনে পড়ল → **I remembered**.

**"আমার … আছে" (মালিকানা) — L3-13:** আমার একটা সাইকেল আছে → **I have** a bicycle. (There is my bicycle ✗)

**ভালো লাগা — like-এর পরে কী?**
- আমার পড়তে ভালো লাগে → I like **reading** / I like **to read**.
- তোমার কেমন লাগল? → **How did you like** it? / **Did you like** it?

**কর্তা he / she হলে s:** ওর মিষ্টি ভালো লাগে → **She likes** sweets.

**"আমার মনে হয়" এই ছাঁচে পড়ে না — সেটা পরের অংশে (I think / seem)।**

এই অংশের বাক্যগুলো রোজকার কথায় এত বেশি লাগে যে কয়েকটা মুখস্থ করে নেওয়াই ভালো — বিশেষ করে শরীর খারাপের বাক্যগুলো, যেগুলো ছুটির দরখাস্তে লাগে।

**মনে রাখার উপায়:** বাংলায় "আমার / আমাকে" দেখলে নিজেকে জিজ্ঞেস করো — অনুভূতিটা কার? তাকেই ইংরেজি বাক্যের শুরুতে কর্তা বানাও।

**পরীক্ষার ফাঁদ:** "আমার পেট ব্যথা করছে" → "My stomach is paining" ✗ → **I have a stomach ache.** / **My stomach hurts.**`,
      rules: [
        { formula: 'আমার ভালো লাগে → I like · আমার জ্বর → I have a fever', note: 'অনুভূতি যার, ইংরেজিতে সে-ই কর্তা।' },
        { formula: 'আমার খিদে / ভয় / ঘুম → I am hungry / afraid · I feel sleepy', note: 'অনুভূতিতে I am / I feel + বিশেষণ।' },
      ],
      examples: [
        ex('আমার গান ভালো লাগে।', 'I like music.', 'আমার → I।'),
        ex('আমার জ্বর হয়েছে।', 'I have a fever.', 'অসুখে have।'),
        ex('আমার খিদে পেয়েছে।', 'I am hungry.', 'অনুভূতিতে am।'),
        ex('আমার মাথা ব্যথা করছে।', 'I have a headache.', 'paining নয়।'),
        ex('আমার ওর নাম মনে নেই।', 'I don\'t remember his name.', 'মনে নেই → don\'t remember।'),
        ex('ওর মিষ্টি ভালো লাগে।', 'She likes sweets.', 'she হলে likes।'),
      ],
      translate: [
        { bn: 'আমার মাথা ব্যথা করছে।', en: 'I have a headache.', literal: 'My head is paining.', note: 'অসুখ — I have।' },
        { bn: 'আমার খিদে পেয়েছে।', en: 'I am hungry.', literal: 'My hunger has come.', note: 'অনুভূতি — I am।' },
        { bn: 'আমার পড়তে ভালো লাগে।', en: 'I like reading.', note: 'like-এর পরে -ing বা to + V1।' },
        { bn: 'আমার ঘুম পাচ্ছে।', en: 'I feel sleepy.' },
      ],
      rightWrong: [
        { wrong: 'My head is paining.', right: 'I have a headache.', why: 'অসুখে I have।' },
        { wrong: 'To me music is liked.', right: 'I like music.', why: 'আমার ভালো লাগে → I like।' },
        { wrong: 'My hunger has come.', right: 'I am hungry.', why: 'খিদে — I am hungry।' },
      ],
      mistakes: [
        { title: '"আমার" দেখে my দিয়ে শুরু', body: '**My fever has come.** ভুল — জ্বর যার, সে কর্তা: **I have a fever।**' },
        { title: 'ভয় পাওয়া', body: '**To me fear is coming.** ভুল — **I am afraid।** বা **I feel scared।**' },
      ],
      realLife: 'ছুটির দরখাস্তে: **"I have had a high fever since Monday, and I have a bad headache. I am not able to attend school."**',
      revision: [
        'আমার ভালো লাগে → I like।',
        'অসুখে → I have a fever / a cold / a headache।',
        'খিদে, ভয়, ঘুম → I am hungry / afraid, I feel sleepy।',
        'আমার মনে আছে → I remember।',
      ],
      items: [
        q('mcq', 1, 'bnpat.experiencer', { prompt: { bn: '"আমার গান ভালো লাগে।" — কোনটি?' }, options: ['To me music is good.', 'I like music.', 'My music likes.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থহীন।'] }, 'আমার ভালো লাগে → I like।'),
        q('mcq', 1, 'bnpat.experiencer', { prompt: { bn: '"আমার জ্বর হয়েছে।" — কোনটি?' }, options: ['My fever has happened.', 'I have a fever.', 'Fever is mine.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অস্বাভাবিক।'] }, 'অসুখে I have।'),
        q('mcq', 2, 'bnpat.experiencer', { prompt: { bn: '"আমার খিদে পেয়েছে।" — কোনটি?' }, options: ['I am hungry.', 'My hunger has come.', 'I have hungry.'], answer: 0, whyWrong: [null, 'আক্ষরিক।', 'hungry বিশেষণ — am লাগে।'] }, 'অনুভূতিতে I am।'),
        q('mcq', 2, 'bnpat.experiencer', { prompt: { bn: '"আমার মাথা ব্যথা করছে।" — মানক ইংরেজি কোনটি?' }, options: ['My head is paining.', 'I have a headache.', 'I am headache.'], answer: 1, whyWrong: ['paining মানক নয়।', null, 'am-এর পরে নামপদ চলে না।'] }, 'I have a headache — এই নিয়ম।'),
        q('mcq', 3, 'bnpat.experiencer', { prompt: { bn: '"ওর মনে আছে।" — কোনটি?' }, options: ['In her mind it is.', 'She remember.', 'She remembers.'], answer: 2, whyWrong: ['আক্ষরিক।', 'she — s লাগে।', null] }, 'মনে আছে → remembers।'),
        q('mcq', 3, 'bnpat.experiencer', { prompt: { bn: '"তোমার সিনেমাটা কেমন লাগল?" — স্বাভাবিক কোনটি?' }, options: ['How did you like the film?', 'How did the film feel to you?', 'How the film liked you?'], answer: 0, whyWrong: [null, 'আক্ষরিক, অস্বাভাবিক।', 'ক্রম আর অর্থ ভুল।'] }, 'কেমন লাগল → How did you like…?'),
        q('fill', 1, 'bnpat.experiencer', { prompt: { en: 'I ___ a cold.', bn: '"আমার সর্দি হয়েছে।"' }, accept: ['have', 'have got', 'have caught', 'caught'] }, 'অসুখে have।'),
        q('fill', 2, 'bnpat.experiencer', { prompt: { en: 'She ___ sweets.', bn: '"ওর মিষ্টি ভালো লাগে।"' }, accept: ['likes', 'loves'] }, 'she — likes — এই নিয়ম।'),
        q('error', 2, 'bnpat.experiencer', { prompt: TAP, segments: ['My stomach', 'is paining', 'since morning.'], wrong: 1, fix: 'has been hurting' }, 'paining নয় — hurting।'),
        q('error', 3, 'bnpat.experiencer', { prompt: TAP, segments: ['I', 'am having', 'a bicycle.'], wrong: 1, fix: 'have' }, 'মালিকানায় have — continuous নয়।'),
        q('correct', 2, 'bnpat.experiencer', { prompt: { en: 'My hunger has come.', bn: 'স্বাভাবিক ইংরেজিতে লেখো।' }, accept: ['I am hungry.', 'I feel hungry.'] }, 'অনুভূতিতে I am।'),
        q('translate', 2, 'bnpat.experiencer', { prompt: { bn: 'আমার পড়তে ভালো লাগে।' }, accept: ['I like reading.', 'I like to read.', 'I love reading.', 'I love to read.', 'I enjoy reading.', 'I like studying.', 'I like to study.'] }, 'like + -ing বা to + V1।'),
        q('translate', 3, 'bnpat.experiencer', { prompt: { bn: 'আমার ওর নাম মনে নেই।' }, accept: ['I don\'t remember his name.', 'I don\'t remember her name.', 'I can\'t remember his name.', 'I can\'t remember her name.', 'I have forgotten his name.', 'I have forgotten her name.', 'I forgot his name.', 'I forgot her name.'] }, 'মনে নেই → don\'t remember।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Have to, must, need to, should', bn: '"আমাকে যেতে হবে" — have to / must' },
      minutes: 10,
      concepts: ['bnpat.obligation'],
      learn: 'বাংলায় বাধ্যতা বোঝাতে **"আমাকে … হবে / হয় / হয়েছিল"**: আমাকে যেতে **হবে**, ওকে রোজ হাঁটতে **হয়**, আমাদের অপেক্ষা করতে **হয়েছিল**। এখানেও "আমাকে" ইংরেজিতে **কর্তা I**: **I have to go**. **She has to walk** every day. **We had to wait**. "To me going will be" — এমন আক্ষরিক রূপ চলে না। "উচিত" হলে **should**, "দরকার" হলে **need to**।',
      why: 'রোজকার কথা, চিঠি, অফিসের ইমেলে বাধ্যতার বাক্য খুব লাগে: "I have to submit the form today." বাঙালি ছাত্রছাত্রীরা "আমাকে" দেখে me দিয়ে শুরু করে ("Me have to go") বা কাল মেলাতে ভুল করে — অতীতে **had to**, ভবিষ্যতে **will have to**। আর "যেতে হবে না" মানে "দরকার নেই" — **don\'t have to**, mustn\'t নয়।',
      concept: `**"…কে … হবে" → have to**

| বাংলা | ইংরেজি |
|---|---|
| আমাকে যেতে **হবে**। | I **have to** go. / I **must** go. |
| ওকে রোজ হাঁটতে **হয়**। | She **has to** walk every day. |
| আমাদের অপেক্ষা করতে **হয়েছিল**। | We **had to** wait. |
| কাল তোমাকে আসতে **হবে**। | You **will have to** come tomorrow. |
| তোমার যাওয়া **উচিত**। | You **should** go. |
| আমার টাকা **দরকার**। | I **need** money. |
| তোমাকে আসতে **হবে না**। | You **don't have to** come. |`,
      explain: `**কাল অনুযায়ী have to:**
| কাল | রূপ |
|---|---|
| বর্তমান | have to / has to |
| অতীত | had to |
| ভবিষ্যৎ | will have to |
| প্রশ্ন | **Do** I **have to** go? / **Did** you **have to** wait? |

**must বনাম have to (L3-12):**
- **must** — বক্তার নিজের জোর: I **must** study harder.
- **have to** — বাইরের নিয়ম বা পরিস্থিতি: I **have to** wear a uniform.
- অতীতে must হয় না — **had to**।

**না-বাচক — খুব সাবধান:**
| বাংলা | ইংরেজি |
|---|---|
| তোমাকে আসতে **হবে না** (দরকার নেই) | You **don't have to** come. / You **needn't** come. |
| তুমি আসবে **না** (নিষেধ) | You **mustn't** come. |

**"দরকার / প্রয়োজন":**
- আমার একটা কলম দরকার → I **need** a pen.
- আমার যাওয়া দরকার → I **need to** go.

**"উচিত":** তোমার ডাক্তার দেখানো উচিত → You **should** see a doctor.
**"উচিত ছিল":** তোমার আগে বলা উচিত ছিল → You **should have** told me earlier.

বাংলার "হবে" শব্দটা দেখে অনেকে will বসিয়ে ফেলে — কিন্তু "যেতে হবে" মানে ভবিষ্যৎ নয়, বাধ্যতা। কাল ঠিক করতে বাক্যের সময়-শব্দ (আজ, কাল, গতকাল) দেখো।

**মনে রাখার উপায়:** "-তে হবে / হয়" = have to; "-তে হয়েছিল" = had to; "-তে হবে না" = don't have to।

**পরীক্ষার ফাঁদ:** "আমাকে কাল যেতে হয়েছিল" → "I must go yesterday" ✗ → **I had to go yesterday.**`,
      rules: [
        { formula: 'X-কে … হবে / হয় → X has to / have to + V1', note: '"আমাকে" ইংরেজিতে কর্তা I।' },
        { formula: '… হয়েছিল → had to · … হবে না → don\'t have to', note: 'অতীতে had to; "দরকার নেই" মানে don\'t have to।' },
      ],
      examples: [
        ex('আমাকে এখন যেতে হবে।', 'I have to go now.', 'আমাকে → I।'),
        ex('ওকে রোজ হাঁটতে হয়।', 'She has to walk every day.', 'she হলে has to।'),
        ex('আমাদের এক ঘণ্টা অপেক্ষা করতে হয়েছিল।', 'We had to wait for an hour.', 'অতীতে had to।'),
        ex('তোমাকে আসতে হবে না।', 'You don\'t have to come.', 'দরকার নেই।'),
        ex('তোমার ডাক্তার দেখানো উচিত।', 'You should see a doctor.', 'উচিত → should।'),
        ex('আমার একটা কলম দরকার।', 'I need a pen.', 'দরকার → need।'),
      ],
      translate: [
        { bn: 'আমাকে এখন যেতে হবে।', en: 'I have to go now.', literal: 'To me going will be now.', note: '-তে হবে → have to।' },
        { bn: 'আমাদের এক ঘণ্টা অপেক্ষা করতে হয়েছিল।', en: 'We had to wait for an hour.', note: 'অতীতে had to।' },
        { bn: 'তোমাকে আসতে হবে না।', en: 'You don\'t have to come.', note: 'দরকার নেই — mustn\'t নয়।' },
        { bn: 'তোমার ডাক্তার দেখানো উচিত।', en: 'You should see a doctor.' },
      ],
      rightWrong: [
        { wrong: 'I must go yesterday.', right: 'I had to go yesterday.', why: 'অতীতে had to।' },
        { wrong: 'She have to walk every day.', right: 'She has to walk every day.', why: 'she হলে has to।' },
        { wrong: 'Me have to go now.', right: 'I have to go now.', why: 'কর্তা I।' },
      ],
      mistakes: [
        { title: '"হবে না" মানে mustn\'t ভাবা', body: '"তোমাকে আসতে হবে না" = আসার দরকার নেই: **You don\'t have to come।** **You mustn\'t come** মানে "এসো না" — নিষেধ।' },
        { title: '"হবে" দেখে will', body: '**I will go have to.** ভুল — "যেতে হবে" বাধ্যতা: **I have to go।** ভবিষ্যৎ জোর দিতে **I will have to go।**' },
      ],
      realLife: 'অফিসে: **"I have to leave early today because I have to collect my daughter. We had to postpone the meeting last week, so we will have to finish the report by Friday."**',
      revision: [
        '-তে হবে / হয় → have to / has to।',
        '-তে হয়েছিল → had to; ভবিষ্যতে will have to।',
        '-তে হবে না → don\'t have to (দরকার নেই)।',
        'উচিত → should; দরকার → need।',
      ],
      items: [
        q('mcq', 1, 'bnpat.obligation', { prompt: { bn: '"আমাকে এখন যেতে হবে।" — কোনটি?' }, options: ['Me have to go now.', 'I have to go now.', 'To me going is now.'], answer: 1, whyWrong: ['কর্তা I।', null, 'আক্ষরিক।'] }, '-তে হবে → have to।'),
        q('mcq', 1, 'bnpat.obligation', { prompt: { en: 'She ___ walk every day.', bn: '"ওকে রোজ হাঁটতে হয়।"' }, options: ['have to', 'has to', 'had'], answer: 1, whyWrong: ['she হলে has to।', null, 'to নেই, অতীত।'] }, 'has to — এই নিয়ম।'),
        q('mcq', 2, 'bnpat.obligation', { prompt: { bn: '"আমাদের এক ঘণ্টা অপেক্ষা করতে হয়েছিল।" — কোনটি?' }, options: ['We must wait for an hour.', 'We had to wait for an hour.', 'We have to waited for an hour.'], answer: 1, whyWrong: ['অতীতে must হয় না।', null, 'to-র পরে V1।'] }, 'অতীতে had to।'),
        q('mcq', 2, 'bnpat.obligation', { prompt: { bn: '"তোমাকে আসতে হবে না" (দরকার নেই) — কোনটি?' }, options: ['You mustn\'t come.', 'You don\'t have to come.', 'You haven\'t to come.'], answer: 1, whyWrong: ['এটা নিষেধ।', null, 'এই রূপ চলে না।'] }, 'দরকার নেই — don\'t have to।'),
        q('mcq', 3, 'bnpat.obligation', { prompt: { bn: '"তোমার আগে বলা উচিত ছিল।" — কোনটি?' }, options: ['You should tell me earlier.', 'You should have told me earlier.', 'You had to tell me earlier.'], answer: 1, whyWrong: ['এটা বর্তমান/ভবিষ্যৎ উপদেশ।', null, 'had to = বাধ্য হয়েছিলে।'] }, 'উচিত ছিল → should have V3।'),
        q('mcq', 3, 'bnpat.obligation', { prompt: { bn: '"তোমাকে কি কাল আসতে হবে?" — কোনটি?' }, options: ['Will you have to come tomorrow?', 'Will you must come tomorrow?', 'Have you to come tomorrow will?'], answer: 0, whyWrong: [null, 'will + must একসঙ্গে নয়।', 'ক্রম ভুল।'] }, 'ভবিষ্যতে will have to।'),
        q('fill', 1, 'bnpat.obligation', { prompt: { en: 'I ___ a pen.', bn: '"আমার একটা কলম দরকার।"' }, accept: ['need'] }, 'দরকার → need।'),
        q('fill', 2, 'bnpat.obligation', { prompt: { en: 'You ___ see a doctor.', bn: '"তোমার ডাক্তার দেখানো উচিত।"' }, accept: ['should', 'ought to'] }, 'উচিত → should।'),
        q('error', 2, 'bnpat.obligation', { prompt: TAP, segments: ['Yesterday', 'I must go', 'to the bank.'], wrong: 1, fix: 'I had to go' }, 'অতীতে had to।'),
        q('error', 3, 'bnpat.obligation', { prompt: TAP, segments: ['Does he', 'has to', 'work on Sunday?'], wrong: 1, fix: 'have to' }, 'does-এর পরে have to।'),
        q('correct', 2, 'bnpat.obligation', { prompt: { en: 'She have to walk every day.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She has to walk every day.'] }, 'she — has to — এই নিয়ম।'),
        q('translate', 2, 'bnpat.obligation', { prompt: { bn: 'আমাদের এক ঘণ্টা অপেক্ষা করতে হয়েছিল।' }, accept: ['We had to wait for an hour.', 'We had to wait for one hour.', 'We had to wait an hour.', 'We had to wait one hour.', 'We had to wait for 1 hour.'] }, 'অতীতে had to।'),
        q('translate', 3, 'bnpat.obligation', { prompt: { bn: 'তোমাকে কাল আসতে হবে না।' }, accept: ['You don\'t have to come tomorrow.', 'You needn\'t come tomorrow.', 'You do not need to come tomorrow.', 'You won\'t have to come tomorrow.', 'You will not need to come tomorrow.', 'There is no need for you to come tomorrow.'] }, 'দরকার নেই — don\'t have to।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Seem, look, I think, it seems', bn: '"মনে হয়" — seem / look / I think' },
      minutes: 10,
      concepts: ['bnpat.seem'],
      learn: 'বাংলার "**মনে হয়**" ইংরেজিতে কয়েক রকম হয়, অর্থ দেখে বাছতে হয়। নিজের মত হলে **I think**: আমার মনে হয় সে ঠিক বলছে → **I think** he is right. দেখে বোঝা গেলে **look**: ওকে ক্লান্ত মনে হচ্ছে → She **looks** tired. শুনে বা সব মিলিয়ে বোঝা গেলে **seem**: মনে হচ্ছে বৃষ্টি হবে → **It seems** it will rain / It **looks like** rain. "In my mind it comes" — আক্ষরিক, চলে না।',
      why: 'কথায় আর লেখায় মত দিতে বা অনুমান জানাতে "মনে হয়" খুব লাগে — রচনা, চিঠি, সাক্ষাৎকার। ছাত্রছাত্রীরা প্রায়ই "It is seeming that…" বা "She is looking tired" (অনুভূতির অর্থে ঠিক, কিন্তু অনেক সময় অদরকারি) লেখে, আর "I think he is not right" — যেখানে স্বাভাবিক **I don\'t think he is right**।',
      concept: `**"মনে হয়" — চার রকম**

| অর্থ | ইংরেজি | উদাহরণ |
|---|---|---|
| আমার মত | I think … | আমার মনে হয় সে ঠিক → **I think** he is right. |
| দেখে | look + বিশেষণ | ওকে ক্লান্ত মনে হচ্ছে → She **looks** tired. |
| সব মিলিয়ে | seem (to) | ওকে খুশি মনে হয় → She **seems** happy. |
| পরিস্থিতি | It seems / It looks like | মনে হচ্ছে বৃষ্টি হবে → **It looks like** rain. |

**look like + নামপদ:** ওকে ওর বাবার মতো দেখতে → He **looks like** his father.`,
      explain: `**seem-এর তিনটে রূপ:**
- She **seems** happy. (seem + বিশেষণ)
- She **seems to be** happy. / He **seems to know** the answer. (seem + to + V1)
- **It seems that** she is happy. (it seems + that-বাক্য)

**seem / look সাধারণত continuous নয়:**
- It **is seeming** that… ✗ → **It seems** that…
- She **looks** tired. (এখনকার চেহারা বোঝাতে She is looking tired-ও চলে, কিন্তু looks বেশি স্বাভাবিক)

**না-বাচক মত — not সরে যায় think-এ:**
| বাংলা | স্বাভাবিক | কম স্বাভাবিক |
|---|---|---|
| আমার মনে হয় না সে আসবে। | I **don't think** he will come. | I think he will not come. |

**"মনে হলো" (অতীত):**
- আমার মনে হলো কেউ ডাকছে → **I felt** someone was calling. / **It seemed** someone was calling.

**"মনে হয়" = সম্ভবত:** মনে হয় ও বাড়িতে নেই → **Perhaps / Maybe** she isn't at home. / **I think** she isn't at home.

**feel:** আমার মনে হচ্ছে কিছু একটা গোলমাল → **I feel** something is wrong. (ভেতরের অনুভূতি)

অনুবাদের সময় প্রথমে প্রশ্ন করো — অনুমানটা কীসের ভিত্তিতে? নিজের বিচার হলে think, চোখে দেখে হলে look, নানা লক্ষণ মিলিয়ে হলে seem। এই এক প্রশ্নেই বেশিরভাগ বাক্য মিলে যায়।

**মনে রাখার উপায়:** মত → think; চোখে → look; সব মিলিয়ে → seem।

**পরীক্ষার ফাঁদ:** "It is seeming that he is ill." → **It seems that he is ill.** / **He seems to be ill.**`,
      rules: [
        { formula: 'আমার মনে হয় → I think · দেখে মনে হয় → look', note: 'অর্থ দেখে think, look বা seem বাছো।' },
        { formula: 'seem + adj · seem to V1 · It seems that …', note: 'seem সাধারণত continuous রূপে বসে না।' },
      ],
      examples: [
        ex('আমার মনে হয় সে ঠিক বলছে।', 'I think he is right.', 'মত → I think।'),
        ex('ওকে ক্লান্ত মনে হচ্ছে।', 'She looks tired.', 'দেখে → looks।'),
        ex('ওকে খুশি মনে হয়।', 'She seems happy.', 'সব মিলিয়ে → seems।'),
        ex('মনে হচ্ছে বৃষ্টি হবে।', 'It looks like rain.', 'পরিস্থিতি।'),
        ex('আমার মনে হয় না সে আসবে।', 'I don\'t think he will come.', 'not → think-এ।'),
        ex('মনে হয় ও উত্তরটা জানে।', 'He seems to know the answer.', 'seem-এর পরে to V1।'),
      ],
      translate: [
        { bn: 'আমার মনে হয় না সে আসবে।', en: 'I don\'t think he will come.', literal: 'In my mind it comes that he will not come.', note: 'না-বাচক মত — I don\'t think।' },
        { bn: 'ওকে ক্লান্ত মনে হচ্ছে।', en: 'She looks tired.', note: 'দেখে বোঝা — look।' },
        { bn: 'মনে হচ্ছে বৃষ্টি হবে।', en: 'It looks like it is going to rain.' },
        { bn: 'আমার মনে হয় সে ঠিক বলছে।', en: 'I think he is right.' },
      ],
      rightWrong: [
        { wrong: 'It is seeming that he is ill.', right: 'It seems that he is ill.', why: 'seem continuous নয়।' },
        { wrong: 'She seems tiredly.', right: 'She seems tired.', why: 'seem-এর পরে বিশেষণ।' },
        { wrong: 'He looks his father.', right: 'He looks like his father.', why: 'নামপদের আগে look like।' },
      ],
      mistakes: [
        { title: '"মনে হয় না" → think…not', body: '**I think she will not agree.** ভুল নয়, তবে স্বাভাবিক ইংরেজিতে **I don\'t think she will agree।**' },
        { title: 'seem + to ভুলে যাওয়া', body: '**He seems know the answer.** ভুল — **He seems to know the answer।**' },
      ],
      realLife: 'মত জানাতে: **"I think the new bus route is useful, but it seems a little expensive. It looks like many people are still using the old route. I don\'t think the fare will come down soon."**',
      revision: [
        'নিজের মত → I think; না-বাচকে I don\'t think।',
        'দেখে → look + বিশেষণ; look like + নামপদ।',
        'সব মিলিয়ে → seem / seem to / it seems that।',
        'seem সাধারণত continuous নয়।',
      ],
      items: [
        q('mcq', 1, 'bnpat.seem', { prompt: { bn: '"আমার মনে হয় সে ঠিক বলছে।" — কোনটি?' }, options: ['In my mind he is right.', 'I think he is right.', 'To me it thinks he is right.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থহীন।'] }, 'মত → I think।'),
        q('mcq', 1, 'bnpat.seem', { prompt: { en: 'She ___ tired.', bn: '"ওকে ক্লান্ত মনে হচ্ছে।" (দেখে)' }, options: ['looks', 'looks like', 'is seeming'], answer: 0, whyWrong: [null, 'look like-এর পরে নামপদ।', 'seem continuous নয়।'] }, 'দেখে → looks + বিশেষণ।'),
        q('mcq', 2, 'bnpat.seem', { prompt: { bn: '"আমার মনে হয় না সে আসবে।" — স্বাভাবিক কোনটি?' }, options: ['I don\'t think he will come.', 'I am not thinking he comes.', 'I think he not come.'], answer: 0, whyWrong: [null, 'continuous আর কাল ভুল।', 'will নেই, not ভুল জায়গায়।'] }, 'না-বাচক মত — I don\'t think।'),
        q('mcq', 2, 'bnpat.seem', { prompt: { en: 'He looks ___ his father.', bn: '"ওকে ওর বাবার মতো দেখতে।"' }, options: ['as', 'like', 'same'], answer: 1, whyWrong: ['এখানে as নয়।', null, 'same একা চলে না।'] }, 'look like + নামপদ।'),
        q('mcq', 3, 'bnpat.seem', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['It is seeming that he is ill.', 'He seems to be ill.', 'He seems be ill.'], answer: 1, whyWrong: ['seem continuous নয়।', null, 'to নেই।'] }, 'seem to + V1 — এই নিয়ম।'),
        q('mcq', 3, 'bnpat.seem', { prompt: { bn: '"আমার মনে হচ্ছে কিছু একটা গোলমাল।" (ভেতরের অনুভূতি) — কোনটি ভালো?' }, options: ['I feel something is wrong.', 'I look something is wrong.', 'It is feeling to me something wrong.'], answer: 0, whyWrong: [null, 'look এখানে চলে না।', 'আক্ষরিক।'] }, 'ভেতরের অনুভূতি — feel।'),
        q('fill', 1, 'bnpat.seem', { prompt: { en: 'She ___ happy.', bn: '"ওকে খুশি মনে হয়।"' }, accept: ['seems', 'looks'] }, 'seem + বিশেষণ।'),
        q('fill', 2, 'bnpat.seem', { prompt: { en: 'He seems ___ know the answer.', bn: '"মনে হয় ও উত্তরটা জানে।"' }, accept: ['to'] }, 'seem to + V1 — এই নিয়ম।'),
        q('error', 2, 'bnpat.seem', { prompt: TAP, segments: ['The new teacher', 'seems', 'very strictly.'], wrong: 2, fix: 'very strict.' }, 'seem-এর পরে বিশেষণ।'),
        q('error', 3, 'bnpat.seem', { prompt: TAP, segments: ['It is seeming', 'that the shop', 'is closed today.'], wrong: 0, fix: 'It seems' }, 'seem continuous নয়।'),
        q('correct', 2, 'bnpat.seem', { prompt: { en: 'He seems know the answer.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He seems to know the answer.'] }, 'seem to + V1 — এই নিয়ম।'),
        q('translate', 2, 'bnpat.seem', { prompt: { bn: 'আমার মনে হয় সে ঠিক বলছে।' }, accept: ['I think he is right.', 'I think she is right.', 'I think he is telling the truth.', 'I think she is telling the truth.', 'I think he is speaking the truth.', 'I feel he is right.', 'I feel she is right.', 'I think he is correct.', 'I think she is correct.'] }, 'মত → I think।'),
        q('translate', 3, 'bnpat.seem', { prompt: { bn: 'আমার মনে হয় না সে আসবে।' }, accept: ['I don\'t think he will come.', 'I don\'t think she will come.', 'I don\'t think he is coming.', 'I don\'t think she is coming.', 'I don\'t think he is going to come.', 'I don\'t think she is going to come.'] }, 'না-বাচক মত — I don\'t think।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Going on, getting dark, for and since', bn: '"চলছে / হয়ে আসছে / ধরে" — চলমান কাজ' },
      minutes: 12,
      concepts: ['bnpat.progress'],
      learn: 'বাংলায় চলমান কাজ বোঝানোর কয়েকটা চেনা ছাঁচ: "**চলছে**" (মিটিং চলছে → The meeting **is going on**), "**হয়ে আসছে**" (অন্ধকার হয়ে আসছে → It **is getting** dark), আর "**ধরে**" (দু\'ঘণ্টা ধরে পড়ছি → I **have been studying for** two hours)। শেষেরটায় বাংলায় "পড়ছি" (present) থাকলেও ইংরেজিতে **present perfect continuous** লাগে — এটাই সবচেয়ে চেনা ভুল।',
      why: '"আমি দু\'ঘণ্টা ধরে অপেক্ষা করছি" → "I am waiting for two hours" — প্রায় সব বাঙালি ছাত্রছাত্রী একবার না একবার এই ভুল করে, আর পরীক্ষার error spotting-এ এটা বারবার আসে। "দিন দিন দাম বাড়ছে", "আবহাওয়া ঠান্ডা হয়ে আসছে" জাতীয় বাক্যও রচনায় খুব লাগে।',
      concept: `**তিনটে ছাঁচ**

| বাংলা | ইংরেজি |
|---|---|
| মিটিং **চলছে**। | The meeting **is going on**. / The meeting **is on**. |
| অন্ধকার **হয়ে আসছে**। | It **is getting** dark. |
| দাম দিন দিন **বাড়ছে**। | Prices **are rising** day by day. |
| আমি দু'ঘণ্টা **ধরে** পড়ছি। | I **have been studying for** two hours. |
| সে সকাল **থেকে** অপেক্ষা করছে। | She **has been waiting since** morning. |

**"ধরে / থেকে" + এখনও চলছে → have / has been + -ing**`,
      explain: `**for বনাম since:**
| for (কতক্ষণ) | since (কখন থেকে) |
|---|---|
| for two hours | since 9 o'clock |
| for three days | since Monday |
| for a long time | since 2020 |
| for ten years | since childhood |

**"হয়ে আসছে / হচ্ছে" → getting / becoming + বিশেষণ:**
- আবহাওয়া ঠান্ডা হয়ে আসছে → It **is getting** cold.
- ও দিন দিন রোগা হয়ে যাচ্ছে → She **is getting** thinner day by day.
- আমার দেরি হয়ে যাচ্ছে → I **am getting** late. (ভারতীয় ইংরেজি) / **I'm running late.**

**"ধরে" কিন্তু কাজ শেষ বা অবস্থা (know, live, be):**
- আমি ওকে দশ বছর ধরে চিনি → I **have known** him for ten years. (know continuous নয়)
- আমরা এখানে পাঁচ বছর ধরে আছি → We **have been** here for five years. / We **have lived** here for five years.

**"…ছিলাম" অতীতে ধরে:** আমি এক ঘণ্টা ধরে অপেক্ষা করছিলাম (যখন সে এল) → I **had been waiting** for an hour when he came. (L4)

**"চলছে" অন্য অর্থে:**
- ঘড়িটা চলছে না → The watch **is not working**.
- দোকানটা ভালো চলছে → The shop **is doing well**.

অনুবাদের আগে দেখো বাক্যে সময়ের দৈর্ঘ্য (দু'ঘণ্টা, সকাল থেকে, অনেক দিন) আছে কিনা। থাকলে সাধারণ present continuous রাখা যাবে না — has / have been লাগবেই।

**মনে রাখার উপায়:** "ধরে / থেকে" দেখলেই been আনো; দৈর্ঘ্য হলে for, শুরুর সময় হলে since।

**পরীক্ষার ফাঁদ:** "He is living here since 2015." → **He has been living here since 2015.**`,
      rules: [
        { formula: '… ধরে / থেকে … করছে → has / have been + V-ing + for / since', note: 'বাংলায় present, ইংরেজিতে present perfect continuous।' },
        { formula: 'হয়ে আসছে → is getting + adj · চলছে → is going on', note: 'অবস্থা বদলালে getting।' },
      ],
      examples: [
        ex('আমি দু\'ঘণ্টা ধরে পড়ছি।', 'I have been studying for two hours.', 'ধরে → have been -ing for।'),
        ex('সে সকাল থেকে অপেক্ষা করছে।', 'She has been waiting since morning.', 'থেকে → since।'),
        ex('অন্ধকার হয়ে আসছে।', 'It is getting dark.', 'হয়ে আসছে → getting।'),
        ex('মিটিং চলছে।', 'The meeting is going on.', 'চলছে → going on।'),
        ex('আমি ওকে দশ বছর ধরে চিনি।', 'I have known him for ten years.', 'know continuous নয়।'),
        ex('ঘড়িটা চলছে না।', 'The watch is not working.', 'যন্ত্র চলা → work।'),
      ],
      translate: [
        { bn: 'আমি দু\'ঘণ্টা ধরে অপেক্ষা করছি।', en: 'I have been waiting for two hours.', literal: 'I am waiting since two hours.', note: 'ধরে — have been + -ing + for।' },
        { bn: 'অন্ধকার হয়ে আসছে।', en: 'It is getting dark.', note: 'হয়ে আসছে → getting।' },
        { bn: 'আমি ওকে দশ বছর ধরে চিনি।', en: 'I have known him for ten years.', note: 'know continuous নয়।' },
        { bn: 'সে সকাল থেকে অপেক্ষা করছে।', en: 'She has been waiting since morning.' },
      ],
      rightWrong: [
        { wrong: 'I am waiting since two hours.', right: 'I have been waiting for two hours.', why: 'দৈর্ঘ্যে for; ধরে → have been -ing।' },
        { wrong: 'He is living here since 2015.', right: 'He has been living here since 2015.', why: 'থেকে → has been -ing।' },
        { wrong: 'I have been knowing him for ten years.', right: 'I have known him for ten years.', why: 'know continuous নয়।' },
      ],
      mistakes: [
        { title: '"ধরে" দেখে simple continuous', body: '**She is working here for five years.** ভুল — **She has been working here for five years।**' },
        { title: 'for আর since গুলিয়ে ফেলা', body: '**since three days** ভুল — সময়ের দৈর্ঘ্যে **for three days**; শুরুর সময়ে **since Monday।**' },
      ],
      realLife: 'অভিযোগের চিঠিতে: **"The street light outside our house has not been working for two weeks. It is getting dark early these days, and people have been facing problems since then."**',
      revision: [
        'ধরে / থেকে + চলছে → has / have been + -ing।',
        'দৈর্ঘ্য → for; শুরুর সময় → since।',
        'know, be, like ইত্যাদিতে continuous নয় — have known।',
        'হয়ে আসছে → is getting + বিশেষণ।',
      ],
      items: [
        q('mcq', 1, 'bnpat.progress', { prompt: { bn: '"আমি দু\'ঘণ্টা ধরে অপেক্ষা করছি।" — কোনটি?' }, options: ['I am waiting since two hours.', 'I have been waiting for two hours.', 'I waited from two hours.'], answer: 1, whyWrong: ['ধরে — have been, আর দৈর্ঘ্যে for।', null, 'কাল আর শব্দ ভুল।'] }, 'have been + -ing + for — এই নিয়ম।'),
        q('mcq', 1, 'bnpat.progress', { prompt: { bn: '"অন্ধকার হয়ে আসছে।" — কোনটি?' }, options: ['Darkness is coming being.', 'It is getting dark.', 'It is dark coming.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'ক্রম ভুল।'] }, 'হয়ে আসছে → getting।'),
        q('mcq', 2, 'bnpat.progress', { prompt: { en: 'She has been waiting ___ morning.', bn: 'ঠিক শব্দ বাছো।' }, options: ['for', 'since', 'from'], answer: 1, whyWrong: ['for দৈর্ঘ্যে।', null, 'perfect-এ শুরুর সময়ে since।'] }, 'শুরুর সময় — since।'),
        q('mcq', 2, 'bnpat.progress', { prompt: { bn: '"আমি ওকে দশ বছর ধরে চিনি।" — কোনটি?' }, options: ['I have been knowing him for ten years.', 'I have known him for ten years.', 'I know him since ten years.'], answer: 1, whyWrong: ['know continuous নয়।', null, 'perfect লাগে, আর for।'] }, 'have known — এই নিয়ম।'),
        q('mcq', 3, 'bnpat.progress', { prompt: { bn: '"ঘড়িটা চলছে না।" — কোনটি?' }, options: ['The watch is not running away.', 'The watch is not working.', 'The watch is not going on.'], answer: 1, whyWrong: ['run away = পালানো।', null, 'going on কাজ/অনুষ্ঠানে।'] }, 'যন্ত্র চলা → work।'),
        q('mcq', 3, 'bnpat.progress', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He is living here since 2015.', 'He has been living here since 2015.', 'He has been living here for 2015.'], answer: 1, whyWrong: ['has been লাগে।', null, 'সাল — since।'] }, 'থেকে → has been -ing since।'),
        q('fill', 1, 'bnpat.progress', { prompt: { en: 'I have been studying ___ two hours.', bn: '"দু\'ঘণ্টা ধরে"' }, accept: ['for'] }, 'দৈর্ঘ্য — for।'),
        q('fill', 2, 'bnpat.progress', { prompt: { en: 'It is ___ cold.', bn: '"ঠান্ডা হয়ে আসছে।"' }, accept: ['getting', 'becoming', 'growing'] }, 'হয়ে আসছে → getting।'),
        q('error', 2, 'bnpat.progress', { prompt: TAP, segments: ['My brother', 'is working in Delhi', 'for five years.'], wrong: 1, fix: 'has been working in Delhi' }, 'ধরে → has been -ing।'),
        q('error', 3, 'bnpat.progress', { prompt: TAP, segments: ['It has been raining', 'since', 'three days.'], wrong: 1, fix: 'for' }, 'দৈর্ঘ্য — for।'),
        q('correct', 2, 'bnpat.progress', { prompt: { en: 'I am waiting since two hours.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I have been waiting for two hours.'] }, 'have been + -ing + for — এই নিয়ম।'),
        q('translate', 2, 'bnpat.progress', { prompt: { bn: 'সে সকাল থেকে অপেক্ষা করছে।' }, accept: ['She has been waiting since morning.', 'He has been waiting since morning.', 'She has been waiting since the morning.', 'He has been waiting since the morning.', 'He has been waiting since this morning.', 'She has been waiting since this morning.'] }, 'থেকে → has been -ing since।'),
        q('translate', 3, 'bnpat.progress', { prompt: { bn: 'আমরা পাঁচ বছর ধরে এখানে আছি।' }, accept: ['We have been here for five years.', 'We have lived here for five years.', 'We have been living here for five years.', 'We have been staying here for five years.', 'We have stayed here for five years.', 'We have been here for the last five years.', 'We have been living here for the last five years.'] }, 'ধরে → have been / have lived + for।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'It is said, no smoking, and natural English', bn: '"বলা হয়", "নিষেধ" — আক্ষরিক বনাম স্বাভাবিক' },
      minutes: 12,
      concepts: ['bnpat.passive_natural'],
      learn: 'বাংলায় কর্তা ছাড়া অনেক বাক্য হয়: "**বলা হয়** যে…", "এখানে বাংলা **বলা হয়**", "এখানে ধূমপান **নিষেধ**", "চা **পাওয়া যায়**"। ইংরেজিতে এগুলো হয় **passive** (It **is said** that… / Bengali **is spoken** here), নয়তো **people / you** কর্তা দিয়ে (**People say** that…), নয়তো নোটিসের ছোট রূপে (**No smoking.**)। অনুবাদের পর একবার জোরে পড়ো — শুনতে স্বাভাবিক লাগছে কি?',
      why: 'রচনা আর সংবাদে "বলা হয় যে…", "জানা যায় যে…" খুব আসে; নোটিস লেখায় "নিষেধ", "পাওয়া যায়", "ভাড়া দেওয়া হবে" লাগে। আক্ষরিক অনুবাদে "Saying is done that…" বা "Here smoking is forbidden thing" — পরীক্ষক সঙ্গে সঙ্গে নম্বর কাটেন। এই অংশে পুরো অধ্যায়ের মূল কথা: **শব্দ নয়, অর্থ অনুবাদ করো**।',
      concept: `**কর্তা-ছাড়া বাংলা → তিন রকম ইংরেজি**

| বাংলা | ইংরেজি |
|---|---|
| বলা হয় যে সে খুব ধনী। | **It is said that** he is very rich. / **People say** he is very rich. |
| এখানে বাংলা বলা হয়। | Bengali **is spoken** here. |
| জানা যায় যে… | **It is known that…** / **We know that…** |
| এখানে চা পাওয়া যায়। | Tea **is available** here. / You **can get** tea here. |
| এখানে ধূমপান নিষেধ। | **No smoking** here. / Smoking **is not allowed** here. |
| বাড়ি ভাড়া দেওয়া হবে। | House **to let**. |`,
      explain: `**আক্ষরিক বনাম স্বাভাবিক — আরও কিছু:**
| বাংলা | ✗ আক্ষরিক | ✓ স্বাভাবিক |
|---|---|---|
| ওর বিয়ে হয়ে গেছে। | Her marriage has happened. | She **is married**. / She **got married**. |
| আমার ট্রেন ফসকে গেছে। | My train has slipped. | **I missed** my train. |
| ভাত হয়ে গেছে। | Rice has become. | The rice **is ready / cooked**. |
| সে পরীক্ষায় পাস করেছে। | He has done pass in the exam. | He **has passed** the exam. |
| কাজটা হয়ে গেছে। | The work has become. | The work **is done**. |
| দরজাটা খোলা আছে। | The door is opening. | The door **is open**. |

**"হয়ে গেছে" → is done / is ready / is over:**
- খেলা শেষ হয়ে গেছে → The match **is over**.

**passive কখন, active কখন:**
- কাজটা কে করেছে জানা নেই বা গুরুত্বহীন → passive: The bridge **was built** in 1943.
- কর্তা জরুরি → active: **Rabindranath wrote** Gitanjali.

**আক্ষরিক অনুবাদ ধরার কৌশল:**
1. ইংরেজি বাক্যের কর্তা কি মানুষ বা জিনিস — নাকি "happening", "doing"-এর মতো বিমূর্ত শব্দ? দ্বিতীয়টা হলে সন্দেহ করো।
2. "do pass", "do marriage", "has become" (অর্থে "হয়ে গেছে") — বাংলা "করা / হওয়া" থেকে এসেছে কিনা দেখো।
3. একই অর্থে একজন ইংরেজিভাষী কী বলতেন — সেটা লেখো।

এই অধ্যায়ের সব অংশের মূল শিক্ষা এক — বাংলা বাক্যের অর্থ বুঝে নাও, তারপর ইংরেজির নিজস্ব ছাঁচে বসাও। শব্দে শব্দে মেলালে ব্যাকরণ ঠিক থাকলেও বাক্য অস্বাভাবিক শোনায়।

**মনে রাখার উপায়:** "করা / হওয়া" দেখলেই do / become বসিয়ো না — আসল ক্রিয়াটা খোঁজো (pass, marry, miss, finish)।

**পরীক্ষার ফাঁদ:** "He did marriage last year." → **He got married last year.**`,
      rules: [
        { formula: 'বলা হয় যে → It is said that / People say', note: 'কর্তা ছাড়া বাংলা — passive বা people।' },
        { formula: 'করা / হওয়া → real verb (pass, marry, miss), not do / become', note: 'আক্ষরিক do / become এড়াও।' },
      ],
      examples: [
        ex('বলা হয় যে সে খুব ধনী।', 'It is said that he is very rich.', 'বলা হয় → it is said।'),
        ex('এখানে বাংলা বলা হয়।', 'Bengali is spoken here.', 'কর্মবাচ্য — passive।'),
        ex('এখানে ধূমপান নিষেধ।', 'Smoking is not allowed here.', 'নোটিস।'),
        ex('ওর বিয়ে হয়ে গেছে।', 'She is married.', 'marriage has happened নয়।'),
        ex('আমার ট্রেন ফসকে গেছে।', 'I missed my train.', 'আমি কর্তা।'),
        ex('সে পরীক্ষায় পাস করেছে।', 'He has passed the exam.', 'do pass নয়।'),
      ],
      translate: [
        { bn: 'বলা হয় যে সে খুব ধনী।', en: 'It is said that he is very rich.', literal: 'Saying is done that he is very rich.', note: 'বলা হয় → it is said।' },
        { bn: 'ওর গত বছর বিয়ে হয়েছে।', en: 'She got married last year.', literal: 'Her marriage happened last year.', note: 'বিয়ে হওয়া → get married।' },
        { bn: 'এখানে চা পাওয়া যায়।', en: 'Tea is available here.' },
        { bn: 'কাজটা হয়ে গেছে।', en: 'The work is done.' },
      ],
      rightWrong: [
        { wrong: 'He did marriage last year.', right: 'He got married last year.', why: 'বিয়ে করা → get married।' },
        { wrong: 'He has done pass in the exam.', right: 'He has passed the exam.', why: 'পাস করা → pass।' },
        { wrong: 'My train has slipped.', right: 'I missed my train.', why: 'ট্রেন ফসকানো → miss।' },
      ],
      mistakes: [
        { title: '"করা" দেখে do', body: '**do pass, do marriage, do bath** — ভুল। আসল ক্রিয়া: **pass, get married, take a bath।**' },
        { title: '"হয়ে গেছে" দেখে become', body: '**The rice has become.** ভুল — **The rice is ready।** বা **The rice is cooked।**' },
      ],
      realLife: 'নোটিসে: **"No smoking on the premises. Tea and snacks are available in the canteen. It is said that the old library will be repaired soon."**',
      revision: [
        'বলা হয় যে → It is said that / People say।',
        'নিষেধ → No smoking / … is not allowed।',
        'করা / হওয়া → আসল ক্রিয়া (pass, marry, miss)।',
        'অনুবাদের পর জোরে পড়ে দেখো — স্বাভাবিক শোনায় কি?',
      ],
      items: [
        q('mcq', 1, 'bnpat.passive_natural', { prompt: { bn: '"বলা হয় যে সে খুব ধনী।" — কোনটি?' }, options: ['Saying is done that he is very rich.', 'It is said that he is very rich.', 'It says that he very rich.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'is নেই; it says অন্য অর্থ।'] }, 'বলা হয় → it is said।'),
        q('mcq', 1, 'bnpat.passive_natural', { prompt: { bn: '"এখানে ধূমপান নিষেধ।" — নোটিসে কোনটি?' }, options: ['No smoking here.', 'Here smoking is forbidden thing.', 'Smoking not here.'], answer: 0, whyWrong: [null, 'thing বাড়তি।', 'ক্রিয়া নেই।'] }, 'নোটিস — No smoking।'),
        q('mcq', 2, 'bnpat.passive_natural', { prompt: { bn: '"ওর গত বছর বিয়ে হয়েছে।" — কোনটি?' }, options: ['Her marriage happened last year.', 'She got married last year.', 'She did marriage last year.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'do marriage চলে না।'] }, 'বিয়ে হওয়া → get married।'),
        q('mcq', 2, 'bnpat.passive_natural', { prompt: { bn: '"আমার ট্রেন ফসকে গেছে।" — কোনটি?' }, options: ['My train has slipped.', 'I missed my train.', 'My train missed me.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থ উল্টো।'] }, 'ট্রেন ফসকানো → miss।'),
        q('mcq', 3, 'bnpat.passive_natural', { prompt: { bn: '"এখানে বাংলা বলা হয়।" — কোনটি?' }, options: ['Bengali is spoken here.', 'Bengali speaks here.', 'Here is said Bengali.'], answer: 0, whyWrong: [null, 'ভাষা নিজে বলে না।', 'অর্থ বদলেছে।'] }, 'passive — is spoken — এই নিয়ম।'),
        q('mcq', 3, 'bnpat.passive_natural', { prompt: { bn: 'কোন বাক্যটি আক্ষরিক অনুবাদের ছাপ বহন করে?' }, options: ['The rice is ready.', 'The rice has become.', 'The rice is cooked.'], answer: 1, whyWrong: ['স্বাভাবিক।', null, 'স্বাভাবিক।'] }, '"হয়ে গেছে" → is ready।'),
        q('fill', 1, 'bnpat.passive_natural', { prompt: { en: 'He has ___ the exam.', bn: '"সে পরীক্ষায় পাস করেছে।"' }, accept: ['passed', 'cleared'] }, 'পাস করা → pass।'),
        q('fill', 2, 'bnpat.passive_natural', { prompt: { en: 'Tea is ___ here.', bn: '"এখানে চা পাওয়া যায়।"' }, accept: ['available', 'sold', 'served'] }, 'পাওয়া যায় → available।'),
        q('error', 2, 'bnpat.passive_natural', { prompt: TAP, segments: ['My cousin', 'did marriage', 'in January.'], wrong: 1, fix: 'got married' }, 'বিয়ে করা → get married।'),
        q('error', 3, 'bnpat.passive_natural', { prompt: TAP, segments: ['After lunch', 'the work', 'has become.'], wrong: 2, fix: 'was done.' }, '"হয়ে গেছে" → done।'),
        q('correct', 2, 'bnpat.passive_natural', { prompt: { en: 'He has done pass in the exam.', bn: 'স্বাভাবিক ইংরেজিতে লেখো।' }, accept: ['He has passed the exam.', 'He passed the exam.', 'He has passed in the exam.'] }, 'পাস করা → pass।'),
        q('translate', 2, 'bnpat.passive_natural', { prompt: { bn: 'বলা হয় যে সে খুব ধনী।' }, accept: ['It is said that he is very rich.', 'It is said that she is very rich.', 'People say that he is very rich.', 'People say that she is very rich.', 'He is said to be very rich.', 'She is said to be very rich.', 'It is said he is very rich.', 'People say he is very rich.', 'They say that he is very rich.', 'They say that she is very rich.', 'It is said that he is very wealthy.', 'It is said that she is very wealthy.'] }, 'বলা হয় → it is said / people say।'),
        q('translate', 3, 'bnpat.passive_natural', { prompt: { bn: 'ওর গত বছর বিয়ে হয়েছে।' }, accept: ['She got married last year.', 'He got married last year.', 'She was married last year.', 'He was married last year.', 'She married last year.', 'He married last year.', 'Last year she got married.', 'Last year he got married.'] }, 'বিয়ে হওয়া → get married।'),
      ],
    }),
  ],
};
