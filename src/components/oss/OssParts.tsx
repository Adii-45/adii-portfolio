"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { TLink } from "@/components/motion/PageTransition";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { MouseParallax } from "@/components/motion/Parallax";
import { Counter } from "@/components/motion/Counter";
import { ChipPit } from "@/components/motion/ChipPit";
import { MetaRow, RiseLine } from "@/components/ui/bits";
import { ArrowUpRight, Sparkle } from "@/components/ui/icons";
import { cleanTitle, github, ossStats, otel, otherOtelRepos, prFilters, programs, prs, summerOfBitcoin, workstreams } from "@/content/opensource";

const ease = [0.22, 1, 0.36, 1] as const;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const fmtDate = (d: string) => monthFmt.format(new Date(`${d}T00:00:00Z`));
/** "feat(scope): …" → "scope" (shown under the repo name) */
const scopeOf = (t: string) => t.match(/^\w+\(([^)]*)\)!?:/)?.[1] ?? "";

/* ─────────────── O01 · hero ─────────────── */
export function OssHero() {
  return (
    <section className="wrap relative pb-14 pt-0 md:pb-[72px] md:pt-2 lg:pt-6">
      <MetaRow items={["(O) OPEN SOURCE", `GITHUB @${github.handle.toUpperCase()}`, "OPENTELEMETRY MEMBER", `IN PUBLIC SINCE ${github.since}`]} />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-8 md:mt-7 lg:gap-10">
        <h1 className="m-0 text-[clamp(88px,20vw,230px)] font-extrabold leading-[0.82] tracking-[-0.055em]">
          <RiseLine>
            <span className="ltr">Open</span>
          </RiseLine>
          <RiseLine>
            <span className="ltr" style={{ animationDelay: ".1s" }}>
              source<span className="text-blue">.</span>
            </span>
          </RiseLine>
        </h1>
        <div className="w-full md:flex md:items-end md:gap-7 lg:block lg:max-w-[460px] lg:pb-3">
          <p className="mb-5 mt-0 text-[18px] font-medium leading-[1.35] md:mb-0 md:flex-1 md:text-[20px] lg:mb-6 lg:text-[22px]">
            I contribute to OpenTelemetry most weeks, mainly the ecosystem explorer, where I&apos;m an approver and triager. Alongside: fixes in Apicurio
            Registry, Headlamp, OpenEverest, Podman and more.
          </p>
          <div className="flex flex-col gap-[10px] md:shrink-0 lg:flex-row lg:flex-wrap lg:gap-3">
            <a
              href={github.profile}
              {...ext}
              className="pill inline-flex items-center justify-center gap-[10px] rounded-full bg-blue px-[26px] py-4 text-[17px] font-bold text-white no-underline"
            >
              GitHub profile ↗
            </a>
            <TLink href="/contact" className="pill bd inline-flex items-center justify-center rounded-full bg-white px-[26px] py-4 text-[17px] font-bold text-ink no-underline">
              Say hi
            </TLink>
          </div>
        </div>
      </div>

      {/* stickers */}
      <MouseParallax depth={0.04} className="absolute right-[18px] top-[64px] md:left-1/2 md:right-auto md:top-[120px]">
        <span className="float bd inline-block rounded-full bg-lime px-3 py-2 text-[14px] font-extrabold md:px-[18px] md:py-3 md:text-[20px]" style={{ "--r": "-8deg" } as CSSProperties}>
          approver ✓
        </span>
      </MouseParallax>
      <MouseParallax depth={0.06} className="absolute right-[6%] top-[150px] hidden lg:block">
        <span className="float2 inline-block rounded-[16px] bg-ink px-[18px] py-3 font-mono text-[17px] font-bold text-lime" style={{ "--r": "6deg" } as CSSProperties}>
          git merge --no-ff
        </span>
      </MouseParallax>
      <MouseParallax depth={0.05} className="absolute left-[44%] top-[240px] hidden lg:block">
        <Sparkle size={64} fill="#FF6A2B" className="spin" />
      </MouseParallax>
    </section>
  );
}

