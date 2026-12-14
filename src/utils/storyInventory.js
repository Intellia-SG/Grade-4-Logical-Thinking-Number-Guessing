import {
  STATION_1_ACTIVITIES,
  STATION_2_ACTIVITIES,
  STATION_3_ACTIVITIES,
} from '../data/simulationData.js';
import { STORY_SLIDES } from '../data/storyData.js';
import { formatCodeForSpeech } from './ttsTextFormatter.js';

export const GAME_AUDIO_LINES = [
  {
    id: 'game_intro',
    text: 'I picked a secret number from 1 to 10! Tap a number button to guess!',
  },
  {
    id: 'game_new_round',
    text: 'New secret number picked! Tap a number from 1 to 10!',
  },
  {
    id: 'game_enter_guess',
    text: 'Good try! Pick a number from 1 to 10.',
  },
  {
    id: 'game_too_high',
    text: 'Too high! Try a smaller number.',
  },
  {
    id: 'game_too_low',
    text: 'Too low! Try a bigger number.',
  },
  {
    id: 'game_correct',
    text: 'Amazing! You found the number!',
  },
  {
    id: 'game_play_again',
    text: 'Want to play again? Tap Play Again for a new secret number!',
  },
];

function sItem(id, category, subFolder, text) {
  const cleanText = String(text).trim();
  const fileName = `${id}.mp3`;
  return {
    id,
    category,
    subFolder,
    text: cleanText,
    ttsText: formatCodeForSpeech(cleanText),
    fileName,
    filePath: `/assets/audio/${subFolder}/${fileName}`,
  };
}

export const STORY_AND_INSTRUCTION_INVENTORY = [
  // Story narration + Maya/Byte dialogue (story/)
  ...STORY_SLIDES.map((s) =>
    sItem(`story_${s.id}_narration`, 'story', 'story', s.body)
  ),
  ...STORY_SLIDES.map((s) =>
    sItem(`story_${s.id}_dialogue`, 'story_dialogue', 'story', s.bubble)
  ),

  // Simulation instructions (instructions/)
  sItem('inst_sim_1a', 'instruction', 'instructions', STATION_1_ACTIVITIES.act1A.desc),
  sItem('inst_sim_1b', 'instruction', 'instructions', STATION_1_ACTIVITIES.act1B.desc),
  sItem('inst_sim_1c', 'instruction', 'instructions', STATION_1_ACTIVITIES.act1C.desc),
  sItem('inst_sim_2a', 'instruction', 'instructions', STATION_2_ACTIVITIES.act2A.desc),
  sItem('inst_sim_2b', 'instruction', 'instructions', STATION_2_ACTIVITIES.act2B.desc),
  sItem('inst_sim_2c', 'instruction', 'instructions', STATION_2_ACTIVITIES.act2C.desc),
  sItem('inst_sim_3a', 'instruction', 'instructions', STATION_3_ACTIVITIES.act3A.desc),
  sItem('inst_sim_3b', 'instruction', 'instructions', STATION_3_ACTIVITIES.act3B.desc),
  sItem('inst_sim_3c', 'instruction', 'instructions', STATION_3_ACTIVITIES.act3C.desc),

  // Number Guessing Game audio (game/)
  ...GAME_AUDIO_LINES.map((g) => sItem(g.id, 'game', 'game', g.text)),
];
