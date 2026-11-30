'use strict';

/**
 * Copy ONLY the `questions` collection from one MongoDB database to another,
 * upserting by the question `code` (derived from the English stem, so the
 * same question has the same code in both databases). Nothing else is
 * touched: no users, attempts, progress, facts, or any other collection.
 *
 *   SOURCE_MONGODB_URI=mongodb://127.0.0.1:27017/edtech \
 *   TARGET_MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<db> \
 *   node scripts/copyQuestionsToProd.js --dry-run
 *
 *   ... then, once the dry-run counts look right:
 *   node scripts/copyQuestionsToProd.js --apply [--limit 100] [--batch 500]
 *
 * DRY RUN IS THE DEFAULT. Nothing is written without --apply.
 * URIs are never printed (they carry passwords). Only database names and
 * hostnames are logged. Run this from the machine that holds the source
 * database. Requires the `edtech-render`-style user to have read/write on
 * the target database.
 */

const dns = require('node:dns');
const mongoose = require('mongoose');
const { questionDuplicateKeys } = require('../src/utils/questionDuplicateKeys');

// Some ISP resolvers answer the OS resolver (nslookup) but refuse Node's
// own SRV queries (querySrv ECONNREFUSED), which breaks mongodb+srv://
// URIs. Resolve through public DNS inside this process only, so the
// Atlas SRV lookup works regardless of the local resolver. Override with
// COPY_DNS_SERVERS="1.1.1.1,8.8.8.8" if needed.
const DNS_SERVERS = (process.env.COPY_DNS_SERVERS || '8.8.8.8,1.1.1.1')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
if (DNS_SERVERS.length) dns.setServers(DNS_SERVERS);

const DEFAULT_SOURCE_URI = 'mongodb://127.0.0.1:27017/edtech';
const DEFAULT_BATCH_SIZE = 500;

