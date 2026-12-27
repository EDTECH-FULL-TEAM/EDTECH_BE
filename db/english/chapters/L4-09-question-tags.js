'use strict';

/**
 * L4-09 Question Tags. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the basic rule (positive → negative tag, negative → positive tag, same auxiliary, pronoun subject);
 * tags with be / do / have / modals (did / didn't when there is no auxiliary); negative words (never, hardly,
 * nobody) and special subjects (everyone → they, this → it, there is → isn't there); imperatives, let's and
 * "I am → aren't I". Builds on L1-11 auxiliaries and L3-05 questions.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-09-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-09',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'প্রশ্ন-যোজক (question tag) — "তাই না?": হ্যাঁ-বাচকের পরে না-বাচক tag, না-বাচকের পরে হ্যাঁ-বাচক, একই সাহায্যকারী ক্রিয়া; সাহায্যকারী না থাকলে do / does / did; never, hardly, nobody-র পরে; everyone, this, there is; আদেশ, let\'s আর I am → aren\'t I।',
    en: 'Question tags: the basic rule, auxiliaries, negative words, special subjects, imperatives, let\'s and aren\'t I.',
  },
  prerequisites: ['L1-11', 'L3-05'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'The basic rule', bn: 'মূল নিয়ম — উল্টো tag' },
      minutes: 10,
      concepts: ['tag.basic'],
      learn: 'বাক্যের শেষে ছোট প্রশ্ন জুড়ে সমর্থন চাওয়া হয় — বাংলার **"তাই না?", "তাই তো?"**। এটাই **question tag**: You are tired, **aren\'t you?** তিনটে নিয়ম: (১) **হ্যাঁ-বাচক বাক্য → না-বাচক tag**, **না-বাচক বাক্য → হ্যাঁ-বাচক tag**; (২) বাক্যের **সাহায্যকারী ক্রিয়াটাই** tag-এ আসে; (৩) tag-এ কর্তা সবসময় **সর্বনাম** — Rina → she, the boys → they।',
      why: 'WBCS, Clerkship, SSC — প্রায় সব পরীক্ষায় question tag-এর ২–৩টা প্রশ্ন থাকে, আর এগুলো দ্রুত নম্বর তোলার জায়গা। কথ্য ইংরেজিতে tag খুব স্বাভাবিক — ভারতীয় ইংরেজিতে সব জায়গায় "isn\'t it?" বসানোর চল আছে, কিন্তু পরীক্ষায় তা ভুল।',
      concept: `**উল্টো tag**

| বাক্য | tag |
|---|---|
| You **are** tired, | **aren't** you? |
| She **is** a doctor, | **isn't** she? |
| They **can** swim, | **can't** they? |
| He **isn't** ready, | **is** he? |
| You **won't** tell anyone, | **will** you? |
| Rina **has** finished, | **hasn't** she? |

**কর্তা → সর্বনাম:** Rina → she · the boys → they · my father → he · the book → it`,
      explain: `**ধাপ:**
1. বাক্যের সাহায্যকারী ক্রিয়া খোঁজো (is, are, can, will, has …)।
2. বাক্য হ্যাঁ-বাচক হলে tag-এ **n't** যোগ করো; না-বাচক হলে n't বাদ।
3. কর্তাকে সর্বনাম করো।
4. শেষে কমা আর প্রশ্নচিহ্ন।

**tag-এ সবসময় সংক্ষিপ্ত রূপ:** isn't, aren't, can't, won't, hasn't। (is not he ✗)

**will → won't, shall → shan't, can → can't:**
- They **will** come, **won't** they?

**বহুবচন কর্তা:** The students **are** here, **aren't they**?

**কণ্ঠস্বর:** নিশ্চিত হলে tag-এ স্বর নামে (সমর্থন চাওয়া), অনিশ্চিত হলে স্বর ওঠে (সত্যিকারের প্রশ্ন) — কথ্য ইংরেজিতে।

**ভারতীয় "isn't it?" — পরীক্ষায় ভুল:**
- You are coming, **isn't it**? ✗ → You are coming, **aren't you**? ✓

tag আসলে মূল বাক্যেরই ছোট একটা উল্টো প্রশ্ন — তাই মূল বাক্যের কর্তা আর সাহায্যকারী ক্রিয়া দুটোই তাতে ফিরে আসে। প্রথমে বাক্যটা হ্যাঁ না না-বাচক, সেটা ঠিক করো, তারপর বাকি কাজ যান্ত্রিক।

**মনে রাখার উপায়:** "উল্টো চিহ্ন, একই সাহায্যকারী, সর্বনাম কর্তা।"

**পরীক্ষার ফাঁদ:** "She is a doctor, isn't it?" → কর্তা she: **isn't she?**`,
      rules: [
        { formula: 'positive sentence, negative tag? · negative sentence, positive tag?', note: 'tag-এ চিহ্ন উল্টো।' },
        { formula: 'same auxiliary + pronoun subject', note: 'একই সাহায্যকারী ক্রিয়া, কর্তা সর্বনাম রূপে।' },
      ],
      examples: [
        ex('তুমি ক্লান্ত, তাই না?', 'You are tired, aren\'t you?', 'হ্যাঁ → না।'),
        ex('সে ডাক্তার, তাই না?', 'She is a doctor, isn\'t she?', 'কর্তা she।'),
        ex('ওরা সাঁতার কাটতে পারে, তাই না?', 'They can swim, can\'t they?', 'can → can\'t — মনে রাখো।'),
        ex('সে তৈরি নয়, তাই তো?', 'He isn\'t ready, is he?', 'না → হ্যাঁ।'),
        ex('তুমি কাউকে বলবে না, তাই তো?', 'You won\'t tell anyone, will you?', 'won\'t → will — মনে রাখো।'),
        ex('রিনা কাজ শেষ করেছে, তাই না?', 'Rina has finished, hasn\'t she?', 'Rina → she — মনে রাখো।'),
      ],
      translate: [
        { bn: 'সে ডাক্তার, তাই না?', en: 'She is a doctor, isn\'t she?', literal: 'She is a doctor, isn\'t it?', note: 'tag-এ কর্তা she।' },
        { bn: 'তুমি কাউকে বলবে না, তাই তো?', en: 'You won\'t tell anyone, will you?', note: 'না-বাচক বাক্য — হ্যাঁ-বাচক tag।' },
        { bn: 'ওরা সাঁতার কাটতে পারে, তাই না?', en: 'They can swim, can\'t they?' },
        { bn: 'ছাত্ররা এখানে আছে, তাই না?', en: 'The students are here, aren\'t they?' },
      ],
      rightWrong: [
        { wrong: 'She is a doctor, isn\'t it?', right: 'She is a doctor, isn\'t she?', why: 'কর্তা she।' },
        { wrong: 'You are coming, isn\'t it?', right: 'You are coming, aren\'t you?', why: 'are … you — মনে রাখো।' },
        { wrong: 'He isn\'t ready, isn\'t he?', right: 'He isn\'t ready, is he?', why: 'না-বাচকের পরে হ্যাঁ-বাচক tag।' },
      ],
      mistakes: [
        { title: 'সব জায়গায় isn\'t it', body: 'ভারতীয় কথ্য রীতিতে চলে, কিন্তু পরীক্ষায় ভুল। প্রতিটা বাক্যের নিজের সাহায্যকারী আর কর্তা লাগবে।' },
        { title: 'tag-এ নাম রেখে দেওয়া', body: '**Rina is clever, isn\'t Rina?** ভুল — **isn\'t she?**' },
      ],
      realLife: 'কথোপকথনে: **"You are coming to the meeting, aren\'t you? It starts at ten, doesn\'t it? The manager won\'t be late, will he?"**',
      revision: [
        'হ্যাঁ-বাচক → না-বাচক tag; না-বাচক → হ্যাঁ-বাচক tag।',
        'বাক্যের সাহায্যকারী ক্রিয়াটাই tag-এ।',
        'tag-এ কর্তা সর্বনাম।',
        'সব জায়গায় isn\'t it নয়।',
      ],
      items: [
        q('mcq', 1, 'tag.basic', { prompt: { en: 'You are tired, ___?', bn: 'ঠিক tag বাছো।' }, options: ['are you', 'aren\'t you', 'isn\'t it'], answer: 1, whyWrong: ['হ্যাঁ-বাচকের পরে না-বাচক।', null, 'কর্তা you।'] }, 'are → aren\'t you — এই নিয়ম।'),
        q('mcq', 1, 'tag.basic', { prompt: { en: 'He isn\'t ready, ___?', bn: 'ঠিক tag বাছো।' }, options: ['is he', 'isn\'t he', 'is it'], answer: 0, whyWrong: [null, 'না-বাচকের পরে হ্যাঁ-বাচক।', 'কর্তা he।'] }, 'না → is he।'),
        q('mcq', 2, 'tag.basic', { prompt: { en: 'Rina has finished, ___?', bn: 'ঠিক tag বাছো।' }, options: ['hasn\'t Rina', 'hasn\'t she', 'didn\'t she'], answer: 1, whyWrong: ['tag-এ সর্বনাম।', null, 'সাহায্যকারী has।'] }, 'has → hasn\'t she — এই নিয়ম।'),
        q('mcq', 2, 'tag.basic', { prompt: { en: 'They will come, ___?', bn: 'ঠিক tag বাছো।' }, options: ['willn\'t they', 'won\'t they', 'don\'t they'], answer: 1, whyWrong: ['willn\'t নেই — won\'t।', null, 'সাহায্যকারী will।'] }, 'will → won\'t — এই নিয়ম।'),
        q('mcq', 3, 'tag.basic', { prompt: { en: 'The students are here, ___?', bn: 'ঠিক tag বাছো।' }, options: ['aren\'t they', 'isn\'t it', 'aren\'t students'], answer: 0, whyWrong: [null, 'কর্তা বহুবচন — they।', 'tag-এ সর্বনাম।'] }, 'বহুবচন — they।'),
        q('mcq', 3, 'tag.basic', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['You are coming, isn\'t it?', 'You are coming, aren\'t you?', 'You are coming, are you not it?'], answer: 1, whyWrong: ['পরীক্ষায় ভুল।', null, 'ভুল গঠন।'] }, 'are → aren\'t you — এই নিয়ম।'),
        q('fill', 1, 'tag.basic', { prompt: { en: 'She is a doctor, isn\'t ___?', bn: 'কর্তা লেখো।' }, accept: ['she'] }, 'কর্তা — she।'),
        q('fill', 2, 'tag.basic', { prompt: { en: 'You won\'t tell anyone, ___ you?', bn: 'সাহায্যকারী লেখো।' }, accept: ['will'] }, 'won\'t → will — এই নিয়ম।'),
        q('error', 2, 'tag.basic', { prompt: TAP, segments: ['My brother', 'can drive a car,', 'can he?'], wrong: 2, fix: 'can\'t he?' }, 'হ্যাঁ-বাচকের পরে না-বাচক।'),
        q('error', 3, 'tag.basic', { prompt: TAP, segments: ['The train', 'is late again,', 'isn\'t the train?'], wrong: 2, fix: 'isn\'t it?' }, 'tag-এ সর্বনাম।'),
        q('correct', 2, 'tag.basic', { prompt: { en: 'She is a teacher, isn\'t it?', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She is a teacher, isn\'t she?'] }, 'কর্তা she।'),
        q('translate', 2, 'tag.basic', { prompt: { bn: 'ওরা সাঁতার কাটতে পারে, তাই না?' }, accept: ['They can swim, can\'t they?'] }, 'can → can\'t they — এই নিয়ম।'),
        q('translate', 3, 'tag.basic', { prompt: { bn: 'তুমি কাউকে বলবে না, তাই তো?' }, accept: ['You won\'t tell anyone, will you?', 'You won\'t tell anybody, will you?'] }, 'না-বাচক → will you।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Tags with do, does, did and have', bn: 'সাহায্যকারী না থাকলে — do / does / did' },
      minutes: 10,
      concepts: ['tag.do_have'],
      learn: 'বাক্যে কোনো সাহায্যকারী ক্রিয়া না থাকলে (present simple বা past simple) tag-এ **do / does / did** আসে। You **like** tea, **don\'t you?** She **works** here, **doesn\'t she?** They **went** home, **didn\'t they?** **have** মূল ক্রিয়া (থাকা / খাওয়া) হলে ব্রিটিশ ইংরেজিতে haven\'t / hasn\'t-ও চলে, কিন্তু সবচেয়ে প্রচলিত do: He **has** a car, **doesn\'t he?**',
      why: 'এখানেই সবচেয়ে বেশি ভুল হয় — "She works here, isn\'t she?" বা "They went home, wasn\'t it?"। পরীক্ষায় V2 (went, came) দেখে did বসাতে পারলেই প্রশ্নটা সহজ। আর has-এর দুই কাজ (সাহায্যকারী বনাম মূল ক্রিয়া) চেনা জরুরি।',
      concept: `**সাহায্যকারী নেই → do / does / did**

| বাক্য | tag |
|---|---|
| You **like** tea, | **don't** you? |
| She **works** here, | **doesn't** she? |
| They **went** home, | **didn't** they? |
| He **came** late, | **didn't** he? |
| She **doesn't** eat fish, | **does** she? |
| You **didn't** call me, | **did** you? |

**have — দুই কাজ**
| has / have | tag |
|---|---|
| সাহায্যকারী: She **has finished**, | **hasn't** she? |
| মূল ক্রিয়া: He **has** a car, | **doesn't** he? |
| had to: You **had to** go, | **didn't** you? |`,
      explain: `**কোনটা বসবে — বাক্যের ক্রিয়া দেখে:**
| ক্রিয়ার রূপ | tag |
|---|---|
| V1 (I / you / we / they) | don't / do |
| V1 + s (he / she / it) | doesn't / does |
| V2 (went, came, wrote) | didn't / did |

**used to → didn't:** He **used to** smoke, **didn't** he?

**have to / has to → don't / doesn't:** She **has to** go, **doesn't** she?

**ought to → oughtn't / shouldn't:** You ought to rest, **shouldn't** you? (প্রচলিত)

**had better → hadn't:** We had better leave, **hadn't** we?

**নিজে যাচাই:** বাক্যটাকে প্রশ্ন বানাও — "Does she work here?" — প্রশ্নের শুরুতে যে সাহায্যকারী এল, tag-এ সেটাই (উল্টো চিহ্নে)।

tag বানানোর সবচেয়ে নির্ভরযোগ্য কৌশল হলো মনে মনে বাক্যটাকে হ্যাঁ/না প্রশ্নে বদলানো। যে সাহায্যকারী ক্রিয়া প্রশ্নের শুরুতে আসে, সেটাই tag-এ আসবে — শুধু চিহ্নটা উল্টো। এই কৌশলে do, does, did নিয়ে আর দ্বিধা থাকে না।

বাংলায় "তাই না?" সব বাক্যে একই থাকে, কিন্তু ইংরেজিতে tag প্রতিবার বাক্যের ক্রিয়ার সঙ্গে মিলিয়ে বদলায়। তাই বাংলা থেকে অনুবাদের সময় শুধু "তাই না" দেখে একটা বাঁধা উত্তর বসিয়ো না — আগে ইংরেজি বাক্যটা লিখে তার ক্রিয়ার রূপ দেখো, তারপর tag বানাও।

**মনে রাখার উপায়:** "সাহায্যকারী নেই → প্রশ্ন বানাও → যা আগে আসে, সেটাই tag-এ।"

**পরীক্ষার ফাঁদ:** "She works in a bank, isn't she?" → **doesn't she?**`,
      rules: [
        { formula: 'V1 → don\'t · V1-s → doesn\'t · V2 → didn\'t', note: 'সাহায্যকারী না থাকলে do / does / did।' },
        { formula: 'has + V3 → hasn\'t · has (own) → doesn\'t', note: 'has সাহায্যকারী না মূল ক্রিয়া, দেখে নাও।' },
      ],
      examples: [
        ex('তুমি চা পছন্দ করো, তাই না?', 'You like tea, don\'t you?', 'V1 → don\'t — মনে রাখো।'),
        ex('সে এখানে কাজ করে, তাই না?', 'She works here, doesn\'t she?', 'V1+s → doesn\'t — মনে রাখো।'),
        ex('ওরা বাড়ি গেল, তাই না?', 'They went home, didn\'t they?', 'V2 → didn\'t — মনে রাখো।'),
        ex('সে মাছ খায় না, তাই তো?', 'She doesn\'t eat fish, does she?', 'না → does।'),
        ex('ওর একটা গাড়ি আছে, তাই না?', 'He has a car, doesn\'t he?', 'has মূল ক্রিয়া।'),
        ex('সে আগে ধূমপান করত, তাই না?', 'He used to smoke, didn\'t he?', 'used to → didn\'t — মনে রাখো।'),
      ],
      translate: [
        { bn: 'সে ব্যাংকে কাজ করে, তাই না?', en: 'She works in a bank, doesn\'t she?', literal: 'She works in a bank, isn\'t she?', note: 'সাহায্যকারী নেই — doesn\'t।' },
        { bn: 'ওরা কাল বাড়ি গিয়েছিল, তাই না?', en: 'They went home yesterday, didn\'t they?', note: 'V2 → didn\'t — মনে রাখো।' },
        { bn: 'তুমি আমাকে ফোন করোনি, তাই তো?', en: 'You didn\'t call me, did you?' },
        { bn: 'ওর একটা গাড়ি আছে, তাই না?', en: 'He has a car, doesn\'t he?' },
      ],
      rightWrong: [
        { wrong: 'She works in a bank, isn\'t she?', right: 'She works in a bank, doesn\'t she?', why: 'সাহায্যকারী নেই — doesn\'t।' },
        { wrong: 'They went home, wasn\'t it?', right: 'They went home, didn\'t they?', why: 'V2 → didn\'t they — মনে রাখো।' },
        { wrong: 'You like tea, doesn\'t you?', right: 'You like tea, don\'t you?', why: 'you — don\'t — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'V2 দেখে was / wasn\'t', body: '**He came late, wasn\'t he?** ভুল — came অতীত সাধারণ ক্রিয়া: **didn\'t he?**' },
        { title: 'has to → hasn\'t — ভুল ব্যবহার', body: '**She has to leave, hasn\'t she?** — প্রচলিত রূপ **doesn\'t she?**' },
      ],
      realLife: 'অফিসে: **"You sent the report yesterday, didn\'t you? The manager likes detailed reports, doesn\'t he? We don\'t need to print it, do we?"**',
      revision: [
        'সাহায্যকারী না থাকলে do / does / did।',
        'V1 → don\'t, V1-s → doesn\'t, V2 → didn\'t — মনে রাখো।',
        'has + V3 → hasn\'t; has (থাকা) → doesn\'t।',
        'used to → didn\'t; had better → hadn\'t — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'tag.do_have', { prompt: { en: 'She works here, ___?', bn: 'ঠিক tag বাছো।' }, options: ['isn\'t she', 'doesn\'t she', 'don\'t she'], answer: 1, whyWrong: ['সাহায্যকারী নেই।', null, 'she — doesn\'t — মনে রাখো।'] }, 'V1-s → doesn\'t — এই নিয়ম।'),
        q('mcq', 1, 'tag.do_have', { prompt: { en: 'They went home, ___?', bn: 'ঠিক tag বাছো।' }, options: ['didn\'t they', 'weren\'t they', 'don\'t they'], answer: 0, whyWrong: [null, 'went — did — মনে রাখো।', 'অতীত — did।'] }, 'V2 → didn\'t — এই নিয়ম।'),
        q('mcq', 2, 'tag.do_have', { prompt: { en: 'She doesn\'t eat fish, ___?', bn: 'ঠিক tag বাছো।' }, options: ['doesn\'t she', 'does she', 'is she'], answer: 1, whyWrong: ['না-বাচকের পরে হ্যাঁ-বাচক।', null, 'সাহায্যকারী does।'] }, 'না → does she।'),
        q('mcq', 2, 'tag.do_have', { prompt: { en: 'He has a car, ___?', bn: 'প্রচলিত tag বাছো।' }, options: ['doesn\'t he', 'isn\'t he', 'hasn\'t a car'], answer: 0, whyWrong: [null, 'is নেই।', 'ভুল গঠন।'] }, 'has (থাকা) → doesn\'t।'),
        q('mcq', 3, 'tag.do_have', { prompt: { en: 'She has finished the work, ___?', bn: 'ঠিক tag বাছো।' }, options: ['doesn\'t she', 'hasn\'t she', 'didn\'t she'], answer: 1, whyWrong: ['has এখানে সাহায্যকারী।', null, 'present perfect — has — মনে রাখো।'] }, 'has + V3 → hasn\'t — এই নিয়ম।'),
        q('mcq', 3, 'tag.do_have', { prompt: { en: 'He used to smoke, ___?', bn: 'ঠিক tag বাছো।' }, options: ['usedn\'t he', 'didn\'t he', 'wasn\'t he'], answer: 1, whyWrong: ['প্রচলিত নয়।', null, 'was নেই।'] }, 'used to → didn\'t — এই নিয়ম।'),
        q('fill', 1, 'tag.do_have', { prompt: { en: 'You like tea, ___ you?', bn: 'সাহায্যকারী লেখো।' }, accept: ['don\'t'] }, 'V1 → don\'t — এই নিয়ম।'),
        q('fill', 2, 'tag.do_have', { prompt: { en: 'You didn\'t call me, ___ you?', bn: 'সাহায্যকারী লেখো।' }, accept: ['did'] }, 'না → did।'),
        q('error', 2, 'tag.do_have', { prompt: TAP, segments: ['Your father', 'came home late,', 'wasn\'t he?'], wrong: 2, fix: 'didn\'t he?' }, 'V2 → didn\'t — এই নিয়ম।'),
        q('error', 3, 'tag.do_have', { prompt: TAP, segments: ['Your sister', 'teaches English,', 'isn\'t she?'], wrong: 2, fix: 'doesn\'t she?' }, 'সাহায্যকারী নেই — doesn\'t।'),
        q('correct', 2, 'tag.do_have', { prompt: { en: 'She works in a bank, isn\'t she?', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She works in a bank, doesn\'t she?'] }, 'doesn\'t she — এই নিয়ম।'),
        q('translate', 2, 'tag.do_have', { prompt: { bn: 'ওরা কাল বাড়ি গিয়েছিল, তাই না?' }, accept: ['They went home yesterday, didn\'t they?'] }, 'V2 → didn\'t — এই নিয়ম।'),
        q('translate', 3, 'tag.do_have', { prompt: { bn: 'তুমি আমাকে ফোন করোনি, তাই তো?' }, accept: ['You didn\'t call me, did you?', 'You didn\'t phone me, did you?'] }, 'না → did you।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Negative words and special subjects', bn: 'never, nobody আর বিশেষ কর্তা' },
      minutes: 12,
      concepts: ['tag.special_subjects'],
      learn: 'কিছু শব্দে not না থাকলেও বাক্য **না-বাচক**: **never, hardly, scarcely, seldom, rarely, nobody, nothing, no one, few, little** — তাই tag **হ্যাঁ-বাচক**: He **never** lies, **does** he? **Nobody** came, **did they?** কিছু কর্তার বিশেষ সর্বনাম: **everyone / somebody / nobody → they**, **this / that / nothing / everything → it**, **there is / are → there**: **There is** a problem, **isn\'t there?**',
      why: 'উচ্চতর পরীক্ষায় question tag-এর কঠিন প্রশ্নগুলো এখান থেকেই আসে — "He seldom comes late, ___?" বা "Everyone was present, ___?"। never আর hardly-কে না-বাচক না চিনলে উত্তর উল্টো হয়ে যায়।',
      concept: `**না-বাচক শব্দ → হ্যাঁ-বাচক tag**

| বাক্য | tag |
|---|---|
| He **never** lies, | **does** he? |
| She **hardly** eats anything, | **does** she? |
| They **seldom** come here, | **do** they? |
| **Nobody** came, | **did** they? |
| **Few** people know it, | **do** they? |

**বিশেষ কর্তা**

| কর্তা | tag-এ | উদাহরণ |
|---|---|---|
| everyone / somebody / nobody | they | **Everyone** was present, **weren't they**? |
| this / that | it | **This** is your book, **isn't it**? |
| these / those | they | **These** are yours, **aren't they**? |
| nothing / everything | it | **Nothing** happened, **did it**? |
| there is / are | there | **There is** a bank nearby, **isn't there**? |`,
      explain: `**few বনাম a few, little বনাম a little:**
| শব্দ | ভাব | tag |
|---|---|---|
| few / little | প্রায় নেই — না-বাচক | Few students passed, **did they**? |
| a few / a little | কিছু আছে — হ্যাঁ-বাচক | A few students passed, **didn't they**? |

**everyone → they, কিন্তু ক্রিয়া একবচন বাক্যে:**
- Everyone **is** here, **aren't they**? (বাক্যে is, tag-এ aren't they)
- Nobody **has** called, **have they**?

**un- / dis- শব্দে বাক্য না-বাচক নয়:**
- He is **unhappy**, **isn't** he? (unhappy একটা বিশেষণ মাত্র)

**there is-এ কর্তা there:**
- There **were** many people, **weren't there**?
- There **isn't** any milk, **is there**?

পরীক্ষায় বাক্য পড়ার সময় never, hardly, seldom, nobody, nothing, few, little — এই শব্দগুলো খুঁজে নাও, এরা থাকলেই বাক্য না-বাচক। অনেকে শুধু not খোঁজে বলে এখানে ভুল করে। আর কর্তা যদি everyone, nobody জাতীয় হয়, tag-এ they বসাও।

এই ধরনের প্রশ্নে প্রথম কাজ হলো বাক্যের মেজাজ বোঝা — বাক্যটা আসলে হ্যাঁ বলছে না না বলছে। never মানে কখনও না, hardly মানে প্রায় না, seldom মানে কদাচিৎ, nobody মানে কেউ না — এদের প্রত্যেকটার বাংলা অর্থেই না লুকিয়ে আছে। বাংলায় অর্থটা বললেই বোঝা যায় বাক্যটা না-বাচক। তারপর কর্তাটা দেখো — মানুষবাচক অনির্দিষ্ট সর্বনাম হলে they, জিনিসবাচক হলে it, আর there দিয়ে শুরু হলে there। এই দুই ধাপে প্রায় সব কঠিন প্রশ্নের উত্তর মেলে।

**মনে রাখার উপায়:** "never / hardly / nobody / few = না-বাচক; everyone → they, this → it, there → there।"

**পরীক্ষার ফাঁদ:** "He seldom comes late, doesn't he?" → seldom না-বাচক: **does he?**`,
      rules: [
        { formula: 'never / hardly / seldom / nobody / nothing / few / little → positive tag', note: 'এরা থাকলে বাক্য না-বাচক।' },
        { formula: 'everyone / nobody → they · this / nothing → it · there is → there', note: 'বিশেষ কর্তার tag।' },
      ],
      examples: [
        ex('সে কখনও মিথ্যা বলে না, তাই তো?', 'He never lies, does he?', 'never → হ্যাঁ-বাচক tag।'),
        ex('কেউ আসেনি, তাই তো?', 'Nobody came, did they?', 'nobody → they — মনে রাখো।'),
        ex('সবাই উপস্থিত ছিল, তাই না?', 'Everyone was present, weren\'t they?', 'everyone → they — মনে রাখো।'),
        ex('এটা তোমার বই, তাই না?', 'This is your book, isn\'t it?', 'this → it — মনে রাখো।'),
        ex('কাছেই একটা ব্যাংক আছে, তাই না?', 'There is a bank nearby, isn\'t there?', 'there → there — মনে রাখো।'),
        ex('খুব কম ছাত্রই পাস করেছে, তাই তো?', 'Few students passed, did they?', 'few — না-বাচক।'),
      ],
      translate: [
        { bn: 'সে কখনও মিথ্যা বলে না, তাই তো?', en: 'He never lies, does he?', literal: 'He never lies, doesn\'t he?', note: 'never — বাক্য না-বাচক।' },
        { bn: 'সবাই উপস্থিত ছিল, তাই না?', en: 'Everyone was present, weren\'t they?', note: 'everyone → they — মনে রাখো।' },
        { bn: 'কাছেই একটা ব্যাংক আছে, তাই না?', en: 'There is a bank nearby, isn\'t there?' },
        { bn: 'কিছুই ঘটেনি, তাই তো?', en: 'Nothing happened, did it?' },
      ],
      rightWrong: [
        { wrong: 'He never lies, doesn\'t he?', right: 'He never lies, does he?', why: 'never — না-বাচক।' },
        { wrong: 'Everyone was present, wasn\'t he?', right: 'Everyone was present, weren\'t they?', why: 'everyone → they — মনে রাখো।' },
        { wrong: 'There is a bank nearby, isn\'t it?', right: 'There is a bank nearby, isn\'t there?', why: 'there is → there — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'hardly / seldom-কে হ্যাঁ-বাচক ভাবা', body: '**She hardly speaks, doesn\'t she?** ভুল — hardly না-বাচক: **does she?**' },
        { title: 'few আর a few গুলিয়ে ফেলা', body: '**Few** = প্রায় কেউ না (না-বাচক); **a few** = কয়েকজন (হ্যাঁ-বাচক)। tag উল্টো হবে।' },
      ],
      realLife: 'মিটিং-এর পরে: **"Nobody objected to the plan, did they? Everyone agreed to the new timing, didn\'t they? There\'s nothing left to discuss, is there?"**',
      revision: [
        'never, hardly, seldom, nobody, few, little — না-বাচক, tag হ্যাঁ-বাচক।',
        'everyone / nobody → they; this / nothing → it — মনে রাখো।',
        'there is / are → there — মনে রাখো।',
        'few — না-বাচক; a few — হ্যাঁ-বাচক।',
      ],
      items: [
        q('mcq', 1, 'tag.special_subjects', { prompt: { en: 'He never lies, ___?', bn: 'ঠিক tag বাছো।' }, options: ['doesn\'t he', 'does he', 'is he'], answer: 1, whyWrong: ['never — বাক্য না-বাচক।', null, 'সাহায্যকারী does।'] }, 'never → does he — এই নিয়ম।'),
        q('mcq', 1, 'tag.special_subjects', { prompt: { en: 'This is your book, ___?', bn: 'ঠিক tag বাছো।' }, options: ['isn\'t this', 'isn\'t it', 'is it'], answer: 1, whyWrong: ['this → it — মনে রাখো।', null, 'হ্যাঁ-বাচকের পরে না-বাচক।'] }, 'this → it — এই নিয়ম।'),
        q('mcq', 2, 'tag.special_subjects', { prompt: { en: 'Everyone was present, ___?', bn: 'ঠিক tag বাছো।' }, options: ['wasn\'t he', 'weren\'t they', 'wasn\'t everyone'], answer: 1, whyWrong: ['everyone → they — মনে রাখো।', null, 'tag-এ সর্বনাম।'] }, 'everyone → they — এই নিয়ম।'),
        q('mcq', 2, 'tag.special_subjects', { prompt: { en: 'There is a bank nearby, ___?', bn: 'ঠিক tag বাছো।' }, options: ['isn\'t it', 'isn\'t there', 'is there'], answer: 1, whyWrong: ['there is → there — মনে রাখো।', null, 'হ্যাঁ-বাচকের পরে না-বাচক।'] }, 'there → there — এই নিয়ম।'),
        q('mcq', 3, 'tag.special_subjects', { prompt: { en: 'She seldom comes late, ___?', bn: 'ঠিক tag বাছো।' }, options: ['doesn\'t she', 'does she', 'isn\'t she'], answer: 1, whyWrong: ['seldom — না-বাচক।', null, 'সাহায্যকারী does।'] }, 'seldom → does she — এই নিয়ম।'),
        q('mcq', 3, 'tag.special_subjects', { prompt: { en: 'A few students passed, ___?', bn: 'ঠিক tag বাছো।' }, options: ['did they', 'didn\'t they', 'didn\'t it'], answer: 1, whyWrong: ['a few — হ্যাঁ-বাচক।', null, 'কর্তা they।'] }, 'a few → didn\'t they — এই নিয়ম।'),
        q('fill', 1, 'tag.special_subjects', { prompt: { en: 'Nobody came, did ___?', bn: 'সর্বনাম লেখো।' }, accept: ['they'] }, 'nobody → they — এই নিয়ম।'),
        q('fill', 2, 'tag.special_subjects', { prompt: { en: 'Nothing happened, ___ it?', bn: 'সাহায্যকারী লেখো।' }, accept: ['did'] }, 'nothing — না-বাচক, did it।'),
        q('error', 2, 'tag.special_subjects', { prompt: TAP, segments: ['He hardly', 'speaks to anyone,', 'doesn\'t he?'], wrong: 2, fix: 'does he?' }, 'hardly — না-বাচক।'),
        q('error', 3, 'tag.special_subjects', { prompt: TAP, segments: ['Somebody has', 'taken my pen,', 'hasn\'t he?'], wrong: 2, fix: 'haven\'t they?' }, 'somebody → they — এই নিয়ম।'),
        q('correct', 2, 'tag.special_subjects', { prompt: { en: 'There is a problem, isn\'t it?', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['There is a problem, isn\'t there?'] }, 'there is → there — এই নিয়ম।'),
        q('translate', 2, 'tag.special_subjects', { prompt: { bn: 'কিছুই ঘটেনি, তাই তো?' }, accept: ['Nothing happened, did it?'] }, 'nothing → did it — এই নিয়ম।'),
        q('translate', 3, 'tag.special_subjects', { prompt: { bn: 'সবাই উপস্থিত ছিল, তাই না?' }, accept: ['Everyone was present, weren\'t they?', 'Everybody was present, weren\'t they?', 'Everyone was there, weren\'t they?', 'Everybody was there, weren\'t they?'] }, 'everyone → they — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Imperatives, let\'s and "I am → aren\'t I"', bn: 'আদেশ, let\'s আর I am → aren\'t I' },
      minutes: 10,
      concepts: ['tag.imperative'],
      learn: 'কয়েকটা বিশেষ ক্ষেত্র মুখস্থ রাখতে হয়। **আদেশ / অনুরোধ** → **will you?** (না-বাচক আদেশেও): Open the door, **will you?** Don\'t be late, **will you?** **Let\'s** (চলো আমরা) → **shall we?**: Let\'s go, **shall we?** কিন্তু **Let me / Let him** (অনুমতি) → **will you?** **I am** → **aren\'t I?** (amn\'t I নেই): I am late, **aren\'t I?** কিন্তু **I\'m not** → **am I?**',
      why: 'এই চারটা ক্ষেত্র পরীক্ষায় সবচেয়ে বেশি আসে, কারণ নিয়ম সাধারণ ছাঁচ মানে না — "Let\'s go, won\'t we?", "I am right, am not I?" জাতীয় ভুল উত্তর বিকল্পে থাকে। কথায়ও "Pass the salt, will you?" খুব স্বাভাবিক ভদ্রতা।',
      concept: `**বিশেষ tag**

| বাক্য | tag |
|---|---|
| Open the door, | **will you?** / won't you? |
| Don't be late, | **will you?** |
| Please help me, | **will you?** |
| **Let's** go out, | **shall we?** |
| **Let me** help you, | **will you?** |
| **Let him** go, | **will you?** |
| **I am** late, | **aren't I?** |
| **I'm not** late, | **am I?** |`,
      explain: `**let's বনাম let me / let him:**
| শব্দ | অর্থ | tag |
|---|---|---|
| let's (let us) | চলো আমরা — প্রস্তাব | shall we? |
| let me / let him | অনুমতি দাও — অনুরোধ | will you? |

**আদেশে won't you?** — আরও আন্তরিক নিমন্ত্রণে: Have some tea, **won't you?**

**aren't I — কেন?** amn't I ইংরেজিতে চলে না, am I not খুব আনুষ্ঠানিক, তাই কথ্য আর পরীক্ষা দুটোতেই **aren't I?**
- I am your friend, **aren't I?**
- I am not wrong, **am I?**

**বিস্ময় বা মন্তব্যে একই চিহ্নের tag (কম প্রচলিত):** So you're the new teacher, **are you?** — বিস্ময় বা ব্যঙ্গ; পরীক্ষায় সাধারণত নিয়মমাফিক উল্টো tag-ই চায়।

**must:** You must go, **mustn't you?** (বাধ্যবাধকতা) / He must be tired, **isn't he?** (অনুমানে — পরের ক্রিয়া দেখে)

এই অংশের নিয়মগুলো যুক্তি দিয়ে বের করা কঠিন, তাই সোজা মুখস্থ করো — আদেশে will you, let's-এ shall we, I am-এ aren't I। একটা কাগজে চারটে লাইন লিখে দেওয়ালে সেঁটে রাখলেই কয়েক দিনে মনে বসে যাবে।

কথ্য ইংরেজিতে আদেশের পরে will you যোগ করলে আদেশটা নরম আর ভদ্র শোনায়, তাই রোজকার কথায় এটা খুব কাজের।

পরীক্ষার বিকল্পে প্রায়ই won't we, do you, amn't I জাতীয় ভুল উত্তর রাখা হয়, যেগুলো সাধারণ নিয়মে ঠিক মনে হয়। তাই এই চারটে ব্যতিক্রম আলাদা করে মনে রাখাই সবচেয়ে নিরাপদ।

**মনে রাখার উপায়:** "আদেশ — will you; let's — shall we; I am — aren't I।"

**পরীক্ষার ফাঁদ:** "Let's go for a walk, won't we?" → **shall we?**`,
      rules: [
        { formula: 'imperative → will you? · Let\'s → shall we? · Let me → will you?', note: 'আদেশ আর প্রস্তাবের বিশেষ tag।' },
        { formula: 'I am → aren\'t I? · I\'m not → am I?', note: 'amn\'t I চলে না।' },
      ],
      examples: [
        ex('দরজাটা খোলো, প্লিজ।', 'Open the door, will you?', 'আদেশ → will you।'),
        ex('দেরি কোরো না কিন্তু।', 'Don\'t be late, will you?', 'না-বাচক আদেশেও will you।'),
        ex('চলো বাইরে যাই।', 'Let\'s go out, shall we?', 'let\'s → shall we — মনে রাখো।'),
        ex('আমাকে সাহায্য করতে দাও।', 'Let me help you, will you?', 'let me → will you — মনে রাখো।'),
        ex('আমার দেরি হয়ে গেছে, তাই না?', 'I am late, aren\'t I?', 'I am → aren\'t I — মনে রাখো।'),
        ex('আমি ভুল নই, তাই তো?', 'I am not wrong, am I?', 'I\'m not → am I — মনে রাখো।'),
      ],
      translate: [
        { bn: 'চলো বাইরে যাই, কী বলো?', en: 'Let\'s go out, shall we?', literal: 'Let\'s go out, won\'t we?', note: 'let\'s → shall we — মনে রাখো।' },
        { bn: 'আমি তোমার বন্ধু, তাই না?', en: 'I am your friend, aren\'t I?', note: 'I am → aren\'t I — মনে রাখো।' },
        { bn: 'দেরি কোরো না কিন্তু।', en: 'Don\'t be late, will you?' },
        { bn: 'নুনটা একটু দাও তো।', en: 'Pass the salt, will you?' },
      ],
      rightWrong: [
        { wrong: 'Let\'s go for a walk, won\'t we?', right: 'Let\'s go for a walk, shall we?', why: 'let\'s → shall we — মনে রাখো।' },
        { wrong: 'I am right, amn\'t I?', right: 'I am right, aren\'t I?', why: 'amn\'t চলে না।' },
        { wrong: 'Don\'t shout, do you?', right: 'Don\'t shout, will you?', why: 'আদেশে will you।' },
      ],
      mistakes: [
        { title: 'let\'s আর let me গুলিয়ে ফেলা', body: '**Let me go, shall we?** ভুল — let me অনুমতি চাওয়া: **will you?** শুধু **let\'s** (চলো আমরা) → **shall we?**' },
        { title: 'না-বাচক আদেশে do you', body: '**Don\'t touch it, do you?** ভুল — আদেশে সবসময় **will you?**' },
      ],
      realLife: 'বাড়িতে: **"Switch off the fan, will you? Let\'s eat together tonight, shall we? I\'m not too late, am I?"**',
      revision: [
        'আদেশ (হ্যাঁ বা না) → will you?',
        'let\'s → shall we? — মনে রাখো।',
        'let me / let him → will you? — মনে রাখো।',
        'I am → aren\'t I?; I\'m not → am I? — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'tag.imperative', { prompt: { en: 'Open the door, ___?', bn: 'ঠিক tag বাছো।' }, options: ['will you', 'do you', 'don\'t you'], answer: 0, whyWrong: [null, 'আদেশে do নয়।', 'আদেশে don\'t নয়।'] }, 'আদেশ → will you।'),
        q('mcq', 1, 'tag.imperative', { prompt: { en: 'Let\'s go out, ___?', bn: 'ঠিক tag বাছো।' }, options: ['will we', 'shall we', 'won\'t we'], answer: 1, whyWrong: ['let\'s-এ shall।', null, 'let\'s-এ shall।'] }, 'let\'s → shall we — এই নিয়ম।'),
        q('mcq', 2, 'tag.imperative', { prompt: { en: 'I am late, ___?', bn: 'ঠিক tag বাছো।' }, options: ['amn\'t I', 'aren\'t I', 'am not I'], answer: 1, whyWrong: ['amn\'t নেই।', null, 'ক্রম ভুল।'] }, 'I am → aren\'t I — এই নিয়ম।'),
        q('mcq', 2, 'tag.imperative', { prompt: { en: 'Don\'t be late, ___?', bn: 'ঠিক tag বাছো।' }, options: ['do you', 'will you', 'are you'], answer: 1, whyWrong: ['আদেশে do নয়।', null, 'আদেশে are নয়।'] }, 'না-বাচক আদেশ → will you।'),
        q('mcq', 3, 'tag.imperative', { prompt: { en: 'Let me help you, ___?', bn: 'ঠিক tag বাছো।' }, options: ['shall we', 'will you', 'shall I not'], answer: 1, whyWrong: ['let me — let\'s নয়।', null, 'প্রচলিত নয়।'] }, 'let me → will you — এই নিয়ম।'),
        q('mcq', 3, 'tag.imperative', { prompt: { en: 'I\'m not wrong, ___?', bn: 'ঠিক tag বাছো।' }, options: ['aren\'t I', 'am I', 'are I'], answer: 1, whyWrong: ['না-বাচকের পরে হ্যাঁ-বাচক।', null, 'I-এর সঙ্গে are নয়।'] }, 'I\'m not → am I — এই নিয়ম।'),
        q('fill', 1, 'tag.imperative', { prompt: { en: 'Pass the salt, ___ you?', bn: 'ঠিক শব্দ লেখো।' }, accept: ['will', 'would', 'won\'t', 'can', 'could'] }, 'আদেশ — will you।'),
        q('fill', 2, 'tag.imperative', { prompt: { en: 'I am your friend, ___ I?', bn: 'ঠিক শব্দ লেখো।' }, accept: ['aren\'t'] }, 'I am → aren\'t I — এই নিয়ম।'),
        q('error', 2, 'tag.imperative', { prompt: TAP, segments: ['Let\'s finish', 'the work first,', 'won\'t we?'], wrong: 2, fix: 'shall we?' }, 'let\'s → shall we — এই নিয়ম।'),
        q('error', 3, 'tag.imperative', { prompt: TAP, segments: ['Don\'t make', 'a noise,', 'do you?'], wrong: 2, fix: 'will you?' }, 'আদেশ → will you।'),
        q('correct', 2, 'tag.imperative', { prompt: { en: 'I am right, amn\'t I?', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I am right, aren\'t I?'] }, 'aren\'t I — এই নিয়ম।'),
        q('translate', 2, 'tag.imperative', { prompt: { bn: 'চলো বাইরে যাই, কী বলো?' }, accept: ['Let\'s go out, shall we?'] }, 'let\'s → shall we — এই নিয়ম।'),
        q('translate', 3, 'tag.imperative', { prompt: { bn: 'আমি তোমার বন্ধু, তাই না?' }, accept: ['I am your friend, aren\'t I?'] }, 'I am → aren\'t I — এই নিয়ম।'),
      ],
    }),
  ],
};
