import {
  REFLECT_CODE_CHALLENGE,
  REFLECT_RECAP_QUESTIONS,
  WONDER_QUESTIONS,
} from '../data/storyData.js';
import { FIXED_PRACTICE_QUESTIONS } from './questionGenerator.js';
import { formatCodeForSpeech } from './ttsTextFormatter.js';

function qItem(id, scope, text) {
  const cleanText = String(text).trim();
  const fileName = `${id}.mp3`;
  return {
    id,
    category: 'question',
    subFolder: 'questions',
    scope,
    text: cleanText,
    ttsText: formatCodeForSpeech(cleanText),
    fileName,
    filePath: `/assets/audio/questions/${fileName}`,
  };
}

export const QUESTION_INVENTORY = [
  ...WONDER_QUESTIONS.map((q) => qItem(`question_${q.id}`, 'Wonder', q.question)),
  ...FIXED_PRACTICE_QUESTIONS.map((q) => qItem(`question_${q.id}`, `Practice W${q.worldIndex + 1}`, q.prompt)),
  ...REFLECT_RECAP_QUESTIONS.map((q) => qItem(`question_reflect_${q.id}`, 'Reflect', q.question)),
  qItem('question_reflect_code', 'Reflect', REFLECT_CODE_CHALLENGE.question),
];
