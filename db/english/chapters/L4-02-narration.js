'use strict';

/**
 * L4-02 Narration: Direct and Indirect Speech. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: direct vs indirect speech, punctuation, say / tell; tense back-shift and its exceptions; pronoun, time
 * and place changes; questions (if / whether, wh- with statement order); commands and requests (told / asked /
 * ordered + to, let's → suggested); exclamations and wishes. Builds on L2 tenses, L3-05/L3-06 questions,
 * L3-17 noun clauses.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-02-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-02',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'প্রত্যক্ষ উক্তি (direct) থেকে পরোক্ষ উক্তি (indirect): উদ্ধৃতিচিহ্ন আর say / tell, tense এক ধাপ পিছোনো ও তার ব্যতিক্রম, সর্বনাম-সময়-স্থানের শব্দ বদল, প্রশ্ন (if / whether), আদেশ-অনুরোধ (told … to), আর বিস্ময় ও কামনার বাক্য।',
    en: 'Direct to indirect speech: say and tell, tense back-shift, pronouns and time words, questions, commands, exclamations.',
  },
  prerequisites: ['L2-14', 'L3-06', 'L3-17'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Direct and indirect speech: say and tell', bn: 'প্রত্যক্ষ ও পরোক্ষ উক্তি — say আর tell' },
      minutes: 12,
      concepts: ['narr.basics'],
      learn: 'কারও কথা হুবহু উদ্ধৃতিচিহ্নের মধ্যে লিখলে **direct speech** (প্রত্যক্ষ উক্তি): He said, **"I am tired."** নিজের ভাষায় জানালে **indirect speech** (পরোক্ষ উক্তি): He said **that he was tired.** বাক্যের দুটো অংশ — **reporting verb** (said) আর **reported speech** (উদ্ধৃতির ভেতরের কথা)। পরোক্ষে উদ্ধৃতিচিহ্ন আর কমা উঠে যায়, বসে **that**, আর সর্বনাম ও tense দরকারমতো বদলায়।',
      why: 'WBCS, Clerkship, SSC, রেল — narration প্রায় সব পরীক্ষার নিয়মিত প্রশ্ন। আর রোজকার জীবনে অন্যের কথা জানাতে পরোক্ষ উক্তিই লাগে: "The manager said that the office would remain closed." বাঙালি ছাত্রছাত্রীদের চেনা ভুল — **said me** লেখা ("He said me that…"), যেখানে লাগে **told me** বা **said to me**।',
      concept: `**Direct বনাম Indirect**

| Direct | Indirect |
|---|---|
| He said, "I am tired." | He said **that he was** tired. |
| She said to me, "I like you." | She **told me that she liked** me. |
| Ravi says, "I am busy." | Ravi says **that he is** busy. |

**say বনাম tell:**
| ক্রিয়া | কার সঙ্গে | উদাহরণ |
|---|---|---|
| say | শ্রোতা ছাড়া, বা **say to** + শ্রোতা | He **said** that… / He **said to me**, "…" |
| tell | সবসময় শ্রোতা লাগে | He **told me** that… |

He **said me** ✗ · He **told that** ✗ (শ্রোতা নেই)`,
      explain: `**রূপান্তরের ধাপ:**
1. উদ্ধৃতিচিহ্ন আর কমা মুছে দাও।
2. বিবৃতি হলে **that** বসাও।
3. **said to** + শ্রোতা থাকলে **told** + শ্রোতা করো।
4. সর্বনাম বদলাও (অংশ ৩)।
5. reporting verb অতীতে থাকলে tense এক ধাপ পিছোও (অংশ ২)।

**direct speech-এর বিরামচিহ্ন:**
- He said, **"I am tired."** — said-এর পরে কমা, উদ্ধৃতির শুরুতে বড় হাতের অক্ষর, শেষ দাঁড়ি উদ্ধৃতির ভেতরে।
- **"I am tired,"** he said. — উদ্ধৃতি আগে এলে ভেতরে কমা।

**reporting verb বর্তমান বা ভবিষ্যৎ হলে tense বদলায় না:**
- She **says**, "I **am** busy." → She says that she **is** busy.
- He **will say**, "I **know** it." → He will say that he **knows** it.

**that কথ্য ইংরেজিতে বাদ দেওয়া যায়:** He told me (that) he was tired. পরীক্ষায় that রাখাই নিরাপদ।

পরোক্ষ উক্তিতে আসলে তুমি অন্যের কথা নিজের মুখে বলছ, তাই বক্তা-শ্রোতা-সময় সব তোমার দিক থেকে দেখতে হয়। এই মূল ভাবনাটা বুঝলে প্রতিটা নিয়মের কারণ নিজেই বোঝা যায় — কেন I হয়ে যায় he, কেন now হয়ে যায় then।

**মনে রাখার উপায়:** "say — শ্রোতা ছাড়া, tell — শ্রোতা সহ।"

**পরীক্ষার ফাঁদ:** "He said me that he was ill." → **He told me that he was ill.**`,
      rules: [
        { formula: 'said to + listener → told + listener + that', note: 'শ্রোতা থাকলে tell; said me চলে না।' },
        { formula: 'Present / future reporting verb → no tense change', note: 'says, will say হলে ভেতরের tense একই থাকে।' },
      ],
      examples: [
        ex('সে বলল, "আমি ক্লান্ত।"', 'He said that he was tired.', 'that বসে, tense পিছোয়।'),
        ex('সে আমাকে বলল, "আমি তোমাকে পছন্দ করি।"', 'She told me that she liked me.', 'said to me → told me — মনে রাখো।'),
        ex('রবি বলে, "আমি ব্যস্ত।"', 'Ravi says that he is busy.', 'says — tense বদলায় না।'),
        ex('মা বললেন, "খাবার তৈরি।"', 'Mother said that the food was ready.', 'is → was — মনে রাখো।'),
        ex('সে আমাকে বলল যে সে অসুস্থ।', 'He told me that he was ill.', 'told + শ্রোতা।'),
        ex('শিক্ষক বলবেন, "পরীক্ষা সোমবার।"', 'The teacher will say that the exam is on Monday.', 'will say — বদল নেই।'),
      ],
      translate: [
        { bn: 'সে আমাকে বলল যে সে অসুস্থ।', en: 'He told me that he was ill.', literal: 'He said me that he is ill.', note: 'শ্রোতা থাকলে told, আর tense পিছোয়।' },
        { bn: 'রবি বলে যে সে ব্যস্ত।', en: 'Ravi says that he is busy.', note: 'says হলে tense বদলায় না।' },
        { bn: 'মা বললেন যে খাবার তৈরি।', en: 'Mother said that the food was ready.' },
        { bn: 'সে বলল যে সে ক্লান্ত।', en: 'She said that she was tired.' },
      ],
      rightWrong: [
        { wrong: 'He said me that he was ill.', right: 'He told me that he was ill.', why: 'শ্রোতা থাকলে told।' },
        { wrong: 'She told that she was busy.', right: 'She said that she was busy.', why: 'শ্রোতা নেই — said।' },
        { wrong: 'Ravi says that he was busy.', right: 'Ravi says that he is busy.', why: 'says হলে tense বদলায় না।' },
      ],
      mistakes: [
        { title: 'said me / told that — ভুল ব্যবহার', body: '**said me** আর **told that** দুটোই ভুল — **said that** (শ্রোতা ছাড়া), **told me that** (শ্রোতা সহ)।' },
        { title: 'পরোক্ষেও উদ্ধৃতিচিহ্ন রাখা', body: '**He said that "he was tired".** ভুল — পরোক্ষে উদ্ধৃতিচিহ্ন থাকে না: **He said that he was tired।**' },
      ],
      realLife: 'সহকর্মীকে জানাতে: **"The manager told us that the office would remain closed on Friday. He said that salaries would be paid on Thursday."**',
      revision: [
        'direct — হুবহু উদ্ধৃতি; indirect — নিজের ভাষায়, that দিয়ে।',
        'said to me → told me; said me চলে না।',
        'tell-এর পরে শ্রোতা লাগবেই।',
        'says / will say হলে tense বদলায় না।',
      ],
      items: [
        q('mcq', 1, 'narr.basics', { prompt: { en: 'He said, "I am tired."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He said that he was tired.', 'He said that I am tired.', 'He said me that he was tired.'], answer: 0, whyWrong: [null, 'সর্বনাম আর tense বদলায়নি।', 'said me চলে না।'] }, 'that + সর্বনাম ও tense বদল।'),
        q('mcq', 1, 'narr.basics', { prompt: { en: 'She ___ me that she was busy.', bn: 'ঠিক ক্রিয়া বাছো।' }, options: ['said', 'told', 'spoke'], answer: 1, whyWrong: ['said-এর পরে সরাসরি শ্রোতা বসে না।', null, 'spoke এখানে চলে না।'] }, 'শ্রোতা সহ — told।'),
        q('mcq', 2, 'narr.basics', { prompt: { en: 'Ravi says, "I am busy."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['Ravi says that he was busy.', 'Ravi says that he is busy.', 'Ravi said that he is busy.'], answer: 1, whyWrong: ['says হলে tense বদলায় না।', null, 'reporting verb বদলানো যাবে না।'] }, 'বর্তমান reporting verb — বদল নেই।'),
        q('mcq', 2, 'narr.basics', { prompt: { bn: 'কোন direct বাক্যের বিরামচিহ্ন ঠিক?' }, options: ['He said "I am tired".', 'He said, "I am tired."', 'He said, "i am tired".'], answer: 1, whyWrong: ['কমা নেই, দাঁড়ি বাইরে।', null, 'i ছোট হাতের, দাঁড়ি বাইরে।'] }, 'said-এর পরে কমা, দাঁড়ি ভেতরে।'),
        q('mcq', 3, 'narr.basics', { prompt: { en: 'She said to me, "I like you."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['She said to me that I liked you.', 'She told me that she liked me.', 'She told me that she likes you.'], answer: 1, whyWrong: ['সর্বনাম ভুল।', null, 'সর্বনাম আর tense বদলায়নি।'] }, 'told me + সর্বনাম + tense বদল।'),
        q('mcq', 3, 'narr.basics', { prompt: { bn: 'কোন বাক্যটি ভুল?' }, options: ['He told us that he was leaving.', 'He said that he was leaving.', 'He told that he was leaving.'], answer: 2, whyWrong: ['ঠিক।', 'ঠিক।', null] }, 'told-এর পরে শ্রোতা লাগে।'),
        q('fill', 1, 'narr.basics', { prompt: { en: 'He told me ___ he was ill.', bn: 'সংযোগকারী শব্দ লেখো।' }, accept: ['that'] }, 'বিবৃতিতে that।'),
        q('fill', 2, 'narr.basics', { prompt: { en: 'Mother said that the food ___ ready.', bn: 'মা বললেন, "খাবার তৈরি।"' }, accept: ['was'] }, 'is → was — এই নিয়ম।'),
        q('error', 2, 'narr.basics', { prompt: TAP, segments: ['The clerk', 'said me', 'that the office was closed.'], wrong: 1, fix: 'told me' }, 'শ্রোতা সহ — told।'),
        q('error', 3, 'narr.basics', { prompt: TAP, segments: ['My friend says', 'that he was', 'very happy here.'], wrong: 1, fix: 'that he is' }, 'says হলে tense বদলায় না।'),
        q('correct', 2, 'narr.basics', { prompt: { en: 'She told that she was busy.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She said that she was busy.', 'She said she was busy.'] }, 'শ্রোতা নেই — said।'),
        q('translate', 2, 'narr.basics', { prompt: { bn: 'সে আমাকে বলল যে সে অসুস্থ।' }, accept: ['He told me that he was ill.', 'She told me that she was ill.', 'He told me that he was sick.', 'She told me that she was sick.', 'He told me he was ill.', 'She told me she was ill.', 'He said to me that he was ill.', 'She said to me that she was ill.'] }, 'told + শ্রোতা + that।'),
        q('translate', 3, 'narr.basics', { prompt: { bn: 'রবি বলে যে সে ব্যস্ত।' }, accept: ['Ravi says that he is busy.', 'Ravi says he is busy.'] }, 'says — tense বদলায় না।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Tense back-shift and its exceptions', bn: 'tense এক ধাপ পিছোনো — আর ব্যতিক্রম' },
      minutes: 14,
      concepts: ['narr.backshift'],
      learn: 'reporting verb অতীতে (said, told) থাকলে উদ্ধৃতির ভেতরের tense **এক ধাপ পিছিয়ে** যায়: present → past, past → past perfect, will → would, can → could, may → might। He said, "I **am** happy." → He said that he **was** happy. She said, "I **will** come." → She said that she **would** come. তবে **চিরসত্য, বৈজ্ঞানিক নিয়ম, প্রবাদ** হলে tense বদলায় না: The teacher said that the earth **moves** round the sun.',
      why: 'narration-এর প্রশ্নে সবচেয়ে বেশি নম্বর কাটে এই এক ধাপ পিছোনোয় — বিশেষ করে past → past perfect আর will → would। আর ব্যতিক্রমটা (চিরসত্য) পরীক্ষকের প্রিয় ফাঁদ: "The teacher said that the sun rose in the east" — ভুল ধরতে বলা হয়।',
      concept: `**এক ধাপ পিছোনো**

| Direct | Indirect |
|---|---|
| am / is / are | was / were |
| V1 (write) | V2 (wrote) |
| is writing | was writing |
| has written | had written |
| V2 (wrote) | had written |
| was writing | had been writing |
| will | would |
| can | could |
| may | might |
| shall | should / would |

**যা বদলায় না:** had, would, could, should, might, must (প্রায়ই), ought to।`,
      explain: `**উদাহরণে:**
- He said, "I **write** poems." → He said that he **wrote** poems.
- She said, "I **have finished** my work." → She said that she **had finished** her work.
- They said, "We **saw** a tiger." → They said that they **had seen** a tiger.
- He said, "I **can** swim." → He said that he **could** swim.

**ব্যতিক্রম — tense বদলায় না:**
| ধরন | উদাহরণ |
|---|---|
| চিরসত্য / বিজ্ঞান | The teacher said, "Water **boils** at 100 °C." → The teacher said that water **boils** at 100 °C. |
| প্রবাদ | Father said, "Honesty **is** the best policy." → Father said that honesty **is** the best policy. |
| ঐতিহাসিক ঘটনা | He said, "Akbar **was** a great king." → He said that Akbar **was** a great king. (past perfect নয়) |
| reporting verb বর্তমান | She **says**, "I **am** ready." → She says that she **is** ready. |

**must:** সাধারণত must থাকে, বা **had to** হয়: He said, "I must go." → He said that he **must / had to** go.

reporting verb অতীতে মানে কথাটা আগে বলা হয়েছিল, তাই তখনকার "এখন" আজ আর এখন নেই — সেই কারণেই tense এক ধাপ পেছোয়। কিন্তু যা সবসময় সত্য, তা আজও সত্য, তাই সেখানে বদল লাগে না।

পরীক্ষায় উত্তর লেখার আগে প্রথমে reporting verb দেখো — said, told, asked হলে অতীত, তাই ভেতরের প্রতিটা ক্রিয়া এক ধাপ পিছোবে। তারপর ভেতরের কথাটা পড়ে দেখো সেটা চিরসত্য, প্রবাদ বা বিজ্ঞানের নিয়ম কিনা। যদি হয়, তাহলে tense যেমন আছে তেমনই রাখো। ইতিহাসের ঘটনায় past থেকে past perfect করার দরকার নেই, কারণ ঘটনার সময় এমনিতেই স্পষ্ট। নিজে কয়েকটা বাক্য বানিয়ে প্রত্যক্ষ থেকে পরোক্ষে আর পরোক্ষ থেকে প্রত্যক্ষে বদলে অভ্যাস করো, তাহলে নিয়মগুলো স্বাভাবিকভাবে মনে থাকবে।

**মনে রাখার উপায়:** "said দেখলে এক ধাপ পিছোও — চিরসত্য ছাড়া।"

**পরীক্ষার ফাঁদ:** "The teacher said that the sun rose in the east." → **The teacher said that the sun rises in the east.**`,
      rules: [
        { formula: 'said: present → past · past / present perfect → past perfect · will → would', note: 'reporting verb অতীতে থাকলে tense এক ধাপ পিছোয়।' },
        { formula: 'Universal truth / proverb → no change', note: 'চিরসত্য আর প্রবাদে tense একই থাকে।' },
      ],
      examples: [
        ex('সে বলল, "আমি কবিতা লিখি।"', 'He said that he wrote poems.', 'V1 → V2 — মনে রাখো।'),
        ex('সে বলল, "আমি কাজ শেষ করেছি।"', 'She said that she had finished her work.', 'has → had — মনে রাখো।'),
        ex('ওরা বলল, "আমরা একটা বাঘ দেখেছিলাম।"', 'They said that they had seen a tiger.', 'V2 → had V3 — মনে রাখো।'),
        ex('সে বলল, "আমি আসব।"', 'She said that she would come.', 'will → would — মনে রাখো।'),
        ex('শিক্ষক বললেন, "পৃথিবী সূর্যের চারদিকে ঘোরে।"', 'The teacher said that the earth moves round the sun.', 'চিরসত্য — বদল নেই।'),
        ex('সে বলল, "আমি সাঁতার কাটতে পারি।"', 'He said that he could swim.', 'can → could — মনে রাখো।'),
      ],
      translate: [
        { bn: 'সে বলল যে সে আসবে।', en: 'She said that she would come.', literal: 'She said that she will come.', note: 'said-এর পরে will → would।' },
        { bn: 'শিক্ষক বললেন যে জল ১০০ ডিগ্রিতে ফোটে।', en: 'The teacher said that water boils at 100 degrees.', note: 'চিরসত্য — present থাকে।' },
        { bn: 'সে বলল যে সে সাঁতার কাটতে পারে।', en: 'He said that he could swim.' },
        { bn: 'ওরা বলল যে ওরা একটা বাঘ দেখেছিল।', en: 'They said that they had seen a tiger.' },
      ],
      rightWrong: [
        { wrong: 'She said that she will come.', right: 'She said that she would come.', why: 'said-এর পরে would।' },
        { wrong: 'The teacher said that the sun rose in the east.', right: 'The teacher said that the sun rises in the east.', why: 'চিরসত্যে tense বদলায় না।' },
        { wrong: 'He said that he has finished the work.', right: 'He said that he had finished the work.', why: 'has → had — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'past থেকে past perfect ভুলে যাওয়া', body: '"I saw him" → **He said that he saw him** — পরীক্ষায় চাই **had seen।**' },
        { title: 'চিরসত্যেও tense পিছোনো', body: '**Father said that honesty was the best policy.** — প্রবাদে **is** থাকে।' },
      ],
      realLife: 'খবর জানাতে: **"The weather office said that it would rain heavily tomorrow. It also said that the temperature had dropped by five degrees."**',
      revision: [
        'said-এর পরে: present → past, past → past perfect।',
        'will → would, can → could, may → might — মনে রাখো।',
        'চিরসত্য, প্রবাদ, বিজ্ঞান — বদল নেই।',
        'says / will say হলে বদল নেই।',
      ],
      items: [
        q('mcq', 1, 'narr.backshift', { prompt: { en: 'She said, "I will come."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['She said that she will come.', 'She said that she would come.', 'She said that she would came.'], answer: 1, whyWrong: ['will → would হয়নি।', null, 'would-এর পরে V1।'] }, 'will → would — এই নিয়ম।'),
        q('mcq', 1, 'narr.backshift', { prompt: { en: 'He said, "I can swim."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He said that he could swim.', 'He said that he can swim.', 'He said that he could swam.'], answer: 0, whyWrong: [null, 'can → could হয়নি।', 'could-এর পরে V1।'] }, 'can → could — এই নিয়ম।'),
        q('mcq', 2, 'narr.backshift', { prompt: { en: 'They said, "We saw a tiger."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['They said that they saw a tiger.', 'They said that they had seen a tiger.', 'They said that we had seen a tiger.'], answer: 1, whyWrong: ['পরীক্ষায় past → past perfect চাই।', null, 'সর্বনাম ভুল।'] }, 'past → had + V3 — এই নিয়ম।'),
        q('mcq', 2, 'narr.backshift', { prompt: { en: 'The teacher said, "The earth is round."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['The teacher said that the earth was round.', 'The teacher said that the earth is round.', 'The teacher said that the earth had been round.'], answer: 1, whyWrong: ['চিরসত্যে tense বদলায় না।', null, 'চিরসত্যে tense বদলায় না।'] }, 'চিরসত্য — বদল নেই।'),
        q('mcq', 3, 'narr.backshift', { prompt: { en: 'She said, "I have finished my work."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['She said that she had finished her work.', 'She said that she has finished her work.', 'She said that she had finished my work.'], answer: 0, whyWrong: [null, 'has → had হয়নি।', 'my → her হয়নি।'] }, 'has → had, my → her — এই নিয়ম।'),
        q('mcq', 3, 'narr.backshift', { prompt: { en: 'He said, "I was reading."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He said that he was reading.', 'He said that he had been reading.', 'He said that he has been reading.'], answer: 1, whyWrong: ['পরীক্ষায় was reading → had been reading।', null, 'has নয় — had।'] }, 'past continuous → past perfect continuous — এই নিয়ম।'),
        q('fill', 1, 'narr.backshift', { prompt: { en: 'He said that he ___ happy.', bn: 'প্রত্যক্ষ উক্তি — He said, "I am happy."' }, accept: ['was'] }, 'am → was — এই নিয়ম।'),
        q('fill', 2, 'narr.backshift', { prompt: { en: 'Father said that honesty ___ the best policy.', bn: 'প্রত্যক্ষ উক্তি — Father said, "Honesty is the best policy."' }, accept: ['is'] }, 'প্রবাদ — বদল নেই।'),
        q('error', 2, 'narr.backshift', { prompt: TAP, segments: ['My brother said', 'that he will', 'join the army.'], wrong: 1, fix: 'that he would' }, 'said-এর পরে would।'),
        q('error', 3, 'narr.backshift', { prompt: TAP, segments: ['Our teacher said', 'that light travelled', 'faster than sound.'], wrong: 1, fix: 'that light travels' }, 'বিজ্ঞানের সত্য — বদল নেই।'),
        q('correct', 2, 'narr.backshift', { prompt: { en: 'He said that he has finished the work.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He said that he had finished the work.', 'He said he had finished the work.'] }, 'has → had — এই নিয়ম।'),
        q('translate', 2, 'narr.backshift', { prompt: { bn: 'সে বলল যে সে আসবে।' }, accept: ['She said that she would come.', 'He said that he would come.', 'She said she would come.', 'He said he would come.'] }, 'will → would — এই নিয়ম।'),
        q('translate', 3, 'narr.backshift', { prompt: { bn: 'শিক্ষক বললেন যে পৃথিবী সূর্যের চারদিকে ঘোরে।' }, accept: ['The teacher said that the earth moves round the sun.', 'The teacher said that the earth moves around the sun.', 'The teacher said that the earth revolves round the sun.', 'The teacher said that the earth revolves around the sun.', 'The teacher said that the earth goes round the sun.', 'The teacher said that the earth goes around the sun.'] }, 'চিরসত্য — present থাকে।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Pronouns, time and place words', bn: 'সর্বনাম, সময় আর স্থানের শব্দ বদল' },
      minutes: 12,
      concepts: ['narr.pronouns_time'],
      learn: 'পরোক্ষ উক্তিতে তুমি অন্যের কথা নিজের মুখে বলছ, তাই **সর্বনাম** বক্তা আর শ্রোতা অনুযায়ী বদলায়: He said to me, "**I** will help **you**." → He told me that **he** would help **me**. আর কথাটা আগে অন্য জায়গায় বলা হয়েছিল বলে **কাছের সময় ও স্থানের শব্দ দূরের** হয়ে যায়: now → **then**, today → **that day**, tomorrow → **the next day**, yesterday → **the previous day**, here → **there**, this → **that**।',
      why: 'পরীক্ষায় narration-এর প্রতিটা প্রশ্নেই সর্বনাম আর সময়-শব্দ বদল থাকে — একটা ভুলেই পুরো উত্তর ভুল। বিশেষ করে "you" কাকে বোঝাচ্ছে আর tomorrow → the next day — এখানে ছাত্রছাত্রীরা প্রায়ই ভুল করে।',
      concept: `**সর্বনাম — "SON" নিয়ম**

| উদ্ধৃতির সর্বনাম | মেলে কার সঙ্গে | উদাহরণ |
|---|---|---|
| **প্রথম পুরুষ** (I, we, my) | reporting verb-এর **S**ubject | He said, "**I** am ill." → He said that **he** was ill. |
| **দ্বিতীয় পুরুষ** (you, your) | reporting verb-এর **O**bject (শ্রোতা) | She said to **me**, "**You** are late." → She told me that **I** was late. |
| **তৃতীয় পুরুষ** (he, she, they) | **N**o change | He said, "**She** is kind." → He said that **she** was kind. |

**সময় আর স্থান**
| Direct | Indirect |
|---|---|
| now | then |
| today / tonight | that day / that night |
| tomorrow | the next day / the following day |
| yesterday | the previous day / the day before |
| last week | the previous week |
| next week | the following week |
| ago | before |
| here | there |
| this / these | that / those |`,
      explain: `**ধাপে ধাপে (Rina said to me, "I will meet you here tomorrow."):**
1. I → Rina-র সঙ্গে মেলে → **she**
2. you → শ্রোতা me → **me**
3. will → would; here → there; tomorrow → the next day
4. → Rina told me that **she would** meet **me there the next day**.

**you কে?** শ্রোতা অনুযায়ী — said to **him** হলে you → **he / him**; said to **us** হলে you → **we / us**।
- She said to **him**, "**You** are right." → She told him that **he** was right.

**কবে বদলাবে না:** কথাটা একই দিনে, একই জায়গায় জানানো হলে এখনকার ইংরেজিতে today, here রাখা যায় — কিন্তু পরীক্ষার উত্তরে বদলানোই নিয়ম।

**this / these সময় বোঝালে:** this morning → **that morning**।

**come → go (কখনও):** He said, "I will **come** here." → He said that he would **go** there. (স্থান বদলালে)

সর্বনাম বদলানোর সময় নিজেকে জিজ্ঞেস করো — উদ্ধৃতির I কে? আর you কাকে বলা হয়েছিল? এই দুটো প্রশ্নের উত্তর reporting অংশেই লেখা থাকে। সময়-শব্দের তালিকাটা ছোট, একবার মুখস্থ করে নিলে আর ভুল হয় না।

সময়ের শব্দ বদলানোর কারণটাও সহজ।

**মনে রাখার উপায়:** "SON — 1st → Subject, 2nd → Object, 3rd → No change।"

**পরীক্ষার ফাঁদ:** "He said that he would come tomorrow." (said-এর পরে) → **He said that he would come the next day.**`,
      rules: [
        { formula: 'I / we → subject · you → object · he / she → no change', note: 'SON নিয়মে সর্বনাম বদলায়।' },
        { formula: 'now → then · today → that day · tomorrow → the next day · here → there', note: 'কাছের সময়-স্থান দূরের হয়।' },
      ],
      examples: [
        ex('সে আমাকে বলল, "আমি তোমাকে সাহায্য করব।"', 'He told me that he would help me.', 'I → he, you → me — মনে রাখো।'),
        ex('সে ওকে বলল, "তুমি ঠিক।"', 'She told him that he was right.', 'you → he (শ্রোতা)।'),
        ex('রিনা বলল, "আমি কাল আসব।"', 'Rina said that she would come the next day.', 'tomorrow → the next day — মনে রাখো।'),
        ex('সে বলল, "আমি এখন ব্যস্ত।"', 'He said that he was busy then.', 'now → then — মনে রাখো।'),
        ex('ওরা বলল, "আমরা এখানে থাকি।"', 'They said that they lived there.', 'here → there — মনে রাখো।'),
        ex('সে বলল, "আমি গতকাল ওকে দেখেছি।"', 'He said that he had seen her the previous day.', 'yesterday → the previous day — মনে রাখো।'),
      ],
      translate: [
        { bn: 'রিনা আমাকে বলল যে সে পরের দিন আমার সঙ্গে দেখা করবে।', en: 'Rina told me that she would meet me the next day.', literal: 'Rina told me that I will meet you tomorrow.', note: 'সর্বনাম আর সময়-শব্দ বদলাও।' },
        { bn: 'সে ওকে বলল যে সে ঠিক।', en: 'She told him that he was right.', note: 'you → শ্রোতা অনুযায়ী he।' },
        { bn: 'সে বলল যে সে তখন ব্যস্ত ছিল।', en: 'He said that he was busy then.' },
        { bn: 'ওরা বলল যে ওরা সেখানে থাকে।', en: 'They said that they lived there.' },
      ],
      rightWrong: [
        { wrong: 'He told me that I would help you.', right: 'He told me that he would help me.', why: 'I → he, you → me — মনে রাখো।' },
        { wrong: 'She said that she would come tomorrow.', right: 'She said that she would come the next day.', why: 'tomorrow → the next day — মনে রাখো।' },
        { wrong: 'He said that he was busy now.', right: 'He said that he was busy then.', why: 'now → then — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'you-কে সবসময় me করা', body: 'you বদলায় **শ্রোতা অনুযায়ী** — said to **them** হলে you → **they / them**, said to **her** হলে **she / her।**' },
        { title: 'ago রেখে দেওয়া', body: '"two days ago" → পরোক্ষে **two days before।**' },
      ],
      realLife: 'বাড়িতে জানাতে: **"The doctor told me that I needed rest that day and that I could go back to school the following week."**',
      revision: [
        'SON: 1st → subject, 2nd → object, 3rd → বদল নেই।',
        'now → then, today → that day — মনে রাখো।',
        'tomorrow → the next day, yesterday → the previous day — মনে রাখো।',
        'here → there, this → that, ago → before — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'narr.pronouns_time', { prompt: { en: 'He said to me, "I will help you."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He told me that I would help you.', 'He told me that he would help me.', 'He told me that he will help you.'], answer: 1, whyWrong: ['সর্বনাম বদলায়নি।', null, 'will আর you বদলায়নি।'] }, 'I → he, you → me — এই নিয়ম।'),
        q('mcq', 1, 'narr.pronouns_time', { prompt: { bn: 'পরোক্ষে "tomorrow" হয় —' }, options: ['the next day', 'the previous day', 'that tomorrow'], answer: 0, whyWrong: [null, 'এটা yesterday-র রূপ।', 'এমন রূপ নেই।'] }, 'tomorrow → the next day — এই নিয়ম।'),
        q('mcq', 2, 'narr.pronouns_time', { prompt: { en: 'She said to him, "You are right."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['She told him that I was right.', 'She told him that he was right.', 'She told him that you were right.'], answer: 1, whyWrong: ['you শ্রোতা him — he।', null, 'you বদলায়নি।'] }, 'you → শ্রোতা — he।'),
        q('mcq', 2, 'narr.pronouns_time', { prompt: { en: 'They said, "We live here."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['They said that they lived there.', 'They said that we lived here.', 'They said that they live here.'], answer: 0, whyWrong: [null, 'we আর here বদলায়নি।', 'tense আর here বদলায়নি।'] }, 'we → they, here → there — এই নিয়ম।'),
        q('mcq', 3, 'narr.pronouns_time', { prompt: { en: 'He said, "I saw her two days ago."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He said that he had seen her two days before.', 'He said that he saw her two days ago.', 'He said that I had seen her two days before.'], answer: 0, whyWrong: [null, 'tense আর ago বদলায়নি।', 'I → he হয়নি।'] }, 'ago → before, saw → had seen — এই নিয়ম।'),
        q('mcq', 3, 'narr.pronouns_time', { prompt: { en: 'The boys said to us, "You can play this game."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['The boys told us that we could play that game.', 'The boys told us that you could play this game.', 'The boys told us that they could play that game.'], answer: 0, whyWrong: [null, 'you আর this বদলায়নি।', 'you → we (শ্রোতা us)।'] }, 'you → we, this → that — এই নিয়ম।'),
        q('fill', 1, 'narr.pronouns_time', { prompt: { en: 'He said that he was busy ___.', bn: 'প্রত্যক্ষ উক্তি — He said, "I am busy now."' }, accept: ['then'] }, 'now → then — এই নিয়ম।'),
        q('fill', 2, 'narr.pronouns_time', { prompt: { en: 'She said that she had met him the ___ day.', bn: 'প্রত্যক্ষ উক্তি — She said, "I met him yesterday."' }, accept: ['previous'] }, 'yesterday → the previous day — এই নিয়ম।'),
        q('error', 2, 'narr.pronouns_time', { prompt: TAP, segments: ['Anil said that', 'he would visit us', 'tomorrow.'], wrong: 2, fix: 'the next day.' }, 'tomorrow → the next day — এই নিয়ম।'),
        q('error', 3, 'narr.pronouns_time', { prompt: TAP, segments: ['The teacher told us', 'that you must', 'finish the work.'], wrong: 1, fix: 'that we must' }, 'you → we (শ্রোতা us)।'),
        q('correct', 2, 'narr.pronouns_time', { prompt: { en: 'He told me that I would help you.', bn: 'He said to me, "I will help you." — ঠিক পরোক্ষ উক্তি লেখো।' }, accept: ['He told me that he would help me.', 'He told me he would help me.'] }, 'I → he, you → me — এই নিয়ম।'),
        q('translate', 2, 'narr.pronouns_time', { prompt: { bn: 'ওরা বলল যে ওরা সেখানে থাকে।' }, accept: ['They said that they lived there.', 'They said they lived there.', 'They said that they were living there.'] }, 'here → there — এই নিয়ম।'),
        q('build', 3, 'narr.pronouns_time', { prompt: { bn: 'পরোক্ষ উক্তি সাজাও: Rina said to me, "I will meet you here tomorrow."' }, words: ['Rina', 'told', 'me', 'that', 'she', 'would', 'meet', 'me', 'there', 'the', 'next', 'day.'], accept: ['Rina told me that she would meet me there the next day.'] }, 'সর্বনাম, would, there, the next day।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Reported questions: if, whether and wh-', bn: 'প্রশ্নের পরোক্ষ উক্তি — if / whether / wh-' },
      minutes: 12,
      concepts: ['narr.questions'],
      learn: 'প্রশ্নের পরোক্ষ উক্তিতে reporting verb হয় **asked** (said to → asked), আর ভেতরের অংশ হয় **সাধারণ বাক্যের ক্রমে** (কর্তা আগে, ক্রিয়া পরে), শেষে **প্রশ্নচিহ্ন নয়, দাঁড়ি**। হ্যাঁ/না প্রশ্নে বসে **if / whether**: He said to me, "**Are you** ready?" → He asked me **if I was** ready. wh-প্রশ্নে wh-শব্দটাই সংযোগ: She said to me, "**Where do you** live?" → She asked me **where I lived**.',
      why: 'পরীক্ষায় প্রশ্নের narration-এ সবচেয়ে চেনা ভুল — প্রশ্নের ক্রম রেখে দেওয়া ("He asked me where did I live?") আর that বসানো ("He asked me that if…")। চাকরির সাক্ষাৎকারের কথা জানাতেও এটা লাগে: "They asked me why I wanted the job."',
      concept: `**হ্যাঁ/না প্রশ্ন → if / whether**

| Direct | Indirect |
|---|---|
| He said to me, "**Are you** ready?" | He asked me **if I was** ready. |
| She said, "**Do you** like tea?" | She asked **whether I liked** tea. |
| They said to him, "**Can you** swim?" | They asked him **if he could** swim. |

**wh-প্রশ্ন → wh-শব্দ + কর্তা + ক্রিয়া**

| Direct | Indirect |
|---|---|
| She said to me, "**Where do you** live?" | She asked me **where I lived**. |
| He said, "**What is** your name?" | He asked **what my name was**. |
| I said to him, "**Why are you** late?" | I asked him **why he was** late. |`,
      explain: `**তিনটে বদল একসঙ্গে:**
1. said (to) → **asked** (inquired / wanted to know-ও চলে)
2. do / does / did মুছে ক্রিয়াকে tense অনুযায়ী বদলাও
3. ক্রম: কর্তা + ক্রিয়া; শেষে দাঁড়ি

**do / does / did মুছে যায়:**
- "Where **do** you **live**?" → where I **lived**
- "When **did** he **come**?" → when he **had come**
- "**Does** she **know** me?" → if she **knew** me

**that বসে না:** He asked me **that** where I lived ✗

**who / what যখন নিজেই কর্তা — ক্রম একই থাকে:**
- "**Who** broke the glass?" → He asked **who had broken** the glass.
- "**What** happened?" → She asked **what had happened**.

**be-এর প্রশ্নে কর্তা আর be-এর ক্রম উল্টাও:**
- "Where **is** the station?" → He asked where **the station was**.

এখানে মূল বিষয় হলো পরোক্ষ প্রশ্ন আর প্রশ্ন থাকে না — সেটা একটা খবর হয়ে যায় যে কেউ কিছু জানতে চেয়েছিল। তাই প্রশ্নচিহ্ন চলে যায়, আর বাক্যটা সাধারণ বিবৃতির মতো সাজাতে হয়।

প্রশ্ন জানানোর সময় শ্রোতা থাকলে asked-এর পরে তাকে বসাও — asked me, asked him। শ্রোতা না থাকলেও asked একাই চলে। whether আর if প্রায় একই, তবে or not যোগ করতে চাইলে whether ভালো শোনায়। নিজে কয়েকটা বাক্য বানিয়ে প্রত্যক্ষ থেকে পরোক্ষে আর পরোক্ষ থেকে প্রত্যক্ষে বদলে অভ্যাস করো, তাহলে নিয়মগুলো স্বাভাবিকভাবে মনে থাকবে।

**মনে রাখার উপায়:** "asked + if / wh- + কর্তা + ক্রিয়া + দাঁড়ি।"

**পরীক্ষার ফাঁদ:** "He asked me where did I live?" → **He asked me where I lived.**`,
      rules: [
        { formula: 'Yes / no question → asked + if / whether + subject + verb', note: 'হ্যাঁ/না প্রশ্নে if বা whether, শেষে দাঁড়ি।' },
        { formula: 'Wh- question → asked + wh- + subject + verb (no do / did)', note: 'প্রশ্নের ক্রম নয়, বাক্যের ক্রম।' },
      ],
      examples: [
        ex('সে আমাকে বলল, "তুমি কি তৈরি?"', 'He asked me if I was ready.', 'হ্যাঁ/না — if।'),
        ex('সে আমাকে বলল, "তুমি কোথায় থাকো?"', 'She asked me where I lived.', 'do মুছে গেছে।'),
        ex('আমি ওকে বললাম, "তুমি দেরি করলে কেন?"', 'I asked him why he was late.', 'কর্তা আগে।'),
        ex('সে বলল, "তোমার নাম কী?"', 'He asked what my name was.', 'be শেষে।'),
        ex('সে বলল, "গ্লাসটা কে ভাঙল?"', 'He asked who had broken the glass.', 'who কর্তা — ক্রম একই।'),
        ex('ওরা ওকে বলল, "তুমি সাঁতার কাটতে পারো?"', 'They asked him if he could swim.', 'can → could — মনে রাখো।'),
      ],
      translate: [
        { bn: 'সে আমাকে জিজ্ঞেস করল আমি কোথায় থাকি।', en: 'She asked me where I lived.', literal: 'She asked me where do I live?', note: 'প্রশ্নের ক্রম নয়; শেষে দাঁড়ি।' },
        { bn: 'সে আমাকে জিজ্ঞেস করল আমি তৈরি কিনা।', en: 'He asked me if I was ready.', note: 'কিনা → if / whether।' },
        { bn: 'আমি ওকে জিজ্ঞেস করলাম ও দেরি করল কেন।', en: 'I asked him why he was late.' },
        { bn: 'সে জিজ্ঞেস করল আমার নাম কী।', en: 'He asked what my name was.' },
      ],
      rightWrong: [
        { wrong: 'He asked me where did I live?', right: 'He asked me where I lived.', why: 'did নয়, প্রশ্নচিহ্ন নয়।' },
        { wrong: 'She asked me that if I was ready.', right: 'She asked me if I was ready.', why: 'প্রশ্নে that বসে না।' },
        { wrong: 'He asked what was my name.', right: 'He asked what my name was.', why: 'কর্তা আগে, be পরে।' },
      ],
      mistakes: [
        { title: 'প্রশ্নের ক্রম রেখে দেওয়া', body: '**She asked me why was I late.** ভুল — **She asked me why I was late।**' },
        { title: 'হ্যাঁ/না প্রশ্নে if ভুলে যাওয়া', body: '**He asked me I was ready.** ভুল — **He asked me if (whether) I was ready।**' },
      ],
      realLife: 'সাক্ষাৎকারের পরে: **"They asked me why I wanted the job, whether I could work on Saturdays, and when I could join."**',
      revision: [
        'said (to) → asked — মনে রাখো।',
        'হ্যাঁ/না প্রশ্ন → if / whether।',
        'wh-প্রশ্ন → wh- + কর্তা + ক্রিয়া; do / did মুছে যায়।',
        'that নয়, প্রশ্নচিহ্ন নয় — দাঁড়ি।',
      ],
      items: [
        q('mcq', 1, 'narr.questions', { prompt: { en: 'He said to me, "Are you ready?"', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He asked me if I was ready.', 'He asked me are you ready.', 'He told me that I was ready?'], answer: 0, whyWrong: [null, 'প্রশ্নের ক্রম আর সর্বনাম রয়ে গেছে।', 'told নয় — asked, আর that নয়।'] }, 'হ্যাঁ/না — if।'),
        q('mcq', 1, 'narr.questions', { prompt: { en: 'She said to me, "Where do you live?"', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['She asked me where did I live.', 'She asked me where I lived.', 'She asked me where do you live.'], answer: 1, whyWrong: ['did থাকে না।', null, 'কিছুই বদলায়নি।'] }, 'do মুছে, কর্তা আগে।'),
        q('mcq', 2, 'narr.questions', { prompt: { en: 'He said, "What is your name?"', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He asked what was my name.', 'He asked what my name was.', 'He asked that what my name was.'], answer: 1, whyWrong: ['ক্রম প্রশ্নের মতো।', null, 'that বসে না।'] }, 'কর্তা আগে, be পরে।'),
        q('mcq', 2, 'narr.questions', { prompt: { en: 'They said to him, "Can you swim?"', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['They asked him if he could swim.', 'They asked him could he swim.', 'They asked him if he can swim?'], answer: 0, whyWrong: [null, 'if নেই, ক্রম প্রশ্নের।', 'can → could, আর প্রশ্নচিহ্ন নয়।'] }, 'if + could — এই নিয়ম।'),
        q('mcq', 3, 'narr.questions', { prompt: { en: 'He said, "Who broke the glass?"', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He asked who had broken the glass.', 'He asked who did break the glass.', 'He asked that who broke the glass.'], answer: 0, whyWrong: [null, 'did চলে না।', 'that বসে না।'] }, 'who কর্তা — ক্রম একই।'),
        q('mcq', 3, 'narr.questions', { prompt: { en: 'The stranger said, "Where is the station?"', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['The stranger asked where the station was.', 'The stranger asked where was the station.', 'The stranger asked where is the station.'], answer: 0, whyWrong: [null, 'ক্রম প্রশ্নের মতো।', 'tense আর ক্রম বদলায়নি।'] }, 'কর্তা + was।'),
        q('fill', 1, 'narr.questions', { prompt: { en: 'She asked me ___ I liked tea.', bn: 'প্রত্যক্ষ উক্তি — She said to me, "Do you like tea?"' }, accept: ['if', 'whether'] }, 'হ্যাঁ/না — if / whether।'),
        q('fill', 2, 'narr.questions', { prompt: { en: 'I asked him why he ___ late.', bn: 'প্রত্যক্ষ উক্তি — I said to him, "Why are you late?"' }, accept: ['was'] }, 'are → was — এই নিয়ম।'),
        q('error', 2, 'narr.questions', { prompt: TAP, segments: ['The officer asked me', 'where did I work', 'before this.'], wrong: 1, fix: 'where I had worked' }, 'did মুছে, কর্তা আগে।'),
        q('error', 3, 'narr.questions', { prompt: TAP, segments: ['My aunt asked me', 'that whether', 'I had eaten.'], wrong: 1, fix: 'whether' }, 'that বসে না।'),
        q('correct', 2, 'narr.questions', { prompt: { en: 'He asked me where did I live.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He asked me where I lived.'] }, 'কর্তা + ক্রিয়া।'),
        q('translate', 2, 'narr.questions', { prompt: { bn: 'সে আমাকে জিজ্ঞেস করল আমি তৈরি কিনা।' }, accept: ['He asked me if I was ready.', 'She asked me if I was ready.', 'He asked me whether I was ready.', 'She asked me whether I was ready.', 'He asked me whether or not I was ready.'] }, 'কিনা → if / whether।'),
        q('order', 3, 'narr.questions', { prompt: { bn: 'পরোক্ষ উক্তি সাজাও: I said to him, "Why are you late?"' }, answer: ['I', 'asked', 'him', 'why', 'he', 'was', 'late.'] }, 'why + কর্তা + was।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Commands, requests and suggestions', bn: 'আদেশ, অনুরোধ আর প্রস্তাব' },
      minutes: 12,
      concepts: ['narr.commands'],
      learn: 'আদেশ-অনুরোধের পরোক্ষে ভাব অনুযায়ী reporting verb বদলায় — আদেশে **ordered / told**, অনুরোধে **requested / asked**, উপদেশে **advised** — আর ভেতরের ক্রিয়া হয় **to + V1**। The teacher said to us, "**Sit down.**" → The teacher **told us to sit** down. না-বাচকে **not to**: "**Don\'t** shout." → He told us **not to shout**. **Let\'s** দিয়ে প্রস্তাব হলে: He said, "**Let\'s** go out." → He **suggested that we should** go out.',
      why: 'পরীক্ষায় imperative-এর narration প্রায় নিশ্চিত, আর ভুলের চেনা জায়গা — "told that sit down", "told us don\'t shout", বা "please" রেখে দেওয়া। কর্মক্ষেত্রেও কাজে লাগে: "The manager asked us to finish the report by Friday."',
      concept: `**ভাব অনুযায়ী reporting verb + to V1**

| ভাব | Direct | Indirect |
|---|---|---|
| আদেশ | The teacher said to us, "Sit down." | The teacher **told / ordered** us **to sit** down. |
| অনুরোধ | She said to me, "Please help me." | She **requested** me **to help** her. |
| উপদেশ | Father said to me, "Work hard." | Father **advised** me **to work** hard. |
| না-বাচক | He said to us, "Don't shout." | He told us **not to shout**. |
| প্রস্তাব | He said, "Let's go out." | He **suggested that we should** go out. |`,
      explain: `**please চলে যায়** — তার ভাবটা আসে requested শব্দে:
- "**Please** open the door." → She **requested** me to open the door. (please রাখা হয় না)

**না-বাচকে not বসে to-এর আগে:**
- "Don't touch it." → He told me **not to touch** it. (to not touch ✗, don't touch ✗)

**শ্রোতা না থাকলে যোগ করো:** He said, "Go away." → He **told me / ordered them** to go away. (যাকে বলা হয়েছিল)

**let's-এর অন্য রূপ:**
- He said, "Let's play." → He **suggested that we should play**. / He **proposed that** they should play.
- "Let's not wait." → He suggested that we **should not** wait.

**let (অনুমতি) — let's নয়:**
- He said, "Let me go." → He **asked to be allowed to go**. / He requested that he might be allowed to go.

**সম্বোধন:** "**Boys**, be quiet." → The teacher **told the boys** to be quiet.

আদেশের পরোক্ষে tense বদলের ঝামেলা নেই, কারণ to + V1 সবসময় একই রূপে থাকে। আসল কাজ দুটো — ভাব দেখে ঠিক reporting verb বাছা, আর না-বাচকে not ঠিক জায়গায় বসানো।

আদেশের বাক্যে কর্তা দেখা যায় না, কিন্তু শ্রোতা থাকে — তাই পরোক্ষে শ্রোতাকে স্পষ্ট করে লিখতে হয়। প্রশ্নে শ্রোতার নাম না থাকলে প্রসঙ্গ দেখে him, her, them বা me বসাও। আদেশ কতটা কড়া, তা বোঝাতে ordered, commanded, told; নরম অনুরোধে requested, asked, begged; আর ভালোর জন্য পরামর্শে advised বেছে নাও। ভাবটা ঠিক শব্দে ধরা পড়লে উত্তরে পুরো নম্বর পাওয়া যায়। নিজে কয়েকটা বাক্য বানিয়ে প্রত্যক্ষ থেকে পরোক্ষে আর পরোক্ষ থেকে প্রত্যক্ষে বদলে অভ্যাস করো, তাহলে নিয়মগুলো স্বাভাবিকভাবে মনে থাকবে।

**মনে রাখার উপায়:** "told / requested / advised + শ্রোতা + (not) to + V1।"

**পরীক্ষার ফাঁদ:** "The teacher told us that don't make a noise." → **The teacher told us not to make a noise.**`,
      rules: [
        { formula: 'told / ordered / requested / advised + listener + (not) to + V1', note: 'আদেশ-অনুরোধে to + V1; please বাদ।' },
        { formula: 'Let\'s … → suggested that we should …', note: 'প্রস্তাবে suggested + should।' },
      ],
      examples: [
        ex('শিক্ষক আমাদের বললেন, "বসো।"', 'The teacher told us to sit down.', 'to + V1 — মনে রাখো।'),
        ex('সে আমাকে বলল, "দয়া করে আমাকে সাহায্য করো।"', 'She requested me to help her.', 'please বাদ।'),
        ex('বাবা আমাকে বললেন, "পরিশ্রম করো।"', 'Father advised me to work hard.', 'উপদেশ — advised।'),
        ex('সে আমাদের বলল, "চেঁচিও না।"', 'He told us not to shout.', 'না-বাচক — not to।'),
        ex('সে বলল, "চলো বাইরে যাই।"', 'He suggested that we should go out.', 'let\'s → suggested — মনে রাখো।'),
        ex('শিক্ষক বললেন, "ছেলেরা, চুপ করো।"', 'The teacher told the boys to be quiet.', 'সম্বোধন → শ্রোতা।'),
      ],
      translate: [
        { bn: 'সে আমাদের চেঁচাতে বারণ করল।', en: 'He told us not to shout.', literal: 'He told us that don\'t shout.', note: 'না-বাচক আদেশ — not to + V1।' },
        { bn: 'সে আমাকে দরজাটা খুলতে অনুরোধ করল।', en: 'She requested me to open the door.', note: 'অনুরোধ — requested।' },
        { bn: 'বাবা আমাকে পরিশ্রম করতে উপদেশ দিলেন।', en: 'Father advised me to work hard.' },
        { bn: 'সে প্রস্তাব দিল যে আমাদের বাইরে যাওয়া উচিত।', en: 'He suggested that we should go out.' },
      ],
      rightWrong: [
        { wrong: 'The teacher told us that don\'t make a noise.', right: 'The teacher told us not to make a noise.', why: 'not to + V1 — মনে রাখো।' },
        { wrong: 'She requested me to please help her.', right: 'She requested me to help her.', why: 'please বাদ যায়।' },
        { wrong: 'He suggested us to go out.', right: 'He suggested that we should go out.', why: 'suggest-এর পরে that … should।' },
      ],
      mistakes: [
        { title: 'to not / don\'t — ভুল ব্যবহার', body: '**told me to not go**, **told me don\'t go** — পরীক্ষায় দুটোই ভুল: **told me not to go।**' },
        { title: 'suggested + শ্রোতা + to', body: '**He suggested me to rest.** ভুল — **He suggested that I should rest।**' },
      ],
      realLife: 'অফিসে: **"The manager asked us to finish the report by Friday. She told us not to leave before five and suggested that we should work in pairs."**',
      revision: [
        'আদেশ → told / ordered + to V1।',
        'অনুরোধ → requested + to V1; please বাদ।',
        'না-বাচক → not to + V1।',
        'let\'s → suggested that we should + V1 — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'narr.commands', { prompt: { en: 'The teacher said to us, "Sit down."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['The teacher told us to sit down.', 'The teacher told us that sit down.', 'The teacher said us to sit down.'], answer: 0, whyWrong: [null, 'that নয় — to + V1।', 'said us চলে না।'] }, 'told + to V1 — এই নিয়ম।'),
        q('mcq', 1, 'narr.commands', { prompt: { en: 'He said to us, "Don\'t shout."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He told us don\'t shout.', 'He told us not to shout.', 'He told us to not shouted.'], answer: 1, whyWrong: ['don\'t থাকে না।', null, 'not আগে, আর V1।'] }, 'not to + V1 — এই নিয়ম।'),
        q('mcq', 2, 'narr.commands', { prompt: { en: 'She said to me, "Please help me."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['She requested me to help her.', 'She requested me to please help me.', 'She told me please help her.'], answer: 0, whyWrong: [null, 'please বাদ, me → her।', 'to নেই, please রয়ে গেছে।'] }, 'requested + to V1 — এই নিয়ম।'),
        q('mcq', 2, 'narr.commands', { prompt: { en: 'Father said to me, "Work hard."', bn: 'ভাব অনুযায়ী সবচেয়ে ভালো কোনটি?' }, options: ['Father ordered me work hard.', 'Father advised me to work hard.', 'Father suggested me to work hard.'], answer: 1, whyWrong: ['to নেই, আর উপদেশ।', null, 'suggest-এর পরে শ্রোতা + to নয়।'] }, 'উপদেশ — advised।'),
        q('mcq', 3, 'narr.commands', { prompt: { en: 'He said, "Let\'s go out."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He suggested that we should go out.', 'He told let us go out.', 'He suggested us to go out.'], answer: 0, whyWrong: [null, 'অর্থহীন।', 'suggest-এর পরে that … should।'] }, 'let\'s → suggested that — এই নিয়ম।'),
        q('mcq', 3, 'narr.commands', { prompt: { en: 'The teacher said, "Boys, be quiet."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['The teacher told the boys to be quiet.', 'The teacher told boys be quiet.', 'The teacher said boys to be quiet.'], answer: 0, whyWrong: [null, 'to নেই, the নেই।', 'said-এর পরে শ্রোতা বসে না।'] }, 'সম্বোধন → শ্রোতা।'),
        q('fill', 1, 'narr.commands', { prompt: { en: 'The doctor advised me ___ rest.', bn: 'প্রত্যক্ষ উক্তি — The doctor said to me, "Take rest."' }, accept: ['to take', 'to'] }, 'advised + to V1 — এই নিয়ম।'),
        q('fill', 2, 'narr.commands', { prompt: { en: 'Mother told me ___ to play in the sun.', bn: 'প্রত্যক্ষ উক্তি — Mother said to me, "Don\'t play in the sun."' }, accept: ['not'] }, 'না-বাচক — not to।'),
        q('error', 2, 'narr.commands', { prompt: TAP, segments: ['The guard', 'told us that don\'t', 'park the car here.'], wrong: 1, fix: 'told us not to' }, 'not to + V1 — এই নিয়ম।'),
        q('error', 3, 'narr.commands', { prompt: TAP, segments: ['My friend', 'suggested me', 'to take a taxi.'], wrong: 1, fix: 'suggested that I should' }, 'suggest-এর পরে that … should।'),
        q('correct', 2, 'narr.commands', { prompt: { en: 'She told me to not go there.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She told me not to go there.'] }, 'not to + V1 — এই নিয়ম।'),
        q('translate', 2, 'narr.commands', { prompt: { bn: 'সে আমাদের চেঁচাতে বারণ করল।' }, accept: ['He told us not to shout.', 'She told us not to shout.', 'He asked us not to shout.', 'She asked us not to shout.', 'He ordered us not to shout.', 'She ordered us not to shout.', 'He forbade us to shout.', 'She forbade us to shout.', 'He told us not to scream.', 'She told us not to scream.'] }, 'not to + V1 — এই নিয়ম।'),
        q('translate', 3, 'narr.commands', { prompt: { bn: 'সে আমাকে দরজাটা খুলতে অনুরোধ করল।' }, accept: ['She requested me to open the door.', 'He requested me to open the door.', 'She asked me to open the door.', 'He asked me to open the door.'] }, 'requested + to V1 — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: 'Exclamations and wishes', bn: 'বিস্ময় আর কামনার বাক্য' },
      minutes: 10,
      concepts: ['narr.exclamations'],
      learn: 'বিস্ময়ের বাক্যে (What / How …!, Alas!, Hurrah!) পরোক্ষে reporting verb হয় **exclaimed** — সঙ্গে ভাব বোঝানো শব্দ: **with joy, with sorrow, with surprise** — আর ভেতরের অংশ হয় সাধারণ বিবৃতি: He said, "**What a beautiful** flower it is!" → He **exclaimed that it was a very beautiful** flower. **What a / How** বদলে হয় **very**। কামনা বা প্রার্থনায় (May God …!) reporting verb **wished / prayed**: She said, "May you live long!" → She **wished that I might live long**.',
      why: 'বিস্ময় আর কামনার narration উচ্চতর পরীক্ষায় প্রায়ই আসে, আর এখানে নিয়ম বাকিদের থেকে আলাদা — interjection (Alas, Hurrah) মুছে ফেলে তার বদলে ভাবের শব্দ বসাতে হয়। ছাত্রছাত্রীরা প্রায়ই "exclaimed that what a…" লিখে বিস্ময়ের রূপটাই রেখে দেয়।',
      concept: `**বিস্ময় → exclaimed + ভাব + that**

| Direct | Indirect |
|---|---|
| He said, "What a beautiful flower it is!" | He **exclaimed with joy that** it was **a very beautiful** flower. |
| She said, "How clever you are!" | She **exclaimed that** I was **very** clever. |
| He said, "Alas! I am ruined." | He **exclaimed with sorrow that** he was ruined. |
| They said, "Hurrah! We have won." | They **exclaimed with joy that** they had won. |

**কামনা → wished / prayed**

| Direct | Indirect |
|---|---|
| She said to me, "May you live long!" | She **wished that I might** live long. |
| He said, "May God bless you!" | He **prayed that God might** bless me. |
| They said, "Good morning, sir." | They **wished** the teacher good morning. |`,
      explain: `**interjection অনুযায়ী ভাব:**
| শব্দ | ভাব |
|---|---|
| Hurrah! / Bravo! | with joy / applauded |
| Alas! | with sorrow / with regret |
| Oh! / What! | with surprise |
| Ah! / Oh! (কষ্টে) | with pain |

**What a / How → very (বা great):**
- "**What a** fool I am!" → He exclaimed that he was **a great fool**.
- "**How** hot it is!" → She exclaimed that it was **very** hot.

**exclaimed-এর পরে tense এক ধাপ পিছোয়** — অন্য বিবৃতির মতোই: "We **have** won" → they **had** won.

**শুভেচ্ছা:** Good morning / Good night → **wished** + শ্রোতা + good morning; Thank you → **thanked**; Goodbye → **bade goodbye**।
- He said to me, "Thank you." → He **thanked** me.

**কামনায় may → might:** "May you succeed!" → She wished that I **might** succeed.

বিস্ময়ের বাক্য পরোক্ষে নিয়ে গেলে উচ্ছ্বাসটা আর থাকে না, থাকে শুধু তথ্য আর একটা ভাবের শব্দ। তাই বিস্ময়চিহ্ন, What a, How, Alas, Hurrah — সবই মুছে যায়, আর তাদের অর্থ বহন করে exclaimed with joy বা with sorrow।

শুভেচ্ছা আর কৃতজ্ঞতার বাক্যেও একই ভাবনা — যে কথাটা বলা হয়েছিল তার কাজটা কী, সেটা একটা ক্রিয়ায় প্রকাশ করো। ধন্যবাদ দেওয়া মানে thanked, বিদায় জানানো মানে bade goodbye, অভিনন্দন জানানো মানে congratulated। পরীক্ষায় এই রূপগুলো সরাসরি চাওয়া হয়, তাই আলাদা করে মনে রাখো। নিজে কয়েকটা বাক্য বানিয়ে প্রত্যক্ষ থেকে পরোক্ষে আর পরোক্ষ থেকে প্রত্যক্ষে বদলে অভ্যাস করো, তাহলে নিয়মগুলো স্বাভাবিকভাবে মনে থাকবে।

**মনে রাখার উপায়:** "! মুছে — exclaimed + ভাব + that + very।"

**পরীক্ষার ফাঁদ:** "He exclaimed that what a beautiful flower it was." → **He exclaimed that it was a very beautiful flower.**`,
      rules: [
        { formula: 'What a / How …! → exclaimed (with joy / sorrow) that … very …', note: 'বিস্ময়ের রূপ মুছে very বসে।' },
        { formula: 'May you …! → wished / prayed that … might …', note: 'কামনায় may → might।' },
      ],
      examples: [
        ex('সে বলল, "কী সুন্দর ফুল!"', 'He exclaimed with joy that it was a very beautiful flower.', 'what a → very — মনে রাখো।'),
        ex('সে বলল, "হায়! আমি সর্বস্বান্ত।"', 'He exclaimed with sorrow that he was ruined.', 'alas → with sorrow — মনে রাখো।'),
        ex('ওরা বলল, "হুররে! আমরা জিতেছি।"', 'They exclaimed with joy that they had won.', 'hurrah → with joy — মনে রাখো।'),
        ex('সে আমাকে বলল, "দীর্ঘজীবী হও!"', 'She wished that I might live long.', 'may → might — মনে রাখো।'),
        ex('সে আমাকে বলল, "ধন্যবাদ।"', 'He thanked me.', 'thank you → thanked — মনে রাখো।'),
        ex('সে বলল, "কী গরম!"', 'She exclaimed that it was very hot.', 'how → very — মনে রাখো।'),
      ],
      translate: [
        { bn: 'সে আনন্দে বলে উঠল যে ওরা জিতেছে।', en: 'He exclaimed with joy that they had won.', literal: 'He exclaimed that hurrah they have won.', note: 'interjection মুছে ভাবের শব্দ বসাও।' },
        { bn: 'সে কামনা করল যেন আমি দীর্ঘজীবী হই।', en: 'She wished that I might live long.', note: 'may → might — মনে রাখো।' },
        { bn: 'সে আমাকে ধন্যবাদ দিল।', en: 'He thanked me.' },
        { bn: 'সে দুঃখে বলে উঠল যে সে সর্বস্বান্ত।', en: 'He exclaimed with sorrow that he was ruined.' },
      ],
      rightWrong: [
        { wrong: 'He exclaimed that what a beautiful flower it was.', right: 'He exclaimed that it was a very beautiful flower.', why: 'what a → very, বাক্যের ক্রম।' },
        { wrong: 'He exclaimed that alas he was ruined.', right: 'He exclaimed with sorrow that he was ruined.', why: 'alas মুছে with sorrow।' },
        { wrong: 'She wished that I may live long.', right: 'She wished that I might live long.', why: 'may → might — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'interjection রেখে দেওয়া', body: '**He exclaimed that hurrah they had won.** ভুল — hurrah-র বদলে **with joy** বসাও।' },
        { title: 'Good morning-কে said দিয়ে জানানো', body: '**He said good morning to me** চলে, কিন্তু পরীক্ষার উত্তর — **He wished me good morning।**' },
      ],
      realLife: 'গল্প বলতে: **"When the results came, my brother exclaimed with joy that he had passed. Grandmother blessed him and prayed that he might do well in life."**',
      revision: [
        'বিস্ময় → exclaimed + with joy / sorrow / surprise + that।',
        'what a / how → very; বিস্ময়চিহ্ন মুছে যায়।',
        'কামনা → wished / prayed that … might।',
        'thank you → thanked; good morning → wished — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'narr.exclamations', { prompt: { en: 'He said, "Alas! I am ruined."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He exclaimed with sorrow that he was ruined.', 'He exclaimed that alas he was ruined.', 'He said alas that he is ruined.'], answer: 0, whyWrong: [null, 'alas মুছে যায়।', 'alas রয়েছে, tense বদলায়নি।'] }, 'alas → with sorrow — এই নিয়ম।'),
        q('mcq', 1, 'narr.exclamations', { prompt: { en: 'He said to me, "Thank you."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He told me thank you.', 'He thanked me.', 'He said me thanks.'], answer: 1, whyWrong: ['পরীক্ষার রূপ নয়।', null, 'said me চলে না।'] }, 'thank you → thanked — এই নিয়ম।'),
        q('mcq', 2, 'narr.exclamations', { prompt: { en: 'She said, "How clever you are!"', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['She exclaimed that how clever I was.', 'She exclaimed that I was very clever.', 'She exclaimed that you are very clever.'], answer: 1, whyWrong: ['how মুছে very।', null, 'সর্বনাম আর tense বদলায়নি।'] }, 'how → very — এই নিয়ম।'),
        q('mcq', 2, 'narr.exclamations', { prompt: { en: 'She said to me, "May you live long!"', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['She wished that I might live long.', 'She wished that you may live long.', 'She exclaimed that may I live long.'], answer: 0, whyWrong: [null, 'সর্বনাম আর may বদলায়নি।', 'কামনায় wished।'] }, 'may → might, wished — এই নিয়ম।'),
        q('mcq', 3, 'narr.exclamations', { prompt: { en: 'They said, "Hurrah! We have won the match."', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['They exclaimed with joy that they had won the match.', 'They exclaimed with sorrow that they had won the match.', 'They exclaimed with joy that we have won the match.'], answer: 0, whyWrong: [null, 'hurrah — আনন্দ।', 'সর্বনাম আর tense বদলায়নি।'] }, 'hurrah → with joy, have → had — এই নিয়ম।'),
        q('mcq', 3, 'narr.exclamations', { prompt: { en: 'He said, "What a fool I am!"', bn: 'পরোক্ষ উক্তি কোনটি?' }, options: ['He exclaimed that he was a great fool.', 'He exclaimed that what a fool he was.', 'He exclaimed that I am a fool.'], answer: 0, whyWrong: [null, 'what a মুছে যায়।', 'সর্বনাম আর tense বদলায়নি।'] }, 'what a → great — এই নিয়ম।'),
        q('fill', 1, 'narr.exclamations', { prompt: { en: 'The students ___ the teacher good morning.', bn: 'প্রত্যক্ষ উক্তি — The students said, "Good morning, sir."' }, accept: ['wished'] }, 'good morning → wished — এই নিয়ম।'),
        q('fill', 2, 'narr.exclamations', { prompt: { en: 'He prayed that God ___ bless me.', bn: 'প্রত্যক্ষ উক্তি — He said, "May God bless you!"' }, accept: ['might'] }, 'may → might — এই নিয়ম।'),
        q('error', 2, 'narr.exclamations', { prompt: TAP, segments: ['She exclaimed', 'that what a lovely day', 'it was.'], wrong: 1, fix: 'with joy that it was a very lovely day' }, 'what a মুছে very।'),
        q('error', 3, 'narr.exclamations', { prompt: TAP, segments: ['The old man', 'wished that I may', 'succeed in life.'], wrong: 1, fix: 'wished that I might' }, 'may → might — এই নিয়ম।'),
        q('correct', 2, 'narr.exclamations', { prompt: { en: 'He exclaimed that alas he had lost everything.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He exclaimed with sorrow that he had lost everything.', 'He exclaimed sadly that he had lost everything.'] }, 'alas মুছে with sorrow।'),
        q('translate', 2, 'narr.exclamations', { prompt: { bn: 'সে আমাকে ধন্যবাদ দিল।' }, accept: ['He thanked me.', 'She thanked me.'] }, 'thank you → thanked — এই নিয়ম।'),
        q('translate', 3, 'narr.exclamations', { prompt: { bn: 'সে কামনা করল যেন আমি দীর্ঘজীবী হই।' }, accept: ['She wished that I might live long.', 'He wished that I might live long.', 'She prayed that I might live long.', 'He prayed that I might live long.', 'She wished me a long life.', 'He wished me a long life.'] }, 'wished that … might — এই নিয়ম।'),
      ],
    }),
  ],
};
