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
              className={`relative flex flex-col items-center ${state.isEngaged ? '' : floatClasses[idx % floatClasses.length]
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
                className={`pointer-events-auto cursor-pointer p-1.5 rounded-2xl border-2 backdrop-blur-sm transition-transform duration-300 hover:scale-110 ${phase === 'celebrate' && state.isEngaged ? 'animate-robo-hop' : ''
                  } ${darkMode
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
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer select-none transition-all duration-500 ${fadingOut ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
        } ${darkMode ? 'bg-zinc-950' : 'bg-[#FDF8E7]'}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute w-80 h-32 rounded-full blur-3xl animate-pulse-glow ${darkMode ? 'bg-emerald-500/20' : 'bg-amber-400/25'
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
            className={`inline-block animate-welcome-letter bg-clip-text text-transparent ${darkMode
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
        className={`mt-4 h-2px rounded-full animate-welcome-line ${darkMode
            ? 'bg-linear-to-r from-transparent via-emerald-400 to-transparent'
            : 'bg-linear-to-r from-transparent via-amber-500 to-transparent'
          }`}
      />
    </div>
  );
};
const CustomStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Inter:wght@400;500;600;700;800&display=swap');

    html {
      scroll-behavior: smooth;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    .font-welcome-display {
      font-family: 'Cinzel', Georgia, serif;
    }
      @keyframes welcomeLetterIn {
      0% {
        opacity: 0;
        transform: translateY(22px) scale(0.86);
        filter: blur(8px);
        letter-spacing: 0.45em;
      }
      100% {
        opacity: 1;
        transform: translateY(0) scale(1);
        filter: blur(0);
        letter-spacing: 0.22em;
      }
         }

    @keyframes welcomeLineExpand {
      0% {
        width: 0px;
        opacity: 0;
      }
      100% {
        width: 180px;
        opacity: 1;
      }
    }
          .animate-welcome-letter {
      opacity: 0;
      animation: welcomeLetterIn 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .animate-welcome-line {
      width: 0px;
      opacity: 0;
      animation: welcomeLineExpand 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards;
    }

    /* Subtle floating animation for hero decorative orbs */
    @keyframes floatSlow {
      0%, 100% { transform: translateY(0px) scale(1); }
      50% { transform: translateY(-18px) scale(1.03); }
    }

    @keyframes floatDriftA {
      0%, 100% { transform: translate(0px, 0px) rotate(-10deg); }
      33% { transform: translate(14px, -20px) rotate(-4deg); }
      66% { transform: translate(-10px, -10px) rotate(-14deg); }
    }

    @keyframes floatDriftB {
      0%, 100% { transform: translate(0px, 0px) rotate(12deg); }
      40% { transform: translate(-16px, -22px) rotate(6deg); }
      75% { transform: translate(10px, -12px) rotate(16deg); }
    }
        @keyframes floatDriftC {
      0%, 100% { transform: translate(0px, 0px) rotate(7deg); }
      50% { transform: translate(18px, -16px) rotate(15deg); }
    }

    @keyframes roboBlink {
      0%, 92%, 100% { transform: scaleY(1); }
      95% { transform: scaleY(0.1); }
    }

    @keyframes roboExcitedHop {
      0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
      25% { transform: translateY(-12px) scale(1.16) rotate(-10deg); }
      55% { transform: translateY(-6px) scale(1.12) rotate(10deg); }
      80% { transform: translateY(-2px) scale(1.04) rotate(-4deg); }
    }
 @keyframes antennaPulse {
      0%, 100% { opacity: 0.75; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.3); }
    }

    @keyframes pongBallRally {
      0%, 100% { transform: translate(0px, 0px); }
      25% { transform: translate(28px, -11px); }
      50% { transform: translate(56px, 4px); }
      75% { transform: translate(28px, 10px); }
    }

    @keyframes pongPaddleLeft {
      0%, 100% { transform: translateY(-4px); }
      50% { transform: translateY(6px); }
    }

    @keyframes pongPaddleRight {
      0%, 100% { transform: translateY(6px); }
      50% { transform: translateY(-5px); }
    }
         @keyframes starFall {
      0% { transform: translateY(-14px) rotate(0deg); opacity: 0; }
      20% { opacity: 1; }
      85% { transform: translateY(20px) rotate(160deg); opacity: 1; }
      100% { transform: translateY(24px) rotate(200deg); opacity: 0; }
    }

    @keyframes roboCatchSlide {
      0%, 100% { transform: translateX(-14px); }
      50% { transform: translateX(14px); }
    }

    .animate-pong-ball {
      animation: pongBallRally 1.7s ease-in-out infinite;
    }

    .animate-paddle-left {
      animation: pongPaddleLeft 1.7s ease-in-out infinite;
    }

    .animate-paddle-right {
      animation: pongPaddleRight 1.7s ease-in-out infinite;
    }

    .animate-star-fall {
      animation: starFall 1.9s ease-in infinite;
    }
          .animate-robo-catch {
      animation: roboCatchSlide 2.6s ease-in-out infinite;
    }

    @keyframes pulseGlow {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 0.65; }
    }

    /* Entrance Choreography Keyframes */
    @keyframes fadeUp {
      from {
        opacity: 0;
        transform: translateY(22px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
   @keyframes fadeDown {
      from {
        opacity: 0;
        transform: translateY(-16px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes blurReveal {
      from {
        opacity: 0;
        filter: blur(10px);
        transform: translateY(14px) scale(0.98);
      }
      to {
        opacity: 1;
        filter: blur(0);
        transform: translateY(0) scale(1);
      }
    }

    @keyframes scaleIn {
      from {
        opacity: 0;
        transform: scale(0.92) translateY(16px);
      }
      to {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }

    @keyframes slideRight {
      from {
        opacity: 0;
        transform: translateX(-20px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes cursorBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }

    @keyframes gradientShift {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }

    @keyframes spinSlow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes shimmerSweep {
      0% { transform: translateX(-120%) skewX(-18deg); }
      100% { transform: translateX(220%) skewX(-18deg); }
    }

    .animate-float-slow {
      animation: floatSlow 7s ease-in-out infinite;
    }

    .animate-drift-a {
      animation: floatDriftA 9s ease-in-out infinite;
    }

    .animate-drift-b {
      animation: floatDriftB 11s ease-in-out infinite;
    }

    .animate-drift-c {
      animation: floatDriftC 10s ease-in-out infinite;
    }

    .animate-robo-blink {
      transform-origin: center;
      animation: roboBlink 4.2s infinite;
    }

    .animate-robo-hop {
      animation: roboExcitedHop 0.65s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .animate-antenna-pulse {
      transform-origin: center;
      animation: antennaPulse 1.8s ease-in-out infinite;
    }

    .animate-spin-slow {
      animation: spinSlow 14s linear infinite;
    }

    .shimmer-card {
      position: relative;
      overflow: hidden;
    }

    .shimmer-card::after {
      content: '';
      position: absolute;
      inset: 0;
      width: 45%;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(16, 185, 129, 0.14),
        rgba(6, 182, 212, 0.14),
        transparent
      );
      transform: translateX(-120%) skewX(-18deg);
      pointer-events: none;
    }

    .shimmer-card:hover::after {
      animation: shimmerSweep 0.9s ease-out forwards;
    }

    .animate-pulse-glow {
      animation: pulseGlow 5s ease-in-out infinite;
    }

    .animate-fade-in-up {
      opacity: 0;
      animation: fadeUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .animate-fade-in-down {
      opacity: 0;
      animation: fadeDown 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .animate-blur-reveal {
      opacity: 0;
      animation: blurReveal 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .animate-scale-in {
      opacity: 0;
      animation: scaleIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .animate-slide-right {
      opacity: 0;
      animation: slideRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .animate-cursor-blink {
      animation: cursorBlink 1s step-end infinite;
    }

    .animate-gradient-text {
      background-size: 200% 200%;
      animation: gradientShift 6s ease infinite;
    }

    /* Stagger Utility Delays */
    .stagger-1 { animation-delay: 80ms; }
    .stagger-2 { animation-delay: 180ms; }
    .stagger-3 { animation-delay: 280ms; }
    .stagger-4 { animation-delay: 380ms; }
    .stagger-5 { animation-delay: 480ms; }
    .stagger-6 { animation-delay: 580ms; }

    /* Respect user reduced-motion preferences */
    @media (prefers-reduced-motion: reduce) {
      html {
        scroll-behavior: auto;
      }
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
      .animate-fade-in-up,
      .animate-fade-in-down,
      .animate-blur-reveal,
      .animate-scale-in,
      .animate-slide-right {
        opacity: 1 !important;
        transform: none !important;
        filter: none !important;
      }
    }

    /* Custom subtle grid background pattern */
    .bg-grid-pattern-dark {
      background-size: 36px 36px;
      background-image: 
        linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    }

    .bg-grid-pattern-light {
      background-size: 36px 36px;
      background-image: 
        linear-gradient(to right, rgba(180, 130, 30, 0.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(180, 130, 30, 0.06) 1px, transparent 1px);
    }

    /* Custom scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
    }
    ::-webkit-scrollbar-track {
      background: transparent;
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(16, 185, 129, 0.35);
      border-radius: 9999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(16, 185, 129, 0.6);
    }
  `}</style>
);
const DefaultDeveloperAvatar = () => (
  <svg
    viewBox="0 0 320 320"
    className="w-full h-full object-cover"
    role="img"
    aria-label="Januka Chaudhary Developer Portrait Illustration"
  >
    <defs>
      <linearGradient id="avatarBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#064e3b" />
        <stop offset="50%" stopColor="#0f172a" />
        <stop offset="100%" stopColor="#164e63" />
      </linearGradient>
      <linearGradient id="jacketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
      <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#f5c6a5" />
        <stop offset="100%" stopColor="#e2a882" />
      </linearGradient>
    </defs>
    {/* Backdrop */}
    <rect width="320" height="320" fill="url(#avatarBg)" />

    {/* Subtle decorative code rings */}
    <circle cx="160" cy="150" r="118" fill="none" stroke="#10b981" strokeOpacity="0.18" strokeWidth="1.5" strokeDasharray="6 6" />
    <circle cx="160" cy="150" r="94" fill="none" stroke="#22d3ee" strokeOpacity="0.2" strokeWidth="1" />

    {/* Shoulders & Modern Tech Hoodie */}
    <path
      d="M68 320 C72 254, 112 232, 160 232 C208 232, 248 254, 252 320 Z"
      fill="#1e293b"
    />
    <path
      d="M112 238 L160 286 L208 238 L224 320 L96 320 Z"
      fill="url(#jacketGrad)"
      fillOpacity="0.88"
    />
    <path d="M132 236 L160 274 L188 236 Z" fill="#0f172a" />

    {/* Neck */}
    <rect x="143" y="194" width="34" height="44" rx="14" fill="url(#skinGrad)" />

    {/* Hair Back */}
    <path
      d="M100 142 C96 86, 132 62, 160 62 C188 62, 224 86, 220 142 C222 182, 212 214, 198 224 L122 224 C108 214, 98 182, 100 142 Z"
      fill="#0f172a"
    />

    {/* Face */}
    <path
      d="M114 134 C114 98, 134 82, 160 82 C186 82, 206 98, 206 134 C206 174, 185 202, 160 202 C135 202, 114 174, 114 134 Z"
      fill="url(#skinGrad)"
    />

    {/* Front Hair Sweep */}
    <path
      d="M112 132 C112 92, 136 74, 164 74 C192 74, 210 94, 208 132 C198 108, 180 98, 158 102 C138 105, 122 114, 112 132 Z"
      fill="#090d16"
    />

    {/* Stylish Glasses */}
    <rect x="124" y="130" width="30" height="20" rx="6" fill="#0f172a" fillOpacity="0.25" stroke="#34d399" strokeWidth="2.5" />
    <rect x="166" y="130" width="30" height="20" rx="6" fill="#0f172a" fillOpacity="0.25" stroke="#34d399" strokeWidth="2.5" />
    <line x1="154" y1="139" x2="166" y2="139" stroke="#34d399" strokeWidth="2.5" />

    {/* Eyes & Warm Smile */}
    <circle cx="139" cy="140" r="3.2" fill="#0f172a" />
    <circle cx="181" cy="140" r="3.2" fill="#0f172a" />
    <path
      d="M147 168 Q160 179 173 168"
      fill="none"
      stroke="#7c2d12"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Floating Code Pill Badge inside SVG */}
    <rect x="96" y="276" width="128" height="26" rx="13" fill="#090d16" stroke="#10b981" strokeOpacity="0.5" />
    <text x="160" y="293" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="monospace" fontWeight="bold">
      &lt;Januka.UI /&gt;
    </text>
  </svg>
);

const Reveal = ({ children, className = '', delay = 0, direction = 'up' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenTransforms = {
    up: 'opacity-0 translate-y-6',
    left: 'opacity-0 translate-x-6',
    right: 'opacity-0 -translate-x-6',
    scale: 'opacity-0 scale-95'
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0 translate-x-0 scale-100' : hiddenTransforms[direction] || hiddenTransforms.up
        } ${className}`}
    >
      {children}
    </div>
  );
};

const InteractiveTiltCard = ({ children, darkMode = true, className = '' }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    setTilt({
      rotateX,
      rotateY,
      glowX: (x / rect.width) * 100,
      glowY: (y / rect.height) * 100,
      active: true
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: tilt.active ? 'transform 120ms ease-out' : 'transform 450ms ease-out'
      }}
      className={`relative rounded-2xl ${className}`}
    >
      {tilt.active && (
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(260px circle at ${tilt.glowX}% ${tilt.glowY}%, ${darkMode ? 'rgba(16, 185, 129, 0.16)' : 'rgba(245, 158, 11, 0.18)'
              }, transparent 75%)`
          }}
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
        />
      )}
      {children}
    </div>
  );
};

