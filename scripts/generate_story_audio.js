/**
 * Generates MP3 audio for Story slides (narration + dialogue), Simulation instructions, and Number Guessing Game.
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { STORY_AND_INSTRUCTION_INVENTORY } from '../src/utils/storyInventory.js';
import { ROOT_DIR } from './loadElevenLabsKey.js';
import { runAudioBatch } from './audioSynthRunner.js';

export function runStoryAudio() {
  return runAudioBatch({
    label: 'story+instructions+game',
    items: STORY_AND_INSTRUCTION_INVENTORY,
    mapPath: path.join(ROOT_DIR, 'src', 'utils', 'storyAudioMap.js'),
    mapExportName: 'storyAudioMap',
    resolverName: 'resolveStoryAudio',
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runStoryAudio().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
