/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export interface CardData {
  label: string;
  href: string;
  thumb: string;
}

export default function CategoryCards({ cards }: { cards: CardData[] }) {
  return (
    <div className="cg">
      {cards.map((c) => (
        <Link className="cc" key={c.href} href={c.href}>
          {c.thumb && <img src={c.thumb} alt={c.label} loading="lazy" />}
          <span className="ccl">{c.label}</span>
        </Link>
      ))}
    </div>
  );
}
