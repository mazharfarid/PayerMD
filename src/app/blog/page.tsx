import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { PreFooterCta } from "@/components/PreFooterCta";

export const metadata: Metadata = {
  title: "Healthcare Billing, Coding & RCM Blog",
  description:
    "Explore insights on medical billing, AI automation, coding compliance, and revenue cycle management from PayerMD.",
  alternates: { canonical: "/blog" },
};

const POSTS = [
  {
    slug: "/ai-in-medical-billing-how-intelligent-automation-is-reshaping-revenue-for-physician-practices",
    tag: "AI & Automation",
    title:
      "AI in Medical Billing: How Intelligent Automation Is Reshaping Revenue for Physician Practices",
    excerpt:
      "Artificial intelligence is transforming claim scrubbing, denial prediction, and coding accuracy. Discover how modern physician practices pair AI workflows with human RCM oversight.",
  },
  {
    slug: "/revenue-leakage-in-physician-practices",
    tag: "Revenue Integrity",
    title:
      "Revenue Leakage in Physician Practices: How Hidden Billing Gaps Quietly Erode Collections",
    excerpt:
      "Learn where unworked denials, missed prior authorizations, and underpayments silently drain 5–12% of net practice revenue — and how to close every gap.",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="hero-mesh border-b border-mist py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-mist text-xs font-bold uppercase tracking-wider text-teal mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              PayerMD Insights
            </span>
            <h1 className="text-[34px] sm:text-[46px] font-bold text-navy leading-[1.15]">
              Healthcare Billing, Coding &amp; RCM Blog
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-body leading-relaxed">
              Practical strategies on revenue cycle performance, payer compliance, and healthcare financial operations.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {POSTS.map((post) => (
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
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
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

