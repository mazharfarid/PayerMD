"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "Mental health billing is complex, but PayerMD made it simple. Their understanding of behavioral health codes and insurance authorization workflows drastically reduced our claim rejections.",
    author: "Clinical Director",
    practice: "Multi-Provider Behavioral Health Group",
    metric: "42% fewer denials",
  },
  {
    quote:
      "Before working with PayerMD, I was constantly frustrated with delayed payments. Their expertise in specialty coding and proactive payer follow-up turned our cash flow around within 60 days.",
    author: "Managing Physician, MD",
    practice: "Independent Specialty Practice",
    metric: "99.3% clean claim rate",
  },
  {
    quote:
      "PayerMD is the best billing company I’ve worked with in my 15 years of practice. Their transparency, weekly KPI reports, and dedicated billing manager give us complete peace of mind.",
    author: "Practice Owner",
    practice: "Outpatient Therapy & Psychiatry Clinic",
    metric: "31% faster A/R",
  },
  {
    quote:
      "From pre-authorizations to secondary claims and patient statements, PayerMD handles everything seamlessly. They’ve helped us minimize denials and recover aging balances we thought were lost.",
    author: "Practice Administrator",
    practice: "Regional Multi-Location Clinic",
    metric: "+24% net collections",
  },
];

export function TestimonialsCarousel() {
  const [startIndex, setStartIndex] = useState(0);

  const prev = () =>
    setStartIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () =>
    setStartIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  const visible = [
    TESTIMONIALS[startIndex % TESTIMONIALS.length],
    TESTIMONIALS[(startIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(startIndex + 2) % TESTIMONIALS.length],
  ];

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visible.map((item, idx) => (
          <article
            key={`${item.author}-${idx}`}
            className="bg-white rounded-2xl border border-mist p-7 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div role="img" className="flex items-center gap-0.5 text-teal" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-teal text-teal" aria-hidden="true" />
                  ))}
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-ice text-cobalt border border-mist">
                  {item.metric}
                </span>
              </div>
              <Quote className="w-7 h-7 text-aqua/60 mb-3" aria-hidden="true" />
              <p className="text-[15px] text-slate-body leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-mist">
              <div className="text-sm font-bold text-navy">{item.author}</div>
              <div className="text-xs text-slate-body mt-0.5">{item.practice}</div>
            </div>
          </article>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous testimonial"
          className="w-11 h-11 rounded-full border border-mist bg-white text-navy hover:border-cobalt hover:text-cobalt flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-1">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setStartIndex(i)}
              className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-cobalt"
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${
                  startIndex === i ? "w-7 bg-teal" : "w-2.5 bg-mist hover:bg-cobalt/50"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="w-11 h-11 rounded-full border border-mist bg-white text-navy hover:border-cobalt hover:text-cobalt flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

