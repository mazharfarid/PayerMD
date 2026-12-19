import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { SpecialtyTabs } from "@/components/SpecialtyTabs";
import { PreFooterCta } from "@/components/PreFooterCta";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "Medical Billing Specialists for 60+ Specialty Practices",
  description:
    "Dedicated medical billing and coding teams for Behavioral Health, Cardiology, Internal Medicine, Primary Care, Psychiatry, Physical Therapy, Urgent Care, Oncology, and more.",
  alternates: { canonical: "/specialties" },
};

export default function SpecialtiesPage() {
  return (
    <>
      <PageHeroBanner
        badge="60+ Supported Medical Specialties"
        badgeIcon={<ShieldCheck className="w-3.5 h-3.5" />}
        title="Specialty-Focused Medical Billing Teams Built Around Your Clinical Workflows"
        description="Generic billing misses specialty-specific modifiers, LCD/NCD policies, and prior authorization nuances. PayerMD assigns certified coders trained directly in your discipline."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Specialties" },
        ]}
      />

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

