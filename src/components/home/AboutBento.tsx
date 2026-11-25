"use client";

import { ChipPit } from "@/components/motion/ChipPit";
import { Counter } from "@/components/motion/Counter";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Dot, Portrait } from "@/components/ui/bits";
import { toolbox } from "@/content/home";
import { site } from "@/content/site";

/**
 * Hey, that's me — M08: tiles pop in (scale 0.8 → 1, stagger 0.08s, spring),
 * counters tick 0 → N, toolbox chips drop in, bounce, and are draggable.
 */
function Toolbox() {
  return (
    <ChipPit
      chips={toolbox}
      className="absolute inset-x-5 bottom-[18px] top-14"
      chipClassName="px-3 py-[6px] text-[12px] md:px-5 md:py-3 md:text-[18px]"
    />
  );
}

export function AboutBento() {
  return (
    <section className="wrap relative py-14 md:py-[120px]">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-12 md:mb-10">
        <h2 className="m-0 text-[clamp(44px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em]">Hey, that&apos;s me.</h2>
        <span className="label-mono hidden md:inline">(004) ABOUT + NUMBERS</span>
      </div>

      <RevealGroup className="grid grid-cols-2 gap-3 md:auto-rows-[220px] md:gap-5 lg:grid-cols-4" stagger={0.08}>
        <RevealItem
          preset="pop"
          className="bd relative col-span-2 flex h-[300px] items-center justify-center overflow-hidden rounded-[24px] bg-blue md:col-span-1 md:row-span-2 md:h-auto md:rounded-[32px]"
        >
          <Portrait className="w-[72%] max-w-[260px]" sizes="(min-width: 768px) 260px, 72vw" />
          <span className="wiggle bd absolute bottom-4 left-4 rounded-full bg-white px-4 py-1 font-hand text-[28px] font-bold md:bottom-6 md:left-6 md:text-[34px]">
            that&apos;s me!
          </span>
        </RevealItem>

        <RevealItem preset="pop" className="bd flex h-[150px] flex-col justify-between rounded-[24px] bg-white p-4 md:h-auto md:rounded-[32px] md:p-7">
          <span className="font-mono text-[10px] text-muted md:text-[12px]">PROJECTS SHIPPED</span>
          <span className="text-[56px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[88px]">
            <Counter value={site.stats.projectsShipped} />
            <span className="text-blue">+</span>
          </span>
        </RevealItem>

        <RevealItem preset="pop" className="bd flex h-[150px] flex-col justify-between rounded-[24px] bg-lime p-4 md:h-auto md:rounded-[32px] md:p-7">
          <span className="font-mono text-[10px] md:text-[12px]">YEARS DESIGNING + CODING</span>
          <span className="text-[56px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[88px]">
            <Counter value={site.stats.years} />
          </span>
        </RevealItem>

        <RevealItem preset="pop" className="bd col-span-2 flex flex-col justify-between gap-6 rounded-[24px] bg-butter p-4 md:col-span-1 md:rounded-[32px] md:p-7">
          <span className="flex items-center gap-2 font-mono text-[12px]">
            <Dot size={9} />
            CURRENTLY
          </span>
          <span className="text-[22px] font-bold leading-[1.15] tracking-[-0.02em] md:text-[26px]">{site.current}</span>
        </RevealItem>

        <RevealItem preset="pop" className="bd relative col-span-2 h-[220px] overflow-hidden rounded-[24px] bg-sky p-4 md:h-auto md:rounded-[32px] md:p-7 lg:col-span-3">
          <span className="font-mono text-[10px] md:text-[12px]">TOOLBOX</span>
          <Toolbox />
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
