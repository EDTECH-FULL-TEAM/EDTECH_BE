'use strict';

/**
 * "My course" PDFs in Supabase Storage: the store talks to the Storage REST API
 * with the service_role key (server-side only), ranges ride the Range header,
 * and the router sends each record to the store its pointer names. No real
 * Supabase project is needed here: a fake fetch answers like the Storage API.
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { Readable } = require('node:stream');

const storageDir = fs.mkdtempSync(path.join(os.tmpdir(), 'course-supabase-'));
process.env.COURSE_STORAGE_DIR = storageDir;

const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const config = require('../src/config');
const { CourseFile } = require('../src/models');
const course = require('../src/services/course.service');
const { createSupabaseStore } = require('../src/services/courseSupabaseStore');
const { createObjectStore } = require('../src/services/courseObjectStore');

/** Bytes that start like a PDF (the header check) and are easy to slice exactly. */
function makeBytes(n, seed = 7) {
  const buf = Buffer.alloc(n, 0x41);
  buf.write('%PDF-1.4\n');
  for (let i = 9; i < n; i += 1) buf[i] = (seed + i * 31) % 256;
  return buf;
}
const BYTES = makeBytes(5000);
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');

async function collect(stream) {
  const chunks = [];
  for await (const c of stream) chunks.push(c);
  return Buffer.concat(chunks);
}

// ---------------------------------------------------------------- fake Storage API

class FakeResponse {
  constructor(status, body = Buffer.alloc(0), headers = {}) {
    this.status = status;
    this.ok = status >= 200 && status < 300;
    this._body = Buffer.isBuffer(body) ? body : Buffer.from(body);
    this.headers = new Headers(headers);
  }

  async arrayBuffer() {
    return new Uint8Array(this._body).buffer;
  }

  async json() {
    return JSON.parse(this._body.toString('utf8'));
  }

  get body() {
    return Readable.toWeb(Readable.from([this._body]));
  }
}

const json = (obj) => new FakeResponse(200, JSON.stringify(obj), { 'content-type': 'application/json' });

/** In-memory stand-in for Supabase Storage's REST API, over one bucket. */
function createFakeStorage({ bucket = 'course-pdfs', ignoreRange = false } = {}) {
  const objects = new Map(); // key -> Buffer
  const fetchFn = async (url, { method = 'GET', headers = {}, body } = {}) => {
    const u = new URL(url);
    const parts = u.pathname.split('/').filter(Boolean); // storage v1 object [...]
    const h = new Headers(headers);
    if (!h.get('authorization')) return new FakeResponse(401, JSON.stringify({ message: 'No authorization' }));
    const afterObject = parts.slice(3);
    if (method === 'DELETE') {
      if (afterObject[0] !== bucket) return new FakeResponse(404, JSON.stringify({ message: 'Bucket not found' }));
      const { prefixes } = JSON.parse(body.toString('utf8'));
      for (const key of prefixes) objects.delete(key);
      return json([{}]);
    }
    const authenticated = afterObject[0] === 'authenticated';
    const rest = authenticated ? afterObject.slice(1) : afterObject;
    if (rest[0] !== bucket) return new FakeResponse(404, JSON.stringify({ message: 'Bucket not found' }));
    const key = rest.slice(1).join('/');
    if (method === 'POST') {
      if (objects.has(key) && h.get('x-upsert') === 'false') {
        return new FakeResponse(409, JSON.stringify({ message: 'Duplicate' }));
      }
      objects.set(key, Buffer.isBuffer(body) ? body : Buffer.from(body));
      return json({ Key: key });
    }
    const data = objects.get(key);
    if (!data) return new FakeResponse(404, JSON.stringify({ message: 'Object not found' }));
    const baseHeaders = { 'content-length': String(data.length), 'accept-ranges': 'bytes' };
    if (method === 'HEAD') return new FakeResponse(200, Buffer.alloc(0), baseHeaders);
    const rangeHeader = h.get('range');
    if (!rangeHeader || ignoreRange) return new FakeResponse(200, data, baseHeaders);
    const m = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
    if (!m) return new FakeResponse(200, data, baseHeaders);
    let start = m[1] === '' ? null : Number(m[1]);
    let end = m[2] === '' ? null : Number(m[2]);
    if (start == null) {
      start = Math.max(0, data.length - end);
      end = data.length - 1;
    } else if (end == null) {
      end = data.length - 1;
    }
    if (start >= data.length || start > end) {
      return new FakeResponse(416, Buffer.alloc(0), { 'content-range': `bytes */${data.length}` });
    }
    const slice = data.subarray(start, end + 1);
    return new FakeResponse(206, slice, { ...baseHeaders, 'content-range': `bytes ${start}-${end}/${data.length}`, 'content-length': String(slice.length) });
  };
  return { objects, fetchFn };
}

