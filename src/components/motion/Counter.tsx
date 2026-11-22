"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * M08 / C05 · Counter — 0 → value over 1.4s (ease.out) when it enters view.
 * If the value isn't a number yet (e.g. the "[N]" placeholder) it renders as-is.
 */
export function Counter({ value, duration = 1.4, className }: { value: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const target = Number(value.replace(/,/g, ""));
  const numeric = value.trim() !== "" && Number.isFinite(target);
  const decimals = numeric && value.includes(".") ? value.split(".")[1].length : 0;
  const [display, setDisplay] = useState(numeric ? (0).toFixed(decimals) : value);

  useEffect(() => {
    if (!numeric || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDisplay(target.toFixed(decimals));
      return;
    }
    const c = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => c.stop();
  }, [inView, numeric, target, decimals, duration]);

  return (
    <span ref={ref} className={className}>
      {numeric ? display : value}
    </span>
  );
}
