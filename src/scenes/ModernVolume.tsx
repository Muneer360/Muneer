import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Vignette } from '../components/Sky';
import { modernFontStack, palette } from '../constants';

const LabGrid: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundImage:
        'linear-gradient(rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.12) 1px, transparent 1px)',
      backgroundSize: '48px 48px',
    }}
  />
);

const GraduatedCylinder: React.FC<{ frame: number; targetMl: number; label: string }> = ({
  frame,
  targetMl,
  label,
}) => {
  const fillPct = interpolate(frame, [10, 100], [0, targetMl], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pourOpacity = interpolate(frame, [5, 15, 95, 105], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bodyTop = 30;
  const bodyBottom = 260;
  const fillY = bodyBottom - ((bodyBottom - bodyTop) * fillPct) / 100;

  return (
    <div style={{ textAlign: 'center' }}>
      <svg width="150" height="320" viewBox="0 0 150 320">
        {/* pour stream from above */}
        <rect x="70" y="0" width="6" height="26" fill="#7dd3fc" opacity={pourOpacity} />
        {/* cylinder body */}
        <rect x="45" y={bodyTop} width="60" height={bodyBottom - bodyTop} rx="4" fill="rgba(255,255,255,0.06)" stroke={palette.modernAccent} strokeWidth="3" />
        <clipPath id={`vol-${label}`}>
          <rect x="47" y={bodyTop + 2} width="56" height={bodyBottom - bodyTop - 4} rx="3" />
        </clipPath>
        <rect x="45" y={fillY} width="60" height={bodyBottom - fillY} fill="#38bdf8" opacity={0.75} clipPath={`url(#vol-${label})`} />
        {/* meniscus highlight */}
        <rect x="45" y={fillY} width="60" height="3" fill="#bae6fd" opacity={fillPct > 1 ? 1 : 0} clipPath={`url(#vol-${label})`} />
        {/* base */}
        <rect x="35" y={bodyBottom} width="80" height="16" rx="4" fill="#1e293b" stroke={palette.modernAccent} strokeWidth="2" />
        {/* graduation marks */}
        {Array.from({ length: 6 }).map((_, i) => {
          const y = bodyTop + ((bodyBottom - bodyTop) / 5) * i;
          const val = 100 - i * 20;
          return (
            <g key={i}>
              <line x1="45" y1={y} x2="60" y2={y} stroke={palette.lab} strokeWidth="2" />
              <text x="106" y={y + 5} fontSize="14" fill={palette.lab} fontFamily="monospace">
                {val}
              </text>
            </g>
          );
        })}
      </svg>
      <div style={{ color: palette.textLight, fontFamily: modernFontStack, fontSize: 22, marginTop: 6 }}>{label}</div>
      <div style={{ color: palette.modernAccent2, fontFamily: 'monospace', fontSize: 20 }}>
        {Math.round(fillPct)} mL
      </div>
    </div>
  );
};

const Beaker: React.FC<{ frame: number }> = ({ frame }) => {
  const fillPct = interpolate(frame, [20, 110], [0, 62], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ textAlign: 'center' }}>
      <svg width="180" height="260" viewBox="0 0 180 260">
        <path d="M40 20 H140 L150 220 Q90 240 30 220 Z" fill="rgba(255,255,255,0.05)" stroke={palette.modernAccent} strokeWidth="3" />
        <clipPath id="beakerClip">
          <path d="M42 24 H138 L148 218 Q90 236 32 218 Z" />
        </clipPath>
        <rect x="30" y={220 - (200 * fillPct) / 100} width="120" height={(200 * fillPct) / 100} fill="#22d3ee" opacity={0.7} clipPath="url(#beakerClip)" />
        <rect x="20" y="10" width="20" height="10" fill={palette.modernAccent} />
        <rect x="140" y="10" width="20" height="10" fill={palette.modernAccent} />
      </svg>
      <div style={{ color: palette.textLight, fontFamily: modernFontStack, fontSize: 22, marginTop: 6 }}>Beaker</div>
    </div>
  );
};

const DigitalDisplay: React.FC<{ frame: number }> = ({ frame }) => {
  const value = interpolate(frame, [30, 110], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ textAlign: 'center' }}>
      <div
        style={{
          width: 220,
          height: 130,
          borderRadius: 12,
          background: 'linear-gradient(180deg,#1e293b,#0b1220)',
          border: `2px solid ${palette.modernAccent}`,
          boxShadow: '0 0 30px rgba(56,189,248,0.35)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto',
        }}
      >
        <div style={{ color: '#7dd3fc', fontFamily: modernFontStack, fontSize: 12, letterSpacing: 3 }}>
          DIGITAL VOLUME SENSOR
        </div>
        <div style={{ fontFamily: 'monospace', fontSize: 40, color: '#bef264', textShadow: '0 0 14px rgba(190,242,100,0.8)' }}>
          {value.toFixed(1)} mL
        </div>
      </div>
      <div style={{ color: palette.textLight, fontFamily: modernFontStack, fontSize: 22, marginTop: 14 }}>
        Digital Measuring Equipment
      </div>
    </div>
  );
};

export const ModernVolume: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const enter = interpolate(frame, [0, 20], [40, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${palette.modernBg1}, ${palette.modernBg2})` }}>
      <LabGrid />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 70,
          opacity,
          transform: `translateY(${enter}px)`,
        }}
      >
        <GraduatedCylinder frame={frame} targetMl={100} label="Measuring Jar" />
        <GraduatedCylinder frame={frame} targetMl={100} label="Graduated Cylinder" />
        <Beaker frame={frame} />
        <DigitalDisplay frame={frame} />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            fontFamily: modernFontStack,
            fontSize: 44,
            fontWeight: 700,
            color: palette.textLight,
            padding: '10px 34px',
            borderTop: `2px solid ${palette.modernAccent}`,
            borderBottom: `2px solid ${palette.modernAccent}`,
            letterSpacing: 2,
            textShadow: '0 0 20px rgba(56,189,248,0.6)',
          }}
        >
          MODERN VOLUME MEASUREMENT
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: modernFontStack,
          fontSize: 24,
          color: palette.textDim,
          opacity,
        }}
      >
        Poured precisely to the 100 mL mark, every time
      </div>

      <Vignette opacity={0.4} />
    </AbsoluteFill>
  );
};
