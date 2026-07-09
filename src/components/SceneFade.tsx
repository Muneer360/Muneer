import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const SceneFade: React.FC<{
  duration: number;
  fadeOut?: number;
  fadeIn?: number;
  children: React.ReactNode;
}> = ({ duration, fadeOut = 15, fadeIn = 0, children }) => {
  const frame = useCurrentFrame();
  const outOpacity = interpolate(frame, [duration - fadeOut, duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const inOpacity = fadeIn
    ? interpolate(frame, [0, fadeIn], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 1;
  return <AbsoluteFill style={{ opacity: Math.min(outOpacity, inOpacity) }}>{children}</AbsoluteFill>;
};
