import type { Metadata } from "next";
import { WorkHub } from "@/components/work/WorkHub";
import { PlaygroundBand } from "@/components/layout/PlaygroundBand";
import { PageFooter } from "@/components/layout/Footers";

export const metadata: Metadata = {
  title: "Work",
  description: "Design work, dev work and open source — pick a door.",
};

export default function WorkPage() {
  return (
    <>
      <WorkHub />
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
