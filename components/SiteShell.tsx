import Nav from "./Nav";
import Footer from "./Footer";
import ContactSection from "./ContactSection";
import { CATEGORIES } from "@/lib/constants";
import { getItems, type Settings } from "@/lib/content";

interface SiteShellProps {
  settings: Settings;
  children: React.ReactNode;
}

// Nav + page content + contact section + footer, used by every public page.
export default async function SiteShell({ settings, children }: SiteShellProps) {
  const items = await getItems();
  const categories = CATEGORIES.filter((c) =>
    items.some((i) => i.category === c.slug)
  ).map((c) => ({ label: c.label, href: c.href }));

  return (
    <>
      <Nav />
      <main style={{ flex: 1 }}>{children}</main>
      <ContactSection
        text={settings.contact_text}
        instagram={settings.instagram}
        linkedin={settings.linkedin}
        email={settings.email}
      />
      <Footer
        categories={categories}
        instagram={settings.instagram}
        linkedin={settings.linkedin}
        email={settings.email}
      />
    </>
  );
}
