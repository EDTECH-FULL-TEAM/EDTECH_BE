'use strict';

// Same content on every system: a server must show a pulled or edited content file without a restart.
process.env.CONTENT_CHECK_MS = '0';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const contentFiles = require('../src/services/contentFiles');

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'content-'));

test('signature changes when a file is added, edited or removed, and ignores files not kept', () => {
  const dir = tmp();
  fs.mkdirSync(path.join(dir, 'a'));
  fs.writeFileSync(path.join(dir, 'a', 'one.json'), '{}');
  const keep = (rel) => rel.endsWith('.json');
  const first = contentFiles.signature(dir, keep);
  fs.writeFileSync(path.join(dir, 'a', 'notes.txt'), 'x');
  assert.equal(contentFiles.signature(dir, keep), first);
  fs.writeFileSync(path.join(dir, 'a', 'two.json'), '{}');
  const second = contentFiles.signature(dir, keep);
  assert.notEqual(second, first);
  fs.writeFileSync(path.join(dir, 'a', 'two.json'), '{"x":1}');
  assert.notEqual(contentFiles.signature(dir, keep), second);
  fs.rmSync(path.join(dir, 'a', 'two.json'));
  assert.equal(contentFiles.signature(dir, keep), first);
});

test('changedSince: the first look only remembers, later looks report a change once', () => {
  const dir = tmp();
  fs.writeFileSync(path.join(dir, 'x.json'), '{}');
  assert.equal(contentFiles.changedSince('k', dir), false);
  assert.equal(contentFiles.changedSince('k', dir), false);
  fs.writeFileSync(path.join(dir, 'y.json'), '{}');
  assert.equal(contentFiles.changedSince('k', dir), true);
  assert.equal(contentFiles.changedSince('k', dir), false);
});

test('the India hub shows a newly added page without a restart', () => {
  const india = require('../src/services/india');
  const dir = tmp();
  fs.writeFileSync(path.join(dir, 'sections.js'), "module.exports = { GROUPS: [], SECTIONS: [] };\n");
  const before = india.loadHub({ dir });
  assert.equal(india.loadHub({ dir }), before, 'unchanged folder: cached');
  fs.writeFileSync(path.join(dir, 'names.json'), '{}');
  assert.notEqual(india.loadHub({ dir }), before, 'changed folder: read again');
});
