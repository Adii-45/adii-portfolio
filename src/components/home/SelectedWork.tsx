"use client";

import { useRef } from "react";
import { TLink } from "@/components/motion/PageTransition";
import { ProjectShot } from "@/components/ui/ProjectShot";
import { ArrowRight } from "@/components/ui/icons";
import { Tag } from "@/components/ui/bits";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { featuredProjects, homeLabel, projects, tracks } from "@/content/projects";

/**
 * Selected work — M05: on desktop the featured card pins at top: 96px while
 * the 3-up slides over it; it scales 1 → 0.9 and dims. Hover: lift, cover
 * scale, arrow rotates; "View" cursor.
 */
export function SelectedWork() {
  const root = useRef<HTMLElement>(null);
  const [feat, ...rest] = featuredProjects.slice(0, 4);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1200px)", () => {
        gsap.to("[data-feat]", {
          scale: 0.9,
          ease: "none",
          scrollTrigger: { trigger: "[data-stack]", start: "top top+=96", end: "bottom bottom-=20%", scrub: true },
        });
        // 6% black overlay = brightness(0.94), without repainting the card
        gsap.to("[data-dim]", {
          opacity: 0.06,
          ease: "none",
          scrollTrigger: { trigger: "[data-stack]", start: "top top+=96", end: "bottom bottom-=20%", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="work" ref={root} className="wrap relative pb-14 md:pb-[120px]">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-6 md:mb-10">
        <h2 className="m-0 text-[clamp(56px,10vw,156px)] font-extrabold leading-[0.86] tracking-[-0.05em]">
          Selected
          <br />
          work<sup className="top-[0.18em] ml-2 align-top font-mono text-[0.16em] font-normal tracking-normal">({String(featuredProjects.slice(0, 4).length).padStart(2, "0")})</sup>
        </h2>
        <div role="group" aria-label="Browse work" className="hidden flex-wrap gap-2 md:flex">
          <TLink href="/work" className="pill bd rounded-full bg-ink px-5 py-3 text-[15px] font-bold text-white no-underline">
            All
          </TLink>
          {[
            { label: "Design", href: tracks.design.href },
            { label: "Dev", href: tracks.dev.href },
            { label: "Open source", href: "/open-source" },
          ].map((c) => (
            <TLink key={c.href} href={c.href} className="pill bd rounded-full px-5 py-3 text-[15px] font-semibold text-ink no-underline">
              {c.label}
            </TLink>
          ))}
        </div>
      </div>

      <div data-stack className="relative">
        {/* featured */}
        <div data-feat className="z-0 mb-[14px] origin-top md:mb-6 lg:sticky lg:top-24">
          <TLink
            href={`/work/${feat.slug}`}
            data-cursor="View"
            className="card bd relative flex flex-col-reverse gap-3 rounded-[24px] p-3 text-ink no-underline md:flex-row md:flex-wrap md:gap-8 md:rounded-[36px] md:p-[clamp(20px,3vw,40px)]"
            style={{ background: feat.bg }}
          >
            <span data-dim aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] bg-black opacity-0" />
            <div className="flex flex-col justify-between gap-8 md:min-h-[380px] md:flex-[1_1_320px]">
              <div className="hidden font-mono text-[13px] md:block">01 — FEATURED · {feat.year}</div>
              <div className="flex items-center justify-between gap-3 md:block">
                <div>
                  <div className="mb-[6px] font-mono text-[10px] md:hidden">01 — FEATURED · {feat.year}</div>
                  <h3 className="m-0 text-[26px] font-extrabold leading-[0.95] tracking-[-0.04em] md:mb-4 md:text-[clamp(40px,5vw,72px)]">{feat.name}</h3>
                  <p className="mb-5 hidden max-w-[420px] text-[18px] leading-[1.4] md:block">{feat.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-2 md:mt-0">
                    <Tag className="max-md:!px-[10px] max-md:!py-[6px] max-md:!text-[12px]">{feat.discipline}</Tag>
                    <Tag className="hidden md:inline-flex">Next.js</Tag>
                    <Tag className="hidden md:inline-flex">Motion</Tag>
                  </div>
                </div>
                <span className="arrow bd flex size-10 shrink-0 items-center justify-center rounded-full bg-white md:hidden">
                  <ArrowRight size={16} stroke="#15151A" />
                </span>
              </div>
            </div>
            <div className="relative md:flex-[2_1_480px]">
              <ProjectShot project={feat} rich className="h-[200px] rounded-[16px] md:h-full md:min-h-[380px] md:rounded-[24px]" size="lg" />
              <span className="arrow bd absolute right-5 top-5 hidden size-16 items-center justify-center rounded-full bg-lime md:flex">
                <ArrowRight size={26} stroke="#15151A" />
              </span>
            </div>
          </TLink>
        </div>

        {/* 3-up */}
        <RevealGroup className="relative z-10 grid gap-[14px] md:grid-cols-2 md:gap-6 lg:grid-cols-3" stagger={0.1}>
          {rest.map((p, i) => (
            <RevealItem key={p.slug} preset="card" className={i === 2 ? "md:col-span-2 lg:col-span-1" : undefined}>
              <TLink
                href={`/work/${p.slug}`}
                data-cursor="View"
                className="card bd flex h-full flex-col gap-3 rounded-[24px] p-3 text-ink no-underline md:gap-[18px] md:rounded-[32px] md:p-5"
                style={{ background: p.bg }}
              >
                <ProjectShot project={p} size="lg" codeLine="whileHover={{ y: -8 }}" className="h-[200px] rounded-[16px] md:h-[260px] md:rounded-[20px]" />
                <div className="flex items-start justify-between gap-3 max-md:items-center">
                  <div>
                    <div className="mb-[6px] font-mono text-[10px] md:text-[12px]">
                      {String(i + 2).padStart(2, "0")} — {homeLabel[p.kind]}
                    </div>
                    <h3 className="m-0 text-[26px] font-extrabold tracking-[-0.03em] md:text-[32px]">{p.name}</h3>
                  </div>
                  <span className="arrow bd flex size-10 shrink-0 items-center justify-center rounded-full bg-white md:size-12">
                    <ArrowRight size={20} stroke="#15151A" />
                  </span>
                </div>
              </TLink>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <div className="mt-6 flex justify-center md:mt-12">
        <TLink
          href="/work"
          className="pill inline-flex items-center justify-center gap-3 rounded-full bg-ink px-[30px] py-[18px] text-[18px] font-bold text-white no-underline max-md:w-full"
        >
          All projects <span className="font-mono text-[13px] text-lime">({projects.length})</span>
        </TLink>
      </div>
    </section>
  );
}
