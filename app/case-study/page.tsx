/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Study",
  description: "charity: water, The Spring. A spec project by Christian Del Pilar.",
};

export const revalidate = 60;

const META: [string, string][] = [
  ["Client", "charity: water (spec)"],
  ["Role", "Designer and strategist"],
  ["Year", "2025"],
  ["Deliverables", "Landing page, social campaign"],
  ["Tools", "Figma, Photoshop, After Effects"],
];

export default async function CaseStudyPage() {
  const s = await getSettings();
  return (
    <SiteShell settings={s}>
      <div className="ph">
        <div className="in">
          <h1>
            Case study<span className="gt">.</span>
          </h1>
        </div>
      </div>
      <section className="case" style={{ paddingTop: 56 }}>
        <div className="ci">
          <div className="ch">
            <div>
              <span className="cap">Spec project, 2025</span>
              <h3 className="cht">
                charity: water
                <br />
                The Spring
              </h3>
              <p className="cld">{s.case_summary}</p>
            </div>
            <div className="cimg">
              {s.case_image && <img src={s.case_image} alt="charity: water case study" />}
            </div>
          </div>
          <div className="cms">
            {META.map(([l, v]) => (
              <div key={l}>
                <span className="cml">{l}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
          <div className="cbd">
            <h3>The brief</h3>
            <p>{s.case_brief}</p>
          </div>
          <div className="cbd">
            <h3>Approach</h3>
            <p>{s.case_approach}</p>
          </div>
          <p className="cq">{s.case_takeaway}</p>
        </div>
      </section>
    </SiteShell>
  );
}
