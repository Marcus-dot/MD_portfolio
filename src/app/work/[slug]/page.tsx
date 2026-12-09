import type { Metadata } from "next";
import Link from "next/link";
import Mark from "@/components/Mark";
import { notFound } from "next/navigation";
import { STORIES } from "@/content/stories";
import { CONFIG } from "@/content/config";
import { CASE_STATUE, STATUES } from "@/content/statues";
import SectionStatue from "@/components/statue/SectionStatue";
import Grain from "@/components/Grain";
import TypedLine from "@/components/TypedLine";
import { MEDITATIONS } from "@/content/meditations";
import Note from "@/components/marginalia/Note";
import MarginaliaToggle from "@/components/marginalia/MarginaliaToggle";

export function generateStaticParams() {
  return STORIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = STORIES.find((s) => s.slug === slug);
  if (!story) return {};
  return {
    title: `${story.s} · Madalitso Daka`,
    description: story.d,
    alternates: { canonical: `/work/${story.slug}` },
  };
}

export default async function CaseOutline({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = STORIES.find((s) => s.slug === slug);
  if (!story) notFound();

  const statue = STATUES[CASE_STATUE[story.slug] ?? "marcus"];

  return (
    <div className="relative min-h-dvh">
      <Grain />
      {/* beside the reading column on wide screens; dimmed behind the title on phones */}
      <SectionStatue
        statue={statue}
        className="!absolute top-[140px] right-[clamp(20px,4vw,70px)] h-[clamp(300px,30vw,440px)] w-[clamp(220px,22vw,320px)] min-[640px]:max-[1259px]:!hidden max-[639px]:!top-[250px] max-[639px]:!bottom-auto max-[639px]:opacity-30"
      />
      {/* slim header - anchors on the home page, not here */}
      <header className="flex items-center justify-between px-page pt-8">
        <Link href="/" aria-label="Madalitso Daka, home" className="group flex items-center gap-3 text-text no-underline pointer-coarse:min-h-11 pointer-coarse:min-w-11">
          <Mark size={30} />
          <span className="font-mono text-[11px] tracking-[0.16em] max-[400px]:hidden">MADALITSO DAKA</span>
        </Link>
        <MarginaliaToggle />
        <Link
          href="/#work"
          className="font-mono text-[11px] tracking-[0.12em] text-dim no-underline transition-colors hover:text-accent pointer-coarse:py-3"
        >
          ← ALL WORK
        </Link>
      </header>

      <main className="relative mx-auto max-w-[820px] px-page pt-[clamp(60px,10vh,120px)] pb-[clamp(80px,12vh,140px)]">
        <TypedLine line={MEDITATIONS.caseOutline} className="relative z-[1] mb-12 max-w-[460px]" />
        <div className="font-mono text-[11px] tracking-[0.2em] text-faint">
          CASE OUTLINE · {story.n}
        </div>
        <h1 className="mt-5 mb-0 text-[clamp(40px,7vw,76px)] font-semibold leading-[1.02] tracking-[-0.035em]">
          {story.s}
          <em className="font-serif font-normal italic text-accent">.</em>
        </h1>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.1em] text-dim uppercase">
            {story.scale}
          </span>
          <span
            className={`flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase ${
              story.badge === "Confidential" ? "text-dim" : "text-accent"
            }`}
          >
            <span aria-hidden className="h-px w-4 bg-current" />
            {story.badge}
          </span>
        </div>

        <p className="initial mt-10 text-[clamp(17px,2vw,21px)] leading-[1.7] text-text">
          {story.case.intro}
        </p>

        <div className="relative mt-12 font-mono text-[11px] tracking-[0.2em] text-faint">
          WHAT I DID
          {/* left margin on wide screens (the statue holds the right); inline below that */}
          {story.case.margin && (
            <Note
              lines={story.case.margin}
              className="top-0 right-[calc(100%+100px)] w-[250px] text-right normal-case tracking-normal max-[1259px]:!static max-[1259px]:!w-full max-[1259px]:!text-left max-[1259px]:![transform:none] max-[1259px]:my-5"
              rotate={-1.2}
              delay={0.6}
              size={18}
            />
          )}
        </div>
        <ul data-anno="<ul> · story.case.did in stories.ts" className="relative mt-8 flex list-none flex-col gap-4 p-0">
          {story.case.did.map((item) => (
            <li key={item} className="flex items-start gap-3.5">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                aria-hidden
                className="mt-[5px] shrink-0"
              >
                <circle cx="8" cy="8" r="7" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
                <path d="M5 8.3l2.2 2.2 3.8-4.4" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
              </svg>
              <span className="text-[15.5px] leading-[1.7] text-dim">{item}</span>
            </li>
          ))}
        </ul>

        {story.case.tech && (
          <div className="mt-10 font-mono text-[12px] tracking-[0.06em] text-accent">
            {story.case.tech}
          </div>
        )}
        {story.case.link && (
          <a
            href={story.case.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-[3px] border border-line px-5 py-2.5 font-mono text-[12px] tracking-[0.06em] text-accent no-underline transition-colors hover:border-line-hover"
          >
            {story.case.link.label}
          </a>
        )}
        {story.case.note && (
          <p className="mt-10 border-l-2 border-line pl-5 font-serif text-[16px] italic leading-[1.7] text-dim">
            {story.case.note}
          </p>
        )}

        <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-line pt-10">
          <a
            href={`mailto:${CONFIG.email}`}
            className="inline-block rounded-[3px] bg-text px-7 py-3.5 text-[14px] font-semibold text-bg no-underline"
          >
            Talk about work like this →
          </a>
          <Link
            href="/#work"
            className="font-mono text-[12px] text-dim no-underline transition-colors hover:text-accent pointer-coarse:inline-block pointer-coarse:py-3"
          >
            More case outlines
          </Link>
        </div>
      </main>
    </div>
  );
}
