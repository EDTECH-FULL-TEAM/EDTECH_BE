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
    bn: 'অর্থ না বদলে বাক্যের গঠন বদলানো: simple ↔ compound ↔ complex, হ্যাঁ-বাচক ↔ না-বাচক, বিবৃতি ↔ প্রশ্ন, বিস্ময় ↔ বিবৃতি, আর too…to / so…that, তুলনার মাত্রার অদলবদল, as soon as ↔ no sooner…than ↔ hardly…when, আর lest ↔ so that…not।',
    en: 'Changing the form of a sentence without changing its meaning: simple, compound, complex, negative, question, exclamation, as soon as / no sooner … than, lest … should.',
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
        q('translate', 2, 'transform.interrogative', { prompt: { bn: 'কে না মাকে ভালোবাসে?' }, accept: ['Who does not love his mother?', 'Who does not love their mother?', 'Who does not love her mother?'] }, 'না-প্রশ্ন।'),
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

    // ------------------------------------------------------------------------------------------------ Part 6
    part(6, {
      title: { en: 'As soon as, No sooner … than, Hardly … when', bn: 'যেই না … অমনি: As soon as, No sooner, Hardly' },
      minutes: 14,
      concepts: ['transform.as_soon_as'],
      learn: '"যেই না … অমনি" কথাটা ইংরেজিতে চারভাবে বলা যায়, আর পরীক্ষায় একটা থেকে আরেকটায় বদলাতে দেয়। **As soon as** he saw me, he ran away. → **No sooner had** he **seen** me **than** he ran away. → **Hardly had** he **seen** me **when** he ran away. → **Scarcely had** he **seen** me **when** he ran away. তিনটে জিনিস খেয়াল রাখো: ১) had কর্তার **আগে** আসে। ২) তারপর ক্রিয়ার **V3** বসে। ৩) সঙ্গী ঠিক রাখো — No sooner-এর সঙ্গে **than**, Hardly আর Scarcely-র সঙ্গে **when**।',
      why: 'এই জোড়াগুলো তুমি Level 1-এ চিনেছ। এখানে শেখার কাজ হল অর্থ এক রেখে একটা থেকে আরেকটা বানানো, কারণ transformation-এর প্রশ্নে ঠিক এটাই চায়। ভুল হয় সাধারণত তিন জায়গায় — had-এর বদলে did-এর সঙ্গে V3 বসানো, than আর when গুলিয়ে ফেলা, আর as soon as রেখে দিয়েই No sooner লেখা।',
      concept: `**প্রথম কাজ (আগে ঘটেছে) → had + কর্তা + V3। দ্বিতীয় কাজ → V2, যেমন ছিল তেমনই।**

| রূপ | উদাহরণ |
|---|---|
| As soon as | **As soon as** the bell **rang**, the boys ran out. |
| No sooner … than | **No sooner had** the bell **rung than** the boys ran out. |
| Hardly … when | **Hardly had** the bell **rung when** the boys ran out. |
| Scarcely … when | **Scarcely had** the bell **rung when** the boys ran out. |

**বদলানোর ধাপ**
1. As soon as তুলে দাও, আর মাঝের কমাটাও।
2. No sooner / Hardly / Scarcely বসাও।
3. **had** কর্তার আগে আনো, আর ক্রিয়াকে V3 করো — rang → had … rung।
4. মাঝে **than** বা **when** বসাও। পরের অংশ বদলায় না।`,
      explain: `**did দিয়েও হয়:** No sooner **did** he **see** me than he ran away. — তখন did-এর পরে **V1** বসে, V3 নয়। দুটোই ঠিক, শুধু মেশানো চলে না।
- No sooner **had** he **seen** me than … ✓
- No sooner **did** he **see** me than … ✓
- No sooner **did** he **seen** me than … ✗

**কর্তা মাঝখানে বসলে ক্রম সাধারণ থাকে:** He **had no sooner seen** me **than** he ran away. / He **had hardly seen** me **when** he ran away. এখানে No sooner বাক্যের শুরুতে নেই, তাই had কর্তার পরেই।

**উল্টো দিকে — No sooner থেকে As soon as:**
- No sooner had she opened the box than a bird flew out. → **As soon as** she **opened** the box, a bird flew out.
- had + V3 আবার V2 হয়ে যায়, than বাদ যায়, আর মাঝে কমা আসে।

**simple বাক্যে — On + V-ing:** যখন দুটো কাজের কর্তা একই, তখন আরও ছোট করা যায়।
- As soon as he saw the police, he ran away. → **On seeing** the police, he ran away.
- কর্তা আলাদা হলে এটা চলে না: As soon as the bell rang, the boys ran out. → **On ringing** the bell, the boys ran out ✗ (মনে হবে ছেলেরাই ঘণ্টা বাজিয়েছে)।

**বর্তমান বা ভবিষ্যতের কথায়** এই বদল সাধারণত হয় না: As soon as he comes, I will tell him. — No sooner … than বা Hardly … when মূলত অতীতের জন্য।

**মনে রাখার উপায়:** soon**er** — তুলনার শব্দ, তাই **than**। Hardly আর Scarcely — সময়ের কথা, তাই **when**।`,
      rules: [
        { formula: 'As soon as S + V2, … → No sooner had S + V3 than …', note: 'No sooner-এর সঙ্গী than; had কর্তার আগে।' },
        { formula: 'As soon as S + V2, … → Hardly / Scarcely had S + V3 when …', note: 'Hardly আর Scarcely-র সঙ্গী when।' },
        { formula: 'As soon as S + V2, S … → On + V-ing, S …', note: 'শুধু তখনই, যখন দুই কাজের কর্তা একই।' },
      ],
      examples: [
        ex('ঘণ্টা বাজতেই ছেলেরা ছুটে বেরোল।', 'No sooner had the bell rung than the boys ran out.', 'As soon as the bell rang থেকে — rang হয়েছে had … rung।'),
        ex('সবে আমরা বসেছি, এমন সময় আলো চলে গেল।', 'Hardly had we sat down when the lights went out.', 'Hardly-র সঙ্গী when।'),
        ex('ট্রেনটা ছাড়তে না ছাড়তেই সে স্টেশনে পৌঁছল।', 'Scarcely had the train left when he reached the station.', 'Scarcely-র সঙ্গীও when।'),
        ex('মাকে দেখামাত্র বাচ্চাটা কান্না থামাল।', 'As soon as the child saw its mother, it stopped crying.', 'as soon as-এর পরে সাধারণ ক্রম, আর মাঝে কমা।'),
        ex('পুলিশকে দেখেই চোরটা পালাল।', 'On seeing the police, the thief ran away.', 'দুই কাজের কর্তা একই, তাই On + V-ing চলে।'),
        ex('সে বাক্সটা খুলতেই একটা পাখি উড়ে বেরোল।', 'No sooner did she open the box than a bird flew out.', 'did এলে তার পরে V1 — open।'),
      ],
      translate: [
        { bn: 'আমি বাড়ি পৌঁছতেই বৃষ্টি শুরু হল। (No sooner দিয়ে)', en: 'No sooner had I reached home than it began to rain.', note: 'No sooner-এর সঙ্গী than।' },
        { bn: 'সবে সে ঘুমিয়েছে, এমন সময় ফোন বাজল। (Hardly দিয়ে)', en: 'Hardly had he fallen asleep when the phone rang.', note: 'Hardly-র সঙ্গী when।' },
        { bn: 'খবরটা শুনেই সে কেঁদে ফেলল। (On দিয়ে)', en: 'On hearing the news, she burst into tears.', note: 'দুই কাজের কর্তা একই — On + V-ing।' },
        { bn: 'শিক্ষক ঢুকতেই ছাত্ররা চুপ করে গেল। (As soon as দিয়ে)', en: 'As soon as the teacher entered, the students became quiet.', note: 'as soon as + সাধারণ ক্রম, মাঝে কমা।' },
      ],
      rightWrong: [
        { wrong: 'No sooner had the bell rung when the boys ran out.', right: 'No sooner had the bell rung than the boys ran out.', why: 'No sooner-এর সঙ্গী than।' },
        { wrong: 'Hardly had we sat down than the lights went out.', right: 'Hardly had we sat down when the lights went out.', why: 'Hardly-র সঙ্গী when।' },
        { wrong: 'No sooner did she opened the box than a bird flew out.', right: 'No sooner did she open the box than a bird flew out.', why: 'did-এর পরে V1 বসে।' },
        { wrong: 'Scarcely he had seen me when he ran away.', right: 'Scarcely had he seen me when he ran away.', why: 'Scarcely শুরুতে বসলে had কর্তার আগে আসে।' },
      ],
      mistakes: [
        { title: 'as soon as রেখেই No sooner বসানো', body: '**No sooner as soon as he came …** — একটাই রাখো। As soon as পুরোটা তুলে দিয়ে No sooner বসাতে হয়।' },
        { title: 'দ্বিতীয় অংশেও had বসানো', body: '**No sooner had he seen me than he had run away.** ভুল — পরের কাজটা পরে ঘটেছে, তাই সাধারণ অতীত: **than he ran away।**' },
        { title: 'কর্তা আলাদা হলেও On + V-ing', body: '**On entering the teacher, the boys stood up.** ভুল — ঢুকেছেন শিক্ষক, দাঁড়িয়েছে ছেলেরা। **As soon as the teacher entered, the boys stood up.**' },
      ],
      realLife: 'প্রতিবেদনে: **"No sooner had the fire been noticed than the alarm was raised. Hardly had the villagers arrived with buckets when the fire engine reached the spot."** — ঘটনার পরপর ঘটা এভাবে লেখা যায়।',
      revision: [
        'No sooner had + কর্তা + V3 … than …',
        'Hardly / Scarcely had + কর্তা + V3 … when …',
        'did বসালে তার পরে V1: No sooner did he see …',
        'As soon as-এ ফেরার সময় had + V3 আবার V2 হয়, মাঝে কমা আসে।',
        'On + V-ing শুধু কর্তা একই হলে।',
      ],
      items: [
        q('mcq', 1, 'transform.as_soon_as', { prompt: { en: 'As soon as he saw me, he ran away.', bn: 'একই অর্থের বাক্য কোনটি?' }, options: ['No sooner had he seen me when he ran away.', 'No sooner had he seen me than he ran away.', 'No sooner he had seen me than he ran away.'], answer: 1, whyWrong: ['No sooner-এর সঙ্গী when নয়।', null, 'had কর্তার আগে আসবে।'] }, 'saw → had … seen, আর No sooner-এর সঙ্গী than।'),
        q('mcq', 1, 'transform.as_soon_as', { prompt: { en: 'Hardly had I closed my eyes ___ someone knocked.', bn: 'ঠিক সঙ্গীটা বাছো।' }, options: ['than', 'then', 'when'], answer: 2, whyWrong: ['than বসে No sooner-এর সঙ্গে।', 'then জোড়ার শব্দ নয়।', null] }, 'Hardly আর Scarcely-র সঙ্গী when।'),
        q('mcq', 2, 'transform.as_soon_as', { prompt: { en: 'As soon as the match ended, the rain began.', bn: 'Scarcely দিয়ে কোনটি ঠিক?' }, options: ['Scarcely had the match ended when the rain began.', 'Scarcely the match had ended when the rain began.', 'Scarcely had the match ended when the rain had begun.'], answer: 0, whyWrong: [null, 'Scarcely শুরুতে, তাই had কর্তার আগে।', 'পরের কাজে had লাগে না — began।'] }, 'ended → had … ended; পরের অংশ যেমন ছিল তেমনই।'),
        q('mcq', 2, 'transform.as_soon_as', { prompt: { en: 'No sooner had she sat down than the bus started.', bn: 'As soon as দিয়ে কোনটি ঠিক?' }, options: ['As soon as she had sat down than the bus started.', 'As soon as did she sit down, the bus started.', 'As soon as she sat down, the bus started.'], answer: 2, whyWrong: ['as soon as-এর সঙ্গে than বসে না।', 'as soon as-এর পরে সাধারণ ক্রম।', null] }, 'had … sat আবার V2 (sat) হয়, than বাদ যায়, মাঝে কমা।'),
        q('mcq', 3, 'transform.as_soon_as', { prompt: { bn: 'কোনটা On + V-ing দিয়ে বদলানো যায় না?' }, options: ['As soon as he heard the news, he left.', 'As soon as the bell rang, the boys left.', 'As soon as she saw us, she smiled.'], answer: 1, whyWrong: ['কর্তা একই: On hearing the news, he left.', null, 'কর্তা একই: On seeing us, she smiled.'] }, 'বেজেছে ঘণ্টা, গেছে ছেলেরা — কর্তা আলাদা, তাই On + V-ing চলে না।'),
        q('mcq', 3, 'transform.as_soon_as', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['No sooner did the guests arrived than it rained.', 'No sooner had the guests arrive than it rained.', 'No sooner did the guests arrive than it rained.'], answer: 2, whyWrong: ['did-এর পরে V1 চাই।', 'had-এর পরে V3 চাই।', null] }, 'did + V1 (arrive), অথবা had + V3 (arrived)। মেশানো চলে না।'),
        q('fill', 1, 'transform.as_soon_as', { prompt: { en: 'No sooner had he left ___ the phone rang.', bn: 'ঠিক সঙ্গীটা লেখো।' }, accept: ['than'] }, 'No sooner-এ তুলনার ভাব (sooner), তাই than।'),
        q('fill', 2, 'transform.as_soon_as', { prompt: { en: 'As soon as the boat sank, help came. → Hardly had the boat ___ when help came.', bn: 'ক্রিয়ার ঠিক রূপ লেখো।' }, accept: ['sunk'] }, 'had-এর পরে V3 লাগে: sink → sank → sunk।'),
        q('fill', 2, 'transform.as_soon_as', { prompt: { en: 'As soon as he saw the snake, he jumped. → On ___ the snake, he jumped.', bn: 'এক শব্দে লেখো।' }, accept: ['seeing'] }, 'On একটা preposition, তাই তার পরে ক্রিয়ার -ing রূপ বসে।'),
        q('error', 2, 'transform.as_soon_as', { prompt: TAP, segments: ['Scarcely had the', 'meeting begun than', 'the lights failed.'], wrong: 1, fix: 'meeting begun when' }, 'Scarcely-র সঙ্গী when, than নয়।'),
        q('error', 3, 'transform.as_soon_as', { prompt: TAP, segments: ['No sooner', 'the train had stopped', 'than the passengers', 'rushed to the doors.'], wrong: 1, fix: 'had the train stopped' }, 'No sooner শুরুতে, তাই had কর্তার আগে আসে।'),
        q('correct', 2, 'transform.as_soon_as', { prompt: { en: 'No sooner had I reached the stop when the bus left.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['No sooner had I reached the stop than the bus left.', 'No sooner did I reach the stop than the bus left.', 'Hardly had I reached the stop when the bus left.', 'Scarcely had I reached the stop when the bus left.', 'I had no sooner reached the stop than the bus left.'] }, 'No sooner-এর সঙ্গী than।'),
        q('build', 2, 'transform.as_soon_as', { prompt: { en: 'As soon as the teacher came, the class began.', bn: 'No sooner দিয়ে লেখো।' }, accept: ['No sooner had the teacher come than the class began.', 'No sooner did the teacher come than the class began.', 'The teacher had no sooner come than the class began.'] }, 'came → had … come (V3), অথবা did … come (V1)।'),
        q('build', 2, 'transform.as_soon_as', { prompt: { en: 'As soon as we started, the car broke down.', bn: 'Hardly দিয়ে লেখো।' }, accept: ['Hardly had we started when the car broke down.', 'Hardly had we started before the car broke down.', 'We had hardly started when the car broke down.'] }, 'Hardly had + কর্তা + V3, তারপর when।'),
        q('build', 3, 'transform.as_soon_as', { prompt: { en: 'No sooner had he taken the medicine than he felt better.', bn: 'As soon as দিয়ে লেখো।' }, accept: ['As soon as he took the medicine, he felt better.', 'He felt better as soon as he had taken the medicine.', 'He felt better as soon as he took the medicine.', 'As soon as he had taken the medicine, he felt better.'] }, 'had taken → took; than বাদ, মাঝে কমা।'),
        q('translate', 3, 'transform.as_soon_as', { prompt: { bn: 'আমি দরজা খুলতেই বিড়ালটা ভেতরে ঢুকে পড়ল। (As soon as দিয়ে লেখো)' }, accept: ['As soon as I opened the door, the cat came in.', 'As soon as I opened the door, the cat slipped in.', 'As soon as I opened the door, the cat rushed in.', 'As soon as I opened the door, the cat ran inside.', 'As soon as I opened the door, the cat got inside.', 'As soon as I had opened the door, the cat came in.', 'As soon as I opened the door, the cat entered.', 'As soon as I opened the door, the cat got in.', 'As soon as I opened the door, the cat went in.', 'As soon as I opened the door, the cat ran in.', 'As soon as I opened the door, the cat came inside.', 'The cat came in as soon as I opened the door.', 'The cat entered as soon as I opened the door.'] }, 'as soon as-এর পরে সাধারণ ক্রম: I opened, তারপর কমা।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 7
    part(7, {
      title: { en: 'lest … should, so that … not, for fear of', bn: 'পাছে / যাতে না: lest, so that … not, for fear of' },
      minutes: 13,
      concepts: ['transform.lest'],
      learn: '"পাছে …" বা "যাতে … না হয়" — এই ভাবটা তিনভাবে লেখা যায়। Walk carefully **lest** you **should** fall. → Walk carefully **so that** you **may not** fall. → সে পড়ে যাওয়ার ভয়ে আস্তে হাঁটল: He walked slowly **for fear of falling**. সবচেয়ে জরুরি কথা: **lest-এর ভেতরেই "না" আছে**, তাই তার সঙ্গে not বসে না। কিন্তু so that দিয়ে লিখলে **not বসাতেই হয়**।',
      why: 'বদলানোর সময় এক জায়গার not আরেক জায়গায় চলে যায়, আর তাতেই অর্থ উল্টে যায়। "lest you should **not** fall" লিখলে মানে দাঁড়ায় "পাছে তুমি না পড়ো" — অর্থাৎ পড়াটাই চাও! পরীক্ষায় lest দিয়ে শূন্যস্থান আর error spotting-ও আসে, তাই এই একটা জিনিস পাকা হলে কয়েক রকম প্রশ্ন হাতে আসে।',
      concept: `| রূপ | গঠন | উদাহরণ |
|---|---|---|
| lest | lest + কর্তা + **should** + V1 | Run fast **lest** you **should miss** the train. |
| so that … not | so that + কর্তা + **may not / might not** + V1 | Run fast **so that** you **may not miss** the train. |
| for fear of | for fear of + **V-ing** | He ran fast **for fear of missing** the train. |
| otherwise / or | আদেশ + **or** + will | Run fast, **or** you **will miss** the train. |

**may না might?** প্রধান ক্রিয়া বর্তমান বা আদেশ হলে **may not**; অতীত হলে **might not**:
- He **works** hard so that he **may not** fail.
- He **worked** hard so that he **might not** fail.
- lest-এর পরে কিন্তু দুই ক্ষেত্রেই **should**।`,
      explain: `**ধাপে ধাপে — lest থেকে so that:** He took a taxi lest he should be late.
1. lest → **so that**
2. took অতীত, তাই should → **might**
3. এবার **not** যোগ করো, কারণ lest চলে যাওয়ায় "না"-ও চলে গেছে।
4. He took a taxi **so that** he **might not** be late.

**উল্টো দিকে — so that … not থেকে lest:** She spoke softly so that the baby might not wake. → She spoke softly **lest** the baby **should wake**. — not **বাদ**।

**so that-এর পরে আরও যা বসে:** কথাবার্তায় may not-এর বদলে **do not / will not / cannot**-ও শোনা যায় — Run fast so that you **don't** miss the train. পরীক্ষার transformation-এ may not / might not লেখা নিরাপদ।

**for fear of কখন:** দুই অংশের কর্তা একই হলে এটা সবচেয়ে সহজ — He hid **for fear of being caught**. কর্তা আলাদা হলে **for fear that** + বাক্য লেখো: She spoke softly **for fear that the baby might wake**.

**শুধু not to নয়:** "যাতে না পড়ে" বোঝাতে **not to fall** একা না লিখে **so as not to fall / in order not to fall** লেখা ভালো: He walked slowly **so as not to fall**.

**lest-এর পরে should ছাড়া আর কী?** should বাদ দিয়ে শুধু V1-ও লেখা হয় (lest he fall), তবে পরীক্ষায় **lest … should** লেখাই চেনা উত্তর। will, would, may বসালে ভুল ধরা হয়।

**মনে রাখার উপায়:** lest = "পাছে"। বাংলাতেও "পাছে পড়ে যাও" বলি, "পাছে না পড়ো" বলি না।`,
      rules: [
        { formula: 'lest + S + should + V1  ↔  so that + S + may / might not + V1', note: 'lest-এ not নেই, so that-এ not আছে।' },
        { formula: 'for fear of + V-ing', note: 'কর্তা একই হলে সবচেয়ে সহজ; নামপদও বসে (for fear of injury)।' },
        { formula: 'present / আদেশ → may not · past → might not', note: 'so that-এর পরে প্রধান ক্রিয়ার সময় দেখে।' },
      ],
      examples: [
        ex('সাবধানে হাঁটো, পাছে পড়ে যাও।', 'Walk carefully lest you should fall.', 'lest-এর ভেতরেই "না" আছে, আলাদা not নয়।'),
        ex('সাবধানে হাঁটো, যাতে পড়ে না যাও।', 'Walk carefully so that you may not fall.', 'so that-এর সঙ্গে not লাগবেই।'),
        ex('সে মন দিয়ে পড়ত, যাতে ফেল না করে।', 'He studied hard so that he might not fail.', 'studied অতীত, তাই might not।'),
        ex('ধরা পড়ার ভয়ে সে লুকিয়ে পড়ল।', 'He hid for fear of being caught.', 'for fear of + V-ing; কর্তা একই।'),
        ex('সে আস্তে কথা বলছিল, পাছে বাচ্চাটা জেগে যায়।', 'She was speaking softly lest the baby should wake.', 'অতীতেও lest-এর পরে should।'),
        ex('তাড়াতাড়ি করো, নইলে ট্রেন ধরতে পারবে না।', 'Hurry up, or you will miss the train.', 'আদেশের পরে or … will — একই ভাব।'),
      ],
      translate: [
        { bn: 'নামটা লিখে রাখো, পাছে ভুলে যাও। (lest দিয়ে)', en: 'Write down the name lest you should forget it.', literal: 'Write down the name lest you should not forget it.', note: 'lest-এর সঙ্গে not বসে না।' },
        { bn: 'সে ছাতা নিল, যাতে ভিজে না যায়। (so that দিয়ে)', en: 'He took an umbrella so that he might not get wet.', note: 'took অতীত, তাই might not।' },
        { bn: 'পড়ে যাওয়ার ভয়ে সে গাছে ওঠেনি। (for fear of দিয়ে)', en: 'He did not climb the tree for fear of falling.', note: 'for fear of-এর পরে V-ing।' },
        { bn: 'দরজাটা বন্ধ করো, নইলে কুকুরটা ঢুকে পড়বে।', en: 'Close the door, or the dog will come in.', note: 'আদেশ + or + will।' },
      ],
      rightWrong: [
        { wrong: 'Walk carefully lest you should not fall.', right: 'Walk carefully lest you should fall.', why: 'lest-এর ভেতরেই "না" আছে; not বসালে অর্থ উল্টে যায়।' },
        { wrong: 'Run fast lest you will miss the train.', right: 'Run fast lest you should miss the train.', why: 'lest-এর পরে should বসে, will নয়।' },
        { wrong: 'He hid for fear of be caught.', right: 'He hid for fear of being caught.', why: 'of-এর পরে V-ing: being।' },
        { wrong: 'He took a taxi so that he might not late.', right: 'He took a taxi so that he might not be late.', why: 'late বিশেষণ, তার আগে be লাগে।' },
      ],
      mistakes: [
        { title: 'বদলানোর সময় not যোগ করতে ভোলা', body: 'Work hard **lest** you should fail. → **Work hard so that you may fail.** — মানে দাঁড়াল "যাতে ফেল করো"! ঠিক: **so that you may not fail।**' },
        { title: 'lest-এর সঙ্গে not রেখে দেওয়া', body: 'He ran so that he might **not** be late. → **He ran lest he should not be late.** ভুল — **He ran lest he should be late.**' },
      ],
      realLife: 'বিজ্ঞপ্তিতে: **"Keep your ticket safely lest you should be asked to pay again. Do not lean out of the window for fear of injury."** — for fear of-এর পরে নামপদও (injury) বসতে পারে।',
      revision: [
        'lest + কর্তা + should + V1; not বসে না।',
        'so that + কর্তা + may / might not + V1; not লাগবেই।',
        'আদেশ বা বর্তমান হলে may not, অতীত হলে might not।',
        'কর্তা একই হলে for fear of + V-ing; আলাদা হলে for fear that + বাক্য।',
      ],
      items: [
        q('mcq', 1, 'transform.lest', { prompt: { en: 'Walk slowly lest you should slip.', bn: 'একই অর্থের বাক্য কোনটি?' }, options: ['Walk slowly so that you may slip.', 'Walk slowly so that you may not slip.', 'Walk slowly so that you should slip.'], answer: 1, whyWrong: ['এর মানে "যাতে পিছলে পড়ো"।', null, 'not নেই, তাই অর্থ উল্টো।'] }, 'lest-এর ভেতরের "না" so that-এ গেলে not হয়ে বেরিয়ে আসে।'),
        q('mcq', 1, 'transform.lest', { prompt: { en: 'Take a torch lest you ___ lose your way.', bn: 'ঠিক শব্দটা বাছো।' }, options: ['should', 'will', 'should not'], answer: 0, whyWrong: [null, 'lest-এর পরে will বসে না।', 'lest-এর সঙ্গে not বসে না।'] }, 'lest + কর্তা + should + V1।'),
        q('mcq', 2, 'transform.lest', { prompt: { en: 'He left early so that he might not miss the train.', bn: 'lest দিয়ে কোনটি ঠিক?' }, options: ['He left early lest he should not miss the train.', 'He left early lest he might not miss the train.', 'He left early lest he should miss the train.'], answer: 2, whyWrong: ['not রয়ে গেছে, অর্থ উল্টে গেছে।', 'not-ও রয়ে গেছে, should-ও নেই।', null] }, 'so that … not → lest; not বাদ যায়।'),
        q('mcq', 2, 'transform.lest', { prompt: { en: 'She wrote down the number lest she should forget it.', bn: 'so that দিয়ে কোনটি ঠিক?' }, options: ['She wrote down the number so that she might not forget it.', 'She wrote down the number so that she might forget it.', 'She wrote down the number so that she not forget it.'], answer: 0, whyWrong: [null, 'not নেই, তাই মানে "যাতে ভুলে যায়"।', 'might বাদ পড়েছে।'] }, 'wrote অতীত, তাই might; আর lest চলে যাওয়ায় not যোগ হয়েছে।'),
        q('mcq', 3, 'transform.lest', { prompt: { bn: '"for fear of" দিয়ে কোন বাক্যটি ঠিক?' }, options: ['He kept quiet for fear of to be punished.', 'He kept quiet for fear of being punished.', 'He kept quiet for fear of he was punished.'], answer: 1, whyWrong: ['of-এর পরে to + V1 বসে না।', null, 'of-এর পরে পুরো বাক্য বসে না।'] }, 'of একটা preposition, তাই তার পরে V-ing: being punished।'),
        q('mcq', 3, 'transform.lest', { prompt: { bn: 'কোন বাক্যটার অর্থ বাকি দুটোর উল্টো?' }, options: ['He ran so that he might not be late.', 'He ran lest he should be late.', 'He ran so that he might be late.'], answer: 2, whyWrong: ['এর মানে দেরি এড়াতে দৌড়েছিল।', 'এটার মানেও দেরি এড়াতে দৌড়েছিল।', null] }, 'এখানে not নেই, তাই মানে দাঁড়ায় "যাতে দেরি হয়"।'),
        q('fill', 1, 'transform.lest', { prompt: { en: 'Speak softly lest the baby ___ wake.', bn: 'ঠিক শব্দটা লেখো।' }, accept: ['should'] }, 'lest-এর পরে should + V1।'),
        q('fill', 2, 'transform.lest', { prompt: { en: 'Study hard lest you should fail. → Study hard so that you may ___ fail.', bn: 'বাদ পড়া শব্দটা লেখো।' }, accept: ['not'] }, 'so that-এ নিজে থেকে "না" নেই, তাই not বসাতে হয়।'),
        q('fill', 3, 'transform.lest', { prompt: { en: 'He hid behind the door lest he should be seen. → He hid behind the door for fear of ___ seen.', bn: 'এক শব্দে লেখো।' }, accept: ['being'] }, 'for fear of-এর পরে V-ing: being seen।'),
        q('error', 2, 'transform.lest', { prompt: TAP, segments: ['Lock the gate', 'lest the cows will', 'enter the garden.'], wrong: 1, fix: 'lest the cows should' }, 'lest-এর পরে will নয়, should।'),
        q('error', 3, 'transform.lest', { prompt: TAP, segments: ['He carried the glass', 'with both hands', 'lest he should not', 'drop it.'], wrong: 2, fix: 'lest he should' }, 'lest-এর ভেতরেই "না" আছে, তাই not বাড়তি।'),
        q('correct', 2, 'transform.lest', { prompt: { en: 'Hold the rope tightly lest you should not fall.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Hold the rope tightly lest you should fall.', 'Hold the rope tightly so that you may not fall.', 'Hold the rope tightly so that you do not fall.', 'Hold the rope tightly lest you fall.'] }, 'not বাদ দিলেই অর্থ ঠিক হয়: পাছে পড়ে যাও।'),
        q('build', 2, 'transform.lest', { prompt: { en: 'Drive slowly lest you should hit someone.', bn: 'so that দিয়ে লেখো।' }, accept: ['Drive slowly so that you may not hit someone.', 'Drive slowly so that you will not hit anyone.', 'Drive slowly so that you will not hit someone.', 'Drive slowly so that you may not hit anyone.', 'Drive slowly so that you do not hit someone.', 'Drive slowly so that you do not hit anyone.'] }, 'আদেশ, তাই may not; not বসাতেই হবে।'),
        q('build', 3, 'transform.lest', { prompt: { en: 'The boy hid the letter so that his father might not see it.', bn: 'lest দিয়ে লেখো।' }, accept: ['The boy hid the letter lest his father should see it.', 'Lest his father should see it, the boy hid the letter.', 'The boy hid the letter lest his father see it.'] }, 'so that … might not → lest … should; not বাদ।'),
        q('build', 3, 'transform.lest', { prompt: { en: 'He did not speak lest he should make a mistake.', bn: 'for fear of দিয়ে লেখো।' }, accept: ['He did not speak for fear of making a mistake.', 'For fear of making a mistake, he did not speak.'] }, 'কর্তা একই, তাই for fear of + V-ing: making।'),
        q('translate', 3, 'transform.lest', { prompt: { bn: 'তাড়াতাড়ি করো, পাছে বাস ধরতে না পারো। (lest আর miss দিয়ে লেখো)' }, accept: ['Hurry up lest you should miss the bus.', 'Hurry lest you should miss the bus.', 'Be quick lest you should miss the bus.', 'Hurry up lest you miss the bus.', 'Hurry lest you miss the bus.', 'Make haste lest you should miss the bus.'] }, '"ধরতে না পারা" = miss, তাই আলাদা not লাগে না।'),
      ],
    }),
  ],
};