// ============================================================================
// PORTFOLIO DATA
// ============================================================================
const PROJECTS = [
  {
    id: 'ecommerce-storefront',
    title: 'Aether Commerce',
    category: 'Full-Stack',
    tagline: 'Headless storefront with instant filtering and slide-over cart.',
    problem: 'Slow category reloads and clunky mobile checkout.',
    solution: 'Built a React + Tailwind SPA backed by Express & Prisma (<40ms filtering).',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Prisma'],
    metrics: '99 Lighthouse',
    accentGradient: 'from-emerald-500/20 via-teal-500/10 to-cyan-500/20',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    liveUrl: 'https://demo-aether-store.example.com',
    repoUrl: 'https://github.com/janukachaudhary/aether-commerce',
    highlights: [
      'Optimistic UI updates for cart & wishlist',
      'Validated slide-over checkout drawer',
      'Paginated REST endpoints with Prisma'
    ]
  },
  {
    id: 'brand-packaging-showcase',
    title: 'Koshi Craft Studio',
    category: 'UI/Interactive',
    tagline: 'Interactive brand lookbook with fluid CSS motion.',
    problem: 'Heavy print-style visuals slowing down mobile browsers.',
    solution: 'Translated Figma/Photoshop mockups into lightweight GPU-accelerated React UI.',
    tech: ['React', 'CSS3 Motion', 'Tailwind CSS', 'Figma'],
    metrics: '60fps Motion',
    accentGradient: 'from-cyan-500/20 via-sky-500/10 to-indigo-500/20',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    liveUrl: 'https://koshi-craft-showcase.example.com',
    repoUrl: 'https://github.com/janukachaudhary/koshi-craft-ui',
    highlights: [
      'Pure CSS 3D angle & color-swatch previews',
      'Fluid responsive typographic grid',
      '62% smaller initial asset payload'
    ]
  },
  {
    id: 'analytics-dashboard',
    title: 'PulseMetrics SaaS',
    category: 'Frontend',
    tagline: 'Real-time telemetry and revenue dashboard for web teams.',
    problem: 'Scattered performance and conversion metrics.',
    solution: 'Designed a dark-first React dashboard with interactive SVG charts.',
    tech: ['React', 'ES6+', 'Tailwind CSS', 'Vite'],
    metrics: 'SVG Charts',
    accentGradient: 'from-teal-500/20 via-emerald-500/10 to-lime-500/10',
    badgeColor: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
    liveUrl: 'https://pulsemetrics-ui.example.com',
    repoUrl: 'https://github.com/janukachaudhary/pulse-metrics',
    highlights: [
      'Custom responsive SVG area & bar charts',
      'Instant multi-column search across 5k+ rows',
      'Persistent dark/light theme support'
    ]
  },
  {
    id: 'taskflow-workspace',
    title: 'SprintSync Board',
    category: 'Full-Stack',
    tagline: 'Streamlined kanban and sprint tracker for dev teams.',
    problem: 'Bloated enterprise tools slowing down small teams.',
    solution: 'Created a fast keyboard-friendly board with Express & MySQL.',
    tech: ['React', 'Tailwind CSS', 'Express.js', 'MySQL'],
    metrics: '<100ms API',
    accentGradient: 'from-sky-500/20 via-cyan-500/10 to-emerald-500/20',
    badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    liveUrl: 'https://sprintsync-app.example.com',
    repoUrl: 'https://github.com/janukachaudhary/sprint-sync',
    highlights: [
      'Keyboard-first task status controls',
      'Relational MySQL schema & REST API',
      'Live sprint velocity progress bar'
    ]
  }
];

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['React.js', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Tailwind CSS', 'Keyframe Motion']
  },
  {
    title: 'Backend & Scripting',
    icon: Server,
    skills: ['Node.js', 'Python', 'REST APIs', 'Git & GitHub']
  },
  {
    title: 'Design & Media',
    icon: Palette,
    skills: ['Figma', 'Adobe Photoshop', 'Graphic Design', 'Video Editing', 'UI/UX Prototyping']
  }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Welcome splash screen visibility state (displays before revealing full portfolio)
  const [showWelcome, setShowWelcome] = useState(true);

  // Theme state (defaults to sleek dark theme)
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
 // Typing animation state for Hero Developer Profile Card
  const [typedStatus, setTypedStatus] = useState('');
  const fullStatusText = "'Ready to build impactful UI'";

  // Rotating Role Typewriter state below "Januka Chaudhary"
  const heroRoles = [
    'Frontend Developer',
    'Web Developer',
    'Graphic Designer',
    'Video Editor'
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeletingRole, setIsDeletingRole] = useState(false);

  // Custom Profile Photo Upload state (allows user to preview their own photo live)
  const [profilePhoto, setProfilePhoto] = useState(null);
  const photoInputRef = useRef(null);

  // Ambient cursor spotlight coordinates across the page
  const [cursorPos, setCursorPos] = useState({ x: -500, y: -500 });

  // Copy email toast state
  const [emailCopied, setEmailCopied] = useState(false);
  const contactEmail = 'januka.chaudhary@example.com';

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Handle scroll listener for Back-to-Top button & top scroll progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setShowBackToTop(scrollTop > 450);

      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track subtle ambient cursor glow on desktop devices
  useEffect(() => {
    const handlePointerMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  // Handle local photo selection so user can immediately preview their own headshot
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setProfilePhoto((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return objectUrl;
    });
  };

// Typewriter effect in Hero code card on initial visit
  useEffect(() => {
    let index = 0;
    const startTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        index += 1;
        setTypedStatus(fullStatusText.slice(0, index));
        if (index >= fullStatusText.length) {
          clearInterval(interval);
        }
      }, 42);
      return () => clearInterval(interval);
    }, 650);

    return () => clearTimeout(startTimeout);
  }, []);

  // Typewriter cycling animation for Hero Roles ("Frontend Developer", "Web Developer", "Graphic Designer", "Video Editor")
  useEffect(() => {
    const currentRole = heroRoles[roleIndex];
    const typingSpeed = isDeletingRole ? 45 : 85;
    const pauseBeforeDelete = 1400;

    const timer = setTimeout(() => {
      if (!isDeletingRole) {
        if (displayedRole.length < currentRole.length) {
          setDisplayedRole(currentRole.slice(0, displayedRole.length + 1));
        } else {
          setTimeout(() => setIsDeletingRole(true), pauseBeforeDelete);
        }
      } else {
        if (displayedRole.length > 0) {
          setDisplayedRole(currentRole.slice(0, displayedRole.length - 1));
        } else {
          setIsDeletingRole(false);
          setRoleIndex((prev) => (prev + 1) % heroRoles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeletingRole, roleIndex]);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filtered projects
  const filterCategories = ['All', 'Frontend', 'Full-Stack', 'UI/Interactive'];
  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  // One-click email copy with fallback
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 3000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textArea = document.createElement('textarea');
      textArea.value = contactEmail;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 3000);
    }
  };

  // Form validation & submission
  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      errors.email = 'Please provide a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 12) {
      errors.message = 'Please enter a message (at least 12 characters).';
    }
    return errors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setFormSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 6000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dynamic theme classes for consistent contrast & clean aesthetics
  const theme = {
    bgMain: darkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-[#FDF8E7] text-stone-900',
    bgSurface: darkMode
      ? 'bg-zinc-900/75 border-zinc-800/80'
      : 'bg-[#FFFDF6]/90 border-amber-200/80 shadow-[0_8px_24px_rgba(180,130,30,0.06)]',
    bgCardHover: darkMode
      ? 'hover:border-emerald-500/40 hover:bg-zinc-900'
      : 'hover:border-amber-400 hover:shadow-[0_12px_28px_rgba(180,130,30,0.12)]',
    textMuted: darkMode ? 'text-zinc-400' : 'text-stone-600',
    textSubtle: darkMode ? 'text-zinc-500' : 'text-stone-500',
    navBg: darkMode
      ? 'bg-zinc-950/80 border-zinc-800/80'
      : 'bg-[#FDF8E7]/85 border-amber-200/80',
    gridPattern: darkMode ? 'bg-grid-pattern-dark' : 'bg-grid-pattern-light',
    inputBg: darkMode
      ? 'bg-zinc-950/80 border-zinc-800 text-zinc-100 placeholder-zinc-500 focus:border-emerald-500'
      : 'bg-[#FFFDF7] border-amber-200 text-stone-900 placeholder-stone-400 focus:border-emerald-600'
  };
};
const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <div className={`relative min-h-screen transition-colors duration-300 ${theme.bgMain} ${theme.gridPattern}`}>
      <CustomStyles />

      {/* Welcome Splash Screen with Cute Chime */}
      {showWelcome && (
        <WelcomeIntroOverlay
          darkMode={darkMode}
          onComplete={() => setShowWelcome(false)}
        />
      )}

      {/* Playful Floating Small Robo Stickers Layer in Both Light & Dark Modes */}
      <RoboStickersLayer darkMode={darkMode} cursorPos={cursorPos} />

      {/* ==================================================================== */}
      {/* AMBIENT CURSOR SPOTLIGHT EFFECT                                      */}
      {/* ==================================================================== */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(520px circle at ${cursorPos.x}px ${cursorPos.y}px, ${
            darkMode ? 'rgba(16, 185, 129, 0.06)' : 'rgba(245, 158, 11, 0.09)'
          }, transparent 75%)`
        }}
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      />

         {/* ==================================================================== */}
      {/* TOP SCROLL PROGRESS BAR                                              */}
      {/* ==================================================================== */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-transparent pointer-events-none"
      >
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 transition-[width] duration-150 ease-out shadow-[0_0_10px_rgba(16,185,129,0.6)]"
        />
      </div>

      {/* ==================================================================== */}
      {/* TOAST NOTIFICATION FOR EMAIL COPY                                    */}
      {/* ==================================================================== */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 pointer-events-none ${
          emailCopied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-emerald-500 text-zinc-950 font-medium text-sm shadow-lg shadow-emerald-500/25">
          <Check className="w-4 h-4 stroke-[2.5]" />
          <span>Email copied to clipboard!</span>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 1. STICKY NAVIGATION BAR                                             */}
      {/* ==================================================================== */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 animate-fade-in-down ${theme.navBg}`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <a
              href="#"
              className="flex items-center gap-2.5 group focus:outline-none"
              aria-label="Januka Chaudhary Home"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-zinc-950 font-bold text-base shadow-sm group-hover:scale-105 transition-transform">
                JC
              </div>
              <span className="font-semibold tracking-tight text-base sm:text-lg">
                Januka<span className={darkMode ? 'text-emerald-400' : 'text-emerald-700'}>.dev</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    darkMode
                      ? 'text-zinc-300 hover:text-emerald-400 hover:bg-zinc-900'
                      : 'text-stone-700 hover:text-emerald-700 hover:bg-amber-100/70'
                  }`}
                >
                  {link.label}
                </a>
              ))}

              <div
                className={`h-5 w-px mx-2 ${darkMode ? 'bg-zinc-800' : 'bg-amber-200'}`}
                aria-hidden="true"
              />

              {/* Theme Toggle Button */}
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                className={`p-2.5 rounded-xl border transition-all ${
                  darkMode
                    ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-emerald-400 hover:border-zinc-700'
                    : 'bg-[#FFFDF7] border-amber-200 text-stone-700 hover:text-emerald-700 hover:border-amber-300 shadow-xs'
                }`}
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </nav>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                className={`p-2.5 rounded-xl border transition-colors ${
                  darkMode
                    ? 'bg-zinc-900 border-zinc-800 text-zinc-300'
                    : 'bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
                className={`p-2.5 rounded-xl border transition-colors ${
                  darkMode
                    ? 'bg-zinc-900 border-zinc-800 text-zinc-200'
                    : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden border-b px-4 pt-2 pb-5 space-y-1.5 ${
              darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-slate-200'
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3.5 py-2.5 rounded-xl text-base font-medium transition-colors ${
                  darkMode
                    ? 'text-zinc-200 hover:bg-zinc-900 hover:text-emerald-400'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-emerald-600'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* ================================================================== */}
        {/* 2. HERO SECTION                                                    */}
        {/* ================================================================== */}
        <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
          {/* Ambient Background Glow Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full bg-gradient-to-tr from-emerald-500/20 via-cyan-500/15 to-transparent blur-3xl animate-pulse-glow"
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Hero Copy & Staggered Entrance CTAs */}
              <div className="lg:col-span-7 space-y-6">
                {/* Availability Pill */}
                <div
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border animate-slide-right stagger-1 ${
                    darkMode
                      ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  }`}
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Available for Frontend &amp; UI Engineering Roles</span>
                </div>

                {/* Primary Headline */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] animate-blur-reveal stagger-2">
                  <span
                    className={`bg-clip-text text-transparent animate-gradient-text ${
                      darkMode
                        ? 'bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400'
                        : 'bg-gradient-to-r from-emerald-700 via-teal-600 to-cyan-700'
                    }`}
                  >
                    Januka Chaudhary
                  </span>
                </h1>

                {/* Animated Rotating Roles Subtitle */}
                <div className="min-h-[2.25rem] sm:min-h-[2.75rem] flex items-center text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight animate-fade-in-up stagger-3">
                  <span
                    className={`bg-clip-text text-transparent ${
                      darkMode
                        ? 'bg-gradient-to-r from-cyan-400 to-emerald-400'
                        : 'bg-gradient-to-r from-amber-700 to-emerald-700'
                    }`}
                  >
                    {displayedRole}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`inline-block w-[3px] h-6 sm:h-7 ml-1 animate-cursor-blink rounded-full ${
                      darkMode ? 'bg-emerald-400' : 'bg-emerald-600'
                    }`}
                  />
                </div>

                {/* Value Statement */}
                <p
                  className={`text-base sm:text-lg max-w-xl leading-relaxed animate-fade-in-up stagger-3 ${theme.textMuted}`}
                >
                  Building fast, interactive web apps and visual experiences with React.js, JavaScript, Node.js, Python, and Figma.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2 animate-fade-in-up stagger-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-500 to-cyan-500 text-zinc-950 hover:from-emerald-400 hover:to-cyan-400 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span>Explore Projects</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#contact"
                    className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border transition-all hover:-translate-y-0.5 ${
                      darkMode
                        ? 'bg-zinc-900/90 border-zinc-800 text-zinc-100 hover:border-emerald-500/40 hover:bg-zinc-900'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-emerald-500 hover:bg-slate-50'
                    }`}
                  >
                    <Mail className="w-4 h-4 text-emerald-400" />
                    <span>Let&apos;s Collaborate</span>
                  </a>
                </div>

                {/* Quick Social Links */}
                <div className="flex items-center gap-4 pt-3 animate-fade-in-up stagger-5">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub Profile"
                    className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${theme.textMuted} ${
                      darkMode ? 'hover:text-emerald-400' : 'hover:text-emerald-700'
                    }`}
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <span className={theme.textSubtle}>•</span>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn Profile"
                    className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${theme.textMuted} ${
                      darkMode ? 'hover:text-cyan-400' : 'hover:text-cyan-700'
                    }`}
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <span className={theme.textSubtle}>•</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${theme.textMuted} ${
                      darkMode ? 'hover:text-emerald-400' : 'hover:text-emerald-700'
                    }`}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Profile Photo + Developer Code Card */}
              <div className="lg:col-span-5 animate-scale-in stagger-3 space-y-6">
                {/* Profile Photo Frame with Rotating Gradient Halo & Live Photo Uploader */}
                <div className="flex flex-col items-center">
                  <div className="relative group">
                    {/* Animated Rotating Gradient Ring */}
                    <div
                      aria-hidden="true"
                      className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-emerald-400 via-cyan-400 to-teal-500 opacity-80 blur-sm group-hover:opacity-100 transition-opacity animate-spin-slow"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -inset-1 rounded-full bg-gradient-to-tr from-emerald-400 via-cyan-400 to-teal-500 animate-spin-slow"
                    />

                    {/* Circular Portrait Container */}
                    <div
                      className={`relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 shadow-2xl ${
                        darkMode ? 'border-zinc-950 bg-zinc-900' : 'border-white bg-slate-100'
                      }`}
                    >
                      {profilePhoto ? (
                        <img
                          src={profilePhoto}
                          alt="Januka Chaudhary Portrait"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <DefaultDeveloperAvatar />
                      )}

                      {/* Hover Overlay to Upload Your Own Photo */}
                      <button
                        type="button"
                        onClick={() => photoInputRef.current?.click()}
                        className="absolute inset-0 bg-zinc-950/65 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-1.5 text-white text-xs font-semibold cursor-pointer"
                        aria-label="Upload your profile photo"
                      >
                        <Camera className="w-5 h-5 text-emerald-400" />
                        <span>{profilePhoto ? 'Change Photo' : 'Add Your Photo'}</span>
                      </button>
                    </div>

                    {/* Floating Role Pill Badge (Top-Right) */}
                    <div
                      className={`absolute -top-2 -right-4 px-3 py-1.5 rounded-full text-xs font-semibold border shadow-lg backdrop-blur-md animate-float-slow ${
                        darkMode
                          ? 'bg-zinc-900/90 border-emerald-500/40 text-emerald-300'
                          : 'bg-white/95 border-emerald-300 text-emerald-700'
                      }`}
                    >
                      ⚡ React &amp; Python
                    </div>

                    {/* Floating Design Pill Badge (Bottom-Left) */}
                    <div
                      style={{ animationDelay: '1.8s' }}
                      className={`absolute -bottom-2 -left-4 px-3 py-1.5 rounded-full text-xs font-semibold border shadow-lg backdrop-blur-md animate-float-slow ${
                        darkMode
                          ? 'bg-zinc-900/90 border-cyan-500/40 text-cyan-300'
                          : 'bg-white/95 border-cyan-300 text-cyan-700'
                      }`}
                    >
                      🎬 Design &amp; Video
                    </div>
                  </div>

                  {/* Subtle Photo Action Controls */}
                  <div className="flex items-center gap-2 mt-4">
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                        darkMode
                          ? 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-400'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-emerald-600'
                      }`}
                    >
                      <Camera className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{profilePhoto ? 'Replace Portrait' : 'Upload Your Photo'}</span>
                    </button>

                    {profilePhoto && (
                      <button
                        type="button"
                        onClick={() => setProfilePhoto(null)}
                        title="Reset to illustrated avatar"
                        className={`p-1.5 rounded-full border transition-colors ${
                          darkMode
                            ? 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-rose-400'
                            : 'bg-white border-slate-200 text-slate-500 hover:text-rose-600'
                        }`}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Interactive Tilt + Spotlight Developer Profile Card */}
                <InteractiveTiltCard darkMode={darkMode}>
                  <div
                    className={`shimmer-card rounded-2xl border p-5 sm:p-6 backdrop-blur-md shadow-2xl transition-colors duration-300 ${
                      darkMode
                        ? 'bg-zinc-900/85 border-zinc-800 shadow-black/50 hover:border-emerald-500/35'
                        : 'bg-[#18181b] border-amber-300/70 text-zinc-100 shadow-[0_14px_34px_rgba(180,130,30,0.16)] hover:border-amber-400'
                    }`}
                  >
                    {/* Window Header */}
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800/80">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                        <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                        <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-xs font-mono text-zinc-400">
                        DeveloperProfile.jsx
                      </span>
                    </div>

                    {/* Clean Syntax-Highlighted Code Block with Live Typing */}
                    <pre className="text-xs sm:text-sm font-mono leading-relaxed overflow-x-auto">
                      <code>
                        <span className="text-cyan-400">const</span>{' '}
                        <span className="text-emerald-400">creator</span> = {'{\n'}
                        {'  '}name: <span className="text-amber-300">&apos;Januka Chaudhary&apos;</span>,{'\n'}
                        {'  '}code: [<span className="text-amber-300">&apos;React.js&apos;</span>,{' '}
                        <span className="text-amber-300">&apos;JS&apos;</span>,{' '}
                        <span className="text-amber-300">&apos;Node&apos;</span>,{' '}
                        <span className="text-amber-300">&apos;Python&apos;</span>],{'\n'}
                        {'  '}creative: [<span className="text-amber-300">&apos;Figma&apos;</span>,{' '}
                        <span className="text-amber-300">&apos;Photoshop&apos;</span>,{' '}
                        <span className="text-amber-300">&apos;Video&apos;</span>],{'\n'}
                        {'  '}status:{' '}
                        <span className="text-emerald-300">{typedStatus}</span>
                        <span
                          aria-hidden="true"
                          className="inline-block w-2 h-4 ml-0.5 align-middle bg-emerald-400 animate-cursor-blink"
                        />
                        {'\n}'}
                      </code>
                    </pre>

                    {/* Mini UI Metrics Footer */}
                    <div className="grid grid-cols-3 gap-2.5 mt-5 pt-4 border-t border-zinc-800/80 text-center">
                      <div className="p-2.5 rounded-xl bg-zinc-950/80">
                        <div className="text-base sm:text-lg font-bold text-emerald-400">100%</div>
                        <div className="text-[11px] text-zinc-400">Responsive</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-zinc-950/80">
                        <div className="text-base sm:text-lg font-bold text-cyan-400">Clean</div>
                        <div className="text-[11px] text-zinc-400">Architecture</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-zinc-950/80">
                        <div className="text-base sm:text-lg font-bold text-teal-400">UI/UX</div>
                        <div className="text-[11px] text-zinc-400">Precision</div>
                      </div>
                    </div>
                  </div>
                </InteractiveTiltCard>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* 3. FEATURED PROJECTS SECTION                                       */}
        {/* ================================================================== */}
        <section id="projects" className="py-20 sm:py-24 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Heading & Filter Controls */}
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Selected Work</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Featured Projects
                </h2>
              </div>

              {/* Category Filter Pills */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className={`inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl border ${
                  darkMode ? 'bg-zinc-900/90 border-zinc-800' : 'bg-slate-100 border-slate-200'
                }`}
              >
                {filterCategories.map((category) => {
                  const isActive = activeFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(category)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-emerald-500 text-zinc-950 shadow-sm font-semibold scale-[1.02]'
                          : darkMode
                          ? 'text-zinc-400 hover:text-zinc-100'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* Projects Grid */}
            <div key={activeFilter} className="grid md:grid-cols-2 gap-7">
              {filteredProjects.map((project, index) => (
                <Reveal
                  key={project.id}
                  delay={index * 110}
                  className="h-full"
                >
                  <InteractiveTiltCard darkMode={darkMode} className="h-full">
                    <article
                      className={`shimmer-card group h-full rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${theme.bgSurface} ${theme.bgCardHover}`}
                    >
                    <div>
                      {/* Visual Preview Banner */}
                      <div
                        className={`relative h-48 p-6 flex flex-col justify-between bg-gradient-to-br ${project.accentGradient} border-b ${
                          darkMode ? 'border-zinc-800/80' : 'border-slate-200/80'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold border ${project.badgeColor}`}
                          >
                            {project.category}
                          </span>
                          <span
                            className={`text-xs font-mono px-2.5 py-1 rounded-md backdrop-blur-sm ${
                              darkMode ? 'bg-zinc-950/60 text-zinc-300' : 'bg-white/80 text-slate-700'
                            }`}
                          >
                            {project.metrics}
                          </span>
                        </div>

                        {/* Stylized UI Wireframe Preview */}
                        <div
                          className={`mt-4 rounded-xl border p-3.5 backdrop-blur-md transition-transform duration-300 group-hover:scale-[1.02] ${
                            darkMode
                              ? 'bg-zinc-950/75 border-zinc-800/90'
                              : 'bg-white/90 border-slate-200/90'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-2.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <div className="h-2 w-24 rounded bg-emerald-400/30" />
                            <div className="ml-auto h-2 w-12 rounded bg-cyan-400/30" />
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/20" />
                            <div className="h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/20" />
                            <div className="h-8 rounded-lg bg-teal-500/15 border border-teal-500/20" />
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6 space-y-4">
                        <div>
                          <h3 className="text-xl font-bold group-hover:text-emerald-400 transition-colors">
                            {project.title}
                          </h3>
                          <p className={`text-sm mt-1 leading-relaxed ${theme.textMuted}`}>
                            {project.tagline}
                          </p>
                        </div>

                        {/* Tech Stack Badges */}
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((item) => (
                            <span
                              key={item}
                              className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                                darkMode
                                  ? 'bg-zinc-800/70 border-zinc-700/70 text-zinc-300'
                                  : 'bg-slate-100 border-slate-200 text-slate-700'
                              }`}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div
                      className={`px-6 py-4 border-t flex items-center justify-between gap-3 ${
                        darkMode ? 'border-zinc-800/80 bg-zinc-900/40' : 'border-slate-100 bg-slate-50/50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Case Study</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Source code for ${project.title}`}
                          className={`p-2 rounded-lg border transition-colors ${
                            darkMode
                              ? 'border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700'
                              : 'border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                          }`}
                        >
                          <FolderGit2 className="w-4 h-4" />
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Live demo for ${project.title}`}
                          className={`p-2 rounded-lg border transition-colors ${
                            darkMode
                              ? 'border-zinc-800 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/40'
                              : 'border-slate-200 text-slate-600 hover:text-cyan-600 hover:border-cyan-400'
                          }`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                  </InteractiveTiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

              {/* ================================================================== */}
        {/* 4. TECH STACK & SKILLS SECTION                                     */}
        {/* ================================================================== */}
        <section id="skills" className="py-16 sm:py-20 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="mb-10">
              <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-semibold tracking-wider uppercase mb-1.5">
                <Layers className="w-3.5 h-3.5" />
                <span>Toolkit</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Tech Stack
              </h2>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-6">
              {SKILL_CATEGORIES.map((group, idx) => {
                const IconComponent = group.icon;
                return (
                  <Reveal key={group.title} delay={idx * 100} className="h-full">
                    <div
                      className={`h-full rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${theme.bgSurface} ${theme.bgCardHover}`}
                    >
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-lg">{group.title}</h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-transform duration-200 hover:-translate-y-0.5 ${
                              darkMode
                                ? 'bg-zinc-950/70 border-zinc-800 text-zinc-200 hover:border-emerald-500/40'
                                : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-emerald-400'
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* 5. ABOUT & JOURNEY SECTION                                         */}
        {/* ================================================================== */}
        <section id="about" className="py-16 sm:py-20 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Concise Bio */}
              <Reveal direction="right" className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>About</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Design Precision Meets Clean Code
                </h2>
                <p className={`text-base leading-relaxed ${theme.textMuted}`}>
                  Combining full-stack coding (React.js, Node.js, Python) with graphic design, Photoshop, Figma, and video editing to ship complete digital experiences.
                </p>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <span
                    className={`px-3.5 py-2 rounded-xl border text-xs font-semibold ${
                      darkMode ? 'bg-zinc-900/70 border-zinc-800 text-emerald-400' : 'bg-white border-slate-200 text-emerald-700'
                    }`}
                  >
                    ⚡ React.js, Node &amp; Python
                  </span>
                  <span
                    className={`px-3.5 py-2 rounded-xl border text-xs font-semibold ${
                      darkMode ? 'bg-zinc-900/70 border-zinc-800 text-cyan-400' : 'bg-white border-slate-200 text-cyan-700'
                    }`}
                  >
                    🎬 Graphic Design &amp; Video
                  </span>
                </div>
              </Reveal>

              {/* Right Column: Compact Milestones */}
              <Reveal direction="left" delay={120} className="lg:col-span-7">
                <div className={`rounded-2xl border p-6 space-y-5 ${theme.bgSurface}`}>
                  <div className="space-y-5 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-emerald-500 before:via-cyan-500 before:to-transparent">
                    {/* Item 1 */}
                    <div className="relative pl-11 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <div className="absolute left-0 top-0.5 w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base">Web Development &amp; Scripting</h4>
                        <p className={`text-xs ${theme.textMuted}`}>React.js, JavaScript, HTML, Node.js &amp; Python</p>
                      </div>
                      <span className="text-xs font-mono text-emerald-400 shrink-0">Present</span>
                    </div>

                    {/* Item 2 */}
                    <div className="relative pl-11 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <div className="absolute left-0 top-0.5 w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base">UI/UX, Graphic Design &amp; Video Editing</h4>
                        <p className={`text-xs ${theme.textMuted}`}>Figma prototypes, Adobe Photoshop visuals &amp; video edits</p>
                      </div>
                      <span className="text-xs font-mono text-cyan-400 shrink-0">Creative</span>
                    </div>

                    {/* Item 3 */}
                    <div className="relative pl-11 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <div className="absolute left-0 top-0.5 w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-400">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base">Bachelor&apos;s in Information Technology</h4>
                        <p className={`text-xs ${theme.textMuted}`}>Web engineering, MySQL &amp; UI/UX fundamentals</p>
                      </div>
                      <span className="text-xs font-mono text-teal-400 shrink-0">Education</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* 6. CONTACT SECTION                                                 */}
        {/* ================================================================== */}
        <section id="contact" className="py-16 sm:py-20 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal direction="scale">
              <div className={`rounded-3xl border p-6 sm:p-10 ${theme.bgSurface}`}>
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Direct Contact & One-Click Copy */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
                        <Mail className="w-3.5 h-3.5" />
                        <span>Contact</span>
                      </div>
                      <h2 className="text-3xl font-bold tracking-tight">
                        Let&apos;s Work Together
                      </h2>
                      <p className={`text-sm ${theme.textMuted}`}>
                        Open to frontend roles and freelance UI builds.
                      </p>
                    </div>

                    {/* One-Click Email Copy Box */}
                    <div
                      className={`p-4 rounded-2xl border space-y-3 ${
                        darkMode
                          ? 'bg-zinc-950/80 border-zinc-800'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <span className={`text-xs font-medium uppercase tracking-wider ${theme.textSubtle}`}>
                        Direct Email
                      </span>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-mono font-medium truncate">
                          {contactEmail}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-colors shrink-0"
                        >
                          {emailCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Email</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Social Links */}
                    <div className="space-y-2.5">
                      <p className={`text-xs font-medium uppercase tracking-wider ${theme.textSubtle}`}>
                        Connect Online
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href="https://github.com"
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                            darkMode
                              ? 'bg-zinc-950/60 border-zinc-800 hover:border-emerald-500/40 hover:text-emerald-400'
                              : 'bg-white border-slate-200 hover:border-emerald-500 hover:text-emerald-600'
                          }`}
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>GitHub</span>
                        </a>
                        <a
                          href="https://linkedin.com"
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                            darkMode
                              ? 'bg-zinc-950/60 border-zinc-800 hover:border-cyan-500/40 hover:text-cyan-400'
                              : 'bg-white border-slate-200 hover:border-cyan-500 hover:text-cyan-600'
                          }`}
                        >
                          <LinkedinIcon className="w-4 h-4" />
                          <span>LinkedIn</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Interactive Contact Form */}
                  <div className="lg:col-span-7">
                    <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
                      {formSubmitted && (
                        <div
                          role="alert"
                          className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2.5"
                        >
                          <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                          <span>
                            Thank you! Your message has been sent. I&apos;ll get back to you shortly.
                          </span>
                        </div>
                      )}

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                            Your Name <span className="text-emerald-400">*</span>
                          </label>
                          <input
                            id="name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g., Aarav Sharma"
                            className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${theme.inputBg}`}
                          />
                          {formErrors.name && (
                            <p className="text-xs text-rose-400 mt-1.5">{formErrors.name}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                            Email Address <span className="text-emerald-400">*</span>
                          </label>
                          <input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="you@example.com"
                            className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${theme.inputBg}`}
                          />
                          {formErrors.email && (
                            <p className="text-xs text-rose-400 mt-1.5">{formErrors.email}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium mb-1.5">
                          Subject
                        </label>
                        <input
                          id="subject"
                          type="text"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          placeholder="Frontend Role / Project Inquiry"
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors ${theme.inputBg}`}
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                          Message <span className="text-emerald-400">*</span>
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Tell me about your team, timeline, or project goals..."
                          className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors resize-none ${theme.inputBg}`}
                        />
                        {formErrors.message && (
                          <p className="text-xs text-rose-400 mt-1.5">{formErrors.message}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-500 to-cyan-500 text-zinc-950 hover:from-emerald-400 hover:to-cyan-400 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

            {/* ==================================================================== */}
      {/* 7. FOOTER & BACK-TO-TOP BUTTON                                       */}
      {/* ==================================================================== */}
      <footer
        className={`border-t py-8 transition-colors ${
          darkMode ? 'border-zinc-800/80 bg-zinc-950/90' : 'border-amber-200/80 bg-[#FAF2D6]/85'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-sm">
            <span className="font-semibold">Januka Chaudhary</span>
            <span className={theme.textSubtle}>•</span>
            <span className={theme.textMuted}>
              © {new Date().getFullYear()} Built with React &amp; Tailwind CSS
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold transition-all ${
              darkMode
                ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-400'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600'
            }`}
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>

      {/* Floating Quick Back-to-Top Button on Scroll */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Quick scroll to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition-all hover:-translate-y-0.5"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      )}

            {/* ==================================================================== */}
      {/* INTERACTIVE PROJECT CASE STUDY MODAL                                 */}
      {/* ==================================================================== */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in-up"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className={`relative w-full max-w-2xl rounded-2xl border p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto ${
              darkMode ? 'bg-zinc-900 border-zinc-800 text-zinc-100' : 'bg-white border-slate-200 text-slate-900'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-800/70">
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border mb-2 ${selectedProject.badgeColor}`}
                >
                  {selectedProject.category}
                </span>
                <h3 id="modal-project-title" className="text-2xl font-bold">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className={`p-2 rounded-xl border transition-colors ${
                  darkMode
                    ? 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5 py-5">
              <p className={`text-sm sm:text-base leading-relaxed ${theme.textMuted}`}>
                {selectedProject.tagline}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div
                  className={`p-4 rounded-xl border ${
                    darkMode ? 'bg-zinc-950/70 border-zinc-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1.5">
                    The Challenge
                  </h4>
                  <p className={`text-xs sm:text-sm leading-relaxed ${theme.textMuted}`}>
                    {selectedProject.problem}
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    darkMode ? 'bg-zinc-950/70 border-zinc-800' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
                    The Architecture
                  </h4>
                  <p className={`text-xs sm:text-sm leading-relaxed ${theme.textMuted}`}>
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold mb-2.5">Key Engineering Highlights</h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((point, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className={theme.textMuted}>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold mb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                        darkMode
                          ? 'bg-zinc-800 border-zinc-700 text-zinc-200'
                          : 'bg-slate-100 border-slate-200 text-slate-800'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-zinc-800/70">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                  darkMode
                    ? 'bg-zinc-800 border-zinc-700 text-zinc-100 hover:bg-zinc-700'
                    : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
                }`}
              >
                <GithubIcon className="w-4 h-4" />
                <span>View Source</span>
              </a>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-emerald-500 to-cyan-500 text-zinc-950 hover:from-emerald-400 hover:to-cyan-400 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Live Demo</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );