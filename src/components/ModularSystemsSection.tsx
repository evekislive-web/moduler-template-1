import { useState, type KeyboardEvent } from 'react';
import {
  MessageSquare,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  Images,
} from 'lucide-react';
import {
  MODULAR_SYSTEMS,
  type CategoryId,
  type CategoryLabel,
  type ModularSystem,
} from '../data/atelierData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ModularSystemsSectionProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  onEnquireSystem: (categoryLabel: CategoryLabel) => void;
  onOpenDossier: (categoryLabel: CategoryLabel) => void;
  onOpenCollectionGallery: (categoryId: CategoryId, initialPhotoIndex?: number) => void;
}

export function ModularSystemsSection({
  activeCategory,
  onSelectCategory,
  onEnquireSystem,
  onOpenDossier,
  onOpenCollectionGallery,
}: ModularSystemsSectionProps) {
  const [showMobileSpecs, setShowMobileSpecs] = useState(false);

  const currentSystem: ModularSystem =
    MODULAR_SYSTEMS.find((s) => s.id === activeCategory) ?? MODULAR_SYSTEMS[0];

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = MODULAR_SYSTEMS[(currentIndex + 1) % MODULAR_SYSTEMS.length];
      onSelectCategory(next.id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev =
        MODULAR_SYSTEMS[(currentIndex - 1 + MODULAR_SYSTEMS.length) % MODULAR_SYSTEMS.length];
      onSelectCategory(prev.id);
    }
  }

  return (
    <section id="categories" className="pt-10 md:pt-16 max-w-6xl mx-auto px-4 md:px-8">
      <div className="mb-4 md:mb-6 flex items-baseline justify-between gap-4">
        <h2 className="font-headline text-[28px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[-0.01em] font-medium text-on-surface">
          Modular Systems
        </h2>
        <span className="font-label text-[11px] font-medium uppercase tracking-widest text-brushed-bronze whitespace-nowrap">
          6 Collections
        </span>
      </div>

      {/* Category Switcher: 3x2 grid on mobile (all 6 visible without scrolling), single row on md+ */}
      <div
        role="tablist"
        aria-label="Modular furniture categories"
        className="grid grid-cols-3 gap-2 mb-5 md:flex md:items-center md:gap-8 md:border-b md:border-outline md:mb-7"
      >
        {MODULAR_SYSTEMS.map((system, idx) => {
          const isSelected = system.id === activeCategory;
          return (
            <button
              key={system.id}
              role="tab"
              id={system.tabId}
              aria-selected={isSelected}
              aria-controls={system.panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => {
                onSelectCategory(system.id);
                setShowMobileSpecs(false);
              }}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`min-h-[44px] px-2 py-2.5 md:px-0 md:pb-3 md:pt-1 inline-flex items-center justify-center md:justify-start font-label text-[11px] sm:text-[12px] md:text-[13px] font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-brushed-bronze border md:border-0 md:border-b-2 ${
                isSelected
                  ? 'border-brushed-bronze bg-surface-container-high text-brushed-bronze md:bg-transparent'
                  : 'border-outline bg-surface-container-low text-on-surface-muted hover:text-on-surface hover:border-outline-strong md:border-transparent md:bg-transparent'
              }`}
            >
              {system.label}
            </button>
          );
        })}
      </div>

      {/* Active Category Panel */}
      <div
        role="tabpanel"
        id={currentSystem.panelId}
        aria-labelledby={currentSystem.tabId}
        tabIndex={0}
      >
        <article className="bg-surface-container border border-outline rounded-none w-full overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Architectural Media + Gallery Trigger & Thumbnail Strip */}
          <div className="lg:col-span-7 flex flex-col">
            <button
              type="button"
              onClick={() => onOpenCollectionGallery(currentSystem.id, 0)}
              aria-label={`Open ${currentSystem.label} photo gallery (${currentSystem.gallery.length} photos)`}
              className="group relative w-full h-60 sm:h-72 lg:flex-1 lg:min-h-[380px] text-left cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-brushed-bronze"
            >
              <ArchitecturalImage
                src={currentSystem.imageUrl}
                alt={currentSystem.imageAlt}
                fallbackTitle={currentSystem.title}
                className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-matte-obsidian/80 to-transparent pointer-events-none"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 bg-matte-obsidian/80 border border-outline-strong group-hover:border-brushed-bronze text-on-surface px-3 py-1.5 font-label text-[11px] font-medium uppercase tracking-wider backdrop-blur-xs transition-colors">
                <Images className="w-3.5 h-3.5 text-brushed-bronze" aria-hidden="true" />
                <span className="tabular-nums">
                  View {currentSystem.label} Gallery ({currentSystem.gallery.length})
                </span>
              </span>
            </button>

            {/* Quick Clickable Gallery Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-1.5 p-1.5 bg-surface-container-low border-t border-outline">
              {currentSystem.gallery.slice(0, 4).map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpenCollectionGallery(currentSystem.id, idx)}
                  aria-label={`View ${photo.title}`}
                  className="group relative aspect-[4/3] overflow-hidden border border-outline hover:border-brushed-bronze transition-colors cursor-pointer"
                >
                  <ArchitecturalImage
                    src={photo.imageUrl}
                    alt={photo.title}
                    fallbackTitle={photo.title}
                    className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                  {idx === 3 && currentSystem.gallery.length > 4 && (
                    <span className="absolute inset-0 bg-matte-obsidian/65 flex items-center justify-center font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface tabular-nums">
                      +{currentSystem.gallery.length - 3} More
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Contiguous Detail & Spec Panel */}
          <div className="lg:col-span-5 p-4 md:p-7 flex flex-col justify-between gap-5">
            <div>
              <header className="mb-3">
                <h3 className="font-headline text-[24px] leading-[28px] md:text-[28px] md:leading-[34px] font-medium text-on-surface mb-1">
                  {currentSystem.title}
                </h3>
                <p className="font-body text-[12px] leading-[18px] text-brushed-bronze">
                  {currentSystem.subtitle}
                </p>
              </header>

              <p className="font-body text-[14px] leading-[21px] text-on-surface-muted mb-5 text-pretty">
                {currentSystem.description}
              </p>

              {/* Mobile Spec Toggle */}
              <div className="lg:hidden mb-2">
                <button
                  type="button"
                  onClick={() => setShowMobileSpecs((prev) => !prev)}
                  aria-expanded={showMobileSpecs}
                  className="w-full min-h-[44px] flex items-center justify-between py-2.5 px-3 bg-surface-container-low border border-outline text-on-surface font-label text-[11px] uppercase tracking-wider cursor-pointer"
                >
                  <span>Technical Specifications &amp; Band</span>
                  {showMobileSpecs ? (
                    <ChevronUp className="w-4 h-4 text-brushed-bronze" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-brushed-bronze" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Technical Specs */}
              <dl
                className={`${
                  showMobileSpecs ? 'grid' : 'hidden lg:grid'
                } grid-cols-2 gap-x-4 gap-y-3.5 py-4 border-y border-outline text-[12px]`}
              >
                <div>
                  <dt className="font-label text-[10px] uppercase tracking-wider text-on-surface-muted">
                    Typical Budget Band
                  </dt>
                  <dd className="font-body font-semibold text-on-surface mt-0.5 tabular-nums">
                    {currentSystem.priceBand}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[10px] uppercase tracking-wider text-on-surface-muted">
                    Production Dispatch
                  </dt>
                  <dd className="font-body font-semibold text-on-surface mt-0.5 tabular-nums">
                    {currentSystem.leadTime}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[10px] uppercase tracking-wider text-on-surface-muted">
                    Core Carcass
                  </dt>
                  <dd className="font-body text-on-surface-muted mt-0.5">
                    {currentSystem.specs.carcass}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[10px] uppercase tracking-wider text-on-surface-muted">
                    Hardware System
                  </dt>
                  <dd className="font-body text-on-surface-muted mt-0.5">
                    {currentSystem.specs.hardware}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Footer Actions */}
            <footer className="flex flex-col gap-2.5 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenCollectionGallery(currentSystem.id, 0)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brushed-bronze text-on-brushed-bronze py-3.5 px-4 min-h-[48px] rounded-none font-label text-[12px] font-semibold uppercase tracking-wider transition-colors duration-150 hover:bg-on-bronze-subtle cursor-pointer"
                >
                  <Images className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    View Gallery ({currentSystem.gallery.length})
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onEnquireSystem(currentSystem.label)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-accent text-on-emerald py-3.5 px-4 min-h-[48px] rounded-none font-label text-[12px] font-semibold uppercase tracking-wider transition-opacity duration-150 hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-on-surface"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenDossier(currentSystem.label)}
                className="w-full inline-flex items-center justify-center gap-1.5 bg-surface-container-low border border-outline text-on-surface-muted hover:text-brushed-bronze hover:border-brushed-bronze py-2.5 px-4 min-h-[44px] rounded-none font-label text-[11px] font-medium uppercase tracking-wider transition-colors duration-150 cursor-pointer"
              >
                <span>View 2026 {currentSystem.label} Finish Dossier</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </footer>
          </div>
        </article>
      </div>
    </section>
  );
}
