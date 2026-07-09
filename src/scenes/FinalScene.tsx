import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Vignette } from '../components/Sky';
import { modernFontStack, palette } from '../constants';

const Student: React.FC<{ x: number; delay: number }> = ({ x, delay }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin((frame - delay) / 16) * 2;
  return (
    <div style={{ position: 'absolute', bottom: 130, left: x, transform: `translateY(${bob}px)` }}>
      <svg width="90" height="180" viewBox="0 0 90 180">
        <circle cx="45" cy="30" r="20" fill="#3a2417" />
        <path d="M15 56 Q45 44 75 56 L80 168 Q45 182 10 168 Z" fill="#334155" />
        <rect x="26" y="78" width="38" height="50" fill="#0ea5e9" opacity={0.45} />
      </svg>
    </div>
  );
};

const Bench: React.FC<{ x: number }> = ({ x }) => (
  <div style={{ position: 'absolute', bottom: 90, left: x }}>
    <svg width="280" height="120" viewBox="0 0 280 120">
      <rect x="0" y="26" width="280" height="20" rx="4" fill="#334155" />
      <rect x="14" y="46" width="14" height="64" fill="#1e293b" />
      <rect x="252" y="46" width="14" height="64" fill="#1e293b" />
      {/* beaker on bench */}
      <path d="M110 4 H160 L152 24 H118 Z" fill="none" stroke={palette.modernAccent} strokeWidth="2" />
      <rect x="120" y="14" width="30" height="10" fill={palette.modernAccent} opacity={0.55} />
      {/* graduated cylinder */}
      <rect x="180" y="0" width="16" height="26" fill="none" stroke={palette.modernAccent} strokeWidth="2" />
      <rect x="180" y="12" width="16" height="14" fill={palette.modernAccent2} opacity={0.55} />
    </svg>
  </div>
);

const BackWall: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div style={{ position: 'absolute', top: 70, left: '50%', transform: 'translateX(-50%)', opacity }}>
    <svg width="1000" height="380" viewBox="0 0 1000 380">
      {/* smartboard frame */}
      <rect x="0" y="0" width="1000" height="320" rx="16" fill="#0b1220" stroke={palette.modernAccent} strokeWidth="4" />
      <rect x="16" y="16" width="968" height="288" rx="8" fill="url(#boardGrad)" />
      <defs>
        <linearGradient id="boardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f2744" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
      </defs>
      {/* faint grid on board */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`v${i}`} x1={16 + i * 121} y1="16" x2={16 + i * 121} y2="304" stroke="rgba(56,189,248,0.15)" strokeWidth="1" />
      ))}
      {/* clock icon */}
      <circle cx="260" cy="160" r="70" fill="none" stroke={palette.modernAccent} strokeWidth="4" />
      <line x1="260" y1="160" x2="260" y2="115" stroke={palette.modernAccent2} strokeWidth="5" />
      <line x1="260" y1="160" x2="295" y2="175" stroke={palette.modernAccent2} strokeWidth="5" />
      {/* graduated cylinder icon */}
      <rect x="680" y="70" width="80" height="170" rx="6" fill="none" stroke={palette.modernAccent} strokeWidth="4" />
      <rect x="680" y="150" width="80" height="90" fill={palette.modernAccent2} opacity={0.5} />
      <text x="500" y="290" textAnchor="middle" fontSize="26" fill={palette.modernAccent2} fontFamily="monospace" letterSpacing="2">
        100% ACCURATE
      </text>
    </svg>
  </div>
);

export const FinalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 100], [1.18, 1], { extrapolateRight: 'clamp' });
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${palette.modernBg1}, #10203a)` }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, opacity }}>
        {/* ceiling light glow */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 1400,
            height: 200,
            background: 'linear-gradient(180deg, rgba(125,211,252,0.3), rgba(125,211,252,0))',
            filter: 'blur(40px)',
          }}
        />

        <BackWall opacity={1} />

        {/* floor */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 300,
            background: 'linear-gradient(180deg, rgba(15,39,68,0.4), rgba(2,6,23,0.9))',
          }}
        />

        <Bench x={180} />
        <Bench x={800} />
        <Bench x={1420} />

        <Student x={260} delay={0} />
        <Student x={880} delay={10} />
        <Student x={1500} delay={20} />

        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 40,
            textAlign: 'center',
            fontFamily: modernFontStack,
            fontSize: 34,
            fontWeight: 600,
            color: palette.modernAccent2,
            letterSpacing: 2,
            textShadow: '0 0 16px rgba(34,211,238,0.6)',
          }}
        >
          Confident. Accurate. Reliable.
        </div>
      </div>
      <Vignette opacity={0.35} />
    </AbsoluteFill>
  );
};
