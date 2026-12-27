'use strict';

/**
 * L5-01 Daily-use Vocabulary. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the words a learner needs every day, taught in situations rather than as lists: home and family, market
 * and money, office and government office, travel, health, study. Each part teaches the words through the
 * sentences they live in and the mistakes Bengali speakers make with them (cousin brother, take bath, give exam).
 * Longer word lists stay in the vocabulary module.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L5-01-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-01',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'প্রতিদিনের কাজে লাগা শব্দ, পরিস্থিতি ধরে: বাড়ি আর পরিবার, বাজার আর টাকা, অফিস আর সরকারি দপ্তর, যাতায়াত, স্বাস্থ্য, পড়াশোনা — সঙ্গে বাঙালিদের চেনা ভুল (cousin brother, give exam, take bath)।',
    en: 'Everyday words by situation: home and family, market and money, offices, travel, health and study.',
  },
  prerequisites: ['L0-03', 'L4-12'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Home and family', bn: 'বাড়ি আর পরিবার' },
      minutes: 12,
      concepts: ['vocab.home_family'],
      learn: 'পরিবারের সম্পর্কের ইংরেজি শব্দ বাংলার চেয়ে কম — বাংলায় কাকা, জেঠু, মামা, পিসেমশাই আলাদা, ইংরেজিতে সবাই **uncle**; মাসি, পিসি, কাকিমা, মামিমা — সবাই **aunt**। তুতো ভাইবোন — শুধু **cousin** (cousin brother ✗)। বিয়ের সূত্রে আত্মীয় — **-in-law**: father-in-law, sister-in-law। বাড়ির কাজের জন্য চেনা ক্রিয়া: **do the dishes, do the laundry, sweep the floor, make the bed, cook dinner, water the plants**।',
      why: 'নিজের পরিচয় দেওয়া, চিঠি লেখা, ইন্টারভিউ — সব জায়গায় পরিবারের কথা আসে। "My cousin brother", "my co-brother", "I take bath" — এই ধরনের ভারতীয় ইংরেজির শব্দ পরীক্ষায় আর আনুষ্ঠানিক লেখায় ভুল বলে ধরা হয়, তাই আন্তর্জাতিক ইংরেজির শব্দগুলো জানা দরকার।',
      concept: `**পরিবার**

| বাংলা | ইংরেজি |
|---|---|
| কাকা, জেঠু, মামা, পিসেমশাই, মেসোমশাই | uncle |
| কাকিমা, জেঠিমা, মামিমা, পিসি, মাসি | aunt |
| তুতো ভাই / বোন | cousin |
| ভাইপো, ভাগ্নে | nephew |
| ভাইঝি, ভাগ্নি | niece |
| শ্বশুর / শাশুড়ি | father-in-law / mother-in-law |
| জামাই / বউমা | son-in-law / daughter-in-law |
| দাদু-দিদা / ঠাকুরদা-ঠাকুমা | grandparents |
| নাতি / নাতনি | grandson / granddaughter |

**বাড়ির কাজ**

| কাজ | ইংরেজি |
|---|---|
| বাসন মাজা | do the dishes / wash the dishes |
| কাপড় কাচা | do the laundry / wash clothes |
| ঘর ঝাঁট দেওয়া | sweep the floor |
| বিছানা গোছানো | make the bed |
| গাছে জল দেওয়া | water the plants |
| স্নান করা | have a bath / take a bath |`,
      explain: `**বাড়ির জিনিস:**
| বাংলা | ইংরেজি |
|---|---|
| আলমারি | cupboard / wardrobe |
| তাক | shelf |
| বালিশ / চাদর | pillow / bedsheet |
| পর্দা | curtain |
| বারান্দা | balcony / verandah |
| ছাদ | roof (ওপরের খোলা জায়গা — terrace) |
| রান্নাঘর | kitchen |

**চেনা ভুল:**
- "I take bath." ✗ → **I take a bath. / I have a bath.**
- "My co-brother" ✗ (ভারতীয় শব্দ) → **my wife's sister's husband / brother-in-law।**
- "My native place" — ভারতীয় ইংরেজি; আনুষ্ঠানিক লেখায় **my hometown / my home village।**
- "Off the light" ✗ → **Switch off / Turn off the light.**

আত্মীয়ের সম্পর্ক বোঝাতে ইংরেজিতে প্রায়ই বর্ণনা জুড়তে হয় — "my father's younger brother" (কাকা), "my mother's sister" (মাসি)। ইংরেজি সংস্কৃতিতে এত আলাদা শব্দ নেই, তাই দরকার হলে এভাবে ব্যাখ্যা করে দাও। পরীক্ষায় আর চিঠিতে সাধারণ শব্দগুলোই যথেষ্ট — uncle, aunt, cousin।

প্রতিদিন সকালে নিজের দিনের কাজগুলো মনে মনে ইংরেজিতে বলো — I made my bed, I watered the plants, I had a bath। এভাবে শব্দগুলো মুখস্থ নয়, অভ্যাস হয়ে যাবে।

**মনে রাখার উপায়:** "বাবা-মায়ের ভাই — uncle, বোন — aunt, তাদের ছেলেমেয়ে — cousin; বিয়ের আত্মীয় — in-law।"

**পরীক্ষার ফাঁদ:** "He is my cousin brother." → **He is my cousin.**`,
      rules: [
        { formula: 'uncle · aunt · cousin · nephew · niece · -in-law', note: 'ইংরেজিতে সম্পর্কের শব্দ কম; দরকারে বর্ণনা জোড়ো।' },
        { formula: 'do the dishes · do the laundry · make the bed · have / take a bath', note: 'বাড়ির কাজের নির্দিষ্ট জোড়া।' },
      ],
      examples: [
        ex('ও আমার মামাতো ভাই।', 'He is my cousin.', 'cousin brother নয়।'),
        ex('আমার মাসি শিলিগুড়িতে থাকেন।', 'My aunt lives in Siliguri.', 'মাসি — aunt।'),
        ex('আমার ভাগ্নি ক্লাস ফাইভে পড়ে।', 'My niece is in Class Five.', 'ভাগ্নি — niece।'),
        ex('রাতের খাবারের পর আমি বাসন মাজি।', 'I do the dishes after dinner.', 'do the dishes — মনে রাখো।'),
        ex('সকালে উঠে আমি বিছানা গোছাই।', 'I make my bed every morning.', 'make the bed — মনে রাখো।'),
        ex('আলোটা নিভিয়ে দাও।', 'Switch off the light.', 'off the light নয়।'),
      ],
      translate: [
        { bn: 'ও আমার মামাতো ভাই।', en: 'He is my cousin.', literal: 'He is my cousin brother.', note: 'cousin — ভাই বা বোন দুটোই।' },
        { bn: 'আমি রোজ সকালে স্নান করি।', en: 'I have a bath every morning.', literal: 'I take bath every morning.', note: 'a bath — article লাগবে।' },
        { bn: 'আমার ভাগ্নি ক্লাস ফাইভে পড়ে।', en: 'My niece is in Class Five.' },
        { bn: 'আলোটা নিভিয়ে দাও।', en: 'Switch off the light.' },
      ],
      rightWrong: [
        { wrong: 'He is my cousin brother.', right: 'He is my cousin.', why: 'cousin-এর সঙ্গে brother নয়।' },
        { wrong: 'I take bath daily.', right: 'I take a bath daily.', why: 'bath-এর আগে a।' },
        { wrong: 'Please off the fan.', right: 'Please switch off the fan.', why: 'off ক্রিয়া নয় — switch off।' },
      ],
      mistakes: [
        { title: 'co-brother, cousin sister — ভুল ব্যবহার', body: 'এগুলো ভারতীয় শব্দ; আনুষ্ঠানিক ইংরেজিতে **brother-in-law, cousin** লেখো।' },
        { title: 'off / on ক্রিয়া হিসেবে', body: '**Off the light** ✗ → **Switch / turn off the light;** **on the TV** ✗ → **switch on the TV।** — মনে রাখো।' },
      ],
      realLife: 'পরিচয়ে: **"I live with my parents, my grandmother and my younger sister. My uncle and aunt live next door, and my cousins often visit us. At home I help with the dishes and water the plants."**',
      revision: [
        'কাকা, মামা, মেসো — uncle; কাকিমা, মাসি, পিসি — aunt।',
        'তুতো ভাইবোন — cousin; ভাইপো / ভাগ্নে — nephew; ভাইঝি / ভাগ্নি — niece।',
        'বিয়ের আত্মীয় — -in-law।',
        'do the dishes, make the bed, have a bath, switch off — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'vocab.home_family', { prompt: { bn: '"মাসি" ইংরেজিতে কী?' }, options: ['uncle', 'aunt', 'cousin'], answer: 1, whyWrong: ['uncle — পুরুষ আত্মীয়।', null, 'cousin — তুতো ভাইবোন।'] }, 'মাসি — aunt।'),
        q('mcq', 1, 'vocab.home_family', { prompt: { bn: '"ভাইপো" ইংরেজিতে কী?' }, options: ['niece', 'nephew', 'grandson'], answer: 1, whyWrong: ['niece — ভাইঝি।', null, 'grandson — নাতি।'] }, 'ভাইপো — nephew।'),
        q('mcq', 2, 'vocab.home_family', { prompt: { bn: '"শ্বশুর" ইংরেজিতে কী?' }, options: ['grandfather', 'father-in-law', 'stepfather'], answer: 1, whyWrong: ['grandfather — দাদু।', null, 'stepfather — সৎবাবা।'] }, 'শ্বশুর — father-in-law।'),
        q('mcq', 2, 'vocab.home_family', { prompt: { en: 'I ___ the dishes after dinner.', bn: 'ঠিক ক্রিয়া বাছো।' }, options: ['make', 'do', 'take'], answer: 1, whyWrong: ['make the bed — বিছানা।', null, 'take নয়।'] }, 'do the dishes — এই নিয়ম।'),
        q('mcq', 3, 'vocab.home_family', { prompt: { bn: 'কোন বাক্যটি আনুষ্ঠানিক ইংরেজিতে ঠিক?' }, options: ['She is my cousin sister.', 'She is my cousin.', 'She is my sister cousin.'], answer: 1, whyWrong: ['cousin-এর সঙ্গে sister নয়।', null, 'ভুল ক্রম।'] }, 'শুধু cousin।'),
        q('mcq', 3, 'vocab.home_family', { prompt: { en: 'Every morning I ___ my bed.', bn: '"বিছানা গোছাই"' }, options: ['do', 'make', 'clean'], answer: 1, whyWrong: ['do নয়।', null, 'clean নয়।'] }, 'make the bed — এই নিয়ম।'),
        q('fill', 1, 'vocab.home_family', { prompt: { en: 'My sister\'s daughter is my ___.', bn: 'ভাগ্নি — ইংরেজি শব্দ লেখো।' }, accept: ['niece'] }, 'ভাগ্নি — niece।'),
        q('fill', 2, 'vocab.home_family', { prompt: { en: 'Please switch ___ the fan before you leave.', bn: '"পাখা বন্ধ করো"' }, accept: ['off'] }, 'switch off — এই নিয়ম।'),
        q('error', 2, 'vocab.home_family', { prompt: TAP, segments: ['Before going to school,', 'I take bath', 'and have breakfast.'], wrong: 1, fix: 'I take a bath' }, 'a bath — এই নিয়ম।'),
        q('error', 3, 'vocab.home_family', { prompt: TAP, segments: ['Please off', 'the television', 'and go to sleep.'], wrong: 0, fix: 'Please switch off' }, 'switch off — এই নিয়ম।'),
        q('correct', 2, 'vocab.home_family', { prompt: { en: 'He is my cousin brother.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He is my cousin.'] }, 'শুধু cousin।'),
        q('translate', 2, 'vocab.home_family', { prompt: { bn: 'আমার মাসি শিলিগুড়িতে থাকেন।' }, accept: ['My aunt lives in Siliguri.', 'My aunt stays in Siliguri.', 'My mother\'s sister lives in Siliguri.'] }, 'মাসি — aunt।'),
        q('translate', 3, 'vocab.home_family', { prompt: { bn: 'রাতের খাবারের পর আমি বাসন মাজি।' }, accept: ['I do the dishes after dinner.', 'I wash the dishes after dinner.', 'After dinner, I do the dishes.', 'After dinner, I wash the dishes.', 'I wash the utensils after dinner.'] }, 'do the dishes — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Market and money', bn: 'বাজার আর টাকাপয়সা' },
      minutes: 12,
      concepts: ['vocab.market_money'],
      learn: 'কেনাকাটা আর টাকার শব্দ: **price** (দাম), **cost** (খরচ হওয়া), **change** (খুচরো বা ফেরত টাকা), **discount** (ছাড়), **bill / receipt** (বিল / রসিদ), **cash, card, UPI**, **expensive / costly** (দামি), **cheap / reasonable** (সস্তা / ন্যায্য)। ক্রিয়া: **buy** (কেনা), **sell** (বেচা), **pay for** (দাম দেওয়া), **spend on** (খরচ করা), **borrow** (ধার নেওয়া), **lend** (ধার দেওয়া), **save** (জমানো), **withdraw** (তোলা), **deposit** (জমা দেওয়া)।',
      why: 'বাজারে, দোকানে, ব্যাংকে — প্রতিদিনের কাজে এই শব্দগুলো লাগে, আর চাকরির পরীক্ষায় borrow / lend, cost / price, spend / waste-এর মতো জোড়া বারবার আসে। ব্যাংকের ফর্ম, অনলাইন পেমেন্ট আর রসিদ পড়তেও এই শব্দগুলো জানা জরুরি।',
      concept: `**বাজারের শব্দ**

| বাংলা | ইংরেজি | উদাহরণ |
|---|---|---|
| দাম | price | What is the **price** of this shirt? |
| দাম পড়া | cost | This shirt **costs** 500 rupees. |
| খুচরো / ফেরত | change | Keep the **change**. |
| ছাড় | discount | They gave me a 10% **discount**. |
| দরদাম করা | bargain | She **bargained** with the seller. |
| রসিদ | receipt | Please give me a **receipt**. |

**টাকার ক্রিয়া**

| বাংলা | ইংরেজি |
|---|---|
| ধার নেওয়া | borrow **from** |
| ধার দেওয়া | lend **to** |
| খরচ করা | spend **on** |
| দাম দেওয়া | pay **for** |
| টাকা তোলা | withdraw |
| টাকা জমা দেওয়া | deposit |
| সঞ্চয় করা | save |`,
      explain: `**borrow বনাম lend:**
- I **borrowed** 100 rupees **from** Rina. (আমি নিলাম)
- Rina **lent** me 100 rupees. / Rina **lent** 100 rupees **to** me. (রিনা দিল)
- "Can you borrow me your pen?" ✗ → **Can you lend me your pen?**

**price বনাম cost:**
- price — নামপদ: The **price** of rice has gone up.
- cost — ক্রিয়া বা নামপদ: It **costs** 50 rupees. / the **cost** of living।
- "How much is the cost of this?" চলে, তবে সহজে — **How much does this cost? / How much is this?**

**expensive বনাম costly:** দুটোই দামি। **cheap** কখনও কখনও "নিম্নমানের" শোনায় — ভদ্রভাবে **inexpensive / reasonable / affordable।**

**ব্যাংকের শব্দ:**
| বাংলা | ইংরেজি |
|---|---|
| সঞ্চয়ী অ্যাকাউন্ট | savings account |
| পাসবই | passbook |
| সুদ | interest |
| ঋণ | loan |
| কিস্তি | instalment |
| চেক | cheque |

দোকানে কথা বলার সময় ছোট, ভদ্র বাক্যই যথেষ্ট — "How much is this?", "Can you give me a discount?", "Do you take UPI?"। এগুলো নিজের মুখে কয়েকবার বললে আসল দোকানে গিয়ে আর আটকাবে না।

**মনে রাখার উপায়:** "borrow — নিজের দিকে টানা (from); lend — অন্যের দিকে দেওয়া (to)।"

**পরীক্ষার ফাঁদ:** "Can you borrow me fifty rupees?" → **Can you lend me fifty rupees?**`,
      rules: [
        { formula: 'borrow from (take) · lend to (give)', note: 'কে নিচ্ছে, কে দিচ্ছে — দেখে ক্রিয়া।' },
        { formula: 'spend money on · pay for · It costs …', note: 'টাকার ক্রিয়ার preposition।' },
      ],
      examples: [
        ex('এই জামাটার দাম কত?', 'What is the price of this shirt?', 'price — নামপদ।'),
        ex('এর দাম পাঁচশো টাকা।', 'It costs five hundred rupees.', 'cost — ক্রিয়া।'),
        ex('খুচরোটা রেখে দিন।', 'Keep the change.', 'change — ফেরত টাকা।'),
        ex('আমি রিনার কাছ থেকে একশো টাকা ধার নিলাম।', 'I borrowed a hundred rupees from Rina.', 'borrow from — মনে রাখো।'),
        ex('তোমার কলমটা একটু ধার দেবে?', 'Can you lend me your pen?', 'lend — দেওয়া।'),
        ex('সে বই কিনতে অনেক টাকা খরচ করে।', 'He spends a lot of money on books.', 'spend on — মনে রাখো।'),
      ],
      translate: [
        { bn: 'তোমার কলমটা একটু ধার দেবে?', en: 'Can you lend me your pen?', literal: 'Can you borrow me your pen?', note: 'দেওয়া — lend।' },
        { bn: 'আমি ব্যাংক থেকে টাকা তুললাম।', en: 'I withdrew money from the bank.', note: 'টাকা তোলা — withdraw।' },
        { bn: 'এর দাম পাঁচশো টাকা।', en: 'It costs five hundred rupees.' },
        { bn: 'খুচরোটা রেখে দিন।', en: 'Keep the change.' },
      ],
      rightWrong: [
        { wrong: 'Can you borrow me your bicycle?', right: 'Can you lend me your bicycle?', why: 'দেওয়া — lend।' },
        { wrong: 'He spends a lot of money in clothes.', right: 'He spends a lot of money on clothes.', why: 'spend on — মনে রাখো।' },
        { wrong: 'I paid the book 200 rupees.', right: 'I paid 200 rupees for the book.', why: 'pay … for — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'cost আর price এক ভাবা', body: '**The price is 50** / **It costs 50** — "The price costs 50" ✗ — মনে রাখো।' },
        { title: 'cheap দিয়ে প্রশংসা', body: 'ভালো জিনিসের দাম কম বোঝাতে **reasonable / affordable** — cheap অনেক সময় খারাপ মান বোঝায়।' },
      ],
      realLife: 'দোকানে: **"How much is this bag? — It costs 800 rupees. — Can you give me a discount? — Okay, 700. — Do you take UPI? — Yes. — Please give me a receipt."**',
      revision: [
        'price — দাম; cost — দাম পড়া; change — খুচরো।',
        'borrow from — নেওয়া; lend to — দেওয়া।',
        'spend on, pay for — মনে রাখো।',
        'withdraw — তোলা; deposit — জমা; interest — সুদ; loan — ঋণ।',
      ],
      items: [
        q('mcq', 1, 'vocab.market_money', { prompt: { en: 'Can you ___ me your pen?', bn: '"ধার দেবে?"' }, options: ['borrow', 'lend', 'take'], answer: 1, whyWrong: ['borrow — ধার নেওয়া।', null, 'take নয়।'] }, 'দেওয়া — lend।'),
        q('mcq', 1, 'vocab.market_money', { prompt: { en: 'This shirt ___ five hundred rupees.', bn: '"দাম পড়ে"' }, options: ['prices', 'costs', 'pays'], answer: 1, whyWrong: ['price এখানে ক্রিয়া নয়।', null, 'pays নয়।'] }, 'cost — ক্রিয়া।'),
        q('mcq', 2, 'vocab.market_money', { prompt: { bn: '"সুদ" ইংরেজিতে কী?' }, options: ['interest', 'instalment', 'discount'], answer: 0, whyWrong: [null, 'instalment — কিস্তি।', 'discount — ছাড়।'] }, 'সুদ — interest।'),
        q('mcq', 2, 'vocab.market_money', { prompt: { en: 'He spends a lot of money ___ books.', bn: 'ঠিক preposition বাছো।' }, options: ['in', 'on', 'for'], answer: 1, whyWrong: ['spend in নয়।', null, 'spend for নয়।'] }, 'spend on — এই নিয়ম।'),
        q('mcq', 3, 'vocab.market_money', { prompt: { bn: '"টাকা তোলা" (ব্যাংক থেকে) ইংরেজিতে কী?' }, options: ['deposit', 'withdraw', 'transfer'], answer: 1, whyWrong: ['deposit — জমা দেওয়া।', null, 'transfer — পাঠানো।'] }, 'withdraw — এই নিয়ম।'),
        q('mcq', 3, 'vocab.market_money', { prompt: { bn: 'ভালো জিনিসের দাম কম — ভদ্রভাবে বলতে কোনটা?' }, options: ['It is cheap and poor.', 'It is quite reasonable.', 'It is costly.'], answer: 1, whyWrong: ['নিন্দা শোনায়।', null, 'costly — দামি।'] }, 'reasonable / affordable — এই নিয়ম।'),
        q('fill', 1, 'vocab.market_money', { prompt: { en: 'Keep the ___. (ফেরত টাকা)', bn: 'ঠিক শব্দ লেখো।' }, accept: ['change'] }, 'change — এই নিয়ম।'),
        q('fill', 2, 'vocab.market_money', { prompt: { en: 'I borrowed some money ___ my friend.', bn: 'ঠিক preposition লেখো।' }, accept: ['from'] }, 'borrow from — এই নিয়ম।'),
        q('error', 2, 'vocab.market_money', { prompt: TAP, segments: ['Could you please', 'borrow me', 'two hundred rupees?'], wrong: 1, fix: 'lend me' }, 'দেওয়া — lend।'),
        q('error', 3, 'vocab.market_money', { prompt: TAP, segments: ['I paid', 'the shopkeeper', 'the shoes 900 rupees.'], wrong: 2, fix: '900 rupees for the shoes' }, 'pay … for — এই নিয়ম।'),
        q('correct', 2, 'vocab.market_money', { prompt: { en: 'She spends too much money in clothes.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She spends too much money on clothes.'] }, 'spend on — এই নিয়ম।'),
        q('translate', 2, 'vocab.market_money', { prompt: { bn: 'আমি ব্যাংক থেকে টাকা তুললাম।' }, accept: ['I withdrew money from the bank.', 'I took out money from the bank.', 'I withdrew some money from the bank.', 'I have withdrawn money from the bank.'] }, 'withdraw — এই নিয়ম।'),
        q('translate', 3, 'vocab.market_money', { prompt: { bn: 'আমি রিনার কাছ থেকে একশো টাকা ধার নিলাম।' }, accept: ['I borrowed a hundred rupees from Rina.', 'I borrowed one hundred rupees from Rina.', 'I borrowed 100 rupees from Rina.', 'I borrowed Rs 100 from Rina.'] }, 'borrow from — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Office and government office', bn: 'অফিস আর সরকারি দপ্তর' },
      minutes: 12,
      concepts: ['vocab.office'],
      learn: 'অফিস আর সরকারি দপ্তরের শব্দ: **application** (আবেদন), **form** (ফর্ম), **fill in / fill out** (পূরণ করা), **submit** (জমা দেওয়া), **attach** (সংযুক্ত করা), **signature / sign** (সই), **certificate** (শংসাপত্র), **document** (কাগজপত্র), **photocopy / attested copy** (প্রত্যয়িত নকল), **deadline / last date** (শেষ তারিখ), **leave** (ছুটি), **salary** (বেতন), **promotion** (পদোন্নতি), **transfer** (বদলি), **officer, clerk, applicant, candidate**।',
      why: 'সরকারি চাকরির পরীক্ষার্থীদের জন্য এই শব্দগুলো দুভাবে দরকার — পরীক্ষার প্রশ্নে (চিঠি, নোটিস, অনুচ্ছেদ) আর বাস্তব জীবনে (ফর্ম পূরণ, আবেদন, দপ্তরের কাজ)। বিজ্ঞপ্তি ঠিকমতো পড়তে না পারলে ভুল কাগজ জমা দেওয়ার ঝুঁকি থাকে।',
      concept: `**ফর্ম আর আবেদন**

| বাংলা | ইংরেজি |
|---|---|
| আবেদন করা | apply (for a post) |
| আবেদনকারী | applicant |
| ফর্ম পূরণ করা | fill in / fill out a form |
| জমা দেওয়া | submit |
| সংযুক্ত করা | attach / enclose |
| সই করা | sign (নামপদ — signature) |
| প্রত্যয়িত নকল | attested / self-attested copy |
| শেষ তারিখ | last date / deadline |
| বিজ্ঞপ্তি | notice / notification |
| শূন্যপদ | vacancy |

**অফিসের কাজ**

| বাংলা | ইংরেজি |
|---|---|
| ছুটি | leave (on leave) |
| বেতন | salary / pay |
| পদোন্নতি | promotion |
| বদলি | transfer |
| অবসর | retirement |
| যোগ দেওয়া | join |
| পদত্যাগ করা | resign |`,
      explain: `**sign বনাম signature:**
- **sign** — ক্রিয়া: Please **sign** here.
- **signature** — নামপদ: Put your **signature** here.
- "Do your signature" ✗ → **Sign here / Put your signature here.**

**leave — অগণনীয়, ছুটি অর্থে:**
- I am **on leave** today.
- He applied for **three days' leave**. (three leaves ✗)

**fill — form-এর সঙ্গে:** fill in the form / fill out the form / fill up the form (ভারতে প্রচলিত, তবে fill in বেশি নিরাপদ)।

**বিজ্ঞপ্তির চেনা শব্দ:**
| শব্দ | অর্থ |
|---|---|
| eligible / eligibility | যোগ্য / যোগ্যতা |
| age limit | বয়সসীমা |
| relaxation | ছাড় (বয়সে) |
| admit card | প্রবেশপত্র |
| merit list | মেধাতালিকা |
| interview / viva voce | সাক্ষাৎকার |
| fee / exempted | ফি / ছাড় পাওয়া |

সরকারি বিজ্ঞপ্তি পড়ার অভ্যাস করো — প্রতিটা নতুন বিজ্ঞপ্তিতে যোগ্যতা, বয়সসীমা, শেষ তারিখ আর কী কী কাগজ লাগবে, এই চারটে জিনিস খুঁজে বের করো। এতে শব্দ শেখা হবে, আর আসল আবেদনের সময় ভুলও হবে না।

**মনে রাখার উপায়:** "sign — করো, signature — দাও; leave — গোনা যায় না, days' leave।"

**পরীক্ষার ফাঁদ:** "I want three leaves." → **I want three days' leave.**`,
      rules: [
        { formula: 'apply for a post · fill in a form · submit · attach / enclose', note: 'আবেদনের ক্রিয়া।' },
        { formula: 'sign (verb) · signature (noun) · leave (uncountable)', note: 'চেনা গোলমাল।' },
      ],
      examples: [
        ex('আমি করণিক পদের জন্য আবেদন করেছি।', 'I have applied for the post of clerk.', 'apply for — মনে রাখো।'),
        ex('ফর্মটা কালো কালিতে পূরণ করুন।', 'Fill in the form in black ink.', 'fill in — মনে রাখো।'),
        ex('শংসাপত্রের প্রত্যয়িত নকল জুড়ে দিন।', 'Attach attested copies of your certificates.', 'attested copy — মনে রাখো।'),
        ex('এখানে সই করুন।', 'Please sign here.', 'sign — ক্রিয়া।'),
        ex('আজ আমি ছুটিতে আছি।', 'I am on leave today.', 'on leave — মনে রাখো।'),
        ex('আবেদনের শেষ তারিখ ৩১ জানুয়ারি।', 'The last date for applications is 31 January.', 'last date — মনে রাখো।'),
      ],
      translate: [
        { bn: 'আমার তিন দিনের ছুটি দরকার।', en: 'I need three days\' leave.', literal: 'I need three leaves.', note: 'leave — অগণনীয়।' },
        { bn: 'এখানে সই করুন।', en: 'Please sign here.', literal: 'Please do your signature here.', note: 'sign — ক্রিয়া।' },
        { bn: 'আমি করণিক পদের জন্য আবেদন করেছি।', en: 'I have applied for the post of clerk.' },
        { bn: 'আজ আমি ছুটিতে আছি।', en: 'I am on leave today.' },
      ],
      rightWrong: [
        { wrong: 'I want three leaves.', right: 'I want three days\' leave.', why: 'leave — অগণনীয়।' },
        { wrong: 'Please do your signature here.', right: 'Please sign here.', why: 'sign — ক্রিয়া।' },
        { wrong: 'He has applied to the post of teacher.', right: 'He has applied for the post of teacher.', why: 'পদের জন্য — apply for।' },
      ],
      mistakes: [
        { title: 'resign from-এর পরে job', body: '**He resigned from his job / resigned his post** — দুটোই চলে; "resigned the job from" ✗।' },
        { title: 'join duty — ভুল ব্যবহার', body: '**He joined duty** ভারতীয় প্রচলিত; আনুষ্ঠানিক ইংরেজিতে **He joined the office / reported for duty।**' },
      ],
      realLife: 'দপ্তরে: **"Good morning. I have come to submit my application for the post of Group D. I have filled in the form and attached self-attested copies of my certificates. Where should I sign?"**',
      revision: [
        'apply for, fill in, submit, attach — মনে রাখো।',
        'sign — ক্রিয়া; signature — নামপদ।',
        'leave — অগণনীয়: three days\' leave, on leave।',
        'eligible, age limit, admit card, merit list, vacancy — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'vocab.office', { prompt: { bn: '"শূন্যপদ" ইংরেজিতে কী?' }, options: ['vacancy', 'vacation', 'vacant'], answer: 0, whyWrong: [null, 'vacation — ছুটি কাটানো।', 'vacant — বিশেষণ।'] }, 'শূন্যপদ — vacancy।'),
        q('mcq', 1, 'vocab.office', { prompt: { en: 'Please ___ here.', bn: '"সই করুন"' }, options: ['signature', 'sign', 'signing'], answer: 1, whyWrong: ['signature — নামপদ।', null, 'আদেশে V1।'] }, 'sign — ক্রিয়া।'),
        q('mcq', 2, 'vocab.office', { prompt: { en: 'I need three ___.', bn: '"তিন দিনের ছুটি"' }, options: ['leaves', 'days\' leave', 'leave days'], answer: 1, whyWrong: ['leave অগণনীয়।', null, 'প্রচলিত নয়।'] }, 'days\' leave — এই নিয়ম।'),
        q('mcq', 2, 'vocab.office', { prompt: { bn: '"বদলি" ইংরেজিতে কী?' }, options: ['promotion', 'transfer', 'retirement'], answer: 1, whyWrong: ['promotion — পদোন্নতি।', null, 'retirement — অবসর।'] }, 'বদলি — transfer।'),
        q('mcq', 3, 'vocab.office', { prompt: { bn: '"admit card" কী?' }, options: ['ভর্তির রসিদ', 'পরীক্ষার প্রবেশপত্র', 'পরিচয়পত্র'], answer: 1, whyWrong: ['রসিদ নয়।', null, 'পরিচয়পত্র — identity card।'] }, 'admit card — প্রবেশপত্র।'),
        q('mcq', 3, 'vocab.office', { prompt: { bn: '"eligible" মানে কী?' }, options: ['যোগ্য', 'বয়সসীমা', 'ছাড়'], answer: 0, whyWrong: [null, 'age limit — মনে রাখো।', 'relaxation — মনে রাখো।'] }, 'eligible — যোগ্য।'),
        q('fill', 1, 'vocab.office', { prompt: { en: 'I am ___ leave today.', bn: 'ঠিক preposition লেখো।' }, accept: ['on'] }, 'on leave — এই নিয়ম।'),
        q('fill', 2, 'vocab.office', { prompt: { en: 'She has applied ___ the post of nurse.', bn: 'ঠিক preposition লেখো।' }, accept: ['for'] }, 'apply for — এই নিয়ম।'),
        q('error', 2, 'vocab.office', { prompt: TAP, segments: ['The officer asked me', 'to do my signature', 'on every page.'], wrong: 1, fix: 'to sign' }, 'sign — ক্রিয়া।'),
        q('error', 3, 'vocab.office', { prompt: TAP, segments: ['He took', 'five leaves', 'to attend his sister\'s wedding.'], wrong: 1, fix: 'five days\' leave' }, 'leave — অগণনীয়।'),
        q('correct', 2, 'vocab.office', { prompt: { en: 'I want two leaves next week.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I want two days\' leave next week.', 'I want two days of leave next week.', 'I want leave for two days next week.'] }, 'leave — অগণনীয়।'),
        q('translate', 2, 'vocab.office', { prompt: { bn: 'আজ আমি ছুটিতে আছি।' }, accept: ['I am on leave today.', 'Today I am on leave.'] }, 'on leave — এই নিয়ম।'),
        q('translate', 3, 'vocab.office', { prompt: { bn: 'আমি করণিক পদের জন্য আবেদন করেছি।' }, accept: ['I have applied for the post of clerk.', 'I applied for the post of clerk.', 'I have applied for the post of a clerk.', 'I have applied for the clerk post.', 'I have applied for a clerk\'s post.'] }, 'apply for — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Travel', bn: 'যাতায়াত আর ভ্রমণ' },
      minutes: 10,
      concepts: ['vocab.travel'],
      learn: 'যাতায়াতের শব্দ: **ticket, fare** (ভাড়া), **platform, booking counter, waiting room, reservation, berth** (শোয়ার আসন), **luggage / baggage, journey** (যাত্রা), **trip / tour** (ভ্রমণ), **departure / arrival** (ছাড়া / পৌঁছনো), **delay** (দেরি), **board** (ওঠা), **get off** (নামা)। যানবাহনের preposition: **by bus, by train, on foot**; নির্দিষ্ট গাড়ি হলে **on the 8 o\'clock bus, in my car**; ওঠা-নামা: **get on / off a bus, train** কিন্তু **get in / out of a car, taxi**।',
      why: 'রেল আর বাসে যাতায়াত, টিকিট কাটা, পথ জিজ্ঞেস করা — রোজকার কাজ। রেলের চাকরির পরীক্ষায় আর ভ্রমণের অনুচ্ছেদে এই শব্দগুলো নিয়মিত আসে। "I came by walk", "get down from the bus" — এমন ভারতীয় গঠন আনুষ্ঠানিক ইংরেজিতে ভুল ধরা হয়।',
      concept: `**রেল আর বাস**

| বাংলা | ইংরেজি |
|---|---|
| ভাড়া | fare |
| টিকিট ঘর | booking counter / ticket counter |
| সংরক্ষণ | reservation |
| শোয়ার আসন | berth |
| প্রতীক্ষালয় | waiting room |
| মালপত্র | luggage / baggage |
| ছাড়ার সময় | departure |
| পৌঁছনোর সময় | arrival |
| দেরিতে চলা | running late / delayed |

**যানবাহনের preposition**

| ✗ | ✓ |
|---|---|
| by walk | on foot |
| by the bus | by bus |
| get down from the bus | get off the bus |
| get down from the car | get out of the car |
| in the bus (চলার সময়) | on the bus |`,
      explain: `**journey, trip, travel, tour:**
- **journey** — এক জায়গা থেকে আরেক জায়গায় যাওয়া: a long train **journey**।
- **trip** — ছোট ভ্রমণ, ফিরে আসা: a school **trip** to Digha।
- **tour** — অনেক জায়গা ঘোরা: a **tour** of North Bengal।
- **travel** — সাধারণত ক্রিয়া: I love to **travel**. (a travel ✗)

**on বনাম in (যানবাহন):**
- বড় যান, দাঁড়ানো যায় — **on**: on the bus, on the train, on the plane।
- ছোট যান — **in**: in a car, in a taxi, in an auto।

**পথ জিজ্ঞেস করা:**
- Excuse me, how do I get to the station?
- Which platform does the Darjeeling Mail leave from?
- Is this the right bus for Howrah?

**পথ বলা:** go straight, turn left / right, take the second turning, it is opposite / next to the post office।

রেলস্টেশনের ঘোষণা আর বোর্ডগুলো খেয়াল করে শোনো আর পড়ো — "The train is running late by thirty minutes", "Platform number four" — এগুলো বাস্তব ইংরেজি শেখার বিনা খরচের পাঠ।

ভ্রমণের শব্দ শেখার একটা সহজ উপায় হলো নিজের শেষ যাত্রাটা ইংরেজিতে বর্ণনা করা — কোথা থেকে কোথায় গেলে, কীসে গেলে, ভাড়া কত লাগল, কোথায় নামলে, ট্রেন সময়ে ছিল কিনা। নিজের অভিজ্ঞতার সঙ্গে জোড়া শব্দ সহজে ভোলা যায় না, আর পরীক্ষার অনুচ্ছেদ লেখাতেও এই অনুশীলন সরাসরি কাজে লাগে।

**মনে রাখার উপায়:** "হাঁটা — on foot; বাস / ট্রেন — on, get off; গাড়ি / ট্যাক্সি — in, get out of।"

**পরীক্ষার ফাঁদ:** "I came to school by walk." → **I came to school on foot.**`,
      rules: [
        { formula: 'by bus / by train / on foot · on the bus · in a car', note: 'যানবাহনের preposition।' },
        { formula: 'get on / off (bus, train) · get in / out of (car, taxi)', note: 'ওঠা-নামার ক্রিয়া।' },
      ],
      examples: [
        ex('আমি হেঁটে স্কুলে আসি।', 'I come to school on foot.', 'by walk নয়।'),
        ex('পরের স্টপে নামো।', 'Get off at the next stop.', 'get down নয়।'),
        ex('ট্রেনটা আধঘণ্টা দেরিতে চলছে।', 'The train is running thirty minutes late.', 'running late — মনে রাখো।'),
        ex('দিঘা পর্যন্ত বাসভাড়া কত?', 'What is the bus fare to Digha?', 'fare — ভাড়া।'),
        ex('স্টেশনে কীভাবে যাব?', 'How do I get to the station?', 'পথ জিজ্ঞেস।'),
        ex('সে ট্যাক্সি থেকে নামল।', 'She got out of the taxi.', 'ছোট গাড়ি — get out of।'),
      ],
      translate: [
        { bn: 'আমি হেঁটে স্কুলে আসি।', en: 'I come to school on foot.', literal: 'I come to school by walk.', note: 'on foot — মনে রাখো।' },
        { bn: 'পরের স্টপে নামো।', en: 'Get off at the next stop.', literal: 'Get down at the next stop.', note: 'get off — মনে রাখো।' },
        { bn: 'দিঘা পর্যন্ত বাসভাড়া কত?', en: 'What is the bus fare to Digha?' },
        { bn: 'স্টেশনে কীভাবে যাব?', en: 'How do I get to the station?' },
      ],
      rightWrong: [
        { wrong: 'I came here by walk.', right: 'I came here on foot.', why: 'হাঁটা — on foot।' },
        { wrong: 'He got down from the bus.', right: 'He got off the bus.', why: 'বাস থেকে নামা — get off।' },
        { wrong: 'We went by the train.', right: 'We went by train.', why: 'by-এর পরে article নয়।' },
      ],
      mistakes: [
        { title: 'a travel — ভুল ব্যবহার', body: 'travel সাধারণত ক্রিয়া — **a trip / a journey** লেখো, a travel ✗।' },
        { title: 'fare আর fair', body: '**fare** — ভাড়া; **fair** — মেলা বা ন্যায্য। উচ্চারণ এক, বানান আলাদা।' },
      ],
      realLife: 'স্টেশনে: **"Excuse me, which platform does the Kanchankanya Express leave from? — Platform 9, but it is running late by forty minutes. You can wait in the waiting room."**',
      revision: [
        'fare, reservation, berth, departure, arrival — মনে রাখো।',
        'by bus / by train, on foot — মনে রাখো।',
        'get on / off — বাস, ট্রেন; get in / out of — গাড়ি, ট্যাক্সি।',
        'journey, trip, tour — নামপদ; travel — ক্রিয়া।',
      ],
      items: [
        q('mcq', 1, 'vocab.travel', { prompt: { en: 'I come to school ___.', bn: '"হেঁটে"' }, options: ['by walk', 'on foot', 'by foot walk'], answer: 1, whyWrong: ['by walk ভুল।', null, 'ভুল গঠন।'] }, 'on foot — এই নিয়ম।'),
        q('mcq', 1, 'vocab.travel', { prompt: { bn: '"ভাড়া" (বাস বা ট্রেনের) ইংরেজিতে কী?' }, options: ['fair', 'fare', 'fee'], answer: 1, whyWrong: ['fair — মেলা / ন্যায্য।', null, 'fee — ফি।'] }, 'fare — এই নিয়ম।'),
        q('mcq', 2, 'vocab.travel', { prompt: { en: 'Get ___ the bus at the next stop.', bn: '"বাস থেকে নামো"' }, options: ['down from', 'off', 'out of'], answer: 1, whyWrong: ['ভারতীয় গঠন।', null, 'out of — গাড়ি / ট্যাক্সি।'] }, 'get off — এই নিয়ম।'),
        q('mcq', 2, 'vocab.travel', { prompt: { en: 'She got ___ the taxi.', bn: '"ট্যাক্সি থেকে নামল"' }, options: ['off', 'out of', 'down'], answer: 1, whyWrong: ['off — বাস / ট্রেন।', null, 'down নয়।'] }, 'get out of — এই নিয়ম।'),
        q('mcq', 3, 'vocab.travel', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['We went on a travel to Sikkim.', 'We went on a trip to Sikkim.', 'We went on a travelling to Sikkim.'], answer: 1, whyWrong: ['a travel নয়।', null, 'ভুল।'] }, 'a trip — এই নিয়ম।'),
        q('mcq', 3, 'vocab.travel', { prompt: { en: 'The train is running ___ by twenty minutes.', bn: '"দেরিতে চলছে"' }, options: ['lately', 'late', 'later'], answer: 1, whyWrong: ['lately — সম্প্রতি।', null, 'later — পরে।'] }, 'running late — এই নিয়ম।'),
        q('fill', 1, 'vocab.travel', { prompt: { en: 'We went to Puri ___ train.', bn: 'ঠিক preposition লেখো।' }, accept: ['by'] }, 'by train — এই নিয়ম।'),
        q('fill', 2, 'vocab.travel', { prompt: { en: 'I have booked a lower ___ in the sleeper coach.', bn: '"শোয়ার আসন"' }, accept: ['berth'] }, 'berth — এই নিয়ম।'),
        q('error', 2, 'vocab.travel', { prompt: TAP, segments: ['My grandfather', 'goes to the market', 'by walk every day.'], wrong: 2, fix: 'on foot every day.' }, 'on foot — এই নিয়ম।'),
        q('error', 3, 'vocab.travel', { prompt: TAP, segments: ['The passengers', 'got down from the train', 'at Malda.'], wrong: 1, fix: 'got off the train' }, 'get off — এই নিয়ম।'),
        q('correct', 2, 'vocab.travel', { prompt: { en: 'We went to Digha by the bus.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['We went to Digha by bus.'] }, 'by-এর পরে article নয়।'),
        q('translate', 2, 'vocab.travel', { prompt: { bn: 'স্টেশনে কীভাবে যাব?' }, accept: ['How do I get to the station?', 'How can I get to the station?', 'How do I go to the station?', 'How can I go to the station?', 'How do I reach the station?', 'How can I reach the station?'] }, 'পথ জিজ্ঞেস।'),
        q('translate', 3, 'vocab.travel', { prompt: { bn: 'পরের স্টপে নামো।' }, accept: ['Get off at the next stop.', 'Please get off at the next stop.'] }, 'get off — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Health', bn: 'স্বাস্থ্য আর অসুখ' },
      minutes: 10,
      concepts: ['vocab.health'],
      learn: 'অসুখ বোঝাতে ইংরেজিতে **have** বা **have got** — **I have a headache, I have a fever, I have a cold, I have a cough**। ব্যথার শব্দ: **headache, toothache, stomach ache, backache**; শরীরের জায়গা + **pain**: **pain in my knee / chest**। ডাক্তারের কাছে: **appointment, prescription** (ওষুধের তালিকা), **dose, tablet, injection, check-up, operation**। কাজ: **see a doctor, take medicine, get well, recover from**।',
      why: 'ডাক্তার, হাসপাতাল, ছুটির আবেদন — অসুস্থতার কথা ইংরেজিতে জানানো দরকার হয়। "I am having fever", "My head is paining", "I am suffering with cold" — এগুলো বাংলা থেকে আক্ষরিক অনুবাদের ফল; ঠিক রূপটা জানা থাকলে ছুটির আবেদন আর ডাক্তারের সঙ্গে কথা দুটোই সহজ হয়।',
      concept: `**অসুখ বলা**

| ✗ | ✓ |
|---|---|
| I am having fever. | I have a fever. / I have fever. |
| My head is paining. | I have a headache. / My head hurts. |
| My stomach is paining. | I have a stomach ache. |
| I am suffering with cold. | I have a cold. |
| Doctor gave me medicines. | The doctor prescribed some medicines. |

**হাসপাতাল আর ডাক্তার**

| বাংলা | ইংরেজি |
|---|---|
| ডাক্তার দেখানো | see / consult a doctor |
| ওষুধ খাওয়া | take medicine |
| প্রেসক্রিপশন | prescription |
| সাক্ষাতের সময় | appointment |
| ভর্তি হওয়া | be admitted to hospital |
| ছুটি পাওয়া (হাসপাতাল থেকে) | be discharged |
| সেরে ওঠা | recover / get well |`,
      explain: `**ache বনাম pain:**
- **ache** — একটানা হালকা ব্যথা, শব্দের সঙ্গে জুড়ে: headache, toothache, earache।
- **pain** — যে কোনো ব্যথা, জায়গা বলে: a sharp **pain in** my chest।
- **hurt** — ক্রিয়া: My leg **hurts**. (My leg is paining ✗)

**take medicine (eat medicine ✗):** Take this tablet twice a day **after meals**.

**ছুটির আবেদনে:**
- I am suffering **from** high fever. (suffer with ✗)
- The doctor has advised me **to take complete rest** for three days.

**শুভকামনা:** Get well soon! / I hope you feel better soon.

**শরীরের কিছু শব্দ:**
| বাংলা | ইংরেজি |
|---|---|
| গলা ব্যথা | sore throat |
| সর্দি | cold |
| কাশি | cough |
| বমি | vomiting |
| মাথা ঘোরা | dizziness / feeling dizzy |
| রক্তচাপ | blood pressure |

ডাক্তারের কাছে গেলে কয়েকটা কথা গুছিয়ে বলতে পারলে কাজ সহজ হয় — কী সমস্যা, কবে থেকে, কোথায় ব্যথা। "I have had a fever since Monday, and I have a sore throat" — এমন একটা বাক্যই অনেক তথ্য দেয়।

মনে রেখো, বাংলায় আমরা "মাথা ব্যথা করছে" বলি ঘটমান রূপে, কিন্তু ইংরেজিতে অসুখের কথা সাধারণত সাধারণ বর্তমান কালে have দিয়ে বলা হয়। এই একটা পার্থক্য মনে রাখলে স্বাস্থ্য নিয়ে বেশিরভাগ ভুল এড়ানো যায়, আর ডাক্তার বা অফিসের কাছে লেখা আবেদনও পরিষ্কার শোনায়।

**মনে রাখার উপায়:** "অসুখ — have; ব্যথার জায়গা — hurts; ওষুধ — take।"

**পরীক্ষার ফাঁদ:** "My head is paining since morning." → **I have had a headache since morning.**`,
      rules: [
        { formula: 'have a fever / a cold / a headache · My leg hurts.', note: 'অসুখে have, ব্যথায় hurt।' },
        { formula: 'see a doctor · take medicine · suffer from · recover from', note: 'স্বাস্থ্যের চেনা জোড়া।' },
      ],
      examples: [
        ex('আমার জ্বর হয়েছে।', 'I have a fever.', 'am having নয়।'),
        ex('আমার মাথা ব্যথা করছে।', 'I have a headache.', 'head is paining নয়।'),
        ex('আমার পা ব্যথা করছে।', 'My leg hurts.', 'hurt — ক্রিয়া।'),
        ex('দিনে দু-বার ওষুধটা খাবে।', 'Take this medicine twice a day.', 'take medicine — মনে রাখো।'),
        ex('তোমার ডাক্তার দেখানো উচিত।', 'You should see a doctor.', 'see a doctor — মনে রাখো।'),
        ex('তাড়াতাড়ি সেরে ওঠো!', 'Get well soon!', 'শুভকামনা।'),
      ],
      translate: [
        { bn: 'আমার মাথা ব্যথা করছে।', en: 'I have a headache.', literal: 'My head is paining.', note: 'headache — মনে রাখো।' },
        { bn: 'দিনে দু-বার ওষুধটা খাবে।', en: 'Take this medicine twice a day.', literal: 'Eat this medicine twice a day.', note: 'take medicine — মনে রাখো।' },
        { bn: 'তোমার ডাক্তার দেখানো উচিত।', en: 'You should see a doctor.' },
        { bn: 'আমার গলা ব্যথা।', en: 'I have a sore throat.' },
      ],
      rightWrong: [
        { wrong: 'My stomach is paining.', right: 'I have a stomach ache.', why: 'ব্যথা — ache / hurts।' },
        { wrong: 'I am having cold.', right: 'I have a cold.', why: 'have a cold — মনে রাখো।' },
        { wrong: 'Eat this tablet after food.', right: 'Take this tablet after food.', why: 'ওষুধ — take।' },
      ],
      mistakes: [
        { title: 'pain ক্রিয়া হিসেবে', body: '**My back is paining** ✗ → **My back hurts / I have a backache।** — মনে রাখো।' },
        { title: 'show the doctor — ভুল ব্যবহার', body: '"ডাক্তার দেখানো" — **see / consult a doctor;** show the doctor ✗।' },
      ],
      realLife: 'ছুটির আবেদনে: **"I have had a high fever and a sore throat since Monday. The doctor has advised me to take complete rest for three days. Kindly grant me leave from 10 to 12 March."**',
      revision: [
        'have a fever / cold / cough / headache — মনে রাখো।',
        'ব্যথা — ache, pain in, hurts; paining নয়।',
        'see a doctor, take medicine, prescription, appointment — মনে রাখো।',
        'suffer from, recover from, get well soon — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'vocab.health', { prompt: { bn: '"আমার জ্বর হয়েছে" — কোনটা ঠিক?' }, options: ['I am having fever.', 'I have a fever.', 'I am fever.'], answer: 1, whyWrong: ['am having ভারতীয় গঠন।', null, 'ভুল।'] }, 'have a fever — এই নিয়ম।'),
        q('mcq', 1, 'vocab.health', { prompt: { en: '___ this tablet twice a day.', bn: '"ওষুধটা খাও"' }, options: ['Eat', 'Take', 'Drink'], answer: 1, whyWrong: ['ওষুধ — take।', null, 'drink — তরল।'] }, 'take medicine — এই নিয়ম।'),
        q('mcq', 2, 'vocab.health', { prompt: { bn: '"গলা ব্যথা" ইংরেজিতে কী?' }, options: ['throat pain', 'sore throat', 'neck ache'], answer: 1, whyWrong: ['প্রচলিত নয়।', null, 'neck — ঘাড়।'] }, 'sore throat — এই নিয়ম।'),
        q('mcq', 2, 'vocab.health', { prompt: { en: 'My leg ___ after the long walk.', bn: '"ব্যথা করছে"' }, options: ['is paining', 'hurts', 'pains me'], answer: 1, whyWrong: ['paining ভুল।', null, 'প্রচলিত নয়।'] }, 'hurts — এই নিয়ম।'),
        q('mcq', 3, 'vocab.health', { prompt: { bn: '"prescription" মানে কী?' }, options: ['ডাক্তারের লেখা ওষুধের তালিকা', 'হাসপাতালের বিল', 'ডাক্তারের সাক্ষাতের সময়'], answer: 0, whyWrong: [null, 'বিল — bill।', 'appointment — মনে রাখো।'] }, 'prescription — এই নিয়ম।'),
        q('mcq', 3, 'vocab.health', { prompt: { en: 'He was ___ from the hospital yesterday.', bn: '"হাসপাতাল থেকে ছুটি পেল"' }, options: ['admitted', 'discharged', 'released'], answer: 1, whyWrong: ['admitted — ভর্তি।', null, 'released — জেল থেকে।'] }, 'discharged — এই নিয়ম।'),
        q('fill', 1, 'vocab.health', { prompt: { en: 'You should ___ a doctor.', bn: '"ডাক্তার দেখানো উচিত"' }, accept: ['see', 'consult', 'visit'] }, 'see a doctor — এই নিয়ম।'),
        q('fill', 2, 'vocab.health', { prompt: { en: 'I have a ___ in my tooth. (দাঁতে ব্যথা — এক শব্দে: tooth + ache)', bn: 'এক শব্দে লেখো।' }, accept: ['toothache'] }, 'toothache — এই নিয়ম।'),
        q('error', 2, 'vocab.health', { prompt: TAP, segments: ['Since yesterday,', 'my head is paining', 'very badly.'], wrong: 1, fix: 'I have had a headache' }, 'headache — এই নিয়ম।'),
        q('error', 3, 'vocab.health', { prompt: TAP, segments: ['She took her son', 'to show the doctor', 'in the evening.'], wrong: 1, fix: 'to see the doctor' }, 'see a doctor — এই নিয়ম।'),
        q('correct', 2, 'vocab.health', { prompt: { en: 'I am having cold.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I have a cold.', 'I have got a cold.'] }, 'have a cold — এই নিয়ম।'),
        q('translate', 2, 'vocab.health', { prompt: { bn: 'আমার গলা ব্যথা।' }, accept: ['I have a sore throat.', 'I have got a sore throat.', 'My throat hurts.', 'My throat is sore.'] }, 'sore throat — এই নিয়ম।'),
        q('translate', 3, 'vocab.health', { prompt: { bn: 'তোমার ডাক্তার দেখানো উচিত।' }, accept: ['You should see a doctor.', 'You should consult a doctor.', 'You ought to see a doctor.', 'You should visit a doctor.', 'You should go to a doctor.'] }, 'see a doctor — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: 'Study', bn: 'পড়াশোনা আর পরীক্ষা' },
      minutes: 10,
      concepts: ['vocab.study'],
      learn: 'পড়াশোনার শব্দ: **syllabus, subject, chapter, notes, revision, mock test, question paper, answer script, marks / score, result, pass / fail, rank, merit**। ক্রিয়ার জোড়া — এখানেই বেশি ভুল হয়: **take / sit (for) / write an exam** (give exam ✗ — ভারতীয়); **pass an exam** (উত্তীর্ণ হওয়া), **fail an exam / fail in an exam**; **attend a class**; **do homework** (make homework ✗); **revise a chapter**; **score / get 80 marks**; **study / learn** — study = পড়াশোনা করা, learn = শিখে ফেলা।',
      why: 'নিজের পড়াশোনার কথা বলা, ইন্টারভিউতে শিক্ষাগত যোগ্যতা জানানো, চিঠিতে পরীক্ষার কথা লেখা — সব জায়গায় এই শব্দগুলো লাগে। "I gave my exam", "I passed out from college", "make homework" — এগুলো এড়াতে পারলে ইংরেজি অনেক স্বাভাবিক শোনায়।',
      concept: `**পরীক্ষার ক্রিয়া**

| ✗ (ভারতীয় / ভুল) | ✓ |
|---|---|
| I gave my exam. | I took / sat / wrote my exam. |
| I made my homework. | I did my homework. |
| I passed out from college in 2020. | I graduated from college in 2020. / I finished college in 2020. |
| I got 80 numbers. | I got / scored 80 marks. |
| He failed in maths. | He failed maths. / He failed in maths. (দুটোই চলে) |

**পড়াশোনার শব্দ**

| বাংলা | ইংরেজি |
|---|---|
| পাঠ্যক্রম | syllabus |
| মহড়া পরীক্ষা | mock test |
| উত্তরপত্র | answer script / answer sheet |
| প্রাপ্ত নম্বর | marks / score |
| ফল | result |
| মেধাতালিকা | merit list |
| ঝালিয়ে নেওয়া | revise / revision |
| মুখস্থ করা | learn by heart / memorise |`,
      explain: `**study বনাম learn:**
- **study** — পড়ার কাজটা: I **study** for three hours every day.
- **learn** — জ্ঞান বা দক্ষতা অর্জন: I **learnt** a new word today.
- **teach** — শেখানো: Who **taught** you English? ("Who learnt you English?" ✗)

**pass বনাম passed out:**
- **pass** — পরীক্ষায় উত্তীর্ণ: She **passed** Madhyamik in 2022.
- **pass out** — আসল অর্থ "অজ্ঞান হয়ে যাওয়া"; কলেজ শেষ বোঝাতে **graduate / finish** নিরাপদ।

**marks — বহুবচন:** I got 85 **marks** in English. ("85 numbers" ✗)

**কোথায় পড়ো:**
- I **study in** Class Ten. / I **am in** Class Ten.
- I **study at** Siliguri College.
- I **am doing** a B.A. in History.

**পরীক্ষার কিছু ক্রিয়া:**
| বাংলা | ইংরেজি |
|---|---|
| প্রশ্নের উত্তর দেওয়া | answer a question |
| ফর্ম ভরা | fill in the exam form |
| ফল বেরোনো | the result is out / is published |
| পরীক্ষা বাতিল | the exam is cancelled |
| পরীক্ষা পিছিয়ে যাওয়া | the exam is postponed |

প্রতিদিন পড়ার শেষে ইংরেজিতে দু-লাইন লেখো — আজ কী পড়লে, কী শিখলে, কাল কী revise করবে। এই ছোট অভ্যাস একসঙ্গে শব্দভান্ডার আর লেখা দুটোই বাড়ায়।

ভারতীয় ইংরেজির কিছু শব্দ, যেমন prepone বা passed out, দেশের ভেতরে সবাই বোঝে, তবে আন্তর্জাতিক পরীক্ষায় আর আনুষ্ঠানিক লেখায় সাধারণ ইংরেজি রূপটাই নিরাপদ।

**মনে রাখার উপায়:** "exam — take / write; homework — do; নম্বর — marks; শেখানো — teach।"

**পরীক্ষার ফাঁদ:** "Who learnt you English?" → **Who taught you English?**`,
      rules: [
        { formula: 'take / write an exam · do homework · score marks · pass / fail an exam', note: 'পড়াশোনার নির্দিষ্ট জোড়া।' },
        { formula: 'study (the activity) · learn (gain) · teach (give)', note: 'শেখা আর শেখানো আলাদা।' },
      ],
      examples: [
        ex('আমি গত সপ্তাহে পরীক্ষা দিয়েছি।', 'I took my exam last week.', 'gave নয়।'),
        ex('আমি হোমওয়ার্ক শেষ করেছি।', 'I have done my homework.', 'make নয়।'),
        ex('আমি ইংরেজিতে ৮৫ নম্বর পেয়েছি।', 'I got 85 marks in English.', 'numbers নয়।'),
        ex('তোমাকে ইংরেজি কে শিখিয়েছে?', 'Who taught you English?', 'teach — শেখানো।'),
        ex('পরীক্ষা পিছিয়ে গেছে।', 'The exam has been postponed.', 'postpone — মনে রাখো।'),
        ex('মাধ্যমিকের ফল বেরিয়েছে।', 'The Madhyamik result is out.', 'result is out — মনে রাখো।'),
      ],
      translate: [
        { bn: 'আমি গত সপ্তাহে পরীক্ষা দিয়েছি।', en: 'I took my exam last week.', literal: 'I gave my exam last week.', note: 'take / write an exam — মনে রাখো।' },
        { bn: 'তোমাকে ইংরেজি কে শিখিয়েছে?', en: 'Who taught you English?', literal: 'Who learnt you English?', note: 'teach — মনে রাখো।' },
        { bn: 'আমি হোমওয়ার্ক শেষ করেছি।', en: 'I have done my homework.' },
        { bn: 'পরীক্ষা পিছিয়ে গেছে।', en: 'The exam has been postponed.' },
      ],
      rightWrong: [
        { wrong: 'I made my homework.', right: 'I did my homework.', why: 'do homework — মনে রাখো।' },
        { wrong: 'I got 90 numbers in maths.', right: 'I got 90 marks in maths.', why: 'marks — মনে রাখো।' },
        { wrong: 'My uncle learnt me swimming.', right: 'My uncle taught me swimming.', why: 'শেখানো — teach।' },
      ],
      mistakes: [
        { title: 'give exam — ভুল ব্যবহার', body: 'ইংরেজিতে **take / sit / write an exam** — শিক্ষক পরীক্ষা নেন (**give / set an exam**)।' },
        { title: 'কলেজ শেষ করা অর্থে passed out', body: 'কলেজ শেষ বোঝাতে **graduated / completed** লেখো; passed out-এর মূল অর্থ অজ্ঞান হওয়া। (সেনা বা পুলিশের ট্রেনিং শেষ করলে passed out ঠিক।)' },
      ],
      realLife: 'ইন্টারভিউতে: **"I graduated in History from North Bengal University in 2023. I am now preparing for the WBCS exam. I take a mock test every Sunday and revise my notes every night."**',
      revision: [
        'take / write an exam; do homework; score marks — মনে রাখো।',
        'study — পড়া; learn — শেখা; teach — শেখানো।',
        'graduate / finish college — passed out নয়।',
        'syllabus, mock test, answer script, result, merit list — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'vocab.study', { prompt: { en: 'I have ___ my homework.', bn: '"হোমওয়ার্ক করেছি"' }, options: ['made', 'done', 'given'], answer: 1, whyWrong: ['make নয়।', null, 'give নয়।'] }, 'do homework — এই নিয়ম।'),
        q('mcq', 1, 'vocab.study', { prompt: { en: 'I got 80 ___ in science.', bn: '"নম্বর"' }, options: ['numbers', 'marks', 'points'], answer: 1, whyWrong: ['numbers ভুল।', null, 'পরীক্ষায় marks।'] }, 'marks — এই নিয়ম।'),
        q('mcq', 2, 'vocab.study', { prompt: { en: 'Who ___ you mathematics?', bn: '"শিখিয়েছে"' }, options: ['learnt', 'taught', 'studied'], answer: 1, whyWrong: ['learn — নিজে শেখা।', null, 'study — পড়া।'] }, 'teach — এই নিয়ম।'),
        q('mcq', 2, 'vocab.study', { prompt: { bn: '"মহড়া পরীক্ষা" ইংরেজিতে কী?' }, options: ['mock test', 'merit test', 'main test'], answer: 0, whyWrong: [null, 'নয়।', 'নয়।'] }, 'mock test — এই নিয়ম।'),
        q('mcq', 3, 'vocab.study', { prompt: { bn: 'কোন বাক্যটি আনুষ্ঠানিক ইংরেজিতে ঠিক?' }, options: ['I gave my final exam in May.', 'I took my final exam in May.', 'I made my final exam in May.'], answer: 1, whyWrong: ['give exam ভারতীয়।', null, 'ভুল।'] }, 'take an exam — এই নিয়ম।'),
        q('mcq', 3, 'vocab.study', { prompt: { en: 'The exam has been ___ to next month.', bn: '"পিছিয়ে গেছে"' }, options: ['cancelled', 'postponed', 'preponed'], answer: 1, whyWrong: ['cancelled — বাতিল।', null, 'preponed — ভারতীয়, এগিয়ে আনা।'] }, 'postponed — এই নিয়ম।'),
        q('fill', 1, 'vocab.study', { prompt: { en: 'She ___ the exam with good marks. (উত্তীর্ণ হল)', bn: 'ঠিক ক্রিয়া লেখো (অতীত)।' }, accept: ['passed'] }, 'pass — এই নিয়ম।'),
        q('fill', 2, 'vocab.study', { prompt: { en: 'I always ___ my notes the night before a test.', bn: '"ঝালিয়ে নিই"' }, accept: ['revise', 'review', 'go through'] }, 'revise — এই নিয়ম।'),
        q('error', 2, 'vocab.study', { prompt: TAP, segments: ['Last year', 'I gave', 'the Madhyamik examination.'], wrong: 1, fix: 'I took' }, 'take an exam — এই নিয়ম।'),
        q('error', 3, 'vocab.study', { prompt: TAP, segments: ['Our teacher', 'learnt us', 'a new poem today.'], wrong: 1, fix: 'taught us' }, 'teach — এই নিয়ম।'),
        q('correct', 2, 'vocab.study', { prompt: { en: 'I got 90 numbers in English.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I got 90 marks in English.', 'I scored 90 marks in English.', 'I got ninety marks in English.'] }, 'marks — এই নিয়ম।'),
        q('translate', 2, 'vocab.study', { prompt: { bn: 'পরীক্ষা পিছিয়ে গেছে।' }, accept: ['The exam has been postponed.', 'The examination has been postponed.', 'The exam is postponed.', 'The exam was postponed.'] }, 'postpone — এই নিয়ম।'),
        q('translate', 3, 'vocab.study', { prompt: { bn: 'তোমাকে ইংরেজি কে শিখিয়েছে?' }, accept: ['Who taught you English?', 'Who has taught you English?'] }, 'teach — এই নিয়ম।'),
      ],
    }),
  ],
};
