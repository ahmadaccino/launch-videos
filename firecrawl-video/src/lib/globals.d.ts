import type gsapType from "gsap";

declare global {
  const gsap: typeof gsapType;
  interface Window {
    __timelines: Record<string, gsap.core.Timeline>;
    __hyperframes?: {
      getVariables?: () => Record<string, unknown>;
    };
  }
}

export {};
