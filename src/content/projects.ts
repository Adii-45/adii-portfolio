/**
 * Projects.
 * - Design track: still demo data from the design file — replace "[Project name]" etc.
 * - Dev track: real projects from github.com/Adii-45 (see `devProjects` below).
 * Covers + gallery shots live in /public/work/<slug>/.
 */

export type ShotKind = "browser" | "blob" | "code" | "phones" | "tokens" | "wide";
export type Category = "Product" | "Web" | "Brand" | "Dev" | "Motion";
/** Which work page a project lives on. */
export type Track = "design" | "dev";

export type GalleryShot = { src: string; caption: string };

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
  /** optional real cover image, e.g. "/work/memorax/cover.webp" */
  cover?: string;
  /** CSS object-position for the cover when a card crops it (default "50% 0%") */
  coverFocus?: string;
  /** live deployment */
  live?: string;
  /** source repository */
  repo?: string;
  /** light/dark screenshots — tints the loading skeleton so the hand-off doesn't flash */
  tone?: "light" | "dark";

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
  /** real screenshots for the Process strip; falls back to the illustrated slides */
  gallery?: GalleryShot[];
  /** label to the right of the "Process" heading */
  processLabel?: string;
  /** `line` replaces the "typeface · N tokens · N components" caption */
  system: { typeface: string; tokens: string; components: string; swatches: string[]; line?: string };
  /** `code` is a real excerpt shown in the typed build panel */
  build: { file: string; tags: string[]; code?: string };
  resultsTitle?: string;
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

/* ─────────────── Design track (placeholder) ─────────────── */

const designSeeds: Seed[] = [
  { no: "01", category: "Product", track: "design", type: "UI/UX", discipline: "Product design", stack: "Figma · Next.js", year: "2026", bg: "#BFE3FF", shot: "#3050FF", kind: "browser", featured: true },
  { no: "02", category: "Brand", track: "design", type: "Brand", discipline: "Brand identity", stack: "Illustrator · Framer", year: "2026", bg: "#FFDB57", shot: "#FF6A2B", kind: "blob", featured: true },
  { no: "04", category: "Product", track: "design", type: "Mobile", discipline: "Mobile app", stack: "Figma · React Native", year: "2025", bg: "#BDF2DA", shot: "#D9CCFF", kind: "phones", featured: true },
  { no: "05", category: "Product", track: "design", type: "Systems", discipline: "Design system", stack: "Tokens · Storybook", year: "2025", bg: "#D9CCFF", shot: "#CBF542", kind: "tokens", featured: true },
  { no: "08", category: "Product", track: "design", type: "UI/UX", discipline: "Dashboard UI", stack: "Figma · TypeScript", year: "2023", bg: "#BFE3FF", shot: "#CBF542", kind: "tokens" },
  { no: "10", category: "Brand", track: "design", type: "Brand", discipline: "Visual identity", stack: "Figma · After Effects", year: "2022", bg: "#FF9ED8", shot: "#FFDB57", kind: "blob" },
];

const designProjects: Project[] = designSeeds.map((s) => ({
  ...caseDefaults,
  ...s,
  slug: `project-${s.no}`,
  name: "[Project name]",
}));

/* ─────────────── Dev track (real — github.com/Adii-45) ─────────────── */

const img = (slug: string, file: string) => `/work/${slug}/${file}.webp`;
const shots = (slug: string, captions: string[], files?: string[]): GalleryShot[] =>
  captions.map((caption, i) => ({ src: img(slug, files?.[i] ?? `shot-${i + 1}`), caption }));

/**
 * Array order = curated order on /work/dev (first card is the big one).
 * `no` = chronological (01 = oldest), which drives the "newest first" index.
 */
