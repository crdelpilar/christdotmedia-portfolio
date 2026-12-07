import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Christian Del Pilar.",
};

export const revalidate = 60;

// The contact section itself comes from SiteShell, so this page is just
// that section on its own, with room for the nav above it.
export default async function ContactPage() {
  const s = await getSettings();
  return (
    <SiteShell settings={s}>
      <div style={{ paddingTop: 72 }} />
    </SiteShell>
  );
}
