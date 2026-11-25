import { TLink } from "@/components/motion/PageTransition";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { ArrowUpRight } from "@/components/ui/icons";
import { ChipPit } from "@/components/motion/ChipPit";
import { MergeBars } from "@/components/oss/MergeBars";
import { homePrs, otel, ossStats, programs } from "@/content/opensource";

const merged = ossStats[0].value;
const chips = [
  { label: "Summer of Bitcoin", bg: "#FFFFFF", rot: -4 },
  ...programs.slice(0, 3),
  { label: `+${programs.length - 3} more`, bg: "#FFFFFF", rot: 3 },
];

/** Open source — compact home band (M15): OTel card, recent merges, draggable program chips (M08) → /open-source. */
export function OpenSourceTeaser() {
  return (
    <section id="oss" className="wrap relative pb-16 md:pb-[140px]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-6 md:mb-8">
        <h2 className="m-0 text-[clamp(44px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
          Open source<span className="text-blue">.</span>
        </h2>
        <p className="m-0 hidden max-w-[360px] text-[17px] leading-[1.4] text-muted md:block">
          Shipping in public, mostly to OpenTelemetry, where I&apos;m a member and an approver on the ecosystem explorer.
        </p>
      </div>

      <RevealGroup className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-5 lg:auto-rows-[minmax(320px,auto)] lg:grid-cols-4">
        <RevealItem preset="pop">
          <TLink
            href="/open-source"
            data-cursor="Open"
            className="card bd flex h-full min-h-[280px] flex-col justify-between gap-6 rounded-[24px] bg-ink p-5 text-paper no-underline md:rounded-[32px] md:p-7"
          >
            <span className="font-mono text-[11px] text-lime md:text-[12px]">OPENTELEMETRY</span>
            <div>
              <div className="text-[88px] font-extrabold leading-[0.85] tracking-[-0.05em] text-lime md:text-[96px]">
                <Counter value={otel.merged} />
              </div>
              <div className="mt-2 text-[18px] font-bold md:text-[20px]">merged PRs across {otel.repos} repos</div>
            </div>
            <div className="flex flex-col items-start gap-2">
              <span className="rounded-full bg-lime px-3 py-[7px] text-[13px] font-extrabold text-ink">Member · open-telemetry</span>
              <span className="rounded-full border-[1.5px] border-paper px-3 py-[7px] text-[13px] font-bold">Approver · ecosystem-explorer</span>
            </div>
          </TLink>
        </RevealItem>

        <RevealItem preset="pop" className="md:order-3 md:col-span-2 lg:order-none">
          <div className="bd flex h-full flex-col rounded-[24px] bg-white px-5 pb-2 pt-5 md:rounded-[32px] md:px-7 md:pt-7">
            <span className="mb-3 font-mono text-[11px] text-muted md:text-[12px]">RECENTLY MERGED</span>
            {homePrs.map((p) => (
              <a
                key={p.number}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="oss-row grid grid-cols-[minmax(0,1fr)_18px] items-center gap-x-4 gap-y-1 border-t-[1.5px] border-ink py-4 text-ink no-underline md:grid-cols-[200px_minmax(0,1fr)_18px]"
              >
                <span className="font-mono text-[11px] text-muted md:text-[12px] md:text-ink">
                  {p.repo} #{p.number}
                </span>
                <span className="col-start-1 row-start-2 text-[18px] font-bold leading-[1.2] tracking-[-0.02em] md:col-start-auto md:row-start-auto md:text-[20px]">
                  {p.label}
                </span>
                <ArrowUpRight size={18} stroke="#15151A" className="arr row-span-2 row-start-1 col-start-2 md:col-start-auto md:row-span-1 md:row-start-auto" />
              </a>
            ))}
            <MergeBars className="mt-auto hidden border-t-[1.5px] border-ink pb-4 pt-4 lg:block" />
          </div>
        </RevealItem>

        <RevealItem preset="pop" className="md:order-2 lg:order-none">
          <div className="bd relative h-[230px] overflow-hidden rounded-[24px] bg-butter p-5 md:h-full md:min-h-[300px] md:rounded-[32px] md:p-7">
            <span className="font-mono text-[11px] md:text-[12px]">PROGRAMS</span>
            <span className="wiggle absolute right-4 top-3 font-hand text-[22px] font-bold text-blue md:right-6 md:top-5 md:text-[26px]">drag us ↓</span>
            <ChipPit
              chips={chips}
              className="absolute inset-x-3 bottom-3 top-12 md:inset-x-[18px] md:bottom-[18px] md:top-16"
              chipClassName="px-[13px] py-2 text-[14px] md:px-4 md:py-[10px] md:text-[16px]"
            />
          </div>
        </RevealItem>
      </RevealGroup>

      <div className="mt-6 flex justify-center md:mt-12">
        <TLink
          href="/open-source"
          className="pill inline-flex items-center justify-center gap-3 rounded-full bg-ink px-[30px] py-[18px] text-[18px] font-bold text-white no-underline max-md:w-full"
        >
          All contributions <span className="font-mono text-[13px] text-lime">({merged} merged)</span>
        </TLink>
      </div>
    </section>
  );
}
