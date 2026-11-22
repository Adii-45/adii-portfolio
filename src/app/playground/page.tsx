import type { Metadata } from "next";
import { ExperimentGrid, FeaturedExperiment, LabNotes, PlaygroundHero } from "@/components/playground/PlaygroundParts";
import { PageFooter } from "@/components/layout/Footers";
import { experiments } from "@/content/playground";

export const metadata: Metadata = {
  title: "Playground",
  description: "Small experiments in CSS, canvas and WebGL. Every tile is live code.",
};

export default function PlaygroundPage() {
  return (
    <>
      <PlaygroundHero count={experiments.length} />
      <FeaturedExperiment />
      <ExperimentGrid />
      <LabNotes />
      <PageFooter
        title={
          <>
            Want this energy
            <br className="hidden md:block" /> in your <span className="font-hand font-bold tracking-[-0.01em] text-lime">product?</span>
          </>
        }
      />
    </>
  );
}
