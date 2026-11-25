import type { Metadata } from "next";
import { TrackIndex } from "@/components/work/WorkIndex";
import { Band } from "@/components/layout/PlaygroundBand";
import { PageFooter } from "@/components/layout/Footers";

export const metadata: Metadata = {
  title: "Design work",
  description: "Product design, brand identity, mobile apps and design systems.",
};

export default function DesignWorkPage() {
  return (
    <>
      <TrackIndex track="design" />
      <Band words={["Also writes the code", "See the dev work →"]} href="/work/dev" bg="#CBF542" label="Dev work" />
      <PageFooter
        title={
          <>
            Need it designed?
            <br className="hidden md:block" /> Let&apos;s make it <span className="font-hand font-bold tracking-[-0.01em] text-lime">loud.</span>
          </>
        }
      />
    </>
  );
}
