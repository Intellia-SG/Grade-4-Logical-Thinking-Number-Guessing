import React, { useState } from 'react';
import { SIM_FEEDBACK_MESSAGES } from '../../data/feedbackData.js';
import { STATION_2_ACTIVITIES } from '../../data/simulationData.js';
import { QuestionReplayButton } from '../shared/QuestionReplayButton.jsx';
import { narrateFeedback, narrateHint, narratePythonConcept, playChime } from '../../audio.js';

export function Station2Discovery({ actIdx, muted, onCompleteActivity }) {
  // 2A: Follow the Instructions (order 4 steps & run Byte)
  const [ordered2A, setOrdered2A] = useState([]);
  const [runningStep, setRunningStep] = useState(-1);
  const [feedback2A, setFeedback2A] = useState(null);
  const [showHint2A, setShowHint2A] = useState(false);

  // 2B: Make a Decision (if / else live tester)
  const [testGuess, setTestGuess] = useState(7);
  const [testedBig, setTestedBig] = useState(false);
  const [testedSmall, setTestedSmall] = useState(false);
  const [feedback2B, setFeedback2B] = useState(null);
  const [showHint2B, setShowHint2B] = useState(false);

  // 2C: Repeat the Action (while loop robot hop)
  const [robotSteps, setRobotSteps] = useState(0);
  const [loopDone, setLoopDone] = useState(false);
  const [feedback2C, setFeedback2C] = useState(null);
  const [showHint2C, setShowHint2C] = useState(false);

  // =========================================================================
  // ACTIVITY 2A: FOLLOW THE INSTRUCTIONS
  // =========================================================================
  if (actIdx === 0) {
    const cfg = STATION_2_ACTIVITIES.act2A;

    const addStep = (step) => {
      if (ordered2A.some((s) => s.id === step.id)) return;
      setOrdered2A((prev) => [...prev, step]);
      setFeedback2A(null);
      setRunningStep(-1);
      playChime('step');
    };

    const runByte = () => {
      if (ordered2A.length < 4) {
        setFeedback2A({ ok: false, msg: 'Pick all 4 instruction cards first!' });
        return;
      }
      const isOrderRight = ordered2A.every((s, idx) => s.order === idx + 1);
      if (!isOrderRight) {
        playChime('wrong');
        setFeedback2A({
          ok: false,
          msg: 'Oops! Byte got confused by the order. Tap Clear and start with "Pick a secret number"!',
        });
        return;
      }
      setRunningStep(0);
      playChime('step');
      [1, 2, 3].forEach((stepIdx) => {
        setTimeout(() => {
          setRunningStep(stepIdx);
          if (stepIdx === 3) {
            onCompleteActivity('2A');
            const msg = SIM_FEEDBACK_MESSAGES.sim2a_complete;
            setFeedback2A({ ok: true, msg });
            narrateFeedback({ feedbackText: msg, category: 'correct', autoplay: !muted });
          }
        }, stepIdx * 450);
      });
    };

    return (
      <div className="flex flex-col items-center gap-4 bg-[#23164e]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {/* Jumbled Instruction Cards */}
          <div className="bg-[#1a0a39] border border-purple-400/35 rounded-2xl p-3.5 flex flex-col gap-2">
            <span className="text-label text-cyan-300 text-left">Tap cards in order:</span>
            {cfg.steps.map((step) => {
              const used = ordered2A.some((s) => s.id === step.id);
              return (
                <button
                  key={step.id}
                  disabled={used}
                  onClick={() => addStep(step)}
                  className={`w-full min-h-[46px] px-3.5 py-2 rounded-xl border-2 text-left text-sm sm:text-[15px] font-extrabold flex items-center gap-2.5 transition ${
                    used
                      ? 'bg-white/5 border-white/10 text-slate-500 opacity-45 cursor-not-allowed'
                      : 'bg-[#23164e] border-purple-400/45 text-white hover:border-amber-300 cursor-pointer'
                  }`}
                >
                  <span className="text-xl">{step.emoji}</span>
                  <span>{step.text}</span>
                </button>
              );
            })}
          </div>

          {/* Byte's Program Slots */}
          <div className="bg-[#11072d] border border-cyan-400/35 rounded-2xl p-3.5 flex flex-col gap-2">
            <span className="text-label text-amber-300 text-left">Byte&apos;s Step-by-Step Plan:</span>
            {[0, 1, 2, 3].map((slot) => {
              const item = ordered2A[slot];
              const isRunning = runningStep === slot;
              const isDone = runningStep > slot;
              return (
                <div
                  key={slot}
                  className={`min-h-[46px] px-3.5 py-2 rounded-xl border-2 flex items-center gap-2.5 text-left text-sm sm:text-[15px] font-extrabold transition ${
                    isRunning
                      ? 'bg-amber-400 text-slate-950 border-white scale-[1.02]'
                      : isDone
                        ? 'bg-emerald-800/70 border-emerald-400 text-emerald-100'
                        : item
                          ? 'bg-[#23164e] border-cyan-400/50 text-white'
                          : 'bg-white/5 border-white/15 border-dashed text-slate-400'
                  }`}
                >
                  <span className="font-display w-6 shrink-0">#{slot + 1}</span>
                  {item ? (
                    <>
                      <span>{item.emoji}</span>
                      <span>{item.text}</span>
                    </>
                  ) : (
                    <span>Tap a step...</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button onClick={runByte} className="btn-gold px-7 py-2 text-sm sm:text-base">
            ▶ Run Byte!
          </button>
          <button
            onClick={() => {
              setOrdered2A([]);
              setRunningStep(-1);
              setFeedback2A(null);
            }}
            className="btn-secondary px-4 py-2 text-sm"
          >
            🔄 Clear
          </button>
          <button
            onClick={() => {
              const next = !showHint2A;
              setShowHint2A(next);
              if (next && !muted) narrateHint('hint_sim_2a', cfg.hint, true);
            }}
            className="min-h-[38px] bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-100 font-display text-sm px-4 py-1.5 rounded-full cursor-pointer"
          >
            💡 Clue
          </button>
        </div>

        {showHint2A && (
          <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-[14.5px] font-bold w-full text-left">
            💡 {cfg.hint}
          </div>
        )}

        {feedback2A && (
          <div
            className={`p-3.5 rounded-xl text-[14.5px] sm:text-[15.5px] font-900 w-full text-left border fade-in-up ${
              feedback2A.ok
                ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/60'
                : 'bg-amber-950/90 text-amber-200 border-amber-400/60'
            }`}
          >
            {feedback2A.msg}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // ACTIVITY 2B: MAKE A DECISION (IF & ELSE)
  // =========================================================================
  if (actIdx === 1) {
    const cfg = STATION_2_ACTIVITIES.act2B;
    const isBigger = testGuess > 5;

    const handlePickNumber = (num) => {
      setTestGuess(num);
      const nextBig = testedBig || num > 5;
      const nextSmall = testedSmall || num <= 5;
      setTestedBig(nextBig);
      setTestedSmall(nextSmall);
      playChime('step');

      if (nextBig && nextSmall) {
        onCompleteActivity('2B');
        const msg = SIM_FEEDBACK_MESSAGES.sim2b_complete;
        setFeedback2B({ ok: true, msg });
        narrateFeedback({ feedbackText: msg, category: 'correct', autoplay: !muted });
      }
    };

    return (
      <div className="flex flex-col items-center gap-4 bg-[#23164e]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl">
        {/* Number Selector 1..10 */}
        <div className="w-full flex flex-col items-center gap-2">
          <span className="text-label text-cyan-300">
            Tap a number for <code className="text-amber-300">guess</code> (test BOTH &gt; 5 and ≤ 5):
          </span>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 w-full max-w-xl">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <button
                key={num}
                onClick={() => handlePickNumber(num)}
                className={`min-h-[44px] rounded-xl font-display text-lg border-2 cursor-pointer transition ${
                  testGuess === num
                    ? 'bg-amber-400 text-slate-950 border-white scale-105 shadow-md'
                    : 'bg-[#1a0a39] text-white border-purple-400/40 hover:border-cyan-400'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        {/* Live IF / ELSE Visual Gate + Python Code */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full items-stretch">
          <div className="bg-[#0e0626] border border-cyan-400/40 rounded-2xl p-4 text-left font-mono text-sm leading-relaxed flex flex-col justify-center">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <div className="text-amber-300 font-bold">guess = {testGuess}</div>
              <div className="flex items-center gap-1.5">
                <QuestionReplayButton
                  muted={muted}
                  label="IF"
                  onReplay={() => narratePythonConcept('python_if', null, true)}
                />
                <QuestionReplayButton
                  muted={muted}
                  label="ELSE"
                  onReplay={() => narratePythonConcept('python_else', null, true)}
                />
              </div>
            </div>
            <div className={`px-2 py-1 rounded ${isBigger ? 'bg-emerald-500/30 text-emerald-200 font-bold' : 'text-slate-400'}`}>
              if guess &gt; 5:
              <div className="pl-4">print(&quot;BIGGER than 5!&quot;)</div>
            </div>
            <div className={`px-2 py-1 rounded mt-1 ${!isBigger ? 'bg-sky-500/30 text-sky-200 font-bold' : 'text-slate-400'}`}>
              else:
              <div className="pl-4">print(&quot;5 or SMALLER!&quot;)</div>
            </div>
          </div>

          <div
            className={`rounded-2xl p-4 border-2 flex flex-col items-center justify-center text-center gap-2 transition ${
              isBigger
                ? 'bg-emerald-950/75 border-emerald-400 text-emerald-100'
                : 'bg-sky-950/75 border-sky-400 text-sky-100'
            }`}
          >
            <span className="text-4xl">🤖</span>
            <span className="text-xs font-black uppercase tracking-wider opacity-85">
              {isBigger ? 'IF branch ran!' : 'ELSE branch ran!'}
            </span>
            <span className="font-display text-xl sm:text-2xl text-white">
              {isBigger ? '"BIGGER than 5!"' : '"5 or SMALLER!"'}
            </span>
          </div>
        </div>

        {/* Branch Checklist */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold">
          <span className={`px-3 py-1 rounded-full border ${testedBig ? 'bg-emerald-900/70 border-emerald-400 text-emerald-200' : 'bg-white/5 border-white/15 text-slate-300'}`}>
            {testedBig ? '✅' : '⬜'} Tested number &gt; 5 (IF)
          </span>
          <span className={`px-3 py-1 rounded-full border ${testedSmall ? 'bg-emerald-900/70 border-emerald-400 text-emerald-200' : 'bg-white/5 border-white/15 text-slate-300'}`}>
            {testedSmall ? '✅' : '⬜'} Tested number ≤ 5 (ELSE)
          </span>
          <button
            onClick={() => {
              const next = !showHint2B;
              setShowHint2B(next);
              if (next && !muted) narrateHint('hint_sim_2b', cfg.hint, true);
            }}
            className="min-h-[34px] bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-100 font-display text-xs px-3.5 py-1 rounded-full cursor-pointer"
          >
            💡 Clue
          </button>
        </div>

        {showHint2B && (
          <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-[14.5px] font-bold w-full text-left">
            💡 {cfg.hint}
          </div>
        )}

        {feedback2B && (
          <div className="p-3.5 rounded-xl text-[14.5px] sm:text-[15.5px] font-900 w-full text-left border bg-emerald-950/90 text-emerald-300 border-emerald-400/60 fade-in-up">
            {feedback2B.msg}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // ACTIVITY 2C: REPEAT THE ACTION (WHILE LOOP)
  // =========================================================================
  const cfg = STATION_2_ACTIVITIES.act2C;
  const reachedTarget = robotSteps >= cfg.target;

  const stepLoop = () => {
    if (reachedTarget) return;
    const next = robotSteps + 1;
    setRobotSteps(next);
    playChime('step');
    if (next >= cfg.target) {
      setLoopDone(true);
      onCompleteActivity('2C');
      const msg = SIM_FEEDBACK_MESSAGES.sim2c_complete;
      setFeedback2C({ ok: true, msg });
      narrateFeedback({ feedbackText: msg, category: 'correct', autoplay: !muted });
    }
  };

  const resetLoop = () => {
    setRobotSteps(0);
    setLoopDone(false);
    setFeedback2C(null);
  };

  return (
    <div className="flex flex-col items-center gap-4 bg-[#23164e]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl">
      {/* Visual Robot Track */}
      <div className="w-full grid grid-cols-6 gap-2 max-w-xl">
        {[0, 1, 2, 3, 4, 5].map((tile) => {
          const isHere = robotSteps === tile;
          const isTreasure = tile === 5;
          const isVisited = tile < robotSteps;
          return (
            <div
              key={tile}
              className={`min-h-[72px] rounded-2xl border-2 flex flex-col items-center justify-center p-2 transition-all ${
                isHere
                  ? 'bg-amber-400 text-slate-950 border-white scale-105 shadow-[0_0_20px_rgba(250,204,21,0.7)]'
                  : isVisited
                    ? 'bg-emerald-800/50 border-emerald-400/60 text-emerald-200'
                    : 'bg-[#1a0a39] border-purple-400/35 text-slate-300'
              }`}
            >
              <span className="text-2xl leading-none">
                {isHere ? (isTreasure ? '🏆' : '🤖') : isTreasure ? '💎' : '•'}
              </span>
              <span className="text-xs font-black mt-1">Tile {tile}</span>
            </div>
          );
        })}
      </div>

      {/* Live Python Loop Box */}
      <div className="w-full max-w-xl bg-[#0e0626] border border-cyan-400/40 rounded-2xl p-4 text-left font-mono text-sm leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-2 text-amber-300 font-bold mb-1">
          <span>steps = {robotSteps}</span>
          <div className="flex items-center gap-2">
            <span>{robotSteps < 5 ? 'steps < 5 is TRUE → Keep looping!' : 'steps < 5 is FALSE → Stop loop!'}</span>
            <QuestionReplayButton
              muted={muted}
              label="While"
              onReplay={() => narratePythonConcept('python_while', null, true)}
            />
          </div>
        </div>
        <div className={`px-2 py-1 rounded ${!reachedTarget ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400'}`}>
          while steps &lt; 5:
          <div className="pl-4">steps = steps + 1</div>
        </div>
        <div className={`px-2 py-1 rounded mt-1 ${reachedTarget ? 'bg-emerald-500/30 text-emerald-200 font-bold' : 'text-slate-500'}`}>
          print(&quot;Byte reached the treasure!&quot;)
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          disabled={reachedTarget}
          onClick={stepLoop}
          className="btn-gold px-7 py-2 text-sm sm:text-base disabled:opacity-45"
        >
          {reachedTarget ? '🎉 Loop Finished!' : `Hop 1 Step (${robotSteps}/5) →`}
        </button>
        <button onClick={resetLoop} className="btn-secondary px-4 py-2 text-sm">
          🔄 Reset
        </button>
        <button
          onClick={() => {
            const next = !showHint2C;
            setShowHint2C(next);
            if (next && !muted) narrateHint('hint_sim_2c', cfg.hint, true);
          }}
          className="min-h-[38px] bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-100 font-display text-sm px-4 py-1.5 rounded-full cursor-pointer"
        >
          💡 Clue
        </button>
      </div>

      {showHint2C && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-[14.5px] font-bold w-full text-left flex items-center justify-between gap-2">
          <span>💡 {cfg.hint}</span>
          <QuestionReplayButton muted={muted} label="" onReplay={() => narrateHint('hint_sim_2c', cfg.hint, true)} />
        </div>
      )}

      {loopDone && feedback2C && (
        <div className="p-3.5 rounded-xl text-[14.5px] sm:text-[15.5px] font-900 w-full text-left border bg-emerald-950/90 text-emerald-300 border-emerald-400/60 fade-in-up">
          {feedback2C.msg}
        </div>
      )}
    </div>
  );
}
