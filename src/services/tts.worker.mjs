// Worker thread for the Bengali lesson voice: eSpeak NG (WebAssembly) reads one line into a WAV, which is encoded to
// a small MP3. Runs off the main thread because one line takes a second or two of CPU.
import { parentPort } from 'node:worker_threads';
import ESpeakNg from 'espeak-ng';
import { Mp3Encoder } from '@breezystack/lamejs';

const VOICE = 'bn';
const SPEED = '145'; // words per minute; a little slower than eSpeak's default 175, for learners
const KBPS = 40;

/** WAV bytes → { rate, pcm } (mono 16-bit, as eSpeak writes it). */
function readWav(wav) {
  const dv = new DataView(wav.buffer, wav.byteOffset, wav.byteLength);
  const rate = dv.getUint32(24, true);
  let off = 12;
  while (off + 8 <= wav.length) {
    const id = String.fromCharCode(wav[off], wav[off + 1], wav[off + 2], wav[off + 3]);
    const size = dv.getUint32(off + 4, true);
    if (id === 'data') return { rate, pcm: new Int16Array(wav.buffer.slice(wav.byteOffset + off + 8, wav.byteOffset + off + 8 + size)) };
    off += 8 + size;
  }
  throw new Error('eSpeak wrote no audio');
}

async function speak(text) {
  // The text goes in through a file in eSpeak's memory file system, never as an argument, so it cannot be read as
  // a command-line option.
  const es = await ESpeakNg({
    arguments: ['-v', VOICE, '-s', SPEED, '-w', 'out.wav', '-f', 'in.txt'],
    preRun: [(m) => m.FS.writeFile('in.txt', text)],
    print: () => {},
    printErr: () => {},
  });
  const { rate, pcm } = readWav(es.FS.readFile('out.wav'));
  const enc = new Mp3Encoder(1, rate, KBPS);
  const parts = [];
  for (let i = 0; i < pcm.length; i += 1152) {
    const b = enc.encodeBuffer(pcm.subarray(i, i + 1152));
    if (b.length) parts.push(Buffer.from(b));
  }
  parts.push(Buffer.from(enc.flush()));
  return Buffer.concat(parts);
}

parentPort.on('message', async ({ id, text }) => {
  try {
    const mp3 = await speak(text);
    parentPort.postMessage({ id, mp3 }, [mp3.buffer]);
  } catch (e) {
    parentPort.postMessage({ id, error: e.message || String(e) });
  }
});
