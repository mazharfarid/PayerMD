import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { PreFooterCta } from "@/components/PreFooterCta";

export const metadata: Metadata = {
  title: "Healthcare Billing & RCM Whitepapers",
  description:
    "Access executive whitepapers on CMS fee schedules, Medicare enrollment rules, and eliminating revenue leakage in physician practices.",
  alternates: { canonical: "/whitepapers" },
};

const WHITEPAPERS = [
  {
    href: "/revenue-leakage-in-physician-practices",
    tag: "Executive Research",
    title: "Revenue Leakage in Physician Practices",
    excerpt:
      "How hidden billing gaps, unworked denials, and coding friction quietly erode collections — and a step-by-step framework to recover lost revenue.",
    cta: "Read Whitepaper",
  },
  {
    href: "/ai-in-medical-billing-how-intelligent-automation-is-reshaping-revenue-for-physician-practices",
    tag: "AI & RCM Operations",
    title: "AI in Medical Billing: Reshaping Revenue for Physician Practices",
    excerpt:
      "An executive guide to deploying AI-assisted claim scrubbing, denial intelligence, and automated eligibility checks without sacrificing compliance.",
    cta: "Read Guide",
  },
  {
    href: "/schedule-a-demo",
    tag: "CMS Policy Briefing",
    title: "CY 2027 Medicare Physician Fee Schedule & Enrollment Compliance Briefing",
    excerpt:
      "Request our executive briefing covering CMS reimbursement updates, Medicare enrollment rules, and operational impact for specialty clinics.",
    cta: "Request Briefing",
  },
];

export default function WhitepapersPage() {
  return (
    <>
      <section className="hero-mesh border-b border-mist py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-mist text-xs font-bold uppercase tracking-wider text-teal mb-4">
              <FileText className="w-3.5 h-3.5" />
              Research &amp; Whitepapers
            </span>
            <h1 className="text-[34px] sm:text-[46px] font-bold text-navy leading-[1.15]">
              Healthcare Billing &amp; RCM Whitepapers
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-body leading-relaxed">
              In-depth research and executive briefings designed to support informed revenue cycle decisions for U.S. medical practices.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHITEPAPERS.map((wp) => (
              <Link
                key={wp.title}
                href={wp.href}
                className="group rounded-2xl border border-mist bg-white p-7 hover:border-teal/60 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-ice text-cobalt border border-mist mb-4">
                    {wp.tag}
                  </span>
                  <h2 className="text-xl font-bold text-navy group-hover:text-cobalt transition-colors leading-snug">
                    {wp.title}
                  </h2>
                  <p className="mt-3 text-sm text-slate-body leading-relaxed">
                    {wp.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-mist inline-flex items-center gap-1.5 text-sm font-bold text-teal group-hover:text-cobalt">
                  <span>{wp.cta}</span>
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

