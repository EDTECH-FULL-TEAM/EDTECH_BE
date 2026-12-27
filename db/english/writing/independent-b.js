'use strict';

/**
 * Stage 6: independent reports W6-09..W6-16, with the points only, as in the exam. Same shape as reports.js, but
 * without help, starters, questions or outline. All places, people and events are fictional and original.
 */

const p = (bn, en, keys, type = null) => ({ bn, en, keys, w: type });

const TASKS = [
  // ================================================================================================ 9: storm damage
  {
    id: 'W6-09', stage: 6, kind: 'newspaper',
    title: { en: 'Storm Damage in a Town', bn: 'শহরে ঝড়ের ক্ষয়ক্ষতি' },
    topic: { en: 'Storm damage', bn: 'ঝড়ে ক্ষয়ক্ষতি' },
    minutes: 15, words: { min: 100, max: 150 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। শালুকতলা নামে একটা জেলা শহরে প্রবল ঝড়ে ক্ষয়ক্ষতি হয়েছে। নিচের বিন্দুগুলো থেকে ১৯ মে-র কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Shaluktala', date: '19 May' },
    points: [
      p('জেলা শহর শালুকতলায় প্রবল ঝড় হয়', 'a severe storm hit the district town of Shaluktala', [['storm*', 'cyclone', 'gale', 'norwester', "nor'wester", 'strong wind*', 'squall'], ['shaluktala']], 'what'),
      p('১৮ মে সন্ধ্যা প্রায় ৬টায়', '18 May, about 6 p.m.', [['18 may', '18th may', 'may 18', 'may 18th', '18th of may', 'yesterday'], ['6', 'six', '6pm']], 'when'),
      p('প্রায় ৪০টা গাছ উপড়ে পড়ে', 'about 40 trees were uprooted', [['40', 'forty'], ['tree*'], ['uproot*', 'fell', 'fallen', 'down', 'broke*', 'collaps*']], 'what'),
      p('বেশ কিছু বাড়ির টিনের চাল উড়ে যায়', 'tin roofs of several houses were blown off', [['roof*', 'tin*'], ['blown', 'blew', 'flew', 'flown', 'damag*', 'torn', 'carried away', 'destroy*']], 'what'),
      p('একটা দেওয়াল ভেঙে তিনজন আহত', 'three people injured when a wall collapsed', [['three', '3'], ['wall*'], ['injur*', 'hurt', 'wound*']], 'who'),
      p('আহতদের জেলা হাসপাতালে ভর্তি করা হয়', 'the injured were admitted to the District Hospital', [['hospital*']], 'where'),
      p('সারা রাত বিদ্যুৎ ছিল না', 'there was no electricity the whole night', [['electricity', 'power', 'current'], ['night', 'overnight']], 'what'),
      p('পুরসভার কর্মীরা রাস্তা থেকে গাছ সরান', 'municipal workers removed the trees from the roads', [['municipal*'], ['remov*', 'clear*', 'cut', 'took away', 'taken away'], ['road*', 'street*']], 'who'),
      p('মহকুমা শাসক বলেন, ক্ষতিগ্রস্ত পরিবারগুলোকে ত্রিপল দেওয়া হবে', 'the Sub-Divisional Officer said affected families would be given tarpaulins', [['sub divisional officer', 'subdivisional officer', 'sdo', 'sub divisional magistrate', 'sdm'], ['tarpaulin*', 'tarpoulin*', 'tripal*', 'plastic sheet*', 'polythene sheet*']], 'who'),
    ],
    model: `Storm Causes Heavy Damage in Shaluktala
By a Staff Correspondent

Shaluktala, 19 May: A severe storm hit the district town of Shaluktala at about 6 p.m. on 18 May and caused heavy damage to trees and houses.

About 40 trees were uprooted, and the tin roofs of several houses were blown off. Three people were injured when a wall collapsed. They were admitted to the District Hospital.

There was no electricity in the town the whole night. Later, municipal workers removed the fallen trees from the roads so that traffic could move again.

The Sub-Divisional Officer said that the affected families would be given tarpaulins.`,
    notes_bn: [
      'প্রথম বাক্যেই কী ঘটল, কোথায় আর কখন — তিনটেই আছে।',
      'ক্ষতির কথা আগে, তারপর উদ্ধার ও সাহায্যের কথা — সাজানোটা পরিষ্কার।',
      'were uprooted, were blown off — কে করল তা বলার দরকার নেই, তাই কর্মবাচ্য।',
      'আধিকারিকের কথা said that ... would দিয়ে লেখা হয়েছে।',
    ],
  },
  // ================================================================================================ 10: train delay
  {
    id: 'W6-10', stage: 6, kind: 'newspaper',
    title: { en: 'Trains Delayed by a Wire Fault', bn: 'তারের গোলযোগে ট্রেন দেরি' },
    topic: { en: 'Train delay', bn: 'ট্রেন চলাচলে দেরি' },
    minutes: 15, words: { min: 100, max: 150 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। কুসুমডিহি স্টেশনের কাছে ওভারহেড তারের গোলযোগে ট্রেন আটকে যায়, যাত্রীরা বিপদে পড়েন। ৮ সেপ্টেম্বরের কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Kusumdihi', date: '8 September' },
    points: [
      p('কুসুমডিহি স্টেশনের কাছে ওভারহেড তার ছিঁড়ে যায়', 'overhead wire snapped near Kusumdihi station', [['wire*', 'cable*'], ['snap*', 'broke*', 'break*', 'torn', 'tore', 'fault*', 'damag*', 'cut', 'fail*'], ['kusumdihi']], 'what'),
      p('৭ সেপ্টেম্বর সকাল প্রায় ৯টায়', '7 September, about 9 a.m.', [['7 september', '7th september', 'september 7', 'september 7th', '7th of september', 'yesterday'], ['9', 'nine', '9am']], 'when'),
      p('প্রায় তিন ঘণ্টা ট্রেন চলাচল বন্ধ থাকে', 'train services stopped for about three hours', [['train*'], ['three', '3'], ['hour*']], 'what'),
      p('পাঁচটা লোকাল ট্রেন বিভিন্ন স্টেশনে আটকে পড়ে', 'five local trains were held up at different stations', [['five', '5'], ['local*'], ['station*']], 'where'),
      p('শত শত যাত্রী আটকে পড়েন; তাঁদের মধ্যে অফিসযাত্রী ও ছাত্রছাত্রী', 'hundreds of passengers stranded, including office-goers and students', [['hundred*'], ['passenger*', 'commuter*', 'people'], ['student*']], 'who'),
      p('অনেক যাত্রী হেঁটে বা বাসে যান', 'many passengers went on foot or by bus', [['foot', 'walk*'], ['bus', 'buses']], 'how'),
      p('রেলের কর্মীরা তার সারান', 'railway workers repaired the wire', [['railway*', 'rail'], ['repair*', 'mend*', 'fix*', 'restor*']], 'who'),
      p('দুপুর ১২টার পরে আবার ট্রেন চলতে শুরু করে', 'trains started running again after 12 noon', [['12', 'twelve', 'noon', 'midday'], ['again', 'resum*', 'restor*', 'normal*', 'restart*']], 'when'),
    ],
    model: `Wire Fault Stops Trains for Three Hours
By a Staff Correspondent

Kusumdihi, 8 September: An overhead wire snapped near Kusumdihi station at about 9 a.m. on 7 September, and train services stopped for about three hours.

Five local trains were held up at different stations. Hundreds of passengers, including office-goers and students, were stranded and faced great difficulty. Many of them got down from the trains and went to their destinations on foot or by bus.

Later, railway workers reached the spot and repaired the wire. Trains started running again after 12 noon, and the waiting passengers were relieved at last.`,
    notes_bn: [
      'প্রথম বাক্যে কারণ আর ফল and দিয়ে জোড়া হয়েছে।',
      'যাত্রীদের দুর্ভোগ তথ্য দিয়ে বলা হয়েছে, নিজের মত দিয়ে নয়।',
      'including office-goers and students — অল্প কথায় কারা আটকে পড়লেন।',
      'শেষ অনুচ্ছেদে কীভাবে অবস্থা স্বাভাবিক হল তা আছে।',
    ],
  },
  // ================================================================================================ 11: damaged road
  {
    id: 'W6-11', stage: 6, kind: 'official',
    title: { en: 'Inspection of a Damaged Village Road', bn: 'ভাঙা গ্রামের রাস্তা পরিদর্শন' },
    topic: { en: 'Damaged village road', bn: 'গ্রামের ভাঙা রাস্তা' },
    minutes: 20, words: { min: 100, max: 160 },
    situation_bn: 'ধরে নাও তুমি টগরপুর Block Development Office-এর Clerk, তোমার নাম S. Mondal। পিয়ালগ্রামের একটা রাস্তা ভেঙে গেছে। পরিদর্শন করে Block Development Officer-কে প্রতিবেদন দাও।',
    reporter: { to: 'The Block Development Officer, Tagarpur Block', from: 'Clerk, Tagarpur Block Development Office', date: '22 August 2026' },
    points: [
      p('পিয়ালগ্রামের ভাঙা রাস্তা পরিদর্শন', 'inspection of the damaged road at Piyalgram', [['road*'], ['damag*', 'broken', 'bad condition', 'poor condition', 'dilapidated'], ['piyalgram']], 'what'),
      p('২০ আগস্ট পরিদর্শন করা হয়', 'inspected on 20 August', [['20 august', '20th august', 'august 20', 'august 20th', '20th of august']], 'when'),
      p('রাস্তাটা পিয়ালগ্রাম বাজার থেকে প্রাথমিক বিদ্যালয় পর্যন্ত, প্রায় ২ কিলোমিটার', 'the road runs from Piyalgram market to the primary school, about 2 km', [['market', 'bazar', 'bazaar'], ['primary school'], ['2', 'two'], ['km', 'kms', 'kilometre*', 'kilometer*']], 'where'),
      p('অনেক বড় বড় গর্ত হয়েছে', 'there are many big potholes', [['pothole*', 'pot hole*', 'hole*', 'pit', 'pits', 'ditch*', 'crater*']], 'what'),
      p('ভারী বৃষ্টি আর ইটভাটার ভারী ট্রাক চলাচল এর কারণ', 'cause: heavy rain and heavy trucks of brick kilns', [['rain*'], ['truck*', 'lorry', 'lorries', 'vehicle*'], ['brick*']], 'why'),
      p('বৃষ্টির জল জমে থাকে, ছাত্রছাত্রীদের স্কুলে যেতে অসুবিধা হয়', 'rainwater collects; students find it difficult to go to school', [['water', 'rainwater', 'waterlog*'], ['student*', 'pupil*', 'children'], ['difficult*', 'problem*', 'trouble*', 'suffer*', 'hardship*', 'inconvenien*', 'hard to', 'hard for', 'cannot go', 'can not go']], 'who'),
      p('অ্যাম্বুলেন্স গ্রামে ঢুকতে পারে না', 'an ambulance cannot enter the village', [['ambulance*'], ['cannot', "can't", 'can not', 'not able', 'unable', 'difficult*']], 'what'),
      p('পুজোর আগে রাস্তা মেরামতের প্রস্তাব', 'suggestion: repair the road before the Puja', [['repair*', 'mend*', 'reconstruct*', 'rebuil*'], ['puja', 'pujas', 'pooja']]),
      p('ভারী ট্রাক চলাচল নিয়ন্ত্রণের প্রস্তাব', 'suggestion: control the movement of heavy trucks', [['control*', 'restrict*', 'regulat*', 'stop*', 'ban*', 'limit*', 'prohibit*'], ['truck*', 'lorry', 'lorries', 'vehicle*']]),
    ],
    model: `To
The Block Development Officer, Tagarpur Block

Date: 22 August 2026

Subject: Report on the damaged road at Piyalgram

Sir,
As directed, I inspected the damaged road at Piyalgram on 20 August.

The road runs from Piyalgram market to the primary school and is about 2 km long. There are many big potholes on it. Heavy rain and the heavy trucks of brick kilns have caused the damage.

Water stays in the potholes after rain, and students find it difficult to go to school. An ambulance cannot enter the village.

I suggest that the road be repaired before the Puja and the movement of heavy trucks on it be controlled.

Yours faithfully,
S. Mondal
Clerk, Tagarpur Block Development Office`,
    notes_bn: [
      'As directed দিয়ে শুরু — বোঝা যায় নির্দেশ পেয়ে পরিদর্শন করা হয়েছে।',
      'পরিদর্শনের দিনের কথা simple past-এ, রাস্তার এখনকার অবস্থা present tense-এ।',
      'অবস্থা, কারণ, অসুবিধা, প্রস্তাব — প্রতিটি আলাদা করে সাজানো।',
      'I suggest that the road be repaired — প্রস্তাব দেওয়ার ভদ্র দাপ্তরিক ধাঁচ।',
    ],
  },
  // ================================================================================================ 12: eye camp
  {
    id: 'W6-12', stage: 6, kind: 'newspaper',
    title: { en: 'A Free Eye Check-up Camp', bn: 'বিনামূল্যে চক্ষু পরীক্ষা শিবির' },
    topic: { en: 'Free eye check-up camp', bn: 'বিনামূল্যে চক্ষু পরীক্ষা শিবির' },
    minutes: 15, words: { min: 100, max: 150 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। জবাতলা গ্রামে বিনামূল্যে চোখ পরীক্ষার একটা শিবির হয়েছে। ১৫ জানুয়ারির কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Jobatala', date: '15 January' },
    points: [
      p('বিনামূল্যে চক্ষু পরীক্ষা শিবির হয়', 'a free eye check-up camp was held', [['eye*'], ['camp*'], ['free*', 'without any fee', 'no fee', 'without charge']], 'what'),
      p('জবাতলা প্রাথমিক বিদ্যালয়ে', 'at Jobatala Primary School', [['jobatala'], ['primary school']], 'where'),
      p('১৪ জানুয়ারি', 'on 14 January', [['14 january', '14th january', 'january 14', 'january 14th', '14th of january', 'yesterday']], 'when'),
      p('আয়োজক: একটা স্থানীয় মহিলা স্বনির্ভর গোষ্ঠী', "organised by a local women's self-help group", [['women*', 'woman*', 'mahila'], ['self help', 'selfhelp', 'shg'], ['group*', 'shg']], 'who'),
      p('প্রায় ২০০ জন গ্রামবাসীর চোখ পরীক্ষা করা হয়, বেশিরভাগই বয়স্ক', 'eyes of about 200 villagers tested, most of them elderly', [['200', 'two hundred'], ['elderly', 'old', 'aged', 'senior*']], 'who'),
      p('জেলা হাসপাতালের চারজন ডাক্তার চোখ পরীক্ষা করেন', 'four doctors from the District Hospital examined them', [['four', '4'], ['doctor*'], ['district hospital']], 'who'),
      p('৩৫ জনের ছানি ধরা পড়ে', '35 persons were found to have cataract', [['35', 'thirty five'], ['cataract*', 'catarct*', 'catract*']], 'what'),
      p('জেলা হাসপাতালে তাঁদের বিনামূল্যে অস্ত্রোপচার হবে', 'they would have free operations at the District Hospital', [['operat*', 'surger*'], ['free*', 'without any fee', 'no fee', 'without charge']], 'what'),
      p('গরিব রোগীদের বিনামূল্যে চশমা দেওয়া হয়', 'poor patients were given free spectacles', [['poor', 'needy'], ['spectacle*', 'glasses', 'specs']], 'who'),
    ],
    model: `Free Eye Camp Held at Jobatala
By a Staff Correspondent

Jobatala, 15 January: A free eye check-up camp was held at Jobatala Primary School on 14 January. It was organised by a local women's self-help group.

Four doctors from the District Hospital tested the eyes of about 200 villagers. Most of them were elderly people who had trouble with their eyesight.

The doctors found that 35 persons had cataract. They will have free operations at the District Hospital. Poor patients were also given free spectacles at the camp. Many villagers had been waiting at the school since early in the morning.`,
    notes_bn: [
      'প্রথম বাক্যে শিবির, জায়গা আর তারিখ; পরের বাক্যে আয়োজক।',
      '200, 35 — সংখ্যাগুলো ঠিকঠাক দেওয়া হয়েছে।',
      'যে অস্ত্রোপচার এখনও বাকি, তার জন্য will have ব্যবহার হয়েছে।',
      'কোনো প্রশংসা বা মন্তব্য নেই, শুধু কী হল তা-ই আছে।',
    ],
  },
  // ================================================================================================ 13: football match
  {
    id: 'W6-13', stage: 6, kind: 'official',
    title: { en: 'Crowd Control at a Football Match', bn: 'ফুটবল ম্যাচে ভিড় সামলানো' },
    topic: { en: 'A clash avoided at a football match', bn: 'ফুটবল ম্যাচে সংঘর্ষ এড়ানো' },
    minutes: 20, words: { min: 100, max: 160 },
    situation_bn: 'ধরে নাও তুমি বকুলনগর থানার Sub-Inspector, তোমার নাম P. Sen। একটা ফুটবল ম্যাচে দুই দলের সমর্থকদের সংঘর্ষ বাধতে যাচ্ছিল, পুলিশ তা আটকায়। Officer-in-Charge-কে প্রতিবেদন দাও।',
    reporter: { to: 'The Officer-in-Charge, Bakulnagar Police Station', from: 'Sub-Inspector of Police, Bakulnagar Police Station', date: '8 November 2026' },
    points: [
      p('ফুটবল ম্যাচে সংঘর্ষ এড়ানো গেছে', 'a clash was avoided at a football match', [['clash*', 'fight*', 'violence', 'trouble', 'scuffle'], ['football'], ['avoid*', 'prevent*', 'avert*', 'stop*', 'control*']], 'what'),
      p('বকুলনগর স্কুল মাঠে', 'at Bakulnagar School Ground', [['school ground', 'school field', 'school playground'], ['bakulnagar']], 'where'),
      p('৭ নভেম্বর বিকেলে', 'on the afternoon of 7 November', [['7 november', '7th november', 'november 7', 'november 7th', '7th of november', 'yesterday']], 'when'),
      p('প্রায় ৩,০০০ দর্শক ছিল', 'there were about 3,000 spectators', [['3 000', '3000', 'three thousand'], ['spectator*', 'people', 'crowd', 'viewer*', 'supporter*', 'audience']], 'who'),
      p('একটা পেনাল্টির সিদ্ধান্ত নিয়ে দুই দলের সমর্থকদের ঝগড়া শুরু হয়', 'supporters of the two teams began to quarrel over a penalty decision', [['supporter*', 'fan', 'fans'], ['quarrel*', 'argu*', 'disput*', 'clash*', 'fight*'], ['penalty', 'penalti', 'penality']], 'why'),
      p('কিছু দর্শক মাঠে ঢোকার চেষ্টা করে', 'some spectators tried to enter the field', [['tried', 'try*', 'attempt*'], ['field', 'ground', 'pitch']], 'what'),
      p('পুলিশ দড়ি দিয়ে দুই দলকে আলাদা করে', 'police separated the two groups with ropes', [['police*'], ['rope*'], ['separat*', 'apart', 'divid*']], 'how'),
      p('২০ মিনিট পরে আবার খেলা শুরু হয়; কেউ আহত হয়নি', 'the match started again after 20 minutes; no one was hurt', [['20', 'twenty'], ['minute*'], ['no one', 'nobody', 'none', 'no person', 'not any*', 'without any'], ['hurt', 'injur*']], 'what'),
      p('পরের ম্যাচে আরও পুলিশ মোতায়েনের প্রস্তাব', 'suggestion: post more police at the next match', [['more police*', 'additional police*', 'extra police*', 'police force', 'increase*', 'strengthen*'], ['next match', 'future', 'next game', 'coming match*', 'other match*']]),
    ],
    model: `To
The Officer-in-Charge, Bakulnagar Police Station

Date: 8 November 2026

Subject: Report on crowd control at a football match

Sir,
I beg to report that a clash was avoided at a football match at Bakulnagar School Ground on the afternoon of 7 November.

There were about 3,000 spectators. Supporters of the two teams began to quarrel over a penalty decision, and some of them tried to enter the field.

The police at once separated the two groups with ropes. The match started again after 20 minutes, and no one was hurt.

I suggest that more police personnel be posted at the next match.

Yours faithfully,
P. Sen
Sub-Inspector of Police, Bakulnagar Police Station`,
    notes_bn: [
      'Subject থেকেই বোঝা যায় প্রতিবেদনটা কী নিয়ে।',
      'ঘটনা পরপর সাজানো: ভিড়, ঝগড়া, পুলিশের ব্যবস্থা, ফল।',
      'কোনো দলকে দোষ দেওয়া হয়নি, শুধু যা ঘটেছে তা বলা হয়েছে।',
      'শেষে ভবিষ্যতের জন্য একটা কাজের প্রস্তাব আছে।',
    ],
  },
  // ================================================================================================ 14: book fair
  {
    id: 'W6-14', stage: 6, kind: 'newspaper',
    title: { en: 'A Book Fair Opens', bn: 'বইমেলার উদ্বোধন' },
    topic: { en: 'Book fair', bn: 'বইমেলা' },
    minutes: 15, words: { min: 100, max: 150 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। শিমুলগঞ্জে একটা বইমেলা শুরু হয়েছে। ৪ ফেব্রুয়ারির কাগজের জন্য উদ্বোধনের প্রতিবেদন লেখো।',
    reporter: { place: 'Shimulganj', date: '4 February' },
    points: [
      p('সাত দিনের বইমেলা শুরু', 'a seven-day book fair began', [['book fair', 'bookfair'], ['seven', '7'], ['open*', 'began', 'begun', 'start*', 'inaugurat*']], 'what'),
      p('শিমুলগঞ্জ টাউন হল মাঠে', 'at Shimulganj Town Hall ground', [['town hall'], ['shimulganj']], 'where'),
      p('৩ ফেব্রুয়ারি', 'on 3 February', [['3 february', '3rd february', 'february 3', 'february 3rd', '3rd of february', 'yesterday']], 'when'),
      p('একজন প্রবীণ কবি উদ্বোধন করেন', 'a senior poet opened the fair', [['poet*'], ['open*', 'inaugurat*']], 'who'),
      p('পৌরসভার চেয়ারম্যান উপস্থিত ছিলেন', 'the Chairman of the municipality was present', [['chairman', 'chairperson'], ['present', 'attend*', 'there', 'also came']], 'who'),
      p('৫০টি বইয়ের স্টল', '50 book stalls', [['50', 'fifty'], ['stall*']], 'what'),
      p('ছোটদের বইয়ের জন্য আলাদা বিভাগ', "a separate section for children's books", [['children*', 'child', 'kids'], ['section*', 'corner*', 'area*', 'pavilion*', 'part']], 'what'),
      p('প্রতিদিন দুপুর ২টো থেকে রাত ৮টা পর্যন্ত খোলা', 'open every day from 2 p.m. to 8 p.m.', [['every day', 'daily', 'each day', 'everyday'], ['2', 'two', '2pm'], ['8', 'eight', '8pm']], 'when'),
      p('উদ্দেশ্য: তরুণদের মধ্যে পড়ার অভ্যাস গড়া', 'aim: to build the reading habit among young people', [['read*'], ['habit*', 'interest', 'love'], ['young*', 'youth*', 'student*']], 'why'),
    ],
    model: `Seven-Day Book Fair Begins at Shimulganj
By a Staff Correspondent

Shimulganj, 4 February: A seven-day book fair began at Shimulganj Town Hall ground on 3 February.

A senior poet opened the fair in the presence of a large number of people. The Chairman of the municipality was also present on the occasion.

There are 50 book stalls of different publishers at the fair, with a separate section for children's books. The fair will remain open every day from 2 p.m. to 8 p.m.

The organisers said that the aim of the fair was to build the habit of reading among young people.`,
    notes_bn: [
      'শিরোনামে মেলা, জায়গা আর কত দিন — ছোট করে সব আছে।',
      'উদ্বোধন হয়ে গেছে তাই opened; সময়সূচি এখনও চলবে তাই will remain।',
      'on the occasion — অনুষ্ঠানের খবরে কাজে লাগে এমন কথা।',
      'উদ্দেশ্যটা আয়োজকদের মুখে বলা হয়েছে, নিজের মত হিসেবে নয়।',
    ],
  },
  // ================================================================================================ 15: water shortage
  {
    id: 'W6-15', stage: 6, kind: 'official',
    title: { en: 'Drinking Water Shortage in a Ward', bn: 'ওয়ার্ডে পানীয় জলের অভাব' },
    topic: { en: 'Drinking water shortage', bn: 'পানীয় জলের অভাব' },
    minutes: 20, words: { min: 100, max: 160 },
    situation_bn: 'ধরে নাও তুমি মৌরিবাঁধ পুরসভার Clerk, তোমার নাম A. Roy। ৭ নম্বর ওয়ার্ডে পানীয় জলের অভাব দেখা দিয়েছে। খোঁজ নিয়ে পুরসভার Chairman-কে প্রতিবেদন দাও।',
    reporter: { to: 'The Chairman, Mouribandh Municipality', from: 'Clerk, Mouribandh Municipality', date: '12 April 2026' },
    points: [
      p('পানীয় জলের তীব্র অভাব', 'acute shortage of drinking water', [['water'], ['shortage*', 'scarcity', 'crisis', 'lack*']], 'what'),
      p('৭ নম্বর ওয়ার্ডে', 'in Ward No. 7', [['ward'], ['7', 'seven']], 'where'),
      p('১০ এপ্রিল এলাকা ঘুরে দেখা হয়', 'the area was visited on 10 April', [['10 april', '10th april', 'april 10', 'april 10th', '10th of april']], 'when'),
      p('গত দশ দিন ধরে এই সমস্যা', 'the problem has continued for the last ten days', [['ten', '10'], ['day*']], 'when'),
      p('গভীর নলকূপের পাম্প খারাপ', 'the pump of the deep tube well is out of order', [['pump*'], ['tube well', 'tubewell'], ['out of order', 'damag*', 'broken', 'not working', 'fail*', 'defective', 'bad', 'not functioning', 'stopped working', 'does not work', 'not work']], 'why'),
      p('প্রায় ৪০০টি পরিবার ক্ষতিগ্রস্ত', 'about 400 families are affected', [['400', 'four hundred'], ['famil*', 'household*']], 'who'),
      p('মহিলাদের পাশের ওয়ার্ড থেকে জল আনতে হয়', 'women have to fetch water from the next ward', [['women', 'woman', 'ladies'], ['fetch*', 'bring*', 'carry*', 'collect*', 'get*'], ['next ward', 'neighbouring ward', 'neighboring ward', 'nearby ward', 'adjacent ward', 'another ward']], 'who'),
      p('দিনে মাত্র একবার জলের গাড়ি আসে, যা যথেষ্ট নয়', 'a water tanker brings water only once a day, which is not enough', [['tanker*', 'water van*', 'water vehicle*', 'water cart*'], ['once'], ['not enough', 'not sufficient', 'insufficient', 'inadequate', 'not adequate', 'does not meet', 'not meet', 'too little', 'less than']], 'how'),
      p('অবিলম্বে পাম্প সারানোর প্রস্তাব', 'suggestion: repair the pump at once', [['repair*', 'mend*', 'replac*', 'fix*'], ['at once', 'immediat*', 'urgent*', 'soon*', 'without delay', 'quickly']]),
      p('ততদিন আরও জলের গাড়ি পাঠানোর প্রস্তাব', 'suggestion: send more water tankers till then', [['more', 'additional', 'extra'], ['tanker*', 'water van*', 'water vehicle*', 'water cart*'], ['till', 'until', 'meanwhile', 'meantime']]),
    ],
    model: `To
The Chairman, Mouribandh Municipality

Date: 12 April 2026

Subject: Report on the shortage of drinking water in Ward No. 7

Sir,
I visited Ward No. 7 on 10 April to enquire into the shortage of drinking water there.

The problem has continued for the last ten days because the pump of the deep tube well is out of order. About 400 families are affected. Women have to fetch water from the next ward. Water is supplied by a tanker only once a day, which is not enough.

I suggest that the pump be repaired at once and more water tankers be sent till then.

Yours faithfully,
A. Roy
Clerk, Mouribandh Municipality`,
    notes_bn: [
      'প্রথম বাক্যেই কোথায়, কবে আর কেন যাওয়া হয়েছিল তা আছে।',
      'যে সমস্যা এখনও চলছে তার জন্য has continued for ব্যবহার হয়েছে।',
      'কারণ, ক্ষতিগ্রস্ত মানুষ আর এখনকার ব্যবস্থা আলাদা আলাদা বাক্যে পরিষ্কার।',
      'দুটো প্রস্তাব: একটা স্থায়ী সমাধান, একটা সাময়িক।',
    ],
  },
  // ================================================================================================ 16: road safety rally
  {
    id: 'W6-16', stage: 6, kind: 'newspaper',
    title: { en: 'A Road Safety Rally by Students', bn: 'পথ নিরাপত্তা নিয়ে ছাত্রছাত্রীদের পদযাত্রা' },
    topic: { en: 'Road safety rally', bn: 'পথ নিরাপত্তা পদযাত্রা' },
    minutes: 15, words: { min: 100, max: 150 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। গন্ধরাজপুর হাই স্কুলের ছাত্রছাত্রীরা পথ নিরাপত্তা নিয়ে একটা সচেতনতা পদযাত্রা করেছে। ২৪ নভেম্বরের কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Gandharajpur', date: '24 November' },
    points: [
      p('পথ নিরাপত্তা নিয়ে সচেতনতা পদযাত্রা', 'an awareness rally on road safety was held', [['road safety', 'safe driving', 'traffic safety', 'traffic rule*'], ['rally', 'rallies', 'procession*', 'march*', 'walk*']], 'what'),
      p('গন্ধরাজপুর হাই স্কুলের ছাত্রছাত্রীরা', 'by students of Gandharajpur High School', [['student*', 'pupil*'], ['high school']], 'who'),
      p('২৩ নভেম্বর সকালে', 'on the morning of 23 November', [['23 november', '23rd november', 'november 23', 'november 23rd', '23rd of november', 'yesterday']], 'when'),
      p('প্রায় ৩০০ জন ছাত্রছাত্রী আর শিক্ষকরা যোগ দেন', 'about 300 students and their teachers took part', [['300', 'three hundred'], ['teacher*']], 'who'),
      p('স্কুল থেকে বাসস্ট্যান্ড পর্যন্ত', 'from the school to the bus stand', [['bus stand', 'busstand', 'bus stop', 'bus terminus']], 'where'),
      p('হাতে পোস্টার, মুখে স্লোগান', 'they carried posters and shouted slogans', [['poster*', 'placard*', 'banner*'], ['slogan*']], 'how'),
      p('হেলমেট আর সিট বেল্ট পরার আবেদন', 'they asked people to wear helmets and seat belts', [['helmet*', 'helmat*'], ['seat belt*', 'seatbelt*']], 'what'),
      p('গাড়ি চালানোর সময় মোবাইল ফোন ব্যবহার না করার আবেদন', 'and not to use mobile phones while driving', [['mobile*', 'phone*', 'cellphone*'], ['driving', 'drive*']], 'what'),
      p('থানার অফিসার-ইন-চার্জ পদযাত্রার সূচনা করেন', 'the Officer-in-Charge of the police station flagged off the rally', [['officer in charge', 'oc', 'o c', 'police officer', 'inspector in charge'], ['flag*', 'start*', 'began', 'open*', 'inaugurat*', 'launch*']], 'who'),
    ],
    model: `Students Hold Rally for Road Safety
By a Staff Correspondent

Gandharajpur, 24 November: Students of Gandharajpur High School held a road safety rally on the morning of 23 November.

The Officer-in-Charge of the local police station flagged off the rally. About 300 students and their teachers took part in it. They walked from the school to the bus stand.

On the way, the students carried posters and shouted slogans on road safety. They asked people to wear helmets and seat belts, and not to use mobile phones while driving. Many local people stopped to watch the rally and listened to the message.`,
    notes_bn: [
      'প্রথম বাক্যেই কারা, কী করল আর কবে — পরিষ্কার।',
      'flagged off মানে পতাকা নেড়ে যাত্রা শুরু করানো; পদযাত্রার খবরে খুব চলে।',
      'asked people to wear ... and not to use — না-বাচক অনুরোধে not to + verb।',
      'ছোট তিনটি অনুচ্ছেদ: অনুষ্ঠান, যাত্রাপথ, বার্তা।',
    ],
  },
];

module.exports = { TASKS };
