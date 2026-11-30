import React from 'react';
import {Track} from 'remotion';
import {S01Ask} from './scenes/S01Ask';
import {S02Finder} from './scenes/S02Finder';
import {S03Location} from './scenes/S03Location';
import {S04Signoff} from './scenes/S04Signoff';

/**
 * "TSA PreCheck starts near you" (1920x1080, 30 fps, silent).
 *
 * Each scene ends on the plate the next one starts on (navy, then near-white,
 * then navy again), so the scenes meet on plain cuts.
 */
export const Film: React.FC = () => {
  return (
    <Track name="Scenes">
      <S01Ask name="Hello, America / ask" from={0} durationInFrames={160} style={{backgroundColor: '#ffffff'}} />
      <S02Finder name="ZIP to map to pin" from={160} durationInFrames={214} />
      <S03Location name="Location on the phone" from={374} durationInFrames={142} />
      <S04Signoff name="Sign-off" from={516} durationInFrames={145} style={{backgroundColor: '#002664'}} />
    </Track>
  );
};
