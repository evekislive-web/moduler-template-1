import { useState, type TouchEvent } from 'react';
import { Camera, Star, ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import {
  RECENT_PROJECTS,
  CLIENT_REVIEWS,
  type RecentProject,
} from '../data/atelierData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface RecentWorkSectionProps {
  onSelectProject: (project: RecentProject) => void;
  onOpenInstagramFeed: () => void;
}

export function RecentWorkSection({
  onSelectProject,
  onOpenInstagramFeed,
}: RecentWorkSectionProps) {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const currentReview = CLIENT_REVIEWS[reviewIdx];

  function handlePrevReview() {
    setReviewIdx((prev) => (prev - 1 + CLIENT_REVIEWS.length) % CLIENT_REVIEWS.length);
  }

  function handleNextReview() {
    setReviewIdx((prev) => (prev + 1) % CLIENT_REVIEWS.length);
  }

  function handleTouchStart(e: TouchEvent<HTMLElement>) {
    setTouchStartX(e.changedTouches[0].clientX);
  }

  function handleTouchEnd(e: TouchEvent<HTMLElement>) {
    if (touchStartX === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) {
        handleNextReview();
      } else {
        handlePrevReview();
      }
    }
    setTouchStartX(null);
  }

  return (
    <section id="recent-work" className="pt-10 md:pt-16 max-w-6xl mx-auto px-4 md:px-8">
      <div className="mb-4 md:mb-6 flex items-center justify-between gap-4">
        <h2 className="font-headline text-[28px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[-0.01em] font-medium text-on-surface">
          Recent Work
        </h2>
        <button
          type="button"
          onClick={onOpenInstagramFeed}
          className="inline-flex items-center gap-1.5 border border-outline-strong px-3.5 py-2 min-h-[44px] rounded-none font-label text-[11px] font-medium uppercase tracking-wider text-on-surface hover:border-brushed-bronze hover:text-brushed-bronze transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Instagram</span>
        </button>
      </div>

      {/* 3x2 Architectural Project Photo Grid */}
      <div className="grid grid-cols-3 gap-2 md:gap-4 mb-6 md:mb-8">
        {RECENT_PROJECTS.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
            aria-label={`Inspect ${project.title} in ${project.location}`}
            className="group relative w-full aspect-square overflow-hidden border border-outline hover:border-brushed-bronze transition-colors duration-150 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-brushed-bronze"
          >
            <ArchitecturalImage
              src={project.imageUrl}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
            />

            {/* Measured hover caption on larger screens */}
            <div
              aria-hidden="true"
              className="hidden md:flex flex-col justify-end p-4 absolute inset-0 bg-gradient-to-t from-matte-obsidian/90 via-matte-obsidian/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-label text-[10px] uppercase tracking-widest text-brushed-bronze">
                    {project.category} · {project.location}
                  </p>
                  <p className="font-headline text-[18px] leading-[22px] text-on-surface mt-0.5">
                    {project.title}
                  </p>
                </div>
                <Maximize2 className="w-4 h-4 text-brushed-bronze shrink-0" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Swipeable / Steppable Client Review Card */}
      <article
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="bg-surface-container border border-outline p-4 md:p-7 rounded-none"
      >
        <div className="flex items-center justify-between gap-4 mb-3 md:mb-4">
          <div className="flex items-center gap-3">
            <div
              className="flex items-center gap-1 text-brushed-bronze"
              aria-label="5 out of 5 stars"
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="w-3.5 h-3.5 fill-brushed-bronze text-brushed-bronze"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="font-label text-[11px] text-on-surface-muted tabular-nums">
              {reviewIdx + 1} / {CLIENT_REVIEWS.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              id="review-prev"
              onClick={handlePrevReview}
              aria-label="Previous review"
              className="w-11 h-11 inline-flex items-center justify-center bg-surface-container-high border border-outline text-on-surface hover:border-brushed-bronze hover:text-brushed-bronze transition-colors duration-150 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              id="review-next"
              onClick={handleNextReview}
              aria-label="Next review"
              className="w-11 h-11 inline-flex items-center justify-center bg-surface-container-high border border-outline text-on-surface hover:border-brushed-bronze hover:text-brushed-bronze transition-colors duration-150 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="font-body text-[14px] md:text-[16px] leading-[22px] md:leading-[26px] text-on-surface mb-3 text-pretty max-w-3xl">
          {currentReview.quote}
        </p>

        <p className="font-label text-[11px] font-medium uppercase tracking-wider text-brushed-bronze">
          {currentReview.author} · {currentReview.location} ·{' '}
          <span className="text-on-surface-muted">{currentReview.projectScope}</span>
        </p>
      </article>
    </section>
  );
}
