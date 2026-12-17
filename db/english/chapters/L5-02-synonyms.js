'use strict';

/**
 * L5-02 Synonyms. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: what a synonym is (same meaning, same part of speech), the high-frequency exam pairs; near-synonyms that
 * differ in strength, tone, register or collocation (big / large / huge, famous / notorious, heavy rain); and a
 * method for exam synonym questions (part of speech, sentence test, roots, the antonym trap). Long word lists stay
 * in the vocabulary module.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L5-02-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-02',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'সমার্থক শব্দ (synonym): কাকে বলে, পরীক্ষার চেনা জোড়া; কাছাকাছি অর্থের শব্দের সূক্ষ্ম পার্থক্য — জোর, ভাব, আনুষ্ঠানিকতা আর শব্দজোড়া (heavy rain, strong tea); আর পরীক্ষায় synonym প্রশ্ন সমাধানের পদ্ধতি।',
    en: 'Synonyms: what they are, near-synonyms and context, and a method for exam synonym questions.',
  },
  prerequisites: ['L0-03', 'L5-01'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'What a synonym is', bn: 'সমার্থক শব্দ কাকে বলে' },
      minutes: 12,
      concepts: ['syn.basics'],
      learn: '**Synonym** = একই বা খুব কাছাকাছি অর্থের শব্দ, আর **একই পদের** (part of speech): **begin = start**, **brave = courageous**, **quickly = rapidly**। একটা বিশেষণের synonym বিশেষণই হবে — **happy**-র synonym **glad / joyful**, কিন্তু **happiness** (নামপদ) নয়। একটা শব্দের একাধিক অর্থ থাকলে প্রতিটা অর্থের আলাদা synonym থাকে: **fair** = just (ন্যায্য), **fair** = light-coloured (ফরসা)।',
      why: 'SSC, WBCS, রেল, ব্যাংক, পুলিশ — প্রায় সব পরীক্ষার ইংরেজি অংশে synonym-এর ২ থেকে ৫টা প্রশ্ন থাকে। আর লেখায় একই শব্দ বারবার না বসিয়ে synonym ব্যবহার করলে প্রবন্ধ আর চিঠি অনেক ভালো শোনায়। তবে শুধু তালিকা মুখস্থ করলে চলে না — শব্দটা বাক্যে কীভাবে বসে, সেটাও জানতে হয়।',
      concept: `**পরীক্ষায় বারবার আসা জোড়া**

| শব্দ | synonym | বাংলা |
|---|---|---|
| abandon | desert, forsake | ত্যাগ করা |
| abundant | plentiful, ample | প্রচুর |
| brave | courageous, bold | সাহসী |
| candid | frank, outspoken | স্পষ্টবাদী |
| diligent | hard-working, industrious | পরিশ্রমী |
| eminent | famous, distinguished | বিশিষ্ট |
| hostile | unfriendly, aggressive | শত্রুভাবাপন্ন |
| obstinate | stubborn | একগুঁয়ে |
| prudent | wise, careful | বিচক্ষণ |
| scarce | rare, insufficient | দুর্লভ / অপ্রতুল |
| vacant | empty, unoccupied | খালি |
| vanish | disappear | অদৃশ্য হওয়া |

**একই পদ হতে হবে**
| শব্দ (পদ) | ✓ synonym | ✗ |
|---|---|---|
| happy (বিশেষণ) | glad | happiness (নামপদ) |
| begin (ক্রিয়া) | start | beginning (নামপদ) |`,
      explain: `**একটা শব্দ, অনেক অর্থ — প্রসঙ্গ দেখে synonym:**
| শব্দ | অর্থ ১ | অর্থ ২ |
|---|---|---|
| fair | just (ন্যায্য) | light (ফরসা) / fine (পরিষ্কার আবহাওয়া) |
| bright | shining (উজ্জ্বল) | intelligent (মেধাবী) |
| grave | serious (গুরুতর) | tomb (কবর — নামপদ) |
| sound | healthy (সুস্থ) | noise (শব্দ — নামপদ) |

- a **fair** decision = a **just** decision।
- a **bright** student = an **intelligent** student।

**শব্দ-পরিবার দিয়ে মনে রাখা (L0-03):**
- **bene-** = ভালো: benefit, benevolent (দয়ালু = kind)।
- **mal-** = খারাপ: malice (বিদ্বেষ = ill will), malnutrition।
- **-ous** = পূর্ণ: courageous (সাহসে পূর্ণ = brave)।

synonym শেখার সেরা পদ্ধতি — প্রতিটা নতুন শব্দের জন্য একটা ছোট কার্ড বানাও: সামনে শব্দ, পেছনে বাংলা অর্থ, দুটো synonym আর একটা নিজের বাক্য। সপ্তাহে দু-বার কার্ডগুলো উল্টে দেখো। শুধু তালিকা পড়ার চেয়ে এতে শব্দ অনেক দিন মনে থাকে।

**মনে রাখার উপায়:** "synonym — একই অর্থ, একই পদ; অর্থ অনেক হলে প্রসঙ্গ দেখো।"

**পরীক্ষার ফাঁদ:** "happy"-র synonym হিসেবে "happiness" — পদ আলাদা, তাই ভুল।`,
      rules: [
        { formula: 'synonym = same meaning + same part of speech', note: 'বিশেষণের synonym বিশেষণ, ক্রিয়ার synonym ক্রিয়া।' },
        { formula: 'many meanings → choose by context: a fair decision = just', note: 'প্রসঙ্গ দেখে অর্থ।' },
      ],
      examples: [
        ex('সে একজন পরিশ্রমী ছাত্র।', 'He is a diligent (hard-working) student.', 'diligent = hard-working — মনে রাখো।'),
        ex('এ বছর বৃষ্টি প্রচুর হয়েছে।', 'Rainfall has been abundant (plentiful) this year.', 'abundant = plentiful — মনে রাখো।'),
        ex('সৈন্যরা দুর্গ ছেড়ে চলে গেল।', 'The soldiers abandoned (deserted) the fort.', 'abandon = desert — মনে রাখো।'),
        ex('সে খুব একগুঁয়ে।', 'He is very obstinate (stubborn).', 'obstinate = stubborn — মনে রাখো।'),
        ex('জাদুকর হঠাৎ অদৃশ্য হয়ে গেল।', 'The magician suddenly vanished (disappeared).', 'vanish = disappear — মনে রাখো।'),
        ex('বিচারকের সিদ্ধান্তটা ন্যায্য ছিল।', 'The judge\'s decision was fair (just).', 'এই প্রসঙ্গে fair = just।'),
      ],
      translate: [
        { bn: 'সে একজন পরিশ্রমী ছাত্র।', en: 'He is a diligent student.', note: 'hard-working-এর synonym।' },
        { bn: 'পাহাড়ে জল দুর্লভ।', en: 'Water is scarce in the hills.', note: 'scarce = rare / insufficient — মনে রাখো।' },
        { bn: 'সে খুব একগুঁয়ে।', en: 'He is very obstinate.' },
        { bn: 'জাদুকর হঠাৎ অদৃশ্য হয়ে গেল।', en: 'The magician suddenly vanished.' },
      ],
      rightWrong: [
        { wrong: 'Synonym of "happy": happiness', right: 'Synonym of "happy": glad', why: 'বিশেষণের synonym বিশেষণ।' },
        { wrong: 'Synonym of "begin": beginning', right: 'Synonym of "begin": start', why: 'ক্রিয়ার synonym ক্রিয়া।' },
        { wrong: 'a bright student = a shining student', right: 'a bright student = an intelligent student', why: 'প্রসঙ্গে bright = মেধাবী।' },
      ],
      mistakes: [
        { title: 'পদ না মিলিয়ে উত্তর', body: 'বিকল্পে একই অর্থের কিন্তু আলাদা পদের শব্দ থাকলে সেটা **ফাঁদ** — পদ মিলিয়ে নাও।' },
        { title: 'প্রথম অর্থ ধরে নেওয়া', body: 'একই শব্দের অনেক অর্থ — **বাক্যের প্রসঙ্গ** দেখে synonym বাছো।' },
      ],
      realLife: 'লেখায় পুনরাবৃত্তি এড়াতে: **"Our village has abundant water in the rainy season, but in summer water becomes scarce. The farmers are diligent; they never abandon their fields."**',
      revision: [
        'synonym — একই অর্থ, একই পদ।',
        'abandon = desert; abundant = plentiful; candid = frank; diligent = hard-working — মনে রাখো।',
        'obstinate = stubborn; prudent = wise; scarce = rare; vanish = disappear — মনে রাখো।',
        'অনেক অর্থের শব্দে প্রসঙ্গ দেখে synonym।',
      ],
      items: [
        q('mcq', 1, 'syn.basics', { prompt: { en: 'Synonym of BRAVE', bn: 'সমার্থক শব্দ বাছো।' }, options: ['coward', 'courageous', 'bravery'], answer: 1, whyWrong: ['coward — বিপরীত।', null, 'bravery — নামপদ।'] }, 'brave = courageous — এই নিয়ম।'),
        q('mcq', 1, 'syn.basics', { prompt: { en: 'Synonym of VANISH', bn: 'সমার্থক শব্দ বাছো।' }, options: ['appear', 'disappear', 'vanity'], answer: 1, whyWrong: ['appear — বিপরীত।', null, 'vanity — অহংকার।'] }, 'vanish = disappear — এই নিয়ম।'),
        q('mcq', 2, 'syn.basics', { prompt: { en: 'Synonym of DILIGENT', bn: 'সমার্থক শব্দ বাছো।' }, options: ['lazy', 'hard-working', 'intelligent'], answer: 1, whyWrong: ['lazy — বিপরীত।', null, 'intelligent — মেধাবী, অন্য অর্থ।'] }, 'diligent = hard-working — এই নিয়ম।'),
        q('mcq', 2, 'syn.basics', { prompt: { en: 'Synonym of ABUNDANT', bn: 'সমার্থক শব্দ বাছো।' }, options: ['scarce', 'plentiful', 'abundance'], answer: 1, whyWrong: ['scarce — বিপরীত।', null, 'abundance — নামপদ।'] }, 'abundant = plentiful — এই নিয়ম।'),
        q('mcq', 3, 'syn.basics', { prompt: { en: 'She is a BRIGHT student. — Synonym of BRIGHT here:', bn: 'প্রসঙ্গ দেখে বাছো।' }, options: ['shining', 'intelligent', 'colourful'], answer: 1, whyWrong: ['আলো নয়, মেধা।', null, 'রং নয়।'] }, 'প্রসঙ্গে bright = intelligent।'),
        q('mcq', 3, 'syn.basics', { prompt: { en: 'Synonym of OBSTINATE', bn: 'সমার্থক শব্দ বাছো।' }, options: ['flexible', 'stubborn', 'obedient'], answer: 1, whyWrong: ['flexible — বিপরীত।', null, 'obedient — বাধ্য।'] }, 'obstinate = stubborn — এই নিয়ম।'),
        q('fill', 1, 'syn.basics', { prompt: { en: 'BEGIN means the same as s____.', bn: 'synonym লেখো।' }, accept: ['start'] }, 'begin = start — এই নিয়ম।'),
        q('fill', 2, 'syn.basics', { prompt: { en: 'CANDID means the same as f____.', bn: 'synonym লেখো।' }, accept: ['frank'] }, 'candid = frank — এই নিয়ম।'),
        q('error', 2, 'syn.basics', { prompt: { bn: 'কোন জোড়াটি synonym নয়?' }, segments: ['vacant — empty', 'prudent — careless', 'hostile — unfriendly'], wrong: 1, fix: 'prudent — wise' }, 'prudent = wise — এই নিয়ম।'),
        q('error', 3, 'syn.basics', { prompt: { bn: 'কোন জোড়াটি synonym নয়?' }, segments: ['eminent — famous', 'abandon — desert', 'scarce — plentiful'], wrong: 2, fix: 'scarce — rare' }, 'scarce = rare — এই নিয়ম।'),
        q('build', 2, 'syn.basics', { prompt: { bn: 'শব্দগুলো সাজিয়ে বাক্য বানাও: "সে খুব একগুঁয়ে।"' }, words: ['he', 'is', 'very', 'obstinate'], accept: ['He is very obstinate.'] }, 'বিশেষণ — obstinate।'),
        q('translate', 2, 'syn.basics', { prompt: { bn: 'পাহাড়ে জল দুর্লভ।' }, accept: ['Water is scarce in the hills.', 'Water is scarce in the mountains.', 'Water is rare in the hills.', 'In the hills, water is scarce.'] }, 'scarce — এই নিয়ম।'),
        q('translate', 3, 'syn.basics', { prompt: { bn: 'সৈন্যরা দুর্গ ছেড়ে চলে গেল।' }, accept: ['The soldiers abandoned the fort.', 'The soldiers deserted the fort.', 'The soldiers left the fort.'] }, 'abandon = desert — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Near-synonyms and context', bn: 'কাছাকাছি অর্থ — প্রসঙ্গ আর সূক্ষ্ম পার্থক্য' },
      minutes: 14,
      concepts: ['syn.context'],
      learn: 'বেশিরভাগ synonym **পুরোপুরি এক নয়** — চারভাবে আলাদা হয়: **১. জোর** — big < huge < enormous; **২. ভাব (ভালো / খারাপ)** — famous (সুনাম) / notorious (কুখ্যাত), slim (প্রশংসা) / skinny (নিন্দা); **৩. আনুষ্ঠানিকতা** — start (সাধারণ) / commence (আনুষ্ঠানিক), buy / purchase; **৪. শব্দজোড়া (collocation)** — **heavy** rain (strong rain ✗), **strong** tea (powerful tea ✗), **make** a mistake (do a mistake ✗)।',
      why: 'পরীক্ষায় "most appropriate word" বা fill in the blanks প্রশ্নে চারটে বিকল্পই প্রায় একই অর্থের থাকে — ঠিকটা বাছতে হয় প্রসঙ্গ, ভাব আর শব্দজোড়া দেখে। লেখায়ও ভুল synonym বসালে অর্থ বদলে যায়: "He is a notorious scientist" লিখলে প্রশংসার বদলে নিন্দা হয়ে যায়।',
      concept: `**১. জোর**
| হালকা | মাঝারি | তীব্র |
|---|---|---|
| warm | hot | boiling |
| big | large / huge | enormous / gigantic |
| like | love | adore |
| angry | furious | — |
| tired | exhausted | — |

**২. ভাব**
| ভালো অর্থে | খারাপ অর্থে |
|---|---|
| famous / renowned | notorious / infamous |
| slim | skinny |
| thrifty (মিতব্যয়ী) | stingy / miserly (কৃপণ) |
| confident | arrogant |
| curious | nosy |

**৩. আনুষ্ঠানিকতা**
| সাধারণ | আনুষ্ঠানিক |
|---|---|
| start | commence |
| buy | purchase |
| help | assist |
| enough | sufficient |
| ask | enquire |

**৪. শব্দজোড়া**
| ✓ | ✗ |
|---|---|
| heavy rain | strong rain / big rain |
| strong tea | powerful tea |
| make a mistake | do a mistake |
| a high price | a costly price |`,
      explain: `**কেন collocation জরুরি?**
ইংরেজিতে কিছু শব্দ অভ্যাসে একসঙ্গে বসে — অর্থ ঠিক হলেও অন্য শব্দ বসালে বিদেশি কানে ভুল শোনায়।
| ✓ | বাংলা |
|---|---|
| heavy traffic | যানজট |
| a strong wind | জোরে হাওয়া |
| a heavy smoker | অতিরিক্ত ধূমপায়ী |
| fast asleep | গভীর ঘুমে |
| take a decision / make a decision | সিদ্ধান্ত নেওয়া |
| pay attention | মনোযোগ দেওয়া |

**ভাব না বুঝলে বিপদ:**
- "She is very **skinny**" — শুনতে অপমান; প্রশংসায় **slim।**
- "My father is **stingy**" — নিন্দা; প্রশংসায় **thrifty / careful with money।**

**কখন আনুষ্ঠানিক শব্দ?**
- সরকারি চিঠি, নোটিস, প্রতিবেদন — **commence, purchase, assist, sufficient।**
- বন্ধুকে চিঠি, কথা — **start, buy, help, enough।**
- বন্ধুকে "I will assist you to purchase a phone" — অদ্ভুত শোনায়।

নতুন শব্দ শেখার সময় তিনটে প্রশ্ন করো — এটা কতটা জোরালো? ভালো না খারাপ অর্থে? আনুষ্ঠানিক না সাধারণ? আর ইংরেজি খবরের কাগজ পড়ার সময় কোন শব্দের সঙ্গে কোন শব্দ বসে, সেটা খেয়াল করো — যেমন heavy rain, strong tea।

**মনে রাখার উপায়:** "synonym বাছতে — জোর, ভাব, আনুষ্ঠানিকতা, জোড়া — চারটে দেখো।"

**পরীক্ষার ফাঁদ:** "There was a strong rain last night." → **There was heavy rain last night.**`,
      rules: [
        { formula: 'near-synonyms differ in strength, tone, formality and collocation', note: 'চারটে দিক দেখে বাছো।' },
        { formula: 'heavy rain · strong tea · make a mistake · pay attention', note: 'শব্দজোড়া অভ্যাসে শেখো।' },
      ],
      examples: [
        ex('কাল রাতে প্রবল বৃষ্টি হয়েছে।', 'There was heavy rain last night.', 'strong rain নয়।'),
        ex('আমি কড়া চা পছন্দ করি।', 'I like strong tea.', 'powerful tea নয়।'),
        ex('সে একজন কুখ্যাত চোর।', 'He is a notorious thief.', 'খারাপ অর্থে — notorious।'),
        ex('তিনি একজন বিখ্যাত বিজ্ঞানী।', 'She is a famous scientist.', 'ভালো অর্থে — famous।'),
        ex('সভা সকাল দশটায় শুরু হবে।', 'The meeting will commence at 10 a.m.', 'নোটিসে — commence।'),
        ex('আমি একটা ভুল করেছি।', 'I have made a mistake.', 'do a mistake নয়।'),
      ],
      translate: [
        { bn: 'কাল রাতে প্রবল বৃষ্টি হয়েছে।', en: 'There was heavy rain last night.', literal: 'There was strong rain last night.', note: 'heavy rain — মনে রাখো।' },
        { bn: 'সে একজন কুখ্যাত চোর।', en: 'He is a notorious thief.', literal: 'He is a famous thief.', note: 'খারাপ অর্থে — notorious।' },
        { bn: 'আমি কড়া চা পছন্দ করি।', en: 'I like strong tea.' },
        { bn: 'আমি একটা ভুল করেছি।', en: 'I have made a mistake.' },
      ],
      rightWrong: [
        { wrong: 'There was a strong rain yesterday.', right: 'There was heavy rain yesterday.', why: 'heavy rain — মনে রাখো।' },
        { wrong: 'Gandhiji was a notorious leader.', right: 'Gandhiji was a famous leader.', why: 'notorious — খারাপ অর্থে।' },
        { wrong: 'I did a mistake in the test.', right: 'I made a mistake in the test.', why: 'make a mistake — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'অভিধানের প্রথম synonym বসানো', body: 'অভিধানের সব synonym সব বাক্যে বসে না — **ভাব আর জোড়া** মিলিয়ে নাও।' },
        { title: 'বন্ধুর চিঠিতে কঠিন শব্দ', body: 'বন্ধুকে লেখায় **commence, purchase** অদ্ভুত শোনায় — সাধারণ শব্দ বসাও।' },
      ],
      realLife: 'নোটিসে বনাম বন্ধুকে: **Notice:** "Classes will commence on 1 July. Students may purchase books from the office." **To a friend:** "Classes start on 1 July. You can buy the books from the office."',
      revision: [
        'synonym-এর জোর আলাদা: warm < hot < boiling।',
        'ভাব: famous / notorious, slim / skinny, thrifty / stingy।',
        'আনুষ্ঠানিক: commence, purchase, assist, sufficient।',
        'শব্দজোড়া: heavy rain, strong tea, make a mistake।',
      ],
      items: [
        q('mcq', 1, 'syn.context', { prompt: { en: 'There was ___ rain last night.', bn: 'ঠিক শব্দজোড়া বাছো।' }, options: ['strong', 'heavy', 'big'], answer: 1, whyWrong: ['strong rain নয়।', null, 'big rain নয়।'] }, 'heavy rain — এই নিয়ম।'),
        q('mcq', 1, 'syn.context', { prompt: { en: 'I like ___ tea.', bn: '"কড়া চা"' }, options: ['strong', 'heavy', 'powerful'], answer: 0, whyWrong: [null, 'heavy tea নয়।', 'powerful tea নয়।'] }, 'strong tea — এই নিয়ম।'),
        q('mcq', 2, 'syn.context', { prompt: { en: 'Netaji was a ___ leader.', bn: 'ভালো অর্থে।' }, options: ['notorious', 'renowned', 'infamous'], answer: 1, whyWrong: ['notorious — কুখ্যাত।', null, 'infamous — কুখ্যাত।'] }, 'ভালো অর্থে — renowned।'),
        q('mcq', 2, 'syn.context', { prompt: { en: 'The examination will ___ at 10 a.m. (official notice)', bn: 'আনুষ্ঠানিক শব্দ।' }, options: ['kick off', 'commence', 'get going'], answer: 1, whyWrong: ['কথ্য।', null, 'কথ্য।'] }, 'নোটিসে — commence।'),
        q('mcq', 3, 'syn.context', { prompt: { bn: 'প্রশংসা করে বলতে কোনটা?' }, options: ['My grandfather is stingy.', 'My grandfather is thrifty.', 'My grandfather is miserly.'], answer: 1, whyWrong: ['নিন্দা।', null, 'নিন্দা।'] }, 'thrifty — ভালো অর্থে।'),
        q('mcq', 3, 'syn.context', { prompt: { en: 'After the long march, the soldiers were ___.', bn: 'সবচেয়ে জোরালো "ক্লান্ত"।' }, options: ['tired', 'exhausted', 'sleepy'], answer: 1, whyWrong: ['হালকা।', null, 'অন্য অর্থ।'] }, 'exhausted — তীব্র।'),
        q('fill', 1, 'syn.context', { prompt: { en: 'I have ___ a mistake. (make / do — ঠিক রূপ)', bn: 'ঠিক ক্রিয়া লেখো।' }, accept: ['made'] }, 'make a mistake — এই নিয়ম।'),
        q('fill', 2, 'syn.context', { prompt: { en: 'Please pay ___ to the teacher.', bn: '"মনোযোগ দাও"' }, accept: ['attention'] }, 'pay attention — এই নিয়ম।'),
        q('error', 2, 'syn.context', { prompt: TAP, segments: ['Because of the strong rain,', 'the roads', 'were flooded.'], wrong: 0, fix: 'Because of the heavy rain,' }, 'heavy rain — এই নিয়ম।'),
        q('error', 3, 'syn.context', { prompt: TAP, segments: ['Rabindranath Tagore', 'is a notorious poet', 'of Bengal.'], wrong: 1, fix: 'is a famous poet' }, 'notorious — খারাপ অর্থে।'),
        q('correct', 2, 'syn.context', { prompt: { en: 'I did a big mistake in the exam.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I made a big mistake in the exam.', 'I made a serious mistake in the exam.'] }, 'make a mistake — এই নিয়ম।'),
        q('translate', 2, 'syn.context', { prompt: { bn: 'সে একজন কুখ্যাত চোর।' }, accept: ['He is a notorious thief.', 'She is a notorious thief.', 'He is an infamous thief.', 'She is an infamous thief.'] }, 'notorious — এই নিয়ম।'),
        q('translate', 3, 'syn.context', { prompt: { bn: 'কাল রাতে প্রবল বৃষ্টি হয়েছে।' }, accept: ['There was heavy rain last night.', 'It rained heavily last night.', 'There was a heavy rain last night.', 'We had heavy rain last night.'] }, 'heavy rain — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Exam method for synonym questions', bn: 'পরীক্ষায় synonym প্রশ্ন সমাধানের পদ্ধতি' },
      minutes: 12,
      concepts: ['syn.exam_method'],
      learn: 'পরীক্ষার synonym প্রশ্নে চারটে ধাপ: **১. পদ ঠিক করো** — প্রশ্নের শব্দটা ক্রিয়া, বিশেষণ, না নামপদ; অন্য পদের বিকল্প বাদ। **২. বিপরীত শব্দের ফাঁদ** — প্রায় সব প্রশ্নে একটা antonym বিকল্প থাকে; সেটা আগে কেটে দাও। **৩. বাক্য পরীক্ষা** — শব্দটা দিয়ে একটা ছোট বাক্য বানাও, প্রতিটা বিকল্প বসিয়ে দেখো অর্থ এক থাকে কিনা। **৪. শব্দমূল** — উপসর্গ আর প্রত্যয় দেখে আন্দাজ (bene- = ভালো, -less = ছাড়া)। প্রশ্নে বাক্য দেওয়া থাকলে **সেই প্রসঙ্গের অর্থ** বাছো।',
      why: 'synonym প্রশ্নে অনেক সময় এমন শব্দ আসে যা আগে কখনও দেখোনি। তখন মুখস্থ কাজ করে না — পদ্ধতি কাজ করে। পদ মেলানো আর antonym ফাঁদ কাটলেই চারটে বিকল্প থেকে দুটো বাকি থাকে, আর তারপর বাক্য পরীক্ষা বা শব্দমূল দিয়ে নিশ্চিত উত্তর পাওয়া যায়। এতে নেগেটিভ মার্কিং-এর ঝুঁকিও কমে।',
      concept: `**চার ধাপ**

| ধাপ | কী করবে | উদাহরণ |
|---|---|---|
| ১ | পদ মেলাও | METICULOUS (বিশেষণ) — বিকল্পে "care" (নামপদ) বাদ |
| ২ | antonym কাটো | METICULOUS — "careless" বাদ |
| ৩ | বাক্যে বসাও | "He is a ___ worker." — careful ✓ |
| ৪ | শব্দমূল দেখো | BENEVOLENT — bene (ভালো) → kind |

**শব্দমূলের সাহায্য**
| মূল | অর্থ | শব্দ → synonym |
|---|---|---|
| bene- | ভালো | benevolent → kind |
| mal- | খারাপ | malicious → spiteful |
| -less | ছাড়া | fearless → brave |
| -ous / -ful | পূর্ণ | furious → very angry |
| in- / un- | না | infinite → endless |
| omni- | সব | omnipotent → all-powerful |`,
      explain: `**উদাহরণ দিয়ে ধাপগুলো:**
প্রশ্ন: Synonym of **LUCID** — (a) lucky (b) clear (c) confused (d) lucidity
- ধাপ ১: lucid — বিশেষণ; **lucidity** নামপদ — বাদ।
- ধাপ ২: **confused** — বিপরীত অর্থ (lucid = পরিষ্কার) — বাদ।
- ধাপ ৩: "He gave a lucid explanation." — **clear** explanation ✓, lucky explanation ✗।
- উত্তর: **clear।**

**দেখতে একরকম শব্দের ফাঁদ:**
প্রশ্নকর্তা প্রায়ই প্রশ্নের শব্দের মতো দেখতে একটা বিকল্প রাখেন:
- LUCID — **lucky** (বানানে কাছাকাছি, অর্থে নয়)।
- EMINENT — **imminent** (আসন্ন), EMINENT = famous।
- COMPLEMENT (পরিপূরক) — **compliment** (প্রশংসা)।

**বাক্যসহ প্রশ্ন:**
"The **grave** situation worried everyone." — grave এখানে **serious**, কবর নয়।

**নেগেটিভ মার্কিং থাকলে:**
- দুটো বিকল্প বাদ দিতে পারলে উত্তর দেওয়ার ঝুঁকি নেওয়া যায়।
- কিছুই বাদ দিতে না পারলে ছেড়ে দেওয়া ভালো।

অনুশীলনের সময় প্রতিটা প্রশ্নের পর লিখে রাখো কোন ধাপে উত্তর পেলে — পদ, antonym, বাক্য, নাকি শব্দমূল। কয়েক সপ্তাহ পরে দেখবে তুমি নিজে থেকেই এই ক্রমে ভাবছ, আর অচেনা শব্দেও উত্তর মিলছে।

**মনে রাখার উপায়:** "পদ → বিপরীত কাটো → বাক্যে বসাও → শব্দমূল।"

**পরীক্ষার ফাঁদ:** EMINENT-এর synonym হিসেবে "imminent" — দেখতে এক, অর্থ আলাদা (imminent = আসন্ন)।`,
      rules: [
        { formula: '1 part of speech → 2 cut the antonym → 3 sentence test → 4 word roots', note: 'এই ক্রমে বিকল্প বাদ দাও।' },
        { formula: 'look-alike trap: eminent / imminent, complement / compliment', note: 'বানানে কাছাকাছি শব্দে সাবধান।' },
      ],
      examples: [
        ex('তিনি পরিষ্কার ব্যাখ্যা দিলেন।', 'He gave a lucid (clear) explanation.', 'lucid = clear — মনে রাখো।'),
        ex('তিনি একজন দয়ালু রাজা ছিলেন।', 'He was a benevolent (kind) king.', 'bene- = ভালো।'),
        ex('সে খুব খুঁটিনাটি মেনে কাজ করে।', 'She is a meticulous (careful) worker.', 'meticulous = careful — মনে রাখো।'),
        ex('পরিস্থিতি গুরুতর।', 'The situation is grave (serious).', 'প্রসঙ্গে grave = serious।'),
        ex('ঝড় আসন্ন।', 'A storm is imminent (about to happen).', 'imminent ≠ eminent — মনে রাখো।'),
        ex('ঈশ্বর সর্বশক্তিমান।', 'God is omnipotent (all-powerful).', 'omni- = সব।'),
      ],
      translate: [
        { bn: 'তিনি পরিষ্কার ব্যাখ্যা দিলেন।', en: 'He gave a lucid explanation.', note: 'lucid = clear — মনে রাখো।' },
        { bn: 'ঝড় আসন্ন।', en: 'A storm is imminent.', literal: 'A storm is eminent.', note: 'আসন্ন — imminent।' },
        { bn: 'তিনি একজন দয়ালু রাজা ছিলেন।', en: 'He was a benevolent king.' },
        { bn: 'পরিস্থিতি গুরুতর।', en: 'The situation is grave.' },
      ],
      rightWrong: [
        { wrong: 'Synonym of EMINENT: imminent', right: 'Synonym of EMINENT: famous', why: 'imminent — আসন্ন।' },
        { wrong: 'Synonym of LUCID: lucky', right: 'Synonym of LUCID: clear', why: 'বানানের মিল অর্থ নয়।' },
        { wrong: 'Synonym of METICULOUS: careless', right: 'Synonym of METICULOUS: careful', why: 'careless — বিপরীত।' },
      ],
      mistakes: [
        { title: 'বানান দেখে উত্তর', body: 'প্রশ্নের শব্দের মতো **দেখতে** বিকল্পটা প্রায়ই ফাঁদ — অর্থ মিলিয়ে দেখো।' },
        { title: 'বাক্যের প্রসঙ্গ উপেক্ষা', body: 'প্রশ্নে বাক্য থাকলে **সেই বাক্যের অর্থ** — অভিধানের প্রথম অর্থ নয়।' },
      ],
      realLife: 'অনুশীলনে: প্রতিদিন ১০টা synonym প্রশ্ন করো, প্রতিটার পাশে লেখো কোন ধাপে উত্তর পেলে। ভুলগুলো আলাদা খাতায় তুলে সপ্তাহের শেষে আবার করো।',
      revision: [
        'ধাপ: পদ → antonym কাটো → বাক্যে বসাও → শব্দমূল।',
        'বানানে কাছাকাছি শব্দ — ফাঁদ (eminent / imminent)।',
        'বাক্য থাকলে প্রসঙ্গের অর্থ।',
        'নেগেটিভ মার্কিং — দুটো বাদ দিতে পারলে তবেই ঝুঁকি।',
      ],
      items: [
        q('mcq', 1, 'syn.exam_method', { prompt: { en: 'Synonym of LUCID', bn: 'সমার্থক শব্দ বাছো।' }, options: ['lucky', 'clear', 'confused'], answer: 1, whyWrong: ['বানানের ফাঁদ।', null, 'বিপরীত।'] }, 'lucid = clear — এই নিয়ম।'),
        q('mcq', 1, 'syn.exam_method', { prompt: { en: 'Synonym of BENEVOLENT', bn: 'bene- = ভালো।' }, options: ['cruel', 'kind', 'violent'], answer: 1, whyWrong: ['বিপরীত।', null, 'অর্থ নয়।'] }, 'benevolent = kind — এই নিয়ম।'),
        q('mcq', 2, 'syn.exam_method', { prompt: { en: 'Synonym of EMINENT', bn: 'সমার্থক শব্দ বাছো।' }, options: ['imminent', 'famous', 'unknown'], answer: 1, whyWrong: ['imminent — আসন্ন।', null, 'বিপরীত।'] }, 'eminent = famous — এই নিয়ম।'),
        q('mcq', 2, 'syn.exam_method', { prompt: { en: 'Synonym of METICULOUS', bn: 'সমার্থক শব্দ বাছো।' }, options: ['careless', 'careful', 'care'], answer: 1, whyWrong: ['বিপরীত।', null, 'নামপদ।'] }, 'meticulous = careful — এই নিয়ম।'),
        q('mcq', 3, 'syn.exam_method', { prompt: { en: 'The GRAVE situation worried the doctors. — GRAVE means:', bn: 'প্রসঙ্গ দেখে বাছো।' }, options: ['tomb', 'serious', 'deep'], answer: 1, whyWrong: ['নামপদ — অন্য অর্থ।', null, 'অর্থ নয়।'] }, 'প্রসঙ্গে grave = serious।'),
        q('mcq', 3, 'syn.exam_method', { prompt: { en: 'Synonym of OMNIPOTENT', bn: 'omni- = সব।' }, options: ['all-powerful', 'all-knowing', 'present everywhere'], answer: 0, whyWrong: [null, 'omniscient — মনে রাখো।', 'omnipresent — মনে রাখো।'] }, 'omnipotent = all-powerful — এই নিয়ম।'),
        q('fill', 1, 'syn.exam_method', { prompt: { en: 'FEARLESS means the same as b____.', bn: '-less = ছাড়া।' }, accept: ['brave', 'bold'] }, 'fearless = brave — এই নিয়ম।'),
        q('fill', 2, 'syn.exam_method', { prompt: { en: 'INFINITE means the same as e____.', bn: 'in- = না, finite = সীমিত।' }, accept: ['endless'] }, 'infinite = endless — এই নিয়ম।'),
        q('error', 2, 'syn.exam_method', { prompt: { bn: 'কোন জোড়াটি synonym নয়?' }, segments: ['lucid — clear', 'eminent — imminent', 'benevolent — kind'], wrong: 1, fix: 'eminent — famous' }, 'eminent = famous — এই নিয়ম।'),
        q('error', 3, 'syn.exam_method', { prompt: { bn: 'কোন জোড়াটি synonym নয়?' }, segments: ['malicious — spiteful', 'omnipotent — all-knowing', 'furious — very angry'], wrong: 1, fix: 'omnipotent — all-powerful' }, 'omnipotent = all-powerful — এই নিয়ম।'),
        q('order', 2, 'syn.exam_method', { prompt: { bn: 'synonym প্রশ্নের ধাপগুলো ঠিক ক্রমে সাজাও।' }, answer: ['match the part of speech', 'cut the antonym', 'test in a sentence', 'check the word root'] }, 'পদ → antonym → বাক্য → শব্দমূল।'),
        q('translate', 2, 'syn.exam_method', { prompt: { bn: 'ঝড় আসন্ন।' }, accept: ['A storm is imminent.', 'The storm is imminent.', 'A storm is coming.', 'A storm is about to come.'] }, 'imminent — এই নিয়ম।'),
        q('translate', 3, 'syn.exam_method', { prompt: { bn: 'তিনি একজন দয়ালু রাজা ছিলেন।' }, accept: ['He was a benevolent king.', 'He was a kind king.', 'He was a kind-hearted king.'] }, 'benevolent = kind — এই নিয়ম।'),
      ],
    }),
  ],
};
