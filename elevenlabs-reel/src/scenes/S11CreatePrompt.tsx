import React from "react";
import { Interactive, useCurrentFrame } from "remotion";
import { typed } from "../lib/anim";
import { Caret } from "../lib/Cursor";
import { inter } from "../lib/fonts";
import { Icon } from "../lib/icons";

export const S11_START = 528;
export const S11_DURATION = 70;

const PROMPT = "I need a voice of an ogre for a book.";
const TILES: { icon: string; label: string; x: number }[] = [
  { icon: "wave", label: "Speech", x: 452 },
  { icon: "music", label: "Music", x: 658 },
  { icon: "clone", label: "Voice Clone", x: 862 },
  { icon: "picture", label: "Image", x: 1068 },
  { icon: "video", label: "Video", x: 1274 },
  { icon: "more", label: "More", x: 1480 },
];

/** ElevenCreative home: the prompt is typed into "What would you like to create?". */
const CreatePromptInner: React.FC = () => {
  const f = useCurrentFrame() + S11_START;
  const n = typed(f, 529, 0.7, PROMPT.length);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        fontFamily: inter,
        color: "#111",
      }}
    >
      {/* top bar */}
      <div
        style={{
          position: "absolute",
          left: 372,
          top: 222,
          width: 28,
          height: 24,
          borderRadius: 6,
          border: "2.5px solid #8a8a8a",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 3,
            top: 3,
            width: 7,
            height: 13,
            borderRadius: 2,
            background: "#8a8a8a",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 442,
          top: 219,
          fontSize: 27,
          fontWeight: 500,
        }}
      >
        Home
      </div>
      <Icon
        name="bell"
        size={34}
        color="#222"
        stroke={1.8}
        style={{ position: "absolute", left: 1451, top: 219 }}
      />
      <div
        style={{
          position: "absolute",
          left: 1516,
          top: 204,
          width: 64,
          height: 64,
          borderRadius: "50%",
          border: "4px solid #1b1b1b",
          borderLeftColor: "#d9d9d9",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: "#8a4d43",
            color: "#fff",
            fontSize: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          A
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 1598,
          top: 182,
          width: 6,
          height: 86,
          borderRadius: 3,
          background: "#bdbdbd",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 326,
          top: 285,
          width: 1280,
          height: 2,
          background: "#efefef",
        }}
      />

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 0,
          top: 392,
          width: 1928,
          textAlign: "center",
          fontSize: 54,
          fontWeight: 400,
          letterSpacing: "-0.01em",
        }}
      >
        What would you like to create?
      </Interactive.Div>

      {/* prompt field */}
      <div
        style={{
          position: "absolute",
          left: 366,
          top: 502,
          width: 1200,
          height: 106,
          borderRadius: 53,
          border: "2px solid #ececec",
          boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          fontSize: 32,
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            marginLeft: 21,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 35% 30%, #ffb27a 0%, #f2542d 45%, #c8281d 100%)",
          }}
        />
        <Icon
          name="plus"
          size={34}
          color="#222"
          stroke={1.8}
          style={{ marginLeft: 26 }}
        />
        <div style={{ marginLeft: 22, whiteSpace: "nowrap" }}>
          {PROMPT.slice(0, n)}
          <Caret frame={f} height={34} color="#f08a3c" />
        </div>
        <div
          style={{
            position: "absolute",
            right: 130,
            width: 22,
            height: 22,
            borderRadius: 5,
            border: "2.5px solid #222",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 15,
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: "#8f8f8f",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="up" size={32} color="#fff" stroke={2} />
        </div>
      </div>

      {TILES.map(({ icon, label, x }) => (
        <React.Fragment key={label}>
          <div
            style={{
              position: "absolute",
              left: x - 42,
              top: 670,
              width: 84,
              height: 84,
              borderRadius: 18,
              border: "2px solid #ececec",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name={icon} size={34} color="#555" stroke={1.7} />
          </div>
          <div
            style={{
              position: "absolute",
              left: x - 150,
              top: 774,
              width: 300,
              textAlign: "center",
              fontSize: 28,
              fontWeight: 500,
            }}
          >
            {label}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export const S11CreatePrompt = Interactive.create({
  Component: CreatePromptInner,
  layout: "absolute-fill",
  schema: { ...Interactive.backgroundSchema },
});
