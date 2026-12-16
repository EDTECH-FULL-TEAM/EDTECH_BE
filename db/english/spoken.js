'use strict';

/**
 * Spoken English (Section C, roadmap §4): the module outline, the lesson format and its validator.
 * Content files live in db/english/spoken/<id>-<slug>.js, one module each; modules without a file show as
 * "coming soon". Run `node db/english/spoken.js` to check every file.
 *
 * Module format (all Bengali fields must contain Bengali script, English fields must not):
 *   id, level ('S1'…'S4'), status DRAFT | REVIEWED | PUBLISHED (review { by, at } unless DRAFT),
 *   title { en, bn }, minutes, goal_bn, situation_bn,
 *   speakers { A: { name, role_bn }, B: { … } },
 *   dialogue [{ speaker: 'A' | 'B', en, bn }]                — listen line by line, Bengali gloss
 *   expressions [{ en, bn, use_bn }]                         — key phrases and when to use them
 *   vocabulary [{ en, bn, example }]
 *   pronunciation [{ en, say_bn, tip_bn }]                   — Bengali respelling + tip (TTS plays the English)
 *   mistakes [{ wrong, right, why_bn }]                      — common speaking mistakes of Bengali speakers
 *   speak [{ en, bn }]                                       — listen & repeat / speak & check targets
 *   roleplay { setting_bn, you_bn, start, nodes { id: { say { en, bn }, end?, options? [{ en, ok, next?, why_bn? }] } } }
 *       a node is the partner's line; the student picks a reply: a right reply (ok) moves to `next`, a wrong one
 *       shows `why_bn` and lets them try again. Nodes with `end: true` close the conversation.
 *   practice [{ id: '<module>-t01', prompt_bn, accept [en …] }] — text mode: write what you would say
 */

const fs = require('node:fs');
const path = require('node:path');

const SPOKEN_LEVELS = [
  { id: 'S1', title: { en: 'Speaking foundations', bn: 'কথা বলার ভিত' } },
  { id: 'S2', title: { en: 'Daily conversations', bn: 'রোজকার কথোপকথন' } },
  { id: 'S3', title: { en: 'Sentence fluency', bn: 'সাবলীল বাক্য' } },
  { id: 'S4', title: { en: 'Advanced communication', bn: 'উচ্চতর যোগাযোগ' } },
];

const m = (id, slug, en, bn) => Object.freeze({ id, slug, level: id.slice(0, 2), number: Number(id.slice(3)), title: Object.freeze({ en, bn }) });
const SPOKEN_MODULES = Object.freeze([
  m('S1-01', 'greetings', 'Greetings and goodbyes', 'শুভেচ্ছা ও বিদায়'),
  m('S1-02', 'introducing-yourself', 'Introducing yourself', 'নিজের পরিচয় দেওয়া'),
  m('S1-03', 'asking-questions', 'Asking basic questions', 'সহজ প্রশ্ন করা'),
  m('S1-04', 'answering-questions', 'Answering simple questions', 'সহজ প্রশ্নের উত্তর দেওয়া'),
  m('S1-05', 'everyday-expressions', 'Please, sorry, excuse me', 'রোজকার ভদ্রতার কথা'),
  m('S2-01', 'with-friends', 'Talking with friends', 'বন্ধুদের সঙ্গে কথা'),
  m('S2-02', 'with-teachers', 'Talking with teachers', 'শিক্ষকের সঙ্গে কথা'),
  m('S2-03', 'at-the-office', 'At the office', 'অফিসে'),
  m('S2-04', 'shopping', 'Shopping', 'কেনাকাটা'),
  m('S2-05', 'travelling', 'Travelling', 'যাতায়াত'),
  m('S2-06', 'directions', 'Asking for directions', 'রাস্তা জিজ্ঞেস করা'),
  m('S2-07', 'phone-calls', 'Phone calls', 'ফোনে কথা'),
  m('S3-01', 'thinking-in-english', 'Thinking in English', 'ইংরেজিতে ভাবা'),
  m('S3-02', 'follow-up-questions', 'Follow-up questions', 'কথা এগিয়ে নেওয়ার প্রশ্ন'),
  m('S3-03', 'describing-people-places', 'Describing people and places', 'মানুষ ও জায়গার বর্ণনা'),
  m('S3-04', 'past-experiences', 'Talking about the past', 'অতীতের অভিজ্ঞতা বলা'),
  m('S3-05', 'giving-opinions', 'Giving opinions', 'মতামত দেওয়া'),
  m('S4-01', 'group-discussion', 'Group discussion', 'দলগত আলোচনা'),
  m('S4-02', 'job-interview', 'Job interview', 'চাকরির ইন্টারভিউ'),
  m('S4-03', 'formal-conversations', 'Formal conversations', 'আনুষ্ঠানিক কথোপকথন'),
  m('S4-04', 'explaining-an-idea', 'Explaining an idea', 'একটা ভাবনা বুঝিয়ে বলা'),
  m('S4-05', 'agreeing-disagreeing', 'Agreeing and disagreeing', 'একমত ও দ্বিমত'),
  m('S4-06', 'unfamiliar-topic', 'Speaking on an unfamiliar topic', 'অচেনা বিষয়ে বলা'),
]);
const MODULE_BY_ID = new Map(SPOKEN_MODULES.map((x) => [x.id, x]));

