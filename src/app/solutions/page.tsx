import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SOLUTIONS_MENU } from "@/data/navigation";
import { getPageContent } from "@/lib/content";
import { DynamicIcon } from "@/components/IconMap";
import { PreFooterCta } from "@/components/PreFooterCta";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { PageSectionsList } from "@/components/PageSectionsList";

const page = getPageContent("solutions");

export const metadata: Metadata = {
  title:
    page?.title.replace(/\s*\|\s*PayerMD\s*$/i, "") ||
    "Advanced Medical Billing Solutions Across the Revenue Cycle",
  description:
    page?.description ||
    "Explore PayerMD's complete suite of Revenue Cycle Management solutions across billing, coding, credentialing, denials, A/R, and analytics.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  const hero = page?.hero;

  return (
    <>
      <PageHeroBanner
        badge="Complete RCM Suite"
        badgeIcon={<ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />}
        title={hero?.h1 || "Advanced Medical Billing Solutions Across the Revenue Cycle"}
        subtitle={hero?.subtitle || undefined}
        description={hero?.intro || undefined}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions" },
        ]}
        actions={
          <Link href="/schedule-a-demo" className="btn-demo btn-demo-lg">
            <span>Request Demo</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* Interactive Solutions Navigation Directory */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {SOLUTIONS_MENU.map((group) => (
            <div key={group.label}>
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-12 h-1 rounded-full brand-gradient mb-3" />
                <h2 className="text-2xl sm:text-3xl font-semibold text-navy">
                  {group.label}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group bg-white rounded-2xl border border-mist p-8 hover:border-teal/60 hover:shadow-lg transition-all flex flex-col items-center justify-between text-center"
                  >
                    <div className="flex flex-col items-center">
                      <div className="w-14 h-14 rounded-xl bg-ice border border-mist flex items-center justify-center text-cobalt group-hover:bg-teal group-hover:text-white group-hover:border-teal transition-colors mb-5">
                        <DynamicIcon name={item.icon} className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-semibold text-navy group-hover:text-cobalt transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[15px] text-slate-body leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 w-full border-t border-mist/70 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-cobalt group-hover:text-teal">
                      <span>View solution details</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full Original PayerMD Solutions Content Sections */}
      {page && (
        <PageSectionsList sections={page.sections} faqs={page.faqs} startAlt />
      )}

      <PreFooterCta />
    </>
  );
}
