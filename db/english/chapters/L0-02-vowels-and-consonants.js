'use strict';

/**
 * L0-02 Vowels and Consonants. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the five vowel letters and the consonants, vowel sound vs vowel letter (the base for a / an), syllables.
 * The full a / an rule → L0-08.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L0-02-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L0-02',
  level: 0,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'ইংরেজির পাঁচটি স্বরবর্ণ (a, e, i, o, u) আর ২১টি ব্যঞ্জনবর্ণ, স্বরবর্ণ অক্ষর আর স্বরধ্বনির তফাত (a / an-এর ভিত্তি), আর শব্দকে শব্দাংশে (syllable) ভাগ করা।',
    en: 'The five vowel letters and 21 consonants, vowel letter vs vowel sound (the base for a / an), and syllables.',
  },
  prerequisites: ['L0-01'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Vowel and consonant letters', bn: 'স্বরবর্ণ ও ব্যঞ্জনবর্ণ অক্ষর' },
      minutes: 10,
      concepts: ['vowel.letters'],
      learn: 'ইংরেজির ২৬টি অক্ষরের মধ্যে **পাঁচটি স্বরবর্ণ (vowels): a, e, i, o, u** আর বাকি **২১টি ব্যঞ্জনবর্ণ (consonants)**। এই পাঠে শিখব কোনগুলো কোন দলে, আর **y** কেন কখনো কখনো স্বরের কাজ করে।',
      why: 'a না an বসবে, শব্দের বহুবচন কীভাবে হবে (baby → babies), -ing যোগ করলে অক্ষর দ্বিগুণ হবে কি না (run → running) — এমন অনেক নিয়ম স্বরবর্ণ আর ব্যঞ্জনবর্ণের ওপর দাঁড়িয়ে। পরীক্ষার article আর spelling প্রশ্নের গোড়া এটাই।',
      concept: `বাংলায় স্বরবর্ণ ১১টি (অ, আ, ই …) আর ব্যঞ্জনবর্ণ আলাদা তালিকায় (ক, খ, গ …)। ইংরেজিতে আলাদা তালিকা নেই — ২৬টি অক্ষর একটাই লাইনে, তার মধ্যে পাঁচটা স্বরবর্ণ ছড়িয়ে আছে।

স্বরবর্ণ উচ্চারণ করার সময় মুখ খোলা থাকে, হাওয়া কোথাও আটকায় না। ব্যঞ্জনবর্ণে ঠোঁট, দাঁত বা জিভে হাওয়া কোথাও না কোথাও আটকায় — যেমন b-তে ঠোঁট, t-তে জিভ।`,
      explain: `**স্বরবর্ণ (vowels) — ৫টি:** **a, e, i, o, u**

**ব্যঞ্জনবর্ণ (consonants) — ২১টি:** b c d f g h j k l m n p q r s t v w x y z

মনে রাখার সহজ বাক্য: স্বরবর্ণ পাঁচটা — **"a-e-i-o-u"**, বাকি সব ব্যঞ্জনবর্ণ।

**y-এর দুই রূপ:**

| কোথায় | কাজ | উদাহরণ |
|---|---|---|
| শব্দের শুরুতে | ব্যঞ্জনবর্ণ ("ইয়") | **y**es, **y**ellow, **y**oung |
| শব্দের মাঝে বা শেষে | স্বরের কাজ ("ই" / "আই") | m**y**, sk**y**, bab**y**, g**y**m |

**প্রায় প্রতিটি ইংরেজি শব্দে অন্তত একটা স্বরবর্ণ (বা স্বরের কাজ করা y) থাকে।** যেমন cat-এ a, dog-এ o, sky-তে y।

শব্দে স্বরবর্ণ খুঁজে বের করার অভ্যাস করো: b**oo**k (o, o), t**ea**ch**e**r (e, a, e)।`,
      rules: [
        { formula: 'Vowels: a e i o u (5) · Consonants: the other 21', note: 'ইংরেজিতে পাঁচটি স্বরবর্ণ অক্ষর, বাকি ২১টি ব্যঞ্জনবর্ণ।' },
        { formula: 'y: start of word = consonant; middle / end = vowel sound', note: 'yes-এ y ব্যঞ্জন, my বা baby-তে y স্বরের কাজ করে।' },
      ],
      examples: [
        ex('বিড়াল — স্বরবর্ণ a', 'cat', 'c আর t ব্যঞ্জনবর্ণ, a স্বরবর্ণ।'),
        ex('বই — স্বরবর্ণ o, o', 'book', 'b আর k ব্যঞ্জনবর্ণ।'),
        ex('শিক্ষক — স্বরবর্ণ e, a, e', 'teacher', 't, c, h, r ব্যঞ্জনবর্ণ।'),
        ex('হ্যাঁ — y এখানে ব্যঞ্জনবর্ণ', 'yes', 'শব্দের শুরুতে y — "ইয়েস"।'),
        ex('আকাশ — y এখানে স্বরের কাজ করে', 'sky', 'sky-তে a, e, i, o, u নেই, y-ই স্বরের কাজ করে।'),
        ex('ইংরেজিতে পাঁচটি স্বরবর্ণ আছে।', 'There are five vowels in English.'),
      ],
      translate: [
        { bn: 'a একটি স্বরবর্ণ।', en: 'A is a vowel.' },
        { bn: 'b একটি ব্যঞ্জনবর্ণ।', en: 'B is a consonant.' },
        { bn: 'ইংরেজিতে পাঁচটি স্বরবর্ণ আছে।', en: 'There are five vowels in English.' },
        { bn: 'বাকি অক্ষরগুলো ব্যঞ্জনবর্ণ।', en: 'The other letters are consonants.' },
      ],
      rightWrong: [
        { wrong: 'There are seven vowels in English.', right: 'There are five vowels in English.', why: 'স্বরবর্ণ অক্ষর পাঁচটি: a, e, i, o, u।' },
        { wrong: 'B is a vowel.', right: 'B is a consonant.', why: 'b পাঁচটি স্বরবর্ণের মধ্যে নেই — এটা ব্যঞ্জনবর্ণ।' },
        { wrong: 'U is a consonant.', right: 'U is a vowel.', why: 'u পাঁচটি স্বরবর্ণের একটি।' },
      ],
      mistakes: [
        { title: 'বাংলার মতো ১১টি স্বরবর্ণ ভাবা', body: 'বাংলায় স্বরবর্ণ বেশি, ইংরেজিতে অক্ষর হিসেবে মাত্র **পাঁচটি: a, e, i, o, u**। বাকি ২১টি ব্যঞ্জনবর্ণ।' },
        { title: 'y-কে সবসময় ব্যঞ্জনবর্ণ ধরা', body: '**yes**-এ y ব্যঞ্জন, কিন্তু **my, sky, baby**-তে y স্বরের কাজ করে। শব্দের কোথায় আছে দেখে বিচার করো।' },
      ],
      realLife: 'বাচ্চাদের পড়ানো বা প্রতিযোগিতামূলক পরীক্ষার প্রশ্নে প্রায়ই আসে: **"How many vowels are there in the word EDUCATION?"** — উত্তর: E, U, A, I, O — পাঁচটা। শব্দ দেখে স্বরবর্ণ গোনার অভ্যাস এখানে কাজে লাগে।',
      revision: [
        'স্বরবর্ণ পাঁচটি: a, e, i, o, u; বাকি ২১টি ব্যঞ্জনবর্ণ।',
        'শব্দের শুরুতে y ব্যঞ্জন (yes); মাঝে বা শেষে স্বরের কাজ করে (my, baby)।',
        'প্রায় প্রতিটি শব্দে অন্তত একটা স্বরবর্ণ বা স্বরের কাজ করা y থাকে।',
      ],
      items: [
        q('mcq', 1, 'vowel.letters', { prompt: { bn: 'ইংরেজিতে কতগুলো স্বরবর্ণ অক্ষর?' }, options: ['5', '7', '11'], answer: 0, whyWrong: [null, 'সাতটি নয় — a, e, i, o, u।', '১১টি বাংলার স্বরবর্ণের সংখ্যা, ইংরেজির নয়।'] }, 'ইংরেজিতে স্বরবর্ণ (vowel) অক্ষর **5**টি: a, e, i, o, u; বাকিগুলো ব্যঞ্জনবর্ণ। যেমন: cup শব্দে স্বরবর্ণ u।'),
        q('mcq', 1, 'vowel.letters', { prompt: { bn: 'কোনটি স্বরবর্ণ?' }, options: ['b', 'o', 't'], answer: 1, whyWrong: ['b ব্যঞ্জনবর্ণ।', null, 't ব্যঞ্জনবর্ণ।'] }, 'a, e, i, o, u হলো স্বরবর্ণ, তাই এখানে **o** স্বরবর্ণ; b আর t তালিকায় নেই। যেমন: pin শব্দে স্বরবর্ণ i।'),
        q('mcq', 1, 'vowel.letters', { prompt: { bn: 'কোনটি ব্যঞ্জনবর্ণ?' }, options: ['e', 'u', 'k'], answer: 2, whyWrong: ['e স্বরবর্ণ।', 'u স্বরবর্ণ।', null] }, 'a, e, i, o, u ছাড়া বাকি অক্ষর ব্যঞ্জনবর্ণ, তাই **k** ব্যঞ্জনবর্ণ। যেমন: m-ও একটা ব্যঞ্জনবর্ণ।'),
        q('mcq', 2, 'vowel.letters', { prompt: { bn: '"pen" শব্দে স্বরবর্ণ কোনটি?' }, options: ['p', 'e', 'n'], answer: 1, whyWrong: ['p ব্যঞ্জনবর্ণ।', null, 'n ব্যঞ্জনবর্ণ।'] }, 'pen শব্দের p, e, n-এর মধ্যে শুধু **e** পাঁচটি স্বরবর্ণে (a, e, i, o, u) পড়ে। যেমন: bag শব্দে স্বরবর্ণ a।'),
        q('mcq', 2, 'vowel.letters', { prompt: { bn: 'কোন শব্দে y স্বরের কাজ করছে?' }, options: ['yes', 'yellow', 'sky'], answer: 2, whyWrong: ['yes-এর শুরুতে y — ব্যঞ্জন।', 'yellow-র শুরুতে y — ব্যঞ্জন।', null] }, 'sky-তে অন্য স্বরবর্ণ নেই; শেষের y "আই" আওয়াজে স্বরের কাজ করে।'),
        q('mcq', 3, 'vowel.letters', { prompt: { bn: '"EDUCATION" শব্দে কতগুলো স্বরবর্ণ অক্ষর?' }, options: ['3', '4', '5'], answer: 2, whyWrong: ['তিনটির বেশি আছে — E, U, A, I, O।', 'আবার গোনো: E, U, A, I, O।', null] }, 'EDUCATION-এ স্বরবর্ণ E, U, A, I, O, মোট **5**টি; পাঁচটা স্বরবর্ণই একবার করে আছে। যেমন: orange শব্দে তিনটি: o, a, e।'),
        q('fill', 1, 'vowel.letters', { prompt: { en: 'a, e, i, ___, u', bn: 'বাদ পড়া স্বরবর্ণটি লেখো।' }, accept: ['o'], options: ['o', 'y', 'w'] }, 'স্বরবর্ণের ক্রম a, e, i, o, u, তাই i আর u-এর মাঝে বাদ পড়েছে **o**। যেমন: dog শব্দের মাঝের অক্ষর এই o।'),
        q('fill', 2, 'vowel.letters', { prompt: { en: 'B is a ___.', bn: '"b একটি ব্যঞ্জনবর্ণ।"' }, accept: ['consonant'], options: ['consonant', 'vowel'] }, 'b অক্ষরটি a, e, i, o, u-এর মধ্যে নেই, তাই এটা **consonant** (ব্যঞ্জনবর্ণ)। যেমন: D is a consonant. (D একটি ব্যঞ্জনবর্ণ।)'),
        q('error', 2, 'vowel.letters', { prompt: TAP, segments: ['There are', 'seven', 'vowels in English.'], wrong: 1, fix: 'five' }, 'স্বরবর্ণ অক্ষর a, e, i, o, u, গুনলে পাঁচটি, তাই seven নয়, **five**। যেমন: A week has seven days. (এক সপ্তাহে সাত দিন।)'),
        q('error', 3, 'vowel.letters', { prompt: TAP, segments: ['A, E and U', 'are vowels, but', 'O is a consonant.'], wrong: 2, fix: 'O is also a vowel.' }, 'O পাঁচটি স্বরবর্ণের (a, e, i, o, u) একটি, তাই একে consonant বলা ভুল: **O is also a vowel.** যেমন: I is a vowel too. (I-ও স্বরবর্ণ।)'),
        q('order', 1, 'vowel.letters', { prompt: { bn: 'স্বরবর্ণগুলো বর্ণমালার ক্রমে সাজাও।' }, answer: ['a', 'e', 'i', 'o', 'u'] }, 'বর্ণমালায় এরা পরপর আসে না, কিন্তু আগে-পরে ধরলে ক্রম **a, e, i, o, u**। যেমন: b, c, d ব্যঞ্জনবর্ণগুলোর ক্রম।'),
        q('translate', 2, 'vowel.letters', { prompt: { bn: 'ইংরেজিতে পাঁচটি স্বরবর্ণ আছে।' }, accept: ['There are five vowels in English.', 'There are 5 vowels in English.', 'English has five vowels.', 'English has 5 vowels.'] }, 'কিছু "আছে" জানাতে **There are** বলা যায়, পাঁচটি বলে vowels-এ s বসে। যেমন: There are seven days in a week. (এক সপ্তাহে সাতটি দিন আছে।)'),
        q('build', 3, 'vowel.letters', { prompt: { bn: 'এই শব্দগুলো দিয়ে বাক্য লেখো: consonant / is / a / T' }, accept: ['T is a consonant.'] }, 'যার কথা বলছি সেই T আগে, তারপর **is**, আর একটা ব্যঞ্জনবর্ণ বলে a consonant। যেমন: E is a vowel. (E একটি স্বরবর্ণ।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Vowel sound vs vowel letter', bn: 'স্বরধ্বনি বনাম স্বরবর্ণ অক্ষর' },
      minutes: 15,
      concepts: ['vowel.sound_vs_letter'],
      learn: 'একটা শব্দ **স্বরবর্ণ অক্ষর** দিয়ে শুরু হলেও তার প্রথম **আওয়াজ** ব্যঞ্জনের হতে পারে (university — "ইউ"), আবার ব্যঞ্জনবর্ণ দিয়ে শুরু হলেও প্রথম আওয়াজ স্বরের হতে পারে (hour — "আ")। এই পাঠে এই তফাতটা ধরব — এটাই a / an-এর আসল চাবি।',
      why: 'পরীক্ষায় article-এর প্রশ্নে সবচেয়ে বেশি ভুল হয় এখানেই: **a university, an hour, an MLA, a one-rupee coin**। অক্ষর দেখে নয়, প্রথম **আওয়াজ** শুনে বিচার করতে হয়। এই অধ্যায় সেই অভ্যাস তৈরি করবে।',
      concept: `L0-01-এ দেখেছ, অক্ষর আর তার আওয়াজ সবসময় এক নয়। এখানে সেটাই শব্দের **প্রথম আওয়াজে** প্রয়োগ করব।

**umbrella** — u দিয়ে শুরু, প্রথম আওয়াজ "আ" — **স্বরধ্বনি**।
**university** — u দিয়ে শুরু, কিন্তু প্রথম আওয়াজ "ইউ" — "ইয়"-এর মতো, অর্থাৎ **ব্যঞ্জনধ্বনি**।

অক্ষর এক, আওয়াজ আলাদা।`,
      explain: `**প্রশ্ন: শব্দটা মুখে বললে প্রথম আওয়াজ কী?**

**স্বরবর্ণ অক্ষর, কিন্তু ব্যঞ্জনধ্বনি ("ইউ" / "ওয়"):**

| শব্দ | প্রথম আওয়াজ |
|---|---|
| **u**niversity, **u**niform, **u**seful, **E**uropean | "ইউ" (y-এর মতো) |
| **o**ne, **o**nce | "ওয়" (w-এর মতো) |

**ব্যঞ্জনবর্ণ অক্ষর, কিন্তু স্বরধ্বনি:**

| শব্দ | কেন |
|---|---|
| **h**our, **h**onest, **h**onour, **h**eir | h চুপ — প্রথম আওয়াজ "আ" / "অ" |
| **M**LA, **M**P, **F**IR, **S**DO, **X**-ray | অক্ষরের **নাম** দিয়ে পড়া হয়: "এম", "এফ", "এস", "এক্স" — স্বরধ্বনি |

**কিন্তু:** **U**N, **U**PSC — "ইউ" দিয়ে শুরু, তাই ব্যঞ্জনধ্বনি।

**কেন জরুরি:** স্বরধ্বনির আগে **an**, ব্যঞ্জনধ্বনির আগে **a**:
a **u**niversity, an **u**mbrella, an **h**our, a **h**ouse, an **M**LA, a **o**ne-way road।

(a / an-এর পুরো নিয়ম L0-08-এ — এখানে শুধু আওয়াজ চেনার অভ্যাস।)`,
      rules: [
        { formula: 'Judge by the first SOUND, not the first letter', note: 'অক্ষর দেখে নয়, শব্দের প্রথম আওয়াজ শুনে স্বর না ব্যঞ্জন বিচার করো।' },
        { formula: 'u = "you" sound, one = "w" sound → consonant sound', note: 'university, uniform, one — স্বরবর্ণ দিয়ে শুরু হলেও ব্যঞ্জনধ্বনি।' },
        { formula: 'silent h, letter-name abbreviations (MLA, FIR) → vowel sound', note: 'hour, honest, MLA — ব্যঞ্জনবর্ণ দিয়ে শুরু হলেও স্বরধ্বনি।' },
      ],
      examples: [
        ex('একটা বিশ্ববিদ্যালয়', 'a university', 'প্রথম আওয়াজ "ইউ" — ব্যঞ্জনধ্বনি।'),
        ex('একটা ছাতা', 'an umbrella', 'প্রথম আওয়াজ "আ" — স্বরধ্বনি।'),
        ex('এক ঘণ্টা', 'an hour', 'h চুপ — প্রথম আওয়াজ "আ"।'),
        ex('একটা বাড়ি', 'a house', 'h উচ্চারণ হয় — ব্যঞ্জনধ্বনি।'),
        ex('একজন বিধায়ক', 'an MLA', 'পড়া হয় "এম-এল-এ" — প্রথম আওয়াজ "এ"।'),
        ex('একটা একমুখী রাস্তা', 'a one-way road', 'one-এর প্রথম আওয়াজ "ওয়" — ব্যঞ্জনধ্বনি।'),
      ],
      translate: [
        { bn: 'সে একজন সৎ মানুষ।', en: 'He is an honest man.', note: 'honest-এর h চুপ — স্বরধ্বনি।' },
        { bn: 'এটা একটা ইউনিফর্ম।', en: 'This is a uniform.', note: 'uniform — "ইউ" আওয়াজ।' },
        { bn: 'আমি এক ঘণ্টা অপেক্ষা করলাম।', en: 'I waited for an hour.' },
        { bn: 'তিনি একজন এমপি।', en: 'He is an MP.', note: 'MP — "এম-পি", প্রথম আওয়াজ "এ"।' },
      ],
      rightWrong: [
        { wrong: 'She studies in an university.', right: 'She studies in a university.', why: 'university-র প্রথম আওয়াজ "ইউ" — ব্যঞ্জনধ্বনি, তাই a।' },
        { wrong: 'I waited for a hour.', right: 'I waited for an hour.', why: 'hour-এর h চুপ — প্রথম আওয়াজ স্বরের, তাই an।' },
        { wrong: 'He is a MLA.', right: 'He is an MLA.', why: 'MLA পড়া হয় "এম-এল-এ" — প্রথম আওয়াজ স্বরের।' },
      ],
      mistakes: [
        { title: 'প্রথম অক্ষর দেখে বিচার করা', body: 'u দেখেই স্বরধ্বনি ভাবলে **an university** লিখে ফেলবে। শব্দটা মুখে বলো — "ইউনিভার্সিটি" — প্রথম আওয়াজ "ইয়"-এর মতো, তাই **a university**।' },
        { title: 'সংক্ষিপ্ত নাম (abbreviation) ভুল পড়া', body: '**MLA, FIR, SDO** অক্ষরের নামে পড়া হয় — "এম", "এফ", "এস" — সবই স্বরধ্বনিতে শুরু। তাই **an MLA, an FIR**। কিন্তু **a BDO** ("বি"), **a UN officer** ("ইউ")।' },
      ],
      realLife: 'থানায় অভিযোগ: **"I want to file an FIR."** অফিসে: **"He is an IAS officer."** ট্রেনে: **"It is a one-way ticket."** — এই বাক্যগুলো রোজ শোনা যায়; ঠিক a / an বসাতে প্রথম আওয়াজ শোনার অভ্যাস লাগে।',
      revision: [
        'স্বর না ব্যঞ্জন — অক্ষর দেখে নয়, প্রথম আওয়াজ শুনে বিচার করো।',
        'university, uniform, one — স্বরবর্ণ অক্ষর, কিন্তু ব্যঞ্জনধ্বনি।',
        'hour, honest — h চুপ, তাই স্বরধ্বনি।',
        'MLA, FIR, MP — অক্ষরের নামে পড়া হয়, প্রথম আওয়াজ স্বরের।',
      ],
      items: [
        q('mcq', 1, 'vowel.sound_vs_letter', { prompt: { bn: '"hour" শব্দের প্রথম আওয়াজ কী ধরনের?' }, options: ['স্বরধ্বনি', 'ব্যঞ্জনধ্বনি', 'কোনো আওয়াজ নেই'], answer: 0, whyWrong: [null, 'h এখানে চুপ — প্রথম আওয়াজ "আ"।', 'h চুপ হলেও শব্দটা "আ" আওয়াজ দিয়ে শুরু হয়।'] }, 'hour — h চুপ, প্রথম আওয়াজ "আ" — স্বরধ্বনি।'),
        q('mcq', 1, 'vowel.sound_vs_letter', { prompt: { bn: '"university" শব্দের প্রথম আওয়াজ কী ধরনের?' }, options: ['স্বরধ্বনি', 'ব্যঞ্জনধ্বনি', 'চুপ অক্ষর'], answer: 1, whyWrong: ['u অক্ষর স্বরবর্ণ, কিন্তু আওয়াজ "ইউ" — "ইয়"-এর মতো।', null, 'u এখানে চুপ নয় — "ইউ" বলা হয়।'] }, 'university অক্ষরে u দিয়ে শুরু হলেও বলার সময় প্রথম আওয়াজ "ইউ", যেটা **ব্যঞ্জনধ্বনি**। যেমন: a uniform (একটা ইউনিফর্ম)।'),
        q('mcq', 2, 'vowel.sound_vs_letter', { prompt: { bn: 'কোন শব্দটি স্বরধ্বনি দিয়ে শুরু হয়?' }, options: ['uniform', 'umbrella', 'useful'], answer: 1, whyWrong: ['uniform — "ইউ" আওয়াজ, ব্যঞ্জনধ্বনি।', null, 'useful — "ইউ" আওয়াজ, ব্যঞ্জনধ্বনি।'] }, '**umbrella** (ছাতা) বলতে প্রথম আওয়াজ "আ", স্বরধ্বনি; uniform আর useful শুরু হয় "ইউ" দিয়ে। যেমন: uncle (কাকা)।'),
        q('mcq', 2, 'vowel.sound_vs_letter', { prompt: { bn: 'কোন শব্দটি ব্যঞ্জনবর্ণ অক্ষরে শুরু, কিন্তু প্রথম আওয়াজ স্বরের?' }, options: ['house', 'honest', 'horse'], answer: 1, whyWrong: ['house-এ h উচ্চারণ হয়।', null, 'horse-এ h উচ্চারণ হয়।'] }, '**honest** (সৎ) লেখা শুরু হয় ব্যঞ্জনবর্ণ h দিয়ে, কিন্তু h চুপ, তাই আওয়াজ "অ"; house, horse-এ h শোনা যায়। যেমন: hour (ঘণ্টা)।'),
        q('mcq', 3, 'vowel.sound_vs_letter', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['a MLA', 'an MLA', 'an BDO'], answer: 1, whyWrong: ['MLA "এম" দিয়ে পড়া হয় — স্বরধ্বনি, তাই an।', null, 'BDO "বি" দিয়ে পড়া হয় — ব্যঞ্জনধ্বনি, তাই a।'] }, 'MLA = "এম-এল-এ", প্রথম আওয়াজ স্বরের — an MLA।'),
        q('mcq', 3, 'vowel.sound_vs_letter', { prompt: { bn: 'কোন জোড়াটি পুরোপুরি ঠিক?' }, options: ['a one-way road, an hour', 'an one-way road, a hour', 'a one-way road, a hour'], answer: 0, whyWrong: [null, 'one-এর আওয়াজ "ওয়" (a), hour-এর h চুপ (an) — দুটোই উল্টো।', 'hour-এর h চুপ — an hour।'] }, 'one — "ওয়" আওয়াজ → a; hour — h চুপ → an।'),
        q('fill', 1, 'vowel.sound_vs_letter', { prompt: { en: 'I waited for ___ hour.', bn: 'a না an?' }, accept: ['an'], options: ['a', 'an'] }, 'hour-এর h চুপ, তাই প্রথম আওয়াজ "আ", মানে স্বরধ্বনি; স্বরধ্বনির আগে **an** বসে। যেমন: an honest boy (একজন সৎ ছেলে)।'),
        q('fill', 2, 'vowel.sound_vs_letter', { prompt: { en: 'She studies in ___ university.', bn: 'a না an?' }, accept: ['a'], options: ['a', 'an'] }, 'university বানানে u দিয়ে শুরু, কিন্তু আওয়াজ "ইউ" (ব্যঞ্জনধ্বনি), তাই **a**; শুধু অক্ষর দেখে an বসিয়ো না। যেমন: a European country (একটি ইউরোপীয় দেশ)।'),
        q('fill', 3, 'vowel.sound_vs_letter', { prompt: { en: 'He filed ___ FIR at the police station.', bn: 'a না an?' }, accept: ['an'], options: ['a', 'an'] }, 'FIR — "এফ" দিয়ে পড়া হয়, স্বরধ্বনি — an।'),
        q('error', 2, 'vowel.sound_vs_letter', { prompt: TAP, segments: ['He is', 'a honest', 'man.'], wrong: 1, fix: 'an honest' }, 'honest-এর h চুপ, বলি "অনেস্ট", তাই স্বরধ্বনির আগে **an honest** হবে, a নয়। যেমন: We waited for an hour. (আমরা এক ঘণ্টা অপেক্ষা করলাম।)'),
        q('error', 3, 'vowel.sound_vs_letter', { prompt: TAP, segments: ['Every student wears', 'an uniform', 'to school.'], wrong: 1, fix: 'a uniform' }, 'uniform শুরু হয় "ইউ" আওয়াজে, যেটা ব্যঞ্জনধ্বনি, তাই u থাকলেও **a uniform**। যেমন: This is a useful book. (এটা একটা কাজের বই।)'),
        q('correct', 2, 'vowel.sound_vs_letter', { prompt: { en: 'I waited for a hour.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I waited for an hour.'] }, 'hour বলতে h শোনা যায় না, শব্দটা "আওয়ার" দিয়ে শুরু, তাই **an hour**। যেমন: He is an honest man. (তিনি একজন সৎ মানুষ।)'),
        q('translate', 3, 'vowel.sound_vs_letter', { prompt: { bn: 'তিনি একজন সৎ অফিসার।' }, accept: ['He is an honest officer.', 'She is an honest officer.'] }, 'honest-এর h চুপ, প্রথম আওয়াজ স্বরের, তাই **an honest officer**; h দেখে a বসিয়ো না। যেমন: It takes an hour. (এতে এক ঘণ্টা লাগে।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Syllables', bn: 'শব্দাংশ (Syllable)' },
      minutes: 12,
      concepts: ['vowel.syllables'],
      learn: 'লম্বা ইংরেজি শব্দ পড়তে আর বানান মনে রাখতে সবচেয়ে কাজের কৌশল — শব্দকে **শব্দাংশে (syllable)** ভাগ করা। এই পাঠে শিখব syllable কী, কীভাবে গুনবে, আর শব্দের কোন অংশে জোর (stress) পড়ে।',
      why: '**examination, government, responsibility** — এমন লম্বা শব্দের বানান একবারে মনে রাখা কঠিন। ছোট ছোট টুকরো করে পড়লে (ex-am-i-na-tion) বানান আর উচ্চারণ দুটোই সহজ হয়। spelling-এর প্রশ্নে ভুল কমে, আর কথা বলার সময় শব্দটা স্পষ্ট হয়।',
      concept: `বাংলায় "পরীক্ষা" বললে মুখ তিনবার খোলে: প-রী-ক্ষা। প্রতিটা টুকরো একটা **শব্দাংশ**।

ইংরেজিতেও তাই: **syllable** = শব্দের এমন এক টুকরো যেটা এক নিঃশ্বাসে বলা যায় এবং যার মধ্যে **একটা স্বরধ্বনি** থাকে।

cat — ১টি syllable। pen-cil — ২টি। ba-na-na — ৩টি।`,
      explain: `**Syllable গোনার উপায়:**

1. শব্দটা জোরে, ধীরে বলো।
2. প্রতিবার যতবার একটা **স্বরধ্বনি** শুনছ, ততগুলো syllable।
3. হাত থুতনির নিচে রাখো — প্রতিটা syllable-এ থুতনি একবার নামে।

| শব্দ | ভাগ | সংখ্যা |
|---|---|---|
| book | book | ১ |
| water | wa-ter | ২ |
| teacher | tea-cher | ২ |
| computer | com-pu-ter | ৩ |
| education | ed-u-ca-tion | ৪ |
| examination | ex-am-i-na-tion | ৫ |

**সাবধান — অক্ষর গুনবে না, আওয়াজ গুনবে:**
- **make**-এ দুটো স্বরবর্ণ (a, e), কিন্তু শেষের e চুপ — ১টি syllable।
- **boat**-এ o আর a মিলে একটাই আওয়াজ — ১টি syllable।

**জোর (stress):** লম্বা শব্দে একটা syllable একটু জোরে বলা হয়: **TEA**-cher, com-**PU**-ter, ed-u-**CA**-tion। জোর ভুল জায়গায় পড়লে শ্রোতা শব্দটা চিনতে পারে না।`,
      rules: [
        { formula: 'syllables = number of vowel SOUNDS', note: 'যতগুলো স্বরধ্বনি শোনা যায়, ততগুলো syllable — স্বরবর্ণ অক্ষর গুনবে না।' },
        { formula: 'silent final e (make) and vowel pairs (boat) = one sound', note: 'শেষের চুপ e বা পাশাপাশি দুটো স্বরবর্ণ অনেক সময় একটাই আওয়াজ।' },
      ],
      examples: [
        ex('বই — ১টি syllable', 'book', 'oo মিলে একটা আওয়াজ।'),
        ex('পেনসিল — ২টি syllable', 'pen-cil'),
        ex('কলা — ৩টি syllable', 'ba-na-na'),
        ex('কম্পিউটার — ৩টি syllable', 'com-pu-ter', 'জোর PU-তে।'),
        ex('শিক্ষা — ৪টি syllable', 'ed-u-ca-tion', 'জোর CA-তে।'),
        ex('তৈরি করা — ১টি syllable', 'make', 'শেষের e চুপ — তাই দুটো স্বরবর্ণ হলেও একটাই syllable।'),
      ],
      translate: [
        { bn: 'আমার একটা কম্পিউটার আছে।', en: 'I have a computer.', note: 'com-pu-ter — জোর মাঝখানে।' },
        { bn: 'পরীক্ষাটা কাল।', en: 'The examination is tomorrow.', note: 'ex-am-i-na-tion — পাঁচটা টুকরো।' },
        { bn: 'শিক্ষা গুরুত্বপূর্ণ।', en: 'Education is important.' },
        { bn: 'আমাদের শিক্ষক দয়ালু।', en: 'Our teacher is kind.' },
      ],
      rightWrong: [
        { wrong: 'The examnation is tomorrow.', right: 'The examination is tomorrow.', why: 'ex-am-i-na-tion — টুকরো করে পড়লে বাদ পড়া i ধরা পড়ে।' },
        { wrong: 'Our goverment is new.', right: 'Our government is new.', why: 'gov-ern-ment — মাঝের "ern" টুকরোর n বাদ দিও না।' },
        { wrong: 'I bought a new computor.', right: 'I bought a new computer.', why: 'com-pu-ter — শেষ টুকরো ter।' },
      ],
      mistakes: [
        { title: 'স্বরবর্ণ অক্ষর গুনে syllable গোনা', body: '**make**-এ a আর e — কিন্তু e চুপ, তাই ১টি syllable। **boat**-এ o আর a — একটাই আওয়াজ। সবসময় মুখে বলে আওয়াজ গোনো।' },
        { title: 'লম্বা শব্দের মাঝের টুকরো বাদ দেওয়া', body: 'তাড়াতাড়ি বলতে গিয়ে **govt-ment, examnation, diffrent** লিখে ফেলা হয়। টুকরো করে বানান করো: **gov-ern-ment, ex-am-i-na-tion, dif-fer-ent**।' },
      ],
      realLife: 'চাকরির ইন্টারভিউয়ে **"responsibility", "administration", "development"**-এর মতো লম্বা শব্দ বলতে হয়। টুকরো করে অনুশীলন করো — **re-spon-si-bil-i-ty** — তাহলে আটকাবে না, আর ফর্মে বানানও ঠিক হবে।',
      revision: [
        'Syllable = শব্দের এক টুকরো, যাতে একটা স্বরধ্বনি থাকে।',
        'অক্ষর নয়, স্বরধ্বনি গুনে syllable গোনো (make = ১, boat = ১)।',
        'লম্বা শব্দ টুকরো করে বানান করো: ex-am-i-na-tion, gov-ern-ment।',
        'লম্বা শব্দে একটা syllable-এ জোর পড়ে: com-PU-ter, ed-u-CA-tion।',
      ],
      items: [
        q('mcq', 1, 'vowel.syllables', { prompt: { bn: '"pencil" শব্দে কতগুলো syllable?' }, options: ['1', '2', '3'], answer: 1, whyWrong: ['pen-cil — দুটো টুকরো।', null, 'তিনটে স্বরধ্বনি নেই — pen-cil।'] }, 'pencil বলতে দুবার স্বরের আওয়াজ আসে: **pen-cil**, তাই দুটি syllable (শব্দের এক ঝোঁকে বলা টুকরো)। যেমন: table-ও দুই টুকরো, ta-ble।'),
        q('mcq', 1, 'vowel.syllables', { prompt: { bn: '"book" শব্দে কতগুলো syllable?' }, options: ['1', '2', '3'], answer: 0, whyWrong: [null, 'oo মিলে একটাই আওয়াজ।', 'book এক নিঃশ্বাসে একবারই বলা হয়।'] }, 'book-এ দুটো o মিলে একটাই আওয়াজ "উ", তাই syllable (এক ঝোঁকে বলা টুকরো) মাত্র **1**টি। যেমন: tree-ও এক টুকরো।'),
        q('mcq', 2, 'vowel.syllables', { prompt: { bn: '"banana" শব্দটি কীভাবে ভাগ হয়?' }, options: ['ban-ana', 'ba-na-na', 'b-an-an-a'], answer: 1, whyWrong: ['এখানে দুটো ভাগ, কিন্তু তিনটে স্বরধ্বনি আছে।', null, 'b একা কোনো syllable নয় — স্বরধ্বনি নেই।'] }, 'banana বলতে তিনবার স্বরধ্বনি আসে, তাই তিন টুকরো: **ba-na-na**। যেমন: tomato ভাগ হয় to-ma-to।'),
        q('mcq', 2, 'vowel.syllables', { prompt: { bn: '"make" শব্দে কতগুলো syllable?' }, options: ['1', '2', '3'], answer: 0, whyWrong: [null, 'দুটো স্বরবর্ণ অক্ষর আছে, কিন্তু শেষের e চুপ।', 'make এক নিঃশ্বাসে একবারই বলা হয়।'] }, 'make-এর শেষের e চুপ, তাই স্বরের আওয়াজ একটাই আর syllable (এক ঝোঁকে বলা টুকরো) **1**টি। যেমন: home (বাড়ি)।'),
        q('mcq', 3, 'vowel.syllables', { prompt: { bn: '"examination" শব্দে কতগুলো syllable?' }, options: ['4', '5', '6'], answer: 1, whyWrong: ['আবার বলো: ex-am-i-na-tion।', null, 'tion একটাই syllable — "শন"।'] }, 'এক এক ঝোঁকে বলো: **ex-am-i-na-tion**, পাঁচটা টুকরো; শেষের tion একসঙ্গে "শন"। যেমন: in-for-ma-tion চার টুকরো।'),
        q('mcq', 3, 'vowel.syllables', { prompt: { bn: '"computer" শব্দে জোর (stress) কোন অংশে?' }, options: ['COM-pu-ter', 'com-PU-ter', 'com-pu-TER'], answer: 1, whyWrong: ['প্রথম টুকরোয় জোর দিলে "কমপিউটার" অস্বাভাবিক শোনায়।', null, 'শেষ টুকরোয় জোর পড়ে না।'] }, 'computer বলার সময় মাঝের টুকরো PU সবচেয়ে জোরে আর স্পষ্ট শোনায়: **com-PU-ter**। যেমন: to-MOR-row (আগামীকাল)-তেও জোর মাঝে।'),
        q('fill', 1, 'vowel.syllables', { prompt: { en: 'pen-___', bn: '"pencil" শব্দের দ্বিতীয় টুকরোটি লেখো।' }, accept: ['cil'], options: ['cil', 'sil', 'cel'] }, 'pencil শব্দটা ভাগ হয় pen আর **cil**, এখানে c-এর আওয়াজ "স"। যেমন: window ভাগ হয় win-dow।'),
        q('order', 2, 'vowel.syllables', { prompt: { bn: '"computer" শব্দের টুকরোগুলো সাজাও।' }, answer: ['com', 'pu', 'ter'] }, 'computer বলার ক্রমেই টুকরো বসে: **com-pu-ter**। যেমন: September ভাগ হয় Sep-tem-ber।'),
        q('order', 3, 'vowel.syllables', { prompt: { bn: '"education" শব্দের টুকরোগুলো সাজাও।' }, answer: ['ed', 'u', 'ca', 'tion'] }, 'education (শিক্ষা) বলো ধাপে ধাপে: **ed-u-ca-tion**, শেষে tion "শন"। যেমন: ho-li-day (ছুটি) তিন টুকরো।'),
        q('error', 2, 'vowel.syllables', { prompt: TAP, segments: ['The', 'examnation', 'is tomorrow.'], wrong: 1, fix: 'examination' }, 'ঠিক বানান **examination**: টুকরো করে ex-am-i-na-tion লিখলে m-এর পরের i বাদ পড়ে না। যেমন: in-vi-ta-tion (নিমন্ত্রণ)।'),
        q('error', 3, 'vowel.syllables', { prompt: TAP, segments: ['The state', 'goverment', 'runs this school.'], wrong: 1, fix: 'government' }, 'বলার সময় n প্রায় শোনা যায় না, কিন্তু govern (শাসন করা) থেকে শব্দটা, তাই **government**। যেমন: en-vi-ron-ment (পরিবেশ)-এও n আছে।'),
        q('correct', 2, 'vowel.syllables', { prompt: { en: 'I bought a new computor.', bn: 'বানান ঠিক করে লেখো।' }, accept: ['I bought a new computer.'] }, 'শেষ টুকরোটা বানানে **ter**, tor নয়: com-pu-ter; আওয়াজ শুনে or লিখে ফেলা সহজ। যেমন: He is a good player. (সে ভালো খেলোয়াড়।)'),
        q('translate', 2, 'vowel.syllables', { prompt: { bn: 'পরীক্ষাটা কাল।' }, accept: ['The examination is tomorrow.', 'The exam is tomorrow.'] }, 'পরীক্ষা হলো **examination**, ছোট করে exam; পরীক্ষা কাল, তাই is tomorrow। যেমন: The meeting is today. (সভাটা আজ।)'),
      ],
    }),
  ],
};
