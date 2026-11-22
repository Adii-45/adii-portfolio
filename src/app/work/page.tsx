import type { Metadata } from "next";
import { WorkIndex } from "@/components/work/WorkIndex";
import { PlaygroundBand } from "@/components/layout/PlaygroundBand";
import { PageFooter } from "@/components/layout/Footers";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected product design, front-end and motion projects.",
};

export default function WorkPage() {
  return (
    <>
      <WorkIndex />
      <PlaygroundBand />
      <PageFooter
        title={
          <>
            Got a project?
            <br className="hidden md:block" /> Let&apos;s make it <span className="font-hand font-bold tracking-[-0.01em] text-lime">loud.</span>
          </>
        }
      />
    </>
  );
}
