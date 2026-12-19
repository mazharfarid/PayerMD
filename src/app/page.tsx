import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  TrendingUp,
  Lock,
  Sparkles,
  BarChart3,
  FileCheck2,
  Layers,
} from "lucide-react";
import { SOLUTIONS_MENU, EHR_INTEGRATIONS } from "@/data/navigation";
import { DynamicIcon } from "@/components/IconMap";
import { SpecialtyTabs } from "@/components/SpecialtyTabs";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { PreFooterCta } from "@/components/PreFooterCta";

const METRICS = [
  {
    value: "99.2%",
    label: "First-Pass Claim Acceptance",
    subtext: "Clean claims scrubbed before submission",
  },
  {
    value: "< 48 hrs",
    label: "Claim Turnaround Time",
    subtext: "Rapid charge-to-claim lifecycle",
  },
  {
    value: "35%",
    label: "Faster A/R Recovery",
    subtext: "Proactive denial appeals & follow-up",
  },
  {
    value: "60+",
    label: "Medical Specialties",
    subtext: "Dedicated certified coding pods nationwide",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Eligibility & Prior Auth",
    desc: "Automated insurance verification and payer authorization tracking prior to patient arrival.",
  },
  {
    step: "02",
    title: "Certified Coding & Scrubbing",
    desc: "CPT®, ICD-10-CM, and HCPCS validation against payer-specific edits for maximum clean-claim rates.",
  },
  {
    step: "03",
    title: "Denial Prevention & A/R Recovery",
    desc: "Root-cause denial detection, timely appeals, and aggressive aging A/R resolution.",
  },
  {
    step: "04",
    title: "Real-Time Financial Analytics",
    desc: "Executive KPI dashboards showing collections, payer mix, and reimbursement velocity.",
  },
];

