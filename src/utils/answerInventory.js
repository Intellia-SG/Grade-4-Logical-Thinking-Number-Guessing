import { REFLECT_CODE_CHALLENGE, WONDER_QUESTIONS } from '../data/storyData.js';
import { FIXED_PRACTICE_QUESTIONS } from './questionGenerator.js';
import { formatCodeForSpeech } from './ttsTextFormatter.js';

export const PYTHON_CONCEPTS = [
  {
    id: 'python_variable',
    title: 'Variables',
    text: 'A variable is like a small box that stores information. For example, secret number equals 7 helps the computer remember 7.',
  },
  {
    id: 'python_input',
    title: 'Input',
    text: 'Input lets the player enter a number. Python asks a question and saves the number you type.',
  },
  {
    id: 'python_if',
    title: 'IF Statement',
    text: 'An if statement checks a rule and runs its steps only when the rule is true.',
  },
  {
    id: 'python_else',
    title: 'ELSE Statement',
    text: 'Else runs when the if rule is false, so the computer always knows what to do next.',
  },
  {
    id: 'python_while',
    title: 'While Loop',
    text: 'A while loop helps the computer repeat something again and again until the goal is reached.',
  },
  {
    id: 'python_random',
    title: 'Random Number',
    text: 'Random dot randint 1 to 10 lets the computer pick a surprise secret number for the game.',
  },
  {
    id: 'python_guessing_game',
    title: 'How the Guessing Game Works',
    text: 'First Python picks a secret number. Then a while loop asks for your guess and uses if and else to say too high, too low, or amazing!',
  },
];

function item(id, category, subFolder, text) {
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

export const ANSWER_INVENTORY = [
  // Answers (answers/)
  ...FIXED_PRACTICE_QUESTIONS.map((q) =>
    item(`ans_${q.id}`, 'answer', 'answers', q.answerAudioText)
  ),
  item('ans_generic_correct', 'answer', 'answers', 'That is right! Awesome job!'),
  item('ans_generic_wrong', 'answer', 'answers', 'Not quite! Let us check the clue together.'),

  // Explanations (explanations/)
  ...WONDER_QUESTIONS.map((q) =>
    item(`exp_${q.id}`, 'explanation', 'explanations', q.reflectionNote)
  ),
  ...FIXED_PRACTICE_QUESTIONS.map((q) =>
    item(`exp_${q.id}`, 'explanation', 'explanations', q.explanation)
  ),
  item('exp_reflect_code', 'explanation', 'explanations', REFLECT_CODE_CHALLENGE.explanation),

  // Python Concepts (python/)
  ...PYTHON_CONCEPTS.map((p) =>
    item(p.id, 'python', 'python', p.text)
  ),
];
