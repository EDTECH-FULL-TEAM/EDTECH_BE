'use strict';

/**
 * "My course" PDFs in GridFS: bytes survive a server restart (a temporary disk does
 * not), stream with Range requests, and a record whose bytes are gone answers 404
 * until the same PDF is uploaded again (replace), keeping the record.
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');

const storage = fs.mkdtempSync(path.join(os.tmpdir(), 'course-store-'));
process.env.COURSE_STORAGE_DIR = storage;

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const config = require('../src/config');
const { CourseFile, CoursePage } = require('../src/models');
const course = require('../src/services/course.service');
const storageSvc = require('../src/services/courseStorage');
const statsBuffer = require('../src/services/questionStats.buffer');

/** Bytes that start like a PDF (the header check) and are easy to slice exactly. */
function makeBytes(n, seed = 7) {
  const buf = Buffer.alloc(n);
  buf.write('%PDF-1.4\n');
  for (let i = 9; i < n; i += 1) buf[i] = (seed + i * 31) % 256;
  return buf;
}

const BYTES = makeBytes(5000);
const OTHER = makeBytes(3000, 99);
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');

let mongod;
let server;
let root;

const api = async (method, p, { body, user = 'stu_a', headers = {} } = {}) => {
  const res = await fetch(root + p, { method, headers: { ...(user && { 'x-user-id': user }), ...(body && !(body instanceof FormData) && { 'content-type': 'application/json' }), ...headers }, body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined });
  const raw = Buffer.from(await res.arrayBuffer());
  let json = null;
  try {
    json = JSON.parse(raw.toString('utf8'));
  } catch {}
  return { status: res.status, headers: res.headers, body: json, raw };
};
const uploadPdf = (buf, name, user = 'stu_a') => {
  const form = new FormData();
  form.append('file', new Blob([buf], { type: 'application/pdf' }), name);
  return api('POST', '/course/files', { body: form, user });
};
const replacePdf = (id, buf, name, user = 'stu_a') => {
  const form = new FormData();
  form.append('file', new Blob([buf], { type: 'application/pdf' }), name);
  return api('POST', `/course/files/${id}/replace`, { body: form, user });
};

test.before(async () => {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('course_storage_test'));
  await CourseFile.init();
  course.setWorkerEnabled(false);
  server = createApp().listen(0);
  root = `http://127.0.0.1:${server.address().port}/api/v1`;
});

test.after(async () => {
  server?.close();
  await statsBuffer.stop();
  await mongoose.disconnect();
  await mongod?.stop();
  fs.rmSync(storage, { recursive: true, force: true });
});

async function collect(stream) {
  const chunks = [];
  for await (const c of stream) chunks.push(c);
  return Buffer.concat(chunks);
}

test('GridFS round trip: store, ranged read, whole read, delete', async () => {
  const tmp = path.join(storage, 'roundtrip.pdf');
  fs.writeFileSync(tmp, BYTES);
  const fileId = new mongoose.Types.ObjectId();
  const gridfsId = await storageSvc.storePdf({ fileId, userId: 'stu_a', filename: 'roundtrip.pdf', sourcePath: tmp, contentHash: sha(BYTES) });
  assert.ok(gridfsId);
  const found = await storageSvc.findPdf(fileId);
  assert.equal(found.length, BYTES.length);
  assert.equal(await storageSvc.storedBytesTotal(), BYTES.length);

  const slice = await collect(storageSvc.openPdfStream(gridfsId, { start: 10, end: 20 }));
  assert.deepEqual(slice, BYTES.subarray(10, 20));
  const tail = await collect(storageSvc.openPdfStream(gridfsId, { start: BYTES.length - 5, end: BYTES.length }));
  assert.deepEqual(tail, BYTES.subarray(BYTES.length - 5));
  assert.deepEqual(await storageSvc.readPdfBuffer(fileId), BYTES);

  assert.equal(await storageSvc.deletePdf(fileId), true);
  assert.equal(await storageSvc.findPdf(fileId), null);
  assert.equal(await storageSvc.deletePdf(fileId), false);
  assert.equal(await storageSvc.storedBytesTotal(), 0);
});

