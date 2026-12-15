/**
 * Grade 4 Educational Content for Wonder (5 puzzles), Story (7 slides), and Reflect.
 * Written in simple English, short sentences, and one idea at a time.
 */

export const WONDER_QUESTIONS = [
  {
    id: 'wonder_1',
    badge: 'Chapter 1 · The Unknown Message',
    title: 'The Unknown Message',
    emoji: '💻',
    mayaLine: 'Byte, look at my screen! Numbers are appearing and vanishing all by themselves!',
    byteIntro: 'Whoa! Watch those glowing digits change! Tap the orbs and test the decoder crystal to uncover the hidden pattern.',
    question: 'Whoa! Watch those glowing digits change! Tap the orbs and test the decoder crystal to uncover the hidden pattern.',
    hint: 'Watch how 2 grows to 4 and 4 grows to 6. Test the +2 crystal on the decoder!',
    correctIdx: true,
    reflectionNote: 'Mystery 1 Unlocked! The computer was following a hidden +2 rule: 2, 4, 6, 8, 10!',
  },
  {
    id: 'wonder_2',
    badge: 'Chapter 2 · The Door That Knows Everything',
    title: 'The Door That Knows Everything',
    emoji: '🚪',
    mayaLine: 'An ancient cosmic door! There is no keyhole—only glowing symbols.',
    byteIntro: 'Tap the glowing symbols to see how the door reacts! Can you discover the secret order that opens it?',
    question: 'Tap the glowing symbols to see how the door reacts! Can you discover the secret order that opens it?',
    hint: 'Try watching which symbol lights up Seal 1 first—or brush the dust off the stone hint!',
    correctIdx: true,
    reflectionNote: 'Mystery 2 Unlocked! The door only opens when symbols are touched in its secret sequence!',
  },
  {
    id: 'wonder_3',
    badge: 'Chapter 3 · The Disappearing Footprints',
    title: 'The Disappearing Footprints',
    emoji: '👣',
    mayaLine: 'Byte walked into the misty maze, and his footprints faded away!',
    byteIntro: 'Help! My 3 step commands are in the wrong order! Swap them and watch where my footprints go.',
    question: 'Help! My 3 step commands are in the wrong order! Swap them and watch where my footprints go.',
    hint: 'Try stepping Right first, then Up, then Right to reach the glowing portal!',
    correctIdx: true,
    reflectionNote: 'Mystery 3 Unlocked! Changing the order of steps changes where you end up—computers need exact step-by-step order!',
  },
  {
    id: 'wonder_4',
    badge: 'Chapter 4 · The Box That Reads Your Mind',
    title: 'The Box That Reads Your Mind',
    emoji: '🎁',
    mayaLine: 'This locked box hums with golden light. It seems to know a secret number!',
    byteIntro: 'Open each whispered clue one by one and watch the 10 glowing numbers shrink down to the secret!',
    question: 'Open each whispered clue one by one and watch the 10 glowing numbers shrink down to the secret!',
    hint: 'Click Unlock Clue 1, 2, and 3 in order, then tap the final glowing number!',
    correctIdx: true,
    reflectionNote: 'Mystery 4 Unlocked! Clues shrink possibilities fast—just like the Number Guessing Game we will build!',
  },
  {
    id: 'wonder_5',
    badge: 'Chapter 5 · The Secret Behind the World',
    title: 'The Secret Behind the World',
    emoji: '🌌',
    mayaLine: 'Wait a minute, Byte... every strange event here had something in common!',
    byteIntro: 'Tap each glowing relic orb to connect all 4 clues to the Cosmic Core and reveal the secret behind this world!',
    question: 'Tap each glowing relic orb to connect all 4 clues to the Cosmic Core and reveal the secret behind this world!',
    hint: 'Tap all 4 floating relic orbs around the core to link the clues together!',
    correctIdx: true,
    reflectionNote: 'The Hidden Code Revealed! Patterns, sequences, instructions, and clues are all logical thinking—and Python brings them to life!',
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
