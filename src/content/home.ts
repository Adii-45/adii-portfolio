export const marqueeSkills = ["UI/UX", "Front-end", "Motion", "Branding", "Design systems", "Prototyping"];
export const marqueeStack = ["React", "Next.js", "TypeScript", "Figma", "GSAP", "Framer", "Tailwind"];

export const services = [
  {
    n: "01",
    title: "UI / UX Design",
    body: "Research, flows, wireframes, high-fidelity UI, prototypes.",
    short: "Research, flows, hi-fi UI.",
    preview: "Flows → hi-fi",
    tint: "#FF9ED8",
  },
  {
    n: "02",
    title: "Front-end Dev",
    body: "React, Next.js, TypeScript, Tailwind — fast, accessible, typed.",
    short: "React, Next.js, TypeScript, Tailwind.",
    preview: "<Component />",
    tint: "#CBF542",
  },
  {
    n: "03",
    title: "Motion & Interaction",
    body: "GSAP, Motion, Lottie — micro-interactions to scroll stories.",
    short: "Micro-interactions to scroll stories.",
    preview: "ease.spring",
    tint: "#FFDB57",
  },
  {
    n: "04",
    title: "Design Systems",
    body: "Tokens, components and docs that keep Figma and code in sync.",
    short: "Tokens, components, docs.",
    preview: "tokens.json",
    tint: "#BFE3FF",
  },
];

export const process = [
  { n: "01", title: "Discover", body: "Goals, users, constraints. I ask too many questions on purpose.", short: "Goals, users, constraints.", bg: "#FF9ED8", rot: -1.5, when: "WEEK 1", tags: ["Kickoff", "Audit", "User notes"] },
  { n: "02", title: "Design", body: "Flows to hi-fi in Figma, with motion prototyped early — not bolted on.", short: "Hi-fi + motion prototypes.", bg: "#FFDB57", rot: 1.5, when: "WEEK 2–3", tags: ["Flows", "Hi-fi", "Motion protos"] },
  { n: "03", title: "Build", body: "Component-first code that matches the file pixel for pixel.", short: "Component-first code.", bg: "#BFE3FF", rot: -1, when: "WEEK 3–5", tags: ["React + TS", "Tokens", "Components"] },
  { n: "04", title: "Ship & polish", body: "Launch, measure, then sweat the easing curves.", short: "Launch, measure, polish.", bg: "#CBF542", rot: 1, when: "WEEK 6 →", tags: ["Launch", "Analytics", "Easing pass"] },
];

export const toolbox = [
  { label: "Figma", bg: "#FFFFFF", rot: -6 },
  { label: "React", bg: "#FFDB57", rot: 4 },
  { label: "Next.js", bg: "#FF9ED8", rot: 0 },
  { label: "TypeScript", bg: "#FFFFFF", rot: -3 },
  { label: "GSAP", bg: "#CBF542", rot: 7 },
  { label: "Framer", bg: "#FF6A2B", rot: -8 },
  { label: "Tailwind", bg: "#FFFFFF", rot: 3 },
  { label: "Three.js", bg: "#D9CCFF", rot: -4 },
];
