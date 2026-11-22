import { TLink } from "@/components/motion/PageTransition";
import { ExperimentTile } from "@/components/playground/ExperimentTile";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

const tiles = [
  { kind: "blob", bg: "#D9CCFF", file: "blob.css" },
  { kind: "ripple", bg: "#CBF542", file: "ripple.tsx" },
  { kind: "springs", bg: "#FF6A2B", file: "spring-dots.js" },
  { kind: "spinner", bg: "#BDF2DA", file: "sparkle.glsl" },
] as const;

/** Playground* — M09: live code tiles, play on hover. */
export function PlaygroundTeaser() {
  return (
    <section id="lab" className="wrap relative pb-16 md:pb-[140px]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-6 md:mb-8">
        <h2 className="m-0 text-[clamp(44px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
          Playground<span className="text-tangerine">*</span>
        </h2>
        <p className="m-0 hidden max-w-[340px] text-[17px] leading-[1.4] text-muted md:block">
          *Small experiments in CSS, canvas and WebGL. Every tile is live code.
        </p>
        <TLink href="/playground" className="font-mono text-[13px] font-normal md:hidden">
          Open →
        </TLink>
      </div>
      <RevealGroup className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
        {tiles.map((t, i) => (
          <RevealItem key={t.file} preset="pop" className={i > 1 ? "hidden md:block" : undefined}>
            <TLink href="/playground" aria-label={`Open playground — ${t.file}`} className="block">
              <ExperimentTile kind={t.kind} bg={t.bg} file={t.file} className="h-[180px] rounded-[20px] md:h-[280px] md:rounded-[28px]" />
            </TLink>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
