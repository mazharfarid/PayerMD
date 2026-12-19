import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroBannerProps {
  badge?: string;
  badgeIcon?: ReactNode;
  title: string;
  subtitle?: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  imageSrc?: string;
  imageAlt?: string;
  actions?: ReactNode;
  compact?: boolean;
}

export function PageHeroBanner({
  badge,
  badgeIcon,
  title,
  subtitle,
  description,
  breadcrumbs,
  imageSrc = "/images/hero-inner.jpg",
  imageAlt = "PayerMD Healthcare Revenue Cycle Management team",
  actions,
  compact = false,
}: PageHeroBannerProps) {
  return (
    <section
      className={`relative w-full overflow-hidden bg-navy-dark border-b border-navy/20 ${
        compact ? "min-h-[300px] lg:min-h-[340px]" : "min-h-[360px] lg:min-h-[430px]"
      } flex items-center`}
    >
      {/* Full-bleed CureMD-style header background image */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-right lg:object-center select-none"
      />

      {/* Directional Navy Overlay Scrim for crisp overlaid text contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#001B40]/95 via-[#002657]/85 to-[#002657]/30"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#001B40]/55 via-transparent to-transparent"
        aria-hidden="true"
      />

      {/* Overlaid Header Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-white/70 mb-5"
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight className="w-3.5 h-3.5 text-white/40" aria-hidden="true" />
                  )}
                  {crumb.href && !isLast ? (
                    <Link href={crumb.href} className="hover:text-aqua transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white truncate max-w-[260px] sm:max-w-md">
                      {crumb.label}
                    </span>
                  )}
                </span>
              );
            })}
          </nav>
        )}

        <div className="max-w-3xl animate-fade-up">
          {badge && (
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs font-bold uppercase tracking-wider text-aqua mb-5">
              {badgeIcon}
              <span>{badge}</span>
            </span>
          )}

          <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold text-white leading-[1.14] tracking-tight">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-3.5 text-lg sm:text-xl font-semibold text-aqua leading-snug">
              {subtitle}
            </p>
          )}

          {description && (
            <p className="mt-4 text-base sm:text-[17px] text-white/85 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}

          {actions && <div className="mt-8 flex flex-wrap items-center gap-3.5">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

