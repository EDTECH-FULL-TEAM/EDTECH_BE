'use strict';

/** Concept sheet: General Agriculture, official unit 1 (crops, soils, climate, breeding, seeds, diseases, weeds). */

const t = (en, bn) => ({ en, bn });
const item = (ten, tbn, en, bn, sec) => ({ title: t(ten, tbn), body: t(en, bn), ...(sec && { approx_time_saved_sec: sec }) });
/** Table with the same shape in both languages: rows are [[en, bn], ...]. */
const table = (head, rows) => [0, 1].map((i) => `| ${head.map((h) => h[i]).join(' | ')} |\n|${head.map(() => '---|').join('')}\n${rows.map((r) => `| ${r.map((c) => c[i]).join(' | ')} |`).join('\n')}`);
const tableItem = (ten, tbn, head, rows) => item(ten, tbn, ...table(head, rows));
/** A name that stays the same in both languages. */
const s = (x) => [x, x];

module.exports = [{
  subject: 'agriculture',
  topic: 'ag_crops',
  title: t('Crops & Soil', 'ফসল ও মাটি'),
  overview: t(
    'This chapter is the base of agriculture: **how a crop is grown** (tillage, sowing, water, cropping systems), **where it grows** (weather, dry land, trees on farms, soil) and **what can go wrong** (weeds and diseases). Questions mostly ask a term, a matching pair (crop and botanical name, disease and cause) or a small farm situation. Learn the tables first, then the difference between words that look alike.',
    'এই অধ্যায় কৃষির ভিত্তি: **ফসল কীভাবে ফলানো হয়** (কর্ষণ, বোনা, সেচ, ফসল-ব্যবস্থা), **কোথায় ফলে** (আবহাওয়া, শুষ্ক জমি, খামারে গাছ, মাটি) আর **কী ক্ষতি করে** (আগাছা ও রোগ)। প্রশ্নে সাধারণত কোনো শব্দ, জোড়া মেলানো (ফসল ও বৈজ্ঞানিক নাম, রোগ ও কারণ) বা খামারের ছোট পরিস্থিতি আসে। আগে টেবিলগুলি শেখো, তারপর একরকম দেখতে শব্দের তফাত।'),
  formulas: [],
  derivation_rules: [
    item('Tillage words', 'কর্ষণের শব্দ',
      '- **Tilth:** condition of soil after tillage. Jethro Tull is the father of tillage.\n- **Primary tillage:** first ploughing (mould board plough). **Secondary:** harrowing, planking.\n- **Sub-soiling:** breaks the hard pan. **Puddling:** ploughing in standing water for rice, cuts percolation.\n- **After cultivation:** hoeing, weeding, earthing up in the standing crop.\n- **Zero tillage:** sowing in old residue without ploughing; perennial weeds can become a problem.',
      '- **Tilth:** কর্ষণের পরে মাটির অবস্থা। Jethro Tull tillage-এর জনক।\n- **Primary tillage:** প্রথম চাষ (mould board plough)। **Secondary:** হ্যারো, মই।\n- **Sub-soiling:** নিচের শক্ত স্তর (hard pan) ভাঙে। **Puddling:** ধানের জন্য জল-জমিতে কাদা করা, নিচে জল যাওয়া কমায়।\n- **After cultivation:** দাঁড়ানো ফসলে নিড়ানি, আগাছা তোলা, গোড়ায় মাটি দেওয়া।\n- **Zero tillage:** চাষ না দিয়ে পুরনো অবশেষের মধ্যে বোনা; বহুবর্ষজীবী আগাছা বাড়তে পারে।'),
    item('Sowing and cropping systems', 'বোনা ও ফসল-ব্যবস্থা',
      '- **Broadcasting:** scattering; needs more seed. **Dibbling:** seed put in holes. **Drilling:** machine or plough line at fixed depth.\n- **Intercropping:** crops together. **Strip:** wide strips. **Relay:** next crop sown before harvest of the first. **Sequential:** one after another. **Ratoon:** regrowth from stubble.\n- **Cropping intensity** = gross cropped area / net sown area x 100.\n- **SRI (System of Rice Intensification):** one 15-day seedling, 25 x 25 cm, cono weeder, soil kept moist.\n- **Seasons:** rabi (sown Oct to Dec), kharif (monsoon), zaid (summer: watermelon, cucumber). West Bengal rice: Aus, Aman, Boro.',
      '- **Broadcasting:** ছিটিয়ে বোনা; বীজ বেশি লাগে। **Dibbling:** গর্তে বীজ দেওয়া। **Drilling:** যন্ত্র বা লাঙলের সারিতে নির্দিষ্ট গভীরতায়।\n- **Intercropping:** একসঙ্গে ফসল। **Strip:** চওড়া ফালি। **Relay:** প্রথমটি কাটার আগেই পরেরটি বোনা। **Sequential:** একটির পর আরেকটি। **Ratoon:** গোড়া থেকে আবার ফসল।\n- **Cropping intensity** = মোট চাষ করা এলাকা / নিট বপন এলাকা x 100।\n- **SRI (System of Rice Intensification):** 15 দিনের একটি চারা, 25 x 25 সেমি, cono weeder, মাটি ভেজা রাখা।\n- **মরসুম:** রবি (অক্টোবর-ডিসেম্বরে বোনা), খরিফ (বর্ষা), জায়েদ (গ্রীষ্ম: তরমুজ, শসা)। পশ্চিমবঙ্গের ধান: আউশ, আমন, বোরো।'),
    tableItem('Irrigation methods', 'সেচ পদ্ধতি', [['Method', 'পদ্ধতি'], ['Remember', 'মনে রাখো']], [
      [s('Check basin'), ['Level plots with bunds; most common surface method', 'আল দেওয়া সমতল খোপ; সবচেয়ে প্রচলিত']],
      [s('Border'), ['Long sloping strips: wheat, fodder; not rice', 'লম্বা ঢালু ফালি: গম, ঘাস; ধানে নয়']],
      [s('Furrow'), ['Row crops: maize, sugarcane, potato', 'সারির ফসল: ভুট্টা, আখ, আলু']],
      [s('Surge'), ['Water given in ON and OFF periods', 'থেমে থেমে জল']],
      [s('Sprinkler'), ['Uneven or sandy land; not heavy clay or tall crops', 'উঁচু-নিচু বা বেলে জমি; ভারী এঁটেল বা লম্বা ফসলে নয়']],
      [s('Drip'), ['Water at roots; saves most water', 'শিকড়ে জল; সবচেয়ে সাশ্রয়ী']],
    ]),
    tableItem('Critical stages for water', 'সেচের সংকটপূর্ণ পর্যায়', [['Crop', 'ফসল'], ['Stage', 'পর্যায়']], [
      [['Wheat', 'গম'], ['Crown root initiation (most critical)', 'Crown root initiation (সবচেয়ে জরুরি)']],
      [['Maize', 'ভুট্টা'], s('Tasselling, silking')],
      [['Chickpea', 'ছোলা'], ['Before and during flowering', 'ফুলের আগে ও ফুলের সময়']],
      [['Pigeonpea', 'অড়হর'], ['Flower start, pod filling', 'ফুল আসা, শুঁটি ভরা']],
      [['Berseem', 'বারসিম'], ['After each cutting', 'প্রতিবার কাটার পর']],
    ]),
    item('Weather and climate', 'আবহাওয়া ও জলবায়ু',
      '- **Weather:** air condition now. **Climate:** long average (normal = 30 years). **Microclimate:** near the ground.\n- Temperature falls about 6.5 °C per km of height.\n- **Isobar:** equal pressure line. Coriolis turns wind right in the north. **Sea breeze:** day, sea to land. **Katabatic:** down slope at night.\n- **Cirrus:** ice crystals. **Cumulonimbus:** thunderstorm. **Albedo:** reflected share. **Lux meter:** light.\n- **Forecast:** short up to 72 hours, medium 3 to 10 days, long beyond 10 days. **Cloud seeding:** silver iodide.\n- Planning Commission: 15 agro-climatic regions.',
      '- **Weather:** এখনকার বায়ুর অবস্থা। **Climate:** দীর্ঘ গড় (normal = 30 বছর)। **Microclimate:** মাটির কাছের জলবায়ু।\n- প্রতি কিমি উচ্চতায় তাপমাত্রা প্রায় 6.5 °C কমে।\n- **Isobar:** সমচাপ রেখা। Coriolis প্রভাবে উত্তরে বায়ু ডানে বাঁকে। **Sea breeze:** দিনে, সমুদ্র থেকে স্থলে। **Katabatic:** রাতে ঢাল বেয়ে নিচে।\n- **Cirrus:** বরফকণা। **Cumulonimbus:** বজ্রঝড়। **Albedo:** প্রতিফলিত অংশ। **Lux meter:** আলো মাপে।\n- **পূর্বাভাস:** short 72 ঘণ্টা পর্যন্ত, medium 3 থেকে 10 দিন, long 10 দিনের বেশি। **Cloud seeding:** silver iodide।\n- Planning Commission: 15টি কৃষি-জলবায়ু অঞ্চল।'),
    item('Climate change in farming', 'কৃষিতে জলবায়ু পরিবর্তন',
      'Farming and livestock give out **methane**; farm land, mainly through nitrogen use, gives **nitrous oxide**. Both are greenhouse gases that warm the earth. Crops then face heat, drought and uneven rain.',
      'কৃষি ও পশুপালন থেকে **মিথেন** বেরোয়; চাষের জমি থেকে, প্রধানত নাইট্রোজেন সার ব্যবহারে, **নাইট্রাস অক্সাইড** বেরোয়। দুটিই গ্রিনহাউস গ্যাস, যা পৃথিবী গরম করে। ফলে ফসল তাপ, খরা ও অনিয়মিত বৃষ্টির মুখে পড়ে।'),
    item('Dry land, agroforestry and IFS', 'শুষ্ক চাষ, কৃষি-বনায়ন ও IFS',
      '- **Dry farming:** rain below 750 mm; **dryland:** above 750; **rainfed:** above 1150.\n- **Mulch** cuts evaporation (dust, straw, stubble, plastic). **Antitranspirant** cuts loss from leaves (PMA closes stomata).\n- **Agrisilviculture:** trees + crops. **Silvopasture:** trees + pasture. **Home garden:** many layers. **Shelterbelt:** stops wind. **Protein bank:** fodder trees. **Aquaforestry:** trees + fish ponds.\n- **IFS (Integrated Farming System):** crops, animals, birds, fish, trees; waste of one feeds another.\n- **Shifting cultivation:** jhum; Podu (Andhra), Pamlou (Manipur), Kumari (Western Ghats), Kuruwa (Jharkhand).',
      '- **Dry farming:** বৃষ্টি 750 মিমি-র কম; **dryland:** 750-এর বেশি; **rainfed:** 1150-এর বেশি।\n- **Mulch** বাষ্পীভবন কমায় (ধূলি, খড়, অবশেষ, প্লাস্টিক)। **Antitranspirant** পাতা থেকে জলক্ষয় কমায় (PMA stomata বন্ধ করে)।\n- **Agrisilviculture:** গাছ + ফসল। **Silvopasture:** গাছ + চারণভূমি। **Home garden:** বহু স্তর। **Shelterbelt:** বাতাস আটকায়। **Protein bank:** পশুখাদ্যের গাছ। **Aquaforestry:** গাছ + মাছের পুকুর।\n- **IFS (সমন্বিত খামার):** ফসল, পশু, পাখি, মাছ, গাছ; একটির বর্জ্য অন্যটির খাদ্য।\n- **ঝুম চাষ:** Podu (অন্ধ্র), Pamlou (মণিপুর), Kumari (পশ্চিমঘাট), Kuruwa (ঝাড়খণ্ড)।'),
    item('Soil, pH and nutrients', 'মাটি, pH ও পুষ্টি',
      '- **pH 7** neutral; below 7 acid; above 7 alkaline. Most plants like 6.0 to 7.0.\n- **Lime** corrects acid soil. **Gypsum** corrects alkali (sodic) soil. Saline soil needs **leaching** with good water and drainage.\n- **Primary nutrients:** N, P, K. **Secondary:** Ca, Mg, S. **Micro:** Zn, Fe, Mn and others.\n- Mobile nutrients (N, K) show shortage in **old leaves** first; immobile ones (Ca, Fe) in **young leaves**.\n- **Khaira** disease of paddy = zinc shortage.\n- Soil testing starts with a **representative composite sample**.',
      '- **pH 7** নিরপেক্ষ; 7-এর কম অম্ল; বেশি ক্ষারীয়। বেশিরভাগ গাছ 6.0 থেকে 7.0 পছন্দ করে।\n- **চুন (lime)** অম্ল মাটি শোধরায়। **জিপসাম** ক্ষার (sodic) মাটি শোধরায়। লবণাক্ত মাটিতে ভালো জল দিয়ে **লবণ ধুয়ে (leaching)** নিকাশ করতে হয়।\n- **প্রধান পুষ্টি:** N, P, K। **গৌণ:** Ca, Mg, S। **অণুখাদ্য:** Zn, Fe, Mn ইত্যাদি।\n- চলনশীল (mobile: N, K) উপাদানের অভাব আগে **পুরনো পাতায়**; অচল (Ca, Fe) উপাদানের **কচি পাতায়**।\n- ধানের **খয়রা (Khaira)** রোগ = দস্তার (zinc) অভাব।\n- মাটি পরীক্ষা শুরু হয় **প্রতিনিধিত্বমূলক মিশ্র নমুনা** দিয়ে।'),
    item('Breeding, seed and tissue culture', 'প্রজনন, বীজ ও টিস্যু কালচার',
      '- Wheat is self-pollinated; maize is **cross-pollinated**. Hybrid vigour is called **heterosis**.\n- Seed chain: **Breeder** (golden yellow tag), then **Foundation** (white tag), then **Certified** (blue tag).\n- **Totipotency:** one living plant cell can grow into a whole plant.\n- **Micropropagation:** making clones in sterile culture. **Meristem culture** is one kind.\n- Common propagation without seed: cutting, grafting, budding, layering.',
      '- গম স্ব-পরাগী (self-pollinated); ভুট্টা **পর-পরাগী**। সংকরের বাড়তি তেজকে **heterosis** বলে।\n- বীজের ধাপ: **Breeder** (সোনালি হলুদ tag), তারপর **Foundation** (সাদা tag), তারপর **Certified** (নীল tag)।\n- **Totipotency:** একটি জীবন্ত উদ্ভিদকোষ থেকে পুরো গাছ হতে পারে।\n- **Micropropagation:** জীবাণুমুক্ত মাধ্যমে ক্লোন চারা তৈরি। **Meristem culture** তার একটি ধরন।\n- বীজ ছাড়া বংশবিস্তার: কাটিং, গ্রাফটিং, বাডিং, লেয়ারিং।'),
    tableItem('Main crop diseases', 'প্রধান ফসলের রোগ', [['Disease', 'রোগ'], ['Cause', 'কারণ']], [
      [['Rice blast', 'ধানের ব্লাস্ট'], s('Magnaporthe (Pyricularia)')],
      [['Rice brown spot', 'ধানের বাদামি দাগ'], s('Helminthosporium oryzae')],
      [['Rice bacterial leaf blight', 'ধানের ব্যাকটেরিয়াজনিত পাতা ঝলসা'], s('Xanthomonas oryzae')],
      [['Rice sheath blight', 'ধানের খোল ঝলসা'], s('Rhizoctonia solani')],
      [['Wheat rusts', 'গমের মরিচা'], s('Puccinia')],
      [['Wheat loose smut', 'গমের লুজ স্মাট'], s('Ustilago tritici')],
      [['Maize leaf blight', 'ভুট্টার পাতা ঝলসা'], s('Exserohilum turcicum')],
      [['Sugarcane red rot / smut', 'আখের লাল পচা / স্মাট'], s('Colletotrichum falcatum / Ustilago scitaminea')],
      [['Potato late blight', 'আলুর নাবি ধসা'], s('Phytophthora infestans')],
      [['Citrus canker', 'লেবুর ক্যাঙ্কার'], ['Xanthomonas (bacterium)', 'Xanthomonas (ব্যাকটেরিয়া)']],
      [['Papaya ring spot', 'পেঁপের রিং স্পট'], ['Virus, spread by aphids', 'ভাইরাস, জাবপোকা ছড়ায়']],
    ]),
    tableItem('Crops and botanical names', 'ফসল ও বৈজ্ঞানিক নাম', [['Crop', 'ফসল'], ['Name', 'নাম']], [
      [['Wheat (long day)', 'গম (long day)'], s('Triticum aestivum')],
      [['Pearl millet / finger millet', 'বাজরা / রাগি'], s('Pennisetum glaucum / Eleusine coracana')],
      [['Redgram', 'অড়হর'], s('Cajanus cajan')],
      [['Greengram / blackgram', 'মুগ / বিউলি'], s('Vigna radiata / Vigna mungo')],
      [['Groundnut (pods via peg)', 'চিনাবাদাম (peg থেকে শুঁটি)'], s('Arachis hypogaea')],
      [['Sesame (queen of oilseeds)', 'তিল (তৈলবীজের রানি)'], s('Sesamum indicum')],
      [['Linseed / safflower', 'তিসি / কুসুম ফুল'], s('Linum usitatissimum / Carthamus tinctorius')],
      [['Lucerne (fodder)', 'লুসার্ন (পশুখাদ্য)'], s('Medicago sativa')],
    ]),
    item('Families, fodder and fibre', 'পরিবার, পশুখাদ্য ও তন্তু',
      '- Cereals: **Poaceae**. Pulses: **Fabaceae**. Potato, tomato: **Solanaceae**. Cabbage, mustard: **Brassicaceae**. Grape: **Vitaceae**.\n- **Plantation crops:** tea, coffee, rubber. **Golden fibre:** jute; its fibre is separated by **retting**.\n- **Hay:** dried fodder. **Sesbania rostrata:** green manure with stem nodules.\n- Rabi pulses: chickpea, lentil, pea.',
      '- দানাশস্য: **Poaceae**। ডাল: **Fabaceae**। আলু, টমেটো: **Solanaceae**। বাঁধাকপি, সরষে: **Brassicaceae**। আঙুর: **Vitaceae**।\n- **Plantation ফসল:** চা, কফি, রাবার। **সোনালি তন্তু:** পাট; **retting** (পচানো) করে আঁশ আলাদা হয়।\n- **Hay:** শুকনো পশুখাদ্য। **Sesbania rostrata:** কাণ্ডে গুটি হওয়া সবুজ সার।\n- রবি ডাল: ছোলা, মসুর, মটর।'),
    item('Weeds', 'আগাছা',
      '- Weed = plant where it is not wanted. **Grass:** round jointed stem. **Sedge:** solid triangular stem (Cyperus). \n- Phalaris minor: wheat. Parthenium: came from outside. Water hyacinth: floating (controlled by Neochetina weevil).\n- Parasites: **Striga** (partial root), **Orobanche** (total root), **Cuscuta** (total stem), **Loranthus** (partial stem).\n- **Allelopathy:** harm by chemicals. **Critical period:** when weed-free field matters most.\n- Control: preventive (clean seed), mechanical, solarization, chemical, biological; together = **IWM**.',
      '- যেখানে চাই না সেখানে জন্মানো গাছই আগাছা। **ঘাস:** গোল গাঁটযুক্ত কাণ্ড। **Sedge:** নিরেট তিনকোনা কাণ্ড (Cyperus, মুথা)।\n- Phalaris minor: গমে। Parthenium: বাইরে থেকে আসা। কচুরিপানা: ভাসমান (Neochetina weevil দিয়ে দমন)।\n- পরজীবী: **Striga** (আংশিক মূল), **Orobanche** (পূর্ণ মূল), **Cuscuta** (পূর্ণ কাণ্ড), **Loranthus** (আংশিক কাণ্ড)।\n- **Allelopathy:** রাসায়নিক দিয়ে ক্ষতি। **Critical period:** যখন জমি আগাছামুক্ত রাখা সবচেয়ে জরুরি।\n- দমন: প্রতিরোধ (পরিষ্কার বীজ), যান্ত্রিক, সোলারাইজেশন, রাসায়নিক, জৈব; মিলিয়ে = **IWM**।'),
    tableItem('Herbicides', 'আগাছানাশক', [['Herbicide', 'আগাছানাশক'], ['Type and action', 'ধরন ও কাজ']], [
      [s('2,4-D'), ['Acts like auxin', 'auxin-এর মতো কাজ']],
      [s('Atrazine'), ['Selective; blocks photosynthesis', 'selective; সালোকসংশ্লেষ আটকায়']],
      [s('Glyphosate'), ['Moves inside the plant; blocks amino acid making', 'গাছের ভেতরে চলে; অ্যামাইনো অ্যাসিড তৈরি আটকায়']],
      [s('Paraquat'), ['Contact, non-selective', 'contact, non-selective']],
      [s('Pendimethalin'), ['Pre-emergence; stops cell division', 'pre-emergence; কোষ বিভাজন আটকায়']],
    ]),
  ],
  speed_tricks: [
    item('Silvi, pastoral, agri, aqua', 'শব্দ ভেঙে পড়ো: silvi, pastoral, agri, aqua',
      'Break the word: **silvi** = trees, **pastoral** = grazing, **agri** = crops, **aqua** = water or fish.',
      'শব্দ ভাঙো: **silvi** = গাছ, **pastoral** = পশুচারণ, **agri** = ফসল, **aqua** = জল বা মাছ।', 10),
    item('LAG for soil cure', 'মাটি সংশোধনের সূত্র',
      '**L**ime for **A**cid, **G**ypsum for alkali: think "LAG". Saline needs washing, not gypsum first.',
      '**L**ime অম্লের (**A**cid) জন্য, **G**ypsum ক্ষারের জন্য: "LAG" মনে রাখো। লবণাক্ত মাটিতে আগে ধোয়া দরকার।', 8),
    item('Old leaf or young leaf?', 'পুরনো না কচি পাতা?',
      'Can the nutrient **move**? Yes (N, K): old leaves suffer. No (Ca, Fe): new leaves suffer.',
      'উপাদানটি কি **চলতে পারে**? হ্যাঁ (N, K): পুরনো পাতায় অভাব। না (Ca, Fe): কচি পাতায়।', 10),
    item('BFC for seed tags', 'বীজের tag',
      'Breeder, Foundation, Certified go with **golden yellow, white, blue**, in that order.',
      'Breeder, Foundation, Certified-এর রং পরপর **সোনালি হলুদ, সাদা, নীল**।', 8),
  ],
  common_traps: [
    t('**Tilth** is soil condition; **tillage** is the work; **tillering** is side shoots of a cereal.', '**Tilth** মাটির অবস্থা; **tillage** কাজ; **tillering** দানাশস্যের পাশকাঠি।'),
    t('**Weather** is short term; **climate** is long term.', '**Weather** অল্প সময়ের; **climate** দীর্ঘ সময়ের।'),
    t('**Intercropping** = together; **sequential** = one after another; **relay** = a short overlap.', '**Intercropping** = একসঙ্গে; **sequential** = পরপর; **relay** = অল্প সময় একসঙ্গে।'),
    t('**Field capacity** is the upper limit of useful water; **wilting point** is the lower limit.', '**Field capacity** কাজের জলের উপরের সীমা; **wilting point** নিচের সীমা।'),
    t('**Striga** has green leaves (partial parasite); **Cuscuta** is leafless thread on stems.', '**Striga**-র সবুজ পাতা আছে (আংশিক পরজীবী); **Cuscuta** কাণ্ডে জড়ানো পাতাহীন সুতো।'),
  ],
}];
