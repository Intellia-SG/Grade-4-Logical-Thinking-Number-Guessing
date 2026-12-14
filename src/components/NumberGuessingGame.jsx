import React, { useEffect, useState } from 'react';
import { narrateGameEvent, narratePythonConcept, playChime, stopNarration } from '../audio.js';
import { QuestionReplayButton } from './shared/QuestionReplayButton.jsx';

/**
 * Fully interactive Grade 4 Number Guessing Game (1 to 10).
 * Plays ElevenLabs/audio cues for intro, too high, too low, correct guess, and play again.
 */
export function NumberGuessingGame({
  title = "Byte's Number Guessing Game",
  compact = false,
  muted = false,
  autoNarrateIntro = false,
  onWin,
}) {
  const [secret, setSecret] = useState(() => Math.floor(Math.random() * 10) + 1);
  const [attempts, setAttempts] = useState(0);
  const [triedNumbers, setTriedNumbers] = useState({});
  const [lastGuess, setLastGuess] = useState(null);
  const [status, setStatus] = useState('playing'); // 'playing' | 'won'
  const [message, setMessage] = useState(
    'I picked a secret number from 1 to 10! Tap a number button to guess!'
  );
  const [inputVal, setInputVal] = useState('');

  useEffect(() => {
    if (!autoNarrateIntro || muted) return;
    narrateGameEvent(
      'game_intro',
      'I picked a secret number from 1 to 10! Tap a number button to guess!',
      true
    );
    return () => stopNarration();
  }, [autoNarrateIntro, muted]);

  const handleGuess = (num) => {
    if (status === 'won') return;
    if (triedNumbers[num]) return;

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setLastGuess(num);

    if (num === secret) {
      setTriedNumbers((prev) => ({ ...prev, [num]: 'match' }));
      setStatus('won');
      setMessage(`Amazing! You found the number ${secret} in ${nextAttempts} ${nextAttempts === 1 ? 'try' : 'tries'}!`);
      playChime('win');
      if (!muted) narrateGameEvent('game_correct', 'Amazing! You found the number!', true);
      if (onWin) onWin(nextAttempts);
    } else if (num > secret) {
      setTriedNumbers((prev) => ({ ...prev, [num]: 'high' }));
      setMessage('Too high! Try a smaller number.');
      playChime('wrong');
      if (!muted) narrateGameEvent('game_too_high', 'Too high! Try a smaller number.', true);
    } else {
      setTriedNumbers((prev) => ({ ...prev, [num]: 'low' }));
      setMessage('Too low! Try a bigger number.');
      playChime('wrong');
      if (!muted) narrateGameEvent('game_too_low', 'Too low! Try a bigger number.', true);
    }
  };

  const handleInputSubmit = (e) => {
    e.preventDefault();
    const parsed = parseInt(inputVal, 10);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 10) {
      setMessage('Good try! Pick a number from 1 to 10.');
      if (!muted) narrateGameEvent('game_enter_guess', 'Good try! Pick a number from 1 to 10.', true);
      return;
    }
    setInputVal('');
    handleGuess(parsed);
  };

  const playAgain = () => {
    setSecret(Math.floor(Math.random() * 10) + 1);
    setAttempts(0);
    setTriedNumbers({});
    setLastGuess(null);
    setStatus('playing');
    setInputVal('');
    setMessage('New secret number picked! Tap a number from 1 to 10!');
    if (!muted) narrateGameEvent('game_new_round', 'New secret number picked! Tap a number from 1 to 10!', true);
  };

  const activeLine =
    status === 'won'
      ? 'win'
      : lastGuess == null
        ? 'input'
        : lastGuess > secret
          ? 'high'
          : 'low';

  return (
    <div className="w-full bg-[#180c3b]/95 border-2 border-cyan-400/45 rounded-3xl p-4 sm:p-5 flex flex-col gap-4 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 text-left">
          <span className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center text-2xl shadow-[0_0_16px_rgba(250,204,21,0.55)] shrink-0">
            🤖
          </span>
          <div>
            <h3 className="font-display text-lg sm:text-xl text-cyan-200 leading-tight">
              {title}
            </h3>
            <p className="text-xs sm:text-sm font-extrabold text-slate-300">
              Secret box:{' '}
              <span className="text-amber-300">
                {status === 'won' ? `secret_number = ${secret}` : 'secret_number = ?'}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <QuestionReplayButton
            muted={muted}
            label="Rules"
            onReplay={() =>
              narrateGameEvent(
                'game_intro',
                'I picked a secret number from 1 to 10! Tap a number button to guess!',
                true
              )
            }
          />
          <span className="bg-[#11072d] border border-purple-400/40 rounded-full px-3.5 py-1 text-sm font-display text-amber-300">
            🎯 Tries: {attempts}
          </span>
          <button
            type="button"
            onClick={playAgain}
            className="btn-secondary min-h-[38px] px-4 py-1 text-sm"
          >
            🔄 Play Again
          </button>
        </div>
      </div>

      {/* Robot Feedback Banner */}
      <div
        className={`w-full rounded-2xl px-4 py-3 border-2 text-left flex items-center gap-3 transition-all ${
          status === 'won'
            ? 'bg-emerald-950/90 border-emerald-400 text-emerald-100 animate-pop-in'
            : lastGuess != null
              ? 'bg-amber-950/75 border-amber-400/60 text-amber-100'
              : 'bg-[#23164e] border-purple-400/40 text-slate-100'
        }`}
      >
        <span className="text-2xl shrink-0">
          {status === 'won' ? '🎉' : lastGuess == null ? '💡' : lastGuess > secret ? '⬇️' : '⬆️'}
        </span>
        <span className="font-display text-base sm:text-lg leading-snug flex-1">{message}</span>
      </div>

      {/* Large Interactive Number Buttons 1..10 */}
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 w-full">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
          const state = triedNumbers[num];
          let cls =
            'bg-[#23164e] border-2 border-purple-400/45 text-white hover:border-amber-300 hover:scale-105 cursor-pointer';
          if (state === 'match') {
            cls =
              'bg-emerald-500 border-2 border-white text-slate-950 shadow-[0_0_20px_rgba(52,211,153,0.8)] scale-105 cursor-default';
          } else if (state === 'high') {
            cls =
              'bg-rose-950/70 border-2 border-rose-400/50 text-rose-200 opacity-65 cursor-not-allowed';
          } else if (state === 'low') {
            cls =
              'bg-sky-950/70 border-2 border-sky-400/50 text-sky-200 opacity-65 cursor-not-allowed';
          } else if (status === 'won') {
            cls = 'bg-[#1a0a39]/50 border border-white/10 text-slate-500 cursor-default';
          }

          return (
            <button
              key={num}
              type="button"
              disabled={Boolean(state) || status === 'won'}
              onClick={() => handleGuess(num)}
              aria-label={`Guess number ${num}`}
              className={`min-h-[52px] rounded-2xl font-display text-xl sm:text-2xl transition flex flex-col items-center justify-center ${cls}`}
            >
              <span>{num}</span>
              {state === 'high' && <span className="text-[10px] font-body font-900">HIGH</span>}
              {state === 'low' && <span className="text-[10px] font-body font-900">LOW</span>}
              {state === 'match' && <span className="text-[10px] font-body font-900">WIN!</span>}
            </button>
          );
        })}
      </div>

      {/* Optional Number Input + Live Python Check */}
      {!compact && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
          <form
            onSubmit={handleInputSubmit}
            className="bg-[#11072d] border border-purple-400/35 rounded-2xl p-3.5 flex flex-wrap items-center justify-center gap-2.5"
          >
            <label htmlFor="guess-num-input" className="text-sm font-extrabold text-slate-200">
              Or type a number (1–10):
            </label>
            <input
              id="guess-num-input"
              type="number"
              min="1"
              max="10"
              disabled={status === 'won'}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="1-10"
              className="w-20 min-h-[42px] rounded-xl bg-[#23164e] border-2 border-cyan-400/60 text-white font-display text-lg text-center outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              disabled={status === 'won' || !inputVal}
              className="btn-gold min-h-[42px] px-5 py-1.5 text-sm disabled:opacity-40"
            >
              Guess!
            </button>
          </form>

          <div className="bg-[#0e0626] border border-cyan-400/35 rounded-2xl p-3 text-left font-mono text-xs sm:text-[13px] leading-relaxed">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-cyan-300 font-bold">🐍 Live Python Check:</span>
              <QuestionReplayButton
                muted={muted}
                label="Explain"
                onReplay={() => narratePythonConcept('python_guessing_game', null, true)}
              />
            </div>
            <div className={`px-2 py-0.5 rounded ${activeLine === 'high' ? 'bg-rose-500/25 text-rose-200' : 'text-slate-300'}`}>
              if guess &gt; secret_number: print(&quot;Too high!&quot;)
            </div>
            <div className={`px-2 py-0.5 rounded ${activeLine === 'low' ? 'bg-sky-500/25 text-sky-200' : 'text-slate-300'}`}>
              elif guess &lt; secret_number: print(&quot;Too low!&quot;)
            </div>
            <div className={`px-2 py-0.5 rounded ${activeLine === 'win' ? 'bg-emerald-500/30 text-emerald-200 font-bold' : 'text-slate-300'}`}>
              else: print(&quot;Amazing! You found the number!&quot;)
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
