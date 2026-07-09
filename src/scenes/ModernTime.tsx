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

const msFromFrame = (frame: number) => {
  const totalMs = Math.floor((frame / 30) * 1000);
  const s = Math.floor(totalMs / 1000);
  const ms = totalMs % 1000;
  return `${String(s).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
};

const DigitalStopwatch: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ textAlign: 'center' }}>
    <div
      style={{
        width: 260,
        height: 260,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 30%, #1e293b, #020617)',
        border: `4px solid ${palette.modernAccent}`,
        boxShadow: `0 0 40px rgba(56,189,248,0.5), inset 0 0 30px rgba(0,0,0,0.6)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto',
      }}
    >
      <div
        style={{
          fontFamily: 'monospace',
          fontSize: 44,
          color: palette.modernAccent2,
          textShadow: '0 0 12px rgba(34,211,238,0.9)',
        }}
      >
        {msFromFrame(frame)}
      </div>
    </div>
    <div style={{ color: palette.textLight, fontFamily: modernFontStack, fontSize: 24, marginTop: 14 }}>
      Digital Stopwatch
    </div>
  </div>
);

const SmartphoneTimer: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ textAlign: 'center' }}>
    <div
      style={{
        width: 180,
        height: 340,
        borderRadius: 28,
        background: '#0b1220',
        border: '6px solid #1e293b',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        position: 'relative',
        margin: '0 auto',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 18,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 60,
          height: 6,
          borderRadius: 3,
          background: '#334155',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: '50px 14px',
          borderRadius: 16,
          background: 'linear-gradient(180deg,#0f2744,#020617)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ color: palette.modernAccent2, fontFamily: 'monospace', fontSize: 30, textShadow: '0 0 10px rgba(34,211,238,0.8)' }}>
          {msFromFrame(frame)}
        </div>
        <div style={{ color: palette.modernAccent, fontFamily: modernFontStack, fontSize: 14, marginTop: 10, letterSpacing: 2 }}>
          TIMER
        </div>
      </div>
    </div>
    <div style={{ color: palette.textLight, fontFamily: modernFontStack, fontSize: 24, marginTop: 14 }}>
      Smartphone Timer
    </div>
  </div>
);

const LabTimer: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ textAlign: 'center' }}>
    <div
      style={{
        width: 300,
        height: 170,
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
      <div style={{ color: '#7dd3fc', fontFamily: modernFontStack, fontSize: 14, letterSpacing: 3, marginBottom: 8 }}>
        PRECISION LAB TIMER
      </div>
      <div
        style={{
          fontFamily: 'monospace',
          fontSize: 46,
          color: '#bef264',
          textShadow: '0 0 14px rgba(190,242,100,0.8)',
        }}
      >
        {msFromFrame(frame)}
      </div>
    </div>
    <div style={{ color: palette.textLight, fontFamily: modernFontStack, fontSize: 24, marginTop: 14 }}>
      Laboratory Timer
    </div>
  </div>
);

export const ModernTime: React.FC = () => {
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
          gap: 80,
          opacity,
          transform: `translateY(${enter}px)`,
        }}
      >
        <DigitalStopwatch frame={frame} />
        <SmartphoneTimer frame={frame} />
        <LabTimer frame={frame} />
      </div>

      <div
        style={{
          position: 'absolute',
          top: 64,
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
            fontSize: 46,
            fontWeight: 700,
            color: palette.textLight,
            padding: '10px 34px',
            borderTop: `2px solid ${palette.modernAccent}`,
            borderBottom: `2px solid ${palette.modernAccent}`,
            letterSpacing: 2,
            textShadow: '0 0 20px rgba(56,189,248,0.6)',
          }}
        >
          MODERN TIME MEASUREMENT
        </div>
      </div>

      <Vignette opacity={0.4} />
    </AbsoluteFill>
  );
};
