import resourceRedirects from "./resource-redirects.json";
import { url } from "./site";

const resourceReplacements = new Map(Object.entries(resourceRedirects));

export function missingPageTarget(
  pathname: string,
  base = "/",
  knownPaperIds?: ReadonlySet<string>,
) {
  const relative = pathname.startsWith(base) ? pathname.slice(base.length) : "";
  const [first, second] = relative.split("/", 2);
  const chinese = first === "zh" || (first === "docs" && second === "zh");
  const section = first === "zh" ? second : first;

  const localizedBase = base + (chinese ? "zh/" : "");
  if (section === "resources") {
    const match = /^(?:zh\/)?resources\/([^/]+)\/?$/.exec(relative);
    const replacement = match && resourceReplacements.get(match[1]);
    return (
      localizedBase + "resources/" + (replacement ? replacement + "/" : "")
    );
  }
  if (section === "papers") {
    const legacyId = /^(?:zh\/)?papers\/(paper(?:-[a-z0-9]+)+)\/?$/.exec(
      relative,
    )?.[1];
    return (
      localizedBase +
      (legacyId && (!knownPaperIds || knownPaperIds.has(legacyId))
        ? url.paper(legacyId).slice(1)
        : "papers/")
    );
  }
  switch (section) {
    case "threejs-games":
    case "examples":
      return localizedBase + "examples/";
    case "showcase":
      return localizedBase + "resources/";
    case "agents":
    case "research":
    case "testing":
      return localizedBase + section + "/";
    default:
      return localizedBase;
  }
}
