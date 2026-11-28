"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import { TLink } from "@/components/motion/PageTransition";
import { ProjectShot } from "@/components/ui/ProjectShot";
import { ArrowRight, ArrowUpRight, GridIcon, ListIcon, Sparkle } from "@/components/ui/icons";
import { MetaRow, RiseLine } from "@/components/ui/bits";
import { byNewest, trackProjects, tracks, type Project, type Track } from "@/content/projects";

const ease = [0.22, 1, 0.36, 1] as const;

const rangeOf = (list: Project[]) => {
  const years = list.map((p) => Number(p.year));
  return `${Math.min(...years)} — ${Math.max(...years)}`;
};

/** W01 · count 00 → N in steps over 0.8s */
export function StepCount({ to }: { to: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setN(to);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setN(Math.min(to, i));
      if (i >= to) window.clearInterval(id);
    }, 800 / to);
    return () => window.clearInterval(id);
  }, [to]);
  return <>{String(n).padStart(2, "0")}</>;
}

/** Desktop/tablet grid spans from the design (only for the curated "All" view). */
const SMALL = { col: "", h: "md:h-[240px] lg:h-[280px]" };
/** Curated "All" grids, keyed by card count, so every row fills on tablet (2 cols) and desktop (3 cols). */
const LAYOUTS: Record<number, { col: string; h: string }[]> = {
  6: [
    { col: "md:col-span-2", h: "md:h-[340px] lg:h-[400px]" },
    { col: "", h: "md:h-[240px] lg:h-[400px]" },
    SMALL,
    SMALL,
    SMALL,
    { col: "md:col-span-2 lg:col-span-3", h: "md:h-[260px] lg:h-[300px]" },
  ],
  // desktop: big+small · 3 small · small+big · full width — tablet: full · pairs · full
  8: [
    { col: "md:col-span-2", h: "md:h-[340px] lg:h-[400px]" },
    { col: "", h: "md:h-[240px] lg:h-[400px]" },
    SMALL,
    SMALL,
    SMALL,
    { col: "", h: "md:h-[240px] lg:h-[400px]" },
    { col: "lg:col-span-2", h: "md:h-[240px] lg:h-[400px]" },
    { col: "md:col-span-2 lg:col-span-3", h: "md:h-[260px] lg:h-[300px]" },
  ],
};

/** Desktop/tablet grid spans (only for the curated "All" view). */
function spanFor(i: number, all: boolean, count: number) {
  if (!all) return SMALL;
  return LAYOUTS[count]?.[i] ?? SMALL;
}

function Card({ p, i, all, count }: { p: Project; i: number; all: boolean; count: number }) {
  const s = spanFor(i, all, count);
  return (
    <motion.div
      layout
      key={p.slug}
      className={s.col}
      initial={{ opacity: 0, y: 60, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease, delay: i * 0.08 } }}
      exit={{ opacity: 0, scale: 0.4, transition: { duration: 0.35, ease } }}
      transition={{ layout: { duration: 0.6, ease } }}
    >
      <TLink
        href={`/work/${p.slug}`}
        data-cursor="View"
        className="card bd flex h-full flex-col gap-3 rounded-[24px] p-3 text-ink no-underline md:gap-[14px] md:rounded-[28px] md:p-4 lg:gap-[18px] lg:rounded-[32px] lg:p-5"
        style={{ background: p.bg }}
      >
        <ProjectShot project={p} size="lg" label="[cover]" revealDelay={(i % 3) * 110} className={`h-[210px] rounded-[16px] md:rounded-[18px] lg:rounded-[20px] ${s.h}`} />
        <div className="flex items-start justify-between gap-3 max-md:items-center">
          <div>
            <div className="mb-[6px] font-mono text-[10px] md:text-[11px] lg:text-[12px]">
              {String(i + 1).padStart(2, "0")} — {p.discipline} · {p.year}
            </div>
            <h2 className="m-0 text-[26px] font-extrabold leading-none tracking-[-0.03em] md:text-[28px] lg:mb-[10px] lg:text-[34px]">{p.name}</h2>
            <span className="bd mt-2 hidden rounded-full bg-white px-3 py-[6px] text-[14px] font-semibold lg:inline-flex">{p.stack}</span>
          </div>
          <span className="arrow bd flex size-10 shrink-0 items-center justify-center rounded-full bg-white md:size-11 lg:size-[52px]">
            <ArrowRight size={18} stroke="#15151A" />
          </span>
        </div>
      </TLink>
    </motion.div>
  );
}

function TrackTag({ t }: { t: Track }) {
  return (
    <span className="bd inline-flex items-center gap-[6px] rounded-full bg-white px-[10px] py-[3px] text-[12px] font-bold">
      <span className="bd size-[9px] rounded-full" style={{ background: tracks[t].bg }} />
      {tracks[t].title}
    </span>
  );
}

