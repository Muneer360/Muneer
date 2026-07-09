import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { modernFontStack, palette } from '../constants';

export const Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const titleScale = interpolate(frame, [0, 20], [0.9, 1], { extrapolateRight: 'clamp' });
  const subOpacity = interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glow = interpolate(frame % 60, [0, 30, 60], [0.4, 0.9, 0.4]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, #0b1c3d 0%, #020617 75%)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          fontFamily: modernFontStack,
          fontWeight: 700,
          fontSize: 62,
          textAlign: 'center',
          color: palette.textLight,
          opacity,
          transform: `scale(${titleScale})`,
          textShadow: `0 0 ${30 * glow}px rgba(56,189,248,0.8)`,
          maxWidth: 1300,
        }}
      >
        From Ancient Methods to Modern Precision
      </div>
      <div
        style={{
          fontFamily: modernFontStack,
          fontSize: 28,
          textAlign: 'center',
          color: palette.textDim,
          opacity: subOpacity,
          marginTop: 30,
          maxWidth: 1000,
        }}
      >
        Science has transformed how we measure time and volume with greater accuracy and reliability.
      </div>
    </AbsoluteFill>
  );
};
