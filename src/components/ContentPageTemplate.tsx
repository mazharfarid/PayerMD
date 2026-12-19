import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, ShieldCheck, HelpCircle } from "lucide-react";
import type { PageContent } from "@/lib/content";
import { BRAND } from "@/lib/content";
import { PreFooterCta } from "./PreFooterCta";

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

      {/* Inner Hero Band */}
      <section className="hero-mesh border-b border-mist py-12 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-body mb-6"
          >
            <Link href="/" className="hover:text-cobalt transition-colors">
              Home
            </Link>
            {meta.parentHref !== "/" && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-slate-body/60" aria-hidden="true" />
                <Link href={meta.parentHref} className="hover:text-cobalt transition-colors">
                  {meta.parentLabel}
                </Link>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 text-slate-body/60" aria-hidden="true" />
            <span className="text-navy truncate max-w-[260px] sm:max-w-md">
              {page.hero.h1 || page.title}
            </span>
          </nav>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-mist text-xs font-bold uppercase tracking-wider text-teal mb-4">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              {meta.label}
            </span>
            <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold text-navy leading-[1.15]">
              {page.hero.h1 || page.title}
            </h1>
            {page.hero.subtitle && (
              <p className="mt-4 text-lg sm:text-xl font-semibold text-cobalt leading-snug">
                {page.hero.subtitle}
              </p>
            )}
            {page.hero.intro && (
              <p className="mt-4 text-base sm:text-[17px] text-slate-body leading-relaxed">
                {page.hero.intro}
              </p>
            )}

            {!isLegalOrArticle && (
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/schedule-a-demo"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-teal hover:bg-teal-deep text-white font-semibold text-sm sm:text-base shadow-sm transition-colors min-h-[48px]"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-ice text-navy border border-mist hover:border-cobalt font-semibold text-sm sm:text-base transition-colors min-h-[48px]"
                >
                  <span>Talk to a Billing Manager</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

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
        <div>
          {page.sections.map((sec, idx) => {
            const isAlt = idx % 2 === 1;
            const hasContent =
              sec.paragraphs.length > 0 ||
              sec.items.length > 0 ||
              sec.bullets.length > 0 ||
              Boolean(sec.subheading);
            if (!hasContent) return null;

            return (
              <section
                key={`${sec.heading}-${idx}`}
                className={`py-14 lg:py-20 ${isAlt ? "bg-ice border-y border-mist" : "bg-white"
                  }`}
              >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="max-w-3xl mb-10">
                    <h2 className="text-[26px] sm:text-[34px] font-semibold text-navy leading-[1.2]">
                      {sec.heading}
                    </h2>
                    {sec.subheading && (
                      <p className="mt-2.5 text-lg font-medium text-cobalt">
                        {sec.subheading}
                      </p>
                    )}
                    {sec.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="mt-3.5 text-base text-slate-body leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}
                  </div>

                  {sec.items.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {sec.items.map((item, iIdx) => (
                        <div
                          key={`${item.title}-${iIdx}`}
                          className="bg-white rounded-2xl border border-mist p-6 shadow-xs hover:border-teal/50 transition-colors"
                        >
                          <div className="w-8 h-1 rounded-full brand-gradient mb-4" />
                          <h3 className="text-[18px] font-semibold text-navy leading-snug">
                            {item.title}
                          </h3>
                          {item.description && (
                            <p className="mt-2.5 text-[15px] text-slate-body leading-relaxed">
                              {item.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.bullets.length > 0 && (
                    <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {sec.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 bg-white rounded-xl border border-mist p-4"
                        >
                          <CheckCircle2
                            className="w-5 h-5 text-teal shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="text-[15px] text-navy/90 leading-relaxed">
                            {b}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            );
          })}

          {/* FAQs Section if detected */}
          {page.faqs.length > 0 && (
            <section className="py-16 lg:py-20 bg-ice border-t border-mist">
              <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal mb-2">
                    <HelpCircle className="w-4 h-4" />
                    Frequently Asked Questions
                  </span>
                  <h2 className="text-[28px] sm:text-[34px] font-semibold text-navy">
                    Common Questions &amp; Answers
                  </h2>
                </div>
                <div className="space-y-4">
                  {page.faqs.map((faq, idx) => (
                    <details
                      key={idx}
                      className="group bg-white rounded-2xl border border-mist p-6 open:border-teal/60"
                    >
                      <summary className="list-none flex items-center justify-between gap-4 cursor-pointer text-base font-bold text-navy">
                        <span>{faq.question}</span>
                        <span className="text-teal font-bold text-xl group-open:rotate-45 transition-transform">
                          +
                        </span>
                      </summary>
                      <p className="mt-3.5 text-[15px] text-slate-body leading-relaxed border-t border-mist pt-3.5">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      )}

      <PreFooterCta />
    </>
  );
}

