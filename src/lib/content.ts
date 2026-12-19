import siteContent from "@/data/site-content.json";

export interface ContentItem {
  title: string;
  description: string;
}

export interface ContentSection {
  heading: string;
  subheading: string;
  paragraphs: string[];
  items: ContentItem[];
  bullets: string[];
}

export interface ContentFaq {
  question: string;
  answer: string;
}

export interface PageContent {
  slug: string;
  category: "home" | "solution" | "specialty" | "company" | "resource" | "article" | "legal";
  title: string;
  description: string;
  hero: {
    h1: string;
    subtitle: string;
    intro: string;
  };
  sections: ContentSection[];
  faqs: ContentFaq[];
}

export const BRAND = siteContent.brand;

const PAGES_MAP = siteContent.pages as Record<string, PageContent>;

export function getPageContent(slug: string): PageContent | undefined {
  return PAGES_MAP[slug];
}

export function getAllPages(): PageContent[] {
  return Object.values(PAGES_MAP);
}

export function getPagesByCategory(category: PageContent["category"]): PageContent[] {
  return Object.values(PAGES_MAP).filter((p) => p.category === category);
}

export function getDynamicSlugs(): string[] {
  const dedicatedRoutes = new Set([
    "home",
    "",
    "about",
    "contact",
    "schedule-a-demo",
    "solutions",
    "specialties",
    "blog",
    "whitepapers",
  ]);
  return Object.keys(PAGES_MAP).filter((slug) => !dedicatedRoutes.has(slug));
}

