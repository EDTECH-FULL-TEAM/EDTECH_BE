'use strict';

/** Concept sheet: General Agriculture, regulation in agriculture (seeds, plant varieties, biodiversity, insecticides, plant quarantine). */

const t = (en, bn) => ({ en, bn });
const item = (ten, tbn, en, bn, sec) => ({ title: t(ten, tbn), body: t(en, bn), ...(sec && { approx_time_saved_sec: sec }) });
const table = (head, rows) => [0, 1].map((i) => `| ${head.map((h) => h[i]).join(' | ')} |\n|${head.map(() => '---|').join('')}\n${rows.map((r) => `| ${r.map((c) => c[i]).join(' | ')} |`).join('\n')}`);
const tableItem = (ten, tbn, head, rows) => item(ten, tbn, ...table(head, rows));
const s = (x) => [x, x];

module.exports = [{
  subject: 'agriculture',
  topic: 'ag_laws',
  title: t('Agricultural Laws', 'কৃষি আইন'),
  overview: t(
    'Five laws matter here: **Seeds Act** (quality of seed sold), **PPV and FR Act** (rights over plant varieties), **Biological Diversity Act** (use of living resources), **Insecticides Act** (pesticides) and the **Plant Quarantine Order** (imports). For each one learn the year, the body and its seat, and two or three numbers. As of December 2026, drafts of a new Seeds Bill and a new Pesticides Management Bill exist, but the 1966 and 1968 Acts are still the law.',
    'এখানে পাঁচটি আইন জরুরি: **Seeds Act** (বিক্রির বীজের গুণমান), **PPV and FR Act** (উদ্ভিদ জাতের অধিকার), **Biological Diversity Act** (জৈব সম্পদের ব্যবহার), **Insecticides Act** (কীটনাশক) এবং **Plant Quarantine Order** (আমদানি)। প্রতিটির সাল, সংস্থা ও তার দপ্তর, আর দু-তিনটি সংখ্যা মনে রাখো। ডিসেম্বর 2026 পর্যন্ত নতুন Seeds Bill ও Pesticides Management Bill-এর খসড়া আছে, কিন্তু 1966 ও 1968-এর আইনই এখনও চালু।'),
  formulas: [],
  derivation_rules: [
    tableItem('Law, body, seat', 'আইন, সংস্থা, দপ্তর',
      [['Law', 'আইন'], ['Main body', 'প্রধান সংস্থা'], ['Seat', 'দপ্তর']],
      [
        [s('Seeds Act, 1966'), s('Central Seed Committee'), ['(advisory body)', '(পরামর্শদাতা)']],
        [s('PPV and FR Act, 2001'), s('PPV and FR Authority'), ['New Delhi', 'নতুন দিল্লি']],
        [s('Biological Diversity Act, 2002'), s('National Biodiversity Authority (2003)'), ['Chennai', 'চেন্নাই']],
        [s('Insecticides Act, 1968'), s('CIB and RC'), ['under DPPQ&S', 'DPPQ&S-এর অধীন']],
        [['Plant Quarantine Order, 2003 (under DIP Act, 1914)', 'Plant Quarantine Order, 2003 (DIP Act, 1914-এর অধীন)'], s('DPPQ&S (1946)'), ['Faridabad', 'ফরিদাবাদ']],
      ]),
    item('Seeds Act and seed classes', 'Seeds Act ও বীজের শ্রেণি',
      '- Central Government **notifies** a kind or variety and fixes minimum **germination and purity**\n- **Labelling is compulsory**, certification is **voluntary**\n- A farmer selling his own seed on his own premises to another user is exempt\n- Seed Inspector takes **3 samples**; the Central Seed Laboratory report is final over the Seed Analyst\n- Penalty: first time up to ₹500; again up to 6 months jail or ₹1,000 or both\n- Dealer licence: **Seeds (Control) Order, 1983**\n- Order of seed: nucleus, breeder (golden yellow tag), foundation (white tag), certified (blue tag)',
      '- কেন্দ্রীয় সরকার ফসল বা জাত **notify** করে এবং **germination ও purity**-র ন্যূনতম সীমা ঠিক করে\n- **লেবেল বাধ্যতামূলক**, certification **স্বেচ্ছামূলক**\n- চাষি নিজের জায়গা থেকে নিজের বীজ ব্যবহারকারীকে বিক্রি করলে আইনের বাইরে\n- Seed Inspector **3টি নমুনা** নেন; Central Seed Laboratory-র রিপোর্ট Seed Analyst-এর উপরে\n- শাস্তি: প্রথমবার ₹500 পর্যন্ত; আবার করলে 6 মাস জেল বা ₹1,000 বা দুটোই\n- বিক্রেতার লাইসেন্স: **Seeds (Control) Order, 1983**\n- বীজের ক্রম: nucleus, breeder (সোনালি হলুদ tag), foundation (সাদা tag), certified (নীল tag)'),
    item('PPV and FR Act, 2001', 'PPV and FR Act, 2001: জাতের অধিকার',
      '- New variety: **novel, distinct, uniform, stable**\n- Also registered: extant, farmers\u2019 and essentially derived varieties\n- Protection: trees and vines **18 years** (first 9), other crops **15 years** (first 6); extant variety 15 years from Seeds Act notification\n- Farmer may save, sow, exchange, share and sell seed, **but not as branded seed**; pays no fees; may claim compensation if seed fails\n- No **terminator technology**; research use is free\n- Money goes to the **National Gene Fund**; seed is deposited in the **National Gene Bank**\n- Authority: Chairperson + 15 members; compulsory licence after 3 years',
      '- নতুন জাত: **novel, distinct, uniform, stable** হতে হবে\n- extant, farmers\u2019 ও essentially derived variety-ও নিবন্ধিত হয়\n- সুরক্ষা: গাছ ও লতা **18 বছর** (প্রথমে 9), অন্য ফসল **15 বছর** (প্রথমে 6); extant variety Seeds Act-এর বিজ্ঞপ্তি থেকে 15 বছর\n- চাষি বীজ রাখতে, বুনতে, বিনিময়, ভাগ ও বিক্রি করতে পারেন, **কিন্তু branded seed হিসেবে নয়**; কোনো ফি নেই; বীজ ব্যর্থ হলে ক্ষতিপূরণ চাইতে পারেন\n- **Terminator technology** নিষিদ্ধ; গবেষণায় ব্যবহার করা যায়\n- টাকা যায় **National Gene Fund**-এ; বীজ জমা হয় **National Gene Bank**-এ\n- Authority: চেয়ারপার্সন + 15 সদস্য; 3 বছর পরে compulsory licence'),
    item('Biological Diversity Act and the 2023 amendment', 'Biological Diversity Act ও 2023 সংশোধনী',
      '- Three tiers: **NBA** (national), **SBB** (State), **BMC** (local body)\n- Under the 2023 amendment: BMC has **7 to 11** members; NBA has 16 ex officio members and a Member-Secretary\n- Penalty **₹1 lakh to ₹50 lakh** (more if damage is bigger; continuing breach up to ₹1 crore more); appeal to the **National Green Tribunal**\n- No prior intimation to SBB for vaids, hakims, registered AYUSH practitioners, local growers, cultivated medicinal plants (certificate of origin from BMC)\n- Human genetic material is not a biological resource\n- Nagoya Protocol added; State Government notifies **Biodiversity Heritage Sites**',
      '- তিন স্তর: **NBA** (জাতীয়), **SBB** (রাজ্য), **BMC** (স্থানীয় সংস্থা)\n- 2023 সংশোধনী অনুযায়ী: BMC-তে **7 থেকে 11** সদস্য; NBA-তে 16 ex officio সদস্য ও Member-Secretary\n- জরিমানা **₹1 লক্ষ থেকে ₹50 লক্ষ** (ক্ষতি বেশি হলে বেশি; অপরাধ চলতে থাকলে আরও ₹1 কোটি পর্যন্ত); আপিল **National Green Tribunal**-এ\n- বৈদ্য, হাকিম, নিবন্ধিত AYUSH চিকিৎসক, স্থানীয় চাষি ও চাষ করা ভেষজ গাছের জন্য SBB-কে আগাম জানাতে হয় না (ভেষজ গাছে BMC-র certificate of origin)\n- মানুষের জিনগত উপাদান জৈব সম্পদ নয়\n- Nagoya Protocol যোগ হয়েছে; **Biodiversity Heritage Site** ঘোষণা করে রাজ্য সরকার'),
    tableItem('Pesticide label triangle', 'কীটনাশক লেবেলের ত্রিভুজ',
      [['Colour', 'রং'], ['Class', 'শ্রেণি'], ['Word', 'শব্দ'], ['Oral LD50 (mg/kg)', 'Oral LD50 (mg/kg)']],
      [
        [['Red', 'লাল'], ['Extremely toxic', 'চরম বিষাক্ত'], ['POISON + skull', 'POISON + খুলি'], s('1-50')],
        [['Yellow', 'হলুদ'], ['Highly toxic', 'অত্যন্ত বিষাক্ত'], s('POISON'), s('51-500')],
        [['Blue', 'নীল'], ['Moderately toxic', 'মাঝারি বিষাক্ত'], s('DANGER'), s('501-5000')],
        [['Green', 'সবুজ'], ['Slightly toxic', 'সামান্য বিষাক্ত'], s('CAUTION'), ['more than 5000', '5000-এর বেশি']],
      ]),
    item('Insecticides Act and plant quarantine', 'Insecticides Act ও উদ্ভিদ সঙ্গনিরোধ',
      '- **Central Insecticides Board** advises (Chairman: Director General of Health Services); **Registration Committee** registers; the State gives **licences**\n- Appeal against refusal goes to the Central Government; urgent ban up to **60 days**\n- DPPQ&S is headed by the **Plant Protection Adviser**: pest management, locust control, quarantine, pesticide regulation\n- Import needs a permit or release order; export needs a **phytosanitary certificate** (IPPC, 1951)\n- Cuttings, saplings and tissue culture plants may need **Post Entry Quarantine**\n- Schedules of the 2003 Order: IV banned, V restricted, VI extra declarations, VII with phytosanitary certificate',
      '- **Central Insecticides Board** পরামর্শ দেয় (চেয়ারম্যান: Director General of Health Services); **Registration Committee** নিবন্ধন করে; রাজ্য **লাইসেন্স** দেয়\n- নিবন্ধন না দিলে কেন্দ্রীয় সরকারের কাছে আপিল; জরুরি নিষেধাজ্ঞা **60 দিন** পর্যন্ত\n- DPPQ&S-এর প্রধান **Plant Protection Adviser**: কীট ব্যবস্থাপনা, পঙ্গপাল দমন, সঙ্গনিরোধ, কীটনাশক নিয়ন্ত্রণ\n- আমদানিতে permit বা release order লাগে; রপ্তানিতে **phytosanitary certificate** (IPPC, 1951)\n- কাটিং, চারা ও tissue culture গাছের **Post Entry Quarantine** লাগতে পারে\n- 2003 Order-এর Schedule: IV নিষিদ্ধ, V সীমিত, VI অতিরিক্ত ঘোষণা, VII phytosanitary certificate-সহ'),
  ],
  speed_tricks: [
    item('Years in order', 'সালগুলো ক্রমে', '1914 DIP, 1966 Seeds, 1968 Insecticides, 1983 Seed Control, 2001 PPV and FR, 2002 Biodiversity, 2003 Plant Quarantine, 2023 Biodiversity amendment.', '1914 DIP, 1966 বীজ, 1968 কীটনাশক, 1983 Seed Control, 2001 PPV and FR, 2002 জীববৈচিত্র্য, 2003 Plant Quarantine, 2023 জীববৈচিত্র্য সংশোধনী।', 10),
    item('Fund gives away the Act', 'তহবিল দেখে আইন চেনো', '**Gene** Fund means PPV and FR Act. **Biodiversity** Fund means Biological Diversity Act.', '**Gene** Fund মানে PPV and FR Act। **Biodiversity** Fund মানে Biological Diversity Act।', 8),
    item('Traffic light of poison', 'বিষের রং', 'Danger falls in this order: Red, Yellow, Blue, Green.', 'বিপদ কমে এই ক্রমে: লাল, হলুদ, নীল, সবুজ।', 8),
  ],
  common_traps: [
    t('Certification of seed is voluntary; labelling of notified seed is compulsory.', 'বীজ certification স্বেচ্ছামূলক; notified বীজে লেবেল বাধ্যতামূলক।'),
    t('Do not mix the seats: NBA is at **Chennai**, the PPV and FR Authority at **New Delhi**, plant quarantine headquarters at **Faridabad**.', 'দপ্তর গুলিয়ো না: NBA **চেন্নাই**, PPV and FR Authority **নতুন দিল্লি**, plant quarantine সদর **ফরিদাবাদ**।'),
    t('Plant Quarantine Order, 2003 comes under the **DIP Act, 1914**, not under the Insecticides Act.', 'Plant Quarantine Order, 2003 **DIP Act, 1914**-এর অধীন, Insecticides Act-এর নয়।'),
    t('A draft Bill is not an Act.', 'খসড়া বিল আইন নয়।'),
  ],
}];
