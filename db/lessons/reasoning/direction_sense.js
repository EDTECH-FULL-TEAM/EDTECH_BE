'use strict';

// Chapter lesson: Direction Sense. Format: see ../validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });
const F = '```'; // Markdown code fence, kept out of the template literals

const COMPASS = r`${F}
            N
      NW    |    NE
         \  |  /
   W -------+------- E
         /  |  \
      SW    |    SE
            S
${F}`;

module.exports = {
  subject: 'reasoning',
  topic: 'direction_sense',
  title: t('Direction Sense', 'দিকনির্ণয়'),
  emoji: '🧭',
  intro: t(
    'Someone walks, turns left or right, walks again, and you must say where he is now: how far from the start and in which direction. With a small drawing and a few simple rules, every such question becomes easy.',
    'কেউ হাঁটে, বাঁয়ে বা ডানে ঘোরে, আবার হাঁটে, আর তোমাকে বলতে হয় সে এখন কোথায়: শুরুর জায়গা থেকে কত দূরে আর কোন দিকে। একটা ছোট্ট ছবি আর কয়েকটা সহজ নিয়ম জানলে এই ধরনের প্রতিটা প্রশ্নই সহজ হয়ে যায়।',
  ),
  levels: [
    // ─────────────────────────── BASIC ───────────────────────────
    {
      level: 'basic',
      sections: [
        {
          heading: t('The 8 directions', 'আটটি দিক'),
          body: t(
            r`Always draw **North at the top** of your page. Then East is on the right, South at the bottom and West on the left.

${COMPASS}

- **4 main directions:** North (N), East (E), South (S), West (W).
- **4 corner directions** lie exactly halfway between two main ones: North-East (NE), South-East (SE), South-West (SW), North-West (NW).
- **Opposite pairs:** N and S, E and W, NE and SW, NW and SE.

Memory line for the clockwise order: **N → E → S → W** ("Never Eat Soggy Wafers").`,
            r`খাতায় সবসময় **উত্তর ওপরের দিকে** আঁকো। তাহলে পূর্ব ডান দিকে, দক্ষিণ নিচে আর পশ্চিম বাঁ দিকে।

${COMPASS}

(ছবিতে N = উত্তর, E = পূর্ব, S = দক্ষিণ, W = পশ্চিম।)

- **৪টি প্রধান দিক:** উত্তর, পূর্ব, দক্ষিণ, পশ্চিম।
- **৪টি কোণের দিক** ঠিক দুটো প্রধান দিকের মাঝখানে: উত্তর-পূর্ব (ঈশান), দক্ষিণ-পূর্ব (অগ্নি), দক্ষিণ-পশ্চিম (নৈঋত), উত্তর-পশ্চিম (বায়ু)।
- **উল্টো জোড়া:** উত্তর–দক্ষিণ, পূর্ব–পশ্চিম, উত্তর-পূর্ব–দক্ষিণ-পশ্চিম, উত্তর-পশ্চিম–দক্ষিণ-পূর্ব।

ঘড়ির কাঁটার দিকে ক্রমটা মুখস্থ রাখো: **উত্তর → পূর্ব → দক্ষিণ → পশ্চিম**।`,
          ),
        },
        {
          heading: t('Left and right depend on where you face', 'বাঁ আর ডান নির্ভর করে তুমি কোন দিকে মুখ করে আছ তার ওপর'),
          body: t(
            r`A **right turn** is a quarter turn **clockwise** (one step forward in N → E → S → W). A **left turn** is a quarter turn **anticlockwise** (one step back).

| Facing | After a right turn | After a left turn |
|---|---|---|
| North | East | West |
| East | South | North |
| South | West | East |
| West | North | South |

Look at the South row: when you face South, your **right hand points West** and your **left hand points East**. This is the most common mistake, so stand up and try it once!

An **about turn** (turn back) is half a turn: you face the opposite direction.`,
            r`**ডানে ঘোরা** মানে ঘড়ির কাঁটার দিকে এক-চতুর্থাংশ পাক (উত্তর → পূর্ব → দক্ষিণ → পশ্চিম ক্রমে এক ধাপ সামনে)। **বাঁয়ে ঘোরা** মানে ঘড়ির কাঁটার উল্টো দিকে এক-চতুর্থাংশ পাক (এক ধাপ পিছনে)।

| মুখ যেদিকে | ডানে ঘুরলে | বাঁয়ে ঘুরলে |
|---|---|---|
| উত্তর | পূর্ব | পশ্চিম |
| পূর্ব | দক্ষিণ | উত্তর |
| দক্ষিণ | পশ্চিম | পূর্ব |
| পশ্চিম | উত্তর | দক্ষিণ |

দক্ষিণের সারিটা ভালো করে দেখো: দক্ষিণ দিকে মুখ করলে তোমার **ডান হাত পশ্চিমে** আর **বাঁ হাত পূর্বে** থাকে। এখানেই সবচেয়ে বেশি ভুল হয়, তাই একবার উঠে দাঁড়িয়ে নিজে ঘুরে দেখো!

**পিছনে ঘোরা** (about turn) মানে আধা পাক: মুখ একদম উল্টো দিকে চলে যায়।`,
          ),
        },
        {
          heading: t('Turning by degrees', 'ডিগ্রি মেপে ঘোরা'),
          body: t(
            r`Give each direction an angle, counting **clockwise from North**:

| N | NE | E | SE | S | SW | W | NW |
|---|---|---|---|---|---|---|---|
| $0^\circ$ | $45^\circ$ | $90^\circ$ | $135^\circ$ | $180^\circ$ | $225^\circ$ | $270^\circ$ | $315^\circ$ |

- Clockwise turn: **add** the angle. Anticlockwise turn: **subtract** it.
- If the result goes past $360^\circ$, subtract $360^\circ$; if it goes below $0^\circ$, add $360^\circ$.
- A right turn is $+90^\circ$, a left turn is $-90^\circ$, an about turn is $180^\circ$. Each $45^\circ$ moves you one place on the 8-point compass.`,
            r`উত্তর থেকে **ঘড়ির কাঁটার দিকে** গুনে প্রতিটা দিকের একটা কোণ ধরো:

| উত্তর | উত্তর-পূর্ব | পূর্ব | দক্ষিণ-পূর্ব | দক্ষিণ | দক্ষিণ-পশ্চিম | পশ্চিম | উত্তর-পশ্চিম |
|---|---|---|---|---|---|---|---|
| $0^\circ$ | $45^\circ$ | $90^\circ$ | $135^\circ$ | $180^\circ$ | $225^\circ$ | $270^\circ$ | $315^\circ$ |

- ঘড়ির কাঁটার দিকে ঘুরলে কোণ **যোগ** করো। উল্টো দিকে ঘুরলে **বিয়োগ** করো।
- ফল $360^\circ$ ছাড়িয়ে গেলে $360^\circ$ বাদ দাও; $0^\circ$-এর নিচে নামলে $360^\circ$ যোগ করো।
- ডানে ঘোরা $+90^\circ$, বাঁয়ে ঘোরা $-90^\circ$, পিছনে ঘোরা $180^\circ$। প্রতি $45^\circ$ মানে আট-দিকের কম্পাসে এক ঘর সরা।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Raju is facing North. He turns to his right. Which direction is he facing now?', 'রাজু উত্তর দিকে মুখ করে আছে। সে ডান দিকে ঘুরল। এখন সে কোন দিকে মুখ করে আছে?'),
          given: t('Starting direction: North; one right turn.', 'শুরুর দিক: উত্তর; একবার ডানে ঘোরা।'),
          find: t('The direction Raju faces after the turn.', 'ঘোরার পরে রাজু কোন দিকে মুখ করে আছে।'),
          method: t('A right turn moves one step clockwise in the order N → E → S → W.', 'ডানে ঘোরা মানে উত্তর → পূর্ব → দক্ষিণ → পশ্চিম ক্রমে ঘড়ির কাঁটার দিকে এক ধাপ।'),
          steps: [
            t('The step after North in the clockwise order is East.', 'ঘড়ির কাঁটার ক্রমে উত্তরের পরের ধাপ পূর্ব।'),
            t('So North → right → East.', 'তাই উত্তর → ডানে → পূর্ব।'),
          ],
          answer: t('East', 'পূর্ব'),
          why: t('Facing North with North at the top of the page, your right hand points to the right side of the page, which is East.', 'খাতায় উত্তর ওপরে রেখে উত্তরমুখী হলে ডান হাত খাতার ডান দিকে থাকে, আর সেটাই পূর্ব।'),
        },
        {
          question: t('Mitali is facing South. She turns to her left. Which direction is she facing now?', 'মিতালি দক্ষিণ দিকে মুখ করে আছে। সে বাঁ দিকে ঘুরল। এখন সে কোন দিকে মুখ করে আছে?'),
          given: t('Starting direction: South; one left turn.', 'শুরুর দিক: দক্ষিণ; একবার বাঁয়ে ঘোরা।'),
          find: t('The direction Mitali faces now.', 'মিতালি এখন কোন দিকে মুখ করে আছে।'),
          method: t('A left turn moves one step back (anticlockwise) in N → E → S → W.', 'বাঁয়ে ঘোরা মানে উত্তর → পূর্ব → দক্ষিণ → পশ্চিম ক্রমে এক ধাপ পিছনে (ঘড়ির কাঁটার উল্টো দিকে)।'),
          steps: [
            t('One step back from South in the order N → E → S → W is East.', 'উত্তর → পূর্ব → দক্ষিণ → পশ্চিম ক্রমে দক্ষিণ থেকে এক ধাপ পিছনে পূর্ব।'),
            t('So South → left → East.', 'তাই দক্ষিণ → বাঁয়ে → পূর্ব।'),
          ],
          answer: t('East', 'পূর্ব'),
          why: t('When you face South you face the bottom of the page, so your left hand points to the right side of the page, which is East. Many students wrongly say West here.', 'দক্ষিণমুখী মানে খাতার নিচের দিকে মুখ, তখন বাঁ হাত থাকে খাতার ডান দিকে, অর্থাৎ পূর্বে। অনেকে এখানে ভুল করে পশ্চিম বলে।'),
        },
        {
          question: t('Sohel is facing West. He turns right, then right again, then left. Which direction is he facing now?', 'সোহেল পশ্চিম দিকে মুখ করে আছে। সে ডানে ঘোরে, আবার ডানে, তারপর বাঁয়ে। এখন সে কোন দিকে মুখ করে আছে?'),
          given: t('Starting direction: West; turns: right, right, left.', 'শুরুর দিক: পশ্চিম; ঘোরা: ডানে, ডানে, বাঁয়ে।'),
          find: t('The final facing direction.', 'শেষে কোন দিকে মুখ।'),
          method: t('Do the turns one at a time and write down the new direction after each turn.', 'একটা একটা করে ঘোরা ধরো, আর প্রতিবার ঘোরার পর নতুন দিকটা লিখে রাখো।'),
          steps: [
            t('West → right → North.', 'পশ্চিম → ডানে → উত্তর।'),
            t('North → right → East.', 'উত্তর → ডানে → পূর্ব।'),
            t('East → left → North.', 'পূর্ব → বাঁয়ে → উত্তর।'),
          ],
          answer: t('North', 'উত্তর'),
          why: t('Two rights and one left cancel down to one net right turn, and one right turn from West gives North.', 'দুবার ডান আর একবার বাঁ কাটাকাটি করে মোট একবার ডানে ঘোরা হয়; পশ্চিম থেকে একবার ডানে ঘুরলে উত্তর।'),
        },
        {
          question: t('A boy is facing East. He turns 135° clockwise. Which direction is he facing now?', 'একটি ছেলে পূর্ব দিকে মুখ করে আছে। সে ঘড়ির কাঁটার দিকে 135° ঘুরল। এখন সে কোন দিকে মুখ করে আছে?'),
          given: t('Start: East (90°); turn: 135° clockwise.', 'শুরু: পূর্ব (90°); ঘোরা: ঘড়ির কাঁটার দিকে 135°।'),
          find: t('The new facing direction.', 'নতুন মুখের দিক।'),
          method: t('Add the clockwise angle to the starting angle, then read the direction from the angle table.', 'শুরুর কোণের সঙ্গে ঘড়ির কাঁটার দিকের কোণ যোগ করো, তারপর কোণের সারণি থেকে দিকটা পড়ো।'),
          steps: [
            t(r`East $= 90^\circ$. New angle $= 90^\circ + 135^\circ = 225^\circ$.`, r`পূর্ব $= 90^\circ$। নতুন কোণ $= 90^\circ + 135^\circ = 225^\circ$।`),
            t(r`$225^\circ$ is South-West.`, r`$225^\circ$ হল দক্ষিণ-পশ্চিম।`),
          ],
          answer: t('South-West', 'দক্ষিণ-পশ্চিম'),
          why: t('135° is three 45° steps: East → South-East → South → South-West.', '135° মানে 45°-এর তিনটে ধাপ: পূর্ব → দক্ষিণ-পূর্ব → দক্ষিণ → দক্ষিণ-পশ্চিম।'),
        },
        {
          question: t('Priya is facing North-East. She turns 90° anticlockwise. Which direction is she facing now?', 'প্রিয়া উত্তর-পূর্ব দিকে মুখ করে আছে। সে ঘড়ির কাঁটার উল্টো দিকে 90° ঘুরল। এখন সে কোন দিকে মুখ করে আছে?'),
          given: t('Start: North-East (45°); turn: 90° anticlockwise.', 'শুরু: উত্তর-পূর্ব (45°); ঘোরা: ঘড়ির কাঁটার উল্টো দিকে 90°।'),
          find: t('The new facing direction.', 'নতুন মুখের দিক।'),
          method: t('Subtract the anticlockwise angle; if the answer is below 0°, add 360°.', 'উল্টো দিকের কোণ বিয়োগ করো; ফল 0°-এর নিচে গেলে 360° যোগ করো।'),
          steps: [
            t(r`$45^\circ - 90^\circ = -45^\circ$, and $-45^\circ + 360^\circ = 315^\circ$.`, r`$45^\circ - 90^\circ = -45^\circ$, আর $-45^\circ + 360^\circ = 315^\circ$।`),
            t(r`$315^\circ$ is North-West.`, r`$315^\circ$ হল উত্তর-পশ্চিম।`),
          ],
          answer: t('North-West', 'উত্তর-পশ্চিম'),
          why: t('90° is two 45° steps back: North-East → North → North-West.', '90° মানে 45°-এর দুটো ধাপ পিছনে: উত্তর-পূর্ব → উত্তর → উত্তর-পশ্চিম।'),
        },
        {
          question: t('Kamal walks 5 km East, then 5 km West, then 3 km South. How far is he from the start, and in which direction?', 'কমল 5 কিমি পূর্বে, তারপর 5 কিমি পশ্চিমে, তারপর 3 কিমি দক্ষিণে হাঁটে। শুরুর জায়গা থেকে সে কত দূরে, কোন দিকে?'),
          given: t('Walks: 5 km E, 5 km W, 3 km S.', 'হাঁটা: 5 কিমি পূর্ব, 5 কিমি পশ্চিম, 3 কিমি দক্ষিণ।'),
          find: t('Distance and direction of Kamal from the start.', 'শুরুর জায়গা থেকে কমলের দূরত্ব ও দিক।'),
          method: t('Add East–West and North–South separately; opposite walks cancel.', 'পূর্ব–পশ্চিম আর উত্তর–দক্ষিণ আলাদা করে যোগ করো; উল্টো দিকের হাঁটা কাটাকাটি হয়।'),
          steps: [
            t('East–West: 5 E − 5 W = 0.', 'পূর্ব–পশ্চিম: 5 পূর্ব − 5 পশ্চিম = 0।'),
            t('North–South: 3 km South.', 'উত্তর–দক্ষিণ: 3 কিমি দক্ষিণ।'),
          ],
          answer: t('3 km South', '3 কিমি দক্ষিণে'),
          why: t('Going 5 km East and coming back 5 km West brings him back to the start line, so only the 3 km South remains. (13 km is the total walked, not the distance from the start.)', '5 কিমি পূর্বে গিয়ে 5 কিমি পশ্চিমে ফিরলে সে আবার শুরুর জায়গায়, তাই শুধু 3 কিমি দক্ষিণ বাকি থাকে। (13 কিমি হল মোট হাঁটা পথ, শুরু থেকে দূরত্ব নয়।)'),
        },
        {
          question: t('Anita walks 3 km North, then turns right and walks 4 km. What is the shortest distance between her and the starting point?', 'অনিতা 3 কিমি উত্তরে হাঁটে, তারপর ডানে ঘুরে 4 কিমি হাঁটে। শুরুর জায়গা থেকে তার সবচেয়ে কম দূরত্ব কত?'),
          given: t('3 km North; then a right turn (to East) and 4 km.', '3 কিমি উত্তর; তারপর ডানে ঘুরে (পূর্বে) 4 কিমি।'),
          find: t('The straight-line distance from the start.', 'শুরু থেকে সোজাসুজি দূরত্ব।'),
          method: t('The two walks are at a right angle, so use Pythagoras: distance = √(a² + b²).', 'দুটো হাঁটা সমকোণে, তাই পিথাগোরাস ব্যবহার করো: দূরত্ব = √(a² + b²)।'),
          steps: [
            t('Facing North, a right turn means East. So she is 3 km North and 4 km East of the start.', 'উত্তরমুখী অবস্থায় ডানে ঘুরলে পূর্ব। তাই সে শুরু থেকে 3 কিমি উত্তরে আর 4 কিমি পূর্বে।'),
            t(r`Shortest distance $= \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5$ km.`, r`সবচেয়ে কম দূরত্ব $= \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5$ কিমি।`),
          ],
          answer: t('5 km', '5 কিমি'),
          why: t('The start, the turning point and the end make a right-angled triangle with sides 3 and 4; its long side is 5 (the 3-4-5 triple).', 'শুরু, বাঁকের জায়গা আর শেষ বিন্দু মিলে 3 ও 4 বাহুর একটা সমকোণী ত্রিভুজ; তার অতিভুজ 5 (3-4-5 ত্রয়ী)।'),
        },
        {
          question: t('Bapi walks 4 km North, then turns right and walks 4 km. In which direction is he now from the starting point?', 'বাপি 4 কিমি উত্তরে হাঁটে, তারপর ডানে ঘুরে 4 কিমি হাঁটে। শুরুর জায়গা থেকে সে এখন কোন দিকে?'),
          given: t('4 km North; right turn (to East); 4 km.', '4 কিমি উত্তর; ডানে ঘোরা (পূর্বে); 4 কিমি।'),
          find: t('Bapi’s direction as seen from the start.', 'শুরুর জায়গা থেকে দেখলে বাপি কোন দিকে।'),
          method: t('Find the net North–South and East–West parts, then join their names.', 'মোট উত্তর–দক্ষিণ আর পূর্ব–পশ্চিম অংশ বের করে দুটো দিকের নাম জুড়ে দাও।'),
          steps: [
            t('North → right → East. Net: 4 km North and 4 km East.', 'উত্তর → ডানে → পূর্ব। মোট: 4 কিমি উত্তর আর 4 কিমি পূর্ব।'),
            t('Both a North part and an East part, so he is North-East of the start.', 'উত্তর অংশ আর পূর্ব অংশ দুটোই আছে, তাই সে শুরুর উত্তর-পূর্বে।'),
          ],
          answer: t('North-East', 'উত্তর-পূর্ব'),
          why: t('He is up and to the right of the start on the page, which is the North-East corner. Because both parts are equal (4 and 4), it is exactly North-East.', 'খাতায় সে শুরুর ওপরে আর ডানে, মানে উত্তর-পূর্ব কোণে। দুটো অংশ সমান (4 আর 4) বলে একদম ঠিক উত্তর-পূর্ব।'),
        },
        {
          question: t('One morning after sunrise, Rina stood in a field and her shadow fell exactly behind her. Which direction was she facing?', 'এক সকালে সূর্যোদয়ের পর রিনা মাঠে দাঁড়িয়ে ছিল, আর তার ছায়া পড়েছিল ঠিক তার পিছনে। সে কোন দিকে মুখ করে ছিল?'),
          given: t('Time: morning; the shadow is behind Rina.', 'সময়: সকাল; ছায়া রিনার পিছনে।'),
          find: t('The direction Rina faces.', 'রিনা কোন দিকে মুখ করে আছে।'),
          method: t('Morning sun is in the East, so shadows fall to the West. Then place the shadow on the given side.', 'সকালে সূর্য পূর্বে, তাই ছায়া পড়ে পশ্চিমে। তারপর ছায়াটা দেওয়া পাশে বসাও।'),
          steps: [
            t('Morning: sun in the East, shadow points West.', 'সকাল: সূর্য পূর্বে, ছায়া পশ্চিম দিকে।'),
            t('The shadow is behind her, so her back is to the West and she faces the opposite way: East.', 'ছায়া পিছনে, মানে তার পিঠ পশ্চিমে, তাই মুখ উল্টো দিকে: পূর্বে।'),
          ],
          answer: t('East', 'পূর্ব'),
          why: t('A shadow always points away from the sun. If the shadow is behind you, you are looking straight at the sun, and in the morning the sun is in the East.', 'ছায়া সবসময় সূর্যের উল্টো দিকে পড়ে। ছায়া পিছনে মানে তুমি সোজা সূর্যের দিকে তাকিয়ে আছ, আর সকালে সূর্য থাকে পূর্বে।'),
        },
        {
          question: t('Village P is South-East of village Q. In which direction is Q from P?', 'গ্রাম P, গ্রাম Q-এর দক্ষিণ-পূর্বে। P থেকে Q কোন দিকে?'),
          given: t('P is South-East of Q.', 'P আছে Q-এর দক্ষিণ-পূর্বে।'),
          find: t('The direction of Q as seen from P.', 'P থেকে দেখলে Q কোন দিকে।'),
          method: t('Swapping "from" and "to" gives the exact opposite direction.', '"থেকে" আর "কোন দিকে" অদলবদল করলে দিকটা ঠিক উল্টো হয়ে যায়।'),
          steps: [
            t('"P from Q" is South-East.', '"Q থেকে P" হল দক্ষিণ-পূর্ব।'),
            t('"Q from P" is the opposite of South-East, which is North-West.', '"P থেকে Q" হল দক্ষিণ-পূর্বের উল্টো, অর্থাৎ উত্তর-পশ্চিম।'),
          ],
          answer: t('North-West', 'উত্তর-পশ্চিম'),
          why: t('If you walk from Q to P you go towards the South-East; walking back from P to Q you go the opposite way, North-West.', 'Q থেকে P-তে যেতে দক্ষিণ-পূর্বে হাঁটতে হয়; P থেকে Q-তে ফিরতে উল্টো দিকে, অর্থাৎ উত্তর-পশ্চিমে।'),
        },
      ],
    },
    // ─────────────────────── INTERMEDIATE ───────────────────────
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Keep a running (x, y)', 'চলতি (x, y) হিসাব রাখো'),
          body: t(
            r`Treat the start as the point $(0, 0)$, like a graph.

- East adds to $x$, West subtracts from $x$.
- North adds to $y$, South subtracts from $y$.

After every walk, update $(x, y)$. At the end:

- $x > 0$ means East, $x < 0$ means West; $y > 0$ means North, $y < 0$ means South.
- If one of them is $0$, the answer is a main direction. If both are non-zero, it is a corner direction (NE, SE, SW or NW).

Example: 6 km N, 8 km E, 2 km S gives $(0,0) \to (0,6) \to (8,6) \to (8,4)$, so the end is 8 km East and 4 km North of the start.`,
            r`শুরুর জায়গাকে গ্রাফের মতো $(0, 0)$ বিন্দু ধরো।

- পূর্বে হাঁটলে $x$ বাড়ে, পশ্চিমে হাঁটলে $x$ কমে।
- উত্তরে হাঁটলে $y$ বাড়ে, দক্ষিণে হাঁটলে $y$ কমে।

প্রতিবার হাঁটার পর $(x, y)$ বদলে লেখো। শেষে:

- $x > 0$ মানে পূর্ব, $x < 0$ মানে পশ্চিম; $y > 0$ মানে উত্তর, $y < 0$ মানে দক্ষিণ।
- একটা $0$ হলে উত্তর একটা প্রধান দিক। দুটোই শূন্য না হলে উত্তর একটা কোণের দিক (উত্তর-পূর্ব, দক্ষিণ-পূর্ব, দক্ষিণ-পশ্চিম বা উত্তর-পশ্চিম)।

উদাহরণ: 6 কিমি উত্তর, 8 কিমি পূর্ব, 2 কিমি দক্ষিণ হলে $(0,0) \to (0,6) \to (8,6) \to (8,4)$, অর্থাৎ শেষ বিন্দু শুরু থেকে 8 কিমি পূর্বে আর 4 কিমি উত্তরে।`,
          ),
        },
        {
          heading: t('Shortest distance with Pythagoras', 'পিথাগোরাস দিয়ে সবচেয়ে কম দূরত্ব'),
          body: t(
            r`The net East–West part and the net North–South part meet at a right angle. The straight line from the start to the end is the long side of that right triangle:

$$d = \sqrt{x^2 + y^2}$$

Learn these triples by heart, they come again and again:

| Sides | Shortest distance |
|---|---|
| 3 and 4 | 5 |
| 6 and 8 | 10 |
| 5 and 12 | 13 |
| 8 and 15 | 17 |

Do not confuse this with the **total distance walked**, which is simply the sum of all the walks.`,
            r`মোট পূর্ব–পশ্চিম অংশ আর মোট উত্তর–দক্ষিণ অংশ সমকোণে মেলে। শুরু থেকে শেষ পর্যন্ত সোজা রেখাটা সেই সমকোণী ত্রিভুজের অতিভুজ:

$$d = \sqrt{x^2 + y^2}$$

এই ত্রয়ীগুলো মুখস্থ রাখো, পরীক্ষায় বারবার আসে:

| দুই বাহু | সবচেয়ে কম দূরত্ব |
|---|---|
| 3 আর 4 | 5 |
| 6 আর 8 | 10 |
| 5 আর 12 | 13 |
| 8 আর 15 | 17 |

এটাকে **মোট হাঁটা পথের** সঙ্গে গুলিয়ে ফেলো না; মোট হাঁটা পথ হল সব হাঁটার সোজা যোগফল।`,
          ),
        },
        {
          heading: t('Drawing a path', 'পথটা আঁকা'),
          body: t(
            r`Draw each walk as a line, turning at the right corner. For "7 m South, turn left 5 m, turn right 5 m":

${F}
 Start
   |
   | 7 m (S)
   |
   +-------+   5 m (E)
           |
           | 5 m (S)
          End
${F}

Now it is easy to see: the end is $7 + 5 = 12$ m South and $5$ m East of the start.`,
            r`প্রতিটা হাঁটা একটা রেখা হিসেবে আঁকো, ঠিক কোণে ঘুরিয়ে। "7 মিটার দক্ষিণে, বাঁয়ে ঘুরে 5 মিটার, ডানে ঘুরে 5 মিটার" হলে:

${F}
 Start
   |
   | 7 m (S)
   |
   +-------+   5 m (E)
           |
           | 5 m (S)
          End
${F}

(Start = শুরু, End = শেষ, S = দক্ষিণ, E = পূর্ব।) এবার সহজেই দেখা যাচ্ছে: শেষ বিন্দু শুরু থেকে $7 + 5 = 12$ মিটার দক্ষিণে আর $5$ মিটার পূর্বে।`,
          ),
        },
      ],
      examples: [
        {
          question: t('Amit walks 7 m South, turns left and walks 5 m, then turns right and walks 5 m. How far is he from the start, and in which direction?', 'অমিত 7 মিটার দক্ষিণে হাঁটে, বাঁয়ে ঘুরে 5 মিটার হাঁটে, তারপর ডানে ঘুরে 5 মিটার হাঁটে। শুরুর জায়গা থেকে সে কত দূরে, কোন দিকে?'),
          steps: [
            t('Facing South, left = East (5 m). Facing East, right = South (5 m).', 'দক্ষিণমুখী অবস্থায় বাঁয়ে = পূর্ব (5 মিটার)। পূর্বমুখী অবস্থায় ডানে = দক্ষিণ (5 মিটার)।'),
            t(r`Running $(x, y)$: $(0,-7) \to (5,-7) \to (5,-12)$. So 5 m East and 12 m South.`, r`চলতি $(x, y)$: $(0,-7) \to (5,-7) \to (5,-12)$। অর্থাৎ 5 মিটার পূর্ব আর 12 মিটার দক্ষিণ।`),
            t(r`Distance $= \sqrt{5^2 + 12^2} = \sqrt{169} = 13$ m; South part and East part, so South-East.`, r`দূরত্ব $= \sqrt{5^2 + 12^2} = \sqrt{169} = 13$ মিটার; দক্ষিণ আর পূর্ব অংশ, তাই দক্ষিণ-পূর্ব।`),
          ],
          answer: t('13 m, South-East of the start', 'শুরু থেকে 13 মিটার, দক্ষিণ-পূর্ব দিকে'),
        },
        {
          question: t('From his house, Lalan walks 20 km West, turns left and walks 15 km, turns left again and walks 30 km, then turns left and walks 15 km. How far is he from his house now?', 'লালন বাড়ি থেকে 20 কিমি পশ্চিমে হাঁটে, বাঁয়ে ঘুরে 15 কিমি হাঁটে, আবার বাঁয়ে ঘুরে 30 কিমি হাঁটে, তারপর বাঁয়ে ঘুরে 15 কিমি হাঁটে। এখন সে বাড়ি থেকে কত দূরে?'),
          steps: [
            t('Directions: West → left → South → left → East → left → North.', 'দিক: পশ্চিম → বাঁয়ে → দক্ষিণ → বাঁয়ে → পূর্ব → বাঁয়ে → উত্তর।'),
            t('East–West: 30 E − 20 W = 10 km East. North–South: 15 S − 15 N = 0.', 'পূর্ব–পশ্চিম: 30 পূর্ব − 20 পশ্চিম = 10 কিমি পূর্ব। উত্তর–দক্ষিণ: 15 দক্ষিণ − 15 উত্তর = 0।'),
            t('So he is 10 km East of his house. (80 km is the total walked.)', 'তাই সে বাড়ি থেকে 10 কিমি পূর্বে। (80 কিমি হল মোট হাঁটা পথ।)'),
          ],
          answer: t('10 km (towards the East)', '10 কিমি (পূর্ব দিকে)'),
        },
        {
          question: t('A man is facing North-West. He turns 90° clockwise, then 180° clockwise, then 45° anticlockwise. Which direction is he facing now?', 'একজন লোক উত্তর-পশ্চিম দিকে মুখ করে আছে। সে ঘড়ির কাঁটার দিকে 90° ঘোরে, তারপর ঘড়ির কাঁটার দিকে 180°, তারপর ঘড়ির কাঁটার উল্টো দিকে 45°। এখন সে কোন দিকে মুখ করে আছে?'),
          steps: [
            t(r`Net turn $= +90^\circ + 180^\circ - 45^\circ = +225^\circ$ (clockwise).`, r`মোট ঘোরা $= +90^\circ + 180^\circ - 45^\circ = +225^\circ$ (ঘড়ির কাঁটার দিকে)।`),
            t(r`North-West $= 315^\circ$. $315^\circ + 225^\circ = 540^\circ$, and $540^\circ - 360^\circ = 180^\circ$.`, r`উত্তর-পশ্চিম $= 315^\circ$। $315^\circ + 225^\circ = 540^\circ$, আর $540^\circ - 360^\circ = 180^\circ$।`),
            t(r`$180^\circ$ is South.`, r`$180^\circ$ হল দক্ষিণ।`),
          ],
          answer: t('South', 'দক্ষিণ'),
        },
        {
          question: t('A soldier is facing South. He is ordered: "Right turn, about turn, left turn." Which direction does he face at the end?', 'একজন সৈনিক দক্ষিণ দিকে মুখ করে আছে। তাকে আদেশ দেওয়া হল: "ডাইনে মুড়, পিছে মুড়, বাঁয়ে মুড়।" শেষে সে কোন দিকে মুখ করে থাকবে?'),
          steps: [
            t(r`Right $= +90^\circ$, about turn $= 180^\circ$, left $= -90^\circ$. Net $= +180^\circ$.`, r`ডাইনে $= +90^\circ$, পিছে $= 180^\circ$, বাঁয়ে $= -90^\circ$। মোট $= +180^\circ$।`),
            t('A net half turn means the opposite of the start: the opposite of South is North.', 'মোট আধা পাক মানে শুরুর ঠিক উল্টো দিক: দক্ষিণের উল্টো উত্তর।'),
            t('Check step by step: South → right → West → about → East → left → North.', 'ধাপে ধাপে যাচাই: দক্ষিণ → ডাইনে → পশ্চিম → পিছে → পূর্ব → বাঁয়ে → উত্তর।'),
          ],
          answer: t('North', 'উত্তর'),
        },
      ],
    },
    // ───────────────────────── ADVANCED ─────────────────────────
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Shadow puzzles', 'ছায়ার ধাঁধা'),
          body: t(
            r`- **Morning:** the sun is in the East, so shadows fall to the **West**.
- **Evening:** the sun is in the West, so shadows fall to the **East**.
- **Noon:** the sun is almost overhead, so there is almost no side shadow; exam questions avoid noon.

Method: (1) find where the shadow points, (2) put that direction on the side given (left, right, front, back), (3) read which way the person faces.

| Shadow is on your... | You face... |
|---|---|
| front | the shadow's direction |
| back | opposite of the shadow |
| right | one left turn from the shadow |
| left | one right turn from the shadow |

If two people stand **face to face**, they face opposite directions.`,
            r`- **সকাল:** সূর্য পূর্বে, তাই ছায়া পড়ে **পশ্চিমে**।
- **বিকেল/সন্ধ্যা:** সূর্য পশ্চিমে, তাই ছায়া পড়ে **পূর্বে**।
- **দুপুর:** সূর্য প্রায় মাথার ওপরে, তাই পাশে ছায়া প্রায় পড়ে না; পরীক্ষায় দুপুরের প্রশ্ন সাধারণত আসে না।

পদ্ধতি: (১) ছায়া কোন দিকে পড়েছে বের করো, (২) সেই দিকটা দেওয়া পাশে (বাঁ, ডান, সামনে, পিছনে) বসাও, (৩) লোকটি কোন দিকে মুখ করে আছে পড়ে নাও।

| ছায়া তোমার... | তোমার মুখ... |
|---|---|
| সামনে | ছায়ার দিকেই |
| পিছনে | ছায়ার উল্টো দিকে |
| ডানে | ছায়ার দিক থেকে একবার বাঁয়ে ঘুরলে যে দিক |
| বাঁয়ে | ছায়ার দিক থেকে একবার ডানে ঘুরলে যে দিক |

দুজন **মুখোমুখি** দাঁড়ালে তাদের মুখ উল্টো দিকে থাকে।`,
          ),
        },
        {
          heading: t('Map rotated (directions renamed)', 'মানচিত্র ঘোরানো (দিকের নাম বদল)'),
          body: t(
            r`Sometimes the question says "North-East is called West" and asks what another direction is called. The whole compass has simply been **rotated**, so every direction moves by the **same angle**.

1. Find the rotation: new angle $-$ old angle. Example: NE ($45^\circ$) becomes W ($270^\circ$): rotation $= 270^\circ - 45^\circ = 225^\circ$ clockwise.
2. Add the same rotation to the direction asked. South ($180^\circ$) $+ 225^\circ = 405^\circ = 45^\circ$, so South is called **North-East**.

If the question gives two renamings, check that both give the same rotation.`,
            r`কখনও প্রশ্নে বলা থাকে "উত্তর-পূর্বকে পশ্চিম বলা হয়", আর জানতে চাওয়া হয় অন্য একটা দিককে কী বলা হবে। আসলে পুরো কম্পাসটাই **ঘুরিয়ে** দেওয়া হয়েছে, তাই প্রতিটা দিক **একই কোণে** সরে।

১. ঘোরার কোণ বের করো: নতুন কোণ $-$ পুরোনো কোণ। উদাহরণ: উত্তর-পূর্ব ($45^\circ$) হয়ে গেল পশ্চিম ($270^\circ$): ঘোরা $= 270^\circ - 45^\circ = 225^\circ$ ঘড়ির কাঁটার দিকে।
২. যে দিকটা চাওয়া হয়েছে তাতে একই কোণ যোগ করো। দক্ষিণ ($180^\circ$) $+ 225^\circ = 405^\circ = 45^\circ$, তাই দক্ষিণকে বলা হবে **উত্তর-পূর্ব**।

প্রশ্নে দুটো নাম-বদল দেওয়া থাকলে দেখে নাও দুটো থেকেই একই ঘোরা আসছে কি না।`,
          ),
        },
        {
          heading: t('Two people and the reverse question', 'দুজন মানুষ আর উল্টো প্রশ্ন'),
          body: t(
            r`- When two people start from the same point, find each one's $(x, y)$ and **subtract** to get the gap between them. Then use Pythagoras on that gap.
- "Where is **he** from the start?" and "Where is the **start** from him?" have opposite answers (NE ↔ SW, NW ↔ SE).
- "How far is he from the start?" means the straight-line distance, **not** the total distance walked.`,
            r`- দুজন একই জায়গা থেকে রওনা দিলে প্রত্যেকের $(x, y)$ বের করো, তারপর **বিয়োগ** করে দুজনের মধ্যে ফাঁক বের করো। সেই ফাঁকে পিথাগোরাস লাগাও।
- "শুরু থেকে **সে** কোন দিকে?" আর "তার থেকে **শুরুর জায়গা** কোন দিকে?"—এই দুটোর উত্তর একদম উল্টো (উত্তর-পূর্ব ↔ দক্ষিণ-পশ্চিম, উত্তর-পশ্চিম ↔ দক্ষিণ-পূর্ব)।
- "শুরু থেকে সে কত দূরে?" মানে সোজাসুজি দূরত্ব, মোট হাঁটা পথ **নয়**।`,
          ),
        },
      ],
      examples: [
        {
          question: t('One evening, Arjun and Babul were standing face to face, talking. Arjun’s shadow fell exactly to his right. Which direction was Babul facing?', 'এক বিকেলে অর্জুন আর বাবুল মুখোমুখি দাঁড়িয়ে কথা বলছিল। অর্জুনের ছায়া পড়েছিল ঠিক তার ডান দিকে। বাবুল কোন দিকে মুখ করে ছিল?'),
          steps: [
            t('Evening: the sun is in the West, so the shadow points East. Arjun’s right hand points East.', 'বিকেল: সূর্য পশ্চিমে, তাই ছায়া পূর্বে। অর্জুনের ডান হাত পূর্ব দিকে।'),
            t('If your right hand points East, you face North. So Arjun faces North.', 'ডান হাত পূর্বে থাকলে মুখ থাকে উত্তরে। তাই অর্জুন উত্তরমুখী।'),
            t('Babul faces Arjun, so Babul faces the opposite way: South.', 'বাবুল অর্জুনের মুখোমুখি, তাই বাবুলের মুখ উল্টো দিকে: দক্ষিণে।'),
          ],
          answer: t('South', 'দক্ষিণ'),
        },
        {
          question: t('In a new code, South-East is called North, and North-East is called West. What is West called?', 'একটা নতুন সংকেতে দক্ষিণ-পূর্বকে বলা হয় উত্তর, আর উত্তর-পূর্বকে বলা হয় পশ্চিম। তাহলে পশ্চিমকে কী বলা হবে?'),
          steps: [
            t(r`South-East ($135^\circ$) → North ($0^\circ$): rotation $= 0^\circ - 135^\circ = -135^\circ$ (135° anticlockwise).`, r`দক্ষিণ-পূর্ব ($135^\circ$) → উত্তর ($0^\circ$): ঘোরা $= 0^\circ - 135^\circ = -135^\circ$ (ঘড়ির কাঁটার উল্টো দিকে 135°)।`),
            t(r`Check with the second clue: North-East ($45^\circ$) $- 135^\circ = -90^\circ = 270^\circ$, which is West. Both clues agree.`, r`দ্বিতীয় সূত্র দিয়ে যাচাই: উত্তর-পূর্ব ($45^\circ$) $- 135^\circ = -90^\circ = 270^\circ$, অর্থাৎ পশ্চিম। দুটো সূত্রই মিলছে।`),
            t(r`West ($270^\circ$) $- 135^\circ = 135^\circ$, which is South-East.`, r`পশ্চিম ($270^\circ$) $- 135^\circ = 135^\circ$, অর্থাৎ দক্ষিণ-পূর্ব।`),
          ],
          answer: t('South-East', 'দক্ষিণ-পূর্ব'),
        },
        {
          question: t('Ravi and Sohan start from the same point. Ravi walks 5 km North and then 4 km East. Sohan walks 3 km South and then 2 km West. How far apart are they, and in which direction is Sohan from Ravi?', 'রবি আর সোহন একই জায়গা থেকে রওনা দেয়। রবি 5 কিমি উত্তরে তারপর 4 কিমি পূর্বে হাঁটে। সোহন 3 কিমি দক্ষিণে তারপর 2 কিমি পশ্চিমে হাঁটে। তারা একে অপরের থেকে কত দূরে, আর রবির থেকে সোহন কোন দিকে?'),
          steps: [
            t(r`Ravi ends at $(4, 5)$; Sohan ends at $(-2, -3)$.`, r`রবি শেষে $(4, 5)$ বিন্দুতে; সোহন শেষে $(-2, -3)$ বিন্দুতে।`),
            t(r`Gap: East–West $= 4 - (-2) = 6$ km; North–South $= 5 - (-3) = 8$ km.`, r`ফাঁক: পূর্ব–পশ্চিম $= 4 - (-2) = 6$ কিমি; উত্তর–দক্ষিণ $= 5 - (-3) = 8$ কিমি।`),
            t(r`Distance $= \sqrt{6^2 + 8^2} = \sqrt{100} = 10$ km. Sohan is lower and to the left of Ravi, so South-West of him.`, r`দূরত্ব $= \sqrt{6^2 + 8^2} = \sqrt{100} = 10$ কিমি। সোহন রবির নিচে আর বাঁ দিকে, তাই রবির দক্ষিণ-পশ্চিমে।`),
          ],
          answer: t('10 km apart; Sohan is South-West of Ravi', 'দূরত্ব 10 কিমি; সোহন রবির দক্ষিণ-পশ্চিমে'),
        },
        {
          question: t('Mou leaves home and walks 9 m South, turns right and walks 10 m, turns right and walks 15 m, turns right and walks 4 m, then turns left and walks 2 m. How far is she from home, and in which direction is her home from her?', 'মৌ বাড়ি থেকে বেরিয়ে 9 মিটার দক্ষিণে হাঁটে, ডানে ঘুরে 10 মিটার, আবার ডানে ঘুরে 15 মিটার, আবার ডানে ঘুরে 4 মিটার, তারপর বাঁয়ে ঘুরে 2 মিটার হাঁটে। বাড়ি থেকে সে কত দূরে, আর তার থেকে বাড়ি কোন দিকে?'),
          steps: [
            t('Directions: South → right → West → right → North → right → East → left → North.', 'দিক: দক্ষিণ → ডানে → পশ্চিম → ডানে → উত্তর → ডানে → পূর্ব → বাঁয়ে → উত্তর।'),
            t(r`Running $(x, y)$: $(0,-9) \to (-10,-9) \to (-10,6) \to (-6,6) \to (-6,8)$.`, r`চলতি $(x, y)$: $(0,-9) \to (-10,-9) \to (-10,6) \to (-6,6) \to (-6,8)$।`),
            t(r`Distance $= \sqrt{6^2 + 8^2} = 10$ m. Mou is North-West of home, so home is South-East of Mou. (40 m is the total walked.)`, r`দূরত্ব $= \sqrt{6^2 + 8^2} = 10$ মিটার। মৌ বাড়ির উত্তর-পশ্চিমে, তাই মৌ-এর থেকে বাড়ি দক্ষিণ-পূর্বে। (40 মিটার হল মোট হাঁটা পথ।)`),
          ],
          answer: t('10 m; home is South-East of her', '10 মিটার; বাড়ি তার দক্ষিণ-পূর্বে'),
        },
      ],
    },
  ],
  strategy: {
    heading: t('A step-by-step plan for every direction question', 'দিকের যেকোনো প্রশ্নের ধাপে ধাপে কৌশল'),
    sections: [
      { heading: t('1. Draw the compass first', '১. আগে কম্পাস আঁকো'), body: t('In a corner of your rough page, draw a small plus sign with N at the top, E on the right, S at the bottom and W on the left. Never change it during the question.', 'রাফ খাতার এক কোণে একটা ছোট যোগচিহ্ন আঁকো: ওপরে উত্তর, ডানে পূর্ব, নিচে দক্ষিণ, বাঁয়ে পশ্চিম। প্রশ্ন শেষ না হওয়া পর্যন্ত এটা বদলাবে না।') },
      { heading: t('2. Mark the start point', '২. শুরুর বিন্দু চিহ্নিত করো'), body: t('Put a dot for the start and call it (0, 0). Write the direction the person faces at the start.', 'শুরুর জায়গায় একটা বিন্দু দাও, ওটাকে (0, 0) ধরো। শুরুতে লোকটি কোন দিকে মুখ করে আছে লিখে রাখো।') },
      { heading: t('3. Turn every left/right into a compass direction', '৩. প্রতিটা বাঁ/ডানকে কম্পাসের দিকে বদলাও'), body: t('Use the current facing direction: right = one step clockwise, left = one step anticlockwise, about turn = opposite. For degrees, add (clockwise) or subtract (anticlockwise).', 'এখন যেদিকে মুখ সেটা থেকে হিসাব করো: ডানে = ঘড়ির কাঁটার দিকে এক ধাপ, বাঁয়ে = উল্টো দিকে এক ধাপ, পিছনে = উল্টো দিক। ডিগ্রি হলে যোগ (ঘড়ির কাঁটার দিকে) বা বিয়োগ (উল্টো দিকে) করো।') },
      { heading: t('4. Keep a running (x, y)', '৪. চলতি (x, y) হিসাব রাখো'), body: t('After each walk, update the point: East +x, West −x, North +y, South −y. Draw the line on paper too, so you can see the shape.', 'প্রতিটা হাঁটার পর বিন্দুটা বদলাও: পূর্বে +x, পশ্চিমে −x, উত্তরে +y, দক্ষিণে −y। কাগজে রেখাটাও আঁকো, তাহলে আকারটা চোখে পড়বে।') },
      { heading: t('5. Answer exactly what is asked', '৫. ঠিক যা চাওয়া হয়েছে তার উত্তর দাও'), body: t('Distance from the start: √(x² + y²). Direction: read the signs of x and y. Facing direction: the last direction after the last turn. Total walked: add all walks.', 'শুরু থেকে দূরত্ব: √(x² + y²)। দিক: x আর y-এর চিহ্ন দেখে বলো। মুখের দিক: শেষ ঘোরার পরের দিক। মোট হাঁটা পথ: সব হাঁটা যোগ করো।') },
      { heading: t('6. Check "from whom"', '৬. "কার থেকে" দেখে নাও'), body: t('Before choosing an option, read again: is it "he from the start" or "the start from him"? If it is the second, take the opposite direction.', 'বিকল্প বাছার আগে আবার পড়ো: "শুরু থেকে সে" নাকি "তার থেকে শুরু"? দ্বিতীয়টা হলে উল্টো দিক নাও।') },
    ],
  },
  practice: {
    question: t('Sumon walks 6 km North, then turns left and walks 8 km. How far is he from the start, and in which direction?', 'সুমন 6 কিমি উত্তরে হাঁটে, তারপর বাঁয়ে ঘুরে 8 কিমি হাঁটে। শুরু থেকে সে কত দূরে, কোন দিকে?'),
    steps: [
      t(r`Facing North, left = West. Running $(x, y)$: $(0, 6) \to (-8, 6)$.`, r`উত্তরমুখী অবস্থায় বাঁয়ে = পশ্চিম। চলতি $(x, y)$: $(0, 6) \to (-8, 6)$।`),
      t(r`Distance $= \sqrt{8^2 + 6^2} = \sqrt{100} = 10$ km; West and North parts, so North-West.`, r`দূরত্ব $= \sqrt{8^2 + 6^2} = \sqrt{100} = 10$ কিমি; পশ্চিম আর উত্তর অংশ, তাই উত্তর-পশ্চিম।`),
    ],
    answer: t('10 km, North-West of the start', 'শুরু থেকে 10 কিমি, উত্তর-পশ্চিমে'),
  },
  rules: [
    {
      label: t('Right and left turns', 'ডানে আর বাঁয়ে ঘোরা'),
      latex: r`\text{Right} = +90^\circ \;(\text{clockwise}),\qquad \text{Left} = -90^\circ \;(\text{anticlockwise})`,
      explain: t('Clockwise order is N → E → S → W → N. A right turn moves one step forward, a left turn one step back.', 'ঘড়ির কাঁটার ক্রম: উত্তর → পূর্ব → দক্ষিণ → পশ্চিম → উত্তর। ডানে ঘুরলে এক ধাপ সামনে, বাঁয়ে ঘুরলে এক ধাপ পিছনে।'),
    },
    {
      label: t('Turning by degrees', 'ডিগ্রিতে ঘোরা'),
      latex: r`\text{new angle} = (\text{old angle} \pm \text{turn}) \bmod 360^\circ`,
      explain: t('Measure from North clockwise (N 0°, E 90°, S 180°, W 270°). Add for clockwise, subtract for anticlockwise.', 'উত্তর থেকে ঘড়ির কাঁটার দিকে মাপো (উত্তর 0°, পূর্ব 90°, দক্ষিণ 180°, পশ্চিম 270°)। ঘড়ির কাঁটার দিকে যোগ, উল্টো দিকে বিয়োগ।'),
    },
    {
      label: t('Shortest distance from the start', 'শুরু থেকে সবচেয়ে কম দূরত্ব'),
      latex: r`d = \sqrt{x^2 + y^2}`,
      explain: t('x = net East–West walk, y = net North–South walk. Triples: 3-4-5, 6-8-10, 5-12-13, 8-15-17.', 'x = মোট পূর্ব–পশ্চিম হাঁটা, y = মোট উত্তর–দক্ষিণ হাঁটা। ত্রয়ী: 3-4-5, 6-8-10, 5-12-13, 8-15-17।'),
    },
    {
      label: t('Net displacement', 'মোট সরণ'),
      latex: r`x = E - W,\qquad y = N - S`,
      explain: t('Add the East walks and subtract the West walks; add the North walks and subtract the South walks.', 'পূর্বের হাঁটা যোগ করে পশ্চিমের হাঁটা বাদ দাও; উত্তরের হাঁটা যোগ করে দক্ষিণের হাঁটা বাদ দাও।'),
    },
    {
      label: t('Sun and shadow', 'সূর্য আর ছায়া'),
      explain: t('Morning: sun East, shadow West. Evening: sun West, shadow East. A shadow always falls opposite the sun.', 'সকাল: সূর্য পূর্বে, ছায়া পশ্চিমে। বিকেল: সূর্য পশ্চিমে, ছায়া পূর্বে। ছায়া সবসময় সূর্যের উল্টো দিকে পড়ে।'),
    },
  ],
  tips: [
    t('Facing South, your right hand points West and your left hand points East. Facing West, right is North and left is South. Never use the left/right of the page; use the left/right of the person.', 'দক্ষিণমুখী হলে ডান হাত পশ্চিমে আর বাঁ হাত পূর্বে। পশ্চিমমুখী হলে ডান উত্তরে আর বাঁ দক্ষিণে। খাতার বাঁ/ডান নয়, লোকটির নিজের বাঁ/ডান ধরো।'),
    t('"How far is he from the start?" means the straight-line distance, not the total distance walked. The total walked is a favourite wrong option.', '"শুরু থেকে সে কত দূরে?" মানে সোজাসুজি দূরত্ব, মোট হাঁটা পথ নয়। মোট হাঁটা পথটাই পরীক্ষায় সবচেয়ে প্রিয় ভুল বিকল্প।'),
    t('Do not simply add the two sides (3 + 4 = 7). The shortest distance needs Pythagoras: √(3² + 4²) = 5.', 'দুই বাহু শুধু যোগ কোরো না (3 + 4 = 7)। সবচেয়ে কম দূরত্বের জন্য পিথাগোরাস লাগবে: √(3² + 4²) = 5।'),
    t('Shadows: morning shadow falls West, evening shadow falls East. First find the shadow direction, then place it on the given side of the person.', 'ছায়া: সকালের ছায়া পশ্চিমে, বিকেলের ছায়া পূর্বে। আগে ছায়ার দিক বের করো, তারপর সেটা লোকটির দেওয়া পাশে বসাও।'),
    t('"A from B" and "B from A" are opposite directions. Read the last line of the question twice.', '"B থেকে A" আর "A থেকে B" উল্টো দিক। প্রশ্নের শেষ লাইনটা দুবার পড়ো।'),
    t('Count the turns and write the new direction after every single turn; doing several turns in your head leads to mistakes.', 'প্রতিটা ঘোরার পর নতুন দিকটা লিখে রাখো; মাথায় একসঙ্গে কয়েকটা ঘোরা হিসাব করলে ভুল হয়।'),
  ],
};
