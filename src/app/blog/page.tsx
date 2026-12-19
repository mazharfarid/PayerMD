import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { getPageContent } from "@/lib/content";
import { PreFooterCta } from "@/components/PreFooterCta";
import { PageHeroBanner } from "@/components/PageHeroBanner";

const page = getPageContent("blog");
const aiArticle = getPageContent(
  "ai-in-medical-billing-how-intelligent-automation-is-reshaping-revenue-for-physician-practices"
);
const leakageArticle = getPageContent("revenue-leakage-in-physician-practices");

export const metadata: Metadata = {
  title:
    page?.title.replace(/\s*\|\s*PayerMD\s*$/i, "") ||
    "Healthcare Billing, Coding & RCM Blog",
  description:
    page?.description ||
    "Explore insights on medical billing, AI automation, coding compliance, and revenue cycle management from PayerMD.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const blogPosts = [
    {
      slug: "/ai-in-medical-billing-how-intelligent-automation-is-reshaping-revenue-for-physician-practices",
      tag: "AI & Automation",
      title:
        page?.sections[0]?.heading ||
        aiArticle?.hero.h1 ||
        "AI in Medical Billing: How Intelligent Automation Is Reshaping Revenue for Physician Practices",
      excerpt:
        page?.sections[0]?.paragraphs[0] ||
        aiArticle?.hero.intro ||
        "Artificial intelligence is transforming claim scrubbing, denial prediction, and coding accuracy.",
    },
    ...(leakageArticle
      ? [
          {
            slug: "/revenue-leakage-in-physician-practices",
            tag: "Revenue Integrity",
            title: leakageArticle.hero.h1 || leakageArticle.title,
            excerpt:
              leakageArticle.hero.intro ||
              leakageArticle.sections[0]?.paragraphs[0] ||
              "How hidden billing gaps quietly erode collections and how to close every gap.",
          },
        ]
      : []),
  ];

  return (
    <>
      <PageHeroBanner
        badge="PayerMD Insights"
        badgeIcon={<BookOpen className="w-3.5 h-3.5" aria-hidden="true" />}
        title={page?.hero.h1 || "Blog"}
        subtitle={page?.hero.subtitle || undefined}
        description={
          page?.hero.intro ||
          "Practical strategies on revenue cycle performance, payer compliance, and healthcare financial operations."
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
        compact
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={post.slug}
                className="group rounded-2xl border border-mist bg-white p-8 hover:border-teal/60 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-ice text-cobalt border border-mist mb-4">
                    {post.tag}
                  </span>
                  <h2 className="text-2xl font-bold text-navy group-hover:text-cobalt transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-base text-slate-body leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-mist inline-flex items-center gap-1.5 text-sm font-bold text-teal group-hover:text-cobalt">
                  <span>Read full article</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCta />
    </>
  );
}
