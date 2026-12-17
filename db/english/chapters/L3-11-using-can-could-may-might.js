'use strict';

/**
 * L3-11 Using Can, Could, May and Might. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: ability (can / could / be able to), permission (can / could / may), possibility (may / might / could,
 * can't for impossibility) and polite requests and offers (Could you …? May I …? Can I help you?).
 * Modals were introduced in L1-12; this chapter is about using them to build sentences from Bengali.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-11-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-11',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Can, could, may, might দিয়ে বাক্য: পারা (I can swim, I could swim as a child), অনুমতি (May I come in?), সম্ভাবনা (It may rain. He might be late.) আর ভদ্র অনুরোধ (Could you help me?) — বাংলার "পারি / পারতাম / হতে পারে / একটু…দেবেন?" থেকে ঠিক modal বাছা।',
    en: 'Can, could, may and might for ability, permission, possibility and polite requests.',
  },
  prerequisites: ['L1-12', 'L3-05'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Ability: can, could, be able to', bn: 'পারা — can, could, be able to' },
      minutes: 12,
      concepts: ['modal.ability'],
      learn: 'কেউ কিছু **পারে** বলতে **can + V1**: I **can** swim. She **can** speak Hindi. অতীতে পারত বলতে **could + V1**: I **could** run fast as a child. ভবিষ্যতে "পারবে" বলতে can-এর ভবিষ্যৎ রূপ নেই, তাই **will be able to**: You **will be able to** drive after a month. মনে রেখো — modal-এর পরে সবসময় **V1**, আর কর্তা যা-ই হোক, modal-এ s বসে না (He cans ✗)।',
      why: 'নিজের দক্ষতা বলা — "I can operate a computer. I can type 40 words a minute." — চাকরির আবেদন আর ইন্টারভিউতে সবচেয়ে বেশি লাগে। বাঙালি ছাত্রছাত্রীরা লেখে "He can speaks", "I can able to", "I will can" — এগুলো খুব চেনা ভুল। আবার বাংলার "পারলাম" (একবার পেরেছিলাম) আর "পারতাম" (অভ্যাসে পারতাম) — ইংরেজিতে আলাদা।',
      concept: `| বাংলা | ইংরেজি |
|---|---|
| আমি সাঁতার কাটতে **পারি**। | I **can** swim. |
| ছোটবেলায় আমি জোরে দৌড়তে **পারতাম**। | I **could** run fast as a child. |
| এক মাস পরে তুমি গাড়ি চালাতে **পারবে**। | You **will be able to** drive after a month. |
| আমি সাঁতার কাটতে **পারি না**। | I **can't** swim. |

**নিয়ম:** can / could + V1 — কোনো কর্তায় s নয়, to নয়।`,
      explain: `**can-এর রূপ ও গঠন:**
- হ্যাঁ: She **can speak** Hindi. (can speaks ✗ · cans ✗)
- না: She **cannot / can't** speak Hindi. (cannot এক শব্দে লেখা)
- প্রশ্ন: **Can** she **speak** Hindi? (Does she can ✗)

**could — অতীতের সাধারণ ক্ষমতা:**
- My grandfather **could read** Sanskrit. (দাদু সংস্কৃত পড়তে পারতেন)

**একবারের সাফল্য — was able to / managed to:**
বিশেষ কোনো একটা ঘটনায় "পারলাম" বললে **could নয়**:
- The exam was hard, but I **was able to** finish it. (পরীক্ষা কঠিন ছিল, তবু শেষ করতে পারলাম)
- না-বাচকে couldn't চলে: I **couldn't** finish it.

**be able to — যেখানে can বসে না:**
| কাল | রূপ |
|---|---|
| ভবিষ্যৎ | will be able to (will can ✗) |
| present perfect | have been able to |
| to-এর পরে | I want **to be able to** speak English. |

**মনে রাখার উপায়:** can একটা "আটকে থাকা" শব্দ — তার s হয় না, to হয় না, will হয় না। যেখানে আটকায়, সেখানে be able to ডাকো।

**পরীক্ষার ফাঁদ:** "I can able to do it." — can আর able to একসঙ্গে নয়: **I can do it** বা **I am able to do it**।`,
      rules: [
        { formula: 'can / could + V1 (no -s, no to)', note: 'এখন পারি — can; অতীতে পারতাম — could।' },
        { formula: 'will be able to + V1 · was able to (one success)', note: 'ভবিষ্যতে will be able to; একবার পারলাম — was able to।' },
      ],
      examples: [
        ex('আমি সাঁতার কাটতে পারি।', 'I can swim.', 'can-এর পরে V1।'),
        ex('ও হিন্দি বলতে পারে।', 'She can speak Hindi.', 'একবচনেও can — s নয়।'),
        ex('দাদু সংস্কৃত পড়তে পারতেন।', 'My grandfather could read Sanskrit.', 'অতীতের ক্ষমতা — could।'),
        ex('এক মাস পরে তুমি গাড়ি চালাতে পারবে।', 'You will be able to drive after a month.', 'ভবিষ্যৎ — will be able to।'),
        ex('পরীক্ষা কঠিন ছিল, তবু আমি শেষ করতে পারলাম।', 'The exam was hard, but I was able to finish it.', 'একবারের সাফল্য — was able to।'),
        ex('তুমি কি কম্পিউটার চালাতে পারো?', 'Can you operate a computer?', 'প্রশ্নে can সামনে।'),
      ],
      translate: [
        { bn: 'ও হিন্দি বলতে পারে।', en: 'She can speak Hindi.', literal: 'She can speaks Hindi.', note: 'can-এর পরে V1।' },
        { bn: 'এক মাস পরে তুমি গাড়ি চালাতে পারবে।', en: 'You will be able to drive after a month.', literal: 'You will can drive after a month.', note: 'will can হয় না।' },
        { bn: 'আমি সাঁতার কাটতে পারি না।', en: 'I can\'t swim.' },
        { bn: 'ছোটবেলায় আমি জোরে দৌড়তে পারতাম।', en: 'I could run fast as a child.' },
      ],
      rightWrong: [
        { wrong: 'He can speaks English.', right: 'He can speak English.', why: 'can-এর পরে V1, s নয়।' },
        { wrong: 'I will can help you.', right: 'I will be able to help you.', why: 'ভবিষ্যতে will be able to।' },
        { wrong: 'I can able to do it.', right: 'I can do it.', why: 'can আর able to একসঙ্গে বসে না।' },
      ],
      mistakes: [
        { title: 'Can-এর পরে to বা s', body: '**I can to swim. She can sings.** ভুল — modal-এর পরে খালি V1: **I can swim. She can sing.**' },
        { title: 'একবারের "পারলাম"-এ could', body: '"আগুন লেগেছিল, সবাই বেরোতে পারল" — **Everyone was able to get out.** (could get out বললে মনে হয় সাধারণ ক্ষমতা)' },
      ],
      realLife: 'আবেদনপত্রে দক্ষতা লিখতে: **"I can type in English and Bengali. I can use MS Excel. I will be able to join from next month."**',
      revision: [
        'পারি — can + V1; পারতাম — could + V1।',
        'পারবে — will be able to (will can নয়)।',
        'একবার পারলাম — was able to।',
        'can-এর পরে s, to, able — কিছুই নয়।',
      ],
      items: [
        q('mcq', 1, 'modal.ability', { prompt: { bn: '"ও হিন্দি বলতে পারে।" — কোনটি?' }, options: ['She can speaks Hindi.', 'She can speak Hindi.', 'She cans speak Hindi.'], answer: 1, whyWrong: ['can-এর পরে V1।', null, 'can-এ s বসে না।'] }, 'can-এর পরে V1।'),
        q('mcq', 1, 'modal.ability', { prompt: { bn: '"ছোটবেলায় আমি গাছে উঠতে পারতাম।" — ঠিক শব্দ?' , en: 'As a child, I ___ climb trees.' }, options: ['can', 'could', 'will'], answer: 1, whyWrong: ['অতীতের কথা।', null, 'ভবিষ্যৎ নয়।'] }, 'অতীতের ক্ষমতা — could।'),
        q('mcq', 2, 'modal.ability', { prompt: { bn: '"এক মাস পরে তুমি গাড়ি চালাতে পারবে।" — কোনটি?' }, options: ['You will can drive after a month.', 'You will be able to drive after a month.', 'You can will drive after a month.'], answer: 1, whyWrong: ['will can হয় না।', null, 'দুটো modal একসঙ্গে নয়।'] }, 'ভবিষ্যতে will be able to।'),
        q('mcq', 2, 'modal.ability', { prompt: { bn: '"তুমি কি কম্পিউটার চালাতে পারো?" — কোনটি?' }, options: ['Do you can operate a computer?', 'Can you operate a computer?', 'Can you operating a computer?'], answer: 1, whyWrong: ['modal-এর সঙ্গে do নয়।', null, 'can-এর পরে V1।'] }, 'প্রশ্নে can সামনে।'),
        q('mcq', 3, 'modal.ability', { prompt: { en: 'The fire spread fast, but everyone ___ get out safely.', bn: 'একবারের সাফল্য — ঠিকটা বাছো।' }, options: ['could', 'was able to', 'can'], answer: 1, whyWrong: ['বিশেষ একবারের সাফল্যে could নয়।', null, 'ঘটনা অতীতে।'] }, 'একবার পারলাম — was able to।'),
        q('mcq', 3, 'modal.ability', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I want to can speak English.', 'I want to be able to speak English.', 'I want can speak English.'], answer: 1, whyWrong: ['to-এর পরে can বসে না।', null, 'গঠন ভুল।'] }, 'to-এর পরে be able to।'),
        q('fill', 1, 'modal.ability', { prompt: { en: 'I ___ swim. (পারি)', bn: '"আমি সাঁতার কাটতে পারি।"' }, accept: ['can'] }, 'পারি — can।'),
        q('fill', 2, 'modal.ability', { prompt: { en: 'I ___ finish the paper in time. (পারিনি)', bn: '"আমি সময়ে পেপার শেষ করতে পারিনি।"' }, accept: ['couldn\'t', 'wasn\'t able to'] }, 'অতীতে পারিনি — couldn\'t।'),
        q('error', 2, 'modal.ability', { prompt: TAP, segments: ['My little sister', 'can reads', 'Bengali well.'], wrong: 1, fix: 'can read' }, 'can-এর পরে V1।'),
        q('error', 3, 'modal.ability', { prompt: TAP, segments: ['After the training', 'you will can', 'use the software.'], wrong: 1, fix: 'you will be able to' }, 'ভবিষ্যতে will be able to।'),
        q('correct', 2, 'modal.ability', { prompt: { en: 'I can able to type fast.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I can type fast.', 'I am able to type fast.'] }, 'can আর able to একসঙ্গে নয়।'),
        q('translate', 2, 'modal.ability', { prompt: { bn: 'আমি সাঁতার কাটতে পারি না।' }, accept: ['I can\'t swim.', 'I don\'t know how to swim.', 'I am not able to swim.'] }, 'পারি না — can\'t।'),
        q('translate', 3, 'modal.ability', { prompt: { bn: 'দাদু সংস্কৃত পড়তে পারতেন।' }, accept: ['My grandfather could read Sanskrit.', 'Grandfather could read Sanskrit.', 'Grandpa could read Sanskrit.', 'My grandpa could read Sanskrit.', 'My grandfather was able to read Sanskrit.', 'Dadu could read Sanskrit.'] }, 'অতীতের ক্ষমতা — could।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Permission: can, could, may', bn: 'অনুমতি — can, could, may' },
      minutes: 10,
      concepts: ['modal.permission'],
      learn: 'অনুমতি চাইতে বা দিতে **can / could / may**। ভদ্রতার মাত্রা আলাদা: **Can I** use your pen? (বন্ধুকে — সহজ), **Could I** use your phone? (একটু ভদ্র), **May I** come in, sir? (সবচেয়ে আনুষ্ঠানিক — অফিস, ক্লাস, ইন্টারভিউ)। অনুমতি দিতে: You **can / may** go now. না দিতে: You **can\'t / may not** park here। বাংলায় "আসতে পারি?", "নিতে পারি?" — সবই এই ছাঁচ।',
      why: 'ক্লাসে ঢোকা, বসের ঘরে যাওয়া, ইন্টারভিউ বোর্ডে ঢোকা — প্রথম বাক্যটাই "May I come in, sir?"। আবেদনপত্রে "May I request you to…" খুব চলে। বাঙালি ছাত্রছাত্রীরা লেখে "May I can come in?" বা "Can I to go?" — দুটো modal বা to একসঙ্গে বসিয়ে। আবার উত্তরে "Yes, you may" আর "No, you may not" ঠিক রাখতে হয়।',
      concept: `**অনুমতি চাওয়া — ভদ্রতার সিঁড়ি:**
| ছাঁচ | কোথায় |
|---|---|
| **Can I** …? | বন্ধু, পরিবার |
| **Could I** …? | অচেনা মানুষ, দোকান |
| **May I** …? | অফিস, শিক্ষক, ইন্টারভিউ |

**অনুমতি দেওয়া / না দেওয়া:**
- You **can / may** leave now.
- You **can't / may not** use phones here.

এখানে could মানে অতীত নয় — শুধু বেশি ভদ্র।`,
      explain: `**উদাহরণ — ঘটনা অনুযায়ী:**
| পরিস্থিতি | বাক্য |
|---|---|
| ক্লাসে দেরিতে ঢোকা | **May I** come in, sir? |
| বন্ধুর কাছে পেন | **Can I** borrow your pen? |
| দোকানে কাপড় পরে দেখা | **Could I** try this on? |
| অফিসে ছুটি চাওয়া | **May I** take leave tomorrow? |
| প্রশ্ন করতে চাওয়া | **May I** ask a question? |

**উত্তর:**
- Yes, of course. / Sure. / Yes, you may. (শিক্ষক বলেন)
- Sorry, you can't. / No, you may not.
- Could I…?-এর উত্তরে "Yes, you could" নয় — **Yes, you can** বা **Of course**।

**অতীতে অনুমতি:** "আগে এখানে ধূমপান করা যেত" → People **could** smoke here before. / People **were allowed to** smoke here.

**নিয়ম, নোটিস:** Visitors **may not** enter after 6 pm. Students **can** borrow two books.

**আবেদনপত্রে:** **May I** request you to grant me leave… — খুব প্রচলিত ভদ্র শুরু। দরখাস্তের প্রথম বা শেষ লাইনে এটা লিখলে ভাষা আনুষ্ঠানিক আর বিনীত শোনায়।

**মনে রাখার উপায়:** কার কাছে অনুমতি চাইছ, আগে সেটা ভাবো। যত উঁচু পদের মানুষ, তত may। আর প্রশ্নে modal একটাই — May I…? (May I can ✗)।

**পরীক্ষার ফাঁদ:** "May I can go out?" — দুটো modal একসঙ্গে নয়: **May I go out?**`,
      rules: [
        { formula: 'Can / Could / May + I + V1 …?', note: 'অনুমতি চাওয়া — may সবচেয়ে আনুষ্ঠানিক।' },
        { formula: 'You can / may + V1 · You can\'t / may not + V1', note: 'অনুমতি দেওয়া বা না দেওয়া।' },
      ],
      examples: [
        ex('স্যার, ভেতরে আসতে পারি?', 'May I come in, sir?', 'আনুষ্ঠানিক — may।'),
        ex('তোর পেনটা নিতে পারি?', 'Can I borrow your pen?', 'বন্ধুকে — can।'),
        ex('এটা পরে দেখতে পারি?', 'Could I try this on?', 'দোকানে ভদ্রভাবে — could।'),
        ex('তুমি এখন যেতে পারো।', 'You may go now.', 'অনুমতি দেওয়া।'),
        ex('এখানে গাড়ি রাখা যাবে না।', 'You can\'t park here.', 'অনুমতি না দেওয়া।'),
        ex('আমি কি একটা প্রশ্ন করতে পারি?', 'May I ask a question?', 'ক্লাসে — may।'),
      ],
      translate: [
        { bn: 'স্যার, ভেতরে আসতে পারি?', en: 'May I come in, sir?', literal: 'Sir, can I come inside?', note: 'অফিস-ক্লাসে may সবচেয়ে ভদ্র।' },
        { bn: 'তোর পেনটা নিতে পারি?', en: 'Can I borrow your pen?', note: 'বন্ধুকে can-ই স্বাভাবিক।' },
        { bn: 'আমি কি কাল ছুটি নিতে পারি?', en: 'May I take leave tomorrow?' },
        { bn: 'এখানে ছবি তোলা যাবে না।', en: 'You can\'t take photos here.' },
      ],
      rightWrong: [
        { wrong: 'May I can come in?', right: 'May I come in?', why: 'একটা modal-ই যথেষ্ট।' },
        { wrong: 'Can I to go out?', right: 'Can I go out?', why: 'modal-এর পরে to নয়।' },
        { wrong: 'Could I sit here? — Yes, you could.', right: 'Could I sit here? — Yes, you can.', why: 'অনুমতির উত্তরে can বা of course।' },
      ],
      mistakes: [
        { title: 'দুটো modal একসঙ্গে', body: '**May I can…? Can I may…?** ভুল — প্রশ্নে modal একটাই থাকে: **May I…?** বা **Can I…?**' },
        { title: 'অফিসে খুব সহজ ভাষা', body: 'বসকে **Can I go?** — অভদ্র নয়, তবে আনুষ্ঠানিক পরিবেশে **May I leave now, sir?** অনেক ভালো শোনায়।' },
      ],
      realLife: 'ইন্টারভিউ বোর্ডে ঢুকতে: **"May I come in, sir?" — "Yes, please." … শেষে: "May I leave now?"**',
      revision: [
        'অনুমতি চাওয়া: Can I (সহজ) < Could I < May I (আনুষ্ঠানিক)।',
        'অনুমতি দেওয়া: You can / may; না: can\'t / may not।',
        'May I can — দুটো modal নয়।',
        'Could I…?-এর উত্তর: Yes, you can / Of course।',
      ],
      items: [
        q('mcq', 1, 'modal.permission', { prompt: { bn: 'ক্লাসে দেরিতে ঢুকতে সবচেয়ে ভদ্র কোনটি?' }, options: ['May I come in, sir?', 'I come in, sir?', 'May I can come in, sir?'], answer: 0, whyWrong: [null, 'প্রশ্নের গঠন নেই।', 'দুটো modal একসঙ্গে নয়।'] }, 'আনুষ্ঠানিক অনুমতি — May I।'),
        q('mcq', 1, 'modal.permission', { prompt: { bn: 'বন্ধুকে: "তোর পেনটা নিতে পারি?"' }, options: ['Can I borrow your pen?', 'Can I to borrow your pen?', 'Do I can borrow your pen?'], answer: 0, whyWrong: [null, 'modal-এর পরে to নয়।', 'modal-এর সঙ্গে do নয়।'] }, 'বন্ধুকে — Can I + V1।'),
        q('mcq', 2, 'modal.permission', { prompt: { en: 'Visitors ___ enter after 6 pm.', bn: 'নোটিস: "সন্ধে ৬টার পরে দর্শনার্থীরা ঢুকতে পারবেন না।"' }, options: ['may not', 'may not to', 'don\'t may'], answer: 0, whyWrong: [null, 'modal-এর পরে to নয়।', 'modal-এর সঙ্গে do নয়।'] }, 'নিষেধ — may not।'),
        q('mcq', 2, 'modal.permission', { prompt: { en: 'Could I sit here? — Yes, ___.', bn: 'ঠিক উত্তর বাছো।' }, options: ['you could', 'of course', 'you couldn\'t'], answer: 1, whyWrong: ['অনুমতির উত্তরে you could বলে না।', null, 'এটা না-বাচক, আর অস্বাভাবিক।'] }, 'উত্তরে Of course / Yes, you can।'),
        q('mcq', 3, 'modal.permission', { prompt: { bn: '"আগে এখানে ধূমপান করা যেত।" — কোনটি?' }, options: ['People may smoke here before.', 'People could smoke here before.', 'People can smoked here before.'], answer: 1, whyWrong: ['অতীতের অনুমতি — may নয়।', null, 'can-এর পরে V1, আর অতীত — could।'] }, 'অতীতের অনুমতি — could।'),
        q('mcq', 3, 'modal.permission', { prompt: { bn: 'আবেদনপত্রের ভদ্র শুরু কোনটি?' }, options: ['May I request you to grant me leave?', 'Can I request you for to grant leave?', 'I may can request you for leave?'], answer: 0, whyWrong: [null, 'for to — ভুল।', 'দুটো modal একসঙ্গে।'] }, 'May I request you to… — প্রচলিত শুরু।'),
        q('fill', 1, 'modal.permission', { prompt: { en: '___ I ask a question, madam?', bn: '"ম্যাডাম, একটা প্রশ্ন করতে পারি?" (আনুষ্ঠানিক)' }, accept: ['May', 'Could', 'Can'] }, 'আনুষ্ঠানিক — May।'),
        q('fill', 2, 'modal.permission', { prompt: { en: 'You ___ take photos inside the museum.', bn: '"জাদুঘরের ভেতরে ছবি তোলা যাবে না।"' }, accept: ['can\'t', 'may not', 'mustn\'t'] }, 'নিষেধ — can\'t / may not।'),
        q('error', 2, 'modal.permission', { prompt: TAP, segments: ['May I', 'can use', 'your phone?'], wrong: 1, fix: 'use' }, 'একটা modal-ই যথেষ্ট।'),
        q('error', 3, 'modal.permission', { prompt: TAP, segments: ['Sir,', 'can I to leave', 'a little early today?'], wrong: 1, fix: 'can I leave' }, 'modal-এর পরে to নয়।'),
        q('correct', 2, 'modal.permission', { prompt: { en: 'May I can take leave tomorrow?', bn: 'প্রশ্নটি ঠিক করে লেখো।' }, accept: ['May I take leave tomorrow?', 'Can I take leave tomorrow?', 'Could I take leave tomorrow?'] }, 'একটা modal।'),
        q('translate', 2, 'modal.permission', { prompt: { bn: 'স্যার, ভেতরে আসতে পারি?' }, accept: ['May I come in, sir?', 'Sir, may I come in?', 'Can I come in, sir?', 'Sir, can I come in?', 'Could I come in, sir?', 'Sir, could I come in?', 'May I come inside, sir?', 'Sir, may I come inside?'] }, 'অনুমতি — May I + V1।'),
        q('translate', 3, 'modal.permission', { prompt: { bn: 'আমি কি কাল ছুটি নিতে পারি?' }, accept: ['May I take leave tomorrow?', 'Can I take leave tomorrow?', 'Could I take leave tomorrow?', 'May I take a leave tomorrow?', 'May I take tomorrow off?', 'Can I take tomorrow off?', 'Could I take tomorrow off?', 'May I have leave tomorrow?', 'May I take a holiday tomorrow?', 'May I be on leave tomorrow?'] }, 'অফিসে — May I।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Possibility: may, might, could, can\'t', bn: 'সম্ভাবনা — may, might, could, can\'t' },
      minutes: 12,
      concepts: ['modal.possibility'],
      learn: 'বাংলার "**হতে পারে / হয়তো**" ইংরেজিতে **may / might / could + V1**: It **may** rain today. (আজ বৃষ্টি হতে পারে।) He **might** be late. (ও হয়তো দেরি করবে।) may একটু বেশি সম্ভাবনা, might একটু কম — তবে রোজকার কথায় প্রায় একই। আর "**হতেই পারে না**" (প্রায় নিশ্চিত না) বলতে **can\'t**: That **can\'t** be true!',
      why: 'বাংলায় "হয়তো" একটা আলাদা শব্দ, তাই ছাত্রছাত্রীরা লেখে "Maybe he will come" — ঠিক, কিন্তু সবসময় এক রকম শোনায়; আর "It may rains", "He may comes" — modal-এর পরে s রাখার ভুল। আবার "may not" (না-ও হতে পারে) আর "can\'t" (অসম্ভব) গুলিয়ে ফেললে অর্থ পুরো বদলে যায়। আবহাওয়া, পরিকল্পনা, অনুমান — রোজকার কথায় আর চিঠিতে খুব লাগে।',
      concept: `| বাংলা | ইংরেজি | নিশ্চয়তা |
|---|---|---|
| ও নিশ্চয়ই আসবে। | He **will** come. | প্রায় ১০০% |
| ও হয়তো আসবে। | He **may** come. | মাঝামাঝি |
| ও আসতেও পারে। | He **might / could** come. | একটু কম |
| ও না-ও আসতে পারে। | He **may not / might not** come. | হয়তো না |
| ও আসতেই পারে না। | He **can't** come. (অসম্ভব) | প্রায় ০% |

**maybe** (এক শব্দ) = হয়তো, বাক্যের শুরুতে: **Maybe** he will come.
**may be** (দুই শব্দ) = হতে পারে: He **may be** at home.`,
      explain: `**গঠন — অন্য modal-এর মতোই:** may / might / could + **V1** (s নয়)
- It **may rain**. (may rains ✗)
- She **might be** tired. (might is ✗)

**এখনকার অনুমান — may / might + be:**
- "ও এখন অফিসে থাকতে পারে" → She **may be** at the office now.
- "ও হয়তো ঘুমোচ্ছে" → He **might be** sleeping.

**না-বাচক — অর্থ খেয়াল করো:**
| বাক্য | অর্থ |
|---|---|
| He **may not** come. | ও না-ও আসতে পারে (সম্ভাবনা) |
| He **can't** come. | ও আসতে পারবে না / আসা অসম্ভব |
| That **can't** be Rahul. | ওটা রাহুল হতেই পারে না (প্রায় নিশ্চিত) |

**could — সম্ভাবনা, অতীত নয়:** The train **could** be late because of fog. (কুয়াশায় ট্রেন দেরি করতে পারে)

**maybe বনাম may be:**
- **Maybe** she is ill. = হয়তো ও অসুস্থ। (maybe ক্রিয়াবিশেষণ, বাক্যের শুরুতে)
- She **may be** ill. = ও অসুস্থ হতে পারে। (may + be — ক্রিয়া)
দুটোর অর্থ প্রায় এক, কিন্তু বানান আর জায়গা আলাদা।

**মনে রাখার উপায়:** "হয়তো / হতে পারে" — may / might + V1; "হতেই পারে না" — can't।

**পরীক্ষার ফাঁদ:** "He may comes tomorrow." — modal-এর পরে V1: **He may come tomorrow.** আর "Maybe he is" কে "May be he is" লেখা — বাক্যের শুরুতে এক শব্দে **Maybe**।`,
      rules: [
        { formula: 'may / might / could + V1 = হয়তো, হতে পারে', note: 'সম্ভাবনা; modal-এর পরে V1।' },
        { formula: 'may not = না-ও হতে পারে · can\'t = হতেই পারে না', note: 'দুটো না-বাচকের অর্থ আলাদা।' },
      ],
      examples: [
        ex('আজ বৃষ্টি হতে পারে।', 'It may rain today.', 'may-এর পরে V1।'),
        ex('ও হয়তো দেরি করবে।', 'He might be late.', 'হয়তো — might।'),
        ex('ও এখন অফিসে থাকতে পারে।', 'She may be at the office now.', 'এখনকার অনুমান — may be।'),
        ex('কুয়াশায় ট্রেন দেরি করতে পারে।', 'The train could be late because of the fog.', 'সম্ভাবনায় could।'),
        ex('ও না-ও আসতে পারে।', 'He may not come.', 'না-ও হতে পারে — may not।'),
        ex('এটা সত্যি হতেই পারে না!', 'That can\'t be true!', 'প্রায় নিশ্চিত না — can\'t।'),
      ],
      translate: [
        { bn: 'আজ বৃষ্টি হতে পারে।', en: 'It may rain today.', literal: 'Today rain may happen.', note: 'আবহাওয়ায় কর্তা it।' },
        { bn: 'ও না-ও আসতে পারে।', en: 'He may not come.', note: 'can\'t বললে অর্থ বদলে যায়।' },
        { bn: 'ও হয়তো ঘুমোচ্ছে।', en: 'He might be sleeping.' },
        { bn: 'এটা সত্যি হতেই পারে না।', en: 'That can\'t be true.' },
      ],
      rightWrong: [
        { wrong: 'It may rains today.', right: 'It may rain today.', why: 'may-এর পরে V1।' },
        { wrong: 'May be he is ill.', right: 'Maybe he is ill.', why: 'বাক্যের শুরুতে "হয়তো" — এক শব্দে maybe।' },
        { wrong: 'I am not sure, but he can\'t come.', right: 'I am not sure, but he may not come.', why: 'নিশ্চিত না হলে "না-ও আসতে পারে" — may not; can\'t মানে আসতে পারবে না।' },
      ],
      mistakes: [
        { title: 'may not আর can\'t গুলিয়ে ফেলা', body: '"ও না-ও আসতে পারে" → **He may not come।** "ও আসতে পারবে না" → **He can\'t come।** প্রথমটা সম্ভাবনা, দ্বিতীয়টা প্রায় নিশ্চিত।' },
        { title: 'maybe আর may be', body: '**Maybe** (এক শব্দ) বাক্যের শুরুতে বসে: Maybe she is busy। **may be** (দুই শব্দ) কর্তার পরে: She may be busy।' },
      ],
      realLife: 'অফিসে খবর দিতে: **"The meeting may start late. Mr Ghosh might not come today. The file could be in the cupboard — please check."**',
      revision: [
        'হয়তো / হতে পারে — may / might / could + V1।',
        'এখনকার অনুমান — may be / might be।',
        'may not = না-ও হতে পারে; can\'t = হতেই পারে না।',
        'Maybe (শুরুতে, এক শব্দ) আর may be (ক্রিয়া) আলাদা।',
      ],
      items: [
        q('mcq', 1, 'modal.possibility', { prompt: { bn: '"আজ বৃষ্টি হতে পারে।" — কোনটি?' }, options: ['It may rains today.', 'It may rain today.', 'It mays rain today.'], answer: 1, whyWrong: ['may-এর পরে V1।', null, 'modal-এ s নয়।'] }, 'may-এর পরে V1।'),
        q('mcq', 1, 'modal.possibility', { prompt: { en: 'He ___ be late. The roads are busy.', bn: '"ও হয়তো দেরি করবে।"' }, options: ['might', 'must to', 'can to'], answer: 0, whyWrong: [null, 'modal-এর পরে to নয়।', 'modal-এর পরে to নয়।'] }, 'হয়তো — might।'),
        q('mcq', 2, 'modal.possibility', { prompt: { bn: '"ও না-ও আসতে পারে।" — কোনটি?' }, options: ['He can\'t come.', 'He may not come.', 'He may not comes.'], answer: 1, whyWrong: ['এর মানে আসতে পারবে না।', null, 'may-এর পরে V1।'] }, 'না-ও হতে পারে — may not।'),
        q('mcq', 2, 'modal.possibility', { prompt: { bn: 'বাক্যের শুরুতে "হয়তো" — কোন বানান?' , en: '___ she is busy today.' }, options: ['May be', 'Maybe', 'May'], answer: 1, whyWrong: ['শুরুতে এক শব্দ।', null, 'may একা এখানে খাটে না।'] }, 'শুরুতে — Maybe।'),
        q('mcq', 3, 'modal.possibility', { prompt: { en: 'That ___ be Rahul. He is in Delhi today.', bn: '"ওটা রাহুল হতেই পারে না।"' }, options: ['may not', 'can\'t', 'might'], answer: 1, whyWrong: ['এর মানে না-ও হতে পারে — খুব দুর্বল।', null, 'এর মানে হতেও পারে।'] }, 'প্রায় নিশ্চিত না — can\'t।'),
        q('mcq', 3, 'modal.possibility', { prompt: { bn: '"ও হয়তো এখন ঘুমোচ্ছে।" — কোনটি?' }, options: ['He might sleeping now.', 'He might be sleeping now.', 'He might is sleeping now.'], answer: 1, whyWrong: ['be নেই।', null, 'modal-এর পরে V1 (be)।'] }, 'এখনকার অনুমান — might be + -ing।'),
        q('fill', 1, 'modal.possibility', { prompt: { en: 'She ___ be at the office now.', bn: '"ও এখন অফিসে থাকতে পারে।"' }, accept: ['may', 'might', 'could'] }, 'হতে পারে — may।'),
        q('fill', 2, 'modal.possibility', { prompt: { en: 'The train ___ be late because of the fog.', bn: '"কুয়াশায় ট্রেন দেরি করতে পারে।"' }, accept: ['may', 'might', 'could'] }, 'সম্ভাবনা — may / might / could।'),
        q('error', 2, 'modal.possibility', { prompt: TAP, segments: ['The result', 'may comes out', 'next week.'], wrong: 1, fix: 'may come out' }, 'may-এর পরে V1।'),
        q('error', 3, 'modal.possibility', { prompt: TAP, segments: ['May be', 'the shop is closed', 'on Sundays.'], wrong: 0, fix: 'Maybe' }, 'শুরুতে এক শব্দে maybe।'),
        q('correct', 2, 'modal.possibility', { prompt: { en: 'He might comes tomorrow.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He might come tomorrow.'] }, 'might-এর পরে V1।'),
        q('translate', 2, 'modal.possibility', { prompt: { bn: 'আজ বৃষ্টি হতে পারে।' }, accept: ['It may rain today.', 'It might rain today.', 'It could rain today.', 'Today it may rain.', 'Today it might rain.', 'Maybe it will rain today.'] }, 'সম্ভাবনা — may + V1।'),
        q('translate', 3, 'modal.possibility', { prompt: { bn: 'ও না-ও আসতে পারে।' }, accept: ['He may not come.', 'She may not come.', 'He might not come.', 'She might not come.', 'Maybe he will not come.', 'Maybe she will not come.'] }, 'না-ও হতে পারে — may not।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Polite requests and offers', bn: 'ভদ্র অনুরোধ ও সাহায্যের প্রস্তাব' },
      minutes: 10,
      concepts: ['modal.request_offer'],
      learn: 'অন্যকে কিছু **করতে বলতে** ভদ্রভাবে: **Can you** help me? **Could you** open the window, please? (could বেশি ভদ্র)। আর নিজে **সাহায্য করতে চাইলে**: **Can I** help you? **May I** carry your bag? বাংলার "একটু…দেবেন?", "…করে দিতে পারবেন?", "আমি কি সাহায্য করব?" — সব এই ছাঁচে। মনে রাখো: অনুরোধে কর্তা **you** (তুমি করো), প্রস্তাবে কর্তা **I** (আমি করি)।',
      why: 'বাংলায় ভদ্রতা আসে "একটু", "দয়া করে", "আপনি" দিয়ে; ইংরেজিতে আসে প্রশ্নের রূপে — "Give me the file" হুকুমের মতো শোনায়, "Could you give me the file, please?" ভদ্র। অফিস, দোকান, ব্যাংক, ফোন — সব জায়গায় এটা লাগে। ছাত্রছাত্রীরা প্রায়ই "Can you please to help me?" বা "Could you gave me" লেখে।',
      concept: `**অনুরোধ (তুমি করো) — কর্তা you:**
| কম ভদ্র → বেশি ভদ্র | |
|---|---|
| Open the window. | হুকুম |
| **Can you** open the window? | বন্ধুকে |
| **Could you** open the window, please? | ভদ্র |
| **Could you possibly** open the window? | খুব ভদ্র |

**প্রস্তাব (আমি করি) — কর্তা I:**
- **Can I** help you? (আপনাকে সাহায্য করব?)
- **May I** carry your bag? (আনুষ্ঠানিক)
- **Shall I** close the door? (দরজা বন্ধ করে দেব?)`,
      explain: `**অনুরোধের গঠন:** Could / Can + you + V1 + …, please?
- **Could you** **lend** me your notes, please? (lent ✗ · to lend ✗)
- please বসে শেষে, বা you-এর পরে: Could you **please** help me?

**উত্তর দেওয়া:**
| হ্যাঁ | না (ভদ্রভাবে) |
|---|---|
| Sure. / Of course. / Certainly. | Sorry, I can't right now. |
| No problem. | I'm afraid I can't. |

**অনুরোধে could মানে অতীত নয়:** "Could you help me?" = এখনই সাহায্য চাওয়া, শুধু বেশি ভদ্র।

**Would you…? — আরও ভদ্র (L3-12):** Would you mind waiting? — পরের অধ্যায়ে।

**প্রস্তাব বনাম অনুমতি:**
- **May I help you?** — প্রস্তাব (দোকানদার বলেন)।
- **May I use your phone?** — অনুমতি চাওয়া।
গঠন এক, ভাব আলাদা।

**অফিসের চিঠি / ইমেলে:** "**Could you** kindly send the form?" "**Can you** please confirm the date?"

**মনে রাখার উপায়:** বাক্য বানানোর আগে নিজেকে একটা প্রশ্ন করো — কে কাজটা করবে? শ্রোতা করলে **Could you…?**; তুমি নিজে করলে **Can I / May I / Shall I…?**

**পরীক্ষার ফাঁদ:** "Could you to help me?" — modal-এর পরে to নয়: **Could you help me?**`,
      rules: [
        { formula: 'Can / Could + you + V1 …, please?', note: 'অনুরোধ — could বেশি ভদ্র।' },
        { formula: 'Can / May / Shall + I + V1 …?', note: 'সাহায্যের প্রস্তাব — কাজটা আমি করব।' },
      ],
      examples: [
        ex('জানলাটা একটু খুলে দেবেন?', 'Could you open the window, please?', 'ভদ্র অনুরোধ — could।'),
        ex('তোর নোটটা একটু দিবি?', 'Can you lend me your notes?', 'বন্ধুকে — can।'),
        ex('আপনাকে কি সাহায্য করব?', 'Can I help you?', 'প্রস্তাব — কর্তা I।'),
        ex('আপনার ব্যাগটা বয়ে দেব?', 'May I carry your bag?', 'আনুষ্ঠানিক প্রস্তাব।'),
        ex('দরজাটা বন্ধ করে দেব?', 'Shall I close the door?', 'প্রস্তাব — shall I।'),
        ex('ফর্মটা একটু পাঠিয়ে দেবেন?', 'Could you kindly send the form?', 'অফিসের চিঠিতে।'),
      ],
      translate: [
        { bn: 'জানলাটা একটু খুলে দেবেন?', en: 'Could you open the window, please?', literal: 'Window little open will you give?', note: '"একটু…দেবেন" — Could you…, please।' },
        { bn: 'আপনাকে কি সাহায্য করব?', en: 'Can I help you?', note: 'কাজটা আমি করব — কর্তা I।' },
        { bn: 'দরজাটা বন্ধ করে দেব?', en: 'Shall I close the door?' },
        { bn: 'একটু আস্তে বলবেন?', en: 'Could you speak slowly, please?' },
      ],
      rightWrong: [
        { wrong: 'Could you to help me?', right: 'Could you help me?', why: 'modal-এর পরে to নয়।' },
        { wrong: 'Could you gave me the file?', right: 'Could you give me the file?', why: 'could-এর পরে V1।' },
        { wrong: 'Shopkeeper: Can you help you?', right: 'Shopkeeper: Can I help you?', why: 'দোকানদার সাহায্যের প্রস্তাব দিচ্ছেন — কর্তা I।' },
      ],
      mistakes: [
        { title: 'হুকুমের সুরে অনুরোধ', body: '**Give me a glass of water.** — বাংলার "একটু জল দিন" ভদ্র, কিন্তু ইংরেজি হুকুম রূঢ়। লেখো **Could you give me a glass of water, please?**' },
        { title: 'অনুরোধ আর প্রস্তাবে কর্তা গুলিয়ে ফেলা', body: '"আমি সাহায্য করব?" — **Can I help you?** "আমাকে সাহায্য করবেন?" — **Can you help me?** কর্তা বদলালে অর্থ উল্টে যায়।' },
      ],
      realLife: 'ব্যাংকের কাউন্টারে: **"Could you tell me the IFSC code, please? Could you also check my passbook?" — কর্মী: "Sure. Can I see your ID?"**',
      revision: [
        'অনুরোধ: Could / Can you + V1, please?',
        'প্রস্তাব: Can / May / Shall I + V1?',
        'অনুরোধে could মানে অতীত নয় — শুধু ভদ্রতা।',
        'modal-এর পরে to নয়, V1।',
      ],
      items: [
        q('mcq', 1, 'modal.request_offer', { prompt: { bn: '"জানলাটা একটু খুলে দেবেন?" — সবচেয়ে ভদ্র কোনটি?' }, options: ['Open the window.', 'Could you open the window, please?', 'You open the window?'], answer: 1, whyWrong: ['হুকুমের মতো।', null, 'প্রশ্নের গঠন নেই।'] }, 'ভদ্র অনুরোধ — Could you…, please।'),
        q('mcq', 1, 'modal.request_offer', { prompt: { bn: 'দোকানদার খদ্দেরকে: "আপনাকে কী সাহায্য করব?"' }, options: ['Can you help me?', 'Can I help you?', 'Can I help me?'], answer: 1, whyWrong: ['এটা সাহায্য চাওয়া।', null, 'অর্থহীন।'] }, 'প্রস্তাব — কর্তা I।'),
        q('mcq', 2, 'modal.request_offer', { prompt: { en: 'Could you ___ me your notes, please?', bn: 'ঠিক রূপ বাছো।' }, options: ['lent', 'lend', 'to lend'], answer: 1, whyWrong: ['could-এর পরে V1।', null, 'modal-এর পরে to নয়।'] }, 'could-এর পরে V1।'),
        q('mcq', 2, 'modal.request_offer', { prompt: { bn: '"দরজাটা বন্ধ করে দেব?" — কোনটি?' }, options: ['Shall I close the door?', 'Shall you close the door?', 'Do I close the door?'], answer: 0, whyWrong: [null, 'কাজটা আমি করব — I।', 'প্রস্তাবে shall / can।'] }, 'প্রস্তাব — Shall I।'),
        q('mcq', 3, 'modal.request_offer', { prompt: { en: 'Could you help me with this form? — ___', bn: 'ভদ্রভাবে না বলা — কোনটি?' }, options: ['No, I couldn\'t.', 'I\'m afraid I can\'t right now.', 'No, you can\'t.'], answer: 1, whyWrong: ['রূঢ় আর অস্বাভাবিক।', null, 'কর্তা ভুল।'] }, 'ভদ্র না — I\'m afraid I can\'t।'),
        q('mcq', 3, 'modal.request_offer', { prompt: { bn: '"Could you help me?" — এখানে could-এর কাজ কী?' }, options: ['অতীত বোঝানো', 'ভদ্রভাবে অনুরোধ', 'সম্ভাবনা বোঝানো'], answer: 1, whyWrong: ['এখনই সাহায্য চাওয়া হচ্ছে।', null, 'অনুরোধ, অনুমান নয়।'] }, 'অনুরোধে could — ভদ্রতা।'),
        q('fill', 1, 'modal.request_offer', { prompt: { en: '___ you speak slowly, please?', bn: '"একটু আস্তে বলবেন?"' }, accept: ['Could', 'Can', 'Would'] }, 'অনুরোধ — Could you।'),
        q('fill', 2, 'modal.request_offer', { prompt: { en: '___ I carry your bag, madam?', bn: '"ম্যাডাম, আপনার ব্যাগটা বয়ে দেব?"' }, accept: ['May', 'Can', 'Shall', 'Could'] }, 'প্রস্তাব — May / Can / Shall I।'),
        q('error', 2, 'modal.request_offer', { prompt: TAP, segments: ['Could you', 'gave me', 'the file, please?'], wrong: 1, fix: 'give me' }, 'could-এর পরে V1।'),
        q('error', 3, 'modal.request_offer', { prompt: TAP, segments: ['Can you please', 'to send', 'the form today?'], wrong: 1, fix: 'send' }, 'modal-এর পরে to নয়।'),
        q('correct', 2, 'modal.request_offer', { prompt: { en: 'Could you to open the door?', bn: 'অনুরোধটি ঠিক করে লেখো।' }, accept: ['Could you open the door?', 'Could you open the door, please?', 'Could you please open the door?'] }, 'could-এর পরে V1।'),
        q('translate', 2, 'modal.request_offer', { prompt: { bn: 'আপনাকে কি সাহায্য করব?' }, accept: ['Can I help you?', 'May I help you?', 'Shall I help you?', 'Could I help you?', 'How can I help you?', 'How may I help you?'] }, 'প্রস্তাব — কর্তা I।'),
        q('translate', 3, 'modal.request_offer', { prompt: { bn: 'জানলাটা একটু খুলে দেবেন?' }, accept: ['Could you open the window, please?', 'Could you please open the window?', 'Can you open the window, please?', 'Can you please open the window?', 'Would you open the window, please?', 'Would you please open the window?', 'Could you open the window?', 'Can you open the window?', 'Would you mind opening the window?'] }, 'ভদ্র অনুরোধ — Could you + V1।'),
      ],
    }),
  ],
};
