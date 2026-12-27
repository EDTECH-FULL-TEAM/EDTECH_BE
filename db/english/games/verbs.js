'use strict';

const MORE = require('./verbs.more');

/**
 * Verb forms for the "V1, V2, V3" game. One line: V1 | V2 | V3 | Bengali meaning, with "/" between two right forms.
 * An id comes from the V1 (G-V-go), so a line may be moved but its V1 may not be changed.
 */

const LINES = {
  1: `
go | went | gone | যাওয়া
come | came | come | আসা
eat | ate | eaten | খাওয়া
see | saw | seen | দেখা
give | gave | given | দেওয়া
take | took | taken | নেওয়া
get | got | got/gotten | পাওয়া
make | made | made | বানানো
do | did | done | করা
have | had | had | (কারও কিছু) থাকা
say | said | said | বলা
tell | told | told | কাউকে কিছু বলা
write | wrote | written | লেখা
read | read | read | বই পড়া
run | ran | run | দৌড়ানো
sit | sat | sat | বসা
stand | stood | stood | দাঁড়ানো
buy | bought | bought | কেনা
sell | sold | sold | বিক্রি করা
sleep | slept | slept | ঘুমানো
speak | spoke | spoken | কথা বলা
drink | drank | drunk | পান করা
know | knew | known | জানা
think | thought | thought | ভাবা
find | found | found | খুঁজে পাওয়া
lose | lost | lost | হারিয়ে ফেলা
teach | taught | taught | শেখানো
bring | brought | brought | নিয়ে আসা
catch | caught | caught | ধরে ফেলা
keep | kept | kept | নিজের কাছে রাখা
leave | left | left | ছেড়ে যাওয়া
meet | met | met | দেখা করা
pay | paid | paid | টাকা মেটানো
send | sent | sent | পাঠানো
cut | cut | cut | কাটা
put | put | put | কোথাও রাখা`,
  2: `
begin | began | begun | শুরু করা
break | broke | broken | ভাঙা
build | built | built | নির্মাণ করা
burn | burnt/burned | burnt/burned | পোড়া
choose | chose | chosen | বেছে নেওয়া
drive | drove | driven | গাড়ি চালানো
fall | fell | fallen | পড়ে যাওয়া
feel | felt | felt | অনুভব করা
fight | fought | fought | লড়াই করা
fly | flew | flown | ওড়া
forget | forgot | forgotten | ভুলে যাওয়া
forgive | forgave | forgiven | ক্ষমা করা
grow | grew | grown | বেড়ে ওঠা
hear | heard | heard | শোনা
hide | hid | hidden | লুকানো
hit | hit | hit | আঘাত করা, ধাক্কা মারা
hold | held | held | ধরে রাখা
hurt | hurt | hurt | ব্যথা দেওয়া
learn | learnt/learned | learnt/learned | শেখা
lend | lent | lent | ধার দেওয়া
ride | rode | ridden | সাইকেল বা ঘোড়ায় চড়া
ring | rang | rung | ঘণ্টা বাজা
rise | rose | risen | ওঠা (যেমন সূর্য)
sing | sang | sung | গান গাওয়া
spend | spent | spent | খরচ করা
steal | stole | stolen | চুরি করা
swim | swam | swum | সাঁতার কাটা
throw | threw | thrown | ছুঁড়ে ফেলা
understand | understood | understood | বোঝা
wake | woke | woken | ঘুম থেকে জাগা
wear | wore | worn | পোশাক পরা
win | won | won | জেতা
show | showed | shown/showed | দেখানো
shut | shut | shut | বন্ধ করা
cost | cost | cost | দাম হওয়া
dig | dug | dug | খোঁড়া
draw | drew | drawn | ছবি আঁকা
blow | blew | blown | হাওয়া বওয়া
shake | shook | shaken | ঝাঁকানো
become | became | become | হয়ে ওঠা`,
  3: `
arise | arose | arisen | উদ্ভূত হওয়া
bear | bore | borne | সহ্য করা, বহন করা
beat | beat | beaten | পেটানো, খেলায় হারানো
bend | bent | bent | বাঁকানো
bind | bound | bound | বেঁধে ফেলা
bite | bit | bitten | কামড়ানো
bleed | bled | bled | রক্ত পড়া
burst | burst | burst | ফেটে যাওয়া
creep | crept | crept | চুপিচুপি এগোনো
deal | dealt | dealt | সামলানো (deal with)
feed | fed | fed | খাওয়ানো
flee | fled | fled | পালিয়ে যাওয়া
freeze | froze | frozen | জমে যাওয়া
lay | laid | laid | পেতে রাখা, শুইয়ে দেওয়া
lie | lay | lain | শুয়ে থাকা
lead | led | led | নেতৃত্ব দেওয়া
mean | meant | meant | মানে হওয়া
seek | sought | sought | চাওয়া, খোঁজা
shoot | shot | shot | গুলি করা
sink | sank | sunk | ডুবে যাওয়া
slide | slid | slid | পিছলে যাওয়া
spread | spread | spread | ছড়িয়ে পড়া
stick | stuck | stuck | আটকে যাওয়া
sting | stung | stung | হুল ফোটানো
strike | struck | struck | জোরে আঘাত করা
swear | swore | sworn | শপথ করা
sweep | swept | swept | ঝাঁট দেওয়া
tear | tore | torn | ছিঁড়ে ফেলা
weep | wept | wept | কাঁদা
withdraw | withdrew | withdrawn | তুলে নেওয়া
overcome | overcame | overcome | কাটিয়ে ওঠা`,
};

