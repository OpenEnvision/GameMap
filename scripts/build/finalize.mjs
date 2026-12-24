import { readFile, writeFile, cp, rename, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { gzipSync } from "node:zlib";
import { loadContent, contentDigest } from "../lib/content.mjs";
import { staticMissingPages } from "../lib/missing-page.mjs";

const base = (
  "/" +
  (process.env.PAGES_BASE_PATH || "").split("/").filter(Boolean).join("/") +
  "/"
).replace(/\/+/g, "/");
const context = await loadContent(base);
const { registry, documents: docs, sources } = context;
const pages = context
  .staticPagePaths(registry)
  .map((path) => path.replace(/^\//, ""));
const records = context.contentManifest(registry);
let commit = context.siteSource?.gitCommit?.slice(0, 8) || "source-archive";
if (!context.siteSource)
  try {
    commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], {
      encoding: "utf8",
    }).trim();
  } catch {}
const builtAt = new Date().toISOString();
await rm("dist", { recursive: true, force: true });
// The client output is disposable. Move it into place to avoid keeping
// two copies of every screenshot, media file and prerendered page.
try {
  await rename(".build/website/client", "dist");
} catch (error) {
  if (error.code !== "EXDEV") throw error;
  await cp(".build/website/client", "dist", { recursive: true });
}
// Prerendered routes include basename on disk, while Vite's assets do not.
// Pages mounts dist/ at that base already, so flatten only the route directory.
if (base !== "/") {
  const directory = "dist/" + base.split("/").filter(Boolean).join("/");
  await cp(directory, "dist", { recursive: true });
  await rm(directory, { recursive: true, force: true });
}
const missingPages = await staticMissingPages(
  base,
  registry.all("paper").map(({ id }) => id),
);
await Promise.all([
  writeFile("dist/404.html", missingPages.en),
  writeFile("dist/404/index.html", missingPages.en),
  writeFile("dist/zh/404/index.html", missingPages.zh),
]);
await rm("dist/__spa-fallback.html", { force: true });
await writeFile(
  "dist/site-manifest.json",
  JSON.stringify(
    {
      base,
      pages,
      commit,
      builtAt,
      source: context.siteSource || { mode: "git" },
      docs: docs.map(({ slug, title }) => ({ slug, title })),
    },
    null,
    2,
  ) + "\n",
);
await writeFile(
  "dist/content-manifest.json",
  JSON.stringify({
    version: 1,
    source: context.siteSource || { mode: "git" },
    sourceDigest: contentDigest({ sources, documents: docs }),
    localizationDigest: contentDigest(context.localizationSnapshot),
    locales: context.locales,
    contentDigest: contentDigest(records),
    counts: Object.fromEntries(
      Object.entries(Object.groupBy(records, (record) => record.kind)).map(
        ([kind, entries]) => [kind, entries.length],
      ),
    ),
    totalRecords: records.length,
    recordings: sources.recordings.map((recording) => ({
      id: recording.id,
      originalUrl: recording.originalUrl,
      views: recording.views.map((view) => view.id),
    })),
    records,
  }) + "\n",
);
const ratableKinds = new Set([
  "example",
  "foundation",
  "threejs-game",
  "repository-research",
]);
await writeFile(
  "dist/community-games.json",
  JSON.stringify(
    records
      .filter((record) => ratableKinds.has(record.kind))
      .map((record) => ({
        key: record.key,
        payload: { title: record.title, url: record.url },
      })),
  ) + "\n",
);
// Carry upstream license notices alongside distributed JavaScript and fonts.
const lock = JSON.parse(await readFile("package-lock.json", "utf8"));
const notices = [
  "GameMap — third-party dependency notices\n\nOriginal projects retain their respective licenses.",
];
for (const [directory, dependency] of Object.entries(lock.packages)) {
  if (!directory.startsWith("node_modules/") || dependency.dev) continue;
  for (const filename of [
    "LICENSE",
    "LICENSE.md",
    "LICENSE.txt",
    "license",
    "license.md",
    "LICENCE",
    "COPYING",
  ]) {
    try {
      const text = await readFile(directory + "/" + filename, "utf8");
      notices.push(
        `\n${"=".repeat(72)}\n${directory.slice("node_modules/".length)} ${dependency.version || ""}\n${text}`,
      );
      break;
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
}
await writeFile("dist/THIRD-PARTY-NOTICES.txt", notices.join("\n"));
const searchBytes = await readFile("dist/search-quick-index.json");
console.log(
  `Quick search index: ${searchBytes.length} bytes, ${gzipSync(searchBytes).length} bytes gzip.`,
);
const site = context.siteOrigin;
const gameRedirects = new Set(
  registry.entries
    .filter((entry) => registry.gameRedirectFor(entry))
    .flatMap((entry) => [
      entry.url,
      ...(entry.kind === "threejs-game"
        ? [`${context.pages.threejsGames.path}${encodeURIComponent(entry.id)}/`]
        : []),
    ])
    .flatMap((url) => [url, context.localizedPath(url, "zh")])
    .map((path) => path.slice(1)),
);
const sitemapExcluded = new Set([
  "zh/404/",
  "account/",
  "zh/account/",
  "submit/",
  "zh/submit/",
  "threejs-games/",
  "zh/threejs-games/",
]);
const isSitemapExcluded = (path) =>
  sitemapExcluded.has(path) ||
  /^(?:zh\/)?threejs-games\//.test(path) ||
  gameRedirects.has(path);
const xmlEscape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages
    .filter((path) => !isSitemapExcluded(path))
    .map(
      (path) => `<url><loc>${xmlEscape(`${site}${base}${path}`)}</loc></url>`,
    )
    .join("")}</urlset>\n`,
);
await writeFile(
  "dist/robots.txt",
  `User-agent: *\nAllow: ${base}\nSitemap: ${site}${base}sitemap.xml\n`,
);
console.log(
  `Static site ready: ${pages.length} pages, search index, and missing-link redirects. Only dist/ is published.`,
);
