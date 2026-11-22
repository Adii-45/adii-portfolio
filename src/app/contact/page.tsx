import type { Metadata } from "next";
import { ContactAside, ContactForm, ContactHero, EmailMarquee, Faq } from "@/components/contact/ContactParts";
import { BottomBar } from "@/components/layout/Footers";

export const metadata: Metadata = {
  title: "Contact",
  description: "Got a product, a site, or a half-formed idea? Tell me about it.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <section className="wrap relative flex flex-wrap items-start gap-[14px] pb-14 md:gap-6 md:pb-20 lg:pb-[120px]">
        <div className="min-w-0 flex-[3_1_620px]">
          <ContactForm />
        </div>
        <div className="min-w-0 flex-[2_1_380px]">
          <ContactAside />
        </div>
      </section>
      <Faq />
      <EmailMarquee />
      <BottomBar middle="Designed in Figma · Built with Next.js + GSAP" />
    </>
  );
}
