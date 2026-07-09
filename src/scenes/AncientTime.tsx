import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Sky, Vignette, FilmGrain } from '../components/Sky';
import { fontStack, palette } from '../constants';

const SceneLabel: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const frame = useCurrentFrame();
  const local = frame - delay;
  const opacity = interpolate(local, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const y = interpolate(local, [0, 15], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        top: 64,
        left: 0,
        right: 0,
        textAlign: 'center',
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          display: 'inline-block',
          fontFamily: fontStack,
          fontSize: 46,
          fontWeight: 700,
          color: palette.textLight,
          padding: '10px 34px',
          borderTop: `2px solid ${palette.parchment}`,
          borderBottom: `2px solid ${palette.parchment}`,
          letterSpacing: 2,
          textShadow: '0 4px 20px rgba(0,0,0,0.6)',
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Sundial: React.FC<{ frame: number }> = ({ frame }) => {
  // Shadow sweeps like a real gnomon shadow across the dial through the scene
  const angle = interpolate(frame, [0, 150], [-55, 55], { extrapolateRight: 'clamp' });
  return (
    <svg width="320" height="320" viewBox="0 0 320 320">
      <ellipse cx="160" cy="230" rx="150" ry="18" fill="rgba(0,0,0,0.25)" />
      <circle cx="160" cy="190" r="140" fill="#c9a86b" stroke="#8a6a3a" strokeWidth="8" />
      <circle cx="160" cy="190" r="118" fill="none" stroke="#8a6a3a" strokeWidth="2" opacity={0.6} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const x1 = 160 + Math.sin(a) * 100;
        const y1 = 190 - Math.cos(a) * 100;
        const x2 = 160 + Math.sin(a) * 118;
        const y2 = 190 - Math.cos(a) * 118;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5c431f" strokeWidth="3" />;
      })}
      {/* gnomon */}
      <polygon points="160,190 130,90 190,90" fill="#4a3520" stroke="#2c1f10" strokeWidth="2" />
      {/* shadow, rotated around center */}
      <g transform={`rotate(${angle} 160 190)`}>
        <polygon points="160,190 150,70 170,70" fill="rgba(20,15,10,0.55)" />
      </g>
    </svg>
  );
};

const WaterClock: React.FC<{ frame: number }> = ({ frame }) => {
  const level = interpolate(frame, [0, 150], [95, 25], { extrapolateRight: 'clamp' });
  const dripCycle = frame % 20;
  const dripY = interpolate(dripCycle, [0, 20], [0, 70]);
  const dripOpacity = dripCycle < 18 ? 1 : 0;

  return (
    <svg width="260" height="340" viewBox="0 0 260 340">
      {/* upper vessel */}
      <path d="M60 20 H200 L185 140 H75 Z" fill="#b5652d" stroke="#7a441c" strokeWidth="5" />
      <rect x="118" y="140" width="24" height="14" fill="#7a441c" />
      {/* drip */}
      <circle cx="130" cy={160 + dripY} r="5" fill="#8fd3ff" opacity={dripOpacity} />
      {/* lower vessel */}
      <path d="M40 170 H220 L200 320 H60 Z" fill="#8a4a1e" stroke="#5c3115" strokeWidth="5" />
      <clipPath id="waterClip">
        <path d="M45 175 H215 L197 315 H63 Z" />
      </clipPath>
      <rect
        x="45"
        y={315 - (315 - 175) * (level / 100)}
        width="170"
        height={(315 - 175) * (level / 100)}
        fill="#5db8e8"
        opacity={0.85}
        clipPath="url(#waterClip)"
      />
      {/* scale marks */}
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1="205" y1={185 + i * 28} x2="215" y2={185 + i * 28} stroke="#f1e2c2" strokeWidth="2" />
      ))}
    </svg>
  );
};

const Hourglass: React.FC<{ frame: number }> = ({ frame }) => {
  const sandTop = interpolate(frame, [0, 150], [90, 5], { extrapolateRight: 'clamp' });
  const sandBottom = interpolate(frame, [0, 150], [5, 85], { extrapolateRight: 'clamp' });
  return (
    <svg width="220" height="340" viewBox="0 0 220 340">
      <path
        d="M30 20 H190 V60 L120 160 L190 260 V300 H30 V260 L100 160 L30 60 Z"
        fill="none"
        stroke="#caa25a"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <rect x="10" y="8" width="200" height="14" rx="6" fill="#6b4226" />
      <rect x="10" y="318" width="200" height="14" rx="6" fill="#6b4226" />
      {/* top sand */}
      <clipPath id="topClip">
        <path d="M36 26 H184 V58 L120 158 H100 L36 58 Z" />
      </clipPath>
      <rect x="36" y={158 - ((158 - 26) * sandTop) / 100} width="148" height={((158 - 26) * sandTop) / 100} fill="#e6c27a" clipPath="url(#topClip)" />
      {/* falling stream */}
      <rect x="107" y="160" width="6" height="20" fill="#e6c27a" opacity={sandTop > 2 ? 1 : 0} />
      {/* bottom sand */}
      <clipPath id="bottomClip">
        <path d="M100 162 H120 L184 262 V294 H36 V262 Z" />
      </clipPath>
      <rect x="36" y={294 - ((294 - 180) * sandBottom) / 100} width="148" height={((294 - 180) * sandBottom) / 100} fill="#e6c27a" clipPath="url(#bottomClip)" />
    </svg>
  );
};

export const AncientTime: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 20], [40, 0], { extrapolateRight: 'clamp' });
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <Sky top="#3a2a1c" mid="#7a5230" bottom="#c9925a">
        <Vignette opacity={0.45} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 90,
            transform: `translateY(${enter}px)`,
            opacity,
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <Sundial frame={frame} />
            <div style={{ color: palette.textLight, fontFamily: fontStack, fontSize: 26, marginTop: 8 }}>
              Sundial
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <WaterClock frame={frame} />
            <div style={{ color: palette.textLight, fontFamily: fontStack, fontSize: 26, marginTop: 8 }}>
              Water Clock
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Hourglass frame={frame} />
            <div style={{ color: palette.textLight, fontFamily: fontStack, fontSize: 26, marginTop: 8 }}>
              Hourglass
            </div>
          </div>
        </div>
        <SceneLabel text="ANCIENT TIME MEASUREMENT" />
        <FilmGrain />
      </Sky>
    </AbsoluteFill>
  );
};
