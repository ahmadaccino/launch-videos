import flameKeyframes from "./flame-keyframes.json";
import type { StoreLogoId } from "./data";

export const FLAME_REST_PATH = (() => {
  const f0 = flameKeyframes.frames[0];
  let i = 0;
  return flameKeyframes.template.replace(/\{\}/g, () => f0[i++].toFixed(2));
})();

export const FLAME_INNER_PATH = flameKeyframes.innerPath;

/**
 * Official Firecrawl flame vector with a true transparent inner cutout mask
 * so it renders cleanly on any background (white outro or dark chat card).
 * When `pathId` is provided, Scene 6 drives morph keyframes on that path.
 */
export function firecrawlFlameSvg(options: {
  width: number;
  height: number;
  fill?: string;
  maskId: string;
  pathId?: string;
  className?: string;
}): string {
  const { width, height, fill = "#e6541c", maskId, pathId, className = "" } = options;
  const idAttr = pathId ? ` id="${pathId}"` : "";
  const clsAttr = className ? ` class="${className}"` : "";
  return `<svg${clsAttr} width="${width}" height="${height}" viewBox="108 42 365 516" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <mask id="${maskId}">
      <rect x="0" y="0" width="600" height="600" fill="white" />
      <g transform="translate(300, 470.504) scale(0.96508, 0.96508) translate(-510.283, -685.815)">
        <path d="${FLAME_INNER_PATH}" fill="black" />
      </g>
    </mask>
  </defs>
  <g mask="url(#${maskId})">
    <g transform="translate(293.035, 553.013) scale(0.97724, 0.97724) translate(-533.035, -800.013)">
      <path${idAttr} d="${FLAME_REST_PATH}" fill="${fill}" fill-rule="nonzero" />
    </g>
  </g>
</svg>`;
}

/**
 * Official Firecrawl wordmark SVG (exact 9 letter paths from firecrawl.dev).
 */
export function firecrawlWordmarkSvg(width: number, height: number, fill = "#242424"): string {
  return `<svg width="${width}" height="${height}" viewBox="0 0 79 15" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M0.599609 14.4311V0.576888H9.45474V2.59564H2.87778V6.61335H8.30575V8.57272H2.87778V14.4311H0.599609Z" fill="${fill}"/>
  <path d="M11.9737 2.87272C11.2407 2.87272 10.6663 2.33835 10.6663 1.58626C10.6663 0.83418 11.2407 0.299805 11.9737 0.299805C12.7067 0.299805 13.2812 0.83418 13.2812 1.58626C13.2812 2.33835 12.7067 2.87272 11.9737 2.87272ZM10.8842 14.4311V4.29772H13.0237V14.4311H10.8842Z" fill="${fill}"/>
  <path d="M20.1527 4.29772H20.6281V6.29668H19.6772C17.7755 6.29668 17.1613 7.78105 17.1613 9.3446V14.4311H15.0219V4.29772H16.9236L17.1613 5.82168C17.6764 4.97064 18.4886 4.29772 20.1527 4.29772Z" fill="${fill}"/>
  <path d="M26.1788 14.5498C22.9894 14.5498 20.9886 12.4915 20.9886 9.38418C20.9886 6.2571 22.9894 4.17897 25.9807 4.17897C28.9126 4.17897 30.8738 6.03939 30.9333 9.00814C30.9333 9.26543 30.9135 9.54251 30.8738 9.8196H23.2271V9.95814C23.2865 11.68 24.3761 12.8081 26.06 12.8081C27.3674 12.8081 28.3183 12.155 28.6155 11.0269H30.755C30.3984 13.0258 28.6947 14.5498 26.1788 14.5498ZM23.3064 8.25605H28.7145C28.5362 6.75189 27.4863 5.90085 26.0005 5.90085C24.6336 5.90085 23.4648 6.81126 23.3064 8.25605Z" fill="${fill}"/>
  <path d="M37.2193 14.5498C34.1487 14.5498 32.1875 12.5508 32.1875 9.38418C32.1875 6.2571 34.2081 4.17897 37.2787 4.17897C39.8936 4.17897 41.5181 5.62376 41.9341 7.9196H39.6955C39.4182 6.7321 38.5664 5.9998 37.2391 5.9998C35.5156 5.9998 34.3864 7.38522 34.3864 9.38418C34.3864 11.3633 35.5156 12.729 37.2391 12.729C38.5465 12.729 39.4182 11.9769 39.6757 10.8092H41.9341C41.5379 13.105 39.8144 14.5498 37.2193 14.5498Z" fill="${fill}"/>
  <path d="M48.6034 4.29772H49.0789V6.29668H48.128C46.2262 6.29668 45.6121 7.78105 45.6121 9.3446V14.4311H43.4726V4.29772H45.3744L45.6121 5.82168C46.1272 4.97064 46.9394 4.29772 48.6034 4.29772Z" fill="${fill}"/>
  <path d="M54.3679 4.17897C57.0621 4.17897 58.6073 5.46543 58.6073 7.86022V14.4311H56.7451L56.5668 12.9863C55.8735 13.8967 54.9028 14.5498 53.2981 14.5498C51.0794 14.5498 49.5936 13.4613 49.5936 11.5811C49.5936 9.50293 51.0992 8.33522 53.9519 8.33522H56.4876V7.72168C56.4876 6.59355 55.6754 5.90085 54.2688 5.90085C53.001 5.90085 52.1491 6.4946 51.9907 7.38522H49.8908C50.1087 5.40605 51.8124 4.17897 54.3679 4.17897ZM53.6547 12.8873C55.4376 12.8873 56.4678 11.8383 56.4876 10.2748V9.91855H53.833C52.5057 9.91855 51.7728 10.4133 51.7728 11.4425C51.7728 12.2936 52.4859 12.8873 53.6547 12.8873Z" fill="${fill}"/>
  <path d="M62.7912 14.4311L59.4829 4.29772H61.7413L64.0591 12.0561L66.3768 4.29772H68.3381L70.5568 12.0561L72.9538 4.29772H75.1329L71.7652 14.4311H69.4672L67.3277 7.54355L65.109 14.4311H62.7912Z" fill="${fill}"/>
  <path d="M76.1601 14.4311V0.576888H78.2996V14.4311H76.1601Z" fill="${fill}"/>
</svg>`;
}

