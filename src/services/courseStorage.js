'use strict';

const fs = require('node:fs');
const mongoose = require('mongoose');
const AppError = require('../utils/AppError');

/**
 * "My course" PDFs live in the database itself (GridFS), not on the server's disk:
 * a host with a temporary disk (Render free plan) wipes uploaded files on restart,
 * while the database survives. The bucket holds only these PDFs; the CourseFile
 * record points at its GridFS file, and the extracted pages/sections stay in
 * their own collections. Uploads still arrive as temp files (multer) and are
 * deleted right after they are streamed into GridFS.
 */

const BUCKET_NAME = 'course_pdfs';
const FILES_COLLECTION = `${BUCKET_NAME}.files`;

function bucket() {
  const db = mongoose.connection.db;
  if (!db) throw new Error('Database is not connected');
  return new mongoose.mongo.GridFSBucket(db, { bucketName: BUCKET_NAME });
}

/** Stream a temp file into GridFS. Returns the GridFS file id. */
function storePdf({ fileId, userId, filename, sourcePath, contentHash }) {
  return new Promise((resolve, reject) => {
    let done = false;
    const finish = (err, id) => {
      if (done) return;
      done = true;
      if (err) reject(err);
      else resolve(id);
    };
    let upload;
    try {
      upload = bucket().openUploadStream(filename, {
        contentType: 'application/pdf',
        metadata: { user_id: String(userId), file_id: String(fileId), stored_name: filename, content_hash: contentHash || null },
      });
    } catch (e) {
      reject(e);
      return;
    }
    upload.on('error', (e) => finish(e));
    upload.on('finish', () => finish(null, upload.id));
    const read = fs.createReadStream(sourcePath);
    read.on('error', (e) => {
      upload.abort().catch(() => {});
      finish(e);
    });
    read.pipe(upload);
  });
}

/** The GridFS file for a CourseFile id, or null when its bytes are not stored. */
async function findPdf(fileId) {
  const doc = await bucket().find({ 'metadata.file_id': String(fileId) }).next();
  return doc || null;
}

/**
 * Open a byte range of a stored PDF. `end` is exclusive (HTTP Range `end` + 1),
 * so the bytes read are exactly [start, end).
 */
function openPdfStream(gridfsId, { start = 0, end = null } = {}) {
  const options = { start };
  if (end != null) options.end = end;
  return bucket().openDownloadStream(gridfsId, options);
}

/** Whole PDF bytes (the worker reads a file fully, as it did from disk). */
async function readPdfBuffer(fileId) {
  const doc = await findPdf(fileId);
  if (!doc) {
    throw new AppError(404, 'COURSE_PDF_MISSING', 'The PDF file is no longer stored. Upload it again.');
  }
  const chunks = [];
  const stream = bucket().openDownloadStream(doc._id);
  for await (const chunk of stream) chunks.push(chunk);
  return Buffer.concat(chunks);
}

/** Delete a CourseFile's bytes. True when something was deleted. */
async function deletePdf(fileId) {
  const doc = await findPdf(fileId);
  if (!doc) return false;
  await bucket().delete(doc._id);
  return true;
}

/** Delete by GridFS id (replacing a file's bytes). Never throws for a missing file. */
async function deletePdfById(gridfsId) {
  try {
    await bucket().delete(gridfsId);
  } catch (e) {
    if (e.code !== 'FileNotFound' && e.codeName !== 'NoSuchFile') throw e;
  }
}

/** Total bytes held in the bucket, across every student: the quota's measure. */
async function storedBytesTotal() {
  const db = mongoose.connection.db;
  if (!db) throw new Error('Database is not connected');
  const rows = await db
    .collection(FILES_COLLECTION)
    .aggregate([{ $group: { _id: null, total: { $sum: '$length' } } }])
    .toArray();
  return rows[0]?.total || 0;
}

module.exports = { BUCKET_NAME, storePdf, findPdf, openPdfStream, readPdfBuffer, deletePdf, deletePdfById, storedBytesTotal };
