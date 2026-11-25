import type { Metadata } from "next";
import { TrackIndex } from "@/components/work/WorkIndex";
import { Band } from "@/components/layout/PlaygroundBand";
import { PageFooter } from "@/components/layout/Footers";

export const metadata: Metadata = {
  title: "Dev work",
  description: "Front-end builds, marketing sites, motion and component libraries.",
};

export default function DevWorkPage() {
  return (
    <>
      <TrackIndex track="dev" />
      <Band words={["Designed it first", "See the design work →"]} href="/work/design" bg="#FF9ED8" label="Design work" />
      <PageFooter
        title={
          <>
            Need it built?
            <br className="hidden md:block" /> Let&apos;s ship it <span className="font-hand font-bold tracking-[-0.01em] text-lime">fast.</span>
          </>
        }
      />
    </>
  );
}
