'use strict';

/**
 * L5-03 Antonyms. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: what an antonym is (opposite meaning, same part of speech) and the high-frequency exam pairs; antonyms made
 * with prefixes (un-, in-, im-, il-, ir-, dis-, mis-, non-) and suffixes (-ful / -less), building on L0-03; and a
 * method for exam antonym questions (the synonym trap, context, prefix test).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L5-03-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-03',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বিপরীত শব্দ (antonym): কাকে বলে আর পরীক্ষার চেনা জোড়া; উপসর্গ দিয়ে বিপরীত শব্দ (un-, in-, im-, il-, ir-, dis-, mis-) আর -ful / -less; আর পরীক্ষায় antonym প্রশ্ন সমাধানের পদ্ধতি — synonym-এর ফাঁদ এড়িয়ে।',
    en: 'Antonyms: opposites, antonyms made with prefixes and suffixes, and a method for exam antonym questions.',
  },
  prerequisites: ['L0-03', 'L5-02'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Opposites', bn: 'বিপরীত শব্দ — চেনা জোড়া' },
      minutes: 12,
      concepts: ['ant.basics'],
      learn: '**Antonym** = বিপরীত অর্থের শব্দ, আর **একই পদের**: **ancient ↔ modern**, **expand ↔ contract**, **victory ↔ defeat**। বিপরীত শব্দ দু-রকম: **নিজস্ব আলাদা শব্দ** (cruel ↔ kind, scarce ↔ abundant) আর **উপসর্গ জুড়ে তৈরি** (honest ↔ dishonest — পরের অংশে)। একই শব্দের অর্থ অনুযায়ী বিপরীতও বদলায়: **light** (হালকা) ↔ **heavy**, **light** (আলো) ↔ **dark**।',
      why: 'synonym-এর মতোই antonym-এর ২ থেকে ৫টা প্রশ্ন প্রায় সব প্রতিযোগিতামূলক পরীক্ষায় থাকে। একটা antonym জানলে আসলে দুটো শব্দ শেখা হয় — প্রতিটা জোড়া দুই দিক থেকে কাজে লাগে। লেখায় তুলনা আর বৈপরীত্য দেখাতেও এই জোড়াগুলো দরকার হয়।',
      concept: `**পরীক্ষায় বারবার আসা জোড়া**

| শব্দ | antonym | বাংলা (শব্দ / বিপরীত) |
|---|---|---|
| ancient | modern | প্রাচীন / আধুনিক |
| artificial | natural | কৃত্রিম / প্রাকৃতিক |
| barren | fertile | অনুর্বর / উর্বর |
| expand | contract | প্রসারিত হওয়া / সংকুচিত হওয়া |
| humble | proud / arrogant | বিনয়ী / অহংকারী |
| permanent | temporary | স্থায়ী / অস্থায়ী |
| profit | loss | লাভ / ক্ষতি |
| shallow | deep | অগভীর / গভীর |
| superior | inferior | উৎকৃষ্ট / নিকৃষ্ট |
| victory | defeat | জয় / পরাজয় |
| generous | stingy / mean | উদার / কৃপণ |
| optimist | pessimist | আশাবাদী / নিরাশাবাদী |

**একই শব্দ, আলাদা বিপরীত**
| শব্দ | অর্থ | antonym |
|---|---|---|
| light | হালকা | heavy |
| light | আলো | dark |
| right | ঠিক | wrong |
| right | ডান | left |`,
      explain: `**পদ মিলিয়ে বিপরীত:**
| শব্দ (পদ) | ✓ antonym | ✗ |
|---|---|---|
| victory (নামপদ) | defeat | defeated (বিশেষণ / ক্রিয়ার রূপ) |
| generous (বিশেষণ) | mean / stingy | meanness (নামপদ) |
| accept (ক্রিয়া) | reject | rejection (নামপদ) |

**জোড়ায় জোড়ায় শব্দ-পরিবার:**
| নামপদ | বিশেষণ | ক্রিয়া |
|---|---|---|
| victory / defeat | victorious / defeated | win / lose |
| wealth / poverty | rich / poor | — |
| success / failure | successful / unsuccessful | succeed / fail |

**কিছু ক্রিয়ার জোড়া:**
- **accept ↔ reject**, **attack ↔ defend**, **construct ↔ destroy**, **include ↔ exclude**, **increase ↔ decrease**, **import ↔ export**, **praise ↔ criticise / blame**।

antonym শেখার সময় একটা খাতায় দুই কলাম বানাও আর প্রতিটা জোড়া দিয়ে একটা বৈপরীত্যের বাক্য লেখো — "Ancient buildings stand next to modern ones." একটা বাক্যে দুটো শব্দ একসঙ্গে থাকলে দুটোই একসঙ্গে মনে পড়ে।

**মনে রাখার উপায়:** "antonym — উল্টো অর্থ, একই পদ; অর্থ অনেক হলে প্রসঙ্গ দেখে বিপরীত।"

**পরীক্ষার ফাঁদ:** "light"-এর antonym হিসেবে প্রসঙ্গ না দেখে "dark" বাছা — "a light bag"-এ বিপরীত **heavy।**`,
      rules: [
        { formula: 'antonym = opposite meaning + same part of speech', note: 'নামপদের বিপরীত নামপদ, বিশেষণের বিপরীত বিশেষণ।' },
        { formula: 'one word, many meanings → many antonyms: light ↔ heavy / dark', note: 'প্রসঙ্গ দেখে বিপরীত।' },
      ],
      examples: [
        ex('প্রাচীন মন্দিরের পাশে একটা আধুনিক বাড়ি।', 'A modern house stands next to an ancient temple.', 'ancient ↔ modern — মনে রাখো।'),
        ex('এই জমি অনুর্বর, ওই জমি উর্বর।', 'This land is barren, but that land is fertile.', 'barren ↔ fertile — মনে রাখো।'),
        ex('তাপে ধাতু প্রসারিত হয়, ঠান্ডায় সংকুচিত হয়।', 'Metals expand on heating and contract on cooling.', 'expand ↔ contract — মনে রাখো।'),
        ex('এটা একটা অস্থায়ী চাকরি, স্থায়ী নয়।', 'This is a temporary job, not a permanent one.', 'temporary ↔ permanent — মনে রাখো।'),
        ex('ব্যাগটা হালকা, ভারী নয়।', 'The bag is light, not heavy.', 'এখানে light ↔ heavy।'),
        ex('তিনি উদার, কৃপণ নন।', 'He is generous, not stingy.', 'generous ↔ stingy — মনে রাখো।'),
      ],
      translate: [
        { bn: 'এই জমি অনুর্বর।', en: 'This land is barren.', note: 'fertile-এর বিপরীত।' },
        { bn: 'এটা একটা অস্থায়ী চাকরি।', en: 'This is a temporary job.', note: 'permanent-এর বিপরীত।' },
        { bn: 'তিনি একজন আশাবাদী মানুষ।', en: 'He is an optimist.' },
        { bn: 'পুকুরটা অগভীর।', en: 'The pond is shallow.' },
      ],
      rightWrong: [
        { wrong: 'Antonym of "victory": defeated', right: 'Antonym of "victory": defeat', why: 'নামপদের বিপরীত নামপদ।' },
        { wrong: 'a light bag ↔ a dark bag', right: 'a light bag ↔ a heavy bag', why: 'এখানে light = হালকা।' },
        { wrong: 'Antonym of "generous": generosity', right: 'Antonym of "generous": stingy', why: 'generosity — একই অর্থের নামপদ।' },
      ],
      mistakes: [
        { title: 'পদ না মিলিয়ে বিপরীত', body: 'বিকল্পে উল্টো অর্থের **অন্য পদের** শব্দ থাকলে সেটা ফাঁদ — পদ মেলাও।' },
        { title: 'প্রথম অর্থ ধরে বিপরীত', body: 'light, right, fair, hard — অনেক অর্থের শব্দে **প্রসঙ্গ** দেখে বিপরীত বাছো।' },
      ],
      realLife: 'রচনায় বৈপরীত্য: **"In ancient times, people used natural medicines; in modern times, we often use artificial ones. Some changes are temporary, but some are permanent."**',
      revision: [
        'antonym — উল্টো অর্থ, একই পদ।',
        'ancient ↔ modern, barren ↔ fertile, expand ↔ contract, permanent ↔ temporary — মনে রাখো।',
        'superior ↔ inferior, generous ↔ stingy, optimist ↔ pessimist — মনে রাখো।',
        'light ↔ heavy (হালকা) / dark (আলো) — প্রসঙ্গ দেখো।',
      ],
      items: [
        q('mcq', 1, 'ant.basics', { prompt: { en: 'Antonym of ANCIENT', bn: 'বিপরীত শব্দ বাছো।' }, options: ['old', 'modern', 'historic'], answer: 1, whyWrong: ['old — প্রায় একই অর্থ।', null, 'historic — ঐতিহাসিক।'] }, 'ancient ↔ modern — এই নিয়ম।'),
        q('mcq', 1, 'ant.basics', { prompt: { en: 'Antonym of PROFIT', bn: 'বিপরীত শব্দ বাছো।' }, options: ['gain', 'loss', 'benefit'], answer: 1, whyWrong: ['gain — একই অর্থ।', null, 'benefit — একই দিকের।'] }, 'profit ↔ loss — এই নিয়ম।'),
        q('mcq', 2, 'ant.basics', { prompt: { en: 'Antonym of BARREN', bn: 'বিপরীত শব্দ বাছো।' }, options: ['dry', 'fertile', 'empty'], answer: 1, whyWrong: ['dry — কাছাকাছি অর্থ।', null, 'empty — কাছাকাছি।'] }, 'barren ↔ fertile — এই নিয়ম।'),
        q('mcq', 2, 'ant.basics', { prompt: { en: 'Antonym of EXPAND', bn: 'বিপরীত শব্দ বাছো।' }, options: ['extend', 'contract', 'enlarge'], answer: 1, whyWrong: ['extend — একই দিকের।', null, 'enlarge — একই অর্থ।'] }, 'expand ↔ contract — এই নিয়ম।'),
        q('mcq', 3, 'ant.basics', { prompt: { en: 'The box is LIGHT. — Antonym of LIGHT here:', bn: 'প্রসঙ্গ দেখে বাছো।' }, options: ['dark', 'heavy', 'dim'], answer: 1, whyWrong: ['আলোর বিপরীত, এখানে ওজন।', null, 'আলোর অর্থে।'] }, 'ওজন — heavy।'),
        q('mcq', 3, 'ant.basics', { prompt: { en: 'Antonym of HUMBLE', bn: 'বিপরীত শব্দ বাছো।' }, options: ['modest', 'arrogant', 'polite'], answer: 1, whyWrong: ['modest — একই অর্থ।', null, 'polite — কাছাকাছি।'] }, 'humble ↔ arrogant — এই নিয়ম।'),
        q('fill', 1, 'ant.basics', { prompt: { en: 'SHALLOW is the opposite of d____.', bn: 'বিপরীত শব্দ লেখো।' }, accept: ['deep'] }, 'shallow ↔ deep — এই নিয়ম।'),
        q('fill', 2, 'ant.basics', { prompt: { en: 'An OPTIMIST is the opposite of a ____.', bn: 'বিপরীত শব্দ লেখো।' }, accept: ['pessimist'] }, 'optimist ↔ pessimist — এই নিয়ম।'),
        q('error', 2, 'ant.basics', { prompt: { bn: 'কোন জোড়াটি antonym নয়?' }, segments: ['superior — inferior', 'permanent — lasting', 'victory — defeat'], wrong: 1, fix: 'permanent — temporary' }, 'permanent ↔ temporary — এই নিয়ম।'),
        q('error', 3, 'ant.basics', { prompt: { bn: 'কোন জোড়াটি antonym নয়?' }, segments: ['artificial — natural', 'generous — stingy', 'accept — admit'], wrong: 2, fix: 'accept — reject' }, 'accept ↔ reject — এই নিয়ম।'),
        q('build', 2, 'ant.basics', { prompt: { bn: 'শব্দগুলো দিয়ে বাক্য বানাও: "এটা অস্থায়ী চাকরি, স্থায়ী নয়।"' }, words: ['this', 'is', 'a temporary job', 'not', 'a permanent one'], accept: ['This is a temporary job, not a permanent one.'] }, 'temporary ↔ permanent — এই নিয়ম।'),
        q('translate', 2, 'ant.basics', { prompt: { bn: 'পুকুরটা অগভীর।' }, accept: ['The pond is shallow.', 'The pond is not deep.'] }, 'shallow — এই নিয়ম।'),
        q('translate', 3, 'ant.basics', { prompt: { bn: 'তাপে ধাতু প্রসারিত হয়, ঠান্ডায় সংকুচিত হয়।' }, accept: ['Metals expand on heating and contract on cooling.', 'Metals expand when heated and contract when cooled.', 'Metal expands on heating and contracts on cooling.', 'Metals expand in heat and contract in cold.'] }, 'expand ↔ contract — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Prefix and suffix antonyms', bn: 'উপসর্গ আর প্রত্যয় দিয়ে বিপরীত শব্দ' },
      minutes: 12,
      concepts: ['ant.prefix'],
      learn: 'অনেক বিপরীত শব্দ **উপসর্গ** জুড়ে তৈরি হয় (L0-03): **un-** (unfair, unable), **in-** (inactive, incomplete), **im-** — b, m, p-র আগে (imbalance, immature, impatient), **il-** — l-এর আগে (illiterate, illogical), **ir-** — r-এর আগে (irrelevant, irresponsible), **dis-** (disagree, dishonest), **mis-** (misunderstand), **non-** (non-violent)। **প্রত্যয়** দিয়েও: **-ful ↔ -less** — careful ↔ careless, hopeful ↔ hopeless।',
      why: 'উপসর্গের নিয়মটা জানলে শত শত বিপরীত শব্দ আলাদা করে মুখস্থ করতে হয় না। পরীক্ষায় বানানের প্রশ্নও এখান থেকে আসে — "unlegal" না "illegal", "inresponsible" না "irresponsible"। আবার কিছু শব্দে উপসর্গ বিপরীত বানায় না — inflammable মানে "দাহ্য", অদাহ্য নয়; এই ফাঁদগুলোও জানা দরকার।',
      concept: `**কোন উপসর্গ কখন**

| উপসর্গ | কখন | উদাহরণ |
|---|---|---|
| im- | b, m, p-র আগে | imbalance, immortal, impatient, impolite |
| il- | l-এর আগে | illiterate, illogical, illegible |
| ir- | r-এর আগে | irregular, irrelevant, irresponsible |
| in- | অন্য অনেক শব্দে | inactive, incapable, inaccurate |
| un- | খুব সাধারণ | unable, unfair, unknown, unemployed |
| dis- | ক্রিয়া ও বিশেষণ | disagree, disappear, dishonest, dislike |
| mis- | ভুলভাবে | misunderstand, misuse, mislead |
| non- | নয় / বিহীন | non-violent, non-stop, non-veg |

**প্রত্যয় দিয়ে বিপরীত**
| -ful | -less |
|---|---|
| careful | careless |
| hopeful | hopeless |
| useful | useless |
| harmful | harmless |
| meaningful | meaningless |`,
      explain: `**উপসর্গের ফাঁদ — দেখতে বিপরীত, আসলে নয়:**
| শব্দ | অর্থ |
|---|---|
| inflammable | সহজে আগুন ধরে (= flammable) — বিপরীত **non-flammable** |
| invaluable | অমূল্য (খুব দামি) — বিপরীত **worthless / valueless** |
| infamous | কুখ্যাত — "famous নয়" নয় |
| unloosen | loosen-এর মতোই অর্থ |

**-ful-এর বিপরীত সবসময় -less নয়:**
- **beautiful** ↔ **ugly** (beautiless ✗)
- **successful** ↔ **unsuccessful**
- **grateful** ↔ **ungrateful**
- **painful** ↔ **painless** ✓

**নিজের বিপরীত শব্দ থাকলে উপসর্গ নয়:**
- **good** ↔ **bad** (ungood ✗)
- **brave** ↔ **cowardly** (unbrave ✗)

**বানানে দুটো অক্ষর:**
- **il + l**iterate = **illiterate** (দুটো l)
- **ir + r**egular = **irregular** (দুটো r)
- **im + m**ortal = **immortal** (দুটো m)
- **un + n**ecessary = **unnecessary** (দুটো n)
- **mis + s**pell = **misspell** (দুটো s)

উপসর্গ শেখার সময় শব্দটা জোরে উচ্চারণ করো — "ইল-লিটারেট", "ইর-রেগুলার"। উচ্চারণে দুটো অক্ষরের জোর শোনা যায়, তাই বানানে দুটো অক্ষর মনে রাখা সহজ হয়।

**মনে রাখার উপায়:** "l-এর আগে il, r-এর আগে ir, b-m-p-র আগে im।"

**পরীক্ষার ফাঁদ:** "inflammable"-এর antonym হিসেবে "flammable" — দুটো একই অর্থ; বিপরীত **non-flammable।**`,
      rules: [
        { formula: 'im- before b / m / p · il- before l · ir- before r · in- / un- elsewhere', note: 'পরের অক্ষর দেখে উপসর্গ।' },
        { formula: '-ful ↔ -less (careful ↔ careless) — not always (beautiful ↔ ugly)', note: 'প্রত্যয়ের বিপরীত।' },
      ],
      examples: [
        ex('সে অধৈর্য।', 'He is impatient.', 'p-র আগে im-।'),
        ex('তার হাতের লেখা পড়া যায় না।', 'His handwriting is illegible.', 'l-এর আগে il-।'),
        ex('এই প্রশ্নটা অপ্রাসঙ্গিক।', 'This question is irrelevant.', 'r-এর আগে ir-।'),
        ex('আমি তোমার সঙ্গে একমত নই।', 'I disagree with you.', 'dis- — মনে রাখো।'),
        ex('গান্ধিজি অহিংস আন্দোলন করেছিলেন।', 'Gandhiji led a non-violent movement.', 'non- — মনে রাখো।'),
        ex('পেট্রোল দাহ্য পদার্থ।', 'Petrol is inflammable.', 'inflammable = দাহ্য।'),
      ],
      translate: [
        { bn: 'এই প্রশ্নটা অপ্রাসঙ্গিক।', en: 'This question is irrelevant.', literal: 'This question is inrelevant.', note: 'r-এর আগে ir-।' },
        { bn: 'তার হাতের লেখা পড়া যায় না।', en: 'His handwriting is illegible.', note: 'il- — মনে রাখো।' },
        { bn: 'সে অধৈর্য।', en: 'He is impatient.' },
        { bn: 'পেট্রোল দাহ্য পদার্থ।', en: 'Petrol is inflammable.' },
      ],
      rightWrong: [
        { wrong: 'He is a very inresponsible boy.', right: 'He is a very irresponsible boy.', why: 'r-এর আগে ir-।' },
        { wrong: 'Antonym of "beautiful": beautiless', right: 'Antonym of "beautiful": ugly', why: 'beautiless শব্দ নেই।' },
        { wrong: 'Antonym of "inflammable": flammable', right: 'Antonym of "inflammable": non-flammable', why: 'inflammable = flammable — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'invaluable = মূল্যহীন ভাবা', body: '**invaluable** মানে **অমূল্য** (খুব দামি) — মূল্যহীন **worthless।**' },
        { title: 'একটা অক্ষর বাদ', body: '**ilegal, iregular, unecessary** ✗ → **illegal, irregular, unnecessary।** — মনে রাখো।' },
      ],
      realLife: 'নোটিসে: **"Use of mobile phones in the exam hall is illegal. Irrelevant answers will get no marks. Candidates with illegible handwriting may lose marks."**',
      revision: [
        'b, m, p-র আগে im-; l-এর আগে il-; r-এর আগে ir-।',
        'un-, in-, dis-, mis-, non- — বাকি জায়গায়।',
        '-ful ↔ -less, তবে beautiful ↔ ugly।',
        'inflammable = দাহ্য; invaluable = অমূল্য।',
      ],
      items: [
        q('mcq', 1, 'ant.prefix', { prompt: { en: 'Antonym of PATIENT', bn: 'ঠিক উপসর্গ বাছো।' }, options: ['unpatient', 'impatient', 'inpatient'], answer: 1, whyWrong: ['un- নয়।', null, 'inpatient — হাসপাতালে ভর্তি রোগী।'] }, 'p-র আগে im-।'),
        q('mcq', 1, 'ant.prefix', { prompt: { en: 'Antonym of HOPEFUL', bn: 'বিপরীত শব্দ বাছো।' }, options: ['unhopeful', 'hopeless', 'dishopeful'], answer: 1, whyWrong: ['প্রচলিত নয়।', null, 'শব্দ নেই।'] }, '-ful ↔ -less — এই নিয়ম।'),
        q('mcq', 2, 'ant.prefix', { prompt: { en: 'Antonym of RELEVANT', bn: 'ঠিক উপসর্গ বাছো।' }, options: ['inrelevant', 'irrelevant', 'unrelevant'], answer: 1, whyWrong: ['r-এর আগে ir-।', null, 'un- নয়।'] }, 'r-এর আগে ir-।'),
        q('mcq', 2, 'ant.prefix', { prompt: { en: 'Antonym of LITERATE', bn: 'ঠিক উপসর্গ বাছো।' }, options: ['unliterate', 'illiterate', 'inliterate'], answer: 1, whyWrong: ['un- নয়।', null, 'l-এর আগে il-।'] }, 'l-এর আগে il-।'),
        q('mcq', 3, 'ant.prefix', { prompt: { en: 'Antonym of INFLAMMABLE', bn: 'সাবধান — ফাঁদ।' }, options: ['flammable', 'non-flammable', 'burning'], answer: 1, whyWrong: ['flammable — একই অর্থ।', null, 'একই দিকের।'] }, 'inflammable ↔ non-flammable — এই নিয়ম।'),
        q('mcq', 3, 'ant.prefix', { prompt: { en: 'Antonym of BEAUTIFUL', bn: 'বিপরীত শব্দ বাছো।' }, options: ['beautiless', 'ugly', 'unbeautiful'], answer: 1, whyWrong: ['শব্দ নেই।', null, 'প্রচলিত নয়।'] }, 'beautiful ↔ ugly — এই নিয়ম।'),
        q('fill', 1, 'ant.prefix', { prompt: { en: 'I ___agree with your view. (উপসর্গ লেখো)', bn: '"একমত নই"' }, accept: ['dis'] }, 'disagree — এই নিয়ম।'),
        q('fill', 2, 'ant.prefix', { prompt: { en: 'Humans are mortal; the soul is believed to be ___mortal.', bn: 'বিপরীত উপসর্গ লেখো।' }, accept: ['im'] }, 'm-এর আগে im-।'),
        q('error', 2, 'ant.prefix', { prompt: TAP, segments: ['His visits', 'to the clinic', 'are very iregular.'], wrong: 2, fix: 'are very irregular.' }, 'irregular — দুটো r।'),
        q('error', 3, 'ant.prefix', { prompt: TAP, segments: ['Parking near the gate', 'is unlegal', 'and will be fined.'], wrong: 1, fix: 'is illegal' }, 'l-এর আগে il-।'),
        q('correct', 2, 'ant.prefix', { prompt: { en: 'That was an inresponsible decision.', bn: 'বানান ঠিক করে লেখো।' }, accept: ['That was an irresponsible decision.'] }, 'irresponsible — এই নিয়ম।'),
        q('translate', 2, 'ant.prefix', { prompt: { bn: 'এই প্রশ্নটা অপ্রাসঙ্গিক।' }, accept: ['This question is irrelevant.'] }, 'irrelevant — এই নিয়ম।'),
        q('translate', 3, 'ant.prefix', { prompt: { bn: 'তার হাতের লেখা পড়া যায় না।' }, accept: ['His handwriting is illegible.', 'Her handwriting is illegible.', 'His handwriting cannot be read.', 'Her handwriting cannot be read.', 'His handwriting is unreadable.', 'Her handwriting is unreadable.'] }, 'illegible — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Exam method for antonym questions', bn: 'পরীক্ষায় antonym প্রশ্ন সমাধানের পদ্ধতি' },
      minutes: 10,
      concepts: ['ant.exam_method'],
      learn: 'antonym প্রশ্নের সবচেয়ে বড় ফাঁদ — **synonym বিকল্প**। প্রশ্নকর্তা জানেন ছাত্রছাত্রী শব্দের অর্থ চিনলেই তাড়াহুড়োয় একই অর্থের শব্দটা বেছে ফেলে। চার ধাপ: **১. শব্দের অর্থ বাংলায় বলো** (মনে মনে)। **২. সেই অর্থের বিপরীত বাংলায় ভাবো।** **৩. synonym বিকল্পগুলো কেটে দাও।** **৪. পদ মিলিয়ে বাকি থেকে বাছো।** উপসর্গওয়ালা বিকল্পে (un-, dis-) আগে দেখো সেই শব্দটা আদৌ আছে কিনা।',
      why: 'antonym প্রশ্নে ভুলের সবচেয়ে বড় কারণ — প্রশ্ন "Antonym" লেখা, কিন্তু চোখ synonym খুঁজে ফেলে। সময়ের চাপে এটা খুব বেশি হয়। মনে মনে বাংলায় বিপরীতটা আগে ভেবে নিলে এই ভুল প্রায় শূন্যে নেমে আসে।',
      concept: `**চার ধাপ — একটা উদাহরণে**

প্রশ্ন: Antonym of **FRUGAL** — (a) thrifty (b) economical (c) extravagant (d) frugality

| ধাপ | কাজ | ফল |
|---|---|---|
| ১ | অর্থ বাংলায় | frugal = মিতব্যয়ী |
| ২ | বিপরীত বাংলায় | অমিতব্যয়ী / অপচয়ী |
| ৩ | synonym কাটো | thrifty, economical — বাদ |
| ৪ | পদ মেলাও | frugality (নামপদ) — বাদ |
| উত্তর | | **extravagant** |

**আরও কিছু উচ্চস্তরের জোড়া**
| শব্দ | antonym |
|---|---|
| frugal | extravagant |
| transparent | opaque |
| verbose | concise |
| affluent | poor / needy |
| lethargic | energetic |
| hostile | friendly |
| conceal | reveal |
| ascend | descend |`,
      explain: `**কেন বাংলায় ভাবা কাজে দেয়:**
ইংরেজি শব্দ দেখে সরাসরি ইংরেজি বিকল্প খুঁজলে মস্তিষ্ক "মিল" খোঁজে — আর মিল পায় synonym-এ। আগে বাংলায় বিপরীতটা স্থির করলে মস্তিষ্ক সেই বিপরীত অর্থটাই খোঁজে।

**বাক্যসহ antonym প্রশ্ন:**
"The speech was **verbose**." — verbose = অতিরিক্ত শব্দবহুল; বিপরীত **concise** (সংক্ষিপ্ত)।
- বাক্যে বসিয়ে দেখো: "The speech was concise." — অর্থ উল্টে গেল ✓।

**আংশিক বিপরীত বনাম পূর্ণ বিপরীত:**
প্রশ্নে "most nearly opposite" থাকলে সবচেয়ে জোরালো বিপরীতটা বাছো:
- HOSTILE — (a) neutral (b) friendly — **friendly** (neutral মাঝামাঝি)।

**উপসর্গের বিকল্প যাচাই:**
- "unhonest" — শব্দ নেই; ঠিক **dishonest।**
- "inpolite" — শব্দ নেই; ঠিক **impolite।**

**নেগেটিভ মার্কিং:** synonym কেটে দুটো বিকল্প বাকি থাকলে তবেই ঝুঁকি নাও।

প্রশ্নপত্রে "Antonym" শব্দটার নিচে একটা দাগ দাও বা পাশে "উল্টো" লিখে রাখো — ছোট এই অভ্যাসটা তাড়াহুড়োর মধ্যে synonym বেছে ফেলার ভুল আটকায়। অনুশীলনের সময়ও এটা করো, যাতে পরীক্ষার হলে স্বাভাবিকভাবে চলে আসে।

**মনে রাখার উপায়:** "অর্থ বাংলায় → বিপরীত বাংলায় → synonym কাটো → পদ মেলাও।"

**পরীক্ষার ফাঁদ:** Antonym of FRUGAL — "thrifty" বাছা; thrifty = frugal (synonym)। ঠিক উত্তর **extravagant।**`,
      rules: [
        { formula: 'meaning in Bengali → opposite in Bengali → cut synonyms → match part of speech', note: 'এই ক্রমে antonym বাছো।' },
        { formula: '"most nearly opposite" → choose the strongest opposite', note: 'মাঝামাঝি শব্দ নয়।' },
      ],
      examples: [
        ex('সে মিতব্যয়ী, অপচয়ী নয়।', 'He is frugal, not extravagant.', 'frugal ↔ extravagant — মনে রাখো।'),
        ex('কাচ স্বচ্ছ, কাঠ অস্বচ্ছ।', 'Glass is transparent; wood is opaque.', 'transparent ↔ opaque — মনে রাখো।'),
        ex('তার বক্তৃতা ছিল সংক্ষিপ্ত।', 'His speech was concise.', 'verbose ↔ concise — মনে রাখো।'),
        ex('সে সত্যিটা লুকিয়ে রাখল।', 'He concealed the truth.', 'conceal ↔ reveal — মনে রাখো।'),
        ex('বিমানটা নামতে শুরু করল।', 'The plane began to descend.', 'ascend ↔ descend — মনে রাখো।'),
        ex('গরমে আমরা অলস বোধ করি।', 'We feel lethargic in the heat.', 'lethargic ↔ energetic — মনে রাখো।'),
      ],
      translate: [
        { bn: 'কাচ স্বচ্ছ, কাঠ অস্বচ্ছ।', en: 'Glass is transparent; wood is opaque.', note: 'transparent ↔ opaque — মনে রাখো।' },
        { bn: 'সে সত্যিটা লুকিয়ে রাখল।', en: 'He concealed the truth.', note: 'reveal-এর বিপরীত।' },
        { bn: 'তার বক্তৃতা ছিল সংক্ষিপ্ত।', en: 'His speech was concise.' },
        { bn: 'বিমানটা নামতে শুরু করল।', en: 'The plane began to descend.' },
      ],
      rightWrong: [
        { wrong: 'Antonym of FRUGAL: thrifty', right: 'Antonym of FRUGAL: extravagant', why: 'thrifty — synonym — মনে রাখো।' },
        { wrong: 'Antonym of HOSTILE: neutral', right: 'Antonym of HOSTILE: friendly', why: 'neutral — মাঝামাঝি।' },
        { wrong: 'Antonym of HONEST: unhonest', right: 'Antonym of HONEST: dishonest', why: 'unhonest শব্দ নেই।' },
      ],
      mistakes: [
        { title: 'synonym বেছে ফেলা', body: 'প্রশ্নে **"Antonym"** — দাগ দিয়ে রাখো, আর synonym বিকল্পগুলো আগে কেটে দাও।' },
        { title: 'মাঝামাঝি শব্দ', body: '"most nearly opposite"-এ **সবচেয়ে জোরালো** বিপরীতটা বাছো।' },
      ],
      realLife: 'অনুশীলনে: প্রতিটা নতুন শব্দের পাশে একটা synonym আর একটা antonym লেখো — **frugal: thrifty / extravagant।** তিনটে শব্দ একসঙ্গে শেখা হয়, আর পরীক্ষায় দুই ধরনের প্রশ্নেই কাজে লাগে।',
      revision: [
        'antonym প্রশ্নে বড় ফাঁদ — synonym বিকল্প।',
        'অর্থ বাংলায় → বিপরীত বাংলায় → synonym কাটো → পদ মেলাও।',
        '"most nearly opposite" — সবচেয়ে জোরালো বিপরীত।',
        'frugal ↔ extravagant; transparent ↔ opaque; verbose ↔ concise — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'ant.exam_method', { prompt: { en: 'Antonym of ASCEND', bn: 'বিপরীত শব্দ বাছো।' }, options: ['climb', 'descend', 'rise'], answer: 1, whyWrong: ['synonym — মনে রাখো।', null, 'synonym — মনে রাখো।'] }, 'ascend ↔ descend — এই নিয়ম।'),
        q('mcq', 1, 'ant.exam_method', { prompt: { en: 'Antonym of CONCEAL', bn: 'বিপরীত শব্দ বাছো।' }, options: ['hide', 'reveal', 'cover'], answer: 1, whyWrong: ['synonym — মনে রাখো।', null, 'synonym — মনে রাখো।'] }, 'conceal ↔ reveal — এই নিয়ম।'),
        q('mcq', 2, 'ant.exam_method', { prompt: { en: 'Antonym of FRUGAL', bn: 'সাবধান — synonym ফাঁদ।' }, options: ['thrifty', 'extravagant', 'economical'], answer: 1, whyWrong: ['synonym — মনে রাখো।', null, 'synonym — মনে রাখো।'] }, 'frugal ↔ extravagant — এই নিয়ম।'),
        q('mcq', 2, 'ant.exam_method', { prompt: { en: 'Antonym of TRANSPARENT', bn: 'বিপরীত শব্দ বাছো।' }, options: ['clear', 'opaque', 'transparency'], answer: 1, whyWrong: ['synonym — মনে রাখো।', null, 'নামপদ।'] }, 'transparent ↔ opaque — এই নিয়ম।'),
        q('mcq', 3, 'ant.exam_method', { prompt: { en: 'Most nearly opposite of HOSTILE', bn: 'সবচেয়ে জোরালো বিপরীত।' }, options: ['neutral', 'friendly', 'aggressive'], answer: 1, whyWrong: ['মাঝামাঝি।', null, 'synonym — মনে রাখো।'] }, 'hostile ↔ friendly — এই নিয়ম।'),
        q('mcq', 3, 'ant.exam_method', { prompt: { en: 'The report was VERBOSE. — Antonym of VERBOSE:', bn: 'প্রসঙ্গ দেখে বাছো।' }, options: ['wordy', 'concise', 'lengthy'], answer: 1, whyWrong: ['synonym — মনে রাখো।', null, 'synonym — মনে রাখো।'] }, 'verbose ↔ concise — এই নিয়ম।'),
        q('fill', 1, 'ant.exam_method', { prompt: { en: 'LETHARGIC is the opposite of e____.', bn: 'বিপরীত শব্দ লেখো।' }, accept: ['energetic', 'enthusiastic'] }, 'lethargic ↔ energetic — এই নিয়ম।'),
        q('fill', 2, 'ant.exam_method', { prompt: { en: 'The antonym of HONEST is ___honest. (উপসর্গ লেখো)', bn: 'ঠিক উপসর্গ লেখো।' }, accept: ['dis'] }, 'dishonest — এই নিয়ম।'),
        q('error', 2, 'ant.exam_method', { prompt: { bn: 'কোন জোড়াটি antonym নয়?' }, segments: ['ascend — descend', 'frugal — thrifty', 'conceal — reveal'], wrong: 1, fix: 'frugal — extravagant' }, 'thrifty — synonym — এই নিয়ম।'),
        q('error', 3, 'ant.exam_method', { prompt: { bn: 'কোন জোড়াটি antonym নয়?' }, segments: ['affluent — needy', 'transparent — opaque', 'verbose — wordy'], wrong: 2, fix: 'verbose — concise' }, 'wordy — synonym — এই নিয়ম।'),
        q('order', 2, 'ant.exam_method', { prompt: { bn: 'antonym প্রশ্নের ধাপগুলো ঠিক ক্রমে সাজাও।' }, answer: ['meaning in Bengali', 'opposite in Bengali', 'cut the synonyms', 'match the part of speech'] }, 'অর্থ → বিপরীত → synonym কাটো → পদ।'),
        q('translate', 2, 'ant.exam_method', { prompt: { bn: 'সে সত্যিটা লুকিয়ে রাখল।' }, accept: ['He concealed the truth.', 'She concealed the truth.', 'He hid the truth.', 'She hid the truth.'] }, 'conceal — এই নিয়ম।'),
        q('translate', 3, 'ant.exam_method', { prompt: { bn: 'কাচ স্বচ্ছ, কাঠ অস্বচ্ছ।' }, accept: ['Glass is transparent; wood is opaque.', 'Glass is transparent, but wood is opaque.', 'Glass is transparent and wood is opaque.'] }, 'transparent ↔ opaque — এই নিয়ম।'),
      ],
    }),
  ],
};
