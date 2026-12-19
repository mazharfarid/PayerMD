import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { BRAND } from "@/lib/content";

export function PreFooterCta({
  title = "Ready to Eliminate Revenue Leakage and Accelerate Reimbursements?",
  subtitle = "Schedule a personalized Revenue Cycle Management walkthrough with our U.S. billing specialists and receive a complimentary practice billing health review.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative bg-navy overflow-hidden">
      {/* Subtle Brand Gradient Glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20 blur-3xl brand-gradient"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-15 blur-3xl bg-cobalt"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-aqua mb-3">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>HIPAA-Compliant &bull; Nationwide U.S. Billing Support</span>
            </div>
            <h2 className="text-[28px] sm:text-[36px] font-bold text-white leading-[1.2]">
              {title}
            </h2>
            <p className="mt-4 text-base text-white/80 leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
            <Link
              href="/schedule-a-demo"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-teal hover:bg-teal-deep text-white font-semibold text-base shadow-lg transition-colors min-h-[52px]"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-base transition-colors min-h-[52px]"
            >
              <Phone className="w-4 h-4 text-aqua" aria-hidden="true" />
              <span>{BRAND.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

