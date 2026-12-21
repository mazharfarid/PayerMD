import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import type { PageContent } from "@/lib/content";
import { BRAND } from "@/lib/content";
import { PreFooterCta } from "./PreFooterCta";
import { PageHeroBanner } from "./PageHeroBanner";
import { PageSectionsList } from "./PageSectionsList";

const CATEGORY_META: Record<
  PageContent["category"],
  { label: string; parentHref: string; parentLabel: string }
> = {
  home: { label: "Home", parentHref: "/", parentLabel: "Home" },
  solution: { label: "RCM Solution", parentHref: "/solutions", parentLabel: "Solutions" },
  specialty: { label: "Specialty Billing", parentHref: "/specialties", parentLabel: "Specialties" },
  article: { label: "Research & Insights", parentHref: "/blog", parentLabel: "Resources" },
  resource: { label: "Resources", parentHref: "/blog", parentLabel: "Resources" },
  company: { label: "Company", parentHref: "/about", parentLabel: "About" },
  legal: { label: "Legal & Compliance", parentHref: "/", parentLabel: "Home" },
};

export function ContentPageTemplate({ page }: { page: PageContent }) {
  const meta = CATEGORY_META[page.category] ?? CATEGORY_META.company;
  const isLegalOrArticle = page.category === "legal" || page.category === "article";

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BRAND.domain,
      },
      ...(meta.parentHref !== "/"
        ? [
          {
            "@type": "ListItem",
            position: 2,
            name: meta.parentLabel,
            item: `${BRAND.domain}${meta.parentHref}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.hero.h1 || page.title,
            item: `${BRAND.domain}/${page.slug}`,
          },
        ]
        : [
          {
            "@type": "ListItem",
            position: 2,
            name: page.hero.h1 || page.title,
            item: `${BRAND.domain}/${page.slug}`,
          },
        ]),
    ],
  };

  const faqJsonLd =
    page.faqs.length > 0
      ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Full-Width CureMD-Style Inner Hero Banner (Text Overlaid Above Hero Image) */}
      <PageHeroBanner
        badge={meta.label}
        badgeIcon={<ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />}
        title={page.hero.h1 || page.title}
        subtitle={page.hero.subtitle || undefined}
        description={page.hero.intro || undefined}
        breadcrumbs={[
          { label: "Home", href: "/" },
          ...(meta.parentHref !== "/"
            ? [{ label: meta.parentLabel, href: meta.parentHref }]
            : []),
          { label: page.hero.h1 || page.title },
        ]}
        actions={
          !isLegalOrArticle ? (
            <>
              <Link href="/schedule-a-demo" className="btn-demo btn-demo-lg">
                <span>Request a Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-xs font-semibold text-sm sm:text-[15px] transition-colors min-h-[50px]"
              >
                <span>Talk to a Billing Manager</span>
              </Link>
            </>
          ) : undefined
        }
      />

      {/* Main Content Sections */}
      {isLegalOrArticle ? (
        <article className="py-14 lg:py-20 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
            {page.sections.map((sec, idx) => (
              <section key={`${sec.heading}-${idx}`} className="space-y-4">
                <h2 className="text-2xl sm:text-[28px] font-semibold text-navy leading-snug">
                  {sec.heading}
                </h2>
                {sec.subheading && (
                  <p className="text-base font-semibold text-cobalt">{sec.subheading}</p>
                )}
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-base text-slate-body leading-[1.75]">
                    {p}
                  </p>
                ))}
                {sec.bullets.length > 0 && (
                  <ul className="space-y-2.5 pl-1">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-slate-body">
                        <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-1" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.items.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {sec.items.map((item, iIdx) => (
                      <div key={iIdx} className="rounded-xl border border-mist bg-ice/60 p-5">
                        <h3 className="text-base font-bold text-navy">{item.title}</h3>
                        {item.description && (
                          <p className="mt-2 text-sm text-slate-body leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </article>
      ) : (
        <PageSectionsList sections={page.sections} faqs={page.faqs} />
      )}

      <PreFooterCta />
    </>
  );
}

