"use client";

import { useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/motion/PageTransition";
import { Marquee } from "@/components/motion/Marquee";
import { MetaRow, RiseLine } from "@/components/ui/bits";
import { Sparkle } from "@/components/ui/icons";
import { aboutIntro, aboutWords, codeSkills, designSkills, jobs, stickers, values } from "@/content/about";
import { site } from "@/content/site";

const spring = { type: "spring", stiffness: 400, damping: 22 } as const;

/* ─────────────── A01 · hero: photo blob + stickers peel in ─────────────── */
function PeelSticker({ children, rot, delay, className, style }: { children: React.ReactNode; rot: number; delay: number; className: string; style?: CSSProperties }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={`absolute ${className}`}
      initial={reduce ? false : { rotate: -30, scale: 0.4, opacity: 0 }}
      animate={{ rotate: 0, scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 14, delay }}
    >
      <span className="stk float inline-block" style={{ "--r": `${rot}deg`, "--float": "-14px", ...style } as CSSProperties}>
        {children}
      </span>
    </motion.span>
  );
}

export function AboutHero() {
  return (
    <section className="wrap relative pb-14 pt-0 md:pb-20 md:pt-2 lg:pb-[100px] lg:pt-6">
      <MetaRow items={["(A) ABOUT", `${site.city}, ${site.country.toUpperCase()}`, site.role.toUpperCase(), `EST. ${site.est}`]} />
      <div className="mt-8 flex flex-wrap items-center gap-10 md:mt-10 lg:gap-12">
        <div className="flex-[1_1_560px]">
          <h1 className="m-0 text-[clamp(72px,11vw,176px)] font-extrabold leading-[0.84] tracking-[-0.055em]">
            <RiseLine>
              <span className="ltr">Hey, I&apos;m</span>
            </RiseLine>
            <RiseLine>
              <span className="ltr text-blue" style={{ animationDelay: ".1s" }}>
                {site.first}.
              </span>
            </RiseLine>
          </h1>
          <p className="mb-0 mt-6 max-w-[560px] text-[19px] font-medium leading-[1.35] md:mt-9 md:text-[24px]">{aboutIntro}</p>
          <div className="mt-7 flex flex-col gap-3 md:flex-row md:flex-wrap">
            <a href={site.cvHref} className="pill inline-flex items-center justify-center gap-[10px] rounded-full bg-blue px-[26px] py-4 text-[17px] font-bold text-white no-underline">
              Download CV ↓
            </a>
            <TLink href="/contact" className="pill bd inline-flex items-center justify-center rounded-full bg-white px-[26px] py-4 text-[17px] font-bold text-ink no-underline">
              Say hi
            </TLink>
          </div>
        </div>
        <div className="relative h-[420px] flex-[1_1_440px] md:h-[600px]">
          <div className="bd absolute inset-x-6 inset-y-5 flex items-center justify-center overflow-hidden rounded-[32px] bg-bubblegum md:inset-x-10 md:rounded-[40px]">
            <div className="blob bd flex aspect-square w-[78%] max-w-[420px] items-center justify-center bg-tangerine font-mono text-[14px]">[your photo]</div>
          </div>
          <PeelSticker rot={-10} delay={0.5} className="left-0 top-[60px]">
            <span className="bd inline-block rounded-full bg-lime px-[18px] py-3 text-[17px] font-extrabold md:text-[20px]">designer</span>
          </PeelSticker>
          <PeelSticker rot={8} delay={0.65} className="right-0 top-[180px]" style={{ animationDelay: "-2s" }}>
            <span className="inline-block rounded-[16px] bg-ink px-[18px] py-3 font-mono text-[15px] font-bold text-lime md:text-[18px]">&lt;developer /&gt;</span>
          </PeelSticker>
          <PeelSticker rot={-4} delay={0.8} className="bottom-[50px] left-[30px]" style={{ animationDelay: "-4s" }}>
            <span className="bd inline-block rounded-full bg-white px-[18px] py-[10px] font-hand text-[26px] font-bold md:text-[30px]">that&apos;s me!</span>
          </PeelSticker>
          <span aria-hidden="true" className="spin bd absolute bottom-[30px] right-[30px] flex size-[84px] items-center justify-center rounded-full bg-butter md:size-[110px]">
            <Sparkle size={40} />
          </span>
        </div>
      </div>
    </section>
  );
}

