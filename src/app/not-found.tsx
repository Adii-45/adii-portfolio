import { TLink } from "@/components/motion/PageTransition";
import { BottomBar } from "@/components/layout/Footers";
import { RiseLine } from "@/components/ui/bits";

export default function NotFound() {
  return (
    <>
      <section className="wrap flex min-h-[70vh] flex-col justify-center gap-8 py-16">
        <div className="label-mono">(404) LOST IN THE CANVAS</div>
        <h1 className="m-0 text-[clamp(96px,20vw,300px)] font-extrabold leading-[0.8] tracking-[-0.06em]">
          <RiseLine>
            <span className="ltr">4</span>
            <span className="ltr text-blue" style={{ animationDelay: ".06s" }}>
              0
            </span>
            <span className="ltr" style={{ animationDelay: ".12s" }}>
              4
            </span>
          </RiseLine>
        </h1>
        <p className="wiggle m-0 w-fit font-hand text-[34px] font-bold text-blue">this page wandered off</p>
        <TLink href="/" className="pill w-fit rounded-full bg-ink px-[26px] py-4 text-[17px] font-bold text-white no-underline">
          Take me home →
        </TLink>
      </section>
      <BottomBar />
    </>
  );
}
