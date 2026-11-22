"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

/**
 * M03 · Marquee — linear loop; scroll velocity boosts speed (× up to ~4) and
 * scrolling up flips direction. Mobile runs 30% slower. Reduced motion: static.
 */
type Props = {
  children: ReactNode;
  /** seconds per loop at rest */
  duration?: number;
  /** 1 = moves left, -1 = moves right */
  direction?: 1 | -1;
  /** react to scroll velocity */
  reactive?: boolean;
  className?: string;
  trackClassName?: string;
};

export function Marquee({ children, duration = 26, direction = 1, reactive = true, className = "", trackClassName = "" }: Props) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let half = el.scrollWidth / 2;
    const ro = new ResizeObserver(() => (half = el.scrollWidth / 2));
    ro.observe(el);

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    let x = direction === 1 ? 0 : -half;
    let lastY = window.scrollY;
    let boost = 0;
    let flip = 1;
    let visible = true;

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const tick = (_t: number, dt: number) => {
      if (!visible || !half) return;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (reactive) {
        const v = Math.min(Math.abs(dy) / Math.max(dt, 1), 3);
        boost += (v - boost) * 0.1;
        if (dy < -1) flip = -1;
        else if (dy > 1) flip = 1;
      }
      const speed = (half / duration) * (mobile ? 0.7 : 1) * (1 + boost * 1.5);
      x -= direction * flip * speed * (dt / 1000);
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0)`;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      io.disconnect();
    };
  }, [direction, duration, reactive]);

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={track} className={`marquee-track flex w-max will-change-transform ${trackClassName}`}>
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
