import { useState, useEffect, useCallback } from 'react';
import { MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/atelierData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface HeroSectionProps {
  onOpenWhatsApp: () => void;
}

export function HeroSection({ onOpenWhatsApp }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = HERO_SLIDES.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(goNext, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, goNext]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden flex flex-col justify-end border-b border-outline min-h-[82vh] md:min-h-[82vh]"
    >
      {/* Horizontal Side-Sliding Photo Track */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {HERO_SLIDES.map((slide) => (
            <div key={slide.id} className="w-full h-full shrink-0">
              <ArchitecturalImage
                src={slide.imageUrl}
                alt={slide.alt}
                fallbackTitle={slide.caption}
                className="w-full h-full"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Low-profile bottom-only scrim so the kitchen photography stays crisp and bright */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-matte-obsidian/95 via-matte-obsidian/45 to-transparent pointer-events-none"
      />

      {/* Subtle Prev / Next Slide Controls */}
      <div className="absolute inset-x-3 md:inset-x-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous featured project"
          className="pointer-events-auto w-10 h-10 md:w-11 md:h-11 inline-flex items-center justify-center bg-matte-obsidian/30 hover:bg-matte-obsidian/70 text-on-surface/65 hover:text-on-surface border border-white/15 hover:border-brushed-bronze/60 backdrop-blur-xs transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-brushed-bronze"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next featured project"
          className="pointer-events-auto w-10 h-10 md:w-11 md:h-11 inline-flex items-center justify-center bg-matte-obsidian/30 hover:bg-matte-obsidian/70 text-on-surface/65 hover:text-on-surface border border-white/15 hover:border-brushed-bronze/60 backdrop-blur-xs transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-brushed-bronze"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Foreground Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-8 pb-7 md:pb-12 pt-28 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl flex flex-col gap-4">
          <p className="font-label text-[11px] font-medium uppercase tracking-[0.16em] text-brushed-bronze">
            {currentSlide.caption}
          </p>

          <h1 className="font-display text-[32px] leading-[36px] sm:text-[42px] sm:leading-[46px] lg:text-[56px] lg:leading-[60px] tracking-[-0.02em] font-semibold text-on-surface text-balance">
            Precision Built Modular Kitchens &amp; Wardrobes
          </h1>

          <p className="hidden md:block font-body text-[15px] leading-[24px] text-on-surface/85 max-w-xl">
            Millimeter-accurate Leica laser surveys, IS:710 BWP marine ply cores, and German CNC-milled finishes installed dust-free in four weeks.
          </p>

          <div className="flex flex-row items-center gap-3 pt-1 max-w-md">
            <a
              href="#categories"
              className="flex-1 inline-flex items-center justify-center bg-brushed-bronze text-on-brushed-bronze px-5 py-3.5 min-h-[48px] rounded-none font-label text-[13px] font-semibold uppercase tracking-wider text-center whitespace-nowrap transition-colors duration-150 hover:bg-on-bronze-subtle focus-visible:outline-2 focus-visible:outline-on-surface focus-visible:outline-offset-2"
            >
              Explore Products
            </a>

            <button
              type="button"
              onClick={onOpenWhatsApp}
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-emerald-accent text-on-emerald px-5 py-3.5 min-h-[48px] rounded-none font-label text-[13px] font-semibold uppercase tracking-wider text-center whitespace-nowrap transition-opacity duration-150 hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-on-surface focus-visible:outline-offset-2"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Subtle Architectural Slide Progress Indicators */}
        <div className="flex items-center gap-3 self-start md:self-end pb-1">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured slides">
            {HERO_SLIDES.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                  onClick={() => setActiveIndex(idx)}
                  className="py-2 px-0.5 cursor-pointer group"
                >
                  <span
                    className={`block h-[2px] transition-all duration-300 ${
                      isCurrent
                        ? 'w-7 bg-brushed-bronze'
                        : 'w-3.5 bg-on-surface/35 group-hover:bg-on-surface/70'
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="font-label text-[11px] text-on-surface/75 tabular-nums">
            0{activeIndex + 1} / 0{slideCount}
          </span>
        </div>
      </div>
    </section>
  );
}
