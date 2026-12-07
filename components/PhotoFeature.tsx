"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import type { PortfolioItem } from "@/lib/types";
import Lightbox from "./Lightbox";

// The five-photo grid on the home page. The first photo is shown largest.
export default function PhotoFeature({ items }: { items: PortfolioItem[] }) {
  const [active, setActive] = useState<PortfolioItem | null>(null);
  return (
    <>
      <div className="pf">
        {items.map((p) => (
          <button key={p.id} onClick={() => setActive(p)}>
            <img src={p.url} alt={p.title || "Photograph"} loading="lazy" />
          </button>
        ))}
      </div>
      <Lightbox item={active} onClose={() => setActive(null)} />
    </>
  );
}
