'use strict';

/**
 * L1-08 Interjection. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: common interjections and the feeling each shows, punctuation (! or comma, capital after !, O vs Oh),
 * interjections in speech vs formal writing and in reported speech. Exclamatory sentences → L1-14; full
 * narration → L5.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-08-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-08',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'আবেগ প্রকাশের ছোট শব্দ — Alas, Hurrah, Wow, Ouch, Oops — কোনটা কোন অনুভূতি বোঝায়, এদের পরে বিস্ময়চিহ্ন না কমা, আর পরীক্ষার লেখায় বা উক্তি পরিবর্তনে এদের কী করতে হয়।',
    en: 'Common interjections and their feelings, punctuation, speech vs formal writing.',
  },
  prerequisites: ['L1-07'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Common interjections', bn: 'প্রচলিত interjection ও তাদের অনুভূতি' },
      minutes: 10,
      concepts: ['interj.common'],
      learn: 'আবেগসূচক অব্যয় (interjection) — হঠাৎ মনের ভাব প্রকাশের ছোট শব্দ: আনন্দ (**Hurrah!**), দুঃখ (**Alas!**), বিস্ময় (**Wow!**), ব্যথা (**Ouch!**), ভুল (**Oops!**)। বাক্যের অন্য অংশের সঙ্গে এদের ব্যাকরণগত সম্পর্ক নেই — বাদ দিলেও বাক্য ঠিক থাকে।',
      why: 'পরীক্ষায় সরাসরি প্রশ্ন আসে: "**Alas!** — কোন অনুভূতি বোঝায়?" বা "শূন্যস্থানে ঠিক interjection বসাও।" Spotting the part of speech-এও এরা থাকে। আর কথোপকথনে স্বাভাবিক শোনাতে **Oh, Well, Oops** খুব কাজের।',
      concept: `বাংলায় আমরা বলি: "**হায়!** সব শেষ।" "**বাহ্!** দারুণ।" "**উফ!** লাগল।" "**ইশ!** ভুল হয়ে গেল।" "**হুররে!** জিতেছি।"

ইংরেজিতে ঠিক একই কাজ:
- হায় → **Alas!**
- বাহ্ → **Wow! / Bravo!**
- উফ → **Ouch!**
- ইশ / যাহ্ → **Oops!**
- হুররে → **Hurrah! / Hurray!**`,
      explain: `**অনুভূতি অনুযায়ী:**

| অনুভূতি | interjection | উদাহরণ |
|---|---|---|
| আনন্দ | **Hurrah! / Hurray! / Yay!** | **Hurrah!** We have won the match. |
| দুঃখ, শোক | **Alas!** | **Alas!** He is no more. |
| বিস্ময়, মুগ্ধতা | **Wow! / Oh! / What!** | **Wow!** What a beautiful view! |
| প্রশংসা, বাহবা | **Bravo! / Well done!** | **Bravo!** You played well. |
| ব্যথা | **Ouch! / Ow!** | **Ouch!** I cut my finger. |
| ছোট ভুল | **Oops!** | **Oops!** I dropped the glass. |
| ঘৃণা, বিরক্তি | **Ugh! / Fie! / Pooh!** | **Ugh!** This milk smells bad. |
| ডাকা, মনোযোগ | **Hey! / Hello!** | **Hey!** Wait for me. |
| স্বস্তি | **Phew!** | **Phew!** The exam is over. |
| দ্বিধা, ভাবনা | **Well, / Hmm,** | **Well,** I am not sure. |
| চুপ করানো | **Hush! / Shh!** | **Hush!** The baby is sleeping. |

**পরীক্ষার প্রিয় তিনটে:** **Alas** (দুঃখ), **Hurrah** (আনন্দ), **Bravo** (প্রশংসা) — এগুলো গুলিয়ে ফেলো না।

**What, how — interjection হিসেবেও:** **What!** You failed? (বিস্ময়) — কিন্তু What is your name? — প্রশ্নবাচক।

**কৌশল:** পরের বাক্যটা পড়ো — খবরটা খুশির, দুঃখের, না ব্যথার? সেই অনুভূতির শব্দটা বাছো। Alas-এর পরে সাধারণত মৃত্যু, ক্ষতি বা হতাশার কথা থাকে; Hurrah-র পরে জয় বা সাফল্যের।

**অনুবাদের সময়:** বাংলার "হায় রে", "আহা" (দুঃখে) — Alas; "সাবাশ" — Bravo / Well done; "আঃ, বাঁচলাম" — Phew; "চুপ!" — Hush। শব্দে শব্দে না মিলিয়ে অনুভূতিটা মেলাও।`,
      rules: [
        { formula: 'Alas = sorrow · Hurrah = joy · Bravo = praise · Ouch = pain', note: 'Alas দুঃখ, Hurrah আনন্দ, Bravo প্রশংসা, Ouch ব্যথা।' },
        { formula: 'interjection + ! (strong feeling)', note: 'জোরালো অনুভূতিতে interjection-এর পরে বিস্ময়চিহ্ন।' },
      ],
      examples: [
        ex('হুররে! আমরা ম্যাচ জিতেছি।', 'Hurrah! We have won the match.', 'আনন্দ — Hurrah।'),
        ex('হায়! তিনি আর নেই।', 'Alas! He is no more.', 'দুঃখ — Alas।'),
        ex('বাহ্! কী সুন্দর দৃশ্য!', 'Wow! What a beautiful view!', 'মুগ্ধতা — Wow।'),
        ex('সাবাশ! তুমি দারুণ খেলেছ।', 'Bravo! You played very well.', 'প্রশংসা — Bravo।'),
        ex('উফ! আঙুল কেটে গেল।', 'Ouch! I have cut my finger.', 'ব্যথা — Ouch।'),
        ex('আঃ, বাঁচলাম! পরীক্ষা শেষ।', 'Phew! The exam is over.', 'স্বস্তি — Phew।'),
      ],
      translate: [
        { bn: 'ইশ! গ্লাসটা পড়ে গেল।', en: 'Oops! I dropped the glass.', note: 'ছোট ভুল — Oops।' },
        { bn: 'চুপ! বাচ্চাটা ঘুমোচ্ছে।', en: 'Hush! The baby is sleeping.', note: 'চুপ করানো — Hush।' },
        { bn: 'হায়! আমি সব টাকা হারিয়েছি।', en: 'Alas! I have lost all my money.' },
        { bn: 'এই! আমার জন্য দাঁড়াও।', en: 'Hey! Wait for me.' },
      ],
      rightWrong: [
        { wrong: 'Hurrah! Our grandfather died last night.', right: 'Alas! Our grandfather died last night.', why: 'মৃত্যু দুঃখের খবর — Alas।' },
        { wrong: 'Alas! We won the final.', right: 'Hurrah! We won the final.', why: 'জয় আনন্দের খবর — Hurrah।' },
        { wrong: 'Ouch! What a lovely garden!', right: 'Wow! What a lovely garden!', why: 'মুগ্ধতা — Wow; Ouch ব্যথার জন্য।' },
      ],
      mistakes: [
        { title: 'অনুভূতির সঙ্গে না মেলা', body: '**Alas** কখনো আনন্দে নয়, **Hurrah** কখনো দুঃখে নয়। বাক্যের খবরটা পড়ে তবেই interjection বাছো।' },
        { title: 'Bravo আর Wow গুলিয়ে ফেলা', body: '**Bravo** — কারও কাজের প্রশংসা (সাবাশ)। **Wow** — কোনো কিছু দেখে বা শুনে মুগ্ধ বা অবাক হওয়া। "Bravo! What a big building" অস্বাভাবিক — **Wow!**' },
      ],
      realLife: 'বন্ধুর রেজাল্ট শুনে: **"Wow! Congratulations!"** খেলার মাঠে: **"Bravo! Great shot!"** ভুল করে ফেললে: **"Oops! Sorry."** — এই ছোট শব্দগুলো কথাকে স্বাভাবিক করে।',
      revision: [
        'Alas — দুঃখ; Hurrah — আনন্দ; Bravo — প্রশংসা; Wow — মুগ্ধতা।',
        'Ouch — ব্যথা; Oops — ছোট ভুল; Phew — স্বস্তি; Hush — চুপ।',
        'interjection বাদ দিলেও বাক্য ঠিক থাকে।',
      ],
      items: [
        q('mcq', 1, 'interj.common', { prompt: { en: '___! He is dead.', bn: 'দুঃখের খবর — ঠিক interjection বাছো।' }, options: ['Hurrah', 'Alas', 'Bravo'], answer: 1, whyWrong: ['Hurrah আনন্দের।', null, 'Bravo প্রশংসার।'] }, 'দুঃখ — Alas।'),
        q('mcq', 1, 'interj.common', { prompt: { en: '___! We have won the cup.', bn: 'আনন্দের খবর — ঠিক interjection বাছো।' }, options: ['Alas', 'Ouch', 'Hurrah'], answer: 2, whyWrong: ['Alas দুঃখের।', 'Ouch ব্যথার।', null] }, 'আনন্দ — Hurrah।'),
        q('mcq', 1, 'interj.common', { prompt: { en: '___! I hurt my knee.', bn: 'ব্যথা — ঠিক interjection বাছো।' }, options: ['Ouch', 'Bravo', 'Wow'], answer: 0, whyWrong: [null, 'Bravo প্রশংসার।', 'Wow মুগ্ধতার।'] }, 'ব্যথা — Ouch।'),
        q('mcq', 2, 'interj.common', { prompt: { en: '___! You have done a great job.', bn: 'প্রশংসা — ঠিক interjection বাছো।' }, options: ['Alas', 'Bravo', 'Ugh'], answer: 1, whyWrong: ['Alas দুঃখের।', null, 'Ugh বিরক্তির।'] }, 'প্রশংসা — Bravo।'),
        q('mcq', 2, 'interj.common', { prompt: { bn: '"Phew!" কোন অনুভূতি বোঝায়?' }, options: ['রাগ', 'স্বস্তি', 'ভয়'], answer: 1, whyWrong: ['রাগ বোঝায় না।', null, 'ভয় বোঝায় না।'] }, 'Phew — স্বস্তি।'),
        q('mcq', 3, 'interj.common', { prompt: { en: 'Oh! I forgot my keys.', bn: 'এই বাক্যে interjection কোনটি?' }, options: ['Oh', 'forgot', 'keys'], answer: 0, whyWrong: [null, 'forgot ক্রিয়া।', 'keys বিশেষ্য।'] }, 'Oh — আবেগসূচক অব্যয়।'),
        q('mcq', 3, 'interj.common', { prompt: { bn: 'কোন বাক্যে "What" interjection?' }, options: ['What is your name?', 'What! You failed again?', 'I know what you want.'], answer: 1, whyWrong: ['এখানে প্রশ্নবাচক।', null, 'এখানে সম্বন্ধবাচক সর্বনামের কাজ।'] }, 'বিস্ময়ে একা What! — interjection।'),
        q('fill', 1, 'interj.common', { prompt: { en: '___! The baby is sleeping.', bn: '"চুপ! বাচ্চাটা ঘুমোচ্ছে।"' }, accept: ['Hush', 'Shh', 'Sh'], options: ['Hush', 'Hurrah'] }, 'চুপ করানো — Hush।'),
        q('fill', 2, 'interj.common', { prompt: { en: '___! I spilled the tea.', bn: '"ইশ! চা-টা পড়ে গেল।" — ছোট ভুল।' }, accept: ['Oops', 'Oh', 'Oh no'] }, 'ছোট ভুল — Oops।'),
        q('error', 2, 'interj.common', { prompt: TAP, segments: ['Hurrah!', 'Our dog', 'died yesterday.'], wrong: 0, fix: 'Alas!' }, 'মৃত্যু দুঃখের — Alas।'),
        q('error', 3, 'interj.common', { prompt: TAP, segments: ['Alas!', 'India won', 'the World Cup.'], wrong: 0, fix: 'Hurrah!' }, 'জয় আনন্দের — Hurrah।'),
        q('translate', 2, 'interj.common', { prompt: { bn: 'হায়! আমি সব টাকা হারিয়েছি।' }, accept: ['Alas! I have lost all my money.', 'Alas! I lost all my money.'] }, 'দুঃখ — Alas।'),
        q('translate', 3, 'interj.common', { prompt: { bn: 'বাহ্! কী সুন্দর দৃশ্য!' }, accept: ['Wow! What a beautiful view!', 'Wow! What a beautiful scene!', 'Wow! What a lovely view!', 'Oh! What a beautiful view!'] }, 'মুগ্ধতা — Wow।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Punctuation with interjections', bn: 'Interjection-এর সঙ্গে বিরামচিহ্ন' },
      minutes: 10,
      concepts: ['interj.punctuation'],
      learn: 'interjection-এর পরে দুই রকম চিহ্ন বসে: **জোরালো অনুভূতিতে বিস্ময়চিহ্ন (!)** — Wow! আর **হালকা অনুভূতিতে কমা (,)** — Oh, I see। বিস্ময়চিহ্নের পরে নতুন বাক্য **বড় হাতের অক্ষরে** শুরু হয়, কমার পরে ছোট হাতে চলে।',
      why: 'punctuation-এর প্রশ্নে (বিশেষত "Punctuate the sentence") interjection প্রায় থাকে। "**alas!** he is dead" — দুটো বড় হাতের অক্ষর বাদ পড়েছে। "**O** God" আর "**Oh!**" — বানান আর চিহ্নের তফাতও পরীক্ষায় আসে।',
      concept: `বাংলায়ও আমরা "হায়!" লিখি বিস্ময়চিহ্ন দিয়ে, আর "ও, বুঝেছি" লিখি কমা দিয়ে।

ইংরেজিতে নিয়ম একই:
- **Hurrah!** We won. — জোরালো, ! তারপর বড় হাতের We
- **Oh,** I didn't know that. — হালকা, কমা তারপর ছোট হাতের I-এর মতো সাধারণ শব্দ চলতে থাকে

আর ইংরেজিতে ডাক বা প্রার্থনায় **O** (h ছাড়া, সবসময় বড় হাতে): **O** God, help me.`,
      explain: `**দুই রকম চিহ্ন:**

| অনুভূতি | চিহ্ন | পরের শব্দ | উদাহরণ |
|---|---|---|---|
| জোরালো | **!** | বড় হাতে (নতুন বাক্য) | **Alas!** **H**e is no more. |
| হালকা | **,** | একই বাক্যে চলে | **Oh,** that's nice. **Well,** let me think. |
| পুরো বাক্যই বিস্ময় | শেষে **!** | — | **Oh, what a lovely day!** |

**O বনাম Oh:**

| শব্দ | কখন | উদাহরণ |
|---|---|---|
| **O** | ডাকা, প্রার্থনা (সম্বোধন) — পরে চিহ্ন নেই, সবসময় বড় হাতে | **O** God, save us. **O** Lord, forgive me. |
| **Oh** | বিস্ময়, দুঃখ, বোঝা — পরে ! বা , | **Oh!** I forgot. **Oh,** I see. |

**একটাই বিস্ময়চিহ্ন যথেষ্ট:** ✗ Wow!!! — আনুষ্ঠানিক লেখায় একটা।

**interjection-এর পরে পুরো বাক্য প্রশ্ন হলে:** **What!** Are you serious? — প্রথমটা !, দ্বিতীয়টা ?।

**কৌশল:** punctuate করার সময় প্রথমে interjection খোঁজো। জোরালো অনুভূতি হলে ! আর পরের শব্দ বড় হাতে; হালকা হলে কমা। তারপর বাক্যের শেষ চিহ্নটা ঠিক করো।

**অনুবাদের সময়:** বাংলায় যেখানে "হায়!", "বাহ্!" লেখো, ইংরেজিতেও ! বসাও। "ও, তাই নাকি?" — Oh, really? — এখানে কমা, কারণ অনুভূতি হালকা আর বাক্যটা একটানা।`,
      rules: [
        { formula: 'Strong: Interjection! + Capital · Mild: Interjection, + same sentence', note: 'জোরালো হলে ! আর পরে বড় হাত; হালকা হলে কমা।' },
        { formula: 'O (address / prayer, no mark) · Oh (feeling, ! or ,)', note: 'ডাক বা প্রার্থনায় O; অনুভূতিতে Oh।' },
      ],
      examples: [
        ex('হায়! তিনি আর নেই।', 'Alas! He is no more.', '! তারপর বড় হাতের He।'),
        ex('ও, বুঝেছি।', 'Oh, I see.', 'হালকা অনুভূতি — কমা।'),
        ex('আচ্ছা, একটু ভেবে দেখি।', 'Well, let me think.', 'দ্বিধা — কমা।'),
        ex('হে ভগবান, আমাদের রক্ষা করো।', 'O God, save us.', 'প্রার্থনা — O।'),
        ex('কী! তুমি আবার ফেল করেছ?', 'What! Have you failed again?', 'প্রথমে !, শেষে ?।'),
        ex('বাহ্, কী সুন্দর দিন!', 'Oh, what a lovely day!', 'পুরো বাক্য বিস্ময় — শেষে !।'),
      ],
      translate: [
        { bn: 'হুররে! আমরা পাশ করেছি।', en: 'Hurrah! We have passed.', note: '! তারপর বড় হাতের We।' },
        { bn: 'ও, তাই নাকি?', en: 'Oh, really?', note: 'হালকা — কমা।' },
        { bn: 'হে প্রভু, আমাকে ক্ষমা করো।', en: 'O Lord, forgive me.' },
        { bn: 'আচ্ছা, আমি নিশ্চিত নই।', en: 'Well, I am not sure.' },
      ],
      rightWrong: [
        { wrong: 'alas! he is no more.', right: 'Alas! He is no more.', why: 'বাক্যের শুরু আর ! পরের শব্দ — দুটোই বড় হাতে।' },
        { wrong: 'Oh God, save us.', right: 'O God, save us.', why: 'প্রার্থনা বা সম্বোধনে O।' },
        { wrong: 'Hurrah, we have won the cup.', right: 'Hurrah! We have won the cup.', why: 'জোরালো আনন্দ — বিস্ময়চিহ্ন।' },
      ],
      mistakes: [
        { title: 'বিস্ময়চিহ্নের পরে ছোট হাত', body: '**Wow! what a view** — ! দিয়ে বাক্য শেষ হয়েছে, তাই পরের শব্দ বড় হাতে: **Wow! What a view!**' },
        { title: 'O আর Oh গুলিয়ে ফেলা', body: 'ভগবান বা কাউকে ডাকতে **O** (চিহ্ন ছাড়া): O God। অবাক বা দুঃখ প্রকাশে **Oh** (! বা কমা সহ): Oh! I forgot।' },
      ],
      realLife: 'মেসেজে: **"Oh, I see. Thanks!"** শুভেচ্ছায়: **"Wow! Congratulations on your result!"** — চিহ্ন ঠিক থাকলে আবেগটা পাঠকের কাছে সঠিকভাবে পৌঁছায়।',
      revision: [
        'জোরালো অনুভূতি — ! তারপর বড় হাতের অক্ষর।',
        'হালকা অনুভূতি — কমা, বাক্য চলতে থাকে।',
        'প্রার্থনা বা ডাকে O (চিহ্ন ছাড়া); অনুভূতিতে Oh।',
        'আনুষ্ঠানিক লেখায় একটাই বিস্ময়চিহ্ন।',
      ],
      items: [
        q('mcq', 1, 'interj.punctuation', { prompt: { bn: 'কোনটি ঠিকভাবে লেখা?' }, options: ['alas! he is dead.', 'Alas! He is dead.', 'Alas, he is dead!!!'], answer: 1, whyWrong: ['শুরু আর ! পরের শব্দ বড় হাতে।', null, 'জোরালো দুঃখে Alas-এর পরে !, আর একটাই চিহ্ন।'] }, '! তারপর বড় হাত।'),
        q('mcq', 1, 'interj.punctuation', { prompt: { bn: '"ও, বুঝেছি।" — কোনটি ঠিক?' }, options: ['Oh, I see.', 'Oh! i see.', 'O, I see.'], answer: 0, whyWrong: [null, '! দিলে পরের শব্দ বড় হাতে, আর এটা হালকা অনুভূতি।', 'O প্রার্থনা বা ডাকের জন্য।'] }, 'হালকা — কমা।'),
        q('mcq', 2, 'interj.punctuation', { prompt: { bn: 'প্রার্থনায় কোনটি ঠিক?' }, options: ['Oh God, help me.', 'O God, help me.', 'O! God help me.'], answer: 1, whyWrong: ['প্রার্থনায় O।', null, 'O-এর পরে চিহ্ন নেই।'] }, 'প্রার্থনা — O।'),
        q('mcq', 2, 'interj.punctuation', { prompt: { bn: 'কোনটি ঠিকভাবে লেখা?' }, options: ['Hurrah! we won.', 'Hurrah! We won.', 'hurrah! We won.'], answer: 1, whyWrong: ['! পরের শব্দ বড় হাতে।', null, 'বাক্যের শুরু বড় হাতে।'] }, '! তারপর বড় হাত।'),
        q('mcq', 3, 'interj.punctuation', { prompt: { bn: 'কোনটি ঠিকভাবে লেখা?' }, options: ['What! Have you failed again?', 'What? have you failed again!', 'What, Have you failed again.'], answer: 0, whyWrong: [null, 'চিহ্ন উল্টো, আর have বড় হাতে হবে।', 'কমার পরে বড় হাত নয়, আর প্রশ্নে ?।'] }, 'বিস্ময়ে !, প্রশ্নে ?।'),
        q('mcq', 3, 'interj.punctuation', { prompt: { bn: 'কোন বাক্যে কমা ঠিক জায়গায়?' }, options: ['Well I, am not sure.', 'Well, I am not sure.', 'Well I am, not sure.'], answer: 1, whyWrong: ['কমা Well-এর পরে।', null, 'কমা Well-এর পরে।'] }, 'হালকা interjection-এর পরে কমা।'),
        q('mcq', 2, 'interj.punctuation', { prompt: { bn: 'আনুষ্ঠানিক লেখায় কোনটি ঠিক?' }, options: ['Wow!!! What a result!', 'Wow! What a result!', 'Wow. what a result.'], answer: 1, whyWrong: ['একটাই বিস্ময়চিহ্ন যথেষ্ট।', null, 'বিস্ময়ে ! আর পরে বড় হাত।'] }, 'একটা ! যথেষ্ট।'),
        q('error', 2, 'interj.punctuation', { prompt: TAP, segments: ['Oh God,', 'please help', 'my mother.'], wrong: 0, fix: 'O God,' }, 'প্রার্থনা — O।'),
        q('error', 3, 'interj.punctuation', { prompt: TAP, segments: ['Hurrah, we have', 'won the', 'final match!'], wrong: 0, fix: 'Hurrah! We have' }, 'জোরালো আনন্দ — ! আর বড় হাত।'),
        q('order', 1, 'interj.punctuation', { prompt: { bn: 'সাজাও: "হায়! তিনি আর নেই।"' }, answer: ['Alas!', 'He', 'is', 'no', 'more.'] }, '! তারপর বড় হাতের He।'),
        q('order', 2, 'interj.punctuation', { prompt: { bn: 'সাজাও: "আচ্ছা, একটু ভেবে দেখি।"' }, answer: ['Well,', 'let', 'me', 'think.'] }, 'কমা দিয়ে হালকা interjection।'),
        q('translate', 2, 'interj.punctuation', { prompt: { bn: 'হে প্রভু, আমাকে ক্ষমা করো।' }, accept: ['O Lord, forgive me.', 'O God, forgive me.', 'O Lord, please forgive me.'] }, 'প্রার্থনা — O।'),
        q('translate', 3, 'interj.punctuation', { prompt: { bn: 'হুররে! আমরা পাশ করেছি।' }, accept: ['Hurrah! We have passed.', 'Hurray! We have passed.', 'Hurrah! We passed.', 'Hurray! We passed.'] }, 'আনন্দ — Hurrah!।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Speech, formal writing and reported speech', bn: 'কথায়, আনুষ্ঠানিক লেখায় ও উক্তি পরিবর্তনে interjection' },
      minutes: 10,
      concepts: ['interj.speech_vs_formal'],
      learn: 'interjection কথায় আর গল্পের সংলাপে স্বাভাবিক, কিন্তু **আনুষ্ঠানিক লেখায়** (আবেদনপত্র, রিপোর্ট, রচনা) প্রায় বসে না। আর **উক্তি পরিবর্তনে** (direct → indirect) interjection বাদ যায়, তার অনুভূতিটা একটা ক্রিয়া বা ক্রিয়া-বিশেষণ দিয়ে বলা হয়: **Alas!** → exclaimed **with sorrow**।',
      why: 'আবেদনপত্রে "**Wow!** I got the call letter" লিখলে অপেশাদার দেখায়। আর Narration-এর প্রশ্নে "He said, \'**Hurrah!** We have won.\'" — indirect করতে জানতে হয় **exclaimed with joy that**। এটা WBCS-এর পুরোনো প্রশ্ন।',
      concept: `বাংলায়ও তাই: বন্ধুকে বলি "উফ! কী গরম!" — কিন্তু অফিসের চিঠিতে লিখি "এখানে অত্যধিক গরম পড়েছে।"

উক্তি পরিবর্তনেও বাংলায় "সে বলল, 'হায়! সব শেষ।'" → "সে **দুঃখের সঙ্গে** বলল যে সব শেষ।"

ইংরেজিতে ঠিক একই:
He said, "**Alas!** All is lost." → He **exclaimed with sorrow that** all was lost.`,
      explain: `**কোথায় চলে, কোথায় নয়:**

| জায়গা | interjection | উদাহরণ |
|---|---|---|
| কথোপকথন, মেসেজ | ✓ স্বাভাবিক | **Oh,** thanks! **Wow,** great news! |
| গল্প, সংলাপ | ✓ চরিত্রের মুখে | "**Alas!**" cried the old man. |
| আবেদনপত্র, অফিসের চিঠি | ✗ এড়াও | "I am **delighted** to inform …" (✗ Hurrah!) |
| রচনা, রিপোর্ট, প্রতিবেদন | ✗ এড়াও | "**Unfortunately**, the bridge collapsed." (✗ Alas!) |

**আনুষ্ঠানিক বিকল্প:**
- Alas! → **Unfortunately / Sadly**
- Hurrah! → **Fortunately / I am happy to say**
- Wow! → **Remarkably / It is amazing that**
- Oops! → **By mistake / I regret the error**

**উক্তি পরিবর্তনে (Narration):**

| direct | indirect |
|---|---|
| "**Hurrah!** We won." | exclaimed **with joy** that they had won |
| "**Alas!** He is dead." | exclaimed **with sorrow** that he was dead |
| "**Bravo!** Well played." | **applauded** him, saying that he had played well |
| "**Oh!** I am hurt." | exclaimed **with pain** that he was hurt |
| "**Wow!** What a view!" | exclaimed **with wonder** that it was a wonderful view |

interjection আর বিস্ময়চিহ্ন দুটোই বাদ যায়; বাক্য শেষ হয় full stop দিয়ে। (পুরো নিয়ম L5-এ।)

**কৌশল:** লেখার আগে ভাবো — পাঠক কে? বন্ধু হলে Oh, Wow চলবে; অফিস বা পরীক্ষক হলে অনুভূতিটা পুরো শব্দে লেখো।

**অনুবাদের সময়:** আবেদনপত্রে "দুঃখের বিষয়" — Unfortunately; "আনন্দের সঙ্গে জানাচ্ছি" — I am pleased to inform। রচনায় হায়, বাহ্ জাতীয় শব্দ সরাসরি অনুবাদ কোরো না, অনুভূতিটা বাক্যে মিশিয়ে দাও।`,
      rules: [
        { formula: 'formal writing: Alas → Unfortunately · Hurrah → Fortunately', note: 'আনুষ্ঠানিক লেখায় interjection-এর বদলে পুরো শব্দ।' },
        { formula: 'narration: Hurrah! → exclaimed with joy that · Alas! → exclaimed with sorrow that', note: 'উক্তি পরিবর্তনে interjection বাদ, অনুভূতি with joy / with sorrow দিয়ে।' },
      ],
      examples: [
        ex('দুঃখের বিষয়, সেতুটা ভেঙে পড়েছে।', 'Unfortunately, the bridge has collapsed.', 'রিপোর্টে Alas নয় — Unfortunately।'),
        ex('আনন্দের সঙ্গে জানাচ্ছি যে আমি পাশ করেছি।', 'I am pleased to inform you that I have passed.', 'চিঠিতে Hurrah নয়।'),
        ex('সে আনন্দে বলে উঠল যে তারা জিতেছে।', 'He exclaimed with joy that they had won.', 'Hurrah! → with joy — উক্তি পরিবর্তনের নিয়ম।'),
        ex('বৃদ্ধ দুঃখের সঙ্গে বললেন যে তাঁর ছেলে মারা গেছে।', 'The old man exclaimed with sorrow that his son was dead.', 'Alas! → with sorrow — উক্তি পরিবর্তনের নিয়ম।'),
        ex('শিক্ষক তাকে বাহবা দিয়ে বললেন যে সে ভালো খেলেছে।', 'The teacher applauded him, saying that he had played well.', 'Bravo! → applauded — উক্তি পরিবর্তনের নিয়ম।'),
        ex('"হায়!" বৃদ্ধটি কেঁদে উঠলেন।', '"Alas!" cried the old man.', 'গল্পের সংলাপে চলে।'),
      ],
      translate: [
        { bn: 'দুর্ভাগ্যবশত, ট্রেনটা বাতিল হয়েছে।', en: 'Unfortunately, the train has been cancelled.', note: 'আনুষ্ঠানিক — Unfortunately।' },
        { bn: 'সৌভাগ্যবশত, কেউ আহত হয়নি।', en: 'Fortunately, nobody was injured.', note: 'আনুষ্ঠানিক — Fortunately।' },
        { bn: 'সে আনন্দে বলে উঠল যে সে চাকরি পেয়েছে।', en: 'She exclaimed with joy that she had got the job.' },
        { bn: 'সে দুঃখের সঙ্গে বলল যে সে সব হারিয়েছে।', en: 'He exclaimed with sorrow that he had lost everything.' },
      ],
      rightWrong: [
        { wrong: 'Sir, hurrah! I have been selected for the post.', right: 'Sir, I am happy to inform you that I have been selected for the post.', why: 'আবেদনপত্রে interjection নয় — পুরো বাক্যে আনন্দ।' },
        { wrong: 'He exclaimed with joy that alas! he had lost.', right: 'He exclaimed with sorrow that he had lost.', why: 'indirect-এ interjection বাদ, আর হারা দুঃখের — with sorrow।' },
        { wrong: 'Alas! Prices are rising in the market this year.', right: 'Unfortunately, prices are rising in the market this year.', why: 'প্রতিবেদনে Alas নয় — Unfortunately।' },
      ],
      mistakes: [
        { title: 'আনুষ্ঠানিক লেখায় Wow, Oops', body: 'আবেদনপত্র, রচনা বা রিপোর্টে **Wow, Oops, Hurrah** অপেশাদার দেখায়। বদলে লেখো: **Remarkably, By mistake, I am pleased to say**।' },
        { title: 'indirect-এ interjection রেখে দেওয়া', body: 'উক্তি পরিবর্তনে interjection আর বিস্ময়চিহ্ন দুটোই যায়। **He said that alas! he was ruined** — ভুল। **He exclaimed with sorrow that he was ruined.**' },
      ],
      realLife: 'অফিসের মেইলে: **"Unfortunately, the meeting has been postponed."** (Alas নয়)। আবেদনে: **"I am delighted to accept the offer."** (Hurrah নয়)। পরীক্ষার Narration-এ: **"exclaimed with joy / sorrow that …"**।',
      revision: [
        'কথায় ও সংলাপে interjection চলে; আনুষ্ঠানিক লেখায় এড়াও।',
        'Alas → Unfortunately; Hurrah → Fortunately / I am pleased — উক্তি পরিবর্তনের নিয়ম।',
        'Narration: Hurrah! → exclaimed with joy that; Alas! → exclaimed with sorrow that — উক্তি পরিবর্তনের নিয়ম।',
        'indirect-এ interjection আর বিস্ময়চিহ্ন দুটোই বাদ।',
      ],
      items: [
        q('mcq', 1, 'interj.speech_vs_formal', { prompt: { bn: 'অফিসের রিপোর্টে কোনটি ঠিক?' }, options: ['Alas! The project failed.', 'Unfortunately, the project failed.', 'Oops! The project failed.'], answer: 1, whyWrong: ['রিপোর্টে Alas নয়।', null, 'রিপোর্টে Oops নয়।'] }, 'আনুষ্ঠানিক — Unfortunately।'),
        q('mcq', 1, 'interj.speech_vs_formal', { prompt: { bn: 'আবেদনপত্রে কোনটি ঠিক?' }, options: ['Wow! I got the call letter.', 'I am pleased to inform you that I have received the call letter.', 'Hurrah! Call letter received.'], answer: 1, whyWrong: ['আবেদনে Wow নয়।', null, 'আবেদনে Hurrah নয়।'] }, 'আনুষ্ঠানিক ভাষায় পুরো বাক্য।'),
        q('mcq', 2, 'interj.speech_vs_formal', { prompt: { en: 'He said, "Hurrah! We have won."', bn: 'Indirect speech কোনটি?' }, options: ['He exclaimed with sorrow that they had won.', 'He exclaimed with joy that they had won.', 'He said that hurrah they had won.'], answer: 1, whyWrong: ['জয় আনন্দের — with joy।', null, 'interjection বাদ যায়।'] }, 'Hurrah! → exclaimed with joy that — উক্তি পরিবর্তনের নিয়ম।'),
        q('mcq', 2, 'interj.speech_vs_formal', { prompt: { en: 'She said, "Alas! My cat is dead."', bn: 'Indirect speech কোনটি?' }, options: ['She exclaimed with sorrow that her cat was dead.', 'She exclaimed with joy that her cat was dead.', 'She said alas that her cat is dead.'], answer: 0, whyWrong: [null, 'মৃত্যু দুঃখের — with sorrow।', 'interjection বাদ, আর কাল বদলায়।'] }, 'Alas! → exclaimed with sorrow that — উক্তি পরিবর্তনের নিয়ম।'),
        q('mcq', 3, 'interj.speech_vs_formal', { prompt: { en: 'The coach said, "Bravo! You played well."', bn: 'Indirect speech কোনটি সবচেয়ে ভালো?' }, options: ['The coach applauded him, saying that he had played well.', 'The coach said bravo that he played well.', 'The coach exclaimed with sorrow that he had played well.'], answer: 0, whyWrong: [null, 'interjection বাদ যায়।', 'প্রশংসা দুঃখের নয়।'] }, 'Bravo! → applauded — উক্তি পরিবর্তনের নিয়ম।'),
        q('mcq', 3, 'interj.speech_vs_formal', { prompt: { bn: 'কোথায় interjection সবচেয়ে স্বাভাবিক?' }, options: ['সরকারি নোটিসে', 'বন্ধুকে পাঠানো মেসেজে', 'চাকরির আবেদনপত্রে'], answer: 1, whyWrong: ['নোটিস আনুষ্ঠানিক।', null, 'আবেদন আনুষ্ঠানিক।'] }, 'অনানুষ্ঠানিক কথায় interjection চলে।'),
        q('fill', 1, 'interj.speech_vs_formal', { prompt: { en: '___, the train has been cancelled.', bn: 'আনুষ্ঠানিক: "দুর্ভাগ্যবশত, ট্রেনটা বাতিল হয়েছে।"' }, accept: ['Unfortunately', 'Sadly'] }, 'আনুষ্ঠানিক — Unfortunately।'),
        q('fill', 2, 'interj.speech_vs_formal', { prompt: { en: 'He exclaimed with ___ that they had won.', bn: 'Hurrah!-এর indirect রূপ।' }, accept: ['joy', 'delight'] }, 'Hurrah → with joy — উক্তি পরিবর্তনের নিয়ম।'),
        q('error', 2, 'interj.speech_vs_formal', { prompt: TAP, segments: ['She exclaimed', 'with joy that', 'her father had died.'], wrong: 1, fix: 'with sorrow that' }, 'মৃত্যু দুঃখের — with sorrow।'),
        q('error', 3, 'interj.speech_vs_formal', { prompt: TAP, segments: ['He said that', 'alas he', 'had lost his job.'], wrong: 1, fix: 'he' }, 'indirect-এ interjection বাদ।'),
        q('correct', 2, 'interj.speech_vs_formal', { prompt: { en: 'Alas! Prices are rising this year.', bn: 'রিপোর্টের উপযোগী করে লেখো।' }, accept: ['Unfortunately, prices are rising this year.', 'Sadly, prices are rising this year.'] }, 'আনুষ্ঠানিক — Unfortunately।'),
        q('translate', 2, 'interj.speech_vs_formal', { prompt: { bn: 'সৌভাগ্যবশত, কেউ আহত হয়নি।' }, accept: ['Fortunately, nobody was injured.', 'Fortunately, no one was injured.', 'Fortunately, nobody was hurt.', 'Fortunately, no one was hurt.', 'Luckily, nobody was injured.', 'Luckily, no one was injured.'] }, 'আনুষ্ঠানিক — Fortunately।'),
        q('translate', 3, 'interj.speech_vs_formal', { prompt: { bn: 'সে আনন্দে বলে উঠল যে সে চাকরি পেয়েছে।' }, accept: ['She exclaimed with joy that she had got the job.', 'He exclaimed with joy that he had got the job.', 'She exclaimed joyfully that she had got the job.', 'He exclaimed joyfully that he had got the job.'] }, 'exclaimed with joy that — উক্তি পরিবর্তনের নিয়ম।'),
      ],
    }),
  ],
};
