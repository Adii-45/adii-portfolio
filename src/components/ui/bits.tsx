import type { CSSProperties, ReactNode } from "react";
import { site } from "@/content/site";

/** Blue pulsing "available" dot. */
export function Dot({ size = 10 }: { size?: number }) {
  return <span className="dot-pulse inline-block shrink-0 rounded-full bg-blue" style={{ width: size, height: size }} />;
}

export function Availability({ className = "" }: { className?: string }) {
  if (!site.availability.open) return null;
  return (
    <div className={`flex items-center gap-[10px] font-mono text-[13px] ${className}`}>
      <Dot />
      {site.availability.label}
    </div>
  );
}

/** Morphing blob mark used in the logo. */
export function BlobMark({ size = 36, color = "#3050FF", className = "" }: { size?: number; color?: string; className?: string }) {
  return <span className={`blob inline-block shrink-0 ${className}`} style={{ width: size, height: size, background: color }} />;
}

/** Mono meta row with the top rule ("(001) PORTFOLIO '26 · …"). */
export function MetaRow({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  return (
    <div className={`flex flex-wrap justify-between gap-4 border-t-[1.5px] border-ink pt-[14px] font-mono text-[11px] text-muted md:text-[13px] ${className}`}>
      {items.map((it, i) => (
        <span key={i} className={i > 1 ? "hidden md:inline" : undefined}>
          {it}
        </span>
      ))}
    </div>
  );
}

export function Tag({ children, bg = "#FFFFFF", className = "", style }: { children: ReactNode; bg?: string; className?: string; style?: CSSProperties }) {
  return (
    <span className={`bd inline-flex rounded-full px-[14px] py-2 text-[14px] font-semibold ${className}`} style={{ background: bg, ...style }}>
      {children}
    </span>
  );
}

/** Hidden-overflow wrapper for the rising letters. */
export function RiseLine({ children, className = "", block = true }: { children: ReactNode; className?: string; block?: boolean }) {
  return <span className={`${block ? "block" : "inline-block"} overflow-hidden pb-[0.04em] ${className}`}>{children}</span>;
}
