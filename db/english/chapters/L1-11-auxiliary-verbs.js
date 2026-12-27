'use strict';

/**
 * L1-11 Auxiliary Verbs. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: be as main verb vs auxiliary (+ be to, being), do for questions / negatives / emphasis / substitute,
 * have (perfect, possession, have got, have to), short answers and so / neither, contractions (it's / its,
 * won't, aren't I). Forms of be / have / do → L0-11; modals → L1-12; question tags → L4.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L1-11-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L1-11',
  level: 1,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'L0-11-এ be, have, do-এর রূপ শিখেছ। এবার গভীরে: be কখন মূল ক্রিয়া আর কখন সাহায্যকারী, do দিয়ে জোর দেওয়া, have got আর have to, "Yes, I do" ধরনের ছোট উত্তর, so do I / neither do I, আর it\'s / its-এর মতো সংক্ষিপ্ত রূপের ফাঁদ।',
    en: 'Be as main and auxiliary, do for emphasis and substitution, uses of have, short answers, contractions.',
  },
  prerequisites: ['L1-10'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Be: main verb and auxiliary', bn: 'Be — মূল ক্রিয়া ও সাহায্যকারী' },
      minutes: 12,
      concepts: ['aux.be_main_aux'],
      learn: '**be** (am / is / are / was / were) দুই কাজ করে: **মূল ক্রিয়া** — পরে বিশেষ্য, বিশেষণ বা স্থান (She **is** a nurse); **সাহায্যকারী** — পরে আরেকটা ক্রিয়া, -ing বা V3 রূপে (She **is** working / The work **is** done)। সঙ্গে দুটো বিশেষ ব্যবহার: **be + to** (পরিকল্পনা / নির্দেশ) আর **being** (এখন সাময়িকভাবে এমন আচরণ)।',
      why: 'খবরের শিরোনাম আর নোটিসে **"The PM is to visit Kolkata"**, **"You are to report at 10 a.m."** খুব আসে — মানে না জানলে ভুল বোঝা হয়। **"He is being rude"** আর **"He is rude"**-এর তফাত পরীক্ষায় আর কথায় দুই জায়গাতেই লাগে।',
      concept: `বাংলায় "সে নার্স" — কোনো ক্রিয়া নেই। ইংরেজিতে **is** লাগে — এখানে is-ই **মূল ক্রিয়া**: She **is** a nurse।

"সে কাজ করছে" — বাংলায় "করছে" একটা শব্দ। ইংরেজিতে দুটো: **is** (সাহায্যকারী) + **working** (মূল ক্রিয়া)।

সহজ পরীক্ষা: be-র পরে কি আরেকটা ক্রিয়া (-ing / V3) আছে? থাকলে be সাহায্যকারী; না থাকলে be নিজেই মূল ক্রিয়া।`,
      explain: `**দুই কাজ:**

| কাজ | পরে কী আসে | উদাহরণ |
|---|---|---|
| মূল ক্রিয়া | বিশেষ্য / বিশেষণ / স্থান | She **is** a nurse. They **were** happy. He **is** at home. |
| সাহায্যকারী (continuous) | ক্রিয়া + ing | She **is** working. We **were** sleeping. |
| সাহায্যকারী (passive) | V3 | The bridge **was** built in 1943. |

**be + to + মূল রূপ = পরিকল্পনা / নির্দেশ / সূচি:**
- The Prime Minister **is to visit** Kolkata tomorrow. (সফরের কথা আছে)
- You **are to report** at 10 a.m. (তোমাকে রিপোর্ট করতে হবে — নির্দেশ)
- The exam **was to be held** in May, but it was postponed. (হওয়ার কথা ছিল)

**being = এখন, সাময়িকভাবে এমন আচরণ করছে:**
- He **is rude**. (স্বভাবই অভদ্র)
- He **is being rude** today. (আজ অভদ্র আচরণ করছে — সাধারণত তা নয়)
- Don't **be** silly! / Stop **being** silly!

**be-র আদেশ রূপ:** **Be** quiet. **Be** careful. **Don't be** late. (✗ Don't late)

**কৌশল:** be-র পরের শব্দ দেখো — -ing হলে continuous, V3 হলে passive, to + ক্রিয়া হলে পরিকল্পনা / নির্দেশ, অন্য কিছু হলে be নিজেই মূল ক্রিয়া।

**অনুবাদের সময়:** "দেরি কোরো না" — Don't **be** late (be ছাড়া ভুল); "মুখ্যমন্ত্রী কাল আসবেন (কর্মসূচি অনুযায়ী)" — The Chief Minister **is to come** tomorrow; "আজ সে খুব বোকামি করছে" — He **is being** very silly today।`,
      rules: [
        { formula: 'be + noun / adjective / place = main verb · be + V-ing / V3 = auxiliary', note: 'be-র পরে ক্রিয়া না থাকলে be মূল ক্রিয়া; -ing বা V3 থাকলে সাহায্যকারী।' },
        { formula: 'be + to + verb = plan / order · be + being + adjective = behaving now', note: 'be to মানে পরিকল্পনা বা নির্দেশ; being মানে এখন এমন আচরণ।' },
      ],
      examples: [
        ex('সে একজন নার্স।', 'She is a nurse.', 'is — মূল ক্রিয়া।'),
        ex('সে হাসপাতালে কাজ করছে।', 'She is working in a hospital.', 'is — সাহায্যকারী, working মূল।'),
        ex('সেতুটা ১৯৪৩ সালে তৈরি হয়েছিল।', 'The bridge was built in 1943.', 'was + V3 — passive — নিয়মটা মনে রাখো।'),
        ex('প্রধানমন্ত্রী কাল কলকাতা সফরে আসবেন।', 'The Prime Minister is to visit Kolkata tomorrow.', 'be to — কর্মসূচি।'),
        ex('তোমাকে সকাল দশটায় রিপোর্ট করতে হবে।', 'You are to report at 10 a.m.', 'be to — নির্দেশ।'),
        ex('আজ সে অভদ্র আচরণ করছে।', 'He is being rude today.', 'being — সাময়িক আচরণ।'),
      ],
      translate: [
        { bn: 'দেরি কোরো না।', en: 'Don\'t be late.', note: 'আদেশে be লাগে।' },
        { bn: 'চুপ করো।', en: 'Be quiet.', note: 'be + বিশেষণ।' },
        { bn: 'আমার বাবা বাড়িতে আছেন।', en: 'My father is at home.' },
        { bn: 'ছেলেরা মাঠে খেলছিল।', en: 'The boys were playing in the field.' },
      ],
      rightWrong: [
        { wrong: 'Don\'t late for the meeting.', right: 'Don\'t be late for the meeting.', why: 'late বিশেষণ — আগে be লাগবে।' },
        { wrong: 'She a teacher in our school.', right: 'She is a teacher in our school.', why: 'ইংরেজিতে মূল ক্রিয়া be বাদ দেওয়া যায় না।' },
        { wrong: 'The minister is visit the flood area tomorrow.', right: 'The minister is to visit the flood area tomorrow.', why: 'কর্মসূচি — be + to + মূল রূপ।' },
      ],
      mistakes: [
        { title: 'be বাদ দেওয়া', body: 'বাংলায় "সে শিক্ষক", "আমি ক্লান্ত" — ক্রিয়া নেই। ইংরেজিতে **She is a teacher. I am tired.** — be ছাড়া বাক্য অসম্পূর্ণ।' },
        { title: 'আদেশে be বাদ', body: '**Don\'t late, Don\'t angry, Quiet!** — ভুল বা অসম্পূর্ণ। বিশেষণ দিয়ে আদেশে be লাগে: **Don\'t be late. Don\'t be angry. Be quiet.**' },
      ],
      realLife: 'নিয়োগপত্রে: **"You are to join on 1st July."** খবরে: **"The CM is to inaugurate the bridge."** বাড়িতে: **"Be careful on the road."**',
      revision: [
        'be + বিশেষ্য / বিশেষণ / স্থান — মূল ক্রিয়া।',
        'be + -ing — continuous; be + V3 — passive — নিয়মটা মনে রাখো।',
        'be + to + মূল রূপ — পরিকল্পনা বা নির্দেশ।',
        'is being + বিশেষণ — এখন সাময়িকভাবে এমন আচরণ।',
      ],
      items: [
        q('mcq', 1, 'aux.be_main_aux', { prompt: { en: 'She is a nurse.', bn: 'এখানে "is" কী কাজ করছে?' }, options: ['মূল ক্রিয়া', 'সাহায্যকারী ক্রিয়া', 'বিশেষণ'], answer: 0, whyWrong: [null, 'পরে কোনো ক্রিয়া নেই — is নিজেই মূল।', 'is ক্রিয়া, বিশেষণ নয়।'] }, 'is-এর পরে আর কোনো ক্রিয়া নেই, শুধু **a nurse**; তাই is নিজেই মূল ক্রিয়া, মানে \'হয়\'। যেমন: He is a farmer.'),
        q('mcq', 1, 'aux.be_main_aux', { prompt: { en: 'They are watching TV.', bn: 'এখানে "are" কী কাজ করছে?' }, options: ['মূল ক্রিয়া', 'সাহায্যকারী ক্রিয়া', 'বিশেষ্য'], answer: 1, whyWrong: ['মূল ক্রিয়া watching।', null, 'are ক্রিয়া।'] }, 'are-এর পরে **watching** আছে; আসল কাজ \'দেখা\', আর are শুধু সময় বোঝাতে সাহায্য করছে। যেমন: She is reading a book.'),
        q('mcq', 2, 'aux.be_main_aux', { prompt: { bn: '"দেরি কোরো না।" — কোনটি ঠিক?' }, options: ['Don\'t late.', 'Don\'t be late.', 'Not be late.'], answer: 1, whyWrong: ['late বিশেষণ — be লাগবে।', null, 'আদেশের না-বাচক don\'t দিয়ে।'] }, '**late** গুণের শব্দ, ক্রিয়া নয়; তাই বারণ করতে মাঝে be লাগে: Don\'t be late। যেমন: Don\'t be sad.'),
        q('mcq', 2, 'aux.be_main_aux', { prompt: { en: 'The President is to visit Darjeeling next week.', bn: 'বাক্যটির মানে কী?' }, options: ['রাষ্ট্রপতি দার্জিলিং-এ আছেন।', 'রাষ্ট্রপতির আগামী সপ্তাহে দার্জিলিং সফরের কর্মসূচি আছে।', 'রাষ্ট্রপতি দার্জিলিং যেতে চান না।'], answer: 1, whyWrong: ['is to মানে এখন আছেন নয়।', null, 'না-বাচক কিছু নেই।'] }, '**is to visit** মানে আগে থেকে ঠিক করা কর্মসূচি আছে, next week বলছে সেটা সামনে। যেমন: The Chief Minister is to open the fair tomorrow.'),
        q('mcq', 3, 'aux.be_main_aux', { prompt: { bn: '"He is being foolish." — মানে কী?' }, options: ['সে স্বভাবতই বোকা।', 'সে এখন বোকার মতো আচরণ করছে।', 'সে বোকা হয়ে জন্মেছে।'], answer: 1, whyWrong: ['স্বভাব বোঝাতে He is foolish।', null, 'being মানে সাময়িক আচরণ।'] }, '**is being** + গুণের শব্দ মানে এই মুহূর্তের আচরণ, চিরকালের স্বভাব নয়। যেমন: You are being rude.'),
        q('mcq', 3, 'aux.be_main_aux', { prompt: { bn: 'কোন বাক্যে "was" passive-এর সাহায্যকারী?' }, options: ['He was tired.', 'The letter was posted yesterday.', 'She was in Delhi.'], answer: 1, whyWrong: ['was + বিশেষণ — মূল ক্রিয়া।', null, 'was + স্থান — মূল ক্রিয়া।'] }, 'was + V3 — passive — নিয়মটা মনে রাখো।'),
        q('fill', 1, 'aux.be_main_aux', { prompt: { en: '___ careful on the road.', bn: '"রাস্তায় সাবধানে থেকো।"' }, accept: ['Be'] }, 'careful গুণের শব্দ, ক্রিয়া নয়; \'থেকো\' বলে উপদেশ দিতে বাক্য **Be** দিয়ে শুরু হয়। যেমন: Be kind to animals.'),
        q('fill', 2, 'aux.be_main_aux', { prompt: { en: 'All candidates ___ to report at 9 a.m.', bn: '"সব প্রার্থীকে সকাল ৯টায় রিপোর্ট করতে হবে।"' }, accept: ['are'] }, 'All candidates বহুবচন, আর নির্দেশ বোঝাতে **are to** + মূল ক্রিয়া বসে: \'করতে হবে\'। যেমন: All students are to wear uniforms.'),
        q('error', 2, 'aux.be_main_aux', { prompt: TAP, segments: ['My uncle', 'a lawyer', 'in the High Court.'], wrong: 1, fix: 'is a lawyer' }, 'বাক্যে কোনো ক্রিয়াই নেই; বাংলায় \'হন\' না বললেও চলে, কিন্তু ইংরেজিতে **is** লাগবেই। যেমন: My aunt is a doctor.'),
        q('error', 3, 'aux.be_main_aux', { prompt: TAP, segments: ['The minister', 'is inaugurate', 'the new bridge tomorrow.'], wrong: 1, fix: 'is to inaugurate' }, 'tomorrow-র কর্মসূচি বোঝাতে **is to** + মূল ক্রিয়া; is-এর ঠিক পরে খালি inaugurate বসে না। যেমন: The judge is to give his order today.'),
        q('correct', 2, 'aux.be_main_aux', { prompt: { en: 'Don\'t angry with me.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Don\'t be angry with me.'] }, '**angry** গুণের শব্দ, আর Don\'t-এর পরে একটা ক্রিয়া চাই; তাই be বসবে। যেমন: Don\'t be afraid of me.'),
        q('translate', 2, 'aux.be_main_aux', { prompt: { bn: 'চুপ করো।' }, accept: ['Be quiet.', 'Keep quiet.', 'Be silent.', 'Keep silent.'] }, '\'চুপ\' বোঝাতে quiet গুণের শব্দ, তাই আগে ক্রিয়া লাগে: **Be quiet** বা Keep quiet। যেমন: Be patient.'),
        q('translate', 3, 'aux.be_main_aux', { prompt: { bn: 'আমার বাবা বাড়িতে আছেন।' }, accept: ['My father is at home.', 'My father is home.'] }, '\'বাড়িতে আছেন\' বোঝাতে **is** নিজেই মূল ক্রিয়া, সঙ্গে at home। যেমন: My mother is in the kitchen.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Do: emphasis and substitute', bn: 'Do — জোর দেওয়া ও পুনরাবৃত্তি এড়ানো' },
      minutes: 12,
      concepts: ['aux.do_emphasis'],
      learn: 'L0-11-এ দেখেছ do / does / did প্রশ্ন আর না-বাচক বানায়। আরও দুটো কাজ: **জোর দেওয়া** — "আমি **সত্যিই** চেষ্টা করেছিলাম" = I **did** try; আর **পুনরাবৃত্তি এড়ানো** — "সে আমার চেয়ে দ্রুত দৌড়য়" = He runs faster than I **do**। আর মনে রাখো: do-র পরে মূল ক্রিয়া সবসময় **মূল রূপে**।',
      why: '"Did you **went**?", "He **doesn\'t knows**" — do-র পরে ভুল রূপ — পরীক্ষার সবচেয়ে সাধারণ ভুলগুলোর একটা। আর ইন্টারভিউয়ে "I **do** understand the problem" বা অনুরোধে "**Do** come to my wedding" — জোর দেওয়ার এই কৌশলটা কথাকে আন্তরিক করে।',
      concept: `বাংলায় জোর দিতে "**সত্যিই**", "**অবশ্যই**" শব্দ যোগ করি: "আমি **সত্যিই** তোমাকে বিশ্বাস করি।"

ইংরেজিতে do / does / did বসিয়ে জোর দেওয়া যায়: "I **do** trust you." (do-তে জোর দিয়ে উচ্চারণ)

আর "আমিও তাই" বোঝাতে পুরো ক্রিয়া আবার বলার দরকার নেই: "She sings better than I **do**." (do = sing)`,
      explain: `**do-র চার কাজ:**

| কাজ | উদাহরণ |
|---|---|
| প্রশ্ন | **Do** you like tea? **Did** he come? |
| না-বাচক | I **don't** know. She **didn't** go. |
| জোর (হ্যাঁ-বাচক বাক্যে) | I **do** like it! She **does** work hard. I **did** call you. |
| পুনরাবৃত্তি এড়ানো | He runs faster than I **do**. She likes mangoes and so **does** her son. |

**জোরের do — কখন:**
- কেউ সন্দেহ করলে: "You didn't study." — "I **did** study!"
- আন্তরিক অনুরোধ: **Do** come to my wedding. **Do** sit down.
- বিরোধ দেখাতে: I don't eat meat, but I **do** eat fish.

**do / does / did-এর পরে মূল রূপ:**
- ✓ Did you **go**? ✗ Did you **went**?
- ✓ She doesn't **know**. ✗ She doesn't **knows**.
- ✓ He **does** work hard. ✗ He does **works** hard.

কারণ: s বা অতীত চিহ্ন do-তেই চলে গেছে (does, did) — মূল ক্রিয়ায় আবার দেওয়া যায় না।

**be আর modal-এ do লাগে না:**
- ✓ **Are** you ready? ✗ Do you are ready?
- ✓ I **can't** swim. ✗ I don't can swim.

**do মূল ক্রিয়াও হতে পারে:** I **do** my homework. — এখানে do মানে "করা"। প্রশ্নে তাই দুটো do: **Did** you **do** your homework?

**কৌশল:** do / does / did দেখলেই পরের ক্রিয়া থেকে s, es, ed সব খুলে ফেলো।

**অনুবাদের সময়:** "আমি সত্যিই ফোন করেছিলাম" — I **did** call you; "অবশ্যই এসো" — **Do** come; "সে আমার চেয়ে ভালো রান্না করে" — She cooks better than I **do**।`,
      rules: [
        { formula: 'do / does / did + base verb (never went / knows)', note: 'do / does / did-এর পরে মূল ক্রিয়া মূল রূপে।' },
        { formula: 'I do like · She does work · Do come (emphasis)', note: 'হ্যাঁ-বাচক বাক্যে do বসালে জোর বা আন্তরিকতা বোঝায়।' },
        { formula: 'faster than I do · so does she (substitute)', note: 'ক্রিয়ার পুনরাবৃত্তি এড়াতে do।' },
      ],
      examples: [
        ex('আমি সত্যিই চেষ্টা করেছিলাম।', 'I did try.', 'জোর — did + মূল রূপ।'),
        ex('অবশ্যই আমার বিয়েতে এসো।', 'Do come to my wedding.', 'আন্তরিক অনুরোধ — Do।'),
        ex('আমি মাংস খাই না, তবে মাছ খাই।', 'I don\'t eat meat, but I do eat fish.', 'বিরোধে জোর — do।'),
        ex('সে আমার চেয়ে দ্রুত দৌড়য়।', 'He runs faster than I do.', 'do = run — নিয়মটা মনে রাখো।'),
        ex('তুমি কি বাড়ির কাজ করেছ?', 'Did you do your homework?', 'প্রথম did সাহায্যকারী, দ্বিতীয় do মূল।'),
        ex('সে সত্যিই খুব পরিশ্রম করে।', 'She does work very hard.', 'does + মূল রূপ work।'),
      ],
      translate: [
        { bn: 'আমি সত্যিই তোমাকে ফোন করেছিলাম।', en: 'I did call you.', note: 'জোর — did + call।' },
        { bn: 'বসুন।', en: 'Do sit down.', note: 'ভদ্র অনুরোধ — Do।' },
        { bn: 'সে কি কাল এসেছিল?', en: 'Did he come yesterday?' },
        { bn: 'আমার বোন আমার চেয়ে ভালো গান গায়।', en: 'My sister sings better than I do.' },
      ],
      rightWrong: [
        { wrong: 'Did you went to the market?', right: 'Did you go to the market?', why: 'did-এর পরে মূল রূপ go।' },
        { wrong: 'She does not knows the answer.', right: 'She does not know the answer.', why: 'does-এর পরে মূল রূপ know।' },
        { wrong: 'Do you are ready?', right: 'Are you ready?', why: 'be-র প্রশ্নে do লাগে না।' },
      ],
      mistakes: [
        { title: 'do-র পরে s বা ed রাখা', body: '**Did he came? She doesn\'t likes. He does works.** — ভুল। does / did নিজেই s আর অতীত বহন করে, তাই মূল ক্রিয়া মূল রূপে: **Did he come? She doesn\'t like. He does work.**' },
        { title: 'be আর can-এর সঙ্গে do', body: '**Do you are, I don\'t can, Does she is** — ভুল। be আর modal নিজেরাই প্রশ্ন ও না-বাচক বানায়: **Are you, I can\'t, Is she**।' },
      ],
      realLife: 'নিমন্ত্রণে: **"Do come to my sister\'s wedding."** নিজেকে প্রমাণ করতে: **"I did submit the form on time, sir."** ইন্টারভিউয়ে: **"I do have experience in data entry."**',
      revision: [
        'do / does / did + মূল রূপ — কখনো went, knows নয়।',
        'জোর বা আন্তরিকতা: I do like it, Do come।',
        'পুনরাবৃত্তি এড়াতে: faster than I do।',
        'be আর modal-এ do লাগে না।',
      ],
      items: [
        q('mcq', 1, 'aux.do_emphasis', { prompt: { en: 'Did she ___ the letter?', bn: 'ঠিক রূপটা বাছো।' }, options: ['write', 'wrote', 'writes'], answer: 0, whyWrong: [null, 'did-এর পরে মূল রূপ।', 'did-এর পরে মূল রূপ।'] }, 'প্রশ্নে **Did** থাকলে অতীত সেখানেই বোঝানো হয়ে গেছে, তাই পরে মূল রূপ write। যেমন: Did he call you?'),
        q('mcq', 1, 'aux.do_emphasis', { prompt: { en: 'He doesn\'t ___ meat.', bn: 'ঠিক রূপটা বাছো।' }, options: ['eats', 'eat', 'ate'], answer: 1, whyWrong: ['does-এর পরে s নয়।', null, 'does-এর পরে মূল রূপ।'] }, '**doesn\'t**-এর মধ্যেই does-এর s আছে, তাই পরে eat-এ আর s বসে না। যেমন: She doesn\'t drink coffee.'),
        q('mcq', 2, 'aux.do_emphasis', { prompt: { en: '"You never help me." — "That\'s not true. I ___ help you!"', bn: 'জোর দিয়ে বলো।' }, options: ['do', 'am', 'does'], answer: 0, whyWrong: [null, 'am-এর পরে help বসে না।', 'I-এর সঙ্গে do।'] }, 'অন্যের অভিযোগ অস্বীকার করে জোর দিতে মূল ক্রিয়ার আগে **do** বসে; কর্তা I, তাই does নয়। যেমন: I do like your song.'),
        q('mcq', 2, 'aux.do_emphasis', { prompt: { en: 'She speaks English better than her brother ___.', bn: 'পুনরাবৃত্তি এড়াও।' }, options: ['do', 'does', 'is'], answer: 1, whyWrong: ['brother একবচন — does।', null, 'speaks-এর বদলে does।'] }, 'speaks আবার না বলে **does** বসে; her brother একজন আর এখনকার কথা, তাই do নয়। যেমন: He runs faster than his friend does.'),
        q('mcq', 3, 'aux.do_emphasis', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Do you are a student?', 'Are you a student?', 'Does you are a student?'], answer: 1, whyWrong: ['be-র প্রশ্নে do লাগে না।', null, 'be-র প্রশ্নে do লাগে না।'] }, 'a student-এর সঙ্গে মূল ক্রিয়া **are**; be থাকলে do লাগে না, are-ই আগে এসে প্রশ্ন বানায়। যেমন: Is he your brother?'),
        q('mcq', 3, 'aux.do_emphasis', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I don\'t can drive.', 'I can\'t drive.', 'I do not can drive.'], answer: 1, whyWrong: ['modal-এর সঙ্গে do নয়।', null, 'modal-এর সঙ্গে do নয়।'] }, '**can** নিজেই না-বাচক বানায়: can + not = can\'t; এর সঙ্গে do বসে না। যেমন: She can\'t swim.'),
        q('fill', 1, 'aux.do_emphasis', { prompt: { en: '___ come to my birthday party!', bn: '"অবশ্যই আমার জন্মদিনে এসো!"' }, accept: ['Do', 'Please'] }, 'আদেশ বা অনুরোধের আগে **Do** বসালে আন্তরিক জোর আসে, মানে \'অবশ্যই এসো\'। যেমন: Do sit down and have some tea.'),
        q('fill', 2, 'aux.do_emphasis', { prompt: { en: 'Did you ___ your homework?', bn: '"তুমি কি বাড়ির কাজ করেছ?"' }, accept: ['do', 'finish', 'complete'] }, 'প্রথম Did শুধু প্রশ্ন বানাচ্ছে; \'করা\' কাজটার জন্য আলাদা করে মূল ক্রিয়া **do** লাগে। যেমন: Did you do the cooking?'),
        q('error', 2, 'aux.do_emphasis', { prompt: TAP, segments: ['Did your father', 'went to office', 'yesterday?'], wrong: 1, fix: 'go to office' }, '**Did**-এই অতীত বোঝানো হয়ে গেছে, তাই went নয়, মূল রূপ go। যেমন: Did she see the doctor?'),
        q('error', 3, 'aux.do_emphasis', { prompt: TAP, segments: ['My sister', 'does works', 'very hard.'], wrong: 1, fix: 'does work' }, 'জোর দিতে **does** বসালে পরের ক্রিয়ায় আর s বসে না, তাই does work। যেমন: He does help his mother.'),
        q('correct', 2, 'aux.do_emphasis', { prompt: { en: 'She does not knows the answer.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She does not know the answer.'] }, '**does not**-এর does-এই s আছে, তাই পরে knows নয়, know। যেমন: He does not like noise.'),
        q('translate', 2, 'aux.do_emphasis', { prompt: { bn: 'আমি সত্যিই তোমাকে ফোন করেছিলাম।' }, accept: ['I did call you.', 'I really called you.', 'I did phone you.'] }, '\'সত্যিই করেছিলাম\' বলে জোর দিতে **did** + মূল রূপ: did call, called নয়। যেমন: I did lock the door.'),
        q('translate', 3, 'aux.do_emphasis', { prompt: { bn: 'আমার বোন আমার চেয়ে ভালো গান গায়।' }, accept: ['My sister sings better than I do.', 'My sister sings better than me.', 'My sister sings better than I.'] }, 'sings আবার না বলে **do** দিয়ে সারা যায়: than I do; কথাবার্তায় than me-ও চলে। যেমন: He cooks better than I do.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Have: perfect, possession, have got, have to', bn: 'Have — perfect, অধিকার, have got, have to' },
      minutes: 12,
      concepts: ['aux.have_uses'],
      learn: '**have** চার কাজ করে: **সাহায্যকারী** — present perfect (I **have finished**); **মূল ক্রিয়া** — অধিকার (I **have** a car) আর খাওয়া / কাজ (have lunch, have a bath); **have got** — ব্রিটিশ কথ্য ইংরেজিতে অধিকার; **have to** — বাধ্যবাধকতা (I **have to** go)।',
      why: '"**Have** you a pen?" (পুরোনো ধাঁচ) আর "**Do** you **have** a pen?" (আধুনিক) — কোনটা ঠিক? "I **have** went" (ভুল), "She **have to** go" (ভুল), "I **don\'t have to**" বনাম "I **mustn\'t**" — এই প্রশ্নগুলো পরীক্ষায় আর দৈনন্দিন কথায় দুই জায়গাতেই আসে।',
      concept: `বাংলায় "আমার একটা গাড়ি **আছে**" — "আছে"।
ইংরেজিতে: "I **have** a car." — have এখানে মূল ক্রিয়া।

"আমি কাজটা **শেষ করেছি**" — "করেছি"।
ইংরেজিতে: "I **have finished** the work." — have সাহায্যকারী।

"আমাকে **যেতে হবে**" — "হবে"।
ইংরেজিতে: "I **have to** go." — have to = বাধ্যবাধকতা।`,
      explain: `**চার কাজ:**

| কাজ | গঠন | উদাহরণ |
|---|---|---|
| present perfect (সাহায্যকারী) | have / has + V3 | I **have finished**. She **has gone**. |
| অধিকার (মূল) | have / has + বিশেষ্য | I **have** a car. She **has** two sisters. |
| কাজ / খাওয়া (মূল) | have + lunch / a bath / a rest | We **have** lunch at one. |
| বাধ্যবাধকতা | have to / has to + মূল রূপ | I **have to** leave now. |

**অধিকারে প্রশ্ন ও না-বাচক — do দিয়ে (আধুনিক):**
- **Do** you **have** a pen? / I **don't have** a pen.
- পুরোনো ব্রিটিশ: **Have** you a pen? — এখন কম চলে।

**have got (= have, অধিকার, কথ্য):**
- I**'ve got** a headache. **Have** you **got** a pen? She **hasn't got** a car.
- have got-এ প্রশ্ন have দিয়ে, do দিয়ে নয়।

**have to — বাধ্যবাধকতা:**
- I **have to** work on Sunday. She **has to** go. (✗ She have to)
- অতীত: I **had to** go.
- প্রশ্ন: **Do** you **have to** go? না-বাচক: You **don't have to** come. (= আসার দরকার নেই)

**don't have to বনাম mustn't:**
- You **don't have to** pay. — দিতে হবে না (ঐচ্ছিক)।
- You **mustn't** smoke here. — খাওয়া যাবে না (নিষেধ)। (L1-12-এ বিস্তারিত)

**কাজ বোঝাতে have-এর continuous হয়:** We **are having** dinner. — কিন্তু অধিকারে নয়: ✗ I am having a car।

**কৌশল:** have-এর পরে V3 থাকলে perfect; to + ক্রিয়া থাকলে বাধ্যবাধকতা; বিশেষ্য থাকলে অধিকার বা কাজ।

**অনুবাদের সময়:** "আমার মাথাব্যথা করছে" — I have a headache / I've got a headache; "আমাদের কাল অফিস যেতে হবে" — We have to go to office tomorrow; "তোমাকে আসতে হবে না" — You don't have to come। বাংলায় "আছে", "করেছি", "করতে হবে" — তিনটে আলাদা ভাব একই have দিয়ে প্রকাশ হয়, তাই পরের শব্দটা দেখেই মানে ঠিক করো।`,
      rules: [
        { formula: 'have / has + V3 (perfect) · have / has + noun (possession)', note: 'V3-এর আগে সাহায্যকারী; বিশেষ্যের আগে "আছে" অর্থে মূল ক্রিয়া।' },
        { formula: 'have to / has to / had to + base verb = obligation', note: 'have to মানে করতেই হবে।' },
        { formula: 'don\'t have to = not necessary · mustn\'t = not allowed', note: 'don\'t have to — দরকার নেই; mustn\'t — নিষেধ।' },
      ],
      examples: [
        ex('আমি কাজটা শেষ করেছি।', 'I have finished the work.', 'have + V3 — perfect — নিয়মটা মনে রাখো।'),
        ex('আমার দুটো বোন আছে।', 'I have two sisters.', 'have — অধিকার।'),
        ex('তোমার কাছে কি কলম আছে?', 'Do you have a pen?', 'অধিকারের প্রশ্ন — do দিয়ে।'),
        ex('আমার মাথাব্যথা করছে।', 'I\'ve got a headache.', 'have got — কথ্য।'),
        ex('আমাকে এখন যেতে হবে।', 'I have to leave now.', 'have to — বাধ্যবাধকতা।'),
        ex('তোমাকে টাকা দিতে হবে না।', 'You don\'t have to pay.', 'don\'t have to — দরকার নেই।'),
      ],
      translate: [
        { bn: 'তাকে রোজ ছটায় উঠতে হয়।', en: 'She has to get up at six every day.', note: 'has to — বাধ্যবাধকতা।' },
        { bn: 'আমরা দুপুরের খাবার খাচ্ছি।', en: 'We are having lunch.', note: 'খাওয়া — continuous চলে।' },
        { bn: 'আমার কোনো গাড়ি নেই।', en: 'I don\'t have a car.' },
        { bn: 'কাল আমাকে ডাক্তারের কাছে যেতে হয়েছিল।', en: 'I had to go to the doctor yesterday.' },
      ],
      rightWrong: [
        { wrong: 'She have to go to Delhi.', right: 'She has to go to Delhi.', why: 'একবচন কর্তা — has to।' },
        { wrong: 'I am having a new car.', right: 'I have a new car.', why: 'অধিকারে continuous হয় না।' },
        { wrong: 'Do you have got a pen?', right: 'Have you got a pen?', why: 'have got-এর প্রশ্নে do নয়।' },
      ],
      mistakes: [
        { title: 'অধিকারে continuous', body: '"আমার একটা গাড়ি আছে" — **I am having a car** ভুল। অধিকার স্থায়ী অবস্থা, তাই **I have a car**। কাজ বোঝালে তবেই -ing: **I am having breakfast**।' },
        { title: 'don\'t have to আর mustn\'t গুলিয়ে ফেলা', body: '**You don\'t have to come** = আসার দরকার নেই (চাইলে আসতে পারো)। **You mustn\'t come** = আসা নিষেধ। মানে সম্পূর্ণ আলাদা।' },
      ],
      realLife: 'ছুটি চাইতে: **"Sir, I have to visit the hospital tomorrow."** দোকানে: **"Do you have this in a smaller size?"** অসুখে: **"I\'ve got a fever."**',
      revision: [
        'have + V3 — present perfect — নিয়মটা মনে রাখো।',
        'have + বিশেষ্য — অধিকার; প্রশ্নে Do you have …?',
        'have got — কথ্য অধিকার; প্রশ্নে Have you got …?',
        'have to / has to / had to — বাধ্যবাধকতা; don\'t have to — দরকার নেই।',
      ],
      items: [
        q('mcq', 1, 'aux.have_uses', { prompt: { en: 'She ___ to work on Sundays.', bn: 'ঠিকটা বাছো।' }, options: ['have', 'has', 'having'], answer: 1, whyWrong: ['একবচন — has।', null, 'having এখানে বসে না।'] }, 'কর্তা She একজন, আর \'কাজ করতে হয়\' হলো have to; তাই **has to**। যেমন: He has to cook at night.'),
        q('mcq', 1, 'aux.have_uses', { prompt: { en: 'I have ___ my lunch.', bn: '"আমি দুপুরের খাবার খেয়েছি।"' }, options: ['eat', 'ate', 'eaten'], answer: 2, whyWrong: ['have-এর পরে V3।', 'have-এর পরে V3।', null] }, '**have**-এর পরে ক্রিয়ার তৃতীয় রূপ (past participle) বসে: eat, ate, eaten। যেমন: I have written the letter.'),
        q('mcq', 2, 'aux.have_uses', { prompt: { bn: '"তোমার কাছে কি ছাতা আছে?" — আধুনিক ইংরেজিতে কোনটি?' }, options: ['Do you have an umbrella?', 'Are you having an umbrella?', 'Does you have an umbrella?'], answer: 0, whyWrong: [null, 'অধিকারে continuous নয়।', 'you-র সঙ্গে do।'] }, '\'তোমার কাছে আছে কি\' প্রশ্নে সাধারণত **Do you have** বলা হয়; মালিকানা বোঝালে having হয় না। যেমন: Do you have a pen?'),
        q('mcq', 2, 'aux.have_uses', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['Do you have got a car?', 'Have you got a car?', 'Have you get a car?'], answer: 1, whyWrong: ['have got-এ do নয়।', null, 'got লাগবে।'] }, '**have got** থাকলে have নিজেই প্রশ্ন বানায়, আগে চলে আসে, do লাগে না। যেমন: Have you got any change?'),
        q('mcq', 3, 'aux.have_uses', { prompt: { en: 'You don\'t have to wear a tie.', bn: 'মানে কী?' }, options: ['টাই পরা নিষেধ।', 'টাই পরার দরকার নেই, চাইলে পরতে পারো।', 'টাই পরতেই হবে।'], answer: 1, whyWrong: ['নিষেধ বোঝাতে mustn\'t।', null, 'বাধ্যতা বোঝাতে have to।'] }, '**don\'t have to** মানে বাধ্যতা নেই, করতে মানা নয়; মানা বোঝায় mustn\'t। যেমন: You don\'t have to come early.'),
        q('mcq', 3, 'aux.have_uses', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['I am having two brothers.', 'I have two brothers.', 'I having two brothers.'], answer: 1, whyWrong: ['অধিকারে continuous নয়।', null, 'have লাগবে।'] }, 'ভাই থাকা একটা সম্পর্ক, চলতে থাকা কাজ নয়; তাই am having নয়, **have**। যেমন: She has three sisters.'),
        q('fill', 1, 'aux.have_uses', { prompt: { en: 'I ___ to go to the bank yesterday.', bn: '"কাল আমাকে ব্যাংকে যেতে হয়েছিল।"' }, accept: ['had'] }, 'yesterday মানে অতীত; \'যেতে হয়েছিল\' বোঝাতে have to-র অতীত **had to**। যেমন: We had to wait for an hour last night.'),
        q('fill', 2, 'aux.have_uses', { prompt: { en: 'We are ___ dinner now.', bn: '"আমরা এখন রাতের খাবার খাচ্ছি।"' }, accept: ['having', 'eating'] }, 'এখানে have মানে \'খাওয়া\', একটা চলতে থাকা কাজ; তাই now থাকলে **having** বলা যায়। যেমন: He is having breakfast.'),
        q('error', 2, 'aux.have_uses', { prompt: TAP, segments: ['My brother', 'have to catch', 'the early train.'], wrong: 1, fix: 'has to catch' }, 'কর্তা **My brother** একজন, তাই have to নয়, has to। যেমন: My father has to take medicine daily.'),
        q('error', 3, 'aux.have_uses', { prompt: TAP, segments: ['I am having', 'a flat', 'in Salt Lake.'], wrong: 0, fix: 'I have' }, 'ফ্ল্যাট থাকা মানে মালিকানা, কোনো চলতে থাকা কাজ নয়; তাই **I have**, I am having নয়। যেমন: I have a small shop.'),
        q('correct', 2, 'aux.have_uses', { prompt: { en: 'Do you have got a pen?', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Have you got a pen?', 'Do you have a pen?'] }, '**have got**-এর প্রশ্নে do লাগে না: Have you got …?; অথবা got বাদ দিয়ে Do you have …? যেমন: Have you got a ticket?'),
        q('translate', 2, 'aux.have_uses', { prompt: { bn: 'তাকে রোজ ছটায় উঠতে হয়।' }, accept: ['She has to get up at six every day.', 'He has to get up at six every day.', 'She has to wake up at six every day.', 'He has to wake up at six every day.'] }, '\'তাকে … হয়\' বাধ্যতা, ইংরেজিতে He বা She কর্তা হয়ে **has to** + মূল ক্রিয়া। যেমন: He has to leave at eight.'),
        q('translate', 3, 'aux.have_uses', { prompt: { bn: 'তোমাকে টাকা দিতে হবে না।' }, accept: ['You don\'t have to pay.', 'You needn\'t pay.', 'You don\'t need to pay.'] }, '\'দিতে হবে না\' মানে দরকার নেই, মানা নয়; তাই **don\'t have to** বা needn\'t। যেমন: You don\'t have to wait.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Short answers, so do I, neither do I', bn: 'ছোট উত্তর, so do I, neither do I' },
      minutes: 12,
      concepts: ['aux.short_answers'],
      learn: 'হ্যাঁ / না প্রশ্নের উত্তরে শুধু "Yes" বা "No" একটু রুক্ষ শোনায়। স্বাভাবিক উত্তর — **Yes + কর্তা + সাহায্যকারী**: "Do you like tea?" — "**Yes, I do.**" আর কারও কথায় সম্মতি জানাতে: "**So do I**" (আমিও), "**Neither do I**" (আমিও না)। নিয়ম একটাই — প্রশ্নের **সাহায্যকারী ক্রিয়াটা** ফিরিয়ে দাও।',
      why: 'ইন্টারভিউয়ে "Do you know computer?" — "**Yes, I do, sir.**" অনেক পেশাদার শোনায়। "**Me also**", "**Me too not**" — বাংলা থেকে আসা ভুল। "So **am** I" না "So **do** I"? — পরীক্ষার error spotting-এর এক নিয়মিত প্রশ্ন।',
      concept: `বাংলায় "তুমি কি চা খাও?" — "**হ্যাঁ, খাই।**" — ক্রিয়াটা ফিরিয়ে দিই।
ইংরেজিতে ঠিক তাই, কিন্তু ফেরত যায় **সাহায্যকারী ক্রিয়া**: "Yes, I **do**."

"আমি ক্লান্ত।" — "**আমিও।**"
ইংরেজিতে: "I am tired." — "**So am I.**" (am ফিরিয়ে)
"I like rice." — "**So do I.**" (like-এর সাহায্যকারী do)`,
      explain: `**ছোট উত্তর — প্রশ্নের সাহায্যকারী ফিরিয়ে:**

| প্রশ্ন | হ্যাঁ | না |
|---|---|---|
| **Do** you like tea? | Yes, I **do**. | No, I **don't**. |
| **Is** she a doctor? | Yes, she **is**. | No, she **isn't**. |
| **Have** you eaten? | Yes, I **have**. | No, I **haven't**. |
| **Can** he swim? | Yes, he **can**. | No, he **can't**. |
| **Did** they come? | Yes, they **did**. | No, they **didn't**. |
| **Will** you come? | Yes, I **will**. | No, I **won't**. |

**হ্যাঁ-উত্তরে সংক্ষিপ্ত রূপ নয়:** ✓ Yes, I **am**. ✗ Yes, I'm. ✓ Yes, he **is**. ✗ Yes, he's.

**so / neither — "আমিও" / "আমিও না":**

| প্রথম কথা | "আমিও" | "আমিও না" |
|---|---|---|
| I **am** tired. | **So am** I. | — |
| I **like** fish. (do লুকোনো) | **So do** I. | — |
| She **went** home. (did লুকোনো) | **So did** I. | — |
| I **can't** swim. | — | **Neither can** I. |
| I **don't** like milk. | — | **Neither do** I. / **Nor do** I. |

**ক্রম উল্টো:** so / neither + **সাহায্যকারী + কর্তা** (✗ So I do — অন্য মানে, "হ্যাঁ, সত্যিই")।

**কথ্য বিকল্প:** Me too. (= So do I) / Me neither. (= Neither do I) — বন্ধুদের সঙ্গে চলে, পরীক্ষায় so / neither লেখো।
✗ **Me also**, ✗ **Me too not** — চলে না।

**কৌশল:** প্রথম বাক্যে সাহায্যকারী খোঁজো (am, is, can, have …)। না থাকলে সাধারণ ক্রিয়ার কাল দেখে do / does / did বসাও।

**অনুবাদের সময়:** "আমিও যাব" — So will I; "আমিও পারি না" — Neither can I; "হ্যাঁ, পেরেছি" — Yes, I have / Yes, I did। বাংলার "ও" শব্দটা দেখলেই so / neither মনে আনো।

**কেন শুধু Yes বা No যথেষ্ট নয়:** ইংরেজিভাষীদের কাছে একা "Yes" বা "No" অনেক সময় অভদ্র বা অধৈর্য শোনায়। ছোট উত্তরে সাহায্যকারী ক্রিয়াটা যোগ করলে উত্তরটা সম্পূর্ণ আর ভদ্র হয়। ইন্টারভিউ বোর্ডে এই অভ্যাসটা খুব কাজে দেয় — শেষে "sir" বা "madam" জুড়ে দিলে আরও ভালো।`,
      rules: [
        { formula: 'Yes / No + subject + auxiliary (Yes, I do. No, she isn\'t.)', note: 'ছোট উত্তরে প্রশ্নের সাহায্যকারী ক্রিয়া ফেরত দাও।' },
        { formula: 'So + auxiliary + subject (So do I) · Neither + auxiliary + subject (Neither can I)', note: 'আমিও — so; আমিও না — neither; সাহায্যকারী কর্তার আগে।' },
      ],
      examples: [
        ex('তুমি কি চা খাও? — হ্যাঁ, খাই।', 'Do you drink tea? — Yes, I do.', 'do ফেরত।'),
        ex('সে কি ডাক্তার? — না, নয়।', 'Is she a doctor? — No, she isn\'t.', 'is ফেরত।'),
        ex('তুমি কি সাঁতার কাটতে পারো? — হ্যাঁ, পারি।', 'Can you swim? — Yes, I can.', 'can ফেরত।'),
        ex('আমি ক্লান্ত। — আমিও।', 'I am tired. — So am I.', 'am ফেরত — So am I।'),
        ex('আমি মাছ ভালোবাসি। — আমিও।', 'I love fish. — So do I.', 'লুকোনো do — So do I।'),
        ex('আমি দুধ পছন্দ করি না। — আমিও না।', 'I don\'t like milk. — Neither do I.', 'না-বাচকে neither।'),
      ],
      translate: [
        { bn: 'তুমি কি খেয়েছ? — হ্যাঁ, খেয়েছি।', en: 'Have you eaten? — Yes, I have.', note: 'have ফেরত।' },
        { bn: 'আমি কাল সিনেমায় গিয়েছিলাম। — আমিও।', en: 'I went to the cinema yesterday. — So did I.', note: 'অতীত — So did I।' },
        { bn: 'আমি গাড়ি চালাতে পারি না। — আমিও না।', en: 'I can\'t drive. — Neither can I.' },
        { bn: 'সে কি আসবে? — না, আসবে না।', en: 'Will he come? — No, he won\'t.' },
      ],
      rightWrong: [
        { wrong: 'I like cricket. — So am I.', right: 'I like cricket. — So do I.', why: 'like-এর সাহায্যকারী do — So do I।' },
        { wrong: 'I can\'t sing. — Neither I can.', right: 'I can\'t sing. — Neither can I.', why: 'neither-এর পরে সাহায্যকারী আগে, কর্তা পরে।' },
        { wrong: 'Do you know him? — Yes, I know.', right: 'Do you know him? — Yes, I do.', why: 'ছোট উত্তরে সাহায্যকারী do ফেরত।' },
      ],
      mistakes: [
        { title: 'Me also / Me too not — বাংলা থেকে আসা ভুল', body: 'বাংলার "আমিও" থেকে **Me also**, "আমিও না" থেকে **Me too not** — ভুল। লেখায়: **So do I / Neither do I**; কথ্যে: **Me too / Me neither**।' },
        { title: 'so-র পরে ভুল সাহায্যকারী', body: '**I am hungry — So do I** বা **I play chess — So am I** — ভুল। প্রথম বাক্যের সাহায্যকারী মেলাও: **So am I** (am), **So do I** (play-এর do)।' },
      ],
      realLife: 'ইন্টারভিউয়ে: **"Can you work on weekends?" — "Yes, I can, sir."** বন্ধুকে: **"I\'m going to the fair." — "So am I!"** অফিসে: **"I didn\'t get the mail." — "Neither did I."**',
      revision: [
        'ছোট উত্তর: Yes / No + কর্তা + সাহায্যকারী।',
        'হ্যাঁ-উত্তরে সংক্ষিপ্ত রূপ নয়: Yes, I am।',
        'আমিও — So + সাহায্যকারী + কর্তা।',
        'আমিও না — Neither / Nor + সাহায্যকারী + কর্তা।',
      ],
      items: [
        q('mcq', 1, 'aux.short_answers', { prompt: { en: 'Do you like mangoes? — Yes, I ___.', bn: 'ছোট উত্তর।' }, options: ['like', 'do', 'am'], answer: 1, whyWrong: ['ছোট উত্তরে সাহায্যকারী do।', null, 'প্রশ্নে do — উত্তরেও do।'] }, 'প্রশ্ন শুরু হয়েছে **Do** দিয়ে, তাই ছোট উত্তরেও do ফিরে আসে, like আবার বলতে হয় না। যেমন: Do you sing? Yes, I do.'),
        q('mcq', 1, 'aux.short_answers', { prompt: { en: 'Is your father at home? — No, he ___.', bn: 'ছোট উত্তর।' }, options: ['doesn\'t', 'isn\'t', 'not'], answer: 1, whyWrong: ['প্রশ্নে is — উত্তরেও is।', null, 'শুধু not চলে না।'] }, 'প্রশ্নে **Is** আছে, তাই উত্তরেও is; সামনে No বলে isn\'t। যেমন: Is she a nurse? No, she isn\'t.'),
        q('mcq', 2, 'aux.short_answers', { prompt: { en: 'I am hungry. — So ___ I.', bn: '"আমারও খিদে পেয়েছে।"' }, options: ['do', 'am', 'is'], answer: 1, whyWrong: ['প্রথম বাক্যে am।', null, 'I-এর সঙ্গে am।'] }, '\'আমারও\' বোঝাতে So + সাহায্যকারী + I; আগের বাক্যে **am** আছে, তাই So am I। যেমন: He is tired. So am I.'),
        q('mcq', 2, 'aux.short_answers', { prompt: { en: 'I don\'t eat beef. — ___ do I.', bn: '"আমিও খাই না।"' }, options: ['So', 'Neither', 'Also'], answer: 1, whyWrong: ['না-বাচকে so নয়।', null, 'Also এভাবে বসে না।'] }, 'আগের বাক্যে don\'t আছে, মানে \'না\'; \'আমিও না\' বোঝাতে **Neither** do I। যেমন: She can\'t dance. Neither can I.'),
        q('mcq', 3, 'aux.short_answers', { prompt: { en: 'She passed the exam. — So ___ her brother.', bn: 'ঠিকটা বাছো।' }, options: ['did', 'does', 'was'], answer: 0, whyWrong: [null, 'অতীত — did।', 'passed-এর সাহায্যকারী did।'] }, '**passed** অতীত কাজ, তার সাহায্যকারী did; তাই So did her brother। যেমন: He left early. So did his wife.'),
        q('mcq', 3, 'aux.short_answers', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Are you ready? — Yes, I\'m.', 'Are you ready? — Yes, I am.', 'Are you ready? — Yes, I do.'], answer: 1, whyWrong: ['হ্যাঁ-উত্তরে সংক্ষিপ্ত রূপ নয়।', null, 'are-এর প্রশ্নে am ফেরত।'] }, '\'হ্যাঁ\' দিয়ে ছোট উত্তর **am**-এই শেষ হলে I\'m ছোট করে লেখা যায় না; পুরো I am। যেমন: Is he here? Yes, he is.'),
        q('fill', 1, 'aux.short_answers', { prompt: { en: 'Can you drive? — Yes, I ___.', bn: '"হ্যাঁ, পারি।"' }, accept: ['can'] }, 'প্রশ্ন **Can** দিয়ে, তাই ছোট উত্তরেও can ফিরে আসে। যেমন: Can she cook? Yes, she can.'),
        q('fill', 2, 'aux.short_answers', { prompt: { en: 'I can\'t swim. — Neither ___ I.', bn: '"আমিও পারি না।"' }, accept: ['can'] }, 'আগের বাক্যে **can\'t**; \'আমিও পারি না\' হলো Neither can I, কারণ Neither-এই \'না\' আছে। যেমন: He can\'t drive. Neither can she.'),
        q('error', 2, 'aux.short_answers', { prompt: TAP, segments: ['I love Rabindrasangeet.', '— So am', 'I.'], wrong: 1, fix: '— So do' }, '**love** সাধারণ ক্রিয়া, বাক্যে am নেই; এর সাহায্যকারী do, তাই So do I। যেমন: I like tea. So do I.'),
        q('error', 3, 'aux.short_answers', { prompt: TAP, segments: ['He didn\'t call me.', '— Neither he', 'called me.'], wrong: 1, fix: '— Neither did he' }, '\'সেও না\' বোঝাতে Neither-এর পরে আগে সাহায্যকারী, পরে কর্তা: **Neither did he**; আবার called লাগে না। যেমন: I didn\'t go. Neither did Ria.'),
        q('order', 2, 'aux.short_answers', { prompt: { bn: 'সাজাও: "আমিও না।" (I don\'t like milk-এর উত্তরে)' }, answer: ['Neither', 'do', 'I.'] }, 'Neither + do + I — নিয়মটা মনে রাখো।'),
        q('translate', 2, 'aux.short_answers', { prompt: { bn: 'আমি কাল সিনেমায় গিয়েছিলাম। — আমিও।' }, accept: ['I went to the cinema yesterday. — So did I.', 'I went to the cinema yesterday. So did I.', 'I went to the movies yesterday. — So did I.', 'I went to the movies yesterday. So did I.'] }, '\'আমিও\' বোঝাতে So + সাহায্যকারী + I; **went** অতীত, তাই So did I। যেমন: She enjoyed the show. So did we.'),
        q('translate', 3, 'aux.short_answers', { prompt: { bn: 'তুমি কি খেয়েছ? — হ্যাঁ, খেয়েছি।' }, accept: ['Have you eaten? — Yes, I have.', 'Have you eaten? Yes, I have.', 'Did you eat? — Yes, I did.', 'Did you eat? Yes, I did.'] }, 'ছোট উত্তরে প্রশ্নের সাহায্যকারীটাই ফেরে: **Have** you হলে I have, Did you হলে I did। যেমন: Has he left? Yes, he has.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Contractions', bn: 'সংক্ষিপ্ত রূপ: isn\'t, won\'t, it\'s বনাম its' },
      minutes: 10,
      concepts: ['aux.contractions'],
      learn: 'কথায় আর অনানুষ্ঠানিক লেখায় সাহায্যকারী ক্রিয়া ছোট হয়: **I am → I\'m**, **is not → isn\'t**, **will not → won\'t**। কয়েকটা ফাঁদ: **it\'s** (= it is) বনাম **its** (তার), **who\'s** বনাম **whose**, **won\'t** (will not — "willn\'t" নয়), আর **aren\'t I?** (am I not — "amn\'t" নয়)।',
      why: '"**Its** raining" আর "The dog wagged **it\'s** tail" — দুটোই ভুল, আর এগুলো ইংরেজিভাষীরাও প্রায়ই করে, তাই পরীক্ষায় খুব আসে। আবেদনপত্র বা রচনায় সংক্ষিপ্ত রূপ অনানুষ্ঠানিক দেখায় — কোথায় লিখবে না, সেটাও জানা দরকার।',
      concept: `apostrophe (') বসে **বাদ পড়া অক্ষরের জায়গায়**:
- is n**o**t → isn**'**t (o বাদ)
- I **a**m → I**'**m (a বাদ)
- it **i**s → it**'**s (i বাদ)

তাই **its** (apostrophe ছাড়া) কোনো সংক্ষিপ্ত রূপ নয় — এটা সম্বন্ধবাচক "তার" (his, her-এর মতো)।`,
      explain: `**প্রধান সংক্ষিপ্ত রূপ:**

| পুরো | সংক্ষিপ্ত | পুরো | সংক্ষিপ্ত |
|---|---|---|---|
| I am | I'm | is not | isn't |
| you are | you're | are not | aren't |
| he is / has | he's | was not | wasn't |
| it is / has | it's | do not | don't |
| I have | I've | does not | doesn't |
| I will | I'll | did not | didn't |
| I would / had | I'd | have not | haven't |
| let us | let's | **will not** | **won't** |
| — | — | **can not** | **can't** |
| — | — | **shall not** | **shan't** |

**অনিয়মিত:** will not → **won't** (✗ willn't), am not → প্রশ্নে **aren't I?** (✗ amn't I)।

**ভয়ংকর জোড়া:**

| সংক্ষিপ্ত (apostrophe সহ) | সম্বন্ধবাচক (apostrophe ছাড়া) |
|---|---|
| **it's** = it is / it has: **It's** raining. | **its** = তার (জিনিসের): The dog wagged **its** tail. |
| **who's** = who is: **Who's** there? | **whose** = কার: **Whose** bag is this? |
| **you're** = you are: **You're** late. | **your** = তোমার: **Your** bag. |
| **they're** = they are | **their** = তাদের; **there** = সেখানে |

**পরীক্ষা:** apostrophe-যুক্ত রূপটা পুরো করে পড়ো — "it is tail" অর্থহীন, তাই **its tail**।

**আনুষ্ঠানিক লেখায় পুরো রূপ:** আবেদনপত্র, রিপোর্ট, রচনায় **I am, do not, cannot** লেখো। (cannot এক শব্দে।)

**কৌশল:** it's / its, who's / whose, you're / your — যেকোনো জায়গায় সন্দেহ হলে পুরো রূপটা বসিয়ে বাক্যটা পড়ো। মানে দাঁড়ালে apostrophe রাখো, না দাঁড়ালে বাদ দাও।

**অনুবাদের সময়:** "বৃষ্টি হচ্ছে" — It's raining (it is); "গাছটার পাতা ঝরে গেছে" — The tree has lost its leaves (তার); "এটা কার ব্যাগ?" — Whose bag is this?

**কোথায় সংক্ষিপ্ত রূপ চলে:** বন্ধুকে মেসেজ, কথোপকথন, গল্পের সংলাপ — এসব জায়গায় সংক্ষিপ্ত রূপ স্বাভাবিক, বরং পুরো রূপ একটু কাঠখোট্টা শোনায়। কিন্তু আবেদনপত্র, সরকারি চিঠি, রচনা আর পরীক্ষার উত্তরে পুরো রূপ লেখো। Sentence Builder-এ লেখার সময়ও আনুষ্ঠানিক বাক্যে এই নিয়মটা মনে রেখো — ভুল না হলেও পরীক্ষক অনানুষ্ঠানিক ভাষার জন্য নম্বর কাটতে পারেন।`,
      rules: [
        { formula: 'apostrophe = missing letters (is not → isn\'t)', note: 'apostrophe বাদ পড়া অক্ষরের জায়গায় বসে।' },
        { formula: 'it\'s = it is · its = belonging to it', note: 'it\'s মানে it is; its মানে "তার" (জিনিসের)।' },
        { formula: 'will not → won\'t · am I not → aren\'t I', note: 'won\'t আর aren\'t I — অনিয়মিত রূপ।' },
      ],
      examples: [
        ex('বৃষ্টি হচ্ছে।', 'It\'s raining.', 'it\'s = it is — নিয়মটা মনে রাখো।'),
        ex('কুকুরটা লেজ নাড়ল।', 'The dog wagged its tail.', 'its = তার।'),
        ex('আমি যাব না।', 'I won\'t go.', 'won\'t = will not — নিয়মটা মনে রাখো।'),
        ex('আমি দেরি করেছি, তাই না?', 'I\'m late, aren\'t I?', 'aren\'t I — amn\'t নয়।'),
        ex('দরজায় কে?', 'Who\'s at the door?', 'who\'s = who is — নিয়মটা মনে রাখো।'),
        ex('এটা কার ব্যাগ?', 'Whose bag is this?', 'whose = কার।'),
      ],
      translate: [
        { bn: 'তুমি দেরি করেছ।', en: 'You\'re late.', note: 'you\'re = you are — নিয়মটা মনে রাখো।' },
        { bn: 'গাছটার সব পাতা ঝরে গেছে।', en: 'The tree has lost all its leaves.', note: 'its = তার।' },
        { bn: 'আমি এটা করতে পারব না।', en: 'I can\'t do this.' },
        { bn: 'চলো যাই।', en: 'Let\'s go.' },
      ],
      rightWrong: [
        { wrong: 'Its very hot today.', right: 'It\'s very hot today.', why: 'it is — apostrophe লাগবে।' },
        { wrong: 'The company changed it\'s logo.', right: 'The company changed its logo.', why: 'তার (কোম্পানির) — its, apostrophe ছাড়া।' },
        { wrong: 'I willn\'t forget you.', right: 'I won\'t forget you.', why: 'will not-এর সংক্ষিপ্ত রূপ won\'t।' },
      ],
      mistakes: [
        { title: 'it\'s আর its', body: 'his, her, my-এর মতো **its**-এও apostrophe নেই। **it\'s** শুধুমাত্র it is / it has। পুরো রূপ বসিয়ে পড়ো: "it is tail" অর্থহীন — তাই **its tail**।' },
        { title: 'আনুষ্ঠানিক লেখায় সংক্ষিপ্ত রূপ', body: 'আবেদনপত্রে **"I\'m writing to apply… I can\'t attend…"** অনানুষ্ঠানিক দেখায়। লেখো: **I am writing… I cannot attend…**।' },
      ],
      realLife: 'মেসেজে: **"I\'m on my way. I\'ll be there in 10 minutes."** আবেদনপত্রে: **"I am writing to apply for the post. I do not have any pending case."** (পুরো রূপ)',
      revision: [
        'apostrophe বাদ পড়া অক্ষরের জায়গায়।',
        'it\'s = it is; its = তার (জিনিসের)।',
        'who\'s = who is; whose = কার; you\'re = you are; your = তোমার।',
        'won\'t = will not; aren\'t I = am I not — নিয়মটা মনে রাখো।',
        'আনুষ্ঠানিক লেখায় পুরো রূপ।',
      ],
      items: [
        q('mcq', 1, 'aux.contractions', { prompt: { en: '___ raining outside.', bn: '"বাইরে বৃষ্টি হচ্ছে।"' }, options: ['Its', 'It\'s', 'Its\''], answer: 1, whyWrong: ['its মানে তার — it is নয়।', null, 'এমন রূপ নেই।'] }, '\'বৃষ্টি হচ্ছে\' মানে It is raining; it is ছোট করে **It\'s** (apostrophe সহ)। Its মানে \'এর\'। যেমন: It\'s very hot today.'),
        q('mcq', 1, 'aux.contractions', { prompt: { en: 'The cat is licking ___ paw.', bn: '"বেড়ালটা তার থাবা চাটছে।"' }, options: ['it\'s', 'its', 'it is'], answer: 1, whyWrong: ['it\'s মানে it is।', null, '"it is paw" অর্থহীন।'] }, 'থাবাটা বেড়ালের, মানে "তার" বোঝাচ্ছে, তাই **its**, কোনো apostrophe নেই। it\'s মানে it is। যেমন: The bird is in its nest.'),
        q('mcq', 2, 'aux.contractions', { prompt: { bn: '"will not"-এর সংক্ষিপ্ত রূপ কোনটি?' }, options: ['willn\'t', 'won\'t', 'wo\'nt'], answer: 1, whyWrong: ['এমন রূপ নেই।', null, 'apostrophe ভুল জায়গায়।'] }, '**will not** ছোট করলে বানান বদলে **won\'t** হয়, willn\'t বলে কিছু নেই। যেমন: He won\'t agree.'),
        q('mcq', 2, 'aux.contractions', { prompt: { en: '___ book is this?', bn: '"এটা কার বই?"' }, options: ['Who\'s', 'Whose', 'Who is'], answer: 1, whyWrong: ['who\'s মানে who is।', null, '"Who is book" অর্থহীন।'] }, 'ফাঁকার পরে book আছে আর জানতে চাওয়া হচ্ছে বইটা কার, তাই **Whose**। Who\'s মানে who is বা who has। যেমন: Whose bag is that?'),
        q('mcq', 3, 'aux.contractions', { prompt: { en: 'I\'m your friend, ___?', bn: 'ঠিক রূপটা বাছো।' }, options: ['amn\'t I', 'aren\'t I', 'isn\'t I'], answer: 1, whyWrong: ['amn\'t চলে না।', null, 'I-এর সঙ্গে isn\'t নয়।'] }, 'am I not — aren\'t I — নিয়মটা মনে রাখো।'),
        q('mcq', 3, 'aux.contractions', { prompt: { bn: 'আবেদনপত্রে কোনটি সবচেয়ে উপযুক্ত?' }, options: ['I\'m writing to apply for the post.', 'I am writing to apply for the post.', 'Im writing to apply for the post.'], answer: 1, whyWrong: ['আনুষ্ঠানিক লেখায় পুরো রূপ।', null, 'apostrophe বাদ — ভুল।'] }, 'আবেদনপত্র আনুষ্ঠানিক লেখা, তাই ছোট রূপ না লিখে পুরো **I am** লেখাই সবচেয়ে উপযুক্ত। যেমন: I am waiting for your reply.'),
        q('mcq', 2, 'aux.contractions', { prompt: { en: '___ late again!', bn: '"তুমি আবার দেরি করেছ!"' }, options: ['Your', 'You\'re', 'Youre'], answer: 1, whyWrong: ['your মানে তোমার।', null, 'apostrophe লাগবে।'] }, 'এখানে বলা হচ্ছে "তুমি হলে দেরি", মানে you are, ছোট করে **You\'re**। Your মানে "তোমার"। যেমন: You\'re very kind.'),
        q('error', 2, 'aux.contractions', { prompt: TAP, segments: ['The company', 'has changed', 'it\'s name.'], wrong: 2, fix: 'its name.' }, 'নামটা company-র, মানে "তার", তাই **its** হবে। it\'s মানে it is বা it has, যা এখানে খাটে না। যেমন: The city has its own charm.'),
        q('error', 3, 'aux.contractions', { prompt: TAP, segments: ['Its', 'a beautiful', 'morning.'], wrong: 0, fix: 'It\'s' }, 'এখানে মানে "it is a beautiful morning", তাই apostrophe দিয়ে **It\'s** চাই। Its মানে "তার"। যেমন: It\'s a lovely day.'),
        q('error', 3, 'aux.contractions', { prompt: TAP, segments: ['Who\'s', 'pen is', 'this?'], wrong: 0, fix: 'Whose' }, 'pen-এর আগে "কার" বোঝাতে **Whose** বসে। Who\'s মানে who is, তাতে বাক্যটা অর্থহীন হয়। যেমন: Whose shoes are these?'),
        q('fill', 1, 'aux.contractions', { prompt: { en: '___ go to the park.', bn: '"চলো পার্কে যাই।" — let us-এর সংক্ষিপ্ত রূপ।' }, accept: ['Let\'s'] }, '"চলো" বলে প্রস্তাব দিতে let us বসে, ছোট করলে u বাদ গিয়ে apostrophe আসে: **Let\'s**। যেমন: Let\'s start the work.'),
        q('translate', 2, 'aux.contractions', { prompt: { bn: 'গাছটার সব পাতা ঝরে গেছে।' }, accept: ['The tree has lost all its leaves.', 'All the leaves of the tree have fallen.', 'The tree has shed all its leaves.'] }, 'পাতাগুলো গাছের, তাই "তার" বোঝাতে apostrophe ছাড়া **its**। গাছ একটা বলে সাধারণত **has lost** হয়। যেমন: The dog has hurt its leg.'),
        q('translate', 3, 'aux.contractions', { prompt: { bn: 'আমি এটা ভুলব না।' }, accept: ['I won\'t forget this.', 'I won\'t forget it.'] }, '"ভুলব না" ভবিষ্যতের না-বাচক কথা, তাই will not, ছোট রূপে **won\'t**। যেমন: I won\'t tell anyone.'),
      ],
    }),
  ],
};
