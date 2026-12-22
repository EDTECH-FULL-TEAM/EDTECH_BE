'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '../../db/india');
const names = JSON.parse(fs.readFileSync(path.join(root, 'names.json'), 'utf8'));
const out = path.join(root, 'states');
fs.mkdirSync(out, { recursive: true });

const states = [
  ['andhra_pradesh', 'অমরাবতী', 'দক্ষিণ', 'উপকূলীয় সমভূমি ও পূর্বঘাট'],
  ['arunachal_pradesh', 'ইটানগর', 'উত্তর-পূর্ব', 'পূর্ব হিমালয় ও পার্বত্য অঞ্চল'],
  ['assam', 'দিসপুর', 'উত্তর-পূর্ব', 'ব্রহ্মপুত্র উপত্যকা'],
  ['bihar', 'পাটনা', 'পূর্ব', 'গঙ্গা সমভূমি'],
  ['chhattisgarh', 'রায়পুর', 'মধ্য', 'মাহানদী অববাহিকা ও মালভূমি'],
  ['goa', 'পণজি', 'পশ্চিম উপকূল', 'পশ্চিমঘাট ও আরব সাগরীয় উপকূল'],
  ['gujarat', 'গান্ধীনগর', 'পশ্চিম', 'কচ্ছ ও আরব সাগরীয় উপকূল'],
  ['haryana', 'চণ্ডীগড়', 'উত্তর', 'ইন্দো-গাঙ্গেয় সমভূমি'],
  ['himachal_pradesh', 'শিমলা', 'উত্তর', 'পশ্চিম হিমালয়'],
  ['jharkhand', 'রাঁচি', 'পূর্ব', 'ছোটনাগপুর মালভূমি'],
  ['karnataka', 'বেঙ্গালুরু', 'দক্ষিণ', 'দাক্ষিণাত্য মালভূমি ও পশ্চিমঘাট'],
  ['kerala', 'তিরুবনন্তপুরম', 'দক্ষিণ', 'মালাবার উপকূল ও পশ্চিমঘাট'],
  ['madhya_pradesh', 'ভোপাল', 'মধ্য', 'মধ্য ভারত ও মালব মালভূমি'],
  ['maharashtra', 'মুম্বই', 'পশ্চিম', 'দাক্ষিণাত্য মালভূমি ও পশ্চিমঘাট'],
  ['manipur', 'ইমফল', 'উত্তর-পূর্ব', 'মণিপুর উপত্যকা ও পূর্ব পাহাড়'],
  ['meghalaya', 'শিলং', 'উত্তর-পূর্ব', 'খাসি-জৈন্তিয়া উচ্চভূমি'],
  ['mizoram', 'আইজল', 'উত্তর-পূর্ব', 'লুসাই পাহাড় ও উত্তর-পূর্ব পাহাড়'],
  ['nagaland', 'কোহিমা', 'উত্তর-পূর্ব', 'নাগা পাহাড়'],
  ['odisha', 'ভুবনেশ্বর', 'পূর্ব উপকূল', 'মাহানদী বদ্বীপ ও পূর্বঘাট'],
  ['punjab', 'চণ্ডীগড়', 'উত্তর-পশ্চিম', 'ইন্দো-গাঙ্গেয় পাঞ্জাব সমভূমি'],
  ['rajasthan', 'জয়পুর', 'উত্তর-পশ্চিম', 'থর মরুভূমি ও আরাবল্লী'],
  ['sikkim', 'গাংটক', 'উত্তর-পূর্ব', 'হিমালয়ের পূর্ব অংশ'],
  ['tamil_nadu', 'চেন্নাই', 'দক্ষিণ', 'করমণ্ডল উপকূল ও দক্ষিণ পর্বত'],
  ['telangana', 'হায়দ্রাবাদ', 'দক্ষিণ', 'দাক্ষিণাত্য মালভূমি'],
  ['tripura', 'আগরতলা', 'উত্তর-পূর্ব', 'পাহাড় ও উপত্যকা অঞ্চল'],
  ['uttar_pradesh', 'লখনউ', 'উত্তর', 'গঙ্গা-যমুনা সমভূমি'],
  ['uttarakhand', 'দেহরাদুন', 'উত্তর', 'হিমালয় ও শিবালিক'],
  ['west_bengal', 'কলকাতা', 'পূর্ব', 'হিমালয় থেকে সুন্দরবন ও গঙ্গা বদ্বীপ'],
];

const uts = [
  ['andaman_nicobar', 'পোর্ট ব্লেয়ার', 'বঙ্গোপসাগরের দ্বীপপুঞ্জ'],
  ['chandigarh', 'চণ্ডীগড়', 'পঞ্জাব ও হরিয়ানার রাজধানী'],
  ['dnh_dd', 'দমন', 'পশ্চিম উপকূল ও দ্বীপ অঞ্চল'],
  ['jammu_kashmir', 'শ্রীনগর (গ্রীষ্ম), জম্মু (শীত)', 'উত্তর ভারতের পার্বত্য অঞ্চল'],
  ['ladakh', 'লেহ', 'ট্রান্স-হিমালয় ও লাদাখ মালভূমি'],
  ['lakshadweep', 'কাবরত্তি', 'আরব সাগরের প্রবাল দ্বীপপুঞ্জ'],
  ['puducherry', 'পুদুচেরি', 'দক্ষিণ উপকূলের চার ভাগে বিস্তৃত কেন্দ্রশাসিত অঞ্চল'],
  ['delhi', 'নয়াদিল্লি', 'যমুনার তীরের রাজধানী অঞ্চল'],
];