/**
 * Official Firecrawl architectural 4-point concave star intersection marker.
 */
export function cornerStarSvg(fill = "#3a3a3a", size = 18): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M10.5 4C10.5 7.31371 7.81371 10 4.5 10H0.5V11H4.5C7.81371 11 10.5 13.6863 10.5 17V21H11.5V17C11.5 13.6863 14.1863 11 17.5 11H21.5V10H17.5C14.1863 10 11.5 7.31371 11.5 4V0H10.5V4Z" fill="${fill}"/>
</svg>`;
}

/**
 * Scene 1: 6 Agent / Harness Icons inside rounded white squircle badges.
 */
export function agentIconSvg(index: 1 | 2 | 3 | 4 | 5 | 6): string {
  switch (index) {
    case 1:
      // OpenAI / ChatGPT official knot vector
      return `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" fill="#181818"/>
</svg>`;
    case 2:
      // Claude terracotta rounded square + white 12-ray starburst
      return `<svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="3" y="3" width="58" height="58" rx="13" fill="#d35f42"/>
  <g transform="translate(32,32)">
    <path d="M-1.5 -21 L1.5 -21 L2.1 -4.8 L10.8 -18.5 L13.4 -16.9 L4.5 -3.6 L19.1 -11.4 L20.5 -8.8 L5.3 -1.7 L21.4 -1.4 L21.4 1.6 L5.2 1.8 L19.4 9.7 L17.9 12.2 L4.1 4.2 L12.8 18.2 L10.2 19.7 L1.9 5.2 L1.3 21.3 L-1.7 21.3 L-2.1 5.2 L-10.9 19.1 L-13.4 17.5 L-4.5 4.0 L-19.2 11.7 L-20.6 9.1 L-5.3 1.7 L-21.3 1.3 L-21.3 -1.7 L-5.3 -1.8 L-19.6 -9.7 L-18.1 -12.3 L-4.1 -4.1 L-12.9 -18.3 L-10.3 -19.8 L-1.9 -5.1 Z" fill="#ffffff"/>
  </g>
</svg>`;
    case 3:
      // Glossy 3D white round robot/character with tilted oval eyes on dark rounded square
      return `<svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="s1-i3-clip"><rect x="3" y="3" width="58" height="58" rx="13"/></clipPath>
    <radialGradient id="s1-i3-sphere" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#e8e8ea"/>
      <stop offset="100%" stop-color="#9e9ea4"/>
    </radialGradient>
  </defs>
  <rect x="3" y="3" width="58" height="58" rx="13" fill="#2a2a2d"/>
  <g clip-path="url(#s1-i3-clip)">
    <circle cx="24" cy="44" r="34" fill="url(#s1-i3-sphere)"/>
    <rect x="20" y="25" width="9.5" height="19" rx="4.75" transform="rotate(-24 24.75 34.5)" fill="#1c1c1e"/>
    <rect x="39" y="19" width="8" height="16.5" rx="4" transform="rotate(-24 43 27.25)" fill="#1c1c1e"/>
  </g>
