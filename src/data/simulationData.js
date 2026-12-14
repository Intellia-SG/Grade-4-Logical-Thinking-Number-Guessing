/**
 * Structured data for all 3 Simulation Stations × 3 Activities (9 total).
 */

export const STATION_META = [
  {
    id: 1,
    shortTitle: 'Station A: Think Like a Detective',
    subtitle: 'Patterns, clues & ordering',
    audioKey: 'sim_1',
  },
  {
    id: 2,
    shortTitle: 'Station B: Think Like a Computer',
    subtitle: 'Steps, if/else & loops',
    audioKey: 'sim_2',
  },
  {
    id: 3,
    shortTitle: 'Station C: Build the Guessing Game',
    subtitle: 'Variables, check & game code',
    audioKey: 'sim_3',
  },
];

export const STATION_1_ACTIVITIES = {
  act1A: {
    id: '1A',
    title: 'Activity 1: Complete the Pattern',
    desc: 'Look at each number pattern train. Tap the missing number tile to snap it into the glowing car!',
    hint: 'Check how much each jump adds or takes away from one number to the next.',
    rounds: [
      {
        id: 'r1',
        label: 'Round 1 · Jump by +2',
        sequence: [2, 4, 6, null, 10],
        missing: 8,
        choices: [7, 8, 9, 12],
        ruleText: 'Add 2 each step: 6 + 2 = 8!',
      },
      {
        id: 'r2',
        label: 'Round 2 · Jump by +10',
        sequence: [10, 20, null, 40, 50],
        missing: 30,
        choices: [25, 30, 35, 60],
        ruleText: 'Add 10 each step: 20 + 10 = 30!',
      },
      {
        id: 'r3',
        label: 'Round 3 · Rocket Countdown (-2)',
        sequence: [12, 10, 8, null, 4],
        missing: 6,
        choices: [5, 6, 7, 9],
        ruleText: 'Subtract 2 each step: 8 - 2 = 6!',
      },
    ],
  },
  act1B: {
    id: '1B',
    title: 'Activity 2: Follow the Clues',
    desc: 'Use the clues to cross out wrong numbers on the 1 to 10 board, then tap the ONE mystery number!',
    hint: 'Read every clue carefully. Cross out numbers that do not match, then pick the last one left!',
    rounds: [
      {
        id: 'c1',
        label: 'Mystery 1',
        clues: [
          '1. The number is bigger than 4.',
          '2. The number is smaller than 8.',
          '3. The number is even (like 2, 4, 6, 8).',
        ],
        answer: 6,
        explain: 'Numbers bigger than 4 and smaller than 8 are 5, 6, 7. Only 6 is even!',
      },
      {
        id: 'c2',
        label: 'Mystery 2',
        clues: [
          '1. The number is smaller than 5.',
          '2. The number is bigger than 1.',
          '3. The number is odd (cannot split into 2 equal teams).',
        ],
        answer: 3,
        explain: 'Between 1 and 5 are 2, 3, 4. Only 3 is odd!',
      },
    ],
  },
  act1C: {
    id: '1C',
    title: 'Activity 3: Put It in Order',
    desc: 'Tap the number cards from SMALLEST to LARGEST to line them up on the pedestals!',
    hint: 'Always look for the smallest number left in the pile and tap it next.',
    rounds: [
      {
        id: 'o1',
        label: 'Round 1 · Toy Numbers',
        numbers: [14, 3, 9, 1, 7],
        sorted: [1, 3, 7, 9, 14],
      },
      {
        id: 'o2',
        label: 'Round 2 · Candy Counts',
        numbers: [25, 8, 19, 4, 12],
        sorted: [4, 8, 12, 19, 25],
      },
    ],
  },
};

export const STATION_2_ACTIVITIES = {
  act2A: {
    id: '2A',
    title: 'Activity 4: Follow the Instructions',
    desc: 'Computers follow steps in exact order! Tap the instruction cards in order (Step 1 to Step 4), then press "Run Byte!"',
    hint: 'First Byte needs a secret number, then ask the player, then check the guess, and finally celebrate!',
    steps: [
      { id: 's3', text: 'Check if guess matches secret number', order: 3, emoji: '🔍' },
      { id: 's1', text: 'Pick a secret number (1 to 10)', order: 1, emoji: '🎲' },
      { id: 's4', text: 'Celebrate when the guess is right!', order: 4, emoji: '🎉' },
      { id: 's2', text: 'Ask the player to type a guess', order: 2, emoji: '⌨️' },
    ],
  },
  act2B: {
    id: '2B',
    title: 'Activity 5: Make a Decision (if / else)',
    desc: 'Pick different numbers for guess and watch Python choose the IF branch or the ELSE branch! Test both branches to complete.',
    hint: 'Try one number bigger than 5 (like 8) and one number 5 or smaller (like 3)!',
  },
  act2C: {
    id: '2C',
    title: 'Activity 6: Repeat the Action (while loop)',
    desc: 'Byte starts at tile 0 and needs to reach the Treasure at tile 5. Press "Step Loop" or "Auto-Run Loop" to watch while repeat!',
    hint: 'Watch steps go 0 → 1 → 2 → 3 → 4 → 5. Once steps reaches 5, the while loop stops!',
    target: 5,
  },
};

export const STATION_3_ACTIVITIES = {
  act3A: {
    id: '3A',
    title: 'Activity 7: Pick a Secret Number',
    desc: 'A variable is like a small box that stores a number! First store 7 in secret_number, then roll random.randint(1, 10) for a surprise!',
    hint: 'Tap "Put 7 in Box", then tap "Roll Surprise Number" to see random.randint(1, 10) work!',
  },
  act3B: {
    id: '3B',
    title: 'Activity 8: Check the Guess',
    desc: 'Byte hid a secret number from 1 to 10! Enter or tap a guess and watch Python check Too High, Too Low, or Correct!',
    hint: 'If Byte says "Too high!", pick a smaller number. If Byte says "Too low!", pick a bigger number!',
  },
  act3C: {
    id: '3C',
    title: 'Activity 9: Build the Game Logic',
    desc: 'Arrange the 4 Python code blocks in the right order to build the complete Number Guessing Game!',
    hint: 'Order: 1) Pick random secret number → 2) Get first guess → 3) Loop while guess != secret_number → 4) Print win message!',
    blocks: [
      {
        id: 'b3',
        order: 3,
        label: '3. Repeat while wrong',
        code: 'while guess != secret_number:\n    if guess > secret_number:\n        print("Too high! Try a smaller number.")\n    else:\n        print("Too low! Try a bigger number.")\n    guess = int(input("Guess again: "))',
        explain: 'Keeps checking & asking until you get it right!',
      },
      {
        id: 'b1',
        order: 1,
        label: '1. Pick secret number',
        code: 'import random\nsecret_number = random.randint(1, 10)',
        explain: 'Computer picks a surprise number from 1 to 10.',
      },
      {
        id: 'b4',
        order: 4,
        label: '4. Celebrate win!',
        code: 'print("Amazing! You found the number!")',
        explain: 'Runs once the while loop finishes!',
      },
      {
        id: 'b2',
        order: 2,
        label: '2. Ask player to guess',
        code: 'guess = int(input("Guess a number: "))',
        explain: 'Player types their first number.',
      },
    ],
  },
};
