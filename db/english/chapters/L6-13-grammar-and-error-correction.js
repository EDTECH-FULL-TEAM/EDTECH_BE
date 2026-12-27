'use strict';

/**
 * L6-13 Grammar and Error Correction (exam). Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: exam-style "spot the error" and "sentence improvement" drills, grouped by category: a checking
 * order (verb first, then nouns and pronouns, then modifiers and prepositions, then the "No error" call);
 * verb errors (agreement, tense sequence, voice); noun, pronoun and article errors; adjective, adverb,
 * preposition and conjunction errors; and sentence improvement with "No improvement". Each rule is taught
 * fully in its own chapter — this chapter trains speed and the checking habit.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-13-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L6-13',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'পরীক্ষার ভুল খোঁজা আর বাক্য উন্নয়ন: একটা নির্দিষ্ট দেখার ক্রম — আগে ক্রিয়া, তারপর বিশেষ্য-সর্বনাম-আর্টিকেল, তারপর বিশেষণ-ক্রিয়াবিশেষণ-প্রিপোজিশন, শেষে "No error" সিদ্ধান্ত — বিভাগ ধরে মিশ্র অনুশীলন।',
    en: 'Exam error spotting and sentence improvement, drilled by category with a fixed checking order.',
  },
  prerequisites: ['L3-01', 'L5-09'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'The checking order and verb errors', bn: 'দেখার ক্রম আর ক্রিয়ার ভুল' },
      minutes: 10,
      concepts: ['spot.verb'],
      learn: 'পরীক্ষার "Spot the error" প্রশ্নে বাক্যটা তিন-চার ভাগে ভাগ করা থাকে, শেষে "No error"। দ্রুত আর নির্ভুল হতে **একটা নির্দিষ্ট ক্রমে** দেখো: **১) ক্রিয়া** — কর্তার সঙ্গে মিল (subject-verb agreement), কাল (tense) আর বাচ্য (voice); **২) বিশেষ্য-সর্বনাম-আর্টিকেল**; **৩) বিশেষণ-ক্রিয়াবিশেষণ-প্রিপোজিশন-সংযোজক**; **৪) কিছু না পেলে তবেই "No error"।** ক্রিয়া আগে কারণ পরীক্ষার ভুলের সবচেয়ে বড় অংশ ক্রিয়াতেই। ক্রিয়ার তিন চেনা ফাঁদ: **দূরের কর্তা** (The quality of the mangoes **is** good — কর্তা quality), **each / every / one of / either** — একবচন, আর **কালের ক্রম** (He said that he **would** come — অতীতের পরে অতীত)।',
      why: 'WBPSC Clerkship, Miscellaneous, ব্যাংক, SSC — সব জায়গায় error spotting আর sentence improvement নিয়মিত আসে, আর ভুল উত্তরে নেগেটিভ মার্কিংও থাকে। নিয়ম জানা থাকলেও এলোমেলো চোখ বোলালে ভুল ধরা পড়ে না; একটা স্থির ক্রম সময় বাঁচায় আর অনুমানের ভুল কমায়।',
      concept: `**দেখার ক্রম**

| ক্রম | কী দেখবে | চেনা প্রশ্ন |
|---|---|---|
| ১ | ক্রিয়া: মিল, কাল, বাচ্য | কর্তা কে? একবচন না বহুবচন? কোন সময়? |
| ২ | বিশেষ্য, সর্বনাম, আর্টিকেল | গণনীয়? সর্বনাম কাকে বোঝায়? a / an / the ঠিক? |
| ৩ | বিশেষণ, ক্রিয়াবিশেষণ, প্রিপোজিশন, সংযোজক | তুলনা ঠিক? কোন প্রিপোজিশন বসে? জোড়া সংযোজক মিলছে? |
| ৪ | No error | তিনটে ধাপে কিছু না পেলে তবেই |

**ক্রিয়ার ভুল — চেনা ছাঁচ**
| ছাঁচ | ভুল | ঠিক |
|---|---|---|
| দূরের কর্তা | The quality of the mangoes are good. | The quality of the mangoes **is** good. |
| one of + বহুবচন বিশেষ্য | One of my uncles live in Siliguri. | One of my uncles **lives** in Siliguri. |
| each / every | Every student and teacher were present. | Every student and teacher **was** present. |
| কালের ক্রম | He said that he will come. | He said that he **would** come. |
| since / for | I am living here since 2015. | I **have been living** here since 2015. |
| বাচ্য | The bridge was build last year. | The bridge was **built** last year. |`,
      explain: `**কর্তা খোঁজো — "of"-এর আগে:**
"The quality of the mangoes" — "of"-এর পরের শব্দ (mangoes) কর্তা নয়, আগেরটা (quality)। তাই is।

**one of — দুটো দিক:**
"One of my **uncles**" — বিশেষ্য বহুবচন (uncles), কিন্তু ক্রিয়া একবচন (lives), কারণ কর্তা "one"।

**since / for — present perfect continuous:**
একটা কাজ অতীতে শুরু হয়ে এখনও চলছে, আর since / for আছে — "have been living"। "am living since" — ভুল।

**কালের ক্রম — কবে ছাড় আছে:**
চিরসত্য অতীত reporting verb-এর পরেও present-এ থাকে: "The teacher said that the earth **moves** round the sun." এটা ভুল ধোরো না।

**বাচ্য — V3:**
was / were / been-এর পরে কর্মবাচ্যে V3: built, written, sent।

**মনে রাখার উপায়:** "আগে ক্রিয়া: কর্তা কে, সময় কবে, কে করছে।"

**পরীক্ষার ফাঁদ:** "The teacher said that the earth moves round the sun" — "moves" ভুল ভেবে "moved" করা; চিরসত্য, তাই "No error"।`,
      rules: [
        { formula: 'Check order: verb → noun/pronoun/article → modifier/preposition/conjunction → No error', note: 'দেখার ক্রম।' },
        { formula: 'Subject before "of" decides the verb · one of + plural noun + singular verb · since/for → have been + -ing', note: 'ক্রিয়ার ফাঁদ।' },
      ],
      examples: [
        ex('আমগুলোর মান ভালো।', 'The quality of the mangoes is good.', 'কর্তা quality।'),
        ex('আমার এক কাকা শিলিগুড়িতে থাকেন।', 'One of my uncles lives in Siliguri.', 'one of — মনে রাখো।'),
        ex('প্রত্যেক ছাত্র আর শিক্ষক উপস্থিত ছিলেন।', 'Every student and teacher was present.', 'every — একবচন।'),
        ex('তিনি বললেন যে তিনি আসবেন।', 'He said that he would come.', 'কালের ক্রম।'),
        ex('আমি ২০১৫ থেকে এখানে থাকছি।', 'I have been living here since 2015.', 'since — মনে রাখো।'),
        ex('সেতুটা গত বছর তৈরি হয়েছিল।', 'The bridge was built last year.', 'বাচ্য।'),
      ],
      translate: [
        { bn: 'আমার এক কাকা শিলিগুড়িতে থাকেন।', en: 'One of my uncles lives in Siliguri.', literal: 'One of my uncle live in Siliguri.', note: 'uncles + lives — মনে রাখো।' },
        { bn: 'আমি ২০১৫ থেকে এখানে থাকছি।', en: 'I have been living here since 2015.', literal: 'I am living here since 2015.', note: 'since → present perfect continuous — মনে রাখো।' },
        { bn: 'সেতুটা গত বছর তৈরি হয়েছিল।', en: 'The bridge was built last year.' },
        { bn: 'আমগুলোর মান ভালো।', en: 'The quality of the mangoes is good.' },
      ],
      rightWrong: [
        { wrong: 'The quality of the mangoes are good.', right: 'The quality of the mangoes is good.', why: 'কর্তা quality — একবচন।' },
        { wrong: 'I am living here since 2015.', right: 'I have been living here since 2015.', why: 'since → present perfect continuous — মনে রাখো।' },
        { wrong: 'The bridge was build last year.', right: 'The bridge was built last year.', why: 'কর্মবাচ্যে V3।' },
      ],
      mistakes: [
        { title: 'কাছের শব্দে ক্রিয়া মেলানো', body: '"of"-এর পরের বহুবচন দেখে are — কিন্তু কর্তা "of"-এর **আগের** শব্দ।' },
        { title: 'তাড়াতাড়ি "No error"', body: 'তিনটে ধাপ না দেখে "No error" দেওয়া — নেগেটিভ মার্কিংয়ে সবচেয়ে বেশি নম্বর কাটে এখানেই।' },
      ],
      realLife: 'অফিসের চিঠি বা রিপোর্ট পাঠানোর আগে একই ক্রমে চোখ বোলাও — আগে ক্রিয়া, তারপর বাকিটা; তিন মিনিটে বেশিরভাগ চোখে-লাগা ভুল ধরা পড়ে।',
      revision: [
        'ক্রম: ক্রিয়া → বিশেষ্য/সর্বনাম/আর্টিকেল → বিশেষণ/প্রিপোজিশন → No error।',
        '"of"-এর আগের শব্দই কর্তা।',
        'one of + বহুবচন বিশেষ্য + একবচন ক্রিয়া।',
        'since / for → have been + -ing; চিরসত্য present-এই থাকে।',
      ],
      items: [
        q('mcq', 1, 'spot.verb', { prompt: { bn: 'Spot the error-এ প্রথমে কী দেখবে?' }, options: ['The verb', 'The punctuation', 'The longest word'], answer: 0, whyWrong: [null, 'পরে।', 'অর্থহীন।'] }, 'ক্রিয়া আগে।'),
        q('mcq', 1, 'spot.verb', { prompt: { en: 'The quality of the mangoes ___ good.', bn: 'ক্রিয়া বেছে নাও।' }, options: ['are', 'is', 'were'], answer: 1, whyWrong: ['কর্তা quality।', null, 'বহুবচন।'] }, 'কর্তা quality।'),
        q('mcq', 2, 'spot.verb', { prompt: { en: 'One of my uncles ___ in Siliguri.', bn: 'ক্রিয়া।' }, options: ['live', 'lives', 'are living'], answer: 1, whyWrong: ['কর্তা one।', null, 'বহুবচন।'] }, 'one of — এই নিয়ম।'),
        q('mcq', 2, 'spot.verb', { prompt: { en: 'The teacher said that the earth moves round the sun. — Find the error.', bn: 'ভুল কোথায়?' }, options: ['The teacher said', 'that the earth moves', 'round the sun', 'No error'], answer: 3, whyWrong: ['ঠিক।', 'চিরসত্য — present চলে।', 'ঠিক।', null] }, 'চিরসত্য।'),
        q('mcq', 3, 'spot.verb', { prompt: { en: 'Every student and teacher were present at the meeting. — Find the error.', bn: 'ভুল কোথায়?' }, options: ['Every student and teacher', 'were present', 'at the meeting', 'No error'], answer: 1, whyWrong: ['ঠিক।', null, 'ঠিক।', 'ভুল আছে।'] }, 'every → was — এই নিয়ম।'),
        q('mcq', 3, 'spot.verb', { prompt: { en: 'She has been working in this office ___ five years.', bn: 'শূন্যস্থান।' }, options: ['since', 'for', 'from'], answer: 1, whyWrong: ['since + সময়বিন্দু।', null, 'ভুল।'] }, 'for + সময়কাল।'),
        q('fill', 1, 'spot.verb', { prompt: { en: 'The bridge was ___ last year. (build)', bn: 'কর্মবাচ্য।' }, accept: ['built'] }, 'V3 — এই নিয়ম।'),
        q('fill', 2, 'spot.verb', { prompt: { en: 'He said that he ___ come the next day. (will)', bn: 'কালের ক্রম।' }, accept: ['would'] }, 'would — এই নিয়ম।'),
        q('error', 2, 'spot.verb', { prompt: TAP, segments: ['The list of selected candidates', 'have been published', 'on the website.'], wrong: 1, fix: 'has been published' }, 'কর্তা list।'),
        q('error', 3, 'spot.verb', { prompt: TAP, segments: ['We are waiting', 'for the bus', 'since seven o\'clock.'], wrong: 0, fix: 'We have been waiting' }, 'since — এই নিয়ম।'),
        q('correct', 2, 'spot.verb', { prompt: { en: 'Neither of the clerks were present.', bn: 'ঠিক করো।' }, accept: ['Neither of the clerks was present.'] }, 'neither of — একবচন।'),
        q('correct', 3, 'spot.verb', { prompt: { en: 'The letters was posted yesterday.', bn: 'ঠিক করো।' }, accept: ['The letters were posted yesterday.', 'The letter was posted yesterday.'] }, 'বহুবচন।'),
        q('translate', 2, 'spot.verb', { prompt: { bn: 'আমার এক কাকা শিলিগুড়িতে থাকেন।' }, accept: ['One of my uncles lives in Siliguri.', 'One of my uncles stays in Siliguri.', 'An uncle of mine lives in Siliguri.'] }, 'one of — এই নিয়ম।'),
        q('mcq', 2, 'spot.verb', { prompt: { bn: 'কোন অংশে ভুল? ভুল না থাকলে No error বাছো।', en: 'The quality of these mangoes / is good, / but they are expensive.' }, options: ['The quality of these mangoes', 'is good,', 'but they are expensive.', 'No error'], answer: 3, whyWrong: ['কর্তা quality একবচন; অংশটা ঠিক।', 'quality একবচন, তাই is ঠিক।', 'they মানে mangoes, তাই are ঠিক।', null] }, 'মূল কর্তা quality (একবচন), mangoes নয়, তাই is ঠিক। পরের অংশে they = mangoes, তাই are-ও ঠিক। কোথাও ভুল নেই: No error।'),
        q('mcq', 2, 'spot.verb', { prompt: { bn: 'কোন অংশে ভুল? ভুল না থাকলে No error বাছো।', en: 'Neither of the two roads / are safe / after dark.' }, options: ['Neither of the two roads', 'are safe', 'after dark.', 'No error'], answer: 1, whyWrong: ['of-এর পরে বহুবচন roads ঠিক।', null, 'after dark = অন্ধকার নামার পরে; ঠিক।', 'are ভুল আছে, তাই No error নয়।'] }, 'neither of … মানে দুটোর একটাও নয়, পরীক্ষায় এর সঙ্গে একবচন ক্রিয়া লেখো: Neither of the two roads is safe.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Noun, pronoun and article errors', bn: 'বিশেষ্য, সর্বনাম আর আর্টিকেলের ভুল' },
      minutes: 10,
      concepts: ['spot.noun_pron'],
      learn: 'ক্রিয়া ঠিক থাকলে দ্বিতীয় ধাপ — **বিশেষ্য, সর্বনাম, আর্টিকেল।** চেনা ফাঁদ: **অগণনীয় বিশেষ্য** — information, advice, furniture, luggage, equipment, news-এর বহুবচন হয় না, a / an বসে না (a piece of advice); **সবসময় বহুবচন** — scissors, trousers, spectacles; **সংখ্যার পরে একক** — a five-**rupee** note, a ten-**year**-old boy; **সর্বনামের কারক** — between you and **me**, Let **him and me** go; **অস্পষ্ট সর্বনাম** — কাকে বোঝায় পরিষ্কার নয়; **আর্টিকেল** — an hour, a university, the + নদী / সংবাদপত্র, আর সাধারণ অর্থে বিমূর্ত বিশেষ্যে আর্টিকেল নয় (Honesty is the best policy)।',
      why: 'এই বিভাগের ভুলগুলো বাংলাভাষীদের খুব চেনা, কারণ বাংলায় "তথ্যগুলো", "উপদেশগুলো" স্বাভাবিক, আর a / the-এর ধারণা নেই। পরীক্ষকরা জানেন, তাই information**s**, advice**s**, between you and **I** — এই প্রশ্নগুলো বারবার ফিরে আসে।',
      concept: `**বিশেষ্য**

| নিয়ম | ভুল | ঠিক |
|---|---|---|
| অগণনীয় | He gave me many advices. | He gave me **a lot of advice / many pieces of advice**. |
| অগণনীয় | The furnitures are new. | The **furniture is** new. |
| সবসময় বহুবচন | This scissors is sharp. | These scissors **are** sharp. |
| সংখ্যা + একক (বিশেষণ) | a five-rupees note | a five-**rupee** note |

**সর্বনাম**
| নিয়ম | ভুল | ঠিক |
|---|---|---|
| প্রিপোজিশনের পরে কর্মকারক | between you and I | between you and **me** |
| let-এর পরে কর্মকারক | Let he and I go. | Let **him and me** go. |
| তুলনায় than-এর পরে | She is taller than me. (লেখায়) | She is taller than **I (am)**. |
| each / everyone-এর সর্বনাম | Everyone must bring their own pen. (কথ্যতে চলে) | Everyone must bring **his or her** own pen. (পরীক্ষার নিরাপদ উত্তর) |

**আর্টিকেল**
| নিয়ম | ভুল | ঠিক |
|---|---|---|
| ধ্বনি দেখে | a hour, an university | **an** hour, **a** university |
| নদী, সংবাদপত্র | Ganga, Statesman | **the** Ganga, **the** Statesman |
| সাধারণ বিমূর্ত | The honesty is the best policy. | Honesty is the best policy. |`,
      explain: `**অগণনীয় — কী দিয়ে গোনো:**
a piece of advice, an item of news, a piece of furniture, a bag of luggage। "many informations" নয় — "much information" বা "a lot of information"।

**news — একবচন:**
"The news **is** good." (news দেখতে বহুবচন, কিন্তু একবচন)

**between you and me:**
between একটা প্রিপোজিশন, তাই পরে কর্মকারক — me, him, her, us, them। "between you and I" খুব চেনা ভুল।

**than-এর পরে — পরীক্ষার নিয়ম:**
"She is taller than I (am)" — পরের am ঊহ্য। কথ্য ইংরেজিতে "than me" চলে, কিন্তু পরীক্ষায় "than I" নিরাপদ।

**everyone ... their:**
আধুনিক ইংরেজিতে "their" চলে; কিন্তু পুরোনো ধাঁচের পরীক্ষায় অপশনে "his" থাকলে সেটাই প্রত্যাশিত। প্রশ্নের অপশন দেখে সিদ্ধান্ত নাও।

**মনে রাখার উপায়:** "advice-information-furniture-luggage — s নেই, a নেই; প্রিপোজিশনের পরে me।"

**পরীক্ষার ফাঁদ:** "an university" — university-র শুরু "ইউ" ধ্বনি (ব্যঞ্জনধ্বনি), তাই **a** university; বানান নয়, ধ্বনি দেখো।`,
      rules: [
        { formula: 'advice, information, furniture, luggage, equipment → no -s, no a/an; news → singular verb', note: 'অগণনীয়।' },
        { formula: 'preposition / let + me, him, her, us, them · a / an by sound · the + rivers, newspapers', note: 'সর্বনাম আর আর্টিকেল।' },
      ],
      examples: [
        ex('তিনি আমাকে একটা ভালো পরামর্শ দিলেন।', 'He gave me a good piece of advice.', 'অগণনীয়।'),
        ex('আসবাবগুলো নতুন।', 'The furniture is new.', 'একবচন।'),
        ex('এই কথা তোমার আর আমার মধ্যে থাক।', 'Let this remain between you and me.', 'কর্মকারক।'),
        ex('খবরটা ভালো।', 'The news is good.', 'news — একবচন।'),
        ex('আমি এক ঘণ্টা অপেক্ষা করলাম।', 'I waited for an hour.', 'an — ধ্বনি।'),
        ex('তিনি একটা বিশ্ববিদ্যালয়ে পড়ান।', 'She teaches at a university.', 'a — ধ্বনি।'),
      ],
      translate: [
        { bn: 'তিনি আমাকে একটা ভালো পরামর্শ দিলেন।', en: 'He gave me a good piece of advice.', literal: 'He gave me a good advice.', note: 'a piece of advice — মনে রাখো।' },
        { bn: 'এই কথা তোমার আর আমার মধ্যে থাক।', en: 'Let this remain between you and me.', literal: 'Let this remain between you and I.', note: 'between + me — মনে রাখো।' },
        { bn: 'খবরটা ভালো।', en: 'The news is good.' },
        { bn: 'আসবাবগুলো নতুন।', en: 'The furniture is new.' },
      ],
      rightWrong: [
        { wrong: 'He gave me many advices.', right: 'He gave me a lot of advice.', why: 'অগণনীয়।' },
        { wrong: 'Let he and I go.', right: 'Let him and me go.', why: 'let + কর্মকারক।' },
        { wrong: 'She studies at an university.', right: 'She studies at a university.', why: 'ধ্বনি "ইউ" — a।' },
      ],
      mistakes: [
        { title: 'অগণনীয়তে s', body: 'informations, advices, furnitures, luggages, equipments — সবই ভুল।' },
        { title: 'বানান দেখে a / an', body: 'ধ্বনি দেখো: an hour, an honest man, a university, a European, a one-day match।' },
      ],
      realLife: 'অফিসের ইমেলে "Please find the informations attached" খুব চোখে পড়ে — "Please find the information attached" লিখলেই পেশাদার শোনায়।',
      revision: [
        'advice, information, furniture, luggage, equipment — s নেই, a নেই।',
        'news একবচন; scissors, trousers বহুবচন।',
        'প্রিপোজিশন / let-এর পরে me, him, her।',
        'a / an — ধ্বনি দেখে; the + নদী, সংবাদপত্র।',
      ],
      items: [
        q('mcq', 1, 'spot.noun_pron', { prompt: { en: 'He gave me some useful ___.', bn: 'শূন্যস্থান।' }, options: ['informations', 'information', 'an information'], answer: 1, whyWrong: ['অগণনীয়।', null, 'a/an নয়।'] }, 'অগণনীয়।'),
        q('mcq', 1, 'spot.noun_pron', { prompt: { en: 'Let this remain between you and ___.', bn: 'সর্বনাম।' }, options: ['I', 'me', 'mine'], answer: 1, whyWrong: ['কর্তৃকারক।', null, 'অর্থ বদলায়।'] }, 'between + me — এই নিয়ম।'),
        q('mcq', 2, 'spot.noun_pron', { prompt: { en: 'I waited for ___ hour at the station.', bn: 'আর্টিকেল।' }, options: ['a', 'an', 'the'], answer: 1, whyWrong: ['h নীরব।', null, 'নির্দিষ্ট নয়।'] }, 'an hour — এই নিয়ম।'),
        q('mcq', 2, 'spot.noun_pron', { prompt: { en: 'The news from the village ___ encouraging.', bn: 'ক্রিয়া।' }, options: ['are', 'is', 'were'], answer: 1, whyWrong: ['news একবচন।', null, 'বহুবচন।'] }, 'news — এই নিয়ম।'),
        q('mcq', 3, 'spot.noun_pron', { prompt: { en: 'He bought a ten-kilos bag of rice. — Find the error.', bn: 'ভুল কোথায়?' }, options: ['He bought', 'a ten-kilos bag', 'of rice', 'No error'], answer: 1, whyWrong: ['ঠিক।', null, 'ঠিক।', 'ভুল আছে।'] }, 'ten-kilo — এই নিয়ম।'),
        q('mcq', 3, 'spot.noun_pron', { prompt: { en: 'Honesty is the best policy. — Find the error.', bn: 'ভুল কোথায়?' }, options: ['Honesty', 'is the best', 'policy', 'No error'], answer: 3, whyWrong: ['বিমূর্ত — the লাগে না।', 'ঠিক।', 'ঠিক।', null] }, 'No error — এই নিয়ম।'),
        q('fill', 1, 'spot.noun_pron', { prompt: { en: 'These scissors ___ very sharp.', bn: 'ক্রিয়া।' }, accept: ['are'] }, 'scissors বহুবচন।'),
        q('fill', 2, 'spot.noun_pron', { prompt: { en: 'She teaches at ___ university in Kolkata.', bn: 'আর্টিকেল।' }, accept: ['a'] }, 'ধ্বনি।'),
        q('error', 2, 'spot.noun_pron', { prompt: TAP, segments: ['All the furnitures', 'in this room', 'are new.'], wrong: 0, fix: 'All the furniture' }, 'অগণনীয়।'),
        q('error', 3, 'spot.noun_pron', { prompt: TAP, segments: ['Let he and I', 'finish the work', 'before evening.'], wrong: 0, fix: 'Let him and me' }, 'let + কর্মকারক।'),
        q('correct', 2, 'spot.noun_pron', { prompt: { en: 'Please send the equipments by Monday.', bn: 'ঠিক করো।' }, accept: ['Please send the equipment by Monday.'] }, 'অগণনীয়।'),
        q('correct', 3, 'spot.noun_pron', { prompt: { en: 'My luggages were lost at the airport.', bn: 'ঠিক করো।' }, accept: ['My luggage was lost at the airport.'] }, 'luggage — একবচন।'),
        q('translate', 2, 'spot.noun_pron', { prompt: { bn: 'খবরটা খুব উৎসাহজনক।' }, accept: ['The news is very encouraging.', 'The news is highly encouraging.', 'This news is very encouraging.'] }, 'news — একবচন।'),
        q('mcq', 2, 'spot.noun_pron', { prompt: { bn: 'কোন অংশে ভুল? ভুল না থাকলে No error বাছো।', en: 'The furniture in this room / is old, / but it is strong.' }, options: ['The furniture in this room', 'is old,', 'but it is strong.', 'No error'], answer: 3, whyWrong: ['furniture-এর বহুবচন হয় না; ঠিক।', 'furniture একবচন ধরে, তাই is ঠিক।', 'furniture-এর সর্বনাম it; ঠিক।', null] }, 'furniture গোনা যায় না, তাই s নেই, ক্রিয়া is আর সর্বনাম it — তিনটেই ঠিক। তাই No error।'),
        q('mcq', 2, 'spot.noun_pron', { prompt: { bn: 'কোন অংশে ভুল? ভুল না থাকলে No error বাছো।', en: 'One of my friend / lives in Delhi / with his parents.' }, options: ['One of my friend', 'lives in Delhi', 'with his parents.', 'No error'], answer: 0, whyWrong: [null, 'কর্তা One একবচন, তাই lives ঠিক।', 'his = ওই এক বন্ধুর; ঠিক।', 'friend-এ ভুল আছে, তাই No error নয়।'] }, 'one of মানে অনেকের মধ্যে একজন, তাই পরে বহুবচন: One of my friends lives in Delhi.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Modifiers, prepositions and conjunctions', bn: 'বিশেষণ, ক্রিয়াবিশেষণ, প্রিপোজিশন আর সংযোজক' },
      minutes: 10,
      concepts: ['spot.modifier'],
      learn: 'তৃতীয় ধাপ — **বাক্যের "জোড়"গুলো।** চেনা ফাঁদ: **দ্বিগুণ তুলনা** — more better, most cleverest (একটাই যথেষ্ট); **তুলনার দুই দিক সমান** — The climate of Darjeeling is cooler than **that of** Kolkata; **senior / junior / superior / prefer — "to"**, than নয়; **বিশেষণ বনাম ক্রিয়াবিশেষণ** — She sings **sweetly**, কিন্তু The rose smells **sweet** (smell, look, feel, taste-এর পরে বিশেষণ); **নির্দিষ্ট প্রিপোজিশন** — married **to**, angry **with** a person, discuss (কোনো প্রিপোজিশন নয়), consist **of**; **জোড়া সংযোজক** — not only … **but also**, either … **or**, neither … **nor**, no sooner … **than**, hardly … **when**; **lest … should**।',
      why: 'এই বিভাগের ভুলগুলো চোখে সহজে পড়ে না, কারণ বাক্য শুনতে স্বাভাবিক লাগে — "discuss about", "senior than me", "more better" বাংলাভাষীর কানে পরিচিত। তাই পরীক্ষায় এগুলোই সবচেয়ে "চালাক" প্রশ্ন, আর দক্ষ পরীক্ষার্থী এখানেই এগিয়ে যায়।',
      concept: `**তুলনা**

| নিয়ম | ভুল | ঠিক |
|---|---|---|
| দ্বিগুণ তুলনা নয় | This road is more better. | This road is **better**. |
| দুই দিক সমান | Darjeeling's climate is cooler than Kolkata. | …cooler than **that of** Kolkata. |
| senior / prefer + to | He is senior than me. | He is senior **to** me. |

**বিশেষণ বনাম ক্রিয়াবিশেষণ**
| নিয়ম | ভুল | ঠিক |
|---|---|---|
| ক্রিয়ার বর্ণনা — adverb | She sings sweet. | She sings **sweetly**. |
| smell / look / feel / taste + adjective | The rose smells sweetly. | The rose smells **sweet**. |

**প্রিপোজিশন**
| ভুল | ঠিক |
|---|---|
| discuss about the plan | discuss the plan |
| married with a doctor | married **to** a doctor |
| angry on him | angry **with** him |
| The team consists from ten players. | …consists **of** ten players. |

**জোড়া সংযোজক**
| ভুল | ঠিক |
|---|---|
| not only … and also | not only … **but also** |
| No sooner had he left when it rained. | No sooner had he left **than** it rained. |
| Hardly had I arrived than … | Hardly had I arrived **when** … |
| Walk carefully lest you will fall. | Walk carefully lest you **should** fall. |`,
      explain: `**তুলনার দুই দিক:**
"The climate of Darjeeling is cooler than Kolkata" — জলবায়ুর সঙ্গে শহরের তুলনা হয়ে গেল। ঠিক: "than **that of** Kolkata" (that = the climate)। বহুবচনে "**those of**"।

**smell / look / taste — কেন বিশেষণ:**
এই ক্রিয়াগুলো এখানে কাজ বোঝায় না, অবস্থা বোঝায় — The food tastes **good** (খাবারটা ভালো)। কিন্তু "She tasted the soup **carefully**" — কাজ, তাই adverb।

**no sooner — than; hardly / scarcely — when:**
এই জোড়া মুখস্থ রাখো; আর এগুলো বাক্যের শুরুতে বসলে উল্টো ক্রম (No sooner **had he** left)।

**lest — should, not নয়:**
lest নিজেই "না হলে" বোঝায়; "lest you should not fall" — দ্বিগুণ না, ভুল।

পরীক্ষায় এই ধরনের প্রশ্নে বাক্যটা দু-বার পড়ো — একবার অর্থ বুঝতে, আরেকবার প্রতিটা জোড় আলাদা করে দেখতে।

**মনে রাখার উপায়:** "তুলনা একবার, দুই দিক সমান, senior to, discuss-এ কিছু নয়, no sooner-than।"

**পরীক্ষার ফাঁদ:** "The rose smells sweetly" — adverb দেখে ঠিক মনে হয়; কিন্তু smell এখানে অবস্থা, তাই **sweet**।`,
      rules: [
        { formula: 'No double comparison · compare like with like (that of / those of) · senior, junior, prefer + to', note: 'তুলনা।' },
        { formula: 'no sooner … than · hardly … when · not only … but also · lest … should · discuss (no preposition)', note: 'জোড় আর প্রিপোজিশন।' },
      ],
      examples: [
        ex('দার্জিলিংয়ের জলবায়ু কলকাতার চেয়ে ঠান্ডা।', 'The climate of Darjeeling is cooler than that of Kolkata.', 'that of — মনে রাখো।'),
        ex('তিনি আমার চেয়ে সিনিয়র।', 'He is senior to me.', 'senior to — মনে রাখো।'),
        ex('গোলাপের গন্ধ মিষ্টি।', 'The rose smells sweet.', 'smell + adjective — মনে রাখো।'),
        ex('আমরা পরিকল্পনাটা নিয়ে আলোচনা করলাম।', 'We discussed the plan.', 'discuss — প্রিপোজিশন নয়।'),
        ex('তিনি বেরোতে না বেরোতেই বৃষ্টি নামল।', 'No sooner had he left than it began to rain.', 'no sooner … than — মনে রাখো।'),
        ex('সাবধানে হাঁটো, যাতে পড়ে না যাও।', 'Walk carefully lest you should fall.', 'lest … should — মনে রাখো।'),
      ],
      translate: [
        { bn: 'তিনি আমার চেয়ে সিনিয়র।', en: 'He is senior to me.', literal: 'He is senior than me.', note: 'senior to — মনে রাখো।' },
        { bn: 'আমরা পরিকল্পনাটা নিয়ে আলোচনা করলাম।', en: 'We discussed the plan.', literal: 'We discussed about the plan.', note: 'discuss — সরাসরি কর্ম।' },
        { bn: 'গোলাপের গন্ধ মিষ্টি।', en: 'The rose smells sweet.' },
        { bn: 'সাবধানে হাঁটো, যাতে পড়ে না যাও।', en: 'Walk carefully lest you should fall.' },
      ],
      rightWrong: [
        { wrong: 'This road is more better than that one.', right: 'This road is better than that one.', why: 'দ্বিগুণ তুলনা নয়।' },
        { wrong: 'Hardly had I arrived than the bell rang.', right: 'Hardly had I arrived when the bell rang.', why: 'hardly … when — মনে রাখো।' },
        { wrong: 'She is married with a doctor.', right: 'She is married to a doctor.', why: 'married to — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'discuss about / return back — ভুল ব্যবহার', body: 'discuss, describe, order, reach, enter — সরাসরি কর্ম নেয়; "return back", "repeat again" — দ্বিরুক্তি।' },
        { title: 'জোড়া সংযোজক ভেঙে ফেলা', body: 'not only — but also, either — or, neither — nor, no sooner — than, hardly — when; জোড়া বদলানো যায় না।' },
      ],
      realLife: '"Let us discuss about the budget" — মিটিংয়ের আমন্ত্রণে খুব চেনা ভুল। "Let us discuss the budget" বা "Let us have a discussion about the budget" — দুটোই ঠিক।',
      revision: [
        'তুলনা একবার; দুই দিক সমান — that of / those of।',
        'senior / junior / prefer — to — মনে রাখো।',
        'smell / look / feel / taste + বিশেষণ।',
        'no sooner — than, hardly — when, lest — should; discuss — প্রিপোজিশন নয়।',
      ],
      items: [
        q('mcq', 1, 'spot.modifier', { prompt: { en: 'He is senior ___ me in the office.', bn: 'প্রিপোজিশন।' }, options: ['than', 'to', 'from'], answer: 1, whyWrong: ['senior-এর সঙ্গে নয়।', null, 'ভুল।'] }, 'senior to — এই নিয়ম।'),
        q('mcq', 1, 'spot.modifier', { prompt: { en: 'The rose smells ___.', bn: 'শব্দ।' }, options: ['sweetly', 'sweet', 'sweetness'], answer: 1, whyWrong: ['smell + বিশেষণ।', null, 'বিশেষ্য।'] }, 'smell + adjective — এই নিয়ম।'),
        q('mcq', 2, 'spot.modifier', { prompt: { en: 'No sooner had the train stopped ___ the passengers rushed out.', bn: 'জোড়া সংযোজক।' }, options: ['when', 'than', 'then'], answer: 1, whyWrong: ['hardly-র সঙ্গী।', null, 'ভুল।'] }, 'no sooner … than — এই নিয়ম।'),
        q('mcq', 2, 'spot.modifier', { prompt: { en: 'We discussed about the new rules at length. — Find the error.', bn: 'ভুল কোথায়?' }, options: ['We discussed about', 'the new rules', 'at length', 'No error'], answer: 0, whyWrong: [null, 'ঠিক।', 'ঠিক।', 'ভুল আছে।'] }, 'discuss — প্রিপোজিশন নয়।'),
        q('mcq', 3, 'spot.modifier', { prompt: { en: 'The roads of Siliguri are wider than Darjeeling. — Find the error.', bn: 'ভুল কোথায়?' }, options: ['The roads of Siliguri', 'are wider', 'than Darjeeling', 'No error'], answer: 2, whyWrong: ['ঠিক।', 'ঠিক।', null, 'ভুল আছে।'] }, 'than those of Darjeeling — এই নিয়ম।'),
        q('mcq', 3, 'spot.modifier', { prompt: { en: 'Study hard lest you ___ fail.', bn: 'শূন্যস্থান।' }, options: ['should', 'should not', 'will not'], answer: 0, whyWrong: [null, 'দ্বিগুণ না।', 'ভুল।'] }, 'lest … should — এই নিয়ম।'),
        q('fill', 1, 'spot.modifier', { prompt: { en: 'The team consists ___ eleven players.', bn: 'প্রিপোজিশন।' }, accept: ['of'] }, 'consist of — এই নিয়ম।'),
        q('fill', 2, 'spot.modifier', { prompt: { en: 'Hardly had I reached home ___ it started to rain.', bn: 'জোড়া সংযোজক।' }, accept: ['when', 'before'] }, 'hardly … when — এই নিয়ম।'),
        q('error', 2, 'spot.modifier', { prompt: TAP, segments: ['This medicine is', 'more better', 'than the old one.'], wrong: 1, fix: 'better' }, 'দ্বিগুণ তুলনা।'),
        q('error', 3, 'spot.modifier', { prompt: TAP, segments: ['He is not only', 'a good clerk', 'and also a fine singer.'], wrong: 2, fix: 'but also a fine singer.' }, 'not only … but also — এই নিয়ম।'),
        q('correct', 2, 'spot.modifier', { prompt: { en: 'I prefer tea than coffee.', bn: 'ঠিক করো।' }, accept: ['I prefer tea to coffee.'] }, 'prefer … to — এই নিয়ম।'),
        q('correct', 3, 'spot.modifier', { prompt: { en: 'The officer was angry on his assistant.', bn: 'ঠিক করো।' }, accept: ['The officer was angry with his assistant.'] }, 'angry with + ব্যক্তি।'),
        q('translate', 2, 'spot.modifier', { prompt: { bn: 'তিনি আমার চেয়ে সিনিয়র।' }, accept: ['He is senior to me.', 'She is senior to me.'] }, 'senior to — এই নিয়ম।'),
        q('mcq', 2, 'spot.modifier', { prompt: { bn: 'কোন অংশে ভুল? ভুল না থাকলে No error বাছো।', en: 'She has been ill / since / three days.' }, options: ['She has been ill', 'since', 'three days.', 'No error'], answer: 1, whyWrong: ['এখনো অসুস্থ, তাই has been ঠিক।', null, 'three days কতদিন ধরে, তা বোঝায়; ঠিক।', 'since-এ ভুল আছে, তাই No error নয়।'] }, 'কতদিন ধরে (three days) বোঝাতে for, কবে থেকে (Monday, 2015) বোঝাতে since: She has been ill for three days.'),
        q('mcq', 3, 'spot.modifier', { prompt: { bn: 'কোন অংশে ভুল? ভুল না থাকলে No error বাছো।', en: 'He worked hard / and finished the work / well before noon.' }, options: ['He worked hard', 'and finished the work', 'well before noon.', 'No error'], answer: 3, whyWrong: ['hard এখানে ক্রিয়াবিশেষণ = পরিশ্রম করে; hardly হলে মানে উল্টে যেত।', 'worked-এর সঙ্গে finished মিলেছে; ঠিক।', 'well before noon = দুপুরের অনেক আগেই; ঠিক।', null] }, 'worked hard মানে পরিশ্রম করল; hard দেখে hardly বসানোর দরকার নেই। বাকি অংশও ঠিক, তাই No error।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Sentence improvement and mixed drill', bn: 'বাক্য উন্নয়ন আর মিশ্র অনুশীলন' },
      minutes: 10,
      concepts: ['spot.improve'],
      learn: '"Sentence improvement" প্রশ্নে বাক্যের একটা অংশ মোটা হরফে বা দাগ দেওয়া থাকে, আর চারটে বিকল্প — শেষেরটা প্রায়ই "**No improvement**"। পদ্ধতি: **১) দাগ দেওয়া অংশটা বাদ দিয়ে বাক্যটা পড়ো** — কী চাই বুঝে নাও; **২) দাগের অংশে ক্রমানুযায়ী দেখো** (ক্রিয়া → বিশেষ্য/সর্বনাম → জোড়); **৩) প্রতিটা বিকল্প বসিয়ে পুরো বাক্য পড়ো**; **৪) সবচেয়ে সংক্ষিপ্ত, ঠিক, স্বাভাবিক বিকল্পটা নাও** — শুধু ব্যাকরণ ঠিক হলেই নয়, অর্থও যেন না বদলায়; **৫) মূল অংশ নির্ভুল হলে তবেই "No improvement"।** চেনা ছাঁচ: **would / will-এর ভুল কাল**, **if-বাক্যে would** (If I **were** you, not "If I would be"), **It is time + অতীত** (It is time we **left**), **one of the best + বহুবচন**।',
      why: 'Sentence improvement একই সঙ্গে ব্যাকরণ আর স্বাভাবিক ইংরেজির পরীক্ষা — অনেক সময় দুটো বিকল্পই ব্যাকরণে ঠিক, কিন্তু একটা দীর্ঘ বা অস্বাভাবিক। বিকল্প বসিয়ে পড়ার অভ্যাস না থাকলে এখানে ধাঁধায় পড়তে হয়; আর "No improvement"-এর ঠিক ব্যবহারই নেগেটিভ মার্কিং থেকে বাঁচায়।',
      concept: `**পাঁচ ধাপ**

| ধাপ | কাজ |
|---|---|
| ১ | দাগের অংশ বাদ দিয়ে বাক্য পড়ো — কী চাই? |
| ২ | দাগের অংশে ক্রম ধরে দেখো |
| ৩ | প্রতিটা বিকল্প বসিয়ে পুরো বাক্য পড়ো |
| ৪ | সংক্ষিপ্ত, ঠিক, অর্থ অপরিবর্তিত — সেটাই |
| ৫ | মূল নির্ভুল হলে তবেই No improvement |

**চেনা ছাঁচ**
| ছাঁচ | ভুল | ঠিক |
|---|---|---|
| কাল্পনিক if | If I would be you, I would accept. | If I **were** you, I would accept. |
| It is time | It is time we leave. | It is time we **left**. |
| one of the + সর্বোচ্চ | one of the best book | one of the best **books** |
| would rather | I would rather to walk. | I would rather **walk**. |
| বাড়তি শব্দ | He returned back home. | He **returned** home. |

**উদাহরণ প্রশ্ন**
| It is high time the government **takes** strict action. |
|---|
| (a) took ✓ (b) will take (c) has taken (d) No improvement |`,
      explain: `**"সংক্ষিপ্ত আর ঠিক":**
"He reached at the station" → বিকল্প: (a) reached the station (b) reached to the station (c) arrived to the station। (a) — সবচেয়ে সংক্ষিপ্ত আর ঠিক।

**অর্থ বদলানো চলবে না:**
"He **has hardly** any money" → "has no money" ব্যাকরণে ঠিক, কিন্তু অর্থ বদলে যায় (hardly any = প্রায় নেই)। এমন বিকল্প নয়।

**It is time + অতীত কাল:**
"It is (high) time we **left**" — রূপ অতীত, অর্থ বর্তমান (এখনই যাওয়া উচিত)। আরেকটা ঠিক রূপ: "It is time **for us to leave**"।

**"No improvement" কতবার?**
পরীক্ষায় কয়েকটা প্রশ্নে সত্যিই "No improvement" ঠিক উত্তর থাকে; তাই ভয়ে এড়িয়ে যেও না — পাঁচটা ধাপ পেরিয়ে তবেই বেছে নাও।

**মনে রাখার উপায়:** "বাদ দিয়ে পড়ো, ক্রমে দেখো, বসিয়ে পড়ো, ছোট-ঠিকটা নাও।"

**পরীক্ষার ফাঁদ:** "It is high time the government takes strict action" — takes বর্তমান কালে স্বাভাবিক শোনায়; কিন্তু "It is high time"-এর পরে অতীত রূপ — **took**।`,
      rules: [
        { formula: 'Read without the underlined part → check in order → test each option in the full sentence → shortest correct option, same meaning', note: 'পাঁচ ধাপ।' },
        { formula: 'If I were … · It is time + past · would rather + base verb · one of the best + plural', note: 'চেনা ছাঁচ।' },
      ],
      examples: [
        ex('আমি তুমি হলে প্রস্তাবটা নিতাম।', 'If I were you, I would accept the offer.', 'were — মনে রাখো।'),
        ex('এখনই আমাদের বেরোনো উচিত।', 'It is time we left.', 'It is time + past — মনে রাখো।'),
        ex('এটা আমার পড়া সেরা বইগুলোর একটা।', 'This is one of the best books I have read.', 'books — মনে রাখো।'),
        ex('আমি বরং হেঁটে যাব।', 'I would rather walk.', 'would rather — মনে রাখো।'),
        ex('তিনি বাড়ি ফিরলেন।', 'He returned home.', 'back লাগে না।'),
        ex('তিনি স্টেশনে পৌঁছোলেন।', 'He reached the station.', 'reach — প্রিপোজিশন নয়।'),
      ],
      translate: [
        { bn: 'এখনই আমাদের বেরোনো উচিত।', en: 'It is time we left.', literal: 'It is time we leave.', note: 'It is time + past — মনে রাখো।' },
        { bn: 'আমি তুমি হলে প্রস্তাবটা নিতাম।', en: 'If I were you, I would accept the offer.', literal: 'If I would be you, I would accept the offer.', note: 'were — মনে রাখো।' },
        { bn: 'আমি বরং হেঁটে যাব।', en: 'I would rather walk.' },
        { bn: 'এটা আমার পড়া সেরা বইগুলোর একটা।', en: 'This is one of the best books I have read.' },
      ],
      rightWrong: [
        { wrong: 'It is high time the government takes strict action.', right: 'It is high time the government took strict action.', why: 'It is time + past — মনে রাখো।' },
        { wrong: 'I would rather to stay at home.', right: 'I would rather stay at home.', why: 'would rather + base verb — মনে রাখো।' },
        { wrong: 'He reached at the station late.', right: 'He reached the station late.', why: 'reach — প্রিপোজিশন নয়।' },
      ],
      mistakes: [
        { title: 'বিকল্প না বসিয়ে বাছা', body: 'প্রতিটা বিকল্প পুরো বাক্যে বসিয়ে পড়ো — অংশ আলাদা দেখলে ঠিক মনে হয়, বাক্যে বসালে ভুল ধরা পড়ে।' },
        { title: 'অর্থ বদলানো বিকল্প', body: 'ব্যাকরণে ঠিক হলেও অর্থ বদলালে সেটা উত্তর নয়।' },
      ],
      realLife: 'নিজের লেখা সম্পাদনার সময়ও এই পদ্ধতি — সন্দেহের অংশটা দু-তিনভাবে লিখে পুরো বাক্যে বসিয়ে পড়ো; যেটা সবচেয়ে ছোট আর পরিষ্কার, সেটাই রাখো।',
      revision: [
        'দাগ বাদ দিয়ে পড়ো → ক্রমে দেখো → বিকল্প বসাও → ছোট-ঠিক-একই অর্থ।',
        'If I were; It is time + past; would rather + base verb — মনে রাখো।',
        'one of the best + বহুবচন।',
        'মূল নির্ভুল হলে তবেই No improvement।',
      ],
      items: [
        q('mcq', 1, 'spot.improve', { prompt: { en: 'If I would be you, I would accept the offer. (improve the first part)', bn: 'বাক্য উন্নয়ন।' }, options: ['If I were you', 'If I am you', 'If I had been you', 'No improvement'], answer: 0, whyWrong: [null, 'কাল্পনিক নয়।', 'অতীত কল্পনা — কাল মেলে না।', 'ভুল আছে।'] }, 'If I were — এই নিয়ম।'),
        q('mcq', 1, 'spot.improve', { prompt: { en: 'I would rather to walk than take a taxi. (improve "would rather to walk")', bn: 'বাক্য উন্নয়ন।' }, options: ['would rather walk', 'would rather walking', 'would rather walked', 'No improvement'], answer: 0, whyWrong: [null, 'ভুল।', 'ভুল।', 'to বাড়তি।'] }, 'would rather + base verb — এই নিয়ম।'),
        q('mcq', 2, 'spot.improve', { prompt: { en: 'It is high time the government takes strict action. (improve "takes")', bn: 'বাক্য উন্নয়ন।' }, options: ['took', 'will take', 'has taken', 'No improvement'], answer: 0, whyWrong: [null, 'ভুল।', 'ভুল।', 'ভুল আছে।'] }, 'It is time + past — এই নিয়ম।'),
        q('mcq', 2, 'spot.improve', { prompt: { en: 'He has hardly any money left. (improve "has hardly any")', bn: 'বাক্য উন্নয়ন।' }, options: ['has no', 'has hardly no', 'has not hardly any', 'No improvement'], answer: 3, whyWrong: ['অর্থ বদলায়।', 'দ্বিগুণ না।', 'দ্বিগুণ না।', null] }, 'No improvement — এই নিয়ম।'),
        q('mcq', 3, 'spot.improve', { prompt: { en: 'This is one of the finest bridge in the state. (improve "finest bridge")', bn: 'বাক্য উন্নয়ন।' }, options: ['finest bridges', 'fine bridge', 'most finest bridges', 'No improvement'], answer: 0, whyWrong: [null, 'সর্বোচ্চ লাগে।', 'দ্বিগুণ।', 'ভুল আছে।'] }, 'one of + বহুবচন।'),
        q('mcq', 3, 'spot.improve', { prompt: { bn: 'দুটো বিকল্পই ব্যাকরণে ঠিক। কোনটা বাছবে?' }, options: ['The shorter one that keeps the meaning', 'The longer one', 'Neither — always No improvement'], answer: 0, whyWrong: [null, 'দীর্ঘতা গুণ নয়।', 'যুক্তিহীন।'] }, 'সংক্ষিপ্ত আর একই অর্থ।'),
        q('fill', 1, 'spot.improve', { prompt: { en: 'It is time we ___ for the station. (leave)', bn: 'It is time + past — মনে রাখো।' }, accept: ['left'] }, 'left — এই নিয়ম।'),
        q('fill', 2, 'spot.improve', { prompt: { en: 'If I ___ rich, I would build a school in my village.', bn: 'কাল্পনিক।' }, accept: ['were'] }, 'were — এই নিয়ম।'),
        q('error', 2, 'spot.improve', { prompt: TAP, segments: ['After the meeting,', 'he returned back', 'to his office.'], wrong: 1, fix: 'he returned' }, 'দ্বিরুক্তি।'),
        q('error', 3, 'spot.improve', { prompt: TAP, segments: ['The train', 'reached at Howrah', 'an hour late.'], wrong: 1, fix: 'reached Howrah' }, 'reach — এই নিয়ম।'),
        q('order', 2, 'spot.improve', { prompt: { bn: 'বাক্য উন্নয়নের ধাপগুলো সাজাও।' }, answer: ['Read the sentence without the underlined part.', 'Check the part in the usual order.', 'Put each option into the sentence.', 'Choose the shortest correct option.'] }, 'পাঁচ ধাপ।'),
        q('correct', 3, 'spot.improve', { prompt: { en: 'It is time you go to bed.', bn: 'ঠিক করো।' }, accept: ['It is time you went to bed.', 'It is time for you to go to bed.'] }, 'It is time + past — এই নিয়ম।'),
        q('translate', 2, 'spot.improve', { prompt: { bn: 'আমি বরং হেঁটে যাব।' }, accept: ['I would rather walk.', 'I would rather go on foot.', 'I would prefer to walk.'] }, 'would rather — এই নিয়ম।'),
      ],
    }),
  ],
};
