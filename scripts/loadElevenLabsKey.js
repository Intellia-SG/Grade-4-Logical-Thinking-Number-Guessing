import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, '..');
export const ENV_LOCAL_PATH = path.join(ROOT_DIR, '.env.local');

/**
 * Loads ELEVENLABS_API_KEY from .env.local via dotenv without printing or exposing it.
 */
export function loadElevenLabsKey() {
  if (fs.existsSync(ENV_LOCAL_PATH)) {
    dotenv.config({ path: ENV_LOCAL_PATH, quiet: true });
  }
  const key = String(process.env.ELEVENLABS_API_KEY || '').trim();
  if (!key || key === 'your_actual_api_key') {
    return '';
  }
  return key;
}

const isDirectCli = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isDirectCli && process.argv.includes('--check')) {
  const key = loadElevenLabsKey();
  if (key) {
    console.log(`ELEVENLABS_API_KEY detected from .env.local (length: ${key.length}).`);
    process.exit(0);
  } else {
    console.error('ELEVENLABS_API_KEY not found or still placeholder in .env.local.');
    process.exit(1);
  }
}
