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
  ShieldCheck,
  ArrowRight,
  MousePointerClick,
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

      {/* Exact CureMD White Header: Logo Left, Stacked Utility + Nav & Square Shining Demo Button Right */}
      <div
        className={`backdrop-blur-md transition-all duration-200 border-b ${scrolled
          ? "bg-white/98 border-mist shadow-md shadow-navy/8"
          : "bg-white border-mist/80"
          }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-[68px] lg:h-[85px] flex items-center lg:items-stretch justify-between gap-4">
          {/* Logo (Left, vertically centered â€” balanced inside compact CureMD header) */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-md"
            aria-label="PayerMD Home"
          >
            <Image
              src="/images/payermd-logo.webp"
              alt="PayerMD Healthcare Logo"
              width={240}
              height={48}
              priority
              className="h-[36px] sm:h-[40px] lg:h-[46px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Right Side: Compact Top Utility Row (Support â€¢ Sales + Phone) + 4 Nav Buttons & Request Demo */}
          <div className="hidden lg:flex flex-col items-end justify-between pt-[8px] pb-[10px] ml-auto">
            {/* Top Utility Links â€” Light/Regular 13px (NOT bold), exact CureMD spacing */}
            <div className="flex items-center h-[18px] text-[14px] font-normal text-[#222222] leading-none">
              <Link
                href="/contact"
                className="font-normal underline decoration-1 underline-offset-[3px] hover:text-cobalt transition-colors px-0.5"
              >
                Support
              </Link>
              <span className="mx-2 text-[9px] text-[#222222]/80 select-none" aria-hidden="true">
                &bull;
              </span>
              <Link
                href="/schedule-a-demo"
                className="font-normal underline decoration-1 underline-offset-[3px] hover:text-cobalt transition-colors px-0.5"
              >
                Sales
              </Link>
              <a
                href="tel:+18338347233"
                className="font-normal text-[#222222] hover:text-cobalt transition-colors pl-1.5"
              >
                +1 (833) 834-7233
              </a>
            </div>

            {/* Bottom Main Nav Row (Exactly 4 Buttons: Solutions, Specialties, Company, Resources) + Request Demo */}
            <div className="flex items-center h-[37px]">
              <nav
                aria-label="Primary navigation"
                className="flex items-center gap-6 xl:gap-8"
              >
                {(
                  [
                    { key: "solutions", label: "Solutions" },
                    { key: "specialties", label: "Specialties" },
                    { key: "company", label: "Company" },
                    { key: "resources", label: "Resources" },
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
                      className={`relative inline-flex items-center gap-1 px-1 py-1.5 text-[15px] font-normal transition-colors cursor-pointer ${isOpen
                        ? "text-cobalt"
                        : "text-[#111827] hover:text-cobalt"
                        }`}
                    >
                      <span>{label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 stroke-[1.5] transition-transform duration-200 ${isOpen ? "rotate-180 text-teal" : "text-[#111827]/75"
                          }`}
                        aria-hidden="true"
                      />
                      {isOpen && (
                        <span
                          className="absolute inset-x-1 bottom-0 h-[2px] rounded-full bg-teal"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Compact CureMD-exact Request Demo Button */}
              <div className="pl-9 flex items-center">
                <Link href="/schedule-a-demo" className="btn-demo">
                  <span>Request Demo</span>
                </Link>
              </div>
            </div>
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
                        <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                        Free Revenue Cycle Audit
                      </span>
                      <h3 className="text-lg font-bold text-white leading-snug">
                        Uncover Hidden Revenue Leakage in 48 Hours
                      </h3>
                      <p className="text-xs text-white/85 mt-2 leading-relaxed">
                        Our certified RCM specialists review your denials, aging A/R, and payer mix to pinpoint immediate collection gains.
                      </p>
                    </div>
                    <div className="mt-5 flex flex-col gap-2">
                      <Link
                        href="/schedule-a-demo"
                        onClick={() => setOpenMenu(null)}
                        className="btn-demo w-full"
                      >
                        Schedule Audit
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/solutions"
                        onClick={() => setOpenMenu(null)}
                        className="text-center text-xs text-aqua hover:underline py-1.5"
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
                        Tailored CPTÂ®, ICD-10-CM, and payer policy workflows across 60+ U.S. medical specialties.
                      </p>
                    </div>
                    <Link
                      href="/specialties"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-cobalt hover:text-teal transition-colors py-1"
                    >
                      Explore all specialties
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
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


      {/* Mobile Slide-Out Drawer — mirrors desktop: Solutions, Specialties, Company, Resources */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[68px] bottom-[56px] bg-white z-50 overflow-y-auto border-t border-mist">
          <div className="px-4 py-4">
            {/* Support • Sales + Phone (same as desktop utility row) */}
            <div className="flex items-center flex-wrap gap-x-2 gap-y-1 pb-3 mb-1 border-b border-mist text-[14px] font-normal text-[#222222]">
              <Link href="/contact" className="underline decoration-1 underline-offset-[3px] py-2">
                Support
              </Link>
              <span className="text-[9px]" aria-hidden="true">&bull;</span>
              <Link href="/schedule-a-demo" className="underline decoration-1 underline-offset-[3px] py-2">
                Sales
              </Link>
              <a href="tel:+18338347233" className="py-2 pl-1">
                +1 (833) 834-7233
              </a>
            </div>

            {(
              [
                {
                  key: "solutions",
                  label: "Solutions",
                  overview: { title: "All Solutions", href: "/solutions" },
                  items: SOLUTIONS_MENU.flatMap((g) => g.items),
                },
                {
                  key: "specialties",
                  label: "Specialties",
                  overview: { title: "All Specialties", href: "/specialties" },
                  items: SPECIALTIES_MENU,
                },
                {
                  key: "company",
                  label: "Company",
                  overview: null,
                  items: COMPANY_MENU,
                },
                {
                  key: "resources",
                  label: "Resources",
                  overview: null,
                  items: RESOURCES_MENU,
                },
              ] as const
            ).map((section) => {
              const isOpen = mobileSection === section.key;
              return (
                <div key={section.key} className="border-b border-mist">
                  <button
                    type="button"
                    onClick={() => setMobileSection(isOpen ? null : section.key)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between py-3.5 px-1 text-[16px] font-normal text-[#111827] min-h-[48px]"
                  >
                    <span>{section.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 stroke-[1.5] transition-transform duration-200 ${isOpen ? "rotate-180 text-teal" : "text-[#111827]/75"
                        }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-3 space-y-0.5">
                      {section.overview && (
                        <Link
                          href={section.overview.href}
                          className="flex items-center py-2.5 px-3 rounded-lg text-[15px] font-semibold text-cobalt hover:bg-ice min-h-[44px]"
                        >
                          {section.overview.title}
                        </Link>
                      )}
                      {section.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-center gap-3 py-2.5 px-3 rounded-lg text-[15px] text-navy hover:bg-ice min-h-[44px]"
                        >
                          <DynamicIcon name={item.icon} className="w-4 h-4 text-cobalt shrink-0" />
                          <span>{item.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CureMD-style fixed bottom Call / Request Demo bar (mobile & tablet only) */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-[55] h-[56px] grid grid-cols-2 bg-navy text-white shadow-[0_-2px_10px_rgba(0,0,0,0.15)]">
        <a
          href="tel:+18338347233"
          className="flex items-center justify-center gap-2 text-[16px] font-normal border-r border-white/25 active:bg-navy-dark"
        >
          <Phone className="w-4 h-4 fill-white shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>
        <Link
          href="/schedule-a-demo"
          className="flex items-center justify-center gap-2 text-[16px] font-normal bg-teal active:bg-teal-deep whitespace-nowrap"
        >
          <MousePointerClick className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Request Demo</span>
        </Link>
      </div>
    </header>
  );
}
