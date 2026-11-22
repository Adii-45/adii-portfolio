import { Marquee } from "@/components/motion/Marquee";
import { Sparkle } from "@/components/ui/icons";
import { marqueeSkills, marqueeStack } from "@/content/home";

function Items({ words, star }: { words: string[]; star: string }) {
  const list = [...words, ...words];
  return (
    <>
      {list.map((w, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-5 whitespace-nowrap pr-5 text-[24px] font-bold tracking-[-0.02em] md:gap-7 md:pr-7 md:text-[40px]"
        >
          {w}
          <Sparkle fill={star} className="size-4 md:size-[26px]" />
        </span>
      ))}
    </>
  );
}

/** M03 · crossed dual marquee (lime ↔ blue), opposite directions, speeds up with scroll. */
export function MarqueeBand() {
  return (
    <section aria-label="Skills" className="relative mb-6 h-[170px] md:mb-10 md:h-[240px]">
      <div className="absolute left-[-5%] top-[40px] w-[110%] rotate-[2.5deg] border-y-[1.5px] border-ink bg-lime py-3 md:top-[60px] md:py-[18px]">
        <Marquee duration={30} direction={-1}>
          <Items words={marqueeStack} star="#15151A" />
        </Marquee>
      </div>
      <div className="absolute left-[-5%] top-[60px] w-[110%] rotate-[-2.5deg] border-y-[1.5px] border-ink bg-blue py-3 text-white md:top-[80px] md:py-[18px]">
        <Marquee duration={26} direction={1}>
          <Items words={marqueeSkills} star="#CBF542" />
        </Marquee>
      </div>
    </section>
  );
}
