/**
 * ─────────────────────────────────────────────────────────────
 *  OPEN SOURCE — public GitHub activity for @Adii-45.
 *  Totals and OpenTelemetry PRs come from opensource.generated.json,
 *  refreshed daily by .github/workflows/update-oss-data.yml
 *  (or `npm run update:oss`). Don't edit that file by hand.
 *  Everything written here, including non-OpenTelemetry PRs, is manual.
 *  Nothing is fetched at runtime.
 * ─────────────────────────────────────────────────────────────
 */
import data from "./opensource.generated.json";

const EXPLORER_REPO = "opentelemetry-ecosystem-explorer";
/** "opentelemetry-collector" → "collector"; the demo keeps its full name. */
const shortRepo = (name: string) => (name === "opentelemetry-demo" ? name : name.replace(/^opentelemetry-/, ""));

export const github = {
  handle: "Adii-45",
  profile: "https://github.com/Adii-45",
  /** all of your merged PRs on GitHub search */
  allPrs: "https://github.com/pulls?q=is%3Apr+author%3AAdii-45+is%3Amerged+-user%3AAdii-45",
  since: "OCT '25",
};

export const ossStats = [
  { label: "MERGED PRS", value: String(data.merged), bg: "#FFFFFF" },
  { label: "IN OPENTELEMETRY", value: String(data.otel.merged), bg: "#CBF542" },
  { label: "REPOSITORIES", value: String(data.repositories), bg: "#BFE3FF" },
  { label: "ISSUES OPENED IN OTEL", value: String(data.otel.issues), bg: "#FF9ED8" },
];

export const otel = {
  since: "JUN '26",
  merged: String(data.otel.merged),
  inExplorer: String(data.otel.repos.find((r) => r.name === EXPLORER_REPO)?.n ?? 0),
  repos: String(data.otel.repos.length),
  roles: ["Member · open-telemetry org", "Approver + triager · ecosystem-explorer"],
  blurb:
    "Most of my open source time goes to the ecosystem explorer, the site that maps every OpenTelemetry instrumentation, Collector component and semantic convention.",
  explorer: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer",
};

const ee = (n: number) => ({ n, url: `https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/${n}` });

export const workstreams = [
  {
    kicker: "ECOSYSTEM-EXPLORER · 6 PRS",
    title: "Python, end to end",
    body: "Registry schema, an instrumentation watcher, nightly update workflow, the db-builder pipeline and the frontend catalogue.",
    bg: "#CBF542",
    prs: [ee(1067), ee(1099), ee(1205), ee(1411), ee(1442)],
  },
  {
    kicker: "ECOSYSTEM-EXPLORER · 7 PRS",
    title: "Collector pages",
    body: "Feature gates, internal telemetry comparison, signal badges, stability + signal filters and distribution info.",
    bg: "#BFE3FF",
    prs: [ee(813), ee(821), ee(948), ee(1092)],
  },
  {
    kicker: "ECOSYSTEM-EXPLORER · 2 PRS",
    title: "Semconv timeline",
    body: "Formalised the accepted-history contract and automated timeline updates for semantic conventions.",
    bg: "#FF9ED8",
    prs: [ee(1215), ee(1257)],
  },
  {
    kicker: "ECOSYSTEM-EXPLORER · DESIGN",
    title: "Theming + UX",
    body: "Light-mode visual hierarchy, a theme toggle and clearer instrumentation toggles in the config builder.",
    bg: "#FFDB57",
    prs: [ee(701), ee(709), ee(712)],
  },
];

export const otherOtelRepos = data.otel.repos
  .filter((r) => r.name !== EXPLORER_REPO)
  .map((r) => ({
    // "browser" alone is too vague for a chip
    name: r.name === "opentelemetry-browser" ? r.name : shortRepo(r.name),
    n: r.n,
    url: `https://github.com/open-telemetry/${r.name}/pulls?q=author%3A${github.handle}`,
  }));

export type PrOrg = "OpenTelemetry" | "Apicurio" | "Kubernetes" | "OpenEverest" | "More";
export type Pr = { date: string; org: PrOrg; repo: string; number: number; title: string; status: "merged" | "open"; url: string };

export const prFilters = ["All", "OpenTelemetry", "Apicurio", "Kubernetes", "OpenEverest", "More"] as const;

