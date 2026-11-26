"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { ProjectShot } from "@/components/ui/ProjectShot";
import { ArrowRight } from "@/components/ui/icons";
import { Counter } from "@/components/motion/Counter";
import { TLink } from "@/components/motion/PageTransition";
import { scrollToTarget, useLenis } from "@/components/motion/SmoothScroll";
import type { Project } from "@/content/projects";

const ease = [0.22, 1, 0.36, 1] as const;

/* ─────────────── C01 · cover un-clip + parallax 0.85× ─────────────── */
export function Cover({ project }: { project: Project }) {
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = wrap.current?.querySelector("[data-cover]");
      if (!el) return;
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        el,
        { clipPath: "inset(18% 12% 18% 12% round 48px)" },
        { clipPath: "inset(0% 0% 0% 0% round 36px)", duration: 1.4, ease: "expo.out", delay: 0.35 },
      );
      gsap.to("[data-cover-inner]", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: wrap },
  );

  return (
    <section ref={wrap} className="wrap pb-14 md:pb-20 lg:pb-[120px]">
      <div data-cover className="bd relative h-[260px] overflow-hidden rounded-[24px] md:h-[440px] md:rounded-[32px] lg:h-[680px] lg:rounded-[36px]" style={{ background: project.shot }}>
        <div data-cover-inner className="absolute inset-0">
          {project.cover ? (
            <ProjectShot project={project} className="size-full border-0" />
          ) : (
            <div className="bd absolute bottom-[-40px] left-[6%] right-[6%] top-[70px] rounded-[16px] bg-white p-3 md:left-[10%] md:right-[10%] md:top-20 md:rounded-[20px] md:p-[18px]">
              <div className="mb-3 flex gap-[7px] md:mb-[18px]">
                <span className="size-[10px] rounded-full bg-tangerine md:size-3" />
                <span className="size-[10px] rounded-full bg-butter md:size-3" />
                <span className="size-[10px] rounded-full bg-lime md:size-3" />
              </div>
              <div className="grid grid-cols-4 gap-2 md:gap-4">
                <div className="col-span-3 h-[90px] rounded-[10px] bg-bubblegum md:h-[160px] md:rounded-[16px] lg:h-[260px]" />
                <div className="h-[90px] rounded-[10px] bg-butter md:h-[160px] md:rounded-[16px] lg:h-[260px]" />
                <div className="h-[60px] rounded-[10px] bg-mint md:h-[100px] md:rounded-[16px] lg:h-[150px]" />
                <div className="col-span-2 h-[60px] rounded-[10px] bg-stone md:h-[100px] md:rounded-[16px] lg:h-[150px]" />
                <div className="h-[60px] rounded-[10px] bg-lilac md:h-[100px] md:rounded-[16px] lg:h-[150px]" />
              </div>
            </div>
          )}
        </div>
        <span
          aria-hidden="true"
          className="spin bd absolute right-4 top-4 flex size-[76px] items-center justify-center rounded-full bg-lime text-center text-[10px] font-extrabold md:right-8 md:top-7 md:size-[100px] md:text-[13px] lg:right-12 lg:top-9 lg:size-[120px] lg:text-[15px]"
        >
          LIVE ✦ SITE ✦
        </span>
        {!project.cover && (
          <span className="bd absolute left-4 top-4 rounded-full bg-white px-3 py-[6px] font-mono text-[10px] md:left-8 md:top-9 md:text-[12px]">[hero shot / autoplay video]</span>
        )}
      </div>
    </section>
  );
}

/* ─────────────── C02 · sticky chapters ─────────────── */
const chapters = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "process", label: "Process" },
  { id: "system", label: "Design system" },
  { id: "build", label: "Build" },
  { id: "results", label: "Results" },
];

