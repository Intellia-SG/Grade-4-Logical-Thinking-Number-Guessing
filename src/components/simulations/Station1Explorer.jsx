import React, { useState } from 'react';
import { SIM_FEEDBACK_MESSAGES } from '../../data/feedbackData.js';
import { STATION_1_ACTIVITIES } from '../../data/simulationData.js';
import { QuestionReplayButton } from '../shared/QuestionReplayButton.jsx';
import { narrateFeedback, narrateHint, playChime } from '../../audio.js';

export function Station1Explorer({ actIdx, muted, onCompleteActivity }) {
  // 1A: Complete the Pattern (3 rounds)
  const [round1A, setRound1A] = useState(0);
  const [solved1A, setSolved1A] = useState({});
  const [feedback1A, setFeedback1A] = useState(null);
  const [showHint1A, setShowHint1A] = useState(false);

  // 1B: Follow the Clues (2 rounds on 1..10 board)
  const [round1B, setRound1B] = useState(0);
  const [crossedOut, setCrossedOut] = useState({});
  const [solved1B, setSolved1B] = useState({});
  const [feedback1B, setFeedback1B] = useState(null);
  const [showHint1B, setShowHint1B] = useState(false);

  // 1C: Put It in Order (2 rounds)
  const [round1C, setRound1C] = useState(0);
  const [pickedOrder, setPickedOrder] = useState([]);
  const [solved1C, setSolved1C] = useState({});
  const [feedback1C, setFeedback1C] = useState(null);
  const [showHint1C, setShowHint1C] = useState(false);

  // =========================================================================
  // ACTIVITY 1A: COMPLETE THE PATTERN
  // =========================================================================
  if (actIdx === 0) {
    const cfg = STATION_1_ACTIVITIES.act1A;
    const round = cfg.rounds[round1A];
    const isRoundSolved = Boolean(solved1A[round.id]);

    const handleChoice = (num) => {
      if (isRoundSolved) return;
      if (num === round.missing) {
        const nextSolved = { ...solved1A, [round.id]: true };
        setSolved1A(nextSolved);
        playChime('correct');
        const allDone = cfg.rounds.every((r) => nextSolved[r.id]);
        if (allDone) {
          onCompleteActivity('1A');
          const msg = SIM_FEEDBACK_MESSAGES.sim1a_complete;
          setFeedback1A({ ok: true, msg });
          narrateFeedback({ feedbackText: msg, category: 'correct', autoplay: !muted });
        } else {
          setFeedback1A({
            ok: true,
            msg: `Nice! ${round.ruleText} Try the next pattern round!`,
          });
        }
      } else {
        playChime('wrong');
        setFeedback1A({
          ok: false,
          msg: `Good try! ${num} does not fit the jump rule. Check the numbers next to the "?" box!`,
        });
      }
    };

    return (
      <div className="flex flex-col items-center gap-4 bg-[#23164e]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl">
        {/* Round Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {cfg.rounds.map((r, i) => (
            <button
              key={r.id}
              onClick={() => {
                setRound1A(i);
                setFeedback1A(null);
              }}
              className={`min-h-[36px] px-3.5 py-1 rounded-full font-display text-sm border transition cursor-pointer ${
                round1A === i
                  ? 'bg-cyan-400 text-slate-950 border-white'
                  : solved1A[r.id]
                    ? 'bg-emerald-800/75 text-emerald-200 border-emerald-400/50'
                    : 'bg-[#1a0a39] text-slate-200 border-purple-400/40'
              }`}
            >
              {solved1A[r.id] ? '✓ ' : ''}
              {r.label}
            </button>
          ))}
        </div>

        {/* Pattern Train Visual */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-2">
          {round.sequence.map((val, idx) => {
            const isMissing = val === null;
            const shown = isMissing && isRoundSolved ? round.missing : val;
            return (
              <div key={idx} className="flex items-center gap-1.5 sm:gap-2">
                <div
                  className={`min-w-[54px] sm:min-w-[64px] h-[54px] sm:h-[64px] rounded-2xl border-2 flex items-center justify-center font-display text-2xl shadow-lg ${
                    isMissing
                      ? isRoundSolved
                        ? 'bg-emerald-500 text-slate-950 border-white animate-pop-in'
                        : 'bg-amber-400/20 text-amber-300 border-amber-400 border-dashed animate-pulse'
                      : 'bg-[#1a0a39] text-white border-purple-400/45'
                  }`}
                >
                  {shown ?? '?'}
                </div>
                {idx < round.sequence.length - 1 && (
                  <span className="text-cyan-300 font-display text-base">→</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Choice Tiles */}
        <div className="flex flex-col items-center gap-2 w-full">
          <span className="text-label text-cyan-300">Tap the missing number:</span>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {round.choices.map((c) => (
              <button
                key={c}
                disabled={isRoundSolved}
                onClick={() => handleChoice(c)}
                className={`min-w-[64px] min-h-[54px] px-5 py-2 rounded-2xl font-display text-2xl border-2 transition cursor-pointer ${
                  isRoundSolved && c === round.missing
                    ? 'bg-emerald-600 border-emerald-300 text-white'
                    : 'bg-[#1a0a39] border-purple-400/45 text-white hover:border-amber-300 hover:scale-105'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {!isRoundSolved && (
            <button
              onClick={() => {
                const next = !showHint1A;
                setShowHint1A(next);
                if (next && !muted) narrateHint('hint_sim_1a', cfg.hint, true);
              }}
              className="min-h-[38px] bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-100 font-display text-sm px-4 py-1.5 rounded-full cursor-pointer"
            >
              💡 Clue
            </button>
          )}
          {isRoundSolved && round1A < cfg.rounds.length - 1 && (
            <button
              onClick={() => {
                setRound1A((r) => r + 1);
                setFeedback1A(null);
              }}
              className="btn-gold text-sm px-6 py-2"
            >
              Next Pattern →
            </button>
          )}
        </div>

        {showHint1A && (
          <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-[14.5px] font-bold w-full text-left flex items-center justify-between gap-2">
            <span>💡 {cfg.hint}</span>
            <QuestionReplayButton muted={muted} label="" onReplay={() => narrateHint('hint_sim_1a', cfg.hint, true)} />
          </div>
        )}

        {feedback1A && (
          <div
            className={`p-3.5 rounded-xl text-[14.5px] sm:text-[15.5px] font-900 w-full text-left border fade-in-up ${
              feedback1A.ok
                ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/60'
                : 'bg-amber-950/90 text-amber-200 border-amber-400/60'
            }`}
          >
            {feedback1A.msg}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // ACTIVITY 1B: FOLLOW THE CLUES (INTERACTIVE 1-10 MYSTERY BOARD)
  // =========================================================================
  if (actIdx === 1) {
    const cfg = STATION_1_ACTIVITIES.act1B;
    const round = cfg.rounds[round1B];
    const isRoundSolved = Boolean(solved1B[round.id]);
    const roundCrossed = crossedOut[round.id] || [];

    const toggleCross = (num) => {
      if (isRoundSolved) return;
      setCrossedOut((prev) => {
        const list = prev[round.id] || [];
        return {
          ...prev,
          [round.id]: list.includes(num) ? list.filter((n) => n !== num) : [...list, num],
        };
      });
    };

    const guessSuspect = (num) => {
      if (isRoundSolved) return;
      if (num === round.answer) {
        const nextSolved = { ...solved1B, [round.id]: true };
        setSolved1B(nextSolved);
        playChime('correct');
        const allDone = cfg.rounds.every((r) => nextSolved[r.id]);
        if (allDone) {
          onCompleteActivity('1B');
          const msg = SIM_FEEDBACK_MESSAGES.sim1b_complete;
          setFeedback1B({ ok: true, msg });
          narrateFeedback({ feedbackText: msg, category: 'correct', autoplay: !muted });
        } else {
          setFeedback1B({
            ok: true,
            msg: `You found ${round.answer}! ${round.explain} Try Mystery 2!`,
          });
        }
      } else {
        playChime('wrong');
        setFeedback1B({
          ok: false,
          msg: `Good try! ${num} breaks one of the 3 clues. Cross out ${num} and check the clues again!`,
        });
      }
    };

    return (
      <div className="flex flex-col items-center gap-4 bg-[#23164e]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl">
        <div className="flex items-center justify-center gap-2">
          {cfg.rounds.map((r, i) => (
            <button
              key={r.id}
              onClick={() => {
                setRound1B(i);
                setFeedback1B(null);
              }}
              className={`min-h-[36px] px-4 py-1 rounded-full font-display text-sm border cursor-pointer transition ${
                round1B === i
                  ? 'bg-cyan-400 text-slate-950 border-white'
                  : solved1B[r.id]
                    ? 'bg-emerald-800/75 text-emerald-200 border-emerald-400/50'
                    : 'bg-[#1a0a39] text-slate-200 border-purple-400/40'
              }`}
            >
              {solved1B[r.id] ? '✓ ' : ''}
              {r.label}
            </button>
          ))}
        </div>

        {/* Clues List */}
        <div className="w-full bg-[#1a0a39] border border-purple-400/40 rounded-2xl p-3.5 text-left flex flex-col gap-1.5">
          <span className="text-xs font-display text-amber-300 tracking-wide">DETECTIVE CLUES:</span>
          {round.clues.map((c, idx) => (
            <p key={idx} className="text-[14.5px] sm:text-base font-extrabold text-slate-100">
              🔍 {c}
            </p>
          ))}
        </div>

        {/* 1-10 Suspect Cards */}
        <div className="w-full flex flex-col items-center gap-2">
          <span className="text-xs sm:text-sm font-extrabold text-cyan-200">
            Tap ❌ to cross out wrong numbers, or tap a number to pick your answer:
          </span>
          <div className="grid grid-cols-5 gap-2 w-full max-w-lg">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
              const isCrossed = roundCrossed.includes(num);
              const isWinner = isRoundSolved && num === round.answer;
              return (
                <div key={num} className="flex flex-col items-center gap-1">
                  <button
                    disabled={isRoundSolved}
                    onClick={() => guessSuspect(num)}
                    className={`w-full min-h-[48px] rounded-xl font-display text-xl border-2 transition cursor-pointer ${
                      isWinner
                        ? 'bg-emerald-500 text-slate-950 border-white scale-105 shadow-lg'
                        : isCrossed
                          ? 'bg-[#11072d]/50 text-slate-500 border-white/10 line-through opacity-55'
                          : 'bg-[#1a0a39] text-white border-purple-400/45 hover:border-amber-300'
                    }`}
                  >
                    {num}
                  </button>
                  {!isRoundSolved && (
                    <button
                      type="button"
                      onClick={() => toggleCross(num)}
                      className="text-[11px] font-black px-2 py-0.5 rounded-full bg-white/10 hover:bg-rose-500/30 text-slate-300 cursor-pointer"
                    >
                      {isCrossed ? 'Undo' : '❌'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            onClick={() => {
              const next = !showHint1B;
              setShowHint1B(next);
              if (next && !muted) narrateHint('hint_sim_1b', cfg.hint, true);
            }}
            className="min-h-[38px] bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-100 font-display text-sm px-4 py-1.5 rounded-full cursor-pointer"
          >
            💡 Clue
          </button>
          {isRoundSolved && round1B < cfg.rounds.length - 1 && (
            <button
              onClick={() => {
                setRound1B((r) => r + 1);
                setFeedback1B(null);
              }}
              className="btn-gold text-sm px-6 py-2"
            >
              Next Mystery →
            </button>
          )}
        </div>

        {showHint1B && (
          <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-[14.5px] font-bold w-full text-left">
            💡 {cfg.hint}
          </div>
        )}

        {feedback1B && (
          <div
            className={`p-3.5 rounded-xl text-[14.5px] sm:text-[15.5px] font-900 w-full text-left border fade-in-up ${
              feedback1B.ok
                ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/60'
                : 'bg-amber-950/90 text-amber-200 border-amber-400/60'
            }`}
          >
            {feedback1B.msg}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // ACTIVITY 1C: PUT IT IN ORDER (SMALLEST TO LARGEST)
  // =========================================================================
  const cfg = STATION_1_ACTIVITIES.act1C;
  const round = cfg.rounds[round1C];
  const isRoundSolved = Boolean(solved1C[round.id]);

  const handlePickNum = (num) => {
    if (isRoundSolved || pickedOrder.includes(num)) return;
    const next = [...pickedOrder, num];
    setPickedOrder(next);
    setFeedback1C(null);
    playChime('step');
  };

  const handleCheckOrder = () => {
    if (pickedOrder.length < round.numbers.length) {
      setFeedback1C({ ok: false, msg: 'Tap all 5 numbers to put them in order first!' });
      return;
    }
    const isCorrect = pickedOrder.every((val, idx) => val === round.sorted[idx]);
    if (isCorrect) {
      const nextSolved = { ...solved1C, [round.id]: true };
      setSolved1C(nextSolved);
      playChime('correct');
      const allDone = cfg.rounds.every((r) => nextSolved[r.id]);
      if (allDone) {
        onCompleteActivity('1C');
        const msg = SIM_FEEDBACK_MESSAGES.sim1c_complete;
        setFeedback1C({ ok: true, msg });
        narrateFeedback({ feedbackText: msg, category: 'correct', autoplay: !muted });
      } else {
        setFeedback1C({
          ok: true,
          msg: 'Awesome! They are lined up from smallest to largest! Try Round 2!',
        });
      }
    } else {
      playChime('wrong');
      setFeedback1C({
        ok: false,
        msg: 'Good try! One number is out of order. Click Clear and start with the smallest number!',
      });
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 bg-[#23164e]/95 border-2 border-cyan-400/40 rounded-2xl p-4 sm:p-5 shadow-xl">
      <div className="flex items-center justify-center gap-2">
        {cfg.rounds.map((r, i) => (
          <button
            key={r.id}
            onClick={() => {
              setRound1C(i);
              setPickedOrder([]);
              setFeedback1C(null);
            }}
            className={`min-h-[36px] px-4 py-1 rounded-full font-display text-sm border cursor-pointer transition ${
              round1C === i
                ? 'bg-cyan-400 text-slate-950 border-white'
                : solved1C[r.id]
                  ? 'bg-emerald-800/75 text-emerald-200 border-emerald-400/50'
                  : 'bg-[#1a0a39] text-slate-200 border-purple-400/40'
            }`}
          >
            {solved1C[r.id] ? '✓ ' : ''}
            {r.label}
          </button>
        ))}
      </div>

      {/* Scrambled Pile */}
      <div className="flex flex-col items-center gap-2 w-full">
        <span className="text-label text-cyan-300">Tap numbers from SMALLEST to LARGEST:</span>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {round.numbers.map((num) => {
            const used = pickedOrder.includes(num);
            return (
              <button
                key={num}
                disabled={used || isRoundSolved}
                onClick={() => handlePickNum(num)}
                className={`min-w-[58px] min-h-[52px] px-4 py-2 rounded-2xl font-display text-xl border-2 transition ${
                  used
                    ? 'bg-white/5 border-white/10 text-slate-500 opacity-40 cursor-not-allowed'
                    : 'bg-[#1a0a39] border-purple-400/45 text-white hover:border-amber-300 hover:scale-105 cursor-pointer'
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pedestals */}
      <div className="w-full grid grid-cols-5 gap-2 max-w-lg">
        {[0, 1, 2, 3, 4].map((slot) => {
          const val = isRoundSolved ? round.sorted[slot] : pickedOrder[slot];
          return (
            <div
              key={slot}
              className={`min-h-[64px] rounded-2xl border-2 flex flex-col items-center justify-center p-2 transition ${
                isRoundSolved
                  ? 'bg-emerald-700/60 border-emerald-300 text-white'
                  : val != null
                    ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                    : 'bg-[#11072d] border-white/15 border-dashed text-slate-400'
              }`}
            >
              <span className="text-[11px] font-black uppercase">
                {slot === 0 ? 'Smallest' : slot === 4 ? 'Largest' : `#${slot + 1}`}
              </span>
              <span className="font-display text-xl">{val ?? '—'}</span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {!isRoundSolved && (
          <>
            <button onClick={handleCheckOrder} className="btn-gold px-6 py-2 text-sm">
              Check Order ✨
            </button>
            <button
              onClick={() => {
                setPickedOrder([]);
                setFeedback1C(null);
              }}
              className="btn-secondary px-4 py-2 text-sm"
            >
              🔄 Clear
            </button>
          </>
        )}
        <button
          onClick={() => {
            const next = !showHint1C;
            setShowHint1C(next);
            if (next && !muted) narrateHint('hint_sim_1c', cfg.hint, true);
          }}
          className="min-h-[38px] bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-100 font-display text-sm px-4 py-1.5 rounded-full cursor-pointer"
        >
          💡 Clue
        </button>
        {isRoundSolved && round1C < cfg.rounds.length - 1 && (
          <button
            onClick={() => {
              setRound1C((r) => r + 1);
              setPickedOrder([]);
              setFeedback1C(null);
            }}
            className="btn-gold text-sm px-6 py-2"
          >
            Next Round →
          </button>
        )}
      </div>

      {showHint1C && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-[14.5px] font-bold w-full text-left">
          💡 {cfg.hint}
        </div>
      )}

      {feedback1C && (
        <div
          className={`p-3.5 rounded-xl text-[14.5px] sm:text-[15.5px] font-900 w-full text-left border fade-in-up ${
            feedback1C.ok
              ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/60'
              : 'bg-amber-950/90 text-amber-200 border-amber-400/60'
          }`}
        >
          {feedback1C.msg}
        </div>
      )}
    </div>
  );
}
