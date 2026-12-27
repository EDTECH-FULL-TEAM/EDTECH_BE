'use strict';

/**
 * L5-12 Useful Expressions for Writing. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: ready-made phrases for exam writing — opening and closing an essay or paragraph; stating and
 * balancing opinions (In my opinion, I believe, It is often said that, I agree / disagree with); supporting
 * a point with examples, facts and emphasis (a case in point, according to, It is clear that); and set
 * phrases of official letters and reports (With reference to, I am writing to, I would be grateful if,
 * Yours faithfully). Builds on L5-10 (register) and L5-11 (connectors).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L5-12-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-12',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'লেখার তৈরি বাক্যাংশ: রচনা শুরু আর শেষ করার লাইন; মত জানানো আর দুই দিক দেখানো (In my opinion, I agree with); উদাহরণ, তথ্য আর জোর দিয়ে যুক্তি সাজানো (According to, It is clear that); আর আনুষ্ঠানিক চিঠি ও প্রতিবেদনের বাঁধা বাক্যাংশ (With reference to, I am writing to, Yours faithfully)।',
    en: 'Ready-made phrases for essays, opinions, evidence, and official letters and reports.',
  },
  prerequisites: ['L5-10', 'L5-11'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Opening and closing lines', bn: 'রচনা শুরু আর শেষ করার লাইন' },
      minutes: 10,
      concepts: ['write.open_close'],
      learn: 'রচনা বা অনুচ্ছেদের **প্রথম লাইন** বিষয়টা চেনায়, আর **শেষ লাইন** মূল কথাটা আবার বলে। শুরুর চেনা ধাঁচ: **"… is one of the most important …"**, **"In today\'s world, …"**, **"It is often said that …"**, **"… plays a vital role in …"**। শেষের ধাঁচ: **"In conclusion, …"**, **"To sum up, …"**, **"It is high time we …"**, **"If we all …, … will …"**। বাংলা রচনার মতো "ভূমিকা" লিখে শুরু কোরো না, আর শেষে **"Thank you"** লিখো না।',
      why: 'পরীক্ষায় রচনা আর অনুচ্ছেদে প্রথম আর শেষ লাইন পরীক্ষকের চোখে সবার আগে পড়ে। একটা পরিষ্কার শুরু আর জোরালো শেষ থাকলে মাঝের ছোটখাটো ভুলও কম চোখে পড়ে। আবার "Today I am going to write about…" বা "Thank you" দিয়ে শেষ করলে লেখা কাঁচা দেখায়।',
      concept: `**শুরুর লাইন**

| ধাঁচ | উদাহরণ |
|---|---|
| … is one of the most … | Education is one of the most powerful tools for change. |
| In today's world, … | In today's world, mobile phones have become a necessity. |
| It is often said that … | It is often said that health is wealth. |
| … plays a vital role in … | Agriculture plays a vital role in our economy. |
| প্রশ্ন দিয়ে শুরু | What would our life be without trees? |
| প্রবাদ দিয়ে শুরু | "Prevention is better than cure." |

**শেষের লাইন**

| ধাঁচ | উদাহরণ |
|---|---|
| In conclusion, … | In conclusion, education is the key to progress. |
| To sum up, … | To sum up, pollution harms us all. |
| It is high time we + অতীত রূপ | It is high time we took action. |
| If we all …, … will … | If we all plant one tree, our city will become green. |
| Let us … | Let us join hands to keep our city clean. |

**এড়িয়ে চলো**
| ✗ | কেন |
|---|---|
| Today I am going to write about trees. | ঘোষণা নয়, সরাসরি বিষয়ে ঢোকো। |
| Thank you. / That's all. | রচনা বক্তৃতা নয়। |
| At last I want to say … | at last — অপেক্ষার শেষ (L5-11)। |`,
      explain: `**It is high time + অতীত রূপ (L4-04):**
- ✓ It is high time we **took** action.
- ✗ It is high time we **take** action.
- বা: It is high time **for us to take** action.

**শুরুতে সংজ্ঞা — একটা লাইন যথেষ্ট:**
- "Pollution means making the air, water or soil dirty and harmful." তারপর সরাসরি কারণ।

**শেষে নতুন যুক্তি নয়:**
শেষ অনুচ্ছেদে আগের কথার সারাংশ আর একটা আহ্বান (Let us …) — নতুন কারণ বা তথ্য এখানে নয়।

**প্রবাদ বা উদ্ধৃতি ঠিক লেখো:**
- ✓ "Health is wealth." · "Prevention is better than cure." · "Knowledge is power."
- ভুল-মনে-রাখা উদ্ধৃতির চেয়ে নিজের সরল বাক্য ভালো।

**One of the most + বহুবচন (L2):**
- ✓ one of the most important **problems**
- ✗ one of the most important **problem**

খাতায় রচনা লেখার আগে প্রথম আর শেষ লাইনটা আগে ঠিক করে নাও — বাকিটা এই দুটোর মাঝে সাজাও। তাহলে লেখা কখনো বিষয় থেকে সরে যায় না, আর সময় শেষ হয়ে গেলেও একটা পূর্ণ রচনা থাকে।

**মনে রাখার উপায়:** "শুরু — বিষয়ের গুরুত্ব; শেষ — সারাংশ আর আহ্বান; ঘোষণা আর Thank you — কোনোটাই নয়।"

**পরীক্ষার ফাঁদ:** "It is high time we take steps to stop pollution." → **It is high time we took steps to stop pollution.**`,
      rules: [
        { formula: 'Opening: … is one of the most … / In today\'s world, … / It is often said that …', note: 'সরাসরি বিষয়ে ঢোকো।' },
        { formula: 'Closing: In conclusion, … / It is high time we + past / Let us …', note: 'সারাংশ আর আহ্বান।' },
      ],
      examples: [
        ex('শিক্ষা পরিবর্তনের সবচেয়ে শক্তিশালী হাতিয়ারগুলোর একটা।', 'Education is one of the most powerful tools for change.', 'one of the most + বহুবচন।'),
        ex('আজকের পৃথিবীতে মোবাইল ফোন প্রয়োজনীয় হয়ে উঠেছে।', 'In today\'s world, mobile phones have become a necessity.', 'শুরুর লাইন।'),
        ex('কথায় বলে, স্বাস্থ্যই সম্পদ।', 'It is often said that health is wealth.', 'প্রবাদ দিয়ে শুরু।'),
        ex('আমাদের অর্থনীতিতে কৃষি গুরুত্বপূর্ণ ভূমিকা পালন করে।', 'Agriculture plays a vital role in our economy.', 'plays a vital role in — মনে রাখো।'),
        ex('এখনই আমাদের ব্যবস্থা নেওয়ার সময়।', 'It is high time we took action.', 'high time + অতীত।'),
        ex('এসো, শহর পরিষ্কার রাখতে আমরা হাত মেলাই।', 'Let us join hands to keep our city clean.', 'শেষের আহ্বান।'),
      ],
      translate: [
        { bn: 'এখনই আমাদের ব্যবস্থা নেওয়ার সময়।', en: 'It is high time we took action.', literal: 'It is high time we take action.', note: 'high time + অতীত রূপ।' },
        { bn: 'কথায় বলে, স্বাস্থ্যই সম্পদ।', en: 'It is often said that health is wealth.' },
        { bn: 'আমাদের অর্থনীতিতে কৃষি গুরুত্বপূর্ণ ভূমিকা পালন করে।', en: 'Agriculture plays a vital role in our economy.' },
        { bn: 'এসো, শহর পরিষ্কার রাখতে আমরা হাত মেলাই।', en: 'Let us join hands to keep our city clean.' },
      ],
      rightWrong: [
        { wrong: 'Today I am going to write about trees.', right: 'Trees are among the greatest gifts of nature.', why: 'ঘোষণা নয়, সরাসরি বিষয়।' },
        { wrong: 'It is high time we stop wasting water.', right: 'It is high time we stopped wasting water.', why: 'high time + অতীত রূপ।' },
        { wrong: 'Pollution is one of the most serious problem today.', right: 'Pollution is one of the most serious problems today.', why: 'one of + বহুবচন।' },
      ],
      mistakes: [
        { title: 'রচনার শেষে Thank you', body: 'রচনা বক্তৃতা নয় — শেষ হবে সারাংশ বা আহ্বানে (**Let us …, In conclusion, …**)।' },
        { title: 'শেষ অনুচ্ছেদে নতুন যুক্তি', body: 'নতুন কারণ মাঝের অনুচ্ছেদে; শেষে শুধু **সারাংশ আর আহ্বান।**' },
      ],
      realLife: 'রচনা "Save Water": শুরু — **"Water is one of the most precious gifts of nature."** শেষ — **"In conclusion, every drop counts. It is high time we stopped wasting water. Let us save water today for a better tomorrow."**',
      revision: [
        'শুরু: … is one of the most … / In today\'s world, … / It is often said that …',
        'শেষ: In conclusion, … / It is high time we + অতীত রূপ / Let us …',
        'Today I am going to write … আর Thank you — নয়।',
        'one of the most + বহুবচন নামপদ।',
      ],
      items: [
        q('mcq', 1, 'write.open_close', { prompt: { bn: 'রচনার শুরুর লাইন হিসেবে কোনটা সবচেয়ে ভালো?' }, options: ['Today I am going to write about books.', 'Books are one of the best friends of man.', 'Books, books, books.'], answer: 1, whyWrong: ['ঘোষণা — কাঁচা শোনায়।', null, 'অর্থহীন।'] }, 'সরাসরি বিষয়।'),
        q('mcq', 1, 'write.open_close', { prompt: { bn: 'রচনার শেষে কোনটা লিখবে না?' }, options: ['In conclusion, books shape our minds.', 'Let us make reading a daily habit.', 'Thank you for reading my essay.'], answer: 2, whyWrong: ['ঠিক শেষ।', 'ঠিক আহ্বান।', null] }, 'Thank you নয়।'),
        q('mcq', 2, 'write.open_close', { prompt: { en: 'It is high time we ___ steps to stop pollution.', bn: 'high time-এর পরে।' }, options: ['take', 'took', 'taken'], answer: 1, whyWrong: ['বর্তমান রূপ চলে না।', null, 'ভুল রূপ।'] }, 'high time + অতীত।'),
        q('mcq', 2, 'write.open_close', { prompt: { en: 'Agriculture plays a vital ___ in our economy.', bn: 'বাঁধা বাক্যাংশ।' }, options: ['part', 'role', 'act'], answer: 1, whyWrong: ['play a part-ও হয়, কিন্তু vital role বাঁধা জোড়া।', null, 'ভুল শব্দ।'] }, 'plays a vital role — এই নিয়ম।'),
        q('mcq', 3, 'write.open_close', { prompt: { bn: 'শেষ অনুচ্ছেদে কোনটা মানায় না?' }, options: ['A summary of the main points', 'A completely new reason not discussed before', 'An appeal like "Let us act now."'], answer: 1, whyWrong: ['মানায়।', null, 'মানায়।'] }, 'নতুন যুক্তি নয়।'),
        q('mcq', 3, 'write.open_close', { prompt: { en: 'Unemployment is one of the most serious ___ in our country.', bn: 'one of-এর পরে।' }, options: ['problem', 'problems', 'problem\'s'], answer: 1, whyWrong: ['একবচন নয়।', null, 'ভুল রূপ।'] }, 'one of + বহুবচন।'),
        q('fill', 1, 'write.open_close', { prompt: { en: 'It is often ___ that health is wealth.', bn: '"কথায় বলে"' }, accept: ['said'] }, 'It is often said that — এই নিয়ম।'),
        q('fill', 2, 'write.open_close', { prompt: { en: '___ us join hands to keep our village clean.', bn: 'আহ্বান।' }, accept: ['Let'] }, 'Let us — এই নিয়ম।'),
        q('error', 2, 'write.open_close', { prompt: TAP, segments: ['It is high time', 'we stop wasting', 'food at weddings.'], wrong: 1, fix: 'we stopped wasting' }, 'high time + অতীত।'),
        q('error', 3, 'write.open_close', { prompt: TAP, segments: ['Pollution is', 'one of the biggest problem', 'of modern cities.'], wrong: 1, fix: 'one of the biggest problems' }, 'one of + বহুবচন।'),
        q('correct', 2, 'write.open_close', { prompt: { en: 'It is high time we save our forests.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['It is high time we saved our forests.', 'It is high time for us to save our forests.'] }, 'high time + অতীত।'),
        q('translate', 2, 'write.open_close', { prompt: { bn: 'কথায় বলে, স্বাস্থ্যই সম্পদ।' }, accept: ['It is often said that health is wealth.', 'It is said that health is wealth.', 'They say that health is wealth.', 'As the saying goes, health is wealth.', 'They say health is wealth.'] }, 'It is often said that — এই নিয়ম।'),
        q('translate', 3, 'write.open_close', { prompt: { bn: 'আমাদের অর্থনীতিতে কৃষি গুরুত্বপূর্ণ ভূমিকা পালন করে।' }, accept: ['Agriculture plays a vital role in our economy.', 'Agriculture plays an important role in our economy.', 'Agriculture plays a key role in our economy.', 'Agriculture plays a major role in our economy.'] }, 'plays a vital role in — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Stating opinions', bn: 'মত জানানো আর দুই দিক দেখানো' },
      minutes: 12,
      concepts: ['write.opinion'],
      learn: 'নিজের মত বলতে: **In my opinion, …** / **In my view, …** / **I believe (that) …** / **I feel that …** / **Personally, I think …**। সম্মতি আর অসম্মতি: **I agree with + মানুষ / মত**, **I agree to + প্রস্তাব**, **I disagree with …**, **I partly agree …**। অন্যদের মত: **Some people think / argue that …**, **Others believe that …**। সবচেয়ে চেনা ভুল: **"According to me"** (ভারতীয় ইংরেজিতে চলে, কিন্তু আদর্শ ইংরেজিতে **In my opinion**), **"I am agree"** (agree নিজেই ক্রিয়া), আর **"In my opinion, I think"** (দুবার)।',
      why: '"Do you agree?", "Give your opinion", "Advantages and disadvantages" — এই ধরনের রচনা আর অনুচ্ছেদ পরীক্ষায় খুব চেনা। আবার "I am agree with you", "According to me", "I am not agree" — error spotting-এ বারবার আসে। ঠিক বাক্যাংশ জানলে মত পরিষ্কার আর ভদ্রভাবে লেখা যায়।',
      concept: `**নিজের মত**

| বাক্যাংশ | উদাহরণ |
|---|---|
| In my opinion, … | In my opinion, homework should be limited. |
| In my view, … | In my view, the plan is too costly. |
| I believe (that) … | I believe that every child should learn to swim. |
| I feel that … | I feel that the rules are too strict. |
| Personally, I think … | Personally, I think online classes are useful. |
| It seems to me that … | It seems to me that prices will rise. |

**সম্মতি আর অসম্মতি**

| বাক্যাংশ | ব্যবহার |
|---|---|
| I agree with you / this view. | মানুষ বা মতের সঙ্গে |
| I agree to the proposal. | প্রস্তাবে রাজি |
| I agree that … | clause |
| I disagree with … / I do not agree with … | অসম্মতি |
| I partly agree … / To some extent, … | আংশিক |

**অন্যদের মত**
| Some people think that … | Others argue that … | It is widely believed that … |

**চেনা ভুল**
| ✗ | ✓ |
|---|---|
| I am agree with you. | I agree with you. |
| I am not agree. | I do not agree. / I disagree. |
| According to me, … | In my opinion, … |
| In my opinion, I think … | In my opinion, … / I think … |`,
      explain: `**agree — ক্রিয়া, বিশেষণ নয়:**
- ✓ I **agree**. · I **do not agree**. · She **agrees** with me.
- ✗ I **am agree**. · I **am not agree**.

**agree with / agree to / agree on:**
- agree **with** a person / an opinion: I agree with Ravi.
- agree **to** a plan / proposal (রাজি হওয়া): The manager agreed to our request.
- agree **on** a point (দুজনে একমত): We agreed on the date.

**According to — অন্যের তথ্যে:**
- ✓ **According to** the report, prices rose. · According to the doctor, …
- নিজের মতের জন্য: **In my opinion**।

**দুবার বলা নয়:**
- ✗ In my opinion, I think …
- ✓ In my opinion, … / I think …

**দুই দিক দেখানোর কাঠামো (L5-11-এর সংযোজক দিয়ে):**
Some people think that … . However, others argue that … . In my opinion, … because … .

**আনুষ্ঠানিক লেখায় নরম সুর:**
- "You are totally wrong." ✗ (রূঢ়)
- "I am afraid I cannot agree with this view." ✓

মতামতের রচনায় শুধু মত দিলে চলে না — প্রতিটা মতের পরে একটা কারণ (because …) আর একটা উদাহরণ (For example, …) দাও। মত + কারণ + উদাহরণ — এই তিন ধাপে প্রতিটা অনুচ্ছেদ পূর্ণ হয়।

মত লেখার সময় ভাষা নরম রাখো — অন্যের মতকে বোকা বা ভুল বলে উড়িয়ে দিও না। আগে তাদের যুক্তি একটা বাক্যে মেনে নাও, তারপর নিজের কারণ দাও। এতে লেখা পরিণত আর ন্যায্য শোনায়, আর পরীক্ষক বোঝেন যে তুমি দুই দিকই ভেবে দেখেছ।

**মনে রাখার উপায়:** "agree একাই ক্রিয়া — am লাগে না; নিজের মত — In my opinion; অন্যের তথ্য — According to।"

**পরীক্ষার ফাঁদ:** "I am not agree with your proposal." → **I do not agree with your proposal.** (রাজি হওয়ার অর্থে: I do not agree to your proposal.)`,
      rules: [
        { formula: 'In my opinion / In my view / I believe that / Personally, I think', note: 'নিজের মত — একটাই বাক্যাংশ।' },
        { formula: 'I agree with + person/view · agree to + proposal · I do not agree (not "I am not agree")', note: 'agree নিজেই ক্রিয়া।' },
      ],
      examples: [
        ex('আমার মতে বাড়ির কাজ কমানো উচিত।', 'In my opinion, homework should be limited.', 'In my opinion — মনে রাখো।'),
        ex('আমি তোমার সঙ্গে একমত।', 'I agree with you.', 'am নয়।'),
        ex('আমি এই মতের সঙ্গে একমত নই।', 'I do not agree with this view.', 'do not agree — মনে রাখো।'),
        ex('ম্যানেজার আমাদের অনুরোধে রাজি হলেন।', 'The manager agreed to our request.', 'agree to + প্রস্তাব।'),
        ex('কেউ কেউ মনে করেন মোবাইল সময় নষ্ট করে।', 'Some people think that mobile phones waste time.', 'অন্যের মত।'),
        ex('প্রতিবেদন অনুযায়ী দাম বেড়েছে।', 'According to the report, prices have risen.', 'according to — অন্যের তথ্য।'),
      ],
      translate: [
        { bn: 'আমি তোমার সঙ্গে একমত।', en: 'I agree with you.', literal: 'I am agree with you.', note: 'agree নিজেই ক্রিয়া।' },
        { bn: 'আমার মতে বাড়ির কাজ কমানো উচিত।', en: 'In my opinion, homework should be limited.', literal: 'According to me, homework should be limited.', note: 'নিজের মত — In my opinion।' },
        { bn: 'ম্যানেজার আমাদের অনুরোধে রাজি হলেন।', en: 'The manager agreed to our request.' },
        { bn: 'কেউ কেউ মনে করেন মোবাইল সময় নষ্ট করে।', en: 'Some people think that mobile phones waste time.' },
      ],
      rightWrong: [
        { wrong: 'I am agree with your view.', right: 'I agree with your view.', why: 'agree — ক্রিয়া।' },
        { wrong: 'I am not agree with him.', right: 'I do not agree with him.', why: 'do not agree — মনে রাখো।' },
        { wrong: 'In my opinion, I think the plan is good.', right: 'In my opinion, the plan is good.', why: 'দুবার নয়।' },
      ],
      mistakes: [
        { title: 'According to me — ভুল ব্যবহার', body: 'নিজের মতে **In my opinion / I think;** according to — অন্য কারও তথ্যে (according to the report)।' },
        { title: 'agree with বনাম agree to', body: 'মানুষ / মত — **agree with;** প্রস্তাব / অনুরোধ — **agree to।**' },
      ],
      realLife: 'রচনা "Should mobile phones be allowed in school?": **"Some people think that mobile phones distract students. Others argue that they help in learning. In my opinion, phones should be allowed only for study purposes. I agree with those who say that rules are needed."**',
      revision: [
        'In my opinion / In my view / I believe that / I feel that — মনে রাখো।',
        'I agree / I do not agree — am agree নয়।',
        'agree with + মানুষ / মত; agree to + প্রস্তাব; agree on + বিষয়।',
        'According to + অন্যের তথ্য; In my opinion, I think — দুবার নয়।',
      ],
      items: [
        q('mcq', 1, 'write.opinion', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I am agree with you.', 'I agree with you.', 'I agreeing with you.'], answer: 1, whyWrong: ['am লাগে না।', null, 'ভুল রূপ।'] }, 'I agree — এই নিয়ম।'),
        q('mcq', 1, 'write.opinion', { prompt: { en: '___ my opinion, the rule is unfair.', bn: 'ঠিক preposition।' }, options: ['On', 'In', 'At'], answer: 1, whyWrong: ['ভুল।', null, 'ভুল।'] }, 'In my opinion — এই নিয়ম।'),
        q('mcq', 2, 'write.opinion', { prompt: { en: 'The principal agreed ___ our request for a picnic.', bn: 'প্রস্তাবে রাজি।' }, options: ['with', 'to', 'on'], answer: 1, whyWrong: ['মানুষ / মতের সঙ্গে।', null, 'দুজনে একমত বিষয়ে।'] }, 'agree to + প্রস্তাব।'),
        q('mcq', 2, 'write.opinion', { prompt: { bn: 'নিজের মত লিখতে আদর্শ ইংরেজিতে কোনটা ভালো?' }, options: ['According to me, …', 'In my opinion, …', 'As per me, …'], answer: 1, whyWrong: ['according to — অন্যের তথ্যে।', null, 'চলে না।'] }, 'In my opinion — এই নিয়ম।'),
        q('mcq', 3, 'write.opinion', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['In my opinion, I think the plan is good.', 'I am not agree with the plan.', 'I do not agree with the plan.'], answer: 2, whyWrong: ['দুবার বলা।', 'am not agree ✗ — মনে রাখো।', null] }, 'do not agree — এই নিয়ম।'),
        q('mcq', 3, 'write.opinion', { prompt: { bn: 'আনুষ্ঠানিক লেখায় ভদ্র অসম্মতি কোনটা?' }, options: ['You are totally wrong.', 'I am afraid I cannot agree with this view.', 'Rubbish!'], answer: 1, whyWrong: ['রূঢ়।', null, 'অভদ্র।'] }, 'ভদ্র সুর।'),
        q('fill', 1, 'write.opinion', { prompt: { en: 'I do not ___ with your view.', bn: '"একমত"' }, accept: ['agree'] }, 'agree — এই নিয়ম।'),
        q('fill', 2, 'write.opinion', { prompt: { en: '___ to the report, crime has fallen.', bn: '"অনুযায়ী"' }, accept: ['According'] }, 'according to — এই নিয়ম।'),
        q('error', 2, 'write.opinion', { prompt: TAP, segments: ['I am not agree', 'with the decision', 'of the committee.'], wrong: 0, fix: 'I do not agree' }, 'do not agree — এই নিয়ম।'),
        q('error', 3, 'write.opinion', { prompt: TAP, segments: ['In my opinion,', 'I think', 'exams should be fewer.'], wrong: 1, fix: '(delete "I think")' }, 'দুবার নয়।'),
        q('correct', 2, 'write.opinion', { prompt: { en: 'We are agree with the new timetable.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['We agree with the new timetable.'] }, 'agree — am/are নয়।'),
        q('translate', 2, 'write.opinion', { prompt: { bn: 'আমি এই মতের সঙ্গে একমত নই।' }, accept: ['I do not agree with this view.', 'I disagree with this view.', 'I do not agree with this opinion.', 'I disagree with this opinion.'] }, 'do not agree — এই নিয়ম।'),
        q('translate', 3, 'write.opinion', { prompt: { bn: 'আমার মতে বাড়ির কাজ কমানো উচিত।' }, accept: ['In my opinion, homework should be limited.', 'In my opinion, homework should be reduced.', 'In my view, homework should be reduced.', 'In my view, homework should be limited.', 'I think homework should be reduced.', 'I believe homework should be reduced.'] }, 'In my opinion — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Supporting a point', bn: 'তথ্য, উদাহরণ আর জোর দিয়ে যুক্তি' },
      minutes: 10,
      concepts: ['write.support'],
      learn: 'মতকে শক্ত করতে **তথ্য, উদাহরণ আর জোর** লাগে। তথ্যের উৎস: **According to …, Studies show that …, Statistics show that …**। উদাহরণ: **For example, …, A good example of this is …, This can be seen in …**। জোর দিতে: **It is clear that …, There is no doubt that …, It goes without saying that …, Above all, …**। ব্যাখ্যায়: **In other words, …, This means that …**। সাবধান: **"There is no doubt that"** — **doubt**-এর পরে **that**, আর **Above all** মানে "সবচেয়ে বড় কথা", "উপরে সব" নয়।',
      why: 'মাঝের অনুচ্ছেদে শুধু মত লিখলে যুক্তি দুর্বল থাকে — পরীক্ষক তথ্য আর উদাহরণ চান। এই বাক্যাংশগুলো দিয়ে প্রতিটা অনুচ্ছেদ "মত → প্রমাণ → ব্যাখ্যা" ধাঁচে গোছানো যায়, আর কম শব্দে বেশি বলা যায়।',
      concept: `**তথ্য আর উৎস**

| বাক্যাংশ | উদাহরণ |
|---|---|
| According to … | According to the census, literacy has risen. |
| Studies show that … | Studies show that exercise improves memory. |
| Statistics show that … | Statistics show that road accidents are rising. |
| It has been found that … | It has been found that trees reduce heat. |

**উদাহরণ**
| For example, … | A good example of this is … | This can be seen in … |

**জোর**
| বাক্যাংশ | উদাহরণ |
|---|---|
| It is clear that … | It is clear that we need more schools. |
| There is no doubt that … | There is no doubt that pollution is harmful. |
| It goes without saying that … | It goes without saying that health comes first. |
| Above all, … | Above all, we must be honest. |
| Undoubtedly, … | Undoubtedly, the internet has changed our lives. |

**ব্যাখ্যা**
| In other words, … | This means that … | That is to say, … |`,
      explain: `**অনুচ্ছেদের কাঠামো — মত, প্রমাণ, ব্যাখ্যা:**
1. মত: **Trees are vital for cities.**
2. প্রমাণ: **Studies show that** trees lower the temperature of streets.
3. উদাহরণ: **A good example of this is** the tree-lined roads of Salt Lake.
4. ব্যাখ্যা: **In other words,** more trees mean cooler and healthier cities.

**There is no doubt that — ঠিক রূপ:**
- ✓ There is **no doubt that** pollution is harmful.
- ✗ There is no doubt **about that** pollution is harmful.
- ✗ No doubt that pollution … (বাক্য অসম্পূর্ণ)

**It goes without saying — saying, say নয়:**
- ✓ It goes without **saying** that … (without-এর পরে -ing)

**Above all — "সবচেয়ে বড় কথা":**
- We need clean water, good roads and, **above all**, good schools.

**তথ্য বানিয়ো না:**
নির্দিষ্ট সংখ্যা মনে না থাকলে "Studies show that …" বা "It is widely known that …" দিয়ে সাধারণ কথা লেখো — ভুল সংখ্যা লেখার চেয়ে এটা নিরাপদ।

প্রতিটা অনুচ্ছেদে এই তালিকার একটা-দুটো বাক্যাংশই যথেষ্ট। সব অনুচ্ছেদ "It is clear that" দিয়ে শুরু করলে আবার একঘেয়ে হয় — বদলে বদলে ব্যবহার করো।

একটা ছোট অভ্যাস কাজে দেয় — খবরের কাগজের সম্পাদকীয় পড়ার সময় দেখো লেখক কোন বাক্যাংশ দিয়ে তথ্য আনছেন আর কোনটা দিয়ে জোর দিচ্ছেন। সপ্তাহে দুটো সম্পাদকীয় থেকে পাঁচটা করে বাক্যাংশ খাতায় তুলে রাখো, আর নিজের অনুচ্ছেদে সেগুলো ব্যবহার করে দেখো।

**মনে রাখার উপায়:** "মত — প্রমাণ (According to / Studies show) — উদাহরণ (For example) — ব্যাখ্যা (In other words)।"

**পরীক্ষার ফাঁদ:** "It goes without say that honesty is the best policy." → **It goes without saying that honesty is the best policy.**`,
      rules: [
        { formula: 'According to … / Studies show that … / For example, … / In other words, …', note: 'মত → প্রমাণ → উদাহরণ → ব্যাখ্যা।' },
        { formula: 'There is no doubt that … · It goes without saying that … · Above all, …', note: 'জোর দেওয়ার বাঁধা রূপ।' },
      ],
      examples: [
        ex('জনগণনা অনুযায়ী সাক্ষরতা বেড়েছে।', 'According to the census, literacy has risen.', 'according to — মনে রাখো।'),
        ex('গবেষণায় দেখা গেছে ব্যায়াম স্মৃতিশক্তি বাড়ায়।', 'Studies show that exercise improves memory.', 'studies show — মনে রাখো।'),
        ex('দূষণ যে ক্ষতিকর, তাতে কোনো সন্দেহ নেই।', 'There is no doubt that pollution is harmful.', 'no doubt that — মনে রাখো।'),
        ex('বলাই বাহুল্য, স্বাস্থ্য সবার আগে।', 'It goes without saying that health comes first.', 'without saying — মনে রাখো।'),
        ex('সবচেয়ে বড় কথা, আমাদের সৎ হতে হবে।', 'Above all, we must be honest.', 'above all — মনে রাখো।'),
        ex('অন্যভাবে বললে, বেশি গাছ মানে ঠান্ডা শহর।', 'In other words, more trees mean cooler cities.', 'in other words — মনে রাখো।'),
      ],
      translate: [
        { bn: 'বলাই বাহুল্য, স্বাস্থ্য সবার আগে।', en: 'It goes without saying that health comes first.', literal: 'It goes without say that health comes first.', note: 'without-এর পরে -ing।' },
        { bn: 'দূষণ যে ক্ষতিকর, তাতে কোনো সন্দেহ নেই।', en: 'There is no doubt that pollution is harmful.' },
        { bn: 'গবেষণায় দেখা গেছে ব্যায়াম স্মৃতিশক্তি বাড়ায়।', en: 'Studies show that exercise improves memory.' },
        { bn: 'সবচেয়ে বড় কথা, আমাদের সৎ হতে হবে।', en: 'Above all, we must be honest.' },
      ],
      rightWrong: [
        { wrong: 'It goes without say that health is important.', right: 'It goes without saying that health is important.', why: 'without + -ing — মনে রাখো।' },
        { wrong: 'There is no doubt about that smoking is harmful.', right: 'There is no doubt that smoking is harmful.', why: 'no doubt that — মনে রাখো।' },
        { wrong: 'Studies shows that sleep is important.', right: 'Studies show that sleep is important.', why: 'studies — বহুবচন।' },
      ],
      mistakes: [
        { title: 'ভুল সংখ্যা বানানো', body: 'সংখ্যা নিশ্চিত না হলে **Studies show that … / It is widely known that …** — সাধারণ কথা লেখো।' },
        { title: 'Studies shows — ভুল ব্যবহার', body: '**Studies** বহুবচন — **show;** একটা গবেষণা হলে **A study shows।**' },
      ],
      realLife: 'অনুচ্ছেদ: **"Reading is a healthy habit. Studies show that regular readers have better concentration. A good example of this is the reading clubs in our district libraries, where students perform better. In other words, books train the mind. Above all, reading gives us joy."**',
      revision: [
        'তথ্য: According to … / Studies show that …',
        'উদাহরণ: For example, … / A good example of this is …',
        'জোর: There is no doubt that … / It goes without saying that … / Above all, …',
        'ব্যাখ্যা: In other words, … / This means that …',
      ],
      items: [
        q('mcq', 1, 'write.support', { prompt: { en: 'It goes without ___ that honesty is the best policy.', bn: 'without-এর পরে।' }, options: ['say', 'saying', 'said'], answer: 1, whyWrong: ['-ing লাগে।', null, 'ভুল রূপ।'] }, 'without + -ing — এই নিয়ম।'),
        q('mcq', 1, 'write.support', { prompt: { en: 'There is no ___ that pollution is harmful.', bn: '"সন্দেহ নেই"' }, options: ['doubt', 'doubts about', 'doubtful'], answer: 0, whyWrong: [null, 'that-এর আগে চলে না।', 'বিশেষণ।'] }, 'no doubt that — এই নিয়ম।'),
        q('mcq', 2, 'write.support', { prompt: { en: 'Studies ___ that sleep improves memory.', bn: 'বহুবচনের ক্রিয়া।' }, options: ['shows', 'show', 'showing'], answer: 1, whyWrong: ['studies বহুবচন।', null, 'ক্রিয়া লাগে।'] }, 'studies show — এই নিয়ম।'),
        q('mcq', 2, 'write.support', { prompt: { en: 'We need roads, hospitals and, ___, good schools.', bn: '"সবচেয়ে বড় কথা"' }, options: ['above all', 'at last', 'in short'], answer: 0, whyWrong: [null, 'অপেক্ষার শেষ।', 'সারাংশ।'] }, 'above all — এই নিয়ম।'),
        q('mcq', 3, 'write.support', { prompt: { bn: 'ব্যাখ্যা দিতে কোন বাক্যাংশ?' }, options: ['In other words, …', 'According to me, …', 'At last, …'], answer: 0, whyWrong: [null, 'নিজের মতে In my opinion।', 'অপেক্ষার শেষ।'] }, 'in other words — এই নিয়ম।'),
        q('mcq', 3, 'write.support', { prompt: { bn: 'সংখ্যা নিশ্চিত না জানলে কোনটা নিরাপদ?' }, options: ['Exactly 73.4% of people read daily.', 'Studies show that many people read daily.', 'Everyone in the world reads daily.'], answer: 1, whyWrong: ['বানানো সংখ্যা।', null, 'অতিরঞ্জন।'] }, 'সাধারণ কথা।'),
        q('fill', 1, 'write.support', { prompt: { en: 'In other ___, more trees mean cooler cities.', bn: '"অন্যভাবে বললে"' }, accept: ['words'] }, 'in other words — এই নিয়ম।'),
        q('fill', 2, 'write.support', { prompt: { en: 'A good ___ of this is the metro rail in Kolkata.', bn: '"উদাহরণ"' }, accept: ['example'] }, 'a good example — এই নিয়ম।'),
        q('error', 2, 'write.support', { prompt: TAP, segments: ['It goes without say', 'that clean water', 'is a basic need.'], wrong: 0, fix: 'It goes without saying' }, 'without + -ing — এই নিয়ম।'),
        q('error', 3, 'write.support', { prompt: TAP, segments: ['There is no doubt about that', 'regular exercise', 'keeps us fit.'], wrong: 0, fix: 'There is no doubt that' }, 'no doubt that — এই নিয়ম।'),
        q('correct', 2, 'write.support', { prompt: { en: 'Statistics shows that road accidents are rising.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Statistics show that road accidents are rising.'] }, 'statistics (তথ্য) — বহুবচন।'),
        q('translate', 2, 'write.support', { prompt: { bn: 'সবচেয়ে বড় কথা, আমাদের সৎ হতে হবে।' }, accept: ['Above all, we must be honest.', 'Above all, we have to be honest.', 'Above all, we should be honest.', 'Most importantly, we must be honest.'] }, 'above all — এই নিয়ম।'),
        q('translate', 3, 'write.support', { prompt: { bn: 'দূষণ যে ক্ষতিকর, তাতে কোনো সন্দেহ নেই।' }, accept: ['There is no doubt that pollution is harmful.', 'Undoubtedly, pollution is harmful.', 'No doubt pollution is harmful.', 'There is no doubt pollution is harmful.'] }, 'no doubt that — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Official letters and reports', bn: 'আনুষ্ঠানিক চিঠি আর প্রতিবেদনের বাক্যাংশ' },
      minutes: 14,
      concepts: ['write.letter_report'],
      learn: 'আনুষ্ঠানিক চিঠির **বাঁধা বাক্যাংশ**: শুরুতে **I am writing to … / With reference to your advertisement / letter dated …**; অনুরোধে **I would be grateful if you could …**, **I request you to …**; সংযুক্তিতে **Please find enclosed …** / **I have enclosed …**; শেষে **I look forward to hearing from you.** আর **Yours faithfully** (Sir/Madam-এ শুরু) বা **Yours sincerely** (নাম ধরে শুরু)। **প্রতিবেদনে**: **A … was held / organised on …**, **It was attended by …**, **The programme began with …**, **The event ended with a vote of thanks.** চেনা ভুল: **"Yours faithfully" লেখায় ভুল (Your\'s faithfully)**, **"look forward to hear"**, **"request you to kindly"** দুবার বিনয়।',
      why: 'আবেদনপত্র, অভিযোগপত্র আর সংবাদ-প্রতিবেদন প্রায় সব পরীক্ষার বর্ণনামূলক অংশে আসে — WBCS Mains, স্কুল বোর্ড, ব্যাংক পরীক্ষায়। বাঁধা বাক্যাংশ ঠিক লিখলে কাঠামোর পুরো নম্বর পাওয়া যায়, আর "look forward to hear", "Your\'s faithfully" ভুলগুলো error spotting-এও আসে।',
      concept: `**চিঠির শুরু**

| বাক্যাংশ | কখন |
|---|---|
| I am writing to apply for … | আবেদন |
| I am writing to complain about … | অভিযোগ |
| With reference to your advertisement in … dated … | বিজ্ঞাপনের উত্তর |
| I wish to bring to your notice that … | সমস্যা জানানো |

**অনুরোধ আর সংযুক্তি**

| বাক্যাংশ | উদাহরণ |
|---|---|
| I would be grateful if you could … | I would be grateful if you could repair the road. |
| I request you to … | I request you to take necessary action. |
| Please find enclosed … | Please find enclosed a copy of my certificate. |
| at the earliest | Please look into the matter at the earliest. |

**চিঠির শেষ**

| শুরু | শেষ |
|---|---|
| Sir / Madam / Dear Sir | **Yours faithfully** |
| Dear Mr Sen | **Yours sincerely** |
| শেষ বাক্য | I look forward to hearing from you. / Thanking you. |

**প্রতিবেদন (report)**

| বাক্যাংশ | উদাহরণ |
|---|---|
| A … was held / organised on … | A blood donation camp was organised on 5 June. |
| It was attended by … | It was attended by over 200 people. |
| The programme began with … | The programme began with a welcome song. |
| The chief guest was … | The chief guest was the District Magistrate. |
| The event ended with a vote of thanks. | |`,
      explain: `**look forward to + -ing (L3):**
- ✓ I look forward to **hearing** from you.
- ✗ I look forward to **hear** from you. (to এখানে preposition)

**Yours faithfully — বানান আর বড় হাতের অক্ষর:**
- ✓ **Yours faithfully,** (Y বড়, f ছোট, apostrophe নেই)
- ✗ Your's faithfully · Yours Faithfully · Your faithfully

**faithfully বনাম sincerely:**
- নাম জানো না (Sir / Madam) → **faithfully**
- নাম ধরে শুরু (Dear Mrs Roy) → **sincerely**

**বিনয় একবারই:**
- ✗ I request you to **kindly** …
- ✓ I request you to … / **Kindly** … / I would be grateful if you could …

**প্রতিবেদনে কর্মবাচ্য আর অতীত কাল (L4-01):**
- ✓ A seminar **was held** in the school hall.
- কে আয়োজন করেছে তার চেয়ে **কী ঘটেছে** সেটা জরুরি — তাই কর্মবাচ্য।

**Please find enclosed — ঠিক রূপ:**
- ✓ Please find enclosed my CV. / I have enclosed my CV.
- ✗ Please find the enclosed herewith attached … (বাড়তি শব্দ)

চিঠি লেখার আগে তিনটে প্রশ্নের উত্তর এক লাইনে লিখে নাও — কাকে লিখছ, কেন লিখছ, কী চাইছ। শুরুর বাক্যাংশ (I am writing to …) আর শেষের অনুরোধ (I would be grateful if …) এই উত্তর থেকেই আসে।

পরীক্ষার খাতায় চিঠির ঠিকানা, তারিখ আর বিষয়-লাইনও বাদ দিও না — এগুলোর জন্যও আলাদা নম্বর থাকে।

**মনে রাখার উপায়:** "Sir দিয়ে শুরু — faithfully শেষ; নাম দিয়ে শুরু — sincerely; look forward to + -ing।"

**পরীক্ষার ফাঁদ:** "I look forward to hear from you. Your's faithfully," → **I look forward to hearing from you. Yours faithfully,**`,
      rules: [
        { formula: 'I am writing to … · I would be grateful if you could … · Please find enclosed …', note: 'চিঠির বাঁধা বাক্যাংশ।' },
        { formula: 'Sir/Madam → Yours faithfully · Dear Mr X → Yours sincerely · look forward to + -ing', note: 'শেষের নিয়ম।' },
      ],
      examples: [
        ex('আমি করণিক পদের জন্য আবেদন করতে লিখছি।', 'I am writing to apply for the post of clerk.', 'I am writing to — মনে রাখো।'),
        ex('রাস্তাটা সারিয়ে দিলে কৃতজ্ঞ থাকব।', 'I would be grateful if you could repair the road.', 'নম্র অনুরোধ।'),
        ex('আমার শংসাপত্রের প্রতিলিপি সংযুক্ত করা হলো।', 'Please find enclosed a copy of my certificate.', 'সংযুক্তি।'),
        ex('আপনার উত্তরের অপেক্ষায় রইলাম।', 'I look forward to hearing from you.', 'to + -ing — মনে রাখো।'),
        ex('৫ জুন একটা রক্তদান শিবির আয়োজিত হয়েছিল।', 'A blood donation camp was organised on 5 June.', 'প্রতিবেদন — কর্মবাচ্য।'),
        ex('অনুষ্ঠান ধন্যবাদ জ্ঞাপনের মধ্য দিয়ে শেষ হয়।', 'The event ended with a vote of thanks.', 'প্রতিবেদনের শেষ।'),
      ],
      translate: [
        { bn: 'আপনার উত্তরের অপেক্ষায় রইলাম।', en: 'I look forward to hearing from you.', literal: 'I look forward to hear from you.', note: 'to + -ing — মনে রাখো।' },
        { bn: 'রাস্তাটা সারিয়ে দিলে কৃতজ্ঞ থাকব।', en: 'I would be grateful if you could repair the road.' },
        { bn: 'আমি করণিক পদের জন্য আবেদন করতে লিখছি।', en: 'I am writing to apply for the post of clerk.' },
        { bn: '৫ জুন একটা রক্তদান শিবির আয়োজিত হয়েছিল।', en: 'A blood donation camp was organised on 5 June.' },
      ],
      rightWrong: [
        { wrong: 'I look forward to hear from you.', right: 'I look forward to hearing from you.', why: 'to + -ing — মনে রাখো।' },
        { wrong: "Your's faithfully,", right: 'Yours faithfully,', why: 'apostrophe নেই।' },
        { wrong: 'I request you to kindly grant me leave.', right: 'I request you to grant me leave.', why: 'বিনয় একবার।' },
      ],
      mistakes: [
        { title: 'faithfully বনাম sincerely', body: '**Sir / Madam** দিয়ে শুরু — **Yours faithfully;** নাম দিয়ে শুরু — **Yours sincerely।**' },
        { title: 'প্রতিবেদনে বর্তমান কাল', body: 'প্রতিবেদন ঘটে-যাওয়া ঘটনার — **অতীত কাল আর কর্মবাচ্য:** was held, was attended।' },
      ],
      realLife: 'অভিযোগপত্র: **"Sir, I am writing to complain about the broken street lights in Ward No. 12. I wish to bring to your notice that the area remains dark at night. I would be grateful if you could look into the matter at the earliest. I look forward to hearing from you. Yours faithfully, …"**',
      revision: [
        'শুরু: I am writing to … / With reference to … / I wish to bring to your notice that …',
        'অনুরোধ: I would be grateful if you could … / I request you to … (kindly ছাড়া)',
        'শেষ: I look forward to hearing from you. · Sir → Yours faithfully · Dear Mr X → Yours sincerely',
        'প্রতিবেদন: was held / was organised / was attended by / ended with a vote of thanks।',
      ],
      items: [
        q('mcq', 1, 'write.letter_report', { prompt: { en: 'I look forward to ___ from you.', bn: 'to-র পরের রূপ।' }, options: ['hear', 'hearing', 'heard'], answer: 1, whyWrong: ['to এখানে preposition।', null, 'ভুল রূপ।'] }, 'look forward to + -ing — এই নিয়ম।'),
        q('mcq', 1, 'write.letter_report', { prompt: { bn: '"Sir," দিয়ে শুরু হওয়া চিঠির শেষে কোনটা?' }, options: ['Yours faithfully,', "Your's faithfully,", 'Yours lovingly,'], answer: 0, whyWrong: [null, 'apostrophe নেই।', 'ব্যক্তিগত চিঠিতে।'] }, 'Yours faithfully — এই নিয়ম।'),
        q('mcq', 2, 'write.letter_report', { prompt: { bn: '"Dear Mrs Roy," দিয়ে শুরু হলে শেষে কোনটা?' }, options: ['Yours faithfully,', 'Yours sincerely,', 'Your sincerely,'], answer: 1, whyWrong: ['Sir / Madam-এ।', null, 'Yours — মনে রাখো।'] }, 'নাম — sincerely।'),
        q('mcq', 2, 'write.letter_report', { prompt: { en: 'I would be grateful if you ___ repair the road.', bn: 'নম্র অনুরোধ।' }, options: ['could', 'can to', 'will be'], answer: 0, whyWrong: [null, 'can-এর পরে to নয়।', 'অর্থ মেলে না।'] }, 'grateful if you could — এই নিয়ম।'),
        q('mcq', 3, 'write.letter_report', { prompt: { bn: 'প্রতিবেদনের প্রথম লাইন হিসেবে কোনটা ঠিক?' }, options: ['A tree plantation drive was organised in our school on 5 June.', 'We are organising a tree plantation drive now.', 'Tree plantation drive organise on 5 June.'], answer: 0, whyWrong: [null, 'প্রতিবেদন — অতীত।', 'ব্যাকরণ ভুল।'] }, 'অতীত কর্মবাচ্য।'),
        q('mcq', 3, 'write.letter_report', { prompt: { bn: 'কোন বাক্যে বিনয় ঠিক মাত্রায়?' }, options: ['I request you to kindly please grant me leave.', 'I request you to grant me leave for two days.', 'Give me leave for two days.'], answer: 1, whyWrong: ['বিনয় তিনবার।', null, 'আদেশ — রূঢ়।'] }, 'বিনয় একবার।'),
        q('fill', 1, 'write.letter_report', { prompt: { en: 'I am ___ to apply for the post of teacher.', bn: '"লিখছি"' }, accept: ['writing'] }, 'I am writing to — এই নিয়ম।'),
        q('fill', 2, 'write.letter_report', { prompt: { en: 'Please find ___ a copy of my mark sheet.', bn: '"সংযুক্ত"' }, accept: ['enclosed', 'attached'] }, 'Please find enclosed — এই নিয়ম।'),
        q('error', 2, 'write.letter_report', { prompt: TAP, segments: ['I look forward to', 'hear from you', 'at the earliest.'], wrong: 1, fix: 'hearing from you' }, 'to + -ing — এই নিয়ম।'),
        q('error', 3, 'write.letter_report', { prompt: TAP, segments: ['The function', 'is attended by', 'over 300 guests last Sunday.'], wrong: 1, fix: 'was attended by' }, 'অতীত — was।'),
        q('correct', 2, 'write.letter_report', { prompt: { en: 'I request you to kindly look into the matter.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I request you to look into the matter.', 'Kindly look into the matter.', 'I would be grateful if you could look into the matter.'] }, 'বিনয় একবার।'),
        q('translate', 2, 'write.letter_report', { prompt: { bn: 'আমি করণিক পদের জন্য আবেদন করতে লিখছি।' }, accept: ['I am writing to apply for the post of clerk.', 'I am writing to apply for the post of a clerk.', 'I am writing to apply for the clerk post.', 'I am writing to apply for the position of clerk.'] }, 'I am writing to apply — এই নিয়ম।'),
        q('translate', 3, 'write.letter_report', { prompt: { bn: 'রাস্তাটা সারিয়ে দিলে কৃতজ্ঞ থাকব।' }, accept: ['I would be grateful if you could repair the road.', 'I would be grateful if you repaired the road.', 'I would be thankful if you could repair the road.', 'I shall be grateful if you repair the road.', 'I will be grateful if you repair the road.'] }, 'grateful if you could — এই নিয়ম।'),
      ],
    }),
  ],
};
