import { CheckCircle2, HelpCircle } from "lucide-react";
import type { ContentFaq, ContentSection } from "@/lib/content";

export function PageSectionsList({
  sections,
  faqs = [],
  startAlt = false,
}: {
  sections: ContentSection[];
  faqs?: ContentFaq[];
  startAlt?: boolean;
}) {
  return (
    <div>
      {sections.map((sec, idx) => {
        const isAlt = startAlt ? idx % 2 === 0 : idx % 2 === 1;
        const hasContent =
          sec.paragraphs.length > 0 ||
          sec.items.length > 0 ||
          sec.bullets.length > 0 ||
          Boolean(sec.subheading);
        if (!hasContent) return null;

        return (
          <section
            key={`${sec.heading}-${idx}`}
            className={`py-14 lg:py-20 ${
              isAlt ? "bg-ice border-y border-mist" : "bg-white"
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

      {faqs.length > 0 && (
        <section className="py-16 lg:py-20 bg-ice border-t border-mist">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal mb-2">
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                Frequently Asked Questions
              </span>
              <h2 className="text-[28px] sm:text-[34px] font-semibold text-navy">
                Common Questions &amp; Answers
              </h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-white rounded-2xl border border-mist p-6 open:border-teal/60"
                >
                  <summary className="list-none flex items-center justify-between gap-4 cursor-pointer text-base font-bold text-navy min-h-[44px]">
                    <span>{faq.question}</span>
                    <span
                      className="text-teal font-bold text-xl group-open:rotate-45 transition-transform"
                      aria-hidden="true"
                    >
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
  );
}

