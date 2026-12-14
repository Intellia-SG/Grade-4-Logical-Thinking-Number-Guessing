import { AUDIO_MAP } from '../data/audioMap.js';
import { resolveAnswerAudio } from './answerAudioMap.js';
import { resolveFeedbackAudio } from './feedbackAudioMap.js';
import { resolveHintAudio } from './hintAudioMap.js';
import { resolveQuestionAudio } from './questionAudioMap.js';
import { resolveStoryAudio } from './storyAudioMap.js';
import { formatCodeForSpeech } from './ttsTextFormatter.js';

/* =========================================================================
   CENTRALIZED AUDIO MANAGER
   - Resolves static MP3s across all 5 generated maps (question, answer, feedback, hint, story/game)
   - Sequential non-overlapping queue with eager i+1 preloading
   - Deduplicates rapid React StrictMode re-render autoplay calls
   - Respects global Mute state and handles missing files gracefully
   - Gentle Web Audio API chime feedback when unmuted
   ========================================================================= */

export let audioMuted = false;
let currentAudioElement = null;
let currentQueue = 0;
let lastSegments = [];
let isPlayingState = false;
let isPausedState = false;
let pendingAutoplaySegments = null;
let unlockListenerAttached = false;
const dynamicAudioCache = new Map();
const missingFilesCache = new Set();
const listeners = new Set();
let ttsEndpointAvailable = true;
let audioCtx = null;

function attachAutoplayUnlock() {
  if (unlockListenerAttached || typeof window === 'undefined') return;
  unlockListenerAttached = true;
  const unlock = () => {
    unlockListenerAttached = false;
    window.removeEventListener('pointerdown', unlock, true);
    window.removeEventListener('keydown', unlock, true);
    if (!audioMuted && pendingAutoplaySegments && pendingAutoplaySegments.length > 0) {
      const segs = pendingAutoplaySegments;
      pendingAutoplaySegments = null;
      narrate(segs, true);
    }
  };
  window.addEventListener('pointerdown', unlock, { capture: true, once: true });
  window.addEventListener('keydown', unlock, { capture: true, once: true });
}

function notifyListeners() {
  for (const cb of listeners) {
    try {
      cb({ playing: isPlayingState, paused: isPausedState, muted: audioMuted });
    } catch {
      // ignore listener errors
    }
  }
}

export function subscribeAudioState(cb) {
  listeners.add(cb);
  cb({ playing: isPlayingState, paused: isPausedState, muted: audioMuted });
  return () => listeners.delete(cb);
}

export function setMuted(m) {
  audioMuted = m;
  if (m) stopNarration();
  notifyListeners();
}

export function playChime(type = 'correct') {
  if (audioMuted || typeof window === 'undefined') return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }

    const now = audioCtx.currentTime;
    const notes =
      type === 'win'
        ? [523.25, 659.25, 783.99, 1046.5]
        : type === 'correct'
          ? [523.25, 659.25, 783.99]
          : type === 'step'
            ? [440, 554.37]
            : [330, 293.66];

    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type === 'wrong' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.18);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.2);
    });
  } catch {
    // ignore Web Audio issues
  }
}

function resolveAnyStaticMap(idOrText, preferredStyle) {
  if (!idOrText) return null;
  if (preferredStyle === 'hint') {
    const h = resolveHintAudio(idOrText);
    if (h?.file && !missingFilesCache.has(h.file)) return h;
  }
  const resolvers = [
    resolveQuestionAudio,
    resolveAnswerAudio,
    resolveFeedbackAudio,
    resolveHintAudio,
    resolveStoryAudio,
  ];
  for (const fn of resolvers) {
    const hit = fn(idOrText);
    if (hit?.file && !missingFilesCache.has(hit.file)) return hit;
  }
  const legacy = AUDIO_MAP[idOrText];
  if (legacy?.file && !missingFilesCache.has(legacy.file)) return legacy;
  return null;
}

export async function getAudioUrl(text, style = 'statement') {
  if (!text) return null;

  const mapped = resolveAnyStaticMap(text, style);
  if (mapped?.file) return mapped.file;

  const spokenText = formatCodeForSpeech(text);
  const cacheKey = `${style}::${spokenText}`;
  if (dynamicAudioCache.has(cacheKey)) {
    return dynamicAudioCache.get(cacheKey);
  }

  if (!ttsEndpointAvailable) return null;

  try {
    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: spokenText, style }),
    });
    if (response.status === 404 || response.status === 503 || response.status === 401 || response.status === 403) {
      ttsEndpointAvailable = false;
      return null;
    }
    if (!response.ok) return null;
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    dynamicAudioCache.set(cacheKey, objectUrl);
    return objectUrl;
  } catch {
    return null;
  }
}

export function preloadNarration(segments) {
  const list = Array.isArray(segments) ? segments : [segments];
  for (const seg of list) {
    if (seg?.file && !missingFilesCache.has(seg.file)) {
      const pre = new Audio();
      pre.preload = 'auto';
      pre.src = seg.file;
    } else if (seg?.text) {
      getAudioUrl(seg.ttsText || seg.text, seg.style);
    }
  }
}

