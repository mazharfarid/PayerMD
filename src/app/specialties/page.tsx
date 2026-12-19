import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { getPageContent } from "@/lib/content";
import { SpecialtyTabs } from "@/components/SpecialtyTabs";
import { PreFooterCta } from "@/components/PreFooterCta";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { PageSectionsList } from "@/components/PageSectionsList";

const page = getPageContent("specialties");

export const metadata: Metadata = {
  title:
    page?.title.replace(/\s*\|\s*PayerMD\s*$/i, "") ||
    "Medical Billing Specialists for Complex Specialty Workflows",
  description:
    page?.description ||
    "Dedicated medical billing and coding teams for Behavioral Health, Cardiology, Internal Medicine, Primary Care, Psychiatry, Physical Therapy, Urgent Care, Oncology, and more.",
  alternates: { canonical: "/specialties" },
};

export default function SpecialtiesPage() {
  const hero = page?.hero;

  return (
    <>
      <PageHeroBanner
        badge="60+ Supported Medical Specialties"
        badgeIcon={<ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />}
        title={hero?.h1 || "Medical Billing Specialists for Complex Specialty Workflows"}
        subtitle={hero?.subtitle || undefined}
        description={hero?.intro || undefined}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Specialties" },
        ]}
      />

      {/* Interactive Specialties Directory */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SpecialtyTabs />
        </div>
      </section>

      {/* Full Original PayerMD Specialties Content Sections & FAQs */}
      {page && (
        <PageSectionsList sections={page.sections} faqs={page.faqs} startAlt />
      )}

      <PreFooterCta
        title="Talk With a Team That Understands Your Specialty"
        subtitle="We support over 60 medical and surgical specialties nationwide. Connect with our team to discuss your exact CPT®, ICD-10-CM, and EHR workflows."
      />
    </>
  );
}
