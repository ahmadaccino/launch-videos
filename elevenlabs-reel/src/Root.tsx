import React from "react";
import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Composition,
  Folder,
  Sequence,
  staticFile,
} from "remotion";
import { Reel } from "./Reel";
import { S01LogoIntro } from "./scenes/S01LogoIntro";
import { S02PromptBlob } from "./scenes/S02PromptBlob";
import { S04Collage } from "./scenes/S04Collage";
import { S05CreativeWordmark } from "./scenes/S05CreativeWordmark";
import { S06ParasolEdit, S07CarEdit } from "./scenes/S06ImageEdits";
import { S11CreatePrompt } from "./scenes/S11CreatePrompt";
import { S21ScriptAvatar } from "./scenes/S21ScriptAvatar";
import { S27MakeMore } from "./scenes/S27MakeMore";
import {
  S31MusicMark,
  S35VoiceTracks,
  S37TempoKey,
  S40Waveform,
  S41VennAgents,
} from "./scenes/S31Music";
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

/** Original on the left, recreation on the right, for frame-by-frame checking. */
const Compare: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#111" }}>
    <Sequence
      width={1920}
      height={1080}
      style={{ scale: 0.5, transformOrigin: "0 0" }}
    >
      <Video src={staticFile("reference.mp4")} muted />
    </Sequence>
    <Sequence
      width={1920}
      height={1080}
      style={{ scale: 0.5, transformOrigin: "0 0", left: 960 }}
    >
      <Reel labelReference />
    </Sequence>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Reel"
        component={Reel}
        durationInFrames={4741}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ labelReference: true }}
      />
      <Composition
        id="Compare"
        component={Compare}
        durationInFrames={4741}
        fps={30}
        width={1920}
        height={540}
      />
      <Folder name="Scenes">
        <Composition
          id="S01-LogoIntro"
          component={S01LogoIntro}
          durationInFrames={68}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ hold: false, style: { backgroundColor: "#fdfbfc" } }}
        />
        <Composition
          id="S02-PromptBlob"
          component={S02PromptBlob}
          durationInFrames={126}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#fdfbfc" } }}
        />
        <Composition
          id="S04-Collage"
          component={S04Collage}
          durationInFrames={94}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#f7f9fd" } }}
        />
        <Composition
          id="S05-CreativeWordmark"
          component={S05CreativeWordmark}
          durationInFrames={51}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#f1f3f5" } }}
        />
        <Composition
          id="S06-ParasolEdit"
          component={S06ParasolEdit}
          durationInFrames={47}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#f0f4f5" } }}
        />
        <Composition
          id="S07-CarEdit"
          component={S07CarEdit}
          durationInFrames={39}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#ffffff" } }}
        />
        <Composition
          id="S11-CreatePrompt"
          component={S11CreatePrompt}
          durationInFrames={70}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#ffffff" } }}
        />
        <Composition
          id="S21-ScriptAvatar"
          component={S21ScriptAvatar}
          durationInFrames={86}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#f4f2ef" } }}
        />
        <Composition
          id="S27-MakeMore"
          component={S27MakeMore}
          durationInFrames={120}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#fdfbfc" } }}
        />
        <Composition
          id="S31-MusicMark"
          component={S31MusicMark}
          durationInFrames={48}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#000000" } }}
        />
        <Composition
          id="S35-VoiceTracks"
          component={S35VoiceTracks}
          durationInFrames={108}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#040404" } }}
        />
        <Composition
          id="S37-TempoKey"
          component={S37TempoKey}
          durationInFrames={108}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#0b0b0b" } }}
        />
        <Composition
          id="S40-Waveform"
          component={S40Waveform}
          durationInFrames={35}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#0a0a0a" } }}
        />
        <Composition
          id="S41-VennAgents"
          component={S41VennAgents}
          durationInFrames={78}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#060a07" } }}
        />
        <Composition
          id="S42-FlowNodes"
          component={S42FlowNodes}
          durationInFrames={103}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#f5f2f1" } }}
        />
        <Composition
          id="S47-SpeechEngine"
          component={S47SpeechEngine}
          durationInFrames={292}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#202020" } }}
        />
        <Composition
          id="S55-Architect"
          component={S55Architect}
          durationInFrames={100}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#f5f2f1" } }}
        />
        <Composition
          id="S59-Thought"
          component={S59Thought}
          durationInFrames={56}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#f4f2ef" } }}
        />
        <Composition
          id="S60-ClaudeMcp"
          component={S60ClaudeMcp}
          durationInFrames={121}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#1f1f1f" } }}
        />
        <Composition
          id="S63-StreakCuts"
          component={S63StreakCuts}
          durationInFrames={51}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#000000" } }}
        />
        <Composition
          id="S64-PlateCloud"
          component={S64PlateCloud}
          durationInFrames={83}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#ffffff" } }}
        />
        <Composition
          id="S69-JoinedCards"
          component={S69JoinedCards}
          durationInFrames={73}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#000000" } }}
        />
        <Composition
          id="S77-Listening"
          component={S77Listening}
          durationInFrames={79}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#f4f1f0" } }}
        />
        <Composition
          id="S78-V4"
          component={S78V4}
          durationInFrames={82}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#ffffff" } }}
        />
        <Composition
          id="S79-Caption"
          component={S79Caption}
          durationInFrames={86}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#ffffff" } }}
        />
        <Composition
          id="S80-LogoOutro"
          component={S01LogoIntro}
          durationInFrames={262}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ hold: true, style: { backgroundColor: "#fdfbfc" } }}
        />
      </Folder>
    </>
  );
};
