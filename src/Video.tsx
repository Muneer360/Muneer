import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { TIMINGS } from './constants';
import { SceneFade } from './components/SceneFade';
import { Opening } from './scenes/Opening';
import { AncientTime } from './scenes/AncientTime';
import { AncientVolume } from './scenes/AncientVolume';
import { Transition } from './scenes/Transition';
import { ModernTime } from './scenes/ModernTime';
import { ModernVolume } from './scenes/ModernVolume';
import { Comparison } from './scenes/Comparison';
import { FinalScene } from './scenes/FinalScene';
import { Closing } from './scenes/Closing';

export const MeasuringTimeAndVolume: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Sequence from={TIMINGS.opening.from} durationInFrames={TIMINGS.opening.duration}>
        <SceneFade duration={TIMINGS.opening.duration}>
          <Opening />
        </SceneFade>
      </Sequence>

      <Sequence from={TIMINGS.ancientTime.from} durationInFrames={TIMINGS.ancientTime.duration}>
        <SceneFade duration={TIMINGS.ancientTime.duration}>
          <AncientTime />
        </SceneFade>
      </Sequence>

      <Sequence from={TIMINGS.ancientVolume.from} durationInFrames={TIMINGS.ancientVolume.duration}>
        <SceneFade duration={TIMINGS.ancientVolume.duration}>
          <AncientVolume />
        </SceneFade>
      </Sequence>

      <Sequence from={TIMINGS.transition.from} durationInFrames={TIMINGS.transition.duration}>
        <Transition />
      </Sequence>

      <Sequence from={TIMINGS.modernTime.from} durationInFrames={TIMINGS.modernTime.duration}>
        <SceneFade duration={TIMINGS.modernTime.duration}>
          <ModernTime />
        </SceneFade>
      </Sequence>

      <Sequence from={TIMINGS.modernVolume.from} durationInFrames={TIMINGS.modernVolume.duration}>
        <SceneFade duration={TIMINGS.modernVolume.duration}>
          <ModernVolume />
        </SceneFade>
      </Sequence>

      <Sequence from={TIMINGS.comparison.from} durationInFrames={TIMINGS.comparison.duration}>
        <SceneFade duration={TIMINGS.comparison.duration}>
          <Comparison />
        </SceneFade>
      </Sequence>

      <Sequence from={TIMINGS.finalScene.from} durationInFrames={TIMINGS.finalScene.duration}>
        <SceneFade duration={TIMINGS.finalScene.duration}>
          <FinalScene />
        </SceneFade>
      </Sequence>

      <Sequence from={TIMINGS.closing.from} durationInFrames={TIMINGS.closing.duration}>
        <Closing />
      </Sequence>
    </AbsoluteFill>
  );
};