export function speakSegment(seg) {
  return new Promise(async (resolve) => {
    if (audioMuted || !seg || (!seg.text && !seg.file)) return resolve(false);

    let url = seg.file && !missingFilesCache.has(seg.file) ? seg.file : null;
    if (!url) {
      url = await getAudioUrl(seg.ttsText || seg.text, seg.style || 'statement');
    }
    if (!url || audioMuted) return resolve(false);

    try {
      if (currentAudioElement) {
        currentAudioElement.pause();
        currentAudioElement = null;
      }
      const audio = new Audio(url);
      currentAudioElement = audio;
      isPlayingState = true;
      isPausedState = false;
      notifyListeners();

      audio.onended = () => {
        if (currentAudioElement === audio) currentAudioElement = null;
        isPlayingState = false;
        isPausedState = false;
        notifyListeners();
        resolve(true);
      };
      audio.onerror = () => {
        if (seg.file) missingFilesCache.add(seg.file);
        if (currentAudioElement === audio) currentAudioElement = null;
        isPlayingState = false;
        isPausedState = false;
        notifyListeners();
        resolve(false);
      };
      await audio.play().catch((err) => {
        if (currentAudioElement === audio) currentAudioElement = null;
        isPlayingState = false;
        isPausedState = false;
        notifyListeners();
        if (err?.name === 'NotAllowedError') {
          resolve('blocked');
        } else {
          resolve(false);
        }
      });
    } catch {
      isPlayingState = false;
      isPausedState = false;
      notifyListeners();
      resolve(false);
    }
  });
}

export async function narrate(segments, autoplay = true) {
  const segList = (Array.isArray(segments) ? segments : [segments]).filter(Boolean);
  lastSegments = segList;
  if (!autoplay || audioMuted || segList.length === 0) return false;

  pendingAutoplaySegments = null;
  stopNarration(false);
  const myQueue = ++currentQueue;

  for (let i = 0; i < segList.length; i++) {
    if (myQueue !== currentQueue || audioMuted) return false;
    if (i + 1 < segList.length) {
      preloadNarration(segList[i + 1]);
    }
    const res = await speakSegment(segList[i]);
    if (res === 'blocked' && myQueue === currentQueue && !audioMuted) {
      pendingAutoplaySegments = segList.slice(i);
      attachAutoplayUnlock();
      return false;
    }
  }
  return myQueue === currentQueue && !audioMuted;
}

export function buildQuestionSegment(idOrText, exactTextFallback) {
  const mapped =
    resolveQuestionAudio(idOrText) ||
    resolveQuestionAudio(`question_${idOrText}`) ||
    resolveQuestionAudio(exactTextFallback);
  if (mapped?.file && !missingFilesCache.has(mapped.file)) {
    return { text: mapped.text || exactTextFallback, file: mapped.file, style: 'question' };
  }
  return { text: exactTextFallback || idOrText, style: 'question' };
}

export function narrateQuestion(idOrText, exactTextFallback, autoplay = true) {
  return narrate(buildQuestionSegment(idOrText, exactTextFallback), autoplay);
}

export function buildAnswerOrExplanationSegment(idOrText, fallbackText, style = 'answer') {
  const mapped = resolveAnswerAudio(idOrText) || resolveAnswerAudio(fallbackText);
  if (mapped?.file && !missingFilesCache.has(mapped.file)) {
    return { text: mapped.text || fallbackText, file: mapped.file, style: mapped.category || style };
  }
  const text = fallbackText || idOrText;
  return text ? { text: String(text), style } : null;
}

export function buildFeedbackSegment(idOrText, category = 'explanation') {
  const mapped = resolveFeedbackAudio(idOrText) || resolveAnswerAudio(idOrText);
  if (mapped?.file && !missingFilesCache.has(mapped.file)) {
    return { text: mapped.text || idOrText, file: mapped.file, style: mapped.category || category };
  }
  return idOrText ? { text: String(idOrText), style: category } : null;
}

export function buildHintSegment(idOrText, fallbackText) {
  const mapped = resolveHintAudio(idOrText) || resolveHintAudio(fallbackText);
  if (mapped?.file && !missingFilesCache.has(mapped.file)) {
    return { text: mapped.text || fallbackText || idOrText, file: mapped.file, style: 'hint' };
  }
  const text = fallbackText || idOrText;
  return text ? { text: String(text), style: 'hint' } : null;
}

export function buildStoryOrGameSegment(idOrText, fallbackText, style = 'story') {
  const mapped = resolveStoryAudio(idOrText) || resolveStoryAudio(fallbackText);
  if (mapped?.file && !missingFilesCache.has(mapped.file)) {
    return { text: mapped.text || fallbackText, file: mapped.file, style: mapped.category || style };
  }
  const text = fallbackText || idOrText;
  return text ? { text: String(text), style } : null;
}

