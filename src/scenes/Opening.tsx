import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Sky, Vignette, FilmGrain } from '../components/Sky';
import { AnimatedTitle } from '../components/TitleCard';
import { fontStack, palette } from '../constants';

const Hut: React.FC<{ x: number; scale: number; opacity: number }> = ({ x, scale, opacity }) => (
  <div
    style={{
      position: 'absolute',
      bottom: 120,
      left: x,
      transform: `scale(${scale})`,
      transformOrigin: 'bottom',
      opacity,
    }}
  >
    <svg width="180" height="140" viewBox="0 0 180 140">
      <polygon points="0,80 90,10 180,80" fill="#1b1410" />
      <rect x="20" y="80" width="140" height="60" fill="#241a14" />
      <rect x="80" y="100" width="30" height="40" fill="#100b08" />
    </svg>
  </div>
);

const Person: React.FC<{ x: number; delay: number }> = ({ x, delay }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin((frame - delay) / 10) * 3;
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 118,
        left: x,
        transform: `translateY(${bob}px)`,
      }}
    >
      <svg width="40" height="90" viewBox="0 0 40 90">
        <circle cx="20" cy="14" r="10" fill="#3a2417" />
        <path d="M8 26 Q20 20 32 26 L36 80 Q20 90 4 80 Z" fill={palette.clay} />
        <path d="M8 26 Q20 20 32 26 L34 40 Q20 46 6 40 Z" fill={palette.clayDark} />
      </svg>
    </div>
  );
};

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();

  const sunY = interpolate(frame, [0, 100], [560, 340], { extrapolateRight: 'clamp' });
  const sunGlow = interpolate(frame, [0, 60], [0.2, 0.9], { extrapolateRight: 'clamp' });
  const haze = interpolate(frame, [0, 120], [0, 0.35], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <Sky top={palette.ancientSky1} mid={palette.ancientSky2} bottom={palette.ancientSky3}>
        {/* Sun */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: sunY,
            width: 180,
            height: 180,
            borderRadius: '50%',
            transform: 'translateX(-50%)',
            background:
              'radial-gradient(circle, rgba(255,244,214,1) 0%, rgba(255,193,110,0.9) 45%, rgba(255,157,92,0) 75%)',
            boxShadow: `0 0 160px 80px rgba(255,180,90,${sunGlow * 0.6})`,
            filter: 'blur(1px)',
          }}
        />
        {/* Distant hills */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            left: 0,
            right: 0,
            height: 160,
            background: '#4a3420',
            clipPath:
              'polygon(0% 100%, 0% 40%, 10% 55%, 25% 30%, 40% 60%, 55% 20%, 70% 55%, 85% 35%, 100% 60%, 100% 100%)',
            opacity: 0.7,
          }}
        />
        {/* Ground */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 130,
            background: `linear-gradient(180deg, ${palette.ancientGround} 0%, #1c130d 100%)`,
          }}
        />

        <Hut x={120} scale={1.1} opacity={0.95} />
        <Hut x={1500} scale={1.3} opacity={0.9} />
        <Hut x={330} scale={0.8} opacity={0.75} />

        <Person x={620} delay={0} />
        <Person x={720} delay={12} />
        <Person x={1080} delay={24} />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `rgba(255,200,140,${haze})`,
            mixBlendMode: 'overlay',
          }}
        />

        <Vignette opacity={0.5} />
        <FilmGrain />

        <AnimatedTitle
          text="How Did We Measure the World?"
          subtitle="A journey from ancient tools to modern precision"
          delay={35}
          fontFamily={fontStack}
          fontSize={64}
          color={palette.textLight}
        />
      </Sky>
    </AbsoluteFill>
  );
};
