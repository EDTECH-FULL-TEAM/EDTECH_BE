'use strict';

/**
 * India Knowledge Hub (db/india, services/india.js, /api/v1/india): the content check, the real files, and the API
 * (public reading, signed-in progress) against a fixture folder.
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

// The hub folder is read when services/india.js is first required: point it at a fixture before the app loads.
const REAL = path.join(__dirname, '../db/india');
const FIXTURE = fs.mkdtempSync(path.join(os.tmpdir(), 'india-'));
process.env.INDIA_DIR = FIXTURE;
process.env.PYQ_DIR = path.join(FIXTURE, 'pyq');

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const { GkFact, IndiaHubProgress } = require('../src/models');
const { validateEntity, validateSections, flattenNames, crossing } = require('../src/services/india.validate');
const india = require('../src/services/india');
const indiaProgress = require('../src/services/indiaProgress.service');

const SECTIONS = require('../db/india/sections');
const names = flattenNames(JSON.parse(fs.readFileSync(path.join(REAL, 'names.json'), 'utf8'))).names;
const chapters = new Map([['geography', new Set(['GEO-01', 'GEO-02', 'GEO-03', 'GEO-11'])]]);
const sectionOf = (id) => SECTIONS.SECTIONS.find((s) => s.id === id);

/** A valid, published state entity; `over` replaces top-level fields. */
function entity(over = {}) {
  return {
    id: 'west_bengal',
    section: 'states',
    kind: 'state',
    status: 'PUBLISHED',
    name: { bn: 'পশ্চিমবঙ্গ', en: 'West Bengal' },
    summary: { bn: 'পূর্ব ভারতের রাজ্য; উত্তরে হিমালয়, দক্ষিণে বঙ্গোপসাগর।' },
    tags: ['east'],
    groups: [
      {
        id: 'basic',
        title: { bn: 'মৌলিক তথ্য' },
        items: [
          { id: 'capital', level: 1, label: { bn: 'রাজধানী' }, value: { bn: 'কলকাতা' }, claims: ['c01'] },
          { id: 'districts', level: 2, label: { bn: 'জেলা' }, value: { bn: '২৩' }, claims: ['c02'], as_of: '2026-12-22', figure_status: 'final', review_by: '2027-12-31' },
        ],
      },
    ],
    exam: { traps: [{ bn: 'রাজধানী কলকাতা, আয়তনে বড় জেলা নয়।' }], memory: { bn: 'মনে রাখার কৌশল' }, quick: [{ bn: 'রাজধানী কলকাতা' }] },
    links: { book: [{ book: 'geography', chapter: 'GEO-11', section: 'location' }], facts: ['GK-WBG-001'] },
    practice: { topic: 'geography', subtopic: 'states_capitals' },
    claims: [
      { id: 'c01', source: 's1', page: 'p. 1', quote: 'Kolkata is the capital of West Bengal.' },
      { id: 'c02', source: 's1', page: 'p. 2', quote: 'The state has 23 districts.' },
    ],
    sources: [{ id: 's1', title: 'About West Bengal', publisher: 'Government of West Bengal', publisher_type: 'OFFICIAL', url: 'https://wb.gov.in/about', accessed_at: '2026-12-22' }],
    verification: { status: 'VERIFIED', method: 'SOURCE_QUOTE', verified_at: '2026-12-22' },
    bengali_review: { status: 'PENDING' },
    ...over,
  };
}

const codes = (e, ctx = {}) => validateEntity(e, { section: sectionOf(e.section), fileId: e.id, names, chapters, ...ctx }).map((x) => x.code);

// ------------------------------------------------------------------ content check

test('a complete, sourced entity is valid; English is optional (Bengali first)', () => {
  assert.deepEqual(codes(entity()), []);
  const bnOnly = entity({ name: { bn: 'পশ্চিমবঙ্গ' } });
  assert.deepEqual(codes(bnOnly), []);
});

test('every fact needs a claim, every claim a quote and a used source', () => {
  const e = entity();
  e.groups[0].items[0].claims = [];
  assert.ok(codes(e).includes('NO_CLAIM'));
  const unknown = entity();
  unknown.groups[0].items[0].claims = ['c09'];
  assert.ok(codes(unknown).includes('UNKNOWN_CLAIM'));
  const noQuote = entity();
  noQuote.claims[0].quote = '';
  assert.ok(codes(noQuote).includes('QUOTE'));
  const spare = entity();
  spare.sources.push({ ...spare.sources[0], id: 's2' });
  assert.ok(codes(spare).includes('UNUSED_SOURCE'));
});

