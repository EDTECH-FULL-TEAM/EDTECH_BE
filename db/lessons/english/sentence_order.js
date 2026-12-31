'use strict';

const t = (en, bn) => ({ en, bn });

// A worked example: the jumbled lines stay in English in both languages.
const ex = (lines, options, steps, answer) => ({
  question: {
    en: `Arrange in the correct order.\n\n${lines}\n\nOptions: ${options}`,
    bn: `সঠিক ক্রমে সাজাও।\n\n${lines}\n\nOptions: ${options}`,
  },
  steps,
  answer,
});

module.exports = {
  subject: 'english',
  topic: 'sentence_order',
  title: { en: 'Sentence Order (Para Jumbles)', bn: 'বাক্য সাজানো (Para Jumbles)' },
  emoji: '🧩',
  intro: {
    en: 'In sentence order questions the sentences of a short paragraph are mixed up, and you put them back in the right order. It is like arranging the steps of a recipe or the events of your day.',
    bn: 'Sentence order প্রশ্নে একটা ছোট অনুচ্ছেদের বাক্যগুলো এলোমেলো থাকে, আর তোমাকে সেগুলো ঠিক ক্রমে সাজাতে হয়। ঠিক যেমন রান্নার ধাপ বা সারাদিনের ঘটনা পরপর সাজানো।',
  },
  levels: [
    {
      level: 'basic',
      sections: [
        {
          heading: t('What the question looks like', 'প্রশ্নটা কেমন হয়'),
          body: {
            en: `You get four sentences marked **A, B, C, D** in a wrong order:

A. Then he went to the office.
B. Ramu woke up at six.
C. After that, he ate breakfast.
D. He reached there at nine.

The options are letter orders such as **BCAD**. BCAD means: first B, then C, then A, then D.

Read it in that order: *Ramu woke up at six. After that, he ate breakfast. Then he went to the office. He reached there at nine.* Now it makes sense.

You do not have to write English. You only have to find **which sentence comes before which**.`,
            bn: `তোমাকে **A, B, C, D** চিহ্ন দেওয়া চারটে বাক্য ভুল ক্রমে দেওয়া হয়:

A. Then he went to the office.
B. Ramu woke up at six.
C. After that, he ate breakfast.
D. He reached there at nine.

Option-এ থাকে অক্ষরের ক্রম, যেমন **BCAD**। BCAD মানে: আগে B, তারপর C, তারপর A, শেষে D।

সেই ক্রমে পড়ো: *Ramu woke up at six. After that, he ate breakfast. Then he went to the office. He reached there at nine.* (রামু ছটায় উঠল। তারপর জলখাবার খেল। তারপর অফিস গেল। সেখানে নটায় পৌঁছল।) এবার মানে দাঁড়াল।

তোমাকে ইংরেজি লিখতে হবে না। শুধু বের করতে হবে **কোন বাক্য কোনটার আগে বসে**।`,
          },
        },
        {
          heading: t('Find the opening sentence', 'প্রথম বাক্যটা খোঁজো'),
          body: {
            en: `The first sentence can be understood **on its own**. It usually **introduces** a person, place or thing.

It normally does **not** begin with:
- *He, She, It, They, This, That* (who are they?)
- *But, So, Then, Therefore, However, Also* (after what?)

✓ *There is a big pond in our village.* (a good start)
✗ *It never dries up.* (what is "it"?)
✗ *So many people bathe there.* (where is "there"? "so" after what?)`,
            bn: `প্রথম বাক্যটা **একা পড়লেই বোঝা যায়**। সাধারণত সেটা কোনো মানুষ, জায়গা বা জিনিসের **পরিচয়** দেয়।

সাধারণত সেটা এই শব্দ দিয়ে শুরু হয় **না**:
- *He, She, It, They, This, That* (কে? কোনটা?)
- *But, So, Then, Therefore, However, Also* (কীসের পরে?)

✓ *There is a big pond in our village.* (আমাদের গ্রামে একটা বড় পুকুর আছে: ভালো শুরু)
✗ *It never dries up.* ("it" কী?)
✗ *So many people bathe there.* ("there" কোথায়? "so" কীসের পরে?)`,
          },
        },
        {
          heading: t('Pronoun links: noun first, pronoun later', 'Pronoun-এর সূত্র: আগে নাম, পরে সর্বনাম'),
          body: {
            en: `A **pronoun** is a word used instead of a name: *he, she, it, they, him, her, them, its, their*.

The name must come **first**, the pronoun **after** it.

| Pronoun | Stands for |
|---|---|
| he / him / his | one man or boy |
| she / her | one woman or girl |
| it / its | one thing or animal |
| they / them / their | many people or things |

*Rahim bought a fan. **It** was costly.* → "It" = the fan, so the fan sentence is first.`,
            bn: `**Pronoun** (সর্বনাম) নামের বদলে বসে: *he, she, it, they, him, her, them, its, their*।

নাম আসে **আগে**, pronoun আসে তার **পরে**।

| Pronoun | কার বদলে | বাংলা |
|---|---|---|
| he / him / his | একজন পুরুষ বা ছেলে | সে (ছেলে), তাকে, তার |
| she / her | একজন মহিলা বা মেয়ে | সে (মেয়ে), তাকে, তার |
| it / its | একটা জিনিস বা প্রাণী | এটা, সেটা, এর |
| they / them / their | অনেক মানুষ বা জিনিস | তারা, তাদের |

*Rahim bought a fan. **It** was costly.* → "It" মানে পাখা, তাই পাখার বাক্যটা আগে।`,
          },
        },
        {
          heading: t('Article links: "a" first, "the" later', 'Article-এর সূত্র: আগে "a", পরে "the"'),
          body: {
            en: `**a / an** is used when we mention something **for the first time**.
**the** is used when the listener **already knows** which one.

*I saw **a** dog near the gate. **The** dog was hungry.*

So a sentence with *a man* comes before a sentence with *the man*.

The same idea works with *this, that, these, such*: *this man, that day, these vegetables, such cases* all need something said **before**.

Careful: some things take *the* from the start (*the sun, the government, the office*). Do not judge only by "the"; check whether the same thing appeared with "a".`,
            bn: `প্রথমবার কোনো কিছুর কথা বললে **a / an** বসে।
শ্রোতা **আগে থেকে জানলে** কোনটার কথা হচ্ছে, তখন **the** বসে।

*I saw **a** dog near the gate. **The** dog was hungry.* (গেটের কাছে একটা কুকুর দেখলাম। কুকুরটা ক্ষুধার্ত ছিল।)

তাই *a man*-ওয়ালা বাক্য *the man*-ওয়ালা বাক্যের আগে বসে।

*this, that, these, such*-এর বেলাতেও তাই: *this man, that day, these vegetables, such cases* বললে **আগে** কিছু বলা থাকতে হবে।

সাবধান: কিছু জিনিসে শুরু থেকেই *the* বসে (*the sun, the government, the office*)। শুধু "the" দেখে ঠিক করো না; দেখো ওই জিনিসটাই আগে "a" দিয়ে এসেছে কি না।`,
          },
        },
        {
          heading: t('Time words', 'সময়ের শব্দ'),
          body: {
            en: `| Word | Where it sits |
|---|---|
| first, at first | start of the steps |
| then, next | middle |
| after that, afterwards | middle |
| later | after an earlier event |
| meanwhile | while another thing goes on |
| finally, at last, in the end | end |

Also look at **clock times and dates**: *at six* before *at nine*; *Monday* before *Tuesday*; *earlier* before *now*.`,
            bn: `| শব্দ | বাংলা মানে | কোথায় বসে |
|---|---|---|
| first, at first | প্রথমে | ধাপের শুরুতে |
| then, next | তারপর | মাঝে |
| after that, afterwards | তার পরে | মাঝে |
| later | পরে | আগের কোনো ঘটনার পরে |
| meanwhile | এর মধ্যে | আরেকটা কাজ চলার সময় |
| finally, at last, in the end | শেষে | একদম শেষে |

**ঘড়ির সময় আর তারিখও** দেখো: *at six* আগে, *at nine* পরে; *Monday* আগে, *Tuesday* পরে; *earlier* আগে, *now* পরে।`,
          },
        },
      ],
      examples: [
        ex('A. It gives us milk.\nB. My uncle has a cow.\nC. We make curd from that milk.\nD. We eat the curd with rice.', 'ABCD / BACD / BCAD / CDBA', [
          t('"My uncle has a cow" introduces the cow, so B is first.', '"My uncle has a cow" দিয়ে গরুর পরিচয়, তাই B প্রথম।'),
          t('"It" in A is the cow: BA.', 'A-র "It" মানে গরু: তাই BA।'),
          t('"that milk" (C) needs A; "the curd" (D) needs C.', 'C-র "that milk" বুঝতে A লাগে; D-র "the curd" বুঝতে C লাগে।'),
        ], t('**BACD**', 'সঠিক ক্রম **BACD**: কাকার গরুর দুধ থেকে দই হয়, তা ভাতের সঙ্গে খাই।')),
        ex('A. The bag was very heavy.\nB. Mina saw an old man with a bag.\nC. So she offered to carry it for him.\nD. He thanked her warmly.', 'BACD / ABCD / CBAD / BDAC', [
          t('B says "an old man with a bag" for the first time.', 'B-তেই প্রথমবার "an old man with a bag" এসেছে।'),
          t('"The bag" (A) follows "a bag".', '"a bag"-এর পরে A-র "The bag"।'),
          t('"So" (C) is the result of the heavy bag, and the thanks (D) come after the help.', 'C-র "So" ভারী ব্যাগের ফল, আর D-র ধন্যবাদ সাহায্যের পরে।'),
        ], t('**BACD**', 'সঠিক ক্রম **BACD**: মিনা বৃদ্ধের ভারী ব্যাগ বয়ে দিতে চাইল।')),
        ex('A. After peeling them, she boiled them in water.\nB. Next, she peeled them.\nC. First, Rupa washed some potatoes.\nD. Finally, she mashed the soft potatoes with salt.', 'CABD / CBAD / ACBD / CADB', [
          t('"First" and the name Rupa put C at the start.', '"First" আর Rupa নাম থাকায় C প্রথম।'),
          t('"Next, she peeled them" (B) comes right after washing.', 'ধোয়ার পরেই "Next" দিয়ে খোসা ছাড়ানো (B)।'),
          t('"After peeling them" (A) needs B before it; "Finally" mashes the soft, boiled potatoes.', 'A-র "After peeling them" বুঝতে আগে B লাগে; শেষে "Finally" দিয়ে নরম সেদ্ধ আলু মাখা (D)।'),
        ], t('**CBAD**', 'সঠিক ক্রম **CBAD**: ধোয়া, খোসা ছাড়ানো, সেদ্ধ, তারপর মাখা।')),
        ex('A. The park is open till eight in the evening.\nB. There is a small park behind our office.\nC. After that hour, a guard locks its gate.\nD. Many of us sit there after work.', 'BACD / BDAC / ABCD / DBAC', [
          t('"There is a small park" introduces it: B first.', '"There is a small park" দিয়ে পরিচয়: B প্রথম।'),
          t('"that hour" (C) means eight o\'clock, so AC stay together.', 'C-র "that hour" মানে আটটা, তাই AC পাশাপাশি।'),
          t('D says "there" (the park). It cannot split AC, so it comes before A: B D A C.', 'D-র "there" মানে পার্ক। AC ভাঙা যায় না, তাই D বসে A-র আগে: B D A C।'),
        ], t('**BDAC**', 'সঠিক ক্রম **BDAC**: অফিসের পেছনের পার্কে আমরা বসি, আটটার পর গেট বন্ধ হয়।')),
        ex('A. He repaired it in ten minutes.\nB. Our water pump stopped working on Sunday.\nC. My father called a mechanic.\nD. Then we paid him two hundred rupees.', 'BCAD / CBAD / BACD / BCDA', [
          t('The problem comes first: B.', 'আগে সমস্যা: B।'),
          t('Calling a mechanic (C) is the answer to the problem; "He" in A is the mechanic.', 'সমস্যার উত্তরে মিস্ত্রি ডাকা (C); A-র "He" সেই মিস্ত্রি।'),
          t('Payment with "Then" comes after the repair.', '"Then" দিয়ে টাকা দেওয়া সারানোর পরে।'),
        ], t('**BCAD**', 'সঠিক ক্রম **BCAD**: পাম্প খারাপ, মিস্ত্রি সারাল, টাকা দিলাম।')),
        ex('A. She keeps it in a red box.\nB. Every night she takes the box out and counts the money.\nC. Sumi saves a little money every day.\nD. The box is under her bed.', 'CADB / CABD / ACDB / CBAD', [
          t('C introduces Sumi and the money.', 'C-তে Sumi আর টাকার পরিচয়।'),
          t('"it" (A) is the money; "a red box" appears first here.', 'A-র "it" মানে টাকা; "a red box" প্রথম এখানে।'),
          t('"The box is under her bed" (D) tells where, and "takes the box out" (B) needs that place.', 'D বলছে বাক্সটা কোথায়, আর "takes the box out" (B) সেই জায়গা থেকে।'),
        ], t('**CADB**', 'সঠিক ক্রম **CADB**: সুমি টাকা বাক্সে জমায়, রাতে বের করে গোনে।')),
      ],
    },
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Connectors and their Bengali meanings', 'Connector আর তাদের বাংলা মানে'),
          body: {
            en: `A **connector** joins a sentence to the one **before** it. So a sentence that begins with a connector is rarely first.

| Connector | What must come before |
|---|---|
| and, also, moreover, besides | a similar point |
| but, yet, however | an opposite idea |
| so, therefore, thus, hence | a cause |
| as a result, consequently | a cause |
| for example, for instance | a general statement |
| instead | something not done |
| otherwise | an advice or condition |
| meanwhile | something that takes time |
| indeed, in fact | a claim to support or correct |`,
            bn: `**Connector** একটা বাক্যকে তার **আগের** বাক্যের সঙ্গে জোড়ে। তাই connector দিয়ে শুরু হওয়া বাক্য প্রায় কখনো প্রথম হয় না।

| Connector | বাংলা | আগে কী থাকা চাই |
|---|---|---|
| and, also, moreover, besides | এছাড়া, তার ওপর | একই ধরনের কথা |
| but, yet, however | কিন্তু, তবে | উল্টো কোনো কথা |
| so, therefore, thus, hence | তাই, সেইজন্য | কারণ |
| as a result, consequently | ফলে | কারণ |
| for example, for instance | যেমন, উদাহরণ হিসেবে | একটা সাধারণ কথা |
| instead | তার বদলে | যেটা করা হল না |
| otherwise | না হলে | উপদেশ বা শর্ত |
| meanwhile | এর মধ্যে | সময় লাগে এমন কাজ |
| indeed, in fact | সত্যি বলতে, আসলে | যে কথাকে সমর্থন বা শোধরানো হচ্ছে |`,
          },
        },
        {
          heading: t('Cause and effect', 'কারণ আর ফল'),
          body: {
            en: `The **cause** comes before the sentence that says *so* or *therefore*.

*It rained all night.* → *So the roads were full of water.* → *Therefore the school was closed.*

But watch for *because* and *for*: here the reason is inside the same sentence or comes **after** the fact.

*He was late. The reason was a flat tyre.* (fact first, reason next)

Ask of each pair: **what happened first?** Water cannot collect before rain.`,
            bn: `যে বাক্যে *so* বা *therefore* আছে, তার আগে **কারণ** থাকে।

*It rained all night.* → *So the roads were full of water.* → *Therefore the school was closed.* (সারারাত বৃষ্টি → রাস্তায় জল → স্কুল বন্ধ)

কিন্তু *because* আর *for* খেয়াল করো: সেখানে কারণটা একই বাক্যে থাকে বা ঘটনার **পরে** আসে।

*He was late. The reason was a flat tyre.* (আগে ঘটনা, পরে কারণ)

প্রতিটা জোড়ায় জিজ্ঞেস করো: **কোনটা আগে ঘটেছে?** বৃষ্টির আগে জল জমতে পারে না।`,
          },
        },
        {
          heading: t('General statement, then example', 'আগে সাধারণ কথা, পরে উদাহরণ'),
          body: {
            en: `A paragraph often goes from **wide to narrow**:

1. *Many things around us waste electricity.* (general)
2. *For example, a fan left on in an empty room uses power for nothing.* (example)

*For example*, *for instance*, *take the case of* always come **after** the general idea. Words like *such things*, *these habits* that sum up the examples come **after** the examples.`,
            bn: `অনুচ্ছেদ অনেক সময় **বড় কথা থেকে ছোট কথায়** যায়:

1. *Many things around us waste electricity.* (সাধারণ কথা: অনেক জিনিস বিদ্যুৎ নষ্ট করে)
2. *For example, a fan left on in an empty room uses power for nothing.* (উদাহরণ: ফাঁকা ঘরে চলা পাখা)

*For example*, *for instance*, *take the case of* সবসময় সাধারণ কথার **পরে** আসে। আর উদাহরণগুলোকে একসঙ্গে ধরা *such things*, *these habits* আসে উদাহরণের **পরে**।`,
          },
        },
        {
          heading: t('Full name first, short name later', 'আগে পুরো নাম, পরে ছোট নাম'),
          body: {
            en: `- *Mr. Anil Sen joined our office.* → *Sen is very punctual.*
- *The Employees' Provident Fund (EPF)* → later only *the fund* or *EPF*
- *a doctor named Jenner* → later *Jenner* or *the doctor*

The sentence that **explains** who someone is comes before the sentence that uses only the short name. Years also help: 1947 comes before 1950.`,
            bn: `- *Mr. Anil Sen joined our office.* → *Sen is very punctual.*
- *The Employees' Provident Fund (EPF)* → পরে শুধু *the fund* বা *EPF*
- *a doctor named Jenner* → পরে *Jenner* বা *the doctor*

যে বাক্য **পরিচয় দেয়** লোকটা কে, সেটা শুধু ছোট নাম-ওয়ালা বাক্যের আগে বসে। সালও সাহায্য করে: 1947 আগে, 1950 পরে।`,
          },
        },
        {
          heading: t('The closing sentence', 'শেষ বাক্যটা চেনো'),
          body: {
            en: `The last sentence often:
- gives a **result**: *Since then, ...*, *Today ...*
- gives **advice**: *Therefore we should ...*
- **sums up**: *Thus ...*, *In short ...*
- shows a **feeling** at the end: *We were all very happy.*

Finding the last sentence is as useful as finding the first: it removes wrong options at once.`,
            bn: `শেষ বাক্য সাধারণত:
- **ফল** জানায়: *Since then, ...*, *Today ...*
- **উপদেশ** দেয়: *Therefore we should ...*
- **সারকথা** বলে: *Thus ...*, *In short ...*
- শেষের **অনুভূতি** জানায়: *We were all very happy.*

শেষ বাক্য খুঁজে পাওয়া প্রথম বাক্যের মতোই কাজের: সঙ্গে সঙ্গে ভুল option বাদ পড়ে।`,
          },
        },
      ],
      examples: [
        ex('A. However, the shop was closed.\nB. Instead, I bought the medicine from another shop.\nC. I went to our usual medicine shop at night.\nD. It was a little costlier there.', 'CABD / CBAD / ACBD / CADB', [
          t('C starts: no connector, and it tells where I went.', 'C-তে connector নেই, আর কোথায় গেলাম বলছে: তাই প্রথম।'),
          t('"However" (A) is the problem; "Instead" (B) is what I did because of it.', 'A-র "However" বাধা; B-র "Instead" তার বদলে যা করলাম।'),
          t('"there" (D) means the other shop, so D follows B.', 'D-র "there" মানে অন্য দোকান, তাই B-র পরে D।'),
        ], t('**CABD**', 'সঠিক ক্রম **CABD**: চেনা দোকান বন্ধ, অন্য দোকানে একটু বেশি দামে ওষুধ কিনলাম।')),
        ex('A. For instance, it lets him fill in a form from home.\nB. A mobile phone helps a villager in many ways.\nC. Such help saves him a long trip to the town.\nD. It can also show him the price of crops.', 'BADC / BDCA / ABDC / BACD', [
          t('B is the general statement: first.', 'B সাধারণ কথা: প্রথম।'),
          t('"For instance" (A) gives the first example; "also" (D) adds the second.', 'A-র "For instance" প্রথম উদাহরণ; D-র "also" দ্বিতীয়।'),
          t('"Such help" (C) sums up both, so it is last.', 'C-র "Such help" দুটোকেই ধরে, তাই শেষে।'),
        ], t('**BADC**', 'সঠিক ক্রম **BADC**: ফোন গ্রামের মানুষকে নানা ভাবে সাহায্য করে, শহরে যাওয়া বাঁচে।')),
        ex('A. As a result, many bags of onions rotted.\nB. The traders had stored them in a damp godown.\nC. Onion prices therefore went up in the market.\nD. A large stock of onions arrived in the town last month.', 'DBAC / DABC / BDAC / DBCA', [
          t('D brings the onions in for the first time.', 'D-তেই পেঁয়াজের কথা প্রথম।'),
          t('"them" (B) means the onions; "As a result" (A) follows the damp store.', 'B-র "them" পেঁয়াজ; A-র "As a result" স্যাঁতসেঁতে গুদামের ফল।'),
          t('"therefore" (C): prices rise because bags rotted.', 'C-র "therefore": পচে গেছে বলে দাম বাড়ল।'),
        ], t('**DBAC**', 'সঠিক ক্রম **DBAC**: স্যাঁতসেঁতে গুদামে পেঁয়াজ পচে দাম বাড়ল।')),
        ex('A. Sharma then showed me where to sign.\nB. On my first day, I met Mr. Vinod Sharma, the head clerk.\nC. After I had signed, he took me to my table.\nD. He asked me to fill in a joining report.', 'BDAC / BADC / DBAC / BDCA', [
          t('The full name "Mr. Vinod Sharma" (B) comes before "Sharma" (A).', 'পুরো নাম "Mr. Vinod Sharma" (B) আগে, "Sharma" (A) পরে।'),
          t('"then showed me where to sign" (A) needs the report of D, so D comes before A.', 'A-তে কোথায় সই করতে হবে দেখাল; তার জন্য D-র report আগে চাই।'),
          t('"After I had signed" (C) is last.', '"After I had signed" (C) শেষে।'),
        ], t('**BDAC**', 'সঠিক ক্রম **BDAC**: প্রথম দিনে বড়বাবু report ভরতে দিলেন, সই করার পর টেবিল দেখালেন।')),
        ex('A. Otherwise the milk may turn bad.\nB. Milk spoils quickly in summer.\nC. After boiling it, keep it in a cool place.\nD. So boil it as soon as you bring it home.', 'BDCA / BCDA / DCAB / BDAC', [
          t('B is the general fact: first.', 'B সাধারণ তথ্য: প্রথম।'),
          t('"So boil it" (D) is the advice from that fact; "After boiling it" (C) follows.', 'D-র "So" সেই তথ্য থেকে উপদেশ; তারপর C-র "After boiling it"।'),
          t('"Otherwise" (A) warns what happens if you do not follow C: last.', 'A-র "Otherwise" না মানলে কী হবে: শেষে।'),
        ], t('**BDCA**', 'সঠিক ক্রম **BDCA**: গরমে দুধ তাড়াতাড়ি নষ্ট হয়, তাই ফুটিয়ে ঠান্ডা জায়গায় রাখো।')),
        ex('A. In it, he asked for a new ledger.\nB. The officer approved the request the same day.\nC. Our cashier wrote a short note to the officer.\nD. The ledger reached us on Friday.', 'CABD / CBAD / ACBD / CADB', [
          t('"a short note" (C) comes before "In it" (A).', '"a short note" (C) আগে, "In it" (A) পরে।'),
          t('"the request" (B) is the asking in A.', 'B-র "the request" মানে A-তে চাওয়া জিনিস।'),
          t('The ledger arrives only after approval.', 'অনুমোদনের পরেই ledger আসে।'),
        ], t('**CABD**', 'সঠিক ক্রম **CABD**: cashier চিঠিতে ledger চাইলেন, অফিসার অনুমোদন দিলেন, শুক্রবার এল।')),
      ],
    },
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Use the options to save time', 'Option দেখে সময় বাঁচাও'),
          body: {
            en: `You do not need to arrange all four from nothing.

1. Look at the **first letters** of the options. If they are only A and C, check only A and C for the opening.
2. Find **one sure pair** (for example *a form* → *the form*). Keep only the options where that pair stands together.
3. Find the **last sentence** if two options are still left.
4. Read the chosen order once from beginning to end.

One sure pair often removes three options in a few seconds. But read the whole order before you mark it.`,
            bn: `চারটেই শূন্য থেকে সাজানোর দরকার নেই।

1. Option-গুলোর **প্রথম অক্ষর** দেখো। শুধু A আর C থাকলে প্রথম বাক্য হিসেবে শুধু এই দুটোই যাচাই করো।
2. **একটা পাকা জোড়া** খোঁজো (যেমন *a form* → *the form*)। যে option-এ জোড়াটা পাশাপাশি আছে, শুধু সেগুলো রাখো।
3. তাও দুটো option থাকলে **শেষ বাক্য** খোঁজো।
4. বাছা ক্রমটা শুরু থেকে শেষ পর্যন্ত একবার পড়ো।

একটা পাকা জোড়া কয়েক সেকেন্ডেই তিনটে option বাদ দিতে পারে। তবে দাগানোর আগে পুরো ক্রমটা পড়ে দেখো।`,
          },
        },
        {
          heading: t('Parts of one sentence (P Q R S)', 'একটা বাক্যের টুকরো (P Q R S)'),
          body: {
            en: `Here **one sentence** is cut into four parts. The beginning and the end are given.

*The boy / P. to school / Q. every day / R. goes / S. by bus / .*

How to solve:
- After the subject (*The boy*) look for the **verb** (*goes*).
- After the verb look for the object or place (*to school*).
- A part ending in **the, a, to, of, in** needs a noun or verb right after it.
- A part ending in **who, which, that** needs the rest of that clause.
- The last part must join the given ending.

Keep pairs such as *not only ... but also*, *so ... that*, *neither ... nor*, *no sooner ... than*.`,
            bn: `এখানে **একটাই বাক্য** চার টুকরো করা থাকে। শুরু আর শেষ দেওয়া থাকে।

*The boy / P. to school / Q. every day / R. goes / S. by bus / .*

কীভাবে করবে:
- কর্তার (*The boy*) পরে **verb** (*goes*) খোঁজো।
- Verb-এর পরে object বা জায়গা (*to school*) খোঁজো।
- যে টুকরো **the, a, to, of, in** দিয়ে শেষ, তার ঠিক পরে noun বা verb চাই।
- যে টুকরো **who, which, that** দিয়ে শেষ, তার পরে সেই অংশের বাকিটা চাই।
- শেষ টুকরোটা দেওয়া সমাপ্তির সঙ্গে জুড়তে হবে।

*not only ... but also*, *so ... that*, *neither ... nor*, *no sooner ... than* জোড়াগুলো মনে রাখো।`,
          },
        },
        {
          heading: t('First and last sentences fixed', 'প্রথম আর শেষ বাক্য দেওয়া থাকলে'),
          body: {
            en: `Sometimes sentences **1** and **6** are given, and you arrange **P, Q, R, S** between them.

- Sentence 1 tells you the **topic**. Which of P Q R S continues it?
- Sentence 6 tells you the **end**. Which of P Q R S leads into it?
- Join sure pairs in the middle.

This type is often easier: you already have two ends.`,
            bn: `কখনো **1** আর **6** নম্বর বাক্য দেওয়া থাকে, আর মাঝের **P, Q, R, S** সাজাতে হয়।

- 1 নম্বর বাক্য **বিষয়** জানায়। P Q R S-এর কোনটা সেটা এগিয়ে নেয়?
- 6 নম্বর বাক্য **শেষটা** জানায়। কোনটা তার ঠিক আগে মানায়?
- মাঝের পাকা জোড়াগুলো জোড়ো।

এই ধরনটা অনেক সময় সহজ: দুটো প্রান্ত আগেই পেয়ে গেছ।`,
          },
        },
      ],
      examples: [
        ex('Beginning: The clerk who\nP. for leave last week\nQ. sent the application\nR. has not yet\nS. received any reply\nEnd: from the office.\n(Arrange P, Q, R, S.)', 'QPRS / PQRS / RSQP / QRSP', [
          t('"The clerk who" needs a verb: Q "sent the application".', '"The clerk who"-র পরে verb চাই: Q "sent the application"।'),
          t('P "for leave last week" completes "the application".', 'P "for leave last week" দরখাস্তটার কথা সম্পূর্ণ করে।'),
          t('"has not yet" (R) takes "received any reply" (S).', 'R "has not yet"-এর পরে S "received any reply"।'),
        ], t('**QPRS**', 'সঠিক ক্রম **QPRS**: ছুটির দরখাস্ত পাঠানো কেরানি এখনো উত্তর পাননি।')),
        ex('1. Our town has a new bus stand.\nP. It now stands beside the old cinema hall.\nQ. The old one stood in the middle of the market.\nR. Buses going there often blocked the road.\nS. To end this trouble, the stand was moved.\n6. The market road is now easy to cross.\n(Arrange P, Q, R, S.)', 'QRSP / PQRS / QSRP / RQSP', [
          t('"The old one" (Q) follows "a new bus stand".', '"a new bus stand"-এর পরে Q-র "The old one"।'),
          t('R gives the trouble, and "this trouble" (S) refers to it.', 'R-এ ঝামেলা, S-এর "this trouble" সেটাই।'),
          t('P "It now stands ..." tells the new place after moving.', 'সরানোর পরে P নতুন জায়গা বলে।'),
        ], t('**QRSP**', 'সঠিক ক্রম **QRSP**: যানজট কমাতে বাস স্ট্যান্ড সরানো হল।')),
        ex('A. This gap, small at first, widens with every year.\nB. Two friends start saving, one at 25 and the other at 35.\nC. By sixty, the early saver is far ahead although both save the same sum each month.\nD. The first has ten extra years in which interest can earn further interest.', 'BDAC / BCDA / ABDC / BADC', [
          t('B introduces the two friends: first.', 'B-তে দুই বন্ধুর পরিচয়: প্রথম।'),
          t('"The first" (D) means the friend who starts at 25.', 'D-র "The first" মানে 25-এ শুরু করা বন্ধু।'),
          t('"This gap" (A) needs the advantage of D, and "By sixty" (C) gives the final result.', 'A-র "This gap" D-র বাড়তি সুবিধা; C-র "By sixty" শেষ ফল।'),
        ], t('**BDAC**', 'সঠিক ক্রম **BDAC**: আগে জমানো শুরু করলে সুদের ওপর সুদে অনেক এগিয়ে থাকা যায়।')),
      ],
    },
  ],
  rules: [
    { label: t('Opening sentence stands alone', 'প্রথম বাক্য একা বোঝা যায়'), explain: t('No *he, it, this, so, but* without an earlier mention.', 'আগে কিছু না বলে *he, it, this, so, but* দিয়ে শুরু হয় না।') },
    { label: t('Noun before pronoun', 'আগে নাম, পরে pronoun'), explain: t('*a fan ... **It** was costly.*', 'আগে জিনিসের নাম, তারপর *it*: *a fan ... **It** was costly.*') },
    { label: t('"a" before "the"', '"a" আগে, "the" পরে'), explain: t('*a dog* first, then *the dog*.', 'প্রথমে *a dog*, পরে *the dog*।') },
    { label: t('Cause before "so / therefore"', 'কারণ আগে, "so / therefore" পরে'), explain: t('*It rained. So the road was wet.*', 'বৃষ্টি হল, তাই রাস্তা ভিজল।') },
    { label: t('Statement before example', 'সাধারণ কথা আগে, উদাহরণ পরে'), explain: t('*for example* never opens a paragraph.', '*for example* দিয়ে অনুচ্ছেদ শুরু হয় না।') },
    { label: t('Full name before short name', 'পুরো নাম আগে, ছোট নাম পরে'), explain: t('*Mr. Anil Sen* first, later *Sen*.', 'প্রথমে *Mr. Anil Sen*, পরে শুধু *Sen*।') },
    { label: t('Time order', 'সময়ের ক্রম'), explain: t('*first → then → after that → finally*', 'প্রথমে → তারপর → তার পরে → শেষে') },
  ],
  tips: [
    t('Find one sure pair first; you do not need the whole order at once.', 'আগে একটা পাকা জোড়া খোঁজো; পুরো ক্রম একবারে বের করতে হবে না।'),
    t('A sentence starting with *However* or *Therefore* is almost never the first.', '*However* বা *Therefore* দিয়ে শুরু হওয়া বাক্য প্রায় কখনো প্রথম হয় না।'),
    t('Two sentences may both look like openers: choose the one that **introduces** the person or thing.', 'দুটো বাক্য প্রথম হওয়ার মতো লাগলে যেটা মানুষ বা জিনিসের **পরিচয়** দেয় সেটা বাছো।'),
    t('Common mistake: picking an order because the first two sentences fit. Check the last two as well.', 'সাধারণ ভুল: প্রথম দুটো মিলল দেখেই উত্তর দেওয়া। শেষ দুটোও মিলিয়ে দেখো।'),
    t('Exam clue: *This, That, These, Such* point back to the sentence just before.', 'পরীক্ষার সূত্র: *This, That, These, Such* ঠিক আগের বাক্যের দিকে ইশারা করে।'),
  ],
};
