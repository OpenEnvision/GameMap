export function missingPageTarget(pathname: string, base = "/") {
  const relative = pathname.startsWith(base) ? pathname.slice(base.length) : "";
  const [first, second] = relative.split("/", 2);
  const chinese = first === "zh" || (first === "docs" && second === "zh");
  const section = first === "zh" ? second : first;
  if (section === "docs") return base + (chinese ? "docs/zh/" : "docs/");

  const localizedBase = base + (chinese ? "zh/" : "");
  switch (section) {
    case "threejs-games":
    case "examples":
      return localizedBase + "examples/";
    case "showcase":
      return localizedBase + "resources/";
    case "agents":
    case "papers":
    case "research":
    case "resources":
    case "testing":
      return localizedBase + section + "/";
    default:
      return localizedBase;
  }
}
