// Blind evaluation set (final) for the short-report checker.
module.exports = {
  REPORTS: [
    {
      id: 'R76', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Chinsurah', date: '4 February' },
      points: [
        { en: 'cyber crime awareness programme', keys: [['cyber'], ['aware*']], w: 'what' },
        { en: 'at the district library', keys: [['district library']], w: 'where' },
        { en: 'on Saturday', keys: [['saturday']], w: 'when' },
        { en: 'organised by the police', keys: [['police']], w: 'who' },
        { en: 'online fraud cases have increased', keys: [['fraud*', 'cheat*']], w: 'why' },
        { en: 'people told never to share OTP', keys: [['otp', 'one-time password*']], w: 'how' },
      ],
      text: `Police Warn People Against Cyber Crime
By a Staff Correspondent

Chinsurah, 4 February: A cyber crime awareness programme was organised by the police at the district library on Saturday.

Officers said that cases of online fraud had increased sharply in the district. Many of the victims are retired people who do not know how such cheats work. A sub-inspector showed the audience some messages that looked like real bank alerts.

"A bank never asks for your OTP or PIN," he said. He advised people never to share these numbers with anyone and to inform the police at once if money was taken from their accounts. About a hundred people, including shopkeepers, students and homemakers, attended the programme.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R77', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Principal, Raiganj Polytechnic', from: 'The Hostel Superintendent', date: '8 March 2026' },
      points: [
        { en: 'fire in the hostel kitchen', keys: [['fire'], ['kitchen']], w: 'what' },
        { en: 'on 7 March', keys: [['7 march', '7th march']], w: 'when' },
        { en: 'gas pipe was leaking', keys: [['gas'], ['leak*']], w: 'why' },
        { en: 'cook burnt his hand', keys: [['cook'], ['hand']], w: 'who' },
        { en: 'students used sand and an extinguisher', keys: [['sand'], ['extinguisher*']], w: 'how' },
        { en: 'new gas pipe needed', keys: [['new'], ['pipe*']], w: null },
      ],
      text: `To
The Principal, Raiganj Polytechnic

Date: 8 March 2026

Sir,

I beg to report that a fire was broke out in the kitchen of our boys' hostel on 7 March at about 8 p.m.

The cook was preparing dinner when he notice flames near the cylinder. The gas pipe was old and it was leaking since morning. He tried to close the regulator and burnt his right hand. Some students run to the kitchen and controlled the fire with sand and an extinguisher. Luckily, none of the boarders were injured, but some utensil and a sack of rice were damaged.

The cook has been taken to the hospital. I request you to kindly arrange a new gas pipe and to check all the equipments of the kitchen.

Yours faithfully,
B. Sarkar
Hostel Superintendent`,
      structure: ['no_subject'],
      grammar: [
        { wrong: 'was broke out', right: 'broke out', type: 'verb_form' },
        { wrong: 'he notice flames', right: 'he noticed flames', type: 'tense' },
        { wrong: 'it was leaking since morning', right: 'it had been leaking since morning', type: 'tense' },
        { wrong: 'students run', right: 'students ran', type: 'tense' },
        { wrong: 'some utensil', right: 'some utensils', type: 'plural' },
        { wrong: 'all the equipments', right: 'all the equipment', type: 'uncountable' },
      ],
    },
    {
      id: 'R78', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Memari', date: '16 March' },
      points: [
        { en: 'hailstorm damaged crops', keys: [['hail*'], ['crop*', 'potato*', 'paddy']], w: 'what' },
        { en: 'in Satgachhia and nearby villages', keys: [['satgachhia']], w: 'where' },
        { en: 'on Sunday afternoon', keys: [['sunday']], w: 'when' },
        { en: 'potato and vegetable farmers hit', keys: [['potato*'], ['farmer*']], w: 'who' },
        { en: 'farmers had taken loans', keys: [['loan*']], w: null },
        { en: 'agriculture officer to survey the fields', keys: [['survey*']], w: 'how' },
      ],
      text: `Memari, 16 March: A heavy hailstorm damaged standing crops in Satgachhia and nearby villages on Sunday afternoon.

The storm continued for almost twenty minute. Potato and vegetable farmers have suffered the most. Many of them had took loans from local cooperative to buy seeds and fertiliser. Now they does not know how they will repay the money.

"I have never saw such big hailstones in my life," said Nitai Ghosh, a farmer. He said that half of his field is under the water. The block agriculture officer visited the area on Monday. He told the farmers that his department would survey the fields and send a report to district office for compensation.`,
      structure: ['no_headline'],
      grammar: [
        { wrong: 'twenty minute', right: 'twenty minutes', type: 'plural' },
        { wrong: 'had took', right: 'had taken', type: 'verb_form' },
        { wrong: 'from local cooperative', right: 'from the local cooperative', type: 'article' },
        { wrong: 'they does not know', right: 'they do not know', type: 'sva' },
        { wrong: 'have never saw', right: 'have never seen', type: 'verb_form' },
        { wrong: 'under the water', right: 'under water', type: 'article' },
        { wrong: 'to district office', right: 'to the district office', type: 'article' },
      ],
    },
    {
      id: 'R79', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Executive Engineer, Public Health Engineering, Murshidabad', from: 'The Pradhan, Kandi Gram Panchayat', date: '2 May 2026' },
      points: [
        { en: 'drinking water crisis', keys: [['drinking water'], ['crisis', 'shortage', 'scarcity', 'problem']], w: 'what' },
        { en: 'in Purandarpur village', keys: [['purandarpur']], w: 'where' },
        { en: 'for the last ten days', keys: [['ten days', '10 days']], w: 'when' },
        { en: 'pump motor burnt out', keys: [['motor*']], w: 'why' },
        { en: 'women walk two kilometres', keys: [['two kilomet*', '2 km', 'two km']], w: 'who' },
        { en: 'water tanker needed', keys: [['tanker*']], w: null },
      ],
      text: `To
The Executive Engineer, Public Health Engineering, Murshidabad

Date: 2 May 2026

Subject: Report on drinking water crisis in Purandarpur

Sir,

I have the honour to report that the people of Purandarpur village are facing a severe shortage of drinking water for the last ten days.

The motor of the only pump house have been burnt out. As a result, no water is coming in the roadside taps. The tube wells of the village has also dried up due to the extreme hot. Many villagers are compelled to drinking water from a dirty pond, and several children have already fallen ill with stomach trouble. We informed about the matter to your local office, but no mechanic has come yet.

I request you to send a water tanker immediately and get the motor repair without delay.`,
      structure: ['point_missing:4', 'no_closing'],
      grammar: [
        { wrong: 'are facing a severe shortage of drinking water for the last ten days', right: 'have been facing a severe shortage of drinking water for the last ten days', type: 'tense' },
        { wrong: 'house have been', right: 'house has been', type: 'sva' },
        { wrong: 'coming in the roadside taps', right: 'coming from the roadside taps', type: 'preposition' },
        { wrong: 'village has also', right: 'village have also', type: 'sva' },
        { wrong: 'extreme hot', right: 'extreme heat', type: 'other' },
        { wrong: 'compelled to drinking', right: 'compelled to drink', type: 'verb_form' },
        { wrong: 'informed about the matter to your local office', right: 'informed your local office about the matter', type: 'preposition' },
        { wrong: 'get the motor repair', right: 'get the motor repaired', type: 'verb_form' },
      ],
    },
    {
      id: 'R80', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Jhargram', date: '21 June' },
      points: [
        { en: 'child rescued from a dry well', keys: [['well'], ['rescu*', 'saved', 'pulled out']], w: 'what' },
        { en: 'at Lodhasuli', keys: [['lodhasuli']], w: 'where' },
        { en: 'on Friday', keys: [['friday']], w: 'when' },
        { en: 'five-year-old boy', keys: [['boy'], ['five', '5']], w: 'who' },
        { en: 'fell while playing', keys: [['playing']], w: 'why' },
        { en: 'fire brigade used a rope', keys: [['rope*']], w: 'how' },
      ],
      text: `Child Saved from Dry Well
By a Staff Correspondent

Jhargram, 21 June: Village life is full of dangers. Children often play in open places and their parents are busy in the fields. Old wells are found in many villages of this district and most of them has no cover.

On Friday, a five-year-old boy fell into such a well at Lodhasuli while he was playing with his friends. The well was about twenty feet deep. Hearing his cry, the neighbours gathered and inform the fire brigade. A fireman went down with the help of rope and brought the boy up after one hour of struggle.

The boy got minor injury on his legs. He is now out from danger. The villagers have decided to covering all the old wells.`,
      structure: ['weak_lead'],
      grammar: [
        { wrong: 'most of them has', right: 'most of them have', type: 'sva' },
        { wrong: 'and inform the fire brigade', right: 'and informed the fire brigade', type: 'tense' },
        { wrong: 'the help of rope', right: 'the help of a rope', type: 'article' },
        { wrong: 'got minor injury', right: 'got minor injuries', type: 'plural' },
        { wrong: 'out from danger', right: 'out of danger', type: 'preposition' },
        { wrong: 'decided to covering', right: 'decided to cover', type: 'verb_form' },
      ],
    },
    {
      id: 'R81', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Tamluk', date: '14 November' },
      points: [
        { en: 'science exhibition held', keys: [['science'], ['exhibition']], w: 'what' },
        { en: 'at Hamilton High School', keys: [['hamilton']], w: 'where' },
        { en: 'on Thursday', keys: [['thursday']], w: 'when' },
        { en: 'students from twelve schools', keys: [['twelve', '12'], ['school*']], w: 'who' },
        { en: 'District Inspector of Schools opened it', keys: [['inspector']], w: null },
        { en: 'model on saving rainwater won first prize', keys: [['rainwater', 'rain water']], w: null },
      ],
      text: `Science Exhibition Draws Large Crowd

Tamluk, 14 November: Students from twelve schools took part in a science exhibition which was held at Hamilton High School on Thursday.

The District Inspector of Schools, who opened the exhibition, said that science is best learnt by doing. More than forty models were on display, and they dealt with subjects such as solar energy, waste management and road safety.

A model that showed a cheap way of saving rainwater won the first prize. It has been made by three girls of Class IX, whose teacher helped them only with the wiring. "We have seen our village pond dry up every summer," one of them said. The exhibition remained open to parents until evening.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R82', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Sub-Divisional Officer, Kalna', from: 'The Officer-in-Charge, Kalna Police Station', date: '25 September 2026' },
      points: [
        { en: 'meeting on Durga Puja arrangements', keys: [['puja'], ['meeting', 'arrangement*']], w: 'what' },
        { en: 'at the police station', keys: [['police station']], w: 'where' },
        { en: 'on 23 September', keys: [['23 september', '23rd september']], w: 'when' },
        { en: 'members of thirty puja committees', keys: [['thirty', '30'], ['committee*']], w: 'who' },
        { en: 'loudspeakers to stop at 10 p.m.', keys: [['loudspeaker*']], w: null },
        { en: 'CCTV cameras at big pandals', keys: [['cctv', 'camera*']], w: 'how' },
      ],
      text: `To
The Sub-Divisional Officer, Kalna

Date: 25 September 2026

Subject: Report on arrangements for Durga Puja

Sir,

I wish to report that a meeting about the arrangements for Durga Puja was held at Kalna Police Station on 23 September. Members of thirty Puja committee were present at the meeting. It was decide that every committee would keep water and sand near its pandal. CCTV cameras must be installed at the big pandals, and there should be separate gates for men and woman. The committees have been asked to stop loudspeakers after 10 p.m. Extra police will be posted on the main roads for control the crowd. All the members agreed to cooperate with police. I am hopeful that the festival will pass off peaceful.

Yours faithfully,
D. Banerjee
Officer-in-Charge`,
      structure: ['one_block'],
      grammar: [
        { wrong: 'thirty Puja committee', right: 'thirty Puja committees', type: 'plural' },
        { wrong: 'It was decide', right: 'It was decided', type: 'passive' },
        { wrong: 'men and woman', right: 'men and women', type: 'plural' },
        { wrong: 'for control the crowd', right: 'to control the crowd', type: 'verb_form' },
        { wrong: 'cooperate with police', right: 'cooperate with the police', type: 'article' },
        { wrong: 'pass off peaceful', right: 'pass off peacefully', type: 'other' },
      ],
    },
    {
      id: 'R83', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Berhampore', date: '11 January' },
      points: [
        { en: 'toto driver returned a lost bag', keys: [['bag'], ['return*', 'gave back', 'handed']], w: 'what' },
        { en: 'near the bus stand', keys: [['bus stand']], w: 'where' },
        { en: 'on Wednesday', keys: [['wednesday']], w: 'when' },
        { en: 'bag belonged to a schoolteacher', keys: [['teacher*']], w: 'who' },
        { en: 'bag had cash and gold ornaments', keys: [['cash', 'money', 'rupees'], ['gold', 'ornament*', 'jewel*']], w: null },
        { en: 'police praised the driver', keys: [['prais*', 'thank*', 'honour*']], w: null },
      ],
      text: `Toto Driver Returns Bag with Cash
By a Staff Correspondent

A poor toto driver of Berhampore has showed great honesty by returning a bag full of cash and gold ornaments which a school teacher had left near the bus stand.

On Wednesday, the teacher, Mrs Rina Das, got down from his toto near the bus stand and forget her bag on the seat. The driver, Sukumar Mondal, find it an hour later. It had fifty thousands rupees and some gold ornaments. Without wasting a time, he went to the police station and deposited the bag.

The police traced the teacher from a identity card which was inside the bag. She was very happy to get back her belongings. The officer praised Sukumar for his honest.`,
      structure: ['no_dateline'],
      grammar: [
        { wrong: 'has showed', right: 'has shown', type: 'verb_form' },
        { wrong: 'and forget her bag', right: 'and forgot her bag', type: 'tense' },
        { wrong: 'Sukumar Mondal, find it', right: 'Sukumar Mondal, found it', type: 'tense' },
        { wrong: 'fifty thousands rupees', right: 'fifty thousand rupees', type: 'plural' },
        { wrong: 'wasting a time', right: 'wasting time', type: 'article' },
        { wrong: 'a identity card', right: 'an identity card', type: 'article' },
        { wrong: 'for his honest', right: 'for his honesty', type: 'other' },
      ],
    },
    {
      id: 'R84', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The District Magistrate, Uttar Dinajpur', from: 'The Block Development Officer, Itahar', date: '19 August 2026' },
      points: [
        { en: 'wooden bridge badly damaged', keys: [['bridge'], ['damag*', 'broke*', 'collapse*']], w: 'what' },
        { en: 'over the Gamari canal', keys: [['gamari']], w: 'where' },
        { en: 'on 17 August', keys: [['17 august', '17th august']], w: 'when' },
        { en: 'heavy rain and strong current', keys: [['rain*', 'current']], w: 'why' },
        { en: 'students and patients suffering', keys: [['student*'], ['patient*']], w: 'who' },
        { en: 'ferry service started', keys: [['ferry', 'boat*']], w: 'how' },
      ],
      text: `To
The District Magistrate, Uttar Dinajpur

Date: 19 August 2026

Subject: Report on damage to the bridge over the Gamari canal

Sir,

I have the honour to report that the wooden bridge over the Gamari canal was badly damaged on 17 August. Heavy rain and a strong current washed away two of its pillars.

The bridge is the only direct link between five villages and the block town. Students now have to travel twelve kilometres to reach their school, and patients are finding it difficult to get to the hospital. We have started a free ferry service, but it cannot run after dark.

The bridge has not been repaired for several years. I therefore request you to sanction funds for a concrete bridge at an early date.

Yours faithfully,
N. Roy
Block Development Officer`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R85', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Barrackpore', date: '28 December' },
      points: [
        { en: 'football final won by Young Star Club', keys: [['young star'], ['won', 'win*', 'beat*', 'defeat*', 'champion*']], w: 'what' },
        { en: 'at Sukanta stadium', keys: [['sukanta']], w: 'where' },
        { en: 'on Sunday', keys: [['sunday']], w: 'when' },
        { en: 'Rakesh Tudu scored both goals', keys: [['rakesh'], ['goal*']], w: 'who' },
        { en: 'beat Town Club by two goals to one', keys: [['town club']], w: null },
        { en: 'about three thousand spectators', keys: [['three thousand', '3000', '3,000'], ['spectator*', 'people', 'fans']], w: null },
      ],
      text: `Barrackpore, 28 December: Young Star Club has won the district football final by beating Town Club by two goals to one at Sukanta Stadium on Sunday.

About three thousand spectator watched the match. Town Club scored the first goal in the tenth minute. After that, Young Star players played more better. Rakesh Tudu, a eighteen-year-old forward, scored two goals in the second half and became the hero of the day.

I think he is the best player our town has ever produced and he must get a chance to play for a big team. The local MLA gave the trophy to the winning captain. Supporters of the club burst crackers and distributed sweets in the streets till late in night. The coach said that his boys practise hardly since last three months.`,
      structure: ['no_headline', 'opinion'],
      grammar: [
        { wrong: 'has won the district', right: 'won the district', type: 'tense' },
        { wrong: 'thousand spectator', right: 'thousand spectators', type: 'plural' },
        { wrong: 'more better', right: 'much better', type: 'other' },
        { wrong: 'a eighteen-year-old', right: 'an eighteen-year-old', type: 'article' },
        { wrong: 'till late in night', right: 'till late at night', type: 'preposition' },
        { wrong: 'practise hardly since last three months', right: 'had been practising hard for the last three months', type: 'tense' },
      ],
    },
    {
      id: 'R86', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Headmistress, Bagnan Girls High School', from: 'The Monitor, Class X', date: '6 April 2026' },
      points: [
        { en: 'visit to the rural hospital', keys: [['visit*'], ['hospital']], w: 'what' },
        { en: 'on 4 April', keys: [['4 april', '4th april']], w: 'when' },
        { en: 'twenty students', keys: [['twenty', '20'], ['student*', 'girls']], w: 'who' },
        { en: 'gave fruit to patients', keys: [['fruit*']], w: null },
        { en: 'hospital is short of beds', keys: [['bed*']], w: null },
      ],
      text: `To
The Headmistress, Bagnan Girls High School

Date: 6 April 2026

Subject: Report on our visit to the rural hospital

I want to inform you that twenty student of our class visit the rural hospital on 4 April.

We gave fruits to some patients. The hospital have very few bed, so many patients was lying on floor. The nurses was very busy. We enjoyed to talk with the old patients.

Yours obediently,
Sima Khatun`,
      structure: ['too_short', 'no_salutation'],
      grammar: [
        { wrong: 'twenty student', right: 'twenty students', type: 'plural' },
        { wrong: 'class visit the', right: 'class visited the', type: 'tense' },
        { wrong: 'hospital have', right: 'hospital has', type: 'sva' },
        { wrong: 'few bed', right: 'few beds', type: 'plural' },
        { wrong: 'patients was lying', right: 'patients were lying', type: 'sva' },
        { wrong: 'on floor', right: 'on the floor', type: 'article' },
        { wrong: 'nurses was', right: 'nurses were', type: 'sva' },
        { wrong: 'enjoyed to talk', right: 'enjoyed talking', type: 'verb_form' },
      ],
    },
    {
      id: 'R87', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Balurghat', date: '7 December' },
      points: [
        { en: 'cows stolen from farmers', keys: [['cow*', 'cattle'], ['stole*', 'theft', 'thieves']], w: 'what' },
        { en: 'at Chakbhabani village', keys: [['chakbhabani']], w: 'where' },
        { en: 'on Monday night', keys: [['monday']], w: 'when' },
        { en: 'five cows from three families', keys: [['five', '5'], ['three', '3']], w: 'who' },
        { en: 'villagers will guard at night', keys: [['guard*', 'patrol*', 'watch*']], w: 'how' },
        { en: 'police have started investigation', keys: [['police']], w: null },
      ],
      text: `Cattle Thieves Strike Village
By a Staff Correspondent

Balurghat, 7 December: Thieves stole five cows belonging to three families at Chakbhabani village on Monday night.

The owners came to know about the theft early in morning when they found the doors of their cowsheds opened. They searched the nearby fields but could not found the animals. The villagers think that the thiefs took the cows away in a van, because marks of its wheels was seen on the muddy road.

For these poor families, the cows were the only source of income. "I had bought my cow by taking loan," said a widow with tears in her eyes. The police has started an investigation. Similar thefts have took place in the area twice this winter.`,
      structure: ['point_missing:4'],
      grammar: [
        { wrong: 'early in morning', right: 'early in the morning', type: 'article' },
        { wrong: 'cowsheds opened', right: 'cowsheds open', type: 'verb_form' },
        { wrong: 'could not found', right: 'could not find', type: 'verb_form' },
        { wrong: 'thiefs', right: 'thieves', type: 'spelling' },
        { wrong: 'wheels was seen', right: 'wheels were seen', type: 'sva' },
        { wrong: 'by taking loan', right: 'by taking a loan', type: 'article' },
        { wrong: 'The police has', right: 'The police have', type: 'sva' },
        { wrong: 'have took place', right: 'have taken place', type: 'verb_form' },
      ],
    },
    {
      id: 'R88', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Headmaster, Bishnupur High School', from: 'The Secretary, Eco Club', date: '10 July 2026' },
      points: [
        { en: 'tree plantation programme', keys: [['plant*', 'sapling*']], w: 'what' },
        { en: 'along the school boundary and pond', keys: [['boundary'], ['pond']], w: 'where' },
        { en: 'on 8 July', keys: [['8 july', '8th july']], w: 'when' },
        { en: 'Forest Range Officer was chief guest', keys: [['range officer']], w: 'who' },
        { en: '120 saplings planted', keys: [['120'], ['sapling*']], w: null },
        { en: 'each class will look after them', keys: [['look after', 'care of', 'water*']], w: 'how' },
      ],
      text: `To
The Headmaster, Bishnupur High School

Date: 10 July 2026

Subject: Report on the tree plantation programme

Sir,

I am glad to report that the Eco Club observed Forest Week on 8 July by planting 120 saplings along the school boundary and around the pond.

The Forest Range Officer, who was our chief guest, planted the first sapling. He explained that trees give us shade, hold the soil and reduce the heat. Neem, mango, guava and jackfruit were among the kinds chosen.

It was decided that each class would look after twenty saplings and water them in turn. A local nursery has supplied the plants and bamboo guards free of charge. The members of the club are grateful for your constant support.

Yours faithfully,
Arpita Sen
Secretary`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R89', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Kakdwip', date: '26 May' },
      points: [
        { en: 'cyclone caused heavy damage', keys: [['cyclone', 'storm'], ['damag*', 'destroy*']], w: 'what' },
        { en: 'in Kakdwip and Namkhana', keys: [['namkhana']], w: 'where' },
        { en: 'on Saturday night', keys: [['saturday']], w: 'when' },
        { en: 'about 500 mud houses damaged', keys: [['500', 'five hundred'], ['house*']], w: null },
        { en: 'electricity cut off', keys: [['electric*', 'power']], w: null },
        { en: 'people moved to relief camps', keys: [['relief camp*', 'shelter*']], w: 'how' },
      ],
      text: `Cyclone Leaves Trail of Damage
By a Staff Correspondent

Kakdwip, 26 May: A powerful cyclone caused heavy damage in Kakdwip and Namkhana on Saturday night, leaving hundreds of families homeless.

The storm hit the coast at about 10 p.m. with heavy rain. About 500 mud houses were damage and hundreds of trees were uprooted. Many electric poles fell on the roads, so there is no electricity in the area since Saturday. Mobile phones are also not working properly.

Before the storm, the administration had moved nearly two thousand people to relief camps. Because of this timely step, no life was lost. In the camps, the people are being give rice, puffed rice and drinking water. However, some of them complain that there is not enough baby food and the toilets are very dirty.

The sea water has entered to the fields in several places. Farmers fear that they will not able to grow paddy this year because the soil has become salty. Fishermen have also lost many boats and net.

The District Magistrate visited the affected villages on Sunday. She said that tarpaulins was being sent to every family and that the repair of the river embankments would begin soon. Teams from the electricity department are working day and night to restore the supply.`,
      structure: ['too_long'],
      grammar: [
        { wrong: 'were damage and', right: 'were damaged and', type: 'passive' },
        { wrong: 'there is no electricity in the area since Saturday', right: 'there has been no electricity in the area since Saturday', type: 'tense' },
        { wrong: 'being give', right: 'being given', type: 'passive' },
        { wrong: 'entered to the fields', right: 'entered the fields', type: 'preposition' },
        { wrong: 'will not able', right: 'will not be able', type: 'verb_form' },
        { wrong: 'boats and net', right: 'boats and nets', type: 'plural' },
        { wrong: 'tarpaulins was', right: 'tarpaulins were', type: 'sva' },
      ],
    },
    {
      id: 'R90', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Officer-in-Charge, Habra Police Station', from: 'The Secretary, Ashoknagar Residents Association', date: '15 February 2026' },
      points: [
        { en: 'noise pollution by loudspeakers', keys: [['noise', 'loudspeaker*', 'sound box*']], w: 'what' },
        { en: 'in Ashoknagar locality', keys: [['ashoknagar']], w: 'where' },
        { en: 'for the past week', keys: [['week', 'seven days']], w: 'when' },
        { en: 'Madhyamik examinees cannot study', keys: [['examinee*', 'madhyamik', 'student*']], w: 'who' },
        { en: 'marriage halls and clubs play music till midnight', keys: [['marriage hall*', 'club*']], w: 'why' },
        { en: 'old and sick people disturbed', keys: [['old', 'elderly', 'aged'], ['sick', 'ill', 'patient*']], w: null },
      ],
      text: `To
The Officer-in-Charge, Habra Police Station

Date: 15 February 2026

Subject: Report on noise pollution in Ashoknagar

Sir,

I beg to draw your attention to the noise pollution which is troubling the residents of Ashoknagar for the past week.

Two marriage hall and a local club play loud music till midnight almost every day. The Madhyamik examination will begin next week, but the examinees cannot concentrate in their studies. Old and sick people also cannot sleep in night. When we requested the organisers to reduce the sound, they behaved rude with us.

It is really shameful that some selfish persons care only for their own enjoyment and have no sense at all. The law do not permit the use of loudspeakers at this time. I request you to take a strict action against them.`,
      structure: ['opinion', 'no_closing'],
      grammar: [
        { wrong: 'which is troubling', right: 'which has been troubling', type: 'tense' },
        { wrong: 'Two marriage hall', right: 'Two marriage halls', type: 'plural' },
        { wrong: 'concentrate in their studies', right: 'concentrate on their studies', type: 'preposition' },
        { wrong: 'sleep in night', right: 'sleep at night', type: 'preposition' },
        { wrong: 'behaved rude', right: 'behaved rudely', type: 'other' },
        { wrong: 'The law do not', right: 'The law does not', type: 'sva' },
        { wrong: 'take a strict action', right: 'take strict action', type: 'article' },
      ],
    },
    {
      id: 'R91', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Suri', date: '9 January' },
      points: [
        { en: 'district book fair opened', keys: [['book fair']], w: 'what' },
        { en: 'at Irrigation Colony ground', keys: [['irrigation colony']], w: 'where' },
        { en: 'on Friday', keys: [['friday']], w: 'when' },
        { en: 'inaugurated by a well-known poet', keys: [['poet']], w: 'who' },
        { en: 'sixty stalls', keys: [['sixty', '60'], ['stall*']], w: null },
        { en: 'will continue for seven days', keys: [['seven days', 'a week', '7 days']], w: null },
      ],
      text: `Book Fair Opens in Suri
By a Staff Correspondent

Suri, 9 January: The district book fair was inaugurated by a well-known poet at the Irrigation Colony ground on Friday.

The fair, which will continue for seven days, has sixty stalls. Publishers from Kolkata have brought story books, dictionaries and guides for job examinations. A separate corner has been set aside for little magazines.

The poet said that a book is a friend who never leaves us. The secretary of the organising committee said that entry was free for school students in uniform. He added that there would be quiz contests, recitation and folk songs every evening. Fire control equipment has been kept ready, and volunteers will help visitors who cannot find their way.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R92', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Chief Medical Officer of Health, Bankura', from: 'The Secretary, Sonamukhi Sporting Club', date: '3 November 2026' },
      points: [
        { en: 'free eye check-up camp', keys: [['eye'], ['camp']], w: 'what' },
        { en: 'at the club room', keys: [['club room', 'clubroom', 'club house']], w: 'where' },
        { en: 'on 1 November', keys: [['1 november', '1st november']], w: 'when' },
        { en: '180 patients examined', keys: [['180'], ['patient*', 'people', 'villager*']], w: 'who' },
        { en: '40 found to have cataract', keys: [['cataract']], w: null },
        { en: 'free spectacles given', keys: [['spectacle*', 'glasses']], w: null },
      ],
      text: `To
The Chief Medical Officer of Health, Bankura

Date: 3 November 2026

Subject: Report on a free eye check-up camp

Sir,

I have the pleasure to report that our club organised a free eye check-up camp in our club room on 1 November.

Three doctor from a private eye hospital examined 180 patients. Most of them were elderly persons who could not afford the cost of treatment. Forty of them were found to have cataract in one or both eye. The doctors adviced them for operation. Free spectacles were distributed to sixty persons. We are arranging to take the cataract patients to the hospital in next week.

The camp was a great success. I request to you to help us to hold such camp every six months.

Yours faithfully,
K. Dutta
Secretary`,
      structure: [],
      grammar: [
        { wrong: 'Three doctor', right: 'Three doctors', type: 'plural' },
        { wrong: 'one or both eye', right: 'one or both eyes', type: 'plural' },
        { wrong: 'adviced them for operation', right: 'advised them to have an operation', type: 'verb_form' },
        { wrong: 'in next week', right: 'next week', type: 'preposition' },
        { wrong: 'request to you', right: 'request you', type: 'preposition' },
        { wrong: 'such camp every', right: 'such camps every', type: 'plural' },
      ],
    },
    {
      id: 'R93', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Howrah', date: '17 July' },
      points: [
        { en: 'wall of an old house collapsed', keys: [['wall'], ['collapse*', 'fell', 'gave way']], w: 'what' },
        { en: 'at Salkia', keys: [['salkia']], w: 'where' },
        { en: 'on Wednesday morning', keys: [['wednesday']], w: 'when' },
        { en: 'two labourers injured', keys: [['labourer*', 'worker*'], ['injur*', 'hurt']], w: 'who' },
        { en: 'continuous rain weakened it', keys: [['rain*']], w: 'why' },
        { en: 'municipality to pull down the unsafe house', keys: [['municipal*', 'corporation']], w: null },
      ],
      text: `Wall Collapse Injures Two
By a Staff Correspondent

Two labourers were injured when the wall of an old house collapsed at Salkia on Wednesday morning.

The labourers, who was going to work, were passing by the house when the accident happen. They were buried under the bricks. Local youths immediately started rescue work and take them out. Both of them have been admit to Howrah General Hospital. One has broken his leg and other has a head injury.

The house is more than hundred years old and nobody lives in it. Residents said that they had informed the matter to the municipality many times, but no action was taken. A municipal officer said that the unsafe building would be pulled down within a few day.`,
      structure: ['no_dateline', 'point_missing:4'],
      grammar: [
        { wrong: 'who was going', right: 'who were going', type: 'sva' },
        { wrong: 'the accident happen', right: 'the accident happened', type: 'tense' },
        { wrong: 'and take them out', right: 'and took them out', type: 'tense' },
        { wrong: 'have been admit', right: 'have been admitted', type: 'passive' },
        { wrong: 'and other has', right: 'and the other has', type: 'article' },
        { wrong: 'more than hundred years', right: 'more than a hundred years', type: 'article' },
        { wrong: 'informed the matter to the municipality', right: 'informed the municipality of the matter', type: 'preposition' },
        { wrong: 'a few day', right: 'a few days', type: 'plural' },
      ],
    },
    {
      id: 'R94', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Superintendent of Police, South 24 Parganas', from: 'The Officer-in-Charge, Baruipur Police Station', date: '29 October 2026' },
      points: [
        { en: 'illegal firecrackers seized', keys: [['cracker*', 'firecracker*', 'fireworks'], ['seiz*', 'recover*']], w: 'what' },
        { en: 'from a godown at Champahati', keys: [['champahati']], w: 'where' },
        { en: 'on 27 October', keys: [['27 october', '27th october']], w: 'when' },
        { en: 'owner arrested', keys: [['owner'], ['arrest*']], w: 'who' },
        { en: 'about 300 kilograms', keys: [['300', 'three hundred'], ['kilogram*', 'kg']], w: null },
        { en: 'acting on information from residents', keys: [['inform*', 'tip*'], ['resident*', 'source*', 'local*']], w: 'how' },
      ],
      text: `To
The Superintendent of Police, South 24 Parganas

Date: 29 October 2026

Subject: Report on the seizure of illegal firecrackers

Sir,

I have the honour to report that about 300 kilograms of banned firecrackers were seized from a godown at Champahati on 27 October.

Acting on information given by local residents, a police team raided the place in the evening. The owner, who tried to escape through the back door, was arrested on the spot. He could not produce any licence.

The godown stands in a crowded area where even a small fire could have caused great loss of life. The seized goods have been kept safely and a case has been started. Raids of this kind will continue until the festival season is over.

Yours faithfully,
R. Naskar
Officer-in-Charge`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R95', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Katwa', date: '23 April' },
      points: [
        { en: 'train services stopped', keys: [['train*'], ['stop*', 'disrupt*', 'suspend*', 'halt*', 'cancel*', 'delay*']], w: 'what' },
        { en: 'near Dainhat station', keys: [['dainhat']], w: 'where' },
        { en: 'on Tuesday evening', keys: [['tuesday']], w: 'when' },
        { en: 'a big tree fell on the overhead wire', keys: [['tree'], ['wire*']], w: 'why' },
        { en: 'hundreds of passengers stranded', keys: [['passenger*']], w: 'who' },
        { en: 'services restored after three hours', keys: [['restor*', 'resum*', 'normal'], ['three hours', '3 hours']], w: 'how' },
      ],
      text: `Fallen Tree Stops Trains

Katwa, 23 April: Train services were stopped for three hours near Dainhat station on Tuesday evening after a big tree fell on the overhead wire.

A strong wind was blew at that time. The wire was torn and two local trains had to stop halfway. Hundreds of passenger, many of them office workers, were stranded. Some of them got down and walked along the line to reach to the nearest bus stop.

There was no arrangement for drinking water at the station. "We are waiting here since 6 p.m. and nobody is telling us anything," said an angry woman. Railway workers removed the tree and repaired the wire. The services were resume at about 9 p.m., but all trains were run late till mid night.`,
      structure: [],
      grammar: [
        { wrong: 'was blew', right: 'was blowing', type: 'verb_form' },
        { wrong: 'Hundreds of passenger,', right: 'Hundreds of passengers,', type: 'plural' },
        { wrong: 'reach to the nearest', right: 'reach the nearest', type: 'preposition' },
        { wrong: 'We are waiting here since', right: 'We have been waiting here since', type: 'tense' },
        { wrong: 'were resume', right: 'were resumed', type: 'passive' },
        { wrong: 'were run late', right: 'ran late', type: 'verb_form' },
        { wrong: 'mid night', right: 'midnight', type: 'spelling' },
      ],
    },
    {
      id: 'R96', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Block Development Officer, Nalhati', from: 'The Teacher-in-Charge, Paikpara Primary School', date: '13 September 2026' },
      points: [
        { en: 'pupils fell ill after mid-day meal', keys: [['meal'], ['ill', 'sick', 'vomit*']], w: 'what' },
        { en: 'at Paikpara Primary School', keys: [['paikpara']], w: 'where' },
        { en: 'on 12 September', keys: [['12 september', '12th september']], w: 'when' },
        { en: 'twenty-two pupils', keys: [['twenty-two', '22'], ['pupil*', 'student*', 'children']], w: 'who' },
        { en: 'taken to the block health centre', keys: [['health centre', 'hospital']], w: 'how' },
        { en: 'food sample sent for testing', keys: [['sample*', 'test*']], w: null },
      ],
      text: `To
The Block Development Officer, Nalhati

Date: 13 September 2026

Subject: Illness of pupils after the mid-day meal

I am sorry to report that twenty-two pupil of Paikpara Primary School fell ill after taking the mid-day meal on 12 September.

About half an hour after the meal, they began to complain of stomach pain and some of them started vomit. We informed their guardians and took the children to block health centre by two vans. The doctor said that it was a case of food poisoning. Eighteen children was released in the evening. The other four are still under treatment, but their condition is stable now.

The cooks says that they had washed the rice and vegetables proper. I have stopped to use the old stock of pulses. Kindly inquire into the matter.

Yours faithfully,
A. Hossain
Teacher-in-Charge`,
      structure: ['no_salutation', 'point_missing:5'],
      grammar: [
        { wrong: 'twenty-two pupil', right: 'twenty-two pupils', type: 'plural' },
        { wrong: 'started vomit', right: 'started vomiting', type: 'verb_form' },
        { wrong: 'to block health centre', right: 'to the block health centre', type: 'article' },
        { wrong: 'by two vans', right: 'in two vans', type: 'preposition' },
        { wrong: 'Eighteen children was', right: 'Eighteen children were', type: 'sva' },
        { wrong: 'The cooks says', right: 'The cooks say', type: 'sva' },
        { wrong: 'vegetables proper', right: 'vegetables properly', type: 'other' },
        { wrong: 'stopped to use', right: 'stopped using', type: 'verb_form' },
      ],
    },
    {
      id: 'R97', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Digha', date: '6 June' },
      points: [
        { en: 'sea beach cleaning drive', keys: [['beach'], ['clean*']], w: 'what' },
        { en: 'at New Digha', keys: [['new digha']], w: 'where' },
        { en: 'on World Environment Day', keys: [['environment day']], w: 'when' },
        { en: 'college students and hotel owners', keys: [['student*'], ['hotel*']], w: 'who' },
        { en: 'plastic waste harms sea life', keys: [['plastic*']], w: 'why' },
        { en: 'new dustbins placed', keys: [['dustbin*', 'bins']], w: null },
      ],
      text: `Students Clean Digha Beach
By a Staff Correspondent

Digha, 6 June: College students and hotel owners joined hands to clean the sea beach at New Digha on World Environment Day yesterday.

The volunteers collected bottles, food packets and other plastic waste which had been left behind by tourists. By noon they had filled more than fifty sacks. A teacher who led the students said that plastic harms fish and turtles long after it has been thrown away.

The development authority has placed twenty new dustbins along the beach. An official said that anyone found littering would be fined. Some shopkeepers have promised that they will stop giving carry bags. "The sea feeds us, so we must take care of it," a tea seller remarked.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R98', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The District Magistrate, South 24 Parganas', from: 'The Traffic Inspector, Kakdwip', date: '16 January 2026' },
      points: [
        { en: 'traffic arrangements for Gangasagar Mela', keys: [['gangasagar'], ['traffic', 'arrangement*', 'pilgrim*']], w: 'what' },
        { en: 'at Lot Number 8 jetty', keys: [['lot number 8', 'lot no. 8', 'lot 8']], w: 'where' },
        { en: 'from 12 to 15 January', keys: [['12'], ['15 january', '15th january']], w: 'when' },
        { en: 'barricades and separate queues', keys: [['barricade*', 'queue*']], w: 'how' },
        { en: 'fog delayed the vessels', keys: [['fog*']], w: 'why' },
        { en: 'no accident occurred', keys: [['accident*', 'mishap*']], w: null },
      ],
      text: `To
The District Magistrate, South 24 Parganas

Date: 16 January 2026

Sir,

I have the honour to submit my report on the traffic arrangements made for the pilgrims of Gangasagar Mela at Lot Number 8 jetty from 12 to 15 January.

This year the number of pilgrim was much higher than last year. We had put up bamboo barricades and made separate queues for men, women and senior citizens. Buses were not allowed to go near the jetty. They were parked in a field which is about one kilometre away from the ghat. Police personnel were posted at every turning to guide to the people.

On 14 January, dense fog delayed the vessels for nearly five hours. A huge crowd gathered at the jetty and some people became impatient. We made announcements on the public address system and requested them for keeping calm. Food and water was supplied by voluntary organisations.

Though the pressure was great, no accident occurred. Three persons who had fainted were given first aid at the medical camp. More than forty lost persons were reunited with there families.

I suggest that the number of temporary toilets should be increase next year. Better lightings is also needed in the parking area.

Yours faithfully,
J. Pramanik
Traffic Inspector`,
      structure: ['too_long', 'no_subject'],
      grammar: [
        { wrong: 'number of pilgrim was', right: 'number of pilgrims was', type: 'plural' },
        { wrong: 'guide to the people', right: 'guide the people', type: 'preposition' },
        { wrong: 'for keeping calm', right: 'to keep calm', type: 'verb_form' },
        { wrong: 'Food and water was', right: 'Food and water were', type: 'sva' },
        { wrong: 'with there families', right: 'with their families', type: 'spelling' },
        { wrong: 'should be increase', right: 'should be increased', type: 'passive' },
        { wrong: 'Better lightings is', right: 'Better lighting is', type: 'uncountable' },
      ],
    },
    {
      id: 'R99', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Kurseong', date: '4 August' },
      points: [
        { en: 'landslide blocked the road', keys: [['landslide*'], ['block*', 'closed']], w: 'what' },
        { en: 'on Hill Cart Road near Tindharia', keys: [['tindharia']], w: 'where' },
        { en: 'on Monday morning', keys: [['monday']], w: 'when' },
        { en: 'tourists stuck', keys: [['tourist*']], w: 'who' },
        { en: 'three days of heavy rain', keys: [['rain*']], w: 'why' },
        { en: 'workers clearing with machines', keys: [['machine*', 'excavator*', 'earth mover*']], w: 'how' },
      ],
      text: `Landslide Cuts Off Hill Road
By a Staff Correspondent

Kurseong, 4 August: Darjeeling is a beautiful place and people from all over the country come here. The hills look very green in the rainy season. But the rainy season also bring many problems for the people of the hills. Travelling become risky and daily life is disturbed. On Monday morning, a big landslide blocked Hill Cart Road near Tindharia after three days of heavy rain. Huge stones and mud covered about thirty metres of the road. Many vehicles with tourists got stuck on both side. Some tourists missed their train at New Jalpaiguri. Milk and vegetables could not reached the market in time. Workers of the road department are clearing the debris with machine. An officer said that the road will opened by tomorrow if it does not rain again.`,
      structure: ['weak_lead', 'one_block'],
      grammar: [
        { wrong: 'season also bring', right: 'season also brings', type: 'sva' },
        { wrong: 'Travelling become', right: 'Travelling becomes', type: 'sva' },
        { wrong: 'on both side', right: 'on both sides', type: 'plural' },
        { wrong: 'could not reached', right: 'could not reach', type: 'verb_form' },
        { wrong: 'debris with machine', right: 'debris with machines', type: 'plural' },
        { wrong: 'will opened', right: 'will open', type: 'verb_form' },
      ],
    },
    {
      id: 'R100', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Officer-in-Charge, Jaynagar Police Station', from: 'The Civic Volunteer in charge of the fair help desk', date: '22 December 2026' },
      points: [
        { en: 'lost child found and returned', keys: [['girl', 'child', 'boy'], ['lost', 'alone', 'missing']], w: 'what' },
        { en: 'at the winter fair ground', keys: [['fair ground', 'fairground']], w: 'where' },
        { en: 'on 21 December', keys: [['21 december', '21st december']], w: 'when' },
        { en: 'four-year-old girl', keys: [['four', '4'], ['girl']], w: 'who' },
        { en: 'announcement made over the microphone', keys: [['announc*', 'microphone']], w: 'how' },
        { en: 'handed over to her parents', keys: [['parents', 'mother', 'father']], w: null },
      ],
      text: `To
The Officer-in-Charge, Jaynagar Police Station

Date: 22 December 2026

Subject: Report on a lost child found at the winter fair

Sir,

I wish to report that a four-year-old girl was found crying alone near the giant wheel at the fair ground on 21 December.

She could tell us only her first name and that her mother had been buying bangles. We took her to the help desk and made repeated announcements over the microphone. After about forty minutes her parents arrived in great anxiety.

The girl was handed over to them after they had shown a photograph of her on their phone. Their names and their address have been noted in the register. It would help if parents kept a phone number in the child's pocket.

Yours faithfully,
Sk. Imran
Civic Volunteer`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R101', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Arambagh', date: '2 September' },
      points: [
        { en: 'new village library opened', keys: [['library'], ['open*', 'inaugurat*', 'started']], w: 'what' },
        { en: 'at Mayapur village', keys: [['mayapur']], w: 'where' },
        { en: 'on Sunday', keys: [['sunday']], w: 'when' },
        { en: 'retired headmaster donated books', keys: [['headmaster'], ['book*']], w: 'who' },
        { en: 'to help poor students', keys: [['student*']], w: 'why' },
      ],
      text: `New Library for Village

Arambagh, 2 September: A new library opened at Mayapur village on Sunday.

A retired headmaster have donated five hundred book for it. The library will helps poor students who cannot buy costly books. It will remain open in every evening. The villagers are very much happy with it.`,
      structure: ['too_short'],
      grammar: [
        { wrong: 'headmaster have', right: 'headmaster has', type: 'sva' },
        { wrong: 'hundred book', right: 'hundred books', type: 'plural' },
        { wrong: 'will helps', right: 'will help', type: 'verb_form' },
        { wrong: 'in every evening', right: 'every evening', type: 'preposition' },
        { wrong: 'very much happy', right: 'very happy', type: 'other' },
      ],
    },
    {
      id: 'R102', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Chairman, Ranaghat Municipality', from: 'The Secretary, Traders Welfare Committee', date: '5 August 2026' },
      points: [
        { en: 'bad condition of the road', keys: [['road'], ['pothole*', 'condition', 'broken', 'damag*']], w: 'what' },
        { en: 'College Street of Ranaghat', keys: [['college street']], w: 'where' },
        { en: 'since the beginning of the monsoon', keys: [['monsoon', 'june', 'rainy season']], w: 'when' },
        { en: 'heavy trucks and poor drainage', keys: [['truck*', 'lorr*'], ['drain*']], w: 'why' },
        { en: 'customers avoid the market', keys: [['customer*']], w: 'who' },
        { en: 'road to be repaired before the puja', keys: [['repair*'], ['puja']], w: null },
      ],
      text: `To
The Chairman, Ranaghat Municipality

Date: 5 August 2026

Subject: Report on the bad condition of College Street

Sir,

I beg to state that the condition of College Street have become very bad since the beginning of the monsoon.

The road is full of big potholes which remains filled with muddy water. This is due to heavy trucks and a poor drainage system. Last week an old man fell from his cycle and break his arm. Toto drivers refuse going this way or demand extra fare. As a result, customers are avoiding our market and the traders are suffering a great lost.

We had submit a petition in June, but nothing has been done. I request you to repair the road before the Puja and to stop the entry of heavy vehicles during the daytime.

Yours faithfully,
G. Kundu
Secretary`,
      structure: [],
      grammar: [
        { wrong: 'Street have become', right: 'Street has become', type: 'sva' },
        { wrong: 'which remains', right: 'which remain', type: 'sva' },
        { wrong: 'and break his arm', right: 'and broke his arm', type: 'tense' },
        { wrong: 'refuse going', right: 'refuse to go', type: 'verb_form' },
        { wrong: 'a great lost', right: 'a great loss', type: 'spelling' },
        { wrong: 'had submit', right: 'had submitted', type: 'verb_form' },
      ],
    },
    {
      id: 'R103', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Purulia', date: '18 October' },
      points: [
        { en: 'training for women of self-help groups', keys: [['training'], ['women']], w: 'what' },
        { en: 'at Balarampur block office', keys: [['balarampur']], w: 'where' },
        { en: 'from Monday', keys: [['monday']], w: 'when' },
        { en: 'forty women', keys: [['forty', '40'], ['women']], w: 'who' },
        { en: 'learning to make jute bags', keys: [['jute']], w: null },
        { en: 'bank will give small loans', keys: [['loan*']], w: null },
      ],
      text: `Purulia, 18 October: A training programme for women of self-help groups has started at Balarampur block office on Monday.

Forty women from nearby villages is taking part in it. They are learning how to make bags of jute and other handicraft. The training will continue for two week. An expert from Kolkata teach them cutting, stitching and painting. The government is giving them the raw materials free of cost.

In my view, this is a wonderful step and every block should follow it without any delay. Most of the women were depended on their husbands before. Now they hope to earn money at home. One of them said, "I want to send my daughter in a good school." The products will be sell at the district fair in December.`,
      structure: ['no_headline', 'point_missing:5', 'opinion'],
      grammar: [
        { wrong: 'has started', right: 'started', type: 'tense' },
        { wrong: 'villages is taking', right: 'villages are taking', type: 'sva' },
        { wrong: 'other handicraft', right: 'other handicrafts', type: 'plural' },
        { wrong: 'two week', right: 'two weeks', type: 'plural' },
        { wrong: 'Kolkata teach', right: 'Kolkata is teaching', type: 'sva' },
        { wrong: 'were depended', right: 'depended', type: 'verb_form' },
        { wrong: 'daughter in a good school', right: 'daughter to a good school', type: 'preposition' },
        { wrong: 'will be sell', right: 'will be sold', type: 'passive' },
      ],
    },
    {
      id: 'R104', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Station Manager, Electricity Supply Office, Contai', from: 'The Member, Gram Panchayat, Majna', date: '11 May 2026' },
      points: [
        { en: 'transformer burnt', keys: [['transformer*']], w: 'what' },
        { en: 'at Majna village', keys: [['majna']], w: 'where' },
        { en: 'on the night of 8 May', keys: [['8 may', '8th may']], w: 'when' },
        { en: 'lightning struck it', keys: [['lightning', 'thunderbolt']], w: 'why' },
        { en: 'students and shopkeepers suffering', keys: [['student*'], ['shopkeeper*']], w: 'who' },
        { en: 'new transformer needed', keys: [['new'], ['transformer*']], w: null },
      ],
      text: `To
The Station Manager, Electricity Supply Office, Contai

Date: 11 May 2026

Subject: Report on a burnt transformer at Majna

Sir,

As you know, electricity is very necessary in our daily life. We cannot think of a single day without it. Our homes, schools, shops and farms all depends on electric supply. In summer its need is felt more than ever.

I therefore want to report that the transformer of Majna village was burnt on the night of 8 May when lightning stroke it. Since then the whole village is in darkness. Students cannot study in night and shopkeepers cannot keep their goods cold. The water pumps are also not working.

We have phoned to your office twice. Kindly arrange for install a new transformer as soon as possible.

Yours faithfully,
L. Jana
Member`,
      structure: ['weak_lead'],
      grammar: [
        { wrong: 'all depends', right: 'all depend', type: 'sva' },
        { wrong: 'lightning stroke it', right: 'lightning struck it', type: 'verb_form' },
        { wrong: 'the whole village is in darkness', right: 'the whole village has been in darkness', type: 'tense' },
        { wrong: 'study in night', right: 'study at night', type: 'preposition' },
        { wrong: 'phoned to your office', right: 'phoned your office', type: 'preposition' },
        { wrong: 'arrange for install', right: 'arrange to install', type: 'verb_form' },
      ],
    },
    {
      id: 'R105', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Nabadwip', date: '30 July' },
      points: [
        { en: 'civic volunteer saved a drowning woman', keys: [['drown*'], ['saved', 'rescu*']], w: 'what' },
        { en: 'at Rani ghat', keys: [['rani ghat']], w: 'where' },
        { en: 'on Saturday morning', keys: [['saturday']], w: 'when' },
        { en: 'civic volunteer Bikash Haldar', keys: [['bikash']], w: 'who' },
        { en: 'she slipped on the steps', keys: [['slip*']], w: 'why' },
        { en: 'he jumped into the river', keys: [['jump*', 'dived', 'dove']], w: 'how' },
      ],
      text: `Civic Volunteer Saves Drowning Woman
By a Staff Correspondent

Nabadwip, 30 July: A young civic volunteer saved an elderly woman from drowning at Rani ghat on Saturday morning.

The woman had gone to take bath in the Ganga. Her foot sliped on the wet steps and she fell into the deep water. The river was in spate after the recent rains. Seeing this, Bikash Haldar, who was on duty nearby, jumped in the river without thinking about his own safety. He catched her by the hair and bring her to the bank.

She was given first aid and then sent to home. People present there clapped for the brave youth. Her son thanked Bikash and say that the family would never forget him. The police officials have decided to recommend his name for a award.`,
      structure: [],
      grammar: [
        { wrong: 'to take bath', right: 'to take a bath', type: 'article' },
        { wrong: 'sliped', right: 'slipped', type: 'spelling' },
        { wrong: 'jumped in the river', right: 'jumped into the river', type: 'preposition' },
        { wrong: 'He catched her', right: 'He caught her', type: 'verb_form' },
        { wrong: 'and bring her', right: 'and brought her', type: 'tense' },
        { wrong: 'sent to home', right: 'sent home', type: 'preposition' },
        { wrong: 'and say that', right: 'and said that', type: 'tense' },
        { wrong: 'for a award', right: 'for an award', type: 'article' },
      ],
    },
  ],
};
