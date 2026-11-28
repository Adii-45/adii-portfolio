import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TLink } from "@/components/motion/PageTransition";
import { BottomBar } from "@/components/layout/Footers";
import { RiseLine } from "@/components/ui/bits";
import { ChapterNav, Cover, NextProject, ProcessGallery, Results, SystemBuild } from "@/components/case/CaseParts";
import { getNextProject, getProject, projects, trackProjects, tracks } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: `${p.name} — ${p.discipline}`, description: p.summary };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(slug);
  const siblings = trackProjects(project.track);
  const index = siblings.findIndex((p) => p.slug === slug) + 1;
  const nextIndex = siblings.findIndex((p) => p.slug === next.slug) + 1;

  const words = project.name.split(" ");
  const cut = Math.ceil(words.length / 2);
  const line1 = words.slice(0, cut).join(" ");
  const line2 = words.slice(cut).join(" ");

  const info = [
    { k: "ROLE", v: project.role },
    { k: "TIMELINE", v: project.timeline },
    { k: "CLIENT", v: project.client },
    { k: "STACK", v: project.stack },
  ];

  return (
    <>
      {/* HERO */}
      <section className="wrap relative pb-8 pt-0 md:pb-12 md:pt-2 lg:pt-6">
        <div className="flex flex-wrap justify-between gap-4 border-t-[1.5px] border-ink pt-[14px] font-mono text-[11px] text-muted md:text-[13px]">
          <TLink href={tracks[project.track].href} className="text-ink no-underline">
            ← {tracks[project.track].title.toUpperCase()} WORK
          </TLink>
          <span>
            (C) {tracks[project.track].title.toUpperCase()} {String(index).padStart(2, "0")} / {siblings.length}
          </span>
          <span className="hidden md:inline">{project.discipline.toUpperCase()} · {project.type.toUpperCase()}</span>
          <span className="hidden md:inline">{project.year}</span>
        </div>
        <h1 className="mb-0 mt-6 text-[clamp(64px,12vw,190px)] font-extrabold leading-[0.84] tracking-[-0.055em] md:mt-9">
          {line2 ? (
            <>
              <RiseLine>
                <span className="ltr">{line1}</span>
              </RiseLine>
              <RiseLine>
                <span className="ltr" style={{ animationDelay: ".1s" }}>
                  {line2}
                </span>{" "}
                <span className="ltr align-middle" style={{ animationDelay: ".2s" }}>
                  <span className="wiggle inline-block font-hand text-[0.4em] tracking-normal text-blue">{project.hook}</span>
                </span>
              </RiseLine>
            </>
          ) : (
            /* one-word names: keep the hook on the same line instead of orphaning it */
            <RiseLine>
              <span className="ltr">{line1}</span>{" "}
              <span className="ltr align-middle" style={{ animationDelay: ".15s" }}>
                <span className="wiggle inline-block font-hand text-[0.3em] tracking-normal text-blue">{project.hook}</span>
              </span>
            </RiseLine>
          )}
        </h1>
        <div className="mt-8 grid grid-cols-2 gap-4 border-t-[1.5px] border-ink pt-5 md:mt-12 md:grid-cols-4">
          {info.map((i) => (
            <div key={i.k}>
              <div className="mb-2 font-mono text-[11px] text-muted md:text-[12px]">{i.k}</div>
              <div className="text-[16px] font-semibold md:text-[20px]">{i.v}</div>
            </div>
          ))}
        </div>
        {(project.live || project.repo) && (
          <div className="mt-6 flex flex-wrap gap-[10px]">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-5 py-3 text-[15px] font-bold text-paper no-underline transition-colors hover:bg-blue">
                Visit live site ↗
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className="bd rounded-full bg-white px-5 py-3 text-[15px] font-bold text-ink no-underline transition-colors hover:bg-lime">
                Source on GitHub ↗
              </a>
            )}
          </div>
        )}
      </section>

      <Cover project={project} />

      {/* BODY + STICKY TOC */}
      <section className="wrap relative flex flex-wrap gap-10 pb-10 md:pb-20 lg:gap-16">
        <aside className="hidden flex-[0_0_220px] lg:block">
          <ChapterNav readTime={project.readTime} />
        </aside>
        <div className="flex min-w-0 flex-[999_1_640px] flex-col gap-10 md:gap-[72px]">
          <div id="overview">
            <div className="label-mono mb-4">(01) OVERVIEW</div>
            <p className="m-0 text-[clamp(24px,3vw,42px)] font-semibold leading-[1.15] tracking-[-0.025em]">{project.overview}</p>
          </div>
          <div id="problem" className="grid grid-cols-1 gap-[14px] md:grid-cols-2 md:gap-5">
            <div className="bd flex min-h-[200px] flex-col justify-between gap-6 rounded-[24px] bg-bubblegum p-5 md:min-h-[260px] md:rounded-[28px] md:p-7">
              <span className="font-mono text-[12px]">(02) THE PROBLEM</span>
              <p className="m-0 text-[19px] font-medium leading-[1.35] md:text-[22px]">{project.problem}</p>
            </div>
            <div className="bd flex min-h-[200px] flex-col justify-between gap-6 rounded-[24px] bg-mint p-5 md:min-h-[260px] md:rounded-[28px] md:p-7">
              <span className="font-mono text-[12px]">THE GOAL</span>
              <p className="m-0 text-[19px] font-medium leading-[1.35] md:text-[22px]">{project.goal}</p>
            </div>
          </div>
        </div>
      </section>

      <ProcessGallery shots={project.gallery} label={project.processLabel} bg={project.shot} tone={project.tone} />
      <SystemBuild project={project} />
      <Results project={project} />
      <NextProject next={next} index={nextIndex} total={siblings.length} />
      <BottomBar
        extra={
          <TLink href={tracks[project.track].href} className="text-paper">
            ← {tracks[project.track].title} work
          </TLink>
        }
      />
    </>
  );
}
