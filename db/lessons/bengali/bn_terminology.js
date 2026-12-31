'use strict';

const { T, E, rule, sec, table } = require('../kit');

/** Office term and its Bengali word, the same in both languages. */
const terms = (rows) => table([['English', 'ইংরেজি'], ['Bengali', 'পরিভাষা']], rows.map(([en, bn]) => [en, `**${bn}**`]));

module.exports = {
  subject: 'bengali',
  topic: 'bn_terminology',
  title: T('Office terms in Bengali (পরিভাষা)', 'পরিভাষা'),
  emoji: '🗂️',
  intro: T(
    'An office letter in Bengali does not say "agenda"; it says আলোচ্যসূচি. The fixed Bengali word for an English office word is its পরিভাষা. An Office Executive uses these words every day, so learn them by the work they do.',
    'অফিসের বাংলা চিঠিতে "agenda" লেখা হয় না, লেখা হয় "আলোচ্যসূচি"। ইংরেজি কাজের শব্দের জন্য ঠিক করা বাংলা শব্দই পরিভাষা। Office Executive-এর কাজে এগুলো রোজ লাগে, তাই কাজ ধরে ধরে শেখো।',
  ),
  levels: [
    {
      level: 'basic',
      sections: [
        sec('What is পরিভাষা?', 'পরিভাষা কী?',
          T(`It is the agreed Bengali word for a special English word.

- Employee = **কর্মচারী**
- Employer = **নিয়োগকর্তা**
- Income tax = **আয়কর**

The exam gives the English word and four Bengali words, or the other way round.`,
          `বিশেষ কাজের ইংরেজি শব্দের জন্য ঠিক করা বাংলা শব্দ হল পরিভাষা।

- Employee = **কর্মচারী**
- Employer = **নিয়োগকর্তা**
- Income tax = **আয়কর**

পরীক্ষায় ইংরেজি শব্দ দিয়ে বাংলা জানতে চায়, বা বাংলা দিয়ে ইংরেজি।`)),
        sec('Job and leave', 'চাকরি আর ছুটি',
          terms([
            ['Application', 'আবেদন'], ['Applicant', 'আবেদনকারী'], ['Appointment letter', 'নিয়োগপত্র'],
            ['Employer / Employee', 'নিয়োগকর্তা / কর্মচারী'], ['Transfer', 'বদলি'], ['Resignation', 'পদত্যাগ'], ['Retirement', 'অবসর'],
            ['Casual leave', 'নৈমিত্তিক ছুটি'], ['Earned leave', 'অর্জিত ছুটি'], ['Maternity leave', 'প্রসূতি ছুটি'],
          ])),
        sec('Money', 'টাকাপয়সা',
          terms([
            ['Salary', 'বেতন'], ['Allowance', 'ভাতা'], ['Dearness allowance', 'মহার্ঘ ভাতা'], ['Pension', 'অবসর ভাতা'],
            ['Advance', 'অগ্রিম'], ['Arrear', 'বকেয়া'], ['Instalment', 'কিস্তি'], ['Loan', 'ঋণ'], ['Tax', 'কর'],
            ['Fine', 'জরিমানা'], ['Receipt', 'রসিদ'],
          ])),
        sec('Papers on the desk', 'টেবিলের কাগজ',
          terms([
            ['File', 'নথি'], ['Draft', 'খসড়া'], ['Notice', 'বিজ্ঞপ্তি'], ['Report', 'প্রতিবেদন'], ['Tender', 'দরপত্র'],
            ['Contract', 'চুক্তি'], ['Identity card', 'পরিচয়পত্র'], ['Admit card', 'প্রবেশপত্র'],
          ])),
      ],
      examples: [
        E(T('Bengali for "Arrear": অগ্রিম / বকেয়া / ভাতা / কিস্তি', '‘Arrear’-এর পরিভাষা: অগ্রিম / বকেয়া / ভাতা / কিস্তি'),
          [T('Arrear is money that is still due.', 'Arrear মানে যে টাকা এখনও পাওনা।'), T('অগ্রিম is advance, ভাতা is allowance, কিস্তি is instalment.', 'অগ্রিম হল advance, ভাতা হল allowance, কিস্তি হল instalment।')],
          T('**বকেয়া**', 'উত্তর: **বকেয়া**')),
        E(T('Which English word is নিয়োগকর্তা: Employee or Employer?', 'নিয়োগকর্তা কোনটি: Employee না Employer?'),
          [T('নিয়োগ is giving a job, কর্তা is the one who does it.', 'নিয়োগ মানে কাজ দেওয়া, কর্তা মানে যে দেয়।'), T('The one who gives the job is the employer.', 'যে কাজ দেয় সে employer।')],
          T('**Employer**', 'উত্তর: **Employer** (নিয়োগকর্তা)')),
      ],
    },
    {
      level: 'intermediate',
      sections: [
        sec('Meetings', 'সভা',
          terms([
            ['Agenda', 'আলোচ্যসূচি'], ['Minutes', 'কার্যবিবরণ'], ['Session', 'অধিবেশন'], ['Adjournment', 'মুলতুবি'],
            ['Proposal', 'প্রস্তাব'], ['Amendment', 'সংশোধন'], ['Approval', 'অনুমোদন'], ['Recommendation', 'সুপারিশ'],
            ['Objection', 'আপত্তি'], ['Sub-committee', 'উপ-সমিতি'], ['Advisory committee', 'উপদেষ্টা সমিতি'],
          ]),
          T('**Agenda** is before the meeting: what we will discuss. **Minutes** are after it: what was decided.', '**Agenda** সভার আগে: কী আলোচনা হবে। **Minutes** সভার পরে: কী ঠিক হল।')),
        sec('Government', 'সরকার',
          terms([
            ['Constitution', 'সংবিধান'], ['Parliament', 'সংসদ'], ['Cabinet', 'মন্ত্রিসভা'], ['Ministry', 'মন্ত্রণালয়'],
            ['Act', 'আইন'], ['Ordinance', 'অধ্যাদেশ'], ['Election', 'নির্বাচন'], ['Nomination', 'মনোনয়ন'],
            ['Constituency', 'নির্বাচন ক্ষেত্র'], ['Census', 'জনগণনা'], ['Democracy', 'গণতন্ত্র'],
          ])),
        sec('Court', 'আদালত',
          terms([
            ['Plaintiff', 'বাদী'], ['Accused', 'আসামি'], ['Witness', 'সাক্ষী'], ['Hearing', 'শুনানি'], ['Judgement', 'রায়'],
            ['Bail', 'জামিন'], ['Warrant', 'পরোয়ানা'], ['Affidavit', 'হলফনামা'], ['Investigation', 'তদন্ত'],
            ['Charge sheet', 'অভিযোগপত্র'],
          ])),
        sec('Break the Bengali word', 'বাংলা শব্দটা ভাঙো',
          T(`Many terms tell their own meaning:

- মান (honour) + হানি (loss) = **মানহানি**, defamation
- স্ব (own) + শাসিত (ruled) = **স্বশাসিত**, autonomous
- দর (price) + পত্র (paper) = **দরপত্র**, tender
- অ (without) + বৈতনিক (paid) = **অবৈতনিক**, honorary
- জাতীয় (national) + করণ (making) = **জাতীয়করণ**, nationalization`,
          `অনেক পরিভাষা নিজেই নিজের অর্থ বলে দেয়:

- মান + হানি = **মানহানি**, defamation
- স্ব (নিজ) + শাসিত = **স্বশাসিত**, autonomous
- দর (দাম) + পত্র = **দরপত্র**, tender
- অ (নেই) + বৈতনিক (বেতন আছে এমন) = **অবৈতনিক**, honorary
- জাতীয় + করণ = **জাতীয়করণ**, nationalization`)),
      ],
      examples: [
        E(T('Bengali for "Minutes" of a meeting: আলোচ্যসূচি / কার্যবিবরণ / অধিবেশন / মুলতুবি', 'সভার ‘Minutes’: আলোচ্যসূচি / কার্যবিবরণ / অধিবেশন / মুলতুবি'),
          [T('It is not the minute of a clock here.', 'এখানে ঘড়ির মিনিট নয়।'), T('It is the record (বিবরণ) of the work (কার্য).', 'সভার কার্য-এর বিবরণ।')],
          T('**কার্যবিবরণ**', 'উত্তর: **কার্যবিবরণ**')),
        E(T('Bengali for "Ordinance": আইন / অধ্যাদেশ / আদেশ / সংবিধান', '‘Ordinance’: আইন / অধ্যাদেশ / আদেশ / সংবিধান'),
          [T('আইন is an act, আদেশ an order, সংবিধান the constitution.', 'আইন হল act, আদেশ হল order, সংবিধান হল constitution।'), T('An ordinance is brought when the house is not sitting.', 'আইনসভা না বসলে জারি হয় ordinance।')],
          T('**অধ্যাদেশ**', 'উত্তর: **অধ্যাদেশ**')),
      ],
    },
    {
      level: 'advanced',
      sections: [
        sec('Harder office words', 'কঠিন অফিসের শব্দ',
          terms([
            ['Ad hoc', 'তদর্থক'], ['Interim', 'অন্তর্বর্তী'], ['Ex-officio', 'পদহেতু'], ['Deputation', 'প্রতিনিয়োগ'], ['Lien', 'পূর্বস্বত্ব'],
            ['Tenure', 'মেয়াদ'], ['Suspension', 'সাময়িক বরখাস্ত'], ['Honorarium', 'সম্মানদক্ষিণা'], ['Jurisdiction', 'অধিকারক্ষেত্র'],
            ['Precedent', 'নজির'], ['Attestation', 'প্রত্যয়ন'], ['Ratification', 'অনুসমর্থন'], ['Code of conduct', 'আচার সংহিতা'],
            ['Provident fund', 'ভবিষ্য-নিধি'],
          ])),
        sec('Land, business and accounts', 'জমি, ব্যবসা আর হিসাব',
          terms([
            ['Audit', 'নিরীক্ষা'], ['Ledger', 'খতিয়ান'], ['Revenue', 'রাজস্ব'], ['Expenditure', 'ব্যয়'], ['Subsidy', 'ভর্তুকি'],
            ['Dividend', 'লভ্যাংশ'], ['Inflation', 'মুদ্রাস্ফীতি'], ['Monopoly', 'একচেটিয়া'], ['Barter', 'পণ্য বিনিময়'],
            ['Auction', 'নিলাম'], ['Lease', 'ইজারা'], ['Mortgage', 'বন্ধক'], ['Encroachment', 'জবরদখল'], ['Eviction', 'উচ্ছেদ'],
            ['Embezzlement', 'তছরুপ'],
          ])),
        sec('English words that look alike', 'দেখতে কাছাকাছি ইংরেজি শব্দ',
          table([['Word', 'শব্দ'], ['Not to be mixed with', 'যার সঙ্গে গুলিয়ে যায়']], [
            ['Audit = **নিরীক্ষা**', 'Auditorium = **প্রেক্ষাগৃহ**'],
            ['Honorary = **অবৈতনিক**', 'Honorarium = **সম্মানদক্ষিণা**'],
            ['Resignation = **পদত্যাগ**', 'Reservation = **সংরক্ষণ**'],
            ['Constitution = **সংবিধান**', 'Constituency = **নির্বাচন ক্ষেত্র**'],
            ['Remuneration = **পারিশ্রমিক**', 'Recommendation = **সুপারিশ**'],
            ['Annexure = **সংযোজনী**', 'Appendix = **পরিশিষ্ট**'],
          ])),
      ],
      examples: [
        E(T('"The club has an honorary secretary." Does the secretary get a salary?', '"ক্লাবের honorary secretary": তিনি কি বেতন পান?'),
          [T('Honorary is অবৈতনিক.', 'Honorary হল অবৈতনিক।'), T('অ + বৈতনিক means without salary.', 'অ + বৈতনিক মানে বেতন নেই।')],
          T('**No**', 'উত্তর: **না, পদটি অবৈতনিক**')),
        E(T('Bengali for "Auditorium": নিরীক্ষা / প্রেক্ষাগৃহ / কোষাগার / কর্মশালা', '‘Auditorium’: নিরীক্ষা / প্রেক্ষাগৃহ / কোষাগার / কর্মশালা'),
          [T('নিরীক্ষা is audit: the English words look alike, that is the trap.', 'নিরীক্ষা হল audit: ইংরেজি শব্দ দুটি দেখতে এক রকম, এটাই ফাঁদ।'), T('A hall for shows is প্রেক্ষাগৃহ.', 'অনুষ্ঠান দেখার ঘর প্রেক্ষাগৃহ।')],
          T('**প্রেক্ষাগৃহ**', 'উত্তর: **প্রেক্ষাগৃহ**')),
      ],
    },
  ],
  strategy: {
    heading: T('How to answer', 'কীভাবে উত্তর করবে'),
    sections: [
      sec('1. Where is the word used?', '১. শব্দটা কোথায় লাগে?', T('Office, court, bank or government? Cut the options from another place.', 'অফিস, আদালত, ব্যাঙ্ক না সরকার? অন্য জায়গার শব্দ কেটে দাও।')),
      sec('2. Break the Bengali word', '২. বাংলা শব্দ ভাঙো', T('দর + পত্র, মান + হানি, আয় + কর.', 'দর + পত্র, মান + হানি, আয় + কর।')),
      sec('3. Translate the options back', '৩. উল্টো দিকে ভাবো', T('Say the English word for each option. The ones that do not match go out.', 'প্রতিটি বিকল্পের ইংরেজি বলো। যেগুলো মেলে না সেগুলো বাদ যায়।')),
      sec('4. Beware of sound', '৪. শুনতে মিল মানেই ঠিক নয়', T('Audit and auditorium, honorary and honorarium are different things.', 'Audit আর auditorium, honorary আর honorarium আলাদা জিনিস।')),
    ],
  },
  practice: E(T('Bengali for "Casual leave": অর্জিত ছুটি / নৈমিত্তিক ছুটি / প্রসূতি ছুটি / গড় ছুটি', '‘Casual leave’: অর্জিত ছুটি / নৈমিত্তিক ছুটি / প্রসূতি ছুটি / গড় ছুটি'),
    [T('অর্জিত is earned, প্রসূতি is maternity.', 'অর্জিত হল earned, প্রসূতি হল maternity।'), T('Leave for a sudden need is casual leave.', 'হঠাৎ দরকারের ছুটি casual leave।')],
    T('**নৈমিত্তিক ছুটি**', 'উত্তর: **নৈমিত্তিক ছুটি**')),
  rules: [
    rule('-পত্র', '-পত্র', 'A paper: নিয়োগপত্র, প্রবেশপত্র, দরপত্র, অভিযোগপত্র.', 'কাগজ বোঝায়: নিয়োগপত্র, প্রবেশপত্র, দরপত্র, অভিযোগপত্র।'),
    rule('-করণ', '-করণ', 'Making it so (-ization): জাতীয়করণ, বিকেন্দ্রীকরণ.', 'কোনো কিছু করে তোলা (-ization): জাতীয়করণ, বিকেন্দ্রীকরণ।'),
    rule('Agenda and minutes', 'Agenda আর minutes', 'Before the meeting আলোচ্যসূচি, after it কার্যবিবরণ.', 'সভার আগে আলোচ্যসূচি, পরে কার্যবিবরণ।'),
    rule('Employer and employee', 'Employer আর employee', '-er gives the job, -ee gets it.', '-er কাজ দেয়, -ee কাজ পায়।'),
    rule('Permanent and temporary', 'Permanent আর temporary', 'স্থায়ী and অস্থায়ী.', 'স্থায়ী আর অস্থায়ী।'),
  ],
  tips: [
    T('Minutes of a meeting have nothing to do with time.', 'সভার minutes-এর সঙ্গে সময়ের যোগ নেই।'),
    T('Advance is অগ্রিম, arrear is বকেয়া: one is early, the other is late.', 'Advance অগ্রিম, arrear বকেয়া: একটি আগে, অন্যটি পরে।'),
    T('পদত্যাগ is leaving by oneself; অবসর comes at the end of service.', 'পদত্যাগ নিজে ছাড়া; অবসর আসে চাকরির শেষে।'),
    T('Read office notices in Bengali and mark five new terms a day.', 'বাংলায় লেখা অফিসের নোটিস পড়ো, রোজ পাঁচটি নতুন পরিভাষা দাগাও।'),
  ],
};