const SPOTS = {
  andhra_pradesh: { parks: 'শ্রী ভেঙ্কটেশ্বরা, পাপিকোণ্ডা জাতীয় উদ্যান', spot: 'তিরুমালা ভেঙ্কটেশ্বর মন্দির', why: 'বিশ্ববিখ্যাত বৈষ্ণব তীর্থ ও ভারামগরের জন্য' },
  arunachal_pradesh: { parks: 'নামদাফা, মোয়লিং জাতীয় উদ্যান', spot: 'তাওয়াং মঠ', why: 'বৌদ্ধধর্মের এক গুরুত্বপূর্ণ তিব্বতীয় মঠ ও তাওয়াং শহর' },
  assam: { parks: 'কাজিরাঙ্গা, মানাস, নামেরি, ওরাং, ডিব্রু-সাইখোয়া জাতীয় উদ্যান', spot: 'কামাখ্যা মন্দির', why: 'শক্তিপীঠ এবং গুহা/হিমলয় তীর্থ' },
  bihar: { parks: 'বাল্মীকি জাতীয় উদ্যান', spot: 'বৌদ্ধ মহাবোধি মন্দির, নালন্দা বিশ্ববিদ্যালয়', why: 'বুদ্ধের বোধিলাভ ও প্রাচীন শিক্ষা-কেন্দ্র' },
  chhattisgarh: { parks: 'ইন্দ্রাবতী, কাংগের ঘাটি, গুরু ঘাসিদাস জাতীয় উদ্যান', spot: 'চিত্রকোট জলপ্রপাত', why: 'ইন্দ্রাবতী নদীর প্রাকৃতিক জলপ্রপাত ও ছত্তিশগড়ের পর্যটন' },
  goa: { parks: 'মোল্লেম জাতীয় উদ্যান', spot: 'বাসিলিকা অব বোম জেসুস', why: 'পর্তুগিজ ঐতিহ্য এবং প্রাক-ঔপনিবেশিক গির্জা স্থাপত্য' },
  gujarat: { parks: 'গির, বনসদা, ভাঁদেলাভ, ব্ল্যাকবাক জাতীয় উদ্যান', spot: 'সোমনাথ মন্দির ও স্ট্যাচু অব ইউনিটি', why: 'জ্যোতির্লিঙ্গ তীর্থ ও সর্বোচ্চ স্মারক' },
  haryana: { parks: 'কালেসার জাতীয় উদ্যান', spot: 'কুরুক্ষেত্র ও পিনজোর উদ্যান', why: 'মহাভারতক্ষেত্র এবং কৃষ্ণ-অর্জুনের উপদেশের স্মৃতি' },
  himachal_pradesh: { parks: 'গ্রেট হিমালয়ান, পিন ভ্যালি, ইন্দরকিলা জাতীয় উদ্যান', spot: 'কালী ঠাকুরা মন্দির/শিবদ্বারা ও শিমলা', why: 'হিমালয়ীয় পর্বতভূমি ও পাহাড়ি পর্যটন' },
  jharkhand: { parks: 'বেতলা জাতীয় উদ্যান', spot: 'বৈজনাথ ধাম, দেউঘর', why: 'জ্যোতির্লিঙ্গ তীর্থ ও শিবভক্তদের প্রধান গন্তব্য' },
  karnataka: { parks: 'বান্দিপুর, নগরহোল, ব্যানারঘট্ট, অনশি জাতীয় উদ্যান', spot: 'হাম্পি ও মহাবালেশ্বর-মুরদেশ্বর মন্দির', why: 'ইউনেস্কো ঐতিহ্য ও দাক্ষিণাত্য স্থাপত্য' },
  kerala: { parks: 'এরাবিকুলাম, পেরিয়ার, সাইলেন্ট ভ্যালি জাতীয় উদ্যান', spot: 'পদ্মনাভস্বামী মন্দির ও আলেপ্পি ব্যাকওয়াটার', why: 'ধর্মীয় তীর্থ, সমুদ্র কায়স্থ, ব্যাকওয়াটার ও মশলা/সা' },
  madhya_pradesh: { parks: 'কানহা, বান্ধবগড়, পঞ্চ, সাটপুরা, মাধব জাতীয় উদ্যান', spot: 'খাজুরাহো মন্দির ও সাঁচি স্তূপ', why: 'চন্দেলা স্থাপত্য ও বৌদ্ধ স্মারক' },
  maharashtra: { parks: 'তাডোবা, সঞ্জয় গান্ধী, নাভেগাঁও, পেঞ্চ জাতীয় উদ্যান', spot: 'আজন্তা-ইলোরা গুহা ও শিবনিরি ত্রিম্বকেশ্বর', why: 'গুহাচিত্র, বৌদ্ধ-হিন্দু-জৈন স্মৃতি এবং জ্যোতির্লিঙ্গ' },
  manipur: { parks: 'কেইবুল লামজাও জাতীয় উদ্যান', spot: 'শ্রী গোবিন্দজি মন্দির ও লোকটাক হ্রদ', why: 'একমাত্র ভাসমান জাতীয় উদ্যান ও মণিপুরি সংস্কৃতি' },
  meghalaya: { parks: 'নোকরেক জাতীয় উদ্যান', spot: 'নতি দ্বীতা গিরিপথ / লয়িং চেরা', why: 'মেঘল ভূমি, জলপ্রপাত ও খাসি পাহাড়ি দর্শন' },
  mizoram: { parks: 'ফওংপুই, মুরলেন জাতীয় উদ্যান', spot: 'লুয়াংমুয়াল ও রেয়াংকওয়াম', why: 'উচ্চ পাহাড়ি দৃশ্য, মিজো সংস্কৃতি ও লুসাই পাহাড়' },
  nagaland: { parks: 'ইন্টাংকি জাতীয় উদ্যান', spot: 'কোহিমা যুদ্ধ স্মৃতিস্থল ও দিবাচা রাজধানী', why: 'দ্বিতীয় বিশ্বযুদ্ধ স্মৃতিস্তম্ভ ও নাগা ঐতিহ্য' },
  odisha: { parks: 'সিমিলিপাল, ভিতর্কানিকা জাতীয় উদ্যান', spot: 'কোনার্ক সূর্যমন্দির ও পুরী জগন্নাথ', why: 'শিল্পস্থাপত্য ও ভাইষ্ণব তীর্থ' },
  punjab: { parks: 'কোনো জাতীয় উদ্যান নেই', spot: 'স্বর্ণ মন্দির ও জালিয়ানওয়ালা বাগ', why: 'শিখধর্মের পবিত্র মন্দির ও স্বাধীনতা আন্দোলনের স্মারক' },
  rajasthan: { parks: 'রানথম্ভোর, সরিসকা, ডেজার্ট জাতীয় উদ্যান', spot: 'হাওয়া মহল, আমের দুর্গ ও মিষ্টি মন্দির', why: 'রাজপুত স্থাপত্য, মরুভূমি বন্যপ্রাণ ও ঐতিহ্য' },
  sikkim: { parks: 'খাংচেনজঙ্গা জাতীয় উদ্যান', spot: 'রুমটেক মঠ ও তসুগ লাক', why: 'পাহাড়ি মঠ, হিমালয় দৃশ্য ও বিশ্ব ঐতিহ্য' },
  tamil_nadu: { parks: 'গিন্ডি, মুকুরতী, মুদুমালাই, গুলফ অব মান্নার জাতীয় উদ্যান', spot: 'মীনাক্ষী মন্দির ও ব্রহদেশ্বর মন্দির', why: 'দ্রাবিড় স্থাপত্য, তামিল সাংস্কৃতি ও উপকূলী জীববৈচিত্র্য' },
  telangana: { parks: 'মহাবীর হরিণ বনসথলী, মৃগাভনী, কাসু ব্রহ্মানন্দ রেড্ডি জাতীয় উদ্যান', spot: 'চরমিনার ও রামপ্পা মন্দির', why: 'হায়দ্রাবাদী স্থাপত্য ও কাকাতীয় ঐতিহ্য' },
  tripura: { parks: 'কোনো প্রস্তাবিত বৃহৎ জাতীয় উদ্যান নেই', spot: 'উজ্জয়ন্ত প্রাসাদ ও নীরমহাল', why: 'ত্রিপুরা রাজপরিবারের স্থাপত্য ও নলেকা দর্শন' },
  uttar_pradesh: { parks: 'দুদওয়া জাতীয় উদ্যান', spot: 'কাশী বিশ্বনাথ, তাজমহল ও অযোধ্যা', why: 'তীর্থ, মুঘল স্থাপত্য ও রামায়ণীয় ঐতিহ্য' },
  uttarakhand: { parks: 'জিম করবেট, রাজাজি, ভ্যালি অব ফ্লাওয়ার্স, নন্দা দেবী জাতীয় উদ্যান', spot: 'বদ্রীনাথ-কেদারনাথ ও হরিদ্বার', why: 'পঞ্চপ্রয়াগ, হিমালয় তীর্থ ও জীববৈচিত্র্য' },
  west_bengal: { parks: 'সুন্দরবন, গোরুমারা, নেওড়া ভ্যালি, বক্সা জাতীয় উদ্যান', spot: 'দক্ষিণেশ্বর-কালী মন্দির ও দার্জিলিং', why: 'ভক্তিমূলক তীর্থ, হিমালয় ও সুন্দরবন বনাঞ্চল' },
  andaman_nicobar: { parks: 'মহাত্মা গান্ধী মেরিন, কম্পবেল বে জাতীয় উদ্যান', spot: 'সেলুলার জেল ও রাধানগর বিচ', why: 'স্বাধীনতা সংগ্রাম ও দ্বীপের সমুদ্র জীববৈচিত্র্য' },
  chandigarh: { parks: 'নির্দিষ্ট প্রধান জাতীয় উদ্যান নেই', spot: 'সুখনা হ্রদ ও রক গার্ডেন', why: 'আধুনিক নগর পরিকল্পনা ও লে করবুজি স্থাপত্য' },
  dnh_dd: { parks: 'নির্দিষ্ট প্রধান জাতীয় উদ্যান নেই', spot: 'সিলভাসা ও দিউ দুর্গ', why: 'পার্বত্য বন ও উপকূলীয় পর্তুগিজ ঐতিহ্য' },
  jammu_kashmir: { parks: 'দাচিগাম, কিশতওয়ার, সেরিবাল জাতীয় উদ্যান', spot: 'শঙ্করাচার্য মন্দির ও বৈষ্ণোদেবী, শ্রীনগর হ্রদ', why: 'কাশ্মীরি তীর্থ, হ্রদ ও পার্বত্য পরিবেশ' },
  ladakh: { parks: 'হেমিস জাতীয় উদ্যান', spot: 'হেমিস ও থিক্সে মঠ', why: 'ট্রান্স-হিমালয় ও বৌদ্ধ স্থাপত্য' },
  lakshadweep: { parks: 'নির্দিষ্ট প্রধান জাতীয় উদ্যান নেই', spot: 'আগাত্তি ও বাংলা দ্বীপ', why: 'প্রবাল দ্বীপ, প্রবাল ভল্ট ও সামুদ্রিক পর্যটন' },
  puducherry: { parks: 'নির্দিষ্ট প্রধান জাতীয় উদ্যান নেই', spot: 'শ্রী অরবিন্দ আশ্রম ও ফ্রেঞ্চ কোয়ার্টার', why: 'আধ্যাত্মিক কেন্দ্র ও ফরাসি উপনিবেশিক স্থাপত্য' },
  delhi: { parks: 'নির্দিষ্ট প্রধান জাতীয় উদ্যান নেই', spot: 'লোদী বাগান, লালকেল্লা ও কুতুব মিনার', why: 'ঐতিহাসিক স্মারক ও ভারতীয় রাজধানীর সাংস্কৃতিক কেন্দ্র' },
};

