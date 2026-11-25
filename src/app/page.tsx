import { Hero } from "@/components/home/Hero";
import { MarqueeBand } from "@/components/home/MarqueeBand";
import { Statement } from "@/components/home/Statement";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { AboutBento } from "@/components/home/AboutBento";
import { OpenSourceTeaser } from "@/components/home/OpenSourceTeaser";
import { PlaygroundTeaser } from "@/components/home/PlaygroundTeaser";
import { HomeFooter } from "@/components/layout/Footers";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeBand />
      <Statement />
      <SelectedWork />
      <Services />
      <Process />
      <AboutBento />
      <OpenSourceTeaser />
      <PlaygroundTeaser />
      <HomeFooter />
    </>
  );
}
