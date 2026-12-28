'use strict';

// Question patterns: Charts & Graphs. Format: see ../validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });
const n = (s) => t(s, s);
// The chart is drawn from the same numbers (frontend ExamChart): classes like "40–45" make a histogram, anything else bars.
const tb = (en, bn, enRows, bnRows) => t(`${en}\n\n${chart(enRows)}`, `${bn}\n\n${chart(bnRows)}`);
function chart([[x, ...labels], [y, ...values]]) {
  const c = labels.every((l) => /^\d+–\d+$/.test(l))
    ? { type: 'histogram', x, y, edges: [...labels.map((l) => Number(l.split('–')[0])), Number(labels.at(-1).split('–')[1])], values }
    : { type: 'bar', unit: y, labels: labels.map(String), series: [{ values }] };
  return `\`\`\`chart\n${JSON.stringify(c)}\n\`\`\``;
}

module.exports = {
  subject: 'quant',
  topic: 'data_charts',
  patterns: [
    {
      key: 'bar_compare',
      emoji: '📊',
      name: t('Bar diagram: how much more or less', 'দণ্ড চিত্র: কত বেশি বা কম'),
      difficulty: 'beginner',
      practiceLevels: ['beginner'],
      spot: t('Values of several items are shown as bars, and the question asks for a **difference**, a total, the highest or the lowest.', 'কয়েকটি জিনিসের মান দণ্ড দিয়ে দেখানো, আর জানতে চাওয়া হয় **পার্থক্য**, মোট, সবচেয়ে বেশি বা সবচেয়ে কম।'),
      method: [
        t('Find the bars named in the question.', 'প্রশ্নে বলা দণ্ডগুলো খুঁজে নাও।'),
        t('Read each height on the scale.', 'স্কেল থেকে প্রতিটির উচ্চতা পড়ো।'),
        t('Subtract for "how many more", add for "in all".', '"কত বেশি" হলে বিয়োগ, "মোট" হলে যোগ করো।'),
      ],
      example: {
        question: tb('A factory made these units. How many more units were made in April than in March?', 'একটি কারখানার উৎপাদন নিচে দেওয়া। মার্চের চেয়ে এপ্রিলে কত ইউনিট বেশি তৈরি হয়েছে?',
          [['Month', 'Jan', 'Feb', 'Mar', 'Apr'], ['Units', 120, 150, 90, 180]], [['মাস', 'জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল'], ['ইউনিট', 120, 150, 90, 180]]),
        steps: [t('April = 180, March = 90.', 'এপ্রিল = 180, মার্চ = 90।'), t(r`$180 - 90 = 90$.`, r`পার্থক্য $= 180 - 90 = 90$।`)],
        answer: t('90 units', '90 ইউনিট'),
      },
      tryIt: {
        question: tb('Trees planted by four schools are shown. Find the difference between the highest and the lowest.', 'চারটি স্কুলের লাগানো গাছের সংখ্যা দেওয়া। সবচেয়ে বেশি ও সবচেয়ে কমের পার্থক্য কত?',
          [['School', 'A', 'B', 'C', 'D'], ['Trees', 40, 65, 25, 55]], [['স্কুল', 'A', 'B', 'C', 'D'], ['গাছ', 40, 65, 25, 55]]),
        options: [n('15'), n('25'), n('40'), n('30')],
        correct: 2,
        explanation: [t('Highest = 65 (B), lowest = 25 (C).', 'সবচেয়ে বেশি = 65 (B), সবচেয়ে কম = 25 (C)।'), t(r`$65 - 25 = 40$.`, r`পার্থক্য $= 65 - 25 = 40$।`)],
      },
      typicalWording: t('"How many more were sold in ... than in ...?"', '"... -এর চেয়ে ... -এ কত বেশি বিক্রি হয়েছে?"'),
      formula: t(r`Difference $=$ bigger value $-$ smaller value.`, r`পার্থক্য $=$ বড় মান $-$ ছোটো মান।`),
      shortcut: t('The tallest and shortest bars are visible at a glance; read only those two.', 'সবচেয়ে লম্বা আর ছোটো দণ্ড এক নজরেই বোঝা যায়; শুধু ওই দুটো পড়ো।'),
      trap: t('Reading the neighbouring bar by mistake. Check the label under the bar.', 'ভুল করে পাশের দণ্ড পড়ে ফেলা। দণ্ডের নিচের নাম মিলিয়ে নাও।'),
    },
    {
      key: 'bar_percent_change',
      emoji: '📈',
      name: t('Bar diagram: percent rise or fall', 'দণ্ড চিত্র: শতকরা বৃদ্ধি বা হ্রাস'),
      difficulty: 'intermediate',
      practiceLevels: ['intermediate'],
      spot: t('The question asks by **what percent** a value rose or fell from one bar to another.', 'এক দণ্ড থেকে আরেক দণ্ডে মান **শতকরা কত** বাড়ল বা কমল জানতে চায়।'),
      method: [
        t('Read the old value (the "from" year) and the new value.', 'পুরোনো মান ("থেকে" যে বছর) আর নতুন মান পড়ো।'),
        t('Find the change.', 'বদলের পরিমাণ বের করো।'),
        t('Divide the change by the old value and multiply by 100.', 'বদলকে পুরোনো মান দিয়ে ভাগ করে 100 দিয়ে গুণ করো।'),
      ],
      example: {
        question: tb('By what percent did sales rise from 2021 to 2022?', '2021 থেকে 2022 সালে বিক্রি শতকরা কত বাড়ল?',
          [['Year', '2021', '2022', '2023', '2024'], ['Sales', 200, 250, 200, 260]], [['সাল', '2021', '2022', '2023', '2024'], ['বিক্রি', 200, 250, 200, 260]]),
        steps: [t(r`Rise $= 250 - 200 = 50$.`, r`বৃদ্ধি $= 250 - 200 = 50$।`), t(r`$\dfrac{50}{200} \times 100 = 25\%$.`, r`বৃদ্ধি শতকরা $\dfrac{50}{200} \times 100 = 25\%$।`)],
        answer: t('25% rise', '25% বৃদ্ধি'),
      },
      tryIt: {
        question: tb('By what percent did sales rise from 2023 to 2024?', '2023 থেকে 2024 সালে বিক্রি শতকরা কত বাড়ল?',
          [['Year', '2021', '2022', '2023', '2024'], ['Sales', 200, 250, 200, 260]], [['সাল', '2021', '2022', '2023', '2024'], ['বিক্রি', 200, 250, 200, 260]]),
        options: [n('60%'), n('23%'), n('20%'), n('30%')],
        correct: 3,
        explanation: [t(r`Rise $= 260 - 200 = 60$.`, r`বৃদ্ধি $= 260 - 200 = 60$।`), t(r`$\dfrac{60}{200} \times 100 = 30\%$.`, r`বৃদ্ধি শতকরা $\dfrac{60}{200} \times 100 = 30\%$।`)],
      },
      typicalWording: t('"What is the percentage increase from ... to ...?"', '"... থেকে ... -তে শতকরা বৃদ্ধি কত?"'),
      formula: t(r`Percent change $= \dfrac{\text{new} - \text{old}}{\text{old}} \times 100$.`, r`শতকরা বদল $= \dfrac{\text{নতুন} - \text{পুরোনো}}{\text{পুরোনো}} \times 100$।`),
      shortcut: t('Think in fractions: a change of 50 on 200 is one quarter, so 25%.', 'ভগ্নাংশে ভাবো: 200-র ওপর 50 বদল মানে চার ভাগের এক ভাগ, অর্থাৎ 25%।'),
      trap: t('Dividing by the new value. Always divide by the old one.', 'নতুন মান দিয়ে ভাগ করা। সবসময় পুরোনো মান দিয়ে ভাগ করো।'),
    },
    {
      key: 'bar_average_ratio',
      emoji: '⚖️',
      name: t('Bar diagram: average and ratio', 'দণ্ড চিত্র: গড় ও অনুপাত'),
      difficulty: 'intermediate',
      practiceLevels: ['intermediate'],
      spot: t('The question asks for the **average** of the bars, or the **ratio** of two bars.', 'দণ্ডগুলোর **গড়** বা দুটো দণ্ডের **অনুপাত** জানতে চায়।'),
      method: [
        t('Read the needed bar values.', 'দরকারি দণ্ডের মানগুলো পড়ো।'),
        t('Average: add them and divide by how many there are.', 'গড়: যোগ করে যতগুলো আছে তা দিয়ে ভাগ করো।'),
        t('Ratio: write them in the asked order and reduce.', 'অনুপাত: যে ক্রমে চেয়েছে সেভাবে লিখে ছোটো করো।'),
      ],
      example: {
        question: tb('Find the average runs per match.', 'প্রতি ম্যাচে গড় রান কত?',
          [['Match', '1st', '2nd', '3rd', '4th'], ['Runs', 45, 60, 30, 65]], [['ম্যাচ', '1ম', '2য়', '3য়', '4র্থ'], ['রান', 45, 60, 30, 65]]),
        steps: [t(r`Total $= 45 + 60 + 30 + 65 = 200$.`, r`মোট $= 45 + 60 + 30 + 65 = 200$।`), t(r`Average $= 200 \div 4 = 50$.`, r`গড় $= 200 \div 4 = 50$।`)],
        answer: t('50 runs', '50 রান'),
      },
      tryIt: {
        question: tb('Find the ratio of students in class VI to class IX.', 'VI ও IX শ্রেণির ছাত্রসংখ্যার অনুপাত কত?',
          [['Class', 'VI', 'VII', 'VIII', 'IX'], ['Students', 36, 48, 42, 54]], [['শ্রেণি', 'VI', 'VII', 'VIII', 'IX'], ['ছাত্র', 36, 48, 42, 54]]),
        options: [n('3 : 2'), n('2 : 3'), n('3 : 4'), n('6 : 7')],
        correct: 1,
        explanation: [t(r`VI : IX $= 36 : 54$.`, r`অনুপাত VI : IX $= 36 : 54$।`), t(r`Divide both by 18: $2 : 3$.`, r`দুটোকেই 18 দিয়ে ভাগ: $2 : 3$।`)],
      },
      typicalWording: t('"What is the average ...?" or "Find the ratio of ... to ..."', '"গড় ... কত?" বা "... ও ... -এর অনুপাত বের করো।"'),
      formula: t(r`Average $= \dfrac{\text{sum of values}}{\text{number of values}}$.`, r`গড় $= \dfrac{\text{মানগুলোর যোগফল}}{\text{মানের সংখ্যা}}$।`),
      shortcut: t('For the average, guess a middle number and balance the extras and shortfalls against it.', 'গড়ের জন্য মাঝামাঝি একটা সংখ্যা ধরে তার থেকে বেশি আর কম অংশগুলো কাটাকাটি করো।'),
      trap: t('Writing the ratio in the reverse order.', 'অনুপাত উল্টো ক্রমে লেখা।'),
    },
    {
      key: 'pie_value_from_angle',
      emoji: '🥧',
      name: t('Pie chart: value from an angle or percent', 'পাই চার্ট: কোণ বা শতাংশ থেকে মান'),
      difficulty: 'beginner',
      practiceLevels: ['beginner'],
      spot: t('A pie chart gives the **total** and the angle (or percent) of a slice, and asks for the amount.', 'পাই চার্টে **মোট** আর একটা টুকরোর কোণ (বা শতাংশ) দেওয়া, পরিমাণ জানতে চায়।'),
      method: [
        t('Note the total.', 'মোটটা লিখে নাও।'),
        t('Turn the angle into a fraction of 360 (a percent into a fraction of 100).', 'কোণকে 360-এর (শতাংশকে 100-র) ভগ্নাংশ করো।'),
        t('Multiply the fraction by the total.', 'ভগ্নাংশটা মোট দিয়ে গুণ করো।'),
      ],
      example: {
        question: t('A budget of ₹7,200 is shown in a pie chart. The angle for food is 135°. How much is spent on food?', '₹7,200-র একটি বাজেট পাই চার্টে দেখানো। খাবারের কোণ 135°। খাবারে কত খরচ?'),
        steps: [t(r`Fraction $= \dfrac{135}{360} = \dfrac{3}{8}$.`, r`ভগ্নাংশ $= \dfrac{135}{360} = \dfrac{3}{8}$।`), t(r`$\dfrac{3}{8} \times 7200 = 2700$.`, r`খাবারে খরচ $\dfrac{3}{8} \times 7200 = 2700$।`)],
        answer: t('₹2,700', '₹2,700 খরচ'),
      },
      tryIt: {
        question: t('A pie chart shows the favourite games of 500 students. The angle for cricket is 144°. How many students like cricket?', '500 জন ছাত্রের প্রিয় খেলা পাই চার্টে দেখানো। ক্রিকেটের কোণ 144°। কতজন ক্রিকেট পছন্দ করে?'),
        options: [n('200'), n('144'), n('180'), n('250')],
        correct: 0,
        explanation: [t(r`$\dfrac{144}{360} = \dfrac{2}{5}$.`, r`ভগ্নাংশ $= \dfrac{144}{360} = \dfrac{2}{5}$।`), t(r`$\dfrac{2}{5} \times 500 = 200$.`, r`ছাত্রসংখ্যা $= \dfrac{2}{5} \times 500 = 200$।`)],
      },
      typicalWording: t('"If the total is ..., how much is spent on ...?"', '"মোট ... হলে ... -এ কত খরচ?"'),
      formula: t(r`Value $= \dfrac{\text{angle}}{360} \times \text{total}$.`, r`মান $= \dfrac{\text{কোণ}}{360} \times \text{মোট}$।`),
      shortcut: t('Find the value of 1° first (total ÷ 360) when that division comes out whole: ₹7,200 gives ₹20 per degree.', 'ভাগ মিলে গেলে আগে 1°-র মান বের করো (মোট ÷ 360): ₹7,200 হলে প্রতি ডিগ্রি ₹20।'),
      trap: t('Using the angle as if it were a percent.', 'কোণকে শতাংশ ভেবে ফেলা।'),
    },
    {
      key: 'pie_compare',
      emoji: '🍰',
      name: t('Pie chart: compare two slices', 'পাই চার্ট: দুই টুকরোর তুলনা'),
      difficulty: 'intermediate',
      practiceLevels: ['intermediate'],
      spot: t('Two slices of the same pie are compared: **how much more**, or their ratio.', 'একই পাই চার্টের দুটি টুকরো তুলনা: **কত বেশি**, বা তাদের অনুপাত।'),
      method: [
        t('Subtract the two angles.', 'কোণ দুটো বিয়োগ করো।'),
        t('Take that difference out of 360 and multiply by the total.', 'সেই পার্থক্যকে 360 দিয়ে ভাগ করে মোট দিয়ে গুণ করো।'),
      ],
      example: {
        question: t('The total expense is ₹36,000. Food takes 130° and rent takes 80°. How much more is spent on food than on rent?', 'মোট খরচ ₹36,000। খাবারের কোণ 130°, বাড়িভাড়ার 80°। ভাড়ার চেয়ে খাবারে কত বেশি খরচ?'),
        steps: [t(r`Difference $= 130^\circ - 80^\circ = 50^\circ$.`, r`পার্থক্য $= 130^\circ - 80^\circ = 50^\circ$।`), t(r`$\dfrac{50}{360} \times 36000 = 5000$.`, r`বেশি খরচ $= \dfrac{50}{360} \times 36000 = 5000$।`)],
        answer: t('₹5,000', '₹5,000 বেশি'),
      },
      tryIt: {
        question: t('In an election, 1,440 votes are shown in a pie chart. A has 150° and B has 105°. By how many votes is A ahead of B?', 'একটি ভোটে 1,440টি ভোট পাই চার্টে দেখানো। A-র কোণ 150°, B-র 105°। A, B-র চেয়ে কত ভোটে এগিয়ে?'),
        options: [n('45'), n('600'), n('180'), n('420')],
        correct: 2,
        explanation: [t(r`Difference $= 150^\circ - 105^\circ = 45^\circ$.`, r`পার্থক্য $= 150^\circ - 105^\circ = 45^\circ$।`), t(r`$\dfrac{45}{360} \times 1440 = 180$.`, r`ভোটের পার্থক্য $= \dfrac{45}{360} \times 1440 = 180$।`)],
      },
      typicalWording: t('"How much more is spent on ... than on ...?"', '"... -এর চেয়ে ... -এ কত বেশি?"'),
      formula: t(r`Difference $= \dfrac{a_1 - a_2}{360} \times \text{total}$, where $a_1, a_2$ are the angles.`, r`পার্থক্য $= \dfrac{a_1 - a_2}{360} \times \text{মোট}$, যেখানে $a_1, a_2$ কোণ।`),
      shortcut: t('The ratio of two slices is the ratio of their angles; the total is not needed.', 'দুই টুকরোর অনুপাত মানে কোণের অনুপাত; মোট লাগে না।'),
      trap: t('Giving the difference of angles as the answer in rupees or votes.', 'কোণের পার্থক্যকেই টাকা বা ভোটের উত্তর বলে দেওয়া।'),
    },
    {
      key: 'histogram_read',
      emoji: '🏛️',
      name: t('Histogram: count the people in classes', 'হিস্টোগ্রাম: শ্রেণির লোক গোনা'),
      difficulty: 'intermediate',
      practiceLevels: ['intermediate'],
      spot: t('Data is grouped into touching classes, and the question asks how many (or what percent) are **below** or **above** a value.', 'তথ্য গায়ে গায়ে লাগা শ্রেণিতে ভাগ করা, আর জানতে চায় কোনো মানের **নিচে** বা **ওপরে** কতজন (বা শতকরা কত)।'),
      method: [
        t('Mark the classes that fit the condition.', 'শর্ত মেলে এমন শ্রেণিগুলো দাগ দাও।'),
        t('Add their frequencies (bar heights).', 'তাদের পরিসংখ্যা (দণ্ডের উচ্চতা) যোগ করো।'),
        t('For a percent, divide by the total of all classes and multiply by 100.', 'শতাংশ চাইলে সব শ্রেণির মোট দিয়ে ভাগ করে 100 দিয়ে গুণ করো।'),
      ],
      example: {
        question: tb('How many people weigh less than 50 kg?', 'কতজনের ওজন 50 কেজির কম?',
          [['Weight (kg)', '40–45', '45–50', '50–55', '55–60'], ['People', 6, 10, 15, 9]], [['ওজন (কেজি)', '40–45', '45–50', '50–55', '55–60'], ['লোক', 6, 10, 15, 9]]),
        steps: [t('The classes below 50 are 40–45 and 45–50.', '50-এর নিচের শ্রেণি 40–45 আর 45–50।'), t(r`$6 + 10 = 16$.`, r`মোট $6 + 10 = 16$ জন।`)],
        answer: t('16 people', '16 জন'),
      },
      tryIt: {
        question: tb('What percent of the people are aged 30 or more?', 'শতকরা কতজনের বয়স 30 বা তার বেশি?',
          [['Age (years)', '10–20', '20–30', '30–40', '40–50'], ['People', 8, 14, 18, 10]], [['বয়স (বছর)', '10–20', '20–30', '30–40', '40–50'], ['লোক', 8, 14, 18, 10]]),
        options: [n('28%'), n('36%'), n('44%'), n('56%')],
        correct: 3,
        explanation: [t(r`30 or more: $18 + 10 = 28$. Total: $8 + 14 + 18 + 10 = 50$.`, r`30 বা বেশি: $18 + 10 = 28$। মোট: $8 + 14 + 18 + 10 = 50$।`), t(r`$\dfrac{28}{50} \times 100 = 56\%$.`, r`শতাংশ $= \dfrac{28}{50} \times 100 = 56\%$।`)],
      },
      typicalWording: t('"How many students scored less than ...?"', '"কতজন ... -এর কম নম্বর পেয়েছে?"'),
      formula: t(r`Percent $= \dfrac{\text{frequency of chosen classes}}{\text{total frequency}} \times 100$.`, r`শতাংশ $= \dfrac{\text{বাছাই শ্রেণিগুলোর পরিসংখ্যা}}{\text{মোট পরিসংখ্যা}} \times 100$।`),
      shortcut: t('If most classes fit, subtract the few that do not from the total.', 'বেশিরভাগ শ্রেণি শর্তে পড়লে, মোট থেকে বাকি অল্প কয়েকটা বাদ দাও।'),
      trap: t('A value equal to a class boundary, such as 50, belongs to the class that starts at 50.', '50-এর মতো সীমার মান সেই শ্রেণিতে পড়ে যেটা 50 থেকে শুরু।'),
    },
    {
      key: 'frequency_polygon_read',
      emoji: '📉',
      name: t('Frequency polygon: class marks and end points', 'পরিসংখ্যা বহুভুজ: শ্রেণিমধ্যক ও প্রান্তবিন্দু'),
      difficulty: 'intermediate',
      practiceLevels: ['intermediate'],
      spot: t('The question talks about **joining the middle points** of classes, a point on the polygon, or where it meets the bottom line.', 'শ্রেণির **মাঝের বিন্দু জোড়া**, বহুভুজের কোনো বিন্দু, বা রেখাটা কোথায় ভূমি ছোঁয়, এসব নিয়ে প্রশ্ন।'),
      method: [
        t('Find each class mark: (lower + upper) ÷ 2.', 'প্রতিটি শ্রেণিমধ্যক বের করো: (নিম্নসীমা + ঊর্ধ্বসীমা) ÷ 2।'),
        t('The point is (class mark, frequency).', 'বিন্দু হল (শ্রেণিমধ্যক, পরিসংখ্যা)।'),
        t('The ends are the middles of one empty class before and one after.', 'দুই প্রান্ত হল আগে আর পরে ধরা একটি করে খালি শ্রেণির মাঝখান।'),
      ],
      example: {
        question: tb('A frequency polygon is drawn for these daily wages. Give the highest point.', 'নিচের দৈনিক মজুরির পরিসংখ্যা বহুভুজ আঁকা হল। সবচেয়ে উঁচু বিন্দুটি কী?',
          [['Wage (₹)', '100–120', '120–140', '140–160', '160–180'], ['Workers', 4, 9, 12, 5]], [['মজুরি (₹)', '100–120', '120–140', '140–160', '160–180'], ['শ্রমিক', 4, 9, 12, 5]]),
        steps: [t('The largest frequency is 12, in the class 140–160.', 'সবচেয়ে বড় পরিসংখ্যা 12, শ্রেণি 140–160।'), t(r`Class mark $= (140 + 160) \div 2 = 150$.`, r`শ্রেণিমধ্যক $= (140 + 160) \div 2 = 150$।`)],
        answer: t('(150, 12)', '(150, 12) বিন্দু'),
      },
      tryIt: {
        question: tb('A closed frequency polygon is drawn for this data. At which value on the bottom line does it start?', 'এই তথ্যের বন্ধ পরিসংখ্যা বহুভুজ ভূমিরেখার কোন মান থেকে শুরু হবে?',
          [['Class', '20–30', '30–40', '40–50', '50–60'], ['Frequency', 3, 8, 11, 6]], [['শ্রেণি', '20–30', '30–40', '40–50', '50–60'], ['পরিসংখ্যা', 3, 8, 11, 6]]),
        options: [n('15'), n('20'), n('25'), n('10')],
        correct: 0,
        explanation: [t('Add an empty class 10–20 before the first class.', 'প্রথম শ্রেণির আগে 10–20 খালি শ্রেণি ধরো।'), t(r`Its class mark is $(10 + 20) \div 2 = 15$.`, r`তার শ্রেণিমধ্যক $(10 + 20) \div 2 = 15$।`)],
      },
      typicalWording: t('"A frequency polygon is obtained by joining which points?"', '"কোন বিন্দুগুলো জুড়ে পরিসংখ্যা বহুভুজ পাওয়া যায়?"'),
      formula: t(r`Class mark $= \dfrac{\text{lower} + \text{upper}}{2}$.`, r`শ্রেণিমধ্যক $= \dfrac{\text{নিম্নসীমা} + \text{ঊর্ধ্বসীমা}}{2}$।`),
      shortcut: t('With equal widths, find the first class mark, then keep adding the width.', 'শ্রেণিগুলো সমান চওড়া হলে প্রথম মধ্যক বের করে প্রস্থ যোগ করে যাও।'),
      trap: t('Plotting the dot above the lower or upper limit instead of the middle.', 'মাঝের বদলে নিম্নসীমা বা ঊর্ধ্বসীমার ওপর বিন্দু বসানো।'),
    },
  ],
};