const STORE_OPTS = { url: 'https://example.supabase.co', bucket: 'course-pdfs', serviceKey: 'service-role-key' };

test('Supabase store: upload, stat, ranged reads, whole read, delete', async () => {
  const fake = createFakeStorage();
  const store = createSupabaseStore({ ...STORE_OPTS, fetchFn: fake.fetchFn });
  const tmp = path.join(storageDir, 'roundtrip.pdf');
  fs.writeFileSync(tmp, BYTES);

  const key = await store.storePdf({ userId: 'stu_a', filename: 'roundtrip.pdf', sourcePath: tmp });
  assert.equal(key, 'stu_a/roundtrip.pdf');
  assert.deepEqual(await store.statPdf(key), { length: BYTES.length });

  const slice = await collect(await store.openPdfStream(key, { start: 10, end: 20 }));
  assert.deepEqual(slice, BYTES.subarray(10, 20));
  const tail = await collect(await store.openPdfStream(key, { start: BYTES.length - 5, end: BYTES.length }));
  assert.deepEqual(tail, BYTES.subarray(BYTES.length - 5));
  const probe = await collect(await store.openPdfStream(key, { start: 0, end: 1 }));
  assert.deepEqual(probe, BYTES.subarray(0, 1));
  assert.deepEqual(await store.readPdfBuffer(key), BYTES);

  assert.equal(await store.deletePdf(key), true);
  assert.equal(await store.statPdf(key), null);
  assert.equal(await store.deletePdf(key), true, 'deleting a missing object is not an error at this layer');
  await assert.rejects(store.readPdfBuffer(key), (e) => e.code === 'COURSE_PDF_MISSING');
});

test('Supabase store: a server that ignores Range still yields the exact slice', async () => {
  const fake = createFakeStorage({ ignoreRange: true });
  const store = createSupabaseStore({ ...STORE_OPTS, fetchFn: fake.fetchFn });
  const tmp = path.join(storageDir, 'ignored-range.pdf');
  fs.writeFileSync(tmp, BYTES);
  const key = await store.storePdf({ userId: 'stu_a', filename: 'ignored-range.pdf', sourcePath: tmp });
  const slice = await collect(await store.openPdfStream(key, { start: 100, end: 200 }));
  assert.deepEqual(slice, BYTES.subarray(100, 200));
});

test('Supabase store: an out-of-range request is a 416, a missing bucket names itself', async () => {
  const fake = createFakeStorage();
  const store = createSupabaseStore({ ...STORE_OPTS, fetchFn: fake.fetchFn });
  const tmp = path.join(storageDir, 'oob.pdf');
  fs.writeFileSync(tmp, BYTES);
  const key = await store.storePdf({ userId: 'stu_a', filename: 'oob.pdf', sourcePath: tmp });
  await assert.rejects(store.openPdfStream(key, { start: BYTES.length + 10, end: BYTES.length + 20 }), (e) => e.status === 416);

  const wrongBucket = createSupabaseStore({ ...STORE_OPTS, bucket: 'no-such-bucket', fetchFn: fake.fetchFn });
  await assert.rejects(
    wrongBucket.storePdf({ userId: 'stu_a', filename: 'x.pdf', sourcePath: tmp }),
    (e) => /no-such-bucket/.test(e.message),
  );
});

