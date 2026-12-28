'use strict';

// Chapter lesson: Charts & Graphs. Format: see ../validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });
const ex = (question, given, find, method, why, steps, answer) => ({ question, given, find, method, why, steps, answer });
const w = (question, steps, answer) => ({ question, steps, answer });

// The chart itself, drawn from these numbers (frontend ExamChart).
const chart = (c) => `\`\`\`chart\n${JSON.stringify(c)}\n\`\`\``;
const shop = (unit, labels) => chart({ type: 'bar', unit, labels, series: [{ values: [30, 45, 20, 50, 35] }] });
const shopEn = shop('books sold', ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
const shopBn = shop('বিক্রি হওয়া বই', ['সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র']);
const pie = (labels) => chart({ type: 'pie', unit: '°', labels, values: [144, 90, 54, 36, 36] });
const pieEn = pie(['Food', 'Rent', 'Study', 'Travel', 'Savings']);
const pieBn = pie(['খাবার', 'বাড়িভাড়া', 'পড়াশোনা', 'যাতায়াত', 'সঞ্চয়']);
const marks = (x, y) => chart({ type: 'histogram', x, y, edges: [0, 10, 20, 30, 40, 50], values: [4, 7, 12, 11, 6] });
const marksEn = marks('Marks', 'Number of students');
const marksBn = marks('নম্বর', 'ছাত্রছাত্রীর সংখ্যা');
const heights = (x, y) => chart({ type: 'polygon', x, y, edges: [140, 150, 160, 170, 180, 190], values: [5, 12, 18, 10, 5] });
const htEn = heights('Height (cm)', 'Number of people');
const htBn = heights('উচ্চতা (সেমি)', 'মানুষের সংখ্যা');

const q = (tableEn, tableBn, en, bn) => t(`${en}\n\n${tableEn}`, `${bn}\n\n${tableBn}`);
const shopQ = (en, bn) => q(shopEn, shopBn, en, bn);
const pieQ = (en, bn) => q(pieEn, pieBn, en, bn);
const marksQ = (en, bn) => q(marksEn, marksBn, en, bn);
const htQ = (en, bn) => q(htEn, htBn, en, bn);

const shopGiven = t('Books sold from Monday to Friday: 30, 45, 20, 50, 35.', 'সোম থেকে শুক্র বই বিক্রি: 30, 45, 20, 50, 35।');
const pieGiven = t('Monthly spending is ₹18,000, shown as angles of a circle.', 'মাসের মোট খরচ ₹18,000, বৃত্তের কোণ দিয়ে দেখানো।');
const marksGiven = t('Marks of students in five classes of width 10.', '10 ঘর চওড়া পাঁচটি শ্রেণিতে ছাত্রছাত্রীদের নম্বর।');

module.exports = {
  subject: 'quant',
  topic: 'data_charts',
  title: t('Charts & Graphs', 'চার্ট ও লেখচিত্র'),
  emoji: '📊',
  intro: t(
    'A chart is a picture made from numbers. We see charts in newspapers, on TV and in office reports: tall and short bars, a round circle cut into slices, and lines going up and down.',
    'চার্ট হল সংখ্যা দিয়ে বানানো ছবি। খবরের কাগজে, টিভিতে, অফিসের রিপোর্টে আমরা চার্ট দেখি: লম্বা-ছোটো দণ্ড, টুকরো করে কাটা গোল বৃত্ত, আর ওঠা-নামা করা রেখা।',
  ),
  levels: [
    {
      level: 'basic',
      sections: [
        {
          heading: t('Bar diagram (bar chart)', 'দণ্ড চিত্র (বার ডায়াগ্রাম)'),
          body: t(
            r`A **bar diagram** shows each item as a standing bar (a rectangle).

${shopEn}

**Look at it:** five bars stand side by side on a flat line, with a **gap** between them. A tall line on the left (the **scale**) shows numbers 0, 10, 20 and so on. Each bar goes up to its number. Thursday's bar (50) is the tallest, Wednesday's (20) is the shortest.

- **Height of a bar = the value** of that item.
- All bars have the same width. Only the height changes.

To answer a question, first find the right bar, then read its number.`,
            r`**দণ্ড চিত্রে** প্রতিটি জিনিসকে একটা খাড়া দণ্ড (লম্বা আয়তক্ষেত্র) দিয়ে দেখানো হয়।

${shopBn}

**খেয়াল করো:** একটা সোজা ভূমিরেখার ওপর পাশাপাশি পাঁচটা দণ্ড দাঁড়িয়ে আছে, মাঝে মাঝে **ফাঁক**। বাঁ দিকের খাড়া রেখায় (**স্কেল**) 0, 10, 20 এভাবে সংখ্যা লেখা। প্রতিটি দণ্ড তার সংখ্যা পর্যন্ত ওঠে। বৃহস্পতিবারের দণ্ড (50) সবচেয়ে লম্বা, বুধবারেরটা (20) সবচেয়ে ছোটো।

- **দণ্ডের উচ্চতা = সেই জিনিসের মান**।
- সব দণ্ড সমান চওড়া। বদলায় শুধু উচ্চতা।

প্রশ্নের উত্তর দিতে আগে ঠিক দণ্ডটা খুঁজে নাও, তারপর তার সংখ্যা পড়ো।`,
          ),
        },
        {
          heading: t('Pie chart', 'পাই চার্ট (বৃত্ত চিত্র)'),
          body: t(
            r`A **pie chart** is a circle cut into slices, like a roti cut into pieces. The whole circle is the **total**.

- A full circle has $360^\circ$ (360 degrees; a degree is the unit for measuring how wide a corner is).
- The whole circle is also $100\%$.
- So $1\% = 3.6^\circ$.

A bigger slice means a bigger value. A half circle is $180^\circ = 50\%$, a quarter is $90^\circ = 25\%$.

$$\text{value} = \dfrac{\text{angle}}{360} \times \text{total}$$`,
            r`**পাই চার্ট** হল টুকরো করে কাটা একটা বৃত্ত, যেন রুটি কয়েক ভাগে কাটা। গোটা বৃত্তটা হল **মোট**।

- একটা পুরো বৃত্তে $360^\circ$ থাকে (360 ডিগ্রি; কোণ কতটা ছড়ানো তা মাপার একক ডিগ্রি)।
- গোটা বৃত্ত মানে $100\%$-ও।
- তাই $1\% = 3.6^\circ$।

টুকরো যত বড়, মান তত বেশি। অর্ধেক বৃত্ত $180^\circ = 50\%$, চার ভাগের এক ভাগ $90^\circ = 25\%$।

$$\text{মান} = \dfrac{\text{কোণ}}{360} \times \text{মোট}$$`,
          ),
        },
        {
          heading: t('Histogram', 'হিস্টোগ্রাম (আয়তলেখ)'),
          body: t(
            r`Sometimes numbers are grouped, like marks 0–10, 10–20, 20–30. Each group is a **class**. The number of people in a class is its **frequency** (how many).

A **histogram** draws one bar for each class:

- The bars **touch** each other, with no gap, because one class ends where the next begins.
- All classes here have **equal width** (10 marks each).
- **Height of the bar = frequency**.

In a class like 10–20, a score of exactly 20 is counted in the **next** class, 20–30. In the last class, the top value is included.`,
            r`অনেক সময় সংখ্যাগুলো দলে ভাগ করা থাকে, যেমন নম্বর 0–10, 10–20, 20–30। প্রতিটি দলকে বলে **শ্রেণি**। একটি শ্রেণিতে কতজন আছে সেটাই তার **পরিসংখ্যা** (কতবার/কতজন)।

**হিস্টোগ্রামে** প্রতি শ্রেণির জন্য একটা দণ্ড:

- দণ্ডগুলো গায়ে গায়ে **লেগে** থাকে, ফাঁক নেই, কারণ যেখানে একটা শ্রেণি শেষ সেখান থেকেই পরেরটা শুরু।
- এখানে সব শ্রেণি **সমান চওড়া** (প্রতিটি 10 নম্বর)।
- **দণ্ডের উচ্চতা = পরিসংখ্যা**।

10–20 শ্রেণিতে ঠিক 20 পেলে তাকে **পরের** শ্রেণি 20–30-এ গোনা হয়। একেবারে শেষ শ্রেণিতে ওপরের সংখ্যাটাও ধরা হয়।`,
          ),
        },
        {
          heading: t('Frequency polygon', 'পরিসংখ্যা বহুভুজ'),
          body: t(
            r`The **class mark** is the middle of a class:

$$\text{class mark} = \dfrac{\text{lower limit} + \text{upper limit}}{2}$$

For 20–30 the class mark is $(20+30) \div 2 = 25$.

A **frequency polygon** is a line drawing. Put a dot above each class mark at the height of its frequency, and join the dots with straight lines. Then add one empty class **before** the first and one **after** the last, each with frequency $0$, so the line comes down to the bottom at **both ends**. The shape is now closed.`,
            r`শ্রেণির ঠিক মাঝের সংখ্যাকে বলে **শ্রেণিমধ্যক**:

$$\text{শ্রেণিমধ্যক} = \dfrac{\text{নিম্নসীমা} + \text{ঊর্ধ্বসীমা}}{2}$$

20–30 শ্রেণির শ্রেণিমধ্যক $(20+30) \div 2 = 25$।

**পরিসংখ্যা বহুভুজ** হল রেখা দিয়ে আঁকা ছবি। প্রতিটি শ্রেণিমধ্যকের ওপরে তার পরিসংখ্যার উচ্চতায় একটা বিন্দু বসাও, তারপর বিন্দুগুলো সোজা রেখায় জোড়ো। এরপর প্রথম শ্রেণির **আগে** আর শেষ শ্রেণির **পরে** একটা করে খালি শ্রেণি ধরো, যার পরিসংখ্যা $0$। তাতে রেখাটা **দুই দিকেই** নিচে নেমে আসে আর আকৃতিটা বন্ধ হয়।`,
          ),
        },
      ],
      examples: [
        ex(shopQ('On which day were the most books sold, and how many?', 'কোন দিন সবচেয়ে বেশি বই বিক্রি হয়েছিল, আর কতগুলো?'),
          shopGiven, t('The biggest value and its day.', 'সবচেয়ে বড় মান আর তার দিন।'),
          t('Look for the tallest bar.', 'সবচেয়ে লম্বা দণ্ডটা খোঁজো।'), t('Height equals value, so the tallest bar is the biggest number.', 'উচ্চতাই মান, তাই সবচেয়ে লম্বা দণ্ড মানে সবচেয়ে বড় সংখ্যা।'),
          [t('Compare 30, 45, 20, 50, 35.', '30, 45, 20, 50, 35 তুলনা করো।'), t('The biggest is 50, which is Thursday.', 'সবচেয়ে বড় 50, সেটা বৃহস্পতিবার।')],
          t('Thursday, 50 books', 'বৃহস্পতিবার, 50টি বই')),
        ex(shopQ('How many more books were sold on Tuesday than on Wednesday?', 'বুধবারের চেয়ে মঙ্গলবার কতগুলো বই বেশি বিক্রি হয়েছিল?'),
          shopGiven, t('The difference between Tuesday and Wednesday.', 'মঙ্গল আর বুধের পার্থক্য।'),
          t('Read both bars and subtract.', 'দুটো দণ্ড পড়ে বিয়োগ করো।'), t('"How many more" asks for the gap between two numbers.', '"কত বেশি" মানে দুই সংখ্যার ফারাক।'),
          [t('Tuesday = 45, Wednesday = 20.', 'মঙ্গল = 45, বুধ = 20।'), t(r`$45 - 20 = 25$.`, r`পার্থক্য $= 45 - 20 = 25$।`)],
          t('25 books', '25টি বই')),
        ex(shopQ('How many books were sold in all five days?', 'পাঁচ দিনে মোট কতগুলো বই বিক্রি হয়েছিল?'),
          shopGiven, t('The total.', 'মোট সংখ্যা।'),
          t('Add the values of all bars.', 'সব দণ্ডের মান যোগ করো।'), t('"In all" means everything together.', '"মোট" মানে সব একসঙ্গে।'),
          [t(r`$30 + 45 + 20 = 95$.`, r`প্রথম তিন দিন: $30 + 45 + 20 = 95$।`), t(r`$95 + 50 + 35 = 180$.`, r`বাকি দুই দিন যোগ করে $95 + 50 + 35 = 180$।`)],
          t('180 books', '180টি বই')),
        ex(shopQ('What is the average number of books sold per day?', 'গড়ে প্রতিদিন কতগুলো বই বিক্রি হয়েছিল?'),
          shopGiven, t('The daily average.', 'দৈনিক গড়।'),
          t('Divide the total by the number of days.', 'মোটকে দিনের সংখ্যা দিয়ে ভাগ করো।'), t('Average means the equal share if every day had the same sale.', 'গড় মানে সব দিন সমান বিক্রি হলে এক দিনে যত হত।'),
          [t(r`Total $= 180$, days $= 5$.`, r`মোট $= 180$, দিন $= 5$।`), t(r`Average $= 180 \div 5 = 36$.`, r`গড় $= 180 \div 5 = 36$।`)],
          t('36 books per day', 'প্রতিদিন গড়ে 36টি বই')),
        ex(shopQ('Find the ratio of Monday\'s sale to Thursday\'s sale.', 'সোমবার ও বৃহস্পতিবারের বিক্রির অনুপাত বের করো।'),
          shopGiven, t('Monday : Thursday.', 'সোম : বৃহস্পতি।'),
          t('Write the two numbers in order and cut by a common factor.', 'দুটো সংখ্যা ক্রম মেনে লিখে সাধারণ উৎপাদক দিয়ে কাটো।'), t('A ratio compares two amounts by division.', 'অনুপাত ভাগের মাধ্যমে দুটো পরিমাণ তুলনা করে।'),
          [t(r`Monday : Thursday $= 30 : 50$.`, r`সোম : বৃহস্পতি $= 30 : 50$।`), t(r`Divide both by 10: $3 : 5$.`, r`দুটোকেই 10 দিয়ে ভাগ: $3 : 5$।`)],
          t('3 : 5', '3 : 5 অনুপাত')),
        ex(shopQ('By what percent did the sale rise from Monday to Tuesday?', 'সোমবার থেকে মঙ্গলবার বিক্রি শতকরা কত বাড়ল?'),
          shopGiven, t('Percent increase.', 'শতকরা বৃদ্ধি।'),
          t('Increase ÷ old value × 100.', 'বৃদ্ধি ÷ পুরোনো মান × 100।'), t('The change is measured against where we started, which is Monday.', 'বদলটা মাপা হয় শুরুর মানের ওপর, অর্থাৎ সোমবারের ওপর।'),
          [t(r`Increase $= 45 - 30 = 15$.`, r`বৃদ্ধি $= 45 - 30 = 15$।`), t(r`$\dfrac{15}{30} \times 100 = 50\%$.`, r`বৃদ্ধি শতকরা $\dfrac{15}{30} \times 100 = 50\%$।`)],
          t('50%', '50% বৃদ্ধি')),
        ex(pieQ('How much money is spent on food? The total is ₹18,000.', 'খাবারে কত টাকা খরচ হয়? মোট খরচ ₹18,000।'),
          pieGiven, t('The money for the food slice.', 'খাবারের টুকরোর টাকা।'),
          t('Take angle/360 of the total.', 'মোটের কোণ/360 অংশ নাও।'), t('The slice is the same fraction of the money as its angle is of 360°.', '360°-এর যত অংশ ওই কোণ, টাকারও তত অংশ ওই টুকরো।'),
          [t(r`Fraction $= \dfrac{144}{360} = \dfrac{2}{5}$.`, r`ভগ্নাংশ $= \dfrac{144}{360} = \dfrac{2}{5}$।`), t(r`$\dfrac{2}{5} \times 18000 = 7200$.`, r`খাবারের টাকা $\dfrac{2}{5} \times 18000 = 7200$।`)],
          t('₹7,200', '₹7,200 খরচ')),
        ex(pieQ('What percent of the spending is rent?', 'মোট খরচের শতকরা কত বাড়িভাড়া?'),
          pieGiven, t('Rent as a percent.', 'বাড়িভাড়া শতকরায়।'),
          t('Angle ÷ 360 × 100.', 'কোণ ÷ 360 × 100।'), t('360° is 100%, so we only need the slice as a part of 360.', '360° মানে 100%, তাই কোণটা 360-এর কত অংশ সেটুকু বের করলেই হয়।'),
          [t(r`Rent angle $= 90^\circ$.`, r`বাড়িভাড়ার কোণ $= 90^\circ$।`), t(r`$\dfrac{90}{360} \times 100 = 25\%$.`, r`শতাংশ $= \dfrac{90}{360} \times 100 = 25\%$।`)],
          t('25%', '25% (মোটের চার ভাগের এক ভাগ)')),
        ex(t('A family earns ₹12,000 and spends ₹3,000 on food. What angle shows food in a pie chart?', 'একটি পরিবার ₹12,000 আয় করে ও খাবারে ₹3,000 খরচ করে। পাই চার্টে খাবারের কোণ কত হবে?'),
          t('Total ₹12,000; food ₹3,000.', 'মোট ₹12,000; খাবার ₹3,000।'), t('The angle of the food slice.', 'খাবারের টুকরোর কোণ।'),
          t('Value ÷ total × 360.', 'মান ÷ মোট × 360।'), t('The slice must take the same share of the circle as the money takes of the total.', 'মোট টাকার যত অংশ খাবার, বৃত্তেরও তত অংশ তার টুকরো।'),
          [t(r`Share $= \dfrac{3000}{12000} = \dfrac{1}{4}$.`, r`অংশ $= \dfrac{3000}{12000} = \dfrac{1}{4}$।`), t(r`$\dfrac{1}{4} \times 360^\circ = 90^\circ$.`, r`কোণ $= \dfrac{1}{4} \times 360^\circ = 90^\circ$।`)],
          t('90°', '90° (90 ডিগ্রি)')),
        ex(marksQ('How many students got 30 marks or more?', 'কতজন ছাত্রছাত্রী 30 বা তার বেশি নম্বর পেয়েছে?'),
          marksGiven, t('Students with 30 marks or more.', '30 বা বেশি নম্বর পাওয়ার সংখ্যা।'),
          t('Add the frequencies of the classes starting at 30.', '30 থেকে শুরু হওয়া শ্রেণিগুলোর পরিসংখ্যা যোগ করো।'), t('Each student is in exactly one class, so we can add the classes.', 'প্রত্যেকে ঠিক একটি শ্রেণিতে আছে, তাই শ্রেণিগুলো যোগ করা যায়।'),
          [t('The classes are 30–40 and 40–50.', 'শ্রেণি দুটি 30–40 আর 40–50।'), t(r`$11 + 6 = 17$.`, r`মোট $11 + 6 = 17$ জন।`)],
          t('17 students', '17 জন')),
        ex(marksQ('In the frequency polygon, where is the dot for the class 20–30?', 'পরিসংখ্যা বহুভুজে 20–30 শ্রেণির বিন্দুটা কোথায় বসবে?'),
          marksGiven, t('The point for the class 20–30.', '20–30 শ্রেণির বিন্দু।'),
          t('Class mark along the bottom, frequency upwards.', 'নিচে বরাবর শ্রেণিমধ্যক, ওপরে পরিসংখ্যা।'), t('A polygon uses one middle point to stand for the whole class.', 'বহুভুজে গোটা শ্রেণির হয়ে মাঝের একটা বিন্দু থাকে।'),
          [t(r`Class mark $= (20 + 30) \div 2 = 25$.`, r`শ্রেণিমধ্যক $= (20 + 30) \div 2 = 25$।`), t('The frequency is 12, so the dot is above 25 at height 12.', 'পরিসংখ্যা 12, তাই বিন্দুটা 25-এর ওপরে 12 উচ্চতায়।')],
          t('At (25, 12)', '(25, 12) বিন্দুতে')),
      ],
    },
    {
      level: 'intermediate',
      sections: [
        {
          heading: t('Percent change between bars', 'দুই দণ্ডের মধ্যে শতকরা বদল'),
          body: t(
            r`$$\text{percent change} = \dfrac{\text{new} - \text{old}}{\text{old}} \times 100$$

The **old** value (the one you start "from") always goes at the bottom. A rise from 40 to 50 is $25\%$, but a fall from 50 to 40 is $20\%$.`,
            r`$$\text{শতকরা বদল} = \dfrac{\text{নতুন} - \text{পুরোনো}}{\text{পুরোনো}} \times 100$$

যে মান **থেকে** শুরু (**পুরোনো**), সেটাই সবসময় নিচে বসে। 40 থেকে 50 হলে $25\%$ বৃদ্ধি, কিন্তু 50 থেকে 40 হলে $20\%$ হ্রাস।`,
          ),
        },
        {
          heading: t('Comparing slices of a pie', 'পাই চার্টের টুকরো তুলনা'),
          body: t(
            r`To compare two slices, **subtract the angles first**, then change the difference into money (or people). This needs only one calculation.

The ratio of two slices is simply the ratio of their angles. You do not even need the total.`,
            r`দুটো টুকরো তুলনা করতে **আগে কোণ দুটো বিয়োগ করো**, তারপর সেই পার্থক্যকে টাকায় (বা লোকসংখ্যায়) বদলাও। তাতে একবার হিসাব করলেই হয়।

দুটো টুকরোর অনুপাত মানে তাদের কোণের অনুপাত। এর জন্য মোট জানারও দরকার নেই।`,
          ),
        },
      ],
      examples: [
        w(pieQ('The total spending is ₹18,000. How much more is spent on food than on study?', 'মোট খরচ ₹18,000। পড়াশোনার চেয়ে খাবারে কত টাকা বেশি খরচ হয়?'),
          [t(r`Difference of angles $= 144^\circ - 54^\circ = 90^\circ$.`, r`কোণের পার্থক্য $= 144^\circ - 54^\circ = 90^\circ$।`), t(r`$\dfrac{90}{360} \times 18000 = 4500$.`, r`বেশি খরচ $= \dfrac{90}{360} \times 18000 = 4500$।`)],
          t('₹4,500', '₹4,500 বেশি')),
        w(marksQ('What percent of students got less than 20 marks?', 'শতকরা কত ছাত্রছাত্রী 20-র কম নম্বর পেয়েছে?'),
          [t(r`Below 20: $4 + 7 = 11$. All: $4+7+12+11+6 = 40$.`, r`20-র কম: $4 + 7 = 11$। মোট: $4+7+12+11+6 = 40$।`), t(r`$\dfrac{11}{40} \times 100 = 27.5\%$.`, r`শতাংশ $= \dfrac{11}{40} \times 100 = 27.5\%$।`)],
          t('27.5%', '27.5% ছাত্রছাত্রী')),
        w(shopQ('By what percent did the sale fall from Thursday to Friday?', 'বৃহস্পতিবার থেকে শুক্রবার বিক্রি শতকরা কত কমল?'),
          [t(r`Fall $= 50 - 35 = 15$.`, r`হ্রাস $= 50 - 35 = 15$।`), t(r`$\dfrac{15}{50} \times 100 = 30\%$.`, r`হ্রাস শতকরা $\dfrac{15}{50} \times 100 = 30\%$।`)],
          t('30% fall', '30% হ্রাস')),
      ],
    },
    {
      level: 'advanced',
      sections: [
        {
          heading: t('Drawing and reading a full frequency polygon', 'পুরো পরিসংখ্যা বহুভুজ আঁকা ও পড়া'),
          body: t(
            r`${htEn}

Class marks: 145, 155, 165, 175, 185. The empty classes are 130–140 (mark 135) and 190–200 (mark 195).

The points, in order, are:
(135, 0), (145, 5), (155, 12), (165, 18), (175, 10), (185, 5), (195, 0).

**Look at it:** the line starts on the bottom at 135, climbs to a peak of 18 above 165, then comes down and touches the bottom again at 195.`,
            r`${htBn}

শ্রেণিমধ্যকগুলো: 145, 155, 165, 175, 185। খালি শ্রেণি দুটি 130–140 (মধ্যক 135) আর 190–200 (মধ্যক 195)।

বিন্দুগুলো পরপর:
(135, 0), (145, 5), (155, 12), (165, 18), (175, 10), (185, 5), (195, 0)।

**খেয়াল করো:** রেখাটা নিচে 135 থেকে শুরু হয়ে 165-এর ওপরে সর্বোচ্চ 18-তে ওঠে, তারপর নেমে 195-এ আবার ভূমি ছোঁয়।`,
          ),
        },
        {
          heading: t('Working backwards', 'উল্টো দিক থেকে হিসাব'),
          body: t(
            r`Sometimes one slice or one bar is given in money or number, and the total is asked.

$$\text{total} = \text{value of the slice} \times \dfrac{360}{\text{angle}}$$

If the **average** of the bars is given and one bar is missing, first find the total (average × number of bars), then subtract the known bars.

Two pie charts with different totals must be turned into real values before comparing. A bigger angle in one chart does not always mean a bigger amount.`,
            r`অনেক সময় একটা টুকরো বা দণ্ডের মান দেওয়া থাকে, আর মোট জানতে চাওয়া হয়।

$$\text{মোট} = \text{টুকরোর মান} \times \dfrac{360}{\text{কোণ}}$$

দণ্ডগুলোর **গড়** দেওয়া থাকলে আর একটা দণ্ড অজানা হলে, আগে মোট বের করো (গড় × দণ্ডের সংখ্যা), তারপর জানা দণ্ডগুলো বাদ দাও।

মোট আলাদা এমন দুটো পাই চার্ট তুলনা করার আগে আসল মান বের করতে হবে। একটা চার্টে কোণ বড় মানেই পরিমাণ বেশি, তা নয়।`,
          ),
        },
      ],
      examples: [
        w(t('In a pie chart, the slice for rent is 72° and it stands for ₹5,000. Find the total spending.', 'একটি পাই চার্টে বাড়িভাড়ার কোণ 72° এবং তা ₹5,000 বোঝায়। মোট খরচ কত?'),
          [t(r`$72^\circ$ stands for ₹5,000, and $360 \div 72 = 5$.`, r`$72^\circ$ মানে ₹5,000, আর $360 \div 72 = 5$।`), t(r`Total $= 5000 \times 5 = 25000$.`, r`মোট $= 5000 \times 5 = 25000$।`)],
          t('₹25,000', 'মোট ₹25,000')),
        w(t('School A has 600 students and its pie chart gives 90° to football. School B has 900 students and gives 72° to football. Which school has more football players?', 'A স্কুলে 600 ছাত্র, পাই চার্টে ফুটবলের কোণ 90°। B স্কুলে 900 ছাত্র, ফুটবলের কোণ 72°। কোন স্কুলে ফুটবল খেলোয়াড় বেশি?'),
          [t(r`A: $\dfrac{90}{360} \times 600 = 150$.`, r`A স্কুল: $\dfrac{90}{360} \times 600 = 150$ জন।`), t(r`B: $\dfrac{72}{360} \times 900 = 180$. B has 30 more, although its angle is smaller.`, r`B: $\dfrac{72}{360} \times 900 = 180$। কোণ ছোটো হলেও B-তে 30 জন বেশি।`)],
          t('School B, by 30', 'B স্কুলে, 30 জন বেশি')),
        w(t('The average height of four bars is 40. Three bars are 32, 48 and 36. Find the fourth.', 'চারটি দণ্ডের গড় 40। তিনটি দণ্ড 32, 48 ও 36। চতুর্থটি কত?'),
          [t(r`Total $= 40 \times 4 = 160$.`, r`মোট $= 40 \times 4 = 160$।`), t(r`$160 - (32 + 48 + 36) = 160 - 116 = 44$.`, r`চতুর্থ দণ্ড $= 160 - (32 + 48 + 36) = 160 - 116 = 44$।`)],
          t('44', 'চতুর্থ দণ্ড 44')),
      ],
    },
  ],
  strategy: {
    heading: t('How to solve any chart question', 'যে কোনো চার্টের অঙ্ক করার কৌশল'),
    sections: [
      { heading: t('1. Read the title and units', '1. শিরোনাম আর একক পড়ো'), body: t('See what the chart is about and whether the numbers are rupees, people, percent or degrees.', 'চার্টটা কী নিয়ে, আর সংখ্যাগুলো টাকা, মানুষ, শতাংশ না ডিগ্রি, তা দেখে নাও।') },
      { heading: t('2. Know the chart type', '2. চার্টের ধরন চেনো'), body: t('Bar: height is the value. Pie: angle is the share. Histogram: height is the number in a class. Polygon: dots above class marks.', 'দণ্ড চিত্র: উচ্চতাই মান। পাই: কোণই ভাগ। হিস্টোগ্রাম: উচ্চতা হল শ্রেণির সংখ্যা। বহুভুজ: শ্রেণিমধ্যকের ওপরে বিন্দু।') },
      { heading: t('3. Pick only the numbers you need', '3. দরকারি সংখ্যাটুকুই নাও'), body: t('Underline the days, items or classes named in the question. Ignore the rest.', 'প্রশ্নে যে দিন, খাত বা শ্রেণির কথা আছে শুধু সেগুলো দাগ দাও। বাকিগুলো ছেড়ে দাও।') },
      { heading: t('4. Choose the operation', '4. কোন হিসাব লাগবে ঠিক করো'), body: t('"How many more" is subtraction, "in all" is addition, "average" is total ÷ count, "percent change" divides by the old value.', '"কত বেশি" মানে বিয়োগ, "মোট" মানে যোগ, "গড়" মানে মোট ÷ সংখ্যা, "শতকরা বদল"-এ পুরোনো মান দিয়ে ভাগ।') },
      { heading: t('5. Check the answer', '5. উত্তর যাচাই করো'), body: t('Compare with the picture: a bigger slice or taller bar must give a bigger number. Pie angles must add to 360°.', 'ছবির সঙ্গে মিলিয়ে দেখো: বড় টুকরো বা লম্বা দণ্ডের সংখ্যা বড় হতেই হবে। পাই চার্টের সব কোণ যোগে 360° হবে।') },
    ],
  },
  practice: {
    question: t('A pie chart shows 800 students. The slice for those who come by bus is 135°. How many come by bus?', 'একটি পাই চার্টে 800 ছাত্রছাত্রী দেখানো। বাসে আসাদের কোণ 135°। কতজন বাসে আসে?'),
    steps: [
      t(r`Share $= \dfrac{135}{360} = \dfrac{3}{8}$.`, r`ভাগ $= \dfrac{135}{360} = \dfrac{3}{8}$।`),
      t(r`$\dfrac{3}{8} \times 800 = 300$.`, r`বাসে আসে $\dfrac{3}{8} \times 800 = 300$ জন।`),
    ],
    answer: t('300 students', '300 জন'),
  },
  rules: [
    { label: t('Value from angle', 'কোণ থেকে মান'), latex: r`\text{value} = \dfrac{\text{angle}}{360} \times \text{total}`, explain: t('A slice takes the same share of the total as its angle takes of 360°.', '360°-এর যত অংশ কোণটা, মোটের তত অংশ সেই টুকরোর মান।') },
    { label: t('Angle from value', 'মান থেকে কোণ'), latex: r`\text{angle} = \dfrac{\text{value}}{\text{total}} \times 360^\circ`, explain: t('Use this to draw a pie chart.', 'পাই চার্ট আঁকতে এটা লাগে।') },
    { label: t('Percent and degrees', 'শতাংশ আর ডিগ্রি'), latex: r`1\% = 3.6^\circ`, explain: t('100% is 360°, so multiply percent by 3.6 to get degrees.', '100% মানে 360°, তাই শতাংশকে 3.6 দিয়ে গুণ করলে ডিগ্রি পাবে।') },
    { label: t('Percent change', 'শতকরা বদল'), latex: r`\dfrac{\text{new} - \text{old}}{\text{old}} \times 100`, explain: t('Always divide by the value you start from.', 'সবসময় শুরুর মান দিয়ে ভাগ করো।') },
    { label: t('Class mark', 'শ্রেণিমধ্যক'), latex: r`\dfrac{\text{lower} + \text{upper}}{2}`, explain: t('The middle of a class; the frequency polygon uses it.', 'শ্রেণির মাঝের সংখ্যা; পরিসংখ্যা বহুভুজে এটা লাগে।') },
  ],
  tips: [
    t('A bar diagram has gaps between bars; a histogram has none.', 'দণ্ড চিত্রে দণ্ডের মাঝে ফাঁক থাকে; হিস্টোগ্রামে থাকে না।'),
    t('Check the scale: one small mark may stand for 5, 10 or 100.', 'স্কেল দেখে নাও: একটা ছোটো দাগ 5, 10 বা 100 বোঝাতে পারে।'),
    t('An angle in a pie chart is not a percent: 90° means 25%, not 90%.', 'পাই চার্টের কোণ শতাংশ নয়: 90° মানে 25%, 90% নয়।'),
    t('A frequency polygon must touch the bottom line on both sides.', 'পরিসংখ্যা বহুভুজ দুই দিকেই ভূমিরেখা ছোঁবে।'),
  ],
};
