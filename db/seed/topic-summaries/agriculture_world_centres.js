'use strict';

/** Concept sheet: General Agriculture, international agricultural organisations. */

const t = (en, bn) => ({ en, bn });
const item = (ten, tbn, en, bn, sec) => ({ title: t(ten, tbn), body: t(en, bn), ...(sec && { approx_time_saved_sec: sec }) });
const table = (head, rows) => [0, 1].map((i) => `| ${head.map((h) => h[i]).join(' | ')} |\n|${head.map(() => '---|').join('')}\n${rows.map((r) => `| ${r.map((c) => c[i]).join(' | ')} |`).join('\n')}`);
const tableItem = (ten, tbn, head, rows) => item(ten, tbn, ...table(head, rows));
const s = (x) => [x, x];

module.exports = [{
  subject: 'agriculture',
  topic: 'ag_world_centres',
  title: t('World Agricultural Centres', 'বিশ্বের কৃষি কেন্দ্র'),
  overview: t(
    'The exam asks seven centres: **CIMMYT, IRRI, ICRISAT, IITA, CIAT, IWMI and ICARDA**. For each one learn the full form, the headquarters, the founding year and the crops or subject. They belong to **CGIAR** (1971), a worldwide partnership for farm research. A few questions come on FAO, IFPRI, ILRI, CIP and WorldFish.',
    'পরীক্ষায় সাতটি কেন্দ্র আসে: **CIMMYT, IRRI, ICRISAT, IITA, CIAT, IWMI ও ICARDA**। প্রতিটির পুরো নাম, সদর দপ্তর, প্রতিষ্ঠার সাল আর ফসল বা বিষয় মনে রাখো। এগুলি **CGIAR** (1971)-এর অংশ, যা কৃষি গবেষণার বিশ্ব অংশীদারিত্ব। FAO, IFPRI, ILRI, CIP ও WorldFish থেকেও কিছু প্রশ্ন হয়।'),
  formulas: [],
  derivation_rules: [
    tableItem('The seven centres', 'সাতটি কেন্দ্র',
      [['Centre', 'কেন্দ্র'], ['Headquarters', 'সদর দপ্তর'], ['Year', 'সাল'], ['Work', 'কাজ']],
      [
        [s('IRRI'), ['Los Baños, Philippines', 'Los Baños, ফিলিপাইন'], s('1960'), ['Rice', 'ধান']],
        [s('CIMMYT'), ['Mexico', 'মেক্সিকো'], s('1966'), ['Maize, wheat', 'ভুট্টা, গম']],
        [s('CIAT'), ['Cali, Colombia', 'কালি, কলম্বিয়া'], s('1967'), ['Beans, cassava, forages', 'শিম, কাসাভা, পশুখাদ্য']],
        [s('IITA'), ['Ibadan, Nigeria', 'ইবাদান, নাইজেরিয়া'], s('1967'), ['Cassava, yam, cowpea, maize', 'কাসাভা, ইয়াম, বরবটি, ভুট্টা']],
        [s('ICRISAT'), ['Hyderabad, India', 'হায়দরাবাদ, ভারত'], s('1972'), ['Chickpea, pigeonpea, groundnut, sorghum, millets', 'ছোলা, অড়হর, চিনাবাদাম, জোয়ার, মিলেট']],
        [s('ICARDA'), ['Beirut, Lebanon', 'বেইরুট, লেবানন'], s('1975'), ['Dry areas: barley, lentil, faba bean', 'শুষ্ক অঞ্চল: যব, মসুর, faba bean']],
        [s('IWMI'), ['Colombo, Sri Lanka', 'কলম্বো, শ্রীলঙ্কা'], s('1984'), ['Water', 'জল']],
      ]),
    item('Full forms', 'পুরো নাম',
      '- **CIMMYT:** International Maize and Wheat Improvement Center\n- **IRRI:** International Rice Research Institute\n- **ICRISAT:** International Crops Research Institute for the Semi-Arid Tropics\n- **IITA:** International Institute of Tropical Agriculture\n- **CIAT:** International Center for Tropical Agriculture\n- **IWMI:** International Water Management Institute\n- **ICARDA:** International Center for Agricultural Research in the Dry Areas',
      'পুরো নাম ইংরেজিতেই আসে, তাই ইংরেজিতেই মনে রাখো।\n\n- **CIMMYT:** International Maize and Wheat Improvement Center\n- **IRRI:** International Rice Research Institute\n- **ICRISAT:** International Crops Research Institute for the Semi-Arid Tropics\n- **IITA:** International Institute of Tropical Agriculture\n- **CIAT:** International Center for Tropical Agriculture\n- **IWMI:** International Water Management Institute\n- **ICARDA:** International Center for Agricultural Research in the Dry Areas'),
    item('Famous work and India links', 'বিখ্যাত কাজ ও ভারতের যোগ',
      '- **CIMMYT:** Norman Borlaug (Nobel Peace Prize, 1970); quality protein maize (Villegas, Vasal); Sanjaya Rajaram (wheat); with India set up **BISA** (2011)\n- **IRRI:** founded by Ford and Rockefeller foundations; South Asia centre **ISARC** at Varanasi (2018)\n- **ICRISAT:** agreement with India (1972); first pigeonpea hybrid\n- **ICARDA:** headquarters was near **Aleppo**, Syria, until the 2011 conflict; first to take seed back from the Svalbard vault\n- **IWMI:** earlier name International **Irrigation** Management Institute\n- **CIAT:** works as the **Alliance of Bioversity International and CIAT** (2019), headquarters Rome',
      '- **CIMMYT:** Norman Borlaug (নোবেল শান্তি পুরস্কার, 1970); quality protein maize (Villegas, Vasal); Sanjaya Rajaram (গম); ভারতের সঙ্গে **BISA** (2011)\n- **IRRI:** Ford ও Rockefeller ফাউন্ডেশনের প্রতিষ্ঠিত; বারাণসীতে দক্ষিণ এশিয়া কেন্দ্র **ISARC** (2018)\n- **ICRISAT:** ভারতের সঙ্গে চুক্তি (1972); প্রথম অড়হর hybrid\n- **ICARDA:** 2011-র সংঘাত পর্যন্ত সদর দপ্তর সিরিয়ার **Aleppo**-র কাছে; Svalbard ভল্ট থেকে প্রথম বীজ ফেরত নেয়\n- **IWMI:** আগের নাম International **Irrigation** Management Institute\n- **CIAT:** **Alliance of Bioversity International and CIAT** (2019) হিসেবে কাজ করে, সদর রোম'),
    tableItem('Other organisations', 'অন্য সংস্থা',
      [['Body', 'সংস্থা'], ['Headquarters', 'সদর দপ্তর'], ['Field', 'বিষয়']],
      [
        [s('FAO (1945)'), ['Rome', 'রোম'], ['Food and agriculture (UN)', 'খাদ্য ও কৃষি (রাষ্ট্রসংঘ)']],
        [s('IFPRI'), ['Washington, D.C.', 'ওয়াশিংটন ডি.সি.'], ['Food policy', 'খাদ্যনীতি']],
        [s('ILRI (1994)'), ['Nairobi', 'নাইরোবি'], ['Livestock', 'গবাদি পশু']],
        [s('CIP (1971)'), ['Lima, Peru', 'লিমা, পেরু'], ['Potato, sweetpotato', 'আলু, মিষ্টি আলু']],
        [s('WorldFish'), ['Penang, Malaysia', 'পেনাং, মালয়েশিয়া'], ['Fish', 'মাছ']],
      ]),
  ],
  speed_tricks: [
    item('Read the letters', 'অক্ষর পড়ো', '**R** in IRRI is rice, **W** in IWMI is water, **M M** in CIMMYT points to maize and wheat, **DA** in ICARDA is dry areas, **SAT** in ICRISAT is semi-arid tropics.', 'IRRI-র **R** মানে rice, IWMI-র **W** মানে water, CIMMYT-র **M M** মানে maize আর wheat, ICARDA-র **DA** মানে dry areas, ICRISAT-এর **SAT** মানে semi-arid tropics।', 10),
    item('Age order', 'বয়সের ক্রম', 'IRRI (1960) is the oldest of the seven and IWMI (1984) the youngest.', 'সাতটির মধ্যে IRRI (1960) সবচেয়ে পুরোনো, IWMI (1984) সবচেয়ে নতুন।', 8),
    item('Only one is headquartered in India', 'ভারতে সদর শুধু একটির', 'Of the seven, only **ICRISAT** has its headquarters in India.', 'সাতটির মধ্যে শুধু **ICRISAT**-এর সদর দপ্তর ভারতে।', 6),
  ],
  common_traps: [
    t('**IITA** (Nigeria) and **CIAT** (Colombia) both say "tropical agriculture". Institute is IITA; Center is CIAT.', '**IITA** (নাইজেরিয়া) ও **CIAT** (কলম্বিয়া) দুটিতেই "tropical agriculture" আছে। Institute হল IITA; Center হল CIAT।'),
    t('**ICARDA** is for dry areas; **ICRISAT** is for semi-arid tropics. Their headquarters are different.', '**ICARDA** শুষ্ক অঞ্চলের; **ICRISAT** অর্ধ-শুষ্ক ক্রান্তীয় অঞ্চলের। দুটির সদর আলাদা।'),
    t('ICARDA\u2019s headquarters is **Beirut** now, not Aleppo.', 'ICARDA-র সদর এখন **বেইরুট**, Aleppo নয়।'),
  ],
}];
