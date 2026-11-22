"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { ExpKind } from "@/content/playground";
import { Sparkle } from "@/components/ui/icons";

/** Live CSS experiments from the design. Wrapped in `.play` so the tile controls play state. */
export function ExperimentArt({ kind, big }: { kind: ExpKind; big?: boolean }) {
  switch (kind) {
    case "blob":
      return <div className="blob size-[110px] bg-blue md:size-[150px]" />;
    case "marquee":
      return (
        <div className="flex w-max gap-8 whitespace-nowrap text-[40px] font-extrabold tracking-[-0.04em] text-lime md:text-[72px]" style={{ animation: "marqueeL 8s linear infinite" }}>
          <span>kinetic type ✦</span>
          <span>kinetic type ✦</span>
          <span>kinetic type ✦</span>
          <span>kinetic type ✦</span>
        </div>
      );
    case "springs":
      return (
        <div className="flex gap-3">
          {["#FFFFFF", "#FFDB57", "#FF9ED8"].map((c, i) => (
            <span
              key={c}
              className="bd rounded-full"
              style={{ width: big ? 30 : 24, height: big ? 30 : 24, background: c, animation: "bounce 1s ease-in-out infinite", animationDelay: `${i * 0.15}s`, "--bounce": "-26px" } as CSSProperties}
            />
          ))}
        </div>
      );
    case "eq":
      return (
        <div className="flex items-center gap-[6px] md:gap-[10px]">
          {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1].map((d, i) => (
            <span key={i} className="h-[120px] w-[14px] rounded-full bg-ink md:h-[180px] md:w-[22px]" style={{ animation: "eq 1.2s ease-in-out infinite", animationDelay: `-${d}s` }} />
          ))}
        </div>
      );
    case "orbit":
      return (
        <>
          <span className="absolute size-[140px] rounded-full border-[1.5px] border-dashed border-ink" />
          <span className="bd size-10 rounded-full bg-tangerine" />
          <span className="absolute size-[22px] rounded-full bg-ink" style={{ animation: "orbit 3s linear infinite" }} />
          <span className="bd absolute size-4 rounded-full bg-bubblegum" style={{ animation: "orbit 5s linear infinite reverse" }} />
        </>
      );
    case "squish":
      return <span className="bd size-[70px] bg-butter" style={{ animation: "squish 2.4s cubic-bezier(.68,-0.6,.32,1.6) infinite" }} />;
    case "flip":
      return (
        <span className="block" style={{ perspective: 600 }}>
          <span className="bd block h-[100px] w-20 rounded-[14px] bg-blue" style={{ animation: "flipY 3s cubic-bezier(.76,0,.24,1) infinite" }} />
        </span>
      );
    case "sparkle":
      return (
        <div className="flex items-center gap-6">
          <Sparkle size={80} className="spin-fast" />
          <Sparkle size={56} fill="#3050FF" style={{ animation: "spinR 6s linear infinite" }} />
          <Sparkle size={36} fill="#FF6A2B" className="spin-fast" />
        </div>
      );
    case "ripple":
      return (
        <>
          {[0, -0.8, -1.6].map((d) => (
            <span key={d} className="absolute size-[120px] rounded-full border-[3px] border-ink" style={{ animation: "ring 2.4s ease-out infinite", animationDelay: `${d}s` }} />
          ))}
        </>
      );
    case "spinner":
      return <Sparkle size={150} className="spin" />;
  }
}

/**
 * M09 / L03 · plays on hover (fine pointer) or while in view (touch);
 * always paused when off-screen to save CPU.
 */
export function ExperimentTile({
  kind,
  bg,
  file,
  tag,
  dark,
  className = "",
  style,
  children,
}: {
  kind: ExpKind;
  bg: string;
  file: string;
  tag?: string;
  dark?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(false);
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTouch(!window.matchMedia("(hover: hover)").matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = inView && (touch || hover);

  return (
    <div
      ref={ref}
      data-playing={playing}
      data-cursor="Play"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`tile bd relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: bg, ...style }}
    >
      <div className={`play flex size-full items-center justify-center ${kind === "marquee" ? "!justify-start" : ""}`}>
        <ExperimentArt kind={kind} />
      </div>
      {children}
      <div className={`lbl absolute inset-x-4 bottom-[14px] flex justify-between font-mono text-[12px] ${dark ? "text-paper" : "text-ink"}`}>
        <span>{file}</span>
        {tag && <span>{tag.toUpperCase()}</span>}
      </div>
    </div>
  );
}