const STATUSES = ['DRAFT', 'REVIEWED', 'PUBLISHED'];
const MIN = { dialogue: 8, expressions: 6, vocabulary: 6, pronunciation: 3, mistakes: 3, speak: 6, practice: 5, roleplayNodes: 4 };
const BENGALI = /[ঀ-৿]/;
const isText = (s) => typeof s === 'string' && s.trim().length > 0;
const DIR = path.join(__dirname, 'spoken');

function bn(s, where, errors) {
  if (!isText(s)) return errors.push(`${where}: missing`);
  if (!BENGALI.test(s)) errors.push(`${where}: must be written in Bengali`);
}
function en(s, where, errors) {
  if (!isText(s)) return errors.push(`${where}: missing`);
  if (BENGALI.test(s)) errors.push(`${where}: English text contains Bengali script`);
}
function list(arr, key, at, errors) {
  if (!Array.isArray(arr) || arr.length < MIN[key]) errors.push(`${at}: ${key} needs at least ${MIN[key]} entries`);
  return Array.isArray(arr) ? arr : [];
}
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

function checkRoleplay(rp, at, errors) {
  if (!rp || typeof rp !== 'object') return errors.push(`${at}: roleplay missing`);
  bn(rp.setting_bn, `${at} roleplay.setting_bn`, errors);
  bn(rp.you_bn, `${at} roleplay.you_bn`, errors);
  const nodes = rp.nodes && typeof rp.nodes === 'object' ? rp.nodes : {};
  const ids = Object.keys(nodes);
  if (ids.length < MIN.roleplayNodes) errors.push(`${at}: roleplay needs at least ${MIN.roleplayNodes} nodes`);
  if (!nodes[rp.start]) errors.push(`${at}: roleplay.start "${rp.start}" is not a node`);
  for (const id of ids) {
    const n = nodes[id];
    const w = `${at} roleplay.${id}`;
    en(n?.say?.en, `${w}.say.en`, errors);
    bn(n?.say?.bn, `${w}.say.bn`, errors);
    if (n?.end) {
      if (n.options?.length) errors.push(`${w}: an end node has no options`);
      continue;
    }
    const opts = Array.isArray(n?.options) ? n.options : [];
    if (opts.length < 2) errors.push(`${w}: needs at least 2 options`);
    if (!opts.some((o) => o?.ok)) errors.push(`${w}: needs a right option`);
    opts.forEach((o, i) => {
      en(o?.en, `${w}.options[${i}].en`, errors);
      if (o?.ok && !nodes[o.next]) errors.push(`${w}.options[${i}]: next "${o?.next}" is not a node`);
      if (!o?.ok) bn(o?.why_bn, `${w}.options[${i}].why_bn`, errors);
    });
  }
  // Every node reachable from start, and an end reachable.
  const seen = new Set();
  const stack = nodes[rp.start] ? [rp.start] : [];
  while (stack.length) {
    const id = stack.pop();
    if (seen.has(id)) continue;
    seen.add(id);
    for (const o of nodes[id]?.options || []) if (o?.ok && nodes[o.next]) stack.push(o.next);
  }
  for (const id of ids) if (!seen.has(id)) errors.push(`${at} roleplay.${id}: cannot be reached from start`);
  if (![...seen].some((id) => nodes[id]?.end)) errors.push(`${at}: roleplay never reaches an end node`);
}

