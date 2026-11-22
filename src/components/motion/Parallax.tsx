"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { useEffect, type CSSProperties, type ReactNode } from "react";

/**
 * M02 · Mouse parallax — wraps a floating sticker; offsets by depth × cursor
 * distance from viewport centre, smoothed with a spring (≈ lerp 0.08).
 * Depth is halved on mobile (no pointer movement there anyway).
 */
export function MouseParallax({ depth = 0.04, children, className, style }: { depth?: number; children: ReactNode; className?: string; style?: CSSProperties }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 60, damping: 18, mass: 0.6 });
  const y = useSpring(my, { stiffness: 60, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX - window.innerWidth / 2) * depth);
      my.set((e.clientY - window.innerHeight / 2) * depth);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [depth, mx, my, reduce]);

  return (
    <motion.div aria-hidden="true" className={className} style={{ ...style, x, y }}>
      {children}
    </motion.div>
  );
}
