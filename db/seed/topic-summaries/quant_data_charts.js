'use strict';

// Revision sheet: Charts & Graphs. Format: see ./validate.js.
const r = String.raw;
const t = (en, bn) => ({ en, bn });

module.exports = [
  {
    subject: 'quant',
    topic: 'data_charts',
    title: { en: 'Charts & Graphs', bn: 'চার্ট ও লেখচিত্র' },
    overview: t(
      r`Numbers are shown as pictures. In a **bar diagram** the height of a bar is its value and the bars have gaps. A **pie chart** is a circle of $360^\circ$ that stands for the total. A **histogram** has touching bars for equal classes, with height equal to frequency. A **frequency polygon** joins points above the class marks and is closed at zero on both sides. Read the title and units first, pick only the numbers asked, then calculate.`,
      r`সংখ্যাকে ছবি করে দেখানো হয়। **দণ্ড চিত্রে** দণ্ডের উচ্চতাই মান, আর দণ্ডের মাঝে ফাঁক থাকে। **পাই চার্ট** হল $360^\circ$-র বৃত্ত, যা মোটকে বোঝায়। **হিস্টোগ্রামে** সমান শ্রেণির দণ্ডগুলো গায়ে গায়ে লাগা, উচ্চতা = পরিসংখ্যা। **পরিসংখ্যা বহুভুজ** শ্রেণিমধ্যকের ওপরের বিন্দু জুড়ে আঁকা, দুই দিকে শূন্যে নেমে বন্ধ। আগে শিরোনাম আর একক পড়ো, দরকারি সংখ্যা বেছে নাও, তারপর হিসাব করো।`,
    ),
    formulas: [
      { key: 'pie_value', label: t('Value of a slice', 'টুকরোর মান'), latex: r`\text{value} = \dfrac{\text{angle}}{360} \times \text{total}` },
      { key: 'pie_angle', label: t('Angle of a slice', 'টুকরোর কোণ'), latex: r`\text{angle} = \dfrac{\text{value}}{\text{total}} \times 360^\circ`, explanation: t(r`Also $1\% = 3.6^\circ$.`, r`আরও মনে রাখো, $1\% = 3.6^\circ$।`) },
      { key: 'percent_change', label: t('Percent change', 'শতকরা বদল'), latex: r`\dfrac{\text{new} - \text{old}}{\text{old}} \times 100` },
      { key: 'average', label: t('Average of bars', 'দণ্ডের গড়'), latex: r`\text{average} = \dfrac{\text{sum of values}}{\text{number of bars}}` },
      { key: 'class_mark', label: t('Class mark', 'শ্রেণিমধ্যক'), latex: r`\dfrac{\text{lower limit} + \text{upper limit}}{2}` },
    ],
    derivation_rules: [
      { title: t('Read before calculating', 'হিসাবের আগে পড়ো'), body: t('Check the title, the units and the scale. Then find only the bars, slices or classes named in the question.', 'শিরোনাম, একক আর স্কেল দেখো। তারপর প্রশ্নে বলা দণ্ড, টুকরো বা শ্রেণিগুলোই খোঁজো।') },
      { title: t('Histogram', 'হিস্টোগ্রাম'), body: t('Bars touch and classes are equally wide. Height is the frequency. Add heights to count people. A boundary value goes to the class that starts with it.', 'দণ্ড গায়ে লাগা, শ্রেণি সমান চওড়া। উচ্চতাই পরিসংখ্যা। লোক গুনতে উচ্চতা যোগ করো। সীমার মান যে শ্রেণি ওই সংখ্যা থেকে শুরু, তাতে পড়ে।') },
      { title: t('Frequency polygon', 'পরিসংখ্যা বহুভুজ'), body: t('Plot (class mark, frequency), join with straight lines, and bring both ends down to zero at the class marks of one empty class on each side.', '(শ্রেণিমধ্যক, পরিসংখ্যা) বিন্দু বসাও, সোজা রেখায় জোড়ো, আর দুই পাশের খালি শ্রেণির মধ্যকে শূন্যে নামাও।') },
    ],
    speed_tricks: [
      { title: t('Common angles', 'চেনা কোণ'), body: t(r`$36^\circ = 10\%$, $72^\circ = 20\%$, $90^\circ = 25\%$, $180^\circ = 50\%$.`, r`মনে রাখো: $36^\circ = 10\%$, $72^\circ = 20\%$, $90^\circ = 25\%$, $180^\circ = 50\%$।`) },
      { title: t('Subtract angles first', 'আগে কোণ বিয়োগ'), body: t('For "how much more", find the value of the difference of angles. One calculation instead of two.', '"কত বেশি" হলে কোণের পার্থক্যের মান বের করো। দুবারের বদলে একবার হিসাব।') },
      { title: t('Ratio needs no total', 'অনুপাতে মোট লাগে না'), body: t('The ratio of two slices equals the ratio of their angles.', 'দুই টুকরোর অনুপাত = তাদের কোণের অনুপাত।') },
    ],
    common_traps: [
      t('Treating degrees as percent: $90^\\circ$ is 25%, not 90%.', 'ডিগ্রিকে শতাংশ ভাবা: $90^\\circ$ মানে 25%, 90% নয়।'),
      t('Dividing by the new value in percent change.', 'শতকরা বদলে নতুন মান দিয়ে ভাগ করা।'),
      t('Plotting a frequency polygon above class limits instead of class marks.', 'শ্রেণিমধ্যকের বদলে শ্রেণিসীমার ওপর বহুভুজের বিন্দু বসানো।'),
      t('Comparing angles of two pie charts whose totals differ.', 'মোট আলাদা এমন দুই পাই চার্টের কোণ সরাসরি তুলনা করা।'),
    ],
  },
];
