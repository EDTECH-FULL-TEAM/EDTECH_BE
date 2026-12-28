'use strict';

/** Concept sheet: poultry, ducks, goats and sheep, bees, fisheries (General Agriculture). */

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
    topic: 'ag_poultry_fish',
    title: t('Poultry, Goats, Bees & Fish', 'মুরগি, ছাগল, মৌমাছি ও মাছ'),
    overview: t(
      'This chapter covers small livestock and fisheries. Questions mostly ask you to **match a name with one fact**: a breed with its use or home place, a disease with its cause or sign, a bee with its work, a fish with the pond layer where it feeds. Learn the tables below first, then the few numbers (incubation days, gestation, stocking ducks, EEZ area).',
      'এই অধ্যায়ে ছোট প্রাণী পালন ও মৎস্য আছে। বেশিরভাগ প্রশ্নে **একটি নামের সঙ্গে একটি তথ্য মেলাতে** হয়: জাতের সঙ্গে ব্যবহার বা আদি স্থান, রোগের সঙ্গে কারণ বা লক্ষণ, মৌমাছির সঙ্গে কাজ, মাছের সঙ্গে পুকুরের খাবার স্তর। আগে নিচের টেবিলগুলো শেখো, তারপর অল্প কিছু সংখ্যা (ডিম ফোটার দিন, গর্ভকাল, হাঁসের সংখ্যা, EEZ-এর আয়তন)।',
    ),
    formulas: [],
    derivation_rules: [
      table('Chicken breeds', 'মুরগির জাত', ['Breed', 'Remember'], ['জাত', 'মনে রাখো'], [
        [['White Leghorn', 'most popular egg breed (Mediterranean; also Minorca, Ancona)'], ['White Leghorn', 'ডিমের সবচেয়ে জনপ্রিয় জাত (Mediterranean; Minorca, Ancona-ও)']],
        [['Rhode Island Red', 'dual purpose (egg and meat)'], ['Rhode Island Red', 'ডিম ও মাংস দুই কাজের']],
        [['Cornish', 'meat type'], ['Cornish', 'মাংসের জাত']],
        [['Aseel', 'Indian; fighting and meat'], ['Aseel', 'ভারতীয়; লড়াই ও মাংস']],
        [['Kadaknath', 'Indian; black flesh (melanin)'], ['Kadaknath', 'ভারতীয়; কালো মাংস (melanin)']],
        [['Asiatic class', 'large, feathered shanks, poor layers'], ['Asiatic class', 'বড়, পায়ে পালক, ডিম কম']],
      ]),
      item('Rearing chicks, layers and broilers', 'বাচ্চা, layer ও broiler পালন',
        '- **Brooding:** warmth for chicks; 90-95 °F in week 1, then about 5 °F less each week. Huddling under the heat = cold.\n- **Brooder guard** keeps chicks near the heat.\n- **Stages:** chick 0-8, grower 9-20, layer 21-72 weeks. Broilers are sold at 6-8 weeks.\n- **Broiler feed:** pre-starter, starter, finisher.\n- **Layer:** 16 hours light; 2 sq. ft floor in deep litter.\n- **House:** long axis east-west. **Litter:** bad above 30% moisture; forms B2 and B12.\n- **Restricted feeding** of pullets stops fattening and early maturity. **Debeaking** stops cannibalism. **All-in all-out:** one batch at a time.',
        '- **Brooding:** বাচ্চাকে তাপ দেওয়া; প্রথম সপ্তাহে 90-95 °F, পরে প্রতি সপ্তাহে প্রায় 5 °F কম। তাপের নিচে গাদাগাদি = ঠান্ডা লাগছে।\n- **Brooder guard** বাচ্চাকে তাপের কাছে রাখে।\n- **পর্যায়:** chick 0-8, grower 9-20, layer 21-72 সপ্তাহ। ব্রয়লার বিক্রি 6-8 সপ্তাহে।\n- **ব্রয়লারের খাবার:** pre-starter, starter, finisher।\n- **Layer:** 16 ঘণ্টা আলো; deep litter-এ 2 বর্গফুট।\n- **ঘর:** লম্বা দিক পূর্ব-পশ্চিমে। **Litter:** আর্দ্রতা 30%-এর বেশি হলে খারাপ; B2 ও B12 তৈরি হয়।\n- pullet-কে **মাপা খাবার** দিলে মোটা হয় না ও আগে পরিণত হয় না। **Debeaking** ঠোকরানো থামায়। **All-in all-out:** একসময়ে একটি ব্যাচ।'),
      item('Eggs and incubation', 'ডিম ও incubation',
        'Days to hatch: quail 17-18, **chicken 21**, **duck 28**, turkey 28, Muscovy duck 33-35.\n\n**Candling** = checking eggs against light. **Turning** stops the embryo sticking to the membranes.\n\nNames: young turkey = poult; male duck = drake.',
        'ডিম ফোটার দিন: কোয়েল 17-18, **মুরগি 21**, **হাঁস 28**, টার্কি 28, Muscovy হাঁস 33-35।\n\n**Candling** = আলোর সামনে ডিম পরীক্ষা। **ডিম ঘোরালে** ভ্রূণ পর্দায় আটকায় না।\n\nনাম: টার্কির বাচ্চা = poult; পুরুষ হাঁস = drake।'),
      table('Poultry diseases', 'পোল্ট্রির রোগ', ['Disease', 'Cause and sign'], ['রোগ', 'কারণ ও লক্ষণ'], [
        [['Ranikhet (Newcastle)', 'virus'], ['Ranikhet (Newcastle)', 'ভাইরাস']],
        [['Gumboro (infectious bursal disease)', 'virus; weakens immunity'], ['Gumboro (infectious bursal disease)', 'ভাইরাস; প্রতিরোধ ক্ষমতা কমায়']],
        [['Marek\'s', 'herpes virus; one leg forward, one back'], ['Marek', 'herpes ভাইরাস; এক পা সামনে, এক পা পিছনে']],
        [['Coccidiosis', 'protozoan Eimeria; bloody droppings'], ['Coccidiosis', 'প্রোটোজোয়া Eimeria; রক্ত-পায়খানা']],
        [['Infectious coryza', 'bacterium'], ['Infectious coryza', 'ব্যাকটেরিয়া']],
      ]),
      item('Ducks, fish-duck and rice-duck', 'হাঁস, মাছ-হাঁস ও ধান-হাঁস',
        '- **Khaki Campbell:** eggs (about 300 a year). **White Pekin:** meat. **Indian:** Sylhet Mete, Nageswari.\n- Eggs are laid at night or early morning. Swimming water is not essential; drinkers must be deep. Wet mash is easier to swallow.\n- **Duck plague:** virus, vaccine. **Duck cholera:** bacterium *Pasteurella*. **Aflatoxin:** mouldy feed (*Aspergillus*).\n- **Fish-duck:** 200-300 ducks per hectare manure the pond, aerate the water, need no extra land.\n- **Rice-duck:** ducks eat insects and snails in the field.',
        '- **Khaki Campbell:** ডিম (বছরে প্রায় 300)। **White Pekin:** মাংস। **দেশি:** Sylhet Mete, Nageswari।\n- ডিম পাড়ে রাতে বা ভোরে। সাঁতারের জল জরুরি নয়; পানপাত্র গভীর হওয়া চাই। ভেজা mash গিলতে সহজ।\n- **Duck plague:** ভাইরাস, টিকা আছে। **Duck cholera:** *Pasteurella* ব্যাকটেরিয়া। **Aflatoxin:** ছত্রাকধরা খাবার (*Aspergillus*)।\n- **মাছ-হাঁস:** হেক্টরে 200-300 হাঁস পুকুরে সার ও বাতাস জোগায়, বাড়তি জমি লাগে না।\n- **ধান-হাঁস:** হাঁস খেতের পোকা ও শামুক খায়।'),
      table('Goat and sheep breeds', 'ছাগল ও ভেড়ার জাত', ['Breed', 'Home place or use'], ['জাত', 'আদি স্থান বা ব্যবহার'], [
        [['Jamunapari goat', 'Etawah, Uttar Pradesh'], ['Jamunapari ছাগল', 'Etawah, উত্তরপ্রদেশ']],
        [['Beetal goat', 'Punjab, milk'], ['Beetal ছাগল', 'পাঞ্জাব, দুধ']],
        [['Barbari goat', 'small, stall fed'], ['Barbari ছাগল', 'ছোট, বেঁধে খাওয়ানো যায়']],
        [['Himalayan goats', 'pashmina'], ['হিমালয়ের ছাগল', 'pashmina']],
        [['Angora goat', 'mohair (from Turkey)'], ['Angora ছাগল', 'mohair (তুরস্কের)']],
        [['Saanen; Anglo-Nubian', 'Switzerland; "Jersey cow of goat world"'], ['Saanen; Anglo-Nubian', 'সুইজারল্যান্ড; "ছাগল জগতের Jersey গরু"']],
        [['Merino sheep', 'Spain, fine wool'], ['Merino ভেড়া', 'স্পেন, সূক্ষ্ম পশম']],
        [['Corriedale sheep', 'New Zealand, wool and meat'], ['Corriedale ভেড়া', 'নিউজিল্যান্ড, পশম ও মাংস']],
        [['Mandya; Nellore sheep', 'Karnataka; Andhra Pradesh'], ['Mandya; Nellore ভেড়া', 'কর্ণাটক; অন্ধ্রপ্রদেশ']],
        [['Hissardale sheep', 'Bikaneri × Merino'], ['Hissardale ভেড়া', 'Bikaneri × Merino']],
      ]),
      item('Goat and sheep care', 'ছাগল-ভেড়ার যত্ন',
        '- Goat gestation: about **5 months** (145-156 days).\n- **PPR** = Peste des Petits Ruminants, a **virus** disease; a vaccine prevents it.\n- **Brucellosis:** late abortion; spreads to people.\n- **Enterotoxaemia:** vaccinate before the monsoon.\n- Do not graze on dewy grass (bloat).\n- **Flushing:** extra feed a few weeks before mating.',
        '- ছাগলের গর্ভকাল প্রায় **5 মাস** (145-156 দিন)।\n- **PPR** = Peste des Petits Ruminants, **ভাইরাস** রোগ; টিকায় আটকায়।\n- **Brucellosis:** শেষদিকে গর্ভপাত; মানুষেও ছড়ায়।\n- **Enterotoxaemia:** বর্ষার আগে টিকা।\n- শিশিরভেজা ঘাসে চরাবে না (পেট ফাঁপে)।\n- **Flushing:** প্রজননের কয়েক সপ্তাহ আগে বাড়তি খাবার।'),
      item('Bee keeping', 'মৌমাছি পালন (apiculture)',
        '- **Species:** *Apis dorsata* (biggest, rock bee), *A. florea* (smallest), *A. cerana indica* (Indian hive bee), *A. mellifera* (Italian, brought in).\n- **Queen:** lays eggs; reared on royal jelly. **Worker:** sterile female; makes wax. **Drone:** male, from an unfertilised egg.\n- **Hive:** brood chamber (young), super (honey), queen excluder (queen stays below). "Bee space": Langstroth.\n- **Tools:** smoker calms bees; honey extractor uses centrifugal force.\n- Cut new queen cells to stop **swarming**; give sugar syrup in the dearth period. Honey is mainly fructose and glucose.',
        '- **প্রজাতি:** *Apis dorsata* (সবচেয়ে বড়), *A. florea* (সবচেয়ে ছোট), *A. cerana indica* (ভারতীয়), *A. mellifera* (ইতালীয়, বাইরে থেকে আনা)।\n- **রানি:** ডিম পাড়ে; royal jelly খেয়ে বড় হয়। **কর্মী:** বন্ধ্যা স্ত্রী; মোম বানায়। **Drone:** পুরুষ, অনিষিক্ত ডিম থেকে।\n- **বাক্স:** brood কক্ষ (বাচ্চা), super (মধু), queen excluder (রানি নিচে থাকে)। "Bee space": Langstroth।\n- **যন্ত্র:** smoker শান্ত করে; honey extractor অপকেন্দ্র বলে চলে।\n- নতুন রানি-কোষ ছাঁটলে **swarming** থামে; ফুল কম থাকলে চিনির রস। মধুতে মূলত fructose ও glucose।'),
      table('Carps and their pond layer', 'কার্প ও পুকুরের স্তর', ['Fish', 'Layer and food'], ['মাছ', 'স্তর ও খাবার'], [
        [['Catla (Indian)', 'surface, zooplankton'], ['কাতলা (ভারতীয়)', 'উপরে, প্রাণিকণা']],
        [['Rohu (Indian)', 'column (middle)'], ['রুই (ভারতীয়)', 'মাঝের স্তর']],
        [['Mrigal (Indian)', 'bottom, detritus'], ['মৃগেল (ভারতীয়)', 'তলা, পচা জৈব পদার্থ']],
        [['Silver carp (exotic)', 'surface, phytoplankton'], ['সিলভার কার্প (বিদেশি)', 'উপরে, উদ্ভিদকণা']],
        [['Grass carp (exotic)', 'water weeds'], ['গ্রাস কার্প (বিদেশি)', 'জলজ আগাছা']],
        [['Common carp (exotic)', 'bottom'], ['কমন কার্প (বিদেশি)', 'তলা']],
      ]),
      item('Pond and fish resources', 'পুকুর ও মৎস্য সম্পদ',
        '- **Ponds in order:** nursery (spawn to fry), rearing (fry to fingerling), stocking.\n- **Mahua oil cake** kills unwanted fish; **lime** raises pH.\n- **Composite culture:** fish of different layers together. **Eco-hatchery:** circular water like a river.\n- **Golda** = giant freshwater prawn, *Macrobrachium rosenbergii*. **Chilika:** brackish lagoon.\n- **Sea:** EEZ about 2.02 million sq km. Pelagic = open water; demersal = near the bottom. Oil sardine and mackerel are major catches; shrimp earns most in exports.\n- **Blue Revolution** = fish. **PMMSY** (2020) = fisheries. **CMFRI:** Kochi; **CIFA:** Bhubaneswar.',
        '- **পুকুরের ক্রম:** nursery (spawn থেকে fry), rearing (fry থেকে fingerling), stocking।\n- **মহুয়া খৈল** অবাঞ্ছিত মাছ মারে; **চুন** pH বাড়ায়।\n- **মিশ্র চাষ:** আলাদা স্তরের মাছ একসঙ্গে। **Eco-hatchery:** নদীর মতো গোল স্রোত।\n- **গলদা** = *Macrobrachium rosenbergii*। **চিল্কা:** আধা-নোনা উপহ্রদ।\n- **সমুদ্র:** EEZ প্রায় 20.2 লক্ষ বর্গ কিমি। Pelagic = খোলা জল; demersal = তলার কাছে। Oil sardine ও mackerel প্রধান মাছ; রপ্তানি আয়ে চিংড়ি সবার আগে।\n- **নীল বিপ্লব** = মাছ। **PMMSY** (2020) = মৎস্য। **CMFRI:** কোচি; **CIFA:** ভুবনেশ্বর।'),
    ],
    speed_tricks: [
      item('Surface, middle, bottom', 'উপর, মাঝ, তলা', 'Say **C-R-M** from top to bottom: Catla, Rohu, Mrigal.', 'উপর থেকে নিচে বলো **কা-রু-মৃ**: কাতলা, রুই, মৃগেল।', 10),
      item('21 and 28', '21 আর 28', 'Chicken 3 weeks, duck 4 weeks, goat 5 months.', 'মুরগি 3 সপ্তাহ, হাঁস 4 সপ্তাহ, ছাগল 5 মাস।', 8),
      item('Cause by group', 'কারণ অনুযায়ী ভাগ', 'Ranikhet, Gumboro, Marek, PPR, duck plague = **virus**. Coryza, duck cholera, brucellosis = **bacteria**. Coccidiosis = **protozoan**.', 'Ranikhet, Gumboro, Marek, PPR, duck plague = **ভাইরাস**। Coryza, duck cholera, brucellosis = **ব্যাকটেরিয়া**। Coccidiosis = **প্রোটোজোয়া**।', 15),
    ],
    common_traps: [
      t('**Silver carp, grass carp and common carp are exotic**, not Indian major carps.', '**Silver carp, grass carp ও common carp বিদেশি**, ভারতীয় major carp নয়।'),
      t('A **drone** comes from an unfertilised egg; a worker and a queen come from fertilised eggs.', '**Drone** হয় অনিষিক্ত ডিম থেকে; কর্মী ও রানি নিষিক্ত ডিম থেকে।'),
      t('**Mohair** comes from the Angora **goat**; **pashmina** from Himalayan goats. Neither is sheep wool.', '**Mohair** আসে Angora **ছাগল** থেকে; **pashmina** হিমালয়ের ছাগল থেকে। কোনোটিই ভেড়ার পশম নয়।'),
      t('**Apiculture** is bees, **sericulture** silkworms, **pisciculture** fish.', '**Apiculture** মৌমাছি, **sericulture** রেশম পোকা, **pisciculture** মাছ।'),
    ],
  },
];
