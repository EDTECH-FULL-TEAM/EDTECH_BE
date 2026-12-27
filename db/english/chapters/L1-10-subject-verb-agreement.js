'use strict';

/**
 * L1-10 Subject-Verb Agreement. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: basic rule and the real subject (one of, of-phrases), there is / are, subjects joined by and / with /
 * as well as / or / nor, each / everyone / nobody and collective nouns, plural-looking singulars, amounts and
 * pairs. Either…or basics → L1-07 p3; a number of → L1-09 p5; each / every as adjectives → L1-04 p3.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-10-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-10',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'কর্তা একবচন হলে ক্রিয়া একবচন, বহুবচন হলে বহুবচন — শুনতে সহজ, কিন্তু আসল কর্তা খুঁজে পাওয়াই কঠিন। এই অধ্যায়ে one of, there is / are, and / with / or দিয়ে জোড়া কর্তা, everyone আর team, আর news, mathematics, scissors-এর মতো চালাক শব্দ।',
    en: 'Basic agreement and the real subject, there is / are, joined subjects, indefinite pronouns and collective nouns, plural-looking singulars.',
  },
  prerequisites: ['L1-09'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'The basic rule and the real subject', bn: 'মূল নিয়ম ও আসল কর্তা' },
      minutes: 12,
      concepts: ['sva.basic'],
      learn: 'মূল নিয়ম: **একবচন কর্তা → একবচন ক্রিয়া** (He **goes**, The boy **is**), **বহুবচন কর্তা → বহুবচন ক্রিয়া** (They **go**, The boys **are**)। কঠিন অংশ হল **আসল কর্তা** খুঁজে পাওয়া — যখন কর্তা আর ক্রিয়ার মাঝে অন্য শব্দ ঢুকে পড়ে: "The box **of apples** is …", "One **of the boys** is …"।',
      why: 'বাংলায় ক্রিয়া বচন অনুযায়ী বদলায় না — "ছেলেটা যায়", "ছেলেরা যায়"। তাই আমরা ইংরেজিতে s / es, is / are, has / have গুলিয়ে ফেলি। Subject-verb agreement পরীক্ষার error spotting-এর **সবচেয়ে বড় অংশ** — প্রায় প্রতি সেটে দুই-তিনটে প্রশ্ন।',
      concept: `বাংলায়: "ছেলেটা স্কুলে **যায়**" — "ছেলেরা স্কুলে **যায়**" — ক্রিয়া একই।
ইংরেজিতে: "The boy **goes**" — "The boys **go**" — বদলে যায়।

মজার ব্যাপার: বিশেষ্যে s মানে বহুবচন (boys), কিন্তু ক্রিয়ায় s মানে **একবচন** (goes)। একটা বাক্যে সাধারণত s থাকে একটাই জায়গায়: The **boy goes** / The **boys go**।`,
      explain: `**মূল টেবিল (present simple):**

| কর্তা | be | have | do | সাধারণ ক্রিয়া |
|---|---|---|---|---|
| I | am | have | do | go |
| he / she / it / একবচন বিশেষ্য | **is** | **has** | **does** | go**es** |
| we / you / they / বহুবচন বিশেষ্য | are | have | do | go |

**অতীতে:** শুধু be বদলায় — was (একবচন, I) / were (বহুবচন, you)। বাকি সব ক্রিয়া একই: He **went**, They **went**।

**আসল কর্তা খোঁজো — মাঝের অংশ বাদ দাও:**
- The box **of apples** **is** on the table. (কর্তা box)
- The price **of vegetables** **has** gone up. (কর্তা price)
- The students **in this class** **are** clever. (কর্তা students)

**one of + বহুবচন বিশেষ্য → একবচন ক্রিয়া:**
- **One** of my friends **is** a doctor. (✗ are) — কর্তা one।

**who / which / that-এর পরে ক্রিয়া — আগের বিশেষ্যের সঙ্গে মেলে:**
- He is the boy who **lives** next door. (boy — একবচন)
- These are the books which **are** new. (books — বহুবচন)

**কৌশল:** ক্রিয়ার দিকে তাকিয়ে প্রশ্ন করো — "কে / কী এই কাজটা করছে?" তারপর of, in, with-এর মতো শব্দ দিয়ে শুরু হওয়া মাঝের অংশ মুছে ফেলো। যা বাকি থাকে, সেটাই আসল কর্তা।

**অনুবাদের সময়:** বাংলায় "আমার এক বন্ধু ডাক্তার" — "আমার বন্ধুদের মধ্যে একজন" — One of my friends **is** a doctor। "সবজির দাম বেড়েছে" — দাম একটা, তাই The price of vegetables **has** gone up।`,
      rules: [
        { formula: 'singular subject + is / has / does / verb-s · plural subject + are / have / do / verb', note: 'একবচন কর্তায় একবচন ক্রিয়া, বহুবচনে বহুবচন।' },
        { formula: 'The box (of apples) is · One (of the boys) is', note: 'মাঝের of-অংশ বাদ দিয়ে আসল কর্তা খোঁজো।' },
      ],
      examples: [
        ex('ছেলেটা রোজ স্কুলে যায়।', 'The boy goes to school every day.', 'একবচন — goes।'),
        ex('ছেলেরা রোজ স্কুলে যায়।', 'The boys go to school every day.', 'বহুবচন — go।'),
        ex('আপেলের বাক্সটা টেবিলে আছে।', 'The box of apples is on the table.', 'কর্তা box — একবচন।'),
        ex('সবজির দাম বেড়েছে।', 'The price of vegetables has gone up.', 'কর্তা price — has।'),
        ex('আমার বন্ধুদের একজন ডাক্তার।', 'One of my friends is a doctor.', 'one of — একবচন।'),
        ex('পাশের বাড়িতে যে ছেলেটা থাকে, সে আমার ছাত্র।', 'The boy who lives next door is my student.', 'who-র পরে boy-এর মিল।'),
      ],
      translate: [
        { bn: 'আমার বাবা একটা অফিসে কাজ করেন।', en: 'My father works in an office.', note: 'একবচন — works।' },
        { bn: 'এই ক্লাসের ছাত্ররা খুব পরিশ্রমী।', en: 'The students of this class are very hardworking.', note: 'কর্তা students — are।' },
        { bn: 'ভারতের অন্যতম বড় নদী গঙ্গা।', en: 'The Ganga is one of the largest rivers of India.' },
        { bn: 'বইয়ের তাকটা ভারী।', en: 'The shelf of books is heavy.' },
      ],
      rightWrong: [
        { wrong: 'One of my friends are a doctor.', right: 'One of my friends is a doctor.', why: 'কর্তা one — একবচন।' },
        { wrong: 'The price of onions have risen.', right: 'The price of onions has risen.', why: 'কর্তা price — একবচন, has।' },
        { wrong: 'My sister work in a bank.', right: 'My sister works in a bank.', why: 'একবচন কর্তা — works।' },
      ],
      mistakes: [
        { title: 'কাছের বিশেষ্যের সঙ্গে মেলানো', body: '**The quality of these mangoes are good** — ক্রিয়ার ঠিক আগে mangoes দেখে are। আসল কর্তা **quality** — তাই **is**।' },
        { title: 'he / she-তে s বাদ', body: 'বাংলায় ক্রিয়া বদলায় না বলে **He go, She like, It work** লেখা হয়। present simple-এ he / she / it / একবচন বিশেষ্যের সঙ্গে **s / es**: He goes, She likes।' },
      ],
      realLife: 'পরিচয়ে: **"My father works in the railways and my mother teaches in a school."** অফিসে: **"One of our clerks is on leave."** খবরে: **"The price of petrol has increased."**',
      revision: [
        'একবচন কর্তা — is / has / does / ক্রিয়া + s।',
        'বহুবচন কর্তা — are / have / do / মূল ক্রিয়া।',
        'মাঝের of-অংশ বাদ দাও: The box of apples is।',
        'one of + বহুবচন বিশেষ্য + একবচন ক্রিয়া।',
      ],
      items: [
        q('mcq', 1, 'sva.basic', { prompt: { en: 'My brother ___ in Delhi.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['live', 'lives', 'living'], answer: 1, whyWrong: ['একবচন কর্তা — s লাগবে।', null, 'is ছাড়া -ing বসে না।'] }, 'কর্তা My brother একজন, আর Delhi-তে থাকা স্থায়ী ব্যাপার; তাই ক্রিয়ায় s বসে: **lives**। যেমন: My sister works in Howrah.'),
        q('mcq', 1, 'sva.basic', { prompt: { en: 'The children ___ playing in the park.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['children বহুবচন।', null, 'children বহুবচন — was নয়।'] }, '**children** মানে অনেক বাচ্চা (child-এর বহুবচন), তাই playing-এর আগে are। যেমন: The men are working.'),
        q('mcq', 2, 'sva.basic', { prompt: { en: 'The box of chocolates ___ on the shelf.', bn: 'আসল কর্তা দেখে ক্রিয়া বাছো।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'কর্তা box — একবচন।', 'কর্তা box — একবচন।'] }, 'তাকে আছে **box**টা, chocolates শুধু বলছে কীসের বাক্স; কর্তা একটা box, তাই is। যেমন: The bag of onions is heavy.'),
        q('mcq', 2, 'sva.basic', { prompt: { en: 'One of the windows ___ broken.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'have'], answer: 0, whyWrong: [null, 'কর্তা one — একবচন।', 'have বহুবচন, আর এখানে be লাগবে।'] }, '**One of** মানে অনেকের মধ্যে একটা; কর্তা One, তাই windows বহুবচন হলেও is। যেমন: One of my friends is a nurse.'),
        q('mcq', 3, 'sva.basic', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The quality of these mangoes are poor.', 'The quality of these mangoes is poor.', 'The quality of these mangoes were poor.'], answer: 1, whyWrong: ['কর্তা quality — একবচন।', null, 'কর্তা quality — একবচন।'] }, 'কথা হচ্ছে **quality** নিয়ে, mangoes নিয়ে নয়; quality একটা জিনিস, তাই is। যেমন: The colour of these flowers is bright.'),
        q('mcq', 3, 'sva.basic', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She is one of the girls who sings well.', 'She is one of the girls who sing well.', 'She are one of the girls who sing well.'], answer: 1, whyWrong: ['who-র আগের বিশেষ্য girls — বহুবচন।', null, 'কর্তা She — একবচন, is।'] }, 'who বলছে **girls**-দের কথা, অনেকে ভালো গায়, তাই sing; আর মূল কর্তা She একজন, তাই is। যেমন: He is one of the men who work here.'),
        q('fill', 1, 'sva.basic', { prompt: { en: 'She ___ tea every morning. (drink)', bn: '"সে রোজ সকালে চা খায়।"' }, accept: ['drinks'] }, 'কর্তা She একজন, আর every morning মানে রোজকার অভ্যাস; তাই drink-এ s: **drinks**। যেমন: He reads the paper every day.'),
        q('fill', 2, 'sva.basic', { prompt: { en: 'The price of eggs ___ gone up. (has / have)', bn: '"ডিমের দাম বেড়েছে।"' }, accept: ['has'], options: ['has', 'have'] }, 'বেড়েছে **price** (দাম), eggs নয়; price একটা, তাই has। যেমন: The cost of books has risen.'),
        q('error', 2, 'sva.basic', { prompt: TAP, segments: ['One of my uncles', 'are a teacher', 'in Bardhaman.'], wrong: 1, fix: 'is a teacher' }, '**One of my uncles** মানে কাকাদের মধ্যে একজন; কর্তা One, তাই are নয়, is। যেমন: One of my cousins is a driver.'),
        q('error', 3, 'sva.basic', { prompt: TAP, segments: ['The colour of', 'these curtains', 'are too dark.'], wrong: 2, fix: 'is too dark.' }, 'কথা হচ্ছে **colour** (রং) নিয়ে; রং একটা, curtains অনেক হলেও কর্তা colour, তাই is। যেমন: The taste of these sweets is good.'),
        q('correct', 2, 'sva.basic', { prompt: { en: 'My sister work in a bank.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My sister works in a bank.'] }, 'My sister একজন, আর ব্যাংকে কাজ করা তার নিয়মিত ব্যাপার; তাই work-এ s: **works**। যেমন: My brother drives a bus.'),
        q('translate', 2, 'sva.basic', { prompt: { bn: 'আমার মা একটা স্কুলে পড়ান।' }, accept: ['My mother teaches in a school.', 'My mother teaches at a school.'] }, '\'আমার মা\' একজন, আর পড়ানো তাঁর রোজকার কাজ; তাই teach-এর শেষে es: **teaches**। যেমন: My father washes the car on Sundays.'),
        q('translate', 3, 'sva.basic', { prompt: { bn: 'আমার বন্ধুদের একজন ডাক্তার।' }, accept: ['One of my friends is a doctor.'] }, '\'বন্ধুদের একজন\' হলো **one of my friends**; of-এর পরে বহুবচন friends, কিন্তু কর্তা One বলে is। যেমন: One of my neighbours is a tailor.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'There is / there are', bn: 'There is / there are-এর মিল' },
      minutes: 10,
      concepts: ['sva.there_is_are'],
      learn: '"আছে" বোঝাতে **there is / there are**। এখানে there আসল কর্তা নয় — আসল কর্তা ক্রিয়ার **পরে** বসে: There **is** a **book** / There **are** two **books**। একাধিক জিনিস থাকলে প্রথমটার (কাছেরটার) সঙ্গে মেলে। **here is / here are**-এও একই নিয়ম।',
      why: '"There **is** many people", "There **was** five candidates", "Here **is** your keys" — কথ্য ইংরেজিতে খুব শোনা যায়, কিন্তু পরীক্ষায় ভুল। ঘর, শহর, অফিসের বর্ণনায় there is / are সবচেয়ে বেশি ব্যবহৃত গঠন।',
      concept: `বাংলায়: "টেবিলে একটা বই **আছে**" — "টেবিলে দুটো বই **আছে**" — "আছে" বদলায় না।

ইংরেজিতে "আছে" = there is / there are, আর এটা ঠিক হয় **পরের বিশেষ্য** দেখে:
- There **is** a book. (একটা)
- There **are** two books. (দুটো)

there শুধু একটা "জায়গা দখলকারী" শব্দ — আসল কর্তা পিছনে।`,
      explain: `**নিয়ম:**

| পরের বিশেষ্য | বর্তমান | অতীত | উদাহরণ |
|---|---|---|---|
| একবচন / গোনা যায় না | there **is** | there **was** | There **is** a pen. There **is** some milk. |
| বহুবচন | there **are** | there **were** | There **are** ten boys. There **were** many people. |
| present perfect | there **has been** / **have been** | — | There **have been** two accidents. |

**গোনা যায় না এমন বিশেষ্যে is:** There **is** some water. There **is** a lot of traffic. (lot of থাকলেও water / traffic দেখো)
- কিন্তু: There **are** a lot of **cars**. (cars বহুবচন)

**একাধিক জিনিস — প্রথমটার সঙ্গে:**
- There **is** a pen and two pencils on the desk. (প্রথমটা a pen)
- There **are** two pencils and a pen on the desk. (প্রথমটা two pencils)

**here is / here are:**
- Here **is** your ticket. Here **are** your keys.

**প্রশ্নে:** **Is** there a bank nearby? **Are** there any questions?

**কথ্য "there's"** বহুবচনেও শোনা যায় (There's two of them) — কিন্তু লেখায় আর পরীক্ষায় নয়।

**কৌশল:** there দেখলেই চোখ সরাও ক্রিয়ার **পরের** বিশেষ্যে। সংখ্যা (two, many, several) বা বহুবচন s দেখলে are / were; একটা, a / an, বা গোনা যায় না এমন জিনিস হলে is / was।

**অনুবাদের সময়:** "আমাদের গ্রামে একটা স্কুল আছে" — There is a school in our village; "ঘরে অনেক লোক ছিল" — There were many people in the room। বাংলার "আছে / ছিল" দেখলেই there is / was / are / were মনে আনো। তারপর পরের বিশেষ্যটা একবার গুনে নাও — একটা না অনেকগুলো — আর সেই অনুযায়ী ক্রিয়া বসাও।`,
      rules: [
        { formula: 'there is / was + singular · there are / were + plural', note: 'there-এর পরের বিশেষ্য দেখে ক্রিয়া বাছো।' },
        { formula: 'there is + a pen and two pencils (first noun decides)', note: 'একাধিক জিনিসে প্রথমটার সঙ্গে মেলে।' },
      ],
      examples: [
        ex('আমাদের গ্রামে একটা স্কুল আছে।', 'There is a school in our village.', 'একবচন — is।'),
        ex('ঘরে অনেক লোক ছিল।', 'There were many people in the room.', 'বহুবচন — were।'),
        ex('বোতলে কিছুটা জল আছে।', 'There is some water in the bottle.', 'গোনা যায় না — is।'),
        ex('টেবিলে একটা কলম আর দুটো পেনসিল আছে।', 'There is a pen and two pencils on the table.', 'প্রথমটা a pen — is।'),
        ex('এই নাও তোমার চাবি।', 'Here are your keys.', 'keys বহুবচন — are।'),
        ex('কাছাকাছি কি কোনো ব্যাংক আছে?', 'Is there a bank nearby?', 'প্রশ্নে is আগে।'),
      ],
      translate: [
        { bn: 'ক্লাসে চল্লিশজন ছাত্র আছে।', en: 'There are forty students in the class.', note: 'বহুবচন — are।' },
        { bn: 'রাস্তায় খুব ভিড় ছিল।', en: 'There was a lot of traffic on the road.', note: 'traffic গোনা যায় না — was।' },
        { bn: 'এই নাও তোমার টিকিট।', en: 'Here is your ticket.' },
        { bn: 'তোমার কি কোনো প্রশ্ন আছে?', en: 'Are there any questions?' },
      ],
      rightWrong: [
        { wrong: 'There is many people at the station.', right: 'There are many people at the station.', why: 'people বহুবচন — are।' },
        { wrong: 'There was five candidates in the room.', right: 'There were five candidates in the room.', why: 'five candidates বহুবচন — were।' },
        { wrong: 'Here is your documents.', right: 'Here are your documents.', why: 'documents বহুবচন — are।' },
      ],
      mistakes: [
        { title: 'there-কে কর্তা ভাবা', body: 'there একবচনের মতো দেখায় বলে সবসময় **is** লেখা হয়। আসল কর্তা পরে: **There are three banks** in this town।' },
        { title: 'a lot of দেখে বহুবচন', body: 'a lot of নিজে কিছু ঠিক করে না — পরের বিশেষ্য দেখো: There **is** a lot of **dust**; There **are** a lot of **flies**।' },
      ],
      realLife: 'পথ জিজ্ঞেস করতে: **"Is there an ATM near here?"** গ্রামের বর্ণনায়: **"There are two ponds and a temple in my village."** অফিসে: **"There were no complaints today."**',
      revision: [
        'there is / was + একবচন বা গোনা যায় না; there are / were + বহুবচন।',
        'একাধিক জিনিসে প্রথমটার সঙ্গে মেলে।',
        'here is / here are-এ একই নিয়ম।',
        'a lot of — পরের বিশেষ্য দেখে ঠিক করো।',
      ],
      items: [
        q('mcq', 1, 'sva.there_is_are', { prompt: { en: 'There ___ a temple near my house.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'a temple একবচন।', 'a temple একবচন।'] }, '**There**-এর পরে ক্রিয়া মেলে পরের নামের সঙ্গে; a temple একটা, তাই is। যেমন: There is a pond behind our school.'),
        q('mcq', 1, 'sva.there_is_are', { prompt: { en: 'There ___ ten chairs in the room.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['ten chairs বহুবচন।', null, 'ten chairs বহুবচন।'] }, 'পরের নাম **ten chairs**, অনেকগুলো চেয়ার; তাই There-এর পরে are। যেমন: There are two windows in my room.'),
        q('mcq', 2, 'sva.there_is_are', { prompt: { en: 'There ___ some milk in the jug.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'milk গোনা যায় না — একবচন।', 'milk গোনা যায় না — একবচন।'] }, '**milk** গোনা যায় না, some থাকলেও একবচন ধরা হয়; তাই is। যেমন: There is some water in the bottle.'),
        q('mcq', 2, 'sva.there_is_are', { prompt: { en: 'Here ___ the files you asked for.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'has'], answer: 1, whyWrong: ['files বহুবচন।', null, 'এখানে be লাগবে।'] }, 'Here দিয়ে শুরু হলে কর্তা পরে থাকে; এখানে **the files** অনেকগুলো, তাই are। যেমন: Here are your tickets.'),
        q('mcq', 3, 'sva.there_is_are', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['There is two pens and a book on the desk.', 'There are two pens and a book on the desk.', 'There be two pens and a book on the desk.'], answer: 1, whyWrong: ['প্রথমটা two pens — বহুবচন।', null, 'be এভাবে বসে না।'] }, 'There-এর পরে সাধারণত ক্রিয়ার সবচেয়ে কাছের নামটা দেখা হয়; **two pens** বহুবচন, তাই are। যেমন: There are two cups and a plate here.'),
        q('mcq', 3, 'sva.there_is_are', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['There have been many changes this year.', 'There has been many changes this year.', 'There have be many changes this year.'], answer: 0, whyWrong: [null, 'changes বহুবচন — have been।', 'have-এর পরে been।'] }, '**many changes** বহুবচন, তাই has নয়, have; আর have-এর পরে be হয় been। যেমন: There have been two accidents here.'),
        q('fill', 1, 'sva.there_is_are', { prompt: { en: 'There ___ many people at the fair yesterday.', bn: '"কাল মেলায় অনেক লোক ছিল।" — was না were?' }, accept: ['were'], options: ['were', 'was'] }, 'yesterday মানে অতীত, আর **many people** বহুবচন (people মানে অনেক মানুষ); তাই were। যেমন: There were five boys in the field.'),
        q('fill', 2, 'sva.there_is_are', { prompt: { en: '___ there a post office in this village?', bn: '"এই গ্রামে কি পোস্ট অফিস আছে?"' }, accept: ['Is'] }, '**a post office** একটা, আর এখনকার কথা; প্রশ্নে Is আগে চলে আসে: Is there …? যেমন: Is there a bank near here?'),
        q('error', 2, 'sva.there_is_are', { prompt: TAP, segments: ['There is', 'several mistakes', 'in your letter.'], wrong: 0, fix: 'There are' }, 'পরে আছে **several mistakes** (কয়েকটা ভুল), বহুবচন; তাই There is নয়, There are। যেমন: There are several shops on this road.'),
        q('error', 3, 'sva.there_is_are', { prompt: TAP, segments: ['There was', 'thirty passengers', 'on the bus.'], wrong: 0, fix: 'There were' }, '**thirty passengers** অনেক যাত্রী, তাই অতীতে was নয়, were। যেমন: There were twenty guests at the wedding.'),
        q('correct', 2, 'sva.there_is_are', { prompt: { en: 'Here is your documents.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Here are your documents.'] }, '**documents** বহুবচন; Here-এর পরে ক্রিয়া সেই নামের সঙ্গেই মেলে, তাই Here are। যেমন: Here are the keys.'),
        q('translate', 2, 'sva.there_is_are', { prompt: { bn: 'ক্লাসে চল্লিশজন ছাত্র আছে।' }, accept: ['There are forty students in the class.', 'There are 40 students in the class.', 'The class has forty students.'] }, '\'আছে\' বোঝাতে There দিয়ে শুরু করো; **forty students** বহুবচন, তাই There are। যেমন: There are seven days in a week.'),
        q('translate', 3, 'sva.there_is_are', { prompt: { bn: 'রাস্তায় খুব ভিড় ছিল।' }, accept: ['There was a lot of traffic on the road.', 'There was heavy traffic on the road.', 'There was a big crowd on the road.', 'The road was very crowded.', 'The road was very busy.', 'There was a huge crowd on the road.', 'There was a large crowd on the road.', 'The road was crowded.'] }, '\'ছিল\' মানে অতীত; **traffic** বা a crowd একবচন ধরা হয়, তাই There was। যেমন: There was a lot of noise outside.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Subjects joined by and, with, or, nor', bn: 'and, with, or, nor দিয়ে জোড়া কর্তা' },
      minutes: 12,
      concepts: ['sva.joined_subjects'],
      learn: 'দুটো কর্তা জুড়লে ক্রিয়া কী হবে — জোড়ার শব্দের ওপর নির্ভর করে: **and** → বহুবচন (Ram and Shyam **are**); **with / along with / as well as / together with** → **প্রথম** কর্তার সঙ্গে; **or / nor / either…or / neither…nor** → **কাছের** কর্তার সঙ্গে।',
      why: '"The captain, **with** his players, **were** present", "Neither the teacher nor the students **was** there" — এই দুই ধরনের প্রশ্ন প্রায় প্রতিটা প্রতিযোগিতামূলক পরীক্ষায় থাকে। আর "**Bread and butter** is my breakfast" — and থাকলেও একবচন! — আরেকটা পুরোনো ফাঁদ।',
      concept: `বাংলায় "রাম **আর** শ্যাম যায়" — "রাম শ্যামের **সঙ্গে** যায়" — ক্রিয়া একই।

ইংরেজিতে তফাত:
- **and** দুজনকে সমান করে যোগ করে → দুজন → বহুবচন: Ram **and** Shyam **go**।
- **with** দ্বিতীয়জনকে "সঙ্গী" বানায় — আসল কর্তা প্রথমজন: Ram, **with** Shyam, **goes**।

কমা দেখলেই বোঝো — কমার মাঝের অংশটা "অতিরিক্ত", বাদ দিয়ে পড়ো।`,
      explain: `**তিন দল:**

| জোড়ার শব্দ | ক্রিয়া মেলে | উদাহরণ |
|---|---|---|
| **and** | বহুবচন | Rina **and** Mina **are** sisters. |
| **with, along with, together with, as well as, besides, in addition to, like** | **প্রথম** কর্তার সঙ্গে | The **captain**, with his players, **was** present. |
| **or, nor, either…or, neither…nor, not only…but also** | **কাছের** কর্তার সঙ্গে | Neither the teacher nor the **students were** there. |

**and-এর ব্যতিক্রম — একটাই জিনিস বা মানুষ বোঝালে একবচন:**
- **Bread and butter is** my breakfast. (একটা খাবার)
- **Rice and curry is** our daily meal.
- **Slow and steady wins** the race. (একটা ভাব)
- The **secretary and treasurer** (একজন) **is** here. — L1-09 দেখো।

**each / every + and → একবচন:**
- **Every** boy and girl **was** given a gift.
- **Each** man and woman **has** a vote.

**or / nor-এ বহুবচন কর্তাটা কাছে রাখা ভালো:**
- Either the manager or **the clerks are** responsible. (শুনতেও স্বাভাবিক)

**কৌশল:** জোড়ার শব্দটা আগে খুঁজে নাও। and হলে বহুবচন (যদি না একটাই জিনিস হয় বা each / every থাকে)। with / as well as হলে কমার মাঝের অংশ মুছে প্রথম কর্তা দেখো। or / nor হলে ক্রিয়ার ঠিক আগের কর্তা দেখো।

**অনুবাদের সময়:** "মন্ত্রী তাঁর সচিবদের নিয়ে এলেন" — The minister, with his secretaries, **has** arrived; "হয় তুমি নয় ও যাবে" — Either you or he **is** going; "ভাত আর ডাল আমাদের রোজের খাবার" — Rice and dal **is** our daily food।`,
      rules: [
        { formula: 'A and B → plural (unless one idea / each / every)', note: 'and দিয়ে জোড়া দুটো কর্তা — বহুবচন; একটাই জিনিস হলে একবচন।' },
        { formula: 'A with / as well as / along with B → verb agrees with A', note: 'with, as well as-এ প্রথম কর্তার সঙ্গে মেলে।' },
        { formula: 'A or / nor B → verb agrees with B', note: 'or, nor-এ কাছের কর্তার সঙ্গে মেলে।' },
      ],
      examples: [
        ex('রিনা আর মিনা দুই বোন।', 'Rina and Mina are sisters.', 'and — বহুবচন।'),
        ex('অধিনায়ক খেলোয়াড়দের নিয়ে উপস্থিত ছিলেন।', 'The captain, with his players, was present.', 'with — প্রথম কর্তা captain।'),
        ex('শিক্ষক এবং ছাত্ররা — কেউই ছিল না।', 'Neither the teacher nor the students were there.', 'nor — কাছের কর্তা students।'),
        ex('পাউরুটি-মাখন আমার জলখাবার।', 'Bread and butter is my breakfast.', 'একটা খাবার — একবচন।'),
        ex('প্রত্যেক ছেলে আর মেয়েকে উপহার দেওয়া হল।', 'Every boy and girl was given a gift.', 'every + and — একবচন।'),
        ex('মা এবং বাচ্চারাও আসছে।', 'The mother, as well as her children, is coming.', 'as well as — প্রথম কর্তা mother।'),
      ],
      translate: [
        { bn: 'আমার বাবা আর মা কলকাতায় থাকেন।', en: 'My father and mother live in Kolkata.', note: 'and — বহুবচন।' },
        { bn: 'মন্ত্রী সচিবদের নিয়ে এসে পৌঁছেছেন।', en: 'The minister, with his secretaries, has arrived.', note: 'with — প্রথম কর্তা minister।' },
        { bn: 'হয় তুমি নয়তো সে দোষী।', en: 'Either you or he is guilty.' },
        { bn: 'ধীর ও স্থির লোকই জেতে।', en: 'Slow and steady wins the race.' },
      ],
      rightWrong: [
        { wrong: 'The teacher, along with his students, were present.', right: 'The teacher, along with his students, was present.', why: 'along with — প্রথম কর্তা teacher, একবচন।' },
        { wrong: 'Neither the manager nor the clerks was informed.', right: 'Neither the manager nor the clerks were informed.', why: 'nor — কাছের কর্তা clerks, বহুবচন।' },
        { wrong: 'Ram and his brother is coming.', right: 'Ram and his brother are coming.', why: 'and — দুজন, বহুবচন।' },
      ],
      mistakes: [
        { title: 'with-কে and ভাবা', body: '**The principal with the teachers are coming** — ভুল। with, along with, as well as কর্তা যোগ করে না; ক্রিয়া মেলে প্রথম কর্তার সঙ্গে: **The principal … is coming**।' },
        { title: 'and থাকলেই বহুবচন ভাবা', body: '**Bread and butter, rice and curry, slow and steady** — একটা জিনিস বা ভাব, তাই একবচন। আর **each / every … and …**-ও একবচন।' },
      ],
      realLife: 'অফিসের নোটিসে: **"The Director, along with the staff, is requested to attend."** খবরে: **"The Prime Minister and the Chief Minister were present."** তর্কে: **"Either you or I am wrong."**',
      revision: [
        'and → বহুবচন; ব্যতিক্রম: একটা জিনিস (bread and butter) বা each / every।',
        'with / along with / as well as → প্রথম কর্তার সঙ্গে।',
        'or / nor / either…or / neither…nor → কাছের কর্তার সঙ্গে।',
        'কমার মাঝের অংশ বাদ দিয়ে পড়ো।',
      ],
      items: [
        q('mcq', 1, 'sva.joined_subjects', { prompt: { en: 'Ravi and Raju ___ good friends.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'was'], answer: 1, whyWrong: ['and — দুজন, বহুবচন।', null, 'and — দুজন, বহুবচন।'] }, '**and** দিয়ে Ravi আর Raju দুজনকে জোড়া হয়েছে, মানে বহুবচন কর্তা; তাই are। যেমন: Mita and Rina are sisters.'),
        q('mcq', 1, 'sva.joined_subjects', { prompt: { en: 'The teacher, with her students, ___ going on a trip.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'with — প্রথম কর্তা teacher।', 'with — প্রথম কর্তা teacher।'] }, '**with her students** শুধু সঙ্গে কারা তা বলছে; আসল কর্তা The teacher একজন, তাই is। যেমন: The man, with his dogs, walks daily.'),
        q('mcq', 2, 'sva.joined_subjects', { prompt: { en: 'Neither Ravi nor his friends ___ come yet.', bn: 'কাছের কর্তা দেখে ক্রিয়া বাছো।' }, options: ['has', 'have', 'is'], answer: 1, whyWrong: ['কাছের কর্তা friends — বহুবচন।', null, 'এখানে present perfect — have।'] }, 'nor — friends — have — মিলটা মনে রাখো।'),
        q('mcq', 2, 'sva.joined_subjects', { prompt: { en: 'Rice and fish ___ the favourite food of Bengalis.', bn: 'একটা খাবার বোঝাচ্ছে — ক্রিয়া বাছো।' }, options: ['is', 'are', 'have'], answer: 0, whyWrong: [null, 'একটা খাবার — একবচন।', 'এখানে be লাগবে।'] }, 'মাছ-ভাত এখানে একসঙ্গে একটাই খাবার, পরে the favourite food একবচন; তাই **is**। যেমন: Bread and butter is my breakfast.'),
        q('mcq', 3, 'sva.joined_subjects', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Every man and woman have a right to vote.', 'Every man and woman has a right to vote.', 'Every men and women has a right to vote.'], answer: 1, whyWrong: ['every + and — একবচন।', null, 'every-র পরে একবচন বিশেষ্য।'] }, 'every … and — has — মিলটা মনে রাখো।'),
        q('mcq', 3, 'sva.joined_subjects', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Either you or I am wrong.', 'Either you or I are wrong.', 'Either you or I is wrong.'], answer: 0, whyWrong: [null, 'কাছের কর্তা I — am।', 'I-এর সঙ্গে is নয়।'] }, '**Either … or** থাকলে ক্রিয়া মেলে কাছের কর্তার সঙ্গে; কাছে আছে I, তাই am। যেমন: Either he or I am going.'),
        q('fill', 1, 'sva.joined_subjects', { prompt: { en: 'My father and my uncle ___ farmers. (is / are)', bn: '"আমার বাবা আর কাকা কৃষক।"' }, accept: ['are'], options: ['are', 'is'] }, 'বাবা **and** কাকা, দুজন আলাদা মানুষ; তাই বহুবচন are, farmers-ও বহুবচন। যেমন: My aunt and my mother are teachers.'),
        q('fill', 2, 'sva.joined_subjects', { prompt: { en: 'The house, as well as the garden, ___ for sale. (is / are)', bn: 'as well as — প্রথম কর্তা দেখো।' }, accept: ['is'], options: ['is', 'are'] }, '**as well as** দিয়ে জোড়া অংশ কর্তার সংখ্যা বাড়ায় না; আসল কর্তা The house একটা, তাই is। যেমন: Ram, as well as his friends, is here.'),
        q('error', 2, 'sva.joined_subjects', { prompt: TAP, segments: ['The principal,', 'along with the teachers,', 'were present.'], wrong: 2, fix: 'was present.' }, '**along with the teachers** বাড়তি খবর; কর্তা The principal একজন, তাই were নয়, was। যেমন: The captain, along with his men, has arrived.'),
        q('error', 3, 'sva.joined_subjects', { prompt: TAP, segments: ['Neither the driver', 'nor the passengers', 'was hurt.'], wrong: 2, fix: 'were hurt.' }, '**Neither … nor**-এ কাছের কর্তার সঙ্গে ক্রিয়া মেলে; কাছে passengers বহুবচন, তাই were। যেমন: Neither I nor my friends were late.'),
        q('correct', 2, 'sva.joined_subjects', { prompt: { en: 'Ram and his brother is coming.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Ram and his brother are coming.'] }, 'Ram **and** his brother দুজন মানুষ, তাই is নয়, are। যেমন: Sita and her mother are cooking.'),
        q('translate', 2, 'sva.joined_subjects', { prompt: { bn: 'আমার বাবা আর মা কলকাতায় থাকেন।' }, accept: ['My father and mother live in Kolkata.', 'My father and my mother live in Kolkata.', 'My parents live in Kolkata.', 'My mother and father live in Kolkata.'] }, 'বাবা আর মা দুজন, **and** দিয়ে জোড়া কর্তা বহুবচন; তাই live-এ s বসবে না। যেমন: My uncle and aunt work in Durgapur.'),
        q('translate', 3, 'sva.joined_subjects', { prompt: { bn: 'হয় তুমি নয়তো সে দোষী।' }, accept: ['Either you or he is guilty.', 'Either you or she is guilty.', 'Either you or he is at fault.', 'Either you or she is at fault.', 'Either he or you are guilty.', 'Either she or you are guilty.'] }, '\'হয় … নয়তো …\' হলো **Either … or**; ক্রিয়া কাছের কর্তা he বা she দেখে is। যেমন: Either you or Rahim has the key.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Each, everyone, nobody and collective nouns', bn: 'Each, everyone, nobody ও সমষ্টিবাচক বিশেষ্যের মিল' },
      minutes: 12,
      concepts: ['sva.indefinite_collective'],
      learn: '**everyone, everybody, someone, nobody, no one, anyone, each, either, neither** — অর্থে অনেকজন মনে হলেও ব্যাকরণে **একবচন**। আর সমষ্টিবাচক বিশেষ্য (team, family, committee) — দল হিসেবে একসঙ্গে কাজ করলে **একবচন**, সদস্যরা আলাদা আলাদা হলে **বহুবচন**। police, cattle, people — সবসময় বহুবচন।',
      why: '"**Everyone are** present", "**Each** of the boys **have**", "**The police has** arrested" — বাংলার "সবাই" থেকে বহুবচন মনে হয়, তাই ভুল হয়। পরীক্ষায় **"The jury were divided in their opinion"** ধরনের প্রশ্নও নিয়মিত আসে।',
      concept: `বাংলায় "**সবাই** এসেছে" — মনে হয় অনেকজন, বহুবচন।
ইংরেজিতে "everyone" = every + one — **প্রত্যেক একজন** → একবচন: Everyone **has** come।

সমষ্টিবাচক বিশেষ্য:
- "পরিবারটা বড়" — পরিবার একটা ইউনিট → The family **is** large.
- "পরিবারের লোকেরা নানা মতের" → The family **are** divided in their views.`,
      explain: `**সবসময় একবচন:**

| শব্দ | উদাহরণ |
|---|---|
| everyone, everybody, everything | Everyone **is** here. Everything **is** ready. |
| someone, somebody, something | Someone **has** taken my pen. |
| no one, nobody, nothing | Nobody **knows** the answer. |
| anyone, anybody | **Is** anyone there? |
| each, either, neither (+ of + বহুবচন) | **Each of** the boys **has** a bat. **Neither of** them **is** guilty. |

**সর্বনাম মেলানো:** Everyone must bring **his or her** / **their** ID. (আধুনিক ইংরেজিতে their চলে; পরীক্ষায় his or her নিরাপদ)

**সমষ্টিবাচক বিশেষ্য (team, family, committee, jury, class, audience, government):**

| অর্থ | ক্রিয়া | উদাহরণ |
|---|---|---|
| একসঙ্গে, একটা ইউনিট | একবচন | The **committee has** taken a decision. |
| সদস্যরা আলাদা, মতভেদ | বহুবচন | The **committee are** divided in their opinion. |

সংকেত: **divided, disagree, their** থাকলে সাধারণত বহুবচন।

**সবসময় বহুবচন:**
- **police, cattle, people, poultry, gentry, clergy**
- The police **have** arrested the thief. The cattle **are** grazing.

**the + বিশেষণ = বহুবচন** (L1-09): The rich **are** …

**কৌশল:** "one / body / thing" দিয়ে শেষ হওয়া শব্দ দেখলেই একবচন। সমষ্টিবাচক বিশেষ্যে দেখো — একমত হয়ে একটা কাজ (decision, verdict) না নিজেদের মধ্যে ভাগ (divided, quarrel)।

**অনুবাদের সময়:** "সবাই উপস্থিত" — Everyone **is** present; "কেউ জানে না" — Nobody **knows**; "পুলিশ চোরকে ধরেছে" — The police **have** caught the thief; "দল জিতেছে" — The team **has** won।

**পরীক্ষার ফাঁদ:** প্রশ্নকর্তারা জানেন যে বাংলায় "সবাই", "প্রত্যেকে", "কেউ" শুনলে আমরা অনেকজনের ছবি দেখি। তাই everyone, each, nobody-র পরে are বা have বসিয়ে প্রশ্ন বানান। মনে রাখো — এই শব্দগুলো প্রত্যেককে আলাদা আলাদা করে একজন হিসেবে গোনে, তাই ক্রিয়া একবচন। উল্টো দিকে police আর cattle দেখতে একবচন হলেও বহুবচন — এখানে প্রশ্নকর্তারা is বা has বসিয়ে ফাঁদ পাতেন।

**সমষ্টিবাচক বিশেষ্যে দ্বিধা হলে:** বাক্যে their, themselves বা divided থাকলে বহুবচন; its বা একটাই সিদ্ধান্তের কথা থাকলে একবচন। পরীক্ষার বেশিরভাগ প্রশ্নে এই সংকেতগুলোর একটা থাকেই।`,
      rules: [
        { formula: 'everyone / nobody / someone / each / either / neither → singular', note: 'everyone, nobody, each — একবচন ক্রিয়া।' },
        { formula: 'collective noun: as one unit → singular · members separately → plural', note: 'দল একসঙ্গে একবচন; সদস্যরা আলাদা হলে বহুবচন।' },
        { formula: 'police, cattle, people → always plural', note: 'police, cattle, people সবসময় বহুবচন।' },
      ],
      examples: [
        ex('সবাই উপস্থিত।', 'Everyone is present.', 'everyone — একবচন।'),
        ex('কেউ উত্তরটা জানে না।', 'Nobody knows the answer.', 'nobody — একবচন।'),
        ex('ছেলেদের প্রত্যেকের একটা ব্যাট আছে।', 'Each of the boys has a bat.', 'each of — একবচন।'),
        ex('কমিটি সিদ্ধান্ত নিয়েছে।', 'The committee has taken a decision.', 'একসঙ্গে — একবচন।'),
        ex('জুরিরা নিজেদের মধ্যে একমত নয়।', 'The jury are divided in their opinion.', 'সদস্যরা আলাদা — বহুবচন।'),
        ex('পুলিশ চোরটাকে ধরেছে।', 'The police have caught the thief.', 'police — সবসময় বহুবচন।'),
      ],
      translate: [
        { bn: 'কেউ আমার কলম নিয়েছে।', en: 'Someone has taken my pen.', note: 'someone — একবচন।' },
        { bn: 'গরুগুলো মাঠে চরছে।', en: 'The cattle are grazing in the field.', note: 'cattle — বহুবচন।' },
        { bn: 'আমাদের দল ম্যাচ জিতেছে।', en: 'Our team has won the match.' },
        { bn: 'দুজনের কেউই দোষী নয়।', en: 'Neither of them is guilty.' },
      ],
      rightWrong: [
        { wrong: 'Everyone are waiting for you.', right: 'Everyone is waiting for you.', why: 'everyone — একবচন।' },
        { wrong: 'Each of the students have a laptop.', right: 'Each of the students has a laptop.', why: 'each of — একবচন।' },
        { wrong: 'The police has arrested the culprit.', right: 'The police have arrested the culprit.', why: 'police — সবসময় বহুবচন।' },
      ],
      mistakes: [
        { title: '"সবাই" থেকে বহুবচন', body: '**Everybody are, Everyone have** — বাংলার "সবাই"-এর প্রভাব। ইংরেজিতে everyone, everybody একবচন: **Everybody is, Everyone has**।' },
        { title: 'police-কে একবচন ভাবা', body: '**The police is coming, The police has** — ভুল। police মানে পুলিশবাহিনীর লোকেরা — সবসময় বহুবচন: **The police are coming.** একজনকে বোঝাতে: **a policeman / a police officer**।' },
      ],
      realLife: 'নোটিসে: **"Everyone is requested to keep silence."** খবরে: **"The police have registered a case."** খেলায়: **"India has won the toss."** (দল একসঙ্গে)',
      revision: [
        'everyone, nobody, someone, anyone, each, either, neither — একবচন।',
        'সমষ্টিবাচক — একসঙ্গে একবচন, সদস্যরা আলাদা হলে বহুবচন।',
        'police, cattle, people — সবসময় বহুবচন।',
        'সংকেত: divided, their থাকলে সমষ্টিবাচক বহুবচন।',
      ],
      items: [
        q('mcq', 1, 'sva.indefinite_collective', { prompt: { en: 'Everyone ___ happy today.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'everyone — একবচন।', 'everyone — একবচন, আর today-তে বর্তমান।'] }, '**Everyone** মানে প্রত্যেকে; অনেকের কথা হলেও ইংরেজিতে একবচন ধরা হয়, তাই is। যেমন: Everyone is ready now.'),
        q('mcq', 1, 'sva.indefinite_collective', { prompt: { en: 'The police ___ searching the house.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'has'], answer: 1, whyWrong: ['police — বহুবচন।', null, 'এখানে be লাগবে, আর police বহুবচন।'] }, '**police** দেখতে একবচন, কিন্তু পুলিশ বাহিনীর লোকজন বোঝায় বলে বহুবচন ক্রিয়া are বসে। যেমন: The police are on the way.'),
        q('mcq', 2, 'sva.indefinite_collective', { prompt: { en: 'Each of the players ___ a new jersey.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['have', 'has', 'are'], answer: 1, whyWrong: ['each of — একবচন।', null, 'এখানে has লাগবে।'] }, '**Each of** মানে প্রত্যেকে আলাদা করে; কর্তা Each একবচন, players দেখে ভুল কোরো না, তাই has। যেমন: Each of the rooms has a fan.'),
        q('mcq', 2, 'sva.indefinite_collective', { prompt: { en: 'Nobody ___ the answer.', bn: '"কেউ উত্তরটা জানে না।"' }, options: ['know', 'knows', 'don\'t know'], answer: 1, whyWrong: ['nobody — একবচন।', null, 'nobody নিজেই না-বাচক।'] }, '**Nobody** একবচন, তাই knows; এর মধ্যেই \'না\' আছে, তাই আবার don\'t বসে না। যেমন: Nobody likes dirty water.'),
        q('mcq', 3, 'sva.indefinite_collective', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The jury is divided in their opinions.', 'The jury are divided in their opinions.', 'The jury has divided in their opinions.'], answer: 1, whyWrong: ['divided, their — সদস্যরা আলাদা, বহুবচন।', null, 'ক্রিয়ার রূপ ভুল।'] }, '**their opinions** বলছে সদস্যদের আলাদা আলাদা মত; সদস্যদের আলাদা করে ভাবলে jury-র সঙ্গে সাধারণত are। যেমন: The family are arguing among themselves.'),
        q('mcq', 3, 'sva.indefinite_collective', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The cattle is grazing.', 'The cattles are grazing.', 'The cattle are grazing.'], answer: 2, whyWrong: ['cattle — বহুবচন।', 'cattle-এ s হয় না।', null] }, '**cattle** (গবাদি পশু) নিজেই বহুবচন; শেষে s বসে না, কিন্তু ক্রিয়া are। যেমন: The cattle are in the field.'),
        q('fill', 1, 'sva.indefinite_collective', { prompt: { en: 'Somebody ___ at the door. (is / are)', bn: '"দরজায় কেউ এসেছে।"' }, accept: ['is'], options: ['is', 'are'] }, '**Somebody** মানে কোনো একজন, তাই একবচন ক্রিয়া is। যেমন: Somebody is calling you.'),
        q('fill', 2, 'sva.indefinite_collective', { prompt: { en: 'Our team ___ won the cup. (has / have)', bn: '"আমাদের দল কাপ জিতেছে।" — দল একসঙ্গে।' }, accept: ['has'], options: ['has', 'have'] }, 'গোটা দল একসঙ্গে একটা কাজ করেছে, কাপ জিতেছে; তখন **team** একটা জিনিস ধরে has। যেমন: The committee has taken a decision.'),
        q('error', 2, 'sva.indefinite_collective', { prompt: TAP, segments: ['Everybody', 'have finished', 'the work.'], wrong: 1, fix: 'has finished' }, '**Everybody** শুনতে অনেক মনে হলেও একবচন; তাই have নয়, has। যেমন: Everybody has a mobile phone now.'),
        q('error', 3, 'sva.indefinite_collective', { prompt: TAP, segments: ['Neither of', 'the two answers', 'are correct.'], wrong: 2, fix: 'is correct.' }, '**Neither of** মানে দুটোর কোনোটাই নয়; আনুষ্ঠানিক ইংরেজিতে একে একবচন ধরে is বলা হয়। যেমন: Neither of the roads is safe.'),
        q('correct', 2, 'sva.indefinite_collective', { prompt: { en: 'The police has arrested the culprit.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The police have arrested the culprit.'] }, '**police** বহুবচন হিসেবে ধরা হয়, তাই has নয়, have। যেমন: The police have closed the road.'),
        q('translate', 2, 'sva.indefinite_collective', { prompt: { bn: 'কেউ আমার কলম নিয়েছে।' }, accept: ['Someone has taken my pen.', 'Somebody has taken my pen.', 'Someone took my pen.', 'Somebody took my pen.'] }, '\'কেউ\' হলো **Someone** বা Somebody, একবচন; কলম এখন নেই, সেই ফল বোঝাতে has taken। যেমন: Someone has opened the door.'),
        q('translate', 3, 'sva.indefinite_collective', { prompt: { bn: 'দুজনের কেউই দোষী নয়।' }, accept: ['Neither of them is guilty.', 'Neither of the two is guilty.', 'Neither is guilty.', 'Neither of them is at fault.'] }, '\'দুজনের কেউই না\' হলো **Neither of them**, সঙ্গে একবচন is; neither-এ \'না\' আছে, তাই আর not নয়। যেমন: Neither of them is absent.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'News, mathematics, amounts and pairs', bn: 'News, mathematics, পরিমাণ ও জোড়া জিনিসের মিল' },
      minutes: 12,
      concepts: ['sva.plural_looking'],
      learn: 'কিছু শব্দ s দিয়ে শেষ হলেও **একবচন**: **news, mathematics, physics, economics, politics** (বিষয় হিসেবে), **measles, diabetes**। **সময়, দূরত্ব, টাকার পরিমাণ** একটা মোট হিসেবে **একবচন**: Ten kilometres **is** a long way। আর দুই অংশের জিনিস — **scissors, trousers, spectacles** — **বহুবচন**, কিন্তু **a pair of** দিলে একবচন।',
      why: '"The news **are** good", "Mathematics **are** my favourite subject", "Five hundred rupees **are** not enough", "My trousers **is** torn" — এই চার ধরনের প্রশ্ন error spotting-এ এত বেশি আসে যে এগুলো আলাদা করে মুখস্থ রাখা দরকার।',
      concept: `বাংলায় "খবরটা ভালো" — একটা খবর। ইংরেজিতে **news** দেখতে বহুবচন, কিন্তু একবচন: The news **is** good।

"পাঁচশো টাকা যথেষ্ট নয়" — বাংলায়ও আমরা টাকাটাকে একটা মোট অঙ্ক ভাবি। ইংরেজিতে তাই: Five hundred rupees **is** not enough।

আর "আমার প্যান্ট ছিঁড়ে গেছে" — বাংলায় একটা প্যান্ট; ইংরেজিতে **trousers** দুই পায়ের জন্য বহুবচন: My trousers **are** torn।`,
      explain: `**s থাকলেও একবচন:**

| ধরন | শব্দ | উদাহরণ |
|---|---|---|
| খবর | news | The news **is** true. (✗ a news → **a piece of news**) |
| বিষয় | mathematics, physics, economics, civics, statistics (বিষয় হিসেবে) | Physics **is** difficult. |
| রোগ | measles, mumps, diabetes, rabies | Measles **is** infectious. |
| খেলা | billiards, athletics | Billiards **is** played on a table. |
| দেশ / বইয়ের নাম | the United States, Gulliver's Travels | The United States **is** a big country. |

**পরিমাণ মোট হিসেবে → একবচন:**
- **Ten years is** a long time.
- **Five kilometres is** too far to walk.
- **Two thousand rupees is** a big amount for him.

**জোড়া জিনিস → বহুবচন:**
**scissors, trousers, jeans, spectacles, glasses, pants, shorts, tongs**
- My **spectacles are** broken. The **scissors are** sharp.
- কিন্তু **a pair of**: A **pair of** scissors **is** on the table.

**বহুবচন দেখতে না হলেও বহুবচন:** **people, police, cattle** (part 4)।

**গোনা যায় না, তাই একবচন:** **information, furniture, luggage, advice, equipment** — The information **is** correct. (✗ informations)

**কৌশল:** -ics দিয়ে শেষ হওয়া বিষয়, news আর রোগের নাম দেখলে একবচন। সংখ্যা + একক (years, rupees, km) মোট বোঝালে একবচন। দুই পায়ে / দুই চোখে পরা জিনিস হলে বহুবচন — যদি না "a pair of" থাকে।

**অনুবাদের সময়:** "খবরটা সত্যি" — The news **is** true; "অঙ্ক আমার প্রিয় বিষয়" — Mathematics **is** my favourite subject; "আমার চশমা ভেঙে গেছে" — My spectacles **are** broken। বাংলায় চশমা, কাঁচি, প্যান্ট একটা জিনিস হলেও ইংরেজিতে এরা দুই অংশের, তাই বহুবচন।`,
      rules: [
        { formula: 'news, mathematics, physics, measles → singular', note: 'news, -ics বিষয় আর কিছু রোগ — s থাকলেও একবচন।' },
        { formula: 'amount as a whole (ten years, five km, 500 rupees) → singular', note: 'সময়, দূরত্ব, টাকা মোট হিসেবে একবচন।' },
        { formula: 'scissors, trousers, spectacles → plural · a pair of … → singular', note: 'জোড়া জিনিস বহুবচন; a pair of দিলে একবচন।' },
      ],
      examples: [
        ex('খবরটা সত্যি।', 'The news is true.', 'news — একবচন।'),
        ex('অঙ্ক আমার প্রিয় বিষয়।', 'Mathematics is my favourite subject.', 'বিষয় — একবচন।'),
        ex('হাম ছোঁয়াচে রোগ।', 'Measles is an infectious disease.', 'রোগ — একবচন।'),
        ex('দশ বছর অনেক লম্বা সময়।', 'Ten years is a long time.', 'মোট সময় — একবচন।'),
        ex('আমার চশমা ভেঙে গেছে।', 'My spectacles are broken.', 'জোড়া জিনিস — বহুবচন।'),
        ex('টেবিলে একটা কাঁচি আছে।', 'A pair of scissors is on the table.', 'a pair of — একবচন।'),
      ],
      translate: [
        { bn: 'পাঁচশো টাকা যথেষ্ট নয়।', en: 'Five hundred rupees is not enough.', note: 'মোট টাকা — একবচন।' },
        { bn: 'আমার প্যান্ট ছিঁড়ে গেছে।', en: 'My trousers are torn.', note: 'trousers — বহুবচন।' },
        { bn: 'অর্থনীতি একটা কঠিন বিষয়।', en: 'Economics is a difficult subject.' },
        { bn: 'তথ্যটা ঠিক।', en: 'The information is correct.' },
      ],
      rightWrong: [
        { wrong: 'The news are very good.', right: 'The news is very good.', why: 'news — একবচন।' },
        { wrong: 'Physics are my favourite subject.', right: 'Physics is my favourite subject.', why: 'বিষয় — একবচন।' },
        { wrong: 'His trousers is too long.', right: 'His trousers are too long.', why: 'trousers — বহুবচন।' },
      ],
      mistakes: [
        { title: 's দেখেই বহুবচন', body: '**news, mathematics, physics, measles** — s দিয়ে শেষ, কিন্তু একবচন। আর **a news** বলে না — **a piece of news** বা শুধু **news**।' },
        { title: 'টাকা আর দূরত্বে বহুবচন', body: '**Twenty kilometres are a long way** — ভুল। মোট দূরত্ব একটা পরিমাণ — **is**। একইভাবে **Ten thousand rupees is** a good salary for a fresher।' },
      ],
      realLife: 'খবর দিতে: **"The news is shocking."** দর-দাম করতে: **"Two hundred rupees is too much for this."** দোকানে: **"These jeans are too tight. Do you have a bigger pair?"**',
      revision: [
        'news, -ics বিষয়, measles, diabetes — একবচন।',
        'মোট সময় / দূরত্ব / টাকা — একবচন: Ten years is।',
        'scissors, trousers, spectacles — বহুবচন; a pair of — একবচন।',
        'information, furniture, luggage, advice — একবচন, s হয় না।',
      ],
      items: [
        q('mcq', 1, 'sva.plural_looking', { prompt: { en: 'The news ___ not true.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'news — একবচন।', 'news — একবচন।'] }, '**news** শেষে s থাকলেও বহুবচন নয়, গোনা যায় না; তাই is। যেমন: This news is very good.'),
        q('mcq', 1, 'sva.plural_looking', { prompt: { en: 'My glasses ___ on the table.', bn: '"আমার চশমা টেবিলে।"' }, options: ['is', 'are', 'has'], answer: 1, whyWrong: ['glasses (চশমা) — বহুবচন।', null, 'এখানে be লাগবে।'] }, 'চশমা **glasses**-এর দুটো কাচ, ইংরেজিতে সবসময় বহুবচন; তাই are। যেমন: My shoes are new, and my spectacles are too.'),
        q('mcq', 2, 'sva.plural_looking', { prompt: { en: 'Economics ___ my favourite subject.', bn: 'ঠিক ক্রিয়াটা বাছো।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'বিষয় হিসেবে একবচন।', 'বিষয় হিসেবে একবচন।'] }, '**Economics** (অর্থনীতি) শেষে s থাকলেও একটা বিষয়ের নাম, তাই is। যেমন: Physics is difficult for him.'),
        q('mcq', 2, 'sva.plural_looking', { prompt: { en: 'Fifty kilometres ___ too far to walk.', bn: 'মোট দূরত্ব — ক্রিয়া বাছো।' }, options: ['is', 'are', 'were'], answer: 0, whyWrong: [null, 'মোট দূরত্ব — একবচন।', 'মোট দূরত্ব — একবচন।'] }, 'পঞ্চাশ কিলোমিটার আলাদা আলাদা নয়, পুরো একটা দূরত্ব হিসেবে ভাবা হচ্ছে; তাই **is**। যেমন: Ten miles is a long walk.'),
        q('mcq', 3, 'sva.plural_looking', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['A pair of shoes are under the bed.', 'A pair of shoes is under the bed.', 'A pairs of shoes is under the bed.'], answer: 1, whyWrong: ['a pair of — একবচন।', null, 'pair-এ s হবে না।'] }, 'a pair of — is — মিলটা মনে রাখো।'),
        q('mcq', 3, 'sva.plural_looking', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['All the informations are correct.', 'All the information is correct.', 'All the information are correct.'], answer: 1, whyWrong: ['information-এ s হয় না।', null, 'information — একবচন।'] }, '**information** গোনা যায় না; তাই শেষে s বসে না, আর All থাকলেও ক্রিয়া is। যেমন: All the furniture is new.'),
        q('fill', 1, 'sva.plural_looking', { prompt: { en: 'Measles ___ a dangerous disease. (is / are)', bn: '"হাম একটা বিপজ্জনক রোগ।"' }, accept: ['is'], options: ['is', 'are'] }, '**Measles** (হাম) দেখতে বহুবচন, কিন্তু একটা রোগের নাম; তাই is। যেমন: Mumps is common among children.'),
        q('fill', 2, 'sva.plural_looking', { prompt: { en: 'These scissors ___ very sharp. (is / are)', bn: '"এই কাঁচিটা খুব ধারালো।"' }, accept: ['are'], options: ['are', 'is'] }, '**scissors**-এর দুটো ফলা, ইংরেজিতে একটা কাঁচিকেও বহুবচন ধরে: these … are। যেমন: My jeans are wet.'),
        q('error', 2, 'sva.plural_looking', { prompt: TAP, segments: ['Mathematics', 'are', 'not difficult for me.'], wrong: 1, fix: 'is' }, '**Mathematics** শেষে s থাকলেও একটা বিষয়, তাই are নয়, is। যেমন: Politics is an interesting subject.'),
        q('error', 3, 'sva.plural_looking', { prompt: TAP, segments: ['Ten thousand rupees', 'are a good salary', 'for a fresher.'], wrong: 1, fix: 'is a good salary' }, 'দশ হাজার টাকা এখানে নোট গোনা নয়, একটা মোট বেতন; তাই **is**। যেমন: Two thousand rupees is a big amount.'),
        q('correct', 2, 'sva.plural_looking', { prompt: { en: 'His trousers is too long.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['His trousers are too long.', 'His pair of trousers is too long.'] }, '**trousers**-এর দুটো পা, তাই সবসময় বহুবচন: are; তবে a pair of trousers বললে is। যেমন: These pyjamas are loose.'),
        q('translate', 2, 'sva.plural_looking', { prompt: { bn: 'পাঁচশো টাকা যথেষ্ট নয়।' }, accept: ['Five hundred rupees is not enough.', '500 rupees is not enough.', 'Rs 500 is not enough.', 'Five hundred rupees is not sufficient.', '500 rupees is not sufficient.'] }, 'পাঁচশো টাকা একটা মোট অঙ্ক হিসেবে ভাবা হচ্ছে, তাই ক্রিয়া **is**। যেমন: Fifty rupees is too little.'),
        q('translate', 3, 'sva.plural_looking', { prompt: { bn: 'অঙ্ক আমার প্রিয় বিষয়।' }, accept: ['Mathematics is my favourite subject.', 'Maths is my favourite subject.', 'Math is my favourite subject.', 'Mathematics is my favorite subject.', 'My favourite subject is Mathematics.', 'My favourite subject is Maths.', 'My favourite subject is Math.'] }, '\'অঙ্ক\' হলো **Mathematics** বা Maths; শেষে s থাকলেও একটা বিষয়ের নাম, তাই is। যেমন: Maths is easy for her.'),
      ],
    }),
  ],
};
