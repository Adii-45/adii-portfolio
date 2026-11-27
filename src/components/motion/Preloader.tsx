"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/**
 * M12 · Preloader — first visit per session only. Counter 000 → 100 while the
 * blob morphs, then the panel lifts. ≤ 1.6s total; never holds content hostage.
 * An inline script in <head> adds html.is-loading before paint so hero letters
 * (M01) wait for us; we remove it on exit.
 * The panel is server-rendered and shown by CSS (html.is-loading .preloader)
 * so it paints on the very first frame, before any JS has loaded.
 */
export const PRELOAD_KEY = "adi-preloaded";

export function Preloader() {
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!html.classList.contains("is-loading")) setDone(true);
    else setShow(true);
  }, []);

  useEffect(() => {
    if (!show || !root.current) return;
    const html = document.documentElement;
    // Pin it visible so removing is-loading doesn't hide it mid-lift.
    root.current.style.display = "flex";
    const obj = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem(PRELOAD_KEY, "1");
        } catch {}
        setShow(false);
        setDone(true);
      },
    });
    tl.to(obj, { v: 100, duration: 1.0, ease: "power2.inOut", onUpdate: () => setCount(Math.round(obj.v)) })
      .add(() => html.classList.remove("is-loading"), "+=0.05")
      .to(root.current, { yPercent: -100, duration: 0.5, ease: "power4.inOut" }, "<");
    return () => {
      tl.kill();
      html.classList.remove("is-loading");
    };
  }, [show]);

  if (done) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="preloader fixed inset-0 z-[95] flex items-end justify-between bg-lime px-[clamp(16px,4vw,48px)] pb-[clamp(24px,5vw,56px)]"
    >
      <span className="blob bd inline-block size-[clamp(70px,10vw,140px)] bg-blue" style={{ animationDuration: "2.4s" }} />
      <span className="text-[clamp(96px,18vw,260px)] font-extrabold leading-[0.8] tracking-[-0.05em] tabular-nums">
        {String(count).padStart(3, "0")}
      </span>
    </div>
  );
}

/** Runs before paint: decide whether the preloader will show. */
export const preloadScript = `(function(){try{var d=document.documentElement;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(!sessionStorage.getItem('${PRELOAD_KEY}'))d.classList.add('is-loading');setTimeout(function(){d.classList.remove('is-loading')},4000);}catch(e){}})();`;
