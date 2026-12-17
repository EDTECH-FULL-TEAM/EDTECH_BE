'use strict';

/**
 * L3-02 Subject + Verb + Object. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: one object (and verbs that take no preposition: discuss, enter, reach, resemble), two objects (gave him a
 * book · gave a book to him · explain / say cannot take two objects), complements (became a doctor · made him
 * captain · found the room empty), and the five basic patterns SV, SVO, SVC, SVOO, SVOC.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-02-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-02',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'কর্মওয়ালা বাক্য: একটা কর্ম (She bought a saree), দুটো কর্ম (He gave me a book), কর্মের পরে পূরক (They made him captain)। শেষে ইংরেজি বাক্যের পাঁচটা মূল ছাঁচ — যে-কোনো বাক্য এদের একটায় পড়ে।',
    en: 'Sentences with objects: one object, two objects, object + complement, and the five basic sentence patterns.',
  },
  prerequisites: ['L3-01'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'One object: Subject + Verb + Object', bn: 'একটি কর্ম: কর্তা + ক্রিয়া + কর্ম' },
      minutes: 10,
      concepts: ['pattern.svo'],
      learn: 'সকর্মক ক্রিয়ার পরে **কর্ম না বসালে বাক্য অসম্পূর্ণ**: She bought ✗ → She bought **a saree**. কর্ম বসে **ক্রিয়ার ঠিক পরে** (বাংলায় আগে: "আমি ভাত খাই" → I eat **rice**)। কর্ম সর্বনাম হলে কর্মের রূপ: me, him, her, us, them। আর কিছু ক্রিয়া সরাসরি কর্ম নেয়, মাঝে preposition বসে না: **discuss, enter, reach, attend, answer, resemble, marry, accompany**।',
      why: '"discuss about", "enter into the room", "resembles with his father", "married with her" — WBCS, Clerkship, SSC সব পরীক্ষার error spotting-এ এই ভুলগুলো বারবার আসে। কারণ বাংলায় "নিয়ে আলোচনা", "ঘরের ভেতরে ঢোকা", "বাবার মতো দেখতে" — preposition-এর মতো শব্দ থাকে। কোন ক্রিয়া সরাসরি কর্ম নেয়, সেটা জানলে এগুলো সহজ নম্বর।',
      concept: `বাংলা: কর্তা + **কর্ম** + ক্রিয়া — "রিনা একটা শাড়ি কিনল।"
ইংরেজি: কর্তা + ক্রিয়া + **কর্ম** — Rina bought **a saree**.

কর্ম চেনার প্রশ্ন: ক্রিয়াকে "কী?" বা "কাকে?" জিজ্ঞেস করো।
- কী কিনল? — একটা শাড়ি → কর্ম
- কাকে ডাকল? — আমাকে → কর্ম (**me**, I নয়)

সকর্মক ক্রিয়ার পরে এই উত্তরটা না থাকলে বাক্য ঝুলে থাকে।`,
      explain: `**কর্তা + ক্রিয়া + কর্ম:**

| বাংলা | ইংরেজি |
|---|---|
| রিনা একটা শাড়ি কিনল। | Rina bought **a saree**. |
| মাস্টারমশাই আমাদের ডাকলেন। | The teacher called **us**. |
| আমরা প্রস্তাবটা নিয়ে আলোচনা করলাম। | We discussed **the proposal**. |
| সে ঘরে ঢুকল। | He entered **the room**. |
| ছেলেটা দেখতে বাবার মতো। | The boy resembles **his father**. |

**preposition ছাড়া সরাসরি কর্ম (পরীক্ষার তালিকা):**

| ✗ ভুল | ✓ ঠিক |
|---|---|
| discuss **about** the matter | discuss the matter |
| enter **into** the room | enter the room |
| reach **at** the station | reach the station |
| resemble **with** his father | resemble his father |
| married **with** her | married her |
| attend **to** the meeting (সভায় যাওয়া) | attend the meeting |
| answer **to** the question | answer the question |
| accompany **with** me | accompany me |

**কর্মে সর্বনামের রূপ:** I → me, he → him, she → her, we → us, they → them। "Call I" বা "help he" — ভুল। "between you and I" ✗ → between you and **me**।

**মনে রাখার উপায়:** তালিকার আটটা ক্রিয়ার বাংলা অর্থে "নিয়ে / ভেতরে / মতো / সঙ্গে" থাকে — আর ঠিক সেই কারণেই ইংরেজিতে about / into / with বসানোর ভুল হয়। ক্রিয়াটা নিজেই সেই অর্থ বহন করে।

**অনুবাদের সময়:** বাংলা বাক্যের শেষ শব্দ (ক্রিয়া) আগে তুলে আনো, তারপর তার "কী / কাকে"-র উত্তর।

**পরীক্ষার ফাঁদ:** attend to মানেও আছে — "মনোযোগ দেওয়া / দেখাশোনা করা" (The nurse attended to the patient)। সভা বা ক্লাসে উপস্থিত থাকলে to নেই।`,
      rules: [
        { formula: 'Subject + transitive verb + object', note: 'সকর্মক ক্রিয়ার পরে কর্ম চাই।' },
        { formula: 'discuss / enter / reach / resemble / marry / attend / answer + object (no preposition)', note: 'এই ক্রিয়াগুলোর পরে preposition নয়।' },
      ],
      examples: [
        ex('রিনা একটা শাড়ি কিনল।', 'Rina bought a saree.', 'কর্ম ক্রিয়ার পরে।'),
        ex('মাস্টারমশাই আমাদের ডাকলেন।', 'The teacher called us.', 'us — কর্মের রূপ।'),
        ex('আমরা প্রস্তাবটা নিয়ে আলোচনা করলাম।', 'We discussed the proposal.', 'about নয়।'),
        ex('সে ঘরে ঢুকল।', 'He entered the room.', 'into নয়।'),
        ex('ছেলেটা দেখতে বাবার মতো।', 'The boy resembles his father.', 'with নয়।'),
        ex('সে মিটিংয়ে উপস্থিত ছিল।', 'She attended the meeting.', 'to নয়।'),
      ],
      translate: [
        { bn: 'আমরা প্রস্তাবটা নিয়ে আলোচনা করলাম।', en: 'We discussed the proposal.', note: 'discuss + কর্ম।' },
        { bn: 'ছেলেটা দেখতে বাবার মতো।', en: 'The boy resembles his father.', note: 'resemble + কর্ম।' },
        { bn: 'রিনা একটা শাড়ি কিনল।', en: 'Rina bought a saree.' },
        { bn: 'মাস্টারমশাই আমাদের ডাকলেন।', en: 'The teacher called us.' },
      ],
      rightWrong: [
        { wrong: 'We discussed about the proposal.', right: 'We discussed the proposal.', why: 'discuss-এর পরে about নয়।' },
        { wrong: 'He entered into the room.', right: 'He entered the room.', why: 'enter-এর পরে into নয়।' },
        { wrong: 'The teacher called we.', right: 'The teacher called us.', why: 'কর্মের রূপ — us।' },
      ],
      mistakes: [
        { title: 'বাংলার "নিয়ে / সঙ্গে" থেকে preposition', body: '"বিষয়টা নিয়ে আলোচনা" → **discussed about** ✗; "ওর সঙ্গে বিয়ে করল" → **married with** ✗। ঠিক: **discussed the matter, married her**।' },
        { title: 'সকর্মক ক্রিয়ার পরে কর্ম বাদ', body: '**I like.** / **She bought.** — ঝুলে থাকে। ঠিক: **I like it. She bought a saree.** উত্তরে "Do you like tea?" — **Yes, I like it.**' },
      ],
      realLife: 'অফিসের মেলে: **"We discussed the matter yesterday. Please answer the letter soon. I will attend the meeting on Friday."** — তিনটে ক্রিয়াই সরাসরি কর্ম নিয়েছে।',
      revision: [
        'কর্তা + ক্রিয়া + কর্ম — কর্ম ক্রিয়ার পরে।',
        'কর্মে me, him, her, us, them।',
        'discuss, enter, reach, resemble, marry — preposition নয়।',
        'attend to — দেখাশোনা অর্থে আলাদা।',
      ],
      items: [
        q('mcq', 1, 'pattern.svo', { prompt: { bn: 'কোনটি সম্পূর্ণ বাক্য?' }, options: ['Rina bought.', 'Rina bought a saree.', 'Rina a saree bought.'], answer: 1, whyWrong: ['কর্ম নেই।', null, 'কর্ম ক্রিয়ার পরে।'] }, 'কর্তা + ক্রিয়া + কর্ম।'),
        q('mcq', 1, 'pattern.svo', { prompt: { en: 'The teacher called ___.', bn: 'ঠিক রূপ বাছো।' }, options: ['we', 'us', 'our'], answer: 1, whyWrong: ['কর্তার রূপ।', null, 'সম্বন্ধের রূপ।'] }, 'কর্মের রূপ — us।'),
        q('mcq', 2, 'pattern.svo', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['We discussed about the proposal.', 'We discussed the proposal.', 'We discussed on the proposal.'], answer: 1, whyWrong: ['about নয়।', null, 'on নয়।'] }, 'discuss + কর্ম।'),
        q('mcq', 2, 'pattern.svo', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['The boy resembles with his father.', 'The boy resembles to his father.', 'The boy resembles his father.'], answer: 2, whyWrong: ['with নয়।', 'to নয়।', null] }, 'resemble + কর্ম।'),
        q('mcq', 3, 'pattern.svo', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['The nurse attended to the patient.', 'She attended to the meeting.', 'He attended the class.'], answer: 1, whyWrong: ['দেখাশোনা — attend to ঠিক।', null, 'ঠিক আছে।'] }, 'সভায় উপস্থিত — attend the meeting।'),
        q('mcq', 3, 'pattern.svo', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['Keep this secret between you and me.', 'Keep this secret between you and I.', 'Please help us.'], answer: 1, whyWrong: ['ঠিক আছে।', null, 'ঠিক আছে।'] }, 'between-এর পরে কর্মের রূপ — me।'),
        q('fill', 1, 'pattern.svo', { prompt: { en: 'Please help ___. (I)', bn: '"দয়া করে আমাকে সাহায্য করো।"' }, accept: ['me'] }, 'কর্মের রূপ — me।'),
        q('fill', 2, 'pattern.svo', { prompt: { en: 'The candidate entered ___ room quietly.', bn: '"প্রার্থী চুপচাপ ঘরে ঢুকলেন।"' }, accept: ['the'] }, 'enter + কর্ম, into নয়।'),
        q('error', 2, 'pattern.svo', { prompt: TAP, segments: ['My cousin', 'married with', 'a doctor last year.'], wrong: 1, fix: 'married' }, 'marry + কর্ম।'),
        q('error', 3, 'pattern.svo', { prompt: TAP, segments: ['The officer refused', 'to answer to', 'any questions.'], wrong: 1, fix: 'to answer' }, 'answer + কর্ম।'),
        q('correct', 2, 'pattern.svo', { prompt: { en: 'He entered into the room without knocking.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He entered the room without knocking.'] }, 'enter + কর্ম।'),
        q('order', 2, 'pattern.svo', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "আমরা প্রস্তাবটা নিয়ে আলোচনা করলাম।"' }, answer: ['We', 'discussed', 'the proposal'] }, 'কর্তা + ক্রিয়া + কর্ম।'),
        q('translate', 3, 'pattern.svo', { prompt: { bn: 'ছেলেটা দেখতে বাবার মতো।' }, accept: ['The boy resembles his father.', 'The boy looks like his father.', 'The boy takes after his father.'] }, 'resemble + কর্ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Two objects: gave him a book', bn: 'দুটি কর্ম: gave him a book' },
      minutes: 12,
      concepts: ['pattern.svoo'],
      learn: 'কিছু ক্রিয়া দুটো কর্ম নেয় — **কাকে** (ব্যক্তি) আর **কী** (জিনিস): **He gave me a book.** দুটো ক্রম চলে: (১) ব্যক্তি + জিনিস — gave **me** **a book**; (২) জিনিস + to / for + ব্যক্তি — gave **a book to me**। এমন ক্রিয়া: give, send, show, tell, teach, lend, offer, pay, bring, buy, make, get। কিন্তু **explain, describe, suggest, say** দুটো কর্ম নেয় না: explain **me** the rule ✗ → explain the rule **to me**।',
      why: '"Explain me", "said me", "suggest me a book" — শিক্ষিত বাংলাভাষীদের মধ্যেও এই ভুল খুব সাধারণ, আর পরীক্ষক এটা জানেন। দুই কর্মের বাক্য চিঠি আর আবেদনে রোজ লাগে (Please send me the form; Kindly grant me leave)। কোন ক্রিয়া দুটো কর্ম নেয় আর কোনটা নেয় না — এই তালিকা মুখস্থ থাকলে নম্বর নিশ্চিত।',
      concept: `বাংলা: "বাবা আমাকে একটা ঘড়ি দিলেন।" — দুটো কর্ম: আমাকে (কাকে), ঘড়ি (কী)।

ইংরেজিতে দুই উপায়:
- Father gave **me** **a watch**. (ব্যক্তি আগে)
- Father gave **a watch to me**. (জিনিস আগে, তারপর to + ব্যক্তি)

ব্যক্তি আগে বসলে মাঝে to নেই: gave **to me** a watch ✗।`,
      explain: `**দুই কর্মের ক্রিয়া — দুই ক্রমে:**

| ব্যক্তি + জিনিস | জিনিস + to / for + ব্যক্তি |
|---|---|
| He gave **me a book**. | He gave **a book to me**. |
| She sent **her mother a letter**. | She sent **a letter to her mother**. |
| Please show **us the way**. | Please show **the way to us**. |
| Father bought **me a watch**. | Father bought **a watch for me**. |
| Ma made **us tea**. | Ma made **tea for us**. |

**to না for?** হাতে পৌঁছে দেওয়া (give, send, show, lend, pay, teach, offer) → **to**; কারো জন্য করা / আনা (buy, make, get, cook, book) → **for**।

**জিনিস যদি it / them:** সাধারণত জিনিস আগে: Give **it to me**. (Give me it — কথ্য, লিখিত ইংরেজিতে এড়াও)

**এই ক্রিয়াগুলো দুটো কর্ম নেয় না — সবসময় to:**

| ✗ ভুল | ✓ ঠিক |
|---|---|
| Explain me the rule. | Explain the rule **to me**. |
| He described me the place. | He described the place **to me**. |
| She suggested me a book. | She suggested a book **to me**. |
| He said me the truth. | He **told me** the truth. / He said **to me** … |

**say বনাম tell:** tell-এর পরে সরাসরি ব্যক্তি (told **me**), say-এর পরে ব্যক্তি নয় (said **to me** বা শুধু said)। "Said me" সবসময় ভুল।

**মনে রাখার উপায়:** explain, describe, suggest, say — চারটেই "বলা / বোঝানো" জাতীয়, কিন্তু tell-এর মতো আচরণ করে না। এদের পরে ব্যক্তি এলে **to** লাগে।

**অনুবাদের সময়:** "আমাকে / ওকে + জিনিস + দাও" দেখলে give-ধাঁচের বাক্য; ক্রিয়াটা explain / suggest হলে জিনিস আগে লিখে to + ব্যক্তি।

**পরীক্ষার ফাঁদ:** "Kindly grant me leave" ঠিক — grant দুটো কর্ম নেয়। কিন্তু "Kindly explain me the reason" ভুল। দুটো দেখতে এক রকম, ক্রিয়াটা দেখে বিচার করো।`,
      rules: [
        { formula: 'S + V + person + thing · S + V + thing + to / for + person', note: 'ব্যক্তি আগে হলে to নেই; জিনিস আগে হলে to / for।' },
        { formula: 'explain / describe / suggest / say + thing + to + person', note: 'এই ক্রিয়াগুলো দুটো কর্ম নেয় না।' },
      ],
      examples: [
        ex('বাবা আমাকে একটা ঘড়ি দিলেন।', 'Father gave me a watch.', 'ব্যক্তি + জিনিস।'),
        ex('সে মাকে একটা চিঠি পাঠাল।', 'She sent a letter to her mother.', 'জিনিস + to।'),
        ex('মা আমাদের জন্য চা বানালেন।', 'Ma made tea for us.', 'for — জন্য।'),
        ex('নিয়মটা আমাকে বুঝিয়ে দিন।', 'Please explain the rule to me.', 'explain + to — এই নিয়ম।'),
        ex('সে আমাকে সত্যি কথাটা বলল।', 'He told me the truth.', 'tell + ব্যক্তি।'),
        ex('আমাকে দু\'দিনের ছুটি মঞ্জুর করুন।', 'Kindly grant me leave for two days.', 'grant — দুটো কর্ম।'),
      ],
      translate: [
        { bn: 'নিয়মটা আমাকে বুঝিয়ে দিন।', en: 'Please explain the rule to me.', note: 'explain me নয়।' },
        { bn: 'বাবা আমাকে একটা ঘড়ি দিলেন।', en: 'Father gave me a watch.', note: 'ব্যক্তি + জিনিস।' },
        { bn: 'মা আমাদের জন্য চা বানালেন।', en: 'Ma made tea for us.' },
        { bn: 'সে আমাকে সত্যি কথাটা বলল।', en: 'He told me the truth.' },
      ],
      rightWrong: [
        { wrong: 'Please explain me the rule.', right: 'Please explain the rule to me.', why: 'explain দুটো কর্ম নেয় না।' },
        { wrong: 'He said me the truth.', right: 'He told me the truth.', why: 'say-এর পরে ব্যক্তি নয়।' },
        { wrong: 'He gave to me a book.', right: 'He gave me a book.', why: 'ব্যক্তি আগে হলে to নেই।' },
      ],
      mistakes: [
        { title: 'explain me, suggest me — এই নিয়ম।', body: 'এই দুটো সবচেয়ে চেনা ভুল। ঠিক: **explain it to me, suggest a book to me** (বা suggest that I read …)।' },
        { title: 'to আর for গুলিয়ে ফেলা', body: 'কিনে দেওয়া, বানিয়ে দেওয়া — **for**: bought a pen **for** her, made tea **for** us। হাতে দেওয়া, পাঠানো — **to**: gave **to**, sent **to**।' },
      ],
      realLife: 'ছুটির আবেদনের শেষ লাইন: **"Kindly grant me leave for three days."** আর অফিসে: **"Could you explain the process to me?"** — দুটো ক্রিয়ার দুই রকম আচরণ।',
      revision: [
        'ব্যক্তি + জিনিস, অথবা জিনিস + to / for + ব্যক্তি।',
        'give, send, show — to; buy, make — for — এই নিয়ম।',
        'explain, describe, suggest — জিনিস + to + ব্যক্তি।',
        'tell me, said to me — said me নয়।',
      ],
      items: [
        q('mcq', 1, 'pattern.svoo', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Father gave me a watch.', 'Father gave to me a watch.', 'Father gave a watch me.'], answer: 0, whyWrong: [null, 'ব্যক্তি আগে হলে to নেই।', 'জিনিস আগে হলে to লাগে।'] }, 'ব্যক্তি + জিনিস।'),
        q('mcq', 1, 'pattern.svoo', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Please explain me the rule.', 'Please explain the rule to me.', 'Please explain to me rule.'], answer: 1, whyWrong: ['explain দুটো কর্ম নেয় না।', null, 'the বাদ, ক্রমও অস্বাভাবিক।'] }, 'explain + জিনিস + to + ব্যক্তি।'),
        q('mcq', 2, 'pattern.svoo', { prompt: { en: 'Ma made tea ___ us.', bn: 'ঠিক শব্দ বাছো।' }, options: ['to', 'for', 'with'], answer: 1, whyWrong: ['বানিয়ে দেওয়া — for।', null, 'with নয়।'] }, 'make … for — এই নিয়ম।'),
        q('mcq', 2, 'pattern.svoo', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['He said me the truth.', 'He told me the truth.', 'He told to me the truth.'], answer: 1, whyWrong: ['say-এর পরে ব্যক্তি নয়।', null, 'tell-এর পরে to নয়।'] }, 'tell + ব্যক্তি।'),
        q('mcq', 3, 'pattern.svoo', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['Kindly grant me leave for two days.', 'Kindly suggest me a good grammar book.', 'Kindly send me the admit card.'], answer: 1, whyWrong: ['grant — দুটো কর্ম চলে।', null, 'send — দুটো কর্ম চলে।'] }, 'suggest a book to me — এই নিয়ম।'),
        q('mcq', 3, 'pattern.svoo', { prompt: { bn: '"বইটা আমাকে দাও।" — লিখিত ইংরেজিতে সবচেয়ে ভালো কোনটি?' }, options: ['Give me it.', 'Give it to me.', 'Give to me it.'], answer: 1, whyWrong: ['কথ্য — লেখায় এড়াও।', null, 'ক্রম ভুল।'] }, 'it হলে জিনিস আগে।'),
        q('fill', 1, 'pattern.svoo', { prompt: { en: 'She sent a letter ___ her mother.', bn: '"সে মাকে একটা চিঠি পাঠাল।"' }, accept: ['to'] }, 'send … to — এই নিয়ম।'),
        q('fill', 2, 'pattern.svoo', { prompt: { en: 'He described the place ___ me.', bn: '"সে জায়গাটার বর্ণনা আমাকে দিল।"' }, accept: ['to'] }, 'describe … to — এই নিয়ম।'),
        q('error', 2, 'pattern.svoo', { prompt: TAP, segments: ['The guide', 'explained us', 'the history of the temple.'], wrong: 1, fix: 'explained to us' }, 'explain … to — এই নিয়ম।'),
        q('error', 3, 'pattern.svoo', { prompt: TAP, segments: ['My uncle bought', 'a new bicycle to me', 'on my birthday.'], wrong: 1, fix: 'a new bicycle for me' }, 'buy … for — এই নিয়ম।'),
        q('correct', 2, 'pattern.svoo', { prompt: { en: 'He said me that he was ill.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He told me that he was ill.', 'He said to me that he was ill.', 'He told me he was ill.'] }, 'tell + ব্যক্তি, বা said to।'),
        q('order', 2, 'pattern.svoo', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "বাবা আমাকে একটা ঘড়ি দিলেন।"' }, answer: ['Father', 'gave', 'me', 'a watch'] }, 'কর্তা + ক্রিয়া + ব্যক্তি + জিনিস।'),
        q('translate', 3, 'pattern.svoo', { prompt: { bn: 'নিয়মটা আমাকে বুঝিয়ে দিন।' }, accept: ['Please explain the rule to me.', 'Explain the rule to me.', 'Kindly explain the rule to me.', 'Please explain this rule to me.'] }, 'explain + জিনিস + to + ব্যক্তি।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Complements: became a doctor, made him captain', bn: 'পূরক: became a doctor, made him captain' },
      minutes: 12,
      concepts: ['pattern.svoc'],
      learn: 'পূরক (complement) হল সেই শব্দ যা ছাড়া অর্থ পূর্ণ হয় না। দুই রকম: (১) **কর্তার পূরক** — linking verb-এর পরে: She **became a doctor**. He **looks tired**. (২) **কর্মের পূরক** — কর্মের পরে, কর্মটা কী হল / কেমন: They made **him captain**. We found **the room empty**. পূরকের আগে **as বসে না** (made him as captain ✗), আর পূরক বিশেষণ হলে **-ly নয়** (keep the room cleanly ✗)।',
      why: 'নির্বাচন, নিয়োগ, নামকরণ — খবর আর সরকারি চিঠির ভাষা এই ছাঁচে (They elected her chairperson; The board appointed him secretary)। পরীক্ষায় "made him as", "call him as", "keep it cleanly", "looks beautifully" — চারটেই চেনা error। পূরক কী সেটা বুঝলে এগুলো এক নজরে ধরা যায়।',
      concept: `কর্তার পূরক — কর্তা নিজে কী / কেমন:
"সে ডাক্তার হল" → She became **a doctor**. (she = doctor)

কর্মের পূরক — কর্ম কী / কেমন হল:
"তারা ওকে অধিনায়ক বানাল" → They made him **captain**. (him = captain)
"ঘরটা ফাঁকা পেলাম" → We found the room **empty**. (room = empty)

পরীক্ষা: পূরক আর যার পূরক — দুটোর মাঝে "=" বসানো যায়।`,
      explain: `**কর্তার পূরক (S + V + C):**

| বাংলা | ইংরেজি | ক্রিয়া |
|---|---|---|
| সে ডাক্তার হল। | She became **a doctor**. | become |
| ওকে ক্লান্ত দেখাচ্ছে। | He looks **tired**. | look |
| খাবারটা ভালো লাগছে খেতে। | The food tastes **good**. | taste |
| আবহাওয়া ঠান্ডা হয়ে গেল। | The weather turned **cold**. | turn |
| ও রাজি বলে মনে হচ্ছে। | She seems **willing**. | seem |

**কর্মের পূরক (S + V + O + C):**

| বাংলা | ইংরেজি |
|---|---|
| তারা ওকে অধিনায়ক বানাল। | They made **him captain**. |
| আমরা ওকে সভাপতি নির্বাচিত করলাম। | We elected **her president**. |
| সবাই ওকে রাজু বলে ডাকে। | Everyone calls **him Raju**. |
| ঘরটা পরিষ্কার রাখো। | Keep **the room clean**. |
| ঘরটা ফাঁকা পেলাম। | We found **the room empty**. |
| দরজাটা সবুজ রং করল। | He painted **the door green**. |

**দুই চেনা ভুল:**
- **as** বসানো: made him **as** captain ✗, call him **as** Raju ✗ → made him captain, call him Raju। (appoint / elect-এর পরে as কখনো কখনো চলে, কিন্তু make, call, name-এর পরে নয়)
- **-ly** বসানো: keep the room **cleanly** ✗, She looks **beautifully** ✗ → clean, beautiful। পূরক কর্তা বা কর্মের বর্ণনা, ক্রিয়ার নয় — তাই adjective।

**মনে রাখার উপায়:** "=" পরীক্ষা করো — him = captain, room = clean, she = beautiful। "=" বসলে সেটা পূরক, আর পূরকে -ly বা as লাগে না।

**অনুবাদের সময়:** "বানাল / করল / রাখল / ডাকল / পেল" + কাউকে + কিছু — এই বাংলা ধাঁচ দেখলেই S + V + O + C।

**পরীক্ষার ফাঁদ:** "He made her happy" (পূরক) আর "He made her a cake" (দুটো কর্ম) দেখতে এক রকম। "=" পরীক্ষা: her = happy ✓ (পূরক); her = cake ✗ (দুটো কর্ম)।`,
      rules: [
        { formula: 'S + linking verb + C (became a doctor, looks tired)', note: 'কর্তার পূরক — linking verb-এর পরে।' },
        { formula: 'S + V + O + C (made him captain, kept it clean) — no as, no -ly', note: 'কর্মের পূরক — as নয়, -ly নয়।' },
      ],
      examples: [
        ex('সে ডাক্তার হল।', 'She became a doctor.', 'কর্তার পূরক।'),
        ex('ওকে ক্লান্ত দেখাচ্ছে।', 'He looks tired.', 'look + adjective — এই নিয়ম।'),
        ex('তারা ওকে অধিনায়ক বানাল।', 'They made him captain.', 'as নয়।'),
        ex('সবাই ওকে রাজু বলে ডাকে।', 'Everyone calls him Raju.', 'call + নাম।'),
        ex('ঘরটা পরিষ্কার রাখো।', 'Keep the room clean.', '-ly নয়।'),
        ex('ঘরটা ফাঁকা পেলাম।', 'We found the room empty.', 'room = empty — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'তারা ওকে অধিনায়ক বানাল।', en: 'They made him captain.', note: 'as নয়।' },
        { bn: 'ঘরটা পরিষ্কার রাখো।', en: 'Keep the room clean.', note: 'cleanly নয়।' },
        { bn: 'সে ডাক্তার হল।', en: 'She became a doctor.' },
        { bn: 'ঘরটা ফাঁকা পেলাম।', en: 'We found the room empty.' },
      ],
      rightWrong: [
        { wrong: 'They made him as captain.', right: 'They made him captain.', why: 'make-এর পূরকের আগে as নয়।' },
        { wrong: 'Keep the room cleanly.', right: 'Keep the room clean.', why: 'পূরক — adjective।' },
        { wrong: 'She looks beautifully today.', right: 'She looks beautiful today.', why: 'look-এর পরে adjective।' },
      ],
      mistakes: [
        { title: 'call him as, made him as — এই নিয়ম।', body: 'বাংলার "বলে / হিসেবে" থেকে **as** চলে আসে। make, call, name, consider-এর পূরকের আগে as নেই: **They call him Raju. We consider him honest.**' },
        { title: 'পূরকে -ly', body: '**The soup smells deliciously, keep it safely** ✗ → **smells delicious, keep it safe**। ক্রিয়া কীভাবে হল নয় — জিনিসটা কেমন, তাই adjective।' },
      ],
      realLife: 'খবরের শিরোনাম: **"Board appoints Sharmila Das secretary"**, **"Panchayat elects Rahim Sheikh pradhan"** — কর্ম + পূরক, মাঝে কিছু নেই।',
      revision: [
        'কর্তার পূরক: became a doctor, looks tired।',
        'কর্মের পূরক: made him captain, kept it clean।',
        'make / call / name-এর পরে as নয়।',
        'পূরকে adjective, -ly নয়।',
      ],
      items: [
        q('mcq', 1, 'pattern.svoc', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['They made him as captain.', 'They made him captain.', 'They made captain him.'], answer: 1, whyWrong: ['as নয়।', null, 'কর্ম আগে, পূরক পরে।'] }, 'S + V + O + C — এই নিয়ম।'),
        q('mcq', 1, 'pattern.svoc', { prompt: { en: 'Keep the room ___.', bn: 'ঠিক শব্দ বাছো।' }, options: ['cleanly', 'clean', 'cleaning'], answer: 1, whyWrong: ['পূরকে -ly নয়।', null, 'অর্থ বদলে যায়।'] }, 'পূরক — adjective।'),
        q('mcq', 2, 'pattern.svoc', { prompt: { en: 'He looks ___ after the long journey.', bn: 'ঠিক শব্দ বাছো।' }, options: ['tired', 'tiredly', 'tire'], answer: 0, whyWrong: [null, 'look-এর পরে adjective।', 'ক্রিয়া বসে না।'] }, 'look + adjective — এই নিয়ম।'),
        q('mcq', 2, 'pattern.svoc', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Everyone calls him as Raju.', 'Everyone calls him Raju.', 'Everyone calls Raju him.'], answer: 1, whyWrong: ['call-এর পরে as নয়।', null, 'কর্ম আগে।'] }, 'call + কর্ম + নাম।'),
        q('mcq', 3, 'pattern.svoc', { prompt: { bn: 'কোন বাক্যে কর্মের পূরক আছে?' }, options: ['He made her a cake.', 'He made her happy.', 'He made a cake.'], answer: 1, whyWrong: ['her ≠ cake — দুটো কর্ম।', null, 'একটা কর্ম, পূরক নেই।'] }, 'her = happy — পূরক।'),
        q('mcq', 3, 'pattern.svoc', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['The soup smells delicious.', 'We found the door open.', 'Please keep the documents safely in the locker.'], answer: 2, whyWrong: ['ঠিক আছে।', 'ঠিক আছে।', null] }, 'keep … safe — পূরক adjective।'),
        q('fill', 1, 'pattern.svoc', { prompt: { en: 'She became ___ doctor.', bn: '"সে ডাক্তার হল।"' }, accept: ['a'] }, 'became a doctor — এই নিয়ম।'),
        q('fill', 2, 'pattern.svoc', { prompt: { en: 'We found the room ___. (empty)', bn: '"ঘরটা ফাঁকা পেলাম।"' }, accept: ['empty'] }, 'পূরক — adjective।'),
        q('error', 2, 'pattern.svoc', { prompt: TAP, segments: ['The villagers', 'named the baby as', 'Lakshmi.'], wrong: 1, fix: 'named the baby' }, 'name-এর পরে as নয়।'),
        q('error', 3, 'pattern.svoc', { prompt: TAP, segments: ['After the rain', 'the weather turned', 'pleasantly.'], wrong: 2, fix: 'pleasant' }, 'turn + adjective — এই নিয়ম।'),
        q('correct', 2, 'pattern.svoc', { prompt: { en: 'She looks beautifully in that saree.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She looks beautiful in that saree.'] }, 'look + adjective — এই নিয়ম।'),
        q('order', 2, 'pattern.svoc', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "আমরা ওকে সভাপতি নির্বাচিত করলাম।"' }, answer: ['We', 'elected', 'her', 'president'] }, 'S + V + O + C — এই নিয়ম।'),
        q('translate', 3, 'pattern.svoc', { prompt: { bn: 'তারা ওকে অধিনায়ক বানাল।' }, accept: ['They made him captain.', 'They made her captain.', 'They made him the captain.', 'They made her the captain.'] }, 'make + কর্ম + পূরক।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'The five basic patterns', bn: 'বাক্যের পাঁচটি মূল ছাঁচ' },
      minutes: 12,
      concepts: ['pattern.five_patterns'],
      learn: 'ইংরেজির প্রায় প্রতিটা বাক্য এই পাঁচ ছাঁচের একটায় পড়ে (বাকি সব — কীভাবে, কোথায়, কখন — বাড়তি অংশ): **SV** — The baby slept. **SVO** — Rina bought a saree. **SVC** — She became a doctor. **SVOO** — Father gave me a watch. **SVOC** — They made him captain. বাক্য বানানোর আগে ক্রিয়াটা দেখো — ক্রিয়াই ঠিক করে কোন ছাঁচ লাগবে।',
      why: 'ছাঁচগুলো মাথায় থাকলে লম্বা বাক্যেও কাঠামো হারাবে না — আগে কাঠামো, তারপর বাড়তি অংশ। পরীক্ষায় সরাসরি "sentence pattern" জিজ্ঞেস করা হয় কম, কিন্তু error spotting, অনুবাদ আর PQRS-এর পেছনে এই জ্ঞানটাই কাজ করে। আর অনুবাদের সময় কোন ছাঁচ লাগবে বুঝে নিলে শব্দ সাজানো সহজ হয়।',
      concept: `ক্রিয়াকে তিনটে প্রশ্ন করো:
১. কর্ম লাগে? (কী / কাকে) — না → **SV** বা **SVC**
২. linking verb (be, become, seem, look)? — হ্যাঁ → **SVC**
৩. কর্মের পরে আরও কিছু? — দ্বিতীয় কর্ম (কী দিল) → **SVOO**; কর্ম = কিছু (him = captain) → **SVOC**; নইলে **SVO**

বাংলা বাক্য যত লম্বাই হোক, তার মূল কাঠামো এই পাঁচটার একটা।`,
      explain: `**পাঁচ ছাঁচ — এক নজরে:**

| ছাঁচ | উদাহরণ | ক্রিয়ার ধরন |
|---|---|---|
| **SV** | The guests have arrived. | অকর্মক (arrive, sleep, laugh) |
| **SVO** | We discussed the proposal. | সকর্মক (buy, discuss, enter) |
| **SVC** | He looks tired. | linking (be, become, seem, look) |
| **SVOO** | She sent her mother a letter. | give, send, show, tell, buy |
| **SVOC** | We found the room empty. | make, call, elect, find, keep |

**বাড়তি অংশ ছাঁচ বদলায় না:**
"The guests have arrived **at the hall** **at last**." — এখনো **SV**; at the hall, at last বাড়তি।
"Rina bought a saree **from Gariahat** **yesterday**." — এখনো **SVO**।

**একই ক্রিয়া, ভিন্ন ছাঁচ:**

| বাক্য | ছাঁচ |
|---|---|
| She **made** a cake. | SVO |
| She **made** me a cake. | SVOO |
| She **made** me happy. | SVOC |
| The milk **turned** sour. | SVC |
| He **turned** the key. | SVO |

**ছাঁচ চিনে ভুল ধরা:**
- SVO ক্রিয়ায় কর্ম নেই → অসম্পূর্ণ (She bought.)
- SV ক্রিয়ায় সরাসরি কর্ম → ভুল (arrived the station)
- SVC-তে adverb → ভুল (looks beautifully)
- SVOO-তে explain / say → ভুল (explain me)
- SVOC-তে as / -ly → ভুল (made him as, keep it cleanly)

**মনে রাখার উপায়:** পাঁচ ছাঁচের নামগুলো ক্রমে বড় হয় — SV, SVO, SVC, SVOO, SVOC। প্রতিটার একটা করে উদাহরণ মুখস্থ রাখো (slept, bought a saree, became a doctor, gave me a watch, made him captain)।

**পরীক্ষার ফাঁদ:** "He is in the room" — in the room এখানে পূরকের মতো কাজ করছে (be-এর পরে জায়গা)। এমন বাক্যকে কেউ কেউ SVA (adverbial) বলে। পরীক্ষায় পাঁচ ছাঁচের প্রশ্নে বিকল্পগুলো দেখে উত্তর দাও।`,
      rules: [
        { formula: 'SV · SVO · SVC · SVOO · SVOC', note: 'পাঁচ মূল ছাঁচ — ক্রিয়াই ঠিক করে কোনটা।' },
        { formula: 'how / where / when = extra, pattern stays the same', note: 'কীভাবে, কোথায়, কখন — বাড়তি অংশ, ছাঁচ বদলায় না।' },
      ],
      examples: [
        ex('অতিথিরা শেষে হলে এসে পৌঁছলেন।', 'The guests have arrived at the hall at last.', 'SV + বাড়তি।'),
        ex('রিনা কাল গড়িয়াহাট থেকে একটা শাড়ি কিনল।', 'Rina bought a saree from Gariahat yesterday.', 'SVO + বাড়তি।'),
        ex('দুধটা টকে গেল।', 'The milk turned sour.', 'SVC — এই নিয়ম।'),
        ex('সে আমার জন্য একটা কেক বানাল।', 'She made me a cake.', 'SVOO — এই নিয়ম।'),
        ex('সে আমাকে খুশি করল।', 'She made me happy.', 'SVOC — এই নিয়ম।'),
        ex('সে চাবিটা ঘোরাল।', 'He turned the key.', 'SVO — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'দুধটা টকে গেল।', en: 'The milk turned sour.', note: 'SVC — linking turn — এই নিয়ম।' },
        { bn: 'সে আমাকে খুশি করল।', en: 'She made me happy.', note: 'SVOC — এই নিয়ম।' },
        { bn: 'সে আমার জন্য একটা কেক বানাল।', en: 'She made me a cake.' },
        { bn: 'রিনা কাল গড়িয়াহাট থেকে একটা শাড়ি কিনল।', en: 'Rina bought a saree from Gariahat yesterday.' },
      ],
      rightWrong: [
        { wrong: 'She bought from Gariahat yesterday.', right: 'She bought a saree from Gariahat yesterday.', why: 'SVO — কর্ম লাগবে।' },
        { wrong: 'The milk turned sourly.', right: 'The milk turned sour.', why: 'SVC — adjective — এই নিয়ম।' },
        { wrong: 'She made me as happy.', right: 'She made me happy.', why: 'SVOC — as নয়।' },
      ],
      mistakes: [
        { title: 'বাড়তি অংশকে কর্ম ভাবা', body: '**He lives in Kolkata** — in Kolkata কর্ম নয় (live অকর্মক)। কর্ম চিনতে preposition ছাড়া "কী / কাকে"-র উত্তর খোঁজো।' },
        { title: 'ক্রিয়ার ছাঁচ না দেখে বাক্য গড়া', body: 'একই অর্থের দুই ক্রিয়া — **tell** (SVOO: told me the news) আর **say** (SVO: said the news ✗ / said that…)। আগে ক্রিয়ার ছাঁচ, তারপর বাক্য।' },
      ],
      realLife: 'নিজের পরিচয়ের অনুচ্ছেদে পাঁচ ছাঁচই আসে: **"I was born in Bankura (SV+). I teach mathematics (SVO). I am a teacher (SVC). My students give me respect (SVOO). They call me Dada (SVOC)."**',
      revision: [
        'SV, SVO, SVC, SVOO, SVOC — এই নিয়ম।',
        'ক্রিয়াই ছাঁচ ঠিক করে।',
        'কীভাবে, কোথায়, কখন — বাড়তি।',
        'একই ক্রিয়া একাধিক ছাঁচে বসতে পারে।',
      ],
      items: [
        q('mcq', 1, 'pattern.five_patterns', { prompt: { en: 'The guests have arrived at the hall.', bn: 'বাক্যটির মূল ছাঁচ কোনটি?' }, options: ['SV', 'SVO', 'SVOO', 'SVC'], answer: 0, whyWrong: [null, 'arrive অকর্মক — কর্ম নেই।', 'কর্ম নেই।', 'linking verb নয়।'] }, 'at the hall বাড়তি — SV।'),
        q('mcq', 1, 'pattern.five_patterns', { prompt: { en: 'She became a doctor.', bn: 'বাক্যটির মূল ছাঁচ কোনটি?' }, options: ['SVO', 'SVC', 'SVOC', 'SV'], answer: 1, whyWrong: ['she = doctor — কর্ম নয়, পূরক।', null, 'কর্ম নেই।', 'পূরক আছে।'] }, 'become — linking, SVC — এই নিয়ম।'),
        q('mcq', 2, 'pattern.five_patterns', { prompt: { en: 'She sent her mother a letter.', bn: 'বাক্যটির মূল ছাঁচ কোনটি?' }, options: ['SVO', 'SVOC', 'SVOO', 'SVC'], answer: 2, whyWrong: ['দুটো কর্ম আছে।', 'mother ≠ letter — পূরক নয়।', null, 'linking verb নয়।'] }, 'ব্যক্তি + জিনিস — SVOO।'),
        q('mcq', 2, 'pattern.five_patterns', { prompt: { en: 'We found the room empty.', bn: 'বাক্যটির মূল ছাঁচ কোনটি?' }, options: ['SVOO', 'SVOC', 'SVC', 'SVO'], answer: 1, whyWrong: ['empty কর্ম নয়।', null, 'কর্ম আছে।', 'empty বাদ দিলে অর্থ বদলায়।'] }, 'room = empty — SVOC — এই নিয়ম।'),
        q('mcq', 3, 'pattern.five_patterns', { prompt: { bn: 'কোন বাক্যটি SVOO?' }, options: ['She made me happy.', 'She made me a cake.', 'She made a cake.'], answer: 1, whyWrong: ['me = happy — SVOC — এই নিয়ম।', null, 'একটা কর্ম — SVO।'] }, 'me ≠ cake — দুটো কর্ম।'),
        q('mcq', 3, 'pattern.five_patterns', { prompt: { bn: 'কোন বাক্যটি SVC?' }, options: ['He turned the key.', 'The milk turned sour.', 'He turned to me.'], answer: 1, whyWrong: ['the key — কর্ম, SVO।', null, 'to me বাড়তি — SV।'] }, 'milk = sour — SVC — এই নিয়ম।'),
        q('fill', 1, 'pattern.five_patterns', { prompt: { en: 'Rina bought ___ saree from Gariahat.', bn: '"রিনা গড়িয়াহাট থেকে একটা শাড়ি কিনল।" (SVO)' }, accept: ['a'] }, 'কর্ম — a saree।'),
        q('fill', 2, 'pattern.five_patterns', { prompt: { en: 'The milk turned ___. (sour)', bn: '"দুধটা টকে গেল।" (SVC)' }, accept: ['sour'] }, 'পূরক — adjective।'),
        q('error', 2, 'pattern.five_patterns', { prompt: TAP, segments: ['The fresh bread', 'smells nicely', 'this morning.'], wrong: 1, fix: 'smells nice' }, 'SVC — adjective — এই নিয়ম।'),
        q('error', 3, 'pattern.five_patterns', { prompt: TAP, segments: ['The committee', 'considered him as', 'the best candidate.'], wrong: 1, fix: 'considered him' }, 'SVOC — consider-এর পরে as নয়।'),
        q('correct', 2, 'pattern.five_patterns', { prompt: { en: 'The clerk explained me the form.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The clerk explained the form to me.'] }, 'explain — SVOO নয়।'),
        q('order', 3, 'pattern.five_patterns', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "সে আমার জন্য একটা কেক বানাল।" (SVOO)' }, answer: ['She', 'made', 'me', 'a cake'] }, 'কর্তা + ক্রিয়া + ব্যক্তি + জিনিস।'),
        q('translate', 2, 'pattern.five_patterns', { prompt: { bn: 'দুধটা টকে গেল।' }, accept: ['The milk turned sour.', 'The milk went sour.', 'The milk has turned sour.', 'The milk has gone sour.', 'The milk got spoiled.', 'The milk went bad.'] }, 'SVC — turn / go + sour — এই নিয়ম।'),
      ],
    }),
  ],
};
