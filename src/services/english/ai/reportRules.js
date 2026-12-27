'use strict';

/**
 * More certain mistakes for the no-AI checker (improvement plan B3-02): what weak report writers get wrong most:
 * "was happen", "informations", "the police was", "informed to", dates with the wrong preposition, spelling of common
 * report words, and (only in a report about a past event, `past: true`) present-tense verbs.
 *
 * Every rule must be nearly certain: a false alarm teaches a mistake. When a pattern can also be right it is left out.
 * db/english/report-eval-*.js measures both (npm run english:report-eval).
 */

const { TARGETS, REAL } = require('./spelling-data');

const D = {
  uncountable: ['information, advice, furniture, evidence, equipment, news — এগুলো গোনা যায় না, তাই শেষে -s বা আগে a / an বসে না।', 'এই শব্দের বহুবচন হয় না।', 'informations নয় — information; an evidence নয় — evidence।'],
  people: ['People, children, men, women নিজেরাই বহুবচন — আর -s লাগে না।', 'শব্দটা আগে থেকেই বহুবচন।', 'peoples নয় — people; childrens নয় — children।'],
  beIntrans: ['happen, occur, die, arrive, go, come নিজে ঘটে — কেউ কাউকে "ঘটায়" না। তাই আগে was / were বসে না।', '"ঘটেছিল" = happened / occurred; was বাদ যাবে।', 'was happened নয় — happened; was died নয় — died।'],
  passive: ['Passive-এ was / were-এর পরে verb-এর V3 বসে।', '"আহত হয়েছিল, নেওয়া হয়েছিল" = was / were + V3।', 'was injure নয় — was injured; was took নয় — was taken।'],
  continuous: ['কাজটা তখন চলছিল বোঝাতে was / were + verb-ing বসে।', '"নিয়ে যাচ্ছিল, পার হচ্ছিল" = was / were + -ing।', 'was carry নয় — was carrying।'],
  extraBe: ['নিজে কাজটা করলে (active) শুধু V2 বসে, was / were লাগে না।', 'কর্তা নিজেই কাজটা করেছে, তাই was / were বাদ।', 'They were attended নয় — They attended।'],
  sinceNow: ['আগে শুরু হয়ে এখনো চলছে (since / for the last) বোঝাতে has / have been বসে, is / are নয়।', 'since বা for the last আছে, তাই has / have been।', 'is raining since morning নয় — has been raining since morning।'],
  tellSay: ['tell-এর পরে মানুষ লাগে (told us that); মানুষ না থাকলে say।', 'কাকে বলা হলো তা লেখা নেই, তাই said that।', 'They told that নয় — They said that।'],
  their: ['their = তাদের; there = সেখানে।', 'এখানে "তাদের" বোঝাচ্ছে।', 'there house নয় — their house।'],
  loss: ['loss (noun) = ক্ষতি; lose (verb) = হারানো।', 'এখানে noun লাগবে।', 'the lose নয় — the loss।'],
  prepIng: ['without, by, instead of-এর পরে verb-এর -ing রূপ বসে।', 'preposition-এর পরে verb এলে -ing।', 'without take নয় — without taking।'],
  nextDay: ['next / last / this / every দিয়ে সময় বললে আগে in / on বসে না।', '"পরদিন সকালে" = the next morning।', 'in the next morning নয় — the next morning।'],
  noBe: ['"করা হয়েছিল" (passive) বোঝাতে was / were + V3 লাগে; শুধু V3 দিলে বাক্য অসম্পূর্ণ।', 'এখানে was / were বাদ পড়েছে।', 'The shop destroyed by fire নয় — The shop was destroyed by fire।'],
  perfectForm: ['Have / has / had-এর পরে verb-এর V3 বসে।', 'has / have / had + V3।', 'has arrive নয় — has arrived।'],
  policeVerb: ['Police শব্দটা সবসময় বহুবচন — were / are / have বসে।', 'police মানে পুলিশের লোকেরা, তাই বহুবচন verb।', 'The police was নয় — The police were।'],
  pluralVerb: ['কর্তা বহুবচন হলে was / is / has নয় — were / are / have।', 'এখানে কর্তা একের বেশি।', 'Two men was নয় — Two men were।'],
  singularVerb: ['কর্তা একবচন হলে were / are / have নয় — was / is / has।', 'এখানে কর্তা একজন বা একটি।', 'The driver were নয় — The driver was।'],
  thereBe: ['There-এর পরে verb ঠিক হয় পেছনের noun দেখে: একটি → was, একের বেশি → were।', 'there-এর পরের noun-টা দেখো।', 'There was two boys নয় — There were two boys।'],
  toV1: ['to-এর পরে verb মূল রূপে (V1) থাকে।', 'to + V1: to go, to help, to control।', 'to went নয় — to go।'],
  afterIng: ['After / before-এর পরে সরাসরি verb বসলে তার -ing রূপ হয়।', 'After reaching the spot = জায়গায় পৌঁছে।', 'After reach নয় — After reaching।'],
  oneOf: ['One of the-এর পরে noun বহুবচন হয়।', '"কয়েকজনের মধ্যে একজন", তাই পরের noun বহুবচন।', 'one of the shop নয় — one of the shops।'],
  every: ['Every / each-এর পরে noun একবচন হয়।', 'প্রত্যেককে আলাদা করে বলা হচ্ছে, তাই একবচন।', 'every villagers নয় — every villager।'],
  plural: ['একের বেশি বোঝালে noun-এর শেষে -s / -es বসে।', 'সংখ্যাটা একের বেশি, তাই noun বহুবচন।', 'five passenger নয় — five passengers।'],
  dateOn: ['তারিখ আর বারের আগে on; মাস আর বছরের আগে in; ঘড়ির সময়ের আগে at।', 'সময়ের শব্দের আগে ভুল preposition বসেছে।', 'on 12 July, in July, at 8 a.m.।'],
  dayPart: ['in the morning, in the afternoon, in the evening — কিন্তু at night।', 'দিনের ভাগের আগে in the বসে; রাতের আগে at।', 'at morning নয় — in the morning।'],
  noPrep: ['কিছু verb-এর পরে সরাসরি object বসে, মাঝে preposition লাগে না।', 'এই verb-এর পরে preposition বাড়তি।', 'informed to the police নয় — informed the police; reached to the spot নয় — reached the spot।'],
  prep: ['কোন verb-এর সঙ্গে কোন preposition বসে, তা জোড়া ধরে মনে রাখতে হয়।', 'এখানে preposition বদলাবে।', 'admitted to hospital, met with an accident, collided with a bus।'],
  article: ['একটি গোনা যায় এমন জিনিসের নাম প্রথমবার বললে আগে a / an বসে (চেনা জিনিস হলে the)।', 'একবচন noun-টার আগে a / an / the নেই।', 'There was accident নয় — There was an accident।'],
  spelling: ['বানানটা মিলিয়ে নাও।', 'এই শব্দের বানান ভুল।', 'শব্দটা দুবার ঠিক বানানে লিখে নাও।'],
  properCapital: ['মাস আর বারের নামের প্রথম অক্ষর সবসময় বড় হাতের।', 'এখানে বড় হাতের অক্ষর লাগবে।', 'july নয় — July; monday নয় — Monday।'],
  pastReport: ['যা ঘটে গেছে তার প্রতিবেদন past tense-এ লেখা হয়।', 'ঘটনাটা শেষ হয়ে গেছে, তাই verb অতীতের রূপে বসবে।', 'এক প্রতিবেদনে অকারণে present আর past মিশিও না।'],
  perfectTime: ['নির্দিষ্ট অতীত সময় (on 11 July) লেখা থাকলে has / have নয় — past indefinite বসে।', 'তারিখ বলা আছে, তাই was / were + V3।', 'has been arrested on 11 July নয় — was arrested on 11 July।'],
  purpose: ['"করার জন্য" বোঝাতে to + V1 বসে।', 'for-এর পরে সরাসরি V1 বসে না।', 'for control the fire নয় — to control the fire।'],
  phrase: ['এটা একটা বাঁধা কথা, শব্দে শব্দে অনুবাদ করলে বদলে যায়।', 'ইংরেজিতে এভাবে বলা হয় না।', 'ঠিক রূপটা পুরো মুখস্থ রাখো।'],
  adverb: ['কাজ কেমন করে হলো বোঝাতে adverb (-ly) বসে; fast আর hard নিজেরাই adverb।', 'verb-এর সঙ্গে adverb লাগবে।', 'driving rashly; fastly বলে কোনো শব্দ নেই।'],
  word: ['দেখতে বা শুনতে কাছাকাছি দুটো শব্দ গুলিয়ে গেছে।', 'এখানে অন্য শব্দটা বসবে।', 'শব্দটার অর্থ মিলিয়ে নাও।'],
  since2: ['সময়ের পরিমাণের আগে for, শুরুর সময়ের আগে since।', '"গত তিন দিন ধরে" = for the last three days।', 'since last three days নয় — for the last three days।'],
  oneBody: ['Everyone, everybody, nobody, each — এগুলো একবচন, তাই was / is / has।', 'কর্তা একবচন ধরা হয়।', 'Everyone were নয় — Everyone was।'],
  number: ['The number of … কর্তা হলে verb একবচন।', 'কর্তা number, তাই is / was / has।', 'The number of accidents are নয় — is।'],
  much: ['গোনা যায় → many; গোনা যায় না → much।', 'পরের শব্দটা গোনা যায় কিনা দেখো।', 'many people, much water।'],
  fireBrigade: ['Fire brigade-এর আগে the বসে।', 'কোন দমকল বোঝানোই আছে, তাই the।', 'called fire brigade নয় — called the fire brigade।'],
  hyphen: ['২১ থেকে ৯৯ পর্যন্ত যৌগিক সংখ্যায় মাঝে hyphen বসে।', 'দুটো শব্দের মাঝে - দাও।', 'forty five নয় — forty-five।'],
  modalV1: ['did / should / will / can-এর পরে verb মূল রূপে (V1) থাকে।', 'অতীতের চিহ্ন আগেই আছে (did) বা modal আছে, তাই V1।', 'should checked নয় — should check; did not came নয় — did not come।'],
  thirdS: ['he / she / it বা একজন / একটি কর্তা হলে present-এ verb-এর শেষে -s / -es।', 'কর্তা একবচন।', 'he try নয় — he tries।'],
  pluralS: ['কর্তা বহুবচন হলে verb-এর শেষে -s বসে না।', 'noun-এ -s থাকলে verb-এ -s থাকে না।', 'shops throws নয় — shops throw।'],
  noWill: ['as soon as, until, unless-এর অংশে will বসে না, present বসে।', 'ভবিষ্যৎ বোঝালেও এই অংশে present।', 'as soon as I will get নয় — as soon as I get।'],
  v2: ['begun হলো V3, আগে has / had লাগে; একা বসলে V2 began।', 'আগে has / had নেই।', 'It begun নয় — It began।'],
  the: ['কোন জায়গা তা বোঝা গেলে noun-এর আগে the বসে।', 'জায়গার নামটার আগে the নেই।', 'fell into pond নয় — fell into the pond।'],
  its: ["its = এর / তার (মালিকানা); it's = it is।", 'এখানে মালিকানা বোঝাচ্ছে।', "it's driver নয় — its driver।"],
  surround: ['"চারপাশ" অর্থে শব্দটা সবসময় বহুবচন: surroundings।', 'শেষে -s লাগবে।', 'Keep your surroundings clean।'],
  requestTo: ['request-এর পরে মানুষ + to + V1 বসে।', '"করতে অনুরোধ করা" = request someone to do।', 'requested them for using নয় — requested them to use।'],
  able: ['can আর able to একসঙ্গে বসে না।', 'could অথবা was able to — যেকোনো একটা।', 'can able to নয় — can / is able to।'],
};
const say = (key) => ({ rule_bn: D[key][0], explain_bn: D[key][1], avoid_bn: D[key][2] });

// ---- word forms

/** base → [past, V3]. Verbs that reports use; regular ones are built below. */
const IRR = {
  break: ['broke', 'broken'], steal: ['stole', 'stolen'], take: ['took', 'taken'], give: ['gave', 'given'], see: ['saw', 'seen'], go: ['went', 'gone'], come: ['came', 'come'],
  hold: ['held', 'held'], find: ['found', 'found'], show: ['showed', 'shown'], sweep: ['swept', 'swept'], sleep: ['slept', 'slept'], catch: ['caught', 'caught'], bring: ['brought', 'brought'], send: ['sent', 'sent'], tell: ['told', 'told'], fall: ['fell', 'fallen'],
  lose: ['lost', 'lost'], run: ['ran', 'run'], begin: ['began', 'begun'], become: ['became', 'become'], get: ['got', 'got'], make: ['made', 'made'], write: ['wrote', 'written'], drive: ['drove', 'driven'],
  sink: ['sank', 'sunk'], leave: ['left', 'left'], speak: ['spoke', 'spoken'], throw: ['threw', 'thrown'], know: ['knew', 'known'], build: ['built', 'built'], teach: ['taught', 'taught'], buy: ['bought', 'bought'],
  sell: ['sold', 'sold'], keep: ['kept', 'kept'], stand: ['stood', 'stood'], hear: ['heard', 'heard'], say: ['said', 'said'], pay: ['paid', 'paid'], wear: ['wore', 'worn'], meet: ['met', 'met'], eat: ['ate', 'eaten'], choose: ['chose', 'chosen'], do: ['did', 'done'], have: ['had', 'had'],
};
const REGULAR = ('happen occur arrive die inform arrest seize rescue admit damage injure organise attend inaugurate distribute donate collect complain investigate receive join save kill destroy escape return extinguish prevent plant crash skid collide ' +
  'announce declare provide supply conduct submit reach call help rush start stop move carry shift visit overturn control use ask request treat wound rob snatch enter repair recover hospitalise evacuate affect clean cook play watch cause discuss participate celebrate gather appear disappear wash hand warn advise detain release examine overload produce appreciate hoist demolish block search wait cover plan wet').split(' ');
