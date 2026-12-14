import React, { useEffect, useState } from 'react';
import { PhaseShell } from '../components/shared/PhaseShell.jsx';
import { QuestionReplayButton } from '../components/shared/QuestionReplayButton.jsx';
import { CORE_FEEDBACK_MESSAGES } from '../data/feedbackData.js';
import { WONDER_QUESTIONS } from '../data/storyData.js';
import { narrateFeedback, narrateHint, narrateQuestion, stopNarration } from '../audio.js';

function WonderVisual({ item, isSolved }) {
  if (item.visualType === 'pattern_train' || item.visualType === 'candy_jars') {
    const isCandy = item.visualType === 'candy_jars';
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {item.visualItems.map((val, idx) => {
          const isMystery = val === '?';
          const display = isMystery && isSolved ? item.quickOptions[item.correctIdx] : val;
          return (
            <div key={idx} className="flex items-center gap-1.5 sm:gap-2">
              <div
                className={`min-w-[54px] sm:min-w-[64px] h-[54px] sm:h-[64px] rounded-2xl border-2 flex flex-col items-center justify-center font-display text-xl sm:text-2xl shadow-lg transition-all ${
                  isMystery
                    ? isSolved
                      ? 'bg-emerald-500 text-slate-950 border-white scale-105'
                      : 'bg-amber-400/20 text-amber-300 border-amber-400 border-dashed animate-pulse'
                    : 'bg-[#1a0a39] text-white border-purple-400/45'
                }`}
              >
                {isCandy && <span className="text-xs leading-none">🍬</span>}
                <span>{display}</span>
              </div>
              {idx < item.visualItems.length - 1 && (
                <span className="text-cyan-300 font-display text-sm sm:text-base">→</span>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (item.visualType === 'odd_one_out') {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-md">
        {item.visualCards.map((c, idx) => (
          <div
            key={idx}
            className="bg-[#1a0a39] border-2 border-purple-400/40 rounded-2xl p-3 flex flex-col items-center justify-center gap-1 shadow-md"
          >
            <span className="text-3xl sm:text-4xl">{c.emoji}</span>
            <span className="text-xs sm:text-sm font-extrabold text-slate-200">{c.label}</span>
          </div>
        ))}
      </div>
    );
  }

  if (item.visualType === 'number_line' || item.visualType === 'clue_range') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-xl">
        {item.visualRange.map((n) => {
          const inHighlight = item.highlightRange?.includes(n);
          const solvedNum = Number(item.quickOptions[item.correctIdx]);
          const isAnswer = isSolved && n === solvedNum;
          return (
            <div
              key={n}
              className={`w-9 h-10 sm:w-11 sm:h-11 rounded-xl border-2 flex items-center justify-center font-display text-base sm:text-lg transition ${
                isAnswer
                  ? 'bg-emerald-500 border-white text-slate-950 scale-110 shadow-[0_0_16px_rgba(52,211,153,0.7)]'
                  : inHighlight
                    ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                    : 'bg-[#1a0a39] border-purple-400/35 text-slate-300'
              }`}
            >
              {n}
            </div>
          );
        })}
      </div>
    );
  }

  return null;
}

export function WonderPhase({ muted, guesses: propGuesses, onSelectGuess, onNext }) {
  const [qIdx, setQIdx] = useState(0);
  const [localGuesses, setLocalGuesses] = useState({});
  const [showHint, setShowHint] = useState(false);

  const guesses = propGuesses || localGuesses;
  const current = WONDER_QUESTIONS[qIdx];
  const chosenOption = guesses[current.id];
  const isCorrectChoice = chosenOption != null && chosenOption === current.correctIdx;

  useEffect(() => {
    setShowHint(false);
    narrateQuestion(`question_${current.id}`, current.question, !muted);
    return () => stopNarration();
  }, [current.id, current.question, muted]);

  const handleSelectPrediction = (optIdx) => {
    if (chosenOption === optIdx) return;
    if (onSelectGuess) {
      onSelectGuess(current.id, optIdx);
    } else {
      setLocalGuesses((prev) => ({ ...prev, [current.id]: optIdx }));
    }
    const isRight = optIdx === current.correctIdx;
    narrateFeedback({
      feedbackText: isRight
        ? CORE_FEEDBACK_MESSAGES.wonder_correct
        : CORE_FEEDBACK_MESSAGES.wonder_wrong,
      explanationId: isRight ? `exp_${current.id}` : null,
      explanationText: isRight ? current.reflectionNote : null,
      category: isRight ? 'correct' : 'wrong',
      autoplay: !muted,
    });
  };

  const handleToggleHint = () => {
    const next = !showHint;
    setShowHint(next);
    if (next && !muted) {
      narrateHint(`hint_${current.id}`, current.hint, true);
    }
  };

  return (
    <PhaseShell>
      <div className="w-full max-w-3xl glass-card items-center text-center fade-in-up z-20 my-auto gap-4 sm:gap-5">
        <div className="w-full flex flex-col items-center">
          <div className="phase-band phase-band--wonder" />
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-400/40 text-purple-200 font-display text-sm mb-2">
            <span>🔮</span>
            <span>Phase 1: Wonder &amp; Curiosity</span>
          </div>
          <h2 className="text-main-heading text-purple-100">Let&apos;s Warm Up Your Detective Brain!</h2>
        </div>

        {/* Compact Sequence Stepper (One Puzzle at a Time) */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl surface-panel">
          <span className="text-supporting font-800 text-slate-200">
            Puzzle {qIdx + 1} of {WONDER_QUESTIONS.length} ·{' '}
            <span className="text-purple-300">{current.badge}</span>
          </span>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Wonder puzzles">
            {WONDER_QUESTIONS.map((item, idx) => {
              const solved = guesses[item.id] === item.correctIdx;
              const active = idx === qIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setQIdx(idx)}
                  aria-label={`Puzzle ${idx + 1}: ${item.badge}`}
                  className={`w-9 h-9 rounded-full font-display text-sm transition cursor-pointer border flex items-center justify-center ${
                    active
                      ? 'bg-purple-500 text-white border-white shadow-[0_0_12px_rgba(192,132,252,0.7)] scale-105'
                      : solved
                        ? 'bg-emerald-900/80 text-emerald-200 border-emerald-400/60'
                        : 'bg-[#1a0a39] text-slate-300 border-purple-400/35 hover:border-purple-300'
                  }`}
                >
                  {solved && !active ? '✓' : idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single Focused Question Card */}
        <div className="w-full bg-[#23164e]/95 border border-purple-400/35 rounded-2xl p-4 sm:p-6 flex flex-col items-center gap-4 shadow-xl">
          {/* Interactive Visual Clue */}
          <WonderVisual item={current} isSolved={isCorrectChoice} />

          <p className="text-body text-[17px] sm:text-[18px] text-slate-100 max-w-2xl leading-relaxed">
            {current.question}
          </p>

          {/* Compact Utility Row: Audio Replay + Clue Toggle */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <QuestionReplayButton
              muted={muted}
              label="Listen"
              onReplay={() => narrateQuestion(`question_${current.id}`, current.question, true)}
            />
            <button
              type="button"
              onClick={handleToggleHint}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13.5px] sm:text-sm font-display border transition cursor-pointer ${
                showHint
                  ? 'bg-amber-950/90 border-amber-400/70 text-amber-200'
                  : 'bg-[#1a0a39] hover:bg-[#2a1760] border-purple-400/40 text-purple-200 hover:text-white'
              }`}
            >
              <span>💡</span>
              <span>{showHint ? 'Hide Clue' : 'Need a Clue?'}</span>
            </button>
          </div>

          {showHint && (
            <div className="w-full px-4 py-3 rounded-xl bg-amber-950/75 border border-amber-400/50 text-amber-100 text-[14.5px] sm:text-[15px] font-bold flex items-center justify-between gap-3 text-left fade-in-up">
              <span>🤖 {current.hint}</span>
              <QuestionReplayButton
                muted={muted}
                label=""
                onReplay={() => narrateHint(`hint_${current.id}`, current.hint, true)}
              />
            </div>
          )}

          {/* Large Answer Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full pt-1">
            {current.quickOptions.map((opt, idx) => {
              const isPicked = chosenOption === idx;
              const isRight = idx === current.correctIdx;
              let chipClass =
                'bg-[#1a0a39]/90 border-2 border-purple-400/35 text-slate-100 hover:border-amber-300 hover:bg-[#261254]';
              if (chosenOption != null) {
                if (isCorrectChoice && isRight) {
                  chipClass =
                    'bg-emerald-600 border-2 border-emerald-300 text-white shadow-md scale-[1.02]';
                } else if (isPicked && !isRight) {
                  chipClass = 'bg-amber-700/85 border-2 border-amber-300 text-white';
                } else if (isCorrectChoice) {
                  chipClass = 'bg-[#1a0a39]/50 border border-white/10 text-slate-400 opacity-60';
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectPrediction(idx)}
                  className={`min-h-[58px] px-4 py-3 rounded-2xl text-[17px] sm:text-[19px] font-display leading-snug transition cursor-pointer flex items-center justify-center text-center ${chipClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Encouraging Feedback Banner */}
          {chosenOption != null && (
            <div
              className={`w-full px-4 py-3 rounded-xl text-[14.5px] sm:text-[15.5px] font-extrabold fade-in-up flex items-center justify-between gap-3 ${
                isCorrectChoice
                  ? 'bg-emerald-950/85 border border-emerald-400/60 text-emerald-200'
                  : 'bg-amber-950/85 border border-amber-400/60 text-amber-100'
              }`}
            >
              <span className="text-left leading-snug flex-1">
                {isCorrectChoice
                  ? `✅ ${CORE_FEEDBACK_MESSAGES.wonder_correct} 💡 ${current.reflectionNote}`
                  : `🤖 ${CORE_FEEDBACK_MESSAGES.wonder_wrong}`}
              </span>
              <QuestionReplayButton
                muted={muted}
                label=""
                onReplay={() =>
                  narrateFeedback({
                    feedbackText: isCorrectChoice
                      ? CORE_FEEDBACK_MESSAGES.wonder_correct
                      : CORE_FEEDBACK_MESSAGES.wonder_wrong,
                    explanationId: isCorrectChoice ? `exp_${current.id}` : null,
                    explanationText: isCorrectChoice ? current.reflectionNote : null,
                    category: isCorrectChoice ? 'correct' : 'wrong',
                    autoplay: true,
                  })
                }
              />
            </div>
          )}
        </div>

        {/* Clean Action Footer */}
        <div className="w-full flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">
            {qIdx > 0 && (
              <button
                type="button"
                onClick={() => setQIdx((i) => i - 1)}
                className="btn-secondary text-[15px] px-5"
              >
                ← Back
              </button>
            )}
            {qIdx < WONDER_QUESTIONS.length - 1 && (
              <button
                type="button"
                onClick={() => setQIdx((i) => i + 1)}
                className="btn-secondary text-[15px] px-5"
              >
                Next Puzzle ({qIdx + 2}/{WONDER_QUESTIONS.length}) →
              </button>
            )}
          </div>

          <button type="button" onClick={onNext} className="btn-gold ml-auto">
            <span>Read the Story</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </PhaseShell>
  );
}
