'use strict';

/**
 * L5-06 Phrasal Verbs. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: verb + particle and how the particle changes the meaning (look at / for / after / up); separable vs
 * inseparable phrasal verbs and where a pronoun goes (turn it off, look after her); three-word phrasal verbs; and
 * about sixty essential phrasal verbs grouped by theme — daily life, then work, study and people.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L5-06-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-06',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Phrasal verb: ক্রিয়া + ছোট শব্দ (particle) মিলে নতুন অর্থ; কোনগুলো ভাঙা যায় (turn it off) আর কোনগুলো যায় না (look after her); তিন শব্দের phrasal verb; আর প্রায় ষাটটা দরকারি phrasal verb — প্রতিদিনের জীবন, কাজ, পড়াশোনা আর সম্পর্ক।',
    en: 'Phrasal verbs: verb + particle, separable vs inseparable, and about sixty essential phrasal verbs by theme.',
  },
  prerequisites: ['L4-10', 'L5-05'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Verb + particle', bn: 'ক্রিয়া + particle — অর্থ বদলে যায়' },
      minutes: 12,
      concepts: ['phrasal.basics'],
      learn: '**Phrasal verb** = ক্রিয়া + একটা ছোট শব্দ (**particle** — up, down, on, off, in, out, after, for, over …), আর দুটো মিলে **একটা নতুন অর্থ**। **give** = দেওয়া, কিন্তু **give up** = ছেড়ে দেওয়া; **look** = তাকানো, **look after** = দেখাশোনা করা, **look for** = খোঁজা, **look up** = (অভিধানে) খোঁজা। একই ক্রিয়ায় particle বদলালে অর্থ পুরো বদলে যায়, তাই প্রতিটা phrasal verb আলাদা শব্দ হিসেবে শিখতে হয়।',
      why: 'কথ্য ইংরেজির প্রায় প্রতিটা বাক্যে phrasal verb থাকে — "Wake up!", "Hurry up!", "Switch off the fan." পরীক্ষায় phrasal verb-এর অর্থ, fill in the blanks আর error spotting — তিনভাবেই প্রশ্ন আসে। বাংলায় এমন গঠন নেই বলে বাঙালি শিক্ষার্থীরা প্রায়ই particle বাদ দেয় বা ভুল particle বসায়।',
      concept: `**একটা ক্রিয়া, অনেক particle**

| phrasal verb | অর্থ |
|---|---|
| look at | তাকানো |
| look for | খোঁজা |
| look after | দেখাশোনা করা |
| look up | (অভিধানে / তালিকায়) খোঁজা |
| look into | তদন্ত করা |
| look forward to | অপেক্ষায় থাকা (আনন্দে) |

| phrasal verb | অর্থ |
|---|---|
| give up | ছেড়ে দেওয়া |
| give in | হার মানা |
| give away | বিলিয়ে দেওয়া |
| give back | ফেরত দেওয়া |

**particle-এর সাধারণ ইঙ্গিত**
| particle | সাধারণ ইঙ্গিত | উদাহরণ |
|---|---|---|
| up | সম্পূর্ণ / বেড়ে যাওয়া | eat up, fill up, grow up |
| down | কমা / থামা | slow down, calm down, break down |
| off | বন্ধ / চলে যাওয়া | switch off, set off, take off |
| out | বাইরে / শেষ | go out, run out, find out |
| on | চালু / চলতে থাকা | switch on, go on, carry on |`,
      explain: `**particle-এর ইঙ্গিত একটা সূত্র, নিয়ম নয়:**
- **up** — eat **up** (পুরোটা খেয়ে ফেলা), use **up** (ফুরিয়ে ফেলা)।
- কিন্তু **make up** = বানিয়ে বলা / মিটমাট করা — "সম্পূর্ণ" নয়।
- তাই সূত্রটা আন্দাজে সাহায্য করে, তবু প্রতিটা আলাদা করে শিখতে হয়।

**একই phrasal verb, একাধিক অর্থ:**
| phrasal verb | অর্থ ১ | অর্থ ২ |
|---|---|---|
| take off | (জামা) খোলা | (বিমান) উড়ে যাওয়া |
| pick up | তুলে নেওয়া | কাউকে গাড়িতে নিয়ে আসা |
| make up | বানিয়ে বলা | ঝগড়া মিটিয়ে নেওয়া |
| put out | (আগুন) নেভানো | বাইরে রাখা |

**phrasal verb বনাম ক্রিয়া + preposition (L4-10):**
- **depend on** — on বাদ দিলে অর্থ থাকে না, তবে অর্থ "নির্ভর" থেকেই আসে।
- **give up** — up বাদ দিলে অর্থ পুরো বদলে যায় (দেওয়া ≠ ছেড়ে দেওয়া)।

**আনুষ্ঠানিক বিকল্প:** অনেক phrasal verb-এর এক শব্দের আনুষ্ঠানিক রূপ আছে — give up = **abandon / quit**, find out = **discover**, put off = **postpone**। সরকারি চিঠিতে আনুষ্ঠানিক রূপ ভালো।

phrasal verb শেখার সময় প্রতিটা ক্রিয়ার একটা "পরিবার" বানাও — look-এর পাশে look at, for, after, up, into লিখে প্রত্যেকটার একটা করে বাক্য। পরিবার ধরে শিখলে গুলিয়ে যাওয়ার সম্ভাবনা কমে।

**মনে রাখার উপায়:** "particle বদলালে অর্থ বদলায় — look for (খোঁজা), look after (দেখাশোনা)।"

**পরীক্ষার ফাঁদ:** "She is looking after her lost keys." → **She is looking for her lost keys.** (খোঁজা — look for)`,
      rules: [
        { formula: 'verb + particle = new meaning: give (দেওয়া) → give up (ছেড়ে দেওয়া)', note: 'পুরো phrasal verb একটা শব্দের মতো শেখো।' },
        { formula: 'up (complete) · down (less / stop) · off (stop / leave) · out (outside / finish) · on (continue)', note: 'particle-এর সাধারণ ইঙ্গিত।' },
      ],
      examples: [
        ex('সে ধূমপান ছেড়ে দিয়েছে।', 'He has given up smoking.', 'give up = ছেড়ে দেওয়া।'),
        ex('আমি চশমাটা খুঁজছি।', 'I am looking for my glasses.', 'look for = খোঁজা।'),
        ex('শব্দটা অভিধানে দেখে নাও।', 'Look up the word in the dictionary.', 'look up = অভিধানে খোঁজা।'),
        ex('বিমানটা ঠিক সময়ে উড়ল।', 'The plane took off on time.', 'take off = উড়ে যাওয়া।'),
        ex('দমকল আগুন নেভাল।', 'The firemen put out the fire.', 'put out = নেভানো।'),
        ex('গাড়ির গতি কমাও।', 'Slow down the car.', 'down — কমা।'),
      ],
      translate: [
        { bn: 'সে ধূমপান ছেড়ে দিয়েছে।', en: 'He has given up smoking.', literal: 'He has given smoking.', note: 'up বাদ দিলে অর্থ বদলায়।' },
        { bn: 'শব্দটা অভিধানে দেখে নাও।', en: 'Look up the word in the dictionary.', note: 'look up — মনে রাখো।' },
        { bn: 'দমকল আগুন নেভাল।', en: 'The firemen put out the fire.' },
        { bn: 'বিমানটা ঠিক সময়ে উড়ল।', en: 'The plane took off on time.' },
      ],
      rightWrong: [
        { wrong: 'She is looking after her lost keys.', right: 'She is looking for her lost keys.', why: 'খোঁজা — look for।' },
        { wrong: 'He gave smoking last year.', right: 'He gave up smoking last year.', why: 'ছেড়ে দেওয়া — give up।' },
        { wrong: 'The firemen put off the fire.', right: 'The firemen put out the fire.', why: 'আগুন নেভানো — put out।' },
      ],
      mistakes: [
        { title: 'particle বাদ দেওয়া', body: '**Wake me at six** — চলে, কিন্তু **wake me up** বেশি স্বাভাবিক; **give smoking** ✗ → **give up smoking।**' },
        { title: 'put off আর put out', body: '**put off** — পিছিয়ে দেওয়া; **put out** — আগুন নেভানো।' },
      ],
      realLife: 'সকালের কথা: **"Wake up! Get up and switch off the fan. Put on your uniform and hurry up — the bus will pick you up at seven."**',
      revision: [
        'phrasal verb — ক্রিয়া + particle = নতুন অর্থ।',
        'look at / for / after / up / into — অর্থ আলাদা।',
        'give up, give in, give away, give back — মনে রাখো।',
        'take off, pick up, make up — একাধিক অর্থ।',
      ],
      items: [
        q('mcq', 1, 'phrasal.basics', { prompt: { en: 'I am looking ___ my glasses. I cannot find them.', bn: '"খুঁজছি"' }, options: ['after', 'for', 'at'], answer: 1, whyWrong: ['after — দেখাশোনা।', null, 'at — তাকানো।'] }, 'look for — এই নিয়ম।'),
        q('mcq', 1, 'phrasal.basics', { prompt: { en: 'GIVE UP', bn: 'অর্থ বাছো।' }, options: ['to give a gift', 'to stop doing something', 'to lift something'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'আক্ষরিক।'] }, 'give up = ছেড়ে দেওয়া।'),
        q('mcq', 2, 'phrasal.basics', { prompt: { en: 'The firemen put ___ the fire quickly.', bn: '"আগুন নেভাল"' }, options: ['off', 'out', 'down'], answer: 1, whyWrong: ['off — পিছিয়ে দেওয়া।', null, 'down — নামিয়ে রাখা।'] }, 'put out — এই নিয়ম।'),
        q('mcq', 2, 'phrasal.basics', { prompt: { en: 'The plane TOOK OFF at 6 a.m.', bn: 'এখানে অর্থ বাছো।' }, options: ['removed', 'left the ground', 'was cancelled'], answer: 1, whyWrong: ['জামা খোলার অর্থ।', null, 'অর্থ নয়।'] }, 'take off = উড়ে যাওয়া।'),
        q('mcq', 3, 'phrasal.basics', { prompt: { en: 'The two friends quarrelled but soon MADE UP.', bn: 'এখানে অর্থ বাছো।' }, options: ['invented a story', 'became friends again', 'used make-up'], answer: 1, whyWrong: ['অন্য অর্থ।', null, 'আক্ষরিক।'] }, 'make up = মিটমাট।'),
        q('mcq', 3, 'phrasal.basics', { prompt: { bn: 'সরকারি চিঠিতে "find out"-এর আনুষ্ঠানিক রূপ কোনটা?' }, options: ['discover', 'postpone', 'abandon'], answer: 0, whyWrong: [null, 'put off — মনে রাখো।', 'give up — মনে রাখো।'] }, 'find out = discover — এই নিয়ম।'),
        q('fill', 1, 'phrasal.basics', { prompt: { en: 'Please look ___ the word in the dictionary.', bn: '"অভিধানে দেখে নাও"' }, accept: ['up'] }, 'look up — এই নিয়ম।'),
        q('fill', 2, 'phrasal.basics', { prompt: { en: 'You are driving too fast. Slow ___!', bn: '"গতি কমাও"' }, accept: ['down'] }, 'slow down — এই নিয়ম।'),
        q('error', 2, 'phrasal.basics', { prompt: TAP, segments: ['My grandfather', 'gave smoking', 'ten years ago.'], wrong: 1, fix: 'gave up smoking' }, 'give up — এই নিয়ম।'),
        q('error', 3, 'phrasal.basics', { prompt: TAP, segments: ['The firemen', 'put off the fire', 'within an hour.'], wrong: 1, fix: 'put out the fire' }, 'put out — এই নিয়ম।'),
        q('correct', 2, 'phrasal.basics', { prompt: { en: 'She is looking after her lost purse.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She is looking for her lost purse.'] }, 'look for — এই নিয়ম।'),
        q('translate', 2, 'phrasal.basics', { prompt: { bn: 'সে ধূমপান ছেড়ে দিয়েছে।' }, accept: ['He has given up smoking.', 'She has given up smoking.', 'He gave up smoking.', 'She gave up smoking.', 'He has quit smoking.', 'She has quit smoking.'] }, 'give up — এই নিয়ম।'),
        q('translate', 3, 'phrasal.basics', { prompt: { bn: 'বিমানটা ঠিক সময়ে উড়ল।' }, accept: ['The plane took off on time.', 'The aeroplane took off on time.', 'The flight took off on time.'] }, 'take off — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Separable and inseparable', bn: 'ভাঙা যায় আর ভাঙা যায় না' },
      minutes: 12,
      concepts: ['phrasal.separable'],
      learn: 'কিছু phrasal verb-এর মাঝখানে কর্ম বসানো যায় — **separable**: **turn off the light / turn the light off**। কর্ম **সর্বনাম** হলে মাঝখানেই বসাতে হবে: **turn it off** ✓, **turn off it** ✗। কিছু phrasal verb **inseparable** — ভাঙা যায় না: **look after the baby / look after her** ✓, **look her after** ✗। তিন শব্দের phrasal verb (**look forward to, put up with, run out of, get along with**) সবসময় inseparable।',
      why: 'error spotting-এ "Please switch off it", "I will pick up you at six" — এই ধরনের ভুল নিয়মিত আসে। কথাতেও সর্বনামের জায়গা ভুল হলে শুনতে অদ্ভুত লাগে। কোনটা ভাঙা যায় আর কোনটা যায় না, সেটা জানলে এই ভুল আর হয় না।',
      concept: `**Separable — কর্ম মাঝে বা পরে**

| বিশেষ্য কর্ম | সর্বনাম কর্ম |
|---|---|
| turn off the light / turn the light off | turn **it** off |
| put on your shoes / put your shoes on | put **them** on |
| pick up the children / pick the children up | pick **them** up |
| fill in the form / fill the form in | fill **it** in |
| give back the book / give the book back | give **it** back |
| wake up your brother / wake your brother up | wake **him** up |

**Inseparable — কর্ম সবসময় পরে**
| ✓ | ✗ |
|---|---|
| look after **her** | look her after |
| look for **it** | look it for |
| get on **the bus** | get the bus on |
| come across **an old photo** | come an old photo across |
| run into **him** (হঠাৎ দেখা) | run him into |

**তিন শব্দ — সবসময় inseparable**
| phrasal verb | অর্থ |
|---|---|
| look forward to | আগ্রহে অপেক্ষা |
| put up with | সহ্য করা |
| run out of | ফুরিয়ে যাওয়া |
| get along with | মিলেমিশে থাকা |
| catch up with | ধরে ফেলা |`,
      explain: `**সর্বনামের নিয়ম — সবচেয়ে বেশি আসে:**
separable phrasal verb-এ সর্বনাম (it, them, him, her, me, you, us) **মাঝখানে** বসবে:
- Switch **it** off. (Switch off it ✗)
- I will pick **you** up at six. (pick up you ✗)
- Please write **it** down. (write down it ✗)

**কীভাবে বুঝবে কোনটা separable?**
- সাধারণত **কর্ম নেয় এমন** phrasal verb, যেখানে particle-টা কর্মের অবস্থা বদলায় (light — off, shoes — on) — separable।
- particle যেখানে preposition-এর মতো কাজ করে (look **after** her, look **for** it) — inseparable।
- নিশ্চিত না হলে **কর্ম পরে** বসাও (turn off the light, look after the baby) — বিশেষ্য কর্মে দুটোই ঠিক হবে।

**কর্ম ছাড়া phrasal verb (intransitive):** wake up, get up, sit down, grow up, break down, set off — কোনো কর্ম নেই, ভাঙার প্রশ্নও নেই।
- My car **broke down**.

**look forward to + -ing (L4-07):**
- I look forward to **meeting** you. (to meet ✗)

পরীক্ষার হলে সর্বনাম দেখলেই সাবধান হও — phrasal verb-এর পরে সরাসরি it, them, him বসেছে কিনা দেখো। separable phrasal verb হলে সেটা ভুল, সর্বনামকে মাঝখানে আনতে হবে।

অভিধানে phrasal verb খুঁজলে সাধারণত দেখানো থাকে কর্মটা কোথায় বসবে — sth বা sb মাঝখানে থাকলে সেটা ভাঙা যায়, শেষে থাকলে যায় না। এই চিহ্নটা দেখার অভ্যাস করো।

**মনে রাখার উপায়:** "সর্বনাম স্যান্ডউইচ — turn IT off, pick HIM up; কিন্তু look after HER।"

**পরীক্ষার ফাঁদ:** "Please switch off it before leaving." → **Please switch it off before leaving.**`,
      rules: [
        { formula: 'separable + pronoun: turn it off, pick them up (not turn off it)', note: 'সর্বনাম মাঝখানে।' },
        { formula: 'inseparable: look after her, look for it · three-word: put up with, run out of', note: 'কর্ম সবসময় পরে।' },
      ],
      examples: [
        ex('আলোটা নিভিয়ে দাও।', 'Turn the light off. / Turn it off.', 'সর্বনাম মাঝখানে।'),
        ex('আমি ছটায় তোমাকে গাড়িতে তুলে নেব।', 'I will pick you up at six.', 'pick up you নয়।'),
        ex('ফর্মটা পূরণ করে জমা দাও।', 'Fill in the form and hand it in.', 'hand it in — মনে রাখো।'),
        ex('মা ছোট ভাইয়ের দেখাশোনা করেন।', 'Mother looks after my little brother.', 'inseparable — মনে রাখো।'),
        ex('আমাদের চিনি ফুরিয়ে গেছে।', 'We have run out of sugar.', 'তিন শব্দ।'),
        ex('আমি এই শব্দ আর সহ্য করতে পারছি না।', 'I cannot put up with this noise any more.', 'put up with — মনে রাখো।'),
      ],
      translate: [
        { bn: 'আমি ছটায় তোমাকে গাড়িতে তুলে নেব।', en: 'I will pick you up at six.', literal: 'I will pick up you at six.', note: 'সর্বনাম মাঝখানে।' },
        { bn: 'আমাদের চিনি ফুরিয়ে গেছে।', en: 'We have run out of sugar.', note: 'run out of — মনে রাখো।' },
        { bn: 'আলোটা নিভিয়ে দাও।', en: 'Turn the light off.' },
        { bn: 'আমি তোমার সঙ্গে দেখা করার অপেক্ষায় আছি।', en: 'I am looking forward to meeting you.' },
      ],
      rightWrong: [
        { wrong: 'Please switch off it.', right: 'Please switch it off.', why: 'সর্বনাম মাঝখানে।' },
        { wrong: 'Who will look the baby after?', right: 'Who will look after the baby?', why: 'look after — inseparable — মনে রাখো।' },
        { wrong: 'I look forward to meet you.', right: 'I look forward to meeting you.', why: 'to-র পরে -ing।' },
      ],
      mistakes: [
        { title: 'সর্বনাম শেষে', body: '**put on it, write down it, give back them** ✗ → **put it on, write it down, give them back।** — মনে রাখো।' },
        { title: 'inseparable ভাঙা', body: '**look her after, look it for** ✗ — কর্ম সবসময় পরে: **look after her।**' },
      ],
      realLife: 'বাড়িতে: **"Turn the TV off and put your books away. Fill in the school form and give it to me. Grandma will look after you while I am out. We have run out of milk, so I will pick some up."**',
      revision: [
        'separable: turn off / put on / pick up / fill in / give back — মনে রাখো।',
        'সর্বনাম হলে মাঝখানে: turn it off, pick him up।',
        'inseparable: look after, look for, come across, get on — মনে রাখো।',
        'তিন শব্দ: look forward to, put up with, run out of, get along with।',
      ],
      items: [
        q('mcq', 1, 'phrasal.separable', { prompt: { bn: 'কোনটা ঠিক?' }, options: ['Switch off it.', 'Switch it off.', 'Switch it of.'], answer: 1, whyWrong: ['সর্বনাম শেষে নয়।', null, 'off-এর বানান।'] }, 'সর্বনাম মাঝখানে।'),
        q('mcq', 1, 'phrasal.separable', { prompt: { bn: 'কোনটা ঠিক?' }, options: ['Who looks the children after?', 'Who looks after the children?', 'Who looks after of the children?'], answer: 1, whyWrong: ['inseparable — মনে রাখো।', null, 'of বাড়তি।'] }, 'look after — এই নিয়ম।'),
        q('mcq', 2, 'phrasal.separable', { prompt: { bn: 'কোনটা ঠিক?' }, options: ['I will pick up you at the station.', 'I will pick you up at the station.', 'I will up pick you at the station.'], answer: 1, whyWrong: ['সর্বনাম শেষে নয়।', null, 'ভুল ক্রম।'] }, 'pick you up — এই নিয়ম।'),
        q('mcq', 2, 'phrasal.separable', { prompt: { en: 'We have run ___ rice. Please buy some.', bn: '"ফুরিয়ে গেছে"' }, options: ['out', 'out of', 'off'], answer: 1, whyWrong: ['of লাগবে।', null, 'অর্থ নয়।'] }, 'run out of — এই নিয়ম।'),
        q('mcq', 3, 'phrasal.separable', { prompt: { en: 'I am looking forward to ___ you.', bn: 'to-র পরের রূপ।' }, options: ['meet', 'meeting', 'met'], answer: 1, whyWrong: ['to এখানে preposition।', null, 'ভুল রূপ।'] }, 'look forward to + -ing — এই নিয়ম।'),
        q('mcq', 3, 'phrasal.separable', { prompt: { bn: 'কোনটা ঠিক?' }, options: ['Write down it.', 'Write it down.', 'Write it downs.'], answer: 1, whyWrong: ['সর্বনাম শেষে নয়।', null, 'ভুল।'] }, 'write it down — এই নিয়ম।'),
        q('fill', 1, 'phrasal.separable', { prompt: { en: 'The shoes are new. Put ___ on.', bn: 'ঠিক সর্বনাম লেখো।' }, accept: ['them'] }, 'put them on — এই নিয়ম।'),
        q('fill', 2, 'phrasal.separable', { prompt: { en: 'I cannot put up ___ his rude behaviour.', bn: '"সহ্য করা"' }, accept: ['with'] }, 'put up with — এই নিয়ম।'),
        q('error', 2, 'phrasal.separable', { prompt: TAP, segments: ['After reading the letter,', 'please give back it', 'to the clerk.'], wrong: 1, fix: 'please give it back' }, 'give it back — এই নিয়ম।'),
        q('error', 3, 'phrasal.separable', { prompt: TAP, segments: ['The nurse', 'looked the old man after', 'with great care.'], wrong: 1, fix: 'looked after the old man' }, 'look after — inseparable — এই নিয়ম।'),
        q('correct', 2, 'phrasal.separable', { prompt: { en: 'I will wake up you at five.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I will wake you up at five.'] }, 'wake you up — এই নিয়ম।'),
        q('translate', 2, 'phrasal.separable', { prompt: { bn: 'আমাদের চিনি ফুরিয়ে গেছে।' }, accept: ['We have run out of sugar.', 'We ran out of sugar.', 'We are out of sugar.'] }, 'run out of — এই নিয়ম।'),
        q('translate', 3, 'phrasal.separable', { prompt: { bn: 'আমি ছটায় তোমাকে গাড়িতে তুলে নেব।' }, accept: ['I will pick you up at six.', 'I will pick you up at 6.', 'I will pick you up at six o\'clock.'] }, 'pick you up — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Phrasal verbs for daily life', bn: 'প্রতিদিনের জীবনের phrasal verb' },
      minutes: 14,
      concepts: ['phrasal.daily'],
      learn: 'সকাল থেকে রাত — প্রতিদিনের কাজে এই phrasal verb-গুলো লাগে: **wake up, get up, get ready, put on / take off** (জামা), **turn on / off, switch on / off, hurry up, set off** (রওনা দেওয়া), **get on / off** (বাস, ট্রেন), **drop off** (নামিয়ে দেওয়া), **pick up, eat out** (বাইরে খাওয়া), **clean up, throw away** (ফেলে দেওয়া), **put away** (গুছিয়ে রাখা), **go out, come back, stay up** (রাত জাগা), **lie down, calm down, cheer up, break down** (খারাপ হয়ে যাওয়া), **run out of, try on** (পরে দেখা)।',
      why: 'কথ্য ইংরেজির প্রাণ হলো এই phrasal verb-গুলো। স্পোকেন ইংরেজি, চিঠি আর গল্প লেখায় এগুলো ছাড়া স্বাভাবিক ইংরেজি বলা যায় না। পরীক্ষায় fill in the blanks-এ particle বাছাই আর অর্থ জিজ্ঞেস করা — দুটোই নিয়মিত আসে।',
      concept: `**সকাল আর বাড়ি**
| phrasal verb | অর্থ |
|---|---|
| wake up | ঘুম ভাঙা |
| get up | বিছানা ছেড়ে ওঠা |
| put on / take off | (জামা) পরা / খোলা |
| try on | (দোকানে) পরে দেখা |
| clean up | পরিষ্কার করা |
| throw away | ফেলে দেওয়া |
| put away | গুছিয়ে রাখা |
| stay up | রাত জাগা |
| lie down | শুয়ে পড়া |

**বাইরে যাওয়া**
| phrasal verb | অর্থ |
|---|---|
| set off | রওনা দেওয়া |
| get on / get off | (বাস / ট্রেনে) ওঠা / নামা |
| drop off | (কাউকে) নামিয়ে দেওয়া |
| pick up | (কাউকে) তুলে নেওয়া |
| go out | বাইরে যাওয়া |
| come back | ফিরে আসা |
| eat out | হোটেলে / বাইরে খাওয়া |
| hurry up | তাড়াতাড়ি করা |

**অবস্থা আর অনুভূতি**
| phrasal verb | অর্থ |
|---|---|
| calm down | শান্ত হওয়া |
| cheer up | মন ভালো করা |
| break down | (যন্ত্র) বিকল হওয়া / (মানুষ) ভেঙে পড়া |
| run out of | ফুরিয়ে যাওয়া |`,
      explain: `**wake up বনাম get up:**
- I **woke up** at six (ঘুম ভাঙল), but I **got up** at seven (বিছানা ছাড়লাম)।

**put on বনাম wear:**
- **put on** — পরার কাজটা: **Put on** your jacket. (এখন পরো)
- **wear** — পরে থাকা অবস্থা: She is **wearing** a red saree.

**take off — দুই অর্থ:**
- **Take off** your shoes. (খোলা)
- The plane **took off**. (উড়ল)

**break down — দুই অর্থ:**
- Our bus **broke down** on the way. (বিকল হল)
- She **broke down** when she heard the news. (কান্নায় ভেঙে পড়ল)

**throw away বনাম put away:**
- **throw away** — ফেলে দেওয়া (আবর্জনা)।
- **put away** — জায়গামতো রেখে দেওয়া।

**বাংলা থেকে আক্ষরিক ভুল:**
| বাংলা ভাবনা | ✗ | ✓ |
|---|---|---|
| জামা খোলো | open your shirt | take off your shirt |
| আলো জ্বালাও | burn the light | switch on the light |
| বাস থেকে নামো | get down from the bus | get off the bus |

নিজের দিনটা মনে মনে phrasal verb দিয়ে বর্ণনা করো — I woke up, got up, put on my uniform, set off for school, got on the bus। প্রতিদিন এই ছোট অনুশীলনে এক সপ্তাহেই এগুলো মুখে চলে আসবে।

**মনে রাখার উপায়:** "ঘুম ভাঙে — wake up; বিছানা ছাড়ি — get up; জামা — put on / take off; বাস — get on / off।"

**পরীক্ষার ফাঁদ:** "Open your shoes before entering." → **Take off your shoes before entering.**`,
      rules: [
        { formula: 'wake up (open eyes) · get up (leave bed) · put on (act) · wear (state)', note: 'কাছাকাছি phrasal verb-এর পার্থক্য।' },
        { formula: 'take off · break down · pick up — more than one meaning', note: 'প্রসঙ্গ দেখে অর্থ।' },
      ],
      examples: [
        ex('আমি ছটায় উঠি।', 'I get up at six.', 'বিছানা ছাড়া।'),
        ex('ঘরে ঢোকার আগে জুতো খোলো।', 'Take off your shoes before entering.', 'open নয়।'),
        ex('আমরা সকাল সাতটায় রওনা দিলাম।', 'We set off at seven in the morning.', 'set off — মনে রাখো।'),
        ex('পথে আমাদের বাস খারাপ হয়ে গেল।', 'Our bus broke down on the way.', 'break down — মনে রাখো।'),
        ex('শান্ত হও, সব ঠিক হয়ে যাবে।', 'Calm down, everything will be fine.', 'calm down — মনে রাখো।'),
        ex('পুরোনো কাগজগুলো ফেলে দাও।', 'Throw away the old papers.', 'throw away — মনে রাখো।'),
      ],
      translate: [
        { bn: 'ঘরে ঢোকার আগে জুতো খোলো।', en: 'Take off your shoes before entering.', literal: 'Open your shoes before entering.', note: 'take off — মনে রাখো।' },
        { bn: 'পথে আমাদের বাস খারাপ হয়ে গেল।', en: 'Our bus broke down on the way.', note: 'break down — মনে রাখো।' },
        { bn: 'আমরা সকাল সাতটায় রওনা দিলাম।', en: 'We set off at seven in the morning.' },
        { bn: 'শান্ত হও।', en: 'Calm down.' },
      ],
      rightWrong: [
        { wrong: 'Open your shoes here.', right: 'Take off your shoes here.', why: 'জুতো খোলা — take off।' },
        { wrong: 'She is putting on a blue saree today.', right: 'She is wearing a blue saree today.', why: 'পরে থাকা — wear।' },
        { wrong: 'Please burn the light.', right: 'Please switch on the light.', why: 'switch on — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'put on আর wear', body: '**put on** — পরার কাজ; **wear** — পরে থাকা। She **wears** glasses.' },
        { title: 'stay up আর wake up', body: '**stay up** — রাত জেগে থাকা; **wake up** — ঘুম ভাঙা।' },
      ],
      realLife: 'দিনলিপি: **"I woke up at five and got up at half past five. I put on my uniform and set off for school. On the way, the bus broke down, so I got off and walked. In the evening, I cleaned up my room and put my books away."**',
      revision: [
        'wake up, get up, put on, take off, try on, stay up, lie down — মনে রাখো।',
        'set off, get on / off, drop off, pick up, go out, come back, eat out — মনে রাখো।',
        'clean up, throw away, put away, run out of — মনে রাখো।',
        'calm down, cheer up, break down, hurry up — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'phrasal.daily', { prompt: { en: '___ your shoes before you enter the temple.', bn: '"জুতো খোলো"' }, options: ['Open', 'Take off', 'Put off'], answer: 1, whyWrong: ['open নয়।', null, 'put off — পিছিয়ে দেওয়া।'] }, 'take off — এই নিয়ম।'),
        q('mcq', 1, 'phrasal.daily', { prompt: { en: 'We ___ at 6 a.m. to catch the train.', bn: '"রওনা দিলাম"' }, options: ['set off', 'set up', 'set down'], answer: 0, whyWrong: [null, 'set up — প্রতিষ্ঠা।', 'set down — নামিয়ে রাখা।'] }, 'set off — এই নিয়ম।'),
        q('mcq', 2, 'phrasal.daily', { prompt: { en: 'Our car ___ on the highway.', bn: '"বিকল হল"' }, options: ['broke up', 'broke down', 'broke out'], answer: 1, whyWrong: ['break up — সম্পর্ক ভাঙা।', null, 'break out — যুদ্ধ / আগুন শুরু।'] }, 'break down — এই নিয়ম।'),
        q('mcq', 2, 'phrasal.daily', { prompt: { en: 'She always ___ glasses.', bn: '"পরে থাকে"' }, options: ['puts on', 'wears', 'takes on'], answer: 1, whyWrong: ['কাজ নয়, অবস্থা।', null, 'অর্থ নয়।'] }, 'wear — এই নিয়ম।'),
        q('mcq', 3, 'phrasal.daily', { prompt: { en: 'I ___ till 2 a.m. to finish my project.', bn: '"রাত জেগেছিলাম"' }, options: ['woke up', 'stayed up', 'got up'], answer: 1, whyWrong: ['ঘুম ভাঙা।', null, 'বিছানা ছাড়া।'] }, 'stay up — এই নিয়ম।'),
        q('mcq', 3, 'phrasal.daily', { prompt: { en: 'Can I ___ this shirt before buying it?', bn: '"পরে দেখা"' }, options: ['try on', 'try out', 'put off'], answer: 0, whyWrong: [null, 'try out — যন্ত্র পরীক্ষা।', 'put off — পিছিয়ে দেওয়া।'] }, 'try on — এই নিয়ম।'),
        q('fill', 1, 'phrasal.daily', { prompt: { en: 'Please switch ___ the light. It is dark.', bn: '"আলো জ্বালাও"' }, accept: ['on'] }, 'switch on — এই নিয়ম।'),
        q('fill', 2, 'phrasal.daily', { prompt: { en: 'Don\'t cry. Calm ___.', bn: '"শান্ত হও"' }, accept: ['down'] }, 'calm down — এই নিয়ম।'),
        q('error', 2, 'phrasal.daily', { prompt: TAP, segments: ['Before entering the room,', 'please open your shoes', 'at the door.'], wrong: 1, fix: 'please take off your shoes' }, 'take off — এই নিয়ম।'),
        q('error', 3, 'phrasal.daily', { prompt: TAP, segments: ['Every day', 'the bride is putting on', 'a red saree in the photos.'], wrong: 1, fix: 'the bride is wearing' }, 'পরে থাকা — wear।'),
        q('correct', 2, 'phrasal.daily', { prompt: { en: 'Please burn the light.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Please switch on the light.', 'Please turn on the light.', 'Please switch the light on.', 'Please turn the light on.'] }, 'switch on — এই নিয়ম।'),
        q('translate', 2, 'phrasal.daily', { prompt: { bn: 'আমরা সকাল সাতটায় রওনা দিলাম।' }, accept: ['We set off at seven in the morning.', 'We set off at 7 a.m.', 'We set out at seven in the morning.', 'We left at seven in the morning.', 'We started at seven in the morning.'] }, 'set off — এই নিয়ম।'),
        q('translate', 3, 'phrasal.daily', { prompt: { bn: 'পথে আমাদের বাস খারাপ হয়ে গেল।' }, accept: ['Our bus broke down on the way.', 'The bus broke down on the way.', 'On the way, our bus broke down.'] }, 'break down — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Phrasal verbs for work, study and people', bn: 'কাজ, পড়াশোনা আর সম্পর্কের phrasal verb' },
      minutes: 14,
      concepts: ['phrasal.work_people'],
      learn: 'কাজ আর পড়াশোনা: **fill in** (ফর্ম পূরণ), **hand in** (জমা দেওয়া), **carry out** (পালন / সম্পন্ন করা), **put off** (পিছিয়ে দেওয়া), **call off** (বাতিল করা), **set up** (প্রতিষ্ঠা করা), **take over** (দায়িত্ব নেওয়া), **go through** (খুঁটিয়ে দেখা), **find out** (খুঁজে বের করা), **figure out** (বুঝে ফেলা), **catch up with** (পিছিয়ে পড়ার পর ধরে ফেলা), **drop out** (মাঝপথে ছেড়ে দেওয়া), **turn down** (প্রত্যাখ্যান)। সম্পর্ক: **get along with, look up to** (শ্রদ্ধা করা), **look down on** (তুচ্ছ করা), **bring up** (লালনপালন), **take after** (চেহারা / স্বভাবে মিল), **fall out with** (ঝগড়া হওয়া), **let down** (হতাশ করা), **turn up** (হাজির হওয়া)।',
      why: 'অফিস, পরীক্ষা আর আবেদনের নোটিসে এই phrasal verb-গুলো প্রতিদিন আসে: "Fill in the form", "The exam has been put off", "The meeting was called off"। চাকরির পরীক্ষায় এদের অর্থ নিয়ে সরাসরি প্রশ্ন আসে, আর put off / call off / put out জাতীয় কাছাকাছি জোড়া খুব প্রিয় ফাঁদ।',
      concept: `**কাজ আর পড়াশোনা**
| phrasal verb | অর্থ | আনুষ্ঠানিক রূপ |
|---|---|---|
| fill in | পূরণ করা | complete |
| hand in | জমা দেওয়া | submit |
| carry out | সম্পন্ন করা | perform / execute |
| put off | পিছিয়ে দেওয়া | postpone |
| call off | বাতিল করা | cancel |
| set up | প্রতিষ্ঠা করা | establish |
| take over | দায়িত্ব নেওয়া | assume control |
| go through | খুঁটিয়ে দেখা | examine |
| find out | জানতে পারা | discover |
| turn down | প্রত্যাখ্যান | reject / refuse |
| drop out | মাঝপথে ছেড়ে দেওয়া | discontinue |
| catch up with | পিছিয়ে পড়ে ধরে ফেলা | — |

**মানুষ আর সম্পর্ক**
| phrasal verb | অর্থ |
|---|---|
| get along with | মিলেমিশে থাকা |
| look up to | শ্রদ্ধা করা |
| look down on | তুচ্ছ করা |
| bring up | লালনপালন করা |
| take after | (বাবা-মায়ের) মতো হওয়া |
| fall out with | ঝগড়া হয়ে সম্পর্ক খারাপ |
| let down | হতাশ করা |
| turn up | হাজির হওয়া |
| come across | হঠাৎ পেয়ে যাওয়া / দেখা হওয়া |`,
      explain: `**put off, call off, put out — ফাঁদ:**
| phrasal verb | অর্থ | উদাহরণ |
|---|---|---|
| put off | পিছিয়ে দেওয়া | The exam was **put off** till May. |
| call off | পুরো বাতিল | The strike was **called off**. |
| put out | নেভানো | **Put out** the candle. |

**look up to বনাম look down on:**
- Students **look up to** a good teacher. (ওপরে তাকানো — শ্রদ্ধা)
- Never **look down on** the poor. (নিচে তাকানো — তুচ্ছ)

**bring up বনাম grow up:**
- My grandmother **brought me up**. (লালনপালন করলেন — কর্ম লাগে)
- I **grew up** in a village. (বড় হয়েছি — কর্ম নেই)

**take after — মিল, এটা inseparable:**
- She **takes after** her mother. (মায়ের মতো)

**turn down — দুই অর্থ:**
- He **turned down** the job offer. (প্রত্যাখ্যান)
- **Turn down** the volume. (কমানো)

**কথ্য বনাম আনুষ্ঠানিক:**
- বন্ধুকে: "The match was **called off** because of rain."
- নোটিসে: "The match has been **cancelled** due to rain."

নোটিস আর খবরের শিরোনামে phrasal verb খুঁজে দেখো — "Strike called off", "Exam put off", "Probe to be carried out"। শিরোনামে ছোট শব্দ চাই বলে সাংবাদিকরা phrasal verb খুব ব্যবহার করেন, আর এগুলো পড়লে অর্থও মনে থাকে।

**মনে রাখার উপায়:** "put off — পিছিয়ে, call off — বাতিল, put out — নেভানো; look up to — শ্রদ্ধা, look down on — তুচ্ছ।"

**পরীক্ষার ফাঁদ:** "The meeting was put off" = **পিছিয়ে দেওয়া হল** — বাতিল নয় (বাতিল = called off)।`,
      rules: [
        { formula: 'put off (postpone) · call off (cancel) · turn down (reject) · hand in (submit)', note: 'নোটিসের চেনা phrasal verb।' },
        { formula: 'look up to (respect) · look down on (despise) · bring up (raise) · take after (resemble)', note: 'সম্পর্কের phrasal verb।' },
      ],
      examples: [
        ex('ফর্মটা পূরণ করে সোমবারের মধ্যে জমা দাও।', 'Fill in the form and hand it in by Monday.', 'fill in, hand in — মনে রাখো।'),
        ex('বৃষ্টির জন্য খেলা বাতিল হল।', 'The match was called off because of rain.', 'call off = বাতিল।'),
        ex('পরীক্ষা মে মাস পর্যন্ত পিছিয়ে গেল।', 'The exam was put off till May.', 'put off = পিছিয়ে দেওয়া।'),
        ex('সে চাকরির প্রস্তাবটা ফিরিয়ে দিল।', 'He turned down the job offer.', 'turn down = প্রত্যাখ্যান।'),
        ex('ছাত্ররা ভালো শিক্ষককে শ্রদ্ধা করে।', 'Students look up to a good teacher.', 'look up to — মনে রাখো।'),
        ex('সে একেবারে মায়ের মতো হয়েছে।', 'She takes after her mother.', 'take after — মনে রাখো।'),
      ],
      translate: [
        { bn: 'বৃষ্টির জন্য খেলা বাতিল হল।', en: 'The match was called off because of rain.', literal: 'The match was put off because of rain.', note: 'বাতিল — call off; put off = পিছিয়ে দেওয়া।' },
        { bn: 'সে একেবারে মায়ের মতো হয়েছে।', en: 'She takes after her mother.', note: 'take after — মনে রাখো।' },
        { bn: 'আমার দিদিমা আমাকে মানুষ করেছেন।', en: 'My grandmother brought me up.' },
        { bn: 'সে চাকরির প্রস্তাবটা ফিরিয়ে দিল।', en: 'He turned down the job offer.' },
      ],
      rightWrong: [
        { wrong: 'My grandmother grew me up.', right: 'My grandmother brought me up.', why: 'লালনপালন — bring up।' },
        { wrong: 'Never look up to the poor.', right: 'Never look down on the poor.', why: 'তুচ্ছ করা — look down on।' },
        { wrong: 'Please hand up your answer scripts.', right: 'Please hand in your answer scripts.', why: 'জমা দেওয়া — hand in।' },
      ],
      mistakes: [
        { title: 'put off = বাতিল ভাবা', body: '**put off** — পিছিয়ে দেওয়া (পরে হবে); **call off** — বাতিল (হবে না)।' },
        { title: 'grow up-এর পরে কর্ম', body: '**grow me up** ✗ — grow up কর্ম নেয় না; **bring me up** লেখো।' },
      ],
      realLife: 'নোটিস আর কথা: **Notice:** "The Annual Sports, put off due to rain, will be held on 5 February. Students must hand in their forms by 30 January." **Friend:** "Did you find out the new date? I hope it won\'t be called off again."',
      revision: [
        'fill in, hand in, carry out, set up, take over, go through, find out — মনে রাখো।',
        'put off — পিছিয়ে; call off — বাতিল; turn down — প্রত্যাখ্যান।',
        'look up to — শ্রদ্ধা; look down on — তুচ্ছ; take after — মতো হওয়া।',
        'bring up (কর্মসহ) বনাম grow up (কর্ম ছাড়া); get along with, fall out with, let down।',
      ],
      items: [
        q('mcq', 1, 'phrasal.work_people', { prompt: { en: 'Please ___ this form in capital letters.', bn: '"পূরণ করো"' }, options: ['fill in', 'fill up of', 'fill on'], answer: 0, whyWrong: [null, 'ভুল গঠন।', 'ভুল particle।'] }, 'fill in — এই নিয়ম।'),
        q('mcq', 1, 'phrasal.work_people', { prompt: { en: 'The match was ___ because of heavy rain. It will not be played.', bn: '"বাতিল"' }, options: ['put off', 'called off', 'put out'], answer: 1, whyWrong: ['put off — পিছিয়ে।', null, 'put out — নেভানো।'] }, 'call off — এই নিয়ম।'),
        q('mcq', 2, 'phrasal.work_people', { prompt: { en: 'Students ___ a good teacher.', bn: '"শ্রদ্ধা করে"' }, options: ['look down on', 'look up to', 'look into'], answer: 1, whyWrong: ['তুচ্ছ করা।', null, 'তদন্ত।'] }, 'look up to — এই নিয়ম।'),
        q('mcq', 2, 'phrasal.work_people', { prompt: { en: 'She ___ her father; she has the same smile.', bn: '"বাবার মতো"' }, options: ['takes after', 'takes over', 'looks after'], answer: 0, whyWrong: [null, 'দায়িত্ব নেওয়া।', 'দেখাশোনা।'] }, 'take after — এই নিয়ম।'),
        q('mcq', 3, 'phrasal.work_people', { prompt: { en: 'He was offered the job, but he ___ it ___.', bn: '"প্রত্যাখ্যান করল"' }, options: ['turned … up', 'turned … down', 'turned … over'], answer: 1, whyWrong: ['turn up — হাজির হওয়া।', null, 'turn over — উল্টানো।'] }, 'turn down — এই নিয়ম।'),
        q('mcq', 3, 'phrasal.work_people', { prompt: { en: 'After his illness, he worked hard to ___ the rest of the class.', bn: '"ধরে ফেলা"' }, options: ['catch up with', 'come up with', 'put up with'], answer: 0, whyWrong: [null, 'নতুন ভাবনা আনা।', 'সহ্য করা।'] }, 'catch up with — এই নিয়ম।'),
        q('fill', 1, 'phrasal.work_people', { prompt: { en: 'Hand ___ your answer scripts when the bell rings.', bn: '"জমা দাও"' }, accept: ['in'] }, 'hand in — এই নিয়ম।'),
        q('fill', 2, 'phrasal.work_people', { prompt: { en: 'My grandparents brought me ___ in a small village.', bn: '"মানুষ করেছেন"' }, accept: ['up'] }, 'bring up — এই নিয়ম।'),
        q('error', 2, 'phrasal.work_people', { prompt: TAP, segments: ['My aunt', 'grew me up', 'after my parents died.'], wrong: 1, fix: 'brought me up' }, 'bring up — এই নিয়ম।'),
        q('error', 3, 'phrasal.work_people', { prompt: TAP, segments: ['Rich people', 'should never look up to', 'those who are poor.'], wrong: 1, fix: 'should never look down on' }, 'তুচ্ছ করা — look down on।'),
        q('correct', 2, 'phrasal.work_people', { prompt: { en: 'Please hand up your forms to the clerk.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Please hand in your forms to the clerk.', 'Please submit your forms to the clerk.'] }, 'hand in — এই নিয়ম।'),
        q('translate', 2, 'phrasal.work_people', { prompt: { bn: 'সে একেবারে মায়ের মতো হয়েছে।' }, accept: ['She takes after her mother.', 'He takes after his mother.', 'She really takes after her mother.', 'She is just like her mother.'] }, 'take after — এই নিয়ম।'),
        q('translate', 3, 'phrasal.work_people', { prompt: { bn: 'বৃষ্টির জন্য খেলা বাতিল হল।' }, accept: ['The match was called off because of rain.', 'The match was called off due to rain.', 'The game was called off because of rain.', 'The match was cancelled because of rain.', 'The match was cancelled due to rain.'] }, 'call off — এই নিয়ম।'),
      ],
    }),
  ],
};
