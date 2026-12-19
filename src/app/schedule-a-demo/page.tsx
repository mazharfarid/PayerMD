import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, BarChart3, Zap, Lock } from "lucide-react";
import { DemoForm } from "@/components/DemoForm";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";

export const metadata: Metadata = {
  title: "Schedule a Billing Consultation & Demo",
  description:
    "Schedule a personalized demo with PayerMD's Revenue Cycle Management experts to review billing workflows, denials, A/R, coding, and revenue priorities.",
  alternates: { canonical: "/schedule-a-demo" },
};

const HIGHLIGHTS = [
  {
    icon: BarChart3,
    title: "Real-Time Insights",
    desc: "Explore AI-assisted RCM dashboards, payer mix visibility, and transparent weekly KPIs.",
  },
  {
    icon: Zap,
    title: "Faster Claim Processing",
    desc: "See how scrubbed clean claims reduce rejections and accelerate reimbursements.",
  },
  {
    icon: CheckCircle2,
    title: "Tailored for Your Specialty",
    desc: "Learn how PayerMD adapts coding, prior auths, and follow-up directly inside your EHR.",
  },
  {
    icon: Lock,
    title: "HIPAA Compliance & Accuracy",
    desc: "Understand our multi-tier coding audits and end-to-end PHI protection standards.",
  },
];

export default function ScheduleDemoPage() {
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
            {/* Left Pitch */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs font-bold uppercase tracking-wider text-aqua mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                Personalized RCM Walkthrough
              </span>
              <h1 className="text-[34px] sm:text-[46px] font-bold text-white leading-[1.15]">
                See PayerMD in Action
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
                Experience smarter medical billing, faster reimbursements, and seamless Revenue Cycle Management. Book a consultation with our U.S. billing specialists and get a complimentary billing health assessment.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {HIGHLIGHTS.map((h) => {
                  const Icon = h.icon;
                  return (
                    <div
                      key={h.title}
                      className="bg-white/[0.07] backdrop-blur-xs rounded-2xl border border-white/15 p-5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/10 text-aqua flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h2 className="text-base font-bold text-white">{h.title}</h2>
                      <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                        {h.desc}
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
                  Request Your Free Demo
                </h2>
                <p className="text-sm text-slate-body mb-6">
                  Fill out the form below and a senior PayerMD billing manager will contact you within 1 business day.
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
              Voices from Our Partner Practices
            </h2>
            <p className="mt-3 text-base text-slate-body">
              From independent practices to multi-location clinics, see how PayerMD drives measurable revenue gains.
            </p>
          </div>
          <TestimonialsCarousel />
        </div>
      </section>
    </>
  );
}

