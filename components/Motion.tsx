"use client";
import { useEffect, useRef } from "react";
import { stab, sweep, tick } from "../lib/sound";

// Where each element sits when fully "flown out": x (vw), y (px), rotate, scale.
const from: Record<string, number[]> = {
  up: [0, 180, 0, 0.9],
  left: [-60, 0, -6, 1],
  right: [60, 0, 6, 1],
  flip: [0, 160, 8, 0.85],
  pop: [0, 80, -6, 0.5],
};
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const pageTop = (el: HTMLElement | null) => {
  let y = 0;
  for (; el; el = el.offsetParent as HTMLElement | null) y += el.offsetTop;
  return y;
};

export function Motion() {
  const ring = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sections = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && stab()), { rootMargin: "-50% 0px -50% 0px" });
    document.querySelectorAll("main section").forEach((s) => sections.observe(s));

    let lx = 0, ly = 0;
    const move = (e: PointerEvent) => {
      if (ring.current) ring.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      const tearing = (e.target as Element).closest("[data-tear]");
      if (Math.hypot(e.clientX - lx, e.clientY - ly) > (tearing ? 28 : 110)) {
        tick(tearing ? 0.07 : 0.02);
        lx = e.clientX;
        ly = e.clientY;
      }
      sweep(e.clientX / innerWidth);
    };
    // Everything is tied to scroll position, so it plays backwards when you scroll back up.
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-fly]"));
    const lines = Array.from(document.querySelectorAll<HTMLElement>(".timeline"));
    const hero = document.getElementById("home");
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = innerHeight, max = Math.max(1, document.documentElement.scrollHeight - vh);
      if (bar.current) bar.current.style.transform = `scaleX(${scrollY / max})`;
      if (calm) return;
      if (hero) hero.style.setProperty("--z", String(clamp(scrollY / Math.max(1, hero.offsetHeight - vh))));
      items.forEach((el) => {
        const top = pageTop(el), h = el.offsetHeight;
        const delay = (el.offsetLeft > 100 ? 60 : 0) + Number(el.dataset.delay || 0); // right-hand column lands a beat later
        const enter = clamp((vh - (top - scrollY) - delay) / Math.max(1, Math.min(vh * 0.8, vh - (top - max) - delay)));
        const leave = clamp((top + h - scrollY - 60) / Math.min(vh * 0.5, h));
        const p = Math.min(enter, leave), q = (1 - p) ** 2;
        const [x, y, r, s] = from[el.dataset.fly!] ?? from.up;
        el.style.opacity = String(p);
        el.style.transform = p === 1 ? "" : `translate(${x * q}vw, ${(enter < leave ? y : -y) * q}px) rotate(${r * q}deg) scale(${1 - (1 - s) * q})`;
      });
      lines.forEach((el) => el.style.setProperty("--draw", String(calm ? 1 : clamp((vh * 0.75 - (pageTop(el) - scrollY)) / el.offsetHeight))));
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = new ResizeObserver(scroll);
    resize.observe(document.body);
    addEventListener("resize", scroll);
    update();
    addEventListener("pointermove", move);
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("resize", scroll);
      sections.disconnect();
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <>
      <div ref={bar} aria-hidden className="progress" />
      <div ref={ring} aria-hidden className="ring" />
    </>
  );
}
