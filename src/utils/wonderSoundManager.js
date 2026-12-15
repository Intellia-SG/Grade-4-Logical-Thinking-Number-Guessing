import { narrate, stopNarration } from '../audio.js';
import { resolveWonderAudio } from './wonderAudioMap.js';

let mysteryCtx = null;
let activeSfxAudio = null;
let lastHoverTs = 0;
const failedFiles = new Set();

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!mysteryCtx) mysteryCtx = new Ctx();
  if (mysteryCtx.state === 'suspended') {
    mysteryCtx.resume().catch(() => {});
  }
  return mysteryCtx;
}

/**
 * Subtle Web Audio mystery chime fallback when pre-generated ElevenLabs SFX MP3s
 * are not yet present on disk.
 */
export function playMysteryTone(kind = 'rune', muted = false) {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const patterns = {
      startup: [329.63, 440, 523.25],
      glitch: [392, 587.33, 440],
      signal: [440, 554.37, 659.25],
      notify: [587.33, 783.99],
      rune: [523.25, 659.25],
      crystal: [659.25, 880],
      rumble: [196, 174.61],
      whisper: [440, 523.25, 659.25],
      tick: [622.25],
      unlock: [440, 587.33, 880],
      footstep: [329.63],
      door: [392, 493.88, 587.33, 783.99],
      reveal: [523.25, 659.25, 783.99, 1046.5],
      mist: [293.66, 261.63],
      click: [520],
      hover: [740],
      transition: [392, 523.25],
    };
    const notes = patterns[kind] || patterns.rune;
    const vol = kind === 'hover' ? 0.025 : kind === 'click' ? 0.04 : 0.06;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'mist' || kind === 'rumble' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(vol, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.24);
    });
  } catch {
    // ignore Web Audio issues
  }
}

export function playWonderSfx(sfxId, fallbackTone = 'rune', muted = false) {
  if (muted) return;
  if (sfxId === 'button_hover') {
    const now = Date.now();
    if (now - lastHoverTs < 260) return;
    lastHoverTs = now;
  }

  const mapped = resolveWonderAudio(sfxId);
  if (mapped?.file && !failedFiles.has(mapped.file)) {
    try {
      if (sfxId !== 'button_hover' && sfxId !== 'button_click' && activeSfxAudio) {
        activeSfxAudio.pause();
        activeSfxAudio.currentTime = 0;
      }
      const audio = new Audio(mapped.file);
      audio.volume = sfxId === 'button_hover' ? 0.28 : 0.72;
      if (sfxId !== 'button_hover' && sfxId !== 'button_click') {
        activeSfxAudio = audio;
      }
      audio.onerror = () => {
        failedFiles.add(mapped.file);
        playMysteryTone(fallbackTone, muted);
      };
      audio.play().catch(() => {});
      return;
    } catch {
      // fall through to tone fallback
    }
  }

  playMysteryTone(fallbackTone, muted);
}

export function playWonderDialogueSequence(dialogueIds = [], muted = false, autoplay = true) {
  if (muted || !autoplay) return Promise.resolve(false);
  const segs = dialogueIds
    .map((id) => {
      const mapped = resolveWonderAudio(id);
      if (mapped?.file && !failedFiles.has(mapped.file)) {
        return {
          text: mapped.text || id,
          file: mapped.file,
          style: mapped.character === 'maya' ? 'encouragement' : 'thinking',
        };
      }
      return null;
    })
    .filter(Boolean);

  if (segs.length === 0) return Promise.resolve(false);
  return narrate(segs, true);
}

export function stopAllWonderAudio() {
  if (activeSfxAudio) {
    try {
      activeSfxAudio.pause();
      activeSfxAudio.currentTime = 0;
    } catch {
      // ignore
    }
    activeSfxAudio = null;
  }
  stopNarration(true);
}
