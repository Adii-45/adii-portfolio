/**
 * Projects — demo data from the design file.
 * Replace "[Project name]" etc. with real content. Add `cover` (an image in /public)
 * to swap the illustrated placeholder for a real cover shot.
 */

export type ShotKind = "browser" | "blob" | "code" | "phones" | "tokens" | "wide";
export type Category = "Product" | "Web" | "Brand" | "Dev" | "Motion";
/** Which work page a project lives on. */
export type Track = "design" | "dev";

export type Project = {
  slug: string;
  no: string;
  name: string;
  category: Category;
  track: Track;
  /** filter chip on its track page */
  type: string;
  discipline: string;
  stack: string;
  year: string;
  /** card tint */
  bg: string;
  /** cover background */
  shot: string;
  kind: ShotKind;
  featured?: boolean;
  /** optional real cover image, e.g. "/covers/project-01.jpg" */
  cover?: string;

  /* ---- case study ---- */
  hook: string;
  summary: string;
  role: string;
  timeline: string;
  client: string;
  readTime: string;
  overview: string;
  problem: string;
  goal: string;
  system: { typeface: string; tokens: string; components: string; swatches: string[] };
  build: { file: string; tags: string[] };
  results: { value: string; suffix: string; label: string; bg: string }[];
  quote?: { text: string; name: string; role: string; client: string };
};

const caseDefaults = {
  hook: "a one-line hook",
  summary: "One line on the problem, one on what you designed and built, one on the result.",
  role: "Product design + front-end",
  timeline: "[N weeks]",
  client: "[Client]",
  readTime: "6 MIN",
  overview:
    "[Two or three sentences: who the client is, what they needed, and what you made — written so a recruiter gets it in ten seconds.]",
  problem: "[What was broken or missing, and for whom.]",
  goal: "[What success looked like — ideally something measurable.]",
  system: {
    typeface: "[Project typeface]",
    tokens: "[N]",
    components: "[N]",
    swatches: ["#3050FF", "#FF9ED8", "#FFDB57", "#15151A"],
  },
  build: { file: "components/Hero.tsx", tags: ["Next.js", "TypeScript", "GSAP", "Vercel"] },
  results: [
    { value: "[N]", suffix: "%", label: "[metric, e.g. conversion]", bg: "#CBF542" },
    { value: "[N]", suffix: "", label: "[Lighthouse performance]", bg: "#BFE3FF" },
    { value: "[N]", suffix: "×", label: "[metric, e.g. time on page]", bg: "#FF9ED8" },
  ],
  quote: {
    text: "[A real quote from the client, if you have one. Leave this block out if not.]",
    name: "[Name]",
    role: "[Role]",
    client: "[Client]",
  },
};

type Seed = Pick<
  Project,
  "no" | "category" | "track" | "type" | "discipline" | "stack" | "year" | "bg" | "shot" | "kind" | "featured"
>;

