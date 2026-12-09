'use strict';

// Chapter lesson: Syllogism. Format: see ../validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });
const F = '```'; // Markdown code fence for the ASCII Venn diagrams

module.exports = {
  subject: 'reasoning',
  topic: 'syllogism',
  title: t('Syllogism', 'সিলোজিজম (ন্যায়বাক্য)'),
  emoji: '⭕',
  intro: t(
    'A syllogism gives you two or three short statements such as "All pens are books" and asks which conclusions must be true. The statements may sound silly, but you must accept them as true and check them with simple circle pictures (Venn diagrams).',
    'সিলোজিজমে "সব কলম বই"-এর মতো দুই-তিনটে ছোটো বিবৃতি দেওয়া থাকে, আর জিজ্ঞেস করা হয় কোন সিদ্ধান্তগুলো অবশ্যই সত্যি। বিবৃতিগুলো শুনতে অদ্ভুত লাগলেও সেগুলোকে সত্যি বলে মেনে নিতে হবে, তারপর সহজ বৃত্তের ছবি (ভেন চিত্র) এঁকে যাচাই করতে হবে।',
  ),
  levels: [
    // ─────────────────────────── BASIC ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('The four kinds of statement', 'চার রকমের বিবৃতি'),
          body: t(
            r`Every syllogism statement is one of these four:

- **All A are B**: every A is inside B. It gives *Some A are B* and *Some B are A*. It does **not** give *All B are A*.
- **No A is B**: A and B never meet. It gives *No B is A*, *Some A are not B* and *Some B are not A*.
- **Some A are B**: at least one A is B. It gives *Some B are A*. Careful: "some" may even be "all", so it does **not** give *Some A are not B*.
- **Some A are not B**: at least one A is outside B. It gives **nothing** new. You cannot turn it around.`,
            r`সিলোজিজমের প্রতিটা বিবৃতি এই চারটের কোনো একটা:

- **সব A হল B**: প্রত্যেকটা A, B-এর ভিতরে। এ থেকে পাই *কিছু A হল B* আর *কিছু B হল A*। কিন্তু *সব B হল A* **পাই না**।
- **কোনো A B নয়**: A আর B কখনও মেলে না। এ থেকে পাই *কোনো B A নয়*, *কিছু A B নয়* আর *কিছু B A নয়*।
- **কিছু A হল B**: অন্তত একটা A, B। এ থেকে পাই *কিছু B হল A*। সাবধান: "কিছু" মানে "সব"-ও হতে পারে, তাই *কিছু A B নয়* **পাই না**।
- **কিছু A B নয়**: অন্তত একটা A, B-এর বাইরে। এ থেকে নতুন **কিছুই** পাই না, উল্টেও লেখা যায় না।`,
          ),
        },
        {
          heading: t('Draw each statement as circles', 'প্রতিটা বিবৃতিকে বৃত্তে আঁকো'),
          body: t(
            r`Think of each word as a circle (a group).

${F}
All A are B    :  (  B   ( A )   )     A circle sits inside B
Some A are B   :  ( A  [A+B]  B )      A and B share a part
No A is B      :  ( A )      ( B )     a gap between them
Some A not B   :  ( A*  [ ]   B )      at least one A (*) is outside B
${F}

Draw only what the statement **forces**. "Some A are B" forces just a shared part; it does not tell you whether the rest of A is inside B or not.`,
            r`প্রতিটা শব্দকে একটা বৃত্ত (দল) ভাবো।

${F}
All A are B    :  (  B   ( A )   )     A-বৃত্ত B-এর ভিতরে
Some A are B   :  ( A  [A+B]  B )      A আর B-এর একটা সাধারণ অংশ
No A is B      :  ( A )      ( B )     দুটোর মাঝে ফাঁক
Some A not B   :  ( A*  [ ]   B )      অন্তত একটা A (*) B-এর বাইরে
${F}

বিবৃতি যেটুকু **বাধ্য করে**, শুধু সেটুকুই আঁকো। "কিছু A হল B" শুধু একটা সাধারণ অংশ বাধ্য করে; A-এর বাকিটা B-এর ভিতরে না বাইরে, তা বলে না।`,
          ),
        },
        {
          heading: t('What "follows" means', '"অনুসরণ করে" মানে কী'),
          body: t(
            r`A conclusion **follows** only if it is true in **every** picture you can draw without breaking a statement. If you can draw even **one** correct picture where it is false, it does **not** follow.

Exam options are usually: *Only I follows*, *Only II follows*, *Both I and II follow*, *Neither I nor II follows*, *Either I or II follows*.

Real-world facts do not matter. "All cows are pens" is just as good as "All cows are animals".`,
            r`কোনো সিদ্ধান্ত তখনই **অনুসরণ করে** যখন কোনো বিবৃতি না ভেঙে যত ছবি আঁকা যায়, **সবগুলোতেই** তা সত্যি। এমন **একটা** ঠিক ছবিও যদি আঁকা যায় যেখানে তা মিথ্যে, তবে তা অনুসরণ **করে না**।

পরীক্ষার বিকল্প সাধারণত: *কেবল I অনুসরণ করে*, *কেবল II অনুসরণ করে*, *I ও II দুটোই অনুসরণ করে*, *I বা II কোনোটিই অনুসরণ করে না*, *হয় I নয় II অনুসরণ করে*।

বাস্তবে কী সত্যি তাতে কিছু যায় আসে না। "সব গোরু কলম" আর "সব গোরু প্রাণী" দুটোকেই একইভাবে সত্যি ধরতে হবে।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Statement: All pens are books.\nConclusions: I. Some books are pens. II. All books are pens.', 'বিবৃতি: সব কলম বই।\nসিদ্ধান্ত: I. কিছু বই কলম। II. সব বই কলম।'),
          given: t('One "All" statement: All pens are books.', 'একটা "সব" বিবৃতি: সব কলম বই।'),
          find: t('Which conversions of it are valid.', 'এর কোন উল্টো রূপগুলো ঠিক।'),
          method: t('Put the pens circle inside the books circle and read the picture both ways.', 'কলম-বৃত্তকে বই-বৃত্তের ভিতরে বসাও, তারপর ছবিটা দু-দিক থেকে পড়ো।'),
          steps: [
            t('The pens circle is inside books, so the pen part of books is pens: "Some books are pens" is true. I follows.', 'কলম-বৃত্ত বইয়ের ভিতরে, তাই বইয়ের যে অংশটা কলম সেটা কলমই: "কিছু বই কলম" সত্যি। I অনুসরণ করে।'),
            t('The books circle can be bigger than the pens circle, so "All books are pens" is not certain. II does not follow.', 'বই-বৃত্ত কলম-বৃত্তের চেয়ে বড়ো হতে পারে, তাই "সব বই কলম" নিশ্চিত নয়। II অনুসরণ করে না।'),
          ],
          answer: t('Only I follows', 'কেবল I অনুসরণ করে'),
          why: t('"All A are B" turns into "Some B are A", never into "All B are A".', '"সব A হল B" উল্টে হয় "কিছু B হল A", কখনও "সব B হল A" নয়।'),
        },
        {
          question: t('Statement: No cup is a plate.\nConclusions: I. No plate is a cup. II. Some cups are not plates.', 'বিবৃতি: কোনো কাপ প্লেট নয়।\nসিদ্ধান্ত: I. কোনো প্লেট কাপ নয়। II. কিছু কাপ প্লেট নয়।'),
          given: t('One "No" statement: No cup is a plate.', 'একটা "কোনো…নয়" বিবৃতি: কোনো কাপ প্লেট নয়।'),
          find: t('Whether the reverse "No" and the "Some … not" form follow.', 'উল্টো "কোনো…নয়" আর "কিছু…নয়" রূপ অনুসরণ করে কি না।'),
          method: t('Draw two separate circles and check each conclusion.', 'দুটো আলাদা বৃত্ত এঁকে প্রতিটা সিদ্ধান্ত যাচাই করো।'),
          steps: [
            t('Cups and plates do not touch, so no plate can be a cup either. I follows.', 'কাপ আর প্লেট ছোঁয় না, তাই কোনো প্লেটও কাপ হতে পারে না। I অনুসরণ করে।'),
            t('Every cup is outside plates, so certainly some cups are not plates. II follows.', 'প্রত্যেকটা কাপই প্লেটের বাইরে, তাই কিছু কাপ প্লেট নয়—এটা নিশ্চিত। II অনুসরণ করে।'),
          ],
          answer: t('Both I and II follow', 'I ও II দুটোই অনুসরণ করে'),
          why: t('A gap works both ways, and if no cup is a plate then some cups are not plates.', 'ফাঁক দু-দিকেই সমান, আর কোনো কাপ প্লেট না হলে কিছু কাপ প্লেট নয়—এটাও সত্যি।'),
        },
        {
          question: t('Statement: Some boys are singers.\nConclusions: I. Some singers are boys. II. Some boys are not singers.', 'বিবৃতি: কিছু ছেলে গায়ক।\nসিদ্ধান্ত: I. কিছু গায়ক ছেলে। II. কিছু ছেলে গায়ক নয়।'),
          given: t('One "Some" statement: Some boys are singers.', 'একটা "কিছু" বিবৃতি: কিছু ছেলে গায়ক।'),
          find: t('Whether the reverse "Some" and the "Some … not" form follow.', 'উল্টো "কিছু" আর "কিছু…নয়" রূপ অনুসরণ করে কি না।'),
          method: t('Draw two overlapping circles, then try a second picture where all boys are singers.', 'দুটো পরস্পরছেদী বৃত্ত আঁকো, তারপর আরেকটা ছবি ভাবো যেখানে সব ছেলেই গায়ক।'),
          steps: [
            t('The shared part is both boys and singers, so "Some singers are boys" is true. I follows.', 'সাধারণ অংশটা ছেলে আবার গায়কও, তাই "কিছু গায়ক ছেলে" সত্যি। I অনুসরণ করে।'),
            t('"Some" may be "all": the boys circle could sit fully inside singers. Then no boy is outside, so II does not follow.', '"কিছু" মানে "সব"-ও হতে পারে: ছেলে-বৃত্ত পুরোটা গায়কের ভিতরে থাকতে পারে। তখন কোনো ছেলে বাইরে নেই, তাই II অনুসরণ করে না।'),
          ],
          answer: t('Only I follows', 'কেবল I অনুসরণ করে'),
          why: t('"Some A are B" only promises a shared part; it says nothing about the rest of A.', '"কিছু A হল B" শুধু একটা সাধারণ অংশের কথা বলে; A-এর বাকিটার ব্যাপারে কিছু বলে না।'),
        },
        {
          question: t('Statement: Some fruits are not apples.\nConclusions: I. Some apples are not fruits. II. No apple is a fruit.', 'বিবৃতি: কিছু ফল আপেল নয়।\nসিদ্ধান্ত: I. কিছু আপেল ফল নয়। II. কোনো আপেল ফল নয়।'),
          given: t('One "Some … not" statement: Some fruits are not apples.', 'একটা "কিছু…নয়" বিবৃতি: কিছু ফল আপেল নয়।'),
          find: t('Whether anything can be said about apples.', 'আপেলের ব্যাপারে কিছু বলা যায় কি না।'),
          method: t('Look for a picture that keeps the statement true but makes the conclusions false.', 'এমন একটা ছবি খোঁজো যেখানে বিবৃতি সত্যি থাকে কিন্তু সিদ্ধান্ত মিথ্যে হয়।'),
          steps: [
            t('Draw the apples circle fully inside a bigger fruits circle. Some fruits are still not apples, so the statement holds.', 'আপেল-বৃত্তকে বড়ো ফল-বৃত্তের পুরো ভিতরে আঁকো। তখনও কিছু ফল আপেল নয়, তাই বিবৃতি ঠিক থাকে।'),
            t('In this picture every apple is a fruit, so I and II are both false. Neither is certain.', 'এই ছবিতে প্রত্যেকটা আপেলই ফল, তাই I আর II দুটোই মিথ্যে। কোনোটাই নিশ্চিত নয়।'),
          ],
          answer: t('Neither I nor II follows', 'I বা II কোনোটিই অনুসরণ করে না'),
          why: t('"Some A are not B" has no conversion; it tells nothing about B.', '"কিছু A B নয়"-এর কোনো উল্টো রূপ হয় না; B-এর ব্যাপারে এটা কিছুই বলে না।'),
        },
        {
          question: t('Statements: All roses are flowers. All flowers are plants.\nConclusions: I. All roses are plants. II. All plants are roses.', 'বিবৃতি: সব গোলাপ ফুল। সব ফুল গাছ।\nসিদ্ধান্ত: I. সব গোলাপ গাছ। II. সব গাছ গোলাপ।'),
          given: t('Two "All" statements joined by the middle word "flowers".', 'মাঝের শব্দ "ফুল" দিয়ে জোড়া দুটো "সব" বিবৃতি।'),
          find: t('The link between roses and plants.', 'গোলাপ আর গাছের সম্পর্ক।'),
          method: t('Draw circles inside circles: roses inside flowers, flowers inside plants.', 'বৃত্তের ভিতরে বৃত্ত আঁকো: গোলাপ ফুলের ভিতরে, ফুল গাছের ভিতরে।'),
          steps: [
            t('Roses sit inside flowers, which sit inside plants, so roses are inside plants. I follows.', 'গোলাপ ফুলের ভিতরে, ফুল গাছের ভিতরে, তাই গোলাপ গাছের ভিতরে। I অনুসরণ করে।'),
            t('The plants circle can be much bigger than roses, so II does not follow.', 'গাছ-বৃত্ত গোলাপের চেয়ে অনেক বড়ো হতে পারে, তাই II অনুসরণ করে না।'),
          ],
          answer: t('Only I follows', 'কেবল I অনুসরণ করে'),
          why: t('All + All gives All, but only in the forward direction.', 'সব + সব থেকে "সব" পাওয়া যায়, তবে শুধু সামনের দিকে।'),
        },
        {
          question: t('Statements: Some girls are players. All players are tall.\nConclusions: I. Some girls are tall. II. Some tall people are girls.', 'বিবৃতি: কিছু মেয়ে খেলোয়াড়। সব খেলোয়াড় লম্বা।\nসিদ্ধান্ত: I. কিছু মেয়ে লম্বা। II. কিছু লম্বা মানুষ মেয়ে।'),
          given: t('"Some" then "All", linked by "players".', 'প্রথমে "কিছু", তারপর "সব"; মাঝের শব্দ "খেলোয়াড়"।'),
          find: t('Whether girls and tall people must share a part.', 'মেয়ে আর লম্বা মানুষের সাধারণ অংশ থাকতেই হবে কি না।'),
          method: t('Overlap girls with players, then put the whole players circle inside tall.', 'মেয়ে আর খেলোয়াড় বৃত্ত ছেদ করাও, তারপর পুরো খেলোয়াড়-বৃত্ত লম্বার ভিতরে রাখো।'),
          steps: [
            t('The girls who are players are inside the tall circle, so some girls are tall. I follows.', 'যে মেয়েরা খেলোয়াড়, তারা লম্বা-বৃত্তের ভিতরে, তাই কিছু মেয়ে লম্বা। I অনুসরণ করে।'),
            t('"Some tall people are girls" is the same fact read the other way. II follows too.', '"কিছু লম্বা মানুষ মেয়ে" একই কথা উল্টো দিক থেকে পড়া। II-ও অনুসরণ করে।'),
          ],
          answer: t('Both I and II follow', 'I ও II দুটোই অনুসরণ করে'),
          why: t('Some + All gives Some, and a "Some" conclusion can always be turned around.', 'কিছু + সব থেকে "কিছু" পাওয়া যায়, আর "কিছু" সিদ্ধান্ত সবসময় উল্টে লেখা যায়।'),
        },
        {
          question: t('Statements: All apples are fruits. No fruit is a stone.\nConclusions: I. No apple is a stone. II. Some stones are apples.', 'বিবৃতি: সব আপেল ফল। কোনো ফল পাথর নয়।\nসিদ্ধান্ত: I. কোনো আপেল পাথর নয়। II. কিছু পাথর আপেল।'),
          given: t('"All" then "No", linked by "fruits".', 'প্রথমে "সব", তারপর "কোনো…নয়"; মাঝের শব্দ "ফল"।'),
          find: t('The link between apples and stones.', 'আপেল আর পাথরের সম্পর্ক।'),
          method: t('Put apples inside fruits, and draw stones as a separate circle away from fruits.', 'আপেলকে ফলের ভিতরে রাখো, আর পাথরকে ফল থেকে দূরে আলাদা বৃত্তে আঁকো।'),
          steps: [
            t('Apples are inside fruits, and fruits never touch stones, so apples never touch stones. I follows.', 'আপেল ফলের ভিতরে, আর ফল কখনও পাথর ছোঁয় না, তাই আপেলও পাথর ছোঁয় না। I অনুসরণ করে।'),
            t('II says apples and stones meet, which is the opposite of I. II does not follow.', 'II বলছে আপেল আর পাথর মেলে, যা I-এর ঠিক উল্টো। II অনুসরণ করে না।'),
          ],
          answer: t('Only I follows', 'কেবল I অনুসরণ করে'),
          why: t('All + No gives No: whatever is fully inside A stays away from everything A stays away from.', 'সব + কোনো নয় থেকে "কোনো নয়" পাওয়া যায়: যা A-এর পুরো ভিতরে, A যা থেকে দূরে, সে-ও তা থেকে দূরে।'),
        },
        {
          question: t('Statements: Some actors are singers. No singer is a dancer.\nConclusions: I. No actor is a dancer. II. Some actors are not dancers.', 'বিবৃতি: কিছু অভিনেতা গায়ক। কোনো গায়ক নর্তক নয়।\nসিদ্ধান্ত: I. কোনো অভিনেতা নর্তক নয়। II. কিছু অভিনেতা নর্তক নয়।'),
          given: t('"Some" then "No", linked by "singers".', 'প্রথমে "কিছু", তারপর "কোনো…নয়"; মাঝের শব্দ "গায়ক"।'),
          find: t('What is certain about actors and dancers.', 'অভিনেতা আর নর্তকের ব্যাপারে কী নিশ্চিত।'),
          method: t('Overlap actors with singers, keep dancers away from singers, then let dancers touch the rest of actors.', 'অভিনেতা আর গায়ক ছেদ করাও, নর্তককে গায়ক থেকে দূরে রাখো, তারপর নর্তককে অভিনেতার বাকি অংশ ছুঁইয়ে দেখো।'),
          steps: [
            t('The actors who are singers can never be dancers, so some actors are not dancers. II follows.', 'যে অভিনেতারা গায়ক, তারা কখনও নর্তক হতে পারে না, তাই কিছু অভিনেতা নর্তক নয়। II অনুসরণ করে।'),
            t('Actors who are not singers may still be dancers (no statement stops it), so I is not certain.', 'যে অভিনেতারা গায়ক নয়, তারা নর্তক হতেই পারে (কোনো বিবৃতি আটকায় না), তাই I নিশ্চিত নয়।'),
          ],
          answer: t('Only II follows', 'কেবল II অনুসরণ করে'),
          why: t('Some + No gives only "Some … not", never a full "No".', 'কিছু + কোনো নয় থেকে শুধু "কিছু…নয়" পাওয়া যায়, পুরো "কোনো…নয়" কখনও নয়।'),
        },
        {
          question: t('Statements: All chairs are tables. Some tables are fans.\nConclusions: I. Some chairs are fans. II. Some fans are tables.', 'বিবৃতি: সব চেয়ার টেবিল। কিছু টেবিল পাখা।\nসিদ্ধান্ত: I. কিছু চেয়ার পাখা। II. কিছু পাখা টেবিল।'),
          given: t('"All" then "Some", linked by "tables".', 'প্রথমে "সব", তারপর "কিছু"; মাঝের শব্দ "টেবিল"।'),
          find: t('Whether chairs must meet fans, and whether fans meet tables.', 'চেয়ার আর পাখা মিলতেই হবে কি না, আর পাখা টেবিলের সঙ্গে মেলে কি না।'),
          method: t('Put chairs inside tables, then draw fans touching tables in a part away from chairs.', 'চেয়ারকে টেবিলের ভিতরে রাখো, তারপর পাখাকে টেবিলের এমন অংশে ছোঁয়াও যা চেয়ার থেকে দূরে।'),
          steps: [
            t('Fans can touch tables without touching chairs, so I is not certain. I does not follow.', 'পাখা চেয়ারকে না ছুঁয়েও টেবিল ছুঁতে পারে, তাই I নিশ্চিত নয়। I অনুসরণ করে না।'),
            t('"Some tables are fans" turned around is "Some fans are tables". II follows.', '"কিছু টেবিল পাখা" উল্টে লিখলে "কিছু পাখা টেবিল"। II অনুসরণ করে।'),
          ],
          answer: t('Only II follows', 'কেবল II অনুসরণ করে'),
          why: t('All + Some gives no definite link between the end words, but each statement can still be converted.', 'সব + কিছু থেকে দুই প্রান্তের শব্দের মধ্যে কোনো নিশ্চিত সম্পর্ক পাওয়া যায় না, তবে প্রতিটা বিবৃতিকে আলাদা করে উল্টে লেখা যায়।'),
        },
        {
          question: t('Statements: Some pens are pencils. Some pencils are erasers.\nConclusions: I. Some pens are erasers. II. No pen is an eraser.', 'বিবৃতি: কিছু কলম পেনসিল। কিছু পেনসিল রবার।\nসিদ্ধান্ত: I. কিছু কলম রবার। II. কোনো কলম রবার নয়।'),
          given: t('Two "Some" statements linked by "pencils"; the conclusions are a "Some" and a "No" about pens and erasers.', '"পেনসিল" দিয়ে জোড়া দুটো "কিছু" বিবৃতি; সিদ্ধান্ত দুটো কলম আর রবার নিয়ে একটা "কিছু" আর একটা "কোনো…নয়"।'),
          find: t('Whether either conclusion is certain, and whether they form an either-or pair.', 'কোনো সিদ্ধান্ত নিশ্চিত কি না, আর দুটো মিলে "হয়-নয়" জোড়া কি না।'),
          method: t('Test each conclusion alone, then check the pair.', 'প্রতিটা সিদ্ধান্ত আলাদা করে যাচাই করো, তারপর জোড়াটা দেখো।'),
          steps: [
            t('Pens and erasers both touch pencils, but they may or may not touch each other. So neither I nor II is certain alone.', 'কলম আর রবার দুটোই পেনসিল ছোঁয়, কিন্তু নিজেরা ছুঁতেও পারে, না-ও পারে। তাই I বা II কোনোটাই একা নিশ্চিত নয়।'),
            t('Pens and erasers either meet (I true) or do not meet (II true); there is no third case. So one of them must be true.', 'কলম আর রবার হয় মেলে (I সত্যি), নয় মেলে না (II সত্যি); তৃতীয় কোনো উপায় নেই। তাই একটা সত্যি হবেই।'),
          ],
          answer: t('Either I or II follows', 'হয় I নয় II অনুসরণ করে'),
          why: t('"Some A are B" and "No A is B" are a complementary pair: when neither is certain, exactly one is true.', '"কিছু A হল B" আর "কোনো A B নয়" পরিপূরক জোড়া: কোনোটা নিশ্চিত না হলে ঠিক একটা সত্যি হয়।'),
        },
        {
          question: t('Statements: All dogs are animals. Some animals are cats.\nConclusions: I. Some dogs are cats. II. Some dogs being cats is a possibility.', 'বিবৃতি: সব কুকুর প্রাণী। কিছু প্রাণী বিড়াল।\nসিদ্ধান্ত: I. কিছু কুকুর বিড়াল। II. কিছু কুকুরের বিড়াল হওয়ার সম্ভাবনা আছে।'),
          given: t('"All" then "Some"; one normal conclusion and one possibility conclusion.', 'প্রথমে "সব", তারপর "কিছু"; একটা সাধারণ সিদ্ধান্ত আর একটা সম্ভাবনার সিদ্ধান্ত।'),
          find: t('Whether "Some dogs are cats" is certain, or only possible.', '"কিছু কুকুর বিড়াল" নিশ্চিত, না শুধু সম্ভব।'),
          method: t('A normal conclusion needs every picture; a possibility needs just one picture.', 'সাধারণ সিদ্ধান্তের জন্য সব ছবি লাগে; সম্ভাবনার জন্য একটা ছবিই যথেষ্ট।'),
          steps: [
            t('Cats can touch animals away from dogs, so "Some dogs are cats" is not certain. I does not follow.', 'বিড়াল কুকুর থেকে দূরে প্রাণী-বৃত্ত ছুঁতে পারে, তাই "কিছু কুকুর বিড়াল" নিশ্চিত নয়। I অনুসরণ করে না।'),
            t('We can also draw cats touching dogs without breaking any statement. So the possibility is real. II follows.', 'কোনো বিবৃতি না ভেঙে বিড়ালকে কুকুর ছুঁইয়েও আঁকা যায়। তাই সম্ভাবনাটা আছে। II অনুসরণ করে।'),
          ],
          answer: t('Only II follows', 'কেবল II অনুসরণ করে'),
          why: t('No statement forbids dogs and cats from meeting, so it is possible, though not certain.', 'কোনো বিবৃতি কুকুর আর বিড়ালকে মিলতে নিষেধ করে না, তাই এটা সম্ভব, যদিও নিশ্চিত নয়।'),
        },
      ],
    },
    // ─────────────────────── INTERMEDIATE ───────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('The two-statement table', 'দুই বিবৃতির সারণি'),
          body: t(
            r`When A is linked to B and B is linked to C (B is the **middle word**), the result for A and C is:

| First (A-B) | Second (B-C) | A and C |
|---|---|---|
| All | All | All A are C |
| All | No | No A is C |
| Some | All | Some A are C |
| Some | No | Some A are not C |
| No | Some | Some C are not A |
| All | Some | nothing definite |
| Some | Some | nothing definite |
| No | No | nothing definite |

The order matters: "Some A are B, All B are C" gives a result, but "All A are B, Some B are C" does not. If the middle word is not in the right place, first convert a statement (for example "Some B are A" = "Some A are B").`,
            r`যখন A-এর সঙ্গে B, আর B-এর সঙ্গে C যুক্ত (B হল **মাঝের শব্দ**), তখন A আর C-এর ফল:

| প্রথম (A-B) | দ্বিতীয় (B-C) | A আর C |
|---|---|---|
| সব | সব | সব A হল C |
| সব | কোনো নয় | কোনো A C নয় |
| কিছু | সব | কিছু A হল C |
| কিছু | কোনো নয় | কিছু A C নয় |
| কোনো নয় | কিছু | কিছু C A নয় |
| সব | কিছু | নিশ্চিত কিছু নেই |
| কিছু | কিছু | নিশ্চিত কিছু নেই |
| কোনো নয় | কোনো নয় | নিশ্চিত কিছু নেই |

ক্রম গুরুত্বপূর্ণ: "কিছু A হল B, সব B হল C" থেকে ফল পাই, কিন্তু "সব A হল B, কিছু B হল C" থেকে পাই না। মাঝের শব্দ ঠিক জায়গায় না থাকলে আগে বিবৃতিটা উল্টে নাও (যেমন "কিছু B হল A" = "কিছু A হল B")।`,
          ),
        },
        {
          heading: t('Either-or pairs and possibility', '"হয়-নয়" জোড়া আর সম্ভাবনা'),
          body: t(
            r`**Either-or.** If neither conclusion follows by itself, but both talk about the **same two words** and together cover every case, answer "Either I or II follows". The two pairs are:

- "Some A are B" with "No A is B"
- "All A are B" with "Some A are not B"

If one of the pair follows definitely, the answer is just that one, not "either".

**Possibility.** "X being Y is a possibility" follows if you can draw **at least one** correct picture where it is true. It fails only when a statement, or a sure conclusion, already says the opposite.`,
            r`**হয়-নয়।** কোনো সিদ্ধান্তই একা অনুসরণ না করলেও, দুটো যদি **একই দুটো শব্দ** নিয়ে কথা বলে আর মিলে সব সম্ভাবনা ঢেকে দেয়, তবে উত্তর "হয় I নয় II অনুসরণ করে"। জোড়া দু-রকম:

- "কিছু A হল B" আর "কোনো A B নয়"
- "সব A হল B" আর "কিছু A B নয়"

জোড়ার একটা যদি নিশ্চিতভাবে অনুসরণ করে, তবে উত্তর শুধু সেটাই, "হয়-নয়" নয়।

**সম্ভাবনা।** "X-এর Y হওয়ার সম্ভাবনা আছে" অনুসরণ করে, যদি **অন্তত একটা** ঠিক ছবি আঁকা যায় যেখানে তা সত্যি। এটা বাতিল হয় শুধু তখন, যখন কোনো বিবৃতি বা নিশ্চিত সিদ্ধান্ত আগে থেকেই উল্টো কথা বলে।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Statements: All tables are birds. Some birds are rivers.\nConclusions: I. Some tables are rivers. II. Some rivers are birds.', 'বিবৃতি: সব টেবিল পাখি। কিছু পাখি নদী।\nসিদ্ধান্ত: I. কিছু টেবিল নদী। II. কিছু নদী পাখি।'),
          steps: [
            t('Ignore the real world. Draw tables inside birds, and rivers touching birds.', 'বাস্তব জগৎ ভুলে যাও। টেবিলকে পাখির ভিতরে আঁকো, আর নদীকে পাখি ছুঁইয়ে আঁকো।'),
            t('Rivers can touch birds away from tables, so I is not certain. I does not follow.', 'নদী টেবিল থেকে দূরে পাখি ছুঁতে পারে, তাই I নিশ্চিত নয়। I অনুসরণ করে না।'),
            t('"Some birds are rivers" turned around is "Some rivers are birds". II follows.', '"কিছু পাখি নদী" উল্টে লিখলে "কিছু নদী পাখি"। II অনুসরণ করে।'),
          ],
          answer: t('Only II follows', 'কেবল II অনুসরণ করে'),
        },
        {
          question: t('Statements: No doctor is a farmer. Some farmers are teachers.\nConclusions: I. Some teachers are not doctors. II. No teacher is a doctor.', 'বিবৃতি: কোনো ডাক্তার কৃষক নয়। কিছু কৃষক শিক্ষক।\nসিদ্ধান্ত: I. কিছু শিক্ষক ডাক্তার নয়। II. কোনো শিক্ষক ডাক্তার নয়।'),
          steps: [
            t('Doctors and farmers are separate circles. Teachers overlap farmers.', 'ডাক্তার আর কৃষক আলাদা বৃত্ত। শিক্ষক কৃষককে ছেদ করে।'),
            t('The teachers who are farmers can never be doctors, so some teachers are not doctors. I follows (No + Some rule).', 'যে শিক্ষকরা কৃষক, তারা কখনও ডাক্তার হতে পারে না, তাই কিছু শিক্ষক ডাক্তার নয়। I অনুসরণ করে (কোনো নয় + কিছু নিয়ম)।'),
            t('Teachers who are not farmers may be doctors; nothing forbids it. II does not follow.', 'যে শিক্ষকরা কৃষক নয়, তারা ডাক্তার হতেই পারে; কিছুই আটকায় না। II অনুসরণ করে না।'),
          ],
          answer: t('Only I follows', 'কেবল I অনুসরণ করে'),
        },
        {
          question: t('Statements: Some boxes are bags. Some bags are bottles.\nConclusions: I. All boxes are bottles. II. Some boxes are not bottles.', 'বিবৃতি: কিছু বাক্স ব্যাগ। কিছু ব্যাগ বোতল।\nসিদ্ধান্ত: I. সব বাক্স বোতল। II. কিছু বাক্স বোতল নয়।'),
          steps: [
            t('Some + Some gives nothing definite about boxes and bottles. Boxes could be fully inside bottles (I true) or fully apart (II true), so neither is certain alone.', 'কিছু + কিছু থেকে বাক্স আর বোতলের ব্যাপারে নিশ্চিত কিছু পাওয়া যায় না। বাক্স পুরোটা বোতলের ভিতরে থাকতে পারে (I সত্যি), আবার পুরো আলাদাও হতে পারে (II সত্যি), তাই কোনোটাই একা নিশ্চিত নয়।'),
            t('I and II are about the same two words, and "All A are B" with "Some A are not B" covers every case: either all boxes are bottles or at least one is not.', 'I আর II একই দুটো শব্দ নিয়ে, আর "সব A হল B" ও "কিছু A B নয়" মিলে সব সম্ভাবনা ঢেকে দেয়: হয় সব বাক্স বোতল, নয়তো অন্তত একটা নয়।'),
          ],
          answer: t('Either I or II follows', 'হয় I নয় II অনুসরণ করে'),
        },
        {
          question: t('Statements: No bat is a ball. All balls are toys.\nConclusions: I. Some toys are not bats. II. All toys being bats is a possibility.', 'বিবৃতি: কোনো ব্যাট বল নয়। সব বল খেলনা।\nসিদ্ধান্ত: I. কিছু খেলনা ব্যাট নয়। II. সব খেলনার ব্যাট হওয়ার সম্ভাবনা আছে।'),
          steps: [
            t('Balls are inside toys, and balls never touch bats.', 'বল খেলনার ভিতরে, আর বল কখনও ব্যাট ছোঁয় না।'),
            t('The ball part of toys is not bats, so some toys are surely not bats. I follows.', 'খেলনার যে অংশটা বল, সেটা ব্যাট নয়, তাই কিছু খেলনা নিশ্চিতভাবেই ব্যাট নয়। I অনুসরণ করে।'),
            t('Since some toys are surely not bats, "all toys are bats" can never happen. II does not follow.', 'যেহেতু কিছু খেলনা নিশ্চিতভাবে ব্যাট নয়, "সব খেলনা ব্যাট" কখনও হতে পারে না। II অনুসরণ করে না।'),
          ],
          answer: t('Only I follows', 'কেবল I অনুসরণ করে'),
        },
      ],
    },
    // ───────────────────────── ADVANCED ─────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Three statements: build the chain', 'তিনটে বিবৃতি: শিকল বানাও'),
          body: t(
            r`With three statements, the words usually form a chain: A-B, B-C, C-D. Work in small steps:

1. Draw A and B, then add C, then add D, each time drawing only what is forced.
2. For each conclusion, find the two words it talks about and follow the chain between them using the two-statement table.
3. Keep a definite result you get on the way (for example "Some B are not D") and use it.

${F}
Example chain:  All P are Q.  Some Q are R.  No R is S.
       (  Q   ( P )   [ Q+R ]  )  R      ( S )
       Sure: Some Q are not S   (the Q+R part is away from S)
       Not sure: anything about P with R or S
${F}`,
            r`তিনটে বিবৃতি থাকলে শব্দগুলো সাধারণত একটা শিকল বানায়: A-B, B-C, C-D। ছোটো ছোটো ধাপে এগোও:

1. A আর B আঁকো, তারপর C যোগ করো, তারপর D; প্রতিবার শুধু যা বাধ্যতামূলক তা-ই আঁকো।
2. প্রতিটা সিদ্ধান্ত কোন দুটো শব্দ নিয়ে তা দেখো, আর দুই বিবৃতির সারণি দিয়ে তাদের মাঝের শিকলটা ধরে এগোও।
3. পথে কোনো নিশ্চিত ফল পেলে (যেমন "কিছু B D নয়") সেটা মনে রেখে কাজে লাগাও।

${F}
Example chain:  All P are Q.  Some Q are R.  No R is S.
       (  Q   ( P )   [ Q+R ]  )  R      ( S )
       Sure: Some Q are not S   (the Q+R part is away from S)
       Not sure: anything about P with R or S
${F}

ছবিতে: Q+R অংশটা S থেকে দূরে, তাই "কিছু Q S নয়" নিশ্চিত; কিন্তু P-এর সঙ্গে R বা S-এর ব্যাপারে কিছুই নিশ্চিত নয়।`,
          ),
        },
        {
          heading: t('Try to break every conclusion', 'প্রতিটা সিদ্ধান্তকে ভাঙার চেষ্টা করো'),
          body: t(
            r`The safest test: for each conclusion, try to draw a correct picture where it is **false**. Stretch circles, shrink them, move free circles away or let them cover more.

- If you **cannot** break it, it follows.
- If you **can** break it, it does not follow; then check if it is still a **possibility**, and whether it makes an **either-or** pair with the other conclusion.

A common trick: when circles are nested (P inside Q inside R), they can also be **equal**. So "Some R are not P" is not certain.`,
            r`সবচেয়ে নিরাপদ যাচাই: প্রতিটা সিদ্ধান্তের জন্য এমন একটা ঠিক ছবি আঁকার চেষ্টা করো যেখানে তা **মিথ্যে**। বৃত্ত বড়ো করো, ছোটো করো, মুক্ত বৃত্তকে দূরে সরাও বা বেশি জায়গা ঢাকতে দাও।

- ভাঙতে **না পারলে** সিদ্ধান্ত অনুসরণ করে।
- ভাঙতে **পারলে** অনুসরণ করে না; তখন দেখো এটা অন্তত **সম্ভাবনা** কি না, আর অন্য সিদ্ধান্তের সঙ্গে **হয়-নয়** জোড়া বানায় কি না।

একটা চেনা কৌশল: বৃত্ত একটার ভিতরে আরেকটা থাকলে (P, Q-এর ভিতরে, Q, R-এর ভিতরে) সেগুলো **সমান**-ও হতে পারে। তাই "কিছু R P নয়" নিশ্চিত নয়।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Statements: All pens are books. Some books are bags. No bag is a box.\nConclusions: I. Some books are not boxes. II. Some pens are bags.', 'বিবৃতি: সব কলম বই। কিছু বই ব্যাগ। কোনো ব্যাগ বাক্স নয়।\nসিদ্ধান্ত: I. কিছু বই বাক্স নয়। II. কিছু কলম ব্যাগ।'),
          steps: [
            t('Pens inside books; bags overlap books; boxes kept away from bags.', 'কলম বইয়ের ভিতরে; ব্যাগ বইকে ছেদ করে; বাক্স ব্যাগ থেকে দূরে।'),
            t('Books + bags (Some) and bags + boxes (No) give "Some books are not boxes": the book part that is bags can never be boxes. I follows.', 'বই + ব্যাগ (কিছু) আর ব্যাগ + বাক্স (কোনো নয়) থেকে পাই "কিছু বই বাক্স নয়": বইয়ের যে অংশটা ব্যাগ, সেটা কখনও বাক্স হতে পারে না। I অনুসরণ করে।'),
            t('Bags can touch books away from the pens, so II is not certain. II does not follow.', 'ব্যাগ কলম থেকে দূরে বই ছুঁতে পারে, তাই II নিশ্চিত নয়। II অনুসরণ করে না।'),
          ],
          answer: t('Only I follows', 'কেবল I অনুসরণ করে'),
        },
        {
          question: t('Statements: Some cats are dogs. All dogs are cows. All cows are goats.\nConclusions: I. Some cats are goats. II. Some goats are not dogs.', 'বিবৃতি: কিছু বিড়াল কুকুর। সব কুকুর গোরু। সব গোরু ছাগল।\nসিদ্ধান্ত: I. কিছু বিড়াল ছাগল। II. কিছু ছাগল কুকুর নয়।'),
          steps: [
            t('Dogs inside cows, cows inside goats, so dogs are inside goats. Cats overlap dogs.', 'কুকুর গোরুর ভিতরে, গোরু ছাগলের ভিতরে, তাই কুকুর ছাগলের ভিতরে। বিড়াল কুকুরকে ছেদ করে।'),
            t('The cats that are dogs are inside goats, so some cats are goats. I follows.', 'যে বিড়ালগুলো কুকুর, তারা ছাগলের ভিতরে, তাই কিছু বিড়াল ছাগল। I অনুসরণ করে।'),
            t('Break II: draw dogs, cows and goats as the same circle. All statements still hold, and every goat is a dog. So II does not follow.', 'II ভাঙো: কুকুর, গোরু আর ছাগলকে একই বৃত্ত হিসেবে আঁকো। সব বিবৃতি তখনও ঠিক, আর প্রত্যেকটা ছাগলই কুকুর। তাই II অনুসরণ করে না।'),
          ],
          answer: t('Only I follows', 'কেবল I অনুসরণ করে'),
        },
        {
          question: t('Statements: All rings are chains. No chain is a coin. Some coins are bells.\nConclusions: I. No ring is a coin. II. Some bells being rings is a possibility.', 'বিবৃতি: সব আংটি চেন। কোনো চেন মুদ্রা নয়। কিছু মুদ্রা ঘণ্টা।\nসিদ্ধান্ত: I. কোনো আংটি মুদ্রা নয়। II. কিছু ঘণ্টার আংটি হওয়ার সম্ভাবনা আছে।'),
          steps: [
            t('Rings inside chains, chains away from coins, so rings are away from coins (All + No). I follows.', 'আংটি চেনের ভিতরে, চেন মুদ্রা থেকে দূরে, তাই আংটিও মুদ্রা থেকে দূরে (সব + কোনো নয়)। I অনুসরণ করে।'),
            t('Bells must touch coins, but nothing stops the bells circle from also stretching over to the rings. One correct picture is enough, so II follows.', 'ঘণ্টাকে মুদ্রা ছুঁতেই হবে, কিন্তু ঘণ্টা-বৃত্তকে আংটি পর্যন্ত ছড়িয়ে দিতে কিছুই আটকায় না। একটা ঠিক ছবিই যথেষ্ট, তাই II অনুসরণ করে।'),
          ],
          answer: t('Both I and II follow', 'I ও II দুটোই অনুসরণ করে'),
        },
        {
          question: t('Statements: All shirts are clothes. Some clothes are bags. No bag is a shoe.\nConclusions: I. Some shirts are shoes. II. No shirt is a shoe.', 'বিবৃতি: সব শার্ট জামাকাপড়। কিছু জামাকাপড় ব্যাগ। কোনো ব্যাগ জুতো নয়।\nসিদ্ধান্ত: I. কিছু শার্ট জুতো। II. কোনো শার্ট জুতো নয়।'),
          steps: [
            t('Shirts inside clothes; bags overlap clothes; shoes away from bags. Shoes may still touch clothes in a part that is not bags.', 'শার্ট জামাকাপড়ের ভিতরে; ব্যাগ জামাকাপড়কে ছেদ করে; জুতো ব্যাগ থেকে দূরে। তবু জুতো জামাকাপড়ের এমন অংশ ছুঁতে পারে যা ব্যাগ নয়।'),
            t('Picture 1: shoes touch the shirts (shirts kept away from bags). I true. Picture 2: shoes far from everything. II true. So neither is certain alone.', 'ছবি 1: জুতো শার্টকে ছোঁয় (শার্ট ব্যাগ থেকে দূরে)। I সত্যি। ছবি 2: জুতো সবার থেকে দূরে। II সত্যি। তাই কোনোটাই একা নিশ্চিত নয়।'),
            t('I and II are "Some" and "No" about the same two words (shirts, shoes), so one must be true.', 'I আর II একই দুটো শব্দ (শার্ট, জুতো) নিয়ে একটা "কিছু" আর একটা "কোনো…নয়", তাই একটা সত্যি হবেই।'),
          ],
          answer: t('Either I or II follows', 'হয় I নয় II অনুসরণ করে'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('Step-by-step method for syllogism', 'সিলোজিজম সমাধানের ধাপে ধাপে কৌশল'),
    sections: [
      { heading: t('1. Mark each statement type', '১. প্রতিটা বিবৃতির ধরন চিহ্নিত করো'), body: t('Write All, No, Some or Some-not beside each statement. Forget real-world facts: accept every statement as true.', 'প্রতিটা বিবৃতির পাশে লেখো: সব, কোনো নয়, কিছু, না কিছু নয়। বাস্তব জগৎ ভুলে যাও: প্রতিটা বিবৃতিকে সত্যি ধরে নাও।') },
      { heading: t('2. Draw the minimum Venn diagram', '২. সবচেয়ে কম ভেন চিত্র আঁকো'), body: t('All: circle inside circle. Some: a small shared part. No: separate circles. Draw only what the statements force, nothing extra.', 'সব: বৃত্তের ভিতরে বৃত্ত। কিছু: ছোটো একটা সাধারণ অংশ। কোনো নয়: আলাদা বৃত্ত। বিবৃতি যা বাধ্য করে, শুধু সেটুকুই আঁকো, বাড়তি কিছু নয়।') },
      { heading: t('3. Test each conclusion in every picture', '৩. প্রতিটা সিদ্ধান্ত সব ছবিতে যাচাই করো'), body: t('Try to draw a correct picture where the conclusion is false. If you cannot, it follows. If you can, it does not. Use the two-statement table to save time.', 'এমন একটা ঠিক ছবি আঁকার চেষ্টা করো যেখানে সিদ্ধান্তটা মিথ্যে। না পারলে সেটা অনুসরণ করে; পারলে করে না। সময় বাঁচাতে দুই বিবৃতির সারণি ব্যবহার করো।') },
      { heading: t('4. Check possibility conclusions', '৪. সম্ভাবনার সিদ্ধান্ত যাচাই করো'), body: t('For "… is a possibility", look for just one correct picture where it is true. Reject it only if a statement or a sure conclusion says the opposite.', '"… হওয়ার সম্ভাবনা আছে" হলে এমন একটাই ঠিক ছবি খোঁজো যেখানে তা সত্যি। কোনো বিবৃতি বা নিশ্চিত সিদ্ধান্ত উল্টো কথা বললে তবেই বাতিল করো।') },
      { heading: t('5. Look for an either-or pair', '৫. "হয়-নয়" জোড়া খোঁজো'), body: t('If neither conclusion follows, check: same two words, and one is Some/No or All/Some-not of the other? Then the answer is "Either I or II follows".', 'কোনো সিদ্ধান্তই অনুসরণ না করলে দেখো: একই দুটো শব্দ, আর একটা কিছু/কোনো নয় বা সব/কিছু নয়-এর জোড়া? তাহলে উত্তর "হয় I নয় II অনুসরণ করে"।') },
      { heading: t('6. Choose the option', '৬. বিকল্প বেছে নাও'), body: t('Match your result to the options: only I, only II, both, neither, or either I or II. Read the options carefully: "neither" and "either" look alike.', 'তোমার ফল বিকল্পের সঙ্গে মেলাও: কেবল I, কেবল II, দুটোই, কোনোটিই নয়, না হয় I নয় II। বিকল্পগুলো মন দিয়ে পড়ো: "কোনোটিই নয়" আর "হয় I নয় II" দেখতে কাছাকাছি।') },
    ],
  },
  practice: {
    question: t('Statements: Some pens are rulers. All rulers are boxes.\nConclusions: I. Some boxes are pens. II. All pens are boxes.', 'বিবৃতি: কিছু কলম রুলার। সব রুলার বাক্স।\nসিদ্ধান্ত: I. কিছু বাক্স কলম। II. সব কলম বাক্স।'),
    steps: [
      t('Pens overlap rulers; rulers sit inside boxes. The pens that are rulers are boxes, so "Some pens are boxes", which turned around is "Some boxes are pens". I follows.', 'কলম রুলারকে ছেদ করে; রুলার বাক্সের ভিতরে। যে কলমগুলো রুলার সেগুলো বাক্স, তাই "কিছু কলম বাক্স", উল্টে লিখলে "কিছু বাক্স কলম"। I অনুসরণ করে।'),
      t('Pens that are not rulers may be outside boxes, so II is not certain. II does not follow.', 'যে কলমগুলো রুলার নয়, সেগুলো বাক্সের বাইরে থাকতে পারে, তাই II নিশ্চিত নয়। II অনুসরণ করে না।'),
    ],
    answer: t('Only I follows', 'কেবল I অনুসরণ করে'),
  },
  rules: [
    {
      label: t('Valid conversions', 'ঠিক উল্টো রূপ'),
      explain: t('All A are B gives Some B are A. No A is B gives No B is A. Some A are B gives Some B are A. Some A are not B gives no conversion.', 'সব A হল B থেকে কিছু B হল A। কোনো A B নয় থেকে কোনো B A নয়। কিছু A হল B থেকে কিছু B হল A। কিছু A B নয়-এর কোনো উল্টো রূপ নেই।'),
    },
    {
      label: t('Two-statement results', 'দুই বিবৃতির ফল'),
      explain: t('All + All = All. All + No = No. Some + All = Some. Some + No = Some not. No + Some = Some not (reversed). All + Some, Some + Some, No + No = nothing definite.', 'সব + সব = সব। সব + কোনো নয় = কোনো নয়। কিছু + সব = কিছু। কিছু + কোনো নয় = কিছু নয়। কোনো নয় + কিছু = কিছু নয় (উল্টো দিকে)। সব + কিছু, কিছু + কিছু, কোনো নয় + কোনো নয় = নিশ্চিত কিছু নেই।'),
    },
    {
      label: t('Definite vs possibility', 'নিশ্চিত বনাম সম্ভাবনা'),
      explain: t('A definite conclusion must be true in every correct picture. A possibility conclusion must be true in at least one correct picture.', 'নিশ্চিত সিদ্ধান্তকে সব ঠিক ছবিতে সত্যি হতে হবে। সম্ভাবনার সিদ্ধান্তকে অন্তত একটা ঠিক ছবিতে সত্যি হতে হবে।'),
    },
    {
      label: t('Either-or pair', '"হয়-নয়" জোড়া'),
      explain: t('Same two words, neither definite alone, and the pair is Some/No or All/Some-not: then "Either I or II follows".', 'একই দুটো শব্দ, কোনোটাই একা নিশ্চিত নয়, আর জোড়াটা কিছু/কোনো নয় বা সব/কিছু নয়: তবে "হয় I নয় II অনুসরণ করে"।'),
    },
  ],
  tips: [
    t('Never use real-world knowledge. "All cows are pens" must be treated as true if the question says so.', 'কখনও বাস্তবের জ্ঞান ব্যবহার কোরো না। প্রশ্নে "সব গোরু কলম" বলা থাকলে সেটাকেই সত্যি ধরতে হবে।'),
    t('"All A are B" never turns into "All B are A"; it only gives "Some B are A".', '"সব A হল B" কখনও "সব B হল A" হয় না; এ থেকে শুধু "কিছু B হল A" পাওয়া যায়।'),
    t('"Some A are not B" does not mean "Some B are not A". It cannot be turned around at all.', '"কিছু A B নয়" মানে "কিছু B A নয়" নয়। একে উল্টানোই যায় না।'),
    t('"Some" can mean "all". So "Some A are B" does not give "Some A are not B".', '"কিছু" মানে "সব"-ও হতে পারে। তাই "কিছু A হল B" থেকে "কিছু A B নয়" পাওয়া যায় না।'),
    t('Before choosing "Neither follows", always check for an either-or pair.', '"কোনোটিই অনুসরণ করে না" বাছার আগে সবসময় "হয়-নয়" জোড়া আছে কি না দেখো।'),
    t('If one conclusion of a Some/No pair follows definitely, the answer is that one only, not "either".', 'কিছু/কোনো নয় জোড়ার একটা যদি নিশ্চিতভাবে অনুসরণ করে, তবে উত্তর শুধু সেটাই, "হয়-নয়" নয়।'),
  ],
};
