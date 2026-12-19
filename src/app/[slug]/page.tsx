import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDynamicSlugs, getPageContent } from "@/lib/content";
import { ContentPageTemplate } from "@/components/ContentPageTemplate";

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

  return <ContentPageTemplate page={page} />;
}

