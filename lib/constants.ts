import type { Category } from "./types";

// Discipline pages live under /works/<path>.
export const CATEGORIES: {
  slug: Category;
  label: string;
  path: string;
  href: string;
  supportsVideo: boolean;
}[] = [
  { slug: "photo",     label: "Photography",    path: "photography",    href: "/works/photography",    supportsVideo: false },
  { slug: "graphic",   label: "Graphic Design", path: "graphic-design", href: "/works/graphic-design", supportsVideo: false },
  { slug: "motion",    label: "Motion Design",  path: "motion-design",  href: "/works/motion-design",  supportsVideo: true  },
  { slug: "film",      label: "Film",           path: "film",           href: "/works/film",           supportsVideo: true  },
  { slug: "marketing", label: "Marketing",      path: "marketing",      href: "/works/marketing",      supportsVideo: true  },
];

export const CATEGORY_MAP: Record<Category, (typeof CATEGORIES)[number]> =
  Object.fromEntries(CATEGORIES.map((c) => [c.slug, c])) as Record<
    Category,
    (typeof CATEGORIES)[number]
  >;
