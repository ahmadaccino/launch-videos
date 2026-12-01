/** Where the recorded session is picked up, in ms after its first frame. */
export const TAKE = {
  /** Frame 17: the level has just appeared. */
  start: 1457,
};

/** The corridor of frames (the WebSocket), in px of a 1000 px perspective. */
export const WIRE = {
  perspective: 1000,
  /** Half the corridor's width. */
  half: 1000,
  /** Distance between frames on one wall; the other wall is half a step out of phase. */
  pitch: 1060,
  /** Where the canvas comes to rest as the first frame of the left wall. */
  first: -900,
  /** Frames further than this are lost in the dark. */
  far: 5200,
  panels: 14,
};