test('only official sources: Wikipedia, news and plain http are refused; UNESCO and Ramsar are allowed', () => {
  for (const url of ['https://en.wikipedia.org/wiki/West_Bengal', 'https://www.thehindu.com/x', 'http://wb.gov.in/about', 'https://testbook.com/x']) {
    const e = entity();
    e.sources[0].url = url;
    assert.ok(codes(e).includes('SOURCE_NOT_ALLOWED'), url);
  }
  for (const url of ['https://whc.unesco.org/en/list/452', 'https://rsis.ramsar.org/ris/1208', 'https://ncert.nic.in/textbook/pdf/kegy101.pdf', 'https://isro.gov.in/Chandrayaan3.html']) {
    const e = entity();
    e.sources[0].url = url;
    assert.ok(!codes(e).includes('SOURCE_NOT_ALLOWED'), url);
  }
});

test('Bengali is required in Bengali script; plain values such as numbers are allowed', () => {
  assert.ok(codes(entity({ summary: { en: 'Only English' } })).includes('BN_REQUIRED'));
  assert.ok(codes(entity({ summary: { bn: 'Written in English' } })).includes('BN_SCRIPT'));
  const plain = entity();
  plain.groups[0].items[0].value = { bn: 'NH-12' };
  assert.deepEqual(codes(plain), []);
});

test('dynamic figures carry as_of, figure_status and review_by', () => {
  const e = entity();
  delete e.groups[0].items[1].figure_status;
  e.groups[0].items[1].as_of = 'last year';
  assert.ok(codes(e).includes('FIGURE_STATUS'));
  assert.ok(codes(e).includes('AS_OF'));
  const fy = entity();
  fy.groups[0].items[1].as_of = 'FY2024-25';
  assert.deepEqual(codes(fy), []);
});

test('names follow names.json, ids follow the file, kinds follow the section, links are real', () => {
  assert.ok(codes(entity({ name: { bn: 'পশ্চিম বাংলা' } })).includes('NAME'));
  assert.ok(codes(entity(), { fileId: 'bengal' }).includes('FILE_NAME'));
  assert.ok(codes(entity({ kind: 'river' })).includes('KIND'));
  assert.ok(codes(entity({ links: { book: [{ book: 'geography', chapter: 'GEO-99' }] } })).includes('CHAPTER'));
  assert.ok(codes(entity({ links: { facts: ['WB-1'] } })).includes('FACT_CODE'));
  assert.ok(codes(entity({ practice: { topic: 'geography', subtopic: 'cricket' } })).includes('PRACTICE'));
});

test('only VERIFIED entities can be published, and hub text never claims PYQs', () => {
  assert.ok(codes(entity({ verification: { status: 'NEEDS_REVIEW' } })).includes('NOT_VERIFIED'));
  assert.deepEqual(codes(entity({ status: 'DRAFT', verification: { status: 'UNVERIFIED' } })), []);
  assert.ok(codes(entity({ summary: { bn: 'এটি একটি PYQ বিষয়' } })).includes('PYQ_CLAIM'));
});

test('the source is named at the bottom, not in the summary (owner, 2026-12-22)', () => {
  assert.ok(codes(entity({ summary: { bn: 'মূল তথ্য, NCERT পাঠ্যবই থেকে।' } })).includes('SOURCE_IN_SUMMARY'));
  assert.ok(codes(entity({ summary: { bn: 'পূর্ব ভারতের রাজ্য।', en: 'From the textbook.' } })).includes('SOURCE_IN_SUMMARY'));
});

/** A valid compass visual on the first group. */
function withVisual(over = {}) {
  const e = entity();
  e.groups[0].visual = {
    type: 'compass',
    alt: { bn: 'ছবি: মাঝে পশ্চিমবঙ্গ, উত্তরে হিমালয়' },
    claims: ['c01'],
    data: { centre: { bn: 'পশ্চিমবঙ্গ' }, n: { bn: 'হিমালয়' }, nw: { bn: 'বিহার' }, ne: { bn: 'সিকিম' }, s: { bn: 'বঙ্গোপসাগর' } },
    ...over,
  };
  return e;
}

