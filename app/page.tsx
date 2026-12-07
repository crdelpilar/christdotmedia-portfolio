/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import PhotoFeature from "@/components/PhotoFeature";
import CategoryCards from "@/components/CategoryCards";
import { getItems, getSettings, thumbOf } from "@/lib/content";
import { CATEGORIES } from "@/lib/constants";

export const revalidate = 60;

const MARQUEE = ["Photography", "Motion design", "Landing pages", "Cinematography"];

export default async function HomePage() {
  const [s, items] = await Promise.all([getSettings(), getItems()]);

  const photos = items.filter((i) => i.category === "photo").slice(0, 5);
  const others = CATEGORIES.filter((c) => c.slug !== "photo")
    .map((c) => ({ cat: c, first: items.find((i) => i.category === c.slug) }))
    .filter((x) => x.first)
    .map(({ cat, first }) => ({ label: cat.label, href: cat.href, thumb: thumbOf(first!) }));

  return (
    <SiteShell settings={s}>
      <section className="hero">
        <div className="hero-inner">
          <h1 className="hero-title">
            {s.hero_line_1}
            <br />
            {s.hero_line_2}
            <span className="gt">.</span>
            <br />
            <span className="gt">{s.hero_line_3}</span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-intro">{s.hero_lede}</p>
            <div className="btns">
              <Link className="btn solid" href="/works/photography">
                Photography
              </Link>
              <a className="btn line" href="#work">
                Selected work
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="mt">
          {[0, 1, 2, 3].map((i) => (
            <span className="mi" key={i}>
              {MARQUEE.map((m) => (
                <span key={m} style={{ display: "contents" }}>
                  {m} <span className="d" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="section" id="photography">
        <div className="sh">
          <div>
            <h2 className="st">
              Photography<span className="gt">.</span>
            </h2>
            <p className="sintro">{s.photography_intro}</p>
          </div>
          <Link className="more" href="/works/photography">
            View all photography
          </Link>
        </div>
        <PhotoFeature items={photos} />
      </section>

      {others.length > 0 && (
        <section className="section" id="work" style={{ paddingTop: 0, scrollMarginTop: 80 }}>
          <div className="sh">
            <h2 className="st">
              Selected work<span className="gt">.</span>
            </h2>
          </div>
          <CategoryCards cards={others} />
        </section>
      )}

      <section className="case">
        <div className="ci">
          <div className="sh">
            <h2 className="st">
              Case study<span className="gt">.</span>
            </h2>
          </div>
          <div className="ch">
            <div>
              <span className="cap">Spec project, 2025</span>
              <h3 className="cht">
                charity: water
                <br />
                The Spring
              </h3>
              <p className="cld">{s.case_summary}</p>
              <Link className="btn line" href="/case-study">
                Read the case study
              </Link>
            </div>
            <div className="cimg">
              {s.case_image && <img src={s.case_image} alt="charity: water case study" />}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
