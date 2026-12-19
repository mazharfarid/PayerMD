"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  ShieldCheck,
  ArrowRight,
  Lock,
} from "lucide-react";
import {
  SOLUTIONS_MENU,
  SPECIALTIES_MENU,
  RESOURCES_MENU,
  COMPANY_MENU,
} from "@/data/navigation";
import { DynamicIcon } from "./IconMap";

type MenuKey = "solutions" | "specialties" | "resources" | "company" | null;

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full">
      {/* Skip to content link for WCAG 2.1 AA */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Top Utility Ribbon */}
      <div className="bg-navy text-white/90 text-xs border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="tel:+18338347233"
              className="inline-flex items-center gap-1.5 hover:text-aqua transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-aqua" aria-hidden="true" />
              <span>+1 (833) 834-7233</span>
            </a>
            <a
              href="mailto:info@payermd.net"
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-aqua transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-aqua" aria-hidden="true" />
              <span>info@payermd.net</span>
            </a>
          </div>

          <div className="flex items-center gap-4 sm:gap-5">
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/80">
              <ShieldCheck className="w-3.5 h-3.5 text-aqua" aria-hidden="true" />
              HIPAA Compliant RCM
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-white/90 hover:text-aqua transition-colors font-medium"
            >
              <Lock className="w-3 h-3 text-aqua" aria-hidden="true" />
              <span>Client Support</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div
        className={`backdrop-blur-md transition-all duration-200 border-b ${
          scrolled
            ? "bg-white/95 border-mist shadow-sm"
            : "bg-white/98 border-mist/70"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-md"
            aria-label="PayerMD Home"
          >
            <Image
              src="/images/logo.png"
              alt="PayerMD Healthcare Logo"
              width={176}
              height={44}
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Center Mega-Menu Triggers */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {(
              [
                { key: "solutions", label: "Solutions" },
                { key: "specialties", label: "Specialties" },
                { key: "resources", label: "Resources" },
                { key: "company", label: "About" },
              ] as const
            ).map(({ key, label }) => {
              const isOpen = openMenu === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onMouseEnter={() => setOpenMenu(key)}
                  onClick={() => setOpenMenu(isOpen ? null : key)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[15px] font-semibold transition-colors cursor-pointer ${
                    isOpen
                      ? "text-cobalt bg-ice"
                      : "text-navy hover:text-cobalt hover:bg-ice/70"
                  }`}
                >
                  {label}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-teal" : "text-slate-body/70"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-navy border border-mist rounded-lg hover:border-cobalt hover:text-cobalt transition-colors min-h-[44px]"
            >
              Contact Us
            </Link>
            <Link
              href="/schedule-a-demo"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-teal hover:bg-teal-deep rounded-lg shadow-sm transition-colors min-h-[44px]"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Button (>= 44px touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-navy hover:bg-ice border border-mist transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Desktop Mega-Menu Dropdown Panels */}
        {openMenu && (
          <div
            onMouseLeave={() => setOpenMenu(null)}
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-mist shadow-xl"
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-7">
              {openMenu === "solutions" && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-9 grid grid-cols-3 gap-6">
                    {SOLUTIONS_MENU.map((group) => (
                      <div key={group.label}>
                        <p className="text-xs font-bold uppercase tracking-wider text-teal mb-3 px-2">
                          {group.label}
                        </p>
                        <ul className="space-y-1">
                          {group.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={() => setOpenMenu(null)}
                                className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-ice transition-colors"
                              >
                                <div className="mt-0.5 w-9 h-9 rounded-lg bg-ice group-hover:bg-white border border-mist flex items-center justify-center text-cobalt group-hover:text-teal shrink-0 transition-colors">
                                  <DynamicIcon name={item.icon} className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold text-navy group-hover:text-cobalt transition-colors">
                                      {item.title}
                                    </span>
                                    {item.badge && (
                                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-teal/15 text-teal-deep">
                                        {item.badge}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-body mt-0.5 leading-snug">
                                    {item.description}
                                  </p>
                                </div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="col-span-3 rounded-2xl bg-navy text-white p-6 flex flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-aqua mb-2">
                        <ShieldCheck className="w-4 h-4" />
                        Free Revenue Cycle Audit
                      </span>
                      <h3 className="text-lg font-bold text-white leading-snug">
                        Uncover Hidden Revenue Leakage in 48 Hours
                      </h3>
                      <p className="text-xs text-white/80 mt-2 leading-relaxed">
                        Our certified RCM specialists review your denials, aging A/R, and payer mix to pinpoint immediate collection gains.
                      </p>
                    </div>
                    <div className="mt-5 flex flex-col gap-2">
                      <Link
                        href="/schedule-a-demo"
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-lg bg-teal hover:bg-teal-deep text-white text-sm font-semibold transition-colors"
                      >
                        Schedule Audit
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/solutions"
                        onClick={() => setOpenMenu(null)}
                        className="text-center text-xs text-aqua hover:underline py-1"
                      >
                        View all solutions &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {openMenu === "specialties" && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-teal">
                        Specialty-Focused Billing Pods
                      </p>
                      <p className="text-sm text-slate-body mt-0.5">
                        Tailored CPT®, ICD-10-CM, and payer policy workflows across 60+ U.S. medical specialties.
                      </p>
                    </div>
                    <Link
                      href="/specialties"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-cobalt hover:text-teal transition-colors"
                    >
                      Explore all specialties
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 gap-2.5">
                    {SPECIALTIES_MENU.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-ice transition-colors"
                      >
                        <div className="mt-0.5 w-8 h-8 rounded-lg bg-ice group-hover:bg-white border border-mist flex items-center justify-center text-cobalt group-hover:text-teal shrink-0">
                          <DynamicIcon name={item.icon} className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-navy group-hover:text-cobalt">
                            {item.title}
                          </div>
                          <p className="text-xs text-slate-body leading-snug">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {openMenu === "resources" && (
                <div className="grid grid-cols-4 gap-5">
                  {RESOURCES_MENU.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className="group p-4 rounded-xl border border-mist hover:border-teal/50 hover:bg-ice/60 transition-all"
                    >
                      <div className="w-10 h-10 rounded-lg bg-ice border border-mist flex items-center justify-center text-cobalt group-hover:text-teal mb-3">
                        <DynamicIcon name={item.icon} className="w-5 h-5" />
                      </div>
                      <div className="text-sm font-bold text-navy group-hover:text-cobalt">
                        {item.title}
                      </div>
                      <p className="text-xs text-slate-body mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </Link>
                  ))}
                </div>
              )}

              {openMenu === "company" && (
                <div className="grid grid-cols-3 gap-6 max-w-4xl">
                  {COMPANY_MENU.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className="group p-4 rounded-xl border border-mist hover:border-teal/50 hover:bg-ice/60 transition-all"
                    >
                      <div className="w-10 h-10 rounded-lg bg-ice border border-mist flex items-center justify-center text-cobalt group-hover:text-teal mb-3">
                        <DynamicIcon name={item.icon} className="w-5 h-5" />
                      </div>
                      <div className="text-sm font-bold text-navy group-hover:text-cobalt">
                        {item.title}
                      </div>
                      <p className="text-xs text-slate-body mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Slide-Out Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[110px] bottom-0 bg-white z-50 overflow-y-auto border-t border-mist">
          <div className="px-4 py-5 space-y-2">
            {/* Solutions Accordion */}
            <div className="border-b border-mist pb-2">
              <button
                type="button"
                onClick={() =>
                  setMobileSection(mobileSection === "solutions" ? null : "solutions")
                }
                aria-expanded={mobileSection === "solutions"}
                className="w-full flex items-center justify-between py-3 px-2 text-base font-bold text-navy min-h-[44px]"
              >
                Solutions
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    mobileSection === "solutions" ? "rotate-180 text-teal" : ""
                  }`}
                />
              </button>
              {mobileSection === "solutions" && (
                <div className="pl-2 pb-3 space-y-1">
                  <Link
                    href="/solutions"
                    className="block py-2.5 px-3 rounded-lg text-sm font-semibold text-cobalt hover:bg-ice min-h-[44px]"
                  >
                    All Solutions Overview
                  </Link>
                  {SOLUTIONS_MENU.flatMap((g) => g.items).map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-2.5 px-3 rounded-lg text-sm font-medium text-navy hover:bg-ice min-h-[44px]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Specialties Accordion */}
            <div className="border-b border-mist pb-2">
              <button
                type="button"
                onClick={() =>
                  setMobileSection(mobileSection === "specialties" ? null : "specialties")
                }
                aria-expanded={mobileSection === "specialties"}
                className="w-full flex items-center justify-between py-3 px-2 text-base font-bold text-navy min-h-[44px]"
              >
                Specialties
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    mobileSection === "specialties" ? "rotate-180 text-teal" : ""
                  }`}
                />
              </button>
              {mobileSection === "specialties" && (
                <div className="pl-2 pb-3 grid grid-cols-1 gap-1">
                  <Link
                    href="/specialties"
                    className="block py-2.5 px-3 rounded-lg text-sm font-semibold text-cobalt hover:bg-ice min-h-[44px]"
                  >
                    All Specialties Directory
                  </Link>
                  {SPECIALTIES_MENU.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-2.5 px-3 rounded-lg text-sm font-medium text-navy hover:bg-ice min-h-[44px]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Resources & Company Direct Links */}
            <div className="border-b border-mist pb-2 space-y-1">
              {[
                { label: "Blog", href: "/blog" },
                { label: "Whitepapers", href: "/whitepapers" },
                { label: "About Us", href: "/about" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center py-3 px-2 text-base font-bold text-navy hover:text-cobalt min-h-[44px]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile CTAs */}
            <div className="pt-4 space-y-3">
              <Link
                href="/schedule-a-demo"
                className="flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-teal hover:bg-teal-deep text-white font-semibold text-base min-h-[48px]"
              >
                Request a Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+18338347233"
                className="flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl border border-mist text-navy font-semibold text-base min-h-[48px]"
              >
                <Phone className="w-4 h-4 text-teal" />
                Call +1 (833) 834-7233
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

