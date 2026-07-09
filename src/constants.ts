export const FPS = 30;

// Total runtime target: 38 seconds (within the 30-40s brief)
export const TOTAL_DURATION = 38 * FPS; // 1140 frames

export const TIMINGS = {
  opening: { from: 0, duration: 4 * FPS }, // 0-120
  ancientTime: { from: 4 * FPS, duration: 5 * FPS }, // 120-270
  ancientVolume: { from: 9 * FPS, duration: 4 * FPS }, // 270-390
  transition: { from: 13 * FPS, duration: 2 * FPS }, // 390-450
  modernTime: { from: 15 * FPS, duration: 5 * FPS }, // 450-600
  modernVolume: { from: 20 * FPS, duration: 5 * FPS }, // 600-750
  comparison: { from: 25 * FPS, duration: 6 * FPS }, // 750-930
  finalScene: { from: 31 * FPS, duration: 4 * FPS }, // 930-1050
  closing: { from: 35 * FPS, duration: 3 * FPS }, // 1050-1140
} as const;

export const palette = {
  // Ancient / golden-hour tones
  ancientSky1: '#2b1b3d',
  ancientSky2: '#ff9d5c',
  ancientSky3: '#ffd89e',
  ancientGround: '#3e2a1e',
  clay: '#b5652d',
  clayDark: '#8a4a1e',
  wood: '#6b4226',
  parchment: '#f1e2c2',

  // Modern / cool scientific tones
  modernBg1: '#020617',
  modernBg2: '#0b1c3d',
  modernAccent: '#38bdf8',
  modernAccent2: '#22d3ee',
  glow: '#7dd3fc',
  lab: '#e2f4ff',

  textLight: '#fff8ec',
  textDim: 'rgba(255,248,236,0.75)',
};

export const fontStack =
  "'Georgia', 'Iowan Old Style', 'Palatino Linotype', serif";
export const modernFontStack =
  "'Helvetica Neue', 'Segoe UI', Arial, sans-serif";
