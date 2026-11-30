import React from 'react';
import {Composition, Folder} from 'remotion';
import {Film} from './Film';
import {Elements} from './lib/Elements';
import {Walkthrough} from './legacy/Walkthrough';
import {S01Ask} from './scenes/S01Ask';
import {S02Finder} from './scenes/S02Finder';
import {S03Location} from './scenes/S03Location';
import {S04Signoff} from './scenes/S04Signoff';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="PreCheck-Motion" component={Film} durationInFrames={661} fps={30} width={1920} height={1080} />
      <Folder name="Scenes">
        <Composition
          id="S01-Ask"
          component={S01Ask}
          durationInFrames={160}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#ffffff'}}}
        />
        <Composition id="S02-Finder" component={S02Finder} durationInFrames={214} fps={30} width={1920} height={1080} />
        <Composition id="S03-Location" component={S03Location} durationInFrames={142} fps={30} width={1920} height={1080} />
        <Composition
          id="S04-Signoff"
          component={S04Signoff}
          durationInFrames={145}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{style: {backgroundColor: '#002664'}}}
        />
      </Folder>
      <Folder name="Elements">
        <Composition id="Elements" component={Elements} durationInFrames={1} fps={30} width={1920} height={1080} />
      </Folder>
      <Folder name="Legacy">
        <Composition id="Walkthrough" component={Walkthrough} durationInFrames={810} fps={30} width={1920} height={1080} />
      </Folder>
    </>
  );
};
