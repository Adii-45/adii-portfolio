"use client";

import { useRef, useState, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { services } from "@/content/home";

/**
 * (003) WHAT I DO — M06: fill sweeps in from the edge the cursor entered,
 * text indents; a preview card follows the cursor (spring ≈ lerp 0.12) and
 * tilts with x-velocity. Touch: tap to open a row.
 */
export function Services() {
  const [active, setActive] = useState<number | null>(null);
  const [origin, setOrigin] = useState<"top" | "bottom">("top");
  const list = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 22 });
  const y = useSpring(my, { stiffness: 180, damping: 22 });
  const vx = useVelocity(x);
  const rotate = useTransform(vx, [-1500, 0, 1500], [-14, -6, 2], { clamp: true });

  const onMove = (e: MouseEvent) => {
    const r = list.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left - 110);
    my.set(e.clientY - r.top - 170);
  };

  const enter = (i: number, e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(e.clientY - r.top < r.height / 2 ? "top" : "bottom");
    setActive(i);
  };

  return (
    <section className="wrap relative pb-14 pt-6 md:pb-[120px] md:pt-10">
      <div className="mb-6 flex flex-wrap gap-4 md:mb-12 md:gap-12">
        <div className="label-mono basis-full text-[11px] md:basis-[200px] md:text-[13px]">(003) WHAT I DO</div>
        <h2 className="m-0 hidden flex-[1_1_600px] text-[clamp(30px,3.4vw,48px)] font-semibold leading-[1.1] tracking-[-0.03em] md:block">
          From the first sketch to the deployed build — one person, no lost-in-handoff moments.
        </h2>
      </div>

      <div ref={list} className="relative border-t-[1.5px] border-ink" onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
        {services.map((s, i) => {
          const on = active === i;
          return (
            <div
              key={s.n}
              role="button"
              tabIndex={0}
              aria-expanded={on}
              onMouseEnter={(e) => enter(i, e)}
              onClick={() => setActive(on ? null : i)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(on ? null : i))}
              onFocus={() => setActive(i)}
              className="relative flex flex-wrap items-center justify-between gap-x-6 gap-y-2 overflow-hidden border-b-[1.5px] border-ink px-3 py-[18px] transition-[padding] duration-[450ms] ease-out md:px-4 md:py-7"
              style={{ paddingLeft: on ? 40 : undefined, color: on ? "#FFFFFF" : undefined }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-blue transition-transform duration-[450ms] ease-out"
                style={{ transform: on ? "scaleY(1)" : "scaleY(0)", transformOrigin: origin }}
              />
              <div className="relative flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
                <span className="font-mono text-[11px] md:text-[14px]">({s.n})</span>
                <span className="text-[34px] font-extrabold leading-none tracking-[-0.045em] md:text-[clamp(36px,5.4vw,80px)]">{s.title}</span>
              </div>
              <span className={`relative max-w-[340px] text-[16px] transition-colors md:block ${on ? "block text-white" : "hidden text-muted"}`}>
                <span className="md:hidden">{s.short}</span>
                <span className="hidden md:inline">{s.body}</span>
              </span>
            </div>
          );
        })}

        {/* preview card follows cursor (desktop only) */}
        <motion.div
          aria-hidden="true"
          className="bd pointer-events-none absolute left-0 top-0 z-10 hidden h-[150px] w-[220px] items-center justify-center rounded-[18px] font-mono text-[13px] text-ink lg:flex"
          style={{
            x,
            y,
            rotate,
            background: active !== null ? services[active].tint : "#CBF542",
            opacity: active !== null ? 1 : 0,
            scale: active !== null ? 1 : 0.6,
            transition: "opacity .3s, scale .4s cubic-bezier(.34,1.56,.64,1), background-color .3s",
          }}
        >
          {active !== null ? services[active].preview : ""}
        </motion.div>
      </div>
    </section>
  );
}
