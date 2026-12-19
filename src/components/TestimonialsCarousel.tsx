"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

export interface TestimonialItem {
  quote: string;
  author?: string;
  practice?: string;
}

const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Mental health billing is complex, but PayerMD made it simple. Their understanding of behavioral health codes and insurance requirements has drastically reduced my claim rejections. I can now focus entirely on patient care while they handle the rest.",
    author: "Partner Provider",
    practice: "Behavioral Health Practice",
  },
  {
    quote:
      "Before working with PayerMD, I was constantly frustrated with delayed payments. Their expertise in mental health billing has not only improved my cash flow but also given me peace of mind. They truly understand the unique needs of our field.",
    author: "Partner Physician",
    practice: "Specialty Medical Practice",
  },
  {
    quote:
      "As a therapist, I needed a billing partner who understood the nuances of therapy session coding and insurance authorizations. PayerMD exceeded my expectations—accurate billing, prompt submissions, and detailed reporting every month.",
    author: "Practice Owner",
    practice: "Outpatient Therapy Practice",
  },
  {
    quote:
      "PayerMD is the best billing company I’ve worked with in my 15 years of practice. Their behavioral health billing expertise is unmatched, and their follow-up on claims is incredibly thorough. My revenue has increased, and my stress has decreased.",
    author: "Managing Physician",
    practice: "Independent Medical Practice",
  },
  {
    quote:
      "From pre-authorizations to secondary claims, PayerMD handles everything seamlessly. They’ve helped me minimize denials and get paid faster, which is vital for running a small mental health practice. I recommend them to every provider I know.",
    author: "Practice Administrator",
    practice: "Multi-Provider Practice",
  },
];

export function TestimonialsCarousel({
  quotes,
}: {
  quotes?: string[];
}) {
  const items: TestimonialItem[] =
    quotes && quotes.length > 0
      ? quotes.map((q, idx) => ({
          quote: q.replace(/^["“]|["”]$/g, ""),
          author: `Partner Practice #${idx + 1}`,
          practice: "Verified U.S. Healthcare Client",
        }))
      : DEFAULT_TESTIMONIALS;

  const [startIndex, setStartIndex] = useState(0);

  const prev = () =>
    setStartIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () =>
    setStartIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  const visible = [
    items[startIndex % items.length],
    items[(startIndex + 1) % items.length],
    items[(startIndex + 2) % items.length],
  ];

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visible.map((item, idx) => (
          <article
            key={`${startIndex}-${idx}`}
            className="bg-white rounded-2xl border border-mist p-7 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div
                  role="img"
                  className="flex items-center gap-0.5 text-teal"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className="w-4 h-4 fill-teal text-teal"
                      aria-hidden="true"
                    />
                  ))}
                </div>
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
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-1">
          {items.map((_, i) => (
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
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
