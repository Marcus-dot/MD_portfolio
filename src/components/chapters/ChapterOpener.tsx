"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Atmosphere, { type AtmosphereKind } from "./Atmosphere";
import type { Statue } from "@/content/statues";
import StatueCanvas from "../statue/StatueCanvas";

/*
 * A room's opening scene. The section is tall and its stage is sticky, so
 * the screen holds while you scroll through it:
 *   0.00  the statue small and dim, the room's word waiting off to the right
 *   0.50  the word sweeps across the statue, the statue steps forward
 *   1.00  the line has written in and the stage lets go
 * The word crosses in front of the statue with difference blending, so
 * where they overlap the bust shows through the letters in negative.
 * Reduced motion gets the end state as a plain full-screen panel.
 */
export default function ChapterOpener({
  id,
  numeral,
  word,
  line,
  statue,
  atmosphere,
  length = "220vh",
}: {
  id?: string;
  numeral: string;
  word: string;
  line: string;
  statue: Statue;
  atmosphere?: AtmosphereKind;
  length?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const wordX = useTransform(p, [0, 1], reduce ? ["-6%", "-6%"] : ["38%", "-62%"]);
  const statueScale = useTransform(p, [0, 0.55, 1], reduce ? [1, 1, 1] : [0.72, 1, 1.06]);
  const statueY = useTransform(p, [0, 1], reduce ? ["0%", "0%"] : ["8%", "-2%"]);
  const statueOpacity = useTransform(p, [0, 0.25], reduce ? [1, 1] : [0.35, 1]);
  const lineClip = useTransform(p, [0.4, 0.7, 1], reduce ? ["inset(0 0% 0 0)", "inset(0 0% 0 0)", "inset(0 0% 0 0)"] : ["inset(0 100% 0 0)", "inset(0 0% 0 0)", "inset(0 0% 0 0)"]);
  const metaOpacity = useTransform(p, [0, 0.15], [0, 1]);
  const progress = useTransform(p, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={ref}
      id={id}
      aria-label={`Room ${numeral}, ${word}`}
      data-anno="<ChapterOpener> · a sticky stage; scroll moves the word and the statue"
      className="relative print:hidden"
      style={{ height: reduce ? "100dvh" : length }}
    >
      <div className="sticky top-0 flex h-dvh items-center overflow-hidden">
        {/* the chapter's air, behind everything */}
        {atmosphere && <Atmosphere kind={atmosphere} progress={p} />}
        {/* the statue, stepping forward as you scroll */}
        <motion.div
          style={{ scale: statueScale, y: statueY, opacity: statueOpacity }}
          className="absolute inset-y-[6vh] right-[4vw] left-[34vw] origin-bottom max-[760px]:inset-x-0 max-[760px]:top-[14vh] max-[760px]:bottom-[16vh]"
        >
          <StatueCanvas src={statue.src} label={statue.label} scope="window" targetCell={5} />
        </motion.div>

        {/* the room's word, set huge across the statue; difference blending
            shows the bust through the letters in negative */}
        <motion.div
          aria-hidden
          style={{ x: wordX }}
          className="pointer-events-none absolute top-1/2 left-0 z-[2] mix-blend-difference -translate-y-1/2 font-bold leading-[0.8] tracking-[-0.06em] whitespace-nowrap text-text uppercase select-none text-[clamp(160px,30vw,520px)] max-[639px]:text-[44vw]"
        >
          {word}
        </motion.div>

        {/* the room's number, top left, and how far through the opener you are */}
        <motion.div style={{ opacity: metaOpacity }} className="absolute top-[110px] left-0 z-[3] px-page">
          <div className="font-serif text-[clamp(48px,6vw,88px)] leading-none text-accent">{numeral}</div>
          <div className="mt-3 font-mono text-[11px] tracking-[0.2em] text-dim">ROOM {numeral} · {word.toUpperCase()}</div>
          <div aria-hidden className="mt-4 h-px w-[120px] bg-line">
            <motion.div className="h-full bg-accent" style={{ width: progress }} />
          </div>
        </motion.div>

        {/* the line, written in once the word has passed */}
        <div className="absolute bottom-[clamp(40px,9vh,96px)] left-0 z-[3] max-w-[640px] px-page">
          <motion.p
            style={{ clipPath: lineClip }}
            className="m-0 font-serif text-[clamp(28px,3.6vw,52px)] leading-[1.08] italic text-text"
          >
            {line}
          </motion.p>
          <p className="mt-4 mb-0 font-mono text-[10.5px] tracking-[0.16em] text-faint max-[639px]:text-[11px]">
            {statue.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
