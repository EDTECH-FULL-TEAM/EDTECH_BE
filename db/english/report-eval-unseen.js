// Blind evaluation set (unseen) for the short-report checker.
module.exports = {
  REPORTS: [
    {
      id: 'R106', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Katwa', date: '4 February' },
      points: [
        { en: 'van hit a tree', keys: [['van'], ['hit', 'rammed', 'crashed']], w: 'what' },
        { en: 'on the Katwa-Memari road', keys: [['memari road']], w: 'where' },
        { en: 'early on Friday', keys: [['friday']], w: 'when' },
        { en: 'five vegetable sellers injured', keys: [['five', '5'], ['injur*', 'hurt']], w: 'who' },
        { en: 'thick fog', keys: [['fog*']], w: 'why' },
        { en: 'injured taken to sub-divisional hospital', keys: [['hospital']], w: null },
      ],
      text: `Five Injured as Van Hits Tree
By a Staff Correspondent

Katwa, 4 February: Five vegetable sellers were injure when a pick-up van hit a tree on the Katwa-Memari road early on Friday.

The van was carry vegetables to the morning market. Due to thick fog, the driver could not saw the road clearly. He lost the control of the vehicle near a small bridge. The sound was so loud that people from nearby houses come running.

They took the injured to Katwa Sub-Divisional Hospital. Two of them has broken their legs. Police have removed the damaged van from the road. Local people said that accident often happen here in winter.`,
      structure: [],
      grammar: [
        { wrong: 'were injure', right: 'were injured', type: 'passive' },
        { wrong: 'was carry', right: 'was carrying', type: 'verb_form' },
        { wrong: 'could not saw', right: 'could not see', type: 'verb_form' },
        { wrong: 'lost the control', right: 'lost control', type: 'article' },
        { wrong: 'come running', right: 'came running', type: 'tense' },
        { wrong: 'them has broken', right: 'them have broken', type: 'sva' },
        { wrong: 'accident often happen', right: 'accidents often happen', type: 'plural' },
      ],
    },
    {
      id: 'R107', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Officer-in-Charge, Fire Station, Kalna', from: 'The Secretary, Kalna Market Committee', date: '3 March 2026' },
      points: [
        { en: 'fire broke out in a godown', keys: [['fire'], ['godown', 'warehouse']], w: 'what' },
        { en: 'at Natun Bazar', keys: [['natun bazar']], w: 'where' },
        { en: 'on the night of 1 March', keys: [['1 march', '1st march']], w: 'when' },
        { en: 'a lamp fell on jute bags', keys: [['lamp', 'candle']], w: 'why' },
        { en: 'night guard raised the alarm', keys: [['guard', 'watchman']], w: 'who' },
        { en: 'extinguishers requested for the market', keys: [['extinguisher*']], w: null },
      ],
      text: `To
The Officer-in-Charge, Fire Station, Kalna

Date: 3 March 2026

Sir,

I beg to report that a fire was broke out in a jute godown at Natun Bazar on the night of 1 March.

A small lamp had fell on some jute bags. The night guard see the smoke at about midnight and raised an alarm. Your team reached to the spot within twenty minutes and controlled the fire. Nearly two hundred bags was destroyed, but the nearby shops were saved. No person was hurt.

Most of the traders do not have any fire extinguisher. I request you to arrange a training for them and advise us about necessary equipments.

Yours faithfully,
Nimai Dutta
Secretary`,
      structure: ['no_subject'],
      grammar: [
        { wrong: 'was broke out', right: 'broke out', type: 'verb_form' },
        { wrong: 'had fell', right: 'had fallen', type: 'verb_form' },
        { wrong: 'guard see', right: 'guard saw', type: 'tense' },
        { wrong: 'reached to the spot', right: 'reached the spot', type: 'preposition' },
        { wrong: 'bags was destroyed', right: 'bags were destroyed', type: 'sva' },
        { wrong: 'arrange a training', right: 'arrange training', type: 'uncountable' },
        { wrong: 'necessary equipments', right: 'necessary equipment', type: 'uncountable' },
      ],
    },
    {
      id: 'R108', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Durgapur', date: '16 August' },
      points: [
        { en: 'cyber fraud awareness programme', keys: [['cyber*'], ['awareness', 'programme', 'campaign']], w: 'what' },
        { en: 'at Michael Madhusudan Memorial College', keys: [['college']], w: 'where' },
        { en: 'on Saturday', keys: [['saturday']], w: 'when' },
        { en: 'held by cyber crime police', keys: [['police']], w: 'who' },
        { en: 'students warned not to share OTP', keys: [['otp', 'one-time password']], w: 'how' },
        { en: 'helpline number 1930', keys: [['1930']], w: null },
      ],
      text: `Students Learn to Fight Cyber Fraud
By a Staff Correspondent

Durgapur, 16 August: A cyber crime awareness programme was held at Michael Madhusudan Memorial College on Saturday.

Police officers who deal with online fraud explained how cheats trap people through fake calls, links and job offers. "A bank never asks for your OTP," an inspector said. He told the students that anyone who loses money in this way should call the helpline 1930 without delay.

Cases of such fraud have risen sharply in the industrial town. Many of the victims are retired workers, whose savings are often taken within minutes. The principal thanked the police and said that the college would put up posters on its notice boards.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R109', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The District Magistrate, Malda', from: 'The Block Development Officer, Manikchak', date: '20 August 2026' },
      points: [
        { en: 'flood situation in Manikchak block', keys: [['flood*'], ['manikchak']], w: 'what' },
        { en: 'Ganga rose above danger level', keys: [['ganga', 'ganges']], w: 'why' },
        { en: 'since 17 August', keys: [['17 august', '17th august']], w: 'when' },
        { en: 'twelve villages under water', keys: [['twelve', '12'], ['village*']], w: 'where' },
        { en: 'three relief camps opened', keys: [['three', '3'], ['camp*']], w: 'how' },
        { en: 'more tarpaulins needed', keys: [['tarpaulin*']], w: null },
      ],
      text: `To
The District Magistrate, Malda

Date: 20 August 2026

Subject: Report on the flood situation in Manikchak block

Sir,

I have the honour to report that the water of the Ganga is flowing above the danger level since 17 August. As a result, twelve village of Manikchak block have gone under water.

We have open three relief camps in the school buildings. About nine hundred persons are staying their. Dry food and drinking water is being supplied twice a day. However, many families are still living on the roofs of there houses.

We are facing shortage of tarpaulins and baby food. I request you kindly to send these materials at earliest.

Yours faithfully,
A. Rahaman
Block Development Officer`,
      structure: [],
      grammar: [
        { wrong: 'is flowing above', right: 'has been flowing above', type: 'tense' },
        { wrong: 'twelve village', right: 'twelve villages', type: 'plural' },
        { wrong: 'have open', right: 'have opened', type: 'verb_form' },
        { wrong: 'staying their', right: 'staying there', type: 'spelling' },
        { wrong: 'drinking water is being', right: 'drinking water are being', type: 'sva' },
        { wrong: 'of there houses', right: 'of their houses', type: 'spelling' },
        { wrong: 'facing shortage', right: 'facing a shortage', type: 'article' },
        { wrong: 'at earliest', right: 'at the earliest', type: 'article' },
      ],
    },
    {
      id: 'R110', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Berhampore', date: '11 May' },
      points: [
        { en: 'burglary at a retired teacher\'s house', keys: [['burgl*', 'theft', 'stole*'], ['teacher*']], w: 'what' },
        { en: 'at Gorabazar', keys: [['gorabazar']], w: 'where' },
        { en: 'on Sunday night', keys: [['sunday']], w: 'when' },
        { en: 'family was away at a wedding', keys: [['wedding', 'marriage']], w: 'why' },
        { en: 'cash and ornaments taken', keys: [['cash', 'money'], ['ornament*', 'jewel*']], w: null },
        { en: 'police questioning a former servant', keys: [['servant', 'domestic help']], w: 'who' },
      ],
      text: `Burglary at Teacher's House

Last week was a very bad time for the people of our town. Crime is increasing day by day and nobody feel safe.

On Sunday night, some miscreants break into the house of a retired teacher at Gorabazar. The family had gone to attend a marriage ceremony in Kolkata. The thieves cut the grill of a window and enter the bedroom. They took away cash and gold ornament.

The neighbours found the door open in next morning and informed police. A police officer said that a former servant of the family is being question. No one has been arrest so far.`,
      structure: ['no_dateline', 'weak_lead'],
      grammar: [
        { wrong: 'nobody feel', right: 'nobody feels', type: 'sva' },
        { wrong: 'miscreants break', right: 'miscreants broke', type: 'tense' },
        { wrong: 'and enter the bedroom', right: 'and entered the bedroom', type: 'tense' },
        { wrong: 'gold ornament', right: 'gold ornaments', type: 'plural' },
        { wrong: 'in next morning', right: 'the next morning', type: 'preposition' },
        { wrong: 'informed police', right: 'informed the police', type: 'article' },
        { wrong: 'being question', right: 'being questioned', type: 'passive' },
        { wrong: 'been arrest', right: 'been arrested', type: 'passive' },
      ],
    },
    {
      id: 'R111', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Principal, Raniganj Girls\' College', from: 'The Secretary, NSS Unit', date: '15 June 2026' },
      points: [
        { en: 'blood donation camp organised', keys: [['blood'], ['camp']], w: 'what' },
        { en: 'in the college auditorium', keys: [['auditorium']], w: 'where' },
        { en: 'on 14 June', keys: [['14 june', '14th june']], w: 'when' },
        { en: '48 donors', keys: [['48', 'forty-eight'], ['donat*', 'donor*']], w: 'who' },
        { en: 'blood bank of district hospital collected it', keys: [['blood bank']], w: 'how' },
        { en: 'to mark World Blood Donor Day', keys: [['world blood donor day']], w: 'why' },
      ],
      text: `To
The Principal, Raniganj Girls' College

Date: 15 June 2026

Subject: Report on blood donation camp

I want to inform you that our NSS unit organised a blood donation camp in the college auditorium on 14 June on occasion of World Blood Donor Day. The camp was inaugurate by the Vice-Principal at 10 a.m. Altogether 48 donors gave blood, among them thirty were students. A team from the blood bank of the district hospital collected the blood. Some students was afraid at first, but the doctor encouraged them. After donating, each donor was given juice and biscuits. Two girls felt little weak, so they took rest for sometime. The programme was successful due to the hard works of our volunteers.

Yours faithfully,
Priya Mondal
NSS Secretary`,
      structure: ['no_salutation', 'one_block'],
      grammar: [
        { wrong: 'was inaugurate', right: 'was inaugurated', type: 'passive' },
        { wrong: 'among them thirty', right: 'among whom thirty', type: 'other' },
        { wrong: 'students was afraid', right: 'students were afraid', type: 'sva' },
        { wrong: 'on occasion of', right: 'on the occasion of', type: 'article' },
        { wrong: 'felt little weak', right: 'felt a little weak', type: 'article' },
        { wrong: 'for sometime', right: 'for some time', type: 'spelling' },
        { wrong: 'hard works', right: 'hard work', type: 'uncountable' },
      ],
    },
    {
      id: 'R112', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Inspector-in-Charge, Tamluk Police Station', from: 'The Sub-Inspector of Police', date: '7 April 2026' },
      points: [
        { en: 'missing boy found', keys: [['missing'], ['boy']], w: 'what' },
        { en: 'at Mecheda railway station', keys: [['mecheda']], w: 'where' },
        { en: 'on 6 April', keys: [['6 april', '6th april']], w: 'when' },
        { en: 'ten-year-old Sourav', keys: [['sourav']], w: 'who' },
        { en: 'he had left home after a scolding', keys: [['scold*']], w: 'why' },
        { en: 'traced with help of CCTV footage', keys: [['cctv']], w: 'how' },
      ],
      text: `To
The Inspector-in-Charge, Tamluk Police Station

Date: 7 April 2026

Subject: Report on the recovery of a missing boy

Sir,

I have the honour to report that Sourav Jana, a ten-year-old boy who had been missing since 4 April, was found at Mecheda railway station on 6 April.

His father had lodged a diary on the evening of the day on which the boy disappeared. A search was started at once. CCTV footage from the bus stand showed him boarding a bus bound for Mecheda. A tea seller, to whom we showed his photograph, helped us to find him.

The boy said that he had left home because he had been scolded for poor marks. He has been handed over to his parents after a medical check-up.

Yours faithfully,
B. Maity
Sub-Inspector of Police`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R113', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Howrah', date: '2 December' },
      points: [
        { en: 'smoke from foundries polluting air', keys: [['smoke'], ['pollut*', 'air']], w: 'what' },
        { en: 'in Belilious Road area', keys: [['belilious']], w: 'where' },
        { en: 'for the past one month', keys: [['month']], w: 'when' },
        { en: 'filters not used', keys: [['filter*']], w: 'why' },
        { en: 'children and old people suffer breathing problems', keys: [['breath*']], w: 'who' },
        { en: 'residents gave memorandum to the pollution board', keys: [['memorand*', 'pollution control board']], w: 'how' },
      ],
      text: `Smoke Chokes Belilious Road

Howrah, 2 December: Residents of the Belilious Road area are suffering from the black smoke of small foundries for the past one month.

Most of these factory do not use any filter. The smoke remain in the air for whole evening. Children and old peoples are having breathing problems, and clothes hung outside becomes black. A local doctor said that the number of patients has doubled.

On Monday, a group of residents gave a memorandam to Pollution Control Board. In my view, the officers are sleeping and they do not care about the poor people at all. The owners should be punished very strictly.`,
      structure: ['opinion'],
      grammar: [
        { wrong: 'are suffering from the black smoke of small foundries for', right: 'have been suffering from the black smoke of small foundries for', type: 'tense' },
        { wrong: 'these factory', right: 'these factories', type: 'plural' },
        { wrong: 'smoke remain', right: 'smoke remains', type: 'sva' },
        { wrong: 'old peoples', right: 'old people', type: 'plural' },
        { wrong: 'outside becomes', right: 'outside become', type: 'sva' },
        { wrong: 'for whole evening', right: 'for the whole evening', type: 'article' },
        { wrong: 'memorandam', right: 'memorandum', type: 'spelling' },
        { wrong: 'to Pollution Control Board', right: 'to the Pollution Control Board', type: 'article' },
      ],
    },
    {
      id: 'R114', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Divisional Forest Officer, Bankura', from: 'The Headmaster, Sonamukhi High School', date: '18 July 2026' },
      points: [
        { en: 'tree planting programme held', keys: [['tree*', 'sapling*'], ['plant*']], w: 'what' },
        { en: 'on the school campus and canal side', keys: [['canal']], w: 'where' },
        { en: 'on 15 July', keys: [['15 july', '15th july']], w: 'when' },
        { en: '300 saplings planted', keys: [['300', 'three hundred']], w: null },
        { en: 'students of classes eight to ten took part', keys: [['student*']], w: 'who' },
        { en: 'bamboo guards needed', keys: [['bamboo', 'fence', 'fencing', 'tree guard*']], w: null },
      ],
      text: `To
The Divisional Forest Officer, Bankura

Date: 18 July 2026

Subject: Report on tree plantation programme

Sir,

I am glad to inform you that our school has celebrated Forest Week on 15 July by planting trees.

The students of classes eight to ten took part in programme with great enthusiasm. They planted three hundred saplings in the school campus and along the canal. The saplings were supply by your office. A teacher explained them the importance of trees.

Now each student is responsible for looking after one plant. But goats and cows may eats the young plants. So we request you for some bamboo guards. We will be grateful for your help.`,
      structure: ['no_closing'],
      grammar: [
        { wrong: 'has celebrated', right: 'celebrated', type: 'tense' },
        { wrong: 'in programme', right: 'in the programme', type: 'article' },
        { wrong: 'in the school campus', right: 'on the school campus', type: 'preposition' },
        { wrong: 'were supply', right: 'were supplied', type: 'passive' },
        { wrong: 'explained them', right: 'explained to them', type: 'preposition' },
        { wrong: 'may eats', right: 'may eat', type: 'verb_form' },
        { wrong: 'request you for some bamboo guards', right: 'ask you for some bamboo guards', type: 'other' },
      ],
    },
    {
      id: 'R115', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Kakdwip', date: '21 September' },
      points: [
        { en: 'stranded fishermen rescued', keys: [['fishermen'], ['rescu*', 'saved']], w: 'what' },
        { en: 'in the Bay of Bengal', keys: [['bay of bengal']], w: 'where' },
        { en: 'on Sunday morning', keys: [['sunday']], w: 'when' },
        { en: 'fourteen men', keys: [['fourteen', '14']], w: 'who' },
        { en: 'engine had failed', keys: [['engine']], w: 'why' },
        { en: 'coast guard ship towed the trawler', keys: [['coast guard']], w: 'how' },
      ],
      text: `Coast Guard Saves Fourteen Fishermen
By a Staff Correspondent

Kakdwip, 21 September: Fourteen fishermen whose trawler had been drifting in the Bay of Bengal were rescued on Sunday morning.

The engine of the trawler failed on Friday, and the crew had very little food left. As the sea was rough, no other boat could reach them. A message sent by the owner led to a search by the Coast Guard, whose ship found the trawler and towed it to the harbour.

One of the fishermen said that they had almost given up hope. Their families, who had been waiting at the jetty since Saturday, broke into tears of joy. Officials have once again advised fishermen that a radio set must be carried on every trip.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R116', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Chief Medical Officer of Health, Nadia', from: 'The Secretary, Santipur Yuba Sangha', date: '9 November 2026' },
      points: [
        { en: 'free health check-up camp', keys: [['health'], ['camp']], w: 'what' },
        { en: 'at our club premises', keys: [['club']], w: 'where' },
        { en: 'on 8 November', keys: [['8 november', '8th november']], w: 'when' },
        { en: 'about 250 patients examined', keys: [['250'], ['patient*', 'people', 'persons']], w: 'who' },
        { en: 'many weavers have eye problems', keys: [['eye*'], ['weaver*']], w: null },
        { en: 'free medicines given', keys: [['medicine*']], w: 'how' },
      ],
      text: `To
The Chief Medical Officer of Health, Nadia

Date: 9 November 2026

Subject: Report on free health check-up camp

Sir,

We organise a free health camp at our club premises on 8 November. Five doctor from Santipur hospital came to help us.

About 250 patients were examine. Many of them was weavers who are suffering from eye problems for a long time. The doctors also checked blood pressure and sugar. Medicines were given free of cost to the poors. An eye specialist advised to twenty persons to go for an operation.

The local people have requested for such a camp every six months. I hope you will give us your full co-operation.

Yours faithfully,
Sukumar Basak
Secretary`,
      structure: [],
      grammar: [
        { wrong: 'We organise', right: 'We organised', type: 'tense' },
        { wrong: 'Five doctor', right: 'Five doctors', type: 'plural' },
        { wrong: 'were examine', right: 'were examined', type: 'passive' },
        { wrong: 'them was weavers', right: 'them were weavers', type: 'sva' },
        { wrong: 'are suffering from eye problems', right: 'have been suffering from eye problems', type: 'tense' },
        { wrong: 'the poors', right: 'the poor', type: 'plural' },
        { wrong: 'advised to twenty persons', right: 'advised twenty persons', type: 'preposition' },
        { wrong: 'requested for such a camp', right: 'requested such a camp', type: 'preposition' },
      ],
    },
    {
      id: 'R117', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Nabadwip', date: '14 March' },
      points: [
        { en: 'huge crowd at Dol festival', keys: [['crowd*'], ['dol', 'festival']], w: 'what' },
        { en: 'at the temple area', keys: [['temple*']], w: 'where' },
        { en: 'on Saturday', keys: [['saturday']], w: 'when' },
        { en: 'police controlled the crowd with barricades', keys: [['barricade*']], w: 'how' },
        { en: 'two lakh pilgrims', keys: [['two lakh*', '2 lakh*']], w: 'who' },
        { en: 'drop gates and one-way entry', keys: [['one-way', 'one way']], w: null },
      ],
      text: `Police Manage Dol Festival Crowd

Nabadwip, 14 March: About two lakh pilgrims gathered in the temple area on Saturday to celebrate Dol Purnima.

The police has made bamboo barricades and a one-way entry for the devotees. Many policemans were posted to catch pickpockets. Despite of the heat, people stood in queues. Some old women fainted and was given first aid.

No accident was occurred. Pilgrims praised the arrangements but complain about drinking water.`,
      structure: ['too_short'],
      grammar: [
        { wrong: 'police has made', right: 'police had made', type: 'sva' },
        { wrong: 'policemans', right: 'policemen', type: 'plural' },
        { wrong: 'Despite of the heat', right: 'Despite the heat', type: 'preposition' },
        { wrong: 'fainted and was', right: 'fainted and were', type: 'sva' },
        { wrong: 'was occurred', right: 'occurred', type: 'verb_form' },
        { wrong: 'but complain', right: 'but complained', type: 'tense' },
      ],
    },
    {
      id: 'R118', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Superintendent of Police, Hooghly', from: 'The Officer-in-Charge, Chinsurah Police Station', date: '24 May 2026' },
      points: [
        { en: 'fake call centre raided', keys: [['call centre', 'call center'], ['raid*']], w: 'what' },
        { en: 'in Kapasdanga', keys: [['kapasdanga']], w: 'where' },
        { en: 'on 23 May', keys: [['23 may', '23rd may']], w: 'when' },
        { en: 'six young men arrested', keys: [['six', '6'], ['arrest*']], w: 'who' },
        { en: 'they cheated people by offering loans', keys: [['loan*']], w: 'how' },
        { en: 'laptops and mobile phones seized', keys: [['laptop*'], ['seiz*', 'recover*']], w: null },
      ],
      text: `To
The Superintendent of Police, Hooghly

Date: 24 May 2026

Subject: Report on raid at a fake call centre

Sir,

I have the honour to report that we raided a fake call centre at Kapasdanga on 23 May and arrested six young man. They were running this illegal bussiness from rented flat for nearly one year. They used to phoning people and offer them cheap loans. Then they collected money as a processing fee. We seized eight laptops, twenty mobile phones and many SIM cards. A victim from Assam has lost forty thousand rupees last month. The accused will be produce in court today. The investigation is going on to find out leader of the gang.

Yours faithfully,
D. Sen
Officer-in-Charge`,
      structure: ['one_block'],
      grammar: [
        { wrong: 'six young man', right: 'six young men', type: 'plural' },
        { wrong: 'were running this illegal', right: 'had been running this illegal', type: 'tense' },
        { wrong: 'bussiness', right: 'business', type: 'spelling' },
        { wrong: 'used to phoning', right: 'used to phone', type: 'verb_form' },
        { wrong: 'from rented flat', right: 'from a rented flat', type: 'article' },
        { wrong: 'has lost', right: 'lost', type: 'tense' },
        { wrong: 'will be produce', right: 'will be produced', type: 'passive' },
        { wrong: 'find out leader', right: 'find out the leader', type: 'article' },
      ],
    },
    {
      id: 'R119', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Chairman, Chakdaha Municipality', from: 'The Sanitary Inspector', date: '5 October 2026' },
      points: [
        { en: 'pond water polluted', keys: [['pond*'], ['pollut*', 'dirty', 'foul*']], w: 'what' },
        { en: 'in Ward No. 12', keys: [['ward no. 12', 'ward no 12', 'ward 12']], w: 'where' },
        { en: 'inspection on 3 October', keys: [['3 october', '3rd october']], w: 'when' },
        { en: 'waste from sweet shops', keys: [['sweet shop*']], w: 'why' },
        { en: 'residents who bathe there have skin disease', keys: [['skin']], w: 'who' },
        { en: 'drain diversion recommended', keys: [['drain*']], w: null },
      ],
      text: `To
The Chairman, Chakdaha Municipality

Date: 5 October 2026

Subject: Report on pollution of a pond in Ward No. 12

Sir,

As directed by you, I inspected the pond behind the old post office in Ward No. 12 on 3 October.

The water has turned green and gives off a foul smell. I found that the waste from two sweet shops and several houses flows into the pond through an open drain. The residents, most of whom are daily wage earners, have no other place to bathe. A number of them have complained of skin disease.

I recommend that the drain be diverted and that the shop owners be served with notices. The pond should also be cleaned before the Chhath festival.

Yours faithfully,
K. Biswas
Sanitary Inspector`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R120', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Kharagpur', date: '7 January' },
      points: [
        { en: 'annual exhibition of science models', keys: [['science'], ['exhibition', 'fair']], w: 'what' },
        { en: 'at Hijli High School', keys: [['hijli']], w: 'where' },
        { en: 'on Tuesday', keys: [['tuesday']], w: 'when' },
        { en: 'IIT professor inaugurated it', keys: [['professor']], w: 'who' },
        { en: 'sixty models displayed', keys: [['sixty', '60'], ['model*']], w: null },
        { en: 'solar pump model won first prize', keys: [['solar'], ['first prize', 'first']], w: null },
      ],
      text: `Hijli School Holds Science Fair
By a Staff Correspondent

Kharagpur, 7 January: A science exhibition was held at Hijli High School on Tuesday, where students displayed sixty model.

A professor of IIT Kharagpur inaugurate the fair at eleven o'clock. He said that science is not only for reading in books. The students had worked on their models since two months. Their subjects included rainwater harvesting, road safety and waste management.

A model of a solar pump made by two girls of class nine win the first prize. Many guardians visited to the fair and were very impressed by it. The headmaster told that the school will organise a bigger exhibition next year. He also thanked to the teachers for their helps.`,
      structure: [],
      grammar: [
        { wrong: 'sixty model.', right: 'sixty models.', type: 'plural' },
        { wrong: 'inaugurate the fair', right: 'inaugurated the fair', type: 'tense' },
        { wrong: 'since two months', right: 'for two months', type: 'preposition' },
        { wrong: 'win the first prize', right: 'won the first prize', type: 'tense' },
        { wrong: 'visited to the fair', right: 'visited the fair', type: 'preposition' },
        { wrong: 'headmaster told that', right: 'headmaster said that', type: 'other' },
        { wrong: 'thanked to the teachers', right: 'thanked the teachers', type: 'preposition' },
        { wrong: 'their helps', right: 'their help', type: 'uncountable' },
      ],
    },
    {
      id: 'R121', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Raiganj', date: '26 April' },
      points: [
        { en: 'fire gutted many huts', keys: [['fire'], ['hut*']], w: 'what' },
        { en: 'at Bandar colony', keys: [['bandar']], w: 'where' },
        { en: 'on Thursday afternoon', keys: [['thursday']], w: 'when' },
        { en: 'started from a cooking stove', keys: [['stove', 'oven', 'cooking']], w: 'why' },
        { en: 'fifteen families homeless', keys: [['fifteen', '15'], ['famil*']], w: 'who' },
        { en: 'municipality gave food and blankets', keys: [['municipality']], w: 'how' },
      ],
      text: `Raiganj, 26 April: A terrible fire gutted many huts at Bandar colony on Thursday afternoon, leaving fifteen family homeless.

The fire was started from a cooking stove in one of the huts. Since there was strong wind, it spread very quick. Women run out with their children in their arms. Most of the people lost all their belonging, including school books and ration cards.

The fire brigade arrived late because the road was too narrow. The municipality have provided food and blankets to the victims. We all should stand beside these helpless people, and the government must build pucca houses for them without any delay.`,
      structure: ['no_headline', 'opinion'],
      grammar: [
        { wrong: 'fifteen family', right: 'fifteen families', type: 'plural' },
        { wrong: 'was started from', right: 'started from', type: 'verb_form' },
        { wrong: 'was strong wind', right: 'was a strong wind', type: 'article' },
        { wrong: 'very quick', right: 'very quickly', type: 'other' },
        { wrong: 'Women run out', right: 'Women ran out', type: 'tense' },
        { wrong: 'their belonging', right: 'their belongings', type: 'plural' },
        { wrong: 'municipality have provided', right: 'municipality has provided', type: 'sva' },
      ],
    },
    {
      id: 'R122', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Balurghat', date: '6 June' },
      points: [
        { en: 'saplings planted on Environment Day', keys: [['sapling*', 'tree*'], ['plant*']], w: 'what' },
        { en: 'along the bank of the Atreyee', keys: [['atreyee']], w: 'where' },
        { en: 'on Friday', keys: [['friday']], w: 'when' },
        { en: 'members of a women\'s self-help group', keys: [['self-help', 'self help']], w: 'who' },
        { en: 'to stop soil erosion', keys: [['erosion']], w: 'why' },
        { en: 'neem, arjun and jamun', keys: [['neem'], ['arjun']], w: null },
      ],
      text: `Women Plant Trees to Save River Bank
By a Staff Correspondent

Balurghat, 6 June: Members of a women's self-help group planted five hundred saplings along the bank of the Atreyee on Friday, which was World Environment Day.

The aim of the drive was to check soil erosion, which has swallowed several fields in recent years. Neem, arjun and jamun saplings were chosen because their roots hold the earth firmly. "A tree takes years to grow but only minutes to cut," said the leader of the group.

The women have decided to water the plants in turns and to build bamboo fences around them. The block office, which supplied the saplings free of cost, has promised further help. Several villagers who had gathered to watch also joined the work.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R123', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Sub-Divisional Officer, Ghatal', from: 'The Pradhan, Sultanpur Gram Panchayat', date: '29 September 2026' },
      points: [
        { en: 'stranded villagers rescued from flood', keys: [['rescu*', 'saved'], ['flood*']], w: 'what' },
        { en: 'from Sultanpur village', keys: [['sultanpur village', 'village of sultanpur']], w: 'where' },
        { en: 'on 27 September', keys: [['27 september', '27th september']], w: 'when' },
        { en: 'Silabati river overflowed', keys: [['silabati', 'shilabati']], w: 'why' },
        { en: 'thirty-five people including a pregnant woman', keys: [['pregnant']], w: 'who' },
        { en: 'rescued by disaster management team with speedboats', keys: [['speedboat*', 'speed boat*', 'boat*']], w: 'how' },
      ],
      text: `To
The Sub-Divisional Officer, Ghatal

Date: 29 September 2026

Subject: Report on rescue work during the flood

I like to inform you that thirty-five people were rescued from the flood water in Sultanpur village in 27 September. The Silabati river has overflowed its banks on the previous night. Many people climbed on the roofs of their houses. Among them there was a pregnant woman and several small child. The disaster management team reached there with two speedboats. They bring everyone to safety within five hours. The pregnant lady was immediately sent to the hospital. All of the rescued persons are now staying in panchayat office. We are giving them cooked food. I request you to send more relief.`,
      structure: ['no_salutation', 'no_closing', 'one_block'],
      grammar: [
        { wrong: 'I like to inform', right: 'I would like to inform', type: 'verb_form' },
        { wrong: 'in 27 September', right: 'on 27 September', type: 'preposition' },
        { wrong: 'has overflowed', right: 'had overflowed', type: 'tense' },
        { wrong: 'several small child', right: 'several small children', type: 'plural' },
        { wrong: 'They bring', right: 'They brought', type: 'tense' },
        { wrong: 'in panchayat office', right: 'in the panchayat office', type: 'article' },
      ],
    },
    {
      id: 'R124', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Bongaon', date: '19 October' },
      points: [
        { en: 'elderly woman missing', keys: [['missing'], ['woman', 'lady']], w: 'what' },
        { en: 'from Motiganj area', keys: [['motiganj']], w: 'where' },
        { en: 'since Wednesday', keys: [['wednesday']], w: 'when' },
        { en: '72-year-old Kamala Das', keys: [['kamala']], w: 'who' },
        { en: 'she suffers from memory loss', keys: [['memory', 'forget*']], w: 'why' },
        { en: 'wearing a white sari', keys: [['sari', 'saree']], w: null },
      ],
      text: `Elderly Woman Missing from Motiganj

Bongaon, 19 October: Kamala Das, a 72-year-old woman of Motiganj area, is missing since Wednesday.

According to her son, she went out in the morning for offering puja at a nearby temple but did not returned. She was wearing a white sari with blue border. She suffer from loss of memory and cannot tell her address properly.

Her family have searched in all the relative's houses, the bus stand and the railway station. A missing diary has been lodge at Bongaon police station. The police have sent her photograph to other police stations. Anyone who see her is requested to inform the police.`,
      structure: [],
      grammar: [
        { wrong: 'is missing since', right: 'has been missing since', type: 'tense' },
        { wrong: 'for offering puja', right: 'to offer puja', type: 'verb_form' },
        { wrong: 'did not returned', right: 'did not return', type: 'verb_form' },
        { wrong: 'with blue border', right: 'with a blue border', type: 'article' },
        { wrong: 'She suffer', right: 'She suffers', type: 'sva' },
        { wrong: "relative's houses", right: "relatives' houses", type: 'other' },
        { wrong: 'been lodge', right: 'been lodged', type: 'passive' },
        { wrong: 'Anyone who see', right: 'Anyone who sees', type: 'sva' },
      ],
    },
    {
      id: 'R125', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Regional Transport Officer, Barrackpore', from: 'The Traffic Sergeant, Dunlop Traffic Guard', date: '13 February 2026' },
      points: [
        { en: 'lorry hit an auto-rickshaw', keys: [['lorry', 'truck'], ['auto*']], w: 'what' },
        { en: 'at Dunlop crossing', keys: [['dunlop crossing']], w: 'where' },
        { en: 'on 12 February', keys: [['12 february', '12th february']], w: 'when' },
        { en: 'three passengers injured', keys: [['three', '3'], ['injur*', 'hurt']], w: 'who' },
        { en: 'lorry jumped the red signal', keys: [['signal', 'red light']], w: 'why' },
        { en: 'speed breaker suggested', keys: [['speed breaker*', 'speed-breaker*', 'hump*']], w: null },
      ],
      text: `To
The Regional Transport Officer, Barrackpore

Date: 13 February 2026

Subject: Report on a road accident at Dunlop crossing

Sir,

I beg to state that a serious accident has taken place at Dunlop crossing on 12 February at about 9 a.m.

A lorry which was coming from Dakshineswar side jumped the red signal and hit to an auto-rickshaw. Three passengers of the auto was injured badly. They were taken to a nearby nursing home by a police van. The lorry driver tried to run away, but he was catched by the public.

Accidents are very common at this crossing. I think the government is totally careless and it is only interested in collecting taxes. However, I request you to take stricter action against drivers who does not obey the signals.

Yours faithfully,
R. Sarkar
Traffic Sergeant`,
      structure: ['opinion', 'point_missing:5'],
      grammar: [
        { wrong: 'has taken place', right: 'took place', type: 'tense' },
        { wrong: 'from Dakshineswar side', right: 'from the Dakshineswar side', type: 'article' },
        { wrong: 'hit to an auto-rickshaw', right: 'hit an auto-rickshaw', type: 'preposition' },
        { wrong: 'auto was injured', right: 'auto were injured', type: 'sva' },
        { wrong: 'was catched', right: 'was caught', type: 'verb_form' },
        { wrong: 'who does not obey', right: 'who do not obey', type: 'sva' },
      ],
    },
    {
      id: 'R126', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Headmistress, Arambagh Girls\' High School', from: 'The Cultural Secretary', date: '24 January 2026' },
      points: [
        { en: 'Netaji birth anniversary celebrated', keys: [['netaji'], ['anniversary', 'birthday', 'celebrat*']], w: 'what' },
        { en: 'in the school hall', keys: [['hall']], w: 'where' },
        { en: 'on 23 January', keys: [['23 january', '23rd january']], w: 'when' },
        { en: 'headmistress garlanded the portrait', keys: [['garland*'], ['portrait', 'photograph', 'picture']], w: 'who' },
        { en: 'songs, recitation and a quiz', keys: [['quiz']], w: null },
        { en: 'sweets distributed', keys: [['sweet*']], w: null },
      ],
      text: `To
The Headmistress, Arambagh Girls' High School

Date: 24 January 2026

Subject: Report on the celebration of Netaji's birth anniversary

Madam,

I have the pleasure to report that the birth anniversary of Netaji Subhas Chandra Bose was celebrated in our school hall on 23 January.

The function began at 11 a.m. when you garlanded his portrait. A minute's silence was observed in memory of those who had given their lives for the country. Songs, recitations and a quiz on the freedom struggle followed. The history teacher reminded us that Netaji was born in Cuttack and that his example still inspires the young.

Sweets were distributed among the students at the end. Everyone who attended enjoyed the programme.

Yours faithfully,
Ananya Pal
Cultural Secretary`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R127', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Suri', date: '8 December' },
      points: [
        { en: 'campaign against child marriage', keys: [['child marriage', 'early marriage']], w: 'what' },
        { en: 'at Kendua village', keys: [['kendua']], w: 'where' },
        { en: 'on Wednesday', keys: [['wednesday']], w: 'when' },
        { en: 'Kanyashree girls led it', keys: [['kanyashree']], w: 'who' },
        { en: 'street play performed', keys: [['play', 'drama']], w: 'how' },
        { en: 'BDO promised help for studies', keys: [['bdo', 'block development officer']], w: null },
      ],
      text: `Girls Campaign Against Child Marriage
By a Staff Correspondent

Child marriage is an old problem in our country. Many great men fought against it in the past, but it still continue in many villages. Poor parents think that a daughter is a burden.

On Wednesday, a group of Kanyashree girls organise a campaign at Kendua village. They walked through the lanes with poster and shouted slogans. Then they performed a street play which show the bad effect of early marriage on a girls health. Many villagers watched it with a great interest.

The girls also go from door to door to talk with mothers. Some parents promised that they would not marry off their daughters before eighteen. The Block Development Officer, who was present, promised that poor girls would get all kinds of helps to continue their studies. The villagers thanked the girls for their brave step and wished them success.`,
      structure: ['no_dateline', 'weak_lead', 'too_long'],
      grammar: [
        { wrong: 'still continue in', right: 'still continues in', type: 'sva' },
        { wrong: 'girls organise', right: 'girls organised', type: 'tense' },
        { wrong: 'with poster', right: 'with posters', type: 'plural' },
        { wrong: 'which show', right: 'which showed', type: 'sva' },
        { wrong: 'a girls health', right: "a girl's health", type: 'other' },
        { wrong: 'with a great interest', right: 'with great interest', type: 'article' },
        { wrong: 'also go from', right: 'also went from', type: 'tense' },
        { wrong: 'kinds of helps', right: 'kinds of help', type: 'uncountable' },
      ],
    },
    {
      id: 'R128', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Superintendent of Police, Purba Medinipur', from: 'The Officer-in-Charge, Digha Police Station', date: '2 January 2026' },
      points: [
        { en: 'crowd control on New Year\'s Day', keys: [['crowd*'], ['new year*']], w: 'what' },
        { en: 'at Digha sea beach', keys: [['beach']], w: 'where' },
        { en: 'on 1 January', keys: [['1 january', '1st january']], w: 'when' },
        { en: '120 police personnel and civic volunteers', keys: [['120'], ['police*', 'volunteer*', 'personnel']], w: 'who' },
        { en: 'watch towers and loudspeakers', keys: [['watch tower*', 'watchtower*', 'loudspeaker*']], w: 'how' },
        { en: 'three lost children returned to parents', keys: [['lost', 'missing'], ['child*']], w: null },
      ],
      text: `To
The Superintendent of Police, Purba Medinipur

Date: 2 January 2026

Subject: Report on crowd control on New Year's Day

Sir,

I have the honour to report that a very large crowd gathered at Digha sea beach on 1 January to welcome the New Year. We have deployed 120 police personnels and civic volunteers from early morning. Two watch towers were set up and announcements was made through loudspeakers. Tourists were not allowed to bath in the sea after 4 p.m. as tide was high. Three childs who had lost their way were returned to their parents. Some youths were drinking in public and were disperse by our officers. The day passed off peacefully without any untoward incident. I am thankful for the extra force sent from the district head quarters.

Yours faithfully,
S. Giri
Officer-in-Charge`,
      structure: ['one_block'],
      grammar: [
        { wrong: 'We have deployed', right: 'We deployed', type: 'tense' },
        { wrong: 'police personnels', right: 'police personnel', type: 'uncountable' },
        { wrong: 'as tide was', right: 'as the tide was', type: 'article' },
        { wrong: 'announcements was made', right: 'announcements were made', type: 'sva' },
        { wrong: 'to bath in', right: 'to bathe in', type: 'spelling' },
        { wrong: 'childs', right: 'children', type: 'plural' },
        { wrong: 'were disperse', right: 'were dispersed', type: 'passive' },
        { wrong: 'head quarters', right: 'headquarters', type: 'spelling' },
      ],
    },
    {
      id: 'R129', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Barasat', date: '17 November' },
      points: [
        { en: 'gang of chain snatchers arrested', keys: [['arrest*'], ['snatch*']], w: 'what' },
        { en: 'near Colony More', keys: [['colony more']], w: 'where' },
        { en: 'on Sunday evening', keys: [['sunday']], w: 'when' },
        { en: 'three youths', keys: [['three', '3']], w: 'who' },
        { en: 'police in plain clothes laid a trap', keys: [['trap', 'plain clothes']], w: 'how' },
        { en: 'gold chains and a motorcycle seized', keys: [['chain*'], ['motorcycle']], w: null },
      ],
      text: `Three Chain Snatchers Held
By a Staff Correspondent

Barasat, 17 November: Three youths who are believed to belong to a gang of chain snatchers were arrested near Colony More on Sunday evening.

Police said that several women had been robbed in the area while returning from market. Acting on a tip-off, officers in plain clothes set a trap. When the youths tried to snatch the necklace of a passer-by, they were caught red-handed. Two gold chains, a knife and a motorcycle have been seized from them.

A search is on for the other members of the gang. Residents, many of whom had stopped going out after dark, welcomed the arrests but asked for better street lighting and regular police patrol.`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R130', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Diamond Harbour', date: '30 July' },
      points: [
        { en: 'health camp held for flood victims', keys: [['health', 'medical'], ['camp']], w: 'what' },
        { en: 'at Sarisha High School', keys: [['sarisha']], w: 'where' },
        { en: 'on Monday', keys: [['monday']], w: 'when' },
        { en: 'Ramakrishna Mission organised it', keys: [['ramakrishna mission', 'mission']], w: 'who' },
        { en: 'fear of water-borne diseases', keys: [['water-borne', 'water borne', 'diarrhoea', 'cholera']], w: 'why' },
        { en: 'ORS and halogen tablets given', keys: [['ors', 'halogen']], w: null },
      ],
      text: `Medical Camp for Flood Victims

Diamond Harbour, 30 July: A free medical camp was organize by the Ramakrishna Mission at Sarisha High School on Monday for the flood victims.

More than three hundred people attend the camp. Since the flood water have entered the tube wells, many villagers were suffering with stomach trouble. The doctors examined them and gave ORS packets and medicines free of cost. They advised them to drink boil water.

A volunteer said that another camps would be held next week. The villagers were very greatful to the Mission for this noble work.`,
      structure: ['point_missing:4'],
      grammar: [
        { wrong: 'was organize', right: 'was organised', type: 'passive' },
        { wrong: 'people attend the camp', right: 'people attended the camp', type: 'tense' },
        { wrong: 'water have entered', right: 'water had entered', type: 'sva' },
        { wrong: 'boil water', right: 'boiled water', type: 'verb_form' },
        { wrong: 'another camps', right: 'another camp', type: 'plural' },
        { wrong: 'greatful', right: 'grateful', type: 'spelling' },
        { wrong: 'suffering with', right: 'suffering from', type: 'preposition' },
      ],
    },
    {
      id: 'R131', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Manager, Uttarbanga Gramin Bank, Dinhata', from: 'The Branch Security Officer', date: '10 August 2026' },
      points: [
        { en: 'customer lost money to online fraud', keys: [['fraud', 'cheat*'], ['customer*']], w: 'what' },
        { en: 'on 8 August', keys: [['8 august', '8th august']], w: 'when' },
        { en: 'Mr Haren Barman, a farmer', keys: [['haren']], w: 'who' },
        { en: 'clicked a link about KYC update', keys: [['link'], ['kyc']], w: 'how' },
        { en: 'lost 35,000 rupees', keys: [['35,000', '35000', 'thirty-five thousand']], w: null },
        { en: 'account frozen and complaint lodged with cyber cell', keys: [['cyber']], w: null },
      ],
      text: `To
The Manager, Uttarbanga Gramin Bank, Dinhata

Date: 10 August 2026

Subject: Report on online fraud with a customer

Sir,

I am writing this to report that one of our customers, Mr Haren Barman, have been cheated on 8 August.

He is a farmer and do not know much about mobile banking. He received a message that his account would be closed if he did not update his KYC. He clicked on the link and give his password. Within few minutes, 35,000 rupees were withdraw from his account.

He came to the bank on next day. We freezed his account at once. I suggest that we should put up notices in Bengali to make customers aware about such tricks.

Yours faithfully,
N. Roy
Security Officer`,
      structure: ['point_missing:5'],
      grammar: [
        { wrong: 'have been cheated', right: 'was cheated', type: 'sva' },
        { wrong: 'do not know', right: 'does not know', type: 'sva' },
        { wrong: 'and give his password', right: 'and gave his password', type: 'tense' },
        { wrong: 'Within few minutes', right: 'Within a few minutes', type: 'article' },
        { wrong: 'were withdraw', right: 'were withdrawn', type: 'passive' },
        { wrong: 'on next day', right: 'on the next day', type: 'article' },
        { wrong: 'freezed', right: 'froze', type: 'verb_form' },
        { wrong: 'aware about', right: 'aware of', type: 'preposition' },
      ],
    },
    {
      id: 'R132', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Darjeeling', date: '5 July' },
      points: [
        { en: 'landslide blocked the road', keys: [['landslide*', 'land slide*'], ['block*', 'closed']], w: 'what' },
        { en: 'near Sonada', keys: [['sonada']], w: 'where' },
        { en: 'on Saturday morning', keys: [['saturday']], w: 'when' },
        { en: 'after two days of heavy rain', keys: [['rain*']], w: 'why' },
        { en: 'hundreds of tourists stranded', keys: [['tourist*'], ['strand*', 'stuck']], w: 'who' },
        { en: 'workers cleared the road in six hours', keys: [['six hours', '6 hours']], w: 'how' },
      ],
      text: `landslide Blocks Hill Road

Darjeeling, 5 July: Hundreds of tourists were stranded on saturday morning when a landslide blocked the main road near Sonada.

It was raining heavily since two days. Huge rocks and mud came down from the hill and covered about fifty metre of the road. Vehicles stood in long line on both sides. Many tourists missed there trains from New Jalpaiguri.

The workers of the Public Works Department started to removing the debris with a machine. After six hours of hard labour, the road was open for one-way traffic. Nobody was hurt in this incidence.`,
      structure: [],
      grammar: [
        { wrong: 'landslide Blocks', right: 'Landslide Blocks', type: 'capital' },
        { wrong: 'on saturday', right: 'on Saturday', type: 'capital' },
        { wrong: 'was raining heavily since', right: 'had been raining heavily for', type: 'tense' },
        { wrong: 'fifty metre of', right: 'fifty metres of', type: 'plural' },
        { wrong: 'in long line', right: 'in a long line', type: 'article' },
        { wrong: 'missed there trains', right: 'missed their trains', type: 'spelling' },
        { wrong: 'started to removing', right: 'started removing', type: 'verb_form' },
        { wrong: 'this incidence', right: 'this incident', type: 'spelling' },
      ],
    },
    {
      id: 'R133', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The District Fire Officer, Purulia', from: 'The Officer-in-Charge, Raghunathpur Fire Station', date: '22 April 2026' },
      points: [
        { en: 'forest fire put out', keys: [['fire'], ['forest', 'hill']], w: 'what' },
        { en: 'on Joychandi hill', keys: [['joychandi']], w: 'where' },
        { en: 'on 21 April', keys: [['21 april', '21st april']], w: 'when' },
        { en: 'dry leaves and a burning bidi', keys: [['dry leaves', 'bidi']], w: 'why' },
        { en: 'two fire engines and local youths', keys: [['fire engine*', 'fire tender*']], w: 'how' },
        { en: 'no loss of human life', keys: [['no loss', 'no one', 'nobody']], w: 'who' },
      ],
      text: `To
The District Fire Officer, Purulia

Date: 22 April 2026

Subject: Report on fire on Joychandi hill

Sir,

I have the honour to report that a fire which broke out on Joychandi hill on 21 April has been brought under control.

The information reached us at 2 p.m. Two fire engines were sent at once, but they could not climb beyond the foot of the hill. Our staff, helped by local youths, beat out the flames with green branches and sand. The work took nearly four hours.

It appears that a burning bidi thrown on dry leaves caused the fire. There was no loss of life, though much damage was done to young trees. I suggest that warning boards be put up before summer every year.

Yours faithfully,
M. Karmakar
Officer-in-Charge`,
      structure: [],
      grammar: [],
    },
    {
      id: 'R134', kind: 'newspaper', words: { min: 80, max: 140 },
      reporter: { place: 'Chandannagar', date: '23 October' },
      points: [
        { en: 'cultural function to honour flood rescuers', keys: [['function', 'programme', 'ceremony'], ['honour*', 'felicitat*']], w: 'what' },
        { en: 'at Rabindra Bhavan', keys: [['rabindra bhavan', 'rabindra bhawan']], w: 'where' },
        { en: 'on Thursday evening', keys: [['thursday']], w: 'when' },
        { en: 'Mayor was chief guest', keys: [['mayor']], w: 'who' },
        { en: 'ten young swimmers honoured', keys: [['swimmer*']], w: null },
        { en: 'they saved many lives last month', keys: [['lives', 'life']], w: 'why' },
      ],
      text: `Young Swimmers Honoured

Chandannagar, 23 October: A function was held at Rabindra Bhavan on Thursday evening to honour ten young swimmer.

These brave boys and girls had save many lives when the Hooghly has flooded the low areas last month. The Mayor, the chief guest, gave each a memento. He said that the whole town is proud for them.

One swimmer said that she had learn swimming from her father.`,
      structure: ['too_short'],
      grammar: [
        { wrong: 'young swimmer.', right: 'young swimmers.', type: 'plural' },
        { wrong: 'had save', right: 'had saved', type: 'verb_form' },
        { wrong: 'has flooded', right: 'flooded', type: 'tense' },
        { wrong: 'proud for them', right: 'proud of them', type: 'preposition' },
        { wrong: 'had learn', right: 'had learnt', type: 'verb_form' },
      ],
    },
    {
      id: 'R135', kind: 'official', words: { min: 80, max: 140 },
      reporter: { to: 'The Block Medical Officer of Health, Jhargram', from: 'The ASHA Supervisor, Manikpara', date: '17 September 2026' },
      points: [
        { en: 'dengue and malaria awareness campaign', keys: [['dengue', 'malaria'], ['awareness', 'campaign']], w: 'what' },
        { en: 'in Manikpara village', keys: [['manikpara village', 'village of manikpara']], w: 'where' },
        { en: 'from 14 to 16 September', keys: [['14', '14th'], ['16 september', '16th september']], w: 'when' },
        { en: 'ASHA workers visited every house', keys: [['asha'], ['house*']], w: 'who' },
        { en: 'bleaching powder spread', keys: [['bleaching']], w: 'how' },
        { en: 'five fever patients sent for blood test', keys: [['blood test*']], w: null },
      ],
      text: `To
The Block Medical Officer of Health, Jhargram

Date: 17 September 2026

Respected Sir,

With due respect, I want to tell that health is the most precious thing in our life. A healthy nation can do many great works. Every citizen should be careful about cleanliness, and our village people also needs this knowledge.

So our ASHA workers carried out a dengue awareness campaign in Manikpara village from 14 to 16 September. They visited to every house and checked the water pots and old tyres. Wherever they find dirty water, they threw it away. Bleaching powder was spread beside the drains, and leaflets in simple Bengali were given to each family.

Five persons who were suffering from fever was sent to the health centre for blood tests. The villagers have co-operated with us very nicely. Some of them did not knew that dengue mosquitoes bite during the daytime. We shall continue this work in next month also.

Yours faithfully,
Laxmi Hansda
ASHA Supervisor`,
      structure: ['no_subject', 'weak_lead', 'too_long'],
      grammar: [
        { wrong: 'want to tell that', right: 'want to say that', type: 'other' },
        { wrong: 'many great works', right: 'many great things', type: 'uncountable' },
        { wrong: 'people also needs', right: 'people also need', type: 'sva' },
        { wrong: 'visited to every house', right: 'visited every house', type: 'preposition' },
        { wrong: 'they find dirty water', right: 'they found dirty water', type: 'tense' },
        { wrong: 'fever was sent', right: 'fever were sent', type: 'sva' },
        { wrong: 'did not knew', right: 'did not know', type: 'verb_form' },
        { wrong: 'in next month', right: 'next month', type: 'preposition' },
      ],
    },
  ],
};
