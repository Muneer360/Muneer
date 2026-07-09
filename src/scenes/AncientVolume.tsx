import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Sky, Vignette, FilmGrain } from '../components/Sky';
import { fontStack, palette } from '../constants';

const ClayPot: React.FC<{ fillColor: string; label: string; pourDelay: number }> = ({
  fillColor,
  label,
  pourDelay,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - pourDelay);
  const streamOpacity = interpolate(local, [0, 10, 60, 75], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fillLevel = interpolate(local, [10, 75], [10, 78], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'relative', textAlign: 'center' }}>
      <svg width="220" height="260" viewBox="0 0 220 260">
        {/* pouring jug above */}
        <g transform="translate(10,0) rotate(-25 40 40)">
          <path d="M10 10 H70 L64 60 Q40 70 16 60 Z" fill={palette.clay} stroke={palette.clayDark} strokeWidth="4" />
          <rect x="30" y="0" width="20" height="14" fill={palette.clayDark} />
        </g>
        <rect x="55" y="55" width="8" height="20" fill={fillColor} opacity={streamOpacity} />

        {/* receiving pot */}
        <path
          d="M60 120 Q40 130 45 180 Q50 230 110 230 Q170 230 175 180 Q180 130 160 120 Z"
          fill="#c9a26a"
          stroke="#8a6a3a"
          strokeWidth="5"
        />
        <clipPath id={`clip-${label}`}>
          <path d="M50 130 Q42 175 47 185 Q55 225 110 225 Q165 225 173 185 Q178 175 170 130 Z" />
        </clipPath>
        <rect
          x="40"
          y={228 - (228 - 130) * (fillLevel / 100)}
          width="140"
          height={(228 - 130) * (fillLevel / 100)}
          fill={fillColor}
          clipPath={`url(#clip-${label})`}
        />
        <ellipse cx="110" cy="120" rx="52" ry="12" fill="#8a6a3a" opacity={0.7} />
      </svg>
      <div style={{ color: palette.textLight, fontFamily: fontStack, fontSize: 24, marginTop: -6 }}>{label}</div>
    </div>
  );
};

const Merchant: React.FC = () => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 14) * 2;
  return (
    <div style={{ position: 'absolute', bottom: 40, left: 90, transform: `rotate(${sway}deg)` }}>
      <svg width="140" height="260" viewBox="0 0 140 260">
        <circle cx="70" cy="40" r="30" fill="#4a2f1c" />
        <path d="M30 70 Q70 50 110 70 L120 220 Q70 240 20 220 Z" fill={palette.wood} />
        <path d="M30 70 Q70 50 110 70 L104 110 Q70 118 36 110 Z" fill="#8a5a30" />
      </svg>
    </div>
  );
};

export const AncientVolume: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <Sky top="#3a2a1c" mid="#6f4a2a" bottom="#c9925a">
        <Vignette opacity={0.45} />
        <Merchant />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 70,
            opacity,
          }}
        >
          <ClayPot fillColor="#d8c27a" label="Grain (Clay Pot)" pourDelay={0} />
          <ClayPot fillColor="#5db8e8" label="Water (Wooden Bowl)" pourDelay={15} />
          <ClayPot fillColor="#c9a227" label="Oil (Fixed Container)" pourDelay={30} />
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
            ANCIENT VOLUME MEASUREMENT
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 50,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: fontStack,
            fontSize: 26,
            color: palette.textDim,
            opacity,
          }}
        >
          Measured by hand — every merchant's pot told a slightly different story
        </div>

        <FilmGrain />
      </Sky>
    </AbsoluteFill>
  );
};
