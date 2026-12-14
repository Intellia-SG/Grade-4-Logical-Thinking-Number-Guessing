/**
 * Shared ElevenLabs synthesis runner for all Grade 4 audio scripts.
 * - Loads ELEVENLABS_API_KEY strictly from .env.local via loadElevenLabsKey()
 * - Never prints or logs the API key
 * - Validates MP3 headers (ID3 / MPEG frame sync) and minimum file size
 * - Deduplicates identical text+style synthesis within a run
 * - Retries transient/rate-limit errors with exponential backoff and >= 500ms delay
 * - Fails loudly on missing/failed assets (never silently skips)
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT_DIR, loadElevenLabsKey } from './loadElevenLabsKey.js';

export const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
export const MODEL_ID = 'eleven_multilingual_v2';
const MIN_DELAY_MS = 500;
const MAX_RETRIES = 3;

export const STYLE_SETTINGS = {
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  answer: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  explanation: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  python: { stability: 0.22, similarity_boost: 0.58, style: 0.45, use_speaker_boost: true },
  correct: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  incorrect: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  partial: { stability: 0.18, similarity_boost: 0.52, style: 0.58, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  achievement: { stability: 0.14, similarity_boost: 0.48, style: 0.70, use_speaker_boost: true },
  completion: { stability: 0.14, similarity_boost: 0.48, style: 0.70, use_speaker_boost: true },
  hint: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  story: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  story_dialogue: { stability: 0.16, similarity_boost: 0.50, style: 0.62, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  game: { stability: 0.16, similarity_boost: 0.50, style: 0.62, use_speaker_boost: true },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function sha256Short(text) {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex').slice(0, 10);
}

export function isValidMp3Buffer(buf) {
  if (!buf || buf.length < 512) return false;
  const isId3 = buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33;
  const isMpegSync = buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
  return isId3 || isMpegSync;
}

export function isValidExistingMp3(filePath) {
  try {
    if (!fs.existsSync(filePath)) return false;
    return isValidMp3Buffer(fs.readFileSync(filePath));
  } catch {
    return false;
  }
}

async function synthesizeWithRetry(apiKey, ttsText, category) {
  const voiceSettings = STYLE_SETTINGS[category] || STYLE_SETTINGS.question;
  let attempt = 0;

  while (attempt <= MAX_RETRIES) {
    try {
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`,
        {
          method: 'POST',
          headers: {
            'xi-api-key': apiKey,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg',
          },
          body: JSON.stringify({
            text: ttsText,
            model_id: MODEL_ID,
            voice_settings: voiceSettings,
          }),
        }
      );

      if (response.ok) {
        const buf = Buffer.from(await response.arrayBuffer());
        if (!isValidMp3Buffer(buf)) {
          throw new Error('Received invalid or empty MP3 payload from ElevenLabs.');
        }
        return buf;
      }

      const status = response.status;
      const errBody = await response.text();
      if (status === 401 || status === 403) {
        const isQuota = errBody.includes('quota_exceeded');
        const err = new Error(
          isQuota
            ? 'ElevenLabs quota_exceeded (0 credits remaining). Top up or update ELEVENLABS_API_KEY in .env.local.'
            : `ElevenLabs authentication failed (HTTP ${status}). Check ELEVENLABS_API_KEY in .env.local.`
        );
        err.fatal = true;
        err.isQuota = isQuota;
        throw err;
      }

      if (attempt === MAX_RETRIES) {
        throw new Error(`HTTP ${status}: ${errBody.slice(0, 180)}`);
      }
      await sleep(1000 * Math.pow(2, attempt));
    } catch (err) {
      if (err.fatal || attempt === MAX_RETRIES) throw err;
      await sleep(1000 * Math.pow(2, attempt));
    }
    attempt++;
  }
  throw new Error('Exhausted synthesis retries');
}

export function parseCliOptions(argv = process.argv) {
  const check = argv.includes('--check');
  const force = argv.includes('--force');
  const onlyArg = argv.find((a) => a.startsWith('--only='));
  const onlyIds = onlyArg
    ? new Set(
        onlyArg
          .slice('--only='.length)
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      )
    : null;
  return { check, force, onlyIds };
}

export async function runAudioBatch({ label, items, mapPath, mapExportName, resolverName }) {
  const { check, force, onlyIds } = parseCliOptions();
  const apiKey = loadElevenLabsKey();
  if (!apiKey) {
    console.error(`[${label}] Error: ELEVENLABS_API_KEY is missing in .env.local.`);
    process.exit(1);
  }

  const targetItems = onlyIds ? items.filter((i) => onlyIds.has(i.id)) : items;
  if (check) {
    console.log(`[${label}] API key detected (length: ${apiKey.length}). Ready for ${targetItems.length} asset(s).`);
    return { checked: true, total: targetItems.length, generated: 0, skipped: 0, failed: [], results: [] };
  }

  let generated = 0;
  let skipped = 0;
  let reused = 0;
  let fatalStopError = null;
  const failed = [];
  const seenTextToPath = new Map();
  const results = [];

  console.log(`\n[${label}] Processing ${targetItems.length} item(s)...`);

  for (let i = 0; i < targetItems.length; i++) {
    const item = targetItems[i];
    const progress = `[${i + 1}/${targetItems.length}]`;
    const diskPath = path.join(ROOT_DIR, 'public', item.filePath.replace(/^\//, ''));
    const hash = sha256Short(`${item.category}::${item.text}`);
    const dedupeKey = `${item.category}::${item.ttsText}`;

    if (seenTextToPath.has(dedupeKey)) {
      const reusedPublicPath = seenTextToPath.get(dedupeKey);
      const reusedDiskPath = path.join(ROOT_DIR, 'public', reusedPublicPath.replace(/^\//, ''));
      if (isValidExistingMp3(reusedDiskPath)) {
        reused++;
        results.push({ ...item, filePath: reusedPublicPath, diskPath: reusedDiskPath, hash, status: 'reused' });
        console.log(`${progress} Reused asset for ${item.id} -> ${reusedPublicPath}`);
        continue;
      }
    }

    fs.mkdirSync(path.dirname(diskPath), { recursive: true });

    if (!force && isValidExistingMp3(diskPath)) {
      skipped++;
      seenTextToPath.set(dedupeKey, item.filePath);
      results.push({ ...item, diskPath, hash, status: 'cached' });
      console.log(`${progress} Skipped (valid cache): ${item.filePath}`);
      continue;
    }

    if (fatalStopError) {
      failed.push({ id: item.id, filePath: item.filePath, reason: fatalStopError });
      results.push({ ...item, diskPath, hash, status: 'failed' });
      continue;
    }

    try {
      const mp3Buffer = await synthesizeWithRetry(apiKey, item.ttsText, item.category);
      fs.writeFileSync(diskPath, mp3Buffer);
      generated++;
      seenTextToPath.set(dedupeKey, item.filePath);
      results.push({ ...item, diskPath, hash, status: 'generated' });
      console.log(`${progress} Generated: ${item.filePath} (${mp3Buffer.length} bytes)`);
    } catch (err) {
      console.error(`${progress} FAILED (${item.id}): ${err.message}`);
      failed.push({ id: item.id, filePath: item.filePath, reason: err.message });
      results.push({ ...item, diskPath, hash, status: 'failed' });
      if (err.fatal) {
        fatalStopError = err.message;
      }
    }

    if (!fatalStopError && i < targetItems.length - 1) {
      await sleep(MIN_DELAY_MS);
    }
  }

  // Only map verified existing MP3s on disk (if --only was used, merge with all valid existing items)
  const validItems = items
    .map((item) => {
      const diskPath = path.join(ROOT_DIR, 'public', item.filePath.replace(/^\//, ''));
      return { ...item, diskPath, hash: sha256Short(`${item.category}::${item.text}`) };
    })
    .filter((item) => isValidExistingMp3(item.diskPath));

  writeAudioMapFile({ mapPath, mapExportName, resolverName, entries: validItems });

  console.log(`[${label}] Summary -> Total: ${targetItems.length} | Generated: ${generated} | Cached: ${skipped} | Reused: ${reused} | Failed: ${failed.length}`);
  if (failed.length > 0) {
    process.exitCode = 1;
  }

  return {
    checked: false,
    total: targetItems.length,
    generated,
    skipped,
    reused,
    failed,
    results,
  };
}

function writeAudioMapFile({ mapPath, mapExportName, resolverName, entries }) {
  const byId = {};
  const byText = {};

  for (const e of entries) {
    byId[e.id] = {
      id: e.id,
      category: e.category,
      text: e.text,
      ttsText: e.ttsText,
      file: e.filePath,
      hash: e.hash,
    };
    byText[e.text] = {
      id: e.id,
      category: e.category,
      file: e.filePath,
    };
  }

  const byTextExport = `${mapExportName}ByText`;
  const content = `/* Auto-generated — DO NOT EDIT MANUALLY */

export const ${mapExportName} = ${JSON.stringify(byId, null, 2)};

export const ${byTextExport} = ${JSON.stringify(byText, null, 2)};

export function ${resolverName}(idOrText) {
  if (!idOrText) return null;
  if (${mapExportName}[idOrText]) return ${mapExportName}[idOrText];
  const key = String(idOrText).trim();
  if (${byTextExport}[key]) {
    return { text: key, ...${byTextExport}[key] };
  }
  return null;
}
`;

  fs.mkdirSync(path.dirname(mapPath), { recursive: true });
  fs.writeFileSync(mapPath, content, 'utf8');
}
