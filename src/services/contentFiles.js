'use strict';

/**
 * Content-as-code folders (db/books, db/india) change on disk when someone pulls, edits or adds a file. The loaders
 * cache what they read, so without this a running server kept showing the old set until it was restarted: one
 * system showed every chapter, another (not restarted since its last pull) only some. `signature()` is a cheap
 * listing of names, sizes and modification times; a loader reloads when it changes. Checked at most once per
 * `CHECK_MS` per folder, so busy routes do not stat the disk on every request.
 */

const fs = require('node:fs');
const path = require('node:path');

const CHECK_MS = Number(process.env.CONTENT_CHECK_MS ?? 2000);
const lastCheck = new Map(); // key -> { at, sig }

/** Names, sizes and mtimes of the files under `dir` (recursively) that `keep(relativePath)` accepts. */
function signature(dir, keep = () => true) {
  const parts = [];
  const walk = (folder) => {
    let entries;
    try {
      entries = fs.readdirSync(folder, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(folder, e.name);
      const rel = path.relative(dir, full).split(path.sep).join('/');
      if (e.isDirectory()) walk(full);
      else if (keep(rel)) {
        try {
          const st = fs.statSync(full);
          parts.push(`${rel}:${st.size}:${Math.round(st.mtimeMs)}`);
        } catch {
          // deleted between readdir and stat: the next check sees it
        }
      }
    }
  };
  walk(dir);
  return parts.join('|');
}

/**
 * True when the files under `dir` changed since the last call with this `key` (the first call only remembers).
 * Within CHECK_MS of the last look it answers false without touching the disk.
 */
function changedSince(key, dir, keep) {
  const now = Date.now();
  const seen = lastCheck.get(key);
  if (seen && now - seen.at < CHECK_MS) return false;
  const sig = signature(dir, keep);
  lastCheck.set(key, { at: now, sig });
  return Boolean(seen) && seen.sig !== sig;
}

/** Forget a key (a loader that reloaded for another reason starts a fresh comparison). */
function remember(key, dir, keep) {
  lastCheck.set(key, { at: Date.now(), sig: signature(dir, keep) });
}

module.exports = { signature, changedSince, remember };
