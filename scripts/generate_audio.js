/**
 * Offline ElevenLabs Static MP3 Generator for The Logic Detective (Grade 4)
 * Reads ELEVENLABS_API_KEY strictly from .env.local via dotenv.
 *
 * Usage:
 *   node scripts/generate_audio.js
 *   node scripts/generate_audio.js --check
 */

import fs from 'node:fs';
import path from 'node:path';
import { AUDIO_PHRASES } from '../src/data/audioMap.js';
import { ROOT_DIR, loadElevenLabsKey } from './loadElevenLabsKey.js';

const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'assets', 'audio');
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const MODEL_ID = 'eleven_multilingual_v2';

const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const apiKey = loadElevenLabsKey();
  if (!apiKey) {
    console.error('Error: ELEVENLABS_API_KEY not found in .env.local.');
    process.exit(1);
  }

  if (process.argv.includes('--check')) {
    console.log(`[generate_audio] API key detected (length: ${apiKey.length}). Ready for ${AUDIO_PHRASES.length} phrases.`);
    return;
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  console.log(`Generating ${AUDIO_PHRASES.length} narration assets using Alice (${VOICE_ID})...`);

  for (const phrase of AUDIO_PHRASES) {
    const fileName = path.basename(phrase.file);
    const outPath = path.join(OUTPUT_DIR, fileName);
    const voiceSettings = STYLE_SETTINGS[phrase.style] || STYLE_SETTINGS.statement;

    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text: phrase.ttsText || phrase.text,
        model_id: MODEL_ID,
        voice_settings: voiceSettings,
      }),
    });

    if (!response.ok) {
      console.error(`Failed [${phrase.key}]: HTTP ${response.status}`);
      continue;
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    fs.writeFileSync(outPath, buffer);
    console.log(`Saved ${fileName} (${buffer.length} bytes)`);
    await sleep(500);
  }

  console.log('Audio generation pass complete.');
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
