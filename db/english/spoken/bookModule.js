'use strict';

const { SPOKEN_MODULES } = require('../spoken');

function createBookModule({
  id, titleBn, minutes, goal, situation, speakers, dialogue, expressions, vocabulary, mistakes, roleplay, roleplaySetting, ending, practice,
}) {
  const toc = SPOKEN_MODULES.find((item) => item.id === id);
  if (!toc) throw new Error(`Unknown spoken module: ${id}`);
  if (!expressions?.length) throw new Error(`${id}: expressions [[en, bn, when to use]] are missing`);

  const nodes = {};
  roleplay.forEach(([en, bn, right, wrong, why], index) => {
    const nodeId = `r${index + 1}`;
    const next = `r${index + 2}`;
    nodes[nodeId] = {
      say: { en, bn },
      options: [
        { en: right, ok: true, next },
        { en: wrong, ok: false, why_bn: why },
      ],
    };
  });
  nodes[`r${roleplay.length + 1}`] = {
    say: ending ? { en: ending[0], bn: ending[1] } : { en: 'That sounds good. Thank you.', bn: 'বেশ, ভালো কথা। ধন্যবাদ।' },
    end: true,
  };

  return {
    id,
    level: toc.level,
    status: 'PUBLISHED',
    review: { by: 'Owner', at: '2026-12-18', notes: 'Published at owner request.' },
    title: { en: toc.title.en, bn: titleBn },
    minutes,
    goal_bn: goal,
    situation_bn: situation,
    speakers,
    dialogue: dialogue.map(([speaker, en, bn]) => ({ speaker, en, bn })),
    expressions: expressions.map(([en, bn, use_bn]) => ({ en, bn, use_bn })),
    vocabulary: vocabulary.map(([en, bn, example]) => ({ en, bn, example })),
    pronunciation: vocabulary.slice(0, 4).map(([en, , , say_bn, tip_bn]) => ({ en, say_bn, tip_bn })),
    mistakes: mistakes.map(([wrong, right, why_bn]) => ({ wrong, right, why_bn })),
    speak: dialogue.filter(([speaker]) => speaker === 'A').slice(0, 8).map(([, en, bn]) => ({ en, bn })),
    roleplay: {
      setting_bn: roleplaySetting || situation,
      you_bn: speakers.A.role_bn,
      start: 'r1',
      nodes,
    },
    practice: practice.map(([prompt_bn, accept], index) => ({
      id: `${id}-t${String(index + 1).padStart(2, '0')}`,
      prompt_bn,
      accept,
    })),
  };
}

module.exports = { createBookModule };
