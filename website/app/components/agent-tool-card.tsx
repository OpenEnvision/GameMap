import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { ContentEntry } from "../../content/models";
import { skillTopics } from "../../content/game-skill-topics";
import {
  agentActions,
  agentClientIds,
  agentClientLabels,
  agentConnectionFacts,
  agentConnections,
} from "../../content/agent-presentation";
import { ResourceIcon } from "../../src/components/ResourceIcon";
import {
  agentResourceKinds,
  type AgentGameResource,
} from "../../src/data/agentGameTypes";
import type { ResourceIdentity } from "../../src/data/resourceIdentities";
import { agentKindGlyphs, skillTopicGlyphs } from "../lib/catalog";
import { Link, SourceLanguage, useSiteI18n } from "../lib/i18n";
import { CatalogIcon } from "./catalog-icon";

const codeLabels = {
  implementation: "Implementation",
  instructions: "Instructions",
  mixed: "Mixed implementation and instructions",
};

const useLabels: Partial<Record<AgentGameResource["kind"], string>> = {
  "development-playtesting": "Development playtesting",
  "gameplay-agent": "Runnable game agent",
  "gameplay-tool": "Game control toolkit",
};

export function AgentToolCard({
  entry,
  generalMatch = false,
  heading: Heading = "h4",
  identity,
  matchedClient,
  accessLabel,
  activeTopic,
  returnTo,
}: {
  entry: ContentEntry<"agent">;
  generalMatch?: boolean;
  heading?: "h3" | "h4";
  identity?: ResourceIdentity | null;
  matchedClient?: string;
  accessLabel?: string;
  activeTopic?: (typeof skillTopics)[number];
  returnTo?: string;
}) {
  const { t } = useSiteI18n();
  const tool = entry.data;
  const clients = agentClientIds(tool).filter((id) => id !== "agent-neutral");
  const orderedClients =
    matchedClient && clients.includes(matchedClient)
      ? [matchedClient, ...clients.filter((id) => id !== matchedClient)]
      : clients;
  const visibleClients = orderedClients.slice(0, 3);
  const extraClients = clients.length - visibleClients.length;
  const connection = agentConnections[entry.id];
  const [action] = agentActions(tool);
  const playTool = tool.purpose === "play";
  const topic =
    tool.kind === "skill"
      ? (activeTopic ?? skillTopics.find(({ ids }) => ids.includes(entry.id)))
      : undefined;
  const category =
    topic?.label ??
    useLabels[tool.kind] ??
    (Heading === "h3" ? agentResourceKinds[tool.kind] : undefined);
  const showClientList = !playTool && tool.kind !== "client";
  const showPublisherBadge = tool.official && !category && !accessLabel;

  return (
    <article
      className="agent-tool-card"
      data-content-ref={entry.key}
      data-purpose={tool.purpose}
    >
      <header className="agent-entry-heading">
        <div className="agent-entry-identity">
          {identity?.asset ? (
            <ResourceIcon
              resourceId={entry.id}
              identity={identity}
              className="agent-entry-mark"
              size={identity.wide ? 32 : 44}
              decorative
            />
          ) : (
            <CatalogIcon
              icon={
                (topic && skillTopicGlyphs[topic.id]) ??
                agentKindGlyphs[tool.kind]
              }
              className="agent-entry-mark"
            />
          )}
          <div className="agent-entry-labels">
            {category && <span className="agent-entry-use">{t(category)}</span>}
            {showPublisherBadge && <span>{t("First-party project")}</span>}
            {accessLabel && (
              <span className="agent-entry-access">{t(accessLabel)}</span>
            )}
            {generalMatch && clients.length > 0 && (
              <span>{t("Client-independent reference")}</span>
            )}
          </div>
        </div>
        <Heading className="agent-entry-title">
          <Link
            to={entry.url}
            state={returnTo ? { agentReturnTo: returnTo } : undefined}
          >
            {entry.title}
          </Link>
        </Heading>
        <p className="agent-entry-provenance">
          {tool.publisher}
          {tool.kind === "skill" ? (
            <span>{` · ${t(tool.official ? "Official skill" : "Community skill")}`}</span>
          ) : (
            tool.official &&
            !showPublisherBadge && (
              <span>{` · ${t("First-party project")}`}</span>
            )
          )}
        </p>
      </header>
      <div className="agent-entry-body">
        <SourceLanguage english={entry.descriptionLanguage === "en"} />
        <p
          className="agent-entry-summary"
          lang={
            entry.descriptionLanguage === "zh"
              ? "zh-CN"
              : entry.descriptionLanguage
          }
        >
          {entry.description}
        </p>
        <dl className="agent-entry-facts">
          <div className="agent-entry-runtime">
            <dt>{t("Engine / runtime")}</dt>
            <dd>{tool.engine}</dd>
          </div>
          {showClientList && (
            <div className="agent-entry-clients">
              <dt>{t("Listed clients")}</dt>
              <dd>
                {visibleClients.length ? (
                  <ul className="agent-client-list" role="list">
                    {visibleClients.map((id) => (
                      <li
                        className="agent-entry-chip"
                        data-match={id === matchedClient || undefined}
                        key={id}
                      >
                        {t(agentClientLabels[id])}
                      </li>
                    ))}
                    {extraClients > 0 && (
                      <li className="agent-entry-chip agent-entry-chip-more">
                        <span aria-hidden="true">+{extraClients}</span>
                        <span className="sr-only">
                          {t("{count} more clients", { count: extraClients })}
                        </span>
                      </li>
                    )}
                  </ul>
                ) : (
                  t("Client-independent reference")
                )}
              </dd>
            </div>
          )}
        </dl>
      </div>
      <footer className="agent-entry-footer">
        <a
          className="agent-entry-setup"
          href={action.href}
          target="_blank"
          rel="noreferrer"
          aria-label={t("{action} for {title}", {
            action: t(action.label),
            title: entry.title,
          })}
        >
          {t(action.label)}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <details className="agent-entry-limits">
          <summary>
            {t("Setup & limits")}
            <ChevronDown size={14} aria-hidden="true" />
          </summary>
          <div className="agent-entry-disclosure">
            {connection && (
              <dl className="agent-connection-facts">
                {agentConnectionFacts(connection).map(
                  ({ field, label, value }) => (
                    <div key={field}>
                      <dt>{t(label)}</dt>
                      <dd>{t(value)}</dd>
                    </div>
                  ),
                )}
              </dl>
            )}
            <p>{tool.limitations}</p>
            {!playTool && (
              <dl className="agent-entry-detail-facts">
                <div>
                  <dt>{t("Code / instructions")}</dt>
                  <dd>{t(codeLabels[tool.codeType])}</dd>
                </div>
                {extraClients > 0 && (
                  <div>
                    <dt>{t("Listed clients")}</dt>
                    <dd>
                      {clients.map((id) => t(agentClientLabels[id])).join(", ")}
                    </dd>
                  </div>
                )}
              </dl>
            )}
            <time dateTime={tool.reviewed} className="agent-entry-reviewed">
              {t("Source reviewed {date}", { date: tool.reviewed })}
            </time>
          </div>
        </details>
      </footer>
    </article>
  );
}
