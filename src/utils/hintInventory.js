import {
  STATION_1_ACTIVITIES,
  STATION_2_ACTIVITIES,
  STATION_3_ACTIVITIES,
} from '../data/simulationData.js';
import { WONDER_QUESTIONS } from '../data/storyData.js';
import { FIXED_PRACTICE_QUESTIONS } from './questionGenerator.js';
import { formatCodeForSpeech } from './ttsTextFormatter.js';

export const REFLECT_HINTS = [
  'A variable is like a labeled box that holds a number, such as secret_number = 7.',
  'if checks a rule once, while a while loop keeps repeating until the condition stops being true!',
];

function hintItem(id, subFolder, text) {
  const cleanText = String(text).trim();
  const fileName = `${id}.mp3`;
  return {
    id,
    category: 'hint',
    subFolder,
    text: cleanText,
    ttsText: formatCodeForSpeech(cleanText),
    fileName,
    filePath: `/assets/audio/hints/${subFolder}/${fileName}`,
  };
}

const rawHints = [
  ...WONDER_QUESTIONS.map((q) => hintItem(`hint_${q.id}`, 'wonder', q.hint)),
  hintItem('hint_sim_1a', 'simulation', STATION_1_ACTIVITIES.act1A.hint),
  hintItem('hint_sim_1b', 'simulation', STATION_1_ACTIVITIES.act1B.hint),
  hintItem('hint_sim_1c', 'simulation', STATION_1_ACTIVITIES.act1C.hint),
  hintItem('hint_sim_2a', 'simulation', STATION_2_ACTIVITIES.act2A.hint),
  hintItem('hint_sim_2b', 'simulation', STATION_2_ACTIVITIES.act2B.hint),
  hintItem('hint_sim_2c', 'simulation', STATION_2_ACTIVITIES.act2C.hint),
  hintItem('hint_sim_3a', 'simulation', STATION_3_ACTIVITIES.act3A.hint),
  hintItem('hint_sim_3b', 'simulation', STATION_3_ACTIVITIES.act3B.hint),
  hintItem('hint_sim_3c', 'simulation', STATION_3_ACTIVITIES.act3C.hint),
  ...FIXED_PRACTICE_QUESTIONS.flatMap((q) =>
    (q.hints || []).map((h, i) => hintItem(`hint_${q.id}_l${i + 1}`, 'practice', h))
  ),
  ...REFLECT_HINTS.map((h, i) => hintItem(`hint_reflect_${i + 1}`, 'reflect', h)),
];

// Deduplicate identical hint texts so shared hints reuse one MP3 file
const seenTexts = new Set();
export const HINT_INVENTORY = rawHints.filter((item) => {
  if (seenTexts.has(item.text)) return false;
  seenTexts.add(item.text);
  return true;
});
