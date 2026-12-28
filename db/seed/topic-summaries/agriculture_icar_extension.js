'use strict';

/** General Agriculture: ICAR, agricultural universities, KVK, extension, SHGs, co-operatives and NEP 2020. */

const t = (en, bn) => ({ en, bn });
const item = (ten, tbn, en, bn, sec) => ({ title: t(ten, tbn), body: t(en, bn), ...(sec && { approx_time_saved_sec: sec }) });
const sheet = (topic, title, overview, derivation_rules, speed_tricks, common_traps) => ({ subject: 'agriculture', topic, title, overview, formulas: [], derivation_rules, speed_tricks, common_traps });
/** The same table with an English or Bengali heading row. */
const table = (head, rows) => t(...[[head[0], 1, 2], [head[1], 3, 4]].map(([h, a, b]) => `| ${h[0]} | ${h[1]} |\n|---|---|\n${rows.map((r) => `| ${r[a - 1]} | ${r[b - 1]} |`).join('\n')}`));
/** rows: [key en, value en, key bn, value bn] */
const tableItem = (ten, tbn, head, rows) => ({ title: t(ten, tbn), body: table(head, rows) });

module.exports = [
  sheet('ag_icar_extension', t('ICAR, KVK & Extension', 'ICAR, KVK ও কৃষি সম্প্রসারণ'),
    t('This chapter is about **who does farm research, who carries it to farmers, and who helps farmers organise**. Learn it in four groups: research and education (ICAR, DARE, NAARM, universities), extension (KVK, ATMA, old programmes, teaching methods), rural groups (SHG, co-operative, NABARD) and NEP 2020. Most questions ask a year, a place or a full form, so learn these as tables.',
      'এই অধ্যায় হল **কৃষি গবেষণা কে করে, কৃষকের কাছে কে পৌঁছে দেয়, আর কৃষকদের সংগঠিত হতে কে সাহায্য করে** তা নিয়ে। চারটি ভাগে পড়ো: গবেষণা ও শিক্ষা (ICAR, DARE, NAARM, বিশ্ববিদ্যালয়), সম্প্রসারণ (extension: KVK, ATMA, পুরনো কর্মসূচি, শেখানোর পদ্ধতি), গ্রামীণ গোষ্ঠী (SHG, সমবায়, NABARD) আর NEP 2020। বেশিরভাগ প্রশ্নে সাল, জায়গা বা পুরো নাম চাওয়া হয়, তাই table করে মনে রাখো।'),
    [
      tableItem('Research bodies', 'গবেষণা সংস্থা', [['Body', 'Key facts'], ['সংস্থা', 'মূল তথ্য']], [
        ['ICAR', '16 July 1929; New Delhi; society under the 1860 Act; on the Royal Commission on Agriculture report; old name Imperial Council of Agricultural Research', 'ICAR', '16 জুলাই 1929; নতুন দিল্লি; 1860-এর আইনে নথিভুক্ত society; Royal Commission on Agriculture-এর রিপোর্টে; আগের নাম Imperial Council of Agricultural Research'],
        ['DARE', 'December 1973; ICAR works under it', 'DARE', 'ডিসেম্বর 1973; ICAR এর অধীনে'],
        ['ASRB', '1973; recruits ICAR scientists; attached office of DARE since 2018', 'ASRB', '1973; ICAR-এর বিজ্ঞানী নিয়োগ; 2018 থেকে DARE-এর সংযুক্ত দপ্তর'],
        ['NAARM', 'Hyderabad, 1976; research and education management', 'NAARM', 'হায়দরাবাদ, 1976; গবেষণা ও শিক্ষা পরিচালনা'],
        ['IARI', 'Began 1905 at Pusa, Bihar; moved to Delhi in 1936 after the 1934 earthquake', 'IARI', '1905 সালে বিহারের পুসায় শুরু; 1934-এর ভূমিকম্পের পর 1936-এ দিল্লিতে'],
        ['First agricultural university', 'Pantnagar, 1960; American land-grant model; dedicated by Nehru', 'প্রথম কৃষি বিশ্ববিদ্যালয়', 'পন্তনগর, 1960; আমেরিকার land-grant মডেল; নেহরু উৎসর্গ করেন'],
        ['Central Agricultural University', 'Imphal; Act of 1992', 'Central Agricultural University', 'ইম্ফল; 1992-এর আইন'],
      ]),
      tableItem('ICAR institutes and places', 'ICAR প্রতিষ্ঠান ও জায়গা', [['Institute', 'Place'], ['প্রতিষ্ঠান', 'জায়গা']], [
        ['IARI (deemed university)', 'New Delhi', 'IARI (deemed university)', 'নতুন দিল্লি'],
        ['IVRI, veterinary (deemed)', 'Izatnagar', 'IVRI, পশুচিকিৎসা (deemed)', 'ইজ্জতনগর'],
        ['NDRI, dairy (deemed)', 'Karnal', 'NDRI, দুগ্ধ (deemed)', 'কর্নাল'],
        ['CIFE, fisheries education (deemed)', 'Mumbai', 'CIFE, মৎস্য শিক্ষা (deemed)', 'মুম্বই'],
        ['Rice (NRRI)', 'Cuttack', 'ধান (NRRI)', 'কটক'],
        ['Jute and allied fibres (CRIJAF)', 'Barrackpore', 'পাট (CRIJAF)', 'ব্যারাকপুর'],
        ['Soil salinity (CSSRI)', 'Karnal', 'মাটির লবণতা (CSSRI)', 'কর্নাল'],
        ['Arid zone (CAZRI)', 'Jodhpur', 'শুষ্ক অঞ্চল (CAZRI)', 'যোধপুর'],
        ['Dryland agriculture (CRIDA)', 'Hyderabad', 'শুষ্ক জমির কৃষি (CRIDA)', 'হায়দরাবাদ'],
        ['Potato (CPRI)', 'Shimla', 'আলু (CPRI)', 'শিমলা'],
        ['Pulses / Sugarcane / Vegetable', 'Kanpur / Lucknow / Varanasi', 'ডাল / আখ / সবজি', 'কানপুর / লখনউ / বারাণসী'],
        ['Marine fisheries (CMFRI)', 'Kochi', 'সামুদ্রিক মৎস্য (CMFRI)', 'কোচি'],
        ['Plant genetic resources (NBPGR)', 'New Delhi', 'উদ্ভিদ জিন সম্পদ (NBPGR)', 'নতুন দিল্লি'],
      ]),
      item('KVK and ATARI', 'KVK ও ATARI',
        '**KVK mandate:** assessment, refinement and demonstration of technology.\n- **On-farm testing (OFT):** is the technology right for this area?\n- **Front line demonstration (FLD):** how much can it produce on farmers\' fields?\n- Training of farmers and extension workers; a knowledge centre for the district.\n\n**Host:** state agricultural university, ICAR institute, NGO or government department. A Scientific Advisory Committee guides each KVK.\n\n**ATARI** (Agricultural Technology Application Research Institute) monitors KVKs zone by zone. West Bengal is in Zone V, Kolkata.',
        '**KVK-র দায়িত্ব:** প্রযুক্তি যাচাই (assessment), উন্নত করা (refinement) ও প্রদর্শন (demonstration)।\n- **On-farm testing (OFT):** প্রযুক্তিটি এই এলাকার উপযোগী কি?\n- **Front line demonstration (FLD):** কৃষকের জমিতে এতে কত ফলন সম্ভব?\n- কৃষক ও সম্প্রসারণ কর্মীদের প্রশিক্ষণ; জেলার জ্ঞানকেন্দ্র।\n\n**পরিচালক (host):** রাজ্য কৃষি বিশ্ববিদ্যালয়, ICAR প্রতিষ্ঠান, NGO বা সরকারি দপ্তর। প্রতিটি KVK-কে Scientific Advisory Committee দিশা দেয়।\n\n**ATARI** (Agricultural Technology Application Research Institute) অঞ্চল ধরে KVK তদারক করে। পশ্চিমবঙ্গ Zone V, কলকাতার অধীনে।'),
      tableItem('Extension history', 'সম্প্রসারণের ইতিহাস', [['Programme', 'Remember'], ['কর্মসূচি', 'মনে রাখো']], [
        ['Sriniketan', 'Rabindranath Tagore', 'শ্রীনিকেতন', 'রবীন্দ্রনাথ ঠাকুর'],
        ['Gurgaon / Marthandam', 'F.L. Brayne / Spencer Hatch', 'গুরগাঁও / মার্তান্ডম', 'F.L. Brayne / Spencer Hatch'],
        ['Etawah 1948 / Nilokheri 1948', 'Albert Mayer / S.K. Dey (displaced persons)', 'এটাওয়া 1948 / নীলোখেরি 1948', 'Albert Mayer / S.K. Dey (উদ্বাস্তু)'],
        ['CDP, 2 October 1952', 'Gram Sevak at village level', 'CDP, 2 অক্টোবর 1952', 'গ্রাম স্তরে গ্রাম সেবক'],
        ['NES, 1953', 'Areas outside CDP', 'NES, 1953', 'CDP-র বাইরের এলাকা'],
        ['Balvantray Mehta team, 1957', 'Panchayati Raj', 'বলবন্ত রায় মেহতা দল, 1957', 'পঞ্চায়েতি রাজ'],
        ['IADP, 1960', 'Package programme; high potential districts', 'IADP, 1960', 'Package programme; বেশি সম্ভাবনার জেলা'],
        ['HYVP, 1966', 'Green Revolution', 'HYVP, 1966', 'সবুজ বিপ্লব'],
        ['T and V', 'Daniel Benor; visit once a fortnight; contact farmers', 'T and V', 'Daniel Benor; পনেরো দিনে একবার সফর; contact farmer'],
        ['Broad Based Extension', 'Crops plus allied activities', 'Broad Based Extension', 'ফসলের সঙ্গে সহযোগী কাজ'],
        ['ATMA', 'District society; piloted under NATP', 'ATMA', 'জেলা স্তরের society; NATP-তে পরীক্ষামূলক শুরু'],
      ]),
      item('Teaching methods and adoption', 'শেখানোর পদ্ধতি ও গ্রহণ',
        '- **Individual:** farm and home visit, office call, personal letter\n- **Group:** method and result demonstration, meeting, field trip\n- **Mass:** radio, television, leaflet, exhibition\n\n**Result demonstration** shows the final benefit; **method demonstration** shows how to do a job.\n\n**Adoption stages:** Awareness, Interest, Evaluation, Trial, Adoption.\n**Innovation-decision:** Knowledge, Persuasion, Decision, Implementation, Confirmation.\n**Adopters:** Innovators 2.5%, Early adopters 13.5% (most opinion leaders), Early majority 34%, Late majority 34%, Laggards 16%.\n\n**Trialability** = can be tried on a small scale.\n\n**Extension** means stretching education out. It teaches people how to think, not what to think. Its process: situation, objectives, teaching, evaluation, reconsideration.\n\n**Indigenous knowledge:** built by a community through experience; it keeps changing.',
        '- **ব্যক্তিগত:** খামার ও বাড়িতে যাওয়া, অফিসে সাক্ষাৎ, ব্যক্তিগত চিঠি\n- **দলগত:** method ও result demonstration, সভা, মাঠ ভ্রমণ\n- **গণ:** রেডিও, টেলিভিশন, leaflet, প্রদর্শনী\n\n**Result demonstration** শেষ উপকার দেখায়; **method demonstration** কাজটি কীভাবে করতে হয় দেখায়।\n\n**Adoption-এর ধাপ:** Awareness, Interest, Evaluation, Trial, Adoption।\n**Innovation-decision:** Knowledge, Persuasion, Decision, Implementation, Confirmation।\n**গ্রহণকারী:** Innovator 2.5%, Early adopter 13.5% (সবচেয়ে বেশি মতামত-নেতা), Early majority 34%, Late majority 34%, Laggard 16%।\n\n**Trialability** = অল্প পরিসরে পরখ করা যায়।\n\n**Extension** মানে শিক্ষাকে বাইরে ছড়িয়ে দেওয়া। এটি শেখায় কীভাবে ভাবতে হয়, কী ভাবতে হবে তা নয়। প্রক্রিয়া: পরিস্থিতি, উদ্দেশ্য, শিক্ষাদান, মূল্যায়ন, পুনর্বিবেচনা।\n\n**দেশজ জ্ঞান:** অভিজ্ঞতা থেকে সমাজের গড়া জ্ঞান; এটি বদলাতে থাকে।'),
      item('SHG and co-operatives', 'SHG ও সমবায়',
        '**DAY-NRLM** (Ministry of Rural Development): NRLM from April 2013 in place of SGSY. Women SHG of **10-20** members (5 in special cases). **Panchasutra:** regular meetings, savings, inter-lending, repayment, books. Unregistered groups can open savings accounts. Savings to loan ratio **1:1 to 1:4**. NGOs can act as Project Implementing Agencies in watershed work.\n\n**Co-operative:** voluntary, democratic; one member one vote in a primary society. **Seven principles:** open membership; democratic control; economic participation; autonomy; education; cooperation among cooperatives; concern for community.\n\n- **1904:** first Act, credit only; **1912:** non-credit societies too\n- Short-term credit: PACS (village), Central Co-operative Bank (district), State Co-operative Bank\n- **NCDC:** 1963; **NDDB:** 1965; **NABARD:** 12 July 1982 (B. Sivaraman committee)\n- **IFFCO:** Indian Farmers Fertiliser Cooperative Limited',
        '**DAY-NRLM** (গ্রামোন্নয়ন মন্ত্রক): SGSY-র জায়গায় এপ্রিল 2013 থেকে NRLM। মহিলা SHG-তে **10-20** জন (বিশেষ ক্ষেত্রে 5)। **পঞ্চসূত্র:** নিয়মিত সভা, সঞ্চয়, নিজেদের মধ্যে ঋণ, ঋণ শোধ, হিসাবের খাতা। নথিভুক্ত না হলেও savings account খোলা যায়। সঞ্চয়-ঋণ অনুপাত **1:1 থেকে 1:4**। watershed কাজে NGO, Project Implementing Agency হতে পারে।\n\n**সমবায়:** স্বেচ্ছামূলক, গণতান্ত্রিক; প্রাথমিক সমিতিতে এক সদস্য এক ভোট। **সাতটি নীতি:** খোলা সদস্যপদ; গণতান্ত্রিক নিয়ন্ত্রণ; আর্থিক অংশগ্রহণ; স্বাধীনতা; শিক্ষা; সমবায়ে সহযোগিতা; সমাজের প্রতি দায়।\n\n- **1904:** প্রথম আইন, শুধু ঋণ; **1912:** ঋণ ছাড়া অন্য সমিতিও\n- স্বল্পমেয়াদি ঋণ: PACS (গ্রাম), Central Co-operative Bank (জেলা), State Co-operative Bank\n- **NCDC:** 1963; **NDDB:** 1965; **NABARD:** 12 জুলাই 1982 (বি. শিবরামন কমিটি)\n- **IFFCO:** Indian Farmers Fertiliser Cooperative Limited'),
      tableItem('NEP 2020', 'নতুন শিক্ষানীতি (NEP) 2020', [['Point', 'Fact'], ['বিষয়', 'তথ্য']], [
        ['School structure', '5+3+3+4, ages 3 to 18', 'স্কুল কাঠামো', '5+3+3+4, বয়স 3 থেকে 18'],
        ['Stages', 'Foundational (to Class 2), Preparatory (3-5), Middle (6-8), Secondary (9-12)', 'স্তর', 'Foundational (শ্রেণি 2 পর্যন্ত), Preparatory (3-5), Middle (6-8), Secondary (9-12)'],
        ['School enrolment', '100% by 2030', 'স্কুলে ভর্তি', '2030-এর মধ্যে 100%'],
        ['Higher education GER', '50% by 2035', 'উচ্চশিক্ষায় GER', '2035-এর মধ্যে 50%'],
        ['Public spending', '6% of GDP', 'সরকারি ব্যয়', 'GDP-র 6%'],
        ['New items', 'Academic Bank of Credit, PARAKH (assessment); M.Phil. ends', 'নতুন বিষয়', 'Academic Bank of Credit, PARAKH (মূল্যায়ন); M.Phil. বন্ধ'],
        ['Agricultural education', 'Under 1% of enrolment; to be revived; universities to be multidisciplinary; Agricultural Technology Parks', 'কৃষি শিক্ষা', 'ভর্তির 1%-এরও কম; পুনরুজ্জীবন; বিশ্ববিদ্যালয় বহুবিষয়ক হবে; Agricultural Technology Park'],
      ]),
    ],
    [
      item('Four deemed universities', 'চারটি deemed university',
        'Think **crop, animal, milk, fish**: IARI, IVRI, NDRI, CIFE.',
        'মনে করো **ফসল, পশু, দুধ, মাছ**: IARI, IVRI, NDRI, CIFE।', 8),
      item('OFT or FLD?', 'OFT না FLD?',
        'OFT **tests** (is it suitable?). FLD **shows** (how much can it give?).',
        'OFT **পরীক্ষা** করে (উপযোগী কি?)। FLD **দেখায়** (কত ফলন দিতে পারে?)।', 8),
      item('Two NEP years', 'NEP-এর দুটি সাল',
        'School comes first: **2030** for school enrolment, **2035** for higher education.',
        'স্কুল আগে: স্কুলে ভর্তি **2030**, উচ্চশিক্ষা **2035**।', 5),
      item('Adopter shares', 'গ্রহণকারীর ভাগ',
        '2.5, 13.5, 34, 34, 16. The five add up to 100.',
        '2.5, 13.5, 34, 34, 16। পাঁচটি যোগ করলে 100।', 8),
    ],
    [
      t('**Imperial Council** of Agricultural Research is the old name of ICAR. **Imperial Institute** of Agricultural Research is an old name of IARI.', '**Imperial Council** of Agricultural Research হল ICAR-এর পুরনো নাম। **Imperial Institute** of Agricultural Research হল IARI-র পুরনো নাম।'),
      t('**ATMA** works for a district; **ATARI** works for a zone of KVKs. Do not mix them.', '**ATMA** জেলার জন্য; **ATARI** একটি অঞ্চলের KVK-দের জন্য। গুলিয়ে ফেলো না।'),
      t('**2 October 1952** is the Community Development Programme; **2 October 1953** is the National Extension Service.', '**2 অক্টোবর 1952** হল Community Development Programme; **2 অক্টোবর 1953** হল National Extension Service।'),
      t('In a co-operative, more shares do not give more votes in a primary society.', 'প্রাথমিক সমবায়ে বেশি share থাকলেও বেশি ভোট হয় না।'),
    ]),
];
