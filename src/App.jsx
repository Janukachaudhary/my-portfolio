import React, { useState, useEffect, useRef } from 'react';
import {
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  ExternalLink,
  Code2,
  Layers,
  Palette,
  Server,
  ArrowUp,
  Check,
  Copy,
  Send,
  Sparkles,
  Terminal,
  GraduationCap,
  Briefcase,
  ChevronRight,
  Eye,
  FolderGit2,
  Camera,
  RotateCcw
} from 'lucide-react';
const GithubIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
  </svg>
);
const MiniBotAvatar = ({ darkMode, accent, visor, dx = 0, dy = 0, mood = 'normal', blinkDelay = '0s' }) => (
  <svg width="36" height="36" viewBox="0 0 48 48" fill="none">
    <line
      x1="24"
      y1="5"
      x2="24"
      y2="11"
      stroke={darkMode ? '#94a3b8' : '#78350f'}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
     <circle cx="24" cy="4.5" r="2.8" fill={accent} className="animate-antenna-pulse" />
    <rect x="6" y="20" width="4" height="8" rx="2" fill={accent} />
    <rect x="38" y="20" width="4" height="8" rx="2" fill={accent} />
    <rect
      x="10"
      y="11"
      width="28"
      height="24"
      rx="8"
      fill={darkMode ? '#18181b' : '#FEF3C7'}
      stroke={darkMode ? '#34d399' : '#78350f'}
      strokeWidth="2.2"
    />
    <rect x="14" y="16" width="20" height="11" rx="4.5" fill="#090d16" />
    {mood === 'happy' ? (
      <>
        <path d="M17.5 22.5 Q19.5 19.5 21.5 22.5" stroke={visor} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M26.5 22.5 Q28.5 19.5 30.5 22.5" stroke={visor} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </>
    ) : mood === 'wow' ? (
      <>
        <circle cx={19.5 + dx} cy={21.5 + dy} r="2.8" stroke={visor} strokeWidth="1.8" fill="none" />
        <circle cx={28.5 + dx} cy={21.5 + dy} r="2.8" stroke={visor} strokeWidth="1.8" fill="none" />
      </>
    ) : (
      <g style={{ animationDelay: blinkDelay }} className="animate-robo-blink">
        <circle cx={19.5 + dx} cy={21.5 + dy} r="2.1" fill={visor} />
        <circle cx={28.5 + dx} cy={21.5 + dy} r="2.1" fill={visor} />
      </g>
    )}
    <path
      d={mood === 'happy' ? 'M19 29.5 Q24 34 29 29.5 Z' : 'M20 30.5 Q24 33 28 30.5'}
      fill={mood === 'happy' ? (darkMode ? '#34d399' : '#78350f') : 'none'}
      stroke={darkMode ? '#34d399' : '#78350f'}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <rect x="17" y="36" width="14" height="5" rx="2.5" fill={accent} />
  </svg>
);

