import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { site } from "@/content/site";
import { SPARKLE_PATH } from "@/components/ui/icons";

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

/**
 * Logo mark: the morphing blob carrying a lowercase "a" monogram, with a
 * lime sparkle sticker on its shoulder (the sparkle is the site's motif).
 * Sized in em: set the size with `size` or a text-[..] class.
 */
export function LogoMark({
  size = 36,
  bg = "#3050FF",
  ink = "#FFFFFF",
  spark = "#CBF542",
  className = "",
}: {
  size?: number;
  bg?: string;
  ink?: string;
  spark?: string;
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={`relative inline-flex size-[1em] shrink-0 ${className}`} style={{ fontSize: size }}>
      <span className="blob flex size-full items-center justify-center" style={{ background: bg }}>
        <span
          className="-mt-[0.1em] text-[0.66em] font-extrabold leading-none tracking-[-0.04em]"
          style={{ color: ink, fontVariationSettings: "'opsz' 96" }}
        >
          a
        </span>
      </span>
      <svg
        viewBox="-8 -8 116 116"
        className="absolute -right-[0.16em] -top-[0.14em] size-[0.46em] transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:rotate-90 group-hover:scale-125"
      >
        <path d={SPARKLE_PATH} fill={spark} stroke="#15151A" strokeWidth="9" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Portrait cropped into the morphing blob (photo lives in /public). */
export function Portrait({ className = "", sizes = "320px", priority = false }: { className?: string; sizes?: string; priority?: boolean }) {
  return (
    <span className={`blob bd relative block aspect-square shrink-0 overflow-hidden bg-tangerine ${className}`}>
      <Image src={site.photo} alt={`Portrait of ${site.name}`} fill sizes={sizes} priority={priority} className="object-cover object-[50%_18%]" />
    </span>
  );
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
