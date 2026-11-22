"use client";

import { useRef, type ReactNode } from "react";
import { TLink } from "@/components/motion/PageTransition";
import { Magnetic } from "@/components/motion/Magnetic";
import { ArrowUpRight } from "@/components/ui/icons";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { site } from "@/content/site";

/** Dark strip at the very bottom of every page. */
export function BottomBar({ middle, extra }: { middle?: ReactNode; extra?: ReactNode }) {
  return (
    <div className="relative bg-ink font-mono text-[10px] text-paper md:text-[12px]">
      <div className="wrap flex flex-wrap justify-between gap-4 py-[14px] md:py-[18px]">
        <span>© 2026 {site.name}</span>
        {middle !== undefined ? <span className="hidden md:inline">{middle}</span> : null}
        {extra}
        <a href="#top" className="text-lime">
          Back to top ↑
        </a>
      </div>
    </div>
  );
}

const socialsLine = site.socials.map((s) => s.short).join(" · ");

/**
 * Home footer — M10: curtain reveal (content rises out from under the page),
 * magnetic "Say hi" button, giant "nayak©" wordmark slides y 40% → 8%.
 */
export function HomeFooter() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-curtain]",
        { yPercent: -18 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 30%", scrub: true } },
      );
      gsap.fromTo(
        "[data-wordmark]",
        { yPercent: 40 },
        { yPercent: 8, ease: "none", scrollTrigger: { trigger: "[data-wordmark]", start: "top bottom", end: "bottom bottom", scrub: true } },
      );
    },
    { scope: root },
  );

  return (
    <footer id="contact" ref={root} className="relative overflow-hidden rounded-t-[32px] border-t-[1.5px] border-ink bg-blue text-white md:rounded-t-[40px] lg:rounded-t-[48px]">
      <div data-curtain className="wrap pb-10 pt-[52px] md:pt-[80px] lg:pt-[120px]">
        <div className="mb-6 font-mono text-[11px] md:text-[13px]">(005) CONTACT</div>
        <div className="flex flex-wrap items-center justify-between gap-10">
          <h2 className="m-0 text-[clamp(50px,10vw,170px)] font-extrabold leading-[0.86] tracking-[-0.055em]">
            Let&apos;s make
            <br className="hidden md:block" /> something <span className="font-hand font-bold tracking-[-0.01em] text-lime">loud.</span>
          </h2>
          <Magnetic className="max-md:w-full">
            <a
              href={site.emailHref}
              data-cursor="Say hi"
              className="bd flex items-center justify-center gap-2 rounded-full bg-lime text-[20px] font-extrabold tracking-[-0.02em] text-ink no-underline max-md:w-full max-md:p-[18px] md:size-[200px] md:flex-col md:text-[28px] lg:size-[220px]"
            >
              Say hi
              <ArrowUpRight size={30} stroke="#15151A" className="max-md:size-5" />
            </a>
          </Magnetic>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-8 border-t-[1.5px] border-white/45 pt-7 md:mt-20">
          <div>
            <div className="mb-[10px] font-mono text-[12px] text-periwinkle">EMAIL</div>
            <a href={site.emailHref} className="text-[clamp(22px,2.6vw,36px)] font-bold tracking-[-0.02em] text-white">
              {site.email}
            </a>
          </div>
          <nav aria-label="Social" className="flex flex-wrap items-end gap-[10px]">
            {site.socials.map((s) => (
              <a key={s.name} className="pill rounded-full border-[1.5px] border-white px-5 py-3 font-semibold text-white no-underline" href={s.href}>
                {s.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div aria-hidden="true" className="mt-5 overflow-hidden">
        <div data-wordmark className="whitespace-nowrap text-center text-[25vw] font-extrabold leading-[0.78] tracking-[-0.06em] text-bubblegum" style={{ transform: "translateY(8%)" }}>
          {site.last.toLowerCase()}©
        </div>
      </div>
      <BottomBar middle="Designed in Figma · Built with Next.js + GSAP" />
    </footer>
  );
}

/** Inner-page footer: big line + round lime "Say hi ↗". */
export function PageFooter({ title }: { title: ReactNode }) {
  return (
    <footer className="relative overflow-hidden rounded-t-[32px] border-t-[1.5px] border-ink bg-blue text-white md:rounded-t-[40px] lg:rounded-t-[48px]">
      <div className="wrap flex flex-wrap items-center justify-between gap-6 pb-9 pt-[52px] md:gap-10 md:pb-14 md:pt-20 lg:pb-[60px] lg:pt-[100px]">
        <h2 className="m-0 text-[clamp(48px,8vw,128px)] font-extrabold leading-[0.88] tracking-[-0.055em]">{title}</h2>
        <Magnetic className="max-md:w-full">
          <TLink
            href="/contact"
            className="pill bd flex items-center justify-center rounded-full bg-lime text-[20px] font-extrabold text-ink no-underline max-md:w-full max-md:p-[18px] md:size-[160px] md:text-[22px] lg:size-[200px] lg:text-[26px]"
          >
            Say hi ↗
          </TLink>
        </Magnetic>
      </div>
      <BottomBar middle={socialsLine} />
    </footer>
  );
}
