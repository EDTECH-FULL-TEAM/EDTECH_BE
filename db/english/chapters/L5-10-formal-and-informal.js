'use strict';

/**
 * L5-10 Formal and Informal English. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: register — choosing words for the reader (friend, teacher, officer); contractions, slang and text-speak
 * and where they do not belong; and formal equivalents for official writing (get → receive, ask for → request,
 * help → assist, sorry → regret), with polite request forms.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'অনানুষ্ঠানিক অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L5-10-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L5-10',
  level: 5,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'আনুষ্ঠানিক আর অনানুষ্ঠানিক ইংরেজি: পাঠক কে দেখে ভাষা বাছাই (register); সংক্ষিপ্ত রূপ (don\'t), কথ্য শব্দ (gonna, guys) আর মেসেজের ভাষা কোথায় চলে না; আর সরকারি লেখার আনুষ্ঠানিক শব্দ (receive, request, assist, regret) ও ভদ্র অনুরোধের গঠন।',
    en: 'Formal and informal English: register, contractions and slang, and formal equivalents for official writing.',
  },
  prerequisites: ['L5-05', 'L5-09'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Register: who is reading?', bn: 'Register — পাঠক কে?' },
      minutes: 12,
      concepts: ['register.basics'],
      learn: '**Register** মানে পাঠক বা শ্রোতা অনুযায়ী ভাষার আনুষ্ঠানিকতা। বাংলায় যেমন বন্ধুকে "তুই", বড়দের "আপনি" — ইংরেজিতে সর্বনাম একই (you), কিন্তু **শব্দ আর গঠন** বদলায়। **অনানুষ্ঠানিক** (বন্ধু, পরিবার): ছোট বাক্য, সংক্ষিপ্ত রূপ, phrasal verb, idiom — "Thanks a lot! Can\'t wait to see you." **আনুষ্ঠানিক** (অফিসার, প্রধান শিক্ষক, অচেনা মানুষ): পূর্ণ রূপ, এক শব্দের আনুষ্ঠানিক ক্রিয়া, ভদ্র অনুরোধ — "Thank you very much. I look forward to meeting you." **নিরপেক্ষ** (শিক্ষক, সহকর্মী): মাঝামাঝি।',
      why: 'পরীক্ষার letter writing-এ formal letter আর informal letter-এর নম্বর আলাদা নিয়মে দেওয়া হয় — ভুল register-এ লিখলে বিষয় ঠিক থাকলেও নম্বর কাটে। বাস্তবে অফিসের ইমেলে "Hey, send me the file ASAP" লিখলে অভদ্র শোনায়, আবার বন্ধুকে "I hereby inform you" লিখলে হাস্যকর।',
      concept: `**তিন স্তর**

| স্তর | কাকে | বৈশিষ্ট্য | উদাহরণ |
|---|---|---|---|
| অনানুষ্ঠানিক | বন্ধু, পরিবার | সংক্ষিপ্ত রূপ, phrasal verb, idiom | Hi Rina! Thanks a lot for the gift. |
| নিরপেক্ষ | শিক্ষক, সহকর্মী | পূর্ণ বাক্য, সাধারণ শব্দ | Dear Sir, thank you for your help. |
| আনুষ্ঠানিক | অফিসার, অচেনা প্রতিষ্ঠান | পূর্ণ রূপ, আনুষ্ঠানিক শব্দ, ভদ্র গঠন | I am grateful for your kind assistance. |

**একই কথা — তিন রূপে**

| অনানুষ্ঠানিক | নিরপেক্ষ | আনুষ্ঠানিক |
|---|---|---|
| Thanks! | Thank you. | I am grateful to you. |
| Sorry I'm late. | I am sorry I am late. | I apologise for the delay. |
| Can you send it? | Could you send it? | I would be grateful if you could send it. |
| I want to know … | I would like to know … | I wish to enquire … |
| Bye! | See you soon. | Yours faithfully / Yours sincerely |`,
      explain: `**কীভাবে register বাছবে — তিন প্রশ্ন:**
1. পাঠক কে? (বন্ধু / শিক্ষক / অফিসার)
2. সম্পর্ক কেমন? (ঘনিষ্ঠ / পরিচিত / অচেনা)
3. উদ্দেশ্য কী? (গল্প / খবর / আবেদন / অভিযোগ)

**চিঠির শুরু আর শেষ:**
| ধরন | শুরু | শেষ |
|---|---|---|
| বন্ধু | Dear Rina, | Your loving friend / Love, |
| পরিচিত (নাম জানা) | Dear Mr Sen, | Yours sincerely, |
| অচেনা (নাম জানা নেই) | Dear Sir / Madam, | Yours faithfully, |

**আনুষ্ঠানিক লেখার বৈশিষ্ট্য:**
- পূর্ণ রূপ — **do not, I am, cannot** (don't, I'm, can't নয়)।
- আবেগের শব্দ কম — **very, really, so much** কম ব্যবহার।
- বিস্ময়চিহ্ন (!) প্রায় নেই।
- কর্মবাচ্য কিছু বেশি — **Your application has been received.**

**ভারতীয় অতি-আনুষ্ঠানিকতা এড়াও:**
- "Kindly do the needful" — পুরোনো ভারতীয় অফিস-ভাষা; লেখো **"Please take the necessary action."**
- "I am in receipt of your letter" → **"I have received your letter."**
- "Revert back" → **"reply"।**

চিঠি লেখার আগে এক লাইনে লিখে নাও — "পাঠক: জেলা শাসক, উদ্দেশ্য: অভিযোগ"। এই ছোট নোট পুরো চিঠির ভাষা ঠিক রাখতে সাহায্য করে, মাঝপথে কথ্য ভাষায় পিছলে যাওয়া আটকায়।

**মনে রাখার উপায়:** "পাঠক যত দূরের, ভাষা তত আনুষ্ঠানিক।"

**পরীক্ষার ফাঁদ:** formal letter-এর শেষে "Love, Rahul" বা "Bye" — আনুষ্ঠানিক চিঠিতে **Yours faithfully।**`,
      rules: [
        { formula: 'friend → informal · teacher / colleague → neutral · officer / institution → formal', note: 'পাঠক দেখে register।' },
        { formula: 'Dear Sir / Madam → Yours faithfully · Dear Mr Sen → Yours sincerely', note: 'চিঠির শুরু আর শেষ মেলাও।' },
      ],
      examples: [
        ex('বন্ধুকে: উপহারের জন্য অনেক ধন্যবাদ!', 'Thanks a lot for the gift!', 'অনানুষ্ঠানিক।'),
        ex('অফিসারকে: আপনার সাহায্যের জন্য কৃতজ্ঞ।', 'I am grateful for your kind assistance.', 'আনুষ্ঠানিক।'),
        ex('বন্ধুকে: দেরি হয়ে গেল, সরি।', 'Sorry I\'m late.', 'অনানুষ্ঠানিক।'),
        ex('আনুষ্ঠানিক: দেরির জন্য ক্ষমাপ্রার্থী।', 'I apologise for the delay.', 'আনুষ্ঠানিক।'),
        ex('আনুষ্ঠানিক: আমি জানতে চাই …', 'I wish to enquire about …', 'want to know নয়।'),
        ex('আনুষ্ঠানিক: প্রয়োজনীয় ব্যবস্থা নিন।', 'Please take the necessary action.', 'do the needful নয়।'),
      ],
      translate: [
        { bn: 'দেরির জন্য আমি ক্ষমাপ্রার্থী।', en: 'I apologise for the delay.', literal: 'Sorry for late.', note: 'আনুষ্ঠানিক রূপ।' },
        { bn: 'অনুগ্রহ করে প্রয়োজনীয় ব্যবস্থা নিন।', en: 'Please take the necessary action.', literal: 'Kindly do the needful.', note: 'আধুনিক আনুষ্ঠানিক রূপ।' },
        { bn: 'আপনার সাহায্যের জন্য আমি কৃতজ্ঞ।', en: 'I am grateful for your help.' },
        { bn: 'আমি আপনার উত্তরের অপেক্ষায় থাকব।', en: 'I look forward to your reply.' },
      ],
      rightWrong: [
        { wrong: 'Dear Sir, … Love, Rahul', right: 'Dear Sir, … Yours faithfully, Rahul', why: 'আনুষ্ঠানিক চিঠির শেষ।' },
        { wrong: 'Hey Sir, I want my certificate fast.', right: 'Dear Sir, I request you to issue my certificate at the earliest.', why: 'অফিসারকে আনুষ্ঠানিক।' },
        { wrong: 'Dear Rina, I hereby inform you that I passed.', right: 'Dear Rina, guess what — I passed!', why: 'বন্ধুকে অনানুষ্ঠানিক।' },
      ],
      mistakes: [
        { title: 'Yours faithfully আর sincerely গুলিয়ে ফেলা', body: 'নাম জানা নেই (Dear Sir) — **faithfully;** নাম জানা (Dear Mr Sen) — **sincerely।**' },
        { title: 'do the needful, revert back — ভুল ব্যবহার', body: 'পুরোনো অফিস-ভাষা — **take the necessary action, reply** লেখো।' },
      ],
      realLife: 'দুটো ইমেল: **To a friend:** "Hi Rina, thanks a lot for the notes — they really helped! Catch you later." **To an office:** "Dear Sir, I am grateful for the information you sent. I look forward to your reply. Yours faithfully, Rahul Das."',
      revision: [
        'register — পাঠক অনুযায়ী ভাষার আনুষ্ঠানিকতা।',
        'বন্ধু — অনানুষ্ঠানিক; শিক্ষক — নিরপেক্ষ; অফিসার — আনুষ্ঠানিক।',
        'Dear Sir → Yours faithfully; Dear Mr Sen → Yours sincerely — মনে রাখো।',
        'do the needful, revert back, I am in receipt of — পুরোনো; সরল আনুষ্ঠানিক লেখো।',
      ],
      items: [
        q('mcq', 1, 'register.basics', { prompt: { bn: 'জেলা শাসককে চিঠির শেষে কী লিখবে (শুরু "Dear Sir")?' }, options: ['Love,', 'Yours faithfully,', 'Bye,'], answer: 1, whyWrong: ['বন্ধুকে।', null, 'কথ্য।'] }, 'Yours faithfully — এই নিয়ম।'),
        q('mcq', 1, 'register.basics', { prompt: { bn: 'কোনটা সবচেয়ে আনুষ্ঠানিক?' }, options: ['Thanks!', 'Thank you.', 'I am grateful to you.'], answer: 2, whyWrong: ['অনানুষ্ঠানিক।', 'নিরপেক্ষ।', null] }, 'আনুষ্ঠানিক।'),
        q('mcq', 2, 'register.basics', { prompt: { bn: '"Dear Mr Banerjee" দিয়ে শুরু চিঠির শেষে কী?' }, options: ['Yours faithfully,', 'Yours sincerely,', 'Your loving son,'], answer: 1, whyWrong: ['নাম জানা নেই এমন চিঠিতে।', null, 'পরিবারকে।'] }, 'নাম জানা — sincerely।'),
        q('mcq', 2, 'register.basics', { prompt: { bn: 'আনুষ্ঠানিক চিঠিতে কোনটা ঠিক?' }, options: ['Sorry I\'m late with the form.', 'I apologise for the delay in submitting the form.', 'Oops, the form is late!'], answer: 1, whyWrong: ['অনানুষ্ঠানিক।', null, 'অনানুষ্ঠানিক।'] }, 'apologise — এই নিয়ম।'),
        q('mcq', 3, 'register.basics', { prompt: { bn: '"Kindly do the needful."-এর আধুনিক আনুষ্ঠানিক রূপ কোনটা?' }, options: ['Do it fast.', 'Please take the necessary action.', 'Kindly revert back.'], answer: 1, whyWrong: ['অভদ্র।', null, 'পুরোনো, বাড়তি শব্দ।'] }, 'take the necessary action — এই নিয়ম।'),
        q('mcq', 3, 'register.basics', { prompt: { bn: 'বন্ধুকে চিঠিতে কোনটা মানায়?' }, options: ['I hereby inform you that I have passed.', 'Guess what — I have passed!', 'This is to certify that I have passed.'], answer: 1, whyWrong: ['অতি আনুষ্ঠানিক।', null, 'শংসাপত্রের ভাষা।'] }, 'বন্ধুকে অনানুষ্ঠানিক।'),
        q('fill', 1, 'register.basics', { prompt: { en: 'I look forward ___ your reply.', bn: 'আনুষ্ঠানিক চিঠির শেষ লাইন — ঠিক শব্দ লেখো।' }, accept: ['to'] }, 'look forward to — এই নিয়ম।'),
        q('fill', 2, 'register.basics', { prompt: { en: 'I wish to ___ about the admission dates. (ask / enquire)', bn: 'আনুষ্ঠানিক শব্দ লেখো।' }, accept: ['enquire', 'inquire'] }, 'enquire — এই নিয়ম।'),
        q('error', 2, 'register.basics', { prompt: TAP, segments: ['Dear Sir,', 'I want my certificate fast.', 'Yours faithfully, Rahul'], wrong: 1, fix: 'I request you to issue my certificate at the earliest.' }, 'আনুষ্ঠানিক অনুরোধ।'),
        q('error', 3, 'register.basics', { prompt: TAP, segments: ['Respected Sir,', 'I have received your letter.', 'Love, Mitu'], wrong: 2, fix: 'Yours faithfully, Mitu' }, 'আনুষ্ঠানিক শেষ।'),
        q('correct', 2, 'register.basics', { prompt: { en: 'Kindly revert back at the earliest.', bn: 'আধুনিক আনুষ্ঠানিক রূপে লেখো।' }, accept: ['Kindly reply at the earliest.', 'Please reply at the earliest.', 'Please reply as soon as possible.', 'Kindly reply as soon as possible.'] }, 'revert back নয় — reply।'),
        q('translate', 2, 'register.basics', { prompt: { bn: 'আমি আপনার উত্তরের অপেক্ষায় থাকব।' }, accept: ['I look forward to your reply.', 'I look forward to hearing from you.', 'I shall look forward to your reply.', 'I will look forward to your reply.'] }, 'look forward to — এই নিয়ম।'),
        q('translate', 3, 'register.basics', { prompt: { bn: 'দেরির জন্য আমি ক্ষমাপ্রার্থী।' }, accept: ['I apologise for the delay.', 'I apologize for the delay.', 'I am sorry for the delay.'] }, 'apologise — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Contractions, slang and text-speak', bn: 'সংক্ষিপ্ত রূপ, কথ্য শব্দ আর মেসেজের ভাষা' },
      minutes: 10,
      concepts: ['register.contractions_slang'],
      learn: '**সংক্ষিপ্ত রূপ (contraction)** — **don\'t, can\'t, I\'m, it\'s, won\'t, they\'re** — কথায় আর বন্ধুকে লেখায় স্বাভাবিক, কিন্তু **আনুষ্ঠানিক লেখায় পূর্ণ রূপ**: do not, cannot, I am। **কথ্য শব্দ (slang)** — **gonna** (going to), **wanna** (want to), **gotta** (have got to), **guys, kids, cool, awesome, yeah, OK** — শুধু কথায় বা বন্ধুদের মধ্যে। **মেসেজের ভাষা** — **u, r, pls, thx, plz, gr8, asap** — পরীক্ষার খাতায় আর অফিসের লেখায় কখনও নয়।',
      why: 'মোবাইলে মেসেজ লেখার অভ্যাস থেকে "pls", "u", "thx" অনেক সময় পরীক্ষার খাতা আর আবেদনপত্রে চলে আসে — পরীক্ষক এগুলোকে বানান ভুল হিসেবে ধরেন। আবার প্রবন্ধে "kids", "gonna", "a lot of stuff" লিখলে লেখা অগভীর শোনায়। কোথায় কোন রূপ চলে, তা জানা জরুরি।',
      concept: `**সংক্ষিপ্ত রূপ → পূর্ণ রূপ**

| সংক্ষিপ্ত | পূর্ণ |
|---|---|
| don't / doesn't / didn't | do not / does not / did not |
| can't / couldn't | cannot / could not |
| won't / wouldn't | will not / would not |
| I'm / you're / it's | I am / you are / it is |
| I've / I'd / I'll | I have / I would (had) / I will |
| shouldn't / mustn't | should not / must not |

**কথ্য শব্দ → আনুষ্ঠানিক**

| কথ্য | আনুষ্ঠানিক |
|---|---|
| gonna / wanna / gotta | going to / want to / have to |
| kids | children |
| guys | everyone / friends / colleagues |
| a lot of / lots of | many / much / a great deal of |
| stuff / things | items / materials / matters |
| OK / okay | acceptable / all right |
| yeah | yes |
| cool / awesome | excellent / impressive |

**মেসেজের ভাষা — কখনও লেখায় নয়**
| ✗ | ✓ |
|---|---|
| u / r / ur | you / are / your |
| pls / plz | please |
| thx / tnx | thanks / thank you |
| asap | as soon as possible / at the earliest |`,
      explain: `**কোথায় কোনটা:**
| জায়গা | সংক্ষিপ্ত রূপ | কথ্য শব্দ | মেসেজের ভাষা |
|---|---|---|---|
| বন্ধুকে মেসেজ | ✓ | ✓ | ✓ |
| বন্ধুকে চিঠি (পরীক্ষায়) | ✓ (অল্প) | কিছু | ✗ |
| প্রবন্ধ / অনুচ্ছেদ | ✗ | ✗ | ✗ |
| আবেদনপত্র, অফিসের ইমেল | ✗ | ✗ | ✗ |

**অনানুষ্ঠানিক বাক্যের অন্য চিহ্ন:**
- বাক্য শুরু **And / But / So** দিয়ে: "So I left." → আনুষ্ঠানিক: "**Therefore**, I left."
- বিস্ময়চিহ্ন বেশি: "It was amazing!!!" → "It was **an impressive event**."
- প্রশ্ন দিয়ে পাঠককে ডাকা: "Guess what?" → আনুষ্ঠানিক লেখায় নয়।

**"a lot of" — একেবারে নিষেধ নয়:**
প্রবন্ধে মাঝে মাঝে চলে, তবে **many / much / a large number of** বেশি ভালো শোনায়।

**OK — পরীক্ষায় এড়াও:**
"The arrangement was OK." → "The arrangement was **satisfactory**."

একটা ভালো অভ্যাস — পরীক্ষার খাতায় লেখা শেষ হলে একবার শুধু apostrophe (') খুঁজে দেখো। প্রবন্ধ বা আবেদনে apostrophe-ওয়ালা সংক্ষিপ্ত রূপ পেলে পূর্ণ রূপে বদলে দাও — ছোট কাজ, কিন্তু লেখা অনেক পরিণত দেখায়।

**মনে রাখার উপায়:** "মেসেজে u, খাতায় you; কথায় gonna, লেখায় going to।"

**পরীক্ষার ফাঁদ:** "I can't attend the class tomorrow, pls grant me leave." → **"I cannot attend the class tomorrow. Please grant me leave."**`,
      rules: [
        { formula: 'formal writing: do not, cannot, I am — no contractions', note: 'আনুষ্ঠানিক লেখায় পূর্ণ রূপ।' },
        { formula: 'no slang (gonna, kids, stuff) and no text-speak (u, pls, thx) in exams or official writing', note: 'কথ্য আর মেসেজের ভাষা বাদ।' },
      ],
      examples: [
        ex('আমি কাল আসতে পারব না।', 'I cannot come tomorrow.', 'আনুষ্ঠানিক — cannot।'),
        ex('আমি চাকরিটার জন্য আবেদন করতে যাচ্ছি।', 'I am going to apply for the job.', 'gonna নয়।'),
        ex('শিশুরা পার্কে খেলছে।', 'The children are playing in the park.', 'kids নয়।'),
        ex('অনুগ্রহ করে যত তাড়াতাড়ি সম্ভব জানাবেন।', 'Please let me know at the earliest.', 'asap নয়।'),
        ex('ব্যবস্থাটা সন্তোষজনক ছিল।', 'The arrangement was satisfactory.', 'OK নয়।'),
        ex('তাই আমি চলে গেলাম।', 'Therefore, I left.', 'So দিয়ে শুরু নয়।'),
      ],
      translate: [
        { bn: 'অনুগ্রহ করে আমাকে ছুটি দিন।', en: 'Please grant me leave.', literal: 'Pls grant me leave.', note: 'pls নয়।' },
        { bn: 'আমি কাল আসতে পারব না।', en: 'I cannot come tomorrow.', note: 'আনুষ্ঠানিক — cannot।' },
        { bn: 'শিশুরা পার্কে খেলছে।', en: 'The children are playing in the park.' },
        { bn: 'অনুগ্রহ করে যত তাড়াতাড়ি সম্ভব জানাবেন।', en: 'Please let me know at the earliest.' },
      ],
      rightWrong: [
        { wrong: 'Sir, pls send me the form asap.', right: 'Sir, please send me the form at the earliest.', why: 'মেসেজের ভাষা নয়।' },
        { wrong: 'I\'m gonna apply for the post.', right: 'I am going to apply for the post.', why: 'আনুষ্ঠানিক রূপ।' },
        { wrong: 'Lots of kids don\'t go to school.', right: 'Many children do not go to school.', why: 'প্রবন্ধে আনুষ্ঠানিক শব্দ।' },
      ],
      mistakes: [
        { title: 'খাতায় u, r, pls', body: 'পরীক্ষক এগুলোকে **বানান ভুল** ধরেন — সবসময় পুরো শব্দ লেখো।' },
        { title: 'প্রবন্ধে stuff, guys', body: '**stuff → items / matters; guys → people / everyone।** — মনে রাখো।' },
      ],
      realLife: 'একই খবর, দুই রূপে: **Text to a friend:** "Hey! Exam\'s postponed, gonna be next week. Thx for the notes!" **Notice:** "The examination has been postponed to next week. Students are requested to note the change."',
      revision: [
        'আনুষ্ঠানিক লেখায় পূর্ণ রূপ — do not, cannot, I am।',
        'gonna / wanna → going to / want to; kids → children; stuff → items — মনে রাখো।',
        'u, r, pls, thx, asap — খাতায় আর অফিসের লেখায় কখনও নয়।',
        'So / And দিয়ে শুরু, OK, !!! — আনুষ্ঠানিক লেখায় এড়াও।',
      ],
      items: [
        q('mcq', 1, 'register.contractions_slang', { prompt: { bn: 'আবেদনপত্রে কোনটা ঠিক?' }, options: ['I can\'t attend.', 'I cannot attend.', 'I cant attend.'], answer: 1, whyWrong: ['সংক্ষিপ্ত রূপ।', null, 'বানান ভুল।'] }, 'পূর্ণ রূপ।'),
        q('mcq', 1, 'register.contractions_slang', { prompt: { bn: '"pls"-এর পূর্ণ রূপ কী?' }, options: ['plus', 'please', 'place'], answer: 1, whyWrong: ['অর্থ নয়।', null, 'অর্থ নয়।'] }, 'please — এই নিয়ম।'),
        q('mcq', 2, 'register.contractions_slang', { prompt: { bn: 'প্রবন্ধে "kids"-এর জায়গায় কোনটা?' }, options: ['childs', 'children', 'kiddies'], answer: 1, whyWrong: ['ভুল বহুবচন।', null, 'আরও কথ্য।'] }, 'children — এই নিয়ম।'),
        q('mcq', 2, 'register.contractions_slang', { prompt: { bn: '"I\'m gonna apply."-এর আনুষ্ঠানিক রূপ কোনটা?' }, options: ['I am going to apply.', 'I\'m going apply.', 'I am gonna apply.'], answer: 0, whyWrong: [null, 'to বাদ।', 'gonna কথ্য।'] }, 'going to — এই নিয়ম।'),
        q('mcq', 3, 'register.contractions_slang', { prompt: { bn: 'প্রতিবেদনে কোনটা সবচেয়ে ভালো?' }, options: ['The arrangements were OK.', 'The arrangements were cool.', 'The arrangements were satisfactory.'], answer: 2, whyWrong: ['কথ্য।', 'কথ্য।', null] }, 'satisfactory — এই নিয়ম।'),
        q('mcq', 3, 'register.contractions_slang', { prompt: { bn: 'আনুষ্ঠানিক লেখায় "So I could not come."-এর ভালো রূপ কোনটা?' }, options: ['Therefore, I could not come.', 'So, yeah, I couldn\'t come.', 'And so I can\'t come.'], answer: 0, whyWrong: [null, 'কথ্য।', 'কথ্য আর কাল ভুল।'] }, 'Therefore — এই নিয়ম।'),
        q('fill', 1, 'register.contractions_slang', { prompt: { en: 'won\'t = will ___', bn: 'পূর্ণ রূপ লেখো।' }, accept: ['not'] }, 'will not — এই নিয়ম।'),
        q('fill', 2, 'register.contractions_slang', { prompt: { en: 'Please reply ___ the earliest. (asap-এর আনুষ্ঠানিক রূপ)', bn: 'ঠিক শব্দ লেখো।' }, accept: ['at'] }, 'at the earliest — এই নিয়ম।'),
        q('error', 2, 'register.contractions_slang', { prompt: TAP, segments: ['Respected Sir,', 'pls grant me leave', 'for two days.'], wrong: 1, fix: 'please grant me leave' }, 'please — এই নিয়ম।'),
        q('error', 3, 'register.contractions_slang', { prompt: TAP, segments: ['In our village,', 'lots of kids', 'cannot go to school.'], wrong: 1, fix: 'many children' }, 'প্রবন্ধে আনুষ্ঠানিক।'),
        q('correct', 2, 'register.contractions_slang', { prompt: { en: 'Thx for ur help.', bn: 'আনুষ্ঠানিক রূপে লেখো।' }, accept: ['Thank you for your help.', 'Thanks for your help.'] }, 'মেসেজের ভাষা নয়।'),
        q('translate', 2, 'register.contractions_slang', { prompt: { bn: 'অনুগ্রহ করে আমাকে ছুটি দিন।' }, accept: ['Please grant me leave.', 'Kindly grant me leave.', 'Please give me leave.'] }, 'please — এই নিয়ম।'),
        q('translate', 3, 'register.contractions_slang', { prompt: { bn: 'অনুগ্রহ করে যত তাড়াতাড়ি সম্ভব জানাবেন।' }, accept: ['Please let me know at the earliest.', 'Please let me know as soon as possible.', 'Kindly let me know at the earliest.', 'Kindly let me know as soon as possible.', 'Please inform me at the earliest.', 'Please inform me as soon as possible.'] }, 'at the earliest — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Formal equivalents for official writing', bn: 'সরকারি লেখার আনুষ্ঠানিক শব্দ' },
      minutes: 14,
      concepts: ['register.formal_equivalents'],
      learn: 'আনুষ্ঠানিক লেখায় সাধারণ শব্দ বা phrasal verb-এর জায়গায় **এক শব্দের আনুষ্ঠানিক রূপ** বসে: **get → receive / obtain**, **ask for → request**, **help → assist**, **tell → inform**, **need → require**, **say sorry → apologise**, **sorry → regret**, **give → provide**, **buy → purchase**, **start → commence**, **end → conclude**, **find out → discover**, **put off → postpone**। অনুরোধও ভদ্র গঠনে: **"I request you to …"**, **"I would be grateful if you could …"**, **"Kindly …"**।',
      why: 'চাকরির পরীক্ষার formal letter, application, report আর notice writing-এ আনুষ্ঠানিক শব্দ আর গঠনের জন্য আলাদা নম্বর থাকে। বাস্তবে ব্যাংক, পঞ্চায়েত, বিদ্যুৎ দপ্তর বা কলেজে চিঠি লিখতে গেলে এই শব্দগুলো দরকার — এগুলো থাকলে চিঠি পরিষ্কার আর গুরুত্বপূর্ণ শোনায়।',
      concept: `**সাধারণ → আনুষ্ঠানিক**

| সাধারণ | আনুষ্ঠানিক |
|---|---|
| get | receive / obtain |
| ask for | request |
| help | assist / support |
| tell | inform |
| need | require |
| give | provide / grant |
| buy | purchase |
| start / begin | commence |
| end | conclude / terminate |
| put off | postpone |
| find out | discover / ascertain |
| enough | sufficient |
| about | regarding / concerning |
| but | however |
| so | therefore |
| sorry | regret / apologise |

**ভদ্র অনুরোধের গঠন**

| কম ভদ্র | ভদ্র / আনুষ্ঠানিক |
|---|---|
| Send me the form. | Kindly send me the form. |
| I want leave. | I request you to grant me leave. |
| Can you check it? | I would be grateful if you could check it. |
| Tell me the date. | Please inform me of the date. |`,
      explain: `**অভিযোগপত্রে:**
- ✗ "The road is very bad and nobody is doing anything."
- ✓ "I wish to draw your attention to the poor condition of the road. **I request you to** take the necessary action **at the earliest**."

**দুঃখ প্রকাশে:**
- **I regret to inform you** that I will not be able to attend. (সংবাদ দিতে)
- **I apologise for** the inconvenience. (নিজের দোষে)

**regarding / with reference to — বিষয় জানাতে:**
- **Subject:** Application for leave
- **With reference to** your advertisement dated 5 January, …

**কিছু স্থির আনুষ্ঠানিক বাক্য:**
| বাক্য | কখন |
|---|---|
| I am writing to … | চিঠির উদ্দেশ্য জানাতে |
| Please find attached … | ইমেলে সংযুক্তি |
| I would be grateful if … | অনুরোধে |
| Thanking you in anticipation. | শেষে (ভারতীয় প্রথা) |
| I look forward to your reply. | শেষে |

**বেশি কঠিন শব্দও নয়:**
আনুষ্ঠানিক মানে জটিল নয়। "utilise" না লিখে **use** লিখলেও চলে; "commence"-এর জায়গায় **begin** আনুষ্ঠানিক চিঠিতেও ঠিক আছে। লক্ষ্য — **ভদ্র, পরিষ্কার, সংক্ষিপ্ত।**

একটা ছোট অভ্যাস — নিজের লেখা চিঠির প্রতিটা phrasal verb-এর নিচে দাগ দাও, তারপর ভাবো এর এক শব্দের আনুষ্ঠানিক রূপ আছে কিনা: put off → postpone, ask for → request। কয়েকটা চিঠিতে এটা করলেই আনুষ্ঠানিক শব্দগুলো নিজে থেকেই মনে আসবে।

চিঠি জমা দেওয়ার আগে একবার জোরে পড়ে শোনো — কোথাও আদেশের সুর আছে কিনা, কোথাও কথ্য শব্দ ঢুকে পড়েছে কিনা। ভদ্র সুর আনুষ্ঠানিক চিঠির সবচেয়ে বড় গুণ।

**মনে রাখার উপায়:** "অফিসের চিঠিতে — get নয় receive, ask নয় request, help নয় assist, sorry নয় regret।"

**পরীক্ষার ফাঁদ:** "I want you to give me leave for three days." → **"I request you to grant me leave for three days."**`,
      rules: [
        { formula: 'get → receive · ask for → request · help → assist · tell → inform · need → require', note: 'সাধারণ শব্দের আনুষ্ঠানিক রূপ।' },
        { formula: 'I request you to … · I would be grateful if you could … · Kindly …', note: 'ভদ্র অনুরোধের গঠন।' },
      ],
      examples: [
        ex('আপনার চিঠি পেয়েছি।', 'I have received your letter.', 'get → receive — মনে রাখো।'),
        ex('আমি তিন দিনের ছুটির আবেদন করছি।', 'I request you to grant me leave for three days.', 'ask for → request — মনে রাখো।'),
        ex('পরীক্ষার তারিখ জানাবেন।', 'Please inform me of the date of the examination.', 'tell → inform — মনে রাখো।'),
        ex('দুঃখের সঙ্গে জানাচ্ছি যে আমি আসতে পারব না।', 'I regret to inform you that I will not be able to come.', 'sorry → regret — মনে রাখো।'),
        ex('সভা দশটায় শুরু হবে।', 'The meeting will commence at 10 a.m.', 'start → commence — মনে রাখো।'),
        ex('আপনি সাহায্য করলে কৃতজ্ঞ থাকব।', 'I would be grateful if you could assist me.', 'help → assist — মনে রাখো।'),
      ],
      translate: [
        { bn: 'আমি তিন দিনের ছুটির আবেদন করছি।', en: 'I request you to grant me leave for three days.', literal: 'I want you to give me three days leave.', note: 'আনুষ্ঠানিক অনুরোধ।' },
        { bn: 'দুঃখের সঙ্গে জানাচ্ছি যে আমি আসতে পারব না।', en: 'I regret to inform you that I will not be able to come.', note: 'regret to inform — মনে রাখো।' },
        { bn: 'আপনার চিঠি পেয়েছি।', en: 'I have received your letter.' },
        { bn: 'পরীক্ষার তারিখ জানাবেন।', en: 'Please inform me of the date of the examination.' },
      ],
      rightWrong: [
        { wrong: 'I want you to give me leave.', right: 'I request you to grant me leave.', why: 'আনুষ্ঠানিক অনুরোধ।' },
        { wrong: 'Sorry, I can\'t come to the meeting.', right: 'I regret that I will not be able to attend the meeting.', why: 'আনুষ্ঠানিক দুঃখপ্রকাশ।' },
        { wrong: 'I got your letter yesterday.', right: 'I received your letter yesterday.', why: 'get → receive — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'অতিরিক্ত জটিল শব্দ', body: 'আনুষ্ঠানিক মানে জটিল নয় — **ভদ্র, পরিষ্কার, সংক্ষিপ্ত।** utilise-এর বদলে use-ও চলে।' },
        { title: 'request for — ভুল ব্যবহার', body: 'ক্রিয়া হিসেবে **request** সরাসরি কর্ম নেয়: **I request your help** (request for your help ✗); নামপদে **a request for।**' },
      ],
      realLife: 'অভিযোগপত্র: **"Sir, I wish to draw your attention to the irregular water supply in Ward No. 7. Residents require at least two hours of supply daily. I request you to look into the matter and take the necessary action at the earliest. Yours faithfully, …"**',
      revision: [
        'get → receive; ask for → request; help → assist; tell → inform — মনে রাখো।',
        'need → require; give → provide / grant; buy → purchase; start → commence — মনে রাখো।',
        'sorry → regret / apologise; about → regarding; so → therefore; but → however — মনে রাখো।',
        'I request you to …; I would be grateful if you could …; Kindly … — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'register.formal_equivalents', { prompt: { en: 'I have ___ your letter dated 5 March.', bn: '"পেয়েছি" — আনুষ্ঠানিক।' }, options: ['got', 'received', 'taken'], answer: 1, whyWrong: ['কথ্য।', null, 'অর্থ নয়।'] }, 'receive — এই নিয়ম।'),
        q('mcq', 1, 'register.formal_equivalents', { prompt: { en: 'I ___ you to grant me leave for two days.', bn: 'আনুষ্ঠানিক অনুরোধ।' }, options: ['want', 'request', 'tell'], answer: 1, whyWrong: ['অভদ্র শোনায়।', null, 'আদেশ শোনায়।'] }, 'request — এই নিয়ম।'),
        q('mcq', 2, 'register.formal_equivalents', { prompt: { en: 'I ___ to inform you that the meeting has been cancelled.', bn: '"দুঃখের সঙ্গে জানাচ্ছি"' }, options: ['am sorry', 'regret', 'feel bad'], answer: 1, whyWrong: ['কম আনুষ্ঠানিক।', null, 'কথ্য।'] }, 'regret to inform — এই নিয়ম।'),
        q('mcq', 2, 'register.formal_equivalents', { prompt: { bn: '"put off"-এর আনুষ্ঠানিক রূপ কোনটা?' }, options: ['postpone', 'cancel', 'prepone'], answer: 0, whyWrong: [null, 'call off — মনে রাখো।', 'ভারতীয়, অন্য অর্থ।'] }, 'postpone — এই নিয়ম।'),
        q('mcq', 3, 'register.formal_equivalents', { prompt: { bn: 'সবচেয়ে ভদ্র অনুরোধ কোনটা?' }, options: ['Check my form.', 'Can you check my form?', 'I would be grateful if you could check my form.'], answer: 2, whyWrong: ['আদেশ।', 'নিরপেক্ষ।', null] }, 'would be grateful — এই নিয়ম।'),
        q('mcq', 3, 'register.formal_equivalents', { prompt: { bn: 'কোনটা ঠিক?' }, options: ['I request for your help.', 'I request your help.', 'I request to your help.'], answer: 1, whyWrong: ['ক্রিয়া request-এর পরে for নয়।', null, 'to নয়।'] }, 'request + কর্ম।'),
        q('fill', 1, 'register.formal_equivalents', { prompt: { en: 'Please ___ me of the interview date. (tell / inform)', bn: 'আনুষ্ঠানিক শব্দ লেখো।' }, accept: ['inform'] }, 'inform — এই নিয়ম।'),
        q('fill', 2, 'register.formal_equivalents', { prompt: { en: 'Applicants ___ a valid ID card. (need / require — আনুষ্ঠানিক)', bn: 'ঠিক শব্দ লেখো।' }, accept: ['require'] }, 'require — এই নিয়ম।'),
        q('error', 2, 'register.formal_equivalents', { prompt: TAP, segments: ['Sir,', 'I want you to give me', 'a duplicate admit card.'], wrong: 1, fix: 'I request you to issue me' }, 'আনুষ্ঠানিক অনুরোধ।'),
        q('error', 3, 'register.formal_equivalents', { prompt: TAP, segments: ['With reference to your notice,', 'I got the form yesterday and', 'have filled it in carefully.'], wrong: 1, fix: 'I received the form yesterday and' }, 'receive — এই নিয়ম।'),
        q('correct', 2, 'register.formal_equivalents', { prompt: { en: 'Sorry, I can\'t come to the meeting.', bn: 'আনুষ্ঠানিক রূপে লেখো।' }, accept: ['I regret that I will not be able to attend the meeting.', 'I regret that I cannot attend the meeting.', 'I regret to inform you that I cannot attend the meeting.', 'I regret to inform you that I will not be able to attend the meeting.'] }, 'regret — এই নিয়ম।'),
        q('translate', 2, 'register.formal_equivalents', { prompt: { bn: 'আপনার চিঠি পেয়েছি।' }, accept: ['I have received your letter.', 'I received your letter.'] }, 'receive — এই নিয়ম।'),
        q('translate', 3, 'register.formal_equivalents', { prompt: { bn: 'আমি তিন দিনের ছুটির আবেদন করছি।' }, accept: ['I request you to grant me leave for three days.', 'I request you to grant me three days\' leave.', 'I am applying for three days\' leave.', 'I am applying for leave for three days.', 'Kindly grant me leave for three days.'] }, 'request — এই নিয়ম।'),
      ],
    }),
  ],
};
