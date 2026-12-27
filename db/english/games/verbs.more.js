'use strict';

/** More verbs for the "V1, V2, V3" game (same format as verbs.js). */

const IRREGULAR = {
  1: `
let | let | let | করতে দেওয়া
set | set | set | বসানো, ঠিক করা`,
  2: `
bet | bet | bet | বাজি ধরা
breed | bred | bred | পশু পালন করে বংশ বাড়ানো
dream | dreamt/dreamed | dreamt/dreamed | স্বপ্ন দেখা
forbid | forbade | forbidden | নিষেধ করা
hang | hung | hung | ঝোলানো (ছবি, কাপড়)
kneel | knelt/kneeled | knelt/kneeled | হাঁটু গেড়ে বসা
knit | knitted/knit | knitted/knit | উল বোনা
leap | leapt/leaped | leapt/leaped | লাফ দেওয়া
light | lit/lighted | lit/lighted | জ্বালানো (প্রদীপ, আগুন)
mistake | mistook | mistaken | ভুল করে অন্য কিছু ভাবা
misunderstand | misunderstood | misunderstood | ভুল বোঝা
overtake | overtook | overtaken | পাশ কাটিয়ে এগিয়ে যাওয়া
prove | proved | proven/proved | প্রমাণ করা
quit | quit | quit | ছেড়ে দেওয়া
rebuild | rebuilt | rebuilt | আবার তৈরি করা
repay | repaid | repaid | টাকা ফেরত দেওয়া
rewrite | rewrote | rewritten | আবার লেখা
sew | sewed | sewn/sewed | সেলাই করা
shine | shone/shined | shone/shined | আলো দেওয়া, চকচক করা
shrink | shrank/shrunk | shrunk | ছোট হয়ে যাওয়া
smell | smelt/smelled | smelt/smelled | গন্ধ নেওয়া, গন্ধ পাওয়া
sow | sowed | sown/sowed | বীজ বোনা
spell | spelt/spelled | spelt/spelled | বানান করা
spill | spilt/spilled | spilt/spilled | অসাবধানে ফেলে দেওয়া (জল, দুধ)
spin | spun | spun | ঘোরা
split | split | split | ভাগ করা, চেরা
spoil | spoilt/spoiled | spoilt/spoiled | নষ্ট করা
swing | swung | swung | দোলা
undo | undid | undone | খোলা (বোতাম, গিঁট), আগের মতো করা
upset | upset | upset | মন খারাপ করে দেওয়া
weave | wove | woven | কাপড় বোনা
wind | wound | wound | পেঁচানো, ঘড়িতে দম দেওয়া`,
  3: `
bid | bid | bid | নিলামে দাম বলা
broadcast | broadcast/broadcasted | broadcast/broadcasted | সম্প্রচার করা
cast | cast | cast | ছোঁড়া; ভোট দেওয়া (cast a vote)
cling | clung | clung | আঁকড়ে ধরা
fling | flung | flung | জোরে ছুঁড়ে ফেলা
forecast | forecast/forecasted | forecast/forecasted | পূর্বাভাস দেওয়া
foresee | foresaw | foreseen | আগে থেকে বুঝতে পারা
grind | ground | ground | গুঁড়ো করা, পেষা
mislead | misled | misled | ভুল পথে চালানো
overhear | overheard | overheard | আড়াল থেকে শুনে ফেলা
oversleep | overslept | overslept | বেশিক্ষণ ঘুমিয়ে ফেলা
spit | spat/spit | spat/spit | থুতু ফেলা
spring | sprang/sprung | sprung | হঠাৎ লাফিয়ে ওঠা
swell | swelled | swollen/swelled | ফুলে যাওয়া
thrust | thrust | thrust | জোরে ঠেলা বা গুঁজে দেওয়া
tread | trod | trodden/trod | পা ফেলা, মাড়ানো
undergo | underwent | undergone | (চিকিৎসা, কষ্ট) ভোগ করা
undertake | undertook | undertaken | দায়িত্ব নেওয়া
uphold | upheld | upheld | (আইন, রায়) বহাল রাখা
withhold | withheld | withheld | আটকে রাখা, না দেওয়া
withstand | withstood | withstood | টিকে থাকা, সহ্য করা
wring | wrung | wrung | নিংড়ানো`,
};

