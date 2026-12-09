"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

export type AtmosphereKind = "dust" | "stars" | "hatch";

/*
 * The air of a chapter, drawn behind its statue on one small canvas.
 *   dust   marble chips like the statues' tiles, drifting up through the light
 *   stars  a deep field in three layers that shift with the scroll, and one
 *          faint constellation
 *   hatch  the diagonal lines of an engraving, sliding with the scroll
 * Faint on purpose. Runs only while on screen; reduced motion gets one
 * still frame. `progress` is the opener's scroll progress (0..1).
 */
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function Atmosphere({ kind, progress }: { kind: AtmosphereKind; progress: MotionValue<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = rand(kind === "dust" ? 3 : kind === "stars" ? 11 : 29);
    let w = 0, h = 0, dpr = 1, raf = 0, inView = false;
    const t0 = performance.now();

    // particles are stored in unit space (0..1) so a resize keeps the field
    const dust = Array.from({ length: 170 }, () => ({
      x: r(), y: r(), s: 1.4 + r() * 2.8, v: 0.012 + r() * 0.03, a: 0.14 + r() * 0.36, ph: r() * 6.28, green: r() < 0.08,
    }));
    const stars = Array.from({ length: 220 }, () => ({
      x: r(), y: r(), s: 0.5 + r() * 1.3, layer: Math.floor(r() * 3), ph: r() * 6.28, a: 0.25 + r() * 0.6,
    }));
    // one constellation: a short path through nearby stars in the upper right
    const conste = [[0.7, 0.2], [0.76, 0.16], [0.83, 0.22], [0.8, 0.3], [0.88, 0.34], [0.74, 0.31]];

    const size = () => {
      const b = canvas.getBoundingClientRect();
      dpr = Math.min(2, devicePixelRatio || 1);
      w = b.width; h = b.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = reduce ? 0 : (now - t0) / 1000;
      const p = progress.get();
      ctx.clearRect(0, 0, w, h);
      if (kind === "dust") {
        for (const d of dust) {
          // rise slowly, sway, and lift a little further with the scroll
          const y = (((d.y - t * d.v - p * 0.18) % 1) + 1) % 1;
          const x = d.x + Math.sin(t * 0.4 + d.ph) * 0.006;
          ctx.globalAlpha = d.a * (0.6 + 0.4 * Math.sin(t * 0.8 + d.ph));
          ctx.fillStyle = d.green ? "#9bc97e" : "#eef0e6";
          ctx.fillRect(x * w, y * h, d.s, d.s);
        }
      } else if (kind === "stars") {
        for (const s of stars) {
          // nearer layers move further as you scroll
          const y = (((s.y - p * (0.04 + s.layer * 0.06)) % 1) + 1) % 1;
          ctx.globalAlpha = s.a * (0.65 + 0.35 * Math.sin(t * (0.6 + s.layer * 0.3) + s.ph));
          ctx.fillStyle = "#eef0e6";
          ctx.beginPath();
          ctx.arc(s.x * w, y * h, s.s, 0, 6.283);
          ctx.fill();
        }
        // the constellation draws itself in over the first half of the opener
        const k = Math.min(1, p * 2.2);
        const pts = conste.map(([x, y]) => [x * w, (y - p * 0.1) * h]);
        ctx.globalAlpha = 0.22;
        ctx.strokeStyle = "#9bc97e";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        const segs = (pts.length - 1) * k;
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i <= Math.floor(segs) && i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        const i0 = Math.floor(segs), f = segs - i0;
        if (i0 < pts.length - 1 && f > 0) ctx.lineTo(pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * f, pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * f);
        ctx.stroke();
        ctx.globalAlpha = 0.7;
        ctx.fillStyle = "#9bc97e";
        for (const [x, y] of pts.slice(0, Math.ceil(segs) + 1)) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, 6.283); ctx.fill(); }
      } else {
        // engraving: fine diagonal lines, denser toward the lower left, sliding with the scroll
        const gap = 9;
        const shift = (p * 60 + t * 3) % gap;
        ctx.strokeStyle = "#eef0e6";
        ctx.lineWidth = 0.9;
        for (let c = -h; c < w + h; c += gap) {
          const x = c + shift;
          const fade = Math.max(0, 1 - (x + h * 0.3) / (w * 1.1));
          ctx.globalAlpha = 0.04 + 0.13 * fade;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x - h * 0.6, h);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (inView) draw(now);
    };
    size();
    const ro = new ResizeObserver(() => { size(); draw(performance.now()); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting));
    io.observe(canvas);
    if (reduce) draw(t0);
    else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [kind, progress]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 block h-full w-full max-w-full" />;
}
