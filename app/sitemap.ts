import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://chrisdotmedia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/works",
    "/works/photography",
    "/works/graphic-design",
    "/works/motion-design",
    "/works/film",
    "/works/marketing",
    "/case-study",
    "/about",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));
}
