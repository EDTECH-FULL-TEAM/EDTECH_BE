'use strict';

/**
 * L0-10 Basic Prepositions. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: place (in, on, under, at), time (in, on, at), to / from / with / by, and how Bengali case endings
 * (-e, -te, -r, -ke, -theke, -diye) map to prepositions. Fixed prepositions after verbs/adjectives → L3.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L0-10-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L0-10',
  level: 0,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'জায়গার preposition (in, on, under, at), সময়ের preposition (in, on, at), to / from / with / by, আর বাংলা বিভক্তি (-এ, -তে, -র, -কে, থেকে, দিয়ে) থেকে কোন preposition বসবে।',
    en: 'Prepositions of place and time, to / from / with / by, and Bengali case endings into prepositions.',
  },
  prerequisites: ['L0-09'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'In, on, under, at for places', bn: 'জায়গার preposition: in, on, under, at' },
      minutes: 12,
      concepts: ['prep.place_basic'],
      learn: 'কোনো কিছু **কোথায়** আছে বলতে ইংরেজিতে ছোট শব্দ লাগে: **in** (ভেতরে), **on** (ওপরে, ছুঁয়ে), **under** (নিচে), **at** (নির্দিষ্ট বিন্দুতে)। এই পাঠে এই চারটের তফাত শিখব।',
      why: 'বাংলায় "ঘরে", "টেবিলে", "স্টেশনে" — সব জায়গায় একই "-এ"। ইংরেজিতে কোথাও in, কোথাও on, কোথাও at। ভুল preposition-এ মানে বদলে যায়, আর পরীক্ষায় preposition-এর প্রশ্ন প্রতিবার থাকে।',
      concept: `বাংলা: "বইটা **ব্যাগে**।" "বইটা **টেবিলে**।" "আমি **স্টেশনে**।" — তিন জায়গাতেই "-এ"।
ইংরেজি: "The book is **in** the bag." "The book is **on** the table." "I am **at** the station."

ভাবো একটা ছবির মতো: জিনিসটা কোনো কিছুর **ভেতরে** (in), **গায়ে বা ওপরে** (on), নাকি একটা **বিন্দু বা ঠিকানায়** (at)?`,
      explain: `**চারটে মূল preposition:**

| Preposition | মানে | উদাহরণ |
|---|---|---|
| **in** | ভেতরে, ঘেরা জায়গায় | in the box, in the room, in Kolkata, in India |
| **on** | ওপরে, গায়ে লেগে | on the table, on the wall, on the floor, on the road |
| **under** | নিচে | under the bed, under the tree |
| **at** | নির্দিষ্ট বিন্দু, ঠিকানা | at the door, at the station, at home, at 12 Park Street |

**বড় জায়গায় in, ছোট বিন্দুতে at:**
- I live **in** Kolkata. (শহর — ঘেরা বড় জায়গা)
- I am waiting **at** the bus stop. (একটা বিন্দু)

**কিছু বাঁধা ব্যবহার:**
- **at** home, **at** school, **at** work, **at** the office
- **in** the sky, **in** the newspaper, **in** a car / taxi
- **on** a bus / train / bike, **on** the first floor, **on** page 10

**মনে রাখার কৌশল:** নিজেকে জিজ্ঞেস করো — জিনিসটা কি চারদিক থেকে ঘেরা? তাহলে in। একটা পৃষ্ঠের ওপর ছুঁয়ে আছে? তাহলে on। আর শুধু একটা জায়গার নাম বা ঠিকানা, যেখানে দেখা করা যায়? তাহলে at। বাংলার "-এ / -তে" দেখে নয়, জিনিসটার অবস্থান কল্পনা করে বাছো। প্রথম দিকে প্রতিটা বাক্যের আগে মনে মনে ছবিটা আঁকো — কয়েক দিনের অনুশীলনে এটা আপনা থেকেই হবে।`,
      rules: [
        { formula: 'in = inside · on = on a surface · under = below · at = a point', note: 'ভেতরে in, ওপরে / গায়ে on, নিচে under, নির্দিষ্ট বিন্দু বা ঠিকানায় at।' },
        { formula: 'in + city / country · at + a point (station, door, home)', note: 'শহর-দেশে in; স্টেশন, দরজা, বাড়িতে at।' },
      ],
      examples: [
        ex('বইটা ব্যাগের ভেতরে।', 'The book is in the bag.', 'ভেতরে — in।'),
        ex('ছবিটা দেয়ালে।', 'The picture is on the wall.', 'দেয়ালের গায়ে — on।'),
        ex('বিড়ালটা খাটের নিচে।', 'The cat is under the bed.', 'নিচে — under।'),
        ex('আমি স্টেশনে অপেক্ষা করছি।', 'I am waiting at the station.', 'নির্দিষ্ট জায়গা — at।'),
        ex('সে কলকাতায় থাকে।', 'She lives in Kolkata.', 'শহর — in।'),
        ex('বাবা বাড়িতে।', 'Father is at home.', 'at home — বাঁধা ব্যবহার, the নেই।'),
      ],
      translate: [
        { bn: 'চাবিটা আমার পকেটে।', en: 'The key is in my pocket.', note: 'পকেটের ভেতরে — in।' },
        { bn: 'কাপটা টেবিলে।', en: 'The cup is on the table.', note: 'টেবিলের ওপরে — on।' },
        { bn: 'ছেলেরা গাছের নিচে বসে আছে।', en: 'The boys are sitting under the tree.' },
        { bn: 'কেউ দরজায় দাঁড়িয়ে আছে।', en: 'Someone is standing at the door.' },
      ],
      rightWrong: [
        { wrong: 'The clock is in the wall.', right: 'The clock is on the wall.', why: 'দেয়ালের গায়ে — on।' },
        { wrong: 'I live at Kolkata.', right: 'I live in Kolkata.', why: 'শহরের নামে in।' },
        { wrong: 'He is in home now.', right: 'He is at home now.', why: 'বাঁধা ব্যবহার — at home।' },
      ],
      mistakes: [
        { title: 'সব "-এ"-কে in করা', body: 'বাংলার "-এ" দেখে সব জায়গায় **in** — "in the wall, in the table" — ভুল। ওপরে বা গায়ে হলে **on**: on the wall, on the table।' },
        { title: 'শহরের নামে at', body: '**at Kolkata, at India** — ভুল। শহর আর দেশ — **in**। at বসে ছোট নির্দিষ্ট জায়গায়: at the station, at the gate।' },
      ],
      realLife: 'ফোনে কাউকে বলো: **"I am at the bus stop."**, **"Your parcel is on the table."**, **"The file is in the drawer."** ঠিকানা: **"I live at 25, Station Road, in Bardhaman."**',
      revision: [
        'in — ভেতরে (in the bag, in Kolkata)।',
        'on — ওপরে বা গায়ে (on the table, on the wall)।',
        'under — নিচে (under the bed)।',
        'at — নির্দিষ্ট বিন্দু (at the station, at home)।',
      ],
      items: [
        q('mcq', 1, 'prep.place_basic', { prompt: { en: 'The pen is ___ the box.', bn: '"কলমটা বাক্সের ভেতরে।"' }, options: ['in', 'on', 'at'], answer: 0, whyWrong: [null, 'on মানে ওপরে — এখানে ভেতরে।', 'at বিন্দু বোঝায় — এখানে ভেতরে।'] }, 'কলমটা বাক্সের ভেতরে আছে, আর ভেতরে বোঝাতে **in**। যেমন: The money is in my pocket. (টাকাটা আমার পকেটে।)'),
        q('mcq', 1, 'prep.place_basic', { prompt: { en: 'The cup is ___ the table.', bn: '"কাপটা টেবিলের ওপরে।"' }, options: ['in', 'on', 'under'], answer: 1, whyWrong: ['টেবিলের ভেতরে নয়।', null, 'under মানে নিচে।'] }, 'কাপটা টেবিলের গা ছুঁয়ে ওপরে রাখা, তাই **on**। যেমন: The book is on the chair. (বইটা চেয়ারের ওপর।)'),
        q('mcq', 1, 'prep.place_basic', { prompt: { en: 'The dog is sleeping ___ the bed.', bn: '"কুকুরটা খাটের নিচে ঘুমোচ্ছে।"' }, options: ['on', 'under', 'at'], answer: 1, whyWrong: ['on মানে ওপরে।', null, 'at বিন্দু বোঝায়।'] }, 'খাটের নিচে ঘুমোচ্ছে, আর কিছুর নিচে বোঝাতে **under**। যেমন: The shoes are under the table. (জুতো টেবিলের নিচে।)'),
        q('mcq', 2, 'prep.place_basic', { prompt: { en: 'My uncle lives ___ Mumbai.', bn: 'ঠিকটা বাছো।' }, options: ['at', 'in', 'on'], answer: 1, whyWrong: ['শহরের নামে at নয়।', null, 'শহরের নামে on নয়।'] }, '**Mumbai** একটা বড় শহর; শহরের মধ্যে থাকা বোঝাতে সাধারণত **in**। যেমন: She works in Kolkata. (সে কলকাতায় কাজ করে।)'),
        q('mcq', 2, 'prep.place_basic', { prompt: { en: 'Wait for me ___ the bus stop.', bn: 'ঠিকটা বাছো।' }, options: ['in', 'on', 'at'], answer: 2, whyWrong: ['বাস স্টপের ভেতরে নয় — একটা বিন্দু।', 'বাস স্টপের ওপরে নয়।', null] }, '**bus stop** এখানে একটা নির্দিষ্ট জায়গা বা বিন্দু, যেখানে দাঁড়াবে, তাই **at**। যেমন: He is at the gate. (সে গেটে আছে।)'),
        q('mcq', 3, 'prep.place_basic', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The calendar is in the wall.', 'The calendar is on the wall.', 'The calendar is at the wall.'], answer: 1, whyWrong: ['দেয়ালের ভেতরে নয়।', null, 'দেয়ালের গায়ে ঝোলানো — on।'] }, 'ক্যালেন্ডার দেয়ালের গায়ে ঝোলে, আর কিছুর গায়ে লেগে থাকলে **on**। যেমন: There is a picture on the wall. (দেয়ালে একটা ছবি আছে।)'),
        q('fill', 1, 'prep.place_basic', { prompt: { en: 'The children are playing ___ the room.', bn: '"বাচ্চারা ঘরের ভেতরে খেলছে।"' }, accept: ['in'], options: ['in', 'on', 'at'] }, 'বাচ্চারা ঘরের চার দেয়ালের ভেতরে আছে, তাই **in**। যেমন: Father is in the kitchen. (বাবা রান্নাঘরে।)'),
        q('fill', 2, 'prep.place_basic', { prompt: { en: 'My mother is ___ home now.', bn: '"মা এখন বাড়িতে।"' }, accept: ['at'], options: ['at', 'in', 'on'] }, '"বাড়িতে আছে" বলতে **at home** বলা হয়, the ছাড়া। যেমন: I was at home yesterday. (আমি কাল বাড়িতে ছিলাম।)'),
        q('fill', 3, 'prep.place_basic', { prompt: { en: 'There is a fan ___ the ceiling.', bn: '"ছাদে একটা পাখা আছে।"' }, accept: ['on'], options: ['on', 'in', 'under'] }, 'পাখাটা ছাদের গায়ে লাগানো, তাই **on** the ceiling; নিচ থেকে দেখলেও under নয়। যেমন: There is a spider on the ceiling. (ছাদে একটা মাকড়সা।)'),
        q('error', 2, 'prep.place_basic', { prompt: TAP, segments: ['My brother', 'lives at', 'Delhi.'], wrong: 1, fix: 'lives in' }, '**Delhi** শহর; শহরে থাকা বোঝাতে সাধারণত at নয়, **lives in**। যেমন: We live in Siliguri. (আমরা শিলিগুড়িতে থাকি।)'),
        q('error', 3, 'prep.place_basic', { prompt: TAP, segments: ['The keys', 'are in', 'the table.'], wrong: 1, fix: 'are on' }, 'চাবি সাধারণত টেবিলের ভেতরে নয়, ওপরে রাখা থাকে, তাই **are on**। যেমন: The plates are on the table. (থালাগুলো টেবিলের ওপর।)'),
        q('translate', 1, 'prep.place_basic', { prompt: { bn: 'বিড়ালটা চেয়ারের নিচে।' }, accept: ['The cat is under the chair.'] }, '"নিচে" বোঝাতে **under**, আর সেটা the chair-এর আগে বসে; বাংলায় পরে বসে। যেমন: The ball is under the bed. (বলটা খাটের নিচে।)'),
        q('translate', 2, 'prep.place_basic', { prompt: { bn: 'সে এখন অফিসে।' }, accept: ['He is at the office now.', 'She is at the office now.', 'He is in the office now.', 'She is in the office now.', 'He is at work now.', 'She is at work now.'] }, 'অফিসে — at the office (in the office-ও চলে)।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'In, on, at for time', bn: 'সময়ের preposition: in, on, at' },
      minutes: 12,
      concepts: ['prep.time_in_on_at'],
      learn: 'সময় বলতেও একই তিনটে শব্দ: **at** (নির্দিষ্ট মুহূর্ত — at 10 o\'clock), **on** (দিন ও তারিখ — on Monday), **in** (বড় সময় — in June, in 2024, in the morning)। এই পাঠে কোনটা কোথায় বসে, তা শিখব।',
      why: 'বাংলায় "সোমবারে", "জুনে", "দশটায়" — সবই "-এ"। তাই ইংরেজিতে "in Monday", "on 10 o\'clock" — এমন ভুল খুব সাধারণ। চিঠি, আবেদন, মিটিংয়ের সময় জানাতে এই তিনটে শব্দ রোজ লাগে।',
      concept: `একটা উল্টো পিরামিড ভাবো — ওপরে সবচেয়ে বড় সময়, নিচে সবচেয়ে ছোট:

- **in** — মাস, বছর, ঋতু, শতাব্দী, দিনের অংশ (বড়)
- **on** — একটা দিন, একটা তারিখ (মাঝারি)
- **at** — ঘড়ির নির্দিষ্ট সময় (ছোট)

বাংলায় "জুনে, সোমবারে, দশটায়" — ইংরেজিতে **in** June, **on** Monday, **at** ten।`,
      explain: `**তিন ধাপ:**

| Preposition | কখন | উদাহরণ |
|---|---|---|
| **in** | মাস, বছর, ঋতু, দিনের অংশ, শতাব্দী | in June, in 2024, in summer, in the morning, in the evening |
| **on** | বার, তারিখ, বিশেষ দিন | on Monday, on 15 August, on my birthday, on Sunday morning |
| **at** | ঘড়ির সময়, মুহূর্ত, কিছু বাঁধা কথা | at 10 o'clock, at noon, at night, at midnight, at present |

**ব্যতিক্রম মুখস্থ রাখো:**
- in the morning / afternoon / evening, কিন্তু **at night**
- নির্দিষ্ট দিনের অংশ হলে on: **on** Monday morning, **on** the night of 5 June

**preposition বসে না:** this, next, last, every, today, tomorrow, yesterday-র আগে:
- ✗ on next Monday → ✓ **next Monday**
- ✗ in last year → ✓ **last year**
- ✗ at tomorrow → ✓ **tomorrow**

**কীভাবে বিচার করবে:** প্রথমে দেখো সময়টা ঘড়ির কাঁটায় (at), ক্যালেন্ডারের একটা ঘরে (on), না তার চেয়ে বড় কোনো সময়ের ভাগে (in)। তারপর মনে করো next, last, every থাকলে কোনো preposition লাগবে না। এই দুই ধাপে প্রায় সব প্রশ্নের উত্তর হয়ে যায়। নিজের দিনের রুটিন ইংরেজিতে লিখে অনুশীলন করো — কখন ওঠো, কোন বারে কী করো, কোন মাসে ছুটি।`,
      rules: [
        { formula: 'in + month / year / season / part of day · on + day / date · at + clock time', note: 'বড় সময় in, দিন-তারিখ on, ঘড়ির সময় at।' },
        { formula: 'no preposition before next / last / this / every / today / tomorrow', note: 'next Monday, last year, every day — আগে preposition নেই।' },
      ],
      examples: [
        ex('আমি সকাল ছ\'টায় উঠি।', 'I get up at six in the morning.', 'ঘড়ির সময় at, দিনের অংশ in।'),
        ex('আমাদের পরীক্ষা সোমবার।', 'Our exam is on Monday.', 'বার — on।'),
        ex('আমার জন্মদিন জুনে।', 'My birthday is in June.', 'মাস — in।'),
        ex('স্বাধীনতা দিবস ১৫ আগস্ট।', 'Independence Day is on 15 August.', 'তারিখ — on।'),
        ex('রাতে আমি পড়ি।', 'I study at night.', 'ব্যতিক্রম — at night।'),
        ex('আমরা আগামী রবিবার যাব।', 'We will go next Sunday.', 'next-এর আগে preposition নেই।'),
      ],
      translate: [
        { bn: 'মিটিং দশটায়।', en: 'The meeting is at ten.', note: 'ঘড়ির সময় — at।' },
        { bn: 'আমি ২০২০ সালে স্কুল পাস করেছি।', en: 'I finished school in 2020.', note: 'বছর — in।' },
        { bn: 'দোকান রবিবার বন্ধ।', en: 'The shop is closed on Sunday.' },
        { bn: 'আমি সন্ধ্যায় হাঁটি।', en: 'I walk in the evening.' },
      ],
      rightWrong: [
        { wrong: 'I was born on 1998.', right: 'I was born in 1998.', why: 'বছর — in।' },
        { wrong: 'The class starts on 10 o\'clock.', right: 'The class starts at 10 o\'clock.', why: 'ঘড়ির সময় — at।' },
        { wrong: 'We will meet on next Friday.', right: 'We will meet next Friday.', why: 'next-এর আগে preposition বসে না।' },
      ],
      mistakes: [
        { title: 'বারের আগে in', body: '**in Monday, in Sunday** — ভুল। দিন বা তারিখের আগে **on**: on Monday, on 26 January।' },
        { title: 'next / last-এর আগে preposition', body: '**on next week, in last month** — ভুল। next, last, this, every-র আগে কিছুই বসে না: **next week, last month**।' },
      ],
      realLife: 'ছুটির দরখাস্তে: **"I need leave on 12 March."** ইন্টারভিউয়ের চিঠিতে: **"Please report at 10 a.m. on Monday."** পরিচয়ে: **"I was born in 2001."**',
      revision: [
        'at — ঘড়ির সময় (at 10 o\'clock), at night।',
        'on — বার আর তারিখ (on Monday, on 15 August)।',
        'in — মাস, বছর, ঋতু, দিনের অংশ (in June, in 2020, in the morning)।',
        'next, last, this, every-র আগে preposition নেই।',
      ],
      items: [
        q('mcq', 1, 'prep.time_in_on_at', { prompt: { en: 'The train leaves ___ 7 o\'clock.', bn: 'ঠিকটা বাছো।' }, options: ['in', 'on', 'at'], answer: 2, whyWrong: ['ঘড়ির সময়ে in নয়।', 'ঘড়ির সময়ে on নয়।', null] }, '**7 o\'clock** ঘড়ির নির্দিষ্ট সময়, তাই **at**। যেমন: I get up at six. (আমি ছ\'টায় উঠি।)'),
        q('mcq', 1, 'prep.time_in_on_at', { prompt: { en: 'We have a test ___ Friday.', bn: 'ঠিকটা বাছো।' }, options: ['in', 'on', 'at'], answer: 1, whyWrong: ['বারের আগে in নয়।', null, 'বারের আগে at নয়।'] }, '**Friday** সপ্তাহের একটা বার, আর বারের আগে **on**। যেমন: He will come on Monday. (সে সোমবার আসবে।)'),
        q('mcq', 1, 'prep.time_in_on_at', { prompt: { en: 'It rains a lot ___ July.', bn: 'ঠিকটা বাছো।' }, options: ['in', 'on', 'at'], answer: 0, whyWrong: [null, 'মাসের আগে on নয়।', 'মাসের আগে at নয়।'] }, '**July** একটা মাসের নাম, মাসের আগে **in**। যেমন: My exam is in March. (আমার পরীক্ষা মার্চে।)'),
        q('mcq', 2, 'prep.time_in_on_at', { prompt: { en: 'I usually read ___ night.', bn: 'ঠিকটা বাছো।' }, options: ['in', 'on', 'at'], answer: 2, whyWrong: ['in the morning হয়, কিন্তু night-এ at।', 'night-এর আগে on নয়।', null] }, 'রাতে বোঝাতে **at night** বলা হয়, যদিও সকালে বলতে in the morning। যেমন: The road is quiet at night. (রাতে রাস্তা শান্ত।)'),
        q('mcq', 2, 'prep.time_in_on_at', { prompt: { en: 'Republic Day is ___ 26 January.', bn: 'ঠিকটা বাছো।' }, options: ['in', 'on', 'at'], answer: 1, whyWrong: ['তারিখে in নয়।', null, 'তারিখে at নয়।'] }, '**26 January** একটা নির্দিষ্ট তারিখ, তারিখের আগে **on**। যেমন: The office is closed on 15 August. (১৫ আগস্ট অফিস বন্ধ।)'),
        q('mcq', 3, 'prep.time_in_on_at', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I will call you on next Monday.', 'I will call you next Monday.', 'I will call you in next Monday.'], answer: 1, whyWrong: ['next-এর আগে on বসে না।', null, 'next-এর আগে in বসে না।'] }, '**next Monday**-র মতো next থাকলে আগে on, in, at কিছু বসে না। যেমন: See you next week. (পরের সপ্তাহে দেখা হবে।)'),
        q('fill', 1, 'prep.time_in_on_at', { prompt: { en: 'I was born ___ 2002.', bn: 'ঠিক preposition বসাও।' }, accept: ['in'], options: ['in', 'on', 'at'] }, '**2002** একটা সাল, আর সালের আগে **in**। যেমন: India became free in 1947. (ভারত ১৯৪৭ সালে স্বাধীন হয়।)'),
        q('fill', 2, 'prep.time_in_on_at', { prompt: { en: 'Please come ___ 5 p.m.', bn: '"বিকেল পাঁচটায় এসো।"' }, accept: ['at'], options: ['at', 'in', 'on'] }, '**5 p.m.** ঘড়ির সময়, তাই **at**। যেমন: The bank opens at ten. (ব্যাঙ্ক দশটায় খোলে।)'),
        q('fill', 3, 'prep.time_in_on_at', { prompt: { en: 'The shop is closed ___ Sunday mornings.', bn: 'ঠিক preposition বসাও।' }, accept: ['on'], options: ['on', 'in', 'at'] }, 'mornings-এর সঙ্গে **Sunday** বার আছে, তাই in নয়, **on**। যেমন: We meet on Friday evenings. (আমরা শুক্রবার সন্ধ্যায় দেখা করি।)'),
        q('error', 2, 'prep.time_in_on_at', { prompt: TAP, segments: ['My birthday', 'is on', 'May.'], wrong: 1, fix: 'is in' }, '**May** একটা মাস, কোনো তারিখ বলা নেই, তাই **is in**। যেমন: The fair is in December. (মেলাটা ডিসেম্বরে।)'),
        q('error', 3, 'prep.time_in_on_at', { prompt: TAP, segments: ['We met', 'in last year', 'at a wedding.'], wrong: 1, fix: 'last year' }, '**last year**-এর মতো last থাকলে আগে in বসে না। যেমন: He came last month. (সে গত মাসে এসেছিল।)'),
        q('correct', 2, 'prep.time_in_on_at', { prompt: { en: 'The class starts on 10 o\'clock.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The class starts at 10 o\'clock.', 'The class starts at ten o\'clock.', 'The class starts at 10.'] }, '**10 o\'clock** ঘড়ির সময়, তাই on নয়, **at**। যেমন: The film ends at nine. (সিনেমা ন\'টায় শেষ হয়।)'),
        q('translate', 2, 'prep.time_in_on_at', { prompt: { bn: 'দোকান রবিবার বন্ধ থাকে।' }, accept: ['The shop is closed on Sunday.', 'The shop is closed on Sundays.', 'The shop remains closed on Sunday.', 'The shop remains closed on Sundays.'] }, '**Sunday** একটা বার, তাই তার আগে **on**; বাংলায় আলাদা শব্দ না থাকলেও ইংরেজিতে লাগে। যেমন: I rest on Saturdays. (আমি শনিবার বিশ্রাম নিই।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'To, from, with, by', bn: 'To, from, with, by-এর ব্যবহার' },
      minutes: 12,
      concepts: ['prep.to_from_with_by'],
      learn: 'চারটে খুব কাজের preposition: **to** (দিকে, কাছে — go to school), **from** (থেকে — come from Howrah), **with** (সঙ্গে, দিয়ে — with my friend, with a pen), **by** (মাধ্যমে, যানবাহনে — by bus, by train)। এই পাঠে এদের ব্যবহার।',
      why: '"বাসে করে যাই" — **by bus**, "বাসে বসে আছি" — **on the bus**; "পেন দিয়ে লেখো" — **with a pen**, "ডাকযোগে পাঠাও" — **by post**। এমন তফাত না জানলে ভুল হয়, আর পরীক্ষায় by / with-এর প্রশ্ন নিয়মিত আসে।',
      concept: `বাংলায় "স্কুল**এ** যাই" — ইংরেজিতে **to** school (দিকে যাওয়া)।
"হাওড়া **থেকে** আসি" — **from** Howrah।
"বন্ধুর **সঙ্গে**" — **with** my friend।
"ট্রেন**এ করে**" — **by** train।

বাংলার "সঙ্গে, দিয়ে, থেকে, করে" — এগুলোই ইংরেজিতে with, from, by।`,
      explain: `**চার preposition:**

| Preposition | মানে | উদাহরণ |
|---|---|---|
| **to** | দিকে, কাছে, প্রতি | go **to** school, give it **to** me, talk **to** him |
| **from** | থেকে (জায়গা, সময়, মানুষ) | come **from** Siliguri, a letter **from** my father, **from** Monday **to** Friday |
| **with** | সঙ্গে; কোনো জিনিস দিয়ে | go **with** Rina, write **with** a pen, cut **with** a knife |
| **by** | যানবাহন, মাধ্যম; কে করেছে | **by** bus, **by** train, **by** post, **by** phone; a book **by** Tagore |

**by বনাম with:**
- যন্ত্র বা জিনিস হাতে নিয়ে → **with**: write **with** a pen, eat **with** a spoon
- যানবাহন বা মাধ্যম → **by**: go **by** bus, send **by** email
- কে লিখেছে / তৈরি করেছে → **by**: Gitanjali is a book **by** Tagore.

**যানবাহনে by-এর পরে article নেই:** by bus, by car (✗ by the bus)। কিন্তু on foot (হেঁটে)।

**home-এর আগে to নেই:** go **home**, come **home** (✗ go to home)।

**মনে রাখো:** "থেকে... পর্যন্ত" = from ... to: from Monday to Friday, from Howrah to Digha। বাংলায় "পর্যন্ত" দেখলে প্রায়ই to বা till বসে।

**বাংলা থেকে বাছাইয়ের কৌশল:** বাক্যে "সঙ্গে" থাকলে with; "থেকে" থাকলে from; "করে" (বাসে করে, ট্রেনে করে) থাকলে by। "দিয়ে" সবচেয়ে গোলমেলে — হাতে ধরা জিনিস হলে with (ছুরি দিয়ে), মাধ্যম হলে by (ডাকযোগে, ফোনে)। কোনো জায়গার দিকে যাওয়া বোঝালে to, সেখানে থাকা বোঝালে at বা in। এই কয়েকটা প্রশ্ন মনে মনে করলে ভুল প্রায় হবে না।`,
      rules: [
        { formula: 'to = towards · from = starting point · with = together / using a tool · by = transport / means / author', note: 'দিকে to, থেকে from, সঙ্গে বা জিনিস দিয়ে with, যানবাহন-মাধ্যম-লেখক by।' },
        { formula: 'by bus / train / car (no article) · on foot · go home (no to)', note: 'by-এর পরে যানবাহনে article নেই; হেঁটে = on foot; home-এর আগে to নেই।' },
      ],
      examples: [
        ex('আমি রোজ স্কুলে যাই।', 'I go to school every day.', 'দিকে যাওয়া — to।'),
        ex('সে শিলিগুড়ি থেকে এসেছে।', 'He has come from Siliguri.', 'থেকে — from।'),
        ex('আমি বন্ধুর সঙ্গে সিনেমা দেখতে গেলাম।', 'I went to the cinema with my friend.', 'সঙ্গে — with।'),
        ex('কলম দিয়ে লেখো।', 'Write with a pen.', 'জিনিস দিয়ে — with।'),
        ex('আমরা ট্রেনে দিঘা গেলাম।', 'We went to Digha by train.', 'যানবাহন — by, article নেই।'),
        ex('গীতাঞ্জলি রবীন্দ্রনাথের লেখা।', 'Gitanjali was written by Tagore.', 'কে লিখেছে — by।'),
      ],
      translate: [
        { bn: 'আমি বাসে করে অফিসে যাই।', en: 'I go to the office by bus.', note: 'যানবাহন — by bus।' },
        { bn: 'এই চিঠিটা আমার মায়ের কাছ থেকে।', en: 'This letter is from my mother.' },
        { bn: 'সে ছুরি দিয়ে আম কাটল।', en: 'She cut the mango with a knife.', note: 'জিনিস দিয়ে — with।' },
        { bn: 'আমি বাড়ি যাচ্ছি।', en: 'I am going home.', note: 'home-এর আগে to নেই।' },
      ],
      rightWrong: [
        { wrong: 'I go to office by the bus.', right: 'I go to the office by bus.', why: 'by-এর পরে যানবাহনে the বসে না।' },
        { wrong: 'He cut the paper by scissors.', right: 'He cut the paper with scissors.', why: 'জিনিস হাতে নিয়ে কাজ — with।' },
        { wrong: 'Let us go to home.', right: 'Let us go home.', why: 'home-এর আগে to বসে না।' },
      ],
      mistakes: [
        { title: 'জিনিস দিয়ে কাজে by বসানো', body: 'বাংলার "দিয়ে" দেখে **"write by a pen"** — ভুল। জিনিস হাতে নিয়ে কাজ — **with**: write with a pen, cut with a knife।' },
        { title: '"go to home" — বাড়তি to', body: 'home নিজেই দিক বোঝায় — **go home, come home, reach home**। to লাগে না।' },
      ],
      realLife: 'অফিসে: **"I come to work by train from Bandel."** ফর্মে: **"Send the documents by post."** পরিচয়ে: **"I am from Purulia."** — to, from, by রোজকার কথায়।',
      revision: [
        'to — দিকে (go to school); from — থেকে (from Howrah)।',
        'with — সঙ্গে (with my friend) আর জিনিস দিয়ে (with a pen)।',
        'by — যানবাহন (by bus), মাধ্যম (by post), লেখক (by Tagore)।',
        'by bus (article নেই), on foot, go home (to নেই)।',
      ],
      items: [
        q('mcq', 1, 'prep.to_from_with_by', { prompt: { en: 'I go ___ school every day.', bn: 'ঠিকটা বাছো।' }, options: ['to', 'from', 'by'], answer: 0, whyWrong: [null, 'from মানে থেকে — এখানে দিকে যাওয়া।', 'by যানবাহন বোঝায়।'] }, 'স্কুলের দিকে যাওয়া বোঝাচ্ছে, তাই **to**। যেমন: He walks to the station. (সে হেঁটে স্টেশনে যায়।)'),
        q('mcq', 1, 'prep.to_from_with_by', { prompt: { en: 'She comes ___ Bankura.', bn: '"সে বাঁকুড়া থেকে আসে।"' }, options: ['to', 'from', 'with'], answer: 1, whyWrong: ['to মানে দিকে।', null, 'with মানে সঙ্গে।'] }, '"বাঁকুড়া থেকে" মানে কোথা থেকে আসছে, তাই **from**। যেমন: This sweet is from Krishnanagar. (মিষ্টিটা কৃষ্ণনগরের।)'),
        q('mcq', 2, 'prep.to_from_with_by', { prompt: { en: 'We went to Puri ___ train.', bn: 'ঠিকটা বাছো।' }, options: ['with', 'by', 'in'], answer: 1, whyWrong: ['যানবাহনে with নয়।', null, 'in the train হয়, কিন্তু "train-এ করে গেলাম" — by train।'] }, 'কোন যানে করে গেলে তা বলতে **by train**, মাঝে a বা the ছাড়া। যেমন: He came by car. (সে গাড়িতে করে এল।)'),
        q('mcq', 2, 'prep.to_from_with_by', { prompt: { en: 'Write your answer ___ a blue pen.', bn: 'ঠিকটা বাছো।' }, options: ['by', 'with', 'from'], answer: 1, whyWrong: ['জিনিস হাতে নিয়ে কাজে by নয়।', null, 'from মানে থেকে।'] }, 'pen একটা জিনিস যা হাতে ধরে লিখছ; কিছু দিয়ে কাজ করা বোঝাতে **with**। যেমন: Cut it with scissors. (কাঁচি দিয়ে কাটো।)'),
        q('mcq', 3, 'prep.to_from_with_by', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Let us go to home now.', 'Let us go home now.', 'Let us go at home now.'], answer: 1, whyWrong: ['home-এর আগে to বসে না।', null, 'যাওয়ার সঙ্গে at বসে না।'] }, 'যাওয়া বোঝানো go-র পরে **home** সরাসরি বসে, to লাগে না। যেমন: She came home late. (সে দেরিতে বাড়ি ফিরল।)'),
        q('mcq', 3, 'prep.to_from_with_by', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Gitanjali is a book by Tagore.', 'Gitanjali is a book with Tagore.', 'Gitanjali is a book from Tagore.'], answer: 0, whyWrong: [null, 'লেখক বোঝাতে with নয়।', 'লেখক বোঝাতে by।'] }, '**Tagore** বইটার লেখক; কার লেখা বা কার বানানো বোঝাতে **by**। যেমন: This is a song by Nazrul. (এটা নজরুলের গান।)'),
        q('fill', 1, 'prep.to_from_with_by', { prompt: { en: 'I went to the market ___ my mother.', bn: '"মায়ের সঙ্গে বাজারে গেলাম।"' }, accept: ['with'], options: ['with', 'by', 'to'] }, '"মায়ের সঙ্গে" মানে একসঙ্গে যাওয়া, তাই **with**। যেমন: I play with my friends. (আমি বন্ধুদের সঙ্গে খেলি।)'),
        q('fill', 2, 'prep.to_from_with_by', { prompt: { en: 'The office is open ___ Monday to Friday.', bn: '"সোমবার থেকে শুক্রবার"' }, accept: ['from'], options: ['from', 'by', 'with'] }, 'পরে **to Friday** আছে; কবে থেকে কবে পর্যন্ত বোঝাতে **from** ... to। যেমন: I work from nine to five. (আমি ন\'টা থেকে পাঁচটা কাজ করি।)'),
        q('error', 2, 'prep.to_from_with_by', { prompt: TAP, segments: ['He cut', 'the rope', 'by a knife.'], wrong: 2, fix: 'with a knife.' }, 'ছুরি একটা হাতিয়ার; কী দিয়ে কাটল বোঝাতে by নয়, **with a knife**। যেমন: She writes with a pencil. (সে পেনসিল দিয়ে লেখে।)'),
        q('error', 3, 'prep.to_from_with_by', { prompt: TAP, segments: ['I travel', 'to Kolkata', 'by the bus.'], wrong: 2, fix: 'by bus.' }, 'সাধারণভাবে কীসে করে যাও বলতে **by bus**, মাঝে the বসে না। যেমন: They travel by train. (ওরা ট্রেনে যাতায়াত করে।)'),
        q('correct', 2, 'prep.to_from_with_by', { prompt: { en: 'I want to go to home.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I want to go home.'] }, 'want to go-র to ঠিক আছে, কিন্তু **home**-এর আগে আর to বসে না। যেমন: He went home early. (সে তাড়াতাড়ি বাড়ি গেল।)'),
        q('translate', 1, 'prep.to_from_with_by', { prompt: { bn: 'আমি বাসে করে অফিসে যাই।' }, accept: ['I go to the office by bus.', 'I go to office by bus.', 'I go to work by bus.'] }, 'বাংলার "বাসে করে" মানে যাওয়ার উপায়, তাই **by bus**, with বা the ছাড়া। যেমন: She goes to college by metro. (সে মেট্রোতে কলেজ যায়।)'),
        q('translate', 3, 'prep.to_from_with_by', { prompt: { bn: 'চিঠিটা আমার বাবার কাছ থেকে এসেছে।' }, accept: ['The letter has come from my father.', 'The letter came from my father.', 'The letter is from my father.'] }, '"বাবার কাছ থেকে" মানে কোথা থেকে বা কার থেকে এল, তাই **from**। যেমন: I got a gift from my sister. (বোনের থেকে উপহার পেলাম।)'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Bengali case endings into prepositions', bn: 'বাংলা বিভক্তি থেকে preposition' },
      minutes: 15,
      concepts: ['prep.bengali_case_endings'],
      learn: 'বাংলায় শব্দের **শেষে** বিভক্তি জোড়ে: ঘর**এ**, বাড়ি**তে**, রামে**র**, তাকে, বাড়ি **থেকে**। ইংরেজিতে সেই কাজ করে শব্দের **আগে** বসা preposition বা অন্য গঠন। এই পাঠে শিখব প্রতিটা বিভক্তি ইংরেজিতে কী হয় — আর কোথায় কিছুই হয় না।',
      why: 'বাংলা থেকে অনুবাদ করার সময় বিভক্তিই সবচেয়ে বেশি ভোগায়। "-কে" দেখে "to" বসালে **"I saw to him"**, "-র" দেখে "of" বসালে **"the book of Rahul"** — এমন অস্বাভাবিক ইংরেজি তৈরি হয়। এই পাঠটা অনুবাদের প্রশ্নে সরাসরি কাজে লাগবে।',
      concept: `বাংলা: শব্দ + বিভক্তি → "স্কুল**এ**"
ইংরেজি: preposition + শব্দ → "**in / at / to** school"

বাংলায় বিভক্তি শব্দের **পেছনে**, ইংরেজিতে preposition শব্দের **সামনে**। আর একই বিভক্তি ("-এ") ইংরেজিতে প্রসঙ্গ অনুযায়ী in, on, at, to, by — অনেক কিছু হতে পারে।`,
      explain: `**বিভক্তি → ইংরেজি:**

| বাংলা | ইংরেজি | উদাহরণ |
|---|---|---|
| **-এ / -তে** (কোথায় আছে) | in / on / at | ঘরে = **in** the room, টেবিলে = **on** the table, স্টেশনে = **at** the station |
| **-এ / -তে** (কোথায় যাচ্ছে) | to | স্কুলে যাই = go **to** school |
| **-এ / -তে** (কখন) | in / on / at | সকালে = **in** the morning, সোমবারে = **on** Monday |
| **-এ করে** (যানবাহন) | by | বাসে করে = **by** bus |
| **-র / -এর** (সম্বন্ধ) | 's / of / my, his… | রামের বই = **Ram's** book, ভারতের রাজধানী = the capital **of** India |
| **-কে** (কর্ম) | কিছুই না / me, him… | রামকে দেখলাম = I saw **Ram**. তাকে ডাকো = Call **him**. |
| **-কে** (কাকে দেওয়া) | to | রামকে বইটা দাও = Give the book **to** Ram. |
| **থেকে** | from | বাড়ি থেকে = **from** home |
| **দিয়ে** (জিনিস) | with | কলম দিয়ে = **with** a pen |
| **সঙ্গে** | with | বন্ধুর সঙ্গে = **with** a friend |

**সবচেয়ে বড় ফাঁদ — "-কে":** বাংলায় কর্মে "-কে" লাগে, ইংরেজিতে **ক্রিয়ার পরে সরাসরি** কর্ম: I love **my mother** (✗ to my mother), I saw **him** (✗ to him)।

**-র / -এর:** মানুষ বা প্রাণী হলে সাধারণত **'s** (Rahul's bag, the dog's tail); জিনিস বা জায়গা হলে সাধারণত **of** (the door of the room, the capital of India)।`,
      rules: [
        { formula: '-কে (object) → nothing: I saw him · -কে (giving) → to', note: 'কর্মের "-কে" ইংরেজিতে কিছু হয় না; কাউকে কিছু দেওয়া হলে to।' },
        { formula: "-র: person → 's · thing / place → of", note: "মানুষের ক্ষেত্রে 's (Ram's), জিনিস-জায়গায় of (the capital of India)।" },
        { formula: '-এ / -তে → in / on / at / to (by meaning)', note: 'একই "-এ" — অবস্থান, দিক বা সময় দেখে in, on, at বা to।' },
      ],
      examples: [
        ex('আমি রামকে দেখলাম।', 'I saw Ram.', '"-কে" ইংরেজিতে কিছুই হয় না।'),
        ex('রামকে বইটা দাও।', 'Give the book to Ram.', 'কাউকে কিছু দেওয়া — to।'),
        ex('এটা রাহুলের ব্যাগ।', 'This is Rahul\'s bag.', 'মানুষের "-র" — \'s।'),
        ex('দিল্লি ভারতের রাজধানী।', 'Delhi is the capital of India.', 'জায়গার "-র" — of।'),
        ex('আমি বাড়ি থেকে আসছি।', 'I am coming from home.', '"থেকে" — from।'),
        ex('সে সকালে স্কুলে যায়।', 'He goes to school in the morning.', 'দিকে — to; সময়ে — in।'),
      ],
      translate: [
        { bn: 'আমি মাকে ভালোবাসি।', en: 'I love my mother.', note: '"-কে" — কিছুই বসে না।' },
        { bn: 'চিঠিটা বাবাকে দাও।', en: 'Give the letter to Father.', note: 'দেওয়া — to।' },
        { bn: 'ঘরের দরজাটা বন্ধ করো।', en: 'Close the door of the room.', note: 'জিনিসের "-র" — of।' },
        { bn: 'আমার বোনের নাম মৌ।', en: 'My sister\'s name is Mou.', note: 'মানুষের "-র" — \'s।' },
      ],
      rightWrong: [
        { wrong: 'I saw to him in the market.', right: 'I saw him in the market.', why: 'কর্মের "-কে" — ইংরেজিতে কিছু বসে না।' },
        { wrong: 'I love to my country.', right: 'I love my country.', why: 'love-এর পরে সরাসরি কর্ম।' },
        { wrong: 'This is the bag of Rahul.', right: 'This is Rahul\'s bag.', why: "মানুষের ক্ষেত্রে 's স্বাভাবিক।" },
      ],
      mistakes: [
        { title: '"-কে" দেখলেই to', body: '**"I called to him", "She loves to her son"** — ভুল। কর্মে কিছু বসে না: **I called him. She loves her son.** to বসে শুধু দেওয়া / বলার ক্ষেত্রে: give **to**, talk **to**।' },
        { title: '"-এ" দেখলেই in', body: '"স্কুলে যাই" — **go to school** (দিকে); "স্কুলে আছি" — **at school** (অবস্থান)। বিভক্তি দেখে নয়, মানে দেখে preposition বাছো।' },
      ],
      realLife: 'ফর্মে লেখা থাকে: **"Father\'s name", "Mother\'s name", "Name of the school"** — মানুষের ক্ষেত্রে \'s, জিনিস-প্রতিষ্ঠানে of। অফিসে: **"Please give this file to the manager."**',
      revision: [
        'বাংলার বিভক্তি শব্দের পরে, ইংরেজির preposition শব্দের আগে।',
        'কর্মের "-কে" — কিছু নয় (I saw him); দেওয়ার "-কে" — to।',
        "মানুষের \"-র\" — 's (Ram's); জিনিস-জায়গার \"-র\" — of।",
        '"-এ / -তে" — মানে দেখে in, on, at, to বা by।',
      ],
      items: [
        q('mcq', 1, 'prep.bengali_case_endings', { prompt: { bn: '"আমি রামকে দেখলাম।" — ঠিক ইংরেজি কোনটি?' }, options: ['I saw to Ram.', 'I saw Ram.', 'I saw of Ram.'], answer: 1, whyWrong: ['কর্মের "-কে"-তে to বসে না।', null, 'of এখানে বসে না।'] }, 'বাংলার "রামকে"-র "-কে" ইংরেজিতে আলাদা শব্দ হয় না; saw-এর পরে সরাসরি **Ram**। যেমন: I know Mita. (আমি মিতাকে চিনি।)'),
        q('mcq', 1, 'prep.bengali_case_endings', { prompt: { bn: '"রাহুলের বই" — সবচেয়ে স্বাভাবিক ইংরেজি কোনটি?' }, options: ['Rahul\'s book', 'book of Rahul', 'Rahul book'], answer: 0, whyWrong: [null, 'মানুষের ক্ষেত্রে \'s স্বাভাবিক।', '\'s বা of কিছু একটা লাগবে।'] }, 'মানুষের জিনিস বোঝাতে নামের সঙ্গে **\'s** জোড়া সবচেয়ে স্বাভাবিক: **Rahul\'s book**। যেমন: Mita\'s bag is new. (মিতার ব্যাগটা নতুন।)'),
        q('mcq', 2, 'prep.bengali_case_endings', { prompt: { bn: '"বইটা মৌকে দাও।" — ঠিক ইংরেজি কোনটি?' }, options: ['Give the book Mou.', 'Give the book to Mou.', 'Give to the book Mou.'], answer: 1, whyWrong: ['কাকে দিচ্ছ — to লাগবে।', null, 'শব্দক্রম ভুল।'] }, 'বই মৌয়ের কাছে যাচ্ছে; জিনিসের নাম আগে বললে মানুষের আগে **to** লাগে। যেমন: Show the photo to Ravi. (ছবিটা রবিকে দেখাও।)'),
        q('mcq', 2, 'prep.bengali_case_endings', { prompt: { bn: '"ভারতের রাজধানী" — ঠিক ইংরেজি কোনটি?' }, options: ['India\'s capital of', 'the capital of India', 'the capital to India'], answer: 1, whyWrong: ['দুটো একসঙ্গে চলে না।', null, 'to নয়, of।'] }, 'দেশের "-র" এখানে **of** দিয়ে বলা হয়: আগে capital, তারপর of India। যেমন: the price of rice (চালের দাম)।'),
        q('mcq', 3, 'prep.bengali_case_endings', { prompt: { bn: '"সে স্কুলে যায়" আর "সে স্কুলে আছে" — ঠিক জোড়া কোনটি?' }, options: ['goes to school / is at school', 'goes in school / is to school', 'goes at school / is to school'], answer: 0, whyWrong: [null, 'যাওয়া — to; থাকা — at।', 'যাওয়া — to; থাকা — at।'] }, 'স্কুলের দিকে যাওয়া হলে **to**, আর সেখানে থাকা হলে **at**; বাংলায় দুটোই "-এ"। যেমন: He is at work. (সে কাজের জায়গায় আছে।)'),
        q('mcq', 3, 'prep.bengali_case_endings', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I love to my parents.', 'I love my parents.', 'I love of my parents.'], answer: 1, whyWrong: ['love-এর পরে to নয়।', null, 'of বসে না।'] }, '**love**-এর পরে যাকে ভালোবাসো সে সরাসরি বসে; to বা of লাগে না। যেমন: I like my teacher. (আমি আমার শিক্ষককে পছন্দ করি।)'),
        q('fill', 1, 'prep.bengali_case_endings', { prompt: { en: 'I am coming ___ the market.', bn: '"আমি বাজার থেকে আসছি।"' }, accept: ['from'], options: ['from', 'to', 'of'] }, '"বাজার থেকে" মানে কোন জায়গা ছেড়ে আসছ, তাই **from**। যেমন: He is returning from office. (সে অফিস থেকে ফিরছে।)'),
        q('fill', 2, 'prep.bengali_case_endings', { prompt: { en: 'Please send this file ___ the manager.', bn: '"ফাইলটা ম্যানেজারকে পাঠাও।"' }, accept: ['to'], options: ['to', 'of', 'from'] }, 'ফাইলটা কার কাছে যাবে সেটা বোঝাতে **to**: send this file to ...। যেমন: I wrote a letter to my friend. (বন্ধুকে চিঠি লিখলাম।)'),
        q('error', 2, 'prep.bengali_case_endings', { prompt: TAP, segments: ['I met', 'to my teacher', 'yesterday.'], wrong: 1, fix: 'my teacher' }, '**met**-এর পরে যার সঙ্গে দেখা হলো সে সরাসরি বসে; বাংলার "-কে" দেখে to দিও না। যেমন: I asked my father. (আমি বাবাকে জিজ্ঞেস করলাম।)'),
        q('error', 3, 'prep.bengali_case_endings', { prompt: TAP, segments: ['Please close', 'the door room\'s', 'and sit down.'], wrong: 1, fix: 'the door of the room' }, '"ঘরের দরজা" বলতে আগে দরজা, তারপর **of**, তারপর ঘর: the door of the room. যেমন: the leg of the table (টেবিলের পা)।'),
        q('correct', 2, 'prep.bengali_case_endings', { prompt: { en: 'I phoned to him last night.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I phoned him last night.', 'I called him last night.'] }, '"তাকে" দেখে to বসানো ভুল; **phone / call**-এর ঠিক পরেই মানুষটা বসে: I phoned him. যেমন: Call me tomorrow. (কাল আমাকে ফোন করো।)'),
        q('translate', 2, 'prep.bengali_case_endings', { prompt: { bn: 'আমার বোনের নাম মৌ।' }, accept: ['My sister\'s name is Mou.'] }, 'বোন একজন মানুষ, তাই "বোনের" হলো **My sister\'s**; তারপর যার কথা, সেই name। যেমন: My friend\'s house is near. (আমার বন্ধুর বাড়ি কাছে।)'),
        q('translate', 3, 'prep.bengali_case_endings', { prompt: { bn: 'চিঠিটা বাবাকে দাও।' }, accept: ['Give the letter to Father.', 'Give the letter to my father.', 'Give Father the letter.'] }, 'চিঠি বাবার হাতে যাবে, তাই **to** Father; আবার মানুষ আগে বললে to লাগে না: Give Father the letter. যেমন: Send money to Mother. (মাকে টাকা পাঠাও।)'),
      ],
    }),
  ],
};
