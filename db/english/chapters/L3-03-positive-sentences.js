'use strict';

/**
 * L3-03 Positive Sentences. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: building a positive (affirmative) sentence from Bengali step by step, a word-order checklist (S V O,
 * adjective before noun, frequency adverbs, only / also / enough, M-P-T), and the positive form in all tenses.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-03-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-03',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'হ্যাঁ-বাচক বাক্য গড়ার পুরো পদ্ধতি: বাংলা বাক্য ভেঙে পাঁচ ধাপে ইংরেজি, শব্দক্রমের ছয় দফা চেকলিস্ট, আর বারোটা tense-এ হ্যাঁ-বাচক বাক্যের রূপ এক টেবিলে।',
    en: 'Building positive sentences: five steps from Bengali, a six-point word-order checklist, and the positive form in all twelve tenses.',
  },
  prerequisites: ['L3-02'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Building a positive sentence from Bengali', bn: 'বাংলা থেকে হ্যাঁ-বাচক বাক্য গড়া' },
      minutes: 12,
      concepts: ['pattern.positive_build'],
      learn: 'বাংলা বাক্য থেকে ইংরেজি হ্যাঁ-বাচক বাক্য — পাঁচ ধাপে: (১) **কর্তা** খোঁজো; (২) **ক্রিয়া আর তার কাল** ঠিক করো (L2); (৩) **ছাঁচ** বাছো — SV, SVO, SVC, SVOO, SVOC (L3-02); (৪) **কর্ম / পূরক** বসাও; (৫) **বাড়তি অংশ** — কীভাবে, কোথায়, কখন (M-P-T)। এক ধাপে পুরো বাক্য লিখতে গেলে বাংলা ক্রম ঢুকে পড়ে; ধাপে ধাপে লিখলে কাঠামো ঠিক থাকে।',
      why: 'অনুবাদ, রচনা, চিঠি — সবের ভিত হ্যাঁ-বাচক বাক্য। না-বাচক আর প্রশ্নবাচক বাক্য এরই রূপান্তর (পরের দুই অধ্যায়)। তাই এই পাঁচ ধাপ পাকা হলে বাকিগুলো সহজ। পরীক্ষার অনুবাদে বেশিরভাগ নম্বর কাটে কাঠামোর ভুলে — শব্দ জানা থাকলেও ক্রম ভুল হলে বাক্য দাঁড়ায় না।',
      concept: `উদাহরণ: "আমার দাদা প্রতি রবিবার বাজার থেকে মাছ কিনে আনেন।"
১. কর্তা — আমার দাদা → **My elder brother**
২. ক্রিয়া ও কাল — কিনে আনেন, অভ্যাস → present indefinite → **buys** (একবচন, s)
৩. ছাঁচ — কী কেনেন? মাছ → **SVO**
৪. কর্ম — **fish**
৫. বাড়তি — কোথা থেকে, কখন → **from the market every Sunday**

**My elder brother buys fish from the market every Sunday.**`,
      explain: `**পাঁচ ধাপ — আরও তিনটে উদাহরণ:**

| বাংলা | কর্তা | ক্রিয়া (কাল) | কর্ম / পূরক | বাড়তি |
|---|---|---|---|---|
| ছোট বোন এখন অঙ্ক করছে। | My younger sister | is doing (pr. cont.) | her sums | now |
| কাকু গত বছর শিক্ষক হয়েছিলেন। | My uncle | became (past) | a teacher | last year |
| আমরা কাল ওকে একটা উপহার দেব। | We | will give (future) | her a gift | tomorrow |

ইংরেজি:
- My younger sister is doing her sums now.
- My uncle became a teacher last year.
- We will give her a gift tomorrow.

**বাংলার বিশেষ ধাঁচ — ইংরেজিতে:**

| বাংলা | ✗ আক্ষরিক | ✓ ঠিক |
|---|---|---|
| আমার একটা সাইকেল আছে। | My a cycle is. | I **have** a cycle. |
| আমার ক্ষিদে পেয়েছে। | My hunger has come. | I **am hungry**. |
| ওর নাম রাজু। | His name Raju. | His name **is** Raju. |
| আজ সোমবার। | Today Monday. | Today **is** Monday. |

বাংলায় "হয় / আছে" প্রায়ই উহ্য থাকে ("ওর নাম রাজু") — ইংরেজিতে **is / am / are** বাদ দেওয়া যায় না। প্রতিটা ইংরেজি বাক্যে একটা ক্রিয়া চাই-ই।

**মনে রাখার উপায়:** "কে — কী করে — কী — কীভাবে / কোথায় / কখন" — এই প্রশ্নের ক্রমেই ইংরেজি বাক্য সাজাও।

**অনুবাদের সময়:** আগে খাতার কোণে পাঁচ ধাপ লিখে নাও (কর্তা / ক্রিয়া / ছাঁচ / কর্ম / বাড়তি), তারপর বাক্য। প্রথম কয়েক সপ্তাহ এভাবে করলে পরে আপনা থেকেই হবে।

**পরীক্ষার ফাঁদ:** কর্তা একবচন কিনা দেখতে ভুলো না — "আমার দাদা কেনেন" → **buys** (buy ✗)। অনুবাদে এই s বাদ পড়া সবচেয়ে সাধারণ ভুল।`,
      rules: [
        { formula: 'subject → verb + tense → pattern → object / complement → extras', note: 'পাঁচ ধাপে বাক্য গড়ো।' },
        { formula: 'every English sentence needs a verb (is / am / are if nothing else)', note: 'বাংলায় উহ্য "হয়" ইংরেজিতে লিখতেই হবে।' },
      ],
      examples: [
        ex('আমার দাদা প্রতি রবিবার বাজার থেকে মাছ কিনে আনেন।', 'My elder brother buys fish from the market every Sunday.', 'পাঁচ ধাপ।'),
        ex('ছোট বোন এখন অঙ্ক করছে।', 'My younger sister is doing her sums now.', 'present continuous — এই নিয়ম।'),
        ex('কাকু গত বছর শিক্ষক হয়েছিলেন।', 'My uncle became a teacher last year.', 'SVC — এই নিয়ম।'),
        ex('আমরা কাল ওকে একটা উপহার দেব।', 'We will give her a gift tomorrow.', 'SVOO — এই নিয়ম।'),
        ex('ওর নাম রাজু।', 'His name is Raju.', 'is বাদ নয়।'),
        ex('আমার ক্ষিদে পেয়েছে।', 'I am hungry.', 'ভাব অনুবাদ।'),
      ],
      translate: [
        { bn: 'আমার দাদা প্রতি রবিবার বাজার থেকে মাছ কিনে আনেন।', en: 'My elder brother buys fish from the market every Sunday.', note: 'buys — একবচন।' },
        { bn: 'আমার ক্ষিদে পেয়েছে।', en: 'I am hungry.', note: 'আক্ষরিক নয়।' },
        { bn: 'আজ সোমবার।', en: 'Today is Monday.' },
        { bn: 'আমরা কাল ওকে একটা উপহার দেব।', en: 'We will give her a gift tomorrow.' },
      ],
      rightWrong: [
        { wrong: 'His name Raju.', right: 'His name is Raju.', why: 'ক্রিয়া (is) লাগবে।' },
        { wrong: 'My elder brother buy fish every Sunday.', right: 'My elder brother buys fish every Sunday.', why: 'একবচন — s।' },
        { wrong: 'My a cycle is.', right: 'I have a cycle.', why: 'আমার আছে — I have।' },
      ],
      mistakes: [
        { title: 'উহ্য "হয়" বাদ দেওয়া', body: '"আজ সোমবার", "ও খুব ভালো" — বাংলায় ক্রিয়া নেই। ইংরেজিতে **Today is Monday. She is very good.** — is ছাড়া বাক্য হয় না।' },
        { title: 'বাংলা ক্রমে লেখা', body: '**My brother every Sunday from the market fish buys** — বাংলার হুবহু ক্রম। পাঁচ ধাপে লিখলে: **My brother buys fish from the market every Sunday.**' },
      ],
      realLife: 'চিঠিতে বাড়ির খবর: **"Baba goes to office at nine. Ma teaches in a primary school. My sister is preparing for her exams."** — প্রতিটা বাক্য পাঁচ ধাপে গড়া।',
      revision: [
        'কর্তা → ক্রিয়া (কাল) → ছাঁচ → কর্ম → বাড়তি।',
        'বাংলার উহ্য "হয়" — ইংরেজিতে is / am / are।',
        'আমার আছে — I have।',
        'একবচন কর্তা + present — s।',
      ],
      items: [
        q('mcq', 1, 'pattern.positive_build', { prompt: { bn: '"ওর নাম রাজু।" — ঠিক অনুবাদ কোনটি?' }, options: ['His name Raju.', 'His name is Raju.', 'Raju his name is.'], answer: 1, whyWrong: ['ক্রিয়া নেই।', null, 'বাংলার ক্রম।'] }, 'is বাদ দেওয়া যায় না।'),
        q('mcq', 1, 'pattern.positive_build', { prompt: { bn: '"আমার একটা সাইকেল আছে।" — ঠিক অনুবাদ কোনটি?' }, options: ['My a cycle is.', 'I have a cycle.', 'There is my cycle.'], answer: 1, whyWrong: ['আক্ষরিক — ভুল।', null, 'অর্থ বদলে যায়।'] }, 'আমার আছে — I have।'),
        q('mcq', 2, 'pattern.positive_build', { prompt: { bn: '"আমার দাদা প্রতি রবিবার মাছ কেনেন।" — ঠিক অনুবাদ কোনটি?' }, options: ['My elder brother buy fish every Sunday.', 'My elder brother buys fish every Sunday.', 'My elder brother every Sunday buys fish.'], answer: 1, whyWrong: ['একবচন — s লাগবে।', null, 'সময় শেষে।'] }, 'buys + কর্ম + সময়।'),
        q('mcq', 2, 'pattern.positive_build', { prompt: { bn: '"আমার ক্ষিদে পেয়েছে।" — ঠিক অনুবাদ কোনটি?' }, options: ['My hunger has come.', 'I am hungry.', 'Hunger is mine.'], answer: 1, whyWrong: ['আক্ষরিক — ভুল।', null, 'অর্থহীন।'] }, 'ভাব অনুবাদ — I am hungry।'),
        q('mcq', 3, 'pattern.positive_build', { prompt: { bn: '"কাকু গত বছর শিক্ষক হয়েছিলেন।" — ঠিক অনুবাদ কোনটি?' }, options: ['My uncle became a teacher last year.', 'My uncle has become a teacher last year.', 'My uncle became teacher last year.'], answer: 0, whyWrong: [null, 'last year — present perfect নয়।', 'a বাদ পড়েছে।'] }, 'past + SVC + a teacher — এই নিয়ম।'),
        q('mcq', 3, 'pattern.positive_build', { prompt: { bn: '"ছোট বোন এখন অঙ্ক করছে।" — কোন ধাপে ভুল হয়েছে: "My younger sister do her sums now."?' }, options: ['কর্তা', 'ক্রিয়া ও কাল', 'বাড়তি অংশ'], answer: 1, whyWrong: ['কর্তা ঠিক আছে।', null, 'now ঠিক জায়গায়।'] }, 'এখন চলছে — is doing।'),
        q('fill', 1, 'pattern.positive_build', { prompt: { en: 'Today ___ Monday.', bn: '"আজ সোমবার।"' }, accept: ['is'] }, 'উহ্য "হয়" — is।'),
        q('fill', 2, 'pattern.positive_build', { prompt: { en: 'We will give ___ a gift tomorrow.', bn: '"আমরা কাল ওকে (মেয়েটিকে) একটা উপহার দেব।"' }, accept: ['her'] }, 'কর্মের রূপ — her।'),
        q('error', 2, 'pattern.positive_build', { prompt: TAP, segments: ['My grandmother', 'very kind', 'to everyone.'], wrong: 1, fix: 'is very kind' }, 'ক্রিয়া (is) লাগবে।'),
        q('error', 3, 'pattern.positive_build', { prompt: TAP, segments: ['Our neighbour', 'every morning', 'waters his garden.'], wrong: 1, fix: 'waters his garden every morning' }, 'সময় শেষে।'),
        q('correct', 2, 'pattern.positive_build', { prompt: { en: 'My father every day newspaper reads.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['My father reads the newspaper every day.', 'My father reads a newspaper every day.', 'Every day my father reads the newspaper.'] }, 'কর্তা + ক্রিয়া + কর্ম + সময়।'),
        q('order', 2, 'pattern.positive_build', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "আমরা কাল ওকে একটা উপহার দেব।"' }, answer: ['We', 'will give', 'her', 'a gift', 'tomorrow'] }, 'পাঁচ ধাপ।'),
        q('translate', 3, 'pattern.positive_build', { prompt: { bn: 'আমার দাদা প্রতি রবিবার বাজার থেকে মাছ কিনে আনেন।' }, accept: ['My elder brother buys fish from the market every Sunday.', 'My brother buys fish from the market every Sunday.', 'My elder brother brings fish from the market every Sunday.', 'Every Sunday my elder brother buys fish from the market.'] }, 'buys + কর্ম + কোথা থেকে + কখন।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Word-order checklist', bn: 'শব্দক্রমের চেকলিস্ট' },
      minutes: 12,
      concepts: ['pattern.word_order'],
      learn: 'বাক্য লেখার পরে ছয় দফা মিলিয়ে নাও: (১) **কর্তা → ক্রিয়া → কর্ম**; (২) **বিশেষণ বিশেষ্যের আগে** — a red car; (৩) **always / often / never** মূল ক্রিয়ার আগে, কিন্তু **be-এর পরে** — He is always late; (৪) **enough** বিশেষণের পরে — good enough, কিন্তু বিশেষ্যের আগে — enough money; (৫) **only / also** যে শব্দের সঙ্গে সম্পর্ক তার ঠিক আগে; (৬) লেজে **কীভাবে → কোথায় → কখন**।',
      why: 'PQRS (sentence rearrangement) পুরোটাই শব্দক্রমের প্রশ্ন, আর error spotting-এও "always is late", "enough good", "car red" জাতীয় ভুল নিয়মিত আসে। এই ছয় দফা লেখার শেষে একবার মিলিয়ে নেওয়ার অভ্যাস করলে নিজের লেখার বেশিরভাগ ক্রমের ভুল নিজেই ধরতে পারবে।',
      concept: `বাংলা আর ইংরেজির ক্রম কোথায় আলাদা:
- ক্রিয়া: বাংলায় শেষে, ইংরেজিতে কর্তার পরে
- সময়: বাংলায় শুরুতে, ইংরেজিতে সাধারণত শেষে
- "যথেষ্ট ভালো": বাংলায় যথেষ্ট আগে, ইংরেজিতে **good enough**
- "সবসময় দেরি করে": ইংরেজিতে always কোথায় বসবে, তা নির্ভর করে ক্রিয়াটা be কিনা তার ওপর

কোথায় এক: বিশেষণ বিশেষ্যের আগে — "লাল গাড়ি" → **a red car**।`,
      explain: `**ছয় দফা — ভুল আর ঠিক:**

| # | নিয়ম | ✗ ভুল | ✓ ঠিক |
|---|---|---|---|
| ১ | S → V → O | Fish I like. | I like fish. |
| ২ | বিশেষণ বিশেষ্যের আগে | a car red | a red car |
| ৩ক | always মূল ক্রিয়ার আগে | He comes always late. | He **always comes** late. |
| ৩খ | be-এর পরে | He always is late. | He **is always** late. |
| ৩গ | সাহায্যকারীর পরে | I always have liked it. | I **have always** liked it. |
| ৪ক | enough বিশেষণের পরে | enough good | good **enough** |
| ৪খ | enough বিশেষ্যের আগে | money enough | **enough** money |
| ৫ | only — যার সঙ্গে সম্পর্ক তার আগে | (অর্থ বদলায় — নিচে দেখো) | |
| ৬ | M-P-T | came yesterday here | came here yesterday |

**only-র জায়গা বদলালে অর্থ বদলায়:**
- **Only** Rina passed the test. — শুধু রিনাই পাশ করল (আর কেউ নয়)।
- Rina **only** passed the test. — রিনা শুধু পাশ করল (ভালো নম্বর পায়নি)।
- Rina passed **only** the test. — রিনা শুধু পরীক্ষাটাই পাশ করল (অন্য কিছু নয়)।

লিখিত ইংরেজিতে only বসাও ঠিক সেই শব্দের আগে, যেটাকে সীমিত করছ।

**also:** মূল ক্রিয়ার আগে, be-এর পরে — She **also** sings. / She **is also** a dancer.

**মনে রাখার উপায়:** always, often, never, also — চারটেই একই জায়গায় বসে: be-এর **পরে**, অন্য ক্রিয়ার **আগে**। "be-র পরে, বাকিদের আগে"।

**অনুবাদের সময়:** "যথেষ্ট" দেখলে প্রশ্ন করো — পরের শব্দটা বিশেষণ (ভালো, বড়) না বিশেষ্য (টাকা, সময়)? বিশেষণ হলে enough পরে, বিশেষ্য হলে আগে।

**পরীক্ষার ফাঁদ:** "He is enough strong to lift it" — দেখতে বাংলার মতো স্বাভাবিক, কিন্তু ভুল: **strong enough**।`,
      rules: [
        { formula: 'always / often / never / also: after be, before other verbs', note: 'be-র পরে, অন্য ক্রিয়ার আগে।' },
        { formula: 'adjective + enough · enough + noun', note: 'good enough, enough money — এই নিয়ম।' },
      ],
      examples: [
        ex('ও সবসময় দেরি করে আসে।', 'He always comes late.', 'মূল ক্রিয়ার আগে।'),
        ex('ও সবসময় দেরি করে আসে।', 'He is always late.', 'be-এর পরে।'),
        ex('ছেলেটা ভারটা তোলার মতো যথেষ্ট শক্তিশালী।', 'The boy is strong enough to lift the load.', 'strong enough — এই নিয়ম।'),
        ex('আমাদের হাতে যথেষ্ট সময় আছে।', 'We have enough time.', 'enough time — এই নিয়ম।'),
        ex('শুধু রিনাই পরীক্ষায় পাশ করল।', 'Only Rina passed the test.', 'only — যার আগে।'),
        ex('সে নাচও করে।', 'She also dances.', 'also — ক্রিয়ার আগে।'),
      ],
      translate: [
        { bn: 'ছেলেটা ভারটা তোলার মতো যথেষ্ট শক্তিশালী।', en: 'The boy is strong enough to lift the load.', note: 'strong enough — এই নিয়ম।' },
        { bn: 'ও সবসময় দেরি করে আসে।', en: 'He is always late.', note: 'be + always — এই নিয়ম।' },
        { bn: 'আমাদের হাতে যথেষ্ট সময় আছে।', en: 'We have enough time.' },
        { bn: 'শুধু রিনাই পরীক্ষায় পাশ করল।', en: 'Only Rina passed the test.' },
      ],
      rightWrong: [
        { wrong: 'He always is late.', right: 'He is always late.', why: 'be-এর পরে always।' },
        { wrong: 'He is enough strong.', right: 'He is strong enough.', why: 'বিশেষণের পরে enough।' },
        { wrong: 'She bought a saree red.', right: 'She bought a red saree.', why: 'বিশেষণ বিশেষ্যের আগে।' },
      ],
      mistakes: [
        { title: 'enough-এর ক্রম', body: 'বাংলার "যথেষ্ট বড়" থেকে **enough big** ✗ → **big enough**। কিন্তু বিশেষ্যের সঙ্গে আগে: **enough chairs, enough water**।' },
        { title: 'always সব ক্রিয়ার আগে বসানো', body: '**She always is busy** ✗ → **She is always busy**। be (is, am, are, was, were) হলে always পরে।' },
      ],
      realLife: 'নিজের সম্পর্কে লিখতে: **"I am always punctual. I often help my juniors. I also play the tabla. I am not experienced enough yet, but I learn quickly."**',
      revision: [
        'কর্তা → ক্রিয়া → কর্ম → M-P-T।',
        'বিশেষণ বিশেষ্যের আগে।',
        'always, also — be-র পরে, অন্য ক্রিয়ার আগে।',
        'good enough, কিন্তু enough money।',
      ],
      items: [
        q('mcq', 1, 'pattern.word_order', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['She bought a saree red.', 'She bought a red saree.', 'She a red saree bought.'], answer: 1, whyWrong: ['বিশেষণ আগে।', null, 'বাংলার ক্রম।'] }, 'বিশেষণ বিশেষ্যের আগে।'),
        q('mcq', 1, 'pattern.word_order', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['He always is late.', 'He is always late.', 'Always he is late always.'], answer: 1, whyWrong: ['be-এর পরে always।', null, 'always দু\'বার।'] }, 'be + always — এই নিয়ম।'),
        q('mcq', 2, 'pattern.word_order', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['The boy is enough strong to lift the load.', 'The boy is strong enough to lift the load.', 'The boy enough is strong to lift the load.'], answer: 1, whyWrong: ['বিশেষণের পরে enough।', null, 'ক্রম ভুল।'] }, 'strong enough — এই নিয়ম।'),
        q('mcq', 2, 'pattern.word_order', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['We have time enough.', 'We have enough time.', 'We enough have time.'], answer: 1, whyWrong: ['বিশেষ্যের আগে enough।', null, 'ক্রম ভুল।'] }, 'enough + বিশেষ্য।'),
        q('mcq', 3, 'pattern.word_order', { prompt: { bn: '"শুধু রিনাই পাশ করল, আর কেউ নয়।" — কোনটি?' }, options: ['Rina only passed the test.', 'Only Rina passed the test.', 'Rina passed only the test.'], answer: 1, whyWrong: ['মানে — রিনা শুধু পাশই করল।', null, 'মানে — শুধু পরীক্ষাটাই।'] }, 'only — যাকে সীমিত করছে তার আগে।'),
        q('mcq', 3, 'pattern.word_order', { prompt: { bn: 'কোনটি ঠিক?' }, options: ['I always have liked folk songs.', 'I have always liked folk songs.', 'I have liked always folk songs.'], answer: 1, whyWrong: ['সাহায্যকারীর পরে always।', null, 'মূল ক্রিয়ার আগে।'] }, 'have + always + V3 — এই নিয়ম।'),
        q('fill', 1, 'pattern.word_order', { prompt: { en: 'She ___ dances. (also)', bn: '"সে নাচও করে।" — also বসাও।' }, accept: ['also'] }, 'also — ক্রিয়ার আগে।'),
        q('fill', 2, 'pattern.word_order', { prompt: { en: 'The hall is not big ___ for the function.', bn: '"হলটা অনুষ্ঠানের জন্য যথেষ্ট বড় নয়।"' }, accept: ['enough'] }, 'big enough — এই নিয়ম।'),
        q('error', 2, 'pattern.word_order', { prompt: TAP, segments: ['My grandfather', 'goes never', 'to bed after ten.'], wrong: 1, fix: 'never goes' }, 'never — মূল ক্রিয়ার আগে।'),
        q('error', 3, 'pattern.word_order', { prompt: TAP, segments: ['The new clerk', 'is enough experienced', 'for this post.'], wrong: 1, fix: 'is experienced enough' }, 'বিশেষণের পরে enough।'),
        q('correct', 2, 'pattern.word_order', { prompt: { en: 'She always is busy on Mondays.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['She is always busy on Mondays.'] }, 'be + always — এই নিয়ম।'),
        q('order', 2, 'pattern.word_order', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "ও সবসময় দেরি করে আসে।"' }, answer: ['He', 'always', 'comes', 'late'] }, 'always — মূল ক্রিয়ার আগে।'),
        q('translate', 3, 'pattern.word_order', { prompt: { bn: 'ছেলেটা ভারটা তোলার মতো যথেষ্ট শক্তিশালী।' }, accept: ['The boy is strong enough to lift the load.', 'The boy is strong enough to lift the weight.', 'The boy is strong enough to carry the load.'] }, 'strong enough + to — এই নিয়ম।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Positive sentences in all tenses', bn: 'সব tense-এ হ্যাঁ-বাচক বাক্য' },
      minutes: 12,
      concepts: ['pattern.positive_tenses'],
      learn: 'Level 2-এর বারোটা tense এবার এক জায়গায় — হ্যাঁ-বাচক রূপে। ছাঁচ একই থাকে (কর্তা + ক্রিয়া + কর্ম + বাড়তি), শুধু **ক্রিয়ার অংশটা** বদলায়: cooks / is cooking / has cooked / has been cooking — cooked / was cooking / had cooked / had been cooking — will cook / will be cooking / will have cooked / will have been cooking। বাংলা ক্রিয়ার শেষাংশ দেখে কাল চিনে এই টেবিল থেকে রূপ বসাও।',
      why: 'অনুবাদে একটা অনুচ্ছেদে নানা কালের বাক্য থাকে, আর প্রতিটায় ঠিক রূপ বসাতে হয়। আলাদা আলাদা tense শিখে ফেলার পরে এক টেবিলে দেখলে তুলনা সহজ হয় — কোথায় is, কোথায় has, কোথায় been লাগে। এটা Level 2-এর পুনরাবৃত্তি, তবে এবার বাক্য গড়ার চোখ দিয়ে।',
      concept: `একটা বাক্য, বারোটা কালে — "মা রান্না করেন":

বাংলা শেষাংশ → ইংরেজি ক্রিয়ার অংশ:
- করেন → **cooks**
- করছেন → **is cooking**
- করেছেন → **has cooked**
- সকাল থেকে করছেন → **has been cooking**
- করলেন / করেছিলেন → **cooked / had cooked**
- করছিলেন → **was cooking**
- করবেন → **will cook**

কর্তা (Ma), কর্ম (lunch), বাড়তি অংশ — সবই একই থাকে।`,
      explain: `**বারো কালে হ্যাঁ-বাচক — Ma + cook + lunch:**

| কাল | বাক্য | বাংলা |
|---|---|---|
| present indefinite | Ma **cooks** lunch. | মা দুপুরের রান্না করেন। |
| present continuous | Ma **is cooking** lunch. | মা রান্না করছেন। |
| present perfect | Ma **has cooked** lunch. | মা রান্না করেছেন। |
| present perfect continuous | Ma **has been cooking** since ten. | দশটা থেকে রান্না করছেন। |
| past indefinite | Ma **cooked** lunch. | মা রান্না করলেন। |
| past continuous | Ma **was cooking** lunch. | মা রান্না করছিলেন। |
| past perfect | Ma **had cooked** lunch (before we came). | আমরা আসার আগে রান্না করেছিলেন। |
| past perfect continuous | Ma **had been cooking** for an hour. | এক ঘণ্টা ধরে রান্না করছিলেন। |
| future indefinite | Ma **will cook** lunch. | মা রান্না করবেন। |
| future continuous | Ma **will be cooking** lunch (at noon). | দুপুরে রান্না করতে থাকবেন। |
| future perfect | Ma **will have cooked** lunch (by one). | একটার মধ্যে রান্না করে ফেলবেন। |
| future perfect continuous | Ma **will have been cooking** for two hours. | দু'ঘণ্টা ধরে রান্না করতে থাকবেন। |

**কর্তা বহুবচন হলে কী বদলায়:** cooks → **cook**, is → **are**, has → **have**, was → **were**। will, had — বদলায় না।

**তিনটে চাবি:**
- **-ing** থাকলে আগে be-এর কোনো রূপ (is / was / will be / been)।
- **V3** থাকলে আগে have-এর কোনো রূপ (has / had / will have)।
- **been** থাকলে আগে have, পরে -ing।

**মনে রাখার উপায়:** বাংলা "-ছ" (করছেন, করছিলেন) → -ing; "-এছ / -এছিল" (করেছেন, করেছিলেন) → V3; "থেকে / ধরে" → been + -ing।

**অনুবাদের সময়:** অনুচ্ছেদের প্রতিটা বাক্যে আলাদা করে কাল ঠিক করো — আগের বাক্যের কাল ধরে নিও না। তবে গল্প হলে কাল এক রাখো (L2-15)।

**পরীক্ষার ফাঁদ:** "Ma has cooked lunch an hour ago" — দেখতে হ্যাঁ-বাচক টেবিলের মতো, কিন্তু ago থাকায় present perfect চলবে না: **cooked**।`,
      rules: [
        { formula: 'be + V-ing · have + V3 · have been + V-ing · will + V1', note: '-ing-এর আগে be, V3-এর আগে have, been-এর পরে -ing।' },
        { formula: 'plural subject: cook / are / have / were', note: 'বহুবচনে s নয়; are, have, were।' },
      ],
      examples: [
        ex('মা দুপুরের রান্না করছেন।', 'Ma is cooking lunch.', 'present continuous — এই নিয়ম।'),
        ex('মা দশটা থেকে রান্না করছেন।', 'Ma has been cooking since ten.', 'present perfect continuous — এই নিয়ম।'),
        ex('আমরা আসার আগে মা রান্না সেরে ফেলেছিলেন।', 'Ma had cooked lunch before we came.', 'past perfect — এই নিয়ম।'),
        ex('একটার মধ্যে মা রান্না সেরে ফেলবেন।', 'Ma will have cooked lunch by one.', 'future perfect — এই নিয়ম।'),
        ex('পিসিরা রান্না করছিলেন।', 'My aunts were cooking.', 'বহুবচন — were।'),
        ex('দুপুরে মা রান্না করতে থাকবেন।', 'Ma will be cooking lunch at noon.', 'future continuous — এই নিয়ম।'),
      ],
      translate: [
        { bn: 'মা দশটা থেকে রান্না করছেন।', en: 'Ma has been cooking since ten.', note: 'থেকে — has been + -ing।' },
        { bn: 'আমরা আসার আগে মা রান্না সেরে ফেলেছিলেন।', en: 'Ma had cooked lunch before we came.', note: 'আগের কাজ — had + V3।' },
        { bn: 'পিসিরা রান্না করছিলেন।', en: 'My aunts were cooking.' },
        { bn: 'একটার মধ্যে মা রান্না সেরে ফেলবেন।', en: 'Ma will have cooked lunch by one.' },
      ],
      rightWrong: [
        { wrong: 'Ma is cook lunch.', right: 'Ma is cooking lunch.', why: 'is-এর পরে -ing।' },
        { wrong: 'My aunts was cooking.', right: 'My aunts were cooking.', why: 'বহুবচন — were।' },
        { wrong: 'Ma has been cook since ten.', right: 'Ma has been cooking since ten.', why: 'been-এর পরে -ing।' },
      ],
      mistakes: [
        { title: 'সাহায্যকারী আছে, মূল ক্রিয়ার রূপ ভুল', body: '**is cook, has cooking, will cooked** ✗ — তিন চাবি মনে করো: be → -ing, have → V3, will → V1।' },
        { title: 'বহুবচনে একবচনের রূপ', body: '**The boys plays / has played / was playing** ✗ → **play / have played / were playing** — এই নিয়ম।' },
      ],
      realLife: 'দিনলিপি (diary) লেখায় এক অনুচ্ছেদে কয়েকটা কাল: **"I got up at six. I have been reading since then. I will go to the library at four."**',
      revision: [
        '-ing-এর আগে be-এর রূপ।',
        'V3-এর আগে have-এর রূপ।',
        'been — আগে have, পরে -ing।',
        'বহুবচনে are, have, were।',
      ],
      items: [
        q('mcq', 1, 'pattern.positive_tenses', { prompt: { en: 'Ma ___ lunch now.', bn: '"মা এখন রান্না করছেন।"' }, options: ['cooks', 'is cooking', 'has cooked'], answer: 1, whyWrong: ['এখন চলছে — continuous।', null, 'শেষ হয়নি, চলছে।'] }, 'এখন চলছে — is + -ing।'),
        q('mcq', 1, 'pattern.positive_tenses', { prompt: { en: 'My aunts ___ cooking when we arrived.', bn: 'ঠিক শব্দ বাছো।' }, options: ['was', 'were', 'are'], answer: 1, whyWrong: ['বহুবচন — were।', null, 'অতীত — were।'] }, 'বহুবচন অতীত — were।'),
        q('mcq', 2, 'pattern.positive_tenses', { prompt: { en: 'Ma has been ___ since ten.', bn: 'ঠিক রূপ বাছো (cook)।' }, options: ['cook', 'cooked', 'cooking'], answer: 2, whyWrong: ['been-এর পরে -ing।', 'been-এর পরে -ing।', null] }, 'been + -ing — এই নিয়ম।'),
        q('mcq', 2, 'pattern.positive_tenses', { prompt: { bn: '"একটার মধ্যে মা রান্না সেরে ফেলবেন।" — কোনটি?' }, options: ['Ma will cook lunch by one.', 'Ma will have cooked lunch by one.', 'Ma will be cooking lunch by one.'], answer: 1, whyWrong: ['"সেরে ফেলবেন" — শেষ হয়ে যাবে।', null, 'চলতে থাকবে নয়, শেষ।'] }, 'by + সময় — will have + V3।'),
        q('mcq', 3, 'pattern.positive_tenses', { prompt: { bn: 'কোন বাক্যে ভুল আছে?' }, options: ['The boys have played since morning.', 'The boys has been playing since morning.', 'The boys were playing at noon.'], answer: 1, whyWrong: ['ঠিক আছে।', null, 'ঠিক আছে।'] }, 'বহুবচন — have been।'),
        q('mcq', 3, 'pattern.positive_tenses', { prompt: { bn: '"আমরা আসার আগে মা রান্না সেরে ফেলেছিলেন।" — কোনটি?' }, options: ['Ma cooked lunch before we had come.', 'Ma had cooked lunch before we came.', 'Ma has cooked lunch before we came.'], answer: 1, whyWrong: ['আগের কাজে had, পরেরটায় V2।', null, 'অতীতের তুলনায় has নয়।'] }, 'আগের কাজ — had + V3।'),
        q('fill', 1, 'pattern.positive_tenses', { prompt: { en: 'Ma ___ cook lunch tomorrow.', bn: '"মা কাল রান্না করবেন।"' }, accept: ['will', 'shall'] }, 'future — will — এই নিয়ম।'),
        q('fill', 2, 'pattern.positive_tenses', { prompt: { en: 'Ma has ___ lunch. (cook)', bn: '"মা রান্না করেছেন।"' }, accept: ['cooked'] }, 'has + V3 — এই নিয়ম।'),
        q('error', 2, 'pattern.positive_tenses', { prompt: TAP, segments: ['The workers', 'is painting', 'the school building.'], wrong: 1, fix: 'are painting' }, 'বহুবচন — are।'),
        q('error', 3, 'pattern.positive_tenses', { prompt: TAP, segments: ['By next March', 'she will have', 'finish her training.'], wrong: 2, fix: 'finished her training' }, 'will have + V3 — এই নিয়ম।'),
        q('correct', 2, 'pattern.positive_tenses', { prompt: { en: 'Ma is cook lunch in the kitchen.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['Ma is cooking lunch in the kitchen.'] }, 'is + -ing — এই নিয়ম।'),
        q('order', 3, 'pattern.positive_tenses', { prompt: { bn: 'সাজিয়ে বাক্য বানাও: "মা দশটা থেকে রান্না করছেন।"' }, answer: ['Ma', 'has been', 'cooking', 'since ten'] }, 'has been + -ing + since — এই নিয়ম।'),
        q('translate', 2, 'pattern.positive_tenses', { prompt: { bn: 'পিসিরা রান্না করছিলেন।' }, accept: ['My aunts were cooking.', 'The aunts were cooking.', 'My aunts were cooking food.'] }, 'বহুবচন অতীত — were + -ing।'),
      ],
    }),
  ],
};