test('Supabase store: missing settings fail with the setting names', () => {
  assert.throws(() => createSupabaseStore({ url: null, bucket: 'course-pdfs', serviceKey: 'k' }), /SUPABASE_URL.*SUPABASE_SERVICE_ROLE_KEY/);
  assert.throws(() => createSupabaseStore({ url: 'https://x.supabase.co', bucket: 'course-pdfs', serviceKey: null }), /SUPABASE_URL.*SUPABASE_SERVICE_ROLE_KEY/);
});

// ---------------------------------------------------------------- router

test('router: each record serves from the store its pointer names', async () => {
  const fake = createFakeStorage();
  const supabase = createSupabaseStore({ ...STORE_OPTS, fetchFn: fake.fetchFn });
  const gridfsBytes = new Map();
  const gridfsId = new mongoose.Types.ObjectId();
  const gridfsFileId = new mongoose.Types.ObjectId();
  gridfsBytes.set(String(gridfsId), BYTES);
  const fakeGridfs = {
    storePdf: async () => new mongoose.Types.ObjectId(),
    findPdf: async (fileId) => (String(fileId) === String(gridfsFileId) ? { _id: gridfsId, length: BYTES.length } : null),
    openPdfStream: (id, { start = 0, end = null } = {}) => Readable.from([gridfsBytes.get(String(id)).subarray(start, end ?? BYTES.length)]),
    readPdfBuffer: async () => BYTES,
    deletePdf: async () => true,
    deletePdfById: async () => {},
  };
  const records = new Map();
  const fileModelStub = {
    findById: (id) => ({ select: () => ({ lean: async () => records.get(String(id)) || null }) }),
    aggregate: () => ({ exec: async () => [] }),
  };
  const router = createObjectStore({
    backend: 'supabase',
    gridfs: fakeGridfs,
    supabaseFactory: () => supabase,
    fileModel: fileModelStub,
  });

  const tmp = path.join(storageDir, 'routed.pdf');
  fs.writeFileSync(tmp, BYTES);
  const placed = await router.storePdfFor({ fileId: new mongoose.Types.ObjectId(), userId: 'stu_a', filename: 'routed.pdf', sourcePath: tmp, contentHash: sha(BYTES) });
  assert.equal(placed.storage_path, 'stu_a/routed.pdf');
  assert.equal(placed.gridfs_id, null);

  const stored = await router.findStored({ _id: gridfsFileId, storage_path: placed.storage_path, gridfs_id: null });
  assert.equal(stored.length, BYTES.length);
  assert.deepEqual(await collect(await router.openStream(stored.handle, { start: 5, end: 9 })), BYTES.subarray(5, 9));

  const legacy = await router.findStored({ _id: gridfsFileId, storage_path: null, gridfs_id: gridfsId });
  assert.equal(legacy.handle.backend, 'gridfs');
  assert.deepEqual(await collect(await router.openStream(legacy.handle, { start: 0, end: 4 })), BYTES.subarray(0, 4));

  assert.equal(await router.findStored({ _id: new mongoose.Types.ObjectId(), storage_path: null, gridfs_id: null }), null);
  assert.equal(router.hasBytes({ gridfs_id: null, storage_path: 'x' }), true);
  assert.equal(router.hasBytes({ gridfs_id: null, storage_path: null }), false);

  // The worker's path: whole bytes for a record, from either store.
  const supabaseRecordId = new mongoose.Types.ObjectId();
  records.set(String(supabaseRecordId), { _id: supabaseRecordId, gridfs_id: null, storage_path: placed.storage_path });
  records.set(String(gridfsFileId), { _id: gridfsFileId, gridfs_id: gridfsId, storage_path: null });
  assert.deepEqual(await router.readBufferFor(supabaseRecordId), BYTES);
  assert.deepEqual(await router.readBufferFor(gridfsFileId), BYTES);
  await assert.rejects(router.readBufferFor(new mongoose.Types.ObjectId()), (e) => /not found/.test(e.message));
});

