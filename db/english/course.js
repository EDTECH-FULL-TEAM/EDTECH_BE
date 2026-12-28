'use strict';

/**
 * English Book — table of contents (roadmap §4, EDTECH_BE/docs/ENGLISH_LEARNING_ROADMAP.md).
 *
 * This file is the single source for chapter ids, order and titles. A chapter's content (its parts) lives in
 * db/english/chapters/<id>-<slug>.js and is written in content waves; a chapter without a file is listed to students
 * as "coming soon" but stays open to browse (no locking anywhere).
 *
 *   id          L<level>-<nn>, never reused or renumbered
 *   slug        file-name part: db/english/chapters/<id>-<slug>.js
 *   title       { en, bn }
 *   examTopics  existing catalogue topics (db/seed/catalog.js, subject english) that practise this chapter at exam
 *               level, so the Book can link to the existing lessons and question bank instead of duplicating them
 *   exam        true for exam-oriented chapters (shown with a "পরীক্ষার জন্য" badge)
 *   added       true for chapters added to the brief's list (roadmap §4, "Added")
 */

const LEVELS = Object.freeze([
  { level: 0, title: { en: 'English Foundation', bn: 'ভিত্তি: একদম শুরু থেকে' }, summary: { en: 'Letters, words and your first English sentences.', bn: 'অক্ষর, শব্দ আর প্রথম ইংরেজি বাক্য।' } },
  { level: 1, title: { en: 'Essential Grammar', bn: 'দরকারি ব্যাকরণ' }, summary: { en: 'Every part of speech and the rules that hold a sentence together.', bn: 'প্রতিটি পদ আর বাক্য গঠনের মূল নিয়ম।' } },
  { level: 2, title: { en: 'Tense Mastery', bn: 'Tense আয়ত্ত করা' }, summary: { en: 'When and why to use each of the 12 tenses.', bn: '১২টি tense: কখন আর কেন কোনটি ব্যবহার করব।' } },
  { level: 3, title: { en: 'Sentence Construction', bn: 'বাক্য গঠন' }, summary: { en: 'Build positive, negative, question and complex sentences on your own.', bn: 'হ্যাঁ-বাচক, না-বাচক, প্রশ্ন ও জটিল বাক্য নিজে তৈরি করা।' } },
  { level: 4, title: { en: 'Intermediate and Advanced Grammar', bn: 'মাঝারি ও উচ্চতর ব্যাকরণ' }, summary: { en: 'Voice, narration, transformation, clauses and exam-level grammar.', bn: 'Voice, narration, transformation, clause আর পরীক্ষার মানের ব্যাকরণ।' } },
  { level: 5, title: { en: 'Vocabulary and Practical English', bn: 'শব্দভান্ডার ও ব্যবহারিক ইংরেজি' }, summary: { en: 'Learn and use words the right way.', bn: 'শব্দ শেখা আর ঠিকভাবে ব্যবহার করা।' } },
  { level: 6, title: { en: 'Reading and Writing Skills', bn: 'পড়া ও লেখার দক্ষতা' }, summary: { en: 'Comprehension, précis, reports, letters, essays and exam writing.', bn: 'Comprehension, précis, report, চিঠি, রচনা আর পরীক্ষার লেখা।' } },
]);

const c = (id, slug, en, bn, examTopics = [], extra = {}) => Object.freeze({ id, slug, title: Object.freeze({ en, bn }), examTopics: Object.freeze(examTopics), ...extra });

