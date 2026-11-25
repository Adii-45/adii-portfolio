"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export type PitChip = { label: string; bg: string; rot: number };

/**
 * M08 chip pit — chips drop in with a springy bounce once in view, then can be
 * dragged/thrown around inside the box (they stay within its bounds).
 * Used by the toolbox (home bento) and the open-source program cards.
 */
export function ChipPit({
  chips,
  className = "",
  chipClassName = "",
  cursorLabel = "Drag",
}: {
  chips: readonly PitChip[];
  className?: string;
  chipClassName?: string;
  cursorLabel?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();

  return (
    <div ref={box} className={`flex flex-wrap content-end items-end gap-2 ${className}`}>
      {chips.map((c, i) => (
        <motion.span
          key={c.label}
          drag
          dragConstraints={box}
          dragElastic={0.2}
          whileDrag={{ scale: 1.1, rotate: 0, zIndex: 5, boxShadow: "4px 6px 0 #15151A" }}
          initial={reduce ? false : { y: -260, rotate: 0, opacity: 0 }}
          animate={inView ? { y: 0, rotate: c.rot, opacity: 1 } : undefined}
          transition={{ type: "spring", stiffness: 260, damping: 14, delay: reduce ? 0 : 0.1 + i * 0.07 }}
          data-cursor={cursorLabel}
          className={`chip bd cursor-grab touch-none select-none rounded-full font-bold active:cursor-grabbing ${chipClassName}`}
          style={{ background: c.bg }}
        >
          {c.label}
        </motion.span>
      ))}
    </div>
  );
}
