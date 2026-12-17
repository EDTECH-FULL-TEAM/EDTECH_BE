'use strict';

/**
 * L3-12 Using Must, Should and Would. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: necessity and prohibition (must, must not, have to; must for a sure guess), advice and duty
 * (should, ought to, should have + V3 for regret), would for politeness and imagined situations (Would you …?
 * I would …, if I were …), and would like / would rather. Conditionals in full: L3-18 and L4-08.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-12-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-12',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Must, should, would দিয়ে বাক্য: অবশ্যই করতে হবে / করা চলবে না (must, must not), উচিত (should, ought to, should have), ভদ্রতা ও কল্পনা (Would you…? I would…), আর চাওয়া ও পছন্দ (I would like…, I would rather…)।',
    en: 'Must, should and would for necessity, advice, politeness, imagined situations and wishes (would like, would rather).',
  },
  prerequisites: ['L1-12', 'L3-09', 'L3-11'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Necessity: must, must not', bn: 'অবশ্যই — must, must not' },
      minutes: 10,
      concepts: ['modal.must'],
      learn: '**must + V1** = অবশ্যই করতে হবে: You **must** wear a helmet. Candidates **must** bring their admit card. **must not (mustn\'t) + V1** = করা চলবে না, নিষেধ: You **must not** use mobile phones in the exam hall. আরেকটা কাজ — **প্রায় নিশ্চিত অনুমান**: He has worked all day; he **must** be tired. (ও নিশ্চয়ই ক্লান্ত।) must-এর অতীত রূপ নেই, তাই অতীতে **had to**।',
      why: 'পরীক্ষার নির্দেশিকা, অফিসের নোটিস, নিয়মের তালিকা — সবখানে must আর must not। আগের অধ্যায়ে শিখেছ don\'t have to মানে "দরকার নেই" — আর must not মানে "চলবে না"; দুটো গুলিয়ে ফেললে নির্দেশের অর্থ উল্টে যায়। আবার "He musts go", "You must to come", "Yesterday I must go" — খুব চেনা ভুল।',
      concept: `| বাংলা | ইংরেজি |
|---|---|
| তোমাকে **অবশ্যই** হেলমেট পরতে হবে। | You **must** wear a helmet. |
| পরীক্ষার হলে মোবাইল **চলবে না**। | You **must not** use mobiles in the hall. |
| ও **নিশ্চয়ই** ক্লান্ত। | He **must** be tired. |
| কাল আমাকে যেতে **হয়েছিল**। | I **had to** go yesterday. (must-এর অতীত নেই) |

**তিনটে না-বাচক, তিন অর্থ:**
- must not = নিষেধ (চলবে না)
- don't have to = দরকার নেই
- can't = পারবে না / অসম্ভব`,
      explain: `**must বনাম have to:**
| must | have to |
|---|---|
| বক্তার নিজের জোর বা লিখিত নিয়ম | বাইরের পরিস্থিতি, রুটিন |
| I **must** study harder. (নিজের সিদ্ধান্ত) | I **have to** wear a uniform. (অফিসের নিয়ম) |
| Passengers **must** carry ID. (নোটিস) | She **has to** catch the 7:10 train daily. |

অর্থ প্রায় এক; কিন্তু অতীত, ভবিষ্যৎ আর প্রশ্নে have to-ই সহজ: I **had to**, I **will have to**, **Do** I **have to**…?

**must not বনাম don't have to:**
- You **mustn't** tell anyone. = কাউকে বলা চলবে না।
- You **don't have to** tell anyone. = বলার দরকার নেই (চাইলে বলতে পারো)।

**অনুমানের must — প্রায় নিশ্চিত:**
- The light is on; she **must** be at home. (নিশ্চয়ই বাড়িতে)
- উল্টো অনুমান — **can't**: She **can't** be at home; her car is gone.

**গঠন:** must + V1 — s নয় (He musts ✗), to নয় (must to ✗)।

**মনে রাখার উপায়:** বাংলা বাক্যের শেষ শব্দগুলো দেখো — সেখানেই অর্থ লুকিয়ে থাকে। "অবশ্যই / নিশ্চয়ই" → must; "চলবে না" → must not; "দরকার নেই" → don't have to।

**পরীক্ষার ফাঁদ:** "Yesterday I must go to the bank." — must-এর অতীত নেই: **Yesterday I had to go to the bank.**`,
      rules: [
        { formula: 'must + V1 = অবশ্যই · must not + V1 = নিষেধ', note: 'must-এর পরে V1; s বা to নয়।' },
        { formula: 'past of must → had to · must be = নিশ্চয়ই', note: 'অতীতে had to; অনুমানে must be।' },
      ],
      examples: [
        ex('তোমাকে অবশ্যই হেলমেট পরতে হবে।', 'You must wear a helmet.', 'অবশ্যই — must।'),
        ex('পরীক্ষার্থীদের অবশ্যই প্রবেশপত্র আনতে হবে।', 'Candidates must bring their admit cards.', 'নির্দেশিকার ভাষা।'),
        ex('পরীক্ষার হলে মোবাইল ব্যবহার করা চলবে না।', 'You must not use mobile phones in the exam hall.', 'নিষেধ — must not।'),
        ex('সারাদিন খেটেছে, ও নিশ্চয়ই ক্লান্ত।', 'He has worked all day; he must be tired.', 'প্রায় নিশ্চিত অনুমান।'),
        ex('কাল আমাকে ব্যাংকে যেতে হয়েছিল।', 'I had to go to the bank yesterday.', 'must-এর অতীত — had to।'),
        ex('তোমাকে আসতে হবে না।', 'You don\'t have to come.', 'দরকার নেই — must not নয়।'),
      ],
      translate: [
        { bn: 'পরীক্ষার হলে মোবাইল ব্যবহার করা চলবে না।', en: 'You must not use mobile phones in the exam hall.', literal: 'Mobile use will not run in the exam hall.', note: 'নিষেধ — must not।' },
        { bn: 'সারাদিন খেটেছে, ও নিশ্চয়ই ক্লান্ত।', en: 'He has worked all day; he must be tired.', note: 'অনুমান — must be।' },
        { bn: 'তোমাকে অবশ্যই হেলমেট পরতে হবে।', en: 'You must wear a helmet.' },
        { bn: 'কাল আমাকে ব্যাংকে যেতে হয়েছিল।', en: 'I had to go to the bank yesterday.' },
      ],
      rightWrong: [
        { wrong: 'You must to wear a helmet.', right: 'You must wear a helmet.', why: 'must-এর পরে to নয়।' },
        { wrong: 'Yesterday I must go to the bank.', right: 'Yesterday I had to go to the bank.', why: 'must-এর অতীত নেই — had to।' },
        { wrong: 'He musts finish it today.', right: 'He must finish it today.', why: 'modal-এ s বসে না।' },
      ],
      mistakes: [
        { title: 'must not আর don\'t have to', body: '"সই করার দরকার নেই" → **You don\'t have to sign।** "সই করা চলবে না" → **You must not sign।** একটা ভুলে নির্দেশ উল্টে যায়।' },
        { title: 'অতীতে must', body: '**Last week I must work on Sunday.** ভুল — অতীতে **had to**: **Last week I had to work on Sunday.**' },
      ],
      realLife: 'পরীক্ষার নির্দেশিকা: **"Candidates must reach the centre by 10 am. They must not carry calculators. They do not have to bring a photo."**',
      revision: [
        'অবশ্যই — must + V1; নিষেধ — must not।',
        'দরকার নেই — don\'t have to (must not নয়)।',
        'নিশ্চয়ই — must be; অসম্ভব — can\'t be।',
        'অতীতে must নেই — had to।',
      ],
      items: [
        q('mcq', 1, 'modal.must', { prompt: { bn: '"তোমাকে অবশ্যই হেলমেট পরতে হবে।" — কোনটি?' }, options: ['You must to wear a helmet.', 'You must wear a helmet.', 'You musts wear a helmet.'], answer: 1, whyWrong: ['must-এর পরে to নয়।', null, 'modal-এ s নয়।'] }, 'must-এর পরে V1।'),
        q('mcq', 1, 'modal.must', { prompt: { en: 'You ___ use mobile phones in the exam hall.', bn: 'নিষেধ — "চলবে না"।' }, options: ['must not', 'don\'t have to', 'must'], answer: 0, whyWrong: [null, 'এর মানে দরকার নেই।', 'এর মানে অবশ্যই করবে।'] }, 'নিষেধ — must not।'),
        q('mcq', 2, 'modal.must', { prompt: { bn: '"কাল আমাকে ব্যাংকে যেতে হয়েছিল।" — কোনটি?' }, options: ['Yesterday I must go to the bank.', 'Yesterday I had to go to the bank.', 'Yesterday I must went to the bank.'], answer: 1, whyWrong: ['must-এর অতীত নেই।', null, 'must-এর পরে V2 নয়, আর অতীতও নয়।'] }, 'অতীতে had to।'),
        q('mcq', 2, 'modal.must', { prompt: { en: 'You ___ bring a pen. We will give you one.', bn: '"পেন আনার দরকার নেই।"' }, options: ['must not', 'don\'t have to', 'can\'t'], answer: 1, whyWrong: ['এর মানে আনা চলবে না।', null, 'এর মানে আনতে পারবে না।'] }, 'দরকার নেই — don\'t have to।'),
        q('mcq', 3, 'modal.must', { prompt: { en: 'The lights are on. She ___ be at home.', bn: '"ও নিশ্চয়ই বাড়িতে।"' }, options: ['must', 'can\'t', 'mustn\'t'], answer: 0, whyWrong: [null, 'এর মানে হতেই পারে না।', 'অনুমানে mustn\'t নয়।'] }, 'প্রায় নিশ্চিত — must be।'),
        q('mcq', 3, 'modal.must', { prompt: { en: 'Her car is not here. She ___ be at the office.', bn: '"ও অফিসে থাকতেই পারে না।"' }, options: ['must', 'can\'t', 'must not to'], answer: 1, whyWrong: ['এর মানে নিশ্চয়ই আছে।', null, 'to নয়, আর অর্থও নয়।'] }, 'অসম্ভব অনুমান — can\'t be।'),
        q('fill', 1, 'modal.must', { prompt: { en: 'Candidates ___ bring their admit cards.', bn: '"পরীক্ষার্থীদের অবশ্যই প্রবেশপত্র আনতে হবে।"' }, accept: ['must'] }, 'অবশ্যই — must।'),
        q('fill', 2, 'modal.must', { prompt: { en: 'He has walked ten kilometres. He ___ be very tired.', bn: '"ও নিশ্চয়ই খুব ক্লান্ত।"' }, accept: ['must'] }, 'নিশ্চিত অনুমান — must।'),
        q('error', 2, 'modal.must', { prompt: TAP, segments: ['All staff', 'must to sign', 'the register.'], wrong: 1, fix: 'must sign' }, 'must-এর পরে to নয়।'),
        q('error', 3, 'modal.must', { prompt: TAP, segments: ['Last Sunday', 'we must work', 'in the office.'], wrong: 1, fix: 'we had to work' }, 'অতীতে had to।'),
        q('correct', 2, 'modal.must', { prompt: { en: 'He musts finish the report today.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He must finish the report today.', 'He has to finish the report today.'] }, 'modal-এ s নয়।'),
        q('translate', 2, 'modal.must', { prompt: { bn: 'তোমাকে অবশ্যই হেলমেট পরতে হবে।' }, accept: ['You must wear a helmet.', 'You have to wear a helmet.', 'You must wear helmet.', 'You must put on a helmet.'] }, 'অবশ্যই — must + V1।'),
        q('translate', 3, 'modal.must', { prompt: { bn: 'পরীক্ষার হলে মোবাইল ব্যবহার করা চলবে না।' }, accept: ['You must not use mobile phones in the exam hall.', 'You must not use mobiles in the exam hall.', 'You must not use a mobile phone in the exam hall.', 'Mobile phones must not be used in the exam hall.', 'You must not use mobile phones in the examination hall.', 'Candidates must not use mobile phones in the exam hall.', 'You can\'t use mobile phones in the exam hall.', 'Do not use mobile phones in the exam hall.'] }, 'নিষেধ — must not।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Advice: should, ought to, should have', bn: 'উচিত — should, ought to, should have' },
      minutes: 10,
      concepts: ['modal.should'],
      learn: 'পরামর্শ বা কর্তব্য — বাংলার "**উচিত**" — ইংরেজিতে **should + V1**: You **should** drink more water. We **should** respect our elders. **ought to + V1** একই অর্থ, একটু আনুষ্ঠানিক: You **ought to** apologise. না-বাচক: You **shouldn\'t** waste food. আর অতীতে যা করা উচিত ছিল কিন্তু হয়নি — আক্ষেপ — **should have + V3**: You **should have** told me. (আমাকে বলা উচিত ছিল।)',
      why: 'রচনা, চিঠি আর প্রবন্ধে পরামর্শ দিতে should সবচেয়ে বেশি লাগে — "We should plant more trees. The government should take steps." আবার "উচিত ছিল" বলতে ছাত্রছাত্রীরা লেখে "You should told me" বা "You should tell me yesterday" — ভুল। must আর should-এর জোরের তফাতও বোঝা দরকার।',
      concept: `| বাংলা | ইংরেজি |
|---|---|
| তোমার আরও জল খাওয়া **উচিত**। | You **should** drink more water. |
| খাবার নষ্ট করা **উচিত নয়**। | You **shouldn't** waste food. |
| তোমার ক্ষমা চাওয়া **উচিত**। | You **ought to** apologise. |
| আমাকে বলা **উচিত ছিল**। | You **should have told** me. |

**জোরের সিঁড়ি:**
should (পরামর্শ) < must (অবশ্যই) — You **should** see a doctor. / You **must** see a doctor at once.`,
      explain: `**"আমার / তোমার…উচিত" — কর্তা মানুষটা:**
বাংলায় "তোমার উচিত" — "তোমার" দেখে "Your should" লেখা চলে না। ইংরেজিতে কর্তা **you**: You should…

**should — নানা কাজ:**
| কাজ | উদাহরণ |
|---|---|
| পরামর্শ | You **should** take rest. |
| কর্তব্য | Citizens **should** vote. |
| প্রত্যাশা | The bus **should** arrive soon. (আসার কথা) |
| প্রশ্নে পরামর্শ চাওয়া | What **should** I do? / **Should** I call him? |

**ought to:** গঠনে to থাকে — You **ought to** go (ought go ✗)। না-বাচক: ought **not** to।

**should have + V3 — যা হয়নি, তা নিয়ে আক্ষেপ / সমালোচনা:**
- I **should have studied** harder. (আরও পড়া উচিত ছিল — পড়িনি)
- You **shouldn't have said** that. (ওটা বলা উচিত হয়নি — বলেছ)
- should have-এর পরে সবসময় **V3**: should have **gone** (should have went ✗)

**রচনায় পরামর্শ:** প্রবন্ধের শেষ অনুচ্ছেদে সমাধান বা পরামর্শ লিখতে should সবচেয়ে কাজের শব্দ — The government **should** build more schools. People **should** not throw plastic on the roads.

**মনে রাখার উপায়:** বাংলায় "উচিত" শব্দটা খোঁজো, তারপর দেখো তার পরে "ছিল" বা "নয়" আছে কিনা। "উচিত" → should + V1; "উচিত ছিল" → should have + V3; "উচিত নয়" → shouldn't + V1।

**পরীক্ষার ফাঁদ:** "You should told me." → **You should have told me.**`,
      rules: [
        { formula: 'should / ought to + V1 = উচিত', note: 'পরামর্শ ও কর্তব্য; ought-এর সঙ্গে to।' },
        { formula: 'should have + V3 = উচিত ছিল (কিন্তু হয়নি)', note: 'অতীতের আক্ষেপ বা সমালোচনা।' },
      ],
      examples: [
        ex('তোমার আরও জল খাওয়া উচিত।', 'You should drink more water.', '"তোমার" থেকে কর্তা you।'),
        ex('খাবার নষ্ট করা উচিত নয়।', 'We shouldn\'t waste food.', 'উচিত নয় — shouldn\'t।'),
        ex('তোমার ক্ষমা চাওয়া উচিত।', 'You ought to apologise.', 'ought-এর সঙ্গে to।'),
        ex('আমার আরও পড়া উচিত ছিল।', 'I should have studied harder.', 'আক্ষেপ — should have + V3।'),
        ex('ওটা বলা তোমার উচিত হয়নি।', 'You shouldn\'t have said that.', 'বলেছ — উচিত হয়নি।'),
        ex('আমি কী করব?', 'What should I do?', 'পরামর্শ চাওয়া।'),
      ],
      translate: [
        { bn: 'তোমার আরও জল খাওয়া উচিত।', en: 'You should drink more water.', literal: 'Your should drink more water.', note: 'কর্তা you।' },
        { bn: 'আমাকে বলা উচিত ছিল।', en: 'You should have told me.', literal: 'You should told me.', note: 'উচিত ছিল — should have + V3।' },
        { bn: 'সরকারের আরও স্কুল তৈরি করা উচিত।', en: 'The government should build more schools.' },
        { bn: 'আমি কি ওকে ফোন করব?', en: 'Should I call him?' },
      ],
      rightWrong: [
        { wrong: 'You should told me.', right: 'You should have told me.', why: 'উচিত ছিল — should have + V3।' },
        { wrong: 'You ought go now.', right: 'You ought to go now.', why: 'ought-এর সঙ্গে to লাগে।' },
        { wrong: 'He should has gone.', right: 'He should have gone.', why: 'modal-এর পরে have, has নয়।' },
      ],
      mistakes: [
        { title: '"উচিত ছিল"-তে V2', body: '**I should went. She should called.** ভুল — **I should have gone. She should have called।** should-এর পরে have + V3।' },
        { title: 'should have-এর বদলে should has', body: 'he / she হলেও modal-এর পরে **have**: **He should have come** (should has ✗)।' },
      ],
      realLife: 'রচনার শেষ অনুচ্ছেদে: **"We should save water. The municipality should repair leaking pipes. We should have started earlier, but it is not too late."**',
      revision: [
        'উচিত — should / ought to + V1।',
        'উচিত নয় — shouldn\'t + V1।',
        'উচিত ছিল — should have + V3।',
        'should-এর চেয়ে must বেশি জোরালো।',
      ],
      items: [
        q('mcq', 1, 'modal.should', { prompt: { bn: '"তোমার আরও জল খাওয়া উচিত।" — কোনটি?' }, options: ['Your should drink more water.', 'You should drink more water.', 'You should drinks more water.'], answer: 1, whyWrong: ['কর্তা you।', null, 'should-এর পরে V1।'] }, 'উচিত — should + V1।'),
        q('mcq', 1, 'modal.should', { prompt: { en: 'We ___ waste food.', bn: '"খাবার নষ্ট করা উচিত নয়।"' }, options: ['shouldn\'t', 'should', 'don\'t should'], answer: 0, whyWrong: [null, 'এটা হ্যাঁ-বাচক।', 'modal-এর সঙ্গে do নয়।'] }, 'উচিত নয় — shouldn\'t।'),
        q('mcq', 2, 'modal.should', { prompt: { bn: '"আমাকে বলা উচিত ছিল।" — কোনটি?' }, options: ['You should told me.', 'You should have told me.', 'You should have tell me.'], answer: 1, whyWrong: ['উচিত ছিল — have + V3।', null, 'have-এর পরে V3।'] }, 'উচিত ছিল — should have + V3।'),
        q('mcq', 2, 'modal.should', { prompt: { en: 'You ___ apologise to her.', bn: '"তোমার ওর কাছে ক্ষমা চাওয়া উচিত।"' }, options: ['ought', 'ought to', 'ought to be'], answer: 1, whyWrong: ['ought-এর সঙ্গে to লাগে।', null, 'be লাগবে না।'] }, 'ought to + V1 — এই নিয়ম।'),
        q('mcq', 3, 'modal.should', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He should has come earlier.', 'He should have come earlier.', 'He should came earlier.'], answer: 1, whyWrong: ['modal-এর পরে have।', null, 'উচিত ছিল — have + V3।'] }, 'should have + V3 — এই নিয়ম।'),
        q('mcq', 3, 'modal.should', { prompt: { bn: 'কোন বাক্যটা সবচেয়ে জোরালো (না করলেই নয়)?' }, options: ['You should see a doctor.', 'You must see a doctor at once.', 'You could see a doctor.'], answer: 1, whyWrong: ['পরামর্শ — কম জোর।', null, 'শুধু একটা সম্ভাবনা।'] }, 'must — should-এর চেয়ে জোরালো।'),
        q('fill', 1, 'modal.should', { prompt: { en: 'What ___ I do now?', bn: '"আমি এখন কী করব?" (পরামর্শ চাওয়া)' }, accept: ['should', 'shall'] }, 'পরামর্শ চাওয়া — should।'),
        q('fill', 2, 'modal.should', { prompt: { en: 'I should have ___ harder. (study)', bn: '"আমার আরও পড়া উচিত ছিল।"' }, accept: ['studied', 'worked'] }, 'should have + V3 — এই নিয়ম।'),
        q('error', 2, 'modal.should', { prompt: TAP, segments: ['You', 'ought respect', 'your elders.'], wrong: 1, fix: 'ought to respect' }, 'ought-এর সঙ্গে to।'),
        q('error', 3, 'modal.should', { prompt: TAP, segments: ['She', 'should have went', 'to the doctor.'], wrong: 1, fix: 'should have gone' }, 'have-এর পরে V3 (gone)।'),
        q('correct', 2, 'modal.should', { prompt: { en: 'You should called me.', bn: 'বাক্যটি ঠিক করে লেখো ("ফোন করা উচিত ছিল")।' }, accept: ['You should have called me.', 'You should have phoned me.'] }, 'উচিত ছিল — should have + V3।'),
        q('translate', 2, 'modal.should', { prompt: { bn: 'আমি কি ওকে ফোন করব?' }, accept: ['Should I call him?', 'Should I call her?', 'Shall I call him?', 'Shall I call her?', 'Should I phone him?', 'Should I phone her?', 'Shall I phone him?', 'Shall I phone her?'] }, 'পরামর্শ চাওয়া — Should I।'),
        q('translate', 3, 'modal.should', { prompt: { bn: 'সরকারের আরও স্কুল তৈরি করা উচিত।' }, accept: ['The government should build more schools.', 'The government ought to build more schools.', 'The government should set up more schools.', 'The government should construct more schools.', 'The government should open more schools.', 'Government should build more schools.'] }, 'উচিত — should + V1।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Would: politeness and imagined situations', bn: 'Would — ভদ্রতা আর কল্পনা' },
      minutes: 12,
      concepts: ['modal.would'],
      learn: '**would + V1**-এর দুটো প্রধান কাজ। **এক — খুব ভদ্র অনুরোধ:** **Would you** help me, please? **Would you mind** waiting? **দুই — কল্পনা, যা বাস্তবে নেই:** **If I were** rich, I **would** build a school. (যদি আমি ধনী হতাম, একটা স্কুল বানাতাম।) I **would** never do that. (আমি কখনও তা করতাম না।) এ ছাড়া অতীতের অভ্যাস: As a child, I **would** go fishing every Sunday.',
      why: 'চিঠি, ইমেল আর ইন্টারভিউতে "Would you…?" সবচেয়ে ভদ্র রূপ। রচনায় কল্পনার বাক্য ("If I were the Chief Minister…", "If I had wings…") খুব জনপ্রিয় বিষয়। ছাত্রছাত্রীরা লেখে "If I am rich, I will…" (বাস্তব সম্ভাবনার রূপ) বা "If I was…I would helped" — ভুল ছাঁচ। আবার "Would you mind to wait?" — mind-এর পরে -ing লাগে।',
      concept: `**১. ভদ্র অনুরোধ (সবচেয়ে ভদ্র):**
Can you…? < Could you…? < **Would you…?** / **Would you mind + -ing?**

**২. কল্পনা — "যদি…হতাম, তবে…করতাম":**
If + কর্তা + **V2 / were**, কর্তা + **would + V1**
- If I **were** rich, I **would build** a school.
- If I **had** wings, I **would fly**.

**৩. অতীতের অভ্যাস:** "আমরা রোজ পুকুরে সাঁতার কাটতাম" → We **would** swim in the pond every day.`,
      explain: `**Would you mind + -ing:**
- **Would you mind waiting** a few minutes? (একটু অপেক্ষা করতে আপত্তি আছে?)
- উত্তরে **No, not at all** = আপত্তি নেই, করছি! (Yes বললে মানে আপত্তি আছে।)
- mind-এর পরে to নয়: Would you mind **to wait** ✗

**কল্পনার বাক্য — বাংলা "-তাম":**
| বাংলা | ইংরেজি |
|---|---|
| আমি তোমার জায়গায় হলে যেতাম। | If I **were** you, I **would** go. |
| টাকা থাকলে একটা বাড়ি কিনতাম। | If I **had** money, I **would buy** a house. |
| আমি মুখ্যমন্ত্রী হলে গ্রামে রাস্তা বানাতাম। | If I **were** the Chief Minister, I **would build** roads in villages. |

**নিয়ম:**
- if-অংশে **V2** (বা be হলে সবার জন্য **were**) — অর্থ এখনকার, কিন্তু রূপ অতীতের।
- অন্য অংশে **would + V1** (would built ✗)।
- if-অংশে would নয়: If I **would be** rich ✗

**would বনাম will:**
- If it **rains**, I **will** stay home. (বাস্তব সম্ভাবনা — L3-18)
- If I **were** a bird, I **would** fly. (অসম্ভব কল্পনা)

**মনে রাখার উপায়:** কল্পনার বাক্য চেনার সহজ উপায় — বাংলার "-তাম" (করতাম, যেতাম, কিনতাম) কল্পনায় → would + V1; আর "যদি…হতাম" → If I were।

**পরীক্ষার ফাঁদ:** "If I was you" — আনুষ্ঠানিক লেখায় **If I were you**।`,
      rules: [
        { formula: 'Would you + V1 …? · Would you mind + verb-ing …?', note: 'সবচেয়ে ভদ্র অনুরোধ; mind-এর পরে -ing।' },
        { formula: 'If + V2 / were …, subject + would + V1', note: 'কল্পনা — "যদি…হতাম, তবে…করতাম"।' },
      ],
      examples: [
        ex('একটু সাহায্য করবেন?', 'Would you help me, please?', 'খুব ভদ্র অনুরোধ।'),
        ex('কয়েক মিনিট অপেক্ষা করতে আপত্তি আছে?', 'Would you mind waiting a few minutes?', 'mind-এর পরে -ing।'),
        ex('আমি তোমার জায়গায় হলে যেতাম।', 'If I were you, I would go.', 'কল্পনা — were আর would।'),
        ex('টাকা থাকলে একটা বাড়ি কিনতাম।', 'If I had money, I would buy a house.', 'if-অংশে V2।'),
        ex('আমি কখনও তা করতাম না।', 'I would never do that.', 'কল্পনায় would।'),
        ex('ছোটবেলায় আমরা রোজ পুকুরে সাঁতার কাটতাম।', 'As children, we would swim in the pond every day.', 'অতীতের অভ্যাস।'),
      ],
      translate: [
        { bn: 'আমি তোমার জায়গায় হলে যেতাম।', en: 'If I were you, I would go.', literal: 'If I am in your place, I will go.', note: 'কল্পনা — were + would।' },
        { bn: 'কয়েক মিনিট অপেক্ষা করতে আপত্তি আছে?', en: 'Would you mind waiting a few minutes?', note: 'mind-এর পরে -ing।' },
        { bn: 'টাকা থাকলে একটা বাড়ি কিনতাম।', en: 'If I had money, I would buy a house.' },
        { bn: 'আমার ডানা থাকলে আমি উড়তাম।', en: 'If I had wings, I would fly.' },
      ],
      rightWrong: [
        { wrong: 'Would you mind to wait?', right: 'Would you mind waiting?', why: 'mind-এর পরে -ing।' },
        { wrong: 'If I would be rich, I would help the poor.', right: 'If I were rich, I would help the poor.', why: 'if-অংশে would নয় — were।' },
        { wrong: 'If I had money, I would bought a car.', right: 'If I had money, I would buy a car.', why: 'would-এর পরে V1।' },
      ],
      mistakes: [
        { title: 'কল্পনায় will', body: '"আমি পাখি হলে উড়তাম" → **If I am a bird, I will fly** ভুল — এটা অসম্ভব কল্পনা: **If I were a bird, I would fly।**' },
        { title: 'Would you mind-এর উত্তরে Yes', body: '"Would you mind closing the door?" — রাজি হলে বলো **No, not at all** বা **Of course not**। "Yes" মানে "হ্যাঁ, আপত্তি আছে"!' },
      ],
      realLife: 'রচনা "If I were the Chief Minister": **"If I were the Chief Minister, I would build roads in every village. I would open more health centres, and I would make education free."**',
      revision: [
        'সবচেয়ে ভদ্র: Would you…? / Would you mind + -ing?',
        'কল্পনা: If + V2 / were, would + V1।',
        'if-অংশে would নয়; If I were you।',
        'বাংলার "-তাম" কল্পনায় → would।',
      ],
      items: [
        q('mcq', 1, 'modal.would', { prompt: { bn: '"কয়েক মিনিট অপেক্ষা করতে আপত্তি আছে?" — কোনটি?' }, options: ['Would you mind to wait a few minutes?', 'Would you mind waiting a few minutes?', 'Would you mind wait a few minutes?'], answer: 1, whyWrong: ['mind-এর পরে to নয়।', null, 'mind-এর পরে -ing।'] }, 'mind-এর পরে -ing।'),
        q('mcq', 1, 'modal.would', { prompt: { en: 'If I were you, I ___ go.', bn: '"আমি তোমার জায়গায় হলে যেতাম।"' }, options: ['will', 'would', 'am'], answer: 1, whyWrong: ['কল্পনা — will নয়।', null, 'অর্থহীন।'] }, 'কল্পনা — would।'),
        q('mcq', 2, 'modal.would', { prompt: { bn: '"টাকা থাকলে একটা বাড়ি কিনতাম।" — কোনটি?' }, options: ['If I have money, I will buy a house.', 'If I had money, I would buy a house.', 'If I would have money, I would buy a house.'], answer: 1, whyWrong: ['এটা বাস্তব সম্ভাবনা, কল্পনা নয়।', null, 'if-অংশে would নয়।'] }, 'if + V2, would + V1 — এই নিয়ম।'),
        q('mcq', 2, 'modal.would', { prompt: { en: '"Would you mind closing the door?" — রাজি হলে ঠিক উত্তর:', bn: 'ঠিক উত্তর বাছো।' }, options: ['Yes, I would.', 'No, not at all.', 'Yes, I mind.'], answer: 1, whyWrong: ['এর মানে আপত্তি আছে।', null, 'এর মানে আপত্তি আছে।'] }, 'No, not at all — আপত্তি নেই।'),
        q('mcq', 3, 'modal.would', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['If I had wings, I would flew.', 'If I had wings, I would fly.', 'If I have wings, I would fly.'], answer: 1, whyWrong: ['would-এর পরে V1।', null, 'কল্পনায় if-অংশে V2।'] }, 'would + V1, if + V2 — এই নিয়ম।'),
        q('mcq', 3, 'modal.would', { prompt: { bn: '"ছোটবেলায় আমরা রোজ পুকুরে সাঁতার কাটতাম।" — কোনটি সবচেয়ে ঠিক?' }, options: ['As children, we would swim in the pond every day.', 'As children, we will swim in the pond every day.', 'As children, we would swam in the pond every day.'], answer: 0, whyWrong: [null, 'অতীতের অভ্যাস — will নয়।', 'would-এর পরে V1।'] }, 'অতীতের অভ্যাস — would + V1।'),
        q('fill', 1, 'modal.would', { prompt: { en: '___ you help me, please?', bn: '"একটু সাহায্য করবেন?" (খুব ভদ্র)' }, accept: ['Would', 'Could', 'Can', 'Will'] }, 'খুব ভদ্র — Would you।'),
        q('fill', 2, 'modal.would', { prompt: { en: 'If I ___ rich, I would build a school.', bn: '"আমি ধনী হলে একটা স্কুল বানাতাম।"' }, accept: ['were', 'was'] }, 'কল্পনায় were।'),
        q('error', 2, 'modal.would', { prompt: TAP, segments: ['If I', 'would be', 'the Prime Minister, I would help farmers.'], wrong: 1, fix: 'were' }, 'if-অংশে would নয় — were।'),
        q('error', 3, 'modal.would', { prompt: TAP, segments: ['If she had time,', 'she would helped', 'us.'], wrong: 1, fix: 'she would help' }, 'would-এর পরে V1।'),
        q('correct', 2, 'modal.would', { prompt: { en: 'Would you mind to open the window?', bn: 'অনুরোধটি ঠিক করে লেখো।' }, accept: ['Would you mind opening the window?'] }, 'mind + -ing — এই নিয়ম।'),
        q('translate', 2, 'modal.would', { prompt: { bn: 'আমার ডানা থাকলে আমি উড়তাম।' }, accept: ['If I had wings, I would fly.', 'I would fly if I had wings.', 'If I had wings, I would fly in the sky.'] }, 'if + V2, would + V1 — এই নিয়ম।'),
        q('translate', 3, 'modal.would', { prompt: { bn: 'আমি তোমার জায়গায় হলে চাকরিটা নিতাম।' }, accept: ['If I were you, I would take the job.', 'If I were you, I would accept the job.', 'If I were in your place, I would take the job.', 'If I were in your place, I would accept the job.', 'I would take the job if I were you.', 'I would accept the job if I were you.', 'If I was you, I would take the job.', 'If I were you, I would take the offer.'] }, 'If I were you + would + V1 — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Would like, would rather', bn: 'চাওয়া ও পছন্দ — would like, would rather' },
      minutes: 10,
      concepts: ['modal.would_like'],
      learn: 'ভদ্রভাবে কিছু **চাইতে** — **would like** (= want, কিন্তু ভদ্র): I **would like** a cup of tea. I **would like to** apply for the post. আর দুটোর মধ্যে **একটা বেশি পছন্দ** বলতে — **would rather + V1**: I **would rather** walk. (বরং হেঁটে যাব।) I **would rather** stay home **than** go out. সংক্ষেপে: I\'d like, I\'d rather।',
      why: 'দোকান, রেস্তোরাঁ, অফিস, আবেদনপত্র — "I want" অনেক সময় রূঢ় শোনায়; "I would like" ভদ্র। আবেদনপত্রের প্রথম লাইনই প্রায়ই "I would like to apply for the post of…"। আবার "I like to have tea" (সাধারণত ভালো লাগে) আর "I would like to have tea" (এখন চাই) — অর্থ আলাদা। আর would rather-এর পরে to বসানো ("I would rather to walk") খুব চেনা ভুল।',
      concept: `| বাংলা | ইংরেজি |
|---|---|
| আমি এক কাপ চা নেব / চাই। | I **would like** a cup of tea. |
| আমি পদটির জন্য আবেদন করতে চাই। | I **would like to** apply for the post. |
| আপনি কি চা খাবেন? | **Would you like** some tea? |
| আমি বরং হেঁটে যাব। | I **would rather** walk. |
| বেরোনোর চেয়ে বাড়িতে থাকাই ভালো। | I **would rather** stay home **than** go out. |

**গঠন:**
- would like + **বিশেষ্য** / would like **to + V1**
- would rather + **V1** (to নয়) … than + V1`,
      explain: `**like বনাম would like:**
| বাক্য | অর্থ |
|---|---|
| I **like** tea. | চা আমার ভালো লাগে (সাধারণভাবে)। |
| I **would like** tea. | আমি (এখন) চা চাই। |
| Do you **like** swimming? | সাঁতার ভালো লাগে? |
| **Would you like** to swim? | সাঁতার কাটতে চাও (এখন)? |

**Would you like…? — প্রস্তাব / আমন্ত্রণ:**
- **Would you like** some water? — Yes, please. / No, thank you.
- **Would you like to** join us for dinner?

**would rather — দুটোর মধ্যে বাছাই:**
- I **would rather** take the bus. (rather to take ✗ · rather taking ✗)
- না-বাচক: I **would rather not** go. (would not rather ✗)
- than দিয়ে তুলনা: She **would rather** read **than** watch TV.
- প্রশ্নে: **Would you rather** stay or leave?

**আবেদনপত্রে ও ইমেলে:** সরকারি দপ্তরে চিঠি লেখার সময় এই তিনটে বাক্য প্রায় মুখস্থ রাখার মতো —
- I **would like to** apply for the post of Clerk.
- I **would like to** inform you that…
- I **would like to** request leave for two days.

**মনে রাখার উপায়:** দোকানে বা অফিসে কিছু চাইতে হলে want-এর বদলে would like বলো। like-এর আগে would বসালে "ভালো লাগে" থেকে "চাই" হয়ে যায়; rather-এর পরে খালি V1 — যেমন অন্য modal-এর পরে।

**পরীক্ষার ফাঁদ:** "I would rather to stay at home." → **I would rather stay at home.** এখানে to বসালে পুরো বাক্যটাই ভুল ধরা হয়।`,
      rules: [
        { formula: 'would like + noun / would like to + V1', note: 'ভদ্রভাবে চাওয়া — want-এর চেয়ে ভদ্র।' },
        { formula: 'would rather + V1 (+ than + V1) · would rather not + V1', note: 'বেশি পছন্দ — to নয়।' },
      ],
      examples: [
        ex('আমি এক কাপ চা নেব।', 'I would like a cup of tea.', 'ভদ্রভাবে চাওয়া।'),
        ex('আমি করণিক পদের জন্য আবেদন করতে চাই।', 'I would like to apply for the post of Clerk.', 'আবেদনপত্রের শুরু।'),
        ex('আপনি কি একটু জল খাবেন?', 'Would you like some water?', 'প্রস্তাব।'),
        ex('আমি বরং হেঁটে যাব।', 'I would rather walk.', 'rather-এর পরে V1।'),
        ex('বেরোনোর চেয়ে বাড়িতে থাকাই ভালো।', 'I would rather stay home than go out.', 'than দিয়ে তুলনা।'),
        ex('আমি বরং না যাই।', 'I would rather not go.', 'না-বাচক — rather not।'),
      ],
      translate: [
        { bn: 'আমি করণিক পদের জন্য আবেদন করতে চাই।', en: 'I would like to apply for the post of Clerk.', literal: 'I want apply for Clerk post.', note: 'আবেদনে would like to।' },
        { bn: 'আমি বরং বাসে যাব।', en: 'I would rather take the bus.', note: 'rather-এর পরে V1।' },
        { bn: 'আপনি কি চা খাবেন?', en: 'Would you like some tea?' },
        { bn: 'আমি বরং না যাই।', en: 'I would rather not go.' },
      ],
      rightWrong: [
        { wrong: 'I would rather to walk.', right: 'I would rather walk.', why: 'rather-এর পরে to নয়।' },
        { wrong: 'I would like apply for the post.', right: 'I would like to apply for the post.', why: 'like-এর পরে ক্রিয়া হলে to লাগে।' },
        { wrong: 'I would not rather go.', right: 'I would rather not go.', why: 'না-বাচকে rather not।' },
      ],
      mistakes: [
        { title: 'like আর would like গুলিয়ে ফেলা', body: 'ওয়েটার "What would you like?" জিজ্ঞেস করলে **I like coffee** নয় — বলো **I would like a coffee, please।** like মানে সাধারণভাবে ভালো লাগা।' },
        { title: 'rather-এর পরে to / -ing', body: '**I would rather to wait. I would rather waiting.** ভুল — **I would rather wait।**' },
      ],
      realLife: 'আবেদনপত্রের প্রথম লাইন: **"Sir, I would like to apply for the post of Group D staff advertised in the newspaper. I would like to submit the following details."**',
      revision: [
        'ভদ্রভাবে চাওয়া — would like (+ to + V1)।',
        'Would you like…? — প্রস্তাব।',
        'বেশি পছন্দ — would rather + V1 (+ than)।',
        'না-বাচক — would rather not।',
      ],
      items: [
        q('mcq', 1, 'modal.would_like', { prompt: { bn: 'ওয়েটারকে ভদ্রভাবে: "আমি এক কাপ চা নেব।"' }, options: ['I like a cup of tea.', 'I would like a cup of tea.', 'I would like to a cup of tea.'], answer: 1, whyWrong: ['এর মানে চা ভালো লাগে।', null, 'বিশেষ্যর আগে to নয়।'] }, 'চাওয়া — would like।'),
        q('mcq', 1, 'modal.would_like', { prompt: { bn: '"আমি বরং হেঁটে যাব।" — কোনটি?' }, options: ['I would rather walk.', 'I would rather to walk.', 'I would rather walking.'], answer: 0, whyWrong: [null, 'rather-এর পরে to নয়।', 'rather-এর পরে -ing নয়।'] }, 'rather-এর পরে V1।'),
        q('mcq', 2, 'modal.would_like', { prompt: { en: 'I would like ___ for the post of Clerk.', bn: 'ঠিক রূপ বাছো।' }, options: ['apply', 'to apply', 'applying'], answer: 1, whyWrong: ['like-এর পরে ক্রিয়া হলে to।', null, 'would like-এর পরে to + V1।'] }, 'would like to + V1 — এই নিয়ম।'),
        q('mcq', 2, 'modal.would_like', { prompt: { bn: '"আমি বরং না যাই।" — কোনটি?' }, options: ['I would not rather go.', 'I would rather not go.', 'I would rather not to go.'], answer: 1, whyWrong: ['না-বাচকে rather not।', null, 'to নয়।'] }, 'না-বাচক — rather not + V1।'),
        q('mcq', 3, 'modal.would_like', { prompt: { bn: 'কোন বাক্যের অর্থ "সাঁতার কাটতে আমার ভালো লাগে" (সাধারণভাবে)?' }, options: ['I would like to swim.', 'I like swimming.', 'I would rather swim.'], answer: 1, whyWrong: ['এর মানে এখন সাঁতার কাটতে চাই।', null, 'এর মানে অন্যটার চেয়ে সাঁতার বেশি পছন্দ।'] }, 'সাধারণ ভালো লাগা — like।'),
        q('mcq', 3, 'modal.would_like', { prompt: { en: 'She would rather read ___ watch TV.', bn: 'ঠিক শব্দ বাছো।' }, options: ['then', 'than', 'that'], answer: 1, whyWrong: ['then মানে তারপর।', null, 'তুলনায় that নয়।'] }, 'তুলনায় than।'),
        q('fill', 1, 'modal.would_like', { prompt: { en: '___ you like some water?', bn: '"আপনি কি একটু জল খাবেন?"' }, accept: ['Would'] }, 'প্রস্তাব — Would you like।'),
        q('fill', 2, 'modal.would_like', { prompt: { en: 'I would rather stay home ___ go out.', bn: '"বেরোনোর চেয়ে বাড়িতে থাকাই ভালো।"' }, accept: ['than'] }, 'তুলনায় than।'),
        q('error', 2, 'modal.would_like', { prompt: TAP, segments: ['I would rather', 'to take', 'the bus.'], wrong: 1, fix: 'take' }, 'rather-এর পরে to নয়।'),
        q('error', 3, 'modal.would_like', { prompt: TAP, segments: ['I would like', 'inform you', 'that I will be absent tomorrow.'], wrong: 1, fix: 'to inform you' }, 'would like to + V1 — এই নিয়ম।'),
        q('correct', 2, 'modal.would_like', { prompt: { en: 'I would like apply for leave.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I would like to apply for leave.'] }, 'would like to + V1 — এই নিয়ম।'),
        q('translate', 2, 'modal.would_like', { prompt: { bn: 'আপনি কি চা খাবেন?' }, accept: ['Would you like some tea?', 'Would you like tea?', 'Would you like a cup of tea?', 'Would you like to have some tea?', 'Would you like to have tea?', 'Would you like to have a cup of tea?'] }, 'প্রস্তাব — Would you like।'),
        q('translate', 3, 'modal.would_like', { prompt: { bn: 'আমি বরং বাসে যাব।' }, accept: ['I would rather take the bus.', 'I would rather go by bus.', 'I\'d rather take the bus.', 'I\'d rather go by bus.', 'I would rather travel by bus.', 'I would rather catch the bus.'] }, 'would rather + V1 — এই নিয়ম।'),
      ],
    }),
  ],
};
