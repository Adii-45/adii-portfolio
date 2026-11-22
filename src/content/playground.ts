export type ExpKind =
  | "blob"
  | "marquee"
  | "springs"
  | "eq"
  | "orbit"
  | "squish"
  | "flip"
  | "sparkle"
  | "ripple"
  | "spinner";

export type ExpTag = "CSS" | "Canvas" | "WebGL" | "Interaction" | "Type" | "JS";

export type Experiment = {
  file: string;
  tag: ExpTag;
  kind: ExpKind;
  bg: string;
  /** grid span on desktop (4-col grid, 150px rows) */
  col?: number;
  row?: number;
  extra?: boolean;
};

export const experiments: Experiment[] = [
  { file: "blob.css", tag: "CSS", kind: "blob", bg: "#D9CCFF", row: 2 },
  { file: "marquee.tsx", tag: "Type", kind: "marquee", bg: "#15151A", col: 2 },
  { file: "springs.js", tag: "JS", kind: "springs", bg: "#FF6A2B" },
  { file: "audio-viz.ts", tag: "Canvas", kind: "eq", bg: "#CBF542", col: 2, row: 2 },
  { file: "orbit.glsl", tag: "WebGL", kind: "orbit", bg: "#BFE3FF", row: 2 },
  { file: "squish.css", tag: "CSS", kind: "squish", bg: "#FF9ED8" },
  { file: "flip-3d.tsx", tag: "Interaction", kind: "flip", bg: "#FFDB57" },
  { file: "sparkle-field.ts", tag: "Canvas", kind: "sparkle", bg: "#BDF2DA", col: 2 },
  // revealed by "Load more"
  { file: "ripple.tsx", tag: "Interaction", kind: "ripple", bg: "#CBF542", extra: true },
  { file: "sparkle.glsl", tag: "WebGL", kind: "spinner", bg: "#BDF2DA", extra: true },
  { file: "spring-dots.js", tag: "JS", kind: "springs", bg: "#FFDB57", extra: true },
  { file: "jelly.css", tag: "CSS", kind: "blob", bg: "#FF9ED8", extra: true },
];

export const expFilters = ["All", "CSS", "Canvas", "WebGL", "Interaction", "Type"] as const;

export const labNotes = [
  { date: "[Date]", name: "the jelly blob", tag: "CSS", bg: "#D9CCFF" },
  { date: "[Date]", name: "the audio visualiser", tag: "Canvas", bg: "#CBF542" },
  { date: "[Date]", name: "the orbit shader", tag: "WebGL", bg: "#BFE3FF" },
  { date: "[Date]", name: "the 3D card flip", tag: "Interaction", bg: "#FFDB57" },
];

export const featured = {
  no: "017",
  tag: "CSS",
  title: ["Jelly blob", "+ sonar"],
  body: "[What you were exploring, what you learned, and where it ended up being used.]",
  chips: [
    { label: "CSS keyframes", bg: "#CBF542" },
    { label: "0 JS", bg: "#FF9ED8" },
    { label: "60fps", bg: "#BFE3FF" },
  ],
  sandbox: "#",
  github: "#",
};
