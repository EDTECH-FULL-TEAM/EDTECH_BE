'use strict';

/**
 * Downloads the neural Bengali voice used by the book "video lessons" (GET /api/v1/books/voice):
 * Coqui VITS Bengali female (author @mobassir94, Apache-2.0), as packaged for sherpa-onnx by the k2-fsa project.
 * Without it the server falls back to the eSpeak NG voice.
 *
 *   npm run setup:voice
 *
 * Needs `tar` with bzip2 support (Windows 10+ and Linux have it).
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const NAME = 'vits-coqui-bn-custom_female';
const URL = `https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/${NAME}.tar.bz2`;
const DEST = process.env.TTS_MODEL_DIR || path.join(__dirname, '../models/tts', NAME);

async function main() {
  if (fs.existsSync(path.join(DEST, 'model.onnx'))) {
    console.log(`Voice model already in ${DEST}`);
    return;
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'voice-'));
  const archive = path.join(tmp, `${NAME}.tar.bz2`);
  console.log(`Downloading ${URL} (about 108 MB)…`);
  const res = await fetch(URL, { headers: { 'User-Agent': 'EdtechVoiceSetup/1.0' } });
  if (!res.ok) throw new Error(`download failed: HTTP ${res.status}`);
  fs.writeFileSync(archive, Buffer.from(await res.arrayBuffer()));
  execFileSync('tar', ['-xjf', archive, '-C', tmp], { stdio: 'inherit' });
  fs.mkdirSync(DEST, { recursive: true });
  for (const f of ['model.onnx', 'tokens.txt', 'config.json']) fs.copyFileSync(path.join(tmp, NAME, f), path.join(DEST, f));
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Voice model ready in ${DEST}. Restart the backend.`);
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