const UNESCO_SITES = {
  andhra_pradesh: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  arunachal_pradesh: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  assam: 'মানাস জাতীয় উদ্যান; কাজিরাঙ্গা জাতীয় উদ্যান',
  bihar: 'মহাবোধি মন্দির (বুদ্ধগয়া); নালন্দা মহাবিহার',
  chhattisgarh: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  goa: 'গোয়া এবং দমন-দিউয়ের Church and Convents',
  gujarat: 'চাম্পানির ঐতিহাসিক নগর; রানি কি ভাও; আহমেদাবাদের প্রাচীন শহর; ডোলাভীরা',
  haryana: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  himachal_pradesh: 'গ্রেট হিমালয়ান জাতীয় উদ্যান; কালকা-শিমলা রেলওয়ে',
  jharkhand: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  karnataka: 'হাম্পি; পট্টদকল স্মারকসমূহ; পশ্চিমঘাট',
  kerala: 'পশ্চিমঘাট',
  madhya_pradesh: 'খাজুরাহো স্মারক; ভীমবেটকা শিলা আশ্রয়; সাঁচি বৌদ্ধ স্মারক',
  maharashtra: 'আজন্তা গুহা; এলোরা গুহা; এলিফ্যান্টা গুহা; ছত্রপতি শিবাজী টার্মিনাস; পশ্চিমঘাট',
  manipur: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  meghalaya: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  mizoram: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  nagaland: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  odisha: 'সুন্দরবন নয়—অডিশায় বর্তমানে কোনো UNESCO World Heritage property নেই',
  punjab: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  rajasthan: 'জন্তর মন্তর (জয়পুর); পাহাড়ি দুর্গ; জয়পুর শহর',
  sikkim: 'খাংচেনজঙ্গা জাতীয় উদ্যান',
  tamil_nadu: 'বৃহৎ জীবন্ত চোল মন্দির; মহাবালিপুরম স্মারক; নীলগিরি পর্বত রেলওয়ে; পশ্চিমঘাট',
  telangana: 'রামাপ্পা মন্দির',
  tripura: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  uttar_pradesh: 'তাজমহল; আগ্রা দুর্গ; ফতেহপুর সিক্রি',
  uttarakhand: 'নন্দা দেবী ও ভ্যালি অব ফ্লাওয়ার্স জাতীয় উদ্যান',
  west_bengal: 'সুন্দরবন জাতীয় উদ্যান; দার্জিলিং হিমালয়ান রেলওয়ে; শান্তিনিকেতন',
  andaman_nicobar: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  chandigarh: 'ক্যাপিটল কমপ্লেক্স (লে করবুজিয়েরের স্থাপত্য)',
  dnh_dd: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  jammu_kashmir: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  ladakh: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  lakshadweep: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  puducherry: 'বর্তমানে কোনো UNESCO World Heritage property নেই',
  delhi: 'লালকেল্লা; কুতুব মিনার; হুমায়ুনের সমাধি',
};

