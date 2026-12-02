'use strict';

/**
 * "My course" PDF bytes: which object store holds them, and how much room all of
 * them together may take. Two backends, chosen by COURSE_STORAGE_BACKEND:
 *
 * - `gridfs` (default): bytes in the database itself (course_pdfs bucket). No new
 *   account, nothing to configure; the shared Atlas free tier holds 512 MB, so
 *   PDFs are capped at 300 MB in total.
 * - `supabase`: bytes in a private Supabase Storage bucket, reached with the
 *   service_role key. The free plan allows 50 MB per file and 1 GB of files, so
 *   PDFs are capped at 950 MB in total.
 *
 * Routing is per record, not global: a record points at its bytes with
 * gridfs_id (GridFS) or storage_path (Supabase), so records stored under one
 * backend keep serving after the backend is switched, and the worker reads
 * either. New uploads always go to the configured backend.
 */

const config = require('../config');
const { CourseFile } = require('../models');
const gridfsStore = require('./courseStorage');
const { createSupabaseStore } = require('./courseSupabaseStore');
const AppError = require('../utils/AppError');

const SUPABASE_MAX_FILE_MB = 50;
const GRIDFS_QUOTA_MB = 300;
const SUPABASE_QUOTA_MB = 950;

function activeBackend() {
  const backend = config.course.storageBackend || 'gridfs';
  if (backend !== 'gridfs' && backend !== 'supabase') {
    throw new Error(`Unknown COURSE_STORAGE_BACKEND: ${backend} (use "gridfs" or "supabase")`);
  }
  return backend;
}

function createObjectStore({ backend = null, gridfs = gridfsStore, supabaseFactory = createSupabaseStore, fileModel = CourseFile } = {}) {
  let supabase = null; // built lazily: GridFS mode must work with no Supabase settings at all
  const getSupabase = () => {
    if (!supabase) {
      supabase = supabaseFactory({ url: config.course.supabaseUrl, bucket: config.course.supabaseBucket, serviceKey: config.course.supabaseServiceKey });
    }
    return supabase;
  };
  const currentBackend = () => backend || activeBackend();
  const hasBytes = (f) => Boolean(f.gridfs_id || f.storage_path);

  /** Total MB all stored PDFs may take together (an explicit env value wins). */
  function quotaLimitMb() {
    if (config.course.maxStorageMb != null) return config.course.maxStorageMb;
    return currentBackend() === 'supabase' ? SUPABASE_QUOTA_MB : GRIDFS_QUOTA_MB;
  }

  /** Largest single upload the configured backend accepts. */
  function maxFileBytes() {
    return (currentBackend() === 'supabase' ? SUPABASE_MAX_FILE_MB : config.course.maxUploadMb) * 1024 * 1024;
  }

  /** Refuse an upload larger than the configured backend accepts, naming its limit. */
  function assertFileSizeOk(size) {
    const limit = maxFileBytes();
    if (size > limit) {
      const mb = Math.round(limit / 1048576);
      throw new AppError(
        413,
        'FILE_TOO_LARGE',
        currentBackend() === 'supabase'
          ? `This PDF is larger than ${mb} MB, the Supabase Storage free plan's limit per file. Split it or compress it and try again.`
          : `The file is larger than ${mb} MB`,
      );
    }
  }

  /**
   * Store a temp file's bytes. Returns the record fields that point at them
   * (one set, the other cleared, so a replaced file never points at two stores).
   */
  async function storePdfFor({ fileId, userId, filename, sourcePath, contentHash }) {
    if (currentBackend() === 'supabase') {
      const key = await getSupabase().storePdf({ userId, filename, sourcePath });
      return { storage_path: key, gridfs_id: null };
    }
    const id = await gridfs.storePdf({ fileId, userId, filename, sourcePath, contentHash });
    return { gridfs_id: id, storage_path: null };
  }

  /** A record's stored bytes, if they are still there: size plus a stream handle. */
  async function findStored(file) {
    if (file.storage_path) {
      const stat = await getSupabase().statPdf(file.storage_path);
      if (!stat) return null;
      // The record's size is the fallback when the store answers HEAD without one.
      const length = Number.isFinite(stat.length) ? stat.length : file.size;
      return { length, handle: { backend: 'supabase', key: file.storage_path } };
    }
    if (file.gridfs_id) {
      const doc = await gridfs.findPdf(file._id);
      if (!doc) return null;
      return { length: doc.length, handle: { backend: 'gridfs', gridfsId: doc._id } };
    }
    return null;
  }

  /** A byte range of a stored PDF, as a stream. `end` is exclusive. */
  async function openStream(handle, { start = 0, end = null } = {}) {
    if (handle.backend === 'supabase') return getSupabase().openPdfStream(handle.key, { start, end });
    return gridfs.openPdfStream(handle.gridfsId, { start, end });
  }

  /** Whole PDF bytes for one record, whichever store holds them. */
  async function readBufferFor(fileId) {
    const file = await fileModel.findById(fileId).select('gridfs_id storage_path').lean();
    if (!file) throw new Error(`course file ${fileId} not found`);
    if (file.storage_path) return getSupabase().readPdfBuffer(file.storage_path);
    if (file.gridfs_id) return gridfs.readPdfBuffer(fileId);
    throw new AppError(404, 'COURSE_PDF_MISSING', 'The PDF file is no longer stored. Upload it again.');
  }

  /** Delete a record's bytes from whichever store holds them. */
  async function deleteStoredFor(file) {
    if (file.storage_path) return getSupabase().deletePdf(file.storage_path);
    if (file.gridfs_id) return gridfs.deletePdf(file._id);
    return false;
  }

  /** Delete bytes by handle (a replaced file's old copy). Never throws when gone. */
  async function deleteByHandle(handle) {
    if (!handle) return;
    if (handle.backend === 'supabase') {
      await getSupabase().deletePdf(handle.key).catch(() => {});
      return;
    }
    await gridfs.deletePdfById(handle.gridfsId);
  }

  /** Total bytes held across every student, from the records that point at bytes. */
  async function storedBytesTotal() {
    const rows = await fileModel
      .aggregate([
        { $match: { $or: [{ gridfs_id: { $ne: null } }, { storage_path: { $ne: null } }] } },
        { $group: { _id: null, total: { $sum: '$size' } } },
      ])
      .exec();
    return rows[0]?.total || 0;
  }

  return {
    currentBackend, hasBytes, quotaLimitMb, maxFileBytes, assertFileSizeOk,
    storePdfFor, findStored, openStream, readBufferFor, deleteStoredFor, deleteByHandle, storedBytesTotal,
  };
}

module.exports = {
  createObjectStore,
  objectStore: createObjectStore(),
  SUPABASE_MAX_FILE_MB,
  GRIDFS_QUOTA_MB,
  SUPABASE_QUOTA_MB,
};