/** Regular verbs whose spelling changes (or is often got wrong) before -ed. */
const REGULAR = `
stop | stopped | থামা | ছোট verb-এর শেষে একটা vowel আর একটা consonant, তাই p দুবার: stopped।
plan | planned | পরিকল্পনা করা | শেষের n দুবার হয়: planned।
drop | dropped | ফেলা | শেষের p দুবার হয়: dropped।
admit | admitted | স্বীকার করা, ভর্তি করা | জোর পড়ে শেষ অংশে, তাই t দুবার: admitted।
prefer | preferred | বেশি পছন্দ করা | জোর পড়ে শেষ অংশে, তাই r দুবার: preferred।
occur | occurred | ঘটা | জোর পড়ে শেষ অংশে, তাই r দুবার: occurred।
offer | offered | দিতে চাওয়া | জোর পড়ে প্রথম অংশে, তাই r একটাই: offered।
visit | visited | দেখতে যাওয়া | জোর পড়ে প্রথম অংশে, তাই t একটাই: visited।
open | opened | খোলা | জোর পড়ে প্রথম অংশে, তাই n একটাই: opened।
travel | travelled/traveled | ভ্রমণ করা | British বানানে l দুবার: travelled। American বানান traveled।
cry | cried | কাঁদা | y-এর আগে consonant, তাই y বদলে ied: cried।
carry | carried | বয়ে নিয়ে যাওয়া | y-এর আগে consonant, তাই y বদলে ied: carried।
study | studied | পড়াশোনা করা | y-এর আগে consonant, তাই y বদলে ied: studied।
marry | married | বিয়ে করা | y-এর আগে consonant, তাই y বদলে ied: married।
try | tried | চেষ্টা করা | y-এর আগে consonant, তাই y বদলে ied: tried।
play | played | খেলা | y-এর আগে vowel, তাই y থেকে যায়: played।
enjoy | enjoyed | উপভোগ করা | y-এর আগে vowel, তাই y থেকে যায়: enjoyed।
like | liked | পছন্দ করা | শেষে e আছে, তাই শুধু d: liked।
arrive | arrived | পৌঁছানো | শেষে e আছে, তাই শুধু d: arrived।
die | died | মারা যাওয়া | শেষে e আছে, তাই শুধু d: died।`;

const rows = (s) => s.trim().split('\n').map((line) => line.split('|').map((x) => x.trim()));
const forms = (s) => s.split('/');

/** Why the forms are as they are: the pattern the verb belongs to. */
function patternNote(v1, v2, v3) {
  if (v1 === 'read') return 'তিনটে রূপের বানান এক, কিন্তু V2 আর V3-এর উচ্চারণ "রেড"।';
  if (v1 === v2 && v2 === v3) return 'এই verb-এর তিনটে রূপই এক।';
  if (forms(v2).join() === forms(v3).join()) return 'V2 আর V3 এক।';
  if (v1 === v3) return 'V1 আর V3 এক, শুধু V2 আলাদা।';
  if (v1 === v2) return 'V1 আর V2 এক, V3 আলাদা।';
  if (forms(v3).includes(v2)) return 'V3-এর দুটো রূপই চলে।';
  return 'তিনটে রূপই আলাদা। V2 একা বসে; V3 বসে have, has, had বা be-এর পরে।';
}

const item = (difficulty, concept, v1, v2, v3, bn, note) => ({
  id: `G-V-${v1}`,
  type: 'forms',
  difficulty,
  concept,
  prompt: { en: v1, bn },
  accept: [forms(v2), forms(v3)],
  explain: { bn: `**${v1} → ${v2} → ${v3}**। ${note}` },
});

const VERBS = Object.freeze([
  ...[LINES, MORE.IRREGULAR].flatMap((set) => Object.entries(set)).flatMap(([level, s]) => rows(s).map(([v1, v2, v3, bn]) => item(Number(level), 'verb.irregular_forms', v1, v2, v3, bn, patternNote(v1, v2, v3)))),
  ...[...rows(REGULAR), ...rows(MORE.REGULAR)].map(([v1, v2, bn, note]) => item(2, 'verb.regular_forms', v1, v2, v2, bn, note)),
]);

module.exports = { VERBS };
