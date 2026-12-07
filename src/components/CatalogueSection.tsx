import { useState, useEffect, type FormEvent } from 'react';
import { MessageSquare, FileText, ArrowUpRight, Check } from 'lucide-react';
import {
  MODULAR_SYSTEMS,
  STUDIO_LOCATIONS,
  STUDIO_CONTACT,
  type CategoryLabel,
} from '../data/atelierData';

interface CatalogueSectionProps {
  selectedCategory: CategoryLabel;
  onCategoryChange: (cat: CategoryLabel) => void;
  onOpenDossier: (cat: CategoryLabel) => void;
  onBookVisit: () => void;
}

export function CatalogueSection({
  selectedCategory,
  onCategoryChange,
  onOpenDossier,
  onBookVisit,
}: CatalogueSectionProps) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [category, setCategory] = useState<CategoryLabel>(selectedCategory);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setCategory(selectedCategory);
  }, [selectedCategory]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !city.trim()) return;
    const refCode = `AK-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  }

  const whatsappHref = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hello Atelier Kora, I am ${name.trim() || 'interested'} from ${
      city.trim() || 'India'
    } requesting the 2026 ${category} Finish Dossier & Pricing Bands.`
  )}`;

  return (
    <section
      id="catalogue"
      className="pt-10 md:pt-16 pb-10 md:pb-16 max-w-6xl mx-auto px-4 md:px-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Direct Catalogue Box */}
        <div className="lg:col-span-7 bg-surface-container border border-outline p-5 md:p-8 rounded-none flex flex-col justify-between">
          <div>
            <h2 className="font-headline text-[28px] leading-[32px] md:text-[36px] md:leading-[42px] font-medium text-on-surface mb-1.5">
              Request 2026 Catalogue
            </h2>
            <p className="font-body text-[13px] leading-[20px] text-on-surface-muted mb-6 text-pretty max-w-xl">
              Receive finish dossiers, module pricing bands, and factory visit slots directly on WhatsApp.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] font-medium uppercase tracking-wider text-on-surface-muted">
                Name
              </span>
              <input
                type="text"
                name="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (submittedRef) setSubmittedRef(null);
                }}
                placeholder="Aarav Mehta"
                className="w-full min-h-[48px] bg-surface-container-low border border-outline text-on-surface placeholder-on-surface-muted/60 px-4 py-3 rounded-none font-body text-[14px] focus:border-brushed-bronze focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[11px] font-medium uppercase tracking-wider text-on-surface-muted">
                  City
                </span>
                <input
                  type="text"
                  name="city"
                  required
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (submittedRef) setSubmittedRef(null);
                  }}
                  placeholder="Mumbai / Bengaluru / Delhi NCR"
                  className="w-full min-h-[48px] bg-surface-container-low border border-outline text-on-surface placeholder-on-surface-muted/60 px-4 py-3 rounded-none font-body text-[14px] focus:border-brushed-bronze focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[11px] font-medium uppercase tracking-wider text-on-surface-muted">
                  Category
                </span>
                <select
                  name="category"
                  value={category}
                  onChange={(e) => {
                    const nextCat = e.target.value as CategoryLabel;
                    setCategory(nextCat);
                    onCategoryChange(nextCat);
                    if (submittedRef) setSubmittedRef(null);
                  }}
                  className="w-full min-h-[48px] bg-surface-container-low border border-outline text-on-surface px-4 py-3 rounded-none font-body text-[14px] focus:border-brushed-bronze focus:outline-none"
                >
                  {MODULAR_SYSTEMS.map((sys) => (
                    <option key={sys.id} value={sys.label}>
                      {sys.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-accent text-on-emerald py-3.5 px-4 min-h-[48px] rounded-none font-label text-[13px] font-semibold uppercase tracking-wider transition-opacity duration-150 hover:opacity-90 mt-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-on-surface"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get Brochure on WhatsApp</span>
            </button>

            {submittedRef && (
              <div
                role="status"
                className="bg-surface-container-low border border-brushed-bronze/60 p-4 mt-1 flex flex-col gap-3"
              >
                <div className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-brushed-bronze shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-[12px] font-semibold uppercase tracking-wider text-on-surface tabular-nums">
                      Dossier Request Confirmed · {submittedRef}
                    </p>
                    <p className="font-body text-[12px] text-on-surface-muted mt-1">
                      Prepared for {name} ({city}) · {category} 2026 Collection. Our studio concierge will message you shortly.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenDossier(category)}
                    className="inline-flex items-center gap-1.5 bg-brushed-bronze text-on-brushed-bronze px-3.5 py-2 min-h-[40px] font-label text-[11px] font-semibold uppercase tracking-wider hover:bg-on-bronze-subtle transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open 2026 Dossier Now</span>
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-outline-strong text-on-surface px-3.5 py-2 min-h-[40px] font-label text-[11px] uppercase tracking-wider hover:border-brushed-bronze hover:text-brushed-bronze transition-colors"
                  >
                    <span>Launch WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Experience Centres & Private Consultations (Completes Desktop Split) */}
        <aside className="lg:col-span-5 bg-surface-container-low border border-outline p-5 md:p-8 rounded-none flex flex-col justify-between gap-6">
          <div>
            <p className="font-label text-[11px] font-medium uppercase tracking-widest text-brushed-bronze mb-2">
              Experience Centres
            </p>
            <h3 className="font-headline text-[24px] leading-[28px] font-medium text-on-surface mb-4">
              Inspect Joinery &amp; Hardware Live
            </h3>

            <div className="divide-y divide-outline">
              {STUDIO_LOCATIONS.map((loc) => (
                <div key={loc.city} className="py-3.5 first:pt-0 last:pb-0">
                  <p className="font-label text-[12px] font-semibold text-on-surface">
                    {loc.city}
                  </p>
                  <p className="font-body text-[12px] text-on-surface-muted mt-1 leading-[18px]">
                    {loc.address}
                  </p>
                  <p className="font-body text-[11px] text-brushed-bronze mt-1 tabular-nums">
                    {loc.hours} · {loc.phone}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-outline flex flex-col gap-3">
            <p className="font-body text-[12px] text-on-surface-muted">
              Prefer a private walkthrough with our senior joinery architect and material sampler kit?
            </p>
            <button
              type="button"
              onClick={onBookVisit}
              className="w-full min-h-[44px] border border-brushed-bronze text-brushed-bronze hover:bg-brushed-bronze hover:text-on-brushed-bronze px-4 py-2.5 font-label text-[12px] font-semibold uppercase tracking-wider transition-colors duration-150 cursor-pointer"
            >
              Schedule Private Studio Visit
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
