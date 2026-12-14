/**
 * Generates MP3 audio for all unique questions (Wonder, Practice 10 Worlds, Reflect).
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { QUESTION_INVENTORY } from '../src/utils/questionInventory.js';
import { ROOT_DIR } from './loadElevenLabsKey.js';
import { runAudioBatch } from './audioSynthRunner.js';

export function runQuestionAudio() {
  return runAudioBatch({
    label: 'questions',
    items: QUESTION_INVENTORY,
    mapPath: path.join(ROOT_DIR, 'src', 'utils', 'questionAudioMap.js'),
    mapExportName: 'questionAudioMap',
    resolverName: 'resolveQuestionAudio',
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runQuestionAudio().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
