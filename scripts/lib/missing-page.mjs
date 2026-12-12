import { build } from "esbuild";

export async function staticMissingPages(base, paperIds) {
  const result = await build({
    stdin: {
      contents: `import { missingPageTarget } from "./website/content/missing-page";
        const paperIds = new Set(${JSON.stringify(paperIds)});
        location.replace(missingPageTarget(location.pathname, ${JSON.stringify(base)}, paperIds));`,
      resolveDir: process.cwd(),
    },
    bundle: true,
    write: false,
    minify: true,
  });
  const script = result.outputFiles[0].text.replace(
    /<\/script/gi,
    "<\\/script",
  );
  const html = (language, path) => {
    const target = path
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;")
      .replaceAll("<", "&lt;");
    return `<!doctype html>
<html lang="${language}">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<title>GameMap</title>
<script>${script}</script>
<noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>
</head>
<body><noscript><a href="${target}">GameMap</a></noscript></body>
</html>\n`;
  };
  return { en: html("en", base), zh: html("zh-CN", base + "zh/") };
}
