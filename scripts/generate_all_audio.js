/**
 * Master ElevenLabs Audio Orchestrator & Manifest Generator for Grade 4 Module.
 * Runs question, answer/explanation/python, feedback, hint, and story/instruction/game generators,
 * writes public/assets/audio/manifest.json, checks for duplicate/missing files, and exits non-zero on failures.
 *
 * Usage:
 *   npm run audio:all
 *   node scripts/generate_all_audio.js --check
 */

import fs from 'node:fs';
import path from 'node:path';
import { ROOT_DIR } from './loadElevenLabsKey.js';
import { runQuestionAudio } from './generate_question_audio.js';
import { runAnswerAudio } from './generate_answer_audio.js';
import { runFeedbackAudio } from './generate_feedback_audio.js';
import { runHintAudio } from './generate_hint_audio.js';
import { runStoryAudio } from './generate_story_audio.js';
import { QUESTION_INVENTORY } from '../src/utils/questionInventory.js';
import { ANSWER_INVENTORY } from '../src/utils/answerInventory.js';
import { FEEDBACK_INVENTORY } from '../src/utils/feedbackInventory.js';
import { HINT_INVENTORY } from '../src/utils/hintInventory.js';
import { STORY_AND_INSTRUCTION_INVENTORY } from '../src/utils/storyInventory.js';
import { isValidExistingMp3, parseCliOptions } from './audioSynthRunner.js';

const MANIFEST_PATH = path.join(ROOT_DIR, 'public', 'assets', 'audio', 'manifest.json');

async function main() {
  const { check } = parseCliOptions();
  const fullInventory = [
    ...QUESTION_INVENTORY,
    ...ANSWER_INVENTORY,
    ...FEEDBACK_INVENTORY,
    ...HINT_INVENTORY,
    ...STORY_AND_INSTRUCTION_INVENTORY,
  ];

  // Duplicate filename check
  const seenFiles = new Set();
  const duplicateFiles = [];
  for (const entry of fullInventory) {
    if (seenFiles.has(entry.filePath)) {
      duplicateFiles.push(entry.filePath);
    }
    seenFiles.add(entry.filePath);
  }
  if (duplicateFiles.length > 0) {
    console.error('Duplicate target file paths found:', duplicateFiles);
    process.exit(1);
  }

  const summaries = [
    await runQuestionAudio(),
    await runAnswerAudio(),
    await runFeedbackAudio(),
    await runHintAudio(),
    await runStoryAudio(),
  ];

  const manifestEntries = fullInventory.map((entry) => {
    const diskPath = path.join(ROOT_DIR, 'public', entry.filePath.replace(/^\//, ''));
    const validOnDisk = isValidExistingMp3(diskPath);
    return {
      id: entry.id,
      category: entry.category,
      text: entry.text,
      fileName: entry.fileName,
      filePath: entry.filePath,
      status: validOnDisk ? 'ready' : 'missing',
    };
  });

  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(
    MANIFEST_PATH,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        totalAssets: manifestEntries.length,
        readyCount: manifestEntries.filter((e) => e.status === 'ready').length,
        missingCount: manifestEntries.filter((e) => e.status === 'missing').length,
        entries: manifestEntries,
      },
      null,
      2
    ),
    'utf8'
  );

  const totalFailed = summaries.reduce((acc, s) => acc + (s?.failed?.length || 0), 0);
  const missingCount = manifestEntries.filter((e) => e.status === 'missing').length;

  console.log('\n=== Audio Manifest Summary ===');
  console.log(`Total inventory assets: ${manifestEntries.length}`);
  console.log(`Manifest written: public/assets/audio/manifest.json`);

  if (!check && (totalFailed > 0 || missingCount > 0)) {
    console.error(`Audio generation incomplete: ${totalFailed} failed, ${missingCount} missing on disk.`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
