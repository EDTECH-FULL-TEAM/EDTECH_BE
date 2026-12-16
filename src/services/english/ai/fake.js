'use strict';

/**
 * Fake provider for tests and for running the app without a key (AI_PROVIDER=fake). Answers with the queued raw
 * texts in order (string as is, object → JSON, Error → thrown); when the queue is empty it answers like the model
 * would, built from the rules checker (so local runs show realistic errors).
 */

const { analyzeRules } = require('./rules');

function makeFakeGenerate(queue = []) {
  const calls = [];
  const generate = async (prompt) => {
    calls.push(prompt);
    const next = queue.shift();
    if (next instanceof Error) throw next;
    if (next !== undefined) return { text: typeof next === 'string' ? next : JSON.stringify(next), model: 'fake' };
    const text = prompt.user.match(/<student_text>\n([\s\S]*)\n<\/student_text>/)?.[1] || '';
    const r = analyzeRules({ text });
    return {
      text: JSON.stringify({
        ...r,
        verdict: r.errors.length ? 'errors' : 'correct',
        errors: r.errors.map(({ start, end, ...e }) => e),
        encouragement_bn: r.errors.length ? 'চেষ্টা ভালো — ভুলগুলো দেখে নাও।' : 'ঠিক আছে।',
      }),
      model: 'fake',
    };
  };
  generate.calls = calls;
  return generate;
}

module.exports = { makeFakeGenerate };
