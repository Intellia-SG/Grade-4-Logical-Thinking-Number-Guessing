/**
 * Generates MP3 audio for all deduplicated hints (Wonder, Simulation, Practice, Reflect).
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { HINT_INVENTORY } from '../src/utils/hintInventory.js';
import { ROOT_DIR } from './loadElevenLabsKey.js';
import { runAudioBatch } from './audioSynthRunner.js';

export function runHintAudio() {
  return runAudioBatch({
    label: 'hints',
    items: HINT_INVENTORY,
    mapPath: path.join(ROOT_DIR, 'src', 'utils', 'hintAudioMap.js'),
    mapExportName: 'hintAudioMap',
    resolverName: 'resolveHintAudio',
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runHintAudio().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
