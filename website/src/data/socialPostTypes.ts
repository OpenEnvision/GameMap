import type { Dimension } from "../types";

export const socialPlatforms = {
  x: "X",
  youtube: "YouTube",
  bilibili: "Bilibili",
  reddit: "Reddit",
} as const;

export type SocialPlatform = keyof typeof socialPlatforms;

export const socialMediaFormats = {
  video: "Demo video",
  thread: "Launch thread",
  clip: "Gameplay clip",
} as const;

export type SocialMediaFormat = keyof typeof socialMediaFormats;

export interface SocialPost {
  id: string;
  title: string;
  summary: string;
  platform: SocialPlatform;
  postUrl: string;
  creator: string;
  creatorUrl?: string;
  engine: string;
  track: Dimension;
  tools: string[];
  mediaFormat: SocialMediaFormat;
  publishedAt: string;
  reviewed: string;
  relatedExampleId?: string;
  resourceIds?: string[];
}
