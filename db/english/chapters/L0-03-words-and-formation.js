'use strict';

/**
 * L0-03 Words and Their Formation. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: root words, common prefixes (un-, dis-, im-/in-/il-/ir-, re-, mis-, pre-), common suffixes (-er, -ness, -ful,
 * -less, -ly, -ment, -tion) with spelling changes, compound words and word families. Exam focus: antonyms by prefix,
 * one-word substitution basics, spelling.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L0-03-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L0-03',
  level: 0,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'মূল শব্দের আগে উপসর্গ (prefix) আর পরে প্রত্যয় (suffix) জুড়ে কীভাবে নতুন শব্দ তৈরি হয়, বানানে কী বদলায়, আর দুটো শব্দ জুড়ে যৌগিক শব্দ ও শব্দ-পরিবার।',
    en: 'How prefixes and suffixes build new words from a root, the spelling changes, compound words and word families.',
  },
  prerequisites: ['L0-02'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Prefixes', bn: 'উপসর্গ (Prefix)' },
      minutes: 15,
      concepts: ['word.prefix'],
      learn: 'শব্দের **আগে** কয়েকটা অক্ষর জুড়ে মানে বদলে দেওয়া যায় — এদের বলে **prefix (উপসর্গ)**। এই পাঠে শিখব সবচেয়ে কাজের prefix-গুলো: **un-, dis-, in-/im-/il-/ir-, re-, mis-, pre-** — আর কীভাবে এগুলো দিয়ে বিপরীত শব্দ (antonym) তৈরি হয়।',
      why: 'পরীক্ষায় **antonym** প্রশ্নের বড় অংশ prefix দিয়ে তৈরি: happy → unhappy, possible → impossible, legal → illegal। কোন শব্দে কোন prefix বসে জানলে এক শব্দ শিখে দুটো শব্দ শেখা হয়ে যায়, আর অচেনা শব্দের মানেও আন্দাজ করা যায়।',
      concept: `বাংলাতেও উপসর্গ আছে: **সুখ → অসুখ**, **জানা → অজানা**, **মান → অপমান**। "অ" বা "অপ" জুড়ে মানে উল্টে গেল।

ইংরেজিতে ঠিক তেমনি: **happy → unhappy** (অসুখী), **like → dislike** (অপছন্দ করা)।

Prefix জুড়লে **মূল শব্দের বানান বদলায় না** — শুধু সামনে জুড়ে যায়: un + necessary = **unnecessary** (দুটো n)।`,
      explain: `**কাজের prefix-গুলো:**

| Prefix | মানে | উদাহরণ |
|---|---|---|
| **un-** | না, উল্টো | happy → **un**happy, kind → **un**kind, lock → **un**lock |
| **dis-** | না, উল্টো | like → **dis**like, agree → **dis**agree, honest → **dis**honest |
| **in-** | না | correct → **in**correct, complete → **in**complete |
| **im-** (p, m, b-এর আগে) | না | possible → **im**possible, polite → **im**polite, mature → **im**mature |
| **il-** (l-এর আগে) | না | legal → **il**legal, literate → **il**literate |
| **ir-** (r-এর আগে) | না | regular → **ir**regular, responsible → **ir**responsible |
| **re-** | আবার | write → **re**write, check → **re**check |
| **mis-** | ভুলভাবে | use → **mis**use, understand → **mis**understand |
| **pre-** | আগে | pay → **pre**pay, view → **pre**view |

**im / il / ir-এর কৌশল:** পরের অক্ষর দেখো — p/m/b হলে **im**, l হলে **il**, r হলে **ir**। বাকিগুলোতে সাধারণত **in** বা **un**।

**বানান:** prefix জুড়লে কোনো অক্ষর বাদ যায় না: **dis + satisfied = dissatisfied** (দুটো s), **mis + spell = misspell**, **il + legal = illegal** (দুটো l)।

**অচেনা শব্দের মানে আন্দাজ:** পরীক্ষায় এমন শব্দ আসতে পারে যা আগে দেখোনি। তখন শব্দটা ভেঙে দেখো — সামনে চেনা prefix আছে কি না। যেমন **unemployed** = un (না) + employed (চাকরিতে আছে) = যার চাকরি নেই, বেকার। এভাবে অর্ধেক কাজ prefix-ই করে দেয়।`,
      rules: [
        { formula: 'prefix + root (spelling of root does not change)', note: 'Prefix জুড়লে মূল শব্দের বানান বদলায় না: un + necessary = unnecessary।' },
        { formula: 'im- before p/m/b · il- before l · ir- before r', note: 'impossible, illegal, irregular — পরের অক্ষর দেখে prefix বাছো।' },
      ],
      examples: [
        ex('সে অসুখী।', 'He is unhappy.', 'un + happy — অসুখী।'),
        ex('আমি দুধ অপছন্দ করি।', 'I dislike milk.', 'dis + like — অপছন্দ করা।'),
        ex('এটা অসম্ভব।', 'This is impossible.', 'p-এর আগে im।'),
        ex('এখানে গাড়ি রাখা বেআইনি।', 'Parking here is illegal.', 'l-এর আগে il — দুটো l।'),
        ex('তোমার উত্তরটা আবার লেখো।', 'Rewrite your answer.', 're = আবার।'),
        ex('আমাকে ভুল বুঝো না।', 'Don\'t misunderstand me.', 'mis = ভুলভাবে।'),
      ],
      translate: [
        { bn: 'উত্তরটা ভুল।', en: 'The answer is incorrect.', note: 'in + correct — ভুল (ঠিক নয়)।' },
        { bn: 'সে অভদ্র।', en: 'He is impolite.', note: 'p-এর আগে im।' },
        { bn: 'আমি তোমার সঙ্গে একমত নই।', en: 'I disagree with you.' },
        { bn: 'দরজাটা খোলো (তালা খোলো)।', en: 'Unlock the door.' },
      ],
      rightWrong: [
        { wrong: 'This work is unpossible.', right: 'This work is impossible.', why: 'possible-এর আগে im বসে (p-এর আগে im)।' },
        { wrong: 'Driving without a licence is unlegal.', right: 'Driving without a licence is illegal.', why: 'legal-এর বিপরীত illegal (l-এর আগে il)।' },
        { wrong: 'The customer was disatisfied.', right: 'The customer was dissatisfied.', why: 'dis + satisfied — কোনো অক্ষর বাদ যায় না, তাই দুটো s।' },
      ],
      mistakes: [
        { title: 'সব জায়গায় un- বসানো', body: '**unpossible, unlegal, unregular** — এগুলো ভুল। পরের অক্ষর দেখো: **impossible, illegal, irregular**।' },
        { title: 'জোড়া অক্ষর বাদ দেওয়া', body: 'prefix জুড়লে মূল শব্দ অক্ষত থাকে: **un + necessary = unnecessary**, **mis + spell = misspell** — একটা n বা s বাদ দিও না।' },
      ],
      realLife: 'নোটিস বোর্ডে দেখবে: **"Unauthorised entry is prohibited."**, **"Parking here is illegal."** খবরে: **"The minister disagreed with the report."** — prefix চিনলে এই শব্দগুলো প্রথমবার দেখেও মানে বুঝতে পারবে।',
      revision: [
        'Prefix = শব্দের আগে জোড়া অংশ, যা মানে বদলায়।',
        'un-, dis-, in- = না / উল্টো; re- = আবার; mis- = ভুলভাবে; pre- = আগে।',
        'p/m/b-এর আগে im, l-এর আগে il, r-এর আগে ir।',
        'Prefix জুড়লে মূল শব্দের বানান বদলায় না (unnecessary, dissatisfied)।',
      ],
      items: [
        q('mcq', 1, 'word.prefix', { prompt: { bn: '"happy"-র বিপরীত শব্দ কোনটি?' }, options: ['unhappy', 'dishappy', 'imhappy'], answer: 0, whyWrong: [null, 'happy-র সঙ্গে dis বসে না।', 'im বসে p/m/b-এর আগে।'] }, 'happy (সুখী)-র উল্টো বানাতে সামনে **un** বসে: unhappy (অসুখী)। যেমন: kind থেকে unkind (নির্দয়)।'),
        q('mcq', 1, 'word.prefix', { prompt: { bn: '"rewrite" শব্দে re- মানে কী?' }, options: ['না', 'আবার', 'আগে'], answer: 1, whyWrong: ['"না" বোঝাতে un, dis, in বসে।', null, '"আগে" বোঝাতে pre বসে।'] }, 'শব্দের সামনে **re** বসলে সাধারণত "আবার" বোঝায়: rewrite মানে আবার লেখা। যেমন: retell (আবার বলা)।'),
        q('mcq', 2, 'word.prefix', { prompt: { bn: '"possible"-এর বিপরীত শব্দ কোনটি?' }, options: ['unpossible', 'impossible', 'inpossible'], answer: 1, whyWrong: ['p-এর আগে un নয়।', null, 'p-এর আগে in নয়, im বসে।'] }, 'possible শুরু হয় p দিয়ে, আর p-এর আগে "না" বোঝাতে সাধারণত **im** বসে: impossible। যেমন: impolite (অভদ্র)।'),
        q('mcq', 2, 'word.prefix', { prompt: { bn: '"regular"-এর বিপরীত শব্দ কোনটি?' }, options: ['unregular', 'disregular', 'irregular'], answer: 2, whyWrong: ['r-এর আগে un নয়।', 'regular-এর সঙ্গে dis বসে না।', null] }, 'regular শুরু হয় r দিয়ে, তাই উল্টো শব্দে সামনে **ir**: irregular (অনিয়মিত)। যেমন: irrelevant (অপ্রাসঙ্গিক)।'),
        q('mcq', 3, 'word.prefix', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['disatisfied', 'dissatisfied', 'dissattisfied'], answer: 1, whyWrong: ['dis + satisfied — একটা s বাদ পড়েছে।', null, 'satisfied-এ t একটাই।'] }, 'dis + satisfied = dissatisfied (দুটো s, একটা t)।'),
        q('mcq', 3, 'word.prefix', { prompt: { bn: 'কোন জোড়াটি পুরোপুরি ঠিক?' }, options: ['illegal, irresponsible', 'unlegal, irresponsible', 'illegal, unresponsible'], answer: 0, whyWrong: [null, 'legal-এর বিপরীত illegal।', 'responsible-এর বিপরীত irresponsible।'] }, 'legal শুরু l দিয়ে, তাই **il**legal; responsible শুরু r দিয়ে, তাই **ir**responsible। যেমন: illogical (যুক্তিহীন)।'),
        q('fill', 1, 'word.prefix', { prompt: { en: 'I ___like cold tea.', bn: '"আমি ঠান্ডা চা অপছন্দ করি।"' }, accept: ['dis'], options: ['dis', 'un', 'im'] }, 'like মানে পছন্দ করা, সামনে **dis** বসলে উল্টে যায়: dislike (অপছন্দ করা)। যেমন: agree থেকে disagree (একমত না হওয়া)।'),
        q('fill', 2, 'word.prefix', { prompt: { en: 'Your answer is ___correct.', bn: '"তোমার উত্তর ভুল।"' }, accept: ['in'], options: ['in', 'un', 'dis'] }, 'correct মানে ঠিক; ভুল বোঝাতে সামনে **in** বসে: incorrect। যেমন: complete থেকে incomplete (অসম্পূর্ণ)।'),
        q('fill', 3, 'word.prefix', { prompt: { en: 'Please do not ___use your power.', bn: '"ক্ষমতার অপব্যবহার কোরো না।"' }, accept: ['mis'], options: ['mis', 'dis', 're'] }, 'অপব্যবহার মানে ভুলভাবে ব্যবহার, আর "ভুলভাবে" বোঝায় **mis**: misuse। যেমন: misunderstand (ভুল বোঝা)।'),
        q('error', 2, 'word.prefix', { prompt: TAP, segments: ['It is', 'unpossible', 'to finish today.'], wrong: 1, fix: 'impossible' }, 'p দিয়ে শুরু possible-এর উল্টো un দিয়ে নয়, **impossible**। যেমন: He is impatient. (সে অধৈর্য।)'),
        q('error', 3, 'word.prefix', { prompt: TAP, segments: ['Your bag is', 'unnecesary', 'here.'], wrong: 1, fix: 'unnecessary' }, 'un জুড়লে necessary-র বানান বদলায় না: এক c, দুই s, তাই **unnecessary**। যেমন: un + natural = unnatural (অস্বাভাবিক)।'),
        q('correct', 2, 'word.prefix', { prompt: { en: 'Parking here is unlegal.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Parking here is illegal.'] }, 'legal (আইনি)-এর উল্টো **illegal**, unlegal নয়, কারণ l-এর আগে il বসে। যেমন: His writing is illegible. (তার লেখা পড়া যায় না।)'),
        q('translate', 2, 'word.prefix', { prompt: { bn: 'এটা অসম্ভব।' }, accept: ['This is impossible.', 'It is impossible.', 'That is impossible.'] }, 'অসম্ভব হলো **impossible**: possible-এর আগে im; আর "এটা" বোঝাতে It is। যেমন: It is important. (এটা জরুরি।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Suffixes', bn: 'প্রত্যয় (Suffix)' },
      minutes: 15,
      concepts: ['word.suffix'],
      learn: 'শব্দের **শেষে** কয়েকটা অক্ষর জুড়ে নতুন শব্দ তৈরি হয় — এদের বলে **suffix (প্রত্যয়)**। এই পাঠে শিখব **-er, -ness, -ful, -less, -ly, -ment, -tion** আর suffix জুড়লে বানানে কী কী বদলায় (happy → happiness)।',
      why: 'suffix শব্দের **পদ** বদলে দেয়: **teach** (ক্রিয়া) → **teacher** (বিশেষ্য), **care** → **careful** (বিশেষণ) → **carefully** (ক্রিয়া-বিশেষণ)। পরীক্ষায় "fill in with the correct form of the word" প্রশ্নে এটাই লাগে, আর spelling-এর ভুলও এখানেই বেশি।',
      concept: `বাংলায়: **পড়া → পাঠক**, **সুন্দর → সৌন্দর্য**, **দয়া → দয়ালু**। শেষে কিছু জুড়ে শব্দের কাজ বদলে গেল।

ইংরেজিতে: **teach → teacher** (যে শেখায়), **kind → kindness** (দয়া), **help → helpful** (উপকারী)।

Prefix-এর মতো নয় — **suffix জুড়লে অনেক সময় মূল শব্দের বানান বদলায়।** সেই নিয়মগুলোই আসল শেখার জিনিস।`,
      explain: `**কাজের suffix-গুলো:**

| Suffix | কী তৈরি করে | উদাহরণ |
|---|---|---|
| **-er / -or** | যে করে (ব্যক্তি) | teach → teach**er**, act → act**or** |
| **-ness** | গুণ / অবস্থা (বিশেষ্য) | kind → kind**ness**, dark → dark**ness** |
| **-ment** | কাজ / ফল (বিশেষ্য) | develop → develop**ment**, pay → pay**ment** |
| **-tion** | কাজ (বিশেষ্য) | educate → educa**tion**, inform → informa**tion** |
| **-ful** | ভরা (বিশেষণ) | care → care**ful**, help → help**ful** |
| **-less** | ছাড়া (বিশেষণ) | care → care**less**, home → home**less** |
| **-ly** | কীভাবে (ক্রিয়া-বিশেষণ) | quick → quick**ly**, careful → careful**ly** |

**বানানের তিন নিয়ম:**

1. **ব্যঞ্জন + y → i:** happy → happ**i**ness, beauty → beaut**i**ful, easy → eas**i**ly। (কিন্তু স্বর + y থাকলে বদলায় না: play → playful, enjoy → enjoyment।)
2. **শেষের চুপ e বাদ যায় যদি suffix স্বর দিয়ে শুরু হয়:** write → writ**er**, educate → educa**tion**। ব্যঞ্জন দিয়ে শুরু হলে e থাকে: care → car**e**ful, hope → hop**e**less।
3. **-ful-এ একটাই l:** beautiful, careful, helpful — "fulll" বা "-full" নয়। কিন্তু -ly জুড়লে দুটো: careful**ly**।

**কোন suffix বসাবে, কীভাবে বুঝবে?** বাক্যে শব্দটার কী কাজ দেখো। কারও নাম বা জিনিসের নাম দরকার হলে বিশেষ্য (-ness, -ment, -tion); কোনো বিশেষ্যকে বর্ণনা করতে হলে বিশেষণ (-ful, -less); কাজটা কীভাবে হলো বলতে হলে ক্রিয়া-বিশেষণ (-ly)। এই অভ্যাস পরের অধ্যায়ে (পদ পরিচয়) আরও পাকা হবে।`,
      rules: [
        { formula: 'consonant + y → i + suffix', note: 'happy → happiness, beauty → beautiful; কিন্তু play → playful (স্বর + y)।' },
        { formula: 'silent e drops before a vowel suffix', note: 'write → writer; care → careful (ব্যঞ্জন দিয়ে শুরু suffix-এ e থাকে)।' },
        { formula: '-ful has one l; -ful + ly = -fully', note: 'careful (এক l), carefully (দুই l)।' },
      ],
      examples: [
        ex('আমাদের শিক্ষক দয়ালু।', 'Our teacher is kind.', 'teach + er = teacher (যে শেখায়)।'),
        ex('তার দয়া সবাই জানে।', 'Everyone knows her kindness.', 'kind + ness — দয়া (গুণের নাম)।'),
        ex('ফুলটা সুন্দর।', 'The flower is beautiful.', 'beauty-র y → i, তারপর ful (এক l)।'),
        ex('ধীরে আর সাবধানে গাড়ি চালাও।', 'Drive slowly and carefully.', 'careful + ly = carefully (দুই l)।'),
        ex('সে খুব অসাবধান।', 'He is very careless.', 'care + less — e থাকে।'),
        ex('শিক্ষা সবার অধিকার।', 'Education is everyone\'s right.', 'educate-এর e বাদ, তারপর tion।'),
      ],
      translate: [
        { bn: 'সুখ টাকা দিয়ে কেনা যায় না।', en: 'Money cannot buy happiness.', note: 'happy → happiness — y বদলে i।' },
        { bn: 'সে একজন লেখক।', en: 'He is a writer.', note: 'write-এর e বাদ, তারপর er।' },
        { bn: 'এই বইটা খুব উপকারী।', en: 'This book is very helpful.' },
        { bn: 'সে দ্রুত দৌড়ায়।', en: 'She runs quickly.' },
      ],
      rightWrong: [
        { wrong: 'The garden is beautifull.', right: 'The garden is beautiful.', why: '-ful-এ একটাই l; beauty-র y → i।' },
        { wrong: 'Money cannot buy happyness.', right: 'Money cannot buy happiness.', why: 'ব্যঞ্জন + y হলে y → i: happiness।' },
        { wrong: 'Please drive carefuly.', right: 'Please drive carefully.', why: 'careful + ly — দুটো l।' },
      ],
      mistakes: [
        { title: 'y-কে i না করা', body: '**happyness, beautyful, easyly** — ভুল। ব্যঞ্জনের পরে y থাকলে suffix-এর আগে y → i: **happiness, beautiful, easily**।' },
        { title: '-ful আর -fully গুলিয়ে ফেলা', body: 'বিশেষণে একটা l: **careful, helpful**। ক্রিয়া-বিশেষণে -ly জুড়ে দুটো l: **carefully, helpfully**। "beautifull" লেখা খুব সাধারণ ভুল।' },
      ],
      realLife: 'চাকরির আবেদনে লেখো: **"I am hardworking and responsible."**, **"I have knowledge of computer applications."** রাস্তার বোর্ডে: **"Drive carefully."** — suffix ঠিক থাকলে লেখাটা পেশাদার দেখায়।',
      revision: [
        'Suffix = শব্দের শেষে জোড়া অংশ, যা শব্দের পদ (কাজ) বদলায়।',
        '-er/-or = ব্যক্তি; -ness, -ment, -tion = বিশেষ্য; -ful, -less = বিশেষণ; -ly = ক্রিয়া-বিশেষণ।',
        'ব্যঞ্জন + y → i (happiness); স্বর দিয়ে শুরু suffix-এর আগে চুপ e বাদ (writer)।',
        '-ful-এ এক l (careful), -fully-তে দুই l (carefully)।',
      ],
      items: [
        q('mcq', 1, 'word.suffix', { prompt: { bn: '"যে শেখায়" — কোন শব্দ?' }, options: ['teaching', 'teacher', 'teachful'], answer: 1, whyWrong: ['teaching মানে শেখানো (কাজ), ব্যক্তি নয়।', null, 'teachful কোনো শব্দ নয়।'] }, 'কাজের শব্দের শেষে **er** জুড়লে প্রায়ই "যে করে" বোঝায়: teach থেকে teacher। যেমন: sing থেকে singer (গায়ক)।'),
        q('mcq', 1, 'word.suffix', { prompt: { bn: '"careless" মানে কী?' }, options: ['সাবধান', 'অসাবধান', 'যত্ন'], answer: 1, whyWrong: ['সাবধান = careful (-ful = ভরা)।', null, 'যত্ন = care।'] }, 'care মানে যত্ন, আর **less** মানে "ছাড়া", তাই careless হলো অসাবধান। যেমন: hopeless (আশাহীন)।'),
        q('mcq', 2, 'word.suffix', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['beautyful', 'beautiful', 'beautifull'], answer: 1, whyWrong: ['ব্যঞ্জন + y → i হবে।', null, '-ful-এ একটাই l।'] }, 'beauty → beauti + ful = beautiful — y বদলে i, আর l একটাই।'),
        q('mcq', 2, 'word.suffix', { prompt: { bn: '"play"-এর সঙ্গে -ful জুড়লে কী হবে?' }, options: ['playful', 'plaiful', 'playfull'], answer: 0, whyWrong: [null, 'স্বর (a) + y হলে y বদলায় না।', '-ful-এ একটাই l।'] }, 'play-তে y-এর আগে স্বরবর্ণ a আছে, তাই y বদলায় না; আর ful-এ একটা l: **playful**। যেমন: joyful (আনন্দময়)।'),
        q('mcq', 3, 'word.suffix', { prompt: { bn: '"Please drive ___." — ফাঁকে কোনটি বসবে?' }, options: ['careful', 'carefully', 'carefuly'], answer: 1, whyWrong: ['careful বিশেষণ — "কীভাবে চালাবে" বোঝাতে -ly লাগবে।', null, 'careful + ly — দুটো l।'] }, 'ফাঁকটা বলছে কীভাবে drive (চালানো) করবে, তাই শেষে ly: careful + ly = **carefully**। যেমন: Speak slowly. (ধীরে বলো।)'),
        q('mcq', 3, 'word.suffix', { prompt: { bn: '"write"-এর সঙ্গে -er জুড়লে কোনটি ঠিক?' }, options: ['writeer', 'writer', 'writter'], answer: 1, whyWrong: ['স্বর দিয়ে শুরু suffix-এর আগে চুপ e বাদ যায়।', null, 't দ্বিগুণ হয় না।'] }, 'write → writ + er = writer — চুপ e বাদ গেছে।'),
        q('fill', 1, 'word.suffix', { prompt: { en: 'She is a kind ___.', bn: 'teach থেকে "শিক্ষক" শব্দটা লেখো।' }, accept: ['teacher'], options: ['teacher', 'teaching', 'teachment'] }, 'a kind-এর পরে একজন মানুষ বোঝানো শব্দ চাই: teach-এর শেষে er দিয়ে **teacher**। যেমন: He is a good farmer. (তিনি ভালো চাষি।)'),
        q('fill', 2, 'word.suffix', { prompt: { en: 'Money cannot buy ___.', bn: 'happy থেকে "সুখ" শব্দটা লেখো।' }, accept: ['happiness'] }, 'happy → happi + ness = happiness — y বদলে i।'),
        q('fill', 3, 'word.suffix', { prompt: { en: 'The ___ of the village is important.', bn: 'develop থেকে "উন্নয়ন" শব্দটা লেখো।' }, accept: ['development'], options: ['development', 'developness', 'developful'] }, 'The-র পরে একটা জিনিস বা ভাবের নাম চাই: develop (উন্নতি করা) + ment = **development**। যেমন: The payment is done. (টাকা দেওয়া হয়ে গেছে।)'),
        q('error', 2, 'word.suffix', { prompt: TAP, segments: ['Money cannot buy', 'happyness', 'for anyone.'], wrong: 1, fix: 'happiness' }, 'happy-তে y-এর আগে ব্যঞ্জনবর্ণ p আছে, তাই ness জোড়ার সময় y হয় i: **happiness**। যেমন: lazy থেকে laziness (আলস্য)।'),
        q('error', 3, 'word.suffix', { prompt: TAP, segments: ['The view from', 'the hill is', 'beautifull.'], wrong: 2, fix: 'beautiful.' }, 'full একা লিখলে দুই l, কিন্তু শব্দের শেষে জুড়লে একটা: **beautiful**। যেমন: She is a helpful girl. (সে সাহায্যকারী মেয়ে।)'),
        q('correct', 2, 'word.suffix', { prompt: { en: 'Please drive carefuly.', bn: 'বানান ঠিক করে লেখো।' }, accept: ['Please drive carefully.'] }, 'careful-এর শেষে একটা l আছে, ly-এর l যোগ হলে দুটো: **carefully**। যেমন: The dog sat quietly and peacefully. (কুকুরটা চুপচাপ শান্তভাবে বসল।)'),
        q('translate', 2, 'word.suffix', { prompt: { bn: 'এই বইটা খুব উপকারী।' }, accept: ['This book is very helpful.', 'This book is very useful.'] }, 'উপকারী হলো help + ful = **helpful** (বা useful); "খুব" বোঝাতে তার আগে very। যেমন: The man is very careful. (লোকটা খুব সাবধানী।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Compound words and word families', bn: 'যৌগিক শব্দ ও শব্দ-পরিবার' },
      minutes: 12,
      concepts: ['word.compound'],
      learn: 'দুটো আলাদা শব্দ জুড়ে একটা নতুন শব্দ — **compound word (যৌগিক শব্দ)**: **class + room = classroom**। আর একটা মূল শব্দ থেকে তৈরি অনেক শব্দের দল — **word family (শব্দ-পরিবার)**: **act, actor, action, active**। এই পাঠে দুটোই শিখব।',
      why: 'যৌগিক শব্দ এক শব্দে লেখা হবে, হাইফেন দিয়ে, না আলাদা — এটা spelling প্রশ্নে আসে। আর শব্দ-পরিবার জানলে একটা শব্দ শিখে চার-পাঁচটা শব্দ চেনা যায় — vocabulary বাড়ানোর সবচেয়ে দ্রুত উপায়।',
      concept: `বাংলায়: **রান্না + ঘর = রান্নাঘর**, **বিদ্যা + আলয় = বিদ্যালয়**। দুটো শব্দ মিলে এক শব্দ।

ইংরেজিতে: **class + room = classroom**, **rain + coat = raincoat**।

আর শব্দ-পরিবার মানে একই "শিকড়" থেকে গজানো শব্দ — যেমন বাংলায় **শিক্ষা, শিক্ষক, শিক্ষিত, শিক্ষার্থী**।`,
      explain: `**যৌগিক শব্দ (compound words) — তিন রকম লেখা:**

| ধরন | উদাহরণ |
|---|---|
| **এক শব্দে (closed)** | classroom, football, sunrise, railway, homework, newspaper, bedroom |
| **হাইফেন দিয়ে (hyphenated)** | mother-in-law, well-known, twenty-five, one-way |
| **আলাদা (open)** | post office, bus stop, police station, ice cream |

কোনটা কীভাবে লেখা হয় তার কোনো একটাই নিয়ম নেই — সবচেয়ে চেনা শব্দগুলো মুখস্থ রাখো। সন্দেহ হলে অভিধান দেখো।

**শব্দ-পরিবার (word family):**

| মূল | ব্যক্তি | বিশেষ্য | বিশেষণ | ক্রিয়া-বিশেষণ |
|---|---|---|---|---|
| act | actor | action | active | actively |
| teach | teacher | teaching | — | — |
| success | — | success | successful | successfully |
| help | helper | help | helpful | helpfully |

**কৌশল:** নতুন শব্দ শিখলেই তার পরিবারের অন্য সদস্যদের খোঁজো — একটা শব্দ শিখে চারটে শেখা হবে।

**হাইফেনের ছোট নিয়ম:** দুটো শব্দ মিলে যখন একটা বিশেষ্যের আগে বিশেষণের কাজ করে, তখন সাধারণত হাইফেন বসে: **a well-known poet**, **a one-way road**, **a ten-year-old boy**। কিন্তু বাক্যের শেষে আলাদা বসলে হাইফেন লাগে না: **The poet is well known.** একুশ থেকে নিরানব্বই পর্যন্ত সংখ্যা লিখতেও হাইফেন লাগে: twenty-one, ninety-nine।`,
      rules: [
        { formula: 'word + word = compound (classroom, bus stop, mother-in-law)', note: 'যৌগিক শব্দ এক শব্দে, হাইফেন দিয়ে বা আলাদা — তিনভাবেই লেখা হয়; চেনাগুলো মুখস্থ রাখো।' },
        { formula: 'one root → many words (act, actor, action, active)', note: 'একটা মূল শব্দ থেকে prefix-suffix জুড়ে পুরো পরিবার তৈরি হয়।' },
      ],
      examples: [
        ex('আমাদের শ্রেণিকক্ষ বড়।', 'Our classroom is big.', 'class + room — এক শব্দে।'),
        ex('আমি রোজ খবরের কাগজ পড়ি।', 'I read the newspaper every day.', 'news + paper — এক শব্দে।'),
        ex('বাস স্টপ কাছেই।', 'The bus stop is near.', 'bus stop — আলাদা দুটো শব্দ।'),
        ex('আমার শাশুড়ি এখানে থাকেন।', 'My mother-in-law lives here.', 'হাইফেন দিয়ে।'),
        ex('সে একজন বিখ্যাত অভিনেতা।', 'He is a well-known actor.', 'well-known হাইফেন দিয়ে; actor — act পরিবারের।'),
        ex('সে খুব সফল।', 'She is very successful.', 'success → successful (সফল)।'),
      ],
      translate: [
        { bn: 'আমি আমার বাড়ির কাজ করেছি।', en: 'I have done my homework.', note: 'home + work — এক শব্দে।' },
        { bn: 'থানাটা কোথায়?', en: 'Where is the police station?', note: 'police station — আলাদা দুটো শব্দ।' },
        { bn: 'আমরা ফুটবল খেলি।', en: 'We play football.' },
        { bn: 'তার কাজ সফল হয়েছে।', en: 'His work was successful.' },
      ],
      rightWrong: [
        { wrong: 'I have done my home work.', right: 'I have done my homework.', why: 'homework এক শব্দে লেখা হয়।' },
        { wrong: 'Where is the policestation?', right: 'Where is the police station?', why: 'police station দুটো আলাদা শব্দ।' },
        { wrong: 'He is a well known writer.', right: 'He is a well-known writer.', why: 'বিশেষ্যের আগে well-known হাইফেন দিয়ে লেখা হয়।' },
      ],
      mistakes: [
        { title: 'যৌগিক শব্দ ভেঙে বা জুড়ে লেখা', body: '**home work, class room, news paper** — এগুলো এক শব্দে: **homework, classroom, newspaper**। আবার **policestation, postoffice** — এগুলো আলাদা: **police station, post office**।' },
        { title: 'শব্দ-পরিবারের ভুল সদস্য বসানো', body: '**She is a success student** নয় — বিশেষ্যের আগে বিশেষণ লাগে: **She is a successful student.** আগে দেখো বাক্যে কোন কাজের শব্দ দরকার।' },
      ],
      realLife: 'ঠিকানা লেখার সময়: **"Near the post office, opposite the bus stop"**। ফর্মে: **"Name of the railway station"**। রেলের ঘোষণা: **"Platform number two"** — যৌগিক শব্দ রোজ চোখে পড়ে।',
      revision: [
        'দুটো শব্দ মিলে যৌগিক শব্দ: এক শব্দে (classroom), হাইফেনে (mother-in-law) বা আলাদা (bus stop)।',
        'homework, newspaper, football — এক শব্দে; police station, post office — আলাদা।',
        'শব্দ-পরিবার: act, actor, action, active — একটা শিখলে সবগুলো চেনো।',
      ],
      items: [
        q('mcq', 1, 'word.compound', { prompt: { bn: '"class" আর "room" জুড়লে কোনটি ঠিক?' }, options: ['classroom', 'class-room', 'classrom'], answer: 0, whyWrong: [null, 'classroom-এ হাইফেন লাগে না।', 'room-এর একটা o বাদ পড়েছে।'] }, 'class আর room মিলে একটাই শব্দ **classroom**, মাঝে ফাঁক বা হাইফেন নেই, দুটো o-ও থাকে। যেমন: bedroom (শোবার ঘর)।'),
        q('mcq', 1, 'word.compound', { prompt: { bn: 'কোনটি যৌগিক শব্দ?' }, options: ['football', 'happy', 'teacher'], answer: 0, whyWrong: [null, 'happy একটাই মূল শব্দ।', 'teacher = teach + suffix er — যৌগিক নয়।'] }, 'foot + ball = football — দুটো শব্দ মিলে একটা।'),
        q('mcq', 2, 'word.compound', { prompt: { bn: 'কোনটি ঠিকভাবে লেখা?' }, options: ['police station', 'policestation', 'police-station'], answer: 0, whyWrong: [null, 'এটা দুটো আলাদা শব্দে লেখা হয়।', 'হাইফেন লাগে না।'] }, '**police station** দুটো আলাদা শব্দ হিসেবে লেখা হয়, জুড়ে বা হাইফেন দিয়ে নয়। যেমন: bus stop (বাস থামার জায়গা)।'),
        q('mcq', 2, 'word.compound', { prompt: { bn: 'কোন শব্দটি "act" পরিবারের নয়?' }, options: ['actor', 'action', 'actual'], answer: 2, whyWrong: ['actor = act + or — act পরিবারেরই সদস্য।', 'action = act + ion — act পরিবারেরই সদস্য।', null] }, 'actual (আসল) আলাদা মানের শব্দ; actor, action act পরিবারের।'),
        q('mcq', 3, 'word.compound', { prompt: { bn: '"She is a ___ student." — ঠিক শব্দটি বাছো।' }, options: ['success', 'successful', 'successfully'], answer: 1, whyWrong: ['success বিশেষ্য — student-এর আগে বিশেষণ লাগবে।', null, 'successfully ক্রিয়া-বিশেষণ — বিশেষ্যের আগে বসে না।'] }, 'student-এর আগে সে কেমন তা বলা শব্দ (adjective) চাই: **successful** (সফল)। যেমন: He is a careful driver. (তিনি সাবধানী চালক।)'),
        q('fill', 1, 'word.compound', { prompt: { en: 'I read the news___ every morning.', bn: '"খবরের কাগজ" শব্দটা পূর্ণ করো।' }, accept: ['paper'], options: ['paper', 'room', 'ball'] }, 'news (খবর) আর paper (কাগজ) জুড়ে এক শব্দ **newspaper**। যেমন: notebook (খাতা)।'),
        q('fill', 2, 'word.compound', { prompt: { en: 'Children play in the play___.', bn: '"খেলার মাঠ" শব্দটা পূর্ণ করো।' }, accept: ['ground'], options: ['ground', 'room', 'work'] }, 'খেলার মাঠ হলো play + ground = **playground**, একটাই শব্দ। যেমন: bathroom (স্নানঘর)।'),
        q('error', 2, 'word.compound', { prompt: TAP, segments: ['I finished', 'my home work', 'last night.'], wrong: 1, fix: 'my homework' }, 'বাড়ির পড়া বোঝাতে **homework** এক শব্দে লেখা হয়; আলাদা করে home work নয়। যেমন: She does her housework. (সে ঘরের কাজ করে।)'),
        q('error', 3, 'word.compound', { prompt: TAP, segments: ['Tagore is a', 'well known', 'poet.'], wrong: 1, fix: 'well-known' }, 'দুটো শব্দ মিলে poet-এর বর্ণনা দিচ্ছে, তাই বিশেষ্যের আগে হাইফেন: **well-known**। যেমন: He is a well-dressed man. (তিনি পরিপাটি পোশাকের মানুষ।)'),
        q('order', 2, 'word.compound', { prompt: { bn: 'বাক্য সাজাও।' }, answer: ['The', 'bus', 'stop', 'is', 'near', 'my', 'house'] }, 'The bus stop (কর্তা) + is + near my house।'),
        q('correct', 3, 'word.compound', { prompt: { en: 'The postoffice opens at ten.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The post office opens at ten.', 'The post office opens at 10.'] }, 'ডাকঘর **post office** ইংরেজিতে দুটো আলাদা শব্দ, জুড়ে লেখা হয় না। যেমন: The bus stand is near. (বাসস্ট্যান্ডটা কাছে।) opens-এ s কেন? ডাকঘর একটাই, আর কাজটা রোজ হয়: তাই open + s = opens। একের বেশি হলে s নেই: The post offices open at ten.'),
        q('translate', 1, 'word.compound', { prompt: { bn: 'আমরা ফুটবল খেলি।' }, accept: ['We play football.'] }, '**football** একটাই শব্দ, আর খেলার নামের আগে a বা the বসে না। যেমন: They play cricket. (তারা ক্রিকেট খেলে।)'),
        q('translate', 3, 'word.compound', { prompt: { bn: 'রেলস্টেশনটা কোথায়?' }, accept: ['Where is the railway station?', 'Where is the train station?', 'Where is the station?'] }, 'রেলস্টেশন হলো **railway station** (railway এক শব্দ); "কোথায়" জানতে Where is দিয়ে শুরু করো। যেমন: Where is the bus stop? (বাস স্টপটা কোথায়?)'),
      ],
    }),
  ],
};
