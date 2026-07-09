import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const AnimatedTitle: React.FC<{
  text: string;
  subtitle?: string;
  delay?: number;
  color?: string;
  fontSize?: number;
  fontFamily?: string;
  y?: number;
  letterSpacing?: number;
}> = ({
  text,
  subtitle,
  delay = 0,
  color = '#fff8ec',
  fontSize = 72,
  fontFamily,
  y = 0,
  letterSpacing = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - delay;

  const opacity = interpolate(local, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rise = spring({ frame: local, fps, config: { damping: 200 }, durationInFrames: 30 });
  const translate = interpolate(rise, [0, 1], [30, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: '50%',
        transform: `translateY(calc(-50% + ${y}px))`,
        textAlign: 'center',
        opacity,
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize,
          color,
          fontWeight: 700,
          letterSpacing,
          transform: `translateY(${translate}px)`,
          textShadow: '0 6px 30px rgba(0,0,0,0.55)',
        }}
      >
        {text}
      </div>
      {subtitle ? (
        <div
          style={{
            fontFamily,
            fontSize: fontSize * 0.32,
            color,
            opacity: 0.85,
            marginTop: 18,
            transform: `translateY(${translate}px)`,
            textShadow: '0 4px 20px rgba(0,0,0,0.5)',
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
};
