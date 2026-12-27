'use strict';

/**
 * Spelling data for the no-AI checker (improvement plan B3-02).
 * TARGETS: words the English course uses often, most frequent first. REAL: other real English words that are close to
 * one of them, so a correct word such as "decreased" is never taken for a misspelt "deceased".
 * Built from the course and the MIT-licensed list "an-array-of-english-words"; add a word to REAL by hand if the
 * checker ever flags a correct one.
 */
const TARGETS = (
  'every people water would night yesterday police school should tomorrow students train village three station since morning before there teacher their office letter house father ' +
  'years finished mother could books evening reached never today brother market about after doctor because honest river phone class money leave waiting children going comes raining ' +
  'cannot tired works lives arrived reading trees working answer playing bought great studies meeting hours phones passed beautiful stayed accident writing small written present ' +
  'started result library study field cooking passage sister passengers headline happy hospital injured asked where blood thief which without dateline cricket heavy report bridge ' +
  'known family grandfather rains match lunch carefully number everyone drink place first important sentence mobile reach other sleeping studied vegetables called broke being little ' +
  'lived problem given words plays caught failed month villagers newspaper sings women fever taken eaten studying waste request dinner large better become roads government certificate ' +
  'awareness writer start arrested football under teachers daily broken getting question inform hundred crying speak information forty uncle helped accidents letters officer while ' +
  'entered window world found owner byline health coming please coffee driver early think programme running organised child received living clean homework worked enough right speaks ' +
  'traffic might rained flower student ready closed strong carry during months spite complaint between learn friend reads played apply stolen thousand possible damaged friends watch ' +
  'leaves rupees decision looks tells happened married factory distributed passenger families walks light clock agree except rather crowded bring around increased local greatly ' +
  'saplings brothers quickly drive table opened together turned always often began again cooked flooded whole repair becomes district reduced cycle bicycle slowly farmer questions ' +
  'eight suddenly storm among jumped country completed walking repaired papers keeps delay pollution polluted online shopkeepers twenty parents discussed stopped earth needs already ' +
  'drinking recovered workers umbrella successful calls standing committee shall guests takes short requested serious danger villages visit sleep exercise hungry teaches anyone rules ' +
  'mistake easily speech joined helmet returned taking chapters attended hurry accept title immediately inaugurated rickshaw sentences advice famous submitted nearby clever round ' +
  'alone finish whether stand exclaimed ought these grant clerk informed forward cause means unknown earliest donation pollen pesticides investigation writes makes numbers forms ' +
  'praised weather having truth anything taught spoke hardly lying filled heavily address prefer noise spread schools protect floods handed helmets residents examination unhappy knows ' +
  'subject helps board lovely singing piece cousin starts became those careful haven forest person opinion built locality doing saved empty offer rainy announced medicine situation ' +
  'grateful trouble things points planted destroyed models shortage panchayat treatment initiative wrong write waited useful paper ground mangoes sitting absent neighbour through ' +
  'college unless difficult suffering price perfect driving likes visited minutes arrives theft senior applied story badly rescued level affected maths policeman places players ' +
  'interested return until still sooner rising elder captain watching graduated electricity future crops headmaster reply avoided responsible necessary regret shows faithfully ' +
  'checking donated patients services patrol fraud released authorities order different ticket rises afternoon favourite headache whose saree stays looking lights respect fifty ' +
  'kilometres dangerous quiet cards succeed teaching plane travel young goods killing launch environment exams suspected enquiry examined houses collected reward ornaments university ' +
  'furniture tonight player crossing education looked nobody taller fresh surprised walked cancelled flight falls largest shout tense attention shelter company checked brings enter ' +
  'succeeds quick smoking plant advised principal cheap prevented success killed science visits occurred honey readers another shopkeeper suspect caused ponds neighbouring rainwater ' +
  'relief shown dengue including volunteers fishermen municipality action plants build garden buses cities glass tallest arrive smoke wealth sweets music matter topic shirt asleep ' +
  'thinking eating errors guilty answers regularly summer twelve tiger harder seeing muddy change worried businessman chief assistance whereas paragraph collecting nectar fruits ' +
  'control income reduce motorcycle officers celebrated campaign birthday sisters cooks drives picture nurse dishes article breakfast outside wearing solved seven rarely across ' +
  'neither shops prices needed documents crowd climb admit marks clothes staying eleven types newspapers published feeling learning submit shifted remember though cleaned cloth ' +
  'healthy courage increasing later moment guest enclosed equipment within stressful circuit garment several account inquiry wells straight donors constable generations computer ' +
  'impossible dances close nouns rupee common festival quality enjoyed painted secret wrote listening issue journey nearly illness forgot pleased correct angry louder holiday stories ' +
  'attend explain described condition making allowed stole ordered worse cooler human poverty addition risen handwriting actions ambulance wanted behaviour example essay trains showed ' +
  'warns loses transport rumours safety controlled supply state paddy custody groundwater drains department cheated policy kitchen black usually birds childhood times girls talking ' +
  'knocking really happily missed movie beside either flood files divided travelling moves error continuous leaving results coaching roadside everybody posted persons hearing brought ' +
  'properly wished practice climate decided lottery reason judge hangar compulsory vital harmful disappointed others intelligence against causes behind receiving decisions relative ' +
  'thieves bamboo links fruit suggest cybercrime rally authority administration building chairman collided collision complained condolence deceased demanded disturbance document ' +
  'electric emergency extinguished firefighters hospitalised incident inhabitants inspector investigated neighbours organisation participants participated property protection robbery ' +
  'seriously statement superintendent suspicious traditional unfortunately unidentified vehicle vehicles victims warehouse witness witnesses drinks mango fields farmers capital group ' +
  'sugar remain verbs cried rooms lately preposition carried party everything flows games traps rivers candidates photo apologise comma however older twice travelled begun knowing ' +
  'speaking begins moved engines notice chance solve therefore clauses identity seems becoming latest poets ended certain simply consult solution bench borrowed bodies effort salary ' +
  'confident favour examples lines economy major medical season wisely trust limit suggests monsoon loudspeakers outline employers growth industry training vessels fifteen donor ' +
  'chapter identified suspects traced patrols simple reckless fined wallet fairs rider various mosquito apple vowels helpful opens loves television irregular teeth doctors cinema ' +
  'phoned radio virtue hostel ourselves shoes calling medal promise intelligent discuss listen smells yellow smell kinds history slept hardworking reported sorrow lodged practise ' +
  'collect doubt winter tests break trying teach metro regained begin finishing preparing speaker resembles aunts enjoy kindly opposite phrases award available walls point biggest ' +
  'fewer hills value forced worth provided talks seldom agreed demand opinions method throat postponed official expands eligible author platform sighed timid habit explains depend ' +
  'describes argues pressure dying planting mockery regards displayed boarded raised yourself camps donating primary missing pickpocket essential mangrove falling refused rapidly ' +
  'observed videos overturned warned tyres fraudsters songs photos classes chairs wagged cattle themselves interesting follow groups tastes sweet adjectives answered sorry attentively ' +
  'highly besides temple depends indoors saying elderly position secretary fault glasses fallen bless wonder switch passes watched tenses patient nothing boils degrees purse ' +
  'independence brigade retired clouds treat prepare flying drunk colour safely opening imagined problems blind heard melts forgotten growing switched honesty wider greatest hobby ' +
  'dream polite reaching brave completely effect soldiers scarce transparent opaque believe claustrophobia stone blessing disguise finally count advise argument introduced oxygen ' +
  'continued despite forests limited suitable wants heart bills waterlogged formed discovered breaks confidence addressed character gives youngest distract noticed cutting uncles ' +
  'encouraging improve shortens remove crowding footage coastal areas thousands medicines warning greater extent foreign plastic causing fines share arranged injury avoid guardians ' +
  'pulled mosquitoes sprayed anywhere welcomed citizens interest pickles alphabet sound sheep grass knife sharp consonant disagree classroom joining manager flock flowers niece ' +
  'daughter himself itself picnic voice expensive bored fluent fluently replied politely beautifully shelf pairs scissors belongs otherwise although loudly understand smokes forgive ' +
  'youth languages proper basic mathematics trousers forget inside independent front revolves beginning deposited hands catch afraid sweetly peaceful behaved cousins unwell requests ' +
  'wings riverbank conditional telling natural punished ruined thanked singer serve importance woman search compelled capable stick along amount sacred diligent spends notorious ' +
  'imminent expand contract illegible concealed collects stored planes unanimous pulling firemen comfortable decide conclusion memory thanks simplest states minute concluding single ' +
  'believes ideas cover protected officials blaze savings restore effects challenge unbeatable nations unready banks click harvesting responsibility embankment accused autumn scenery ' +
  'misuse addicted tigers store employee cyclone damage considerably earns exchange puller drought tiers system actively issues shelters financial progress empowerment loans ' +
  'businesses honour national anthems motorbikes aware internet service remote cases delta islands fourteen midway decades crisis promptness reduces pillion grown shaky pipes nearest ' +
  'stagnant employees disappear false examinations session handicrafts enquired registered plantation sapling pulses tarpaulin sheets bleaching powder urgently narrow escape arose ' +
  'boatman ropes drums rescue centre rescuers occasion sharing clicking tricks innocent benefited traders throw rotten drain longer bathe dustbin dustbins placed dumping cyclist shade ' +
  'promised ditch campus colourful posters signals sixty pumps normal librarian learns uniform illegal power happiness railway pronoun object badminton boxes tomatoes white luggage ' +
  'costs orange harmonium yours chair remains endings prepositions praises bravery friendship noble bottle sheet myself anybody admitted shirts clear tiring lecture adverb friendly ' +
  'gently fully sometimes almost tried coach degree grandmother homes decreasing minister steady grazing disease favorite silent wedding modals borrow madam mobiles elders worry ' +
  'indirect semicolon plenty diary computers swimming flown aeroplane project leader regular escaped burnt ringing thirsty fixed motorbike returns using visiting check depart ' +
  'peacefully rudely sleepy objects explained function interview upset tested photocopied notes thirty distance saving support snake feels poems stranger prayed hotter hottest bigger ' +
  'higher phrase uncertain glitters wisdom manner laugh drawing insisted hurried succeeded fought earlier consists proud increase discussion names wasted spoilt professor withdrew ' +
  'scored obstinate benevolent powerful heating cooling temporary permanent irrelevant frugal philanthropist philatelist orphan stamps aircraft inevitable posthumous anonymous ' +
  'democracy suffers failure midnight green feather dictionary offered strict notebook difference parts depth enquire admission arrangement instance crime improves reports attached ' +
  'scanning space unsafe proof inferred probably stronger lowers opportunity truthful cheats bundle sticks beings third shortened original provide cheaply reporting sincere apologies ' +
  'deeply resolved residential directed solutions graduates consider lessons cloudy indeed slopes organisers donate speed truck posing conductor playground wears teenagers creeks ' +
  'longest batted overs spectators brushing queue photographs terrible saves middlemen bikes gardens wages exporting publishers stalls farming hundreds banned rural elect ' +
  'representatives seats reserved warnings advance views founded breaking cyber jewellery districts unnecessarily conserve entire photograph announcement verification riders increases ' +
  'discomfort excuse imposing concentration concrete risky imagine purposes humbly containers tempt sending messages '
).trim().split(' ');

