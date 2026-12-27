// Blind evaluation set (test batch R46-R75) for the short-report checker.
const W = { min: 80, max: 140 };
const news = (id, place, date, points, text, structure = [], grammar = []) => ({
  id, kind: 'newspaper', words: { ...W }, reporter: { place, date }, points, text, structure,
  grammar: grammar.map(([wrong, right, type]) => ({ wrong, right, type })),
});
const off = (id, to, from, date, points, text, structure = [], grammar = []) => ({
  id, kind: 'official', words: { ...W }, reporter: { to, from, date }, points, text, structure,
  grammar: grammar.map(([wrong, right, type]) => ({ wrong, right, type })),
});
const p = (en, w, ...keys) => ({ en, keys, w });

module.exports = {
  REPORTS: [
    news('R46', 'Purulia', '4 August', [
      p('student bitten by a snake', 'what', ['snake*'], ['bit', 'bite*', 'bitten']),
      p('at Manbazar Girls School', 'where', ['manbazar']),
      p('on Wednesday', 'when', ['wednesday']),
      p('a Class VII girl', 'who', ['class vii', 'class seven']),
      p('taken to the block hospital', 'how', ['hospital', 'health centre']),
      p('bushes around the school not cleared', 'why', ['bush*', 'jungle', 'weed*']),
    ], `Girl Bitten by Snake at School
By a Staff Correspondent

Purulia, 4 August: A girl of Class VII was bitten by a snake at Manbazar Girls' School on Wednesday.

The girl, whose name is Rina Mahato, had gone to wash her plate after the midday meal when the snake bit her on the left foot. Her teachers tied a cloth above the wound and took her to the block hospital at once. The doctor who treated her said that she was now out of danger.

Guardians complain that the bushes around the school have not been cleared for a long time. It is feared that more snakes are hiding there. The headmistress has said that the matter has been reported to the panchayat.`),

    off('R47', 'The Block Development Officer, Gosaba', 'The Relief Officer, Gosaba Block', '18 September 2026', [
      p('storm damaged houses', 'what', ['storm*', 'cyclone'], ['damag*', 'destroy*', 'blown']),
      p('in Rangabelia village', 'where', ['rangabelia']),
      p('on 16 September', 'when', ['16 september', '16th september']),
      p('about 120 families homeless', 'who', ['120'], ['famil*']),
      p('electric poles fell', null, ['pole*']),
      p('tarpaulins and dry food needed', null, ['tarpaulin*'], ['dry food']),
    ], `To
The Block Development Officer, Gosaba

Date: 18 September 2026

Subject: Report on storm damage in Rangabelia village

Sir,

I beg to report that a severe storm damaged a large number of houses in Rangabelia village on 16 September.

About 120 families have become homeless. Several electric poles have fallen across the village road, and there has been no power supply since that evening. Betel gardens, vegetable fields and fish ponds have also suffered badly.

The affected people are staying in two school buildings. They have been given drinking water, but relief materials are not sufficient. Tarpaulins and dry food are urgently needed. I request you to arrange for these at the earliest.

Yours faithfully,
B. Mandal
Relief Officer`),

    news('R48', 'Durgapur', '7 January', [
      p('gas cylinder exploded', 'what', ['cylinder*'], ['explo*', 'blast*', 'burst*']),
      p('at Benachity', 'where', ['benachity']),
      p('on Sunday morning', 'when', ['sunday']),
      p('three members of a family injured', 'who', ['three', '3'], ['injur*', 'burnt', 'hurt']),
      p('leaking pipe suspected', 'why', ['leak*']),
      p('fire brigade put out the fire', 'how', ['fire brigade', 'firemen', 'fire engine*', 'fire tender*']),
    ], `Three Hurt in Cylinder Blast

Durgapur, 7 January: Three members of a family was injured when a gas cylinder exploded in their house at Benachity on Sunday morning.

The accident took place while the housewife was prepare tea. Neighbours said that they heard a loud sound and saw smokes coming out of the kitchen. The fire brigade reached there within half a hour and put out the fire.

The injured persons have been admit to the sub-divisional hospital. The condition of the woman is serious. Police suspect that there was a leak in the pipe of the cylinder. A officer of the gas agency has advised people to check the pipe regular.`,
      [], [
        ['a family was injured', 'a family were injured', 'sva'],
        ['was prepare tea', 'was preparing tea', 'verb_form'],
        ['saw smokes', 'saw smoke', 'uncountable'],
        ['half a hour', 'half an hour', 'article'],
        ['have been admit to', 'have been admitted to', 'passive'],
        ['A officer', 'An officer', 'article'],
        ['check the pipe regular', 'check the pipe regularly', 'other'],
      ]),

    off('R49', 'The Superintendent of Post Offices, Nadia', 'The Postmaster, Chapra', '23 February 2026', [
      p('burglary at the post office', 'what', ['burgl*', 'theft', 'stole*'], ['post office']),
      p('Chapra', 'where', ['chapra']),
      p('on the night of 21 February', 'when', ['21 february', '21st february']),
      p('45,000 rupees stolen', null, ['45,000', '45000']),
      p('window grille cut', 'how', ['window'], ['grill*', 'bars', 'rod*']),
      p('police informed', 'who', ['police']),
    ], `To
The Superintendent of Post Offices, Nadia

Date: 23 February 2026

Sir,

I regret to inform you that a burglary has took place in our post office at Chapra on the night of 21 February.

When I open the office yesterday morning, I found that the grille of the back window had been cut. The iron chest was broke and Rs 45,000 in cash was missing. Some stamps and a computer was also taken away. The papers were lying here and there on the floor.

I immediately informed the matter to the police. They have visited the spot and started a investigation. The night guard was absent on that night without any informations. I request you to take necessary action.

Yours faithfully,
N. Biswas
Postmaster`,
      ['no_subject'], [
        ['has took place', 'took place', 'verb_form'],
        ['When I open the office', 'When I opened the office', 'tense'],
        ['chest was broke', 'chest was broken', 'passive'],
        ['a computer was also', 'a computer were also', 'sva'],
        ['informed the matter to the police', 'informed the police of the matter', 'other'],
        ['a investigation', 'an investigation', 'article'],
        ['any informations', 'any information', 'uncountable'],
      ]),

    news('R50', 'Kharagpur', '14 March', [
      p('van hit by a train', 'what', ['train'], ['van']),
      p('at Jakpur level crossing', 'where', ['jakpur']),
      p('on Friday evening', 'when', ['friday']),
      p('the van driver died', 'who', ['driver'], ['died', 'killed', 'dead']),
      p('the crossing has no gate', 'why', ['gate*', 'unmanned', 'gateman']),
      p('residents demand a gateman', null, ['demand*']),
    ], `Driver Killed at Level Crossing

Kharagpur, 14 March: We all know that our railways do not care for poor people. It is really a shameful matter.

A small goods van was trying to cross the line at Jakpur level crossing on Friday evening. The driver did not noticed that a train was coming. The train hit the van and drag it for about fifty metre. The driver died on the spot.

Local people says that the crossing has no gate and no guard. Many accident have happened there before. They blocked the line for two hours and demanded for a gateman. Train services was disturbed and hundreds of passengers suffered.`,
      ['weak_lead', 'opinion'], [
        ['did not noticed', 'did not notice', 'verb_form'],
        ['drag it', 'dragged it', 'tense'],
        ['fifty metre', 'fifty metres', 'plural'],
        ['Local people says', 'Local people say', 'sva'],
        ['Many accident have', 'Many accidents have', 'plural'],
        ['demanded for a gateman', 'demanded a gateman', 'preposition'],
        ['Train services was', 'Train services were', 'sva'],
      ]),

    off('R51', 'The District Magistrate, Darjeeling', 'The Block Development Officer, Kurseong', '2 July 2026', [
      p('landslide blocked the road', 'what', ['landslide*', 'land slide*'], ['road', 'highway']),
      p('near Tindharia', 'where', ['tindharia']),
      p('on 1 July', 'when', ['1 july', '1st july']),
      p('caused by heavy rain', 'why', ['rain*']),
      p('two houses buried', null, ['two', '2'], ['house*', 'hut*']),
      p('workers clearing the debris', 'how', ['debris', 'mud', 'earth'], ['clear*', 'remov*']),
    ], `To
The District Magistrate, Darjeeling

Date: 2 July 2026

Subject: Report on a landslide near Tindharia

Sir,

I have the honour to report that a big landslide occured near Tindharia on 1 July after two days of heavy rain. Two houses was buried under the mud, but the families had left them in time. The hill road has been closed since yesterday and many vehicle are standing on both sides. The tourists are facing great difficulty. Milk and vegetables cannot reach to the town. Workers of the Public Works Department is clearing the debris. It will took at least two more days. I have open a relief camp in the primary school for the homeless families.

Yours faithfully,
D. Lama
Block Development Officer`,
      ['one_block'], [
        ['occured', 'occurred', 'spelling'],
        ['Two houses was buried', 'Two houses were buried', 'sva'],
        ['many vehicle', 'many vehicles', 'plural'],
        ['reach to the town', 'reach the town', 'preposition'],
        ['Department is clearing', 'Department are clearing', 'sva'],
        ['will took', 'will take', 'verb_form'],
        ['have open a relief camp', 'have opened a relief camp', 'verb_form'],
      ]),

    news('R52', 'Tamluk', '19 December', [
      p('free eye check-up camp', 'what', ['eye'], ['camp']),
      p('at Nimtouri club', 'where', ['nimtouri']),
      p('on Saturday', 'when', ['saturday']),
      p('over 300 people examined', 'who', ['300', 'three hundred']),
      p('40 selected for cataract operation', null, ['cataract']),
      p('free spectacles given', null, ['spectacles', 'glasses']),
    ], `Free Eye Camp at Nimtouri
By a Staff Correspondent

Tamluk, 19 December: A free eye camp was held at Nimtouri Youth Club on Saturday, where over 300 people had their eyes examined.

Most of those who came were elderly villagers who cannot afford private treatment. A team of five doctors examined them from morning till evening. Forty patients were found to have cataract and will be operated on free of cost next week. Spectacles were given to about a hundred persons.

"I have not been able to read for two years," said an old woman. "Now I can see the letters clearly." The secretary of the club said that the camp had been a great success and that another one would be held in summer.`),

    news('R53', 'Raiganj', '6 October', [
      p('polio vaccination drive', 'what', ['polio', 'vaccin*', 'immunis*', 'immuniz*']),
      p('in Karnajora area', 'where', ['karnajora']),
      p('on Sunday', 'when', ['sunday']),
      p('about 800 children vaccinated', 'who', ['800', 'eight hundred'], ['child*']),
      p('health workers went door to door', 'how', ['door to door', 'door-to-door', 'house to house']),
      p('some parents were afraid of rumours', null, ['rumour*', 'rumor*']),
    ], `Raiganj, 6 October: A polio vaccination drive was held in Karnajora area on Sunday, and about 800 childrens were given the drops.

The health department opened ten booth in schools and clubs. The health workers also go door to door to find the children who had not come. Some parents did not wanted to give the medicine because they had hear a rumour. A doctor explained them that the vaccine is completely safe. After that, they are agreed.

The Block Medical Officer said that no child should be left out. He thanked to the local teachers for their help. The programme will continue for the next three days.`,
      ['no_headline'], [
        ['800 childrens', '800 children', 'plural'],
        ['they are agreed', 'they agreed', 'verb_form'],
        ['ten booth', 'ten booths', 'plural'],
        ['also go door to door', 'also went door to door', 'tense'],
        ['did not wanted', 'did not want', 'verb_form'],
        ['had hear', 'had heard', 'verb_form'],
        ['explained them', 'explained to them', 'preposition'],
        ['thanked to the local teachers', 'thanked the local teachers', 'preposition'],
      ]),

    off('R54', 'The Sub-Divisional Officer, Bolpur', 'The Secretary, Ilambazar Fair Committee', '5 February 2026', [
      p('annual village fair held', 'what', ['fair', 'mela']),
      p('at Ilambazar', 'where', ['ilambazar']),
      p('from 30 January to 3 February', 'when', ['30 january', '30th january']),
      p('about 80 stalls', null, ['80', 'eighty'], ['stall*']),
      p('folk artists performed', 'who', ['folk'], ['artist*', 'singer*', 'song*', 'dance*']),
      p('no untoward incident', null, ['untoward', 'peaceful*', 'no incident']),
    ], `To
The Sub-Divisional Officer, Bolpur

Date: 5 February 2026

Subject: Report on the annual village fair at Ilambazar

Sir,

I wish to report that our annual village fair was held at Ilambazar from 30 January to 3 February.

About eighty stalls were set up, most of which sold handicrafts, sweets and household goods. Folk artists from different districts performed every evening. The crowd was the largest that we have seen in recent years. Police and volunteers were on duty day and night.

I am glad to inform you that the fair passed off peacefully. The traders have said that their sales were good. We are grateful to your office for the help that we received.

Yours faithfully,
K. Das
Secretary`),

    news('R55', 'Howrah', '15 January', [
      p('man injured by kite string', 'what', ['kite'], ['string', 'thread', 'manja']),
      p('on Vidyasagar Setu approach road', 'where', ['vidyasagar setu']),
      p('on Tuesday afternoon', 'when', ['tuesday']),
      p('a motorcyclist aged 35', 'who', ['motorcyclist', 'motorcycle', 'bike*']),
      p('string coated with glass powder', 'why', ['glass']),
      p('police to stop sale of such string', null, ['sale', 'sell*']),
    ], `Kite String Cuts Rider

A terrible thing has happened again. Such incidents are increasing day by day and everybody are worried about it.

A 35-year-old motorcyclist was going to his office when a kite string cut his neck. It happened on the approach road of Vidyasagar Setu on Tuesday afternoon. He fall from his bike and was bleeding heavy. A traffic sergeant took him to hospital, where he got eight stitch.

The string was coated with glass powder, which is very dangerous. Police said that they will stop the sell of such string in the market. Those who fly kites should be careful. Last year also two person had injured in the same way.`,
      ['no_dateline', 'weak_lead'], [
        ['everybody are', 'everybody is', 'sva'],
        ['He fall from', 'He fell from', 'tense'],
        ['bleeding heavy', 'bleeding heavily', 'other'],
        ['eight stitch', 'eight stitches', 'plural'],
        ['stop the sell', 'stop the sale', 'other'],
        ['two person', 'two persons', 'plural'],
        ['had injured', 'had been injured', 'passive'],
      ]),

    off('R56', 'The Officer-in-Charge, Galsi Police Station', 'The Pradhan, Galsi Gram Panchayat', '11 April 2026', [
      p('cattle stolen', 'what', ['cattle', 'cow*', 'bullock*'], ['stole*', 'theft', 'steal*', 'lifted']),
      p('from Sankari village', 'where', ['sankari']),
      p('on the night of 9 April', 'when', ['9 april', '9th april']),
      p('five cows of two farmers', 'who', ['five', '5'], ['farmer*']),
      p('a pick-up van was used', 'how', ['van', 'pick-up', 'truck']),
      p('night patrol requested', null, ['patrol*']),
    ], `To
The Officer-in-Charge, Galsi Police Station

Date: 11 April 2026

Subject: Report on cattle theft in Sankari village

Sir,

I want to draw your kind attention on the cattle theft in our area. On the night of 9 April, five cows was stolen from Sankari village. They belonged to two poor farmer. Some villagers have seen a pick-up van on the road at about 2 a.m. The thiefs had cut the ropes and taken the animals silently.

This is the third such incident in one month. The villagers are so afraid that they cannot slept at night. Farmers depend of their cattle for cultivation and milk. I request you to arrange regular night patrols and recovering the stolen cows.`,
      ['no_salutation', 'no_closing'], [
        ['attention on the cattle theft', 'attention to the cattle theft', 'preposition'],
        ['five cows was stolen', 'five cows were stolen', 'sva'],
        ['two poor farmer', 'two poor farmers', 'plural'],
        ['have seen a pick-up van', 'saw a pick-up van', 'tense'],
        ['thiefs', 'thieves', 'spelling'],
        ['cannot slept', 'cannot sleep', 'verb_form'],
        ['depend of', 'depend on', 'preposition'],
        ['and recovering', 'and recover', 'verb_form'],
      ]),

    news('R57', 'Berhampore', '24 May', [
      p('bank customer cheated', 'what', ['cheat*', 'fraud*', 'duped', 'lost']),
      p('in Khagra area', 'where', ['khagra']),
      p('on Thursday', 'when', ['thursday']),
      p('a retired teacher', 'who', ['retired'], ['teacher']),
      p('shared the OTP with a caller', 'how', ['otp', 'one-time password']),
      p('lost two lakh rupees', null, ['two lakh*', '2 lakh*']),
    ], `Retired Teacher Loses Two Lakh in Phone Fraud
By a Staff Correspondent

Berhampore, 24 May: A retired teacher of Khagra area was cheated of two lakh rupees on Thursday by a man who claimed to be a bank officer.

The caller told him that his account would be closed unless it was updated that day. Believing this, the teacher gave him the OTP which had come to his phone. Within a few minutes, he received messages showing that money had been withdrawn.

He has lodged a complaint with the cyber police station. The police have said that banks never ask for an OTP over the phone. "I have lost the savings of many years," the teacher said. Residents have been warned not to share their bank details with strangers.`),

    news('R58', 'Ranaghat', '28 November', [
      p('guests fell ill after a wedding feast', 'what', ['ill', 'sick', 'food poisoning'], ['wedding', 'marriage']),
      p('at Aistala village', 'where', ['aistala']),
      p('on Monday night', 'when', ['monday']),
      p('about 60 people', 'who', ['60', 'sixty']),
      p('stale fish suspected', 'why', ['fish']),
      p('medical team visited', 'how', ['medical team', 'doctors']),
    ], `60 Fall Ill After Wedding Feast

About sixty people fell ill after eating at a wedding feast in Aistala village on Monday night.

The guests started to vomitting a few hours after the dinner. Many of them also complain of stomach pain. They were taken to the Ranaghat hospital in two ambulance. Twelve of them are still there.

Some villagers think that the fish was not fresh. The owner of the catering firm has denied this. A medical team was visited the village on Tuesday and collected sample of food and water. The doctors has asked people to drink boil water. The bride's father said that he is very sorry for what happened.`,
      ['no_dateline'], [
        ['to vomitting', 'vomiting', 'verb_form'],
        ['also complain of', 'also complained of', 'tense'],
        ['two ambulance', 'two ambulances', 'plural'],
        ['was visited the village', 'visited the village', 'verb_form'],
        ['collected sample of', 'collected samples of', 'plural'],
        ['doctors has', 'doctors have', 'sva'],
        ['boil water', 'boiled water', 'verb_form'],
      ]),

    off('R59', 'The Executive Engineer, PWD, Bankura', 'The Secretary, Onda Citizens Forum', '8 August 2026', [
      p('road needs repair', 'what', ['road'], ['repair*']),
      p('from Onda to Ramsagar', 'where', ['onda'], ['ramsagar']),
      p('broken for the last one year', 'when', ['one year', 'a year']),
      p('full of potholes', 'why', ['pothole*', 'pot-hole*', 'holes']),
      p('ambulances cannot reach', null, ['ambulance*']),
      p('students and patients suffer', 'who', ['student*'], ['patient*']),
    ], `To
The Executive Engineer, PWD, Bankura

Date: 8 August 2026

Subject: Request for repair of the Onda to Ramsagar road

I beg to report that the road from Onda to Ramsagar is in a very bad condition for the last one year.

It is full of potholes, which become small ponds in the rainy season. Buses has stopped plying on this route. The students cannot attend to school in time and the patients suffer a lot. Last week, a toto overturned and three passenger were injured. Even an ambulance do not want to come to our village.

We have reported the matter many times but no step has taken. I therefore request you to repair the road without any delay.

Yours faithfully,
R. Kundu
Secretary`,
      ['no_salutation'], [
        ['is in a very bad condition for', 'has been in a very bad condition for', 'tense'],
        ['Buses has', 'Buses have', 'sva'],
        ['attend to school', 'attend school', 'preposition'],
        ['three passenger', 'three passengers', 'plural'],
        ['ambulance do not', 'ambulance does not', 'sva'],
        ['no step has taken', 'no step has been taken', 'passive'],
      ]),

    news('R60', 'Siuri', '21 September', [
      p('final of a football tournament', 'what', ['football'], ['final']),
      p('at Irrigation Colony ground', 'where', ['irrigation colony']),
      p('on Sunday', 'when', ['sunday']),
      p('Young Stars Club won 2-1', 'who', ['young stars']),
      p('about 2,000 spectators', null, ['2,000', '2000', 'two thousand']),
      p('District Magistrate gave the trophy', null, ['district magistrate']),
    ], `Young Stars Win Football Final
By a Staff Correspondent

Siuri, 21 September: Young Stars Club won the final of the district football tournament by beating Town Club 2-1 at the Irrigation Colony ground on Sunday.

About two thousand spectators watched the match in spite of the rain. Town Club scored first in the tenth minute, but Young Stars drew level before half-time. The winning goal was scored by their captain, Sumit Hembram, five minutes before the end.

The District Magistrate, who was present as the chief guest, handed over the trophy to the winners. She said that village boys have great talent and need good coaching. Sumit was declared the best player of the tournament.`),

    off('R61', 'The District Library Officer, Malda', 'The Librarian, Gazole Rural Library', '27 January 2026', [
      p('new reading room opened', 'what', ['reading room'], ['open*', 'inaugurat*']),
      p('at Gazole Rural Library', 'where', ['gazole']),
      p('on 26 January', 'when', ['26 january', '26th january']),
      p('MLA inaugurated it', 'who', ['mla']),
      p('500 new books added', null, ['500', 'five hundred'], ['book*']),
      p('free coaching for job seekers', null, ['coaching']),
    ], `To
The District Library Officer, Malda

Date: 27 January 2026

Subject: Report on the opening of a new reading room

Sir,

I am pleased to inform you that a new reading room was opened at Gazole Rural Library on 26 January.

The local MLA has inaugurated it yesterday in presence of many guest. Five hundred new books have been added in the library. Most of them is for students who are preparing for competitive examinations. There is now seats for forty readers. A newspaper stand has also been set up.

The members are very happy. They requested for two computers and a water filter. I hope that you will kindly consider about their request.

Yours faithfully,
A. Sarkar
Librarian`,
      ['point_missing:5'], [
        ['has inaugurated it yesterday', 'inaugurated it yesterday', 'tense'],
        ['in presence of', 'in the presence of', 'article'],
        ['many guest', 'many guests', 'plural'],
        ['added in the library', 'added to the library', 'preposition'],
        ['Most of them is', 'Most of them are', 'sva'],
        ['There is now seats', 'There are now seats', 'sva'],
        ['requested for two computers', 'requested two computers', 'preposition'],
        ['consider about', 'consider', 'preposition'],
      ]),

    news('R62', 'Arambagh', '3 April', [
      p('illegal sand mining', 'what', ['sand'], ['illegal*', 'mining', 'lifting']),
      p('from the Mundeswari river', 'where', ['mundeswari']),
      p('for the last six months', 'when', ['six months', '6 months']),
      p('trucks carry sand at night', 'how', ['truck*', 'lorr*'], ['night']),
      p('embankment is weakening', null, ['embankment*']),
      p('police seized two trucks', 'who', ['police'], ['seiz*']),
    ], `Illegal Sand Mining Goes On
By a Staff Correspondent

Arambagh, 3 April: Sand has been lifted illegally from the Mundeswari river for the last six months.

Every night dozens of truck carry away sand from the river bed. The villagers say that some powerful persons is behind this business. They are afraid to open their mouths. Due to this, the embankment is becoming weak and it may breaks in the rainy season. The village road also has been damage by the heavy trucks.

On Tuesday, police raid the area and seized two trucks. However, the drivers managed to escape. The Block Land Officer said that strict action will be taken against the culprits. In my view, these officers only give false promise and nothing will change.`,
      ['opinion'], [
        ['dozens of truck', 'dozens of trucks', 'plural'],
        ['persons is behind', 'persons are behind', 'sva'],
        ['may breaks', 'may break', 'verb_form'],
        ['has been damage', 'has been damaged', 'passive'],
        ['police raid the area', 'police raided the area', 'tense'],
        ['give false promise', 'give false promises', 'plural'],
      ]),

    news('R63', 'Kalna', '11 June', [
      p('youth drowned while bathing', 'what', ['drown*']),
      p('in the Bhagirathi at Maheshwar ghat', 'where', ['maheshwar']),
      p('on Saturday noon', 'when', ['saturday']),
      p('a college student of 19', 'who', ['student']),
      p('did not know how to swim', 'why', ['swim*']),
      p('divers found the body', 'how', ['diver*']),
    ], `Youth Drowns in Bhagirathi

Kalna, 11 June: A college student of nineteen years drowned while bathing in the Bhagirathi at Maheshwar ghat on Saturday noon.

He had gone to the river with his four friend. He did not knew how to swim. Suddenly he disappeared. His friends shout for help, but no body could save him. Divers found his body after three hours.

The local people demands that a guard should be posted at ghat.`,
      ['too_short'], [
        ['four friend', 'four friends', 'plural'],
        ['did not knew', 'did not know', 'verb_form'],
        ['friends shout', 'friends shouted', 'tense'],
        ['no body could', 'nobody could', 'spelling'],
        ['people demands', 'people demand', 'sva'],
        ['posted at ghat', 'posted at the ghat', 'article'],
      ]),

    off('R64', 'The Superintendent of Police, Hooghly', 'The Officer-in-Charge, Chinsurah Police Station', '16 October 2026', [
      p('gold chain snatched', 'what', ['chain'], ['snatch*']),
      p('near Ghari More', 'where', ['ghari more']),
      p('on 15 October', 'when', ['15 october', '15th october']),
      p('from an elderly woman', 'who', ['woman', 'lady']),
      p('two youths on a motorcycle', 'how', ['two', '2'], ['motorcycle', 'motorbike', 'bike']),
      p('CCTV footage being checked', null, ['cctv']),
    ], `To
The Superintendent of Police, Hooghly

Date: 16 October 2026

Subject: Report on a chain snatching incident

Sir,

I have the honour to report that a gold chain was snatched from an elderly woman near Ghari More on 15 October.

The lady, Smt. Mala Pal, was return from the market at about 11 a.m. Two youth came on a motorcycle from behind. The one who was sitting at the back pulled the chain from her neck and they fled towards the station. She fell down and got minor injury on her hand.

A case has been start. We are checking the CCTV footages of the shops nearby. One of the shopkeepers has stated that the motorcycle had no number plate. Patrolling has been increase in the area.`,
      ['no_closing'], [
        ['was return from', 'was returning from', 'verb_form'],
        ['Two youth came', 'Two youths came', 'plural'],
        ['got minor injury', 'got a minor injury', 'article'],
        ['has been start', 'has been started', 'passive'],
        ['CCTV footages', 'CCTV footage', 'uncountable'],
        ['has been increase in', 'has been increased in', 'passive'],
      ]),

    news('R65', 'Alipurduar', '8 May', [
      p('old trees being cut down', 'what', ['tree*'], ['cut*', 'fell*']),
      p('along Court Road', 'where', ['court road']),
      p('since Monday', 'when', ['monday']),
      p('to widen the road', 'why', ['widen*', 'wider']),
      p('students formed a human chain', 'who', ['human chain']),
      p('officials promised to plant new saplings', null, ['sapling*', 'plant']),
    ], `Protest Against Tree Felling

Alipurduar, 8 May: Many old trees are being cut down along Court Road since Monday for widen the road.

Some of these trees are more than hundred years old. They gives shade to the people and are home to many birds. Yesterday, students of the local college formed a human chain to protest against the felling. They hold posters and shouted slogans.

A teacher said that development are necessary, but not at the cost of the enviroment. He said that the trees which are not in the way should be left. When contacted, an official of the department refused to make any comment. The students have said that they will continue their movement until the cutting is stop.`,
      ['point_missing:5'], [
        ['are being cut down along Court Road since Monday', 'have been cut down along Court Road since Monday', 'tense'],
        ['for widen', 'to widen', 'verb_form'],
        ['than hundred years', 'than a hundred years', 'article'],
        ['They gives', 'They give', 'sva'],
        ['They hold posters', 'They held posters', 'tense'],
        ['development are', 'development is', 'sva'],
        ['enviroment', 'environment', 'spelling'],
        ['cutting is stop', 'cutting is stopped', 'passive'],
      ]),

    off('R66', 'The Chairman, Uttarpara Municipality', 'The Sanitary Inspector', '6 June 2026', [
      p('drive against plastic carry bags', 'what', ['plastic'], ['drive', 'campaign', 'raid']),
      p('at Kotrung market', 'where', ['kotrung']),
      p('on 5 June', 'when', ['5 june', '5th june']),
      p('30 kg of plastic seized', null, ['30 kg', '30 kilograms', 'thirty kilograms']),
      p('shopkeepers fined', 'who', ['fine*']),
      p('cloth bags distributed', null, ['cloth bag*', 'jute bag*']),
    ], `To
The Chairman, Uttarpara Municipality

Date: 6 June 2026

Subject: Report on the drive against plastic carry bags

Sir,

I wish to report that a drive against banned plastic carry bags was carried out at Kotrung market on 5 June.

Our team, which consisted of six members, visited about fifty shops between 8 a.m. and noon. More than 30 kg of thin plastic bags were seized. Seven shopkeepers who had been warned earlier were fined five hundred rupees each. Cloth bags were distributed among the buyers.

Several traders said that they would stop using plastic if paper and jute bags were available at a low price. It is suggested that such drives be held every month, as the use of plastic has not stopped completely.

Yours faithfully,
S. Chatterjee
Sanitary Inspector`),

    off('R67', 'The Superintendent of Police, Jhargram', 'The Officer-in-Charge, Binpur Police Station', '13 January 2026', [
      p('night patrol caught a truck with stolen timber', 'what', ['timber', 'logs', 'wood'], ['seiz*', 'caught', 'stopped']),
      p('on the Binpur-Shilda road', 'where', ['shilda']),
      p('at about 1 a.m. on 12 January', 'when', ['12 january', '12th january']),
      p('two persons arrested', 'who', ['two', '2'], ['arrest*']),
      p('driver could not show any papers', 'why', ['paper*', 'document*', 'permit']),
      p('forest department informed', null, ['forest']),
    ], `To
The Superintendent of Police, Jhargram

Date: 13 January 2026

Sir,

I beg to report that our night patrol party has seized a truck loaded with timber on the Binpur-Shilda road at about 1 a.m. on 12 January.

The truck was running without light. When our men signalled it to stop, the driver try to speed away. The party chased it for two kilometre and caught it near a culvert. The driver could not showed any paper for the logs. He and his helper have been arrest.

The timber appears to have been cut from the nearby jungle. The Forest Department has informed and a case has been registered against both of them. The accused will be sent to the court today.

Yours faithfully,
P. Murmu
Officer-in-Charge`,
      ['no_subject'], [
        ['has seized a truck', 'seized a truck', 'tense'],
        ['without light', 'without lights', 'plural'],
        ['driver try', 'driver tried', 'tense'],
        ['two kilometre', 'two kilometres', 'plural'],
        ['could not showed', 'could not show', 'verb_form'],
        ['have been arrest', 'have been arrested', 'passive'],
        ['Department has informed', 'Department has been informed', 'passive'],
      ]),

    news('R68', 'Barrackpore', '2 November', [
      p('women helpline launched', 'what', ['helpline', 'help line']),
      p('at the Police Commissionerate office', 'where', ['commissionerate']),
      p('on Friday', 'when', ['friday']),
      p('Police Commissioner launched it', 'who', ['police commissioner']),
      p('open 24 hours', null, ['24 hours', 'twenty-four hours', 'round the clock']),
      p('to help women facing harassment', 'why', ['harass*', 'violence', 'abuse']),
    ], `Helpline for Women Launched
By a Staff Correspondent
Barrackpore, 2 November: A new helpline for women was launched at the office of the Police Commissionerate on Friday. The Police Commissioner inaugurated the service at a short function. He said that any woman who face harassment in the street, at work or at home can call the number. The helpline will remain open for twenty-four hours. Two woman police officers will receive the calls and send help quickly. The names of the callers will be keep secret. Many college girls attended the programme. One of them said that she often feel unsafe while returning from tuition in the evening. The Commissioner requested to everybody to spread the number. He also told that police vans will be kept ready at important crossings. Women's organisations has welcomed this step.`,
      ['one_block'], [
        ['woman who face', 'woman who faces', 'sva'],
        ['Two woman police officers', 'Two women police officers', 'plural'],
        ['will be keep secret', 'will be kept secret', 'passive'],
        ['she often feel', 'she often feels', 'sva'],
        ['requested to everybody', 'requested everybody', 'preposition'],
        ['He also told that', 'He also said that', 'other'],
        ['organisations has', 'organisations have', 'sva'],
      ]),

    off('R69', 'The District Inspector of Schools, Uttar Dinajpur', 'The Circle Inspector, Islampur', '20 March 2026', [
      p('survey on school dropouts', 'what', ['survey'], ['dropout*', 'drop-out*', 'dropped out', 'left school']),
      p('in Ramganj area', 'where', ['ramganj']),
      p('from 2 to 14 March', 'when', ['2 march', '2nd march', '2 to 14 march', 'march 2']),
      p('52 children have left school', 'who', ['52', 'fifty-two'], ['child*', 'student*', 'pupil*']),
      p('poverty and child labour', 'why', ['poverty', 'poor'], ['work*', 'labour']),
      p('special bridge classes proposed', null, ['bridge class*', 'bridge course*', 'special class*']),
    ], `To
The District Inspector of Schools, Uttar Dinajpur

Date: 20 March 2026

Subject: Report on the survey of school dropouts

Sir,

As per your order, we have conduct a survey in Ramganj area from 2 March to 14 March to find out the children who has left school.

Our teachers visited 640 house and talked with the parents. It was found that fifty-two childs between the ages of nine and fourteen are not going to school. Twenty-nine of them are girls. The main reason is poverty. Many boys work in tea shops or garages, while the girls looks after their younger brothers and sisters. Some families have gone to other states for searching of work. A few parents think that education is not necessary for girls. Seven children left because the school is far from their homes and there are no bus.

I propose that special bridge classes may be started from next month. The parents should also be made aware about the free books, uniforms and meals which the government gives. A meeting with the guardians can be arranged at the panchayat office.

Yours faithfully,
M. Alam
Circle Inspector`,
      ['too_long'], [
        ['have conduct', 'conducted', 'verb_form'],
        ['children who has', 'children who have', 'sva'],
        ['640 house', '640 houses', 'plural'],
        ['fifty-two childs', 'fifty-two children', 'plural'],
        ['girls looks', 'girls look', 'sva'],
        ['for searching of work', 'in search of work', 'other'],
        ['there are no bus', 'there is no bus', 'sva'],
        ['aware about', 'aware of', 'preposition'],
      ]),

    news('R70', 'Contai', '30 July', [
      p('sea water entered villages', 'what', ['sea', 'tidal'], ['water', 'wave*']),
      p('at Tajpur coast', 'where', ['tajpur']),
      p('on Wednesday night', 'when', ['wednesday']),
      p('high tide broke the dyke', 'why', ['high tide', 'spring tide'], ['dyke', 'embankment']),
      p('about 500 people moved to a shelter', 'who', ['500', 'five hundred'], ['shelter*']),
      p('crops damaged by salt water', null, ['salt*'], ['crop*', 'paddy', 'field*']),
    ], `Sea Water Floods Coastal Villages

On Wednesday night the people of the villages near the Tajpur coast was sleeping when they heard a great roar. The high tide has broken a part of the dyke and sea water rush into their homes.

About five hundred people were moved to a cyclone shelter. Many of them lost there clothes, utensils and documents. The salt water has spoiled the paddy fields and killed the fishes in the ponds. Farmers fear that they cannot grow any crop for next two years.

The administration has send dry food and drinking water. Engineer have started repairing the dyke. Villagers want a concrete embankment so that they can live in peace.`,
      ['no_dateline'], [
        ['coast was sleeping', 'coast were sleeping', 'sva'],
        ['has broken a part', 'had broken a part', 'tense'],
        ['water rush into', 'water rushed into', 'tense'],
        ['lost there clothes', 'lost their clothes', 'spelling'],
        ['killed the fishes', 'killed the fish', 'plural'],
        ['for next two years', 'for the next two years', 'article'],
        ['has send', 'has sent', 'verb_form'],
        ['Engineer have', 'Engineers have', 'plural'],
      ]),

    off('R71', 'The Station Manager, Bandel', 'The Head Constable, Government Railway Police', '9 December 2026', [
      p('a bag with cash and papers found', 'what', ['bag'], ['found']),
      p('on platform number 3', 'where', ['platform']),
      p('on 8 December', 'when', ['8 december', '8th december']),
      p('a porter found it', 'who', ['porter', 'coolie']),
      p('contained 25,000 rupees', null, ['25,000', '25000']),
      p('returned to the owner', 'how', ['return*', 'handed'], ['owner']),
    ], `To
The Station Manager, Bandel

Date: 9 December 2026

Sir,

I want to inform you about an incidence of honesty at our station.

On 8 December, a porter name Ramu Yadav found a black bag lying under a bench on platform number 3. He brought it to our office without opening it. We opened it in front of two witness and found Rs 25,000, a passbook and some important paper. After one hour, a old man came crying to us. He had left the bag while boarding in the train. After checking his identity card, we returned the bag to its owner.

The man was very greatful and offered a reward to the porter, but he did not took it. I suggest that the porter should be honoured by the railway.

Yours faithfully,
J. Singh
Head Constable`,
      ['no_subject'], [
        ['an incidence', 'an incident', 'spelling'],
        ['a porter name Ramu', 'a porter named Ramu', 'verb_form'],
        ['two witness', 'two witnesses', 'plural'],
        ['some important paper', 'some important papers', 'plural'],
        ['a old man', 'an old man', 'article'],
        ['boarding in the train', 'boarding the train', 'preposition'],
        ['greatful', 'grateful', 'spelling'],
        ['did not took', 'did not take', 'verb_form'],
      ]),

    news('R72', 'Balurghat', '17 February', [
      p('science exhibition held', 'what', ['science'], ['exhibition', 'fair']),
      p('at Balurghat High School', 'where', ['high school']),
      p('on Tuesday', 'when', ['tuesday']),
      p('students of twelve schools took part', 'who', ['twelve', '12'], ['school*']),
      p('a model of rainwater harvesting won first prize', null, ['rainwater', 'rain water', 'rain-water']),
      p('to develop interest in science', 'why', ['interest*', 'curiosity']),
    ], `Balurghat, 17 February: A science exhibition was held at Balurghat High School on Tuesday to increase the interest of students in science.

Students from twelve school took part and showed more than sixty models. There were working models on solar power, traffic signals and waste management. The visitors was surprised to see the talent of the young students.

A model on saving rainwater, which was made by two girls of Class IX, got the first prize. The girls said that they have made it in one month with the help of their teacher. The headmaster told the guests that such exhibition will be held every year. Parents also praised for the effort. The programme come to an end at five o'clock.`,
      ['no_headline'], [
        ['twelve school', 'twelve schools', 'plural'],
        ['visitors was', 'visitors were', 'sva'],
        ['they have made it in one month', 'they had made it in one month', 'tense'],
        ['such exhibition', 'such exhibitions', 'plural'],
        ['praised for the effort', 'praised the effort', 'preposition'],
        ['programme come', 'programme came', 'tense'],
      ]),

    off('R73', 'The Sub-Divisional Officer, Katwa', 'The Block Medical Officer, Ketugram', '29 August 2026', [
      p('diarrhoea outbreak', 'what', ['diarrh*']),
      p('in Noapara village', 'where', ['noapara']),
      p('since 25 August', 'when', ['25 august', '25th august']),
      p('35 people affected', 'who', ['35', 'thirty-five']),
      p('contaminated pond water', 'why', ['pond*', 'contaminat*']),
      p('ORS and bleaching powder supplied', null, ['ors', 'bleaching powder', 'saline']),
    ], `To
The Sub-Divisional Officer, Katwa

Date: 29 August 2026

Subject: Report on a health problem in Noapara

Sir,

I wish to tell you something about Noapara village. The villagers are very poor and simple. Most of them are day labourers.

Since 25 August, thirty-five persons has been suffering from diarrhoea. Six of them had to be admit to hospital. The tube well of the village is out of order, so the people are used pond water for drinking and cooking. The same pond is used to washing cloths and bathing cattle.

Our health workers have distribute ORS packets and bleaching powder. I requested you to repair the tube well at once. I think the panchayat is totally useless and does nothing for anybody.`,
      ['weak_lead', 'opinion', 'no_closing'], [
        ['persons has been', 'persons have been', 'sva'],
        ['had to be admit', 'had to be admitted', 'passive'],
        ['are used pond water', 'are using pond water', 'verb_form'],
        ['used to washing', 'used for washing', 'verb_form'],
        ['washing cloths', 'washing clothes', 'spelling'],
        ['have distribute', 'have distributed', 'verb_form'],
        ['I requested you', 'I request you', 'tense'],
      ]),

    news('R74', 'Diamond Harbour', '12 September', [
      p('trawler sank', 'what', ['trawler*'], ['sank', 'sunk', 'capsiz*']),
      p('near Sagar Island', 'where', ['sagar island']),
      p('on Monday', 'when', ['monday']),
      p('fifteen fishermen rescued', 'who', ['fifteen', '15'], ['rescu*', 'saved']),
      p('caught in rough weather', 'why', ['weather', 'storm*', 'rough sea']),
      p('coast guard helped', 'how', ['coast guard']),
    ], `Fifteen Fishermen Rescued

Diamond Harbour, 12 September: Fifteen fishermen were rescued after their trawler sank near Sagar Island on Monday. The trawler had set out to catch hilsa four days earlier. On the way back, it was caught in rough weather and big waves started to hit it. Water entered into the engine room. The fishermen were jumped into the sea and clung to floating drums. Another trawler saw them and inform the coast guard. All of them was brought safely to the shore. The owner said that he has lost about twenty lakh rupees. The weather office had warned fishermen not to go to sea, but many of them does not listen such warnings.`,
      ['one_block'], [
        ['entered into the engine room', 'entered the engine room', 'preposition'],
        ['were jumped', 'jumped', 'verb_form'],
        ['and inform the coast guard', 'and informed the coast guard', 'tense'],
        ['All of them was', 'All of them were', 'sva'],
        ['many of them does', 'many of them do', 'sva'],
        ['listen such warnings', 'listen to such warnings', 'preposition'],
      ]),

    off('R75', 'The Block Development Officer, Nanoor', 'The Headmaster, Nanoor Primary School', '24 July 2026', [
      p('school building roof damaged', 'what', ['roof*'], ['damag*', 'crack*', 'broke*', 'collapse*', 'fell', 'fallen']),
      p('Nanoor Primary School', 'where', ['nanoor primary school']),
      p('on 22 July', 'when', ['22 july', '22nd july']),
      p('a part of the ceiling fell', null, ['ceiling', 'plaster']),
      p('no child was hurt', 'who', ['no child', 'no one', 'nobody', 'none']),
      p('classes held on the verandah', 'how', ['verandah', 'veranda']),
    ], `To
The Block Development Officer, Nanoor

Date: 24 July 2026

Subject: Report on the damaged roof of our school

Sir,

I beg to report that the roof of Nanoor Primary School has been badly damage.

On 22 July, a large piece of the ceiling fell down in Class III during the tiffin break. Luckily, nobody were inside the room. There is long cracks in two other rooms also. When it rains, water drip through the roof and the books get wet. We are now holding classes on the verandah, where there is not enough space for all the pupil.

The guardians say that they will not send their children to school until the building is repaired. I therefore request you to send an engineer to examine it and to grant funds for the repair.`,
      ['no_closing'], [
        ['badly damage', 'badly damaged', 'passive'],
        ['nobody were', 'nobody was', 'sva'],
        ['There is long cracks', 'There are long cracks', 'sva'],
        ['water drip through', 'water drips through', 'sva'],
        ['all the pupil', 'all the pupils', 'plural'],
      ]),
  ],
};
