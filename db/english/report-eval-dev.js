// Blind evaluation set (dev half) for the short-report checker.
module.exports = {
  REPORTS: [
    {
      id: 'R01', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Bardhaman', date: '12 July' },
      points: [
        { en: 'bus overturned', keys: [['bus'], ['overturn*', 'turned over', 'toppled']], w: 'what' },
        { en: 'near Curzon Gate', keys: [['curzon gate']], w: 'where' },
        { en: 'on Tuesday morning', keys: [['tuesday']], w: 'when' },
        { en: 'twelve passengers injured', keys: [['twelve', '12'], ['injur*', 'hurt', 'wound*']], w: 'who' },
        { en: 'driver tried to avoid a cyclist', keys: [['cyclist', 'bicycle', 'cycle']], w: 'why' },
        { en: 'injured taken to Burdwan Medical College', keys: [['medical college', 'hospital']], w: null },
      ],
      text: `Twelve Hurt as Bus Overturns
By a Staff Correspondent

Bardhaman, 12 July: Twelve passengers were injured when a private bus overturned near Curzon Gate on Tuesday morning.

The bus was going from Katwa to Bardhaman with about forty people. At around 8.30 a.m., the driver tried to avoid a cyclist and lost control of the vehicle. Local shopkeepers rushed to the spot and pulled the passengers out through the windows.

The injured were taken to Burdwan Medical College, where three of them are still being treated. "We heard a loud noise and ran out," said a tea seller. Police have seized the bus and started an inquiry.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R02', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Block Development Officer, Arambagh', from: 'The Gram Panchayat Secretary', date: '12 July 2026' },
      points: [
        { en: 'flood in Harinkhola village', keys: [['flood*'], ['harinkhola']], w: 'what' },
        { en: 'since 9 July', keys: [['9 july', '9th july']], w: 'when' },
        { en: 'river embankment broke', keys: [['embankment', 'bank'], ['broke*', 'breach*', 'collapse*']], w: 'why' },
        { en: 'about 200 families affected', keys: [['200', 'two hundred'], ['famil*']], w: 'who' },
        { en: 'people sheltered in the high school', keys: [['school'], ['shelter*']], w: 'where' },
        { en: 'drinking water and medicine needed', keys: [['drinking water'], ['medicine*']], w: null },
      ],
      text: `To
The Block Development Officer, Arambagh

Date: 12 July 2026

Subject: Report on the flood in Harinkhola village

Sir,

I beg to report that Harinkhola village has been under flood water since 9 July. The embankment of the Dwarakeswar river broke after three days of heavy rain.

About 200 families have been affected, and many mud houses have collapsed. Most of these people have taken shelter in Harinkhola High School. The road that connects the village with Arambagh town is still under water, so boats are being used to carry food.

There is a serious shortage of drinking water and medicine. I request you to send a medical team and relief materials as early as possible.

Yours faithfully,
Tapas Mondal
Secretary`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R03', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Siliguri', date: '5 March' },
      points: [
        { en: 'blood donation camp held', keys: [['blood'], ['camp']], w: 'what' },
        { en: 'at Netaji Club ground', keys: [['netaji club']], w: 'where' },
        { en: 'on Sunday', keys: [['sunday']], w: 'when' },
        { en: '65 people donated blood', keys: [['65', 'sixty-five'], ['donat*']], w: 'who' },
        { en: 'to meet summer shortage of blood', keys: [['summer'], ['shortage', 'crisis']], w: 'why' },
        { en: 'donors given certificates', keys: [['certificate*']], w: null },
      ],
      text: `Netaji Club Holds Blood Donation Camp
By a Staff Correspondent

Siliguri, 5 March: A blood donation camp was held at the Netaji Club ground on Sunday, where 65 people donated blood.

The club organised the camp because hospitals usually face a shortage of blood in summer. The local councillor opened the programme at 10 a.m. Doctors and nurses from Siliguri District Hospital checked every donor before taking blood.

Twenty of the donors were women, and many of them were giving blood for the first time. Every donor was given a certificate, fruit and a small gift. The club secretary said that they would arrange such a camp every year and hoped that more young people would join it.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R04', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Malda', date: '18 April' },
      points: [
        { en: 'fire destroyed six shops', keys: [['fire'], ['six', '6']], w: 'what' },
        { en: 'at Rathbari market', keys: [['rathbari']], w: 'where' },
        { en: 'on Friday night', keys: [['friday']], w: 'when' },
        { en: 'short circuit suspected', keys: [['short circuit', 'short-circuit']], w: 'why' },
        { en: 'three fire engines put out the fire', keys: [['three', '3'], ['fire engine*', 'fire tender*']], w: 'how' },
        { en: 'no one was injured', keys: [['no one', 'nobody', 'none', 'no casualt*']], w: 'who' },
      ],
      text: `Malda, 18 April: A fire destroyed six shops at Rathbari market on Friday night.

The fire started in a cloth shop at about 11 p.m. and quickly spread to the shops beside it. Local people tried to control it with buckets of water, but they failed. Then they called the fire station. Three fire engines reached the spot and put out the fire after two hours.

No one was injured because all the shops were closed at that time. However, goods worth several lakhs of rupees were burnt. The police suspect that a short circuit caused the fire. The shop owners have asked the government for help.`,
      structure: ['no_headline'],
      grammar: [],
    },
    {
      id: 'R05', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Headmaster, Suri Vidyasagar High School', from: 'The Sports Secretary', date: '12 July 2026' },
      points: [
        { en: 'annual sports day held', keys: [['sports']], w: 'what' },
        { en: 'on 8 July', keys: [['8 july', '8th july']], w: 'when' },
        { en: 'on the school playground', keys: [['playground', 'school ground']], w: 'where' },
        { en: '150 students took part', keys: [['150'], ['student*']], w: 'who' },
        { en: 'SDO was the chief guest', keys: [['sdo', 'sub-divisional officer']], w: null },
        { en: 'Blue House became champion', keys: [['blue house']], w: null },
      ],
      text: `Date: 12 July 2026

Subject: Report on the Annual Sports Day

I wish to report that our school held its Annual Sports Day on 8 July on the school playground. The Sub-Divisional Officer of Suri was the chief guest and hoisted the school flag at 9 a.m.

About 150 students took part in running, long jump, high jump and other events. A race for teachers was also arranged, which everyone enjoyed very much. The students of all four houses joined the march past.

Blue House won the largest number of prizes and became the champion. The chief guest gave away the prizes and advised the students to play every day. The programme ended peacefully at 4 p.m.

Yours faithfully,
Rahul Ghosh
Sports Secretary`,
      structure: ['no_salutation'],
      grammar: [],
    },
    {
      id: 'R06', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Krishnanagar', date: '3 June' },
      points: [
        { en: 'theft at a jewellery shop', keys: [['theft', 'stole*', 'burgl*', 'robbery'], ['jewel*']], w: 'what' },
        { en: 'at Station Road', keys: [['station road']], w: 'where' },
        { en: 'on Monday night', keys: [['monday']], w: 'when' },
        { en: 'gold worth five lakh rupees taken', keys: [['gold'], ['five lakh*', '5 lakh*']], w: null },
        { en: 'thieves broke the back door', keys: [['back door']], w: 'how' },
        { en: 'one suspect arrested', keys: [['arrest*', 'held', 'caught']], w: 'who' },
      ],
      text: `Theft at Jewellery Shop

Krishnanagar, 3 June: Some thieves has stolen gold ornaments from a jewellery shop on Station Road on Monday night.

The thieves break the back door of the shop and entered inside. They took gold worth about five lakh rupees. In the next morning, the owner come to open the shop and saw that the almirah was empty. He immediately informed to the police.

Police reached the spot and collected fingerprint from the room. They also checked the CCTV camera of a nearby bank. One suspect has been arrest from the bus stand. The other peoples are still absconding. Local traders said that theft is increasing in the area and demanded night patrolling.`,
      structure: [],
      grammar: [
        { wrong: 'thieves has stolen', right: 'thieves stole', type: 'sva' },
        { wrong: 'The thieves break', right: 'The thieves broke', type: 'tense' },
        { wrong: 'entered inside', right: 'entered it', type: 'other' },
        { wrong: 'In the next morning', right: 'The next morning', type: 'preposition' },
        { wrong: 'the owner come', right: 'the owner came', type: 'tense' },
        { wrong: 'informed to the police', right: 'informed the police', type: 'preposition' },
        { wrong: 'collected fingerprint', right: 'collected fingerprints', type: 'plural' },
        { wrong: 'has been arrest', right: 'has been arrested', type: 'passive' },
        { wrong: 'other peoples', right: 'other people', type: 'plural' },
      ],
    },
    {
      id: 'R07', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Sub-Divisional Officer, Diamond Harbour', from: 'The Officer-in-Charge, River Police', date: '12 July 2026' },
      points: [
        { en: 'boat capsized', keys: [['boat'], ['capsiz*', 'sank', 'sunk', 'overturn*']], w: 'what' },
        { en: 'in the Hooghly near Nurpur ghat', keys: [['nurpur']], w: 'where' },
        { en: 'on 10 July', keys: [['10 july', '10th july']], w: 'when' },
        { en: 'boat was overloaded', keys: [['overload*', 'too many passengers']], w: 'why' },
        { en: 'eighteen passengers rescued', keys: [['eighteen', '18'], ['rescu*', 'saved']], w: 'how' },
        { en: 'one child missing', keys: [['child', 'boy', 'girl'], ['missing']], w: 'who' },
      ],
      text: `To
The Sub-Divisional Officer, Diamond Harbour

Date: 12 July 2026

Subject: Report on boat accident near Nurpur ghat

Sir,

I have the honour to report that a country boat was capsized in the Hooghly near Nurpur ghat on 10 July.

The boat was carry nineteen passengers, although its capacity was only twelve. It was overload and there was a strong wind also. Near the middle of river, the boat suddenly turned over. Fishermen jumped into water and rescued eighteen persons. A boy of seven years is still missing. Divers are searching him since yesterday.

I have lodged a case against the boat owner. I request you to take necessary steps so that such accident do not happen again.

Yours faithfully,
S. Halder
Officer-in-Charge`,
      structure: [],
      grammar: [
        { wrong: 'was capsized', right: 'capsized', type: 'verb_form' },
        { wrong: 'was carry', right: 'was carrying', type: 'verb_form' },
        { wrong: 'It was overload', right: 'It was overloaded', type: 'verb_form' },
        { wrong: 'middle of river', right: 'middle of the river', type: 'article' },
        { wrong: 'jumped into water', right: 'jumped into the water', type: 'article' },
        { wrong: 'are searching him since yesterday', right: 'have been searching for him since yesterday', type: 'tense' },
        { wrong: 'such accident do not happen', right: 'such accidents do not happen', type: 'plural' },
      ],
    },
    {
      id: 'R08', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Asansol', date: '22 February' },
      points: [
        { en: 'road accident between truck and motorcycle', keys: [['truck', 'lorry'], ['motorcycle', 'motorbike', 'bike']], w: 'what' },
        { en: 'on GT Road', keys: [['gt road', 'g.t. road']], w: 'where' },
        { en: 'on Wednesday evening', keys: [['wednesday']], w: 'when' },
        { en: 'a college student died', keys: [['student'], ['died', 'killed', 'dead']], w: 'who' },
        { en: 'truck was speeding', keys: [['speed*', 'very fast', 'rash*']], w: 'why' },
        { en: 'angry people blocked the road', keys: [['block*']], w: null },
      ],
      text: `Student Killed on GT Road
By a Staff Correspondent

Asansol, 22 February: A college student was died and his friend was seriously injure when a truck hit their motorcycle on GT Road on Wednesday evening.

The two students were returning to home after their classes. The truck was coming in very high speed from the opposite side. It dashed the motorcycle and ran away. Neither of them were wearing a helmet.

After the accident, angry local people blocked the road for one hour. They said that there is no traffic police at the crossing. Police came and convinced them to lift the blockade. The injured boy is admit in the district hospital and his condition is critical.`,
      structure: [],
      grammar: [
        { wrong: 'was died', right: 'died', type: 'verb_form' },
        { wrong: 'was seriously injure', right: 'was seriously injured', type: 'passive' },
        { wrong: 'returning to home', right: 'returning home', type: 'preposition' },
        { wrong: 'coming in very high speed', right: 'coming at very high speed', type: 'preposition' },
        { wrong: 'It dashed the motorcycle', right: 'It dashed into the motorcycle', type: 'preposition' },
        { wrong: 'is admit in the district hospital', right: 'has been admitted to the district hospital', type: 'passive' },
      ],
    },
    {
      id: 'R09', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Haldia', date: '15 January' },
      points: [
        { en: 'river water polluted', keys: [['pollut*'], ['river']], w: 'what' },
        { en: 'Haldi river', keys: [['haldi river', 'river haldi']], w: 'where' },
        { en: 'factory waste thrown into the river', keys: [['factory', 'factories'], ['waste*', 'chemical*']], w: 'why' },
        { en: 'many fish died', keys: [['fish*'], ['died', 'dead', 'dying']], w: null },
        { en: 'fishermen are losing income', keys: [['fishermen', 'fisherman'], ['income', 'earn*', 'livelihood']], w: 'who' },
        { en: 'pollution board collected water samples', keys: [['sample*']], w: 'how' },
      ],
      text: `Pollution Kills Fish in Haldi River

Haldia, 15 January: In my opinion, the government is very careless about our rivers. Thousands of fishes were found dead in the Haldi river near Haldia on Saturday.

The villagers says that some factories throw their waste into the river at night. The water has became black and it gives bad smell. Many fishermen depend on this river for there livelihood. Now they cannot catch any fish and their family are suffering.

Yesterday, officers of the Pollution Control Board visit the area and collected water samples. They told that action will be taken after the report come. The villagers demand that the factories should be closed until they clean the waste properly.`,
      structure: ['opinion', 'weak_lead'],
      grammar: [
        { wrong: 'Thousands of fishes', right: 'Thousands of fish', type: 'plural' },
        { wrong: 'The villagers says', right: 'The villagers say', type: 'sva' },
        { wrong: 'has became', right: 'has become', type: 'verb_form' },
        { wrong: 'gives bad smell', right: 'gives a bad smell', type: 'article' },
        { wrong: 'for there livelihood', right: 'for their livelihood', type: 'spelling' },
        { wrong: 'their family are', right: 'their families are', type: 'plural' },
        { wrong: 'Control Board visit', right: 'Control Board visited', type: 'tense' },
        { wrong: 'They told that', right: 'They said that', type: 'other' },
        { wrong: 'the report come', right: 'the report comes', type: 'sva' },
      ],
    },
    {
      id: 'R10', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Chief Medical Officer of Health, Purulia', from: 'The Health Worker, Jhalda', date: '12 July 2026' },
      points: [
        { en: 'dengue awareness camp held', keys: [['dengue'], ['camp', 'awareness']], w: 'what' },
        { en: 'at Jhalda primary school', keys: [['primary school']], w: 'where' },
        { en: 'on 6 July', keys: [['6 july', '6th july']], w: 'when' },
        { en: 'about 90 villagers attended', keys: [['90', 'ninety'], ['villager*', 'people']], w: 'who' },
        { en: 'told not to let water stand', keys: [['stagnant', 'collect*', 'stand*']], w: 'how' },
        { en: 'mosquito nets distributed', keys: [['mosquito net*']], w: null },
      ],
      text: `To
The Chief Medical Officer of Health, Purulia

Date: 12 July 2026

Sir,

I beg to report that we organised a dengue awarness camp at Jhalda Primary School on 6 July. The camp was organised because several persons of this area had suffered from fever last month. About 90 villagers were attended the camp. Most of them was women. A doctor from the block hospital explained them how dengue spreads. He advised them not to allow water to stand in pots, tyres and drains. He also requested them for using mosquito net at night. After the meeting, fifty mosquito nets were distributed between the poor families. The villagers asked many question and promised to keep their surrounding clean.

Yours faithfully,
Mita Mahato
Health Worker`,
      structure: ['no_subject', 'one_block'],
      grammar: [
        { wrong: 'awarness', right: 'awareness', type: 'spelling' },
        { wrong: 'were attended', right: 'attended', type: 'verb_form' },
        { wrong: 'Most of them was', right: 'Most of them were', type: 'sva' },
        { wrong: 'explained them', right: 'explained to them', type: 'preposition' },
        { wrong: 'requested them for using mosquito net', right: 'requested them to use mosquito nets', type: 'verb_form' },
        { wrong: 'between the poor families', right: 'among the poor families', type: 'preposition' },
        { wrong: 'many question', right: 'many questions', type: 'plural' },
        { wrong: 'their surrounding', right: 'their surroundings', type: 'plural' },
      ],
    },
    {
      id: 'R11', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Bankura', date: '27 August' },
      points: [
        { en: 'public meeting on water problem', keys: [['meeting'], ['water']], w: 'what' },
        { en: 'at the town hall', keys: [['town hall']], w: 'where' },
        { en: 'on Thursday', keys: [['thursday']], w: 'when' },
        { en: 'MLA presided', keys: [['mla']], w: 'who' },
        { en: 'many tube wells are out of order', keys: [['tube well*', 'tubewell*', 'tube-well*']], w: 'why' },
        { en: 'new pipeline promised within six months', keys: [['pipeline', 'pipe line'], ['six months', '6 months']], w: null },
      ],
      text: `Meeting on Water Crisis
By a Staff Correspondent

bankura, 27 August: A public meeting was held at the town hall on thursday to discuss about the water problem of the town.

The local MLA presided over the meeting. Nearly three hundred people was present there. Many residents complained that most of the tube wells in their wards are out of order since April. Women have to walk a long distance to fetch water.

The MLA listened their problems patiently. He said that a new pipeline would be laid within six months and till then water tankers would be send to every ward. The residents were happy to hear this informations and thanked him.`,
      structure: [],
      grammar: [
        { wrong: 'bankura', right: 'Bankura', type: 'capital' },
        { wrong: 'on thursday', right: 'on Thursday', type: 'capital' },
        { wrong: 'discuss about', right: 'discuss', type: 'preposition' },
        { wrong: 'people was present', right: 'people were present', type: 'sva' },
        { wrong: 'are out of order since April', right: 'have been out of order since April', type: 'tense' },
        { wrong: 'listened their problems', right: 'listened to their problems', type: 'preposition' },
        { wrong: 'would be send', right: 'would be sent', type: 'passive' },
        { wrong: 'this informations', right: 'this information', type: 'uncountable' },
      ],
    },
    {
      id: 'R12', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Superintendent of Police, Birbhum', from: 'The Officer-in-Charge, Bolpur Police Station', date: '12 July 2026' },
      points: [
        { en: 'gang of thieves arrested', keys: [['arrest*', 'caught'], ['thieves', 'gang']], w: 'what' },
        { en: 'near Bolpur railway station', keys: [['railway station']], w: 'where' },
        { en: 'on the night of 11 July', keys: [['11 july', '11th july']], w: 'when' },
        { en: 'four persons', keys: [['four', '4']], w: 'who' },
        { en: 'seven stolen motorcycles recovered', keys: [['seven', '7'], ['motorcycle*', 'motorbike*', 'bike*']], w: null },
        { en: 'acted on secret information', keys: [['secret', 'tip', 'source*'], ['inform*', 'tip', 'source*']], w: 'how' },
      ],
      text: `To
The Superintendent of Police, Birbhum

Date: 12 July 2026

Subject: Report on arrest of a gang of thieves

Sir,

I have the honour to inform you that four members of a gang of thieves have been arrested near Bolpur railway station on the night of 11 July.

We had got a secret informations that some persons would come there to sell stolen vehicles. Accordingly, a police team wait near the station from 9 p.m. When the accused arrived, they tried to flee away, but our constables catched them. During interrogation they confessed their crime. Seven stolen motorcycle were recovered from a godown. They will be produce before the court today.

Yours faithfully,
A. Mukherjee
Officer-in-Charge`,
      structure: [],
      grammar: [
        { wrong: 'have been arrested near', right: 'were arrested near', type: 'tense' },
        { wrong: 'a secret informations', right: 'secret information', type: 'uncountable' },
        { wrong: 'a police team wait', right: 'a police team waited', type: 'tense' },
        { wrong: 'flee away', right: 'flee', type: 'other' },
        { wrong: 'catched', right: 'caught', type: 'verb_form' },
        { wrong: 'stolen motorcycle were', right: 'stolen motorcycles were', type: 'plural' },
        { wrong: 'will be produce', right: 'will be produced', type: 'passive' },
      ],
    },
    {
      id: 'R13', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Jalpaiguri', date: '9 September' },
      points: [
        { en: 'elephant herd damaged crops and houses', keys: [['elephant*'], ['crop*', 'house*', 'hut*']], w: 'what' },
        { en: 'at Gorumara village', keys: [['gorumara']], w: 'where' },
        { en: 'on Saturday night', keys: [['saturday']], w: 'when' },
        { en: 'searching for food', keys: [['food']], w: 'why' },
        { en: 'foresters drove them back', keys: [['forest'], ['drove', 'driven', 'chased', 'sent back']], w: 'how' },
        { en: 'compensation demanded', keys: [['compensat*']], w: null },
      ],
      text: `Elephants Damage Crops
Jalpaiguri, 9 September: A herd of elephants entered a village near Gorumara forest on Saturday night and damaged crops and houses.

Around twelve elephants come out of the forest in search of food. They ate paddy and broke five huts. The villagers was very frightened. Some of them beat drums and lit fire to drive away the animals, but it did not worked. An old man got hurt while he was running.

The forest workers arrived after two hour and drove the herd back to the jungle. The villagers have demanded compensation. A forest officer said that he would visit the village soon and assess the lose.`,
      structure: [],
      grammar: [
        { wrong: 'elephants come out', right: 'elephants came out', type: 'tense' },
        { wrong: 'The villagers was', right: 'The villagers were', type: 'sva' },
        { wrong: 'did not worked', right: 'did not work', type: 'verb_form' },
        { wrong: 'after two hour', right: 'after two hours', type: 'plural' },
        { wrong: 'assess the lose', right: 'assess the loss', type: 'spelling' },
      ],
    },
    {
      id: 'R14', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Chairman, Barasat Municipality', from: 'The Ward Supervisor, Ward No. 7', date: '12 July 2026' },
      points: [
        { en: 'waterlogging in Ward No. 7', keys: [['waterlog*', 'water-logg*', 'water logg*']], w: 'what' },
        { en: 'in Nabapally area', keys: [['nabapally']], w: 'where' },
        { en: 'for the last five days', keys: [['five days', '5 days']], w: 'when' },
        { en: 'drains blocked with plastic', keys: [['drain*'], ['plastic*']], w: 'why' },
        { en: 'children cannot go to school', keys: [['school']], w: 'who' },
        { en: 'pump needed', keys: [['pump*']], w: null },
      ],
      text: `To
The Chairman, Barasat Municipality

Date: 12 July 2026

Subject: Report on waterlogging in Ward No. 7

Sir,

I wish to report that the Nabapally area of Ward No. 7 is suffering from waterlogging for the last five days.

The main cause is that the drains are blocked with plastics and other garbages. The dirty water has entered into many houses. People cannot come out without wet their clothes. Mosquitoes is breeding and there is a fear of malaria. The old persons are facing many difficulty in buying their dayly necessities.

I, therefore, request you to send a pump immediately and arrange to clean the drains.

Yours faithfully,
P. Saha
Ward Supervisor`,
      structure: ['point_missing:4'],
      grammar: [
        { wrong: 'is suffering from waterlogging for the last five days', right: 'has been suffering from waterlogging for the last five days', type: 'tense' },
        { wrong: 'other garbages', right: 'other garbage', type: 'uncountable' },
        { wrong: 'entered into many houses', right: 'entered many houses', type: 'preposition' },
        { wrong: 'without wet their clothes', right: 'without wetting their clothes', type: 'verb_form' },
        { wrong: 'Mosquitoes is breeding', right: 'Mosquitoes are breeding', type: 'sva' },
        { wrong: 'many difficulty', right: 'many difficulties', type: 'plural' },
        { wrong: 'dayly', right: 'daily', type: 'spelling' },
      ],
    },
    {
      id: 'R15', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Cooch Behar', date: '30 November' },
      points: [
        { en: 'road safety awareness rally', keys: [['road safety', 'safe driving', 'traffic rule*'], ['rally', 'campaign', 'programme']], w: 'what' },
        { en: 'near Sagar Dighi', keys: [['sagar dighi']], w: 'where' },
        { en: 'on Monday', keys: [['monday']], w: 'when' },
        { en: 'organised by district police', keys: [['police']], w: 'who' },
        { en: 'because accidents are rising', keys: [['accident*']], w: 'why' },
        { en: 'free helmets given to riders', keys: [['helmet*'], ['free*', 'distribut*', 'gave', 'given']], w: null },
      ],
      text: `Police Hold Road Safety Rally

Cooch Behar, 30 November: The district police organized a road safety rally near Sagar Dighi on Monday.

The number of accident has increased in the town in the last few months. So the police wanted to make people aware about traffic rules. School students walked with placard in their hands. The Superintendent of Police flagged off the rally in morning.

Police officers stopped many bike riders who was not wearing helmets. Instead of fine them, they gave free helmets to fifty riders. One rider said that he will never drive without helmet again. The programme was appreciate by the local people.`,
      structure: [],
      grammar: [
        { wrong: 'number of accident', right: 'number of accidents', type: 'plural' },
        { wrong: 'aware about', right: 'aware of', type: 'preposition' },
        { wrong: 'with placard', right: 'with placards', type: 'plural' },
        { wrong: 'in morning', right: 'in the morning', type: 'article' },
        { wrong: 'who was not wearing', right: 'who were not wearing', type: 'sva' },
        { wrong: 'Instead of fine them', right: 'Instead of fining them', type: 'verb_form' },
        { wrong: 'without helmet', right: 'without a helmet', type: 'article' },
        { wrong: 'was appreciate', right: 'was appreciated', type: 'passive' },
      ],
    },
  ],
};