export function AboutMarquee() {
  const list = [...aboutWords, ...aboutWords];
  return (
    <div aria-hidden="true" className="mb-14 bg-ink py-4 text-paper md:mb-20 md:py-[22px] lg:mb-[120px]">
      <Marquee duration={24}>
        {list.map((w, i) => (
          <span key={i} className="inline-flex items-center gap-5 whitespace-nowrap pr-5 text-[32px] font-extrabold tracking-[-0.03em] md:gap-7 md:pr-7 md:text-[48px]">
            {w}
            <Sparkle fill="#CBF542" className="size-6 md:size-[30px]" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/* ─────────────── A02 · two brains switch ─────────────── */
export function TwoBrains() {
  const [side, setSide] = useState<"design" | "code">("design");
  const d = side === "design";
  const sideMotion = (active: boolean) => ({ scale: active ? 1 : 0.96, opacity: active ? 1 : 0.55 });

  return (
    <section className="wrap relative pb-14 md:pb-20 lg:pb-[120px]">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-6 md:mb-9">
        <h2 className="m-0 text-[clamp(48px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
          Two brains,
          <br />
          one head.
        </h2>
        <button
          type="button"
          role="switch"
          aria-checked={!d}
          aria-label="Switch between design and code"
          onClick={() => setSide(d ? "code" : "design")}
          className="bd flex items-center gap-[14px] rounded-full bg-white py-2 pl-2 pr-[18px] text-[17px] font-bold"
        >
          <span className="bd relative inline-block h-11 w-[84px] rounded-full transition-colors duration-300" style={{ background: d ? "#FF9ED8" : "#3050FF" }}>
            <motion.span className="bd absolute top-1 size-[34px] rounded-full bg-white" animate={{ left: d ? 4 : 42 }} transition={spring} />
          </span>
          {d ? "Design mode" : "Code mode"}
        </button>
      </div>
      <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2 md:gap-6">
        <motion.div
          animate={sideMotion(d)}
          transition={spring}
          className="bd flex min-h-[360px] flex-col justify-between gap-8 rounded-[28px] bg-bubblegum p-6 md:min-h-[460px] md:rounded-[36px] md:p-9"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[13px]">(01) DESIGN BRAIN</span>
            <span className="blob bd inline-block size-14 bg-white" />
          </div>
          <div>
            <h3 className="mb-5 mt-0 text-[40px] font-extrabold leading-[0.95] tracking-[-0.04em] md:text-[56px]">Makes it feel right.</h3>
            <div className="flex flex-wrap gap-2">
              {designSkills.map((s) => (
                <span key={s} className="bd rounded-full bg-white px-4 py-[10px] font-semibold">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
        <motion.div
          animate={sideMotion(!d)}
          transition={spring}
          className="bd flex min-h-[360px] flex-col justify-between gap-8 rounded-[28px] bg-blue p-6 text-white md:min-h-[460px] md:rounded-[36px] md:p-9"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[13px]">(02) CODE BRAIN</span>
            <span className="bd rounded-[14px] bg-lime px-3 py-2 font-mono text-[22px] text-ink">{"{ }"}</span>
          </div>
          <div>
            <h3 className="mb-5 mt-0 text-[40px] font-extrabold leading-[0.95] tracking-[-0.04em] md:text-[56px]">Makes it actually work.</h3>
            <div className="flex flex-wrap gap-2">
              {codeSkills.map((s) => (
                <span key={s} className="bd rounded-full bg-lime px-4 py-[10px] font-semibold text-ink">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────── A03 · timeline draws with scroll ─────────────── */
export function Timeline() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const line = root.current?.querySelector("[data-line]");
      if (!line) return;
      if (prefersReducedMotion()) {
        gsap.set(line, { scaleY: 1 });
        return;
      }
      gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: true } });
      gsap.utils.toArray<HTMLElement>("[data-tdot]").forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0.3 },
          { scale: 1, ease: "back.out(3)", duration: 0.5, scrollTrigger: { trigger: dot, start: "top 65%", toggleActions: "play none none reverse" } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section className="wrap relative flex flex-wrap gap-8 pb-14 md:gap-16 md:pb-20 lg:pb-[120px]">
      <div className="flex-[0_0_320px]">
        <div className="label-mono mb-[14px]">(03) EXPERIENCE</div>
        <h2 className="m-0 text-[52px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[72px]">
          The path
          <br />
          so far.
        </h2>
      </div>
      <div ref={root} className="relative min-w-0 flex-[999_1_600px] pl-10 md:pl-12">
        <span aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-[3px] rounded bg-line" />
        <span aria-hidden="true" data-line className="absolute bottom-2 left-[11px] top-2 w-[3px] origin-top rounded bg-blue" />
        {jobs.map((j) => (
          <div key={j.role} className="relative pb-10 md:pb-12">
            <span data-tdot className="bd absolute left-[-40px] top-[6px] size-[25px] rounded-full md:left-[-48px]" style={{ background: j.education ? "#FFFFFF" : "#3050FF" }} />
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="m-0 text-[28px] font-extrabold tracking-[-0.03em] md:text-[36px]">{j.role}</h3>
              <span className="bd rounded-full px-3 py-[6px] font-mono text-[12px] md:text-[13px]" style={{ background: j.current ? "#CBF542" : "#FFFFFF" }}>
                {j.when}
              </span>
            </div>
            <div className="my-2 text-[17px] font-semibold md:text-[18px]">{j.company}</div>
            <p className="m-0 max-w-[640px] text-[16px] leading-[1.45] text-muted md:text-[17px]">{j.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── A04 · value cards flip (hover / tap) ─────────────── */
export function Values() {
  const [flipped, setFlipped] = useState<number | null>(null);
  return (
    <section className="wrap relative pb-14 md:pb-20 lg:pb-[120px]">
      <div className="label-mono mb-[14px]">
        (04) HOW I THINK — <span className="hidden md:inline">HOVER</span>
        <span className="md:hidden">TAP</span> A CARD
      </div>
      <div className="grid grid-cols-1 gap-[14px] md:grid-cols-3 md:gap-5">
        {values.map((v, i) => (
          <button
            type="button"
            key={v.n}
            className="flip block h-[260px] w-full border-0 bg-transparent p-0 text-left md:h-[320px]"
            data-flipped={flipped === i}
            aria-pressed={flipped === i}
            aria-label={`${v.title}: ${v.body}`}
            onClick={() => setFlipped(flipped === i ? null : i)}
          >
            <div className="flip-in">
              <div className="face bd flex flex-col justify-between rounded-[28px] p-6 md:p-7" style={{ background: v.bg }}>
                <span className="text-[64px] font-extrabold leading-[0.8] tracking-[-0.05em] md:text-[80px]">{v.n}</span>
                <h3 className="m-0 text-[32px] font-extrabold leading-none tracking-[-0.03em] md:text-[40px]">{v.title}</h3>
              </div>
              <div className="face back bd flex flex-col justify-between rounded-[28px] bg-ink p-6 text-paper md:p-7">
                <span className="font-mono text-[12px]" style={{ color: v.accent }}>
                  {v.tag}
                </span>
                <p className="m-0 text-[20px] leading-[1.35] md:text-[22px]">{v.body}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── A05 · draggable sticker wall ─────────────── */
export function StickerWall() {
  const wall = useRef<HTMLDivElement>(null);
  return (
    <section className="wrap relative pb-16 md:pb-[140px]">
      <div ref={wall} className="bd relative h-[520px] overflow-hidden rounded-[28px] bg-white md:h-[420px] md:rounded-[40px]">
        <div className="pointer-events-none absolute left-5 top-6 md:left-10 md:top-9">
          <div className="label-mono mb-[10px]">(05) OFF THE CLOCK</div>
          <h2 className="m-0 text-[40px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[56px]">
            When I&apos;m not
            <br />
            pushing pixels…
          </h2>
        </div>
        {stickers.map((s, i) => (
          <motion.span
            key={s.label}
            drag
            dragConstraints={wall}
            dragElastic={0.2}
            dragMomentum
            whileDrag={{ scale: 1.1, boxShadow: "6px 8px 0 #15151A", zIndex: 20 }}
            data-cursor="Drag"
            className={`bd absolute left-[var(--mx)] top-[var(--my)] touch-none select-none px-5 py-[14px] text-[18px] font-extrabold md:left-[var(--x)] md:top-[var(--y)] md:px-[26px] md:py-[18px] md:text-[26px] ${s.round ? "rounded-full" : "rounded-[22px]"}`}
            style={
              {
                "--x": `min(${s.x}%, calc(100% - 300px))`,
                "--y": `${s.y}%`,
                "--mx": `${i % 2 ? 40 : 6}%`,
                "--my": `${38 + i * 11}%`,
                background: s.bg,
                color: s.fg,
                rotate: `${s.rot}deg`,
              } as CSSProperties
            }
          >
            {s.label}
          </motion.span>
        ))}
        <span className="wiggle pointer-events-none absolute right-6 top-[150px] font-hand text-[26px] font-bold text-blue md:right-[38%] md:top-[180px] md:text-[30px]">drag us around ↓</span>
      </div>
    </section>
  );
}
