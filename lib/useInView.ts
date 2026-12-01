"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element is on screen. `once` keeps it true after the first hit
 * (for one-shot demos); otherwise it toggles (for pausing loops off-screen).
 */
export function useInView<T extends Element>({
  once = false,
  rootMargin = "0px",
  threshold = 0.15,
}: { once?: boolean; rootMargin?: string; threshold?: number } = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin, threshold]);

  return [ref, inView] as const;
}
