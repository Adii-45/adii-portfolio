// Regenerates src/content/opensource.generated.json from public GitHub data.
// Run with `npm run update:oss`. GITHUB_TOKEN is optional and only raises the rate limit.
import { writeFile } from "node:fs/promises";

const AUTHOR = "Adii-45";
const OUT = new URL("../src/content/opensource.generated.json", import.meta.url);

async function search(query) {
  const items = [];
  for (let page = 1; ; page++) {
    // is:public keeps private work off the site even when the token can see it.
    const q = encodeURIComponent(`author:${AUTHOR} is:public ${query}`);
    const res = await fetch(`https://api.github.com/search/issues?q=${q}&per_page=100&page=${page}`, {
      headers: {
        accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN && { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
      },
    });
    if (!res.ok) throw new Error(`GitHub search failed: ${res.status} ${await res.text()}`);
    const data = await res.json();
    // A partial answer would silently lower the numbers on the site.
    if (data.incomplete_results) throw new Error("GitHub returned incomplete results, try again later");
    items.push(...data.items);
    if (items.length >= data.total_count) return items;
    if (data.items.length === 0) throw new Error("GitHub stopped paging before all results arrived");
  }
}

const fullName = (item) => item.repository_url.split("/repos/")[1];

const external = await search(`is:pr -user:${AUTHOR}`);
const issues = await search("is:issue org:open-telemetry");

const merged = external.filter((p) => p.pull_request.merged_at);
if (merged.length === 0) throw new Error("No merged pull requests found, keeping the existing data");

const isOtel = (p) => fullName(p).startsWith("open-telemetry/");
const otelMerged = merged.filter(isOtel);

const perRepo = {};
for (const p of otelMerged) perRepo[fullName(p)] = (perRepo[fullName(p)] ?? 0) + 1;

const otelPrs = external
  .filter((p) => isOtel(p) && (p.pull_request.merged_at || p.state === "open"))
  .map((p) => ({
    date: (p.pull_request.merged_at ?? p.created_at).slice(0, 10),
    repo: fullName(p).split("/")[1],
    number: p.number,
    title: p.title,
    status: p.pull_request.merged_at ? "merged" : "open",
    url: p.html_url,
  }))
  .sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number);

const data = {
  merged: merged.length,
  repositories: new Set(external.map(fullName)).size,
  otel: {
    merged: otelMerged.length,
    issues: issues.length,
    repos: Object.entries(perRepo)
      .map(([name, n]) => ({ name: name.split("/")[1], n }))
      .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name)),
    prs: otelPrs,
  },
};

await writeFile(OUT, `${JSON.stringify(data, null, 2)}\n`);
console.log(`merged ${data.merged}, repositories ${data.repositories}, otel merged ${data.otel.merged}, otel issues ${data.otel.issues}`);
