'use strict';

/**
 * L6-16 Writing Practice for Miscellaneous Main (exam). Format: db/english/README.md. Check: npm run english:check
 *
 * Verified (official WBPSC scheme and syllabus, Advt. 13/2024): the Final examination has Paper I English, 150 marks,
 * 1 h 30 min, conventional type, Higher Secondary standard: drafting a report from points or materials, translation
 * into English, condensing a prose passage (summary / précis), correct use of words, correction of sentences, common
 * phrases, synonyms and antonyms. The preliminary examination has no English section. Split of marks (official 2018
 * and 2019 papers): report 40, précis 40, translation 40 (two passages), grammar and usage 30; the scheme itself gives
 * no split. Full papers: db/english/writing/papers-misc.js. All points, passages and sentences here are original.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };
const FIX = (en) => ({ en, bn: 'বাক্যটা ঠিক করে লেখো।' });

function part(n, body) {
  const id = `L6-16-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

const REPORT = `Shibpur, 14 August: A two-day free health camp, organised by the Shibpur Youth Club, ended at Shibpur High School yesterday. More than 800 villagers received treatment there.

The Block Medical Officer opened the camp on the morning of 12 August. A team of twelve doctors and twenty nurses from the district hospital examined the patients. Most of them were old people, women and children from five nearby villages.

The doctors tested blood pressure, blood sugar and eyesight. Medicines were given free of charge, and spectacles were distributed to 120 elderly persons. Thirty patients who need operations have been advised to go to the district hospital.

One of the doctors also spoke about dengue. The doctor asked the villagers not to let water collect around their houses and to use mosquito nets, even during the day. Members of the club then distributed leaflets on the subject.

The secretary of the club said that many villagers could not visit a town hospital because of the cost of travel. He added that the club would hold a similar camp every year. The villagers thanked the doctors and requested the administration to appoint a permanent doctor at the local health centre.`;

const PASSAGE = `Most of us believe that we have no time to read. We say that work, travel and household duties fill the whole day. Yet the same people often spend two or three hours a day looking at short videos on their phones. The truth is that time is seldom the real problem. What we have lost is the habit of giving our attention to one thing for long.

Reading a book asks something of us. The reader has to follow an argument, remember what was said earlier and imagine people and places that are not shown on any screen. This effort is exactly what makes reading valuable. It trains the mind to concentrate, adds to our store of words and helps us to understand the lives of people who are different from us. A video, however interesting it may be, usually leaves nothing for the viewer to do.

This does not mean that we should throw away our phones. We need only make a small beginning. Ten pages before going to bed, or a book carried in the bag for the train journey, will be enough at first. Parents who wish their children to read should let themselves be seen with a book. Once the habit has been formed, reading no longer feels like a duty, and we begin to look forward to it.`;

module.exports = {
  id: 'L6-16',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-28', notes: 'Published on owner instruction; line-by-line review still pending. Paper facts from the official WBPSC scheme (Advt. 13/2024) and the 2018 and 2019 papers.' },
  summary: {
    bn: 'WBPSC Miscellaneous Main-এর ইংরেজি পেপার (১৫০ নম্বর, দেড় ঘণ্টা): পেপার চেনা আর সময় ভাগ, প্রায় ২০০ শব্দের প্রতিবেদন, লম্বা গদ্যাংশের précis, দুটো অনুবাদ, আর ৩০ নম্বরের ব্যাকরণ ও শব্দ ব্যবহার।',
    en: 'WBPSC Miscellaneous Main English paper (150 marks, 90 minutes): the paper and its clock, a 200-word report, a long précis, two translations, and grammar and usage.',
  },
  prerequisites: ['L6-08', 'L6-04', 'L6-10', 'L6-13'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Know the paper and the clock', bn: 'পেপার চেনা আর সময়ের হিসেব' },
      minutes: 10,
      concepts: ['misc.paper'],
      learn: 'WBPSC Miscellaneous-এর **চূড়ান্ত (Main) পরীক্ষায় Paper I হলো ইংরেজি: ১৫০ নম্বর, ১ ঘণ্টা ৩০ মিনিট, সব উত্তর লিখিত।** মান উচ্চ মাধ্যমিক স্তরের। সরকারি তালিকায় চার রকম কাজ আছে: **১) দেওয়া বিন্দু থেকে প্রতিবেদন (report), ২) ইংরেজিতে অনুবাদ, ৩) গদ্যাংশ সংক্ষেপ (précis), ৪) শব্দের ঠিক ব্যবহার, বাক্য সংশোধন, প্রচলিত বাক্যাংশ, প্রতিশব্দ আর বিপরীত শব্দ।** প্রাথমিক (Preliminary) পরীক্ষায় ইংরেজি নেই, তাই অনেকে Main-এর আগে ইংরেজি ধরেন না। সেটাই বড় ভুল।',
      why: 'এই পেপারে একাই ১৫০ নম্বর। Clerkship বা Police SI-এর ইংরেজিতে থাকে ৫০। কিন্তু সময় মাত্র ৯০ মিনিট, আর লিখতে হয় চারটে বড় উত্তর। যে ঘড়ি ধরে অভ্যাস করেনি, সে জানা জিনিসও শেষ করতে পারে না। তাই প্রথম কাজ পেপারটা চেনা আর কোন কাজে কত মিনিট দেবে তা ঠিক করা।',
      concept: `**কোন কাজে কত নম্বর (২০১৮ আর ২০১৯ সালের পরীক্ষার প্রশ্নপত্র দেখে)**

| কাজ | নম্বর | সময়ের ছক |
|---|---|---|
| প্রতিবেদন (Report) | ৪০ | ২৫ মিনিট |
| Précis | ৪০ | ২৪ মিনিট |
| অনুবাদ: দুটো অনুচ্ছেদ | ২০ + ২০ | ১২ + ১২ মিনিট |
| ব্যাকরণ আর শব্দ ব্যবহার | ৩০ | ১৭ মিনিট |
| **মোট** | **১৫০** | **৯০ মিনিট** |

সরকারি পাঠ্যক্রমে নম্বরের এই ভাগ লেখা নেই, তাই পরের পেপারে বদলাতে পারে। হলে গিয়ে আগে প্রশ্নপত্রের নম্বর দেখে নেবে।

**তিনটে পরীক্ষার তুলনা**

| পরীক্ষা | ইংরেজির নম্বর | প্রধান কাজ |
|---|---|---|
| Miscellaneous Main | ১৫০ | প্রতিবেদন, précis, অনুবাদ সমান ভারী |
| Clerkship Part II | ৫০ | অনুবাদ, প্রতিবেদন, précis |
| Police SI Final | ৫০ | অনুবাদ সবচেয়ে ভারী |`,
      explain: `**নম্বর দেখে সময় ভাগ করো:**
১৫০ নম্বরে ৯০ মিনিট। মানে মোটামুটি **১০ নম্বরে ৬ মিনিট।** ৪০ নম্বরের কাজে ২৪ মিনিটের মতো। পেপারের নম্বর বদলে গেলেও এই হিসেব দিয়ে নতুন ছক বানাতে পারবে।

**প্রতি কাজের ভেতরে তিন ভাগ:**
আগে **ভাবো** (বিন্দু সাজাও), তারপর **লেখো**, শেষে **মেলাও** (কাল, বানান, শব্দসংখ্যা)। ২৪ মিনিটের কাজে মোটামুটি ভাবা ৮, লেখা ১১, মেলানো ৫ মিনিট।

**কোনটা আগে?**
যেটা তুমি সবচেয়ে ভালো পারো সেটা আগে লিখতে পারো, শুধু প্রশ্নের নম্বর (1, 2, 3) ঠিক করে লিখবে। কিন্তু কোনো কাজ পুরো বাদ দেবে না। একটা কাজ বাদ গেলে ২০ থেকে ৪০ নম্বর চলে যায়, অথচ মাঝারি উত্তরও কিছু নম্বর এনে দেয়।

**সময় ফুরোলে:**
২৫ মিনিট হয়ে গেছে, প্রতিবেদন শেষ হয়নি? শেষ বাক্যটা লিখে পরের কাজে যাও। পরে সময় পেলে ফিরে এসো।

**মনে রাখার উপায়:** "দশ নম্বরে ছ'মিনিট; ভাবো, লেখো, মেলাও; কিছু বাদ নয়।"

**পরীক্ষার ফাঁদ:** প্রতিবেদন সুন্দর করতে গিয়ে ৪০ মিনিট দিয়ে ফেলা। তখন অনুবাদ বা ব্যাকরণ অর্ধেক পড়ে থাকে।`,
      rules: [
        { formula: '150 marks in 90 minutes = about 6 minutes for every 10 marks', note: 'নম্বর বদলালেও এই হিসেব চলে।' },
        { formula: 'Think → write → check, inside every task', note: 'ভাবো, লেখো, মেলাও।' },
      ],
      examples: [
        ex('পেপারটা দেড় ঘণ্টার।', 'The paper lasts one and a half hours.', 'lasts: কতক্ষণ চলে।'),
        ex('আমার হাতে আর দশ মিনিট আছে।', 'I have ten minutes left.', 'left: বাকি আছে।'),
        ex('আগে প্রশ্নগুলো পড়ো, তারপর লেখা শুরু করো।', 'Read the questions first and then start writing.', 'start writing বা start to write, দুটোই ঠিক।'),
        ex('সব প্রশ্নের উত্তর দাও।', 'Answer all the questions.', 'answer-এর পরে to বা of বসে না।'),
        ex('সময় ফুরিয়ে যাওয়ায় সে অনুবাদ শেষ করতে পারল না।', 'He could not finish the translation because he ran out of time.', 'run out of time: সময় ফুরিয়ে যাওয়া।'),
        ex('জমা দেওয়ার আগে তোমার উত্তর একবার মিলিয়ে নাও।', 'Check your answers once before you submit them.', 'ভবিষ্যৎ বোঝাতেও before-এর পরে will নয়, simple present।'),
      ],
      translate: [
        { bn: 'আমার হাতে আর দশ মিনিট আছে।', en: 'I have ten minutes left.', literal: 'In my hand there are ten minutes more.', note: 'সময় বাকি: have … left।' },
        { bn: 'সব প্রশ্নের উত্তর দাও।', en: 'Answer all the questions.', literal: 'Give answer of all questions.', note: 'answer নিজেই ক্রিয়া।' },
        { bn: 'পেপারটা দেড় ঘণ্টার।', en: 'The paper lasts one and a half hours.' },
        { bn: 'তার সময় ফুরিয়ে গিয়েছিল।', en: 'He ran out of time.', note: 'run-এর অতীত রূপ ran।' },
      ],
      rightWrong: [
        { wrong: 'Answer to all the questions.', right: 'Answer all the questions.', why: 'ক্রিয়া answer-এর পরে to বসে না। (বিশেষ্য হলে বসে: the answer to the question।)' },
        { wrong: 'I have ten minutes remained.', right: 'I have ten minutes left.', why: 'বাকি সময় বোঝাতে left।' },
        { wrong: 'The time is finished, so I could not complete it.', right: 'I ran out of time, so I could not complete it.', why: 'সময় ফুরোনো স্বাভাবিক ইংরেজিতে run out of time।' },
      ],
      mistakes: [
        { title: 'একটা কাজে বেশি সময়', body: 'প্রতিবেদনে ৪০ মিনিট দিলে ৩০ নম্বরের ব্যাকরণ অংশের জন্য সময় প্রায় থাকে না।' },
        { title: 'Preliminary-র পরে ইংরেজি শুরু করা', body: 'Preliminary-তে ইংরেজি নেই, কিন্তু Main-এ ১৫০। লেখার হাত তৈরি হতে মাস লাগে, তাই আজই শুরু করো।' },
      ],
      realLife: 'চাকরিতেও একই অভ্যাস কাজে লাগে: সীমিত সময়ে কোন কাজটা আগে, কোনটায় কতক্ষণ, তা ঠিক করে নেওয়া।',
      revision: [
        'Paper I ইংরেজি: ১৫০ নম্বর, ৯০ মিনিট, সব লিখিত।',
        'প্রতিবেদন ৪০, précis ৪০, অনুবাদ ২০ + ২০, ব্যাকরণ ৩০ (আগের দুই পেপারের ছক)।',
        '১০ নম্বরে প্রায় ৬ মিনিট।',
        'কোনো কাজ পুরো বাদ নয়।',
      ],
      items: [
        q('mcq', 1, 'misc.paper', { prompt: { bn: 'Miscellaneous Main-এর ইংরেজি পেপার কত নম্বরের, কত সময়ের?' }, options: ['150 marks, 1 hour 30 minutes', '50 marks, 1 hour', '200 marks, 3 hours'], answer: 0, whyWrong: [null, 'এটা Police SI-এর ছক।', 'এত সময় নেই।'] }, 'Paper I ইংরেজি ১৫০ নম্বর, সময় দেড় ঘণ্টা।'),
        q('mcq', 1, 'misc.paper', { prompt: { bn: 'এই পেপারে কেমন উত্তর লাগে?' }, options: ['Written answers', 'Only multiple-choice answers', 'Only spoken answers'], answer: 0, whyWrong: [null, 'MCQ নয়, লিখতে হয়।', 'মৌখিক পরীক্ষা নয়।'] }, 'চার রকম কাজই হাতে লিখতে হয়।'),
        q('mcq', 2, 'misc.paper', { prompt: { bn: '১৫০ নম্বরে ৯০ মিনিট হলে ৪০ নম্বরের কাজে মোটামুটি কত মিনিট?' }, options: ['24', '40', '10'], answer: 0, whyWrong: [null, 'নম্বর আর মিনিট এক নয়।', 'অনেক কম।'] }, '১০ নম্বরে ৬ মিনিট, তাই ৪০ নম্বরে ২৪ মিনিট।'),
        q('mcq', 2, 'misc.paper', { prompt: { bn: 'হলে গিয়ে দেখলে নম্বরের ভাগ আগের মতো নেই। কী করবে?' }, options: ['Make a new time plan from the marks printed on the paper', 'Follow the old plan', 'Leave the new question'], answer: 0, whyWrong: [null, 'পুরনো ছক আর মেলে না।', 'নম্বর হাতছাড়া হবে।'] }, 'ছাপা প্রশ্নপত্রই শেষ কথা; ১০ নম্বরে ৬ মিনিট ধরে নতুন ছক বানাও।'),
        q('mcq', 3, 'misc.paper', { prompt: { bn: '২৫ মিনিট শেষ, প্রতিবেদনের একটা অনুচ্ছেদ বাকি। সবচেয়ে ভালো সিদ্ধান্ত?' }, options: ['Write a closing sentence, go on, and return if time is left', 'Spend twenty more minutes on it', 'Cross out the whole report'], answer: 0, whyWrong: [null, 'অন্য কাজের নম্বর যাবে।', 'লেখা উত্তরের নম্বরও যাবে।'] }, 'বাকি কাজগুলোতেও নম্বর আছে, তাই এগিয়ে যাও, পরে ফিরে এসো।'),
        q('mcq', 3, 'misc.paper', { prompt: { bn: 'তিনটে কাজ খুব ভালো আর একটা একদম বাদ। সমস্যা কোথায়?' }, options: ['All the marks of the missing task are lost', 'Nothing is lost', 'Only the handwriting suffers'], answer: 0, whyWrong: [null, 'বাদ দেওয়া কাজে শূন্য।', 'হাতের লেখার ব্যাপার নয়।'] }, 'বাদ দেওয়া কাজে শূন্য, অথচ মাঝারি উত্তরেও কিছু নম্বর আসে।'),
        q('fill', 1, 'misc.paper', { prompt: { en: 'I have only ten minutes ___.', bn: '"বাকি আছে"' }, accept: ['left', 'remaining', 'more'] }, 'have … left মানে এতটা বাকি আছে।'),
        q('fill', 2, 'misc.paper', { prompt: { en: 'He could not finish the paper because he ran ___ of time.', bn: 'সময় ফুরিয়ে গিয়েছিল।' }, accept: ['out'] }, 'run out of time মানে সময় ফুরিয়ে যাওয়া।'),
        q('error', 2, 'misc.paper', { prompt: TAP, segments: ['You must', 'answer to', 'all the questions.'], wrong: 1, fix: 'answer' }, 'ক্রিয়া answer-এর পরে to বসে না।'),
        q('error', 3, 'misc.paper', { prompt: TAP, segments: ['Before you', 'will submit the paper,', 'check your spelling.'], wrong: 1, fix: 'submit the paper,' }, 'before-এর পরে ভবিষ্যৎ বোঝাতেও simple present বসে।'),
        q('order', 2, 'misc.paper', { prompt: { bn: 'হলে বসে কাজের ক্রম সাজাও।' }, answer: ['Read all the questions and their marks.', 'Divide the ninety minutes by the marks.', 'Write the answers, one task at a time.', 'Check tense, spelling and word count.'] }, 'আগে পড়া, তারপর সময় ভাগ, তারপর লেখা, শেষে মেলানো।'),
        q('translate', 2, 'misc.paper', { prompt: { bn: 'সব প্রশ্নের উত্তর দাও।' }, accept: ['Answer all the questions.', 'Answer all questions.', 'Answer every question.', 'Answer all of the questions.', 'Attempt all the questions.', 'Attempt all questions.', 'Give answers to all the questions.', 'Answer each question.', 'Give the answers to all the questions.'] }, 'answer নিজেই ক্রিয়া, পরে সরাসরি object বসে।'),
        q('translate', 3, 'misc.paper', { prompt: { bn: 'জমা দেওয়ার আগে তোমার উত্তরগুলো মিলিয়ে নাও।' }, accept: ['Check your answers before you submit them.', 'Check your answers before submitting them.', 'Check your answers before submission.', 'Check your answers before you hand them in.', 'Before submitting, check your answers.', 'Before you submit your answers, check them.', 'Check your answers before submitting.', 'Check your answers before handing them in.', 'Go over your answers before you submit them.', 'Go over your answers before submitting them.', 'Check your answers before you submit.', 'Before you submit, check your answers.', 'Before you submit them, check your answers.', 'Revise your answers before you submit them.'] }, 'before-এর পরে you submit অথবা submitting, দুটোই ঠিক।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'A 200-word newspaper report', bn: 'প্রায় ২০০ শব্দের প্রতিবেদন' },
      minutes: 14,
      concepts: ['misc.report'],
      learn: 'ছোট প্রতিবেদন লেখা তুমি L6-08-এ শিখেছ। এই পেপারে লাগে **প্রায় ২০০ শব্দ**, অথচ বিন্দু থাকে অল্প। তাহলে বাকি শব্দ আসবে কোথা থেকে? বানানো তথ্য থেকে নয়, আসবে **প্রতিটা বিন্দুকে পুরো বাক্যে খুলে লেখা** থেকে: কে করল, কীভাবে করল, কার জন্য করল। আজ শিখবে পাঁচটা ছোট অনুচ্ছেদের একটা কাঠামো, যেটা যে কোনো অনুষ্ঠান, দুর্ঘটনা বা সমস্যার প্রতিবেদনে চলে।',
      why: 'প্রতিবেদনে ৪০ নম্বর। ছোট লিখলে মনে হয় বিষয়টা জানা নেই, আবার একই কথা ঘুরিয়ে লিখলেও নম্বর বাড়ে না। কাঠামোটা মাথায় থাকলে ২৫ মিনিটে ২০০ শব্দ লেখা সহজ, আর কোনো বিন্দু বাদ পড়ে না।',
      concept: `**পাঁচ অনুচ্ছেদের কাঠামো**

| অনুচ্ছেদ | কী থাকবে | মোটামুটি শব্দ |
|---|---|---|
| ১ | কী, কোথায়, কবে, কারা (পুরো খবর এক-দু বাক্যে) | ৩০ |
| ২ | কীভাবে শুরু, কারা ছিলেন | ৪০ |
| ৩ | মূল ঘটনা, সংখ্যা | ৪৫ |
| ৪ | আর একটা দিক বা পরের ঘটনা | ৪০ |
| ৫ | কেউ কী বললেন, এরপর কী হবে | ৪৫ |

**বিন্দু (নমুনা)**
| free health camp, Shibpur High School, 12 and 13 August; organised by Shibpur Youth Club; opened by the Block Medical Officer; 12 doctors, 20 nurses from the district hospital; more than 800 patients, mostly old people, women and children, from five villages; blood pressure, sugar, eye tests; free medicine, spectacles to 120 old people; 30 patients advised operations; talk on dengue, leaflets; many cannot pay for travel to a town hospital; club to hold it every year; villagers want a permanent doctor |
|---|

**নমুনা প্রতিবেদন**

**Free Health Camp Draws 800 at Shibpur**

${REPORT}`,
      explain: `**বিন্দুকে কীভাবে বাক্য বানাবে:**
বিন্দুতে আছে "talk on dengue"। তিনটে প্রশ্ন করো: কে বললেন? কী বললেন? তারপর? → "A doctor **spoke** about dengue. The doctor **asked the villagers not to let** water collect around their houses." এভাবে তিন শব্দের একটা বিন্দু থেকে দুটো বাক্য হয়।

**কোন কথা যোগ করা যায়, কোনটা যায় না:**
বিন্দুর কথাটা বোঝাতে যে সাধারণ কথা লাগে (ডেঙ্গুর কথায় জল জমতে না দেওয়া), তা যোগ করা যায়। কিন্তু নতুন **নাম, সংখ্যা, মৃত্যু বা ক্ষতির অঙ্ক** বানাবে না।

**কাল:**
- অনুষ্ঠান শেষ → simple past: "The Block Medical Officer **opened** the camp."
- যার ফল এখনও আছে → present perfect: "Thirty patients **have been advised** to go to the district hospital."

**কারও কথা জানানো:**
"The secretary **said that** many villagers **could not visit**…"। said অতীত, তাই ভেতরের ক্রিয়াও সাধারণত এক ধাপ পিছোয়: can → could, will → would (L4-02)। কথাটা এখনও সত্যি হলে will-ও চলে, তবে পরীক্ষায় would লেখাই নিরাপদ।
"**According to** the secretary, the club **will hold**…" লিখলে আর said লাগে না।

**নিজের মত নয়:**
"I think it was a wonderful camp" সংবাদে চলে না। বিন্দুতে কারও মত বা দাবি থাকলে সেটা তাঁর কথা হিসেবেই লেখো: "The villagers wanted a permanent doctor."

**মনে রাখার উপায়:** "আগে পুরো খবর, তারপর শুরু, মূল ঘটনা, আর একটা দিক, শেষে কারও কথা।"

**পরীক্ষার ফাঁদ:** "According to the secretary, he said that…" এক কথা দু-বার। According to **অথবা** said, একটাই রাখো।`,
      rules: [
        { formula: 'Paragraph 1 = what + where + when + who; details come later', note: 'প্রথম অনুচ্ছেদ পড়েই যেন পুরো খবর বোঝা যায়।' },
        { formula: 'said that + could / would / had … (past inside past)', note: 'said-এর ভেতরের ক্রিয়া সাধারণত এক ধাপ পিছোয়।' },
        { formula: 'According to + person, + sentence (without said)', note: 'একসঙ্গে said নয়।' },
      ],
      examples: [
        ex('শিবপুর হাই স্কুলে দু দিনের বিনামূল্যের স্বাস্থ্য শিবির গতকাল শেষ হল।', 'A two-day free health camp at Shibpur High School ended yesterday.', 'two-day: মাঝে হাইফেন, days নয়।'),
        ex('জেলা হাসপাতালের বারোজন ডাক্তার রোগীদের পরীক্ষা করলেন।', 'Twelve doctors from the district hospital examined the patients.', 'examine: পরীক্ষা করে দেখা।'),
        ex('বিনামূল্যে ওষুধ দেওয়া হল।', 'Medicines were given free of charge.', 'কে দিল তা জরুরি নয়, তাই কর্মবাচ্য।'),
        ex('তিরিশজন রোগীকে জেলা হাসপাতালে যাওয়ার পরামর্শ দেওয়া হয়েছে।', 'Thirty patients have been advised to go to the district hospital.', 'advise + ব্যক্তি + to।'),
        ex('সম্পাদক বললেন যে ক্লাব প্রতি বছর এমন শিবির করবে।', 'The secretary said that the club would hold such a camp every year.', 'said-এর পরে সাধারণত would।'),
        ex('গ্রামবাসীরা প্রশাসনকে একজন স্থায়ী ডাক্তার নিয়োগ করার অনুরোধ করলেন।', 'The villagers requested the administration to appoint a permanent doctor.', 'request + ব্যক্তি + to।'),
      ],
      translate: [
        { bn: 'দু দিনের শিবির গতকাল শেষ হল।', en: 'The two-day camp ended yesterday.', literal: 'The two days camp has ended yesterday.', note: 'two-day; yesterday থাকলে simple past।' },
        { bn: 'বিনামূল্যে ওষুধ দেওয়া হল।', en: 'Medicines were given free of charge.' },
        { bn: 'সম্পাদক বললেন যে তাঁরা প্রতি বছর শিবির করবেন।', en: 'The secretary said that they would hold a camp every year.', literal: 'The secretary told that they will do camp every year.', note: 'told-এর পরে ব্যক্তি লাগে; এখানে said।' },
        { bn: 'ডাক্তার গ্রামবাসীদের জল জমতে না দিতে বললেন।', en: 'The doctor asked the villagers not to let water collect.', note: 'ask + ব্যক্তি + not to।' },
      ],
      rightWrong: [
        { wrong: 'A two-days camp was held.', right: 'A two-day camp was held.', why: 'বিশেষ্যের আগে সংখ্যা + একবচন: two-day, ten-rupee। (two days\' camp-ও চলে।)' },
        { wrong: 'The secretary said that the club will held the camp every year.', right: 'The secretary said that the club would hold the camp every year.', why: 'said-এর পরে would, আর would-এর পরে মূল ক্রিয়া hold।' },
        { wrong: 'According to the doctor, he said that dengue is spreading.', right: 'According to the doctor, dengue is spreading.', why: 'According to থাকলে said লাগে না।' },
      ],
      mistakes: [
        { title: 'প্রথম অনুচ্ছেদে ভূমিকা', body: '"Health is wealth" দিয়ে শুরু করা রচনার ধরন। প্রতিবেদন শুরু হয় খবর দিয়ে।' },
        { title: 'শব্দ বাড়াতে তথ্য বানানো', body: 'বিন্দুতে নেই এমন নাম বা সংখ্যা দিও না। বিন্দুটাকেই পুরো বাক্যে খুলে লেখো।' },
      ],
      realLife: 'ক্লাব, স্কুল বা পাড়ার অনুষ্ঠানের খবর লিখে রাখো। একটা সত্যি ঘটনা নিয়ে সপ্তাহে একটা ২০০ শব্দের প্রতিবেদন লিখলে পরীক্ষার হাত তৈরি হয়ে যায়।',
      revision: [
        'পাঁচ অনুচ্ছেদ: পুরো খবর, শুরু, মূল ঘটনা, আর একটা দিক, কারও কথা আর এরপর কী।',
        'প্রতিটা বিন্দুকে জিজ্ঞেস করো: কে, কী, তারপর?',
        'said that → could / would; According to-র সঙ্গে said নয়।',
        'সংখ্যা + শব্দ মিলে বিশেষ্যের আগে বসলে একবচন: a two-day camp, a ten-rupee note।',
      ],
      items: [
        q('mcq', 1, 'misc.report', { prompt: { bn: 'সংবাদপত্রের প্রতিবেদনের প্রথম অনুচ্ছেদে কী থাকবে?' }, options: ['What happened, where and when', 'A proverb about the subject', 'Your own opinion'], answer: 0, whyWrong: [null, 'এটা রচনার ধরন।', 'সংবাদে নিজের মত নয়।'] }, 'প্রথমেই পুরো খবর: কী, কোথায়, কবে।'),
        q('mcq', 1, 'misc.report', { prompt: { en: 'A ___ camp was held at the school.', bn: 'দু দিনের শিবির' }, options: ['two-day', 'two-days', 'two days'], answer: 0, whyWrong: [null, 'বিশেষ্যের আগে days নয়।', 'হাইফেন আর একবচন লাগে।'] }, 'বিশেষ্যের আগে সংখ্যা + একবচন, মাঝে হাইফেন: a two-day camp।'),
        q('mcq', 2, 'misc.report', { prompt: { en: 'The secretary said that the club ___ hold a camp every year.', bn: 'করবে' }, options: ['would', 'would to', 'can to'], answer: 0, whyWrong: [null, 'would-এর পরে to বসে না।', 'can-এর পরে to বসে না।'] }, 'said-এর ভেতরে will সাধারণত হয়ে যায় would, আর পরে মূল ক্রিয়া hold।'),
        q('mcq', 2, 'misc.report', { prompt: { bn: 'বিন্দু: "talk on dengue"। কোনটা সবচেয়ে ভালো বাক্য?' }, options: ['A doctor spoke about dengue and asked people to use mosquito nets.', 'Talk on dengue was.', 'Dengue killed forty people last week.'], answer: 0, whyWrong: [null, 'অসম্পূর্ণ বাক্য।', 'বিন্দুতে নেই এমন সংখ্যা বানানো।'] }, 'বিন্দুকে পুরো বাক্যে খুলে লেখা, কিন্তু সংখ্যা না বানিয়ে।'),
        q('mcq', 3, 'misc.report', { prompt: { bn: 'কোন বাক্যটা সংবাদপত্রের প্রতিবেদনে বেমানান?' }, options: ['I think the camp was simply wonderful.', 'The villagers thanked the doctors.', 'Medicines were given free of charge.'], answer: 0, whyWrong: [null, 'এটা ঘটনা, ঠিক আছে।', 'এটা ঘটনা, ঠিক আছে।'] }, 'সংবাদে I think দিয়ে নিজের মত লেখা চলে না।'),
        q('mcq', 3, 'misc.report', { prompt: { bn: 'কোন বাক্যটা ঠিক?' }, options: ['According to the officer, the road will open on Monday.', 'According to the officer, he said that the road will open on Monday.', 'According the officer, the road will open on Monday.'], answer: 0, whyWrong: [null, 'According to আর he said একই কথা দু-বার।', 'to বাদ পড়েছে।'] }, 'According to + ব্যক্তি, তারপর সোজা কথাটা।'),
        q('fill', 1, 'misc.report', { prompt: { en: 'Medicines were given free of ___.', bn: 'বিনামূল্যে' }, accept: ['charge', 'cost'] }, 'free of charge মানে বিনামূল্যে।'),
        q('fill', 2, 'misc.report', { prompt: { en: '___ to the organisers, more than 800 people came.', bn: 'উদ্যোক্তাদের মতে' }, accept: ['According'] }, 'কারও কথা জানাতে According to।'),
        q('error', 2, 'misc.report', { prompt: TAP, segments: ['The camp', 'has ended', 'yesterday.'], wrong: 1, fix: 'ended' }, 'yesterday-র মতো নির্দিষ্ট অতীত সময় থাকলে simple past।'),
        q('correct', 3, 'misc.report', { prompt: FIX('The secretary said that the club would held a camp every year.'), accept: ['The secretary said that the club would hold a camp every year.', 'The secretary said the club would hold a camp every year.', 'The secretary said that the club would hold a camp each year.', 'The secretary said that the club would organise a camp every year.'] }, 'would-এর পরে ক্রিয়ার মূল রূপ বসে: would hold, would held নয়।'),
        q('order', 2, 'misc.report', { prompt: { bn: 'প্রতিবেদনের বাক্যগুলো ঠিক ক্রমে সাজাও।' }, answer: ['Free Health Camp Draws 800 at Shibpur', 'A two-day free health camp ended at Shibpur High School yesterday.', 'The Block Medical Officer had opened it on the morning of 12 August.', 'The secretary said that the club would hold a similar camp every year.'] }, 'শিরোনাম, পুরো খবর, শুরুর কথা, শেষে কারও কথা।'),
        q('translate', 2, 'misc.report', { prompt: { bn: 'বারোজন ডাক্তার রোগীদের পরীক্ষা করলেন।' }, accept: ['Twelve doctors examined the patients.', 'Twelve doctors checked the patients.', 'The patients were examined by twelve doctors.', 'The patients were checked by twelve doctors.', '12 doctors examined the patients.'] }, 'রোগী পরীক্ষা করা: examine।'),
        q('translate', 3, 'misc.report', { prompt: { bn: 'গ্রামবাসীরা একজন স্থায়ী ডাক্তার নিয়োগ করতে প্রশাসনকে অনুরোধ করলেন।' }, accept: ['The villagers requested the administration to appoint a permanent doctor.', 'The villagers asked the administration to appoint a permanent doctor.', 'Villagers requested the administration to appoint a permanent doctor.', 'The villagers requested that the administration appoint a permanent doctor.', 'The villagers asked the authorities to appoint a permanent doctor.', 'The villagers requested the authorities to appoint a permanent doctor.', 'The villagers urged the administration to appoint a permanent doctor.', 'The villagers appealed to the administration to appoint a permanent doctor.', 'The administration was requested by the villagers to appoint a permanent doctor.'] }, 'request + যাকে অনুরোধ + to + ক্রিয়া।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Précis of a long passage', bn: 'লম্বা গদ্যাংশের précis' },
      minutes: 14,
      concepts: ['misc.precis'],
      learn: 'এই পেপারে গদ্যাংশ ১৩৫ থেকে ২৮০ শব্দের মতো হতে পারে, প্রায়ই দু-তিন অনুচ্ছেদ। নিয়ম L6-04-এর মতোই: **মূল লেখার প্রায় এক-তৃতীয়াংশ, এক অনুচ্ছেদে, নিজের ভাষায়, একটা শিরোনাম সহ।** নতুন কাজ হলো লম্বা লেখার জট খোলা। আজকের কৌশল: **প্রতি অনুচ্ছেদ থেকে একটা মূল বাক্য** বের করো, তারপর সেগুলো সংযোজক দিয়ে জুড়ে দাও।',
      why: 'লম্বা গদ্যাংশ দেখে অনেকে প্রথম অনুচ্ছেদ থেকেই অর্ধেক শব্দ খরচ করে ফেলেন, আর শেষ অনুচ্ছেদ বাদ যায়। অথচ লেখকের আসল পরামর্শ প্রায়ই শেষে থাকে। আগে অনুচ্ছেদ ধরে ভাগ করলে কোনো অংশ বাদ যায় না।',
      concept: `**গদ্যাংশ**

${PASSAGE}

**অনুচ্ছেদ ধরে মূল কথা**

| অনুচ্ছেদ | মূল কথা | বাদ যাবে |
|---|---|---|
| ১ | সময়ের অভাব নয়, মন বসানোর অভ্যাস হারিয়েছি | two or three hours, household duties |
| ২ | বই পড়তে চেষ্টা লাগে, আর তাতেই মনোযোগ, শব্দভান্ডার আর অন্যকে বোঝার ক্ষমতা বাড়ে | ভিডিওর সঙ্গে তুলনার খুঁটিনাটি |
| ৩ | অল্প দিয়ে শুরু করো, বড়রা উদাহরণ দেখান, তাহলে অভ্যাস আনন্দ হয়ে যায় | ten pages, train journey |

**নমুনা précis**

**Bringing Back the Habit of Reading**

We do not read, not because we lack time, but because we have lost the habit of concentrating for long. Unlike a video, a book demands effort, and this very effort sharpens attention, enriches vocabulary and widens our understanding of others. We need not give up our phones. It is enough to begin with a little reading every day, and parents who want their children to read should set an example. When reading becomes a habit, it turns into a pleasure.`,
      explain: `**পাঁচ ধাপ, ২৪ মিনিট:**
১) পুরোটা দু-বার পড়া (৫ মিনিট)। ২) প্রতি অনুচ্ছেদের পাশে এক লাইনে মূল কথা (৪)। ৩) নিজের ভাষায় জুড়ে লেখা (১০)। ৪) শব্দ গোনা, কাটছাঁট (৩)। ৫) শিরোনাম (২)।

**উদাহরণ গুটিয়ে অল্প কথায়:**
"work, travel and household duties" → daily duties। "Ten pages before going to bed, or a book carried in the bag" → a little reading every day।

**নিজের ভাষা মানে কী:**
adds to our store of words → **enriches vocabulary**। helps us to understand the lives of people who are different → **widens our understanding of others**। অর্থ এক, শব্দ নতুন, দৈর্ঘ্য অর্ধেক।

**জোড়া লাগানোর শব্দ:**
not because … but because, unlike, and, when। এগুলো দিয়ে দুটো ছোট বাক্য এক হয়, লেখাও মসৃণ হয়।

**মত নয়, উদ্ধৃতিও নয়:**
"The author is right" লিখবে না। লেখকের কথাটাই ছোট করে বলো।

**মনে রাখার উপায়:** "অনুচ্ছেদ পিছু এক লাইন, তারপর জোড়ো, তারপর গোনো।"

**পরীক্ষার ফাঁদ:** মূল গদ্যাংশ থেকে তিন-চারটে বাক্য হুবহু তুলে সাজিয়ে দেওয়া। দেখতে précis, কিন্তু নিজের ভাষা নেই বলে নম্বর কমে।`,
      rules: [
        { formula: 'Length ≈ one third of the passage; one paragraph; a title', note: '২১০ শব্দের গদ্যাংশ হলে প্রায় ৭০ শব্দ।' },
        { formula: 'One main idea from each paragraph → join with linkers', note: 'সংযোজক: but, because, while, when, therefore।' },
      ],
      examples: [
        ex('আমাদের সময়ের অভাব নেই, অভাব মনোযোগের।', 'We do not lack time; we lack attention.', 'lack ক্রিয়া, পরে of বসে না।'),
        ex('পড়া মনোযোগ বাড়ায় আর শব্দভান্ডার সমৃদ্ধ করে।', 'Reading sharpens attention and enriches vocabulary.', 'Reading একবচন, তাই sharpens।'),
        ex('ভিডিওর মতো নয়, বই পাঠকের কাছে চেষ্টা দাবি করে।', 'Unlike a video, a book demands effort from the reader.', 'demand + জিনিস + from।'),
        ex('বাবা-মায়ের উদাহরণ দেখানো উচিত।', 'Parents should set an example.', 'set an example: উদাহরণ হওয়া।'),
        ex('পড়া একবার অভ্যাস হয়ে গেলে আনন্দ হয়ে ওঠে।', 'Once reading becomes a habit, it turns into a pleasure.', 'once: একবার … হলেই।'),
        ex('আমাদের ফোন ছেড়ে দেওয়ার দরকার নেই।', 'We need not give up our phones.', 'need not + মূল ক্রিয়া, to নয়।'),
      ],
      translate: [
        { bn: 'আমাদের সময়ের অভাব নেই।', en: 'We do not lack time.', literal: 'We have no lack of times.', note: 'lack এখানে ক্রিয়া।' },
        { bn: 'বাবা-মায়ের উদাহরণ দেখানো উচিত।', en: 'Parents should set an example.', literal: 'Parents should show example.', note: 'উদাহরণ হওয়া: set an example।' },
        { bn: 'পড়া মনোযোগ বাড়ায়।', en: 'Reading sharpens attention.' },
        { bn: 'আমাদের ফোন ছেড়ে দেওয়ার দরকার নেই।', en: 'We need not give up our phones.', note: 'We do not need to give up our phones-ও ঠিক।' },
      ],
      rightWrong: [
        { wrong: 'We lack of time.', right: 'We lack time.', why: 'ক্রিয়া lack-এর পরে of নয়। (বিশেষ্য হলে: a lack of time।)' },
        { wrong: 'We need not to give up our phones.', right: 'We need not give up our phones.', why: 'need not-এর পরে to বসে না।' },
        { wrong: 'The writer has beautifully said that reading is good, and I agree.', right: 'Reading trains the mind.', why: 'précis-এ প্রশংসা বা নিজের মত নয়, শুধু কথাটা।' },
      ],
      mistakes: [
        { title: 'শেষ অনুচ্ছেদ বাদ', body: 'শব্দ ফুরিয়ে যায় বলে শেষের পরামর্শটাই বাদ পড়ে। আগে তিন অনুচ্ছেদের তিন লাইন লিখে নাও।' },
        { title: 'সংখ্যা আর উদাহরণ রেখে দেওয়া', body: '"two or three hours", "ten pages" চোখে লাগে, কিন্তু মূল কথা নয়।' },
      ],
      realLife: 'লম্বা খবর বা অফিসের চিঠি পড়ে অন্যকে দু লাইনে বোঝানোও précis। রোজ একটা খবর পড়ে তিন বাক্যে লেখার অভ্যাস করো।',
      revision: [
        'প্রতি অনুচ্ছেদ থেকে একটা মূল কথা।',
        'এক-তৃতীয়াংশ, এক অনুচ্ছেদ, নিজের ভাষা, শিরোনাম।',
        'উদাহরণ আর সংখ্যা গুটিয়ে সাধারণ শব্দে।',
        'lack time (of নয়), need not give up (to নয়)।',
      ],
      items: [
        q('mcq', 1, 'misc.precis', { prompt: { bn: 'গদ্যাংশ ২৪০ শব্দের। précis মোটামুটি কত শব্দের হবে?' }, options: ['About 80 words', 'About 160 words', 'About 20 words'], answer: 0, whyWrong: [null, 'দুই-তৃতীয়াংশ, অনেক লম্বা।', 'মূল কথাই ধরবে না।'] }, 'এক-তৃতীয়াংশ: ২৪০ ভাগ ৩ সমান ৮০।'),
        q('mcq', 1, 'misc.precis', { prompt: { bn: 'তিন অনুচ্ছেদের গদ্যাংশ। প্রথমে কী করবে?' }, options: ['Note one main idea from each paragraph', 'Copy the first paragraph', 'Write the title and stop'], answer: 0, whyWrong: [null, 'হুবহু তোলা précis নয়।', 'শুধু শিরোনামে নম্বর নেই।'] }, 'প্রতি অনুচ্ছেদ থেকে একটা মূল কথা নিলে কিছু বাদ যায় না।'),
        q('mcq', 2, 'misc.precis', { prompt: { bn: '"Rice, fish, vegetables, oil and pulses have all become costlier." précis-এ কীভাবে?' }, options: ['Food prices have risen.', 'Rice, fish, vegetables, oil and pulses are costly.', 'Fish is costly.'], answer: 0, whyWrong: [null, 'তালিকা ছোট হয়নি।', 'একটাই জিনিস ধরা হয়েছে।'] }, 'তালিকাকে এক সাধারণ শব্দে গুটিয়ে নাও: food।'),
        q('mcq', 2, 'misc.precis', { prompt: { bn: 'পড়ার অভ্যাস নিয়ে গদ্যাংশটার সবচেয়ে ভালো শিরোনাম কোনটা?' }, options: ['Bringing Back the Habit of Reading', 'Phones', 'Ten Pages Before Going to Bed'], answer: 0, whyWrong: [null, 'মূল কথা ফোন নয়, পড়া।', 'এটা একটা উদাহরণ মাত্র।'] }, 'শিরোনাম পুরো লেখার মূল ভাব ধরবে।'),
        q('mcq', 3, 'misc.precis', { prompt: { en: 'Which one joins the two ideas best: "We have time. We have lost our attention."?', bn: 'জোড়া লাগাও।' }, options: ['We have time, but we have lost our attention.', 'We have time we have lost our attention.', 'Because we have time, we have lost our attention.'], answer: 0, whyWrong: [null, 'দুটো বাক্য জোড়া লাগেনি।', 'because-এ অর্থ বদলে গেছে।'] }, 'but দিয়ে দুটো বিপরীত কথা এক বাক্যে আসে।'),
        q('mcq', 3, 'misc.precis', { prompt: { bn: 'কোন বাক্যটা précis-এ থাকা উচিত নয়?' }, options: ['I fully agree with the writer.', 'Reading trains the mind.', 'Parents should set an example.'], answer: 0, whyWrong: [null, 'এটা মূল কথা।', 'এটা লেখকের পরামর্শ।'] }, 'précis-এ নিজের মত নয়, শুধু লেখকের কথা।'),
        q('fill', 1, 'misc.precis', { prompt: { en: 'Parents should ___ an example for their children.', bn: 'উদাহরণ দেখানো' }, accept: ['set', 'be'] }, 'উদাহরণ হওয়া বোঝাতে set an example।'),
        q('fill', 2, 'misc.precis', { prompt: { en: '___ a video, a book demands effort from us.', bn: 'ভিডিওর মতো নয়' }, accept: ['Unlike'] }, 'unlike মানে "… -এর মতো নয়", তুলনায় বসে।'),
        q('error', 2, 'misc.precis', { prompt: TAP, segments: ['Many students', 'lack of', 'confidence.'], wrong: 1, fix: 'lack' }, 'ক্রিয়া lack-এর পরে সরাসরি object, of নয়।'),
        q('correct', 3, 'misc.precis', { prompt: FIX('We need not to give up our phones.'), accept: ['We need not give up our phones.', 'We do not need to give up our phones.', 'We need not give our phones up.', 'We do not have to give up our phones.'] }, 'need not-এর পরে মূল ক্রিয়া, to নয়; do not need-এর পরে কিন্তু to লাগে।'),
        q('order', 2, 'misc.precis', { prompt: { bn: 'লম্বা গদ্যাংশের précis-এর ধাপ সাজাও।' }, answer: ['Read the whole passage twice.', 'Write one main idea for each paragraph.', 'Join the ideas in your own words.', 'Count the words and cut the extra ones.'] }, 'পড়া, বাছা, জোড়া, শেষে গোনা।'),
        q('translate', 2, 'misc.precis', { prompt: { bn: 'পড়া আমাদের শব্দভান্ডার বাড়ায়।' }, accept: ['Reading enriches our vocabulary.', 'Reading increases our vocabulary.', 'Reading improves our vocabulary.', 'Reading expands our vocabulary.', 'Reading builds our vocabulary.', 'Reading adds to our vocabulary.', 'Reading enlarges our vocabulary.', 'Reading enhances our vocabulary.'] }, 'Reading এখানে কর্তা আর একবচন, তাই ক্রিয়ায় s।'),
        q('translate', 3, 'misc.precis', { prompt: { bn: 'পড়া একবার অভ্যাস হয়ে গেলে তা আনন্দ হয়ে ওঠে।' }, accept: ['Once reading becomes a habit, it turns into a pleasure.', 'Once reading becomes a habit, it becomes a pleasure.', 'When reading becomes a habit, it becomes a pleasure.', 'When reading becomes a habit, it turns into a pleasure.', 'Once reading has become a habit, it becomes a pleasure.', 'Reading becomes a pleasure once it becomes a habit.', 'Reading turns into a pleasure once it becomes a habit.', 'Once reading becomes a habit, it turns into pleasure.', 'Once reading has become a habit, it turns into a pleasure.', 'Once reading becomes a habit, it becomes a joy.', 'Once reading becomes a habit, it becomes enjoyable.', 'When reading becomes a habit, it becomes enjoyable.'] }, '"একবার … হয়ে গেলে" অর্থে once-এর পরে simple present বা present perfect, will নয়।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Two translation passages', bn: 'দুটো অনুবাদ: ঘটনা আর ভাবনা' },
      minutes: 14,
      concepts: ['misc.translate'],
      learn: 'আগের পেপারে অনুবাদ ছিল দুটো, ২০ নম্বর করে। অনুশীলনের জন্য দু রকম লেখা ধরে এগোও: **ক) ঘটনা বা মানুষের কথা** (কে কী করল), আর **খ) ভাবনার কথা** (সততা, শিক্ষা, পরিবেশ)। প্রথমটায় আসল পরীক্ষা **কালের**, দ্বিতীয়টায় **লম্বা বাংলা বাক্য ভাঙার**। আজ শিখবে যে, যিনি, যদি, যতই দিয়ে গড়া বাক্যকে স্বাভাবিক ইংরেজিতে আনা।',
      why: 'মোট ৪০ নম্বর। উচ্চ মাধ্যমিক স্তরের বাংলায় এক বাক্যে দু-তিনটে কথা জোড়া থাকে। বাংলার ক্রমেই ইংরেজি লিখতে গেলে বাক্য ভেঙে পড়ে। আগে মূল কর্তা-ক্রিয়া বের করতে জানলে সবচেয়ে লম্বা বাক্যও সহজ হয়ে যায়।',
      concept: `**জোড়া বাক্যের বাংলা → ইংরেজি**

| বাংলা | ইংরেজি | উদাহরণ |
|---|---|---|
| যে / যিনি … সে / তিনি | who (একটাই কর্তা, he আবার নয়) | A man who works hard succeeds. |
| যা … তা | what | What he said was true. |
| যদি … তবে | If …, (then লাগে না) | If we are honest, people trust us. |
| যদিও … তবু | Although …, (but নয়) | Although he is poor, he is happy. |
| যত … তত | The + তুলনার রূপ (-er বা more) …, the + তুলনার রূপ … | The more we read, the more we learn. |
| শুধু … নয়, … ও | not only … but also | He is not only honest but also brave. |

**নমুনা ক (মানুষের কথা)**
| বাংলা | ইংরেজি |
|---|---|
| রহিম চাচা তিরিশ বছর ধরে আমাদের স্কুলের সামনে ফুচকা বিক্রি করছেন। তিনি প্রত্যেক ছাত্রের নাম জানেন। গত মাসে তাঁর অসুখ হয়েছিল। খবর পেয়ে প্রাক্তন ছাত্ররা টাকা তুলে তাঁর চিকিৎসা করাল। | Rahim Chacha has been selling fuchka in front of our school for thirty years. He knows every student by name. Last month he fell ill. When his former students heard the news, they raised money and got him treated. |

**নমুনা খ (ভাবনার কথা)**
| বাংলা | ইংরেজি |
|---|---|
| যে মানুষ নিজের ভুল স্বীকার করে, সে ছোট হয় না। বরং লোকে তাকে আরও বিশ্বাস করে। আমরা ভুল যত লুকোই, ভুল তত বাড়ে। | A man who admits his mistakes does not become small. On the contrary, people trust him all the more. The more we hide our mistakes, the more they grow. |`,
      explain: `**তিন ধাপে লম্বা বাক্য:**
১) মূল কথাটা কী? "মানুষ ছোট হয় না" → A man does not become small. ২) কোন মানুষ? যে ভুল স্বীকার করে → **who admits his mistakes**। ৩) জায়গামতো বসাও, মানুষের ঠিক পরে: A man **who admits his mistakes** does not become small.

**"সে" আবার লিখবে না:**
বাংলায় "যে … **সে**"। ইংরেজিতে who একবার এলে he আর নয়: "A man who admits his mistakes **he** does not…" ভুল।

**যদিও আর তবু:**
Although থাকলে but নয়। But থাকলে although নয়। একটাই।

**"ধরে … করছেন":**
has been selling … **for** thirty years। is selling নয়।

**"করাল" (অন্যকে দিয়ে):**
তাঁর চিকিৎসা করাল → **got him treated**। চুল কাটালাম → I had my hair cut।

**শব্দ না জানলে:**
থেমে যেও না। সহজ শব্দে অর্থটা বলো। "স্বীকার করে" মনে না এলে "says that he was wrong" লিখলেও অর্থ যায়।

**মনে রাখার উপায়:** "আগে মূল কর্তা-ক্রিয়া, তারপর who / if / although দিয়ে বাকিটা।"

**পরীক্ষার ফাঁদ:** "The more we read, we learn more"। দু দিকেই **the + তুলনা** লাগে: The more we read, **the more** we learn।`,
      rules: [
        { formula: 'person + who + verb …, main verb (no extra he / she)', note: 'যে … সে।' },
        { formula: 'Although A, B  /  A, but B (never both)', note: 'যদিও … তবু।' },
        { formula: 'The + comparative …, the + comparative …', note: 'যত … তত।' },
      ],
      examples: [
        ex('যে মানুষ নিজের ভুল স্বীকার করে, লোকে তাকে বিশ্বাস করে।', 'People trust a man who admits his mistakes.', 'who ঠিক man-এর পরে।'),
        ex('যদিও সে গরিব, তবু সে সৎ।', 'Although he is poor, he is honest.', 'তবু-র জন্য but নয়।'),
        ex('আমরা যত পড়ি, তত শিখি।', 'The more we read, the more we learn.', 'দু দিকেই the more।'),
        ex('তিনি যা বললেন তা সত্যি।', 'What he said was true.', 'যা … তা মিলে what।'),
        ex('সে শুধু সৎ নয়, সাহসীও।', 'He is not only honest but also brave.', 'দু দিকেই বিশেষণ।'),
        ex('তিনি তিরিশ বছর ধরে এখানে ফুচকা বিক্রি করছেন।', 'He has been selling fuchka here for thirty years.', 'ধরে: for + has been।'),
      ],
      translate: [
        { bn: 'যদিও সে গরিব, তবু সে সৎ।', en: 'Although he is poor, he is honest.', literal: 'Although he is poor, but he is honest.', note: 'but বাদ।' },
        { bn: 'আমরা যত পড়ি, তত শিখি।', en: 'The more we read, the more we learn.', literal: 'As much we read, so much we learn.' },
        { bn: 'তিনি যা বললেন তা সত্যি।', en: 'What he said was true.', literal: 'What he said that was true.', note: 'that বাদ।' },
        { bn: 'যে পরিশ্রম করে সে সফল হয়।', en: 'He who works hard succeeds.', note: 'A person who works hard succeeds, One who works hard succeeds-ও ঠিক।' },
      ],
      rightWrong: [
        { wrong: 'The man who came yesterday he is my uncle.', right: 'The man who came yesterday is my uncle.', why: 'কর্তা the man একবারই; he বাড়তি।' },
        { wrong: 'Although it was raining, but we went out.', right: 'Although it was raining, we went out.', why: 'although আর but একসঙ্গে নয়।' },
        { wrong: 'The more we read, we learn more.', right: 'The more we read, the more we learn.', why: 'দু দিকেই the + তুলনা।' },
      ],
      mistakes: [
        { title: 'দাঁড়ি ধরে ধরে হুবহু', body: 'বাংলার একটা লম্বা বাক্যকে ইংরেজিতে দুটো বাক্যে ভাঙা চলে। অর্থ পুরো থাকলেই হলো।' },
        { title: 'না-জানা শব্দে আটকে যাওয়া', body: 'বাংলা শব্দ ইংরেজি হরফে লিখে রেখো না। সহজ শব্দে অর্থটা বলো। (ফুচকার মতো যার ইংরেজি নাম নেই, সেটা অবশ্য fuchka লেখাই চলে।)' },
      ],
      realLife: 'বাংলা খবরের কাগজের সম্পাদকীয় থেকে রোজ তিনটে বাক্য অনুবাদ করো। ভাবনার অনুচ্ছেদের জন্য এর চেয়ে ভালো অভ্যাস নেই।',
      revision: [
        'আগে মূল কর্তা-ক্রিয়া, তারপর বাকিটা।',
        'যে … সে → who, he আবার নয়।',
        'Although আর but একসঙ্গে নয়।',
        'যত … তত: The more …, the more …।',
      ],
      items: [
        q('mcq', 1, 'misc.translate', { prompt: { bn: 'যদিও সে গরিব, তবু সে সৎ।' }, options: ['Although he is poor, he is honest.', 'Although he is poor, but he is honest.', 'Because he is poor, he is honest.'], answer: 0, whyWrong: [null, 'although আর but একসঙ্গে নয়।', 'because মানে কারণ।'] }, 'although থাকলে "তবু"-র জন্য আলাদা শব্দ লাগে না।'),
        q('mcq', 1, 'misc.translate', { prompt: { bn: 'তিনি যা বললেন তা সত্যি।' }, options: ['What he said was true.', 'What he said that was true.', 'Which he said was true.'], answer: 0, whyWrong: [null, 'that বাড়তি।', 'যা … তা বোঝাতে which নয়।'] }, 'যা … তা মিলিয়ে একটাই শব্দ: what।'),
        q('mcq', 2, 'misc.translate', { prompt: { bn: 'আমরা যত পড়ি, তত শিখি।' }, options: ['The more we read, the more we learn.', 'More we read, more we learn.', 'The more we read, we learn more.'], answer: 0, whyWrong: [null, 'দু জায়গাতেই the বাদ।', 'দ্বিতীয় ভাগে the more সামনে আসেনি।'] }, 'যত … তত হলে দু দিকেই the + তুলনা।'),
        q('mcq', 2, 'misc.translate', { prompt: { bn: 'যে লোকটা কাল এসেছিল সে আমার কাকা।' }, options: ['The man who came yesterday is my uncle.', 'The man who came yesterday he is my uncle.', 'The man came yesterday is my uncle.'], answer: 0, whyWrong: [null, 'he বাড়তি।', 'who বাদ পড়েছে।'] }, 'কর্তা the man একবারই, he আবার নয়।'),
        q('mcq', 3, 'misc.translate', { prompt: { bn: 'প্রাক্তন ছাত্ররা তাঁর চিকিৎসা করাল। (ডাক্তার দিয়ে)' }, options: ['The former students got him treated.', 'The former students treated him.', 'The former students were treated.'], answer: 0, whyWrong: [null, 'মানে ছাত্ররাই ডাক্তার।', 'মানে ছাত্রদেরই চিকিৎসা হলো।'] }, 'অন্যকে দিয়ে করানো: get + ব্যক্তি + V3।'),
        q('mcq', 3, 'misc.translate', { prompt: { bn: 'অনুবাদে একটা শব্দ মনে আসছে না। কী করবে?' }, options: ['Express the meaning in simple words', 'Write the Bengali word in English letters', 'Leave the whole sentence out'], answer: 0, whyWrong: [null, 'পরীক্ষক এটাকে অনুবাদ ধরবেন না।', 'পুরো বাক্যের নম্বর যাবে।'] }, 'সহজ শব্দে অর্থটা বললেও বাক্যটা অনুবাদ হয়।'),
        q('fill', 1, 'misc.translate', { prompt: { en: 'He has been teaching here ___ twenty years.', bn: 'কুড়ি বছর ধরে' }, accept: ['for'] }, 'সময়ের পরিমাণ হলে for, শুরুর সময় হলে since।'),
        q('fill', 2, 'misc.translate', { prompt: { en: 'He is not only honest but ___ brave.', bn: 'শুধু সৎ নয়, সাহসীও' }, accept: ['also'] }, 'not only … but also একসঙ্গে বসে।'),
        q('error', 2, 'misc.translate', { prompt: TAP, segments: ['Although it was raining,', 'but we', 'went to school.'], wrong: 1, fix: 'we' }, 'although আর but একসঙ্গে বসে না।'),
        q('correct', 3, 'misc.translate', { prompt: FIX('The more we hide our mistakes, they grow more.'), accept: ['The more we hide our mistakes, the more they grow.', 'The more we hide our mistakes, the more our mistakes grow.', 'The more we hide our mistakes, the bigger they grow.', 'The more we hide our mistakes, the more they increase.'] }, 'দ্বিতীয় ভাগেও the more সামনে বসে।'),
        q('order', 2, 'misc.translate', { prompt: { bn: 'যে মানুষ নিজের ভুল স্বীকার করে, লোকে তাকে বিশ্বাস করে।' }, answer: ['People', 'trust', 'a man', 'who admits', 'his mistakes'] }, 'who ঠিক সেই মানুষের পরে বসে যার কথা বলা হচ্ছে।'),
        q('translate', 2, 'misc.translate', { prompt: { bn: 'যদিও বৃষ্টি হচ্ছিল, তবু আমরা স্কুলে গেলাম।' }, accept: ['Although it was raining, we went to school.', 'Though it was raining, we went to school.', 'Even though it was raining, we went to school.', 'We went to school although it was raining.', 'We went to school though it was raining.', 'We went to school even though it was raining.', 'It was raining, but we went to school.', 'It was raining, yet we went to school.', 'Although it was raining, we still went to school.', 'In spite of the rain, we went to school.', 'Despite the rain, we went to school.', 'We went to school despite the rain.', 'We went to school in spite of the rain.', 'Though it was raining, we still went to school.'] }, 'although বা but, যে কোনো একটা।'),
        q('translate', 3, 'misc.translate', { prompt: { bn: 'যে পরিশ্রম করে সে সফল হয়।' }, accept: ['He who works hard succeeds.', 'One who works hard succeeds.', 'A person who works hard succeeds.', 'A man who works hard succeeds.', 'Those who work hard succeed.', 'People who work hard succeed.', 'Whoever works hard succeeds.', 'Anyone who works hard succeeds.', 'The person who works hard succeeds.', 'He who works hard becomes successful.', 'One who works hard becomes successful.', 'A person who works hard becomes successful.', 'Those who work hard become successful.', 'He who works hard will succeed.', 'Those who work hard will succeed.', 'A person who works hard will succeed.', 'Whoever works hard will succeed.', 'Anyone who works hard will succeed.', 'One who works hard will succeed.', 'He who works hard is successful.', 'Those who work hard are successful.'] }, 'who-এর পরে works, আর মূল ক্রিয়া succeeds; মাঝে he আবার নয়।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Thirty marks of grammar and usage', bn: '৩০ নম্বরের ব্যাকরণ আর শব্দ ব্যবহার' },
      minutes: 13,
      concepts: ['misc.usage'],
      learn: 'শেষ ৩০ নম্বরও **লিখে** দিতে হয়, MCQ নয়। আগের পেপারে এমন কাজ ছিল: শূন্যস্থানে ঠিক প্রিপোজিশন বা ক্রিয়ার রূপ, ভুল বাক্য ঠিক করে লেখা, বাক্যাংশ (idiom, phrase) দিয়ে নিজের বাক্য, আর **প্রায় একরকম দুটো শব্দ দিয়ে আলাদা আলাদা বাক্য**, যাতে তফাতটা বোঝা যায়। আজ প্রতিটা কাজের একটা করে নিরাপদ কৌশল শিখবে।',
      why: 'এখানে উত্তর ছোট, তাই দ্রুত নম্বর ওঠে: ১৭ মিনিটে ৩০। কিন্তু বাক্য বানাতে দিলে অনেকে শুধু শব্দের মানে লেখেন, বা এমন বাক্য লেখেন যাতে মানেটা বোঝা যায় না। "He is an honest man" ঠিক বাক্য, কিন্তু honest মানে কী তা এই বাক্য থেকে বোঝা যায় না।',
      concept: `**চার কাজের কৌশল**

| কাজ | কৌশল |
|---|---|
| শূন্যস্থান | আগে-পরের শব্দ দেখো: angry **with** a person, afraid **of**, married **to** |
| সংশোধন | একটা বাক্যে সাধারণত একটাই ভুল। আগে ক্রিয়া, তারপর প্রিপোজিশন, আর্টিকেল |
| বাক্যাংশ দিয়ে বাক্য | এমন ঘটনা লেখো যাতে অর্থ নিজেই ধরা পড়ে |
| শব্দ-জোড়া | দুটো আলাদা বাক্য, প্রতিটায় অর্থ স্পষ্ট |

**শব্দ-জোড়া**

| শব্দ | অর্থ | বাক্য |
|---|---|---|
| principal | প্রধান শিক্ষক | The **principal** gave the prizes. |
| principle | নীতি | He never gives up his **principles**. |
| stationary | স্থির | The truck was **stationary**; it had not moved since morning. |
| stationery | কাগজ-কলম | This shop sells **stationery**. |
| assent | সম্মতি | The President gave his **assent** to the bill. |
| ascent | উপরে ওঠা | The **ascent** of the hill took three hours. |
| eminent | বিখ্যাত | He is an **eminent** scientist, known all over the world. |
| imminent | আসন্ন | Dark clouds showed that a storm was **imminent**. |`,
      explain: `**অর্থ ধরা পড়ে এমন বাক্য:**
"He is a stationary man" থেকে মানে বোঝা যায় না। "The truck was **stationary**; it had not moved since morning" পড়লেই বোঝা যায় ট্রাকটা দাঁড়িয়ে ছিল। লেখার পরে নিজেকে জিজ্ঞেস করো: শব্দটা ঢেকে দিলে কি বাক্য থেকে আন্দাজ করা যায়?

**বাক্যাংশের কাল আর কর্তা বদলাও:**
প্রশ্নে "turn a deaf ear" থাকলে বাক্যে কর্তা আর কাল অনুযায়ী বদলাবে: "The manager **turned** a deaf ear **to** our request."। মূল শব্দগুলো কিন্তু বদলাবে না: "deaf ears" নয়, a deaf ear।

**সংশোধনে পুরো বাক্য লেখো:**
শুধু ভুল শব্দটা নয়, ঠিক করা পুরো বাক্য লেখো। আর যে অংশ ঠিক আছে তা বদলিও না। বেশি বদলালে নতুন ভুল ঢোকে।

**প্রিপোজিশন শব্দের সঙ্গে শেখো:**
good **at**, fond **of**, different **from**, congratulate … **on**, accused **of**, prevent … **from**। একা "at" মুখস্থ করে লাভ নেই, "good at" মুখস্থ করো।

**মনে রাখার উপায়:** "principal আমার **pal** (বন্ধু), তাই মানুষ; stationery-তে **e**, envelope-এও **e**।"

**পরীক্ষার ফাঁদ:** শব্দ-জোড়ায় একটা বাক্যে দুটো শব্দ ঢুকিয়ে দেওয়া। আলাদা দুটো বাক্যেই তফাত পরিষ্কার হয়।`,
      rules: [
        { formula: 'A good sentence shows the meaning of the word', note: 'শব্দটা ঢাকলে যেন আন্দাজ করা যায়।' },
        { formula: 'Correction: rewrite the whole sentence, change only the mistake', note: 'ঠিক অংশে হাত দিও না।' },
      ],
      examples: [
        ex('বাসটা একটা দাঁড়ানো ট্রাকে ধাক্কা মারল।', 'The bus hit a stationary truck.', 'stationary: স্থির।'),
        ex('সে কখনও তার নীতি ছাড়ে না।', 'He never gives up his principles.', 'principle: নীতি।'),
        ex('কালো মেঘ দেখে বোঝা গেল ঝড় আসন্ন।', 'Dark clouds showed that a storm was imminent.', 'imminent: এখনই আসছে।'),
        ex('ম্যানেজার আমাদের অনুরোধে কান দিলেন না।', 'The manager turned a deaf ear to our request.', 'turn a deaf ear to: কান না দেওয়া।'),
        ex('লোকটার বিরুদ্ধে চুরির অভিযোগ উঠল।', 'The man was accused of theft.', 'কীসের অভিযোগ তার আগে of: accused of।'),
        ex('পুলিশ তাকে দেশ ছাড়তে বাধা দিল।', 'The police prevented him from leaving the country.', 'prevent + ব্যক্তি + from + -ing।'),
      ],
      translate: [
        { bn: 'সে অঙ্কে ভালো।', en: 'He is good at Mathematics.', note: 'দক্ষ বোঝাতে good at-ই সবচেয়ে প্রচলিত।' },
        { bn: 'তার মতামত আমার থেকে আলাদা।', en: 'His opinion is different from mine.', literal: 'His opinion is different than me.', note: 'from-এর পরে mine, me নয়।' },
        { bn: 'আমরা তাকে তার সাফল্যে অভিনন্দন জানালাম।', en: 'We congratulated him on his success.', literal: 'We congratulated him for his success.', note: 'কীসের জন্য অভিনন্দন: on।' },
        { bn: 'লোকটার বিরুদ্ধে চুরির অভিযোগ উঠল।', en: 'The man was accused of theft.' },
      ],
      rightWrong: [
        { wrong: 'The principle of our school is very kind.', right: 'The principal of our school is very kind.', why: 'মানুষ বোঝাতে principal; principle মানে নীতি।' },
        { wrong: 'He was accused for theft.', right: 'He was accused of theft.', why: 'accused-এর পরে of।' },
        { wrong: 'The rain prevented us to go out.', right: 'The rain prevented us from going out.', why: 'prevent + ব্যক্তি + from + -ing।' },
      ],
      mistakes: [
        { title: 'বাক্যের বদলে মানে লেখা', body: '"Make a sentence" বললে শুধু মানে লিখলে হবে না, পুরো বাক্য চাই।' },
        { title: 'বানানে শব্দ বদলে যাওয়া', body: 'stationary আর stationery-তে একটা হরফের তফাত। বাক্য লেখার পরে বানানটা আর একবার দেখো।' },
      ],
      realLife: 'নতুন শব্দ শিখলে শুধু মানে নয়, নিজের জীবনের একটা ঘটনা দিয়ে বাক্যও লেখো। তাহলে শব্দটা মনে থাকে আর পরীক্ষাতেও কাজে লাগে।',
      revision: [
        'বাক্য এমন হবে যাতে শব্দের মানে ধরা পড়ে।',
        'সংশোধনে পুরো বাক্য লেখো, শুধু ভুলটা বদলাও।',
        'শব্দের সঙ্গে শেখো: good at, different from, accused of, congratulate on, prevent from।',
        'principal মানুষ, principle নীতি; stationary স্থির, stationery কাগজ-কলম।',
      ],
      items: [
        q('mcq', 1, 'misc.usage', { prompt: { en: 'The ___ of our college gave the prizes.', bn: 'অধ্যক্ষ' }, options: ['principal', 'principle', 'principles'], answer: 0, whyWrong: [null, 'principle মানে নীতি।', 'মানে নীতিগুলো।'] }, 'মানুষ বোঝাতে principal, শেষে pal।'),
        q('mcq', 1, 'misc.usage', { prompt: { en: 'I bought pens and paper from a ___ shop.', bn: 'কাগজ-কলমের দোকান' }, options: ['stationery', 'stationary', 'station'], answer: 0, whyWrong: [null, 'মানে স্থির।', 'মানে স্টেশন।'] }, 'কাগজ-কলম হলো stationery, মাঝে e।'),
        q('mcq', 2, 'misc.usage', { prompt: { bn: 'কোন বাক্যে "imminent"-এর মানে সবচেয়ে ভালো ধরা পড়ে?' }, options: ['The sky turned black and a storm was imminent.', 'It is imminent.', 'He is an imminent writer.'], answer: 0, whyWrong: [null, 'মানে বোঝার উপায় নেই।', 'এখানে eminent হবে।'] }, 'কালো আকাশের কথা থাকায় বোঝা যায় ঝড় এখনই আসছে।'),
        q('mcq', 2, 'misc.usage', { prompt: { en: 'The rain prevented us ___ out.', bn: 'বেরোতে' }, options: ['from going', 'to go', 'for going'], answer: 0, whyWrong: [null, 'prevent-এর পরে to বসে না।', 'for নয়, from।'] }, 'prevent + ব্যক্তি + from + -ing।'),
        q('mcq', 3, 'misc.usage', { prompt: { en: 'The President gave his ___ to the bill.', bn: 'সম্মতি' }, options: ['assent', 'ascent', 'accent'], answer: 0, whyWrong: [null, 'মানে উপরে ওঠা।', 'মানে উচ্চারণের টান।'] }, 'সম্মতি হলো assent; ascent মানে আরোহণ।'),
        q('mcq', 3, 'misc.usage', { prompt: { bn: '"turn a deaf ear" ঠিকভাবে ব্যবহার হয়েছে কোন বাক্যে?' }, options: ['He turned a deaf ear to my advice and failed.', 'He turned deaf ears my advice.', 'He has a deaf ear because of an accident.'], answer: 0, whyWrong: [null, 'শব্দ বদলেছে, to-ও নেই।', 'এটা আসল কানের কথা, বাক্যাংশ নয়।'] }, 'turn a deaf ear to মানে কথায় কান না দেওয়া।'),
        q('fill', 1, 'misc.usage', { prompt: { en: 'She is good ___ drawing.', bn: 'আঁকায় ভালো' }, accept: ['at'] }, 'কোনো কাজে দক্ষ বোঝাতে good at।'),
        q('fill', 2, 'misc.usage', { prompt: { en: 'The clerk was accused ___ taking a bribe.', bn: 'ঘুষ নেওয়ার অভিযোগ' }, accept: ['of'] }, 'কীসের অভিযোগ তা বোঝাতে accused-এর পরে of।'),
        q('error', 2, 'misc.usage', { prompt: TAP, segments: ['We congratulated him', 'for', 'his success.'], wrong: 1, fix: 'on' }, 'কাউকে কোনো কিছুর জন্য অভিনন্দন: congratulate-এর পরে ব্যক্তি, তারপর on।'),
        q('correct', 2, 'misc.usage', { prompt: FIX('He was accused for theft.'), accept: ['He was accused of theft.', 'He was accused of stealing.', 'He was accused of a theft.', 'He was accused of the theft.', 'He was charged with theft.'] }, 'accused of; অভিযোগের জিনিসটা of-এর পরে বসে।'),
        q('correct', 3, 'misc.usage', { prompt: FIX('The noise prevented me to sleep.'), accept: ['The noise prevented me from sleeping.', 'The noise prevented me sleeping.', 'The noise prevented my sleeping.', 'The noise kept me from sleeping.', 'The noise did not let me sleep.', 'The noise stopped me from sleeping.'] }, 'prevent-এর পরে to নয়, from + -ing।'),
        q('order', 2, 'misc.usage', { prompt: { bn: 'ম্যানেজার আমাদের অনুরোধে কান দিলেন না।' }, answer: ['The manager', 'turned', 'a deaf ear', 'to', 'our request'] }, 'turn a deaf ear to + যে কথায় কান দেওয়া হয়নি।'),
        q('translate', 3, 'misc.usage', { prompt: { bn: 'বাসটা একটা দাঁড়ানো ট্রাকে ধাক্কা মারল।' }, accept: ['The bus hit a stationary truck.', 'The bus hit a parked truck.', 'The bus hit a standing truck.', 'The bus struck a stationary truck.', 'The bus crashed into a stationary truck.', 'The bus rammed into a stationary truck.', 'The bus collided with a stationary truck.', 'The bus ran into a stationary truck.', 'The bus dashed against a stationary truck.', 'The bus crashed into a parked truck.', 'The bus collided with a parked truck.', 'The bus ran into a parked truck.', 'The bus hit a stationary lorry.', 'The bus rammed a stationary truck.', 'A stationary truck was hit by the bus.'] }, 'hit-এর অতীত রূপও hit; দাঁড়ানো মানে stationary।'),
        q('translate', 2, 'misc.usage', { prompt: { bn: 'তার মতামত আমার থেকে আলাদা।' }, accept: ['His opinion is different from mine.', 'Her opinion is different from mine.', 'His opinion differs from mine.', 'Her opinion differs from mine.', 'His view is different from mine.', 'Her view is different from mine.', 'His views are different from mine.', 'Her views are different from mine.', 'His opinions are different from mine.', 'Her opinions are different from mine.', 'His opinion is different from my opinion.', 'His opinion is not the same as mine.', 'His view differs from mine.', 'His views differ from mine.', 'His opinion differs from my opinion.'] }, 'different from; মতের সঙ্গে মতের তুলনা, তাই me নয়, mine।'),
      ],
    }),
  ],
};
