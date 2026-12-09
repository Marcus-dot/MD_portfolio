"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const W = 1440;
const H = 200;
const STEPS = 72; // samples along the edge: plenty for a smooth curve

/*
 * Where one room gives way to the next: the incoming sheet's edge is a soft
 * wave that billows as it rises up the screen and settles flat as it lands,
 * like paper laid down on a desk. Two slow waves, travelling in opposite
 * directions, make it look alive rather than drawn. A blurred copy of the
 * edge sits just above it as the sheet's shadow.
 *
 * from  colour of the room above
 * to    colour of the sheet coming in
 */
function edge(p: number, seed: number, still: boolean) {
  // lift: how much the edge billows; it calms as the sheet lands
  const lift = still ? 0.35 : Math.max(0, 1 - p * 1.25);
  const amp = 26 + 58 * lift;
  const phase = still ? 0.6 : p * Math.PI * 2.2;
  const base = 120 - 40 * (1 - lift);
  let d = `M0 ${H}`;
  for (let i = 0; i <= STEPS; i++) {
    const x = (i / STEPS) * W;
    const t = i / STEPS;
    const y =
      base +
      Math.sin(t * Math.PI * 1.6 + phase + seed) * amp * 0.62 +
      Math.sin(t * Math.PI * 3.4 - phase * 1.4 + seed * 2) * amp * 0.28 +
      // the corners stay pinned lower, so the sheet looks held at its sides
      Math.sin(t * Math.PI) * -amp * 0.35;
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d + ` L${W} ${H} Z`;
}

export default function PaperEdge({ from, to, seed = 0 }: { from: string; to: string; seed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end 30%"] });
  const d: MotionValue<string> = useTransform(p, (v) => edge(v, seed, !!reduce));
  const shadowY = useTransform(p, [0, 1], reduce ? [-6, -6] : [-18, -4]);
  return (
    <div ref={ref} aria-hidden className="grain relative -my-px" style={{ background: from, "--grain-inset": "1px 0" } as React.CSSProperties}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-[clamp(90px,12vw,200px)] w-full overflow-visible">
        <defs>
          <filter id={`soft-${seed}`} x="-5%" y="-40%" width="110%" height="180%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        {/* the sheet's shadow, just above its edge */}
        <motion.path d={d} y={shadowY} fill="#000" opacity={0.45} filter={`url(#soft-${seed})`} />
        {/* the sheet */}
        <motion.path d={d} fill={to} />
      </svg>
    </div>
  );
}