const REGULAR = `
beg | begged | ভিক্ষা করা, মিনতি করা | ছোট verb-এর শেষে একটা vowel আর একটা consonant, তাই g দুবার: begged।
rob | robbed | ডাকাতি করা | শেষের b দুবার হয়: robbed।
slip | slipped | পিছলে যাওয়া | শেষের p দুবার হয়: slipped।
step | stepped | পা ফেলা | শেষের p দুবার হয়: stepped।
clap | clapped | হাততালি দেওয়া | শেষের p দুবার হয়: clapped।
rub | rubbed | ঘষা | শেষের b দুবার হয়: rubbed।
hug | hugged | জড়িয়ে ধরা | শেষের g দুবার হয়: hugged।
hop | hopped | এক পায়ে লাফানো | শেষের p দুবার হয়: hopped। hope থেকে হয় hoped।
hope | hoped | আশা করা | শেষে e আছে, তাই শুধু d: hoped। hop থেকে হয় hopped।
chat | chatted | গল্প করা | শেষের t দুবার হয়: chatted।
permit | permitted | অনুমতি দেওয়া | জোর পড়ে শেষ অংশে, তাই t দুবার: permitted।
submit | submitted | জমা দেওয়া | জোর পড়ে শেষ অংশে, তাই t দুবার: submitted।
commit | committed | (অপরাধ, ভুল) করা | জোর পড়ে শেষ অংশে, তাই t দুবার: committed।
regret | regretted | অনুতাপ করা | জোর পড়ে শেষ অংশে, তাই t দুবার: regretted।
refer | referred | উল্লেখ করা, পাঠানো | জোর পড়ে শেষ অংশে, তাই r দুবার: referred।
control | controlled | নিয়ন্ত্রণ করা | জোর পড়ে শেষ অংশে, তাই l দুবার: controlled।
happen | happened | ঘটা | জোর পড়ে প্রথম অংশে, তাই n একটাই: happened।
listen | listened | মন দিয়ে শোনা | জোর পড়ে প্রথম অংশে, তাই n একটাই: listened।
answer | answered | উত্তর দেওয়া | জোর পড়ে প্রথম অংশে, তাই r একটাই: answered।
enter | entered | ঢোকা | জোর পড়ে প্রথম অংশে, তাই r একটাই: entered।
suffer | suffered | কষ্ট পাওয়া, ভোগা | জোর পড়ে প্রথম অংশে, তাই r একটাই: suffered।
gather | gathered | জড়ো হওয়া | জোর পড়ে প্রথম অংশে, তাই r একটাই: gathered।
cancel | cancelled/canceled | বাতিল করা | British বানানে l দুবার: cancelled। American বানান canceled।
quarrel | quarrelled/quarreled | ঝগড়া করা | British বানানে l দুবার: quarrelled। American বানান quarreled।
worry | worried | চিন্তা করা | y-এর আগে consonant, তাই y বদলে ied: worried।
hurry | hurried | তাড়াহুড়ো করা | y-এর আগে consonant, তাই y বদলে ied: hurried।
copy | copied | নকল করা, দেখে লেখা | y-এর আগে consonant, তাই y বদলে ied: copied।
apply | applied | আবেদন করা | y-এর আগে consonant, তাই y বদলে ied: applied।
reply | replied | জবাব দেওয়া | y-এর আগে consonant, তাই y বদলে ied: replied।
deny | denied | অস্বীকার করা | y-এর আগে consonant, তাই y বদলে ied: denied।
bury | buried | কবর দেওয়া, পুঁতে রাখা | y-এর আগে consonant, তাই y বদলে ied: buried।
rely | relied | ভরসা করা | y-এর আগে consonant, তাই y বদলে ied: relied।
stay | stayed | থাকা | y-এর আগে vowel, তাই y থেকে যায়: stayed।
pray | prayed | প্রার্থনা করা | y-এর আগে vowel, তাই y থেকে যায়: prayed।
obey | obeyed | মেনে চলা | y-এর আগে vowel, তাই y থেকে যায়: obeyed।
destroy | destroyed | ধ্বংস করা | y-এর আগে vowel, তাই y থেকে যায়: destroyed।
delay | delayed | দেরি করানো | y-এর আগে vowel, তাই y থেকে যায়: delayed।
tie | tied | বাঁধা | শেষে e আছে, তাই শুধু d: tied।
agree | agreed | রাজি হওয়া | শেষে e আছে, তাই শুধু d: agreed।
dance | danced | নাচা | শেষে e আছে, তাই শুধু d: danced।
arrange | arranged | সাজানো, ব্যবস্থা করা | শেষে e আছে, তাই শুধু d: arranged।
fix | fixed | সারানো | শেষের x কখনও দুবার হয় না: fixed।
allow | allowed | অনুমতি দেওয়া | শেষের w কখনও দুবার হয় না: allowed।
help | helped | সাহায্য করা | শেষে দুটো consonant, তাই দুবার হয় না: helped।
clean | cleaned | পরিষ্কার করা | দুটো vowel-এর পরে consonant, তাই n একটাই: cleaned।
repair | repaired | সারানো | দুটো vowel-এর পরে consonant, তাই r একটাই: repaired।
panic | panicked | আতঙ্কিত হওয়া | শেষে c থাকলে ed-এর আগে k বসে: panicked।`;

module.exports = { IRREGULAR, REGULAR };
