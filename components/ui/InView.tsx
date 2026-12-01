"use client";

import { useInView } from "@/lib/useInView";

/**
 * Wraps a section: sets data-inview so CSS pauses looping animations off-screen,
 * and exposes the state to children via a render prop if needed.
 */
export function InView({
  as: As = "section",
  id,
  className,
  children,
  "aria-labelledby": labelledBy,
}: {
  as?: "section" | "div";
  id?: string;
  className?: string;
  children: React.ReactNode;
  "aria-labelledby"?: string;
}) {
  const [ref, inView] = useInView<HTMLElement>({ rootMargin: "100px" });
  return (
    <As ref={ref as React.Ref<HTMLDivElement>} id={id} className={className} data-inview={inView} aria-labelledby={labelledBy}>
      {children}
    </As>
  );
}
