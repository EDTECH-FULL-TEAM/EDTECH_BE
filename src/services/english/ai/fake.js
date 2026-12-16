'use strict';

/**
 * Fake provider for tests and for running the app without a key (AI_PROVIDER=fake): answers with the queued raw
 * texts in order (string, object → JSON, Error → thrown), then a "correct" analysis echoing the student's text.
 */
function makeFakeGenerate(queue = []) {
  const calls = [];
  const generate = async (prompt) => {
    calls.push(prompt);
    const next = queue.shift();
    if (next instanceof Error) throw next;
    if (next !== undefined) return { text: typeof next === 'string' ? next : JSON.stringify(next), model: 'fake' };
    const text = prompt.user.match(/<student_text>\n([\s\S]*)\n<\/student_text>/)?.[1] || '';
    return {
      text: JSON.stringify({ original: text, corrected: text, verdict: 'correct', errors: [], steps_bn: [], alternatives: [], practice: [], encouragement_bn: 'ঠিক আছে।' }),
      model: 'fake',
    };
  };
  generate.calls = calls;
  return generate;
}

module.exports = { makeFakeGenerate };