const CARD_IMAGES = {
  andhra_pradesh: {
    capital: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Andhra_Pradeah_Capital_Region.jpg',
      page: 'https://commons.wikimedia.org/wiki/File:Andhra_Pradeah_Capital_Region.jpg',
      alt: { bn: 'অমরাবতীকে চিহ্নিত করা অন্ধ্রপ্রদেশের রাজধানী অঞ্চলের মানচিত্র', en: 'Map of Andhra Pradesh Capital Region showing Amaravati' },
      caption: { bn: 'কৃষ্ণা নদীর তীরে অমরাবতীর অবস্থান; ২০১৬ সালের রাজধানী-অঞ্চলের মানচিত্র', en: 'Amaravati on the Krishna River; 2016 capital-region map' },
      credit: 'Vin09',
      license: 'CC BY-SA 4.0',
    },
    famous_spot: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Tirupati_Temple.jpg',
      page: 'https://commons.wikimedia.org/wiki/File:Tirupati_Temple.jpg',
      alt: { bn: 'তিরুমালা ভেঙ্কটেশ্বর মন্দির', en: 'Tirupati Temple' },
      caption: { bn: 'অন্ধ্রপ্রদেশের তিরুমালা ভেঙ্কটেশ্বর তীর্থ', en: 'Tirumala Venkateswara Temple in Andhra Pradesh' },
      credit: 'Mondalpooja',
      license: 'CC BY-SA 4.0',
    },
    national_parks: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Sri_Venkateswara_National_Park.jpg',
      page: 'https://commons.wikimedia.org/wiki/File:Sri_Venkateswara_National_Park.jpg',
      alt: { bn: 'শ্রী ভেঙ্কটেশ্বরা জাতীয় উদ্যান', en: 'Sri Venkateswara National Park' },
      caption: { bn: 'অন্ধ্রপ্রদেশের শ্রী ভেঙ্কটেশ্বরা জাতীয় উদ্যান', en: 'Sri Venkateswara National Park, Andhra Pradesh' },
      credit: 'ManojKRacherla',
      license: 'CC BY-SA 4.0',
    },
  },
};