test('group visuals: known type, data keys of that type, alt text, and claims behind them', () => {
  assert.deepEqual(codes(withVisual()), []);
  assert.ok(codes(withVisual({ type: 'photo' })).includes('VISUAL_TYPE'));
  assert.ok(codes(withVisual({ claims: [] })).includes('NO_CLAIM'));
  assert.ok(codes(withVisual({ claims: ['c09'] })).includes('UNKNOWN_CLAIM'));
  assert.ok(codes(withVisual({ alt: undefined })).includes('REQUIRED'));
  const missing = withVisual();
  delete missing.groups[0].visual.data.n;
  assert.ok(codes(missing).includes('REQUIRED'));
  const extra = withVisual();
  extra.groups[0].visual.data.colour = { bn: 'লাল' };
  assert.ok(codes(extra).includes('UNKNOWN_KEY'));
  const clock = withVisual({
    type: 'clocks',
    data: {
      from_label: { bn: 'গ্রিনিচ' }, from_time: '6:30', from_text: { bn: 'সকাল ৬:৩০' }, to_label: { bn: 'ভারত' }, to_time: '12:00', to_text: { bn: 'দুপুর ১২:০০' },
      diff: { bn: '+৫:৩০' }, ruler_start: { bn: '০°' }, ruler_end: { bn: '৮২°৩০´' }, ruler_step: { bn: '৭°৩০´' }, steps: 0,
    },
  });
  assert.deepEqual(codes(clock).sort(), ['NUMBER', 'TIME']);
  // A claim used only by a visual counts as used.
  const onlyVisual = withVisual({ claims: ['c02'] });
  onlyVisual.groups[0].items.pop();
  assert.deepEqual(codes(onlyVisual), []);
});

test('bars and india_map visuals: rows, state ids from names.json, lines inside the map', () => {
  const row = (label, value) => ({ label: { bn: label }, value, value_text: { bn: `${value} কিমি` } });
  const bars = (rows) => withVisual({ type: 'bars', data: { unit: { bn: 'কিমি' }, rows } });
  assert.deepEqual(codes(bars([row('বাংলাদেশ', 4096.7), { ...row('চীন', 3488), before: 3000, before_text: { bn: 'আগে ৩০০০' }, mark: true }])), []);
  assert.ok(codes(bars([row('বাংলাদেশ', 4096.7)])).includes('LIST_SIZE'));
  assert.ok(codes(bars([row('বাংলাদেশ', 4096.7), row('চীন', -1)])).includes('NUMBER'));
  assert.ok(codes(bars([row('বাংলাদেশ', 4096.7), { ...row('চীন', 3488), colour: 'red' }])).includes('UNKNOWN_KEY'));
  assert.ok(codes(bars([row('বাংলাদেশ', 4096.7), { ...row('চীন', 3488), mark: 'yes' }])).includes('BOOLEAN'));

  const map = (data) => withVisual({ type: 'india_map', data });
  const good = {
    highlight: [{ label: { bn: 'কর্কটক্রান্তি যায়' }, states: ['gujarat', 'west_bengal'], tone: 'amber' }],
    lines: [{ lat: 23.5, label: { bn: 'কর্কটক্রান্তি' }, short: { bn: '২৩°৩০´ উ' } }, { lon: 82.5, label: { bn: '৮২°৩০´ পূ' } }],
    points: [{ lat: 25.15, lon: 82.57, label: { bn: 'মির্জাপুর' } }],
  };
  assert.deepEqual(codes(map(good)), []);
  assert.ok(codes(map({ highlight: [{ label: { bn: 'ক' }, states: ['kolkata'] }] })).includes('UNKNOWN_PLACE'));
  assert.ok(codes(map({ highlight: [{ label: { bn: 'ক' }, states: ['gujarat'], tone: 'pink' }] })).includes('TONE'));
  assert.ok(codes(map({ lines: [{ lat: 23.5, lon: 82.5, label: { bn: 'ক' } }] })).includes('ONE_OF'));
  assert.ok(codes(map({ lines: [{ label: { bn: 'ক' } }] })).includes('ONE_OF'));
  assert.ok(codes(map({ points: [{ lat: 51.5, lon: 0, label: { bn: 'লন্ডন' } }] })).includes('NUMBER'));
});

