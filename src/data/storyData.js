/**
 * Grade 4 Educational Content for Wonder (5 puzzles), Story (7 slides), and Reflect.
 * Written in simple English, short sentences, and one idea at a time.
 */

export const WONDER_QUESTIONS = [
  {
    id: 'wonder_1',
    badge: 'Number Detective',
    statHighlight: '2, 4, 6, 8, ?',
    visualType: 'pattern_train',
    visualItems: ['2', '4', '6', '8', '?'],
    ruleHint: '+2 each jump',
    question: 'Look at the number train: 2, 4, 6, 8, ? Each hop adds 2! What number comes next?',
    hint: 'Count up by 2 from 8: 8, 9, ... what is next?',
    quickOptions: ['9', '10', '12'],
    correctIdx: 1,
    reflectionNote: 'Great job! 8 + 2 = 10. You spotted the +2 pattern!',
  },
  {
    id: 'wonder_2',
    badge: 'Find the Missing Number',
    statHighlight: '5, 10, 15, ?, 25',
    visualType: 'candy_jars',
    visualItems: ['5', '10', '15', '?', '25'],
    ruleHint: 'Count by 5s',
    question: 'Byte counts candies in jars by 5s: 5, 10, 15, ?, 25. Which number belongs in the empty jar?',
    hint: 'Add 5 to 15! What number sits right between 15 and 25?',
    quickOptions: ['18', '20', '22'],
    correctIdx: 1,
    reflectionNote: 'Sweet! 15 + 5 = 20. Counting by 5s makes patterns easy!',
  },
  {
    id: 'wonder_3',
    badge: 'Guess My Number',
    statHighlight: '1 to 10 Mystery',
    visualType: 'number_line',
    visualRange: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    question:
      'Byte is thinking of a secret number from 1 to 10. Clue: It is bigger than 7, and it is an even number! Can you find it?',
    hint: 'Numbers bigger than 7 (up to 10) are 8, 9, and 10. Look for the one right after 7 that can be split into 2 equal groups — or wait: 8 and 10 are both even, let us check the choices!',
    quickOptions: ['6', '8', '9'],
    correctIdx: 1,
    reflectionNote: 'Aha! Out of 6, 8, and 9, only 8 is bigger than 7 and even!',
  },
  {
    id: 'wonder_4',
    badge: 'Which One Is Different?',
    statHighlight: '🐶 🐱 🐰 🚗',
    visualType: 'odd_one_out',
    visualCards: [
      { emoji: '🐶', label: 'Puppy' },
      { emoji: '🐱', label: 'Kitty' },
      { emoji: '🐰', label: 'Bunny' },
      { emoji: '🚗', label: 'Toy Car' },
    ],
    question: 'Look at these four cards: Puppy, Kitty, Bunny, and Toy Car. Which one is different from the rest?',
    hint: 'Three of them are cute animals. Which one has wheels instead?',
    quickOptions: ['🐶 Puppy', '🐰 Bunny', '🚗 Toy Car'],
    correctIdx: 2,
    reflectionNote: 'Nice eyes! Puppy, Kitty, and Bunny are animals, while the Toy Car is a vehicle!',
  },
  {
    id: 'wonder_5',
    badge: 'Follow the Clue',
    statHighlight: '5 < ? < 9',
    visualType: 'clue_range',
    visualRange: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    highlightRange: [6, 7, 8],
    question:
      'My secret number is bigger than 5, smaller than 9, and it is an odd number. What could it be?',
    hint: 'Numbers between 5 and 9 are 6, 7, and 8. Which one is an odd number?',
    quickOptions: ['6', '7', '8'],
    correctIdx: 1,
    reflectionNote: 'Super detective! Between 5 and 9 are 6, 7, and 8 — and 7 is the odd one!',
  },
];

