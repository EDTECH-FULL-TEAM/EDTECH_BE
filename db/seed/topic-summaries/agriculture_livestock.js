'use strict';

/** Concept sheet: animal breeding, cloning, animal health, cattle and buffalo (General Agriculture). */

const t = (en, bn) => ({ en, bn });
const item = (ten, tbn, en, bn, sec) => ({ title: t(ten, tbn), body: t(en, bn), ...(sec && { approx_time_saved_sec: sec }) });
/** One table with an English and a Bengali version. */
const table = (ten, tbn, headEn, headBn, rows) => {
  const make = (h, i) => `| ${h.join(' | ')} |\n|---|---|\n${rows.map((r) => `| ${r[i][0]} | ${r[i][1]} |`).join('\n')}`;
  return item(ten, tbn, make(headEn, 0), make(headBn, 1));
};

module.exports = [
  {
    subject: 'agriculture',
    topic: 'ag_livestock',
    title: t('Animal Breeding & Livestock', 'প্রাণী প্রজনন ও গবাদি পশু'),
    overview: t(
      'This chapter is about cattle and buffalo. Questions ask five things: **how animals are bred** (inbreeding, cross-breeding, grading up, AI, embryo transfer), **cloning**, **diseases** (cause, sign, vaccine, spread to humans), **breeds and their home areas**, and **daily care** (feed, milk, housing, breeding dates). Learn the tables first, then the small differences between similar words.',
      'এই অধ্যায় গরু ও মহিষ নিয়ে। প্রশ্ন আসে পাঁচ দিক থেকে: **প্রজনন পদ্ধতি** (ইনব্রিডিং, ক্রস-ব্রিডিং, গ্রেডিং আপ, AI, ভ্রূণ স্থানান্তর), **ক্লোনিং**, **রোগ** (কারণ, লক্ষণ, টিকা, মানুষে ছড়ানো), **জাত ও তাদের আদি অঞ্চল**, আর **দৈনিক যত্ন** (খাবার, দুধ, ঘর, প্রজননের দিন-হিসাব)। আগে টেবিলগুলো শেখো, তারপর কাছাকাছি শব্দগুলোর তফাত।'),
    formulas: [],
    derivation_rules: [
      table('Breeding methods', 'প্রজনন পদ্ধতি', ['Method', 'Meaning'], ['পদ্ধতি', 'মানে'], [
        [['Inbreeding', 'Close relatives mated; too much gives weaker, less fertile animals'], ['ইনব্রিডিং', 'নিকট আত্মীয়ে প্রজনন; বেশি হলে পশু দুর্বল ও কম প্রজননক্ষম']],
        [['Cross-breeding', 'Two different breeds mated'], ['ক্রস-ব্রিডিং', 'দুটি আলাদা জাতের প্রজনন']],
        [['Grading up', 'Superior purebred sire used on ordinary females every generation: 50%, then 75%'], ['গ্রেডিং আপ', 'সাধারণ স্ত্রী পশুতে প্রতি প্রজন্মে উন্নত বিশুদ্ধ পুরুষ: 50%, তারপর 75%']],
        [['Artificial insemination', 'Semen placed with instruments; frozen in liquid nitrogen with glycerol'], ['কৃত্রিম প্রজনন (AI)', 'যন্ত্রে বীর্য দেওয়া; গ্লিসারল মিশিয়ে তরল নাইট্রোজেনে হিমায়িত']],
        [['MOET (embryo transfer)', 'Many eggs from an elite cow; other cows carry the embryos'], ['MOET (ভ্রূণ স্থানান্তর)', 'সেরা গাভীর অনেক ডিম্বাণু; অন্য গাভী ভ্রূণ বহন করে']],
        [['Progeny testing', 'A bull is judged by his daughters'], ['প্রজেনি টেস্টিং', 'মেয়েদের ফলন দেখে ষাঁড়ের বিচার']],
      ]),
      item('Cloning in four points', 'চার কথায় ক্লোনিং',
        '- A clone is a genetic copy made without sperm.\n- Method: **somatic cell nuclear transfer** (a body-cell nucleus goes into an egg without its own genetic material).\n- **Handmade cloning** needs no micromanipulator.\n- **NDRI, Karnal** made India\'s first cloned buffalo calves; the first female clone was born in **2009**. Live-birth rate is still low.',
        '- ক্লোন হল শুক্রাণু ছাড়া তৈরি জিনগত প্রতিলিপি।\n- পদ্ধতি: **সোম্যাটিক সেল নিউক্লিয়ার ট্রান্সফার** (দেহকোষের নিউক্লিয়াস যায় জিনবস্তু-সরানো ডিম্বাণুতে)।\n- **হ্যান্ডমেড ক্লোনিং**-এ মাইক্রোম্যানিপুলেটর লাগে না।\n- **NDRI, কর্নাল** ভারতের প্রথম ক্লোন মহিষ বাছুর তৈরি করে; প্রথম স্ত্রী ক্লোন জন্মায় **2009** সালে। জীবন্ত জন্মের হার এখনও কম।'),
      table('Diseases', 'রোগ', ['Disease', 'Cause and key sign'], ['রোগ', 'কারণ ও প্রধান লক্ষণ'], [
        [['Anthrax', 'Bacillus anthracis; spores live in soil for years'], ['অ্যানথ্রাক্স', 'Bacillus anthracis; স্পোর বহু বছর মাটিতে বাঁচে']],
        [['Haemorrhagic septicaemia', 'Pasteurella multocida; swelling of head and neck'], ['গলাফোলা (HS)', 'Pasteurella multocida; মাথা-গলা ফোলা']],
        [['Black quarter', 'Clostridium chauvoei; crackling swelling, young cattle'], ['ব্ল্যাক কোয়ার্টার', 'Clostridium chauvoei; খসখসে ফোলা, অল্পবয়সী গরু']],
        [['Foot and mouth disease', 'Virus; blisters in mouth and feet'], ['খুরা রোগ (FMD)', 'ভাইরাস; মুখে ও পায়ে ফোস্কা']],
        [['Brucellosis', 'Brucella; late abortion; raw milk infects humans'], ['ব্রুসেলোসিস', 'Brucella; শেষ দিকে গর্ভপাত; কাঁচা দুধে মানুষে ছড়ায়']],
        [['Tuberculosis', 'Mycobacterium bovis; can infect humans'], ['যক্ষ্মা', 'Mycobacterium bovis; মানুষেও হয়']],
        [["Johne's disease", 'Slow, long diarrhoea and weight loss'], ['জোনস ডিজিজ', 'ধীরে আসা দীর্ঘ পাতলা পায়খানা, রোগা হওয়া']],
        [['Buffalo pox', 'Virus; sores on udder and on milkers\' hands'], ['বাফেলো পক্স', 'ভাইরাস; ওলানে ও দোয়ালের হাতে ঘা']],
        [['Babesiosis', 'Protozoan carried by ticks'], ['ব্যাবেসিওসিস', 'আঁটুলি-বাহিত প্রোটোজোয়া']],
        [['Mastitis', 'Udder inflammation, mostly bacteria; milk that cow last'], ['ম্যাস্টাইটিস', 'ওলানের প্রদাহ, প্রধানত ব্যাকটেরিয়া; তাকে সবার শেষে দোয়াও']],
        [['Milk fever', 'Low blood calcium after calving; does not spread'], ['মিল্ক ফিভার', 'প্রসবের পর রক্তে ক্যালসিয়াম কম; ছোঁয়াচে নয়']],
        [['Bloat', 'Gas in rumen; swollen left flank; rich young legumes'], ['পেট ফাঁপা', 'রুমেনে গ্যাস; বাঁ পাশ ফোলা; কচি শুঁটি ঘাস']],
      ]),
      item('Vaccines and prevention', 'টিকা ও প্রতিরোধ',
        '- **FMD:** first at 3 months, then every 6 months.\n- **HS and black quarter:** yearly; black quarter before the rains.\n- **Brucellosis:** young female calves only.\n- New animals: **quarantine** 30 to 40 days. Sick animals: **isolation**.\n- **Deworm** calves regularly against internal worms.\n- **Zoonosis:** a disease passing between animals and humans (rabies, mostly from dogs; anthrax; brucellosis).',
        '- **FMD:** প্রথম 3 মাসে, তারপর প্রতি 6 মাসে।\n- **HS ও ব্ল্যাক কোয়ার্টার:** বছরে একবার; BQ বর্ষার আগে।\n- **ব্রুসেলোসিস:** শুধু অল্পবয়সী স্ত্রী বাছুর।\n- নতুন পশু: 30 থেকে 40 দিন **কোয়ারেন্টাইন**। অসুস্থ পশু: **আইসোলেশন**।\n- বাছুরকে নিয়মিত **কৃমির ওষুধ** দাও।\n- **জুনোসিস:** পশু ও মানুষের মধ্যে ছড়ানো রোগ (জলাতঙ্ক, বেশিরভাগ কুকুর থেকে; অ্যানথ্রাক্স; ব্রুসেলোসিস)।'),
      table('Cattle breeds', 'গরুর জাত', ['Breed', 'Home and use'], ['জাত', 'আদি অঞ্চল ও ব্যবহার'], [
        [['Sahiwal', 'Montgomery region; best Indian dairy breed'], ['সাহিওয়াল', 'মন্টগোমারি অঞ্চল; সেরা দেশি দুধেল']],
        [['Gir; Red Sindhi', 'Gujarat; Sindh. Dairy'], ['গির; রেড সিন্ধি', 'গুজরাট; সিন্ধ। দুধেল']],
        [['Tharparkar, Hariana, Kankrej, Ongole', 'Thar; Haryana; Gujarat-Rajasthan; Andhra'], ['থারপারকার, হরিয়ানা, কাঁকরেজ, ওঙ্গোল', 'থর; হরিয়ানা; গুজরাট-রাজস্থান; অন্ধ্র']],
        [['Hallikar, Amritmahal', 'Karnataka; draught'], ['হাল্লিকার, অমৃতমহল', 'কর্ণাটক; হালের']],
        [['Khillari; Kangayam, Umblachery', 'Maharashtra; Tamil Nadu. Draught'], ['খিল্লারি; কাঙ্গায়াম, উম্বলাচেরি', 'মহারাষ্ট্র; তামিলনাড়ু। হালের']],
        [['Holstein Friesian', 'Netherlands; most milk, low fat'], ['হলস্টাইন ফ্রিজিয়ান', 'নেদারল্যান্ডস; বেশি দুধ, কম ফ্যাট']],
        [['Jersey; Guernsey', 'Jersey Island; Guernsey (golden milk)'], ['জার্সি; গার্নসি', 'জার্সি দ্বীপ; গার্নসি (সোনালি দুধ)']],
        [['Karan Swiss', 'Brown Swiss × Sahiwal, NDRI'], ['করণ সুইস', 'ব্রাউন সুইস × সাহিওয়াল, NDRI']],
      ]),
      table('Buffalo breeds', 'মহিষের জাত', ['Breed', 'Home and mark'], ['জাত', 'আদি অঞ্চল ও বৈশিষ্ট্য'], [
        [['Murrah', 'Haryana; tightly curled horns'], ['মুররা', 'হরিয়ানা; পাকানো শিং']],
        [['Surti', 'Gujarat; two white collars'], ['সুরতি', 'গুজরাট; দুটি সাদা বলয়']],
        [['Mehsana', 'Gujarat; from Surti and Murrah'], ['মেহসানা', 'গুজরাট; সুরতি ও মুররা থেকে']],
        [['Jaffarabadi', 'Gujarat; massive body'], ['জাফরাবাদি', 'গুজরাট; বিশাল দেহ']],
        [['Bhadawari', 'Agra, Etawah, Gwalior; very high fat'], ['ভাদাওয়ারি', 'আগ্রা, এটাওয়া, গোয়ালিয়র; খুব বেশি ফ্যাট']],
        [['Toda', 'Nilgiri hills'], ['টোডা', 'নীলগিরি পাহাড়']],
      ]),
      table('Feed and milk', 'খাবার ও দুধ', ['Term', 'Fact'], ['বিষয়', 'তথ্য'], [
        [['Roughage', 'High fibre: straw, grass'], ['রাফেজ', 'বেশি আঁশ: খড়, ঘাস']],
        [['Concentrate', 'Grains (energy), oil cakes (protein)'], ['কনসেনট্রেট', 'দানা (শক্তি), খইল (প্রোটিন)']],
        [['Silage / hay', 'Green fodder kept moist without air / dried'], ['সাইলেজ / হে', 'বাতাস ছাড়া ভেজা সবুজ ঘাস / শুকানো ঘাস']],
        [['Colostrum', 'First milk; antibodies; warm to about 39 °C, never boil'], ['শালদুধ', 'প্রথম দুধ; অ্যান্টিবডি; প্রায় 39 °C গরম, ফোটানো নয়']],
        [['Cow milk', 'Mostly water; lactose 5%, protein 3.5%'], ['গরুর দুধ', 'বেশিরভাগ জল; ল্যাকটোজ 5%, প্রোটিন 3.5%']],
        [['Buffalo milk', 'About twice the fat of cow milk'], ['মহিষের দুধ', 'গরুর প্রায় দ্বিগুণ ফ্যাট']],
        [['Rumen microbes', 'Make B vitamins'], ['রুমেনের জীবাণু', 'B ভিটামিন বানায়']],
      ]),
      table('Breeding dates and dairy terms', 'প্রজননের দিন-হিসাব', ['Term', 'Value'], ['বিষয়', 'মান'], [
        [['Cow gestation', 'About 280 days'], ['গাভীর গর্ভকাল', 'প্রায় 280 দিন']],
        [['Heat cycle of buffalo', 'About 21 days'], ['মহিষের ঋতুচক্র', 'প্রায় 21 দিন']],
        [['Best time for AI', 'Mid-heat to end of standing heat'], ['AI-এর সেরা সময়', 'ডাকে আসার মাঝামাঝি থেকে standing heat-এর শেষ পর্যন্ত']],
        [['Service period', 'Calving to conception; 60 to 90 days'], ['সার্ভিস পিরিয়ড', 'প্রসব থেকে গর্ভধারণ; 60 থেকে 90 দিন']],
        [['Lactation period', '305 days'], ['দুধ-দান কাল', '305 দিন']],
        [['Dry period', 'About 2 months before calving'], ['ড্রাই পিরিয়ড', 'প্রসবের আগে প্রায় 2 মাস']],
        [['Persistency', 'Staying near peak yield for long'], ['পারসিস্টেন্সি', 'দীর্ঘদিন সর্বোচ্চ ফলনের কাছে থাকা']],
        [['Heifer', 'Young female before first calf'], ['হাইফার (বকনা)', 'প্রথম বাচ্চার আগের স্ত্রী পশু']],
      ]),
      item('Housing and dairy programme', 'ঘর ও ডেয়ারি কর্মসূচি',
        '- **Loose housing:** cheap, easy to expand, animals move freely.\n- **Tail to tail:** easy cleaning and milking. **Head to head:** easy feeding.\n- Move a pregnant cow to the **calving pen** 2 to 3 weeks early.\n- **Operation Flood (1970, NDDB):** village milk cooperatives and a National Milk Grid.',
        '- **খোলা আবাসন:** কম খরচ, বাড়ানো সহজ, পশু স্বাধীনভাবে ঘোরে।\n- **লেজে লেজে (tail to tail):** পরিষ্কার ও দোহন সহজ। **মুখোমুখি (head to head):** খাওয়ানো সহজ।\n- গর্ভবতী গাভীকে 2 থেকে 3 সপ্তাহ আগে **প্রসব ঘরে** নাও।\n- **অপারেশন ফ্লাড (1970, NDDB):** গ্রামের দুধ সমবায় ও ন্যাশনাল মিল্ক গ্রিড।'),
    ],
    speed_tricks: [
      item('Read the disease from the sign', 'লক্ষণ দেখে রোগ',
        'Blisters = FMD. Crackling swelling = black quarter. Late abortion = brucellosis. Just calved and collapsed = milk fever. Swollen left side = bloat.',
        'ফোস্কা = FMD। খসখসে ফোলা = ব্ল্যাক কোয়ার্টার। শেষ দিকে গর্ভপাত = ব্রুসেলোসিস। প্রসবের পরেই নেতিয়ে পড়া = মিল্ক ফিভার। বাঁ পাশ ফোলা = পেট ফাঁপা।', 10),
      item('Dairy, work or both', 'দুধ, কাজ, না দুটোই',
        'Sahiwal, Gir, Red Sindhi: milk. Hallikar, Amritmahal, Khillari, Kangayam: work. Tharparkar, Hariana, Kankrej, Ongole: both.',
        'সাহিওয়াল, গির, রেড সিন্ধি: দুধ। হাল্লিকার, অমৃতমহল, খিল্লারি, কাঙ্গায়াম: কাজ। থারপারকার, হরিয়ানা, কাঁকরেজ, ওঙ্গোল: দুটোই।', 8),
      item('AI or ET or clone?', 'AI, ET না ক্লোন?',
        'Good **father** spread widely: AI. Good **mother** giving many calves: embryo transfer. An exact **copy** of one animal: cloning.',
        'ভালো **বাবা**-র গুণ ছড়ানো: AI। ভালো **মা** থেকে অনেক বাছুর: ভ্রূণ স্থানান্তর। একটি পশুর হুবহু **প্রতিলিপি**: ক্লোনিং।', 8),
    ],
    common_traps: [
      t('**Grading up** keeps using the superior breed generation after generation; one cross of two breeds is only **cross-breeding**.', '**গ্রেডিং আপ**-এ প্রজন্মের পর প্রজন্ম উন্নত জাত ব্যবহার হয়; দুই জাতের একবারের প্রজনন শুধু **ক্রস-ব্রিডিং**।'),
      t('A surrogate cow gives **no genes** to the transferred embryo.', 'ধাত্রী গাভী স্থানান্তরিত ভ্রূণকে **কোনো জিন দেয় না**।'),
      t('**Milk fever** is not an infection; it is low calcium.', '**মিল্ক ফিভার** সংক্রমণ নয়; এটি ক্যালসিয়ামের অভাব।'),
      t('**Quarantine** is for new animals; **isolation** is for sick ones.', '**কোয়ারেন্টাইন** নতুন পশুর জন্য; **আইসোলেশন** অসুস্থের জন্য।'),
      t('**Service period** ends at conception; **inter-calving period** ends at the next calving.', '**সার্ভিস পিরিয়ড** শেষ হয় গর্ভধারণে; **ইন্টার-কাল্ভিং পিরিয়ড** শেষ হয় পরের প্রসবে।'),
    ],
  },
];
