import React from "react";
import {
  AbsoluteFill,
  Interactive,
  interpolateColors,
  useCurrentFrame,
} from "remotion";
import { ease, fade, keys, lerp, tw, typed } from "../lib/anim";
import { Caret, Cursor } from "../lib/Cursor";
import { inter } from "../lib/fonts";
import { Grain } from "../lib/Grain";
import { Icon } from "../lib/icons";
import { ProductWordmark } from "../lib/ProductWordmark";
import { Wordmark } from "../lib/Wordmark";

/* ===================== 3014-3114 ElevenAgents Architect + prompt ========== */

export const S55_START = 3014;
export const S55_DURATION = 100;

const QUESTION = "Why do customers ask to talk to a person?";

/** Blue-violet light-leak plate behind the Architect prompt. */
const Dusk: React.FC<{ readonly f: number }> = ({ f }) => (
  <AbsoluteFill style={{ background: "#a9bbc5", overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        inset: "-25%",
        filter: "blur(80px)",
        rotate: "-32deg",
      }}
    >
      {[
        { c: "#dfe3e8", x: 78, y: 18, w: 60, h: 30 },
        { c: "#8b9dcc", x: 40 + Math.sin(f / 50) * 4, y: 44, w: 80, h: 22 },
        { c: "#3b3f78", x: 36, y: 62 + Math.cos(f / 44) * 3, w: 70, h: 16 },
        { c: "#5a2440", x: 48, y: 76, w: 64, h: 14 },
        { c: "#9aa9bd", x: 80, y: 80, w: 60, h: 34 },
        { c: "#b9c8cf", x: 14, y: 26, w: 50, h: 34 },
      ].map((l, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${l.x}%`,
            top: `${l.y}%`,
            width: `${l.w}%`,
            height: `${l.h}%`,
            translate: "-50% -50%",
            borderRadius: "50%",
            background: l.c,
          }}
        />
      ))}
    </div>
  </AbsoluteFill>
);

/**
 * The Architect lockup dissolves into a dusk gradient; the camera sits tight on
 * the "Customer support agent" prompt, pulls back as the question is typed, and
 * the pointer goes to send.
 */
const ArchitectInner: React.FC = () => {
  const f = useCurrentFrame() + S55_START;
  const lockup = tw(f, 3018, 3032, 1, 0, ease.inOut);
  const dusk = tw(f, 3018, 3034, 0, 1, ease.inOut);
  // camera on the prompt card (anchor = card top-left, measured)
  const Z = keys(
    f,
    [3035, 3040, 3050, 3055, 3068],
    [2.72, 2.686, 2.65, 2.6, 1],
    ease.inOut,
  );
  const ax = keys(
    f,
    [3035, 3040, 3050, 3055, 3068, 3090, 3108],
    [210, 212, 216, 222, 470, 466, 472],
    ease.inOut,
  );
  const ay = keys(
    f,
    [3035, 3040, 3050, 3055, 3068],
    [194, 198, 208, 214, 404],
    ease.inOut,
  );
  const cardIn = tw(f, 3030, 3038, 0, 1, ease.out);
  const n = typed(f, 3048, 1.2, QUESTION.length);
  const done = n >= QUESTION.length;
  const frame = tw(f, 3056, 3068, 0, 1, ease.inOut);
  const cx = keys(
    f,
    [3060, 3070, 3082, 3090, 3108],
    [1700, 1462, 1420, 1418, 1418],
    ease.soft,
  );
  const cy = keys(
    f,
    [3060, 3070, 3082, 3090, 3108],
    [900, 765, 668, 652, 652],
    ease.soft,
  );
  const press = fade(f, 3098, 3102, 3110, 3114);
  return (
    <>
      {/* lockup on paper, with its construction outlines */}
      <AbsoluteFill
        style={{ opacity: lockup, filter: `blur(${(1 - lockup) * 14}px)` }}
      >
        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute", inset: 0 }}
          fill="none"
          stroke="#e6e2dd"
          strokeWidth={2}
        >
          {[
            [755, 330, 410, 420],
            [500, 300, 300, 480],
            [1150, 300, 300, 480],
            [735, 70, 450, 280],
            [735, 730, 450, 280],
          ].map(([x, y, w, h]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={48} />
          ))}
        </svg>
        <ProductWordmark
          id="s55"
          t={60}
          product="Agents"
          suffix="Architect"
          x0={593}
          y0={513}
          capH={48.5}
          gap={12}
          suffixInk="#7c81a9"
        />
      </AbsoluteFill>

      {/* dusk plate (framed like a window once the camera pulls back) */}
      <div
        style={{
          position: "absolute",
          inset: lerp(0, 14, frame),
          borderRadius: lerp(0, 16, frame),
          overflow: "hidden",
          opacity: dusk,
        }}
      >
        <Dusk f={f} />
        <Grain opacity={0.16} blend="soft-light" />
      </div>

      {/* prompt card */}
      <div
        style={{
          position: "absolute",
          left: ax,
          top: ay,
          width: 970,
          height: 274,
          transformOrigin: "0 0",
          scale: String(Z),
          borderRadius: 26,
          background: "#fff",
          boxShadow: "0 14px 50px rgba(20,20,50,0.16)",
          fontFamily: inter,
          opacity: cardIn,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 18,
            top: 18,
            width: 388,
            height: 44,
            borderRadius: 22,
            border: "1.5px solid #e2e2e2",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            paddingLeft: 12,
            gap: 10,
            fontSize: 23,
            fontWeight: 500,
            color: interpolateColors(f, [3038, 3048], ["#8a8a8a", "#161616"]),
            whiteSpace: "nowrap",
          }}
        >
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: "#3a3a3a",
              flex: "none",
            }}
          />
          Customer support agent
          <Icon
            name="x"
            size={18}
            color="#8a8a8a"
            stroke={2}
            style={{ marginLeft: 8 }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 26,
            top: 104,
            fontSize: 34,
            color: done ? "#1a1a1a" : "#a9a9a9",
            whiteSpace: "nowrap",
          }}
        >
          {QUESTION.slice(0, n)}
          {done ? null : <Caret frame={f} height={36} color="#555" />}
        </div>
        <Icon
          name="at"
          size={36}
          color="#111"
          stroke={2.1}
          style={{ position: "absolute", left: 24, bottom: 30 }}
        />
        <div
          style={{
            position: "absolute",
            right: 22,
            bottom: 22,
            width: 62,
            height: 62,
            borderRadius: "50%",
            background: interpolateColors(
              press,
              [0, 1],
              ["#0c0c0c", "#5a2136"],
            ),
            scale: String(1 - press * 0.08),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="up" size={30} color="#fff" stroke={2.2} />
        </div>
      </div>
      {f >= 3060 ? <Cursor x={cx} y={cy} size={40} /> : null}
    </>
  );
};

export const S55Architect = Interactive.create({
  Component: ArchitectInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ===================== 3170-3226 thought + reply =========================== */

export const S59_START = 3170;
export const S59_DURATION = 56;

const FINDING = [
  "62%",
  "of",
  "transfer",
  "requests",
  "come",
  "right",
  "\n",
  "after",
  "a",
  "failed",
  "account",
  "lookup.",
];
const REPLY: { t: string; mention?: boolean }[] = [
  { t: "Sounds great! Use " },
  { t: "@shopify", mention: true },
  { t: " for the order\nlookup and send the confirmation over " },
  { t: "@whatsapp", mention: true },
];

const ThoughtInner: React.FC = () => {
  const f = useCurrentFrame() + S59_START;
  const lift = keys(f, [3198, 3212], [0, -105], ease.inOut);
  const cardIn = tw(f, 3182, 3190, 0, 1, ease.out);
  const replyIn = tw(f, 3203, 3212, 0, 1, ease.out);
  const replyChars = typed(f, 3204, 9, 200);
  let used = 0;
  return (
    <>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #e8e4df 0%, #f4f2ef 45%, #fdfcfc 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: lift,
          width: 1920,
          height: 1080,
          fontFamily: inter,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 305,
            top: 338,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 23,
            color: "#9b9894",
            opacity: tw(f, 3171, 3178, 0, 1, ease.linear),
          }}
        >
          <Icon name="think" size={24} color="#9b9894" stroke={1.8} />
          Thought for 1s
        </div>
        <div
          style={{
            position: "absolute",
            left: 305,
            top: 380,
            fontSize: 33,
            lineHeight: "48px",
            color: "#2a2826",
            whiteSpace: "pre",
          }}
        >
          {FINDING.map((w, i) =>
            w === "\n" ? (
              <br key={i} />
            ) : (
              <span
                key={i}
                style={{
                  opacity: tw(
                    f,
                    3179 + i * 1.4,
                    3184 + i * 1.4,
                    0,
                    1,
                    ease.linear,
                  ),
                }}
              >
                {w}{" "}
              </span>
            ),
          )}
        </div>
        <Interactive.Div
          name="Proposed fix"
          style={{
            position: "absolute",
            left: 305,
            top: 470 + (1 - cardIn) * 30,
            width: 780,
            height: 140,
            borderRadius: 18,
            background: "#f3f1ee",
            border: "1.5px solid #e6e3df",
            boxSizing: "border-box",
            padding: "26px 32px",
            opacity: cardIn,
          }}
        >
          <div
            style={{
              fontSize: 29,
              fontWeight: 500,
              color: "#1e1c1a",
              lineHeight: "40px",
            }}
          >
            Proposed fix: New procedure
          </div>
          <div style={{ fontSize: 23, color: "#8f8b86", lineHeight: "38px" }}>
            Offer email + order number when account lookup fails
          </div>
        </Interactive.Div>

        {f >= 3203 ? (
          <div
            style={{
              position: "absolute",
              left: 720,
              top: 703,
              width: 896,
              height: 266,
              borderRadius: 28,
              background: "#fff",
              boxShadow: "0 10px 40px rgba(40,30,20,0.07)",
              boxSizing: "border-box",
              padding: "34px 34px",
              opacity: replyIn,
              scale: String(lerp(0.92, 1, replyIn)),
              transformOrigin: "100% 100%",
            }}
          >
            <div
              style={{
                fontSize: 30.5,
                lineHeight: "46px",
                color: "#22201e",
                whiteSpace: "pre",
              }}
            >
              {REPLY.map((p, i) => {
                const shown = p.t.slice(0, Math.max(0, replyChars - used));
                used += p.t.length;
                return p.mention ? (
                  <span
                    key={i}
                    style={{
                      color: "#2f7fc1",
                      background: shown ? "#e3f0fb" : "transparent",
                      borderRadius: 6,
                    }}
                  >
                    {shown}
                  </span>
                ) : (
                  <span key={i}>{shown}</span>
                );
              })}
            </div>
            <div
              style={{
                position: "absolute",
                left: 28,
                bottom: 30,
                display: "flex",
                gap: 16,
                opacity: tw(f, 3210, 3216, 0, 1, ease.linear),
              }}
            >
              {["Whatsapp", "Shopify"].map((c) => (
                <div
                  key={c}
                  style={{
                    height: 60,
                    padding: "0 22px 0 18px",
                    borderRadius: 14,
                    border: "1.5px solid #e4e1dd",
                    boxSizing: "border-box",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    fontSize: 24,
                    fontWeight: 500,
                    color: "#22201e",
                  }}
                >
                  <Icon
                    name={c === "Shopify" ? "card" : "chat"}
                    size={26}
                    color="#22201e"
                    stroke={1.8}
                  />
                  {c}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
};

export const S59Thought = Interactive.create({
  Component: ThoughtInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});

/* ===================== 3226-3347 ElevenLabs MCP in Claude ================== */

export const S60_START = 3226;
export const S60_DURATION = 121;

const Spark: React.FC<{ readonly size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="-12 -12 24 24"
    style={{ flex: "none" }}
  >
    {new Array(12).fill(0).map((_, i) => (
      <path
        key={i}
        d="M0 -2.2 L1.15 -11 L-1.15 -11 Z"
        fill="#d97757"
        transform={`rotate(${i * 30 + (i % 2) * 6}) scale(${i % 3 === 0 ? 1 : 0.86})`}
      />
    ))}
    <circle r="2.6" fill="#d97757" />
  </svg>
);

const SERIF = 'Georgia, "Times New Roman", serif';

/**
 * "ElevenLabs MCP — Claude": the lockup collapses into Claude's greeting, the
 * camera dives to the + button, and the ElevenLabs connector gets added.
 */
const ClaudeMcpInner: React.FC = () => {
  const f = useCurrentFrame() + S60_START;

  /* 3226-3289: lockup -> greeting */
  const left = tw(f, 3232, 3241, 1, 0, ease.inOut);
  const claudeX = keys(
    f,
    [3226, 3234, 3240, 3252, 3262],
    [1108, 1108, 880, 745, 745],
    ease.inOut,
  );
  const claudeY = keys(f, [3246, 3262], [540, 430], ease.inOut);
  const greet = tw(f, 3256, 3266, 0, 1, ease.linear);
  const box = tw(f, 3258, 3270, 0, 1, ease.out);

  /* 3289-3311: tight on the composer */
  const push = keys(f, [3289, 3311], [0, 1], ease.soft);
  const hot = tw(f, 3300, 3305, 0, 1, ease.linear);

  /* 3311-3347: connector card */
  const z = keys(f, [3311, 3347], [1, 1.075]);
  const lit = tw(f, 3318, 3328, 0, 1, ease.linear);
  const added = tw(f, 3334, 3340, 0, 1, ease.out);

  if (f < 3289) {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          fontFamily: inter,
          color: "#fff",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 495,
            top: 516,
            display: "flex",
            alignItems: "center",
            gap: 14,
            opacity: left,
            filter: `blur(${(1 - left) * 8}px)`,
            translate: `${(1 - left) * 60}px 0`,
          }}
        >
          <Wordmark
            height={46}
            fill={interpolateColors(f, [3234, 3242], ["#ffffff", "#c98b7a"])}
          />
          <span
            style={{
              fontSize: 59,
              color: "#bcbcbc",
              letterSpacing: "-0.03em",
              marginLeft: 6,
            }}
          >
            MCP
          </span>
          <span
            style={{
              width: 62,
              height: 2,
              background: "#6a6a6a",
              marginLeft: 10,
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: claudeX,
            top: claudeY,
            translate: "0 -50%",
            display: "flex",
            alignItems: "center",
            gap: lerp(12, 16, greet),
            fontFamily: SERIF,
            fontSize: keys(f, [3240, 3252, 3262], [62, 46, 44]),
            whiteSpace: "nowrap",
          }}
        >
          <Spark size={keys(f, [3240, 3252], [58, 44])} />
          <span style={{ position: "relative" }}>
            <span style={{ opacity: 1 - greet }}>Claude</span>
            <span
              style={{ position: "absolute", left: 0, top: 0, opacity: greet }}
            >
              Welcome back, Elle
            </span>
          </span>
        </div>
        {f >= 3258 ? (
          <div
            style={{
              position: "absolute",
              left: 515,
              top: 525 + (1 - box) * 26,
              width: 905,
              height: 120,
              borderRadius: 22,
              background: "#303030",
              border: "1.5px solid #3d3d3d",
              boxSizing: "border-box",
              opacity: box,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 22,
                top: 18,
                fontSize: 21,
                color: "#9a9a9a",
              }}
            >
              How can I help you today?
            </div>
            <Icon
              name="plus"
              size={22}
              color="#d0d0d0"
              stroke={1.8}
              style={{ position: "absolute", left: 20, bottom: 16 }}
            />
            <div
              style={{
                position: "absolute",
                right: 66,
                bottom: 16,
                fontSize: 16,
                color: "#b0b0b0",
              }}
            >
              Sonnet 4.5 ⌄
            </div>
            <Icon
              name="mic"
              size={20}
              color="#b0b0b0"
              stroke={1.8}
              style={{ position: "absolute", right: 26, bottom: 16 }}
            />
          </div>
        ) : null}
        {f >= 3262 ? (
          <Cursor
            x={keys(f, [3262, 3276, 3288], [860, 720, 600], ease.soft)}
            y={keys(f, [3262, 3276, 3288], [1090, 800, 660], ease.soft)}
            size={30}
            fill="#ffffff"
            stroke="#1f1f1f"
          />
        ) : null}
      </div>
    );
  }

  if (f < 3311) {
    const x = lerp(350, 2275 - 1920 - 15, push);
    return (
      <div style={{ position: "absolute", inset: 0, fontFamily: inter }}>
        <div
          style={{
            position: "absolute",
            left: x,
            top: 135,
            width: 2600,
            height: 760,
            borderRadius: 70,
            background: "#353535",
            border: "3px solid #454545",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 112,
              top: 138,
              fontSize: 124,
              color: "#a9a9a9",
              letterSpacing: "-0.02em",
              whiteSpace: "nowrap",
            }}
          >
            How can I help you today?
          </div>
          <div
            style={{
              position: "absolute",
              left: 100,
              top: 430,
              width: 250,
              height: 250,
              borderRadius: 48,
              background: `rgba(104,98,92,${hot})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon
              name="plus"
              size={130}
              color={interpolateColors(hot, [0, 1], ["#ffffff", "#f0a58c"])}
              stroke={1.6}
            />
          </div>
        </div>
        <Cursor
          x={keys(
            f,
            [3289, 3300, 3311],
            [x + 310, x + 260, x + 250],
            ease.soft,
          )}
          y={keys(f, [3289, 3300, 3311], [940, 760, 740], ease.soft)}
          size={170}
          fill="#ffffff"
          stroke="#1f1f1f"
        />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        fontFamily: inter,
        scale: String(z),
      }}
    >
      <Interactive.Div
        name="Connector card"
        style={{
          position: "absolute",
          left: 296,
          top: 340,
          width: 1340,
          height: 414,
          borderRadius: 44,
          background: "#2b2b2a",
          border: "2px solid #3a3a39",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 66,
            top: 62,
            width: 134,
            height: 134,
            borderRadius: 26,
            background: interpolateColors(lit, [0, 1], ["#8d8d8d", "#ffffff"]),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <div style={{ width: 13, height: 52, background: "#111" }} />
          <div style={{ width: 13, height: 52, background: "#111" }} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 250,
            top: 98,
            fontSize: 52,
            color: interpolateColors(lit, [0, 1], ["#8d8d8d", "#ffffff"]),
            display: "flex",
            alignItems: "center",
            gap: 22,
          }}
        >
          ElevenLabs
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "2.5px solid #6c6c6c",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="check" size={20} color="#6c6c6c" stroke={2.4} />
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 66,
            top: 258,
            fontSize: 41,
            color: "#7a7a78",
            opacity: lerp(0.25, 1, lit),
            whiteSpace: "nowrap",
          }}
        >
          Create and manage ElevenLabs voice agents in your chat
        </div>
        <div
          style={{
            position: "absolute",
            right: 78,
            top: 92,
            width: 72,
            height: 72,
          }}
        >
          <Icon
            name="plus"
            size={72}
            color="#fff"
            stroke={1.5}
            style={{ position: "absolute", opacity: 1 - added }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background: "#8bdba3",
              scale: String(added),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="check" size={46} color="#fff" stroke={2.6} />
          </div>
        </div>
      </Interactive.Div>
      <Cursor
        x={keys(
          f,
          [3311, 3324, 3334, 3347],
          [1590, 1548, 1546, 1560],
          ease.soft,
        )}
        y={keys(f, [3311, 3324, 3334, 3347], [520, 478, 474, 480], ease.soft)}
        size={74}
        fill="#ffffff"
        stroke="#1f1f1f"
      />
    </div>
  );
};

export const S60ClaudeMcp = Interactive.create({
  Component: ClaudeMcpInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
