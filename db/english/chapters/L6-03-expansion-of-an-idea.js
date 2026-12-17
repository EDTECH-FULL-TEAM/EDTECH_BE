'use strict';

/**
 * L6-03 Expansion of an Idea. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: expanding a proverb or short saying into a paragraph — understanding the idea (literal and hidden
 * meaning, key words); the five-step structure (meaning, explanation, example, contrast, conclusion) in the
 * right tense and voice; and model answers for common sayings ("Time and tide wait for none", "Honesty is the
 * best policy", "Union is strength") with typical faults.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L6-03-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L6-03',
  level: 6,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'ভাব-সম্প্রসারণ: প্রবাদ বা ছোট উক্তির আক্ষরিক আর গভীর অর্থ বোঝা; অর্থ, ব্যাখ্যা, উদাহরণ, বিপরীত দিক আর উপসংহার — এই পাঁচ ধাপের কাঠামো; আর চেনা উক্তির নমুনা উত্তর ও সাধারণ ভুল।',
    en: 'Expanding a proverb or saying: understanding it, a five-step structure, and model answers.',
  },
  prerequisites: ['L6-02'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Understanding the idea', bn: 'উক্তির অর্থ বোঝা — আক্ষরিক আর গভীর' },
      minutes: 10,
      concepts: ['idea.understand'],
      learn: 'ভাব-সম্প্রসারণে একটা ছোট উক্তি বা প্রবাদ দেওয়া থাকে — "Time and tide wait for none", "Honesty is the best policy"। প্রথম কাজ অর্থ বোঝা, দুই স্তরে: **আক্ষরিক অর্থ** (শব্দগুলো সরাসরি কী বলছে — সময় আর জোয়ার কারও জন্য অপেক্ষা করে না) আর **গভীর অর্থ / শিক্ষা** (জীবনে এর মানে কী — সুযোগ চলে গেলে ফেরে না, তাই সময়ের কাজ সময়ে করো)। উক্তির **মূল শব্দ** (key words) দাগ দাও, আর নিজেকে জিজ্ঞেস করো: এটা **কী শেখাচ্ছে**, **কার জন্য**, **কেন সত্যি**?',
      why: 'বোর্ড পরীক্ষা, স্কুল সার্ভিস আর কিছু রাজ্য-স্তরের পরীক্ষায় "Expand the idea" আসে। বেশিরভাগ ভুল হয় শুরুতেই — শুধু আক্ষরিক অর্থ লেখা (নদীর জোয়ারের বর্ণনা) বা উক্তির ভুল অর্থ ধরা। অর্থ ঠিক ধরলে বাকি লেখা সহজে আসে; ভুল ধরলে পুরো উত্তর বাতিল।',
      concept: `**দুই স্তরের অর্থ**

| উক্তি | আক্ষরিক অর্থ | গভীর অর্থ / শিক্ষা |
|---|---|---|
| Time and tide wait for none. | সময় আর জোয়ার কারও জন্য থামে না। | সুযোগ চলে গেলে ফেরে না — সময়ের কাজ সময়ে। |
| Union is strength. | একতায় শক্তি। | একসঙ্গে কাজ করলে কঠিন কাজও সহজ। |
| Honesty is the best policy. | সততাই শ্রেষ্ঠ নীতি। | মিথ্যা সাময়িক লাভ দেয়, সততা স্থায়ী সম্মান। |
| All that glitters is not gold. | চকচক করলেই সোনা নয়। | বাইরের চেহারা দেখে বিচার কোরো না। |
| Where there is a will, there is a way. | ইচ্ছা থাকলে উপায় হয়। | দৃঢ় সংকল্প বাধা পেরোয়। |
| Slow and steady wins the race. | ধীর আর স্থির দৌড়ে জেতে। | ধারাবাহিক পরিশ্রম তাড়াহুড়োর চেয়ে ভালো। |

**বোঝার তিন প্রশ্ন**
1. **কী শেখাচ্ছে?** (মূল শিক্ষা এক বাক্যে)
2. **কার জন্য?** (ছাত্র, সমাজ, সবাই)
3. **কেন সত্যি?** (যুক্তি আর জীবনের উদাহরণ)`,
      explain: `**মূল শব্দ ধরো:**
"**Time** and **tide** wait for **none**." — time (সময়), tide (জোয়ার — প্রকৃতির শক্তি), none (কেউ নয় — রাজা-প্রজা সবাই)। "none" শব্দটা বলছে নিয়মটা **সবার** জন্য।

**রূপক (metaphor) চেনো:**
প্রবাদে প্রায়ই রূপক থাকে — "glitters", "gold", "race" আক্ষরিক নয়। "All that glitters is not gold" সোনার দোকানের কথা নয়, **মানুষ আর জিনিস বিচারের** কথা।

**ভুল অর্থের ফাঁদ:**
- "Slow and steady wins the race" মানে "ধীরে কাজ করাই ভালো" নয় — মানে **ধারাবাহিকতা** (steady) জরুরি।
- "Honesty is the best policy" — policy এখানে সরকারি নীতি নয়, **জীবনের নীতি।**

**এক বাক্যে অর্থ লেখো:**
লেখা শুরুর আগে খাতার মার্জিনে এক বাক্যে শিক্ষাটা লেখো: "Opportunities, once lost, never return." পুরো উত্তর এই বাক্যের চারপাশে ঘুরবে।

অচেনা প্রবাদ এলে ঘাবড়ো না — শব্দগুলোর আক্ষরিক ছবিটা কল্পনা করো, তারপর ভাবো সেই ছবি মানুষের জীবনের কোন পরিস্থিতির মতো। বেশিরভাগ প্রবাদ পরিশ্রম, সততা, সময়, একতা বা বিনয়ের কথা বলে।

**মনে রাখার উপায়:** "আগে আক্ষরিক ছবি, তারপর জীবনের শিক্ষা — এক বাক্যে।"

**পরীক্ষার ফাঁদ:** "Time and tide wait for none" লিখতে গিয়ে সমুদ্রের জোয়ার-ভাটার বৈজ্ঞানিক ব্যাখ্যা লেখা — প্রশ্ন জীবনের শিক্ষা চায়।`,
      rules: [
        { formula: 'Literal meaning → hidden meaning (lesson) → one-sentence summary', note: 'দুই স্তরে বোঝো।' },
        { formula: 'Ask: What does it teach? For whom? Why is it true?', note: 'তিন প্রশ্ন।' },
      ],
      examples: [
        ex('সুযোগ একবার গেলে আর ফেরে না।', 'Opportunities, once lost, never return.', 'Time and tide-এর শিক্ষা।'),
        ex('একসঙ্গে কাজ করলে কঠিন কাজও সহজ হয়।', 'When people work together, even hard tasks become easy.', 'Union is strength — মনে রাখো।'),
        ex('বাইরের চেহারা দেখে বিচার কোরো না।', 'Do not judge people or things by their looks.', 'All that glitters — মনে রাখো।'),
        ex('দৃঢ় সংকল্প সব বাধা পেরোয়।', 'Strong determination overcomes every obstacle.', 'Where there is a will — মনে রাখো।'),
        ex('ধারাবাহিক পরিশ্রম তাড়াহুড়োর চেয়ে ভালো।', 'Steady effort is better than hurried work.', 'Slow and steady — মনে রাখো।'),
        ex('মিথ্যা সাময়িক লাভ দেয়, সততা স্থায়ী সম্মান।', 'Lies give short-term gain, but honesty brings lasting respect.', 'Honesty is the best policy — মনে রাখো।'),
      ],
      translate: [
        { bn: 'সুযোগ একবার গেলে আর ফেরে না।', en: 'Opportunities, once lost, never return.', literal: 'Chance once gone does not come back again.', note: 'স্বাভাবিক ইংরেজি।' },
        { bn: 'বাইরের চেহারা দেখে বিচার কোরো না।', en: 'Do not judge people by their looks.' },
        { bn: 'দৃঢ় সংকল্প সব বাধা পেরোয়।', en: 'Strong determination overcomes every obstacle.' },
        { bn: 'একসঙ্গে কাজ করলে কঠিন কাজও সহজ হয়।', en: 'When people work together, even hard tasks become easy.' },
      ],
      rightWrong: [
        { wrong: '"Slow and steady wins the race" means we should always work slowly.', right: '"Slow and steady wins the race" means steady effort succeeds.', why: 'steady — ধারাবাহিকতা।' },
        { wrong: '"All that glitters is not gold" is about buying jewellery.', right: '"All that glitters is not gold" warns us not to judge by appearance.', why: 'রূপক।' },
        { wrong: '"Time and tide" explains how tides are formed.', right: '"Time and tide" teaches that lost time never returns.', why: 'জীবনের শিক্ষা।' },
      ],
      mistakes: [
        { title: 'শুধু আক্ষরিক অর্থ', body: 'উক্তির **গভীর অর্থ / শিক্ষা** না লিখলে ভাব-সম্প্রসারণ হয় না।' },
        { title: 'রূপককে আক্ষরিক ধরা', body: 'gold, race, tide — প্রবাদে এগুলো **প্রতীক;** জীবনের পরিস্থিতিতে মেলাও।' },
      ],
      realLife: 'রোজকার কথাতেও প্রবাদ: বন্ধু শেষ মুহূর্তে ফর্ম পূরণ করতে গিয়ে দেখল তারিখ পেরিয়ে গেছে — **"Time and tide wait for none."** এটাই প্রবাদের জীবন্ত উদাহরণ।',
      revision: [
        'আক্ষরিক অর্থ → গভীর অর্থ → এক বাক্যে শিক্ষা।',
        'মূল শব্দ (none, steady, glitters) দাগ দাও।',
        'রূপক চেনো — আক্ষরিক বর্ণনা নয়।',
        'কী শেখায়, কার জন্য, কেন সত্যি।',
      ],
      items: [
        q('mcq', 1, 'idea.understand', { prompt: { en: '"Time and tide wait for none" teaches us that ___.', bn: 'গভীর অর্থ।' }, options: ['the sea is dangerous', 'lost time and chances never return', 'we should wait for the tide'], answer: 1, whyWrong: ['আক্ষরিক — ভুল দিক।', null, 'উল্টো।'] }, 'সুযোগ ফেরে না।'),
        q('mcq', 1, 'idea.understand', { prompt: { en: '"Union is strength" means ___.', bn: 'অর্থ বাছো।' }, options: ['working together makes us strong', 'trade unions are powerful', 'strong people should rule'], answer: 0, whyWrong: [null, 'আক্ষরিক ভুল।', 'অর্থ নয়।'] }, 'একতায় শক্তি।'),
        q('mcq', 2, 'idea.understand', { prompt: { en: '"All that glitters is not gold" warns us ___.', bn: 'রূপক বোঝো।' }, options: ['not to buy gold', 'not to judge by appearance', 'to polish our jewellery'], answer: 1, whyWrong: ['আক্ষরিক।', null, 'আক্ষরিক।'] }, 'চেহারা দেখে বিচার নয়।'),
        q('mcq', 2, 'idea.understand', { prompt: { en: 'In "Slow and steady wins the race", the key word "steady" means ___.', bn: 'মূল শব্দ।' }, options: ['lazy', 'continuous and regular', 'very fast'], answer: 1, whyWrong: ['অর্থ নয়।', null, 'উল্টো।'] }, 'ধারাবাহিক।'),
        q('mcq', 3, 'idea.understand', { prompt: { en: '"Where there is a will, there is a way." Which situation shows this idea best?', bn: 'জীবনের উদাহরণ মেলাও।' }, options: ['A boy gets a bicycle as a gift.', 'A poor girl studies under a street lamp and becomes a doctor.', 'A man loses his way in a new city.'], answer: 1, whyWrong: ['সংকল্প নেই।', null, 'আক্ষরিক "way"।'] }, 'সংকল্প → সাফল্য।'),
        q('mcq', 3, 'idea.understand', { prompt: { en: 'In "Time and tide wait for none", why is the word "none" important?', bn: 'মূল শব্দের ভূমিকা।' }, options: ['It shows the rule applies to everyone, rich or poor.', 'It means nobody likes the sea.', 'It shows time is not important.'], answer: 0, whyWrong: [null, 'অর্থহীন।', 'উল্টো।'] }, 'সবার জন্য।'),
        q('fill', 1, 'idea.understand', { prompt: { en: 'Honesty is the best ___.', bn: 'প্রবাদ পূর্ণ করো।' }, accept: ['policy'] }, 'প্রবাদ।'),
        q('fill', 2, 'idea.understand', { prompt: { en: 'Where there is a will, there is a ___.', bn: 'প্রবাদ পূর্ণ করো।' }, accept: ['way'] }, 'প্রবাদ।'),
        q('error', 2, 'idea.understand', { prompt: { bn: '"All that glitters is not gold"-এর ব্যাখ্যায় কোন অংশ ভুল?' }, segments: ['Things that look attractive', 'may not be valuable,', 'so we should buy only gold.'], wrong: 2, fix: 'so we should not judge by appearance.' }, 'রূপক।'),
        q('error', 3, 'idea.understand', { prompt: { bn: '"Slow and steady wins the race"-এর ব্যাখ্যায় কোন অংশ ভুল?' }, segments: ['Regular effort', 'brings success,', 'so we should always work slowly.'], wrong: 2, fix: 'so we should work steadily.' }, 'steady — ধারাবাহিক।'),
        q('correct', 2, 'idea.understand', { prompt: { en: '"Time and tide wait for none" explains how tides are formed.', bn: 'অর্থটা ঠিক করে লেখো।' }, accept: ['"Time and tide wait for none" teaches that lost time never returns.', '"Time and tide wait for none" teaches that lost opportunities never return.'] }, 'জীবনের শিক্ষা।'),
        q('translate', 2, 'idea.understand', { prompt: { bn: 'বাইরের চেহারা দেখে বিচার কোরো না।' }, accept: ['Do not judge people by their looks.', 'Do not judge by appearance.', 'Do not judge by appearances.', 'Do not judge anyone by their looks.', 'Do not judge people by their appearance.'] }, 'judge by — এই নিয়ম।'),
        q('translate', 3, 'idea.understand', { prompt: { bn: 'সুযোগ একবার গেলে আর ফেরে না।' }, accept: ['Opportunities, once lost, never return.', 'Once an opportunity is lost, it never returns.', 'An opportunity once lost never comes back.', 'Once lost, an opportunity never comes back.', 'Lost opportunities never return.'] }, 'স্বাভাবিক ইংরেজি।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'The five-step structure', bn: 'পাঁচ ধাপের কাঠামো' },
      minutes: 12,
      concepts: ['idea.structure'],
      learn: 'ভাব-সম্প্রসারণ সাধারণত **একটা অনুচ্ছেদে, ১০০–১৫০ শব্দে** লেখা হয়, পাঁচ ধাপে: **১) অর্থ** — উক্তির মূল ভাব এক-দুই বাক্যে; **২) ব্যাখ্যা** — কেন এটা সত্যি; **৩) উদাহরণ** — ইতিহাস, প্রকৃতি বা রোজকার জীবন থেকে; **৪) বিপরীত দিক** — উক্তি না মানলে কী হয়; **৫) উপসংহার** — শিক্ষা বা আহ্বান। ভাষা **সাধারণ বর্তমান কাল** (চিরসত্য), কর্তা **সাধারণ** — we, man, a person, students — "I" কম। উক্তিটা হুবহু বারবার না লিখে ঘুরিয়ে বলো।',
      why: 'পরীক্ষক ভাব-সম্প্রসারণে দেখেন — অর্থ বোঝা হয়েছে কিনা, যুক্তি আছে কিনা, উদাহরণ আছে কিনা। পাঁচ ধাপ মানলে এই তিনটেই আপনা থেকে চলে আসে। কাঠামো ছাড়া লিখলে হয় শুধু উক্তিটা পাঁচবার ঘুরিয়ে বলা হয়, নয়তো অপ্রাসঙ্গিক গল্প।',
      concept: `**পাঁচ ধাপ — "Time and tide wait for none"**

| ধাপ | কাজ | নমুনা বাক্য |
|---|---|---|
| ১ অর্থ | মূল ভাব | Time never stops for anyone; once it passes, it is gone forever. |
| ২ ব্যাখ্যা | কেন সত্যি | Money or health can be regained, but lost time cannot. |
| ৩ উদাহরণ | জীবন / ইতিহাস | A student who wastes the year before the exam cannot get those months back. |
| ৪ বিপরীত | না মানলে | Those who delay their work often face failure and regret. |
| ৫ উপসংহার | শিক্ষা / আহ্বান | Therefore, we must use every moment wisely. |

**ভাষার নিয়ম**
| নিয়ম | উদাহরণ |
|---|---|
| চিরসত্যে present simple | Time **waits** for none. / Lost time **never returns**. |
| সাধারণ কর্তা | **We** must … / **A wise person** … / **Students** … |
| সংযোজক (L5-11) | However, For example, Therefore, On the other hand |
| উক্তি একবার, তারপর ঘুরিয়ে | The proverb … → this saying → this truth |

**শব্দ ভাগ (১২০ শব্দ)**
| অর্থ ২০ | ব্যাখ্যা ২৫ | উদাহরণ ৩৫ | বিপরীত ২০ | উপসংহার ২০ |`,
      explain: `**চিরসত্য — present simple (L2):**
- ✓ Time **waits** for none. · Honesty **brings** respect.
- ✗ Time **waited** for none. (চিরসত্যে অতীত নয়)
- উদাহরণের গল্প অতীতে হতে পারে: "Gandhiji **walked** to Dandi …"

**বিপরীত দিক কেন:**
"Those who waste time suffer." — উল্টো দিক দেখালে মূল ভাব আরও জোরালো হয় (L5-11-এর On the other hand / However)।

**উদাহরণ — সত্যি আর নিরাপদ:**
- প্রকৃতি: "The ant works all summer and survives the winter."
- রোজকার জীবন: "A farmer who misses the sowing season loses the whole crop."
- ইতিহাসের উদাহরণ দিলে তথ্য নিশ্চিত হতে হবে — অনিশ্চিত হলে সাধারণ জীবনের উদাহরণ দাও।

**"I" কম কেন:**
ভাব-সম্প্রসারণ সাধারণ সত্য — ব্যক্তিগত মত নয়। "**We** must value time" — সবার কথা।

**শিরোনাম:** সাধারণত উক্তিটাই শিরোনাম, আলাদা দরকার নেই।

খসড়ায় পাঁচটা ধাপের নম্বর লিখে প্রতিটার পাশে দু-তিনটে শব্দ লিখে নাও — তারপর একটানা অনুচ্ছেদে লেখো, নম্বর বাদ দিয়ে। কাঠামো থাকবে ভেতরে, চোখে পড়বে শুধু মসৃণ লেখা।

**মনে রাখার উপায়:** "অর্থ, কেন, উদাহরণ, না মানলে, তাই — পাঁচ আঙুলে পাঁচ ধাপ।"

**পরীক্ষার ফাঁদ:** "Time waited for none, so I studied hard." — চিরসত্য present-এ আর ব্যক্তিগত "I" বাদ: **Time waits for none, so we must use it wisely.**`,
      rules: [
        { formula: 'Meaning → Explanation → Example → Opposite side → Conclusion', note: 'পাঁচ ধাপ।' },
        { formula: 'Present simple for truths · general subject (we, a person) · one paragraph, 100–150 words', note: 'ভাষার নিয়ম।' },
      ],
      examples: [
        ex('সময় কারও জন্য থামে না; একবার গেলে চিরকালের জন্য যায়।', 'Time never stops for anyone; once it passes, it is gone forever.', 'অর্থ।'),
        ex('টাকা বা স্বাস্থ্য ফিরে পাওয়া যায়, কিন্তু হারানো সময় নয়।', 'Money or health can be regained, but lost time cannot.', 'ব্যাখ্যা।'),
        ex('যে কৃষক বীজ বোনার সময় হারায়, সে পুরো ফসল হারায়।', 'A farmer who misses the sowing season loses the whole crop.', 'উদাহরণ।'),
        ex('যারা কাজ ফেলে রাখে, তারা প্রায়ই ব্যর্থ হয়।', 'Those who delay their work often face failure.', 'বিপরীত দিক।'),
        ex('তাই প্রতিটা মুহূর্ত বুদ্ধি করে কাজে লাগাতে হবে।', 'Therefore, we must use every moment wisely.', 'উপসংহার।'),
        ex('সততা সম্মান আনে।', 'Honesty brings respect.', 'চিরসত্য — present।'),
      ],
      translate: [
        { bn: 'যে কৃষক বীজ বোনার সময় হারায়, সে পুরো ফসল হারায়।', en: 'A farmer who misses the sowing season loses the whole crop.' },
        { bn: 'টাকা ফিরে পাওয়া যায়, কিন্তু হারানো সময় নয়।', en: 'Money can be regained, but lost time cannot.', literal: 'Money can come back, but lost time cannot come.', note: 'can be regained — কর্মবাচ্য।' },
        { bn: 'তাই প্রতিটা মুহূর্ত বুদ্ধি করে কাজে লাগাতে হবে।', en: 'Therefore, we must use every moment wisely.' },
        { bn: 'যারা কাজ ফেলে রাখে, তারা প্রায়ই ব্যর্থ হয়।', en: 'Those who delay their work often fail.' },
      ],
      rightWrong: [
        { wrong: 'Time waited for none.', right: 'Time waits for none.', why: 'চিরসত্য — present।' },
        { wrong: 'I think I must use my time well.', right: 'We must use our time well.', why: 'সাধারণ কর্তা।' },
        { wrong: 'Time and tide wait for none. Time and tide wait for none. So time is important.', right: 'Time waits for no one. Once lost, it never returns. Therefore, we must value it.', why: 'ঘুরিয়ে বলো।' },
      ],
      mistakes: [
        { title: 'উদাহরণ ছাড়া', body: 'শুধু অর্থ আর ব্যাখ্যায় উত্তর দুর্বল — **একটা জীবন্ত উদাহরণ** দাও।' },
        { title: 'চিরসত্যে অতীত কাল', body: 'মূল ভাব **present simple-এ;** শুধু উদাহরণের গল্প অতীতে।' },
      ],
      realLife: 'বক্তৃতা বা সভাতেও একই কাঠামো: একটা উক্তি → তার অর্থ → একটা ঘটনা → না মানলে কী হয় → আহ্বান। স্কুলের প্রার্থনা-সভার "Thought for the day" এভাবেই বলা হয়।',
      revision: [
        'অর্থ → ব্যাখ্যা → উদাহরণ → বিপরীত → উপসংহার।',
        'চিরসত্য present simple; উদাহরণের গল্প অতীতে চলতে পারে।',
        'সাধারণ কর্তা — we, a person; "I" কম।',
        'এক অনুচ্ছেদ, ১০০–১৫০ শব্দ; উক্তি বারবার নয়।',
      ],
      items: [
        q('mcq', 1, 'idea.structure', { prompt: { bn: 'ভাব-সম্প্রসারণের প্রথম ধাপ কোনটা?' }, options: ['A personal story', 'The meaning of the saying', 'The conclusion'], answer: 1, whyWrong: ['উদাহরণ পরে।', null, 'শেষে।'] }, 'অর্থ প্রথম।'),
        q('mcq', 1, 'idea.structure', { prompt: { en: 'Time ___ for none.', bn: 'চিরসত্য।' }, options: ['waited', 'waits', 'is waiting'], answer: 1, whyWrong: ['চিরসত্যে অতীত নয়।', null, 'চিরসত্যে continuous নয়।'] }, 'present simple — এই নিয়ম।'),
        q('mcq', 2, 'idea.structure', { prompt: { bn: '"Those who delay their work often face failure." — এটা কোন ধাপ?' }, options: ['Meaning', 'Opposite side', 'Example'], answer: 1, whyWrong: ['না।', null, 'না — সাধারণ কথা।'] }, 'বিপরীত দিক।'),
        q('mcq', 2, 'idea.structure', { prompt: { bn: 'ভাব-সম্প্রসারণে কোন কর্তা সবচেয়ে মানানসই?' }, options: ['I', 'We', 'My friend Rahul'], answer: 1, whyWrong: ['ব্যক্তিগত।', null, 'খুব নির্দিষ্ট।'] }, 'সাধারণ কর্তা।'),
        q('mcq', 3, 'idea.structure', { prompt: { bn: '"Time and tide wait for none"-এর জন্য সবচেয়ে ভালো উদাহরণ কোনটা?' }, options: ['The moon causes tides in the sea.', 'A farmer who misses the sowing season loses the whole crop.', 'My watch is made in Japan.'], answer: 1, whyWrong: ['আক্ষরিক বিজ্ঞান।', null, 'অপ্রাসঙ্গিক।'] }, 'জীবনের উদাহরণ।'),
        q('mcq', 3, 'idea.structure', { prompt: { bn: 'ঠিক ক্রম কোনটা?' }, options: ['Example → Conclusion → Meaning', 'Meaning → Explanation → Example → Opposite → Conclusion', 'Conclusion → Example → Meaning'], answer: 1, whyWrong: ['এলোমেলো।', null, 'উল্টো।'] }, 'পাঁচ ধাপ।'),
        q('fill', 1, 'idea.structure', { prompt: { en: 'Honesty ___ respect. (bring)', bn: 'চিরসত্য — ঠিক রূপ।' }, accept: ['brings'] }, 'present simple — এই নিয়ম।'),
        q('fill', 2, 'idea.structure', { prompt: { en: 'Money can be regained, ___ lost time cannot.', bn: 'বৈপরীত্য।' }, accept: ['but'] }, 'but — এই নিয়ম।'),
        q('error', 2, 'idea.structure', { prompt: TAP, segments: ['Time waited for none,', 'so we must use it', 'wisely and well.'], wrong: 0, fix: 'Time waits for none,' }, 'present simple — এই নিয়ম।'),
        q('error', 3, 'idea.structure', { prompt: { bn: '"Union is strength" উত্তরের কোন অংশ বিষয়ের বাইরে?' }, segments: ['A single stick breaks easily,', 'but a bundle of sticks does not,', 'and sticks are made of wood from trees.'], wrong: 2, fix: 'and in the same way, united people are strong.' }, 'ঐক্য।'),
        q('order', 2, 'idea.structure', { prompt: { bn: 'বাক্যগুলো পাঁচ ধাপের ক্রমে সাজাও।' }, answer: ['Time never stops for anyone.', 'Money can be regained, but lost time cannot.', 'A farmer who misses the sowing season loses his crop.', 'Those who delay their work often fail.', 'Therefore, we must use every moment wisely.'] }, 'পাঁচ ধাপ।'),
        q('translate', 2, 'idea.structure', { prompt: { bn: 'তাই প্রতিটা মুহূর্ত বুদ্ধি করে কাজে লাগাতে হবে।' }, accept: ['Therefore, we must use every moment wisely.', 'So, we must use every moment wisely.', 'Therefore, we should use every moment wisely.', 'So, we should use every moment wisely.', 'Thus, we must use every moment wisely.'] }, 'উপসংহার।'),
        q('translate', 3, 'idea.structure', { prompt: { bn: 'টাকা ফিরে পাওয়া যায়, কিন্তু হারানো সময় নয়।' }, accept: ['Money can be regained, but lost time cannot.', 'Lost money can be regained, but lost time cannot.', 'Money can be recovered, but lost time cannot.', 'We can get back money, but not lost time.'] }, 'can be regained — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Model answers and common faults', bn: 'নমুনা উত্তর আর সাধারণ ভুল' },
      minutes: 14,
      concepts: ['idea.model'],
      learn: 'দুটো নমুনা উত্তর পড়ো আর কাঠামো চিনে নাও। তারপর চারটে চেনা ভুল এড়িয়ে চলো: **১) গল্প লিখে ফেলা** — উদাহরণ এক-দুই বাক্যে, পুরো গল্প নয়; **২) অন্য প্রবাদ ঢোকানো** — "Time and tide"-এর উত্তরে "Honesty is the best policy" অপ্রাসঙ্গিক; **৩) উপদেশের তালিকা** — "Wake up early. Study hard. Respect elders." বিষয়ের বাইরে; **৪) শব্দসীমা ভাঙা** — ৫০ বা ৩০০ শব্দ নয়, ১০০–১৫০।',
      why: 'নমুনা উত্তর দেখলে পাঁচ ধাপ বাস্তবে কেমন দেখায় তা বোঝা যায়, আর নিজের উত্তরের সঙ্গে মেলানো যায়। পরীক্ষায় একই কয়েকটা প্রবাদ (সময়, সততা, একতা, পরিশ্রম, বিনয়) ঘুরে ঘুরে আসে — দুটো-তিনটে নমুনা ভালো করে বুঝলে বাকিগুলোও একই ছাঁচে লেখা যায়।',
      concept: `**নমুনা ১ — Honesty is the best policy (১১৫ শব্দ)**
"Honesty means being truthful in words and actions. Sometimes a lie seems to bring quick gain, but this gain does not last. Once a lie is discovered, a person loses the trust of others, and trust is very hard to win back. For example, a shopkeeper who cheats his customers may earn more for a few days, but soon people stop coming to his shop. On the other hand, an honest trader slowly wins loyal customers and a good name. Dishonest people also live in constant fear of being caught. Honesty, therefore, gives both peace of mind and lasting respect. Truly, honesty is not only right but also wise."

| ধাপ | কোথায় |
|---|---|
| অর্থ | Honesty means … |
| ব্যাখ্যা | a lie seems to bring quick gain … trust is hard to win back |
| উদাহরণ | a shopkeeper who cheats … |
| বিপরীত | Dishonest people also live in constant fear … |
| উপসংহার | Honesty, therefore, gives … |

**নমুনা ২ — Union is strength (সংক্ষেপে কাঠামো)**
| ধাপ | বাক্য |
|---|---|
| অর্থ | When people work together, they become strong. |
| ব্যাখ্যা | One person's power is limited, but many people together can do great things. |
| উদাহরণ | A single stick breaks easily, but a bundle of sticks does not. Our freedom struggle succeeded because people from all parts of India stood together. |
| বিপরীত | A divided family or nation becomes weak and is easily defeated. |
| উপসংহার | So, we must stay united to face every challenge. |`,
      explain: `**নমুনা থেকে শেখো:**
- প্রথম বাক্যেই **সংজ্ঞা / অর্থ** — "Honesty means …"।
- উদাহরণ **দুই বাক্যে** — পুরো গল্প নয়।
- "On the other hand", "therefore", "for example" — সংযোজক কাঠামো দেখায়।
- শেষ বাক্যে উক্তিটা নতুন শব্দে — "not only right but also wise"।

**চার ভুল — সংশোধন:**
| ✗ | ✓ |
|---|---|
| Once upon a time there was a shopkeeper … (১০ লাইনের গল্প) | For example, a shopkeeper who cheats loses customers. |
| … Also, "Health is wealth." | একটা উক্তিতেই থাকো |
| Wake up early. Respect elders. Study hard. | শুধু উক্তির ভাব নিয়ে |
| ৪০ শব্দে শেষ | ১০০–১৫০ শব্দ |

**অচেনা উক্তির জন্য সাধারণ ছাঁচ:**
"[উক্তি] means that … . This is true because … . For example, … . On the other hand, those who … . Therefore, we should … ."

**ভাষা সরল রাখো:**
কঠিন শব্দ ভুল জায়গায় বসানোর চেয়ে সরল শব্দে ঠিক বাক্য অনেক ভালো — পরীক্ষক ভাব আর গঠন দেখেন।

**মনে রাখার উপায়:** "উদাহরণ ছোট, উক্তি একটাই, উপদেশের তালিকা নয়, শব্দ ১০০–১৫০।"

**পরীক্ষার ফাঁদ:** "Honesty is the best policy"-এর উত্তরে "Once upon a time …" দিয়ে পুরো গল্প লেখা — ভাব-সম্প্রসারণ গল্প লেখা নয়; উদাহরণ এক-দুই বাক্যে।`,
      rules: [
        { formula: 'Example in 1–2 sentences · one saying only · no list of morals · 100–150 words', note: 'চার ভুল এড়াও।' },
        { formula: 'Template: X means that … This is true because … For example, … On the other hand, … Therefore, …', note: 'অচেনা উক্তির ছাঁচ।' },
      ],
      examples: [
        ex('সততা মানে কথায় আর কাজে সত্যবাদী হওয়া।', 'Honesty means being truthful in words and actions.', 'অর্থ।'),
        ex('মিথ্যা ধরা পড়লে মানুষ অন্যের বিশ্বাস হারায়।', 'Once a lie is discovered, a person loses the trust of others.', 'ব্যাখ্যা।'),
        ex('যে দোকানদার ঠকায়, শিগগিরই তার দোকানে লোক আসা বন্ধ হয়।', 'A shopkeeper who cheats soon loses his customers.', 'উদাহরণ।'),
        ex('একটা কাঠি সহজে ভাঙে, কিন্তু কাঠির আঁটি ভাঙে না।', 'A single stick breaks easily, but a bundle of sticks does not.', 'Union is strength — মনে রাখো।'),
        ex('বিভক্ত পরিবার দুর্বল হয়ে পড়ে।', 'A divided family becomes weak.', 'বিপরীত।'),
        ex('সততা শুধু ঠিক নয়, বুদ্ধিমানেরও কাজ।', 'Honesty is not only right but also wise.', 'উপসংহার।'),
      ],
      translate: [
        { bn: 'একটা কাঠি সহজে ভাঙে, কিন্তু কাঠির আঁটি ভাঙে না।', en: 'A single stick breaks easily, but a bundle of sticks does not.', literal: 'One stick breaks easily, but a group of sticks does not break.', note: 'bundle of sticks — মনে রাখো।' },
        { bn: 'মিথ্যা ধরা পড়লে মানুষ অন্যের বিশ্বাস হারায়।', en: 'Once a lie is discovered, a person loses the trust of others.' },
        { bn: 'বিভক্ত পরিবার দুর্বল হয়ে পড়ে।', en: 'A divided family becomes weak.' },
        { bn: 'সততা মানে কথায় আর কাজে সত্যবাদী হওয়া।', en: 'Honesty means being truthful in words and actions.' },
      ],
      rightWrong: [
        { wrong: 'Once upon a time there lived a shopkeeper in a village who …', right: 'For example, a shopkeeper who cheats soon loses his customers.', why: 'উদাহরণ ছোট।' },
        { wrong: 'Wake up early. Respect elders. Study hard.', right: 'An honest person wins the trust of everyone around him.', why: 'উক্তির ভাবে থাকো।' },
        { wrong: 'Honesty mean to be truthful.', right: 'Honesty means being truthful.', why: 'means + -ing — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'পুরো গল্প লেখা', body: 'উদাহরণ **এক-দুই বাক্যে** — "For example, …"। গল্প লিখলে কাঠামো হারায়।' },
        { title: 'অন্য প্রবাদ ঢোকানো', body: 'একটা উক্তি, তার একটা ভাব — অন্য প্রবাদ জুড়লে উত্তর ছড়িয়ে যায়।' },
      ],
      realLife: 'চাকরির লিখিত পরীক্ষায় "Write on: Hard work is the key to success" এলে একই ছাঁচ: **"Hard work means … . This is true because … . For example, … . On the other hand, … . Therefore, …"** — পাঁচ বাক্যের কাঠামো বড় করলেই উত্তর।',
      revision: [
        'নমুনা: অর্থ → ব্যাখ্যা → উদাহরণ (১–২ বাক্য) → বিপরীত → উপসংহার।',
        'ভুল: গল্প, অন্য প্রবাদ, উপদেশের তালিকা, শব্দসীমা ভাঙা।',
        'অচেনা উক্তির ছাঁচ: means that … because … For example … On the other hand … Therefore …',
        'সরল, ঠিক ভাষা কঠিন ভুল শব্দের চেয়ে ভালো।',
      ],
      items: [
        q('mcq', 1, 'idea.model', { prompt: { bn: 'ভাব-সম্প্রসারণে উদাহরণ কত বড় হওয়া উচিত?' }, options: ['One or two sentences', 'A full page story', 'No example at all'], answer: 0, whyWrong: [null, 'কাঠামো হারায়।', 'উত্তর দুর্বল।'] }, 'ছোট উদাহরণ।'),
        q('mcq', 1, 'idea.model', { prompt: { en: 'Honesty ___ being truthful in words and actions.', bn: 'অর্থের বাক্য।' }, options: ['mean', 'means', 'meaning'], answer: 1, whyWrong: ['কর্তা একবচন।', null, 'ক্রিয়া লাগে।'] }, 'means + -ing — এই নিয়ম।'),
        q('mcq', 2, 'idea.model', { prompt: { bn: '"Union is strength"-এর জন্য সবচেয়ে মানানসই উদাহরণ কোনটা?' }, options: ['A single stick breaks easily, but a bundle does not.', 'Gold is a precious metal.', 'Students should wake up early.'], answer: 0, whyWrong: [null, 'অপ্রাসঙ্গিক।', 'উপদেশ — বিষয়ের বাইরে।'] }, 'কাঠির আঁটি।'),
        q('mcq', 2, 'idea.model', { prompt: { bn: '"Honesty is the best policy" উত্তরে কোন বাক্যটা বিষয়ের বাইরে?' }, options: ['A dishonest person lives in fear of being caught.', 'Health is wealth, so we should exercise.', 'Trust, once lost, is hard to win back.'], answer: 1, whyWrong: ['প্রাসঙ্গিক।', null, 'প্রাসঙ্গিক।'] }, 'অন্য প্রবাদ।'),
        q('mcq', 3, 'idea.model', { prompt: { bn: 'অচেনা উক্তির জন্য কোন ছাঁচটা সবচেয়ে কাজের?' }, options: ['Once upon a time … The end.', 'X means that … This is true because … For example, … On the other hand, … Therefore, …', 'Dear Sir, … Yours faithfully'], answer: 1, whyWrong: ['গল্প।', null, 'চিঠি।'] }, 'পাঁচ ধাপের ছাঁচ।'),
        q('mcq', 3, 'idea.model', { prompt: { bn: 'নমুনা ১-এ "Dishonest people also live in constant fear of being caught." কোন ধাপ?' }, options: ['Meaning', 'Opposite side', 'Conclusion'], answer: 1, whyWrong: ['না।', null, 'না।'] }, 'বিপরীত দিক।'),
        q('fill', 1, 'idea.model', { prompt: { en: 'A single stick breaks easily, but a ___ of sticks does not.', bn: '"আঁটি"' }, accept: ['bundle'] }, 'bundle — এই নিয়ম।'),
        q('fill', 2, 'idea.model', { prompt: { en: 'Honesty is not only right ___ also wise.', bn: 'not only-র জোড়া।' }, accept: ['but'] }, 'not only … but also — এই নিয়ম।'),
        q('error', 2, 'idea.model', { prompt: TAP, segments: ['Honesty mean', 'being truthful', 'in words and actions.'], wrong: 0, fix: 'Honesty means' }, 'একবচন কর্তা।'),
        q('error', 3, 'idea.model', { prompt: { bn: '"Union is strength" উত্তরের কোন অংশ উপদেশের তালিকা?' }, segments: ['United people can face any danger.', 'A divided nation becomes weak.', 'Wake up early, eat vegetables and respect elders.'], wrong: 2, fix: 'So, we must stay united.' }, 'বিষয়ের বাইরে।'),
        q('correct', 2, 'idea.model', { prompt: { en: 'Not only honesty is right but also wise.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Honesty is not only right but also wise.'] }, 'not only-র জায়গা।'),
        q('translate', 2, 'idea.model', { prompt: { bn: 'বিভক্ত পরিবার দুর্বল হয়ে পড়ে।' }, accept: ['A divided family becomes weak.', 'A divided family grows weak.', 'A divided family turns weak.'] }, 'বিপরীত দিক।'),
        q('translate', 3, 'idea.model', { prompt: { bn: 'মিথ্যা ধরা পড়লে মানুষ অন্যের বিশ্বাস হারায়।' }, accept: ['Once a lie is discovered, a person loses the trust of others.', 'When a lie is discovered, a person loses the trust of others.', 'When a lie is caught, a person loses the trust of others.', 'Once a lie is caught, a person loses the trust of others.', 'When a lie is discovered, people lose the trust of others.'] }, 'কর্মবাচ্য।'),
      ],
    }),
  ],
};