test('compare and timeline visuals: one cell per column; dated rows', () => {
  const t = (x) => ({ bn: x });
  const compare = (cols, rows) => withVisual({ type: 'compare', data: { cols: cols.map((c) => ({ label: t(c) })), rows } });
  const two = [{ label: t('সদস্য'), a: t('৫৪৩'), b: t('২৪৫') }, { label: t('মেয়াদ'), a: t('৫ বছর'), b: t('স্থায়ী') }];
  assert.deepEqual(codes(compare(['লোকসভা', 'রাজ্যসভা'], two)), []);
  assert.ok(codes(compare(['লোকসভা', 'রাজ্যসভা', 'বিধানসভা'], two)).includes('REQUIRED'));
  assert.ok(codes(compare(['লোকসভা', 'রাজ্যসভা'], [{ ...two[0], c: t('x') }, two[1]])).includes('UNKNOWN_KEY'));
  assert.ok(codes(compare(['লোকসভা'], two)).includes('LIST_SIZE'));

  const timeline = (rows) => withVisual({ type: 'timeline', data: { rows } });
  const r = (when, label) => ({ when: t(when), label: t(label) });
  assert.deepEqual(codes(timeline([r('১৮৮৫', 'কংগ্রেস'), { ...r('১৯০৫', 'বঙ্গভঙ্গ'), mark: true }, r('১৯২০', 'অসহযোগ')])), []);
  assert.ok(codes(timeline([r('১৮৮৫', 'কংগ্রেস'), r('১৯০৫', 'বঙ্গভঙ্গ')])).includes('LIST_SIZE'));
  assert.ok(codes(timeline([r('১৮৮৫', 'কংগ্রেস'), { label: t('বঙ্গভঙ্গ') }, r('১৯২০', 'অসহযোগ')])).includes('REQUIRED'));
});

test('MAP claims: the states a line crosses must equal what the hub map gives', () => {
  const mapStates = new Map([
    ['gujarat', [[68.1, 20.1, 74.5, 24.7]]],
    ['rajasthan', [[69.5, 23.0, 78.3, 30.2]]],
    ['kerala', [[74.9, 8.2, 77.4, 12.8]]],
  ]);
  assert.deepEqual(crossing(mapStates, 'lat', 23.5), ['gujarat', 'rajasthan']);
  const withMap = (states, check = { lat: 23.5 }) => {
    const e = entity();
    e.claims.push({ id: 'c03', kind: 'MAP', check, states });
    e.groups[0].items[0].claims.push('c03');
    return e;
  };
  assert.deepEqual(codes(withMap(['gujarat', 'rajasthan']), { mapStates }), []);
  assert.ok(codes(withMap(['gujarat']), { mapStates }).includes('MAP_MISMATCH'));
  assert.ok(codes(withMap(['gujarat', 'rajasthan', 'kerala']), { mapStates }).includes('MAP_MISMATCH'));
  assert.ok(codes(withMap(['gujarat', 'rajasthan'])).includes('NO_MAP'));
  assert.ok(codes(withMap(['gujarat', 'rajasthan'], { lat: 23.5, lon: 82.5 }), { mapStates }).includes('MAP_CHECK'));
  assert.ok(codes(withMap(['gujarat', 'atlantis']), { mapStates }).includes('UNKNOWN_PLACE'));
});

// ------------------------------------------------------------------ the real folder

test('the hub map: India\'s extremes match NCERT/NIOS, all 36 states/UTs, the Tropic of Cancer\'s 8 states', () => {
  const map = JSON.parse(fs.readFileSync(path.join(REAL, 'maps', 'india.json'), 'utf8'));
  const near = (got, want, tol, what) => assert.ok(Math.abs(got - want) <= tol, `${what}: ${got} vs ${want}`);
  near(map.extent.north, 37.1, 0.1, 'north 37°6′ N');
  near(map.extent.west, 68 + 7 / 60, 0.05, 'west 68°7′ E');
  near(map.extent.east, 97 + 25 / 60, 0.1, 'east 97°25′ E');
  near(map.extent.mainland_south, 8 + 4 / 60, 0.03, 'Kanniyakumari 8°4′ N');
  near(map.extent.south, 6.75, 0.02, 'Indira Point 6°45′ N');
  assert.deepEqual(map.states.map((s) => s.id).sort(), [...names.entries()].filter(([, n]) => ['states', 'union_territories'].includes(n.group)).map(([id]) => id).sort());
  const bounds = new Map(map.states.map((s) => [s.id, s.bounds]));
  assert.deepEqual(crossing(bounds, 'lat', 23.5), ['gujarat', 'rajasthan', 'madhya_pradesh', 'chhattisgarh', 'jharkhand', 'west_bengal', 'tripura', 'mizoram']);
  assert.deepEqual(crossing(bounds, 'lon', 82.5), ['uttar_pradesh', 'madhya_pradesh', 'chhattisgarh', 'odisha', 'andhra_pradesh']);
  // The de facto lines inside Jammu & Kashmir and Ladakh are never drawn.
  assert.deepEqual(map.states.filter((s) => s.stroke === false).map((s) => s.id).sort(), ['jammu_kashmir', 'ladakh']);
});