/* ─────────────── O02 · stats (M08 tiles + counters) ─────────────── */
export function OssStats() {
  return (
    <section className="wrap relative pb-14 md:pb-[100px]">
      <RevealGroup className="grid grid-cols-2 gap-[10px] md:gap-5 lg:grid-cols-4">
        {ossStats.map((s) => (
          <RevealItem
            key={s.label}
            preset="pop"
            className="bd flex h-[140px] flex-col justify-between rounded-[22px] p-[14px] md:h-[200px] md:rounded-[32px] md:p-7"
            style={{ background: s.bg }}
          >
            <span className="font-mono text-[10px] md:text-[12px]">{s.label}</span>
            <span className="text-[56px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[88px]">
              <Counter value={s.value} />
            </span>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}

/* ─────────────── O03 · OpenTelemetry spotlight ─────────────── */
export function OtelSpotlight() {
  return (
    <section className="wrap relative pb-14 md:pb-[120px]">
      <RevealGroup className="flex flex-wrap gap-6 rounded-[26px] border-[1.5px] border-ink bg-ink p-5 text-paper md:gap-10 md:rounded-[40px] md:p-[clamp(24px,3vw,48px)]">
        <RevealItem preset="up" className="flex flex-[1_1_340px] flex-col justify-between gap-6 md:gap-8">
          <div>
            <div className="mb-3 font-mono text-[10px] text-lime md:mb-[18px] md:text-[13px]">01 — SPOTLIGHT · {otel.since} → NOW</div>
            <h2 className="mb-3 mt-0 text-[44px] font-extrabold leading-[0.9] tracking-[-0.05em] md:mb-[18px] md:text-[clamp(48px,5.4vw,84px)]">OpenTelemetry</h2>
            <p className="m-0 max-w-[440px] text-[15px] leading-[1.45] text-[#C9C8C2] md:text-[18px]">{otel.blurb}</p>
          </div>
          <div className="flex flex-col items-start gap-2 md:gap-[10px]">
            <span className="rounded-full bg-lime px-3 py-[7px] text-[13px] font-extrabold text-ink md:px-4 md:py-[10px] md:text-[16px]">{otel.roles[0]}</span>
            <span className="rounded-full border-[1.5px] border-paper px-3 py-[7px] text-[13px] font-bold md:px-4 md:py-[10px] md:text-[16px]">{otel.roles[1]}</span>
          </div>
          <div className="flex flex-wrap gap-6 md:gap-9">
            {[
              { v: otel.merged, l: "MERGED PRS", c: "text-lime" },
              { v: otel.inExplorer, l: "IN ECOSYSTEM-EXPLORER", c: "" },
              { v: otel.repos, l: "OTEL REPOS", c: "" },
            ].map((s) => (
              <div key={s.l}>
                <div className={`text-[52px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[72px] ${s.c}`}>
                  <Counter value={s.v} />
                </div>
                <div className="mt-2 font-mono text-[10px] md:text-[12px]">{s.l}</div>
              </div>
            ))}
          </div>
        </RevealItem>

        <div className="grid flex-[2_1_560px] grid-cols-1 gap-[10px] md:grid-cols-2 md:gap-4">
          {workstreams.map((w) => (
            <RevealItem key={w.title} preset="card">
              <div className="card bd flex h-full flex-col gap-[10px] rounded-[18px] p-4 text-ink md:min-h-[250px] md:gap-[14px] md:rounded-[28px] md:p-6" style={{ background: w.bg }}>
                <span className="font-mono text-[10px] md:text-[12px]">{w.kicker}</span>
                <h3 className="m-0 text-[24px] font-extrabold leading-none tracking-[-0.03em] md:text-[30px]">{w.title}</h3>
                <p className="m-0 flex-1 text-[14px] leading-[1.4] md:text-[16px]">{w.body}</p>
                <div className="flex flex-wrap gap-[6px]">
                  {w.prs.map((p) => (
                    <a
                      key={p.n}
                      href={p.url}
                      {...ext}
                      aria-label={`Pull request #${p.n}`}
                      className="chip bd rounded-full bg-white px-[10px] py-[6px] font-mono text-[12px] text-ink no-underline hover:-translate-y-1"
                    >
                      #{p.n}
                    </a>
                  ))}
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </RevealGroup>

      <div className="mt-4 flex flex-wrap items-center gap-2 md:mt-5 md:gap-[10px]">
        <span className="mr-1 w-full font-mono text-[11px] text-muted md:w-auto md:text-[13px]">ALSO IN OTEL →</span>
        {otherOtelRepos.map((r) => (
          <a key={r.name} href={r.url} {...ext} className="chip bd items-center gap-2 rounded-full bg-white px-[14px] py-2 text-[14px] font-bold text-ink no-underline md:px-4 md:py-[10px] md:text-[15px]">
            {r.name} <span className="font-mono font-normal text-muted">{r.n}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ─────────────── O04 · PR list with org filter (W01 re-flow) ─────────────── */
type PrFilter = (typeof prFilters)[number];

function Status({ s, className = "" }: { s: "merged" | "open"; className?: string }) {
  return (
    <span className={`bd rounded-full px-3 py-[5px] text-[12px] font-bold md:text-[13px] ${s === "merged" ? "bg-lime" : "bg-sky"} ${className}`}>
      {s === "merged" ? "Merged" : "Open"}
    </span>
  );
}
const PAGE = 10;

export function PrList() {
  const [filter, setFilter] = useState<PrFilter>("All");
  const [all, setAll] = useState(false);
  const reduce = useReducedMotion();

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: prs.length };
    prs.forEach((p) => (c[p.org] = (c[p.org] ?? 0) + 1));
    return c;
  }, []);

  const list = filter === "All" ? prs : prs.filter((p) => p.org === filter);
  const shown = all ? list : list.slice(0, PAGE);
  const hidden = list.length - shown.length;

  return (
    <section className="wrap relative pb-14 md:pb-[120px]">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4 md:mb-7 md:gap-6">
        <h2 className="m-0 text-[44px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[clamp(48px,6vw,88px)]">Pull requests</h2>
        <div role="group" aria-label="Filter by organisation" className="no-scrollbar -mx-4 flex w-[calc(100%+32px)] gap-2 overflow-x-auto px-4 md:mx-0 md:w-full md:px-0 lg:w-auto lg:flex-wrap">
          {prFilters.map((f) => {
            const on = filter === f;
            return (
              <motion.button
                key={f}
                type="button"
                whileTap={{ scale: 0.92 }}
                aria-pressed={on}
                onClick={() => {
                  setFilter(f);
                  setAll(false);
                }}
                className={`pill bd inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-[10px] text-[14px] font-bold md:px-[18px] md:py-[11px] md:text-[15px] ${on ? "bg-ink text-white" : "bg-transparent text-ink"}`}
              >
                {f}
                <span className="font-mono text-[10px] opacity-70 md:text-[11px]">{counts[f] ?? 0}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <LayoutGroup>
        <motion.ul layout={!reduce} className="m-0 list-none border-t-[1.5px] border-ink p-0">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => (
              <motion.li
                key={p.url}
                layout={!reduce}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.5, ease }}
              >
                <a
                  href={p.url}
                  {...ext}
                  data-fill
                  className="oss-row grid grid-cols-[minmax(0,1fr)_20px] items-center gap-x-4 gap-y-[6px] border-b-[1.5px] border-ink px-[2px] py-[14px] text-ink no-underline md:grid-cols-[96px_190px_minmax(0,1fr)_24px] md:gap-4 md:px-2 md:py-5 lg:grid-cols-[110px_260px_minmax(0,1fr)_96px_24px] lg:gap-5"
                >
                  <span className="font-mono text-[10px] text-muted md:text-[13px]">
                    {fmtDate(p.date)}
                    <span className="md:hidden"> · {p.repo}</span>
                  </span>
                  <span className="hidden font-mono text-[13px] leading-[1.4] md:block">
                    {p.repo} <span className="text-muted">#{p.number}</span>
                    {scopeOf(p.title) && <span className="block text-[12px] text-muted">{scopeOf(p.title)}</span>}
                  </span>
                  <span className="col-start-1 row-start-2 text-[18px] font-bold leading-[1.2] tracking-[-0.02em] md:col-start-auto md:row-start-auto md:text-[20px] lg:text-[22px]">
                    {cleanTitle(p.title)}
                    <Status s={p.status} className="ml-0 mt-2 flex w-max md:flex lg:hidden" />
                  </span>
                  <Status s={p.status} className="hidden justify-self-start lg:inline-flex" />
                  <ArrowUpRight size={20} stroke="#15151A" className="arr col-start-2 row-span-2 row-start-1 self-center md:col-start-auto md:row-span-1 md:row-start-auto" />
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <div className="mt-6 flex flex-col items-center justify-center gap-3 md:mt-10 md:flex-row">
        {hidden > 0 && (
          <button
            type="button"
            onClick={() => setAll(true)}
            className="pill bd inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-7 py-4 text-[17px] font-bold text-ink max-md:w-full"
          >
            Show all <span className="font-mono text-[12px] text-muted">+{hidden}</span>
          </button>
        )}
        <a
          href={github.allPrs}
          {...ext}
          className="pill inline-flex items-center justify-center gap-3 rounded-full bg-ink px-[30px] py-4 text-[17px] font-bold text-white no-underline max-md:w-full md:py-[18px] md:text-[18px]"
        >
          Everything on GitHub <span className="font-mono text-[13px] text-lime">({ossStats[0].value} merged)</span>
        </a>
      </div>
    </section>
  );
}

/* ─────────────── O05 · programs (M08 chip pits: drop in, drag + throw) ─────────────── */
export function Programs() {
  return (
    <section className="wrap relative pb-16 md:pb-[140px]">
      <h2 className="mb-4 mt-0 text-[40px] font-extrabold leading-[0.9] tracking-[-0.05em] md:mb-7 md:text-[clamp(48px,6vw,88px)]">
        Programs <span className="font-hand font-bold tracking-[-0.01em] text-blue">+ communities</span>
      </h2>
      <RevealGroup className="grid grid-cols-1 gap-[10px] md:grid-cols-2 md:gap-5" stagger={0.1}>
        <RevealItem preset="pop">
          <div className="card group bd relative flex h-full flex-col gap-3 overflow-hidden rounded-[22px] bg-butter p-[18px] md:min-h-[340px] md:gap-[18px] md:rounded-[32px] md:p-8">
            <span className="font-mono text-[10px] md:text-[12px]">{summerOfBitcoin.label}</span>
            <h3 className="m-0 max-w-[80%] text-[30px] font-extrabold leading-[0.95] tracking-[-0.04em] md:text-[44px]">{summerOfBitcoin.title}</h3>
            <p className="m-0 max-w-[420px] text-[15px] leading-[1.45] md:text-[17px]">{summerOfBitcoin.body}</p>
            <ChipPit
              chips={summerOfBitcoin.orgs}
              className="relative mt-auto min-h-[110px] pt-2 md:min-h-[120px]"
              chipClassName="px-[14px] py-[9px] text-[15px] md:px-5 md:py-3 md:text-[18px]"
            />
            <Sparkle size={90} className="spin absolute right-4 top-4 !size-9 group-hover:[animation-duration:3s] md:hidden lg:right-7 lg:top-7 lg:block lg:!size-[80px]" />
          </div>
        </RevealItem>
        <RevealItem preset="pop">
          <div className="bd relative flex h-full flex-col overflow-hidden rounded-[22px] bg-sky p-[18px] md:min-h-[340px] md:rounded-[32px] md:p-8">
            <span className="font-mono text-[10px] md:text-[12px]">ALSO TOOK PART IN</span>
            <span className="wiggle absolute right-4 top-3 font-hand text-[24px] font-bold text-blue md:right-6 md:top-6 md:text-[30px]">go on, drag us</span>
            <ChipPit
              chips={programs}
              className="relative mt-4 min-h-[190px] flex-1 md:mt-6 md:min-h-[200px]"
              chipClassName="px-[14px] py-[9px] text-[15px] md:px-5 md:py-3 md:text-[18px]"
            />
          </div>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