/** More everyday verbs, so that one rule covers "was perform", "did not repaired", "he slip". */
const MORE_REGULAR = ('decide vote conclude instruct order compel force depend belong consist phone sanitise dismantle deploy patrol summon escort interview campaign unveil flag hoist felicitate honour congratulate recite narrate compete rehearse stage volunteer counsel diagnose bleed stitch refer isolate quarantine fumigate disinfect vacate demarcate barricade regulate divert overload overtake skid swerve perform collapse disperse remove slip drown climb cross check test measure sanction approve allow permit award gift thank praise appeal pray promise assure explain describe mention notice observe discover identify verify confirm record register file lodge sign print paste pack load unload deliver transfer transport connect disconnect install fit fix ' +
  'paint decorate light sprinkle water dig pour spill leak pollute dump burn boil spoil infect vaccinate treat operate bandage bury cremate suffer faint tremble shiver panic scream weep mourn attack beat punch kick slap stab shoot chase follow trap surround encircle cordon raid inspect question interrogate accuse charge punish fine recover trace track locate ' +
  'steal grab hide smuggle cheat deceive click share download upload transfer withdraw deposit borrow lend spend waste divide separate mix fill empty open close lock unlock knock enter leave arrange prepare plan organize manage lead guide train educate encourage inspire motivate urge invite welcome greet host address deliver express ' +
  'appoint elect select reject oppose support demand protest resist strike march rally gather assemble unite cooperate contribute help assist serve feed clothe shelter accommodate benefit suffer reduce increase decrease rise drop grow develop improve construct widen level pave repair renovate restore replace renew maintain neglect ignore refuse deny admit realise understand believe ' +
  'expect hope wish want need try fail manage succeed win defeat score bowl bat bite sting swallow vomit park ride brake hit knock drag push pull lift climb jump dive swim float sail row anchor fly land board travel return settle migrate live stay remain continue resume finish end complete postpone cancel cut chop uproot sow harvest graze milk tie untie wrap cover uncover').split(' ');
const DOUBLE = new Set(['slip', 'fit', 'dig', 'stab', 'trap', 'grab', 'drop', 'drag', 'chop', 'permit', 'transfer', 'cut', 'knit', 'wrap', 'bat','plan', 'wet', 'admit', 'stop', 'skid', 'rob', 'submit', 'control', 'occur']);
const pastOf = (v) => (v === 'panic' ? 'panicked' : DOUBLE.has(v) ? `${v}${v.at(-1)}ed` : /e$/.test(v) ? `${v}d` : /[^aeiou]y$/.test(v) ? `${v.slice(0, -1)}ied` : `${v}ed`);
const MORE_IRR = { blow: ['blew', 'blown'], shake: ['shook', 'shaken'], tear: ['tore', 'torn'], wake: ['woke', 'woken'], sing: ['sang', 'sung'], ring: ['rang', 'rung'], bleed: ['bled', 'bled'], overtake: ['overtook', 'overtaken'], forget: ['forgot', 'forgotten'], lay: ['laid', 'laid'], bend: ['bent', 'bent'], flee: ['fled', 'fled'], dig: ['dug', 'dug'], beat: ['beat', 'beaten'], shoot: ['shot', 'shot'], hide: ['hid', 'hidden'], lend: ['lent', 'lent'], spend: ['spent', 'spent'], lead: ['led', 'led'], feed: ['fed', 'fed'], rise: ['rose', 'risen'], grow: ['grew', 'grown'], understand: ['understood', 'understood'], win: ['won', 'won'], bite: ['bit', 'bitten'], swim: ['swam', 'swum'], fly: ['flew', 'flown'], ride: ['rode', 'ridden'], strike: ['struck', 'struck'], withdraw: ['withdrew', 'withdrawn'], sting: ['stung', 'stung'], weep: ['wept', 'wept'], light: ['lit', 'lit'], burn: ['burnt', 'burnt'], fight: ['fought', 'fought'], think: ['thought', 'thought'], feel: ['felt', 'felt'], sleep: ['slept', 'slept'], sit: ['sat', 'sat'] };
const SAME = new Set(['hit', 'cut', 'put', 'read', 'set', 'let', 'hurt', 'spread', 'burst', 'cost', 'shut', 'beat']);
const FORMS = new Map([...MORE_REGULAR.filter((v) => !SAME.has(v)).map((v) => [v, [pastOf(v), pastOf(v)]]), ...Object.entries(MORE_IRR).filter(([v]) => v !== 'beat'), ...Object.entries(IRR), ...REGULAR.map((v) => [v, [pastOf(v), pastOf(v)]])]);
const past = (v) => FORMS.get(v)?.[0];
const v3 = (v) => FORMS.get(v)?.[1];
const BY_PAST = new Map([...FORMS].map(([v, f]) => [f[0], v]));
const BY_THIRD = new Map([...FORMS.keys()].map((v) => [v === 'have' ? 'has' : /(s|sh|ch|x|z|o)$/.test(v) ? `${v}es` : /[^aeiou]y$/.test(v) ? `${v.slice(0, -1)}ies` : `${v}s`, v]));
const UNCOUNT = new Set('water rice food money furniture equipment information work help blood medicine news luggage advice evidence damage traffic rain smoke fire electricity power milk oil petrol diesel sand gold silver cash clothing homework rubbish waste garbage pollution health education training relief support joy trouble noise research progress land grass wood paper glass wheat paddy tea coffee sugar salt fever pain bengal english'.split(' '));
const SMALL_WORDS = new Set('them us you him her it themselves whom dead young old older younger elder poor rich safe alive present absent big small new major minor serious main eight nine ten twelve one two three four five six seven bigger smaller better senior junior male female least time lot tomorrow tonight yesterday today sharp daily and or but who that which are were was is the of in on at from for to with by have has had more other others hundred thousand lakh crore dozen percent people men women children trouble sheep fish cattle police staff noon midnight each all such same first last next half too very not also about near there here then than when while ago old long away together out off over under during later deep high wide left right days'.split(' '));
const PAST_WORDS = new Set([...FORMS.values()].map((f) => f[0]).concat(['hit', 'put', 'cut', 'hurt', 'set', 'burst', 'spread', 'could', 'did', 'led', 'fled', 'felt', 'fought', 'burnt']));
const thirdOf = (v) => (v === 'have' ? 'has' : /(s|sh|ch|x|z|o)$/.test(v) ? `${v}es` : /[^aeiou]y$/.test(v) ? `${v.slice(0, -1)}ies` : `${v}s`);
const ing = (v) => (DOUBLE.has(v) && v !== 'occur' ? `${v}${v.at(-1)}ing` : /(run|get|begin)$/.test(v) ? `${v}${v.at(-1)}ing` : /ie$/.test(v) ? `${v.slice(0, -2)}ying` : /[^e]e$/.test(v) ? `${v.slice(0, -1)}ing` : `${v}ing`);

/** After was / were these are adjectives or things, or the verb has no passive. */
const NOT_PASSIVE = new Set('depend belong consist compete volunteer flee close wet become open clean complete empty separate welcome fine water light work help live level fit end need want hope wish try feel sleep sit fly rise grow travel swim float jump dive faint tremble shiver protest march gather suffer succeed fail remain stay return continue climb slip drown scream weep mourn fight damage do have cooperate settle land board bat row level increase decrease drop benefit support demand'.split(' '));

/** Base forms that are also nouns or adjectives: "was control", "has help" may be something else. */
const ALSO_NOUN = new Set(('vote order force phone patrol escort interview campaign flag honour stage volunteer counsel stitch blow tear ring bend laugh drive shelter look walk talk cry laugh show help use damage escape return plant crash control call start stop move visit rush request play watch clean run hold find catch fall supply hand shift save release have do block search wait cover plan wet repair complete ' +
  'check test measure award gift praise appeal notice record register file sign print paste pack load transfer transport paint light water leak spoil trap raid question charge fine trace track click share deposit waste mix fill empty open close lock knock plan lead guide train welcome host address march rally strike protest demand support benefit increase decrease rise drop level ' +
  'neglect ignore wish want need try win score bowl bat bite sting park ride brake drag push pull lift jump dive float sail row anchor fly land board travel return end finish cancel chop fell harvest milk tie wrap uncover separate express burn attack beat punch kick slap stab chase scream fight feel sleep live stay fit fix').split(' '));
const PURE = [...FORMS.keys()].filter((v) => !ALSO_NOUN.has(v));
const alt = (list) => [...list].sort((a, b) => b.length - a.length).join('|');

const UNCOUNTABLE = { informations: 'information', advices: 'advice', furnitures: 'furniture', equipments: 'equipment', luggages: 'luggage', baggages: 'baggage', evidences: 'evidence', sceneries: 'scenery', machineries: 'machinery', homeworks: 'homework', knowledges: 'knowledge', traffics: 'traffic', jewelleries: 'jewellery', stationeries: 'stationery', polices: 'police', awarenesses: 'awareness', garbages: 'garbage', rubbishes: 'rubbish', footages: 'footage', rices: 'rice', breads: 'bread', bloods: 'blood', moneys: 'money', transports: 'transport', electricities: 'electricity' };
const PLURALS = { peoples: 'people', childrens: 'children', childs: 'children', mens: 'men', womens: 'women', mans: 'men', womans: 'women', policemans: 'policemen', firemans: 'firemen', fishermans: 'fishermen', gentlemans: 'gentlemen', chairmans: 'chairmen', persones: 'persons' };

const COUNT = ('cook law tarpaulin utensil headmaster mechanic diver swimmer ambulance leaflet speaker expert donor bed eye hand leg side booth metre stitch witness youth pupil sample step service crack seat light organisation exhibition guardian porter centre injury cycle dustbin tubewell parcel letter email message password victim passenger driver shop villager vehicle officer doctor patient participant volunteer accident member sapling bottle donor camp boat shopkeeper motorcycle bag phone ambulance truck lorry injury building hut victim thief bike bicycle van ' +
  'fisherman policeman fireman woman man child person student teacher house road tree bus car boy girl family worker resident building bridge hospital school club player team event match bucket mobile ornament passerby stall banner poster constable nurse table chair fan laptop computer unit hour minute day week month year kilometre village bystander farmer tourist engine owner question problem difficulty mask leaflet placard helmet blanket packet elephant mosquito rider employee engineer candidate cricketer spectator book gate wall window classroom field dog cow goat neighbour relative friend organiser lane tank pump drain factory market pond slogan photo picture medal trophy plant flower pole wire bomb weapon knife necklace ring link customer voter citizen parent tent stick stone roof ceiling floor room corner lamp-post pillar kitchen bathroom laboratory lab extinguisher cylinder machine computer camera mobile wheel tyre engine boatman bather swimmer diver rower labourer mason carpenter electrician plumber porter guard watchman inspector sub-inspector superintendent minister councillor secretary president chairman principal headmaster headmistress professor lawyer clerk manager cashier customer trader vendor hawker beggar pilgrim devotee spectator bench reader visitor department district ward panchayat road lane street bridge station platform crossing signal hotel restaurant stall kiosk godown warehouse factory mill office bank market pond river canal well drain lake ditch dam embankment hill field garden park plot plant crop sack basket box bag purse chain bangle earring watch coin note cheque card gun pistol sword rod brick stone rope net hook oar raft snake monkey buffalo hen duck kite ball bat goal trophy medal prize speech song dance drama poem competition contest race game match tournament festival fair feast wedding funeral procession strike blockade meeting session class lesson exam result admission reader visitor candidate college tube-well case document certificate guest donation complaint incident suspect ticket prize shed classroom trader fisherman worker leader official').split(' ');