const REAL = new Set((
  'abatement abetter abject abjects ablaze able ablutions aboard abort abought abound abouts abraid abridge absents absolutions abstention abstricts abuilding abuses abut accent ' +
  'accents accepts accessary accidence accidences accidental accidentals accidented accidently acclaimed accounts accouraging accourt accursed accuse accuser accuses acred acronymous ' +
  'actin actinon actinons actins acton actons actuation addiction additions addressee addressees addresser addressers addresses addressor addrest adducted addy adit adjectival ' +
  'adjective adjectively admin administrating administrations administrative administrator admissions admissive admits admittee admitter admix admixt adpress adpressed adpresses ' +
  'adulation advanced advancer advances advective adventives adverbs advert advices advisee adviser advises adward adware aerification aerifications aerogramme aerologies aerophone ' +
  'aeroplanes aestival affect affecter affects afferent afield afresh afront afternoons afters agee ages aggressed aggry agin aglee agoing agone agrees agrege agrin agrologies aground ' +
  'agues aheap ahungry aider aiders aight ailed ains aired airing airplane airs aitch aiver aivers aked akes aking alack alane alang alant alants alary alayed alaying alays alder ' +
  'alders alehouse algologies alight alights aline alines allays allness allonymous alloyed alls ally aloe alowe alphabets alter alway amain ambiance ambulances ambulant ambulants ' +
  'ambulate ames amissing ammonium amounts amoved amoves ample amply amps amusic analogies analogise ancients ancle ancles ancome ancone ancresses ands angary anger angularly anight ' +
  'announce announcements announcer announcers announces anonymas anonymously anonyms anough anserous answerer anted anthem anther anthers anticipants anticipated antonymous ants ' +
  'anyon anyones anyons anythings anywheres apace apartment apartness apeak aper apers apiece apiologies aplastic aplenty apologia apologiae apologias apologised apologiser ' +
  'apologisers apologises apologist apologists apologize apologized apologizer apologizers apologizes apologs apologue apologues appay appel apples applet appley applier applies ' +
  'apposite appressed appuied appuy apter aptly aptnesses araised araises arbas arcologies ards area areach areached areaching aread areading areads areae areal areally arear arecas ' +
  'arenas areologies arepas ares arets argles argue argued arguer arguers argumenta arguments argus arguses arias arider aright ariose arise arisen arises arising arked arkose arks ' +
  'armaments armer armers armful arming arnas aroid arouse arousers arpas arraignment arrange arrangements arranger arranges arras arrestee arrester arresting arride arrided arrides ' +
  'arrises arriver arrivers arrow arse artfully arthouse articled articles arts arty arums ascertain ascribed ascribes ashed asker askew aspected asporting aspread assailable assay ' +
  'assembles assent assenter assenters asses assistances assistant assistants astart astarted astarts aster astone astrict astricts athematic atmologies atone atopic attache attacher ' +
  'attaches attacked attendee attender attends attent attentional attentions attentive attenuation attrition attuition attuitively auction auctionary auctions audition aught aunes ' +
  'aunt aunty aural auspicious authorial authoring authorise authorises authorish authorism authorize authorizes authors autologies autumns autumny availably avers aves avid avise ' +
  'avised avital avoidable avoider avoids awaited awaiting awake awakeners awards awarenesses awarer awarn awarned awarning awarns awatch awave awayness aways aweather awhile awner ' +
  'awrong axiologies axoid axone ayres baboo baching back backs baddy badmintons bagged bagger bailable bailed bails baited baiting bakehouse baken bakes baking baldly baldy balefully ' +
  'balked balking balks balled baller ballet balling balls bally bamboos banaks bancs banded bands baned banefully banes banged banger bangs banishing bank banked banner bannet banns ' +
  'bans banted bants bard barded bards bared barely bareness barge bargest baric baring barks barned barning barns barograph barrow barry basenesses bases basics basij basil basin ' +
  'basis basked basks bassed basses bassnesses baste basted bastes batch batched batching bate bated batement bath bathed bather bathes baths bating batman batologies battel battement ' +
  'batten batter battle battled bauks baying bayted beach beached beaches beaching beader beaders beading beads beady beak beaks bean beans beard bearded bearing bears beatable beaten ' +
  'beater beathing beating beats beautifuler beautifuller beautify beavery becasse becomings bedding bedide bedside bedsides beech beeps beeting begad begar begat begifting begilding ' +
  'beginnings begirding begirting beguin beguins begum begunk begunking behave behaver behaves behavior behaviors behavioural behaviours behinds behoved bein belacing belay belch ' +
  'belching belief believed believer believers belive belling bellow bells belong belons belter belts bename benching benchy bended bending bendings benefacted benefice beneficed ' +
  'benefices benefit benefiter benefiters benefits benefitted benempted benetted benevolence benevolently bequest bequests beraking beses besing besinging besings besoming besorting ' +
  'besporting bested bestrowed bests betide betides beting betted betters betting bettor betweens bevel bever bices biconditional bicycled bicycler bicycles bider biders bides bids ' +
  'bield bields biers bigged bight bights bignesses bike biked biker bikers bikies biles bilks bill billed billing billion billy bind bindle binds bines bing binger binging bingle ' +
  'bings binks binned binning biocycle biologies bird birks birls biros birrs birthdays bises bishes bister bisters bitch bitchen bites bitted bitter bitting bizes blacking blacks ' +
  'blade blae blahing blaize blame blanching bland blank blanks blare blase blate blater blatest blatted blays blazed blazer blazes bleachings bleak bleaks blear blearing bleating ' +
  'blebs bleep bleeping blees blench blenching blend blessings blest blets bleys blight blights blin blinds bling blings blini blink blinks blinning blins bliny bliss blissing ' +
  'blistering blitters block bloke blond blooded bloods bloody blook blooks bloom bloop blotching blower blowers blown blows blushing boaks boar boarder boards boars boart boatmen ' +
  'boatsman bobbery bobby bocks boded bodes bodged bodges bodgies bodices bodied bodles boets bogan bogger bogies boil boing boings bois boke boked bokes bokos boks bolder boles ' +
  'boline bollen bolls bonder bonds boned bones boney bongs boninesses bonks boobs boodies booed boohs book booked booking booksy booky booling bools booms booner boons boord boors ' +
  'boos boots bord borde border bordered bords bore boree borel borer bores boring borings borked borking borks bormed borms borrower borrows borty bosies boskinesses bosks ' +
  'bossinesses botes bother bothers botte botted bottled bottler bottles bouget bough boughs boughts bouks bound bounded bouns bourd bouse bouses bout bowed bowels bower bowers bowes ' +
  'bowls boxed boxen boxer boxers boxinesses boyard boyed brace braced brack brae brain brained braining brains brainy braised braises brak brake braking braks brame brane branks ' +
  'branned brant brashing brass brava braved bravely braver bravers braves bravi bravo brayed braze brazing breach breached breaching bread breading breads bready breakfasted ' +
  'breakfaster breakfasts breakings bream breaming breams breathing bred breeching breeks brees breve breveted brevetted bricks bride bridged bridges bridie bridle brig brigaded ' +
  'brigades bright brigs brills brin brine brines bringing brink brinks brins briny brises brisky broaching broads broadside broils broked broker brokes brome bromise bromised brood ' +
  'brooks brooms brose brothel brothels brothier brough broughs broughta brown bruit bruits brules brung brunt brushings brust brusting buaze buddle buddy budge buffering buffers ' +
  'buffeting bugger bugginesses buildings builds buist bukes bulginesses bulkinesses bulled buller bulling bulls bully bulses bummer bumped bumpinesses bumping bumps bunch bunde ' +
  'bundled bundler bundles bungle bunks bunt bunts burds buret burlinesses burn burned burnet burns burrow burrowed burry burse burses burst bused bushes bushinesses bushing busies ' +
  'business businessmen businesswoman businessy busing busks buss busses bustinesses busts busynesses butes butted butter butting buttle bykes bylane bylined byliner bylines bylive ' +
  'byres caber cable cabled cabling caching cacologies caddy cades cads caese cafes cageful cages caids cains cairds cakes caking calced calfs calibrated calked calking calks call ' +
  'calla callas callee caller callet callid callings callus calmed calming calms calos calps calved calving camas cames camis camos camp campaigns campi campiness campo campos campy ' +
  'cams camus camuses canalled canceled canceleer canceler cancelier cancellated canceller cancellers cancelli cancered cancerous candidacies candidas candidate candidatures ' +
  'candidiases canes cankerous canned canner canning cannon canted cantle cants capabler capably caper capers capes capita capitals capitan capitol caps captains captan carbonium ' +
  'carbs carby card carder cardi cardis cardy carefuller cares carful caried carious carks carling carls carnied carns carny carpologies carps carpus carr carrect carrier carries ' +
  'carrs cars carse carses cartful carts carvy casas case cased cashes casing casked casks castable caste casted castes castle casts casus catcalled catched catching catcht catchy ' +
  'cater cates cation cations catling catted cattie catting cauld caules cauls caumed cauming caups causa causae causen causer causers causey causeys cauves caved caver caves caving ' +
  'cavings cayuse cayuses ceases celebrate celebrates celebrator celled celling cells celts cendre cense censes centare center centered centra centred centres centry ceratin cerebrate ' +
  'cerebrated cerebrates certificated certificates certification cervices cession chace chack chacked chacking chai chain chainman chains chairmans chairmen chais challenged ' +
  'challenger challengers challenges champaign champs chanced chancel chancer chances chancey chancre chancy chandelled chang changa changed changer changes changs chanks channelled ' +
  'chanter chanters chap chapiter chapiters chapleted chappy char charact charactered characters charactery characts chards chare charge charing charmful charmonium charr charrs ' +
  'charry chars charter charters chases chasses chaster chats chatter chatters chaunce chaunge cheaped cheapo cheaps cheapy cheat cheater cheating checker checks checky cheek cheeked ' +
  'cheeking cheeks cheep chef chelated chelp chelped chelps chere cherts chested chests chhilam chich chick chid chiefs chiel chield childe childhoods childs chile chili chill chills ' +
  'chimb chime chink chinking chippiness chirt chirts chock chocked chocking choir choirman choirs choked choking choler chooked chooking chooks choppiness chops chortens chose chough ' +
  'chouse chouses chout chowed chows chuck chucked chucking chuse chuses chusing cider ciders cills cinemas cinerations cines circuits circuity cirls cissing cists cital citation ' +
  'cites citesses cither citied citizen cives civies clach clack clacking clads claes clags claimed clamps clams clan clans claps clash clashes clasp clasps classed classer classers ' +
  'classis classrooms classy clast clastic clasts clatch clats claught clause claustrophobe claustrophobes claustrophobias claustrophobic claver claws clayed claying clays cleaner ' +
  'cleans cleansed cleared clears cleat cleated cleats cleave cleaved cleaver cleaves cleaving cleck clecked clecking cleek cleeks cleep cleeping cleik clenching clept clerks cleve ' +
  'cleves clicket clickings clicks clied climated climates climbs clime clines clink clinking clinks clitters cloak cloches clocking clocks cloddy clods cloke cloked cloking clomb ' +
  'clone cloned clonk clops closer closes closet clot clote clotes clothe clothed cloths clots cloud clour clours clous clouts clove clover cloves clown clows cloye cloyed cloze cluck ' +
  'clucking clunch clying coachings coachy coact coacting coadministration coaler coaling coalition coalitional coaming coasts coats cobby coble coch cock cocked cocking cocks ' +
  'codependence codependent coder codes coding codiscovered codling coeducation coerect coerected coerecting coessential coffed coffees coffer coffered coffering coffle cogenerations ' +
  'cogitable cognition cognitional cohabitants coiler coiling coils coincidence coincident coined coining coition coitional coits coked cokes coking cold colder coles collage collated ' +
  'collating collation collectedly collectings collection collections collective collector colled colleger colleges collet colleted colleting collets collide collider collides collied ' +
  'colling collisional collisions collocated collocating collodion colls colluded colluding collusion collusions color colorful colourfully colours coloury colts coma comas combaters ' +
  'combes combing combs come comer comers comet comets comfortably comings comm commas committal committed committees committer committers commo commons commos commot comms communers ' +
  'commuter commuters commutes commy compacted compacters compand companied comparers comparted compeared compeered compeers compeller compellers compered compers compesced compete ' +
  'competed competes compiled compilers comping complacent complain complainant complainer complainers complains complaints complaisant complected complecting complete completer ' +
  'completers completes completest completory complexed complexer complexes complexly compliant complied compliers complin compline complines complins complotted complying compony ' +
  'comportance comported composers compossible compostable composted composters compotes compotiers comprint comps comptable compted compter compters comptrolled compulsatory ' +
  'compulsed compulsorily compute computed computerese computerise computerist computes coms comtes comus conation conational concaved conceal concealer concealers conceals conceded ' +
  'conceding conceited conceived concentrating concentrations concentrative concentrator concerned concerted concession conch conching concinnous concision conclusions conclusive ' +
  'concoctor concording concreate concreated concreted concretes concussion conder condiment conditionable conditionally conditionals conditionate conditioned conditioner conditions ' +
  'condolences condolent conducer conduct conducted conducti conduction conductional conductors conducts conductus cones coney confected confecting conference confidant confidante ' +
  'confidants confide confided confidences confidencies confidency confidently confidents confider confiders confides confiding confined confiners confluence confluent conformable ' +
  'conformation confusion confutable confuters congealed congealer conger congest coning conjected conjecting conjoiners conked conking conks connation connected connecting connector ' +
  'conniption connivence connivent conserved conserver conserves considerable considerables considerately considers consist consolable consonance consonancy consonantal consonantly ' +
  'consonants consortable constables constant constate constrainers construable consul consuls consulta consultable consultor consults consumable contact contactor contained container ' +
  'containerise contains contemners contended contentation contented contestable conticent contiguous continence continent continua continual continue continuedly continuer continuers ' +
  'continues continuo continuos continuously continuum continuums contlines contracts contrast contrat contrition contrivers controle controller controllers controls controul ' +
  'controuled contunded contusion convected convecting convector conviction convictional convinced convulsion cooch cooed cooeed cooer coofs cooing cook cooker cookey cookings cooky ' +
  'cooled coolers coolings cools coomed cooming cooms coons cooped cooper cooping coops coos cooser coosin coosins cooter coots copens coper copes coping coprincipal cops copters ' +
  'copublished copublishers corbelled cordelled corder cords cored coreign corer cores coresidential coresidents coring corked corkers corking corks corms corning corps corrected ' +
  'correcting corrects corse corsleted cose cosed coses cosets cosinesses cosing coss cost costa costal coste costed costers costes costus cotemporary cotes coth coting cotransport ' +
  'cots cotter cotting cotts couch couching couldn countable countrol countrolled counts county courages courd cours court couters couth couzin couzins cove coved coven covered covers ' +
  'covert coves covet covetable covey coving cower cowers cowing cowked cowking cowks cowling coxes coxing coyer coying cozes cozing cracket crame cramps craps crases crasis crass ' +
  'cratch crateful crave crazing creach creak creaking creaks cream creased creases creasing created cred creed creeds creek creeky creels creeps crees cremains creme creps crewellery ' +
  'crick cricked crickets crickey cricking cricks crier cries crim crimed crimen crimes crimp crims crine crined cringing cripe crise crises crisic crisps crock crocket crocs crogs ' +
  'crome cromes croming crooked crooking crooks crooling crop cross crossings croup croups crow crowder crowds crowdy crowed crowing crown crowned crowning crows cruck crudely crunk ' +
  'crural cruse cruses crushing crust cryings cuber cuddy culled culler culling culls cully cumber cumbers cummer cuniform cunning cunt cunting cunts cupelled curarised curds curing ' +
  'curiously curried curry curse curtain cushinesses custode cutch cuties cutline cuttings cuttle cuttling cwtch cybercrimes cybrarian cycled cycler cycles cyclise cyclists cyclo ' +
  'cyclones cyder cymes cysts daces daddy dafter dagged dagger dained daining dairy daisy dally damager damages dames damping damps dance danced dancer dancers dancey dander danged ' +
  'dangerously dangers dangler danker danks danted dants dapple dareful daring darks darned darning darnings darns darts dashes datelined datelines dater dating daughters dault daunts ' +
  'dauring daven dawing deader deaders deading deadline deads deaerations deamination deaminations deans dearest dearing dearly dearn dearns dears dearth deary death deave deaves ' +
  'deaving debarment decade decads decanes decares decay decease deceases deceasing deceived deceiving deceivings decessions decider decides decile decillions decime decisional ' +
  'decisioned declaimed decode decoded decodes deconcentration decondition decontrolled decreased decreases decreasingly decreasings decree decreeing decrees decretory decrewing ' +
  'decried decries decurions decursions dedal dedication deduce deduced deduces deduction deeded deeds deeing deely deems deeps defend defends deference deferent deformation defused ' +
  'degenerations degreasing degreed dehorting deicide deification delamination delaminations delays dells delly delt deltas delts delusions demain demains deman demander demands ' +
  'demanned demans demission demissions democrat democrats democraty demonocracy demote dempt denay denegations denervations dengues denounced denouncement dense densified departement ' +
  'departements departing departmental departments departs dependence dependent deployers deport deported deporting deportment deportments deports deposed deposit deposition ' +
  'depositions depositor deposits depressing deprogramme depths derangement deray deregistered deride derided dering derision derisions derive deriver derives deriving derth desand ' +
  'desanded describe describer describers descried descrier descriers descries descrive descrived descrives deserved desinential desistance desorbed despise despited despites ' +
  'destinate destroy destroyer destroyers destroys destructs detention detergency detorting devel deviously devolves dhole dhore dhows dich dictional dictionally didapper differed ' +
  'differenced differences differencied differencies differency differentia differently differing difficile difficultly difficulty diffidence diffident diffluent digger dight dights ' +
  'dikes dilled dilling dills dilutionary dilutions dimes dimnesses dimple dimply dined diner dines ding dinger dinging dingle dings dink dinker dinking dinks dinned dinners dippiness ' +
  'directer direfully dirigent dirls disagreed disagrees disanointed disappeared disappears disappoint disappointedly disappoints disbursed discase discased discission discissions ' +
  'disclosed discolored discomfit discomforted discomforts discoured discoursed discover discoverer discoverers discoveries discovers discovert discovery discured discursion ' +
  'discursions discus discuses discusser discussers discusses discussing discussional discussions discussive diseased diseases diseuse disguised disguiser disguises disgusted dished ' +
  'dismayed dismes dismissed dismission dispaced dispassion displace displaced displacer displaces displanted display displayer displayers displays displeased displed disploded ' +
  'displumed dispursed dissed disses dissevered dissing dissuasion distanced distances distending distichs distracts distraints distrait distressful distribuend distribute distributee ' +
  'distributees distributer distributers distributes distributor districted distrixes distrusts distuning disturbances disturbant disturbants disuse disused dital dither ditting dive ' +
  'dived diver divers diversity dives divide dividend divider divides divied divined diving divisions doated doating dobby docents documental documented documenter documenters dodged ' +
  'doesn doffer dogate doily doings doling dolor dolors dolour domes doming donates donations donder doner dong dongs doning dooked dooking dooks dooms door doors dopes doping dorks ' +
  'dorms dorse dorty doses doshes dosing dotation dotes doting dotter dottle doubts dought doums douse douses dout doved dover dovers doves dovie doving dowels dower dowers dowing ' +
  'downer dozing drail drails drained draining dram drams drank drant draping draps draught draughter drave drawings drawling drawn drayed draying dread dreaders dreading dreads ' +
  'dreams dreamt dreamy drear drearing drees dressed drice drices dried drier dries drily drinkings drivel drivelled drivelling drivels driven drivers drivings drops droughts droughty ' +
  'drove drover droves droving drown drubs drugs drum drunks drying duality ducatoon duddy duding duffers duing duking dules dulled duller dulling dully dulocracy dulses dumber ' +
  'dumbing dumbly dumped dumpings dumpling dumps dunces dunch dunder dunger dunk dunner dunning dunts duping dupping dural duration durned durning durry durums dushes duskinesses ' +
  'dusknesses dustinesses dutch dwarfness dwells dyeing dyings dyking each eaning eans eard eards earing earl earlies earls earn earned earning earnings ears earths earthy easefully ' +
  'eases easinesses easing easted easting eater eath eathe eatings eats eave eaved eaves ebooks eclose eclosed ecologies edification educating educational educations educative ' +
  'educator educe educed educes eduction eductions eels eery eeven eevning effected effered efference efferent effering efforts egestions egret eider eiders eighth eights eighty eject ' +
  'ejectives elastic elater elating elative eldings electivity electrician electrics elects elevens elevon elidible eligibles eligibly elimination eliminations elisions ells elopes ' +
  'elts eluder eluders eluent elutions elver elvers embalmment embankments embarkment embarkments embasement embayment embowelment embowerment embowerments emergence emergences ' +
  'emergent emergently emergents emery emication emission emong emote emove emoved emoves emparting emplaned emplonges employe employed employer employes employs empolders ' +
  'empowerments empowers empt empts emulation enations enclose encloser encloses enclouding encouragingly encouragings encrease encreased encreases encreasing encurtain ender enders ' +
  'endew ending endued enervations enfire enform enformed engine engined enginer enginers enjoyer enjoys enologies enoughs enounced enouncement enows enplaned enquirer enquires ' +
  'enregistered enrings enrough ensembles ententes entera enterer enters entertain entice entires entreatment environmental environments envoy epilogise eponymous epulation epuration ' +
  'equality equation equipments equipotent eradiated eradiates erect ericks ering erns erose eructation escapee escaper escapes escarped escorting escribe escribed escribes esquire ' +
  'esquired essays essentially essentials estate estates ester estival estopped estranger estrayed ests eten ether etherise ethers etranger evagination evaginations even evenings ' +
  'evented eventing ever evert everting evidential evidents evitable evocation evolutions evolves ewer exam examinational examinator examinators examine examinee examiner examines ' +
  'exampled exanimation exanimations excepts excerpt excessive exchanged exchanger exchanges excise excisions exclaim exclaimer exclaimers exclaims excluding excurse excused excuser ' +
  'excuses exemple exemples exercised exerciser exercises exerting exhorting exigible exorcise expansile expansive expecting expend expends expense expensing expensively experting ' +
  'expiating expiring explainer explainers explantation explanted exploders exploited exploiting explorers exploring explosive exposing exposited expositing expressive expulsive ' +
  'expurging exserting exsolutions extant extemporary extend extensile extensive extents extinguish extinguisher extinguishers extinguishes extorting exudation eying eyres fable ' +
  'fabled fabling faction factionary factions factor factors faddy fagged faiked faiks failing fails failures fained faines faining fains fainted fair faired fairy faither faithful ' +
  'faithfuls fakes faking fakirs fall faller fallings fallow fallowed falsed falser falses falsie falsing fames familles faming famishing fanded fands fanes fango fanks fanned fanner ' +
  'faqirs farced farcer farcers farcing farden fardens farding fards farer farers faring farls farmed farmery farmhouse farmings farms farring farrow fars farse farsing farter farters ' +
  'farther farting farts fasted fastening fatefully fathers fating fatling fatnesses fatted fatter faugh fauld faults faulty faut faver faves favor favorites favouring favourites ' +
  'favours favous faxed faying fealing feals fearing fears feart feater feathers feathery feating feats feckless federations feebling feebs feeding feeds feeing feel feelings feens ' +
  'feer feering feers fees feesing feezing felled felling fellow fells felly felts fended fending ferer ferest ferms fescue festinate festivals fests feticides fetter fetters fetting ' +
  'fevers fewter feyer feying fiars fices fickles fides fiend fiends fiers fiest fifed fifes fifteens fifth fight fights fiked fikes fikish file filed filer filers filet filets fille ' +
  'filler filles fillet filling fills filly filmed films filos fils financially financier financing find finds fine fineish finer finers finesses finessing finest finfish finger ' +
  'finicking finiking finis finisher finishes finishings finked finks finned finner finos fins fired firefighter firefights firehouse firelighter firelighters fireman fires firing ' +
  'firmed firmer firmers firming firms firs firsts fished fisheries fisherman fisherwomen fishes fishing fist fisty fitch fitfully fitness fitnesses fitting fiver fivers fives fixer ' +
  'fixes fjeld fjelds flack flailed flairs flanes flaunch flavour flawn flaws flayed flayer flayers flaying flays fleck fleeching flenching flesh fletching flews fleying flick ' +
  'flicking flies flights flighty fling flirs flitters flixed flobs floc flocks flocky flocs floes flogs flong flooder floor floored floors flops flors floss flotage flow flowed ' +
  'flowery fluents flyings flyping flyting foamed foamily foams focal foiled foils foined foining folder follows folly foment fomes fond fonded fonder fonds font food foods fooling ' +
  'foosball footages footballs footfall footpage footwall footy forams foray forbs forby force forcer forces forded fords foremen fores foretimes foreward forgat forgave forge forged ' +
  'forger forges forgets forgetter forgiven forgiver forgives forgo forked forkers forking forks forky form formal formation forme formee former formers formes forming forpet fort ' +
  'forte forted forth forthy forts fortunately forums forwards forwarn fosters fother fothers foud fouest foughty foully founder founds fount fours fourteens fouth foxed foxes fraised ' +
  'fraises framer framers framing fraps frass frau frauds fraudster fraus frayed freak freaking freaks frees freighters freit freits frequented friand friands fridge fried friendships ' +
  'fright frilled fringing frises frisky frist frit frites frits friture frock frond frons fronts frosh frost frother frothers froward frown frows fruict fruicts fruity frush frushing ' +
  'frust frusts frying fuddy fudge fueling fuels fugal fugly full fulled fuller fulling fulls fumous functions fund funded funder funning fural furiously furnishing furnitures furry ' +
  'fuses fusing fussinesses fustinesses futures fyles gable gades gaes gages gagged gaily gain gained gaining gains gainst gairs gaited gaiting gales galled gallet galling gallowed ' +
  'galls gally gamas gambes gambs game gamed gamer gamers gamest gamesy gamey gamily gammes gamps gams ganger ganned gant ganted gants gaper gapers gapes gappy garments garniture ' +
  'garth gases gaspiness gassed gasses gasted gatehouse gater gates gather gaths gating gauffering gault gaunch gaunts gavelled gavelling gazes gazing geans gearing gears geason geat ' +
  'geats geeing geeps geest geests gelder gelders gelling gelts gemote generating generation generational generationism generators gentle gentry genty geologies geologise gest gests ' +
  'getter getters gettings ghest giant giardias gibes gien gies gilled gilling gillion gills ging ginger gingerous gingle gings ginks ginner ginning girds girl girly girns giros girrs ' +
  'girts gites gitting give gived givens giver givers giving glace glaces glads glams glans glassed glassen glassies glassy glaze glazing glean gleaned gleave gleaves glikes glisten ' +
  'glistening glistering glisters glitter glittery gloss glosses gloves glower glowers glowing glows glunch gnows goads gobby gods goest goffer goffered goffering goings golder golds ' +
  'gong gongs good goody goofs googs gooks goolds gools goons goops goors goos gored gorget gorgonised goring gormed gorms gorse gospelled gosters gotten governmental governments ' +
  'gowder gowds gown goxes grabs graced graceful gracefully gracing gradate gradated gradates gradational graddaned graders grading grads graduals graduand graduands graduate ' +
  'graduator graduators graduses graft grain grained graining grains grainy grames grams gran grana grand grandfathered grandfatherly grandfathers grandmotherly grandmothers ' +
  'grandparent grange grans grants granulated granulates graping grasp grasps grasses grassy grat grater grating gratulated gratulates grave gravel graveled graveling gravelled ' +
  'gravelling graving gravs grayed graying grays grazings greaser greaten greatests greats gree greed greek greens greeny grees greet greeter grein gren grewing grice grices grime ' +
  'grises grising gritters groan groat groin groking groning groof grooms groper gropes groping gross grossing grouf groufs grounds groundwaters groupy grousers grout grouts grovelled ' +
  'grovelling grow growings growl growling grows growths growthy grozing grrls grund grunt guardant guardants guardian guarding gues guess guild guilt guilts gules gulled guller ' +
  'gulling gully gummer gumped gumping gumps gunless gunning gurls gurned gurry gushinesses gust gustinesses gusts gutsinesses gutting gyrant gyres gyroplane gyves habitants habits ' +
  'hable hade haded hading hads haeing haen hafter hagged hailed haily hained haining hains hair hairiness hairs hakes haling hall halling hallowed halls halse halving hames haming ' +
  'hamminess hamous hance hances hand handcraft handcrafts hander handfed handicraft handicrafter handicrafters handiness handled handwringing handwritings handy hangars hanged hanger ' +
  'hangs hanjar hanked hanks hanselled hanted hants haplologies haply happies happiest happinesses hard harden hardens hardier hardily hardiness hards hardwiring hardy hare haring ' +
  'harks harmer harmers harmfully harming harmonic harmonica harmonics harmonies harmonious harmonise harmonist harmoniums harmonize harnessing harns harp harper harpy harried harrow ' +
  'harry hart hartened harts harvestings hasses haste hasted hastening hastes hastiness hatch hatched hatching hatefully hater hating hatted hatter hauds haugh haught hault haunch ' +
  'haunts hause haused hauses hausing have havens haver haves havings haviour hawing haying haziness hazing head headaches headachey headachy header headers headily heading headlike ' +
  'headlined headliner headlines headmasterly headmasters headring heads headwaiter headwater heady heald healing healths heap heaped heaping heaps heapy hear heards heare hearings ' +
  'hears hearsing hearth hearting hearts hearty heast heat heated heath heather heathy heatings heats heave heaven heaves heaving heck heeded heeds heeling heels heft hefting height ' +
  'heir heiring heled heles helled helling hells helmed helmer helmers helms helos help helper helved hemes hemps hended hending hends henting heps herbs herd herder here herried ' +
  'herring herry hesped hesps hests hether heting hewer hider hiders highed highers hight hights hikes hild hill hilled hilling hillo hillos hilly hilts hilus hinds hinger hinging ' +
  'hings hinter hipnesses hippieness hippiness hippy hired hiring hished hishes hissed hisself hissing hitch hither hitter hitting hived hiver hivers hives hiving hoard hoarded ' +
  'hoarder hoaring hoars hocuses hodograph hodographs hoers hoes hoing hoise hoises hokes hokey holder hole holes holey holidays hollow holograph holographs holyday homas home homed ' +
  'homer homers homeworks homey homeys homies homing hommes homograph homographs homos homs honds hone honed honer hones honestly honeys hongs honkey honky honor honors honours hoods ' +
  'hooey hooked hooking hooks hoors hooter hopes hoppy hops hormes horning hors horse horses hose hosel hoses hosey hosing hospitale hospitalise hospitalises hospitalist hospitalists ' +
  'hospitalize hospitalized hospitalizes hospitals hosses hosted hostels hosts hotel hotnesses hotted hotters houfs hough hound hounded hour houri houris housed housel housels houser ' +
  'housers housey hout houts hoved hoven hover hovers hoves hoving howes hows hoxes hubbly hubby huffers hules hulled huller hulling hulls hully huma humane humans humas humble hummer ' +
  'humours humped humpiness humping humps hunch hunts hurly hurra hurraed hurray hurrier hurries huskinesses hutting hying hypes idea ideal ideals idees identifier identifiers ' +
  'identifies identify identities ides illegals illegibly illision ills illuding imaginer imagines imaging imbalance imid imitative immanent immediate immission imparlance impartment ' +
  'impassable impassible impassibly impelled impermanent implantation impleted implorers imply imponing importable importances importancies importancy importantly importing importune ' +
  'importunity imposable impossibles impossibly imposting impotence impotent impressible improv improved improver improvers improvs imputers inattention inattentively inaugurate ' +
  'inaugurates inaugurator incased incases incasing inceding incensed incenses incensing incertain inchased inchases inchasing incidents incisions incitable incitative incle incles ' +
  'inclining inclosed inclosing inclusion incomer incomes incompletely inconclusion inconsiderably inconsonant increasedly increaser increasers increasingly increasings increate ' +
  'incremated incremates incremating incrossed incrosses incrossing incusing indecisions independences independencies independency independently independents indewed indexed ' +
  'indifference indifferent indolence indoor indow inductor indued inequitable inessential inevitables inevitably inexcitable inexpensive infector inference inferrer infirm infirmed ' +
  'inflector inforced informatics informational informations informative informer informs infuriation ingenerations ingines ingle ingresses ings inhabitance inhabitances inhabitancy ' +
  'inhabitant inheritable inimitable inisling initialise initialize initiate initiating initiation initiatively initiatives injector injure injurer injures inks inlands inner ' +
  'innocents inopportunity inorganisation inorganised inquire inquired inscribed inscribes insider insides insister inspect inspected inspection inspectoral inspectors inspects ' +
  'instable instanced instances instancy instatement instigated instigation instigative insured intelligencer intelligencers intelligences intelligently intention inter interacted ' +
  'interacting intercepted intercepting interess interesse interessed interesses interessing interestedly interestingly interests intergrew interjected interjecting intermeshed ' +
  'intermeshing interne interned internee internes internets interred intersected intersecting interserted interserting intertie interties intervein interviewed interviewee ' +
  'interviewer interviews intil intire intreated intreating intreatment introduce introducer introducers introduces intruding intrusted intrusting intuitable inured inventable ' +
  'investable investigate investigates investigating investigational investigations investigative investigator inviable iolite ired irefully iring irises irising irregularly ' +
  'irregulars irrelevance irrelevancy irrelevantly irresponsibility irresponsible ishes isit island isolations issued issuer issuers itch ither jagged jailable jailed jakes james ' +
  'jamun japer japers jarks jasses jaunts jeans jeats jeeing jeeling jeels jeeps jelling jells jested jests jetting jeweler jewelers jewelled jeweller jewellers jewelry jigger jillion ' +
  'jills jimply jingle jinks jirds jived jiver jivers jives jiving jobbery jodels joiner joinings joint jointed jointing joints jongs jooked jooking jooks jotter journeys jours judged ' +
  'judger judges jumbly jumper jumping jumps junction jural justnesses jutting kains kalong kames kanted kants karks karns karts kations kaugh keefs keeks keeling keels keens keep ' +
  'keets keight keleps kells kelped kelps kelts kemple kemps kempt kench keps kerbs kerve kests kevel khichuri kickshaw kidling kids kiers kight kights kikes killer killings kills ' +
  'kilned kilning kilolitres kilometer kilometers kilometre kilometric kilted kilting kinas kind kinda kindle kindy kinema kines kinging kingle kingly kings kinks kinos kins kipes ' +
  'kishes kissed kissing kitchens kitling kittening kitting kittle klick klong knacking knifed knifer knifes knight knive knobs knockings knops knots know knowe knowes knowings knowns ' +
  'koans kooked kooking kooks koses kows kreeps krises krising krunk kynds kypes lace laced lacer laces lack lactation lader laer lager lagged laigh lairs laker lakes laking lalled ' +
  'lalling lalls lamely lamer lames lamest lamination laminations lamps lances lanch landed lands lane lanely lanes langar langer langest langrage langrages language languaged langues ' +
  'lanigerous lanks lanner lant lants larder lards lare laree largen larger larges largess largo larks larn larned larning larns laser lases lass lasses lasted laster latch latched ' +
  'latching late lated laten latening latent latests latex lathe lather laths latter lauch lauder laughs laughter laughy launce lave laved laver laves laving lawer lawest laxer laxest ' +
  'layed layer layers laying lays laze leach leached leacher leachers leaches leaching leachings leaded leaden leaders leadier leading leads leady leafing leaker leaking lealer leally ' +
  'leaming lean leaned leaner leaning leans leaper leaping lear leare leares learing learnings learnt lears leary lease leased leaser leases leashing leasing leather leats leaved ' +
  'leaven leavens leaver leavers leavings leavy leaze leazes leching lectionary lectured lecturer lectures lecturn ledged leeching leeing leep leeping leeps lefter legible leistered ' +
  'leistering lemel lender lending lendings lenes lenger lengest leniences lense lenses lept leses lesions less lessening lessens lesson lessors lested lests letching letted lettern ' +
  'letterns letting lettre lettres leugh leve levee levels lever leves lewder lianes libertarian librarians libraries libration lichening licht lichts licit lick licking licks lied ' +
  'liens liers lies lieves lifes liger ligers ligger lightening lignes like liked liken likening likens liker likers likest liking lilled lilling lills limb limed limes liming ' +
  'limiteds limiter limites limits limply linch lind linds line lined linen linens liner liners liney ling linger lingle lings lining linish linished linishing linishings link linky ' +
  'linns linos lins linter lints lionesses lippening lippiness liquation lirks lisks listed listee listel listenings listens lister listers listing lited litenesses liter lites lither ' +
  'liting litten litter littering litters littery littler littles littlie live livedo lively liven livening livens liver livers livest livid livings livres loach loader loadmaster ' +
  'loads loafs loams loan loave loaves loaving lobby lobes loca locale localite locals lock locked locking locks locutions lodes lodge lodger lodges loess logans loges logged logger ' +
  'lohans loins lokes loment lomes loming lone lonely loner loners long longe longed longers longes longs looed loofs looing look looker loomed looming looms looning loons looped ' +
  'looping loops loos loosed looses loosing looted looting loots looves lopers lopes loral lorans lordly lords lores lorry lose losed losel losels losen loser losers losing loss ' +
  'losses lotes loth lother lotter lotters louden loudspeaker lough lound lounded lounder lounger louns lours louse louser louses lousinesses louver love loved lover loverly lovers ' +
  'lovey loveys loving lowans lower lowery lowes lowly lown lowns lows lowses loxes loxygen loyal luach luggages lulled luller lulling lumber lumbers lumped lumping lumps lunes lunger ' +
  'luninesses lunks lunts lurch luring lurry lushnesses lustering lustinesses luter lyings lynch lynes lyres lyses lysing lyting maaing mabes maces mach machs macing macks madame ' +
  'madams madly maes mages magged maiks mailable mailed mained mainer maining mains mairs majors make maker makers makings makis makos maks malam males mall malled mallet malling ' +
  'malls malts manage managed managers manages manes mang manga mange manger manges mangles mangos mangroves mangs mangy manned manners mano manor mans manto mantoes maras marcelled ' +
  'march marcs mardied mares marge margs marigraph mark marka markas marked marker markets marking marlier marliest marls marly marms maror marred marrieds marrier marries marrow ' +
  'marry mars marts marvelled marvelling mases masing masked masking masks massage massages massed masses massing masted master matched matching mater mates math mathematic ' +
  'mathematical mathematicise mathematicism mathematise mathematises mathematize mathematizes matier mating mats matte matted matters mattery mattes matts maven mavie mawing mawks ' +
  'maxes maxing maying mayor mazes mazing meads meal meals mean meane meanes meant meany mearing meaths meats medals mediacies medial mediately medicals medicants medicares medicates ' +
  'medication medicide medicides medicinal medicinals medicined mediciner mediciners meeds meering meetings meets meins melas melder melders melds mell melling mellow mells mels melt ' +
  'melting melty mended mending mendings mense menses menticides mergence merks mesal mesic mesquites message messaged messed messenger messengers messing messuages metal metho ' +
  'methods methos meths metical meting metre metrification metros mets meved meves micht mickery mickles midday middleman middy midnights midways mifty mights mighty mikes miking ' +
  'miles millage millages milled milling million mills milometers milts mimes mince minds mined mines minger minging mingle mings minish minished minishing ministers ministration ' +
  'minks minster minter minuet minuets minuses minuted minuter minutest mired miring mirks misease mises misfed misformation misled mismake misplaced misplayed missee missel missend ' +
  'misses misset mission mistaken mistaker mistakes misted mistending mister mistering misters misting mistuning misused misuser misuses misusing misust mitch mither mixed moaning ' +
  'moans mobble mobbles mobby mobes mobey mobie mobies moble mobles mocker mockers modal model modems moders modes modged moes mohels moils moistening moither moke mokes molder moles ' +
  'molts momenta momento moments momes momma monals moner moneth moneths moneys mong monger mongo mongoes mongs monie monishing monition monkery monkey monocycle monostable monsoons ' +
  'monte montes monty monuments mony moods mooed mooks mooling mooner mooning mooved mooves moped mopes mopey morals morels mores morling mornings morrow morse mosed moses mosey ' +
  'mosher mosing mosquitoey mosquitos mossed mossing mosts moted motels motes motey moth mothed mothers mothery mothier moths motier motile motiles motorbicycle motorbiked motorbuses ' +
  'motorcycled motorcycles motorise motorises motorize motorizes motser mottle moues mought mould mound mounded mount mourning mouse mouses mousinesses mouth mouther mouths move mover ' +
  'movers movies mowed mower mowers moxie mozed mozes mucic muddlement muddly mudge mules mulled muller mulling mulses mumbly mummer mumped mumping mumps munch mungo mungoes ' +
  'municipalise municipalism municipalist municipalists municipalize municipally munts mural muring murks murry museful muses mushinesses musick musics musing musit muskinesses mussed ' +
  'mussinesses mussing mustinesses mustn mutch mutter myologies myths nabes nacred nagged nailed name named namer namers nams namus nances napes nappiness nappy nards nares narks ' +
  'narrows nasions natch nates nation nationals natrons natter natura naturae naturals naught naunts naves nazes nearing nearlier nearliest nears neaten neatest neatly neats ' +
  'necessaire necessarily necessity neckless nectars nectary neds need needer needled needn needy neelds neems neeps neesed neezed neighbor neighboring neighbors neighboured ' +
  'neighbourly nempt neologies neologise neper nerds nerve nerver nervously nested nests netes nether netter netters netting neve nevel neves newer newsmaker newsmakers newspapered ' +
  'newspaperism nice nicht nickles nieces nieve nife niffering nifty niger nigers nigger nigh nighed nigher nighly nighs nights nighty nilled nilling nills nines nippiness nirls ' +
  'nishes nites nither nithing nitration nixed nobble nobby nobler nobles nobly nocking nodes noes noils noint noints noised noises noisy nole noles nolitions nomen nomes nomocracy ' +
  'nonbody nondependent nondoctor nones nongs nonstaple nooks noologies nooner noons noose norks norma normals norman normas normed norms north northing norward nose noses noshing ' +
  'nosinesses nosing notching note notebooks noted noter noters nother nothings noticer notices noting notional notions notoriously nought nould noule nouls noun nouny noups nous ' +
  'nouses novice nowise nown nows noxes noyes nuddy nudely nuder nudge nulled nulling numbed numbly nuncle nuncles nuns nurs nursed nurser nurses nursle nutting nying oaken oases ' +
  'oaten oater oaths oaves objectives objet objets observe observer observes obsignate obstinacy obstinately obtainers obtect obtention occasions occident occidents occluding ' +
  'occlusion ocher ochers odals odder odonate odourful offed offeree offerer offering offers offices officialese officialism officially officialty officiant officiants officiary ' +
  'officiate officiates officinal officinals officious offie ofter ogives ohone oils oinks oint ointments oints olde olden olives oller ologies ombrella omen omened omening omens ' +
  'omers omission oncome ondine ondings oner oners onliner onside onymous oolite oologies ooms ooses opaqued opaquer opaques open opener openings opes opined opining opportunely ' +
  'opportunism opportunist opportunists opposites optologies orally orang oranger oranges orangey orangs orangy orant orderer orders ords oreads organisational organisations organise ' +
  'organiser organises organism organisms organist organists organization organizations organize organized organizer organizers organizes orgues originals ormer ornament ornamental ' +
  'ornamentals ornamented ornamenter ornamenters ornamentist orologies orphans orpiments oses ostiate ostinati ostinato otherwhile otologies otter otters oucht ouens oughts ould ' +
  'oulder ours ourself outher outlie outlined outliner outlines outlive outnesses outride outrolled outserves outsider outsides outsize ovarious ovels ovened ovening ovens over ' +
  'overbank overburned overcured overt overtired overture overtured overtures overturn overturner overturners overturns overurged overwise ovoid ower owler owned owners oxers oxes ' +
  'oxygens oyers pace paced pacer pacers paces paction pactions pacts paganisation paganised paganisers pager pagers pages paiks pails pained paining pains paint painter paints pair ' +
  'paire paires pais palace palaced palaces palays paler palled pallet palling palls pally pamper pampers pances panchayats pancreases pandals pandation panderous pands pandy pane ' +
  'panelled panes panned pannelled panner pant pantagraph panted panting pantograph pantographs pants panty papable pape papery papes pappy paragram paragrams paragraphed paragrapher ' +
  'paragraphia paragraphic paragraphs paras parcelled pards pardy parent parer parers pares parge paris parises parity parks parky parly parol parols paronymous parpents parps parried ' +
  'parrs parry pars parse parsed parses parson parsons part parti participant participantly participate participates participator particle partis partly pases pashed pashes passade ' +
  'passaged passager passages passe passee passel passels passer passers passible passus paste pasted pasters pastes pasts pasty patch patched patching paten patent patents pater ' +
  'paters paths patnesses patron patrons pats patted patter pattle patty paty paunch pauper paupers pause paused pauses pausing paved paven paver pavers paves paving pavings pawer ' +
  'pawers payed payer payers paying pays paysage peace peaced peacefuller peaces peach peached peacher peachers peaches peaching peak peaking peaks peans pearlier pearliest pearly ' +
  'pears peart pease peased peason peats peavy pedal peece peed peeing peeling peels peeps pelite pells pelmet pelmets pelta pelts pended pending pends pened penetrations pening ' +
  'penitences pens pensive pentenes peones peopled peopler peoples peppiness perceiving pereon pereons perfecta perfecti perfecto perfects perfet perilously permanence permanency ' +
  'permanently permanents perron perrons perse persona personas pertain pertinent perts perve perverted perviously pesters pesticidal pesticide pests petrification petrol petrols pets ' +
  'petter petters petting phare phase phases phene phenes phese philanthropes philanthropic philanthropies philanthropists philatelic philatelies philatelists phon phoner phoners ' +
  'phoney phoneys phonied phonies phono phonograph phonographs phonography phonos phons phony phot photocopier photocopiers photocopies photog photoglyph photoglyphs photogram ' +
  'photograms photographed photographer photographers photographic photographies photographist photography photogs photon photons phototroph phototrophs phots phrased phraser phrasers ' +
  'phrasy phytography pianic pice picket pickle pickled pickler picklers pickpockets picnics picometres picric pictograph pictographs pictured pictures pieced piecen piecer pieces ' +
  'pierce piers pies piets pight pights pikes piles pillage pillager pillagers pillages pilled pilling pillions pills pimple pimply pimps pined pines pinger pinging pingle pings ' +
  'pinion pinions pinks pinner pint pints pioned pionic pipas pipe piped piper pipers pipet pipets pipis pips pirls pirs pises pished pishes pisky pissed pisses pissing pitch pities ' +
  'pitting pixes pizes plaas placation placeman placentation placer placers placet placets placid placing plack placks plage plages plaice plaices plained plaint plaints plait plaited ' +
  'plaiting plaits plan planation planations planed planer planers planet planets planform planing plank planked planking planks planned planning plans planta plantain plantas ' +
  'plantations planter plantings plantling plaps plasmic plast plastics plastid plat plate plated plater platers plates platforms plating plats platted platting platys play playa ' +
  'playas playgrounds playgroup playgroups pleaching pleaded pleader pleaed pleas pleaser pleases pleated pleuching pliant plight plights plinks plodged plong plooks plower plowers ' +
  'plows ployed ploying ploys plumps pluses plyer plyers plying poach poaching poddy podite pods poem poeps poet poind poinds pointe pointed pointes pointy poise poising poke poker ' +
  'poking polder poler policed policemen policer polices policewoman poling polished polishers politer polity pollan polled pollee pollens pollent poller pollex pollicy polling ' +
  'pollmen pollusion pollusions pollute polluter pollutes polluting pollutions pollutive polonies polonise polted polts pomatoes pomes pommelled pomps poms pond ponder pone pones ' +
  'poney pongs ponks pons pont pontooned ponts poods poof pooing pooking pooks pooler pooling pooper pooted pooters poots popes popsters pored porer poring porked porkers porking ' +
  'porks porrect porrected porrection portance ported porters porting portioned ports porty posed poser posers poses poshed poshing posings posited positioned positions positon ' +
  'positron possed possers posses possibler possibles possibly possing postcoded poster postern posterns posthumously posting postpone postponer postponers postpones postpose ' +
  'postposed postposes posts poted potes pother pothers poting pots potted potter potters pottery pottle potts pouder pound pounded pounds pours pouted pouters pouts powders powdery ' +
  'powers pownds powre powter powters poxes poxing poynt poynts poysing practic practiced practicer practices practick practics practised practiser practises practive praeses praise ' +
  'praiser praisers prase prases prated prats praty praxises prayer prayers praying prays preach preached preaching preacing prearming prease preased preasing preassure prebaking ' +
  'precent precented preces precisions precreasing precuring predating preen preened prees prefacing prefading prefect prefers prefiring preheated prehended prehiring prelected ' +
  'prelection premise premised premonition premonitions premove prems prented prents prepacking prepared preparer prepares prepasting prepave prepaving prepaying prepensed preplacing ' +
  'preponing preportion preportions preposing prepositional prepositive prepositives prepositor prepositors prepping preprint presaging prescribed prescribes presented presentee ' +
  'presenter presents preserved preset president presidential presidents presolved presorting pressful pressor pressured pressures prestore pretaping pretended pretested pretexted ' +
  'prevene prevened prevenes prevent preventer preventers prevents prewarming prewarning prewiring preyed preyer priced pricer pricers pricey prick pricket prickles pricks pricy pride ' +
  'prides pried pries primacy prime primes prince princes principally principals principate principe principi principia principial principle prink prinking prinks print printed prints ' +
  'prise prised prises prising prize prizes proaction probable prober processer processor processors prod production proems prof profess professed professes profession professors ' +
  'prograde program programed programer programmed programmer programmers programmes programs projected projection projections projects projet proke proker proler prologise promine ' +
  'promisee promiser promises promissor prompters promptest promptnesses prone proner prones prong pronouns proo proofs propaging propaling propel propers proposition propositions ' +
  'props prose prosect prosected prosecuted prosecution proser prosing prospected prospection prosper protecter protecters protecting protections protective protector protects ' +
  'protended protension protest protested protester protestor proto protracted protraction proul provably provection provections prover provider provides provine provined prower ' +
  'prying psilanthropism psilanthropist psilanthropists publish publisher publishes pucca puckles puddy pudge puffers puled puler pules pulier puling pullers pullet pulley pulped ' +
  'pulper pulping pulps pulse pulsed pulser pulsers pulsing pulver pumas pump pumped pumping punch puninesses punisher punishers punishes punishing punning punts pups pure puree pures ' +
  'purge purification puring purled purler purling purpose purposed purs pursed purser purses pursew pursinesses pursue pursy purty puses pushinesses pusled pusles pusling pusses ' +
  'putting puture pycnic pyets pyres quack qualify quarrians queme quest quested questing questings questioned questionee questionees questioner questioners questionist questors ' +
  'quests queued queuer queues quich quicks quicky quiets quilt quint quirk quirt quist quit quite rabidly raced rach raddlemen radiated radiates radiational radii radios radix rads ' +
  'rafter rages ragged raias raided raider raiders raiding raids raiked raiking raiks railed railing railly rails railways rain raindate raindates raine raines rainmaker rainwaters ' +
  'rais raise raiser raises raising raited raiting raits rakes raking rales rallye ramilies ramins ramous ramps rances randed rands range ranger ranging ranis ranks rant ranted rants ' +
  'raper rapers rapes raps raree rarefy rareness rarks rased rases rasher rasing raspiness rasses ratch ratched ratching rater rathe raths rating ratio rational rations ratted ratten ' +
  'ratter rattle raught raunch rauns rave raved ravel raveled raveling ravelled raveller ravelling ravellings raven raver ravers raves ravined raving ravings ravining ravins rawing ' +
  'rawins rawly rawns rayed raying razing reacher reachers reaches react reacted reacting read readd readding readdressed readds reader readings readmission readying reak reaking ' +
  'reaks reals realty ream reamers reaming reams reamy reans reapers reaping reaps rearers rearing rearly rearrangement rears reasons reassembles reave reavers reaves reaving ' +
  'rebeginning rebooting reboring receding receipting receive receiver receives receivings recensing recessing rechallenge recision recisions reciting reclaimed reclining recoating ' +
  'recoiling recoining recollected recollecting recolored reconcentration recondition recontinued reconvened reconverted reconveyed recording recorking recoured recover recoveree ' +
  'recoverees recoverer recoverers recoveries recoveror recovers recovery recowered recreating recuiling recurving recused redders redding reddlemen redds reddy redeposited ' +
  'redescribed redescribes reding rediscovered rediscussed redisplayed redistributed redistricts redly redressed redriving reds reducer reducers reduction reech reeched reeching ' +
  'reeded reeders reeding reeds reeducation reedy reeks reeling reels reen reequipment rees reested reeving reexamination reexaminations reexplained reexporting refer refiltered ' +
  'refinishing refired refly refooting reforging reformation reforming refuged refuse refuser refuses refuted regain regainer regains regally regard regars regenerations regiments ' +
  'register registerer registerers registers regiving reglet regorging regreet regrets regrew regula regulable regulae regularity regulars rehired rehospitalised rehouse reidentified ' +
  'reification reimporting reincreased reincreases reincreasing reined reining reins reinterview reintroduced reinvestigated reinvestigation reises reiver reivers reiving relatives ' +
  'relay release releasee releaser releases relented relevant relie relied reliefs relier relies relieve relieves relieving relivered reliving rely remail remails remained reman ' +
  'remand remanded remanent remans remastered remate rembles remeiding remembers remission remoter remotes removed remover removes rended renders rending rendition rends renegations ' +
  'renested renitences renning renounced renouncement renter reorganisation reorganised reorganisers repaid repairer repairing repairs reparking repasting repaving repay repaying ' +
  'repeating repented repenting reperking rephotograph rephotographs repinning repla replantation replating replay repled repleting replier replies replotting repointing repolling ' +
  'reponing reporter reportingly reportings reposing reposited repositing reposition repositions repost reposted reposting reposts repot repots repotted repotting repottings repouring ' +
  'repowered representations representative representatively repriving reprobing reprogramme reproving republished republishers repuring reputing requered requester requesters ' +
  'requestor requited requitted requoted reregistered rerented rerouting resamples rescore rescuer rescues resect reseizing resemble resembled resembler resemblers resent resented ' +
  'resentences resents reserve reserver reserves reserving reses resettles resh resiants reside residence residences residency resident residenter residenters residentially ' +
  'residentiary residers resides resistance resistents reskue reskued resoled resolutions resolve resolver resolves resorbing resort resorted resorting resorts respected respects ' +
  'respelt respite responsibly responsive respotting restables restatement rested restoke restored restorer restores restricts rests resubmitted retain retained retains retally retard ' +
  'retards retch retched retching retention retentively retested retied retiled retimed retire retiree retirer retires retore retorn retort retorted retorting retorts retried retro ' +
  'retting retuned returf returfed returfs returnee returner reused revel revelled revelling revenged revenued revered revers reverted reverting revery revested revetted revisions ' +
  'reviving revolting revolve revolved revolver revolvers revote revoting rewards rewarm reweaving rewidens rewinning rewired reword rewording reworking rewove rhone rhones riads ' +
  'ribes rice ricer ricers rices richt ricing ricket rickles ricks ricksha rickshas rickshaws ridder ridders ride rides ridge ridger ridgers ridging riding riever rievers rifer rifty ' +
  'rigger rigging righto rights righty rikshaw riles riling rilled rilling rills rime rimer rimers rimes riming rimple rinding rinds rines ring ringer ringings rings rink rinking ' +
  'rinks rinning rins rinses rinsing ripen riper ripers ripes riping riposting rise riser risers risings risk risking risks risping risps risus rite rites ritting rive rived rivel ' +
  'rivelled rivelling rivels riven riverbanks riverman rivery rives rivet rivets riving roach roached roaching road roading roadsides roams roans roars robber robbers robes roble ' +
  'rockery rockless rodes rods roes roils roined roining roins roistered roke rokes roles roman romanisation romanised roms rones rong ronning ront roods roof roofs rooked rooking ' +
  'rooks room roomy roons roops roos rootage roots rope roped roper ropers ropey roqueted roral rores rorting rorty rose roses rosinesses rosing rosted rosters rosts rote rotes rother ' +
  'rothers rotograph rotographs rottan rotte rotted rottens rotter rottes rotund rouble roues rought roules roums rounded rounds roup roups rouse rousers rouses routh roved rover ' +
  'rovers roves rowels rower rowers rowing rownd rowth rubbery rubbished rubes rubles ruck ruddlemen ruddy ruder rudery rudes rues rugal ruiner ruining ruins rule ruled ruler rulers ' +
  'rumal rumbly rumes rummer rumors rumour rumped rumping rumps rums runch rund rundle runed runes runless runnings runts rurals ruses rushinesses rushing rust rustinesses ruth ' +
  'ruthful rutting sabed sabes sable sabling sabred sacked sade sades sadly safed safes safing safter sagely sages sagged saick saicks sailable sailed sailing sailings sained saining ' +
  'sains sainted saired sairs sake sakes sales sall sallet sallowed sally salse salue salve salved salves salving salvings samely sames sample sampling samplings samps sand sanded ' +
  'sanding sands saned sanely sanes sangar sanger sango sangs saning sants sappily sappiness sapping sapple sappling sappy sards sared sarees sarge saring sarks sarment sarong sassed ' +
  'sasses satays sate sated sates satiation sating saturation saugh sault saunts save saver savers savey saveys savin savine savines savins savour savs sawed sawing sawings saxes ' +
  'sayed sayings says sazes scall scalled scalls scamps scand scannings scanting scape scaped scapement scarcer scare scared scaring scarp scarre scarry scart scarted scarts scatch ' +
  'scats scenary scending scends schoole schooles schorl schorls schout scienced sciences scissor scone scoped scopes scops score scorer scores scorned scorsed scoured scout scowed ' +
  'scows scree screeded scribed scribes scried scrying scuffers scummer scutation sealch seals seams seans searce seare searest searing sears seas seasons seat seating secluding ' +
  'secreta secretage secretaire secrete secreter secretly secretor secretors secretory secrets sectary sectator sectators sects secularly seduce seduced seduces seduction seed seeded ' +
  'seeding seeds seeings seeking seeks seeling seels seem seeming seen seep seeping seeps seepy seers sees seewing segar sekts select self selfdom sell selling sells sembles semen ' +
  'semes semicolons semicolony semillon semple semplest sended sendings sends senhor seniors senor sense senses sensing sensor sentenced sentencer sentencers sentience sentiences ' +
  'sentiencies senting sents sept septs sequences sequester sere serge sering serous serre serry served server serves serviced servicer servicers servile serviles servo sessions ' +
  'sesterces setnesses sets setter setters setting setts sevens sever severals severy sewen sewer sewing sexercise sexing sexts seyen shad shaded shader shades shading shads shady ' +
  'shafted shake shaking shako shakt shale shaling shalli shalm shalt shaly shame shaming shand shands shanked shanks shape shaping shaps shard sharding shared sharer shares sharings ' +
  'shark sharking sharn sharpened sharping sharps sharpy shart sharted sharting sharts shaul shave shaved shaven shaves shaving shavings shawed shawing shawl shawn shaws shay shays ' +
  'sheaf shearing sheel sheels sheen sheens sheepo sheepy sheer sheers sheeter sheeters sheety shelfs shelfy shell sheller shellers shells sheltery shelver shelvers shending shends ' +
  'shent shere shes shet shets shewed shewn shews shies shift shifter shifts shill shills shimming shingle ships shir shire shires shiring shirk shirks shirr shirrs shirs shirted ' +
  'shirty shist shists shit shite shited shits shitted shitting shlep shmoes shoat shoe shoed shoer shoers shogs shone shooed shool shools shoon shoos shoot shop shope shopped shore ' +
  'shored shores shoring shorl shorn shortages shorted shorten shortener shorteners shorts shorty shot shotes shots shott shough shouldn shouse shouses shouts shouty shoved shoves ' +
  'show showd showded showds shower showy shrow shrowed shrows shtick shticks shut shying sice sick sickles sicks sider siders sieger sieging sield sient sifted sifter sifters sifting ' +
  'sigher sight sighted sights sigmation signal signed signer signing signs sikes silen silene sileni silens silents siles sill sills siltation silting silty simile simmer simpled ' +
  'simpler simples simplex simplist simulation sincerer sinding sinds sine sined sines sing singe singed singeing singers singes singings singled singles singlet singling singly sinhs ' +
  'sining sinister sinker sinking sinks sinner sinning sins sinter sinters sinuation sinuations sinus sipes sipple sired siree siring sises sisted sistering sisting site sithed ' +
  'sithing siting sitter sitters sittine sittings situating situational situations siver sivers sixte sixth skart skarts skate skates skats skeed skeeing skeet skeets skelf skell ' +
  'skells skelter skelters skill skilled skilling skimming skirt skirts skitch skitched skite sklent skort skummer skying slack slade slake slane slanes slanguage slanguages slant ' +
  'slanted slanting slants slart slarted slarts slate slater slates slats slaved slaves slaving slayed slayer slayers slaying slays sleave sleaves sleaving slee sleech sleek sleeking ' +
  'sleeky sleepings sleepry sleeps sleer sleet sleeting sleets sleety sleeving sleezy slick slicking slicks slight slights slimming slinger slinging slings slinks slipes slipt ' +
  'slitters slitting slived slives sliving sloans sloes slope sloped sloper slopers slopped slops slorm sloth slove slowed slower slows slummer slypes smalls smalm smalt smart smarted ' +
  'smartened smarts smatch smatter smeech smeke smekes smeking smelly smelt smelter smelters smelts smight smite smitted smitting smocking smoked smoker smokers smokey smokie smokies ' +
  'smokings smoko smokos smoky smore smored smores smoring smote smother smout smuggest snaked snakes snakey snaky snappiness snare snaring sneak sneaker sneaking sneaks sneed sneeing ' +
  'snell snells snick snicks snifted snigs snirt snirts snitch snitched snogs snoke snokes snoking snore snored snort snout snowed snowing snows snuffers snuggest soare soaring soave ' +
  'soaves soddenly soften softened sogs soils soke sokes solation solations solde solder solders soldier soldiery sole soled solions solitons solive soloed solutional solutioned ' +
  'solutionist solvations solver solves soman sometime sonce sonder sone sones song sons sooked sooking sooks soole sooling sooms sooners soops sopite sopped soppiness sops sords sore ' +
  'sored soree sorest sorner sorning sororised sorptions sorra sorrowed sorrows sort sotting sought souldiers sounded sounds sours souse souses sout south sowder sowed sower sowers ' +
  'sown sownd sows spaced spacer spaces spacey spacy spade spae spaed spake spale spall spalls spancelled spane spanning spare spareness sparing spart sparts spate spates spats spayed ' +
  'spaying spays speakers speakings speal speals spean speaning speans spear spearer spearing spears speat speats speciously speck specking specks spectates spectator speculators sped ' +
  'speedo speeds speedy speel speer spek speks speld spelds spelk spelks spell spells spelter spelters spend spending spendy spetch spewed spice spick spicks spide spie spied spike ' +
  'spile spill spilt spine spire spirt spirts spit spited spites spits spitting spitz splayed splaying splays splent spode spoil spoils spoked spoken spokes spoking sponsible spore ' +
  'spored sport sportance sporting spout sprad sprayer sprayey spreads spred spredd spree spreed sprite sprong spued spuriously spying stable stabs stack stacks stacte stactes stade ' +
  'stades stage staged stages staging stags staid stake staked stakes staking stale staled stales staling stalking stalks stall stamp standings stands stane staned stanes stang ' +
  'stanging staning stank stanking stapes stapling staplings stapped staps star starch stare stared stares starets staring stark starked starks starn starned starns starr starred ' +
  'starrs stars starter startled startlement startsy starved stases stat stated statelet statemented statements stater staters statesmen statin stating stations stats statue statues ' +
  'status stave staved staves staving stawed stawing staws stay stayer stayned stayning stead steads steak steaks steamy steddy steed steedy steems steep steeping steepy stele stell ' +
  'stelling stells stemple stems stend stending stends stepped stept stere sterve steven stich stichs sticky stilb stile stills stilly stilt stimes stinger stinging stings stink ' +
  'stinks stire stired stiring stirk stirks stitch stitched stoae stock stocks stogies stogy stoke stoked stokes stoking stoled stoles stollen stoln stolon stomped stomps stond stoned ' +
  'stonen stoner stones stoney stong stonies stonk stonn stonne stony stooped stope stoped stopes stopper stoppled stops storer stores storey storge storges storied stork stormed ' +
  'storms stormy stound stoure stoury stout stoutened stove stoved stovies stowed stown stowre stows straicht straights strain straining strains stramps strand strander stranding ' +
  'strang strange strangers stranges strangler straps straught strayed straying strays streetful streight stressfully strich strick stricks strift string stringer stript strond ' +
  'stropped stroy stroyed struck strung stuck stucks stud studded studdies studding stude studenty studier studiers studios studly studs stuffers stull stulls stumps stupent sturdied ' +
  'sturdies sturdy sture sturt sturted sturts styed stying style styre styred styres styte stytes suberised subfeuing subjected subjects submits submittal submitter submitters subsect ' +
  'subsisted subtitled succeeder succeeders succes successfully succuss suckering suddenty suffer sufferingly sufferings sufficing suffixing suffusing sugan sugars sugary sughed suing ' +
  'suings suitably suite sulfuring sully summar summed summering summers summery summit summited sumps sunder sundering sungar sunless sunning supering superintended superintendence ' +
  'superintendency superintendents superintending suppering supple supports sural surfers suring surmised surpassed surpliced surplused surprinted surprisal surprise surprisedly ' +
  'surpriser surprisers surprises surprize surprized surprizes suses suspectedly suspecter suspecters suspended suspicion suspicions suspiciously suspirious suturation suture svelter ' +
  'swages swagged swallet swamps swanning sward sware swart swartness swatch swats swayed swaying sways swearing swears sweat sweats swee sweed sweeing sweel sweels sweep sweeping ' +
  'sweeps sweepy sweer sweers sweert swees sweety swell swells swelt swelter swelters swelts swept swerve sweven swifted swiftnesses swill swimmings swinger swinging swingle swings ' +
  'swished switchel switcher switches switchy swith swooner swopped swops swords swore swound syeing synding synonymous syntenies sypes systems tabes tabla tabled tables tablet taces ' +
  'tach taches tacket tacking tacks taction tactions taeing taes tagged tailed tailer tailwater tain tains tainted tajes takas take taker takers takin takings takins takis taks talaks ' +
  'talas talcing talcking talcs tale taler tales talk talked talker talkings talky tallent tallet tallets tallier tallowed talls tally taluks talus tames taming tamps tanager tanagers ' +
  'tango tanked tanking tanks tanned tanner tapen taper tapers tapes taping taps tared tares targe taring tarns tarpauling tarpaulings tarpaulins tarps tarried tarrow tarry tart ' +
  'tarted tarts tarty tashes tasked tasking tasks tasses taste tasted taster tasters tate tater tates taths tatler tatted tatter tattle taunts tawing taxes taxing tays teachings teads ' +
  'teals tearing tears tease teaselled teaselling teases teat teated teats teazelled teazelling tech tedding tediously teeing teels teems teenage teenaged teenager teenages teeners ' +
  'teenty teers tees teethe tegular tegularly teils teles televising televisional televisions televisor tell teller tellin tellings tellins tellus telly tellys telos tels temes temp ' +
  'tempi templed temples templet tempo temporal temporally temporals temporalty temporarily temps tempts temse temses tench tenches tended tendences tending tene tenes tenge tenges ' +
  'tenne tennes tenpences tens tensed tenser tensest tented tenter tentered tenth tents tenty tenue tenues terebrated teres terned terribles terribly terror terrors terse terts test ' +
  'testa teste testee tester testes testificate testis testy teth tets tetter tetters teuch teucher texted texts thacked thacks thanas thanes thangs thank thankee thanker thanking ' +
  'thans thebe thee thees thefts theic thein theirs theirselves thelf thematics theme thenages theow therefor therefrom theres theretofore therm therme theses thesp thete thether ' +
  'thick thicket thicking thicks thieve thieved thigs thilk thills thin thine thing thingy thinkings thinks thinning thins thir thirds thirl thirst thirsts thoft thole thongs thorough ' +
  'thought thousandth thousandths thrae thraw threat threep threes threne threw thrid thristy thro throats throaty throb throe throwe thrown throws thrust thunk thunked thunking ' +
  'thunks tiars tice ticed tices ticing tick ticked ticken ticker tickets tickey tickles ticks tided tides tiding tied tieing tier tiered tiering ties tige tigery tiges tight tights ' +
  'tikes tile tiled tiler tilers tiles tiling till tillage tillages tilled tiller tilling tills time timed timer timers timing timocracy timps tinds tined tines tinging tingle tings ' +
  'tining tink tinking tinks tinner tinter tire tires tirings tirled tirling tirls tirred tirring tirrs tissue tissues titanesses titch tite titer titers tithe tither titled titler ' +
  'titles titration titre titting tittle titubation titule toads toady todays toddy todies tody toffee toils toing toings toise tokay token tokes toking tole toller tolling tolls ' +
  'toman tomatoey tomes tomorrows tone toney tonger tongs tonic tonights tontiners tooler tooling tooms topes topi topics topis topologies topped tore tores toric tories torse tory ' +
  'tose toses tosing totes tother totter tottery tough touns tournaments tourney tours touse tousers touses towels tower towers toxic toying trabs trace tracer tracers traces track ' +
  'tracked tracks tracted tractional traded trader trades tradition traditionally traditionary traditioner traditions trads traffics traik traiking traiks trail trailable trailing ' +
  'trails trained trainings trait traits tramel trameled trameling tramelled tramelling trammelled trammelling tramps trams tranced tranks trans transcalent transform transitional ' +
  'transparence transparency transparently transpire transportal transported transportee transporter transports transpose trant trap trape traped trapes trappiness trapt trass trat ' +
  'trats travailed travailing trave traveled traveler traveling travelings traveller travellers travellings travels traversed traversing traves trayning trays treacher treachers tread ' +
  'treaders treading treads treason treater treatments treats treaty treck trecks tree treed treen treens treks tres tress tressure trest trests tret trets trews treys trezes triad ' +
  'trice triced trices trick tricksy tricky tride trie trier triers tries triffic trild trin trined trining trins trips trist trite triter trites troads troat trock trocks troke ' +
  'tropes tropic trossers troth trothful troubled troubler troubles trough troule troupers trouser trouses trouters trow trowelled trowelling trowing trowsers trowth truce truced ' +
  'trucks trued trues truest truing trunk truss trusts trusty truths truthy tryings tryps tryst tsked tsking tuck tucket tules tumid tumours tumped tumping tumps tuned tunned tunning ' +
  'turfed turgently turner tutting twain twains twanks tweenager tweenagers tweet tweets twelves twicer twiers twine twink twinking twinter twire twired twiring twitch twitched twite ' +
  'tyees tyers tyes tying tykes tynes type typed typey typic typologies typos typps tyre tyred tyring tyroes tyros udder ufologies ules ulling uloses umber umbers umbrellas umbrello ' +
  'umped umping umps umpty unaddressed unanimously unannounced unanxious unavailable unawareness unbearable unbearably unbeatably unbeautiful unbeautifully unbeginning unbendable ' +
  'unbenefited unblamable unbless unbreakable unbreathable unce unceasing uncelebrated uncertainly uncertainty unces unciform unclaimed uncled unclew unclews unclosed unclouding ' +
  'uncoes uncollected uncomfortable uncompelled uncompleted unconcealed unconditional uncontrolled uncovered uncreated uncreates uncreating unction uncurtain uncurtains undatable unde ' +
  'undear undebatable undee underhand underlain undern undersaid underspend understanded understander understands understate understated understood undertane undescribed undestroyed ' +
  'undiscovered undiscussed undistributed undoer undressed uneatable unencouraging unessential unexpensive unexplained unextinguished unfaithfully unfinishing unforgotten unform ' +
  'unformed unfortunate unfortunates unfriendship ungently ungetatable ungreased unhappiness unhealable uniforms unimportance unimportant uninaugurated unintelligence unintelligent ' +
  'uninterested uninteresting unintroduced universality unknowns unlettable unline unlistening unnecessary unorganised unpeacefully unplained unpossible unpreparing unprevented ' +
  'unproduced unprotected unpublished unravelled unravelling unread unreadable unrecovered unredy unregistered unsafer unsatable unsealable unsell unselves unset unstable unsucceeded ' +
  'unsuccessful unsurprised unsuspected unsuspicious untearable untestable untie untile untin untraditional untransparent untravelled untreatable unwareness unweal unwearable unwill ' +
  'upends upjet uplaying uplays upraised upraises uprearing upsee upsent upsets upsey upwell urbanisation urbanised ureas urined urite urites urned urologies usefuls uses ustions ' +
  'usuriously vagged vague vailed vairs vale valse valued valuer values valve vamps vanishing vanned vanner vants vapidly variously varment varvelled vases vatted vatter vault vaunts ' +
  'vaward veeps veery vegan vegetable vegetably vegetals vegetates vells vended vending vendings vendition venerables veneration venerations venter ventre verb verbification ' +
  'verbifications vergency verifications verificative vers versification versifications verts vertue verve very vesicle vesicles vessel vested vests vetter vetters vetting vial vice ' +
  'victim video viers vies view viewy vilification villae villager villageries villagery villagios villagree villagrees vills vinal vined vines vinews vinification vintagers violaters ' +
  'viral vired vireos viring virls virtu virtues virtus vises visie visied visieing visies vising visite visitee visiter visites visitings vistal vita vitae vitals vitas vitesses ' +
  'vitiation vitrification vittle viver vivers vives vivification vocal vocality voiced voicer voices void voided voile volitions volumeters volunteer volunteered volunteerism ' +
  'volutins volution volutions volve volved votes vowel vower vowers vowess voxels vrooms vying wacks wadding waddy wader wades wadts waeness waenesses waes wafer wafted wafter ' +
  'wafting wafts wage waged wager wagers wagger waggled wags waifed waifing wailed wailing wails wained waining wains waired wairing wairs waisted waisting waite waiter waites ' +
  'waitings waitresses waits waived waiving waked wakefully waken waker wakes waking walds waled waler wales waling walis walk walker walkings wall walla wallas walled waller wallets ' +
  'walling wallowed wally wames wampus wander wands waned wanes wangs waning wanings wanked wanking wanks wanned wanner wannesses wanning wans want wanter wanting wanty wanzed warbs ' +
  'ward warded warden wardens warder warding wardings wards ware wared warehou warehous warehoused warehouser warehousers warehouses wareless wares warhorse wariness waring warked ' +
  'warking warks warling warlings warmed warmer warmers warming warmings warmness warms warn warner warped warping warpings warps warred warring wars warted warts warty wase wases ' +
  'washed washermen washhouse waspiness wast wastel waster wastes wasting wastnesses wasts watcher watches watchet wate waters watery wats watter wattle watts waugh waught wauked ' +
  'wauking wauks waulked waulking waulks wauls waved waver waves waving wavings wawes wawls waxer waxes waying weals wealths wealthy weaning weans wear wearings weary wearying weason ' +
  'weathers weave weaves weaving webring weddings wedging weeded weeding weeds weeing weels weems weeps weet weeting weets weight weils weiring weirs welcome welcomer welcomes welder ' +
  'welders welding welds welked welking welks well welling welly wels welts wench wended wending wents were weren wested wests wether wetness wetnesses wetter wetters wetting whale ' +
  'whare whatnesses wheare wheats whee wheep wheft whelped whelps whereat wherefor wherefore wherefores wheres wherve whetter whiled whiles whilk whine whippiness whish whished whit ' +
  'whited whiten whitenesses whiter whites whitey whither whiting whits whity wholes whops whore whorehouse whort whoso wice wich wicket widder wide widely widen widenesses wides ' +
  'widow wield wields wifely wifty wigged wigger wight wights wigs wilder wildnesses wile wiles wilinesses willed willet willing wills wimple wince wincer winder windows windowy ' +
  'windrow winds wined wines wing winge winger winges winging wingy winier winish winker winks winner winnow winns winos wins winters wintery wiper wipes wired wiremen wirer ' +
  'wirinesses wiring wisdoms wised wisenesses wiser wises wisher wishes wising wisped wissed wissing wisted wistly witch witched witchen witching wite wited wites withdraw withed ' +
  'wither withing withins withouts witing witless witnessed witnesser witnessers witneys witter wittinesses witting wived wiver wivers wives wiving woads woald wocks woenesses woken ' +
  'woks wold wolds wolve wolved womans womyn wonders wonks wonner wonted wonts woods woold wooler woose word worded wording wordy wore work worker workhouse workings worlds wormed ' +
  'wormers worming worms wormy worrier worries worrited worsed worsen worser worses worset worsing worst wort worths worthy worts wottest woulds wound wounded wounder woven woxen ' +
  'wrang wraps wrasted wrate wreak wreaking wreaks wreather wricks wried wrier wries wright wring wringing wrings writ writers writhe writhen writher writhes writhing writings writs ' +
  'wroke wroken wrongs wroth wrought wrung wrying wrynesses wudding wulled wulling wulls wuses yaars yanks yappy yarder yards yarely yarks yarned yarning yarns yarrow yatter yeading ' +
  'yeads yeahs yeans year yeard yeards yearly yearn yearning yearns yeas yeeds yelling yellows yellowy yells yelped yelps yelts yesterdays yests yeven yield yields yikes yills yince ' +
  'yipes yirds yities yobbery yodels yonder yorked yorkers yorking yorks youks youngs your yourn yourselves yourt yourts yous youse youths youthy yules yumped yumping yumps zagged ' +
  'zappy zested zests zillion zills zines zinger zinging zings zither zonate zonated zonation zonetimes zooks zoologies zooms zosters '
).trim().split(' '));

module.exports = { TARGETS, REAL };
