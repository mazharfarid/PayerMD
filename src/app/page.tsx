import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Lock,
  HelpCircle,
} from "lucide-react";
import { SPECIALTIES_MENU, EHR_INTEGRATIONS } from "@/data/navigation";
import { getPageContent } from "@/lib/content";
import { DynamicIcon } from "@/components/IconMap";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { PreFooterCta } from "@/components/PreFooterCta";

const SOLUTION_LINKS: Record<string, { href: string; icon: string }> = {
  "appointment scheduling & benefits verification": {
    href: "/patient-benefits-eligibility",
    icon: "ShieldCheck",
  },
  "prior authorizations & referrals": {
    href: "/prior-authorizations-referrals",
    icon: "FileCheck2",
  },
  "claims coding & submission": {
    href: "/claims-coding-submission",
    icon: "FileSpreadsheet",
  },
  "denial management & ar recovery": {
    href: "/denial-ar-recovery",
    icon: "TrendingUp",
  },
  "patient billing & statements": {
    href: "/patient-billing-statements",
    icon: "Receipt",
  },
  "credentialing & payer enrollment": {
    href: "/credentialing",
    icon: "BadgeCheck",
  },
  "revenue cycle management": {
    href: "/revenue-cycle-management",
    icon: "Layers",
  },
  "reporting & analytics": {
    href: "/reporting-and-analytics",
    icon: "BarChart3",
  },
  "specialty billing services": {
    href: "/specialty-billing-programs",
    icon: "Stethoscope",
  },
};

const SPECIALTY_LINK_MAP = new Map(
  SPECIALTIES_MENU.map((s) => [s.title.toLowerCase(), s])
);

const HOME_FAQ_QUESTIONS = [
  "What revenue cycle functions does PayerMD support?",
  "How does PayerMD reduce claim denials and improve coding accuracy?",
  "Does PayerMD integrate with our existing EHR or Practice Management system?",
  "Is PayerMD HIPAA compliant?",
  "Which insurance payers does PayerMD support?",
  "How does PayerMD handle onboarding and transition from our current billing setup?",
  "How is PayerMD medical billing pricing structured?",
  "Can PayerMD help recover our aging Accounts Receivable (A/R)?",
  "How long does implementation take?",
];

