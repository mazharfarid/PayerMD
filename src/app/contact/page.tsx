import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import { BRAND, getPageContent } from "@/lib/content";
import { ContactForm } from "@/components/ContactForm";
import { PageHeroBanner } from "@/components/PageHeroBanner";

const page = getPageContent("contact");

export const metadata: Metadata = {
  title:
    page?.title.replace(/\s*\|\s*PayerMD\s*$/i, "") ||
    "Contact Us",
  description:
    page?.description ||
    "Connect with PayerMD to discuss medical billing solutions, request a consultation, or reach our Sheridan, WY headquarters.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const touchSection = page?.sections[0];
  const formSection = page?.sections[1];
  const introItem = touchSection?.items[0];

  return (
    <>
      <PageHeroBanner
        badge={touchSection?.heading || "Get in Touch with PayerMD"}
        badgeIcon={<ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />}
        title={page?.hero.h1 || "Contact Us"}
        subtitle={introItem?.title || "Revenue Cycle Questions? We’re Here to Help."}
        description={
          introItem?.description ||
          "Whether you’re exploring our services, troubleshooting a claim, or looking for a customized revenue cycle solution, our team is ready to assist."
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        compact
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Contact Info Cards */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-mist bg-ice/70 p-6 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-mist flex items-center justify-center text-teal shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-navy">Phone</h2>
                  <a
                    href={BRAND.phoneHref}
                    className="text-base font-semibold text-cobalt hover:text-teal transition-colors mt-0.5 inline-block py-0.5"
                  >
                    {BRAND.phone}
                  </a>
                  <p className="text-xs text-slate-body mt-1">
                    Availability: {BRAND.hours}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-mist bg-ice/70 p-6 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-mist flex items-center justify-center text-cobalt shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-navy">Email</h2>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-base font-semibold text-cobalt hover:text-teal transition-colors mt-0.5 inline-block py-0.5"
                  >
                    {BRAND.email}
                  </a>
                  <p className="text-xs text-slate-body mt-1">
                    Response Time: Typically within 24 hours
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-mist bg-ice/70 p-6 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-mist flex items-center justify-center text-teal shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-navy">Our Headquarters &amp; Location</h2>
                  <p className="text-sm font-medium text-navy mt-0.5">
                    {BRAND.address}
                  </p>
                  <p className="text-xs text-slate-body mt-1">
                    Visiting Hours: {BRAND.visitingHours}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-navy text-white p-6">
                <div className="flex items-center gap-2 text-aqua text-xs font-bold uppercase tracking-wider mb-2">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>Live Chat &amp; Instant Support</span>
                </div>
                <p className="text-sm text-white/90 leading-relaxed">
                  Availability: {BRAND.hours}. Switching billing partners doesn&rsquo;t disrupt your cash flow — we integrate directly into your existing EHR within 5–10 business days.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-mist bg-white p-7 sm:p-9 shadow-lg shadow-navy/5">
                <h2 className="text-2xl font-bold text-navy mb-2">
                  {formSection?.heading || "Send Us a Message"}
                </h2>
                <p className="text-sm text-slate-body mb-6">
                  {formSection?.paragraphs[0] ||
                    "Reach out to our team and get expert billing support tailored to your practice."}
                </p>
                <ContactForm />
                {formSection?.paragraphs[1] && (
                  <p className="mt-4 text-xs text-slate-body">
                    {formSection.paragraphs[1]}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
