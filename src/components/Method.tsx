import { PRINCIPLES } from "@/content/principles";
import Reveal from "./Reveal";
import Note from "./marginalia/Note";
import LoaderDrawing from "./LoaderDrawing";
import InkDraw from "./chapters/InkDraw";

/* Room III on paper: the tokens are redefined by .paper (globals.css), so
   everything here reads as ink. Marcus is drawn in pen as you arrive, above
   the four rules, set as an engraved list rather than cards. */
export default function Method() {
  return (
    <section
      data-anno="<section .paper> · the same tokens, redefined as ink on paper"
      className="paper grain relative px-page pt-[clamp(30px,6vh,80px)] pb-[clamp(90px,14vh,160px)]"
    >
      <div className="relative grid items-end gap-10 min-[900px]:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="font-mono text-[11px] tracking-[0.2em] text-dim">ROOM III · METHOD</div>
          <h2 className="mt-6 mb-0 text-[clamp(64px,11vw,176px)] font-bold leading-[0.84] tracking-[-0.06em]">
            How I work.
          </h2>
          <p className="mt-8 mb-0 max-w-[520px] font-serif text-[clamp(24px,2.8vw,38px)] leading-[1.12] italic">
            Four rules I&apos;d defend in any code review.
          </p>
        </Reveal>
        <InkDraw className="justify-self-center">
          <LoaderDrawing className="h-auto w-[min(420px,78vw)]" />
          <p className="mt-2 mb-0 text-center font-mono text-[10.5px] tracking-[0.16em] text-faint max-[639px]:text-[11px]">
            MARCUS AURELIUS, IN INK
          </p>
        </InkDraw>
        <Note
          className="bottom-[-40px] left-[clamp(300px,30vw,440px)] max-w-[380px] max-[899px]:!hidden"
          rotate={1}
          lines={["Rule 1 for real: the NexVenue capacity race", "was reproduced before anyone touched the fix."]}
        />
      </div>
      {/* phones: the same note, inline */}
      <Note
        className="mt-6 min-[900px]:!hidden"
        rotate={1}
        size={19}
        lines={["Rule 1 for real: the NexVenue capacity race", "was reproduced before anyone touched the fix."]}
      />
      <ol className="m-0 mt-[clamp(60px,10vh,110px)] grid list-none border-t-2 border-text p-0 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-4">
        {PRINCIPLES.map((p, i) => (
          <li
            key={p.t}
            className="border-b border-line py-8 min-[640px]:px-7 min-[640px]:max-[1099px]:odd:border-r min-[1100px]:border-r min-[1100px]:last:border-r-0 min-[1100px]:first:pl-0"
          >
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
  );
}
