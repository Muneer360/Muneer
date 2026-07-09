import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { fontStack, modernFontStack, palette } from '../constants';

const IconTile: React.FC<{ label: string; children: React.ReactNode; delay: number; color: string }> = ({
  label,
  children,
  delay,
  color,
}) => {
  const frame = useCurrentFrame();
  const local = frame - delay;
  const opacity = interpolate(local, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scale = interpolate(local, [0, 15], [0.8, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ textAlign: 'center', opacity, transform: `scale(${scale})` }}>
      <div
        style={{
          width: 130,
          height: 130,
          borderRadius: 20,
          background: 'rgba(255,255,255,0.06)',
          border: `2px solid ${color}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto',
          boxShadow: `0 0 24px ${color}55`,
        }}
      >
        {children}
      </div>
      <div style={{ color: palette.textLight, fontSize: 20, marginTop: 10, fontFamily: modernFontStack }}>{label}</div>
    </div>
  );
};

const Sundial = () => (
  <svg width="60" height="60" viewBox="0 0 60 60">
    <circle cx="30" cy="30" r="24" fill="none" stroke="#f1e2c2" strokeWidth="3" />
    <line x1="30" y1="30" x2="30" y2="10" stroke="#f1e2c2" strokeWidth="3" />
    <line x1="30" y1="30" x2="44" y2="40" stroke="#f1e2c2" strokeWidth="3" />
  </svg>
);
const WaterClockIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60">
    <path d="M18 8 H42 L36 30 H24 Z" fill="none" stroke="#f1e2c2" strokeWidth="3" />
    <path d="M12 32 H48 L42 52 H18 Z" fill="none" stroke="#f1e2c2" strokeWidth="3" />
    <circle cx="30" cy="38" r="4" fill="#7dd3fc" />
  </svg>
);
const HourglassIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60">
    <path d="M12 6 H48 V14 L30 30 L48 46 V54 H12 V46 L30 30 L12 14 Z" fill="none" stroke="#f1e2c2" strokeWidth="3" />
  </svg>
);
const ClayIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60">
    <path d="M14 14 Q30 8 46 14 L40 50 Q30 56 20 50 Z" fill="none" stroke="#f1e2c2" strokeWidth="3" />
  </svg>
);

const StopwatchIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60">
    <circle cx="30" cy="32" r="22" fill="none" stroke={palette.modernAccent} strokeWidth="3" />
    <line x1="30" y1="32" x2="30" y2="18" stroke={palette.modernAccent} strokeWidth="3" />
    <line x1="30" y1="32" x2="40" y2="38" stroke={palette.modernAccent} strokeWidth="3" />
    <rect x="24" y="4" width="12" height="6" fill={palette.modernAccent} />
  </svg>
);
const DigitalTimerIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60">
    <rect x="10" y="18" width="40" height="26" rx="4" fill="none" stroke={palette.modernAccent} strokeWidth="3" />
    <text x="30" y="36" fontSize="10" fill={palette.modernAccent} textAnchor="middle" fontFamily="monospace">
      00:00
    </text>
  </svg>
);
const MeasuringJarIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60">
    <rect x="20" y="8" width="20" height="44" rx="3" fill="none" stroke={palette.modernAccent} strokeWidth="3" />
    <rect x="20" y="34" width="20" height="18" fill={palette.modernAccent} opacity={0.5} />
    <line x1="20" y1="20" x2="26" y2="20" stroke={palette.modernAccent} strokeWidth="2" />
    <line x1="20" y1="34" x2="26" y2="34" stroke={palette.modernAccent} strokeWidth="2" />
  </svg>
);
const CylinderIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60">
    <rect x="18" y="6" width="24" height="46" rx="3" fill="none" stroke={palette.modernAccent} strokeWidth="3" />
    <rect x="18" y="30" width="24" height="22" fill={palette.modernAccent} opacity={0.5} />
    <rect x="12" y="52" width="36" height="6" fill={palette.modernAccent} />
  </svg>
);

export const Comparison: React.FC = () => {
  const frame = useCurrentFrame();
  const wipe = interpolate(frame, [0, 25], [0, 50], { extrapolateRight: 'clamp' });
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#05070d' }}>
      {/* Ancient side */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: `${wipe}%`,
          background: 'linear-gradient(135deg,#3a2a1c,#7a5230)',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 620 }}>
            <div
              style={{
                textAlign: 'center',
                fontFamily: fontStack,
                fontSize: 34,
                color: palette.textLight,
                marginBottom: 30,
                opacity,
                letterSpacing: 1,
              }}
            >
              ANCIENT
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, justifyItems: 'center' }}>
              <IconTile label="Sundial" delay={5} color="#f1e2c2">
                <Sundial />
              </IconTile>
              <IconTile label="Water Clock" delay={12} color="#f1e2c2">
                <WaterClockIcon />
              </IconTile>
              <IconTile label="Hourglass" delay={19} color="#f1e2c2">
                <HourglassIcon />
              </IconTile>
              <IconTile label="Clay Containers" delay={26} color="#f1e2c2">
                <ClayIcon />
              </IconTile>
            </div>
            <div
              style={{
                textAlign: 'center',
                fontFamily: fontStack,
                fontSize: 26,
                color: '#ffe9c7',
                marginTop: 34,
                opacity: interpolate(frame, [35, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                fontStyle: 'italic',
              }}
            >
              &ldquo;Estimated Measurements&rdquo;
            </div>
          </div>
        </div>
      </div>

      {/* Modern side */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: `${100 - wipe}%`,
          background: `linear-gradient(135deg, ${palette.modernBg1}, ${palette.modernBg2})`,
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 620 }}>
            <div
              style={{
                textAlign: 'center',
                fontFamily: modernFontStack,
                fontSize: 34,
                color: palette.textLight,
                marginBottom: 30,
                opacity,
                letterSpacing: 1,
              }}
            >
              MODERN
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, justifyItems: 'center' }}>
              <IconTile label="Stopwatch" delay={5} color={palette.modernAccent}>
                <StopwatchIcon />
              </IconTile>
              <IconTile label="Digital Timer" delay={12} color={palette.modernAccent}>
                <DigitalTimerIcon />
              </IconTile>
              <IconTile label="Measuring Jar" delay={19} color={palette.modernAccent}>
                <MeasuringJarIcon />
              </IconTile>
              <IconTile label="Graduated Cylinder" delay={26} color={palette.modernAccent}>
                <CylinderIcon />
              </IconTile>
            </div>
            <div
              style={{
                textAlign: 'center',
                fontFamily: modernFontStack,
                fontSize: 26,
                color: palette.modernAccent2,
                marginTop: 34,
                opacity: interpolate(frame, [35, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
                fontStyle: 'italic',
                textShadow: '0 0 12px rgba(34,211,238,0.6)',
              }}
            >
              &ldquo;Precise Scientific Measurements&rdquo;
            </div>
          </div>
        </div>
      </div>

      {/* Center divider */}
      <div
        style={{
          position: 'absolute',
          left: `${wipe}%`,
          top: 0,
          bottom: 0,
          width: 4,
          background: palette.modernAccent2,
          boxShadow: `0 0 30px ${palette.modernAccent2}`,
          transform: 'translateX(-50%)',
        }}
      />
    </AbsoluteFill>
  );
};
