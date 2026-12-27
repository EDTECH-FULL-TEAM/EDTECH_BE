'use strict';

/**
 * L3-04 Negative Sentences. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: where "not" goes (after the first helping verb), do / does / did not + V1, no / not / never / nothing /
 * nobody, and double negatives (not + nothing, hardly + not, unless + not, lest + not).
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-04-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-04',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'না-বাচক বাক্য: not কোথায় বসে, সাহায্যকারী না থাকলে do / does / did not, no আর not-এর তফাত, never / nothing / nobody, আর পরীক্ষার প্রিয় দ্বৈত না-বাচকের ভুল (hardly … not, unless … not)।',
    en: 'Negative sentences: where not goes, do-support, no vs not, never / nothing / nobody, and double negatives.',
  },
  prerequisites: ['L3-03'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Where not goes', bn: 'not কোথায় বসে' },
      minutes: 10,
      concepts: ['neg.not_position'],
      learn: 'না-বাচক বাক্যের প্রথম নিয়ম: **not বসে প্রথম সাহায্যকারী ক্রিয়ার ঠিক পরে**। He is **not** coming. She has **not** finished. They will **not** agree. I have **not** been sleeping well. be মূল ক্রিয়া হলেও তার পরে: She is **not** a doctor. can + not একসঙ্গে লেখা হয় — **cannot**। বাংলায় "না / নি" ক্রিয়ার শেষে বসে ("আসছে না", "করেনি"), তাই ইংরেজিতে not-এর জায়গা নিয়ে দ্বিধা হয়।',
      why: 'রূপান্তর (affirmative → negative) প্রশ্ন আর অনুবাদে না-বাচক বাক্য সবসময় আসে। not ভুল জায়গায় বসালে (He not is, She has finished not) বাক্য পুরো ভুল হয়ে যায়। নিয়মটা খুব ছোট — "প্রথম সাহায্যকারীর পরে" — কিন্তু লম্বা ক্রিয়ায় (will have been) গুলিয়ে যায়, তাই আলাদা করে অভ্যাস দরকার।',
      concept: `বাংলা: না / নি বসে ক্রিয়ার **শেষে** — "সে আসছে **না**", "সে খায়**নি**"।

ইংরেজি: not বসে **প্রথম সাহায্যকারীর পরে**:
- He **is not** coming.
- She **has not** eaten.
- It **will not** have been finished. (প্রথম সাহায্যকারী — will)

সাহায্যকারী একাধিক থাকলে প্রথমটাই গোনো — বাকিগুলো not-এর পরে।`,
      explain: `**সাহায্যকারী + not:**

| হ্যাঁ-বাচক | না-বাচক | সংক্ষিপ্ত |
|---|---|---|
| She **is** a doctor. | She is **not** a doctor. | isn't |
| He **is** coming. | He is **not** coming. | isn't |
| They **were** playing. | They were **not** playing. | weren't |
| She **has** finished. | She has **not** finished. | hasn't |
| We **will** agree. | We will **not** agree. | won't |
| I **can** swim. | I **cannot** swim. | can't |
| You **should** go. | You should **not** go. | shouldn't |
| I **have been** sleeping well. | I have **not** been sleeping well. | haven't |
| It **will have been** done. | It will **not** have been done. | won't |

**cannot একসঙ্গে:** can not আলাদা লেখা সাধারণত হয় না — **cannot** বা **can't**।

**am not:** সংক্ষেপে **I'm not** (amn't নেই)। প্রশ্নে "aren't I?" — কথ্য রূপ।

**ভুল জায়গা:**

| ✗ ভুল | ✓ ঠিক |
|---|---|
| He not is coming. | He is **not** coming. |
| She has finished not. | She has **not** finished. |
| I have been not sleeping. | I have **not** been sleeping. |
| They not will come. | They will **not** come. |

**মনে রাখার উপায়:** ক্রিয়ার দল থেকে প্রথম শব্দটা আলাদা করো (is, has, will, can, should) — তার ঠিক পরে not ঢুকিয়ে দাও, বাকি দল যেমন ছিল তেমনই থাকবে।

**অনুবাদের সময়:** বাংলার "না / নি" শেষে থাকলেও ইংরেজিতে আগে ক্রিয়ার দল লেখো, তারপর প্রথম শব্দের পরে not বসাও।

**পরীক্ষার ফাঁদ:** "won't" আর "want" গুলিয়ে ফেলো না — won't = will not। আর সংক্ষিপ্ত রূপ (isn't, hasn't) লিখিত আনুষ্ঠানিক চিঠিতে এড়িয়ে পুরো রূপ লেখো।`,
      rules: [
        { formula: 'first helping verb + not (+ rest of the verb)', note: 'not প্রথম সাহায্যকারীর ঠিক পরে।' },
        { formula: 'can + not = cannot · will + not = won\'t', note: 'cannot একসঙ্গে লেখা হয়।' },
      ],
      examples: [
        ex('সে ডাক্তার নয়।', 'She is not a doctor.', 'be + not — এই নিয়ম।'),
        ex('সে আসছে না।', 'He is not coming.', 'is + not + -ing — এই নিয়ম।'),
        ex('সে এখনো শেষ করেনি।', 'She has not finished yet.', 'has + not — এই নিয়ম।'),
        ex('আমি সাঁতার কাটতে পারি না।', 'I cannot swim.', 'cannot — এই নিয়ম।'),
        ex('ক\'দিন ধরে ভালো ঘুম হচ্ছে না।', 'I have not been sleeping well for a few days.', 'প্রথম সাহায্যকারী — have।'),
        ex('তারা রাজি হবে না।', 'They will not agree.', 'will + not — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'ক\'দিন ধরে ভালো ঘুম হচ্ছে না।', en: 'I have not been sleeping well for a few days.', note: 'have + not + been — এই নিয়ম।' },
        { bn: 'মেয়েটা এখনো শেষ করেনি।', en: 'She has not finished yet.', note: 'has + not — এই নিয়ম।' },
        { bn: 'আমি সাঁতার কাটতে পারি না।', en: 'I cannot swim.' },
        { bn: 'তারা রাজি হবে না।', en: 'They will not agree.' },
      ],
      rightWrong: [
        { wrong: 'He not is coming.', right: 'He is not coming.', why: 'not সাহায্যকারীর পরে।' },
        { wrong: 'I have been not sleeping well.', right: 'I have not been sleeping well.', why: 'প্রথম সাহায্যকারী — have।' },
        { wrong: 'She has finished not.', right: 'She has not finished.', why: 'not শেষে নয়।' },
      ],
      mistakes: [
        { title: 'বাংলার মতো not শেষে', body: '"খায়নি" থেকে **She has eaten not** ✗ → **She has not eaten**। not ক্রিয়ার দলের ভেতরে, প্রথম শব্দের পরে।' },
        { title: 'দ্বিতীয় সাহায্যকারীর পরে not', body: '**It will be not ready** ✗ → **It will not be ready**। প্রথম সাহায্যকারী will — not তার পরেই।' },
      ],
      realLife: 'নোটিসে: **"The office will not remain open on Saturday. Applications cannot be accepted after the due date."**',
      revision: [
        'not — প্রথম সাহায্যকারীর পরে।',
        'be মূল ক্রিয়া হলেও তার পরে not।',
        'cannot একসঙ্গে; won\'t = will not।',
        'আনুষ্ঠানিক লেখায় পুরো রূপ।',
      ],
      items: [
        q('mcq', 1, 'neg.not_position', { prompt: { bn: '"সে আসছে না।" — কোনটি ঠিক?' }, options: ['He not is coming.', 'He is not coming.', 'He is coming not.'], answer: 1, whyWrong: ['not সাহায্যকারীর পরে।', null, 'not শেষে নয়।'] }, 'is + not + -ing — এই নিয়ম।'),
        q('mcq', 1, 'neg.not_position', { prompt: { en: 'I ___ swim.', bn: '"আমি সাঁতার কাটতে পারি না।"' }, options: ['can not', 'cannot', 'not can'], answer: 1, whyWrong: ['সাধারণত একসঙ্গে লেখা হয়।', null, 'not আগে বসে না।'] }, 'cannot — এই নিয়ম।'),
        q('mcq', 2, 'neg.not_position', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I have been not sleeping well.', 'I have not been sleeping well.', 'I not have been sleeping well.'], answer: 1, whyWrong: ['প্রথম সাহায্যকারীর পরে।', null, 'not আগে বসে না।'] }, 'have + not + been — এই নিয়ম।'),
        q('mcq', 2, 'neg.not_position', { prompt: { en: 'The report will be ready by Monday.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['The report will be not ready by Monday.', 'The report will not be ready by Monday.', 'The report not will be ready by Monday.'], answer: 1, whyWrong: ['প্রথম সাহায্যকারী will।', null, 'not আগে বসে না।'] }, 'will + not + be — এই নিয়ম।'),
        q('mcq', 3, 'neg.not_position', { prompt: { en: 'The bridge will have been repaired by June.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['The bridge will not have been repaired by June.', 'The bridge will have not been repaired by June.', 'The bridge will have been not repaired by June.'], answer: 0, whyWrong: [null, 'প্রথম সাহায্যকারী will।', 'প্রথম সাহায্যকারী will।'] }, 'will + not + have been — এই নিয়ম।'),
        q('mcq', 3, 'neg.not_position', { prompt: { bn: '"won\'t"-এর পুরো রূপ কোনটি?' }, options: ['want not', 'will not', 'would not'], answer: 1, whyWrong: ['want আলাদা ক্রিয়া।', null, 'would not → wouldn\'t — এই নিয়ম।'] }, 'won\'t = will not — এই নিয়ম।'),
        q('fill', 1, 'neg.not_position', { prompt: { en: 'She is ___ a doctor.', bn: '"সে ডাক্তার নয়।"' }, accept: ['not'] }, 'is + not — এই নিয়ম।'),
        q('fill', 2, 'neg.not_position', { prompt: { en: 'She has ___ finished yet.', bn: '"মেয়েটা এখনো শেষ করেনি।"' }, accept: ['not'] }, 'has + not — এই নিয়ম।'),
        q('error', 2, 'neg.not_position', { prompt: TAP, segments: ['The new bus service', 'not will start', 'before April.'], wrong: 1, fix: 'will not start' }, 'will + not — এই নিয়ম।'),
        q('error', 3, 'neg.not_position', { prompt: TAP, segments: ['The workers', 'have been not paid', 'for three months.'], wrong: 1, fix: 'have not been paid' }, 'প্রথম সাহায্যকারী — have।'),
        q('correct', 2, 'neg.not_position', { prompt: { en: 'They not will agree to this plan.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['They will not agree to this plan.'] }, 'will + not — এই নিয়ম।'),
        q('order', 2, 'neg.not_position', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "ক\'দিন ধরে ভালো ঘুম হচ্ছে না।"' }, answer: ['I', 'have', 'not', 'been sleeping', 'well'] }, 'have + not + been + -ing — এই নিয়ম।'),
        q('translate', 3, 'neg.not_position', { prompt: { bn: 'তারা রাজি হবে না।' }, accept: ['They will not agree.', 'They would not agree.', 'They will not be agreeable.'] }, 'will + not — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Do / does / did not + V1', bn: 'সাহায্যকারী না থাকলে do / does / did not' },
      minutes: 12,
      concepts: ['neg.do_support'],
      learn: 'সাহায্যকারী না থাকলে (present indefinite আর past indefinite) not বসানোর জন্য **do / does / did** আনতে হয়: He plays → He **does not play**. They went → They **did not go**. মনে রাখো — **s আর অতীত do-তে চলে যায়, মূল ক্রিয়া V1 থাকে**: does not plays ✗, did not went ✗। have মূল ক্রিয়া হলেও (আমার নেই): I **do not have** a car।',
      why: '"He does not goes", "She did not came", "I not like" — এই তিনটে ভুল পরীক্ষায় আর লেখায় সবচেয়ে বেশি দেখা যায়। affirmative → negative রূপান্তরের প্রশ্নে প্রথমে দেখতে হয় বাক্যে সাহায্যকারী আছে কিনা — না থাকলে do-পরিবার। নিয়মটা জানা থাকলে এই প্রশ্নগুলো নিশ্চিত নম্বর।',
      concept: `বাংলায় "খেলে না", "গেল না" — ক্রিয়ার সঙ্গেই না।

ইংরেজিতে "plays", "went" — একা ক্রিয়ার পাশে not বসে না। সাহায্যকারী লাগে:
- He plays → He **does not play** (s গেল does-এ)
- They play → They **do not play**
- They went → They **did not go** (অতীত গেল did-এ)

একটা বাক্যে s বা অতীত **একবারই** বসে।`,
      explain: `**হ্যাঁ-বাচক → না-বাচক:**

| হ্যাঁ-বাচক | না-বাচক | কে নিল |
|---|---|---|
| I like tea. | I **do not like** tea. | do |
| He plays cricket. | He **does not play** cricket. | does (s) |
| They live here. | They **do not live** here. | do |
| She went to Digha. | She **did not go** to Digha. | did (অতীত) |
| We saw the film. | We **did not see** the film. | did |
| I have a car. | I **do not have** a car. | do (have মূল ক্রিয়া) |

**do-পরিবার কখন লাগে না:** বাক্যে আগে থেকেই সাহায্যকারী থাকলে (is, has, will, can) — তার পরেই not। "He does not is" বা "She did not can" — অসম্ভব রূপ।

**চেনা ভুল:**

| ✗ ভুল | ✓ ঠিক |
|---|---|
| He does not plays. | He does not **play**. |
| She did not came. | She did not **come**. |
| I not like tea. | I **do not** like tea. |
| He do not know me. | He **does** not know me. |
| They didn't went. | They didn't **go**. |

**have-এর দুই রূপ:** "I have not a car" — পুরোনো ব্রিটিশ ধাঁচ, এখন চলে না। লেখো **I do not have a car** বা **I have no car** / **I haven't got a car**। কিন্তু perfect-এ have সাহায্যকারী: I **have not** seen it।

**মনে রাখার উপায়:** do / does / did-কে "ব্যাগ" ভাবো — মূল ক্রিয়ার s আর অতীতের চিহ্ন খুলে ব্যাগে ঢুকিয়ে দাও; মূল ক্রিয়া খালি হাতে (V1) পরে দাঁড়ায়।

**অনুবাদের সময়:** "করে না / করেনি / করল না" — বাংলায় কাল চিনে নাও: করে না → do / does not; করল না, করেনি (অতীতে) → did not।

**পরীক্ষার ফাঁদ:** "করেনি" সবসময় did not নয় — "এখনো করেনি" হলে present perfect: **has not done yet**। সময়ের শব্দ দেখে বাছো।`,
      rules: [
        { formula: 'S + do / does / did + not + V1', note: 'সাহায্যকারী না থাকলে do-পরিবার; মূল ক্রিয়া V1।' },
        { formula: 'I do not have (not: I have not a car)', note: 'have মূল ক্রিয়া হলে do not have।' },
      ],
      examples: [
        ex('সে ক্রিকেট খেলে না।', 'He does not play cricket.', 'does + V1 — এই নিয়ম।'),
        ex('সে দিঘা যায়নি।', 'She did not go to Digha.', 'did + V1 — এই নিয়ম।'),
        ex('আমি চা পছন্দ করি না।', 'I do not like tea.', 'do + V1 — এই নিয়ম।'),
        ex('আমার গাড়ি নেই।', 'I do not have a car.', 'do not have — এই নিয়ম।'),
        ex('সে আমাকে চেনে না।', 'He does not know me.', 'does + know — এই নিয়ম।'),
        ex('আমরা সিনেমাটা দেখিনি।', 'We did not see the film.', 'did + see — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'সে দিঘা যায়নি।', en: 'She did not go to Digha.', note: 'did + V1 — এই নিয়ম।' },
        { bn: 'আমার গাড়ি নেই।', en: 'I do not have a car.', note: 'do not have — এই নিয়ম।' },
        { bn: 'সে আমাকে চেনে না।', en: 'He does not know me.' },
        { bn: 'আমরা সিনেমাটা দেখিনি।', en: 'We did not see the film.' },
      ],
      rightWrong: [
        { wrong: 'He does not plays cricket.', right: 'He does not play cricket.', why: 's does-এ গেছে।' },
        { wrong: 'She did not came.', right: 'She did not come.', why: 'অতীত did-এ গেছে।' },
        { wrong: 'I not like tea.', right: 'I do not like tea.', why: 'do লাগবে।' },
      ],
      mistakes: [
        { title: 's / অতীত দু\'বার', body: '**does not knows, did not went** — চিহ্ন দু\'জায়গায়। ঠিক: **does not know, did not go**।' },
        { title: 'He do not — এই নিয়ম।', body: 'একবচন কর্তা (he, she, it, Rina) — **does**: He **does** not know। do not — I, you, we, they আর বহুবচনে।' },
      ],
      realLife: 'আবেদনে অসুবিধা জানাতে: **"I did not receive the admit card. My name does not appear on the list. I do not have any other copy."**',
      revision: [
        'সাহায্যকারী নেই → do / does / did + not।',
        'মূল ক্রিয়া সবসময় V1।',
        'একবচনে does, অতীতে did।',
        'আমার নেই — I do not have।',
      ],
      items: [
        q('mcq', 1, 'neg.do_support', { prompt: { en: 'He plays cricket.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['He does not plays cricket.', 'He does not play cricket.', 'He not plays cricket.'], answer: 1, whyWrong: ['s দু\'বার।', null, 'does লাগবে।'] }, 'does + not + V1 — এই নিয়ম।'),
        q('mcq', 1, 'neg.do_support', { prompt: { en: 'She went to Digha.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['She did not went to Digha.', 'She did not go to Digha.', 'She not went to Digha.'], answer: 1, whyWrong: ['অতীত দু\'বার।', null, 'did লাগবে।'] }, 'did + not + V1 — এই নিয়ম।'),
        q('mcq', 2, 'neg.do_support', { prompt: { en: 'He ___ not know me.', bn: 'ঠিক শব্দ বাছো।' }, options: ['do', 'does', 'did not'], answer: 1, whyWrong: ['একবচন — does।', null, 'not দু\'বার হবে।'] }, 'একবচন — does।'),
        q('mcq', 2, 'neg.do_support', { prompt: { bn: '"আমার গাড়ি নেই।" — আজকের ইংরেজিতে কোনটি?' }, options: ['I have not a car.', 'I do not have a car.', 'I not have a car.'], answer: 1, whyWrong: ['পুরোনো ধাঁচ।', null, 'do লাগবে।'] }, 'do not have — এই নিয়ম।'),
        q('mcq', 3, 'neg.do_support', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['She does not want to go.', 'They did not saw the notice.', 'I do not remember his name.'], answer: 1, whyWrong: ['ঠিক আছে।', null, 'ঠিক আছে।'] }, 'did + V1 (see) — এই নিয়ম।'),
        q('mcq', 3, 'neg.do_support', { prompt: { bn: '"সে এখনো কাজটা করেনি।" — কোনটি?' }, options: ['He did not do the work yet.', 'He has not done the work yet.', 'He does not do the work yet.'], answer: 1, whyWrong: ['yet — present perfect ভালো।', null, 'অভ্যাস নয়।'] }, 'এখনো করেনি — has not done yet।'),
        q('fill', 1, 'neg.do_support', { prompt: { en: 'I ___ not like tea.', bn: '"আমি চা পছন্দ করি না।"' }, accept: ['do'] }, 'I — do — এই নিয়ম।'),
        q('fill', 2, 'neg.do_support', { prompt: { en: 'We did not ___ the film. (see)', bn: '"আমরা সিনেমাটা দেখিনি।"' }, accept: ['see', 'watch'] }, 'did + V1 — এই নিয়ম।'),
        q('error', 2, 'neg.do_support', { prompt: TAP, segments: ['The postman', 'does not comes', 'on Sundays.'], wrong: 1, fix: 'does not come' }, 'does + V1 — এই নিয়ম।'),
        q('error', 3, 'neg.do_support', { prompt: TAP, segments: ['My grandfather', 'do not believe', 'in ghosts.'], wrong: 1, fix: 'does not believe' }, 'একবচন — does।'),
        q('correct', 2, 'neg.do_support', { prompt: { en: 'I not know his address.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I do not know his address.'] }, 'do + not + V1 — এই নিয়ম।'),
        q('order', 2, 'neg.do_support', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "সে আমাকে চেনে না।"' }, answer: ['He', 'does', 'not', 'know', 'me'] }, 'does + not + V1 — এই নিয়ম।'),
        q('translate', 3, 'neg.do_support', { prompt: { bn: 'সে দিঘা যায়নি।' }, accept: ['She did not go to Digha.', 'He did not go to Digha.', 'She has not gone to Digha.', 'He has not gone to Digha.', 'She has not been to Digha.', 'He has not been to Digha.'] }, 'did + not + V1 — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'No, not, never, nothing, nobody', bn: 'No, not, never — না-বাচক শব্দ' },
      minutes: 12,
      concepts: ['neg.no_not_never'],
      learn: 'না-বাচক শুধু not দিয়ে হয় না। **no + বিশেষ্য** (I have **no** money); **not + a / any** (I do **not** have **any** money); **never** — কখনো না (He **never** lies); **nothing, nobody, nowhere** — কিছুই না, কেউ না, কোথাও না (**Nobody** came)। নিয়ম: **no বিশেষ্যের আগে**, **not ক্রিয়া / বিশেষণের সঙ্গে** — I have not money ✗, He is no honest ✗।',
      why: 'no আর not গুলিয়ে ফেলা বাংলাভাষীদের খুব চেনা ভুল, কারণ বাংলায় দুটোই "না / নেই"। পরীক্ষার error spotting-এ "I have not money", "There is not any … no" জাতীয় ভুল আসে, আর রূপান্তরে "Everybody came → Nobody … ?" জাতীয় প্রশ্নও থাকে। কোনটা কোথায় বসে জানলে লেখা স্বাভাবিক হয়।',
      concept: `বাংলা "নেই / না" — ইংরেজিতে পাঁচ রকম:
- "আমার টাকা **নেই**" → I have **no** money. / I do **not** have **any** money.
- "সে সৎ **নয়**" → He is **not** honest.
- "সে **কখনো** মিথ্যে বলে **না**" → He **never** lies.
- "**কেউ** আসেনি" → **Nobody** came.
- "আমি **কিছুই** জানি **না**" → I know **nothing**. / I do **not** know **anything**.

no — বিশেষ্যের আগে; not — ক্রিয়া বা বিশেষণের সঙ্গে।`,
      explain: `**no বনাম not:**

| no + বিশেষ্য | not + ক্রিয়া / a / any |
|---|---|
| I have **no** money. | I do **not** have **any** money. |
| There is **no** water. | There is **not any** water. |
| He is **no** fool. (মোটেই বোকা নয়) | He is **not** a fool. |
| **No** student was absent. | **Not** a single student was absent. |
| — | He is **not** honest. (বিশেষণ — no নয়) |

**never, nothing, nobody, nowhere, none:**

| বাংলা | ইংরেজি |
|---|---|
| সে কখনো মিথ্যে বলে না। | He **never** lies. |
| কেউ আসেনি। | **Nobody** came. / **No one** came. |
| আমি কিছুই জানি না। | I know **nothing**. |
| চাবিটা কোথাও নেই। | The key is **nowhere** to be found. |
| ছাত্রদের কেউই পাশ করেনি। | **None** of the students passed. |

**never-এর জায়গা:** always-এর মতো — মূল ক্রিয়ার আগে, be-এর পরে: He **never** comes late. / He **is never** late।

**nobody / nothing-এর পরে ক্রিয়া একবচন:** Nobody **knows** (know ✗)। Nothing **is** impossible।

**মনে রাখার উপায়:** no-র পরে সবসময় একটা বিশেষ্য (no money, no time, no one)। পরে বিশেষ্য না থাকলে no বসে না — not লাগে।

**অনুবাদের সময়:** "নেই" দেখলে দুটো পথ: **no + বিশেষ্য** (I have no time) অথবা **do not have any** (I do not have any time)। দুটোই ঠিক; দুটো মিশিয়ে ফেলো না।

**পরীক্ষার ফাঁদ:** "He is no honest" ✗ — honest বিশেষণ, তাই **not honest**। কিন্তু "He is no fool" ✓ — fool বিশেষ্য।`,
      rules: [
        { formula: 'no + noun · not + verb / adjective / a / any', note: 'no বিশেষ্যের আগে; not ক্রিয়া ও বিশেষণের সঙ্গে।' },
        { formula: 'never / nobody / nothing — no extra not', note: 'এগুলো নিজেই না-বাচক।' },
      ],
      examples: [
        ex('আমার হাতে সময় নেই।', 'I have no time.', 'no + বিশেষ্য।'),
        ex('সে সৎ নয়।', 'He is not honest.', 'not + বিশেষণ।'),
        ex('সে কখনো মিথ্যে বলে না।', 'He never lies.', 'never — এই নিয়ম।'),
        ex('কেউ আসেনি।', 'Nobody came.', 'nobody — এই নিয়ম।'),
        ex('আমি এ ব্যাপারে কিছুই জানি না।', 'I know nothing about it.', 'nothing — এই নিয়ম।'),
        ex('ছাত্রদের কেউই পাশ করেনি।', 'None of the students passed.', 'none of — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'আমার হাতে সময় নেই।', en: 'I have no time.', note: 'no + বিশেষ্য।' },
        { bn: 'কেউ আসেনি।', en: 'Nobody came.', note: 'nobody — আর not নয়।' },
        { bn: 'সে কখনো মিথ্যে বলে না।', en: 'He never lies.' },
        { bn: 'সে সৎ নয়।', en: 'He is not honest.' },
      ],
      rightWrong: [
        { wrong: 'I have not money.', right: 'I have no money.', why: 'বিশেষ্যের আগে no।' },
        { wrong: 'He is no honest.', right: 'He is not honest.', why: 'বিশেষণের সঙ্গে not।' },
        { wrong: 'Nobody know the answer.', right: 'Nobody knows the answer.', why: 'nobody — একবচন।' },
      ],
      mistakes: [
        { title: 'not + বিশেষ্য', body: '**There is not water, I have not time** ✗। ঠিক: **There is no water / There is not any water; I have no time**।' },
        { title: 'never-এর ভুল জায়গা', body: '**He comes never late** ✗ → **He never comes late**। be হলে: **He is never late**।' },
      ],
      realLife: 'বিজ্ঞপ্তিতে: **"No parking. No entry without a pass. Nobody is allowed inside after ten."**',
      revision: [
        'no + বিশেষ্য; not + ক্রিয়া / বিশেষণ।',
        'I have no money = I do not have any money — এই নিয়ম।',
        'never — মূল ক্রিয়ার আগে, be-এর পরে।',
        'nobody / nothing + একবচন ক্রিয়া।',
      ],
      items: [
        q('mcq', 1, 'neg.no_not_never', { prompt: { en: 'I have ___ money.', bn: '"আমার টাকা নেই।"' }, options: ['not', 'no', 'none'], answer: 1, whyWrong: ['বিশেষ্যের আগে no।', null, 'none বিশেষ্যের আগে বসে না।'] }, 'no + বিশেষ্য।'),
        q('mcq', 1, 'neg.no_not_never', { prompt: { en: 'He is ___ honest.', bn: '"সে সৎ নয়।"' }, options: ['no', 'not', 'never not'], answer: 1, whyWrong: ['বিশেষণের সঙ্গে not।', null, 'দ্বৈত না-বাচক।'] }, 'not + বিশেষণ।'),
        q('mcq', 2, 'neg.no_not_never', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['He comes never late.', 'He never comes late.', 'He never is late comes.'], answer: 1, whyWrong: ['never মূল ক্রিয়ার আগে।', null, 'অর্থহীন।'] }, 'never + মূল ক্রিয়া।'),
        q('mcq', 2, 'neg.no_not_never', { prompt: { en: 'Nobody ___ the answer.', bn: 'ঠিক রূপ বাছো।' }, options: ['know', 'knows', 'are knowing'], answer: 1, whyWrong: ['nobody — একবচন।', null, 'know stative, বহুবচনও ভুল।'] }, 'nobody + একবচন।'),
        q('mcq', 3, 'neg.no_not_never', { prompt: { bn: '"I do not have any time."-এর সমান অর্থের কোনটি?' }, options: ['I have not time.', 'I have no time.', 'I have none time.'], answer: 1, whyWrong: ['not + বিশেষ্য ভুল।', null, 'none বিশেষ্যের আগে নয়।'] }, 'not any = no — এই নিয়ম।'),
        q('mcq', 3, 'neg.no_not_never', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['He is no fool.', 'There is not water in the tank.', 'None of the lights is working.'], answer: 1, whyWrong: ['fool বিশেষ্য — ঠিক।', null, 'ঠিক আছে।'] }, 'no water / not any water — এই নিয়ম।'),
        q('fill', 1, 'neg.no_not_never', { prompt: { en: '___ came to the meeting.', bn: '"সভায় কেউ আসেনি।"' }, accept: ['Nobody', 'No one', 'No-one'] }, 'nobody — এই নিয়ম।'),
        q('fill', 2, 'neg.no_not_never', { prompt: { en: '___ of the students passed.', bn: '"ছাত্রদের কেউই পাশ করেনি।"' }, accept: ['None'] }, 'none of — এই নিয়ম।'),
        q('error', 2, 'neg.no_not_never', { prompt: TAP, segments: ['Sorry, I have', 'not change', 'for a hundred-rupee note.'], wrong: 1, fix: 'no change' }, 'no + বিশেষ্য।'),
        q('error', 3, 'neg.no_not_never', { prompt: TAP, segments: ['Our headmaster', 'is never absent', 'and comes never late.'], wrong: 2, fix: 'and never comes late' }, 'never + মূল ক্রিয়া।'),
        q('correct', 2, 'neg.no_not_never', { prompt: { en: 'There is not water in the tank.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['There is no water in the tank.', 'There is not any water in the tank.'] }, 'no + বিশেষ্য।'),
        q('order', 2, 'neg.no_not_never', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "সে কখনো মিথ্যে বলে না।"' }, answer: ['He', 'never', 'tells', 'lies'] }, 'never + মূল ক্রিয়া।'),
        q('translate', 3, 'neg.no_not_never', { prompt: { bn: 'আমার হাতে সময় নেই।' }, accept: ['I have no time.', 'I do not have any time.', 'I do not have time.', 'I have no time in hand.'] }, 'no + বিশেষ্য।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Double negatives', bn: 'দ্বৈত না-বাচক' },
      minutes: 12,
      concepts: ['neg.double'],
      learn: 'ইংরেজিতে **একটা বাক্যে একটাই না-বাচক** — দুটো বসলে ভুল (বা অর্থ উল্টে যায়)। I don\'t know **nothing** ✗ → I don\'t know **anything** / I know nothing। আর কিছু শব্দ দেখতে না-বাচক না হলেও অর্থে না-বাচক: **hardly, scarcely, barely, seldom, rarely** (প্রায় না), **unless** (যদি না), **lest** (পাছে)। এদের সঙ্গে আর not বসে না: I can **hardly** see ✓ (can\'t hardly ✗); **Unless** you work hard ✓ (unless you do not ✗)।',
      why: 'WBCS, SSC, ব্যাংক — প্রায় সব পরীক্ষায় "unless … not", "hardly … not", "lest … not", "no sooner … than" জাতীয় error spotting প্রশ্ন আসে, কারণ বাংলায় "যদি না … না" বা "প্রায় … না" স্বাভাবিক শোনায়। কোন শব্দগুলো নিজেই না-বাচক, সেই তালিকাটা মুখস্থ থাকলে এই প্রশ্নগুলো দ্রুত ধরা যায়।',
      concept: `বাংলায় দুই না একসঙ্গে স্বাভাবিক: "**কেউ** কিছু বলে**নি**", "পড়াশোনা **না** করলে পাশ করবে **না**"।

ইংরেজিতে একটা না-বাচক যথেষ্ট:
- Nobody said **anything**. (Nobody said nothing ✗)
- **Unless** you study, you will not pass. (Unless you do not study ✗)

না-বাচক শব্দ: not, no, never, nothing, nobody, none, neither, nor
আধা-না-বাচক: hardly, scarcely, barely, seldom, rarely
শর্তে না: unless (= if not), lest (= so that … not)`,
      explain: `**দুই না — ভুল আর ঠিক:**

| ✗ ভুল | ✓ ঠিক |
|---|---|
| I don't know nothing. | I don't know **anything**. / I know **nothing**. |
| Nobody didn't come. | Nobody came. |
| He never tells no lies. | He never tells **any** lies. |
| I can't hardly hear you. | I can **hardly** hear you. |
| He seldom does not come. | He **seldom** comes. |
| Unless you do not hurry, you will miss the bus. | **Unless** you hurry, you will miss the bus. |
| Walk carefully lest you should not fall. | Walk carefully **lest** you **should** fall. |
| I deny that I did not take it. | I **deny** that I took it. |

**not-এর পরে any-পরিবার:** না-বাচক বাক্যের পরের অংশে **any, anything, anybody, anywhere, ever** বসে — no-পরিবার নয়।

**unless = if not:** unless-এর ভেতরেই "না" আছে। "Unless you work hard" = "If you do not work hard"। দুটো মেশালে (unless … not) দ্বৈত না-বাচক।

**lest … should:** "পাছে … হয়" — lest-এর পরে **should + V1**, আর not নয়: Run fast **lest** you **should miss** the train।

**hardly / scarcely-র বাক্য:** Hardly **had** he arrived **when** it began to rain। (when, than নয় — L4-এ বিস্তারিত)

**neither … nor:** দুটোই না-বাচক, আলাদা not লাগে না: He is **neither** rich **nor** famous। (He is not neither ✗)

**মনে রাখার উপায়:** বাক্যে না-বাচক শব্দ গোনো — not, no, never, nothing, nobody, hardly, seldom, unless, lest। দুটো পেলে (আলাদা অংশে না হলে) একটা বাদ দাও বা any-রূপে বদলাও।

**অনুবাদের সময়:** বাংলার "যদি না … তবে … না" লিখতে **unless** দিয়ে শুরু করলে প্রথম অংশে আর not দিও না।

**পরীক্ষার ফাঁদ:** "Deny" আর "forbid" নিজেরাই না-বোধক — "He denied that he had **not** taken it" লিখলে অর্থ উল্টে যায়।`,
      rules: [
        { formula: 'one negative per clause: not … any (not … no)', note: 'একটা বাক্যাংশে একটাই না-বাচক।' },
        { formula: 'hardly / seldom / unless / lest — no extra not', note: 'এগুলো নিজেই না-বাচক।' },
      ],
      examples: [
        ex('আমি এ ব্যাপারে কিছুই জানি না।', 'I do not know anything about it.', 'not + anything — এই নিয়ম।'),
        ex('কেউ কিছু বলেনি।', 'Nobody said anything.', 'nobody + anything — এই নিয়ম।'),
        ex('আমি তোমার কথা প্রায় শুনতে পাচ্ছি না।', 'I can hardly hear you.', 'hardly — not নয়।'),
        ex('তাড়াতাড়ি না করলে বাস ফসকাবে।', 'Unless you hurry, you will miss the bus.', 'unless — not নয়।'),
        ex('সাবধানে হাঁটো, পাছে পড়ে যাও।', 'Walk carefully lest you should fall.', 'lest + should — এই নিয়ম।'),
        ex('সে ধনীও নয়, বিখ্যাতও নয়।', 'He is neither rich nor famous.', 'neither … nor — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'তাড়াতাড়ি না করলে বাস ফসকাবে।', en: 'Unless you hurry, you will miss the bus.', note: 'unless-এর ভেতর not নয়।' },
        { bn: 'কেউ কিছু বলেনি।', en: 'Nobody said anything.', note: 'nothing নয়, anything।' },
        { bn: 'আমি তোমার কথা প্রায় শুনতে পাচ্ছি না।', en: 'I can hardly hear you.' },
        { bn: 'সাবধানে হাঁটো, পাছে পড়ে যাও।', en: 'Walk carefully lest you should fall.' },
      ],
      rightWrong: [
        { wrong: 'I don\'t know nothing.', right: 'I don\'t know anything.', why: 'not-এর পরে any-রূপ।' },
        { wrong: 'Unless you do not hurry, you will miss the bus.', right: 'Unless you hurry, you will miss the bus.', why: 'unless = if not — এই নিয়ম।' },
        { wrong: 'I can\'t hardly hear you.', right: 'I can hardly hear you.', why: 'hardly নিজেই না-বাচক।' },
      ],
      mistakes: [
        { title: 'unless … not — এই নিয়ম।', body: 'বাংলার "না করলে" থেকে **Unless you do not study** ✗। unless-এর মধ্যেই "না" — **Unless you study, you will fail.** অথবা **If you do not study, you will fail.**' },
        { title: 'lest … not — এই নিয়ম।', body: '**Hurry lest you should not miss the train** ✗ — অর্থ উল্টে যায়। ঠিক: **Hurry lest you should miss the train.**' },
      ],
      realLife: 'সরকারি নির্দেশে: **"Unless the form is signed, it will not be accepted. Keep the receipt safely lest you should need it later."**',
      revision: [
        'একটা বাক্যাংশে একটা না-বাচক।',
        'not-এর পরে any, anything, ever।',
        'hardly, seldom, unless, lest — not নয়।',
        'lest + should + V1 — এই নিয়ম।',
      ],
      items: [
        q('mcq', 1, 'neg.double', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I don\'t know nothing about it.', 'I don\'t know anything about it.', 'I know not nothing about it.'], answer: 1, whyWrong: ['দুই না-বাচক।', null, 'দুই না-বাচক।'] }, 'not + anything — এই নিয়ম।'),
        q('mcq', 1, 'neg.double', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I can\'t hardly hear you.', 'I can hardly hear you.', 'I hardly can\'t hear you.'], answer: 1, whyWrong: ['hardly-র সঙ্গে not নয়।', null, 'দুই না-বাচক।'] }, 'hardly — নিজেই না-বাচক।'),
        q('mcq', 2, 'neg.double', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Unless you do not hurry, you will miss the bus.', 'Unless you hurry, you will miss the bus.', 'Unless you hurry, you will not miss the bus.'], answer: 1, whyWrong: ['unless = if not — এই নিয়ম।', null, 'অর্থ উল্টে গেছে।'] }, 'unless — not নয়।'),
        q('mcq', 2, 'neg.double', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['Nobody didn\'t come.', 'Nobody came.', 'Nobody not came.'], answer: 1, whyWrong: ['দুই না-বাচক।', null, 'দুই না-বাচক।'] }, 'nobody — একাই যথেষ্ট।'),
        q('mcq', 3, 'neg.double', { prompt: { en: 'Walk carefully lest you ___ fall.', bn: 'ঠিক শব্দ বাছো।' }, options: ['should not', 'should', 'will not'], answer: 1, whyWrong: ['lest-এর পরে not নয়।', null, 'lest-এর পরে should।'] }, 'lest + should + V1 — এই নিয়ম।'),
        q('mcq', 3, 'neg.double', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['He seldom visits his village.', 'He is neither rich nor famous.', 'He seldom does not visit his village.'], answer: 2, whyWrong: ['ঠিক আছে।', 'ঠিক আছে।', null] }, 'seldom — not নয়।'),
        q('fill', 1, 'neg.double', { prompt: { en: 'Nobody said ___.', bn: '"কেউ কিছু বলেনি।"' }, accept: ['anything'] }, 'nobody + anything — এই নিয়ম।'),
        q('fill', 2, 'neg.double', { prompt: { en: '___ you work hard, you will not pass.', bn: '"পরিশ্রম না করলে পাশ করবে না।"' }, accept: ['Unless'] }, 'unless = if not — এই নিয়ম।'),
        q('error', 2, 'neg.double', { prompt: TAP, segments: ['The old man', 'can\'t scarcely walk', 'without a stick.'], wrong: 1, fix: 'can scarcely walk' }, 'scarcely — not নয়।'),
        q('error', 3, 'neg.double', { prompt: TAP, segments: ['Unless the form', 'is not signed,', 'it will be rejected.'], wrong: 1, fix: 'is signed,' }, 'unless — not নয়।'),
        q('correct', 2, 'neg.double', { prompt: { en: 'He never tells no lies.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He never tells lies.', 'He never tells any lies.', 'He never tells a lie.'] }, 'never + any / কিছু নয়।'),
        q('order', 3, 'neg.double', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "সাবধানে হাঁটো, পাছে পড়ে যাও।"' }, answer: ['Walk carefully', 'lest', 'you', 'should fall'] }, 'lest + should + V1 — এই নিয়ম।'),
        q('translate', 3, 'neg.double', { prompt: { bn: 'তাড়াতাড়ি না করলে বাস ফসকাবে।' }, accept: ['Unless you hurry, you will miss the bus.', 'If you do not hurry, you will miss the bus.', 'You will miss the bus unless you hurry.', 'You will miss the bus if you do not hurry.'] }, 'unless — not নয়।'),
      ],
    }),
  ],
};