export function ChapterNav({ readTime }: { readTime: string }) {
  const [active, setActive] = useState("overview");
  const [progress, setProgress] = useState(0);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current = chapters[0].id;
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top - line <= 0) current = c.id;
      }
      setActive(current);
      const doc = document.documentElement;
      setProgress(Math.min(1, window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const idx = chapters.findIndex((c) => c.id === active);

  return (
    <nav aria-label="Chapters" className="relative flex flex-col gap-1 pl-[18px] lg:sticky lg:top-24">
      <span aria-hidden="true" className="dk-line absolute bottom-8 left-0 top-0 w-[1.5px] bg-ink" />
      <span aria-hidden="true" className="absolute left-[-1px] top-0 w-[3.5px] origin-top bg-blue" style={{ height: "calc(100% - 32px)", transform: `scaleY(${progress})` }} />
      <motion.span
        aria-hidden="true"
        className="absolute left-[-5px] size-[10px] rounded-full bg-blue"
        animate={{ y: idx * 40 + 15 }}
        transition={{ duration: 0.5, ease }}
        style={{ top: 0 }}
      />
      {chapters.map((c) => (
        <a
          key={c.id}
          href={`#${c.id}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            const el = document.getElementById(c.id);
            if (el) scrollToTarget(lenis, el);
          }}
          className={`flex h-9 items-center text-[18px] no-underline transition-colors ${active === c.id ? "font-extrabold text-ink" : "font-semibold text-muted"}`}
        >
          {c.label}
        </a>
      ))}
      <span className="mt-4 font-mono text-[12px] text-muted">READ · {readTime}</span>
    </nav>
  );
}

/* ─────────────── C03 · drag gallery ─────────────── */
function Slide({ i }: { i: number }) {
  const card = "h-[220px] rounded-[20px] md:h-[300px] lg:h-[380px] md:rounded-[28px]";
  if (i === 0)
    return (
      <div className={`bd relative flex items-center justify-center overflow-hidden bg-white ${card}`}>
        <svg viewBox="0 0 300 200" className="h-auto w-[70%] max-w-[300px]" fill="none" stroke="#15151A" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <rect x="20" y="20" width="260" height="160" rx="12" strokeDasharray="6 6" />
          <path d="M40 60h120M40 90h80M40 140h60" />
          <circle cx="220" cy="100" r="40" />
        </svg>
      </div>
    );
  if (i === 1)
    return (
      <div className={`bd grid grid-cols-3 grid-rows-[50px_1fr] gap-3 bg-stone p-5 md:p-7 ${card}`}>
        <div className="col-span-3 rounded-[10px] bg-line" />
        <div className="col-span-2 rounded-[10px] bg-line" />
        <div className="rounded-[10px] bg-line" />
      </div>
    );
  if (i === 2)
    return (
      <div className={`bd grid grid-cols-3 grid-rows-[50px_1fr] gap-3 bg-butter p-5 md:p-7 ${card}`}>
        <div className="col-span-3 rounded-[10px] bg-ink" />
        <div className="bd col-span-2 rounded-[10px] bg-bubblegum" />
        <div className="bd rounded-[10px] bg-blue" />
      </div>
    );
  return (
    <div className={`bd flex items-center justify-center gap-4 bg-ink ${card}`}>
      <div className="h-[140px] w-[70px] rounded-[16px] bg-sky md:h-[220px] md:w-[110px] md:rounded-[20px]" />
      <ArrowRight size={40} stroke="#CBF542" />
      <div className="h-[140px] w-[70px] rounded-[16px] bg-bubblegum md:h-[220px] md:w-[110px] md:rounded-[20px]" />
    </div>
  );
}

const slides = ["01 — Sketches", "02 — Wireframes", "03 — Hi-fi UI", "04 — Motion prototype"];

export function DragGallery() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const vx = useVelocity(x);
  const skewRaw = useTransform(vx, [-2000, 0, 2000], [6, 0, -6], { clamp: true });
  const skewX = useSpring(skewRaw, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const measure = () => {
      const fine = window.matchMedia("(min-width: 768px) and (pointer: fine)").matches;
      setDesktop(fine);
      if (viewport.current && track.current) setLimit(Math.max(0, track.current.scrollWidth - viewport.current.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const content = slides.map((label, i) => (
    <motion.figure key={label} className="m-0 w-[78vw] max-w-[320px] shrink-0 snap-start md:w-[420px] md:max-w-none lg:w-[520px]" style={desktop && !reduce ? { skewX } : undefined}>
      <Slide i={i} />
      <figcaption className="mt-3 font-mono text-[12px]">{label}</figcaption>
    </motion.figure>
  ));

  return (
    <section id="process" className="relative pb-14 pt-6 md:pb-20 lg:pb-[120px] lg:pt-10">
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pb-6 lg:pb-8">
        <h2 className="m-0 text-[clamp(48px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em]">Process</h2>
        <span className="label-mono text-[11px] md:text-[13px]">
          <span className="md:hidden">SWIPE →</span>
          <span className="hidden md:inline">(03) SKETCH → WIREFRAME → UI → PROTOTYPE</span>
        </span>
      </div>
      <div ref={viewport} className={desktop ? "overflow-hidden px-[clamp(16px,4vw,48px)]" : "no-scrollbar snap-x snap-mandatory overflow-x-auto px-[clamp(16px,4vw,48px)]"} data-cursor={desktop ? "Drag" : undefined}>
        {desktop ? (
          <motion.div
            ref={track}
            className="flex w-max cursor-grab gap-6 active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: -limit, right: 0 }}
            dragElastic={0.12}
            dragTransition={{ power: 0.3, timeConstant: 260 }}
            style={{ x }}
          >
            {content}
          </motion.div>
        ) : (
          <div ref={track} className="flex w-max gap-[14px] md:gap-6">
            {content}
            <span className="w-px shrink-0" aria-hidden="true" />
          </div>
        )}
      </div>
    </section>
  );
}

/* ─────────────── C04 · swatches pop + typed code ─────────────── */
type Tok = { t: string; c?: string };
const codeLines: Tok[][] = [
  [{ t: "export function ", c: "#FF9ED8" }, { t: "Hero", c: "#FFDB57" }, { t: "() {" }],
  [{ t: "  " }, { t: "const ", c: "#FF9ED8" }, { t: "ref = useRef(" }, { t: "null", c: "#BFE3FF" }, { t: ");" }],
  [{ t: "  useGSAP(() => {" }],
  [{ t: "    gsap.from(" }, { t: "'.char'", c: "#CBF542" }, { t: ", { yPercent: " }, { t: "110", c: "#BFE3FF" }, { t: "," }],
  [{ t: "      stagger: " }, { t: "0.05", c: "#BFE3FF" }, { t: ", ease: " }, { t: "'expo.out'", c: "#CBF542" }, { t: " });" }],
  [{ t: "  }, { scope: ref });" }],
  [{ t: "  " }, { t: "return ", c: "#FF9ED8" }, { t: "<" }, { t: "h1", c: "#FFDB57" }, { t: " ref={ref}>…</" }, { t: "h1", c: "#FFDB57" }, { t: ">;" }],
  [{ t: "}" }],
];
const totalChars = codeLines.reduce((n, l) => n + l.reduce((m, t) => m + t.t.length, 0), 0);

function TypedCode() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShown(totalChars);
      return;
    }
    const id = window.setInterval(() => setShown((s) => (s >= totalChars ? (window.clearInterval(id), s) : s + 1)), 1000 / 30);
    return () => window.clearInterval(id);
  }, [inView]);

  // Line where the caret currently sits.
  let caretLine = codeLines.length - 1;
  {
    let acc = 0;
    for (let i = 0; i < codeLines.length; i++) {
      acc += codeLines[i].reduce((m, t) => m + t.t.length, 0);
      if (shown < acc) {
        caretLine = i;
        break;
      }
    }
  }

  const visible: string[][] = [];
  {
    let budget = shown;
    for (const line of codeLines) {
      visible.push(
        line.map((tok) => {
          const take = Math.max(0, Math.min(tok.t.length, budget));
          budget -= take;
          return tok.t.slice(0, take);
        }),
      );
    }
  }

  return (
    <div ref={ref} className="min-h-[220px] overflow-x-auto font-mono text-[12px] leading-[1.75] md:text-[14px] lg:text-[15px]" aria-label="Hero component code">
      {codeLines.map((line, li) => (
        <div key={li} className="whitespace-pre">
          {line.map((tok, ti) => (
            <span key={ti} style={{ color: tok.c }}>
              {visible[li][ti]}
            </span>
          ))}
          {li === caretLine && <span className="caret ml-1 inline-block h-[18px] w-[9px] bg-lime align-middle" />}
          {"​"}
        </div>
      ))}
    </div>
  );
}

export function SystemBuild({ project }: { project: Project }) {
  return (
    <section className="wrap relative grid grid-cols-1 gap-[14px] pb-14 md:gap-6 md:pb-20 lg:grid-cols-2 lg:pb-[120px]">
      <div id="system" className="bd flex flex-col gap-6 rounded-[24px] bg-white p-5 md:rounded-[32px] md:p-8">
        <div className="label-mono">(04) DESIGN SYSTEM</div>
        <motion.div
          className="flex gap-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15% 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        >
          {project.system.swatches.map((c) => (
            <motion.span
              key={c}
              className="bd h-[80px] flex-1 rounded-[16px] md:h-[110px] md:rounded-[20px]"
              style={{ background: c }}
              variants={{ hidden: { scale: 0, rotate: -12 }, show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 400, damping: 18 } } }}
            />
          ))}
        </motion.div>
        <div className="flex flex-wrap items-baseline gap-6 border-t-[1.5px] border-ink pt-5">
          <span className="text-[72px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[96px]">Aa</span>
          <span className="text-[17px] leading-[1.4] text-muted">
            {project.system.typeface} · {project.system.tokens} tokens · {project.system.components} components
          </span>
        </div>
        <div className="flex flex-wrap gap-[10px]">
          <span className="rounded-full bg-blue px-5 py-3 font-bold text-white">Button</span>
          <span className="bd rounded-full px-5 py-3 font-bold">Secondary</span>
          <span className="rounded-[14px] bg-stone px-5 py-3 font-semibold text-muted">Input field</span>
        </div>
      </div>
      <div id="build" className="bd flex flex-col gap-5 rounded-[24px] bg-ink p-5 text-paper md:rounded-[32px] md:p-8">
        <div className="flex justify-between gap-4 font-mono text-[12px] md:text-[13px]">
          <span className="text-fog">(05) BUILD</span>
          <span className="text-lime">{project.build.file}</span>
        </div>
        <TypedCode />
        <div className="mt-auto flex flex-wrap gap-2">
          {project.build.tags.map((t, i) => (
            <span key={t} className="rounded-full px-[14px] py-2 text-[14px] font-bold text-ink" style={{ background: ["#CBF542", "#FF9ED8", "#FFDB57", "#BFE3FF"][i % 4] }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── C05 · results ─────────────── */
export function Results({ project }: { project: Project }) {
  return (
    <section id="results" className="wrap relative pb-14 md:pb-20 lg:pb-[120px]">
      <div className="label-mono mb-4">(06) RESULTS</div>
      <h2 className="mb-6 mt-0 max-w-[1000px] text-[clamp(40px,6vw,96px)] font-extrabold leading-[0.95] tracking-[-0.05em] md:mb-10">What changed after launch.</h2>
      <div className="grid grid-cols-1 gap-[14px] md:grid-cols-3 md:gap-5">
        {project.results.map((r, i) => (
          <motion.div
            key={i}
            whileHover={{ rotate: i % 2 ? 2 : -2, y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="bd flex h-[180px] flex-col justify-between rounded-[24px] p-5 md:h-[220px] md:rounded-[28px] md:p-7 lg:h-[240px]"
            style={{ background: r.bg, rotate: i === 1 ? -1.5 : 0 }}
          >
            <span className="text-[64px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[72px] lg:text-[96px]">
              <Counter value={r.value} />
              {r.suffix}
            </span>
            <span className="text-[16px] font-semibold md:text-[18px]">{r.label}</span>
          </motion.div>
        ))}
      </div>
      {project.quote && (
        <blockquote className="bd relative mb-0 mt-12 rounded-[24px] bg-white p-6 md:mt-16 md:rounded-[32px] md:p-10">
          <span aria-hidden="true" className="absolute left-6 top-[-34px] text-[96px] font-extrabold leading-none text-tangerine md:left-8 md:text-[120px]">
            “
          </span>
          <p className="mb-5 mt-0 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] md:text-[32px]">{project.quote.text}</p>
          <footer className="font-mono text-[13px]">
            — {project.quote.name}, {project.quote.role} at {project.quote.client}
          </footer>
        </blockquote>
      )}
    </section>
  );
}

/* ─────────────── C06 · next project ─────────────── */
export function NextProject({ next, index, total }: { next: Project; index: number; total: number }) {
  return (
    <TLink href={`/work/${next.slug}`} label="Next project" className="group relative block border-t-[1.5px] border-ink bg-butter text-ink no-underline">
      <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-lime transition-transform duration-500 ease-out group-hover:scale-x-100" />
      <div className="wrap relative pb-14 pt-10 md:pb-24 md:pt-[72px]">
        <div className="mb-[18px] font-mono text-[12px] md:text-[13px]">
          NEXT PROJECT — {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <span className="text-[clamp(52px,11vw,176px)] font-extrabold leading-[0.85] tracking-[-0.055em]">{next.name === "[Project name]" ? "[Next project]" : next.name}</span>
          <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-ink transition-transform duration-500 ease-spring group-hover:translate-x-4 group-hover:-rotate-45 md:size-[140px]">
            <ArrowRight size={56} stroke="#CBF542" className="size-8 md:size-14" />
          </span>
        </div>
      </div>
    </TLink>
  );
}
