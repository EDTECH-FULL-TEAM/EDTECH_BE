'use strict';

/** English Book grading (P3-01): every item type, forgiving typed answers, feedback, and the public item shape. */

const test = require('node:test');
const assert = require('node:assert/strict');
const { loadChapterFiles } = require('../db/english');
const { gradeItem, toPublic, arrange, wordDiff } = require('../src/services/english/grading');

const mcq = { id: 'x-q01', type: 'mcq', concept: 'svo.order', options: ['I eat rice.', 'I rice eat.', 'Rice I eat.'], answer: 0, whyWrong: [null, 'ক্রম ভুল।', 'কর্তা আগে।'], explain: { bn: 'ব্যাখ্যা' } };
const fill = { id: 'x-q02', type: 'fill', concept: 'svo.verb', prompt: { en: 'Ravi ___ cricket.' }, accept: ['plays'], options: ['play', 'plays', 'playing'], explain: { bn: 'ব্যাখ্যা' } };
const err = { id: 'x-q03', type: 'error', concept: 'svo.verb', segments: ['He', 'go', 'to school.'], wrong: 1, fix: 'goes', explain: { bn: 'ব্যাখ্যা' } };
const order = { id: 'x-q04', type: 'order', concept: 'svo.order', answer: ['Every', 'day', 'I', 'walk.'], alsoAccept: [['I', 'walk', 'every', 'day.']], explain: { bn: 'ব্যাখ্যা' } };
const translate = { id: 'x-q05', type: 'translate', concept: 'svo.order', prompt: { bn: 'সে চা খায় না।' }, accept: ['He does not drink tea.', 'She does not drink tea.'], explain: { bn: 'ব্যাখ্যা' } };

test('mcq: right, wrong with its reason, skipped', () => {
  assert.equal(gradeItem(mcq, { choice: 0 }).correct, true);
  const wrong = gradeItem(mcq, { choice: 2 });
  assert.equal(wrong.correct, false);
  assert.equal(wrong.feedback.whyWrong, 'কর্তা আগে।');
  assert.deepEqual(wrong.reveal, { explain: 'ব্যাখ্যা', answer: 0, option: 'I eat rice.' });
  for (const r of [undefined, null, {}, { choice: 7 }, { choice: '0' }, { choice: -1 }]) {
    const g = gradeItem(mcq, r);
    assert.equal(g.skipped, true);
    assert.equal(g.correct, false);
  }
});

test('fill: typed or picked; case and punctuation forgiven, other words not', () => {
  assert.equal(gradeItem(fill, { text: 'plays' }).correct, true);
  assert.equal(gradeItem(fill, { text: '  Plays. ' }).correct, true);
  assert.equal(gradeItem(fill, { choice: 1 }).correct, true);
  assert.equal(gradeItem(fill, { choice: 0 }).correct, false);
  assert.equal(gradeItem(fill, { text: 'play' }).correct, false);
  assert.equal(gradeItem(fill, { text: '   ' }).skipped, true);
});

test('typed answers: contractions both ways, every accepted version, near-miss diff', () => {
  assert.equal(gradeItem(translate, { text: "he doesn't drink tea" }).correct, true);
  assert.equal(gradeItem(translate, { text: 'She does not drink tea.' }).correct, true);
  const wrong = gradeItem(translate, { text: 'He not drink tea.' });
  assert.equal(wrong.correct, false);
  assert.equal(wrong.feedback.nearest, 'He does not drink tea.');
  assert.deepEqual(wrong.feedback.diff.filter((d) => d.op !== 'same'), [{ word: 'does', op: 'missing' }]);
  assert.equal(gradeItem(translate, { text: 'He does not drinks tea.' }).correct, false);
  assert.equal(gradeItem(translate, { text: 'x'.repeat(5000) }).correct, false, 'long input is cut, not crashing');
});

