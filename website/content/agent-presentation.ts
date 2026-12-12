import type { AgentGameResource } from "../src/data/agentGameTypes";
import { agentLabels } from "../src/data/agentGameTypes";

/** Discovery labels can evolve without changing the frozen v1 attribution payload. */
export const agentClientLabels: Record<string, string> = {
  ...agentLabels,
  qoder: "Qoder",
};

export function agentClientIds(
  resource: Pick<AgentGameResource, "id" | "agents">,
): readonly string[] {
  return resource.id === "qoder-cn-mcp-client" ? ["qoder"] : resource.agents;
}

export interface AgentConnection {
  deployment: string;
  connection: string;
  prerequisites: string;
  setupUrl: string;
}

/** Exact, reviewed entry-level facts, not transport or compatibility inference.
 * Source URLs match the cited setup/source material in each catalog record.
 * Keep editor authoring, game-runtime feedback and hosted services distinct.
 */
export const agentConnections: Readonly<Record<string, AgentConnection>> = {
  "astrocade-mcp": {
    deployment: "Hosted service",
    connection: "Remote HTTP MCP with authorization through Astrocade.",
    prerequisites:
      "An Astrocade account and a client that supports remote MCP servers.",
    setupUrl: "https://www.astrocade.com/create/mcp",
  },
  "comfyui-official-mcp": {
    deployment: "Local project tools",
    connection:
      "Local stdio MCP calls comfy-cli. Comfy Cloud provides a separate remote HTTP connector.",
    prerequisites:
      "Local setup needs Python 3.10+, comfy-cli 1.14.0+, and a reachable ComfyUI instance. Cloud generations require a Comfy Cloud subscription.",
    setupUrl: "https://github.com/Comfy-Org/comfy-mcp",
  },
  "meshy-official-mcp": {
    deployment: "Hosted service",
    connection:
      "Remote Streamable HTTP with OAuth. The local stdio bridge uses a Meshy API key.",
    prerequisites:
      "Hosted setup needs a Meshy account. The local bridge needs Node.js 18+ and a paid-plan API key.",
    setupUrl: "https://docs.meshy.ai/en/api/remote-mcp",
  },
  "elevencreative-audio-mcp": {
    deployment: "Hosted workspace",
    connection:
      "Remote HTTP MCP with ElevenLabs OAuth and workspace authorization.",
    prerequisites:
      "An ElevenLabs workspace, available credits, and a compatible remote MCP client.",
    setupUrl: "https://elevenlabs.io/docs/eleven-creative/mcp",
  },
  "babylonjs-official-graph-mcp": {
    deployment: "Local editor session",
    connection:
      "Local stdio MCP starts a loopback session that the matching browser editor can join.",
    prerequisites:
      "A Node.js version supported by @babylonjs/mcp-servers, a local stdio MCP client, and the matching browser editor.",
    setupUrl: "https://doc.babylonjs.com/toolsAndResources/mcpServers",
  },
  "gua-game-ui-playtesting": {
    deployment: "Local game runtime",
    connection:
      "Local stdio MCP connects to the instrumented game's WebSocket bridge.",
    prerequisites:
      "Gua runtime adapter for Godot or Unity, Bun for the documented MCP launch, and an automation-enabled game build.",
    setupUrl: "https://github.com/gua-project/gua#mcp",
  },
  "razer-qa-companion-ai": {
    deployment: "Local capture and hosted dashboard",
    connection:
      "The Windows Game Data Bridge sends a capture to the QA Companion-AI workspace for analysis.",
    prerequisites:
      "Windows 10 or 11, a QA Companion-AI workspace, the Game Data Bridge, and access to the build under test.",
    setupUrl:
      "https://doc.wyvrn.com/docs/razer-ai-gaming-tools/razer-qa-co-ai/getting-started/",
  },
  "phaser-game-agent-bridge": {
    deployment: "Hosted workspace",
    connection:
      "Native HTTP MCP or a local stdio bridge, depending on the client.",
    prerequisites:
      "Phaser account and hosted service access. Check current credit requirements.",
    setupUrl: "https://github.com/phaserjs/phaser-game-agent",
  },
  "phaser-desktop-editor-mcp": {
    deployment: "Local editor",
    connection: "Bundled Node.js MCP server connects to the running editor.",
    prerequisites:
      "Phaser Editor v5 and Node.js. Use the editor's configuration dialog to find the server path.",
    setupUrl:
      "https://phaser.io/oss/docs/phaser-editor/ai/mcp-server#installation",
  },
  "playcanvas-editor-mcp": {
    deployment: "Browser editor + local server",
    connection:
      "The PlayCanvas Editor connects to the MCP server started by your client.",
    prerequisites:
      "Node.js 22.18 or later, a PlayCanvas account, and browser permission for the local connection.",
    setupUrl: "https://developer.playcanvas.com/user-manual/editor/mcp-server/",
  },
  "coplay-unity-editor-mcp": {
    deployment: "Local editor",
    connection: "Separate Unity package and Python MCP server.",
    prerequisites: "Unity 2021.3 LTS through 6.x, Python 3.10+ and uv.",
    setupUrl:
      "https://github.com/CoplayDev/unity-mcp/blob/beta/website/docs/getting-started/install.md",
  },
  "coding-solo-godot-mcp": {
    deployment: "Local editor / headless tools",
    connection: "Local Node.js MCP server launches the Godot executable.",
    prerequisites:
      "Godot, Node.js 18+ and npm. UID operations require Godot 4.4+.",
    setupUrl: "https://github.com/Coding-Solo/godot-mcp",
  },
  "defold-editor-mcp": {
    deployment: "Local project tools",
    connection: "Local stdio server scoped to a Defold project folder.",
    prerequisites:
      "Node.js 20+ and a Defold project. Build and run need a local Defold installation.",
    setupUrl: "https://github.com/zrnge/defold-mcp",
  },
  "gamemaker-gms-mcp": {
    deployment: "Local project tools",
    connection:
      "Project-scoped Python MCP server, with optional build and live-game tools.",
    prerequisites:
      "Python 3.11+ and a GameMaker project. Editing requires an appropriate access profile.",
    setupUrl: "https://github.com/Ampersand-Game-Studios/gms-mcp",
  },
  "blender-asset-mcp": {
    deployment: "Local editor",
    connection: "Blender add-on connects to a local Python MCP server.",
    prerequisites:
      "Blender 3.0+, Python 3.10+, uv and the enabled Blender add-on.",
    setupUrl: "https://github.com/ahujasid/mcp-for-blender",
  },
  "pixellab-asset-mcp": {
    deployment: "Hosted service",
    connection: "Hosted HTTP MCP endpoint with bearer authentication.",
    prerequisites: "PixelLab account, API token and applicable plan credits.",
    setupUrl: "https://www.pixellab.ai/mcp",
  },
  "codex-roblox-studio-bridge": {
    deployment: "Local editor + local service",
    connection:
      "A Python command queue connects the Codex subprocess and Studio plugin. Screenshot helpers target Windows.",
    prerequisites:
      "Roblox Studio, Python and authenticated Codex CLI. The launcher uses unattended approval settings.",
    setupUrl: "https://github.com/foxycuter2-ai/codex-roblox-studio-bridge",
  },
  "ione-unity-claude": {
    deployment: "Local editor",
    connection: "Opt-in localhost HTTP bridge with bearer authentication.",
    prerequisites:
      "Unity 2022.3+ and the enabled bridge. The Claude Code route needs no separate provider key.",
    setupUrl: "https://github.com/TestcodeInc/ione",
  },
  "godot-forge-editor-bridge": {
    deployment: "Local editor / runtime",
    connection:
      "MCP bridge and editor add-on. Runtime feedback needs a debug-connected game.",
    prerequisites:
      "Godot 4.4+ and Node 20+. Documentation, tests and export also have headless paths.",
    setupUrl: "https://github.com/Tann2019/godot-mcp-server",
  },
  "godot-forge-code-quality": {
    deployment: "Local editor / headless tools",
    connection:
      "MCP tools for feedback. Editor diagnostics use LSP and tests launch Godot.",
    prerequisites:
      "Godot plus GUT or GdUnit4 for tests. Verify test counts and exit status. Screenshots need a display.",
    setupUrl: "https://github.com/gregario/godot-forge",
  },
  "godot-cli-live-editor": {
    deployment: "Local editor / headless tools",
    connection: "Go CLI with a stdio MCP wrapper and an editor daemon.",
    prerequisites:
      "Godot and the daemon for live authoring. Source builds require Go. Open and save the active scene explicitly.",
    setupUrl: "https://github.com/trunglqdev/Godot_CLI",
  },
  "gda-godot-agent": {
    deployment: "Local editor / runtime",
    connection: "Python CLI and MCP surface with a live development harness.",
    prerequisites:
      "Python 3.13+. Headless operations require Godot 4.4+ and Live mode requires 4.6+. Runtime screenshots need a display.",
    setupUrl: "https://github.com/aigengame/godot-agent",
  },
  "agent2unity-cli": {
    deployment: "Local editor",
    connection:
      ".NET CLI calls a localhost HTTP editor daemon. The reviewed route accepts unauthenticated requests.",
    prerequisites:
      "Running Unity Editor, daemon and .NET SDK 8. Tests require Unity Test Framework.",
    setupUrl: "https://github.com/jkpp/agent2unity-cli",
  },
  "summer-gemini-engine-extension": {
    deployment: "Local editor + online services",
    connection:
      "CLI / MCP integration for the separate Summer desktop application.",
    prerequisites:
      "Summer desktop app. Hosted generation and publishing require a Summer account. Paid operations consume credits.",
    setupUrl: "https://github.com/summerengine/summer",
  },
  "gemini-cli-godot-dock-bridge": {
    deployment: "Local editor",
    connection:
      "The editor dock starts a Python backend and runs Gemini CLI through it.",
    prerequisites:
      "Godot, Python and authenticated Gemini CLI. The documented macOS/Linux setup needs a shell-command adjustment.",
    setupUrl: "https://github.com/AlexonMorris/gemini_assistant_godot_plugin",
  },
  "unity-ai-official-mcp": {
    deployment: "Local editor / headless tools",
    connection:
      "Unity CLI through unity mcp, or direct unity command / unity eval.",
    prerequisites:
      "Unity CLI and Pipeline package. Editor control requires Unity 6.0 LTS+. Unity AI has a separate subscription.",
    setupUrl:
      "https://docs.unity.com/en-us/unity-cli/replace-mcp-server-unity-cli",
  },
  "roblox-studio-official-mcp": {
    deployment: "Local editor",
    connection:
      "Enable Studio as an MCP server and connect a trusted stdio client.",
    prerequisites:
      "Roblox Studio on Windows or macOS. Separate AI features may require a beta toggle or API key.",
    setupUrl: "https://create.roblox.com/docs/studio/mcp",
  },
  "epic-unreal-mcp-official": {
    deployment: "Local editor",
    connection:
      "Loopback Streamable HTTP and SSE are the supported transports.",
    prerequisites:
      "Unreal Engine 5.9 with the Editor running and MCP toolsets enabled. The experimental server accepts unauthenticated requests by default.",
    setupUrl:
      "https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor",
  },
  "cocos-creator-mcp-extension": {
    deployment: "Local editor",
    connection:
      "Project extension with a local Streamable HTTP server and bundled stdio bridge.",
    prerequisites:
      "Cocos Creator 3.8+. Install and build the project extension, then configure the client.",
    setupUrl: "https://github.com/harady/cocos-creator-mcp",
  },
  "accelbyte-ags-official-mcp": {
    deployment: "Hosted backend / self-hosted SDK server",
    connection:
      "The API MCP uses account authentication. The separate SDK server can be self-hosted with Docker.",
    prerequisites:
      "AGS account and environment with permission to access the backend APIs.",
    setupUrl:
      "https://docs.gamingservices.xsolla.com/gaming-services/services/developer-tools/ags-api-mcp-server",
  },
  "aura-autopilot-open-playtester": {
    deployment: "Local editor + local service",
    connection:
      "Engine plugin and Autopilot service, with MCP access for coding agents.",
    prerequisites:
      "Windows or macOS, a supported engine build, and an Aura account or model keys. Review data-sharing settings.",
    setupUrl: "https://www.tryaura.dev/documentation/autopilot",
  },
  "godot-ai-assistant-hub": {
    deployment: "Local editor + configured model provider",
    connection: "Assistants running inside the editor call the plugin’s tools.",
    prerequisites:
      "Godot 4.3+ and a separately configured model provider. Local providers such as Ollama are supported.",
    setupUrl: "https://github.com/FlamxGames/godot-ai-assistant-hub",
  },
  "gdevelop-official-mcp-bridge": {
    deployment: "Local editor + online services",
    connection:
      "Loopback Streamable HTTP with a bearer access key. Each session connects to one editor window.",
    prerequisites:
      "GDevelop desktop on the same computer with agent access enabled. Event generation and asset lookup need sign-in.",
    setupUrl: "https://wiki.gdevelop.io/gdevelop5/interface/ai/mcp/",
  },
  "construct3-folder-mcp": {
    deployment: "Local project tools",
    connection:
      "A stdio server edits the Construct 3 folder and validates its serialized project files.",
    prerequisites:
      "Node.js 18+ and a Construct 3 folder project containing project.c3proj.",
    setupUrl:
      "https://github.com/liauw-media/construct3-mcp/blob/main/docs/USER-GUIDE.md",
  },
  "bevy-brp-agent-mcp": {
    deployment: "Local game runtime",
    connection:
      "A local stdio server uses Bevy Remote Protocol to talk to the instrumented game.",
    prerequisites:
      "Rust and Cargo, a compatible Bevy application, and Bevy Remote Protocol enabled in the application.",
    setupUrl: "https://docs.rs/crate/bevy_brp_mcp/latest/source/README.md",
  },
  "redseb-rpg-maker-mz-mcp": {
    deployment: "Local project tools",
    connection:
      "The local stdio server reads and writes the selected MZ project files.",
    prerequisites:
      "An existing RPG Maker MZ project and an MCP client that can launch the npm package or desktop bundle.",
    setupUrl: "https://github.com/Redseb/rpgmaker-mz-mcp#quick-start",
  },
  "renforge-renpy-editor-mcp": {
    deployment: "Local editor / runtime",
    connection:
      "A local stdio server uses RenForge's runtime bridge and guarded source editor.",
    prerequisites:
      "Python 3.11+, uv, and a Ren'Py project. The live workflow uses a Ren'Py SDK.",
    setupUrl:
      "https://github.com/alex-jordan547/renforge-mcp#set-up-the-mcp-server-ai-agents",
  },
  "estella-official-editor-mcp": {
    deployment: "Local editor",
    connection:
      "The bundled stdio server launches or attaches to the Estella editor locally.",
    prerequisites:
      "Estella Editor on Windows or macOS and a local MCP client. Grant edit access in the editor to make changes.",
    setupUrl: "https://estellaengine.com/docs/agents/mcp/",
  },
  "charon-game-data-mcp": {
    deployment: "Local project tools",
    connection:
      "The built-in stdio MCP server reads and edits a Charon data source.",
    prerequisites:
      ".NET SDK 10+ for the documented launcher, and a Charon local data file or an authenticated remote data source.",
    setupUrl: "https://gamedevware.github.io/charon/advanced/mcp.html",
  },
  "gbs-toolkit-project-mcp": {
    deployment: "Local project tools",
    connection:
      "A local stdio server edits structured GB Studio resource files.",
    prerequisites:
      "Node/npm and a GB Studio 4.x project directory. Install GB Studio CLI for ROM builds.",
    setupUrl: "https://github.com/gbs-toolkit/mcp-server",
  },
  "cryengine-sandbox-community-mcp": {
    deployment: "Local editor",
    connection:
      "A Python stdio MCP server calls a C++ Sandbox plugin over loopback TCP.",
    prerequisites:
      "Windows, licensed CRYENGINE 5.7.1 source, a source-built plugin, and Python 3.10 or later.",
    setupUrl:
      "https://github.com/ManFromTheHell/cryengine-mcp/blob/main/docs/installation.md",
  },
  "nobodywho-godot-npc-runtime": {
    deployment: "Local game runtime",
    connection:
      "Godot GDExtension and GDScript call a local inference library.",
    prerequisites:
      "Godot 4.6 or newer, a platform supported by the release, and compatible model weights.",
    setupUrl: "https://docs.nobodywho.ai/godot/",
  },
  "llmunity-local-npc-runtime": {
    deployment: "Local game runtime",
    connection: "Unity C# components load a GGUF model through LlamaLib.",
    prerequisites:
      "A supported Unity version, the LLM for Unity package, and compatible GGUF model weights.",
    setupUrl: "https://github.com/undreamai/LLMUnity#setup",
  },
  "convai-unity-npc-sdk": {
    deployment: "Local game runtime and hosted NPC service",
    connection:
      "Unity character components connect to the hosted Convai dialogue service.",
    prerequisites:
      "A supported Unity project and target platform, network access, and Convai credentials.",
    setupUrl:
      "https://docs.convai.com/api-docs/plugins-and-integrations/convai-unity-sdk/getting-started/installation",
  },
  "scenario-game-art-mcp": {
    deployment: "Hosted Scenario project",
    connection: "Remote MCP with OAuth or an authorized project API key.",
    prerequisites:
      "Scenario account, an MCP client, a project with generation permissions, and project credits for generation.",
    setupUrl: "https://help.scenario.com/articles/2664328768",
  },
  "retro-diffusion-pixel-art-mcp": {
    deployment: "Hosted Retro Diffusion API",
    connection: "Remote HTTP MCP authenticates with a Retro Diffusion API key.",
    prerequisites:
      "A Retro Diffusion account and API key, a supported MCP client, and credits or plan allowance for generation.",
    setupUrl: "https://github.com/Retro-Diffusion/retro-diffusion-mcp",
  },
  "tripo-studio-mcp": {
    deployment: "Hosted Tripo Studio",
    connection:
      "Remote Streamable HTTP MCP with Studio account authorization in the browser.",
    prerequisites:
      "A Tripo Studio personal account, a compatible remote MCP client, and Studio credits and entitlements for the selected jobs.",
    setupUrl:
      "https://www.tripo3d.ai/help/mcp/getting-started-with-tripo-studio-mcp",
  },
  "sloyd-asset-mcp": {
    deployment: "Hosted Sloyd API",
    connection:
      "Hosted Streamable HTTP MCP using the Sloyd client ID and secret in request headers.",
    prerequisites:
      "A Sloyd API account and credentials, a client that can send authentication headers, and prepaid API credits for generation.",
    setupUrl: "https://www.sloyd.ai/mcp",
  },
  "preponderous-playtester": {
    deployment: "Local virtual display",
    connection:
      "The command-line harness launches isolated game sessions. A Claude Code coordinator skill assigns playtest goals and combines findings.",
    prerequisites:
      "Linux or WSL2, Python 3.8+, Xvfb, xdotool and ImageMagick for the standard driver. Add a game profile for your build.",
    setupUrl:
      "https://github.com/Preponderous-Software/playtester/blob/main/docs/AGENT_PLAYTESTING.md",
  },
  "modl-visual-game-qa": {
    deployment: "Vendor-hosted game QA",
    connection:
      "Upload a supported build to the dashboard. The service reads the screen and sends simulated controls.",
    prerequisites:
      "Vendor onboarding and a supported Android or desktop build. Supply QA goals and any access required by the test build.",
    setupUrl: "https://modl.ai/contact",
  },
  "rosebud-game-publishing-mcp": {
    deployment: "Hosted Rosebud game project",
    connection:
      "Remote MCP uses OAuth to publish game files and link them to a Rosebud project.",
    prerequisites:
      "Rosebud account and a documented MCP client. Reading files back needs code download, and asset generation spends credits.",
    setupUrl: "https://rosebud.ai/docs/connector",
  },
  "google-ai-studio-turn-based-game-codelab": {
    deployment: "Google AI Studio and Firebase",
    connection:
      "Build mode creates the web project and connects Firebase. Cloud Run publishing is an optional later step.",
    prerequisites:
      "A Google account with AI Studio and Firebase access. Cloud deployment depends on Starter eligibility or a billed Cloud project.",
    setupUrl:
      "https://codelabs.developers.google.com/codelabs/cloud-run/launch-your-web-based-video-game-with-ai?hl=en",
  },
};