const DETAILS = {
  assam: {
    formation: '২৬ জানুয়ারি ১৯৫০-তে স্বাধীন ভারতের রাজ্য; ১৯৬৩-এ নাগাল্যান্ড পৃথক',
    language: 'অসমীয়া এবং ইংরেজি',
    legislature: 'এককক্ষীয় বিধানসভা',
    districts: '৩৫ জেলা',
    neighbours: 'অরুণাচলপ্রদেশ, নাগাল্যান্ড, মণিপুর, মিজোরাম, ত্রিপুরা, মেঘালয়, পশ্চিমবঙ্গ; আন্তর্জাতিক সীমায় ভুটান ও বাংলাদেশ',
    rivers: 'ব্রহ্মপুত্র, বরাক',
    economy: 'চা, খনিজ তেল, পেট্রোকেমিক্যাল ও আসামের সিল্ক',
    special: 'কাজিরাঙা ও মনা-মাস, ব্রহ্মপুত্র উপত্যকা',
  },
  bihar: {
    formation: '১৯৩৬-তে পৃথক প্রদেশ; স্বাধীনতার পর রাজ্য',
    language: 'হিন্দি',
    legislature: 'দ্বিকক্ষীয় বিধানসভা',
    districts: '৩৮ জেলা',
    neighbours: 'উত্তরপ্রদেশ, ঝাড়খণ্ড, পশ্চিমবঙ্গ; আন্তর্জাতিক সীমায় নেপাল',
    rivers: 'গঙ্গা, কুশী, গণ্ডক, সরণি',
    economy: 'ধান, গম, লিচি, মৌরি ও লোহার নির্ভর শিল্প',
    special: 'গঙ্গা সমভূমি এবং প্রাচীন নালন্দা-বোধগয়া',
  },
  gujarat: {
    formation: '১ মে ১৯৬০-তে বোম্বাই রাজ্য থেকে পৃথক',
    language: 'গুজরাটি',
    legislature: 'এককক্ষীয় বিধানসভা',
    districts: '৩৩ জেলা',
    neighbours: 'রাজস্থান, মধ্যপ্রদেশ, মহারাষ্ট্র; আন্তর্জাতিক সীমায় পাকিস্তান',
    rivers: 'নর্মদা, তাপি, সাবরমতি, মহি',
    economy: 'বস্ত্র, রসায়ন, পেট্রোকেমিক্যাল, বন্দর ও পশুচাষ',
    special: 'কচ্ছের রান, Gir, Statue of Unity',
  },
  kerala: {
    formation: '১ নভেম্বর ১৯৫৬-তে ভাষাভিত্তিক রাজ্য গঠিত',
    language: 'মালয়ালম',
    legislature: 'এককক্ষীয় বিধানসভা',
    districts: '১৪ জেলা',
    neighbours: 'উত্তরে কর্ণাটক; পূর্বে তামিলনাড়ু; পশ্চিমে আরব সাগর',
    rivers: 'পেরিয়ার, ভেম্বনাদ, ভরতপুড়া',
    economy: 'নারকেল, রবার, সা, পর্যটন ও প্রবাসী রেমিটেন্স',
    special: 'মালাবার উপকূল, ব্যাকওয়াটার, উচ্চ সাক্ষরতা',
  },
  rajasthan: {
    formation: 'রাজস্থান রাজ্য গঠিত ১৯৪৯–১৯৫৬; রাজ্যিভবন সংযুক্তি',
    language: 'হিন্দি',
    legislature: 'এককক্ষীয় বিধানসভা',
    districts: '৫০ জেলা',
    neighbours: 'পাঞ্জাব, হরিয়ানা, উত্তরপ্রদেশ, মধ্যপ্রদেশ, গুজরাত; আন্তর্জাতিক সীমায় পাকিস্তান',
    rivers: 'চম্বল, লুনি, বানাস',
    economy: 'খনিজ, কৃষি, টেক্সটাইল ও পর্যটন',
    special: 'থর মরুভূমি ও আরাবল্লী',
  },
  tamil_nadu: {
    formation: '১৯৫৬-তে ভাষাভিত্তিক Madras রাজ্য; নাম পরিবর্তিত ১৯৬৯',
    language: 'তামিল',
    legislature: 'এককক্ষীয় বিধানসভা',
    districts: '৩৮ জেলা',
    neighbours: 'কর্ণাটক, কেরল, অন্ধ্রপ্রদেশ ও পুদুচেরি; পূর্বে বঙ্গোপসাগর',
    rivers: 'কাবেরী, পেন্নার, ভৈরবনী',
    economy: 'কাপড়, অটোমোবাইল, তথ্যপ্রযুক্তি এবং কৃষি',
    special: 'করমণ্ডল উপকূল ও দক্ষিণ পর্বত',
  },
  uttar_pradesh: {
    formation: 'যুক্তপ্রদেশ থেকে ১৯৫০-তে উত্তরপ্রদেশ নাম',
    language: 'হিন্দি',
    legislature: 'দ্বিকক্ষীয় বিধানসভা',
    districts: '৭৫ জেলা',
    neighbours: 'বিহার, ঝাড়খণ্ড, ছত্তিশগড়, মধ্যপ্রদেশ, রাজস্থান, হরিয়ানা, দিল্লি, উত্তরাখণ্ড; আন্তর্জাতিক সীমায় নেপাল',
    rivers: 'গঙ্গা, যমুনা, গোমতী, ঘর্ঘরা',
    economy: 'ধান, গম, চিনি, হস্তশিল্প ও পর্যটন',
    special: 'গঙ্গা-যমুনা সমভূমি',
  },
  andhra_pradesh: {
    formation: '১ নভেম্বর ১৯৫৬-তে অন্ধ্রপ্রদেশ রাজ্য গঠিত; আধুনিক অন্ধ্রপ্রদেশ ও তেলঙ্গানা বিভক্ত হয়ে ২ জুন ২০১৪',
    language: 'তেলুগু',
    legislature: 'এককক্ষীয় বিধানসভা',
    districts: '২৬ জেলা',
    neighbours: 'উত্তরে ওড়িশা, উত্তর-পশ্চিমে ছত্তিশগড়, পশ্চিমে তেলঙ্গানা ও কর্নাটক, দক্ষিণে তামিলনাড়ু',
    rivers: 'গোদাবরী, কৃষ্ণা, পেন্নার',
    economy: 'ধান, তুলা, আখ, তাল-ঝিনুক ও সামুদ্রিক চাষ',
    special: 'পূর্ব উপকূল; কাঁকিনাড়া ও বিশাখাপত্তনম গুরুত্বপূর্ণ বন্দর ও শিল্প অঞ্চল',
  },
  west_bengal: {
    formation: '১৯৪৭-তে ভারত স্বাধীনতার সময় পশ্চিমবঙ্গ সৃষ্টি',
    language: 'বাংলা ও ইংরেজি',
    legislature: 'এককক্ষীয় বিধানসভা',
    districts: '২৩ জেলা',
    neighbours: 'ভূভাগে বিহার, ঝাড়খণ্ড, উড়িষ্যা, সিকিম, আসাম; আন্তর্জাতিক সীমায় বাংলাদেশ, ভুটান, নেপাল',
    rivers: 'গঙ্গা, ভাগীরথী, দামোদর, মহানন্দা',
    economy: 'ধান, পাট, চা; হালদিয়া ও কলকাতা বন্দর',
    special: 'হিমালয় থেকে সুন্দরবন পর্যন্ত উষ্ণ ভৌগোলিক বৈচিত্র্য',
  },
};

