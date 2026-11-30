import React from "react";
import { Interactive, interpolateColors, useCurrentFrame } from "remotion";
import { ease, keys, lerp, tw } from "../lib/anim";
import { inter } from "../lib/fonts";
import { Icon } from "../lib/icons";

export const S42_START = 2273;
export const S42_DURATION = 103;

// Camera, measured on the "Start" node: a pull-back to 100%, then a scroll down the graph.
const CAM_F = [
  2273, 2277, 2281, 2285, 2289, 2293, 2297, 2301, 2305, 2309, 2313, 2317, 2321,
  2325, 2329, 2333, 2337, 2340,
];
const CAM_TOP = [
  420, 390, 336, 284, 260, 248, 230, 208, 190, 172, 152, 138, 116, 62, -38,
  -214, -534, -900,
];
const CAM_S = [
  1.53, 1.517, 1.49, 1.38, 1.246, 1.144, 1.085, 1.034, 1.017, 1, 1, 1, 1, 1, 1,
  1, 1, 1,
];

const SUBS = [
  { label: "Sales subagent", x: 224, w: 468, at: 2286 },
  { label: "Order support", x: 737, w: 454, at: 2282 },
  { label: "FAQ subagent", x: 1236, w: 444, at: 2286 },
];

const LINE = "#dcd7d3";

/**
 * Agent workflow graph: Start fans out to three subagents, a customer question
 * drops in, then the camera scrolls down to the tool calls it triggers.
 */
