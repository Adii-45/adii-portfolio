"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { process } from "@/content/home";

/**
 * How I work — M07: section pins; vertical scroll drives the horizontal
 * track; cards counter-rotate ±2°, progress bar scrubs. Tablet keeps the pin;
 * mobile becomes a native swipe with scroll-snap.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const el = track.current!;
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        tl.to(el, { x: () => -distance(), ease: "none" }, 0);
        tl.fromTo("[data-bar]", { scaleX: 0.08 }, { scaleX: 1, ease: "none" }, 0);
        gsap.utils.toArray<HTMLElement>("[data-pcard]").forEach((c, i) => {
          const r = i % 2 === 0 ? 2 : -2;
          tl.fromTo(c, { rotate: -r }, { rotate: r, ease: "none" }, 0);
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const onSwipe = () => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const w = card ? card.offsetWidth + 14 : 300;
    setActive(Math.round(el.scrollLeft / w));
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-ink pb-14 pt-6 text-paper md:flex md:min-h-screen md:flex-col md:justify-center md:pb-[120px] md:pt-10">
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pb-6 pt-8 md:pb-10 md:pt-[60px]">
        <h2 className="m-0 text-[clamp(48px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
          How I <span className="font-hand font-bold tracking-normal text-lime">work</span>
        </h2>
        <span className="font-mono text-[11px] text-fog md:hidden">SWIPE →</span>
        <div className="hidden items-center gap-[14px] font-mono text-[13px] text-fog md:flex">
          <span>01</span>
          <span className="relative inline-block h-1 w-[200px] rounded bg-graphite">
            <span data-bar className="absolute inset-0 origin-left rounded bg-lime" style={{ transform: "scaleX(0.35)" }} />
          </span>
          <span>{String(process.length).padStart(2, "0")}</span>
        </div>
      </div>

      <div
        ref={track}
        onScroll={onSwipe}
        className="no-scrollbar flex snap-x snap-mandatory gap-[14px] overflow-x-auto px-[clamp(16px,4vw,48px)] py-3 md:snap-none md:gap-6 md:overflow-visible"
      >
        {process.map((p) => (
          <div
            key={p.n}
            data-pcard
            className="flex h-[300px] w-[78vw] max-w-[300px] shrink-0 snap-start flex-col justify-between rounded-[24px] p-5 text-ink md:h-[440px] md:w-[400px] md:max-w-none md:rounded-[32px] md:p-8"
            style={{ background: p.bg, transform: `rotate(${p.rot}deg)` }}
          >
            <span className="text-[80px] font-extrabold leading-[0.8] tracking-[-0.06em] md:text-[120px]">{p.n}</span>
            <div>
              <h3 className="mb-[10px] mt-0 text-[30px] font-extrabold tracking-[-0.03em] md:text-[40px]">{p.title}</h3>
              <p className="m-0 text-[15px] leading-[1.45] md:text-[17px]">
                <span className="md:hidden">{p.short}</span>
                <span className="hidden md:inline">{p.body}</span>
              </p>
            </div>
          </div>
        ))}
        <span className="w-px shrink-0 md:hidden" aria-hidden="true" />
      </div>

      <div className="mt-4 flex justify-center gap-2 md:hidden" aria-hidden="true">
        {process.map((p, i) => (
          <span key={p.n} className="h-2 rounded-full transition-all duration-300" style={{ width: active === i ? 24 : 8, background: active === i ? "#CBF542" : "#34343C" }} />
        ))}
      </div>
    </section>
  );
}
