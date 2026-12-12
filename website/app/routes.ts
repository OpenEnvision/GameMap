import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { pages, detailRoutes, systemRoutes } from "../content/site";
// With ssr:false every server-loaded route requires generated prerender targets.
// The database working preview prepares its routes in its own content directory.
const routesFile = join(
  process.env.CATALOG_CONTENT_DIRECTORY || "website/.content",
  "routes.json",
);
const generatedRoutes: string[] = existsSync(routesFile)
  ? JSON.parse(readFileSync(routesFile, "utf8"))
  : [];
const availableDetails = detailRoutes.filter(
  (page) =>
    page.id !== "threejs-game-detail" ||
    generatedRoutes.some(
      (path) =>
        path.startsWith(page.path.split(":")[0]) &&
        path !== page.path.split(":")[0],
    ),
);
const path = (value: string) => value.replace(/^\/|\/$/g, "");
export default [
  ...Object.entries(pages).map(([id, page]) =>
    page.path === "/"
      ? index(page.module, { id })
      : route(path(page.path), page.module, { id }),
  ),
  ...availableDetails.map((page) =>
    route(path(page.path), page.module, { id: page.id }),
  ),
  ...Object.entries(pages).map(([id, page]) =>
    route("zh/" + path(page.path), page.module, { id: `zh-${id}` }),
  ),
  ...availableDetails.map((page) =>
    route("zh/" + path(page.path), page.module, { id: `zh-${page.id}` }),
  ),
  ...systemRoutes.map((page) =>
    route("zh/" + path(page.path), page.module, { id: `zh-${page.id}` }),
  ),
  ...systemRoutes.map((page) =>
    route(path(page.path), page.module, { id: page.id }),
  ),
] satisfies RouteConfig;
