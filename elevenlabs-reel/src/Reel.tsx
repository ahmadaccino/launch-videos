import React from "react";
import { Audio } from "@remotion/media";
import { staticFile, Track } from "remotion";
import { ReferencePlate } from "./lib/Reference";
import { S01LogoIntro } from "./scenes/S01LogoIntro";
import { S02PromptBlob } from "./scenes/S02PromptBlob";
import { S04Collage } from "./scenes/S04Collage";
import { S05CreativeWordmark } from "./scenes/S05CreativeWordmark";
import { S06ParasolEdit, S07CarEdit } from "./scenes/S06ImageEdits";
import { S11CreatePrompt } from "./scenes/S11CreatePrompt";
import { S21ScriptAvatar } from "./scenes/S21ScriptAvatar";
import { S27MakeMore } from "./scenes/S27MakeMore";
import { S42FlowNodes } from "./scenes/S42FlowNodes";
import { S47SpeechEngine } from "./scenes/S47SpeechEngine";
import { S55Architect, S59Thought, S60ClaudeMcp } from "./scenes/S55Architect";
import {
  S63StreakCuts,
  S64PlateCloud,
  S69JoinedCards,
  S77Listening,
  S78V4,
  S79Caption,
} from "./scenes/S63Brand";
import {
  S31MusicMark,
  S35VoiceTracks,
  S37TempoKey,
  S40Waveform,
  S41VennAgents,
} from "./scenes/S31Music";

export type ReelProps = {
  /** Show the "ORIGINAL FOOTAGE" tag on passages that are not recreated. */
  readonly labelReference: boolean;
};

/**
 * Recreation of the ElevenLabs brand reel (1920x1080, 30 fps, 4741 frames).
 * Every `from` below is the frame the passage starts at in the reference.
 */
export const Reel: React.FC<ReelProps> = ({ labelReference }) => {
  return (
    <>
      <Track name="Scenes">
        <S01LogoIntro
          name="Logo intro"
          from={0}
          durationInFrames={68}
          style={{ backgroundColor: "#fdfbfc" }}
        />
        <S04Collage name="Brand collage" from={180} durationInFrames={94} />
        <S05CreativeWordmark
          name="ElevenCreative"
          from={274}
          durationInFrames={51}
          style={{ backgroundColor: "#f1f3f5" }}
        />
        <S06ParasolEdit
          name="Image edit: parasol"
          from={325}
          durationInFrames={47}
          style={{ backgroundColor: "#f0f4f5" }}
        />
        <S07CarEdit
          name="Image edit: car"
          from={372}
          durationInFrames={39}
          style={{ backgroundColor: "#ffffff" }}
        />
        <S11CreatePrompt
          name="What would you like to create?"
          from={528}
          durationInFrames={70}
          style={{ backgroundColor: "#ffffff" }}
        />
        <S21ScriptAvatar
          name="Script + Avatar"
          from={1129}
          durationInFrames={86}
          style={{ backgroundColor: "#f4f2ef" }}
        />
        <S27MakeMore
          name="Make more with less"
          from={1485}
          durationInFrames={120}
          style={{ backgroundColor: "#fdfbfc" }}
        />
        <S31MusicMark
          name="Music mark"
          from={1741}
          durationInFrames={48}
          style={{ backgroundColor: "#000000" }}
        />
        <S35VoiceTracks
          name="Voice to tracks"
          from={1944}
          durationInFrames={108}
          style={{ backgroundColor: "#040404" }}
        />
        <S37TempoKey
          name="Tempo and key"
          from={2052}
          durationInFrames={108}
          style={{ backgroundColor: "#0b0b0b" }}
        />
        <S40Waveform
          name="Waveform"
          from={2160}
          durationInFrames={35}
          style={{ backgroundColor: "#0a0a0a" }}
        />
        <S41VennAgents
          name="ElevenAgents"
          from={2195}
          durationInFrames={78}
          style={{ backgroundColor: "#060a07" }}
        />
        <S42FlowNodes
          name="Agent workflow"
          from={2273}
          durationInFrames={103}
          style={{ backgroundColor: "#f5f2f1" }}
        />
        <S47SpeechEngine
          name="Speech engine"
          from={2502}
          durationInFrames={292}
          style={{ backgroundColor: "#202020" }}
        />
        <S55Architect
          name="Architect prompt"
          from={3014}
          durationInFrames={100}
          style={{ backgroundColor: "#f5f2f1" }}
        />
        <S59Thought
          name="Thought and reply"
          from={3170}
          durationInFrames={56}
          style={{ backgroundColor: "#f4f2ef" }}
        />
        <S60ClaudeMcp
          name="ElevenLabs MCP in Claude"
          from={3226}
          durationInFrames={121}
          style={{ backgroundColor: "#1f1f1f" }}
        />
        <S63StreakCuts
          name="Streak plates"
          from={3347}
          durationInFrames={51}
          style={{ backgroundColor: "#000000" }}
        />
        <S64PlateCloud
          name="Plate cloud"
          from={3398}
          durationInFrames={83}
          style={{ backgroundColor: "#ffffff" }}
        />
        <S69JoinedCards
          name="Joined ElevenLabs cards"
          from={3742}
          durationInFrames={73}
          style={{ backgroundColor: "#000000" }}
        />
        <S77Listening
          name="Listening"
          from={4232}
          durationInFrames={79}
          style={{ backgroundColor: "#f4f1f0" }}
        />
        <S78V4
          name="Introducing v4"
          from={4311}
          durationInFrames={82}
          style={{ backgroundColor: "#ffffff" }}
        />
        <S79Caption
          name="Spoken caption"
          from={4393}
          durationInFrames={86}
          style={{ backgroundColor: "#ffffff" }}
        />
        <S01LogoIntro
          name="Logo outro"
          from={4479}
          durationInFrames={262}
          hold
          style={{ backgroundColor: "#fdfbfc" }}
        />
      </Track>
      <Track name="Overlapping scenes">
        <S02PromptBlob name="Prompt blob" from={60} durationInFrames={126} />
      </Track>
      <Track name="Reference">
        <ReferencePlate start={411} duration={117} label={labelReference} />
        <ReferencePlate start={598} duration={531} label={labelReference} />
        <ReferencePlate start={1215} duration={270} label={labelReference} />
        <ReferencePlate start={1605} duration={136} label={labelReference} />
        <ReferencePlate start={1789} duration={155} label={labelReference} />
        <ReferencePlate start={2376} duration={126} label={labelReference} />
        <ReferencePlate start={2794} duration={220} label={labelReference} />
        <ReferencePlate start={3114} duration={56} label={labelReference} />
        <ReferencePlate start={3481} duration={261} label={labelReference} />
        <ReferencePlate start={3815} duration={417} label={labelReference} />
      </Track>
      <Audio name="Soundtrack" src={staticFile("soundtrack.m4a")} />
    </>
  );
};
