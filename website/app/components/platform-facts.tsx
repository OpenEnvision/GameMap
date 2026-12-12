import { gamePlatforms, platformFields } from "../../content/game-platforms";
import { useSiteI18n } from "../lib/i18n";

export function PlatformFacts({ id }: { id: string }) {
  const { t } = useSiteI18n();
  const platform = gamePlatforms[id];
  if (!platform) return null;
  return (
    <dl className="resource-requirements">
      {Object.entries(platformFields).map(([field, label]) => (
        <div key={field}>
          <dt>{t(label)}</dt>
          <dd>{t(platform[field as keyof typeof platformFields])}</dd>
        </div>
      ))}
    </dl>
  );
}
