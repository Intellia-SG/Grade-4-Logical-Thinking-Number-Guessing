import { STORY_SLIDES, WONDER_QUESTIONS } from './storyData.js';

/**
 * Audio map pairing exact UI text to pre-generated static MP3 paths or TTS strings.
 */
export const AUDIO_PHRASES = [
  ...WONDER_QUESTIONS.map((q) => ({
    key: q.id,
    text: q.question,
    ttsText: q.question,
    style: 'question',
    file: `/assets/audio/${q.id}.mp3`,
  })),
  ...STORY_SLIDES.map((s) => ({
    key: s.audioKey,
    text: s.body,
    ttsText: s.body,
    style: s.id === 1 || s.id === 7 ? 'celebration' : 'statement',
    file: `/assets/audio/${s.audioKey}.mp3`,
  })),
];

export const AUDIO_MAP = Object.fromEntries(
  AUDIO_PHRASES.map((p) => [p.key, p]).concat(AUDIO_PHRASES.map((p) => [p.text, p]))
);