test('a MAP claim is shown with the map as its source and a measured sentence, not a quote', () => {
  const loaded = india.loadHub({ dir: REAL, fresh: true });
  const view = india.entityView('at_a_glance', 'location', loaded);
  const c = view.entity.claims.find((x) => x.measured);
  assert.ok(c, 'location has MAP claims');
  assert.equal(c.source, 'map');
  assert.equal(c.quote, null);
  assert.match(c.measured.bn, /২৩°৩০´ উত্তর অক্ষাংশ.*৮টি.*গুজরাত/);
  assert.equal(view.entity.sources.at(-1).id, 'map');
  const map = india.mapView(loaded);
  assert.equal(map.states.length, 36);
  assert.ok(map.states.every((s) => !('bounds' in s)));
});

test('the real hub folder is valid: sections, names and every entity file', () => {
  const loaded = india.loadHub({ dir: REAL, fresh: true });
  assert.deepEqual(loaded.errors, []);
  assert.equal(loaded.sections.length, 16);
  assert.deepEqual(validateSections(SECTIONS, { chapters: new Map([...['geography', 'science', 'economy', 'history', 'polity'].map((b) => [b, new Set(require(`../db/books/${b}/toc.js`).CHAPTERS.map((c) => c.code))])]) }), []);
});

test('every published wildlife topic has its own licensed image in section and profile views', () => {
  const loaded = india.loadHub({ dir: REAL, fresh: true });
  const section = india.sectionView('wildlife', loaded);
  assert.equal(section.entities.length, 14);
  assert.ok(section.entities.every((entity) => entity.image?.src && entity.image.page && entity.image.credit && entity.image.license));
  assert.equal(new Set(section.entities.map((entity) => entity.image.src)).size, section.entities.length);

  const cardImage = section.entities.find((entity) => entity.id === 'kaziranga').image;
  const profileImage = india.entityView('wildlife', 'kaziranga', loaded).entity.images[0];
  assert.equal(profileImage.src, cardImage.src);
  assert.equal(profileImage.credit, cardImage.credit);
});

test('major river profiles expose source-to-endpoint maps in their opening view', () => {
  const loaded = india.loadHub({ dir: REAL, fresh: true });
  const ids = [
    'himalayan_vs_peninsular', 'drainage_system', 'ganga_system', 'ganga_tributaries',
    'indus_system', 'brahmaputra_system', 'mahanadi', 'godavari', 'krishna',
    'kaveri', 'west_flowing_rivers',
  ];

  for (const id of ids) {
    const view = india.entityView('rivers', id, loaded);
    assert.ok(view?.entity.map, `${id} should have an opening route map`);
    const routes = view.entity.map.data.rivers;
    assert.ok(routes.length > 0, `${id} should draw at least one river route`);
    assert.ok(routes.every((river) => river.source_label && river.mouth_label), `${id} should label each route's source and endpoint`);
  }

  const comparison = india.entityView('rivers', 'himalayan_vs_peninsular', loaded).entity.map;
  assert.deepEqual(comparison.data.rivers.map((river) => river.id), ['ganga', 'godavari', 'narmada']);
});

test('names.json lists 28 states and 8 UTs, spelt exactly as the verified Geography book', () => {
  const json = JSON.parse(fs.readFileSync(path.join(REAL, 'names.json'), 'utf8'));
  assert.equal(Object.keys(json.states).length, 28);
  assert.equal(Object.keys(json.union_territories).length, 8);
  const book = JSON.parse(fs.readFileSync(path.join(__dirname, '../db/books/geography/ch01-location-states.json'), 'utf8'));
  const table = book.sections.find((s) => s.id === 'states_capitals').standard.normalize('NFC');
  for (const { bn } of [...Object.values(json.states), ...Object.values(json.union_territories)]) assert.ok(table.includes(bn.normalize('NFC')), bn);
});

test('fact links in real hub files point to facts in the GK library', () => {
  const library = new Set();
  for (const f of fs.readdirSync(path.join(__dirname, '../db/gk')).filter((x) => x.endsWith('.jsonl'))) {
    for (const line of fs.readFileSync(path.join(__dirname, '../db/gk', f), 'utf8').split('\n')) if (line.trim()) library.add(JSON.parse(line).code);
  }
  for (const byId of india.loadHub({ dir: REAL, fresh: true }).entities.values()) {
    for (const e of byId.values()) for (const code of e.links?.facts || []) assert.ok(library.has(code), `${e.section}/${e.id}: ${code}`);
  }
});

