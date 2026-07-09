import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { palette } from '../constants';

const iconPaths = {
  sundial: 'M0 20 A20 20 0 1 1 0.01 20 M-14 0 L0 0 L0 -16',
  hourglass: 'M-16 -20 H16 L2 0 L16 20 H-16 L-2 0 Z',
  clay: 'M-14 -18 Q0 -24 14 -18 L10 18 Q0 24 -10 18 Z',
  stopwatch: 'M0 -18 A18 18 0 1 1 -0.01 -18 M0 -18 V-26 M-6 -26 H6',
  cylinder: 'M-8 -20 H8 V20 H-8 Z M-10 -20 H10 M-8 -6 H8 M-8 6 H8',
  timer: 'M-16 -12 H16 V12 H-16 Z M-6 -12 V-18 H6 V-12',
};

const Icon: React.FC<{ d: string; x: string; y: string; opacity: number; scale: number; color: string; glow?: boolean }> = ({
  d,
  x,
  y,
  opacity,
  scale,
  color,
  glow,
}) => (
  <svg
    width="140"
    height="140"
    viewBox="-40 -40 80 80"
    style={{
      position: 'absolute',
      left: x,
      top: y,
      opacity,
      transform: `translate(-50%,-50%) scale(${scale})`,
      filter: glow ? `drop-shadow(0 0 18px ${color})` : undefined,
    }}
  >
    <path d={d} stroke={color} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Transition: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const ancientOpacity = interpolate(frame, [0, durationInFrames * 0.5], [1, 0], {
    extrapolateRight: 'clamp',
  });
  const modernOpacity = interpolate(
    frame,
    [durationInFrames * 0.35, durationInFrames * 0.9],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const sweepX = interpolate(frame, [0, durationInFrames], [-20, 120]);
  const bgGlow = interpolate(frame, [0, durationInFrames * 0.5, durationInFrames], [0, 1, 0.3]);

  const positions: [string, string][] = [
    ['20%', '35%'],
    ['50%', '65%'],
    ['80%', '35%'],
  ];

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #140d09 0%, #05070d 100%)` }}>
      {/* glowing grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: bgGlow * 0.5,
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.35) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* sweep light */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${sweepX}%`,
          width: 260,
          transform: 'translateX(-50%)',
          background:
            'linear-gradient(90deg, rgba(125,211,252,0) 0%, rgba(125,211,252,0.5) 50%, rgba(125,211,252,0) 100%)',
          filter: 'blur(10px)',
        }}
      />

      {positions.map(([x, y], i) => {
        const ancient = [iconPaths.sundial, iconPaths.hourglass, iconPaths.clay][i];
        const modern = [iconPaths.stopwatch, iconPaths.cylinder, iconPaths.timer][i];
        return (
          <React.Fragment key={i}>
            <Icon d={ancient} x={x} y={y} opacity={ancientOpacity} scale={1} color={palette.parchment} />
            <Icon d={modern} x={x} y={y} opacity={modernOpacity} scale={1} color={palette.modernAccent} glow />
          </React.Fragment>
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '50%',
          transform: 'translateY(120px)',
          textAlign: 'center',
          opacity: modernOpacity,
          color: palette.modernAccent2,
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
          letterSpacing: 4,
          fontSize: 28,
        }}
      >
        ENTER THE AGE OF PRECISION
      </div>
    </AbsoluteFill>
  );
};
