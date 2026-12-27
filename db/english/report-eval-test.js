// Blind evaluation set (test half) for the short-report checker.
module.exports = {
  REPORTS: [
    {
      id: 'R31', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Berhampore', date: '6 August' },
      points: [
        { en: 'fire in the chemistry laboratory', keys: [['fire'], ['laborator*', 'lab']], w: 'what' },
        { en: 'at Gandhi Vidyapith school', keys: [['gandhi vidyapith']], w: 'where' },
        { en: 'on Wednesday afternoon', keys: [['wednesday']], w: 'when' },
        { en: 'a bottle of spirit fell near a burner', keys: [['spirit'], ['burner', 'flame', 'lamp']], w: 'why' },
        { en: 'two students received minor burns', keys: [['two', '2'], ['burns', 'burnt', 'burned', 'injur*', 'hurt']], w: 'who' },
        { en: 'teachers used sand and a fire extinguisher', keys: [['sand', 'extinguisher*']], w: 'how' },
      ],
      text: `Fire in School Laboratory
By a Staff Correspondent

Berhampore, 6 August: A fire broke out in the chemistry laboratory of Gandhi Vidyapith on Wednesday afternoon, creating panic among student.

The students of class XI was doing a practical class at that time. Suddenly a bottle of spirit fell near a burner and catch fire. The flames spread to a wooden table and some books. The teachers immediately took all the students out of the room. They throw sand on the flames and used a fire extinguisher. The fire was control within twenty minutes.

The headmaster said that the school will buy two more extinguisher. He also said that the laboratory would remain closed for one week.`,
      structure: ['point_missing:4'],
      grammar: [
        { wrong: 'among student', right: 'among students', type: 'plural' },
        { wrong: 'class XI was', right: 'class XI were', type: 'sva' },
        { wrong: 'and catch fire', right: 'and caught fire', type: 'tense' },
        { wrong: 'They throw sand', right: 'They threw sand', type: 'tense' },
        { wrong: 'was control', right: 'was controlled', type: 'passive' },
        { wrong: 'the school will buy', right: 'the school would buy', type: 'tense' },
        { wrong: 'two more extinguisher', right: 'two more extinguishers', type: 'plural' },
      ],
    },
    {
      id: 'R32', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The District Magistrate, Uttar Dinajpur', from: 'The Block Development Officer, Itahar', date: '4 September 2026' },
      points: [
        { en: 'a wooden bridge collapsed', keys: [['bridge'], ['collaps*', 'broke*', 'fell']], w: 'what' },
        { en: 'over the canal at Sonapur', keys: [['sonapur']], w: 'where' },
        { en: 'on 2 September', keys: [['2 september', '2nd september']], w: 'when' },
        { en: 'a loaded tractor was crossing it', keys: [['tractor']], w: 'why' },
        { en: 'three persons injured', keys: [['three', '3'], ['injur*', 'hurt']], w: 'who' },
        { en: 'temporary ferry service needed', keys: [['ferry', 'boat*']], w: null },
      ],
      text: `To
The District Magistrate, Uttar Dinajpur

Date: 4 September 2026

Subject: Report on the collapse of a bridge at Sonapur

I beg to report that the wooden bridge over the canal at Sonapur has collapsed on 2 September at about 11 a.m.

The bridge was very old and it was not repair for many years. When a tractor loaded with bricks was crossing it, the middle part suddenly broke down. Three persons fell into water and got injured. They were took to the Itahar hospital.

Now the villagers of five village cannot go to the market directly. Students have to walk four kilometres extra for reach their school. I request you to arrange a temporary ferry service and to sanction fund for a concrete bridge.

Yours faithfully,
D. Barman
Block Development Officer`,
      structure: ['no_salutation'],
      grammar: [
        { wrong: 'has collapsed on 2 September', right: 'collapsed on 2 September', type: 'tense' },
        { wrong: 'it was not repair', right: 'it had not been repaired', type: 'passive' },
        { wrong: 'fell into water', right: 'fell into the water', type: 'article' },
        { wrong: 'were took', right: 'were taken', type: 'verb_form' },
        { wrong: 'five village', right: 'five villages', type: 'plural' },
        { wrong: 'for reach', right: 'to reach', type: 'verb_form' },
        { wrong: 'sanction fund', right: 'sanction funds', type: 'plural' },
      ],
    },
    {
      id: 'R33', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Barasat', date: '18 December' },
      points: [
        { en: 'district book fair opened', keys: [['book fair']], w: 'what' },
        { en: 'on the Kachari ground', keys: [['kachari']], w: 'where' },
        { en: 'on Friday', keys: [['friday']], w: 'when' },
        { en: 'inaugurated by a well-known poet', keys: [['poet']], w: 'who' },
        { en: 'about eighty stalls', keys: [['eighty', '80'], ['stall*']], w: null },
        { en: 'open till 27 December', keys: [['27 december', '27th december']], w: null },
      ],
      text: `District Book Fair Opens
By a Staff Correspondent

Barasat, 18 December: The annual district book fair, which is one of the most popular events of the town, opened on the Kachari ground on Friday.

A well-known poet, whose poems are taught in many schools, inaugurated the fair. About eighty stalls have been set up this year. The organising committee has also arranged a separate corner for children's books. A large number of people visited the fair on the first day.

"Reading gives us a pleasure that nothing else can give," the poet said. The secretary of the committee said that the fair would remain open till 27 December and that no entry fee would be charged.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R34', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Chairman, Kalna Municipality', from: 'The Sanitary Inspector', date: '21 January 2026' },
      points: [
        { en: 'stray dog menace', keys: [['stray'], ['dog*']], w: 'what' },
        { en: 'in Ward No. 4', keys: [['ward no. 4', 'ward 4', 'ward number 4']], w: 'where' },
        { en: 'for the last two months', keys: [['two months', '2 months']], w: 'when' },
        { en: 'eleven people bitten', keys: [['eleven', '11'], ['bitten', 'bit', 'bite*']], w: 'who' },
        { en: 'food waste dumped by roadside', keys: [['waste', 'leftover*', 'garbage']], w: 'why' },
        { en: 'vaccination drive needed', keys: [['vaccin*']], w: null },
      ],
      text: `To
The Chairman, Kalna Municipality

Date: 21 January 2026

Subject: Report on the menace of stray dogs in Ward No. 4

Sir,

I wish to report that the number of stray dogs in Ward No. 4 is increasing rapidly for the last two months. So far, eleven persons has been bitten, and most of them are childrens. The main reason is that some hotels and shops throws their food waste beside the road. The dogs gather there in large number and fight with each other. At night they chase the cyclists and people is afraid to go out. I therefore request you to arrange an vaccination and sterilisation drive and to stop the dumping of waste as soon as possible.

Yours faithfully,
K. Dey
Sanitary Inspector`,
      structure: ['one_block'],
      grammar: [
        { wrong: 'is increasing rapidly for the last two months', right: 'has been increasing rapidly for the last two months', type: 'tense' },
        { wrong: 'persons has been', right: 'persons have been', type: 'sva' },
        { wrong: 'childrens', right: 'children', type: 'plural' },
        { wrong: 'shops throws', right: 'shops throw', type: 'sva' },
        { wrong: 'in large number', right: 'in large numbers', type: 'plural' },
        { wrong: 'people is afraid', right: 'people are afraid', type: 'sva' },
        { wrong: 'an vaccination', right: 'a vaccination', type: 'article' },
      ],
    },
    {
      id: 'R35', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Ranaghat', date: '14 March' },
      points: [
        { en: 'bicycle stolen', keys: [['bicycle', 'cycle'], ['stolen', 'stole', 'theft']], w: 'what' },
        { en: 'outside the post office', keys: [['post office']], w: 'where' },
        { en: 'on Saturday morning', keys: [['saturday']], w: 'when' },
        { en: 'belongs to a newspaper boy', keys: [['newspaper boy', 'paper boy', 'hawker']], w: 'who' },
        { en: 'thief seen on CCTV', keys: [['cctv', 'camera']], w: 'how' },
      ],
      text: `Newspaper Boy Loses Bicycle

The bicycle of a poor newspaper boy was stole from outside the post office on Saturday morning.

The boy, Raju Das, had keep it there and went inside a nearby building to deliver paper. When he come back after five minutes, it was not there. A CCTV camera shows that a man in a blue shirt rode away with it. Raju has made a complaint in the police station.`,
      structure: ['no_dateline', 'too_short'],
      grammar: [
        { wrong: 'was stole', right: 'was stolen', type: 'passive' },
        { wrong: 'had keep', right: 'had kept', type: 'verb_form' },
        { wrong: 'deliver paper', right: 'deliver papers', type: 'plural' },
        { wrong: 'he come back', right: 'he came back', type: 'tense' },
        { wrong: 'complaint in the police station', right: 'complaint at the police station', type: 'preposition' },
      ],
    },
    {
      id: 'R36', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Divisional Forest Officer, Nadia', from: 'The Range Officer, Bethuadahari', date: '23 May 2026' },
      points: [
        { en: 'trees uprooted by a storm', keys: [['tree*'], ['storm']], w: 'what' },
        { en: 'on the Krishnanagar Road', keys: [['krishnanagar road']], w: 'where' },
        { en: 'on 21 May', keys: [['21 may', '21st may']], w: 'when' },
        { en: 'traffic stopped for five hours', keys: [['traffic'], ['five hours', '5 hours']], w: null },
        { en: 'a van driver was hurt', keys: [['driver'], ['hurt', 'injur*']], w: 'who' },
        { en: 'workers cut and removed the trees', keys: [['remov*', 'clear*']], w: 'how' },
      ],
      text: `To
The Divisional Forest Officer, Nadia

Date: 23 May 2026

Subject: Report on the fall of trees during the storm

Sir,

I have the honour to report that a severe storm hit our area on the evening of 21 May. About fifteen big tree were uprooted on the Krishnanagar Road.

One of the trees fell on a moving van and it's driver was hurt in the head. Traffic remained stopped for five hours. Many electric wires were also torn, so the whole area was in dark.

Our workers reached to the spot within an hour. With the help of the fire brigade, they cut the branches and remove the trunks. The road was opened at midnight. I am sending herewith a list of the damaged trees for your informations.`,
      structure: ['no_closing'],
      grammar: [
        { wrong: 'big tree were', right: 'big trees were', type: 'plural' },
        { wrong: "it's driver", right: 'its driver', type: 'spelling' },
        { wrong: 'was in dark', right: 'was in the dark', type: 'article' },
        { wrong: 'reached to the spot', right: 'reached the spot', type: 'preposition' },
        { wrong: 'and remove the trunks', right: 'and removed the trunks', type: 'tense' },
        { wrong: 'your informations', right: 'your information', type: 'uncountable' },
      ],
    },
    {
      id: 'R37', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Raiganj', date: '25 January' },
      points: [
        { en: 'voters awareness programme', keys: [['voter*'], ['awareness', 'programme', 'rally', 'campaign']], w: 'what' },
        { en: 'at Raiganj College', keys: [['raiganj college']], w: 'where' },
        { en: 'on Monday', keys: [['monday']], w: 'when' },
        { en: 'organised by the NSS unit', keys: [['nss']], w: 'who' },
        { en: 'many young people do not cast their votes', keys: [['young', 'youth*'], ['vote*']], w: 'why' },
        { en: 'students took an oath', keys: [['oath', 'pledge*']], w: null },
      ],
      text: `Students Learn Value of Vote
By a Staff Correspondent

Raiganj, 25 January: The NSS unit of Raiganj College organised a voters' awareness programme in the college hall on Monday.

The aim was to encourage young people, many of whom does not cast their votes. Around two hundred students attended in the programme. An officer from the election office explained them how to use the voting machine. A short drama was also perform by the students.

It was really a wonderful programme and every college should be ashamed if it does not hold one. At the end, all the students take an oath that they will vote without any fear or greed. The principal thanked to the officer for his valueable speech.`,
      structure: ['opinion'],
      grammar: [
        { wrong: 'many of whom does not', right: 'many of whom do not', type: 'sva' },
        { wrong: 'attended in the programme', right: 'attended the programme', type: 'preposition' },
        { wrong: 'explained them', right: 'explained to them', type: 'preposition' },
        { wrong: 'was also perform', right: 'was also performed', type: 'passive' },
        { wrong: 'students take an oath', right: 'students took an oath', type: 'tense' },
        { wrong: 'they will vote', right: 'they would vote', type: 'tense' },
        { wrong: 'thanked to the officer', right: 'thanked the officer', type: 'preposition' },
        { wrong: 'valueable', right: 'valuable', type: 'spelling' },
      ],
    },
    {
      id: 'R38', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Executive Engineer, Irrigation Department, Malda', from: 'The Pradhan, Panchanandapur Gram Panchayat', date: '8 October 2026' },
      points: [
        { en: 'river bank erosion', keys: [['erosion', 'erod*'], ['bank*']], w: 'what' },
        { en: 'at Panchanandapur', keys: [['panchanandapur']], w: 'where' },
        { en: 'since 1 October', keys: [['1 october', '1st october']], w: 'when' },
        { en: 'twenty houses washed away', keys: [['twenty', '20'], ['house*']], w: 'who' },
        { en: 'strong current after heavy rain', keys: [['current', 'rain*']], w: 'why' },
        { en: 'boulders needed to protect the bank', keys: [['boulder*', 'stone*', 'sandbag*']], w: null },
      ],
      text: `To
The Executive Engineer, Irrigation Department, Malda

Date: 8 October 2026

Subject: Report on river bank erosion at Panchanandapur

Sir,

I beg to report that the Ganga has been eroding its bank at Panchanandapur since 1 October. The heavy rain of the last month has made the current very strong.

So far, twenty houses and a large area of farmland have been washed away. The families who lost their homes are now living on the road under plastic sheets. The primary school, which stands only fifty metres from the river, is also in danger.

The villagers are very anxious. They told me that they had not slept properly for a week. I request you to send boulders and sandbags immediately so that the remaining houses may be saved.

Yours faithfully,
Nurul Islam
Pradhan`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R39', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Tamluk', date: '11 June' },
      points: [
        { en: 'a young man saved a child from drowning', keys: [['saved', 'rescu*'], ['child', 'boy', 'girl']], w: 'what' },
        { en: 'in a pond at Padumbasan', keys: [['padumbasan']], w: 'where' },
        { en: 'on Thursday', keys: [['thursday']], w: 'when' },
        { en: 'Sujit Maity, a van puller', keys: [['sujit']], w: 'who' },
        { en: 'child slipped while playing', keys: [['slip*']], w: 'why' },
        { en: 'he jumped into the water', keys: [['jump*', 'dived', 'dove']], w: 'how' },
      ],
      text: `Everyone in our society should learn swimming, because nobody knows when danger may come. Many peoples forget this simple thing.

On Thursday, a five-year-old boy was playing with his friends near a pond at Padumbasan in Tamluk. Suddenly he slip and fell into the deep water. His friends began to shouting for help.

Sujit Maity, a van puller, was passing by. He at once jumped into pond and saved the boy. The boy was senseless, so he was taken to the hospital. The doctors said that he is out of danger now. The villagers has praised Sujit for his bravery and the panchayat has decided to reward him.`,
      structure: ['no_headline', 'weak_lead'],
      grammar: [
        { wrong: 'Many peoples', right: 'Many people', type: 'plural' },
        { wrong: 'he slip and', right: 'he slipped and', type: 'tense' },
        { wrong: 'began to shouting', right: 'began to shout', type: 'verb_form' },
        { wrong: 'into pond', right: 'into the pond', type: 'article' },
        { wrong: 'he is out of danger', right: 'he was out of danger', type: 'tense' },
        { wrong: 'villagers has praised', right: 'villagers have praised', type: 'sva' },
      ],
    },
    {
      id: 'R40', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Station Manager, Electricity Supply Office, Contai', from: 'The Secretary, Traders Association', date: '17 April 2026' },
      points: [
        { en: 'frequent power cuts', keys: [['power cut*', 'load shedding', 'load-shedding', 'power failure*']], w: 'what' },
        { en: 'at Central Bus Stand market', keys: [['bus stand']], w: 'where' },
        { en: 'since 1 April', keys: [['1 april', '1st april']], w: 'when' },
        { en: 'the transformer is overloaded', keys: [['transformer']], w: 'why' },
        { en: 'shopkeepers and students suffering', keys: [['shopkeeper*', 'trader*', 'student*']], w: 'who' },
        { en: 'a new transformer requested', keys: [['new transformer', 'bigger transformer']], w: null },
      ],
      text: `To
The Station Manager, Electricity Supply Office, Contai

Date: 17 April 2026

Subject: Report on frequent power cuts at Central Bus Stand market

Sir,

I wish to draw your attention to the frequent power cuts in our market near the Central Bus Stand. We are facing this problem since 1 April.

The electricity goes off four or five time every day, and sometimes it does not come back for three hours. It is the hottest part of the year, and the heat inside the small shops is unbearable. The owners of sweet shops and medicine shops is suffering the most, because their things get spoiled without refrigerator. Many shopkeepers have to use generators, which has increased their expenditure.

The students who live in this area are also in trouble. Their examinations are near, but they cannot study in the evening.

We have informed your office by telephone twice, but no any step has been taken. We came to know that the transformer of our area is very old and it cannot bear the load of so much connections. Therefore, I request you to install a new transformer at the earliest and oblige us thereby.

Yours faithfully,
B. Jana
Secretary`,
      structure: ['too_long'],
      grammar: [
        { wrong: 'We are facing', right: 'We have been facing', type: 'tense' },
        { wrong: 'five time every day', right: 'five times every day', type: 'plural' },
        { wrong: 'medicine shops is', right: 'medicine shops are', type: 'sva' },
        { wrong: 'without refrigerator', right: 'without a refrigerator', type: 'article' },
        { wrong: 'no any step', right: 'no step', type: 'other' },
        { wrong: 'so much connections', right: 'so many connections', type: 'other' },
      ],
    },
    {
      id: 'R41', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Howrah', date: '2 October' },
      points: [
        { en: 'missing girl found', keys: [['missing', 'lost'], ['found', 'traced', 'rescued', 'recovered']], w: 'what' },
        { en: 'at Howrah station', keys: [['howrah station']], w: 'where' },
        { en: 'on Thursday night', keys: [['thursday']], w: 'when' },
        { en: 'six-year-old girl', keys: [['six-year-old', 'six year old', '6-year-old', 'six years']], w: 'who' },
        { en: 'got separated in the puja crowd', keys: [['crowd*', 'rush']], w: 'why' },
        { en: 'railway police traced her parents by announcement', keys: [['announc*', 'loudspeaker*']], w: 'how' },
      ],
      text: `Missing Girl Returns to Parents

Howrah, 2 October: A six-year-old girl, who had been missing for several hours, was found at Howrah station on Thursday night.

The girl had came to Kolkata with her parents for see the Puja pandals. While they were returning, she was separated from them in the huge crowd. A railway policeman saw her cry near a ticket counter. She could not told her address. The police gave her some food and made announcement again and again.

After one hour, her parents heard it and rushed to police office. They were very happy to get back their daughter. The mother said that she will never forget their help.`,
      structure: [],
      grammar: [
        { wrong: 'had came', right: 'had come', type: 'verb_form' },
        { wrong: 'for see', right: 'to see', type: 'verb_form' },
        { wrong: 'saw her cry near', right: 'saw her crying near', type: 'verb_form' },
        { wrong: 'could not told', right: 'could not tell', type: 'verb_form' },
        { wrong: 'made announcement', right: 'made announcements', type: 'plural' },
        { wrong: 'to police office', right: 'to the police office', type: 'article' },
        { wrong: 'she will never forget', right: 'she would never forget', type: 'tense' },
      ],
    },
    {
      id: 'R42', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Headmistress, Chinsurah Girls High School', from: 'The Secretary, Eco Club', date: '7 October 2026' },
      points: [
        { en: 'cleanliness drive carried out', keys: [['cleanliness', 'cleaning', 'cleaned']], w: 'what' },
        { en: 'in and around the school', keys: [['campus', 'school']], w: 'where' },
        { en: 'on 2 October', keys: [['2 october', '2nd october', 'gandhi jayanti']], w: 'when' },
        { en: 'sixty students and eight teachers', keys: [['sixty', '60'], ['student*', 'girl*']], w: 'who' },
        { en: 'waste put into separate bins', keys: [['bin*', 'dustbin*']], w: 'how' },
        { en: 'rally with posters', keys: [['rally'], ['poster*', 'placard*']], w: null },
      ],
      text: `To
The Headmistress, Chinsurah Girls High School

Date: 7 October 2026

Madam,

I beg to report that the Eco Club of our school carry out a cleanliness drive in and around the campus.

Sixty students and eight teachers took part in it. We were divided in four groups. One group cleaned the classrooms while other cleaned the playground. We collected a lot of plastics and put the wet and dry waste into separate bins.

After that, we went out in a rally with posters. We requested the shopkeepers not throwing rubbish on the road. Some of them promised to keep dustbins in front of their shops. The programme was a great succes.

Yours obediently,
Ananya Roy
Secretary, Eco Club`,
      structure: ['no_subject', 'point_missing:2'],
      grammar: [
        { wrong: 'carry out a cleanliness', right: 'carried out a cleanliness', type: 'tense' },
        { wrong: 'divided in four groups', right: 'divided into four groups', type: 'preposition' },
        { wrong: 'while other cleaned', right: 'while another cleaned', type: 'other' },
        { wrong: 'a lot of plastics', right: 'a lot of plastic', type: 'uncountable' },
        { wrong: 'not throwing rubbish', right: 'not to throw rubbish', type: 'verb_form' },
        { wrong: 'succes', right: 'success', type: 'spelling' },
      ],
    },
    {
      id: 'R43', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Balurghat', date: '16 November' },
      points: [
        { en: 'python rescued', keys: [['python'], ['rescu*', 'caught', 'captured']], w: 'what' },
        { en: 'from a house at Chakbhrigu', keys: [['chakbhrigu']], w: 'where' },
        { en: 'on Sunday evening', keys: [['sunday']], w: 'when' },
        { en: 'forest department team', keys: [['forest']], w: 'who' },
        { en: 'about eight feet long', keys: [['eight feet', 'eight-foot', '8 feet']], w: null },
        { en: 'to be released in the jungle', keys: [['releas*', 'set free']], w: null },
      ],
      text: `Python Rescued from House

Balurghat, 16 November: A python about eight feet long was rescued from a house at Chakbhrigu on Sunday evening.

The owner of the house, who had gone to feed her hens, first noticed the snake in a corner of the shed. Her family immediately informed the forest department. By the time the team arrived, a crowd had gathered in front of the house.

The team caught the snake carefully and put it into a large sack. A forest officer said that pythons are not poisonous and that they usually avoid human beings. He also said that the snake was healthy and would be released in the jungle. The public have been asked not to kill such animals.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R44', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Durgapur', date: '8 February' },
      points: [
        { en: 'gas cylinder leak caused a fire', keys: [['cylinder*'], ['leak*', 'blast', 'burst', 'explo*', 'fire']], w: 'what' },
        { en: 'at Benachity', keys: [['benachity']], w: 'where' },
        { en: 'on Saturday morning', keys: [['saturday']], w: 'when' },
        { en: 'a woman and her son injured', keys: [['woman', 'housewife', 'mother'], ['injur*', 'burn*', 'hurt']], w: 'who' },
        { en: 'the pipe of the oven was damaged', keys: [['pipe']], w: 'why' },
        { en: 'neighbours put out the fire with wet blankets', keys: [['blanket*']], w: 'how' },
      ],
      text: `Two Injured in Gas Leak Fire
By a Staff Correspondent

Durgapur, 8 February: A woman and her son was seriously injured when a gas cylinder leaked and caught fire at Benachity in Saturday morning.

The woman was preparing breakfast in her kitchen. The pipe of the oven was damage and gas was coming out from it. As soon as she lighted a match, the whole room catches fire. Hearing their screams, the neighbours ran to the house. They put out the fire with wet blankets and took the injureds to a nursing home.

The doctor said that the condition of the boy are stable. Police say that such accidents happen due to carelessness. People should checked their gas pipes regularly.`,
      structure: [],
      grammar: [
        { wrong: 'her son was', right: 'her son were', type: 'sva' },
        { wrong: 'in Saturday morning', right: 'on Saturday morning', type: 'preposition' },
        { wrong: 'was damage', right: 'was damaged', type: 'passive' },
        { wrong: 'room catches fire', right: 'room caught fire', type: 'tense' },
        { wrong: 'the injureds', right: 'the injured', type: 'plural' },
        { wrong: 'condition of the boy are', right: 'condition of the boy is', type: 'sva' },
        { wrong: 'should checked', right: 'should check', type: 'verb_form' },
      ],
    },
    {
      id: 'R45', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Sub-Divisional Officer, Jhargram', from: 'The Food Safety Officer', date: '19 June 2026' },
      points: [
        { en: 'raid on food stalls', keys: [['raid*', 'inspect*'], ['stall*', 'shop*', 'hotel*']], w: 'what' },
        { en: 'at the Jubilee market', keys: [['jubilee']], w: 'where' },
        { en: 'on 17 June', keys: [['17 june', '17th june']], w: 'when' },
        { en: 'stale food and harmful colours found', keys: [['stale', 'rotten'], ['colour*', 'color*']], w: null },
        { en: 'five shop owners warned', keys: [['five', '5'], ['warn*', 'fine*']], w: 'who' },
        { en: 'after complaints of stomach illness', keys: [['complain*'], ['stomach', 'sick', 'ill*']], w: 'why' },
      ],
      text: `To
The Sub-Divisional Officer, Jhargram

Subject: Report on the inspection of food stalls

Sir,

Good food is very necessary for health. Our department always try to protect the health of the people.

We had received many complaints that people were suffering from stomach pain after eating outside. So my team raided the food stalls of Jubilee market on 17 June. We found stale meat and harmful colours in several shops. The cooking oil was been used again and again. Five owners were warned and the bad food was destroied on the spot. Samples have been sent to laboratory for testing. I shall submit the report as soon as I will receive it.

Yours faithfully,
R. Hansda
Food Safety Officer`,
      structure: ['no_dateline', 'weak_lead'],
      grammar: [
        { wrong: 'department always try', right: 'department always tries', type: 'sva' },
        { wrong: 'was been used', right: 'was being used', type: 'passive' },
        { wrong: 'destroied', right: 'destroyed', type: 'spelling' },
        { wrong: 'sent to laboratory', right: 'sent to the laboratory', type: 'article' },
        { wrong: 'as soon as I will receive', right: 'as soon as I receive', type: 'tense' },
      ],
    },
  ],
};
