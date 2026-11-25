import { TLink } from "@/components/motion/PageTransition";
import { Marquee } from "@/components/motion/Marquee";
import { Sparkle } from "@/components/ui/icons";

/** Tilted marquee band that links somewhere (playground, the other work track…). */
export function Band({ words, href, bg = "#FF6A2B", label }: { words: string[]; href: string; bg?: string; label?: string }) {
  const list = [...words, ...words];
  return (
    <TLink
      href={href}
      label={label}
      className="relative mx-[-6%] mb-[72px] block w-[112%] rotate-[-3deg] border-y-[1.5px] border-ink py-4 text-ink no-underline md:mx-[-3%] md:mb-[110px] md:w-[106%] md:rotate-[-2deg] md:py-[22px] lg:mx-[-2%] lg:mb-[140px] lg:w-[104%] lg:rotate-[-1.5deg] lg:py-[30px]"
      style={{ background: bg }}
    >
      <Marquee duration={22}>
        {list.map((b, i) => (
          <span key={i} className="inline-flex items-center gap-5 whitespace-nowrap pr-5 text-[32px] font-extrabold tracking-[-0.04em] md:gap-[22px] md:pr-[22px] md:text-[48px] lg:gap-7 lg:pr-7 lg:text-[64px]">
            {b}
            <Sparkle className="size-6 md:size-[30px] lg:size-10" />
          </span>
        ))}
      </Marquee>
    </TLink>
  );
}

/** Tangerine "Want weirder stuff? Visit the Playground →" band. */
export function PlaygroundBand() {
  return <Band words={["Want weirder stuff?", "Visit the Playground →"]} href="/playground" />;
}
