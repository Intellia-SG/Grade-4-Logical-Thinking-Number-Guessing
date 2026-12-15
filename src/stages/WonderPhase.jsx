import React, { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { PhaseShell } from '../components/shared/PhaseShell.jsx';
import {
  Chapter1UnknownMessage,
  Chapter2AncientDoor,
  Chapter3DisappearingFootprints,
  Chapter4MindReadingBox,
  Chapter5SecretBehindWorld,
  MysteryAtmosphere,
  TypewriterText,
} from '../components/wonder/WonderChapters.jsx';
import { WONDER_QUESTIONS } from '../data/storyData.js';
import {
  playWonderDialogueSequence,
  playWonderSfx,
  stopAllWonderAudio,
} from '../utils/wonderSoundManager.js';

export function WonderPhase({ muted, guesses: propGuesses, onSelectGuess, onNext }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [localCompleted, setLocalCompleted] = useState({});
  const [showHint, setShowHint] = useState(false);

  const completedMap = propGuesses || localCompleted;
  const current = WONDER_QUESTIONS[stepIdx];
  const isDiscovered = completedMap[current.id] === current.correctIdx;
  const discoveredCount = WONDER_QUESTIONS.filter(
    (item) => completedMap[item.id] === item.correctIdx
  ).length;
  const allDiscovered = discoveredCount === WONDER_QUESTIONS.length;
  const chapterNum = stepIdx + 1;

  // Stop all Wonder audio cleanly when leaving Wonder phase
  useEffect(() => {
    return () => {
      stopAllWonderAudio();
    };
  }, []);

  // Play Maya & Byte dialogue sequentially when entering a chapter
  useEffect(() => {
    setShowHint(false);
    playWonderDialogueSequence(
      [`maya_ch${chapterNum}_intro`, `byte_ch${chapterNum}_intro`],
      muted,
      true
    );
  }, [chapterNum, muted]);

  const markDiscovered = () => {
    if (completedMap[current.id] === current.correctIdx) return;
    if (onSelectGuess) {
      onSelectGuess(current.id, current.correctIdx);
    } else {
      setLocalCompleted((prev) => ({ ...prev, [current.id]: current.correctIdx }));
    }
    playWonderSfx('interaction_success', 'reveal', muted);
    const seq = [`byte_ch${chapterNum}_reveal`];
    if (chapterNum === 5) seq.push('byte_story_teaser');
    playWonderDialogueSequence(seq, muted, true);
  };

  const handleGoChapter = (nextIdx) => {
    if (nextIdx === stepIdx) return;
    playWonderSfx('page_transition', 'transition', muted);
    setStepIdx(nextIdx);
  };

  const handleToggleHint = () => {
    const next = !showHint;
    setShowHint(next);
    playWonderSfx('button_click', 'click', muted);
    if (next) {
      playWonderDialogueSequence([`maya_ch${chapterNum}_tip`], muted, true);
    }
  };

  const handleEnterStory = () => {
    playWonderSfx('story_transition', 'transition', muted);
    stopAllWonderAudio();
    onNext();
  };

  return (
    <PhaseShell>
      <div className="w-full max-w-3xl glass-card !p-4 sm:!p-6 items-center text-center fade-in-up z-20 my-auto gap-3 sm:gap-3.5 relative overflow-hidden">
        <MysteryAtmosphere />

        {/* Compact Header */}
        <div className="w-full flex flex-col items-center relative z-10">
          <div className="phase-band phase-band--wonder !mb-2" />
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-purple-950/85 border border-amber-400/40 text-amber-300 font-display text-xs mb-1">
            <span>🔮</span>
            <span>The Mystery of the Hidden Code</span>
          </div>
          <h2 className="text-section-heading sm:text-[30px] text-purple-100 leading-tight">
            {current.title}
          </h2>
        </div>

        {/* Clean 5-Chapter Stepper (no ambience toggle) */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-2xl surface-panel relative z-10">
          <span className="text-supporting text-xs sm:text-sm font-800 text-slate-200">
            Chapter {chapterNum} of {WONDER_QUESTIONS.length} ·{' '}
            <span className="text-amber-300">{discoveredCount}/5 Secrets Found</span>
          </span>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Mystery chapters">
            {WONDER_QUESTIONS.map((item, idx) => {
              const done = completedMap[item.id] === item.correctIdx;
              const active = idx === stepIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleGoChapter(idx)}
                  aria-label={`Chapter ${idx + 1}: ${item.title}`}
                  className={`w-8 h-8 rounded-full font-display text-xs sm:text-sm transition cursor-pointer border flex items-center justify-center ${
                    active
                      ? 'bg-purple-500 text-white border-white shadow-[0_0_12px_rgba(192,132,252,0.75)] scale-105'
                      : done
                        ? 'bg-emerald-900/80 text-emerald-200 border-emerald-400/60'
                        : 'bg-[#1a0a39] text-slate-300 border-purple-400/35 hover:border-amber-300'
                  }`}
                >
                  {done && !active ? '✓' : idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Maya & Byte Dialogue Card (removes double-card nesting) */}
        <div className="w-full bg-[#1a0a39]/80 border border-purple-400/30 rounded-2xl px-3.5 py-2.5 flex flex-col divide-y divide-white/10 text-left relative z-10">
          <div className="flex items-center gap-2.5 pb-2">
            <span className="w-7 h-7 rounded-full bg-purple-500/30 border border-purple-300 flex items-center justify-center text-sm shrink-0">
              🕵️‍♀️
            </span>
            <p className="text-xs sm:text-[13.5px] font-800 text-purple-100 leading-snug flex-1">
              <span className="text-purple-300 font-900">Maya: </span>
              <TypewriterText key={`maya-${current.id}`} text={current.mayaLine} speedMs={16} />
            </p>
            <button
              type="button"
              disabled={muted}
              onClick={() => playWonderDialogueSequence([`maya_ch${chapterNum}_intro`], false, true)}
              title="Listen to Maya"
              aria-label="Listen to Maya"
              className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/15 text-amber-300 flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-35 transition"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2.5 pt-2">
            <span className="w-7 h-7 rounded-full bg-amber-400 flex items-center justify-center text-sm shrink-0">
              🤖
            </span>
            <p className="text-xs sm:text-[14.5px] font-800 text-slate-100 leading-snug flex-1">
              <span className="text-amber-300 font-900">Byte: </span>
              <TypewriterText key={`byte-${current.id}`} text={current.byteIntro} speedMs={16} />
            </p>
            <button
              type="button"
              disabled={muted}
              onClick={() => playWonderDialogueSequence([`byte_ch${chapterNum}_intro`], false, true)}
              title="Listen to Byte"
              aria-label="Listen to Byte"
              className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/15 text-amber-300 flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-35 transition"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Focused Interactive Mystery Stage (single clean surface) */}
        <div className="w-full flex flex-col items-center gap-3 relative z-10">
          {stepIdx === 0 && (
            <Chapter1UnknownMessage
              muted={muted}
              isDiscovered={isDiscovered}
              onDiscover={markDiscovered}
            />
          )}
          {stepIdx === 1 && (
            <Chapter2AncientDoor
              muted={muted}
              isDiscovered={isDiscovered}
              onDiscover={markDiscovered}
            />
          )}
          {stepIdx === 2 && (
            <Chapter3DisappearingFootprints
              muted={muted}
              isDiscovered={isDiscovered}
              onDiscover={markDiscovered}
            />
          )}
          {stepIdx === 3 && (
            <Chapter4MindReadingBox
              muted={muted}
              isDiscovered={isDiscovered}
              onDiscover={markDiscovered}
            />
          )}
          {stepIdx === 4 && (
            <Chapter5SecretBehindWorld
              muted={muted}
              isDiscovered={isDiscovered}
              onDiscover={markDiscovered}
            />
          )}

          {/* Optional Investigator Clue */}
          {!isDiscovered && (
            <div className="flex flex-col items-center gap-1.5 w-full">
              <button
                type="button"
                onClick={handleToggleHint}
                className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display bg-[#1a0a39]/80 hover:bg-[#2a1760] border border-purple-400/35 text-purple-200 cursor-pointer transition"
              >
                <span>🔎</span>
                <span>{showHint ? 'Hide Detective Tip' : 'Need a Detective Tip?'}</span>
              </button>
              {showHint && (
                <div className="w-full max-w-xl px-3.5 py-2 rounded-xl bg-amber-950/75 border border-amber-400/45 text-amber-100 text-xs sm:text-sm font-bold text-left flex items-center justify-between gap-2 fade-in-up">
                  <span>🕵️‍♀️ Maya&apos;s Note: {current.hint}</span>
                  <button
                    type="button"
                    disabled={muted}
                    onClick={() => playWonderDialogueSequence([`maya_ch${chapterNum}_tip`], false, true)}
                    aria-label="Listen to Maya's tip"
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-amber-300 flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-35"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Suspenseful Discovery Reveal */}
          {isDiscovered && (
            <div className="w-full px-4 py-2.5 rounded-2xl bg-emerald-950/85 border border-emerald-400/60 text-emerald-100 text-xs sm:text-sm font-extrabold text-left flex items-center gap-2.5 fade-in-up">
              <span className="text-xl shrink-0">✨</span>
              <span className="leading-snug flex-1">{current.reflectionNote}</span>
              <button
                type="button"
                disabled={muted}
                onClick={() => playWonderDialogueSequence([`byte_ch${chapterNum}_reveal`], false, true)}
                aria-label="Replay discovery reveal"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-amber-300 flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-35"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Curiosity Teaser into Story Phase */}
        {allDiscovered && (
          <div className="w-full px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-900/80 via-indigo-900/80 to-purple-900/80 border border-amber-400/50 text-amber-100 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 fade-in-up relative z-10">
            <span className="text-lg">🌟</span>
            <span>
              All 5 secrets uncovered! Ready to see how Maya &amp; Byte build the real Python game in the Story?
            </span>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2.5 pt-1 relative z-10">
          <div className="flex items-center gap-2">
            {stepIdx > 0 && (
              <button
                type="button"
                onClick={() => handleGoChapter(stepIdx - 1)}
                className="btn-secondary text-sm px-4 py-2"
              >
                ← Previous
              </button>
            )}
            {stepIdx < WONDER_QUESTIONS.length - 1 && (
              <button
                type="button"
                onClick={() => handleGoChapter(stepIdx + 1)}
                className="btn-secondary text-sm px-4 py-2"
              >
                Next Chapter ({stepIdx + 2}/{WONDER_QUESTIONS.length}) →
              </button>
            )}
          </div>

          <button type="button" onClick={handleEnterStory} className="btn-gold text-sm sm:text-base px-6 py-2.5 ml-auto">
            <span>Enter the Story</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </PhaseShell>
  );
}
