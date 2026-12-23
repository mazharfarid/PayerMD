import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDynamicSlugs, getPageContent, type PageContent } from "@/lib/content";
import { ContentPageTemplate } from "@/components/ContentPageTemplate";
import { ComingSoonPage } from "@/components/ComingSoonPage";

// Active dynamic pages with full content; all other dynamic slugs display Coming Soon.
// Full backup of all pages is preserved on git branch "Mazhar".
const ACTIVE_DYNAMIC_SLUGS = new Set([
  "patient-benefits-eligibility",
  "behavioral-health",
  "cardiology",
  "privacy-policy",
  "terms-and-conditions",
]);

const CATEGORY_BREADCRUMB: Record<
  PageContent["category"],
  { label: string; parentLabel?: string; parentHref?: string }
> = {
  home: { label: "Home" },
  solution: { label: "Solutions", parentLabel: "Solutions", parentHref: "/solutions" },
  specialty: { label: "Specialties", parentLabel: "Specialties", parentHref: "/specialties" },
  article: { label: "Resources", parentLabel: "Blog", parentHref: "/blog" },
  resource: { label: "Resources", parentLabel: "Blog", parentHref: "/blog" },
  company: { label: "Company", parentLabel: "About Us", parentHref: "/about" },
  legal: { label: "Legal" },
};

export function generateStaticParams() {
  return getDynamicSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageContent(slug);
  if (!page) return {};

  return {
    title: page.title.replace(/\s*\|\s*PayerMD\s*$/i, ""),
    description: page.description,
    alternates: {
      canonical: `/${slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `/${slug}`,
    },
  };
}

export default async function DynamicContentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPageContent(slug);
  if (!page) {
    notFound();
  }

  if (!ACTIVE_DYNAMIC_SLUGS.has(slug)) {
    const meta = CATEGORY_BREADCRUMB[page.category] ?? { label: "PayerMD" };
    return (
      <ComingSoonPage
        title={page.hero.h1 || page.title.replace(/\s*\|\s*PayerMD\s*$/i, "")}
        categoryLabel={meta.label}
        parentLabel={meta.parentLabel}
        parentHref={meta.parentHref}
      />
    );
  }

  return <ContentPageTemplate page={page} />;
}
