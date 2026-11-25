import type { CSSProperties, SVGProps } from "react";

export const SPARKLE_PATH = "M50 0 C55 35 65 45 100 50 C65 55 55 65 50 100 C45 65 35 55 0 50 C35 45 45 35 50 0Z";

export function Sparkle({ size = 26, fill = "#15151A", className, style }: { size?: number | string; fill?: string; className?: string; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className={className} style={style}>
      <path d={SPARKLE_PATH} fill={fill} />
    </svg>
  );
}

type IconProps = { size?: number; stroke?: string; width?: number } & Omit<SVGProps<SVGSVGElement>, "stroke" | "width">;

export function ArrowRight({ size = 20, stroke = "currentColor", width = 2.4, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" aria-hidden="true" {...rest}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight({ size = 20, stroke = "currentColor", width = 2.4, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" aria-hidden="true" {...rest}>
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function ArrowDown({ size = 20, stroke = "currentColor", width = 2.4, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" aria-hidden="true" {...rest}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

export function ChevronDown({ size = 16, stroke = "currentColor", width = 2.6, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function Plus({ size = 18, stroke = "currentColor", width = 2.6, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" aria-hidden="true" {...rest}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Close({ size = 20, stroke = "currentColor", width = 2.6, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" aria-hidden="true" {...rest}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function Check({ size = 22, stroke = "currentColor", width = 2.6, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function CopyIcon({ size = 18, ...rest }: { size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true" {...rest}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 012-2h10" />
    </svg>
  );
}

export function GridIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function ListIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

/** Circular text badge (hero "DESIGN ✦ CODE ✦ MOTION", contact "LET'S TALK"). */
export function CircleText({ id, text, fontSize = 15, className, style }: { id: string; text: string; fontSize?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className} style={style}>
      <defs>
        <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text style={{ fontFamily: "var(--font-mono)", fontSize, letterSpacing: 3, fill: "#15151A" }}>
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
    </svg>
  );
}
