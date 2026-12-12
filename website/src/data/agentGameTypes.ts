import type { PayloadModels } from '../../content/contracts';

// Historical v1 tool/attachment vocabulary must not expand when attribution readers evolve.
export const agentLabelsV1 = {
  codex: 'Codex',
  'claude-code': 'Claude Code',
  'gemini-cli': 'Gemini CLI',
  antigravity: 'Antigravity',
  cursor: 'Cursor',
  copilot: 'GitHub Copilot',
  opencode: 'OpenCode',
  aider: 'Aider',
  cline: 'Cline',
  windsurf: 'Windsurf',
  kiro: 'Kiro',
  pi: 'Pi',
  'kimi-code': 'Kimi Code',
  'grok-build': 'Grok Build',
  'gemini-code-assist': 'Gemini Code Assist',
  augment: 'Augment Code',
  'deepseek-harness': 'DeepSeek Harness',
  'agent-neutral': 'Agent-neutral tools',
  'gemini-model': 'Gemini model / AI Studio',
  'claude-model': 'Claude model / chat',
  'deepseek-model': 'DeepSeek model',
  chatgpt: 'ChatGPT',
  other: 'Other / unspecified agent',
} as const;

// Source-attributed clients in the preserved agents loader; not verified endorsements.
export const agentLabels = {
  ...agentLabelsV1,
  'claude-cowork': 'Claude Cowork',
  'roo-code': 'Roo Code',
  fable: 'Claude Fable 5.2',
} as const;
export type AgentId = keyof typeof agentLabelsV1;
export type AttributionAgentId = keyof typeof agentLabels;

export const agentResourceKindsV1 = {
  skill: 'Skills & instructions',
  bridge: 'Engine bridges',
  framework: 'Development frameworks',
  evaluation: 'Development evaluations',
  'gameplay-evaluation': 'Gameplay & reasoning evaluations',
  workflow: 'Build workflows',
  'code-example': 'Runnable game code',
  client: 'Clients & harnesses',
  standard: 'Standards & registries',
} as const;

const {
  evaluation,
  'gameplay-evaluation': gameplayEvaluation,
  ...toolKinds
} = agentResourceKindsV1;

export const agentResourceKinds = {
  ...toolKinds,
  'asset-tool': 'Asset production',
  'development-playtesting': 'Development playtesting',
  evaluation,
  'gameplay-agent': 'Runnable game agents',
  'gameplay-tool': 'Game control toolkits',
  'gameplay-evaluation': gameplayEvaluation,
} as const;

export const agentResourcePurposes = {
  create: 'Create games',
  play: 'Play games',
  general: 'General-purpose tooling',
} as const;

export type AgentGameResource = PayloadModels['agent'];
