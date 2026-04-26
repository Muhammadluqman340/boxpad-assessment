'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
const HexInboxIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" />
  </svg>
);
const HexContactIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
  </svg>
);
const HexAIIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const HexWorkflowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <circle cx="12" cy="5" r="3" /><circle cx="5" cy="19" r="3" /><circle cx="19" cy="19" r="3" />
    <line x1="12" y1="8" x2="5.5" y2="16.5" /><line x1="12" y1="8" x2="18.5" y2="16.5" />
  </svg>
);
const HexCampaignIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);
const HexSettingsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
  </svg>
);

function HexCell({
  icon,
  isSelected,
  isActive,
  onClick,
  style,
  animating,
}: {
  icon: React.ReactNode;
  isSelected: boolean;
  isActive: boolean;
  onClick: () => void;
  style?: React.CSSProperties;
  animating?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      style={style}
      className={`
        absolute flex flex-col items-center justify-center gap-1 cursor-pointer select-none
        transition-all duration-500
        ${animating ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}
      `}
    >
      <div className={`
        relative w-14 h-14 flex items-center justify-center
        transition-all duration-300
        ${isSelected
          ? 'drop-shadow-[0_0_12px_rgba(59,130,246,0.9)]'
          : 'hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]'
        }
      `}>
        <svg viewBox="0 0 56 56" className="absolute inset-0 w-full h-full" fill="none">
          <polygon
            points="28,2 52,15 52,41 28,54 4,41 4,15"
            stroke={isSelected ? '#60a5fa' : '#e6e6e6ff'}
            strokeWidth={isSelected ? '2' : '1.5'}
            fill="#000000"
          />
        </svg>
        {isSelected && (
          <svg viewBox="0 0 56 56" className="absolute inset-0 w-full h-full animate-spin-slow" fill="none">
            <polygon
              points="28,2 52,15 52,41 28,54 4,41 4,15"
              stroke="url(#hexBorderGrad)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="8 4"
            />
            <defs>
              <linearGradient id="hexBorderGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0" />
                <stop offset="50%" stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        )}
        <span className={`relative z-10 ${isSelected ? 'text-blue-300' : 'text-blue-400'}`}>
          {icon}
        </span>
      </div>
    </div>
  );
}