const CHAPTERS = Object.freeze([
  // Level 0 — English Foundation
  c('L0-01', 'alphabet-and-sounds', 'English Alphabet and Sounds', 'ইংরেজি বর্ণমালা ও উচ্চারণ', ['spelling']),
  c('L0-02', 'vowels-and-consonants', 'Vowels and Consonants', 'স্বরবর্ণ ও ব্যঞ্জনবর্ণ', ['spelling', 'articles']),
  c('L0-03', 'words-and-formation', 'Words and Their Formation', 'শব্দ ও শব্দ গঠন', ['spelling']),
  c('L0-04', 'parts-of-speech-intro', 'Parts of Speech: Introduction', 'পদ পরিচয় (Parts of Speech)', ['parts_of_speech']),
  c('L0-05', 'subject-verb-object', 'Subject, Verb and Object', 'কর্তা, ক্রিয়া ও কর্ম (Subject, Verb, Object)', ['sentence_basics']),
  c('L0-06', 'basic-sentence-structure', 'Basic Sentence Structure', 'বাক্যের মৌলিক গঠন', ['sentence_basics']),
  c('L0-07', 'singular-and-plural', 'Singular and Plural', 'একবচন ও বহুবচন', ['grammar']),
  c('L0-08', 'articles-basic', 'Articles: A, An, The', 'আর্টিকেল: A, An, The', ['articles']),
  c('L0-09', 'basic-pronouns', 'Basic Pronouns', 'সহজ সর্বনাম (Pronoun)', ['grammar']),
  c('L0-10', 'basic-prepositions', 'Basic Prepositions', 'সহজ প্রিপোজিশন (Preposition)', ['prepositions']),
  c('L0-11', 'basic-helping-verbs', 'Basic Helping Verbs', 'সহজ সাহায্যকারী ক্রিয়া (Helping Verb)', ['grammar']),

  // Level 1 — Essential Grammar
  c('L1-01', 'noun', 'Noun', 'বিশেষ্য (Noun)', ['parts_of_speech', 'grammar']),
  c('L1-02', 'pronoun', 'Pronoun', 'সর্বনাম (Pronoun)', ['parts_of_speech', 'grammar']),
  c('L1-03', 'verb', 'Verb', 'ক্রিয়া (Verb)', ['parts_of_speech', 'grammar']),
  c('L1-04', 'adjective', 'Adjective', 'বিশেষণ (Adjective)', ['parts_of_speech', 'grammar']),
  c('L1-05', 'adverb', 'Adverb', 'ক্রিয়া-বিশেষণ (Adverb)', ['parts_of_speech', 'grammar']),
  c('L1-06', 'preposition', 'Preposition', 'প্রিপোজিশন (Preposition)', ['prepositions']),
  c('L1-07', 'conjunction', 'Conjunction', 'সংযোজক অব্যয় (Conjunction)', ['parts_of_speech', 'grammar']),
  c('L1-08', 'interjection', 'Interjection', 'আবেগসূচক অব্যয় (Interjection)', ['parts_of_speech']),
  c('L1-09', 'articles-in-detail', 'Articles in Detail', 'আর্টিকেল: বিস্তারিত', ['articles']),
  c('L1-10', 'subject-verb-agreement', 'Subject-Verb Agreement', 'কর্তা ও ক্রিয়ার মিল (Subject-Verb Agreement)', ['grammar', 'error_spotting']),
  c('L1-11', 'auxiliary-verbs', 'Auxiliary Verbs', 'সাহায্যকারী ক্রিয়া (Auxiliary Verb)', ['grammar']),
  c('L1-12', 'modal-verbs', 'Modal Verbs', 'মোডাল ক্রিয়া (Modal Verb)', ['modals_conditionals']),
  c('L1-13', 'punctuation-and-capitals', 'Punctuation and Capital Letters', 'যতিচিহ্ন ও বড় হাতের অক্ষর', ['grammar'], { added: true }),
  c('L1-14', 'basic-sentence-types', 'Basic Sentence Types', 'বাক্যের প্রকারভেদ', ['sentence_basics']),

  // Level 2 — Tense Mastery
  c('L2-01', 'time-and-tense', 'Understanding Time and Tense', 'সময় ও Tense বোঝা', ['tenses']),
  c('L2-02', 'present-indefinite', 'Present Indefinite Tense', 'Present Indefinite Tense (সাধারণ বর্তমান)', ['tenses']),
  c('L2-03', 'present-continuous', 'Present Continuous Tense', 'Present Continuous Tense (ঘটমান বর্তমান)', ['tenses']),
  c('L2-04', 'present-perfect', 'Present Perfect Tense', 'Present Perfect Tense (পুরাঘটিত বর্তমান)', ['tenses']),
  c('L2-05', 'present-perfect-continuous', 'Present Perfect Continuous Tense', 'Present Perfect Continuous Tense (পুরাঘটিত ঘটমান বর্তমান)', ['tenses']),
  c('L2-06', 'past-indefinite', 'Past Indefinite Tense', 'Past Indefinite Tense (সাধারণ অতীত)', ['tenses']),
  c('L2-07', 'past-continuous', 'Past Continuous Tense', 'Past Continuous Tense (ঘটমান অতীত)', ['tenses']),
  c('L2-08', 'past-perfect', 'Past Perfect Tense', 'Past Perfect Tense (পুরাঘটিত অতীত)', ['tenses']),
  c('L2-09', 'past-perfect-continuous', 'Past Perfect Continuous Tense', 'Past Perfect Continuous Tense (পুরাঘটিত ঘটমান অতীত)', ['tenses']),
  c('L2-10', 'future-indefinite', 'Future Indefinite Tense', 'Future Indefinite Tense (সাধারণ ভবিষ্যৎ)', ['tenses']),
  c('L2-11', 'future-continuous', 'Future Continuous Tense', 'Future Continuous Tense (ঘটমান ভবিষ্যৎ)', ['tenses']),
  c('L2-12', 'future-perfect', 'Future Perfect Tense', 'Future Perfect Tense (পুরাঘটিত ভবিষ্যৎ)', ['tenses']),
  c('L2-13', 'future-perfect-continuous', 'Future Perfect Continuous Tense', 'Future Perfect Continuous Tense (পুরাঘটিত ঘটমান ভবিষ্যৎ)', ['tenses']),
  c('L2-14', 'tense-comparison', 'Tense Comparison', 'Tense-এর তুলনা', ['tenses']),
  c('L2-15', 'common-tense-errors', 'Common Tense Errors', 'Tense-এর সাধারণ ভুল', ['tenses', 'error_spotting']),

  // Level 3 — Sentence Construction
  c('L3-01', 'subject-verb', 'Subject + Verb', 'কর্তা + ক্রিয়া (Subject + Verb)', ['sentence_basics']),
  c('L3-02', 'subject-verb-object-patterns', 'Subject + Verb + Object', 'Subject + Verb + Object: বাক্যের পাঁচটি ছাঁচ', ['sentence_basics']),
  c('L3-03', 'positive-sentences', 'Positive Sentences', 'হ্যাঁ-বাচক বাক্য (Positive Sentence)', ['sentence_basics']),
  c('L3-04', 'negative-sentences', 'Negative Sentences', 'না-বাচক বাক্য (Negative Sentence)', ['sentence_basics']),
  c('L3-05', 'interrogative-sentences', 'Interrogative Sentences', 'প্রশ্নবাচক বাক্য (Interrogative Sentence)', ['sentence_basics']),
  c('L3-06', 'wh-questions', 'WH Questions', 'WH প্রশ্ন', ['sentence_basics']),
  c('L3-07', 'using-is-am-are', 'Using Is, Am, Are', 'Is, Am, Are-এর ব্যবহার', ['grammar']),
  c('L3-08', 'using-was-were', 'Using Was and Were', 'Was ও Were-এর ব্যবহার', ['grammar']),
  c('L3-09', 'using-has-have-had', 'Using Has, Have and Had', 'Has, Have ও Had-এর ব্যবহার', ['grammar']),
  c('L3-10', 'using-do-does-did', 'Using Do, Does and Did', 'Do, Does ও Did-এর ব্যবহার', ['grammar']),
  c('L3-11', 'using-can-could-may-might', 'Using Can, Could, May and Might', 'Can, Could, May ও Might-এর ব্যবহার', ['modals_conditionals']),
  c('L3-12', 'using-must-should-would', 'Using Must, Should and Would', 'Must, Should ও Would-এর ব্যবহার', ['modals_conditionals']),
  c('L3-13', 'there-is-there-are-it', '"There is / There are" and "It" Sentences', '"There is / There are" আর "It" দিয়ে বাক্য', ['sentence_basics'], { added: true }),
  c('L3-14', 'sentence-expansion', 'Sentence Expansion', 'বাক্য বড় করা (বিস্তারিত যোগ করা)', ['sentence_improvement']),
  c('L3-15', 'joining-simple-sentences', 'Joining Simple Sentences', 'সরল বাক্য জোড়া লাগানো', ['grammar']),
  c('L3-16', 'compound-sentences', 'Compound Sentences', 'যৌগিক বাক্য (Compound Sentence)', ['grammar']),
  c('L3-17', 'complex-sentences', 'Complex Sentence Construction', 'জটিল বাক্য গঠন (Complex Sentence)', ['grammar']),
  c('L3-18', 'conditional-sentences', 'Conditional Sentences', 'শর্তবাচক বাক্য (Conditional Sentence)', ['modals_conditionals']),
  c('L3-19', 'bengali-english-patterns', 'Common Bengali-to-English Translation Patterns', 'বাংলা থেকে ইংরেজি অনুবাদের সাধারণ ছাঁচ', ['sentence_basics']),

  // Level 4 — Intermediate and Advanced Grammar
  c('L4-01', 'voice-change', 'Voice Change', 'বাচ্য পরিবর্তন (Voice Change)', ['voice']),
  c('L4-02', 'narration', 'Narration: Direct and Indirect Speech', 'উক্তি পরিবর্তন (Narration)', ['narration']),
  c('L4-03', 'transformation-of-sentences', 'Transformation of Sentences', 'বাক্য রূপান্তর (Transformation)', ['grammar', 'sentence_improvement']),
  c('L4-04', 'degrees-of-comparison', 'Degrees of Comparison', 'তুলনার মাত্রা (Degrees of Comparison)', ['grammar']),
  c('L4-05', 'clauses', 'Clauses', 'খণ্ডবাক্য (Clause)', ['grammar']),
  c('L4-06', 'phrases', 'Phrases', 'শব্দগুচ্ছ (Phrase)', ['grammar']),
  c('L4-07', 'non-finite-verbs', 'Non-Finite Verbs: Infinitive, Gerund, Participle', 'অসমাপিকা ক্রিয়া: Infinitive, Gerund, Participle', ['grammar']),
  c('L4-08', 'conditional-structures', 'Conditional Structures', 'শর্তবাচক বাক্যের উচ্চতর রূপ', ['modals_conditionals']),
  c('L4-09', 'question-tags', 'Question Tags', 'প্রশ্ন-যোজক (Question Tag)', ['question_tags']),
  c('L4-10', 'advanced-prepositions', 'Advanced Prepositions', 'উচ্চতর প্রিপোজিশন', ['prepositions', 'fill_blanks']),
  c('L4-11', 'advanced-subject-verb-agreement', 'Advanced Subject-Verb Agreement', 'Subject-Verb Agreement: উচ্চতর নিয়ম', ['grammar', 'error_spotting']),
  c('L4-12', 'common-grammatical-errors', 'Common Grammatical Errors', 'ব্যাকরণের সাধারণ ভুল', ['error_spotting', 'sentence_improvement']),

  // Level 5 — Vocabulary and Practical English
  c('L5-01', 'daily-use-vocabulary', 'Daily-use Vocabulary', 'প্রতিদিনের শব্দ', ['synonyms_antonyms']),
  c('L5-02', 'synonyms', 'Synonyms', 'সমার্থক শব্দ (Synonym)', ['synonyms_antonyms']),
  c('L5-03', 'antonyms', 'Antonyms', 'বিপরীত শব্দ (Antonym)', ['synonyms_antonyms']),
  c('L5-04', 'one-word-substitution', 'One-word Substitution', 'এক কথায় প্রকাশ', ['one_word_substitution']),
  c('L5-05', 'idioms-and-phrases', 'Idioms and Phrases', 'বাগধারা ও শব্দগুচ্ছ (Idioms and Phrases)', ['idioms_phrases']),
  c('L5-06', 'phrasal-verbs', 'Phrasal Verbs', 'যৌগিক ক্রিয়াপদ (Phrasal Verb)', ['idioms_phrases']),
  c('L5-07', 'confusing-words', 'Confusing Words', 'যে শব্দগুলো গুলিয়ে যায়', ['synonyms_antonyms', 'spelling']),
  c('L5-08', 'misspelled-words', 'Commonly Misspelled Words', 'যে শব্দের বানান প্রায়ই ভুল হয়', ['spelling']),
  c('L5-09', 'word-usage', 'Word Usage', 'শব্দের সঠিক ব্যবহার', ['fill_blanks', 'synonyms_antonyms']),
  c('L5-10', 'formal-and-informal', 'Formal and Informal English', 'আনুষ্ঠানিক ও ঘরোয়া ইংরেজি', []),
  c('L5-11', 'connectors-and-transitions', 'Connectors and Transition Words', 'সংযোগকারী শব্দ (Connector)', ['fill_blanks']),
  c('L5-12', 'expressions-for-writing', 'Useful Expressions for Writing', 'লেখার জন্য দরকারি অভিব্যক্তি', []),

  // Level 6 — Reading and Writing Skills
  c('L6-01', 'reading-comprehension', 'Reading Comprehension', 'পাঠ বোধগম্যতা (Reading Comprehension)', ['reading_comprehension']),
  c('L6-02', 'paragraph-writing', 'Paragraph Writing', 'অনুচ্ছেদ লেখা (Paragraph Writing)', []),
  c('L6-03', 'expansion-of-an-idea', 'Expansion of an Idea', 'ভাব-সম্প্রসারণ (Expansion of an Idea)', []),
  c('L6-04', 'precis-writing', 'Précis Writing', 'সারাংশ লিখন (Précis Writing)', [], { exam: true }),
  c('L6-05', 'summary-writing', 'Summary Writing', 'সংক্ষিপ্তসার লেখা (Summary Writing)', []),
  c('L6-06', 'letter-writing', 'Letter Writing', 'চিঠি লেখা (Letter Writing)', []),
  c('L6-07', 'formal-applications', 'Formal Applications', 'আবেদনপত্র (Formal Application)', []),
  c('L6-08', 'report-writing', 'Report Writing', 'প্রতিবেদন লেখা (Report Writing)', [], { exam: true }),
  c('L6-09', 'essay-writing', 'Essay Writing', 'রচনা লেখা (Essay Writing)', []),
  c('L6-10', 'translation-bengali-to-english', 'Translation: Bengali to English', 'অনুবাদ: বাংলা থেকে ইংরেজি', [], { exam: true }),
  c('L6-11', 'translation-english-to-bengali', 'Translation: English to Bengali', 'অনুবাদ: ইংরেজি থেকে বাংলা', []),
  c('L6-12', 'descriptive-answer-writing', 'Descriptive Answer Writing', 'বর্ণনামূলক উত্তর লেখা', []),
  c('L6-13', 'grammar-and-error-correction', 'Grammar and Error Correction', 'ব্যাকরণ ও ভুল সংশোধন', ['error_spotting', 'sentence_improvement'], { exam: true }),
  c('L6-14', 'writing-practice-wbpsc', 'Writing Practice for WBPSC Exams', 'WBPSC পরীক্ষার লেখার অনুশীলন', [], { exam: true }),
  c('L6-15', 'writing-practice-police-si', 'Writing Practice for Police SI', 'Police SI পরীক্ষার লেখার অনুশীলন', [], { exam: true }),
  c('L6-16', 'writing-practice-miscellaneous', 'Writing Practice for Miscellaneous Main', 'Miscellaneous Main পরীক্ষার লেখার অনুশীলন', [], { exam: true }),
]);

module.exports = { LEVELS, CHAPTERS };