test('router: quota and file-size limits follow the backend, env wins', async () => {
  const gridfsRouter = createObjectStore({ backend: 'gridfs', fileModel: { aggregate: () => ({ exec: async () => [] }) } });
  const supabaseRouter = createObjectStore({ backend: 'supabase', fileModel: { aggregate: () => ({ exec: async () => [] }) } });
  assert.equal(gridfsRouter.quotaLimitMb(), 300);
  assert.equal(supabaseRouter.quotaLimitMb(), 950);
  assert.equal(gridfsRouter.maxFileBytes(), 400 * 1024 * 1024);
  assert.equal(supabaseRouter.maxFileBytes(), 50 * 1024 * 1024);
  supabaseRouter.assertFileSizeOk(50 * 1024 * 1024);
  assert.throws(() => supabaseRouter.assertFileSizeOk(50 * 1024 * 1024 + 1), (e) => e.code === 'FILE_TOO_LARGE' && /50 MB/.test(e.message));

  const prev = config.course.maxStorageMb;
  config.course.maxStorageMb = 42;
  try {
    assert.equal(gridfsRouter.quotaLimitMb(), 42);
    assert.equal(supabaseRouter.quotaLimitMb(), 42);
  } finally {
    config.course.maxStorageMb = prev;
  }
});

test('router: storedBytesTotal sums the records that point at bytes', async () => {
  // Same connection as the file's harness: a second mongoose.connect() with a
  // different URI would knock the shared connection down (and strand a mongod).
  const mk = (over) => CourseFile.create({ user_id: 'stu_router', title: 't', original_name: 't.pdf', stored_name: 't.pdf', size: 100, ...over });
  const docs = await Promise.all([
    mk({ size: 100, gridfs_id: new mongoose.Types.ObjectId() }),
    mk({ size: 250, storage_path: 'stu_router/x.pdf' }),
    mk({ size: 1000 }), // no bytes: excluded
  ]);
  try {
    const before = await createObjectStore({ backend: 'gridfs' }).storedBytesTotal();
    // Only this test's pointed records count on top of whatever the harness holds.
    assert.ok(before >= 350, `expected at least the two pointed records, got ${before}`);
    const router = createObjectStore({ backend: 'gridfs' });
    await CourseFile.deleteMany({ _id: { $in: docs.map((d) => d._id) } });
    assert.equal(await router.storedBytesTotal(), before - 350);
  } finally {
    await CourseFile.deleteMany({ user_id: 'stu_router' }).catch(() => {});
  }
});

// ---------------------------------------------------------------- HTTP guard

let mongod;
let server;
let root;

const api = async (method, p, { body, user = 'stu_a', headers = {} } = {}) => {
  const res = await fetch(root + p, { method, headers: { ...(user && { 'x-user-id': user }), ...(body && !(body instanceof FormData) && { 'content-type': 'application/json' }), ...headers }, body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined });
  const text = await res.text();
  let parsed = null;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = null;
  }
  return { status: res.status, headers: res.headers, body: parsed, raw: Buffer.from(text, 'latin1') };
};

const uploadPdf = async (buf, name) => {
  const form = new FormData();
  form.append('file', new Blob([buf], { type: 'application/pdf' }), name);
  return api('POST', '/course/files', { body: form });
};

test.before(async () => {
  mongod = await MongoMemoryServer.create({ instance: { launchTimeout: 90_000 } });
  await mongoose.connect(mongod.getUri('course_supabase_http_test'));
  await CourseFile.init();
  course.setWorkerEnabled(false);
  server = createApp().listen(0);
  root = `http://127.0.0.1:${server.address().port}/api/v1`;
});

test.after(async () => {
  server?.close();
  await mongoose.disconnect();
  await mongod?.stop();
  fs.rmSync(storageDir, { recursive: true, force: true });
});

test('HTTP: under Supabase a file over 50 MB is refused before it is stored', async () => {
  const prev = config.course.storageBackend;
  config.course.storageBackend = 'supabase';
  try {
    const big = makeBytes(51 * 1024 * 1024);
    const res = await uploadPdf(big, 'Big Book.pdf');
    assert.equal(res.status, 413, JSON.stringify(res.body));
    assert.equal(res.body.error.code, 'FILE_TOO_LARGE');
    assert.match(res.body.error.message, /50 MB/);
  } finally {
    config.course.storageBackend = prev;
  }
});
