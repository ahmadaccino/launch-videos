/**
 * The film's world: what it stands on, what it is written in, its one accent.
 * There is one per storyline until a storyline is picked, then one.
 *
 * A world comes from the subject (what it is made of, its era, where it is used, how it moves by
 * itself) and is written down in STORYLINES.md and then in SPEC.md. It does not come from the
 * product's stylesheet: those tokens are in product.ts and style the product only.
 *
 * The values below are deliberately nothing. Replace every one.
 */
export type World = {
  /** What fills the frame behind everything: a colour, or the CSS for a material. */
  readonly ground: string;
  readonly ink: string;
  /** One accent, and SPEC.md says what it may touch. */
  readonly accent: string;
  /** The display face, with its fallbacks. Add @font-face rules to the film's sharedCss. */
  readonly display: string;
};

const undecided: World = {ground: '#ffffff', ink: '#000000', accent: '#ff00ff', display: 'Inter, sans-serif'};

export const worlds: Record<'a' | 'b' | 'c', World> = {a: undecided, b: undecided, c: undecided};

export const WIDTH = 1920;
export const HEIGHT = 1080;
export const FPS = 30;
