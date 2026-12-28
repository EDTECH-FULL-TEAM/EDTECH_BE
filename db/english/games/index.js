'use strict';

/**
 * The learning games (improvement plan, Batch 6). `source`: where the questions come from.
 *   book   questions of lessons the student has studied, asked in another way (games.logic.js)
 *   own    written for the game (verbs.js, chains.js, stories.js, pos/)
 */

const { VERBS } = require('./verbs');
const { TRANSFORMS } = require('./chains');
const { STORIES } = require('./stories');

const game = (id, source, size, minutes, title, goal) => Object.freeze({ id, source, size, minutes, title, goal });
const t = (en, bn) => ({ en, bn });

const GAMES = Object.freeze([
  game('detective', 'book', 15, 9, t('Grammar Detective', 'ভুল ধরো, সারাও'), t('Find the wrong part and type it correctly', 'ভুল অংশটা খুঁজে নিজে ঠিক করে লেখো')),
  game('builder', 'book', 15, 8, t('Sentence Builder Plus', 'বাক্য সাজাও'), t('Build the sentence; some words are not needed', 'শব্দ সাজিয়ে বাক্য গড়ো; কয়েকটা শব্দ বাড়তি আছে')),
  game('translate', 'book', 12, 10, t('Bengali to English', 'বাংলা থেকে ইংরেজি'), t('Write single sentences from your weak topics', 'দুর্বল বিষয় থেকে একটা করে বাক্য ইংরেজিতে লেখো')),
  game('forms', 'own', 20, 8, t('V1, V2, V3', 'V1, V2, V3'), t('See go, type went and gone', 'go দেখে went আর gone লেখো')),
  game('change', 'own', 15, 10, t('One Sentence, Many Changes', 'এক বাক্য, অনেক বদল'), t('Change the tense, voice, speech or degree step by step', 'ধাপে ধাপে tense, voice, narration বা degree বদলাও')),
  game('story', 'own', 18, 10, t('Complete the Story', 'গল্পটা শেষ করো'), t('Fill the gaps, then write the ending yourself', 'ফাঁকা জায়গা ভরো, তারপর শেষটা নিজে লেখো')),
  game('pos', 'own', 15, 9, t('Parts of Speech Detective', 'পদ চেনার খেলা'), t('Find what each word does in the sentence, and why', 'বাক্যে কোন শব্দ কী কাজ করছে আর কেন, তা খুঁজে বের করো')),
]);

/** Every question written for a game, by id. */
const OWN_ITEMS = new Map([...VERBS, ...TRANSFORMS.flatMap((c) => c.items), ...STORIES.flatMap((s) => s.items)].map((it) => [it.id, it]));

module.exports = { GAMES, VERBS, TRANSFORMS, STORIES, OWN_ITEMS };
