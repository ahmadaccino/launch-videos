import {color, display, fire, fireText} from '../brand';

/** A display line that arrives and leaves by melting (`melt` in fx.ts). `<b>` is the one lit word. */
export const line = (id: string, text: string, o: {top: number; size: number; align?: 'center' | 'left'; left?: number}) =>
  `<div id="${id}" class="ln" data-layout-allow-overflow style="top:${o.top}px;height:${Math.round(o.size * 1.55)}px;font-size:${o.size}px;${o.align === 'left' ? `left:${o.left ?? 0}px;width:${1920 - (o.left ?? 0)}px;text-align:left` : 'left:0;width:1920px;text-align:center'}"><span style="display:block;padding-top:${Math.round(o.size * 0.24)}px">${text}</span></div>`;

/** `ground` is what the line sits on: the lit word runs hotter on dark. */
export const lineCss = (ink: string = color.ink, onDark = true) => `
  .ln { position: absolute; color: ${ink}; ${display(100)} }
  .ln b { font-weight: inherit; -webkit-background-clip: text; background-clip: text; color: transparent; padding: 0 0.06em 0.14em 0; background-image: ${onDark ? fireText : `linear-gradient(90deg, ${fire.blood}, ${fire.red} 50%, ${fire.orange})`}; }
`;

/**
 * A display line split into words (`#<id>-0`, `#<id>-1`, ...) for the kit's `wordReveal`, `landFrom`
 * and the rest. `lit` is the first and last word of the lit phrase: one gradient runs across it.
 */
export const words = (
  id: string,
  text: string,
  o: {top: number; size: number; align?: 'center' | 'left'; left?: number; lit?: readonly [number, number]},
) => {
  const [a, b] = o.lit ?? [-1, -1];
  const n = b - a + 1;
  const spans = text
    .split(' ')
    .map((word, i) => {
      const on = i >= a && i <= b;
      const fill = on ? ` style="background-size:${n * 100}% 100%;background-position:${n > 1 ? ((i - a) / (n - 1)) * 100 : 0}% 0"` : '';
      return `<span id="${id}-${i}" class="word${on ? ' lit' : ''}"${fill}>${word}</span>`;
    })
    .join(' ');
  return `<div id="${id}" class="wl" data-layout-allow-overflow style="top:${o.top}px;font-size:${o.size}px;${o.align === 'left' ? `left:${o.left ?? 0}px;text-align:left` : 'left:0;width:1920px;text-align:center'}">${spans}</div>`;
};

export const wordsCss = (ink: string = color.ink, onDark = true) => `
  .wl { position: absolute; color: ${ink}; ${display(100)} }
  .wl .word { display: inline-block; }
  .wl .lit { -webkit-background-clip: text; background-clip: text; color: transparent; padding-bottom: 0.14em; background-image: ${onDark ? fireText : `linear-gradient(90deg, ${fire.blood}, ${fire.red} 50%, ${fire.orange})`}; }
`;
