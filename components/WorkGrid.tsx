"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import type { PortfolioItem } from "@/lib/types";
import { thumbOf, isVideo } from "@/lib/thumbs";
import Lightbox from "./Lightbox";

interface WorkGridProps {
  items: PortfolioItem[];
  label: string;
}

export default function WorkGrid({ items, label }: WorkGridProps) {
  const [active, setActive] = useState<PortfolioItem | null>(null);

  return (
    <>
      <div className="wg">
        {items.map((item) => (
          <button className="wi" key={item.id} onClick={() => setActive(item)}>
            <div className="wt">
              {thumbOf(item) && (
                <img src={thumbOf(item)} alt={item.title || label} loading="lazy" />
              )}
              {isVideo(item) && <span className="vb">Video</span>}
            </div>
            {item.title && <span className="wti">{item.title}</span>}
          </button>
        ))}
        {items.length === 0 && (
          <p style={{ color: "var(--cdm-gray-2)", gridColumn: "1/-1", padding: "40px 0" }}>
            Nothing here yet.
          </p>
        )}
      </div>
      <Lightbox item={active} onClose={() => setActive(null)} />
    </>
  );
}
