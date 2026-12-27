'use strict';

/**
 * L6-09 Essay Writing. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: the five-paragraph essay structure and essay types (descriptive, argumentative, reflective);
 * writing the introduction (hook + background + thesis) and the conclusion (restate + summary + final
 * thought); building body paragraphs (one point each, PEEL: point, evidence, explanation, link); and two
 * model essays (original) with an outline-first method. Builds on L5-12 and L6-02.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-09-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L6-09',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'রচনা লেখা: পাঁচ অনুচ্ছেদের কাঠামো আর রচনার ধরন; ভূমিকা (আকর্ষণ + পটভূমি + মূল বক্তব্য) আর উপসংহার; PEEL পদ্ধতিতে মাঝের অনুচ্ছেদ; আর আগে রূপরেখা, পরে লেখা — দুটো নমুনা রচনাসহ।',
    en: 'Essay writing: five-paragraph structure, introduction and conclusion, PEEL body paragraphs, and model essays.',
  },
  prerequisites: ['L5-12', 'L6-02'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Structure and types', bn: 'রচনার কাঠামো আর ধরন' },
      minutes: 10,
      concepts: ['essay.structure'],
      learn: 'পরীক্ষার রচনা (২৫০–৩৫০ শব্দ) সবচেয়ে নিরাপদে লেখা যায় **পাঁচ অনুচ্ছেদে**: **ভূমিকা (১)** → **মূল অংশ (৩ অনুচ্ছেদ, প্রতিটায় একটা বিন্দু)** → **উপসংহার (১)।** রচনার তিন চেনা ধরন: **বর্ণনামূলক (descriptive)** — জায়গা, উৎসব, অভিজ্ঞতা ("A Visit to the Sundarbans"); **যুক্তিমূলক (argumentative)** — মত ও দুই দিক ("Should Mobile Phones Be Allowed in Schools?"); **চিন্তামূলক / বিষয়ভিত্তিক (reflective / expository)** — সামাজিক বিষয় ("Unemployment in India", "Role of Women in Society")। লেখার আগে **২–৩ মিনিট রূপরেখা (outline)** — তিনটে বিন্দু ঠিক করা।',
      why: 'WBCS Mains, স্কুল সার্ভিস, বোর্ড পরীক্ষা — ইংরেজি পেপারে রচনা সবচেয়ে বড় নম্বরের প্রশ্ন। কাঠামো ছাড়া লিখলে রচনা একটা লম্বা এলোমেলো স্রোত হয়ে যায়; পাঁচ অনুচ্ছেদের ছাঁচে যেকোনো বিষয় সাজিয়ে ফেলা যায়, আর পরীক্ষক এক নজরে বোঝেন লেখা গোছানো।',
      concept: `**পাঁচ অনুচ্ছেদের ছাঁচ (৩০০ শব্দ)**

| অনুচ্ছেদ | কাজ | শব্দ |
|---|---|---|
| ১ ভূমিকা | আকর্ষণ + পটভূমি + মূল বক্তব্য (thesis) | ৫০ |
| ২ মূল ১ | প্রথম বিন্দু + প্রমাণ / উদাহরণ | ৬৫ |
| ৩ মূল ২ | দ্বিতীয় বিন্দু | ৬৫ |
| ৪ মূল ৩ | তৃতীয় বিন্দু / বিপরীত দিক | ৬৫ |
| ৫ উপসংহার | সারাংশ + শেষ ভাবনা / আহ্বান | ৫০ |

**তিন ধরন — কাঠামোয় পার্থক্য**

| ধরন | মূল অংশের তিন বিন্দু (উদাহরণ) | কাল |
|---|---|---|
| বর্ণনামূলক — A Visit to the Sundarbans | যাত্রা → যা দেখলাম → অভিজ্ঞতা | অতীত |
| যুক্তিমূলক — Mobile Phones in Schools | পক্ষে → বিপক্ষে → নিজের মত | বর্তমান |
| বিষয়ভিত্তিক — Unemployment in India | কারণ → প্রভাব → সমাধান | বর্তমান |

**রূপরেখা — ২ মিনিট**
| শিরোনাম → মূল বক্তব্য (এক বাক্য) → তিনটে বিন্দু → শেষ ভাবনা |`,
      explain: `**"কারণ → প্রভাব → সমাধান" — সর্বজনীন ছাঁচ:**
সামাজিক বিষয়ের প্রায় সব রচনা (pollution, unemployment, road accidents, drug addiction) এই তিন বিন্দুতে সাজানো যায়। অচেনা বিষয় এলে এটাই প্রথম ভরসা।

**যুক্তিমূলক রচনায় দুই দিক:**
শুধু এক দিক লিখলে রচনা একপেশে দেখায়। পক্ষ (On the one hand) → বিপক্ষ (On the other hand) → নিজের যুক্তিসংগত মত (In my view, …)।

**শিরোনাম:**
প্রশ্নের শিরোনামই হুবহু লেখো, প্রধান শব্দ বড় হাতের অক্ষরে, ওপরে মাঝখানে।

**অনুচ্ছেদ চেনা যায় যেন:**
প্রতিটা অনুচ্ছেদের শুরুতে একটু জায়গা (indent) বা অনুচ্ছেদের মাঝে এক লাইন ফাঁক। পুরো রচনা একটা ব্লকে নয়।

**সময় ভাগ (৩০ মিনিটের রচনা):** রূপরেখা ৩ · লেখা ২৪ · মেলানো ৩।

রূপরেখা প্রশ্নপত্রের মার্জিনে বা খাতার শেষ পাতায় পেনসিলে লেখো, পরে হালকা দাগে কেটে দাও। এই তিন মিনিট বাঁচাতে গিয়ে অনেকে মাঝপথে আটকে যায় — রূপরেখাই আসলে সময় বাঁচায়।

**মনে রাখার উপায়:** "এক-তিন-এক: ভূমিকা, তিন বিন্দু, উপসংহার; অচেনা বিষয়ে কারণ-প্রভাব-সমাধান।"

**পরীক্ষার ফাঁদ:** রূপরেখা ছাড়া লেখা শুরু করে প্রথম বিন্দুতেই ২০০ শব্দ খরচ — শেষে উপসংহারের জায়গা আর সময় থাকে না।`,
      rules: [
        { formula: 'Introduction → 3 body paragraphs (one point each) → conclusion', note: 'পাঁচ অনুচ্ছেদ।' },
        { formula: 'Descriptive: journey/sights/feelings · Argumentative: for/against/view · Issue: causes/effects/solutions', note: 'ধরন অনুযায়ী বিন্দু।' },
      ],
      examples: [
        ex('কারণ, প্রভাব, সমাধান।', 'Causes → Effects → Solutions', 'বিষয়ভিত্তিক ছাঁচ।'),
        ex('পক্ষে, বিপক্ষে, নিজের মত।', 'For → Against → My view', 'যুক্তিমূলক ছাঁচ।'),
        ex('যাত্রা, দৃশ্য, অনুভূতি।', 'Journey → Sights → Feelings', 'বর্ণনামূলক ছাঁচ।'),
        ex('সুন্দরবন ভ্রমণ।', 'A Visit to the Sundarbans', 'বর্ণনামূলক শিরোনাম।'),
        ex('ভারতে বেকারত্ব।', 'Unemployment in India', 'বিষয়ভিত্তিক শিরোনাম।'),
        ex('স্কুলে কি মোবাইল ফোন চলবে?', 'Should Mobile Phones Be Allowed in Schools?', 'যুক্তিমূলক শিরোনাম।'),
      ],
      translate: [
        { bn: 'ভারতে বেকারত্ব।', en: 'Unemployment in India' },
        { bn: 'স্কুলে কি মোবাইল ফোন চলবে?', en: 'Should Mobile Phones Be Allowed in Schools?', literal: 'Mobile phones will run in schools?', note: 'প্রশ্নের শিরোনাম — should be allowed।' },
        { bn: 'সুন্দরবন ভ্রমণ।', en: 'A Visit to the Sundarbans' },
        { bn: 'লেখার আগে একটা রূপরেখা তৈরি করো।', en: 'Make an outline before you write.' },
      ],
      rightWrong: [
        { wrong: 'One long block of 300 words with no paragraphs.', right: 'Five paragraphs: introduction, three body paragraphs, conclusion.', why: 'অনুচ্ছেদ ভাগ।' },
        { wrong: 'Mobile phones are good. (only one side in an argumentative essay)', right: 'On the one hand … On the other hand … In my view …', why: 'দুই দিক।' },
        { wrong: 'Starting to write without any plan.', right: 'Spending two or three minutes on an outline first.', why: 'আগে রূপরেখা।' },
      ],
      mistakes: [
        { title: 'একটা বিন্দুতে সব শব্দ', body: 'তিন বিন্দুতে সমান ভাগ — প্রায় ৬০–৭০ শব্দ করে।' },
        { title: 'যুক্তিমূলক রচনায় একপেশে', body: 'পক্ষ আর বিপক্ষ দুটোই দেখিয়ে তারপর নিজের মত।' },
      ],
      realLife: 'অফিসের প্রস্তাবপত্র (proposal) বা কোনো সমস্যার নোটও একই ছাঁচে লেখা হয়: **সমস্যা → কারণ → প্রভাব → সমাধান → সুপারিশ।** রচনার কাঠামো তাই শুধু পরীক্ষার জন্য নয়।',
      revision: [
        'পাঁচ অনুচ্ছেদ: ভূমিকা + তিন মূল + উপসংহার।',
        'বর্ণনা: যাত্রা-দৃশ্য-অভিজ্ঞতা; যুক্তি: পক্ষ-বিপক্ষ-মত; বিষয়: কারণ-প্রভাব-সমাধান।',
        'আগে ২–৩ মিনিট রূপরেখা।',
        'অনুচ্ছেদ আলাদা দেখাও; শিরোনাম প্রশ্নের মতো।',
      ],
      items: [
        q('mcq', 1, 'essay.structure', { prompt: { bn: 'পাঁচ অনুচ্ছেদের রচনায় মূল অংশে কটা অনুচ্ছেদ?' }, options: ['One', 'Three', 'Five'], answer: 1, whyWrong: ['খুব কম।', null, 'পুরো রচনা পাঁচ।'] }, 'তিনটে মূল অনুচ্ছেদ।'),
        q('mcq', 1, 'essay.structure', { prompt: { bn: '"Unemployment in India" রচনার জন্য সবচেয়ে উপযোগী ছাঁচ কোনটা?' }, options: ['Causes → Effects → Solutions', 'Journey → Sights → Feelings', 'Morning → Noon → Night'], answer: 0, whyWrong: [null, 'বর্ণনামূলক।', 'অপ্রাসঙ্গিক।'] }, 'কারণ-প্রভাব-সমাধান।'),
        q('mcq', 2, 'essay.structure', { prompt: { bn: '"A Visit to the Sundarbans" কোন ধরনের রচনা?' }, options: ['Descriptive', 'Argumentative', 'Official report'], answer: 0, whyWrong: [null, 'মত-তর্কের নয়।', 'রচনা।'] }, 'বর্ণনামূলক।'),
        q('mcq', 2, 'essay.structure', { prompt: { bn: 'যুক্তিমূলক রচনার মূল অংশ কীভাবে সাজাবে?' }, options: ['Only the points in favour', 'Points for, points against, then your view', 'A story about your friend'], answer: 1, whyWrong: ['একপেশে।', null, 'অপ্রাসঙ্গিক।'] }, 'দুই দিক।'),
        q('mcq', 3, 'essay.structure', { prompt: { bn: '৩০ মিনিটের রচনায় রূপরেখার জন্য কত সময় রাখবে?' }, options: ['None', 'About 2–3 minutes', 'About 20 minutes'], answer: 1, whyWrong: ['এলোমেলো হয়।', null, 'লেখার সময় থাকে না।'] }, '২–৩ মিনিট।'),
        q('mcq', 3, 'essay.structure', { prompt: { bn: '৩০০ শব্দের রচনায় প্রতিটা মূল অনুচ্ছেদ মোটামুটি কত শব্দের?' }, options: ['About 15', 'About 65', 'About 200'], answer: 1, whyWrong: ['খুব কম।', null, 'একটাতেই সব শব্দ।'] }, 'সমান ভাগ।'),
        q('fill', 1, 'essay.structure', { prompt: { en: 'Make an ___ before you start writing the essay.', bn: '"রূপরেখা"' }, accept: ['outline', 'plan'] }, 'outline — এই নিয়ম।'),
        q('fill', 2, 'essay.structure', { prompt: { en: 'An essay that gives arguments for and against is called ___.', bn: 'ধরনের নাম।' }, accept: ['argumentative'] }, 'argumentative — এই নিয়ম।'),
        q('error', 2, 'essay.structure', { prompt: { bn: '"Pollution" রচনার রূপরেখায় কোন বিন্দু বেমানান?' }, segments: ['causes of pollution,', 'effects on health,', 'my favourite cricket team.'], wrong: 2, fix: 'ways to reduce pollution.' }, 'ঐক্য।'),
        q('error', 3, 'essay.structure', { prompt: { bn: 'যুক্তিমূলক রচনার রূপরেখায় কোন অংশ ভুল?' }, segments: ['benefits of phones in school,', 'more benefits of phones in school,', 'my balanced view.'], wrong: 1, fix: 'problems caused by phones in school,' }, 'বিপক্ষ দরকার।'),
        q('order', 2, 'essay.structure', { prompt: { bn: 'রচনার অংশগুলো ক্রমে সাজাও।' }, answer: ['Introduction', 'First body paragraph', 'Second body paragraph', 'Third body paragraph', 'Conclusion'] }, 'পাঁচ অনুচ্ছেদ।'),
        q('translate', 2, 'essay.structure', { prompt: { bn: 'লেখার আগে একটা রূপরেখা তৈরি করো।' }, accept: ['Make an outline before you write.', 'Make an outline before writing.', 'Prepare an outline before you write.', 'Prepare an outline before writing.', 'Draw up an outline before writing.'] }, 'outline — এই নিয়ম।'),
        q('translate', 3, 'essay.structure', { prompt: { bn: 'স্কুলে কি মোবাইল ফোন চলবে?' }, accept: ['Should Mobile Phones Be Allowed in Schools?', 'Should mobile phones be permitted in schools?'] }, 'should be allowed — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Introduction and conclusion', bn: 'ভূমিকা আর উপসংহার' },
      minutes: 12,
      concepts: ['essay.intro_conclusion'],
      learn: '**ভূমিকা — তিন স্তর:** **১) আকর্ষণ (hook)** — একটা তথ্য, প্রশ্ন, প্রবাদ বা ছোট দৃশ্য; **২) পটভূমি** — বিষয়টা কী আর কেন জরুরি (এক-দুই বাক্য); **৩) মূল বক্তব্য (thesis)** — রচনায় কী দেখানো হবে, এক বাক্যে: "This essay looks at the causes, effects and possible solutions of unemployment." **উপসংহার — তিন স্তর:** **১) thesis আবার বলা** (নতুন শব্দে), **২) তিন বিন্দুর সারাংশ** (এক বাক্যে), **৩) শেষ ভাবনা** — আহ্বান, আশা বা ভবিষ্যতের কথা। উপসংহারে **নতুন যুক্তি নয়।**',
      why: 'পরীক্ষক প্রথমে ভূমিকা আর শেষে উপসংহার পড়ে রচনার ধারণা তৈরি করেন — এই দুই অনুচ্ছেদই প্রথম আর শেষ ছাপ। thesis বাক্য থাকলে পরীক্ষক জানেন কী আশা করবেন; দুর্বল ভূমিকা ("Unemployment is a problem. It is bad.") পুরো রচনাকে সাধারণ দেখায়।',
      concept: `**ভূমিকা — নমুনা (Unemployment in India)**

| স্তর | বাক্য |
|---|---|
| আকর্ষণ | Every year, lakhs of young Indians finish their studies, but many of them cannot find a job. |
| পটভূমি | Unemployment means that people who are able and willing to work have no work. It affects not only individuals but the whole nation. |
| thesis | This essay looks at the causes, effects and possible solutions of this problem. |

**চার রকম আকর্ষণ**
| ধরন | উদাহরণ |
|---|---|
| প্রশ্ন | What would our cities be like without trees? |
| তথ্য | India is one of the youngest nations in the world. |
| প্রবাদ | "Health is wealth," goes the old saying. |
| দৃশ্য | The bell rings, and hundreds of children rush out of the school gate. |

**উপসংহার — নমুনা**
| স্তর | বাক্য |
|---|---|
| thesis নতুন শব্দে | Unemployment is a serious challenge, but it is not unbeatable. |
| সারাংশ | Its roots lie in a weak skill base and slow growth of industry, and it brings poverty and frustration. |
| শেষ ভাবনা | With better skills and more small industries, India can turn its young population into its greatest strength. |`,
      explain: `**thesis — রচনার মানচিত্র:**
thesis-এ তিন বিন্দু নাম ধরে বললে পাঠক জানে কী আসছে: "… the **causes**, **effects** and **solutions** …" — তারপর মূল অনুচ্ছেদগুলো ঠিক এই ক্রমে।

**ভূমিকায় যা নয়:**
- ✗ "In this essay I am going to write about unemployment." (ঘোষণা — L6-02)
- ✗ ইতিহাসের দীর্ঘ বিবরণ — ভূমিকা ৫০ শব্দের।
- ✗ অভিধানের সংজ্ঞা হুবহু — নিজের সরল সংজ্ঞা দাও।

**উপসংহারে যা নয়:**
- ✗ নতুন কারণ বা তথ্য।
- ✗ "Thank you" বা "That's all"।
- ✗ ভূমিকা হুবহু আবার লেখা।

**আশার সুর — উপসংহারে ভালো কাজ করে:**
"… can turn its young population into its greatest strength." সমস্যার রচনাও ইতিবাচক ভাবনায় শেষ হলে পরীক্ষকের মনে ভালো ছাপ থাকে।

**মনে রাখার উপায়:** "ভূমিকা: আকর্ষণ-পটভূমি-মানচিত্র; উপসংহার: আবার বলা-সারাংশ-আশা।"

**পরীক্ষার ফাঁদ:** ভূমিকায় thesis না থাকা — পাঠক জানে না রচনা কোন দিকে যাবে; ঠিক: **"This essay looks at the causes, effects and possible solutions of this problem."**`,
      rules: [
        { formula: 'Introduction = hook + background + thesis (the three points named)', note: 'ভূমিকার তিন স্তর।' },
        { formula: 'Conclusion = thesis in new words + one-line summary + final thought (no new argument)', note: 'উপসংহারের তিন স্তর।' },
      ],
      examples: [
        ex('প্রতি বছর লক্ষ লক্ষ ভারতীয় তরুণ পড়া শেষ করে, কিন্তু অনেকে চাকরি পায় না।', 'Every year, lakhs of young Indians finish their studies, but many of them cannot find a job.', 'আকর্ষণ।'),
        ex('এই রচনা সমস্যাটার কারণ, প্রভাব আর সমাধান দেখে।', 'This essay looks at the causes, effects and possible solutions of this problem.', 'thesis — মনে রাখো।'),
        ex('গাছ ছাড়া আমাদের শহর কেমন হতো?', 'What would our cities be like without trees?', 'প্রশ্নের আকর্ষণ।'),
        ex('বেকারত্ব গুরুতর সমস্যা, কিন্তু অজেয় নয়।', 'Unemployment is a serious challenge, but it is not unbeatable.', 'thesis নতুন শব্দে।'),
        ex('ভারত তার তরুণদের সবচেয়ে বড় শক্তিতে পরিণত করতে পারে।', 'India can turn its young population into its greatest strength.', 'আশার শেষ।'),
        ex('ভারত পৃথিবীর অন্যতম তরুণ দেশ।', 'India is one of the youngest nations in the world.', 'তথ্যের আকর্ষণ।'),
      ],
      translate: [
        { bn: 'এই রচনা সমস্যাটার কারণ, প্রভাব আর সমাধান দেখে।', en: 'This essay looks at the causes, effects and possible solutions of this problem.', literal: 'In this essay I am going to write about the problem.', note: 'thesis — ঘোষণা নয়, মানচিত্র।' },
        { bn: 'গাছ ছাড়া আমাদের শহর কেমন হতো?', en: 'What would our cities be like without trees?' },
        { bn: 'বেকারত্ব গুরুতর সমস্যা, কিন্তু অজেয় নয়।', en: 'Unemployment is a serious challenge, but it is not unbeatable.' },
        { bn: 'ভারত পৃথিবীর অন্যতম তরুণ দেশ।', en: 'India is one of the youngest nations in the world.' },
      ],
      rightWrong: [
        { wrong: 'In this essay I am going to write about unemployment.', right: 'This essay looks at the causes, effects and possible solutions of unemployment.', why: 'ঘোষণা নয়, thesis।' },
        { wrong: 'Conclusion: Another cause of unemployment is the lack of roads.', right: 'Conclusion: With better skills, India can beat unemployment.', why: 'উপসংহারে নতুন যুক্তি নয়।' },
        { wrong: 'India is one of the youngest nation in the world.', right: 'India is one of the youngest nations in the world.', why: 'one of + বহুবচন।' },
      ],
      mistakes: [
        { title: 'thesis ছাড়া ভূমিকা', body: 'ভূমিকার শেষ বাক্যে তিন বিন্দুর নাম — রচনার মানচিত্র।' },
        { title: 'উপসংহারে ভূমিকা হুবহু', body: 'একই কথা, **নতুন শব্দে** — আর শেষে আশা বা আহ্বান।' },
      ],
      realLife: 'টিভির সংবাদ-বিশ্লেষণ বা বক্তৃতাও এভাবে শুরু হয় — একটা চমকপ্রদ তথ্য বা প্রশ্ন, তারপর "আজ আমরা দেখব …" — আর শেষ হয় এক লাইনের সারাংশ ও ভবিষ্যতের কথায়।',
      revision: [
        'ভূমিকা: আকর্ষণ (প্রশ্ন / তথ্য / প্রবাদ / দৃশ্য) + পটভূমি + thesis।',
        'thesis-এ তিন বিন্দুর নাম — রচনার মানচিত্র।',
        'উপসংহার: thesis নতুন শব্দে + সারাংশ + শেষ ভাবনা।',
        'ঘোষণা, নতুন যুক্তি, Thank you — নয়।',
      ],
      items: [
        q('mcq', 1, 'essay.intro_conclusion', { prompt: { bn: 'ভূমিকার শেষ বাক্যে সাধারণত কী থাকে?' }, options: ['The thesis — what the essay will show', 'A new argument', 'Thank you'], answer: 0, whyWrong: [null, 'মূল অংশে।', 'চলে না।'] }, 'thesis — এই নিয়ম।'),
        q('mcq', 1, 'essay.intro_conclusion', { prompt: { bn: 'কোনটা ভালো আকর্ষণ (hook)?' }, options: ['What would our cities be like without trees?', 'I am going to write an essay now.', 'Essay on trees.'], answer: 0, whyWrong: [null, 'ঘোষণা।', 'শিরোনামের পুনরাবৃত্তি।'] }, 'প্রশ্নের hook।'),
        q('mcq', 2, 'essay.intro_conclusion', { prompt: { bn: 'উপসংহারে কোনটা চলবে না?' }, options: ['A summary of the three points', 'A completely new cause not discussed before', 'A hopeful final thought'], answer: 1, whyWrong: ['চলে।', null, 'চলে।'] }, 'নতুন যুক্তি নয়।'),
        q('mcq', 2, 'essay.intro_conclusion', { prompt: { bn: 'কোন thesis সবচেয়ে ভালো?' }, options: ['Unemployment is bad.', 'This essay looks at the causes, effects and possible solutions of unemployment.', 'I will write many things.'], answer: 1, whyWrong: ['অস্পষ্ট।', null, 'অস্পষ্ট ঘোষণা।'] }, 'মানচিত্র।'),
        q('mcq', 3, 'essay.intro_conclusion', { prompt: { bn: 'উপসংহারে thesis কীভাবে বলবে?' }, options: ['Copy the introduction word for word', 'Say the same idea in new words', 'Leave it out'], answer: 1, whyWrong: ['হুবহু নয়।', null, 'দরকার।'] }, 'নতুন শব্দে।'),
        q('mcq', 3, 'essay.intro_conclusion', { prompt: { bn: 'সমস্যার রচনা কোন সুরে শেষ করা ভালো?' }, options: ['Hopeless — nothing can be done', 'Hopeful, with a practical way forward', 'Angry'], answer: 1, whyWrong: ['নেতিবাচক।', null, 'আবেগী।'] }, 'আশার শেষ।'),
        q('fill', 1, 'essay.intro_conclusion', { prompt: { en: 'India is one of the youngest ___ in the world.', bn: 'one of-এর পরে।' }, accept: ['nations', 'countries'] }, 'বহুবচন।'),
        q('fill', 2, 'essay.intro_conclusion', { prompt: { en: 'This essay looks ___ the causes, effects and solutions of the problem.', bn: 'ঠিক preposition।' }, accept: ['at'] }, 'looks at — এই নিয়ম।'),
        q('error', 2, 'essay.intro_conclusion', { prompt: { bn: 'ভূমিকার কোন অংশ দুর্বল?' }, segments: ['Every year, lakhs of young people finish college.', 'Many cannot find a job.', 'In this essay I am going to write about it.'], wrong: 2, fix: 'This essay looks at its causes, effects and solutions.' }, 'ঘোষণা নয়।'),
        q('error', 3, 'essay.intro_conclusion', { prompt: { bn: 'উপসংহারের কোন অংশ বেমানান?' }, segments: ['Unemployment is a serious but beatable challenge.', 'Another cause is the lack of rural roads.', 'With better skills, India can overcome it.'], wrong: 1, fix: 'It grows from weak skills and slow industry.' }, 'নতুন কারণ নয়।'),
        q('order', 2, 'essay.intro_conclusion', { prompt: { bn: 'ভূমিকার বাক্যগুলো ক্রমে সাজাও।' }, answer: ['Every year, lakhs of young Indians cannot find a job.', 'Unemployment means having no work despite being able to work.', 'This essay looks at its causes, effects and solutions.'] }, 'আকর্ষণ → পটভূমি → thesis।'),
        q('translate', 2, 'essay.intro_conclusion', { prompt: { bn: 'ভারত পৃথিবীর অন্যতম তরুণ দেশ।' }, accept: ['India is one of the youngest nations in the world.', 'India is one of the youngest countries in the world.'] }, 'one of + বহুবচন।'),
        q('translate', 3, 'essay.intro_conclusion', { prompt: { bn: 'বেকারত্ব গুরুতর সমস্যা, কিন্তু অজেয় নয়।' }, accept: ['Unemployment is a serious challenge, but it is not unbeatable.', 'Unemployment is a serious problem, but it is not unbeatable.', 'Unemployment is a serious problem, but it is not invincible.', 'Unemployment is a serious problem, but it can be overcome.', 'Unemployment is a serious challenge, but it can be overcome.'] }, 'নতুন শব্দে thesis।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Body paragraphs (PEEL)', bn: 'মাঝের অনুচ্ছেদ — PEEL পদ্ধতি' },
      minutes: 12,
      concepts: ['essay.body'],
      learn: 'প্রতিটা মূল অনুচ্ছেদ **একটা বিন্দু** নিয়ে, আর **PEEL** ক্রমে: **P — Point** (বিন্দু, অনুচ্ছেদের topic sentence); **E — Evidence / Example** (তথ্য বা উদাহরণ); **E — Explanation** (এটা কেন জরুরি, বিন্দুর সঙ্গে কীভাবে যুক্ত); **L — Link** (পরের অনুচ্ছেদ বা thesis-এর সঙ্গে সেতু)। অনুচ্ছেদ শুরু হবে **ক্রম-সংযোজক** দিয়ে (Firstly, Another major cause, Moreover, On the other hand), যাতে পাঠক বোঝে নতুন বিন্দু এল।',
      why: 'রচনার আসল নম্বর মাঝের অনুচ্ছেদে — যুক্তি আর প্রমাণ এখানেই। অনেক রচনায় মাঝের অনুচ্ছেদ শুধু সাধারণ কথার পুনরাবৃত্তি ("Unemployment is bad. It is very bad for the country.")। PEEL মানলে প্রতিটা অনুচ্ছেদে একটা স্পষ্ট দাবি, একটা প্রমাণ আর একটা ব্যাখ্যা থাকে — এটাই "developed paragraph"।',
      concept: `**PEEL — নমুনা অনুচ্ছেদ (Unemployment — কারণ)**

| অংশ | বাক্য |
|---|---|
| P — Point | Firstly, a major cause of unemployment is the gap between education and the skills that jobs need. |
| E — Evidence | Many graduates hold degrees but have never used a computer or worked on a practical project. |
| E — Explanation | As a result, employers find them unready, while the same employers struggle to fill skilled posts. |
| L — Link | This skills gap also explains why unemployment hurts the educated young the most. |

**অনুচ্ছেদ শুরুর সংযোজক**
| প্রথম বিন্দু | Firstly, / To begin with, / The main cause of … is … |
| দ্বিতীয় | Secondly, / Another major cause is … / Moreover, |
| তৃতীয় | Finally, / Most importantly, / Above all, |
| বিপরীত | On the other hand, / However, |
| প্রভাব | As a result, / This leads to … / Consequently, |

**ভালো বনাম দুর্বল অনুচ্ছেদ**
| ✗ দুর্বল | ✓ PEEL |
|---|---|
| Unemployment is bad. It is very bad. It makes people sad. | Point → Evidence → Explanation → Link |`,
      explain: `**এক অনুচ্ছেদ — এক বিন্দু:**
কারণ আর সমাধান একই অনুচ্ছেদে মেশালে পাঠক গুলিয়ে ফেলে। কারণ (অনুচ্ছেদ ২), প্রভাব (৩), সমাধান (৪)।

**প্রমাণ — নিরাপদ রূপ (L5-12):**
নির্দিষ্ট সংখ্যা নিশ্চিত না হলে: "Many graduates …", "Studies show that …", "It is commonly seen that …"। বানানো পরিসংখ্যান ঝুঁকি।

**ব্যাখ্যা — "so what?":**
প্রমাণের পরে প্রশ্ন করো "তাতে কী?" — উত্তরটাই ব্যাখ্যা: "As a result, employers find them unready."

**Link — শেষ বাক্যে সেতু:**
- পরের বিন্দুর দিকে: "This gap, in turn, has serious effects on society."
- বা thesis-এর দিকে: "Clearly, education reform must be part of any solution."

**একই শব্দ বারবার নয়:**
unemployment, unemployment → this problem, joblessness, the lack of jobs।

PEEL প্রথম প্রথম যান্ত্রিক লাগবে — তিন-চারটে রচনা লেখার পর এটা স্বাভাবিক অভ্যাস হয়ে যায়, তখন আর চার অক্ষর মনে রাখতে হয় না।

**মনে রাখার উপায়:** "PEEL — বিন্দু, প্রমাণ, ব্যাখ্যা, সেতু; এক অনুচ্ছেদে একটাই বিন্দু।"

**পরীক্ষার ফাঁদ:** মূল অনুচ্ছেদে শুধু দাবি পরপর ("It is bad. It is harmful. It is dangerous.") — প্রমাণ আর ব্যাখ্যা ছাড়া অনুচ্ছেদ "undeveloped"।`,
      rules: [
        { formula: 'PEEL: Point → Evidence/Example → Explanation → Link', note: 'মূল অনুচ্ছেদের ক্রম।' },
        { formula: 'One point per paragraph · start with a sequence connector · vary key words', note: 'অনুচ্ছেদের নিয়ম।' },
      ],
      examples: [
        ex('প্রথমত, বেকারত্বের বড় কারণ শিক্ষা আর কাজের দক্ষতার ফাঁক।', 'Firstly, a major cause of unemployment is the gap between education and job skills.', 'Point — মনে রাখো।'),
        ex('অনেক স্নাতক কখনো কম্পিউটার ব্যবহার করেনি।', 'Many graduates have never used a computer.', 'Evidence — মনে রাখো।'),
        ex('ফলে নিয়োগকর্তারা তাদের অপ্রস্তুত মনে করেন।', 'As a result, employers find them unready.', 'Explanation — মনে রাখো।'),
        ex('এই ফাঁকের সমাজে গুরুতর প্রভাব পড়ে।', 'This gap, in turn, has serious effects on society.', 'Link — মনে রাখো।'),
        ex('আরেকটা বড় কারণ হলো শিল্পের ধীর বৃদ্ধি।', 'Another major cause is the slow growth of industry.', 'দ্বিতীয় বিন্দু।'),
        ex('সবচেয়ে বড় কথা, দক্ষতা-প্রশিক্ষণ বাড়াতে হবে।', 'Above all, skill training must be expanded.', 'তৃতীয় বিন্দু।'),
      ],
      translate: [
        { bn: 'ফলে নিয়োগকর্তারা তাদের অপ্রস্তুত মনে করেন।', en: 'As a result, employers find them unready.', literal: 'As a result, employers think them not ready.', note: 'find + বস্তু + বিশেষণ।' },
        { bn: 'আরেকটা বড় কারণ হলো শিল্পের ধীর বৃদ্ধি।', en: 'Another major cause is the slow growth of industry.' },
        { bn: 'অনেক স্নাতক কখনো কম্পিউটার ব্যবহার করেনি।', en: 'Many graduates have never used a computer.' },
        { bn: 'সবচেয়ে বড় কথা, দক্ষতা-প্রশিক্ষণ বাড়াতে হবে।', en: 'Above all, skill training must be expanded.' },
      ],
      rightWrong: [
        { wrong: 'Unemployment is bad. It is very bad. It makes people sad.', right: 'Firstly, unemployment causes poverty. Many families lose their only income. As a result, children leave school early.', why: 'PEEL — মনে রাখো।' },
        { wrong: 'Another major causes is the slow growth of industry.', right: 'Another major cause is the slow growth of industry.', why: 'another + একবচন।' },
        { wrong: 'Exactly 47.3% of all graduates are jobless. (no source)', right: 'Many graduates find it hard to get a job.', why: 'বানানো সংখ্যা নয়।' },
      ],
      mistakes: [
        { title: 'এক অনুচ্ছেদে কয়েকটা বিন্দু', body: 'কারণ, প্রভাব, সমাধান — **আলাদা অনুচ্ছেদে।**' },
        { title: 'প্রমাণ ছাড়া দাবি', body: 'প্রতিটা দাবির পরে **একটা উদাহরণ বা তথ্য** আর "তাতে কী" ব্যাখ্যা।' },
      ],
      realLife: 'চাকরির ইন্টারভিউয়ে "Tell me about your strengths" প্রশ্নেও PEEL কাজ করে: **"I am good at solving problems (P). In my last job, I cut billing errors by half (E). This saved the company time and money (E). I hope to bring the same skill here (L)."**',
      revision: [
        'PEEL: Point → Evidence → Explanation → Link — মনে রাখো।',
        'এক অনুচ্ছেদে একটাই বিন্দু; শুরুতে সংযোজক।',
        'প্রমাণে নিরাপদ ভাষা — বানানো সংখ্যা নয়।',
        'একই শব্দ বারবার নয় — প্রতিশব্দ।',
      ],
      items: [
        q('mcq', 1, 'essay.body', { prompt: { bn: 'PEEL-এর P মানে কী?' }, options: ['Point', 'Paper', 'Picture'], answer: 0, whyWrong: [null, 'না।', 'না।'] }, 'Point — এই নিয়ম।'),
        q('mcq', 1, 'essay.body', { prompt: { en: 'Another major ___ is the slow growth of industry.', bn: 'another-এর পরে।' }, options: ['cause', 'causes', 'causing'], answer: 0, whyWrong: [null, 'another + একবচন।', 'ভুল রূপ।'] }, 'another + একবচন।'),
        q('mcq', 2, 'essay.body', { prompt: { en: '"Many graduates have never used a computer." In PEEL this is the ___.', bn: 'অংশ চেনো।' }, options: ['Point', 'Evidence', 'Link'], answer: 1, whyWrong: ['বিন্দু নয়।', null, 'সেতু নয়।'] }, 'Evidence — এই নিয়ম।'),
        q('mcq', 2, 'essay.body', { prompt: { bn: 'দ্বিতীয় মূল অনুচ্ছেদ শুরু করতে কোনটা মানায়?' }, options: ['Firstly,', 'Another major cause is …', 'In conclusion,'], answer: 1, whyWrong: ['প্রথম বিন্দুর জন্য।', null, 'শেষ অনুচ্ছেদের জন্য।'] }, 'ক্রম-সংযোজক।'),
        q('mcq', 3, 'essay.body', { prompt: { bn: 'কোন অনুচ্ছেদটা "undeveloped"?' }, options: ['Unemployment is bad. It is very bad. It is harmful.', 'Firstly, unemployment causes poverty. Many families lose their only income. As a result, children leave school.', 'Another effect is frustration among the young, which sometimes leads to crime.'], answer: 0, whyWrong: [null, 'PEEL আছে।', 'দাবি + ব্যাখ্যা আছে।'] }, 'প্রমাণ নেই।'),
        q('mcq', 3, 'essay.body', { prompt: { bn: 'প্রমাণের ব্যাখ্যা খুঁজতে নিজেকে কোন প্রশ্ন করবে?' }, options: ['So what? Why does it matter?', 'What is my favourite colour?', 'How long is the essay?'], answer: 0, whyWrong: [null, 'অপ্রাসঙ্গিক।', 'অপ্রাসঙ্গিক।'] }, '"তাতে কী?"'),
        q('fill', 1, 'essay.body', { prompt: { en: 'As a ___, employers find them unready.', bn: '"ফলে"' }, accept: ['result'] }, 'as a result — এই নিয়ম।'),
        q('fill', 2, 'essay.body', { prompt: { en: 'PEEL: Point, Evidence, Explanation, ___', bn: 'শেষ অক্ষর।' }, accept: ['Link'] }, 'Link — এই নিয়ম।'),
        q('error', 2, 'essay.body', { prompt: TAP, segments: ['Another major causes', 'of unemployment', 'is the slow growth of industry.'], wrong: 0, fix: 'Another major cause' }, 'another + একবচন।'),
        q('error', 3, 'essay.body', { prompt: { bn: '"কারণ" অনুচ্ছেদের কোন অংশ অন্য অনুচ্ছেদের?' }, segments: ['Firstly, a major cause is the skills gap.', 'Many graduates lack practical training.', 'The government should open more skill centres.'], wrong: 2, fix: 'As a result, employers find them unready.' }, 'সমাধান আলাদা অনুচ্ছেদে।'),
        q('order', 2, 'essay.body', { prompt: { bn: 'PEEL ক্রমে বাক্যগুলো সাজাও।' }, answer: ['Firstly, unemployment causes poverty.', 'Many families lose their only income.', 'As a result, children often leave school early.', 'This leads us to the wider effects on society.'] }, 'P → E → E → L — এই নিয়ম।'),
        q('translate', 2, 'essay.body', { prompt: { bn: 'আরেকটা বড় কারণ হলো শিল্পের ধীর বৃদ্ধি।' }, accept: ['Another major cause is the slow growth of industry.', 'Another big cause is the slow growth of industry.', 'Another important cause is the slow growth of industry.', 'Another major reason is the slow growth of industry.'] }, 'another + একবচন।'),
        q('translate', 3, 'essay.body', { prompt: { bn: 'ফলে নিয়োগকর্তারা তাদের অপ্রস্তুত মনে করেন।' }, accept: ['As a result, employers find them unready.', 'As a result, employers find them unprepared.', 'As a result, employers think they are not ready.', 'As a result, employers consider them unprepared.'] }, 'Explanation — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Model essays', bn: 'নমুনা রচনা — আগে রূপরেখা, পরে লেখা' },
      minutes: 16,
      concepts: ['essay.models'],
      learn: 'দুটো নমুনা — একটা বর্ণনামূলক, একটা যুক্তিমূলক — রূপরেখা থেকে পূর্ণ রচনা পর্যন্ত। **নমুনা ১ (বর্ণনামূলক): "A Visit to the Sundarbans"** — রূপরেখা: hook (জলের রাস্তা) → যাত্রা (লঞ্চ, গদখালি) → দৃশ্য (ম্যানগ্রোভ, কুমির, পাখি) → অভিজ্ঞতা (বাঘের পায়ের ছাপ, গ্রামের মানুষের জীবন) → শেষ ভাবনা (প্রকৃতি রক্ষা)। কাল — **অতীত।** **নমুনা ২ (যুক্তিমূলক): "Should Mobile Phones Be Allowed in Schools?"** — রূপরেখা: hook (প্রশ্ন) → পক্ষে (শেখা, নিরাপত্তা) → বিপক্ষে (মনোযোগ নষ্ট, অসাধু উপায়) → নিজের মত (নিয়ম মেনে সীমিত ব্যবহার)। কাল — **বর্তমান।**',
      why: 'নিয়ম আর কাঠামো বাস্তবে কেমন দেখায়, নমুনা ছাড়া বোঝা কঠিন। দুটো ভিন্ন ধরনের নমুনা দেখলে বোঝা যায় কাঠামো একই থাকে, শুধু বিন্দু আর কাল বদলায়। পরীক্ষার আগে এই দুটো ছাঁচ আয়ত্তে থাকলে যেকোনো শিরোনামে ঝাঁপিয়ে পড়া যায়।',
      concept: `**নমুনা ১ — A Visit to the Sundarbans (অংশবিশেষ)**

| অনুচ্ছেদ | নমুনা বাক্য |
|---|---|
| ভূমিকা | There are no roads in the heart of the Sundarbans — only rivers. Last December, our family spent three days exploring this largest mangrove forest in the world. It was a trip of quiet beauty, wild life and hard lives. |
| যাত্রা | We travelled by car from Kolkata to Godkhali and boarded a launch. As the boat moved, the noise of the city slowly gave way to the sound of water. |
| দৃশ্য | On both banks stood thick mangroves with roots sticking out of the mud. We saw crocodiles resting in the sun, kingfishers diving and herds of spotted deer. |
| অভিজ্ঞতা | Near Sajnekhali, our guide showed us fresh tiger pug marks. We also met honey collectors, who told us how they risk their lives every season. |
| উপসংহার | The Sundarbans taught me that nature is both beautiful and powerful. We must protect this fragile forest and the people who depend on it. |

**নমুনা ২ — Mobile Phones in Schools (রূপরেখা ও মূল বাক্য)**

| অনুচ্ছেদ | মূল বাক্য |
|---|---|
| ভূমিকা | Should a student carry a mobile phone to school? This question divides parents and teachers alike. This essay weighs both sides before reaching a balanced view. |
| পক্ষে | On the one hand, phones help students learn — dictionaries, maps and online lessons are a touch away. They also let parents reach children in an emergency. |
| বিপক্ষে | On the other hand, phones distract students in class, and some use them to cheat in tests or waste hours on games. |
| মত | In my view, phones should be allowed but kept switched off during lessons and used only with a teacher's permission. |
| উপসংহার | Used wisely, the mobile phone can be a tool for learning rather than a distraction. |`,
      explain: `**দুই নমুনার তুলনা:**
| | বর্ণনামূলক | যুক্তিমূলক |
|---|---|---|
| কাল | অতীত (travelled, saw, met) | বর্তমান (help, distract, should be allowed) |
| ব্যক্তি | I / we চলে | সাধারণত তৃতীয়, শেষে "In my view" |
| ভাষা | ইন্দ্রিয়ের বর্ণনা (saw, heard) | যুক্তির সংযোজক (On the one hand …) |
| শেষ | অনুভূতি + শিক্ষা | ভারসাম্যপূর্ণ মত |

**বর্ণনায় ইন্দ্রিয়:** দেখা (thick mangroves), শোনা (the sound of water), অনুভব (the quiet) — বিশেষণ বেছে নাও, ভিড় নয়।

**যুক্তিতে ভারসাম্য:** পক্ষ আর বিপক্ষ প্রায় সমান জায়গা পায়; নিজের মত **শর্তসহ** ("allowed but kept switched off") — চরম মত (ban completely / allow freely) কম বিশ্বাসযোগ্য।

**তথ্য সাবধানে:** "largest mangrove forest in the world" — সুপরিচিত তথ্য; অনিশ্চিত সংখ্যা (কটা বাঘ) না দেওয়াই নিরাপদ।

পরের সপ্তাহে এই দুই শিরোনামে নিজে রচনা লেখো, নমুনা না দেখে — তারপর মিলিয়ে দেখো কাঠামো, কাল আর সংযোজক কোথায় আলাদা হলো।

**মনে রাখার উপায়:** "বর্ণনা — অতীত, ইন্দ্রিয়, অনুভূতি; যুক্তি — বর্তমান, দুই দিক, শর্তসহ মত।"

**পরীক্ষার ফাঁদ:** বর্ণনামূলক রচনায় কাল লাফানো — "We **reach** Godkhali and **boarded** a launch." — পুরোটা অতীতে: **We reached Godkhali and boarded a launch.**`,
      rules: [
        { formula: 'Descriptive: past tense, senses, feelings, lesson at the end', note: 'বর্ণনামূলক।' },
        { formula: 'Argumentative: present tense, for and against in balance, a qualified view', note: 'যুক্তিমূলক।' },
      ],
      examples: [
        ex('আমরা গদখালি পৌঁছে লঞ্চে উঠলাম।', 'We reached Godkhali and boarded a launch.', 'অতীত — একটানা।'),
        ex('দুই পাড়ে ঘন ম্যানগ্রোভ দাঁড়িয়ে ছিল।', 'On both banks stood thick mangroves.', 'দৃশ্য।'),
        ex('আমাদের গাইড বাঘের টাটকা পায়ের ছাপ দেখালেন।', 'Our guide showed us fresh tiger pug marks.', 'অভিজ্ঞতা।'),
        ex('একদিকে ফোন ছাত্রদের শিখতে সাহায্য করে।', 'On the one hand, phones help students learn.', 'পক্ষে।'),
        ex('অন্যদিকে ফোন ক্লাসে মন বিক্ষিপ্ত করে।', 'On the other hand, phones distract students in class.', 'বিপক্ষে।'),
        ex('আমার মতে ফোন চলবে, কিন্তু ক্লাসে বন্ধ থাকবে।', 'In my view, phones should be allowed but kept switched off during lessons.', 'শর্তসহ মত।'),
      ],
      translate: [
        { bn: 'আমরা গদখালি পৌঁছে লঞ্চে উঠলাম।', en: 'We reached Godkhali and boarded a launch.', literal: 'We reach Godkhali and boarded a launch.', note: 'কাল একই রাখো।' },
        { bn: 'একদিকে ফোন ছাত্রদের শিখতে সাহায্য করে।', en: 'On the one hand, phones help students learn.' },
        { bn: 'অন্যদিকে ফোন ক্লাসে মন বিক্ষিপ্ত করে।', en: 'On the other hand, phones distract students in class.' },
        { bn: 'আমাদের গাইড বাঘের টাটকা পায়ের ছাপ দেখালেন।', en: 'Our guide showed us fresh tiger pug marks.' },
      ],
      rightWrong: [
        { wrong: 'We reach Godkhali and boarded a launch.', right: 'We reached Godkhali and boarded a launch.', why: 'কাল একই।' },
        { wrong: 'Phones should be banned forever everywhere.', right: 'Phones should be allowed but kept switched off during lessons.', why: 'শর্তসহ ভারসাম্য।' },
        { wrong: 'Phones help students learn. (no other side)', right: 'On the one hand, phones help students learn. On the other hand, they distract them.', why: 'দুই দিক।' },
      ],
      mistakes: [
        { title: 'বর্ণনায় কাল লাফানো', body: 'ভ্রমণের গল্প পুরোটা **অতীতে** — reach / boarded মেশানো নয়।' },
        { title: 'যুক্তিতে চরম মত', body: '"ban forever" বা "allow freely" নয় — **শর্তসহ** মত বেশি বিশ্বাসযোগ্য।' },
      ],
      realLife: 'ভ্রমণ-ব্লগ বা ফেসবুকে বেড়ানোর বর্ণনা লেখাও বর্ণনামূলক রচনা; আর পাড়ার মিটিংয়ে কোনো সিদ্ধান্তের পক্ষে-বিপক্ষে বলাও যুক্তিমূলক রচনার মুখের রূপ।',
      revision: [
        'বর্ণনামূলক: hook → যাত্রা → দৃশ্য → অভিজ্ঞতা → শিক্ষা; অতীত কাল।',
        'যুক্তিমূলক: hook-প্রশ্ন → পক্ষ → বিপক্ষ → শর্তসহ মত; বর্তমান কাল।',
        'বর্ণনায় ইন্দ্রিয়; যুক্তিতে ভারসাম্য।',
        'অনিশ্চিত সংখ্যা নয়; কাল লাফাবে না।',
      ],
      items: [
        q('mcq', 1, 'essay.models', { prompt: { bn: 'ভ্রমণের বর্ণনামূলক রচনা মূলত কোন কালে?' }, options: ['Past tense', 'Future tense', 'Present continuous'], answer: 0, whyWrong: [null, 'না।', 'না।'] }, 'অতীত।'),
        q('mcq', 1, 'essay.models', { prompt: { en: 'We ___ Godkhali and boarded a launch.', bn: 'কাল মেলাও।' }, options: ['reach', 'reached', 'will reach'], answer: 1, whyWrong: ['boarded-এর সঙ্গে মেলে না।', null, 'মেলে না।'] }, 'অতীত।'),
        q('mcq', 2, 'essay.models', { prompt: { bn: 'যুক্তিমূলক রচনায় নিজের মত কেমন হওয়া ভালো?' }, options: ['Extreme and one-sided', 'Balanced, with conditions', 'Missing'], answer: 1, whyWrong: ['কম বিশ্বাসযোগ্য।', null, 'মত দরকার।'] }, 'শর্তসহ মত।'),
        q('mcq', 2, 'essay.models', { prompt: { en: '___, phones distract students in class.', bn: 'বিপক্ষের অনুচ্ছেদ।' }, options: ['On the other hand', 'For example', 'In conclusion'], answer: 0, whyWrong: [null, 'উদাহরণ।', 'শেষ অনুচ্ছেদ।'] }, 'on the other hand — এই নিয়ম।'),
        q('mcq', 3, 'essay.models', { prompt: { bn: 'বর্ণনামূলক রচনায় কোন বাক্য সবচেয়ে জীবন্ত?' }, options: ['The place was nice.', 'Kingfishers dived into the brown water as the launch moved on.', 'I went there.'], answer: 1, whyWrong: ['অস্পষ্ট।', null, 'নীরস।'] }, 'ইন্দ্রিয়ের বর্ণনা।'),
        q('mcq', 3, 'essay.models', { prompt: { bn: 'সুন্দরবনের রচনায় কোন তথ্যটা না দেওয়াই নিরাপদ?' }, options: ['It is a mangrove forest.', 'Exactly 4,312 tigers live there.', 'It lies in the delta of the Ganga and Brahmaputra.'], answer: 1, whyWrong: ['সুপরিচিত।', null, 'সুপরিচিত।'] }, 'বানানো সংখ্যা নয়।'),
        q('fill', 1, 'essay.models', { prompt: { en: 'On the ___ hand, phones help students learn.', bn: 'পক্ষের শুরু।' }, accept: ['one'] }, 'on the one hand — এই নিয়ম।'),
        q('fill', 2, 'essay.models', { prompt: { en: 'Phones should be allowed but kept switched ___ during lessons.', bn: '"বন্ধ"' }, accept: ['off'] }, 'switched off — এই নিয়ম।'),
        q('error', 2, 'essay.models', { prompt: TAP, segments: ['Last December we visited the Sundarbans.', 'We reach Godkhali by car', 'and boarded a launch.'], wrong: 1, fix: 'We reached Godkhali by car' }, 'কাল একই।'),
        q('error', 3, 'essay.models', { prompt: { bn: 'যুক্তিমূলক রচনার রূপরেখায় কোন অংশ দুর্বল?' }, segments: ['For: learning and safety,', 'Against: distraction and cheating,', 'View: phones must be banned forever everywhere.'], wrong: 2, fix: 'View: allowed with clear rules.' }, 'শর্তসহ মত।'),
        q('order', 3, 'essay.models', { prompt: { bn: 'যুক্তিমূলক রচনার অংশগুলো ক্রমে সাজাও।' }, answer: ['Should a student carry a phone to school?', 'On the one hand, phones help students learn.', 'On the other hand, phones distract students in class.', 'In my view, phones should be allowed with clear rules.', 'Used wisely, the phone can be a tool for learning.'] }, 'hook → পক্ষ → বিপক্ষ → মত → উপসংহার।'),
        q('translate', 2, 'essay.models', { prompt: { bn: 'অন্যদিকে ফোন ক্লাসে মন বিক্ষিপ্ত করে।' }, accept: ['On the other hand, phones distract students in class.', 'On the other hand, phones distract students in the classroom.', 'On the other hand, phones cause distraction in class.', 'On the other hand, phones are a distraction in class.'] }, 'বিপক্ষ।'),
        q('translate', 3, 'essay.models', { prompt: { bn: 'আমরা গদখালি পৌঁছে লঞ্চে উঠলাম।' }, accept: ['We reached Godkhali and boarded a launch.', 'We reached Godkhali and got on a launch.', 'After reaching Godkhali, we boarded a launch.', 'On reaching Godkhali, we boarded a launch.', 'We reached Godkhali and took a launch.'] }, 'অতীত।'),
      ],
    }),
  ],
};
