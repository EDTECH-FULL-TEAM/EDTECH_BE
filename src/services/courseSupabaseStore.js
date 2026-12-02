'use strict';

/**
 * "My course" PDFs in Supabase Storage (the free-plan object store): one private
 * bucket, reached with the service_role key, which only this server holds. The
 * browser never sees the key: it fetches PDF bytes through the backend's
 * /files/:id/pdf endpoint, exactly as with GridFS, so the reader, its Range
 * requests and its privacy checks are unchanged.
 *
 * Reached with plain fetch against the Storage REST API (no SDK): uploads post
 * the raw bytes, downloads use the `authenticated` object endpoint with the
 * service_role key, and ranges ride the standard Range header (Supabase answers
 * 206, or 416 outside the file). When a server answers 200 to a ranged request
 * instead, the slice is cut here so the caller always gets exactly [start, end).
 */

const fs = require('node:fs');
const { Readable } = require('node:stream');
const AppError = require('../utils/AppError');

const MISSING_MESSAGE = 'The PDF file is no longer stored. Upload it again.';

async function readError(res) {
  try {
    const body = await res.json();
    return body.message || body.error || res.statusText;
  } catch {
    return res.statusText;
  }
}

function createSupabaseStore({ url, bucket, serviceKey, fetchFn = globalThis.fetch } = {}) {
  if (!url || !serviceKey) {
    throw new Error('Supabase storage is not configured: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  }
  if (!bucket) throw new Error('Supabase storage is not configured: set SUPABASE_STORAGE_BUCKET');
  const base = String(url).replace(/\/$/, '');
  const headers = { Authorization: `Bearer ${serviceKey}`, apikey: serviceKey };
  const objectUrl = (key) => `${base}/storage/v1/object/authenticated/${bucket}/${key}`;

  /** Store a temp file's bytes under `userId/filename`. Returns the object key. */
  async function storePdf({ userId, filename, sourcePath }) {
    const key = `${userId}/${filename}`;
    const body = await fs.promises.readFile(sourcePath);
    const res = await fetchFn(`${base}/storage/v1/object/${bucket}/${key}`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/pdf', 'x-upsert': 'false' },
      body,
    });
    if (res.ok) return key;
    const message = await readError(res);
    if (res.status === 404) {
      throw new Error(`Supabase bucket "${bucket}" was not found. Create a private bucket with that name in Supabase Storage, then try again.`);
    }
    throw new Error(`Supabase upload failed (${res.status}): ${message}`);
  }

  /** Size of a stored object, or null when it is not there. */
  async function statPdf(key) {
    const res = await fetchFn(objectUrl(key), { method: 'HEAD', headers });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`Supabase storage lookup failed (${res.status}): ${await readError(res)}`);
    return { length: Number(res.headers.get('content-length')) };
  }

  /**
   * A byte range of a stored PDF, as a stream. `end` is exclusive, like GridFS:
   * the bytes read are exactly [start, end).
   */
  async function openPdfStream(key, { start = 0, end = null } = {}) {
    const range = end != null ? `bytes=${start}-${end - 1}` : `bytes=${start}-`;
    const res = await fetchFn(objectUrl(key), { headers: { ...headers, Range: range } });
    if (res.status === 404) throw new AppError(404, 'COURSE_PDF_MISSING', MISSING_MESSAGE);
    if (res.status === 416) throw new AppError(416, 'RANGE_NOT_SATISFIABLE', 'The requested byte range is outside the file.');
    if (!res.ok) throw new Error(`Supabase storage read failed (${res.status}): ${await readError(res)}`);
    if (res.status === 206) return Readable.fromWeb(res.body);
    // The server ignored the Range and sent the whole file: cut the slice here.
    const whole = Buffer.from(await res.arrayBuffer());
    return Readable.from([whole.subarray(start, end ?? whole.length)]);
  }

  /** Whole PDF bytes (the worker reads a file fully, as it did from GridFS). */
  async function readPdfBuffer(key) {
    const res = await fetchFn(objectUrl(key), { headers });
    if (res.status === 404) throw new AppError(404, 'COURSE_PDF_MISSING', MISSING_MESSAGE);
    if (!res.ok) throw new Error(`Supabase storage read failed (${res.status}): ${await readError(res)}`);
    return Buffer.from(await res.arrayBuffer());
  }

  /** Delete a stored object. True when something was deleted. */
  async function deletePdf(key) {
    const res = await fetchFn(`${base}/storage/v1/object/${bucket}`, {
      method: 'DELETE',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ prefixes: [key] }),
    });
    if (res.status === 404) return false;
    if (!res.ok) throw new Error(`Supabase storage delete failed (${res.status}): ${await readError(res)}`);
    return true;
  }

  return { storePdf, statPdf, openPdfStream, readPdfBuffer, deletePdf };
}

module.exports = { createSupabaseStore };
