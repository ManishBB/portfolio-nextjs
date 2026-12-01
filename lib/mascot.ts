/**
 * Original 16×16 pixel mascot: a tiny robot with a terminal-screen head.
 * . empty · a body (accent) · l light (accent-2) · s screen · e eye · g prompt cursor
 */
export const MASCOT_BODY = [
  ".......l........",
  ".......a........",
  "...aaaaaaaaaa...",
  "...assssssssa...",
  "...assssssssa...",
  "...assessessa...",
  "...assssssssa...",
  "...asssggsssa...",
  "...aaaaaaaaaa...",
  ".......aa.......",
  "...laaaaaaaal...",
  "...laaalaaaal...",
  "....aaaaaaaa....",
];

export const MASCOT_LEGS_A = [".....a....a.....", ".....a....a.....", "....aa....aa...."];
export const MASCOT_LEGS_B = ["......a..a......", "......a..a......", ".....aa..aa....."];

export const MASCOT_FILL: Record<string, string> = {
  a: "var(--mascot-body)",
  l: "var(--mascot-light)",
  s: "var(--mascot-screen)",
  e: "var(--mascot-eye)",
  g: "var(--mascot-eye)",
};

export type Pixel = { x: number; y: number; c: string };

export function toPixels(rows: string[], yOffset = 0): Pixel[] {
  const out: Pixel[] = [];
  rows.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c !== ".") out.push({ x, y: y + yOffset, c });
    }),
  );
  return out;
}
