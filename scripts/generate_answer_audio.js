/**
 * Generates MP3 audio for Answers, Explanations, and Python Concepts.
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ANSWER_INVENTORY } from '../src/utils/answerInventory.js';
import { ROOT_DIR } from './loadElevenLabsKey.js';
import { runAudioBatch } from './audioSynthRunner.js';

export function runAnswerAudio() {
  return runAudioBatch({
    label: 'answers+explanations+python',
    items: ANSWER_INVENTORY,
    mapPath: path.join(ROOT_DIR, 'src', 'utils', 'answerAudioMap.js'),
    mapExportName: 'answerAudioMap',
    resolverName: 'resolveAnswerAudio',
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runAnswerAudio().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
