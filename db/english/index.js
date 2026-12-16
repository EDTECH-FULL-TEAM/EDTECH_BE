'use strict';

/**
 * English Book content files: course.js (table of contents), concepts.js (concept map) and one chapter file per
 * written chapter in chapters/<id>-<slug>.js. Format and rules: ./README.md and ./validate.js.
 *
 *   node db/english/validate.js        # check everything
 */

const fs = require('node:fs');
const path = require('node:path');

const CHAPTERS_DIR = path.join(__dirname, 'chapters');
const CHAPTER_FILE = /^L[0-6]-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*\.js$/;

/** Chapter files in a folder (default db/english/chapters), sorted by name. Other files are ignored. */
function loadChapterFiles(dir = CHAPTERS_DIR) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => CHAPTER_FILE.test(f))
    .sort()
    .map((f) => {
      const file = path.join(dir, f);
      return { file, chapter: require(file) };
    });
}

module.exports = { CHAPTERS_DIR, CHAPTER_FILE, loadChapterFiles };
