import React, { useState } from 'react';
import { SIM_FEEDBACK_MESSAGES } from '../../data/feedbackData.js';
import { STATION_3_ACTIVITIES } from '../../data/simulationData.js';
import { QuestionReplayButton } from '../shared/QuestionReplayButton.jsx';
import { narrateFeedback, narrateHint, narratePythonConcept, playChime } from '../../audio.js';

export function Station3Challenge({ actIdx, muted, onCompleteActivity }) {
  // 3A: Variables & random.randint(1, 10)
  const [boxValue, setBoxValue] = useState(null);
  const [didFixed7, setDidFixed7] = useState(false);
  const [didRandom, setDidRandom] = useState(false);
  const [showHint3A, setShowHint3A] = useState(false);

  // 3B: Check the Guess
  const [secret3B, setSecret3B] = useState(6);
  const [guess3B, setGuess3B] = useState(null);
  const [status3B, setStatus3B] = useState('waiting'); // 'waiting' | 'high' | 'low' | 'win'
  const [showHint3B, setShowHint3B] = useState(false);

  // 3C: Build the Game Logic (4 code blocks)
  const [assembled3C, setAssembled3C] = useState([]);
  const [feedback3C, setFeedback3C] = useState(null);
  const [showHint3C, setShowHint3C] = useState(false);

  // =========================================================================
  // ACTIVITY 3A: PICK A SECRET NUMBER (VARIABLES & RANDOM)
  // =========================================================================
  if (actIdx === 0) {
    const cfg = STATION_3_ACTIVITIES.act3A;

    const storeSeven = () => {
      setBoxValue(7);
      const nextFixed = true;
      setDidFixed7(nextFixed);
      playChime('step');
      if (nextFixed && didRandom) {
        onCompleteActivity('3A');
        narrateFeedback({ feedbackText: SIM_FEEDBACK_MESSAGES.sim3a_complete, category: 'correct', autoplay: !muted });
      }
    };

    const rollRandom = () => {
      const val = Math.floor(Math.random() * 10) + 1;
      setBoxValue(val);
      const nextRandom = true;
      setDidRandom(nextRandom);
      playChime('step');
      if (didFixed7 && nextRandom) {
        onCompleteActivity('3A');
        narrateFeedback({ feedbackText: SIM_FEEDBACK_MESSAGES.sim3a_complete, category: 'correct', autoplay: !muted });
      }
    };

    const complete3A = didFixed7 && didRandom;

    return (
      <div className="flex flex-col items-center gap-4 bg-[#23164e]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full items-stretch">
          {/* Variable Memory Box */}
          <div className="bg-[#1a0a39] border-2 border-amber-400/50 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 text-center">
            <span className="text-xs font-black uppercase tracking-wider text-amber-300">
              📦 Variable Box
            </span>
            <div className="w-28 h-24 rounded-2xl bg-[#11072d] border-2 border-dashed border-amber-300 flex flex-col items-center justify-center shadow-inner">
              <span className="font-display text-3xl text-amber-300">
                {boxValue ?? '?'}
              </span>
            </div>
            <code className="text-sm font-mono text-cyan-200">
              secret_number = {boxValue ?? '?'}
            </code>
          </div>

          {/* Code & Explanation */}
          <div className="bg-[#0e0626] border border-cyan-400/35 rounded-2xl p-4 text-left flex flex-col justify-center gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-slate-200">
                1️⃣ A <span className="text-amber-300">variable</span> is like a small box that stores information:
              </p>
              <QuestionReplayButton
                muted={muted}
                label=""
                onReplay={() => narratePythonConcept('python_variable', null, true)}
              />
            </div>
            <code className="block bg-black/40 px-3 py-1.5 rounded-lg text-emerald-300 font-mono text-sm">
              secret_number = 7
            </code>
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-extrabold text-slate-200">
                2️⃣ <span className="text-cyan-300">random.randint(1, 10)</span> lets the computer pick a surprise number!
              </p>
              <QuestionReplayButton
                muted={muted}
                label=""
                onReplay={() => narratePythonConcept('python_random', null, true)}
              />
            </div>
            <code className="block bg-black/40 px-3 py-1.5 rounded-lg text-cyan-300 font-mono text-xs sm:text-sm">
              import random
              <br />
              secret_number = random.randint(1, 10)
            </code>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button onClick={storeSeven} className="btn-secondary px-5 py-2 text-sm sm:text-base">
            {didFixed7 ? '✅ ' : '📦 '}Put 7 in Box
          </button>
          <button onClick={rollRandom} className="btn-gold px-6 py-2 text-sm sm:text-base">
            🎲 Roll Surprise Number
          </button>
          <button
            onClick={() => {
              const next = !showHint3A;
              setShowHint3A(next);
              if (next && !muted) narrateHint('hint_sim_3a', cfg.hint, true);
            }}
            className="min-h-[38px] bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-100 font-display text-sm px-4 py-1.5 rounded-full cursor-pointer"
          >
            💡 Clue
          </button>
        </div>

        {showHint3A && (
          <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-[14.5px] font-bold w-full text-left">
            💡 {cfg.hint}
          </div>
        )}

        {complete3A && (
          <div className="p-3.5 rounded-xl text-[14.5px] sm:text-[15.5px] font-900 w-full text-left border bg-emerald-950/90 text-emerald-300 border-emerald-400/60 fade-in-up">
            {SIM_FEEDBACK_MESSAGES.sim3a_complete}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // ACTIVITY 3B: CHECK THE GUESS (INPUT + IF/ELIF/ELSE)
  // =========================================================================
  if (actIdx === 1) {
    const cfg = STATION_3_ACTIVITIES.act3B;

    const testNumber = (num) => {
      setGuess3B(num);
      if (num === secret3B) {
        setStatus3B('win');
        onCompleteActivity('3B');
        playChime('correct');
        narrateFeedback({ feedbackText: SIM_FEEDBACK_MESSAGES.sim3b_complete, category: 'correct', autoplay: !muted });
      } else if (num > secret3B) {
        setStatus3B('high');
        playChime('wrong');
      } else {
        setStatus3B('low');
        playChime('wrong');
      }
    };

    const newSecret = () => {
      setSecret3B(Math.floor(Math.random() * 10) + 1);
      setGuess3B(null);
      setStatus3B('waiting');
    };

    return (
      <div className="flex flex-col items-center gap-4 bg-[#23164e]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl">
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-extrabold text-amber-300">
            🔒 Secret Box: {status3B === 'win' ? `secret_number = ${secret3B}` : 'secret_number = ?'}
          </span>
          <button onClick={newSecret} className="btn-secondary min-h-[34px] px-3.5 py-1 text-xs">
            🎲 New Secret
          </button>
        </div>

        {/* 1..10 Input Buttons */}
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 w-full max-w-xl">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
            <button
              key={num}
              onClick={() => testNumber(num)}
              className={`min-h-[44px] rounded-xl font-display text-lg border-2 cursor-pointer transition ${
                guess3B === num
                  ? status3B === 'win'
                    ? 'bg-emerald-500 text-slate-950 border-white scale-105'
                    : 'bg-amber-400 text-slate-950 border-white scale-105'
                  : 'bg-[#1a0a39] text-white border-purple-400/40 hover:border-cyan-400'
              }`}
            >
              {num}
            </button>
          ))}
        </div>

        {/* Live Python Tracer */}
        <div className="w-full bg-[#0e0626] border border-cyan-400/40 rounded-2xl p-4 text-left font-mono text-xs sm:text-sm leading-relaxed">
          <div className="flex flex-wrap items-center justify-between gap-2 text-amber-300 mb-1">
            <span>
              guess = int(input(&quot;Guess a number: &quot;)) <span className="text-slate-400"># You picked {guess3B ?? '?'}</span>
            </span>
            <QuestionReplayButton
              muted={muted}
              label="Input"
              onReplay={() => narratePythonConcept('python_input', null, true)}
            />
          </div>
          <div className={`px-2 py-0.5 rounded ${status3B === 'win' ? 'bg-emerald-500/30 text-emerald-200 font-bold' : 'text-slate-300'}`}>
            if guess == secret_number: print(&quot;Amazing! You found it!&quot;)
          </div>
          <div className={`px-2 py-0.5 rounded ${status3B === 'high' ? 'bg-rose-500/30 text-rose-200 font-bold' : 'text-slate-300'}`}>
            elif guess &gt; secret_number: print(&quot;Too high! Try smaller.&quot;)
          </div>
          <div className={`px-2 py-0.5 rounded ${status3B === 'low' ? 'bg-sky-500/30 text-sky-200 font-bold' : 'text-slate-300'}`}>
            else: print(&quot;Too low! Try bigger.&quot;)
          </div>
        </div>

        <button
          onClick={() => {
            const next = !showHint3B;
            setShowHint3B(next);
            if (next && !muted) narrateHint('hint_sim_3b', cfg.hint, true);
          }}
          className="min-h-[38px] bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-100 font-display text-sm px-4 py-1.5 rounded-full cursor-pointer"
        >
          💡 Clue
        </button>

        {showHint3B && (
          <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-[14.5px] font-bold w-full text-left">
            💡 {cfg.hint}
          </div>
        )}

        {status3B === 'win' && (
          <div className="p-3.5 rounded-xl text-[14.5px] sm:text-[15.5px] font-900 w-full text-left border bg-emerald-950/90 text-emerald-300 border-emerald-400/60 fade-in-up">
            {SIM_FEEDBACK_MESSAGES.sim3b_complete}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // ACTIVITY 3C: BUILD THE GAME LOGIC (ASSEMBLE PYTHON CODE)
  // =========================================================================
  const cfg = STATION_3_ACTIVITIES.act3C;

  const addBlock = (blk) => {
    if (assembled3C.some((b) => b.id === blk.id)) return;
    setAssembled3C((prev) => [...prev, blk]);
    setFeedback3C(null);
    playChime('step');
  };

  const verifyGameCode = () => {
    if (assembled3C.length < 4) {
      setFeedback3C({ ok: false, msg: 'Add all 4 Python blocks in order first!' });
      return;
    }
    const valid = assembled3C.every((b, idx) => b.order === idx + 1);
    if (valid) {
      onCompleteActivity('3C');
      const msg = SIM_FEEDBACK_MESSAGES.sim3c_complete;
      setFeedback3C({ ok: true, msg });
      narrateFeedback({ feedbackText: msg, category: 'correct', autoplay: !muted });
    } else {
      playChime('wrong');
      setFeedback3C({
        ok: false,
        msg: 'Good try! Remember: first pick the secret number, then ask for a guess, then loop while wrong, then celebrate!',
      });
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 bg-[#23164e]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        {/* Code Blocks Bank */}
        <div className="bg-[#1a0a39] border border-purple-400/35 rounded-2xl p-3.5 flex flex-col gap-2">
          <span className="text-label text-cyan-300 text-left">Tap Python blocks in order:</span>
          {cfg.blocks.map((blk) => {
            const used = assembled3C.some((b) => b.id === blk.id);
            return (
              <button
                key={blk.id}
                disabled={used}
                onClick={() => addBlock(blk)}
                className={`w-full p-2.5 rounded-xl border-2 text-left transition ${
                  used
                    ? 'bg-white/5 border-white/10 opacity-40 cursor-not-allowed'
                    : 'bg-[#23164e] border-purple-400/45 hover:border-amber-300 cursor-pointer'
                }`}
              >
                <div className="font-display text-sm text-amber-300">{blk.label}</div>
                <div className="text-xs font-extrabold text-slate-300">{blk.explain}</div>
              </button>
            );
          })}
        </div>

        {/* Assembled Python Script */}
        <div className="bg-[#0e0626] border border-cyan-400/40 rounded-2xl p-3.5 flex flex-col gap-2 text-left">
          <span className="text-label text-emerald-300">🐍 Your Python Game Script:</span>
          {assembled3C.length === 0 ? (
            <p className="text-xs sm:text-sm text-slate-400 italic py-6 text-center">
              Tap the 4 blocks on the left to build your Number Guessing Game!
            </p>
          ) : (
            <pre className="font-mono text-xs text-cyan-200 whitespace-pre-wrap leading-relaxed bg-black/35 p-3 rounded-xl border border-white/10">
              {assembled3C.map((b) => b.code).join('\n\n')}
            </pre>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button onClick={verifyGameCode} className="btn-gold px-7 py-2 text-sm sm:text-base">
          Check Game Logic ✨
        </button>
        <button
          onClick={() => {
            setAssembled3C([]);
            setFeedback3C(null);
          }}
          className="btn-secondary px-4 py-2 text-sm"
        >
          🔄 Clear
        </button>
        <button
          onClick={() => {
            const next = !showHint3C;
            setShowHint3C(next);
            if (next && !muted) narrateHint('hint_sim_3c', cfg.hint, true);
          }}
          className="min-h-[38px] bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-100 font-display text-sm px-4 py-1.5 rounded-full cursor-pointer"
        >
          💡 Clue
        </button>
      </div>

      {showHint3C && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-[14.5px] font-bold w-full text-left">
          💡 {cfg.hint}
        </div>
      )}

      {feedback3C && (
        <div
          className={`p-3.5 rounded-xl text-[14.5px] sm:text-[15.5px] font-900 w-full text-left border fade-in-up ${
            feedback3C.ok
              ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/60'
              : 'bg-amber-950/90 text-amber-200 border-amber-400/60'
          }`}
        >
          {feedback3C.msg}
        </div>
      )}
    </div>
  );
}