test('upload stores bytes in GridFS and the PDF streams with Range requests', async () => {
  const up = await uploadPdf(BYTES, 'History PYQ.pdf');
  assert.equal(up.status, 201);
  const id = up.body.data.id;
  const record = await CourseFile.findById(id).lean();
  assert.ok(record.gridfs_id, 'bytes stored in GridFS');

  const full = await api('GET', `/course/files/${id}/pdf`);
  assert.equal(full.status, 200);
  assert.deepEqual(full.raw, BYTES);

  const ranged = await api('GET', `/course/files/${id}/pdf`, { headers: { Range: 'bytes=10-19' } });
  assert.equal(ranged.status, 206);
  assert.equal(ranged.headers.get('content-range'), `bytes 10-19/${BYTES.length}`);
  assert.deepEqual(ranged.raw, BYTES.subarray(10, 20));

  const probe = await api('GET', `/course/files/${id}/pdf`, { headers: { Range: 'bytes=0-0' } });
  assert.equal(probe.status, 206);
  assert.deepEqual(probe.raw, BYTES.subarray(0, 1));

  const suffix = await api('GET', `/course/files/${id}/pdf`, { headers: { Range: 'bytes=-5' } });
  assert.equal(suffix.status, 206);
  assert.deepEqual(suffix.raw, BYTES.subarray(BYTES.length - 5));

  const bad = await api('GET', `/course/files/${id}/pdf`, { headers: { Range: `bytes=${BYTES.length}-` } });
  assert.equal(bad.status, 416);

  const other = await api('GET', `/course/files/${id}/pdf`, { user: 'stu_b' });
  assert.equal(other.status, 404, "another student's file is not served");
});

test('a record without bytes answers 404 until the same PDF restores it', async () => {
  // A record from before permanent storage: chapters and notes in the database, bytes gone.
  const legacy = await CourseFile.create({
    user_id: 'stu_a',
    title: 'Clerkship History PYQ',
    original_name: 'Clerkship History PYQ.pdf',
    stored_name: 'old-uuid.pdf',
    size: BYTES.length,
    content_hash: sha(BYTES),
    pages: 22,
  });
  await CoursePage.create({ user_id: 'stu_a', file_id: legacy._id, page: 1, text: 'already read', method: 'text' });

  const gone = await api('GET', `/course/files/${legacy._id}/pdf`);
  assert.equal(gone.status, 404);
  assert.equal(gone.body.error.code, 'COURSE_PDF_MISSING');

  const wrong = await uploadPdf(OTHER, 'Other.pdf');
  assert.equal(wrong.status, 201, 'sanity: a different PDF uploads as its own file');
  const wrongReplace = await replacePdf(legacy._id, OTHER, 'Other.pdf');
  assert.equal(wrongReplace.status, 422);
  assert.equal(wrongReplace.body.error.code, 'WRONG_PDF');

  const restored = await replacePdf(legacy._id, BYTES, 'Clerkship History PYQ.pdf');
  assert.equal(restored.status, 200);
  assert.equal(restored.body.data.id, String(legacy._id), 'the same record, chapters and marks kept');
  assert.equal(restored.body.data.title, 'Clerkship History PYQ');

  const again = await api('GET', `/course/files/${legacy._id}/pdf`);
  assert.equal(again.status, 200);
  assert.deepEqual(again.raw, BYTES);
  assert.equal(await CoursePage.countDocuments({ file_id: legacy._id }), 1, 'extracted pages kept');
  assert.ok((await CourseFile.findById(legacy._id).lean()).gridfs_id);
});

test('delete removes the bytes too, and the storage budget is enforced', async () => {
  const DEL = makeBytes(5000, 55);
  const USER = 'stu_quota';
  const before = await storageSvc.storedBytesTotal();
  const up = await uploadPdf(DEL, 'To delete.pdf', USER);
  assert.equal(up.status, 201, JSON.stringify(up.body));
  const id = up.body.data.id;
  assert.equal(await storageSvc.storedBytesTotal(), before + DEL.length);
  const del = await api('DELETE', `/course/files/${id}`, { user: USER });
  assert.equal(del.status, 200);
  assert.equal(await storageSvc.storedBytesTotal(), before);
  assert.equal((await api('GET', `/course/files/${id}/pdf`, { user: USER })).status, 404);

  // The budget: with room for exactly one more file, a second upload is refused, but
  // restoring a file (its old bytes excluded) still fits.
  const base = await storageSvc.storedBytesTotal();
  const limitMb = (base + DEL.length) / (1024 * 1024);
  const prev = config.course.maxStorageMb;
  config.course.maxStorageMb = limitMb;
  try {
    const first = await uploadPdf(DEL, 'First.pdf', USER);
    assert.equal(first.status, 201, JSON.stringify(first.body));
    const second = await uploadPdf(OTHER, 'Second.pdf', USER);
    assert.equal(second.status, 413);
    assert.equal(second.body.error.code, 'STORAGE_FULL');
    const restored = await replacePdf(first.body.data.id, DEL, 'First.pdf', USER);
    assert.equal(restored.status, 200, 'restoring the same bytes fits: the old bytes are excluded');
    const again = await uploadPdf(DEL, 'First.pdf', USER);
    assert.equal(again.status, 409, 'the same PDF is still caught as a duplicate');
  } finally {
    config.course.maxStorageMb = prev;
  }
});
