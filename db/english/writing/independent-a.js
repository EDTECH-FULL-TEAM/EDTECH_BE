'use strict';

/**
 * Stage 6: independent reports W6-01..W6-08. Same shape as reports.js, without the guided help. All places,
 * people and events are fictional and original.
 */

const p = (bn, en, keys, type = null) => ({ bn, en, keys, w: type });

// The same date written the usual ways.
const day = (d, th, month) => [`${d} ${month}`, `${d}${th} ${month}`, `${month} ${d}`, `${month} ${d}${th}`, `${d}${th} of ${month}`];

const TASKS = [
  // ================================================================================================ 1: flood
  {
    id: 'W6-01', stage: 6, kind: 'newspaper',
    title: { en: 'A Flood in a Village', bn: 'গ্রামে বন্যা' },
    topic: { en: 'Flood in a village', bn: 'গ্রামে বন্যা' },
    minutes: 18, words: { min: 100, max: 150 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। কদমহাটি গ্রামে বন্যা হয়েছে। নিচের বিন্দুগুলো থেকে ২২ আগস্টের কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Kadamhati', date: '22 August' },
    points: [
      p('কদমহাটি গ্রামে বন্যা', 'flood in Kadamhati village', [['flood*', 'inundat*', 'under water', 'underwater', 'submerg*'], ['kadamhati', 'village*']], 'what'),
      p('২০ আগস্ট রাতে', 'night of 20 August', [day(20, 'th', 'august')], 'when'),
      p('তিন দিন ভারী বৃষ্টির পরে শালিক নদীর বাঁধ ভেঙে যায়', 'embankment of river Shalik broke after three days of heavy rain', [['embankment*', 'dam', 'bank', 'banks', 'bund'], ['rain*', 'downpour']], 'why'),
      p('প্রায় ২০০টা বাড়ি জলের তলায়', 'about 200 houses under water', [['200', 'two hundred'], ['house*', 'home*', 'huts']], 'what'),
      p('প্রায় ৮০০ মানুষ ঘরছাড়া', 'about 800 people homeless', [['800', 'eight hundred'], ['homeless', 'shelter*', 'left their', 'displaced', 'lost their']], 'who'),
      p('তাঁরা গ্রামের প্রাথমিক স্কুলে আশ্রয় নিয়েছেন', 'they took shelter in the primary school', [['primary school', 'school*'], ['shelter*', 'refuge', 'staying', 'living', 'stayed', 'moved']], 'where'),
      p('ধানখেতের খুব ক্ষতি হয়েছে', 'paddy fields badly damaged', [['paddy', 'rice', 'crop*'], ['damag*', 'destroy*', 'ruin*', 'lost', 'harm*', 'spoil*', 'spoilt', 'affected', 'loss']], 'what'),
      p('ব্লক প্রশাসন শুকনো খাবার আর পানীয় জল পাঠিয়েছে', 'block administration sent dry food and drinking water', [['food'], ['water'], ['block', 'administration', 'bdo', 'authorit*']], 'who'),
      p('একটা মেডিক্যাল দল এসেছে', 'a medical team has arrived', [['medical', 'doctor*', 'health'], ['team', 'teams', 'camp', 'group', 'doctors']]),
    ],
    model: `Flood Leaves Hundreds Homeless in Kadamhati
By a Staff Correspondent

Kadamhati, 22 August: A severe flood hit Kadamhati village on the night of 20 August.

The embankment of the river Shalik broke after three days of heavy rain. Water quickly entered the village, and about 200 houses went under water.

About 800 people have become homeless. They have taken shelter in the village primary school. The paddy fields have also been badly damaged, and the farmers are worried about their crop.

The block administration has sent dry food and drinking water to the affected people. A medical team has also reached the village to look after the sick.`,
    notes_bn: [
      'শিরোনাম থেকেই বোঝা যায় কী ঘটেছে আর কোথায়।',
      'প্রথম অনুচ্ছেদে ঘটনা, জায়গা আর সময় আছে।',
      'আগে কারণ, তারপর ক্ষতি, শেষে ত্রাণ — সাজানোটা পরিষ্কার।',
      'এখনও চলছে এমন অবস্থার জন্য present perfect (have become, has sent) বসেছে।',
    ],
  },
  // ================================================================================================ 2: market fire
  {
    id: 'W6-02', stage: 6, kind: 'newspaper',
    title: { en: 'A Fire at a Market', bn: 'বাজারে আগুন' },
    topic: { en: 'Fire at a market', bn: 'বাজারে আগুন' },
    minutes: 18, words: { min: 100, max: 150 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। বকুলতলা বাজারে আগুন লেগেছিল। ১৬ মার্চের কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Bakultala', date: '16 March' },
    points: [
      p('বকুলতলা বাজারে আগুন', 'fire at Bakultala market', [['fire', 'blaze'], ['market', 'bazar', 'bazaar']], 'what'),
      p('১৫ মার্চ ভোর প্রায় ৩টেয়', '15 March, about 3 a.m.', [day(15, 'th', 'march').concat('yesterday'), ['3', 'three', '3am']], 'when'),
      p('একটা কাপড়ের দোকান থেকে আগুন শুরু হয়', 'fire started in a cloth shop', [['cloth', 'clothes', 'clothing', 'garment*', 'textile*'], ['shop', 'store']], 'where'),
      p('বারোটা দোকান পুড়ে যায়', 'twelve shops burnt', [['twelve', '12'], ['burn*', 'gutted', 'destroy*', 'damag*', 'ashes']], 'what'),
      p('দমকলের দুটো ইঞ্জিন দু ঘণ্টায় আগুন নেভায়', 'two fire engines put out the fire in two hours', [['two', '2'], ['engine*', 'tender*', 'fire brigade', 'firemen', 'fire fighters', 'firefighters'], ['hour*']], 'who'),
      p('কেউ আহত হননি', 'no one was injured', [['no one', 'nobody', 'none', 'no person', 'no injur*', 'no casualt*', 'no body', 'not injured', 'without any injur*']], 'who'),
      p('ক্ষতি প্রায় ১৫ লক্ষ টাকা', 'loss of about Rs 15 lakh', [['15 lakh', '15 lakhs', 'fifteen lakh', 'fifteen lakhs', '15 00 000', '1500000']], 'what'),
      p('বৈদ্যুতিক শর্ট সার্কিটই কারণ বলে সন্দেহ', 'short circuit suspected', [['short circuit*', 'shortcircuit*', 'electric*']], 'why'),
      p('পুলিশ ও দমকল তদন্ত করছে', 'police and fire department investigating', [['police'], ['investigat*', 'inquir*', 'enquir*', 'probe*', 'looking into']]),
    ],
    model: `Twelve Shops Gutted in Market Fire
By a Staff Correspondent

Bakultala, 16 March: A big fire broke out at Bakultala market at about 3 a.m. on 15 March. Twelve shops were burnt in the fire.

The fire started in a cloth shop and soon spread to the shops nearby. Local people informed the fire brigade. Two fire engines reached the spot and put out the fire in two hours.

No one was injured. However, the shop owners have suffered a loss of about Rs 15 lakh.

A short circuit is suspected to be the cause of the fire. The police and the fire department are investigating the matter.`,
    notes_bn: [
      'আগুন লাগা বোঝাতে broke out — খুব কাজের শব্দ।',
      'কারণ নিশ্চিত নয়, তাই is suspected লেখা হয়েছে।',
      'সংখ্যা আর সময় সব ঠিক ঠিক দেওয়া।',
      'নিজের মত নেই, শুধু তথ্য।',
    ],
  },
  // ================================================================================================ 3: river rescue
  {
    id: 'W6-03', stage: 6, kind: 'newspaper',
    title: { en: 'A Boy Rescued from a River', bn: 'নদী থেকে বালক উদ্ধার' },
    topic: { en: 'Rescue of a boy by local youths', bn: 'স্থানীয় যুবকদের হাতে বালক উদ্ধার' },
    minutes: 17, words: { min: 100, max: 150 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। তিলাবনিতে কয়েকজন যুবক একটা ছেলেকে নদী থেকে বাঁচিয়েছে। ৬ সেপ্টেম্বরের কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Tilabani', date: '6 September' },
    points: [
      p('স্থানীয় যুবকেরা একটা ছেলেকে নদী থেকে উদ্ধার করে', 'local youths rescued a boy from the river', [['boy', 'child'], ['rescu*', 'saved', 'pulled', 'brought out'], ['youth*', 'young men', 'young man', 'youngsters', 'young people']], 'what'),
      p('তিলাবনি ফেরিঘাটের কাছে', 'near Tilabani ferry ghat', [['ghat', 'ferry', 'tilabani']], 'where'),
      p('৫ সেপ্টেম্বর দুপুরে', 'at noon on 5 September', [day(5, 'th', 'september').concat('yesterday'), ['noon', 'midday', 'mid day', 'afternoon', '12 p m', '12 noon']], 'when'),
      p('ছেলেটার নাম রাহুল, বয়স দশ', 'the boy, Rahul, aged ten', [['rahul'], ['ten', '10']], 'who'),
      p('স্নান করতে গিয়ে পা পিছলে পড়ে যায়', 'slipped while bathing', [['slip*', 'fell', 'fall*', 'lost his footing', 'lost footing'], ['bath*', 'swim*']], 'why'),
      p('প্রবল স্রোত তাকে ভাসিয়ে নিয়ে যাচ্ছিল', 'strong current was carrying him away', [['current', 'stream', 'flow', 'flowing', 'tide']], 'how'),
      p('তিনজন যুবক নদীতে ঝাঁপ দেয়', 'three youths jumped into the river', [['three', '3'], ['jump*', 'div*', 'dove', 'leap*', 'plung*']], 'how'),
      p('ছেলেটাকে স্বাস্থ্যকেন্দ্রে নিয়ে যাওয়া হয়; সে এখন ভালো আছে', 'taken to health centre; now out of danger', [['health centre', 'health center', 'hospital*', 'clinic*'], ['safe', 'well', 'out of danger', 'fine', 'stable', 'recover*', 'all right', 'alright', 'better', 'good condition']]),
      p('গ্রামবাসীরা যুবকদের প্রশংসা করেন', 'villagers praised the youths', [['prais*', 'appreciat*', 'thank*', 'applaud*', 'commend*', 'admir*', 'hail*', 'spoke highly', 'spoke well', 'speaking highly']]),
    ],
    model: `Local Youths Save Drowning Boy
By a Staff Correspondent

Tilabani, 6 September: Three local youths rescued a ten-year-old boy from the river near Tilabani ferry ghat at noon on 5 September.

The boy, Rahul, was bathing in the river when he slipped into deep water. The strong current began to carry him away. His friends shouted for help.

Hearing their cries, the three youths jumped into the river. After some effort, they brought the boy to the bank.

Rahul was taken to the local health centre. He is now out of danger. The villagers praised the young men for their courage.`,
    notes_bn: [
      'শিরোনামে বর্তমান কাল (Save) — খবরের শিরোনামের রীতি।',
      'was bathing ... when he slipped: চলতে থাকা কাজের মধ্যে হঠাৎ ঘটনা।',
      'Hearing their cries দিয়ে দুটো কাজ এক বাক্যে জোড়া হয়েছে।',
      'শেষে ছেলেটার অবস্থা জানানো হয়েছে — পাঠক সেটাই জানতে চান।',
    ],
  },
  // ================================================================================================ 4: cyber fraud
  {
    id: 'W6-04', stage: 6, kind: 'official',
    title: { en: 'A Case of Cyber Fraud', bn: 'সাইবার প্রতারণার ঘটনা' },
    topic: { en: 'Fraud through a phone call', bn: 'ফোন করে প্রতারণা' },
    minutes: 20, words: { min: 110, max: 170 },
    situation_bn: 'ধরে নাও তুমি শিমুলকুঞ্জ থানার Sub-Inspector, তোমার নাম S. Mondal। এক পেনশনভোগী ফোনে প্রতারিত হয়ে টাকা হারিয়েছেন। তদন্ত করে Officer-in-Charge-কে প্রতিবেদন দাও।',
    reporter: { to: 'The Officer-in-Charge, Shimulkunja Police Station', from: 'Sub-Inspector of Police, Shimulkunja Police Station', date: '12 November 2026' },
    points: [
      p('পেনশনভোগী বিমল সেন ফোনে প্রতারিত হয়ে টাকা হারান', 'pensioner Bimal Sen cheated of money by phone', [['bimal', 'sen', 'pensioner*', 'retired'], ['fraud*', 'cheat*', 'deceiv*', 'duped', 'lost', 'withdrawn', 'taken']], 'what'),
      p('তিনি নতুন পাড়া, শিমুলকুঞ্জে থাকেন', 'resident of Natun Para, Shimulkunja', [['natun para', 'natunpara', 'new para', 'shimulkunja']], 'where'),
      p('১০ নভেম্বর সকালে ফোন আসে', 'call received on morning of 10 November', [day(10, 'th', 'november')], 'when'),
      p('ফোনকারী নিজেকে ব্যাঙ্ক অফিসার বলে পরিচয় দেয়', 'caller claimed to be a bank officer', [['bank'], ['officer', 'official', 'employee', 'staff', 'manager']], 'who'),
      p('বলে, অ্যাকাউন্ট বন্ধ হয়ে যাবে', 'said the account would be closed', [['account*'], ['clos*', 'block*', 'stop*', 'freez*', 'frozen', 'suspend*']], 'how'),
      p('ভয় পেয়ে তিনি OTP বলে দেন', 'in fear he told the OTP', [['otp', 'one time password']], 'how'),
      p('৪৮,০০০ টাকা তুলে নেওয়া হয়', 'Rs 48,000 withdrawn', [['48 000', '48000', 'forty eight thousand']], 'what'),
      p('১৯৩০ হেল্পলাইনে অভিযোগ জানানো হয় ও থানায় মামলা নথিভুক্ত হয়', 'complaint made on helpline 1930; case registered', [['1930', 'helpline*', 'help line'], ['case', 'fir', 'diary', 'registered']]),
      p('ব্যাঙ্ককে প্রাপকের অ্যাকাউন্ট আটকাতে অনুরোধ করা হয়েছে', 'bank asked to freeze the receiving account', [['freez*', 'frozen', 'block*', 'hold', 'stop*', 'seal*'], ['bank'], ['account']]),
      p('পেনশনভোগীদের জন্য সচেতনতা শিবিরের প্রস্তাব', 'suggestion: awareness camp for pensioners', [['aware*', 'campaign*'], ['camp', 'camps', 'campaign*', 'programme*', 'program*', 'meeting*', 'drive']]),
    ],
    model: `To
The Officer-in-Charge, Shimulkunja Police Station

Date: 12 November 2026

Subject: Report on a phone fraud at Natun Para, Shimulkunja

Sir,
I enquired into the complaint of Bimal Sen, a pensioner of Natun Para, Shimulkunja, who lost money through a phone call.

On the morning of 10 November, an unknown caller claimed to be a bank officer and told him that his account would be closed. In fear, Sri Sen told the caller the OTP sent to his mobile. Soon after, Rs 48,000 was withdrawn from his account.

A complaint has been made on the helpline 1930, and a case has been registered. The bank has been asked to freeze the account that received the money. The investigation is going on.

I suggest that an awareness camp be held for pensioners, so that they never share an OTP with anyone.

Yours faithfully,
S. Mondal
Sub-Inspector of Police, Shimulkunja Police Station`,
    notes_bn: [
      'Subject এক লাইনে পুরো বিষয়টা জানায়।',
      'ঘটনা সময়ের ক্রমে লেখা: ফোন, ভয়, OTP, টাকা তোলা।',
      'পুলিশ কী ব্যবস্থা নিয়েছে তা কর্মবাচ্যে পরিষ্কার বলা হয়েছে।',
      'I suggest that ... be held — প্রস্তাব দেওয়ার শুদ্ধ গঠন।',
    ],
  },
  // ================================================================================================ 5: school sports
  {
    id: 'W6-05', stage: 6, kind: 'newspaper',
    title: { en: 'Annual School Sports', bn: 'স্কুলের বার্ষিক ক্রীড়া' },
    topic: { en: 'Annual sports of a school', bn: 'স্কুলের বার্ষিক ক্রীড়া প্রতিযোগিতা' },
    minutes: 15, words: { min: 100, max: 150 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। পিয়ালডাঙা বিদ্যামন্দিরের বার্ষিক ক্রীড়া প্রতিযোগিতা হয়েছে। ১৯ জানুয়ারির কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Pialdanga', date: '19 January' },
    points: [
      p('বার্ষিক ক্রীড়া প্রতিযোগিতা অনুষ্ঠিত', 'annual sports held', [['annual', 'yearly'], ['sports', 'athletic*']], 'what'),
      p('পিয়ালডাঙা বিদ্যামন্দিরের মাঠে', 'on the ground of Pialdanga Vidyamandir', [['vidyamandir', 'vidya mandir', 'school*'], ['ground*', 'field', 'playground']], 'where'),
      p('১৮ জানুয়ারি', 'on 18 January', [day(18, 'th', 'january').concat('yesterday')], 'when'),
      p('প্রধান শিক্ষিকা পতাকা তুলে উদ্বোধন করেন', 'headmistress opened it by hoisting the flag', [['headmistress', 'head mistress', 'head teacher', 'headteacher', 'principal'], ['flag*', 'open*', 'inaugurat*']], 'who'),
      p('প্রায় ৩০০ ছাত্রছাত্রী যোগ দেয়', 'about 300 students took part', [['300', 'three hundred'], ['student*', 'boys', 'pupils', 'children']], 'who'),
      p('দৌড়, লং জাম্প, হাই জাম্প সহ কুড়িটা বিভাগ', 'twenty events including races, long jump and high jump', [['twenty', '20'], ['race*', 'running', 'run', 'jump*']], 'what'),
      p('অভিভাবকদের জন্যও একটা প্রতিযোগিতা ছিল', 'there was an event for guardians too', [['guardian*', 'parent*']]),
      p('দশম শ্রেণির রিয়া দাস সেরা ক্রীড়াবিদ হয়', 'Riya Das of Class X was the best athlete', [['riya'], ['best', 'champion*', 'top']], 'who'),
      p('প্রধান অতিথি বিডিও পুরস্কার বিতরণ করেন', 'chief guest, the BDO, gave away the prizes', [['bdo', 'block development officer', 'chief guest'], ['prize*', 'award*', 'trophy', 'trophies', 'medal*']], 'who'),
    ],
    model: `Annual Sports Held at Pialdanga School
By a Staff Correspondent

Pialdanga, 19 January: The annual sports of Pialdanga Vidyamandir were held on the school ground on 18 January.

The headmistress opened the programme by hoisting the flag. About 300 students took part in twenty events, including races, the long jump and the high jump. There was also a special event for the guardians of the students.

Riya Das of Class X was declared the best athlete of the year.

The Block Development Officer attended the programme as the chief guest and gave away the prizes to the winners. The function ended with the national anthem.`,
    notes_bn: [
      'প্রথম বাক্যেই অনুষ্ঠান, স্কুল, জায়গা আর তারিখ আছে।',
      'অনুষ্ঠান যেমন যেমন হয়েছে, সেই ক্রমে লেখা।',
      'took part in আর gave away the prizes — অনুষ্ঠানের প্রতিবেদনের দরকারি phrase।',
      'খেলার নামের আগে the: the long jump, the high jump।',
    ],
  },
  // ================================================================================================ 6: block library
  {
    id: 'W6-06', stage: 6, kind: 'official',
    title: { en: 'Condition of a Block Library', bn: 'ব্লক গ্রন্থাগারের অবস্থা' },
    topic: { en: 'Condition of the block library', bn: 'ব্লক গ্রন্থাগারের অবস্থা' },
    minutes: 20, words: { min: 110, max: 170 },
    situation_bn: 'ধরে নাও তুমি হিজলপুর ব্লক অফিসের একজন ক্লার্ক, তোমার নাম P. Roy। তুমি ব্লক গ্রন্থাগার দেখে এসেছ। তার অবস্থা জানিয়ে Block Development Officer-কে প্রতিবেদন দাও।',
    reporter: { to: 'The Block Development Officer, Hijalpur Block', from: 'Clerk, Hijalpur Block Office', date: '4 February 2026' },
    points: [
      p('ব্লক গ্রন্থাগারের অবস্থা খারাপ', 'the block library is in poor condition', [['library'], ['poor', 'bad', 'miserable', 'pitiable', 'sorry', 'deplorable', 'worst']], 'what'),
      p('হিজলপুর বাসস্ট্যান্ডের কাছে', 'near Hijalpur bus stand', [['bus stand', 'bus stop', 'busstand', 'bus station']], 'where'),
      p('২ ফেব্রুয়ারি পরিদর্শন', 'visited on 2 February', [day(2, 'nd', 'february')], 'when'),
      p('ছাদ দিয়ে জল পড়ে', 'the roof leaks', [['roof', 'ceiling'], ['leak*', 'water', 'drip*', 'seep*']], 'what'),
      p('অনেক বই স্যাঁতসেঁতে ও নষ্ট', 'many books damp and damaged', [['book*'], ['damag*', 'damp', 'wet', 'spoil*', 'spoilt', 'ruin*', 'destroy*']], 'what'),
      p('পাঁচটা চেয়ার ভাঙা আর দুটো পাখা খারাপ', 'five chairs broken and two fans not working', [['five', '5'], ['chair*'], ['two', '2'], ['fan', 'fans']], 'what'),
      p('গ্রন্থাগারিক মাত্র একজন, তাই সপ্তাহে তিন দিন খোলে', 'only one librarian; open three days a week', [['librarian'], ['three', '3'], ['week*']], 'why'),
      p('ছাত্রছাত্রী ও চাকরিপ্রার্থীদের অসুবিধা হচ্ছে', 'students and job seekers are suffering', [['student*'], ['job*', 'candidate*', 'employment', 'aspirant*', 'examinee*']], 'who'),
      p('ছাদ সারানো, আসবাব বদলানো ও আরও একজন কর্মী দেওয়ার প্রস্তাব', 'suggestion: repair roof, replace furniture, post one more staff member', [['repair*', 'mend*'], ['furniture', 'chairs'], ['one more', 'another', 'additional', 'extra', 'second']]),
    ],
    model: `To
The Block Development Officer, Hijalpur Block

Date: 4 February 2026

Subject: Report on the condition of the Block Library

Sir,
As directed, I visited the Block Library near Hijalpur bus stand on 2 February. I found it in a poor condition.

The roof leaks in several places, and many books have become damp and damaged. Five chairs are broken, and two fans do not work. There is only one librarian, so the library opens only three days a week. As a result, students and job seekers are facing great difficulty.

I suggest that the roof be repaired and the broken furniture be replaced at an early date. One more staff member may also be posted so that the library can open every working day.

Yours faithfully,
P. Roy
Clerk, Hijalpur Block Office`,
    notes_bn: [
      'As directed দিয়ে শুরু — কার নির্দেশে গিয়েছিলে তা বোঝায়।',
      'যা দেখা গেছে তা simple present-এ, কারণ অবস্থাটা এখনও তাই।',
      'so আর As a result দিয়ে কারণ ও ফল জোড়া হয়েছে।',
      'প্রধান সমস্যাগুলোর জন্য শেষে প্রস্তাব আছে।',
    ],
  },
  // ================================================================================================ 7: dengue campaign
  {
    id: 'W6-07', stage: 6, kind: 'newspaper',
    title: { en: 'A Dengue Awareness Campaign', bn: 'ডেঙ্গু সচেতনতা অভিযান' },
    topic: { en: 'Dengue awareness campaign', bn: 'ডেঙ্গু সচেতনতা অভিযান' },
    minutes: 17, words: { min: 100, max: 150 },
    situation_bn: 'তুমি একটা খবরের কাগজের সংবাদদাতা। গোলাপবাগানে ডেঙ্গু নিয়ে সচেতনতা অভিযান হয়েছে। ৯ জুলাইয়ের কাগজের জন্য প্রতিবেদন লেখো।',
    reporter: { place: 'Golapbagan', date: '9 July' },
    points: [
      p('ডেঙ্গু সচেতনতা অভিযান', 'dengue awareness campaign held', [['dengue'], ['aware*', 'campaign*']], 'what'),
      p('গোলাপবাগান এলাকায়', 'in Golapbagan area', [['golapbagan', 'golap bagan']], 'where'),
      p('৮ জুলাই', 'on 8 July', [day(8, 'th', 'july').concat('yesterday')], 'when'),
      p('ব্লক স্বাস্থ্য দপ্তর ও স্থানীয় হাই স্কুল আয়োজন করে', 'organised by Block Health Department and local high school', [['health'], ['school*']], 'who'),
      p('ছাত্রছাত্রী আর স্বাস্থ্যকর্মীরা পোস্টার নিয়ে মিছিল করে', 'students and health workers marched with posters', [['student*', 'pupils'], ['poster*', 'placard*', 'banner*'], ['march*', 'rally', 'rallies', 'procession', 'walk*']], 'how'),
      p('বাড়ির আশেপাশে জল জমতে না দিতে বলা হয়', 'people told not to let water collect', [['water'], ['collect*', 'stand*', 'stagnat*', 'accumulat*', 'gather*', 'deposit*', 'logg*', 'stay', 'remain', 'store*']], 'what'),
      p('রাতে, এমনকি দিনেও, মশারি ব্যবহার করতে বলা হয়', 'use mosquito nets at night and even in the daytime', [['mosquito net*', 'mosquito curtain*', 'bed net*', 'nets'], ['day', 'daytime']], 'what'),
      p('জ্বর হলে রক্ত পরীক্ষা করাতে বলা হয়', 'get blood tested if there is fever', [['fever'], ['blood'], ['test*', 'exam*', 'check*']], 'what'),
      p('ব্লক মেডিক্যাল অফিসার বলেন, সকলের সহযোগিতা দরকার', 'Block Medical Officer said everyone must cooperate', [['medical officer', 'bmo', 'bmoh'], ['cooperat*', 'co operat*', 'help', 'support', 'together']], 'who'),
    ],
    model: `Campaign against Dengue at Golapbagan
By a Staff Correspondent

Golapbagan, 9 July: A dengue awareness campaign was held in the Golapbagan area on 8 July. It was organised by the Block Health Department and the local high school.

Students and health workers marched through the area with posters. They asked people not to let water collect around their houses, because mosquitoes breed in it.

People were also advised to use mosquito nets at night and even in the daytime. Those who had fever were told to get their blood tested without delay.

The Block Medical Officer said that the cooperation of all was needed to prevent dengue.`,
    notes_bn: [
      'কী, কোথায়, কবে প্রথম বাক্যে; কারা আয়োজন করল তার পরেই।',
      'asked people not to ... — অনুরোধ জানানোর সহজ গঠন।',
      'were advised, were told — কর্মবাচ্যে পরামর্শের কথা।',
      'ডেঙ্গুর মশা দিনেও কামড়ায়, তাই দিনেও মশারির কথা আছে।',
    ],
  },
  // ================================================================================================ 8: motorcycle theft
  {
    id: 'W6-08', stage: 6, kind: 'official',
    title: { en: 'Theft of a Motorcycle', bn: 'মোটরসাইকেল চুরি' },
    topic: { en: 'Motorcycle theft near a railway station', bn: 'রেল স্টেশনের কাছে মোটরসাইকেল চুরি' },
    minutes: 20, words: { min: 110, max: 170 },
    situation_bn: 'ধরে নাও তুমি পলাশবনি থানার Sub-Inspector, তোমার নাম A. Sarkar। রেল স্টেশনের কাছ থেকে একটা মোটরসাইকেল চুরি হয়েছে। তদন্ত করে Officer-in-Charge-কে প্রতিবেদন দাও।',
    reporter: { to: 'The Officer-in-Charge, Palashbani Police Station', from: 'Sub-Inspector of Police, Palashbani Police Station', date: '25 September 2026' },
    points: [
      p('সুজিত পালের মোটরসাইকেল চুরি', 'motorcycle of Sujit Pal stolen', [['motorcycle*', 'motor cycle*', 'motorbike*', 'motor bike*', 'bike*'], ['sujit', 'pal'], ['theft', 'stole*', 'steal*', 'missing']], 'what'),
      p('পলাশবনি রেল স্টেশনের বাইরে থেকে', 'from outside Palashbani railway station', [['station']], 'where'),
      p('২৩ সেপ্টেম্বর সন্ধ্যা ৬টা থেকে রাত ৮টার মধ্যে', 'between 6 p.m. and 8 p.m. on 23 September', [day(23, 'rd', 'september'), ['6', 'six', '6pm'], ['8', 'eight', '8pm']], 'when'),
      p('তিনি গাড়িতে তালা দিয়ে আত্মীয়কে ট্রেনে তুলতে যান', 'he locked it and went to see off a relative', [['lock*'], ['relative*', 'relation*']], 'why'),
      p('ফিরে এসে গাড়িটা আর পাননি', 'on return he did not find it', [['return*', 'came back', 'got back', 'coming back'], ['not find', 'not found', 'missing', 'gone', 'not there', 'could not', 'no longer', 'disappeared', 'did not see']], 'who'),
      p('স্টেশনের বাইরে কোনো পাহারাদার ছিল না', 'no guard outside the station', [['guard*', 'watchman', 'watchmen', 'security']]),
      p('পাশের দোকানের CCTV ক্যামেরায় একজনকে গাড়ি নিয়ে যেতে দেখা গেছে', 'CCTV of a nearby shop shows a man taking it', [['cctv', 'camera*', 'footage'], ['shop*', 'store']], 'how'),
      p('মামলা নথিভুক্ত হয়েছে, লোকটার খোঁজ চলছে', 'case registered; search on for the man', [['case', 'fir', 'complaint', 'diary'], ['search*', 'trace', 'tracing', 'look*', 'identify', 'arrest', 'investigat*']]),
      p('স্টেশনে পাহারা আর একটা পার্কিং স্ট্যান্ডের প্রস্তাব', 'suggestion: guard and parking stand at station', [['parking'], ['guard*', 'police*', 'watch*', 'patrol*', 'security']]),
    ],
    model: `To
The Officer-in-Charge, Palashbani Police Station

Date: 25 September 2026

Subject: Report on the theft of a motorcycle near Palashbani railway station

Sir,
I enquired into the theft of a motorcycle belonging to Sujit Pal from outside Palashbani railway station.

The theft took place between 6 p.m. and 8 p.m. on 23 September. Sri Pal had locked the vehicle and gone to see off a relative. When he returned, he could not find it. There was no guard outside the station.

The CCTV camera of a nearby shop shows a man taking the motorcycle away. A case has been registered, and a search is on to trace him.

I suggest that a guarded parking stand be set up at the station to prevent such thefts.

Yours faithfully,
A. Sarkar
Sub-Inspector of Police, Palashbani Police Station`,
    notes_bn: [
      'between 6 p.m. and 8 p.m. — সঠিক সময় জানা না থাকলে এভাবে লেখা হয়।',
      'had locked ... and gone: আগের কাজের জন্য past perfect।',
      'লোকটার পরিচয় অনুমান করা হয়নি, শুধু ক্যামেরায় যা দেখা গেছে তা-ই লেখা।',
      'প্রস্তাবটা ঘটনার সমস্যার সঙ্গে সোজাসুজি যুক্ত।',
    ],
  },
];

module.exports = { TASKS };
