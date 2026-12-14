import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { PhaseShell } from '../components/shared/PhaseShell.jsx';
import { QuestionReplayButton } from '../components/shared/QuestionReplayButton.jsx';
import { NumberGuessingGame } from '../components/NumberGuessingGame.jsx';
import { BgSymbols } from '../components/TopNav.jsx';
import { CORE_FEEDBACK_MESSAGES } from '../data/feedbackData.js';
import { REFLECT_HINTS } from '../utils/hintInventory.js';
import {
  CONFIDENCE_LEVELS,
  KEY_TAKEAWAYS,
  REFLECT_CODE_CHALLENGE,
  REFLECT_RECAP_QUESTIONS,
} from '../data/storyData.js';
import { PRACTICE_WORLDS } from '../data/practiceData.js';
import {
  narrateCompletion,
  narrateFeedback,
  narrateHint,
  narrateQuestion,
  playChime,
  stopNarration,
} from '../audio.js';

export function ReflectPhase({
  xp,
  stars,
  bestStreak,
  worldResults,
  reflectState,
  onUpdateReflect,
  muted,
  onComplete,
}) {
  const [recapIdx, setRecapIdx] = useState(0);
  const [localRecapAnswers, setLocalRecapAnswers] = useState({});
  const [localCodeAnswer, setLocalCodeAnswer] = useState(null);
  const [localGameWon, setLocalGameWon] = useState(false);
  const [localConfidence, setLocalConfidence] = useState(null);
  const [reflectHintLevel, setReflectHintLevel] = useState(0);

  const recapAnswers = reflectState ? reflectState.recapAnswers : localRecapAnswers;
  const codeAnswer = reflectState ? reflectState.codeChallengeAnswer : localCodeAnswer;
  const gameWon = reflectState ? reflectState.guessingGameWon : localGameWon;
  const confidence = reflectState ? reflectState.confidence : localConfidence;

  const setRecapAnswer = (qId, oIdx) => {
    if (onUpdateReflect) {
      onUpdateReflect((prev) => ({
        ...prev,
        recapAnswers: { ...prev.recapAnswers, [qId]: oIdx },
      }));
    } else {
      setLocalRecapAnswers((prev) => ({ ...prev, [qId]: oIdx }));
    }
  };

  const setCodeAnswer = (oIdx) => {
    if (onUpdateReflect) onUpdateReflect({ codeChallengeAnswer: oIdx });
    else setLocalCodeAnswer(oIdx);
  };

  const markGameWon = () => {
    if (onUpdateReflect) onUpdateReflect({ guessingGameWon: true });
    else setLocalGameWon(true);
  };

  const setConfidence = (val) => {
    if (onUpdateReflect) onUpdateReflect({ confidence: val });
    else setLocalConfidence(val);
  };

  const activeRecap = REFLECT_RECAP_QUESTIONS[recapIdx];
  const recapSolvedCount = REFLECT_RECAP_QUESTIONS.filter(
    (q) => recapAnswers[q.id] === q.correctIndex
  ).length;

  useEffect(() => {
    narrateQuestion(`question_reflect_${activeRecap.id}`, activeRecap.question, !muted);
    return () => stopNarration();
  }, [activeRecap.id, activeRecap.question, muted]);

  const handleSubmit = () => {
    if (!muted) {
      narrateCompletion(CORE_FEEDBACK_MESSAGES.reflect_done, true);
    }
    try {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    } catch {
      // ignore confetti errors
    }
    onComplete(confidence);
  };

  const allRecapSolved = recapSolvedCount === REFLECT_RECAP_QUESTIONS.length;
  const codeSolved = codeAnswer === REFLECT_CODE_CHALLENGE.correctIndex;
  const canComplete = allRecapSolved && codeSolved && gameWon && Boolean(confidence);

  return (
    <PhaseShell>
      <div className="w-full max-w-5xl glass-card items-center fade-in-up z-20 my-auto gap-4 sm:gap-5">
        <div className="w-full flex flex-col items-center">
          <div className="phase-band phase-band--reflect" />
          <h2 className="text-main-heading flex items-center gap-2.5 text-center">
            <span>🏆</span>
            <span>Reflect &amp; Detective Recap</span>
          </h2>
        </div>

        {/* Score Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
          <div className="bg-[#23164e]/95 border-2 border-purple-400/35 rounded-2xl p-3.5 sm:p-4 flex flex-col items-center text-center shadow-lg">
            <span className="text-2xl">✨</span>
            <span className="text-number text-amber-400 mt-0.5">{xp}</span>
            <span className="text-label mt-0.5">Total XP</span>
          </div>

          <div className="bg-[#23164e]/95 border-2 border-purple-400/35 rounded-2xl p-3.5 sm:p-4 flex flex-col items-center text-center shadow-lg">
            <span className="text-2xl">⭐</span>
            <span className="text-number text-amber-400 mt-0.5">{stars} / 30</span>
            <span className="text-label mt-0.5">Stars Earned</span>
          </div>

          <div className="bg-[#23164e]/95 border-2 border-purple-400/35 rounded-2xl p-3.5 sm:p-4 flex flex-col items-center text-center shadow-lg">
            <span className="text-2xl">🔥</span>
            <span className="text-number text-amber-400 mt-0.5">{bestStreak}</span>
            <span className="text-label mt-0.5">Best World Stars</span>
          </div>
        </div>

        {/* World Results Strip */}
        <div className="w-full flex flex-col items-center gap-2">
          <span className="text-label text-amber-300">World Results Overview</span>
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 w-full">
            {PRACTICE_WORLDS.map((w, idx) => {
              const res = worldResults[idx];
              return (
                <div
                  key={w.id}
                  className="bg-[#1d0f49]/85 border border-purple-400/35 rounded-xl p-2 flex flex-col items-center justify-between text-center"
                >
                  <span className="text-[13px] font-black text-slate-200">W{idx + 1}</span>
                  <span className="text-sm font-900 text-amber-400">
                    {res != null && res > 0 ? `${res}★` : '—'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Important Things We Learned + 5 Recap Questions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
          <div className="bg-[#180c3b]/95 border border-purple-400/35 rounded-2xl p-4 sm:p-5 text-left flex flex-col gap-2.5">
            <h3 className="text-card-heading text-cyan-300">Important Things We Learned</h3>
            {KEY_TAKEAWAYS.map((tip, i) => (
              <div
                key={i}
                className="text-[15px] sm:text-base font-extrabold text-slate-100 flex items-start gap-2 leading-relaxed"
              >
                <span className="text-amber-400 shrink-0">✦</span>
                <span>{tip}</span>
              </div>
            ))}
          </div>

          {/* 5 Interactive Recap Questions */}
          <div className="bg-[#180c3b]/95 border border-purple-400/35 rounded-2xl p-4 sm:p-5 text-left flex flex-col justify-between gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-label text-emerald-300">
                Quick Recap ({recapSolvedCount}/5 Correct)
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (reflectHintLevel < REFLECT_HINTS.length) {
                      const next = reflectHintLevel + 1;
                      setReflectHintLevel(next);
                      if (!muted) narrateHint(`hint_reflect_${next}`, REFLECT_HINTS[next - 1], true);
                    } else if (!muted) {
                      narrateHint(`hint_reflect_${reflectHintLevel}`, REFLECT_HINTS[reflectHintLevel - 1], true);
                    }
                  }}
                  className="min-h-[34px] px-3 py-1 rounded-full bg-purple-900/75 hover:bg-purple-800 border border-purple-400/45 text-[13px] font-black text-purple-100 cursor-pointer"
                >
                  💡 Clue
                </button>
                <QuestionReplayButton
                  muted={muted}
                  label=""
                  onReplay={() =>
                    narrateQuestion(`question_reflect_${activeRecap.id}`, activeRecap.question, true)
                  }
                />
                {REFLECT_RECAP_QUESTIONS.map((rq, idx) => (
                  <button
                    key={rq.id}
                    onClick={() => setRecapIdx(idx)}
                    className={`w-8 h-8 rounded-full text-xs font-black cursor-pointer transition ${
                      idx === recapIdx
                        ? 'bg-amber-400 text-slate-950'
                        : recapAnswers[rq.id] === rq.correctIndex
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white/10 text-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-body text-[16px] sm:text-[17px] text-white font-extrabold leading-snug">
              {activeRecap.question}
            </p>

            <div className="flex flex-col gap-2">
              {activeRecap.options.map((opt, oIdx) => {
                const chosen = recapAnswers[activeRecap.id];
                const isThis = chosen === oIdx;
                const isRight = oIdx === activeRecap.correctIndex;
                return (
                  <button
                    key={oIdx}
                    onClick={() => {
                      if (recapAnswers[activeRecap.id] === oIdx) return;
                      setRecapAnswer(activeRecap.id, oIdx);
                      const ok = oIdx === activeRecap.correctIndex;
                      narrateFeedback({
                        feedbackText: ok
                          ? CORE_FEEDBACK_MESSAGES.reflect_recap_correct
                          : CORE_FEEDBACK_MESSAGES.reflect_recap_wrong,
                        category: ok ? 'correct' : 'wrong',
                        autoplay: !muted,
                      });
                    }}
                    className={`min-h-[42px] px-3.5 py-2 rounded-xl text-[14.5px] font-extrabold cursor-pointer transition border text-left ${
                      chosen === activeRecap.correctIndex && isRight
                        ? 'bg-emerald-600 text-white border-emerald-300'
                        : isThis
                          ? 'bg-amber-700 text-white border-amber-300'
                          : 'bg-white/10 text-slate-100 border-white/20 hover:border-cyan-300'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {reflectHintLevel > 0 && (
              <div className="flex items-center justify-between gap-2 text-[14px] font-bold text-amber-200 bg-amber-950/65 border border-amber-400/40 px-3 py-2 rounded-xl">
                <span>💡 {REFLECT_HINTS[reflectHintLevel - 1]}</span>
              </div>
            )}

            {recapAnswers[activeRecap.id] != null && (
              <div
                className={`text-[14px] font-extrabold px-3 py-2 rounded-xl border ${
                  recapAnswers[activeRecap.id] === activeRecap.correctIndex
                    ? 'bg-emerald-950/75 border-emerald-400/50 text-emerald-200'
                    : 'bg-amber-950/75 border-amber-400/50 text-amber-200'
                }`}
              >
                {recapAnswers[activeRecap.id] === activeRecap.correctIndex
                  ? CORE_FEEDBACK_MESSAGES.reflect_recap_correct
                  : CORE_FEEDBACK_MESSAGES.reflect_recap_wrong}
              </div>
            )}
          </div>
        </div>

        {/* Python Code Understanding Challenge */}
        <div className="w-full bg-[#180c3b]/95 border-2 border-cyan-400/35 rounded-2xl p-4 sm:p-5 text-left flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-card-heading text-cyan-300">
              🐍 Mini Python Code Challenge
            </h3>
            <div className="flex items-center gap-2">
              <QuestionReplayButton
                muted={muted}
                label="Listen"
                onReplay={() =>
                  narrateQuestion('question_reflect_code', REFLECT_CODE_CHALLENGE.question, true)
                }
              />
              <span className={`text-xs font-black px-3 py-1 rounded-full border ${codeSolved ? 'bg-emerald-800/70 border-emerald-400 text-emerald-200' : 'bg-white/10 border-white/20 text-slate-300'}`}>
                {codeSolved ? '✅ Solved!' : 'Pick the output'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <pre className="bg-[#09041c] border border-cyan-400/40 rounded-2xl p-3.5 font-mono text-xs sm:text-sm text-cyan-200 overflow-x-auto leading-relaxed">
              {REFLECT_CODE_CHALLENGE.codeLines.join('\n')}
            </pre>

            <div className="flex flex-col gap-2">
              <p className="text-body text-[15.5px] sm:text-base text-white font-extrabold">
                {REFLECT_CODE_CHALLENGE.question}
              </p>
              {REFLECT_CODE_CHALLENGE.options.map((opt, idx) => {
                const picked = codeAnswer === idx;
                const isRight = idx === REFLECT_CODE_CHALLENGE.correctIndex;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setCodeAnswer(idx);
                      if (isRight) {
                        narrateFeedback({
                          feedbackText: CORE_FEEDBACK_MESSAGES.reflect_recap_correct,
                          explanationId: 'exp_reflect_code',
                          explanationText: REFLECT_CODE_CHALLENGE.explanation,
                          category: 'correct',
                          autoplay: !muted,
                        });
                      } else {
                        playChime('wrong');
                      }
                    }}
                    className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-extrabold text-left border transition cursor-pointer ${
                      codeSolved && isRight
                        ? 'bg-emerald-600 text-white border-emerald-300'
                        : picked && !isRight
                          ? 'bg-amber-700 text-white border-amber-300'
                          : 'bg-[#1a0a39] text-slate-100 border-purple-400/40 hover:border-cyan-300'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
              {codeAnswer != null && (
                <p className={`text-xs sm:text-sm font-extrabold mt-1 ${codeSolved ? 'text-emerald-300' : 'text-amber-200'}`}>
                  {codeSolved
                    ? `✅ ${REFLECT_CODE_CHALLENGE.explanation}`
                    : '🤖 Good try! Compare guess (4) and secret_number (6) line by line!'}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Final Number Guessing Game Challenge */}
        <div className="w-full flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-label text-amber-300">
              🎯 Final Challenge: Beat Byte&apos;s Number Guessing Game once!
            </span>
            <span className={`text-xs font-black px-3 py-1 rounded-full border ${gameWon ? 'bg-emerald-800/70 border-emerald-400 text-emerald-200' : 'bg-white/10 border-white/20 text-slate-300'}`}>
              {gameWon ? '✅ Challenge Won!' : 'Find the secret number'}
            </span>
          </div>
          <NumberGuessingGame
            title="Final Detective Guessing Challenge"
            compact
            muted={muted}
            onWin={markGameWon}
          />
        </div>

        {/* Confidence Check-In */}
        <div className="w-full flex flex-wrap items-center justify-center gap-2.5">
          <span className="text-label text-slate-200 mr-1">How do you feel now?</span>
          {CONFIDENCE_LEVELS.map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => setConfidence(lvl.id)}
              className={`min-h-[42px] px-4 py-1.5 rounded-full font-display text-[14.5px] sm:text-[15.5px] cursor-pointer transition border-2 ${
                confidence === lvl.id
                  ? 'bg-amber-400 text-slate-950 border-white shadow-md scale-105'
                  : 'bg-[#1a0a39] text-slate-100 border-purple-400/35 hover:border-amber-300'
              }`}
            >
              {lvl.emoji} {lvl.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2">
          <button
            disabled={!canComplete}
            onClick={handleSubmit}
            className="btn-gold px-8 py-3 shadow-[0_0_25px_rgba(250,204,21,0.6)] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span>Claim Detective Certificate! 🎓</span>
          </button>
          {!canComplete && (
            <span className="text-xs font-bold text-slate-300 text-center">
              Finish Quick Recap ({recapSolvedCount}/5), Python Challenge ({codeSolved ? '✓' : '0/1'}), Guessing Game ({gameWon ? '✓' : '0/1'}), and Confidence Check!
            </span>
          )}
        </div>
      </div>
    </PhaseShell>
  );
}

export function CelebrationScreen({ xp, stars, confidence, onRestart }) {
  useEffect(() => {
    try {
      confetti({ particleCount: 160, spread: 95, origin: { y: 0.5 } });
    } catch {
      // ignore
    }
  }, []);

  const confObj = CONFIDENCE_LEVELS.find((c) => c.id === confidence);

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-center p-4 relative select-none z-20">
      <BgSymbols />

      {/* Certificate-Style Achievement Card */}
      <div className="w-full max-w-lg glass-card items-center text-center fade-in-up z-30 my-auto gap-4 border-2 border-amber-400/60 shadow-[0_0_50px_rgba(250,204,21,0.25)]">
        <div className="w-full border-2 border-dashed border-amber-400/45 rounded-2xl p-5 flex flex-col items-center gap-3.5 bg-[#1a0a39]/70">
          <span className="text-5xl animate-bounce">🎓🏆</span>

          <div className="bg-[#23164e] border border-amber-400/55 text-amber-300 text-xs sm:text-sm font-black px-4 py-1 rounded-full tracking-wide uppercase">
            Official Certificate · Grade 4 Logic &amp; Python
          </div>

          <h1 className="text-main-heading text-amber-300">
            Master Logic Detective!
          </h1>

          <p className="text-body text-slate-100 leading-relaxed font-extrabold">
            Congratulations, Detective! You can now think like a programmer!
          </p>

          <p className="text-supporting text-slate-300">
            You mastered number patterns, logical clues, variables, <code className="text-cyan-300">if/else</code>, <code className="text-cyan-300">while</code> loops, and the Python Number Guessing Game with Maya &amp; Byte!
          </p>

          {confObj && (
            <div className="px-4 py-1.5 rounded-full bg-purple-900/65 border border-purple-400/45 text-sm font-extrabold text-purple-100">
              Self-Check: {confObj.emoji} {confObj.label}
            </div>
          )}

          <div className="w-full bg-[#11072d] border border-white/15 rounded-2xl p-4 flex justify-around items-center">
            <div className="flex flex-col items-center">
              <span className="text-amber-400 font-display text-2xl">{xp} XP</span>
              <span className="text-slate-300 text-sm">Total Score</span>
            </div>
            <div className="h-10 w-px bg-white/15" />
            <div className="flex flex-col items-center">
              <span className="text-amber-300 font-display text-2xl">{stars} ⭐</span>
              <span className="text-slate-300 text-sm">Stars Earned</span>
            </div>
          </div>

          <button onClick={onRestart} className="btn-gold px-8 py-3 mt-1">
            🔄 Play Module Again
          </button>
        </div>
      </div>
    </div>
  );
}
