"use client";

import { useEffect, useRef } from "react";

/**
 * §5.2 — sticky 40/60 split. On ≥1024px the left pane stays put while window scroll
 * drives the right pane's scrollTop; the stage is made tall enough to "spend" that range.
 *
 * Differences from the spec sketch (same behaviour, fewer edge cases):
 * - the frame sticks at `top: header-h`, so the scroll origin is `stageTop - header-h`
 *   (otherwise the last header-height of the pane is never reachable);
 * - geometry is measured once per resize, not on every scroll event (no layout thrash);
 * - in-page anchors and keyboard focus inside the pane are mapped back to window scroll.
 */
export function SplitStage({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current!;
    const pane = paneRef.current!;
    const content = pane.firstElementChild as HTMLElement;
    const mq = window.matchMedia("(min-width: 1024px)");

    let origin = 0; // window.scrollY at which the frame becomes sticky
    let range = 0; // how far the pane can scroll

    const headerH = () =>
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 56;

    const measure = () => {
      range = mq.matches ? Math.max(0, pane.scrollHeight - pane.clientHeight) : 0;
      stage.style.setProperty("--right-scroll-range", `${range}px`);
      origin = stage.getBoundingClientRect().top + window.scrollY - headerH();
    };

    const sync = () => {
      if (!mq.matches) return;
      pane.scrollTop = Math.min(Math.max(window.scrollY - origin, 0), range);
    };

    // Focus / scrollIntoView can scroll the overflow:hidden pane directly — translate that to window scroll.
    const onPaneScroll = () => {
      if (!mq.matches) return;
      const expected = Math.min(Math.max(window.scrollY - origin, 0), range);
      if (Math.abs(pane.scrollTop - expected) > 1) {
        window.scrollTo({ top: origin + pane.scrollTop, behavior: "instant" as ScrollBehavior });
      }
    };

    const offsetInPane = (el: HTMLElement) =>
      el.getBoundingClientRect().top - content.getBoundingClientRect().top;

    const scrollToHash = (hash: string, smooth: boolean) => {
      const id = decodeURIComponent(hash.slice(1));
      const el = id && document.getElementById(id);
      if (!el) return false;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const behavior: ScrollBehavior = smooth && !reduce ? "smooth" : ("instant" as ScrollBehavior);
      if (mq.matches && pane.contains(el)) {
        window.scrollTo({ top: origin + Math.min(offsetInPane(el), range), behavior });
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY - headerH();
        window.scrollTo({ top, behavior });
      }
      return true;
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute("href")!;
      if (scrollToHash(hash, true)) {
        e.preventDefault();
        history.pushState(null, "", hash);
      }
    };

    const ro = new ResizeObserver(() => {
      measure();
      sync();
    });
    ro.observe(pane);
    ro.observe(content);
    ro.observe(document.body);

    const onChange = () => {
      measure();
      if (!mq.matches) pane.scrollTop = 0;
      sync();
    };

    window.addEventListener("scroll", sync, { passive: true });
    pane.addEventListener("scroll", onPaneScroll, { passive: true });
    document.addEventListener("click", onClick);
    mq.addEventListener("change", onChange);

    measure();
    sync();
    if (location.hash) requestAnimationFrame(() => scrollToHash(location.hash, false));

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", sync);
      pane.removeEventListener("scroll", onPaneScroll);
      document.removeEventListener("click", onClick);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <div ref={stageRef} className="stage shell">
      <div className="stageRightRail" aria-hidden />
      <div className="frame">
        <div className="leftPane">{left}</div>
        <div ref={paneRef} className="rightPane">
          <div className="rightPaneContent">{right}</div>
        </div>
      </div>
    </div>
  );
}