export function agentConnectionFacts(connection: AgentConnection) {
  return [
    { field: "deployment", label: "Runs in", value: connection.deployment },
    { field: "connection", label: "Connection", value: connection.connection },
    {
      field: "prerequisites",
      label: "Before connecting",
      value: connection.prerequisites,
    },
  ];
}

type AgentAction = {
  href: string;
  label: string;
  icon: "book" | "code" | "download" | "link";
};

function agentDestination(
  href: string,
  role: "source" | "code" | "evidence",
): AgentAction {
  const { hostname, pathname, hash } = new URL(href);
  if (
    /\/releases\/download\/|\/downloads?\/?$|\.(?:zip|tgz|exe|dmg)$/i.test(
      pathname,
    )
  )
    return { href, label: "Download", icon: "download" };
  if (hostname === "arxiv.org")
    return {
      href,
      label: pathname.startsWith("/html/") ? "Full text" : "Read paper",
      icon: "book",
    };
  if (
    /^#(?:install|setup|quick-start|getting-started|setting-up|how-to-use)/.test(
      hash,
    )
  )
    return { href, label: "Setup guide", icon: "book" };
  if (hash === "#tools-overview")
    return { href, label: "Supported tools", icon: "book" };
  if (role === "evidence") return { href, label: "Evidence", icon: "link" };
  if (
    /^(?:docs|wiki|kb)\./.test(hostname) ||
    /\.readthedocs\.io$/.test(hostname) ||
    /\/(?:docs|documentation|manual|codelabs)(?:\/|$)/.test(pathname) ||
    /\.md$/i.test(pathname)
  )
    return { href, label: "Documentation", icon: "book" };
  if (/^(?:github\.com|gitlab\.com|codeberg\.org)$/.test(hostname))
    return {
      href,
      label: /\/(?:blob|tree)\//.test(pathname)
        ? "View source"
        : "Open repository",
      icon: "code",
    };
  return {
    href,
    label: role === "code" ? "Code / instructions" : "Primary source",
    icon: "link",
  };
}

export function agentActions(tool: AgentGameResource): AgentAction[] {
  const setup = agentConnections[tool.id]?.setupUrl;
  const code = tool.codeUrl;
  const actions: AgentAction[] = [];
  if (tool.kind === "skill" && code)
    actions.push({ href: code, label: "Open skill", icon: "book" });
  if (setup) actions.push({ href: setup, label: "Setup guide", icon: "book" });
  actions.push(agentDestination(tool.sourceUrl, "source"));
  if (code && tool.kind !== "skill")
    actions.push(agentDestination(code, "code"));
  if (tool.evidenceUrl)
    actions.push(agentDestination(tool.evidenceUrl, "evidence"));
  const seen = new Set<string>();
  return actions.filter(({ href }) => {
    if (seen.has(href)) return false;
    seen.add(href);
    return true;
  });
}