function GlowRings() {
  return (
    <div className="absolute inset-0 flex items-start justify-center pointer-events-none">
      {/* Glow blobs */}
      <div className="absolute w-[180px] h-[180px] rounded-full bg-blue-600/10 blur-3xl animate-pulse-slow" />
      <div className="absolute w-[80px] h-[80px] rounded-full bg-blue-500/15 blur-2xl animate-pulse-slow" style={{ animationDelay: '1s' }} />

      {/* Rings */}
      <svg className="absolute w-[180px] h-[180px] animate-spin-very-slow" viewBox="0 0 420 420" fill="none">
        <circle cx="210" cy="210" r="200" stroke="url(#ringGrad1)" strokeWidth="1" strokeDasharray="40 20" opacity="0.6" />
        <defs>
          <linearGradient id="ringGrad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="40%" stopColor="#60a5fa" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#a78bfa" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <svg className="absolute w-[240px] h-[240px] animate-spin-reverse-slow" viewBox="0 0 340 340" fill="none">
        <circle cx="170" cy="170" r="160" stroke="url(#ringGrad2)" strokeWidth="1.5" strokeDasharray="60 30" opacity="0.5" />
        <defs>
          <linearGradient id="ringGrad2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <svg className="absolute w-[200px] h-[200px] animate-spin-slow" viewBox="0 0 260 260" fill="none">
        <circle cx="130" cy="130" r="120" stroke="url(#ringGrad3)" strokeWidth="1" strokeDasharray="20 15" opacity="0.7" />
        <defs>
          <linearGradient id="ringGrad3" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="1" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Solid rings */}
      <div className="absolute w-[140px] h-[140px] rounded-full border border-blue-500/20" />
      <div className="absolute w-[200px] h-[200px] rounded-full border border-blue-400/10" />
      <div className="absolute w-[260px] h-[260px] rounded-full border border-blue-300/10" />
    </div>
  );
}
function CenterCluster() {
  return (
    <div className="absolute left-1/2 top-[18%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
      {/* Rings */}
      <div className="absolute w-20 h-20 rounded-full border-2 border-blue-400/40 animate-ping-slow" />
      <div className="absolute w-16 h-16 rounded-full border border-blue-500/30" />

      {/* Avatars */}
      <div className="relative flex items-center">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 border-2 border-[#0a1628] flex items-center justify-center text-white text-xs font-bold z-30 -mr-2 shadow-lg shadow-blue-500/40">
          O
        </div>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-red-500 border-2 border-[#0a1628] flex items-center justify-center text-white text-xs font-bold z-20 -mr-2 shadow-lg shadow-orange-500/40">
          M
        </div>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-red-500 to-rose-600 border-2 border-[#0a1628] flex items-center justify-center text-white text-xs font-bold z-10 shadow-lg shadow-red-500/40">
          R
        </div>
      </div>
    </div>
  );
}

//  Dashboard preview skeleton 
function DashboardPreview() {
  return (
    <div className="w-full max-w-6xl mx-auto rounded-t-xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10">
      <Image
        src="/Inbox Dashboard-1.png"
        alt="Inbox Dashboard Preview"
        width={1200}
        height={665}
        className="w-[1200px] h-auto  object-cover"
        priority
      />
    </div>
  );
}
/* ─── Main SplashScreen ───────────────────────────────────────── */
const ICONS = [
{ 
  id: 'inbox',
  icon: <img src="/ai-icon.png" alt="Inbox Icon" style={{ width: 24, height: 24 }} />,
  pos: { top: '30%', left: '20%' }
},
  { id: 'contacts',  label: 'Contacts',    icon: <HexContactIcon />,  pos: { top: '15%', left: '30%' } },
  { id: 'ai',        label: 'Ai Employees',icon: <HexAIIcon />,       pos: { top: '15%', right: '20%' } },
  { id: 'workflows', label: 'Workflows',   icon: <HexWorkflowIcon />, pos: { top: '30%', right: '30%' } },
  { id: 'campaigns', label: 'Campaigns',   icon: <HexCampaignIcon />, pos: { top: '45%', right: '20%' } },
  { id: 'settings',  label: 'Settings',    icon: <HexSettingsIcon />, pos: { top: '45%', left: '30%' } },
];

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [phase, setPhase] = useState<'idle' | 'loading' | 'animating' | 'done'>('idle');
  const [animatingId, setAnimatingId] = useState<string | null>(null);
  const [dots, setDots] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Animated dots
  useEffect(() => {
    if (phase !== 'loading') return;
    const iv = setInterval(() => setDots(d => d.length >= 3 ? '' : d + '.'), 400);
    return () => clearInterval(iv);
  }, [phase]);

  // Auto-select
  useEffect(() => {
    timerRef.current = setTimeout(() => handleSelect('inbox'), 600);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  const handleSelect = (id: string) => {
    if (phase === 'animating' || phase === 'done') return;
    setSelectedId(id);
    setPhase('loading');
    setTimeout(() => {
      setPhase('animating');
      setAnimatingId(id);
      setTimeout(() => {
        setPhase('done');
        setTimeout(onComplete, 600);
      }, 800);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center overflow-hidden bg-[#060e1f]">
      <div className="absolute inset-0 bg-gradient-radial from-blue-900/40 via-[#060e1f] to-[#060e1f]" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/8 rounded-full blur-[100px]" />
      <GlowRings />
      <CenterCluster />
      {ICONS.map(item => (
        <HexCell
          key={item.id}
          icon={item.icon}
          // label={item.label}
          isSelected={selectedId === item.id}
          isActive={phase === 'loading' && selectedId === item.id}
          onClick={() => handleSelect(item.id)}
          style={item.pos}
          animating={animatingId === item.id}
        />
      ))}
      <div
        className={`
          absolute top-[40%] left-1/2 -translate-x-1/2 text-center transition-all duration-500
          ${phase === 'animating' || phase === 'done' ? 'opacity-0 translate-y-4' : 'opacity-100'}
        `}
      >
        <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">
          {phase === 'loading' ? `Extracting Information${dots}` : 'Extracting Information...'}
        </h2>
        <p className="text-sm text-blue-300/70 max-w-xs leading-relaxed">
          We are extracting information from the above honey combs to your system
        </p>

        {phase === 'loading' && (
          <div className="mt-4 w-48 mx-auto h-0.5 bg-blue-900 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full animate-loading-bar" />
          </div>
        )}
      </div>
      <div
        className={`
          absolute bottom-0 left-0 right-0 px-4 transition-all duration-700
          ${phase === 'done' ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-70'}
        `}
      >
        <DashboardPreview />
      </div>

      {/* Full fade-out overlay */}
      <div
        className={`
          absolute inset-0 bg-white pointer-events-none transition-opacity duration-700
          ${phase === 'done' ? 'opacity-100' : 'opacity-0'}
        `}
      />
    </div>
  );
};
