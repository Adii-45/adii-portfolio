"use client";

import { Children, Fragment, isValidElement, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * M04 · Word-by-word fill — scrubbed (start "top 80%", end "bottom 40%").
 * Every plain-text word goes ghost → ink; inline elements (pills, the
 * handwritten "alive.") pop in with ease.spring as the fill reaches them.
 */
export function WordFill({ children, className = "", as: Tag = "p" }: { children: ReactNode; className?: string; as?: "p" | "h2" }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      const items = ref.current.querySelectorAll<HTMLElement>("[data-wf]");
      gsap.set(items, { color: "#C3C2BC" });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 40%", scrub: true },
      });
      items.forEach((el, i) => {
        if (el.dataset.wf === "pop") {
          tl.fromTo(el, { scale: 0.4, opacity: 0.3 }, { scale: 1, opacity: 1, color: "#15151A", ease: "back.out(2)", duration: 1 }, i * 0.5);
        } else {
          tl.to(el, { color: "#15151A", duration: 0.6, ease: "none" }, i * 0.5);
        }
      });
      return () => ScrollTrigger.getAll().forEach((t) => t.trigger === ref.current && t.kill());
    },
    { scope: ref },
  );

  const out: ReactNode[] = [];
  Children.forEach(children, (child, ci) => {
    if (typeof child === "string") {
      child.split(/(\s+)/).forEach((w, wi) => {
        if (!w) return;
        if (/^\s+$/.test(w)) out.push(" ");
        else
          out.push(
            <span key={`${ci}-${wi}`} data-wf="word">
              {w}
            </span>,
          );
      });
    } else if (isValidElement(child)) {
      out.push(
        <span key={`el-${ci}`} data-wf="pop" className="inline-block align-middle">
          {child}
        </span>,
      );
    } else out.push(<Fragment key={`f-${ci}`}>{child}</Fragment>);
  });

  return (
    <Tag ref={ref} className={className}>
      {out}
    </Tag>
  );
}