function validateSpokenModule(mod, file = '') {
  const errors = [];
  if (!mod || typeof mod !== 'object') return [`${path.basename(file)}: does not export an object`];
  const toc = MODULE_BY_ID.get(mod.id);
  const at = mod.id || path.basename(file);
  if (!toc) return [`${at}: id is not in the spoken outline`];
  if (file && path.basename(file) !== `${toc.id}-${toc.slug}.js`) errors.push(`${at}: file must be named ${toc.id}-${toc.slug}.js`);
  if (mod.level !== toc.level) errors.push(`${at}: level must be ${toc.level}`);
  if (!STATUSES.includes(mod.status)) errors.push(`${at}: status must be ${STATUSES.join(' | ')}`);
  if (mod.status !== 'DRAFT' && !(isText(mod.review?.by) && isText(mod.review?.at))) errors.push(`${at}: ${mod.status} needs review.by and review.at`);
  en(mod.title?.en, `${at} title.en`, errors);
  bn(mod.title?.bn, `${at} title.bn`, errors);
  if (!(Number.isInteger(mod.minutes) && mod.minutes > 0 && mod.minutes <= 60)) errors.push(`${at}: minutes must be 1–60`);
  bn(mod.goal_bn, `${at} goal_bn`, errors);
  bn(mod.situation_bn, `${at} situation_bn`, errors);
  const speakers = mod.speakers || {};
  for (const s of ['A', 'B']) {
    en(speakers[s]?.name, `${at} speakers.${s}.name`, errors);
    bn(speakers[s]?.role_bn, `${at} speakers.${s}.role_bn`, errors);
  }
  list(mod.dialogue, 'dialogue', at, errors).forEach((l, i) => {
    if (!['A', 'B'].includes(l?.speaker)) errors.push(`${at} dialogue[${i}]: speaker must be A or B`);
    en(l?.en, `${at} dialogue[${i}].en`, errors);
    bn(l?.bn, `${at} dialogue[${i}].bn`, errors);
  });
  list(mod.expressions, 'expressions', at, errors).forEach((x, i) => {
    en(x?.en, `${at} expressions[${i}].en`, errors);
    bn(x?.bn, `${at} expressions[${i}].bn`, errors);
    bn(x?.use_bn, `${at} expressions[${i}].use_bn`, errors);
  });
  list(mod.vocabulary, 'vocabulary', at, errors).forEach((x, i) => {
    en(x?.en, `${at} vocabulary[${i}].en`, errors);
    bn(x?.bn, `${at} vocabulary[${i}].bn`, errors);
    en(x?.example, `${at} vocabulary[${i}].example`, errors);
  });
  list(mod.pronunciation, 'pronunciation', at, errors).forEach((x, i) => {
    en(x?.en, `${at} pronunciation[${i}].en`, errors);
    bn(x?.say_bn, `${at} pronunciation[${i}].say_bn`, errors);
    bn(x?.tip_bn, `${at} pronunciation[${i}].tip_bn`, errors);
  });
  list(mod.mistakes, 'mistakes', at, errors).forEach((x, i) => {
    en(x?.wrong, `${at} mistakes[${i}].wrong`, errors);
    en(x?.right, `${at} mistakes[${i}].right`, errors);
    bn(x?.why_bn, `${at} mistakes[${i}].why_bn`, errors);
    if (isText(x?.wrong) && norm(x.wrong) === norm(x.right)) errors.push(`${at} mistakes[${i}]: wrong and right are the same`);
  });
  list(mod.speak, 'speak', at, errors).forEach((x, i) => {
    en(x?.en, `${at} speak[${i}].en`, errors);
    bn(x?.bn, `${at} speak[${i}].bn`, errors);
  });
  checkRoleplay(mod.roleplay, at, errors);
  const ids = new Set();
  list(mod.practice, 'practice', at, errors).forEach((x, i) => {
    const want = `${mod.id}-t${String(i + 1).padStart(2, '0')}`;
    if (x?.id !== want) errors.push(`${at} practice[${i}]: id must be ${want}`);
    if (ids.has(x?.id)) errors.push(`${at} practice[${i}]: duplicate id`);
    ids.add(x?.id);
    bn(x?.prompt_bn, `${at} practice[${i}].prompt_bn`, errors);
    if (!Array.isArray(x?.accept) || !x.accept.length) errors.push(`${at} practice[${i}]: accept needs at least one answer`);
    (x?.accept || []).forEach((a, j) => en(a, `${at} practice[${i}].accept[${j}]`, errors));
  });
  return errors;
}

function loadSpokenFiles(dir = DIR) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /^S[1-4]-\d{2}-[a-z0-9-]+\.js$/.test(f))
    .sort()
    .map((f) => {
      const file = path.join(dir, f);
      return { file, mod: require(file) };
    });
}

function validateAllSpoken({ files = loadSpokenFiles() } = {}) {
  const errors = [];
  const seen = new Map();
  for (const { file, mod } of files) {
    errors.push(...validateSpokenModule(mod, file));
    if (mod?.id && seen.has(mod.id)) errors.push(`${mod.id}: two files`);
    if (mod?.id) seen.set(mod.id, file);
  }
  return errors;
}

module.exports = { SPOKEN_LEVELS, SPOKEN_MODULES, MIN, DIR, validateSpokenModule, validateAllSpoken, loadSpokenFiles };

if (require.main === module) {
  const files = loadSpokenFiles();
  const errors = validateAllSpoken({ files });
  errors.forEach((e) => console.error(`  ✗ ${e}`));
  console.log(`spoken outline: ${SPOKEN_MODULES.length} modules · files: ${files.length} · ${errors.length ? `${errors.length} error(s)` : 'all valid'}`);
  if (errors.length) process.exitCode = 1;
}
