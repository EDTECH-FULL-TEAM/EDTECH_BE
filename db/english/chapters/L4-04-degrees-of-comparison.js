'use strict';

/**
 * L4-04 Degrees of Comparison. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: positive, comparative, superlative forms (-er / -est, more / most, spelling); irregular forms
 * (good–better–best, little, far, old–elder); than, as … as, the + superlative with of / in; interchange of
 * degree (superlative ↔ comparative ↔ positive, one of the …); and the exam errors (more better, senior than,
 * comparing unlike things, than any other). Introduced briefly in L4-03 Part 5.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-04-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-04',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বিশেষণের তিন মাত্রা — positive, comparative, superlative: -er / -est আর more / most, বানানের নিয়ম, অনিয়মিত রূপ (good–better–best), than ও as…as, the + superlative, মাত্রার অদলবদল, আর পরীক্ষার চেনা ভুল (more better, senior than)।',
    en: 'Positive, comparative and superlative: forms, irregular words, than and as … as, interchange, and common errors.',
  },
  prerequisites: ['L1-04', 'L4-03'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'The three degrees and how to form them', bn: 'তিন মাত্রা আর তাদের গঠন' },
      minutes: 12,
      concepts: ['degree.forms'],
      learn: 'বিশেষণের তিনটে মাত্রা: **positive** (সাধারণ — tall), **comparative** (দুজনের তুলনা — taller), **superlative** (তিন বা তার বেশির মধ্যে সর্বোচ্চ — tallest)। ছোট শব্দে (এক সিলেবল) **-er / -est**: tall → taller → tallest। বড় শব্দে (তিন বা বেশি সিলেবল, আর বেশিরভাগ দুই সিলেবল) **more / most**: beautiful → more beautiful → most beautiful। -y দিয়ে শেষ দুই সিলেবলে **-ier / -iest**: happy → happier → happiest।',
      why: 'তুলনা ছাড়া রোজকার কথা প্রায় অসম্ভব — দাম, দূরত্ব, মান, বয়স। পরীক্ষায় বানান (bigger, hotter, happier) আর -er বনাম more-র প্রশ্ন আসে। বাংলায় "আরও", "সবচেয়ে" শব্দ আলাদা বসে, তাই বাঙালি ছাত্রছাত্রীরা প্রায়ই "more tall" বা "most tallest" লেখে।',
      concept: `**তিন মাত্রা**

| Positive | Comparative | Superlative |
|---|---|---|
| tall | taller | tallest |
| big | bigger | biggest |
| happy | happier | happiest |
| large | larger | largest |
| beautiful | more beautiful | most beautiful |
| careful | more careful | most careful |

**বাংলায়:** লম্বা → **আরও / বেশি** লম্বা → **সবচেয়ে** লম্বা`,
      explain: `**বানানের নিয়ম (-er / -est):**
| শেষে | নিয়ম | উদাহরণ |
|---|---|---|
| -e | শুধু -r / -st | large → larger → largest |
| একটা স্বর + একটা ব্যঞ্জন | ব্যঞ্জন দ্বিগুণ | big → bigger, hot → hottest, thin → thinner |
| ব্যঞ্জন + y | y → i | happy → happier, easy → easiest |
| অন্য | সরাসরি | tall → taller, cold → coldest |

**more / most কখন:**
- তিন বা বেশি সিলেবল: beautiful, important, intelligent
- -ful, -less, -ous, -ing, -ed দিয়ে শেষ দুই সিলেবল: careful, useless, famous, boring, tired
- কিছু শব্দে দুটোই চলে: clever → cleverer / more clever, simple → simpler

**ক্রিয়াবিশেষণেও তুলনা:** fast → faster; carefully → **more** carefully; early → earlier।

**less / least — উল্টো দিকে:** This book is **less** interesting. / the **least** expensive।

তুলনার ভাষা দুই ধাপে শেখো — প্রথমে ঠিক রূপ তৈরি করা, তারপর বাক্যে ঠিক জায়গায় বসানো। এই অংশে প্রথম ধাপ। শব্দের দৈর্ঘ্য দেখে -er না more ঠিক করো, আর বানানের নিয়মগুলো কয়েকটা শব্দে লিখে লিখে অভ্যাস করো।

বাক্যে তুলনা লেখার আগে শব্দটা জোরে উচ্চারণ করে দেখো কতগুলো সিলেবল আছে — এক সিলেবল হলে -er, তিন হলে more।

**মনে রাখার উপায়:** "ছোট শব্দে -er, বড় শব্দে more — দুটো একসঙ্গে কখনও নয়।"

**পরীক্ষার ফাঁদ:** "She is more taller than her sister." → **She is taller than her sister.**`,
      rules: [
        { formula: 'short word: -er / -est · long word: more / most', note: 'শব্দের দৈর্ঘ্য দেখে রূপ বাছো।' },
        { formula: 'big → bigger · happy → happier · large → larger', note: 'বানান — দ্বিগুণ ব্যঞ্জন, y থেকে i, শেষের e।' },
      ],
      examples: [
        ex('রাম শ্যামের চেয়ে লম্বা।', 'Ram is taller than Shyam.', 'দুজনের তুলনা — taller।'),
        ex('এটা সবচেয়ে বড় ঘর।', 'This is the biggest room.', 'g দ্বিগুণ।'),
        ex('আজ গতকালের চেয়ে বেশি গরম।', 'Today is hotter than yesterday.', 't দ্বিগুণ।'),
        ex('সে আমার চেয়ে বেশি খুশি।', 'She is happier than me.', 'y থেকে i।'),
        ex('এটা সবচেয়ে সুন্দর ছবি।', 'This is the most beautiful picture.', 'বড় শব্দ — most।'),
        ex('তোমার আরও সাবধান হওয়া উচিত।', 'You should be more careful.', '-ful — more — মনে রাখো।'),
      ],
      translate: [
        { bn: 'সে তার বোনের চেয়ে লম্বা।', en: 'She is taller than her sister.', literal: 'She is more taller than her sister.', note: '-er আর more একসঙ্গে নয়।' },
        { bn: 'এটা সবচেয়ে সুন্দর ছবি।', en: 'This is the most beautiful picture.', note: 'বড় শব্দে most।' },
        { bn: 'আজ গতকালের চেয়ে বেশি গরম।', en: 'Today is hotter than yesterday.' },
        { bn: 'তোমার আরও সাবধান হওয়া উচিত।', en: 'You should be more careful.' },
      ],
      rightWrong: [
        { wrong: 'She is more taller than her sister.', right: 'She is taller than her sister.', why: 'দুটো তুলনা-চিহ্ন একসঙ্গে নয়।' },
        { wrong: 'This is the most biggest room.', right: 'This is the biggest room.', why: 'most আর -est একসঙ্গে নয়।' },
        { wrong: 'He is beautifuller than his brother.', right: 'He is more beautiful than his brother.', why: 'বড় শব্দে more।' },
      ],
      mistakes: [
        { title: 'বানানে ভুল', body: '**biger, hoter, happyer** ভুল — **bigger, hotter, happier।**' },
        { title: 'দ্বিগুণ তুলনা', body: '**more better, most cleverest** ভুল — একবারই তুলনা: **better, cleverest।**' },
      ],
      realLife: 'কেনাকাটায়: **"This phone is cheaper than that one, but the other one is more powerful. The most expensive model has the biggest screen."**',
      revision: [
        'positive — সাধারণ; comparative — দুজনের মধ্যে; superlative — সবার মধ্যে।',
        'ছোট শব্দে -er / -est; বড় শব্দে more / most।',
        'big → bigger, happy → happier, large → larger — মনে রাখো।',
        '-er আর more একসঙ্গে কখনও নয়।',
      ],
      items: [
        q('mcq', 1, 'degree.forms', { prompt: { en: 'Ram is ___ than Shyam.', bn: '"রাম শ্যামের চেয়ে লম্বা।"' }, options: ['tall', 'taller', 'more taller'], answer: 1, whyWrong: ['than থাকলে comparative।', null, 'দুটো তুলনা একসঙ্গে নয়।'] }, 'comparative — taller — এই নিয়ম।'),
        q('mcq', 1, 'degree.forms', { prompt: { en: 'This is the ___ picture in the hall.', bn: 'সবচেয়ে সুন্দর।' }, options: ['beautifullest', 'most beautiful', 'more beautiful'], answer: 1, whyWrong: ['বড় শব্দে -est নয়।', null, 'the + সবার মধ্যে — most।'] }, 'বড় শব্দ — most।'),
        q('mcq', 2, 'degree.forms', { prompt: { bn: '"big"-এর comparative রূপ কোনটি?' }, options: ['biger', 'bigger', 'more big'], answer: 1, whyWrong: ['g দ্বিগুণ হয়।', null, 'ছোট শব্দে -er।'] }, 'একটা স্বর + একটা ব্যঞ্জন — দ্বিগুণ।'),
        q('mcq', 2, 'degree.forms', { prompt: { bn: '"happy"-র superlative রূপ কোনটি?' }, options: ['happyest', 'happiest', 'most happy'], answer: 1, whyWrong: ['y থেকে i হয়।', null, 'দুই সিলেবলের -y শব্দে -iest স্বাভাবিক।'] }, 'y → i — এই নিয়ম।'),
        q('mcq', 3, 'degree.forms', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['She drives more carefully than her husband.', 'She drives carefullier than her husband.', 'She drives more careful than her husband.'], answer: 0, whyWrong: [null, 'এই রূপ হয় না।', 'ক্রিয়াবিশেষণ লাগবে — carefully।'] }, '-ly ক্রিয়াবিশেষণে more।'),
        q('mcq', 3, 'degree.forms', { prompt: { bn: 'কোন বাক্যটি ভুল?' }, options: ['This is the hottest day of the year.', 'This is the most hottest day of the year.', 'Today is hotter than yesterday.'], answer: 1, whyWrong: ['ঠিক।', null, 'ঠিক।'] }, 'most আর -est একসঙ্গে নয়।'),
        q('fill', 1, 'degree.forms', { prompt: { en: 'Today is ___ than yesterday. (hot)', bn: 'ঠিক রূপ লেখো।' }, accept: ['hotter'] }, 't দ্বিগুণ — hotter।'),
        q('fill', 2, 'degree.forms', { prompt: { en: 'This is the ___ room in the house. (large)', bn: 'ঠিক রূপ লেখো।' }, accept: ['largest'] }, 'শেষে e — শুধু -st।'),
        q('error', 2, 'degree.forms', { prompt: TAP, segments: ['My sister is', 'more cleverer', 'than me.'], wrong: 1, fix: 'cleverer' }, 'দ্বিগুণ তুলনা নয়।'),
        q('error', 3, 'degree.forms', { prompt: TAP, segments: ['This is', 'the most easiest', 'question in the paper.'], wrong: 1, fix: 'the easiest' }, 'most আর -est একসঙ্গে নয়।'),
        q('correct', 2, 'degree.forms', { prompt: { en: 'This road is more wide than that one.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['This road is wider than that one.', 'This road is wider than that.'] }, 'ছোট শব্দে -er।'),
        q('translate', 2, 'degree.forms', { prompt: { bn: 'সে তার বোনের চেয়ে লম্বা।' }, accept: ['She is taller than her sister.', 'He is taller than his sister.', 'She is taller than her sister is.'] }, 'comparative + than — এই নিয়ম।'),
        q('translate', 3, 'degree.forms', { prompt: { bn: 'এটা বছরের সবচেয়ে গরম দিন।' }, accept: ['This is the hottest day of the year.', 'It is the hottest day of the year.', 'Today is the hottest day of the year.'] }, 'the + superlative + of — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Irregular forms: good, bad, little, far, old', bn: 'অনিয়মিত রূপ — good, bad, little, far, old' },
      minutes: 10,
      concepts: ['degree.irregular'],
      learn: 'কিছু বিশেষণের তুলনার রূপ নিয়ম মানে না — মুখস্থ করতে হয়: **good / well → better → best**, **bad / ill → worse → worst**, **many / much → more → most**, **little → less → least**, **far → farther / further → farthest / furthest**। **old**-এর দুই রূপ: **older / oldest** (সব ক্ষেত্রে), আর **elder / eldest** (শুধু পরিবারের সদস্যদের মধ্যে, নামপদের আগে)।',
      why: 'good, bad, much, little — এগুলো রোজকার সবচেয়ে বেশি ব্যবহৃত শব্দ, আর পরীক্ষায় "gooder", "more better", "elder than" ধরনের ভুল ধরতে বলা হয়। elder / older আর farther / further-এর পার্থক্য উচ্চতর পরীক্ষার প্রিয় প্রশ্ন।',
      concept: `**অনিয়মিত রূপ**

| Positive | Comparative | Superlative |
|---|---|---|
| good / well | better | best |
| bad / ill / badly | worse | worst |
| many / much | more | most |
| little (পরিমাণ) | less | least |
| far | farther / further | farthest / furthest |
| old | older / elder | oldest / eldest |
| late | later / latter | latest / last |

**few → fewer → fewest** (গোনা যায়), **little → less → least** (গোনা যায় না)`,
      explain: `**elder বনাম older:**
| শব্দ | কোথায় | উদাহরণ |
|---|---|---|
| elder / eldest | পরিবারের সদস্য, নামপদের আগে | my **elder** brother, the **eldest** son |
| older / oldest | সব ক্ষেত্রে, আর than-এর সঙ্গে | He is **older than** me. This is the **oldest** temple. |

**elder than ✗** → **older than** ✓

**farther বনাম further:**
- farther — শুধু দূরত্ব: The station is **farther** than the school.
- further — দূরত্ব, আর "আরও / অতিরিক্ত": **further** information, **further** studies।

**later / latter, latest / last:**
| শব্দ | অর্থ | উদাহরণ |
|---|---|---|
| later | পরে (সময়) | I will call you **later**. |
| latter | দুটোর দ্বিতীয়টি | Of tea and coffee, I prefer the **latter**. |
| latest | সবচেয়ে নতুন | the **latest** news |
| last | শেষ (ক্রমে) | the **last** bus |

**less বনাম fewer:** **fewer** students (গোনা যায়), **less** water (গোনা যায় না)।

এই শব্দগুলোর রূপ নিয়ম দিয়ে বের করা যায় না, তাই একটা ছোট তালিকা বানিয়ে রোজ একবার পড়ো। কয়েক দিনেই এগুলো মুখে চলে আসবে। পরীক্ষায় elder-older আর later-latter-এর প্রশ্ন সবচেয়ে বেশি আসে।

elder শব্দটা শুধু বিশেষণ হিসেবে নামপদের আগে বসে, তাই বাক্যের শেষে বা than-এর আগে এটা কখনও আসে না। further শব্দটা ক্রিয়া হিসেবেও চলে — to further one's career মানে নিজের কর্মজীবন এগিয়ে নেওয়া। পরীক্ষায় এই দুই শব্দের অর্থ নিয়ে প্রায়ই সরাসরি প্রশ্ন আসে, তাই উদাহরণসহ মনে রাখো।

**মনে রাখার উপায়:** "elder — পরিবারে, নামপদের আগে; than-এর আগে সবসময় older।"

**পরীক্ষার ফাঁদ:** "My brother is elder than me." → **My brother is older than me.** / **He is my elder brother.**`,
      rules: [
        { formula: 'good → better → best · bad → worse → worst · little → less → least', note: 'অনিয়মিত রূপ মুখস্থ রাখো।' },
        { formula: 'elder + family noun · older than', note: 'than-এর আগে elder বসে না।' },
      ],
      examples: [
        ex('এই কলমটা ওটার চেয়ে ভালো।', 'This pen is better than that one.', 'good → better — মনে রাখো।'),
        ex('আজকের আবহাওয়া গতকালের চেয়ে খারাপ।', 'Today\'s weather is worse than yesterday\'s.', 'bad → worse — মনে রাখো।'),
        ex('আমার দাদা ডাক্তার।', 'My elder brother is a doctor.', 'পরিবারে — elder।'),
        ex('সে আমার চেয়ে বড়।', 'He is older than me.', 'than-এর আগে older।'),
        ex('আরও তথ্যের জন্য অফিসে যোগাযোগ করো।', 'Contact the office for further information.', 'আরও — further।'),
        ex('চা আর কফির মধ্যে আমি দ্বিতীয়টা পছন্দ করি।', 'Of tea and coffee, I prefer the latter.', 'দুটোর দ্বিতীয় — latter।'),
      ],
      translate: [
        { bn: 'দাদা আমার চেয়ে তিন বছরের বড়।', en: 'My brother is three years older than me.', literal: 'My brother is three years elder than me.', note: 'than-এর আগে older।' },
        { bn: 'সর্বশেষ খবর কী?', en: 'What is the latest news?', note: 'সবচেয়ে নতুন — latest।' },
        { bn: 'এই কলমটা ওটার চেয়ে ভালো।', en: 'This pen is better than that one.' },
        { bn: 'ক্লাসে এবার কম ছাত্র এসেছে।', en: 'Fewer students came to class this time.' },
      ],
      rightWrong: [
        { wrong: 'My brother is elder than me.', right: 'My brother is older than me.', why: 'than-এর আগে older।' },
        { wrong: 'This pen is more better than that.', right: 'This pen is better than that.', why: 'better নিজেই comparative।' },
        { wrong: 'There were less people at the meeting.', right: 'There were fewer people at the meeting.', why: 'গোনা যায় — fewer।' },
      ],
      mistakes: [
        { title: 'gooder / baddest — ভুল ব্যবহার', body: 'নিয়মে চলে না — **better, best, worse, worst।**' },
        { title: 'last news — ভুল ব্যবহার', body: '"সর্বশেষ খবর" মানে নতুনতম — **the latest news।** last মানে ক্রমে শেষ (the last bus)।' },
      ],
      realLife: 'পরিবার নিয়ে লিখতে: **"My eldest sister is a teacher. She is five years older than me. My younger brother is the best footballer in our village."**',
      revision: [
        'good → better → best; bad → worse → worst — মনে রাখো।',
        'elder / eldest — পরিবারে, নামপদের আগে; than-এর আগে older।',
        'further — আরও; farther — দূরত্ব।',
        'fewer — গোনা যায়; less — গোনা যায় না।',
      ],
      items: [
        q('mcq', 1, 'degree.irregular', { prompt: { en: 'This pen is ___ than that one.', bn: '"এটা ওটার চেয়ে ভালো।"' }, options: ['gooder', 'better', 'more better'], answer: 1, whyWrong: ['এই রূপ নেই।', null, 'better নিজেই comparative।'] }, 'good → better — এই নিয়ম।'),
        q('mcq', 1, 'degree.irregular', { prompt: { en: 'He is my ___ brother.', bn: '"দাদা" — পরিবারে।' }, options: ['older', 'elder', 'oldest'], answer: 1, whyWrong: ['পরিবারের নামপদের আগে elder বেশি প্রচলিত।', null, 'দুজনের মধ্যে superlative নয়।'] }, 'পরিবারে — elder।'),
        q('mcq', 2, 'degree.irregular', { prompt: { en: 'My brother is ___ than me.', bn: 'ঠিক শব্দ বাছো।' }, options: ['elder', 'older', 'more old'], answer: 1, whyWrong: ['than-এর আগে elder নয়।', null, 'ছোট শব্দে -er।'] }, 'than-এর আগে older।'),
        q('mcq', 2, 'degree.irregular', { prompt: { en: 'There were ___ people at the meeting than last year.', bn: 'ঠিক শব্দ বাছো।' }, options: ['less', 'fewer', 'little'], answer: 1, whyWrong: ['people গোনা যায়।', null, 'comparative লাগে।'] }, 'গোনা যায় — fewer।'),
        q('mcq', 3, 'degree.irregular', { prompt: { en: 'Please contact the office for ___ information.', bn: '"আরও তথ্যের জন্য"' }, options: ['farther', 'further', 'far'], answer: 1, whyWrong: ['farther শুধু দূরত্বে।', null, 'comparative লাগে।'] }, 'আরও — further।'),
        q('mcq', 3, 'degree.irregular', { prompt: { en: 'Have you heard the ___ news?', bn: '"সর্বশেষ (নতুনতম) খবর"' }, options: ['last', 'latest', 'latter'], answer: 1, whyWrong: ['last মানে ক্রমে শেষ।', null, 'latter মানে দুটোর দ্বিতীয়।'] }, 'নতুনতম — latest।'),
        q('fill', 1, 'degree.irregular', { prompt: { en: 'Today\'s weather is ___ than yesterday\'s. (bad)', bn: 'ঠিক রূপ লেখো।' }, accept: ['worse'] }, 'bad → worse — এই নিয়ম।'),
        q('fill', 2, 'degree.irregular', { prompt: { en: 'She is the ___ singer in our school. (good)', bn: 'ঠিক রূপ লেখো।' }, accept: ['best'] }, 'good → best — এই নিয়ম।'),
        q('error', 2, 'degree.irregular', { prompt: TAP, segments: ['My cousin', 'is elder', 'than my brother.'], wrong: 1, fix: 'is older' }, 'than-এর আগে older।'),
        q('error', 3, 'degree.irregular', { prompt: TAP, segments: ['Of the two plans,', 'I like the later', 'one better.'], wrong: 1, fix: 'I like the latter' }, 'দুটোর দ্বিতীয় — latter।'),
        q('correct', 2, 'degree.irregular', { prompt: { en: 'This is the baddest film I have ever seen.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['This is the worst film I have ever seen.'] }, 'bad → worst — এই নিয়ম।'),
        q('translate', 2, 'degree.irregular', { prompt: { bn: 'দাদা আমার চেয়ে তিন বছরের বড়।' }, accept: ['My brother is three years older than me.', 'My elder brother is three years older than me.', 'My brother is three years older than I am.', 'My brother is older than me by three years.'] }, 'than-এর আগে older।'),
        q('translate', 3, 'degree.irregular', { prompt: { bn: 'ক্লাসে এবার কম ছাত্র এসেছে।' }, accept: ['Fewer students came to class this time.', 'Fewer students have come to class this time.', 'This time fewer students came to class.', 'Fewer students attended the class this time.'] }, 'গোনা যায় — fewer।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Than, as … as, and the + superlative', bn: 'than, as…as আর the + superlative' },
      minutes: 12,
      concepts: ['degree.structures'],
      learn: 'তিন মাত্রার তিনটে বাক্য-ছাঁচ। **সমান** বোঝাতে positive: **as tall as** (ততটা লম্বা), না-বাচকে **not as / not so tall as**। **দুজনের** তুলনায় comparative + **than**: taller **than**। **সবার মধ্যে** superlative-এর আগে **the**, আর পরে **in** (জায়গা / দল) বা **of** (সংখ্যা / সময়): the tallest boy **in** the class, the best **of** all।',
      why: 'বাক্যে ঠিক জায়গায় ঠিক শব্দ বসানোই আসল দক্ষতা — "as tall than", "the tallest of the class", superlative-এ the বাদ — এগুলো error spotting-এর নিয়মিত প্রশ্ন। চাকরির প্রতিবেদন আর রচনায় তুলনা লিখতেও এই ছাঁচগুলো লাগে।',
      concept: `**তিনটে ছাঁচ**

| মাত্রা | ছাঁচ | উদাহরণ |
|---|---|---|
| Positive | as + adj + as | Rina is **as tall as** Mina. |
| Positive (না) | not as / so + adj + as | Rina is **not so tall as** Mina. |
| Comparative | adj-er / more adj + than | Rina is **taller than** Mina. |
| Superlative | the + adj-est / most adj + in / of | Rina is **the tallest** girl **in** the class. |

**in বনাম of (superlative-এর পরে):**
| in | of |
|---|---|
| জায়গা বা দল: in the class, in India, in the world | সংখ্যা বা সময়: of all, of the three, of the year |`,
      explain: `**as … as — দুই দিকেই as:**
- He runs **as fast as** his brother. (as fast **than** ✗)
- এটাও দেখো: **twice as** big **as**, **half as** much **as**।

**than-এর পরে সর্বনাম:**
- He is taller **than I** (am). — আনুষ্ঠানিক
- He is taller **than me**. — কথ্য, চলে
- পরীক্ষায় **than I / than he** নিরাপদ।

**the বাদ দিয়ো না:** She is **the** best student. (She is best student ✗)

**the + comparative … the + comparative (যত … তত):**
- **The more** you read, **the more** you learn.
- **The higher** you climb, **the colder** it gets.

**দুজনের মধ্যে the + comparative + of the two:**
- Rina is **the taller of the two** sisters. (দুজনের মধ্যে superlative নয়)

**preposition-এর বদলে than নয়:** superior **to**, inferior **to**, senior **to**, junior **to**, prefer … **to** (অংশ ৫)।

বাক্যে তুলনা লেখার আগে দেখো কতজনের তুলনা হচ্ছে — সমান হলে as … as, দুজন হলে than, তিন বা বেশি হলে the + superlative। এই সংখ্যাটাই ঠিক করে দেয় কোন ছাঁচ বসবে।

than-এর পরে সর্বনাম নিয়ে বিতর্ক আছে — আনুষ্ঠানিক লেখায় than I, than he লেখা হয়, কারণ পরে একটা ক্রিয়া উহ্য থাকে (than I am)। কথ্য ইংরেজিতে than me খুব স্বাভাবিক। পরীক্ষায় দুটো বিকল্প থাকলে কর্তা রূপটা বেছে নেওয়াই নিরাপদ। superlative-এর পরে কোন preposition বসবে তা নিয়েও সতর্ক থাকো, কারণ এটা error spotting-এর প্রিয় বিষয়।

**মনে রাখার উপায়:** "সমান — as…as; দুজন — than; সবাই — the…in / of।"

**পরীক্ষার ফাঁদ:** "He is the tallest of the class." → জায়গা / দল — **in the class**.`,
      rules: [
        { formula: 'as + adj + as · adj-er + than · the + adj-est + in / of', note: 'সমান, দুজন, সবার মধ্যে — তিন ছাঁচ।' },
        { formula: 'The + comparative …, the + comparative …', note: 'যত … তত — দুই দিকেই the।' },
      ],
      examples: [
        ex('রিনা মিনার মতোই লম্বা।', 'Rina is as tall as Mina.', 'সমান — as…as।'),
        ex('রিনা মিনার মতো লম্বা নয়।', 'Rina is not so tall as Mina.', 'না-বাচকে not so…as।'),
        ex('সে ক্লাসের সবচেয়ে লম্বা মেয়ে।', 'She is the tallest girl in the class.', 'দল — in।'),
        ex('তিনজনের মধ্যে সে সেরা।', 'She is the best of the three.', 'সংখ্যা — of।'),
        ex('যত পড়বে, তত শিখবে।', 'The more you read, the more you learn.', 'যত … তত।'),
        ex('দুই বোনের মধ্যে রিনা লম্বা।', 'Rina is the taller of the two sisters.', 'দুজনের মধ্যে — comparative।'),
      ],
      translate: [
        { bn: 'যত পড়বে, তত শিখবে।', en: 'The more you read, the more you learn.', literal: 'How much you read, that much you learn.', note: 'the + comparative, the + comparative — মনে রাখো।' },
        { bn: 'সে ক্লাসের সবচেয়ে লম্বা মেয়ে।', en: 'She is the tallest girl in the class.', note: 'দল বা জায়গা — in।' },
        { bn: 'রিনা মিনার মতোই লম্বা।', en: 'Rina is as tall as Mina.' },
        { bn: 'সে তার ভাইয়ের মতো দ্রুত দৌড়ায়।', en: 'He runs as fast as his brother.' },
      ],
      rightWrong: [
        { wrong: 'He runs as fast than his brother.', right: 'He runs as fast as his brother.', why: 'as…as — দুই দিকে as।' },
        { wrong: 'She is the tallest girl of the class.', right: 'She is the tallest girl in the class.', why: 'দল — in।' },
        { wrong: 'Rina is the tallest of the two sisters.', right: 'Rina is the taller of the two sisters.', why: 'দুজনের মধ্যে comparative।' },
      ],
      mistakes: [
        { title: 'superlative-এ the বাদ', body: '**She is best student in the class.** ভুল — **She is the best student in the class।**' },
        { title: 'যত…তত-তে the বাদ', body: '**More you practise, better you get.** ভুল — **The more you practise, the better you get।**' },
      ],
      realLife: 'প্রতিবেদনে: **"Kolkata is the largest city in eastern India. It is not as crowded as Mumbai, but the more it grows, the more traffic it faces."**',
      revision: [
        'সমান — as + adj + as; না-বাচকে not so / as … as।',
        'দুজন — comparative + than।',
        'সবাই — the + superlative + in (দল) / of (সংখ্যা)।',
        'যত … তত — the + comparative, the + comparative।',
      ],
      items: [
        q('mcq', 1, 'degree.structures', { prompt: { en: 'Rina is as tall ___ Mina.', bn: 'ঠিক শব্দ বাছো।' }, options: ['than', 'as', 'like'], answer: 1, whyWrong: ['as…as — than নয়।', null, 'এখানে like চলে না।'] }, 'as…as — এই নিয়ম।'),
        q('mcq', 1, 'degree.structures', { prompt: { en: 'She is ___ best student in the class.', bn: 'ঠিক শব্দ বাছো।' }, options: ['a', 'the', '—'], answer: 1, whyWrong: ['superlative-এ the।', null, 'the বাদ দেওয়া যায় না।'] }, 'superlative-এর আগে the।'),
        q('mcq', 2, 'degree.structures', { prompt: { en: 'She is the tallest girl ___ the class.', bn: 'ঠিক preposition বাছো।' }, options: ['of', 'in', 'from'], answer: 1, whyWrong: ['দল বা জায়গায় in।', null, 'from চলে না।'] }, 'দল — in।'),
        q('mcq', 2, 'degree.structures', { prompt: { en: 'Rina is the ___ of the two sisters.', bn: 'দুজনের মধ্যে।' }, options: ['tallest', 'taller', 'most tall'], answer: 1, whyWrong: ['দুজনের মধ্যে superlative নয়।', null, 'superlative আর ভুল রূপ।'] }, 'দুজন — comparative।'),
        q('mcq', 3, 'degree.structures', { prompt: { bn: '"যত পড়বে, তত শিখবে।" — কোনটি?' }, options: ['More you read, more you learn.', 'The more you read, the more you learn.', 'The more you read, more you learn.'], answer: 1, whyWrong: ['the নেই।', null, 'দ্বিতীয় অংশে the নেই।'] }, 'দুই দিকেই the।'),
        q('mcq', 3, 'degree.structures', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['This box is twice as heavy as that one.', 'This box is twice heavier as that one.', 'This box is twice as heavy than that one.'], answer: 0, whyWrong: [null, 'twice as … as — মনে রাখো।', 'as…as — than নয়।'] }, 'twice as … as — এই নিয়ম।'),
        q('fill', 1, 'degree.structures', { prompt: { en: 'He runs as fast ___ his brother.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['as'] }, 'as…as — এই নিয়ম।'),
        q('fill', 2, 'degree.structures', { prompt: { en: 'She is the best ___ all.', bn: 'ঠিক preposition লেখো।' }, accept: ['of'] }, 'সংখ্যা — of।'),
        q('error', 2, 'degree.structures', { prompt: TAP, segments: ['Mount Everest is', 'the highest peak', 'of the world.'], wrong: 2, fix: 'in the world.' }, 'জায়গা — in।'),
        q('error', 3, 'degree.structures', { prompt: TAP, segments: ['The harder you work,', 'better', 'your result will be.'], wrong: 1, fix: 'the better' }, 'যত…তত — দুই দিকে the।'),
        q('correct', 2, 'degree.structures', { prompt: { en: 'He is as clever than his sister.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He is as clever as his sister.', 'He is cleverer than his sister.', 'He is more clever than his sister.'] }, 'as…as বা comparative + than।'),
        q('translate', 2, 'degree.structures', { prompt: { bn: 'সে ক্লাসের সবচেয়ে লম্বা মেয়ে।' }, accept: ['She is the tallest girl in the class.', 'She is the tallest girl in her class.', 'She is the tallest in the class.', 'She is the tallest in her class.'] }, 'the + superlative + in — এই নিয়ম।'),
        q('translate', 3, 'degree.structures', { prompt: { bn: 'যত অনুশীলন করবে, তত ভালো হবে।' }, accept: ['The more you practise, the better you will become.', 'The more you practice, the better you will become.', 'The more you practise, the better you become.', 'The more you practice, the better you become.', 'The more you practise, the better you will get.', 'The more you practice, the better you will get.', 'The more you practise, the better you get.', 'The more you practice, the better you get.'] }, 'the more …, the more … — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Interchange of degree', bn: 'মাত্রার অদলবদল' },
      minutes: 14,
      concepts: ['degree.interchange'],
      learn: 'অর্থ না বদলে একই তুলনা তিন মাত্রায় লেখা যায়। **Superlative**: Kolkata is **the largest** city in West Bengal. **Comparative**: Kolkata is **larger than any other** city in West Bengal. **Positive**: **No other** city in West Bengal is **as large as** Kolkata. মূল কৌশল: comparative-এ **any other** (একবচন), positive-এ **No other … as … as**।',
      why: 'WBCS, Clerkship আর স্কুলের পরীক্ষায় "Change the degree" প্রায় নিশ্চিত প্রশ্ন। সবচেয়ে চেনা ভুল — "any other cities" (বহুবচন) আর "one of the best" থেকে রূপান্তরে "very few" ভুলে যাওয়া। নিয়ম জানা থাকলে এটা সবচেয়ে সহজ নম্বর।',
      concept: `**তিন মাত্রায় একই কথা**

| মাত্রা | বাক্য |
|---|---|
| Superlative | Kolkata is **the largest** city in West Bengal. |
| Comparative | Kolkata is **larger than any other** city in West Bengal. |
| Positive | **No other** city in West Bengal is **as large as** Kolkata. |

**"one of the" থাকলে**
| মাত্রা | বাক্য |
|---|---|
| Superlative | Tagore is **one of the greatest** poets. |
| Comparative | Tagore is **greater than most other** poets. |
| Positive | **Very few** poets are **as great as** Tagore. |

**দুজনের তুলনা**
| Comparative | Positive |
|---|---|
| Ram is **taller than** Shyam. | Shyam is **not as tall as** Ram. |`,
      explain: `**ধাপে ধাপে (superlative → comparative → positive):**
1. the + -est → -er + **than any other** + একবচন নামপদ
2. বাক্য উল্টে: **No other** + একবচন নামপদ + is **as** + positive + **as** + মূল কর্তা

**any other / all other:**
- larger than **any other city** (একবচন) ✓
- larger than **all other cities** (বহুবচন) ✓
- larger than **any other cities** ✗

**one of the → most other / very few:**
- Superlative: one of the + -est + বহুবচন
- Comparative: -er than **most other** + বহুবচন
- Positive: **Very few** + বহুবচন + are as … as

**positive থেকে comparative (দুজন):**
- Shyam is **not as tall as** Ram. → Ram is **taller than** Shyam. (কর্তা উল্টে যায়)
- Rina is **as clever as** Mina. → Mina is **not cleverer than** Rina.

**অনিয়মিত শব্দেও একই:** She is the best singer. → She is better than any other singer. → No other singer is as good as she.

রূপান্তরের পর তিনটে বাক্য পাশাপাশি পড়ে দেখো — তিনটেরই অর্থ এক কিনা। সবচেয়ে বেশি ভুল হয় কর্তা উল্টাতে ভুলে গিয়ে, বা other শব্দটা বাদ দিয়ে। other বাদ দিলে মূল জিনিসটা নিজের সঙ্গেই তুলনা হয়ে যায়, যা যুক্তিহীন।

উল্টো দিকেও অভ্যাস করো — positive থেকে superlative। No other দিয়ে শুরু বাক্যে যে নামটা শেষে আছে, সেটাই superlative বাক্যের কর্তা হবে। তারপর the আর -est বসিয়ে মূল নামপদ আর জায়গা যোগ করো। বই বা খবরের কাগজ থেকে সবচেয়ে বড়, সবচেয়ে লম্বা, সবচেয়ে পুরোনো জাতীয় তথ্য নিয়ে তিন মাত্রায় লিখলে সাধারণ জ্ঞানও ঝালিয়ে নেওয়া হয়।

**মনে রাখার উপায়:** "the -est → -er than any other → No other … as … as।"

**পরীক্ষার ফাঁদ:** "Kolkata is larger than any city in West Bengal." → other লাগবে: **…than any other city…**`,
      rules: [
        { formula: 'the -est = -er than any other + singular = No other … as … as', note: 'any other-এর পরে একবচন নামপদ।' },
        { formula: 'one of the -est = -er than most other = Very few … as … as', note: '"one of the" থাকলে most other / very few।' },
      ],
      examples: [
        ex('কলকাতা পশ্চিমবঙ্গের সবচেয়ে বড় শহর।', 'Kolkata is the largest city in West Bengal.', 'superlative — মনে রাখো।'),
        ex('কলকাতা পশ্চিমবঙ্গের অন্য যেকোনো শহরের চেয়ে বড়।', 'Kolkata is larger than any other city in West Bengal.', 'comparative — any other — মনে রাখো।'),
        ex('পশ্চিমবঙ্গের আর কোনো শহর কলকাতার মতো বড় নয়।', 'No other city in West Bengal is as large as Kolkata.', 'positive — no other — মনে রাখো।'),
        ex('রবীন্দ্রনাথ শ্রেষ্ঠ কবিদের একজন।', 'Tagore is one of the greatest poets.', 'one of the — মনে রাখো।'),
        ex('খুব কম কবিই রবীন্দ্রনাথের মতো মহান।', 'Very few poets are as great as Tagore.', 'very few — মনে রাখো।'),
        ex('শ্যাম রামের মতো লম্বা নয়।', 'Shyam is not as tall as Ram.', 'দুজন — positive।'),
      ],
      translate: [
        { bn: 'আর কোনো শহর কলকাতার মতো বড় নয়।', en: 'No other city is as large as Kolkata.', literal: 'Any city is not large like Kolkata.', note: 'positive — no other … as … as — মনে রাখো।' },
        { bn: 'কলকাতা অন্য যেকোনো শহরের চেয়ে বড়।', en: 'Kolkata is larger than any other city.', note: 'any other + একবচন।' },
        { bn: 'খুব কম কবিই রবীন্দ্রনাথের মতো মহান।', en: 'Very few poets are as great as Tagore.' },
        { bn: 'রবীন্দ্রনাথ শ্রেষ্ঠ কবিদের একজন।', en: 'Tagore is one of the greatest poets.' },
      ],
      rightWrong: [
        { wrong: 'Kolkata is larger than any city in West Bengal.', right: 'Kolkata is larger than any other city in West Bengal.', why: 'other লাগবে, নইলে নিজের সঙ্গেই তুলনা।' },
        { wrong: 'Kolkata is larger than any other cities.', right: 'Kolkata is larger than any other city.', why: 'any other-এর পরে একবচন।' },
        { wrong: 'Tagore is one of the greatest poet.', right: 'Tagore is one of the greatest poets.', why: 'one of the-র পরে বহুবচন।' },
      ],
      mistakes: [
        { title: 'other বাদ দেওয়া', body: '**Gold is more precious than any metal.** — সোনা নিজেও ধাতু। ঠিক: **than any other metal।**' },
        { title: 'one of the থেকে any other', body: '**one of the greatest** → **greater than any other** ভুল — অর্থ বদলে যায়। ঠিক: **greater than most other।**' },
      ],
      realLife: 'কুইজে: **"The Ganga is the longest river in India. No other Indian river is as long as the Ganga. It is longer than any other river in the country."**',
      revision: [
        'the -est → -er than any other + একবচন।',
        '→ No other + একবচন + is as … as।',
        'one of the -est → -er than most other → Very few … as … as — মনে রাখো।',
        'দুজন: A is -er than B = B is not as … as A।',
      ],
      items: [
        q('mcq', 1, 'degree.interchange', { prompt: { en: 'Kolkata is the largest city in West Bengal.', bn: 'comparative রূপ কোনটি?' }, options: ['Kolkata is larger than any city in West Bengal.', 'Kolkata is larger than any other city in West Bengal.', 'Kolkata is larger than any other cities in West Bengal.'], answer: 1, whyWrong: ['other নেই।', null, 'any other-এর পরে একবচন।'] }, 'any other + একবচন।'),
        q('mcq', 1, 'degree.interchange', { prompt: { en: 'Kolkata is the largest city in West Bengal.', bn: 'positive রূপ কোনটি?' }, options: ['No other city in West Bengal is as large as Kolkata.', 'No city in West Bengal is larger as Kolkata.', 'Kolkata is as large as other cities.'], answer: 0, whyWrong: [null, 'as…as বা other নেই।', 'অর্থ বদলে গেছে।'] }, 'no other … as … as — এই নিয়ম।'),
        q('mcq', 2, 'degree.interchange', { prompt: { en: 'Tagore is one of the greatest poets.', bn: 'positive রূপ কোনটি?' }, options: ['No other poet is as great as Tagore.', 'Very few poets are as great as Tagore.', 'Very few poet is as great as Tagore.'], answer: 1, whyWrong: ['one of the — very few লাগবে।', null, 'very few-র পরে বহুবচন।'] }, 'one of the → very few — এই নিয়ম।'),
        q('mcq', 2, 'degree.interchange', { prompt: { en: 'Tagore is one of the greatest poets.', bn: 'comparative রূপ কোনটি?' }, options: ['Tagore is greater than any other poet.', 'Tagore is greater than most other poets.', 'Tagore is greater than all poets.'], answer: 1, whyWrong: ['অর্থ বদলে গেছে।', null, 'অর্থ বদলে গেছে।'] }, 'one of the → most other — এই নিয়ম।'),
        q('mcq', 3, 'degree.interchange', { prompt: { en: 'Shyam is not as tall as Ram.', bn: 'comparative রূপ কোনটি?' }, options: ['Shyam is taller than Ram.', 'Ram is taller than Shyam.', 'Ram is not taller than Shyam.'], answer: 1, whyWrong: ['অর্থ উল্টো।', null, 'অর্থ উল্টো।'] }, 'কর্তা উল্টে যায়।'),
        q('mcq', 3, 'degree.interchange', { prompt: { en: 'She is the best singer in our school.', bn: 'positive রূপ কোনটি?' }, options: ['No other singer in our school is as good as she.', 'No other singer in our school is as best as she.', 'No other singer in our school is better as she.'], answer: 0, whyWrong: [null, 'positive — good — মনে রাখো।', 'as…as লাগে।'] }, 'best → as good as — এই নিয়ম।'),
        q('fill', 1, 'degree.interchange', { prompt: { en: 'Gold is more precious than any ___ metal.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['other'] }, 'any other — এই নিয়ম।'),
        q('fill', 2, 'degree.interchange', { prompt: { en: '___ few poets are as great as Tagore.', bn: '"one of the greatest" থেকে positive।' }, accept: ['Very'] }, 'very few — এই নিয়ম।'),
        q('error', 2, 'degree.interchange', { prompt: TAP, segments: ['The Ganga is longer', 'than any river', 'in India.'], wrong: 1, fix: 'than any other river' }, 'other লাগবে।'),
        q('error', 3, 'degree.interchange', { prompt: TAP, segments: ['Iron is more useful', 'than any other metals', 'in daily life.'], wrong: 1, fix: 'than any other metal' }, 'any other-এর পরে একবচন।'),
        q('correct', 2, 'degree.interchange', { prompt: { en: 'Delhi is bigger than any city in India.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Delhi is bigger than any other city in India.', 'Delhi is bigger than all other cities in India.'] }, 'other লাগবে।'),
        q('translate', 2, 'degree.interchange', { prompt: { bn: 'আর কোনো শহর কলকাতার মতো বড় নয়।' }, accept: ['No other city is as large as Kolkata.', 'No other city is as big as Kolkata.', 'No other city is so large as Kolkata.', 'No other city is so big as Kolkata.'] }, 'no other … as … as — এই নিয়ম।'),
        q('build', 3, 'degree.interchange', { prompt: { bn: 'comparative রূপ সাজাও: "Everest is the highest mountain in the world."' }, words: ['Everest', 'is', 'higher', 'than', 'any', 'other', 'mountain', 'in', 'the', 'world.'], accept: ['Everest is higher than any other mountain in the world.'] }, 'any other + একবচন।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Common errors: senior to, prefer to, comparing like with like', bn: 'চেনা ভুল — senior to, prefer to, সমান জিনিসের তুলনা' },
      minutes: 12,
      concepts: ['degree.errors'],
      learn: 'কিছু ল্যাটিন-মূলের শব্দ (-or দিয়ে শেষ) তুলনায় **than নয়, to** নেয়: **superior to, inferior to, senior to, junior to, prior to**, আর **prefer … to**। আরেকটা বড় নিয়ম — **একই ধরনের জিনিসের তুলনা** করো: The climate of Darjeeling is better **than that of** Kolkata (climate-এর সঙ্গে climate), than Kolkata ✗। আর কিছু বিশেষণের তুলনা হয় না: **unique, perfect, complete, round** — "more perfect" ✗।',
      why: 'এই ভুলগুলো SSC, WBCS, ব্যাংক — সব error spotting-এর একেবারে নিয়মিত প্রশ্ন: "He is senior than me", "I prefer tea than coffee", "The population of Delhi is greater than Kolkata"। একবার নিয়মগুলো শিখে নিলে নিশ্চিত নম্বর।',
      concept: `**than নয় — to**

| ✗ | ✓ |
|---|---|
| He is senior **than** me. | He is senior **to** me. |
| This cloth is superior **than** that. | This cloth is superior **to** that. |
| I prefer tea **than** coffee. | I prefer tea **to** coffee. |
| She is junior **than** her cousin. | She is junior **to** her cousin. |

**সমান জিনিসের তুলনা — that of / those of**

| ✗ | ✓ |
|---|---|
| The population of Delhi is greater than Kolkata. | The population of Delhi is greater than **that of** Kolkata. |
| The roads of Delhi are wider than Kolkata. | The roads of Delhi are wider than **those of** Kolkata. |`,
      explain: `**that of / those of:** একবচন জিনিস হলে **that of**, বহুবচন হলে **those of**।
- The **climate** of Darjeeling is cooler than **that of** Siliguri.
- The **houses** of this street are older than **those of** that street.
- সম্বন্ধ দিয়েও চলে: My **book** is better than **Rina's** (book)।

**তুলনা হয় না এমন বিশেষণ:** unique, perfect, complete, round, square, ideal, entire, chief, extreme।
- This is **the most unique** design ✗ → This is a **unique** design.
- (তবে "more nearly perfect" চলে)

**prefer-এর দুই ছাঁচ:**
- I prefer **tea to coffee**. (নামপদ to নামপদ)
- I prefer **walking to running**. (-ing to -ing)
- I prefer **to walk rather than run**. (to V1 rather than V1)

**preferable-এর আগে more নয়:** This is **preferable to** that. (more preferable ✗)

**অন্য শব্দজোড়া:** **different from** (than নয় — পরীক্ষায়), **similar to**, **the same as**।

পরীক্ষার প্রশ্নে বাক্যে than দেখলেই দুটো জিনিস যাচাই করো — বিশেষণটা -or শব্দ কিনা (তাহলে to), আর than-এর দুই পাশে একই ধরনের জিনিস কিনা (না হলে that of / those of)। এই দুই প্রশ্নেই বেশিরভাগ ভুল ধরা পড়ে।

এই শব্দগুলোর পরে to বসার কারণ হলো এরা ল্যাটিন থেকে এসেছে, যেখানে তুলনার অর্থ শব্দের ভেতরেই আছে। তাই এদের আগে more বা পরে than বসালে তুলনা দু'বার হয়ে যায়। এক তালিকায় শব্দগুলো লিখে রাখো — senior, junior, superior, inferior, prior, anterior, posterior — আর প্রতিটা দিয়ে একটা করে বাক্য বানাও। প্রতিদিনের কথাতেও ব্যবহার করলে ভুল আর হবে না।

**মনে রাখার উপায়:** "-or শব্দে to; জিনিসের সঙ্গে জিনিসের তুলনা — that of।"

**পরীক্ষার ফাঁদ:** "He is more superior to me." → superior নিজেই তুলনা: **He is superior to me.**`,
      rules: [
        { formula: 'senior / junior / superior / inferior / prior + to · prefer A to B', note: 'এই শব্দগুলোর পরে than নয় — to।' },
        { formula: 'compare like with like: than that of / those of', note: 'একই ধরনের জিনিসের তুলনা করো।' },
      ],
      examples: [
        ex('সে আমার সিনিয়র।', 'He is senior to me.', 'senior — to — মনে রাখো।'),
        ex('আমি কফির চেয়ে চা পছন্দ করি।', 'I prefer tea to coffee.', 'prefer … to — মনে রাখো।'),
        ex('এই কাপড়টা ওটার চেয়ে ভালো মানের।', 'This cloth is superior to that.', 'superior — to — মনে রাখো।'),
        ex('দিল্লির জনসংখ্যা কলকাতার চেয়ে বেশি।', 'The population of Delhi is greater than that of Kolkata.', 'that of — সমান জিনিস।'),
        ex('দিল্লির রাস্তা কলকাতার রাস্তার চেয়ে চওড়া।', 'The roads of Delhi are wider than those of Kolkata.', 'বহুবচন — those of।'),
        ex('এটা একটা অনন্য নকশা।', 'This is a unique design.', 'unique-এর তুলনা হয় না।'),
      ],
      translate: [
        { bn: 'আমি কফির চেয়ে চা পছন্দ করি।', en: 'I prefer tea to coffee.', literal: 'I prefer tea than coffee.', note: 'prefer-এর সঙ্গে to।' },
        { bn: 'দার্জিলিঙের আবহাওয়া শিলিগুড়ির চেয়ে ঠান্ডা।', en: 'The climate of Darjeeling is cooler than that of Siliguri.', note: 'আবহাওয়ার সঙ্গে আবহাওয়া — that of।' },
        { bn: 'সে আমার চেয়ে দু\'বছরের সিনিয়র।', en: 'He is senior to me by two years.' },
        { bn: 'এই কাপড়টা ওটার চেয়ে ভালো মানের।', en: 'This cloth is superior to that one.' },
      ],
      rightWrong: [
        { wrong: 'He is senior than me.', right: 'He is senior to me.', why: 'senior-এর পরে to।' },
        { wrong: 'I prefer tea than coffee.', right: 'I prefer tea to coffee.', why: 'prefer … to — মনে রাখো।' },
        { wrong: 'The population of Delhi is greater than Kolkata.', right: 'The population of Delhi is greater than that of Kolkata.', why: 'জনসংখ্যার সঙ্গে জনসংখ্যা।' },
      ],
      mistakes: [
        { title: 'more superior / most unique — ভুল ব্যবহার', body: '**superior, unique, perfect** নিজেই চূড়ান্ত — **more superior, most unique, more perfect** ভুল।' },
        { title: 'শহরের সঙ্গে জনসংখ্যার তুলনা', body: '**The climate of Darjeeling is better than Kolkata.** — আবহাওয়া বনাম শহর। ঠিক: **than that of Kolkata।**' },
      ],
      realLife: 'চাকরির ক্ষেত্রে: **"Mr Das is senior to me in the office, but my salary is higher than that of many senior staff. I prefer working in the morning to working at night."**',
      revision: [
        'senior, junior, superior, inferior, prior — to — মনে রাখো।',
        'prefer A to B; preferable to (more নয়)।',
        'সমান জিনিসের তুলনা — that of / those of।',
        'unique, perfect, complete — তুলনা হয় না।',
      ],
      items: [
        q('mcq', 1, 'degree.errors', { prompt: { en: 'He is senior ___ me.', bn: 'ঠিক শব্দ বাছো।' }, options: ['than', 'to', 'from'], answer: 1, whyWrong: ['senior-এর পরে than নয়।', null, 'from চলে না।'] }, 'senior — to — এই নিয়ম।'),
        q('mcq', 1, 'degree.errors', { prompt: { en: 'I prefer tea ___ coffee.', bn: 'ঠিক শব্দ বাছো।' }, options: ['than', 'to', 'over than'], answer: 1, whyWrong: ['prefer-এর সঙ্গে than নয়।', null, 'এমন রূপ নেই।'] }, 'prefer … to — এই নিয়ম।'),
        q('mcq', 2, 'degree.errors', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The population of Delhi is greater than Kolkata.', 'The population of Delhi is greater than that of Kolkata.', 'The population of Delhi is greater than those of Kolkata.'], answer: 1, whyWrong: ['জনসংখ্যার সঙ্গে শহরের তুলনা।', null, 'population একবচন — that of।'] }, 'একবচন — that of।'),
        q('mcq', 2, 'degree.errors', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['This is the most unique design.', 'This is a unique design.', 'This is a more unique design.'], answer: 1, whyWrong: ['unique-এর তুলনা হয় না।', null, 'unique-এর তুলনা হয় না।'] }, 'unique — তুলনা নেই।'),
        q('mcq', 3, 'degree.errors', { prompt: { en: 'The roads of Delhi are wider than ___ of Kolkata.', bn: 'ঠিক শব্দ বাছো।' }, options: ['that', 'those', 'them'], answer: 1, whyWrong: ['roads বহুবচন।', null, 'এখানে them চলে না।'] }, 'বহুবচন — those of।'),
        q('mcq', 3, 'degree.errors', { prompt: { bn: 'কোন বাক্যটি ভুল?' }, options: ['This cloth is superior to that.', 'This cloth is more superior to that.', 'This plan is preferable to that.'], answer: 1, whyWrong: ['ঠিক।', null, 'ঠিক।'] }, 'superior-এর আগে more নয়।'),
        q('fill', 1, 'degree.errors', { prompt: { en: 'This cloth is inferior ___ that one.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['to'] }, 'inferior — to — এই নিয়ম।'),
        q('fill', 2, 'degree.errors', { prompt: { en: 'The climate of Darjeeling is cooler than ___ of Siliguri.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['that'] }, 'একবচন — that of।'),
        q('error', 2, 'degree.errors', { prompt: TAP, segments: ['My sister is', 'junior than me', 'by three years.'], wrong: 1, fix: 'junior to me' }, 'junior — to — এই নিয়ম।'),
        q('error', 3, 'degree.errors', { prompt: TAP, segments: ['The salary of a teacher', 'is lower than', 'a doctor.'], wrong: 2, fix: 'that of a doctor.' }, 'বেতনের সঙ্গে বেতন — that of।'),
        q('correct', 2, 'degree.errors', { prompt: { en: 'I prefer walking than running.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I prefer walking to running.', 'I prefer to walk rather than run.'] }, 'prefer -ing to -ing — এই নিয়ম।'),
        q('translate', 2, 'degree.errors', { prompt: { bn: 'আমি কফির চেয়ে চা পছন্দ করি।' }, accept: ['I prefer tea to coffee.', 'I like tea better than coffee.', 'I like tea more than coffee.'] }, 'prefer … to — এই নিয়ম।'),
        q('translate', 3, 'degree.errors', { prompt: { bn: 'দার্জিলিঙের আবহাওয়া শিলিগুড়ির চেয়ে ঠান্ডা।' }, accept: ['The climate of Darjeeling is cooler than that of Siliguri.', 'The weather of Darjeeling is cooler than that of Siliguri.', 'The climate of Darjeeling is colder than that of Siliguri.', 'The weather of Darjeeling is colder than that of Siliguri.', 'Darjeeling\'s climate is cooler than that of Siliguri.', 'Darjeeling\'s climate is cooler than Siliguri\'s.'] }, 'সমান জিনিস — that of।'),
      ],
    }),
  ],
};