test('typed answers: differences that carry no meaning are right (numbers, spelling, "that", he / she)', () => {
  const item = (bn, ...accept) => ({ id: 'x', type: 'translate', prompt: { bn }, accept, explain: { bn: 'ব্যাখ্যা' } });
  const right = (it, text) => assert.equal(gradeItem(it, { text }).correct, true, text);
  const notRight = (it, text) => assert.equal(gradeItem(it, { text }).correct, false, text);
  right(item('প্রায় চল্লিশটা মডেল দেখানো হয়।', 'About forty models were shown.'), 'About 40 models were shown.');
  right(item('নীল আমার প্রিয় রং।', 'Blue is my favourite colour.'), 'Blue is my favorite color.');
  right(item('সে পরিশ্রমী।', 'He is hard-working.'), 'He is hardworking.');
  right(item('সে বলল যে সে অসুস্থ।', 'He said that he was ill.'), 'She said she was ill.');
  notRight(item('আমার ভাই বলল সে অসুস্থ।', 'He said that he was ill.'), 'She said that she was ill.');
  notRight(item('সে রহিমকে চেনে।', 'Rahim knows him.'), 'Rahim knows her.');
  notRight(item('আমি ওই লোকটাকে চিনি।', 'I know that man.'), 'I know man.');
});

test('typed answers: a word of the same meaning, or the time phrase at the other end, is right', () => {
  const item = (bn, ...accept) => ({ id: 'x', type: 'translate', concept: 'pos.verb', prompt: { bn }, accept, explain: { bn: '' } });
  const right = (it, text) => { const g = gradeItem(it, { text }); assert.equal(g.correct, true, text); assert.equal(g.otherWords, it.accept[0], text); };
  const notRight = (it, text) => assert.equal(gradeItem(it, { text }).correct, false, text);
  const wrong = item('উত্তরটা ভুল।', 'The answer is incorrect.');
  right(wrong, 'The answer is wrong.');
  for (const t of ['The answer is right.', 'The answer was wrong.', 'Answer is wrong.', 'The answer is wrongly.']) notRight(wrong, t);
  right(item('এটা একটা ভুল উত্তর।', 'This is a wrong answer.'), 'This is an incorrect answer.');
  notRight(item('এটা একটা ভুল উত্তর।', 'This is a wrong answer.'), 'This is a incorrect answer.');
  right(item('সে আমার যত্ন নেয়।', 'She takes care of me every day.'), 'She looks after me every day.');
  right(item('ক্লাস শুরু হয়ে গেছে।', 'The class has started.'), 'The class has begun.');
  notRight(item('ক্লাস শুরু হয়ে গেছে।', 'The class has started.'), 'The class has began.');
  notRight(item('সে আমার বড় ভাই।', 'He is my big brother.'), 'He is my large brother.');
  notRight(item('ট্রেনটা ছাড়ল।', 'The train started.'), 'The train began.');
  notRight(item('সে খুব পরিশ্রম করে।', 'He works very hard.'), 'He works very difficult.');
  notRight(item('রাস্তায় অনেক যানজট ছিল।', 'There was a lot of traffic.'), 'There was many traffic.');
  right(item('আমরা রোজ মাঠে খেলি।', 'We play in the field every day.'), 'Every day we play in the field.');
  right(item('দরজাটা বন্ধ করো।', 'Please close the door.'), 'Shut the door, please.');
  notRight(item('সে বলল যে সে কাল আসবে।', 'He said he would come tomorrow.'), 'Tomorrow he said he would come.');
  notRight({ ...wrong, concept: 'syn.wrong' }, 'The answer is wrong.'); // the lesson asks for that very word
});

test('typed answers: another word is "unsure"; grammar, forms and spelling are still wrong', () => {
  const item = (bn, ...accept) => ({ id: 'x', type: 'translate', prompt: { bn }, accept, explain: { bn: 'ব্যাখ্যা' } });
  const unsure = (it, text, want = true) => {
    const g = gradeItem(it, { text });
    assert.equal(g.correct, false, text);
    assert.equal(Boolean(g.unsure), want, text);
  };
  unsure(item('সে আমাকে দেখে হাসল।', 'She smiled at the children.'), 'She smiled at the guests.');
  const school = item('সে স্কুলে যায়।', 'He goes to school every day.');
  for (const t of ['He go to school every day.', 'He went to school every day.', 'He goes school every day.', 'He goes at school every day.', 'He goes to shcool every day.', 'He to school goes every day.', 'He goes every day.', 'xyz']) unsure(school, t, false);
  unsure(item('আমি ভাত খাই।', 'I eat rice.'), 'I rice eat.', false);
  unsure({ ...school, type: 'correct' }, 'He walks to school every day.', false);
});

