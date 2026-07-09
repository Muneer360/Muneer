import React from 'react';
import { Composition } from 'remotion';
import { MeasuringTimeAndVolume } from './Video';
import { FPS, TOTAL_DURATION } from './constants';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="MeasuringTimeAndVolume"
        component={MeasuringTimeAndVolume}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