const FlowNodesInner: React.FC = () => {
  const f = useCurrentFrame() + S42_START;
  const S = keys(f, CAM_F, CAM_S);
  const top = keys(f, CAM_F, CAM_TOP);
  const sx = (wx: number) => 966 + (wx - 966) * S;
  const sy = (wy: number) => top + (wy - 152) * S;
  const stem = tw(f, 2273, 2284, 0, 1, ease.out);
  const fan = tw(f, 2279, 2290, 0, 1, ease.out);
  const lower = tw(f, 2299, 2310, 0, 1, ease.out);
  const ask = tw(f, 2299, 2308, 0, 1, ease.out);
  // second half: tool nodes
  const toolY = keys(
    f,
    [2338, 2340, 2344, 2348, 2352, 2356, 2360, 2364, 2368, 2372, 2376],
    [540, 492, 416, 368, 336, 312, 294, 278, 266, 232, 190],
  );
  const toolW = keys(
    f,
    [2337, 2340, 2344, 2348, 2352],
    [200, 462, 660, 710, 726],
  );
  const tool2W = keys(
    f,
    [2353, 2356, 2360, 2364, 2368],
    [200, 448, 652, 714, 726],
  );
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: inter }}>
      {f < 2340 ? (
        <>
          <svg
            width={1920}
            height={1080}
            style={{ position: "absolute", inset: 0 }}
            fill="none"
            stroke={LINE}
            strokeWidth={2}
          >
            <path d={`M${sx(966)} ${sy(284)}V${sy(284 + 248 * stem)}`} />
            {[458, 1458].map((wx) => {
              const d = wx < 966 ? -1 : 1;
              const reach = Math.abs(wx - 966) * fan;
              return (
                <path
                  key={wx}
                  d={`M${sx(966)} ${sy(330)}q0 ${70 * S} ${d * 70 * S} ${70 * S}h${d * Math.max(0, reach - 140) * S}q${d * 70 * S} 0 ${d * 70 * S} ${70 * S}v${62 * S}`}
                  opacity={fan}
                />
              );
            })}
            {/* everything the subagents hand off to */}
            <path
              d={`M${sx(966)} ${sy(666)}V${sy(666 + 600 * lower)}`}
              opacity={lower}
            />
            <path
              d={`M${sx(458)} ${sy(666)}v${40 * S}q0 ${60 * S} ${-60 * S} ${60 * S}H${sx(458 - 520 * lower)}`}
              opacity={lower}
            />
            <path
              d={`M${sx(1458)} ${sy(666)}v${40 * S}q0 ${60 * S} ${60 * S} ${60 * S}H${sx(1458 + 520 * lower)}`}
              opacity={lower}
            />
          </svg>

          <Interactive.Div
            name="Start node"
            style={{
              position: "absolute",
              left: sx(848),
              top: sy(152),
              width: 236 * S,
              height: 132 * S,
              borderRadius: 36 * S,
              background: "#fff",
              boxShadow: "0 6px 26px rgba(60,40,20,0.05)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 18 * S,
              fontSize: 38 * S,
              fontWeight: 500,
              color: "#111",
            }}
          >
            <Icon name="flag" size={40 * S} color="#111" stroke={1.9} />
            Start
          </Interactive.Div>

          {SUBS.map((n) => {
            const p = tw(f, n.at, n.at + 8, 0, 1, ease.out);
            if (f < n.at) {
              return null;
            }
            const k = S * lerp(1.3, 1, p);
            return (
              <div
                key={n.label}
                style={{
                  position: "absolute",
                  left: sx(n.x + n.w / 2) - (n.w * k) / 2,
                  top: sy(532 + 67) - (134 * k) / 2 + (1 - p) * 90,
                  width: n.w * k,
                  height: 134 * k,
                  borderRadius: 36 * k,
                  background: interpolateColors(
                    f,
                    [n.at + 3, n.at + 10],
                    ["#a9e4d8", "#ffffff"],
                  ),
                  boxShadow: "0 6px 26px rgba(60,40,20,0.05)",
                  opacity: Math.min(1, p * 1.6),
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 44 * k,
                  boxSizing: "border-box",
                  gap: 22 * k,
                  fontSize: 40 * k,
                  color: "#222",
                  whiteSpace: "nowrap",
                }}
              >
                <Icon name="headset" size={40 * k} color="#222" stroke={1.8} />
                {n.label}
              </div>
            );
          })}

          {f >= 2299 ? (
            <div
              style={{
                position: "absolute",
                left: sx(970) - (lerp(344, 626, ask) * S) / 2,
                top: sy(814) + (1 - ask) * 60,
                width: lerp(344, 626, ask) * S,
                height: 100 * S,
                borderRadius: 30 * S,
                background: "#fff",
                boxShadow: "0 6px 26px rgba(60,40,20,0.05)",
                opacity: ask,
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                paddingLeft: 40 * S,
                boxSizing: "border-box",
                gap: 22 * S,
                fontSize: 27 * S,
                fontWeight: 500,
                color: "#222",
                whiteSpace: "nowrap",
              }}
            >
              <Icon
                name="chat"
                size={38 * S}
                color="#222"
                stroke={1.8}
                style={{ flex: "none" }}
              />
              Can I get a refund for my order?
            </div>
          ) : null}
        </>
      ) : null}

      {f >= 2334 ? (
        <>
          <div
            style={{
              position: "absolute",
              left: 965,
              top: 0,
              width: 2,
              height: 1080,
              background: LINE,
              opacity: tw(f, 2334, 2340, 0, 1, ease.linear),
            }}
          />
          {[
            {
              label: "Verify eligibility",
              icon: "wrench",
              y: toolY,
              w: toolW,
              at: 2337,
            },
            {
              label: "Process refund",
              icon: "card",
              y: toolY + 366,
              w: tool2W,
              at: 2353,
            },
          ].map((t) =>
            f >= t.at ? (
              <div
                key={t.label}
                style={{
                  position: "absolute",
                  left: 963 - t.w / 2,
                  top: t.y,
                  width: t.w,
                  height: 200,
                  borderRadius: 46,
                  background: "#000",
                  overflow: "hidden",
                  color: "#fff",
                  fontSize: 61,
                  fontWeight: 400,
                  whiteSpace: "nowrap",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: t.w / 2 - 363,
                    width: 726,
                    height: 200,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 72,
                    boxSizing: "border-box",
                    gap: 54,
                    opacity: tw(f, t.at + 3, t.at + 9, 0, 1, ease.linear),
                  }}
                >
                  <Icon name={t.icon} size={62} color="#fff" stroke={1.7} />
                  {t.label}
                </div>
              </div>
            ) : null,
          )}
        </>
      ) : null}
    </div>
  );
};

export const S42FlowNodes = Interactive.create({
  Component: FlowNodesInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