</svg>`;
    case 4:
      // Blue cursive 'm' vector logo
      return `<svg width="52" height="52" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M10 31.5 C12.5 24, 17 19, 19.5 19.5 C21.8 20, 17.5 36.5, 16.2 44.5 C19.5 34.5, 25.5 21.5, 29.5 21.5 C32.5 21.5, 29.5 35.5, 28 43.5 C32 34.5, 38.5 22.5, 42.5 22.5 C45.8 22.5, 41.2 38.5, 43.5 42.5 C45.2 45.2, 50.5 41.2, 54 34.5" stroke="#4c74e6" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
    case 5:
      // Portrait badge framed inside the crisp white squircle
      return `<img src="assets/agent-icon-5.png" alt="agent" style="width:52px;height:52px;object-fit:contain;border-radius:10px;display:block;" />`;
    case 6:
      // OpenClaw red mascot vector
      return `<svg width="54" height="54" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Antennae -->
  <path d="M26 17 C24 12, 21 10, 18 10" stroke="#e54d58" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M38 17 C40 12, 43 10, 46 10" stroke="#e54d58" stroke-width="2.6" stroke-linecap="round"/>
  <!-- Side claws -->
  <ellipse cx="10.5" cy="33" rx="6.5" ry="5" fill="#e54d58"/>
  <ellipse cx="53.5" cy="33" rx="6.5" ry="5" fill="#e54d58"/>
  <!-- Legs -->
  <rect x="24" y="49" width="4.5" height="8" rx="2.2" fill="#e54d58"/>
  <rect x="35.5" y="49" width="4.5" height="8" rx="2.2" fill="#e54d58"/>
  <!-- Main body -->
  <circle cx="32" cy="33" r="19" fill="#e54d58"/>
  <!-- Eyes -->
  <circle cx="25.5" cy="27.5" r="3.4" fill="#181818"/>
  <circle cx="38.5" cy="27.5" r="3.4" fill="#181818"/>
  <circle cx="26.5" cy="26.5" r="1.1" fill="#a3e635"/>
  <circle cx="39.5" cy="26.5" r="1.1" fill="#a3e635"/>
</svg>`;
  }
}

/**
 * Scene 2: All 6 store brand logos as crisp inline SVGs inside a 56x56 dark rounded tile.
 */
export function storeLogoSvg(id: StoreLogoId): string {
  switch (id) {
    case "walmart":
      return `<svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g stroke="#f5b82e" stroke-width="3.2" stroke-linecap="round">
    <line x1="18" y1="4.5" x2="18" y2="11.5"/>
    <line x1="18" y1="24.5" x2="18" y2="31.5"/>
    <line x1="6.3" y1="11.25" x2="12.35" y2="14.75"/>
    <line x1="23.65" y1="21.25" x2="29.7" y2="24.75"/>
    <line x1="29.7" y1="11.25" x2="23.65" y2="14.75"/>
    <line x1="12.35" y1="21.25" x2="6.3" y2="24.75"/>
  </g>
</svg>`;
    case "sephora":
      return `<svg width="46" height="16" viewBox="0 0 88 18" fill="none" xmlns="http://www.w3.org/2000/svg">
  <text x="44" y="13" text-anchor="middle" fill="#e8e8e8" font-family="SuisseIntl, Inter, sans-serif" font-size="11.5" font-weight="500" letter-spacing="2.4">SEPHORA</text>
</svg>`;
    case "target":
      return `<svg width="30" height="30" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="18" cy="18" r="12.5" stroke="#e10a1a" stroke-width="4.5"/>
  <circle cx="18" cy="18" r="4.5" fill="#e10a1a"/>
</svg>`;
    case "nike":
      return `<svg width="34" height="18" viewBox="0 0 64 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M15.8 20.6C10.2 22.8 5.4 21.8 3.6 18.5C1.9 15.3 3.4 9.7 8.4 3.5C6.1 8.8 6.4 13.1 9.6 14.7C11.9 15.8 15.6 15.4 20.4 14L61.2 2.4L15.8 20.6Z" fill="#ffffff"/>
</svg>`;
    case "amazon":
      return `<svg width="34" height="34" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
  <text x="20" y="25" text-anchor="middle" fill="#ffffff" font-family="SuisseIntl, Inter, sans-serif" font-size="24" font-weight="700">a</text>
  <path d="M8.5 29.5 C15.2 33.8, 24.5 33.8, 30.8 29.5" stroke="#ff9900" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M27.8 28.2 L31.6 29.1 L29.8 32.5" stroke="#ff9900" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
    case "bestbuy":
      return `<svg width="42" height="30" viewBox="0 0 56 36" fill="none" xmlns="http://www.w3.org/2000/svg">
  <text x="8" y="15.5" fill="#ffffff" font-family="SuisseIntl, Inter, sans-serif" font-size="13.5" font-weight="700" letter-spacing="-0.6">BEST</text>
  <text x="10" y="28.5" fill="#ffffff" font-family="SuisseIntl, Inter, sans-serif" font-size="13.5" font-weight="700" letter-spacing="-0.6">BUY</text>
  <path d="M39 22.5 L48.5 22.5 L51 25.5 L48.5 28.5 L39 28.5 Z" fill="#fff000"/>
  <circle cx="41.5" cy="25.5" r="1" fill="#1f1f1f"/>
</svg>`;
  }
}

/**
 * Scene 4 crisp UI action icons & arrows.
 */
export const CHAT_ICONS = {
  chevronDown: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 6.25L8 9.75L11.5 6.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowRight: `<svg width="14" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:inline-block;vertical-align:-1px;margin:0 2px;"><path d="M1.5 6H14M10 2L14 6L10 10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowUpRight: `<svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:inline-block;vertical-align:-1px;margin-left:4px;opacity:0.75;"><path d="M3.5 10.5L10.5 3.5M5 3.5H10.5V9" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  copy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  thumbsUp: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10v11"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/></svg>`,
  thumbsDown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 14V3"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/></svg>`,
  share: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`,
};
