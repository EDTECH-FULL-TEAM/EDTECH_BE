'use strict';

/**
 * L5-08 Commonly Misspelled Words. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: spelling rules that cover most errors — ie / ei and the silent final e; doubling the final consonant and
 * y → i; -able / -ible and the words to learn by sight; then the exam list (accommodate, committee, necessary,
 * separate, occurrence, privilege …) with memory tricks.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল বানানের অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L5-08-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-08',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বানানের নিয়ম আর চেনা ভুল: ie / ei আর শেষের নীরব e; শেষ ব্যঞ্জন দ্বিগুণ করা আর y থেকে i; -able / -ible; আর পরীক্ষায় বারবার ভুল হওয়া শব্দের তালিকা (accommodate, committee, necessary, separate) — মনে রাখার কৌশলসহ।',
    en: 'Spelling rules (ie / ei, final e, doubling, y → i, -able / -ible) and the exam list of commonly misspelled words.',
  },
  prerequisites: ['L0-03', 'L5-07'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'ie / ei and the silent final e', bn: 'ie না ei, আর শেষের নীরব e' },
      minutes: 12,
      concepts: ['spell.ie_ei_e'],
      learn: '**ie / ei:** পুরোনো ছড়া — **"i before e, except after c"** — যখন উচ্চারণ "ঈ": **believe, achieve, field, piece**; কিন্তু c-র পরে **ei**: **receive, ceiling, deceive, receipt**। উচ্চারণ "এই" হলে **ei**: **eight, weight, neighbour, vein**। ব্যতিক্রম মুখস্থ: **seize, weird, either, neither, protein**। **শেষের নীরব e:** স্বরবর্ণ দিয়ে শুরু প্রত্যয়ের আগে e বাদ — **make → making, hope → hoping, use → usable**; ব্যঞ্জন দিয়ে শুরু প্রত্যয়ের আগে e থাকে — **hope → hopeful, move → movement**।',
      why: '"recieve", "beleive", "writting", "comeing", "arguement" — চিঠি আর পরীক্ষার খাতায় সবচেয়ে বেশি দেখা বানান ভুল এই দুই নিয়ম থেকে আসে। SSC আর ব্যাংক পরীক্ষায় "correctly spelt word" প্রশ্নে এই শব্দগুলোই বারবার আসে। দুটো নিয়ম জানলে কয়েকশো শব্দের বানান নিশ্চিত হয়ে যায়।',
      concept: `**ie / ei**

| নিয়ম | উদাহরণ |
|---|---|
| "ঈ" উচ্চারণ — ie | believe, achieve, field, piece, chief, niece |
| c-র পরে — ei | receive, ceiling, deceive, receipt, conceive |
| "এই" উচ্চারণ — ei | eight, weight, neighbour, vein, reign |
| ব্যতিক্রম | seize, weird, either, neither, protein, leisure |
| c-র পরে ie, কিন্তু "ঈ" নয় | science, ancient, efficient |

**শেষের নীরব e**

| প্রত্যয় | e | উদাহরণ |
|---|---|---|
| স্বরবর্ণে শুরু (-ing, -ed, -able, -er) | বাদ | make → making, write → writing, use → usable, love → lovable |
| ব্যঞ্জনে শুরু (-ful, -ment, -ly, -ness) | থাকে | hope → hopeful, move → movement, safe → safely, late → lateness |

**ব্যতিক্রম**
| শব্দ | কেন |
|---|---|
| argue → argument | e বাদ (ব্যঞ্জনের আগেও) |
| true → truly | e বাদ |
| nine → ninth, whole → wholly | e বাদ |
| notice → noticeable, change → changeable | নরম c / g রাখতে e থাকে |
| see → seeing, agree → agreeing | ee থাকে |`,
      explain: `**কেন "except after c"?**
c-র পরে ie লিখলে উচ্চারণ "সি" না হয়ে বদলে যেতে পারে; তাই c-র পরে "ঈ" শব্দে ei — re**cei**ve, de**cei**ve। মনে রাখার বাক্য: **"I received a receipt from the ceiling-fan shop."** — তিনটেতেই cei।

**ব্যতিক্রমের বাক্য:** "**Neither** **weird** **foreigner** **seized** the **leisure**." — সবকটা ei, নিয়ম মানে না।

**নীরব e-এর যুক্তি:**
- making — "makeing" লিখলে দুটো স্বর পাশাপাশি; e বাদ দিলেও উচ্চারণ একই থাকে।
- hopeful — e বাদ দিলে "hopful" — উচ্চারণ বদলে যেত, তাই রাখা হয়।

**hoping বনাম hopping:**
- **hope → hoping** (আশা করা) — e বাদ, একটা p।
- **hop → hopping** (লাফানো) — শেষ ব্যঞ্জন দ্বিগুণ (পরের অংশে)।
- একটা অক্ষরে অর্থ বদলে যায়!

**chief বনাম thief বনাম niece:** সব "ঈ" উচ্চারণ, c-র পরে নয় — তাই ie।

বানান মনে রাখার সেরা উপায় হাতে লেখা। কঠিন শব্দটা তিনবার হাতে লেখো, একবার চোখ বন্ধ করে বানান বলো, তারপর মিলিয়ে দেখো। টাইপ করার চেয়ে হাতে লেখায় বানান অনেক বেশি মনে থাকে।

**মনে রাখার উপায়:** "ঈ-তে ie, c-র পরে ei; স্বরের আগে e বাদ, ব্যঞ্জনের আগে e থাকে।"

**পরীক্ষার ফাঁদ:** "I recieved your letter." → **I received your letter.** (c-র পরে ei)`,
      rules: [
        { formula: 'i before e (believe), except after c (receive), or when it sounds "ay" (eight)', note: 'ব্যতিক্রম: seize, weird, either, neither।' },
        { formula: 'drop final e before a vowel suffix (making) · keep it before a consonant suffix (hopeful)', note: 'ব্যতিক্রম: argument, truly, noticeable।' },
      ],
      examples: [
        ex('আমি তোমার চিঠি পেয়েছি।', 'I have received your letter.', 'c-র পরে ei।'),
        ex('আমি তোমাকে বিশ্বাস করি।', 'I believe you.', '"ঈ" — ie।'),
        ex('আমার প্রতিবেশী খুব ভালো।', 'My neighbour is very kind.', '"এই" — ei।'),
        ex('সে একটা চিঠি লিখছে।', 'She is writing a letter.', 'write → writing — মনে রাখো।'),
        ex('আমরা আশাবাদী।', 'We are hopeful.', 'hope → hopeful — মনে রাখো।'),
        ex('তাদের মধ্যে একটা তর্ক হল।', 'They had an argument.', 'argue → argument (ব্যতিক্রম)।'),
      ],
      translate: [
        { bn: 'আমি তোমার চিঠি পেয়েছি।', en: 'I have received your letter.', literal: 'I have recieved your letter.', note: 'c-র পরে ei।' },
        { bn: 'তাদের মধ্যে একটা তর্ক হল।', en: 'They had an argument.', literal: 'They had an arguement.', note: 'argument — e নেই।' },
        { bn: 'আমি তোমাকে বিশ্বাস করি।', en: 'I believe you.' },
        { bn: 'সে একটা চিঠি লিখছে।', en: 'She is writing a letter.' },
      ],
      rightWrong: [
        { wrong: 'Please keep the reciept.', right: 'Please keep the receipt.', why: 'c-র পরে ei।' },
        { wrong: 'He is comeing tomorrow.', right: 'He is coming tomorrow.', why: '-ing-এর আগে e বাদ।' },
        { wrong: 'It is a noticable change.', right: 'It is a noticeable change.', why: 'নরম c রাখতে e থাকে।' },
      ],
      mistakes: [
        { title: 'beleive, acheive — ভুল ব্যবহার', body: '"ঈ" উচ্চারণ, c-র পরে নয় — **believe, achieve।**' },
        { title: 'truely, arguement — ভুল ব্যবহার', body: 'এরা ব্যতিক্রম — **truly, argument।**' },
      ],
      realLife: 'চিঠিতে: **"Dear Sir, I have received the receipt for my fees. I believe there is a noticeable mistake in the amount. I am hoping you will look into it."**',
      revision: [
        '"ঈ" উচ্চারণে ie: believe, field, piece, achieve।',
        'c-র পরে ei: receive, ceiling, receipt, deceive।',
        '"এই"-তে ei: eight, weight, neighbour; ব্যতিক্রম: seize, weird, either, neither।',
        'স্বরের আগে e বাদ (making), ব্যঞ্জনের আগে থাকে (hopeful); argument, truly, noticeable।',
      ],
      items: [
        q('mcq', 1, 'spell.ie_ei_e', { prompt: { bn: 'ঠিক বানান বাছো ("পাওয়া")।' }, options: ['recieve', 'receive', 'receeve'], answer: 1, whyWrong: ['c-র পরে ei।', null, 'ভুল।'] }, 'receive — এই নিয়ম।'),
        q('mcq', 1, 'spell.ie_ei_e', { prompt: { bn: 'ঠিক বানান বাছো ("বিশ্বাস করা")।' }, options: ['beleive', 'believe', 'belive'], answer: 1, whyWrong: ['ie হবে।', null, 'e বাদ পড়েছে।'] }, 'believe — এই নিয়ম।'),
        q('mcq', 2, 'spell.ie_ei_e', { prompt: { bn: 'ঠিক বানান বাছো ("লেখা", -ing রূপ)।' }, options: ['writeing', 'writing', 'writting'], answer: 1, whyWrong: ['-ing-এর আগে e বাদ।', null, 't দ্বিগুণ নয়।'] }, 'writing — এই নিয়ম।'),
        q('mcq', 2, 'spell.ie_ei_e', { prompt: { bn: 'ঠিক বানান বাছো ("প্রতিবেশী")।' }, options: ['nieghbour', 'neighbour', 'neigbour'], answer: 1, whyWrong: ['"এই" — ei।', null, 'h বাদ।'] }, 'neighbour — এই নিয়ম।'),
        q('mcq', 3, 'spell.ie_ei_e', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['arguement', 'argument', 'argumant'], answer: 1, whyWrong: ['ব্যতিক্রম — e নেই।', null, 'ভুল প্রত্যয়।'] }, 'argument — এই নিয়ম।'),
        q('mcq', 3, 'spell.ie_ei_e', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['noticable', 'noticeable', 'noticeble'], answer: 1, whyWrong: ['নরম c-র জন্য e থাকে।', null, 'ভুল।'] }, 'noticeable — এই নিয়ম।'),
        q('fill', 1, 'spell.ie_ei_e', { prompt: { en: 'Please keep the rec___pt. (ie / ei)', bn: 'ঠিক অক্ষর লেখো।' }, accept: ['ei'] }, 'receipt — এই নিয়ম।'),
        q('fill', 2, 'spell.ie_ei_e', { prompt: { en: 'hope + ful = ___', bn: 'পুরো শব্দ লেখো।' }, accept: ['hopeful'] }, 'ব্যঞ্জনের আগে e থাকে।'),
        q('error', 2, 'spell.ie_ei_e', { prompt: TAP, segments: ['We painted', 'the cieling', 'of our bedroom white.'], wrong: 1, fix: 'the ceiling' }, 'ceiling — এই নিয়ম।'),
        q('error', 3, 'spell.ie_ei_e', { prompt: TAP, segments: ['She truely', 'believes that', 'hard work pays.'], wrong: 0, fix: 'She truly' }, 'truly — ব্যতিক্রম।'),
        q('correct', 2, 'spell.ie_ei_e', { prompt: { en: 'I am comeing to your house tomorrow.', bn: 'বানান ঠিক করে লেখো।' }, accept: ['I am coming to your house tomorrow.'] }, 'coming — এই নিয়ম।'),
        q('translate', 2, 'spell.ie_ei_e', { prompt: { bn: 'আমি তোমার চিঠি পেয়েছি।' }, accept: ['I have received your letter.', 'I received your letter.', 'I got your letter.', 'I have got your letter.'] }, 'receive — এই নিয়ম।'),
        q('translate', 3, 'spell.ie_ei_e', { prompt: { bn: 'তাদের মধ্যে একটা তর্ক হল।' }, accept: ['They had an argument.', 'There was an argument between them.', 'They had an argument with each other.'] }, 'argument — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Doubling and y → i', bn: 'শেষ ব্যঞ্জন দ্বিগুণ আর y থেকে i' },
      minutes: 12,
      concepts: ['spell.doubling_y'],
      learn: '**দ্বিগুণ করা:** এক অক্ষরের শব্দ — শেষে **একটা স্বর + একটা ব্যঞ্জন** — স্বরবর্ণে শুরু প্রত্যয়ের আগে শেষ ব্যঞ্জন দ্বিগুণ: **run → running, stop → stopped, big → bigger, sit → sitting**। দুই অক্ষরের শব্দে **শেষ অংশে জোর** থাকলে দ্বিগুণ: **begin → beginning, admit → admitted, refer → referred, occur → occurred**; প্রথম অংশে জোর থাকলে নয়: **visit → visited, open → opened, happen → happened**। **y → i:** ব্যঞ্জন + y হলে y → i: **happy → happiness, carry → carried, cry → cries**; কিন্তু **-ing**-এর আগে y থাকে: **carrying, crying**।',
      why: '"runing", "begining", "occured", "visitted", "happyness", "studing" — এগুলো ছাত্রছাত্রীদের খাতায় সবচেয়ে বেশি দেখা ভুল। পরীক্ষার spelling প্রশ্নে "beginning", "occurred", "referred" খুব প্রিয়। নিয়মটা একবার বুঝলে আর আন্দাজ করতে হয় না।',
      concept: `**কখন দ্বিগুণ**

| শব্দ | কেন | রূপ |
|---|---|---|
| run, stop, sit, big | এক অক্ষর, স্বর + ব্যঞ্জন | running, stopped, sitting, bigger |
| begin | শেষে জোর (be-GIN) | beginning |
| admit | শেষে জোর (ad-MIT) | admitted |
| occur | শেষে জোর (oc-CUR) | occurred, occurrence |
| refer, prefer | শেষে জোর | referred, preferred |

**কখন দ্বিগুণ নয়**
| শব্দ | কেন | রূপ |
|---|---|---|
| visit, open, happen, enter | প্রথমে জোর (VIS-it) | visited, opened, happened |
| read, cool | দুটো স্বর | reading, cooled |
| help, jump | দুটো ব্যঞ্জন | helped, jumping |
| snow, fix, play | শেষে w / x / y | snowing, fixed, played |
| hope | শেষে e | hoping |

**y → i**
| শব্দ | রূপ | নিয়ম |
|---|---|---|
| happy | happiness, happily | ব্যঞ্জন + y → i |
| carry | carried, carries | ব্যঞ্জন + y → i |
| study | studied, studies | ব্যঞ্জন + y → i |
| carry, study | carrying, studying | -ing-এ y থাকে |
| play, enjoy | played, enjoyment | স্বর + y → y থাকে |`,
      explain: `**জোর কোথায় — কীভাবে বুঝবে?**
শব্দটা জোরে বলো, কোন অংশে গলা চড়ে:
- be-**GIN** → beginning (দ্বিগুণ)
- **O**-pen → opening (একটা)
- pre-**FER** → preferred, কিন্তু **PREF**-er-ence → preference (জোর সরে গেছে, তাই একটা r)

**ব্রিটিশ ইংরেজিতে l সবসময় দ্বিগুণ:**
- travel → travel**l**ing, travel**l**ed
- cancel → cancel**l**ed
- label → label**l**ed
(আমেরিকান: traveling, canceled — ভারতে পরীক্ষায় ব্রিটিশ বানান নিরাপদ।)

**y → i-এর ব্যতিক্রম:**
| শব্দ | রূপ |
|---|---|
| say | said |
| pay | paid |
| lay | laid |
| day | daily |

**কেন -ing-এ y থাকে?**
"studiing" লিখলে দুটো i পাশাপাশি — ইংরেজিতে তা এড়ানো হয়, তাই **studying।**

**hoping / hopping, writing / written:**
- write → writing (e বাদ), কিন্তু written (t দ্বিগুণ — ছোট "ই" উচ্চারণ)।
- dine → dining (খাওয়া), din → dinning (শব্দ করা — বিরল)।

এই নিয়মগুলো অনুশীলনের একটা ভালো উপায় — প্রতিদিন পাঁচটা ক্রিয়া নিয়ে তাদের -ing আর -ed রূপ লেখো, তারপর অভিধানে মিলিয়ে দেখো। এক সপ্তাহে নিয়মটা আঙুলে চলে আসবে।

**মনে রাখার উপায়:** "ছোট শব্দ, এক স্বর এক ব্যঞ্জন — দ্বিগুণ; শেষে জোর — দ্বিগুণ; ব্যঞ্জন + y — i, কিন্তু -ing-এ y।"

**পরীক্ষার ফাঁদ:** "The accident occured at night." → **The accident occurred at night.** (oc-CUR — শেষে জোর, r দ্বিগুণ)`,
      rules: [
        { formula: 'one syllable, one vowel + one consonant → double before a vowel suffix (running)', note: 'w, x, y দ্বিগুণ হয় না।' },
        { formula: 'stress on last syllable → double (beginning, occurred) · consonant + y → i, except before -ing', note: 'visited, carrying, played — মনে রাখো।' },
      ],
      examples: [
        ex('শিশুরা মাঠে দৌড়োচ্ছে।', 'The children are running in the field.', 'run → running — মনে রাখো।'),
        ex('দুর্ঘটনাটা রাতে ঘটেছিল।', 'The accident occurred at night.', 'occur → occurred — মনে রাখো।'),
        ex('এটা একটা নতুন শুরু।', 'This is a new beginning.', 'begin → beginning — মনে রাখো।'),
        ex('আমরা দাদুর বাড়ি বেড়াতে গেলাম।', 'We visited our grandfather.', 'visit → visited (একটা t)।'),
        ex('সে সারা রাত পড়েছে।', 'She studied all night.', 'study → studied — মনে রাখো।'),
        ex('সে ভারী ব্যাগটা বয়ে আনছে।', 'He is carrying a heavy bag.', '-ing-এ y থাকে।'),
      ],
      translate: [
        { bn: 'দুর্ঘটনাটা রাতে ঘটেছিল।', en: 'The accident occurred at night.', literal: 'The accident occured at night.', note: 'r দ্বিগুণ।' },
        { bn: 'আমরা দাদুর বাড়ি বেড়াতে গেলাম।', en: 'We visited our grandfather.', literal: 'We visitted our grandfather.', note: 'প্রথমে জোর — একটা t।' },
        { bn: 'শিশুরা মাঠে দৌড়োচ্ছে।', en: 'The children are running in the field.' },
        { bn: 'সে সারা রাত পড়েছে।', en: 'She studied all night.' },
      ],
      rightWrong: [
        { wrong: 'This is just the begining.', right: 'This is just the beginning.', why: 'be-GIN — n দ্বিগুণ।' },
        { wrong: 'He is studing for the exam.', right: 'He is studying for the exam.', why: '-ing-এ y থাকে।' },
        { wrong: 'The meeting happend yesterday.', right: 'The meeting happened yesterday.', why: 'happen + ed — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'visitted, openned — ভুল ব্যবহার', body: 'প্রথম অংশে জোর — **visited, opened** (দ্বিগুণ নয়)।' },
        { title: 'happyness, carryed — ভুল ব্যবহার', body: 'ব্যঞ্জন + y → i — **happiness, carried।**' },
      ],
      realLife: 'দিনলিপি: **"I began my new job today. It was the beginning of a busy week. I travelled by train, carrying two heavy bags. Nothing unusual occurred, but I was very happy."**',
      revision: [
        'run → running, stop → stopped, big → bigger — মনে রাখো।',
        'শেষে জোর: beginning, admitted, occurred, referred।',
        'প্রথমে জোর: visited, opened, happened।',
        'ব্যঞ্জন + y → i (studied, happiness); -ing-এ y (studying); স্বর + y (played); said, paid, daily।',
      ],
      items: [
        q('mcq', 1, 'spell.doubling_y', { prompt: { bn: 'ঠিক বানান বাছো ("দৌড়োচ্ছে")।' }, options: ['runing', 'running', 'runnning'], answer: 1, whyWrong: ['n দ্বিগুণ হবে।', null, 'তিনটে n নয়।'] }, 'running — এই নিয়ম।'),
        q('mcq', 1, 'spell.doubling_y', { prompt: { bn: 'ঠিক বানান বাছো ("পড়ছে")।' }, options: ['studing', 'studying', 'studiing'], answer: 1, whyWrong: ['y বাদ পড়েছে।', null, 'দুটো i নয়।'] }, 'studying — এই নিয়ম।'),
        q('mcq', 2, 'spell.doubling_y', { prompt: { bn: 'ঠিক বানান বাছো ("শুরু")।' }, options: ['begining', 'beginning', 'beggining'], answer: 1, whyWrong: ['n দ্বিগুণ।', null, 'g দ্বিগুণ নয়।'] }, 'beginning — এই নিয়ম।'),
        q('mcq', 2, 'spell.doubling_y', { prompt: { bn: 'ঠিক বানান বাছো ("বেড়াতে গেল")।' }, options: ['visitted', 'visited', 'visted'], answer: 1, whyWrong: ['প্রথমে জোর — একটা t।', null, 'i বাদ।'] }, 'visited — এই নিয়ম।'),
        q('mcq', 3, 'spell.doubling_y', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['occured', 'occurred', 'ocurred'], answer: 1, whyWrong: ['r দ্বিগুণ।', null, 'c দ্বিগুণ।'] }, 'occurred — এই নিয়ম।'),
        q('mcq', 3, 'spell.doubling_y', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['happyness', 'happiness', 'happines'], answer: 1, whyWrong: ['y → i — মনে রাখো।', null, 's দ্বিগুণ।'] }, 'happiness — এই নিয়ম।'),
        q('fill', 1, 'spell.doubling_y', { prompt: { en: 'stop + ed = ___', bn: 'পুরো শব্দ লেখো।' }, accept: ['stopped'] }, 'p দ্বিগুণ।'),
        q('fill', 2, 'spell.doubling_y', { prompt: { en: 'carry + ed = ___', bn: 'পুরো শব্দ লেখো।' }, accept: ['carried'] }, 'y → i — এই নিয়ম।'),
        q('error', 2, 'spell.doubling_y', { prompt: TAP, segments: ['The thief', 'was admited', 'to hospital after the fall.'], wrong: 1, fix: 'was admitted' }, 'ad-MIT — t দ্বিগুণ।'),
        q('error', 3, 'spell.doubling_y', { prompt: TAP, segments: ['We have', 'travelled widely and', 'enjoied every trip.'], wrong: 2, fix: 'enjoyed every trip.' }, 'স্বর + y — y থাকে।'),
        q('correct', 2, 'spell.doubling_y', { prompt: { en: 'The meeting was openned by the mayor.', bn: 'বানান ঠিক করে লেখো।' }, accept: ['The meeting was opened by the mayor.'] }, 'opened — এই নিয়ম।'),
        q('translate', 2, 'spell.doubling_y', { prompt: { bn: 'সে সারা রাত পড়েছে।' }, accept: ['She studied all night.', 'He studied all night.', 'She has studied all night.', 'He has studied all night.', 'She studied the whole night.', 'He studied the whole night.'] }, 'studied — এই নিয়ম।'),
        q('translate', 3, 'spell.doubling_y', { prompt: { bn: 'দুর্ঘটনাটা রাতে ঘটেছিল।' }, accept: ['The accident occurred at night.', 'The accident happened at night.', 'The accident took place at night.', 'The accident had occurred at night.'] }, 'occurred — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: '-able or -ible', bn: '-able না -ible, -ance না -ence' },
      minutes: 10,
      concepts: ['spell.able_ible'],
      learn: '**-able / -ible:** মূল অংশটা **পূর্ণ শব্দ** হলে সাধারণত **-able**: **accept → acceptable, comfort → comfortable, depend → dependable, read → readable**; e-তে শেষ হলে e বাদ দিয়ে: **value → valuable, love → lovable**। মূল অংশ **পূর্ণ শব্দ না হলে** সাধারণত **-ible**: **visible, possible, terrible, horrible, edible, audible, eligible**। এটা মোটামুটি নিয়ম, পুরো নয় — ব্যতিক্রম (sensible, flexible, responsible) দেখে শিখতে হয়। **-ance / -ence, -ant / -ent**-এর কোনো নির্ভরযোগ্য নিয়ম নেই — শব্দ ধরে শিখতে হয়।',
      why: '"responsable", "possable", "indispensible", "existance", "independant" — চাকরির পরীক্ষার spelling প্রশ্নের প্রিয় শব্দ। উচ্চারণে -able আর -ible প্রায় এক শোনায়, তাই কান দিয়ে বোঝা যায় না; একটা মোটামুটি নিয়ম আর একটা ছোট মুখস্থ তালিকা থাকলে বেশিরভাগ প্রশ্নে নিশ্চিত থাকা যায়।',
      concept: `**-able — মূল অংশ পূর্ণ শব্দ**
| মূল শব্দ | রূপ |
|---|---|
| accept | acceptable |
| comfort | comfortable |
| depend | dependable |
| afford | affordable |
| value (e বাদ) | valuable |
| believe (e বাদ) | believable |
| notice (e থাকে — নরম c) | noticeable |

**-ible — মূল অংশ পূর্ণ শব্দ নয়**
| শব্দ |
|---|
| possible, visible, terrible, horrible |
| edible, audible, eligible, legible |
| incredible, invisible, compatible |

**ব্যতিক্রম (দেখে শেখো)**
| শব্দ | কেন অদ্ভুত |
|---|---|
| sensible | sense পূর্ণ শব্দ, তবু -ible |
| flexible | flex পূর্ণ শব্দ, তবু -ible |
| responsible | respons- পূর্ণ শব্দ নয় ✓, কিন্তু অনেকে -able লেখে |
| indispensable | -able (indispensible ✗) |`,
      explain: `**-ance / -ence — শব্দ ধরে শেখো:**
| -ance | -ence |
|---|---|
| attendance | existence |
| importance | independence |
| appearance | difference |
| assistance | presence |
| maintenance | occurrence |
| performance | conscience |

**-ant / -ent — বিশেষণে একই মিল:**
- import**ant** → import**ance**
- independ**ent** → independ**ence**
- differ**ent** → differ**ence**
- একটা জানলে অন্যটা মেলে — এটাই সবচেয়ে কাজের কৌশল।

**maintain → maintenance (ai হারায়):**
- maint**ai**n, কিন্তু maint**e**nance ("maintainance" ✗)।

**pronounce → pronunciation (o হারায়):**
- pron**ou**nce, কিন্তু pron**u**nciation ("pronounciation" ✗)।

**-ible-এর আগে নরম c / g:** eligible, legible, forcible — g / c নরম উচ্চারণ রাখতে i।

-ance আর -ence গুলো মনে রাখতে জোড়ায় শেখো — বিশেষণ আর নামপদ একসঙ্গে: important / importance, independent / independence। একটার বানান মনে থাকলে অন্যটাও ঠিক হবে, কারণ দুটোর স্বর একই থাকে।

**মনে রাখার উপায়:** "পূর্ণ শব্দ + able (acceptable); অপূর্ণ + ible (visible); -ant ↔ -ance, -ent ↔ -ence।"

**পরীক্ষার ফাঁদ:** "He is a responsable officer." → **He is a responsible officer.**`,
      rules: [
        { formula: 'whole word + -able (acceptable, comfortable) · part-word + -ible (visible, possible)', note: 'মোটামুটি নিয়ম, ব্যতিক্রম দেখে শেখো।' },
        { formula: '-ant ↔ -ance, -ent ↔ -ence (important / importance, different / difference)', note: 'বিশেষণ থেকে নামপদের বানান।' },
      ],
      examples: [
        ex('এই চেয়ারটা আরামদায়ক।', 'This chair is comfortable.', 'comfort + able — মনে রাখো।'),
        ex('এটা সম্ভব নয়।', 'This is not possible.', '-ible — মনে রাখো।'),
        ex('তিনি একজন দায়িত্বশীল অফিসার।', 'He is a responsible officer.', 'responsible — মনে রাখো।'),
        ex('সে এই পদের যোগ্য।', 'She is eligible for the post.', 'eligible — মনে রাখো।'),
        ex('উপস্থিতি বাধ্যতামূলক।', 'Attendance is compulsory.', '-ance — মনে রাখো।'),
        ex('দুটোর মধ্যে পার্থক্য কী?', 'What is the difference between the two?', 'different → difference — মনে রাখো।'),
      ],
      translate: [
        { bn: 'তিনি একজন দায়িত্বশীল অফিসার।', en: 'He is a responsible officer.', literal: 'He is a responsable officer.', note: '-ible — মনে রাখো।' },
        { bn: 'দুটোর মধ্যে পার্থক্য কী?', en: 'What is the difference between the two?', note: 'different → difference — মনে রাখো।' },
        { bn: 'এই চেয়ারটা আরামদায়ক।', en: 'This chair is comfortable.' },
        { bn: 'সে এই পদের যোগ্য।', en: 'She is eligible for the post.' },
      ],
      rightWrong: [
        { wrong: 'It is not possable.', right: 'It is not possible.', why: 'possible — -ible — মনে রাখো।' },
        { wrong: 'Water is indispensible for life.', right: 'Water is indispensable for life.', why: 'indispensable — -able — মনে রাখো।' },
        { wrong: 'India got independance in 1947.', right: 'India got independence in 1947.', why: 'independent → independence — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'maintainance — ভুল ব্যবহার', body: 'maintain-এর ai হারায় — **maintenance।**' },
        { title: 'pronounciation — ভুল ব্যবহার', body: 'pronounce-এর o হারায় — **pronunciation।**' },
      ],
      realLife: 'বিজ্ঞপ্তিতে: **"Eligible candidates must submit a legible copy of their certificates. Attendance at the interview is compulsory. The office is not responsible for any difference in the documents."**',
      revision: [
        'পূর্ণ শব্দ + able: acceptable, comfortable, valuable, noticeable।',
        'অপূর্ণ + ible: possible, visible, terrible, edible, eligible।',
        'ব্যতিক্রম: sensible, flexible, responsible, indispensable।',
        '-ant ↔ -ance, -ent ↔ -ence; maintenance, pronunciation — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'spell.able_ible', { prompt: { bn: 'ঠিক বানান বাছো ("সম্ভব")।' }, options: ['possable', 'possible', 'posible'], answer: 1, whyWrong: ['-ible — মনে রাখো।', null, 's দ্বিগুণ।'] }, 'possible — এই নিয়ম।'),
        q('mcq', 1, 'spell.able_ible', { prompt: { bn: 'ঠিক বানান বাছো ("আরামদায়ক")।' }, options: ['comfortible', 'comfortable', 'comftable'], answer: 1, whyWrong: ['comfort পূর্ণ শব্দ — -able।', null, 'অক্ষর বাদ।'] }, 'comfortable — এই নিয়ম।'),
        q('mcq', 2, 'spell.able_ible', { prompt: { bn: 'ঠিক বানান বাছো ("দায়িত্বশীল")।' }, options: ['responsable', 'responsible', 'responsibel'], answer: 1, whyWrong: ['-ible — মনে রাখো।', null, 'ভুল।'] }, 'responsible — এই নিয়ম।'),
        q('mcq', 2, 'spell.able_ible', { prompt: { bn: 'ঠিক বানান বাছো ("স্বাধীনতা")।' }, options: ['independance', 'independence', 'independense'], answer: 1, whyWrong: ['independent → -ence — মনে রাখো।', null, 's নয়, c।'] }, 'independence — এই নিয়ম।'),
        q('mcq', 3, 'spell.able_ible', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['indispensible', 'indispensable', 'indespensable'], answer: 1, whyWrong: ['-able — মনে রাখো।', null, 'e নয়, i।'] }, 'indispensable — এই নিয়ম।'),
        q('mcq', 3, 'spell.able_ible', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['maintainance — মনে রাখো।', 'maintenance', 'maintenence'], answer: 1, whyWrong: ['ai হারায়।', null, 'শেষে -ance।'] }, 'maintenance — এই নিয়ম।'),
        q('fill', 1, 'spell.able_ible', { prompt: { en: 'The writing is very small but leg___. (able / ible)', bn: 'ঠিক প্রত্যয় লেখো।' }, accept: ['ible'] }, 'legible — এই নিয়ম।'),
        q('fill', 2, 'spell.able_ible', { prompt: { en: 'value + able = ___', bn: 'পুরো শব্দ লেখো।' }, accept: ['valuable'] }, 'e বাদ।'),
        q('error', 2, 'spell.able_ible', { prompt: TAP, segments: ['Regular attendence', 'is required', 'for all students.'], wrong: 0, fix: 'Regular attendance' }, 'attendance — এই নিয়ম।'),
        q('error', 3, 'spell.able_ible', { prompt: TAP, segments: ['His pronounciation', 'of English words', 'is very clear.'], wrong: 0, fix: 'His pronunciation' }, 'pronunciation — এই নিয়ম।'),
        q('correct', 2, 'spell.able_ible', { prompt: { en: 'This mushroom is not edable.', bn: 'বানান ঠিক করে লেখো।' }, accept: ['This mushroom is not edible.'] }, 'edible — এই নিয়ম।'),
        q('translate', 2, 'spell.able_ible', { prompt: { bn: 'সে এই পদের যোগ্য।' }, accept: ['She is eligible for the post.', 'He is eligible for the post.', 'She is eligible for this post.', 'He is eligible for this post.'] }, 'eligible — এই নিয়ম।'),
        q('translate', 3, 'spell.able_ible', { prompt: { bn: 'তিনি একজন দায়িত্বশীল অফিসার।' }, accept: ['He is a responsible officer.', 'She is a responsible officer.'] }, 'responsible — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'The exam list', bn: 'পরীক্ষায় বারবার ভুল হওয়া শব্দ' },
      minutes: 14,
      concepts: ['spell.exam_list'],
      learn: 'কিছু শব্দ কোনো নিয়মে ধরা দেয় না — দেখে আর কৌশল দিয়ে মনে রাখতে হয়। পরীক্ষায় সবচেয়ে বেশি আসে **দ্বিগুণ অক্ষরের শব্দ**: **accommodate** (দুটো c, দুটো m), **committee** (দুটো m, দুটো t, দুটো e), **necessary** (একটা c, দুটো s), **embarrass** (দুটো r, দুটো s), **address, success, occasion** (দুটো c, একটা s), **tomorrow** (একটা m, দুটো r); আর **নীরব অক্ষরের শব্দ**: **government** (n), **environment** (n), **February** (প্রথম r), **Wednesday** (d), **foreign, receipt, rhythm**। প্রতিটার জন্য একটা ছোট কৌশল বানিয়ে নিলে সহজে মনে থাকে।',
      why: 'SSC, রেল, ব্যাংক — "Choose the correctly spelt word" আর "Find the misspelt word" প্রশ্নে এই তালিকার শব্দগুলোই ঘুরেফিরে আসে। একটা অক্ষর বেশি বা কম দিয়ে চারটে বিকল্প সাজানো থাকে, তাই দেখে চেনা কঠিন। আর চিঠি, আবেদন, প্রতিবেদনে "goverment", "comittee", "neccessary" লিখলে খুব খারাপ ছাপ পড়ে।',
      concept: `**দ্বিগুণ অক্ষর — কৌশলসহ**

| শব্দ | কৌশল |
|---|---|
| accommodate | দুটো c, দুটো m — "বড় ঘরে দুটো খাট, দুটো মাদুর" |
| committee | m, t, e — সবকটা জোড়ায় |
| necessary | one **c**ollar, two **s**leeves — একটা c, দুটো s |
| embarrass | দুটো r, দুটো s — লজ্জায় দু-গাল লাল (rr), দু-বার সরি (ss) |
| occasion | দুটো c, একটা s |
| address | দুটো d, দুটো s |
| success | দুটো c, দুটো s |
| tomorrow | একটা m, দুটো r |
| millennium | দুটো l, দুটো n |
| questionnaire | দুটো n |

**নীরব বা হারিয়ে যাওয়া অক্ষর**

| শব্দ | যা ভুলে যায় |
|---|---|
| government | gover**n**ment — govern + ment |
| environment | enviro**n**ment — environ + ment |
| February | Feb**r**uary — প্রথম r |
| Wednesday | We**d**nesday — নীরব d |
| foreign | for**ei**gn — নীরব g |
| rhythm | **rh**ythm — কোনো স্বরবর্ণ নেই |
| definitely | defin**ite**ly — finite আছে ভেতরে |
| separate | sep**a**rate — "there is **a rat** in sep**a rat**e" |`,
      explain: `**আরও চেনা শব্দ:**
| ✗ | ✓ | কৌশল |
|---|---|---|
| untill | until | একটা l (till-এ দুটো) |
| tommorow | tomorrow | to + morrow |
| begining | beginning | be-GIN — n দ্বিগুণ |
| buisness | business | bus + i + ness ("বাসে ব্যবসা") |
| calender | calendar | শেষে -ar |
| cemetary | cemetery | তিনটে e |
| colleage | colleague | league আছে ভেতরে |
| exagerate | exaggerate | দুটো g |
| guarentee | guarantee | গ্যারান্টিতে "a-n-t-e-e" |
| privelege | privilege | দুটো i, তারপর e — pri-vi-lege |
| reccomend | recommend | একটা c, দুটো m |
| restaraunt | restaurant | rest + au + rant |
| suprise | surprise | sur + prise |
| conscience / conscious | বিবেক / সচেতন | science আছে conscience-এ |

**পরীক্ষার পদ্ধতি:**
1. প্রথমে **দ্বিগুণ অক্ষর** গুনে দেখো (cc, mm, ss, rr)।
2. তারপর **নীরব অক্ষর** (n in government, d in Wednesday)।
3. তারপর **শেষ** (-ary / -ery, -ance / -ence)।
4. চেনা মূল শব্দ খোঁজো — govern-ment, environ-ment, de-finite-ly।

প্রতিদিন এই তালিকা থেকে পাঁচটা শব্দ নিয়ে একটা ছোট dictation নাও — কেউ পড়ে শোনাবে, তুমি লিখবে। যে শব্দ ভুল হবে, সেটা পরের দিনের তালিকায় আবার রাখো। দু-সপ্তাহে পুরো তালিকা আয়ত্তে আসবে।

**মনে রাখার উপায়:** "ভেতরের শব্দ খোঁজো — govern-ment, de-finite-ly, sep-a-rat-e, col-league।"

**পরীক্ষার ফাঁদ:** "accomodate" — একটা m; ঠিক **accommodate** (দুটো c, দুটো m)।`,
      rules: [
        { formula: 'double letters: accommodate, committee, necessary (1 c, 2 s), embarrass, occasion (2 c, 1 s)', note: 'জোড়া অক্ষর গুনে দেখো।' },
        { formula: 'hidden words: govern-ment, environ-ment, de-finite-ly, sep-a-rat-e, col-league', note: 'ভেতরের শব্দ দিয়ে বানান মনে রাখো।' },
      ],
      examples: [
        ex('হোটেলে একশো জনের থাকার ব্যবস্থা আছে।', 'The hotel can accommodate a hundred guests.', 'দুটো c, দুটো m।'),
        ex('কমিটি সিদ্ধান্ত নেবে।', 'The committee will decide.', 'mm, tt, ee — মনে রাখো।'),
        ex('পানীয় জল প্রয়োজনীয়।', 'Drinking water is necessary.', 'একটা c, দুটো s।'),
        ex('সরকার নতুন নিয়ম চালু করেছে।', 'The government has introduced a new rule.', 'govern + ment — মনে রাখো।'),
        ex('আমরা বুধবার দেখা করব।', 'We will meet on Wednesday.', 'নীরব d।'),
        ex('দুটো ভাগ আলাদা রাখো।', 'Keep the two parts separate.', 'sep-a-rat-e — মনে রাখো।'),
      ],
      translate: [
        { bn: 'কমিটি সিদ্ধান্ত নেবে।', en: 'The committee will decide.', literal: 'The comittee will decide.', note: 'দুটো m, দুটো t।' },
        { bn: 'সরকার নতুন নিয়ম চালু করেছে।', en: 'The government has introduced a new rule.', literal: 'The goverment has introduced a new rule.', note: 'n হারায় না।' },
        { bn: 'আমরা বুধবার দেখা করব।', en: 'We will meet on Wednesday.' },
        { bn: 'পানীয় জল প্রয়োজনীয়।', en: 'Drinking water is necessary.' },
      ],
      rightWrong: [
        { wrong: 'It is neccessary to carry your ID.', right: 'It is necessary to carry your ID.', why: 'একটা c, দুটো s।' },
        { wrong: 'The goverment office is closed.', right: 'The government office is closed.', why: 'govern + ment — মনে রাখো।' },
        { wrong: 'I will wait untill five.', right: 'I will wait until five.', why: 'until — একটা l।' },
      ],
      mistakes: [
        { title: 'seperate — ভুল ব্যবহার', body: '**separate** — "there is a rat in separate" — মাঝে **a।**' },
        { title: 'conscience আর conscious', body: '**conscience** — বিবেক (science আছে); **conscious** — সচেতন।' },
      ],
      realLife: 'আবেদনপত্রে: **"The Committee has recommended my name. I am ready to accommodate any posting. Kindly let me know whether it is necessary to appear on Wednesday, 4 February, with my documents."**',
      revision: [
        'accommodate (cc, mm), committee (mm, tt, ee), necessary (c, ss), embarrass (rr, ss) — মনে রাখো।',
        'occasion (cc, s), address, success, tomorrow (m, rr), until (l) — মনে রাখো।',
        'government, environment, February, Wednesday, foreign, rhythm — মনে রাখো।',
        'separate, definitely, business, calendar, privilege, recommend, colleague — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'spell.exam_list', { prompt: { bn: 'ঠিক বানান বাছো ("সরকার")।' }, options: ['goverment', 'government', 'governmant'], answer: 1, whyWrong: ['n বাদ।', null, 'শেষে -ment।'] }, 'government — এই নিয়ম।'),
        q('mcq', 1, 'spell.exam_list', { prompt: { bn: 'ঠিক বানান বাছো ("আগামীকাল")।' }, options: ['tommorow', 'tomorrow', 'tomorow'], answer: 1, whyWrong: ['একটা m, দুটো r।', null, 'দুটো r।'] }, 'tomorrow — এই নিয়ম।'),
        q('mcq', 2, 'spell.exam_list', { prompt: { bn: 'ঠিক বানান বাছো ("প্রয়োজনীয়")।' }, options: ['neccessary', 'necessary', 'necesary'], answer: 1, whyWrong: ['একটা c।', null, 'দুটো s।'] }, 'necessary — এই নিয়ম।'),
        q('mcq', 2, 'spell.exam_list', { prompt: { bn: 'ঠিক বানান বাছো ("আলাদা")।' }, options: ['seperate — মনে রাখো।', 'separate', 'saparate'], answer: 1, whyWrong: ['মাঝে a।', null, 'প্রথমে e।'] }, 'separate — এই নিয়ম।'),
        q('mcq', 3, 'spell.exam_list', { prompt: { bn: 'কোন বানানটি ঠিক?' }, options: ['accomodate', 'accommodate', 'acommodate'], answer: 1, whyWrong: ['দুটো m।', null, 'দুটো c।'] }, 'accommodate — এই নিয়ম।'),
        q('mcq', 3, 'spell.exam_list', { prompt: { bn: 'কোন বানানটি ভুল?' }, options: ['committee', 'embarrass', 'occassion'], answer: 2, whyWrong: ['ঠিক।', 'ঠিক।', null] }, 'occasion — একটা s।'),
        q('fill', 1, 'spell.exam_list', { prompt: { en: 'We will meet on We___nesday. (নীরব অক্ষর)', bn: 'বাদ পড়া অক্ষর লেখো।' }, accept: ['d'] }, 'Wednesday — এই নিয়ম।'),
        q('fill', 2, 'spell.exam_list', { prompt: { en: 'I will wait unti___ five. (l / ll)', bn: 'ঠিক অক্ষর লেখো।' }, accept: ['l'] }, 'until — এই নিয়ম।'),
        q('error', 2, 'spell.exam_list', { prompt: TAP, segments: ['The comittee', 'will meet', 'on Monday.'], wrong: 0, fix: 'The committee' }, 'committee — এই নিয়ম।'),
        q('error', 3, 'spell.exam_list', { prompt: TAP, segments: ['It is a privilege', 'to recomend', 'such a hard-working student.'], wrong: 1, fix: 'to recommend' }, 'recommend — একটা c, দুটো m।'),
        q('correct', 2, 'spell.exam_list', { prompt: { en: 'My buisness is growing.', bn: 'বানান ঠিক করে লেখো।' }, accept: ['My business is growing.'] }, 'business — এই নিয়ম।'),
        q('translate', 2, 'spell.exam_list', { prompt: { bn: 'আমরা বুধবার দেখা করব।' }, accept: ['We will meet on Wednesday.', 'We shall meet on Wednesday.', 'We are meeting on Wednesday.'] }, 'Wednesday — এই নিয়ম।'),
        q('translate', 3, 'spell.exam_list', { prompt: { bn: 'কমিটি সিদ্ধান্ত নেবে।' }, accept: ['The committee will decide.', 'The committee will take the decision.', 'The committee will make the decision.', 'The committee will take a decision.'] }, 'committee — এই নিয়ম।'),
      ],
    }),
  ],
};