test('typed answers: strictPunctuation keeps commas and apostrophes (punctuation lessons)', () => {
  const item = { id: 'x', type: 'correct', strictPunctuation: true, prompt: { en: 'the boys bag is here' }, accept: ["The boy's bag is here."], explain: { bn: 'ব্যাখ্যা' } };
  assert.equal(gradeItem(item, { text: "the boy's bag is here." }).correct, true, 'case is still forgiven');
  assert.equal(gradeItem(item, { text: 'The boys bag is here.' }).correct, false, 'a missing apostrophe is the mistake');
  const plain = { ...item, strictPunctuation: undefined };
  assert.equal(gradeItem(plain, { text: 'The boys, bag is here' }).correct, false, 'a different word still fails without the flag');
});

test('error: the tapped segment decides', () => {
  assert.equal(gradeItem(err, { segment: 1 }).correct, true);
  const wrong = gradeItem(err, { segment: 0 });
  assert.equal(wrong.correct, false);
  assert.equal(wrong.feedback.chosen, 'He');
  assert.deepEqual(wrong.reveal, { explain: 'ব্যাখ্যা', segment: 1, fix: 'goes' });
  assert.equal(gradeItem(err, { segment: 3 }).skipped, true);
});

test('order: exact sequence, or one of alsoAccept', () => {
  assert.equal(gradeItem(order, { words: ['Every', 'day', 'I', 'walk.'] }).correct, true);
  assert.equal(gradeItem(order, { words: ['I', 'walk', 'every', 'day.'] }).correct, true);
  assert.equal(gradeItem(order, { words: ['I', 'every', 'day', 'walk.'] }).correct, false);
  assert.equal(gradeItem(order, { words: ['Every', 'day', 'I'] }).correct, false);
  assert.equal(gradeItem(order, { words: [] }).skipped, true);
  assert.throws(() => gradeItem({ ...order, type: 'essay' }, {}), /unknown item type/);
});

test('wordDiff marks missing and extra words', () => {
  assert.deepEqual(wordDiff('i rice eat', 'i eat rice'), [
    { word: 'i', op: 'same' },
    { word: 'eat', op: 'missing' },
    { word: 'rice', op: 'same' },
    { word: 'eat', op: 'extra' },
  ]);
});

test('toPublic never carries the answer; order tiles are shuffled, not solved', () => {
  let seed = 1;
  const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const item of [mcq, fill, err, order, translate]) {
    const pub = toPublic(item, { rng });
    for (const key of ['answer', 'accept', 'alsoAccept', 'whyWrong', 'wrong', 'fix', 'explain']) assert.ok(!(key in pub), `${item.type} leaks ${key}`);
  }
  const tiles = toPublic(order, { rng: () => 0.999 }).tiles; // rng that would leave the list in place
  assert.deepEqual([...tiles].sort(), [...order.answer].sort());
  assert.notDeepEqual(tiles, order.answer);
});

test('arrange: same seed same order, grading follows the shown order, no position gives the answer away', () => {
  assert.equal(arrange(mcq, undefined), mcq, 'no seed (old token): as written');
  assert.deepEqual(arrange(mcq, 's1'), arrange(mcq, 's1'));
  const items = loadChapterFiles().flatMap(({ chapter }) => chapter.parts.flatMap((p) => p.items));
  const share = { mcq: {}, fill: {}, error: {} };
  const totals = { mcq: 0, fill: 0, error: 0 };
  for (const item of items) {
    const shown = arrange(item, 'quiz-seed');
    if (item.type === 'mcq') {
      assert.equal(shown.options[shown.answer], item.options[item.answer], item.id);
      assert.deepEqual([...shown.options].sort(), [...item.options].sort(), item.id);
      shown.options.forEach((o, i) => assert.equal(shown.whyWrong[i], item.whyWrong[item.options.indexOf(o)], `${item.id}: reason follows its option`));
      share.mcq[shown.answer] = (share.mcq[shown.answer] || 0) + 1;
      totals.mcq += 1;
    } else if (item.type === 'fill' && item.options) {
      const at = shown.options.findIndex((_, i) => gradeItem(shown, { choice: i }).correct);
      assert.ok(at >= 0, item.id);
      share.fill[at] = (share.fill[at] || 0) + 1;
      totals.fill += 1;
    } else if (item.type === 'error') {
      assert.equal(shown.segments[shown.wrong], item.segments[item.wrong], item.id);
      assert.equal(shown.segments.join(' ').replace(/\s+/g, ' '), item.segments.join(' ').replace(/\s+/g, ' ').trim(), `${item.id}: still the same sentence`);
      share.error[shown.wrong] = (share.error[shown.wrong] || 0) + 1;
      totals.error += 1;
    }
  }
  for (const [type, counts] of Object.entries(share)) {
    const best = Math.max(...Object.values(counts)) / totals[type];
    assert.ok(best < (type === 'mcq' ? 0.39 : 0.5), `${type}: always choosing one position scores ${Math.round(best * 100)}%`);
  }
});

