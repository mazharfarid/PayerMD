import type { MetadataRoute } from "next";
import { BRAND, getAllPages } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || BRAND.domain;
  const now = new Date();

  const pages = getAllPages();
  return pages.map((page) => {
    const path = page.slug ? `/${page.slug}` : "";
    let priority = 0.7;
    if (!page.slug) priority = 1.0;
    else if (page.category === "solution" || page.slug === "solutions") priority = 0.9;
    else if (page.category === "specialty" || page.slug === "specialties") priority = 0.85;
    else if (page.slug === "schedule-a-demo" || page.slug === "contact") priority = 0.9;
    else if (page.category === "legal") priority = 0.3;

    return {
      url: `${baseUrl}${path}`,
      lastModified: now,
      changeFrequency: page.category === "legal" ? "yearly" : "weekly",
      priority,
    };
  });
}