/** Hand-maintained: PRs outside OpenTelemetry (date = merged, or opened if still open). */
const manualPrs: Pr[] = [
  { date: "2026-09-03", org: "More", repo: "krkn-operator-console", number: 108, title: "fix: harden API error handling", status: "open", url: "https://github.com/krkn-chaos/krkn-operator-console/pull/108" },
  { date: "2026-08-16", org: "More", repo: "dashboard", number: 376, title: "fix: validate required containers in Job task templates", status: "open", url: "https://github.com/volcano-sh/dashboard/pull/376" },
  { date: "2026-08-16", org: "More", repo: "dashboard", number: 373, title: "fix: preserve container identity when editing pod manifests", status: "open", url: "https://github.com/volcano-sh/dashboard/pull/373" },
  { date: "2026-08-13", org: "More", repo: "dashboard", number: 350, title: "fix: reject malformed queue resource quantities", status: "open", url: "https://github.com/volcano-sh/dashboard/pull/350" },
  { date: "2026-08-16", org: "OpenEverest", repo: "openeverest", number: 2913, title: "fix: remove duplicate enum markers from DeletionPolicy fields", status: "merged", url: "https://github.com/openeverest/openeverest/pull/2913" },
  { date: "2026-08-11", org: "OpenEverest", repo: "openeverest", number: 2895, title: "fix: remove obsolete uninstall environment detection", status: "open", url: "https://github.com/openeverest/openeverest/pull/2895" },
  { date: "2026-08-11", org: "OpenEverest", repo: "openeverest", number: 2892, title: "fix: remove obsolete uninstall environment detection", status: "open", url: "https://github.com/openeverest/openeverest/pull/2892" },
  { date: "2026-08-10", org: "More", repo: "dashboard", number: 334, title: "fix: preserve extended resource fields when editing queues", status: "open", url: "https://github.com/volcano-sh/dashboard/pull/334" },
  { date: "2026-08-09", org: "OpenEverest", repo: "openeverest", number: 2818, title: "docs: fix stale extension CLI help examples", status: "merged", url: "https://github.com/openeverest/openeverest/pull/2818" },
  { date: "2026-08-14", org: "Apicurio", repo: "apicurio-registry", number: 9370, title: "fix(rest): normalize pagination parameters in v2 REST endpoints", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/9370" },
  { date: "2026-08-07", org: "Apicurio", repo: "apicurio-registry", number: 9191, title: "fix(rest): clamp pagination parameters for public agents", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/9191" },
  { date: "2026-08-03", org: "Apicurio", repo: "apicurio-registry", number: 9112, title: "fix(ui): use page size for pagination requests", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/9112" },
  { date: "2026-08-03", org: "OpenEverest", repo: "openeverest", number: 2667, title: "[v2] Validate Backup/Restore resource references at the API layer on create", status: "merged", url: "https://github.com/openeverest/openeverest/pull/2667" },
  { date: "2026-07-31", org: "Apicurio", repo: "apicurio-registry", number: 9013, title: "fix(ui): preserve page context on rule action failures", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/9013" },
  { date: "2026-07-29", org: "Apicurio", repo: "apicurio-registry", number: 8936, title: "fix(ui): use route matching for active tab selection", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/8936" },
  { date: "2026-07-29", org: "More", repo: "podman.io", number: 517, title: "fix: add accessible labels to icon-only carousel navigation buttons", status: "merged", url: "https://github.com/podman-container-tools/podman.io/pull/517" },
  { date: "2026-07-27", org: "Apicurio", repo: "apicurio-registry", number: 8876, title: "fix(ui): guard direct navigation to /agents when Agents feature is disabled", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/8876" },
  { date: "2026-07-10", org: "Kubernetes", repo: "headlamp", number: 6466, title: "frontend: ConfigMap: Base64 decode/encode binaryData in the details editor", status: "open", url: "https://github.com/kubernetes-sigs/headlamp/pull/6466" },
  { date: "2026-07-06", org: "Kubernetes", repo: "headlamp", number: 6345, title: "frontend: hooks: Fix stale WebSocket watch on same-kind resource navigation", status: "merged", url: "https://github.com/kubernetes-sigs/headlamp/pull/6345" },
  { date: "2026-06-30", org: "Kubernetes", repo: "headlamp", number: 6280, title: "frontend: Tabs: Fix incorrect initial tab highlight when using defaultIndex", status: "open", url: "https://github.com/kubernetes-sigs/headlamp/pull/6280" },
  { date: "2026-07-01", org: "Kubernetes", repo: "headlamp", number: 6251, title: "frontend: NavigationTabs: Fix active tab index when sidebar items are hidden", status: "merged", url: "https://github.com/kubernetes-sigs/headlamp/pull/6251" },
  { date: "2026-06-26", org: "Kubernetes", repo: "headlamp", number: 6171, title: "frontend: LogsButton: Activity tab title for workload logs is not localized", status: "merged", url: "https://github.com/kubernetes-sigs/headlamp/pull/6171" },
  { date: "2026-06-14", org: "More", repo: "educational-game", number: 133, title: "docs: add HOW_TO_PLAY guide and reference it from README", status: "open", url: "https://github.com/knative-extensions/educational-game/pull/133" },
];

const otelPrs: Pr[] = data.otel.prs.map((p) => ({
  ...p,
  org: "OpenTelemetry",
  repo: shortRepo(p.repo),
  status: p.status === "merged" ? "merged" : "open",
}));

/** Merged + open PRs in org repos, newest first. */
export const prs: Pr[] = [...otelPrs, ...manualPrs].sort((a, b) => b.date.localeCompare(a.date));

/** "feat(scope): do thing" / "[chore] Do thing" → "Do thing" */
export const cleanTitle = (t: string) => {
  const s = t.replace(/^\[[^\]]+\]\s*/, "").replace(/^\w+(\([^)]*\))?!?:\s*/, "");
  return s.charAt(0).toUpperCase() + s.slice(1);
};

/** Three picked for the home page. */
export const homePrs = (
  [
    [1411, "Python instrumentation pipeline"],
    [1257, "Automated semconv timeline updates"],
    [3869, "PII emission flag + layered redaction"],
  ] as const
).map(([n, label]) => ({ ...prs.find((p) => p.number === n)!, label }));

export const summerOfBitcoin = {
  label: "SUMMER OF BITCOIN · DESIGN TRACK",
  title: "Designing for Bitcoin",
  body: "Contributed design work to two orgs in the design track.",
  orgs: [
    { label: "Flotilla", bg: "#FFFFFF", rot: -3 },
    { label: "Bitcoin Design", bg: "#FF6A2B", rot: 4 },
  ],
};

export const programs = [
  { label: "GSoC", bg: "#FFFFFF", rot: -6 },
  { label: "GSSoC", bg: "#CBF542", rot: 4 },
  { label: "SSoC", bg: "#FF9ED8", rot: -2 },
  { label: "ESoC", bg: "#FFDB57", rot: 6 },
  { label: "Hacktoberfest", bg: "#FF6A2B", rot: -4 },
  { label: "Open Source Connect Global", bg: "#D9CCFF", rot: 2 },
];
