import React, { useEffect, useRef, useState } from 'react';
import { playWonderSfx } from '../../utils/wonderSoundManager.js';

/**
 * Typewriter text reveal with tap-to-complete support.
 */
export function TypewriterText({ text, speedMs = 20, className = '' }) {
  const [shownCount, setShownCount] = useState(0);

  useEffect(() => {
    setShownCount(0);
    if (!text) return undefined;
    const timer = setInterval(() => {
      setShownCount((c) => {
        if (c >= text.length) {
          clearInterval(timer);
          return c;
        }
        return c + 1;
      });
    }, speedMs);
    return () => clearInterval(timer);
  }, [text, speedMs]);

  const isDone = shownCount >= (text?.length || 0);

  return (
    <span
      onClick={() => setShownCount(text?.length || 0)}
      title={isDone ? undefined : 'Tap to reveal full text'}
      className={className}
    >
      {(text || '').slice(0, shownCount)}
      {!isDone && <span className="inline-block w-1.5 h-4 ml-0.5 bg-amber-300 animate-pulse align-middle" />}
    </span>
  );
}

/**
 * Subtle cosmic mist & floating stardust particles inside the Wonder stage.
 */
export function MysteryAtmosphere() {
  const motes = [
    { top: '10%', left: '12%', delay: '0s', size: '6px' },
    { top: '24%', left: '84%', delay: '1.4s', size: '5px' },
    { top: '68%', left: '16%', delay: '2.2s', size: '7px' },
    { top: '76%', left: '88%', delay: '0.8s', size: '5px' },
    { top: '42%', left: '92%', delay: '3.1s', size: '4px' },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl" aria-hidden="true">
      <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-purple-500/20 blur-3xl animate-drift-fog" />
      <div
        className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-amber-400/10 blur-3xl animate-drift-fog"
        style={{ animationDelay: '4s' }}
      />
      {motes.map((m, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-amber-300/60 animate-float-particle"
          style={{ top: m.top, left: m.left, width: m.size, height: m.size, animationDelay: m.delay }}
        />
      ))}
    </div>
  );
}

/* =========================================================================
   CHAPTER 1: THE UNKNOWN MESSAGE
   ========================================================================= */