export function narrateFeedback({
  answerId = null,
  answerText = null,
  feedbackText,
  explanationId = null,
  explanationText = null,
  bonusText = null,
  category = 'correct',
  bonusCategory = 'encouragement',
  autoplay = true,
}) {
  if (autoplay) {
    playChime(category === 'correct' ? 'correct' : category === 'wrong' || category === 'incorrect' ? 'wrong' : 'step');
  }
  const normalizedCategory = category === 'wrong' ? 'incorrect' : category;
  const segments = [];

  if (category === 'correct' && (answerId || answerText)) {
    const ansSeg = buildAnswerOrExplanationSegment(answerId, answerText, 'answer');
    if (ansSeg) segments.push(ansSeg);
  } else if (feedbackText) {
    const fbSeg = buildFeedbackSegment(feedbackText, normalizedCategory);
    if (fbSeg) segments.push(fbSeg);
  }

  if (explanationId || (explanationText && explanationText.trim() !== String(feedbackText || '').trim())) {
    const expSeg = buildAnswerOrExplanationSegment(explanationId, explanationText, 'explanation');
    if (expSeg) segments.push(expSeg);
  }

  if (bonusText) {
    const bSeg = buildFeedbackSegment(bonusText, bonusCategory);
    if (bSeg) segments.push(bSeg);
  }

  return narrate(segments, autoplay);
}

export function narrateHint(hintIdOrText, fallbackText = null, autoplay = true) {
  if (!hintIdOrText && !fallbackText) return Promise.resolve(false);
  return narrate(buildHintSegment(hintIdOrText, fallbackText), autoplay);
}

export function narrateStorySlide(slideId, narrationText, dialogueText, autoplay = true) {
  const segs = [
    buildStoryOrGameSegment(`story_${slideId}_narration`, narrationText, 'story'),
    buildStoryOrGameSegment(`story_${slideId}_dialogue`, dialogueText, 'story_dialogue'),
  ].filter(Boolean);
  return narrate(segs, autoplay);
}

export function narrateInstruction(instId, fallbackText, autoplay = true) {
  return narrate(
    buildStoryOrGameSegment(instId, fallbackText, 'instruction'),
    autoplay
  );
}

export function narratePythonConcept(conceptId, fallbackText = null, autoplay = true) {
  return narrate(buildAnswerOrExplanationSegment(conceptId, fallbackText, 'python'), autoplay);
}

export function narrateGameEvent(gameId, fallbackText = null, autoplay = true) {
  return narrate(buildStoryOrGameSegment(gameId, fallbackText, 'game'), autoplay);
}

export function narrateEncouragement(textOrId, autoplay = true) {
  if (!textOrId) return Promise.resolve(false);
  return narrate(buildFeedbackSegment(textOrId, 'encouragement'), autoplay);
}

export function narrateAchievement(textOrId, autoplay = true) {
  if (autoplay) playChime('win');
  if (!textOrId) return Promise.resolve(false);
  return narrate(buildFeedbackSegment(textOrId, 'achievement'), autoplay);
}

export function narrateCompletion(textOrId, autoplay = true) {
  if (autoplay) playChime('win');
  if (!textOrId) return Promise.resolve(false);
  return narrate(buildFeedbackSegment(textOrId, 'completion'), autoplay);
}

export function pauseNarration() {
  if (currentAudioElement && !currentAudioElement.paused) {
    currentAudioElement.pause();
    isPausedState = true;
    notifyListeners();
  }
}

export function resumeNarration() {
  if (currentAudioElement && currentAudioElement.paused && !audioMuted) {
    currentAudioElement.play().catch(() => {});
    isPausedState = false;
    notifyListeners();
  }
}

export function replayNarration() {
  if (lastSegments.length > 0 && !audioMuted) {
    narrate(lastSegments, true);
  }
}

export function stopNarration(clearLast = false) {
  currentQueue++;
  if (clearLast) {
    pendingAutoplaySegments = null;
    lastSegments = [];
  }
  if (currentAudioElement) {
    currentAudioElement.pause();
    currentAudioElement.currentTime = 0;
    currentAudioElement = null;
  }
  isPlayingState = false;
  isPausedState = false;
  notifyListeners();
}

export const audioManager = {
  playQuestion: narrateQuestion,
  playFeedback: narrateFeedback,
  playHint: narrateHint,
  playStorySlide: narrateStorySlide,
  playInstruction: narrateInstruction,
  playPythonConcept: narratePythonConcept,
  playGameEvent: narrateGameEvent,
  playEncouragement: narrateEncouragement,
  playAchievement: narrateAchievement,
  playCompletion: narrateCompletion,
  playChime,
  narrate,
  stop: stopNarration,
  pause: pauseNarration,
  resume: resumeNarration,
  replay: replayNarration,
  setMuted,
  subscribe: subscribeAudioState,
};
