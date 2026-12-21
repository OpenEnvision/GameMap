import { useCallback, useEffect, useState } from "react";
import { GameCard } from "./game-card";
import { useCommunity, type CommunityWork } from "../lib/community";
import { useSiteI18n } from "../lib/i18n";

export function useCommunityWorks() {
  const community = useCommunity(),
    request = community?.request,
    configured = community?.settings.configured;
  const [works, setWorks] = useState<CommunityWork[]>([]),
    [error, setError] = useState(false);
  const refresh = useCallback(async () => {
    if (!request || !configured) return;
    try {
      const all: CommunityWork[] = [];
      let total = 1;
      while (all.length < total && all.length < 5000) {
        const result = await request<{ items: CommunityWork[]; count: number }>(
          "/works?offset=" + all.length,
        );
        all.push(...result.items);
        total = result.count;
        if (!result.items.length) break;
      }
      setWorks(all);
      setError(false);
    } catch {
      setError(true);
    }
  }, [request, configured]);
  useEffect(() => {
    void refresh();
  }, [refresh]);
  return { works, error, refresh };
}
function safeHttpUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.href
      : undefined;
  } catch {
    return undefined;
  }
}
export function CommunityWorkCard({ work }: { work: CommunityWork }) {
  const { t } = useSiteI18n(),
    community = useCommunity(),
    first = work.screenshots[0];
  const safeUrl = safeHttpUrl(work.url) || "#";
  const gameLink = { url: safeUrl, kind: work.accessKind };
  return (
    <GameCard
      contentKey={work.key}
      title={work.title}
      description={work.description}
      track={work.track}
      engine={work.engine}
      demo={gameLink}
      gameLink={gameLink}
      sourceUrl={safeHttpUrl(work.sourceUrl)}
      media={
        first
          ? {
              src:
                community?.mediaUrl(first) || `/community-media/${first}.webp`,
              alt: `${work.title} — ${t("author-submitted screenshot")}`,
              width: work.preview?.width || 1280,
              height: work.preview?.height || 720,
            }
          : undefined
      }
    />
  );
}
