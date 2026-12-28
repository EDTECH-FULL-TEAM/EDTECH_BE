'use strict';

/**
 * How English concepts connect, for the memory engine (services/english/revision.logic.js, memory.service.js).
 *
 * SAME_SKILL  concepts that are one skill taught again at a higher level (am / is / are in L0-06, L0-11 and L3-07).
 *             They share one memory state, kept and shown under the first id. Only join concepts where knowing one really means
 *             knowing the other; a related but harder rule stays separate and goes in NEEDS.
 * NEEDS       chapter → what it builds on: concept ids, or a chapter id for everything that chapter teaches. Used to
 *             choose the earlier-topic questions in a lesson quiz. Only earlier chapters may be listed.
 *
 * Checked by validate.js (unknown ids, a concept in two groups, a chapter needing itself or a later one).
 */

const SAME_SKILL = Object.freeze([
  ['aux.be_forms', 'sentence.be_complement', 'be.present_main'],
  ['aux.have_forms', 'have.possession'],
  ['aux.do_forms', 'do.choose_form'],
  ['svo.order', 'pattern.svo', 'pattern.word_order'],
  ['number.uncountable', 'noun.countable_uncountable'],
  ['conj.coordinating', 'join.conjunctions', 'compound.coordinators'],
  ['conj.correlative', 'compound.correlatives'],
  ['sva.there_is_are', 'there.is_are'],
  ['modal.can_could', 'modal.ability'],
  ['modal.may_might', 'modal.possibility'],
  ['modal.must_have_to', 'modal.must'],
  ['have.have_to', 'bnpat.obligation'],
  ['aux.short_answers', 'q.short_answer_intonation'],
  ['tense.present_continuous.form', 'be.present_ing'],
  ['tense.past_continuous', 'be.past_ing'],
  ['tense.no_will_after_if', 'cond.first'],
]);