const IRR_PLURAL = { boatman: 'boatmen', watchman: 'watchmen', chairman: 'chairmen', headmistress: 'headmistresses', fisherman: 'fishermen', policeman: 'policemen', fireman: 'firemen', woman: 'women', man: 'men', child: 'children', knife: 'knives', person: 'people', thief: 'thieves', passerby: 'passersby' };
const pluralOf = (n) => IRR_PLURAL[n] || (n === 'mosquito' ? 'mosquitoes' : null) || (/[^aeiou]y$/.test(n) ? `${n.slice(0, -1)}ies` : /(s|sh|ch|x|z)$/.test(n) ? `${n}es` : `${n}s`);
const COUNT_SET = new Set(COUNT);
const SINGULAR = new Map(COUNT.map((n) => [pluralOf(n), n]));
/** What may follow a noun when it is not the first half of a compound ("window panes", "school buses"). */
const AFTER_NOUN = /^(?:\s*(?:$|[.,;:!?)"\n])|\s+(?:and|or|but|of|in|on|at|from|for|to|with|within|inside|outside|by|who|that|which|whose|was|were|is|are|has|have|had|did|do|does|will|would|can|cannot|could|should|must|may|now|again|only|near|during|after|before|when|while|as|because|so|also|later|ago|lost|got|came|went|took|gave|saw|ran|fell|broke|led|there|here|yesterday|today|then|very|into|through|along|under|over|without|between|among|each|every|[a-z]{2,}(?:ed|ly))\b)/;
const endsNoun = (text, i) => {
  const rest = text.slice(i);
  if (AFTER_NOUN.test(rest)) return true;
  const next = rest.match(/^\s+([a-z]+)\b/)?.[1];
  return Boolean(next) && (PAST_WORDS.has(next) || (FORMS.has(next) && !ALSO_NOUN.has(next)));
};
const UNIT = new Set(['hour', 'minute', 'day', 'week', 'month', 'year', 'kilometre', 'unit']);
const PEOPLE_PLURAL = new Set([...SINGULAR.keys(), 'people', 'persons', 'students', 'houses', 'shops', 'guests', 'boats', 'goods', 'animals', 'cattle', 'saplings', 'ornaments', 'documents']);
const NUMBER = '\\d+|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|many|several|a few|few';

/** Nouns that need a / an / the when singular. */
const NEEDS_ARTICLE = 'accident crowd meeting rally fire engine ambulance bus truck lorry car motorcycle bicycle tree lamp post boat bridge camp programme theft report complaint case shop house wall bag'.split(' ').filter((n) => !['fire', 'engine', 'lamp', 'post', 'report', 'case'].includes(n));
const ADJ = 'big|small|serious|terrible|tragic|huge|large|sad|bad|major|minor|heavy|speeding|stolen|dead|damaged|broken|homeless|local|nearby|new|old|parked|roadside|free|special|wooden|private|public';

const DAY = 'monday|tuesday|wednesday|thursday|friday|saturday|sunday';
const MONTH = 'january|february|april|june|july|august|september|october|november|december';

// ---- spelling: certain misspellings, and near misses of long report words

const MISSPELT = {
  occured: 'occurred', occurr: 'occur', happend: 'happened', happned: 'happened', polce: 'police', polise: 'police', dayly: 'daily', whome: 'whom', truely: 'truly', carefull: 'careful', usefull: 'useful', grammer: 'grammar', necesary: 'necessary', neccessary: 'necessary', immediatly: 'immediately', unfortunatly: 'unfortunately', totaly: 'totally', finaly: 'finally', realy: 'really', arrises: 'arises', arised: 'arose', familys: 'families', citys: 'cities', partys: 'parties', countrys: 'countries', ladys: 'ladies', babys: 'babies', storys: 'stories', wifes: 'wives', knifes: 'knives', leafs: 'leaves', lifes: 'lives', payed: 'paid', maked: 'made', drived: 'drove', drinked: 'drank', leaved: 'left', meeted: 'met', standed: 'stood', selled: 'sold', buyed: 'bought', throwed: 'threw', waked: 'woke', weared: 'wore', winned: 'won', knowed: 'knew', getted: 'got', holded: 'held', becomed: 'became', begined: 'began', forgeted: 'forgot', recieved: 'received', recieve: 'receive', tommorow: 'tomorrow', beleive: 'believe', goverment: 'government', untill: 'until', wich: 'which', becouse: 'because', becuase: 'because', beacuse: 'because', becaus: 'because',
  freind: 'friend', freinds: 'friends', vilage: 'village', villege: 'village', vilager: 'villager', vilagers: 'villagers', villegers: 'villagers', peple: 'people', poeple: 'people', peaple: 'people', admited: 'admitted', begining: 'beginning', writting: 'writing', comming: 'coming', stoped: 'stopped', diffrent: 'different', vehical: 'vehicle', vechile: 'vehicle', vehicel: 'vehicle',
  injurred: 'injured', injuered: 'injured', enjured: 'injured', seperate: 'separate', sucessful: 'successful', successfull: 'successful', succesful: 'successful', suddenley: 'suddenly', sudenly: 'suddenly', suddenely: 'suddenly', rescuied: 'rescued', reched: 'reached', reachd: 'reached', dammage: 'damage', damege: 'damage', dameged: 'damaged', wittness: 'witness', aks: 'ask',
  thier: 'their', ther: 'there', teh: 'the', firest: 'first', frist: 'first', wether: 'whether', wheather: 'weather', helth: 'health', helthy: 'healthy', watter: 'water', shoping: 'shopping', theif: 'thief', theifs: 'thieves', thiefs: 'thieves', stoled: 'stole', stealed: 'stole', breaked: 'broke', runned: 'ran', goed: 'went', comed: 'came', catched: 'caught', taked: 'took', gived: 'gave', telled: 'told', sended: 'sent', teached: 'taught', bringed: 'brought', falled: 'fell', finded: 'found', losted: 'lost', hitted: 'hit', hurted: 'hurt', cutted: 'cut', putted: 'put', costed: 'cost', spreaded: 'spread', builded: 'built', feeled: 'felt', heared: 'heard', keeped: 'kept', speaked: 'spoke', thinked: 'thought', writed: 'wrote',
  inspite: 'in spite', alot: 'a lot', infront: 'in front', atleast: 'at least', eachother: 'each other', ofcourse: 'of course', neighbur: 'neighbour', neighbours: null, loos: null, loosed: 'lost', dieing: 'dying', vomitting: 'vomiting', greatful: 'grateful', occassion: 'occasion', beautifull: 'beautiful', loosing: 'losing', programe: 'programme', polution: 'pollution', enviroment: 'environment', enviornment: 'environment', awarness: 'awareness', awearness: 'awareness', docter: 'doctor', docters: 'doctors', ambulence: 'ambulance', hospitle: 'hospital', hospitel: 'hospital', accidant: 'accident', acident: 'accident', accedent: 'accident', shopkeper: 'shopkeeper', flod: 'flood', flods: 'floods', pasenger: 'passenger', pasengers: 'passengers', passanger: 'passenger', passangers: 'passengers',
};
const REPORT_WORDS = ('accident ambulance awareness authority authorities administration announced arrested assistance because behaviour building businessman campaign celebrated certificate chairman collected collided collision committee complaint complained condition condolence constable controlled crowded damaged dangerous deceased demanded department described destroyed different discussed distributed district disturbance document driver electric electricity emergency enquiry environment equipment evening extinguished families firefighters flooded government headmaster happened hospital hospitalised immediately important inaugurated incident information informed inhabitants injured inspector investigation investigated locality medicine motorcycle municipality neighbour neighbours neighbouring occurred officer organised organisation ornaments participants participated passenger passengers policeman pollution possible prevented principal programme property protection received recovered released residents requested rescued responsible returned robbery saplings seriously shopkeeper shopkeepers situation station statement students submitted successful suddenly superintendent suspected suspicious teachers thousand together tomorrow traditional traffic transport treatment unfortunately unidentified vehicle vehicles victims villagers volunteers warehouse witness witnesses worried yesterday').split(' ').filter((w) => w.length >= 7);
/** Edit distance with swapped neighbours as one step, given up beyond `max`. */
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let before = null;
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) {
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
    }
    if (Math.min(...next) > max) return max + 1;
    before = row;
    row = next;
  }
  return row[b.length];
}
const near = (a, b) => a !== b && distance(a, b, 1) <= 1;

const TARGET_SET = new Set(TARGETS);
/** "sinked", "catched": regular endings on irregular verbs. */
const REGULARISED = new Map(Object.entries({ ...Object.fromEntries(Object.entries(IRR).map(([v, [p]]) => [v, p])), feel: 'felt', sleep: 'slept', sit: 'sat', think: 'thought', forget: 'forgot', swim: 'swam', draw: 'drew', fly: 'flew', understand: 'understood', grow: 'grew', spend: 'spent', win: 'won', bleed: 'bled', fight: 'fought', hide: 'hid', wake: 'woke', shake: 'shook', blow: 'blew', dig: 'dug', lead: 'led', feed: 'fed', drink: 'drank', sing: 'sang', ride: 'rode', ring: 'rang', bite: 'bit', strike: 'struck', rise: 'rose', lend: 'lent', seek: 'sought', sweep: 'swept' })
  .filter(([v, p]) => !['see', 'do', 'have'].includes(v) && p !== pastOf(v)).flatMap(([v, p]) => [[pastOf(v), p], [`${v}${v.at(-1)}ed`, p]]).concat([...DOUBLE].filter((v) => !IRR[v] && !MORE_IRR[v] && !SAME.has(v)).map((v) => [`${v}ed`, pastOf(v)])));
/** A word the spelling data knows: not a misspelling of something else. */
const isKnown = (w) => TARGET_SET.has(w) || REAL.has(w);
const spellCache = new Map();

function spellingOf(word) {
  const w = word.toLowerCase();
  if (Object.hasOwn(MISSPELT, w)) return MISSPELT[w];
  if (REGULARISED.has(w)) return REGULARISED.get(w);
  if (w.length < 5 || TARGET_SET.has(w) || REAL.has(w)) return null;
  if (spellCache.has(w)) return spellCache.get(w);
  const base = (x) => x.replace(/(?:(?<!s)s|ed|d|r|ly)$/, '');
  let best = null;
  for (const t of TARGETS) {
    const max = t.length >= 9 ? 2 : 1;
    if (Math.abs(t.length - w.length) > max || (max === 2 && t[0] !== w[0])) continue;
    const d = distance(w, t, max);
    if (d > max) continue;
    // Prefer the closest, then the one with the same ending (adviced → advised, not advice).
    const score = d * 10 + (t.at(-1) === w.at(-1) ? 0 : 3) + (t[0] === w[0] ? 0 : 4);
    if (!best || score < best.score) best = { t, score };
  }
  const right = best && base(best.t) !== w && base(w) !== best.t ? best.t : null;
  if (spellCache.size > 5000) spellCache.clear();
  spellCache.set(w, right);
  return right;
}

// ---- the rules

const INTRANS = { happen: 'happened', happened: 'happened', fell: 'fell', ran: 'ran', stood: 'stood', slept: 'slept', sank: 'sank', complained: 'complained', protested: 'protested', shouted: 'shouted', jumped: 'jumped', cried: 'cried', suffered: 'suffered', agreed: 'agreed', escaped: 'escaped', survived: 'survived', stayed: 'stayed', walked: 'walked', occur: 'occurred', occurred: 'occurred', died: 'died', die: 'died', arrived: 'arrived', arrive: 'arrived', went: 'went', came: 'came', appeared: 'appeared', disappeared: 'disappeared' };
const NO_PREP = [
  [/\b(reach(?:ed|es|ing)?) to(?= (?:the|a|an|our|his|her|their|my|that|this)\b| [A-Z])/g],
  [/\b(enter(?:ed|s|ing)?) (?:into|in)(?= (?:the|a|an|his|her|their|my|our) (?:house|shop|room|building|bank|school|office|bus|flat|market|compartment|village|hall|kitchen)\b)/g],
  [/\b(inform(?:ed|s|ing)?|told|tell|request(?:ed|s|ing)?|phoned|called|thank(?:ed|s|ing)?|help(?:ed|s|ing)?|rescued|advised|warned) to(?= (?:the (?:police|villagers|driver|officer|doctor|people|students|public|passengers|victims?|fire)|him|her|them|me|us|people|police|all|everyone|everybody)\b)/g],
  [/\b(attend(?:ed|s|ing)?) (?:in|at|to)(?= (?:the|a|an|this|that) (?:meeting|programme|camp|function|event|ceremony|rally|workshop|seminar)\b)/g],
  [/\b(discussed|described|mentioned) about\b/g],
  [/\b(demanded) for\b/g],
  [/\b(enter(?:ed|s|ing)?) (?:into|inside)(?= (?:many|some|several|two|three|our|houses)\b)/g],
  [/\b(entered) inside(?=[.,]| (?:and|through|by)\b)/g],
  [/\b(return(?:ed|ing)?|go|going|went|came|come|coming|reached|reach) to(?= home\b)/g],
  [/\b(flee|fled) away\b/g],
  [/\b(went|came|go|come|rushed) to(?= (?:there|here)\b)/g],
];
const PREP_PAIRS = [
  [/\bmet (an? (?:\w+ )?accident)\b/g, (m) => `met with ${m[1]}`],
  [/\badmitted (?:in|at|into)(?= (?:the |a |an )?(?:\w+ ){0,3}(?:hospital|nursing home|health centre))/gi, () => 'admitted to'],
  [/\bcollided (?:to|on|into|against)\b/g, () => 'collided with'],
  [/\bbetween (\d[\d.:]*(?: [ap]\.m\.)?) to\b/g, (m) => `between ${m[1]} and`],
  [/\bparticipated (?:on|at|to)\b/g, () => 'participated in'],
  [/\btook part (?:on|at|to)\b/g, () => 'took part in'],
  [/\bin (?=(?:a )?(?:very )?(?:high|full|great|top) speed\b)/g, () => 'at '],
  [/\bdashed (?=(?:the|a|an|his|their) (?!hopes?\b))/g, () => 'dashed into '],
  [/\blistened (?=(?:the|their|his|her|him|them|our|my|all) ?)/g, () => 'listened to '],
  [/\bsearching (him|her|them)\b/g, (m) => `searching for ${m[1]}`],
  [/\bexplained (him|her|me|us|them)(?= (?:how|that|about|the|why|what)\b)/g, (m) => `explained to ${m[1]}`],
  [/\baware about\b/g, () => 'aware of'],
  [/\b(distributed [^.!?]{0,40})between (?=the (?:poor |affected )?(?:families|villagers|people|students|children|victims))/g, (m) => `${m[1]}among `],
];

