'use strict';

/**
 * Stage 5 of report writing practice: guided reports (W5-01..W5-08), newspaper and official.
 * `points[].keys`: every group must be found; any one alternative inside a group is enough; lowercase, whole
 * words/phrases; a trailing * matches a word start. All places, people and events are fictional and original.
 */

const w = (bn, en) => ({ bn, en });
const p = (bn, en, keys, type = null) => ({ bn, en, keys, w: type });

const REPORT_TASKS = [
  // ================================================================================================ 1: road accident
  {
    id: 'W5-01', stage: 5, kind: 'newspaper',
    title: { en: 'A Road Accident', bn: 'একটি পথ দুর্ঘটনা' },
    topic: { en: 'Road accident', bn: 'পথ দুর্ঘটনা' },
    minutes: 15, words: { min: 80, max: 115 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। রামপুর বাজারের কাছে একটা বাস গাছে ধাক্কা মেরেছে। নিচের বিন্দুগুলো থেকে ১৩ জুলাইয়ের কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Rampur', date: '13 July' },
    points: [
      p('রামপুর বাজারের কাছে একটা বাস গাছে ধাক্কা মারে', 'bus hit a tree near Rampur market', [['bus'], ['tree'], ['market', 'bazar', 'bazaar']], 'what'),
      p('১২ জুলাই সকাল প্রায় ৮টায়', '12 July, about 8 a.m.', [['12 july', '12th july', 'july 12', 'july 12th', '12th of july', 'yesterday'], ['8', 'eight', '8am']], 'when'),
      p('ভেজা রাস্তায় চালক নিয়ন্ত্রণ হারান', 'driver lost control on wet road', [['control*', 'skid*', 'slip*'], ['wet', 'rain*', 'slippery']], 'why'),
      p('পাঁচজন যাত্রী আহত', 'five passengers injured', [['five', '5'], ['injur*', 'hurt', 'wound*']], 'who'),
      p('স্থানীয় লোকেরা যাত্রীদের বের করে আনেন', 'local people pulled passengers out', [['local*', 'villagers', 'people nearby', 'nearby people', 'residents', 'shopkeepers'], ['pull*', 'rescu*', 'brought', 'bring', 'took', 'help*', 'saved', 'got them out']], 'how'),
      p('আহতদের রামপুর ব্লক হাসপাতালে নিয়ে যাওয়া হয়', 'injured taken to Rampur Block Hospital', [['hospital*']], 'where'),
      p('পুলিশ বাসটা আটক করে', 'police seized the bus', [['police*'], ['seiz*', 'sieze*', 'siez*', 'captur*', 'took away', 'taken away', 'detain*', 'held', 'impound*', 'custody']]),
      p('পুলিশ তদন্ত শুরু করেছে', 'police started an inquiry', [['inquir*', 'enquir*', 'investigat*', 'probe*']]),
    ],
    help: [
      w('যাত্রী', 'passenger'), w('আহত', 'injured'), w('ধাক্কা মারা', 'hit'), w('নিয়ন্ত্রণ হারানো', 'lose control'), w('ভেজা', 'wet'),
      w('স্থানীয় লোক', 'local people'), w('বের করে আনা', 'pull out'), w('আটক করা', 'seize'), w('তদন্ত', 'inquiry'),
    ],
    starters: [
      'Five passengers were injured when …', 'The accident took place …', 'The driver lost …', 'Local people …', 'The injured were …', 'The police …',
    ],
    questions_bn: [
      'কী ঘটেছিল?', 'কোথায় ঘটেছিল?', 'কবে আর কটার সময় ঘটেছিল?', 'কারা আহত হলেন?', 'দুর্ঘটনাটা কেন হল?', 'আহতদের কীভাবে সাহায্য করা হল?',
    ],
    outline_bn: [
      'ছোট শিরোনাম লেখো', '"By a Staff Correspondent" আর স্থান-তারিখ দাও', 'প্রথম বাক্যে বলো কী, কোথায়, কবে', 'দুর্ঘটনার কারণ লেখো', 'উদ্ধার ও চিকিৎসার কথা লেখো', 'পুলিশ কী করল তা দিয়ে শেষ করো',
    ],
    model: `Five Injured as Bus Hits Tree
By a Staff Correspondent

Rampur, 13 July: Five passengers were injured when a bus hit a tree near Rampur market at about 8 a.m. on 12 July.

The road was wet, and the driver lost control of the bus. Soon after the accident, local people ran to the spot and pulled the passengers out of the bus.

The injured passengers were taken to Rampur Block Hospital for treatment.

Later, the police reached the spot and seized the bus. They have started an inquiry into the accident.`,
    notes_bn: [
      'শিরোনাম ছোট, বর্তমান কালে, শেষে full stop নেই।',
      'প্রথম বাক্যেই কী, কারা, কোথায়, কবে — সব আছে।',
      'ঘটনার কথা simple past-এ, আর এখনও চলছে এমন কাজে have started।',
      'নিজের মত বা আবেগের কথা নেই, শুধু দেওয়া তথ্য।',
    ],
  },
  // ================================================================================================ 2: blood donation
  {
    id: 'W5-02', stage: 5, kind: 'newspaper',
    title: { en: 'A Blood Donation Camp', bn: 'রক্তদান শিবির' },
    topic: { en: 'Blood donation camp', bn: 'রক্তদান শিবির' },
    minutes: 15, words: { min: 80, max: 115 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। সোনাঝুরি হাই স্কুলে একটা রক্তদান শিবির হয়েছে। ৬ আগস্টের কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Sonajhuri', date: '6 August' },
    points: [
      p('রক্তদান শিবিরের আয়োজন', 'blood donation camp held', [['blood'], ['camp']], 'what'),
      p('সোনাঝুরি হাই স্কুলে', 'at Sonajhuri High School', [['school']], 'where'),
      p('৫ আগস্ট', 'on 5 August', [['5 august', '5th august', 'august 5', 'august 5th', '5th of august', 'yesterday']], 'when'),
      p('আয়োজক: নবীন সঙ্ঘ ক্লাব', 'organised by Nabin Sangha club', [['nabin', 'club']], 'who'),
      p('ব্লক মেডিক্যাল অফিসার উদ্বোধন করেন', 'Block Medical Officer opened the camp', [['medical officer', 'bmo', 'bmoh'], ['open*', 'inaugurat*', 'start*', 'began']], 'who'),
      p('৬০ জন রক্ত দেন, তাঁদের মধ্যে ১৫ জন মহিলা', '60 donors, including 15 women', [['60', 'sixty'], ['15', 'fifteen'], ['women', 'woman', 'female*', 'ladies', 'girls']], 'who'),
      p('জেলা হাসপাতালের ডাক্তাররা রক্ত সংগ্রহ করেন', 'doctors from the District Hospital collected blood', [['doctor*'], ['collect*', 'took', 'taken', 'draw*', 'drew', 'receiv*']], 'how'),
      p('হাসপাতালে রক্তের অভাব মেটানোই উদ্দেশ্য', 'aim: to meet shortage of blood in hospital', [['shortage*', 'shortfall', 'lack*', 'scarcity', 'crisis', 'need*']], 'why'),
      p('প্রত্যেক রক্তদাতাকে একটা শংসাপত্র আর ফল দেওয়া হয়', 'each donor given a certificate and fruit', [['certificate*'], ['fruit*']], 'what'),
      p('ক্লাব সম্পাদক বলেন, প্রতি বছর এমন শিবির হবে', 'club secretary said such camp would be held every year', [['every year', 'each year', 'yearly', 'annual*', 'every single year']], 'who'),
    ],
    help: [
      w('রক্তদান শিবির', 'blood donation camp'), w('আয়োজন করা', 'organise'), w('উদ্বোধন করা', 'inaugurate / open'), w('রক্তদাতা', 'donor'), w('মহিলা', 'women'),
      w('সংগ্রহ করা', 'collect'), w('শংসাপত্র', 'certificate'), w('অভাব', 'shortage'), w('উদ্দেশ্য', 'aim'), w('জেলা হাসপাতাল', 'District Hospital'),
    ],
    starters: [
      'A blood donation camp was held …', 'The camp was organised by …', 'The Block Medical Officer …', 'As many as … donors …', 'Doctors from …', 'The aim of the camp was …',
    ],
    questions_bn: [
      'কী অনুষ্ঠান হল?', 'কোথায় হল?', 'কবে হল?', 'কারা আয়োজন করল, কে উদ্বোধন করলেন?', 'কেন এই শিবির?', 'রক্ত কীভাবে, কারা সংগ্রহ করলেন?',
    ],
    outline_bn: [
      'শিরোনাম লেখো', 'by-line আর স্থান-তারিখ দাও', 'প্রথম বাক্যে শিবিরের কথা, জায়গা, তারিখ, আয়োজক', 'উদ্বোধন ও রক্তদাতার সংখ্যা লেখো', 'রক্ত সংগ্রহ ও উদ্দেশ্য দিয়ে শেষ করো',
    ],
    model: `Sixty Donate Blood at School Camp
By a Staff Correspondent

Sonajhuri, 6 August: A blood donation camp was organised by Nabin Sangha, a local club, at Sonajhuri High School on 5 August.

The Block Medical Officer opened the camp. As many as 60 donors, including 15 women, gave blood there.

Doctors from the District Hospital collected the blood. The aim of the camp was to reduce the shortage of blood in the hospital.

Each donor was given a certificate and fruit. The club secretary said that such a camp would be held every year.`,
    notes_bn: [
      'প্রথম বাক্যে কর্মবাচ্য (was organised) — প্রতিবেদনে খুব কাজে লাগে।',
      'সংখ্যা ঠিক ঠিক দেওয়া: 60 donors, including 15 women।',
      'বাক্যের শুরুতে 60 না লিখে As many as 60 donors লেখা হয়েছে।',
      'শেষে শিবিরের উদ্দেশ্য — পাঠক বোঝেন কেন খবরটা দরকারি।',
    ],
  },
  // ================================================================================================ 3: house theft
  {
    id: 'W5-03', stage: 5, kind: 'official',
    title: { en: 'Enquiry into a House Theft', bn: 'বাড়িতে চুরির তদন্ত' },
    topic: { en: 'House theft', bn: 'বাড়িতে চুরি' },
    minutes: 20, words: { min: 96, max: 138 },
    situation_bn: 'ধরে নাও তুমি নন্দপুর থানার Sub-Inspector, তোমার নাম R. Das। স্কুল-শিক্ষক Amal Ghosh-এর বাড়িতে চুরি হয়েছে। তদন্ত করে Officer-in-Charge-কে প্রতিবেদন দাও।',
    reporter: { to: 'The Officer-in-Charge, Nandapur Police Station', from: 'Sub-Inspector of Police, Nandapur Police Station', date: '18 July 2026' },
    points: [
      p('স্কুল-শিক্ষক অমল ঘোষের বাড়িতে চুরি', 'theft in house of Amal Ghosh, school teacher', [['theft', 'stole*', 'steal*', 'burgl*'], ['amal', 'ghosh', 'teacher*']], 'what'),
      p('স্টেশন পাড়া, নন্দপুর', 'at Station Para, Nandapur', [['station para', 'stationpara', 'nandapur']], 'where'),
      p('১৬ জুলাই রাতে', 'night of 16 July', [['16 july', '16th july', 'july 16', 'july 16th', '16th of july']], 'when'),
      p('পরিবার আত্মীয়ের বাড়ি গিয়েছিল', "family had gone to a relative's house", [['relative*', 'relation*', 'kin'], ['family', 'they', 'ghosh', 'owner', 'teacher', 'he', 'members']], 'why'),
      p('চোরেরা পিছনের দরজার তালা ভাঙে', 'thieves broke lock of back door', [['lock*'], ['broke', 'broken', 'break*', 'cut'], ['back', 'rear', 'backside', 'behind']], 'how'),
      p('সোনার গয়না আর ২০,০০০ টাকা চুরি', 'gold ornaments and Rs 20,000 stolen', [['gold*', 'ornament*', 'jewel*'], ['20 000', '20000', 'twenty thousand']], 'what'),
      p('১৭ জুলাই সকালে প্রতিবেশী ভাঙা তালা দেখেন', 'neighbour saw broken lock on morning of 17 July', [['neighbo*'], ['17 july', '17th july', 'july 17', 'july 17th', '17th of july', 'next morning', 'next day', 'following morning', 'following day']], 'who'),
      p('থানায় অভিযোগ লেখানো হয়েছে; তদন্ত চলছে', 'case registered; investigation going on', [['case', 'complaint', 'fir', 'diary'], ['investigat*', 'inquir*', 'enquir*', 'probe*']]),
      p('রাতে টহল বাড়ানোর প্রস্তাব', 'suggestion: increase night patrol', [['patrol*'], ['night*']]),
    ],
    help: [
      w('চুরি', 'theft'), w('তালা', 'lock'), w('পিছনের দরজা', 'back door'), w('গয়না', 'ornaments'), w('প্রতিবেশী', 'neighbour'), w('আত্মীয়', 'relative'),
      w('অভিযোগ / মামলা নথিভুক্ত করা', 'register a case'), w('তদন্ত', 'investigation'), w('টহল', 'patrol'), w('চলছে', 'is going on'),
    ],
    starters: [
      'As directed, I enquired into …', 'The theft took place …', 'At that time, the family …', 'The thieves broke …', 'On the morning of …', 'A case has been registered …', 'I suggest that …',
    ],
    questions_bn: [
      'কী ঘটেছে?', 'কার বাড়িতে, কোথায়?', 'কবে ঘটেছে?', 'কে প্রথম ব্যাপারটা দেখলেন?', 'বাড়ি ফাঁকা ছিল কেন?', 'চোরেরা কীভাবে ঢুকল আর কী নিল?',
    ],
    outline_bn: [
      'To, Date, Subject লেখো', '"Sir," দিয়ে শুরু করে ঘটনা, জায়গা আর তারিখ বলো', 'চুরি কীভাবে হল আর কী গেল লেখো', 'কে দেখলেন আর মামলার কথা লেখো', 'একটা প্রস্তাব দাও', '"Yours faithfully," নাম আর পদ দাও',
    ],
    model: `To
The Officer-in-Charge, Nandapur Police Station

Date: 18 July 2026

Subject: Report on a theft at Station Para, Nandapur

Sir,
I enquired into the theft in the house of Amal Ghosh, a school teacher, at Station Para, Nandapur.

The theft took place on the night of 16 July, when the family had gone to a relative's house. The thieves broke the lock of the back door and stole gold ornaments and Rs 20,000.

On the morning of 17 July, a neighbour saw the broken lock. A case has been registered, and the investigation is going on.

I suggest that night patrol be increased in the area.

Yours faithfully,
R. Das
Sub-Inspector of Police, Nandapur Police Station`,
    notes_bn: [
      'To, Date, Subject, Sir, Yours faithfully — দাপ্তরিক ধাঁচ পুরো আছে।',
      'আগের ঘটনার জন্য had gone (past perfect) ঠিকভাবে বসেছে।',
      'চোরের নাম বা সন্দেহ বানানো হয়নি — শুধু জানা তথ্য।',
      'শেষে একটা স্পষ্ট প্রস্তাব আছে।',
    ],
  },
  // ================================================================================================ 4: tree plantation
  {
    id: 'W5-04', stage: 5, kind: 'newspaper',
    title: { en: 'A Tree Plantation Programme', bn: 'বৃক্ষরোপণ অনুষ্ঠান' },
    topic: { en: 'Tree plantation', bn: 'গাছ লাগানো' },
    minutes: 20, words: { min: 96, max: 138 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। পলাশডাঙা গার্লস হাই স্কুলে বৃক্ষরোপণ অনুষ্ঠান হয়েছে। ১৬ জুলাইয়ের কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Palashdanga', date: '16 July' },
    points: [
      p('বৃক্ষরোপণ অনুষ্ঠান', 'tree plantation programme held', [['tree*', 'sapling*', 'plantation']], 'what'),
      p('পলাশডাঙা গার্লস হাই স্কুলে', "at Palashdanga Girls' High School", [['school']], 'where'),
      p('১৫ জুলাই, অরণ্য সপ্তাহ উপলক্ষে', '15 July, during Forest Week', [['15 july', '15th july', 'july 15', 'july 15th', '15th of july', 'yesterday'], ['forest week', 'aranya', 'van mahotsav', 'week']], 'when'),
      p('প্রধান শিক্ষিকা প্রথম চারা লাগান', 'Headmistress planted the first sapling', [['headmistress', 'head mistress', 'headmaster', 'head teacher', 'head of the school'], ['plant*', 'sow*']], 'who'),
      p('ছাত্রী ও শিক্ষিকারা যোগ দেন', 'students and teachers took part', [['student*', 'girls', 'pupils'], ['teacher*']], 'who'),
      p('২০০টি চারা লাগানো হয়', '200 saplings planted', [['200', 'two hundred'], ['sapling*', 'tree*', 'plant*']], 'what'),
      p('আম, নিম ও জাম গাছ', 'mango, neem and jamun trees', [['mango*'], ['neem', 'nim'], ['jamun', 'jam', 'blackberry', 'black plum']], 'what'),
      p('প্রতিটি শ্রেণি চারাগুলোর যত্ন নেবে', 'each class to take care of the saplings', [['class', 'classes'], ['care', 'look after', 'water*', 'protect*', 'nurs*']], 'how'),
      p('উদ্দেশ্য: সবুজ বাঁচানো আর পরিবেশ রক্ষা', 'aim: to protect the environment', [['environment*', 'nature', 'greenery', 'pollution', 'green']], 'why'),
      p('বন দপ্তরের রেঞ্জ অফিসার গাছের উপকারিতা নিয়ে বলেন', 'Forest Range Officer spoke on the value of trees', [['range officer', 'forest officer', 'ranger', 'officer*'], ['spoke', 'speak*', 'talk*', 'said', 'told', 'explain*', 'address*', 'speech', 'lectur*']], 'who'),
    ],
    help: [
      w('বৃক্ষরোপণ', 'tree plantation'), w('চারা', 'sapling'), w('অরণ্য সপ্তাহ', 'Forest Week'), w('প্রধান শিক্ষিকা', 'Headmistress'), w('যোগ দেওয়া', 'take part'), w('উপকারিতা', 'value'),
      w('লাগানো', 'plant'), w('যত্ন নেওয়া', 'take care of'), w('পরিবেশ', 'environment'), w('রক্ষা করা', 'protect'), w('শ্রেণি', 'class'),
    ],
    starters: [
      'A tree plantation programme was held …', 'The Headmistress planted …', 'Students and teachers …', 'As many as … saplings …', 'Each class will …', 'The aim of the programme was …',
    ],
    questions_bn: [
      'কী অনুষ্ঠান হল?', 'কোথায় হল?', 'কবে আর কী উপলক্ষে হল?', 'কারা যোগ দিলেন?', 'গাছ লাগানোর উদ্দেশ্য কী?', 'চারাগুলোর যত্ন কীভাবে নেওয়া হবে?',
    ],
    outline_bn: [
      'শিরোনাম লেখো', 'by-line আর স্থান-তারিখ দাও', 'প্রথম বাক্যে অনুষ্ঠান, জায়গা, তারিখ', 'কারা যোগ দিলেন আর কী কী গাছ লাগানো হল লেখো', 'যত্নের ব্যবস্থা ও উদ্দেশ্য দিয়ে শেষ করো',
    ],
    model: `Girls Plant 200 Saplings at School
By a Staff Correspondent

Palashdanga, 16 July: A tree plantation programme was held at Palashdanga Girls' High School on 15 July during Forest Week.

The Headmistress planted the first sapling. After that, the students and teachers took part in the programme. The Forest Range Officer also spoke to them on the value of trees.

As many as 200 saplings, including mango, neem and jamun, were planted.

It was decided that each class would take care of the saplings. The main aim of the whole programme was to protect the environment.`,
    notes_bn: [
      'প্রথম অনুচ্ছেদে কী, কোথায়, কবে — তিনটেই স্পষ্ট।',
      'After that দিয়ে ঘটনার ক্রম বোঝানো হয়েছে।',
      'অতীতে নেওয়া সিদ্ধান্তে would take care — will নয়।',
      'গাছের নাম কমা আর and দিয়ে সাজানো।',
    ],
  },
  // ================================================================================================ 5: flood relief
  {
    id: 'W5-05', stage: 5, kind: 'official',
    title: { en: 'Flood Relief Work', bn: 'বন্যাত্রাণের কাজ' },
    topic: { en: 'Flood relief', bn: 'বন্যাত্রাণ' },
    minutes: 25, words: { min: 120, max: 172 },
    situation_bn: 'ধরে নাও তুমি কমলপুর গ্রাম পঞ্চায়েতের Secretary, তোমার নাম S. Mondal। বন্যার পরে ত্রাণের কাজ নিয়ে Block Development Officer-কে প্রতিবেদন দাও।',
    reporter: { to: 'The Block Development Officer, Kamalpur Block', from: 'Secretary, Kamalpur Gram Panchayat', date: '24 August 2026' },
    points: [
      p('টানা বৃষ্টিতে নদীর জল গ্রামে ঢোকে', 'river water entered village after heavy rain', [['water', 'flood*'], ['rain*']], 'why'),
      p('২০ আগস্ট', 'on 20 August', [['20 august', '20th august', 'august 20', 'august 20th', '20th of august']], 'when'),
      p('তিনটি গ্রাম ক্ষতিগ্রস্ত', 'three villages affected', [['three', '3'], ['village*']], 'where'),
      p('প্রায় ১২০টি পরিবারকে প্রাথমিক স্কুলে সরানো হয়', 'about 120 families shifted to primary school', [['120', 'one hundred and twenty', 'hundred twenty', 'hundred and twenty'], ['famil*'], ['school']], 'who'),
      p('চাল, ডাল আর পানীয় জল বিলি', 'rice, pulses and drinking water distributed', [['rice'], ['pulse*', 'dal', 'daal', 'lentil*'], ['water']], 'what'),
      p('১০০টি ত্রিপল দেওয়া হয়', '100 tarpaulin sheets given', [['100', 'hundred'], ['tarpaulin*', 'tripal', 'tirpal', 'plastic sheet*', 'sheet*']], 'what'),
      p('স্বাস্থ্যকর্মীরা একটা চিকিৎসা শিবির চালান', 'health workers ran a medical camp', [['medical camp', 'health camp', 'medical', 'health worker*', 'doctor*']], 'who'),
      p('পঞ্চায়েতের স্বেচ্ছাসেবকরা সাহায্য করেন', 'Panchayat volunteers helped in relief work', [['volunteer*']], 'how'),
      p('জল নামছে, কিন্তু শিশুখাদ্য আর ব্লিচিং পাউডার দরকার', 'water going down; baby food and bleaching powder needed', [['baby food', 'food for baby', 'food for babies', 'food for children', 'child food', 'infant food', 'baby foods'], ['bleaching']]),
    ],
    help: [
      w('ভারী বৃষ্টি', 'heavy rain'), w('ক্ষতিগ্রস্ত', 'affected'), w('সরিয়ে নেওয়া', 'shift'), w('পরিবার', 'family / families'), w('ডাল', 'pulses'), w('বিলি করা', 'distribute'),
      w('ত্রিপল', 'tarpaulin sheet'), w('স্বাস্থ্যকর্মী', 'health worker'), w('স্বেচ্ছাসেবক', 'volunteer'), w('জল নামা', 'water goes down'), w('শিশুখাদ্য', 'baby food'),
    ],
    starters: [
      'I beg to report that …', 'Due to heavy rain, …', 'About 120 families were …', 'Rice, pulses and …', 'Health workers …', 'At present, the water …', 'I request you to …',
    ],
    questions_bn: [
      'কী ঘটেছিল?', 'কোন জায়গা ক্ষতিগ্রস্ত হল?', 'কবে ঘটল?', 'কারা ক্ষতিগ্রস্ত হলেন, কারা সাহায্য করলেন?', 'বন্যা কেন হল?', 'ত্রাণ কীভাবে দেওয়া হল?',
    ],
    outline_bn: [
      'To, Date, Subject লেখো', 'বন্যার কারণ, তারিখ আর ক্ষতিগ্রস্ত এলাকা বলো', 'পরিবারগুলোকে কোথায় সরানো হল লেখো', 'কী কী ত্রাণ দেওয়া হল লেখো', 'এখনকার অবস্থা আর প্রয়োজন জানাও', '"Yours faithfully," নাম আর পদ দাও',
    ],
    model: `To
The Block Development Officer, Kamalpur Block

Date: 24 August 2026

Subject: Report on flood relief work in Kamalpur Gram Panchayat

Sir,
I beg to report that river water entered the village area after heavy rain on 20 August. Three villages were badly affected.

About 120 families were shifted to the primary school. Rice, pulses and drinking water were distributed among them. They were also given 100 tarpaulin sheets.

Health workers ran a medical camp for the affected people. The Panchayat volunteers helped in the relief work.

At present, the water is going down. However, baby food and bleaching powder are needed urgently. I request you to kindly send these things as early as possible.

Yours faithfully,
S. Mondal
Secretary, Kamalpur Gram Panchayat`,
    notes_bn: [
      'Subject পড়েই অফিসার বিষয়টা বুঝে যান।',
      'ঘটনা, ত্রাণ আর প্রয়োজন — আলাদা আলাদা অনুচ্ছেদে।',
      'were shifted, were distributed — কর্মবাচ্যে দাপ্তরিক ভাষা।',
      'শেষে ভদ্রভাবে স্পষ্ট অনুরোধ: I request you to kindly send …',
    ],
  },
  // ================================================================================================ 6: boat rescue
  {
    id: 'W5-06', stage: 5, kind: 'newspaper',
    title: { en: 'A Rescue from a Capsized Boat', bn: 'ডুবে যাওয়া নৌকা থেকে উদ্ধার' },
    topic: { en: 'Boat rescue', bn: 'নৌকাডুবিতে উদ্ধার' },
    minutes: 25, words: { min: 120, max: 172 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। মধুগঞ্জ ঘাটের কাছে ঝড়ে একটা নৌকা উল্টে যায়, আর সবাই বেঁচে যান। ১০ জুনের কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Madhuganj', date: '10 June' },
    points: [
      p('মধুগঞ্জ ঘাটের কাছে নদীতে একটা নৌকা উল্টে যায়', 'boat capsized in river near Madhuganj ghat', [['boat*'], ['capsiz*', 'overturn*', 'sank', 'sink*', 'sunk', 'upset', 'turned over', 'drown*'], ['river', 'ghat']], 'what'),
      p('৯ জুন বিকেল প্রায় ৫টায়', '9 June, about 5 p.m.', [['9 june', '9th june', 'june 9', 'june 9th', '9th of june', 'yesterday'], ['5', 'five', '5pm']], 'when'),
      p('নৌকাটা মধুগঞ্জ ঘাট থেকে শিবতলা ঘাটে যাচ্ছিল', 'boat was going from Madhuganj ghat to Shibtala ghat', [['shibtala']], 'where'),
      p('হঠাৎ ঝড় ওঠে', 'sudden storm', [['storm*', 'strong wind*', 'high wind*']], 'why'),
      p('নৌকায় ১৪ জন যাত্রী ছিলেন', '14 passengers on board', [['14', 'fourteen'], ['passenger*', 'people', 'persons']], 'who'),
      p('মাঝি রহমত ও দুই জেলে জলে ঝাঁপ দেন', 'boatman Rahamat and two fishermen jumped into water', [['boatman', 'rahamat', 'majhi', 'boat man'], ['fisherm*'], ['jump*', 'dived', 'dive', 'got into', 'went into']], 'who'),
      p('দড়ি আর খালি ড্রাম দিয়ে উদ্ধার', 'used ropes and empty drums to rescue them', [['rope*'], ['drum*']], 'how'),
      p('সব যাত্রী নিরাপদে পাড়ে আসেন', 'all passengers brought safely to the bank', [['all', 'everyone', 'every one', 'everybody', '14', 'fourteen'], ['safe*', 'saved', 'rescu*', 'alive']]),
      p('দুজন শিশুকে স্বাস্থ্যকেন্দ্রে প্রাথমিক চিকিৎসা দেওয়া হয়', 'two children given first aid at health centre', [['two', '2'], ['child*', 'kid*'], ['first aid', 'treat*', 'health cent*', 'hospital*']], 'who'),
      p('গ্রামবাসীরা তিনজন উদ্ধারকারীর সাহসের প্রশংসা করেন', 'villagers praised courage of the three rescuers', [['villager*', 'local people', 'locals', 'people'], ['prais*', 'appreciat*', 'thank*', 'admir*', 'proud'], ['courage*', 'brave*', 'three', '3', 'rescuer*', 'them']]),
    ],
    help: [
      w('উল্টে যাওয়া', 'capsize'), w('ঝড়', 'storm'), w('যাত্রী', 'passenger'), w('মাঝি', 'boatman'), w('জেলে', 'fisherman'), w('ঝাঁপ দেওয়া', 'jump'),
      w('দড়ি', 'rope'), w('উদ্ধার করা', 'rescue'), w('পাড়', 'bank'), w('প্রাথমিক চিকিৎসা', 'first aid'), w('সাহস', 'courage'), w('প্রশংসা করা', 'praise'),
    ],
    starters: [
      'Fourteen passengers had a narrow escape when …', 'The boat capsized …', 'At once, boatman …', 'With the help of …', 'Two children …', 'The villagers praised …',
    ],
    questions_bn: [
      'কী ঘটেছিল?', 'কোথায় ঘটেছিল?', 'কবে আর কটার সময়?', 'কারা নৌকায় ছিলেন, কারা উদ্ধার করলেন?', 'নৌকাটা কেন উল্টে গেল?', 'যাত্রীদের কীভাবে বাঁচানো হল?',
    ],
    outline_bn: [
      'শিরোনাম লেখো', 'by-line আর স্থান-তারিখ দাও', 'প্রথম বাক্যে ঘটনা, জায়গা, সময়', 'ঝড় আর যাত্রীর কথা লেখো', 'উদ্ধার কীভাবে হল লেখো', 'চিকিৎসা আর প্রশংসা দিয়ে শেষ করো',
    ],
    model: `Fourteen Saved as Boat Capsizes
By a Staff Correspondent

Madhuganj, 10 June: Fourteen passengers had a narrow escape when their boat capsized in the river near Madhuganj ghat at about 5 p.m. on 9 June.

The boat was going from Madhuganj ghat to Shibtala ghat. Suddenly, a strong storm arose while it was crossing the river. There were 14 passengers on board when the boat turned over.

At once, boatman Rahamat and two fishermen jumped into the river. They used ropes and empty drums to rescue the passengers. In this way, all the passengers were brought safely to the bank.

Later, two children were given first aid at the health centre. The villagers praised the courage of the three rescuers.`,
    notes_bn: [
      'শিরোনামেই সবচেয়ে বড় খবর — সবাই বেঁচেছেন।',
      'was crossing দিয়ে ঝড় ওঠার সময় কী চলছিল তা বোঝানো হয়েছে।',
      'উদ্ধারের ঘটনা পরপর সাজানো: ঝাঁপ, দড়ি-ড্রাম, পাড়ে আনা।',
      'ভয় দেখানো বর্ণনা নেই; ভাষা শান্ত ও তথ্যভরা।',
    ],
  },
  // ================================================================================================ 7: cybercrime camp
  {
    id: 'W5-07', stage: 5, kind: 'official',
    title: { en: 'A Cybercrime Awareness Camp', bn: 'সাইবার অপরাধ সচেতনতা শিবির' },
    topic: { en: 'Cybercrime awareness', bn: 'সাইবার অপরাধ নিয়ে সচেতনতা' },
    minutes: 30, words: { min: 144, max: 207 },
    situation_bn: 'ধরে নাও তুমি হরিপুর থানার Officer-in-Charge, তোমার নাম P. Sen। থানার উদ্যোগে একটা সাইবার অপরাধ সচেতনতা শিবির হয়েছে। Superintendent of Police-কে প্রতিবেদন দাও।',
    reporter: { to: 'The Superintendent of Police, Purba Bardhaman', from: 'Officer-in-Charge, Haripur Police Station', date: '23 September 2026' },
    points: [
      p('সাইবার অপরাধ সচেতনতা শিবির', 'cybercrime awareness camp held', [['cyber*'], ['camp', 'programme', 'program']], 'what'),
      p('হরিপুর কমিউনিটি হলে', 'at Haripur Community Hall', [['community hall', 'hall']], 'where'),
      p('২১ সেপ্টেম্বর, সকাল ১১টা থেকে দুপুর ২টো', '21 September, 11 a.m. to 2 p.m.', [['21 september', '21st september', 'september 21', 'september 21st', '21st of september', '21 sept*', '21st sept*'], ['11', 'eleven', '11am']], 'when'),
      p('প্রায় ১৫০ জন যোগ দেন: ছাত্রছাত্রী, দোকানদার, প্রবীণ মানুষ', 'about 150 people attended: students, shopkeepers, senior citizens', [['150', 'one hundred and fifty', 'hundred fifty', 'hundred and fifty'], ['student*'], ['shopkeeper*', 'shop keeper*', 'trader*', 'senior*', 'old people', 'elderly', 'old persons']], 'who'),
      p('সাইবার থানার দুই অফিসার বক্তব্য রাখেন', 'two officers of Cyber Police Station spoke', [['two', '2'], ['officer*'], ['spoke', 'speak*', 'talk*', 'address*', 'explain*', 'told', 'said', 'lectur*', 'speech*']], 'who'),
      p('ভুয়ো ফোন, OTP চাওয়া আর অচেনা লিঙ্ক নিয়ে সতর্ক করেন', 'warned against fake calls, sharing OTP and unknown links', [['fake call*', 'false call*', 'fraud call*', 'fake phone*', 'fake calls', 'phone call*'], ['otp', 'one time password'], ['link*']], 'what'),
      p('ভিডিও দেখিয়ে প্রতারণার কৌশল বোঝানো হয়', 'videos shown to explain tricks of fraudsters', [['video*', 'film*'], ['trick*', 'fraud*', 'cheat*', 'method*', 'how']], 'how'),
      p('প্রতারিত হলে সঙ্গে সঙ্গে ১৯৩০ নম্বরে ফোন করতে বলা হয়', 'asked to call 1930 at once if cheated', [['1930'], ['call*', 'phone*', 'dial*', 'ring', 'contact*', 'inform*', 'report*']]),
      p('বাংলায় লেখা প্রচারপত্র বিলি', 'leaflets in Bengali distributed', [['leaflet*', 'pamphlet*', 'handbill*', 'hand bill*', 'paper*'], ['distribut*', 'given', 'gave', 'give*', 'handed']], 'what'),
      p('মানুষ উপকৃত; প্রতি তিন মাসে এমন শিবিরের প্রস্তাব', 'people benefited; suggest such camp every three months', [['three months', '3 months', 'quarterly', 'quarter', 'third month']]),
    ],
    help: [
      w('সচেতনতা', 'awareness'), w('যোগ দেওয়া', 'attend'), w('প্রবীণ নাগরিক', 'senior citizens'), w('সতর্ক করা', 'warn'), w('ভুয়ো ফোন', 'fake call'), w('অচেনা', 'unknown'),
      w('প্রতারক', 'fraudster'), w('কৌশল', 'trick'), w('প্রতারিত হওয়া', 'be cheated'), w('প্রচারপত্র', 'leaflet'), w('উপকৃত হওয়া', 'benefit'), w('প্রস্তাব দেওয়া', 'suggest'),
    ],
    starters: [
      'I beg to report that …', 'The camp was held …', 'About 150 people, including …', 'Two officers of …', 'They warned the people against …', 'Videos were shown …', 'I suggest that …',
    ],
    questions_bn: [
      'কী অনুষ্ঠান হল?', 'কোথায় হল?', 'কবে, কটা থেকে কটা পর্যন্ত?', 'কারা এলেন, কারা বক্তব্য রাখলেন?', 'এই শিবিরের দরকার কেন — কোন কোন বিপদ নিয়ে সতর্ক করা হল?', 'মানুষকে কীভাবে বোঝানো হল?',
    ],
    outline_bn: [
      'To, Date, Subject লেখো', 'শিবিরের নাম, জায়গা, তারিখ ও সময় লেখো', 'কারা যোগ দিলেন আর কারা বললেন', 'কী কী বিষয়ে সতর্ক করা হল', 'ভিডিও, ১৯৩০ নম্বর আর প্রচারপত্রের কথা', 'ফল ও প্রস্তাব লিখে সই করো',
    ],
    model: `To
The Superintendent of Police, Purba Bardhaman

Date: 23 September 2026

Subject: Report on a cybercrime awareness camp at Haripur

Sir,
I beg to report that a cybercrime awareness camp was held at Haripur Community Hall on 21 September. The programme began at 11 a.m. and continued till 2 p.m.

About 150 people, including students, shopkeepers and senior citizens, attended the camp. Two officers of the Cyber Police Station spoke on the occasion. They warned the people against fake calls, sharing the OTP and clicking on unknown links.

Videos were also shown to explain how fraudsters play their tricks on innocent people. After that, the people were asked to call 1930 at once if they were cheated. Leaflets in Bengali were also distributed among them.

The people who attended benefited greatly from the camp. I therefore suggest that such a camp be held every three months.

Yours faithfully,
P. Sen
Officer-in-Charge, Haripur Police Station`,
    notes_bn: [
      'তারিখ, সময় আর উপস্থিতির সংখ্যা নির্দিষ্ট করে দেওয়া।',
      'warned … against + noun / -ing — গঠনটা একই রকম রাখা হয়েছে।',
      'asked to call 1930 — অন্যের বলা কথা পরোক্ষভাবে লেখা।',
      'ফল আর প্রস্তাব দিয়ে প্রতিবেদন শেষ হয়েছে।',
    ],
  },
  // ================================================================================================ 8: river pollution
  {
    id: 'W5-08', stage: 5, kind: 'newspaper',
    title: { en: 'River Pollution near a Market', bn: 'বাজারের কাছে নদীদূষণ' },
    topic: { en: 'River pollution', bn: 'নদীদূষণ' },
    minutes: 35, words: { min: 160, max: 220 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। চাঁদপুর বাজারের পাশের রূপাই নদী আবর্জনায় দূষিত হচ্ছে। ঘুরে দেখে ৪ ডিসেম্বরের কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Chandpur', date: '4 December' },
    points: [
      p('চাঁদপুর বাজারের কাছে রূপাই নদী মারাত্মক দূষিত', 'river Rupai near Chandpur market badly polluted', [['rupai', 'river'], ['pollut*', 'dirty', 'contaminat*', 'filthy', 'unclean']], 'what'),
      p('ব্যবসায়ীরা পচা সবজি আর মাছের বর্জ্য নদীতে ফেলেন', 'traders throw rotten vegetables and fish waste into river', [['trader*', 'shopkeeper*', 'shop keeper*', 'seller*', 'vendor*', 'businessm*', 'shop owner*'], ['vegetable*'], ['fish*']], 'who'),
      p('প্লাস্টিক আর বাজারের নর্দমার জলও মেশে', 'plastic and drain water from market also flow into river', [['plastic*', 'polythene*'], ['drain*', 'sewage', 'dirty water', 'waste water']], 'what'),
      p('প্রায় দু বছর ধরে চলছে', 'going on for about two years', [['two years', '2 years']], 'when'),
      p('জল কালো, দুর্গন্ধ ছড়াচ্ছে', 'water has turned black; bad smell', [['black*'], ['smell*', 'odour*', 'odor*', 'stink*', 'stench']], 'how'),
      p('মানুষ আর নদীতে স্নান বা কাপড় কাচতে পারেন না', 'people cannot bathe or wash clothes there', [['bath*'], ['wash*', 'clothes', 'cloth']]),
      p('জেলেরা আগের মতো মাছ পাচ্ছেন না', 'fishermen getting fewer fish', [['fisherm*'], ['fish', 'fewer', 'less', 'catch*']], 'who'),
      p('বাজারে কোনো ডাস্টবিন নেই — এটাই বড় কারণ', 'no dustbin in market, main cause', [['dustbin*', 'dust bin*', 'waste bin*', 'bins', 'bin', 'vat', 'vats']], 'why'),
      p('বাসিন্দারা পঞ্চায়েতে লিখিত অভিযোগ করেছেন', 'residents made written complaint to Panchayat', [['resident*', 'people', 'villager*', 'locals'], ['complain*', 'letter', 'petition', 'application', 'appeal*', 'informed'], ['panchayat']], 'who'),
      p('দাবি: ডাস্টবিন বসানো, নিয়মিত সাফাই আর বর্জ্য ফেলা বন্ধ', 'demand: dustbins, regular cleaning, stop dumping', [['demand*', 'want*', 'request*', 'urge*', 'ask*'], ['clean*'], ['stop*', 'ban*', 'prevent*', 'not throw*', 'no dumping']]),
    ],
    help: [
      w('দূষিত', 'polluted'), w('ব্যবসায়ী', 'trader'), w('পচা', 'rotten'), w('বর্জ্য', 'waste'), w('ফেলা', 'throw / dump'), w('নর্দমা', 'drain'),
      w('দুর্গন্ধ', 'bad smell'), w('স্নান করা', 'bathe'), w('অভিযোগ', 'complaint'), w('বাসিন্দা', 'resident'), w('দাবি করা', 'demand'), w('নিয়মিত সাফাই', 'regular cleaning'),
    ],
    starters: [
      'The river Rupai near … is …', 'Traders of the market …', 'This has been going on …', 'As a result, …', 'The main cause of the problem is …', 'The residents have …', 'They demand that …',
    ],
    questions_bn: [
      'সমস্যাটা কী?', 'কোন নদী, কোথায়?', 'কতদিন ধরে চলছে?', 'কারা দূষণ করছেন, কাদের অসুবিধা হচ্ছে?', 'দূষণ কেন হচ্ছে?', 'নদী আর মানুষের উপর কীভাবে প্রভাব পড়ছে, আর প্রতিকার কী?',
    ],
    outline_bn: [
      'শিরোনাম লেখো', 'by-line আর স্থান-তারিখ দাও', 'প্রথম বাক্যে কোন নদী, কোথায়, কী সমস্যা', 'কী কী ফেলা হচ্ছে আর কতদিন ধরে', 'মানুষ ও জেলেদের অসুবিধা লেখো', 'কারণ, অভিযোগ আর দাবি দিয়ে শেষ করো',
    ],
    model: `Market Waste Chokes River Rupai
By a Staff Correspondent

Chandpur, 4 December: The river Rupai near Chandpur market has become badly polluted, causing great trouble to the people living in the area.

A visit to the spot shows that traders of the market throw rotten vegetables and fish waste into the river every day. Plastic and drain water from the market also flow into it. This practice has been going on for about two years.

As a result, the water has turned black and gives out a bad smell. People can no longer bathe or wash clothes there. The fishermen are also getting fewer fish than before.

The main cause of the problem is that there is no dustbin in the market.

The residents have made a written complaint to the Panchayat. They demand that dustbins be placed in the market and that the area be cleaned regularly. They also want the dumping of waste into the river to be stopped.`,
    notes_bn: [
      'চলমান সমস্যার জন্য present perfect আর present tense ব্যবহার করা হয়েছে।',
      'সমস্যা, ফল, কারণ, দাবি — এই ক্রমে অনুচ্ছেদ।',
      'As a result আর The main cause দিয়ে কারণ-ফল পরিষ্কার।',
      'কাউকে গালমন্দ না করে তথ্য আর দাবি লেখা হয়েছে।',
    ],
  },
];

module.exports = { REPORT_TASKS };
