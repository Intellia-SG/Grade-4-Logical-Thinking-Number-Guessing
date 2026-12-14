import { formatCodeForSpeech } from './ttsTextFormatter.js';

/**
 * Grade 4 encouraging feedback messages — warm, clear, never discouraging.
 */
export const CORE_FEEDBACK_MESSAGES = {
  // Wonder
  wonder_correct: 'Awesome detective work! You cracked the clue!',
  wonder_wrong: 'Good try! Look closely at the clue and try another choice.',

  // Practice & Boss Battle
  practice_correct: 'Amazing! Great detective thinking!',
  practice_boss_hit: 'Super hit! You solved the Boss clue!',
  practice_wrong: 'Good try! Let us check the explanation and keep going!',
  practice_timeout: "Time's up! Good try — check the clue below.",
  practice_out_of_hearts:
    'Good try! Take a breath, check your clues, and play this world again!',
  practice_try_again: 'Good try! Let us try again!',
  practice_partial_start: 'Good start! Keep going!',
  practice_partial_closer: 'You are getting closer!',
  practice_streak_3: 'Three in a row! Super detective streak!',
  practice_streak_5: 'Five in a row! You think just like a programmer!',
  achievement_xp_milestone: 'XP milestone reached! Keep going, Detective!',
  achievement_boss_victory: 'Boss Challenge conquered! Master Logic Detective badge unlocked!',
  completion_world_completed: 'World cleared! Next world unlocked!',
  completion_station_done: 'Station complete! Byte is proud of you!',
  completion_star_earned: 'You earned another star! Great work, Detective!',

  // Reflect
  reflect_recap_correct: 'Spot on! You remember how logic and Python work!',
  reflect_recap_wrong: 'Good try! Peek at "Important Things We Learned" and try again!',
  reflect_done: 'Congratulations, Detective! You can now think like a programmer!',
};

export const SIM_FEEDBACK_MESSAGES = {
  sim1a_complete: 'Pattern Master! You solved all 3 number patterns!',
  sim1b_complete: 'Clue Master! You used clues to find every secret number!',
  sim1c_complete: 'Order Master! Every number is lined up from smallest to largest!',
  sim2a_complete: 'Step-by-Step Pro! Byte followed your instructions in the exact right order!',
  sim2b_complete: 'Decision Maker! You mastered how if and else choose what to do!',
  sim2c_complete: 'Loop Hero! You saw how a while loop repeats until the goal is reached!',
  sim3a_complete: 'Variable Wizard! You stored a secret number and rolled a random surprise!',
  sim3b_complete: 'Guess Checker! You watched Python check Too High, Too Low, and Correct!',
  sim3c_complete: 'Game Builder! You built the complete Python Number Guessing Game!',
};

function feedbackItem(id, category, subFolder, text) {
  const cleanText = String(text).trim();
  const fileName = `${id}.mp3`;
  return {
    id,
    category,
    subFolder,
    text: cleanText,
    ttsText: formatCodeForSpeech(cleanText),
    fileName,
    filePath: `/assets/audio/feedback/${subFolder}/${fileName}`,
  };
}

export const FEEDBACK_INVENTORY = [
  ...Object.entries(CORE_FEEDBACK_MESSAGES).map(([key, text]) => {
    const category =
      key.includes('wrong') || key.includes('timeout') || key.includes('out_of_hearts') || key.includes('try_again')
        ? 'incorrect'
        : key.includes('partial')
          ? 'partial'
          : key.includes('streak')
            ? 'encouragement'
            : key.startsWith('achievement_')
              ? 'achievement'
              : key.startsWith('completion_') || key === 'reflect_done'
                ? 'completion'
                : 'correct';
    return feedbackItem(key, category, category, text);
  }),
  ...Object.entries(SIM_FEEDBACK_MESSAGES).map(([key, text]) =>
    feedbackItem(key, 'correct', 'simulation', text)
  ),
];