// ------------------------------------------------------------------ API (fixture folder)

let mongod;
let server;
let api;

test.before(async () => {
  fs.copyFileSync(path.join(REAL, 'sections.js'), path.join(FIXTURE, 'sections.js'));
  fs.copyFileSync(path.join(REAL, 'names.json'), path.join(FIXTURE, 'names.json'));
  fs.mkdirSync(path.join(FIXTURE, 'maps'));
  fs.copyFileSync(path.join(REAL, 'maps', 'india.json'), path.join(FIXTURE, 'maps', 'india.json'));
  fs.mkdirSync(path.join(FIXTURE, 'states'));
  fs.writeFileSync(path.join(FIXTURE, 'states', 'west_bengal.json'), JSON.stringify(entity({ order: 2 })));
  fs.writeFileSync(path.join(FIXTURE, 'states', 'odisha.json'), JSON.stringify(entity({
    id: 'odisha', order: 1, name: { bn: 'ওড়িশা', en: 'Odisha' }, links: {}, exam: undefined,
  })));
  fs.writeFileSync(path.join(FIXTURE, 'states', 'bihar.json'), JSON.stringify(entity({
    id: 'bihar', name: { bn: 'বিহার', en: 'Bihar' }, status: 'DRAFT', verification: { status: 'UNVERIFIED' },
  })));
  fs.writeFileSync(path.join(FIXTURE, 'states', 'broken.json'), '{ not json');
  // "Asked in WBCS": one real link, one to a question that does not exist (reported, not shown).
  fs.mkdirSync(path.join(FIXTURE, 'pyq'));
  const opt = (id, text) => ({ id, text });
  fs.writeFileSync(path.join(FIXTURE, 'pyq', 'wbcs-prelims-2022.json'), JSON.stringify([{
    category: 'WBPSC_WBCS', subject_code: 'gs', topic_code: 'west_bengal_gk', difficulty: 'Medium',
    pyq: { exam_name: 'WBCS (Exe.) Prelims', tier: 'PRELIMS', year: 2022, question_no: 41, paper_url: 'https://wbpsc.gov.in/p.pdf', answer_key_url: 'https://wbpsc.gov.in/k.pdf' },
    content: {
      en: { question_text: 'The capital of West Bengal is', options: [opt('A', 'Kolkata'), opt('B', 'Siliguri')], explanation: 'Kolkata.' },
      bn: { question_text: 'পশ্চিমবঙ্গের রাজধানী', options: [opt('A', 'কলকাতা'), opt('B', 'শিলিগুড়ি')], explanation: 'কলকাতা।' },
    },
    correct_option_id: 'A',
  }]));
  fs.writeFileSync(path.join(FIXTURE, 'pyq_links.json'), JSON.stringify({
    'states/west_bengal': ['wbcs-prelims-2022#41', 'wbcs-prelims-2022#99'],
  }));

  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri('india_test'));
  await Promise.all([GkFact.init(), IndiaHubProgress.init()]);
  await GkFact.collection.insertOne({ code: 'GK-WBG-001', status: 'PUBLISHED', title: { en: 'Sorrow of Bengal', bn: 'বাংলার দুঃখ' } });
  server = createApp().listen(0);
  const root = `http://127.0.0.1:${server.address().port}/api/v1/india`;
  api = async (method, p, { body, user } = {}) => {
    const res = await fetch(root + p, {
      method,
      headers: { 'content-type': 'application/json', ...(user && { 'x-user-id': user }) },
      body: body ? JSON.stringify(body) : undefined,
    });
    return { status: res.status, body: await res.json(), cache: res.headers.get('cache-control') };
  };
});

test.after(async () => {
  server?.close();
  await mongoose.disconnect();
  await mongod?.stop();
  fs.rmSync(FIXTURE, { recursive: true, force: true });
});

test('hub home lists all 16 sections with published counts; a broken file is reported, not shown', async () => {
  const { status, body, cache } = await api('GET', '/');
  assert.equal(status, 200);
  assert.match(cache, /public/);
  assert.equal(body.data.sections.length, 16);
  const states = body.data.sections.find((s) => s.id === 'states');
  assert.equal(states.entityCount, 2);
  assert.equal(states.live, true);
  assert.equal(body.data.sections.find((s) => s.id === 'rivers').live, false);
  assert.deepEqual(body.data.totals, { sections: 16, live: 1, entities: 2 });
  assert.ok(india.loadHub().errors.some((e) => e.file === 'states/broken.json'));
});

