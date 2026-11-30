import React from "react";

const burst = (() => {
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? 9.6 : 7.1;
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
    pts.push(
      `${(12 + Math.cos(a) * r).toFixed(2)} ${(12 + Math.sin(a) * r).toFixed(2)}`,
    );
  }
  return `M${pts.join("L")}Z`;
})();

/** 24x24 line icons, drawn to match the product's icon set closely enough at video scale. */
const PATHS: Record<string, React.ReactNode> = {
  sound: <path d={burst} />,
  image: (
    <>
      <rect x="8" y="3" width="13" height="11" rx="2.5" />
      <rect x="3" y="9" width="13" height="12" rx="2.5" />
      <path d="M8.2 12.8v4.4l3.6-2.2z" />
    </>
  ),
  tts: (
    <>
      <rect x="2.5" y="5" width="13" height="14" rx="3.5" />
      <circle cx="8.4" cy="12.8" r="2.3" />
      <path d="M10.7 10.3v5" />
      <path d="M18.3 9.2a4.2 4.2 0 0 1 0 5.6" />
      <path d="M20.6 6.8a7.6 7.6 0 0 1 0 10.4" />
    </>
  ),
  isolator: (
    <>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        strokeDasharray="3.2 3.2"
      />
      <path d="M9 10v4M12 8.5v7M15 10.5v3" />
    </>
  ),
  template: (
    <>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        strokeDasharray="3.2 3.2"
      />
      <path d="M12 7.6c.5 2.6 1.8 3.9 4.4 4.4-2.6.5-3.9 1.8-4.4 4.4-.5-2.6-1.8-3.9-4.4-4.4 2.6-.5 3.9-1.8 4.4-4.4z" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.4" />
      <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0z" />
      <path d="M17.6 6.2a4 4 0 0 1 0 5.2" />
      <path d="M20 4a7.4 7.4 0 0 1 0 9.6" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V5.5l11-2V16" />
      <circle cx="6.2" cy="18" r="2.8" />
      <circle cx="17.2" cy="16" r="2.8" />
    </>
  ),
  clip: (
    <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
  ),
  up: <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  flag: <path d="M5 21V4M5 4h13l-3 4.5 3 4.5H5" />,
  headset: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 13.5a4 4 0 0 1 8 0M8 13.5v2M16 13.5v2" />
    </>
  ),
  chat: (
    <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 21 11.5z" />
  ),
  wrench: (
    <path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2.1 2.1 0 0 1-3-3zM14.7 6.3l3-3a5 5 0 0 0-6.6 6.6" />
  ),
  card: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3 10h18" />
    </>
  ),
  script: (
    <>
      <rect x="3" y="4" width="15" height="16" rx="3" />
      <path d="M7 9h7M7 13h4M19 15v6M16 18h6" />
    </>
  ),
  avatar: (
    <>
      <circle cx="9" cy="8" r="3.4" />
      <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0z" />
      <path d="M18.5 6.5c.3 1.6 1 2.3 2.6 2.6-1.6.3-2.3 1-2.6 2.6-.3-1.6-1-2.3-2.6-2.6 1.6-.3 2.3-1 2.6-2.6z" />
    </>
  ),
  at: (
    <>
      <circle cx="12" cy="12" r="3.6" />
      <path d="M15.6 8.4v5a2.4 2.4 0 0 0 4.8 0V12a8.4 8.4 0 1 0-3.4 6.7" />
    </>
  ),
  bell: (
    <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9zM10 20a2.2 2.2 0 0 0 4 0" />
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
    </>
  ),
  wave: <path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4" />,
  video: (
    <>
      <rect x="3" y="6" width="13" height="12" rx="2.5" />
      <path d="m16 10.5 5-3v9l-5-3z" />
    </>
  ),
  more: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h.01M12 12h.01M16 12h.01" />
    </>
  ),
  clone: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </>
  ),
  picture: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="m4 17 5-5 4 4 3-3 4 4" />
      <circle cx="15.5" cy="9" r="1.5" />
    </>
  ),
  think: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

export type IconName = keyof typeof PATHS;

export const Icon: React.FC<{
  readonly name: string;
  readonly size: number;
  readonly color?: string;
  readonly stroke?: number;
  readonly style?: React.CSSProperties;
}> = ({ name, size, color = "#1b1b1b", stroke = 1.7, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: "block", flex: "none", ...style }}
  >
    {PATHS[name]}
  </svg>
);
