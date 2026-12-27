'use strict';

/**
 * L4-10 Advanced Prepositions. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: fixed prepositions after verbs (agree with / to, depend on, consist of), after adjectives (afraid of,
 * good at, angry with / at), after nouns (reason for, interest in, effect on); pairs that are commonly misused
 * (between / among, beside / besides, in / into, since / for, by / with); and verbs that take no preposition
 * (discuss, enter, reach, marry). L1-06 and L0-10 cover the basics of place and time.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-10-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-10',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'উচ্চতর preposition: ক্রিয়ার পরে নির্দিষ্ট preposition (depend on, consist of, agree with / to), বিশেষণের পরে (afraid of, good at, angry with), নামপদের পরে (reason for, interest in), যে জোড়াগুলো গুলিয়ে যায় (between / among, beside / besides, in / into), আর যে ক্রিয়ার পরে preposition বসে না (discuss, enter, reach, marry)।',
    en: 'Fixed prepositions after verbs, adjectives and nouns, confusing pairs, and verbs that take no preposition.',
  },
  prerequisites: ['L1-06', 'L4-07'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Verb + preposition', bn: 'ক্রিয়ার পরে নির্দিষ্ট preposition' },
      minutes: 14,
      concepts: ['prep.verb'],
      learn: 'অনেক ক্রিয়ার সঙ্গে একটা **নির্দিষ্ট preposition** জোড়া থাকে — এগুলো নিয়ম দিয়ে নয়, **জোড়া হিসেবে মুখস্থ** করতে হয়: **depend on**, **consist of**, **belong to**, **listen to**, **wait for**, **apply for**, **insist on**, **suffer from**, **refer to**। কিছু ক্রিয়ার preposition বদলালে অর্থ বদলায়: **agree with** (মানুষের সঙ্গে একমত) / **agree to** (প্রস্তাবে রাজি)।',
      why: 'SSC, WBCS, ব্যাংক — সব পরীক্ষার fill in the blanks আর error spotting-এ preposition সবচেয়ে বড় অংশ। বাংলার "-র ওপর নির্ভর করে", "-তে ভোগে" থেকে আক্ষরিক অনুবাদে ছাত্রছাত্রীরা "depend upon / on" ঠিক লেখে, কিন্তু "suffer with", "consist from", "listen me" জাতীয় ভুল খুব চেনা।',
      concept: `**চেনা জোড়া**

| ক্রিয়া + preposition | অর্থ | উদাহরণ |
|---|---|---|
| depend on / upon | নির্ভর করা | It **depends on** the weather. |
| consist of | গঠিত হওয়া | The team **consists of** eleven players. |
| belong to | কারও হওয়া | This bag **belongs to** me. |
| listen to | শোনা | **Listen to** me. |
| wait for | অপেক্ষা করা | I am **waiting for** the bus. |
| apply for | আবেদন করা | She **applied for** the job. |
| suffer from | ভোগা | He is **suffering from** fever. |
| insist on | জোর করা | He **insisted on** paying. |
| refer to | উল্লেখ করা | **Refer to** page 10. |
| prefer … to | বেশি পছন্দ | I **prefer** tea **to** coffee. |

**preposition বদলালে অর্থ বদলায়**
| জোড়া | অর্থ |
|---|---|
| agree **with** (মানুষ) | একমত — I agree with you. |
| agree **to** (প্রস্তাব) | রাজি — He agreed to my plan. |
| agree **on** (বিষয়) | একমত হওয়া — We agreed on the date. |`,
      explain: `**আরও জোড়া:**
| জোড়া | উদাহরণ |
|---|---|
| look after (দেখাশোনা) | She **looks after** her parents. |
| look for (খোঁজা) | I am **looking for** my keys. |
| look into (তদন্ত) | The police will **look into** the matter. |
| account for (ব্যাখ্যা দেওয়া) | He could not **account for** the loss. |
| comply with (মেনে চলা) | You must **comply with** the rules. |
| deal with (সামলানো) | She **deals with** customers. |
| differ from (আলাদা) | My view **differs from** yours. |
| die of (রোগে) / die from (আঘাতে) | He **died of** cancer. |
| abide by (মেনে চলা) | We must **abide by** the law. |

**apply to বনাম apply for:** apply **to** the office (কার কাছে) **for** a job (কীসের জন্য)।

**preposition-এর পরে ক্রিয়া হলে -ing (L4-07):** insist **on going**, succeed **in passing**।

এই জোড়াগুলো শেখার সবচেয়ে ভালো উপায় হলো পুরো জোড়াটাকে একটা শব্দ ভেবে মুখস্থ করা — "depend-on", "consist-of"। খবরের কাগজ পড়ার সময় এমন জোড়া চোখে পড়লে খাতায় লিখে রাখো, আর সপ্তাহে একবার নিজের বাক্য বানিয়ে ঝালিয়ে নাও।

**মনে রাখার উপায়:** "ক্রিয়া আর preposition — একসঙ্গে মুখস্থ, আলাদা নয়।"

**পরীক্ষার ফাঁদ:** "He is suffering with fever." → **He is suffering from fever.**`,
      rules: [
        { formula: 'depend on · consist of · belong to · suffer from · insist on', note: 'ক্রিয়ার সঙ্গে নির্দিষ্ট preposition।' },
        { formula: 'agree with (person) · agree to (proposal) · agree on (matter)', note: 'preposition বদলালে অর্থ বদলায়।' },
      ],
      examples: [
        ex('সবকিছু আবহাওয়ার ওপর নির্ভর করে।', 'Everything depends on the weather.', 'depend on — মনে রাখো।'),
        ex('দলটা এগারোজন খেলোয়াড় নিয়ে গঠিত।', 'The team consists of eleven players.', 'consist of — মনে রাখো।'),
        ex('সে জ্বরে ভুগছে।', 'He is suffering from fever.', 'suffer from — মনে রাখো।'),
        ex('আমি তোমার সঙ্গে একমত।', 'I agree with you.', 'মানুষ — agree with।'),
        ex('সে আমার পরিকল্পনায় রাজি হল।', 'He agreed to my plan.', 'প্রস্তাব — agree to।'),
        ex('পুলিশ ব্যাপারটা তদন্ত করবে।', 'The police will look into the matter.', 'look into — মনে রাখো।'),
      ],
      translate: [
        { bn: 'সে জ্বরে ভুগছে।', en: 'He is suffering from fever.', literal: 'He is suffering with fever.', note: 'suffer from — মনে রাখো।' },
        { bn: 'সে আমার পরিকল্পনায় রাজি হল।', en: 'He agreed to my plan.', note: 'প্রস্তাবে রাজি — agree to।' },
        { bn: 'আমি বাসের জন্য অপেক্ষা করছি।', en: 'I am waiting for the bus.' },
        { bn: 'এই ব্যাগটা আমার।', en: 'This bag belongs to me.' },
      ],
      rightWrong: [
        { wrong: 'He is suffering with fever.', right: 'He is suffering from fever.', why: 'suffer from — মনে রাখো।' },
        { wrong: 'The team consists from eleven players.', right: 'The team consists of eleven players.', why: 'consist of — মনে রাখো।' },
        { wrong: 'I agree to you.', right: 'I agree with you.', why: 'মানুষের সঙ্গে agree with।' },
      ],
      mistakes: [
        { title: 'listen me / wait me — ভুল ব্যবহার', body: '**listen me, wait me** ভুল — **listen to me, wait for me।**' },
        { title: 'die with — ভুল ব্যবহার', body: '**He died with cholera.** ভুল — রোগে **died of।**' },
      ],
      realLife: 'আবেদনপত্রে: **"I wish to apply for the post of clerk. I agree to abide by the rules of the office. The selection will depend on the interview."**',
      revision: [
        'depend on, consist of, belong to, listen to, wait for — মনে রাখো।',
        'suffer from, insist on, apply for, refer to — মনে রাখো।',
        'agree with (মানুষ), agree to (প্রস্তাব), agree on (বিষয়)।',
        'look after, look for, look into — অর্থ আলাদা।',
      ],
      items: [
        q('mcq', 1, 'prep.verb', { prompt: { en: 'Everything depends ___ the weather.', bn: 'ঠিক preposition বাছো।' }, options: ['of', 'on', 'from'], answer: 1, whyWrong: ['depend-এর সঙ্গে of নয়।', null, 'from নয়।'] }, 'depend on — এই নিয়ম।'),
        q('mcq', 1, 'prep.verb', { prompt: { en: 'He is suffering ___ fever.', bn: 'ঠিক preposition বাছো।' }, options: ['with', 'from', 'by'], answer: 1, whyWrong: ['with নয়।', null, 'by নয়।'] }, 'suffer from — এই নিয়ম।'),
        q('mcq', 2, 'prep.verb', { prompt: { en: 'He agreed ___ my plan.', bn: 'প্রস্তাবে রাজি।' }, options: ['with', 'to', 'on'], answer: 1, whyWrong: ['with — মানুষের সঙ্গে।', null, 'on — বিষয়ে একমত।'] }, 'প্রস্তাব — agree to।'),
        q('mcq', 2, 'prep.verb', { prompt: { en: 'The team consists ___ eleven players.', bn: 'ঠিক preposition বাছো।' }, options: ['of', 'in', 'from'], answer: 0, whyWrong: [null, 'consist in — অন্য অর্থ।', 'from নয়।'] }, 'consist of — এই নিয়ম।'),
        q('mcq', 3, 'prep.verb', { prompt: { en: 'The police will look ___ the matter.', bn: '"তদন্ত করবে"' }, options: ['after', 'for', 'into'], answer: 2, whyWrong: ['after — দেখাশোনা।', 'for — খোঁজা।', null] }, 'তদন্ত — look into।'),
        q('mcq', 3, 'prep.verb', { prompt: { en: 'He died ___ cancer.', bn: 'রোগে মৃত্যু।' }, options: ['from', 'of', 'with'], answer: 1, whyWrong: ['from — আঘাতে বেশি।', null, 'with নয়।'] }, 'রোগে — die of।'),
        q('fill', 1, 'prep.verb', { prompt: { en: 'This bag belongs ___ me.', bn: 'ঠিক preposition লেখো।' }, accept: ['to'] }, 'belong to — এই নিয়ম।'),
        q('fill', 2, 'prep.verb', { prompt: { en: 'You must comply ___ the rules.', bn: 'ঠিক preposition লেখো।' }, accept: ['with'] }, 'comply with — এই নিয়ম।'),
        q('error', 2, 'prep.verb', { prompt: TAP, segments: ['Please listen', 'me carefully', 'before you answer.'], wrong: 1, fix: 'to me carefully' }, 'listen to — এই নিয়ম।'),
        q('error', 3, 'prep.verb', { prompt: TAP, segments: ['My opinion', 'differs with', 'yours on this matter.'], wrong: 1, fix: 'differs from' }, 'differ from — এই নিয়ম।'),
        q('correct', 2, 'prep.verb', { prompt: { en: 'I agree to you completely.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I agree with you completely.', 'I completely agree with you.'] }, 'মানুষ — agree with।'),
        q('translate', 2, 'prep.verb', { prompt: { bn: 'সে জ্বরে ভুগছে।' }, accept: ['He is suffering from fever.', 'She is suffering from fever.', 'He is suffering from a fever.', 'She is suffering from a fever.'] }, 'suffer from — এই নিয়ম।'),
        q('translate', 3, 'prep.verb', { prompt: { bn: 'সে চাকরির জন্য আবেদন করেছে।' }, accept: ['He has applied for the job.', 'She has applied for the job.', 'He applied for the job.', 'She applied for the job.', 'He has applied for a job.', 'She has applied for a job.'] }, 'apply for — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Adjective + preposition', bn: 'বিশেষণের পরে নির্দিষ্ট preposition' },
      minutes: 12,
      concepts: ['prep.adjective'],
      learn: 'বিশেষণের পরেও নির্দিষ্ট preposition বসে: **afraid of**, **fond of**, **proud of**, **good at**, **bad at**, **interested in**, **famous for**, **responsible for**, **married to**, **similar to**, **different from**, **full of**, **tired of** (বিরক্ত)। কিছু বিশেষণে মানুষ আর জিনিসে আলাদা: **angry with** (মানুষ) / **angry at / about** (ঘটনা); **good at** (দক্ষ) / **good to / for** (ভালো ব্যবহার / উপকারী)।',
      why: '"She is married with a doctor", "He is good in maths", "I am interested on music" — এগুলো বাঙালি ছাত্রছাত্রীদের খুব চেনা ভুল, আর পরীক্ষায় ঠিক এগুলোই আসে। কথায় আর লেখায় এই জোড়াগুলো প্রতিদিন লাগে।',
      concept: `**বিশেষণ + preposition**

| জোড়া | উদাহরণ |
|---|---|
| afraid of | She is **afraid of** dogs. |
| fond of | He is **fond of** music. |
| proud of | We are **proud of** you. |
| good at / bad at | She is **good at** maths. |
| interested in | I am **interested in** history. |
| famous for | Darjeeling is **famous for** tea. |
| responsible for | Who is **responsible for** this? |
| married to | She is **married to** a doctor. |
| similar to | Your bag is **similar to** mine. |
| different from | This is **different from** that. |
| full of | The room was **full of** smoke. |
| tired of (বিরক্ত) / tired from (ক্লান্ত) | I am **tired of** waiting. |

**মানুষ বনাম জিনিস**
| মানুষ | ঘটনা / জিনিস |
|---|---|
| angry **with** him | angry **at / about** the delay |
| annoyed **with** her | annoyed **at / about** the noise |`,
      explain: `**আরও জোড়া:**
| জোড়া | উদাহরণ |
|---|---|
| aware of | Are you **aware of** the rules? |
| capable of | He is **capable of** doing it. |
| jealous of | She is **jealous of** her sister. |
| keen on | He is **keen on** football. |
| absent from | He was **absent from** school. |
| devoted to | She is **devoted to** her work. |
| sure of / about | I am **sure of** his honesty. |
| satisfied with | Are you **satisfied with** the result? |
| ashamed of | He was **ashamed of** his behaviour. |

**good-এর তিন রূপ:**
- good **at** (দক্ষ): She is good **at** drawing.
- good **to** (ভালো ব্যবহার): He was good **to** me.
- good **for** (উপকারী): Milk is good **for** health.

**tired of বনাম tired from:**
- I am **tired of** his complaints. (বিরক্ত)
- I am **tired from** the long walk. (শারীরিক ক্লান্তি)

বিশেষণ শেখার সময় সঙ্গে সঙ্গে তার preposition-টাও শিখে নাও — "afraid" না শিখে "afraid of" শেখো। অভিধানে শব্দ খুঁজলে উদাহরণ বাক্যে preposition দেখা যায়, সেটাও খাতায় লিখে রাখো।

এই জোড়াগুলো মনে রাখার জন্য ছোট ছোট দল বানিয়ে নাও। ভয়, ভালোবাসা, গর্ব, লজ্জা, ঈর্ষা — মনের অনুভূতি বোঝানো বেশিরভাগ বিশেষণের পরে of বসে। দক্ষতা বা অদক্ষতা বোঝাতে at বসে, যেমন খেলায় ভালো বা গানে খারাপ। আগ্রহ বোঝাতে in, আর খ্যাতি বা দায়িত্ব বোঝাতে for। বিয়ে, মিল আর নিষ্ঠা বোঝাতে to বসে। রাগ বা বিরক্তি মানুষের ওপর হলে with, কোনো ঘটনার ওপর হলে at বা about। প্রতিদিন নিজের সম্পর্কে দুটো করে বাক্য বানাও — কীসে ভালো, কীসে ভয় পাও, কীসে আগ্রহ — তাহলে জোড়াগুলো নিজের অভিজ্ঞতার সঙ্গে জুড়ে যাবে আর সহজে ভুলবে না।

**মনে রাখার উপায়:** "afraid / fond / proud / full — of; good / bad — at; interested — in; married — to।"

**পরীক্ষার ফাঁদ:** "She is married with a doctor." → **She is married to a doctor.**`,
      rules: [
        { formula: 'afraid / fond / proud / full / aware + of · good / bad + at · interested + in', note: 'বিশেষণের নির্দিষ্ট preposition।' },
        { formula: 'angry with (person) · angry at / about (thing) · married to', note: 'মানুষ আর জিনিসে আলাদা।' },
      ],
      examples: [
        ex('সে কুকুরকে ভয় পায়।', 'She is afraid of dogs.', 'afraid of — মনে রাখো।'),
        ex('সে অঙ্কে ভালো।', 'She is good at maths.', 'good at — মনে রাখো।'),
        ex('আমার ইতিহাসে আগ্রহ আছে।', 'I am interested in history.', 'interested in — মনে রাখো।'),
        ex('দার্জিলিং চায়ের জন্য বিখ্যাত।', 'Darjeeling is famous for tea.', 'famous for — মনে রাখো।'),
        ex('সে একজন ডাক্তারকে বিয়ে করেছে।', 'She is married to a doctor.', 'married to — মনে রাখো।'),
        ex('বাবা আমার ওপর রেগে আছেন।', 'Father is angry with me.', 'মানুষ — angry with।'),
      ],
      translate: [
        { bn: 'সে একজন ডাক্তারকে বিয়ে করেছে।', en: 'She is married to a doctor.', literal: 'She is married with a doctor.', note: 'married to — মনে রাখো।' },
        { bn: 'আমি অপেক্ষা করতে করতে বিরক্ত।', en: 'I am tired of waiting.', note: 'বিরক্ত — tired of।' },
        { bn: 'সে অঙ্কে ভালো।', en: 'She is good at maths.' },
        { bn: 'আমরা তোমার জন্য গর্বিত।', en: 'We are proud of you.' },
      ],
      rightWrong: [
        { wrong: 'She is married with a doctor.', right: 'She is married to a doctor.', why: 'married to — মনে রাখো।' },
        { wrong: 'He is good in maths.', right: 'He is good at maths.', why: 'দক্ষতায় good at।' },
        { wrong: 'I am angry on him.', right: 'I am angry with him.', why: 'মানুষ — angry with।' },
      ],
      mistakes: [
        { title: 'interested on / for — ভুল ব্যবহার', body: '**interested on music** ভুল — **interested in music।**' },
        { title: 'different than — পরীক্ষায় এড়াও', body: 'পরীক্ষায় **different from** লেখো — different than আমেরিকান কথ্য রূপ।' },
      ],
      realLife: 'পরিচয় দিতে: **"I am interested in computers and good at mathematics. My parents are proud of my results, but I am not satisfied with my English yet."**',
      revision: [
        'afraid, fond, proud, full, aware, capable, tired — of — মনে রাখো।',
        'good / bad — at; interested — in; famous / responsible — for — মনে রাখো।',
        'married / similar / devoted — to; different — from — মনে রাখো।',
        'angry with (মানুষ), angry at / about (ঘটনা)।',
      ],
      items: [
        q('mcq', 1, 'prep.adjective', { prompt: { en: 'She is afraid ___ dogs.', bn: 'ঠিক preposition বাছো।' }, options: ['from', 'of', 'with'], answer: 1, whyWrong: ['from নয়।', null, 'with নয়।'] }, 'afraid of — এই নিয়ম।'),
        q('mcq', 1, 'prep.adjective', { prompt: { en: 'She is good ___ maths.', bn: 'দক্ষতা।' }, options: ['in', 'at', 'on'], answer: 1, whyWrong: ['পরীক্ষায় good at।', null, 'on নয়।'] }, 'good at — এই নিয়ম।'),
        q('mcq', 2, 'prep.adjective', { prompt: { en: 'She is married ___ a doctor.', bn: 'ঠিক preposition বাছো।' }, options: ['with', 'to', 'by'], answer: 1, whyWrong: ['married with নয়।', null, 'by নয়।'] }, 'married to — এই নিয়ম।'),
        q('mcq', 2, 'prep.adjective', { prompt: { en: 'Father is angry ___ me.', bn: 'মানুষের ওপর রাগ।' }, options: ['with', 'at', 'on'], answer: 0, whyWrong: [null, 'at — ঘটনা বা জিনিস।', 'on নয়।'] }, 'মানুষ — angry with।'),
        q('mcq', 3, 'prep.adjective', { prompt: { en: 'I am tired ___ his complaints.', bn: '"বিরক্ত"' }, options: ['from', 'of', 'with'], answer: 1, whyWrong: ['from — শারীরিক ক্লান্তি।', null, 'with নয়।'] }, 'বিরক্ত — tired of।'),
        q('mcq', 3, 'prep.adjective', { prompt: { en: 'Milk is good ___ health.', bn: '"উপকারী"' }, options: ['at', 'for', 'to'], answer: 1, whyWrong: ['at — দক্ষতা।', null, 'to — ভালো ব্যবহার।'] }, 'উপকারী — good for।'),
        q('fill', 1, 'prep.adjective', { prompt: { en: 'I am interested ___ history.', bn: 'ঠিক preposition লেখো।' }, accept: ['in'] }, 'interested in — এই নিয়ম।'),
        q('fill', 2, 'prep.adjective', { prompt: { en: 'Darjeeling is famous ___ its tea.', bn: 'ঠিক preposition লেখো।' }, accept: ['for'] }, 'famous for — এই নিয়ম।'),
        q('error', 2, 'prep.adjective', { prompt: TAP, segments: ['My younger brother', 'is very fond for', 'sweets.'], wrong: 1, fix: 'is very fond of' }, 'fond of — এই নিয়ম।'),
        q('error', 3, 'prep.adjective', { prompt: TAP, segments: ['The new syllabus', 'is quite different than', 'the old one.'], wrong: 1, fix: 'is quite different from' }, 'different from — এই নিয়ম।'),
        q('correct', 2, 'prep.adjective', { prompt: { en: 'He is good in drawing.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He is good at drawing.'] }, 'good at — এই নিয়ম।'),
        q('translate', 2, 'prep.adjective', { prompt: { bn: 'আমরা তোমার জন্য গর্বিত।' }, accept: ['We are proud of you.'] }, 'proud of — এই নিয়ম।'),
        q('translate', 3, 'prep.adjective', { prompt: { bn: 'সে একজন ডাক্তারকে বিয়ে করেছে।' }, accept: ['She is married to a doctor.', 'She has married a doctor.', 'She married a doctor.', 'He is married to a doctor.', 'He has married a doctor.', 'He married a doctor.'] }, 'married to / married (no preposition) — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Noun + preposition', bn: 'নামপদের পরে নির্দিষ্ট preposition' },
      minutes: 10,
      concepts: ['prep.noun'],
      learn: 'নামপদের পরেও নির্দিষ্ট preposition আসে, আর অনেক সময় তা ক্রিয়ার preposition থেকে **আলাদা**: **reason for**, **cause of**, **interest in**, **effect on**, **solution to**, **answer to**, **key to**, **demand for**, **respect for**, **increase in**, **attack on**, **relationship with / between**। যেমন — ক্রিয়ায় **depend on**, নামপদে **dependence on**; কিন্তু ক্রিয়ায় **answer** (preposition নেই), নামপদে **answer to**।',
      why: 'প্রবন্ধ, প্রতিবেদন আর চিঠিতে নামপদ + preposition খুব বেশি আসে: "the reason for the delay", "a solution to the problem", "an increase in prices"। পরীক্ষায় "solution of the problem", "reason of", "answer of" — এগুলো ভুল হিসেবে দেওয়া থাকে।',
      concept: `**নামপদ + preposition**

| জোড়া | উদাহরণ |
|---|---|
| reason for | What is the **reason for** the delay? |
| cause of | the **cause of** the accident |
| solution to | a **solution to** the problem |
| answer to | the **answer to** this question |
| key to | the **key to** success |
| effect on | the **effect** of TV **on** children |
| interest in | his **interest in** music |
| demand for | a great **demand for** rice |
| respect for | **respect for** elders |
| increase / decrease in | an **increase in** prices |
| attack on | an **attack on** the village |
| relationship with | his **relationship with** his boss |

**ক্রিয়া বনাম নামপদ — preposition আলাদা হতে পারে**
| ক্রিয়া | নামপদ |
|---|---|
| answer the question | the answer **to** the question |
| discuss the plan | a discussion **about / on** the plan |
| affect children | an effect **on** children |`,
      explain: `**reason for বনাম cause of:**
- the **reason for** his absence (কেন — ব্যাখ্যা)
- the **cause of** the fire (কী ঘটিয়েছে — উৎস)

**increase in বনাম increase of:**
- an increase **in** prices (কীসে বাড়ল)
- an increase **of** 10% (কত বাড়ল)

**between বনাম with (সম্পর্কে):**
- the relationship **between** India and Nepal (দুই পক্ষ)
- India's relationship **with** Nepal (এক পক্ষ থেকে)

**need / demand:** a **need for** water / a **demand for** jobs।

**আরও:**
| জোড়া | উদাহরণ |
|---|---|
| lack of | a **lack of** money |
| access to | **access to** clean water |
| approach to | a new **approach to** teaching |
| advantage of / over | the **advantage of** a car / an advantage **over** others |
| invitation to | an **invitation to** the wedding |

প্রবন্ধ লেখার সময় এই জোড়াগুলো খুব কাজে লাগে, কারণ নামপদ দিয়ে লেখা বাক্য আনুষ্ঠানিক শোনায়। "Prices have increased" না লিখে "There has been an increase in prices" — দুটোই ঠিক, তবে দ্বিতীয়টা প্রতিবেদনের ভাষা।

নামপদের preposition শেখার একটা সহজ কৌশল হলো প্রশ্ন করা — এই নামপদটা কীসের দিকে ইঙ্গিত করছে? সমাধান, উত্তর আর চাবি কোনো একটা সমস্যার দিকে এগিয়ে যায়, তাই তাদের পরে to বসে। প্রভাব কোনো কিছুর ওপর পড়ে, তাই on বসে। আগ্রহ আর বৃদ্ধি কোনো বিষয়ের ভেতরে ঘটে, তাই in বসে। কারণ ব্যাখ্যা দেয় কেন, তাই for; আর উৎস বোঝালে of। এই যুক্তি সব জায়গায় খাটে না, তবে বেশিরভাগ চেনা জোড়া মনে রাখতে সাহায্য করে। নিয়মিত সংবাদপত্রের সম্পাদকীয় পড়লে এই জোড়াগুলো বারবার চোখে পড়বে, আর ধীরে ধীরে কানে সঠিক রূপটাই স্বাভাবিক শোনাবে।

**মনে রাখার উপায়:** "reason for, cause of, solution / answer / key to, effect on, interest / increase in।"

**পরীক্ষার ফাঁদ:** "We must find a solution of this problem." → **a solution to this problem.**`,
      rules: [
        { formula: 'reason for · cause of · solution / answer / key to · effect on', note: 'নামপদের নির্দিষ্ট preposition।' },
        { formula: 'increase in (what) · increase of (how much)', note: 'অর্থ অনুযায়ী preposition।' },
      ],
      examples: [
        ex('দেরির কারণ কী?', 'What is the reason for the delay?', 'reason for — মনে রাখো।'),
        ex('দুর্ঘটনার কারণ এখনও জানা যায়নি।', 'The cause of the accident is not yet known.', 'cause of — মনে রাখো।'),
        ex('এই সমস্যার একটা সমাধান খুঁজতে হবে।', 'We must find a solution to this problem.', 'solution to — মনে রাখো।'),
        ex('শিশুদের ওপর টিভির প্রভাব', 'the effect of television on children', 'effect on — মনে রাখো।'),
        ex('দাম বেড়েছে।', 'There has been an increase in prices.', 'increase in — মনে রাখো।'),
        ex('বড়দের প্রতি শ্রদ্ধা রাখো।', 'Have respect for elders.', 'respect for — মনে রাখো।'),
      ],
      translate: [
        { bn: 'এই সমস্যার একটা সমাধান খুঁজতে হবে।', en: 'We must find a solution to this problem.', literal: 'We must find a solution of this problem.', note: 'solution to — মনে রাখো।' },
        { bn: 'দেরির কারণ কী?', en: 'What is the reason for the delay?', note: 'reason for — মনে রাখো।' },
        { bn: 'পরিশ্রমই সাফল্যের চাবিকাঠি।', en: 'Hard work is the key to success.' },
        { bn: 'চালের চাহিদা অনেক বেড়েছে।', en: 'There is a great demand for rice.' },
      ],
      rightWrong: [
        { wrong: 'We must find a solution of this problem.', right: 'We must find a solution to this problem.', why: 'solution to — মনে রাখো।' },
        { wrong: 'What is the reason of the delay?', right: 'What is the reason for the delay?', why: 'reason for — মনে রাখো।' },
        { wrong: 'Hard work is the key of success.', right: 'Hard work is the key to success.', why: 'key to — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'answer of — ভুল ব্যবহার', body: '**the answer of this question** ভুল — **the answer to this question।**' },
        { title: 'effect over — ভুল ব্যবহার', body: '**effect over children** ভুল — **effect on children।**' },
      ],
      realLife: 'প্রতিবেদনে: **"The main cause of the flood was heavy rain. There has been a sharp increase in the price of vegetables. The government is looking for a solution to the problem."**',
      revision: [
        'reason for, cause of — মনে রাখো।',
        'solution to, answer to, key to — মনে রাখো।',
        'effect on, interest in, increase in, demand for — মনে রাখো।',
        'ক্রিয়া আর নামপদের preposition আলাদা হতে পারে।',
      ],
      items: [
        q('mcq', 1, 'prep.noun', { prompt: { en: 'What is the reason ___ the delay?', bn: 'ঠিক preposition বাছো।' }, options: ['of', 'for', 'to'], answer: 1, whyWrong: ['reason of নয়।', null, 'to নয়।'] }, 'reason for — এই নিয়ম।'),
        q('mcq', 1, 'prep.noun', { prompt: { en: 'Hard work is the key ___ success.', bn: 'ঠিক preposition বাছো।' }, options: ['of', 'to', 'for'], answer: 1, whyWrong: ['key of নয়।', null, 'for নয়।'] }, 'key to — এই নিয়ম।'),
        q('mcq', 2, 'prep.noun', { prompt: { en: 'We must find a solution ___ this problem.', bn: 'ঠিক preposition বাছো।' }, options: ['of', 'to', 'for'], answer: 1, whyWrong: ['পরীক্ষায় solution to।', null, 'for নয়।'] }, 'solution to — এই নিয়ম।'),
        q('mcq', 2, 'prep.noun', { prompt: { en: 'the effect of television ___ children', bn: 'ঠিক preposition বাছো।' }, options: ['over', 'on', 'to'], answer: 1, whyWrong: ['over নয়।', null, 'to নয়।'] }, 'effect on — এই নিয়ম।'),
        q('mcq', 3, 'prep.noun', { prompt: { en: 'There has been an increase ___ prices.', bn: 'কীসে বেড়েছে।' }, options: ['of', 'in', 'on'], answer: 1, whyWrong: ['of — কত বেড়েছে।', null, 'on নয়।'] }, 'কীসে — increase in।'),
        q('mcq', 3, 'prep.noun', { prompt: { en: 'The cause ___ the fire is not known.', bn: 'ঠিক preposition বাছো।' }, options: ['of', 'for', 'to'], answer: 0, whyWrong: [null, 'cause-এর পরে of।', 'to নয়।'] }, 'cause of — এই নিয়ম।'),
        q('fill', 1, 'prep.noun', { prompt: { en: 'Have respect ___ your elders.', bn: 'ঠিক preposition লেখো।' }, accept: ['for'] }, 'respect for — এই নিয়ম।'),
        q('fill', 2, 'prep.noun', { prompt: { en: 'There is a great demand ___ rice.', bn: 'ঠিক preposition লেখো।' }, accept: ['for'] }, 'demand for — এই নিয়ম।'),
        q('error', 2, 'prep.noun', { prompt: TAP, segments: ['Nobody knew', 'the answer of', 'the last question.'], wrong: 1, fix: 'the answer to' }, 'answer to — এই নিয়ম।'),
        q('error', 3, 'prep.noun', { prompt: TAP, segments: ['Mobile phones have', 'a strong effect over', 'young minds.'], wrong: 1, fix: 'a strong effect on' }, 'effect on — এই নিয়ম।'),
        q('correct', 2, 'prep.noun', { prompt: { en: 'What is the reason of your absence?', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['What is the reason for your absence?'] }, 'reason for — এই নিয়ম।'),
        q('translate', 2, 'prep.noun', { prompt: { bn: 'পরিশ্রমই সাফল্যের চাবিকাঠি।' }, accept: ['Hard work is the key to success.'] }, 'key to — এই নিয়ম।'),
        q('translate', 3, 'prep.noun', { prompt: { bn: 'এই সমস্যার একটা সমাধান খুঁজতে হবে।' }, accept: ['We must find a solution to this problem.', 'We have to find a solution to this problem.', 'A solution to this problem must be found.', 'We need to find a solution to this problem.'] }, 'solution to — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Pairs that get confused', bn: 'যে জোড়াগুলো গুলিয়ে যায়' },
      minutes: 14,
      concepts: ['prep.confusing_pairs'],
      learn: 'কিছু preposition দেখতে বা অর্থে কাছাকাছি, কিন্তু ব্যবহার আলাদা। **between** — দুজনের মধ্যে, **among** — তিন বা বেশির মধ্যে। **beside** — পাশে, **besides** — এ ছাড়াও। **in** — ভেতরে থাকা (অবস্থা), **into** — ভেতরে ঢোকা (গতি)। **since** — শুরুর সময় থেকে, **for** — সময়ের দৈর্ঘ্য। **by** — কর্তা (কে করেছে), **with** — হাতিয়ার (কী দিয়ে)।',
      why: 'এই জোড়াগুলো error spotting আর fill in the blanks-এর সবচেয়ে প্রিয় বিষয় — প্রায় প্রতিটা প্রশ্নপত্রে অন্তত একটা থাকে। "Divide the sweets between the three children", "He jumped in the river", "Besides the river there is a temple" — এই ভুলগুলো চিনতে পারলে নিশ্চিত নম্বর।',
      concept: `**গুলিয়ে যাওয়া জোড়া**

| জোড়া | পার্থক্য | উদাহরণ |
|---|---|---|
| between / among | দুই / তিন বা বেশি | between Rina and Mina · among the students |
| beside / besides | পাশে / এ ছাড়াও | sit **beside** me · **besides** English, he knows French |
| in / into | ভেতরে আছে / ভেতরে ঢোকা | The fish is **in** the water. · He jumped **into** the river. |
| on / onto | ওপরে আছে / ওপরে ওঠা | The book is **on** the table. · The cat jumped **onto** the table. |
| since / for | শুরুর সময় / দৈর্ঘ্য | **since** 2020 · **for** five years |
| by / with | কর্তা / হাতিয়ার | killed **by** a hunter · killed **with** a gun |
| till / by | পর্যন্ত চলতে থাকা / তার আগেই | wait **till** 5 · finish **by** 5 |
| in / within | শেষে / তার মধ্যে | back **in** an hour · finish **within** an hour |`,
      explain: `**between — দুই পক্ষ, এমনকি অনেক হলেও যদি আলাদা আলাদা সম্পর্ক বোঝায়:**
- a treaty **between** three countries (প্রত্যেকের সঙ্গে প্রত্যেকের) — চলে।
- তবে সাধারণ নিয়ম: ভাগ করা, মধ্যে থাকা — দুই হলে between, বেশি হলে among।

**between … and (or নয়):** between Rina **and** Mina (between Rina or Mina ✗)

**between-এর পরে object রূপ:** between **you and me** (between you and I ✗)

**in বনাম at (জায়গা):**
- **in** Kolkata (বড় জায়গা), **at** the station (নির্দিষ্ট বিন্দু)

**by — সময়সীমা:** Submit the form **by** Monday. (সোমবারের মধ্যে, সোমবার পার করো না)

**till / until — চলতে থাকা কাজ:** I will wait **till** Monday. (সোমবার পর্যন্ত অপেক্ষা)

**in time বনাম on time:**
- **on time** — ঠিক নির্ধারিত সময়ে: The train arrived **on time**.
- **in time** — দেরি হওয়ার আগে: We reached **in time** to catch the train.

জোড়াগুলো শেখার সময় প্রতিটার একটা করে নিজের ছবি মনে রাখো — into মানে জলে ঝাঁপ দেওয়ার ছবি, besides মানে "আরও একটা" যোগ করার ছবি। ছবি মনে থাকলে পরীক্ষায় দ্রুত সিদ্ধান্ত নেওয়া যায়।

**মনে রাখার উপায়:** "দুই — between, বেশি — among; besides-এর s = আরও কিছু (plus); into — গতি।"

**পরীক্ষার ফাঁদ:** "Divide the sweets between the three children." → **among the three children.**`,
      rules: [
        { formula: 'between (two) · among (three or more) · beside (next to) · besides (in addition)', note: 'অর্থে আর সংখ্যায় পার্থক্য।' },
        { formula: 'in (position) · into (movement) · by (doer / deadline) · with (instrument)', note: 'অবস্থা না গতি, কর্তা না হাতিয়ার।' },
      ],
      examples: [
        ex('রিনা আর মিনার মধ্যে মিষ্টিগুলো ভাগ করো।', 'Divide the sweets between Rina and Mina.', 'দুজন — between।'),
        ex('তিন ছেলের মধ্যে মিষ্টিগুলো ভাগ করো।', 'Divide the sweets among the three boys.', 'তিনজন — among।'),
        ex('আমার পাশে বসো।', 'Sit beside me.', 'পাশে — beside।'),
        ex('ইংরেজি ছাড়াও সে ফরাসি জানে।', 'Besides English, he knows French.', 'এ ছাড়াও — besides।'),
        ex('সে নদীতে ঝাঁপ দিল।', 'He jumped into the river.', 'গতি — into।'),
        ex('সোমবারের মধ্যে ফর্মটা জমা দাও।', 'Submit the form by Monday.', 'সময়সীমা — by।'),
      ],
      translate: [
        { bn: 'সে নদীতে ঝাঁপ দিল।', en: 'He jumped into the river.', literal: 'He jumped in the river.', note: 'ভেতরে ঢোকা — into।' },
        { bn: 'ইংরেজি ছাড়াও সে ফরাসি জানে।', en: 'Besides English, he knows French.', note: 'এ ছাড়াও — besides।' },
        { bn: 'আমার পাশে বসো।', en: 'Sit beside me.' },
        { bn: 'সোমবারের মধ্যে ফর্মটা জমা দাও।', en: 'Submit the form by Monday.' },
      ],
      rightWrong: [
        { wrong: 'Divide the sweets between the three children.', right: 'Divide the sweets among the three children.', why: 'তিনজন — among।' },
        { wrong: 'Besides the river there is a temple.', right: 'Beside the river there is a temple.', why: 'পাশে — beside।' },
        { wrong: 'This is between you and I.', right: 'This is between you and me.', why: 'between-এর পরে object রূপ।' },
      ],
      mistakes: [
        { title: 'between … or — ভুল ব্যবহার', body: '**between Monday or Tuesday** ভুল — **between Monday and Tuesday।**' },
        { title: 'by আর with উল্টো', body: '**The letter was written with Rina.** ভুল — কর্তা **by Rina;** হাতিয়ার **with a pen।**' },
      ],
      realLife: 'নোটিসে: **"Forms must be submitted by 15 January. Besides the form, attach two photographs. Candidates may sit beside the window. Do not go into the hall before 9 a.m."**',
      revision: [
        'between — দুই; among — তিন বা বেশি।',
        'beside — পাশে; besides — এ ছাড়াও।',
        'in — অবস্থা; into — গতি।',
        'by — কর্তা / সময়সীমা; with — হাতিয়ার; till — পর্যন্ত চলা।',
      ],
      items: [
        q('mcq', 1, 'prep.confusing_pairs', { prompt: { en: 'Divide the sweets ___ the three boys.', bn: 'তিনজনের মধ্যে।' }, options: ['between', 'among', 'in'], answer: 1, whyWrong: ['between — দুজনে।', null, 'in নয়।'] }, 'তিনজন — among।'),
        q('mcq', 1, 'prep.confusing_pairs', { prompt: { en: 'He jumped ___ the river.', bn: 'ভেতরে ঢোকা।' }, options: ['in', 'into', 'on'], answer: 1, whyWrong: ['গতিতে into।', null, 'on নয়।'] }, 'গতি — into।'),
        q('mcq', 2, 'prep.confusing_pairs', { prompt: { en: '___ English, he knows French.', bn: '"ইংরেজি ছাড়াও"' }, options: ['Beside', 'Besides', 'Except'], answer: 1, whyWrong: ['beside — পাশে।', null, 'except — বাদ দিয়ে।'] }, 'এ ছাড়াও — besides।'),
        q('mcq', 2, 'prep.confusing_pairs', { prompt: { en: 'The snake was killed ___ a stick.', bn: 'হাতিয়ার।' }, options: ['by', 'with', 'from'], answer: 1, whyWrong: ['by — কর্তা।', null, 'from নয়।'] }, 'হাতিয়ার — with।'),
        q('mcq', 3, 'prep.confusing_pairs', { prompt: { en: 'Submit the form ___ Monday.', bn: '"সোমবারের মধ্যে"' }, options: ['till', 'by', 'since'], answer: 1, whyWrong: ['till — পর্যন্ত চলতে থাকা কাজে।', null, 'since — শুরু থেকে।'] }, 'সময়সীমা — by।'),
        q('mcq', 3, 'prep.confusing_pairs', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['This is between you and I.', 'This is between you and me.', 'This is between you or me.'], answer: 1, whyWrong: ['between-এর পরে me।', null, 'between … and — মনে রাখো।'] }, 'between you and me — এই নিয়ম।'),
        q('fill', 1, 'prep.confusing_pairs', { prompt: { en: 'Sit ___ me.', bn: '"আমার পাশে"' }, accept: ['beside', 'next to', 'by'] }, 'পাশে — beside।'),
        q('fill', 2, 'prep.confusing_pairs', { prompt: { en: 'The train arrived exactly ___ time.', bn: '"ঠিক নির্ধারিত সময়ে"' }, accept: ['on'] }, 'নির্ধারিত সময়ে — on time।'),
        q('error', 2, 'prep.confusing_pairs', { prompt: TAP, segments: ['There is a small temple', 'besides', 'the river.'], wrong: 1, fix: 'beside' }, 'পাশে — beside।'),
        q('error', 3, 'prep.confusing_pairs', { prompt: TAP, segments: ['The prize money was shared', 'between', 'all the ten players.'], wrong: 1, fix: 'among' }, 'দশজন — among।'),
        q('correct', 2, 'prep.confusing_pairs', { prompt: { en: 'She fell in the well.', bn: 'গতি বোঝাতে ঠিক করে লেখো।' }, accept: ['She fell into the well.'] }, 'গতি — into।'),
        q('translate', 2, 'prep.confusing_pairs', { prompt: { bn: 'সে নদীতে ঝাঁপ দিল।' }, accept: ['He jumped into the river.', 'She jumped into the river.'] }, 'into — এই নিয়ম।'),
        q('translate', 3, 'prep.confusing_pairs', { prompt: { bn: 'ইংরেজি ছাড়াও সে ফরাসি জানে।' }, accept: ['Besides English, he knows French.', 'Besides English, she knows French.', 'He knows French besides English.', 'She knows French besides English.', 'In addition to English, he knows French.', 'Apart from English, he knows French.'] }, 'besides — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Verbs that take no preposition', bn: 'যে ক্রিয়ার পরে preposition বসে না' },
      minutes: 10,
      concepts: ['prep.no_preposition'],
      learn: 'বাংলার প্রভাবে কিছু ক্রিয়ার পরে আমরা অযথা preposition বসাই, অথচ ইংরেজিতে এরা **সরাসরি কর্ম** নেয়: **discuss** (about ✗), **enter** (into ✗ — ঘরে ঢোকা অর্থে), **reach** (to / at ✗), **marry** (with ✗), **attack** (on ✗), **resemble** (with ✗), **order** (for ✗), **answer** (to ✗), **request** (for ✗), **approach** (to ✗)। We **discussed the plan**. He **reached Delhi**. She **married a doctor**.',
      why: '"We discussed about the matter", "He reached at the station", "She married with him" — এই তিনটে ভুল চাকরির পরীক্ষার error spotting-এ সবচেয়ে বেশিবার এসেছে। চিঠি আর ইমেলেও খুব সাধারণ ভুল, যা পড়লে লেখকের ইংরেজি দুর্বল মনে হয়।',
      concept: `**সরাসরি কর্ম — preposition নয়**

| ✗ | ✓ |
|---|---|
| discuss **about** the plan | **discuss** the plan |
| enter **into** the room | **enter** the room |
| reach **at / to** the station | **reach** the station |
| marry **with** him | **marry** him |
| attack **on** the enemy | **attack** the enemy |
| resemble **with** his father | **resemble** his father |
| order **for** a pizza | **order** a pizza |
| request **for** help | **request** help |
| approach **to** the manager | **approach** the manager |
| return **back** | **return** |

**কিন্তু নামপদ হলে preposition আসে:** a discussion **about**, an attack **on**, a request **for**, our arrival **at**।`,
      explain: `**ক্রিয়া বনাম নামপদ:**
| ক্রিয়া (সরাসরি কর্ম) | নামপদ (+ preposition) |
|---|---|
| We **discussed** the plan. | We had a **discussion about** the plan. |
| They **attacked** the village. | There was an **attack on** the village. |
| He **requested** help. | He made a **request for** help. |
| She **reached** home. | Her **arrival at** home … |

**enter into — শুধু চুক্তি বা আলোচনায় ঢোকা অর্থে:**
- They **entered into** an agreement. (চুক্তিতে আবদ্ধ হল) ✓
- He **entered** the room. (ঘরে ঢুকল) ✓

**reach-এর বিকল্প:** **arrive at** (ছোট জায়গা) / **arrive in** (শহর / দেশ) / **get to**।
- He **arrived at** the station. / He **reached** the station.

**অযথা শব্দ (redundancy) — একই ধরনের ভুল:**
- return **back**, repeat **again**, revert **back** — back / again বাড়তি।

**ask / tell:** ask **him** (ask to him ✗), tell **me** (tell to me ✗)।

এই ভুলগুলোর মূল কারণ বাংলা ভাবনা — "নিয়ে আলোচনা", "স্টেশনে পৌঁছানো", "তার সঙ্গে বিয়ে"। বাংলার "নিয়ে", "-এ", "সঙ্গে" শুনে ইংরেজিতে about, at, with বসিয়ে ফেলি। তাই এই দশটা ক্রিয়া আলাদা করে মনে রাখো — এরা ইংরেজিতে কর্মকে সরাসরি ধরে।

পরীক্ষার হলে সন্দেহ হলে একটা ছোট পরীক্ষা করো: ক্রিয়াটার ঠিক পরে কর্মটা বসিয়ে বাক্যটা পড়ে দেখো। যদি বাক্যটা সম্পূর্ণ শোনায়, তাহলে মাঝখানে কোনো preposition লাগবে না। আবার মনে রেখো, একই শব্দ নামপদ হয়ে গেলে নিয়ম বদলে যায় — তখন preposition ছাড়া বাক্য অসম্পূর্ণ লাগে। এই পার্থক্যটা বুঝলে প্রশ্নকর্তার ফাঁদে পা দেবে না।

**মনে রাখার উপায়:** "discuss, enter, reach, marry, attack, resemble — সরাসরি, কোনো preposition নয়।"

**পরীক্ষার ফাঁদ:** "We discussed about the problem for an hour." → **We discussed the problem for an hour.**`,
      rules: [
        { formula: 'discuss / enter / reach / marry / attack / resemble + object (no preposition)', note: 'এদের পরে সরাসরি কর্ম।' },
        { formula: 'noun forms take a preposition: discussion about, attack on', note: 'নামপদ হলে preposition আসে।' },
      ],
      examples: [
        ex('আমরা পরিকল্পনাটা নিয়ে আলোচনা করলাম।', 'We discussed the plan.', 'discuss — about নয়।'),
        ex('সে ঘরে ঢুকল।', 'He entered the room.', 'enter — into নয়।'),
        ex('আমরা ঠিক সময়ে স্টেশনে পৌঁছলাম।', 'We reached the station on time.', 'reach — at নয়।'),
        ex('সে একজন ডাক্তারকে বিয়ে করল।', 'She married a doctor.', 'marry — with নয়।'),
        ex('ছেলেটি দেখতে তার বাবার মতো।', 'The boy resembles his father.', 'resemble — with নয়।'),
        ex('আমরা পরিকল্পনা নিয়ে একটা আলোচনা করলাম।', 'We had a discussion about the plan.', 'নামপদ — about।'),
      ],
      translate: [
        { bn: 'আমরা সমস্যাটা নিয়ে আলোচনা করলাম।', en: 'We discussed the problem.', literal: 'We discussed about the problem.', note: 'discuss-এর পরে about নয়।' },
        { bn: 'আমরা ঠিক সময়ে স্টেশনে পৌঁছলাম।', en: 'We reached the station on time.', note: 'reach — at নয়।' },
        { bn: 'ছেলেটি দেখতে তার বাবার মতো।', en: 'The boy resembles his father.' },
        { bn: 'সে ঘরে ঢুকল।', en: 'He entered the room.' },
      ],
      rightWrong: [
        { wrong: 'We discussed about the problem.', right: 'We discussed the problem.', why: 'discuss-এর পরে about নয়।' },
        { wrong: 'He reached at the station late.', right: 'He reached the station late.', why: 'reach-এর পরে at নয়।' },
        { wrong: 'She married with a doctor.', right: 'She married a doctor.', why: 'marry-র পরে with নয়।' },
      ],
      mistakes: [
        { title: 'return back / repeat again — ভুল ব্যবহার', body: 'return-এর মধ্যেই back আছে, repeat-এর মধ্যেই again — **return, repeat** যথেষ্ট।' },
        { title: 'enter into the room — ভুল ব্যবহার', body: 'ঘরে ঢোকা — **enter the room।** enter into শুধু চুক্তি বা আলোচনায়।' },
      ],
      realLife: 'অফিসের ইমেলে: **"We discussed the proposal at length. The team will reach Siliguri on Monday and approach the district office. Please reply before you return."**',
      revision: [
        'discuss, enter, reach, marry, attack, resemble — সরাসরি কর্ম।',
        'order, request, approach, answer — সরাসরি কর্ম।',
        'নামপদ হলে preposition: discussion about, attack on।',
        'return back, repeat again — বাড়তি শব্দ।',
      ],
      items: [
        q('mcq', 1, 'prep.no_preposition', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The members discussed about the budget.', 'The members discussed the budget.', 'The members discussed on the budget.'], answer: 1, whyWrong: ['about বাড়তি।', null, 'on বাড়তি।'] }, 'discuss + কর্ম।'),
        q('mcq', 1, 'prep.no_preposition', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He reached at the station.', 'He reached to the station.', 'He reached the station.'], answer: 2, whyWrong: ['at বাড়তি।', 'to বাড়তি।', null] }, 'reach + কর্ম।'),
        q('mcq', 2, 'prep.no_preposition', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She married with a doctor.', 'She married a doctor.', 'She married to a doctor.'], answer: 1, whyWrong: ['with বাড়তি।', null, 'married to-র আগে is লাগে।'] }, 'marry + কর্ম।'),
        q('mcq', 2, 'prep.no_preposition', { prompt: { bn: 'কোন বাক্যে preposition লাগবে?' }, options: ['They attacked ___ the village.', 'There was an attack ___ the village.', 'They entered ___ the village.'], answer: 1, whyWrong: ['attack (ক্রিয়া) — সরাসরি।', null, 'enter — সরাসরি।'] }, 'নামপদ — attack on।'),
        q('mcq', 3, 'prep.no_preposition', { prompt: { bn: 'কোন বাক্যে "into" ঠিক?' }, options: ['He entered into the room.', 'The two companies entered into an agreement.', 'She entered into the hall.'], answer: 1, whyWrong: ['ঘরে ঢোকা — enter।', null, 'হলে ঢোকা — enter।'] }, 'চুক্তিতে — enter into।'),
        q('mcq', 3, 'prep.no_preposition', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The boy resembles with his father.', 'The boy resembles his father.', 'The boy resembles to his father.'], answer: 1, whyWrong: ['with বাড়তি।', null, 'to বাড়তি।'] }, 'resemble + কর্ম।'),
        q('fill', 1, 'prep.no_preposition', { prompt: { en: 'We had a long discussion ___ the plan.', bn: 'নামপদ — ঠিক preposition লেখো।' }, accept: ['about', 'on', 'of'] }, 'নামপদ — about।'),
        q('fill', 2, 'prep.no_preposition', { prompt: { en: 'He made a request ___ help.', bn: 'নামপদ — ঠিক preposition লেখো।' }, accept: ['for'] }, 'request for — এই নিয়ম।'),
        q('error', 2, 'prep.no_preposition', { prompt: TAP, segments: ['The members', 'discussed about', 'the budget for two hours.'], wrong: 1, fix: 'discussed' }, 'discuss + কর্ম।'),
        q('error', 3, 'prep.no_preposition', { prompt: TAP, segments: ['After the holidays,', 'he returned back', 'to his village.'], wrong: 1, fix: 'he returned' }, 'return back — back বাড়তি।'),
        q('correct', 2, 'prep.no_preposition', { prompt: { en: 'We reached at the station late.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['We reached the station late.', 'We arrived at the station late.', 'We got to the station late.'] }, 'reach + কর্ম।'),
        q('translate', 2, 'prep.no_preposition', { prompt: { bn: 'আমরা সমস্যাটা নিয়ে আলোচনা করলাম।' }, accept: ['We discussed the problem.', 'We discussed the issue.', 'We discussed the matter.', 'We had a discussion about the problem.'] }, 'discuss + কর্ম।'),
        q('translate', 3, 'prep.no_preposition', { prompt: { bn: 'ছেলেটি দেখতে তার বাবার মতো।' }, accept: ['The boy resembles his father.', 'The boy looks like his father.', 'The boy takes after his father.'] }, 'resemble + কর্ম।'),
      ],
    }),
  ],
};
