'use strict';

// The lesson voice: Bengali lesson text → MP3 (eSpeak NG in a worker), cached on disk.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const cacheDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tts-'));
process.env.TTS_CACHE_DIR = cacheDir;

const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const tts = require('../src/services/tts');

let server;
let root;
let mongod;
// The app answers 503 until the database is up, so the route test needs one (it does not use it).
test.before(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri('tts_test'));
  server = createApp().listen(0);
  root = `http://127.0.0.1:${server.address().port}/api/v1/books/voice`;
});
test.after(async () => {
  server?.close();
  await tts.close();
  await mongoose.disconnect();
  await mongod?.stop();
  fs.rmSync(cacheDir, { recursive: true, force: true });
});

test('cleanText drops markup, joins spaces and caps the length', () => {
  assert.equal(tts.cleanText('  **বাজেট**   শব্দটি\nনেই।  '), 'বাজেট শব্দটি নেই।');
  assert.equal(tts.cleanText('ক'.repeat(500)).length, tts.MAX_CHARS);
});

test('a Bengali line comes back as an MP3 and is kept on disk for the next request', async () => {
  const url = `${root}?text=${encodeURIComponent('বাজেট শব্দটি সংবিধানে নেই।')}`;
  const first = await fetch(url);
  assert.equal(first.status, 200);
  assert.equal(first.headers.get('content-type'), 'audio/mpeg');
  assert.match(first.headers.get('cache-control'), /immutable/);
  const bytes = Buffer.from(await first.arrayBuffer());
  assert.ok(bytes.length > 2000, `mp3 too small: ${bytes.length}`);
  // MP3 frame sync (0xFFE…) at the start: LAME writes no ID3 tag here.
  assert.equal(bytes[0], 0xff);
  assert.equal(bytes[1] & 0xe0, 0xe0);

  const files = fs.readdirSync(cacheDir, { recursive: true }).filter((f) => String(f).endsWith('.mp3'));
  assert.equal(files.length, 1);
  const again = Buffer.from(await (await fetch(url)).arrayBuffer());
  assert.deepEqual(again, bytes);
});

test('text that is not Bengali, empty or too long is refused', async () => {
  for (const text of ['hello world', '', 'ক'.repeat(tts.MAX_CHARS + 1)]) {
    const res = await fetch(`${root}?text=${encodeURIComponent(text)}`);
    assert.equal(res.status, 400, text.slice(0, 20));
  }
  assert.equal((await fetch(root)).status, 400);
});

test('lesson text is made speakable for the neural voice: numbers in words, glosses dropped', () => {
  const { speakable } = require('../src/services/ttsText');
  assert.equal(speakable('ভারত স্বাধীন হয় ১৯৪৭ সালের ১৫ আগস্ট।'), 'ভারত স্বাধীন হয় উনিশশো সাতচল্লিশ সালের পনেরো আগস্ট।');
  assert.equal(speakable('হার ৭৪.০৪% (literacy rate)'), 'হার চুয়াত্তর দশমিক শূন্য চার শতাংশ।');
  assert.equal(speakable('জনসংখ্যা ১,২১,০৮৫; ৪র্থ ও ১০ম'), 'জনসংখ্যা এক লক্ষ একুশ হাজার পঁচাশি, চতুর্থ ও দশম।');
  assert.equal(speakable('RBI ১৯৫০–৫১'), 'আর বি আই উনিশশো পঞ্চাশ থেকে একান্ন।');
});

test('wait=0 never makes the player wait: 202 while a new line is made, then the MP3', async () => {
  const url = `${root}?text=${encodeURIComponent('অণুজীব খুব ছোট।')}&v=n1&wait=0`;
  const first = await fetch(url);
  assert.equal(first.status, 202);
  assert.equal(first.headers.get('cache-control'), 'no-store');
  let res;
  for (let k = 0; k < 120; k += 1) {
    await new Promise((r) => setTimeout(r, 500));
    res = await fetch(url);
    if (res.status === 200) break;
  }
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('content-type'), 'audio/mpeg');
});
