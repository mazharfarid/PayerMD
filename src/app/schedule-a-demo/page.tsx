import type { Metadata } from "next";
import Image from "next/image";
import {
  CheckCircle2,
  ShieldCheck,
  BarChart3,
  Zap,
  Lock,
  TrendingUp,
} from "lucide-react";
import { getPageContent } from "@/lib/content";
import { DemoForm } from "@/components/DemoForm";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";

const page = getPageContent("schedule-a-demo");

export const metadata: Metadata = {
  title:
    page?.title.replace(/\s*\|\s*PayerMD\s*$/i, "") ||
    "See PayerMD in Action",
  description:
    page?.description ||
    "Schedule a personalized demo with PayerMD's Revenue Cycle Management experts to review billing workflows, denials, A/R, coding, and revenue priorities.",
  alternates: { canonical: "/schedule-a-demo" },
};

const ICON_SEQUENCE = [BarChart3, Zap, CheckCircle2, Lock, TrendingUp];

export default function ScheduleDemoPage() {
  const hero = page?.hero;
  const differenceIntro = page?.sections[0];
  const highlightSections = (page?.sections ?? []).slice(1, 6);
  const voicesSection = page?.sections[6];

  return (
    <>
      <section className="relative w-full overflow-hidden bg-navy-dark border-b border-navy/20 py-14 lg:py-20">
        <Image
          src="/images/hero-inner.jpg"
          alt="PayerMD Revenue Cycle Management consultation"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center select-none opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#001B40]/95 via-[#002657]/90 to-[#002657]/75"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Pitch — 100% verbatim from site-content.json */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs font-bold uppercase tracking-wider text-aqua mb-4">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                {differenceIntro?.heading || "See The PayerMD Difference"}
              </span>
              <h1 className="text-[34px] sm:text-[46px] font-bold text-white leading-[1.15]">
                {hero?.h1 || "See PayerMD in Action"}
              </h1>
              {hero?.subtitle && (
                <p className="mt-3 text-lg sm:text-xl font-semibold text-aqua leading-snug">
                  {hero.subtitle}
                </p>
              )}
              <p className="mt-4 text-base text-white/90 leading-relaxed">
                {hero?.intro}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {highlightSections.map((sec, idx) => {
                  const Icon = ICON_SEQUENCE[idx % ICON_SEQUENCE.length];
                  return (
                    <div
                      key={sec.heading}
                      className="bg-white/[0.08] backdrop-blur-xs rounded-2xl border border-white/15 p-5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/10 text-aqua flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h2 className="text-base font-bold text-white">{sec.heading}</h2>
                      <p className="mt-1.5 text-xs text-white/85 leading-relaxed">
                        {sec.paragraphs[0]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-mist bg-white p-7 sm:p-9 shadow-xl shadow-navy/8">
                <h2 className="text-2xl font-bold text-navy mb-1.5">
                  Request Demo
                </h2>
                <p className="text-sm text-slate-body mb-6">
                  {differenceIntro?.subheading ||
                    "Eliminate inefficiencies, safeguard compliance, and achieve measurable revenue gains without added complexity."}
                </p>
                <DemoForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-[28px] sm:text-[34px] font-semibold text-navy">
              {voicesSection?.heading || "Voices from Our Partner Practices"}
            </h2>
            <p className="mt-3 text-base text-slate-body">
              {voicesSection?.paragraphs[0] ||
                "From independent practices to multi-location providers, our partners share how structured billing, compliance focus, and responsive support make a measurable difference."}
            </p>
          </div>
          <TestimonialsCarousel />
        </div>
      </section>
    </>
  );
}