/** [pattern, right words (text or function), message, category, concept] */
const TABLE = [
  [/\binformed the (matter|incident|news|accident) to\b/gi, (m) => `reported the ${m[1]} to`, 'phrase', 'vocabulary', 'usage.collocations'],
  [/\bthanked to\b/gi, 'thanked', 'noPrep', 'preposition', 'prep.no_preposition'],
  [/\b(requested) for(?= (?:a|an|the|two|three|four|some|more|help|your)\b)/gi, (m) => m[1], 'noPrep', 'preposition', 'prep.no_preposition'],
  [/\b(consider(?:ed|ing|s)?) about\b/gi, (m) => m[1], 'noPrep', 'preposition', 'prep.no_preposition'],
  [/\bentered (?:into|in)(?= (?:the|a|an|his|her|their|our)\b(?! (?:agreement|contract|deal|competition)))/gi, 'entered', 'noPrep', 'preposition', 'prep.no_preposition'],
  [/\b(attend(?:ed|ing|s)?) to(?= (?:school|college|classes)\b)/gi, (m) => m[1], 'noPrep', 'preposition', 'prep.no_preposition'],
  [/\b(board(?:ed|ing)?) (?:in|into|on)(?= (?:the|a) (?:train|bus|ship|plane|boat|ferry)\b)/gi, (m) => m[1], 'noPrep', 'preposition', 'prep.no_preposition'],
  [/\battention (?:on|in|at)(?= the\b)/gi, 'attention to', 'prep', 'preposition', 'prep.noun'],
  [/\bin presence of\b/gi, 'in the presence of', 'phrase', 'article', 'article.the_uses'],
  [/\bfor searching (?:of|for)\b/gi, 'in search of', 'phrase', 'preposition', 'prep.noun'],
  [/\b(for|in|during|over|within) (next|last|past)(?= (?:two|three|four|five|six|seven|eight|nine|ten|few|\d+|several)\b)/gi, (m) => `${m[1]} the ${m[2]}`, 'the', 'article', 'article.the_uses'],
  [/\b(than|about|over|nearly|around|almost) (hundred|thousand|lakh|dozen)\b/gi, (m) => `${m[1]} a ${m[2]}`, 'article', 'article', 'article.a_an_sound'],
  [/\blisten(ed|ing|s)?(?= (?:such|this|these|music|songs)\b)/gi, (m) => `${m[0]} to`, 'prep', 'preposition', 'prep.verb'],
  [/\bthe sell\b/gi, 'the sale', 'word', 'vocabulary', 'usage.word_forms'],
  [/\b(an|the|this) incidence\b(?! of)/gi, (m) => `${m[1]} incident`, 'word', 'vocabulary', 'confuse.lookalike'],
  [/\b(wash(?:ing|ed)?|wear(?:ing)?|wore|old|new|warm|dirty|wet|their|his|her) cloths\b/gi, (m) => `${m[1]} clothes`, 'word', 'spelling', 'confuse.lookalike'],
  [/\b(boy|girl|man|woman|person|student|porter|driver|villager|shopkeeper|farmer|villages?) name (?=[A-Z])/g, (m) => `${m[1]} named `, 'phrase', 'grammar', 'nonfinite.participle'],
  [/\b(two|three|four|five|six|seven|eight|nine|ten|many|several|some|\d\d*) woman\b/gi, (m) => (m[1] === '1' ? null : `${m[1]} women`), 'plural', 'grammar', 'number.irregular_plural'],
  [/\b(was|were) return(?= (?:from|to|home)\b)/gi, (m) => `${m[1]} returning`, 'continuous', 'tense', 'tense.past_continuous'],
  [/\bbeen (increase|decrease)\b/gi, (m) => `been ${m[1]}d`, 'passive', 'grammar', 'voice.basics'],
  [/\b(bleed(?:ing|s)?|bled|rain(?:ed|ing)|breath(?:ed|ing)) (?:very )?heavy\b/gi, (m) => m[0].replace(/heavy/i, 'heavily'), 'adverb', 'grammar', 'adj.vs_adverb'],
  [/\bI requested you to\b/g, 'I request you to', 'phrase', 'tense', 'letter.formal'],
  [/\b(?:the|killed|caught|dead) fishes\b/gi, (m) => m[0].replace(/fishes/i, 'fish'), 'people', 'grammar', 'number.irregular_plural'],
  [/\bon (floor|ground|roof|road|river bank|roadside)\b(?=[.,]| (?:and|when|because|after|near|for|with|in|at)\b)/gi, (m) => `on the ${m[1]}`, 'the', 'article', 'article.the_specific'],
  [/\b(in|on) (next|every|this|last) (week|month|year|day|morning|evening|afternoon|night|sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/gi, (m) => `${m[2]} ${m[3]}`, 'nextDay', 'preposition', 'prep.time_in_on_at'],
  [/\b(will|would|may|might|should|could)( not)? able\b/gi, (m) => `${m[1]}${m[2] || ''} be able`, 'able', 'grammar', 'modal.can_could'],
  [/\brequest to (you|him|her|them|the (?:police|authorities|people|driver))\b/gi, (m) => `request ${m[1]}`, 'noPrep', 'preposition', 'prep.no_preposition'],
  [/\bvery much (happy|sad|good|bad|angry|afraid|tired|glad|important|useful|helpful|crowded|old|poor)\b/gi, (m) => `very ${m[1]}`, 'adverb', 'grammar', 'adv.degree_too_enough'],
  [/\b(great|heavy|big|huge) lost\b/gi, (m) => `${m[1]} loss`, 'loss', 'spelling', 'confuse.lookalike'],
  [/\b(tak(?:e|es|ing|en)|took|had) (bath|loan|photo|selfie)\b(?! \w+s\b)/gi, (m) => `${m[1]} a ${m[2]}`, 'article', 'article', 'article.a_an_sound'],
  [/\b(sent|went|ran|came|rushed|taken|reached|returned|return) to home\b/gi, (m) => `${m[1]} home`, 'noPrep', 'preposition', 'prep.no_preposition'],
  [/\b(phoned|telephoned|guided?|helped|answered|obeyed|ordered|visited|contacted|approached|rescued|saved|warned) to(?= (?:the|a|an|your|our|his|her|him|them|us|me|all)\b)/gi, (m) => m[1], 'noPrep', 'preposition', 'prep.no_preposition'],
  [new RegExp(`\\b(${'two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|several|\\d+'}) (hundred|thousand|lakh|crore)s\\b(?! of)`, 'gi'), (m) => `${m[1]} ${m[2]}`, 'phrase', 'grammar', 'number.plural_after_number'],
  [/\bmid night\b/gi, 'midnight', 'spelling', 'spelling', 'spell.exam_list'],
  [/\bout (?:from|off) danger\b/gi, 'out of danger', 'phrase', 'preposition', 'prep.confusing_pairs'],
  [/\b(behaved|spoke|talked|treated \w+) (?:very )?(rude|bad|polite|kind|rough|proper)\b(?=[.,]| (?:with|to|and)\b)/gi, (m) => m[0].replace(/\w+$/, (w) => `${w}ly`), 'adverb', 'grammar', 'adj.vs_adverb'],
  [/\b(passed off|pass off|ended|held|went on|completed|finished|conducted) (peaceful|smooth|successful|proper)\b(?=[.,]| (?:and|at|in|on)\b)/gi, (m) => `${m[1]} ${m[2]}ly`, 'adverb', 'grammar', 'adj.vs_adverb'],
  [/\b(enjoy(?:ed|s)?|avoid(?:ed|s)?|finish(?:ed|es)?) to ([a-z]+)\b/gi, (m) => (FORMS.has(m[2].toLowerCase()) || ['talk', 'read', 'dance'].includes(m[2]) ? `${m[1]} ${ing(m[2].toLowerCase())}` : null), 'prepIng', 'grammar', 'nonfinite.verb_patterns'],
  [/\b(was|were) ([a-z]+ing)(?= (?:[a-z]+ ){0,5}since (?:morning|noon|yesterday|evening|last|\d|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b)/gi, (m) => `had been ${m[2]}`, 'sinceNow', 'tense', 'tense.past_perfect_continuous'],
  [/\b(lightning|thunder|bus|truck|car|he) stroke (?=(?:it|him|her|the|a|them)\b)/gi, (m) => `${m[1]} struck `, 'word', 'vocabulary', 'confuse.lookalike'],
  [/\bbe (increase|decrease|improve)\b/gi, (m) => `be ${m[1].replace(/e$/, '')}ed`, 'passive', 'grammar', 'voice.modals'],
  [/\b(concentrate[ds]?) (?:in|at|to)\b/gi, (m) => `${m[1]} on`, 'prep', 'preposition', 'prep.verb'],
  [/\bno any\b/gi, 'no', 'phrase', 'grammar', 'neg.no_not_never'],
  [/\bdivided in(?= (?:two|three|four|five|six|\d+|small|different|groups?|teams?)\b)/gi, 'divided into', 'prep', 'preposition', 'prep.verb'],
  [/\bin large number\b/gi, 'in large numbers', 'phrase', 'grammar', 'number.plural_s_es'],
  [/\b(made|lodged|filed) (announcement|complaint|speech|request|appeal|case|diary)\b(?=[.,]| (?:to|at|in|with|against|about|and|on|for)\b)/gi, (m) => `${m[1]} ${/^a/i.test(m[2]) ? 'an' : 'a'} ${m[2]}`, 'article', 'article', 'article.a_an_sound'],
  [/\b(?:the|two|three|four|many|some) (injureds|deads|poors|olds)\b/gi, (m) => m[0].slice(0, -1), 'people', 'grammar', 'adj.position_kinds'],
  [/\bhardwork\b/gi, 'hard work', 'spelling', 'spelling', 'spell.exam_list'],
  [/\b(in|into|from|with|before) there (eyes|hands|faces|bodies|heads|houses|minds|pockets|bags)\b/gi, (m) => `${m[1]} their ${m[2]}`, 'their', 'spelling', 'confuse.homophones'],
  [/\bby foot\b/gi, 'on foot', 'phrase', 'preposition', 'prep.by_with_about'],
  [/\bat free of cost\b/gi, 'free of cost', 'phrase', 'preposition', 'prep.confusing_pairs'],
  [/\bon (urgent|regular|daily|voluntary|temporary|permanent|emergency) basis\b/gi, (m) => `on ${/^[aeiou]/i.test(m[1]) ? 'an' : 'a'} ${m[1]} basis`, 'phrase', 'article', 'article.a_an_sound'],
  [/\bin this reason\b/gi, 'for this reason', 'phrase', 'preposition', 'prep.confusing_pairs'],
  [/\bby the help of\b/gi, 'with the help of', 'phrase', 'preposition', 'prep.by_with_about'],
  [/\bdespite of\b/gi, 'despite', 'noPrep', 'preposition', 'prep.no_preposition'],
  [/\ba lots of\b/gi, 'a lot of', 'phrase', 'grammar', 'number.plural_after_number'],
  [/\bin the spot\b/gi, 'at the spot', 'phrase', 'preposition', 'prep.place_basic'],
  [/\bat the night\b(?! of)/gi, 'at night', 'phrase', 'preposition', 'prep.time_in_on_at'],
  [/\bjumped in(?= (?:the|a) (?:sea|river|water|pond|canal|lake|well)\b)/gi, 'jumped into', 'phrase', 'preposition', 'prep.movement'],
  [/\b(pulled|took|brought|carried|picked|threw|drove|handed) (out|up|away|back|off|down) (it|them|him|her)\b(?! (?:house|home|bag|phone|son|daughter|child|husband))/gi, (m) => `${m[1]} ${m[3]} ${m[2]}`, 'phrase', 'word_order', 'phrasal.separable'],
  [/\b(suffer(?:ed|ing|s)?) (?:by|with|in)(?= )/gi, (m) => `${m[1]} from`, 'prep', 'preposition', 'prep.verb'],
  [/\b(depend(?:s|ed)?) (?:in|of|to|at)(?= )/gi, (m) => `${m[1]} on`, 'prep', 'preposition', 'prep.verb'],
  [/\b(consist(?:s|ed)?) (?:by|with|to)(?= )/gi, (m) => `${m[1]} of`, 'prep', 'preposition', 'prep.verb'],
  [/\b(afraid|frightened) (?:from|to the)(?= )/gi, (m) => `${m[1]} of${/the$/i.test(m[0]) ? ' the' : ''}`, 'prep', 'preposition', 'prep.adjective'],
  [/\bresponsible (?:of|to)(?= (?:the|this|that) (?:accident|fire|incident|loss|damage|theft|problem))/gi, 'responsible for', 'prep', 'preposition', 'prep.adjective'],
  [/\binterested (?:to|on|for)(?= )/gi, 'interested in', 'prep', 'preposition', 'prep.adjective'],
  [/\barrived to\b/gi, 'arrived at', 'prep', 'preposition', 'prep.verb'],
  [/\bcrashed (?:to|on|with)(?= (?:a|an|the) )/gi, 'crashed into', 'prep', 'preposition', 'prep.verb'],
  [/\bhit (?:to|with|on)(?= (?:a|an|the) (?:tree|pole|bus|car|truck|lorry|wall|motorcycle|bike|post|divider|shop|house|man|boy|girl|woman|cyclist))/gi, 'hit', 'noPrep', 'preposition', 'prep.no_preposition'],
  [/\bbelongs? from\b/gi, (m) => `${m[0].split(' ')[0]} to`, 'prep', 'preposition', 'prep.verb'],
  [/\bprevented? ([a-z]+(?: [a-z]+)?) to\b/gi, (m) => m[0].replace(/to$/i, 'from'), 'prep', 'preposition', 'prep.verb'],
  [/\baccused for\b/gi, 'accused of', 'prep', 'preposition', 'prep.verb'],
  [/\b(?:since|from)(?: the)? (?:last|past) (two|three|four|five|six|seven|eight|nine|ten|\d+|few|many|several)\b/gi, (m) => `for the last ${m[1]}`, 'since2', 'preposition', 'tense.since_for'],
  [/\bspecially(?= (?:when|for|in|the|during|if|at)\b)/gi, 'especially', 'word', 'vocabulary', 'confuse.lookalike'],
  [/\b(?:a|the|his|her|my|written|this|their|lodged|filed|any) (complain)\b(?! (?:about|that))/gi, (m) => m[0].replace(/complain$/i, 'complaint'), 'word', 'spelling', 'confuse.lookalike'],
  [/\b(badly|worst|the|most) (effected)\b/gi, (m) => `${m[1]} affected`, 'word', 'spelling', 'confuse.lookalike'],
  [/\bto advice\b/gi, 'to advise', 'word', 'spelling', 'confuse.lookalike'],
  [/\bto loose\b/gi, 'to lose', 'word', 'spelling', 'confuse.lookalike'],
  [/\b(was|were) death\b/gi, 'died', 'word', 'vocabulary', 'confuse.lookalike'],
  [/\b(more|better|worse|less|fewer|bigger|smaller|faster|higher|longer|older|earlier|later) then(?= (?:the|a|an|\d+|one|two|three|four|five|ten|fifty|hundred|before|any|he|she|they|we|I)\b)/gi, (m) => `${m[1]} than`, 'word', 'spelling', 'confuse.lookalike'],
  [/\bto (?=(?:late|much)\b(?! of the))(?<!\b(?:due|according|thanks|owing|up) to )/gi, 'too ', 'word', 'spelling', 'confuse.homophones'],
  [/\btheir (was|were|is|are)\b/gi, (m) => `there ${m[1]}`, 'word', 'spelling', 'confuse.homophones'],
  [/\bits (a|an|the|very|not)\b/gi, (m) => `it's ${m[1]}`, 'word', 'spelling', 'confuse.homophones'],
  [/\b(some|every|any|no) body\b/gi, (m) => `${m[1]}body`, 'spelling', 'spelling', 'spell.exam_list'],
  [/\b(?:very )?fastly\b/gi, (m) => m[0].replace(/fastly/i, 'fast'), 'adverb', 'grammar', 'adv.confusing_pairs'],
  [/\b(driv(?:e|es|ing)|drove|rid(?:e|es|ing)|rode|ran|running) (very |so |too )?(rash|careless|reckless|dangerous|slow|quick|sudden)\b(?= *(?:[.,;]|and|on|in|at|when|through|along|$))/gim, (m) => `${m[1]} ${m[2] || ''}${m[3]}ly`, 'adverb', 'grammar', 'adj.vs_adverb'],
  [/\bmuch (people|persons|villagers|students|passengers|problems|houses|shops|trees|accidents)\b/gi, (m) => `many ${m[1]}`, 'much', 'grammar', 'noun.countable_uncountable'],
  [/\bmany (information|water|money|damage|help|food|traffic|rain|smoke|blood|crowd|loss)\b(?! \w+s\b)/gi, (m) => `much ${m[1]}`, 'much', 'grammar', 'noun.countable_uncountable'],
  [/\b(?<!\b(?:do|does|did|will|would|can|could|should|must|may|might|let|make|if|though|wish) )(everyone|everybody|someone|somebody|nobody|no one|anyone|anybody|everything|nothing) (were|are|have)\b(?<!\b(?:if|as if|as though|wish) \w+ were)/gi, (m) => `${m[1]} ${{ were: 'was', are: 'is', have: 'has' }[m[2].toLowerCase()]}`, 'oneBody', 'sva', 'sva.indefinite_collective'],
  [/\bthe number of (?:[a-z]+ )?[a-z]+ (are|were|have)\b/gi, (m) => m[0].replace(/\w+$/, (w) => ({ were: 'was', are: 'is', have: 'has' }[w.toLowerCase()])), 'number', 'sva', 'sva2.number_proportion'],
  [/(?:^|[.!?\n] ?|(?<!\b(?:and|of|or) )\bthe )(water|rain|news|information|food|money|smoke|electricity|traffic) (were|are|have)\b/gi, (m) => m[0].replace(/\w+$/, (w) => ({ were: 'was', are: 'is', have: 'has' }[w.toLowerCase()])), 'singularVerb', 'sva', 'sva2.collective_uncountable'],
  [/\b(called|informed|phoned|and|by|from|when|then|but) fire brigade\b/gi, (m) => `${m[1]} the fire brigade`, 'fireBrigade', 'article', 'article.the_specific'],
  [/^fire brigade\b(?= (?:came|reached|arrived|was|were|put|brought|took|rushed|has|had))/gim, () => 'The fire brigade', 'fireBrigade', 'article', 'article.the_specific'],
  [/(?<=[.!?] )fire brigade\b(?= (?:came|reached|arrived|was|were|put|brought|took|rushed|has|had))/gi, () => 'The fire brigade', 'fireBrigade', 'article', 'article.the_specific'],
  [/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety) (one|two|three|four|five|six|seven|eight|nine)\b/gi, (m) => `${m[1]}-${m[2]}`, 'hyphen', 'spelling', 'spell.exam_list'],
  [/\b(was|were|is|are) (?:a |an )?((?:great|big|grand|huge|complete) )?(success)\b(?=[.,]| and| for)/gi, (m) => (/ an? /i.test(m[0]) ? null : `${m[1]} a ${m[2] || ''}success`), 'article', 'article', 'article.a_an_sound'],
  [/\b(he|she|I|who) (is|was|am) (student|teacher|farmer|driver|doctor|shopkeeper|labourer|policeman|clerk|nurse|fisherman|worker)\b/gi, (m) => `${m[1]} ${m[2]} a ${m[3]}`, 'article', 'article', 'article.a_an_sound'],
  [/\bthis (passengers|villagers|people|students|shops|houses|problems|accidents|children|trees|roads|incidents)\b/gi, (m) => `these ${m[1]}`, 'plural', 'grammar', 'pronoun.demonstrative_interrogative'],
  [/\b(was|were|is|are|been|being|be) (cause|damage|cover|block|surround|help|control|stop|repair|use|call|release|rescue|search|find|hold)(?= (?:by|in|on|at|and|with|due|from|after|badly)\b|[.,;])(?<!\bthere (?:was|is|were|are) \w+)/gi, (m) => `${m[1]} ${{ find: 'found', hold: 'held', control: 'controlled', stop: 'stopped' }[m[2].toLowerCase()] || (m[2].endsWith('e') ? `${m[2]}d` : `${m[2]}ed`)}`, 'passive', 'grammar', 'voice.basics'],
  [/\b(was|were|is|are) (walk|sleep|sit|swim|cross|shout|wait|travel|try|feel)\b/gi, (m) => `${m[1]} ${{ sit: 'sitting', swim: 'swimming' }[m[2].toLowerCase()] || `${m[2]}ing`}`, 'continuous', 'tense', 'tense.past_continuous'],
  [/\b(started|began|tried|wanted|decided|refused|compelled|forced|ordered|allowed|want|wants|need|needs|refuse|has|have|managed|failed|agreed|able|had|not|asked (?:him|her|them|us|me|people)|requested (?:him|her|them|us|me|people)|advised (?:him|her|them|us|me|people|villagers)) to ((?!bring|sing|ring|king|thing)[a-z]{2,}ing)\b/gi, (m) => { const w = m[2].toLowerCase(); const v = [...FORMS.keys(), 'cry', 'shout', 'use', 'walk', 'drink', 'throw', 'swim', 'work'].find((x) => ing(x) === w || `${x}ing` === w); return v ? `${m[1]} to ${v}` : null; }, 'toV1', 'grammar', 'nonfinite.infinitive'],
];

const PROPER = 'india|indian|bengal|bengali|english|hindi|kolkata|howrah|hooghly|siliguri|darjeeling|jalpaiguri|bankura|purulia|birbhum|murshidabad|malda|nadia|bardhaman|asansol|durgapur|midnapore|haldia|krishnanagar|barasat|bolpur|suri|alipurduar|kalimpong|digha|sundarbans?|ganga';

/** Any regular plural noun the spelling data knows ("services", "girls"), not a verb form or a word that only looks plural. */
const LOOKS_PLURAL = new Set('measles maths kilometers meters liters litres kilos news means thanks series species always perhaps sometimes besides towards afterwards mathematics physics politics economics electronics athletics gymnastics headquarters lots less unless this his its hers ours yours theirs was is has does yes plus gas bus various previous rupees minutes hours days weeks months years metres kilometres others'.split(' '));
const isPlural = (w) => PEOPLE_PLURAL.has(w) && !UNIT.has(SINGULAR.get(w)) || (/[a-z]{3,}[^s]s$/.test(w) && !LOOKS_PLURAL.has(w) && !/(?:us|is|ss)$/.test(w) && w.length >= 5 && !FORMS.has(w.slice(0, -1)) && !FORMS.has(w.slice(0, -2)) && !BY_THIRD.has(w) && !/^(?:tell|give|make|take|look|want|need|like)s$/.test(w));

const quoted = (text) => {
  const spans = [];
  for (const m of text.matchAll(/"[^"]*"|“[^”]*”/g)) spans.push([m.index, m.index + m[0].length]);
  return (i) => spans.some(([a, b]) => i >= a && i < b);
};

/** Verb-s forms that report an event and are hardly ever nouns. */
const EVENT = 'happen occur break come take give arrive die reach catch see tell inform seize lose admit organise begin become bring send make distribute attend inaugurate destroy collect rush injure rescue go run fall kill skid overturn collide extinguish enter snatch steal donate participate conduct call help start stop hit ask burn rob join save receive'.split(' ');
const NOUNISH_S = new Set(['breaks', 'runs', 'falls', 'calls', 'helps', 'starts', 'stops', 'hits', 'burns', 'asks', 'catches', 'rescues', 'gets', 'makes', 'saves', 'joins', 'deaths']);
const EVENT_S = new Map(EVENT.map((v) => [thirdOf(v), v]));
const EVENT_BASE = new Map(EVENT.map((v) => [v, v]));
const pastEvent = (v) => (v === 'hit' ? 'hit' : v === 'burn' ? 'burnt' : v === 'overturn' ? 'overturned' : past(v) || pastOf(v));
const HABIT = /\b(every|usually|often|always|daily|generally|normally|sometimes|regularly|whenever|each (?:day|year|week)|will|if|if the|connects?)\b/i;
const STATIC_SUBJECT = /\b(road|river|lane|canal|railway|bridge|highway|line|path|street|route|train|ferry)$/i;
const NOT_VERB_BEFORE = new Set('a an the this that these those his her its their our my your of in on at by with from for to no some any many several two three four five six and or new local more all'.split(' '));
/** Two-word nouns that end in a word which is also a verb: "his mobile phone", "the bus stand". */
const NOUN_PAIR = /^(?:(?:mobile|smart|cell|his|her) phone|phone call|(?:bus|taxi|cycle|rickshaw|toto|auto|car) stand)$/;
const BARE_AMBIGUOUS = new Set([...ALSO_NOUN, ...'rush visit fall break catch start call help run stop return escape collapse damage crash hit attack cover burn'.split(' ')]);
const BARE = new Set([...FORMS.keys(), 'disperse', 'collapse', 'fight', 'attack', 'shout', 'follow', 'burn'].filter((v) => !['have', 'do', 'hold', 'find', 'control', 'use', 'supply', 'hand', 'shift', 'plant', 'cause', 'wound', 'get', 'repair', 'clean', 'play', 'watch', 'cook', 'search', 'cover', 'block', 'plan', 'wet', 'wait', 'move', 'request', 'release', 'complete', 'happen', 'live', 'get', 'complain', 'gather', 'think', 'say', 'open', 'close', 'clean', 'separate', 'empty', 'water', 'light', 'level', 'fit', 'fine', 'welcome', 'need', 'want', 'hope', 'wish', 'support', 'demand', 'benefit', 'increase', 'decrease', 'remain', 'stay', 'believe', 'understand', 'expect', 'suffer', 'treat', 'know', 'keep', 'stand', 'speak', 'sell', 'eat', 'wear', 'teach', 'pay', 'affect', 'manage', 'maintain', 'neglect', 'ignore', 'travel', 'serve', 'connect', 'record', 'share', 'land', 'board', 'milk', 'end', 'sail', 'float', 'try', 'warn', 'dump', 'waste', 'spoil', 'pollute', 'leak', 'drink'].includes(v)));
/** Words that ask for a bare verb later in the sentence, or that make a present tense right. */
const LICENCE = /\b(?:kindly|to(?! (?:the|a|an|his|her|their|our|this|that|him|them|it|hospital|safety|school|[A-Z]))|will|would|can|cannot|could|may|might|must|shall|should|do|does|did|don't|doesn't|didn't|can't|couldn't|won't|wouldn't|let|lets|make|makes|made|help|helped|saw|seen|see|watch|watched|heard|hear|please|need|demand|demanded|suggested|recommended|requested|request|than|not|if|who|how|what|where|why|often|usually|always|they say|hope|hopes)\b/;
/** "said that banks never ask …": what was said may still be true. */
const REPORTED = /\b(?:say|says|said|told|tell|explained|warned|informed|know|knows|knew|believe|taught|learnt|remember|complained|reported|advised)\b(?: \w+){0,3} that\b/i;
const hasPast = (sentence, except) => PAST_MARK.test(sentence) || [...sentence.matchAll(/\b[a-z]+\b/gi)].some((m) => m.index !== except && (/^(?:was|were)$/i.test(m[0]) || PAST_WORDS.has(m[0].toLowerCase())));
const licensed = (before) => LICENCE.test(before.replace(/[A-Z][a-z']*/, (w) => w.toLowerCase()));
const PAST_MARK = /\b(last (?:night|week|month|year|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|yesterday|\w+ (?:days?|weeks?|hours?|months?) ago)\b/i;
const GROUP = 'they|people|local people|the people|villagers|the villagers|the local people|passengers|the passengers|students|the students|the police|police|firemen|the firemen|firefighters|the firefighters|doctors|the doctors|the thieves|thieves|some people|many people|the volunteers|volunteers|the teachers|we|the residents|residents';

function findMore(text, { past: pastEvents = false } = {}) {
  const out = [];
  const inQuote = quoted(text);
  const keep = (orig, repl) => (repl && /^[A-Z]/.test(orig) ? repl[0].toUpperCase() + repl.slice(1) : repl);
  const add = (key, start, wrong, right, category, concept) => {
    // "started rescue work", "a search party": the word is part of a noun
    if (key === 'pastReport' && /^ (?:work|operations?|teams?|part(?:y|ies)|boats?|measures|camps?)\b/.test(text.slice(start + wrong.length))) return;
    out.push({ start, end: start + wrong.length, wrong, right: keep(wrong, right), category, severity: 'error', concept, ...say(key) });
  };
  const each = (re, fn) => { for (const m of text.matchAll(re)) fn(m); };
  const lastWord = (i) => (text.slice(0, i).match(/([A-Za-z']+)[^A-Za-z']*$/)?.[1] || '').toLowerCase();
  const sentences = [...text.matchAll(/(?:[^.!?\n]|\.(?=\d)|(?<=\b(?:[ap]|a\.m|p\.m|Mr|Mrs|Dr|Rs|St|No))\.)+[.!?]*/g)].map((m) => ({ at: m.index, text: m[0] }));

  each(/\b([A-Za-z]+)\b/g, (m) => {
    const w = m[1].toLowerCase();
    const next = text[m.index + w.length];
    if (UNCOUNTABLE[w]) add('uncountable', m.index, m[1], UNCOUNTABLE[w], 'grammar', 'number.uncountable');
    else if (Object.hasOwn(PLURALS, w) && next !== "'" && next !== '’') add('people', m.index, m[1], PLURALS[w], 'grammar', 'number.irregular_plural');
    else if (/^[a-z]/.test(m[1]) || m.index === 0 || /[.!?\n]\s*$/.test(text.slice(0, m.index))) {
      const right = /^[A-Z]/.test(m[1]) && !Object.hasOwn(MISSPELT, w) ? null : spellingOf(m[1]); // a capital may be a name
      if (right && next !== "'") add('spelling', m.index, m[1], right, 'spelling', 'spell.exam_list');
    }
  });
  each(/\b(an?)\s+(?:(?:important|useful|new|good|secret) )?(information|advice|furniture|equipment|evidence|luggage|news|damage)\b(?! \w*(?:shop|centre|board|channel|paper|reader|control|desk|counter|office|system|kit))/gi, (m) => add('uncountable', m.index, m[1], 'some', 'article', 'number.uncountable'));

  each(new RegExp(`\\b(was|were|is|are)\\s+(${alt(Object.keys(INTRANS))})\\b`, 'gi'), (m) => add('beIntrans', m.index, m[0], INTRANS[m[2].toLowerCase()], 'tense', 'voice.special'));
  each(/\b(was|were|is|are) (?:taken|took|take) place\b/gi, (m) => add('beIntrans', m.index, m[0], 'took place', 'tense', 'voice.special'));
  each(/\b(?:has|have|had) been (happened|occurred|died|arrived)\b/gi, (m) => add('beIntrans', m.index, m[0], m[1].toLowerCase(), 'tense', 'voice.special'));

  const passiveBase = [...FORMS.keys()].filter((v) => !INTRANS[v] && v3(v) !== v && !NOT_PASSIVE.has(v));
  each(new RegExp(`\\b(was|were|been|being|be|is|are)\\s+(?:(?:also|badly|seriously|immediately|soon|later|not|quickly|then|severely|slightly)\\s+)?(${alt(passiveBase)})\\b(?! (?:to|of|the|a) \\w+ing)`, 'gi'), (m) => {
    if (ALSO_NOUN.has(m[2].toLowerCase()) && (!endsNoun(text, m.index + m[0].length) || lastWord(m.index) === 'there')) return;
    const at = m.index + m[0].length - m[2].length;
    const verb = m[2].toLowerCase();
    if (!/^be(en|ing)?$/i.test(m[1]) && new RegExp(`^ (?:the|a|an|his|her|their|him|them|some|${NUMBER})\\b`, 'i').test(text.slice(m.index + m[0].length)) && !['give', 'tell', 'ask', 'teach', 'pay', 'send'].includes(verb)) add('continuous', at, m[2], ing(verb), 'tense', 'tense.past_continuous');
    else add('passive', at, m[2], v3(verb), 'grammar', 'voice.basics');
  });
  const v2 = new Map([...FORMS].filter(([v, [p, q]]) => p !== q && !['go', 'come', 'become'].includes(v)).map(([v, [p]]) => [p, v]));
  each(new RegExp(`\\b(was|were|been|being|be|is|are)\\s+(?:(?:also|badly|soon|later|not|then)\\s+)?(${alt(v2.keys())})\\b`, 'gi'), (m) => add('passive', m.index + m[0].length - m[2].length, m[2], v3(v2.get(m[2].toLowerCase())), 'grammar', 'voice.basics'));
  each(new RegExp(`\\b(have|has|had)\\s+(?:(?:already|also|not|just|never)\\s+)?(${alt(PURE.filter((v) => v3(v) !== v && v !== 'leave'))})\\b`, 'gi'), (m) => add('perfectForm', m.index + m[0].length - m[2].length, m[2], v3(m[2].toLowerCase()), 'tense', 'tense.present_perfect.form'));

  each(new RegExp(`\\b(has|have|had) (${alt([...ALSO_NOUN].filter((v) => FORMS.has(v) && v3(v) !== v && !['do', 'have', 'need', 'want', 'leave', 'wish', 'try'].includes(v)))})(?= (?:the|a|an|their|his|her|our|this|these|him|them)\\b)`, 'gi'), (m) => add('perfectForm', m.index + m[1].length + 1, m[2], v3(m[2].toLowerCase()), 'tense', 'tense.present_perfect.form'));
  each(/\b(badly|seriously|severely|completely|partly|slightly|totally|heavily) (damage|injure|affect|destroy|burn|hurt|wound)\b(?= (?:by|in|and|due|the)\b|[.,;])/gi, (m) => { if (!/\b(?:to|will|can|may|might|could|would|must) $/i.test(text.slice(0, m.index)) && m[2] !== 'hurt') add('passive', m.index + m[1].length + 1, m[2], v3(m[2].toLowerCase()), 'grammar', 'voice.basics'); });
  each(new RegExp(`\\b(has|have|had) (never|already|also|just|not|recently|always) (${alt(v2.keys())})\\b`, 'gi'), (m) => add('perfectForm', m.index + m[0].length - m[3].length, m[3], v3(v2.get(m[3].toLowerCase())), 'tense', 'tense.present_perfect.form'));
  each(/\b(steps?|actions?|decisions?|case|complaints?|measures?) (has|have|had) (taken|made|filed|lodged)\b/gi, (m) => add('passive', m.index + m[1].length + 1, `${m[2]} ${m[3]}`, `${m[2]} been ${m[3]}`, 'grammar', 'voice.basics'));
  const WAS = { was: 'were', is: 'are', has: 'have' };
  const WERE = { were: 'was', are: 'is', have: 'has' };
  each(/\b(police)\s+(was|is|has)\b/gi, (m) => {
    if (/\bof (the )?(local )?$/i.test(text.slice(0, m.index)) || /\b(by|from|to|with) (the )?(local )?$/i.test(text.slice(0, m.index))) return;
    add('policeVerb', m.index + m[0].length - m[2].length, m[2], WAS[m[2].toLowerCase()], 'sva', 'sva.indefinite_collective');
  });
  each(new RegExp(`\\b(${NUMBER}|some|all|these|those|all the)\\s+(?:(?:${ADJ}|other|more|injured|young|local)\\s+)?([a-z]+)\\s+(was|is|has)\\b`, 'gi'), (m) => {
    if (!PEOPLE_PLURAL.has(m[2].toLowerCase()) || UNIT.has(SINGULAR.get(m[2].toLowerCase()))) return;
    if (/\b(of|with|by|for|in|from|and|among|at|to)( the| these| those| about| over)?\s*$/i.test(text.slice(0, m.index)) || m[1] === '1') return;
    add('pluralVerb', m.index + m[0].length - m[3].length, m[3], WAS[m[3].toLowerCase()], 'sva', 'sva.basic');
  });
  each(/(?:^|[.!?]\s+|\n|\b(?:that|but|because|when|then|where) )((?:(?:the|his|her|their|our)\s+)?(?:(?:injured|local|two|three|other|young|poor|stolen)\s+)*([a-z]+)\s+(was|is|has|does|doesn't))\b/gi, (m) => {
    const noun = m[2].toLowerCase();
    if (!PEOPLE_PLURAL.has(noun) || noun === 'people' || UNIT.has(SINGULAR.get(noun))) return;
    add('pluralVerb', m.index + m[0].length - m[3].length, m[3], { ...WAS, does: 'do', "doesn't": "don't" }[m[3].toLowerCase()], 'sva', 'sva.basic');
  });
  each(new RegExp(`(?:^|[.!?]\\s+|\\n|: |\\b(?:that|but|because|when|then|where) )(?:the|a|an|one|his|her|this)\\s+(?:(?:${ADJ}|injured|young)\\s+)*([a-z]+)\\s+(were|are|have)\\b`, 'gi'), (m) => {
    if (!COUNT_SET.has(m[1].toLowerCase()) || ['family', 'team'].includes(m[1].toLowerCase())) return;
    add('singularVerb', m.index + m[0].length - m[2].length, m[2], WERE[m[2].toLowerCase()], 'sva', 'sva.basic');
  });
  each(new RegExp(`\\bthere (was|is) (?:(?:about|over|around|nearly|almost|more than|at least) )?(${NUMBER})\\s+(?:[a-z]+ )?([a-z]+)\\b`, 'gi'), (m) => {
    if (!/s$|people|men|women|children/i.test(m[3]) && !COUNT_SET.has(m[3].toLowerCase())) return;
    if (UNIT.has(SINGULAR.get(m[3].toLowerCase())) || m[2] === '1') return;
    add('thereBe', m.index + 6, m[1], WAS[m[1].toLowerCase()], 'sva', 'sva.there_is_are');
  });
  each(/\bthere (is|was) (?:(?:now|also|still|only) )?(?:(?:long|big|many|small|deep|new|some|no|large|several|other|heavy) )?([a-z]+s)\b/gi, (m) => { if (isPlural(m[2].toLowerCase()) && endsNoun(text, m.index + m[0].length)) add('thereBe', m.index + 6, m[1], WAS[m[1].toLowerCase()], 'sva', 'sva.there_is_are'); });
  each(new RegExp(`(?:^|[.!?]\\s+)(${alt(COUNT.filter((n) => !['youth', 'light', 'people', 'fire', 'police'].includes(n)))}) (have|do|were|are)\\b`, 'gim'), (m) => add('singularVerb', m.index + m[0].length - m[2].length, m[2], { ...WERE, do: 'does' }[m[2].toLowerCase()], 'sva', 'sva.basic'));
  each(/\bthere (were|are) (?:an?|one) (?!few|lot|number|couple|dozen|hundred|thousand|large number|great many)([a-z]+)\b/gi, (m) => add('thereBe', m.index + 6, m[1], WERE[m[1].toLowerCase()], 'sva', 'sva.there_is_are'));

  each(/\bto (went|came|took|gave|saw|wrote|spoke|broke|stole|caught|brought|told|ran|drove|began|held|controlled|stopped|reached|helped|prevented|saved|attended|joined|investigated|received|rescued)\b(?! (?:people|person|persons|men|passengers|families|victims))/gi, (m) => {
    const v = [...FORMS].find(([, [p]]) => p === m[1].toLowerCase())?.[0];
    if (v) add('toV1', m.index + 3, m[1], v, 'grammar', 'nonfinite.infinitive');
  });
  each(/\b(after|before)\s+(reach|reached|hear|heard|receive|arrive|see|saw|inform|take|took|give|gave|come|came|go|went|eat|ate|get|got|find|catch|caught|bring|complete)\b/gi, (m) => {
    const w = m[2].toLowerCase();
    const v = FORMS.has(w) ? w : [...FORMS].find(([, [p]]) => p === w)?.[0] || w;
    add('afterIng', m.index + m[0].length - m[2].length, m[2], ing(v), 'grammar', 'nonfinite.gerund');
  });

  each(new RegExp(`\\b(before|after) (${alt(['drink', 'eat', ...PURE.filter((v) => !['light', 'water', 'dance'].includes(v))])})(?= (?:the|a|an|it|them|him|her|his|their|any|this)\\b)`, 'gi'), (m) => add('afterIng', m.index + m[0].length - m[2].length, m[2], ing(m[2].toLowerCase()), 'grammar', 'nonfinite.gerund'));
  each(/\b(?:one|two|three|most|some|many|several|all) of (?:the|his|her|their|our|my|these|those) (?:[a-z]+ )?([a-z]+)\b/gi, (m) => {
    const n = m[1].toLowerCase();
    if (!COUNT_SET.has(n) || !endsNoun(text, m.index + m[0].length)) return;
    add('oneOf', m.index + m[0].length - m[1].length, m[1], pluralOf(n), 'grammar', 'number.plural_after_number');
  });
  each(/\b(?:every|each|a|an) ([a-z]+)\b/gi, (m) => {
    const one = SINGULAR.get(m[1].toLowerCase());
    if (one && endsNoun(text, m.index + m[0].length)) add('every', m.index + m[0].length - m[1].length, m[1], one, 'grammar', 'number.plural_after_number');
  });
  each(new RegExp(`\\b(${NUMBER}|these|those|some|various|different|all the|lots? of|hundreds of|thousands of|dozens of)\\s+(?:(?:${ADJ}|injured|young|other|more|poor|mobile)\\s+)?([a-z]+)\\b`, 'gi'), (m) => {
    const n = m[2].toLowerCase();
    if (!COUNT_SET.has(n) || m[1] === '1' || (m[1].toLowerCase() === 'some' && !['passenger', 'villager', 'student', 'volunteer', 'shopkeeper', 'neighbour'].includes(n))) return;
    if (!endsNoun(text, m.index + m[0].length)) return; // "two school buses", "a two hour long"
    if (UNIT.has(n) && ['a', 'the', 'this', 'an', 'his', 'her'].includes(lastWord(m.index))) return;
    if (/[\d.:,/]$/.test(text.slice(0, m.index))) return;
    add('plural', m.index + m[0].length - m[2].length, m[2], pluralOf(n), 'grammar', 'number.plural_after_number');
  });

  // number + word + (function word or full stop): that word is a noun, and it must be plural.
  each(new RegExp(`\\b(${NUMBER}|these|various|among|both|hundred|thousand|some other)\\s+(?:(?:${ADJ}|injured|young|other|more|poor|electric|mobile)\\s+)?([a-z]{3,})\\b`, 'g'), (m) => {
    const n = m[2];
    const digit = /^\d/.test(m[1]);
    if (!endsNoun(text, m.index + m[0].length) || COUNT_SET.has(n) || SMALL_WORDS.has(n) || /(?:s|ed|ly|ing|en|men|ple|teen|ty|al|ous|ful|able|ible|ive|ic|ish|less|est)$/.test(n) || UNCOUNT.has(n)) return;
    if (m[1] === '1' || (digit && /(?:[\d.:,/]|\b(?:no|class|ward|page|room|nh|flat|section|number)\.?\s)$/i.test(text.slice(0, m.index)))) return;
    if (n === 'helpline' || (FORMS.has(n) && !ALSO_NOUN.has(n))) return; // "the 1930 helpline"
    add('plural', m.index + m[0].length - n.length, n, pluralOf(n), 'grammar', 'number.plural_after_number');
  });
  each(/\bamong ([a-z]+)\b/gi, (m) => { if (COUNT_SET.has(m[1]) && endsNoun(text, m.index + m[0].length)) add('plural', m.index + 6, m[1], pluralOf(m[1]), 'grammar', 'number.plural_s_es'); });
  each(/\b((?:\d+|one|two|three|four|five|six|seven|ten|several|many) )(time)\b(?= (?:every|a|in|each|and|before|during)\b|[.,])/gi, (m) => { if (!/^(?:1|one) $/i.test(m[1]) && !/\bor (?:\w+ )?$/i.test('')) add('plural', m.index + m[1].length, m[2], 'times', 'grammar', 'number.plural_after_number'); });
  each(/\b(?:much|so much|too much) ([a-z]{3,}[a-rt-z]s)\b/gi, (m) => { if (!/^(?:news|this|his|its|always|politics|sometimes|perhaps|less|was|has)$/i.test(m[1])) add('much', m.index + m[0].length - m[1].length - 5, 'much', 'many', 'grammar', 'noun.countable_uncountable'); });

  // modal / did + V2: "should checked", "did not repaired"
  each(new RegExp(`\\b(can|could|will|would|shall|should|may|might|must|cannot|can't|couldn't|did|didn't|did not|does not|do not|doesn't|don't)(?: not| never| also)? ([a-z]+)\\b`, 'gi'), (m) => {
    const v = BY_PAST.get(m[2].toLowerCase());
    if (!v || FORMS.has(m[2].toLowerCase()) || SAME.has(v)) return;
    add('modalV1', m.index + m[0].length - m[2].length, m[2], v, 'grammar', /^d/i.test(m[1]) ? 'tense.past_simple.did_v1' : 'aux.helping_vs_main');
  });
  // he / she / it + V1
  each(/\b(he|she|it) (?:(?:then|also|suddenly|immediately|always|never|often|usually|sometimes) )?([a-z]+)\b/gi, (m) => {
    const w = m[2].toLowerCase();
    if (!FORMS.has(w) || SAME.has(w) || ['need', 'come'].includes(w) && /^\s*(?:No sooner|need)/i.test(text.slice(0, m.index).split(/[.!?\n]/).pop() || '') || w === 'need' || w === 'fell' || w === 'found' || licensed((text.slice(0, m.index).split(/[.!?\n]/).pop() || ''))) return;
    const start = m.index + m[0].length - m[2].length;
    if (pastEvents) add('pastReport', start, m[2], past(w), 'tense', 'tense.consistency');
    else add('thirdS', start, m[2], thirdOf(w), 'sva', 'tense.present_simple.third_person_s');
  });
  // plural noun + V-s: "some shops throws"
  each(/(?<=\b([a-z]+) )([a-z]+s)\b/gi, (m) => {
    const v = BY_THIRD.get(m[2].toLowerCase());
    if (!v || !PEOPLE_PLURAL.has(m[1].toLowerCase()) || UNIT.has(SINGULAR.get(m[1].toLowerCase())) || (ALSO_NOUN.has(v) && !/^ (?:the|a|an|their|his|her|it|them|him|to|that|very|at)\b/.test(text.slice(m.index + m[0].length)))) return;
    if (v === 'do' && /\bhow many\b/i.test(text)) return;
    if (/\b(?:of|in|on|at|for|with|by|from|to|near|inside|outside|between|among|who|which|[a-z]+ing)\b[^,]*$/i.test(text.slice(Math.max(0, m.index - 60), m.index).split(/[.!?\n]/).pop())) return;
    add('pluralS', m.index + m[0].length - m[2].length, m[2], v, 'sva', 'sva.basic');
  });
  each(/\b(?<!\bone of (?:the|those|these) )(man|woman|boy|girl|person|driver|student|child|anyone|everyone) who ([a-z]+)\b/gi, (m) => { if (FORMS.has(m[2]) && !SAME.has(m[2]) && m[2] !== 'fell') add('thirdS', m.index + m[0].length - m[2].length, m[2], thirdOf(m[2]), 'sva', 'tense.present_simple.third_person_s'); });
  // singular "the X" + always + V1
  each(/\b(?:the|our|my|his|her|this|a) ([a-z]+) (?:always|usually|often|never) ([a-z]+)\b/gi, (m) => { if (COUNT_SET.has(m[1].toLowerCase()) && FORMS.has(m[2]) && !SAME.has(m[2])) add('thirdS', m.index + m[0].length - m[2].length, m[2], thirdOf(m[2]), 'sva', 'tense.present_simple.third_person_s'); });
  each(/\b(?:condition|number|price|cause|name|owner|body|roof|behaviour|colour|aim|purpose|result|leader|quality|main (?:cause|reason|problem)) of (?:the|a|this|our|these|those) [a-z]+ (are|were|have)\b/gi, (m) => { if (!/\band (?:the )?$/i.test(text.slice(0, m.index))) add('singularVerb', m.index + m[0].length - m[1].length, m[1], WERE[m[1].toLowerCase()], 'sva', 'sva2.long_subject'); });
  each(/\b(?:most|many|some|all|both) of whom (was|is|has|does)\b/gi, (m) => add('pluralVerb', m.index + m[0].length - m[1].length, m[1], { ...WAS, does: 'do' }[m[1].toLowerCase()], 'sva', 'sva.basic'));
  each(/\b(was|were|is|are) been\b/gi, (m) => add('perfectForm', m.index, m[0], `${m[1]} being`, 'tense', 'voice.tenses'));
  each(/\b(as soon as|until|till|unless) (I|you|we|they|he|she|it|the [a-z]+) will ([a-z]+)\b/gi, (m) => add('noWill', m.index + m[0].length - m[3].length - 5, `will ${m[3]}`, /^(?:he|she|it|the)/i.test(m[2]) && !/s$/i.test(m[2]) ? (m[3] === 'be' ? 'is' : thirdOf(m[3])) : m[3] === 'be' ? 'are' : m[3], 'tense', 'tense.no_will_after_if'));
  each(new RegExp(`\\b([a-z]+) (begun)\\b`, 'gi'), (m) => { if (!/\b(?:has|have|had|be|been|was|were|having)\b/i.test(text.slice(Math.max(0, m.index - 25), m.index + m[1].length))) add('v2', m.index + m[0].length - 5, m[2], 'began', 'tense', 'verb.irregular_forms'); });
  // a place without the: "fell into pond", "to police station"
  each(/\b(into|in|to|at|from|near|inside|behind|beside) ((?:(?:nearby|local|nearest|police|post|railway|bus) )?(?:(?:(?:district|block|municipal|municipality|panchayat|local|primary) )?(?:office|health centre|hospital office)|pond|river|canal|well|drain|ditch|police station|police office|post office|railway station|bus stand|market|laboratory|playground|field|spot|village|forest|dark|road|crossing|shop|building|panchayat office|ghat|coast|bridge))\b/gi, (m) => {
    if (/^(?:to |in |at |from )office$/i.test(m[0]) || !endsNoun(text, m.index + m[0].length) || /\bfrom village to\b|\bin well\b|^(?:to|from) market$/i.test(m[0]) || /^ and [a-z]+(?:s|ed)?\b/.test(text.slice(m.index + m[0].length)) && /market|village|road/i.test(m[2])) return;
    if (/^(?:well|spot)$/i.test(m[2]) && /^(?:in|at)$/i.test(m[1]) && m[2].toLowerCase() === 'well') return;
    add('the', m.index + m[1].length + 1, m[2], `the ${m[2]}`, 'article', 'article.the_specific');
  });
  each(/\b(?:fell|fallen|jumped|jump|fall|pushed|thrown|threw) (?:down )?into (water|sea|mud|hole|ditch|tank)\b/gi, (m) => add('the', m.index + m[0].length - m[1].length, m[1], `the ${m[1]}`, 'article', 'article.the_specific'));
  each(/\bwithout ([a-z]+)\b/gi, (m) => { const n = m[1].toLowerCase(); if ((COUNT_SET.has(n) || ['refrigerator', 'roof', 'teacher', 'gate', 'reason'].includes(n)) && !['class', 'help', 'admission', 'exam', 'result', 'stone'].includes(n) && endsNoun(text, m.index + m[0].length)) add('article', m.index + 8, m[1], `${/^[aeio]/.test(n) ? 'an' : 'a'} ${m[1]}`, 'article', 'article.a_an_sound'); });
  each(/\bit's ([a-z]+)\b/gi, (m) => { const n = m[1].toLowerCase(); if ((COUNT_SET.has(n) || SINGULAR.has(n)) && !UNIT.has(SINGULAR.get(n) || n)) add('its', m.index, m[0].slice(0, 4), 'its', 'spelling', 'punct.apostrophe'); });

  each(new RegExp(`\\b(in|at) (?=(?:the )?\\d{1,2}(?:st|nd|rd|th)?(?: of)? (?:${MONTH}|march|may)\\b)`, 'gi'), (m) => add('dateOn', m.index, m[1], 'on', 'preposition', 'prep.time_in_on_at'));
  each(new RegExp(`\\bat (?=(?:last )?(?:${DAY})\\b)`, 'gi'), (m) => add('dateOn', m.index, 'at', 'on', 'preposition', 'prep.time_in_on_at'));
  each(/\b(in|on) (?=(?:about |around )?\d{1,2}(?:[.:]\d\d)? ?(?:a\.?m\b|p\.?m\b|o'clock))/gi, (m) => add('dateOn', m.index, m[1], 'at', 'preposition', 'prep.time_in_on_at'));
  each(new RegExp(`\\b(on|at) (?=(?:${MONTH})\\b(?! \\d))`, 'gi'), (m) => add('dateOn', m.index, m[1], 'in', 'preposition', 'prep.time_in_on_at'));
  each(/\b(on|at|in) (?=(?:last (?:night|monday|tuesday|wednesday|thursday|friday|saturday|sunday|week)|yesterday)\b)/gi, (m) => { if (!/\b(looked|based|arrived) $/i.test(text.slice(0, m.index))) add('dateOn', m.index, `${m[1]} ${text.slice(m.index + m[0].length).match(/^(last|yesterday)/i)[1]}`, text.slice(m.index + m[0].length).match(/^(last|yesterday)/i)[1], 'preposition', 'prep.time_in_on_at'); });
  each(/\b(?:at|on|in) (morning|afternoon|evening)\b/gi, (m) => add('dayPart', m.index, m[0], `in the ${m[1].toLowerCase()}`, 'preposition', 'prep.time_in_on_at'));
  each(/\bat the (morning|afternoon|evening)\b/gi, (m) => add('dayPart', m.index, m[0], `in the ${m[1].toLowerCase()}`, 'preposition', 'prep.time_in_on_at'));
  each(/\b(?:in|on) night\b/gi, (m) => add('dayPart', m.index, m[0], 'at night', 'preposition', 'prep.time_in_on_at'));

  each(/\b(?:was|were) (attended|participated|demanded|thanked|helped|requested|reached|joined|visited|donated|entered|received|collected|discussed|arrived|decided|started|tried|wanted|depended|belonged|consisted)(?= (?:on|of|the|a|an|blood|in the|at the|to|many|some|his|her|their)\b)/gi, (m) => {
    if (/started|decided/i.test(m[1]) && !/^ to /.test(text.slice(m.index + m[0].length))) return;
    if (/received|collected|entered|discussed|visited/i.test(m[1]) && /^ (?:in|at|to)\b/.test(text.slice(m.index + m[0].length))) return;
    if (/decided|started|wanted/i.test(m[1]) && /\bit (?:was)?\s*$/i.test(text.slice(0, m.index))) return;
    add('extraBe', m.index, m[0], m[1].toLowerCase(), 'grammar', 'voice.basics');
  });
  each(/\b(is|are)\b([^.!?\n]{1,60}?)\b(?:since (?:yesterday|last|morning|\d|january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|for the (?:last|past))\b/gi, (m) => {
    if (/\b(?:been|has|have|had|was|were|that|which|who|but|and|said)\b/i.test(m[2]) || /\bit $/i.test(text.slice(0, m.index))) return;
    add('sinceNow', m.index, m[1], m[1].toLowerCase() === 'is' ? 'has been' : 'have been', 'tense', 'tense.present_perfect_continuous');
  });
  each(new RegExp(`\\b(has|have) been [a-z]+\\b(?=[^.!?\\n]{0,60}\\bon (?:the (?:night|morning|evening) of )?\\d{1,2} (?:${MONTH}|march|may)\\b)`, 'gi'), (m) => {
    if (/since|from|scheduled|fixed|planned|will/i.test(m.input.slice(m.index, m.index + 110).split(/[.!?]/)[0])) return;
    const w = m[1].toLowerCase() === 'has' ? 'was' : 'were';
    add('perfectTime', m.index, `${m[1]} been`, w, 'tense', 'tense.present_perfect_vs_past');
  });
  each(/\b(told|tell|tells) that(?! (?:story|man|woman|boy|girl|person|thing|day|night|lie|to)\b)/gi, (m) => add('tellSay', m.index, m[1], { told: 'said', tell: 'say', tells: 'says' }[m[1].toLowerCase()], 'vocabulary', 'confuse.bengali'));
  each(/\bthere (?=(?:livelihood|house|houses|home|homes|family|families|life|lives|parents|children|own|names?|duty|duties|problems?|hands?|belongings|goods|clothes|shops?|work|crops?|vehicles?|helmets?|mobile|phones?|money|village)\b)/gi, (m) => { if (/\b(?:for|of|in|to|at|with|from|lost|left|by|on|took|save|saved|leave|and|about)\s$/i.test(text.slice(0, m.index))) add('their', m.index, m[0].trim(), 'their', 'spelling', 'confuse.homophones'); });
  each(/\b(?:the|a|of|great|heavy|huge|big|total|financial) (lose|loses)\b/gi, (m) => add('loss', m.index + m[0].length - m[1].length, m[1], m[1].toLowerCase() === 'lose' ? 'loss' : 'losses', 'spelling', 'confuse.lookalike'));
  const ingBase = PURE.concat(['use', 'help', 'control', 'save', 'stop', 'search', 'repair', 'fine', 'wet', 'clean', 'follow', 'pay', 'open', 'check', 'drink']);
  each(new RegExp(`\\b(without|instead of|by|for) (${alt(ingBase)})(?= (?:the|a|an|their|his|her|them|him|any|proper|mosquito)\\b)`, 'gi'), (m) => { if (m[1].toLowerCase() === 'for') add('purpose', m.index, m[0], `to ${m[2].toLowerCase()}`, 'grammar', 'nonfinite.infinitive'); else add('prepIng', m.index + m[0].length - m[2].length, m[2], ing(m[2].toLowerCase()), 'grammar', 'nonfinite.gerund'); });
  each(/\b(?:in|on|at) the next (?=(?:morning|day|evening|night)\b)/gi, (m) => add('nextDay', m.index, m[0].trim(), 'the next', 'preposition', 'prep.time_in_on_at'));
  each(new RegExp(`\\b(most|many|some|all|both|few|several|two|three|four|five|six|seven|eight|nine|ten|\\d+) of (?:them|us|the ([a-z]+)) (was|is|has|does)\\b`, 'gi'), (m) => { if (!m[2] || PEOPLE_PLURAL.has(m[2].toLowerCase())) add('pluralVerb', m.index + m[0].length - m[3].length, m[3], { ...WAS, does: 'do' }[m[3].toLowerCase()], 'sva', 'sva.indefinite_collective'); });
  each(/\b([a-z]+) (?:who|that|which) (was|is|has)\b/gi, (m) => { if (SINGULAR.has(m[1].toLowerCase()) && !/\bone of (?:the|those|these|his|her|their) (?:[a-z]+ )?$/i.test(text.slice(0, m.index)) && !/\b(?:of|in|on|at|for|with) (?:the |some |two |three |these |many )?(?:[a-z]+ )?$/i.test(text.slice(0, m.index))) add('pluralVerb', m.index + m[0].length - m[2].length, m[2], WAS[m[2].toLowerCase()], 'sva', 'complex.relative_clause'); });
  each(/\b(?:number of|such) (?:(?:road|street|injured|local|poor) )?([a-z]+)\b/gi, (m) => {
    const n = m[1].toLowerCase();
    if (!COUNT_SET.has(n) || /\b(?:any|no|one|another)\s$/i.test(text.slice(0, m.index)) || !endsNoun(text, m.index + m[0].length)) return;
    if (/\b(?:first|second|third|fourth|fifth|next|last|only|the|every|each)\s$/i.test(text.slice(0, m.index)) && /^such/i.test(m[0])) return;
    if (/^such/i.test(m[0]) || /\b(?:a|the|large|total|good|great|increasing)\s$/i.test(text.slice(0, m.index))) add('plural', m.index + m[0].length - m[1].length, m[1], pluralOf(n), 'grammar', 'number.plural_after_number');
  });
  each(/\b(?:\d+|many|thousands of|hundreds of|dead|several|some) (fishes)\b/gi, (m) => add('people', m.index + m[0].length - 6, m[1], 'fish', 'grammar', 'number.irregular_plural'));
  each(/\bwithout (helmet|licence|driving licence|mask|ticket|life jacket|seat belt)\b/gi, (m) => add('article', m.index + 8, m[1], `a ${m[1]}`, 'article', 'article.a_an_sound'));
  each(/\b(their|our|your) (surrounding)(?= (?:clean|neat|and)\b|[.,;])/gi, (m) => add('surround', m.index + m[1].length + 1, m[2], 'surroundings', 'grammar', 'number.plural_s_es'));
  each(/\brequested ([a-z]+(?: [a-z]+)?) for ([a-z]+ing)\b/gi, (m) => {
    const v = [...FORMS.keys(), 'use'].find((x) => ing(x) === m[2].toLowerCase());
    if (v) add('requestTo', m.index + m[0].length - m[2].length - 4, `for ${m[2]}`, `to ${v}`, 'grammar', 'nonfinite.verb_patterns');
  });

  for (const [re] of NO_PREP) each(re, (m) => { if (!/\b(?:a|an|the|of|great|much|any|some|with|for) $/i.test(text.slice(0, m.index))) add('noPrep', m.index, m[0], m[1], 'preposition', 'prep.no_preposition'); }); // "a great help to them"
  for (const [re, right] of PREP_PAIRS) each(re, (m) => add('prep', m.index, m[0], right(m), 'preposition', 'prep.verb'));
  each(/\b(can|could|cannot|can't|could not) able to\b/gi, (m) => add('able', m.index, m[0], m[1], 'grammar', 'modal.can_could'));

  each(new RegExp(`\\b(there (?:was|is)|hit|saw|caused|organised|held|witnessed|by|with) ((?:(?:${ADJ}) )?(${alt(NEEDS_ARTICLE)}))\\b(?=[.,;]| (?:and|at|in|on|near|for|which|that|who|from|when|to|of|yesterday|last|parked|because)\\b|$)`, 'gim'), (m) => {
    const before = m[1].toLowerCase();
    if (['by', 'with'].includes(before) && (['bus', 'car', 'boat', 'motorcycle', 'bicycle', 'truck', 'lorry', 'ambulance'].includes(m[3].toLowerCase()) && m[2] === m[3])) return;
    const start = m.index + m[0].length - m[2].length;
    add('article', start, m[2], `${/^(?:[aeio]|u(?!ni|se))/i.test(m[2]) ? 'an' : 'a'} ${m[2]}`, 'article', 'article.a_an_sound');
  });

  for (const [re, right, key, category, concept] of TABLE) {
    each(re, (m) => {
      const to = typeof right === 'function' ? right(m) : right;
      if (to && to.toLowerCase() !== m[0].toLowerCase()) add(key, m.index, m[0], to, category, concept);
    });
  }
  each(new RegExp(`\\b(${PROPER})\\b`, 'g'), (m) => { if (!/[@./]$/.test(text.slice(0, m.index))) add('properCapital', m.index, m[1], m[1][0].toUpperCase() + m[1].slice(1), 'punctuation', 'punct.capitals'); });
  // Any plural noun + was / is / has, unless a preposition before it makes another word the subject.
  each(/\b([a-z]+|[A-Z][a-z]+) (was|is|has)\b/g, (m) => {
    const noun = m[1].toLowerCase();
    if (!isPlural(noun) || noun === 'people' || (/^[A-Z]/.test(m[1]) && !COUNT_SET.has(SINGULAR.get(noun)))) return; // "Kalidas is"
    const before = text.slice(Math.max(0, m.index - 90), m.index).split(/[.!?\n]/).pop().replace(/^.*\b(?:was|were|broke|fell|[a-z]{2,}ed)\b.* and /i, ''); // a new clause after "and"
    if (/\b(of|in|on|at|for|with|by|from|to|near|inside|outside|between|among|than|about|like|as|what|which|that|who|whom|[a-z]+ing)\b[^,]*$/i.test(before)) return;
    add('pluralVerb', m.index + m[0].length - m[2].length, m[2], WAS[m[2].toLowerCase()], 'sva', 'sva.basic');
  });

  each(new RegExp(`\\b(${DAY}|${MONTH})\\b`, 'g'), (m) => add('properCapital', m.index, m[1], m[1][0].toUpperCase() + m[1].slice(1), 'punctuation', 'punct.capitals'));

  // "The shop destroyed by fire." – V3 with "by" and no other verb in the sentence.
  for (const s of sentences) {
    const p = s.text.match(/\b(destroyed|damaged|injured|arrested|rescued|organised|seized|inaugurated|killed|affected|admitted|taken|stolen|given)\s+(by|in|to|at)\b/i);
    if (!p || inQuote(s.at + p.index)) continue;
    const rest = `${s.text.slice(0, p.index)} ${s.text.slice(p.index + p[1].length)}`;
    const verbs = (rest.match(/[A-Za-z']+/g) || []).map((w) => w.toLowerCase());
    if (verbs.some((w) => ['was', 'were', 'is', 'are', 'am', 'be', 'been', 'being', 'has', 'have', 'had', 'got', 'will', 'may', 'who', 'which'].includes(w) || (PAST_WORDS.has(w) && w !== p[1].toLowerCase()) || /[a-z]{3}ed$/.test(w))) continue;
    const words = s.text.slice(0, p.index).match(/[A-Za-z]+/g) || [];
    if (words.length < 2 || !/[.!?]\s*$/.test(s.text)) continue; // a headline or a fragment
    if (p[2].toLowerCase() !== 'by' && !['injured', 'admitted', 'taken', 'killed', 'stolen'].includes(p[1].toLowerCase())) continue;
    if (/\b(?:he|she|they|we|i|police|villagers|people)\s*$/i.test(s.text.slice(0, p.index)) && p[2].toLowerCase() !== 'by') continue;
    const lastNoun = words.at(-1).toLowerCase();
    const many = /s$|people|men|women|children|police/.test(lastNoun) && !/(ss|us)$/.test(lastNoun);
    add('noBe', s.at + p.index, p[1], `${many ? 'were' : 'was'} ${p[1]}`, 'grammar', 'voice.basics');
  }

  if (pastEvents) {
    for (const s of sentences) {
      const here = (re, fn) => { for (const m of s.text.matchAll(re)) if (!inQuote(s.at + m.index)) fn(m); };
      if (HABIT.test(s.text.replace(/\bthat [^.]*\b(?:will|would)\b.*/i, ''))) continue;
      here(/\b([A-Za-z]+)\s+(?:(?:suddenly|then|also|immediately|quickly|soon|again|later)\s+)?([a-z]+)\b/g, (m) => {
        const v = EVENT_S.get(m[2]);
        const subject = m[1].toLowerCase();
        if (!v || NOT_VERB_BEFORE.has(subject) || STATIC_SUBJECT.test(m[1])) return;
        if (/\b(?:anyone|anybody|everyone|everybody|someone|somebody|those|person|people) (?:who|that) $/i.test(s.text.slice(0, m.index + m[0].length - m[2].length))) return; // "anyone who loses money should …": always true
        if (NOUNISH_S.has(m[2]) && !(COUNT_SET.has(subject) || ['he', 'she', 'it', 'fire', 'crowd', 'suddenly'].includes(subject))) return;
        add('pastReport', s.at + m.index + m[0].length - m[2].length, m[2], pastEvent(v), 'tense', 'tense.consistency');
      });
      here(new RegExp(`(?:^\\s*|[,;:] |\\b(?:and|then|when|but|so|after that|suddenly) )(?:${GROUP}) (?:(?:immediately|quickly|then|also|soon) )?([a-z]+)\\b`, 'gi'), (m) => {
        const v = EVENT_BASE.get(m[1].toLowerCase());
        if (!v || v === 'hit') return;
        add('pastReport', s.at + m.index + m[0].length - m[1].length, m[1], pastEvent(v), 'tense', 'tense.consistency');
      });
      here(new RegExp(`(?:^\\s*|[,;:] |\\b(?:and|then|when|but|so|that|after|suddenly) )(the|a|an|his|her|one|${NUMBER}|around \\w+|about \\w+|some|many)?\\b ?(?:(?:${ADJ}|police) )?([a-z]+) (?:(?:immediately|quickly|then|also|soon|suddenly) )?([a-z]+)\\b`, 'gi'), (m) => {
        if (/\bthat\b/i.test(m[0]) || REPORTED.test(s.text.slice(0, m.index + 1))) return; // "know that trees give …": a lasting fact
        const noun = m[2].toLowerCase();
        const w = m[3].toLowerCase();
        const many = PEOPLE_PLURAL.has(noun);
        if (!many && !(m[1] && (COUNT_SET.has(noun) || ['team', 'officer', 'fire', 'crowd'].includes(noun)))) return;
        const v = many ? EVENT_BASE.get(w) || EVENT_S.get(w) || (w === 'says' ? 'say' : null) : EVENT_BASE.get(w) || (w === 'wait' ? 'wait' : null);
        if (!v || v === 'hit' || (!many && ['fire', 'call', 'start', 'stop', 'help', 'fall'].includes(v))) return;
        if (/\b(?:to|will|would|can|could|may|might|should|must|did|do|let|lets|made|make)\s+(?:the |a )?$/i.test(s.text.slice(0, m.index))) return;
        add('pastReport', s.at + m.index + m[0].length - m[3].length, m[3], v === 'say' ? 'said' : pastEvent(v), 'tense', 'tense.consistency');
      });
      // A bare verb with nothing before it that asks for V1 (to, did, will, let …): "the crowd disperse".
      here(/(?<=\b([A-Za-z]+) )([a-z]+)\b/g, (m) => {
        const w = m[2];
        const before = m[1].toLowerCase();
        if (!BARE.has(w) || NOT_VERB_BEFORE.has(before) || /ing$/.test(before) || NOUN_PAIR.test(`${before} ${w}`)) return;
        if (licensed(s.text.slice(0, m.index))) return;
        const strict = BARE_AMBIGUOUS.has(w);
        if (strict && (PAST_WORDS.has(before) || /ed$/.test(before))) return; // "started rescue work"
        const after = s.text.slice(m.index + w.length);
        if (strict && (!(COUNT_SET.has(before) || PEOPLE_PLURAL.has(before)) || !/^ (?:the|a|an|him|her|them|it|to|out|into|on|down|and|from|over|\w+ly)\b|^[.,]/.test(after))) return;
        if (/^(?:which|who|that)$/.test(before) || REPORTED.test(s.text.slice(0, m.index))) return;
        const one = COUNT_SET.has(before) || ['crowd', 'mob', 'water', 'fire', 'police', 'rain', 'smoke'].includes(before);
        if (!one && !hasPast(s.text, m.index)) return; // "Guardians complain that …" can be a present fact
        if (/^ (?:was|were|is|are|has|have|had|by|of)\b/.test(after)) return; // a noun: "a vaccination drive was held"
        if (/^(?:is|are|was|were|be|been|being|has|have|had|am|not|please)$/.test(before)) return;
        add('pastReport', s.at + m.index, w, past(w) || pastOf(w), 'tense', 'tense.consistency');
      });
      here(/\b(I|we|they|They|We) ([a-z]+)\b/g, (m) => {
        const w = m[2];
        if (!FORMS.has(w) || SAME.has(w) || ['request', 'beg', 'hope', 'wish', 'report', 'have', 'do', 'need', 'want', 'believe', 'expect', 'know', 'demand', 'live', 'suffer', 'find', 'fell', 'feel', 'think', 'thank', 'assure', 'enclose', 'understand'].includes(w)) return;
        if (licensed(s.text.slice(0, m.index)) || REPORTED.test(s.text.slice(0, m.index)) || !hasPast(s.text, m.index + m[1].length + 1)) return;
        add('pastReport', s.at + m.index + m[1].length + 1, w, past(w), 'tense', 'tense.consistency');
      });
      here(/\b(?:the|a|his|her|our) (?<noun>[a-z]+) (?<verb>[a-z]+)(?= (?:to|the|a|an|him|her|them|it|into|out|through)\b)/gi, (m) => {
        const w = m.groups.verb;
        if (NOUN_PAIR.test(`${m.groups.noun} ${w}`) || !COUNT_SET.has(m.groups.noun) || !FORMS.has(w) || SAME.has(w) || ALSO_NOUN.has(w) && !['try', 'open', 'start', 'stop', 'call', 'help'].includes(w) || w === 'fell') return;
        if (licensed(s.text.slice(0, m.index)) || !hasPast(s.text, m.index + m[0].length - w.length)) return;
        add('pastReport', s.at + m.index + m[0].length - w.length, w, past(w), 'tense', 'tense.consistency');
      });
      // "X and send the injured": the second verb of a pair in a past sentence.
      here(/\b([a-z]+)\b[^.!?;]{0,60}? and (?:then )?([a-z]+) (?=(?:the|a|an|him|her|them|his|their|it|to|fire|out|away|up|down|into)\b)/g, (m) => {
        const w = m[2];
        if (REPORTED.test(s.text.slice(0, m.index + m[0].length - w.length - 1))) return;
        if (w === 'submit' && /\b(?:I|we)\b/i.test(s.text.slice(0, m.index + 1)) && /^ (?:the following|the|this|my|our) (?:report|findings)/.test(s.text.slice(m.index + m[0].length - 1))) return; // "I visited … and submit the following report"
        if (!BARE.has(w) && !['help', 'call', 'visit', 'search', 'move', 'rush'].includes(w)) return;
        if (!new RegExp(`\\b(?:was|were|had|did|[a-z]{2,}ed|${alt(PAST_WORDS)})\\b`, 'i').test(s.text.slice(0, m.index + m[0].length - w.length - 1))) return; // the first verb must be past
        if (licensed(s.text.slice(0, m.index + m[0].length - w.length - 1))) return;
        add('pastReport', s.at + m.index + m[0].length - w.length - 1, w, past(w) || pastOf(w), 'tense', 'tense.consistency');
      });
      // "has organised a camp on Sunday"
      if (new RegExp(`\\bon (?:last )?(?:${DAY})\\b|\\bon (?:the (?:night|morning|evening) of )?\\d{1,2}(?:st|nd|rd|th)? (?:${MONTH}|march|may)\\b`, 'i').test(s.text) && !/\b(?:since|scheduled|planned|announced|decided|fixed|arranged|said|would|will)\b/i.test(s.text)) {
        here(/\b(?:has|have) ([a-z]+)\b/gi, (m) => {
          const v = [...FORMS].find(([, f]) => f[1] === m[1].toLowerCase());
          if (v) add('pastReport', s.at + m.index, m[0], v[1][0], 'tense', 'tense.present_perfect_vs_past');
        });
      }
      if (PAST_MARK.test(s.text)) {
        here(/\b([A-Za-z]+) (visit|visits|take|takes|come|go|give|see|find|finds|reach|bring|call|start|break|steal|attack|attacks|arrest|collect|inform)(?= (?:the|a|an|him|her|them|to the|out|into|near|some|his|their)\b)/g, (m) => {
          if (NOT_VERB_BEFORE.has(m[1].toLowerCase()) || /^(?:will|would|can|could|may|might|must|should|shall|did|do|does|not|never|please|let|help|them|him|her|us|me|they|we|i)$/i.test(m[1])) return;
          const v = FORMS.has(m[2]) ? m[2] : m[2].replace(/s$/, '');
          add('pastReport', s.at + m.index + m[0].length - m[2].length, m[2], past(v) || pastOf(v), 'tense', 'tense.consistency');
        });
        here(/\b(is|are|am)\b(?! being)/gi, (m) => {
          const rest = s.text.slice(m.index + m[0].length);
          const mark = s.text.match(PAST_MARK);
          const between = mark.index > m.index ? s.text.slice(m.index, mark.index) : s.text.slice(mark.index + mark[0].length, m.index);
          if (/\b(who|which|that|where) (?:\w+ )?$/i.test(s.text.slice(0, m.index)) || /\b(?:and|but|so|which|that|since)\b/i.test(between) || /^ (?:still|now|[a-z]+ing)\b/.test(rest) || /\bsince\b/i.test(s.text)) return;
          add('pastReport', s.at + m.index, m[1], m[1].toLowerCase() === 'are' ? 'were' : 'was', 'tense', 'tense.consistency');
        });
      }
    }
  }
  return out;
}


module.exports = { isKnown, LONG_WORDS_FOR_BUILD: REPORT_WORDS, endsNoun, findMore, spellingOf, near };