const RoboStickersLayer = ({ darkMode = true, cursorPos = { x: -500, y: -500 } }) => {
  // 4 distinct roaming robots with home coordinates around the viewport edges
  const baseBots = [
    { id: 0, name: 'BOLT', accent: '#f59e0b', visor: '#10b981', home: { x: 4, y: 16 }, blink: '0s' },
    { id: 1, name: 'NOVA', accent: '#06b6d4', visor: '#f59e0b', home: { x: 92, y: 20 }, blink: '1.1s' },
    { id: 2, name: 'BYTE', accent: '#10b981', visor: '#22d3ee', home: { x: 91, y: 74 }, blink: '2.2s' },
    { id: 3, name: 'PIP', accent: '#fb923c', visor: '#34d399', home: { x: 5, y: 76 }, blink: '0.7s' }
  ];
  const meetupSequence = [
    {
      botA: 0,
      botB: 1,
      spot: { x: 48, y: 13 },
      game: 'pong',
      title: '🏓 PONG'
    },
    {
      botA: 1,
      botB: 2,
      spot: { x: 90, y: 47 },
      game: 'rps',
      title: '🎮 RPS'
    },
    {
      botA: 2,
      botB: 3,
      spot: { x: 48, y: 86 },
      game: 'star',
      title: '⭐ STAR CATCH'
    },
    {
      botA: 3,
      botB: 0,
      spot: { x: 4, y: 47 },
      game: 'pong',
      title: '🏓 REMATCH'
    }
  ];
  const [seqIndex, setSeqIndex] = useState(0);
  const [phase, setPhase] = useState('roam');
  const [gameTick, setGameTick] = useState(0);
  const [pongScore, setPongScore] = useState([0, 0]);
  const [starsCaught, setStarsCaught] = useState(0);
   useEffect(() => {
    let timer;
    if (phase === 'roam') {
      timer = setTimeout(() => setPhase('meet'), 1500);
    } else if (phase === 'meet') {
      timer = setTimeout(() => {
        setPongScore([0, 0]);
        setStarsCaught(0);
        setGameTick(0);
        setPhase('play');
      }, 1400);
    } else if (phase === 'play') {
      timer = setTimeout(() => setPhase('celebrate'), 4200);
    } else if (phase === 'celebrate') {
      timer = setTimeout(() => {
        setSeqIndex((prev) => (prev + 1) % meetupSequence.length);
        setPhase('roam');
      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [phase]);
  useEffect(() => {
    if (phase !== 'play') return;
    const interval = setInterval(() => {
      setGameTick((t) => t + 1);
      setPongScore(([a, b]) => (Math.random() > 0.5 ? [a + 1, b] : [a, b + 1]));
      setStarsCaught((s) => s + 1);
    }, 950);
    return () => clearInterval(interval);
  }, [phase]);
    const activeEncounter = meetupSequence[seqIndex];
  const rpsSteps = [
    { left: '🪨', right: '✂️', winner: 'A' },
    { left: '📄', right: '🪨', winner: 'A' },
    { left: '✂️', right: '🪨', winner: 'B' }
  ];
   const currentRps = rpsSteps[gameTick % rpsSteps.length];

  const subtleEyeX =
    cursorPos.x > 0
      ? (cursorPos.x / (typeof window !== 'undefined' ? window.innerWidth : 1200) - 0.5) * 2.4
      : 0;
  const subtleEyeY =
    cursorPos.y > 0
      ? (cursorPos.y / (typeof window !== 'undefined' ? window.innerHeight : 800) - 0.5) * 2.4
      : 0;
    const getBotState = (bot) => {
    const isBotA = bot.id === activeEncounter.botA;
    const isBotB = bot.id === activeEncounter.botB;
    const isEngaged = (isBotA || isBotB) && phase !== 'roam';

    let x = bot.home.x;
    let y = bot.home.y;
    let mood = 'normal';
    let speech = null;
    let eyeDx = subtleEyeX;
        
    if (!isEngaged && phase === 'roam') {
      if (bot.id === (seqIndex % baseBots.length)) {
        speech = 'HI! 👋';
        mood = 'happy';
      } else if (bot.id === ((seqIndex + 2) % baseBots.length)) {
        speech = 'COOL! 😎';
      }
    }
        if (isEngaged) {
      // Position Bot A slightly to the left of the meetup spot and Bot B slightly to the right
      x = isBotA ? activeEncounter.spot.x - 4.5 : activeEncounter.spot.x + 4.5;
      y = activeEncounter.spot.y;
      eyeDx = isBotA ? 1.6 : -1.6;
      
      if (phase === 'meet') {
        mood = 'happy';
        speech = isBotA ? 'HI! WANNA PLAY?' : 'COOL! LET’S GO!';
      } else if (phase === 'play') {
        if (activeEncounter.game === 'rps') {
          mood =
            (isBotA && currentRps.winner === 'A') || (isBotB && currentRps.winner === 'B')
              ? 'happy'
              : 'wow';
        } else {
          mood = gameTick % 2 === (isBotA ? 0 : 1) ? 'happy' : 'normal';
        }
        if (gameTick === 2) {
          speech = isBotA ? 'COOL! 😎' : 'NICE! 🔥';
        }
      } else if (phase === 'celebrate') {
        mood = 'happy';
        speech = isBotA ? 'COOL! NEXT!' : 'GG! HI5! 🎉';
      }
    }

    return { x, y, mood, speech, eyeDx, isEngaged, isBotA };
  };
  const bubbleClass = darkMode
    ? 'bg-zinc-900/95 text-emerald-300 border-emerald-500/45 shadow-[0_4px_14px_rgba(16,185,129,0.22)]'
    : 'bg-[#FFFDF7]/95 text-amber-900 border-amber-300 shadow-[0_4px_14px_rgba(180,130,30,0.18)]';

  const arenaClass = darkMode
    ? 'bg-zinc-900/90 border-emerald-500/40 text-emerald-300 shadow-[0_8px_24px_rgba(16,185,129,0.22)]'
    : 'bg-[#FFFDF7]/95 border-amber-300 text-amber-950 shadow-[0_8px_24px_rgba(180,130,30,0.2)]';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    >
      {/* Shared Mini-Game Arena Appearing Between the Two Engaged Robots */}
      {(phase === 'play' || phase === 'celebrate') && (
        <div
          style={{
            left: `${activeEncounter.spot.x}%`,
            top: `${activeEncounter.spot.y - 7.5}%`,
            transform: 'translate(-50%, -50%)'
          }}
          className={`absolute px-2.5 py-1.5 rounded-2xl border-2 backdrop-blur-md transition-all duration-500 animate-scale-in ${arenaClass}`}
        >
          {activeEncounter.game === 'pong' && (
            <div className="flex flex-col items-center gap-1">
              <div className="relative w-16 h-6 rounded-md bg-zinc-950 border border-emerald-500/30 overflow-hidden flex items-center px-1">
                <div className="w-1 h-3 rounded-full bg-amber-400 animate-paddle-left" />
                <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] animate-pong-ball" />
                <div className="ml-auto w-1 h-3 rounded-full bg-cyan-400 animate-paddle-right" />
              </div>
              <span className="text-[9px] font-extrabold tracking-wider">
                {phase === 'celebrate' ? '🏆 PONG DONE!' : `🏓 ${pongScore[0]} : ${pongScore[1]}`}
              </span>
            </div>
          )}

          {activeEncounter.game === 'rps' && (
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-zinc-950/90 text-xs">
                <span className="animate-bounce">{currentRps.left}</span>
                <span className="text-[8px] font-bold text-zinc-400">VS</span>
                <span className="animate-bounce" style={{ animationDelay: '140ms' }}>
                  {currentRps.right}
                </span>
              </div>
              <span className="text-[9px] font-extrabold tracking-wider">
                {phase === 'celebrate' ? '🏆 GG RPS!' : '🎮 RPS DUEL'}
              </span>
            </div>
          )}

          {activeEncounter.game === 'star' && (
            <div className="flex flex-col items-center gap-1">
              <div className="relative w-16 h-6 rounded-md bg-zinc-950 border border-amber-400/30 overflow-hidden flex items-center justify-center">
                <span className="text-[11px] animate-star-fall">⭐</span>
              </div>
              <span className="text-[9px] font-extrabold tracking-wider">
                {phase === 'celebrate' ? `🏆 +${starsCaught} STARS!` : `⭐ ×${starsCaught}`}
              </span>
            </div>
          )}
        </div>
      )}
 {baseBots.map((bot, idx) => {
        const state = getBotState(bot);
        const floatClasses = ['animate-drift-a', 'animate-drift-b', 'animate-drift-c', 'animate-drift-a'];

        return (
          <div
            key={bot.id}
            style={{
              left: `${state.x}%`,
              top: `${state.y}%`,
              transform: 'translate(-50%, -50%)',
              transition: 'left 1350ms cubic-bezier(0.22, 1, 0.36, 1), top 1350ms cubic-bezier(0.22, 1, 0.36, 1)'
            }}
            className="absolute"
          >
            <div
              className={`relative flex flex-col items-center ${
                state.isEngaged ? '' : floatClasses[idx % floatClasses.length]
              } ${darkMode ? 'opacity-80' : 'opacity-95'}`}
            >
              {/* Speech Bubble when inviting or celebrating */}
              {state.speech && (
                <span
                  className={`mb-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider border whitespace-nowrap animate-bounce ${bubbleClass}`}
                >
                  {state.speech}
                </span>
              )}

              {/* Individual Floating Robot Sticker */}
              <button
                type="button"
                tabIndex={-1}
                onClick={() => {
                  setSeqIndex((prev) => (prev + 1) % meetupSequence.length);
                  setPhase('meet');
                }}
                title="Click to invite robots to the next game!"
                className={`pointer-events-auto cursor-pointer p-1.5 rounded-2xl border-2 backdrop-blur-sm transition-transform duration-300 hover:scale-110 ${
                  phase === 'celebrate' && state.isEngaged ? 'animate-robo-hop' : ''
                } ${
                  darkMode
                    ? 'bg-zinc-900/85 border-emerald-500/35 shadow-[0_4px_16px_rgba(16,185,129,0.16)]'
                    : 'bg-[#FFFDF7]/95 border-amber-300/90 shadow-[0_4px_16px_rgba(180,130,30,0.16)]'
                }`}
              >
                <MiniBotAvatar
                  darkMode={darkMode}
                  accent={bot.accent}
                  visor={bot.visor}
                  dx={state.eyeDx}
                  dy={subtleEyeY}
                  mood={state.mood}
                  blinkDelay={bot.blink}
                />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
const WelcomeIntroOverlay = ({ darkMode, onComplete }) => {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadingOut(true), 1700);
    const doneTimer = setTimeout(() => onComplete(), 2250);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);
   const letters = ['W', 'E', 'L', 'C', 'O', 'M', 'E'];

  return (
    <div
      onClick={() => {
        setFadingOut(true);
        setTimeout(() => onComplete(), 350);
      }}
      role="dialog"
      aria-label="Welcome"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer select-none transition-all duration-500 ${
        fadingOut ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      } ${darkMode ? 'bg-zinc-950' : 'bg-[#FDF8E7]'}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute w-80 h-32 rounded-full blur-3xl animate-pulse-glow ${
          darkMode ? 'bg-emerald-500/20' : 'bg-amber-400/25'
        }`}
      />
       <h1
        aria-label="WELCOME"
        className="relative font-welcome-display text-4xl sm:text-6xl font-bold uppercase flex items-center justify-center"
      >
        {letters.map((char, idx) => (
          <span
            key={idx}
            style={{ animationDelay: `${idx * 75}ms` }}
            className={`inline-block animate-welcome-letter bg-clip-text text-transparent ${
              darkMode
                ? 'bg-linear-to-b from-white via-zinc-100 to-emerald-300'
                : 'bg-linear-to-b from-stone-900 via-stone-800 to-amber-700'
            }`}
          >
            {char}
          </span>
        ))}
      </h1>
   <div
        aria-hidden="true"
        className={`mt-4 h-2px rounded-full animate-welcome-line ${
          darkMode
            ? 'bg-linear-to-r from-transparent via-emerald-400 to-transparent'
            : 'bg-linear-to-r from-transparent via-amber-500 to-transparent'
        }`}
      />
    </div>
  );
};
