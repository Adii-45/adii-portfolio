"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ExperimentTile } from "./ExperimentTile";
import { MetaRow, RiseLine } from "@/components/ui/bits";
import { ArrowUpRight, SPARKLE_PATH } from "@/components/ui/icons";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { experiments, expFilters, featured, labNotes } from "@/content/playground";

const ease = [0.22, 1, 0.36, 1] as const;

/* ─────────────── L01 · hero + sparkle cursor trail ─────────────── */
function SparkleTrail({ host }: { host: React.RefObject<HTMLElement | null> }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current;
    const h = host.current;
    if (!c || !h) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const path = new Path2D(SPARKLE_PATH);
    const colors = ["#FF6A2B", "#3050FF", "#FF5FB8", "#CBF542", "#15151A"];
    type P = { x: number; y: number; vx: number; vy: number; s: number; r: number; vr: number; life: number; c: string };
    const parts: P[] = [];
    let last: { x: number; y: number } | null = null;
    let raf = 0; // 0 while the loop is idle
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = h.getBoundingClientRect();
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      c.style.width = `${r.width}px`;
      c.style.height = `${r.height}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(h);

    const spawn = (x: number, y: number) => {
      if (parts.length >= 24) parts.shift();
      parts.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 1.6,
        vy: (Math.random() - 0.2) * 1.4,
        s: 14 + Math.random() * 20,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.12,
        life: 1,
        c: colors[Math.floor(Math.random() * colors.length)],
      });
    };

    const onMove = (e: PointerEvent) => {
      const r = h.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (!last) last = { x, y };
      if (Math.hypot(x - last.x, y - last.y) > 40) {
        spawn(x, y);
        last = { x, y };
        raf ||= requestAnimationFrame(loop);
      }
    };

    const loop = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, c.width, c.height);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life -= 1 / 48; // ~0.8s
        if (p.life <= 0) {
          parts.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        const size = p.s * p.life;
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life * 1.4);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.scale(size / 100, size / 100);
        ctx.translate(-50, -50);
        ctx.fillStyle = p.c;
        ctx.fill(path);
        ctx.restore();
      }
      // the clear above has already wiped the last sparkle, so it's safe to stop
      raf = parts.length ? requestAnimationFrame(loop) : 0;
    };
    h.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      h.removeEventListener("pointermove", onMove);
    };
  }, [host]);

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10" />;
}

export function PlaygroundHero({ count }: { count: number }) {
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="wrap relative pb-16 pt-0 md:pb-[72px] md:pt-2 lg:pt-6">
      <SparkleTrail host={ref} />
      <MetaRow items={["(L) LAB", `${count} EXPERIMENTS`, "CSS · CANVAS · WEBGL · INTERACTION", "UPDATED WEEKLY-ISH"]} />
      <h1 className="relative mb-0 mt-6 text-[clamp(88px,17vw,260px)] font-extrabold leading-[0.82] tracking-[-0.055em] md:mt-7">
        <RiseLine>
          <span className="ltr">
            {"Play".split("").map((c, i) => (
              <span key={i} className="hl">
                {c}
              </span>
            ))}
          </span>
        </RiseLine>
        <RiseLine className="text-right">
          <span className="ltr" style={{ animationDelay: ".1s" }}>
            {"ground".split("").map((c, i) => (
              <span key={i} className="hl">
                {c}
              </span>
            ))}
            <span className="text-tangerine">*</span>
          </span>
        </RiseLine>
      </h1>
      <p className="m-0 mt-6 max-w-[300px] rotate-[-4deg] font-hand text-[28px] font-bold text-blue md:absolute md:bottom-[70px] md:left-[clamp(16px,4vw,48px)] md:mt-0 md:text-[36px]">
        *where I break things on purpose
      </p>
    </section>
  );
}

/* ─────────────── L02 · featured with Preview ↔ Code flip ─────────────── */
export function FeaturedExperiment() {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const reduce = useReducedMotion();
  const isCode = tab === "code";

  return (
    <section className="wrap relative pb-14 md:pb-20 lg:pb-[100px]">
      <div className="bd flex flex-wrap gap-6 rounded-[24px] bg-white p-3 md:rounded-[36px] md:p-6">
        <div className="relative h-[320px] flex-[3_1_560px] md:h-[480px]" style={{ perspective: 1400 }}>
          <motion.div
            className="relative size-full"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateY: isCode && !reduce ? 180 : 0 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* front: preview */}
            <div
              className="bd absolute inset-0 flex items-center justify-center overflow-hidden rounded-[18px] bg-lime md:rounded-[24px]"
              style={{ backfaceVisibility: "hidden", visibility: reduce && isCode ? "hidden" : undefined }}
            >
              {[0, -0.87, -1.74].map((d) => (
                <span key={d} className="absolute size-[160px] rounded-full border-[3px] border-ink md:size-[220px]" style={{ animation: "ring 2.6s ease-out infinite", animationDelay: `${d}s` }} />
              ))}
              <div className="blob bd size-[150px] bg-blue md:size-[200px]" />
            </div>
            {/* back: code */}
            <div
              className="bd absolute inset-0 overflow-auto rounded-[18px] bg-ink p-5 pt-20 font-mono text-[12px] leading-[1.8] text-paper md:rounded-[24px] md:p-8 md:pt-24 md:text-[16px]"
              style={{ backfaceVisibility: "hidden", transform: reduce ? undefined : "rotateY(180deg)", visibility: reduce && !isCode ? "hidden" : undefined }}
            >
              <div>
                <span className="text-bubblegum">.blob</span> {"{"}
              </div>
              <div>
                &nbsp;&nbsp;animation: <span className="text-lime">morph</span> 9s ease-in-out infinite;
              </div>
              <div>{"}"}</div>
              <div>
                <span className="text-bubblegum">@keyframes</span> <span className="text-lime">morph</span> {"{"}
              </div>
              <div>
                &nbsp;&nbsp;0%, 100% {"{"} border-radius: <span className="text-sky">42% 58% 63% 37% / 41% 44% 56% 59%</span>; {"}"}
              </div>
              <div>
                &nbsp;&nbsp;33% {"{"} border-radius: <span className="text-sky">63% 37% 38% 62% / 58% 63% 37% 42%</span>; {"}"}
              </div>
              <div>
                {"}"}
                <span className="caret ml-1 inline-block h-5 w-[10px] bg-lime align-middle" />
              </div>
            </div>
          </motion.div>

          <div role="group" aria-label="Preview or code" className="bd absolute left-4 top-4 z-10 flex rounded-full bg-white p-1 md:left-5 md:top-5">
            {(["preview", "code"] as const).map((t) => (
              <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className="relative rounded-full border-0 bg-transparent px-4 py-2 text-[14px] font-bold">
                {tab === t && <motion.span layoutId="exp-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                <span className={`relative transition-colors ${tab === t ? "text-white" : "text-ink"}`}>{t === "preview" ? "Preview" : "Code"}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-[2_1_340px] flex-col justify-between gap-6 px-2 pb-2 md:py-3">
          <div>
            <div className="label-mono mb-[14px] text-[12px]">
              FEATURED · EXP. {featured.no} · {featured.tag}
            </div>
            <h2 className="mb-4 mt-0 text-[44px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[64px]">
              {featured.title[0]}
              <br />
              {featured.title[1]}
            </h2>
            <p className="m-0 text-[17px] leading-[1.45] text-muted md:text-[18px]">{featured.body}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {featured.chips.map((c) => (
              <span key={c.label} className="bd rounded-full px-[14px] py-2 text-[14px] font-semibold" style={{ background: c.bg }}>
                {c.label}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-[10px]">
            <a className="pill inline-flex items-center gap-2 rounded-full bg-blue px-[22px] py-[14px] font-bold text-white no-underline" href={featured.sandbox}>
              Open sandbox ↗
            </a>
            <a className="pill bd inline-flex items-center gap-2 rounded-full bg-white px-[22px] py-[14px] font-bold text-ink no-underline" href={featured.github}>
              View on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── L03 · grid with filter + load more ─────────────── */
const span: Record<string, string> = {
  "1-1": "",
  "2-1": "md:col-span-2",
  "1-2": "md:row-span-2",
  "2-2": "md:col-span-2 md:row-span-2",
};

export function ExperimentGrid() {
  const [filter, setFilter] = useState<(typeof expFilters)[number]>("All");
  const [more, setMore] = useState(false);
  const pool = experiments.filter((e) => more || !e.extra);
  const list = pool.filter((e) => filter === "All" || e.tag === filter || (filter === "Interaction" && e.tag === "JS"));
  const extraCount = experiments.filter((e) => e.extra).length;

  return (
    <section className="wrap relative pb-14 md:pb-24 lg:pb-[120px]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-6 md:mb-7">
        <h2 className="m-0 text-[clamp(40px,6vw,88px)] font-extrabold leading-[0.9] tracking-[-0.05em]">All experiments</h2>
        <div role="group" aria-label="Filter experiments" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
          {expFilters.map((f) => (
            <motion.button
              key={f}
              type="button"
              whileTap={{ scale: 0.92 }}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`pill bd shrink-0 rounded-full px-[18px] py-[11px] text-[15px] font-bold ${filter === f ? "bg-ink text-white" : "bg-transparent text-ink"}`}
            >
              {f}
            </motion.button>
          ))}
        </div>
      </div>
      <motion.div layout className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        <AnimatePresence mode="popLayout">
          {list.map((e) => {
            const key = `${e.col ?? 1}-${e.row ?? 1}`;
            const mobileSpan = e.col === 2 || e.kind === "marquee" ? "col-span-2" : "";
            return (
              <motion.div
                key={e.file}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ duration: 0.5, ease }}
                className={`${mobileSpan} ${span[key]} ${e.row === 2 ? "row-span-2" : ""}`}
              >
                <ExperimentTile kind={e.kind} bg={e.bg} file={e.file} tag={e.tag} dark={e.bg === "#15151A"} className="size-full rounded-[20px] md:rounded-[28px]" />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="label-mono mt-4">No experiments with that tag yet.</p>}
      {!more && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setMore(true)}
            className="pill inline-flex items-center gap-[10px] rounded-full border-0 bg-ink px-7 py-4 text-[17px] font-bold text-white max-md:w-full max-md:justify-center"
          >
            Load more experiments <span className="font-mono text-[12px] text-lime">+{extraCount}</span>
          </button>
        </div>
      )}
    </section>
  );
}

/* ─────────────── L04 · lab notes slide in ─────────────── */
export function LabNotes() {
  return (
    <section className="wrap relative flex flex-wrap gap-6 pb-16 md:gap-12 md:pb-[140px]">
      <div className="flex-[0_0_300px]">
        <h2 className="mb-[14px] mt-0 text-[44px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[56px]">Lab notes</h2>
        <p className="m-0 text-[17px] leading-[1.45] text-muted">Short write-ups of what each experiment taught me.</p>
      </div>
      <RevealGroup className="min-w-0 flex-[999_1_600px] border-t-[1.5px] border-ink" stagger={0.06}>
        {labNotes.map((n) => (
          <RevealItem key={n.name} preset="left">
            <a
              href="#"
              className="tile grid grid-cols-[minmax(0,1fr)_20px] items-center gap-x-4 gap-y-2 border-b-[1.5px] border-ink px-2 py-[18px] text-ink no-underline md:grid-cols-[140px_minmax(0,1fr)_120px_24px] md:py-[22px]"
            >
              <span className="font-mono text-[12px] text-muted md:text-[13px]">{n.date}</span>
              <span className="col-start-1 row-start-2 text-[20px] font-bold tracking-[-0.02em] md:col-start-auto md:row-start-auto md:text-[26px]">
                [What I learned building {n.name}]
              </span>
              <span className="bd hidden justify-self-start rounded-full px-3 py-[6px] text-[13px] font-semibold md:inline-flex" style={{ background: n.bg }}>
                {n.tag}
              </span>
              <ArrowUpRight size={20} stroke="#15151A" className="row-span-2 row-start-1 self-center md:row-span-1 md:row-start-auto" />
            </a>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
