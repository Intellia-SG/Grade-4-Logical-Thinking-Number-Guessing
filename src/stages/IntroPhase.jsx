import React from 'react';
import { BgSymbols } from '../components/TopNav.jsx';

export function IntroModal({ hasSavedProgress = false, onBegin, onReset }) {
  const journeySteps = [
    {
      num: '1',
      icon: '🔮',
      title: 'Wonder',
      desc: 'Solve fun clues',
      ring: 'border-purple-400 bg-purple-950/90 text-purple-200 shadow-[0_0_16px_rgba(192,132,252,0.5)]',
      cardTint: 'border-purple-400/25 bg-purple-950/35',
    },
    {
      num: '2',
      icon: '📖',
      title: 'Story',
      desc: 'Maya & Byte',
      ring: 'border-amber-400 bg-amber-950/90 text-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.5)]',
      cardTint: 'border-amber-400/25 bg-amber-950/30',
    },
    {
      num: '3',
      icon: '🧪',
      title: 'Simulate',
      desc: 'Code & test',
      ring: 'border-teal-400 bg-teal-950/90 text-teal-200 shadow-[0_0_16px_rgba(45,212,191,0.5)]',
      cardTint: 'border-teal-400/25 bg-teal-950/30',
    },
    {
      num: '4',
      icon: '🎮',
      title: 'Practice',
      desc: '10 game worlds',
      ring: 'border-emerald-400 bg-emerald-950/90 text-emerald-200 shadow-[0_0_16px_rgba(52,211,153,0.5)]',
      cardTint: 'border-emerald-400/25 bg-emerald-950/30',
    },
    {
      num: '5',
      icon: '📝',
      title: 'Reflect',
      desc: 'Earn your badge',
      ring: 'border-indigo-400 bg-indigo-950/90 text-indigo-200 shadow-[0_0_16px_rgba(129,140,248,0.5)]',
      cardTint: 'border-indigo-400/25 bg-indigo-950/35',
    },
  ];

  const features = [
    {
      icon: '🧩',
      title: 'Logic Puzzles',
      desc: 'Follow fun clues',
      badgeBg: 'bg-purple-500/30 text-purple-200 border border-purple-400/35',
    },
    {
      icon: '🔢',
      title: 'Number Patterns',
      desc: 'Spot what is next',
      badgeBg: 'bg-sky-500/30 text-sky-200 border border-sky-400/35',
    },
    {
      icon: '🐍',
      title: 'Python Coding',
      desc: 'if, else & while',
      badgeBg: 'bg-emerald-500/30 text-emerald-200 border border-emerald-400/35',
    },
    {
      icon: '🎯',
      title: 'Guessing Game',
      desc: 'Play & build it!',
      badgeBg: 'bg-amber-500/30 text-amber-200 border border-amber-400/35',
    },
  ];

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-center px-3 sm:px-6 py-4 sm:py-5 relative select-none z-10">
      <BgSymbols />

      <div className="relative w-full max-w-4xl flex flex-col items-center text-center fade-in-up z-20 gap-3 sm:gap-3.5">
        {/* Curriculum Pill */}
        <div className="bg-[#23164e] border-2 border-amber-400/50 text-amber-300 text-xs sm:text-sm font-900 px-5 py-1.5 rounded-full shadow-lg tracking-wide">
          ✨ Grade 4 Logic &amp; Python · Detective Quest
        </div>

        {/* Hero Title */}
        <h1 className="font-display text-[32px] sm:text-[40px] md:text-[46px] text-white text-center leading-[1.08] tracking-tight">
          The Logic{' '}
          <span className="text-[#facc15] block sm:inline drop-shadow-[0_0_22px_rgba(250,204,21,0.55)]">
            Detective!
          </span>
        </h1>

        {/* Maya & Byte Characters + Playful Welcome Speech Bubble */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2">
            <div
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-purple-500/30 border-2 border-purple-300 shadow-[0_0_18px_rgba(192,132,252,0.55)] flex items-center justify-center text-2xl shrink-0 transition-transform hover:scale-110"
              title="Maya the Detective"
            >
              🕵️‍♀️
            </div>
            <div
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#facc15] p-0.5 border-2 border-amber-200 shadow-[0_0_20px_rgba(250,204,21,0.65)] flex items-center justify-center text-2xl shrink-0 transition-transform hover:scale-110"
              title="Byte the Robot"
            >
              🤖
            </div>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-full px-4 sm:px-5 py-2 text-[#110632] font-display text-sm sm:text-base shadow-lg relative">
            Hi! We&apos;re Maya &amp; Byte! Ready to crack clues? 🔍
          </div>
        </div>

        {/* Short Engaging Subtitle */}
        <p className="text-[15px] sm:text-[17px] font-800 text-slate-100 max-w-2xl text-center leading-snug">
          Can you solve puzzles and teach a computer to play a{' '}
          <span className="text-amber-300 font-900">Number Guessing Game</span>?
        </p>

        {/* Your Learning Journey Game Path Card */}
        <div className="w-full bg-[#1a0a39]/90 border-2 border-purple-400/40 rounded-2xl p-3.5 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center gap-2.5">
          <p className="text-[#facc15] text-xs sm:text-sm font-display tracking-wider text-center">
            YOUR LEARNING JOURNEY
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 w-full">
            {journeySteps.map((step, idx) => (
              <div
                key={step.title}
                className={`rounded-xl border px-2.5 py-2.5 flex flex-col items-center text-center transition hover:border-white/30 ${step.cardTint} ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 ${step.ring} flex items-center justify-center text-xl mb-1.5`}
                >
                  {step.icon}
                </div>
                <p className="font-display text-[15px] sm:text-base text-white leading-tight">
                  {step.title}
                </p>
                <p className="text-slate-200 text-[12.5px] sm:text-[13px] font-800 mt-0.5 leading-tight">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Action Area */}
        <div className="flex flex-wrap items-center justify-center gap-3 py-0.5">
          <button
            onClick={onBegin}
            className="btn-gold text-base sm:text-xl py-3 sm:py-3.5 px-8 sm:px-11 shadow-[0_0_30px_rgba(250,204,21,0.68)]"
          >
            {hasSavedProgress ? '🚀 Continue Your Journey!' : '🚀 Begin Your Journey'}
          </button>

          {hasSavedProgress && onReset && (
            <button
              type="button"
              onClick={onReset}
              className="btn-secondary text-sm sm:text-base py-2.5 px-5"
            >
              🔄 Reset Progress
            </button>
          )}
        </div>

        {/* Four Creative Feature Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 w-full">
          {features.map((feat) => (
            <div
              key={feat.title}
              className="bg-[#1a0a39]/85 border border-purple-400/35 rounded-2xl p-3 sm:p-3.5 flex flex-col items-center justify-center gap-1.5 text-center hover:border-purple-300/75 transition shadow-lg backdrop-blur-sm"
            >
              <div
                className={`w-10 h-10 rounded-xl ${feat.badgeBg} flex items-center justify-center text-xl shrink-0`}
              >
                {feat.icon}
              </div>
              <p className="font-display text-[15px] sm:text-base text-white leading-tight mt-0.5">
                {feat.title}
              </p>
              <p className="text-slate-300 text-[12.5px] sm:text-[13px] font-800 leading-tight">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
