'use strict';

/**
 * L0-01 English Alphabet and Sounds. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the 26 letters, capital and small letters, letter names vs sounds, sounds Bengali speakers mix up, silent
 * letters. Vowels and consonants in detail → L0-02; a / an by sound → L0-08.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L0-01-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L0-01',
  level: 0,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'ইংরেজির ২৬টি অক্ষর, বড় ও ছোট হাতের অক্ষর কখন লিখতে হয়, অক্ষরের নাম আর তার আওয়াজের তফাত, বাঙালিরা যে আওয়াজগুলো গুলিয়ে ফেলে, আর যে অক্ষর লেখা হয় কিন্তু উচ্চারণ হয় না।',
    en: 'The 26 letters, capital and small letters, letter names vs sounds, sounds Bengali speakers mix up, and silent letters.',
  },
  prerequisites: [],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'The 26 letters', bn: 'ইংরেজির ২৬টি অক্ষর' },
      minutes: 10,
      concepts: ['alphabet.letters'],
      learn: 'এই পাঠে আমরা ইংরেজি বর্ণমালার **২৬টি অক্ষর** (letters) ক্রম অনুযায়ী চিনব। দেখব অক্ষরগুলো কোন ক্রমে আসে, অভিধানে শব্দ কীভাবে সাজানো থাকে, আর কোন অক্ষরের পরে কোনটা আসে তা দ্রুত বলার কৌশল।',
      why: 'ইংরেজি পড়া আর লেখার একদম প্রথম ধাপ অক্ষর চেনা। অভিধানে শব্দ খুঁজতে, নামের তালিকা সাজাতে, ফর্মে বানান করে নাম বলতে (spelling) — সব জায়গায় অক্ষরের ক্রম লাগে। পরীক্ষাতেও "alphabetical order"-এ শব্দ সাজানোর প্রশ্ন আসে। তাই গোড়াটা পাকা করা দরকার।',
      concept: `বাংলায় যেমন **অ আ ই ঈ … ক খ গ ঘ** — একটা নির্দিষ্ট ক্রম আছে, ইংরেজিতেও তেমনি **A থেকে Z** পর্যন্ত ২৬টি অক্ষরের একটা নির্দিষ্ট ক্রম আছে।

বাংলার মতো আলাদা স্বরবর্ণ আর ব্যঞ্জনবর্ণের দুটো তালিকা নেই — সব অক্ষর একটাই লাইনে। এর মধ্যে পাঁচটি অক্ষর **a, e, i, o, u** স্বরবর্ণের (vowel) কাজ করে; বাকিগুলো ব্যঞ্জনবর্ণ (consonant)। এদের কথা বিস্তারিত পরের অধ্যায়ে (L0-02)।`,
      explain: `**ইংরেজি বর্ণমালা (alphabet) = ২৬টি অক্ষর, এই ক্রমে:**

A B C D E F G H I J K L M N O P Q R S T U V W X Y Z

মনে রাখার সহজ উপায় — পাঁচটা ছোট দলে ভাগ করে বলো:

| দল | অক্ষর |
|---|---|
| ১ | A B C D E F G |
| ২ | H I J K L M N O P |
| ৩ | Q R S T U V |
| ৪ | W X Y Z |

**Alphabetical order (বর্ণানুক্রম):** শব্দগুলো তাদের প্রথম অক্ষরের ক্রমে সাজানো। যেমন apple, ball, cat — a-র পরে b, b-র পরে c।

প্রথম অক্ষর এক হলে **দ্বিতীয় অক্ষর** দেখো: **ba**t, **be**d, **bo**x — a, e, o ক্রমে। দ্বিতীয়টাও এক হলে তৃতীয়টা দেখো। অভিধানে ঠিক এভাবেই শব্দ সাজানো থাকে।

নাম বানান করে বলার সময়ও অক্ষরের নাম বলতে হয়: R-I-T-A, "আর-আই-টি-এ"।`,
      rules: [
        { formula: 'A → Z: 26 letters', note: 'ইংরেজি বর্ণমালায় ২৬টি অক্ষর, একটাই নির্দিষ্ট ক্রমে।' },
        { formula: 'Alphabetical order: 1st letter → 2nd letter → 3rd letter', note: 'প্রথম অক্ষর এক হলে দ্বিতীয়টা দেখে, তা-ও এক হলে তৃতীয়টা দেখে সাজাও।' },
      ],
      examples: [
        ex('আপেল, বল, বিড়াল — বর্ণানুক্রমে', 'apple, ball, cat', 'a, b, c — প্রথম অক্ষর দেখে সাজানো।'),
        ex('বাদুড়, বিছানা, বাক্স — বর্ণানুক্রমে', 'bat, bed, box', 'তিনটিই b দিয়ে শুরু, তাই দ্বিতীয় অক্ষর a, e, o দেখে সাজানো।'),
        ex('আমার নামের বানান: আর-আই-টি-এ', 'My name is spelt R-I-T-A.'),
        ex('বর্ণমালায় ২৬টি অক্ষর আছে।', 'There are 26 letters in the alphabet.'),
        ex('B অক্ষর আসে A আর C-এর মাঝে।', 'The letter B comes between A and C.'),
        ex('Z ইংরেজি বর্ণমালার শেষ অক্ষর।', 'Z is the last letter of the English alphabet.'),
      ],
      translate: [
        { bn: 'ইংরেজিতে ২৬টি অক্ষর আছে।', en: 'There are 26 letters in English.', note: '"আছে" বোঝাতে There are।' },
        { bn: 'A প্রথম অক্ষর।', en: 'A is the first letter.' },
        { bn: 'তোমার নামের বানান বলো।', en: 'Spell your name.', note: 'বানান করে বলা = spell।' },
        { bn: 'শব্দগুলো বর্ণানুক্রমে সাজাও।', en: 'Put the words in alphabetical order.' },
      ],
      rightWrong: [
        { wrong: 'cat, apple, ball', right: 'apple, ball, cat', why: 'বর্ণানুক্রমে a আগে, তারপর b, তারপর c।' },
        { wrong: 'box, bed, bat', right: 'bat, bed, box', why: 'প্রথম অক্ষর এক (b), তাই দ্বিতীয় অক্ষর a, e, o ক্রমে সাজাতে হবে।' },
        { wrong: 'There are 24 letters in English.', right: 'There are 26 letters in English.', why: 'ইংরেজি বর্ণমালায় ২৬টি অক্ষর।' },
      ],
      mistakes: [
        { title: 'শুধু প্রথম অক্ষর দেখে সাজানো', body: 'প্রথম অক্ষর এক হলে থেমে যেও না — দ্বিতীয়, তৃতীয় অক্ষর দেখে সাজাও: **sun, sit, sea** নয়, **sea, sit, sun**।' },
        { title: 'অক্ষরের নাম গুলিয়ে ফেলা', body: 'বানান বলার সময় অনেকে **G (জি)** আর **J (জে)**, বা **E (ই)** আর **I (আই)** গুলিয়ে ফেলে। নাম বানান করার আগে এগুলো আলাদা করে অনুশীলন করো।' },
      ],
      realLife: 'ব্যাংক, পোস্ট অফিস বা ফোনে কেউ জিজ্ঞেস করতে পারে: **"Can you spell your name, please?"** — তখন অক্ষর ধরে ধরে বলবে: **"S-O-U-M-I-K."** অভিধান বা ফোনের contact list-এও নাম থাকে বর্ণানুক্রমে।',
      revision: [
        'ইংরেজি বর্ণমালায় ২৬টি অক্ষর, A থেকে Z।',
        'Alphabetical order-এ আগে প্রথম অক্ষর, এক হলে দ্বিতীয় অক্ষর দেখে সাজাতে হয়।',
        'a, e, i, o, u — এই পাঁচটি অক্ষর স্বরবর্ণের (vowel) কাজ করে।',
      ],
      items: [
        q('mcq', 1, 'alphabet.letters', { prompt: { bn: 'ইংরেজি বর্ণমালায় কতগুলো অক্ষর আছে?' }, options: ['24', '26', '28'], answer: 1, whyWrong: ['২৪টি নয় — দুটি কম বলা হয়েছে।', null, '২৮টি নয় — ইংরেজিতে A থেকে Z মোট ২৬টি।'] }, 'ইংরেজি বর্ণমালা শুরু হয় A দিয়ে আর শেষ হয় Z-এ, সব মিলিয়ে **26**টি অক্ষর। যেমন: M হলো 13 নম্বর অক্ষর, ঠিক মাঝামাঝি।'),
        q('mcq', 1, 'alphabet.letters', { prompt: { bn: 'F-এর ঠিক পরে কোন অক্ষর আসে?' }, options: ['E', 'G', 'H'], answer: 1, whyWrong: ['E আসে F-এর আগে।', null, 'H আসে G-এর পরে।'] }, 'বর্ণমালার ক্রমটা E, F, **G**, H, তাই F-এর ঠিক পরেই G বসে। যেমন: J-এর ঠিক পরে আসে K।'),
        q('mcq', 1, 'alphabet.letters', { prompt: { bn: 'কোনটি ইংরেজি বর্ণমালার শেষ অক্ষর?' }, options: ['X', 'Y', 'Z'], answer: 2, whyWrong: ['X শেষের দিকে, কিন্তু শেষ নয়।', 'Y-এর পরেও একটি অক্ষর আছে।', null] }, 'শেষ চারটি অক্ষর W, X, Y, Z — শেষটি Z।'),
        q('mcq', 2, 'alphabet.letters', { prompt: { bn: 'কোন তালিকাটি বর্ণানুক্রমে (alphabetical order) সাজানো?' }, options: ['dog, cat, egg', 'cat, dog, egg', 'egg, dog, cat'], answer: 1, whyWrong: ['d আগে এসেছে c-এর আগে — ভুল।', null, 'এটা উল্টো ক্রম।'] }, 'প্রতিটি শব্দের প্রথম অক্ষর দেখো: **c, d, e** বর্ণমালায় পরপর আসে, তাই cat, dog, egg ঠিক ক্রম। যেমন: hat, ink, jug।'),
        q('mcq', 3, 'alphabet.letters', { prompt: { bn: 'অভিধানে কোন শব্দটি সবার আগে পাবে?' }, options: ['sit', 'sea', 'sun'], answer: 1, whyWrong: ['sit-এর দ্বিতীয় অক্ষর i, যা e-র পরে আসে।', null, 'sun-এর দ্বিতীয় অক্ষর u — সবার শেষে।'] }, 'তিনটিই s দিয়ে শুরু; দ্বিতীয় অক্ষর e, i, u — তাই sea আগে।'),
        q('fill', 1, 'alphabet.letters', { prompt: { en: 'A, B, C, ___, E', bn: 'ফাঁকা জায়গার অক্ষরটি লেখো।' }, accept: ['D'], options: ['D', 'F', 'B'] }, 'ফাঁকার আগে C আর পরে E আছে; বর্ণমালায় এই দুটোর মাঝের অক্ষর **D**। যেমন: F, G, H।'),
        q('fill', 2, 'alphabet.letters', { prompt: { en: 'P, Q, ___, S, T', bn: 'ফাঁকা জায়গার অক্ষরটি লেখো।' }, accept: ['R'] }, 'ফাঁকার আগে Q আর পরে S আছে, তাই মাঝখানে বসবে **R**। যেমন: U, V, W।'),
        q('order', 1, 'alphabet.letters', { prompt: { bn: 'বর্ণানুক্রমে সাজাও।' }, answer: ['apple', 'ball', 'cat'] }, 'প্রথম অক্ষর a, b, c পরপর আসে, তাই **apple, ball, cat**। যেমন: fan (পাখা), goat (ছাগল), hen (মুরগি)।'),
        q('order', 2, 'alphabet.letters', { prompt: { bn: 'বর্ণানুক্রমে সাজাও (প্রথম অক্ষর একই!)।' }, answer: ['bat', 'bed', 'box'] }, 'প্রথম অক্ষর b; দ্বিতীয় অক্ষর a, e, o ক্রমে।'),
        q('order', 3, 'alphabet.letters', { prompt: { bn: 'বর্ণানুক্রমে সাজাও।' }, answer: ['map', 'mat', 'milk', 'moon'] }, 'map আর mat-এর প্রথম দুই অক্ষর এক (ma) — তৃতীয় অক্ষর p আগে, t পরে। তারপর mi, তারপর mo।'),
        q('error', 2, 'alphabet.letters', { prompt: { bn: 'বর্ণানুক্রমের ভুল জায়গাটি বেছে নাও।' }, segments: ['A, B, C,', 'E, D,', 'F, G'], wrong: 1, fix: 'D, E,' }, 'বর্ণমালায় D আগে আসে, তারপর E, তাই "E, D" উল্টো হয়ে গেছে; ঠিক ক্রম **D, E**। যেমন: K, L, M।'),
        q('translate', 2, 'alphabet.letters', { prompt: { bn: 'ইংরেজিতে ২৬টি অক্ষর আছে।' }, accept: ['There are 26 letters in English.', 'There are twenty-six letters in English.', 'English has 26 letters.', 'There are 26 letters in the English alphabet.', 'The English alphabet has 26 letters.'] }, '"আছে" বোঝাতে There are …; অথবা English has 26 letters।'),
        q('build', 3, 'alphabet.letters', { prompt: { bn: 'এই শব্দগুলো দিয়ে বাক্য লেখো: comes / B / A / after' }, accept: ['B comes after A.'] }, 'যার কথা বলছি সেই B আগে, তারপর কাজ **comes**, শেষে after A (A-র পরে)। যেমন: C comes before D. (C আসে D-এর আগে।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Capital and small letters', bn: 'বড় হাতের ও ছোট হাতের অক্ষর' },
      minutes: 12,
      concepts: ['alphabet.capital_small'],
      learn: 'প্রতিটি ইংরেজি অক্ষরের দুটো রূপ — **বড় হাতের (capital)** আর **ছোট হাতের (small)**। এই পাঠে শিখব কোন জায়গায় বড় হাতের অক্ষর লিখতেই হয়, আর কোন অক্ষরগুলো দেখতে প্রায় এক বলে গুলিয়ে যায়।',
      why: 'বাংলায় বড়-ছোট অক্ষর নেই, তাই আমরা প্রায়ই ভুল জায়গায় ছোট হাতের অক্ষর লিখে ফেলি। পরীক্ষার খাতায়, চিঠিতে, ফর্মে নাম বা জায়গার নাম ছোট হাতে লিখলে সেটা ভুল ধরা হয়। error spotting-এও capital letter-এর প্রশ্ন আসে।',
      concept: `বাংলায় "কলকাতা" লিখলে কোনো বড়-ছোট নেই। কিন্তু ইংরেজিতে **Kolkata** — প্রথম অক্ষর বড় হাতের।

প্রতিটি অক্ষরের জোড়া: **A a, B b, C c … Z z**। লেখার সময় বেশিরভাগই ছোট হাতের অক্ষর; বড় হাতের অক্ষর শুধু নির্দিষ্ট কিছু জায়গায়।`,
      explain: `**বড় হাতের অক্ষর (capital letter) বসবে:**

1. **বাক্যের শুরুতে:** **T**he sun rises in the east.
2. **"I" (আমি)** — সবসময়: Rina and **I** are friends.
3. **মানুষের নাম:** **R**ahul, **M**ou **D**as
4. **জায়গার নাম:** **K**olkata, **I**ndia, **W**est **B**engal
5. **বারের আর মাসের নাম:** **M**onday, **J**anuary
6. **ভাষা আর জাতির নাম:** **B**engali, **E**nglish, **I**ndian
7. **উৎসব আর বিশেষ দিন:** **D**urga **P**uja, **I**ndependence **D**ay

**গুলিয়ে যাওয়া অক্ষর (ছোট হাতের):**

| অক্ষর | মনে রাখো |
|---|---|
| **b** আর **d** | b-র পেট ডান দিকে, d-র পেট বাঁ দিকে |
| **p** আর **q** | p-র পেট ডানে, q-র পেট বাঁয়ে |
| **m** আর **n** | m-এ দুটো কুঁজ, n-এ একটা |

বাক্যের মাঝখানে সাধারণ শব্দ (book, river, city) ছোট হাতের অক্ষরে লেখা হয়।`,
      rules: [
        { formula: 'Capital: sentence start · I · names · places · days · months · languages', note: 'এই জায়গাগুলোতে প্রথম অক্ষর বড় হাতের।' },
        { formula: 'small: ordinary words inside a sentence', note: 'বাক্যের মাঝখানে সাধারণ শব্দ ছোট হাতের অক্ষরে।' },
      ],
      examples: [
        ex('আমি কলকাতায় থাকি।', 'I live in Kolkata.', 'I আর Kolkata — দুটোই বড় হাতের অক্ষরে শুরু।'),
        ex('রাহুল আর আমি বন্ধু।', 'Rahul and I are friends.', 'বাক্যের মাঝখানেও I বড় হাতের।'),
        ex('আজ সোমবার।', 'Today is Monday.', 'বারের নাম বড় হাতের অক্ষরে।'),
        ex('আমার জন্মদিন জানুয়ারিতে।', 'My birthday is in January.', 'মাসের নাম বড় হাতের অক্ষরে।'),
        ex('আমরা বাংলা বলি।', 'We speak Bengali.', 'ভাষার নাম বড় হাতের অক্ষরে।'),
        ex('গঙ্গা একটি বড় নদী।', 'The Ganga is a big river.', 'নদীর নাম (Ganga) বড় হাতের, কিন্তু সাধারণ শব্দ river ছোট হাতের।'),
      ],
      translate: [
        { bn: 'আমি ভারতে থাকি।', en: 'I live in India.', note: 'I আর India — দুটোই বড় হাতের।' },
        { bn: 'আজ রবিবার।', en: 'Today is Sunday.' },
        { bn: 'মৌ ইংরেজি শেখে।', en: 'Mou learns English.', note: 'নাম আর ভাষা — দুটোই বড় হাতের অক্ষরে শুরু।' },
        { bn: 'দুর্গাপুজো অক্টোবরে হয়।', en: 'Durga Puja is in October.' },
      ],
      rightWrong: [
        { wrong: 'i live in kolkata.', right: 'I live in Kolkata.', why: 'I আর জায়গার নাম Kolkata বড় হাতের অক্ষরে।' },
        { wrong: 'We meet on monday.', right: 'We meet on Monday.', why: 'বারের নাম বড় হাতের অক্ষরে শুরু হয়।' },
        { wrong: 'My Mother cooks Fish.', right: 'My mother cooks fish.', why: 'mother আর fish সাধারণ শব্দ — বাক্যের মাঝখানে ছোট হাতের অক্ষর।' },
      ],
      mistakes: [
        { title: 'নাম আর জায়গার নাম ছোট হাতে লেখা', body: 'বাংলায় বড়-ছোট অক্ষর নেই বলে অনেকে **kolkata, rahul** লিখে ফেলে। নাম মানেই প্রথম অক্ষর বড় হাতের: **Kolkata, Rahul**।' },
        { title: 'যেখানে-সেখানে বড় হাতের অক্ষর', body: 'জোর দিতে গিয়ে কেউ কেউ **My Father Is A Teacher** লেখে — এটা ভুল। শুধু নির্দিষ্ট জায়গায় capital: **My father is a teacher.**' },
      ],
      realLife: 'যেকোনো ফর্মে নাম লেখো: **Name: Rahul Das** — দুটো শব্দেরই প্রথম অক্ষর বড় হাতের। ঠিকানা লেখো: **Salt Lake, Kolkata, West Bengal**। অনেক ফর্মে সব অক্ষরই বড় হাতে চাওয়া হয় — "IN BLOCK LETTERS" লেখা থাকলে **RAHUL DAS**।',
      revision: [
        'প্রতিটি ইংরেজি অক্ষরের বড় হাতের (A) আর ছোট হাতের (a) রূপ আছে।',
        'বাক্যের শুরু, I, নাম, জায়গা, বার, মাস, ভাষা — এখানে বড় হাতের অক্ষর।',
        'বাক্যের মাঝখানে সাধারণ শব্দ ছোট হাতের অক্ষরে লেখা হয়।',
        'b/d আর p/q গুলিয়ে যায় — পেট কোন দিকে, দেখে নাও।',
      ],
      items: [
        q('mcq', 1, 'alphabet.capital_small', { prompt: { bn: 'কোনটি ঠিকভাবে লেখা?' }, options: ['I live in Kolkata.', 'i live in kolkata.', 'I live in kolkata.'], answer: 0, whyWrong: [null, 'I আর Kolkata — দুটোই বড় হাতের অক্ষরে হবে।', 'জায়গার নাম Kolkata বড় হাতের অক্ষরে শুরু হবে।'] }, 'I আর জায়গার নাম — দুটোই বড় হাতের অক্ষরে।'),
        q('mcq', 1, 'alphabet.capital_small', { prompt: { bn: '"a"-র বড় হাতের রূপ কোনটি?' }, options: ['A', 'Q', 'D'], answer: 0, whyWrong: [null, 'Q হলো q-এর বড় হাতের রূপ।', 'D হলো d-এর বড় হাতের রূপ।'] }, 'ছোট হাতের a আর বড় হাতের **A** একই অক্ষর, শুধু চেহারা আলাদা। যেমন: q-এর বড় হাতের রূপ Q।'),
        q('mcq', 2, 'alphabet.capital_small', { prompt: { bn: 'কোন শব্দটি সবসময় বড় হাতের অক্ষরে শুরু হয়?' }, options: ['river', 'Tuesday', 'school'], answer: 1, whyWrong: ['river সাধারণ শব্দ — বাক্যের মাঝখানে ছোট হাতের।', null, 'school সাধারণ শব্দ।'] }, 'বারের নাম Tuesday সবসময় বড় হাতের অক্ষরে শুরু হয়।'),
        q('mcq', 2, 'alphabet.capital_small', { prompt: { bn: 'কোন বাক্যে অপ্রয়োজনীয় বড় হাতের অক্ষর আছে?' }, options: ['My Father Is A Teacher.', 'My father is a teacher.', 'Rina is my friend.'], answer: 0, whyWrong: [null, 'এটা ঠিক — শুধু শুরুর M বড় হাতের।', 'এটা ঠিক — Rina নাম বলে বড় হাতের।'] }, 'Father, Is, A, Teacher সাধারণ শব্দ — বাক্যের মাঝখানে ছোট হাতের অক্ষরে লিখতে হবে।'),
        q('mcq', 3, 'alphabet.capital_small', { prompt: { bn: 'কোন বাক্যটি পুরোপুরি ঠিক?' }, options: ['We speak bengali at home.', 'We speak Bengali at Home.', 'We speak Bengali at home.'], answer: 2, whyWrong: ['ভাষার নাম Bengali বড় হাতের অক্ষরে হবে।', 'home সাধারণ শব্দ — ছোট হাতের।', null] }, 'ভাষার নাম বড় হাতের, সাধারণ শব্দ home ছোট হাতের।'),
        q('error', 1, 'alphabet.capital_small', { prompt: TAP, segments: ['Today', 'is', 'monday.'], wrong: 2, fix: 'Monday.' }, 'সপ্তাহের বারের নাম বাক্যের যেখানেই থাকুক, বড় হাতের অক্ষরে শুরু হয়: **Monday**। যেমন: We play on Sunday. (আমরা রবিবার খেলি।)'),
        q('error', 2, 'alphabet.capital_small', { prompt: TAP, segments: ['Rina and', 'i', 'are friends.'], wrong: 1, fix: 'I' }, '"আমি" অর্থের **I** সবসময় বড় হাতের, বাক্যের মাঝখানেও। যেমন: Ravi and I play football. (রবি আর আমি ফুটবল খেলি।)'),
        q('error', 3, 'alphabet.capital_small', { prompt: TAP, segments: ['My uncle', 'lives in', 'west bengal.'], wrong: 2, fix: 'West Bengal.' }, 'রাজ্যের নাম West Bengal — দুটো শব্দই বড় হাতের অক্ষরে।'),
        q('mcq', 1, 'alphabet.capital_small', { prompt: { bn: '"আমি একজন ছাত্র।" — কোনটি ঠিক লেখা?' }, options: ['I am a student.', 'i am a student.', 'I Am A Student.'], answer: 0, whyWrong: [null, '"আমি" অর্থে i সবসময় বড় হাতের — I।', 'Am, A, Student সাধারণ শব্দ — ছোট হাতের অক্ষরে লিখতে হবে।'] }, '"আমি" = I, সবসময় বড় হাতের; বাকি সাধারণ শব্দ ছোট হাতের।'),
        q('error', 2, 'alphabet.capital_small', { prompt: TAP, segments: ['My friend', 'rahul', 'lives in Delhi.'], wrong: 1, fix: 'Rahul' }, 'rahul একজন মানুষের নাম, আর নিজস্ব নাম বড় হাতের অক্ষরে শুরু হয়: **Rahul**। যেমন: I know Mita. (আমি মিতাকে চিনি।)'),
        q('mcq', 3, 'alphabet.capital_small', { prompt: { bn: 'কোন বাক্যে capital letter পুরোপুরি ঠিক?' }, options: ['my birthday is in June.', 'My birthday is in june.', 'My birthday is in June.', 'My Birthday is in June.'], answer: 2, whyWrong: ['বাক্যের শুরুর My বড় হাতের হবে।', 'মাসের নাম June বড় হাতের হবে।', null, 'birthday সাধারণ শব্দ — ছোট হাতের।'] }, 'বাক্যের শুরু (My) আর মাসের নাম (June) বড় হাতের; birthday ছোট হাতের।'),
        q('translate', 2, 'alphabet.capital_small', { prompt: { bn: 'আমি ভারতে থাকি।' }, accept: ['I live in India.', 'I stay in India.'] }, '"আমি" হলো **I**, আর **India** দেশের নাম, তাই দুটোই বড় হাতের; "ভারতে" বোঝাতে in India। যেমন: He lives in Japan. (সে জাপানে থাকে।)'),
        q('translate', 3, 'alphabet.capital_small', { prompt: { bn: 'আজ শুক্রবার।' }, accept: ['Today is Friday.', 'It is Friday today.', 'It\'s Friday today.'] }, 'আজকের দিন বলতে Today is বা It is বলো; **Friday** বারের নাম, তাই F বড় হাতের। যেমন: Today is Tuesday. (আজ মঙ্গলবার।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Letter name vs letter sound', bn: 'অক্ষরের নাম আর আওয়াজ' },
      minutes: 12,
      concepts: ['alphabet.letter_vs_sound'],
      learn: 'ইংরেজি অক্ষরের **নাম** আর শব্দের মধ্যে তার **আওয়াজ** সবসময় এক নয়। এই পাঠে দেখব একটা অক্ষর কীভাবে আলাদা আলাদা শব্দে আলাদা আওয়াজ দেয় — যেমন c কখনো "ক", কখনো "স"।',
      why: 'বাংলায় যা লিখি, প্রায় তা-ই পড়ি। ইংরেজিতে তা নয় — বানান দেখে উচ্চারণ আন্দাজ করলে ভুল হয়। এই তফাতটা বুঝলে নতুন শব্দ পড়তে আর বানান মনে রাখতে অনেক সুবিধা হয়। spelling-এর প্রশ্নেও এই বোধ কাজে লাগে।',
      concept: `বাংলায় "ক" লিখলে সবসময় "ক" পড়ি। কিন্তু ইংরেজিতে অক্ষর **C**-র নাম "সি", অথচ **cat** শব্দে তার আওয়াজ **"ক"** (ক্যাট), আর **city** শব্দে **"স"** (সিটি)।

অর্থাৎ অক্ষরের **নাম** (বানান বলার সময়) এক জিনিস, আর শব্দের ভেতরে তার **আওয়াজ** আরেক জিনিস।`,
      explain: `**অক্ষরের নাম ≠ সবসময় তার আওয়াজ।**

| অক্ষর | নাম | শব্দে আওয়াজ |
|---|---|---|
| **c** | সি | **c**at (ক), **c**ity (স) |
| **g** | জি | **g**o (গ), **g**iant (জ) |
| **s** | এস | **s**un (স), ro**s**e (জ) |
| **y** | ওয়াই | **y**es (ইয়), m**y** (আই) |
| **a** | এ | **a**pple (অ্যা), n**a**me (এই), f**a**ther (আ) |

**কাজের সূত্র (সবসময় নয়, বেশিরভাগ ক্ষেত্রে):**

- **c** আর **g** — পরে **e, i, y** থাকলে নরম আওয়াজ (স, জ): **c**ity, **c**ycle, **g**em। অন্য অক্ষরের আগে শক্ত আওয়াজ (ক, গ): **c**at, **c**up, **g**o, **g**ame।
- এর ব্যতিক্রম আছে: **g**ive, **g**et, **g**irl — এখানে e, i-এর আগেও "গ"।

তাই নতুন শব্দ দেখলে শুধু বানান দেখে নয়, শুনে শেখার অভ্যাস করো — অভিধানের উচ্চারণ বা 🔊 বোতাম শোনো।`,
      rules: [
        { formula: 'c / g + e, i, y → soft (স / জ); otherwise hard (ক / গ)', note: 'বেশিরভাগ শব্দে এই নিয়ম খাটে; give, get, girl-এর মতো ব্যতিক্রম আছে।' },
        { formula: 'letter name ≠ sound in a word', note: 'বানান বলার সময় অক্ষরের নাম, পড়ার সময় শব্দের ভেতরের আওয়াজ।' },
      ],
      examples: [
        ex('বিড়াল', 'cat', 'c এখানে "ক" — পরে a আছে।'),
        ex('শহর', 'city', 'c এখানে "স" — পরে i আছে।'),
        ex('যাও', 'go', 'g এখানে "গ"।'),
        ex('দৈত্য', 'giant', 'g এখানে "জ" — পরে i আছে।'),
        ex('গোলাপ', 'rose', 's এখানে "জ"-এর মতো শোনায়।'),
        ex('মেয়ে', 'girl', 'i-এর আগে থাকলেও g এখানে "গ" — এটা ব্যতিক্রম।'),
      ],
      translate: [
        { bn: 'আমি একটা সাইকেল চালাই।', en: 'I ride a cycle.', note: 'cycle-এর c "স" — পরে y।' },
        { bn: 'আমার একটা বিড়াল আছে।', en: 'I have a cat.', note: 'cat-এর c "ক"।' },
        { bn: 'এটা একটা বড় শহর।', en: 'This is a big city.' },
        { bn: 'আমরা একটা খেলা খেলি।', en: 'We play a game.', note: 'game-এর g "গ"।' },
      ],
      rightWrong: [
        { wrong: 'Kolkata is a big sity.', right: 'Kolkata is a big city.', why: '"সিটি" শুনে s লিখে ফেলা ভুল — শব্দটার বানান c দিয়ে: c-এর পরে i থাকলে c "স"।' },
        { wrong: 'I have a kat.', right: 'I have a cat.', why: '"ক্যাট"-এর "ক" আওয়াজ এখানে c থেকে আসে — বানান c-a-t।' },
        { wrong: 'He is a jiant.', right: 'He is a giant.', why: '"জায়ান্ট"-এর "জ" আওয়াজ g থেকে — g-এর পরে i থাকলে g সাধারণত "জ"।' },
      ],
      mistakes: [
        { title: 'বানান দেখে উচ্চারণ আন্দাজ করা', body: 'ইংরেজিতে লেখা আর উচ্চারণ সবসময় মেলে না। নতুন শব্দ শুনে শেখো — শুধু বানান দেখে পড়লে **city**-কে "কিটি" পড়ার মতো ভুল হয়।' },
        { title: 'আওয়াজ শুনে ভুল অক্ষর লেখা', body: '"স" শুনলেই s নয়, "জ" শুনলেই j নয় — **city, cycle**-এ c, **giant, gem**-এ g। শব্দের বানান দেখে মুখস্থ করো।' },
        { title: 'বানান বলার সময় আওয়াজ বলা', body: 'নাম বানান করার সময় অক্ষরের **নাম** বলবে: CAT = "সি-এ-টি", "ক-অ্যা-ট" নয়।' },
      ],
      realLife: 'ফোনে নাম বানান করে বলার সময় গুলিয়ে না যাওয়ার জন্য বলা হয় **"C for Cat, S for Sun"**। ব্যাংক বা কল সেন্টারে এভাবেই নিশ্চিত করা হয় — যেমন "G for Goa, J for Jaipur"।',
      revision: [
        'অক্ষরের নাম (বানান বলার সময়) আর শব্দের ভেতরের আওয়াজ আলাদা হতে পারে।',
        'c আর g — পরে e, i, y থাকলে সাধারণত নরম (স, জ), নইলে শক্ত (ক, গ)।',
        'নিয়মের ব্যতিক্রম আছে (give, get, girl) — তাই শব্দ শুনে শেখো।',
      ],
      items: [
        q('mcq', 1, 'alphabet.letter_vs_sound', { prompt: { bn: '"cat" শব্দে c-এর আওয়াজ কী?' }, options: ['ক', 'স', 'চ'], answer: 0, whyWrong: [null, 'c-এর পরে a আছে, তাই এখানে "স" নয়।', '"চ" আওয়াজ ch থেকে আসে, এখানে নয়।'] }, 'cat-এ c-এর পরে a আছে; a, o, u-এর আগে c-এর আওয়াজ সাধারণত **"ক"**। যেমন: cup (কাপ)।'),
        q('mcq', 1, 'alphabet.letter_vs_sound', { prompt: { bn: '"city" শব্দে c-এর আওয়াজ কী?' }, options: ['ক', 'স', 'জ'], answer: 1, whyWrong: ['c-এর পরে i থাকলে সাধারণত "ক" হয় না।', null, 'c কখনো "জ" আওয়াজ দেয় না।'] }, 'city-তে c-এর পরে i আছে; e, i, y-এর আগে c সাধারণত **"স"** শোনায়। যেমন: cinema (সিনেমা)।'),
        q('mcq', 2, 'alphabet.letter_vs_sound', { prompt: { bn: 'কোন শব্দে g-এর আওয়াজ "জ"?' }, options: ['go', 'game', 'giant'], answer: 2, whyWrong: ['go-তে g "গ"।', 'game-এ g "গ"।', null] }, '**giant**-এ g-এর পরে i আছে আর এখানে g "জ" শোনায়; go, game-এ "গ"। e, i, y-এর আগে সবসময় "জ" হয় না। যেমন: gym (জিম)।'),
        q('mcq', 2, 'alphabet.letter_vs_sound', { prompt: { bn: 'বানান করে বলার সময় "cat" কীভাবে বলবে?' }, options: ['সি-এ-টি', 'ক-অ্যা-ট', 'কে-এ-টি'], answer: 0, whyWrong: [null, 'এটা আওয়াজ — বানানে অক্ষরের নাম বলতে হয়।', 'c-এর নাম "সি", "কে" নয় (কে হলো K)।'] }, 'বানানে অক্ষরের নাম: C (সি), A (এ), T (টি)।'),
        q('mcq', 3, 'alphabet.letter_vs_sound', { prompt: { bn: 'কোন শব্দে c-এর আওয়াজ বাকি দুটোর থেকে আলাদা?' }, options: ['cup', 'cycle', 'cow'], answer: 1, whyWrong: ['cup-এ c "ক" — বাকি একটার মতোই।', null, 'cow-তে c "ক"।'] }, 'cycle-এ c-এর পরে y, তাই "স"; cup আর cow-তে "ক"।'),
        q('mcq', 3, 'alphabet.letter_vs_sound', { prompt: { bn: 'কোন শব্দটি "e, i-এর আগে g নরম" নিয়মের ব্যতিক্রম?' }, options: ['gem', 'girl', 'giant'], answer: 1, whyWrong: ['gem নিয়ম মানে — "জেম"।', null, 'giant নিয়ম মানে — "জায়ান্ট"।'] }, 'girl-এ i-এর আগে থাকলেও g "গ" — এটা ব্যতিক্রম।'),
        q('fill', 2, 'alphabet.letter_vs_sound', { prompt: { en: 'C for ___', bn: 'ফোনে বানান বলছ — C বোঝাতে কোন শব্দ বলবে?' }, accept: ['Cat'], options: ['Cat', 'Kite', 'Sun'] }, 'C দিয়ে শুরু এমন চেনা শব্দ — Cat। Kite শুরু হয় K দিয়ে।'),
        q('error', 2, 'alphabet.letter_vs_sound', { prompt: TAP, segments: ['I live', 'in a big', 'sity.'], wrong: 2, fix: 'city.' }, '"সিটি" শব্দের বানান c দিয়ে — c-এর পরে i থাকলে c "স"।'),
        q('order', 1, 'alphabet.letter_vs_sound', { prompt: { bn: '"cat" শব্দের অক্ষরগুলো ঠিক ক্রমে সাজাও।' }, answer: ['C', 'A', 'T'] }, 'cat মানে বিড়াল; আওয়াজ "ক-অ্যা-ট" শুনে অক্ষর বসে **C, A, T**। যেমন: bat (ব্যাট) হলো b, a, t।'),
        q('order', 2, 'alphabet.letter_vs_sound', { prompt: { bn: '"city" শব্দের অক্ষরগুলো ঠিক ক্রমে সাজাও।' }, answer: ['C', 'I', 'T', 'Y'] }, 'city মানে শহর; শুরুর "স" আওয়াজ এখানে **C** দিয়ে লেখা হয়, S দিয়ে নয়, তারপর I, T, Y। যেমন: cinema (সিনেমা)।'),
        q('translate', 1, 'alphabet.letter_vs_sound', { prompt: { bn: 'আমার একটা বিড়াল আছে।' }, accept: ['I have a cat.', 'I\'ve got a cat.'] }, '"আমার আছে" বোঝাতে **I have**, আর একটা বিড়াল বলে cat-এর আগে a। যেমন: I have a pen. (আমার একটা কলম আছে।)'),
        q('translate', 2, 'alphabet.letter_vs_sound', { prompt: { bn: 'আমি সাইকেল চালাই।' }, accept: ['I ride a cycle.', 'I ride a bicycle.', 'I ride a bike.', 'I cycle.'] }, 'সাইকেল চালানো হলো **ride a cycle** বা শুধু cycle; বাংলার "চালাই" দেখে drive বোলো না। যেমন: She rides a bike. (সে সাইকেল চালায়।)'),
        q('build', 3, 'alphabet.letter_vs_sound', { prompt: { bn: 'এই শব্দগুলো দিয়ে বাক্য লেখো: city / Kolkata / a / is / big' }, accept: ['Kolkata is a big city.'] }, 'যার কথা বলছি সেই Kolkata আগে, তারপর **is**, শেষে a big city (একটা বড় শহর)। যেমন: Delhi is a busy city. (দিল্লি একটা ব্যস্ত শহর।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Sounds Bengali speakers mix up', bn: 'যে আওয়াজগুলো বাঙালিরা গুলিয়ে ফেলে' },
      minutes: 15,
      concepts: ['sound.confusable'],
      learn: 'কিছু ইংরেজি আওয়াজ বাংলায় নেই, আবার কিছু বাংলায় একটাই আওয়াজ, ইংরেজিতে দুটো আলাদা। এই পাঠে দেখব **v আর w, z আর j, s আর sh, f আর ph, th**, আর ছোট-লম্বা স্বর (**ship / sheep**) — কোথায় আমরা ভুল করি আর কীভাবে ঠিক করব।',
      why: 'ভুল আওয়াজে বললে শব্দের মানেই বদলে যায় — **vest** (গেঞ্জি) আর **west** (পশ্চিম), **ship** (জাহাজ) আর **sheep** (ভেড়া)। ইন্টারভিউ বা কথোপকথনে স্পষ্ট উচ্চারণ আত্মবিশ্বাস বাড়ায়, আর শুনে বোঝার (listening) ক্ষমতাও বাড়ে।',
      concept: `বাংলায় আমরা "ভ্যান" বলি — **van** শব্দের v-কে "ভ" বানিয়ে ফেলি। আবার "ওয়েস্ট" আর "ভেস্ট" প্রায় একভাবে বলি। ইংরেজিতে কিন্তু **v** আর **w** দুটো একদম আলাদা আওয়াজ।

তেমনি **z** (zoo) — বাংলায় "জ" দিয়ে বলি, কিন্তু ইংরেজির z মৌমাছির গুনগুনের মতো "জ্‌জ্‌" — দাঁতের ফাঁক দিয়ে হাওয়া।`,
      explain: `**আওয়াজের জোড়া — মুখের অবস্থান দেখে বলো:**

| জোড়া | কীভাবে বলবে | উদাহরণ |
|---|---|---|
| **v** বনাম **w** | v: ওপরের দাঁত নিচের ঠোঁটে ছুঁইয়ে। w: দুই ঠোঁট গোল করে, দাঁত ছোঁয় না | **v**est / **w**est, **v**ine / **w**ine |
| **f** (ph) | ওপরের দাঁত নিচের ঠোঁটে, হাওয়া বেরোবে — "ফ"-এর মতো, কিন্তু ঠোঁট দুটো জুড়বে না | **f**an, **ph**one |
| **z** বনাম **j** | z: দাঁত প্রায় বন্ধ, গুনগুনে হাওয়া। j: জিভ তালুতে লেগে "জ" | **z**oo / **J**ew, **z**ero |
| **s** বনাম **sh** | s: "স", দাঁতের পেছনে। sh: ঠোঁট একটু গোল, "শ" | **s**ip / **sh**ip, **s**ell / **sh**ell |
| **th** | জিভের ডগা দুই পাটি দাঁতের মাঝে আলতো | **th**in, **th**ree (হাওয়া), **th**is, **th**at (গুনগুনে) |
| ছোট বনাম লম্বা ই | ship: ছোট "ই"। sheep: লম্বা "ঈ" | sh**i**p / sh**ee**p, l**i**ve / l**ea**ve |

**মনে রাখো:** বাংলার "ভ"-তে দুই ঠোঁট জোড়া লাগে আর একটা হাওয়ার ধাক্কা থাকে — ইংরেজির v-তে ঠোঁট জোড়া লাগে না, দাঁত ঠোঁটে ছোঁয়।`,
      rules: [
        { formula: 'v = teeth on lip · w = round lips', note: 'v আর w আলাদা আওয়াজ: vest আর west আলাদা শব্দ।' },
        { formula: 'short i (ship) ≠ long ee (sheep)', note: 'স্বর ছোট না লম্বা — তাতেই শব্দ বদলে যায়।' },
      ],
      examples: [
        ex('গেঞ্জি / পশ্চিম', 'vest / west', 'v-তে দাঁত ঠোঁটে, w-তে ঠোঁট গোল।'),
        ex('জাহাজ / ভেড়া', 'ship / sheep', 'ছোট "ই" বনাম লম্বা "ঈ"।'),
        ex('চুমুক / জাহাজ', 'sip / ship', 's বনাম sh।'),
        ex('চিড়িয়াখানা', 'zoo', 'z — গুনগুনে আওয়াজ, বাংলার "জ" নয়।'),
        ex('তিন', 'three', 'th — জিভ দাঁতের মাঝে; "ত্রি" নয়।'),
        ex('থাকা / ছেড়ে যাওয়া', 'live / leave', 'ছোট "ই" বনাম লম্বা "ঈ"।'),
      ],
      translate: [
        { bn: 'আমি পশ্চিমবঙ্গে থাকি।', en: 'I live in West Bengal.', note: 'West — ঠোঁট গোল করে w; live — ছোট "ই"।' },
        { bn: 'তারা চিড়িয়াখানায় যায়।', en: 'They go to the zoo.', note: 'zoo-র z গুনগুনে।' },
        { bn: 'এটা একটা বড় জাহাজ।', en: 'This is a big ship.', note: 'ship — ছোট "ই"।' },
        { bn: 'আমার তিনটে ভাই আছে।', en: 'I have three brothers.', note: 'three — জিভ দাঁতের মাঝে।' },
      ],
      rightWrong: [
        { wrong: 'I live in Vest Bengal.', right: 'I live in West Bengal.', why: 'রাজ্যের নাম West (পশ্চিম) — w, v নয়। Vest মানে গেঞ্জি।' },
        { wrong: 'I have tree brothers.', right: 'I have three brothers.', why: 'tree মানে গাছ; তিন = three (th)।' },
        { wrong: 'I want to live the room.', right: 'I want to leave the room.', why: 'ঘর ছেড়ে যাওয়া = leave (লম্বা "ঈ"); live মানে বাস করা।' },
      ],
      mistakes: [
        { title: 'v আর w একই রকম বলা', body: 'বাংলায় দুটোই "ভ" বা "ওয়" হয়ে যায়। মনে রাখো: **v** — ওপরের দাঁত নিচের ঠোঁটে; **w** — দুই ঠোঁট গোল, দাঁত ছোঁবে না। **very well** বলে অনুশীলন করো।' },
        { title: 'th-কে "ট" বা "ত" বলা', body: '**three**-কে "ট্রি" বললে শোনায় **tree** (গাছ)। জিভের ডগা দাঁতের মাঝে রেখে হাওয়া ছাড়ো: **th**ree, **th**ank you।' },
      ],
      realLife: 'ফোনে বা ইন্টারভিউয়ে নিজের রাজ্যের নাম বলবে **West Bengal** — ঠোঁট গোল করে w। **"Thank you"** বলার সময় জিভ দাঁতের মাঝে — "ট্যাংক ইউ" নয়। ট্রেনের ঘোষণা শুনে বুঝতে এই তফাতগুলো কাজে লাগে।',
      revision: [
        'v: দাঁত ঠোঁটে; w: ঠোঁট গোল — vest আর west আলাদা শব্দ।',
        'th: জিভের ডগা দাঁতের মাঝে — three, thank you।',
        'ছোট "ই" (ship, live) আর লম্বা "ঈ" (sheep, leave) আলাদা শব্দ তৈরি করে।',
        'z গুনগুনে আওয়াজ (zoo), s আর sh আলাদা (sip, ship)।',
      ],
      items: [
        q('mcq', 1, 'sound.confusable', { prompt: { bn: '"পশ্চিম" অর্থে কোন বানান ঠিক?' }, options: ['vest', 'west', 'wast'], answer: 1, whyWrong: ['vest মানে গেঞ্জি।', null, 'wast কোনো শব্দ নয়।'] }, 'পশ্চিম হলো **west**; শুরুতে ঠোঁট গোল করে w বলো, দাঁত ঠোঁটে ছুঁলে vest (গেঞ্জি) হয়ে যায়। যেমন: wet (ভেজা)।'),
        q('mcq', 1, 'sound.confusable', { prompt: { bn: '"ভেড়া" অর্থে কোন শব্দ?' }, options: ['ship', 'sheep', 'shop'], answer: 1, whyWrong: ['ship মানে জাহাজ — ছোট "ই"।', null, 'shop মানে দোকান।'] }, 'ভেড়া হলো **sheep**, ee দিয়ে লম্বা "ঈ"; ছোট "ই" বললে ship (জাহাজ) হয়ে যায়। যেমন: green (সবুজ)।'),
        q('mcq', 2, 'sound.confusable', { prompt: { bn: 'v উচ্চারণ করার সময় মুখ কেমন থাকে?' }, options: ['দুই ঠোঁট জুড়ে যায়', 'ওপরের দাঁত নিচের ঠোঁটে ছোঁয়', 'জিভ দাঁতের মাঝে থাকে'], answer: 1, whyWrong: ['দুই ঠোঁট জুড়লে হয় বাংলার "ভ" বা ইংরেজির b।', null, 'জিভ দাঁতের মাঝে রাখলে হয় th।'] }, 'v বলতে **ওপরের দাঁত নিচের ঠোঁটে** হালকা ছুঁইয়ে হাওয়া ছাড়ো; বাংলার "ভ"-এর মতো দুই ঠোঁট জুড়ো না। যেমন: van (ভ্যান)।'),
        q('mcq', 2, 'sound.confusable', { prompt: { bn: '"I have three books." — এখানে three-র ঠিক উচ্চারণ কোনটা?' }, options: ['জিভ দাঁতের মাঝে রেখে "থ্রি"', '"ট্রি"', '"স্রি"'], answer: 0, whyWrong: [null, '"ট্রি" শোনায় tree (গাছ)।', 's আওয়াজ th নয়।'] }, 'three-র শুরুতে th আছে, তাই **জিভের ডগা দাঁতের মাঝে** রেখে হাওয়া ছাড়ো; "ট্রি" বললে tree (গাছ) শোনায়। যেমন: thin (রোগা)।'),
        q('mcq', 3, 'sound.confusable', { prompt: { bn: 'কোন জোড়ায় দুটো শব্দের মানে আলাদা, শুধু স্বর ছোট-লম্বার জন্য?' }, options: ['live / leave', 'vest / west', 'sip / ship'], answer: 0, whyWrong: [null, 'এখানে তফাত v আর w-এর, স্বরের নয়।', 'এখানে তফাত s আর sh-এর।'] }, 'live (ছোট ই) আর leave (লম্বা ঈ) — শুধু স্বরের দৈর্ঘ্য আলাদা।'),
        q('fill', 1, 'sound.confusable', { prompt: { en: 'I live in ___ Bengal.', bn: 'ঠিক শব্দটি বেছে নাও।' }, accept: ['West'], options: ['West', 'Vest'] }, 'আমাদের রাজ্যের নাম **West** Bengal; West মানে পশ্চিম, w দিয়ে, আর নাম বলে W বড় হাতের। যেমন: The sun sets in the west. (সূর্য পশ্চিমে অস্ত যায়।)'),
        q('fill', 2, 'sound.confusable', { prompt: { en: 'Please ___ the room now.', bn: '"এখন ঘর থেকে বেরিয়ে যাও।"' }, accept: ['leave'], options: ['leave', 'live'] }, 'ঘর থেকে বেরিয়ে যাওয়া হলো **leave**, লম্বা "ঈ" দিয়ে; ছোট "ই"-র live মানে থাকা। যেমন: I leave home at nine. (আমি নটায় বাড়ি থেকে বেরোই।)'),
        q('error', 2, 'sound.confusable', { prompt: TAP, segments: ['I have', 'tree', 'brothers.'], wrong: 1, fix: 'three' }, 'ভাই গোনা হচ্ছে, তাই সংখ্যা **three** (তিন) লাগবে; tree মানে গাছ। th-তে জিভ দাঁতের মাঝে রাখো। যেমন: I have three pens. (আমার তিনটে কলম আছে।)'),
        q('error', 3, 'sound.confusable', { prompt: TAP, segments: ['We saw', 'a big sheep', 'on the sea.'], wrong: 1, fix: 'a big ship' }, 'on the sea (সমুদ্রে) দেখে বোঝা যায় কথাটা জাহাজের: **ship**, ছোট "ই"; sheep মানে ভেড়া। যেমন: The ship is in the port. (জাহাজটা বন্দরে আছে।)'),
        q('correct', 3, 'sound.confusable', { prompt: { en: 'My house is in Vest Bengal.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My house is in West Bengal.'] }, 'পশ্চিমবঙ্গের নামে **West** (পশ্চিম) হবে, w দিয়ে; Vest মানে গেঞ্জি। w বলতে ঠোঁট গোল করো। যেমন: Wash your hands. (হাত ধোও।)'),
        q('translate', 1, 'sound.confusable', { prompt: { bn: 'তারা চিড়িয়াখানায় যায়।' }, accept: ['They go to the zoo.', 'They visit the zoo.'] }, 'চিড়িয়াখানা হলো **zoo**, z গুনগুন করে বলো, "জু"-এর মতো j নয়; আর go-র পরে to লাগে। যেমন: We go to the market. (আমরা বাজারে যাই।)'),
        q('translate', 3, 'sound.confusable', { prompt: { bn: 'আমার তিনটে বোন আছে।' }, accept: ['I have three sisters.', 'I\'ve got three sisters.'] }, '"আমার আছে" হলো I have; তিন **three** (th দিয়ে, tree নয়), আর একের বেশি বলে sisters। যেমন: I have three friends. (আমার তিনজন বন্ধু আছে।)'),
        q('build', 2, 'sound.confusable', { prompt: { bn: 'এই শব্দগুলো দিয়ে বাক্য লেখো: sheep / the / grass / eat' }, accept: ['The sheep eat grass.', 'The sheep eats grass.'] }, 'ভেড়ারা ঘাস খায় — The sheep eat grass। (sheep একবচন-বহুবচনে একই)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Silent letters', bn: 'যে অক্ষর লেখা হয়, পড়া হয় না' },
      minutes: 12,
      concepts: ['sound.silent_letters'],
      learn: 'ইংরেজির অনেক শব্দে এমন অক্ষর আছে যা **লেখা হয় কিন্তু উচ্চারণ হয় না** — এদের বলে **silent letters**। এই পাঠে সবচেয়ে চেনা silent letter-গুলো দেখব: **know, write, climb, hour, walk, listen, night**।',
      why: 'বানান দেখে পড়লে silent letter উচ্চারণ করে ফেলি — "ক্‌নো" বা "ওয়াল্‌ক"। আবার উল্টোটা — লেখার সময় silent letter বাদ দিয়ে বানান ভুল করি (nife, rite)। পরীক্ষায় spelling-এর প্রশ্নে এই শব্দগুলো খুব আসে।',
      concept: `বাংলাতেও কিছু অক্ষর লিখি কিন্তু পুরো উচ্চারণ করি না — যেমন "লক্ষ্মী"-তে ম-ফলা। ইংরেজিতে এরকম অনেক বেশি।

**know** — k লেখা আছে, কিন্তু বলি "নো"। **hour** — h আছে, বলি "আওয়ার"। এগুলো মনে রাখতে হয় — নিয়ম খুব একটা নেই, তবে কিছু চেনা ছাঁচ আছে।

কেন এমন হয়? অনেক শব্দ শত শত বছর আগে অন্যভাবে উচ্চারণ হতো — তখন k, w, gh সবই বলা হতো। পরে উচ্চারণ বদলে গেছে, কিন্তু বানান পুরোনোই রয়ে গেছে। তাই আজ এই অক্ষরগুলো লেখায় আছে, মুখে নেই। শব্দগুলো ছোট ছোট দলে ভাগ করে শিখলে মনে রাখা সহজ হয়।`,
      explain: `**চেনা silent letter-এর ছাঁচ:**

| ছাঁচ | কোন অক্ষর চুপ | উদাহরণ |
|---|---|---|
| **kn** (শুরুতে) | k | **k**now, **k**nife, **k**nee, **k**nock |
| **wr** (শুরুতে) | w | **w**rite, **w**rong, **w**rist |
| **mb** (শেষে) | b | clim**b**, com**b**, thum**b** |
| **h** (কিছু শব্দের শুরুতে) | h | **h**our, **h**onest, **h**onour |
| **alk / alf / alm** | l | wa**l**k, ta**l**k, ha**l**f, ca**l**m |
| **stle / sten** | t | lis**t**en, whis**t**le, cas**t**le |
| **igh** | gh | ni**gh**t, li**gh**t, hi**gh** |

**গুরুত্বপূর্ণ:** silent letter উচ্চারণে চুপ থাকে, কিন্তু **বানানে লিখতেই হবে**। know-কে "no" লিখলে মানে বদলে যায় (no = না)।

আর **hour, honest**-এ h চুপ বলে আওয়াজ শুরু হয় স্বর দিয়ে — তাই বলি **an hour, an honest man** (এর নিয়ম শিখবে L0-08-এ)।`,
      rules: [
        { formula: 'kn- → n · wr- → r · -mb → m', note: 'শুরুর kn-এ k, wr-এ w আর শেষের mb-তে b চুপ।' },
        { formula: 'silent in sound, written in spelling', note: 'উচ্চারণে চুপ, কিন্তু বানানে অক্ষরটা লিখতেই হবে।' },
      ],
      examples: [
        ex('আমি উত্তরটা জানি।', 'I know the answer.', 'know — k চুপ: "নো"।'),
        ex('আমার নাম লেখো।', 'Write my name.', 'write — w চুপ: "রাইট"।'),
        ex('এক ঘণ্টা অপেক্ষা করো।', 'Wait for an hour.', 'hour — h চুপ: "আওয়ার"।'),
        ex('আমরা পার্কে হাঁটি।', 'We walk in the park.', 'walk — l চুপ: "ওয়াক"।'),
        ex('মন দিয়ে শোনো।', 'Listen carefully.', 'listen — t চুপ: "লিসন"।'),
        ex('রাতটা অন্ধকার।', 'The night is dark.', 'night — gh চুপ: "নাইট"।'),
      ],
      translate: [
        { bn: 'আমি জানি না।', en: 'I don\'t know.', note: 'know-র k চুপ, কিন্তু বানানে k লিখবে।' },
        { bn: 'ছুরিটা ধারালো।', en: 'The knife is sharp.', note: 'knife — "নাইফ"।' },
        { bn: 'সে গাছে চড়ে।', en: 'He climbs the tree.', note: 'climb — শেষের b চুপ।' },
        { bn: 'আমার উত্তরটা ভুল।', en: 'My answer is wrong.', note: 'answer-এ w চুপ, wrong-এ শুরুর w চুপ।' },
      ],
      rightWrong: [
        { wrong: 'I no the answer.', right: 'I know the answer.', why: 'জানা = know (k চুপ, কিন্তু লিখতে হবে); no মানে "না"।' },
        { wrong: 'Rite your name.', right: 'Write your name.', why: 'লেখা = write (w চুপ); rite আলাদা শব্দ (আচার-অনুষ্ঠান)।' },
        { wrong: 'He clims the tree.', right: 'He climbs the tree.', why: 'climb-এর শেষে b চুপ, কিন্তু বানানে থাকবে।' },
      ],
      mistakes: [
        { title: 'silent letter উচ্চারণ করা', body: 'বানান দেখে **"ক্‌নাইফ", "ওয়াল্‌ক", "লিস্‌টেন"** বলা ভুল। ঠিক: **নাইফ, ওয়াক, লিসন**।' },
        { title: 'বানানে silent letter বাদ দেওয়া', body: 'শোনার মতো লিখতে গিয়ে **nife, rong, nee** লেখা হয়। মনে রাখো: k**n**ife, **w**rong, **k**nee।' },
      ],
      realLife: 'রোজকার কথায় এই শব্দগুলো সবসময় লাগে: **"I don\'t know."**, **"Please write it down."**, **"I\'ll be there in an hour."**, **"Let\'s go for a walk."** — ঠিক উচ্চারণে বললে কথা স্বাভাবিক শোনায়।',
      revision: [
        'Silent letter = যে অক্ষর লেখা হয় কিন্তু উচ্চারণ হয় না।',
        'kn-এ k (know), wr-এ w (write), শেষের mb-তে b (climb) চুপ।',
        'hour, honest-এ h চুপ; walk, talk-এ l চুপ; listen-এ t চুপ; night-এ gh চুপ।',
        'উচ্চারণে চুপ হলেও বানানে অক্ষরটা লিখতেই হবে।',
      ],
      items: [
        q('mcq', 1, 'sound.silent_letters', { prompt: { bn: '"know" শব্দে কোন অক্ষর উচ্চারণ হয় না?' }, options: ['k', 'n', 'w'], answer: 0, whyWrong: [null, 'n উচ্চারণ হয় — "নো"।', 'w এখানে o-র সঙ্গে মিশে স্বর তৈরি করে।'] }, 'know-তে n-এর আগের **k** চুপ থাকে, তাই বলি "নো"। যেমন: knee (হাঁটু) বলি "নী"।'),
        q('mcq', 1, 'sound.silent_letters', { prompt: { bn: '"hour" শব্দের ঠিক উচ্চারণ কোনটি?' }, options: ['হাওয়ার', 'আওয়ার', 'হৌর'], answer: 1, whyWrong: ['h এখানে চুপ — "হ" বলবে না।', null, 'h চুপ, আর উচ্চারণ "আওয়ার"।'] }, 'hour (ঘণ্টা) শব্দে শুরুর h চুপ, তাই "হ" না বলে সোজা **"আওয়ার"** বলো। যেমন: honest (সৎ) বলি "অনেস্ট"।'),
        q('mcq', 2, 'sound.silent_letters', { prompt: { bn: 'কোন শব্দে b চুপ থাকে?' }, options: ['bat', 'climb', 'baby'], answer: 1, whyWrong: ['bat-এ b উচ্চারণ হয়।', null, 'baby-তে দুটো b-ই উচ্চারণ হয়।'] }, '**climb** (চড়া) শব্দের শেষে mb আছে, সেখানে b চুপ: "ক্লাইম"। bat, baby-তে b শোনা যায়। যেমন: comb (চিরুনি)।'),
        q('mcq', 2, 'sound.silent_letters', { prompt: { bn: '"walk" কীভাবে উচ্চারণ করবে?' }, options: ['ওয়াল্‌ক', 'ওয়াক', 'ভাল্‌ক'], answer: 1, whyWrong: ['l এখানে চুপ।', null, 'w-কে "ভ" বলবে না, আর l চুপ।'] }, 'walk (হাঁটা) শব্দে k-এর আগের l চুপ, আর শুরুতে w, তাই **"ওয়াক"**। যেমন: talk (কথা বলা) বলি "টক"।'),
        q('mcq', 3, 'sound.silent_letters', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['nife', 'knife', 'knif'], answer: 1, whyWrong: ['শুরুর k বাদ গেছে — উচ্চারণে চুপ হলেও লিখতে হয়।', null, 'শেষের e বাদ গেছে।'] }, 'ছুরি হলো **knife**: শুরুর k বলা হয় না, কিন্তু বানানে লিখতেই হয়, আর শেষে e। যেমন: knock (টোকা দেওয়া)।'),
        q('mcq', 3, 'sound.silent_letters', { prompt: { bn: 'কোন শব্দের silent letter বাকিগুলোর থেকে আলাদা?' }, options: ['write', 'wrong', 'knee'], answer: 2, whyWrong: ['write-এ w চুপ — wrong-এর মতোই।', 'wrong-এ w চুপ — write-এর মতোই।', null] }, 'write আর wrong-এ চুপ অক্ষর w, কিন্তু **knee** (হাঁটু) শব্দে চুপ অক্ষর k, তাই এটা আলাদা। যেমন: wrist (কবজি)-এও w চুপ।'),
        q('fill', 1, 'sound.silent_letters', { prompt: { en: 'I ___ the answer.', bn: '"আমি উত্তরটা জানি।"' }, accept: ['know'], options: ['know', 'no', 'now'] }, 'জানা = know; no মানে "না", now মানে "এখন"।'),
        q('fill', 2, 'sound.silent_letters', { prompt: { en: 'Please ___ your name here.', bn: '"এখানে তোমার নাম লেখো।"' }, accept: ['write'] }, 'লেখা = write — w চুপ, কিন্তু বানানে আছে।'),
        q('error', 2, 'sound.silent_letters', { prompt: TAP, segments: ['My answer', 'is', 'rong.'], wrong: 2, fix: 'wrong.' }, 'ভুল = wrong — শুরুর w চুপ, কিন্তু লিখতে হবে।'),
        q('error', 3, 'sound.silent_letters', { prompt: TAP, segments: ['Please', 'lisen', 'to me.'], wrong: 1, fix: 'listen' }, 'শোনা = listen — t চুপ, কিন্তু বানানে আছে।'),
        q('correct', 2, 'sound.silent_letters', { prompt: { en: 'He clims the tree.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He climbs the tree.'] }, 'climb-এর b শোনা না গেলেও বানানে থাকে; আর He একজন বলে শেষে s: **climbs**। যেমন: She combs her hair. (সে চুল আঁচড়ায়।)'),
        q('translate', 1, 'sound.silent_letters', { prompt: { bn: 'আমি জানি না।' }, accept: ['I don\'t know.'] }, 'জানা = know, k চুপ। (I do not know-ও ঠিক।)'),
        q('translate', 3, 'sound.silent_letters', { prompt: { bn: 'আমরা রোজ সন্ধ্যায় হাঁটি।' }, accept: ['We walk every evening.', 'Every evening we walk.', 'We go for a walk every evening.', 'We walk in the evening every day.', 'Every evening we go for a walk.', 'We walk every day in the evening.'] }, 'হাঁটা = walk (l চুপ); রোজ সন্ধ্যায় = every evening।'),
      ],
    }),
  ],
};