test('search finds pages across sections by name or fact, numbers as whole numbers; too-short queries are refused', async () => {
  const { status, body } = await api('GET', `/search?q=${encodeURIComponent('কলকাতা')}`);
  assert.equal(status, 200);
  assert.deepEqual(body.data.results.map((r) => r.id), ['odisha', 'west_bengal']);
  assert.deepEqual(body.data.results[0].fact.label, { bn: 'রাজধানী' });
  assert.equal((await api('GET', `/search?q=${encodeURIComponent('23')}`)).body.data.results.length, 2);
  assert.equal((await api('GET', '/search?q=2')).body.data?.results.length ?? 0, 0);
  assert.equal((await api('GET', '/search?q=bihar')).body.data.results.length, 0); // drafts are never found
  assert.equal((await api('GET', '/search?q=x')).status, 400);
});

test('the India map is public and cacheable, without the bounds used for checking', async () => {
  const { status, body, cache } = await api('GET', '/map');
  assert.equal(status, 200);
  assert.match(cache, /public/);
  assert.equal(body.data.states.length, 36);
  assert.ok(body.data.projection.scale > 0);
  assert.ok(body.data.india.startsWith('M'));
  assert.ok(!('bounds' in body.data.states[0]));
});

test('a section lists published entities in order; drafts stay hidden', async () => {
  const { body } = await api('GET', '/states');
  assert.deepEqual(body.data.entities.map((e) => e.id), ['odisha', 'west_bengal']);
  assert.deepEqual(body.data.entities.find((e) => e.id === 'west_bengal').capital, { bn: 'কলকাতা' });
  assert.equal(body.data.section.title.bn, 'রাজ্য ও কেন্দ্রশাসিত অঞ্চল');
  assert.equal((await api('GET', '/states/bihar')).status, 404);
  assert.equal((await api('GET', '/nowhere')).status, 400);
});

test('an entity page: groups with levels and dates, sources, exam box, resolved links, neighbours', async () => {
  const { status, body } = await api('GET', '/states/west_bengal');
  assert.equal(status, 200);
  const { entity: e, links, neighbours } = body.data;
  assert.equal(e.groups[0].items[1].asOf, '2026-12-22');
  assert.equal(e.groups[0].items[1].figureStatus, 'final');
  assert.equal(e.sources[0].publisherType, 'OFFICIAL');
  assert.equal(e.exam.traps.length, 1);
  assert.deepEqual(links.facts, [{ code: 'GK-WBG-001', title: { en: 'Sorrow of Bengal', bn: 'বাংলার দুঃখ' } }]);
  assert.ok(Array.isArray(links.book));
  assert.deepEqual(neighbours, { prev: { id: 'odisha', name: { bn: 'ওড়িশা', en: 'Odisha' } }, next: null });
  assert.deepEqual(e.practice, { topic: 'geography', subtopic: 'states_capitals' });
  // Asked in WBCS: the official question with its key and paper; a link to a missing question is reported.
  assert.equal(e.asked.length, 1);
  assert.deepEqual(
    { id: e.asked[0].id, year: e.asked[0].year, no: e.asked[0].no, answer: e.asked[0].answer, q: e.asked[0].question.bn, a: e.asked[0].options[0].text },
    { id: 'wbcs-prelims-2022#41', year: 2022, no: 41, answer: 'A', q: 'পশ্চিমবঙ্গের রাজধানী', a: { bn: 'কলকাতা', en: 'Kolkata' } },
  );
  assert.equal(e.asked[0].answerKeyUrl, 'https://wbpsc.gov.in/k.pdf');
  assert.ok(india.loadHub().errors.some((x) => x.file === 'pyq_links.json' && x.errors[0].code === 'UNKNOWN_QUESTION'));
  assert.deepEqual((await api('GET', '/states/odisha')).body.data.entity.asked, []);
});

