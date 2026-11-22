import Image from "next/image";
import type { Project, ShotKind } from "@/content/projects";
import { Sparkle } from "./icons";

/**
 * The illustrated cover placeholders from the design (browser, blob, code,
 * phones, tokens, wide). If a project has a real `cover`, that image is used.
 * `size` scales the inner pieces for mobile / tablet / desktop.
 */
type Size = "sm" | "md" | "lg";

function Browser({ size, rich }: { size: Size; rich?: boolean }) {
  const inset = size === "sm" ? "20px 16px -14px 16px" : size === "md" ? "28px 28px -20px 28px" : "36px 36px -20px 36px";
  const big = size === "sm" ? 80 : size === "md" ? 130 : rich ? 150 : 140;
  const small = size === "sm" ? 46 : size === "md" ? 70 : rich ? 90 : 80;
  return (
    <div className="shot-inner bd absolute rounded-[16px] bg-white p-[14px]" style={{ inset }}>
      <div className="mb-[14px] flex gap-[6px]">
        <span className="size-[10px] rounded-full bg-tangerine" />
        <span className="size-[10px] rounded-full bg-butter" />
        <span className="size-[10px] rounded-full bg-lime" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-2 rounded-[12px] bg-bubblegum" style={{ height: big }} />
        <div className="rounded-[12px] bg-butter" style={{ height: big }} />
        <div className="rounded-[12px] bg-mint" style={{ height: small }} />
        <div className="col-span-2 rounded-[12px] bg-stone" style={{ height: small }} />
      </div>
      {rich && <div className="mt-3 font-mono text-[11px] text-muted">[cover shot / autoplay video]</div>}
    </div>
  );
}

function Code({ size, line = "layout" }: { size: Size; line?: string }) {
  return (
    <div className={`absolute inset-0 font-mono leading-[1.7] text-paper ${size === "lg" ? "p-[22px] text-[14px]" : "p-4 text-[12px]"}`}>
      <div>
        <span className="text-bubblegum">const</span> ui = <span className="text-lime">motion</span>(Card);
      </div>
      <div>
        <span className="text-bubblegum">export default</span> () =&gt; (
      </div>
      <div>
        &nbsp;&nbsp;&lt;<span className="text-butter">ui</span> {line} /&gt;
      </div>
      <div>
        );
        <span className="caret ml-1 inline-block h-[18px] w-[9px] bg-lime align-middle" />
      </div>
    </div>
  );
}

function Phones({ size }: { size: Size }) {
  const w = size === "sm" ? 52 : size === "md" ? 56 : 84;
  const h = size === "sm" ? 112 : size === "md" ? 120 : 170;
  const r = size === "lg" ? 18 : 12;
  return (
    <div className="flex items-center gap-[14px]">
      <div className="bd bg-white" style={{ width: w, height: h, borderRadius: r, transform: "rotate(-8deg)" }} />
      <div className="bd bg-butter" style={{ width: w, height: h, borderRadius: r, transform: "translateY(-14px)" }} />
      <div className="bd bg-white" style={{ width: w, height: h, borderRadius: r, transform: "rotate(8deg)" }} />
    </div>
  );
}

function Tokens({ size }: { size: Size }) {
  const r = size === "lg" ? 14 : 10;
  const pill = size === "lg" ? 44 : 30;
  return (
    <div className="grid w-[70%] grid-cols-4 gap-[10px]">
      <span className="bd aspect-square rounded-full bg-blue" />
      <span className="bd aspect-square bg-tangerine" style={{ borderRadius: r }} />
      <span className="bd aspect-square rounded-full bg-white" />
      <span className="bd aspect-square bg-bubblegum" style={{ borderRadius: r }} />
      <span className="col-span-2 rounded-full bg-ink" style={{ height: pill }} />
      <span className="bd col-span-2 rounded-full bg-white" style={{ height: pill }} />
    </div>
  );
}

function Wide({ size }: { size: Size }) {
  const fs = size === "sm" ? 20 : size === "md" ? 24 : 28;
  return (
    <div className="flex items-end gap-[18px]">
      <span className="float bd rounded-full bg-white px-[22px] py-[14px] font-extrabold" style={{ "--r": "-6deg", "--float": "-14px", fontSize: fs } as React.CSSProperties}>
        scroll
      </span>
      <span className="float bd rounded-full bg-blue px-[22px] py-[14px] font-extrabold text-white" style={{ "--r": "4deg", "--float": "-14px", animationDelay: "-2s", fontSize: fs } as React.CSSProperties}>
        story
      </span>
      {size !== "sm" && <Sparkle size={size === "lg" ? 70 : 56} className="spin" />}
    </div>
  );
}

export function ShotArt({ kind, size = "lg", rich, codeLine }: { kind: ShotKind; size?: Size; rich?: boolean; codeLine?: string }) {
  switch (kind) {
    case "browser":
      return <Browser size={size} rich={rich} />;
    case "blob":
      return <div className="blob bd aspect-square w-[46%] max-w-[220px] bg-white" />;
    case "code":
      return <Code size={size} line={codeLine} />;
    case "phones":
      return <Phones size={size} />;
    case "tokens":
      return <Tokens size={size} />;
    case "wide":
      return <Wide size={size} />;
  }
}

export function ProjectShot({
  project,
  size = "lg",
  className = "",
  style,
  rich,
  codeLine,
  label,
}: {
  project: Pick<Project, "kind" | "shot" | "cover" | "name">;
  size?: Size;
  className?: string;
  style?: React.CSSProperties;
  rich?: boolean;
  codeLine?: string;
  label?: string;
}) {
  return (
    <div className={`shot bd relative flex items-center justify-center overflow-hidden ${className}`} style={{ background: project.shot, ...style }}>
      {project.cover ? (
        <Image src={project.cover} alt={`${project.name} cover`} fill sizes="(min-width: 1200px) 60vw, 100vw" className="object-cover" />
      ) : (
        <ShotArt kind={project.kind} size={size} rich={rich} codeLine={codeLine} />
      )}
      {label && !project.cover && (
        <span className="bd absolute bottom-[14px] left-4 rounded-full bg-white px-[10px] py-[5px] font-mono text-[11px] text-ink">{label}</span>
      )}
    </div>
  );
}
