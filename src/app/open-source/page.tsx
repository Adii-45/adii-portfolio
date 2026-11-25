import type { Metadata } from "next";
import { OssHero, OssStats, OtelSpotlight, PrList, Programs } from "@/components/oss/OssParts";
import { PageFooter } from "@/components/layout/Footers";

export const metadata: Metadata = {
  title: "Open source",
  description:
    "OpenTelemetry member and approver on the ecosystem explorer. Pull requests across OpenTelemetry, Apicurio, Headlamp, OpenEverest, Podman and more.",
};

export default function OpenSourcePage() {
  return (
    <>
      <OssHero />
      <OssStats />
      <OtelSpotlight />
      <PrList />
      <Programs />
      <PageFooter
        title={
          <>
            Got a repo that
            <br className="hidden md:block" /> needs <span className="font-hand font-bold tracking-[-0.01em] text-lime">hands?</span>
          </>
        }
      />
    </>
  );
}
