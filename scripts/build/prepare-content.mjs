import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { loadContent } from "../lib/content.mjs";
import { root } from "../lib/documents.mjs";
import { writeIfChanged } from "../lib/files.mjs";

// Both route discovery and prerendering read this inventory.
const contentRoot = resolve(
  root,
  process.env.CATALOG_CONTENT_DIRECTORY || "website/.content",
);
const { registry, staticPagePaths } = await loadContent(
  process.env.PAGES_BASE_PATH,
);
const routes = staticPagePaths(registry);
await mkdir(contentRoot, { recursive: true });
await writeIfChanged(
  resolve(contentRoot, "routes.json"),
  JSON.stringify(routes, null, 2) + "\n",
);
console.log(`Prepared ${routes.length} static routes.`);
