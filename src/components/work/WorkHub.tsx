"use client";

import type { ReactNode } from "react";
import { TLink } from "@/components/motion/PageTransition";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ProjectShot } from "@/components/ui/ProjectShot";
import { MetaRow, RiseLine } from "@/components/ui/bits";
import { ArrowRight } from "@/components/ui/icons";
import { IndexList, StepCount } from "@/components/work/WorkIndex";
import { projects, trackProjects, tracks, type Track } from "@/content/projects";
import { ossStats, otel } from "@/content/opensource";

const merged = ossStats[0].value;
const years = projects.map((p) => Number(p.year));
const range = `${Math.min(...years)} — ${Math.max(...years)}`;

function Door({
  n,
  href,
  title,
  blurb,
  count,
  bg,
  preview,
  dark = false,
}: {
  n: string;
  href: string;
  title: string;
  blurb: string;
  count: string;
  bg: string;
  preview: ReactNode;
  dark?: boolean;
}) {
  return (
    <TLink
      href={href}
      label={title === "Open source" ? "Open source" : `${title} work`}
      data-cursor="Open"
      className={`card bd flex h-full flex-col gap-3 rounded-[24px] p-3 no-underline md:gap-4 md:rounded-[32px] md:p-4 lg:p-5 ${dark ? "text-paper" : "text-ink"}`}
      style={{ background: bg }}
    >
      <div className="flex items-center justify-between px-1 pt-1 font-mono text-[11px] md:text-[12px]">
        <span>{n}</span>
        <span className={`rounded-full px-[10px] py-1 ${dark ? "bg-lime text-ink" : "bd bg-white"}`}>{count}</span>
      </div>
      <div className="shot relative h-[190px] overflow-hidden rounded-[16px] border-[1.5px] border-ink md:h-[230px] md:rounded-[20px] lg:h-[260px]">{preview}</div>
      <div className="mt-auto flex items-end justify-between gap-3 px-1 pb-1">
        <div>
          <h2 className="m-0 text-[40px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[52px] lg:text-[60px]">{title}</h2>
          <p className={`mb-0 mt-2 text-[15px] leading-[1.35] md:text-[16px] ${dark ? "text-[#C9C8C2]" : ""}`}>{blurb}</p>
        </div>
        <span className="arrow bd flex size-11 shrink-0 items-center justify-center rounded-full bg-white md:size-[52px]">
          <ArrowRight size={20} stroke="#15151A" />
        </span>
      </div>
    </TLink>
  );
}

function trackDoor(t: Track, n: string) {
  const info = tracks[t];
  const first = trackProjects(t)[0];
  return (
    <Door
      n={n}
      href={info.href}
      title={info.title}
      blurb={info.blurb}
      count={`${String(trackProjects(t).length).padStart(2, "0")} PROJECTS`}
      bg={info.bg}
      preview={<ProjectShot project={{ ...first, shot: info.shot, kind: info.kind }} size="lg" className="size-full" />}
    />
  );
}

/** /work — W00 hub: three doors (Design · Dev · Open source) + everything in one index. */
export function WorkHub() {
  const all = [...projects].sort((a, b) => Number(b.no) - Number(a.no));
  return (
    <>
      <section className="wrap relative pb-10 pt-0 md:pb-14 md:pt-2 lg:pb-16 lg:pt-6">
        <MetaRow items={["(W) WORK", `${projects.length} PROJECTS · ${merged} MERGED PRS`, range, "PICK A DOOR ↓"]} />
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6 md:mt-6 lg:mt-7">
          <h1 className="relative m-0 flex items-start text-[136px] font-extrabold leading-[0.8] tracking-[-0.06em] md:text-[230px] lg:text-[clamp(110px,20vw,300px)]">
            <RiseLine block={false}>
              {"Work".split("").map((c, i) => (
                <span key={i} className="ltr" style={{ animationDelay: `${i * 0.06}s` }}>
                  {c}
                </span>
              ))}
            </RiseLine>
            <span className="pt-[0.06em]">
              <span className="ml-1 block font-mono text-[14px] font-normal leading-none tracking-normal md:ml-2 md:text-[22px] lg:ml-[10px] lg:text-[0.12em]">
                (<StepCount to={projects.length} />)
              </span>
            </span>
          </h1>
          <p className="wiggle m-0 origin-right font-hand text-[26px] font-bold text-blue md:text-[30px] lg:pb-5 lg:text-[34px]">three ways in, pick one</p>
        </div>
      </section>

      <section className="wrap relative pb-14 md:pb-24 lg:pb-[120px]">
        <RevealGroup className="grid grid-cols-1 gap-[14px] md:grid-cols-2 md:gap-[18px] lg:grid-cols-3 lg:gap-6" stagger={0.1}>
          <RevealItem preset="card">{trackDoor("design", "01 — DESIGN")}</RevealItem>
          <RevealItem preset="card">{trackDoor("dev", "02 — DEV")}</RevealItem>
          <RevealItem preset="card" className="md:col-span-2 lg:col-span-1">
            <Door
              n="03 — OPEN SOURCE"
              href="/open-source"
              title="Open source"
              blurb="OpenTelemetry member + approver, PRs across 20+ repos"
              count={`${merged} MERGED`}
              bg="#15151A"
              dark
              preview={
                <div className="flex size-full flex-col justify-between bg-[#22222A] p-4 md:p-5">
                  <div className="flex flex-wrap gap-[6px]">
                    {["OpenTelemetry", "Apicurio", "Headlamp", "OpenEverest", "Podman"].map((o, i) => (
                      <span key={o} className="bd rounded-full px-[10px] py-1 text-[12px] font-bold text-ink md:text-[13px]" style={{ background: ["#CBF542", "#BFE3FF", "#FF9ED8", "#FFDB57", "#FFFFFF"][i] }}>
                        {o}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-end gap-3">
                    <span className="text-[88px] font-extrabold leading-[0.8] tracking-[-0.05em] text-lime md:text-[104px]">{otel.merged}</span>
                    <span className="pb-1 font-mono text-[11px] leading-[1.4] text-paper md:text-[12px]">
                      MERGED IN
                      <br />
                      OPENTELEMETRY
                    </span>
                  </div>
                </div>
              }
            />
          </RevealItem>
        </RevealGroup>
      </section>

      <section className="wrap relative pb-14 md:pb-24 lg:pb-[120px]">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-12 md:mb-6 lg:mb-8">
          <h2 className="m-0 text-[52px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[80px] lg:text-[clamp(56px,8vw,120px)]">Everything</h2>
          <span className="label-mono hidden text-[12px] md:inline lg:text-[13px]">DESIGN + DEV · NEWEST ↓</span>
        </div>
        <IndexList rows={all} showTrack />
      </section>
    </>
  );
}