function describeUri(uri) {
  const parsed = new URL(uri);
  return { host: parsed.hostname, db: decodeURIComponent(parsed.pathname.replace(/^\//, '') || '') };
}

function sameDatabase(a, b) {
  return a.host === b.host && a.db && a.db === b.db;
}

function isLocalHost(host) {
  return host === 'localhost' || host === '127.0.0.1' || host === '::1';
}

function parseArgs(argv) {
  const args = { apply: false, limit: 0, batchSize: DEFAULT_BATCH_SIZE, allowLocalTarget: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--apply') args.apply = true;
    else if (arg === '--allow-local-target') args.allowLocalTarget = true;
    else if (arg === '--limit') args.limit = Number(argv[i + 1]);
    else if (arg === '--batch') args.batchSize = Number(argv[i + 1]);
    else if (arg === '--help' || arg === '-h') args.help = true;
  }
  return args;
}

async function runCopy({ sourceUri, targetUri, apply = false, limit = 0, batchSize = DEFAULT_BATCH_SIZE, allowLocalTarget = false, log = console.log }) {
  if (!targetUri) throw new Error('TARGET_MONGODB_URI is required (set it in the environment, never in chat).');
  if (!Number.isFinite(batchSize) || batchSize < 1) throw new Error('--batch must be a positive number.');
  if (limit && (!Number.isFinite(limit) || limit < 1)) throw new Error('--limit must be a positive number.');

  const source = describeUri(sourceUri);
  const target = describeUri(targetUri);
  if (sameDatabase(source, target)) {
    throw new Error(`Refusing to copy: source and target are the same database (${source.host}/${source.db}).`);
  }
  if (isLocalHost(target.host) && !allowLocalTarget) {
    throw new Error('Refusing to copy: target looks like a local database. Pass --allow-local-target only if that is really intended.');
  }

  log(`Mode: ${apply ? 'APPLY — writing to target' : 'DRY RUN — nothing will be written'}`);
  log(`Source: ${source.host}/${source.db}  ->  Target: ${target.host}/${target.db}`);

  const sourceConn = mongoose.createConnection(sourceUri);
  const targetConn = mongoose.createConnection(targetUri);
  try {
    await Promise.all([sourceConn.asPromise(), targetConn.asPromise()]);
    const sourceColl = sourceConn.db.collection('questions');
    const targetColl = targetConn.db.collection('questions');

    const sourceCount = await sourceColl.countDocuments();
    const targetBefore = await targetColl.countDocuments();
    log(`Questions in source: ${sourceCount}; in target before: ${targetBefore}`);

    // import_fingerprint is UNIQUE in the target (partial index). It is a
    // content hash, so two docs sharing one are the same question imported
    // twice under different codes. Copying both would trip E11000, so
    // pre-load the target's fingerprint -> code map and skip any source doc
    // whose fingerprint already lives in the target under another code, or
    // was already emitted earlier in this run. Skipped codes are reported.
    const targetFp = new Map();
    const fpDocs = await targetColl
      .find({ import_fingerprint: { $type: 'string' } }, { projection: { code: 1, import_fingerprint: 1 } })
      .toArray();
    for (const d of fpDocs) targetFp.set(d.import_fingerprint, d.code);
    log(`Fingerprints already in target: ${targetFp.size}`);

    const stats = { scanned: 0, skippedNoCode: 0, skippedIntraDup: 0, skippedFingerprintDup: 0, skippedFingerprintCollision: 0, writeErrors: 0, inserted: 0, updated: 0, wouldInsert: 0, wouldUpdate: 0 };
    const skippedCollisionCodes = [];
    const seenCodes = new Set();
    const seenFps = new Set();
    let ops = [];

    const flush = async () => {
      if (!ops.length) return;
      const batch = ops;
      ops = [];
      if (!apply) {
        const codes = batch.map((op) => op.updateOne.filter.code);
        const existing = await targetColl.find({ code: { $in: codes } }, { projection: { code: 1 } }).toArray();
        const existingCodes = new Set(existing.map((d) => d.code));
        for (const op of batch) {
          if (existingCodes.has(op.updateOne.filter.code)) stats.wouldUpdate += 1;
          else stats.wouldInsert += 1;
        }
        return;
      }
      try {
        const res = await targetColl.bulkWrite(batch, { ordered: false });
        stats.inserted += res.upsertedCount || 0;
        stats.updated += res.modifiedCount || 0;
      } catch (err) {
        // ordered:false already applied the rest of the batch; record the
        // failed ops and continue with the remaining batches instead of
        // abandoning a half-copied database.
        const writeErrors = err.writeErrors || [];
        if (!writeErrors.length) throw err;
        stats.writeErrors += writeErrors.length;
        const res = err.result?.result || {};
        stats.inserted += res.nUpserted || 0;
        stats.updated += res.nModified || 0;
        for (const e of writeErrors.slice(0, 3)) log(`  write error: ${e.errmsg}`);
      }
    };

    const cursor = sourceColl.find({}, { batchSize });
    while (await cursor.hasNext()) {
      const doc = await cursor.next();
      stats.scanned += 1;
      const code = typeof doc.code === 'string' ? doc.code.trim() : '';
      if (!code) {
        stats.skippedNoCode += 1;
        continue;
      }
      if (seenCodes.has(code)) {
        stats.skippedIntraDup += 1;
        continue;
      }
      seenCodes.add(code);

      // Fingerprint collisions (see pre-load above): the same content
      // already exists in the target under another code, or earlier in
      // this run. Skip it — the question itself is already there.
      const fp = typeof doc.import_fingerprint === 'string' ? doc.import_fingerprint : '';
      if (fp) {
        if (seenFps.has(fp)) {
          stats.skippedFingerprintDup += 1;
          continue;
        }
        const holder = targetFp.get(fp);
        if (holder && holder !== code) {
          stats.skippedFingerprintCollision += 1;
          if (skippedCollisionCodes.length < 20) skippedCollisionCodes.push(`${code} (already in target as ${holder})`);
          continue;
        }
        seenFps.add(fp);
      }

      const now = new Date();
      const { _id, __v, ...fields } = doc;
      const set = { ...fields, code, duplicate_keys: questionDuplicateKeys(doc.stem), updated_at: now };
      delete set.created_at;
      ops.push({
        updateOne: {
          filter: { code },
          update: { $set: set, $setOnInsert: { created_at: doc.created_at || now } },
          upsert: true,
        },
      });

      if (ops.length >= batchSize) await flush();
      if (stats.scanned % 5000 === 0) log(`  scanned ${stats.scanned}...`);
      if (limit && stats.scanned >= limit) break;
    }
    await flush();

    const targetAfter = await targetColl.countDocuments();
    log('Done.');
    log(`  scanned: ${stats.scanned}, skipped (no code): ${stats.skippedNoCode}, skipped (duplicate code in source): ${stats.skippedIntraDup}, skipped (same fingerprint in source): ${stats.skippedFingerprintDup}, skipped (fingerprint already in target under another code): ${stats.skippedFingerprintCollision}, write errors: ${stats.writeErrors}`);
    if (skippedCollisionCodes.length) log(`  skipped fingerprint collisions: ${skippedCollisionCodes.join('; ')}`);
    if (apply) log(`  inserted: ${stats.inserted}, updated: ${stats.updated}`);
    else log(`  would insert: ${stats.wouldInsert}, would update: ${stats.wouldUpdate}`);
    log(`  questions in target after: ${targetAfter}`);
    return { ...stats, sourceCount, targetBefore, targetAfter };
  } finally {
    await Promise.allSettled([sourceConn.close(), targetConn.close()]);
  }
}

async function main(argv) {
  const args = parseArgs(argv);
  if (args.help) {
    console.log('Usage: SOURCE_MONGODB_URI=... TARGET_MONGODB_URI=... node scripts/copyQuestionsToProd.js [--dry-run] [--apply] [--limit N] [--batch N] [--allow-local-target]');
    console.log('Default is a dry run. Pass --apply to write.');
    return 0;
  }
  const sourceUri = process.env.SOURCE_MONGODB_URI || DEFAULT_SOURCE_URI;
  const targetUri = process.env.TARGET_MONGODB_URI || '';
  await runCopy({ sourceUri, targetUri, ...args });
  return 0;
}

if (require.main === module) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (err) => {
      console.error(`copy failed: ${err.message}`);
      process.exit(1);
    },
  );
}

module.exports = { runCopy };
