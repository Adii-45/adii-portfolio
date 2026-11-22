import { WordFill } from "@/components/motion/WordFill";
import { ArrowRight } from "@/components/ui/icons";

/** (002) ABOUT — M04 word-by-word fill on scroll. */
export function Statement() {
  return (
    <section id="about" className="wrap relative flex flex-wrap gap-4 pb-14 pt-10 md:gap-12 md:pb-[120px] md:pt-20">
      <div className="label-mono basis-full text-[11px] md:basis-[200px] md:text-[13px]">(002) ABOUT</div>
      <WordFill className="m-0 flex-[1_1_600px] text-[clamp(30px,4.6vw,66px)] font-semibold leading-[1.08] tracking-[-0.03em]">
        I&apos;m a designer who codes. I sketch in Figma,
        <span
          className="wiggle bd inline-flex h-[0.9em] w-[1.6em] items-center justify-center rounded-full bg-tangerine align-middle"
          aria-hidden="true"
        >
          <ArrowRight size={28} stroke="#15151A" width={2.6} className="size-[0.5em]" />
        </span>
        ship in React, and obsess over the 300 milliseconds between a click and a smile. Good interfaces should feel
        <span className="font-hand text-[1.15em] font-bold">alive.</span>
      </WordFill>
    </section>
  );
}
