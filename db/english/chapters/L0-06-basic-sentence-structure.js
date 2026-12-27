'use strict';

/**
 * L0-06 Basic Sentence Structure. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: what makes a sentence (capital letter, full stop, question mark), Subject + am/is/are + word (the Bengali
 * "Rina shikkhok" with no verb), and where place and time go (after the verb/object: place before time).
 * SVO itself → L0-05.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L0-06-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L0-06',
  level: 0,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'একটা পূর্ণ ইংরেজি বাক্য কীভাবে শুরু আর শেষ হয়, ক্রিয়া ছাড়া বাংলা বাক্য ("রিনা শিক্ষক") ইংরেজিতে am/is/are দিয়ে লেখা, আর স্থান ও সময়ের শব্দ বাক্যে কোথায় বসে।',
    en: 'How a sentence starts and ends, Subject + am/is/are + word, and where place and time words go.',
  },
  prerequisites: ['L0-05'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Capital letter and full stop', bn: 'বড় হাতের অক্ষর আর full stop (.)' },
      minutes: 10,
      concepts: ['sentence.capital_full_stop'],
      learn: 'ইংরেজি বাক্য **বড় হাতের অক্ষর দিয়ে শুরু** হয় আর **full stop (.)**, **প্রশ্নচিহ্ন (?)** বা **বিস্ময়চিহ্ন (!)** দিয়ে শেষ হয়। এই পাঠে শিখব কোন বাক্যের শেষে কোন চিহ্ন বসে, আর দুটো বাক্য কেন একটা কমা দিয়ে জোড়া যায় না।',
      why: 'বাংলায় বাক্য শেষ হয় দাঁড়ি (।) দিয়ে — ইংরেজি লেখায় ভুল করে দাঁড়ি বসানো, বা বাক্য ছোট হাতে শুরু করা খুব সাধারণ ভুল। পরীক্ষার খাতায় চিঠি, রচনা, অনুচ্ছেদে প্রতিটা বাক্যে এই ভুল হলে নম্বর কাটে।',
      concept: `বাংলায়: "আমি স্কুলে যাই**।**" — শেষে দাঁড়ি।
ইংরেজিতে: "**I** go to school**.**" — শুরুতে বড় হাতের অক্ষর, শেষে ছোট্ট বিন্দু (full stop)।

প্রশ্ন হলে শেষে **?** — দুই ভাষাতেই এক। আবেগ বা বিস্ময়ে **!** — এটাও এক।`,
      explain: `**বাক্যের তিনটে নিয়ম:**

1. **শুরু বড় হাতের অক্ষরে:** **T**he sun is hot.
2. **শেষে ঠিক চিহ্ন:**

| বাক্যের ধরন | শেষে | উদাহরণ |
|---|---|---|
| সাধারণ কথা | **.** (full stop) | I live in Howrah**.** |
| অনুরোধ / আদেশ | **.** | Please sit down**.** |
| প্রশ্ন | **?** | Where do you live**?** |
| বিস্ময় / আবেগ | **!** | What a lovely day**!** |

3. **দুটো পূর্ণ বাক্য কমা দিয়ে জোড়া যায় না:**
   - ✗ I am tired, I want to sleep.
   - ✓ I am tired. I want to sleep. (দুটো আলাদা বাক্য, মাঝে full stop)
   - ✓ I am tired, **so** I want to sleep. (conjunction দিয়ে জোড়া)

**মনে রাখো:** ইংরেজিতে দাঁড়ি (।) নেই — সবসময় ছোট বিন্দু (.)। আর full stop-এর পরে নতুন বাক্য আবার বড় হাতের অক্ষরে শুরু। টাইপ করার সময় full stop-এর পরে একটা ফাঁকা জায়গা (space) দিয়ে তারপর পরের বাক্য লেখো।`,
      rules: [
        { formula: 'Capital … . / ? / !', note: 'বাক্য বড় হাতের অক্ষরে শুরু, শেষে full stop, প্রশ্নচিহ্ন বা বিস্ময়চিহ্ন।' },
        { formula: 'Two sentences: full stop, or comma + and/but/so', note: 'দুটো পূর্ণ বাক্য শুধু কমা দিয়ে জোড়া যায় না।' },
      ],
      examples: [
        ex('সূর্য পূর্ব দিকে ওঠে।', 'The sun rises in the east.', 'শুরু বড় হাতে, শেষে full stop।'),
        ex('তুমি কোথায় থাকো?', 'Where do you live?', 'প্রশ্ন — শেষে প্রশ্নচিহ্ন।'),
        ex('কী সুন্দর দিন!', 'What a lovely day!', 'বিস্ময় — শেষে বিস্ময়চিহ্ন।'),
        ex('দয়া করে বসুন।', 'Please sit down.', 'অনুরোধ — শেষে full stop।'),
        ex('আমি ক্লান্ত। আমি ঘুমোতে চাই।', 'I am tired. I want to sleep.', 'দুটো আলাদা বাক্য।'),
        ex('আমি ক্লান্ত, তাই ঘুমোতে চাই।', 'I am tired, so I want to sleep.', 'so দিয়ে দুটো অংশ জোড়া।'),
      ],
      translate: [
        { bn: 'তোমার নাম কী?', en: 'What is your name?', note: 'প্রশ্ন — শেষে প্রশ্নচিহ্ন।' },
        { bn: 'আমার নাম রিয়া।', en: 'My name is Riya.' },
        { bn: 'দরজাটা বন্ধ করো।', en: 'Close the door.', note: 'আদেশ — শেষে full stop।' },
        { bn: 'বাহ্‌, কী সুন্দর ছবি!', en: 'Wow, what a beautiful picture!' },
      ],
      rightWrong: [
        { wrong: 'the sun is hot.', right: 'The sun is hot.', why: 'বাক্য বড় হাতের অক্ষরে শুরু হয়।' },
        { wrong: 'Where do you live.', right: 'Where do you live?', why: 'প্রশ্নের শেষে প্রশ্নচিহ্ন।' },
        { wrong: 'I am tired, I want to sleep.', right: 'I am tired, so I want to sleep.', why: 'দুটো পূর্ণ বাক্য শুধু কমা দিয়ে জোড়া যায় না — so বসাও বা full stop দাও।' },
      ],
      mistakes: [
        { title: 'ইংরেজি বাক্যে দাঁড়ি (।) বসানো', body: 'বাংলার অভ্যাসে **I go to school।** লেখা হয়। ইংরেজিতে দাঁড়ি নেই: **I go to school.**' },
        { title: 'কমা দিয়ে বাক্যের পর বাক্য জোড়া', body: '**I woke up, I brushed, I went out** — ভুল। হয় আলাদা বাক্য, নয় and দিয়ে: **I woke up, brushed and went out.**' },
      ],
      realLife: 'অফিসে ছুটির দরখাস্ত লিখছ: **"I am unwell. I cannot come to the office today. Please grant me leave."** — প্রতিটা বাক্য বড় হাতে শুরু, full stop-এ শেষ। ছোট্ট এই যত্নে লেখাটা পরিষ্কার আর পেশাদার দেখায়।',
      revision: [
        'বাক্য বড় হাতের অক্ষরে শুরু, শেষে . বা ? বা !',
        'ইংরেজিতে দাঁড়ি (।) নেই — full stop (.)।',
        'প্রশ্নের শেষে ?, বিস্ময়ে !, বাকি সব (আদেশ, অনুরোধও) .',
        'দুটো পূর্ণ বাক্য শুধু কমা দিয়ে জোড়া যায় না।',
      ],
      items: [
        q('mcq', 1, 'sentence.capital_full_stop', { prompt: { bn: 'কোনটি ঠিকভাবে লেখা বাক্য?' }, options: ['the dog is barking.', 'The dog is barking.', 'The dog is barking'], answer: 1, whyWrong: ['বাক্য বড় হাতের অক্ষরে শুরু হবে।', null, 'শেষে full stop নেই।'] }, 'বাক্যের প্রথম অক্ষর বড় হাতের (**The**), আর সাধারণ কথার শেষে full stop (.) লাগে। যেমন: The baby is crying. (বাচ্চাটা কাঁদছে।)'),
        q('mcq', 1, 'sentence.capital_full_stop', { prompt: { en: 'What is your name', bn: 'শেষে কোন চিহ্ন বসবে?' }, options: ['.', '?', '!'], answer: 1, whyWrong: ['এটা প্রশ্ন — full stop নয়।', null, 'এটা বিস্ময় নয়, প্রশ্ন।'] }, 'What দিয়ে কিছু জানতে চাওয়া হচ্ছে, মানে প্রশ্ন, তাই শেষে **?**। যেমন: Where is my bag? (আমার ব্যাগ কোথায়?)'),
        q('mcq', 2, 'sentence.capital_full_stop', { prompt: { en: 'Please close the door', bn: 'শেষে কোন চিহ্ন বসবে?' }, options: ['.', '?', '।'], answer: 0, whyWrong: [null, 'এটা অনুরোধ, প্রশ্ন নয়।', 'ইংরেজিতে দাঁড়ি নেই।'] }, 'Please দিয়ে কাউকে কিছু করতে অনুরোধ করা হচ্ছে, প্রশ্ন নয়, তাই শেষে **full stop (.)**। যেমন: Please sit here. (দয়া করে এখানে বসুন।)'),
        q('mcq', 2, 'sentence.capital_full_stop', { prompt: { en: 'What a beautiful garden', bn: 'শেষে কোন চিহ্ন বসবে?' }, options: ['.', '?', '!'], answer: 2, whyWrong: ['এটা বিস্ময় প্রকাশ করছে।', 'What দিয়ে শুরু হলেও এটা প্রশ্ন নয় — বিস্ময়।', null] }, 'What a দিয়ে অবাক হয়ে বা মুগ্ধ হয়ে বলা হচ্ছে, প্রশ্ন নয়, তাই শেষে **!**। যেমন: What a tall tree! (কী লম্বা গাছ!)'),
        q('mcq', 3, 'sentence.capital_full_stop', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I was hungry, I ate rice.', 'I was hungry, so I ate rice.', 'I was hungry so, I ate rice.'], answer: 1, whyWrong: ['দুটো পূর্ণ বাক্য শুধু কমা দিয়ে জোড়া যায় না।', null, 'কমা so-এর আগে বসে, পরে নয়।'] }, 'খিদে পেয়েছিল, তাই ভাত খেলাম: দুটো পুরো বাক্য জুড়তে comma-র পরে **so** (তাই)। শুধু comma যথেষ্ট নয়। যেমন: It rained, so we stayed home. (বৃষ্টি হল, তাই বাড়িতে থাকলাম।)'),
        q('mcq', 3, 'sentence.capital_full_stop', { prompt: { bn: 'কোন লেখাটিতে চিহ্ন পুরোপুরি ঠিক?' }, options: ['I am Rina. i live in Asansol.', 'I am Rina. I live in Asansol.', 'I am Rina, I live in Asansol।'], answer: 1, whyWrong: ['full stop-এর পরে নতুন বাক্য বড় হাতে — I।', null, 'কমা দিয়ে দুটো বাক্য জোড়া আর শেষে দাঁড়ি — দুটোই ভুল।'] }, 'দুটো বাক্য, প্রতিটা বড় হাতে শুরু আর full stop-এ শেষ।'),
        q('error', 1, 'sentence.capital_full_stop', { prompt: TAP, segments: ['my brother', 'plays', 'cricket.'], wrong: 0, fix: 'My brother' }, 'বাক্য যে শব্দ দিয়েই শুরু হোক, প্রথম অক্ষর বড় হাতের: **My**। যেমন: His father is a doctor. (তার বাবা ডাক্তার।)'),
        q('error', 2, 'sentence.capital_full_stop', { prompt: TAP, segments: ['Where', 'is the', 'bus stand.'], wrong: 2, fix: 'bus stand?' }, 'Where দিয়ে জায়গা জানতে চাওয়া হচ্ছে, তাই শেষে full stop নয়, **?**। যেমন: When is the exam? (পরীক্ষা কবে?)'),
        q('error', 3, 'sentence.capital_full_stop', { prompt: TAP, segments: ['It was raining,', 'we', 'stayed home.'], wrong: 0, fix: 'It was raining, so' }, 'দুটো বাক্য — কমার পরে so লাগবে, অথবা full stop।'),
        q('order', 1, 'sentence.capital_full_stop', { prompt: { bn: 'বাক্য সাজাও।' }, answer: ['The', 'sun', 'is', 'hot.'] }, 'বড় হাতের **The** বলছে কোনটা প্রথম, আর "hot."-এর full stop বলছে কোনটা শেষে। যেমন: The tea is cold. (চা-টা ঠান্ডা।)'),
        q('order', 2, 'sentence.capital_full_stop', { prompt: { bn: 'প্রশ্নটা সাজাও।' }, answer: ['Where', 'do', 'you', 'live?'] }, 'প্রশ্নে আগে **Where**, তারপর do, তারপর you আর শেষে live? যেমন: Where do you work? (তুমি কোথায় কাজ করো?)'),
        q('translate', 1, 'sentence.capital_full_stop', { prompt: { bn: 'তোমার নাম কী?' }, accept: ['What is your name?', 'What\'s your name?'] }, '"কী" জানতে **What** দিয়ে শুরু করো, তারপর is, your name, শেষে ?। যেমন: What is your address? (তোমার ঠিকানা কী?)'),
        q('translate', 2, 'sentence.capital_full_stop', { prompt: { bn: 'দরজাটা বন্ধ করো।' }, accept: ['Close the door.', 'Shut the door.', 'Please close the door.'] }, 'কাউকে করতে বলার সময় ক্রিয়া (**Close** বা Shut) দিয়েই শুরু, you লাগে না; শেষে full stop। যেমন: Open the window. (জানালাটা খোলো।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Subject + am / is / are + word', bn: 'কর্তা + am / is / are + শব্দ' },
      minutes: 15,
      concepts: ['sentence.be_complement'],
      learn: 'বাংলায় "রিনা শিক্ষক", "আকাশ নীল", "বাবা বাড়িতে" — কোনো ক্রিয়া ছাড়াই পূর্ণ বাক্য। ইংরেজিতে এগুলোয় **am / is / are** বসাতেই হয়: **Rina is a teacher. The sky is blue. Father is at home.** এই পাঠে শিখব কোন কর্তার সঙ্গে কোনটা।',
      why: 'বাংলাভাষীদের সবচেয়ে সাধারণ ভুলগুলোর একটা: **"I happy", "He a doctor", "They in Kolkata"** — ক্রিয়া বাদ। আর **"I is", "They is"** — ভুল am/is/are। এই ছোট ছাঁচটা পাকা হলে শত শত বাক্য ঠিক হয়ে যায়।',
      concept: `বাংলা: "আমি **খুশি**।" → ইংরেজি: "I **am** happy."
বাংলা: "সে **ডাক্তার**।" → ইংরেজি: "He **is** a doctor."

বাংলায় "হই / হয়" প্রায় বলি না, কিন্তু ইংরেজিতে এই "হওয়া" ক্রিয়াটা (**am / is / are**) বাক্যের সেতু — কর্তার সঙ্গে তার পরিচয়, অবস্থা বা জায়গা জুড়ে দেয়।`,
      explain: `**ছাঁচ: Subject + am / is / are + শব্দ**

| কর্তা | ক্রিয়া |
|---|---|
| **I** | **am** |
| **he, she, it**, একজন / একটা (Rina, the dog) | **is** |
| **we, you, they**, অনেকে (the boys) | **are** |

**am / is / are-এর পরে কী আসে:**

| কী | উদাহরণ |
|---|---|
| পরিচয় (বিশেষ্য) | Rina **is** a teacher. They **are** students. |
| অবস্থা / গুণ (বিশেষণ) | I **am** happy. The sky **is** blue. |
| জায়গা | Father **is** at home. We **are** in Kolkata. |
| বয়স | I **am** twenty years old. |

**বাংলা থেকে ইংরেজি:** বাংলা বাক্যে ক্রিয়া না থাকলে ভাবো — "হয় / আছে" লুকিয়ে আছে। সেখানে am / is / are বসাও।

**সাবধান:** "আমার বয়স কুড়ি" — **I am twenty**, "I have twenty" নয়। "আমার খিদে পেয়েছে" — **I am hungry**।

**কীভাবে বাছবে am, is না are:** আগে কর্তাটা দেখো। কর্তা যদি "আমি" হয় — am, আর কারও সঙ্গে am বসে না। কর্তা যদি একজন মানুষ, একটা প্রাণী বা একটা জিনিস হয় — is। কর্তা যদি একাধিক হয়, অথবা you হয় — are। দুটো নাম and দিয়ে জোড়া থাকলে (Rina and Mou) তারা দুজন, তাই are।`,
      rules: [
        { formula: 'I am · he / she / it / one thing is · we / you / they / many are', note: 'কর্তা অনুযায়ী am, is বা are।' },
        { formula: 'Bengali "X Y" (no verb) → X + am/is/are + Y', note: 'বাংলা বাক্যে ক্রিয়া না থাকলে ইংরেজিতে am/is/are বসাতে হয়।' },
      ],
      examples: [
        ex('আমি খুশি।', 'I am happy.', 'I-এর সঙ্গে am।'),
        ex('রিনা একজন শিক্ষক।', 'Rina is a teacher.', 'একজন — is।'),
        ex('আকাশ নীল।', 'The sky is blue.', 'একটা জিনিস — is।'),
        ex('তারা ছাত্র।', 'They are students.', 'অনেকে — are।'),
        ex('বাবা বাড়িতে।', 'Father is at home.', 'জায়গা — is at home।'),
        ex('আমার বয়স কুড়ি।', 'I am twenty years old.', 'বয়স বলতে am, have নয়।'),
      ],
      translate: [
        { bn: 'আমি একজন ছাত্র।', en: 'I am a student.', note: 'I-এর সঙ্গে am।' },
        { bn: 'সে ক্লান্ত।', en: 'He is tired.' },
        { bn: 'আমরা কলকাতায়।', en: 'We are in Kolkata.', note: 'We-এর সঙ্গে are।' },
        { bn: 'আমার খিদে পেয়েছে।', en: 'I am hungry.', note: '"খিদে পেয়েছে" = am hungry।' },
      ],
      rightWrong: [
        { wrong: 'I happy.', right: 'I am happy.', why: 'ক্রিয়া নেই — I-এর সঙ্গে am বসবে।' },
        { wrong: 'They is students.', right: 'They are students.', why: 'They (অনেকে) — are।' },
        { wrong: 'I have twenty years.', right: 'I am twenty years old.', why: 'বয়স বলতে am … years old।' },
      ],
      mistakes: [
        { title: 'am / is / are বাদ দেওয়া', body: 'বাংলার মতো **"He a doctor", "We ready"** — ভুল। ইংরেজিতে সেতু লাগবেই: **He is a doctor. We are ready.**' },
        { title: 'কর্তার সঙ্গে ভুল am / is / are', body: '**I is, He are, They is** — ভুল। মনে রাখো: **I am, he/she/it is, we/you/they are**।' },
      ],
      realLife: 'ইন্টারভিউয়ের প্রথম কথাগুলো এই ছাঁচেই: **"I am Rakesh. I am from Malda. I am a graduate. My father is a farmer."** — প্রতিটা বাক্যে am বা is।',
      revision: [
        'কর্তা অনুযায়ী: I am; he / she / it is; we / you / they are।',
        'বাংলা বাক্যে ক্রিয়া না থাকলে ইংরেজিতে am / is / are বসাও।',
        'am / is / are-এর পরে আসে পরিচয়, অবস্থা, জায়গা বা বয়স।',
        'বয়স: I am twenty years old (have নয়)।',
      ],
      items: [
        q('mcq', 1, 'sentence.be_complement', { prompt: { en: 'I ___ a student.', bn: 'ঠিক শব্দটি বাছো।' }, options: ['am', 'is', 'are'], answer: 0, whyWrong: [null, 'is বসে he/she/it-এর সঙ্গে।', 'are বসে we/you/they-এর সঙ্গে।'] }, 'কর্তা **I** হলে তার সঙ্গে **am** বসে, is বা are নয়। যেমন: I am ready. (আমি তৈরি।)'),
        q('mcq', 1, 'sentence.be_complement', { prompt: { en: 'They ___ my friends.', bn: 'ঠিক শব্দটি বাছো।' }, options: ['am', 'is', 'are'], answer: 2, whyWrong: ['am শুধু I-এর সঙ্গে।', 'They অনেকে — is নয়।', null] }, 'They মানে অনেকে, সামনে friends-ও বহুবচন, তাই **are**। যেমন: These are my books. (এগুলো আমার বই।)'),
        q('mcq', 2, 'sentence.be_complement', { prompt: { bn: '"আকাশ নীল।" — ঠিক ইংরেজি কোনটি?' }, options: ['The sky blue.', 'The sky is blue.', 'The sky are blue.'], answer: 1, whyWrong: ['ক্রিয়া নেই — is লাগবে।', null, 'একটা আকাশ — is।'] }, 'আকাশ একটাই, তাই **is**; বাংলার "আকাশ নীল"-এ ক্রিয়া নেই, ইংরেজিতে দিতেই হয়। যেমন: The milk is hot. (দুধটা গরম।)'),
        q('mcq', 2, 'sentence.be_complement', { prompt: { bn: '"আমার বয়স পনেরো।" — ঠিক ইংরেজি কোনটি?' }, options: ['I have fifteen years.', 'I am fifteen years old.', 'My age fifteen.'], answer: 1, whyWrong: ['বয়সের জন্য have নয়, am।', null, 'ক্রিয়া নেই।'] }, 'ইংরেজিতে বয়স "থাকে" না, মানুষটা অত বছরের: **I am** fifteen years old; তাই have নয়। যেমন: He is ten years old. (তার বয়স দশ।)'),
        q('mcq', 3, 'sentence.be_complement', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Rina and Mou is sisters.', 'Rina and Mou are sisters.', 'Rina and Mou sisters.'], answer: 1, whyWrong: ['দুজন (Rina and Mou) — are।', null, 'ক্রিয়া নেই।'] }, 'and দিয়ে Rina আর Mou, দুজন হলো, তাই **are**; is বসে একজনের সঙ্গে। যেমন: Tom and Sam are brothers. (টম আর স্যাম দুই ভাই।)'),
        q('fill', 1, 'sentence.be_complement', { prompt: { en: 'She ___ a nurse.', bn: 'ঠিক শব্দটি বসাও: am / is / are' }, accept: ['is'], options: ['am', 'is', 'are'] }, 'She একজন, তাই তার সঙ্গে **is**। যেমন: He is a driver. (তিনি একজন চালক।)'),
        q('fill', 2, 'sentence.be_complement', { prompt: { en: 'We ___ in Durgapur now.', bn: '"আমরা এখন দুর্গাপুরে।"' }, accept: ['are'], options: ['am', 'is', 'are'] }, 'We মানে একের বেশি লোক, তাই **are**; কোথায় আছি বলতেও এটা লাগে। যেমন: We are at home. (আমরা বাড়িতে আছি।)'),
        q('fill', 3, 'sentence.be_complement', { prompt: { en: 'The children ___ very hungry.', bn: '"বাচ্চাদের খুব খিদে পেয়েছে।"' }, accept: ['are'] }, 'The children (অনেকে) — are; খিদে পাওয়া = are hungry।'),
        q('error', 2, 'sentence.be_complement', { prompt: TAP, segments: ['My father', 'a', 'farmer.'], wrong: 1, fix: 'is a' }, 'বাংলায় "বাবা চাষি" বলা যায়, ইংরেজিতে ক্রিয়া চাই; My father একজন, তাই **is a**। যেমন: My uncle is a teacher. (আমার কাকা শিক্ষক।)'),
        q('error', 3, 'sentence.be_complement', { prompt: TAP, segments: ['The books', 'is', 'on the table.'], wrong: 1, fix: 'are' }, 'books-এর শেষের s দেখাচ্ছে বই অনেকগুলো, তাই is নয়, **are**। যেমন: The pens are in the bag. (কলমগুলো ব্যাগে আছে।)'),
        q('correct', 2, 'sentence.be_complement', { prompt: { en: 'I happy today.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I am happy today.', 'Today I am happy.'] }, 'happy কেমন আছি তা বলে, ক্রিয়া নয়; তাই I-এর পরে **am** লাগবে। যেমন: I am tired now. (আমি এখন ক্লান্ত।)'),
        q('translate', 2, 'sentence.be_complement', { prompt: { bn: 'সে একজন ডাক্তার।' }, accept: ['He is a doctor.', 'She is a doctor.'] }, 'একজন মানুষ কী তা বলতে He বা She-র পরে **is**, আর একজন ডাক্তার বলে a doctor। যেমন: He is a student. (সে একজন ছাত্র।)'),
        q('translate', 3, 'sentence.be_complement', { prompt: { bn: 'আমার খিদে পেয়েছে।' }, accept: ['I am hungry.', 'I feel hungry.'] }, '"খিদে পেয়েছে" বলতে ইংরেজিতে **I am hungry**, নিজেকে কর্তা করে। যেমন: I am thirsty. (আমার তেষ্টা পেয়েছে।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Where place and time go', bn: 'স্থান আর সময়ের শব্দ কোথায় বসে' },
      minutes: 12,
      concepts: ['sentence.place_time_order'],
      learn: 'বাংলায় সময় আর স্থান সাধারণত বাক্যের শুরুতে বা মাঝখানে: "আমি **রোজ সকালে পার্কে** হাঁটি।" ইংরেজিতে এরা বসে **শেষে**, আর **স্থান আগে, সময় পরে**: "I walk **in the park every morning**."',
      why: 'বাংলা ক্রমে বললে ইংরেজি বাক্য অদ্ভুত শোনায়: **"I every morning in the park walk."** শব্দক্রমের প্রশ্ন (sentence arrangement, PQRS) পরীক্ষায় নিয়মিত আসে — "place before time" নিয়মটা জানলে দ্রুত উত্তর হয়।',
      concept: `বাংলা ক্রম: আমি — রোজ সকালে — পার্কে — **হাঁটি**। (ক্রিয়া শেষে)
ইংরেজি ক্রম: I — **walk** — in the park — every morning। (ক্রিয়া কর্তার পরেই)

L0-05-এ শিখেছ: Subject + Verb + Object। এখন তার পরে আসে **স্থান (কোথায়)** তারপর **সময় (কখন)**।`,
      explain: `**পুরো ছাঁচ:**

**Subject + Verb + Object + Place + Time**

| কর্তা | ক্রিয়া | কর্ম | স্থান | সময় |
|---|---|---|---|---|
| I | play | football | in the field | every evening. |
| She | reads | the newspaper | at home | in the morning. |
| We | met | Rahul | at the station | yesterday. |

**মনে রাখার কৌশল — "কোথায় আগে, কখন পরে":** P আগে, T পরে — অক্ষরের ক্রমেও P (place) আগে আসে T (time)-এর।

**সময়টা শুরুতেও বসতে পারে** (জোর দিতে), তারপর কমা:
**Every morning,** I walk in the park. — এটাও ঠিক।

কিন্তু **কর্তা আর ক্রিয়ার মাঝখানে** স্থান বা পুরো সময়ের বাক্যাংশ বসে না:
✗ I in the park walk. ✗ I every morning walk in the park.

(ব্যতিক্রম: always, often, never-এর মতো ছোট শব্দ ক্রিয়ার আগে বসে — I **always** walk. এটা পরে শিখবে।)

**বাংলা থেকে অনুবাদের ধাপ:** প্রথমে কর্তা খোঁজো, তারপর ক্রিয়া — এই দুটো পাশাপাশি লেখো। তারপর কাকে বা কী (কর্ম), তারপর কোথায়, শেষে কখন। বাংলা বাক্যের শব্দগুলো যে ক্রমেই থাকুক, ইংরেজিতে এই ক্রমেই সাজাবে।`,
      rules: [
        { formula: 'Subject + Verb + Object + Place + Time', note: 'স্থান আর সময় বাক্যের শেষে — আগে স্থান, পরে সময়।' },
        { formula: 'Time can also open the sentence: Every day, I …', note: 'সময় বাক্যের শুরুতেও বসতে পারে, কিন্তু কর্তা আর ক্রিয়ার মাঝে নয়।' },
      ],
      examples: [
        ex('আমি রোজ সকালে পার্কে হাঁটি।', 'I walk in the park every morning.', 'স্থান (in the park) আগে, সময় (every morning) পরে।'),
        ex('সে সন্ধ্যায় মাঠে ফুটবল খেলে।', 'He plays football in the field in the evening.', 'কর্ম, তারপর স্থান, তারপর সময়।'),
        ex('আমরা কাল স্টেশনে রাহুলের সঙ্গে দেখা করলাম।', 'We met Rahul at the station yesterday.'),
        ex('মা সকালে বাড়িতে খবরের কাগজ পড়েন।', 'Mother reads the newspaper at home in the morning.'),
        ex('প্রতি রবিবার আমি বাজারে যাই।', 'Every Sunday, I go to the market.', 'সময় শুরুতে, তারপর কমা — এটাও ঠিক।'),
        ex('তারা ২০২০ সালে কলকাতায় এসেছিল।', 'They came to Kolkata in 2020.', 'স্থান আগে, সাল পরে।'),
      ],
      translate: [
        { bn: 'আমি রোজ স্কুলে যাই।', en: 'I go to school every day.', note: 'স্থান (to school) আগে, সময় (every day) পরে।' },
        { bn: 'সে রাতে বাড়িতে পড়ে।', en: 'She studies at home at night.' },
        { bn: 'আমরা গতকাল পার্কে খেলেছিলাম।', en: 'We played in the park yesterday.' },
        { bn: 'বাবা সকালে অফিসে যান।', en: 'Father goes to the office in the morning.' },
      ],
      rightWrong: [
        { wrong: 'I every day go to school.', right: 'I go to school every day.', why: 'সময়ের বাক্যাংশ কর্তা আর ক্রিয়ার মাঝে নয় — শেষে।' },
        { wrong: 'She studies at night at home.', right: 'She studies at home at night.', why: 'আগে স্থান (at home), পরে সময় (at night)।' },
        { wrong: 'We yesterday in the park played.', right: 'We played in the park yesterday.', why: 'ক্রিয়া কর্তার পরেই; তারপর স্থান, তারপর সময়।' },
      ],
      mistakes: [
        { title: 'বাংলার মতো ক্রিয়া শেষে রাখা', body: '**"I every morning in the park walk"** — বাংলা ক্রম। ইংরেজিতে ক্রিয়া কর্তার ঠিক পরে: **I walk in the park every morning.**' },
        { title: 'সময় আগে, স্থান পরে বসানো', body: '**"I go every day to school"** — শোনায় অস্বাভাবিক। নিয়ম: **place আগে, time পরে** — I go **to school every day**.' },
      ],
      realLife: 'নিজের দিনের কথা বলো: **"I get up at six. I go to the office at nine. I come back home in the evening."** — প্রতিটা বাক্যে কর্তা, ক্রিয়া, তারপর স্থান, শেষে সময়।',
      revision: [
        'ইংরেজি ক্রম: কর্তা + ক্রিয়া + কর্ম + স্থান + সময়।',
        'স্থান আগে, সময় পরে: in the park every morning।',
        'সময় বাক্যের শুরুতেও বসতে পারে (কমা দিয়ে), কিন্তু কর্তা-ক্রিয়ার মাঝে নয়।',
      ],
      items: [
        q('mcq', 1, 'sentence.place_time_order', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I go to school every day.', 'I every day go to school.', 'I go every day school to.'], answer: 0, whyWrong: [null, 'সময় কর্তা আর ক্রিয়ার মাঝে বসে না।', 'শব্দক্রম এলোমেলো।'] }, 'ক্রম হলো কর্তা, ক্রিয়া, জায়গা (to school), শেষে কত ঘনঘন বা কখন (**every day**)। যেমন: He goes to the office every morning. (সে রোজ সকালে অফিসে যায়।)'),
        q('mcq', 1, 'sentence.place_time_order', { prompt: { bn: 'ইংরেজি বাক্যে স্থান আর সময় — কোনটা আগে?' }, options: ['স্থান', 'সময়', 'যেকোনোটা, নিয়ম নেই'], answer: 0, whyWrong: [null, 'সময় পরে বসে।', 'নিয়ম আছে — place আগে, time পরে।'] }, 'ইংরেজি বাক্যের শেষ দিকে দুটোই থাকলে সাধারণত আগে **স্থান**, পরে সময়। যেমন: I met him at the market today. (আজ বাজারে তার সঙ্গে দেখা হল।)'),
        q('mcq', 2, 'sentence.place_time_order', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She at night studies at home.', 'She studies at home at night.', 'She at home studies at night.'], answer: 1, whyWrong: ['সময় কর্তা আর ক্রিয়ার মাঝে বসে না।', null, 'স্থান কর্তা আর ক্রিয়ার মাঝে বসে না।'] }, 'আগে কর্তা আর ক্রিয়া (She studies), তারপর সাধারণত জায়গা (**at home**), শেষে সময় (**at night**)। যেমন: He works in a shop every day. (সে রোজ একটা দোকানে কাজ করে।)'),
        q('mcq', 2, 'sentence.place_time_order', { prompt: { bn: 'কোনটি ঠিক বাক্য?' }, options: ['Every Sunday, I go to the market.', 'I every Sunday go to the market.', 'I go every Sunday the market to.'], answer: 0, whyWrong: [null, 'সময় কর্তা আর ক্রিয়ার মাঝে বসে না।', 'শব্দক্রম এলোমেলো।'] }, 'সময়ের কথা **Every Sunday** বাক্যের শুরুতে আসতে পারে, তারপর comma, তারপর কর্তা আর ক্রিয়া। যেমন: Every night, she reads a story. (রোজ রাতে সে গল্প পড়ে।)'),
        q('mcq', 3, 'sentence.place_time_order', { prompt: { bn: '"আমরা কাল স্টেশনে রাহুলের সঙ্গে দেখা করলাম।" — ঠিক ইংরেজি?' }, options: ['We met Rahul yesterday at the station.', 'We met Rahul at the station yesterday.', 'We yesterday met Rahul at the station.'], answer: 1, whyWrong: ['সময় স্থানের আগে বসেছে।', null, 'সময় কর্তা আর ক্রিয়ার মাঝে।'] }, 'কর্তা + ক্রিয়া + কর্ম + স্থান + সময়।'),
        q('order', 1, 'sentence.place_time_order', { prompt: { bn: 'বাক্য সাজাও: "আমি রোজ স্কুলে যাই।"' }, answer: ['I', 'go', 'to', 'school', 'every', 'day.'] }, 'কর্তা I, ক্রিয়া go, তারপর কোথায় (**to school**), শেষে কখন (every day)। যেমন: We walk to the river every evening. (আমরা রোজ বিকেলে নদীতে হেঁটে যাই।)'),
        q('order', 2, 'sentence.place_time_order', { prompt: { bn: 'বাক্য সাজাও: "সে সন্ধ্যায় মাঠে খেলে।"' }, answer: ['He', 'plays', 'in', 'the', 'field', 'in', 'the', 'evening.'] }, 'স্থান (in the field) আগে, সময় (in the evening) পরে।'),
        q('order', 3, 'sentence.place_time_order', { prompt: { bn: 'বাক্য সাজাও: "মা সকালে বাড়িতে খবরের কাগজ পড়েন।"' }, answer: ['Mother', 'reads', 'the', 'newspaper', 'at', 'home', 'in', 'the', 'morning.'] }, 'কর্তা + ক্রিয়া + কর্ম + স্থান + সময়।'),
        q('error', 2, 'sentence.place_time_order', { prompt: TAP, segments: ['I', 'every morning walk', 'in the park.'], wrong: 1, fix: 'walk' }, 'সময় কর্তা-ক্রিয়ার মাঝে নয়: I walk in the park every morning.'),
        q('error', 3, 'sentence.place_time_order', { prompt: TAP, segments: ['We yesterday played', 'in the park', 'with our friends.'], wrong: 0, fix: 'Yesterday we played' }, 'সময় (yesterday) কর্তা আর ক্রিয়ার মাঝে বসে না; হয় শুরুতে, নয় শেষে বসে: **Yesterday we played** … যেমন: Today I will rest. (আজ আমি বিশ্রাম নেব।)'),
        q('correct', 2, 'sentence.place_time_order', { prompt: { en: 'I every day go to school.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I go to school every day.', 'Every day I go to school.'] }, 'every day কর্তা আর ক্রিয়ার মাঝে বসে না; **I go to school** একসঙ্গে রেখে শেষে বা একদম শুরুতে বলো। যেমন: I take a bath every morning. (আমি রোজ সকালে স্নান করি।)'),
        q('translate', 2, 'sentence.place_time_order', { prompt: { bn: 'সে রাতে বাড়িতে পড়ে।' }, accept: ['She studies at home at night.', 'He studies at home at night.', 'She reads at home at night.', 'He reads at home at night.'] }, 'আগে কর্তা আর ক্রিয়া, তারপর কোথায় (**at home**), শেষে কখন (at night)। যেমন: They watch TV in the hall in the evening. (তারা সন্ধ্যায় হলঘরে টিভি দেখে।)'),
        q('translate', 3, 'sentence.place_time_order', { prompt: { bn: 'আমরা গতকাল পার্কে খেলেছিলাম।' }, accept: ['We played in the park yesterday.', 'Yesterday we played in the park.'] }, 'গতকালের কথা, তাই **played**; তারপর জায়গা in the park, শেষে yesterday। যেমন: We stayed at a hotel last week. (আমরা গত সপ্তাহে হোটেলে ছিলাম।)'),
      ],
    }),
  ],
};
