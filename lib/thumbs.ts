import type { PortfolioItem } from "@/lib/types";
import { getPosterUrl } from "@/lib/video-utils";

// Image to show in a grid or card for an item.
export function thumbOf(item: PortfolioItem): string {
  if (item.media_type === "image") return item.url;
  return getPosterUrl(item.media_type, item.url, item.poster_url) ?? "";
}

export function isVideo(item: PortfolioItem): boolean {
  return item.media_type !== "image";
}
