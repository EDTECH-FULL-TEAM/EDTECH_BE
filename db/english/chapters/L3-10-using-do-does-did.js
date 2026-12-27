'use strict';

/**
 * L3-10 Using Do, Does and Did. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: choosing do / does / did as the helping verb in negatives and questions (tricky subjects, V1 after),
 * do / does / did for emphasis (I do like it, Do come in), and do as the main verb (do the work, did do,
 * do vs make). Negatives and yes / no questions were introduced in L3-04 and L3-05; this chapter makes the
 * choice automatic and adds the other two uses.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-10-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-10',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Do / does / did-এর তিন কাজ: না-বাচক আর প্রশ্নে সাহায্যকারী (কঠিন কর্তা চিনে ঠিক রূপ বাছা), জোর দিতে (I do like it. Do come in.), আর মূল ক্রিয়া হিসেবে "করা" (do the work, did his duty) — সঙ্গে do বনাম make।',
    en: 'Do, does and did as helping verbs, for emphasis and as the main verb "do" (with do vs make).',
  },
  prerequisites: ['L3-04', 'L3-05'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Choosing do, does or did', bn: 'Do, does না did — ঠিকটা বাছা' },
      minutes: 10,
      concepts: ['do.choose_form'],
      learn: 'না-বাচক আর প্রশ্নে do / does / did বসে, আর তার পরে ক্রিয়া সবসময় **V1**। কোনটা বসবে তা ঠিক করে **দুটো জিনিস — কাল আর কর্তা**: অতীত হলে সবার জন্য **did**; এখনকার কথা হলে একবচন কর্তায় (he, she, it, Rina, the shop) **does**, বাকি সবার (I, we, you, they, বহুবচন) **do**। L3-04 আর L3-05-এ নিয়মটা শিখেছ; এখানে কঠিন কর্তা দেখে ঠিকটা বাছার অভ্যাস।',
      why: 'নিয়ম জানলেও পরীক্ষায় ভুল হয় যখন কর্তাটা চেনা যায় না — "My brother and I", "Everyone", "The people", "Each student", "Nobody"। কর্তা একবচন না বহুবচন ধরতে না পারলে do / does ভুল হয়। আবার does বা did-এর পরে s বা V2 রেখে দেওয়ার ভুল তো আছেই — error spotting-এর প্রশ্নে এগুলো প্রায় প্রতি বছর আসে।',
      concept: `**দুই প্রশ্নে সিদ্ধান্ত:**
1. কাল অতীত? → **did** (সবার জন্য)।
2. এখন / নিয়মিত? → কর্তা একবচন? **does** : **do**

| কর্তা | এখন | অতীত |
|---|---|---|
| I, we, you, they | do | did |
| he, she, it, একজন | does | did |
| My parents, the people | do | did |
| Everyone, nobody, each student | does | did |

**তারপর ক্রিয়া V1:** does **go** (goes ✗), did **see** (saw ✗)`,
      explain: `**কঠিন কর্তা — কোনটা একবচন?**
| কর্তা | একবচন / বহুবচন | উদাহরণ |
|---|---|---|
| My brother and I | বহুবচন | **Do** my brother and I need a pass? |
| Everyone / everybody | একবচন | **Does** everyone know the rule? |
| Nobody / no one | একবচন | Nobody **does** that here. |
| Each student | একবচন | **Does** each student get a book? |
| The people / the police | বহুবচন | **Do** the police know? |
| Mathematics / the news | একবচন | The news **doesn't** surprise me. |
| The children | বহুবচন | The children **don't** like it. |

**does / did-এর পরে চিহ্ন দু'বার নয়:**
- She **doesn't know**. (doesn't knows ✗)
- **Did** he **come**? (Did he came ✗)

**be আর modal থাকলে do নয়:** He **isn't** ready (He doesn't ready ✗). **Can** you swim? (Do you can ✗)

**মনে রাখার উপায়:** কর্তার সংখ্যা নিয়ে সন্দেহ হলে কর্তার জায়গায় he বা they বসিয়ে দেখো — যেটা মানায়, সেই অনুযায়ী does বা do। do-পরিবার একটা "বাহক" — s আর অতীতের চিহ্ন বয়ে নিয়ে যায় (does, did)। তাই মূল ক্রিয়াটা হালকা হয়ে V1-এ ফেরে।

**পরীক্ষার ফাঁদ:** "Everyone ___ not like noise." — everyone একবচন, তাই **does**।`,
      rules: [
        { formula: 'past → did · present + singular subject → does · otherwise → do', note: 'আগে কাল, তারপর কর্তা দেখে বাছো।' },
        { formula: 'do / does / did + V1', note: 'পরে সবসময় মূল রূপ — s বা অতীত নয়।' },
      ],
      examples: [
        ex('সবাই কি নিয়মটা জানে?', 'Does everyone know the rule?', 'everyone একবচন — does।'),
        ex('আমার আর আমার ভাইয়ের কি পাস নিতে হবে?', 'Do my brother and I need a pass?', 'দুজন — do।'),
        ex('বাচ্চারা এটা পছন্দ করে না।', 'The children don\'t like it.', 'বহুবচন — don\'t।'),
        ex('খবরটা আমাকে অবাক করে না।', 'The news doesn\'t surprise me.', 'news একবচন — doesn\'t।'),
        ex('পুলিশ কি জানে?', 'Do the police know?', 'police বহুবচন — do।'),
        ex('সে কি কাল এসেছিল?', 'Did he come yesterday?', 'অতীত — did, তারপর V1।'),
      ],
      translate: [
        { bn: 'সবাই কি নিয়মটা জানে?', en: 'Does everyone know the rule?', note: 'everyone দেখতে বহু, আসলে একবচন।' },
        { bn: 'বাচ্চারা এটা পছন্দ করে না।', en: 'The children don\'t like it.', note: 'children বহুবচন — don\'t।' },
        { bn: 'পুলিশ কি জানে?', en: 'Do the police know?' },
        { bn: 'সে কি কাল এসেছিল?', en: 'Did he come yesterday?' },
      ],
      rightWrong: [
        { wrong: 'Do everyone know the rule?', right: 'Does everyone know the rule?', why: 'everyone একবচন — does।' },
        { wrong: 'The children doesn\'t like it.', right: 'The children don\'t like it.', why: 'children বহুবচন — don\'t।' },
        { wrong: 'Did he came yesterday?', right: 'Did he come yesterday?', why: 'did-এর পরে V1।' },
      ],
      mistakes: [
        { title: 'Everyone, nobody-কে বহুবচন ভাবা', body: '"সবাই" শুনে মনে হয় অনেকে, তাই **Do everyone…?** লেখা হয়। ব্যাকরণে everyone, everybody, nobody, each — একবচন: **Does everyone…?**' },
        { title: 'does-এর পরে s', body: '**She doesn\'t knows. Does it works?** ভুল — s একবারই, does-এ: **She doesn\'t know. Does it work?**' },
      ],
      realLife: 'অফিসের নোটিস নিয়ে প্রশ্ন: **"Does everyone have to sign? Do the new staff know about it? Did the manager approve it?"**',
      revision: [
        'অতীত — did; এখন, একবচন — does; বাকি — do।',
        'everyone, nobody, each — একবচন; police, children — বহুবচন।',
        'do / does / did-এর পরে V1।',
        'be বা modal থাকলে do নয়।',
      ],
      items: [
        q('mcq', 1, 'do.choose_form', { prompt: { en: '___ the children like milk?', bn: 'ঠিক শব্দ বাছো।' }, options: ['Do', 'Does', 'Is'], answer: 0, whyWrong: [null, 'children বহুবচন।', 'like-এর সঙ্গে is নয়।'] }, 'বহুবচন — do।'),
        q('mcq', 1, 'do.choose_form', { prompt: { en: '___ he come to the meeting yesterday?', bn: 'ঠিক শব্দ বাছো।' }, options: ['Does', 'Did', 'Do'], answer: 1, whyWrong: ['yesterday — অতীত।', null, 'অতীত, আর he একবচন।'] }, 'অতীত — did।'),
        q('mcq', 2, 'do.choose_form', { prompt: { en: '___ everyone know the new rule?', bn: 'ঠিক শব্দ বাছো।' }, options: ['Do', 'Does', 'Are'], answer: 1, whyWrong: ['everyone একবচন।', null, 'know-এর সঙ্গে are নয়।'] }, 'everyone একবচন — does।'),
        q('mcq', 2, 'do.choose_form', { prompt: { en: 'The news ___ surprise me.', bn: '"খবরটা আমাকে অবাক করে না।"' }, options: ['don\'t', 'doesn\'t', 'isn\'t'], answer: 1, whyWrong: ['news একবচন।', null, 'surprise ক্রিয়া — be নয়।'] }, 'news একবচন — doesn\'t।'),
        q('mcq', 3, 'do.choose_form', { prompt: { en: '___ my sister and I need to bring our photos?', bn: 'ঠিক শব্দ বাছো।' }, options: ['Does', 'Do', 'Am'], answer: 1, whyWrong: ['দুজন — বহুবচন।', null, 'need ক্রিয়া — be নয়।'] }, 'দুজন — do।'),
        q('mcq', 3, 'do.choose_form', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He doesn\'t ready yet.', 'He isn\'t ready yet.', 'He don\'t ready yet.'], answer: 1, whyWrong: ['ready বিশেষণ — be লাগে, do নয়।', null, 'be লাগে, do নয়।'] }, 'বিশেষণের আগে be — do নয়।'),
        q('fill', 1, 'do.choose_form', { prompt: { en: 'She ___ not eat fish.', bn: '"সে মাছ খায় না।"' }, accept: ['does'] }, 'একবচন — does।'),
        q('fill', 2, 'do.choose_form', { prompt: { en: '___ the police know about the theft?', bn: '"পুলিশ কি চুরির কথা জানে?"' }, accept: ['Do'] }, 'police বহুবচন — do।'),
        q('error', 2, 'do.choose_form', { prompt: TAP, segments: ['Does', 'the machine', 'works properly?'], wrong: 2, fix: 'work properly?' }, 'does-এর পরে V1।'),
        q('error', 3, 'do.choose_form', { prompt: TAP, segments: ['Nobody', 'do', 'that work here.'], wrong: 1, fix: 'does' }, 'nobody একবচন — does।'),
        q('correct', 2, 'do.choose_form', { prompt: { en: 'Do everyone have a ticket?', bn: 'প্রশ্নটি ঠিক করে লেখো।' }, accept: ['Does everyone have a ticket?', 'Does everybody have a ticket?'] }, 'everyone একবচন — does।'),
        q('translate', 2, 'do.choose_form', { prompt: { bn: 'বাচ্চারা এটা পছন্দ করে না।' }, accept: ['The children don\'t like it.', 'The children don\'t like this.', 'Children don\'t like it.', 'Children don\'t like this.', 'The kids don\'t like it.', 'The kids don\'t like this.'] }, 'বহুবচন — don\'t।'),
        q('translate', 3, 'do.choose_form', { prompt: { bn: 'সবাই কি নিয়মটা জানে?' }, accept: ['Does everyone know the rule?', 'Does everybody know the rule?', 'Does everyone know the rules?', 'Does everybody know the rules?', 'Does everyone know about the rule?'] }, 'everyone একবচন — does + V1।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Do, does, did for emphasis', bn: 'জোর দিতে do, does, did' },
      minutes: 8,
      concepts: ['do.emphasis'],
      learn: 'হ্যাঁ-বাচক বাক্যেও do / does / did বসানো যায় — **জোর দিতে**: I **do like** fish! (সত্যিই ভালোবাসি।) She **does work** hard. I **did call** you! (সত্যিই ফোন করেছিলাম।) আর আদেশ বা অনুরোধকে আন্তরিক করতে: **Do come** in! **Do sit** down. বাংলায় এই জোর আসে "তো", "সত্যিই", "অবশ্যই", "ই" দিয়ে — "আমি **তো** ফোন করেছিলাম!"',
      why: 'কেউ সন্দেহ করলে বা ভুল ধরলে উত্তর দিতে এই ছাঁচ লাগে — "You didn\'t tell me." "I **did** tell you!" অতিথিকে আন্তরিকভাবে ডাকতে "Do come again" বলা খুব ভদ্র। আবার পরীক্ষায় "He did went" জাতীয় ভুল ধরতে বুঝতে হয় — জোরের did-এর পরেও V1।',
      concept: `**সাধারণ বনাম জোর:**
| সাধারণ | জোর দিয়ে | বাংলায় ভাব |
|---|---|---|
| I like fish. | I **do like** fish. | আমি **তো** মাছ ভালোবাসি! |
| She works hard. | She **does work** hard. | ও **সত্যিই** খাটে। |
| I called you. | I **did call** you. | আমি **তো** ফোন করেছিলাম! |
| Come in. | **Do come** in. | **আসুন না**, ভেতরে আসুন। |

বলার সময় do / does / did-এর ওপর গলায় জোর পড়ে।`,
      explain: `**নিয়ম একই — চিহ্ন do-পরিবারে, ক্রিয়া V1:**
- She **does work** hard. (does works ✗)
- I **did call** you. (did called ✗)

**কখন ব্যবহার হয়:**
1. **কেউ উল্টো ভাবছে, তার জবাব:** "You don't care." — "I **do** care!"
2. **আংশিক স্বীকার + জোর:** I don't sing well, but I **do enjoy** singing.
3. **আন্তরিক অনুরোধ / আমন্ত্রণ:** **Do** come to the wedding. **Do** have some sweets.
4. **চিঠির শেষে:** **Do** write back soon.

**আদেশে Do + V1:** Do sit, do take, do visit — কোনো কর্তা নেই, শুধু Do + V1। না-বাচক আদেশ: **Don't** be late. **Don't** touch it.

**কোথায় চলে না:** be-এর সঙ্গে জোর দিতে do নয় — I **AM** ready (গলায় জোর), I do am ready ✗। (তবে আদেশে চলে: **Do be** careful!)

**আনুষ্ঠানিক লেখায়:** অভিযোগ বা আবেদনে "I did inform the office on 5 March" — তথ্যটা যে সত্যি, তা জোর দিয়ে বোঝাতে কাজে লাগে।

**মনে রাখার উপায়:** বাংলায় "তো / সত্যিই / অবশ্যই / -ই" দিয়ে যেখানে জোর দাও, ইংরেজিতে সেখানে do / does / did ঢুকিয়ে দাও, আর ক্রিয়াকে V1-এ ফেরাও।

**পরীক্ষার ফাঁদ:** "He did went to the office." — জোরের did-এর পরেও V1: **He did go to the office.**`,
      rules: [
        { formula: 'subject + do / does / did + V1 (emphasis)', note: 'হ্যাঁ-বাচকে জোর দিতে — "তো / সত্যিই"।' },
        { formula: 'Do + V1 … ! (polite invitation)', note: 'আন্তরিক অনুরোধ: Do come in.' },
      ],
      examples: [
        ex('আমি তো মাছ ভালোবাসি!', 'I do like fish!', 'জোর — do + V1।'),
        ex('ও সত্যিই খুব খাটে।', 'She does work very hard.', 'does-এর পরে V1 (work)।'),
        ex('আমি তো তোমাকে ফোন করেছিলাম!', 'I did call you!', 'অতীতে জোর — did + V1।'),
        ex('আসুন না, ভেতরে আসুন।', 'Do come in.', 'আন্তরিক আমন্ত্রণ।'),
        ex('আমি ভালো গাই না, তবে গাইতে সত্যিই ভালোবাসি।', 'I don\'t sing well, but I do enjoy singing.', 'আংশিক স্বীকার + জোর।'),
        ex('তাড়াতাড়ি চিঠির উত্তর দিয়ো।', 'Do write back soon.', 'চিঠির শেষে আন্তরিক অনুরোধ।'),
      ],
      translate: [
        { bn: 'আমি তো তোমাকে ফোন করেছিলাম!', en: 'I did call you!', literal: 'I did called you!', note: 'did-এর পরে V1।' },
        { bn: 'আসুন না, বসুন।', en: 'Do sit down.', note: 'আন্তরিক অনুরোধ।' },
        { bn: 'ও সত্যিই খুব খাটে।', en: 'She does work very hard.' },
        { bn: 'আবার আসবেন কিন্তু।', en: 'Do come again.' },
      ],
      rightWrong: [
        { wrong: 'I did called you!', right: 'I did call you!', why: 'জোরের did-এর পরেও V1।' },
        { wrong: 'She does works hard.', right: 'She does work hard.', why: 's একবারই — does-এ।' },
        { wrong: 'I do am ready.', right: 'I am ready.', why: 'be-এর সঙ্গে জোরের do বসে না — am-এর ওপর গলায় জোর দাও।' },
      ],
      mistakes: [
        { title: 'জোরের do-কে ভুল ভাবা', body: 'কেউ কেউ **I do like it** দেখে ভাবে এটা ভুল। না — এটা ঠিক, জোর বোঝায়। শুধু খেয়াল রাখো do-এর পরে V1 আছে কিনা।' },
        { title: 'জোরে s / অতীত দু\'বার', body: '**He does likes. They did went.** ভুল — **He does like. They did go.**' },
      ],
      realLife: 'বন্ধুর অভিমান ভাঙাতে: **"I did send you a message, but it didn\'t reach you. I do want to come. Do wait for me!"**',
      revision: [
        'জোর দিতে do / does / did + V1।',
        'বাংলার "তো / সত্যিই" → do।',
        'আন্তরিক অনুরোধ: Do come in. Do write.',
        'be-এর সঙ্গে জোরের do নয় (আদেশ ছাড়া)।',
      ],
      items: [
        q('mcq', 1, 'do.emphasis', { prompt: { bn: '"আমি তো ফোন করেছিলাম!" — কোনটি?' }, options: ['I did called you!', 'I did call you!', 'I do called you!'], answer: 1, whyWrong: ['did-এর পরে V1।', null, 'অতীত — did।'] }, 'জোর — did + V1।'),
        q('mcq', 1, 'do.emphasis', { prompt: { bn: 'অতিথিকে আন্তরিকভাবে "আসুন না, ভেতরে আসুন" — কোনটি?' }, options: ['Do come in.', 'Does come in.', 'Did come in.'], answer: 0, whyWrong: [null, 'আদেশে কর্তা নেই — does নয়।', 'অনুরোধ এখনকার — did নয়।'] }, 'আন্তরিক অনুরোধ — Do + V1।'),
        q('mcq', 2, 'do.emphasis', { prompt: { en: 'She ___ work very hard.', bn: '"ও সত্যিই খুব খাটে।"' }, options: ['do', 'does', 'did'], answer: 1, whyWrong: ['she একবচন।', null, '"খাটে" — এখনকার অভ্যাস।'] }, 'একবচন, এখন — does।'),
        q('mcq', 2, 'do.emphasis', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She does works hard.', 'She does work hard.', 'She do works hard.'], answer: 1, whyWrong: ['s দু\'বার।', null, 'একবচন — does, আর V1।'] }, 'does-এর পরে V1।'),
        q('mcq', 3, 'do.emphasis', { prompt: { en: '"You never help me." — "That\'s not true. I ___ help you!"', bn: 'জোর দিয়ে উত্তর।' }, options: ['do', 'am', 'does'], answer: 0, whyWrong: [null, 'help ক্রিয়া — be নয়।', 'I-এর সঙ্গে do।'] }, 'জোর — I do help।'),
        q('mcq', 3, 'do.emphasis', { prompt: { bn: 'কোন বাক্যটি ভুল?' }, options: ['I do am ready.', 'Do be careful!', 'I did tell you.'], answer: 0, whyWrong: [null, 'আদেশে Do be চলে।', 'ঠিক আছে — জোর।'] }, 'be-এর সঙ্গে জোরের do বসে না (আদেশ ছাড়া)।'),
        q('fill', 1, 'do.emphasis', { prompt: { en: 'I ___ like fish!', bn: '"আমি তো মাছ ভালোবাসি!"' }, accept: ['do'] }, 'I-এর সঙ্গে জোরের do।'),
        q('fill', 2, 'do.emphasis', { prompt: { en: '___ write back soon.', bn: '"তাড়াতাড়ি চিঠির উত্তর দিয়ো।"' }, accept: ['Do', 'Please'] }, 'আন্তরিক অনুরোধ — Do।'),
        q('error', 2, 'do.emphasis', { prompt: TAP, segments: ['I', 'did locked', 'the door, I am sure.'], wrong: 1, fix: 'did lock' }, 'জোরের did-এর পরে V1।'),
        q('error', 3, 'do.emphasis', { prompt: TAP, segments: ['He', 'does likes', 'spicy food.'], wrong: 1, fix: 'does like' }, 's একবারই — does-এ।'),
        q('correct', 2, 'do.emphasis', { prompt: { en: 'They did went to the office.', bn: 'বাক্যটি ঠিক করে লেখো (জোর রেখে)।' }, accept: ['They did go to the office.'] }, 'did-এর পরে V1।'),
        q('build', 2, 'do.emphasis', { prompt: { bn: 'জোর দিয়ে বাক্য বানাও: "আমি তো তোমাকে বলেছিলাম!"' }, words: ['I', 'did', 'tell', 'you'], accept: ['I did tell you!'] }, 'জোর — did + V1।'),
        q('translate', 3, 'do.emphasis', { prompt: { bn: 'আমি ভালো গাই না, তবে গাইতে সত্যিই ভালোবাসি।' }, accept: ['I don\'t sing well, but I do enjoy singing.', 'I don\'t sing well but I do love singing.', 'I don\'t sing well, but I do like singing.', 'I don\'t sing well but I do love to sing.', 'I don\'t sing well but I really love singing.', 'I don\'t sing well but I really enjoy singing.', 'I don\'t sing well but I do like to sing.'] }, 'আংশিক স্বীকার + জোরের do।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Do as the main verb; do or make', bn: 'মূল ক্রিয়া do — আর do না make' },
      minutes: 12,
      concepts: ['do.main_verb'],
      learn: 'do নিজেও একটা মূল ক্রিয়া — অর্থ "**করা**": I **do** my homework. She **does** the cooking. He **did** his duty. তখন প্রশ্ন আর না-বাচকে দুটো do পাশাপাশি আসতে পারে: What **did** you **do**? I **don\'t do** that. এটা ভুল নয়! আর বাংলার "করা" ইংরেজিতে সবসময় do নয় — অনেক জায়গায় **make**: make tea, make a mistake, make a plan।',
      why: '"What did you do?" দেখে অনেকে ভাবে do দু\'বার ভুল, আবার "What you did?" লেখে। "I did a mistake", "Do a plan", "Make homework" — বাংলার "করা" থেকে do / make গুলিয়ে ফেলা খুব চেনা ভুল, আর পরীক্ষার collocation ও error spotting প্রশ্নে এগুলো আসে। (L5-09-এ আরও collocation শিখবে।)',
      concept: `**দুই রকম do একই বাক্যে:**
What **did** you **do** yesterday?
(সাহায্যকারী) (মূল ক্রিয়া — করা)

| বাক্য | do-এর কাজ |
|---|---|
| I **do** my homework. | মূল ক্রিয়া |
| **Do** you **do** yoga? | প্রথমটা সাহায্যকারী, দ্বিতীয়টা মূল |
| She **doesn't do** any work. | doesn't সাহায্যকারী, do মূল |

**do = কাজ, দায়িত্ব; make = কিছু তৈরি করা।**`,
      explain: `**do-এর রূপ (মূল ক্রিয়া হিসেবে):** do – did – done; does (একবচনে); doing
- He **does** the shopping. They **did** a good job. I **have done** it. What **are** you **doing**?

**do না make — চেনা জোড়া:**
| do | make |
|---|---|
| do homework | make tea / food |
| do the work / a job | make a mistake |
| do your duty | make a plan |
| do the washing / cooking | make money |
| do exercise / yoga | make a decision |
| do a favour | make a promise |
| do business | make a phone call |
| do your best | make friends |
| do damage / harm | make a noise |

**সহজ সূত্র:** দুটো শব্দেরই বাংলা "করা", তাই অনুবাদে সবচেয়ে বেশি গোলমাল হয় এখানেই। কাজ, দায়িত্ব, অস্পষ্ট "কিছু করা" → **do** (do something, do nothing, do everything)। নতুন কিছু তৈরি হলে বা ফল বেরোলে → **make**।

**"কী করো?" দুই অর্থ:**
- **What do you do?** = তোমার পেশা কী?
- **What are you doing?** = এখন কী করছ?

**মনে রাখার উপায়:** বাংলার "করা" দেখলে আগে ভাবো — কোনো নতুন জিনিস কি তৈরি হচ্ছে? হলে make, না হলে do। আর বাক্যে মূল ক্রিয়া আর কোনো না থাকলে do-টাই মূল ক্রিয়া — তখন প্রশ্নে আরেকটা do আসবে।

**পরীক্ষার ফাঁদ:** "He did a mistake." → **He made a mistake.** "Make your homework." → **Do your homework.**`,
      rules: [
        { formula: 'do / does / did + do (main verb)', note: 'প্রশ্ন ও না-বাচকে দুটো do পাশাপাশি — ঠিক।' },
        { formula: 'do = work, duty, activity · make = create, produce', note: 'কাজ-দায়িত্বে do, তৈরিতে make।' },
      ],
      examples: [
        ex('আমি রোজ বাড়ির কাজ করি।', 'I do my homework every day.', 'মূল ক্রিয়া do।'),
        ex('তুমি কাল কী করলে?', 'What did you do yesterday?', 'দুটো do — ঠিক।'),
        ex('ও কোনো কাজ করে না।', 'She doesn\'t do any work.', 'doesn\'t-এর পরে মূল ক্রিয়া do।'),
        ex('আমি একটা ভুল করেছি।', 'I have made a mistake.', 'ভুল — make।'),
        ex('মা চা বানাচ্ছেন।', 'Mother is making tea.', 'তৈরি — make।'),
        ex('তুমি কী করো? (পেশা)', 'What do you do?', 'পেশা জিজ্ঞেস করা।'),
      ],
      translate: [
        { bn: 'তুমি কাল কী করলে?', en: 'What did you do yesterday?', literal: 'What you did yesterday?', note: 'দুটো do — সাহায্যকারী আর মূল।' },
        { bn: 'আমি একটা ভুল করেছি।', en: 'I have made a mistake.', literal: 'I have done a mistake.', note: 'ভুল — make।' },
        { bn: 'ও রোজ যোগব্যায়াম করে।', en: 'She does yoga every day.' },
        { bn: 'আমাদের একটা পরিকল্পনা করতে হবে।', en: 'We have to make a plan.' },
      ],
      rightWrong: [
        { wrong: 'He did a mistake.', right: 'He made a mistake.', why: 'ভুল — make a mistake।' },
        { wrong: 'Make your homework.', right: 'Do your homework.', why: 'বাড়ির কাজ — do homework।' },
        { wrong: 'What you did yesterday?', right: 'What did you do yesterday?', why: 'প্রশ্নে did, তারপর মূল ক্রিয়া do।' },
      ],
      mistakes: [
        { title: 'দুটো do দেখে ঘাবড়ে যাওয়া', body: '**What do you do? I don\'t do that.** — দুটো do-ই ঠিক। প্রথমটা সাহায্যকারী, দ্বিতীয়টা মূল ক্রিয়া "করা"।' },
        { title: '"করা" মানেই do', body: 'বাংলায় চা করা, ভুল করা, পরিকল্পনা করা, ফোন করা — ইংরেজিতে **make tea, make a mistake, make a plan, make a call।**' },
      ],
      realLife: 'ইন্টারভিউতে: **"What do you do in your free time?" — "I do yoga and I make short videos. I also do some volunteer work."**',
      revision: [
        'do মূল ক্রিয়াও হয় — "করা"।',
        'What did you do? — দুটো do ঠিক।',
        'কাজ / দায়িত্বে do; তৈরিতে make।',
        'make a mistake, do homework — মুখস্থ জোড়া।',
      ],
      items: [
        q('mcq', 1, 'do.main_verb', { prompt: { bn: '"তুমি কাল কী করলে?" — কোনটি?' }, options: ['What you did yesterday?', 'What did you do yesterday?', 'What did you did yesterday?'], answer: 1, whyWrong: ['প্রশ্নে did লাগে।', null, 'did-এর পরে V1।'] }, 'did + মূল ক্রিয়া do।'),
        q('mcq', 1, 'do.main_verb', { prompt: { en: 'I have ___ a mistake.', bn: '"আমি একটা ভুল করেছি।"' }, options: ['done', 'made', 'did'], answer: 1, whyWrong: ['ভুলের সঙ্গে make।', null, 'have-এর পরে V3, আর ভুলে make।'] }, 'ভুলের সঙ্গে make a mistake।'),
        q('mcq', 2, 'do.main_verb', { prompt: { en: 'Please ___ your homework first.', bn: 'ঠিক শব্দ বাছো।' }, options: ['make', 'do', 'does'], answer: 1, whyWrong: ['homework-এর সঙ্গে do।', null, 'অনুরোধে V1 — do।'] }, 'বাড়ির কাজ — do homework।'),
        q('mcq', 2, 'do.main_verb', { prompt: { en: 'She doesn\'t ___ any work at home.', bn: 'ঠিক শব্দ বাছো।' }, options: ['does', 'do', 'make'], answer: 1, whyWrong: ['doesn\'t-এর পরে V1।', null, 'work-এর সঙ্গে do।'] }, 'doesn\'t-এর পরে মূল ক্রিয়া do।'),
        q('mcq', 3, 'do.main_verb', { prompt: { bn: 'কোনটি ঠিক জোড়া?' }, options: ['do a decision', 'make a decision', 'do a noise'], answer: 1, whyWrong: ['সিদ্ধান্ত — make।', null, 'শব্দ — make a noise।'] }, 'সিদ্ধান্ত — make a decision।'),
        q('mcq', 3, 'do.main_verb', { prompt: { bn: '"তোমার পেশা কী?" — স্বাভাবিক প্রশ্ন কোনটি?' }, options: ['What are you doing?', 'What do you do?', 'What do you make?'], answer: 1, whyWrong: ['এর মানে "এখন কী করছ?"।', null, 'এর মানে "কী বানাও?"।'] }, 'পেশা — What do you do?'),
        q('fill', 1, 'do.main_verb', { prompt: { en: 'Mother is ___ tea.', bn: '"মা চা বানাচ্ছেন।"' }, accept: ['making'] }, 'তৈরি — make।'),
        q('fill', 2, 'do.main_verb', { prompt: { en: 'She ___ yoga every morning.', bn: '"ও রোজ সকালে যোগব্যায়াম করে।"' }, accept: ['does', 'practises', 'practices'] }, 'একবচন — does yoga।'),
        q('error', 2, 'do.main_verb', { prompt: TAP, segments: ['He', 'did a big mistake', 'in the exam.'], wrong: 1, fix: 'made a big mistake' }, 'ভুল — make।'),
        q('error', 3, 'do.main_verb', { prompt: TAP, segments: ['We must', 'make our duty', 'honestly.'], wrong: 1, fix: 'do our duty' }, 'দায়িত্ব — do।'),
        q('correct', 2, 'do.main_verb', { prompt: { en: 'What you did yesterday?', bn: 'প্রশ্নটি ঠিক করে লেখো।' }, accept: ['What did you do yesterday?'] }, 'প্রশ্নে did, তারপর মূল ক্রিয়া do।'),
        q('translate', 2, 'do.main_verb', { prompt: { bn: 'আমাদের একটা পরিকল্পনা করতে হবে।' }, accept: ['We have to make a plan.', 'We must make a plan.', 'We need to make a plan.', 'We will have to make a plan.', 'We should make a plan.'] }, 'পরিকল্পনা — make a plan।'),
        q('translate', 3, 'do.main_verb', { prompt: { bn: 'ও কোনো কাজ করে না, শুধু আওয়াজ করে।' }, accept: ['He doesn\'t do any work, he only makes noise.', 'He does no work, he only makes noise.', 'He doesn\'t do any work, he just makes noise.', 'She doesn\'t do any work, she only makes noise.', 'She doesn\'t do any work, she just makes noise.', 'He doesn\'t do any work, he only makes a noise.', 'He doesn\'t do any work but only makes noise.', 'He does nothing, he only makes noise.'] }, 'কাজে do, আওয়াজে make।'),
      ],
    }),
  ],
};
