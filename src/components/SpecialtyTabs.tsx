"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SPECIALTIES_MENU } from "@/data/navigation";
import { DynamicIcon } from "./IconMap";

const CATEGORIES = [
  { id: "all", label: "All Specialties (14)" },
  {
    id: "medical",
    label: "Medical & Surgical",
    slugs: [
      "/cardiology",
      "/gastroenterology",
      "/internal-medicine",
      "/neurology",
      "/oncology",
      "/pain-management",
      "/pulmonology",
    ],
  },
  {
    id: "behavioral",
    label: "Behavioral & Therapy",
    slugs: [
      "/behavioral-health",
      "/psychiatry",
      "/physical-therapy",
      "/speech-therapy",
    ],
  },
  {
    id: "primary",
    label: "Primary & Acute Care",
    slugs: ["/primary-care", "/pediatrics", "/urgent-care"],
  },
] as const;

export function SpecialtyTabs() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const currentCategory = CATEGORIES.find((c) => c.id === activeTab);
  const filtered =
    activeTab === "all" || !currentCategory || !("slugs" in currentCategory)
      ? SPECIALTIES_MENU
      : SPECIALTIES_MENU.filter((s) =>
          (currentCategory.slugs as readonly string[]).includes(s.href)
        );

  return (
    <div>
      {/* Category Pills */}
      <div
        role="tablist"
        aria-label="Filter medical specialties"
        className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
      >
        {CATEGORIES.map((cat) => {
          const isActive = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer min-h-[44px] ${
                isActive
                  ? "bg-navy text-white shadow-sm"
                  : "bg-white text-navy border border-mist hover:border-cobalt hover:text-cobalt"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Specialties Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group bg-white rounded-2xl border border-mist p-6 hover:border-teal/60 hover:shadow-md transition-all flex flex-col items-center justify-between text-center"
          >
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-xl bg-ice border border-mist flex items-center justify-center text-cobalt group-hover:bg-teal group-hover:text-white group-hover:border-teal transition-colors mb-4">
                <DynamicIcon name={item.icon} className="w-6 h-6" />
              </div>
              <h3 className="text-[17px] font-semibold text-navy group-hover:text-cobalt transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-slate-body mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
            <div className="mt-4 inline-flex items-center justify-center gap-1 text-xs font-semibold text-teal group-hover:text-cobalt">
              <span>Explore workflow</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

