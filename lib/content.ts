import { createClient } from "@/lib/supabase/server";
import type { Category, PortfolioItem, SiteSettings } from "@/lib/types";

// Shown if Supabase can't be reached or a field is missing,
// so the page still renders with the v2 placeholders.
export const DEFAULT_SETTINGS: Omit<SiteSettings, "id" | "updated_at"> = {
  hero_line_1: "Christian",
  hero_line_2: "Del Pilar",
  hero_line_3: "media & marketing.",
  hero_lede: "[One or two sentences about you and your work.]",
  about_lede: "[Opening line about you.]",
  about_p1: "[A short paragraph or two about your background and how you work.]",
  about_p2: "",
  email: "",
  linkedin: "https://www.linkedin.com/in/christiandelpilar/",
  instagram: "https://www.instagram.com/chrisdotmedia/",
  photography_intro:
    "[A sentence or two about your photography: what you shoot and why.]",
  case_image: "",
  case_summary: "[One sentence on what the project was.]",
  case_brief: "[The brief. What was the problem, and who was it for?]",
  case_approach: "[Your approach. What did you change, and why?]",
  case_takeaway: "[What you learned, in one or two sentences.]",
  portrait_url: "",
  contact_text: "[A line inviting people to reach out.]",
};

export type Settings = typeof DEFAULT_SETTINGS;

export async function getSettings(): Promise<Settings> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("site_settings").select("*").single();
    const merged = { ...DEFAULT_SETTINGS };
    if (data) {
      for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]) {
        const value = (data as Record<string, unknown>)[key];
        if (typeof value === "string") merged[key] = value;
      }
    }
    return merged;
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function getItems(category?: Category): Promise<PortfolioItem[]> {
  try {
    const supabase = await createClient();
    let query = supabase
      .from("portfolio_items")
      .select("*")
      .eq("visible", true)
      .order("display_order", { ascending: true });
    if (category) query = query.eq("category", category);
    const { data } = await query;
    return (data as PortfolioItem[] | null) ?? [];
  } catch {
    return [];
  }
}

export { thumbOf, isVideo } from "@/lib/thumbs";
