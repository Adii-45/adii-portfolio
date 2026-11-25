"use client";

import { motion, useReducedMotion } from "motion/react";
import { prs } from "@/content/opensource";

const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

/** Running total of merged org PRs per month (from the PR list), oldest → newest. */
function runningTotals() {
  const byMonth = new Map<string, number>();
  for (const p of prs) {
    if (p.status !== "merged") continue;
    const m = p.date.slice(0, 7);
    byMonth.set(m, (byMonth.get(m) ?? 0) + 1);
  }
  let total = 0;
  return [...byMonth.keys()].sort().map((m) => {
    total += byMonth.get(m)!;
    return { m, label: monthFmt.format(new Date(`${m}-01T00:00:00Z`)), total };
  });
}

const data = runningTotals();
const max = Math.max(...data.map((d) => d.total));

/** M15 · bars grow in on scroll (stagger), hover shows the count. */
export function MergeBars({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between font-mono text-[11px] text-muted md:text-[12px]">
        <span>MERGED, RUNNING TOTAL</span>
        <span className="text-ink">{max} in org repos</span>
      </div>
      <div className="flex h-[96px] items-end gap-2 md:gap-3" role="img" aria-label={`Merged pull requests, running total: ${data.map((d) => `${d.label} ${d.total}`).join(", ")}`}>
        {data.map((d, i) => {
          const last = i === data.length - 1;
          return (
            <div key={d.m} className="group flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className={`font-mono text-[11px] transition-opacity duration-200 ${last ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>{d.total}</span>
              <motion.span
                className={`bd block w-full origin-bottom rounded-t-[10px] rounded-b-[4px] transition-colors duration-200 ${last ? "bg-lime" : "bg-stone group-hover:bg-sky"}`}
                style={{ height: `${Math.max(10, (d.total / max) * 82)}%` }}
                initial={reduce ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1], delay: 0.1 + i * 0.07 }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex gap-2 md:gap-3">
        {data.map((d) => (
          <span key={d.m} className="flex-1 text-center font-mono text-[10px] text-muted md:text-[11px]">
            {d.label}
          </span>
        ))}
      </div>
    </div>
  );
}
