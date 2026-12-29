import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ShieldCheck, Lock, CheckCircle2 } from "lucide-react";
import { SOLUTIONS_MENU, SPECIALTIES_MENU } from "@/data/navigation";
import { BRAND } from "@/lib/content";

export function Footer() {
  const allSolutions = SOLUTIONS_MENU.flatMap((g) => g.items);

  return (
    <footer className="bg-navy text-white/85 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block bg-white rounded-xl px-3.5 py-2 shadow-sm">
              <Image
                src="/images/payermd-logo.webp"
                alt="PayerMD Healthcare Logo"
                width={156}
                height={36}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/85 leading-relaxed max-w-sm">
              Technology-enabled medical billing and Revenue Cycle Management (RCM) for U.S. healthcare practices. Simplifying billing, amplifying revenue across all 50 states.
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-2.5 text-white/90 hover:text-aqua transition-colors"
              >
                <Phone className="w-4 h-4 text-aqua shrink-0" aria-hidden="true" />
                <span>{BRAND.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2.5 text-white/90 hover:text-aqua transition-colors"
              >
                <Mail className="w-4 h-4 text-aqua shrink-0" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-white/85">
                <MapPin className="w-4 h-4 text-aqua shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.address}</span>
              </div>
            </div>

            {/* Compliance Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 text-aqua border border-white/10">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                HIPAA Compliant
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 text-white/90 border border-white/10">
                <Lock className="w-3.5 h-3.5 text-aqua" aria-hidden="true" />
                SOC 2 Aligned
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 text-white/90 border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-aqua" aria-hidden="true" />
                All 50 U.S. States
              </span>
            </div>
          </div>

          {/* Solutions Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Solutions
            </h3>
            <ul className="space-y-1 text-sm">
              {allSolutions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-white/85 hover:text-aqua transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialties Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Specialties
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-y-1 gap-x-4 text-sm">
              {SPECIALTIES_MENU.slice(0, 9).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-white/85 hover:text-aqua transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/specialties"
                  className="inline-block py-1 text-aqua font-semibold hover:underline"
                >
                  View all 14+ specialties &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Resources Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/about" className="inline-block py-1 text-white/85 hover:text-aqua transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="inline-block py-1 text-white/85 hover:text-aqua transition-colors">
                  All Solutions
                </Link>
              </li>
              <li>
                <Link href="/blog" className="inline-block py-1 text-white/85 hover:text-aqua transition-colors">
                  RCM Blog
                </Link>
              </li>
              <li>
                <Link href="/whitepapers" className="inline-block py-1 text-white/85 hover:text-aqua transition-colors">
                  Whitepapers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-block py-1 text-white/85 hover:text-aqua transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/schedule-a-demo"
                  className="inline-block py-1 text-aqua font-semibold hover:underline"
                >
                  Request Demo
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/85">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.legalName}. All rights reserved. CPT&reg; is a registered trademark of the American Medical Association.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="py-1.5 inline-block hover:text-aqua transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="py-1.5 inline-block hover:text-aqua transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/sitemap.xml" className="py-1.5 inline-block hover:text-aqua transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

