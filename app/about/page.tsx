/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "About Christian Del Pilar.",
};

export const revalidate = 60;

const SERVICES = ["Photography", "Motion design", "Graphic design", "Marketing"];

export default async function AboutPage() {
  const s = await getSettings();
  return (
    <SiteShell settings={s}>
      <div className="ph">
        <div className="in">
          <h1>
            About<span className="gt">.</span>
          </h1>
        </div>
      </div>
      <section className="section">
        <div className="ag">
          <div className="ap">
            {s.portrait_url ? <img src={s.portrait_url} alt="Christian Del Pilar" /> : "Portrait"}
          </div>
          <div className="ac">
            <p className="ld">{s.about_lede}</p>
            {s.about_p1 && <p>{s.about_p1}</p>}
            {s.about_p2 && <p>{s.about_p2}</p>}
            <div className="svcs">
              {SERVICES.map((t) => (
                <div className="svc" key={t}>
                  <div className="svt">{t}</div>
                  <p className="svd">[One line on what you do here.]</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
