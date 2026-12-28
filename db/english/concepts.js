'use strict';

/**
 * English concept map (roadmap §6, D-08): the one link between the Book, Sentence Builder, Spoken English, the
 * mocks, spaced revision and daily practice. Every practice item and every AI-detected mistake names exactly one
 * concept; the parts that teach a concept are found from the chapter files (a part lists its concepts), so this file
 * never repeats part ids.
 *
 *   id       dotted lowercase, e.g. tense.present_simple.third_person_s — never renamed once used (progress data
 *            and stored mistakes refer to it); retire one by leaving it in place with `retired: true`
 *   chapter  the chapter that mainly teaches it (course.js id)
 *   title    { en, bn } — short, what the student sees in "weak topics"
 *
 * Concepts are added level by level as chapters are written. Current coverage: Level 0, Level 1, Level 2, Level 3 (from L3-01).
 */

const k = (id, chapter, en, bn) => Object.freeze({ id, chapter, title: Object.freeze({ en, bn }) });

const CONCEPTS = Object.freeze([
  // L0-01 Alphabet and sounds
  k('alphabet.letters', 'L0-01', 'The 26 letters', '২৬টি অক্ষর'),
  k('alphabet.capital_small', 'L0-01', 'Capital and small letters', 'বড় ও ছোট হাতের অক্ষর'),
  k('alphabet.letter_vs_sound', 'L0-01', 'Letter name vs letter sound', 'অক্ষরের নাম বনাম উচ্চারণ'),
  k('sound.confusable', 'L0-01', 'Sounds Bengali speakers mix up', 'যে উচ্চারণগুলো গুলিয়ে যায়'),
  k('sound.silent_letters', 'L0-01', 'Silent letters', 'নীরব অক্ষর (Silent letter)'),
  // L0-02 Vowels and consonants
  k('vowel.letters', 'L0-02', 'Vowel and consonant letters', 'স্বরবর্ণ ও ব্যঞ্জনবর্ণ'),
  k('vowel.sound_vs_letter', 'L0-02', 'Vowel sound vs vowel letter', 'স্বরধ্বনি বনাম স্বরবর্ণ'),
  k('vowel.syllables', 'L0-02', 'Syllables', 'শব্দাংশ (Syllable)'),
  // L0-03 Words and formation
  k('word.prefix', 'L0-03', 'Prefixes', 'উপসর্গ (Prefix)'),
  k('word.suffix', 'L0-03', 'Suffixes', 'প্রত্যয় (Suffix)'),
  k('word.compound', 'L0-03', 'Compound words and word families', 'যৌগিক শব্দ ও শব্দ-পরিবার'),
  // L0-04 Parts of speech
  k('pos.identify', 'L0-04', 'Identifying parts of speech', 'পদ চেনা'),
  k('pos.same_word_different_job', 'L0-04', 'Same word, different part of speech', 'একই শব্দ, ভিন্ন পদ'),
  // L0-05 Subject, verb, object
  k('svo.subject', 'L0-05', 'Finding the subject', 'Subject (কর্তা) চেনা'),
  k('svo.verb', 'L0-05', 'Finding the verb', 'Verb (ক্রিয়া) চেনা'),
  k('svo.object', 'L0-05', 'Finding the object', 'Object (কর্ম) চেনা'),
  k('svo.order', 'L0-05', 'English word order: Subject + Verb + Object', 'ইংরেজির শব্দক্রম: Subject + Verb + Object'),
  // L0-06 Basic sentence structure
  k('sentence.capital_full_stop', 'L0-06', 'Capital letter and full stop', 'বড় হাতের অক্ষর ও full stop (.)'),
  k('sentence.be_complement', 'L0-06', 'Subject + am/is/are + word', 'Subject + am/is/are + শব্দ'),
  k('sentence.place_time_order', 'L0-06', 'Order of place and time', 'স্থান ও সময়ের শব্দের ক্রম'),
  // L0-07 Singular and plural
  k('number.plural_s_es', 'L0-07', 'Plurals with -s and -es', '-s ও -es দিয়ে বহুবচন'),
  k('number.plural_ies_ves', 'L0-07', 'Plurals with -ies and -ves', '-ies ও -ves দিয়ে বহুবচন'),
  k('number.irregular_plural', 'L0-07', 'Irregular plurals', 'অনিয়মিত বহুবচন'),
  k('number.uncountable', 'L0-07', 'Uncountable nouns', 'যে বিশেষ্য গোনা যায় না (Uncountable)'),
  k('number.plural_after_number', 'L0-07', 'Plural after numbers', 'সংখ্যার পরে বহুবচন'),
  // L0-08 Articles (basic)
  k('article.a_an_sound', 'L0-08', 'A or an: the sound rule', 'A না an: উচ্চারণের নিয়ম'),
  k('article.the_specific', 'L0-08', '"The" for a known thing', 'নির্দিষ্ট জিনিসের আগে "the"'),
  k('article.zero_basic', 'L0-08', 'No article', 'যেখানে article বসে না'),
  // L0-09 Pronouns (basic)
  k('pronoun.subject_object', 'L0-09', 'I/me, he/him: subject and object forms', 'I/me, he/him: কর্তা ও কর্মের রূপ'),
  k('pronoun.possessive', 'L0-09', 'My/mine: possessive forms', 'My/mine: সম্বন্ধের রূপ'),
  k('pronoun.he_she_it', 'L0-09', 'He, she or it for the Bengali "se"', '"সে"-র জন্য he, she না it'),
  k('pronoun.person_number', 'L0-09', 'Person and number', 'Person ও number: কে বলছে, কতজন'),
  // L0-10 Prepositions (basic)
  k('prep.place_basic', 'L0-10', 'In, on, under, at for places', 'স্থানের preposition: in, on, under, at'),
  k('prep.time_in_on_at', 'L0-10', 'In, on, at for time', 'সময়ের preposition: in, on, at'),
  k('prep.to_from_with_by', 'L0-10', 'To, from, with, by', 'To, from, with, by-এর ব্যবহার'),
  k('prep.bengali_case_endings', 'L0-10', 'Bengali case endings into prepositions', 'বাংলা বিভক্তি (-এ, -তে, -র, -কে) থেকে preposition'),
  // L0-11 Helping verbs (basic)
  k('aux.be_forms', 'L0-11', 'Am, is, are, was, were', 'Am, is, are, was, were-এর ব্যবহার'),
  k('aux.have_forms', 'L0-11', 'Have, has, had', 'Have, has, had-এর ব্যবহার'),
  k('aux.do_forms', 'L0-11', 'Do, does, did', 'Do, does, did-এর ব্যবহার'),
  k('aux.helping_vs_main', 'L0-11', 'Helping verb vs main verb', 'সাহায্যকারী ক্রিয়া বনাম মূল ক্রিয়া'),

  // L1-01 Noun
  k('noun.proper_common', 'L1-01', 'Proper and common nouns', 'নামবাচক ও জাতিবাচক বিশেষ্য'),
  k('noun.collective', 'L1-01', 'Collective nouns', 'সমষ্টিবাচক বিশেষ্য (Collective noun)'),
  k('noun.material_abstract', 'L1-01', 'Material and abstract nouns', 'বস্তুবাচক ও ভাববাচক বিশেষ্য'),
  k('noun.countable_uncountable', 'L1-01', 'Countable or uncountable', 'গণনাযোগ্য না অগণনাযোগ্য'),
  k('noun.gender', 'L1-01', 'Gender of nouns', 'বিশেষ্যের লিঙ্গ'),
  k('noun.possessive', 'L1-01', "Possessive: 's or of", "সম্বন্ধ পদ: 's না of"),
  // L1-02 Pronoun
  k('pronoun.reflexive', 'L1-02', 'Reflexive and emphatic pronouns', 'আত্মবাচক ও জোর-দেওয়া সর্বনাম (myself)'),
  k('pronoun.demonstrative_interrogative', 'L1-02', 'This / that, who / which / what', 'নির্দেশক ও প্রশ্নবাচক সর্বনাম'),
  k('pronoun.relative_basic', 'L1-02', 'Who, which, that: first look', 'সম্বন্ধবাচক সর্বনাম: who, which, that'),
  k('pronoun.indefinite', 'L1-02', 'Someone, everyone, each, none', 'অনির্দিষ্ট সর্বনাম: someone, everyone, each, none'),
  k('pronoun.case_errors', 'L1-02', 'Between you and me, than I', 'সর্বনামের সাধারণ ভুল: between you and me, than I'),
  // L1-03 Verb
  k('verb.transitive_intransitive', 'L1-03', 'Transitive and intransitive verbs', 'সকর্মক ও অকর্মক ক্রিয়া'),
  k('verb.regular_forms', 'L1-03', 'Regular verbs: V1, V2, V3 and -ed spelling', 'নিয়মিত ক্রিয়া: V1, V2, V3 ও -ed-এর বানান'),
  k('verb.irregular_forms', 'L1-03', 'Irregular verbs in groups', 'অনিয়মিত ক্রিয়া (দলে ভাগ করে)'),
  k('verb.linking', 'L1-03', 'Linking verbs (seem, become, look, feel)', 'সংযোজক ক্রিয়া (seem, become, look, feel)'),
  // L1-04 Adjective
  k('adj.position_kinds', 'L1-04', 'Where adjectives go and their kinds', 'বিশেষণের অবস্থান ও প্রকার'),
  k('adj.order', 'L1-04', 'Order of adjectives', 'একাধিক বিশেষণের ক্রম'),
  k('adj.some_any_each_every', 'L1-04', 'Some / any, each / every', 'Some / any, each / every-এর ব্যবহার'),
  k('adj.ed_ing', 'L1-04', '-ed and -ing adjectives (bored / boring)', '-ed ও -ing বিশেষণ (bored / boring)'),
  k('adj.vs_adverb', 'L1-04', 'Adjective or adverb', 'বিশেষণ না ক্রিয়া-বিশেষণ'),
  k('adj.determiners', 'L1-04', 'Determiners: a, the, my, this, each, many, much, both', 'Determiner: বিশেষ্যের আগের ছোট শব্দ'),
  // L1-05 Adverb
  k('adv.forming_ly', 'L1-05', 'Forming adverbs with -ly', '-ly দিয়ে ক্রিয়া-বিশেষণ তৈরি'),
  k('adv.manner_place_time', 'L1-05', 'Manner, place and time: order', 'ধরন, স্থান ও সময়ের ক্রিয়া-বিশেষণ ও ক্রম'),
  k('adv.frequency', 'L1-05', 'Adverbs of frequency and their position', 'কতবার — always, often, never-এর অবস্থান'),
  k('adv.degree_too_enough', 'L1-05', 'Very, too and enough', 'Very, too ও enough'),
  k('adv.confusing_pairs', 'L1-05', 'Hard / hardly, late / lately, near / nearly', 'বিভ্রান্তিকর জোড়া — hard / hardly, late / lately'),
  // L1-06 Preposition
  k('prep.time_detail', 'L1-06', 'Since, for, during, by, until', 'সময়ের preposition: since, for, during, by, until'),
  k('prep.between_among_beside', 'L1-06', 'Between / among, beside / besides', 'Between বনাম among, beside বনাম besides'),
  k('prep.movement', 'L1-06', 'Into, onto, across, through', 'গতির preposition: into, onto, across, through'),
  k('prep.by_with_about', 'L1-06', 'By / with, about / of / for', 'By বনাম with, আর about, of, for'),
  k('prep.end_of_question', 'L1-06', 'Prepositions with verbs and at the end of questions', 'ক্রিয়ার সঙ্গে preposition ও প্রশ্নের শেষে preposition'),
  // L1-07 Conjunction
  k('conj.coordinating', 'L1-07', 'And, but, or, so, yet', 'সংযোজক: and, but, or, so, yet'),
  k('conj.subordinating', 'L1-07', 'Because, although, when, if, unless', 'অধীন বাক্যাংশের সংযোজক: because, although, when, if, unless'),
  k('conj.correlative', 'L1-07', 'Either…or, neither…nor, both…and, not only…but also', 'জোড়া সংযোজক: either…or, neither…nor, not only…but also'),
  k('conj.vs_preposition', 'L1-07', 'Because / because of, although / despite, while / during', 'Because বনাম because of, although বনাম despite'),
  k('conj.fixed_pairs_errors', 'L1-07', 'Fixed pairs and common errors (no sooner…than, lest…should)', 'নির্দিষ্ট জোড়া ও সাধারণ ভুল (no sooner…than, lest…should)'),
  // L1-08 Interjection
  k('interj.common', 'L1-08', 'Common interjections and their feelings', 'প্রচলিত interjection ও তাদের অনুভূতি'),
  k('interj.punctuation', 'L1-08', 'Punctuation with interjections', 'Interjection-এর সঙ্গে বিরামচিহ্ন'),
  k('interj.speech_vs_formal', 'L1-08', 'Interjections in speech and formal writing', 'কথায় ও আনুষ্ঠানিক লেখায় interjection'),
  // L1-09 Articles in Detail
  k('article.sound_detail', 'L1-09', 'A / an with abbreviations and tricky sounds', 'সংক্ষিপ্ত রূপ ও কঠিন উচ্চারণে a / an'),
  k('article.the_uses', 'L1-09', 'Uses of the', 'The-এর ব্যবহার: অদ্বিতীয়, superlative, নদী, বাদ্যযন্ত্র'),
  k('article.zero_detail', 'L1-09', 'No article: meals, languages, games, institutions', 'যেখানে article নেই: খাবার, ভাষা, খেলা, প্রতিষ্ঠান'),
  k('article.proper_nouns', 'L1-09', 'Articles with proper nouns', 'নামবাচক বিশেষ্যের সঙ্গে article'),
  k('article.exam_traps', 'L1-09', 'Article position and exam traps', 'Article-এর অবস্থান ও পরীক্ষার ফাঁদ'),
  // L1-10 Subject-Verb Agreement
  k('sva.basic', 'L1-10', 'The basic rule: singular subject, singular verb', 'মূল নিয়ম: একবচন কর্তা, একবচন ক্রিয়া'),
  k('sva.there_is_are', 'L1-10', 'There is / there are, here is / here are', 'There is / there are-এর মিল'),
  k('sva.joined_subjects', 'L1-10', 'Subjects joined by and, with, or, nor', 'and, with, or, nor দিয়ে জোড়া কর্তা'),
  k('sva.indefinite_collective', 'L1-10', 'Each, everyone, nobody and collective nouns', 'Each, everyone, nobody ও সমষ্টিবাচক বিশেষ্যের মিল'),
  k('sva.plural_looking', 'L1-10', 'News, mathematics, amounts and pairs', 'News, mathematics, পরিমাণ ও জোড়া জিনিসের মিল'),
  // L1-11 Auxiliary Verbs
  k('aux.be_main_aux', 'L1-11', 'Be as main verb and as auxiliary; be to, being', 'Be — মূল ক্রিয়া ও সাহায্যকারী; be to, being'),
  k('aux.do_emphasis', 'L1-11', 'Do in questions, negatives, emphasis and as a substitute', 'Do — প্রশ্ন, না-বাচক, জোর ও পুনরাবৃত্তি এড়াতে'),
  k('aux.have_uses', 'L1-11', 'Have: perfect, possession, have got, have to', 'Have — perfect, অধিকার, have got, have to'),
  k('aux.short_answers', 'L1-11', 'Short answers, so do I, neither do I', 'ছোট উত্তর, so do I, neither do I'),
  k('aux.contractions', 'L1-11', 'Contractions: isn\'t, won\'t, it\'s / its', 'সংক্ষিপ্ত রূপ: isn\'t, won\'t, it\'s বনাম its'),
  // L1-12 Modal Verbs
  k('modal.can_could', 'L1-12', 'What modals are; can, could, be able to', 'Modal কী; can, could, be able to'),
  k('modal.may_might', 'L1-12', 'May and might: permission and possibility', 'May ও might: অনুমতি ও সম্ভাবনা'),
  k('modal.must_have_to', 'L1-12', 'Must and have to: obligation and certainty', 'Must ও have to: বাধ্যবাধকতা ও নিশ্চিত অনুমান'),
  k('modal.should_ought', 'L1-12', 'Should and ought to: advice and duty', 'Should ও ought to: পরামর্শ ও কর্তব্য'),
  k('modal.will_would_shall', 'L1-12', 'Will, would, shall: future, offers, requests', 'Will, would, shall: ভবিষ্যৎ, প্রস্তাব, অনুরোধ'),
  k('modal.need_dare_used_to', 'L1-12', 'Need, dare, used to', 'Need, dare ও used to-র ব্যবহার'),
  // L1-13 Punctuation and Capital Letters
  k('punct.capitals', 'L1-13', 'Capital letters: names, days, languages, titles', 'বড় হাতের অক্ষর: নাম, দিন, ভাষা, পদবি'),
  k('punct.end_marks', 'L1-13', 'Full stop, question mark, exclamation mark', 'Full stop, প্রশ্নচিহ্ন, বিস্ময়চিহ্ন'),
  k('punct.comma', 'L1-13', 'The comma', 'কমা (,)-র ব্যবহার'),
  k('punct.apostrophe', 'L1-13', 'The apostrophe: possession and contractions', 'Apostrophe: সম্বন্ধ ও সংক্ষিপ্ত রূপ'),
  k('punct.quotes_colon_semicolon', 'L1-13', 'Quotation marks, colon and semicolon', 'উদ্ধৃতিচিহ্ন, কোলন ও সেমিকোলন'),
  // L1-14 Basic Sentence Types
  k('stype.assertive', 'L1-14', 'Assertive sentences: affirmative and negative', 'বিবৃতিমূলক বাক্য: হ্যাঁ-বাচক ও না-বাচক'),
  k('stype.interrogative', 'L1-14', 'Interrogative sentences: yes/no and wh- questions', 'প্রশ্নবোধক বাক্য: হ্যাঁ/না ও wh- প্রশ্ন'),
  k('stype.imperative', 'L1-14', 'Imperative sentences: command, request, advice', 'আদেশ, অনুরোধ ও উপদেশমূলক বাক্য'),
  k('stype.exclamatory_optative', 'L1-14', 'Exclamatory and optative sentences', 'বিস্ময়সূচক ও প্রার্থনাসূচক বাক্য'),
  k('stype.identify', 'L1-14', 'Identifying a sentence by its job', 'কাজ দেখে বাক্যের প্রকার চেনা'),
  // L2-01 Time and tense
  k('tense.time_vs_tense', 'L2-01', 'Time and tense', 'সময় ও tense'),
  k('tense.bengali_mapping', 'L2-01', 'Bengali verb endings and English tenses', 'বাংলা ক্রিয়ার রূপ থেকে ইংরেজি tense'),
  // L2-02 Present indefinite
  k('tense.present_simple.use', 'L2-02', 'Present indefinite: when to use it', 'Present indefinite: কখন ব্যবহার করব'),
  k('tense.present_simple.positive', 'L2-02', 'Present indefinite: positive sentences', 'Present indefinite: হ্যাঁ-বাচক বাক্য'),
  k('tense.present_simple.negative', 'L2-02', 'Present indefinite: do not / does not', 'Present indefinite: না-বাচকে do not / does not'),
  k('tense.present_simple.question', 'L2-02', 'Present indefinite: questions with do / does', 'Present indefinite: do / does দিয়ে প্রশ্ন'),
  k('tense.present_simple.wh', 'L2-02', 'Present indefinite: WH questions', 'Present indefinite: WH প্রশ্ন'),
  k('tense.present_simple.third_person_s', 'L2-02', 'He / she / it + verb-s', 'He / she / it + verb-এ s'),
  // L2-03 Present continuous
  k('tense.present_continuous.use', 'L2-03', 'Present continuous: when to use it', 'Present continuous: কখন ব্যবহার করব'),
  k('tense.present_continuous.form', 'L2-03', 'Am / is / are + verb-ing', 'ঘটমান বর্তমানের গঠন: am / is / are + verb-ing'),
  k('tense.present_continuous.stative', 'L2-03', 'Verbs not used in -ing (know, like, want)', 'যে verb সাধারণত -ing হয় না (know, like, want)'),
  k('verb.ing_spelling', 'L2-03', 'Spelling of -ing forms', '-ing যোগ করার বানান'),
  // L2-04 Present perfect
  k('tense.present_perfect.use', 'L2-04', 'Present perfect: when to use it', 'Present perfect: কখন ব্যবহার করব'),
  k('tense.present_perfect.form', 'L2-04', 'Have / has + V3', 'পুরাঘটিত বর্তমানের গঠন: have / has + V3'),
  k('tense.present_perfect.adverbs', 'L2-04', 'Already, yet, just, ever, never', 'Already, yet, just, ever, never-এর ব্যবহার'),
  k('tense.since_for', 'L2-04', 'Since or for', 'Since না for'),
  k('tense.present_perfect_vs_past', 'L2-04', 'Present perfect or past indefinite', 'Present perfect না past indefinite'),
  // L2-05 Present perfect continuous
  k('tense.present_perfect_continuous', 'L2-05', 'Present perfect continuous', 'পুরাঘটিত ঘটমান বর্তমান (present perfect continuous)'),
  k('tense.present_perfect_continuous_vs_perfect', 'L2-05', 'Present perfect continuous or present perfect', 'Present perfect continuous না present perfect'),
  // L2-06 Past indefinite
  k('tense.past_simple.use', 'L2-06', 'Past indefinite: when to use it', 'Past indefinite: কখন ব্যবহার করব'),
  k('tense.past_simple.positive', 'L2-06', 'Past indefinite: verb in V2', 'Past indefinite: verb-এর V2 রূপ'),
  k('tense.past_simple.did_v1', 'L2-06', 'Did + V1 in negatives and questions', 'না-বাচক ও প্রশ্নে did + V1'),
  k('tense.used_to', 'L2-06', 'Used to for past habits', 'অতীতের অভ্যাসে used to'),
  // L2-07 Past continuous
  k('tense.past_continuous', 'L2-07', 'Was / were + verb-ing', 'ঘটমান অতীতের গঠন: was / were + verb-ing'),
  k('tense.when_while', 'L2-07', 'When and while', 'When ও while'),
  // L2-08, L2-09 Past perfect (continuous)
  k('tense.past_perfect', 'L2-08', 'Had + V3: the earlier of two past actions', 'Had + V3: অতীতের দুটি কাজের আগেরটি'),
  k('tense.past_perfect_connectors', 'L2-08', 'Before, after, when, by the time with the past perfect', 'Past perfect-এ before, after, when, by the time'),
  k('tense.past_perfect_continuous', 'L2-09', 'Past perfect continuous', 'পুরাঘটিত ঘটমান অতীত (past perfect continuous)'),
  // L2-10 … L2-13 Future
  k('tense.future_simple', 'L2-10', 'Will / shall + V1', 'সাধারণ ভবিষ্যতের গঠন: will / shall + V1'),
  k('tense.going_to', 'L2-10', 'Going to or will', 'Going to না will'),
  k('tense.no_will_after_if', 'L2-10', 'No "will" after if / when', 'If / when-এর পরে will বসে না'),
  k('tense.future_continuous', 'L2-11', 'Future continuous', 'ঘটমান ভবিষ্যৎ (future continuous)'),
  k('tense.future_perfect', 'L2-12', 'Future perfect: by + time', 'Future perfect: by + সময়'),
  k('tense.future_perfect_continuous', 'L2-13', 'Future perfect continuous', 'পুরাঘটিত ঘটমান ভবিষ্যৎ (future perfect continuous)'),
  // L2-14, L2-15 Comparison and errors
  k('tense.simple_vs_continuous', 'L2-14', 'Simple or continuous', 'Indefinite না continuous'),
  k('tense.perfect_vs_past_compare', 'L2-14', 'Perfect or past: present perfect, past, past perfect', 'Perfect না past: তিনটের তুলনা'),
  k('tense.future_forms_compare', 'L2-14', 'Choosing a future form', 'ভবিষ্যতের কোন রূপ বাছব'),
  k('tense.choose_from_time_words', 'L2-14', 'Choosing the tense from time words', 'সময়ের শব্দ দেখে tense বাছাই'),
  k('tense.aux_form_errors', 'L2-15', 'Helping verb with the wrong verb form (did went, has wrote)', 'সাহায্যকারীর সঙ্গে ভুল রূপ (did went, has wrote)'),
  k('tense.time_word_errors', 'L2-15', 'Wrong tense with time words (since, ago, if)', 'সময়ের শব্দের সঙ্গে ভুল tense (since, ago, if)'),
  k('tense.consistency', 'L2-15', 'Keeping the same tense in a passage', 'একটি লেখায় tense ঠিক রাখা'),
  // L3-01 Subject + Verb
  k('pattern.sv', 'L3-01', 'Subject + Verb: intransitive verbs', 'Subject + Verb: অকর্মক ক্রিয়ার বাক্য'),
  k('pattern.sv_adverb', 'L3-01', 'Subject + Verb + adverb (how)', 'Subject + Verb + কীভাবে (adverb)'),
  k('pattern.sv_place_time', 'L3-01', 'Subject + Verb + place + time', 'Subject + Verb + কোথায় + কখন'),
  k('pattern.sv_translate', 'L3-01', 'Translating short Bengali sentences (S + V)', 'ছোট বাংলা বাক্যের অনুবাদ (S + V)'),
  // L3-02 Subject + Verb + Object
  k('pattern.svo', 'L3-02', 'Subject + Verb + Object: one object', 'Subject + Verb + Object: একটি কর্ম'),
  k('pattern.svoo', 'L3-02', 'Two objects: gave him a book', 'দুটি কর্ম: gave him a book'),
  k('pattern.svoc', 'L3-02', 'Complements: became a doctor, made him captain', 'পূরক: became a doctor, made him captain'),
  k('pattern.five_patterns', 'L3-02', 'The five basic sentence patterns', 'বাক্যের পাঁচটি মূল ছাঁচ'),
  // L3-03 Positive sentences
  k('pattern.positive_build', 'L3-03', 'Building a positive sentence from Bengali', 'বাংলা থেকে হ্যাঁ-বাচক বাক্য গড়া'),
  k('pattern.word_order', 'L3-03', 'Word-order checklist', 'শব্দক্রমের চেকলিস্ট'),
  k('pattern.positive_tenses', 'L3-03', 'Positive sentences in all tenses', 'সব tense-এ হ্যাঁ-বাচক বাক্য'),
  // L3-04 Negative sentences
  k('neg.not_position', 'L3-04', 'Where not goes', 'not কোথায় বসে'),
  k('neg.do_support', 'L3-04', 'Do / does / did not + V1', 'সাহায্যকারী না থাকলে do / does / did not'),
  k('neg.no_not_never', 'L3-04', 'No, not, never, nothing, nobody', 'No, not, never, nothing, nobody — না-বাচক শব্দ'),
  k('neg.double', 'L3-04', 'Double negatives (hardly, unless, lest)', 'দ্বৈত না-বাচক (hardly, unless, lest)'),
  // L3-05 Interrogative sentences
  k('q.yesno_aux', 'L3-05', 'Yes / no questions with be, have and modals', 'হ্যাঁ / না প্রশ্ন — be, have ও modal দিয়ে'),
  k('q.yesno_do', 'L3-05', 'Yes / no questions with do / does / did', 'হ্যাঁ / না প্রশ্ন — do / does / did দিয়ে'),
  k('q.short_answer_intonation', 'L3-05', 'Short answers and question intonation', 'ছোট উত্তর ও প্রশ্নের সুর'),
  // L3-06 WH questions
  k('wh.basic_order', 'L3-06', 'WH questions: what, where, when, why, how', 'WH প্রশ্ন: what, where, when, why, how'),
  k('wh.who_whose_which', 'L3-06', 'Who, whom, whose, which', 'কে, কাকে, কার, কোনটা — who, whom, whose, which'),
  k('wh.how_phrases', 'L3-06', 'How much, how many, how long, how often', 'কত দাম, কতগুলো, কতক্ষণ, কত বার — how much, many, long, often'),
  k('wh.subject_question', 'L3-06', 'Subject questions without do (Who called you?)', 'কর্তা নিয়ে প্রশ্ন — do ছাড়া (Who called you?)'),
  k('wh.indirect_question', 'L3-06', 'Indirect questions (Do you know where he lives?)', 'পরোক্ষ প্রশ্ন (Do you know where he lives?)'),
  // L3-07 Using is, am, are
  k('be.present_main', 'L3-07', 'Am, is, are with nouns and adjectives', 'Am, is, are — বিশেষ্য ও বিশেষণের সঙ্গে'),
  k('be.place_condition', 'L3-07', 'Am, is, are for place, condition, age and feelings', 'Am, is, are — জায়গা, অবস্থা, বয়স ও অনুভূতি'),
  k('be.present_ing', 'L3-07', 'Am, is, are + -ing', 'Am, is, are + -ing — এখন যা ঘটছে'),
  // L3-08 Using was, were
  k('be.past_main', 'L3-08', 'Was and were as the main verb', 'মূল ক্রিয়া হিসেবে was ও were'),
  k('be.past_ing', 'L3-08', 'Was and were + -ing', 'Was ও were + -ing — তখন করছিল'),
  k('be.past_v3', 'L3-08', 'Was and were + V3 (was born, was built)', 'Was ও were + V3 — করা হয়েছিল, জন্মেছিল'),
  // L3-09 Using has, have, had
  k('have.possession', 'L3-09', 'Have, has, had for possession', 'কিছু থাকা — have, has, had'),
  k('have.perfect_aux', 'L3-09', 'Have, has, had as helping verbs (+ V3)', 'সাহায্যকারী have, has, had (+ V3)'),
  k('have.have_to', 'L3-09', 'Have to, has to, had to', 'Have to, has to, had to — করতে হবে'),
  k('have.causative', 'L3-09', 'Have something done', 'অন্যকে দিয়ে কাজ করানো — have something done'),
  // L3-10 Using do, does, did
  k('do.choose_form', 'L3-10', 'Choosing do, does or did', 'Do, does না did — ঠিকটা বাছা'),
  k('do.emphasis', 'L3-10', 'Do, does, did for emphasis', 'জোর দিতে do, does, did'),
  k('do.main_verb', 'L3-10', 'Do as the main verb; do or make', 'মূল ক্রিয়া do — আর do না make'),
  // L3-11 Using can, could, may, might
  k('modal.ability', 'L3-11', 'Ability: can, could, be able to', 'পারা — can, could, be able to'),
  k('modal.permission', 'L3-11', 'Permission: can, could, may', 'অনুমতি — can, could, may'),
  k('modal.possibility', 'L3-11', 'Possibility: may, might, could, can\'t', 'সম্ভাবনা — may, might, could, can\'t'),
  k('modal.request_offer', 'L3-11', 'Polite requests and offers (Could you …? Can I …?)', 'ভদ্র অনুরোধ ও সাহায্যের প্রস্তাব'),
  // L3-12 Using must, should, would
  k('modal.must', 'L3-12', 'Must, must not (and must for a sure guess)', 'অবশ্যই — must, must not'),
  k('modal.should', 'L3-12', 'Should, ought to, should have + V3', 'উচিত — should, ought to, should have'),
  k('modal.would', 'L3-12', 'Would: politeness and imagined situations', 'Would — ভদ্রতা আর কল্পনা'),
  k('modal.would_like', 'L3-12', 'Would like, would rather', 'চাওয়া ও পছন্দ — would like, would rather'),
  // L3-13 There is / there are and it
  k('there.is_are', 'L3-13', 'There is, there are (existence)', 'There is, there are — কোথাও কিছু আছে'),
  k('there.ache_choice', 'L3-13', 'Bengali "ache" (to be there): there is, have or be', '"আছে"-র তিন রূপ — there is, have, be'),
  k('it.empty_subject', 'L3-13', '"It" for weather, time, date and distance', 'আবহাওয়া, সময়, তারিখ ও দূরত্বে "It"'),
  k('it.adj_to', 'L3-13', 'It is + adjective + to; it takes … to', 'It is + বিশেষণ + to; it takes … to'),
  // L3-14 Sentence expansion
  k('expand.adj_adv', 'L3-14', 'Adding adjectives and adverbs', 'বিশেষণ আর ক্রিয়াবিশেষণ যোগ করা'),
  k('expand.phrases', 'L3-14', 'Adding phrases: where, when, how, with whom', 'অব্যয়ের দল: কোথায়, কখন, কীভাবে, কার সঙ্গে'),
  k('expand.order', 'L3-14', 'The order of added detail (manner, place, time)', 'যোগ করা অংশের ক্রম (কীভাবে, কোথায়, কখন)'),
  k('expand.step_method', 'L3-14', 'Growing a sentence step by step', 'ধাপে ধাপে বাক্য বড় করা'),
  // L3-15 Joining simple sentences
  k('join.conjunctions', 'L3-15', 'Joining with and, but, so, because', 'And, but, so, because দিয়ে জোড়া'),
  k('join.who_which', 'L3-15', 'Joining with who, which, whose', 'Who, which, whose দিয়ে জোড়া'),
  k('join.participle', 'L3-15', 'Joining with a participle (Hearing the news, …)', 'ক্রিয়ার -ing রূপ দিয়ে জোড়া'),
  k('join.too_so', 'L3-15', 'Too … to, so … that, enough … to', 'এত…যে পারে না — too…to, so…that, enough…to'),
  // L3-16 Compound sentences
  k('compound.coordinators', 'L3-16', 'Compound sentences: for, and, nor, but, or, yet, so', 'যৌগিক বাক্য ও সাতটা জোড়ার শব্দ'),
  k('compound.punctuation', 'L3-16', 'Punctuation: comma, semicolon, however, run-ons', 'বিরামচিহ্ন: কমা, সেমিকোলন, however, জোড়া-লাগা বাক্য'),
  k('compound.correlatives', 'L3-16', 'Either … or, neither … nor, both … and, not only … but also', 'জোড়ায় আসা শব্দ: either…or, neither…nor, both…and, not only…but also'),
  // L3-17 Complex sentences
  k('complex.noun_clause', 'L3-17', 'Noun clauses: that, what, whether, wh-words', 'বিশেষ্যের কাজ করা অংশ: that, what, wh-শব্দ'),
  k('complex.relative_clause', 'L3-17', 'Relative clauses: who, which, where, when (commas)', 'বিশেষণের কাজ করা অংশ: who, which, where, when'),
  k('complex.adverb_clause', 'L3-17', 'Adverb clauses: when, because, although, so that', 'ক্রিয়াবিশেষণের কাজ করা অংশ: when, because, although, so that'),
  k('complex.bengali_patterns', 'L3-17', 'Bengali paired patterns into English (whoever, the more … the more)', 'বাংলার জোড়া ছাঁচ থেকে ইংরেজি জটিল বাক্য'),
  // L3-18 Conditional sentences
  k('cond.zero', 'L3-18', 'Zero conditional: general truths', 'সবসময় সত্য — zero conditional'),
  k('cond.first', 'L3-18', 'First conditional: real future (no will after if)', 'ভবিষ্যতের বাস্তব শর্ত — first conditional'),
  k('cond.unless', 'L3-18', 'Unless = if … not', 'Unless — "না…লে"'),
  k('cond.bengali', 'L3-18', 'Translating Bengali if…then and the -le form', '"যদি…তবে" আর "-লে" থেকে ইংরেজি'),
  // L3-19 Bengali-to-English translation patterns
  k('bnpat.experiencer', 'L3-19', '"To me" sentences: I like, I have a fever, I remember', '"আমার ভালো লাগে" — আমিই কর্তা'),
  k('bnpat.obligation', 'L3-19', 'Bengali "-te hobe": have to, had to, don\'t have to, should', '"আমাকে যেতে হবে" — have to / must'),
  k('bnpat.seem', 'L3-19', 'Bengali "mone hoy": I think, look, seem', '"মনে হয়" — seem / look / I think'),
  k('bnpat.progress', 'L3-19', 'Going on, getting + adjective, for and since with have been -ing', '"চলছে / হয়ে আসছে / ধরে" — চলমান কাজ'),
  k('bnpat.passive_natural', 'L3-19', 'It is said, notices, and literal vs natural English', '"বলা হয়", "নিষেধ" — আক্ষরিক বনাম স্বাভাবিক'),
  // L4-01 Voice change
  k('voice.basics', 'L4-01', 'Active and passive: the three steps', 'কর্তৃবাচ্য ও কর্মবাচ্য — তিন ধাপ'),
  k('voice.tenses', 'L4-01', 'Passive in each tense (being, been)', 'প্রতিটা tense-এ passive'),
  k('voice.modals', 'L4-01', 'Passive with modals: modal + be + V3', 'can / must / should-এর passive'),
  k('voice.questions', 'L4-01', 'Questions and negatives in the passive (By whom)', 'প্রশ্ন ও না-বাচক বাক্যের passive'),
  k('voice.imperative', 'L4-01', 'Imperatives: Let … be + V3, You are requested to', 'আদেশ-অনুরোধের passive — Let … be'),
  k('voice.special', 'L4-01', 'Two objects, prepositions other than by, dropping the agent', 'দুই কর্ম, by ছাড়া অন্য preposition, by বাদ'),
  k('voice.phrasal', 'L4-01', 'Passive of verb + preposition: was laughed at, was looked after', 'ক্রিয়া + preposition-এর passive — was laughed at'),
  k('voice.made_to', 'L4-01', 'was made to, was seen to, was allowed to', 'was made to / seen to / allowed to — passive-এ to ফিরে আসে'),
  k('voice.to_active', 'L4-01', 'Passive back to active', 'passive থেকে আবার active'),
  // L4-02 Narration
  k('narr.basics', 'L4-02', 'Direct and indirect speech: say and tell', 'প্রত্যক্ষ ও পরোক্ষ উক্তি — say আর tell'),
  k('narr.backshift', 'L4-02', 'Tense back-shift and its exceptions', 'tense এক ধাপ পিছোনো — আর ব্যতিক্রম'),
  k('narr.pronouns_time', 'L4-02', 'Pronouns, time and place words in reported speech', 'সর্বনাম, সময় আর স্থানের শব্দ বদল'),
  k('narr.questions', 'L4-02', 'Reported questions: if, whether and wh-', 'প্রশ্নের পরোক্ষ উক্তি — if / whether / wh-'),
  k('narr.commands', 'L4-02', 'Reported commands, requests and suggestions', 'আদেশ, অনুরোধ আর প্রস্তাব'),
  k('narr.exclamations', 'L4-02', 'Reported exclamations and wishes', 'বিস্ময় আর কামনার বাক্য'),
  k('narr.to_direct', 'L4-02', 'Indirect back to direct speech', 'পরোক্ষ থেকে আবার প্রত্যক্ষ উক্তি'),
  k('narr.mixed', 'L4-02', 'Mixed speech: statement, question and command together', 'মিশ্র উক্তি — বিবৃতি, প্রশ্ন আর আদেশ একসঙ্গে'),
  // L4-03 Transformation of sentences
  k('transform.scc', 'L4-03', 'Simple, compound and complex transformation', 'সরল, যৌগিক আর জটিল বাক্যে বদল'),
  k('transform.negative', 'L4-03', 'Affirmative to negative without changing meaning', 'হ্যাঁ-বাচক থেকে না-বাচক'),
  k('transform.interrogative', 'L4-03', 'Assertive and interrogative (rhetorical questions)', 'বিবৃতি থেকে প্রশ্ন — অলংকারিক প্রশ্ন'),
  k('transform.exclamatory', 'L4-03', 'Exclamatory and assertive', 'বিস্ময়বোধক থেকে বিবৃতি'),
  k('transform.too_degree', 'L4-03', 'Too … to, so … that, enough, and interchange of degree', 'too…to ↔ so…that, আর তুলনার অদলবদল'),
  k('transform.as_soon_as', 'L4-03', 'As soon as, No sooner … than, Hardly / Scarcely … when', 'as soon as ↔ No sooner … than ↔ Hardly … when-এর অদলবদল'),
  k('transform.lest', 'L4-03', 'lest … should, so that … not, for fear of', 'lest ↔ so that … not-এর অদলবদল'),
  // L4-04 Degrees of comparison
  k('degree.forms', 'L4-04', 'The three degrees and how to form them', 'তিন মাত্রা আর তাদের গঠন'),
  k('degree.irregular', 'L4-04', 'Irregular forms: good, bad, little, far, old (elder / older)', 'অনিয়মিত রূপ — good, bad, little, far, old'),
  k('degree.structures', 'L4-04', 'Than, as … as, the + superlative with in / of', 'than, as…as আর the + superlative'),
  k('degree.interchange', 'L4-04', 'Interchange of degree (any other, no other, very few)', 'মাত্রার অদলবদল'),
  k('degree.errors', 'L4-04', 'Comparison errors: senior to, prefer to, that of, unique', 'চেনা ভুল — senior to, prefer to, সমান জিনিসের তুলনা'),
  // L4-05 Clauses
  k('clause.basics', 'L4-05', 'Clause, phrase and sentence; main and subordinate clauses', 'clause, phrase আর sentence'),
  k('clause.noun', 'L4-05', 'Noun clauses and their functions', 'noun clause আর তার কাজ'),
  k('clause.adjective', 'L4-05', 'Adjective clauses: who, whom, whose, which, that', 'বিশেষণের কাজ করা clause — who, whom, whose, which, that'),
  k('clause.defining', 'L4-05', 'Defining and non-defining relative clauses', 'কমাসহ আর কমা ছাড়া relative clause'),
  k('clause.adverb', 'L4-05', 'Adverb clauses and their kinds', 'adverb clause আর তার প্রকার'),
  // L4-06 Phrases
  k('phrase.noun', 'L4-06', 'What a phrase is; noun phrases (infinitive and gerund)', 'phrase কী — noun phrase'),
  k('phrase.adjective', 'L4-06', 'Adjective phrases (a man of wisdom, the boy standing there)', 'adjective phrase — নামপদের বর্ণনা'),
  k('phrase.adverb', 'L4-06', 'Adverb phrases (with care, in the morning)', 'adverb phrase — কীভাবে, কখন, কোথায়'),
  k('phrase.vs_clause', 'L4-06', 'Phrase vs clause: turning one into the other', 'phrase থেকে clause, clause থেকে phrase'),
  // L4-07 Non-finite verbs
  k('nonfinite.infinitive', 'L4-07', 'Finite and non-finite; the infinitive (with and without to)', 'সমাপিকা আর অসমাপিকা — infinitive'),
  k('nonfinite.gerund', 'L4-07', 'The gerund (look forward to, be used to + -ing)', 'gerund — -ing নামপদ'),
  k('nonfinite.participle', 'L4-07', 'Participles: -ing, V3 and having + V3', 'participle — -ing, V3 আর having + V3'),
  k('nonfinite.verb_patterns', 'L4-07', 'Verb + -ing or verb + to (stop, remember, forget, try)', 'কোন ক্রিয়ার পরে -ing, কোনটার পরে to?'),
  k('nonfinite.dangling', 'L4-07', 'The dangling participle and preposition + -ing errors', 'ঝুলন্ত participle আর অন্য ভুল'),
  // L4-08 Conditional structures
  k('cond2.second', 'L4-08', 'Second conditional: imagined present or future (If I were you)', 'কল্পনার বর্তমান — second conditional'),
  k('cond2.third', 'L4-08', 'Third conditional: imagined past', 'কল্পনার অতীত — third conditional'),
  k('cond2.mixed', 'L4-08', 'Mixed conditionals', 'মিশ্র শর্ত — অতীত আর বর্তমান'),
  k('cond2.linkers', 'L4-08', 'Provided, in case, otherwise, but for and inversion (Had I known)', 'provided, in case, otherwise আর Had I known'),
  k('cond2.wish', 'L4-08', 'Wish, if only, as if, it\'s time', 'wish, if only, as if — ইচ্ছা আর ভান'),
  // L4-09 Question tags
  k('tag.basic', 'L4-09', 'Question tags: the basic rule', 'মূল নিয়ম — উল্টো tag'),
  k('tag.do_have', 'L4-09', 'Tags with do, does, did and have', 'সাহায্যকারী না থাকলে — do / does / did'),
  k('tag.special_subjects', 'L4-09', 'Negative words (never, hardly) and special subjects (everyone, this, there)', 'never, nobody আর বিশেষ কর্তা'),
  k('tag.imperative', 'L4-09', 'Imperatives, let\'s, and I am → aren\'t I', 'আদেশ, let\'s আর I am → aren\'t I'),
  k('prep.verb', 'L4-10', 'Verb + preposition', 'ক্রিয়ার পরে নির্দিষ্ট preposition'),
  k('prep.adjective', 'L4-10', 'Adjective + preposition', 'বিশেষণের পরে নির্দিষ্ট preposition'),
  k('prep.noun', 'L4-10', 'Noun + preposition', 'নামপদের পরে নির্দিষ্ট preposition'),
  k('prep.confusing_pairs', 'L4-10', 'Confusing preposition pairs', 'যে preposition জোড়া গুলিয়ে যায়'),
  k('prep.no_preposition', 'L4-10', 'Verbs that take no preposition', 'যে ক্রিয়ার পরে preposition বসে না'),
  // L4-11 Advanced subject-verb agreement
  k('sva2.long_subject', 'L4-11', 'Long subjects, one of the, one of those who', 'লম্বা কর্তা, one of the আর one of those who'),
  k('sva2.linked_subjects', 'L4-11', 'As well as, along with, either … or, neither … nor', 'as well as বনাম either … or — প্রথম না কাছের কর্তা'),
  k('sva2.number_proportion', 'L4-11', 'A number of, the number of, half, most, percent', 'a number of, the number of আর অংশ বোঝানো শব্দ'),
  k('sva2.amounts_titles', 'L4-11', 'Amounts, titles, many a, more than one', 'পরিমাণ, বইয়ের নাম, many a, more than one'),
  k('sva2.collective_uncountable', 'L4-11', 'Collective nouns, police and cattle, uncountable nouns', 'সমষ্টিবাচক আর অগণনীয় বিশেষ্য'),
  // L4-12 Common grammatical errors
  k('errors.method', 'L4-12', 'A step-by-step method for error spotting', 'error spotting-এর ধাপে ধাপে পদ্ধতি'),
  k('errors.noun_pronoun', 'L4-12', 'Common noun and pronoun errors', 'বিশেষ্য আর সর্বনামের চেনা ভুল'),
  k('errors.verb_tense', 'L4-12', 'Common verb and tense errors', 'ক্রিয়া আর কালের চেনা ভুল'),
  k('errors.adjective_adverb', 'L4-12', 'Common adjective, adverb and comparison errors', 'বিশেষণ, ক্রিয়াবিশেষণ আর তুলনার ভুল'),
  k('errors.article_preposition', 'L4-12', 'Common article and preposition errors', 'article আর preposition-এর চেনা ভুল'),
  k('errors.conjunction_parallel', 'L4-12', 'Conjunction pairs, parallel structure and redundancy', 'সংযোজকের জোড়া, সমান্তরাল গঠন আর বাড়তি শব্দ'),
  // L5-01 Daily-use vocabulary
  k('vocab.home_family', 'L5-01', 'Home and family words', 'বাড়ি আর পরিবারের শব্দ'),
  k('vocab.market_money', 'L5-01', 'Market and money words (borrow, lend, cost, change)', 'বাজার আর টাকার শব্দ'),
  k('vocab.office', 'L5-01', 'Office and government office words', 'অফিস আর সরকারি দপ্তরের শব্দ'),
  k('vocab.travel', 'L5-01', 'Travel words (fare, on foot, get off)', 'যাতায়াতের শব্দ'),
  k('vocab.health', 'L5-01', 'Health words (have a fever, it hurts, take medicine)', 'স্বাস্থ্য আর অসুখের শব্দ'),
  k('vocab.study', 'L5-01', 'Study and exam words (take an exam, marks, teach)', 'পড়াশোনা আর পরীক্ষার শব্দ'),
  // L5-02 Synonyms
  k('syn.basics', 'L5-02', 'What a synonym is; common exam pairs', 'সমার্থক শব্দ কাকে বলে — চেনা জোড়া'),
  k('syn.context', 'L5-02', 'Near-synonyms: strength, tone, formality, collocation', 'কাছাকাছি অর্থ — জোর, ভাব, আনুষ্ঠানিকতা, শব্দজোড়া'),
  k('syn.exam_method', 'L5-02', 'Exam method for synonym questions', 'synonym প্রশ্ন সমাধানের পদ্ধতি'),
  // L5-03 Antonyms
  k('ant.basics', 'L5-03', 'What an antonym is; common exam pairs', 'বিপরীত শব্দ — চেনা জোড়া'),
  k('ant.prefix', 'L5-03', 'Antonyms with prefixes (un-, in-, im-, il-, ir-, dis-) and -ful / -less', 'উপসর্গ আর প্রত্যয় দিয়ে বিপরীত শব্দ'),
  k('ant.exam_method', 'L5-03', 'Exam method for antonym questions', 'antonym প্রশ্ন সমাধানের পদ্ধতি'),
  // L5-04 One-word substitution
  k('ows.people', 'L5-04', 'One-word substitution: people', 'এক কথায় প্রকাশ — মানুষ'),
  k('ows.places', 'L5-04', 'One-word substitution: places', 'এক কথায় প্রকাশ — জায়গা'),
  k('ows.actions_qualities', 'L5-04', 'One-word substitution: actions and qualities', 'এক কথায় প্রকাশ — কাজ আর গুণ'),
  k('ows.exam_method', 'L5-04', 'Word roots method for one-word substitution', 'শব্দমূল দিয়ে এক কথায় প্রকাশ'),
  // L5-05 Idioms and phrases
  k('idiom.basics', 'L5-05', 'What an idiom is and why literal reading fails', 'idiom কাকে বলে — আক্ষরিক অর্থে কেন ভুল'),
  k('idiom.work_success', 'L5-05', 'Idioms of effort, success and failure', 'পরিশ্রম, সাফল্য আর ব্যর্থতার idiom'),
  k('idiom.people_feelings', 'L5-05', 'Idioms of people, feelings and situations', 'মানুষ, অনুভূতি আর পরিস্থিতির idiom'),
  k('idiom.usage', 'L5-05', 'Using idioms in writing: register, fixed form, Bengali matches', 'লেখায় idiom — কখন, কীভাবে'),
  // L5-06 Phrasal verbs
  k('phrasal.basics', 'L5-06', 'Verb + particle: how the particle changes the meaning', 'ক্রিয়া + particle — অর্থ বদলে যায়'),
  k('phrasal.separable', 'L5-06', 'Separable and inseparable phrasal verbs; pronoun position', 'ভাঙা যায় আর যায় না — সর্বনামের জায়গা'),
  k('phrasal.daily', 'L5-06', 'Phrasal verbs for daily life', 'প্রতিদিনের জীবনের phrasal verb'),
  k('phrasal.work_people', 'L5-06', 'Phrasal verbs for work, study and people', 'কাজ, পড়াশোনা আর সম্পর্কের phrasal verb'),
  // L5-07 Confusing words
  k('confuse.lookalike', 'L5-07', 'Look-alike pairs (affect / effect, advice / advise, principal / principle)', 'দেখতে কাছাকাছি শব্দজোড়া'),
  k('confuse.homophones', 'L5-07', 'Sound-alike words (its / it\'s, their / there / they\'re, whether)', 'শুনতে এক, লেখায় আলাদা'),
  k('confuse.bengali', 'L5-07', 'Bengali-specific confusions (say / tell, see / watch, win / beat, rob / steal)', 'বাংলার প্রভাবে গুলিয়ে যাওয়া জোড়া'),
  // L5-08 Commonly misspelled words
  k('spell.ie_ei_e', 'L5-08', 'ie / ei and the silent final e', 'ie না ei, আর শেষের নীরব e'),
  k('spell.doubling_y', 'L5-08', 'Doubling the final consonant and y → i', 'শেষ ব্যঞ্জন দ্বিগুণ আর y থেকে i'),
  k('spell.able_ible', 'L5-08', '-able / -ible and -ance / -ence', '-able না -ible, -ance না -ence'),
  k('spell.exam_list', 'L5-08', 'Commonly misspelled exam words', 'পরীক্ষায় বারবার ভুল হওয়া বানান'),
  // L5-09 Word usage
  k('usage.parts_of_speech', 'L5-09', 'One word, many parts of speech (fast, light, hard / hardly)', 'একই শব্দ, নানা পদ'),
  k('usage.word_forms', 'L5-09', 'Word families and the right form of the word', 'শব্দ-পরিবার আর ঠিক রূপ'),
  k('usage.collocations', 'L5-09', 'Collocations: make / do, take / have, give / pay', 'শব্দজোড়া — make / do, take / have, give / pay'),
  // L5-10 Formal and informal English
  k('register.basics', 'L5-10', 'Register: choosing formal, neutral or informal English for the reader', 'register — পাঠক দেখে ভাষা'),
  k('register.contractions_slang', 'L5-10', 'Contractions, slang and text-speak', 'সংক্ষিপ্ত রূপ, কথ্য শব্দ আর মেসেজের ভাষা'),
  k('register.formal_equivalents', 'L5-10', 'Formal equivalents and polite requests for official writing', 'সরকারি লেখার আনুষ্ঠানিক শব্দ'),
  // L5-11 Connectors and transitions
  k('link.addition', 'L5-11', 'Addition and example connectors', 'যোগ আর উদাহরণের সংযোজক'),
  k('link.contrast', 'L5-11', 'Contrast connectors: however, although, despite', 'বৈপরীত্যের সংযোজক'),
  k('link.cause_effect', 'L5-11', 'Cause and effect connectors', 'কারণ আর ফলের সংযোজক'),
  k('link.sequence_conclusion', 'L5-11', 'Sequence and conclusion connectors', 'ক্রম আর উপসংহারের সংযোজক'),
  // L5-12 Useful expressions for writing
  k('write.open_close', 'L5-12', 'Opening and closing lines', 'রচনা শুরু আর শেষ করার লাইন'),
  k('write.opinion', 'L5-12', 'Stating opinions and agreeing', 'মত জানানো আর সম্মতি-অসম্মতি'),
  k('write.support', 'L5-12', 'Supporting a point: facts, examples, emphasis', 'তথ্য, উদাহরণ আর জোর দিয়ে যুক্তি'),
  k('write.letter_report', 'L5-12', 'Official letter and report phrases', 'আনুষ্ঠানিক চিঠি আর প্রতিবেদনের বাক্যাংশ'),
  // L6-01 Reading comprehension
  k('rc.skim_scan', 'L6-01', 'Skimming and scanning', 'skimming আর scanning'),
  k('rc.main_idea', 'L6-01', 'Main idea and title', 'মূল ভাব আর শিরোনাম'),
  k('rc.inference', 'L6-01', 'Details and inference', 'তথ্য খোঁজা আর অনুমান'),
  k('rc.vocab_context', 'L6-01', 'Vocabulary in context', 'প্রসঙ্গ থেকে শব্দের অর্থ'),
  k('rc.own_words', 'L6-01', 'Answering in your own words', 'নিজের ভাষায় পূর্ণ বাক্যে উত্তর'),
  // L6-02 Paragraph writing
  k('para.topic_sentence', 'L6-02', 'The topic sentence', 'topic sentence — অনুচ্ছেদের প্রথম বাক্য'),
  k('para.support', 'L6-02', 'Supporting sentences: unity and coherence', 'supporting sentences — ঐক্য আর সংগতি'),
  k('para.conclusion', 'L6-02', 'The concluding sentence', 'concluding sentence — শেষ বাক্য'),
  k('para.plan_write', 'L6-02', 'Planning and writing a 100–150 word paragraph', '১০০–১৫০ শব্দের অনুচ্ছেদ লেখা'),
  // L6-03 Expansion of an idea
  k('idea.understand', 'L6-03', 'Understanding a saying: literal and hidden meaning', 'উক্তির আক্ষরিক আর গভীর অর্থ'),
  k('idea.structure', 'L6-03', 'The five-step structure of an expansion', 'ভাব-সম্প্রসারণের পাঁচ ধাপ'),
  k('idea.model', 'L6-03', 'Model expansions and common faults', 'নমুনা উত্তর আর সাধারণ ভুল'),
  // L6-04 Précis writing
  k('precis.basics', 'L6-04', 'What a précis is', 'précis কী — আর কী নয়'),
  k('precis.method', 'L6-04', 'Précis: step-by-step method', 'précis-এর ধাপে ধাপে পদ্ধতি'),
  k('precis.length_title', 'L6-04', 'Précis: one-third length and title', 'précis-এর দৈর্ঘ্য আর শিরোনাম'),
  k('precis.faults', 'L6-04', 'Common faults in a précis', 'précis-এর সাধারণ ভুল'),
  k('precis.practice', 'L6-04', 'Précis practice passages', 'précis অনুশীলন'),
  // L6-05 Summary writing
  k('summary.vs_precis', 'L6-05', 'Summary vs précis', 'summary আর précis — পার্থক্য'),
  k('summary.method', 'L6-05', 'Summary method and reporting verbs', 'summary-র পদ্ধতি আর reporting verbs'),
  k('summary.practice', 'L6-05', 'Summary practice: news and story', 'summary অনুশীলন — খবর আর গল্প'),
  // L6-06 Letter writing
  k('letter.informal', 'L6-06', 'Informal letter format', 'ব্যক্তিগত চিঠির কাঠামো'),
  k('letter.formal', 'L6-06', 'Formal letter format', 'আনুষ্ঠানিক চিঠির কাঠামো'),
  k('letter.tone', 'L6-06', 'Tone in letters', 'চিঠির সুর'),
  // L6-07 Formal applications
  k('appl.officer', 'L6-07', 'Applications to government officers', 'সরকারি কর্মকর্তাকে আবেদন'),
  k('appl.types', 'L6-07', 'Leave, complaint and certificate applications', 'ছুটি, অভিযোগ আর শংসাপত্রের আবেদন'),
  k('appl.checklist', 'L6-07', 'Application format checklist', 'আবেদনপত্রের ফরম্যাট-চেকলিস্ট'),
  // L6-08 Report writing
  k('report.basics', 'L6-08', 'What a report is and its parts', 'প্রতিবেদন কী আর তার অংশ'),
  k('report.newspaper', 'L6-08', 'The newspaper report', 'সংবাদপত্রের প্রতিবেদন'),
  k('report.official', 'L6-08', 'Official report from given points', 'দেওয়া বিন্দু থেকে দাপ্তরিক প্রতিবেদন'),
  k('report.grammar_models', 'L6-08', 'Report tense, voice and model reports', 'প্রতিবেদনের কাল, বাচ্য আর নমুনা'),
  // L6-09 Essay writing
  k('essay.structure', 'L6-09', 'Essay structure and types', 'রচনার কাঠামো আর ধরন'),
  k('essay.intro_conclusion', 'L6-09', 'Essay introduction and conclusion', 'রচনার ভূমিকা আর উপসংহার'),
  k('essay.body', 'L6-09', 'Body paragraphs (PEEL)', 'মাঝের অনুচ্ছেদ — PEEL'),
  k('essay.models', 'L6-09', 'Model essays', 'নমুনা রচনা'),
  // L6-10 Translation: Bengali to English
  k('trans.method', 'L6-10', 'Sentence translation method (Bengali to English)', 'বাক্য অনুবাদের পদ্ধতি'),
  k('trans.tense_voice', 'L6-10', 'Choosing tense and voice from Bengali clues', 'বাংলা সংকেত দেখে কাল আর বাচ্য'),
  k('trans.natural', 'L6-10', 'Idioms and natural English in translation', 'অনুবাদে স্বাভাবিক ইংরেজি'),
  k('trans.paragraph', 'L6-10', 'Paragraph translation', 'অনুচ্ছেদ অনুবাদ'),
  // L6-11 Translation: English to Bengali
  k('ebtrans.method', 'L6-11', 'English to Bengali: method', 'ইংরেজি থেকে বাংলা অনুবাদের পদ্ধতি'),
  k('ebtrans.natural', 'L6-11', 'Writing natural Bengali', 'স্বাভাবিক বাংলা'),
  k('ebtrans.idioms', 'L6-11', 'English idioms and set phrases into Bengali', 'ইংরেজি বাগ্‌ধারার বাংলা অনুবাদ'),
  // L6-12 Descriptive answer writing
  k('desc.question','L6-12','Reading the question','প্রশ্ন পড়া — কাজের শব্দ আর সীমা'),
  k('desc.planning','L6-12','Planning an answer','দু মিনিটে পরিকল্পনা'),
  k('desc.limits_time','L6-12','Word limits and time','শব্দসীমা আর সময় ভাগ'),
  k('desc.presentation','L6-12','Presentation','উপস্থাপনা'),
  // L6-13 Grammar and error correction (exam)
  k('spot.verb','L6-13','Checking order and verb errors','দেখার ক্রম আর ক্রিয়ার ভুল'),
  k('spot.noun_pron','L6-13','Noun, pronoun and article errors','বিশেষ্য, সর্বনাম আর আর্টিকেলের ভুল'),
  k('spot.modifier','L6-13','Modifier, preposition and conjunction errors','বিশেষণ, প্রিপোজিশন আর সংযোজকের ভুল'),
  k('spot.improve','L6-13','Sentence improvement','বাক্য উন্নয়ন'),
  // L6-14 Writing practice for WBPSC exams
  k('wbpsc.paper','L6-14','Know the paper','পেপারটা চেনো'),
  k('wbpsc.report','L6-14','Timed report from points','সময় ধরে প্রতিবেদন'),
  k('wbpsc.precis','L6-14','Timed précis','সময় ধরে সারসংক্ষেপ'),
  k('wbpsc.selfcheck','L6-14','Self-check and improvement','নিজে নম্বর দেওয়া আর উন্নতি'),
  // L6-15 Writing practice for Police SI (exam)
  k('police.report','L6-15','Police SI paper and report from points','Police SI পেপার আর বিন্দু থেকে প্রতিবেদন'),
  k('police.translate','L6-15','Translation into English (police contexts)','ইংরেজিতে অনুবাদ — পুলিশি প্রসঙ্গ'),
  k('police.precis','L6-15','Précis of a prose passage','গদ্যাংশ সংক্ষেপ'),
  k('police.usage','L6-15','Word usage, correction, phrases, synonyms and antonyms','শব্দ ব্যবহার, সংশোধন, বাক্যাংশ, প্রতিশব্দ'),
  // L6-16 Writing practice for Miscellaneous Main (exam)
  k('misc.paper','L6-16','Miscellaneous Main paper and time plan','Miscellaneous Main পেপার আর সময় ভাগ'),
  k('misc.report','L6-16','A 200-word newspaper report','প্রায় ২০০ শব্দের প্রতিবেদন'),
  k('misc.precis','L6-16','Précis of a long passage','লম্বা গদ্যাংশের précis'),
  k('misc.translate','L6-16','Two translation passages','দুটো অনুচ্ছেদের অনুবাদ'),
  k('misc.usage','L6-16','Written grammar and usage','লিখিত ব্যাকরণ আর শব্দ ব্যবহার'),
]);

module.exports = { CONCEPTS };
