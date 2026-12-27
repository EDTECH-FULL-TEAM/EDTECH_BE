'use strict';

/**
 * L5-05 Idioms and Phrases. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: what an idiom is and why a word-by-word reading fails; the idioms exams set most often, grouped by theme
 * (effort, success and failure; people, feelings and situations); and how to use idioms in writing — fixed form,
 * register, Bengali idioms with English matches, and when not to use them.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L5-05-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-05',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'বাগ্‌ধারা (idiom): কাকে বলে আর আক্ষরিক অর্থে কেন ভুল হয়; পরীক্ষার চেনা idiom — পরিশ্রম, সাফল্য-ব্যর্থতা, মানুষ, অনুভূতি আর পরিস্থিতি; আর লেখায় idiom কখন, কীভাবে বসাবে — বাংলা বাগ্‌ধারার ইংরেজি জোড়াসহ।',
    en: 'Idioms: what they are, common exam idioms by theme, and how and when to use them in writing.',
  },
  prerequisites: ['L5-02', 'L5-04'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'What an idiom is', bn: 'idiom কাকে বলে — আক্ষরিক অর্থে কেন ভুল' },
      minutes: 10,
      concepts: ['idiom.basics'],
      learn: '**Idiom** হলো এমন শব্দগুচ্ছ, যার অর্থ আলাদা আলাদা শব্দের অর্থ জুড়ে পাওয়া যায় না। **It is raining cats and dogs** — বেড়াল-কুকুর পড়ছে না, **মুষলধারে বৃষ্টি হচ্ছে**। **a piece of cake** — কেকের টুকরো নয়, **খুব সহজ কাজ**। বাংলাতেও আছে — "মাথায় আকাশ ভেঙে পড়া" মানে আসলে আকাশ ভাঙা নয়। তাই idiom-কে **একটা গোটা শব্দ** হিসেবে শিখতে হয়।',
      why: 'SSC, রেল, ব্যাংক, WBCS — idioms and phrases-এর ২ থেকে ৫টা প্রশ্ন প্রায় নিশ্চিত থাকে। আর ইংরেজি খবরের কাগজ, গল্প বা সিনেমায় idiom না বুঝলে পুরো বাক্যের অর্থ গুলিয়ে যায়। আক্ষরিক অনুবাদ করলে হাস্যকর ভুল হয় — "He let the cat out of the bag" মানে বেড়াল ছেড়ে দেওয়া নয়, গোপন কথা ফাঁস করা।',
      concept: `**আক্ষরিক অর্থ বনাম আসল অর্থ**

| idiom | আক্ষরিক (ভুল) | আসল অর্থ |
|---|---|---|
| raining cats and dogs | বেড়াল-কুকুর পড়ছে | মুষলধারে বৃষ্টি |
| a piece of cake | কেকের টুকরো | খুব সহজ |
| let the cat out of the bag | বেড়াল ছেড়ে দেওয়া | গোপন কথা ফাঁস করা |
| break the ice | বরফ ভাঙা | আড়ষ্টতা কাটিয়ে কথা শুরু করা |
| once in a blue moon | নীল চাঁদে একবার | কালেভদ্রে, খুব কম |
| under the weather | আবহাওয়ার নিচে | শরীর ভালো নেই |
| pull someone's leg | পা টানা | মজা করা, ঠাট্টা করা |
| a white elephant | সাদা হাতি | খরচবহুল কিন্তু অকেজো জিনিস |

**idiom চেনার উপায়**
- আক্ষরিক অর্থে বাক্যটা **অসম্ভব বা অদ্ভুত** লাগলে — সম্ভবত idiom।
- প্রসঙ্গ দেখে আসল অর্থ আন্দাজ করো।`,
      explain: `**idiom আর phrase:**
- **idiom** — অর্থ শব্দ থেকে আন্দাজ করা যায় না: kick the bucket = মারা যাওয়া।
- **phrase / phrasal verb** — অর্থ খানিকটা আন্দাজ করা যায়: give up = ছেড়ে দেওয়া (L5-06)।
- পরীক্ষায় দুটোই "Idioms and Phrases" অংশে আসে।

**idiom-এর গঠন স্থির:**
- **a piece of cake** ✓ — "a piece of a cake" ✗, "a slice of cake" ✗ (idiom হিসেবে)।
- **once in a blue moon** ✓ — "once in a green moon" ✗।
- তবে ক্রিয়ার কাল বদলায়: He **let** / **has let** / **will let** the cat out of the bag।

**প্রসঙ্গ দিয়ে অর্থ আন্দাজ:**
"After the exam, she said the maths paper was **a piece of cake**; she finished it in an hour."
— এক ঘণ্টায় শেষ → নিশ্চয়ই খুব সহজ।

idiom শেখার সবচেয়ে ভালো উপায় হলো প্রতিটার সঙ্গে একটা ছোট ছবি কল্পনা করা আর একটা বাস্তব বাক্য লেখা। শুধু তালিকা মুখস্থ করলে পরীক্ষার পরে ভুলে যাবে; নিজের বাক্যে ব্যবহার করলে idiom অভ্যাসে চলে আসে।

**মনে রাখার উপায়:** "idiom — শব্দ জুড়ে অর্থ নয়, গোটা দলের একটা অর্থ।"

**পরীক্ষার ফাঁদ:** "under the weather" — "বাইরে বৃষ্টিতে" বাছা; আসল অর্থ **অসুস্থ বোধ করা।**`,
      rules: [
        { formula: 'idiom meaning ≠ sum of word meanings', note: 'গোটা দলটাকে একটা অর্থ হিসেবে শেখো।' },
        { formula: 'fixed words, flexible verb tense: let / has let the cat out of the bag', note: 'শব্দ বদলায় না, কাল বদলায়।' },
      ],
      examples: [
        ex('বাইরে মুষলধারে বৃষ্টি হচ্ছে।', 'It is raining cats and dogs outside.', 'আক্ষরিক অর্থ নয়।'),
        ex('অঙ্কের পরীক্ষাটা খুব সহজ ছিল।', 'The maths test was a piece of cake.', 'a piece of cake = খুব সহজ।'),
        ex('সে গোপন কথাটা ফাঁস করে দিল।', 'He let the cat out of the bag.', 'গোপন কথা ফাঁস।'),
        ex('সে কালেভদ্রে আমাদের বাড়ি আসে।', 'He visits us once in a blue moon.', 'খুব কম।'),
        ex('আজ আমার শরীরটা ভালো নেই।', 'I am feeling under the weather today.', 'অসুস্থ বোধ।'),
        ex('আমি শুধু মজা করছিলাম।', 'I was only pulling your leg.', 'ঠাট্টা।'),
      ],
      translate: [
        { bn: 'অঙ্কের পরীক্ষাটা খুব সহজ ছিল।', en: 'The maths test was a piece of cake.', note: 'a piece of cake — মনে রাখো।' },
        { bn: 'সে কালেভদ্রে আমাদের বাড়ি আসে।', en: 'He visits us once in a blue moon.', note: 'once in a blue moon — মনে রাখো।' },
        { bn: 'আজ আমার শরীরটা ভালো নেই।', en: 'I am feeling under the weather today.' },
        { bn: 'নতুন সেতুটা একটা সাদা হাতি।', en: 'The new bridge is a white elephant.' },
      ],
      rightWrong: [
        { wrong: 'The test was a piece of a cake.', right: 'The test was a piece of cake.', why: 'idiom-এর শব্দ বদলায় না।' },
        { wrong: 'He comes here once in a green moon.', right: 'He comes here once in a blue moon.', why: 'blue moon — স্থির।' },
        { wrong: 'let the cat out of the bag = to free a cat', right: 'let the cat out of the bag = to reveal a secret', why: 'আক্ষরিক অর্থ নয়।' },
      ],
      mistakes: [
        { title: 'আক্ষরিক অনুবাদ', body: 'idiom-এর **প্রতিটা শব্দের অর্থ** জুড়ে উত্তর বাছলে প্রায়ই ভুল হয় — গোটা অর্থ শেখো।' },
        { title: 'idiom-এর শব্দ বদলানো', body: '**a piece of cake** — a / the যোগ বা বাদ দিলে idiom ভেঙে যায়।' },
      ],
      realLife: 'কথায়: **"How was your interview? — A piece of cake! At first I was nervous, but the officer broke the ice with a joke. He was pulling my leg about my long name."**',
      revision: [
        'idiom — শব্দ জুড়ে নয়, গোটা দলের অর্থ।',
        'raining cats and dogs, a piece of cake, once in a blue moon — মনে রাখো।',
        'let the cat out of the bag, break the ice, pull someone\'s leg — মনে রাখো।',
        'শব্দ স্থির, ক্রিয়ার কাল বদলায়।',
      ],
      items: [
        q('mcq', 1, 'idiom.basics', { prompt: { en: 'A PIECE OF CAKE', bn: 'অর্থ বাছো।' }, options: ['a sweet dish', 'something very easy', 'a small share'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'আক্ষরিক।'] }, 'খুব সহজ।'),
        q('mcq', 1, 'idiom.basics', { prompt: { en: 'ONCE IN A BLUE MOON', bn: 'অর্থ বাছো।' }, options: ['every night', 'very rarely', 'at full moon'], answer: 1, whyWrong: ['উল্টো।', null, 'আক্ষরিক।'] }, 'কালেভদ্রে।'),
        q('mcq', 2, 'idiom.basics', { prompt: { en: 'TO LET THE CAT OUT OF THE BAG', bn: 'অর্থ বাছো।' }, options: ['to free an animal', 'to reveal a secret', 'to make a mistake'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অন্য অর্থ।'] }, 'গোপন কথা ফাঁস।'),
        q('mcq', 2, 'idiom.basics', { prompt: { en: 'UNDER THE WEATHER', bn: 'অর্থ বাছো।' }, options: ['feeling unwell', 'out in the rain', 'very cold'], answer: 0, whyWrong: [null, 'আক্ষরিক।', 'আক্ষরিক।'] }, 'অসুস্থ বোধ।'),
        q('mcq', 3, 'idiom.basics', { prompt: { en: 'A WHITE ELEPHANT', bn: 'অর্থ বাছো।' }, options: ['a rare animal', 'a costly but useless possession', 'a sacred gift'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থ নয়।'] }, 'খরচবহুল অকেজো জিনিস।'),
        q('mcq', 3, 'idiom.basics', { prompt: { en: 'At the party, Rina told a joke to BREAK THE ICE.', bn: 'প্রসঙ্গ দেখে অর্থ বাছো।' }, options: ['to cool the drinks', 'to start a friendly conversation', 'to end the party'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থ নয়।'] }, 'আড়ষ্টতা কাটানো।'),
        q('fill', 1, 'idiom.basics', { prompt: { en: 'It is raining cats and ___.', bn: 'idiom-টা পূর্ণ করো।' }, accept: ['dogs'] }, 'raining cats and dogs — এই নিয়ম।'),
        q('fill', 2, 'idiom.basics', { prompt: { en: 'Don\'t worry, I was only pulling your ___.', bn: '"ঠাট্টা করছিলাম"' }, accept: ['leg'] }, 'pull someone\'s leg — এই নিয়ম।'),
        q('error', 2, 'idiom.basics', { prompt: TAP, segments: ['For her,', 'the spelling test was', 'a piece of a cake.'], wrong: 2, fix: 'a piece of cake.' }, 'idiom-এর শব্দ স্থির।'),
        q('error', 3, 'idiom.basics', { prompt: TAP, segments: ['My cousin', 'visits us', 'once in a green moon.'], wrong: 2, fix: 'once in a blue moon.' }, 'blue moon — এই নিয়ম।'),
        q('correct', 2, 'idiom.basics', { prompt: { en: 'She let the cat out from the bag.', bn: 'idiom ঠিক করে লেখো।' }, accept: ['She let the cat out of the bag.'] }, 'out of the bag — এই নিয়ম।'),
        q('translate', 2, 'idiom.basics', { prompt: { bn: 'অঙ্কের পরীক্ষাটা খুব সহজ ছিল।' }, accept: ['The maths test was a piece of cake.', 'The math test was a piece of cake.', 'The maths exam was a piece of cake.', 'The maths test was very easy.', 'The maths exam was very easy.', 'The mathematics test was a piece of cake.', 'The math exam was a piece of cake.'] }, 'a piece of cake — এই নিয়ম।'),
        q('translate', 3, 'idiom.basics', { prompt: { bn: 'সে কালেভদ্রে আমাদের বাড়ি আসে।' }, accept: ['He visits us once in a blue moon.', 'She visits us once in a blue moon.', 'He comes to our house once in a blue moon.', 'She comes to our house once in a blue moon.', 'He rarely visits us.', 'She rarely visits us.', 'He seldom visits us.', 'She seldom visits us.', 'He hardly ever visits us.'] }, 'once in a blue moon — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Idioms of effort, success and failure', bn: 'পরিশ্রম, সাফল্য আর ব্যর্থতার idiom' },
      minutes: 14,
      concepts: ['idiom.work_success'],
      learn: 'পরিশ্রম আর চেষ্টার idiom: **burn the midnight oil** (রাত জেগে পড়া / কাজ করা), **leave no stone unturned** (সব রকম চেষ্টা করা), **go the extra mile** (প্রত্যাশার চেয়ে বেশি করা), **by hook or by crook** (যে কোনো উপায়ে), **call it a day** (দিনের কাজ থামানো)। সাফল্য-ব্যর্থতা: **hit the nail on the head** (একদম ঠিক বলা), **kill two birds with one stone** (এক কাজে দুই লাভ), **bite the dust** (হেরে যাওয়া / ব্যর্থ হওয়া), **at the eleventh hour** (একেবারে শেষ মুহূর্তে), **in the nick of time** (ঠিক সময়ে, অল্পের জন্য)।',
      why: 'পরীক্ষার idiom প্রশ্নের বড় অংশ পরিশ্রম আর ফলাফল নিয়ে, কারণ এগুলো প্রবন্ধ আর চিঠিতে সবচেয়ে বেশি ব্যবহার হয়। "I burnt the midnight oil before the exam", "The police left no stone unturned" — খবরে আর রচনায় এমন বাক্য খুব চেনা।',
      concept: `**পরিশ্রম আর চেষ্টা**
| idiom | অর্থ |
|---|---|
| burn the midnight oil | রাত জেগে পড়া / কাজ করা |
| leave no stone unturned | কোনো চেষ্টা বাকি না রাখা |
| go the extra mile | প্রত্যাশার বেশি পরিশ্রম |
| by hook or by crook | ন্যায়-অন্যায় যে কোনো উপায়ে |
| call it a day | আজকের মতো কাজ থামানো |
| cut corners | খরচ বা পরিশ্রম বাঁচাতে ফাঁকি দেওয়া |
| get the ball rolling | কাজ শুরু করা |

**সাফল্য আর ব্যর্থতা**
| idiom | অর্থ |
|---|---|
| hit the nail on the head | একদম ঠিক কথা বলা |
| kill two birds with one stone | এক কাজে দুই উদ্দেশ্য সফল |
| bite the dust | হেরে যাওয়া / ধ্বংস হওয়া |
| a blessing in disguise | প্রথমে খারাপ মনে হলেও পরে ভালো |
| at the eleventh hour | একেবারে শেষ মুহূর্তে |
| in the nick of time | একেবারে শেষ মুহূর্তে, আর একটু হলেই দেরি হয়ে যেত |
| in hot water | বিপদে / ঝামেলায় |
| face the music | ভুলের ফল ভোগ করা |`,
      explain: `**কাছাকাছি idiom — পার্থক্য:**
- **at the eleventh hour** — শেষ মুহূর্তে (সিদ্ধান্ত, পরিবর্তন): The plan was changed **at the eleventh hour**.
- **in the nick of time** — ঠিক সময়ে পৌঁছে বিপদ এড়ানো: The ambulance arrived **in the nick of time**.

**by hook or by crook — নৈতিকতার ইঙ্গিত:**
এতে "অন্যায় উপায়েও" বোঝায়, তাই প্রশংসায় না বসিয়ে **leave no stone unturned** বসাও।

**cry over spilt milk — যা হয়ে গেছে তা নিয়ে আফসোস:**
- It is no use **crying over spilt milk**. (যা গেছে, গেছে)

**make hay while the sun shines — সুযোগ থাকতে কাজে লাগাও:**
- বাংলার "ঝোপ বুঝে কোপ মারা"-র কাছাকাছি।

**বাংলার সঙ্গে মিল:**
| বাংলা | ইংরেজি |
|---|---|
| এক ঢিলে দুই পাখি | kill two birds with one stone |
| শাপে বর | a blessing in disguise |
| রাত জেগে পড়া | burn the midnight oil |

এই idiom-গুলো নিজের পড়াশোনার সঙ্গে জুড়ে নাও — পরীক্ষার আগে কতবার burn the midnight oil করেছ, কোন প্রশ্নে উত্তর দিয়ে hit the nail on the head করেছিলে। নিজের অভিজ্ঞতার বাক্য বানালে idiom-গুলো স্থায়ীভাবে মনে থাকে।

**মনে রাখার উপায়:** "পরিশ্রম — midnight oil, no stone unturned; ঠিক কথা — nail on the head।"

**পরীক্ষার ফাঁদ:** "at the eleventh hour" — "রাত এগারোটায়" বাছা; আসল অর্থ **একেবারে শেষ মুহূর্তে।**`,
      rules: [
        { formula: 'effort: burn the midnight oil · leave no stone unturned · go the extra mile', note: 'পরিশ্রমের idiom।' },
        { formula: 'result: hit the nail on the head · bite the dust · a blessing in disguise', note: 'সাফল্য আর ব্যর্থতার idiom।' },
      ],
      examples: [
        ex('পরীক্ষার আগে সে রাত জেগে পড়েছে।', 'She burnt the midnight oil before the exam.', 'রাত জেগে পড়া।'),
        ex('পুলিশ চোর ধরতে কোনো চেষ্টা বাকি রাখেনি।', 'The police left no stone unturned to catch the thief.', 'সব রকম চেষ্টা।'),
        ex('তুমি একদম ঠিক কথা বলেছ।', 'You have hit the nail on the head.', 'একদম ঠিক।'),
        ex('বাজারে গিয়ে বন্ধুর সঙ্গেও দেখা হল — এক ঢিলে দুই পাখি।', 'I went to the market and met my friend too — I killed two birds with one stone.', 'এক কাজে দুই লাভ।'),
        ex('অ্যাম্বুলেন্সটা একেবারে শেষ মুহূর্তে এসে পৌঁছল।', 'The ambulance arrived in the nick of time.', 'অল্পের জন্য ঠিক সময়ে।'),
        ex('ট্রেন মিস করাটা শাপে বর হল।', 'Missing the train was a blessing in disguise.', 'শাপে বর।'),
      ],
      translate: [
        { bn: 'পরীক্ষার আগে সে রাত জেগে পড়েছে।', en: 'She burnt the midnight oil before the exam.', note: 'burn the midnight oil — মনে রাখো।' },
        { bn: 'ট্রেন মিস করাটা শাপে বর হল।', en: 'Missing the train was a blessing in disguise.', note: 'a blessing in disguise — মনে রাখো।' },
        { bn: 'তুমি একদম ঠিক কথা বলেছ।', en: 'You have hit the nail on the head.' },
        { bn: 'চলো আজকের মতো কাজ থামাই।', en: 'Let us call it a day.' },
      ],
      rightWrong: [
        { wrong: 'He burnt the night oil for the exam.', right: 'He burnt the midnight oil for the exam.', why: 'midnight oil — স্থির।' },
        { wrong: 'They left no stone turned.', right: 'They left no stone unturned.', why: 'unturned — মনে রাখো।' },
        { wrong: 'at the eleventh hour = at 11 o\'clock', right: 'at the eleventh hour = at the last moment', why: 'আক্ষরিক অর্থ নয়।' },
      ],
      mistakes: [
        { title: 'by hook or by crook দিয়ে প্রশংসা', body: 'এতে **অন্যায় উপায়ও** বোঝায় — প্রশংসায় **left no stone unturned** লেখো।' },
        { title: 'kill two birds by one stone — ভুল ব্যবহার', body: 'স্থির রূপ — **kill two birds with one stone।**' },
      ],
      realLife: 'রচনায়: **"Success does not come by luck. We must burn the midnight oil and leave no stone unturned. Sometimes a failure turns out to be a blessing in disguise, because it teaches us where we went wrong."**',
      revision: [
        'burn the midnight oil, leave no stone unturned, go the extra mile — মনে রাখো।',
        'by hook or by crook (যে কোনো উপায়ে), call it a day, cut corners।',
        'hit the nail on the head, kill two birds with one stone, bite the dust — মনে রাখো।',
        'a blessing in disguise, at the eleventh hour, in the nick of time, in hot water — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'idiom.work_success', { prompt: { en: 'TO BURN THE MIDNIGHT OIL', bn: 'অর্থ বাছো।' }, options: ['to waste oil', 'to work or study late at night', 'to cook at night'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'আক্ষরিক।'] }, 'রাত জেগে কাজ।'),
        q('mcq', 1, 'idiom.work_success', { prompt: { en: 'TO HIT THE NAIL ON THE HEAD', bn: 'অর্থ বাছো।' }, options: ['to hurt someone', 'to say exactly the right thing', 'to do carpentry'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'আক্ষরিক।'] }, 'একদম ঠিক বলা।'),
        q('mcq', 2, 'idiom.work_success', { prompt: { en: 'TO LEAVE NO STONE UNTURNED', bn: 'অর্থ বাছো।' }, options: ['to do everything possible', 'to clean the garden', 'to give up'], answer: 0, whyWrong: [null, 'আক্ষরিক।', 'উল্টো।'] }, 'সব রকম চেষ্টা।'),
        q('mcq', 2, 'idiom.work_success', { prompt: { en: 'A BLESSING IN DISGUISE', bn: 'অর্থ বাছো।' }, options: ['a hidden enemy', 'something that seems bad but turns out good', 'a religious gift'], answer: 1, whyWrong: ['অর্থ নয়।', null, 'আক্ষরিক।'] }, 'শাপে বর।'),
        q('mcq', 3, 'idiom.work_success', { prompt: { en: 'AT THE ELEVENTH HOUR', bn: 'অর্থ বাছো।' }, options: ['at 11 o\'clock', 'at the last possible moment', 'very early'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'উল্টো।'] }, 'শেষ মুহূর্তে।'),
        q('mcq', 3, 'idiom.work_success', { prompt: { en: 'After the scandal, the minister was IN HOT WATER.', bn: 'প্রসঙ্গ দেখে অর্থ বাছো।' }, options: ['taking a bath', 'in trouble', 'very angry'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থ নয়।'] }, 'বিপদে।'),
        q('fill', 1, 'idiom.work_success', { prompt: { en: 'I killed two birds with one ___.', bn: 'idiom-টা পূর্ণ করো।' }, accept: ['stone'] }, 'kill two birds with one stone — এই নিয়ম।'),
        q('fill', 2, 'idiom.work_success', { prompt: { en: 'We are tired; let us call it a ___.', bn: '"আজকের মতো থামাই"' }, accept: ['day'] }, 'call it a day — এই নিয়ম।'),
        q('error', 2, 'idiom.work_success', { prompt: TAP, segments: ['The rescue team', 'left no stone turned', 'to find the missing child.'], wrong: 1, fix: 'left no stone unturned' }, 'unturned — এই নিয়ম।'),
        q('error', 3, 'idiom.work_success', { prompt: TAP, segments: ['The doctor arrived', 'in the nick of the time', 'and saved the patient.'], wrong: 1, fix: 'in the nick of time' }, 'in the nick of time — এই নিয়ম।'),
        q('correct', 2, 'idiom.work_success', { prompt: { en: 'He killed two birds by one stone.', bn: 'idiom ঠিক করে লেখো।' }, accept: ['He killed two birds with one stone.'] }, 'with one stone — এই নিয়ম।'),
        q('translate', 2, 'idiom.work_success', { prompt: { bn: 'চলো আজকের মতো কাজ থামাই।' }, accept: ['Let us call it a day.', 'Let us stop working for today.', 'Let us stop work for today.', 'Let us stop here for today.'] }, 'call it a day — এই নিয়ম।'),
        q('translate', 3, 'idiom.work_success', { prompt: { bn: 'ট্রেন মিস করাটা শাপে বর হল।' }, accept: ['Missing the train was a blessing in disguise.', 'Missing the train turned out to be a blessing in disguise.', 'Missing the train proved to be a blessing in disguise.'] }, 'a blessing in disguise — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Idioms of people, feelings and situations', bn: 'মানুষ, অনুভূতি আর পরিস্থিতির idiom' },
      minutes: 14,
      concepts: ['idiom.people_feelings'],
      learn: 'মানুষের idiom: **the apple of one\'s eye** (চোখের মণি, খুব প্রিয়), **the black sheep** (পরিবারের কুলাঙ্গার), **a wet blanket** (যে আনন্দ মাটি করে), **a fish out of water** (অচেনা পরিবেশে অস্বস্তিতে)। অনুভূতি: **over the moon** (খুব খুশি), **green with envy** (খুব ঈর্ষান্বিত), **get cold feet** (শেষ মুহূর্তে ভয় পাওয়া)। সম্পর্ক: **see eye to eye** (একমত হওয়া), **bury the hatchet** (শত্রুতা মিটিয়ে নেওয়া), **turn a deaf ear** (কথা না শোনা)। পরিস্থিতি: **a bolt from the blue** (আকস্মিক ধাক্কা), **smell a rat** (সন্দেহ করা), **at sixes and sevens** (বিশৃঙ্খল)।',
      why: 'গল্প, চিঠি আর কথোপকথনে মানুষ আর অনুভূতির idiom সবচেয়ে বেশি আসে। পরীক্ষায় এগুলোর অর্থ জিজ্ঞেস করা হয়, আর reading comprehension-এর অনুচ্ছেদেও প্রায়ই থাকে। "the black sheep", "a bolt from the blue", "the apple of my eye" — এগুলোর বাংলা বাগ্‌ধারার সঙ্গেও সুন্দর মিল আছে।',
      concept: `**মানুষ**
| idiom | অর্থ |
|---|---|
| the apple of one's eye | খুব প্রিয় মানুষ (চোখের মণি) |
| the black sheep | পরিবারের কলঙ্ক |
| a wet blanket | আনন্দ মাটি করা মানুষ |
| a fish out of water | অচেনা পরিবেশে অস্বস্তিতে |
| Achilles' heel | দুর্বল জায়গা |

**অনুভূতি**
| idiom | অর্থ |
|---|---|
| over the moon | খুব খুশি |
| green with envy | খুব ঈর্ষান্বিত |
| get cold feet | শেষ মুহূর্তে ভয় পেয়ে পিছিয়ে যাওয়া |
| keep one's fingers crossed | ভালো ফলের আশা করা |

**সম্পর্ক**
| idiom | অর্থ |
|---|---|
| see eye to eye | একমত হওয়া |
| bury the hatchet | শত্রুতা মিটিয়ে নেওয়া |
| turn a deaf ear | কথায় কান না দেওয়া |
| hand in glove | (খারাপ কাজে) ঘনিষ্ঠ যোগসাজশ |

**পরিস্থিতি**
| idiom | অর্থ |
|---|---|
| a bolt from the blue | আকস্মিক ধাক্কা / খবর |
| smell a rat | কিছু গোলমাল সন্দেহ করা |
| at sixes and sevens | বিশৃঙ্খল অবস্থা |
| make both ends meet | কষ্টে সংসার চালানো |
| a red-letter day | স্মরণীয় দিন |`,
      explain: `**বাংলা বাগ্‌ধারার সঙ্গে মিল:**
| বাংলা | ইংরেজি |
|---|---|
| চোখের মণি | the apple of one's eye |
| কুলাঙ্গার | the black sheep |
| মাথায় আকাশ ভেঙে পড়া | a bolt from the blue |
| কাটা ঘায়ে নুনের ছিটে | rub salt in the wound / add insult to injury |
| অরণ্যে রোদন | a cry in the wilderness |
| জলে কুমির ডাঙায় বাঘ | between the devil and the deep sea |

**hand in glove — খারাপ অর্থে:**
- The clerk was **hand in glove with** the thieves. (চোরদের সঙ্গে যোগসাজশ)
- বন্ধুত্বের প্রশংসায় বসাবে না।

**see eye to eye — সাধারণত নেতিবাচক বাক্যে:**
- My brother and I **do not see eye to eye** on politics.

**make both ends meet:**
- With a small salary, he finds it hard to **make both ends meet**.

**a red-letter day:**
- The day I got my first job was **a red-letter day** in my life.

idiom-এর অনুভূতিটা বোঝার চেষ্টা করো — over the moon শুনলে আনন্দে লাফানোর ছবি, green with envy শুনলে হিংসায় সবুজ হয়ে যাওয়া মুখ। ছবিটা মনে থাকলে পরীক্ষায় অর্থও মনে পড়বে।

**মনে রাখার উপায়:** "আনন্দ — over the moon; ঈর্ষা — green; সন্দেহ — smell a rat; হঠাৎ ধাক্কা — bolt from the blue।"

**পরীক্ষার ফাঁদ:** "to smell a rat" — "দুর্গন্ধ পাওয়া" বাছা; আসল অর্থ **কিছু গোলমাল সন্দেহ করা।**`,
      rules: [
        { formula: 'feelings: over the moon · green with envy · get cold feet', note: 'অনুভূতির idiom।' },
        { formula: 'situations: a bolt from the blue · smell a rat · at sixes and sevens', note: 'পরিস্থিতির idiom।' },
      ],
      examples: [
        ex('ছোট মেয়েটি বাবার চোখের মণি।', 'The little girl is the apple of her father\'s eye.', 'খুব প্রিয়।'),
        ex('চাকরি পেয়ে সে খুব খুশি।', 'He is over the moon about his new job.', 'খুব খুশি।'),
        ex('খবরটা আমাদের কাছে বিনা মেঘে বজ্রপাত।', 'The news came as a bolt from the blue.', 'আকস্মিক ধাক্কা।'),
        ex('অফার শুনে আমার সন্দেহ হল।', 'When I heard the offer, I smelt a rat.', 'সন্দেহ।'),
        ex('দুই ভাই অবশেষে বিবাদ মিটিয়ে নিল।', 'The two brothers finally buried the hatchet.', 'শত্রুতা মেটানো।'),
        ex('শহরে এসে গ্রামের ছেলেটি অস্বস্তিতে পড়ল।', 'The village boy felt like a fish out of water in the city.', 'অচেনা পরিবেশে।'),
      ],
      translate: [
        { bn: 'চাকরি পেয়ে সে খুব খুশি।', en: 'He is over the moon about his new job.', literal: 'He is above the moon about his new job.', note: 'over the moon — মনে রাখো।' },
        { bn: 'খবরটা আমাদের কাছে বিনা মেঘে বজ্রপাত।', en: 'The news came as a bolt from the blue.', note: 'a bolt from the blue — মনে রাখো।' },
        { bn: 'ছোট মেয়েটি বাবার চোখের মণি।', en: 'The little girl is the apple of her father\'s eye.' },
        { bn: 'কম বেতনে সংসার চালানো কঠিন।', en: 'It is hard to make both ends meet on a small salary.' },
      ],
      rightWrong: [
        { wrong: 'She was green with anger.', right: 'She was green with envy.', why: 'green — ঈর্ষা।' },
        { wrong: 'The news was a bolt from the sky.', right: 'The news was a bolt from the blue.', why: 'from the blue — স্থির।' },
        { wrong: 'The two friends are hand in glove in helping the poor.', right: 'The two friends work closely together to help the poor.', why: 'hand in glove — খারাপ কাজে।' },
      ],
      mistakes: [
        { title: 'hand in glove দিয়ে প্রশংসা', body: 'এর অর্থ **খারাপ কাজে যোগসাজশ** — ভালো কাজে বসাবে না।' },
        { title: 'apple of one\'s eye-তে বহুবচন', body: '**the apple of my eye** — apples বা eyes নয়।' },
      ],
      realLife: 'চিঠিতে: **"Dear Mitu, I am over the moon — I have passed the exam! Mother is keeping her fingers crossed for my interview. Uncle and Father have finally buried the hatchet, so it is a red-letter day for our family."**',
      revision: [
        'the apple of one\'s eye, the black sheep, a wet blanket, a fish out of water — মনে রাখো।',
        'over the moon, green with envy, get cold feet, keep fingers crossed — মনে রাখো।',
        'see eye to eye, bury the hatchet, turn a deaf ear, hand in glove — মনে রাখো।',
        'a bolt from the blue, smell a rat, at sixes and sevens, make both ends meet — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'idiom.people_feelings', { prompt: { en: 'OVER THE MOON', bn: 'অর্থ বাছো।' }, options: ['very happy', 'very far', 'very sad'], answer: 0, whyWrong: [null, 'আক্ষরিক।', 'উল্টো।'] }, 'খুব খুশি।'),
        q('mcq', 1, 'idiom.people_feelings', { prompt: { en: 'THE APPLE OF ONE\'S EYE', bn: 'অর্থ বাছো।' }, options: ['an eye disease', 'a very dear person', 'a sweet fruit'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'আক্ষরিক।'] }, 'চোখের মণি।'),
        q('mcq', 2, 'idiom.people_feelings', { prompt: { en: 'A BOLT FROM THE BLUE', bn: 'অর্থ বাছো।' }, options: ['a lightning strike', 'a sudden shock', 'a blue sky'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'আক্ষরিক।'] }, 'আকস্মিক ধাক্কা।'),
        q('mcq', 2, 'idiom.people_feelings', { prompt: { en: 'TO SMELL A RAT', bn: 'অর্থ বাছো।' }, options: ['to notice a bad smell', 'to suspect something wrong', 'to catch a thief'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'অর্থ নয়।'] }, 'সন্দেহ করা।'),
        q('mcq', 3, 'idiom.people_feelings', { prompt: { en: 'TO BURY THE HATCHET', bn: 'অর্থ বাছো।' }, options: ['to hide a weapon', 'to make peace', 'to start a fight'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'উল্টো।'] }, 'শত্রুতা মেটানো।'),
        q('mcq', 3, 'idiom.people_feelings', { prompt: { en: 'After the flood, everything in the house was AT SIXES AND SEVENS.', bn: 'প্রসঙ্গ দেখে অর্থ বাছো।' }, options: ['counted carefully', 'in complete disorder', 'washed away'], answer: 1, whyWrong: ['অর্থ নয়।', null, 'আক্ষরিক অনুমান।'] }, 'বিশৃঙ্খল।'),
        q('fill', 1, 'idiom.people_feelings', { prompt: { en: 'She was green with ___ when she saw my new phone.', bn: '"খুব ঈর্ষান্বিত"' }, accept: ['envy'] }, 'green with envy — এই নিয়ম।'),
        q('fill', 2, 'idiom.people_feelings', { prompt: { en: 'He wanted to sing on stage, but got cold ___ at the last moment.', bn: 'idiom-টা পূর্ণ করো।' }, accept: ['feet'] }, 'get cold feet — এই নিয়ম।'),
        q('error', 2, 'idiom.people_feelings', { prompt: TAP, segments: ['The news of his transfer', 'was a bolt from the sky', 'for the whole family.'], wrong: 1, fix: 'was a bolt from the blue' }, 'from the blue — এই নিয়ম।'),
        q('error', 3, 'idiom.people_feelings', { prompt: TAP, segments: ['My father and my uncle', 'never see eyes to eyes', 'on family matters.'], wrong: 1, fix: 'never see eye to eye' }, 'see eye to eye — এই নিয়ম।'),
        q('correct', 2, 'idiom.people_feelings', { prompt: { en: 'The little boy is the apple of his mother\'s eyes.', bn: 'idiom ঠিক করে লেখো।' }, accept: ['The little boy is the apple of his mother\'s eye.'] }, 'eye — একবচন।'),
        q('translate', 2, 'idiom.people_feelings', { prompt: { bn: 'চাকরি পেয়ে সে খুব খুশি।' }, accept: ['He is over the moon about his new job.', 'She is over the moon about her new job.', 'He is over the moon after getting the job.', 'She is over the moon after getting the job.', 'He is very happy to get the job.', 'She is very happy to get the job.', 'He is very happy to get a job.', 'He is very happy to have got the job.'] }, 'over the moon — এই নিয়ম।'),
        q('translate', 3, 'idiom.people_feelings', { prompt: { bn: 'কম বেতনে সংসার চালানো কঠিন।' }, accept: ['It is hard to make both ends meet on a small salary.', 'It is difficult to make both ends meet on a small salary.', 'It is hard to make ends meet on a small salary.', 'It is difficult to make ends meet on a small salary.', 'It is hard to run a family on a low salary.', 'It is difficult to run a family on a low salary.'] }, 'make both ends meet — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Using idioms in writing', bn: 'লেখায় idiom — কখন, কীভাবে' },
      minutes: 10,
      concepts: ['idiom.usage'],
      learn: 'idiom লেখাকে প্রাণবন্ত করে, কিন্তু সব জায়গায় নয়। **কোথায় চলে:** গল্প, রচনা, বন্ধুকে চিঠি, কথোপকথন। **কোথায় এড়াবে:** সরকারি আবেদন, অফিসের চিঠি, প্রতিবেদন, নোটিস — সেখানে সরল শব্দ: "I worked very hard" (burnt the midnight oil নয়)। তিনটে নিয়ম: **১. গঠন বদলাবে না** (a piece of cake, not a slice of cake); **২. বেশি বসাবে না** — একটা অনুচ্ছেদে একটা-দুটো যথেষ্ট; **৩. বাংলা বাগ্‌ধারা আক্ষরিক অনুবাদ করবে না** — মিল থাকা ইংরেজি idiom বা সরল অর্থ লেখো।',
      why: 'পরীক্ষার রচনা আর অনুচ্ছেদে ঠিক জায়গায় একটা idiom ভালো ছাপ ফেলে, কিন্তু আবেদনপত্রে idiom বসালে অনানুষ্ঠানিক আর অপেশাদার শোনায়। আবার "মাথায় আকাশ ভেঙে পড়ল" লিখতে গিয়ে "The sky broke on my head" — আক্ষরিক অনুবাদ পরীক্ষকের কাছে হাস্যকর লাগে।',
      concept: `**কোথায় idiom**

| লেখার ধরন | idiom? | উদাহরণ |
|---|---|---|
| গল্প, রচনা | হ্যাঁ, অল্প | It was a red-letter day for our village. |
| বন্ধুকে চিঠি | হ্যাঁ | I was over the moon to hear your news! |
| সরকারি আবেদন | না | I am very happy to inform you … |
| অফিসের প্রতিবেদন | না | The project was completed at the last moment. |

**বাংলা বাগ্‌ধারা — আক্ষরিক নয়**

| বাংলা | ✗ আক্ষরিক | ✓ |
|---|---|---|
| মাথায় আকাশ ভেঙে পড়া | The sky fell on my head. | It came as a bolt from the blue. |
| কাটা ঘায়ে নুনের ছিটে | salt on a cut wound | rub salt in the wound |
| গাছে কাঁঠাল, গোঁফে তেল | oil on the moustache | count one's chickens before they are hatched |
| চোরে চোরে মাসতুতো ভাই | thieves are cousins | birds of a feather flock together |`,
      explain: `**একই কথা — দুই ধরনের লেখায়:**
| বন্ধুকে চিঠি | সরকারি চিঠি |
|---|---|
| I burnt the midnight oil. | I studied late into the night. |
| The exam was a piece of cake. | The examination was easy. |
| I am over the moon. | I am delighted. |
| The office is at sixes and sevens. | The office is in disorder. |

**idiom-এর কাল আর সর্বনাম বদলায়, শব্দ নয়:**
- I **was** over the moon. / She **is** over the moon. ✓
- He **buried** the hatchet with **his** brother. ✓
- He buried the **axe** ✗ (শব্দ বদলানো যায় না)।

**প্রবাদ (proverb) আর idiom:**
- **idiom** — বাক্যের অংশ: He **smelt a rat**.
- **proverb** — গোটা বাক্য, উপদেশ: **Honesty is the best policy.** / **Make hay while the sun shines.**

**বেশি idiom — খারাপ লেখা:**
✗ "I burnt the midnight oil, left no stone unturned and went the extra mile, and the exam was a piece of cake."
✓ "I studied hard for weeks, so the exam felt like a piece of cake."

লেখা শেষ করে নিজেকে জিজ্ঞেস করো — যে পড়বে, সে কে? বন্ধু হলে idiom মানাবে, অফিসার হলে সরল ভাষা। এই একটা প্রশ্ন idiom-এর ভুল জায়গায় বসানো আটকায়।

**মনে রাখার উপায়:** "গল্পে মশলা, আবেদনে নয়; শব্দ স্থির, কাল বদলায়; বাংলা থেকে আক্ষরিক নয়।"

**পরীক্ষার ফাঁদ:** সরকারি আবেদনপত্রে "I left no stone unturned to get this job" — অনানুষ্ঠানিক; লেখো **"I have prepared thoroughly for this post."**`,
      rules: [
        { formula: 'idioms: stories, essays, informal letters · plain words: applications, reports, notices', note: 'লেখার ধরন দেখে idiom।' },
        { formula: 'fixed words, changing tense · no literal translation of Bengali idioms', note: 'শব্দ স্থির, অনুবাদ আক্ষরিক নয়।' },
      ],
      examples: [
        ex('বন্ধুকে: তোমার খবর শুনে আমি দারুণ খুশি হয়েছিলাম!', 'I was over the moon to hear your news!', 'অনানুষ্ঠানিক — idiom চলে।'),
        ex('আবেদনে: আপনাকে জানাতে পেরে আনন্দিত।', 'I am pleased to inform you.', 'আনুষ্ঠানিক — idiom নয়।'),
        ex('খবরটা আমার মাথায় আকাশ ভেঙে পড়ার মতো।', 'The news came as a bolt from the blue.', 'আক্ষরিক অনুবাদ নয়।'),
        ex('গাছে কাঁঠাল, গোঁফে তেল দিও না।', 'Don\'t count your chickens before they are hatched.', 'মিল থাকা প্রবাদ।'),
        ex('তার ব্যর্থতার কথা তুলে কাটা ঘায়ে নুন দিও না।', 'Don\'t rub salt in the wound by mentioning his failure.', 'rub salt in the wound — মনে রাখো।'),
        ex('চোরে চোরে মাসতুতো ভাই।', 'Birds of a feather flock together.', 'মিল থাকা প্রবাদ।'),
      ],
      translate: [
        { bn: 'খবরটা আমার মাথায় আকাশ ভেঙে পড়ার মতো।', en: 'The news came as a bolt from the blue.', literal: 'The sky fell on my head.', note: 'আক্ষরিক নয়।' },
        { bn: 'গাছে কাঁঠাল, গোঁফে তেল দিও না।', en: 'Don\'t count your chickens before they are hatched.', literal: 'Don\'t put oil on your moustache.', note: 'মিল থাকা প্রবাদ।' },
        { bn: 'চোরে চোরে মাসতুতো ভাই।', en: 'Birds of a feather flock together.' },
        { bn: 'আপনাকে জানাতে পেরে আনন্দিত।', en: 'I am pleased to inform you.' },
      ],
      rightWrong: [
        { wrong: 'Sir, I was over the moon to receive your letter.', right: 'Sir, I was delighted to receive your letter.', why: 'আনুষ্ঠানিক চিঠিতে idiom নয়।' },
        { wrong: 'He buried the axe with his brother.', right: 'He buried the hatchet with his brother.', why: 'idiom-এর শব্দ স্থির।' },
        { wrong: 'The sky broke on my head.', right: 'It came as a bolt from the blue.', why: 'আক্ষরিক অনুবাদ নয়।' },
      ],
      mistakes: [
        { title: 'এক অনুচ্ছেদে অনেক idiom', body: 'একটা অনুচ্ছেদে **একটা-দুটো** idiom যথেষ্ট; বেশি হলে লেখা কৃত্রিম শোনায়।' },
        { title: 'আবেদনপত্রে idiom', body: 'সরকারি চিঠি আর প্রতিবেদনে **সরল আনুষ্ঠানিক শব্দ** লেখো।' },
      ],
      realLife: 'রচনার শুরুতে একটা idiom: **"The day our village got electricity was a red-letter day. For years, families had struggled to make both ends meet after dark; now children could study at night."**',
      revision: [
        'গল্প, রচনা, বন্ধুকে চিঠি — idiom চলে; আবেদন, প্রতিবেদন — না।',
        'idiom-এর শব্দ স্থির, ক্রিয়ার কাল বদলায়।',
        'বাংলা বাগ্‌ধারা আক্ষরিক অনুবাদ নয় — মিল থাকা ইংরেজি বা সরল অর্থ।',
        'এক অনুচ্ছেদে একটা-দুটো idiom যথেষ্ট।',
      ],
      items: [
        q('mcq', 1, 'idiom.usage', { prompt: { bn: 'কোন লেখায় idiom সবচেয়ে কম মানানসই?' }, options: ['বন্ধুকে চিঠি', 'সরকারি আবেদনপত্র', 'গল্প'], answer: 1, whyWrong: ['চলে।', null, 'চলে।'] }, 'আবেদনপত্রে সরল ভাষা।'),
        q('mcq', 1, 'idiom.usage', { prompt: { bn: '"চোরে চোরে মাসতুতো ভাই" — ইংরেজিতে কোনটা?' }, options: ['Thieves are cousins.', 'Birds of a feather flock together.', 'A thief knows a thief.'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'প্রচলিত প্রবাদ নয়।'] }, 'birds of a feather — এই নিয়ম।'),
        q('mcq', 2, 'idiom.usage', { prompt: { bn: 'সরকারি চিঠির জন্য কোনটা ঠিক?' }, options: ['I am over the moon to get your reply.', 'I am delighted to receive your reply.', 'Your reply was a piece of cake.'], answer: 1, whyWrong: ['অনানুষ্ঠানিক।', null, 'অর্থহীন আর অনানুষ্ঠানিক।'] }, 'আনুষ্ঠানিক শব্দ।'),
        q('mcq', 2, 'idiom.usage', { prompt: { bn: '"গাছে কাঁঠাল, গোঁফে তেল" — ইংরেজিতে কোনটা?' }, options: ['Don\'t count your chickens before they are hatched.', 'Oil the moustache early.', 'Make hay while the sun shines.'], answer: 0, whyWrong: [null, 'আক্ষরিক।', 'অন্য অর্থ — সুযোগ কাজে লাগাও।'] }, 'count your chickens — এই নিয়ম।'),
        q('mcq', 3, 'idiom.usage', { prompt: { bn: 'কোন বাক্যে idiom-এর গঠন ঠিক আছে?' }, options: ['She buried the axe with her sister.', 'She buried the hatchet with her sister.', 'She buried a hatchet to her sister.'], answer: 1, whyWrong: ['শব্দ বদলানো।', null, 'গঠন ভুল।'] }, 'bury the hatchet — এই নিয়ম।'),
        q('mcq', 3, 'idiom.usage', { prompt: { bn: 'কোনটা idiom নয়, প্রবাদ (proverb)?' }, options: ['smell a rat', 'Honesty is the best policy.', 'a piece of cake'], answer: 1, whyWrong: ['idiom — মনে রাখো।', null, 'idiom — মনে রাখো।'] }, 'proverb — গোটা উপদেশ-বাক্য।'),
        q('fill', 1, 'idiom.usage', { prompt: { en: 'Don\'t rub ___ in the wound.', bn: '"কাটা ঘায়ে নুনের ছিটে"' }, accept: ['salt'] }, 'rub salt in the wound — এই নিয়ম।'),
        q('fill', 2, 'idiom.usage', { prompt: { en: 'Make ___ while the sun shines.', bn: 'প্রবাদটা পূর্ণ করো।' }, accept: ['hay'] }, 'make hay — এই নিয়ম।'),
        q('error', 2, 'idiom.usage', { prompt: TAP, segments: ['Respected Sir,', 'I was over the moon', 'to receive your appointment letter.'], wrong: 1, fix: 'I was delighted' }, 'আনুষ্ঠানিক চিঠি।'),
        q('error', 3, 'idiom.usage', { prompt: TAP, segments: ['When I heard of the accident,', 'the sky fell on my head', 'and I could not speak.'], wrong: 1, fix: 'it came as a bolt from the blue' }, 'আক্ষরিক অনুবাদ নয়।'),
        q('correct', 2, 'idiom.usage', { prompt: { en: 'Sir, the exam was a piece of cake for me.', bn: 'আনুষ্ঠানিক করে লেখো।' }, accept: ['Sir, the examination was easy for me.', 'Sir, the exam was easy for me.', 'Sir, I found the examination easy.', 'Sir, I found the exam easy.', 'Sir, the examination was very easy for me.', 'Sir, the exam was very easy for me.'] }, 'আনুষ্ঠানিক শব্দ।'),
        q('translate', 2, 'idiom.usage', { prompt: { bn: 'চোরে চোরে মাসতুতো ভাই।' }, accept: ['Birds of a feather flock together.'] }, 'birds of a feather — এই নিয়ম।'),
        q('translate', 3, 'idiom.usage', { prompt: { bn: 'খবরটা আমার মাথায় আকাশ ভেঙে পড়ার মতো।' }, accept: ['The news came as a bolt from the blue.', 'The news was a bolt from the blue.', 'The news came as a great shock to me.', 'The news was a great shock to me.', 'The news came as a bolt from the blue to me.'] }, 'a bolt from the blue — এই নিয়ম।'),
      ],
    }),
  ],
};