test('every written item grades its own answers right and known wrong answers wrong', () => {
  const items = loadChapterFiles().flatMap(({ chapter }) => chapter.parts.flatMap((p) => p.items));
  assert.ok(items.length > 0);
  for (const item of items) {
    const ok = (r, why) => assert.equal(gradeItem(item, r).correct, true, `${item.id}: ${why}`);
    const no = (r, why) => assert.equal(gradeItem(item, r).correct, false, `${item.id}: ${why}`);
    switch (item.type) {
      case 'mcq':
        ok({ choice: item.answer }, 'answer');
        item.options.forEach((_, i) => i !== item.answer && no({ choice: i }, `option ${i}`));
        break;
      case 'error':
        ok({ segment: item.wrong }, 'wrong segment');
        item.segments.forEach((_, i) => i !== item.wrong && no({ segment: i }, `segment ${i}`));
        break;
      case 'order': {
        ok({ words: item.answer }, 'answer');
        const reversed = [...item.answer].reverse();
        if (![item.answer, ...(item.alsoAccept || [])].some((s) => s.join(' ') === reversed.join(' '))) no({ words: reversed }, 'reversed');
        break;
      }
      default:
        item.accept.forEach((a) => ok({ text: a }, `accept "${a}"`));
        if (item.type === 'correct') no({ text: item.prompt.en }, 'the wrong sentence itself');
        if (item.type === 'fill' && item.options) {
          item.options.forEach((o, i) => {
            const expected = item.accept.some((a) => a.toLowerCase() === o.toLowerCase());
            assert.equal(gradeItem(item, { choice: i }).correct, expected, `${item.id}: option "${o}"`);
          });
        }
        no({ text: 'zzz' }, 'nonsense');
    }
    const pub = JSON.stringify(toPublic(item));
    for (const key of ['"answer":', '"accept":', '"whyWrong":', '"fix":', '"explain":']) assert.ok(!pub.includes(key), `${item.id} leaks ${key}`);
  }
});

test('quiz selection on every pilot part: right size, every type, easy to hard, fresh items first', () => {
  const { selectItems } = require('../src/services/english/quiz.service');
  let seed = 7;
  const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const { chapter } of loadChapterFiles()) {
    for (const part of chapter.parts) {
      const types = new Set(part.items.map((it) => it.type));
      const picked = selectItems(part.items, { size: 12, rng });
      assert.equal(picked.length, Math.min(12, part.items.length), part.id);
      assert.equal(new Set(picked.map((it) => it.id)).size, picked.length, `${part.id}: no repeats`);
      assert.deepEqual(new Set(picked.map((it) => it.type)), types, `${part.id}: every type`);
      const d = picked.map((it) => it.difficulty);
      assert.deepEqual(d, [...d].sort((a, b) => a - b), `${part.id}: easy to hard`);
      const seen = picked.map((it) => it.id);
      const next = selectItems(part.items, { size: 12, exclude: seen, rng });
      const fresh = part.items.filter((it) => !seen.includes(it.id));
      for (const it of fresh) assert.ok(next.some((n) => n.id === it.id), `${part.id}: fresh ${it.id} picked next time`);
    }
  }
});
