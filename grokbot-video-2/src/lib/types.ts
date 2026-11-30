export type EaseFn = (t: number) => number;

export interface Keyframe {
  f: number;
  v: number;
  ease?: EaseFn;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface HeadphoneState {
  visible: boolean;
  /** When false, headphones float independently at (worldX, worldY, worldScale, worldRot) */
  attached: boolean;
  worldX?: number;
  worldY?: number;
  worldScale?: number;
  worldRot?: number;
  /** 0..1 scale/stretch wrap progress when appearing onto head (Scene 4 endcard) */
  wrapProgress?: number;
  /** Extra squash/bounce offset on headphones when landing */
  dropOffsetY?: number;
  /** Headphone tilt offset relative to head in degrees */
  tiltDeg?: number;
  /** Opacity 0..1 */
  opacity?: number;
}

export interface GrokBotState {
  x: number;
  y: number;
  /** Head circle radius in px */
  radius: number;
  scaleX?: number;
  scaleY?: number;
  /** Roll rotation in degrees */
  rotation?: number;
  /** Horizontal look/head-turn yaw in radians (-PI/2 left profile .. 0 front .. +PI/2 right profile) */
  yaw: number;
  /** Vertical look pitch in radians (-0.7 up .. 0 level .. +0.7 down) */
  pitch: number;
  /** Eye vertical openness (1 = normal tall pill, 0.1 = squint/blink) */
  eyeOpen?: number;
  /** Eye height scale override (e.g. 0.72 for rounder/shorter eyes in f074 vs 1.0 in f100) */
  eyeHeightScale?: number;
  /** Eye roll rotation override in degrees (used during initial 360 tumble) */
  eyeRollDeg?: number;
  /** Hide eyes completely */
  eyesVisible?: boolean;
  /** false = black head + off-white eyes; true = white head + black eyes */
  inverted?: boolean;
  /** Global opacity */
  opacity?: number;
  /** Headphones state */
  headphones: HeadphoneState;
}

export interface CompositionTimelineWindow extends Window {
  __timelines?: Record<string, gsap.core.Timeline>;
}
