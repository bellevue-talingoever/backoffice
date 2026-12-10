"use client";

import { useEffect, useRef } from "react";

export function BackgroundField() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let queued = false;
    let frame = 0;
    const update = () => {
      queued = false;
      const max = document.body.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      el.style.transform = `translate3d(0, ${(-6 * p).toFixed(2)}%, 0)`;
    };
    const onScroll = () => {
      if (!queued) { queued = true; frame = requestAnimationFrame(update); }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <>
      <div ref={ref} aria-hidden="true" className="bg-field scale-125" />
      <div aria-hidden="true" className="bg-grain" />
    </>
  );
}
