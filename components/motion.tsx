"use client";

import { useEffect, useRef, type ElementType } from "react";
import { cn } from "@/lib/cn";

function markReady() {
  document.documentElement.setAttribute("data-reveal-ready", "");
}

type RevealProps = {
  children?: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "mask" | "scale" | "tile" | "left" | "right";
  as?: ElementType;
  /** scroll: animeert in beeld; load: direct bij laden; group: via omliggende Stagger */
  on?: "scroll" | "load" | "group";
  amount?: number;
};

export function Reveal({ children, className, delay = 0, variant = "up", as: Tag = "div", on = "scroll", amount = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    markReady();
    if (on !== "scroll") return;
    const el = ref.current;
    if (!el) return;
    const show = () => el.setAttribute("data-reveal-in", "");
    if (typeof IntersectionObserver === "undefined") return show();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) { show(); io.disconnect(); }
      },
      { threshold: amount, rootMargin: "0px 0px -100px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [amount, on]);
  const style = delay > 0 ? ({ "--reveal-delay": `${Math.round(delay * 1000)}ms` } as React.CSSProperties) : undefined;
  if (on === "load")
    return (
      <Tag data-reveal-load={variant} className={className} style={style}>
        {children}
      </Tag>
    );
  return (
    <Tag ref={ref} data-reveal={variant} className={className} style={style}>
      {children}
    </Tag>
  );
}

export function Stagger({ children, className, as: Tag = "div" }: { children?: React.ReactNode; className?: string; as?: ElementType }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    markReady();
    const el = ref.current;
    if (!el) return;
    const show = () => el.setAttribute("data-stagger-in", "");
    if (typeof IntersectionObserver === "undefined") return show();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) { show(); io.disconnect(); }
      },
      { threshold: 0, rootMargin: "0px 0px -80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} data-stagger="" className={className}>
      {children}
    </Tag>
  );
}

export function Parallax({ children, speed = 0.18, className }: { children?: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let queued = false;
    const update = () => {
      queued = false;
      const r = el.getBoundingClientRect();
      const y = -((r.top + r.height / 2 - window.innerHeight / 2) * speed);
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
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
  }, [speed]);
  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

export function Spotlight({ children, className, as: Tag = "div" }: { children?: React.ReactNode; className?: string; as?: ElementType }) {
  const ref = useRef<HTMLElement>(null);
  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--pointer-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--pointer-y", `${e.clientY - r.top}px`);
  }
  return (
    <Tag ref={ref} onPointerMove={onPointerMove} className={cn("spotlight group/spot", className)}>
      <span aria-hidden="true" className="spotlight-layer group-hover/spot:opacity-100" />
      {children}
    </Tag>
  );
}

export function CountUp({ value, suffix = "", duration = 1400, className }: { value: number; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    el.textContent = `0${suffix}`;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(eased * value)}${suffix}`;
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [value, suffix, duration]);
  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