const NEEDS = Object.freeze({
  'L0-02': ['L0-01'],
  'L0-03': ['L0-02'],
  'L0-04': ['word.suffix'],
  'L0-05': ['pos.identify'],
  'L0-06': ['L0-05'],
  'L0-07': ['pos.identify', 'sentence.be_complement'],
  'L0-08': ['vowel.sound_vs_letter', 'number.uncountable', 'number.plural_s_es'],
  'L0-09': ['svo.subject', 'svo.object'],
  'L0-10': ['svo.order', 'sentence.place_time_order'],
  'L0-11': ['svo.verb', 'pronoun.subject_object', 'number.plural_s_es'],

  'L1-01': ['pos.identify', 'L0-07'],
  'L1-02': ['L0-09'],
  'L1-03': ['svo.verb', 'svo.object', 'aux.helping_vs_main'],
  'L1-04': ['pos.identify', 'article.a_an_sound', 'noun.countable_uncountable'],
  'L1-05': ['pos.identify', 'adj.vs_adverb', 'sentence.place_time_order'],
  'L1-06': ['L0-10'],
  'L1-07': ['svo.order', 'svo.verb'],
  'L1-08': ['sentence.capital_full_stop'],
  'L1-09': ['L0-08', 'vowel.sound_vs_letter', 'number.uncountable'],
  'L1-10': ['svo.subject', 'pronoun.person_number', 'aux.be_forms', 'aux.have_forms', 'number.plural_s_es', 'number.uncountable', 'pronoun.indefinite', 'noun.collective'],
  'L1-11': ['L0-11', 'sva.basic'],
  'L1-12': ['aux.helping_vs_main', 'aux.do_forms', 'verb.regular_forms'],
  'L1-13': ['sentence.capital_full_stop', 'noun.proper_common', 'noun.possessive', 'aux.contractions'],
  'L1-14': ['aux.do_forms', 'aux.be_forms', 'punct.end_marks'],

  'L2-01': ['aux.be_forms', 'aux.have_forms', 'verb.regular_forms', 'verb.irregular_forms'],
  'L2-02': ['svo.subject', 'svo.verb', 'pronoun.person_number', 'pronoun.subject_object', 'pronoun.he_she_it', 'number.plural_s_es', 'sva.basic', 'aux.do_forms', 'tense.time_vs_tense'],
  'L2-03': ['aux.be_forms', 'sva.basic', 'tense.present_simple.use'],
  'L2-04': ['aux.have_forms', 'verb.regular_forms', 'verb.irregular_forms', 'sva.basic'],
  'L2-05': ['tense.since_for', 'tense.present_perfect.form', 'verb.ing_spelling'],
  'L2-06': ['verb.regular_forms', 'verb.irregular_forms', 'aux.do_forms', 'tense.present_perfect_vs_past'],
  'L2-07': ['aux.be_forms', 'verb.ing_spelling', 'tense.past_simple.positive'],
  'L2-08': ['verb.irregular_forms', 'aux.have_forms', 'tense.past_simple.positive'],
  'L2-09': ['tense.past_perfect', 'tense.since_for', 'tense.present_perfect_continuous'],
  'L2-10': ['modal.will_would_shall', 'tense.present_simple.third_person_s'],
  'L2-11': ['tense.future_simple', 'verb.ing_spelling'],
  'L2-12': ['tense.future_simple', 'tense.no_will_after_if', 'verb.irregular_forms'],
  'L2-13': ['tense.future_perfect', 'tense.since_for'],
  'L2-14': ['tense.present_simple.use', 'tense.present_continuous.use', 'tense.present_perfect_vs_past', 'tense.past_simple.use', 'tense.past_perfect', 'tense.future_simple'],
  'L2-15': ['verb.irregular_forms', 'tense.past_simple.did_v1', 'tense.present_perfect.form', 'tense.no_will_after_if', 'tense.since_for'],

  'L3-01': ['verb.transitive_intransitive', 'sentence.place_time_order', 'adv.manner_place_time', 'sva.basic'],
  'L3-02': ['svo.order', 'svo.object', 'verb.linking', 'pronoun.subject_object'],
  'L3-03': ['svo.order', 'aux.be_forms', 'tense.bengali_mapping'],
  'L3-04': ['aux.do_forms', 'tense.present_simple.negative', 'tense.past_simple.did_v1'],
  'L3-05': ['aux.be_forms', 'aux.do_forms', 'tense.present_simple.question', 'tense.past_simple.did_v1'],
  'L3-06': ['tense.present_simple.wh', 'q.yesno_aux', 'q.yesno_do'],
  'L3-07': ['aux.be_forms', 'sva.basic', 'tense.present_continuous.form'],
  'L3-08': ['aux.be_forms', 'verb.irregular_forms', 'tense.past_continuous'],
  'L3-09': ['aux.have_forms', 'verb.irregular_forms', 'tense.present_perfect.form'],
  'L3-10': ['aux.do_forms', 'neg.do_support', 'q.yesno_do'],
  'L3-11': ['modal.can_could', 'modal.may_might', 'q.yesno_aux'],
  'L3-12': ['modal.must_have_to', 'modal.should_ought', 'modal.will_would_shall', 'have.have_to'],
  'L3-13': ['sva.there_is_are', 'aux.be_forms', 'have.possession'],
  'L3-14': ['adj.order', 'adv.manner_place_time', 'prep.place_basic', 'prep.time_in_on_at'],
  'L3-15': ['conj.coordinating', 'conj.subordinating', 'pronoun.relative_basic'],
  'L3-16': ['conj.coordinating', 'conj.correlative', 'punct.comma'],
  'L3-17': ['conj.subordinating', 'pronoun.relative_basic', 'wh.indirect_question'],
  'L3-18': ['conj.subordinating', 'tense.no_will_after_if', 'tense.future_simple'],
  'L3-19': ['have.have_to', 'verb.linking', 'be.past_v3', 'tense.present_perfect_continuous'],

  'L4-01': ['verb.irregular_forms', 'verb.transitive_intransitive', 'aux.be_forms', 'pronoun.subject_object', 'be.past_v3'],
  'L4-02': ['pronoun.subject_object', 'tense.past_perfect', 'wh.indirect_question', 'complex.noun_clause'],
  'L4-03': ['L3-15', 'neg.not_position', 'complex.adverb_clause'],
  'L4-04': ['adj.position_kinds', 'article.the_uses'],
  'L4-05': ['complex.noun_clause', 'complex.relative_clause', 'complex.adverb_clause'],
  'L4-06': ['clause.basics', 'expand.phrases'],
  'L4-07': ['verb.ing_spelling', 'join.participle', 'phrase.noun'],
  'L4-08': ['L3-18', 'tense.past_perfect', 'modal.would'],
  'L4-09': ['aux.short_answers', 'aux.do_forms', 'aux.contractions', 'neg.no_not_never'],
  'L4-10': ['L1-06', 'nonfinite.gerund'],
  'L4-11': ['L1-10', 'clause.adjective'],
  'L4-12': ['sva2.long_subject', 'degree.errors', 'prep.no_preposition', 'tense.consistency', 'article.exam_traps', 'number.uncountable'],

  'L5-01': ['number.uncountable', 'article.zero_detail'],
  'L5-02': ['pos.identify', 'word.prefix'],
  'L5-03': ['word.prefix', 'syn.basics'],
  'L5-04': ['word.suffix', 'pos.identify'],
  'L5-05': ['verb.irregular_forms', 'tense.consistency'],
  'L5-06': ['prep.verb', 'pronoun.subject_object'],
  'L5-07': ['pos.identify', 'noun.possessive', 'verb.irregular_forms'],
  'L5-08': ['word.suffix', 'verb.ing_spelling', 'number.plural_ies_ves'],
  'L5-09': ['L0-04', 'word.suffix', 'adv.confusing_pairs'],
  'L5-10': ['aux.contractions', 'modal.request_offer'],
  'L5-11': ['conj.subordinating', 'conj.vs_preposition', 'compound.punctuation'],
  'L5-12': ['L5-11', 'register.basics'],

  'L6-01': ['syn.context', 'link.contrast', 'complex.relative_clause'],
  'L6-02': ['L5-11', 'compound.punctuation', 'sva.basic'],
  'L6-03': ['para.topic_sentence', 'idiom.basics'],
  'L6-04': ['rc.main_idea', 'narr.basics', 'join.who_which'],
  'L6-05': ['precis.method', 'rc.main_idea', 'narr.basics'],
  'L6-06': ['register.basics', 'write.letter_report', 'punct.comma'],
  'L6-07': ['letter.formal', 'write.letter_report', 'register.formal_equivalents'],
  'L6-08': ['voice.tenses', 'narr.basics', 'tense.past_simple.positive', 'be.past_v3', 'write.letter_report'],
  'L6-09': ['L6-02', 'write.opinion', 'write.support'],
  'L6-10': ['svo.order', 'tense.bengali_mapping', 'prep.bengali_case_endings', 'voice.tenses', 'L3-19'],
  'L6-11': ['voice.special', 'idiom.basics'],
  'L6-12': ['para.plan_write'],
  'L6-13': ['L4-12', 'sva2.long_subject', 'prep.confusing_pairs'],
  'L6-14': ['report.official', 'precis.method', 'trans.method', 'trans.tense_voice'],
  'L6-15': ['report.official', 'precis.method', 'trans.tense_voice', 'prep.verb', 'L5-07'],
  'L6-16': ['report.official', 'precis.method', 'trans.method', 'narr.basics', 'prep.verb', 'L5-07'],
});

const KEY = new Map(SAME_SKILL.flatMap((group) => group.map((id) => [id, group[0]])));

/** The id a concept's memory is kept under (itself, unless it belongs to a SAME_SKILL group). */
const skillOf = (concept) => KEY.get(concept) || concept;

module.exports = { SAME_SKILL, NEEDS, skillOf };
