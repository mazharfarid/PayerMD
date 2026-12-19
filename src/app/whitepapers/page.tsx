import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { getPageContent } from "@/lib/content";
import { PreFooterCta } from "@/components/PreFooterCta";
import { PageHeroBanner } from "@/components/PageHeroBanner";

const page = getPageContent("whitepapers");

export const metadata: Metadata = {
  title:
    page?.title.replace(/\s*\|\s*PayerMD\s*$/i, "") ||
    "Healthcare Billing & RCM Whitepapers",
  description:
    page?.description ||
    "Access executive whitepapers on CMS fee schedules, Medicare enrollment rules, and eliminating revenue leakage in physician practices.",
  alternates: { canonical: "/whitepapers" },
};

const WHITEPAPER_ROUTES = [
  {
    match: "revenue leakage",
    href: "/revenue-leakage-in-physician-practices",
    tag: "Executive Research",
    cta: "Read Whitepaper",
  },
  {
    match: "moratorium",
    href: "/schedule-a-demo",
    tag: "Medicare Compliance",
    cta: "Request Full Whitepaper",
  },
  {
    match: "fee schedule",
    href: "/schedule-a-demo",
    tag: "CMS Policy Briefing",
    cta: "Request Full Whitepaper",
  },
];

export default function WhitepapersPage() {
  const sections = page?.sections ?? [];

  return (
    <>
      <PageHeroBanner
        badge="Research & Whitepapers"
        badgeIcon={<FileText className="w-3.5 h-3.5" aria-hidden="true" />}
        title={page?.hero.h1 || "Whitepapers"}
        subtitle={page?.hero.subtitle || undefined}
        description={
          page?.hero.intro ||
          "In-depth research and executive briefings designed to support informed revenue cycle decisions for U.S. medical practices."
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Whitepapers" },
        ]}
        compact
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sections.map((sec) => {
              const lower = sec.heading.toLowerCase();
              const matched = WHITEPAPER_ROUTES.find((r) => lower.includes(r.match));
              const href = matched?.href || "/schedule-a-demo";
              const tag = matched?.tag || "Whitepaper";
              const cta = matched?.cta || "Read More";

              return (
                <Link
                  key={sec.heading}
                  href={href}
                  className="group rounded-2xl border border-mist bg-white p-7 hover:border-teal/60 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-ice text-cobalt border border-mist mb-4">
                      {tag}
                    </span>
                    <h2 className="text-xl font-bold text-navy group-hover:text-cobalt transition-colors leading-snug">
                      {sec.heading}
                    </h2>
                    {sec.paragraphs.map((p, i) => (
                      <p key={i} className="mt-3 text-sm text-slate-body leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-mist inline-flex items-center gap-1.5 text-sm font-bold text-teal group-hover:text-cobalt">
                    <span>{cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <PreFooterCta />
    </>
  );
}
