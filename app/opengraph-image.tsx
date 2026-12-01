import { ImageResponse } from "next/og";
import { hero, person, stats } from "@/content/profile";
import { MASCOT_BODY, MASCOT_LEGS_A, toPixels } from "@/lib/mascot";

export const alt = `${person.name} — ${person.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FILL: Record<string, string> = { a: "#6965e6", l: "#a78bfa", s: "#1b1a2e", e: "#86efac", g: "#86efac" };
const pixels = [...toPixels(MASCOT_BODY), ...toPixels(MASCOT_LEGS_A, 13)];

export default function Image() {
  const border = "1px solid rgba(102,102,102,0.35)";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#121212", color: "#ebebeb", padding: 48 }}>
        <div style={{ flex: 1, display: "flex", border, position: "relative" }}>
          <div style={{ width: 480, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 48, borderRight: border }}>
            <div style={{ display: "flex", fontSize: 30, fontWeight: 600, letterSpacing: -0.6 }}>
              {person.name}
              <span style={{ color: "#6965e6" }}>.</span>
            </div>
            <div style={{ display: "flex", position: "relative", width: 160, height: 160 }}>
              {pixels.map((p) => (
                <div key={`${p.x}-${p.y}`} style={{ position: "absolute", left: p.x * 10, top: p.y * 10, width: 10, height: 10, background: FILL[p.c] }} />
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 20, color: "rgba(199,199,199,0.8)" }}>
              <div style={{ width: 10, height: 10, background: "#16a34a" }} />
              Open to freelance & collaborations · {person.location}
            </div>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: 56, gap: 28 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}><div style={{ fontSize: 22, color: "#a78bfa" }}>{person.role}</div><div style={{ fontSize: 54, fontWeight: 500, letterSpacing: -2, lineHeight: 1.05 }}>{hero.h1}</div></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 22, color: "rgba(199,199,199,0.8)" }}>
              {stats.slice(0, 3).map((s) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 6, height: 6, background: "#6965e6" }} />
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
