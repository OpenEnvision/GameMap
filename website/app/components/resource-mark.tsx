import { ResourceIcon } from "../../src/components/ResourceIcon";
import type { ResourceIdentity } from "../../src/data/resourceIdentities";
import { publicAsset } from "../../src/publicAsset";
import type { Resource } from "../../src/types";
import { categoryGlyphs } from "../lib/catalog";
import { engineMcpTargets } from "../lib/engine-mcp";
import { useSiteI18n } from "../lib/i18n";
import { CatalogIcon } from "./catalog-icon";

export function ResourceMark({
  resource,
  identity,
  className,
  decorative = false,
}: {
  resource: Pick<Resource, "id" | "category">;
  identity?: ResourceIdentity | null;
  className?: string;
  decorative?: boolean;
}) {
  const { t } = useSiteI18n();
  const engine = engineMcpTargets[resource.id];
  if (engine) {
    const label = t("Works with {tool}", { tool: engine.name });
    return (
      <span
        className={`resource-icon logo-dark${className ? ` ${className}` : ""}`}
        style={{ width: 44, height: 44 }}
        title={label}
        aria-hidden={decorative || undefined}
      >
        <img
          src={publicAsset(engine.logo)}
          alt={decorative ? "" : label}
          width={44}
          height={44}
        />
      </span>
    );
  }
  if (identity?.asset)
    return (
      <ResourceIcon
        resourceId={resource.id}
        identity={identity}
        decorative={decorative}
        size={identity.wide ? 32 : 44}
        className={className}
      />
    );
  return (
    <CatalogIcon
      icon={categoryGlyphs[resource.category]}
      className={className}
    />
  );
}
