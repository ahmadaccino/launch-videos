import React from 'react';
import {Interactive, useCurrentFrame} from 'remotion';
import {ease, pop, tw} from '../lib/anim';
import {color, display, text} from '../lib/brand';
import {Wordmark} from '../lib/ui';

const DURATION = 145;

/**
 * 0-16    "Book with the provider." resolves out of a blur
 * 44-56   it lifts away
 * 54-78   the wordmark and the invitation arrive in its place
 * 78-145  and hold for a little over two seconds, still drifting in
 */
const SignoffInner: React.FC = () => {
  const f = useCurrentFrame();
  const lineIn = tw(f, 0, 16);
  const lineOut = tw(f, 44, 56, 0, 1, ease.inOut);
  const markIn = tw(f, 54, 70);
  const inviteIn = tw(f, 62, 78);
  return (
    <>
      <Interactive.Div
        name="Book with the provider."
        style={{
          ...display(119),
          position: 'absolute',
          left: 0,
          top: 480,
          width: 1920,
          textAlign: 'center',
          color: color.white,
          opacity: lineIn * (1 - lineOut),
          translate: `0 ${24 * (1 - lineIn) - 36 * lineOut}px`,
          scale: String(0.96 + 0.04 * lineIn + 0.03 * lineOut),
          filter: lineIn < 1 || lineOut > 0 ? `blur(${(1 - lineIn) * 14 + lineOut * 10}px)` : undefined,
        }}
      >
        Book with the provider.
      </Interactive.Div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          scale: String(tw(f, 54, DURATION, 1, 1.035, ease.linear)),
        }}
      >
        <Wordmark width={510} fill={color.white} style={pop(markIn, 0.9, 12)} />
        <Interactive.Div
          name="Invitation"
          style={{
            ...text(36),
            ...pop(inviteIn, 0.94, 8),
            marginTop: 37,
            lineHeight: 1.2,
            color: '#d3e6ff',
            translate: `0 ${14 * (1 - inviteIn)}px`,
          }}
        >
          Ask about TSA PreCheck.
        </Interactive.Div>
      </div>
    </>
  );
};

export const S04Signoff = Interactive.create({
  Component: SignoffInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
