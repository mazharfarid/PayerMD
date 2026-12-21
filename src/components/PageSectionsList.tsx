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

        // Match payermd.net: long feature descriptions use the 2-column split panel rows
        // (left colored centered title block + right white shadow card); shorter cards use centered 3-col grid.
        const avgDescLen =
          sec.items.length > 0
            ? sec.items.reduce((sum, i) => sum + (i.description?.length || 0), 0) /
            sec.items.length
            : 0;
        const useSplitRows = sec.items.length >= 2 && avgDescLen >= 140;

        return (
          <section
            key={`${sec.heading}-${idx}`}
            className={`py-14 lg:py-20 ${isAlt ? "bg-ice border-y border-mist" : "bg-white"
              }`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {/* Centered Section Header (matching payermd.net & CureMD) */}
              <div className="max-w-4xl mx-auto text-center mb-12">
                <h2 className="text-[26px] sm:text-[34px] font-semibold text-navy leading-[1.2]">
                  {sec.heading}
                </h2>
                {sec.subheading && (
                  <p className="mt-3 text-lg sm:text-xl font-semibold text-cobalt leading-snug">
                    {sec.subheading}
                  </p>
                )}
                {sec.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="mt-4 text-base text-slate-body leading-relaxed max-w-3xl mx-auto"
                  >
                    {p}
                  </p>
                ))}
              </div>

              {sec.items.length > 0 &&
                (useSplitRows ? (
                  /* Payermd.net-style split feature rows in PayerMD Navy/Teal color scheme */
                  <div className="max-w-5xl mx-auto space-y-5">
                    {sec.items.map((item, iIdx) => (
                      <div
                        key={`${item.title}-${iIdx}`}
                        className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch"
                      >
                        <div className="md:col-span-4 rounded-xl bg-navy text-white px-6 py-7 flex items-center justify-center text-center shadow-md shadow-navy/10">
                          <h3 className="text-[19px] sm:text-[21px] font-semibold text-white leading-snug">
                            {item.title}
                          </h3>
                        </div>
                        <div className="md:col-span-8 rounded-xl bg-white border border-mist px-6 sm:px-8 py-6 flex items-center shadow-md shadow-navy/5">
                          <p className="text-[15px] sm:text-base text-slate-body leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Payermd.net-style centered 3-column cards */
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sec.items.map((item, iIdx) => (
                      <div
                        key={`${item.title}-${iIdx}`}
                        className="bg-white rounded-2xl border border-mist p-7 shadow-sm hover:border-teal/60 hover:shadow-md transition-all text-center flex flex-col items-center"
                      >
                        <div className="w-10 h-1 rounded-full brand-gradient mb-5" />
                        <h3 className="text-[19px] font-semibold text-navy leading-snug">
                          {item.title}
                        </h3>
                        {item.description && (
                          <p className="mt-3 text-[15px] text-slate-body leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ))}

              {sec.bullets.length > 0 && (
                <ul className="max-w-5xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {sec.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 bg-white rounded-xl border border-mist p-4 shadow-xs"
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
