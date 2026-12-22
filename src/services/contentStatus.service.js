'use strict';

/**
 * What this server shows students from the content-as-code folders, and why anything is hidden. Two systems that
 * run the same code and data give the same `fingerprint`; when they differ, `hidden` and `errors` say why
 * (an admin's Unpublish in this database, a file that fails its check, a file not yet pulled here).
 * Served at GET /api/v1/content-status and printed by scripts/contentReport.js.
 */

const crypto = require('node:crypto');
const books = require('./books');
const india = require('./india');

function booksStatus() {
  const out = [];
  for (const name of Object.keys(books.BOOKS)) {
    const loaded = books.loadBook(name);
    if (!loaded) continue;
    const chapters = [...loaded.chapters.values()];
    const shown = chapters.filter(books.isPublished);
    const hidden = chapters.filter((ch) => !books.isPublished(ch)).map((ch) => ({
      code: ch.code,
      reason: ch.verification?.status !== 'VERIFIED' ? 'not verified' : books.effectiveStatus(ch) !== ch.status ? `admin set ${books.effectiveStatus(ch)} in this database` : `file says ${ch.status}`,
    }));
    const failing = [...new Set(loaded.errors.map((e) => e.file))];
    out.push({
      book: name,
      inToc: loaded.toc.CHAPTERS.length,
      files: chapters.length + failing.length,
      shown: shown.length,
      shownCodes: shown.map((c) => c.code).sort(),
      hidden,
      failingFiles: failing,
      fingerprint: loaded.fingerprint.slice(0, 12),
    });
  }
  return out;
}

function hubStatus() {
  const loaded = india.loadHub();
  const sections = loaded.sections.map((s) => {
    const all = [...(loaded.entities.get(s.id)?.values() || [])];
    const shown = all.filter(india.isPublished);
    return {
      section: s.id,
      valid: all.length,
      shown: shown.length,
      shownIds: shown.map((e) => e.id).sort(),
      hidden: all.filter((e) => !india.isPublished(e)).map((e) => ({ id: e.id, reason: `${e.status} / ${e.verification?.status}` })),
    };
  });
  return { sections, failingFiles: loaded.errors.map((e) => e.file) };
}

/** The whole picture plus one short fingerprint of exactly what students can open. */
function contentStatus() {
  const bookList = booksStatus();
  const hub = hubStatus();
  const visible = [
    ...bookList.map((b) => `${b.book}:${b.fingerprint}:${b.shownCodes.join(',')}`),
    ...hub.sections.map((s) => `india:${s.section}:${s.shownIds.join(',')}`),
  ].join('|');
  return {
    fingerprint: crypto.createHash('sha1').update(visible).digest('hex').slice(0, 10),
    books: bookList,
    india: hub,
    totals: {
      bookChapters: bookList.reduce((a, b) => a + b.shown, 0),
      indiaEntities: hub.sections.reduce((a, s) => a + s.shown, 0),
    },
  };
}

module.exports = { contentStatus };
