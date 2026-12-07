import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import WorkGrid from "@/components/WorkGrid";
import { getItems, getSettings } from "@/lib/content";
import { CATEGORIES } from "@/lib/constants";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.path }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.path === slug);
  if (!cat) return {};
  return {
    title: cat.label,
    description: `${cat.label} by Christian Del Pilar.`,
  };
}

export default async function DisciplinePage({ params }: Props) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.path === slug);
  if (!cat) notFound();

  const [s, items] = await Promise.all([getSettings(), getItems(cat.slug)]);

  return (
    <SiteShell settings={s}>
      <div className="ph">
        <div className="in">
          <h1>
            {cat.label}
            <span className="gt">.</span>
          </h1>
          {cat.slug === "photo" && <p className="sub">{s.photography_intro}</p>}
        </div>
      </div>
      <section className="section">
        <WorkGrid items={items} label={cat.label} />
      </section>
    </SiteShell>
  );
}
