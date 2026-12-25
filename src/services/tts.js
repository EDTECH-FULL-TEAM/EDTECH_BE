'use strict';

/**
 * Bengali voice for the book "video lesson", the same in every browser. One line of lesson text becomes an MP3, made
 * once and kept on disk (keyed by a hash of the engine and the text), so later plays are a file read.
 *
 * Voice: a neural Bengali female voice (Coqui VITS, Apache-2.0, run with sherpa-onnx) when its model has been
 * downloaded (`npm run setup:voice`); otherwise eSpeak NG (robotic but clear) in a worker thread.
 */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { Worker } = require('worker_threads');

const { speakable } = require('./ttsText');

const MODEL_DIR = process.env.TTS_MODEL_DIR || path.join(__dirname, '../../models/tts/vits-coqui-bn-custom_female');
const HAS_MODEL = process.env.TTS_ENGINE !== 'espeak' && fs.existsSync(path.join(MODEL_DIR, 'model.onnx'));
// Part of the cache key: change it when the voice or its settings change.
const ENGINE = HAS_MODEL ? 'coqui-bn-f-1.0-48k-v1' : 'espeak-bn-145-40k-v1';
const CACHE_DIR = process.env.TTS_CACHE_DIR || path.join(__dirname, '../../cache/tts');
const MAX_CHARS = 400;
const TIMEOUT_MS = HAS_MODEL ? 90_000 : 20_000;
const SPEED = Number(process.env.TTS_SPEED) || 1.0;
const KBPS = 48;

/* ---------- neural voice (sherpa-onnx, native, async) ---------- */

let neural = null; // Promise<{ tts, allowed }>
let queue = Promise.resolve(); // one line at a time: each already uses every CPU thread

function getNeural() {
  if (!neural) {
    neural = (async () => {
      const sherpa = require('sherpa-onnx-node');
      const tts = await sherpa.OfflineTts.createAsync({
        model: {
          vits: { model: path.join(MODEL_DIR, 'model.onnx'), tokens: path.join(MODEL_DIR, 'tokens.txt') },
          numThreads: Number(process.env.TTS_THREADS) || Math.min(4, require('os').cpus().length),
          debug: 0,
          provider: 'cpu',
        },
        maxNumSentences: 1,
      });
      const tokens = fs.readFileSync(path.join(MODEL_DIR, 'tokens.txt'), 'utf8').split(/\r?\n/);
      const allowed = new Set(tokens.map((l) => l.replace(/\s\d+$/, '')).filter((t) => [...t].length === 1));
      return { tts, allowed };
    })();
    neural.catch(() => {
      neural = null;
    });
  }
  return neural;
}

/** Float samples (-1..1) → MP3. */
let lame = null; // the package's CommonJS build only sets a global, so load its ES module
async function encodeMp3(samples, rate) {
  lame ||= import('@breezystack/lamejs');
  const { Mp3Encoder } = await lame;
  const pcm = new Int16Array(samples.length);
  for (let i = 0; i < samples.length; i += 1) pcm[i] = Math.max(-32768, Math.min(32767, Math.round(samples[i] * 32767)));
  const enc = new Mp3Encoder(1, rate, KBPS);
  const parts = [];
  for (let i = 0; i < pcm.length; i += 1152) {
    const b = enc.encodeBuffer(pcm.subarray(i, i + 1152));
    if (b.length) parts.push(Buffer.from(b));
  }
  parts.push(Buffer.from(enc.flush()));
  return Buffer.concat(parts);
}

function synthesizeNeural(text) {
  const run = queue.then(async () => {
    const { tts, allowed } = await getNeural();
    const spoken = speakable(text, allowed);
    if (!spoken) throw new Error('nothing to say');
    const audio = await tts.generateAsync({ text: spoken, sid: 0, speed: SPEED });
    return encodeMp3(audio.samples, audio.sampleRate);
  });
  queue = run.catch(() => {});
  return run;
}

/** A request waits at most TIMEOUT_MS; the line is still finished and kept on disk for the next request. */
function withTimeout(promise) {
  let timer;
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('tts timeout')), TIMEOUT_MS);
    }),
  ]).finally(() => clearTimeout(timer));
}

/* ---------- eSpeak NG fallback (WebAssembly in a worker) ---------- */

let worker = null;
let seq = 0;
const pending = new Map();
const inflight = new Map(); // key → promise, so two students asking for one line make it once

function getWorker() {
  if (worker) return worker;
  worker = new Worker(path.join(__dirname, 'tts.worker.mjs'));
  worker.unref();
  worker.on('message', ({ id, mp3, error }) => {
    const p = pending.get(id);
    if (!p) return;
    pending.delete(id);
    clearTimeout(p.timer);
    if (error) p.reject(new Error(error));
    else p.resolve(Buffer.from(mp3));
  });
  const fail = (err) => {
    for (const p of pending.values()) {
      clearTimeout(p.timer);
      p.reject(err);
    }
    pending.clear();
    worker = null;
  };
  worker.on('error', fail);
  worker.on('exit', (code) => code !== 0 && fail(new Error(`tts worker exited ${code}`)));
  return worker;
}

function synthesizeEspeak(text) {
  return new Promise((resolve, reject) => {
    const id = ++seq;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error('tts timeout'));
    }, TIMEOUT_MS);
    pending.set(id, { resolve, reject, timer });
    getWorker().postMessage({ id, text });
  });
}

/** Lesson text as it should be spoken: markup and extra spaces removed, length capped. */
function cleanText(text) {
  return String(text || '')
    .replace(/\*\*|__|`/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_CHARS);
}

const keyOf = (text) => crypto.createHash('sha1').update(`${ENGINE}\n${text}`).digest('hex');

/** MP3 bytes for one line of Bengali lesson text, from the disk cache or made now. */
async function lineAudio(raw) {
  const text = cleanText(raw);
  if (!text) throw new Error('empty text');
  const key = keyOf(text);
  const file = path.join(CACHE_DIR, key.slice(0, 2), `${key}.mp3`);
  try {
    return await fs.promises.readFile(file);
  } catch {
    // not cached yet
  }
  if (!inflight.has(key)) {
    inflight.set(
      key,
      (HAS_MODEL ? synthesizeNeural(text) : synthesizeEspeak(text))
        .then(async (mp3) => {
          await fs.promises.mkdir(path.dirname(file), { recursive: true });
          await fs.promises.writeFile(file, mp3);
          return mp3;
        })
        .finally(() => inflight.delete(key)),
    );
  }
  return HAS_MODEL ? withTimeout(inflight.get(key)) : inflight.get(key);
}

const fileOf = (text) => {
  const key = keyOf(text);
  return path.join(CACHE_DIR, key.slice(0, 2), `${key}.mp3`);
};

/** The line's MP3 when it is already made; otherwise null, and it starts being made in the background. */
async function readyAudio(raw) {
  const text = cleanText(raw);
  if (!text) throw new Error('empty text');
  try {
    return await fs.promises.readFile(fileOf(text));
  } catch {
    lineAudio(text).catch(() => {});
    return null;
  }
}

/** Stops the worker (tests, shutdown). The next request starts a new one. */
async function close() {
  const w = worker;
  worker = null;
  if (w) await w.terminate();
}

module.exports = { lineAudio, readyAudio, cleanText, close, MAX_CHARS, ENGINE, HAS_MODEL, keyOf, CACHE_DIR };