export default function HomePage() {
  const home = getPageContent("home")!;
  const sections = home.sections;

  const solutionsSec = sections[0];
  const complianceSec = sections[1];
  const tailoredSec = sections[2];
  const challengesSec = sections[3];
  const specialtiesSec = sections[4];
  const resultsSec = sections[5];
  const outsourcedSec = sections[6];
  const controlSec = sections[7];
  const testimonialsSec = sections[8];
  const ehrSec = sections[9];
  const advancedSec = sections[10];
  const faqSec = sections[11];
  const contactSec = sections[12];

  return (
    <>
      {/* 1. FULL-BLEED CUREMD-STYLE HERO SECTION (100% Verbatim payermd.net Hero Text Overlaid Above Image) */}
      <section className="relative w-full min-h-[580px] lg:min-h-[650px] flex items-center overflow-hidden bg-navy-dark">
        <Image
          src="/images/hero-home-1.jpg"
          alt="PayerMD healthcare physician and revenue cycle specialist collaborating in a modern U.S. medical practice"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[72%_center] lg:object-center select-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#001B40]/95 via-[#002657]/82 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#001B40]/60 via-transparent to-transparent lg:from-[#001B40]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl animate-fade-up">
            {home.hero.subtitle && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs font-bold tracking-wide text-aqua mb-6">
                <span className="w-2 h-2 rounded-full bg-aqua" />
                <span>{home.hero.subtitle}</span>
              </div>
            )}

            <h1 className="text-[34px] sm:text-[44px] lg:text-[52px] font-bold text-white leading-[1.13] tracking-tight">
              {home.hero.h1}
            </h1>

            <p className="mt-5 text-[16px] sm:text-[18px] text-white/90 leading-[1.65] max-w-xl">
              {home.hero.intro}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link href="/schedule-a-demo" className="btn-demo btn-demo-lg">
                <span>Request Demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white border border-white/35 backdrop-blur-xs font-medium text-[15px] transition-all min-h-[50px]"
              >
                <span>Explore Solutions</span>
              </Link>
            </div>

            <div className="mt-10 pt-7 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-aqua shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">HIPAA Compliant</div>
                  <div className="text-[11px] text-white/85">End-to-end PHI security</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-aqua shrink-0">
                  <Lock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Trusted Since 2013</div>
                  <div className="text-[11px] text-white/85">All 50 U.S. states</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-aqua shrink-0">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">100+ EHR Systems</div>
                  <div className="text-[11px] text-white/85">Seamless integration</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION 0: Comprehensive Healthcare Billing and Management Services (9 Verbatim Cards) */}
      {solutionsSec && (
        <section className="py-16 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-14">
              {solutionsSec.subheading && (
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal mb-2.5">
                  {solutionsSec.subheading}
                </span>
              )}
              <h2 className="text-[28px] sm:text-[38px] font-semibold text-navy leading-[1.2]">
                {solutionsSec.heading}
              </h2>
              {solutionsSec.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 text-base text-slate-body leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {solutionsSec.items.map((item) => {
                const match = SOLUTION_LINKS[item.title.toLowerCase()];
                const href = match?.href || "/solutions";
                const icon = match?.icon || "Layers";
                return (
                  <Link
                    key={item.title}
                    href={href}
                    className="group relative bg-white rounded-2xl border border-mist p-7 hover:border-teal/60 hover:shadow-xl hover:shadow-navy/5 hover:-translate-y-0.5 transition-all flex flex-col justify-between overflow-hidden"
                  >
                    <span
                      className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-teal transition-colors"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-ice border border-mist flex items-center justify-center text-cobalt group-hover:bg-teal group-hover:text-white group-hover:border-teal transition-colors mb-5">
                        <DynamicIcon name={icon} className="w-6 h-6" />
                      </div>
                      <h3 className="text-[19px] sm:text-[21px] font-semibold text-navy group-hover:text-cobalt transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] text-slate-body leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-mist/70 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt group-hover:text-teal transition-colors">
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. SECTION 1: Compliance and Professional Standards */}
      {complianceSec && (
        <section className="py-14 lg:py-18 bg-ice border-y border-mist">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-[26px] sm:text-[34px] font-semibold text-navy leading-[1.2]">
              {complianceSec.heading}
            </h2>
            {complianceSec.paragraphs.map((p, i) => (
              <p key={i} className="mt-4 text-base text-slate-body leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* 4. SECTION 2: Tailored Medical Billing Solutions (Split with Dashboard Image + 4 Verbatim Items) */}
      {tailoredSec && (
        <section className="py-16 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-12">
              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border border-mist shadow-xl bg-white">
                  <Image
                    src="/images/feature-dashboard.jpg"
                    alt="PayerMD Claims Adjudication Timeline and Financial Growth Analytics Dashboard"
                    width={1408}
                    height={768}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </div>
              <div className="lg:col-span-6">
                {tailoredSec.subheading && (
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal mb-2.5">
                    {tailoredSec.subheading}
                  </span>
                )}
                <h2 className="text-[28px] sm:text-[36px] font-semibold text-navy leading-[1.2]">
                  {tailoredSec.heading}
                </h2>
                {tailoredSec.paragraphs.map((p, i) => (
                  <p key={i} className="mt-4 text-base text-slate-body leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {tailoredSec.items.map((item) => (
                <div
                  key={item.title}
                  className="bg-ice/60 rounded-2xl border border-mist p-6"
                >
                  <div className="w-8 h-1 rounded-full brand-gradient mb-4" />
                  <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. SECTION 3: Mid-Page Callout Banner */}
      {challengesSec && (
        <section className="py-14 bg-navy text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <h2 className="text-[26px] sm:text-[32px] font-bold text-white leading-snug">
                {challengesSec.heading}
              </h2>
              {challengesSec.paragraphs.map((p, i) => (
                <p key={i} className="mt-3 text-base text-white/85 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <Link href="/schedule-a-demo" className="btn-demo shrink-0">
              <span>Request Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      {/* 6. SECTION 4: Specialty Billing Services Designed for Complex Medical Practices (16 Verbatim Specialties) */}
      {specialtiesSec && (
        <section className="py-16 lg:py-24 bg-ice border-b border-mist">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              {specialtiesSec.subheading && (
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal mb-2.5">
                  {specialtiesSec.subheading}
                </span>
              )}
              <h2 className="text-[28px] sm:text-[38px] font-semibold text-navy leading-[1.2]">
                {specialtiesSec.heading}
              </h2>
              {specialtiesSec.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 text-base text-slate-body leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {specialtiesSec.items.map((item) => {
                const match = SPECIALTY_LINK_MAP.get(item.title.toLowerCase());
                const href = match?.href || "/specialties";
                const icon = match?.icon || "Stethoscope";
                return (
                  <Link
                    key={item.title}
                    href={href}
                    className="group bg-white rounded-2xl border border-mist p-5 hover:border-teal/60 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-xl bg-ice border border-mist flex items-center justify-center text-cobalt group-hover:bg-teal group-hover:text-white group-hover:border-teal transition-colors mb-4">
                        <DynamicIcon name={icon} className="w-5 h-5" />
                      </div>
                      <h3 className="text-[17px] font-semibold text-navy group-hover:text-cobalt transition-colors">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="text-sm text-slate-body mt-1.5 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal group-hover:text-cobalt">
                      <span>Explore specialty</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/specialties"
                className="inline-flex items-center gap-2 text-sm font-bold text-cobalt hover:text-teal transition-colors py-1"
              >
                <span>View all specialties</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 7. SECTION 5 & 6: Proven Results + Efficiency of Outsourced Billing (6 Verbatim Items) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {resultsSec && (
            <div className="max-w-3xl mx-auto text-center">
              {resultsSec.subheading && (
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal mb-2.5">
                  {resultsSec.subheading}
                </span>
              )}
              <h2 className="text-[28px] sm:text-[38px] font-semibold text-navy leading-[1.2]">
                {resultsSec.heading}
              </h2>
            </div>
          )}

          {outsourcedSec && (
            <div>
              <div className="max-w-3xl mb-10">
                <h2 className="text-[26px] sm:text-[34px] font-semibold text-navy leading-[1.2]">
                  {outsourcedSec.heading}
                </h2>
                {outsourcedSec.paragraphs.map((p, i) => (
                  <p key={i} className="mt-3.5 text-base text-slate-body leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {outsourcedSec.items.map((item) => (
                  <div
                    key={item.title}
                    className="bg-ice/60 rounded-2xl border border-mist p-6"
                  >
                    <div className="w-8 h-1 rounded-full brand-gradient mb-4" />
                    <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-body leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {controlSec && (
            <div className="rounded-2xl bg-ice border border-mist p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <h2 className="text-2xl sm:text-3xl font-semibold text-navy">
                  {controlSec.heading}
                </h2>
                {controlSec.paragraphs.map((p, i) => (
                  <p key={i} className="mt-3 text-base text-slate-body leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
              <Link href="/schedule-a-demo" className="btn-demo shrink-0">
                <span>Request Demo</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 8. SECTION 8: Trusted by Physicians and Healthcare Practices (7 Verbatim Testimonials) */}
      {testimonialsSec && (
        <section className="py-16 lg:py-24 bg-ice border-y border-mist">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-[28px] sm:text-[38px] font-semibold text-navy leading-[1.2]">
                {testimonialsSec.heading}
              </h2>
            </div>
            <TestimonialsCarousel quotes={testimonialsSec.paragraphs} />
          </div>
        </section>
      )}

      {/* 9. SECTION 9 & 10: Compatible With 100+ EHR Systems + Advanced Healthcare Billing Services */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {ehrSec && (
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-[26px] sm:text-[34px] font-semibold text-navy leading-[1.2]">
                {ehrSec.heading}
              </h2>
              {ehrSec.paragraphs.map((p, i) => (
                <p key={i} className="mt-4 text-base text-slate-body leading-relaxed">
                  {p}
                </p>
              ))}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-6 border-t border-mist">
                {EHR_INTEGRATIONS.map((ehr) => (
                  <span
                    key={ehr}
                    className="text-sm font-semibold text-navy/80"
                  >
                    {ehr}
                  </span>
                ))}
              </div>
            </div>
          )}

          {advancedSec && (
            <div>
              <div className="max-w-3xl mb-10">
                <h2 className="text-[26px] sm:text-[34px] font-semibold text-navy leading-[1.2]">
                  {advancedSec.heading}
                </h2>
                {advancedSec.paragraphs.map((p, i) => (
                  <p key={i} className="mt-3.5 text-base text-slate-body leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {advancedSec.items.map((item) => (
                  <div
                    key={item.title}
                    className="bg-ice/60 rounded-2xl border border-mist p-6"
                  >
                    <div className="w-8 h-1 rounded-full brand-gradient mb-4" />
                    <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-body leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 10. SECTION 11: Frequently Asked Questions (9 Verbatim Answers) */}
      {faqSec && faqSec.paragraphs.length > 0 && (
        <section className="py-16 lg:py-20 bg-ice border-t border-mist">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal mb-2">
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                Common Questions
              </span>
              <h2 className="text-[28px] sm:text-[34px] font-semibold text-navy">
                {faqSec.heading}
              </h2>
            </div>
            <div className="space-y-4">
              {faqSec.paragraphs.map((answer, idx) => (
                <details
                  key={idx}
                  className="group bg-white rounded-2xl border border-mist p-6 open:border-teal/60"
                >
                  <summary className="list-none flex items-center justify-between gap-4 cursor-pointer text-base font-bold text-navy min-h-[44px]">
                    <span>{HOME_FAQ_QUESTIONS[idx] || `Question ${idx + 1}`}</span>
                    <span
                      className="text-teal font-bold text-xl group-open:rotate-45 transition-transform"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3.5 text-[15px] text-slate-body leading-relaxed border-t border-mist pt-3.5">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. SECTION 12: Pre-Footer Conversion Banner (Verbatim Contact Us copy) */}
      <PreFooterCta
        title={contactSec?.heading || "Contact Us"}
        subtitle={
          contactSec?.paragraphs[0] ||
          "Schedule a personalized Revenue Cycle Management walkthrough with our U.S. billing specialists."
        }
      />
    </>
  );
}