/** W04 · list rows fill lime; cover follows the cursor and tilts with x-velocity. */
export function IndexList({ rows, showTrack = false }: { rows: Project[]; showTrack?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<Project | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 170, damping: 22 });
  const y = useSpring(my, { stiffness: 170, damping: 22 });
  const vx = useVelocity(x);
  const rotate = useTransform(vx, [-1200, 0, 1200], [-14, -5, 6], { clamp: true });

  const onMove = (e: MouseEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left - 120);
    my.set(e.clientY - r.top - 190);
  };

  return (
    <div ref={box} className="relative" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
      <div className="hidden grid-cols-[80px_minmax(0,2fr)_minmax(0,1.4fr)_minmax(0,1.4fr)_80px_40px] gap-4 px-4 pb-3 font-mono text-[12px] text-muted lg:grid">
        <span>NO.</span>
        <span>PROJECT</span>
        <span>DISCIPLINE</span>
        <span>STACK</span>
        <span>YEAR</span>
        <span />
      </div>
      <div className="border-t-[1.5px] border-ink">
        {rows.map((r) => (
          <TLink
            key={r.slug}
            href={`/work/${r.slug}`}
            onMouseEnter={() => setHover(r)}
            onFocus={() => setHover(r)}
            className="group relative grid grid-cols-[40px_minmax(0,1fr)_20px] items-center gap-[10px] border-b-[1.5px] border-ink px-[6px] py-[14px] text-ink no-underline transition-[background-color,padding] duration-[400ms] ease-out hover:bg-lime md:grid-cols-[56px_minmax(0,1fr)_70px_24px] md:gap-[14px] md:px-[10px] md:py-[18px] lg:grid-cols-[80px_minmax(0,2fr)_minmax(0,1.4fr)_minmax(0,1.4fr)_80px_40px] lg:gap-4 lg:px-4 lg:py-[22px] lg:hover:pl-7"
          >
            <span className="font-mono text-[11px] md:text-[13px] lg:text-[14px]">({r.no})</span>
            <span>
              <span className="block text-[22px] font-extrabold leading-[1.05] tracking-[-0.03em] md:text-[30px] lg:text-[40px] lg:leading-none lg:tracking-[-0.04em]">{r.name}</span>
              <span className="text-[13px] text-muted md:text-[15px] lg:hidden">
                {showTrack && <span className="mr-1 font-semibold text-ink">{tracks[r.track].title} ·</span>}
                {r.discipline} · <span className="md:hidden">{r.year}</span>
                <span className="hidden md:inline">{r.stack}</span>
              </span>
            </span>
            <span className="hidden items-center gap-2 text-[17px] lg:flex">
              {r.discipline}
              {showTrack && <TrackTag t={r.track} />}
            </span>
            <span className="hidden text-[17px] text-muted lg:block">{r.stack}</span>
            <span className="hidden font-mono text-[13px] md:block lg:text-[14px]">{r.year}</span>
            <ArrowUpRight size={22} stroke="#15151A" className="size-[18px] md:size-5 lg:size-[22px]" />
          </TLink>
        ))}
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[170px] w-[240px] lg:block"
        style={{ x, y, rotate, opacity: hover ? 1 : 0, scale: hover ? 1 : 0.7, transition: "opacity .25s, scale .4s cubic-bezier(.34,1.56,.64,1)" }}
      >
        {hover && <ProjectShot project={hover} size="sm" className="size-full rounded-[18px]" />}
      </motion.div>
    </div>
  );
}

