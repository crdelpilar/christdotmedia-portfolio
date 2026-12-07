import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import CategoryCards from "@/components/CategoryCards";
import { getItems, getSettings, thumbOf } from "@/lib/content";
import { CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Works",
  description: "Work by Christian Del Pilar, by discipline.",
};

export const revalidate = 60;

export default async function WorksPage() {
  const [s, items] = await Promise.all([getSettings(), getItems()]);
  const cards = CATEGORIES.map((c) => ({ cat: c, first: items.find((i) => i.category === c.slug) }))
    .filter((x) => x.first)
    .map(({ cat, first }) => ({ label: cat.label, href: cat.href, thumb: thumbOf(first!) }));

  return (
    <SiteShell settings={s}>
      <div className="ph">
        <div className="in">
          <h1>
            Works<span className="gt">.</span>
          </h1>
        </div>
      </div>
      <section className="section">
        <CategoryCards cards={cards} />
      </section>
    </SiteShell>
  );
}
