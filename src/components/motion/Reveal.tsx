"use client";

import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;
const spring = [0.34, 1.56, 0.64, 1] as const;

type Preset = "up" | "pop" | "left" | "card";

const presets: Record<Preset, Variants> = {
  // W03 · y 60 → 0, scale .96 → 1
  card: { hidden: { opacity: 0, y: 60, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease } } },
  up: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } },
  // M08 · scale 0.8 → 1 with ease.spring
  pop: { hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: spring } } },
  // L04 · x −40 → 0
  left: { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease } } },
};

const fade: Variants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } } };

/** Parent that staggers children marked with <RevealItem>. */
export function RevealGroup({
  children,
  stagger = 0.08,
  className,
  as = "div",
  ...rest
}: { children: ReactNode; stagger?: number; className?: string; as?: "div" | "ul" | "section" } & Omit<HTMLMotionProps<"div">, "children">) {
  const Comp = as === "ul" ? motion.ul : as === "section" ? motion.section : motion.div;
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      {...(rest as object)}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({ children, preset = "up", className, ...rest }: { children: ReactNode; preset?: Preset; className?: string } & Omit<HTMLMotionProps<"div">, "children">) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} variants={reduce ? fade : presets[preset]} {...rest}>
      {children}
    </motion.div>
  );
}
