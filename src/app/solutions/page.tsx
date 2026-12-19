import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SOLUTIONS_MENU } from "@/data/navigation";
import { DynamicIcon } from "@/components/IconMap";
import { PreFooterCta } from "@/components/PreFooterCta";

export const metadata: Metadata = {
  title: "Medical Billing Solutions for U.S. Healthcare Practices",
  description:
    "Explore PayerMD's complete suite of Revenue Cycle Management solutions: eligibility verification, prior authorizations, coding, denial management, credentialing, and analytics.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <section className="hero-mesh border-b border-mist py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-mist text-xs font-bold uppercase tracking-wider text-teal mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              Complete RCM Suite
            </span>
            <h1 className="text-[34px] sm:text-[46px] font-bold text-navy leading-[1.15]">
              Medical Billing &amp; Revenue Cycle Solutions Built for Speed and Accuracy
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-body leading-relaxed">
              Choose full-service end-to-end Revenue Cycle Management or modular billing support tailored to your practice’s EHR, specialty, and payer mix.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {SOLUTIONS_MENU.map((group) => (
            <div key={group.label}>
              <div className="flex items-center gap-3 mb-7">
                <div className="w-2 h-7 rounded-full brand-gradient" />
                <h2 className="text-2xl sm:text-3xl font-semibold text-navy">
                  {group.label}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group bg-white rounded-2xl border border-mist p-7 hover:border-teal/60 hover:shadow-lg transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-ice border border-mist flex items-center justify-center text-cobalt group-hover:bg-teal group-hover:text-white group-hover:border-teal transition-colors mb-5">
                        <DynamicIcon name={item.icon} className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-semibold text-navy group-hover:text-cobalt transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] text-slate-body leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-mist/70 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt group-hover:text-teal">
                      <span>View solution details</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <PreFooterCta />
    </>
  );
}