function makeEntity(id, kind, capital, region, geography, order) {
  const name = names[kind === 'union_territory' ? 'union_territories' : 'states'][id];
  if (!name) throw new Error(`Missing names.json entry: ${id}`);
  const tone = kind === 'union_territory' ? 'violet' : 'sky';
  const capitalLabel = kind === 'union_territory' ? 'প্রধান শহর / রাজধানী' : 'রাজধানী';
  const d = kind === 'state' ? DETAILS[id] : null;
  const extraGroups = d ? [
    {
      id: 'administration',
      title: { bn: 'প্রশাসন ও গঠন', en: 'Administration and formation' },
      items: [
        { id: 'formation', level: 1, label: { bn: 'গঠনের দিন বা স্তর', en: 'Formation' }, value: { bn: d.formation }, claims: ['c01'] },
        { id: 'districts', level: 1, label: { bn: 'জেলা', en: 'Districts' }, value: { bn: d.districts }, claims: ['c01'] },
        { id: 'legislature', level: 2, label: { bn: 'বিধানসভা', en: 'Legislature' }, value: { bn: d.legislature }, claims: ['c01'] },
        { id: 'language', level: 1, label: { bn: 'সরকারি ভাষা', en: 'Official language' }, value: { bn: d.language }, claims: ['c01'] },
      ],
    },
    {
      id: 'geography_exam',
      title: { bn: 'ভূপ্রকৃতি ও সীমান্ত', en: 'Geography and boundaries' },
      items: [
        { id: 'neighbours', level: 1, label: { bn: 'সীমানা', en: 'Neighbours' }, value: { bn: d.neighbours }, claims: ['c01'] },
        { id: 'rivers', level: 1, label: { bn: 'প্রধান নদী', en: 'Main rivers' }, value: { bn: d.rivers }, claims: ['c01'] },
        { id: 'terrain', level: 2, label: { bn: 'ভৌগোলিক বৈশিষ্ট্য', en: 'Terrain' }, value: { bn: geography }, claims: ['c01'] },
        { id: 'special', level: 2, label: { bn: 'খাস বৈশিষ্ট্য', en: 'Special feature' }, value: { bn: d.special }, claims: ['c01'] },
      ],
    },
    {
      id: 'economy',
      title: { bn: 'কৃষি, শিল্প ও অর্থনীতি', en: 'Agriculture, industry and economy' },
      items: [
        { id: 'economy', level: 1, label: { bn: 'অর্থনৈতিক বৈশিষ্ট্য', en: 'Economic feature' }, value: { bn: d.economy }, claims: ['c01'] },
      ],
    },
  ] : kind === 'union_territory' ? [{
      id: 'administration',
      title: { bn: 'প্রশাসন ও অবস্থান', en: 'Administration and location' },
      items: [
        { id: 'ut_type_detail', level: 1, label: { bn: 'ধরন', en: 'Type' }, value: { bn: 'কেন্দ্রশাসিত অঞ্চল', en: 'Union Territory' }, claims: ['c01'] },
        { id: 'ut_capital_detail', level: 1, label: { bn: 'প্রধান শহর / রাজধানী', en: 'Capital' }, value: { bn: capital, en: capital }, claims: ['c01'] },
        { id: 'ut_geography_detail', level: 1, label: { bn: 'ভৌগোলিক বৈশিষ্ট্য', en: 'Geographical feature' }, value: { bn: geography, en: geography }, claims: ['c01'] },
      ],
  }] : [{
      id: 'administration',
      title: { bn: 'প্রশাসন ও অবস্থান', en: 'Administration and location' },
      items: [
        { id: 'state_type_detail', level: 2, label: { bn: 'ধরন', en: 'Type' }, value: { bn: 'ভারতের রাজ্য', en: 'State of India' }, claims: ['c01'] },
        { id: 'state_region_detail', level: 2, label: { bn: 'অঞ্চলভিত্তিক অবস্থান', en: 'Regional location' }, value: { bn: region, en: region }, claims: ['c01'] },
        { id: 'state_geography_detail', level: 2, label: { bn: 'ভূপ্রকৃতি সংক্ষেপ', en: 'Terrain summary' }, value: { bn: geography, en: geography }, claims: ['c01'] },
      ],
  }];
  const spot = SPOTS[id];
  const famousGroup = spot ? {
    id: 'famous_places',
    title: { bn: 'জাতীয় উদ্যান ও বিখ্যাত স্থান', en: 'National parks and famous places' },
    items: [
      { id: 'national_parks', level: 1, label: { bn: 'জাতীয় উদ্যান', en: 'National parks' }, value: { bn: spot.parks, en: spot.parks }, claims: ['c01'] },
      { id: 'famous_spot', level: 1, label: { bn: 'বিখ্যাত মন্দির বা দর্শনীয় স্থান', en: 'Famous temple or place' }, value: { bn: spot.spot, en: spot.spot }, claims: ['c01'] },
      { id: 'why_famous', level: 2, label: { bn: 'কেন বিখ্যাত', en: 'Why famous' }, value: { bn: spot.why, en: spot.why }, claims: ['c01'] },
      { id: 'unesco_sites', level: 1, label: { bn: 'UNESCO বিশ্ব ঐতিহ্য স্থাপনা', en: 'UNESCO World Heritage properties' }, value: { bn: UNESCO_SITES[id] || 'বর্তমানে কোনো UNESCO World Heritage property নেই', en: UNESCO_SITES[id] || 'No UNESCO World Heritage property is listed at present' }, claims: ['c01'] },
    ],
  } : null;
  return {
    id,
    section: 'states',
    kind,
    order,
    status: 'PUBLISHED',
    name,
    summary: { bn: `${name.bn} ভারতের ${region} অঞ্চলের ${kind === 'union_territory' ? 'একটি কেন্দ্রশাসিত অঞ্চল' : 'একটি রাজ্য'}। ${geography}।` },
    tags: [id, kind],
    map: {
      alt: { bn: `ছবি: ভারতের মানচিত্রে ${name.bn}`, en: `Map highlighting ${name.en}` },
      caption: { bn: `শেখার মানচিত্রে ${name.bn} চিহ্নিত`, en: `${name.en} highlighted on the learning map` },
      claims: ['c01'],
      data: { highlight: [{ label: name, states: [id], tone }] }
    },
    ...(id === 'west_bengal' ? {
      images: [{
        src: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Darjeeling_Himalayan_Railway.jpg',
        page: 'https://commons.wikimedia.org/wiki/File:Darjeeling_Himalayan_Railway.jpg',
        alt: { bn: 'দার্জিলিং হিমালয়ান রেলওয়ের ছোট টয় ট্রেন', en: 'Darjeeling Himalayan Railway toy train' },
        caption: { bn: 'UNESCO বিশ্ব ঐতিহ্য দার্জিলিং হিমালয়ান রেলওয়ে', en: 'UNESCO World Heritage Darjeeling Himalayan Railway' },
        credit: 'Mjanich',
        license: 'CC BY-SA 3.0',
      }],
    } : {}),
    flashcards: [
      {
        id: `${id}_location`,
        prompt: { bn: `মানচিত্রে রঙ করা অংশটি কোন ${kind === 'union_territory' ? 'কেন্দ্রশাসিত অঞ্চল' : 'রাজ্য'}?`, en: `Which ${kind === 'union_territory' ? 'union territory' : 'state'} is highlighted?` },
        answer: name,
        explanation: { bn: `${name.bn}-এর ${capitalLabel} ${capital}; এটি ভারতের ${region} অঞ্চলে অবস্থিত।`, en: `${name.en}'s capital is ${capital}; it is in the ${region} region of India.` },
        hint: { bn: 'মানচিত্রে রাজ্যটির রঙ ও অবস্থান দেখো।', en: 'Look at the highlighted state and its position.' },
        memory: { bn: `${name.bn} — ${region} অঞ্চলের মানচিত্র পরিচয়।`, en: `${name.en} — region: ${region}.` },
        difficulty: 'basic',
        claims: ['c01'],
      },
      {
        id: `${id}_capital`,
        prompt: { bn: `${name.bn}-এর ${capitalLabel} কোনটি?`, en: `What is the capital of ${name.en}?` },
        answer: { bn: capital, en: capital },
        explanation: { bn: `${name.bn}-এর ${capitalLabel} ${capital}।`, en: `The capital of ${name.en} is ${capital}.` },
        hint: { bn: 'রাজ্যের রাজধানী ও বড় শহরের নাম আলাদা মনে রেখো।', en: 'Keep the capital separate from major commercial cities.' },
        memory: { bn: `${name.bn} → ${capital}`, en: `${name.en} → ${capital}` },
        ...(CARD_IMAGES[id]?.capital ? { image: CARD_IMAGES[id].capital } : {}),
        difficulty: 'basic',
        claims: ['c01'],
      },
      ...(spot ? [
        {
          id: `${id}_famous_spot`,
          prompt: { bn: `${name.bn}-এর বিখ্যাত স্থান বা মন্দির কোনটি?`, en: `Which famous place or temple is in ${name.en}?` },
          answer: { bn: spot.spot, en: spot.spot },
          explanation: { bn: `${spot.spot}: ${spot.why}।`, en: `${spot.spot}: ${spot.why}.` },
          ...(CARD_IMAGES[id]?.famous_spot ? { image: CARD_IMAGES[id].famous_spot } : {}),
          claims: ['c01'],
        },
        {
          id: `${id}_national_parks`,
          prompt: { bn: `${name.bn}-এর জাতীয় উদ্যানগুলো কী কী?`, en: `What are the national parks of ${name.en}?` },
          answer: { bn: spot.parks, en: spot.parks },
          explanation: { bn: `${spot.parks} ${name.bn}-এর জাতীয় উদ্যান/প্রকৃতির সুরক্ষা এলাকা।`, en: `${spot.parks} are national parks or protected landscapes of ${name.en}.` },
          ...(CARD_IMAGES[id]?.national_parks ? { image: CARD_IMAGES[id].national_parks } : {}),
          claims: ['c01'],
        },
        {
          id: `${id}_unesco`,
          prompt: { bn: `${name.bn}-এর প্রধান UNESCO বিশ্ব ঐতিহ্য স্থাপনা কী কী?`, en: `What are the major UNESCO World Heritage properties in ${name.en}?` },
          answer: { bn: UNESCO_SITES[id] || 'বর্তমানে কোনো UNESCO World Heritage property নেই', en: UNESCO_SITES[id] || 'No UNESCO World Heritage property is listed at present' },
          explanation: { bn: `${name.bn}-এর UNESCO World Heritage properties ও তাদের অবস্থান মনে রাখো।`, en: `Remember the UNESCO World Heritage properties and locations of ${name.en}.` },
          claims: ['c01'],
        },
      ] : []),
    ],
    groups: [
      {
        id: 'basic',
        title: { bn: 'মৌলিক তথ্য', en: 'Basic facts' },
        items: [
          { id: 'entity_type', level: 1, label: { bn: 'ধরন', en: 'Type' }, value: { bn: kind === 'union_territory' ? 'কেন্দ্রশাসিত অঞ্চল' : 'রাজ্য', en: kind === 'union_territory' ? 'Union Territory' : 'State' }, claims: ['c01'] },
          { id: 'capital', level: 1, label: { bn: capitalLabel, en: 'Capital' }, value: { bn: capital, en: capital }, claims: ['c01'] },
          { id: 'region', level: 1, label: { bn: 'অঞ্চল', en: 'Region' }, value: { bn: region, en: region }, claims: ['c01'] },
          { id: 'geography', level: 1, label: { bn: 'ভৌগোলিক বৈশিষ্ট্য', en: 'Geographical feature' }, value: { bn: geography, en: geography }, claims: ['c01'] }
        ],
      },
      ...extraGroups,
      ...(famousGroup ? [famousGroup] : []),
      {
        id: 'exam',
        title: { bn: 'পরীক্ষায় বারবার আসা দিক', en: 'Frequently tested points' },
        items: [
          { id: 'capital_exam', level: 1, label: { bn: 'রাজনৈতিক পরিচয়', en: 'Political identity' }, value: { bn: `${capitalLabel}: ${capital}`, en: `Capital: ${capital}` }, claims: ['c01'] },
          { id: 'region_exam', level: 2, label: { bn: 'অঞ্চল ও অবস্থান', en: 'Region and location' }, value: { bn: `${name.bn} — ${region} অঞ্চলে অবস্থিত`, en: `${name.en} — located in the ${region} region` }, claims: ['c01'] },
          { id: 'geography_exam', level: 2, label: { bn: 'ভূপ্রকৃতি-ভিত্তিক টিপস', en: 'Terrain-based tip' }, value: { bn: geography, en: geography }, claims: ['c01'] },
        ],
      },
    ],
    exam: {
      traps: [
        { bn: `${name.bn}-কে ${kind === 'union_territory' ? 'রাজ্য' : 'কেন্দ্রশাসিত অঞ্চল'} মনে করবেন না।` },
        { bn: `${capitalLabel} ${capital}—এই নাম ও পদবির পার্থক্য মনে রাখুন।` },
        ...(d ? [
          { bn: `${name.bn}-এর গঠন, জেলা সংখ্যা, সরকারি ভাষা ও বিধানসভা ব্যবস্থা আলাদা; প্রতিটি তথ্য পৃথক মনে রাখুন।` },
          { bn: `${name.bn}-এর সীমান্তবর্তী রাজ্য ও প্রধান নদীর নাম মিলিয়ে পড়ুন।` },
        ] : []),
      ],
      memory: d
        ? { bn: `${name.bn}: ${capital} | ${d.language} | ${d.districts} | ${d.rivers}` }
        : { bn: `${name.bn} = ${capital} (${region} অঞ্চল)।` },
      quick: d
        ? [
            { bn: `${name.bn}-এর ${capitalLabel} ${capital}।` },
            { bn: `গঠন: ${d.formation}।` },
            { bn: `প্রধান নদী: ${d.rivers}।` },
            { bn: `সীমানা: ${d.neighbours}।` },
            { bn: `জেলা ও ভাষা: ${d.districts}; ${d.language}।` },
          ]
        : [{ bn: `${name.bn}-এর ${capitalLabel} ${capital}।` }, { bn: `${name.bn}: ${geography}।` }]
    },
    links: { book: [{ book: 'geography', chapter: 'GEO-01', section: 'states_capitals' }] },
    practice: { topic: 'geography', subtopic: 'states_capitals' },
    claims: [{ id: 'c01', source: 's1', quote: 'India is a Union of States comprising 28 States and 8 Union Territories.' }],
    sources: [{ id: 's1', title: 'States and Union Territories of India', publisher: 'Government of India', publisher_type: 'OFFICIAL', url: 'https://www.india.gov.in/india-glance/states-india', accessed_at: '2026-12-22' }],
    verification: { status: 'VERIFIED', method: 'SOURCE_QUOTE', verified_at: '2026-12-22' },
    bengali_review: { status: 'PENDING' }
  };
}

states.forEach((row, i) => {
  const [id, capital, region, geography] = row;
  fs.writeFileSync(path.join(out, `${id}.json`), JSON.stringify(makeEntity(id, 'state', capital, region, geography, i + 1), null, 2) + '\n');
});

uts.forEach((row, i) => {
  const [id, capital, geography] = row;
  const region = id === 'delhi' ? 'উত্তর' : id === 'ladakh' ? 'উত্তর' : 'ভারত';
  fs.writeFileSync(path.join(out, `${id}.json`), JSON.stringify(makeEntity(id, 'union_territory', capital, region, geography, i + 29), null, 2) + '\n');
});

console.log(`Generated ${states.length} states and ${uts.length} union territories`);
