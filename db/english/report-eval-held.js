// Blind evaluation set (held-out half) for the short-report checker.
module.exports = {
  REPORTS: [
    {
      id: 'R16', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The District Magistrate, Nadia', from: 'The Block Development Officer, Santipur', date: '12 July 2026' },
      points: [
        { en: 'fire in a handloom workshop', keys: [['fire'], ['handloom', 'weav*']], w: 'what' },
        { en: 'at Phulia', keys: [['phulia']], w: 'where' },
        { en: 'on the morning of 10 July', keys: [['10 july', '10th july']], w: 'when' },
        { en: 'from an oil lamp', keys: [['lamp']], w: 'why' },
        { en: 'two workers slightly burnt', keys: [['two', '2'], ['worker*', 'weaver*']], w: 'who' },
        { en: 'twenty looms damaged', keys: [['twenty', '20'], ['loom*']], w: null },
      ],
      text: `To
The District Magistrate, Nadia

Date: 12 July 2026

Subject: Report on a fire in a handloom workshop at Phulia

Sir,

I have the honour to report that a fire broke out in a handloom workshop at Phulia on the morning of 10 July.

It is learnt that an oil lamp fell on a heap of cotton yarn and the flames spread within minutes. Two workers received minor burns while they were trying to save the cloth. Both of them have been discharged after first aid. Twenty looms and a large quantity of finished sarees were damaged.

The families who depend on this workshop have lost their only source of income. They may kindly be given financial help at an early date.

Yours faithfully,
N. Biswas
Block Development Officer`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R17', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Darjeeling', date: '4 August' },
      points: [
        { en: 'landslide blocked the road', keys: [['landslide*', 'landslip*'], ['block*', 'closed', 'cut off']], w: 'what' },
        { en: 'near Kurseong', keys: [['kurseong']], w: 'where' },
        { en: 'early on Thursday', keys: [['thursday']], w: 'when' },
        { en: 'caused by heavy rain', keys: [['rain*']], w: 'why' },
        { en: 'many tourists stranded', keys: [['tourist*'], ['strand*', 'stuck']], w: 'who' },
        { en: 'road will be cleared in two days', keys: [['two days', '2 days']], w: null },
      ],
      text: `Landslide Cuts Off Hill Road
By a Staff Correspondent

Darjeeling, 4 August: A landslide near Kurseong blocked the road to Darjeeling early on Thursday, leaving many tourists stranded.

The road connects the hill town with Siliguri and is used by hundreds of vehicles every day. It had been raining heavily for three days when a large part of the hillside came down. No vehicle was passing at that moment, so there was no loss of life.

"We have been waiting here for six hours," said a tourist from Kolkata. Workers are removing the mud and stones with two machines. According to an engineer, the road will be fully cleared within two days if the rain stops.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R18', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Tamluk', date: '21 December' },
      points: [
        { en: 'science exhibition held', keys: [['science'], ['exhibition', 'fair']], w: 'what' },
        { en: 'at Tamluk Hamilton High School', keys: [['hamilton']], w: 'where' },
        { en: 'for two days', keys: [['two days', 'two-day', '2 days', '2-day']], w: 'when' },
        { en: 'students of twelve schools', keys: [['twelve', '12'], ['school*']], w: 'who' },
        { en: 'model on saving rainwater won first prize', keys: [['rainwater', 'rain water'], ['first prize', 'won']], w: null },
        { en: 'aim to make students interested in science', keys: [['interest*']], w: 'why' },
      ],
      text: `Young Scientists Show Their Models

Tamluk, 21 December: A two-day science exhibition ended at Tamluk Hamilton High School on Sunday.

Students of twelve schools took part in it. They displayed more than fifty models on subjects such as solar energy, pollution and health. A model which shows how rainwater can be saved won the first prize. It was made by two girls of Class IX.

The headmaster said, "Our aim is to make children interested in science." He added that the school would hold the exhibition again next year. Parents and local residents visited the stalls from 11 a.m. to 5 p.m. and praised the young students for their hard work.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R19', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Balurghat', date: '16 June' },
      points: [
        { en: 'tree plantation programme', keys: [['tree*', 'sapling*'], ['plant*']], w: 'what' },
        { en: 'on the bank of the Atreyee', keys: [['atreyee']], w: 'where' },
        { en: 'on World Environment Day or Sunday', keys: [['sunday']], w: 'when' },
        { en: 'by members of a youth club', keys: [['club']], w: 'who' },
        { en: '300 saplings planted', keys: [['300', 'three hundred']], w: null },
        { en: 'to stop soil erosion', keys: [['erosion']], w: 'why' },
      ],
      text: `A Green Effort by Youths

Everybody knows that trees are our best friends. Without trees we cannot live on this earth, and we all should think about it seriously.

The members of Tarun Sangha club of Balurghat planted 300 saplings on the bank of the Atreyee river on Sunday. The programme began at seven in the morning and continued till noon. Students and some elderly people also joined them. The saplings included mango, neem and krishnachura.

The club secretary said that the trees would help to stop soil erosion along the river. He also said that the members would water the plants and put bamboo fences around them so that cattle could not eat them.`,
      structure: ['no_dateline', 'weak_lead'],
      grammar: [],
    },
    {
      id: 'R20', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Raiganj', date: '7 October' },
      points: [
        { en: 'house collapsed', keys: [['house', 'building', 'wall'], ['collaps*', 'fell']], w: 'what' },
        { en: 'at Mohanbati', keys: [['mohanbati']], w: 'where' },
        { en: 'on Friday night', keys: [['friday']], w: 'when' },
        { en: 'old woman died', keys: [['woman', 'lady'], ['died', 'killed', 'dead']], w: 'who' },
        { en: 'weakened by continuous rain', keys: [['rain*']], w: 'why' },
        { en: 'neighbours pulled out two others', keys: [['neighbour*', 'neighbor*']], w: 'how' },
      ],
      text: `House Collapse Kills Woman

Raiganj, 7 October: An old woman was killed and two members of her family were injured when their mud house collapsed at Mohanbati on Friday night.

It was raining continuously since last three days and the walls had became weak. The family was sleeping when the roof fall on them. Hearing their cry, the neighbours rush to the spot and pulled out them from the debris. But the woman had already died.

Her son and daughter-in-law was taken to Raiganj hospital. The local panchayat member gave the family some rices and a tarpaulin. He assured that they will get a new house under government scheme.`,
      structure: [],
      grammar: [
        { wrong: 'It was raining continuously since last three days', right: 'It had been raining continuously for the last three days', type: 'tense' },
        { wrong: 'had became', right: 'had become', type: 'verb_form' },
        { wrong: 'the roof fall', right: 'the roof fell', type: 'tense' },
        { wrong: 'neighbours rush', right: 'neighbours rushed', type: 'tense' },
        { wrong: 'pulled out them', right: 'pulled them out', type: 'word_order' },
        { wrong: 'daughter-in-law was taken', right: 'daughter-in-law were taken', type: 'sva' },
        { wrong: 'some rices', right: 'some rice', type: 'uncountable' },
        { wrong: 'He assured that', right: 'He assured them that', type: 'other' },
        { wrong: 'under government scheme', right: 'under a government scheme', type: 'article' },
      ],
    },
    {
      id: 'R21', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Secretary, Sabuj Sangha, Chinsurah', from: 'The Cultural Secretary', date: '12 July 2026' },
      points: [
        { en: 'blood donation camp organised', keys: [['blood'], ['camp']], w: 'what' },
        { en: 'in the club premises', keys: [['club'], ['premises', 'ground', 'hall', 'building']], w: 'where' },
        { en: 'on 5 July', keys: [['5 july', '5th july']], w: 'when' },
        { en: '48 donors', keys: [['48', 'forty-eight'], ['donor*', 'people', 'persons']], w: 'who' },
        { en: 'doctors from Imambara hospital', keys: [['imambara']], w: null },
        { en: 'blood sent to the district blood bank', keys: [['blood bank']], w: null },
      ],
      text: `To
The Secretary, Sabuj Sangha, Chinsurah

Date: 12 July 2026

Subject: Report on the blood donation camp

Sir,

I am glad to report that our club has organised a blood donation camp in the club premises on 5 July last.

The camp started at 10 a.m. and was inaugurate by the Chairman of the municipality. A team of doctors and nurses from Imambara Hospital were present. Altogether 48 donors donated their bloods. Some persons could not give blood as they were suffering from low presure. Each donor was served with a glass of milk, two egg and some fruits. The collected blood was sent to the district blood bank.

The whole programme was a grand success due to the hardwork of our members.

Yours faithfully,
Subir Dey
Cultural Secretary`,
      structure: [],
      grammar: [
        { wrong: 'has organised', right: 'organised', type: 'tense' },
        { wrong: 'was inaugurate', right: 'was inaugurated', type: 'passive' },
        { wrong: 'their bloods', right: 'their blood', type: 'uncountable' },
        { wrong: 'presure', right: 'pressure', type: 'spelling' },
        { wrong: 'two egg', right: 'two eggs', type: 'plural' },
        { wrong: 'hardwork', right: 'hard work', type: 'spelling' },
      ],
    },
    {
      id: 'R22', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Kakdwip', date: '19 May' },
      points: [
        { en: 'fishing trawler sank', keys: [['trawler', 'boat'], ['sank', 'sunk', 'sink*', 'capsiz*']], w: 'what' },
        { en: 'near Sagar Island', keys: [['sagar island']], w: 'where' },
        { en: 'on Sunday afternoon', keys: [['sunday']], w: 'when' },
        { en: 'because of a storm', keys: [['storm', 'cyclone', 'rough sea*', 'rough weather']], w: 'why' },
        { en: 'thirteen fishermen rescued', keys: [['thirteen', '13'], ['rescu*', 'saved']], w: 'who' },
        { en: 'two still missing', keys: [['missing']], w: null },
      ],
      text: `Trawler Sinks, Two Missing

Kakdwip, 19 May: A fishing trawler sinked near Sagar Island on Sunday afternoon during a heavy storm.

There were fifteen fishermans on the trawler. They had gone to the deep sea three days ago. While returning, strong waves hit the trawler and water begun to enter inside it. The fishermen jumped in the sea. Another trawler which was passing nearby saved thirteen of them. But two persons could not be find.

The coast guard have started a search. The families of the missing men are waiting at the ghat with tears in there eyes. The officials said that fishermen had been warned not to going to the sea.`,
      structure: [],
      grammar: [
        { wrong: 'sinked', right: 'sank', type: 'verb_form' },
        { wrong: 'fifteen fishermans', right: 'fifteen fishermen', type: 'plural' },
        { wrong: 'water begun', right: 'water began', type: 'verb_form' },
        { wrong: 'to enter inside it', right: 'to enter it', type: 'other' },
        { wrong: 'jumped in the sea', right: 'jumped into the sea', type: 'preposition' },
        { wrong: 'could not be find', right: 'could not be found', type: 'passive' },
        { wrong: 'in there eyes', right: 'in their eyes', type: 'spelling' },
        { wrong: 'not to going', right: 'not to go', type: 'verb_form' },
      ],
    },
    {
      id: 'R23', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The District Inspector of Schools, Howrah', from: 'The Headmaster, Bagnan High School', date: '12 July 2026' },
      points: [
        { en: 'classroom roof damaged', keys: [['roof'], ['damag*', 'broke*', 'blown', 'fell']], w: 'what' },
        { en: 'by a storm', keys: [['storm', 'nor\'wester', 'cyclone']], w: 'why' },
        { en: 'on 7 July', keys: [['7 july', '7th july']], w: 'when' },
        { en: 'three classrooms', keys: [['three', '3'], ['classroom*', 'class room*', 'rooms']], w: 'where' },
        { en: 'classes held on the verandah', keys: [['verandah', 'veranda']], w: 'how' },
        { en: 'two lakh rupees needed for repair', keys: [['two lakh*', '2 lakh*', '2,00,000'], ['repair*']], w: null },
      ],
      text: `To
The District Inspector of Schools, Howrah

Date: 12 July 2026

Subject: Report on damage of school building

Sir,

I beg to state that a severe storm has damaged our school building on 7 July.

The roof of three classrooms were blown away and many window panes broke. Luckily, the incident was happened after school hours, so no student was hurt. Many benchs and books got wet. Since that day, we are taking the classes on the verandah. It is very difficult for the students to concentrate there, specially when it rains.

About two lakh rupees will require for the repair work. I shall be grateful if you kindly sanction the amount soon.

Yours faithfully,
K. Pramanik
Headmaster`,
      structure: [],
      grammar: [
        { wrong: 'has damaged our school building', right: 'damaged our school building', type: 'tense' },
        { wrong: 'The roof of three classrooms were', right: 'The roofs of three classrooms were', type: 'plural' },
        { wrong: 'was happened', right: 'happened', type: 'verb_form' },
        { wrong: 'benchs', right: 'benches', type: 'spelling' },
        { wrong: 'we are taking the classes', right: 'we have been taking the classes', type: 'tense' },
        { wrong: 'specially when', right: 'especially when', type: 'spelling' },
        { wrong: 'will require', right: 'will be required', type: 'passive' },
      ],
    },
    {
      id: 'R24', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Jhargram', date: '2 January' },
      points: [
        { en: 'picnic bus met with an accident', keys: [['bus'], ['accident', 'hit', 'overturn*']], w: 'what' },
        { en: 'on the Lodhasuli road', keys: [['lodhasuli']], w: 'where' },
        { en: 'on New Year\'s Day', keys: [['new year*']], w: 'when' },
        { en: 'fifteen injured', keys: [['fifteen', '15'], ['injur*', 'hurt']], w: 'who' },
        { en: 'driver was drunk', keys: [['drunk*', 'liquor', 'alcohol']], w: 'why' },
        { en: 'police arrested the driver', keys: [['arrest*'], ['driver']], w: null },
      ],
      text: `Picnic Bus Hits Tree
By a Staff Correspondent

Jhargram, 2 January: Fifteen persons were injured when a picnic bus hit a tree on the Lodhasuli road on New Year's Day.

The bus was returning from a picnic spot with forty five passengers. I think this accident is very sad and drivers should be more careful. According to the passengers, the driver was drunk and he was driving very rash. They told him to drive slowly but he did not listened.

The nearby villagers came to help and send the injured to the hospital. Police have arrest the driver. A case has been registered against him under the Motor Vehicles Act.`,
      structure: ['opinion'],
      grammar: [
        { wrong: 'forty five', right: 'forty-five', type: 'spelling' },
        { wrong: 'driving very rash', right: 'driving very rashly', type: 'other' },
        { wrong: 'did not listened', right: 'did not listen', type: 'verb_form' },
        { wrong: 'and send the injured', right: 'and sent the injured', type: 'tense' },
        { wrong: 'Police have arrest', right: 'Police have arrested', type: 'verb_form' },
      ],
    },
    {
      id: 'R25', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Sub-Divisional Officer, Kalna', from: 'The Panchayat Pradhan, Nandai', date: '12 July 2026' },
      points: [
        { en: 'diarrhoea outbreak', keys: [['diarrh*']], w: 'what' },
        { en: 'in Nandai village', keys: [['nandai']], w: 'where' },
        { en: 'since 8 July', keys: [['8 july', '8th july']], w: 'when' },
        { en: 'thirty people ill', keys: [['thirty', '30']], w: 'who' },
        { en: 'from dirty pond water', keys: [['pond*']], w: 'why' },
        { en: 'medical team needed', keys: [['medical team', 'doctor*']], w: null },
      ],
      text: `To
The Sub-Divisional Officer, Kalna

Date: 12 July 2026

Subject: Report on outbreak of diarrhoea in Nandai

Sir,

I would like to inform you that diarrhoea broke out in our Nandai village on 8 July. About thirty person are suffering from this disease and five of them has been admitted to Kalna hospital. Most of the patients are childs. The villagers were using water from a dirty pond because the only tube well of the village is damage. We have requested the people to boil water before drink it. The health worker is giving ORS packets, but the stock is not enough. Kindly send a medical team and repair the tube well on urgent basis.

Yours faithfully,
R. Sheikh
Pradhan`,
      structure: ['one_block'],
      grammar: [
        { wrong: 'thirty person are', right: 'thirty persons are', type: 'plural' },
        { wrong: 'five of them has', right: 'five of them have', type: 'sva' },
        { wrong: 'are childs', right: 'are children', type: 'plural' },
        { wrong: 'is damage', right: 'is damaged', type: 'verb_form' },
        { wrong: 'before drink it', right: 'before drinking it', type: 'verb_form' },
        { wrong: 'on urgent basis', right: 'on an urgent basis', type: 'article' },
      ],
    },
    {
      id: 'R26', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Barrackpore', date: '25 March' },
      points: [
        { en: 'chain snatched from a woman', keys: [['chain', 'necklace'], ['snatch*']], w: 'what' },
        { en: 'near Talpukur', keys: [['talpukur']], w: 'where' },
        { en: 'on Monday morning', keys: [['monday']], w: 'when' },
        { en: 'a school teacher', keys: [['teacher']], w: 'who' },
        { en: 'two youths on a motorbike', keys: [['motorbike', 'motorcycle', 'bike']], w: 'how' },
        { en: 'police checking CCTV', keys: [['cctv']], w: null },
      ],
      text: `Chain Snatched in Broad Daylight

Barrackpore, 25 March: Two youths on a motorbike snatched a gold chain from a school teacher near Talpukur on Monday morning.

The teacher, Mrs Rina Das, was going to her school by foot. Suddenly the bike came from behind and one of the youth pulled her chain. She shouted for help but the miscreants escaped before anyone can catch them. She got a injury on her neck.

She has lodged a complain at the local police station. The police is checking the CCTV footages of the area. Residents say that such incidents are happening frequently and they are afraid to go out alone.`,
      structure: [],
      grammar: [
        { wrong: 'by foot', right: 'on foot', type: 'preposition' },
        { wrong: 'one of the youth pulled', right: 'one of the youths pulled', type: 'plural' },
        { wrong: 'before anyone can catch', right: 'before anyone could catch', type: 'tense' },
        { wrong: 'a injury', right: 'an injury', type: 'article' },
        { wrong: 'a complain', right: 'a complaint', type: 'spelling' },
        { wrong: 'The police is checking', right: 'The police are checking', type: 'sva' },
        { wrong: 'footages', right: 'footage', type: 'uncountable' },
      ],
    },
    {
      id: 'R27', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Deputy Superintendent of Police, Ghatal', from: 'The Sub-Inspector, Daspur Police Station', date: '12 July 2026' },
      points: [
        { en: 'clash between two groups', keys: [['clash*', 'fight*', 'fought']], w: 'what' },
        { en: 'at Daspur market', keys: [['daspur market', 'market at daspur']], w: 'where' },
        { en: 'on 9 July', keys: [['9 july', '9th july']], w: 'when' },
        { en: 'over parking of a van', keys: [['van'], ['park*']], w: 'why' },
        { en: 'four persons injured', keys: [['four', '4'], ['injur*', 'hurt']], w: 'who' },
        { en: 'police picket posted', keys: [['picket', 'posted', 'deployed']], w: null },
      ],
      text: `To
The Deputy Superintendent of Police, Ghatal

Date: 12 July 2026

Subject: Report on a clash at Daspur market

Sir,

I beg to report that a clash took place between two groups of traders at Daspur market on 9 July.

The quarrel started over the parking of a van in front of a shop. At first they abused each other and after that they started to fight with sticks. Four persons were injure in the incident. When I reached at the spot with my force, the crowd disperse. The injured were sent to Ghatal hospital. I have arrested two persons from each side.

The situation is now under control. A police picket has been posted to prevent further trouble.`,
      structure: ['no_closing'],
      grammar: [
        { wrong: 'were injure', right: 'were injured', type: 'passive' },
        { wrong: 'reached at the spot', right: 'reached the spot', type: 'preposition' },
        { wrong: 'the crowd disperse', right: 'the crowd dispersed', type: 'tense' },
      ],
    },
    {
      id: 'R28', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Berhampore', date: '11 February' },
      points: [
        { en: 'book fair opened', keys: [['book fair']], w: 'what' },
        { en: 'at Barrack Square', keys: [['barrack square']], w: 'where' },
        { en: 'on Friday', keys: [['friday']], w: 'when' },
        { en: 'inaugurated by a famous poet', keys: [['poet']], w: 'who' },
        { en: 'sixty stalls', keys: [['sixty', '60'], ['stall*']], w: null },
        { en: 'will continue for ten days', keys: [['ten days', '10 days']], w: null },
      ],
      text: `Book Fair Opens

Berhampore, 11 February: The annual book fair was started at Barrack Square on Friday. A famous poet of Bengal inaugurate the fair by lighting a lamp.

There are sixty stall in the fair this year. Publishers from Kolkata and Dhaka have came with new books. A large number of students visit the fair on the first day itself. They bought story books, dictionary and books for competitive examinations.`,
      structure: ['too_short', 'point_missing:5'],
      grammar: [
        { wrong: 'was started', right: 'started', type: 'verb_form' },
        { wrong: 'poet of Bengal inaugurate', right: 'poet of Bengal inaugurated', type: 'tense' },
        { wrong: 'sixty stall', right: 'sixty stalls', type: 'plural' },
        { wrong: 'have came', right: 'have come', type: 'verb_form' },
        { wrong: 'students visit the fair', right: 'students visited the fair', type: 'tense' },
        { wrong: 'story books, dictionary', right: 'story books, dictionaries', type: 'plural' },
      ],
    },
    {
      id: 'R29', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The President, Youth Welfare Committee, Durgapur', from: 'The Secretary', date: '12 July 2026' },
      points: [
        { en: 'free eye check-up camp', keys: [['eye'], ['camp']], w: 'what' },
        { en: 'at Benachity community hall', keys: [['benachity']], w: 'where' },
        { en: 'on 4 July', keys: [['4 july', '4th july']], w: 'when' },
        { en: '120 poor people examined', keys: [['120'], ['examin*', 'check*', 'tested']], w: 'who' },
        { en: 'spectacles given free', keys: [['spectacle*', 'glasses']], w: null },
        { en: '15 cataract patients referred to hospital', keys: [['cataract']], w: null },
      ],
      text: `To
The President, Youth Welfare Committee, Durgapur

Date: 12 July 2026

Subject: Report on a free eye check-up camp

Respected Sir,

With due respect I want to inform you that our committee arranged an free eye check-up camp at Benachity Community Hall on 4 July. Many poor people of our locality can not afford to visit a eye specialist. So this camp was very helpful for them.

Four doctors examined 120 peoples from morning to evening. They were given medicines at free of cost. Spectacles were also distribute to fifty old persons. The doctors found that fifteen patients had cataract. They were adviced to go to the Sub-Divisional Hospital for an operation. The local people thanked us and requested to organise such camp every year.

Yours faithfully,
T. Roy
Secretary`,
      structure: [],
      grammar: [
        { wrong: 'an free', right: 'a free', type: 'article' },
        { wrong: 'a eye specialist', right: 'an eye specialist', type: 'article' },
        { wrong: '120 peoples', right: '120 people', type: 'plural' },
        { wrong: 'at free of cost', right: 'free of cost', type: 'preposition' },
        { wrong: 'were also distribute', right: 'were also distributed', type: 'passive' },
        { wrong: 'adviced', right: 'advised', type: 'spelling' },
        { wrong: 'requested to organise', right: 'requested us to organise', type: 'other' },
        { wrong: 'such camp every year', right: 'such a camp every year', type: 'article' },
      ],
    },
    {
      id: 'R30', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Kharagpur', date: '28 September' },
      points: [
        { en: 'fire in a slum', keys: [['fire'], ['slum*']], w: 'what' },
        { en: 'near the railway yard', keys: [['railway yard']], w: 'where' },
        { en: 'on Wednesday afternoon', keys: [['wednesday']], w: 'when' },
        { en: 'from a cooking stove', keys: [['stove*', 'oven*']], w: 'why' },
        { en: 'forty huts burnt', keys: [['forty', '40'], ['hut*']], w: null },
        { en: 'homeless given food by an NGO', keys: [['ngo', 'voluntary organisation', 'voluntary organization']], w: 'who' },
      ],
      text: `Slum Fire Leaves Many Homeless
By a Staff Correspondent

Kharagpur, 28 September: A terrible fire broke out in a slum near the railway yard on Wednesday afternoon and about forty huts was burnt to ashes.

It is said that the fire started from a cooking stove in one of the hut. As the wind was blowing strongly, it spread very fastly. The slum dwellers ran out with their children, but they could not able to save their belongings. A old man was slightly injured.

Fire brigade reached the spot after one hour because the road is very narrow. Three engines took two hours for control the fire. A local NGO has given the homeless peoples food and clothes. Many of them are still living under the open sky.

Such fires are very common in our country. Last year also a slum in Kolkata was burnt and many poor families lost everything. The government should give pucca houses to the slum dwellers. It should also keep water tanks and sand near every slum. Unless we take these steps, the poor will continue to suffer again and again in the coming days.`,
      structure: ['too_long'],
      grammar: [
        { wrong: 'huts was burnt', right: 'huts were burnt', type: 'sva' },
        { wrong: 'one of the hut', right: 'one of the huts', type: 'plural' },
        { wrong: 'very fastly', right: 'very fast', type: 'other' },
        { wrong: 'could not able to', right: 'were not able to', type: 'verb_form' },
        { wrong: 'A old man', right: 'An old man', type: 'article' },
        { wrong: 'Fire brigade reached', right: 'The fire brigade reached', type: 'article' },
        { wrong: 'the road is very narrow', right: 'the road was very narrow', type: 'tense' },
        { wrong: 'for control the fire', right: 'to control the fire', type: 'verb_form' },
        { wrong: 'homeless peoples', right: 'homeless people', type: 'plural' },
      ],
    },
  ],
};
