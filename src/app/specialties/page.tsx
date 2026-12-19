import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { SpecialtyTabs } from "@/components/SpecialtyTabs";
import { PreFooterCta } from "@/components/PreFooterCta";

export const metadata: Metadata = {
  title: "Medical Billing Specialists for 60+ Specialty Practices",
  description:
    "Dedicated medical billing and coding teams for Behavioral Health, Cardiology, Internal Medicine, Primary Care, Psychiatry, Physical Therapy, Urgent Care, Oncology, and more.",
  alternates: { canonical: "/specialties" },
};

export default function SpecialtiesPage() {
  return (
    <>
      <section className="hero-mesh border-b border-mist py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-mist text-xs font-bold uppercase tracking-wider text-teal mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              60+ Supported Medical Specialties
            </span>
            <h1 className="text-[34px] sm:text-[46px] font-bold text-navy leading-[1.15]">
              Specialty-Focused Medical Billing Teams Built Around Your Clinical Workflows
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-body leading-relaxed">
              Generic billing misses specialty-specific modifiers, LCD/NCD policies, and prior authorization nuances. PayerMD assigns certified coders trained directly in your discipline.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SpecialtyTabs />
        </div>
      </section>

      <PreFooterCta
        title="Don’t See Your Specialty Listed?"
        subtitle="We support over 60 medical and surgical specialties nationwide. Connect with our team to discuss your exact CPT®, ICD-10-CM, and EHR workflows."
      />
    </>
  );
}

