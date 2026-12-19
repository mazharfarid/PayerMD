import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import { BRAND } from "@/lib/content";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact PayerMD | Medical Billing Support & Solutions",
  description:
    "Connect with PayerMD to discuss medical billing solutions, request a consultation, or reach our Sheridan, WY headquarters.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="hero-mesh border-b border-mist py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-mist text-xs font-bold uppercase tracking-wider text-teal mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              Get in Touch
            </span>
            <h1 className="text-[34px] sm:text-[46px] font-bold text-navy leading-[1.15]">
              Revenue Cycle Questions? We&rsquo;re Here to Help.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-body leading-relaxed">
              Whether you’re exploring full-service RCM, troubleshooting claim denials, or looking for specialty billing support, our team responds within one business day.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Contact Info Cards */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-mist bg-ice/70 p-6 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-mist flex items-center justify-center text-teal shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-navy">Phone</h2>
                  <a
                    href={BRAND.phoneHref}
                    className="text-base font-semibold text-cobalt hover:text-teal transition-colors mt-0.5 block"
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
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-navy">Email</h2>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-base font-semibold text-cobalt hover:text-teal transition-colors mt-0.5 block"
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
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-navy">Headquarters</h2>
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
                  <Clock className="w-4 h-4" />
                  <span>Fast Onboarding</span>
                </div>
                <p className="text-sm text-white/85 leading-relaxed">
                  Switching billing partners doesn’t disrupt your cash flow. We integrate directly into your existing EHR within 5–10 business days.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-mist bg-white p-7 sm:p-9 shadow-lg shadow-navy/5">
                <h2 className="text-2xl font-bold text-navy mb-2">
                  Send Us a Message
                </h2>
                <p className="text-sm text-slate-body mb-6">
                  Reach out to our team and get expert billing support tailored to your practice.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

