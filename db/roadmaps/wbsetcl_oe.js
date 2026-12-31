'use strict';

const base = require('./base');

const t = (en, bn) => ({ en, bn });

module.exports = {
  exam: 'WBSETCL_OE',
  phases: [
    base,
    {
      id: 'first',
      name: t('MS Office, Bengali and puzzles', 'MS Office, বাংলা আর ধাঁধা'),
      note: t(
        'MS Office has 20 of the 85 questions, and you must get at least 8 marks there. In Bengali you need at least 4.',
        '৮৫টি প্রশ্নের ২০টি MS Office থেকে, আর সেখানে অন্তত ৮ পেতেই হবে। বাংলায় চাই অন্তত ৪।',
      ),
      chapters: [
        'computer.ms_word', 'bengali.bn_idioms', 'reasoning.seating_arrangement',
        'computer.ms_excel', 'bengali.bn_spelling', 'reasoning.series',
        'computer.ms_powerpoint', 'computer.computer_basics',
      ],
    },
    {
      id: 'asked',
      name: t('What the 2023 papers asked', '২০২৩-এ যা এসেছিল'),
      note: t(
        'The other chapters that the two official papers of 2023 asked from.',
        '২০২৩-এর দুটি আসল প্রশ্নপত্রে আর যেসব অধ্যায় থেকে প্রশ্ন এসেছিল।',
      ),
      chapters: [
        'gs.west_bengal_gk', 'bengali.bn_passage', 'reasoning.analogy', 'english.sentence_improvement', 'quant.number_system',
        'reasoning.alphabet_test', 'bengali.bn_synonyms', 'english.idioms_phrases', 'quant.simplification', 'gs.current_affairs',
        'reasoning.syllogism', 'bengali.bn_antonyms', 'english.one_word_substitution', 'quant.average',
        'reasoning.blood_relations', 'bengali.bn_sentence', 'english.spelling', 'quant.partnership', 'gs.important_days',
        'reasoning.classification', 'bengali.bn_word_sound', 'english.voice', 'gs.art_culture',
        'reasoning.ranking_order', 'bengali.bn_karak', 'english.sentence_order',
        'reasoning.coding_decoding', 'bengali.bn_literature', 'reasoning.direction_sense',
        'reasoning.figure_reasoning', 'reasoning.inequality', 'reasoning.venn_diagram',
      ],
    },
    {
      id: 'rest',
      name: t('The remaining chapters', 'বাকি অধ্যায়'),
      note: t(
        'The 2023 papers had no question from these. The 2026 notification prints no chapter list, so they can still come.',
        '২০২৩-এ এগুলো থেকে প্রশ্ন আসেনি। তবে ২০২৬-এর বিজ্ঞপ্তিতে অধ্যায়ের তালিকা নেই, তাই এবার আসতেও পারে।',
      ),
      chapters: [
        'english.articles', 'quant.mensuration', 'gs.geography', 'reasoning.mathematical_operations',
        'english.prepositions', 'quant.algebra', 'gs.economy', 'bengali.bn_sandhi_samas', 'bengali.bn_one_word', 'bengali.bn_terminology',
        'english.error_spotting', 'quant.mixture_alligation', 'english.fill_blanks', 'quant.ages',
        'english.reading_comprehension', 'quant.pipes_cistern', 'english.narration',
        'english.modals_conditionals', 'english.question_tags',
      ],
    },
  ],
  papers: [{ set: 'WBSETCL_OE', after: ['base', 'first'], share: 0.8 }],
};
