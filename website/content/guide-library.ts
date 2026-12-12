import entries from "./guide-library.json";
import taxonomy from "./guide-taxonomy.json";

export const guideEngines = taxonomy.engines;
export const guideFormats = taxonomy.formats;

export type GuideEngine = keyof typeof guideEngines;
export type GuideFormat = keyof typeof guideFormats;

type GuidePlacement = { engine: GuideEngine } & (
  | { format: "docs" }
  | { format: "tutorial"; projectUrl?: string }
  | { format: "project"; projectUrl: string }
);

export const guideLibrary: Readonly<
  Record<string, GuidePlacement | undefined>
> = entries as Record<string, GuidePlacement>;