export const STORY_SLIDES = [
  {
    id: 1,
    title: 'Meet Maya and Byte!',
    audioKey: 'story_1',
    image: '/assets/images/slide1.jpg',
    body: 'Maya wants to build a fun Number Guessing Game for her friends. She asks her friendly robot, Byte, to help her teach the computer how to play.',
    quote: 'Every great game starts with a fun idea!',
    bubble: "Hi! I'm Byte! Let's build a guessing game together!",
  },
  {
    id: 2,
    title: 'Computers Follow Instructions',
    audioKey: 'story_2',
    image: '/assets/images/slide2.jpg',
    body: 'Byte shares a big secret. Computers are super fast, but they cannot guess on their own. They only follow the exact steps we give them!',
    quote: 'Computers follow instructions step by step.',
    bubble: 'Tell me each step clearly, and I will do it every time!',
  },
  {
    id: 3,
    title: 'Think Step by Step',
    audioKey: 'story_3',
    image: '/assets/images/slide3.jpg',
    body: 'Maya learns that order matters! Just like putting on socks before shoes, a computer needs Step 1, Step 2, and Step 3 in the right order.',
    quote: 'Good logic means putting steps in the right order.',
    bubble: 'Step 1, then Step 2, then Step 3 — no skipping ahead!',
  },
  {
    id: 4,
    title: 'Follow the Clues',
    audioKey: 'story_4',
    image: '/assets/images/slide4.jpg',
    body: 'Next, Maya practices detective clues! When someone guesses a number, clues like "Too high!" or "Too low!" cross out wrong numbers fast.',
    quote: 'Clues help us shrink the mystery down to one answer!',
    bubble: 'Too high means try smaller. Too low means try bigger!',
  },
  {
    id: 5,
    title: 'Secrets & Smart Choices',
    audioKey: 'story_5',
    image: '/assets/images/slide5.jpg',
    body: 'In Python, Byte puts the secret number inside a box called a variable. Then Byte uses IF and ELSE to check whether your guess matches!',
    quote: 'secret_number = 7  |  if / else makes a choice!',
    bubble: 'A variable is like a labeled box that holds a number!',
  },
  {
    id: 6,
    title: 'Repeat Until You Win!',
    audioKey: 'story_6',
    image: '/assets/images/slide6.jpg',
    body: 'What if your friend misses on the first try? Byte uses a WHILE loop! A loop keeps asking for a new guess until they find the secret number.',
    quote: 'A while loop repeats until the answer is right!',
    bubble: 'Wrong guess? No problem — the loop lets you try again!',
  },
  {
    id: 7,
    title: 'Ready for the Logic Lab!',
    audioKey: 'story_7',
    image: '/assets/images/slide7.jpg',
    body: 'Now Maya and Byte have all the pieces! Let us step into the Simulation Lab to solve puzzles, test Python code, and build the game!',
    quote: 'Ready to think like a detective and a coder?',
    bubble: 'Tap Enter Lab below to start Station 1!',
  },
];

export const REFLECT_RECAP_QUESTIONS = [
  {
    id: 'r1',
    question: 'What is logical thinking?',
    options: [
      'Using clues and steps to solve a problem',
      'Guessing randomly without looking',
      'Turning off the computer',
    ],
    correctIndex: 0,
  },
  {
    id: 'r2',
    question: 'What does an IF statement do in Python?',
    options: [
      'Paints the screen purple',
      'Checks a rule and makes a choice',
      'Deletes all numbers',
    ],
    correctIndex: 1,
  },
  {
    id: 'r3',
    question: 'What does a WHILE loop do?',
    options: [
      'Repeats steps while a condition is true',
      'Runs only one time and stops',
      'Hides the keyboard',
    ],
    correctIndex: 0,
  },
  {
    id: 'r4',
    question: 'What is a variable like secret_number = 7?',
    options: [
      'A small box that stores information',
      'A broken robot wheel',
      'A music button',
    ],
    correctIndex: 0,
  },
  {
    id: 'r5',
    question: 'How does the computer check your guess?',
    options: [
      'It asks the teacher',
      'It compares guess with secret_number using ==, >, or <',
      'It always says you won',
    ],
    correctIndex: 1,
  },
];

export const REFLECT_CODE_CHALLENGE = {
  codeLines: [
    'secret_number = 6',
    'guess = 4',
    'if guess == secret_number:',
    '    print("Amazing!")',
    'elif guess < secret_number:',
    '    print("Too low! Try a bigger number.")',
    'else:',
    '    print("Too high! Try a smaller number.")',
  ],
  question: 'Look at this Python code! If secret_number is 6 and guess is 4, what will Byte print?',
  options: [
    'Amazing!',
    'Too low! Try a bigger number.',
    'Too high! Try a smaller number.',
  ],
  correctIndex: 1,
  explanation: 'Because 4 is less than 6 (guess < secret_number), Byte prints "Too low! Try a bigger number."!',
};

export const KEY_TAKEAWAYS = [
  'Logical thinking means using clues and clear steps.',
  'Computers follow instructions in exact order.',
  'A variable is a small box that holds a value, like secret_number = 7.',
  'if and else help the computer make decisions.',
  'A while loop repeats steps until you guess right!',
];

export const CONFIDENCE_LEVELS = [
  { id: 'exploring', label: 'Still Exploring', emoji: '🌱' },
  { id: 'confident', label: 'Getting Confident', emoji: '⚡' },
  { id: 'detective', label: 'Logic Detective!', emoji: '🕵️' },
];
