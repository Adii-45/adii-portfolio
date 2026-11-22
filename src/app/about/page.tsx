import type { Metadata } from "next";
import { AboutHero, AboutMarquee, StickerWall, Timeline, TwoBrains, Values } from "@/components/about/AboutParts";
import { PageFooter } from "@/components/layout/Footers";

export const metadata: Metadata = {
  title: "About",
  description: "A designer who codes — living in the gap between Figma and the browser.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutMarquee />
      <TwoBrains />
      <Timeline />
      <Values />
      <StickerWall />
      <PageFooter
        title={
          <>
            Now you know me.
            <br className="hidden md:block" /> Let&apos;s <span className="font-hand font-bold tracking-[-0.01em] text-lime">build.</span>
          </>
        }
      />
    </>
  );
}