export default function HomePage() {
  const allSolutions = SOLUTIONS_MENU.flatMap((g) => g.items);

  return (
    <>
      {/* 1. FULL-BLEED CUREMD-STYLE HERO SECTION (Text Overlaid Above Full-Width Hero Image) */}
      <section className="relative w-full min-h-[580px] lg:min-h-[660px] flex items-center overflow-hidden bg-navy-dark">
        {/* Full-Width Edge-to-Edge Background Image */}
        <Image
          src="/images/hero-home-1.jpg"
          alt="PayerMD healthcare physician and revenue cycle specialist collaborating in a modern U.S. medical practice"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[72%_center] lg:object-center select-none"
        />

        {/* Directional Navy Gradient Scrim so left-aligned text pops crisply over image */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#001B40]/95 via-[#002657]/80 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#001B40]/60 via-transparent to-transparent lg:from-[#001B40]/35"
          aria-hidden="true"
        />

        {/* Overlaid Hero Text Content */}
        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs font-bold tracking-wide text-aqua mb-6">
              <span className="w-2 h-2 rounded-full bg-aqua" />
              <span>Technology-Enabled Medical Billing &amp; RCM</span>
            </div>

            <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-bold text-white leading-[1.12] tracking-tight">
              Transforming Revenue Cycle Management &amp;{" "}
              <span className="text-aqua">Payer Solutions</span>
            </h1>

            <p className="mt-5 text-[16px] sm:text-[18px] text-white/85 leading-[1.65] max-w-xl">
              PayerMD empowers U.S. healthcare practices with AI-assisted revenue cycle workflows, certified medical coding, proactive denial recovery, and real-time financial visibility —{" "}
              <strong className="font-semibold text-white">
                Simplifying Billing, Amplifying Revenue.
              </strong>
            </p>

            {/* Primary & Secondary CureMD-Style Pill CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link href="/schedule-a-demo" className="btn-demo btn-demo-lg">
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-xs font-semibold text-[15px] transition-all min-h-[50px]"
              >
                <span>Explore Solutions</span>
              </Link>
            </div>

            {/* Trust Badges Strip Overlaid Inside Hero */}
            <div className="mt-10 pt-7 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-aqua shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">HIPAA Compliant</div>
                  <div className="text-[11px] text-white/70">End-to-end PHI security</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-aqua shrink-0">
                  <Lock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">SOC 2 Aligned</div>
                  <div className="text-[11px] text-white/70">Audited billing controls</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-aqua shrink-0">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">99.2% Accuracy</div>
                  <div className="text-[11px] text-white/70">First-pass claim acceptance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY METRICS & EHR INTEGRATIONS BAND (#F4F8FB Ice Tint) */}
      <section className="bg-ice border-b border-mist py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-mist shadow-sm grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-mist">
            {METRICS.map((m) => (
              <div key={m.label} className="p-6 lg:p-7 text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-teal tracking-tight">
                  {m.value}
                </div>
                <div className="mt-2 text-sm font-bold text-navy">{m.label}</div>
                <div className="mt-1 text-xs text-slate-body">{m.subtext}</div>
              </div>
            ))}
          </div>

          {/* Seamless EHR Integrations Ribbon */}
          <div className="mt-10 pt-8 border-t border-mist/90">
            <p className="text-center text-xs font-bold uppercase tracking-wider text-slate-body mb-4">
              Seamless Integration With Leading EHR &amp; Practice Management Systems
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {EHR_INTEGRATIONS.map((ehr) => (
                <span
                  key={ehr}
                  className="text-sm font-semibold text-navy/70 hover:text-cobalt transition-colors"
                >
                  {ehr}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SOLUTIONS & SERVICES GRID (3-Column CureMD Cards) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal mb-2.5">
              End-to-End Revenue Cycle Solutions
            </span>
            <h2 className="text-[28px] sm:text-[38px] font-semibold text-navy leading-[1.2]">
              Comprehensive Healthcare Billing Built to Maximize Collections
            </h2>
            <p className="mt-4 text-base text-slate-body leading-relaxed">
              From appointment eligibility checks and prior authorizations to certified coding, denial appeals, and patient statements — every step optimized for your practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allSolutions.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative bg-white rounded-2xl border border-mist p-7 hover:border-teal/60 hover:shadow-xl hover:shadow-navy/5 hover:-translate-y-0.5 transition-all flex flex-col justify-between overflow-hidden"
              >
                <span
                  className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-teal transition-colors"
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-ice border border-mist flex items-center justify-center text-cobalt group-hover:bg-teal group-hover:text-white group-hover:border-teal transition-colors">
                      <DynamicIcon name={item.icon} className="w-6 h-6" />
                    </div>
                    {item.badge && (
                      <span className="text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-teal/15 text-teal-deep">
                        {item.badge}
                      </span>
                    )}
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
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ALTERNATING DEEP-DIVE FEATURE SECTIONS */}
      <section className="py-16 lg:py-24 bg-ice border-y border-mist">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
          {/* Split Block 1: Image Left / Text Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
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
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal mb-3">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>AI-Assisted RCM &amp; Human Oversight</span>
              </div>
              <h2 className="text-[28px] sm:text-[36px] font-semibold text-navy leading-[1.2]">
                Intelligent Claim Scrubbing &amp; Real-Time Revenue Visibility
              </h2>
              <p className="mt-4 text-base text-slate-body leading-relaxed">
                PayerMD pairs experienced U.S. medical billing specialists with intelligent claim validation, denial pattern detection, and live executive analytics — eliminating blind spots across your entire revenue cycle.
              </p>

              <ul className="mt-6 space-y-3.5">
                {[
                  "Automated pre-submission checks catch missing modifiers, coding mismatches, and payer rule updates before claims leave your EHR.",
                  "Denial trend intelligence surfaces recurring payer roadblocks so root causes are fixed permanently.",
                  "Reimbursement variance monitoring flags underpayments and payer contract discrepancies immediately.",
                  "Transparent KPI dashboards track clean-claim rate, days in A/R, and net collections in real time.",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-teal shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] text-navy/90 leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/revenue-cycle-management"
                  className="inline-flex items-center gap-2 text-sm font-bold text-cobalt hover:text-teal transition-colors"
                >
                  <span>Explore Revenue Cycle Management</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Split Block 2: Text Left / Structured Workflow Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal mb-3">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Structured 4-Stage Billing Engine</span>
              </div>
              <h2 className="text-[28px] sm:text-[36px] font-semibold text-navy leading-[1.2]">
                From Patient Access to Final Payment — Zero Gaps
              </h2>
              <p className="mt-4 text-base text-slate-body leading-relaxed">
                Most practices lose 5–12% of net revenue to preventable eligibility errors, missed authorizations, and unworked 90+ day A/R. Our structured workflow closes every leak.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl border border-mist p-4">
                  <Clock className="w-5 h-5 text-teal mb-2" aria-hidden="true" />
                  <div className="text-lg font-bold text-navy">24–48h</div>
                  <div className="text-xs text-slate-body">Charge entry to claim submission</div>
                </div>
                <div className="bg-white rounded-xl border border-mist p-4">
                  <TrendingUp className="w-5 h-5 text-cobalt mb-2" aria-hidden="true" />
                  <div className="text-lg font-bold text-navy">100%</div>
                  <div className="text-xs text-slate-body">Denied claims worked &amp; appealed</div>
                </div>
              </div>

              <div className="mt-7">
                <Link
                  href="/denial-ar-recovery"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy hover:bg-navy-dark text-white text-sm font-semibold transition-colors min-h-[44px]"
                >
                  <span>See Denial &amp; A/R Recovery</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WORKFLOW_STEPS.map((w) => (
                <div
                  key={w.step}
                  className="bg-white rounded-2xl border border-mist p-6 shadow-xs hover:border-teal/50 hover:shadow-md transition-all"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg brand-gradient text-white text-xs font-extrabold mb-4">
                    {w.step}
                  </span>
                  <h3 className="text-lg font-semibold text-navy">{w.title}</h3>
                  <p className="mt-2 text-sm text-slate-body leading-relaxed">
                    {w.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SPECIALTIES & PRACTICE TYPES (Interactive Tabs/Pills) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal mb-2.5">
              Specialty-Tailored Billing Expertise
            </span>
            <h2 className="text-[28px] sm:text-[38px] font-semibold text-navy leading-[1.2]">
              Dedicated Billing Teams Across 60+ Medical Specialties
            </h2>
            <p className="mt-4 text-base text-slate-body leading-relaxed">
              Every specialty carries unique CPT® modifiers, payer policies, and documentation nuances. Select your discipline to see how PayerMD protects your reimbursement.
            </p>
          </div>

          <SpecialtyTabs />

          <div className="mt-10 text-center">
            <Link
              href="/specialties"
              className="inline-flex items-center gap-2 text-sm font-bold text-cobalt hover:text-teal transition-colors"
            >
              <span>View full Specialties directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. COMPLIANCE & AUDIT TRUST BAR */}
      <section className="py-14 bg-ice border-t border-mist">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-mist p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-ice text-teal flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy">HIPAA &amp; HITECH Safeguards</h3>
                <p className="text-sm text-slate-body mt-1">
                  Strict access controls, encrypted data transmission, and BAA-backed operations protecting every patient record.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-mist p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-ice text-cobalt flex items-center justify-center shrink-0">
                <FileCheck2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy">AAPC &amp; AHIMA Aligned Coding</h3>
                <p className="text-sm text-slate-body mt-1">
                  Compliant ICD-10-CM, CPT&reg;, and HCPCS coding with multi-tier quality audits to keep your practice audit-ready.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-mist p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-ice text-teal flex items-center justify-center shrink-0">
                <BarChart3 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy">Full Financial Transparency</h3>
                <p className="text-sm text-slate-body mt-1">
                  No black-box billing. Track every claim, denial reason, and payer remittance with dedicated account reviews.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS & SUCCESS STORIES */}
      <section className="py-16 lg:py-24 bg-white border-t border-mist">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal mb-2.5">
              Voices From Our Partner Practices
            </span>
            <h2 className="text-[28px] sm:text-[38px] font-semibold text-navy leading-[1.2]">
              Trusted by Independent Physicians &amp; Multi-Location Clinics
            </h2>
            <p className="mt-4 text-base text-slate-body leading-relaxed">
              See how structured revenue cycle workflows, compliant coding, and responsive billing managers transform practice cash flow.
            </p>
          </div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* 8. PRE-FOOTER CONVERSION BANNER */}
      <PreFooterCta />
    </>
  );
}
