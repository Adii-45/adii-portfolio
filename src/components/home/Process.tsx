"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { process } from "@/content/home";

/**
 * How I work — M07 "Pipeline": a lime wire draws down through four stations as
 * you scroll. Each station lights up (dark outline → full colour) when it
 * crosses 60% of the viewport, its node pops, and its little artefact plays
 * (notes drop · curve draws · code types · checks tick). Desktop keeps a sticky
 * left rail with a rolling step counter; tablet + mobile run the same wire down
 * the left edge. Reduced motion: everything lit, no scrub.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        setActive(process.length - 1);
        return;
      }
      const rows = gsap.utils.toArray<HTMLElement>("[data-stage]");
      rows.forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 62%",
          end: "bottom 62%",
          onEnter: () => setActive(i),
          onEnterBack: () => setActive(i),
          onLeaveBack: () => i === 0 && setActive(-1),
        });
        const seg = row.querySelector("[data-seg]");
        if (seg)
          gsap.fromTo(seg, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: row, start: "top 62%", end: "bottom 62%", scrub: 0.6 } });
      });
    },
    { scope: root },
  );

  const cur = Math.max(0, active);
  const total = String(process.length).padStart(2, "0");

  return (
    <section ref={root} className="relative bg-ink pb-16 pt-14 text-paper md:pb-24 md:pt-20 lg:pb-[140px] lg:pt-[120px]">
      <div className="wrap grid grid-cols-1 gap-8 md:gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* rail */}
        <div className="lg:sticky lg:top-[110px] lg:self-start">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="m-0 text-[clamp(52px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
              How I <span className="font-hand font-bold tracking-normal text-lime">work</span>
            </h2>
            <span className="font-mono text-[11px] text-fog md:text-[13px] lg:hidden">
              {total} STEPS · SCROLL ↓
            </span>
          </div>

          <div className="mt-10 hidden lg:block" aria-hidden="true">
            <div className="flex items-end gap-3">
              <span className="flex text-[200px] font-extrabold leading-[0.8] tracking-[-0.06em] text-lime">
                0
                <span className="relative inline-block h-[0.8em] overflow-hidden">
                  <span className="block transition-transform duration-700 ease-[cubic-bezier(.34,1.56,.64,1)]" style={{ transform: `translateY(${-cur * 0.8}em)` }}>
                    {process.map((p) => (
                      <span key={p.n} className="block h-[0.8em]">
                        {Number(p.n)}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
              <span className="pb-3 font-mono text-[14px] text-fog">/ {total}</span>
            </div>
            <div className="relative mt-5 h-[44px] overflow-hidden">
              {process.map((p, i) => (
                <span
                  key={p.n}
                  className="absolute left-0 top-0 font-hand text-[40px] font-bold leading-none transition-all duration-500"
                  style={{ opacity: i === cur ? 1 : 0, transform: `translateY(${(i - cur) * 24}px) rotate(-2deg)` }}
                >
                  {p.title.toLowerCase()} →
                </span>
              ))}
            </div>
            <div className="mt-8 flex gap-2">
              {process.map((p, i) => (
                <span key={p.n} className="relative h-[6px] flex-1 overflow-hidden rounded-full bg-graphite">
                  <span className="absolute inset-0 origin-left rounded-full transition-transform duration-500" style={{ background: p.bg, transform: `scaleX(${i <= active ? 1 : 0})` }} />
                </span>
              ))}
            </div>
            <p className="mb-0 mt-6 max-w-[340px] text-[16px] leading-[1.45] text-fog">Same four steps whether it&apos;s a landing page or a design system. Usually six weeks, start to live.</p>
          </div>
        </div>

        {/* wire + stations */}
        <ol className="m-0 list-none p-0">
          {process.map((p, i) => (
            <Station key={p.n} p={p} i={i} lit={i <= active} now={i === active} last={i === process.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}

type Step = (typeof process)[number];

function Station({ p, i, lit, now, last }: { p: Step; i: number; lit: boolean; now: boolean; last: boolean }) {
  return (
    <li data-stage className="relative flex gap-4 pb-6 md:gap-7 md:pb-10">
      {/* wire segment to the next node */}
      {!last && (
        <span className="absolute bottom-0 left-[21px] top-[22px] w-[3px] -translate-x-1/2 rounded bg-graphite md:left-[28px] md:top-[28px]" aria-hidden="true">
          <span data-seg className="absolute inset-0 origin-top rounded bg-lime" />
        </span>
      )}
      {/* node */}
      <span
        className={`relative z-10 flex size-[42px] shrink-0 items-center justify-center rounded-full border-[1.5px] font-mono text-[12px] transition-all duration-500 md:size-14 md:text-[14px] ${lit ? "border-lime bg-lime text-ink" : "border-graphite bg-ink text-fog"}`}
        style={{ transform: now ? "scale(1.12)" : "scale(1)", transitionTimingFunction: "cubic-bezier(.34,1.56,.64,1)" }}
      >
        {p.n}
        {now && <span className="dot-pulse absolute inset-0 rounded-full" style={{ animationName: "pulseLime" }} aria-hidden="true" />}
      </span>

      {/* card */}
      <div
        className={`group min-w-0 flex-1 rounded-[24px] border-[1.5px] p-5 transition-[background-color,color,border-color,transform,box-shadow] duration-500 md:rounded-[28px] md:p-7 ${lit ? "border-ink text-ink" : "border-graphite text-paper"}`}
        style={{
          background: lit ? p.bg : "#1D1D23",
          transform: lit ? `rotate(${now ? p.rot : 0}deg)` : "translateY(8px)",
          boxShadow: now ? "6px 8px 0 #F6F5F1" : "0 0 0 transparent",
        }}
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-stretch md:gap-7">
          <div className="flex min-w-0 flex-1 flex-col">
            <div className={`flex items-center justify-between font-mono text-[11px] md:text-[12px] ${lit ? "" : "text-fog"}`}>
              <span>STEP {p.n}</span>
              <span className={`rounded-full px-[10px] py-1 ${lit ? "bd bg-white" : "border-[1.5px] border-graphite"}`}>{p.when}</span>
            </div>
            <h3 className="mb-2 mt-4 text-[32px] font-extrabold leading-[0.95] tracking-[-0.04em] md:mt-6 md:text-[44px]">{p.title}</h3>
            <p className={`m-0 text-[15px] leading-[1.45] md:text-[17px] ${lit ? "" : "text-fog"}`}>{p.body}</p>
            <div className="mt-4 flex flex-wrap gap-[6px] md:mt-auto md:pt-5">
              {p.tags.map((t) => (
                <span key={t} className={`rounded-full px-[10px] py-1 text-[12px] font-semibold md:text-[13px] ${lit ? "bd bg-white/70" : "border-[1.5px] border-graphite text-fog"}`}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className={`relative h-[140px] shrink-0 overflow-hidden rounded-[16px] border-[1.5px] transition-colors duration-500 md:h-auto md:min-h-[190px] md:w-[220px] lg:w-[240px] ${lit ? "border-ink bg-paper" : "border-graphite bg-[#24242B]"}`}>
            <StageArt i={i} on={lit} />
          </div>
        </div>
      </div>
    </li>
  );
}

const pop = "cubic-bezier(.34,1.56,.64,1)";

/** Per-step artefact; `on` plays it in. */
function StageArt({ i, on }: { i: number; on: boolean }) {
  if (i === 0) {
    const notes = [
      { t: "who for?", bg: "#FFFFFF", x: "6%", y: "10%", r: -8 },
      { t: "why now?", bg: "#FFDB57", x: "46%", y: "30%", r: 6 },
      { t: "what wins?", bg: "#BFE3FF", x: "12%", y: "58%", r: -3 },
    ];
    return (
      <>
        {notes.map((n, k) => (
          <span
            key={n.t}
            className="bd absolute rounded-[10px] px-3 py-2 font-hand text-[22px] font-bold leading-none text-ink shadow-[3px_4px_0_#15151A] md:text-[24px]"
            style={{
              left: n.x,
              top: n.y,
              background: n.bg,
              opacity: on ? 1 : 0,
              transform: on ? `rotate(${n.r}deg)` : `translateY(-40px) rotate(${n.r * 3}deg)`,
              transition: `transform .6s ${pop} ${0.1 + k * 0.12}s, opacity .3s ${0.1 + k * 0.12}s`,
            }}
          >
            {n.t}
          </span>
        ))}
        <span className="absolute bottom-3 right-3 font-mono text-[10px] text-muted" style={{ opacity: on ? 1 : 0, transition: "opacity .4s .5s" }}>
          +23 MORE
        </span>
      </>
    );
  }
  if (i === 1) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(#15151A22_1px,transparent_1px)] [background-size:14px_14px]">
        <svg viewBox="0 0 200 140" className="absolute inset-0 size-full" preserveAspectRatio="none" aria-hidden="true">
          <line x1="20" y1="120" x2="70" y2="120" stroke="#3050FF" strokeWidth="1.5" strokeDasharray="3 3" style={{ opacity: on ? 1 : 0, transition: "opacity .3s .5s" }} />
          <line x1="180" y1="20" x2="110" y2="10" stroke="#3050FF" strokeWidth="1.5" strokeDasharray="3 3" style={{ opacity: on ? 1 : 0, transition: "opacity .3s .5s" }} />
          <path
            d="M20 120 C70 120 110 10 180 20"
            fill="none"
            stroke="#15151A"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            style={{ strokeDashoffset: on ? 0 : 1, transition: "stroke-dashoffset 1s cubic-bezier(.22,1,.36,1) .15s" }}
          />
        </svg>
        <span className="bd absolute left-[33%] top-[83%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime" style={{ transform: `translate(-50%,-50%) scale(${on ? 1 : 0})`, transition: `transform .4s ${pop} .6s` }} />
        <span className="bd absolute left-[55%] top-[7%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-tangerine" style={{ transform: `translate(-50%,-50%) scale(${on ? 1 : 0})`, transition: `transform .4s ${pop} .7s` }} />
        <span className="bd absolute bottom-2 right-2 rounded-full bg-white px-2 py-[2px] font-mono text-[10px] text-ink" style={{ opacity: on ? 1 : 0, transition: "opacity .3s .9s" }}>
          ease-out-back
        </span>
      </div>
    );
  }
  if (i === 2) {
    const lines = [
      { c: "#FF9ED8", t: "<Hero />", w: "55%" },
      { c: "#CBF542", t: "<Process steps={4} />", w: "90%" },
      { c: "#BFE3FF", t: "<Card tone=\"blue\" />", w: "80%" },
      { c: "#FFDB57", t: "export default Page", w: "85%" },
    ];
    return (
      <div className="absolute inset-0 flex flex-col gap-[7px] bg-ink p-3 font-mono text-[11px] md:p-4 md:text-[12px]">
        <div className="mb-1 flex gap-[5px]" aria-hidden="true">
          {["#FF6A2B", "#FFDB57", "#CBF542"].map((c) => (
            <span key={c} className="size-2 rounded-full" style={{ background: c }} />
          ))}
        </div>
        {lines.map((l, k) => (
          <span key={l.t} className="block overflow-hidden whitespace-nowrap" style={{ color: l.c, maxWidth: on ? l.w : "0%", transition: `max-width .5s steps(14) ${0.15 + k * 0.35}s` }}>
            {l.t}
          </span>
        ))}
        <span className="caret mt-[2px] block h-[13px] w-[7px] bg-lime" />
      </div>
    );
  }
  const checks = ["Lighthouse 100", "Analytics live", "Easing pass #3"];
  return (
    <div className="absolute inset-0 flex flex-col justify-between p-3 text-ink md:p-4">
      <span className="bd flex w-fit items-center gap-2 rounded-full bg-white px-[10px] py-1 font-mono text-[11px]">
        <span className={`size-2 rounded-full bg-[#1FBF5B] ${on ? "dot-pulse" : ""}`} />
        LIVE
      </span>
      <ul className="m-0 flex list-none flex-col gap-[6px] p-0">
        {checks.map((c, k) => (
          <li key={c} className="flex items-center gap-2 text-[13px] font-semibold md:text-[14px]">
            <span
              className="bd flex size-[18px] shrink-0 items-center justify-center rounded-[6px] text-[11px] transition-colors"
              style={{ background: on ? "#CBF542" : "#FFFFFF", transitionDelay: `${0.3 + k * 0.25}s` }}
            >
              <span style={{ transform: `scale(${on ? 1 : 0})`, transition: `transform .35s ${pop} ${0.3 + k * 0.25}s` }}>✓</span>
            </span>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}