/** /work/design and /work/dev — W01–W04 on one track's projects. */
export function TrackIndex({ track }: { track: Track }) {
  const t = tracks[track];
  const list0 = trackProjects(track);
  const [filter, setFilter] = useState<string>("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const reduce = useReducedMotion();
  const isDev = track === "dev";

  // ?filter=Brand deep links
  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get("filter");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (f && t.types.includes(f)) setFilter(f);
  }, [t.types]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: list0.length };
    t.types.forEach((ty) => (c[ty] = list0.filter((p) => p.type === ty).length));
    return c;
  }, [list0, t.types]);

  const all = filter === "All";
  const grid = all ? list0 : list0.filter((p) => p.type === filter);
  const list = [...grid].sort(byNewest);

  const pick = (f: string) => {
    setFilter(f);
    const url = new URL(window.location.href);
    if (f === "All") url.searchParams.delete("filter");
    else url.searchParams.set("filter", f);
    window.history.replaceState(null, "", url);
  };

  const viewBtn = (v: "grid" | "list", label: string, Icon: typeof GridIcon) => (
    <button
      type="button"
      aria-pressed={view === v}
      onClick={() => setView(v)}
      className={`flex items-center gap-2 rounded-full border-0 px-4 py-[9px] text-[14px] transition-colors lg:px-5 lg:py-[10px] lg:text-[15px] ${view === v ? "bg-ink font-bold text-white" : "bg-transparent font-semibold text-ink"}`}
    >
      <span className="hidden lg:inline-flex">
        <Icon />
      </span>
      {label}
    </button>
  );

  return (
    <>
      {/* HERO */}
      <section className="wrap relative pb-8 pt-0 md:pb-12 md:pt-2 lg:pb-14 lg:pt-6">
        <MetaRow
          items={[
            <TLink key="b" href="/work" className="text-ink no-underline hover:text-blue">
              ← ALL WORK
            </TLink>,
            `${list0.length} ${t.title.toUpperCase()} PROJECTS`,
            rangeOf(list0),
            t.meta,
          ]}
        />
        <div className="mt-5 flex flex-wrap items-end justify-between gap-8 md:mt-6 lg:mt-7">
          <h1
            className={`relative m-0 flex items-start font-extrabold leading-[0.8] tracking-[-0.06em] ${
              isDev ? "text-[136px] md:text-[230px] lg:text-[clamp(110px,20vw,300px)]" : "text-[92px] md:text-[168px] lg:text-[clamp(96px,15vw,230px)]"
            }`}
          >
            <RiseLine block={false}>
              {t.title.split("").map((c, i) => (
                <span key={i} className="ltr" style={{ animationDelay: `${i * 0.06}s` }}>
                  {c}
                </span>
              ))}
            </RiseLine>
            {isDev && <span aria-hidden="true" className="caret ml-[0.04em] mt-[0.12em] inline-block h-[0.62em] w-[0.12em] rounded-[0.02em] bg-lime" />}
            <span className="pt-[0.06em]">
              <span className="ml-1 block font-mono text-[14px] font-normal leading-none tracking-normal md:ml-2 md:text-[22px] lg:ml-[10px] lg:text-[0.12em]">
                (<StepCount to={list0.length} />)
              </span>
            </span>
            {!isDev && (
              <span aria-hidden="true" className="absolute -right-[0.35em] top-[0.05em] hidden md:block">
                <Sparkle fill="#FF6A2B" className="spin !size-[0.3em]" />
              </span>
            )}
          </h1>
          <div className="flex w-full items-center justify-between gap-5 md:w-auto md:flex-col md:items-end lg:pb-5">
            <p className="wiggle m-0 origin-right font-hand text-[26px] font-bold text-blue md:text-[30px] lg:text-[34px]">{t.tagline}</p>
            <div role="group" aria-label="View" className="bd hidden rounded-full bg-white p-1 md:flex lg:p-[5px]">
              {viewBtn("grid", "Grid", GridIcon)}
              {viewBtn("list", "List", ListIcon)}
            </div>
          </div>
        </div>
        <div role="group" aria-label={`Filter ${t.title.toLowerCase()} projects`} className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 md:mx-0 md:mt-7 md:px-0 lg:mt-9 lg:flex-wrap">
          {["All", ...t.types].map((f) => {
            const on = filter === f;
            return (
              <motion.button
                key={f}
                type="button"
                whileTap={{ scale: 0.92 }}
                aria-pressed={on}
                onClick={() => pick(f)}
                className={`pill bd inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-[10px] text-[14px] font-bold md:px-[18px] md:py-[11px] md:text-[15px] lg:px-5 lg:py-3 ${on ? "bg-ink text-white" : "bg-transparent text-ink"}`}
              >
                {f}
                <span className="font-mono text-[10px] opacity-70 md:text-[11px] lg:text-[12px]">{counts[f]}</span>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* GRID */}
      {view === "grid" && (
        <section className="wrap relative pb-14 md:pb-24 lg:pb-[120px]">
          <LayoutGroup>
            <motion.div layout={!reduce} className="grid grid-cols-1 gap-[14px] md:grid-cols-2 md:gap-[18px] lg:grid-cols-3 lg:gap-6">
              <AnimatePresence mode="popLayout">
                {grid.map((p, i) => (
                  <Card key={p.slug} p={p} i={i} all={all} count={grid.length} />
                ))}
              </AnimatePresence>
            </motion.div>
          </LayoutGroup>
          {grid.length === 0 && <p className="label-mono">Nothing here yet.</p>}
        </section>
      )}

      {/* INDEX LIST */}
      <section className="wrap relative pb-14 md:pb-24 lg:pb-[120px]">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-12 md:mb-6 lg:mb-8">
          <h2 className="m-0 text-[52px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[80px] lg:text-[clamp(56px,8vw,120px)]">Index</h2>
          <span className="label-mono hidden text-[12px] md:inline lg:text-[13px]">
            <span className="hidden lg:inline">(LIST VIEW) · SORT: </span>NEWEST ↓
          </span>
        </div>
        <IndexList rows={list} />
      </section>
    </>
  );
}
