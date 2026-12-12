import assert from "node:assert/strict";
import { renderAwesome } from "../guides/catalog.mjs";
import { renderLearningGuide } from "../guides/learning.mjs";
import { renderAgentCodeGuide } from "../guides/agent-code.mjs";
import { renderTestingGuide } from "../guides/testing.mjs";
import { renderRepositoryResearch } from "../guides/repository-research.mjs";
import {
  documentGenerators,
  documentGenerator,
  canonicalDocumentSource,
} from "./generated-registry.mjs";
import { assertMarkdownSafety } from "./markdown-safety.mjs";
import { sha256, canonicalJSON } from "./codec.mjs";

export function renderLogoAttribution(resources, identities) {
  let output = `# Resource logo sources\n\nIf you are crediting a research demo, open the entry's evidence link for the authors and affiliations. Use the original mark link to identify the artwork on the page. Take the author credit from the project page and the artwork credit from the image source.\n\nSchool and institute marks identify a verified author affiliation, not exclusive ownership or endorsement. For collaborative research, the notes below preserve the selection rationale and other affiliations. Project marks identify publishers and maintainers. In the Engine & creation MCP servers directory, the product icon identifies the tool the server works with. Independent projects without a publicly verifiable mark show the maintainer name only. No generated logo, generic icon, default identicon, or portrait is used as a substitute.\n\nOriginal artwork is displayed with its aspect ratio and colors intact. Wide wordmarks receive more space. Nonvisual XML declarations and external DTD headers are removed from SVG files; artwork is unchanged. Files are served locally from <code>website/public/logos/</code> and do not require a remote image request. The identity registry records the original image URL, primary affiliation evidence, and a SHA-256 checksum. Engine icons are also bundled locally. The following product marks come from the engines’ own sites or documentation repositories. [Roblox Studio](https://media.githubusercontent.com/media/Roblox/creator-docs/main/content/en-us/assets/feeds/studio_icon.webp) · [Cocos Creator](https://docs.cocos.com/creator/3.8/manual/logo.png) · [Defold](https://raw.githubusercontent.com/defold/assets-defold/master/assets-defold/logo/logo-ver-classic.svg) · [GameMaker](https://gamemaker.io/next/images/icons/apple-touch-icon.png).\n\n| Resource | Verified identity | Role | Evidence | Original mark | Local file |\n| --- | --- | --- | --- | --- | --- |\n`;
  for (const resource of resources) {
    const identity = identities[resource.id];
    assert.ok(identity, `Missing identity: ${resource.id}`);
    output += `| ${resource.name} | ${identity.organization} | ${identity.kind} | [Primary source](${identity.sourceUrl}) | ${identity.logoSourceUrl ? `[Original image](${identity.logoSourceUrl})` : "No published project mark"} | ${identity.asset ? "<code>" + identity.asset + "</code>" : "Maintainer name only"} |\n`;
  }
  output += "\n## Attribution notes\n\n";
  for (const resource of resources)
    output += `### ${resource.name}\n\n${identities[resource.id].notes}\n\n`;
  return output.trimEnd() + "\n";
}

export async function resolveDocumentBody(
  document,
  generated,
  { knownSources, readSource, verify = true },
) {
  assert.ok(
    knownSources.has(document.source) ||
      knownSources.has(canonicalDocumentSource(document.source)),
    "Document is not a registered public source",
  );
  const generator = documentGenerator(document);
  const body = generator
    ? generated[document.source]
    : (await readSource(document.source)).toString("utf8");
  assert.equal(typeof body, "string", "No document body was produced");
  assertMarkdownSafety(body, document.source, {
    generated: Boolean(generator),
  });
  if (verify)
    assert.equal(
      sha256(body),
      document.sourceHash,
      generator
        ? "Generated guide changed; synchronize and review its source index first"
        : "Git document changed; synchronize its source index first",
    );
  return body;
}

/** Trusted renderers, never executable recipes supplied by a database row. */
export function renderGeneratedDocuments(input) {
  // JSONB and canonical package serialization reorder maps. Only arrays carry editorial order.
  const sources = JSON.parse(canonicalJSON(input));
  const renderers = {
    "resource-catalog": (source) =>
      renderAwesome(sources.resources, { source }),
    "resource-catalog-zh": (source) =>
      renderAwesome(sources.resources, { source, locale: "zh" }),
    "game-builds": () =>
      renderLearningGuide(
        sources.learningPaths,
        sources.foundationPaths,
        sources.resources,
        sources.communityCollections,
      ),
    "agent-library": () =>
      renderAgentCodeGuide(
        sources.agentGameResources,
        sources.learningPaths,
        sources.gameCaseAgents,
        sources.agentLabels,
        sources.agentResourceKinds,
      ),
    "testing-library": () => renderTestingGuide(sources),
    "testing-library-zh": () => renderTestingGuide(sources, { locale: "zh" }),
    "repository-index": () =>
      renderRepositoryResearch(sources.repositoryResearch),
    "logo-attribution": () =>
      renderLogoAttribution(sources.resources, sources.identities),
  };
  return Object.fromEntries(
    Object.entries(documentGenerators).flatMap(([key, definition]) => {
      assert.ok(
        Object.hasOwn(renderers, key),
        `Uninstalled document generator: ${key}`,
      );
      return [definition.source, ...(definition.legacySources || [])].map(
        (source) => [source, renderers[key](source)],
      );
    }),
  );
}
