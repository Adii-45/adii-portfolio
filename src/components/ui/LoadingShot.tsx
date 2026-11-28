"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import "./LoadingShot.css";

export type ShotTone = "light" | "dark";

/**
 * A screenshot with a designed loading state.
 * - Loading: a skeleton of a web page (nav, headline, buttons, side card) with a
 *   shimmer sweep and a blinking "loading" chip, tinted to the shot's tone.
 * - Loaded + on screen: the image wipes in top → bottom behind a lime scanline,
 *   settling from slightly zoomed + blurred to sharp while the skeleton fades.
 * Styles live in ./LoadingShot.css (`.lshot*`). Reduced motion: a plain fade.
 */
export function LoadingShot({
  src,
  alt,
  sizes,
  priority,
  tone = "light",
  detail = "full",
  delay = 0,
  imgClassName = "object-cover object-[50%_0%]",
  objectPosition,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  tone?: ShotTone;
  /** "lite" drops the smaller skeleton pieces + chip for tiny previews */
  detail?: "full" | "lite";
  /** ms — lets a grid stagger its reveals */
  delay?: number;
  imgClassName?: string;
  /** overrides the default top-centre crop */
  objectPosition?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const inView = useInView(box, { once: true, margin: "0px 0px -8% 0px" });

  // An image served from cache can finish before hydration, so onLoad never fires.
  useEffect(() => {
    const el = img.current;
    if (el?.complete && el.naturalWidth > 0) setLoaded(true);
  }, []);

  const shown = loaded && inView;

  return (
    <div
      ref={box}
      className="lshot absolute inset-0 overflow-hidden"
      data-tone={tone}
      data-shown={shown ? "" : undefined}
      aria-busy={!loaded}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      <div className="lshot-sk" aria-hidden="true">
        {/* nav */}
        <span className="lshot-b" style={{ left: "5%", top: "6%", width: "11%", height: "4.5%" }} />
        <span className="lshot-b" style={{ left: "38%", top: "7.2%", width: "7%", height: "2.2%" }} />
        <span className="lshot-b" style={{ left: "47%", top: "7.2%", width: "7%", height: "2.2%" }} />
        <span className="lshot-b" style={{ left: "56%", top: "7.2%", width: "7%", height: "2.2%" }} />
        <span className="lshot-b lshot-pill" style={{ right: "5%", top: "5.5%", width: "10%", height: "5.5%" }} />
        {/* hero copy */}
        <span className="lshot-b" style={{ left: "8%", top: "26%", width: "44%", height: "8%" }} />
        <span className="lshot-b" style={{ left: "8%", top: "37%", width: "34%", height: "8%" }} />
        {detail === "full" && (
          <>
            <span className="lshot-b" style={{ left: "8%", top: "51%", width: "38%", height: "2.4%" }} />
            <span className="lshot-b" style={{ left: "8%", top: "56%", width: "30%", height: "2.4%" }} />
          </>
        )}
        <span className="lshot-b lshot-pill lshot-accent" style={{ left: "8%", top: "65%", width: "13%", height: "7%" }} />
        <span className="lshot-b lshot-pill" style={{ left: "23%", top: "65%", width: "11%", height: "7%" }} />
        {/* side card */}
        <span className="lshot-b lshot-card" style={{ right: "7%", top: "24%", width: "32%", height: "50%" }} />
        {detail === "full" && (
          <span className="lshot-chip">
            loading<span className="lshot-caret" />
          </span>
        )}
      </div>
      <Image ref={img} src={src} alt={alt} fill sizes={sizes} priority={priority} draggable={false} onLoad={() => setLoaded(true)} className={`lshot-img select-none ${imgClassName}`} style={objectPosition ? { objectPosition } : undefined} />
      <span className="lshot-scan" aria-hidden="true" />
    </div>
  );
}
