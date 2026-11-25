/**
 * ─────────────────────────────────────────────────────────────
 *  OPEN SOURCE — snapshot of public GitHub activity for @Adii-45
 *  (taken 25 Nov 2026). Refresh the numbers + list from GitHub
 *  whenever you like; nothing here is fetched at runtime.
 * ─────────────────────────────────────────────────────────────
 */

export const github = {
  handle: "Adii-45",
  profile: "https://github.com/Adii-45",
  /** all of your merged PRs on GitHub search */
  allPrs: "https://github.com/pulls?q=is%3Apr+author%3AAdii-45+is%3Amerged+-user%3AAdii-45",
  since: "OCT '25",
};

export const ossStats = [
  { label: "MERGED PRS", value: "76", bg: "#FFFFFF" },
  { label: "IN OPENTELEMETRY", value: "44", bg: "#CBF542" },
  { label: "REPOSITORIES", value: "23", bg: "#BFE3FF" },
  { label: "ISSUES OPENED IN OTEL", value: "18", bg: "#FF9ED8" },
];

export const otel = {
  since: "JUN '26",
  merged: "44",
  inExplorer: "35",
  repos: "6",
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

export const otherOtelRepos = [
  { name: "opentelemetry-demo", n: 3, url: "https://github.com/open-telemetry/opentelemetry-demo/pulls?q=author%3AAdii-45" },
  { name: "collector-contrib", n: 3, url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pulls?q=author%3AAdii-45" },
  { name: "collector", n: 1, url: "https://github.com/open-telemetry/opentelemetry-collector/pulls?q=author%3AAdii-45" },
  { name: "python-contrib", n: 1, url: "https://github.com/open-telemetry/opentelemetry-python-contrib/pulls?q=author%3AAdii-45" },
  { name: "opentelemetry-browser", n: 1, url: "https://github.com/open-telemetry/opentelemetry-browser/pulls?q=author%3AAdii-45" },
];

export type PrOrg = "OpenTelemetry" | "Apicurio" | "Kubernetes" | "OpenEverest" | "More";
export type Pr = { date: string; org: PrOrg; repo: string; number: number; title: string; status: "merged" | "open"; url: string };

export const prFilters = ["All", "OpenTelemetry", "Apicurio", "Kubernetes", "OpenEverest", "More"] as const;

/** Merged + open PRs in org repos, newest first (date = merged, or opened if still open). */
export const prs: Pr[] = [
  { date: "2026-11-23", org: "OpenTelemetry", repo: "python-contrib", number: 5370, title: "Fix malformed Homepage URL in click, asyncclick and threading instrumentation", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-python-contrib/pull/5370" },
  { date: "2026-11-22", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1442, title: "feat(frontend): add Python instrumentation catalogue (LegacyApp and V1App)", status: "open", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1442" },
  { date: "2026-11-19", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1411, title: "feat(db-builder): add Python instrumentation pipeline", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1411" },
  { date: "2026-10-21", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1257, title: "feat(semantic-conventions): automate timeline updates", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1257" },
  { date: "2026-10-09", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1215, title: "feat(semantic-conventions): formalize accepted history contract", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1215" },
  { date: "2026-10-01", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1210, title: "docs(python): update instrumentation registry documentation", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1210" },
  { date: "2026-10-01", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1205, title: "feat(python): add nightly registry update workflow", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1205" },
  { date: "2026-09-28", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1185, title: "fix(configuration): respect theme in YAML preview", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1185" },
  { date: "2026-11-09", org: "OpenTelemetry", repo: "collector-contrib", number: 51268, title: "fix(processor/rollingspanlatencyprocessor): add missing display name", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/51268" },
  { date: "2026-09-28", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1099, title: "feat(python): add instrumentation watcher", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1099" },
  { date: "2026-09-20", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1092, title: "feat(collector): add internal telemetry comparison", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1092" },
  { date: "2026-09-08", org: "OpenTelemetry", repo: "collector-contrib", number: 50784, title: "[chore] Add display name to Signing Processor", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/50784" },
  { date: "2026-09-07", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1067, title: "docs: define Python instrumentation registry schema", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1067" },
  { date: "2026-09-03", org: "More", repo: "krkn-operator-console", number: 108, title: "fix: harden API error handling", status: "open", url: "https://github.com/krkn-chaos/krkn-operator-console/pull/108" },
  { date: "2026-09-02", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1057, title: "Update eslint-plugin-react-refresh to v0.5.5 and fix lint issues", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1057" },
  { date: "2026-09-02", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1050, title: "docs: add Python instrumentation metadata audit", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1050" },
  { date: "2026-08-27", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1024, title: "fix: respect selected version in source code link", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1024" },
  { date: "2026-08-25", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1020, title: "feat: split nightly registry update by ecosystem", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1020" },
  { date: "2026-08-24", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 1018, title: "feat: extract reusable registry sync workflow", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/1018" },
  { date: "2026-09-16", org: "OpenTelemetry", repo: "opentelemetry-demo", number: 3869, title: "feat: add PII emission flag and layered redaction", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-demo/pull/3869" },
  { date: "2026-08-20", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 993, title: "fix: filter non-component packages by status class", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/993" },
  { date: "2026-08-16", org: "More", repo: "dashboard", number: 376, title: "fix: validate required containers in Job task templates", status: "open", url: "https://github.com/volcano-sh/dashboard/pull/376" },
  { date: "2026-08-16", org: "More", repo: "dashboard", number: 373, title: "fix: preserve container identity when editing pod manifests", status: "open", url: "https://github.com/volcano-sh/dashboard/pull/373" },
  { date: "2026-08-13", org: "More", repo: "dashboard", number: 350, title: "fix: reject malformed queue resource quantities", status: "open", url: "https://github.com/volcano-sh/dashboard/pull/350" },
  { date: "2026-08-16", org: "OpenEverest", repo: "openeverest", number: 2913, title: "fix: remove duplicate enum markers from DeletionPolicy fields", status: "merged", url: "https://github.com/openeverest/openeverest/pull/2913" },
  { date: "2026-08-11", org: "OpenEverest", repo: "openeverest", number: 2895, title: "fix: remove obsolete uninstall environment detection", status: "open", url: "https://github.com/openeverest/openeverest/pull/2895" },
  { date: "2026-08-11", org: "OpenEverest", repo: "openeverest", number: 2892, title: "fix: remove obsolete uninstall environment detection", status: "open", url: "https://github.com/openeverest/openeverest/pull/2892" },
  { date: "2026-08-10", org: "More", repo: "dashboard", number: 334, title: "fix: preserve extended resource fields when editing queues", status: "open", url: "https://github.com/volcano-sh/dashboard/pull/334" },
  { date: "2026-08-09", org: "OpenEverest", repo: "openeverest", number: 2818, title: "docs: fix stale extension CLI help examples", status: "merged", url: "https://github.com/openeverest/openeverest/pull/2818" },
  { date: "2026-08-14", org: "Apicurio", repo: "apicurio-registry", number: 9370, title: "fix(rest): normalize pagination parameters in v2 REST endpoints", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/9370" },
  { date: "2026-08-10", org: "OpenTelemetry", repo: "collector", number: 15743, title: "[chore] Add missing display_name for queuebatchprocessor", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-collector/pull/15743" },
  { date: "2026-08-10", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 948, title: "feat(collector): add feature gates to collector detail page", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/948" },
  { date: "2026-08-07", org: "Apicurio", repo: "apicurio-registry", number: 9191, title: "fix(rest): clamp pagination parameters for public agents", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/9191" },
  { date: "2026-08-03", org: "Apicurio", repo: "apicurio-registry", number: 9112, title: "fix(ui): use page size for pagination requests", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/9112" },
  { date: "2026-08-01", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 925, title: "fix(collector): improve distribution information on the collector detail page", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/925" },
  { date: "2026-08-03", org: "OpenEverest", repo: "openeverest", number: 2667, title: "[v2] Validate Backup/Restore resource references at the API layer on create", status: "merged", url: "https://github.com/openeverest/openeverest/pull/2667" },
  { date: "2026-07-31", org: "Apicurio", repo: "apicurio-registry", number: 9013, title: "fix(ui): preserve page context on rule action failures", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/9013" },
  { date: "2026-07-29", org: "Apicurio", repo: "apicurio-registry", number: 8936, title: "fix(ui): use route matching for active tab selection", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/8936" },
  { date: "2026-07-29", org: "More", repo: "podman.io", number: 517, title: "fix: add accessible labels to icon-only carousel navigation buttons", status: "merged", url: "https://github.com/podman-container-tools/podman.io/pull/517" },
  { date: "2026-07-27", org: "Apicurio", repo: "apicurio-registry", number: 8876, title: "fix(ui): guard direct navigation to /agents when Agents feature is disabled", status: "merged", url: "https://github.com/Apicurio/apicurio-registry/pull/8876" },
  { date: "2026-07-23", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 879, title: "feat(java-agent): add status filter for release comparison", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/879" },
  { date: "2026-09-03", org: "OpenTelemetry", repo: "opentelemetry-demo", number: 3739, title: "fix(frontend): return structured checkout errors for payment failures", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-demo/pull/3739" },
  { date: "2026-07-20", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 836, title: "fix(i18n): localize Java Agent instrumentation list strings", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/836" },
  { date: "2026-07-17", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 827, title: "docs: add Collector upstream metadata contributor guide", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/827" },
  { date: "2026-07-20", org: "OpenTelemetry", repo: "collector-contrib", number: 49722, title: "[chore] Add display names for missing collector components", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/49722" },
  { date: "2026-07-16", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 821, title: "Add Stability Level and Telemetry Signal filters to the Collector Components page", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/821" },
  { date: "2026-07-15", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 813, title: "feat(collector): add telemetry signal badges to Collector cards", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/813" },
  { date: "2026-07-14", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 807, title: "fix(telemetry): prevent stale when condition in comparison results", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/807" },
  { date: "2026-07-10", org: "Kubernetes", repo: "headlamp", number: 6466, title: "frontend: ConfigMap: Base64 decode/encode binaryData in the details editor", status: "open", url: "https://github.com/kubernetes-sigs/headlamp/pull/6466" },
  { date: "2026-08-20", org: "OpenTelemetry", repo: "opentelemetry-demo", number: 3662, title: "feat(collector): add data redaction and deletion example", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-demo/pull/3662" },
  { date: "2026-09-18", org: "OpenTelemetry", repo: "browser", number: 343, title: "docs: add dedicated session management guide", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-browser/pull/343" },
  { date: "2026-07-09", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 782, title: "fix(collector): prevent infinite loading on Collector detail page", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/782" },
  { date: "2026-07-10", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 770, title: "fix(collector): localize Collector landing page content", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/770" },
  { date: "2026-07-06", org: "Kubernetes", repo: "headlamp", number: 6345, title: "frontend: hooks: Fix stale WebSocket watch on same-kind resource navigation", status: "merged", url: "https://github.com/kubernetes-sigs/headlamp/pull/6345" },
  { date: "2026-07-02", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 766, title: "fix(javaagent): prevent false \"No README found\" flash on initial render", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/766" },
  { date: "2026-07-02", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 756, title: "feat(about): add ecosystem coverage statistics", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/756" },
  { date: "2026-06-30", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 755, title: "fix(workflows): add js instrumentation watcher to nightly registry update", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/755" },
  { date: "2026-06-30", org: "Kubernetes", repo: "headlamp", number: 6280, title: "frontend: Tabs: Fix incorrect initial tab highlight when using defaultIndex", status: "open", url: "https://github.com/kubernetes-sigs/headlamp/pull/6280" },
  { date: "2026-06-30", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 748, title: "fix(java-agent): add telemetry when-condition corrections", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/748" },
  { date: "2026-07-01", org: "Kubernetes", repo: "headlamp", number: 6251, title: "frontend: NavigationTabs: Fix active tab index when sidebar items are hidden", status: "merged", url: "https://github.com/kubernetes-sigs/headlamp/pull/6251" },
  { date: "2026-06-28", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 735, title: "fix(java-agent): collapse cross-condition telemetry moves into a single changed entry", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/735" },
  { date: "2026-06-25", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 728, title: "fix(telemetry): prevent inverted comparison results for oldest version", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/728" },
  { date: "2026-06-26", org: "Kubernetes", repo: "headlamp", number: 6171, title: "frontend: LogsButton: Activity tab title for workload logs is not localized", status: "merged", url: "https://github.com/kubernetes-sigs/headlamp/pull/6171" },
  { date: "2026-06-22", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 723, title: "fix: use route parameter as telemetry comparison identifier", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/723" },
  { date: "2026-06-23", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 712, title: "fix(config-builder): Improve instrumentation toggle UX and state clarity", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/712" },
  { date: "2026-06-18", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 709, title: "feat(explorer): add theme toggle to current Explorer experience", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/709" },
  { date: "2026-06-18", org: "OpenTelemetry", repo: "ecosystem-explorer", number: 701, title: "Improve light mode visual hierarchy and UI consistency across the Explorer", status: "merged", url: "https://github.com/open-telemetry/opentelemetry-ecosystem-explorer/pull/701" },
  { date: "2026-06-14", org: "More", repo: "educational-game", number: 133, title: "docs: add HOW_TO_PLAY guide and reference it from README", status: "open", url: "https://github.com/knative-extensions/educational-game/pull/133" },
];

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
