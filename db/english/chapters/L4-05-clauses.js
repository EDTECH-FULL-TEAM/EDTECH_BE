'use strict';

/**
 * L4-05 Clauses. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: clause vs phrase vs sentence, independent and dependent clauses; noun clauses and their jobs (subject,
 * object, complement, after a preposition, in apposition); adjective (relative) clauses with who / whom / whose /
 * which / that, and where only "that" fits; defining vs non-defining clauses (commas, no "that"); adverb
 * clauses and their kinds. L3-17 taught how to build them; this chapter is about recognising and classifying
 * them, which is what exam "clause analysis" asks for.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-05-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-05',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'খণ্ডবাক্য (clause) চেনা ও শ্রেণিবিভাগ: clause, phrase আর sentence-এর পার্থক্য, স্বাধীন ও অধীন clause, noun clause-এর কাজ, adjective clause-এ who / whom / whose / which / that, কমাসহ আর কমা ছাড়া relative clause, আর adverb clause-এর প্রকারভেদ।',
    en: 'Recognising and classifying clauses: noun, adjective (relative) and adverb clauses, defining and non-defining.',
  },
  prerequisites: ['L3-17', 'L4-03'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Clause, phrase and sentence', bn: 'clause, phrase আর sentence' },
      minutes: 10,
      concepts: ['clause.basics'],
      learn: '**Phrase** (শব্দগুচ্ছ) — কয়েকটা শব্দ, কিন্তু **কর্তা আর সমাপিকা ক্রিয়া একসঙ্গে নেই**: in the morning, a cup of tea, to win the match। **Clause** (খণ্ডবাক্য) — যেখানে **কর্তা + সমাপিকা ক্রিয়া** দুটোই আছে: when **he came**, that **she is ill**। যে clause একা পূর্ণ অর্থ দেয় সেটা **independent / main clause** (প্রধান খণ্ডবাক্য), আর যে একা দাঁড়াতে পারে না সেটা **dependent / subordinate clause** (অধীন খণ্ডবাক্য)।',
      why: 'WBCS আর স্কুল-কলেজের পরীক্ষায় "Pick out the clause and name its kind" আর "phrase না clause" প্রশ্ন নিয়মিত আসে। লেখার দিক থেকেও জরুরি — অধীন clause একা বাক্য হিসেবে লিখলে (Because he was ill.) সেটা অসম্পূর্ণ বাক্য, যা পরীক্ষক সঙ্গে সঙ্গে ধরেন।',
      concept: `**পার্থক্য এক নজরে**

| গঠন | কর্তা + সমাপিকা ক্রিয়া? | একা অর্থ? | উদাহরণ |
|---|---|---|---|
| Phrase | না | না | in the morning · to win the match |
| Dependent clause | হ্যাঁ | না | when he came · because she was ill |
| Independent clause | হ্যাঁ | হ্যাঁ | he went home · she was ill |
| Sentence | এক বা বেশি clause | হ্যাঁ | When he came, we were eating. |

**সমাপিকা ক্রিয়া (finite verb):** কাল আর কর্তা অনুযায়ী রূপ বদলায় — is, came, will go, has eaten।
**অসমাপিকা (non-finite):** to go, going, gone — এরা phrase বানায়, clause নয়।`,
      explain: `**পরীক্ষা করার উপায় — "কে কী করে?"**
1. শব্দগুচ্ছে কর্তা আর সমাপিকা ক্রিয়া খোঁজো।
2. দুটোই থাকলে clause, না থাকলে phrase।
3. clause-এর শুরুতে when, because, if, that, who, which থাকলে সাধারণত dependent।

| শব্দগুচ্ছ | কী | কেন |
|---|---|---|
| after the meeting | phrase | ক্রিয়া নেই |
| after the meeting ended | clause | কর্তা meeting, ক্রিয়া ended |
| to pass the exam | phrase | to pass — অসমাপিকা |
| so that he may pass | clause | কর্তা he, ক্রিয়া may pass |

**একটা বাক্যে কতগুলো clause?** যতগুলো সমাপিকা ক্রিয়া, ততগুলো clause।
- I know **that** he **is** honest. → know, is — দুটো clause।
- The man **who** **came** yesterday **is** my uncle. → came, is — দুটো clause।

**অসম্পূর্ণ বাক্য (fragment) এড়াও:**
- Because he was ill. ✗ (একা চলে না)
- He stayed at home because he was ill. ✓

clause চেনা শিখলে বাকি অংশগুলো সহজ হবে — কারণ পরের তিনটে অংশে আমরা দেখব অধীন clause বাক্যে কী কাজ করছে: নামপদের, বিশেষণের, না ক্রিয়াবিশেষণের। আগে শুধু সীমানাটা ঠিক করে চিনে নাও — clause কোথায় শুরু, কোথায় শেষ।

**মনে রাখার উপায়:** "কর্তা + সমাপিকা ক্রিয়া = clause; না থাকলে phrase।"

**পরীক্ষার ফাঁদ:** "on hearing the news" — দেখতে লম্বা, কিন্তু সমাপিকা ক্রিয়া নেই: এটা **phrase**।`,
      rules: [
        { formula: 'clause = subject + finite verb · phrase = no subject-finite verb pair', note: 'কর্তা ও সমাপিকা ক্রিয়া থাকলেই clause।' },
        { formula: 'number of finite verbs = number of clauses', note: 'সমাপিকা ক্রিয়া গুনে clause গোনো।' },
      ],
      examples: [
        ex('সকালে', 'in the morning', 'phrase — ক্রিয়া নেই।'),
        ex('যখন সে এল', 'when he came', 'অধীন clause — একা চলে না।'),
        ex('সে বাড়ি গেল।', 'He went home.', 'স্বাধীন clause।'),
        ex('আমি জানি যে সে সৎ।', 'I know that he is honest.', 'দুটো সমাপিকা ক্রিয়া — দুটো clause।'),
        ex('পরীক্ষায় পাস করতে', 'to pass the exam', 'phrase — অসমাপিকা ক্রিয়া।'),
        ex('সে অসুস্থ ছিল বলে বাড়িতে থাকল।', 'He stayed at home because he was ill.', 'প্রধান + অধীন clause।'),
      ],
      translate: [
        { bn: 'সে অসুস্থ ছিল বলে বাড়িতে থাকল।', en: 'He stayed at home because he was ill.', literal: 'Because he was ill.', note: 'অধীন clause একা বাক্য নয়।' },
        { bn: 'আমি জানি যে সে সৎ।', en: 'I know that he is honest.', note: 'দুটো clause।' },
        { bn: 'যে লোকটা কাল এসেছিল সে আমার কাকা।', en: 'The man who came yesterday is my uncle.' },
        { bn: 'মিটিং শেষ হওয়ার পরে আমরা বাড়ি গেলাম।', en: 'We went home after the meeting ended.' },
      ],
      rightWrong: [
        { wrong: 'Because he was ill.', right: 'He stayed at home because he was ill.', why: 'অধীন clause একা চলে না।' },
        { wrong: 'When the bell rang.', right: 'When the bell rang, the students left.', why: 'প্রধান clause লাগে।' },
        { wrong: 'Although she tried hard.', right: 'Although she tried hard, she failed.', why: 'অসম্পূর্ণ বাক্য।' },
      ],
      mistakes: [
        { title: 'লম্বা phrase-কে clause ভাবা', body: '**on reaching the station** বা **to make his parents happy** — যত লম্বাই হোক, সমাপিকা ক্রিয়া নেই, তাই **phrase।**' },
        { title: 'অধীন clause একা লেখা', body: 'উত্তরে **"Because it was raining."** একা লিখলে ভুল — প্রধান clause যোগ করো।' },
      ],
      realLife: 'নিজের লেখা যাচাই করতে: প্রতিটা বাক্যে অন্তত একটা প্রধান clause আছে কিনা দেখো — **"When I reached the office, the meeting had started."**',
      revision: [
        'clause-এ কর্তা আর সমাপিকা ক্রিয়া দুটোই থাকে।',
        'phrase-এ এই জোড়া নেই — to go, going, in the morning।',
        'প্রধান clause একা দাঁড়ায়; অধীন clause পারে না।',
        'সমাপিকা ক্রিয়া গুনলে clause-এর সংখ্যা মেলে।',
      ],
      items: [
        q('mcq', 1, 'clause.basics', { prompt: { bn: 'কোনটি clause?' }, options: ['in the morning', 'when he came', 'to win the match'], answer: 1, whyWrong: ['ক্রিয়া নেই — phrase।', null, 'অসমাপিকা — phrase।'] }, 'কর্তা he + ক্রিয়া came।'),
        q('mcq', 1, 'clause.basics', { prompt: { bn: 'কোনটি phrase?' }, options: ['after the meeting', 'after the meeting ended', 'the meeting ended'], answer: 0, whyWrong: [null, 'কর্তা আর ক্রিয়া আছে — clause।', 'clause — মনে রাখো।'] }, 'ক্রিয়া নেই — phrase।'),
        q('mcq', 2, 'clause.basics', { prompt: { en: 'I know that he is honest.', bn: 'এই বাক্যে কয়টা clause?' }, options: ['এক', 'দুই', 'তিন'], answer: 1, whyWrong: ['সমাপিকা ক্রিয়া দুটো।', null, 'সমাপিকা ক্রিয়া দুটো।'] }, 'know আর is — দুই clause।'),
        q('mcq', 2, 'clause.basics', { prompt: { bn: 'কোনটি অসম্পূর্ণ বাক্য (fragment)?' }, options: ['He went home.', 'Because he was tired.', 'He was tired, so he went home.'], answer: 1, whyWrong: ['সম্পূর্ণ।', null, 'সম্পূর্ণ।'] }, 'অধীন clause একা।'),
        q('mcq', 3, 'clause.basics', { prompt: { en: 'On hearing the news, she began to cry.', bn: '"On hearing the news" কী?' }, options: ['dependent clause', 'phrase', 'independent clause'], answer: 1, whyWrong: ['সমাপিকা ক্রিয়া নেই।', null, 'একা অর্থ দেয় না, ক্রিয়াও নেই।'] }, 'hearing — অসমাপিকা, তাই phrase।'),
        q('mcq', 3, 'clause.basics', { prompt: { en: 'The man who came yesterday is my uncle.', bn: 'প্রধান clause কোনটি?' }, options: ['who came yesterday', 'The man is my uncle', 'came yesterday is'], answer: 1, whyWrong: ['এটা অধীন clause।', null, 'অর্থহীন টুকরো।'] }, 'প্রধান — the man is my uncle।'),
        q('fill', 1, 'clause.basics', { prompt: { en: 'A clause has a subject and a ___ verb.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['finite'] }, 'সমাপিকা — finite।'),
        q('fill', 2, 'clause.basics', { prompt: { en: '"To pass the exam" is a ___.', bn: 'phrase না clause?' }, accept: ['phrase'] }, 'অসমাপিকা — phrase।'),
        q('error', 2, 'clause.basics', { prompt: TAP, segments: ['Although she practised daily.', 'She did not', 'win the prize.'], wrong: 0, fix: 'Although she practised daily,' }, 'অধীন clause আলাদা বাক্য নয় — কমা দিয়ে জোড়ো।'),
        q('error', 3, 'clause.basics', { prompt: TAP, segments: ['When the train arrived.', 'We got in', 'quickly.'], wrong: 0, fix: 'When the train arrived,' }, 'অধীন clause প্রধানের সঙ্গে জোড়ো।'),
        q('correct', 2, 'clause.basics', { prompt: { en: 'Because he was ill. He stayed at home.', bn: 'একটা বাক্যে ঠিক করে লেখো।' }, accept: ['He stayed at home because he was ill.', 'Because he was ill, he stayed at home.', 'As he was ill, he stayed at home.', 'He was ill, so he stayed at home.'], strictPunctuation: true }, 'অধীন + প্রধান clause।'),
        q('translate', 2, 'clause.basics', { prompt: { bn: 'আমি জানি যে সে মিথ্যা বলছে।' }, accept: ['I know that he is lying.', 'I know that she is lying.', 'I know he is lying.', 'I know she is lying.', 'I know that he is telling a lie.', 'I know that she is telling a lie.'] }, 'দুটো clause।'),
        q('translate', 3, 'clause.basics', { prompt: { bn: 'মিটিং শেষ হওয়ার পরে আমরা বাড়ি গেলাম।' }, accept: ['We went home after the meeting ended.', 'After the meeting ended, we went home.', 'We went home after the meeting was over.', 'After the meeting was over, we went home.', 'We went home when the meeting ended.'] }, 'প্রধান + সময়ের clause।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Noun clauses and their jobs', bn: 'noun clause আর তার কাজ' },
      minutes: 12,
      concepts: ['clause.noun'],
      learn: '**Noun clause** বাক্যে নামপদের কাজ করে — তাই নামপদ যেখানে বসে, এটাও সেখানে বসে। পাঁচটা কাজ: (১) **কর্তা** — **What he said** was true. (২) **কর্ম** — I know **that he is honest**. (৩) **পূরক** — The truth is **that he lied**. (৪) **preposition-এর কর্ম** — Listen to **what the teacher says**. (৫) **apposition (সমার্থক ব্যাখ্যা)** — The news **that he had won** pleased us. চেনার উপায়: clause-টাকে **"it / this"** দিয়ে বদলে দেখো — অর্থ দাঁড়ালে noun clause।',
      why: 'clause analysis-এর প্রশ্নে সবচেয়ে বেশি আসে "Name the clause and state its function" — noun clause কর্তা, কর্ম না পূরক, সেটাই জিজ্ঞাসা। চিঠি আর প্রতিবেদনেও এই গঠন খুব লাগে: "What we need is more time. The fact that prices are rising worries everyone."',
      concept: `**noun clause-এর পাঁচ কাজ**

| কাজ | উদাহরণ | "it" দিয়ে পরীক্ষা |
|---|---|---|
| কর্তা | **What he said** was true. | **It** was true. |
| কর্ম | I know **that he is honest**. | I know **it**. |
| পূরক | The truth is **that he lied**. | The truth is **this**. |
| preposition-এর কর্ম | Listen to **what the teacher says**. | Listen to **it**. |
| apposition | The news **that he had won** pleased us. | (news-এর ব্যাখ্যা) |

**শুরুর শব্দ:** that, what, whether, if, who, when, where, why, how, whatever, whoever`,
      explain: `**কর্তা হিসেবে that-clause:** সাধারণত it দিয়ে শুরু করে পেছনে পাঠানো হয়।
- **That he is honest** is known to all. (আনুষ্ঠানিক)
- **It** is known to all **that he is honest**. (স্বাভাবিক)

**apposition বনাম relative clause:**
| ধরন | উদাহরণ | পরীক্ষা |
|---|---|---|
| apposition (noun) | The news **that he had won** pleased us. | that বাদ দিলে বাক্য পূর্ণ: he had won — খবরটা কী, তা বলছে। |
| relative (adjective) | The news **that he brought** pleased us. | that = news, brought-এর কর্ম; অংশটা অসম্পূর্ণ। |

**whether / if:**
- I don't know **whether** he will come. (কর্ম)
- **Whether** he will come is uncertain. (কর্তা — এখানে if চলে না)

**noun clause-এ প্রশ্নের ক্রম নয়:**
- I wonder **where he lives**. (where does he live ✗)

পরীক্ষায় noun clause-এর কাজ বলতে হলে প্রথমে প্রধান clause-এর ক্রিয়াটা খুঁজে বের করো। তারপর প্রশ্ন করো — কে বা কী এই কাজ করছে (কর্তা), কাকে বা কী (কর্ম), নাকি is / was-এর পরে বসে কর্তার পরিচয় দিচ্ছে (পূরক)। উত্তরের অংশটাই noun clause-এর কাজ।

**মনে রাখার উপায়:** "it দিয়ে বদলাও — দাঁড়ালে noun clause; ক্রিয়ার আগে কর্তা, পরে কর্ম, is-এর পরে পূরক।"

**পরীক্ষার ফাঁদ:** "If he will come is not certain." → কর্তার জায়গায় if নয়, আর will ঠিক রাখো: **Whether he will come is not certain.**`,
      rules: [
        { formula: 'noun clause = subject / object / complement / object of preposition / apposition', note: 'নামপদের যেকোনো কাজ করে।' },
        { formula: 'test: replace the clause with "it"', note: 'it বসালে অর্থ দাঁড়ালে noun clause।' },
      ],
      examples: [
        ex('সে যা বলেছিল তা সত্যি।', 'What he said was true.', 'কর্তা।'),
        ex('আমি জানি যে সে সৎ।', 'I know that he is honest.', 'কর্ম।'),
        ex('আসল কথা হলো সে মিথ্যা বলেছিল।', 'The truth is that he lied.', 'পূরক।'),
        ex('শিক্ষক যা বলেন মন দিয়ে শোনো।', 'Listen to what the teacher says.', 'preposition-এর কর্ম।'),
        ex('সে জিতেছে — এই খবরে আমরা খুশি হলাম।', 'The news that he had won pleased us.', 'apposition — মনে রাখো।'),
        ex('সে আসবে কিনা নিশ্চিত নয়।', 'Whether he will come is not certain.', 'কর্তা — whether।'),
      ],
      translate: [
        { bn: 'সে আসবে কিনা নিশ্চিত নয়।', en: 'Whether he will come is not certain.', literal: 'If he will come is not certain.', note: 'কর্তার জায়গায় whether।' },
        { bn: 'সে যা বলেছিল তা সত্যি।', en: 'What he said was true.', note: 'noun clause কর্তা।' },
        { bn: 'আমি জানি না সে কোথায় থাকে।', en: 'I don\'t know where he lives.' },
        { bn: 'শিক্ষক যা বলেন মন দিয়ে শোনো।', en: 'Listen carefully to what the teacher says.' },
      ],
      rightWrong: [
        { wrong: 'If he will come is not certain.', right: 'Whether he will come is not certain.', why: 'কর্তার জায়গায় if চলে না।' },
        { wrong: 'I don\'t know where does he live.', right: 'I don\'t know where he lives.', why: 'noun clause-এ প্রশ্নের ক্রম নয়।' },
        { wrong: 'What he said it was true.', right: 'What he said was true.', why: 'কর্তা দুবার বসেছে।' },
      ],
      mistakes: [
        { title: 'কর্তা দুবার', body: '**What she wants it is a job.** ভুল — clause-টাই কর্তা: **What she wants is a job।**' },
        { title: 'apposition আর relative গুলিয়ে ফেলা', body: '"The fact **that he is poor**" — that-এর পরে সম্পূর্ণ বাক্য, তাই **noun clause (apposition)।** "The fact **that he told me**" — told-এর কর্ম নেই, that-ই কর্ম, তাই **adjective clause।**' },
      ],
      realLife: 'প্রতিবেদনে: **"What the villagers need is a bridge. The fact that the river floods every year is well known. Whether the work will start this year is still unclear."**',
      revision: [
        'noun clause = কর্তা, কর্ম, পূরক, preposition-এর কর্ম, apposition।',
        'it দিয়ে বদলে পরীক্ষা করো।',
        'কর্তার জায়গায় whether, if নয়।',
        'noun clause-এ প্রশ্নের ক্রম নয়।',
      ],
      items: [
        q('mcq', 1, 'clause.noun', { prompt: { en: 'What he said was true.', bn: '"What he said" কোন কাজ করছে?' }, options: ['কর্তা', 'কর্ম', 'পূরক'], answer: 0, whyWrong: [null, 'ক্রিয়ার আগে আছে — কর্তা।', 'is-এর পরে নেই।'] }, 'ক্রিয়ার আগে — কর্তা।'),
        q('mcq', 1, 'clause.noun', { prompt: { en: 'I know that he is honest.', bn: '"that he is honest" কোন কাজ করছে?' }, options: ['কর্তা', 'কর্ম', 'apposition'], answer: 1, whyWrong: ['কর্তা I।', null, 'কোনো নামপদের ব্যাখ্যা নয়।'] }, 'know-এর কর্ম।'),
        q('mcq', 2, 'clause.noun', { prompt: { en: 'The truth is that he lied.', bn: '"that he lied" কোন কাজ করছে?' }, options: ['কর্ম', 'পূরক', 'কর্তা'], answer: 1, whyWrong: ['is-এর কর্ম হয় না।', null, 'কর্তা the truth।'] }, 'is-এর পরে — পূরক।'),
        q('mcq', 2, 'clause.noun', { prompt: { en: 'Listen to what the teacher says.', bn: '"what the teacher says" কোন কাজ করছে?' }, options: ['preposition-এর কর্ম', 'কর্তা', 'adjective clause'], answer: 0, whyWrong: [null, 'কর্তা উহ্য you।', 'নামপদের কাজ করছে।'] }, 'to-এর পরে — preposition-এর কর্ম।'),
        q('mcq', 3, 'clause.noun', { prompt: { en: 'The news that he had won pleased us.', bn: '"that he had won" কোন clause?' }, options: ['noun clause (apposition)', 'adjective clause', 'adverb clause'], answer: 0, whyWrong: [null, 'that-এর পরে সম্পূর্ণ বাক্য — news-এর বিষয়বস্তু।', 'সময়, কারণ কিছু বোঝাচ্ছে না।'] }, 'খবরটা কী — apposition।'),
        q('mcq', 3, 'clause.noun', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['If he will agree is doubtful.', 'Whether he will agree is doubtful.', 'Whether will he agree is doubtful.'], answer: 1, whyWrong: ['কর্তার জায়গায় if নয়।', null, 'প্রশ্নের ক্রম নয়।'] }, 'কর্তা — whether।'),
        q('fill', 1, 'clause.noun', { prompt: { en: 'I don\'t know ___ he will come.', bn: '"সে আসবে কিনা"' }, accept: ['whether', 'if'] }, 'কিনা — whether / if।'),
        q('fill', 2, 'clause.noun', { prompt: { en: '___ he said was true.', bn: '"সে যা বলেছিল"' }, accept: ['What'] }, 'যা — what।'),
        q('error', 2, 'clause.noun', { prompt: TAP, segments: ['Nobody knows', 'where has she gone', 'after the class.'], wrong: 1, fix: 'where she has gone' }, 'noun clause-এ প্রশ্নের ক্রম নয়।'),
        q('error', 3, 'clause.noun', { prompt: TAP, segments: ['What the farmers need', 'it is', 'timely rain.'], wrong: 1, fix: 'is' }, 'কর্তা দুবার নয়।'),
        q('correct', 2, 'clause.noun', { prompt: { en: 'I wonder where does he work.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I wonder where he works.'] }, 'কর্তা + ক্রিয়া।'),
        q('translate', 2, 'clause.noun', { prompt: { bn: 'সে যা বলেছিল তা সত্যি।' }, accept: ['What he said was true.', 'What she said was true.', 'What he said is true.', 'What she said is true.'] }, 'noun clause কর্তা।'),
        q('translate', 3, 'clause.noun', { prompt: { bn: 'সে আসবে কিনা নিশ্চিত নয়।' }, accept: ['Whether he will come is not certain.', 'Whether she will come is not certain.', 'Whether he will come is uncertain.', 'Whether she will come is uncertain.', 'It is not certain whether he will come.', 'It is not certain whether she will come.', 'It is uncertain whether he will come.', 'It is not certain if he will come.'] }, 'whether — কর্তা।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Adjective clauses: who, whom, whose, which, that', bn: 'বিশেষণের কাজ করা clause — who, whom, whose, which, that' },
      minutes: 14,
      concepts: ['clause.adjective'],
      learn: '**Adjective (relative) clause** একটা নামপদের বর্ণনা দেয় — বিশেষণের মতো। The boy **who won the prize** is my brother. শুরু হয় relative pronoun দিয়ে: মানুষ কর্তা হলে **who**, মানুষ কর্ম হলে **whom**, সম্বন্ধে **whose**, জিনিস বা প্রাণীতে **which**, আর **that** মানুষ-জিনিস দুটোতেই (কমা ছাড়া)। জায়গা আর সময়ে **where / when**।',
      why: 'who বনাম whom, which বনাম that — উচ্চতর পরীক্ষার error spotting-এ এগুলো প্রায় নিশ্চিত। কিছু জায়গায় শুধু **that** বসে (superlative, all, only, nothing-এর পরে) — এই নিয়মটা খুব চেনা প্রশ্ন। আর preposition-এর পরে **whom / which** — that কখনও নয়।',
      concept: `**কোন শব্দ কখন**

| শব্দ | কার জন্য | কাজ | উদাহরণ |
|---|---|---|---|
| who | মানুষ | কর্তা | The boy **who won** is my brother. |
| whom | মানুষ | কর্ম | The man **whom you met** is a doctor. |
| whose | মানুষ / জিনিস | সম্বন্ধ | The girl **whose bag was lost** is crying. |
| which | জিনিস / প্রাণী | কর্তা / কর্ম | The book **which I bought** is useful. |
| that | মানুষ / জিনিস | কর্তা / কর্ম (কমা ছাড়া) | The pen **that you gave me** writes well. |
| where / when | জায়গা / সময় | — | the village **where I was born** |`,
      explain: `**who বনাম whom — পরীক্ষা:** clause-এর ভেতরে he / him বসিয়ে দেখো।
- The man ___ you met → you met **him** → **whom**।
- The man ___ met you → **he** met you → **who**।

**শুধু that বসে:**
| পরে | উদাহরণ |
|---|---|
| superlative | This is **the best** film **that** I have seen. |
| all, everything, nothing, anything | **All that** glitters is not gold. |
| only, the same, the first / last | He is **the only** man **that** can help. |
| মানুষ + জিনিস একসঙ্গে | the boy and his dog **that** were lost |

**preposition-এর পরে that নয়:**
- the man **to whom** I spoke ✓ / the man **to that** I spoke ✗
- the house **in which** he lives ✓
- (কথ্যে preposition শেষে: the man **who / that** I spoke **to** — চলে)

**relative pronoun বাদ দেওয়া যায়** শুধু যখন সেটা কর্ম: The book (**that**) I bought is useful. কর্তা হলে নয়: The boy **who** won… (who বাদ ✗)

**antecedent-এর কাছে বসাও:** The boy **who** is clever is my cousin, not "The boy is my cousin who is clever" (অর্থ গুলিয়ে যায়)।

**whose — জিনিসেও চলে:** a house **whose** roof is red।

relative clause লিখতে গেলে আগে ঠিক করো clause-টা কোন নামপদের বর্ণনা দিচ্ছে — সেই নামপদ মানুষ না জিনিস, আর clause-এর ভেতরে সে কর্তা না কর্ম। এই দুই উত্তরেই relative pronoun ঠিক হয়ে যায়। তারপর clause-টা ওই নামপদের ঠিক পরেই বসাও।

**মনে রাখার উপায়:** "he → who, him → whom; superlative / all / only-র পরে that; preposition-এর পরে that নয়।"

**পরীক্ষার ফাঁদ:** "This is the best film which I have ever seen." → superlative-এর পরে **that**।`,
      rules: [
        { formula: 'who = he (subject) · whom = him (object) · whose = his', note: 'he / him বসিয়ে who / whom বাছো।' },
        { formula: 'only that: after superlative, all, only, nothing · never that after a preposition', note: 'that-এর বিশেষ নিয়ম।' },
      ],
      examples: [
        ex('যে ছেলেটি পুরস্কার জিতেছে সে আমার ভাই।', 'The boy who won the prize is my brother.', 'who — কর্তা।'),
        ex('তুমি যাঁর সঙ্গে দেখা করেছিলে তিনি ডাক্তার।', 'The man whom you met is a doctor.', 'whom — কর্ম।'),
        ex('যে মেয়েটির ব্যাগ হারিয়েছে সে কাঁদছে।', 'The girl whose bag was lost is crying.', 'whose — সম্বন্ধ।'),
        ex('আমার দেখা সবচেয়ে ভালো ছবি এটা।', 'This is the best film that I have seen.', 'superlative-এর পরে that।'),
        ex('যাঁর সঙ্গে আমি কথা বলছিলাম তিনি প্রধান শিক্ষক।', 'The man to whom I was talking is the headmaster.', 'preposition + whom — মনে রাখো।'),
        ex('চকচক করলেই সোনা হয় না।', 'All that glitters is not gold.', 'all-এর পরে that।'),
      ],
      translate: [
        { bn: 'তুমি যাঁর সঙ্গে দেখা করেছিলে তিনি ডাক্তার।', en: 'The man whom you met is a doctor.', literal: 'Whom you met, he is a doctor.', note: 'clause নামপদের ঠিক পরে।' },
        { bn: 'আমার দেখা সবচেয়ে ভালো ছবি এটা।', en: 'This is the best film that I have ever seen.', note: 'superlative-এর পরে that।' },
        { bn: 'যে মেয়েটির ব্যাগ হারিয়েছে সে কাঁদছে।', en: 'The girl whose bag was lost is crying.' },
        { bn: 'আমি যে গ্রামে জন্মেছি সেটা নদীর ধারে।', en: 'The village where I was born is on a river.' },
      ],
      rightWrong: [
        { wrong: 'The man who you met is a doctor.', right: 'The man whom you met is a doctor.', why: 'কর্ম — whom (আনুষ্ঠানিক)।' },
        { wrong: 'This is the best film which I have seen.', right: 'This is the best film that I have seen.', why: 'superlative-এর পরে that।' },
        { wrong: 'The man to that I spoke is the manager.', right: 'The man to whom I spoke is the manager.', why: 'preposition-এর পরে that নয়।' },
      ],
      mistakes: [
        { title: 'relative clause-এ সর্বনাম দুবার', body: '**The book which I bought it is useful.** ভুল — which-ই কর্ম: **The book which I bought is useful।**' },
        { title: 'whose আর who\'s', body: '**whose** = যার (সম্বন্ধ); **who\'s** = who is। **The boy whose father is a doctor** — who\'s নয়।' },
      ],
      realLife: 'পরিচয় দিতে: **"Mr Sen, whom you met yesterday, is the officer who handles admissions. The form that you need is on the website."**',
      revision: [
        'who — কর্তা, whom — কর্ম, whose — সম্বন্ধ, which — জিনিস।',
        'superlative, all, only, nothing-এর পরে that।',
        'preposition-এর পরে whom / which, that নয়।',
        'relative clause-এ সর্বনাম দুবার নয়।',
      ],
      items: [
        q('mcq', 1, 'clause.adjective', { prompt: { en: 'The boy ___ won the prize is my brother.', bn: 'ঠিক শব্দ বাছো।' }, options: ['who', 'whom', 'which'], answer: 0, whyWrong: [null, 'কর্তা — who।', 'মানুষ — which নয়।'] }, 'মানুষ কর্তা — who।'),
        q('mcq', 1, 'clause.adjective', { prompt: { en: 'The girl ___ bag was lost is crying.', bn: 'ঠিক শব্দ বাছো।' }, options: ['who', 'whose', 'who\'s'], answer: 1, whyWrong: ['সম্বন্ধ লাগে।', null, 'who\'s = who is — মনে রাখো।'] }, 'সম্বন্ধ — whose।'),
        q('mcq', 2, 'clause.adjective', { prompt: { en: 'The man ___ you met yesterday is a doctor.', bn: 'আনুষ্ঠানিক ইংরেজিতে ঠিক শব্দ বাছো।' }, options: ['who', 'whom', 'whose'], answer: 1, whyWrong: ['you met him — কর্ম।', null, 'সম্বন্ধ নয়।'] }, 'him → whom — এই নিয়ম।'),
        q('mcq', 2, 'clause.adjective', { prompt: { en: 'This is the best film ___ I have ever seen.', bn: 'ঠিক শব্দ বাছো।' }, options: ['which', 'that', 'what'], answer: 1, whyWrong: ['superlative-এর পরে that।', null, 'what নামপদের পরে বসে না।'] }, 'superlative — that — এই নিয়ম।'),
        q('mcq', 3, 'clause.adjective', { prompt: { en: 'The man to ___ I spoke is the manager.', bn: 'ঠিক শব্দ বাছো।' }, options: ['that', 'who', 'whom'], answer: 2, whyWrong: ['preposition-এর পরে that নয়।', 'preposition-এর পরে whom।', null] }, 'preposition + whom — এই নিয়ম।'),
        q('mcq', 3, 'clause.adjective', { prompt: { bn: 'কোন বাক্যে relative pronoun বাদ দেওয়া যায়?' }, options: ['The boy who won the race is my cousin.', 'The book that I bought is useful.', 'The man who lives next door is a doctor.'], answer: 1, whyWrong: ['who কর্তা — বাদ যায় না।', null, 'who কর্তা — বাদ যায় না।'] }, 'কর্ম হলে বাদ দেওয়া যায়।'),
        q('fill', 1, 'clause.adjective', { prompt: { en: 'The book ___ I bought is useful.', bn: 'জিনিস — ঠিক শব্দ লেখো।' }, accept: ['which', 'that'] }, 'জিনিস — which / that।'),
        q('fill', 2, 'clause.adjective', { prompt: { en: 'All ___ glitters is not gold.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['that'] }, 'all-এর পরে that।'),
        q('error', 2, 'clause.adjective', { prompt: TAP, segments: ['The pen', 'which I lost it', 'was a gift.'], wrong: 1, fix: 'which I lost' }, 'সর্বনাম দুবার নয়।'),
        q('error', 3, 'clause.adjective', { prompt: TAP, segments: ['He is the only person', 'which can solve', 'this problem.'], wrong: 1, fix: 'that can solve' }, 'only-র পরে that।'),
        q('correct', 2, 'clause.adjective', { prompt: { en: 'The house in that he lives is very old.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The house in which he lives is very old.', 'The house which he lives in is very old.', 'The house that he lives in is very old.', 'The house where he lives is very old.', 'The house he lives in is very old.'] }, 'preposition-এর পরে which।'),
        q('translate', 2, 'clause.adjective', { prompt: { bn: 'যে মেয়েটির ব্যাগ হারিয়েছে সে কাঁদছে।' }, accept: ['The girl whose bag was lost is crying.', 'The girl whose bag has been lost is crying.', 'The girl whose bag is lost is crying.', 'The girl who lost her bag is crying.', 'The girl who has lost her bag is crying.'] }, 'সম্বন্ধ — whose।'),
        q('translate', 3, 'clause.adjective', { prompt: { bn: 'আমার দেখা সবচেয়ে ভালো ছবি এটা।' }, accept: ['This is the best film that I have ever seen.', 'This is the best film I have ever seen.', 'This is the best film that I have seen.', 'This is the best film I have seen.', 'This is the best movie that I have ever seen.', 'This is the best movie I have ever seen.'] }, 'superlative-এর পরে that।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Defining and non-defining clauses', bn: 'কমাসহ আর কমা ছাড়া relative clause' },
      minutes: 12,
      concepts: ['clause.defining'],
      learn: 'relative clause দুই রকম। **Defining** (চিহ্নিতকারী) — কোন জিনিস বা মানুষ, তা চিনিয়ে দেয়; বাদ দিলে অর্থ অসম্পূর্ণ; **কমা নেই**: The students **who passed** got a prize. (শুধু পাস করারা) **Non-defining** (বাড়তি তথ্য) — আগেই চেনা জিনিসের বাড়তি খবর দেয়; বাদ দিলেও বাক্য পূর্ণ; **দুই পাশে কমা**, আর **that চলে না**: My father, **who is a teacher**, lives in Kolkata.',
      why: 'কমা দিলে বা না দিলে অর্থ বদলে যায় — এটা উচ্চতর পরীক্ষা আর আনুষ্ঠানিক লেখার একটা সূক্ষ্ম কিন্তু জরুরি দিক। "My mother who is a nurse…" (কমা ছাড়া) পড়লে মনে হয় তোমার একাধিক মা! আর non-defining-এ that বসানো error spotting-এর পরিচিত প্রশ্ন।',
      concept: `**দুই রকম**

| | Defining | Non-defining |
|---|---|---|
| কাজ | কোনটা, তা চেনায় | বাড়তি তথ্য দেয় |
| বাদ দিলে | অর্থ অসম্পূর্ণ | বাক্য পূর্ণ থাকে |
| কমা | নেই | দুই পাশে |
| that | চলে | চলে না |
| relative pronoun বাদ | কর্ম হলে চলে | কখনও না |
| উদাহরণ | The students **who passed** got a prize. | My father, **who is a teacher**, lives in Kolkata. |

**অর্থের পার্থক্য:**
- The students **who passed** got a prize. → শুধু পাস করা ছাত্ররা।
- The students, **who passed**, got a prize. → সব ছাত্রই পাস করেছে আর সবাই পুরস্কার পেয়েছে।`,
      explain: `**non-defining কখন প্রায় নিশ্চিত:**
| নামপদ | উদাহরণ |
|---|---|
| নিজস্ব নাম | Kolkata, **which** is on the Hooghly, is a big city. |
| একমাত্র সম্পর্ক | My mother, **who** is a nurse, works at night. |
| আগেই নির্দিষ্ট | This book, **which** I bought yesterday, is very useful. |

**which দিয়ে পুরো বাক্যের কথা:** He passed the exam, **which** surprised everyone. (which = পাস করার ঘটনাটা — কমা লাগে, that নয়)

**non-defining-এ that নয়:**
- My father, **that** is a teacher, … ✗ → My father, **who** is a teacher, … ✓

**বাক্যের মাঝে হলে দুটো কমা:** My uncle, **who lives in Delhi**, is visiting us.
**শেষে হলে একটা কমা:** I met Mr Das, **who is our new principal**.

**বাংলায় চেনার উপায়:** "আমার বাবা, যিনি শিক্ষক, …" — বাংলাতেও কমা বসে যখন কথাটা বাড়তি। আর "যে ছাত্ররা পাস করেছে তারা…" — চিহ্নিত করছে, কমা নেই।

লেখার সময় নিজেকে জিজ্ঞেস করো — এই clause-টা বাদ দিলে পাঠক কি বুঝবে কার কথা বলছি? বুঝতে পারলে clause-টা বাড়তি তথ্য, তাই কমা দাও। না বুঝলে clause-টাই চিনিয়ে দিচ্ছে, তাই কমা বাদ।

**মনে রাখার উপায়:** "চেনায় — কমা নেই; জানায় — কমা আছে, that নেই।"

**পরীক্ষার ফাঁদ:** "Kolkata, that is on the Hooghly, is a big city." → **Kolkata, which is on the Hooghly, is a big city.**`,
      rules: [
        { formula: 'defining: no commas, that allowed · non-defining: commas, no that', note: 'চেনালে কমা নেই; বাড়তি তথ্যে কমা।' },
        { formula: 'proper noun / my mother + , who / which …,', note: 'নিজস্ব নাম বা একমাত্র সম্পর্কে non-defining।' },
      ],
      examples: [
        ex('যে ছাত্ররা পাস করেছে তারা পুরস্কার পেয়েছে।', 'The students who passed got a prize.', 'চেনাচ্ছে — কমা নেই।'),
        ex('আমার বাবা, যিনি শিক্ষক, কলকাতায় থাকেন।', 'My father, who is a teacher, lives in Kolkata.', 'বাড়তি তথ্য — কমা।'),
        ex('কলকাতা, যা হুগলির তীরে, একটা বড় শহর।', 'Kolkata, which is on the Hooghly, is a big city.', 'নিজস্ব নাম — কমা।'),
        ex('সে পরীক্ষায় পাস করল, যাতে সবাই অবাক হল।', 'He passed the exam, which surprised everyone.', 'পুরো ঘটনার কথা — which।'),
        ex('আমি মিস্টার দাসের সঙ্গে দেখা করলাম, যিনি আমাদের নতুন অধ্যক্ষ।', 'I met Mr Das, who is our new principal.', 'শেষে একটা কমা।'),
        ex('তুমি যে বইটা দিয়েছিলে সেটা কাজের।', 'The book that you gave me is useful.', 'চেনাচ্ছে — that চলে।'),
      ],
      translate: [
        { bn: 'আমার বাবা, যিনি শিক্ষক, কলকাতায় থাকেন।', en: 'My father, who is a teacher, lives in Kolkata.', literal: 'My father that is a teacher lives in Kolkata.', note: 'বাড়তি তথ্য — কমা, that নয়।' },
        { bn: 'যে ছাত্ররা পাস করেছে তারা পুরস্কার পেয়েছে।', en: 'The students who passed got a prize.', note: 'চেনাচ্ছে — কমা নেই।' },
        { bn: 'সে পরীক্ষায় পাস করল, যাতে সবাই অবাক হল।', en: 'He passed the exam, which surprised everyone.' },
        { bn: 'কলকাতা, যা হুগলির তীরে, একটা বড় শহর।', en: 'Kolkata, which is on the Hooghly, is a big city.' },
      ],
      rightWrong: [
        { wrong: 'My father, that is a teacher, lives in Kolkata.', right: 'My father, who is a teacher, lives in Kolkata.', why: 'non-defining-এ that নয়।' },
        { wrong: 'My mother who is a nurse works at night.', right: 'My mother, who is a nurse, works at night.', why: 'মা একজনই — কমা লাগে।' },
        { wrong: 'He passed the exam, that surprised everyone.', right: 'He passed the exam, which surprised everyone.', why: 'পুরো ঘটনার কথায় which।' },
      ],
      mistakes: [
        { title: 'নিজস্ব নামের পরে কমা ছাড়া', body: '**Darjeeling which is famous for tea is in the hills.** — কমা লাগে: **Darjeeling, which is famous for tea, is in the hills।**' },
        { title: 'চেনানো clause-এ কমা', body: '**The boys, who broke the window, were punished.** — এতে মনে হয় সব ছেলেই জানালা ভেঙেছে। শুধু যারা ভেঙেছে বোঝাতে কমা বাদ দাও।' },
      ],
      realLife: 'আনুষ্ঠানিক চিঠিতে: **"Our school, which was founded in 1925, will celebrate its centenary. Students who wish to take part should register by Friday."**',
      revision: [
        'defining — চেনায়, কমা নেই, that চলে।',
        'non-defining — বাড়তি তথ্য, কমা আছে, that নয়।',
        'নিজস্ব নাম আর "আমার মা / বাবা"-র পরে সাধারণত non-defining।',
        'পুরো ঘটনার কথা বোঝাতে , which।',
      ],
      items: [
        q('mcq', 1, 'clause.defining', { prompt: { bn: 'কোন বাক্যে কমা ঠিক?' }, options: ['My father who is a teacher lives in Kolkata.', 'My father, who is a teacher, lives in Kolkata.', 'My father, who is a teacher lives in Kolkata.'], answer: 1, whyWrong: ['বাবা একজনই — কমা লাগে।', null, 'দ্বিতীয় কমা নেই।'] }, 'বাড়তি তথ্য — দুই পাশে কমা।'),
        q('mcq', 1, 'clause.defining', { prompt: { en: 'Kolkata, ___ is on the Hooghly, is a big city.', bn: 'ঠিক শব্দ বাছো।' }, options: ['that', 'which', 'who'], answer: 1, whyWrong: ['non-defining-এ that নয়।', null, 'জায়গা — who নয়।'] }, 'non-defining — which — এই নিয়ম।'),
        q('mcq', 2, 'clause.defining', { prompt: { en: 'The students who passed got a prize.', bn: 'এর অর্থ কী?' }, options: ['সব ছাত্র পুরস্কার পেয়েছে।', 'শুধু পাস করা ছাত্ররা পুরস্কার পেয়েছে।', 'কেউ পুরস্কার পায়নি।'], answer: 1, whyWrong: ['কমা নেই — চেনাচ্ছে।', null, 'অর্থ উল্টো।'] }, 'defining — শুধু তারা।'),
        q('mcq', 2, 'clause.defining', { prompt: { en: 'He passed the exam, ___ surprised everyone.', bn: 'ঠিক শব্দ বাছো।' }, options: ['that', 'which', 'what'], answer: 1, whyWrong: ['কমার পরে that নয়।', null, 'what এখানে বসে না।'] }, 'পুরো ঘটনা — which।'),
        q('mcq', 3, 'clause.defining', { prompt: { bn: 'কোন বাক্যে relative pronoun বাদ দেওয়া যায় না?' }, options: ['The book that I bought is useful.', 'My car, which I bought last year, is red.', 'The film that we saw was long.'], answer: 1, whyWrong: ['defining, কর্ম — বাদ যায়।', null, 'defining, কর্ম — বাদ যায়।'] }, 'non-defining-এ বাদ যায় না।'),
        q('mcq', 3, 'clause.defining', { prompt: { en: 'The boys, who broke the window, were punished.', bn: 'কমা থাকায় অর্থ কী?' }, options: ['সব ছেলেই জানালা ভেঙেছিল আর শাস্তি পেয়েছে।', 'শুধু যারা ভেঙেছিল তারা শাস্তি পেয়েছে।', 'কেউ জানালা ভাঙেনি।'], answer: 0, whyWrong: [null, 'এটা কমা ছাড়া বাক্যের অর্থ।', 'অর্থ উল্টো।'] }, 'কমা — সবাই।'),
        q('fill', 1, 'clause.defining', { prompt: { en: 'My mother, ___ is a nurse, works at night.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['who'] }, 'non-defining, মানুষ — who।'),
        q('fill', 2, 'clause.defining', { prompt: { en: 'This book, ___ I bought yesterday, is very useful.', bn: 'ঠিক শব্দ লেখো।' }, accept: ['which'] }, 'non-defining, জিনিস — which।'),
        q('error', 2, 'clause.defining', { prompt: TAP, segments: ['Our principal,', 'that joined last year,', 'is very strict.'], wrong: 1, fix: 'who joined last year,' }, 'non-defining-এ that নয়।'),
        q('error', 3, 'clause.defining', { prompt: TAP, segments: ['It rained all day,', 'that spoiled', 'our picnic.'], wrong: 1, fix: 'which spoiled' }, 'পুরো ঘটনা — which।'),
        q('correct', 2, 'clause.defining', { prompt: { en: 'Darjeeling which is famous for tea is in the hills.', bn: 'কমা দিয়ে ঠিক করে লেখো।' }, accept: ['Darjeeling, which is famous for tea, is in the hills.'], strictPunctuation: true }, 'নিজস্ব নাম — দুই পাশে কমা।'),
        q('translate', 2, 'clause.defining', { prompt: { bn: 'আমার বাবা, যিনি শিক্ষক, কলকাতায় থাকেন।' }, accept: ['My father, who is a teacher, lives in Kolkata.'] }, 'non-defining — who — এই নিয়ম।'),
        q('translate', 3, 'clause.defining', { prompt: { bn: 'সে পরীক্ষায় পাস করল, যাতে সবাই অবাক হল।' }, accept: ['He passed the exam, which surprised everyone.', 'She passed the exam, which surprised everyone.', 'He passed the examination, which surprised everyone.', 'She passed the examination, which surprised everyone.', 'He passed the exam, which surprised everybody.', 'She passed the exam, which surprised everybody.'] }, 'পুরো ঘটনা — , which।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Adverb clauses and their kinds', bn: 'adverb clause আর তার প্রকার' },
      minutes: 12,
      concepts: ['clause.adverb'],
      learn: '**Adverb clause** প্রধান clause-এর ক্রিয়া সম্পর্কে বলে — **কখন, কোথায়, কেন, কী উদ্দেশ্যে, কোন শর্তে, কী সত্ত্বেও, কী ফলে, কতটা**। The match stopped **because it rained**. (কেন) প্রকার চেনার সহজ উপায় — শুরুর সংযোগ শব্দ দেখো: when → সময়, where → স্থান, because → কারণ, so that → উদ্দেশ্য, if / unless → শর্ত, though → বৈপরীত্য, so … that → ফল, than / as → তুলনা।',
      why: 'clause analysis-এ "Name the kind of adverb clause" খুব প্রচলিত প্রশ্ন। কিন্তু সংযোগ শব্দ দেখে অন্ধভাবে বললে ভুল হয় — **where** কখনও adjective clause (the house **where** I live), **when** কখনও noun clause (I don\'t know **when** he will come)। তাই কাজটা দেখে বিচার করতে হয়।',
      concept: `**adverb clause-এর প্রকার**

| প্রকার | প্রশ্ন | সংযোগ | উদাহরণ |
|---|---|---|---|
| সময় (time) | কখন? | when, while, after, before, since, until | **When he came**, we were eating. |
| স্থান (place) | কোথায়? | where, wherever | Sit **where you like**. |
| কারণ (reason) | কেন? | because, as, since | He was absent **because he was ill**. |
| উদ্দেশ্য (purpose) | কী জন্য? | so that, in order that, lest | He works hard **so that he may pass**. |
| শর্ত (condition) | কোন শর্তে? | if, unless, provided | **If it rains**, we will stay home. |
| বৈপরীত্য (concession) | কী সত্ত্বেও? | though, although, even if | **Though he is poor**, he is honest. |
| ফল (result) | কী ফলে? | so … that, such … that | He ran **so fast that he won**. |
| তুলনা (comparison) | কতটা? | than, as … as | She is taller **than I am**. |`,
      explain: `**একই শব্দ — ভিন্ন clause:**
| বাক্য | clause | কারণ |
|---|---|---|
| I will wait **where you are**. | adverb (স্থান) | wait — কোথায়? |
| This is the house **where I live**. | adjective | house-এর বর্ণনা |
| I know **where he lives**. | noun | know-এর কর্ম |
| **When he comes**, I will tell him. | adverb (সময়) | tell — কখন? |
| I don't know **when he will come**. | noun | know-এর কর্ম |

**since — সময় না কারণ?**
- I have lived here **since I was born**. → সময়
- **Since you are tired**, you may go. → কারণ

**as — চার রকম:**
- **As** he was ill, he stayed home. → কারণ
- **As** I was leaving, the phone rang. → সময়
- She is as tall **as I am**. → তুলনা
- Do **as you are told**. → ধরন (manner)

**lest — "যাতে না":** Walk carefully **lest you should fall**. (lest-এর পরে not নয়)

clause চেনার ধাপ — প্রথমে clause-টা আলাদা করো, তারপর প্রশ্ন করো সেটা বাক্যে কী কাজ করছে: কোনো নামপদের বর্ণনা দিলে adjective, ক্রিয়ার কর্তা-কর্ম হলে noun, আর ক্রিয়ার সময়-কারণ-শর্ত জানালে adverb। adverb হলে উপরের তালিকা থেকে প্রশ্ন মিলিয়ে প্রকার ঠিক করো।

**মনে রাখার উপায়:** "শব্দ নয়, কাজ দেখো — নামপদ বর্ণনা = adjective, কর্তা-কর্ম = noun, কখন-কেন-কীভাবে = adverb।"

**পরীক্ষার ফাঁদ:** "Walk carefully lest you should not fall." → lest-এর মধ্যেই "না": **lest you should fall.**`,
      rules: [
        { formula: 'adverb clause answers when / where / why / for what / on what condition / despite what', note: 'ক্রিয়া সম্পর্কে প্রশ্নের উত্তর দেয়।' },
        { formula: 'same word, different clause: judge by the job, not the word', note: 'where, when, as — কাজ দেখে বিচার করো।' },
      ],
      examples: [
        ex('বৃষ্টি হওয়ায় খেলা থেমে গেল।', 'The match stopped because it rained.', 'কারণ।'),
        ex('পাস করার জন্য সে পরিশ্রম করে।', 'He works hard so that he may pass.', 'উদ্দেশ্য।'),
        ex('গরিব হলেও সে সৎ।', 'Though he is poor, he is honest.', 'বৈপরীত্য।'),
        ex('সে এত জোরে দৌড়াল যে জিতে গেল।', 'He ran so fast that he won.', 'ফল।'),
        ex('যেখানে খুশি বসো।', 'Sit where you like.', 'স্থান।'),
        ex('সাবধানে হাঁটো, যাতে পড়ে না যাও।', 'Walk carefully lest you should fall.', 'lest — উদ্দেশ্য (না-বাচক)।'),
      ],
      translate: [
        { bn: 'সাবধানে হাঁটো, যাতে পড়ে না যাও।', en: 'Walk carefully lest you should fall.', literal: 'Walk carefully lest you should not fall.', note: 'lest-এর পরে not নয়।' },
        { bn: 'বৃষ্টি হওয়ায় খেলা থেমে গেল।', en: 'The match stopped because it rained.', note: 'কারণের clause।' },
        { bn: 'সে এত জোরে দৌড়াল যে জিতে গেল।', en: 'He ran so fast that he won.' },
        { bn: 'যেখানে খুশি বসো।', en: 'Sit wherever you like.' },
      ],
      rightWrong: [
        { wrong: 'Walk carefully lest you should not fall.', right: 'Walk carefully lest you should fall.', why: 'lest-এর মধ্যেই না।' },
        { wrong: 'Though he is poor, but he is honest.', right: 'Though he is poor, he is honest.', why: 'though-এর সঙ্গে but নয়।' },
        { wrong: 'He ran so fast and he won.', right: 'He ran so fast that he won.', why: 'so-র সঙ্গী that।' },
      ],
      mistakes: [
        { title: 'শব্দ দেখে clause বলা', body: '**"I don\'t know when he will come"** — when থাকলেও এটা **noun clause** (know-এর কর্ম), সময়ের adverb clause নয়।' },
        { title: 'since-এর দুই অর্থ', body: '**Since you are here, help me।** — কারণ; **I have known him since 2010।** — সময়। প্রসঙ্গ দেখে বিচার করো।' },
      ],
      realLife: 'নির্দেশে: **"If you feel dizzy, sit down where there is shade. Drink water often so that you do not get dehydrated, although you may not feel thirsty."**',
      revision: [
        'adverb clause — কখন, কোথায়, কেন, কী জন্য, কোন শর্তে, কী সত্ত্বেও, কী ফলে।',
        'শব্দ নয়, কাজ দেখে clause চেনো।',
        'since, as — সময় না কারণ, প্রসঙ্গে বোঝো।',
        'lest-এর পরে not নয়, should + V1।',
      ],
      items: [
        q('mcq', 1, 'clause.adverb', { prompt: { en: 'The match stopped because it rained.', bn: '"because it rained" কোন প্রকার?' }, options: ['সময়', 'কারণ', 'শর্ত'], answer: 1, whyWrong: ['কখন নয়, কেন।', null, 'শর্ত নয়।'] }, 'কেন — কারণ।'),
        q('mcq', 1, 'clause.adverb', { prompt: { en: 'If it rains, we will stay home.', bn: '"If it rains" কোন প্রকার?' }, options: ['শর্ত', 'উদ্দেশ্য', 'ফল'], answer: 0, whyWrong: [null, 'উদ্দেশ্য নয়।', 'ফল নয়।'] }, 'if — শর্ত।'),
        q('mcq', 2, 'clause.adverb', { prompt: { en: 'He works hard so that he may pass.', bn: '"so that he may pass" কোন প্রকার?' }, options: ['ফল', 'উদ্দেশ্য', 'কারণ'], answer: 1, whyWrong: ['so…that (মাঝে বিশেষণ) ফল; so that উদ্দেশ্য।', null, 'কারণ নয়।'] }, 'so that — উদ্দেশ্য।'),
        q('mcq', 2, 'clause.adverb', { prompt: { en: 'This is the house where I live.', bn: '"where I live" কোন clause?' }, options: ['adverb clause (স্থান)', 'adjective clause', 'noun clause'], answer: 1, whyWrong: ['house-এর বর্ণনা দিচ্ছে।', null, 'কর্তা-কর্ম নয়।'] }, 'নামপদের বর্ণনা — adjective।'),
        q('mcq', 3, 'clause.adverb', { prompt: { en: 'I don\'t know when he will come.', bn: '"when he will come" কোন clause?' }, options: ['adverb clause (সময়)', 'noun clause', 'adjective clause'], answer: 1, whyWrong: ['know-এর কর্ম।', null, 'কোনো নামপদের বর্ণনা নয়।'] }, 'কর্ম — noun clause।'),
        q('mcq', 3, 'clause.adverb', { prompt: { en: 'Since you are tired, you may go home.', bn: '"Since you are tired" কোন প্রকার?' }, options: ['সময়', 'কারণ', 'বৈপরীত্য'], answer: 1, whyWrong: ['এখানে since মানে যেহেতু।', null, 'বৈপরীত্য নয়।'] }, 'যেহেতু — কারণ।'),
        q('fill', 1, 'clause.adverb', { prompt: { en: '___ he is poor, he is honest.', bn: 'বৈপরীত্য — ঠিক শব্দ লেখো।' }, accept: ['Though', 'Although', 'Even though'] }, 'বৈপরীত্য — though।'),
        q('fill', 2, 'clause.adverb', { prompt: { en: 'Walk carefully ___ you should fall.', bn: '"যাতে পড়ে না যাও"' }, accept: ['lest'] }, 'যাতে না — lest।'),
        q('error', 2, 'clause.adverb', { prompt: TAP, segments: ['Study regularly', 'lest you should not', 'fail.'], wrong: 1, fix: 'lest you should' }, 'lest-এর পরে not নয়।'),
        q('error', 3, 'clause.adverb', { prompt: TAP, segments: ['The box was so heavy', 'and nobody', 'could lift it.'], wrong: 1, fix: 'that nobody' }, 'so-র সঙ্গী that।'),
        q('correct', 2, 'clause.adverb', { prompt: { en: 'Although it was raining, but we went out.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Although it was raining, we went out.', 'It was raining, but we went out.', 'Though it was raining, we went out.'] }, 'although-এর সঙ্গে but নয়।'),
        q('translate', 2, 'clause.adverb', { prompt: { bn: 'সে এত জোরে দৌড়াল যে জিতে গেল।' }, accept: ['He ran so fast that he won.', 'She ran so fast that she won.', 'He ran so fast that he won the race.', 'She ran so fast that she won the race.'] }, 'so … that — ফল।'),
        q('translate', 3, 'clause.adverb', { prompt: { bn: 'সাবধানে হাঁটো, যাতে পড়ে না যাও।' }, accept: ['Walk carefully lest you should fall.', 'Walk carefully lest you fall.', 'Walk carefully so that you do not fall.', 'Walk carefully so you do not fall.'] }, 'lest + should + V1 — এই নিয়ম।'),
      ],
    }),
  ],
};
