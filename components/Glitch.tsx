"use client";
import { useRef } from "react";

const N = 14;

// Text torn into slices: rips only while the cursor moves over it, then mends.
export function Glitch({ text }: { text: string }) {
  const slices = useRef<(HTMLSpanElement | null)[]>([]);
  const state = useRef({ off: Array(N).fill(0), vel: Array(N).fill(0), frame: 0, x: 0 });

  function run() {
    const s = state.current;
    let energy = 0;
    s.off.forEach((_, i) => {
      s.vel[i] = (s.vel[i] - s.off[i] * 0.12) * 0.78;
      s.off[i] += s.vel[i];
      energy += Math.abs(s.off[i]) + Math.abs(s.vel[i]);
      const el = slices.current[i];
      if (el) {
        el.style.transform = `translateX(${s.off[i]}px)`;
        el.style.color = Math.abs(s.off[i]) > 12 ? "var(--accent)" : "";
      }
    });
    if (energy > 1) s.frame = requestAnimationFrame(run);
    else {
      s.frame = 0;
      slices.current.forEach((el) => el && (el.style.transform = ""));
    }
  }

  function move(e: React.PointerEvent<HTMLSpanElement>) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = state.current, r = e.currentTarget.getBoundingClientRect();
    const row = Math.floor(((e.clientY - r.top) / r.height) * N);
    const dir = e.clientX >= s.x ? 1 : -1;
    s.x = e.clientX;
    for (let i = row - 3; i <= row + 3; i++)
      if (i >= 0 && i < N) s.vel[i] += dir * (3 + Math.random() * 9);
    if (!s.frame) s.frame = requestAnimationFrame(run);
  }

  return (
    <span data-tear className="relative block" onPointerMove={move}>
      <span className="text-transparent">{text}</span>
      {Array.from({ length: N }, (_, i) => (
        <span key={i} aria-hidden ref={(el) => { slices.current[i] = el; }} className="absolute inset-0 select-none"
          style={{ clipPath: `inset(${i ? (i * 100) / N : -20}% -20% ${i === N - 1 ? -20 : 100 - ((i + 1) * 100) / N - 0.3}% -20%)` }}>
          {text}
        </span>
      ))}
    </span>
  );
}