const seeds: Seed[] = [
  { no: "01", category: "Product", track: "design", type: "UI/UX", discipline: "Product design", stack: "Figma · Next.js", year: "2026", bg: "#BFE3FF", shot: "#3050FF", kind: "browser", featured: true },
  { no: "02", category: "Brand", track: "design", type: "Brand", discipline: "Brand identity", stack: "Illustrator · Framer", year: "2026", bg: "#FFDB57", shot: "#FF6A2B", kind: "blob", featured: true },
  { no: "03", category: "Dev", track: "dev", type: "Front-end", discipline: "Front-end", stack: "React · Motion", year: "2025", bg: "#FF9ED8", shot: "#15151A", kind: "code", featured: true },
  { no: "04", category: "Product", track: "design", type: "Mobile", discipline: "Mobile app", stack: "Figma · React Native", year: "2025", bg: "#BDF2DA", shot: "#D9CCFF", kind: "phones", featured: true },
  { no: "05", category: "Product", track: "design", type: "Systems", discipline: "Design system", stack: "Tokens · Storybook", year: "2025", bg: "#D9CCFF", shot: "#CBF542", kind: "tokens", featured: true },
  { no: "06", category: "Motion", track: "dev", type: "Motion", discipline: "Scroll story", stack: "GSAP · Three.js", year: "2024", bg: "#CBF542", shot: "#FF9ED8", kind: "wide", featured: true },
  { no: "07", category: "Web", track: "dev", type: "Web", discipline: "Landing page", stack: "Webflow · GSAP", year: "2024", bg: "#FFDB57", shot: "#3050FF", kind: "browser" },
  { no: "08", category: "Product", track: "design", type: "UI/UX", discipline: "Dashboard UI", stack: "Figma · TypeScript", year: "2023", bg: "#BFE3FF", shot: "#CBF542", kind: "tokens" },
  { no: "09", category: "Web", track: "dev", type: "Web", discipline: "Marketing site", stack: "Next.js · Sanity", year: "2023", bg: "#BDF2DA", shot: "#FF6A2B", kind: "browser" },
  { no: "10", category: "Brand", track: "design", type: "Brand", discipline: "Visual identity", stack: "Figma · After Effects", year: "2022", bg: "#FF9ED8", shot: "#FFDB57", kind: "blob" },
  { no: "11", category: "Web", track: "dev", type: "Web", discipline: "E-commerce", stack: "Shopify · Liquid", year: "2022", bg: "#D9CCFF", shot: "#15151A", kind: "code" },
  { no: "12", category: "Dev", track: "dev", type: "Front-end", discipline: "Component library", stack: "React · Storybook", year: "2021", bg: "#CBF542", shot: "#D9CCFF", kind: "phones" },
];

export const projects: Project[] = seeds.map((s) => ({
  ...caseDefaults,
  ...s,
  slug: `project-${s.no}`,
  name: "[Project name]",
}));

export const categories: Category[] = ["Product", "Web", "Brand", "Dev", "Motion"];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Next project on the same track (wraps around). */
export function getNextProject(slug: string) {
  const cur = getProject(slug);
  const list = cur ? projects.filter((p) => p.track === cur.track) : projects;
  const i = list.findIndex((p) => p.slug === slug);
  return list[(i + 1) % list.length];
}

/* ─────────────── Work tracks (/work/design, /work/dev) ─────────────── */

export type TrackInfo = {
  id: Track;
  href: string;
  title: string;
  /** shown in the nav dropdown + hub door */
  blurb: string;
  tagline: string;
  meta: string;
  types: string[];
  /** door / accent colours */
  bg: string;
  shot: string;
  kind: ShotKind;
};

export const tracks: Record<Track, TrackInfo> = {
  design: {
    id: "design",
    href: "/work/design",
    title: "Design",
    blurb: "Product, brand, mobile + systems",
    tagline: "pixels with a point",
    meta: "UI/UX · BRAND · MOBILE · SYSTEMS",
    types: ["UI/UX", "Brand", "Mobile", "Systems"],
    bg: "#FF9ED8",
    shot: "#3050FF",
    kind: "browser",
  },
  dev: {
    id: "dev",
    href: "/work/dev",
    title: "Dev",
    blurb: "Front-end, motion + web builds",
    tagline: "ships in React",
    meta: "FRONT-END · WEB · MOTION",
    types: ["Front-end", "Web", "Motion"],
    bg: "#CBF542",
    shot: "#15151A",
    kind: "code",
  },
};

export const trackProjects = (t: Track) => projects.filter((p) => p.track === t);

/** label for the home page cards ("02 — BRAND") */
export const homeLabel: Record<ShotKind, string> = {
  browser: "FEATURED",
  blob: "BRAND",
  code: "DEV",
  phones: "MOBILE APP",
  tokens: "DESIGN SYSTEM",
  wide: "SCROLL STORY",
};
