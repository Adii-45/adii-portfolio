"use client";

import { useEffect, useRef, useState } from "react";
import { LoadingShot, type ShotTone } from "@/components/ui/LoadingShot";
import { motion, useInView } from "motion/react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { ArrowRight } from "@/components/ui/icons";
import { Counter } from "@/components/motion/Counter";
import { TLink } from "@/components/motion/PageTransition";
import { scrollToTarget, useLenis } from "@/components/motion/SmoothScroll";
import type { GalleryShot, Project } from "@/content/projects";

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
            <div className="bd absolute bottom-[-40px] left-[5%] right-[5%] top-[56px] flex flex-col overflow-hidden rounded-[16px] bg-white md:left-[8%] md:right-[8%] md:top-20 md:rounded-[20px]">
              <div className="flex shrink-0 gap-[7px] border-b-[1.5px] border-ink px-3 py-[10px] md:px-[18px] md:py-[14px]">
                <span className="size-[10px] rounded-full bg-tangerine md:size-3" />
                <span className="size-[10px] rounded-full bg-butter md:size-3" />
                <span className="size-[10px] rounded-full bg-lime md:size-3" />
              </div>
              <div className="relative min-h-0 flex-1">
                <LoadingShot src={project.cover} alt={`${project.name} — screenshot`} priority sizes="(min-width: 1200px) 84vw, 92vw" tone={project.tone} delay={450} />
              </div>
            </div>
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
        {project.live || project.repo ? (
          <a
            href={project.live ?? project.repo}
            target="_blank"
            rel="noreferrer"
            data-cursor={project.live ? "Visit" : "Code"}
            aria-label={project.live ? `Open the live ${project.name} site` : `View ${project.name} on GitHub`}
            className="spin bd absolute right-4 top-4 z-10 flex size-[76px] items-center justify-center rounded-full bg-lime text-center text-[10px] font-extrabold text-ink no-underline md:right-8 md:top-7 md:size-[100px] md:text-[13px] lg:right-12 lg:top-9 lg:size-[120px] lg:text-[15px]"
          >
            {project.live ? "LIVE ✦ SITE ✦" : "SOURCE ✦ CODE ✦"}
          </a>
        ) : (
          <span
            aria-hidden="true"
            className="spin bd absolute right-4 top-4 flex size-[76px] items-center justify-center rounded-full bg-lime text-center text-[10px] font-extrabold md:right-8 md:top-7 md:size-[100px] md:text-[13px] lg:right-12 lg:top-9 lg:size-[120px] lg:text-[15px]"
          >
            LIVE ✦ SITE ✦
          </span>
        )}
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
  const bar = useRef<HTMLSpanElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = chapters[0].id;
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top - line <= 0) current = c.id;
      }
      setActive(current);
      const doc = document.documentElement;
      const progress = Math.min(1, window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight));
      // written straight to the DOM so scrolling doesn't re-render the nav
      if (bar.current) bar.current.style.transform = `scaleY(${progress})`;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const idx = chapters.findIndex((c) => c.id === active);

  return (
    <nav aria-label="Chapters" className="relative flex flex-col gap-1 pl-[18px] lg:sticky lg:top-24">
      <span aria-hidden="true" className="dk-line absolute bottom-8 left-0 top-0 w-[1.5px] bg-ink" />
      <span ref={bar} aria-hidden="true" className="absolute left-[-1px] top-0 w-[3.5px] origin-top bg-blue" style={{ height: "calc(100% - 32px)", transform: "scaleY(0)" }} />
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

/* ─────────────── C03 · process gallery ───────────────
 * Desktop: the section pins and vertical scroll drives the strip sideways
 * (GSAP ScrollTrigger, synced with Lenis). Screenshots get a subtle inner
 * parallax, the active slide is full-strength, and a progress bar + counter
 * track position. Mobile / reduced motion: native swipe with snap.
 */
function Slide({ i }: { i: number }) {
  const card = "size-full rounded-[20px] md:rounded-[28px]";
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

/** Same gutter as `.wrap`; on screens wider than its 1440px max, line the strip up with the page column. */
const GUTTER = "clamp(16px, 4vw, 48px)";
const GUTTER_LEFT = "max(clamp(16px, 4vw, 48px), calc((100vw - 1440px) / 2 + 48px))";
/** Slides as big as the screen allows while the whole pinned frame still fits the viewport height. */
const SLIDE_W = "min(84vw, 900px, calc((100svh - 300px) * 1.6))";

const placeholderSlides = ["01 — Sketches", "02 — Wireframes", "03 — Hi-fi UI", "04 — Motion prototype"];

export function ProcessGallery({ shots, label, bg = "#15151A", tone }: { shots?: GalleryShot[]; label?: string; bg?: string; tone?: ShotTone } = {}) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  const real = !!shots && shots.length > 0;
  const items = real ? shots.map((s) => s.caption) : placeholderSlides;
  const total = items.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current;
        const sec = section.current;
        if (!el || !sec) return;
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);
        const figs = gsap.utils.toArray<HTMLElement>("[data-slide]", el);

        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: sec,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (st) => {
              if (bar.current) bar.current.style.transform = `scaleX(${st.progress})`;
              setActive(Math.min(total - 1, Math.round(st.progress * (total - 1))));
            },
          },
        });

        // inner parallax + focus: each slide's image drifts and the slide sharpens as it crosses the centre
        figs.forEach((fig) => {
          const media = fig.querySelector("[data-media]");
          if (media) {
            gsap.fromTo(media, { xPercent: 6 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: fig, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
          }
          gsap.fromTo(
            fig,
            { opacity: 0.6, scale: 0.95 },
            { opacity: 1, scale: 1, ease: "power2.out", scrollTrigger: { trigger: fig, containerAnimation: tween, start: "left 95%", end: "left 45%", scrub: true } },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: section, dependencies: [total] },
  );

  return (
    <section ref={section} id="process" className="relative flex flex-col justify-center overflow-hidden pb-14 pt-6 md:min-h-[100svh] md:py-10">
      <div className="wrap flex w-full flex-wrap items-end justify-between gap-6 pb-6 lg:pb-8">
        <h2 className="m-0 text-[clamp(48px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em]">Process</h2>
        <span className="label-mono text-[11px] md:text-[13px]">
          <span className="md:hidden">SWIPE →</span>
          <span className="hidden md:inline">{label ?? "(03) SKETCH → WIREFRAME → UI → PROTOTYPE"}</span>
        </span>
      </div>

      {/* mobile: native swipe + snap; desktop: overflow is clipped and GSAP moves the track */}
      <div className="no-scrollbar snap-x snap-mandatory overflow-x-auto md:snap-none md:overflow-visible" style={{ scrollPaddingLeft: GUTTER_LEFT }}>
        <div ref={track} className="flex w-max gap-[14px] will-change-transform md:gap-7" style={{ paddingLeft: GUTTER_LEFT, paddingRight: GUTTER }}>
          {items.map((caption, i) => (
            <figure key={caption + i} data-slide className="m-0 w-[84vw] shrink-0 snap-start md:w-[var(--slide-w)]" style={{ "--slide-w": SLIDE_W } as React.CSSProperties}>
              <div className="bd relative aspect-[16/10] overflow-hidden rounded-[20px] md:rounded-[28px]" style={{ background: real ? bg : undefined }}>
                {real ? (
                  <div data-media className="absolute inset-y-0 -left-[7%] -right-[7%]">
                    <LoadingShot src={shots[i].src} alt={caption.replace(/^\d+\s*—\s*/, "")} sizes="(min-width: 768px) 900px, 84vw" tone={tone} delay={i * 90} />
                  </div>
                ) : (
                  <Slide i={i} />
                )}
              </div>
              <figcaption className="mt-3 font-mono text-[12px]">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* desktop progress */}
      <div className="wrap mt-6 hidden w-full items-center gap-4 md:flex" aria-hidden="true">
        <span className="font-mono text-[13px] tabular-nums">
          {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <span className="dk-line relative h-[2px] flex-1 overflow-hidden rounded-full bg-line">
          <span ref={bar} className="absolute inset-0 origin-left scale-x-0 rounded-full bg-ink" />
        </span>
        <span className="font-mono text-[13px] text-muted">SCROLL ↓</span>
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
const countChars = (lines: Tok[][]) => lines.reduce((n, l) => n + l.reduce((m, t) => m + t.t.length, 0), 0);

/** Tiny highlighter for the real excerpts (JS/TS/Python): comments, strings, keywords, numbers, calls. */
const KW = new Set(
  "const let var function return export default import from async await if else elif for while in of new class def try except raise await type interface extends with as not and or None True False null undefined".split(" "),
);
const TOKEN = /(\/\/.*$|#.*$|"""[^"]*"""|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*\b)/g;
function highlight(code: string): Tok[][] {
  return code.split("\n").map((line) => {
    const out: Tok[] = [];
    let last = 0;
    for (const m of line.matchAll(TOKEN)) {
      const t = m[0];
      const i = m.index ?? 0;
      if (i > last) out.push({ t: line.slice(last, i) });
      let c: string | undefined;
      if (t.startsWith("//") || t.startsWith("#")) c = "#8E8E9A";
      else if (/^["'`]/.test(t)) c = "#CBF542";
      else if (/^\d/.test(t)) c = "#BFE3FF";
      else if (KW.has(t)) c = "#FF9ED8";
      else if (line[i + t.length] === "(" || /^[A-Z]/.test(t)) c = "#FFDB57";
      out.push({ t, c });
      last = i + t.length;
    }
    if (last < line.length) out.push({ t: line.slice(last) });
    return out;
  });
}

function TypedCode({ code }: { code?: string }) {
  const lines = code ? highlight(code) : codeLines;
  const totalChars = countChars(lines);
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
    const step = Math.max(1, Math.ceil(totalChars / 150)); // ~5s whatever the length
    const id = window.setInterval(() => setShown((s) => (s >= totalChars ? (window.clearInterval(id), s) : Math.min(totalChars, s + step))), 1000 / 30);
    return () => window.clearInterval(id);
  }, [inView, totalChars]);

  // Line where the caret currently sits.
  let caretLine = lines.length - 1;
  {
    let acc = 0;
    for (let i = 0; i < lines.length; i++) {
      acc += lines[i].reduce((m, t) => m + t.t.length, 0);
      if (shown < acc) {
        caretLine = i;
        break;
      }
    }
  }

  const visible: string[][] = [];
  {
    let budget = shown;
    for (const line of lines) {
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
    <div ref={ref} className="min-h-[220px] overflow-x-auto font-mono text-[12px] leading-[1.75] md:text-[14px] lg:text-[15px]" aria-label="Code excerpt">
      {lines.map((line, li) => (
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
          {project.system.line && <span className="w-full text-[15px] font-bold -mt-3">{project.system.typeface}</span>}
          <span className="text-[17px] leading-[1.4] text-muted">
            {project.system.line ?? `${project.system.typeface} · ${project.system.tokens} tokens · ${project.system.components} components`}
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
        <TypedCode code={project.build.code} />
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
      <h2 className="mb-6 mt-0 max-w-[1000px] text-[clamp(40px,6vw,96px)] font-extrabold leading-[0.95] tracking-[-0.05em] md:mb-10">{project.resultsTitle ?? "What changed after launch."}</h2>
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
