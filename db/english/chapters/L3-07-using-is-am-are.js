'use strict';

/**
 * L3-07 Using Is, Am, Are. Format: db/english/README.md. Check: npm run english:check
 *
 * Scope: am / is / are as the main verb (with nouns and adjectives), for place, condition, age and feelings
 * (Bengali sentences with no verb: "সে ভালো", "আমার খিদে পেয়েছে"), and am / is / are + -ing. Builds on L0-11 and
 * L2-03; the passive (is + V3) comes in L4-01.
 */

const pad = (n) => String(n).padStart(2, '0');
const q = (type, difficulty, concept, fields, explain) => ({ type, difficulty, concept, ...fields, explain: { bn: explain } });
const ex = (bn, en, note) => ({ bn, en, ...(note && { note }) });
const TAP = { bn: 'ভুল অংশটি বেছে নাও।' };

function part(n, body) {
  const id = `L3-07-p${pad(n)}`;
  return { id, ...body, items: body.items.map((it, i) => ({ id: `${id}-q${pad(i + 1)}`, ...it })) };
}

module.exports = {
  id: 'L3-07',
  level: 3,
  status: 'PUBLISHED',
  review: { by: 'owner', at: '2026-12-17', notes: 'Published on owner instruction; line-by-line review still pending.' },
  summary: {
    bn: 'Am / is / are দিয়ে বাক্য: পরিচয় ও বর্ণনা (She is a nurse. He is tall.), জায়গা, অবস্থা, বয়স ও অনুভূতি — যেখানে বাংলায় ক্রিয়াই থাকে না ("সে ভালো", "আমার খিদে পেয়েছে") — আর am / is / are + -ing।',
    en: 'Am, is and are as the main verb (nouns, adjectives, place, condition, age, feelings) and with -ing.',
  },
  prerequisites: ['L0-11', 'L2-03'],
  parts: [
    // ------------------------------------------------------------------------------------------------ Part 1
    part(1, {
      title: { en: 'Am, is, are with nouns and adjectives', bn: 'Am, is, are — বিশেষ্য ও বিশেষণের সঙ্গে' },
      minutes: 10,
      concepts: ['be.present_main'],
      learn: 'কেউ **কে** বা **কেমন** — এটা বলতে ইংরেজিতে **am / is / are** লাগে: I **am** a student. She **is** a nurse. They **are** happy. The room **is** clean. কর্তা দেখে রূপ বাছো: **I → am**, **he / she / it / একজন → is**, **we / you / they / বহুজন → are**। বাংলায় এখানে প্রায়ই কোনো ক্রিয়া থাকে না ("আমি ছাত্র", "সে লম্বা"), কিন্তু ইংরেজিতে ক্রিয়া ছাড়া বাক্য হয় না।',
      why: '"I student", "She very good", "They happy" — বাংলায় ক্রিয়া ছাড়া বাক্য চলে বলে বাঙালি ছাত্রছাত্রীরা ইংরেজিতে is / am / are বাদ দিয়ে ফেলে। এটা সবচেয়ে গোড়ার ভুল, আর পরীক্ষক এক নজরে ধরে ফেলেন। নিজের পরিচয় দেওয়া, কাউকে বর্ণনা করা, চিঠির প্রথম লাইন ("I am a resident of…") — সব জায়গায় এই তিনটে শব্দ লাগে।',
      concept: `বাংলা: "আমি ছাত্র।" — ক্রিয়া নেই, তবু সম্পূর্ণ।
ইংরেজি: I student ✗ → I **am** a student. ✓

| কর্তা | রূপ | উদাহরণ |
|---|---|---|
| I | am | I **am** a teacher. |
| he, she, it, Rina, the room | is | She **is** tall. |
| we, you, they, the boys | are | They **are** ready. |

**am / is / are-এর পরে কী বসে?**
- বিশেষ্য (কে / কী): She is **a doctor**.
- বিশেষণ (কেমন): The tea is **hot**.`,
      explain: `**বিশেষ্য বসলে a / an ভুলো না:**
- I am **a** student. (I am student ✗)
- He is **an** engineer.
- বহুবচনে a নয়: They are **students**.

**বিশেষণ বসলে a / an নয়:**
- She is **beautiful**. (She is a beautiful ✗)
- কিন্তু বিশেষণ + বিশেষ্য হলে a ফিরে আসে: She is **a beautiful girl**.

**একবচন না বহুবচন — কর্তা দেখে:**
| কর্তা | ঠিক |
|---|---|
| My father | **is** a farmer. |
| My parents | **are** farmers. |
| Rina and Mita | **are** friends. |
| The news | **is** good. (news একবচন) |
| The police | **are** here. (police বহুবচন) |

**সংক্ষিপ্ত রূপ:** I'm, he's, she's, it's, we're, you're, they're — কথায় আর অনানুষ্ঠানিক লেখায়; পরীক্ষার আনুষ্ঠানিক লেখায় পুরো রূপ নিরাপদ।

**মনে রাখার উপায়:** বাংলা বাক্যটা আগে মন দিয়ে পড়ো। বাক্যে কোনো ক্রিয়া খুঁজে না পেলে বুঝবে — ইংরেজিতে am / is / are বসবে। "আমি ক্লান্ত" → I **am** tired।

**পরীক্ষার ফাঁদ:** "Each of the boys ___ present." — কর্তা **each** (একজন), তাই **is**। (বিস্তারিত L1-10।)`,
      rules: [
        { formula: 'I am · he / she / it is · we / you / they are', note: 'কর্তা দেখে রূপ বাছো।' },
        { formula: 'subject + am / is / are + a / an + noun · subject + am / is / are + adjective', note: 'একবচন বিশেষ্যর আগে a / an; শুধু বিশেষণে নয়।' },
      ],
      examples: [
        ex('আমি ছাত্র।', 'I am a student.', 'ক্রিয়া নেই বাংলায় — ইংরেজিতে am।'),
        ex('সে একজন নার্স।', 'She is a nurse.', 'একবচন — is আর a।'),
        ex('আমার বাবা চাষি।', 'My father is a farmer.', 'একজন — is।'),
        ex('ওরা তৈরি।', 'They are ready.', 'বহুবচন — are।'),
        ex('চা-টা গরম।', 'The tea is hot.', 'বিশেষণ — a নয়।'),
        ex('রিনা আর মিতা বন্ধু।', 'Rina and Mita are friends.', 'দুজন — are, বহুবচন বিশেষ্য।'),
      ],
      translate: [
        { bn: 'আমি ছাত্র।', en: 'I am a student.', literal: 'I student.', note: 'বাংলায় ক্রিয়া নেই, ইংরেজিতে am লাগে।' },
        { bn: 'সে খুব লম্বা।', en: 'He is very tall.', literal: 'He very tall.' },
        { bn: 'আমার বাবা-মা শিক্ষক।', en: 'My parents are teachers.', note: 'দুজন — are আর বহুবচন।' },
        { bn: 'ঘরটা পরিষ্কার।', en: 'The room is clean.' },
      ],
      rightWrong: [
        { wrong: 'I student.', right: 'I am a student.', why: 'ক্রিয়া আর a দুটোই লাগে।' },
        { wrong: 'She is a beautiful.', right: 'She is beautiful.', why: 'শুধু বিশেষণের আগে a বসে না।' },
        { wrong: 'My parents is teachers.', right: 'My parents are teachers.', why: 'কর্তা বহুবচন — are।' },
      ],
      mistakes: [
        { title: 'Is / am / are বাদ দেওয়া', body: 'বাংলার অভ্যাসে **He very good. I tired.** ✗ — ইংরেজিতে প্রতিটি বাক্যে ক্রিয়া চাই: **He is very good. I am tired.**' },
        { title: 'বিশেষণের আগে a', body: '**He is a honest.** ✗ — বিশেষণ একা থাকলে a নয়: **He is honest.** বিশেষ্য থাকলে: **He is an honest man.**' },
      ],
      realLife: 'নিজের পরিচয় দিতে: **"I am Sourav. I am a graduate. My father is a farmer and my mother is a homemaker. We are from Bankura."**',
      revision: [
        'I am, একজন is, বহুজন are।',
        'বাংলায় ক্রিয়া না থাকলে ইংরেজিতে am / is / are।',
        'বিশেষ্যর আগে a / an, শুধু বিশেষণে নয়।',
        'news একবচন — is; police বহুবচন — are।',
      ],
      items: [
        q('mcq', 1, 'be.present_main', { prompt: { bn: '"আমি ছাত্র।" — কোনটি?' }, options: ['I student.', 'I am student.', 'I am a student.'], answer: 2, whyWrong: ['ক্রিয়া নেই।', 'a নেই।', null] }, 'am আর a দুটোই লাগে।'),
        q('mcq', 1, 'be.present_main', { prompt: { en: 'They ___ ready.', bn: 'ঠিক শব্দ বাছো।' }, options: ['is', 'am', 'are'], answer: 2, whyWrong: ['they বহুবচন।', 'am শুধু I-এর সঙ্গে।', null] }, 'they বহুবচন — তাই are।'),
        q('mcq', 2, 'be.present_main', { prompt: { bn: '"সে সৎ।" — কোনটি?' }, options: ['He is a honest.', 'He is honest.', 'He honest.'], answer: 1, whyWrong: ['বিশেষণের আগে a নয়।', null, 'ক্রিয়া নেই।'] }, 'শুধু বিশেষণ — a নয়।'),
        q('mcq', 2, 'be.present_main', { prompt: { en: 'Rina and her sister ___ nurses.', bn: 'ঠিক শব্দ বাছো।' }, options: ['is', 'are', 'am'], answer: 1, whyWrong: ['দুজন — বহুবচন।', null, 'am শুধু I-এর সঙ্গে।'] }, 'দুজন — are।'),
        q('mcq', 3, 'be.present_main', { prompt: { en: 'The news ___ very good today.', bn: 'ঠিক শব্দ বাছো।' }, options: ['are', 'is', 'am'], answer: 1, whyWrong: ['news দেখতে বহুবচন, আসলে একবচন।', null, 'am শুধু I-এর সঙ্গে।'] }, 'news একবচন — is।'),
        q('mcq', 3, 'be.present_main', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['He is an engineer.', 'He is engineer.', 'He an engineer.'], answer: 0, whyWrong: [null, 'একবচন বিশেষ্যর আগে an লাগে।', 'ক্রিয়া নেই।'] }, 'is আর an দুটোই লাগে।'),
        q('fill', 1, 'be.present_main', { prompt: { en: 'I ___ a teacher.', bn: '"আমি শিক্ষক।"' }, accept: ['am'] }, 'I-এর সঙ্গে সবসময় am।'),
        q('fill', 2, 'be.present_main', { prompt: { en: 'My father ___ a farmer.', bn: '"আমার বাবা চাষি।"' }, accept: ['is'] }, 'একজন — is।'),
        q('error', 2, 'be.present_main', { prompt: TAP, segments: ['My parents', 'is', 'teachers.'], wrong: 1, fix: 'are' }, 'বহুবচন কর্তা — are।'),
        q('error', 3, 'be.present_main', { prompt: TAP, segments: ['She', 'is a', 'beautiful.'], wrong: 1, fix: 'is' }, 'শুধু বিশেষণের আগে a বসে না।'),
        q('correct', 2, 'be.present_main', { prompt: { en: 'He very tall.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['He is very tall.', 'She is very tall.'] }, 'ক্রিয়া is লাগবে।'),
        q('build', 2, 'be.present_main', { prompt: { bn: 'শব্দগুলো দিয়ে বাক্য বানাও: "ঘরটা পরিষ্কার।"' }, words: ['room', 'clean', 'the', 'is'], accept: ['The room is clean.'] }, 'কর্তা + is + বিশেষণ।'),
        q('translate', 3, 'be.present_main', { prompt: { bn: 'আমার বাবা-মা শিক্ষক।' }, accept: ['My parents are teachers.', 'My father and mother are teachers.', 'My mother and father are teachers.', 'My parents are both teachers.', 'Both my parents are teachers.'] }, 'দুজন — are আর teachers।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 2
    part(2, {
      title: { en: 'Place, condition, age and feelings', bn: 'জায়গা, অবস্থা, বয়স ও অনুভূতি' },
      minutes: 12,
      concepts: ['be.place_condition'],
      learn: 'কোথায় আছে (The book **is on** the table), কেমন আছে (I **am fine**), বয়স কত (She **is ten**), আর খিদে, তেষ্টা, ভয়, ঠান্ডা — এগুলোও ইংরেজিতে **am / is / are** দিয়ে বলা হয়: I **am hungry**. He **is afraid**. We **are cold**. বাংলায় এগুলো "আমার খিদে পেয়েছে", "ওর ভয় করছে", "আমার বয়স কুড়ি" — অর্থাৎ "আমার" দিয়ে শুরু, তাই ইংরেজিতে "My hunger…" বা "I have twenty" লেখার ঝোঁক আসে।',
      why: 'বাংলা থেকে অনুবাদের সবচেয়ে চেনা ফাঁদ এটাই: "আমার খিদে পেয়েছে" → "My hunger has come" ✗, "আমার বয়স কুড়ি" → "I have twenty years" ✗। পরীক্ষার অনুবাদে, চিঠিতে, আর রোজকার কথায় এই বাক্যগুলো সবচেয়ে বেশি লাগে। একবার ছাঁচটা ("I am + অবস্থা") শিখলে এক ধাক্কায় অনেক ভুল দূর হয়।',
      concept: `**বাংলার "আমার…" → ইংরেজির "I am…"**

| বাংলা | ইংরেজি |
|---|---|
| আমার খিদে পেয়েছে। | I **am** hungry. |
| আমার তেষ্টা পেয়েছে। | I **am** thirsty. |
| ওর ভয় করছে। | He **is** afraid / scared. |
| আমার ঠান্ডা লাগছে। | I **am** cold. |
| আমার বয়স কুড়ি। | I **am** twenty (years old). |
| আমার দেরি হয়ে গেছে। | I **am** late. |

**জায়গা:** কর্তা + is / are + in / on / at / under …
The keys **are on** the table.`,
      explain: `**জায়গা বোঝাতে:**
- The book **is on** the table.
- My office **is in** Salt Lake.
- Mother **is at** home. / The children **are at** school.
- "কোথায়?" — Where **is** the bank? Where **are** my shoes?

**অবস্থা ও স্বাস্থ্য:**
- How **are** you? — I **am** fine / well.
- She **is** ill / sick. The shop **is** closed. The tea **is** ready.

**বয়স:**
- I **am** twenty. / I **am** twenty years old.
- I have twenty years ✗ · I am twenty years ✗ (years বললে old লাগে)
- How old **are** you?

**অনুভূতি:**
| ঠিক | ভুল |
|---|---|
| I am hungry. | I have hunger. / My hunger is. |
| He is afraid of dogs. | He has fear of dogs. (শুনতে অস্বাভাবিক) |
| We are happy. | We have happiness. |
| I am sure. | I have sure. |

**ঠান্ডা লাগা:** I **am** cold (আমার শীত করছে) — কিন্তু **I have a cold** (আমার সর্দি হয়েছে)। একটা শব্দে অর্থ বদলায়।

**মনে রাখার উপায়:** অনুবাদের আগে দেখো বাক্যটা কার অবস্থা বলছে — মানুষটাই হবে কর্তা। বাংলায় "আমার + অনুভূতি / বয়স / অবস্থা" দেখলে ইংরেজিতে **I am + বিশেষণ / সংখ্যা** ভাবো।

**পরীক্ষার ফাঁদ:** "He is ten years." ✗ → **He is ten years old.** অথবা শুধু **He is ten.**`,
      rules: [
        { formula: 'subject + am / is / are + place (in / on / at …)', note: 'জায়গা বোঝাতে।' },
        { formula: 'I am hungry / thirsty / cold / late / twenty', note: 'বাংলার "আমার…" ইংরেজিতে I am + বিশেষণ।' },
        { formula: 'I am twenty. / I am twenty years old.', note: 'বয়সে have নয়; years বললে old লাগে।' },
      ],
      examples: [
        ex('বইটা টেবিলের ওপর আছে।', 'The book is on the table.', 'জায়গা — is on।'),
        ex('মা বাড়িতে আছেন।', 'Mother is at home.'),
        ex('আমার খিদে পেয়েছে।', 'I am hungry.', '"আমার" থেকে I am।'),
        ex('আমার বয়স কুড়ি।', 'I am twenty years old.', 'বয়সে am, have নয়।'),
        ex('ওর কুকুরে ভয়।', 'He is afraid of dogs.', 'ভয় — is afraid of।'),
        ex('দোকানটা আজ বন্ধ।', 'The shop is closed today.', 'অবস্থা — is।'),
      ],
      translate: [
        { bn: 'আমার খিদে পেয়েছে।', en: 'I am hungry.', literal: 'My hunger has come.', note: 'অনুভূতি — I am + বিশেষণ।' },
        { bn: 'আমার বয়স কুড়ি।', en: 'I am twenty.', literal: 'I have twenty years.', note: 'বয়সে am।' },
        { bn: 'আমার অফিস সল্টলেকে।', en: 'My office is in Salt Lake.' },
        { bn: 'বাচ্চারা স্কুলে।', en: 'The children are at school.' },
      ],
      rightWrong: [
        { wrong: 'I have twenty years.', right: 'I am twenty years old.', why: 'বয়সে am, আর years-এর পরে old।' },
        { wrong: 'My hunger has come.', right: 'I am hungry.', why: 'খিদে — I am hungry, আক্ষরিক অনুবাদ নয়।' },
        { wrong: 'The keys on the table.', right: 'The keys are on the table.', why: 'জায়গা বোঝাতেও ক্রিয়া are লাগে।' },
      ],
      mistakes: [
        { title: '"আমার" থেকে My বা I have', body: '**I have thirst. My cold is coming.** ✗ — ইংরেজিতে **I am thirsty. I am cold.** অনুভূতি মানুষের অবস্থা, তাই am।' },
        { title: 'I am cold বনাম I have a cold', body: '**I am cold** = আমার শীত করছে। **I have a cold** = আমার সর্দি হয়েছে। অর্থ গুলিয়ো না।' },
      ],
      realLife: 'ফোনে বাড়ির খবর দিতে: **"I am fine. Baba is at the office and Ma is at home. The children are at school. We are all well."**',
      revision: [
        'জায়গা: কর্তা + is / are + in / on / at।',
        'খিদে, তেষ্টা, ভয়, ঠান্ডা — I am + বিশেষণ।',
        'বয়স: I am twenty (years old) — have নয়।',
        'I am cold (শীত) আর I have a cold (সর্দি) আলাদা।',
      ],
      items: [
        q('mcq', 1, 'be.place_condition', { prompt: { bn: '"আমার খিদে পেয়েছে।" — কোনটি?' }, options: ['I have hunger.', 'I am hungry.', 'My hunger has come.'], answer: 1, whyWrong: ['ইংরেজিতে এভাবে বলে না।', null, 'আক্ষরিক অনুবাদ — অর্থহীন।'] }, 'অনুভূতি — I am + বিশেষণ।'),
        q('mcq', 1, 'be.place_condition', { prompt: { en: 'The keys ___ on the table.', bn: 'ঠিক শব্দ বাছো।' }, options: ['is', 'are', 'am'], answer: 1, whyWrong: ['keys বহুবচন।', null, 'am শুধু I-এর সঙ্গে।'] }, 'বহুবচন — are।'),
        q('mcq', 2, 'be.place_condition', { prompt: { bn: '"আমার বয়স কুড়ি।" — কোনটি?' }, options: ['I have twenty years.', 'I am twenty years.', 'I am twenty years old.'], answer: 2, whyWrong: ['বয়সে have নয়।', 'years বললে old লাগে।', null] }, 'বয়সে am, years-এর পরে old।'),
        q('mcq', 2, 'be.place_condition', { prompt: { bn: '"ওর কুকুরে ভয়।" — কোনটি সবচেয়ে স্বাভাবিক?' }, options: ['He is afraid of dogs.', 'He has fear from dogs.', 'His fear is dogs.'], answer: 0, whyWrong: [null, 'অস্বাভাবিক, অব্যয়ও ভুল।', 'আক্ষরিক অনুবাদ।'] }, 'is afraid of — এই ছাঁচ।'),
        q('mcq', 3, 'be.place_condition', { prompt: { bn: '"আমার সর্দি হয়েছে।" — কোনটি?' }, options: ['I am cold.', 'I have a cold.', 'I am a cold.'], answer: 1, whyWrong: ['এর মানে শীত করছে।', null, 'অর্থহীন।'] }, 'সর্দি — have a cold।'),
        q('mcq', 3, 'be.place_condition', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['The children at school.', 'The children are at school.', 'The children is at school.'], answer: 1, whyWrong: ['ক্রিয়া নেই।', null, 'children বহুবচন।'] }, 'জায়গা — are at।'),
        q('fill', 1, 'be.place_condition', { prompt: { en: 'How ___ you? — I am fine.', bn: '"কেমন আছ?"' }, accept: ['are'] }, 'you-এর সঙ্গে সবসময় are।'),
        q('fill', 2, 'be.place_condition', { prompt: { en: 'I am ___. Can I have some water?', bn: '"আমার তেষ্টা পেয়েছে।"' }, accept: ['thirsty'] }, 'তেষ্টা — thirsty।'),
        q('error', 2, 'be.place_condition', { prompt: TAP, segments: ['My office', 'in', 'Salt Lake.'], wrong: 1, fix: 'is in' }, 'জায়গাতেও is লাগে।'),
        q('error', 3, 'be.place_condition', { prompt: TAP, segments: ['My brother', 'has fifteen years', 'now.'], wrong: 1, fix: 'is fifteen years old' }, 'বয়সে is, years-এর পরে old।'),
        q('correct', 2, 'be.place_condition', { prompt: { en: 'I have hunger.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['I am hungry.'] }, 'অনুভূতি — I am hungry।'),
        q('translate', 2, 'be.place_condition', { prompt: { bn: 'আমার বয়স কুড়ি।' }, accept: ['I am twenty.', 'I am twenty years old.', 'I am 20.', 'I am 20 years old.'] }, 'বয়সে am।'),
        q('translate', 3, 'be.place_condition', { prompt: { bn: 'মা বাড়িতে আছেন, বাবা অফিসে।' }, accept: ['Mother is at home and father is at the office.', 'Ma is at home and Baba is at the office.', 'Mother is at home and father is in the office.', 'My mother is at home and my father is at the office.', 'My mother is at home and my father is in the office.', 'Mother is at home and father is at office.'] }, 'জায়গা — is at।'),
      ],
    }),

    // ------------------------------------------------------------------------------------------------ Part 3
    part(3, {
      title: { en: 'Am, is, are + -ing', bn: 'Am, is, are + -ing — এখন যা ঘটছে' },
      minutes: 10,
      concepts: ['be.present_ing'],
      learn: 'এখন যা ঘটছে তা বলতে **am / is / are + ক্রিয়া-ing**: I **am reading**. She **is cooking**. They **are playing**. এখানে am / is / are সাহায্যকারী, আসল কাজটা -ing ক্রিয়ায়। দুটো ভুল সবচেয়ে বেশি: am / is / are বাদ দেওয়া (She cooking ✗) আর -ing বাদ দেওয়া (She is cook ✗)। L2-03-এ এই কাল বিস্তারিত শিখেছ; এখানে শুধু am / is / are-এর ভূমিকাটা পাকা করা।',
      why: 'বাংলার "করছি / করছে / করছ" সব -ing দিয়ে বলতে হয়, আর বাঙালি ছাত্রছাত্রীরা প্রায়ই "I going", "He is go" লেখে। আবার একই বাক্যে is দু\'বার আসে না, আর না-বাচক ও প্রশ্নে এই is-ই কাজে লাগে। ফোনে, চিঠিতে আর বর্ণনামূলক লেখায় ("Children are playing in the field…") এই ছাঁচ সবচেয়ে বেশি লাগে।',
      concept: `**দুটো অংশ, দুটোই চাই:**
She **is** + **cooking**
(সাহায্যকারী) + (ক্রিয়া-ing)

| বাংলা | ইংরেজি |
|---|---|
| আমি পড়ছি। | I **am reading**. |
| সে রান্না করছে। | She **is cooking**. |
| ওরা খেলছে। | They **are playing**. |

**না-বাচক:** She is **not** cooking.
**প্রশ্ন:** **Is** she cooking?

**দুই রকম is — চিনে নাও:**
- She **is** a cook. → is মূল ক্রিয়া (সে রাঁধুনি)।
- She **is cooking**. → is সাহায্যকারী (সে রান্না করছে)।`,
      explain: `**ঠিক ও ভুল পাশাপাশি:**

| ✗ ভুল | কেন | ✓ ঠিক |
|---|---|---|
| I going to school. | am নেই | I **am going** to school. |
| He is go to school. | -ing নেই | He **is going** to school. |
| They is playing. | they-এর সঙ্গে are | They **are** playing. |
| She is cooks. | s নয়, -ing | She **is cooking**. |
| I am knowing him. | know -ing হয় না | I **know** him. |

**কোন ক্রিয়া -ing নেয় না (L2-03):** know, like, love, want, need, believe, understand, belong — এগুলো অবস্থা, কাজ নয়। "আমি ওকে চিনি" → I **know** him (I am knowing ✗)।

**-ing বানানের তিন নিয়ম (L1-03):**
- e বাদ: write → writ**ing**, come → com**ing**
- শেষ ব্যঞ্জন দু\'বার: run → ru**nn**ing, sit → si**tt**ing
- ie → y: lie → l**y**ing, die → d**y**ing

**am / is / are + -ing ভবিষ্যতের পরিকল্পনাতেও:** I **am leaving** tomorrow. (আমি কাল যাচ্ছি — ঠিক করা আছে।)

**মনে রাখার উপায়:** "করছি / করছে" দেখলেই দুটো খোপ ভাবো — [am / is / are] + [ক্রিয়া-ing]; একটাও ফাঁকা রেখো না।

**পরীক্ষার ফাঁদ:** "She is cooks rice." — is আর s একসঙ্গে বসে না: **She is cooking rice** বা **She cooks rice** — কোনটা, সেটা অর্থ দেখে।`,
      rules: [
        { formula: 'subject + am / is / are + verb-ing', note: 'এখন ঘটছে — দুটো অংশই লাগে।' },
        { formula: 'know, like, want, need … → no -ing', note: 'অবস্থা বোঝায় এমন ক্রিয়া -ing নেয় না।' },
      ],
      examples: [
        ex('আমি পড়ছি।', 'I am reading.', 'am আর reading — দুটোই।'),
        ex('সে রান্না করছে।', 'She is cooking.', 'is সাহায্যকারী।'),
        ex('ছেলেরা মাঠে খেলছে।', 'The boys are playing in the field.', 'বহুবচন — are।'),
        ex('বাস আসছে।', 'The bus is coming.', 'come → coming, e বাদ।'),
        ex('সে রান্না করছে না।', 'She is not cooking.', 'না-বাচকে is-এর পরে not।'),
        ex('আমি কাল যাচ্ছি।', 'I am leaving tomorrow.', 'ঠিক করা পরিকল্পনা।'),
      ],
      translate: [
        { bn: 'ছেলেরা মাঠে খেলছে।', en: 'The boys are playing in the field.', literal: 'The boys playing in the field.', note: 'are বাদ দেওয়া যায় না।' },
        { bn: 'বাস আসছে।', en: 'The bus is coming.' },
        { bn: 'তুমি কী করছ?', en: 'What are you doing?' },
        { bn: 'আমি ওকে চিনি।', en: 'I know him.', literal: 'I am knowing him.', note: 'know -ing নেয় না।' },
      ],
      rightWrong: [
        { wrong: 'I going to school.', right: 'I am going to school.', why: 'am বাদ দেওয়া যায় না।' },
        { wrong: 'He is go to the market.', right: 'He is going to the market.', why: 'is-এর পরে ক্রিয়া-ing।' },
        { wrong: 'She is cooks rice.', right: 'She is cooking rice.', why: 'is আর s একসঙ্গে বসে না।' },
      ],
      mistakes: [
        { title: 'Is / am / are বাদ', body: '**They playing. I waiting.** ✗ — -ing একা ক্রিয়া হতে পারে না: **They are playing. I am waiting.**' },
        { title: 'অবস্থার ক্রিয়ায় -ing', body: '**I am wanting tea. She is having two sons.** ভুল — চাওয়া আর থাকা অবস্থা, কাজ নয়: **I want tea. She has two sons.**' },
      ],
      realLife: 'ফোনে কেউ জিজ্ঞেস করলে: **"I am travelling now. The train is running late. I am reaching Howrah at eight."**',
      revision: [
        'এখন ঘটছে: am / is / are + ক্রিয়া-ing।',
        'দুটো অংশই চাই — একটাও বাদ নয়।',
        'is আর s একসঙ্গে নয়: is cooking বা cooks।',
        'know, like, want, need — -ing নয়।',
      ],
      items: [
        q('mcq', 1, 'be.present_ing', { prompt: { bn: '"আমি পড়ছি।" — কোনটি?' }, options: ['I reading.', 'I am reading.', 'I am read.'], answer: 1, whyWrong: ['am নেই।', null, '-ing নেই।'] }, 'am আর reading — দুটোই।'),
        q('mcq', 1, 'be.present_ing', { prompt: { en: 'The boys ___ playing in the field.', bn: 'ঠিক শব্দ বাছো।' }, options: ['is', 'are', 'am'], answer: 1, whyWrong: ['boys বহুবচন।', null, 'am শুধু I-এর সঙ্গে।'] }, 'বহুবচন — are।'),
        q('mcq', 2, 'be.present_ing', { prompt: { bn: 'কোন বাক্যটি ঠিক?' }, options: ['She is cooks rice.', 'She cooking rice.', 'She is cooking rice.'], answer: 2, whyWrong: ['is আর s একসঙ্গে নয়।', 'is নেই।', null] }, 'is + ক্রিয়া-ing।'),
        q('mcq', 2, 'be.present_ing', { prompt: { bn: '"আমি ওকে চিনি।" — কোনটি?' }, options: ['I am knowing him.', 'I know him.', 'I knowing him.'], answer: 1, whyWrong: ['know -ing নেয় না।', null, 'ক্রিয়া অসম্পূর্ণ।'] }, 'know — অবস্থা, -ing নয়।'),
        q('mcq', 3, 'be.present_ing', { prompt: { en: 'She is a cook.', bn: 'এখানে is কী কাজ করছে?' }, options: ['মূল ক্রিয়া (সে রাঁধুনি)', 'সাহায্যকারী (সে রান্না করছে)', 'বহুবচনের চিহ্ন'], answer: 0, whyWrong: [null, '-ing নেই, তাই সাহায্যকারী নয়।', 'is বহুবচন নয়।'] }, 'is + বিশেষ্য — মূল ক্রিয়া।'),
        q('mcq', 3, 'be.present_ing', { prompt: { bn: '"ওরা বসে আছে।" (এখন বসছে / বসে) — কোনটি?' }, options: ['They are siting.', 'They are sitting.', 'They are sit.'], answer: 1, whyWrong: ['sit → sitting, t দু\'বার।', null, '-ing নেই।'] }, 'sit থেকে sitting — t দু\'বার।'),
        q('fill', 1, 'be.present_ing', { prompt: { en: 'The bus is ___. (come)', bn: '"বাস আসছে।"' }, accept: ['coming'] }, 'come → coming, e বাদ।'),
        q('fill', 2, 'be.present_ing', { prompt: { en: 'What ___ you doing?', bn: '"তুমি কী করছ?"' }, accept: ['are'] }, 'you-এর সঙ্গে সবসময় are।'),
        q('error', 2, 'be.present_ing', { prompt: TAP, segments: ['He', 'is go', 'to the market.'], wrong: 1, fix: 'is going' }, 'is-এর পরে ক্রিয়া-ing।'),
        q('error', 3, 'be.present_ing', { prompt: TAP, segments: ['I', 'am wanting', 'a cup of tea.'], wrong: 1, fix: 'want' }, 'want -ing নেয় না।'),
        q('correct', 2, 'be.present_ing', { prompt: { en: 'They playing cricket.', bn: 'বাক্যটি ঠিক করে লেখো।' }, accept: ['They are playing cricket.'] }, 'are লাগবে।'),
        q('order', 2, 'be.present_ing', { prompt: { bn: 'সাজাও: "ছেলেরা মাঠে খেলছে।"' }, answer: ['The boys', 'are', 'playing', 'in the field.'] }, 'কর্তা + are + -ing + জায়গা।'),
        q('translate', 3, 'be.present_ing', { prompt: { bn: 'মা রান্নাঘরে রান্না করছেন।' }, accept: ['Mother is cooking in the kitchen.', 'My mother is cooking in the kitchen.', 'Mother is cooking in the kitchen now.', 'My mother is cooking in the kitchen now.', 'Ma is cooking in the kitchen.'] }, 'is + cooking + জায়গা।'),
      ],
    }),
  ],
};
