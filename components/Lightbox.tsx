"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect } from "react";
import type { PortfolioItem } from "@/lib/types";
import {
  extractYouTubeId,
  extractVimeoId,
  getYouTubeEmbedUrl,
  getVimeoEmbedUrl,
} from "@/lib/video-utils";

interface LightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export default function Lightbox({ item, onClose }: LightboxProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;
  const stop = (e: React.MouseEvent) => e.stopPropagation();

  let content: React.ReactNode;
  if (item.media_type === "youtube") {
    const id = extractYouTubeId(item.url);
    content = id && (
      <iframe width="960" height="540" src={getYouTubeEmbedUrl(id)} allow="autoplay; encrypted-media" allowFullScreen onClick={stop} title={item.title || "Video"} />
    );
  } else if (item.media_type === "vimeo") {
    const id = extractVimeoId(item.url);
    content = id && (
      <iframe width="960" height="540" src={getVimeoEmbedUrl(id)} allow="autoplay; fullscreen" allowFullScreen onClick={stop} title={item.title || "Video"} />
    );
  } else if (item.media_type === "mp4" || item.media_type === "local_video") {
    content = (
      <video controls autoPlay playsInline src={item.url} poster={item.poster_url ?? undefined} onClick={stop} />
    );
  } else {
    content = <img src={item.url} alt={item.title || ""} onClick={stop} />;
  }

  return (
    <div className="lb" onClick={onClose} role="dialog" aria-modal="true">
      <button className="lbc" onClick={onClose} aria-label="Close">
        ×
      </button>
      {content}
      {item.title && <span className="cap">{item.title}</span>}
    </div>
  );
}
