"use client";

import type { CSSProperties } from "react";
import { TLink } from "@/components/motion/PageTransition";
import { MouseParallax } from "@/components/motion/Parallax";
import { Availability, MetaRow, RiseLine } from "@/components/ui/bits";
import { ArrowRight, CircleText, Sparkle } from "@/components/ui/icons";
import { useLocalTime } from "@/hooks/useLocalTime";
import { site } from "@/content/site";

const HOVER = ["#3050FF", "#FF6A2B", "#FF5FB8", "#2FB56A", "#E8B400", "#8B6CFF"];

/** M01 · letters rise with stagger; each wobbles + recolours on hover. */
function Letters({ word, offset = 0, colorShift = 0 }: { word: string; offset?: number; colorShift?: number }) {
  return (
    <>
      {word.split("").map((ch, i) => (
        <span key={i} className="ltr" style={{ animationDelay: `${0.05 + (offset + i) * 0.05}s` }}>
          <span
            className="ltr-hover inline-block hover:[color:var(--hc)]"
            style={{ "--hc": HOVER[(i + colorShift) % HOVER.length] } as CSSProperties}
          >
            {ch}
          </span>
        </span>
      ))}
    </>
  );
}

export function Hero() {
  const time = useLocalTime();
  const first = site.first.toUpperCase();
  const last = site.last.toUpperCase();

  return (
    <section className="wrap relative pb-10 pt-2 md:pb-16 md:pt-6">
      <MetaRow items={["(001) PORTFOLIO '26", "DESIGNER × DEVELOPER", `${site.city.toUpperCase()}, IN · ${time} ${site.tzLabel}`, "SCROLL ↓"]} />

      <h1
        aria-label={`${site.first} ${site.last}`}
        className="mt-[22px] text-[clamp(72px,19vw,290px)] font-extrabold leading-[0.82] tracking-[-0.055em] md:mt-7"
        style={{ fontVariationSettings: "'opsz' 96" }}
      >
        <RiseLine className="whitespace-nowrap">
          <Letters word={first} />
        </RiseLine>
        <span className="flex items-center gap-[clamp(10px,2vw,32px)] md:justify-end">
          <span className="blob relative inline-flex size-[clamp(72px,15vw,220px)] shrink-0 items-center justify-center bg-lime">
            {/* spin the wrapper: rotating the <svg> itself re-runs layout every frame */}
            <span className="spin absolute size-[88%]">
              <CircleText id="hero-circ" text="DESIGN ✦ CODE ✦ MOTION ✦ DESIGN ✦ CODE ✦ MOTION ✦ " className="size-full" />
            </span>
            <Sparkle size="30%" />
          </span>
          <RiseLine block={false} className="whitespace-nowrap">
            <Letters word={last} offset={first.length} colorShift={1} />
          </RiseLine>
        </span>
      </h1>

      {/* M02 · floating stickers with mouse parallax */}
      <MouseParallax depth={0.03} className="absolute right-[22%] top-[150px] hidden md:block">
        <div className="float bd rounded-[22px] bg-tangerine px-[22px] py-4 font-mono text-[22px] font-bold" style={{ "--r": "-12deg" } as CSSProperties}>
          {"{ }"}
        </div>
      </MouseParallax>
      <MouseParallax depth={0.05} className="absolute right-[18px] top-[150px] md:right-[6%] md:top-[120px]">
        <div
          className="float2 bd rounded-full bg-bubblegum px-3 py-2 text-[14px] font-bold md:px-[18px] md:py-3 md:text-[18px]"
          style={{ "--r": "8deg", "--float": "-10px" } as CSSProperties}
        >
          Figma → React
        </div>
      </MouseParallax>
      <MouseParallax depth={0.06} className="absolute left-[44%] top-[470px] hidden lg:block">
        <Sparkle size={64} fill="#3050FF" className="float" />
      </MouseParallax>

      <div className="mt-7 flex flex-wrap items-end justify-between gap-8 md:mt-10">
        <div className="w-full md:max-w-[460px]">
          <p className="mb-5 text-[19px] font-medium leading-[1.35] md:mb-6 md:text-[22px]">
            <span className="md:hidden">I design interfaces people enjoy and build them in code that holds up.</span>
            <span className="hidden md:inline">{site.description}</span>
          </p>
          <div className="flex flex-col gap-[10px] md:flex-row md:flex-wrap md:gap-3">
            <TLink
              href="/work"
              className="pill inline-flex items-center justify-center gap-[10px] rounded-full bg-blue px-[26px] py-4 text-[17px] font-bold text-white no-underline"
            >
              See my work <ArrowRight size={18} />
            </TLink>
            <a
              href={site.cvHref}
              className="pill bd inline-flex items-center justify-center rounded-full bg-white px-[26px] py-4 text-[17px] font-bold text-ink no-underline"
            >
              Download CV
            </a>
          </div>
        </div>
        <div className="flex w-full items-center justify-between md:hidden">
          <Availability className="!text-[12px]" />
          <span className="wiggle font-hand text-[26px] font-bold text-blue">ships in React</span>
        </div>
        <div className="relative hidden items-end gap-[10px] md:flex">
          <svg width="90" height="70" viewBox="0 0 90 70" fill="none" stroke="#15151A" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M86 8 C60 4 30 18 22 52" />
            <path d="M12 42 L22 56 L34 44" />
          </svg>
          <p className="wiggle m-0 max-w-[260px] origin-left font-hand text-[34px] font-bold leading-none text-blue">
            pixels in Figma, <br />
            ships in React
          </p>
        </div>
      </div>
    </section>
  );
}
