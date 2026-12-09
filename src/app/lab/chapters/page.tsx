import type { Metadata } from "next";
import Link from "next/link";
import Grain from "@/components/Grain";
import Mark from "@/components/Mark";
import Reveal from "@/components/Reveal";
import Flagship from "@/components/Flagship";
import Footer from "@/components/Footer";
import LoaderDrawing from "@/components/LoaderDrawing";
import ChapterOpener from "@/components/chapters/ChapterOpener";
import PaperEdge from "@/components/chapters/PaperEdge";
import InkDraw from "@/components/chapters/InkDraw";
import { STATUES } from "@/content/statues";
import { PRINCIPLES } from "@/content/principles";

export const metadata: Metadata = {
  title: "Chapters lab · Madalitso Daka",
  robots: { index: false, follow: false },
};

const DARK = "#0a0a0b";
// the footer's moss green: the second break lands straight in it
const PAPER = "#ebe6d8";

/* A prototype of the homepage told in chapters: a full-screen opener for
   Work, then a paper room for Method. Not linked, not in the sitemap. */
export default function ChaptersLab() {
  return (
    <div className="min-h-dvh">
      <Grain />
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-page pt-8">
        <Link href="/" aria-label="Madalitso Daka, home" className="group flex items-center gap-3 text-text no-underline pointer-coarse:min-h-11 pointer-coarse:min-w-11">
          <Mark size={30} />
          <span className="font-mono text-[11px] tracking-[0.16em] max-[400px]:hidden">MADALITSO DAKA</span>
        </Link>
        <span className="font-mono text-[11px] tracking-[0.16em] text-faint">LAB · CHAPTERS</span>
      </header>

      <div className="flex h-[70vh] flex-col justify-end px-page pb-[10vh]">
        <div className="font-mono text-[11px] tracking-[0.2em] text-faint">A PROTOTYPE · NOT LINKED ANYWHERE</div>
        <p className="mt-4 mb-0 max-w-[620px] text-[clamp(28px,4vw,52px)] font-semibold leading-[1.1] tracking-[-0.03em]">
          The homepage, told in chapters. Scroll slowly.
        </p>
      </div>

      {/* CHAPTER I: the opener holds the screen, then the exhibits arrive */}
      <ChapterOpener
        numeral="I"
        word="Work"
        line="Two in production, and the rest of the work behind them."
        statue={STATUES.hercules}
      />
      <section className="relative px-page pt-[clamp(60px,10vh,120px)] pb-[clamp(90px,14vh,160px)]">
        <Flagship />
      </section>

      {/* the paper sheet rises over the dark */}
      <PaperEdge from={DARK} to={PAPER} seed={1} />

      {/* CHAPTER III: Method, on paper, Marcus in ink */}
      <section className="paper relative overflow-hidden px-page pt-[clamp(40px,8vh,100px)] pb-[clamp(90px,14vh,160px)]">
        <div className="grid items-end gap-10 min-[900px]:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="font-serif text-[clamp(48px,6vw,88px)] leading-none text-accent">III</div>
            <div className="mt-3 font-mono text-[11px] tracking-[0.2em] text-dim">ROOM III · METHOD</div>
            <h2 className="mt-8 mb-0 text-[clamp(88px,15vw,240px)] font-bold leading-[0.82] tracking-[-0.06em] uppercase">
              Method
            </h2>
            <p className="mt-8 mb-0 max-w-[520px] font-serif text-[clamp(26px,3vw,40px)] leading-[1.1] italic">
              Four rules I&apos;d defend in any code review.
            </p>
          </div>
          <InkDraw className="justify-self-center">
            <LoaderDrawing className="h-auto w-[min(440px,82vw)]" />
            <p className="mt-2 mb-0 text-center font-mono text-[10.5px] tracking-[0.16em] text-faint max-[639px]:text-[11px]">
              MARCUS AURELIUS, IN INK
            </p>
          </InkDraw>
        </div>
        <ol className="m-0 mt-[clamp(60px,10vh,110px)] grid list-none border-t-2 border-text p-0 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <li key={p.t} className="border-b border-line py-8 min-[640px]:px-7 min-[640px]:max-[1099px]:odd:border-r min-[1100px]:border-r min-[1100px]:last:border-r-0 min-[1100px]:first:pl-0">
              <Reveal delay={i * 0.08}>
                <div className="mb-6 font-serif text-[clamp(56px,6vw,84px)] leading-[0.8] text-accent tabular-nums">
                  {["I", "II", "III", "IV"][i]}
                </div>
                <div className="mb-2.5 text-[19px] font-semibold tracking-[-0.02em]">{p.t}</div>
                <p className="m-0 max-w-[300px] text-[14.5px] leading-[1.65] text-dim">{p.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* and the moss-green footer rises over the paper */}
      <PaperEdge from={PAPER} to="#283526" seed={4} />
      <Footer />
    </div>
  );
}
