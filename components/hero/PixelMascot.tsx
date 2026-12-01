"use client";

import { useState } from "react";
import { MASCOT_BODY, MASCOT_FILL, MASCOT_LEGS_A, MASCOT_LEGS_B, toPixels } from "@/lib/mascot";

const body = toPixels(MASCOT_BODY);
const eyes = body.filter((p) => p.c === "e");
const rest = body.filter((p) => p.c !== "e");
const legsA = toPixels(MASCOT_LEGS_A, 13);
const legsB = toPixels(MASCOT_LEGS_B, 13);

const REACTIONS = [
  { name: "jump", css: "jump 0.5s steps(4, end) 1" },
  { name: "shake", css: "shake 0.25s step-end 4" },
  { name: "dance", css: "dance 0.8s step-end 2" },
] as const;

function Rects({ pixels }: { pixels: { x: number; y: number; c: string }[] }) {
  return pixels.map((p) => <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width="1" height="1" fill={MASCOT_FILL[p.c]} />);
}

export function MascotSvg({ size = 24, walking = true }: { size?: number; walking?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden>
      <Rects pixels={rest} />
      <g style={{ transformBox: "fill-box", transformOrigin: "center", animation: "blink 4s step-end infinite" }}>
        <Rects pixels={eyes} />
      </g>
      <g className="mascot-frame-a" style={walking ? { animation: "walk-a 0.5s step-end infinite" } : undefined}>
        <Rects pixels={legsA} />
      </g>
      <g className="mascot-frame-b" style={walking ? { animation: "walk-b 0.5s step-end infinite" } : { opacity: 0 }}>
        <Rects pixels={legsB} />
      </g>
    </svg>
  );
}

/** Walks left↔right along its container's top edge. Click for a reaction. */
export function PixelMascot() {
  const [n, setN] = useState(0);
  const [active, setActive] = useState<string | null>(null);

  const react = () => {
    const r = REACTIONS[n % REACTIONS.length];
    setN((x) => x + 1);
    setActive(null);
    requestAnimationFrame(() => setActive(r.css));
  };

  return (
    <div
      className="mascot-track pointer-events-none absolute inset-x-0 bottom-full"
      style={{ animation: "mascot-roam 26s linear infinite" }}
    >
      <div className="mascot-face w-7" style={{ animation: "mascot-face 26s linear infinite" }}>
        <button
          type="button"
          onClick={react}
          aria-label="Poke the pixel robot"
          title="Poke me"
          className="pointer-events-auto block cursor-pointer p-0.5"
        >
          <span
            className="block"
            style={active ? { animation: active } : undefined}
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget) setActive(null);
            }}
          >
            <MascotSvg />
          </span>
        </button>
      </div>
    </div>
  );
}