const devProjects: Project[] = [
  {
    slug: "memorax",
    tone: "dark",
    no: "04",
    name: "MemoraX",
    category: "Dev",
    track: "dev",
    type: "Full-stack",
    discipline: "AI study platform",
    stack: "React · Express · Gemini",
    year: "2026",
    bg: "#FF9ED8",
    shot: "#15151A",
    kind: "code",
    featured: true,
    cover: img("memorax", "cover"),
    live: "https://memora-x-8xq4.vercel.app/",
    repo: "https://github.com/Adii-45/MemoraX",
    hook: "study smarter, not longer",
    summary:
      "An AI study assistant that turns any PDF into flashcards, quizzes, summaries and a document-grounded chat — with annotations and personal analytics.",
    role: "Full-stack developer",
    timeline: "15 weeks",
    client: "Self-initiated · team of 2",
    readTime: "4 MIN",
    overview:
      "MemoraX turns any PDF into a study kit. Upload your notes and it generates flashcards, multiple-choice quizzes, structured summaries and a chat that answers from the document itself, plus a pen-and-highlighter annotation layer and a personal analytics dashboard.",
    problem:
      "Students re-read PDFs passively. Making flashcards and practice quizzes by hand takes longer than the studying itself, so most people skip it and never find out what they actually know.",
    goal:
      "One upload → every study tool, grounded in the student's own material, with 30 days of progress they can actually see: quiz scores, flashcard mastery, weekly consistency.",
    processLabel: "(03) FEATURES → FLOW → PROOF → CTA",
    gallery: shots("memorax", ["01 — Six tools, one upload", "02 — Upload → insights in four steps", "03 — Outcomes + student reviews", "04 — Sign-up CTA"], ["g-1", "g-2", "g-3", "g-4"]),
    system: {
      typeface: "Inter",
      tokens: "",
      components: "73",
      swatches: ["#0B1120", "#2563EB", "#1E293B", "#F8FAFC"],
      line: "Dark SaaS theme · 73 React components · Recharts + React Konva",
    },
    build: {
      file: "backend/utils/textChunker.js",
      tags: ["React", "Express", "MongoDB", "Gemini", "Cloudinary"],
      code: `// Sentence-aware chunks, each tagged with its heading
export const chunkText = (text, chunkSize = 300, overlap = 75) => {
  if (!text || text.trim().length === 0) {
    return [];
  }
  // never cut mid-sentence; carry trailing
  // sentences forward as overlap for context
};`,
    },
    resultsTitle: "What it does now.",
    results: [
      { value: "6", suffix: "", label: "study tools from one upload, 4 AI-powered", bg: "#CBF542" },
      { value: "235", suffix: "", label: "commits, Jan → May 2026", bg: "#BFE3FF" },
      { value: "20", suffix: "k+", label: "lines across React + Express", bg: "#FF9ED8" },
    ],
  },
  {
    slug: "habitrix",
    tone: "light",
    no: "01",
    name: "Habitrix",
    category: "Dev",
    track: "dev",
    type: "Full-stack",
    discipline: "Habit tracker",
    stack: "MongoDB · Express · React",
    year: "2025",
    bg: "#FF9ED8",
    shot: "#7C5CFF",
    kind: "phones",
    cover: img("habitrix", "cover"),
    coverFocus: "0% 0%", // keep the left-aligned headline whole in narrow cards
    live: "https://habittrackerojt.vercel.app",
    repo: "https://github.com/Adii-45/Habit_tracker_OJT",
    hook: "one day at a time",
    summary: "A MERN habit tracker with streaks, mood logging and analytics, built as an on-the-job training project.",
    role: "Back-end + front-end",
    timeline: "3 weeks",
    client: "Polaris School of Technology · OJT",
    readTime: "3 MIN",
    overview:
      "Habitrix is a full-stack MERN habit tracker built during my on-the-job training. Users add habits, tick them off daily, keep streaks, log their mood and quick notes, and see weekly and monthly consistency in Recharts dashboards.",
    problem:
      "Habit apps are either bare checklists or bloated. My teammate and I wanted something that shows consistency over time, not just today's ticks, and every piece of it was my first real end-to-end MERN build.",
    goal:
      "Designed in Figma first, then built for real: JWT auth, per-user data, a REST API for habits, notes and moods, and analytics that make streaks visible.",
    processLabel: "(03) FEATURES → REVIEWS → FIGMA DASHBOARD → FIGMA HABITS",
    gallery: [
      ...shots("habitrix", ["01 — Why you'll love it", "02 — What users say"], ["g-1", "g-2"]),
      ...shots("habitrix", ["03 — Dashboard (Figma)", "04 — My Habits, dark (Figma)"], ["shot-2", "shot-3"]),
    ],
    system: {
      typeface: "Poppins",
      tokens: "",
      components: "25",
      swatches: ["#7C5CFF", "#FF7A1A", "#F4F6FB", "#111827"],
      line: "Violet + orange · Figma-first · 25+ React components",
    },
    build: {
      file: "Backend/server.js",
      tags: ["React", "Express", "MongoDB", "Mongoose", "Recharts", "JWT"],
      code: `app.patch("/api/users/:id/habits/:habitId/toggle", async (req, res) => {
  const { dateKey } = req.body;
  const habit = user.habits.find((h) => h.id === habitId);
  const day = String(dateKey).slice(0, 10);
  const i = habit.completions.indexOf(day);
  if (i >= 0) habit.completions.splice(i, 1);
  else habit.completions.push(day);
  await user.save();
});`,
    },
    resultsTitle: "What shipped.",
    results: [
      { value: "28", suffix: "", label: "REST endpoints: habits, notes, moods", bg: "#CBF542" },
      { value: "50", suffix: "", label: "commits across 3 weeks", bg: "#BFE3FF" },
      { value: "5", suffix: "", label: "dashboard views, analytics to mood", bg: "#FF9ED8" },
    ],
  },
  {
    slug: "novus-ide",
    tone: "dark",
    no: "05",
    name: "NovusIDE",
    category: "Dev",
    track: "dev",
    type: "Full-stack",
    discipline: "Cloud IDE",
    stack: "React · Node · Docker · Yjs",
    year: "2026",
    bg: "#CBF542",
    shot: "#15151A",
    kind: "code",
    featured: true,
    cover: img("novus-ide", "cover"),
    repo: "https://github.com/Adii-45/Novus-IDE",
    hook: "a real box, not a fake panel",
    summary:
      "A browser IDE with a real Docker container per project, a real terminal and conflict-free multiplayer editing.",
    role: "Solo: full-stack + infra",
    timeline: "10 weeks",
    client: "Self-initiated",
    readTime: "5 MIN",
    overview:
      "NovusIDE is a browser IDE where every project gets its own Docker container. The terminal is a real server-side pty attached to it, edits sync live between collaborators through Yjs CRDTs, and the preview panel frames the dev server actually running inside the box.",
    problem:
      "Most “online IDEs” fake the hard parts: a mock terminal, a sandboxed iframe, last-write-wins syncing. My first attempt, a Socket.io collaborative editor, ran into exactly those limits: clashing edits and no real runtime.",
    goal:
      "A real environment: real shell, real ports, conflict-free multiplayer editing, git and per-project roles, with zero sync code because editor, terminal and git all see the same bind-mounted files.",
    processLabel: "(03) FEATURES → COLLAB → RUNTIME → IDE",
    gallery: [
      ...shots("novus-ide", ["01 — A full dev environment, not a toy", "02 — Realtime pair editing (Yjs)", "03 — Real runtime per workspace"], ["g-1", "g-2", "g-3"]),
      { src: img("novus-ide", "cover"), caption: "04 — The IDE: Monaco + real terminal" },
    ],
    system: {
      typeface: "Inter + JetBrains Mono",
      tokens: "",
      components: "45",
      swatches: ["#0B1020", "#4F7BFF", "#8B5CF6", "#E2E8F0"],
      line: "Dark editor chrome · 45 React components · Monaco + xterm.js",
    },
    build: {
      file: "server/src/services/terminal.ts",
      tags: ["React", "Node", "Docker", "Yjs", "Socket.IO", "MongoDB"],
      code: `// real pty into the project's container
proc = pty.spawn(
  'docker',
  ['exec', '-it', '-w', '/workspace', opts.containerId, '/bin/bash'],
  { name: 'xterm-256color', cols: opts.cols, rows: opts.rows }
);
// no Docker? fall back to a local shell in the workspace`,
    },
    resultsTitle: "What shipped.",
    results: [
      { value: "6", suffix: "", label: "starter templates, from React + Vite to Python", bg: "#CBF542" },
      { value: "3", suffix: "", label: "per-project roles: owner, editor, viewer", bg: "#BFE3FF" },
      { value: "11", suffix: "k+", label: "lines of TypeScript, client + server", bg: "#FF9ED8" },
    ],
  },
  {
    slug: "breakfix",
    tone: "dark",
    no: "08",
    name: "BreakFix",
    category: "Dev",
    track: "dev",
    type: "AI",
    discipline: "AI debugging game",
    stack: "React · Lambda · Bedrock",
    year: "2026",
    bg: "#FFDB57",
    shot: "#15151A",
    kind: "code",
    cover: img("breakfix", "cover"),
    repo: "https://github.com/Adii-45/BreakFix",
    hook: "find it, fix it, beat the clock",
    summary:
      "An AI-judged debugging challenge: real OSS functions seeded with one bug, verdicts decided by hidden tests, process scored by a second agent.",
    role: "Full-stack + AI pipeline",
    timeline: "4-day hackathon",
    client: "WeMakeDevs × AWS · First Commit",
    readTime: "5 MIN",
    overview:
      "BreakFix takes a real function from a real open-source repo (CPython, Django, Humanize and more), plants one plausible bug with an AI agent, then gives you a countdown to fix it. Hidden unit tests run your fix in a sandbox to decide pass or fail, and a second agent reviews how you debugged it.",
    problem:
      "AI-graded coding challenges ask a model whether code “looks right”, and models can be talked into approving subtly broken code. One wrong verdict in a live demo sinks the whole pitch.",
    goal:
      "Correctness decided only by executing hidden tests. The AI explains and scores quality but can never override the verdict, and that's enforced in code, not just in the prompt.",
    processLabel: "(03) PICK → DEBUG → VERDICT → ARCHITECTURE",
    gallery: shots("breakfix", [
      "01 — Challenge vault",
      "02 — Fixing bisect_left() against the clock",
      "03 — Verdict: 4/4 hidden tests, 100/100",
      "04 — Two agents, one deterministic sandbox",
    ]),
    system: {
      typeface: "Inter + JetBrains Mono",
      tokens: "",
      components: "22",
      swatches: ["#0A0D14", "#F59E0B", "#22C55E", "#E5E7EB"],
      line: "“Obsidian Telemetry” tokens · CodeMirror theme generated from them",
    },
    build: {
      file: "backend/agents/evaluator.py",
      tags: ["React", "CodeMirror", "AWS Lambda", "Bedrock", "DynamoDB", "SAM"],
      code: `def _clamp_to_outcome(score: int, all_passed: bool) -> int:
    """The score can never imply the wrong verdict."""
    score = max(0, min(100, score))
    return max(60, score) if all_passed else min(50, score)

# tests decide correctness; the agent only explains
"score": _clamp_to_outcome(_as_int(parsed["score"]), all_passed)`,
    },
    resultsTitle: "What we built in 4 days.",
    results: [
      { value: "5", suffix: "", label: "challenges from real OSS repos", bg: "#CBF542" },
      { value: "20", suffix: "", label: "hidden unit tests deciding verdicts", bg: "#BFE3FF" },
      { value: "152", suffix: "", label: "backend tests incl. sandbox isolation", bg: "#FF9ED8" },
    ],
  },
  {
    slug: "ecopilot-ai",
    tone: "light",
    no: "06",
    name: "EcoPilot AI",
    category: "Dev",
    track: "dev",
    type: "AI",
    discipline: "Sustainability coach",
    stack: "React · TypeScript · Firebase",
    year: "2026",
    bg: "#BDF2DA",
    shot: "#14532D",
    kind: "browser",
    cover: img("ecopilot-ai", "cover"),
    live: "https://eco-pilot-ai.vercel.app",
    repo: "https://github.com/Adii-45/EcoPilotAI",
    hook: "make green habits stick",
    summary: "A gamified sustainability habit tracker with a Gemini coach and an offline recommendation engine.",
    role: "Solo: design + front-end",
    timeline: "4 days",
    client: "Self-initiated",
    readTime: "4 MIN",
    overview:
      "EcoPilot AI is a gamified habit tracker for sustainable living. Users log daily eco-actions, earn XP and badges, chat with a Gemini-powered coach, and take a lifestyle assessment that returns a weekly action plan with estimated CO₂ savings.",
    problem:
      "People want to cut their footprint, but the impact of one bus ride or one meatless meal feels abstract, so good intentions rarely survive the week.",
    goal:
      "Make impact visible and habits rewarding: streaks, levels and numbers you can feel, plus a rule-based recommendation engine that runs fully client-side, with no API call needed.",
    processLabel: "(03) DASHBOARD → STEPS → COACH → LEVELS",
    gallery: shots("ecopilot-ai", ["01 — Impact score + daily quests", "02 — Three steps to a greener you", "03 — AI coach insights", "04 — Levels: Seedling → Planet Guardian"], ["g-1", "g-2", "g-3", "g-4"]),
    system: {
      typeface: "Plus Jakarta Sans + Hanken Grotesk",
      tokens: "",
      components: "33",
      swatches: ["#14532D", "#16A34A", "#F0FDF4", "#0F172A"],
      line: "Light + dark themes · 33 components · documented a11y pass",
    },
    build: {
      file: "src/utils/recommendationEngine.ts",
      tags: ["React", "TypeScript", "Zustand", "Firebase", "Gemini", "Vitest"],
      code: `export function generateRecommendations(answers: AssessmentAnswers) {
  const recommendations: Recommendation[] = [];
  let savings = 0;
  let difficulty = 40; // base score

  if (answers.transportation === 'car') {
    recommendations.push({ title: "Carpool twice a week", impact: "high" });
    savings += 50;
  }`,
    },
    resultsTitle: "What shipped.",
    results: [
      { value: "11", suffix: "", label: "app screens, onboarding → simulator", bg: "#CBF542" },
      { value: "59", suffix: "", label: "unit + component tests (Vitest)", bg: "#BFE3FF" },
      { value: "4", suffix: " days", label: "from first commit to shipped", bg: "#FF9ED8" },
    ],
  },
  {
    slug: "neeti-mun",
    tone: "light",
    no: "07",
    name: "NEETI MUN",
    category: "Web",
    track: "dev",
    type: "Front-end",
    discipline: "Conference website",
    stack: "Next.js · TypeScript · Razorpay",
    year: "2026",
    bg: "#D9CCFF",
    shot: "#0B1B3F",
    kind: "browser",
    cover: img("neeti-mun", "cover"),
    live: "https://neetimun.vercel.app",
    repo: "https://github.com/Adii-45/NEETIMUN-Frontend",
    hook: "policy, power, perspective",
    summary: "The official NEETI MUN 2026 site: committees, events, dynamic registration and Razorpay payments.",
    role: "Front-end lead",
    timeline: "4 weeks",
    client: "NEETI MUN 2026 Secretariat",
    readTime: "4 MIN",
    overview:
      "The official site for NEETI MUN 2026, a Model UN conference. Delegates browse committees and events, fill in a registration form whose questions come from the backend, pay with Razorpay and download a receipt, all on a Next.js front-end talking to a Go API.",
    problem:
      "Registration ran on scattered forms and manual payment checks. There was no single place to explore committees, no confirmation trail, and a lot of back-and-forth with the secretariat.",
    goal:
      "A credible, premium conference site where a delegate goes from “what is this?” to registered and paid in one sitting, with the admin dashboard split out into its own app.",
    processLabel: "(03) PILLARS → COMMITTEES → ROADMAP → REGISTER",
    gallery: shots("neeti-mun", ["01 — The pillars of Neeti", "02 — Committees", "03 — Event roadmap", "04 — Registration CTA"], ["g-1", "g-2", "g-3", "g-4"]),
    system: {
      typeface: "Fraunces + Inter",
      tokens: "",
      components: "99",
      swatches: ["#0B1B3F", "#B8933A", "#FAF6EE", "#1F2937"],
      line: "Editorial serif system · navy, gold + parchment · 99 components",
    },
    build: {
      file: "src/lib/api/payments.ts",
      tags: ["Next.js 16", "TypeScript", "Razorpay", "Framer Motion", "Go API"],
      code: `export type VerifyPaymentPayload = {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
  registration: CommitteeSelectionPayload;
  answers: AnswerPayload;
};
// signature verified server-side before a seat is confirmed`,
    },
    resultsTitle: "What went live.",
    results: [
      { value: "11", suffix: "", label: "routes, events to policy pages", bg: "#CBF542" },
      { value: "5", suffix: "", label: "committees with deep-dive pages", bg: "#BFE3FF" },
      { value: "1", suffix: " flow", label: "register → pay → receipt, no emails", bg: "#FF9ED8" },
    ],
  },
  {
    slug: "macos-portfolio",
    tone: "dark",
    no: "03",
    name: "macOS Portfolio",
    category: "Dev",
    track: "dev",
    type: "Front-end",
    discipline: "Interactive portfolio",
    stack: "React · GSAP · Zustand",
    year: "2026",
    bg: "#BFE3FF",
    shot: "#3050FF",
    kind: "browser",
    cover: img("macos-portfolio", "cover"),
    live: "https://macos-portfolio-lake.vercel.app",
    repo: "https://github.com/Adii-45/macos_portfolio",
    hook: "a desktop in your browser",
    summary: "A portfolio that behaves like macOS: menu bar, magnifying dock and draggable app windows.",
    role: "Solo: design + front-end",
    timeline: "Ongoing since Jan 2026",
    client: "Personal",
    readTime: "3 MIN",
    overview:
      "A portfolio that behaves like macOS: a menu bar, a magnifying dock and draggable windows. Finder holds projects, Terminal lists skills, Safari has articles and Photos a gallery, plus a résumé viewer and a contact card.",
    problem: "Scroll-and-scan portfolios all blur together. I wanted one people would actually play with, and remember.",
    goal:
      "Native-feeling desktop interactions on the web (focus stacking, dock magnification, open and close animations) on a store where adding a new “app” is just a config change.",
    processLabel: "(03) DESKTOP → TERMINAL → SAFARI → PHOTOS",
    gallery: shots("macos-portfolio", ["01 — The desktop", "02 — Terminal: tech stack", "03 — Safari: the blog", "04 — Photos: gallery"]),
    system: {
      typeface: "Georama + Roboto Mono",
      tokens: "",
      components: "17",
      swatches: ["#1E2A78", "#4F46E5", "#F5F5F7", "#1C1C1E"],
      line: "macOS chrome · traffic lights, dock magnify, window z-stack",
    },
    build: {
      file: "src/store/windows.js",
      tags: ["React", "GSAP", "Zustand", "Immer", "Tailwind"],
      code: `export const useWindowStore = create(
  immer((set) => ({
    windows: WINDOW_CONFIG,
    nextZIndex: INITIAL_Z_INDEX + 1,
    openWindow: (key, data = null) =>
      set((state) => {
        const win = state.windows[key];
        win.isOpen = true;
        win.zIndex = state.nextZIndex++;
      }),
  }))
);`,
    },
    resultsTitle: "What's on the desktop.",
    results: [
      { value: "8", suffix: "", label: "window apps, Finder to Terminal", bg: "#CBF542" },
      { value: "6", suffix: "", label: "dock apps with GSAP magnification", bg: "#BFE3FF" },
      { value: "1", suffix: " line", label: "of config to add a new app", bg: "#FF9ED8" },
    ],
  },
  {
    slug: "olipop-parallax",
    tone: "dark",
    no: "02",
    name: "Olipop Parallax",
    category: "Motion",
    track: "dev",
    type: "Motion",
    discipline: "Scroll story",
    stack: "Next.js · Canvas · Tailwind",
    year: "2025",
    bg: "#FFDB57",
    shot: "#0A0A0A",
    kind: "wide",
    cover: img("olipop-parallax", "cover"),
    live: "https://olipop-soda.vercel.app",
    repo: "https://github.com/Adii-45/olipop-soda",
    hook: "scroll is the playhead",
    summary: "A cinematic, scroll-scrubbed product page: a 200-frame WebP sequence drawn to canvas, per flavour.",
    role: "Solo: front-end + motion",
    timeline: "1 week",
    client: "Concept build · not affiliated",
    readTime: "3 MIN",
    overview:
      "A cinematic single-page product site for a functional soda. A 200-frame WebP sequence is drawn to a canvas and scrubbed by scroll, Apple-style, and each flavour (Cherry, Grape, Lemon) swaps in its own sequence, copy and theme colour.",
    problem:
      "Video heroes can't be scrubbed smoothly, and big image sequences kill first load. The trick is making 600 frames feel instant.",
    goal:
      "Become interactive after 30 frames, lazy-load the rest, fall back to the nearest loaded frame, and keep scrubbing smooth in both directions.",
    processLabel: "(03) STORY → BENEFITS → NUTRITION → REVIEWS",
    gallery: shots("olipop-parallax", ["01 — A new kind of soda", "02 — Good for your gut", "03 — Nutrition facts", "04 — Reviews carousel"], ["g-1", "g-2", "g-3", "g-4"]),
    system: {
      typeface: "Inter",
      tokens: "",
      components: "50",
      swatches: ["#0A0A0A", "#EF4444", "#8B5CF6", "#FACC15"],
      line: "Per-flavour theme colour swapped through one CSS variable",
    },
    build: {
      file: "src/components/webp-sequence.tsx",
      tags: ["Next.js", "TypeScript", "Canvas", "Tailwind"],
      code: `const frameIndex = Math.max(0, Math.min(
  variant.frameCount - 1,
  Math.floor(progress * variant.frameCount)
));
let frameToDraw = frameIndex;
// fall back to the last loaded frame if this one isn't ready
while (!imagesRef.current[frameToDraw]?.complete && frameToDraw > 0) {
  frameToDraw--;
}`,
    },
    resultsTitle: "Under the hood.",
    results: [
      { value: "200", suffix: "", label: "frames per flavour, scrubbed by scroll", bg: "#CBF542" },
      { value: "3", suffix: "", label: "flavours, each with its own sequence + theme", bg: "#BFE3FF" },
      { value: "30", suffix: "", label: "frames preloaded before it's interactive", bg: "#FF9ED8" },
    ],
  },
];

/**
 * All projects. Order matters for the home page (first 4 `featured`),
 * so MemoraX sits in the old dev slot between the design projects.
 */
export const projects: Project[] = [designProjects[0], designProjects[1], devProjects[0], ...designProjects.slice(2), ...devProjects.slice(1)];

/** Newest first: by year, then by number. */
export const byNewest = (a: Project, b: Project) => Number(b.year) - Number(a.year) || Number(b.no) - Number(a.no);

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
    blurb: "Full-stack, AI + front-end builds",
    tagline: "ships in React",
    meta: "FULL-STACK · AI · FRONT-END · MOTION",
    types: ["Full-stack", "AI", "Front-end", "Motion"],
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
