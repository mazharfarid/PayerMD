"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Pause, Play } from "lucide-react";

export interface HeroSlide {
  image: string;
  imageAlt: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;

  useEffect(() => {
    if (paused || count <= 1) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % count);
    }, 6000);

    return () => clearInterval(timer);
  }, [paused, count]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      setActive((prev) => (prev + 1) % count);
    } else {
      setActive((prev) => (prev === 0 ? count - 1 : prev - 1));
    }
  };

  const current = slides[active] ?? slides[0];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="PayerMD Featured Solutions"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-navy-dark"
    >
      {/* MOBILE (< lg): CureMD stacked layout — crisp full-width 16:9 image on top, navy content panel below */}
      <div className="lg:hidden">
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/10] overflow-hidden bg-navy-dark">
          {slides.map((slide, idx) => (
            <div
              key={slide.image}
              aria-hidden={idx !== active}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                idx === active ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : "auto"}
                sizes="100vw"
                className="object-cover object-center select-none"
              />
            </div>
          ))}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-navy-dark to-transparent z-20"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-20 bg-navy-dark px-5 pt-5 pb-8 sm:px-8 sm:py-10">
          <div className="max-w-2xl">
            {current.badge && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-wide text-aqua mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-aqua" />
                <span>{current.badge}</span>
              </div>
            )}

            <h1 className="text-[28px] sm:text-[36px] font-bold text-white leading-[1.18] tracking-tight">
              {current.title}
            </h1>

            <p className="mt-3.5 text-[15px] sm:text-[16px] text-white/90 leading-[1.65]">
              {current.description}
            </p>

            <div className="mt-6">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] bg-white/10 hover:bg-white/20 text-white border border-white/35 font-medium text-[15px] transition-all min-h-[46px]"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile CureMD Slider Controls (Indicator pills left, Pause/Play right) */}
            <div className="mt-7 flex items-center justify-between">
              <div className="flex items-center gap-1" role="tablist" aria-label="Choose slide">
                {slides.map((s, idx) => (
                  <button
                    key={s.image}
                    type="button"
                    role="tab"
                    aria-selected={idx === active}
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setActive(idx)}
                    className="min-w-[32px] min-h-[36px] inline-flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`block h-[4px] rounded-full transition-all duration-300 ${
                        idx === active
                          ? "w-7 bg-white"
                          : "w-3.5 bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play hero slideshow" : "Pause hero slideshow"}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {paused ? (
                  <Play className="w-4 h-4 fill-white ml-0.5" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4 fill-white" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP (lg+): CureMD full-bleed background slider with overlaid text, pill indicators bottom-left, Pause/Play bottom-right */}
      <div className="hidden lg:flex relative w-full min-h-[580px] xl:min-h-[630px] items-center">
        {slides.map((slide, idx) => (
          <div
            key={slide.image}
            aria-hidden={idx !== active}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === active ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={idx === 0}
              fetchPriority={idx === 0 ? "high" : "auto"}
              sizes="100vw"
              className="object-cover object-right select-none"
            />
          </div>
        ))}

        {/* Directional Navy Gradient Scrim so left-aligned text has crisp contrast while right visual shines */}
        <div
          className="absolute inset-0 z-10 bg-gradient-to-r from-[#001B40]/96 via-[#002657]/88 via-50% to-[#002657]/15"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-10 bg-gradient-to-t from-[#001B40]/45 via-transparent to-transparent"
          aria-hidden="true"
        />

        {/* Overlaid Hero Text Content */}
        <div className="relative z-20 mx-auto max-w-7xl w-full px-8 pt-16 pb-24">
          <div key={active} className="max-w-2xl animate-fade-up">
            {current.badge && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs font-bold tracking-wide text-aqua mb-6">
                <span className="w-2 h-2 rounded-full bg-aqua" />
                <span>{current.badge}</span>
              </div>
            )}

            <h1 className="text-[44px] xl:text-[50px] font-bold text-white leading-[1.13] tracking-tight">
              {current.title}
            </h1>

            <p className="mt-5 text-[17px] xl:text-[18px] text-white/90 leading-[1.65] max-w-xl">
              {current.description}
            </p>

            <div className="mt-8 flex items-center gap-4">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white border border-white/35 backdrop-blur-xs font-medium text-[15px] transition-all min-h-[48px]"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* CureMD Desktop Bottom Bar: Pill Indicators (bottom-left) + Circular Pause/Play Button (bottom-right) */}
        <div className="absolute inset-x-0 bottom-6 z-20">
          <div className="mx-auto max-w-7xl px-8 flex items-center justify-between">
            <div className="flex items-center gap-1" role="tablist" aria-label="Choose slide">
              {slides.map((s, idx) => (
                <button
                  key={s.image}
                  type="button"
                  role="tab"
                  aria-selected={idx === active}
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setActive(idx)}
                  className="min-w-[34px] min-h-[36px] inline-flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`block h-[4px] rounded-full transition-all duration-300 ${
                      idx === active
                        ? "w-8 bg-white"
                        : "w-4 bg-white/40 hover:bg-white/75"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play hero slideshow" : "Pause hero slideshow"}
              className="w-10 h-10 rounded-full bg-black/35 hover:bg-black/55 border border-white/25 backdrop-blur-xs text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {paused ? (
                <Play className="w-4 h-4 fill-white ml-0.5" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4 fill-white" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

