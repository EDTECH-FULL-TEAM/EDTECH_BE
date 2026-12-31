'use strict';

/**
 * Wrong options that are really right too. The synonym and antonym questions of english.js take two
 * wrong options from the lists of OTHER words, and some of those mean the same ("cruel": ruthless
 * and harsh). For each word: `syn` fits as a synonym as well, `ant` as an antonym, so neither may be
 * a wrong option there.
 */

const C = (syn, ant) => ({ syn: syn.split(' ').filter(Boolean), ant: ant.split(' ').filter(Boolean) });

const CLASHES = Object.freeze({
  abundant: C('enough adequate liberal extravagant', 'inadequate deficient tiny minute'),
  benevolent: C('merciful magnanimous liberal compassionate gentle friendly amicable virtuous honourable tolerant', 'ruthless merciless wicked harsh antagonistic inimical ignoble'),
  candid: C('clear transparent', ''),
  diligent: C('dutiful energetic devoted busy productive', 'inactive listless apathetic sluggish unoccupied indifferent'),
  eminent: C('exceptional extraordinary honourable significant striking', 'insignificant ordinary commonplace negligible'),
  frugal: C('miserly stingy', 'reckless liberal imprudent'),
  gloomy: C('dejected sorrowful dull obscure', 'elated overjoyed'),
  hostile: C('malevolent spiteful ruthless treacherous', 'kindhearted compassionate gentle'),
  jubilant: C('cheerful radiant', 'dismal sombre'),
  keen: C('fervent ardent willing ready energetic assiduous', 'listless lukewarm unwilling hesitant inactive'),
  lucid: C('graphic frank', 'obscure'),
  mundane: C('typical boring monotonous dull widespread', 'striking singular matchless exciting thrilling'),
  nimble: C('swift speedy energetic', 'slow lazy'),
  obstinate: C('inflexible unbending rebellious disobedient', 'flexible supple compliant'),
  prudent: C('thrifty economical', 'extravagant wasteful'),
  rapid: C('agile', 'sluggish'),
  serene: C('gentle', ''),
  tedious: C('dull commonplace ordinary', 'striking graphic'),
  vivid: C('radiant clear', 'vague obscure sombre monotonous boring dismal'),
  zealous: C('eager avid devoted energetic assiduous', 'apathetic indifferent sluggish lazy indolent inactive unwilling'),
  brave: C('honourable', 'hesitant'),
  cruel: C('harsh wicked malevolent spiteful inimical strict', 'kindhearted charitable merciful tolerant friendly amicable magnanimous'),
  destroy: C('defeat', ''),
  expand: C('increase flourish', 'diminish dwindle'),
  fragile: C('faint', 'lasting enduring inflexible'),
  generous: C('charitable kindhearted plentiful ample friendly merciful compassionate', 'thrifty economical'),
  humble: C('gentle compliant', ''),
  illegal: C('invalid', 'justifiable'),
  lenient: C('gentle compassionate kindhearted liberal flexible yielding charitable', 'ruthless merciless inflexible unbending'),
  mature: C('wise', ''),
  noble: C('magnanimous renowned illustrious charitable kindhearted', 'malevolent treacherous spiteful'),
  pacify: C('calm tranquil', 'agitated'),
  rigid: C('stubborn headstrong strict harsh sturdy', 'pliable yielding'),
  victory: C('', 'surrender'),
  ban: C('hinder', ''),
  decline: C('contract shrink resist', 'enlarge extend accelerate'),
  enormous: C('ample plentiful roomy capacious extraordinary significant', 'insignificant negligible meagre'),
  fertile: C('plentiful ripe', ''),
  genuine: C('frank lawful legal honourable', 'invalid baseless devious'),
  idle: C('lazy indolent sluggish listless', 'industrious assiduous productive energetic'),
  loyal: C('dutiful', 'rebellious disobedient devious'),
  obedient: C('faithful devoted yielding pliable', 'headstrong stubborn disloyal'),
  reluctant: C('apathetic resist', 'eager avid'),
  spacious: C('huge ample colossal', 'tiny minute'),
  sufficient: C('ample plentiful', 'scarce meagre'),
  trivial: C('ordinary commonplace tiny minute', 'extraordinary exceptional'),
  unique: C('extraordinary exceptional', 'ordinary commonplace'),
  valid: C('legal lawful authentic', 'unlawful illicit spurious counterfeit'),
  weary: C('listless', ''),
});

const clashes = (word, isSyn, option) => Boolean(CLASHES[word]?.[isSyn ? 'syn' : 'ant'].includes(option));

/**
 * The options with every clashing one exchanged for the first safe word of the pool after it.
 * No randomness: the same question always gets the same words.
 */
function withoutClashes(word, isSyn, options, pool) {
  const out = [...options];
  out.forEach((option, i) => {
    if (!clashes(word, isSyn, option)) return;
    const from = pool.indexOf(option);
    for (let step = 1; step < pool.length; step += 1) {
      const next = pool[(from + step) % pool.length];
      if (!clashes(word, isSyn, next) && !out.includes(next)) {
        out[i] = next;
        return;
      }
    }
  });
  return out;
}

module.exports = { CLASHES, clashes, withoutClashes };
