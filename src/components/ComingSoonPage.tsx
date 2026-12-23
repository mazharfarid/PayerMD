import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { PageHeroBanner } from "./PageHeroBanner";

interface ComingSoonPageProps {
  title: string;
  categoryLabel: string;
  parentLabel?: string;
  parentHref?: string;
}

export function ComingSoonPage({
  title,
  categoryLabel,
  parentLabel,
  parentHref,
}: ComingSoonPageProps) {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    ...(parentLabel && parentHref
      ? [{ label: parentLabel, href: parentHref }]
      : []),
    { label: title },
  ];

  return (
    <>
      <PageHeroBanner
        badge={categoryLabel}
        badgeIcon={<Clock className="w-3.5 h-3.5" aria-hidden="true" />}
        title={title}
        breadcrumbs={breadcrumbs}
        compact
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-3xl border border-mist bg-ice/60 p-10 sm:p-14 shadow-sm flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-white border border-mist flex items-center justify-center text-teal shadow-xs mb-6">
              <Clock className="w-8 h-8" aria-hidden="true" />
            </div>

            <h2 className="text-[28px] sm:text-[36px] font-bold text-navy leading-tight">
              Coming Soon
            </h2>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] bg-navy hover:bg-navy-dark text-white text-sm font-semibold transition-colors min-h-[44px]"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

