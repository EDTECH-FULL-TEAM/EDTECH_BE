'use strict';

/**
 * L2-08 Past Perfect Tense. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: meaning (the earlier of two past actions, before a past time), had + V3 in all four sentence forms,
 * before / after / when / by the time / already, Bengali "করেছিলাম" and when NOT to use the past perfect.
 * Reported speech (said that he had …) → L4; third conditional (if I had known) → L4.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L2-08-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L2-08',
  level: 2,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'অতীতের দুটো কাজের মধ্যে যেটা আগে ঘটেছিল — "ডাক্তার আসার আগেই রোগী মারা গিয়েছিল" — ইংরেজিতে had + V3। চার রূপ, before / after / when / by the time-এর সঙ্গে ব্যবহার, আর বাংলা "করেছিলাম" দেখে past perfect কখন লিখব আর কখন নয়।',
    en: 'The earlier of two past actions: had + V3, with before, after, when and by the time, and when not to use it.',
  },
  prerequisites: ['L2-07'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'When to use the past perfect', bn: 'Past Perfect কখন ব্যবহার করব' },
      minutes: 12,
      concepts: ['tense.past_perfect'],
      learn: 'Past perfect (পুরাঘটিত অতীত) বলে **অতীতের দুটো কাজের মধ্যে যেটা আগে শেষ হয়েছিল**: When I reached the station, the train **had left** (আমি পৌঁছনোর আগেই ট্রেন ছেড়ে গিয়েছিল)। আগের কাজ — **had + V3**; পরের কাজ — **V2**। অতীতের কোনো নির্দিষ্ট সময়ের আগে শেষ হওয়া কাজেও: By 2015, he **had finished** his studies।',
      why: 'ঘটনার বিবরণে আগে-পরে ঠিক না থাকলে মানে উল্টে যায়: "When I reached, the train left" (আমি পৌঁছতেই ছাড়ল) আর "When I reached, the train had left" (আগেই ছেড়ে গিয়েছিল) — দুটো আলাদা ঘটনা। পরীক্ষায় "had + V3 কোথায় বসবে" — before / after-এর প্রশ্নে এটাই আসে। আবার বাংলা "করেছিলাম" দেখে সব জায়গায় had বসানোও বড় ভুল।',
      concept: `বাংলায় দুটো অতীত কাজ: "আমি স্টেশনে **পৌঁছনোর আগেই** ট্রেন **ছেড়ে গিয়েছিল**।"

কোনটা আগে? ট্রেন ছাড়া। কোনটা পরে? আমার পৌঁছনো।
- আগের কাজ → **had + V3**: the train **had left**
- পরের কাজ → **V2**: I **reached**

When I **reached** the station, the train **had left**.

মনে রাখো: past perfect একা প্রায় বসে না — অতীতের আরেকটা কাজ বা সময়ের সঙ্গে তুলনা থাকে।`,
      explain: `**দুটো ব্যবহার:**

| ব্যবহার | উদাহরণ |
|---|---|
| দুটো অতীত কাজের আগেরটা | When I **reached** the station, the train **had left**. |
| অতীতের নির্দিষ্ট সময়ের আগে শেষ | By 2015, he **had finished** his studies. |

**সময়রেখা:**

had left (আগে) ——→ reached (পরে) ——→ এখন

**মানে কীভাবে বদলায়:**
- When I reached, the train **left**. — আমি পৌঁছতেই ছাড়ল (পরপর, প্রায় একসঙ্গে)।
- When I reached, the train **had left**. — আমি পৌঁছনোর আগেই ছেড়ে গিয়েছিল।
- When I reached, the train **was leaving**. — আমি পৌঁছনোর সময় ছাড়ছিল (চলমান)।

**কারণ বোঝাতে:** He was sad because he **had failed** the exam. (দুঃখী ছিল — কারণ আগে ফেল করেছিল)

**অভিজ্ঞতা — অতীতের আগে:** I **had never seen** the sea before I went to Puri. (পুরী যাওয়ার আগে কখনো সমুদ্র দেখিনি)

**কখন লাগে না:** দুটো কাজ পরপর, ক্রম অনুযায়ী বললে দুটোই V2 চলে: He **got** up, **washed** and **left**. — আগে-পরে ক্রমেই পরিষ্কার, had লাগে না।

**কৌশল:** অতীতের দুটো কাজ খুঁজে বের করো। আগেরটা যদি "পরেরটার সময় শেষ হয়ে গিয়েছিল" বোঝায়, তাতে had + V3; পরেরটায় V2।

**অনুবাদের সময়:** "ডাক্তার আসার আগেই রোগী মারা গিয়েছিল" — The patient had died before the doctor came; "সে ফেল করেছিল বলে দুঃখী ছিল" — He was sad because he had failed।

**পরীক্ষার ফাঁদ:** দুটো কাজেই had বসিয়ে দেওয়া — The patient had died before the doctor had come ✗। শুধু আগের কাজে had, পরের কাজে V2।`,
      rules: [
        { formula: 'earlier past action → had + V3 · later past action → V2', note: 'আগের কাজে had + V3, পরের কাজে V2।' },
        { formula: 'By + past time, … had + V3', note: 'অতীতের নির্দিষ্ট সময়ের আগে শেষ — had + V3।' },
      ],
      examples: [
        ex('আমি স্টেশনে পৌঁছনোর আগেই ট্রেন ছেড়ে গিয়েছিল।', 'When I reached the station, the train had left.', 'আগের কাজ — had left।'),
        ex('২০১৫-র মধ্যে সে পড়া শেষ করে ফেলেছিল।', 'By 2015, he had finished his studies.', 'by + অতীত সময়।'),
        ex('সে ফেল করেছিল বলে দুঃখী ছিল।', 'He was sad because he had failed the exam.', 'কারণ — আগে ঘটেছিল।'),
        ex('পুরী যাওয়ার আগে আমি কখনো সমুদ্র দেখিনি।', 'I had never seen the sea before I went to Puri.', 'অতীতের আগে অভিজ্ঞতা।'),
        ex('ডাক্তার আসার আগেই রোগী মারা গিয়েছিল।', 'The patient had died before the doctor came.', 'আগের কাজ — had died।'),
        ex('সে উঠল, মুখ ধুল আর বেরিয়ে গেল।', 'He got up, washed and left.', 'ক্রম অনুযায়ী — had লাগে না।'),
      ],
      translate: [
        { bn: 'পুলিশ আসার আগেই চোর পালিয়ে গিয়েছিল।', en: 'The thief had run away before the police came.', note: 'আগের কাজ — had + V3।' },
        { bn: 'আমি পৌঁছনোর আগেই সিনেমা শুরু হয়ে গিয়েছিল।', en: 'The film had started before I arrived.', note: 'আগের কাজ — had started।' },
        { bn: 'সে চাবি হারিয়ে ফেলেছিল, তাই ঢুকতে পারল না।', en: 'He could not get in because he had lost his key.' },
        { bn: 'দিল্লি যাওয়ার আগে আমি কখনো মেট্রোয় চড়িনি।', en: 'I had never travelled by metro before I went to Delhi.' },
      ],
      rightWrong: [
        { wrong: 'When I reached the station, the train already left.', right: 'When I reached the station, the train had already left.', why: 'আগের কাজ — had + V3।' },
        { wrong: 'The patient had died before the doctor had come.', right: 'The patient had died before the doctor came.', why: 'পরের কাজে V2।' },
        { wrong: 'He was sad because he has failed.', right: 'He was sad because he had failed.', why: 'অতীতের গল্পে has নয় — had।' },
      ],
      mistakes: [
        { title: 'দুটো কাজেই had', body: '**After he had finished, he had gone home** — দুটোতেই had দিলে কোনটা আগে বোঝা যায় না। **After he had finished, he went home.**' },
        { title: 'অতীতের গল্পে has / have', body: '**She told me that she has seen the film** — অতীতের গল্পে আগের কাজ: **she had seen the film**।' },
      ],
      realLife: 'থানায়: **"When I came back, someone had broken the lock."** অফিসে: **"By the time the manager arrived, we had finished the work."** স্মৃতিচারণে: **"I had never seen snow before I visited Sikkim."**',
      revision: [
        'দুটো অতীত কাজের আগেরটা — had + V3।',
        'পরেরটা — V2।',
        'by + অতীত সময় — had + V3।',
        'পরপর ক্রমে বললে had লাগে না।',
      ],
      items: [
        q('mcq', 1, 'tense.past_perfect', { prompt: { en: 'When I reached the station, the train ___.', bn: '"আমি পৌঁছনোর আগেই ট্রেন ছেড়ে গিয়েছিল।"' }, options: ['left', 'had left', 'has left'], answer: 1, whyWrong: ['left মানে পৌঁছতেই ছাড়ল।', null, 'অতীতের গল্পে has নয়।'] }, 'আমার পৌঁছনোর (reached) আগেই ট্রেন ছেড়েছিল; অতীতের দুটো ঘটনার আগেরটায় **had left**। যেমন: When she came, we had eaten.'),
        q('mcq', 1, 'tense.past_perfect', { prompt: { bn: 'Past perfect-এর গঠন কোনটি?' }, options: ['have + V3', 'had + V3', 'had + V2'], answer: 1, whyWrong: ['এটা present perfect।', null, 'had-এর পরে V3।'] }, 'Past perfect মানে অতীতেরও আগে শেষ হওয়া কাজ, গঠন **had + V3** (ক্রিয়ার তৃতীয় রূপ)। যেমন: He had gone.'),
        q('mcq', 2, 'tense.past_perfect', { prompt: { en: 'He was sad because he ___ the exam.', bn: '"সে ফেল করেছিল বলে দুঃখী ছিল।"' }, options: ['has failed', 'had failed', 'fails'], answer: 1, whyWrong: ['অতীতের গল্পে has নয়।', null, 'অতীতের কথা।'] }, 'আগে ফেল করেছিল, তার ফলে পরে দুঃখী ছিল (was), তাই আগের কাজে **had failed**। যেমন: He was happy because he had won.'),
        q('mcq', 2, 'tense.past_perfect', { prompt: { en: 'By 2015, she ___ her studies.', bn: '"২০১৫-র মধ্যে সে পড়া শেষ করে ফেলেছিল।"' }, options: ['finished', 'had finished', 'has finished'], answer: 1, whyWrong: ['by + অতীত সময় — had ভালো।', null, 'অতীতের সময় — has নয়।'] }, 'By 2015 মানে অতীতের ওই সময়ের মধ্যেই শেষ, তাই **had finished**। যেমন: By 2020, he had built a house.'),
        q('mcq', 3, 'tense.past_perfect', { prompt: { bn: '"আমি পৌঁছতেই ট্রেন ছাড়ল।" (প্রায় একসঙ্গে) — কোনটি ঠিক?' }, options: ['When I reached, the train had left.', 'When I reached, the train left.', 'When I had reached, the train had left.'], answer: 1, whyWrong: ['এটা মানে আগেই ছেড়ে গিয়েছিল।', null, 'দুটোতেই had নয়।'] }, 'পৌঁছনো আর ট্রেন ছাড়া প্রায় একসঙ্গে, কোনোটা অনেক আগে নয়, তাই দুটোতেই সরল অতীত। যেমন: When the bell rang, we stood up.'),
        q('mcq', 3, 'tense.past_perfect', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['The patient had died before the doctor had come.', 'The patient had died before the doctor came.', 'The patient died before the doctor had come.'], answer: 1, whyWrong: ['পরের কাজে had নয়।', null, 'had বসেছে পরের কাজে — উল্টো।'] }, 'রোগী আগে মারা গেছে, ডাক্তার পরে এসেছে; আগের কাজে **had died**, পরেরটায় came। যেমন: The show had begun before we entered.'),
        q('fill', 1, 'tense.past_perfect', { prompt: { en: 'The thief ___ run away before the police came.', bn: '"পুলিশ আসার আগেই চোর পালিয়ে গিয়েছিল।"' }, accept: ['had'] }, 'পুলিশ আসার (came) আগেই পালানো শেষ, তাই আগের কাজে **had** + V3। যেমন: The bus had left before I arrived.'),
        q('fill', 2, 'tense.past_perfect', { prompt: { en: 'I had never ___ the sea before I went to Puri. (see)', bn: '"পুরী যাওয়ার আগে আমি কখনো সমুদ্র দেখিনি।"' }, accept: ['seen'] }, 'had-এর পরে ক্রিয়ার তৃতীয় রূপ বসে, see-এর তৃতীয় রূপ **seen**, saw নয়। যেমন: I had never eaten sushi before that day.'),
        q('error', 2, 'tense.past_perfect', { prompt: TAP, segments: ['She was upset', 'because she has lost', 'her purse.'], wrong: 1, fix: 'because she had lost' }, 'She was upset অতীতের কথা, পার্স হারানো তারও আগে, তাই has নয়, **had** lost। যেমন: He was sad because he had missed the bus.'),
        q('error', 3, 'tense.past_perfect', { prompt: TAP, segments: ['The film', 'had started before', 'we had arrived.'], wrong: 2, fix: 'we arrived' }, 'সিনেমা আগে শুরু হয়েছিল (had started), আমরা পরে পৌঁছলাম, তাই পরের কাজে শুধু **we arrived**। যেমন: He had left before I called.'),
        q('correct', 2, 'tense.past_perfect', { prompt: { en: 'When I reached the station, the train already left.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['When I reached the station, the train had already left.', 'The train had already left when I reached the station.'] }, 'আমি পৌঁছনোর আগেই ট্রেন চলে গিয়েছিল, তাই left নয়, **had already left**। যেমন: When we came, the shop had already closed.'),
        q('translate', 2, 'tense.past_perfect', { prompt: { bn: 'পুলিশ আসার আগেই চোর পালিয়ে গিয়েছিল।' }, accept: ['The thief had run away before the police came.', 'The thief had fled before the police came.', 'The thief had escaped before the police came.', 'The thief had run away before the police arrived.', 'The thief had escaped before the police arrived.', 'The thief had fled before the police arrived.'] }, 'চোর পালাল আগে, পুলিশ এল পরে; আগের কাজে **had** run away। যেমন: The rain had stopped before we started.'),
        q('translate', 3, 'tense.past_perfect', { prompt: { bn: 'দিল্লি যাওয়ার আগে আমি কখনো মেট্রোয় চড়িনি।' }, accept: ['I had never travelled by metro before I went to Delhi.', 'I had never traveled by metro before I went to Delhi.', 'I had never taken the metro before I went to Delhi.', 'I had never ridden the metro before I went to Delhi.'] }, 'দিল্লি যাওয়ার আগের সময়টুকুর অভিজ্ঞতা, তাই **had never** + V3, আর যাওয়াটা went। যেমন: I had never seen snow before I visited Sikkim.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Form: had + V3 in all four sentence types', bn: 'গঠন: had + V3 — হ্যাঁ, না, প্রশ্ন, WH' },
      minutes: 10,
      concepts: ['tense.past_perfect'],
      learn: 'গঠন: **কর্তা + had + V3** — সব কর্তার সঙ্গে একই **had** (I had, he had, they had)। না-বাচক: **had not (hadn\'t) + V3**। প্রশ্ন: **Had + কর্তা + V3?** WH: **WH + had + কর্তা + V3?** সংক্ষেপ: I had → **I\'d**, he had → **he\'d** (সাবধান — I\'d মানে I would-ও হতে পারে, পরের শব্দ V3 হলে had)।',
      why: 'past perfect-এর গঠন সবচেয়ে সহজ — কর্তা যাই হোক, had একই থাকে। তবু "had went", "had wrote", "Did you had finished?" জাতীয় ভুল হয়, কারণ V3 মুখস্থ থাকে না আর প্রশ্নে did মিশে যায়। ছোট্ট এই অংশে গঠনটা পাকা করে নেওয়া হবে।',
      concept: `বাংলায় "-েছিলাম / -েছিল / -েছিলেন" — কর্তা অনুযায়ী শেষাংশ বদলায়।

ইংরেজিতে had সবার জন্য এক:
- আমি করেছিলাম → I **had done**
- সে করেছিল → She **had done**
- তারা করেছিল → They **had done**

শুধু মনে রাখতে হবে — had-এর পরে **V3**, কখনো V2 নয়।`,
      explain: `**চার রূপ (ক্রিয়া: finish):**

| ধরন | গঠন | উদাহরণ |
|---|---|---|
| হ্যাঁ-বাচক | কর্তা + had + V3 | They **had finished** the work. |
| না-বাচক | কর্তা + had + **not** + V3 | They **had not finished** the work. |
| প্রশ্ন | **Had** + কর্তা + V3? | **Had** they **finished** the work? |
| WH প্রশ্ন | WH + had + কর্তা + V3? | **Why had** they **finished** so early? |

**ছোট উত্তর:** Had you met him before? — **Yes, I had.** / **No, I hadn't.**

**did নয়:** ✗ **Did** you **had** finished? → ✓ **Had** you **finished**?

**had had:** have-এর past perfect — I **had had** my lunch before he came. (আমি আগেই খেয়ে নিয়েছিলাম) — দুটো had পাশাপাশি ঠিক।

**I'd — had না would?**
- I'd **gone** → I had gone (পরে V3)
- I'd **go** → I would go (পরে V1)

**not … until / not … before:** I **had not seen** a computer **until** I joined college. (কলেজে ঢোকার আগে কম্পিউটার দেখিনি)

**কৌশল:** had-এর পরে শুধু V3 — অনিয়মিত ক্রিয়ার V3 (gone, seen, written, eaten, taken) ঠিক মনে রাখো। প্রশ্নে had কর্তার আগে, did কখনো নয়।

**অনুবাদের সময়:** "তুমি কি আগে ওর সঙ্গে দেখা করেছিলে?" — Had you met him before?; "সে আগে কখনো কলকাতায় আসেনি" — He had never come to Kolkata before; "আমি তখনো খাইনি" — I had not eaten by then।

**মনে রাখার উপায়:** had কখনো বদলায় না, তাই এখানে কর্তার সঙ্গে মেলানোর ঝামেলা নেই — শুধু V3 ঠিক রাখলেই যথেষ্ট।

**পরীক্ষার ফাঁদ:** had-এর পরে V2 — The guests had went home ✗ → had gone। error spotting-এ had দেখলেই পরের শব্দটা V3 কিনা মিলিয়ে নাও।`,
      rules: [
        { formula: 'subject + had + V3 (same for all subjects)', note: 'সব কর্তার সঙ্গে had, তারপর V3।' },
        { formula: 'Had + subject + V3? · had not + V3', note: 'প্রশ্নে had কর্তার আগে; না-বাচকে had not।' },
      ],
      examples: [
        ex('তারা কাজটা শেষ করে ফেলেছিল।', 'They had finished the work.', 'had + V3 — এই নিয়ম।'),
        ex('তারা কাজটা শেষ করেনি তখনো।', 'They had not finished the work by then.', 'had not + V3 — এই নিয়ম।'),
        ex('তুমি কি আগে ওর সঙ্গে দেখা করেছিলে?', 'Had you met him before?', 'Had + কর্তা + V3।'),
        ex('তারা এত তাড়াতাড়ি কেন শেষ করেছিল?', 'Why had they finished so early?', 'WH + had + কর্তা + V3।'),
        ex('সে আসার আগেই আমি খেয়ে নিয়েছিলাম।', 'I had had my lunch before he came.', 'had had — ঠিক।'),
        ex('কলেজে ঢোকার আগে আমি কম্পিউটার দেখিনি।', 'I had not seen a computer until I joined college.', 'not … until — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'তুমি কি আগে ওর সঙ্গে দেখা করেছিলে?', en: 'Had you met him before?', note: 'Had + কর্তা + V3।' },
        { bn: 'সে আগে কখনো কলকাতায় আসেনি।', en: 'He had never come to Kolkata before.', note: 'had never + V3 — এই নিয়ম।' },
        { bn: 'অতিথিরা বাড়ি চলে গিয়েছিল।', en: 'The guests had gone home.' },
        { bn: 'সে চিঠিটা লিখে ফেলেছিল।', en: 'She had written the letter.' },
      ],
      rightWrong: [
        { wrong: 'The guests had went home.', right: 'The guests had gone home.', why: 'had-এর পরে V3।' },
        { wrong: 'Did you had finished the work?', right: 'Had you finished the work?', why: 'প্রশ্নে had — did নয়।' },
        { wrong: 'She had wrote the letter.', right: 'She had written the letter.', why: 'write — written — এই নিয়ম।' },
      ],
      mistakes: [
        { title: 'had-এর পরে V2', body: '**had went, had saw, had took, had ate** — ভুল। V3: **had gone, had seen, had taken, had eaten**।' },
        { title: 'প্রশ্নে did মেশানো', body: '**Did he had left? Did you had seen?** — ভুল। **Had he left? Had you seen?**' },
      ],
      realLife: 'অফিসে: **"Had you informed the manager before you left?" — "Yes, I had."** ঘটনা বর্ণনায়: **"The guests had already gone home when the power came back."**',
      revision: [
        'কর্তা + had + V3 — সবার জন্য had।',
        'না-বাচক: had not + V3।',
        'প্রশ্ন: Had + কর্তা + V3? — did নয়।',
        'I\'d + V3 = I had; I\'d + V1 = I would — এই নিয়ম।',
      ],
      items: [
        q('mcq', 1, 'tense.past_perfect', { prompt: { en: 'The guests had ___ home.', bn: 'ঠিক রূপ বাছো (go)।' }, options: ['went', 'gone', 'go'], answer: 1, whyWrong: ['had-এর পরে V3।', null, 'had-এর পরে V3।'] }, 'had-এর পরে ক্রিয়ার তৃতীয় রূপ বসে: go → went → **gone**। যেমন: The boys had eaten.'),
        q('mcq', 1, 'tense.past_perfect', { prompt: { en: 'They ___ finished the work.', bn: 'ঠিক সাহায্যকারী বাছো (পুরাঘটিত অতীত)।' }, options: ['had', 'has', 'did'], answer: 0, whyWrong: [null, 'has — বর্তমান।', 'did + V3 হয় না।'] }, 'পুরাঘটিত অতীত মানে had + V3; কর্তা They হোক বা He, সবার সঙ্গে **had**। যেমন: She had left early.'),
        q('mcq', 2, 'tense.past_perfect', { prompt: { bn: '"তুমি কি আগে ওর সঙ্গে দেখা করেছিলে?" — কোনটি ঠিক?' }, options: ['Did you had met him before?', 'Had you met him before?', 'Had you meet him before?'], answer: 1, whyWrong: ['did মেশানো যায় না।', null, 'had-এর পরে V3।'] }, 'আগে দেখা করেছিলে কি, প্রশ্নে **Had** কর্তার আগে, তারপর V3 met। যেমন: Had you seen this film before?'),
        q('mcq', 2, 'tense.past_perfect', { prompt: { en: 'She had finished the work.', bn: 'না-বাচক রূপ কোনটি?' }, options: ['She did not had finished the work.', 'She had not finished the work.', 'She not had finished the work.'], answer: 1, whyWrong: ['did নয়।', null, 'not বসে had-এর পরে।'] }, 'had আছে এমন বাক্যে না বলতে had-এর পরেই **not** বসে, did লাগে না। যেমন: They had not reached home.'),
        q('mcq', 3, 'tense.past_perfect', { prompt: { en: 'I\'d gone home before the rain started.', bn: 'এখানে I\'d মানে কী?' }, options: ['I would', 'I had', 'I did'], answer: 1, whyWrong: ['পরে V3 (gone) — had।', null, 'did-এর সংক্ষেপ এমন হয় না।'] }, '\'d-এর পরে gone (V3) আছে, তাই এটা **had**; would হলে পরে go (V1) থাকত। যেমন: I\'d eaten = I had eaten.'),
        q('mcq', 3, 'tense.past_perfect', { prompt: { en: 'Had you seen the film before?', bn: 'ঠিক ছোট উত্তর কোনটি?' }, options: ['No, I didn\'t.', 'No, I hadn\'t.', 'No, I haven\'t seen.'], answer: 1, whyWrong: ['প্রশ্নে had — উত্তরেও had।', null, 'ছোট উত্তরে V3 থাকে না।'] }, 'প্রশ্ন শুরু Had দিয়ে, তাই ছোট উত্তরও had দিয়ে: **No, I hadn\'t.** যেমন: Had he left? Yes, he had.'),
        q('fill', 1, 'tense.past_perfect', { prompt: { en: 'She had ___ the letter. (write)', bn: '"সে চিঠিটা লিখে ফেলেছিল।"' }, accept: ['written'] }, 'had-এর পরে write-এর তৃতীয় রূপ **written**, wrote নয়। যেমন: He had spoken to me.'),
        q('fill', 2, 'tense.past_perfect', { prompt: { en: '___ they finished the work before you came?', bn: '"তুমি আসার আগে কি তারা কাজটা শেষ করেছিল?"' }, accept: ['Had'] }, 'before you came মানে আগের কাজ নিয়ে প্রশ্ন; finished (V3) আছে, তাই শুরুতে **Had**। যেমন: Had he left before you arrived?'),
        q('order', 2, 'tense.past_perfect', { prompt: { bn: 'সাজাও: "সে আগে কখনো কলকাতায় আসেনি।"' }, answer: ['He', 'had', 'never', 'come', 'to', 'Kolkata', 'before.'] }, 'কখনো আসেনি: He **had never** come, never বসে had আর V3-এর মাঝে; come-এর তৃতীয় রূপও come। যেমন: She had never driven before.'),
        q('error', 2, 'tense.past_perfect', { prompt: TAP, segments: ['By evening,', 'the workers had took', 'all the bricks away.'], wrong: 1, fix: 'the workers had taken' }, 'had-এর পরে তৃতীয় রূপ লাগে, took নয়, **taken**। যেমন: Someone had broken the window.'),
        q('error', 3, 'tense.past_perfect', { prompt: TAP, segments: ['Did the guests', 'had left', 'before you reached?'], wrong: 0, fix: 'Had the guests' }, 'সামনে had left আছে, তাই প্রশ্ন Did দিয়ে নয়, **Had** the guests left ...? যেমন: Had the train gone before you came?'),
        q('translate', 2, 'tense.past_perfect', { prompt: { bn: 'অতিথিরা বাড়ি চলে গিয়েছিল।' }, accept: ['The guests had gone home.', 'The guests had left for home.', 'The guests had gone back home.'] }, 'চলে গিয়েছিল মানে অতীতের কোনো সময়ের আগেই যাওয়া শেষ, তাই **had gone**। যেমন: The students had gone to the library.'),
        q('translate', 3, 'tense.past_perfect', { prompt: { bn: 'তুমি কি আগে ওর সঙ্গে দেখা করেছিলে?' }, accept: ['Had you met him before?', 'Had you met her before?'] }, 'করেছিলে কি, আর আগে বলা আছে, তাই **Had** + you + met (V3)। যেমন: Had you visited Delhi before?'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Before, after, when, by the time', bn: 'Before, after, when, by the time-এর সঙ্গে' },
      minutes: 12,
      concepts: ['tense.past_perfect_connectors'],
      learn: 'দুটো অতীত কাজ জোড়ার শব্দ: **before** (আগে), **after** (পরে), **when** (যখন), **by the time** (যতক্ষণে), **as soon as** (যেই)। নিয়ম একটাই — **আগের কাজে had + V3, পরের কাজে V2**। before-এর পরে পরের কাজ (V2); after-এর পরে আগের কাজ (had + V3); by the time-এর পরে পরের কাজ (V2), বাকি অংশে had + V3।',
      why: 'পরীক্ষায় সবচেয়ে বেশি আসে "The train ___ (leave) before we reached" বা "After he ___ (finish), he went home" জাতীয় প্রশ্ন। কোন শব্দের পরে কোন কাজ বসে — সেটা জানলে had কোথায় বসবে তা এক নজরে বলা যায়। by the time বিশেষভাবে প্রিয় ফাঁদ।',
      concept: `বাংলায়:
- "আমি পৌঁছনোর **আগেই** ট্রেন ছেড়েছিল" — before + পরের কাজ
- "কাজ শেষ করার **পরে** সে বাড়ি গেল" — after + আগের কাজ
- "আমি পৌঁছতে পৌঁছতে / **যতক্ষণে** পৌঁছলাম, সবাই চলে গিয়েছিল" — by the time + পরের কাজ

ইংরেজিতে শব্দগুলো যেখানেই থাকুক, had + V3 সবসময় আগের কাজটায়।`,
      explain: `**শব্দ অনুযায়ী ছক:**

| শব্দ | ছক | উদাহরণ |
|---|---|---|
| before | **had + V3** before **V2** | The train **had left before** we **reached**. |
| after | **after had + V3**, V2 | **After** he **had finished** the work, he **went** home. |
| when | when **V2**, **had + V3** | **When** I **arrived**, the meeting **had started**. |
| by the time | by the time **V2**, **had + V3** | **By the time** the fire brigade **came**, the shop **had burnt** down. |
| as soon as | as soon as **had + V3** / V2, V2 | **As soon as** she **had left**, he **arrived**. |
| already | had + **already** + V3 | When we reached, the bus **had already left**. |

**before আর after-এ had কখনো কখনো বাদ যায়:** শব্দটা নিজেই আগে-পরে বুঝিয়ে দেয়, তাই কথ্য ইংরেজিতে দুটোই V2 চলে: The train **left before** we **reached**. After he **finished**, he **went** home. কিন্তু পরীক্ষায় past perfect চাইলে আগের কাজে had দাও।

**by the time-এ had বাধ্যতামূলক:** ✗ By the time we reached, the film started → ✓ the film **had started**।

**কোনটা আগে?** before-এর **পরে** যে কাজ, সেটা পরের; after-এর **পরে** যে কাজ, সেটা আগের। এই ভুলটাই সবচেয়ে বেশি হয়।

**কৌশল:** তিন ধাপ — (১) দুটো কাজ চিহ্নিত করো; (২) কোনটা আগে ঘটেছে ঠিক করো (before / after / by the time দেখে); (৩) আগেরটায় had + V3, পরেরটায় V2।

**অনুবাদের সময়:** "দমকল আসার আগেই দোকানটা পুড়ে ছাই হয়ে গিয়েছিল" — By the time the fire brigade came, the shop had burnt down; "খাওয়ার পরে সে ঘুমিয়ে পড়ল" — After he had eaten, he fell asleep।

**পরীক্ষার ফাঁদ:** after-এর পরের অংশে had বসাতে গিয়ে অনেকে মূল অংশেও had বসায় — After he had finished, he had gone ✗। মূল অংশ পরের কাজ, তাই V2।`,
      rules: [
        { formula: 'had + V3 before V2 · After had + V3, V2', note: 'before-এর পরে পরের কাজ; after-এর পরে আগের কাজ।' },
        { formula: 'By the time + V2, had + V3', note: 'by the time-এর পরে পরের কাজ, মূল অংশে had + V3।' },
      ],
      examples: [
        ex('আমরা পৌঁছনোর আগেই ট্রেন ছেড়ে গিয়েছিল।', 'The train had left before we reached.', 'had + V3 before V2 — এই নিয়ম।'),
        ex('কাজ শেষ করার পরে সে বাড়ি গেল।', 'After he had finished the work, he went home.', 'After had + V3, V2 — এই নিয়ম।'),
        ex('আমি যখন পৌঁছলাম, মিটিং শুরু হয়ে গিয়েছিল।', 'When I arrived, the meeting had started.', 'when V2, had + V3 — এই নিয়ম।'),
        ex('দমকল আসার আগেই দোকানটা পুড়ে গিয়েছিল।', 'By the time the fire brigade came, the shop had burnt down.', 'by the time V2, had + V3 — এই নিয়ম।'),
        ex('সে বেরিয়ে যেতেই ও এসে পৌঁছল।', 'As soon as she had left, he arrived.', 'as soon as — এই নিয়ম।'),
        ex('আমরা পৌঁছে দেখি বাস আগেই ছেড়ে গেছে।', 'When we reached, the bus had already left.', 'had already + V3 — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'খাওয়ার পরে সে ঘুমিয়ে পড়ল।', en: 'After he had eaten, he fell asleep.', note: 'after + আগের কাজ।' },
        { bn: 'আমি পৌঁছতে পৌঁছতে সবাই চলে গিয়েছিল।', en: 'By the time I reached, everyone had left.', note: 'by the time + পরের কাজ।' },
        { bn: 'ডাক্তার আসার আগেই রোগীর জ্ঞান ফিরে এসেছিল।', en: 'The patient had regained consciousness before the doctor came.' },
        { bn: 'আমি যখন অফিসে পৌঁছলাম, বস চলে গিয়েছিলেন।', en: 'When I reached the office, the boss had left.' },
      ],
      rightWrong: [
        { wrong: 'By the time we reached, the film started.', right: 'By the time we reached, the film had started.', why: 'by the time — মূল অংশে had + V3।' },
        { wrong: 'After he had finished, he had gone home.', right: 'After he had finished, he went home.', why: 'মূল অংশ পরের কাজ — V2।' },
        { wrong: 'The train left before we had reached.', right: 'The train had left before we reached.', why: 'before-এর পরে পরের কাজ — V2।' },
      ],
      mistakes: [
        { title: 'before-এর পরে had', body: '**The train left before we had reached** — উল্টো। before-এর পরের কাজটা পরে ঘটেছে: **The train had left before we reached.**' },
        { title: 'by the time-এ had বাদ', body: '**By the time the police came, the thief escaped** — ভুল। by the time মানে "ততক্ষণে আগেই হয়ে গিয়েছিল": **the thief had escaped**।' },
      ],
      realLife: 'খবরে: **"By the time the ambulance arrived, the injured man had died."** অফিসে: **"When I logged in, the server had already crashed."** গল্পে: **"After she had locked the door, she went to bed."**',
      revision: [
        'আগের কাজে had + V3, পরের কাজে V2।',
        'before-এর পরে পরের কাজ (V2)।',
        'after-এর পরে আগের কাজ (had + V3)।',
        'by the time + V2, মূল অংশে had + V3।',
      ],
      items: [
        q('mcq', 1, 'tense.past_perfect_connectors', { prompt: { en: 'The train ___ before we reached.', bn: 'ঠিক রূপ বাছো (leave)।' }, options: ['had left', 'has left', 'leaves'], answer: 0, whyWrong: [null, 'অতীতের গল্পে has নয়।', 'অতীতের কথা।'] }, 'আমরা পৌঁছনোর আগেই ট্রেন চলে গিয়েছিল, আগের কাজে **had left**। যেমন: The class had begun before he came.'),
        q('mcq', 1, 'tense.past_perfect_connectors', { prompt: { en: 'After he ___ the work, he went home.', bn: 'ঠিক রূপ বাছো (finish)।' }, options: ['had finished', 'has finished', 'finishes'], answer: 0, whyWrong: [null, 'অতীতের গল্পে has নয়।', 'অতীতের কথা।'] }, 'After বলছে কাজ শেষ করা আগে, বাড়ি যাওয়া (went) পরে, তাই আগেরটায় **had finished**। যেমন: After she had eaten, she slept.'),
        q('mcq', 2, 'tense.past_perfect_connectors', { prompt: { en: 'By the time the police came, the thief ___.', bn: 'ঠিক রূপ বাছো (escape)।' }, options: ['escaped', 'had escaped', 'was escaping'], answer: 1, whyWrong: ['by the time — had লাগবে।', null, 'আগেই পালিয়েছিল — continuous নয়।'] }, 'পুলিশ আসার আগেই চোর পালিয়ে গেছে; আগের ঘটনাটায় বসে **had escaped**। যেমন: By the time I came, the bus had left.'),
        q('mcq', 2, 'tense.past_perfect_connectors', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['The train left before we had reached.', 'The train had left before we reached.', 'The train had left before we had reached.'], answer: 1, whyWrong: ['উল্টো — before-এর পরে V2।', null, 'দুটোতে had নয়।'] }, 'ট্রেন ছাড়া আগে, তাই **had left**; before-এর পরের ঘটনাটা পরে ঘটেছে, তাই reached। যেমন: I had locked the door before I slept.'),
        q('mcq', 3, 'tense.past_perfect_connectors', { prompt: { en: 'When I arrived, the meeting ___.', bn: '"আমি পৌঁছনোর আগেই মিটিং শুরু হয়ে গিয়েছিল।"' }, options: ['started', 'had started', 'has started'], answer: 1, whyWrong: ['started মানে পৌঁছতেই শুরু।', null, 'অতীতের গল্পে has নয়।'] }, 'আমি পৌঁছনোর আগেই শুরু হয়েছিল, তাই **had started**; started বললে মনে হয় পৌঁছনোর পর শুরু। যেমন: When I woke up, he had gone.'),
        q('mcq', 3, 'tense.past_perfect_connectors', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['After he had finished, he had gone home.', 'After he had finished, he went home.', 'After he finished, he had gone home.'], answer: 1, whyWrong: ['মূল অংশে had নয়।', null, 'had বসেছে পরের কাজে — উল্টো।'] }, 'After-এর পরে আগের কাজ **had finished**, আর পরের কাজে সরল অতীত went। যেমন: After I had bathed, I ate.'),
        q('fill', 1, 'tense.past_perfect_connectors', { prompt: { en: 'The bus had already left ___ we reached the stop.', bn: '"আমরা পৌঁছনোর আগেই"' }, accept: ['before', 'when', 'by the time'] }, 'বাস আগে ছেড়েছে (had left), আমরা পরে পৌঁছেছি; পরের ঘটনার আগে **before** বসে। যেমন: He had slept before I returned.'),
        q('fill', 2, 'tense.past_perfect_connectors', { prompt: { en: 'By the time I reached, everyone had ___. (leave)', bn: '"আমি পৌঁছতে পৌঁছতে সবাই চলে গিয়েছিল।"' }, accept: ['left', 'gone'] }, 'By the time I reached মানে পৌঁছনোর মধ্যেই কাজ শেষ, তাই had-এর পরে V3 **left**। যেমন: By the time he came, we had eaten.'),
        q('error', 2, 'tense.past_perfect_connectors', { prompt: TAP, segments: ['By the time the doctor came,', 'the patient', 'died.'], wrong: 2, fix: 'had died' }, 'ডাক্তার আসার আগেই মৃত্যু হয়েছে, তাই আগের ঘটনায় **had died**। যেমন: By the time we came, the film had started.'),
        q('error', 3, 'tense.past_perfect_connectors', { prompt: TAP, segments: ['She locked the door', 'after everyone', 'had went out.'], wrong: 2, fix: 'had gone out' }, 'had-এর পরে তৃতীয় রূপ বসে; go → went → **gone**, তাই had gone out। যেমন: The power had gone off.'),
        q('order', 2, 'tense.past_perfect_connectors', { prompt: { bn: 'সাজাও: "খাওয়ার পরে সে ঘুমিয়ে পড়ল।"' }, answer: ['After', 'he', 'had', 'eaten,', 'he', 'fell', 'asleep.'] }, 'খাওয়া আগে, তাই After he had eaten; ঘুমিয়ে পড়া পরে, তাই **fell** asleep। যেমন: After she had paid, she left.'),
        q('translate', 2, 'tense.past_perfect_connectors', { prompt: { bn: 'আমি পৌঁছতে পৌঁছতে সবাই চলে গিয়েছিল।' }, accept: ['By the time I reached, everyone had left.', 'By the time I arrived, everyone had left.', 'By the time I reached, everybody had left.', 'By the time I arrived, everybody had left.', 'By the time I reached, everyone had gone.', 'By the time I arrived, everyone had gone.'] }, 'আগে সবাই গেছে, পরে আমি পৌঁছেছি; আগেরটা **had left**, পরেরটা V2 (reached)। যেমন: By the time she came, we had eaten.'),
        q('translate', 3, 'tense.past_perfect_connectors', { prompt: { bn: 'আমি যখন অফিসে পৌঁছলাম, বস চলে গিয়েছিলেন।' }, accept: ['When I reached the office, the boss had left.', 'When I reached the office, the boss had gone.', 'When I reached the office, the boss had already left.', 'By the time I reached the office, the boss had left.'] }, 'আমি পৌঁছনোর আগেই বস চলে গেছেন: পৌঁছলাম হল reached, আর আগের কাজ **had left**। যেমন: When I called, she had gone out.'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 4
    part(4, {
      title: { en: 'Bengali -chhilam forms: when to use the past perfect, and when not', bn: 'বাংলা "করেছিলাম": কখন past perfect, কখন নয়' },
      minutes: 12,
      concepts: ['tense.past_perfect', 'tense.past_perfect_connectors'],
      learn: 'বাংলার "**করেছিলাম / করেছিল**" দুই কাজে লাগে: (১) **একটাই অতীত কাজ** — "আমি গত বছর দার্জিলিং গিয়েছিলাম" — ইংরেজিতে **V2** (I went); (২) **দুটো অতীত কাজের আগেরটা** — "আমি পৌঁছনোর আগেই সে চলে গিয়েছিল" — **had + V3**। তাই "করেছিলাম" দেখলেই had নয়; আগে খোঁজো অতীতের আরেকটা কাজ বা সময় আছে কিনা।',
      why: 'Bengali-medium ছাত্রছাত্রীদের সবচেয়ে বড় tense-ভুল এটাই — "I had passed Madhyamik in 2018", "I had gone to Puri last year"। পরীক্ষক এই ভুল দেখলেই বুঝে যান tense-এর ধারণা কাঁচা। এই অংশটা মন দিয়ে করলে অনুবাদের অনেক নম্বর বাঁচবে।',
      concept: `একই বাংলা রূপ, দুই ইংরেজি:

১. "আমি ২০১৮ সালে মাধ্যমিক **পাশ করেছিলাম**।"
— একটাই কাজ, সঙ্গে সাল → I **passed** Madhyamik in 2018. (V2)

২. "চাকরিতে ঢোকার আগে আমি মাধ্যমিক **পাশ করেছিলাম**।"
— দুটো কাজ, পাশ আগে → I **had passed** Madhyamik before I joined the job. (had + V3)

প্রশ্ন একটাই: অতীতের **আরেকটা** কাজ বা সময়ের সঙ্গে তুলনা আছে কি?`,
      explain: `**সিদ্ধান্তের ছক:**

| বাংলা বাক্যে | ইংরেজি | উদাহরণ |
|---|---|---|
| করেছিলাম + একটাই কাজ | V2 | গত বছর দার্জিলিং গিয়েছিলাম — I **went** to Darjeeling last year. |
| করেছিলাম + সাল / গত … / আগে | V2 | ২০১৮-তে পাশ করেছিলাম — I **passed** in 2018. |
| করেছিলাম + আরেকটা অতীত কাজের আগে | had + V3 | ঢোকার আগে পাশ করেছিলাম — I **had passed** before I joined. |
| … এর আগেই / ততক্ষণে … করে ফেলেছিল | had + V3 | ততক্ষণে সবাই খেয়ে নিয়েছিল — Everyone **had eaten** by then. |
| … বলেছিল যে সে করেছিল | said that + had + V3 | সে বলল সে খেয়েছে — He said that he **had eaten**. (L4) |
| আগে কখনো করিনি (অতীতের সময় পর্যন্ত) | had never + V3 | তার আগে কখনো প্লেনে চড়িনি — I **had never flown** before that. |

**"আগে" দুই রকম:**
- "**দু'বছর আগে** গিয়েছিলাম" — ago → **V2**: I went two years ago।
- "তুমি আসার **আগে** খেয়েছিলাম" — before + কাজ → **had + V3**: I had eaten before you came।

**গল্প বলার সময় পিছনে ফেরা:** মূল গল্প V2-তে চলছে, মাঝে আরও আগের ঘটনা বললে had + V3: I **met** Rina at the fair. We **had studied** together in school. (স্কুলে একসঙ্গে পড়েছিলাম — আরও আগের কথা)

**কৌশল:** "করেছিলাম" দেখলে প্রথমে খোঁজো — বাক্যে বা প্রসঙ্গে অতীতের আরেকটা কাজ আছে? before / after / by the time / when আছে? থাকলে had + V3; না থাকলে V2।

**পরীক্ষার ফাঁদ:** আবেদনপত্রে "I had completed my graduation in 2021" লিখলে ভুল — একটাই কাজ, সাল আছে: **I completed my graduation in 2021**।`,
      rules: [
        { formula: 'করেছিলাম + one action / year / ago → V2', note: 'একটাই অতীত কাজ বা নির্দিষ্ট সময় — V2।' },
        { formula: 'করেছিলাম + before another past action → had + V3', note: 'আরেকটা অতীত কাজের আগে — had + V3।' },
      ],
      examples: [
        ex('আমি গত বছর দার্জিলিং গিয়েছিলাম।', 'I went to Darjeeling last year.', 'একটা কাজ — V2।'),
        ex('আমি ২০১৮ সালে মাধ্যমিক পাশ করেছিলাম।', 'I passed Madhyamik in 2018.', 'সাল — V2।'),
        ex('চাকরিতে ঢোকার আগে আমি স্নাতক হয়েছিলাম।', 'I had graduated before I joined the job.', 'আরেকটা কাজের আগে — had।'),
        ex('ততক্ষণে সবাই খেয়ে নিয়েছিল।', 'Everyone had eaten by then.', 'by then — had — এই নিয়ম।'),
        ex('তার আগে আমি কখনো প্লেনে চড়িনি।', 'I had never flown before that.', 'had never + V3 — এই নিয়ম।'),
        ex('মেলায় রিনার সঙ্গে দেখা হল। আমরা স্কুলে একসঙ্গে পড়েছিলাম।', 'I met Rina at the fair. We had studied together in school.', 'গল্পে আরও আগের কথা।'),
      ],
      translate: [
        { bn: 'আমি ২০২১ সালে স্নাতক হয়েছিলাম।', en: 'I graduated in 2021.', note: 'একটা কাজ + সাল — V2।' },
        { bn: 'তুমি আসার আগে আমি খেয়ে নিয়েছিলাম।', en: 'I had eaten before you came.', note: 'আরেকটা কাজের আগে — had।' },
        { bn: 'আমি দু\'বছর আগে এই অফিসে যোগ দিয়েছিলাম।', en: 'I joined this office two years ago.' },
        { bn: 'ততক্ষণে দোকানগুলো বন্ধ হয়ে গিয়েছিল।', en: 'The shops had closed by then.' },
      ],
      rightWrong: [
        { wrong: 'I had passed Madhyamik in 2018.', right: 'I passed Madhyamik in 2018.', why: 'একটা কাজ + সাল — V2।' },
        { wrong: 'I had joined this office two years ago.', right: 'I joined this office two years ago.', why: 'ago — V2 — এই নিয়ম।' },
        { wrong: 'I ate before you had come.', right: 'I had eaten before you came.', why: 'আগের কাজে had, পরের কাজে V2।' },
      ],
      mistakes: [
        { title: 'আবেদনপত্রে had + V3', body: '**I had completed graduation in 2021. I had worked at XYZ from 2020 to 2022.** — একক অতীত কাজ: **I completed … I worked …**। had শুধু আরেকটা অতীত কাজের তুলনায়।' },
        { title: '"আগে" দেখেই had', body: '"দু\'বছর **আগে**" (ago) মানে নির্দিষ্ট অতীত সময় — V2। "তুমি আসার **আগে**" (before + কাজ) মানে দুটো কাজের তুলনা — had + V3।' },
      ],
      realLife: 'আবেদনপত্রে: **"I completed my B.A. in 2021. Before that, I had passed Higher Secondary with 78%."** থানায়: **"I locked the door at 10. When I woke up, someone had broken it."**',
      revision: [
        'করেছিলাম + একটা কাজ / সাল / ago → V2।',
        'করেছিলাম + আরেকটা অতীত কাজের আগে → had + V3।',
        '"দু\'বছর আগে" → ago → V2।',
        'গল্পে আরও আগের কথা → had + V3।',
      ],
      items: [
        q('mcq', 1, 'tense.past_perfect', { prompt: { bn: '"আমি ২০২১ সালে স্নাতক হয়েছিলাম।" — কোনটি ঠিক?' }, options: ['I had graduated in 2021.', 'I graduated in 2021.', 'I have graduated in 2021.'], answer: 1, whyWrong: ['একটা কাজ + সাল — had নয়।', null, 'সাল — present perfect নয়।'] }, 'in 2021-এর একটাই ঘটনা, তার সঙ্গে আর কোনো অতীত ঘটনার তুলনা নেই, তাই **graduated**। যেমন: I retired in 2019.'),
        q('mcq', 1, 'tense.past_perfect', { prompt: { bn: '"তুমি আসার আগে আমি খেয়ে নিয়েছিলাম।" — কোনটি ঠিক?' }, options: ['I ate before you had come.', 'I had eaten before you came.', 'I have eaten before you came.'], answer: 1, whyWrong: ['উল্টো — আগের কাজে had।', null, 'অতীতের গল্পে have নয়।'] }, 'তুমি আসার আগেই খাওয়া শেষ, তাই আগের কাজে **had eaten**, পরেরটায় came। যেমন: I had left before he woke up.'),
        q('mcq', 2, 'tense.past_perfect', { prompt: { bn: '"আমি দু\'বছর আগে এই অফিসে যোগ দিয়েছিলাম।" — কোনটি ঠিক?' }, options: ['I had joined this office two years ago.', 'I joined this office two years ago.', 'I have joined this office two years ago.'], answer: 1, whyWrong: ['ago — had নয়।', null, 'ago — present perfect নয়।'] }, 'two years ago এখন থেকে গোনা অতীত সময়, তাই সরল অতীত **joined**; বাংলার ছিলাম দেখে had বসিও না। যেমন: He came here a month ago.'),
        q('mcq', 2, 'tense.past_perfect_connectors', { prompt: { bn: '"ততক্ষণে দোকানগুলো বন্ধ হয়ে গিয়েছিল।" — কোনটি ঠিক?' }, options: ['The shops closed by then.', 'The shops had closed by then.', 'The shops have closed by then.'], answer: 1, whyWrong: ['by then — had লাগবে।', null, 'অতীতের কথা।'] }, '"ততক্ষণে" মানে অতীতের একটা সময়ের আগেই কাজ শেষ, তাই **had closed**। যেমন: The rain had stopped by then.'),
        q('mcq', 3, 'tense.past_perfect', { prompt: { bn: '"মেলায় রিনার সঙ্গে দেখা হল। আমরা স্কুলে একসঙ্গে পড়েছিলাম।" — দ্বিতীয় বাক্য কোনটি?' }, options: ['We study together in school.', 'We had studied together in school.', 'We have studied together in school.'], answer: 1, whyWrong: ['study বর্তমান; পড়া অনেক আগে শেষ।', null, 'অতীতের গল্পের ভেতরে have বসে না।'] }, 'মেলায় দেখা হওয়াটা অতীত, আর স্কুলে পড়া তারও আগে, তাই **had studied**। (বাস্তবে We studied together-ও চলে।) যেমন: I knew him; we had worked together.'),
        q('mcq', 3, 'tense.past_perfect', { prompt: { bn: 'কোন বাক্যে had + V3 ভুল?' }, options: ['I had finished my lunch before he arrived.', 'I had visited Puri in 2019.', 'By noon, we had covered fifty kilometres.'], answer: 1, whyWrong: ['আগের কাজ — ঠিক।', null, 'by noon — ঠিক।'] }, 'in 2019-এর একটা ঘটনা, আগে-পরে আর কিছু নেই, তাই had চলে না; বলতে হয় I visited। যেমন: I saw the Taj Mahal in 2018.'),
        q('fill', 1, 'tense.past_perfect', { prompt: { en: 'I ___ Madhyamik in 2018. (pass)', bn: '"আমি ২০১৮ সালে মাধ্যমিক পাশ করেছিলাম।"' }, accept: ['passed'] }, 'in 2018 শেষ হওয়া সাল আর কাজ একটাই, তাই সরল অতীত **passed**। যেমন: She joined college in 2019.'),
        q('fill', 2, 'tense.past_perfect', { prompt: { en: 'I had never ___ before that. (fly)', bn: '"তার আগে আমি কখনো প্লেনে চড়িনি।"' }, accept: ['flown'] }, 'had never-এর পরে তৃতীয় রূপ: fly → flew → **flown**। যেমন: I had never driven a car before that day.'),
        q('error', 2, 'tense.past_perfect', { prompt: TAP, segments: ['I had completed', 'my graduation', 'in 2021.'], wrong: 0, fix: 'I completed' }, 'in 2021-এর একটা মাত্র ঘটনা, তাই had বাদ: **I completed**। যেমন: He finished his training in 2020.'),
        q('error', 3, 'tense.past_perfect', { prompt: TAP, segments: ['We had visited', 'Shantiniketan', 'three years ago.'], wrong: 0, fix: 'We visited' }, 'three years ago-র একটাই ঘটনা, তাই had নয়, সরল অতীত **We visited**। যেমন: We bought this house five years ago.'),
        q('correct', 2, 'tense.past_perfect', { prompt: { en: 'I had passed Madhyamik in 2018.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I passed Madhyamik in 2018.', 'I passed the Madhyamik exam in 2018.', 'I passed the Madhyamik examination in 2018.'] }, 'শুধু কোন সালে পাশ করেছ বলা হচ্ছে, আগের-পরের দুটো ঘটনা নেই, তাই **passed**। যেমন: I learnt swimming in 2015.'),
        q('translate', 2, 'tense.past_perfect', { prompt: { bn: 'তুমি আসার আগে আমি খেয়ে নিয়েছিলাম।' }, accept: ['I had eaten before you came.', 'I had already eaten before you came.', 'I had had my meal before you came.', 'I had eaten before you arrived.'] }, 'তুমি আসার আগেই খাওয়া হয়ে গিয়েছিল, তাই **had eaten**, আর আসাটা came। যেমন: She had cooked before we reached.'),
        q('translate', 3, 'tense.past_perfect', { prompt: { bn: 'আমি দু\'বছর আগে এই অফিসে যোগ দিয়েছিলাম।' }, accept: ['I joined this office two years ago.', 'I joined this office 2 years ago.'] }, 'ago থাকলে সরল অতীত বসে, তাই **joined**; বাংলায় দিয়েছিলাম হলেও had লাগে না। যেমন: I met him ten days ago.'),
      ],
    }),
  ],
};