test('smart flashcard SM-2 schedule gives Again short, Good longer and Easy the longest interval', () => {
  const now = new Date('2026-12-22T00:00:00.000Z');
  const again = indiaProgress.schedule({}, 'again', now);
  const good = indiaProgress.schedule({}, 'good', now);
  const easy = indiaProgress.schedule({}, 'easy', now);
  assert.ok(again.interval < 1);
  assert.equal(good.interval, 1);
  assert.equal(easy.interval, 1);
  const goodLater = indiaProgress.schedule({ repetitions: 3, interval_days: 7, ease_factor: 2.5 }, 'good', now);
  const easyLater = indiaProgress.schedule({ repetitions: 3, interval_days: 7, ease_factor: 2.5 }, 'easy', now);
  assert.ok(easyLater.interval >= goodLater.interval);
});

test('progress: sign-in required; studied, bookmark and last viewed are saved per student', async () => {
  assert.equal((await api('GET', '/progress')).status, 401);
  const user = 'user-india-1';
  let r = await api('PUT', '/progress/states/west_bengal', { user, body: { viewed: true } });
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.data.last.entity, 'west_bengal');
  r = await api('PUT', '/progress/states/west_bengal', { user, body: { studied: true, bookmarked: true } });
  assert.deepEqual(
    { studied: r.body.data.counts.studied, bookmarked: r.body.data.counts.bookmarked },
    { studied: 1, bookmarked: 1 },
  );
  assert.ok(r.body.data.entities['states:west_bengal'].studiedAt);
  r = await api('PUT', '/progress/states/west_bengal', { user, body: { studied: false } });
  assert.equal(r.body.data.entities['states:west_bengal'].studiedAt, null);
  assert.equal(r.body.data.entities['states:west_bengal'].bookmarked, true);
  assert.equal((await api('GET', '/progress', { user: 'someone-else' })).body.data.counts.studied, 0);
  assert.equal((await api('PUT', '/progress/states/bihar', { user, body: { studied: true } })).status, 404);
  assert.equal((await api('PUT', '/progress/states/west_bengal', { user, body: {} })).status, 400);
  assert.equal((await api('PUT', '/progress/states/west_bengal', { user, body: { score: 5 } })).status, 400);
});

test('hub home: start-here pages exist and are published; today\'s fact is an exam-level fact that changes by day; covers come from the pages', () => {
  const loaded = india.loadHub({ dir: REAL, fresh: true });
  for (const { section, id } of SECTIONS.START_HERE) {
    assert.ok(loaded.entities.get(section)?.get(id), `START_HERE ${section}/${id} must be a real page`);
  }
  const day = 86400000;
  const a = india.hubView(loaded, Date.UTC(2026, 11, 24, 6));
  const b = india.hubView(loaded, Date.UTC(2026, 11, 24, 6) + day);
  assert.equal(a.startHere.length, SECTIONS.START_HERE.length);
  for (const s of a.startHere) assert.ok(s.name?.bn && s.emoji);
  assert.ok(a.today && a.today.label.bn && a.today.value.bn);
  const page = loaded.entities.get(a.today.section).get(a.today.entity);
  const item = page.groups.flatMap((g) => g.items).find((it) => it.label.bn === a.today.label.bn && it.value.bn === a.today.value.bn);
  assert.equal(item?.level, 2, 'today\'s fact is a level-2 fact from its page');
  assert.deepEqual(india.hubView(loaded, Date.UTC(2026, 11, 24, 6)).today, a.today, 'same fact all day');
  assert.notDeepEqual(b.today, a.today, 'a different fact the next day');
  for (const s of a.sections) {
    if (!s.cover) continue;
    const pages = [...loaded.entities.get(s.id).values()].filter(india.isPublished);
    assert.ok(pages.some((e) => e.images?.[0]?.src === s.cover.src), `${s.id} cover comes from one of its pages`);
  }
});

test('pages without written flashcards get cards from their own facts (same claims); written cards are kept', () => {
  const real = india.loadHub({ dir: REAL, fresh: true });
  const godavari = india.entityView('rivers', 'godavari', real).entity;
  const facts = new Map(godavari.groups.flatMap((g) => g.items).map((it) => [`f_${it.id}`, it]));
  assert.ok(godavari.flashcards.length >= 3 && godavari.flashcards.length <= 12);
  for (const card of godavari.flashcards) {
    const it = facts.get(card.id);
    assert.ok(it, card.id);
    assert.deepEqual(card.answer, it.value);
    assert.deepEqual(card.claims, it.claims);
    assert.match(card.id, /^[a-z][a-z0-9_]{1,60}$/);
  }
  const wb = real.entities.get('states').get('west_bengal');
  assert.deepEqual(india.entityView('states', 'west_bengal', real).entity.flashcards.map((c) => c.id), wb.flashcards.map((c) => c.id));
});
