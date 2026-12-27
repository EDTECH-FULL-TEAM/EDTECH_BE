'use strict';

/**
 * L4-03 Transformation of Sentences. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: simple ↔ compound ↔ complex; affirmative ↔ negative (keeping the meaning); assertive ↔ interrogative
 * (rhetorical questions); exclamatory ↔ assertive; too … to / so … that, no sooner … than, and a first look at
 * interchange of degree (details in L4-04). Builds on L3-15 (joining), L3-16 (compound), L3-17 (complex).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L4-03-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L4-03',
  level: 4,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-18', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'অর্থ না বদলে বাক্যের গঠন বদলানো: simple ↔ compound ↔ complex, হ্যাঁ-বাচক ↔ না-বাচক, বিবৃতি ↔ প্রশ্ন, বিস্ময় ↔ বিবৃতি, আর too…to / so…that, no sooner…than ও তুলনার মাত্রার অদলবদল।',
    en: 'Changing the form of a sentence without changing its meaning: simple, compound, complex, negative, question, exclamation.',
  },
  prerequisites: ['L3-15', 'L3-16', 'L3-17'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Simple, compound and complex', bn: 'সরল, যৌগিক আর জটিল বাক্যে বদল' },
      minutes: 15,
      concepts: ['transform.scc'],
      learn: 'একই কথা তিন গঠনে বলা যায়। **Simple** (একটাই সমাপিকা ক্রিয়া): **Being ill**, he could not come. **Compound** (and, but, so, or দিয়ে দুটো স্বাধীন বাক্য): He was ill, **so** he could not come. **Complex** (একটা প্রধান আর একটা অধীন খণ্ডবাক্য — because, when, if, though, who): **As** he was ill, he could not come. রূপান্তরে **অর্থ একই থাকবে**, শুধু জোড়ার কৌশল বদলাবে।',
      why: 'WBCS, Clerkship আর স্কুলের পরীক্ষায় "Change into simple / compound / complex" খুব চেনা প্রশ্ন। লেখার মানও এতে বাড়ে — একই ধাঁচের ছোট বাক্য বারবার না লিখে কখনও জটিল, কখনও যৌগিক বাক্য লিখলে লেখা পরিণত শোনায়। এখানে দরকারি শব্দগুলো (in spite of, because of, on -ing, besides) আগের অধ্যায়ে আংশিক দেখেছ।',
      concept: `**একই অর্থ, তিন গঠন**

| Simple | Compound | Complex |
|---|---|---|
| **Being** ill, he could not come. | He was ill, **so** he could not come. | **As** he was ill, he could not come. |
| **In spite of** being poor, he is honest. | He is poor, **but** he is honest. | **Though** he is poor, he is honest. |
| **On seeing** the police, the thief ran away. | The thief saw the police **and** ran away. | **When** the thief saw the police, he ran away. |
| Work hard **to** pass. | Work hard, **or** you will fail. | **If** you do not work hard, you will fail. |
| **Because of** the rain, we stayed home. | It rained, **so** we stayed home. | **Since** it rained, we stayed home. |`,
      explain: `**জোড়ার শব্দের তিন সারি:**
| ভাব | Simple-এ | Compound-এ | Complex-এ |
|---|---|---|---|
| কারণ | because of / owing to / being | so / and therefore | because / as / since |
| বৈপরীত্য | in spite of / despite | but / yet / still | though / although |
| সময় | on / after + -ing | and | when / as soon as / after |
| শর্ত | to + V1 / by + -ing | or / otherwise | if / unless |
| উদ্দেশ্য | to + V1 / in order to | and | so that |
| যোগ | besides + -ing | not only … but also | (প্রায় হয় না) |

**উদ্দেশ্য:**
- Simple: He works hard **to** earn money.
- Complex: He works hard **so that** he **may** earn money.

**relative clause দিয়ে complex:**
- Simple: I met **an honest** man.
- Complex: I met a man **who was honest**.

**যোগ:** Besides being rich, he is kind. → He is **not only** rich **but also** kind.

রূপান্তরের সময় সবচেয়ে বড় ভুল হয় অর্থ বদলে ফেলায় — কারণকে ফল বানিয়ে ফেলা, বা বৈপরীত্যের ভাব হারিয়ে ফেলা। তাই আগে বাক্যটা পড়ে বুঝে নাও দুই অংশের সম্পর্ক কী: কারণ, বৈপরীত্য, সময়, শর্ত না উদ্দেশ্য। তারপর তালিকা থেকে সেই সারির শব্দ বাছো।

অভ্যাসের জন্য খবরের কাগজ থেকে একটা জটিল বাক্য নিয়ে তাকে সরল আর যৌগিক রূপে লিখে দেখো। তিনটে রূপ পাশাপাশি রাখলে বোঝা যাবে কোনটা কোথায় বেশি মানায়।

**মনে রাখার উপায়:** "সম্পর্ক চিনে সারি বাছো — simple-এ বাক্যাংশ, compound-এ and / but / so, complex-এ because / though / when।"

**পরীক্ষার ফাঁদ:** "In spite of he was poor, he was honest." → in spite of-এর পরে বাক্য নয়: **In spite of being poor, he was honest.**`,
      rules: [
        { formula: 'cause: because of (S) · so (Cd) · because / as (Cx)', note: 'কারণের ভাব তিন গঠনে তিন রকম শব্দে।' },
        { formula: 'contrast: in spite of (S) · but (Cd) · though (Cx)', note: 'in spite of-এর পরে বাক্য নয় — নামপদ বা -ing।' },
      ],
      examples: [
        ex('অসুস্থ থাকায় সে আসতে পারেনি।', 'Being ill, he could not come.', 'সরল বাক্য — being।'),
        ex('সে অসুস্থ ছিল, তাই আসতে পারেনি।', 'He was ill, so he could not come.', 'যৌগিক — so।'),
        ex('যেহেতু সে অসুস্থ ছিল, সে আসতে পারেনি।', 'As he was ill, he could not come.', 'জটিল — as।'),
        ex('গরিব হলেও সে সৎ।', 'Though he is poor, he is honest.', 'জটিল — though।'),
        ex('পুলিশ দেখেই চোর পালাল।', 'On seeing the police, the thief ran away.', 'সরল — on + -ing।'),
        ex('সে টাকা রোজগারের জন্য পরিশ্রম করে।', 'He works hard so that he may earn money.', 'জটিল — so that।'),
      ],
      translate: [
        { bn: 'গরিব হলেও সে সৎ। (in spite of দিয়ে)', en: 'In spite of being poor, he is honest.', literal: 'In spite of he is poor, he is honest.', note: 'in spite of-এর পরে -ing।' },
        { bn: 'সে অসুস্থ ছিল, তাই আসতে পারেনি।', en: 'He was ill, so he could not come.', note: 'যৌগিক বাক্য — so।' },
        { bn: 'যেহেতু বৃষ্টি হচ্ছিল, আমরা বাড়িতে ছিলাম।', en: 'Since it was raining, we stayed at home.' },
        { bn: 'পুলিশ দেখেই চোর পালাল।', en: 'On seeing the police, the thief ran away.' },
      ],
      rightWrong: [
        { wrong: 'In spite of he was poor, he was honest.', right: 'In spite of being poor, he was honest.', why: 'in spite of-এর পরে বাক্য বসে না।' },
        { wrong: 'Though he is poor, but he is honest.', right: 'Though he is poor, he is honest.', why: 'though আর but একসঙ্গে নয়।' },
        { wrong: 'Because of he was ill, he stayed home.', right: 'Because he was ill, he stayed home.', why: 'বাক্যের আগে because, নামপদের আগে because of।' },
      ],
      mistakes: [
        { title: 'though … but, because … so — ভুল ব্যবহার', body: 'একটা বাক্যে একটাই সংযোগ — **Though he is poor, he is honest।** (but নয়), **Because it rained, we stayed home।** (so নয়)' },
        { title: 'অর্থ বদলে ফেলা', body: '"Work hard to pass" → "If you work hard, you will fail" — না-বাচক ভুল জায়গায় পড়ে অর্থ উল্টে গেছে। ঠিক: **If you do not work hard, you will fail।**' },
      ],
      realLife: 'রচনায় বৈচিত্র্য আনতে: **"Although the village is small, it has a fine school. Being close to the river, it suffers floods, so the people have built a high embankment."**',
      revision: [
        'সরল বাক্যে একটাই সমাপিকা ক্রিয়া — being, on -ing, in spite of, because of।',
        'যৌগিকে and, but, so, or।',
        'জটিলে because, though, when, if, who, so that।',
        'though-এর সঙ্গে but নয়, because-এর সঙ্গে so নয়।',
      ],
      items: [
        q('mcq', 1, 'transform.scc', { prompt: { en: 'As he was ill, he could not come.', bn: 'সরল বাক্য (simple) কোনটি?' }, options: ['Being ill, he could not come.', 'He was ill, so he could not come.', 'He was ill and he could not come.'], answer: 0, whyWrong: [null, 'এটা যৌগিক।', 'এটা যৌগিক।'] }, 'কারণ — being দিয়ে সরল বাক্য।'),
        q('mcq', 1, 'transform.scc', { prompt: { en: 'Though he is poor, he is honest.', bn: 'যৌগিক বাক্য (compound) কোনটি?' }, options: ['He is poor, but he is honest.', 'In spite of being poor, he is honest.', 'Though poor, but he is honest.'], answer: 0, whyWrong: [null, 'এটা সরল।', 'though আর but একসঙ্গে নয়।'] }, 'বৈপরীত্য — but।'),
        q('mcq', 2, 'transform.scc', { prompt: { en: 'On seeing the police, the thief ran away.', bn: 'জটিল বাক্য (complex) কোনটি?' }, options: ['The thief saw the police and ran away.', 'When the thief saw the police, he ran away.', 'Seeing the police, the thief ran away.'], answer: 1, whyWrong: ['এটা যৌগিক।', null, 'এটা সরল।'] }, 'সময় — when।'),
        q('mcq', 2, 'transform.scc', { prompt: { en: 'Work hard, or you will fail.', bn: 'জটিল বাক্য কোনটি?' }, options: ['If you work hard, you will fail.', 'If you do not work hard, you will fail.', 'Unless you do not work hard, you will fail.'], answer: 1, whyWrong: ['অর্থ উল্টে গেছে।', null, 'unless-এর পরে not নয়।'] }, 'or → if … not — এই নিয়ম।'),
        q('mcq', 3, 'transform.scc', { prompt: { en: 'He works hard to earn money.', bn: 'জটিল বাক্য কোনটি?' }, options: ['He works hard so that he may earn money.', 'He works hard and earns money.', 'He works hard because he earned money.'], answer: 0, whyWrong: [null, 'এটা যৌগিক।', 'অর্থ বদলে গেছে।'] }, 'উদ্দেশ্য — so that … may।'),
        q('mcq', 3, 'transform.scc', { prompt: { en: 'Besides being rich, he is kind.', bn: 'যৌগিক বাক্য কোনটি?' }, options: ['He is not only rich but also kind.', 'Though he is rich, he is kind.', 'He is rich, so he is kind.'], answer: 0, whyWrong: [null, 'যোগের ভাব নয় — বৈপরীত্য।', 'কারণের ভাব নয়।'] }, 'besides → not only … but also — এই নিয়ম।'),
        q('fill', 1, 'transform.scc', { prompt: { en: '___ being poor, he is honest.', bn: 'সরল বাক্য — বৈপরীত্য।' }, accept: ['In spite of', 'Despite'] }, 'in spite of + -ing — এই নিয়ম।'),
        q('fill', 2, 'transform.scc', { prompt: { en: 'It rained, ___ we stayed at home.', bn: 'যৌগিক বাক্য — কারণ ও ফল।' }, accept: ['so', 'and so', 'therefore'] }, 'ফল — so।'),
        q('error', 2, 'transform.scc', { prompt: TAP, segments: ['Though the road was bad,', 'but the bus', 'reached on time.'], wrong: 1, fix: 'the bus' }, 'though থাকলে but নয়।'),
        q('error', 3, 'transform.scc', { prompt: TAP, segments: ['In spite of', 'it was raining,', 'they played the match.'], wrong: 1, fix: 'the rain,' }, 'in spite of-এর পরে নামপদ।'),
        q('correct', 2, 'transform.scc', { prompt: { en: 'Because of he was ill, he stayed home.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Because he was ill, he stayed home.', 'Because of his illness, he stayed home.', 'As he was ill, he stayed home.', 'Since he was ill, he stayed home.', 'Being ill, he stayed home.'] }, 'বাক্যের আগে because।'),
        q('translate', 2, 'transform.scc', { prompt: { bn: 'গরিব হলেও সে সৎ। (though দিয়ে লেখো)' }, accept: ['Though he is poor, he is honest.', 'Though she is poor, she is honest.', 'Although he is poor, he is honest.', 'Although she is poor, she is honest.', 'He is honest though he is poor.', 'She is honest though she is poor.', 'Though poor, he is honest.', 'Though poor, she is honest.', 'Even though he is poor, he is honest.'] }, 'জটিল — though।'),
        q('translate', 3, 'transform.scc', { prompt: { bn: 'পুলিশ দেখেই চোর পালাল। (on + -ing দিয়ে লেখো)' }, accept: ['On seeing the police, the thief ran away.', 'On seeing the police, the thief fled.', 'On seeing the policeman, the thief ran away.'] }, 'সরল — on + -ing।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Affirmative and negative', bn: 'হ্যাঁ-বাচক থেকে না-বাচক' },
      minutes: 12,
      concepts: ['transform.negative'],
      learn: 'অর্থ না বদলে হ্যাঁ-বাচক বাক্যকে না-বাচক করার মূল কৌশল: **বিপরীত শব্দের আগে not** বসাও। He is **rich**. → He is **not poor**. She is **always** punctual. → She is **never** late. I **remember** it. → I **have not forgotten** it. শুধু not বসালে অর্থ উল্টে যায় — He is not rich ✗ — তাই বিপরীত শব্দ লাগবেই। এর নাম "two negatives make an affirmative" (দুই না মিলে হ্যাঁ)।',
      why: 'পরীক্ষায় "Change into negative without changing the meaning" প্রায় প্রতি বছর আসে, আর ছাত্রছাত্রীরা সবচেয়ে বেশি ভুল করে শুধু not বসিয়ে। কিছু ছাঁচ আছে যেগুলো জানা না থাকলে উত্তর আসে না: only → none but, as soon as → no sooner … than, everyone → there is no one who … not।',
      concept: `**বিপরীত শব্দ + not**

| হ্যাঁ-বাচক | না-বাচক |
|---|---|
| He is **rich**. | He is **not poor**. |
| She is **always** punctual. | She is **never** late. |
| I **remember** it. | I **have not forgotten** it. |
| Rina is **honest**. | Rina is **not dishonest**. |
| He **failed**. | He **did not pass**. |

**বিশেষ ছাঁচ**

| হ্যাঁ-বাচক | না-বাচক |
|---|---|
| **Only** he can do it. | **None but** he can do it. |
| **Everyone** loves him. | There is **no one who does not** love him. |
| **As soon as** he came, it rained. | **No sooner had** he come **than** it rained. |
| He is **too** weak to walk. | He is **so** weak **that** he **cannot** walk. |
| He is **greater than** all. | **No other** man is **as great as** he. |`,
      explain: `**শব্দজোড়া মনে রাখো:**
| শব্দ | বিপরীত |
|---|---|
| always | never |
| all / everyone | no one / none … not |
| many | not few |
| remember | not forget |
| sometimes | not always |
| love | not hate |

**only-র তিন রকম:**
- **Only** he can solve it (মানুষ) → **None but** he can solve it.
- He has **only** two pens (জিনিস) → He has **nothing but** two pens. / He has **no more than** two pens.
- He is **only** a boy → He is **nothing but** a boy.

**as soon as → no sooner … than:** no sooner-এর পরে প্রশ্নের ক্রম (had + কর্তা + V3)।
- As soon as he saw me, he left. → **No sooner had he seen** me **than** he left.

**must → cannot but:** I must go. → I **cannot but** go.

**sometimes → not always:** He is sometimes late. → He is **not always** punctual.

কাজটা দুই ধাপে ভাবো — প্রথমে বাক্যের মূল শব্দটা (বিশেষণ, ক্রিয়া বা ক্রিয়াবিশেষণ) খুঁজে তার বিপরীত শব্দ বের করো, তারপর তার আগে not বা never বসাও। উত্তর লিখে মনে মনে বাংলায় অনুবাদ করে দেখো — অর্থ মূল বাক্যের মতো আছে কিনা।

কিছু শব্দের বিপরীত শব্দ উপসর্গ দিয়ে তৈরি হয় — honest থেকে dishonest, possible থেকে impossible, kind থেকে unkind। না-বাচক রূপান্তরে এগুলো খুব কাজে লাগে: He is kind মানে He is not unkind। তবে খেয়াল রাখো, বিপরীত শব্দটা যেন সত্যিই উল্টো অর্থ দেয়, শুধু আলাদা শব্দ না হয়।

**মনে রাখার উপায়:** "শুধু not নয় — বিপরীত শব্দ + not।"

**পরীক্ষার ফাঁদ:** "He is always punctual." → "He is not always punctual" ✗ (অর্থ বদলেছে) → **He is never late.**`,
      rules: [
        { formula: 'Affirmative → not + opposite word', note: 'বিপরীত শব্দ ছাড়া শুধু not বসালে অর্থ উল্টে যায়।' },
        { formula: 'only → none but · as soon as → no sooner … than · must → cannot but', note: 'বিশেষ ছাঁচগুলো মুখস্থ রাখো।' },
      ],
      examples: [
        ex('সে ধনী।', 'He is not poor.', 'বিপরীত শব্দ + not।'),
        ex('সে সবসময় সময়মতো আসে।', 'She is never late.', 'always → never + বিপরীত।'),
        ex('শুধু সে-ই এটা পারে।', 'None but he can do it.', 'only → none but — মনে রাখো।'),
        ex('সবাই ওকে ভালোবাসে।', 'There is no one who does not love him.', 'everyone → no one … not — মনে রাখো।'),
        ex('সে আসতেই বৃষ্টি নামল।', 'No sooner had he come than it rained.', 'as soon as → no sooner — মনে রাখো।'),
        ex('আমাকে যেতেই হবে।', 'I cannot but go.', 'must → cannot but — মনে রাখো।'),
      ],
      translate: [
        { bn: 'সে সবসময় সময়মতো আসে। (না-বাচক)', en: 'She is never late.', literal: 'She is not always punctual.', note: 'শুধু not বসালে অর্থ বদলায়।' },
        { bn: 'শুধু সে-ই এটা পারে। (না-বাচক)', en: 'None but he can do it.', note: 'only → none but — মনে রাখো।' },
        { bn: 'আমার কথাটা মনে আছে। (না-বাচক)', en: 'I have not forgotten it.' },
        { bn: 'সবাই ওকে ভালোবাসে। (না-বাচক)', en: 'There is no one who does not love him.' },
      ],
      rightWrong: [
        { wrong: 'He is always punctual. → He is not always punctual.', right: 'He is always punctual. → He is never late.', why: 'অর্থ বদলে গেছে — বিপরীত শব্দ লাগে।' },
        { wrong: 'No sooner he had come than it rained.', right: 'No sooner had he come than it rained.', why: 'no sooner-এর পরে had আগে।' },
        { wrong: 'No sooner had he come when it rained.', right: 'No sooner had he come than it rained.', why: 'no sooner-এর সঙ্গী than।' },
      ],
      mistakes: [
        { title: 'শুধু not বসানো', body: '**He is rich → He is not rich।** অর্থ উল্টে গেছে। ঠিক: **He is not poor।**' },
        { title: 'no sooner … when — ভুল ব্যবহার', body: '**No sooner … when** ভুল — জোড়া হলো **no sooner … than**, আর তার পরে **had + কর্তা + V3।**' },
      ],
      realLife: 'চিঠিতে জোর দিতে: **"I shall never forget your kindness. There was no one at the station who did not help us. None but you could have arranged it."**',
      revision: [
        'হ্যাঁ → না: বিপরীত শব্দ + not।',
        'always → never; remember → not forget — মনে রাখো।',
        'only → none but / nothing but — মনে রাখো।',
        'as soon as → no sooner had … than — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'transform.negative', { prompt: { en: 'He is rich.', bn: 'অর্থ না বদলে না-বাচক কোনটি?' }, options: ['He is not rich.', 'He is not poor.', 'He is never rich.'], answer: 1, whyWrong: ['অর্থ উল্টে গেছে।', null, 'অর্থ উল্টে গেছে।'] }, 'বিপরীত শব্দ + not।'),
        q('mcq', 1, 'transform.negative', { prompt: { en: 'She is always punctual.', bn: 'না-বাচক কোনটি?' }, options: ['She is not always punctual.', 'She is never late.', 'She is never punctual.'], answer: 1, whyWrong: ['অর্থ বদলেছে।', null, 'অর্থ উল্টে গেছে।'] }, 'always → never + বিপরীত।'),
        q('mcq', 2, 'transform.negative', { prompt: { en: 'Only he can solve this problem.', bn: 'না-বাচক কোনটি?' }, options: ['None but he can solve this problem.', 'Not only he can solve this problem.', 'He cannot solve this problem.'], answer: 0, whyWrong: [null, 'অর্থ বদলে গেছে।', 'অর্থ উল্টে গেছে।'] }, 'only (মানুষ) → none but।'),
        q('mcq', 2, 'transform.negative', { prompt: { en: 'As soon as he came, it began to rain.', bn: 'no sooner দিয়ে কোনটি?' }, options: ['No sooner he came than it began to rain.', 'No sooner had he come than it began to rain.', 'No sooner had he come when it began to rain.'], answer: 1, whyWrong: ['had আগে লাগে।', null, 'than লাগে।'] }, 'no sooner had + কর্তা + V3 + than।'),
        q('mcq', 3, 'transform.negative', { prompt: { en: 'Everyone loves him.', bn: 'না-বাচক কোনটি?' }, options: ['No one loves him.', 'There is no one who does not love him.', 'Everyone does not love him.'], answer: 1, whyWrong: ['অর্থ উল্টে গেছে।', null, 'অর্থ অস্পষ্ট — সবাই না।'] }, 'everyone → no one … not — এই নিয়ম।'),
        q('mcq', 3, 'transform.negative', { prompt: { en: 'I must go.', bn: 'না-বাচক কোনটি?' }, options: ['I cannot but go.', 'I must not go.', 'I cannot go.'], answer: 0, whyWrong: [null, 'অর্থ উল্টে গেছে।', 'অর্থ উল্টে গেছে।'] }, 'must → cannot but — এই নিয়ম।'),
        q('fill', 1, 'transform.negative', { prompt: { en: 'I do not ___ your kindness.', bn: '"I remember your kindness." — না-বাচক।' }, accept: ['forget'] }, 'remember → not forget — এই নিয়ম।'),
        q('fill', 2, 'transform.negative', { prompt: { en: 'He has nothing ___ an old bicycle.', bn: '"He has only an old bicycle." — না-বাচক।' }, accept: ['but'] }, 'only (জিনিস) → nothing but।'),
        q('error', 2, 'transform.negative', { prompt: TAP, segments: ['No sooner', 'did the bell ring', 'when the boys ran out.'], wrong: 2, fix: 'than the boys ran out.' }, 'no sooner-এর সঙ্গী than।'),
        q('error', 3, 'transform.negative', { prompt: TAP, segments: ['No sooner', 'he had reached the station', 'than the train left.'], wrong: 1, fix: 'had he reached the station' }, 'no sooner-এর পরে had আগে।'),
        q('correct', 2, 'transform.negative', { prompt: { en: 'No sooner had she arrived when the meeting began.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['No sooner had she arrived than the meeting began.'] }, 'no sooner … than — এই নিয়ম।'),
        q('translate', 2, 'transform.negative', { prompt: { bn: 'সে সবসময় সময়মতো আসে। (never দিয়ে লেখো)' }, accept: ['She is never late.', 'He is never late.', 'She never comes late.', 'He never comes late.', 'He never arrives late.', 'She never arrives late.'] }, 'always → never late — এই নিয়ম।'),
        q('translate', 3, 'transform.negative', { prompt: { bn: 'শুধু সে-ই এটা পারে। (none but দিয়ে লেখো)' }, accept: ['None but he can do it.', 'None but she can do it.', 'None but him can do it.', 'None but her can do it.', 'None but he can do this.', 'None but she can do this.'] }, 'only → none but — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Assertive and interrogative', bn: 'বিবৃতি থেকে প্রশ্ন — অলংকারিক প্রশ্ন' },
      minutes: 10,
      concepts: ['transform.interrogative'],
      learn: 'কিছু প্রশ্ন আসলে উত্তর চায় না — জোর দিয়ে একটা কথা বলে। "কে না মাকে ভালোবাসে?" মানে "সবাই মাকে ভালোবাসে"। এগুলোকে বলে **rhetorical question** (অলংকারিক প্রশ্ন)। নিয়ম: **হ্যাঁ-বাচক বিবৃতি → না-বাচক প্রশ্ন**, আর **না-বাচক বিবৃতি → হ্যাঁ-বাচক প্রশ্ন**। Everyone loves his mother. → **Who does not love** his mother? He **never** tells a lie. → **Does he ever** tell a lie?',
      why: 'পরীক্ষায় "Change into interrogative" প্রায় সবসময় এই অলংকারিক ধাঁচের। ছাত্রছাত্রীরা প্রায়ই "হ্যাঁ ↔ না" উল্টাতে ভুলে যায় — "Everyone loves his mother → Does everyone love his mother?" — এতে অর্থ জোরালো বিবৃতি থেকে সত্যিকারের প্রশ্নে বদলে যায়।',
      concept: `**হ্যাঁ ↔ না উল্টে প্রশ্ন**

| বিবৃতি | প্রশ্ন |
|---|---|
| Everyone loves his mother. | **Who does not** love his mother? |
| He **never** tells a lie. | **Does he ever** tell a lie? |
| It is useless to cry. | **What is the use of** crying? |
| **No one** can beat him. | **Who can** beat him? |
| You are wrong. | **Aren't you** wrong? |
| I **cannot** forget those days. | **Can I ever** forget those days? |`,
      explain: `**কয়েকটা ছাঁচ:**
| বিবৃতি | প্রশ্ন |
|---|---|
| everyone / all + V | Who does not + V? |
| no one / nobody + V | Who + V? |
| never | ever (প্রশ্নে) |
| It is useless / no use | What is the use of + -ing? |
| nothing | What …? |
| There is no … | Is there any …? |

**ever-এর ব্যবহার:**
- He **never** forgets → **Does he ever** forget?
- I **shall never** forget → **Shall I ever** forget?

**প্রশ্ন থেকে বিবৃতি (উল্টো দিকে):**
- **Who does not** know Tagore? → **Everyone** knows Tagore.
- **What is the use of** waiting? → It is **useless** to wait. / There is **no use** in waiting.
- **Can** we live without water? → We **cannot** live without water.

**do / does / did বসাও** যদি বিবৃতিতে সাহায্যকারী ক্রিয়া না থাকে: He works hard → **Doesn't** he work hard?

অলংকারিক প্রশ্ন বক্তৃতা আর রচনায় শ্রোতাকে ভাবায়, তাই এর জোর সাধারণ বিবৃতির চেয়ে বেশি। পরীক্ষায় উত্তর লেখার পর প্রশ্নটার "প্রত্যাশিত উত্তর" মনে মনে দাও — সেই উত্তর মূল বিবৃতির সঙ্গে মিলে গেলে রূপান্তর ঠিক হয়েছে।

রূপান্তরের সময় সাহায্যকারী ক্রিয়াটা খুঁজে নাও — is, can, will, has থাকলে সেটাই প্রশ্নের শুরুতে আসে; না থাকলে do, does বা did বসাতে হয়। কর্তা আর ক্রিয়ার মিল ঠিক রাখতে ভুলো না।

নিজে পাঁচটা বাক্য বানিয়ে দুই দিকেই রূপান্তর করে অভ্যাস করো, তাহলে পরীক্ষার হলে নিয়মটা সহজে মনে আসবে।

**মনে রাখার উপায়:** "হ্যাঁ → না-প্রশ্ন, না → হ্যাঁ-প্রশ্ন; never → ever।"

**পরীক্ষার ফাঁদ:** "No one can beat him." → "Who cannot beat him?" ✗ (অর্থ উল্টো) → **Who can beat him?**`,
      rules: [
        { formula: 'Affirmative → negative question · negative → affirmative question', note: 'অলংকারিক প্রশ্নে হ্যাঁ-না উল্টে যায়।' },
        { formula: 'never → ever · It is useless → What is the use of', note: 'বিশেষ শব্দজোড়া মনে রাখো।' },
      ],
      examples: [
        ex('সবাই মাকে ভালোবাসে।', 'Who does not love his mother?', 'হ্যাঁ → না-প্রশ্ন।'),
        ex('সে কখনও মিথ্যা বলে না।', 'Does he ever tell a lie?', 'never → ever — মনে রাখো।'),
        ex('কেঁদে লাভ নেই।', 'What is the use of crying?', 'useless → what is the use — মনে রাখো।'),
        ex('কেউ ওকে হারাতে পারে না।', 'Who can beat him?', 'না → হ্যাঁ-প্রশ্ন।'),
        ex('সেই দিনগুলো আমি কখনও ভুলতে পারব না।', 'Can I ever forget those days?', 'cannot → can … ever — মনে রাখো।'),
        ex('রবীন্দ্রনাথকে কে না চেনে?', 'Everyone knows Tagore.', 'প্রশ্ন → বিবৃতি।'),
      ],
      translate: [
        { bn: 'কে না মাকে ভালোবাসে?', en: 'Who does not love his mother?', literal: 'Who loves his mother?', note: 'না-প্রশ্ন — হ্যাঁ বোঝায়।' },
        { bn: 'কেঁদে কী লাভ?', en: 'What is the use of crying?', note: 'what is the use of + -ing — মনে রাখো।' },
        { bn: 'সে কি কখনও মিথ্যা বলে?', en: 'Does he ever tell a lie?' },
        { bn: 'কেউ ওকে হারাতে পারে না।', en: 'No one can beat him.' },
      ],
      rightWrong: [
        { wrong: 'No one can beat him. → Who cannot beat him?', right: 'No one can beat him. → Who can beat him?', why: 'না-বিবৃতি → হ্যাঁ-প্রশ্ন।' },
        { wrong: 'He never lies. → Does he never lie?', right: 'He never lies. → Does he ever lie?', why: 'প্রশ্নে never → ever।' },
        { wrong: 'What is the use to cry?', right: 'What is the use of crying?', why: 'use of + -ing — মনে রাখো।' },
      ],
      mistakes: [
        { title: 'হ্যাঁ-না না উল্টানো', body: '**Everyone loves his mother → Does everyone love his mother?** — এটা সত্যিকারের প্রশ্ন, অলংকারিক নয়। ঠিক: **Who does not love his mother?**' },
        { title: 'use of-এর পরে to', body: '**What is the use to wait?** ভুল — **What is the use of waiting?**' },
      ],
      realLife: 'বক্তৃতায়: **"Who does not want a clean city? What is the use of blaming others? Can we ever be proud of dirty streets?"**',
      revision: [
        'হ্যাঁ-বিবৃতি → না-প্রশ্ন; না-বিবৃতি → হ্যাঁ-প্রশ্ন।',
        'never → ever — মনে রাখো।',
        'useless → What is the use of + -ing? — মনে রাখো।',
        'উত্তর লিখে প্রত্যাশিত উত্তর মিলিয়ে দেখো।',
      ],
      items: [
        q('mcq', 1, 'transform.interrogative', { prompt: { en: 'Everyone loves his mother.', bn: 'প্রশ্নবোধক রূপ কোনটি?' }, options: ['Does everyone love his mother?', 'Who does not love his mother?', 'Who loves his mother?'], answer: 1, whyWrong: ['সত্যিকারের প্রশ্ন হয়ে গেছে।', null, 'অর্থ উল্টে গেছে।'] }, 'হ্যাঁ → না-প্রশ্ন।'),
        q('mcq', 1, 'transform.interrogative', { prompt: { en: 'He never tells a lie.', bn: 'প্রশ্নবোধক রূপ কোনটি?' }, options: ['Does he ever tell a lie?', 'Does he never tell a lie?', 'Who tells a lie?'], answer: 0, whyWrong: [null, 'প্রশ্নে never → ever।', 'অর্থ বদলে গেছে।'] }, 'never → ever — এই নিয়ম।'),
        q('mcq', 2, 'transform.interrogative', { prompt: { en: 'It is useless to cry.', bn: 'প্রশ্নবোধক রূপ কোনটি?' }, options: ['What is the use of crying?', 'What is the use to cry?', 'Is it useful to cry?'], answer: 0, whyWrong: [null, 'use of + -ing — মনে রাখো।', 'অর্থ দুর্বল হয়ে গেছে।'] }, 'what is the use of + -ing — এই নিয়ম।'),
        q('mcq', 2, 'transform.interrogative', { prompt: { en: 'No one can beat him.', bn: 'প্রশ্নবোধক রূপ কোনটি?' }, options: ['Who cannot beat him?', 'Who can beat him?', 'Can no one beat him?'], answer: 1, whyWrong: ['অর্থ উল্টো।', null, 'অস্বাভাবিক।'] }, 'না → হ্যাঁ-প্রশ্ন।'),
        q('mcq', 3, 'transform.interrogative', { prompt: { en: 'Who does not know Tagore?', bn: 'বিবৃতি (assertive) কোনটি?' }, options: ['Everyone knows Tagore.', 'No one knows Tagore.', 'Someone does not know Tagore.'], answer: 0, whyWrong: [null, 'অর্থ উল্টো।', 'অর্থ বদলে গেছে।'] }, 'না-প্রশ্ন → হ্যাঁ-বিবৃতি।'),
        q('mcq', 3, 'transform.interrogative', { prompt: { en: 'Can we live without water?', bn: 'বিবৃতি কোনটি?' }, options: ['We can live without water.', 'We cannot live without water.', 'We can never drink water.'], answer: 1, whyWrong: ['অর্থ উল্টো।', null, 'অর্থ বদলে গেছে।'] }, 'হ্যাঁ-প্রশ্ন → না-বিবৃতি।'),
        q('fill', 1, 'transform.interrogative', { prompt: { en: 'Does he ___ tell a lie?', bn: '"He never tells a lie." — প্রশ্ন।' }, accept: ['ever'] }, 'never → ever — এই নিয়ম।'),
        q('fill', 2, 'transform.interrogative', { prompt: { en: 'What is the use ___ waiting?', bn: 'ঠিক preposition লেখো।' }, accept: ['of'] }, 'use of + -ing — এই নিয়ম।'),
        q('error', 2, 'transform.interrogative', { prompt: TAP, segments: ['What is', 'the use to complain', 'now?'], wrong: 1, fix: 'the use of complaining' }, 'use of + -ing — এই নিয়ম।'),
        q('error', 3, 'transform.interrogative', { prompt: TAP, segments: ['"I shall never forget you."', '→ Shall I never', 'forget you?'], wrong: 1, fix: '→ Shall I ever' }, 'never → ever — এই নিয়ম।'),
        q('correct', 2, 'transform.interrogative', { prompt: { en: 'What is the use to cry over spilt milk?', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['What is the use of crying over spilt milk?', 'What is the use of crying over spilled milk?'] }, 'use of + -ing — এই নিয়ম।'),
        q('translate', 2, 'transform.interrogative', { prompt: { bn: 'কে না মাকে ভালোবাসে?' }, accept: ['Who does not love his mother?', 'Who does not love their mother?', 'Who does not love one\'s mother?', 'Who does not love her mother?'] }, 'না-প্রশ্ন।'),
        q('translate', 3, 'transform.interrogative', { prompt: { bn: 'কেঁদে কী লাভ?' }, accept: ['What is the use of crying?', 'What is the point of crying?', 'What is the good of crying?', 'What use is crying?', 'What is the use of weeping?'] }, 'what is the use of + -ing — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Exclamatory and assertive', bn: 'বিস্ময়বোধক থেকে বিবৃতি' },
      minutes: 10,
      concepts: ['transform.exclamatory'],
      learn: 'বিস্ময়ের বাক্যকে বিবৃতিতে আনতে **What a / How** মুছে **very** (বা great) বসাও, আর বাক্যকে সাধারণ ক্রমে (কর্তা + ক্রিয়া) সাজাও: **What a beautiful** flower it is! → It is **a very beautiful** flower. **How** hot it is! → It is **very** hot. কামনার **Would that / If only** → **I wish**: **If only** I were young again! → **I wish** I were young again. উল্টো দিকে very → What a / How।',
      why: 'পরীক্ষায় exclamatory ↔ assertive প্রায়ই আসে, আর এখানে ক্রমের ভুলই সবচেয়ে বেশি: "It is what a beautiful flower" বা "How it is hot!"। "Alas! / Hurrah!" মুছে তার ভাব শব্দে প্রকাশ করতে হয় (It is a matter of sorrow / joy)।',
      concept: `**বিস্ময় ↔ বিবৃতি**

| বিস্ময় | বিবৃতি |
|---|---|
| What a beautiful flower it is! | It is **a very beautiful** flower. |
| How hot it is! | It is **very** hot. |
| What a fool he is! | He is **a great** fool. |
| Alas! He is dead. | It is **sad / a matter of sorrow** that he is dead. |
| Hurrah! We have won. | It is **a matter of joy** that we have won. |
| If only I were young again! | **I wish** I were young again. |
| How I wish I could fly! | I **strongly wish** I could fly. |

**বিস্ময়ের ক্রম:** What a + বিশেষণ + নামপদ + কর্তা + ক্রিয়া! / How + বিশেষণ + কর্তা + ক্রিয়া!`,
      explain: `**বিবৃতি → বিস্ময়:**
- She is a **very** good singer. → **What a good singer** she is!
- The night is **very** dark. → **How dark** the night is!

**What বনাম How:**
| কখন | উদাহরণ |
|---|---|
| বিশেষণের পরে নামপদ — What a / What | **What a** tall tree it is! / **What** lovely flowers they are! |
| শুধু বিশেষণ বা ক্রিয়াবিশেষণ — How | **How** tall the tree is! / **How** fast he runs! |

**বহুবচন বা অগণনীয় নামপদে a নয়:** **What** lovely flowers! / **What** fine weather!

**ক্রমের ভুল:** How **is it** hot! ✗ → How hot **it is**! (বিস্ময়ে প্রশ্নের ক্রম নয়)

**Alas / Hurrah-র বদল:**
- Alas! → It is sad that … / I am sorry that …
- Hurrah! → It is a matter of great joy that … / We are very happy that …

বিস্ময়ের বাক্য রচনায় আর গল্পে আবেগ আনে, কিন্তু পরীক্ষায় রূপান্তরের প্রশ্নে মূল কাজ হলো আবেগটুকু শব্দ দিয়ে ধরে রাখা আর বাক্যের ক্রম ঠিক করা। উত্তর লিখে দেখো — বিস্ময়ে কর্তা-ক্রিয়া শেষে, বিবৃতিতে কর্তা-ক্রিয়া শুরুতে।

উল্টো দিকে বিবৃতি থেকে বিস্ময়ে যেতে হলে আগে very শব্দটা খোঁজো। very-র পরে নামপদ থাকলে What a, শুধু বিশেষণ থাকলে How বসাও। তারপর কর্তা আর ক্রিয়া শেষে পাঠিয়ে বিস্ময়চিহ্ন দাও। এভাবে ধাপে ধাপে করলে ক্রমের ভুল হয় না।

নিজে পাঁচটা বাক্য বানিয়ে দুই দিকেই রূপান্তর করে অভ্যাস করো, তাহলে পরীক্ষার হলে নিয়মটা সহজে মনে আসবে।

**মনে রাখার উপায়:** "What a / How ↔ very; বিস্ময়ে কর্তা-ক্রিয়া শেষে।"

**পরীক্ষার ফাঁদ:** "How it is beautiful!" → **How beautiful it is!**`,
      rules: [
        { formula: 'What a / How + adj …! ↔ subject + verb + very + adj', note: 'বিস্ময় ↔ বিবৃতিতে what a / how ↔ very।' },
        { formula: 'If only / Would that … ↔ I wish …', note: 'কামনার বিস্ময়ে I wish।' },
      ],
      examples: [
        ex('কী সুন্দর ফুল!', 'It is a very beautiful flower.', 'what a → very — মনে রাখো।'),
        ex('কী গরম!', 'It is very hot.', 'how → very — মনে রাখো।'),
        ex('সে কী বোকা!', 'He is a great fool.', 'what a fool → a great fool — মনে রাখো।'),
        ex('হায়! সে মারা গেছে।', 'It is sad that he is dead.', 'alas → it is sad — মনে রাখো।'),
        ex('আহা, যদি আবার ছোট হতাম!', 'I wish I were young again.', 'if only → I wish — মনে রাখো।'),
        ex('রাতটা খুব অন্ধকার।', 'How dark the night is!', 'very → how — মনে রাখো।'),
      ],
      translate: [
        { bn: 'কী সুন্দর ফুল! (বিবৃতিতে লেখো)', en: 'It is a very beautiful flower.', literal: 'It is what a beautiful flower.', note: 'what a মুছে very।' },
        { bn: 'রাতটা কী অন্ধকার!', en: 'How dark the night is!', note: 'how + বিশেষণ + কর্তা + ক্রিয়া।' },
        { bn: 'আহা, যদি আবার ছোট হতাম!', en: 'If only I were young again!' },
        { bn: 'সে কী ভালো গায়!', en: 'What a good singer she is!' },
      ],
      rightWrong: [
        { wrong: 'How it is beautiful!', right: 'How beautiful it is!', why: 'how-এর ঠিক পরে বিশেষণ।' },
        { wrong: 'What a lovely flowers they are!', right: 'What lovely flowers they are!', why: 'বহুবচনে a নয়।' },
        { wrong: 'It is what a fine day.', right: 'It is a very fine day.', why: 'বিবৃতিতে what a থাকে না।' },
      ],
      mistakes: [
        { title: 'বিস্ময়ে প্রশ্নের ক্রম', body: '**How is she clever!** ভুল — **How clever she is!**' },
        { title: 'What a / How গুলিয়ে ফেলা', body: 'নামপদ থাকলে **What a** (What a clever girl she is!); শুধু বিশেষণ হলে **How** (How clever she is!)।' },
      ],
      realLife: 'ভ্রমণের চিঠিতে: **"What a lovely place Darjeeling is! How cool the mornings are! I wish you were here with me."**',
      revision: [
        'What a / How → very; very → What a / How — মনে রাখো।',
        'বিস্ময়ের শেষে কর্তা + ক্রিয়া।',
        'বহুবচন বা অগণনীয়তে What (a নয়)।',
        'If only → I wish; Alas → It is sad that — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'transform.exclamatory', { prompt: { en: 'What a beautiful flower it is!', bn: 'বিবৃতি কোনটি?' }, options: ['It is a very beautiful flower.', 'It is what a beautiful flower.', 'Is it a very beautiful flower?'], answer: 0, whyWrong: [null, 'what a থাকে না।', 'এটা প্রশ্ন।'] }, 'what a → very — এই নিয়ম।'),
        q('mcq', 1, 'transform.exclamatory', { prompt: { en: 'The night is very dark.', bn: 'বিস্ময়বোধক কোনটি?' }, options: ['How dark is the night!', 'How dark the night is!', 'What dark the night is!'], answer: 1, whyWrong: ['প্রশ্নের ক্রম।', null, 'নামপদ নেই — how।'] }, 'how + বিশেষণ + কর্তা + ক্রিয়া।'),
        q('mcq', 2, 'transform.exclamatory', { prompt: { en: 'She is a very good singer.', bn: 'বিস্ময়বোধক কোনটি?' }, options: ['What a good singer she is!', 'How a good singer she is!', 'What a good singer is she!'], answer: 0, whyWrong: [null, 'নামপদ আছে — what a।', 'শেষে কর্তা + ক্রিয়া।'] }, 'নামপদ — what a।'),
        q('mcq', 2, 'transform.exclamatory', { prompt: { en: 'If only I were young again!', bn: 'বিবৃতি কোনটি?' }, options: ['I wish I were young again.', 'I was young again.', 'If I am young again.'], answer: 0, whyWrong: [null, 'অর্থ বদলে গেছে।', 'বাক্য অসম্পূর্ণ।'] }, 'if only → I wish — এই নিয়ম।'),
        q('mcq', 3, 'transform.exclamatory', { prompt: { bn: 'কোন বিস্ময়বোধক বাক্যটি ঠিক?' }, options: ['What a lovely flowers they are!', 'What lovely flowers they are!', 'How lovely flowers they are!'], answer: 1, whyWrong: ['বহুবচনে a নয়।', null, 'নামপদ আছে — what।'] }, 'বহুবচন — what (a নয়)।'),
        q('mcq', 3, 'transform.exclamatory', { prompt: { en: 'Alas! He is dead.', bn: 'বিবৃতি কোনটি?' }, options: ['It is sad that he is dead.', 'Alas that he is dead.', 'He is very dead.'], answer: 0, whyWrong: [null, 'alas মুছে যায়।', 'অর্থহীন।'] }, 'alas → it is sad — এই নিয়ম।'),
        q('fill', 1, 'transform.exclamatory', { prompt: { en: 'It is ___ hot.', bn: '"How hot it is!" — বিবৃতি।' }, accept: ['very', 'extremely', 'really'] }, 'how → very — এই নিয়ম।'),
        q('fill', 2, 'transform.exclamatory', { prompt: { en: 'I ___ I could fly.', bn: '"If only I could fly!" — বিবৃতি।' }, accept: ['wish'] }, 'if only → I wish — এই নিয়ম।'),
        q('error', 2, 'transform.exclamatory', { prompt: TAP, segments: ['How', 'is she', 'clever!'], wrong: 1, fix: 'clever she is!' }, 'বিস্ময়ে কর্তা-ক্রিয়া শেষে।'),
        q('error', 3, 'transform.exclamatory', { prompt: TAP, segments: ['What a', 'fine weather', 'we are having!'], wrong: 0, fix: 'What' }, 'অগণনীয় নামপদে a নয়।'),
        q('correct', 2, 'transform.exclamatory', { prompt: { en: 'How it is beautiful!', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['How beautiful it is!'] }, 'how-এর ঠিক পরে বিশেষণ।'),
        q('translate', 2, 'transform.exclamatory', { prompt: { bn: 'রাতটা কী অন্ধকার!' }, accept: ['How dark the night is!', 'What a dark night it is!', 'What a dark night!'] }, 'how + বিশেষণ।'),
        q('translate', 3, 'transform.exclamatory', { prompt: { bn: 'কী সুন্দর ফুল! (বিবৃতিতে লেখো)' }, accept: ['It is a very beautiful flower.', 'It is a very pretty flower.', 'This is a very beautiful flower.', 'It is an extremely beautiful flower.', 'The flower is very beautiful.', 'This flower is very beautiful.'] }, 'what a → very — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 5
    part(5, {
      title: { en: 'Too … to, so … that, and degree', bn: 'too…to ↔ so…that, আর তুলনার অদলবদল' },
      minutes: 12,
      concepts: ['transform.too_degree'],
      learn: '**too … to** (এত … যে পারে না) আর **so … that … cannot** একই অর্থ: He is **too** weak **to** walk. → He is **so** weak **that** he **cannot** walk. **enough to** (যথেষ্ট … পারে) → **so … that … can**: She is rich **enough to** buy a car. → She is **so** rich **that** she **can** buy a car. আর তুলনার মাত্রা অদলবদল (বিস্তারিত L4-04-এ): Ram is **taller than** Shyam. → Shyam is **not as tall as** Ram.',
      why: 'too…to ↔ so…that পরীক্ষার সবচেয়ে চেনা রূপান্তরগুলোর একটা, আর ছাত্রছাত্রীরা প্রায়ই ভুল করে — too…to-র সঙ্গে not বসিয়ে ("too weak not to walk") বা so…that-এ cannot ভুলে গিয়ে। L3-15-এ দুটো বাক্য জোড়া হিসেবে দেখেছ; এখানে একটা বাক্যকে অন্য রূপে বদলানো।',
      concept: `**too … to ↔ so … that … cannot**

| too … to | so … that |
|---|---|
| He is **too** weak **to** walk. | He is **so** weak **that** he **cannot** walk. |
| The box is **too** heavy **for me to** lift. | The box is **so** heavy **that** I **cannot** lift **it**. |
| She was **too** tired **to** work. | She was **so** tired **that** she **could not** work. |

**enough to ↔ so … that … can**

| enough to | so … that |
|---|---|
| She is rich **enough to** buy a car. | She is **so** rich **that** she **can** buy a car. |

**তুলনার অদলবদল (এক ঝলক)**
| Comparative | Positive |
|---|---|
| Ram is **taller than** Shyam. | Shyam is **not as tall as** Ram. |
| Gold is **more precious than** silver. | Silver is **not as precious as** gold. |`,
      explain: `**কালের মিল:** অতীতে **could not**, বর্তমানে **cannot**।
- He was too ill to attend. → He was so ill that he **could not** attend.

**object ফিরিয়ে আনো:** too…to-তে object উহ্য থাকে, so…that-এ **it / them** বসাতে হয়।
- The tea is too hot to drink. → The tea is so hot that we cannot drink **it**.

**for + কর্তা:** too…to-তে অন্য কর্তা থাকলে **for me / for him**।
- The problem is too hard **for him to** solve. → The problem is so hard that **he** cannot solve it.

**too…to-তে not বসে না** — too-র ভেতরেই "পারে না" আছে।
- He is too weak **not** to walk ✗

**superlative ↔ comparative ↔ positive (L4-04):**
- Everest is **the highest** mountain. → Everest is **higher than any other** mountain. → **No other** mountain is **as high as** Everest.

এই রূপান্তরে বাক্যের অর্থ যেন একটুও না বদলায়, সেটাই আসল পরীক্ষা। too বলতে বোঝায় মাত্রাটা বেশি, তাই কাজটা হয় না — এই ভাবটা so … that … cannot-এ পুরো ধরা পড়ে। উত্তর লিখে মিলিয়ে দেখো, কাল আর কর্ম ঠিক আছে কিনা।

পরীক্ষায় অনেক সময় উল্টো দিকেও প্রশ্ন আসে — so…that থেকে too…to। তখন that-এর পরের কর্তা যদি মূল কর্তার থেকে আলাদা হয়, তাহলে for me বা for him যোগ করো, আর cannot-এর ভাবটা too শব্দেই থেকে যায় বলে not মুছে দাও।

নিজে পাঁচটা বাক্য বানিয়ে দুই দিকেই রূপান্তর করে অভ্যাস করো, তাহলে পরীক্ষার হলে নিয়মটা সহজে মনে আসবে।

**মনে রাখার উপায়:** "too…to = so…that…cannot; enough to = so…that…can।"

**পরীক্ষার ফাঁদ:** "The box is so heavy that I cannot lift." → object লাগে: **…that I cannot lift it.**`,
      rules: [
        { formula: 'too + adj + to V1 = so + adj + that + subject + cannot / could not', note: 'অতীতে could not; object it / them ফিরে আসে।' },
        { formula: 'A is -er than B = B is not as … as A', note: 'তুলনার অদলবদল — বিস্তারিত পরের অধ্যায়ে।' },
      ],
      examples: [
        ex('সে এত দুর্বল যে হাঁটতে পারে না।', 'He is too weak to walk.', 'too…to — না-বাচক অর্থ।'),
        ex('সে এত দুর্বল যে হাঁটতে পারে না।', 'He is so weak that he cannot walk.', 'so…that…cannot — মনে রাখো।'),
        ex('বাক্সটা এত ভারী যে আমি তুলতে পারি না।', 'The box is so heavy that I cannot lift it.', 'it ফিরে এসেছে।'),
        ex('সে এত ক্লান্ত ছিল যে কাজ করতে পারেনি।', 'She was so tired that she could not work.', 'অতীত — could not।'),
        ex('সে গাড়ি কেনার মতো ধনী।', 'She is so rich that she can buy a car.', 'enough to → so…that…can — মনে রাখো।'),
        ex('শ্যাম রামের মতো লম্বা নয়।', 'Shyam is not as tall as Ram.', 'তুলনার অদলবদল।'),
      ],
      translate: [
        { bn: 'চা-টা এত গরম যে খাওয়া যাচ্ছে না।', en: 'The tea is too hot to drink.', literal: 'The tea is too hot not to drink.', note: 'too…to-তে not বসে না।' },
        { bn: 'বাক্সটা এত ভারী যে আমি তুলতে পারি না। (so…that দিয়ে)', en: 'The box is so heavy that I cannot lift it.', note: 'object it লাগে।' },
        { bn: 'সে এত ক্লান্ত ছিল যে কাজ করতে পারেনি। (too দিয়ে)', en: 'She was too tired to work.' },
        { bn: 'শ্যাম রামের মতো লম্বা নয়।', en: 'Shyam is not as tall as Ram.' },
      ],
      rightWrong: [
        { wrong: 'He is too weak not to walk.', right: 'He is too weak to walk.', why: 'too…to-তে not বসে না।' },
        { wrong: 'The box is so heavy that I cannot lift.', right: 'The box is so heavy that I cannot lift it.', why: 'so…that-এ object লাগে।' },
        { wrong: 'She was so tired that she cannot work.', right: 'She was so tired that she could not work.', why: 'অতীতে could not।' },
      ],
      mistakes: [
        { title: 'too…to-তে not', body: '**too young not to understand** — অর্থ উল্টে যায়। ঠিক: **too young to understand।**' },
        { title: 'কাল না মেলানো', body: '**was so … that … cannot** ভুল — অতীতে **could not।**' },
      ],
      realLife: 'দরখাস্তে: **"I was so ill that I could not attend school last week. The fever was too high for me to sit for the test."**',
      revision: [
        'too…to = so…that…cannot (অতীতে could not)।',
        'enough to = so…that…can — মনে রাখো।',
        'so…that-এ object it / them ফিরিয়ে আনো।',
        'A is taller than B = B is not as tall as A — মনে রাখো।',
      ],
      items: [
        q('mcq', 1, 'transform.too_degree', { prompt: { en: 'He is too weak to walk.', bn: 'so…that দিয়ে কোনটি?' }, options: ['He is so weak that he can walk.', 'He is so weak that he cannot walk.', 'He is so weak that he walks.'], answer: 1, whyWrong: ['অর্থ উল্টে গেছে।', null, 'cannot লাগে।'] }, 'too…to → so…that…cannot — এই নিয়ম।'),
        q('mcq', 1, 'transform.too_degree', { prompt: { en: 'She is so rich that she can buy a car.', bn: 'enough দিয়ে কোনটি?' }, options: ['She is rich enough to buy a car.', 'She is enough rich to buy a car.', 'She is too rich to buy a car.'], answer: 0, whyWrong: [null, 'enough বিশেষণের পরে।', 'অর্থ উল্টে গেছে।'] }, 'বিশেষণ + enough to।'),
        q('mcq', 2, 'transform.too_degree', { prompt: { en: 'The box is too heavy for me to lift.', bn: 'so…that দিয়ে কোনটি?' }, options: ['The box is so heavy that I cannot lift.', 'The box is so heavy that I cannot lift it.', 'The box is so heavy that me cannot lift it.'], answer: 1, whyWrong: ['object it নেই।', null, 'কর্তা রূপে I।'] }, 'it ফিরে আসে।'),
        q('mcq', 2, 'transform.too_degree', { prompt: { en: 'She was so tired that she could not work.', bn: 'too দিয়ে কোনটি?' }, options: ['She was too tired to work.', 'She was too tired not to work.', 'She is too tired to work.'], answer: 0, whyWrong: [null, 'too…to-তে not নয়।', 'কাল বদলে গেছে।'] }, 'so…that…could not → too…to — এই নিয়ম।'),
        q('mcq', 3, 'transform.too_degree', { prompt: { en: 'Ram is taller than Shyam.', bn: 'positive degree-তে কোনটি?' }, options: ['Shyam is not as tall as Ram.', 'Shyam is as tall as Ram.', 'Ram is not as tall as Shyam.'], answer: 0, whyWrong: [null, 'অর্থ বদলেছে।', 'অর্থ উল্টো।'] }, 'B is not as … as A — এই নিয়ম।'),
        q('mcq', 3, 'transform.too_degree', { prompt: { en: 'The tea is too hot to drink.', bn: 'so…that দিয়ে কোনটি?' }, options: ['The tea is so hot that we cannot drink it.', 'The tea is so hot that we can drink it.', 'The tea is so hot to drink.'], answer: 0, whyWrong: [null, 'অর্থ উল্টো।', 'so-র পরে that লাগে।'] }, 'so…that…cannot + it — এই নিয়ম।'),
        q('fill', 1, 'transform.too_degree', { prompt: { en: 'He is ___ weak to walk.', bn: 'এত দুর্বল যে হাঁটতে পারে না।' }, accept: ['too'] }, 'too…to — এই নিয়ম।'),
        q('fill', 2, 'transform.too_degree', { prompt: { en: 'She was so ill that she ___ attend the class.', bn: 'অতীতে না-বাচক।' }, accept: ['could not'] }, 'অতীত — could not।'),
        q('error', 2, 'transform.too_degree', { prompt: TAP, segments: ['The child is', 'too young not', 'to understand this.'], wrong: 1, fix: 'too young' }, 'too…to-তে not নয়।'),
        q('error', 3, 'transform.too_degree', { prompt: TAP, segments: ['The question was so hard', 'that nobody can', 'answer it.'], wrong: 1, fix: 'that nobody could' }, 'অতীত — could।'),
        q('correct', 2, 'transform.too_degree', { prompt: { en: 'The box is so heavy that I cannot lift.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['The box is so heavy that I cannot lift it.'] }, 'object it লাগে।'),
        q('translate', 2, 'transform.too_degree', { prompt: { bn: 'চা-টা এত গরম যে খাওয়া যাচ্ছে না। (too দিয়ে লেখো)' }, accept: ['The tea is too hot to drink.', 'The tea is too hot to be drunk.', 'The tea is too hot for me to drink.', 'The tea is too hot for us to drink.'] }, 'too…to — এই নিয়ম।'),
        q('build', 3, 'transform.too_degree', { prompt: { bn: 'so…that দিয়ে সাজাও: "সে এত ক্লান্ত ছিল যে কাজ করতে পারেনি।"' }, words: ['She', 'was', 'so', 'tired', 'that', 'she', 'could', 'not', 'work.'], accept: ['She was so tired that she could not work.'] }, 'অতীত — could not।'),
      ],
    }),
  ],
};
