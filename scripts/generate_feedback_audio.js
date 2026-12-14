/**
 * Generates MP3 audio for all feedback messages (correct, incorrect, partial, completion, simulation).
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { FEEDBACK_INVENTORY } from '../src/utils/feedbackInventory.js';
import { ROOT_DIR } from './loadElevenLabsKey.js';
import { runAudioBatch } from './audioSynthRunner.js';

export function runFeedbackAudio() {
  return runAudioBatch({
    label: 'feedback',
    items: FEEDBACK_INVENTORY,
    mapPath: path.join(ROOT_DIR, 'src', 'utils', 'feedbackAudioMap.js'),
    mapExportName: 'feedbackAudioMap',
    resolverName: 'resolveFeedbackAudio',
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runFeedbackAudio().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