export function Chapter1UnknownMessage({ muted, isDiscovered, onDiscover }) {
  const [scanPhase, setScanPhase] = useState(0);
  const [testedStep, setTestedStep] = useState(isDiscovered ? 2 : null);
  const [inspectedOrb, setInspectedOrb] = useState(null);

  useEffect(() => {
    playWonderSfx('computer_startup', 'startup', muted);
    const alertId = setTimeout(() => {
      playWonderSfx('message_notification', 'notify', muted);
    }, 350);
    const id = setInterval(() => {
      setScanPhase((p) => (p + 1) % 5);
    }, 1100);
    return () => {
      clearTimeout(alertId);
      clearInterval(id);
    };
  }, [muted]);

  const orbs =
    testedStep == null
      ? [2, 4, 6, '?', 10]
      : [0, 1, 2, 3, 4].map((i) => 2 + i * testedStep);

  const orbObservations = [
    'Orb 1 glows steadily at 2...',
    'Orb 2 jumped up to 4 (+2 from 2)!',
    'Orb 3 flickers in and out at 6 (+2 from 4)!',
    'Orb 4 is shrouded in purple mist... what number belongs here?',
    'Orb 5 shines at 10 — waiting for the secret energy beam!',
  ];

  const handleTestCrystal = (step) => {
    setTestedStep(step);
    if (step === 2) {
      playWonderSfx('suspense_reveal', 'reveal', muted);
      onDiscover();
    } else {
      playWonderSfx('digital_glitch', 'glitch', muted);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-3">
      {/* Mysterious Computer Terminal */}
      <div className="w-full bg-[#0d0524]/95 border border-purple-400/45 rounded-2xl p-3.5 sm:p-4 shadow-[0_0_24px_rgba(139,92,246,0.22)] flex flex-col items-center gap-3 relative overflow-hidden">
        <div className="w-full flex items-center justify-between text-[11px] sm:text-xs font-mono text-purple-300 border-b border-white/10 pb-1.5">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>UNKNOWN_SIGNAL // TERMINAL 01</span>
          </span>
          <span className="text-amber-300">{isDiscovered ? 'SIGNAL DECODED' : 'SIGNAL PULSING...'}</span>
        </div>

        <p className="font-mono text-xs sm:text-sm text-amber-300 tracking-wide text-center min-h-[20px]">
          <TypewriterText
            text="HELLO, DETECTIVES... CAN YOU SEE THE HIDDEN CODE?"
            speedMs={24}
          />
        </p>

        {/* Appearing / Disappearing / Transforming Orbs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {orbs.map((val, idx) => {
            const isActivePulse = scanPhase === idx && !isDiscovered;
            const isMysteryOrb = idx === 3 && testedStep == null;
            const decoded = testedStep === 2;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setInspectedOrb(idx);
                  playWonderSfx(idx === 3 ? 'digital_glitch' : 'mysterious_signal', 'signal', muted);
                }}
                className={`min-w-[48px] sm:min-w-[56px] h-[50px] sm:h-[56px] rounded-xl border-2 flex flex-col items-center justify-center font-display text-xl sm:text-2xl transition-all duration-500 cursor-pointer ${
                  decoded
                    ? 'bg-emerald-500/90 text-slate-950 border-white shadow-[0_0_22px_rgba(52,211,153,0.7)] scale-105'
                    : isMysteryOrb
                      ? 'bg-purple-900/60 text-amber-300 border-amber-400 border-dashed animate-mystery-flicker'
                      : isActivePulse
                        ? 'bg-[#2c1966] text-amber-200 border-amber-300 scale-110 opacity-45'
                        : 'bg-[#1a0a39] text-white border-purple-400/50 hover:border-amber-300'
                }`}
              >
                <span>{val}</span>
              </button>
            );
          })}
        </div>

        {inspectedOrb != null && !isDiscovered && (
          <p className="text-xs sm:text-sm font-extrabold text-cyan-200 fade-in-up">
            🕵️‍♀️ {orbObservations[inspectedOrb]}
          </p>
        )}

        {testedStep != null && testedStep !== 2 && (
          <p className="text-xs sm:text-sm font-extrabold text-amber-200 fade-in-up">
            {testedStep === 1
              ? '✨ The screen shimmers... +1 ends at 6, not 10! The code jumps bigger!'
              : '✨ Sparks fly! +3 jumps all the way to 14 — past 10!'}
          </p>
        )}
      </div>

      {/* Decoder Crystals */}
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-xs sm:text-sm font-extrabold text-purple-200">
          Tap an orb above to inspect it, then test a Decoder Crystal:
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[1, 2, 3].map((step) => {
            const active = testedStep === step;
            return (
              <button
                key={step}
                type="button"
                onClick={() => handleTestCrystal(step)}
                className={`min-h-[44px] px-4 py-1.5 rounded-2xl font-display text-sm sm:text-base border-2 transition cursor-pointer ${
                  active && step === 2
                    ? 'bg-emerald-500 text-slate-950 border-white shadow-[0_0_20px_rgba(52,211,153,0.75)]'
                    : active
                      ? 'bg-amber-500/25 text-amber-200 border-amber-400'
                      : 'bg-[#1a0a39] text-white border-purple-400/45 hover:border-amber-300 hover:scale-105'
                }`}
              >
                💎 Crystal +{step}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   CHAPTER 2: THE DOOR THAT KNOWS EVERYTHING
   ========================================================================= */
const RUNES = [
  { id: 'moon', symbol: '🌙', name: 'Moon' },
  { id: 'star', symbol: '⭐', name: 'Star' },
  { id: 'sun', symbol: '☀️', name: 'Sun' },
  { id: 'orb', symbol: '🔮', name: 'Orb' },
];
const SECRET_RUNE_ORDER = ['moon', 'star', 'sun'];

export function Chapter2AncientDoor({ muted, isDiscovered, onDiscover }) {
  const [litCount, setLitCount] = useState(isDiscovered ? 3 : 0);
  const [doorMsg, setDoorMsg] = useState(
    isDiscovered
      ? 'The golden portal stands open! You found the secret sequence!'
      : 'Touch the glowing symbols to see how the Ancient Door reacts...'
  );
  const [showCarving, setShowCarving] = useState(false);

  const handleTouchRune = (rune) => {
    if (isDiscovered) return;
    const expectedId = SECRET_RUNE_ORDER[litCount];
    if (rune.id === expectedId) {
      const next = litCount + 1;
      setLitCount(next);
      if (next === 3) {
        playWonderSfx('ancient_door_opening', 'door', muted);
        setTimeout(() => playWonderSfx('secret_chamber_reveal', 'reveal', muted), 450);
        setDoorMsg('✨ RRRUMBLE... The third seal shines! The Ancient Door swings open!');
        onDiscover();
      } else {
        playWonderSfx('crystal_resonance', 'crystal', muted);
        setDoorMsg(
          `✨ Seal ${next} of 3 glows bright gold with ${rune.symbol} ${rune.name}! Keep investigating!`
        );
      }
    } else {
      playWonderSfx('ancient_door_rumble', 'rumble', muted);
      setDoorMsg(
        `🌫️ Purple mist swirls around ${rune.symbol} ${rune.name}... The door expects a different symbol for Seal ${litCount + 1}.`
      );
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-3">
      {/* Ancient Door Frame */}
      <div
        className={`w-full max-w-md rounded-t-[64px] rounded-b-2xl border-2 px-4 py-3.5 flex flex-col items-center gap-2.5 transition-all duration-700 ${
          isDiscovered
            ? 'bg-gradient-to-b from-amber-500/25 via-purple-900/70 to-[#1a0a39] border-amber-300 shadow-[0_0_32px_rgba(250,204,21,0.4)]'
            : 'bg-gradient-to-b from-[#2a1760]/90 to-[#11072d] border-purple-400/45 shadow-xl'
        }`}
      >
        {/* 3 Seal Sockets */}
        <div className="flex items-center justify-center gap-3">
          {[0, 1, 2].map((slot) => {
            const lit = slot < litCount;
            const runeObj = RUNES.find((r) => r.id === SECRET_RUNE_ORDER[slot]);
            return (
              <div
                key={slot}
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg transition-all duration-300 ${
                  lit
                    ? 'bg-amber-400 text-slate-950 border-white shadow-[0_0_16px_rgba(250,204,21,0.85)] scale-110'
                    : 'bg-[#140834] text-slate-500 border-purple-400/35'
                }`}
              >
                {lit ? runeObj.symbol : '?'}
              </div>
            );
          })}
        </div>

        <div className="text-4xl transition-transform duration-500">
          {isDiscovered ? '✨🌀✨' : '🚪🔒'}
        </div>

        <p className="text-xs sm:text-sm font-extrabold text-amber-100 text-center leading-snug min-h-[32px]">
          {doorMsg}
        </p>
      </div>

      {/* 4 Interactive Glowing Runes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full max-w-lg">
        {RUNES.map((rune) => (
          <button
            key={rune.id}
            type="button"
            disabled={isDiscovered}
            onMouseEnter={() => playWonderSfx('button_hover', 'hover', muted)}
            onClick={() => {
              playWonderSfx('magical_symbol_activation', 'rune', muted);
              handleTouchRune(rune);
            }}
            className="min-h-[54px] rounded-2xl bg-[#1a0a39] border-2 border-purple-400/45 hover:border-amber-300 text-white p-2 flex flex-col items-center justify-center gap-0.5 transition hover:scale-105 cursor-pointer disabled:opacity-60 animate-pulse-rune"
          >
            <span className="text-xl">{rune.symbol}</span>
            <span className="font-display text-xs sm:text-sm text-purple-100">{rune.name}</span>
          </button>
        ))}
      </div>

      {/* Optional Stone Carving Clue */}
      {!isDiscovered && (
        <div className="flex flex-col items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowCarving((s) => !s)}
            className="text-xs font-display text-purple-200 hover:text-amber-300 px-3 py-1 rounded-full bg-white/5 border border-white/15 cursor-pointer"
          >
            {showCarving ? 'Hide Stone Etching' : '🪨 Brush Dust off the Stone Etching'}
          </button>
          {showCarving && (
            <p className="text-xs sm:text-sm font-extrabold text-amber-200 fade-in-up">
              Faint carving on the arch: &ldquo;First the Night (🌙), then the Starlight (⭐), then the Dawn (☀️)!&rdquo;
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   CHAPTER 3: THE DISAPPEARING FOOTPRINTS
   ========================================================================= */
const INITIAL_MAZE_CMDS = [
  { id: 'up', label: 'Go Up', arrow: '⬆️' },
  { id: 'right1', label: 'Go Right', arrow: '➡️' },
  { id: 'right2', label: 'Go Right', arrow: '➡️' },
];

const WINNING_MAZE_CMDS = [
  { id: 'right1', label: 'Go Right', arrow: '➡️' },
  { id: 'up', label: 'Go Up', arrow: '⬆️' },
  { id: 'right2', label: 'Go Right', arrow: '➡️' },
];

export function Chapter3DisappearingFootprints({ muted, isDiscovered, onDiscover }) {
  const [cmds, setCmds] = useState(isDiscovered ? WINNING_MAZE_CMDS : INITIAL_MAZE_CMDS);
  const [bytePos, setBytePos] = useState(isDiscovered ? '1,2' : '2,0');
  const [footprints, setFootprints] = useState(isDiscovered ? ['2,0', '2,1', '1,1'] : []);
  const [outcome, setOutcome] = useState(isDiscovered ? 'win' : null); // null | 'mist' | 'loop' | 'win'
  const [walking, setWalking] = useState(false);
  const walkTimersRef = useRef([]);

  const clearWalkTimers = () => {
    walkTimersRef.current.forEach((id) => clearTimeout(id));
    walkTimersRef.current = [];
  };

  useEffect(() => () => clearWalkTimers(), []);

  const swapCmd = (idx, dir) => {
    if (walking || isDiscovered) return;
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= cmds.length) return;
    const copy = [...cmds];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    setCmds(copy);
    setBytePos('2,0');
    setFootprints([]);
    setOutcome(null);
    playWonderSfx('robot_movement', 'click', muted);
  };

  const walkMaze = () => {
    if (walking) return;
    clearWalkTimers();
    setWalking(true);
    setBytePos('2,0');
    setFootprints([]);
    setOutcome(null);

    // Precompute exact valid simulation steps so hitting a mist wall or swirl stops immediately
    let r = 2;
    let c = 0;
    const simSteps = [];
    let trail = [];
    for (let i = 0; i < cmds.length; i++) {
      const prevKey = `${r},${c}`;
      trail = [...trail, prevKey];
      if (cmds[i].arrow === '⬆️') r -= 1;
      else c += 1;
      const key = `${r},${c}`;
      const isMist = r < 0 || key === '1,0' || key === '0,0' || key === '0,1' || key === '0,2';
      const isSwirl = key === '2,2';
      const isWin = key === '1,2';
      simSteps.push({ key, trail, isMist, isSwirl, isWin, isLast: i === cmds.length - 1 });
      if (isMist || isSwirl) break;
    }

    simSteps.forEach((step, idx) => {
      const id = setTimeout(() => {
        setFootprints(step.trail);
        setBytePos(step.key);
        playWonderSfx(
          idx > 0 ? 'fading_footsteps' : 'mysterious_footsteps',
          'footstep',
          muted
        );

        if (step.isMist) {
          setOutcome('mist');
          setWalking(false);
          playWonderSfx('wrong_direction', 'mist', muted);
        } else if (step.isSwirl) {
          setOutcome('loop');
          setWalking(false);
          playWonderSfx('wrong_direction', 'mist', muted);
        } else if (step.isLast) {
          setWalking(false);
          if (step.isWin) {
            setOutcome('win');
            playWonderSfx('correct_path_discovery', 'reveal', muted);
            onDiscover();
          } else {
            setOutcome('mist');
            playWonderSfx('wrong_direction', 'mist', muted);
          }
        }
      }, (idx + 1) * 450);
      walkTimersRef.current.push(id);
    });
  };

  // 3 rows x 3 cols: Start (2,0), Mist walls (1,0), Swirling fog (2,2), Portal (1,2)
  const cells = [
    { key: '0,0', type: 'mist' },
    { key: '0,1', type: 'mist' },
    { key: '0,2', type: 'mist' },
    { key: '1,0', type: 'wall' },
    { key: '1,1', type: 'path' },
    { key: '1,2', type: 'portal' },
    { key: '2,0', type: 'start' },
    { key: '2,1', type: 'path' },
    { key: '2,2', type: 'swirl' },
  ];

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full items-center">
        {/* 3x3 Cosmic Mist Maze */}
        <div className="bg-[#11072d] border-2 border-purple-400/40 rounded-2xl p-3.5 flex flex-col items-center gap-2">
          <span className="text-xs font-black text-purple-300 uppercase tracking-wider">
            🌌 Misty Maze
          </span>
          <div className="grid grid-cols-3 gap-2 w-full max-w-[230px]">
            {cells.map((cell) => {
              const isByteHere = bytePos === cell.key;
              const hasPrint = footprints.includes(cell.key);
              let icon = '·';
              let bg = 'bg-[#1a0a39] border-purple-400/30';
              if (cell.type === 'wall' || cell.type === 'mist') {
                icon = '🌫️';
                bg = 'bg-purple-950/50 border-white/10 opacity-60';
              } else if (cell.type === 'swirl') {
                icon = '🌀';
                bg = 'bg-rose-950/40 border-rose-400/30';
              } else if (cell.type === 'portal') {
                icon = '⭐';
                bg = 'bg-amber-500/20 border-amber-400/70';
              }
              if (hasPrint && !isByteHere) {
                icon = '👣';
                bg = 'bg-cyan-950/60 border-cyan-400/50';
              }
              if (isByteHere) {
                icon = outcome === 'win' ? '🤖⭐' : '🤖';
                bg =
                  outcome === 'win'
                    ? 'bg-emerald-500 text-slate-950 border-white shadow-[0_0_16px_rgba(52,211,153,0.8)]'
                    : 'bg-amber-400 text-slate-950 border-white shadow-md';
              }

              return (
                <div
                  key={cell.key}
                  className={`h-14 rounded-xl border-2 flex items-center justify-center text-xl transition-all duration-300 ${bg}`}
                >
                  {icon}
                </div>
              );
            })}
          </div>
        </div>

        {/* Directional Command Stones */}
        <div className="flex flex-col gap-2.5 w-full">
          <span className="text-xs font-black text-cyan-300 text-left uppercase tracking-wider">
            Swap Byte&apos;s 3 Command Stones:
          </span>
          {cmds.map((cmd, idx) => (
            <div
              key={cmd.id}
              className="bg-[#1a0a39] border-2 border-purple-400/45 rounded-xl px-3.5 py-2 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 font-display text-xs flex items-center justify-center">
                  {idx + 1}
                </span>
                <span className="text-xl">{cmd.arrow}</span>
                <span className="font-display text-base text-white">{cmd.label}</span>
              </div>
              {!isDiscovered && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0 || walking}
                    onClick={() => swapCmd(idx, -1)}
                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-cyan-500/30 text-white font-bold disabled:opacity-30 cursor-pointer"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={idx === cmds.length - 1 || walking}
                    onClick={() => swapCmd(idx, 1)}
                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-cyan-500/30 text-white font-bold disabled:opacity-30 cursor-pointer"
                  >
                    ↓
                  </button>
                </div>
              )}
            </div>
          ))}

          <button
            type="button"
            disabled={walking}
            onClick={walkMaze}
            className="btn-gold w-full py-2.5 text-sm sm:text-base mt-1"
          >
            {walking ? '👣 Byte is walking...' : '👣 Watch Byte Walk!'}
          </button>
        </div>
      </div>

      {outcome === 'mist' && (
        <p className="text-sm font-extrabold text-amber-200 fade-in-up">
          🌫️ Byte vanished into thick mist! Swap the commands and watch how the path changes!
        </p>
      )}
      {outcome === 'loop' && (
        <p className="text-sm font-extrabold text-amber-200 fade-in-up">
          🌀 Byte stepped into swirling fog! Try going Up before the second Right!
        </p>
      )}
    </div>
  );
}

/* =========================================================================
   CHAPTER 4: THE BOX THAT READS YOUR MIND
   ========================================================================= */
export function Chapter4MindReadingBox({ muted, isDiscovered, onDiscover }) {
  const [clueStep, setClueStep] = useState(isDiscovered ? 3 : 0);
  const [opened, setOpened] = useState(isDiscovered);

  const clues = [
    { text: 'Whisper 1: "My number is GREATER than 5..."', note: '1 to 5 dissolved into mist!' },
    { text: 'Whisper 2: "My number is LESS than 9..."', note: '9 and 10 vanished!' },
    { text: 'Whisper 3: "I am an ODD number..."', note: 'Only ONE crystal shines: 7!' },
  ];

  const isFaded = (n) => {
    if (clueStep >= 1 && n <= 5) return true;
    if (clueStep >= 2 && n >= 9) return true;
    if (clueStep >= 3 && n % 2 === 0) return true;
    return false;
  };

  const unlockClue = () => {
    if (clueStep < 3) {
      setClueStep((c) => c + 1);
      playWonderSfx('clue_reveal', 'whisper', muted);
      setTimeout(() => playWonderSfx('suspense_ticking', 'tick', muted), 250);
    }
  };

  const openBox = () => {
    setOpened(true);
    playWonderSfx('lock_unlocking', 'unlock', muted);
    setTimeout(() => playWonderSfx('treasure_reveal', 'reveal', muted), 300);
    onDiscover();
  };

  return (
    <div className="w-full flex flex-col items-center gap-4">
      {/* Glowing Locked Mystery Box */}
      <div
        className={`px-6 py-3.5 rounded-2xl border-2 flex items-center gap-3 transition-all duration-500 ${
          opened
            ? 'bg-emerald-600/85 border-white text-white shadow-[0_0_28px_rgba(52,211,153,0.7)] scale-105'
            : 'bg-[#1a0a39] border-amber-400/65 text-amber-200 animate-pulse-rune'
        }`}
      >
        <span className="text-3xl">{opened ? '✨7✨' : '🎁🔒'}</span>
        <div className="text-left">
          <div className="font-display text-lg sm:text-xl">
            {opened ? 'The Box Held Number 7!' : 'The Mind-Reading Box'}
          </div>
          <div className="text-xs font-extrabold opacity-90">
            {opened
              ? 'Wait... could a computer hide a number and give clues like a Guessing Game?'
              : 'It already picked a secret number from 1 to 10...'}
          </div>
        </div>
      </div>

      {/* 10 Glowing Crystals */}
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 sm:gap-2 w-full max-w-xl">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
          const faded = isFaded(num);
          const isFinal = clueStep >= 3 && num === 7;
          return (
            <button
              key={num}
              type="button"
              disabled={!isFinal || opened}
              onClick={isFinal ? openBox : undefined}
              className={`h-11 sm:h-12 rounded-xl border-2 flex items-center justify-center font-display text-lg transition-all duration-500 ${
                isFinal
                  ? 'bg-amber-400 text-slate-950 border-white shadow-[0_0_20px_rgba(250,204,21,0.9)] scale-110 cursor-pointer'
                  : faded
                    ? 'bg-[#0e0626]/40 border-white/10 text-slate-600 opacity-25 scale-90'
                    : 'bg-[#1a0a39] border-purple-400/50 text-white'
              }`}
            >
              {num}
            </button>
          );
        })}
      </div>

      {clueStep > 0 && (
        <div className="w-full max-w-xl flex flex-col gap-1.5 text-left">
          {clues.slice(0, clueStep).map((c, idx) => (
            <div
              key={idx}
              className="px-3.5 py-2 rounded-xl bg-purple-950/80 border border-amber-400/40 text-amber-100 text-xs sm:text-sm font-extrabold flex flex-wrap items-center justify-between gap-2 fade-in-up"
            >
              <span>🔮 {c.text}</span>
              <span className="text-cyan-200">{c.note}</span>
            </div>
          ))}
        </div>
      )}

      {!opened && (
        <div className="flex justify-center">
          {clueStep < 3 ? (
            <button type="button" onClick={unlockClue} className="btn-gold px-7 py-2.5 text-base">
              ✨ Hear Whisper Clue {clueStep + 1} of 3
            </button>
          ) : (
            <button type="button" onClick={openBox} className="btn-gold px-7 py-2.5 text-base animate-bounce">
              🔓 Unlock the Mystery Box!
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   CHAPTER 5: THE SECRET BEHIND THE WORLD
   ========================================================================= */
const RELICS = [
  { id: 'pattern', icon: '💻', title: 'Patterns', rule: 'Numbers follow hidden rules (+2 each step!)' },
  { id: 'sequence', icon: '🚪', title: 'Sequences', rule: 'Doors & locks check symbols in order' },
  { id: 'steps', icon: '👣', title: 'Instructions', rule: 'Order changes where Byte ends up' },
  { id: 'clues', icon: '🎁', title: 'Smart Clues', rule: 'Each clue narrows choices until 1 answer wins' },
];

export function Chapter5SecretBehindWorld({ muted, isDiscovered, onDiscover }) {
  const [linked, setLinked] = useState(
    isDiscovered
      ? { pattern: true, sequence: true, steps: true, clues: true }
      : {}
  );

  useEffect(() => {
    playWonderSfx('magical_energy_rising', 'signal', muted);
  }, [muted]);

  const linkRelic = (id) => {
    const next = { ...linked, [id]: true };
    setLinked(next);
    const allLinked = RELICS.every((r) => next[r.id]);
    if (allLinked) {
      playWonderSfx('final_discovery', 'reveal', muted);
      onDiscover();
    } else {
      playWonderSfx('digital_pattern_activation', 'crystal', muted);
      setTimeout(() => playWonderSfx('floating_numbers', 'rune', muted), 200);
    }
  };

  const count = RELICS.filter((r) => linked[r.id]).length;

  return (
    <div className="w-full flex flex-col items-center gap-4">
      {/* Central Cosmic Core */}
      <div
        className={`px-6 py-3 rounded-full border-2 flex items-center gap-3 transition-all duration-500 ${
          isDiscovered
            ? 'bg-gradient-to-r from-amber-400/25 via-purple-600/40 to-amber-400/25 border-amber-300 text-amber-200 shadow-[0_0_28px_rgba(250,204,21,0.5)]'
            : 'bg-[#1a0a39] border-purple-400/50 text-purple-100'
        }`}
      >
        <span className="text-2xl">{isDiscovered ? '🌟' : '🔮'}</span>
        <span className="font-display text-base sm:text-lg">
          {isDiscovered
            ? 'All 4 Rules Connected — Logical Thinking Unlocked!'
            : `Cosmic Core (${count} / 4 Clues Connected)`}
        </span>
      </div>

      {/* 4 Relic Orbs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
        {RELICS.map((r) => {
          const active = Boolean(linked[r.id]);
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => linkRelic(r.id)}
              className={`rounded-2xl border-2 p-3.5 flex items-center gap-3 text-left transition cursor-pointer ${
                active
                  ? 'bg-emerald-950/75 border-emerald-400 text-white shadow-lg'
                  : 'bg-[#1a0a39] border-purple-400/45 text-slate-200 hover:border-amber-300 hover:scale-[1.02]'
              }`}
            >
              <span className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-2xl shrink-0">
                {r.icon}
              </span>
              <div className="min-w-0 flex-1">
                <div className="font-display text-base text-amber-300 flex items-center justify-between gap-2">
                  <span>{r.title}</span>
                  <span className="text-xs">{active ? '✨ Linked' : 'Tap to link'}</span>
                </div>
                <p className="text-xs sm:text-sm font-extrabold text-slate-200 leading-snug">
                  {active ? r.rule : 'Tap to uncover this hidden rule...'}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {isDiscovered && (
        <div className="w-full max-w-2xl bg-[#0d0524]/95 border border-amber-400/55 rounded-2xl p-4 text-center fade-in-up">
          <p className="font-mono text-xs sm:text-sm text-amber-300 tracking-wide">
            <TypewriterText
              text="TRANSMISSION COMPLETE: NOW DISCOVER HOW MAYA & BYTE TURN THESE RULES INTO PYTHON..."
              speedMs={20}
            />
          </p>
        </div>
      )}
    </div>
  );
}
